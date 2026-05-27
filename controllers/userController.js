

const mongoose = require("mongoose");
const User = require("../models/userModel");
const jwt =require("jsonwebtoken");
require("dotenv").config();

const build = async (req, res) => {
    try {
    const { app_name, user_id, mobile } = req.body;

    // 1. Validation
    if (!app_name || !user_id || !mobile) {
      return res.status(400).json({
        message: "All fields are required"
      });
    }

    // 2. Check if user already exists
    const existingUser = await User.findOne({ user_id });

    if (existingUser) {
      return res.status(409).json({
        message: "User already exists"
      });
    }

    // 3. Create new user in MongoDB
    const newUser = await User.create({
      app_name,
      user_id,
      mobile
    });
  
    // 4. Response
    res.status(201).json({
      message: "User registered successfully",
      data: newUser
      
    });

  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message
    });
  }
  
};


const register = async (req, res) => {
  console.log("user pay load",req.body);
  try {
    const { app_name, user_id, mobile } = req.body;

    // 1. Validation
    if (!app_name || !user_id || !mobile) {
      return res.status(400).json({
        message: "All fields are required"
      });
    }

    // 2. Check if user already exists
    const existingUser = await User.findOne({ user_id });

    if (existingUser) {
      const token = jwt.sign(
        {
          AppName : app_name,
          user_id : user_id,
          mobile  : mobile
        },
     process.env.JWT_SECRET,
    {
        expiresIn: "7d"
    });
       res.status(409).json({
      message: "User exists",
      token,
      status:409
    });
    }

    // 3. Create new user in MongoDB
    const newUser = await User.create({
      app_name,
      user_id,
      mobile
    });

      const token = jwt.sign(
    {
      AppName : app_name,
      user_id : user_id,
      mobile  : mobile
    },
     process.env.JWT_SECRET,
    {
        expiresIn: "7d"
    });

    // 4. Response
    res.status(201).json({
      message: "User registered successfully",
      data: newUser,
      token,
      status:409
    });

  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message
    });
  }
};



const login = (req, res) => {
  res.json({
    message: "Login API working"
  });
};

const getProfile = (req, res) => {
  res.json({
    message: "Profile API working"
  });
};

const getallusers = async (req, res) => {
  try {
    const users = await User.find();

    res.status(200).json({
      message: "Users fetched successfully",
      data: users
    });

  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message
    });
  }
};
const updateStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    // 1. Validate input
    const allowedStatus = ["pending", "approved", "active", "inactive"];
    if (!status || !allowedStatus.includes(status)) {
      return res.status(400).json({
        message: "Invalid status value",
        allowedStatus,
      });
    }
    const updatedUser = await User.findByIdAndUpdate(
      id,
      { status },
      { new: true } // return updated document
    );

    if (!updatedUser) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    // 3. Response
    res.status(200).json({
      message: "User status updated successfully",
      data: updatedUser,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedUser = await User.findByIdAndDelete(id);

    if (!deletedUser) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    res.status(200).json({
      message: "User deleted successfully",
      data: deletedUser,
    });

  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};




module.exports = {
  register,
  login,
  getProfile,
  build,
  getallusers,
  updateStatus,
  deleteUser,
};