const userService = require("../services/userService");

const authMiddleware = async (req, res, next) => {
  try {
    const user = await userService.authenticate(
      req.body.username,
      req.body.password
    );
    req.user = user;
    next();
  } catch (err) {
    const status = err.status || 500;
    const message = err.status ? err.message : "DB error";
    res.status(status).json({ message });
  }
};

module.exports = authMiddleware;
