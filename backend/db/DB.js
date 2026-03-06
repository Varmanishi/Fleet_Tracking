const dotenv = require("dotenv");
const path = require("path");
const { Pool } = require("@neondatabase/serverless");

dotenv.config({
  path: path.resolve(__dirname, "../.env"),
});

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

pool.query("SELECT NOW()")
  .then(res => console.log("DB Connected:", res.rows[0].now))
  .catch(err => console.error("DB Connection Error:", err.message));

module.exports = pool;