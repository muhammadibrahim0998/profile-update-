const mysql = require("mysql2");
require("dotenv").config(); // ✅ د .env لوډ کول لازمي دي

// MySQL connection object
const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME,
});

// MySQL سره وصل کیدل
db.connect((err) => {
  if (err) {
    console.error("Database connection failed:", err);
    process.exit(1); // که connection fail شي، server ودروي
  }
  console.log("MySQL connected successfully!");
});

module.exports = db;
