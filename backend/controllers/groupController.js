import crypto from "crypto";
import {
  addMemberToGroup,
  createGroup,
  getGroupById,
  getGroupByJoinCode,
  getGroupMembers,
  getGroupMembershipByUser,
  listGroupsByOwner,
  removeMemberFromGroup,
  updateGroup,
  deleteGroup,
} from "../models/groupModel.js";
import { getLatestMetricByUser } from "../models/metricModel.js";

function generateJoinCode() {
  return crypto.randomBytes(3).toString("hex").toUpperCase();
}

export async function handleCreateGroup(req, res) {
  try {
    const ownerId = req.user.user_id;
    const { name, description } = req.body;

    if (!name) {
      return res.status(400).json({ message: "Group name is required" });
    }

    let joinCode = generateJoinCode();
    let tries = 0;
    while (tries < 5) {
      const existing = await getGroupByJoinCode(joinCode);
      if (!existing) break;
      joinCode = generateJoinCode();
      tries += 1;
    }

    const group = await createGroup({
      ownerId,
      name,
      description,
      joinCode,
    });

    res.status(201).json({ group });
  } catch (error) {
    console.error("Failed to create group", error);
    res.status(500).json({ message: "Failed to create group" });
  }
}

export async function handleListGroups(req, res) {
  try {
    const ownerId = req.user.user_id;
    const groups = await listGroupsByOwner(ownerId);
    const enriched = await Promise.all(
      groups.map(async (group) => {
        const members = await getGroupMembers(group.group_id);
        const memberIds = members.map((m) => m.user_id);
        const latestMetrics = await Promise.all(
          memberIds.map((id) => getLatestMetricByUser(id)),
        );
        const bmiValues = latestMetrics
          .filter(Boolean)
          .map((metric) => Number(metric.bmi));
        const avgBmi =
          bmiValues.length > 0
            ? Number(
                (
                  bmiValues.reduce((total, value) => total + value, 0) /
                  bmiValues.length
                ).toFixed(1),
              )
            : null;
        const memberCount = members.length;
        return {
          ...group,
          students: memberCount,
          avgBmi,
        };
      }),
    );
    res.json({ groups: enriched });
  } catch (error) {
    console.error("Failed to list groups", error);
    res.status(500).json({ message: "Failed to list groups" });
  }
}

export async function handleJoinGroup(req, res) {
  try {
    const userId = req.user.user_id;
    const { joinCode } = req.body;
    if (!joinCode) {
      return res.status(400).json({ message: "Join code is required" });
    }

    const existingMembership = await getGroupMembershipByUser(userId);
    if (existingMembership) {
      return res.status(400).json({
        message: "Already joined a group. Leave current group first.",
      });
    }

    const group = await getGroupByJoinCode(joinCode);
    if (!group) {
      return res.status(404).json({ message: "Group not found" });
    }

    await addMemberToGroup({ groupId: group.group_id, userId });
    res.json({ message: "Joined group successfully", group });
  } catch (error) {
    console.error("Failed to join group", error);
    res.status(500).json({ message: "Failed to join group" });
  }
}

export async function handleLeaveGroup(req, res) {
  try {
    const userId = req.user.user_id;
    const membership = await getGroupMembershipByUser(userId);
    if (!membership) {
      return res.status(404).json({ message: "No active group membership" });
    }

    await removeMemberFromGroup({
      groupId: membership.group_id,
      userId,
    });
    res.json({ message: "Left group successfully" });
  } catch (error) {
    console.error("Failed to leave group", error);
    res.status(500).json({ message: "Failed to leave group" });
  }
}

export async function handleGetMyGroup(req, res) {
  try {
    const userId = req.user.user_id;
    const membership = await getGroupMembershipByUser(userId);
    if (!membership) {
      return res.status(404).json({ message: "No group membership found" });
    }
    res.json({ group: membership });
  } catch (error) {
    console.error("Failed to fetch group membership", error);
    res.status(500).json({ message: "Failed to fetch group membership" });
  }
}

export async function handleGetGroupMembers(req, res) {
  try {
    const { groupId } = req.params;
    if (!groupId) {
      return res.status(400).json({ message: "Group ID is required" });
    }

    const group = await getGroupById(groupId);
    if (!group) {
      return res.status(404).json({ message: "Group not found" });
    }
    if (group.owner_id !== req.user.user_id) {
      return res.status(403).json({ message: "Not authorized to view this group" });
    }

    const members = await getGroupMembers(group.group_id);
    const userIds = members.map((member) => member.user_id);
    const metrics = await Promise.all(
      userIds.map((id) => getLatestMetricByUser(id)),
    );

    const memberDetails = members.map((member, index) => ({
      ...member,
      metrics: metrics[index] ?? null,
    }));

    res.json({ group, members: memberDetails });
  } catch (error) {
    console.error("Failed to fetch group members", error);
    res.status(500).json({ message: "Failed to fetch group members" });
  }
}

export async function handleUpdateGroup(req, res) {
  try {
    const { groupId } = req.params;
    const { name, description } = req.body;
    const userId = req.user.user_id;

    const group = await getGroupById(groupId);
    if (!group) {
      return res.status(404).json({ message: "Group not found" });
    }
    if (group.owner_id !== userId) {
      return res.status(403).json({ message: "Not authorized to update this group" });
    }

    const updated = await updateGroup(groupId, { name, description });
    res.json({ group: updated });
  } catch (error) {
    console.error("Failed to update group", error);
    res.status(500).json({ message: "Failed to update group" });
  }
}

export async function handleDeleteGroup(req, res) {
  try {
    const { groupId } = req.params;
    const userId = req.user.user_id;

    const group = await getGroupById(groupId);
    if (!group) {
      return res.status(404).json({ message: "Group not found" });
    }
    if (group.owner_id !== userId) {
      return res.status(403).json({ message: "Not authorized to delete this group" });
    }

    await deleteGroup(groupId);
    res.json({ message: "Group deleted successfully" });
  } catch (error) {
    console.error("Failed to delete group", error);
    res.status(500).json({ message: "Failed to delete group" });
  }
}

