// controllers/user.controller.js
import User from "../models/User.js";

import bcrypt from "bcrypt";  
/* GET ALL USERS (for dropdown, list) */
export const getUsers = async (req, res) => {
  try {
    const users = await User.find({})
      .select("_id name email role status");

    res.json(users);
  } catch (err) {
    console.error("Get users error:", err);
    res.status(500).json({ message: "Failed to fetch users" });
  }
};



export const createUser = async (req, res) => {
  try {
    const { name, email, role, status } = req.body;

    // auto-generate password
    const tempPassword = "123456";
    const hashedPassword = await bcrypt.hash(tempPassword, 10);

    const user = await User.create({
      name,
      email,
      role,
      status,
      password: hashedPassword,
    });

    res.status(201).json(user);
  } catch (err) {
    console.error("Create user error:", err);
    res.status(500).json({ message: "Failed to create user" });
  }
};
