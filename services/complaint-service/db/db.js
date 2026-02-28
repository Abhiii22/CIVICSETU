const { Pool } = require("pg");

const pool = new Pool({
  host: "postgres",
  user: "postgres",
  password: "postgres",
  database: "civicsetu",
  port: 5432,
});

module.exports = pool;