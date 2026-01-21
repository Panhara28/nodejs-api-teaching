const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "50rry5eemtobetheh@rdestword", // your MySQL password
  database: "e-commerce-database", // your database name
});

db.connect((err) => {
  if (err) {
    console.log(err);
  } else {
    console.log("Connected");
  }
});

module.exports = db;
