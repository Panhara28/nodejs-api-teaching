const authMiddleware = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization || "";
    const [scheme, token] = authHeader.split(" ");
    if (scheme !== "Bearer" || !token) {
      return res.status(401).json({ message: "Missing token" });
    }
    const jwt = require("jsonwebtoken");
    const secret = "dev-secret";
    const payload = jwt.verify(token, secret);
    req.user = payload;
    return next();
  } catch (err) {
    res.status(401).json({ message: "Invalid token" });
  }
};

module.exports = authMiddleware;
