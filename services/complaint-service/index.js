const express = require("express");
const cors = require("cors");
const { Pool } = require("pg");
const jwt = require("jsonwebtoken");

const app = express();
app.use(cors());
app.use(express.json());

const pool = new Pool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

function auth(req, res, next) {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ error: "No token" });
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ error: "Invalid token" });
  }
}

function aiTagging(description) {
  const text = description.toLowerCase();
  if (text.includes("road") || text.includes("pothole"))
    return { tag: "Infrastructure", priority: "NORMAL" };
  if (text.includes("garbage") || text.includes("waste"))
    return { tag: "Sanitation", priority: "NORMAL" };
  if (text.includes("urgent") || text.includes("danger"))
    return { tag: "Emergency", priority: "HIGH" };
  return { tag: "General", priority: "NORMAL" };
}

app.post("/complaints", auth, async (req, res) => {
  const { description, latitude, longitude } = req.body;
  const { tag, priority } = aiTagging(description);
  const trackingId = "CS" + Date.now();

  const result = await pool.query(
    `INSERT INTO complaints 
    (tracking_id,user_id,category,ai_tag,priority,description,latitude,longitude)
    VALUES ($1,$2,$3,$4,$5,$6,$7,$8) RETURNING *`,
    [
      trackingId,
      req.user.id,
      tag,
      tag,
      priority,
      description,
      latitude,
      longitude,
    ]
  );

  res.json(result.rows[0]);
});

app.get("/complaints", async (req, res) => {
  const result = await pool.query("SELECT * FROM complaints");
  res.json(result.rows);
});

app.listen(5002, () => console.log("Complaint Service running"));