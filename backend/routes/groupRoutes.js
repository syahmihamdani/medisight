import express from "express";
import {
  handleCreateGroup,
  handleGetGroupMembers,
  handleGetMyGroup,
  handleJoinGroup,
  handleLeaveGroup,
  handleListGroups,
  handleUpdateGroup,
  handleDeleteGroup,
} from "../controllers/groupController.js";
import { requireRole } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/mine", handleGetMyGroup);
router.post("/join", handleJoinGroup);
router.post("/leave", handleLeaveGroup);

router.post("/", requireRole("lecturer"), handleCreateGroup);
router.get("/", requireRole("lecturer"), handleListGroups);
router.get(
  "/:groupId/members",
  requireRole("lecturer"),
  handleGetGroupMembers,
);
router.put("/:groupId", requireRole("lecturer"), handleUpdateGroup);
router.delete("/:groupId", requireRole("lecturer"), handleDeleteGroup);

export default router;

