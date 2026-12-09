import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import {
  getAllUsers,
  getUserById,
  getUserByEmail,
  createUser,
  deleteUser,
  updateUserPassword,
  setVerificationOtp,
  verifyUserOtp,
  updateUnverifiedUser,
} from "../models/userModel.js";

import { JWT_SECRET } from "../config/env.js";
import { generateOtp, sendVerificationEmail } from "../services/emailService.js";

// REGISTER (sign up) — now sends OTP email
export async function handleRegister(req, res) {
  try {
    const { name, email, password, role } = req.body;

    const existing = await getUserByEmail(email);
    const hashedPassword = await bcrypt.hash(password, 10);
    let user;

    if (existing && existing.is_verified) {
      return res.status(400).json({ message: "Email already registered" });
    } else if (existing && !existing.is_verified) {
      // Allow re-registration: update their details and resend OTP
      user = await updateUnverifiedUser(email, name, hashedPassword, role);
    } else {
      user = await createUser(name, email, hashedPassword, role);
    }

    // Generate OTP and send verification email
    const otp = generateOtp();
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes
    await setVerificationOtp(email, otp, expiresAt);

    try {
      await sendVerificationEmail(email, otp);
    } catch (emailErr) {
      console.error("Failed to send verification email:", emailErr.message);
      // Still return success — user can resend later
    }

    res.status(201).json({
      message: "Verification email sent. Please check your inbox.",
      requiresVerification: true,
      email: user.email,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

// LOGIN — block unverified users
export async function handleLogin(req, res) {
  try {
    const { email, password } = req.body;
    const user = await getUserByEmail(email);
    if (!user) return res.status(404).json({ message: "User not found" });

    const match = await bcrypt.compare(password, user.password_hash);
    if (!match) return res.status(401).json({ message: "Invalid password" });

    if (!user.is_verified) {
      return res.status(403).json({
        message: "Email not verified. Please check your inbox for the verification code.",
        requiresVerification: true,
        email: user.email,
      });
    }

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

// VERIFY OTP
export async function handleVerifyOtp(req, res) {
  try {
    const { email, otp } = req.body;
    if (!email || !otp) {
      return res.status(400).json({ message: "Email and verification code are required" });
    }

    const result = await verifyUserOtp(email, otp);
    if (!result.success) {
      return res.status(400).json({ message: result.reason });
    }

    res.json({ message: "Email verified successfully! You can now log in.", verified: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

// RESEND OTP
export async function handleResendOtp(req, res) {
  try {
    const { email } = req.body;
    if (!email) {
      return res.status(400).json({ message: "Email is required" });
    }

    const user = await getUserByEmail(email);
    if (!user) return res.status(404).json({ message: "User not found" });
    if (user.is_verified) return res.status(400).json({ message: "Email is already verified" });

    const otp = generateOtp();
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000);
    await setVerificationOtp(email, otp, expiresAt);

    try {
      await sendVerificationEmail(email, otp);
    } catch (emailErr) {
      console.error("Failed to send verification email:", emailErr.message);
      return res.status(500).json({ message: "Failed to send verification email. Please try again." });
    }

    res.json({ message: "Verification code resent. Please check your inbox." });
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