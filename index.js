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

app.listen(3000, () => {
  console.log("App is listening on port 3000");
});
