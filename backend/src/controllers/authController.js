const User = require("../models/User");
const generateToken = require("../utils/generateToken");


const registerUser = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

   
    const userExists = await User.findOne({ email });

    
    if (userExists) {
      return res.status(400).json({
        success: false,
        message: "User already exists",
      });
    }
    

  
    const user = await User.create({
      name,
      email,
      password,
      role,
    });

    res.status(201).json({
      success: true,
      message: "User registered successfully",
      token: generateToken(user._id),
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
  console.log(error);

  res.status(500).json({
    success: false,
    message: error.message,
  });
}
};


const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user || !(await user.matchPassword(password))) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    res.status(200).json({
      success: true,
      token: generateToken(user._id),
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getMe = async (req, res) => {
  res.status(200).json({
    success: true,
    user: req.user,
  });
};

const adminOnly = async (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome Admin",
  });
};

module.exports = {
  registerUser,
  loginUser,
  getMe,
  adminOnly,
};