import express from "express";
import {
  handleGetUsers,
  handleGetUserById,
  handleDeleteUser,
  handleRegister,
  handleLogin
} from "../controllers/userController.js";
import { verifyToken } from "../middleware/authMiddleware.js";

const router = express.Router();

// Public
router.post("/register", handleRegister);
router.post("/login", handleLogin);

// Protected
router.get("/", verifyToken, handleGetUsers);
router.get("/:id", verifyToken, handleGetUserById);
router.delete("/:id", verifyToken, handleDeleteUser);

export default router;
