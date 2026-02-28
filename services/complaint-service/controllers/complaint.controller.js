const pool = require("../db/db");

function autoTag(text) {
  text = text.toLowerCase();
  if (text.includes("road") || text.includes("pothole"))
    return "Infrastructure";
  if (text.includes("water"))
    return "Water Supply";
  if (text.includes("garbage"))
    return "Sanitation";
  return "General";
}

function detectSentiment(text) {
  const negative = ["bad", "worst", "angry", "delay"];
  const positive = ["good", "thanks", "resolved"];

  if (negative.some(w => text.includes(w))) return "Negative";
  if (positive.some(w => text.includes(w))) return "Positive";
  return "Neutral";
}

exports.createComplaint = async (req, res) => {
  try {
    const { title, description, latitude, longitude } = req.body;

    const aiTag = autoTag(title + " " + description);
    const sentiment = detectSentiment(title + " " + description);

    const result = await pool.query(
      `INSERT INTO complaints (title, description, latitude, longitude, ai_tag, sentiment)
       VALUES ($1,$2,$3,$4,$5,$6) RETURNING *`,
      [title, description, latitude, longitude, aiTag, sentiment]
    );

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getDashboardStats = async (req, res) => {
  const total = await pool.query("SELECT COUNT(*) FROM complaints");
  const resolved = await pool.query("SELECT COUNT(*) FROM complaints WHERE status='resolved'");
  const pending = await pool.query("SELECT COUNT(*) FROM complaints WHERE status='pending'");

  res.json({
    total: parseInt(total.rows[0].count),
    resolved: parseInt(resolved.rows[0].count),
    pending: parseInt(pending.rows[0].count),
    flagged: 0
  });
};

exports.getAllComplaints = async (req, res) => {
  const data = await pool.query("SELECT * FROM complaints ORDER BY created_at DESC");
  res.json(data.rows);
};