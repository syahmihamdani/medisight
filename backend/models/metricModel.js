import pool from "../db/db.js";

export async function createMetric({
  userId,
  age,
  gender,
  heightCm,
  weightKg,
  bmi,
  bmiCategory,
  bmr,
  tee,
  activityLevel,
  activityCalories,
  activityLogs,
}) {
  const result = await pool.query(
    `INSERT INTO health_metrics (
      user_id,
      age,
      gender,
      height_cm,
      weight_kg,
      bmi,
      bmi_category,
      bmr,
      tee,
      activity_level,
      activity_calories,
      activity_logs
    ) VALUES (
      $1, $2, $3, $4, $5,
      $6, $7, $8, $9, $10,
      $11, $12
    )
    RETURNING *`,
    [
      userId,
      age,
      gender,
      heightCm,
      weightKg,
      bmi,
      bmiCategory,
      bmr,
      tee,
      activityLevel,
      activityCalories,
      JSON.stringify(activityLogs ?? []),
    ],
  );
  return result.rows[0];
}

export async function getMetricsByUser(userId, { limit } = {}) {
  const params = [userId];
  let query = `
    SELECT *
    FROM health_metrics
    WHERE user_id = $1
    ORDER BY recorded_at DESC
  `;

  if (limit) {
    query += " LIMIT $2";
    params.push(limit);
  }

  const result = await pool.query(query, params);
  return result.rows;
}

export async function getLatestMetricByUser(userId) {
  const result = await pool.query(
    `
    SELECT *
    FROM health_metrics
    WHERE user_id = $1
    ORDER BY recorded_at DESC
    LIMIT 1
    `,
    [userId],
  );
  return result.rows[0] ?? null;
}

export async function getLatestMetricsForUsers(userIds = []) {
  if (userIds.length === 0) {
    return [];
  }

  const result = await pool.query(
    `
    SELECT hm.*
    FROM health_metrics hm
    INNER JOIN (
      SELECT user_id, MAX(recorded_at) AS latest_recorded_at
      FROM health_metrics
      WHERE user_id = ANY($1::int[])
      GROUP BY user_id
    ) latest ON latest.user_id = hm.user_id
           AND latest.latest_recorded_at = hm.recorded_at
    `,
    [userIds],
  );
  return result.rows;
}

