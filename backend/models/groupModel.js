import pool from "../db/db.js";

export async function createGroup({ ownerId, name, description, joinCode }) {
  const result = await pool.query(
    `
    INSERT INTO groups (owner_id, name, description, join_code)
    VALUES ($1, $2, $3, $4)
    RETURNING *
    `,
    [ownerId, name, description, joinCode],
  );
  return result.rows[0];
}

export async function listGroupsByOwner(ownerId) {
  const result = await pool.query(
    `
    SELECT *
    FROM groups
    WHERE owner_id = $1
    ORDER BY created_at DESC
    `,
    [ownerId],
  );
  return result.rows;
}

export async function getGroupByJoinCode(joinCode) {
  const result = await pool.query(
    `
    SELECT *
    FROM groups
    WHERE UPPER(join_code) = UPPER($1)
    `,
    [joinCode],
  );
  return result.rows[0] ?? null;
}

export async function getGroupById(groupId) {
  const result = await pool.query(
    `
    SELECT *
    FROM groups
    WHERE group_id = $1
    `,
    [groupId],
  );
  return result.rows[0] ?? null;
}

export async function addMemberToGroup({ groupId, userId }) {
  const result = await pool.query(
    `
    INSERT INTO group_members (group_id, user_id)
    VALUES ($1, $2)
    ON CONFLICT (group_id, user_id) DO UPDATE SET joined_at = NOW()
    RETURNING *
    `,
    [groupId, userId],
  );
  return result.rows[0];
}

export async function removeMemberFromGroup({ groupId, userId }) {
  const result = await pool.query(
    `
    DELETE FROM group_members
    WHERE group_id = $1 AND user_id = $2
    RETURNING *
    `,
    [groupId, userId],
  );
  return result.rows[0] ?? null;
}

export async function getGroupMembershipByUser(userId) {
  const result = await pool.query(
    `
    SELECT gm.*, g.name, g.description, g.join_code
    FROM group_members gm
    INNER JOIN groups g ON g.group_id = gm.group_id
    WHERE gm.user_id = $1
    `,
    [userId],
  );
  return result.rows[0] ?? null;
}

export async function countMembersForGroup(groupId) {
  const result = await pool.query(
    `
    SELECT COUNT(*) AS count
    FROM group_members
    WHERE group_id = $1
    `,
    [groupId],
  );
  return Number(result.rows[0]?.count ?? 0);
}

export async function getGroupMembers(groupId) {
  const result = await pool.query(
    `
    SELECT u.user_id, u.name, u.email, u.role, gm.joined_at
    FROM group_members gm
    INNER JOIN users u ON u.user_id = gm.user_id
    WHERE gm.group_id = $1
    ORDER BY u.name ASC
    `,
    [groupId],
  );
  return result.rows;
}

export async function updateGroup(groupId, { name, description }) {
  const result = await pool.query(
    `
    UPDATE groups
    SET name = $2, description = $3
    WHERE group_id = $1
    RETURNING *
    `,
    [groupId, name, description],
  );
  return result.rows[0];
}

export async function deleteGroup(groupId) {
  const result = await pool.query(
    `
    DELETE FROM groups
    WHERE group_id = $1
    RETURNING *
    `,
    [groupId],
  );
  return result.rows[0];
}

