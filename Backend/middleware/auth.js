const JWT = require("jsonwebtoken");

const User = require("../models/User");

const isAuth = async (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    return res.status(401).send({
      success: false,
      message: "No Token provided",
    });
  }
  
  const token = authHeader.split(" ")[1];
  try {
    const decodedToken = JWT.verify(token, process.env.JWT_SECRET);
    
    // Find user and attach to request
    const user = await User.findById(decodedToken.id).select("-password");
    if (!user) {
      return res.status(401).json({ 
        success: false, 
        message: "User not found" 
      });
    }
    
    req.userId = decodedToken.id;
    req.user = user; 
    next();
  } catch (err) {
    return res.status(401).send({
      success: false,
      message: "Invalid Token",
    });
  }
};

module.exports = isAuth;