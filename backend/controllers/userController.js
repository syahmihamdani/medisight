import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import {
  getAllUsers,
  getUserById,
  getUserByEmail,
  createUser,
  deleteUser,
  updateUserPassword,
} from "../models/userModel.js";

import { JWT_SECRET } from "../config/env.js";

// REGISTER (sign up)
export async function handleRegister(req, res) {
  try {
    const { name, email, password, role } = req.body;

    const existing = await getUserByEmail(email);
    if (existing) return res.status(400).json({ message: "Email already registered" });

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await createUser(name, email, hashedPassword, role);

    res.status(201).json({ message: "User registered successfully", user });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

// LOGIN
export async function handleLogin(req, res) {
  try {
    const { email, password } = req.body;
    const user = await getUserByEmail(email);
    if (!user) return res.status(404).json({ message: "User not found" });

    const match = await bcrypt.compare(password, user.password_hash);
    if (!match) return res.status(401).json({ message: "Invalid password" });

    const token = jwt.sign(
      { user_id: user.user_id, email: user.email, role: user.role },
      JWT_SECRET,
      { expiresIn: "2h" }
    );

    res.json({
      message: "Login successful",
      token,
      user: { id: user.user_id, name: user.name, email: user.email, role: user.role },
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

// GET ALL USERS
export async function handleGetUsers(req, res) {
  try {
    const users = await getAllUsers();
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

// GET USER BY ID
export async function handleGetUserById(req, res) {
  try {
    const id = req.params.id;
    const user = await getUserById(id);
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

// DELETE USER
export async function handleDeleteUser(req, res) {
  try {
    const id = req.params.id;
    const deleted = await deleteUser(id);
    if (!deleted) return res.status(404).json({ message: "User not found" });
    res.json({ message: "User deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

export async function handleGetProfile(req, res) {
  try {
    const user = await getUserById(req.user.user_id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.json({
      user: {
        id: user.user_id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

// VERIFY IDENTITY (forgot password step 1)
export async function handleVerifyIdentity(req, res) {
  try {
    const { email, name } = req.body;
    if (!email || !name) {
      return res.status(400).json({ message: "Email and name are required" });
    }

    const user = await getUserByEmail(email);
    if (!user || user.name.toLowerCase() !== name.toLowerCase()) {
      return res.status(404).json({ message: "No account matches that email and name combination" });
    }

    res.json({ message: "Identity verified", verified: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

// RESET PASSWORD (forgot password step 2)
export async function handleResetPassword(req, res) {
  try {
    const { email, name, newPassword } = req.body;
    if (!email || !name || !newPassword) {
      return res.status(400).json({ message: "Email, name, and new password are required" });
    }

    if (newPassword.length < 6) {
      return res.status(400).json({ message: "Password must be at least 6 characters" });
    }

    const user = await getUserByEmail(email);
    if (!user || user.name.toLowerCase() !== name.toLowerCase()) {
      return res.status(404).json({ message: "No account matches that email and name combination" });
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);
    await updateUserPassword(email, hashedPassword);

    res.json({ message: "Password reset successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}