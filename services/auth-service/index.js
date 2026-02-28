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

function generateOTP() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

app.post("/generate-otp", async (req, res) => {
  const { mobile } = req.body;
  const otp = generateOTP();
  const expires = new Date(Date.now() + 5 * 60000);

  await pool.query(
    "INSERT INTO otps (mobile, otp, expires_at) VALUES ($1,$2,$3)",
    [mobile, otp, expires]
  );

  console.log("OTP for", mobile, ":", otp);

  res.json({ message: "OTP sent (check backend logs)" });
});

app.post("/verify-otp", async (req, res) => {
  const { mobile, otp } = req.body;

  const result = await pool.query(
    "SELECT * FROM otps WHERE mobile=$1 AND otp=$2 ORDER BY id DESC LIMIT 1",
    [mobile, otp]
  );

  if (!result.rows.length)
    return res.status(400).json({ error: "Invalid OTP" });

  const record = result.rows[0];
  if (new Date(record.expires_at) < new Date())
    return res.status(400).json({ error: "OTP expired" });

  let user = await pool.query("SELECT * FROM users WHERE mobile=$1", [
    mobile,
  ]);

  if (!user.rows.length) {
    user = await pool.query(
      "INSERT INTO users (mobile) VALUES ($1) RETURNING *",
      [mobile]
    );
  }

  const token = jwt.sign(
    { id: user.rows[0].id, role: user.rows[0].role },
    process.env.JWT_SECRET
  );

  res.json({ token, role: user.rows[0].role });
});

app.listen(5001, () => console.log("Auth Service running"));