const jwt = require("jsonwebtoken");
const User = require("../models/User");

const checkJWT = async (req, res) => {
  let token;

  if (req.headers.authorization?.startsWith("Bearer")) {
    try {
      token = req.headers.authorization.split(" ")[1];
      const decode = jwt.verify(token, Process.env.JWT_SECRET_KEY);
      req.user = await User.findById(decode.id).select("-password");
      return next();
    } catch (e) {
      return res.status(401).json({
        status: "Error",
        message: "Not authorized, Invalid token",
      });
    }
  }

  if (!token) {
    return res.status(401).json({
        status: "Error",
        message: "Not authorized, No token",
    });
  }
};

module.exports = checkJWT;
