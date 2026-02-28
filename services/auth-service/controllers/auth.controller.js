const pool = require("../db/db");
const bcrypt = require("bcryptjs");
const { generateToken } = require("../utils/jwt");

exports.register = async (req, res) => {
  const { email, password } = req.body;

  const hashed = await bcrypt.hash(password, 10);

  await pool.query(
    "INSERT INTO users (email, password) VALUES ($1, $2)",
    [email, hashed]
  );

  res.json({ message: "User registered" });
};

exports.login = async (req, res) => {
  const { role } = req.body;

  const fakeUser = {
    id: 1,
    role: role || "citizen"
  };

  const token = generateToken(fakeUser);

  res.json({ token, role: fakeUser.role });
};