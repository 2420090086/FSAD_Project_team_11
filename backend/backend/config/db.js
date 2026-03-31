const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "2420090086",
  database: "study_planner"
});

module.exports = db;