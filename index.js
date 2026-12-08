const express = require("express");
const app = express();

const { Pool } = require('pg')
require('dotenv').config()
const cors = require('cors')

const path = require("path");

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
})

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.get('/users', async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT * FROM ratatouille_users ORDER by id`
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Something went wrong'})
  }
})

app.get('/categories', async (req, res) => {
  try{
    const result = await pool.query(
      `SELECT * FROM ratatouille_categories ORDER BY id`
    );
    res.json(result.rows)
  } catch(err){
    console.error(err);
    res.status(500).json({ error: 'Something went wrong' })
  }
})

app.get('/recipes', async (req, res) =>{
  try {
    const result = await pool.query(
      `SELECT r.id, r.name, r.ingredients, r.instructions, u.username AS chef_name,
              c.category AS category_name, r.created_at
        FROM ratatouille_recipes r
        JOIN ratatouille_users u ON r.author = u.id
        JOIN ratatouille_categories c ON r.category = c.id
        ORDER BY r.created_at DESC`
    );
    res.json(result.rows)
  } catch(err) {
    console.error(err);
    res.status(500).json({ error: 'Something went wrong' })
  }
})

app.get('/recipes/:id', async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)){
      return res.status(400).json({ error: 'Recipe id must be a number'});
    }

    if (id < 1){
      return res.status(400).json({ error: 'Recide id must be a positive integer'});
    }

    const result = await pool.query(
      `SELECT r.id, r.name, r.ingredients, r.instructions, u.username AS chef_name,
              c.category AS category_name, r.created_at
        FROM ratatouille_recipes r
        JOIN ratatouille_users u on r.author = u.id
        JOIN ratatouille_categories c on r.category = c.id
        WHERE r.id = $1`,
        [id]
    )

    if (result.rows.length === 0){
      return res.status(404).json({ error: 'Recipe not found' })
    }

    res.json(result.rows[0])

  } catch(err) {
    console.error(err);
    res.status(500).json({ error: 'Something went wrong' })
  }
})

app.post('/users', async (req,res) => {
  const { username, email } = req.body;
  try {
    if (
      typeof username !== "string" || !username.trim() ||
      typeof email !== "string" || !email.trim()) {
      return res.status(400).json({ error: 'Please enter a username and email' })
    }

    const cleanName = username.trim();
    const cleanEmail = email.trim().toLowerCase();

    const nameCheck = await pool.query(
      `SELECT id FROM ratatouille_users WHERE LOWER(username) = LOWER($1)`,
      [cleanName]
    )

    if (nameCheck.rows.length > 0) {
      return res.status(409).json({ error: 'That username already exists' });
    }

    const emailCheck = await pool.query(
      `SELECT id FROM ratatouille_users WHERE email = $1`,
      [cleanEmail]
    )

    if (emailCheck.rows.length > 0) {
      return res.status(409).json({ error: 'That email already exists' });
    }

    const result = await pool.query(
      `INSERT INTO ratatouille_users (username, email) VALUES ($1, $2) RETURNING id, username`,
      [cleanName, cleanEmail]
    )
    res.status(201).json(result.rows[0])
  } catch(err) {
    console.error(err);
    res.status(500).json({ error: 'Something went wrong' })
  }
})

app.post('/recipes', async (req, res) => {
  try {
    const { name, author, ingredients, instructions, category } = req.body;

    if (!name || !author || !ingredients || !instructions || !category){
      return res.status(400).json({ error: 'Please fill in all fields' })
    }

    const authorID = Number(author);
    const categoryID = Number(category);

    if (!Number.isInteger(authorID) || !Number.isInteger(categoryID)) {
      return res.status(400).json({ error: 'Author & Category must be a number' })
    }

    const result = await pool.query(
      `INSERT INTO ratatouille_recipes (name, ingredients, instructions, author, category)
        VALUES ($1, $2, $3, $4, $5)
        RETURNING *`,
        [name, ingredients, instructions, authorID, categoryID]
    )
    res.status(201).json(result.rows[0])
  } catch(err) {
    console.error(err);
    res.status(500).json({ error: 'Something went wrong' })
  }
})

app.listen(3000, () => {
  console.log("App is listening on port 3000");
});
