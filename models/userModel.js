const db = require("../config/db");

const runQuery = (sql, params) =>
  new Promise((resolve, reject) => {
    db.query(sql, params, (err, result) => {
      if (err) {
        return reject(err);
      }
      resolve(result);
    });
  });

const findByUsername = (username) =>
  runQuery("SELECT username, password FROM users WHERE username = ?", [
    username,
  ]);

const createAuthUser = (username, password) =>
  runQuery("INSERT INTO users (username, password) VALUES (?, ?)", [
    username,
    password,
  ]);

const listUsers = () => runQuery("SELECT * FROM users", []);

const findById = (id) => runQuery("SELECT * FROM users WHERE id = ?", [id]);

const createUser = (data) =>
  runQuery(
    "INSERT INTO users (name, username, email, role, password) VALUES (?, ?, ?, ?,?)",
    [data.name, data.username, data.email, data.role, data.password]
  );

const updateUserById = (id, data) =>
  runQuery(
    `UPDATE users 
    SET 
    name = COALESCE(?, name),
    username = COALESCE(?, username),
    email = COALESCE(?, email),
    role = COALESCE(?, role),
    password = COALESCE(?, password) WHERE id = ?`,
    [data.name, data.username, data.email, data.role, data.password, id]
  );

const deleteUserById = (id) =>
  runQuery("DELETE FROM users Where id = ?", [id]);

module.exports = {
  findByUsername,
  createAuthUser,
  listUsers,
  findById,
  createUser,
  updateUserById,
  deleteUserById,
};
