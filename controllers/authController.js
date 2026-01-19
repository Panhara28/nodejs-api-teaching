const userService = require("../services/userService");

const signup = async (req, res) => {
  try {
    await userService.signup(req.body);
    res.json({ message: "account created" });
  } catch (err) {
    console.log(err.sqlMessage || err.message);
    res.json({ message: "KHOS HX" });
  }
};

const signin = async (req, res) => {
  try {
    await userService.signin(req.body);
    res.json({ message: "OK Signed In" });
  } catch (err) {
    const status = err.status || 500;
    const message = err.status ? err.message : "DB error";
    res.status(status).json({ message });
  }
};

module.exports = {
  signup,
  signin,
};
