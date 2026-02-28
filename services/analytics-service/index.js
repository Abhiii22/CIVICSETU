const express = require("express");
const cors = require("cors");
const { Pool } = require("pg");

const app = express();
app.use(cors());

const pool = new Pool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

app.get("/analytics", async (req, res) => {
  const total = await pool.query("SELECT COUNT(*) FROM complaints");
  const high = await pool.query(
    "SELECT COUNT(*) FROM complaints WHERE priority='HIGH'"
  );
  const resolved = await pool.query(
    "SELECT COUNT(*) FROM complaints WHERE status='RESOLVED'"
  );


  res.json({
    total: total.rows[0].count,
    highPriority: high.rows[0].count,
    resolved: resolved.rows[0].count,
  });
});
app.get("/leaderboard", async (req, res) => {
  res.json([
    { department: "Water", points: 120 },
    { department: "Road", points: 95 },
    { department: "Sanitation", points: 70 }
  ]);
});
app.listen(5004, () => console.log("Analytics running"));