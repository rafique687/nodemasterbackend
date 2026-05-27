const jwt = require("jsonwebtoken");

const auth = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res.status(401).json({ message: "No token provided" });
    }

    const token = authHeader.split(" ")[1]; // Bearer TOKEN

    const decoded = jwt.verify(token, "SECRET_KEY");

    req.user = decoded; // { id, email, etc. }

    next();
  } catch (error) {
    return res.status(401).json({ message: "Unauthorized or invalid token" });
  }
};

module.exports = auth;