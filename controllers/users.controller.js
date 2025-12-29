import User from "../models/users.model.js";
import authConfig from "../config/auth.config.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";

// register
const register = async (req, res) => {
  const { name, email, password } = req.body;
  // const encryptedPassword = bcrypt.hash(password, 10);
  try {
    const userExist = await User.findOne({ email });
    if (userExist) {
      return res.status(400).json({
        message: "User already exist",
      });
    }
    const user = await User.create({ name, email, password });
    //const generateToken = authConfig.encodeToken(user.id, user.email);
    // user created successfully
    res.status(201).json({
      success: true,
      message: "User registerd successfully",
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
//login
const login = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.status.json({
        success: false,
        message: "User not registered",
      });
    }
    //check match password
    const isMatch = bcrypt.compare(password, user?.password);
    if (!isMatch) {
      res.status(400).json({
        success: false,
        message: "Invalid Credentials",
      });
    }
    //send token
    const token = authConfig.encodeToken(user?.id, user?.email);
    res.cookie("user-token", token);
    res.status(200).json({
      success: true,
      message: "User login successfully",
      token,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
const userController = { register, login };
export default userController;
