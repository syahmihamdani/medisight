import pool from "../db/db.js";

export async function getAllUsers() {
  const result = await pool.query("SELECT * FROM users ORDER BY user_id ASC");
  return result.rows;
}

export async function getUserById(id) {
  const result = await pool.query("SELECT * FROM users WHERE user_id = $1", [id]);
  return result.rows[0];
}

export async function getUserByEmail(email) {
  const result = await pool.query("SELECT * FROM users WHERE email = $1", [email]);
  return result.rows[0];
}

export async function createUser(name, email, passwordHash, role) {
  const result = await pool.query(
    "INSERT INTO users (name, email, password_hash, role) VALUES ($1, $2, $3, $4) RETURNING *",
    [name, email, passwordHash, role]
  );
  return result.rows[0];
}

export async function deleteUser(id) {
  const result = await pool.query("DELETE FROM users WHERE user_id = $1 RETURNING *", [id]);
  return result.rows[0];
}

export async function updateUserPassword(email, newPasswordHash) {
  const result = await pool.query(
    "UPDATE users SET password_hash = $1 WHERE email = $2 RETURNING user_id, name, email, role",
    [newPasswordHash, email]
  );
  return result.rows[0];
}

export async function getUsersByIds(ids = []) {
  if (ids.length === 0) return [];
  const result = await pool.query(
    `SELECT user_id, name, email, role
     FROM users
     WHERE user_id = ANY($1::int[])`,
    [ids],
  );
  return result.rows;
}