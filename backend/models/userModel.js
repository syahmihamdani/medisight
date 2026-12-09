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
    "INSERT INTO users (name, email, password_hash, role, is_verified) VALUES ($1, $2, $3, $4, false) RETURNING *",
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

export async function setVerificationOtp(email, otp, expiresAt) {
  const result = await pool.query(
    "UPDATE users SET verification_otp = $1, otp_expires_at = $2 WHERE email = $3 RETURNING user_id, email",
    [otp, expiresAt, email]
  );
  return result.rows[0];
}

export async function verifyUserOtp(email, otp) {
  const result = await pool.query(
    "SELECT user_id, verification_otp, otp_expires_at FROM users WHERE email = $1",
    [email]
  );
  const user = result.rows[0];
  if (!user) return { success: false, reason: "User not found" };
  if (user.verification_otp !== otp) return { success: false, reason: "Invalid verification code" };
  if (new Date() > new Date(user.otp_expires_at)) return { success: false, reason: "Verification code has expired" };

  await pool.query(
    "UPDATE users SET is_verified = true, verification_otp = NULL, otp_expires_at = NULL WHERE email = $1",
    [email]
  );
  return { success: true };
}

export async function updateUnverifiedUser(email, name, passwordHash, role) {
  const result = await pool.query(
    "UPDATE users SET name = $1, password_hash = $2, role = $3 WHERE email = $4 AND is_verified = false RETURNING *",
    [name, passwordHash, role, email]
  );
  return result.rows[0];
}