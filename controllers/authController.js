const jwt = require("jsonwebtoken");
const userService = require("../services/userService");

const signup = async (req, res) => {
  try {
    await userService.signup(req.body);
    res.json({ message: "ok" });
  } catch (err) {
    console.log(err.sqlMessage || err.message);
    res.json({ message: "KHOS HX" });
  }
};

const signin = async (req, res) => {
  try {
    const user = await userService.signin(req.body);
    const secret = "dev-secret";
    const token = jwt.sign({username: user.username}, secret);
    res.json({ token });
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
