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

const createProduct = (data) => runQuery("INSERT INTO products SET ?", data);

module.exports = {
  createProduct,
};
