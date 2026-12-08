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
      return res.status(400).json({ error: 'Recide id must be a number'});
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

    res.json(result.rows)

  } catch(err) {
    console.error(err);
    res.status(500).json({ error: 'Something went wrong' })

  }
})

app.listen(3000, () => {
  console.log("App is listening on port 3000");
});
