const userModel = require("../models/User");
const bcrypt = require("bcryptjs");
const JWT = require("jsonwebtoken");
const { logActivity } = require("./adminController");  // 👈 ADDED

exports.signup = async (req, res, next) => {  
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return res.status(500).send({
      success: false,
      message: "please Provide All fields",
    });
  }
  try {
    const existing = await userModel.findOne({ email });
    if (existing) {
      return res.status(500).send({
        success: false,
        message: "Email is Already Registered. Please try another one!!",
      });
    }
    let salt = bcrypt.genSaltSync(10);
    const hashedpw = await bcrypt.hash(password, salt);
    const user = await userModel.create({
      name,
      email,
      password: hashedpw,
    });

    // 👈 ADDED - Register activity log
    await logActivity(user._id, 'User registered', 'user', { email });

    return res.status(201).send({
      success: true,
      message: "Successfully Signup",
      user,
    });
  } catch (err) {
    res.status(500).send({
      success: false,
      message: "Error in Signup",
      err,
    });
  }
};

exports.signin = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    console.log(email, password);
    
    if (!email || !password) {
      return res.status(500).send({
        success: false,
        message: "Please Provide Email Or Password",
      });
    }
    const user = await userModel.findOne({ email });
    if (!user) {
      return res.status(404).send({
        success: false,
        message: "User Not found",
      });
    }
    // Compare Password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(500).send({
        success: false,
        message: "Invalid Credentials",
      });
    }
    
    // 👈 ADDED - Login activity log
    await logActivity(user._id, 'User logged in', 'user', { email });

    const token = JWT.sign({id: user._id}, process.env.JWT_SECRET, {
      expiresIn: "7d"
    })
    user.password = undefined;

    res.status(200).send({
      success: true,
      message: "Login Successfully",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      },
    });
  } 
  catch (err) {
    console.log(err);
    res.status(500).send({
      success: false,
      message: "Error In Login Api",
      err,
    });
  }
};

