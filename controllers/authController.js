const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const User = require("../models/User");
const generateToken = require("../helpers/generateToken");

const signupUser = async (req, res) => {
  const { name, email, password } = req.body;
  try {
    const userExists = User.findOne({email});
    if (userExists) {
      return res.status(400).json({
        status: "Error",
        message: "User already exists"
      });
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
    });

    return res.status(201).json({
      status: "success",
      message: "User account created",
      data: {
        _id: user._id,
        name: user.name,
        email: user.email,
        token: generateToken(user._id)
      },
    });
  } catch (e) {
    console.error(`Error creating user, ${e.message}`);
    return res.status(500).json({
      status: "error",
      message: e.message,
    });
  }
};

const loginUser = async (req, res) => {
  const { email, password } = req.body;
  try {

    const user = await User.findOne({email});

    if (!user) {
        return res.status(404).json({
            message: "User not found"
        })
    }

    const isValid = await bcrypt.compare(password, user.passowerd);

    if (!isValid) {
        return res.status(400).json({
            message: "Invalid email or password"
        });
    }
    req.user.role = user.role;

    return res.status(200).json({
      status: "success",
      message: "User Logged in",
      data: {
        _id: user._id,
        name: user.name,
        email: user.email,
        token: generateToken(user._id),
      },
    });
  } catch (e) {
    console.error(`Error logging user in, ${e.message}`);
    return res.status(400).json({
      status: "error",
      message: e.message,
    });
  }
};

module.exports = { loginUser, signupUser};