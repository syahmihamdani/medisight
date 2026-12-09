-- Physimetric database schema
-- Run this file once to bootstrap your PostgreSQL database

CREATE TABLE IF NOT EXISTS users (
  user_id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('user', 'lecturer')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS health_metrics (
  metric_id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
  age INTEGER NOT NULL,
  gender TEXT NOT NULL CHECK (gender IN ('male', 'female')),
  height_cm NUMERIC(8,2) NOT NULL,
  weight_kg NUMERIC(8,2) NOT NULL,
  bmi NUMERIC(8,2) NOT NULL,
  bmi_category TEXT NOT NULL,
  bmr NUMERIC(8,2) NOT NULL,
  tee NUMERIC(8,2) NOT NULL,
  activity_level TEXT NOT NULL,
  activity_calories INTEGER,
  activity_logs JSONB DEFAULT '[]'::jsonb,
  recorded_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS groups (
  group_id SERIAL PRIMARY KEY,
  owner_id INTEGER REFERENCES users(user_id) ON DELETE SET NULL,
  name TEXT NOT NULL,
  description TEXT,
  join_code TEXT UNIQUE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS group_members (
  group_id INTEGER NOT NULL REFERENCES groups(group_id) ON DELETE CASCADE,
  user_id INTEGER NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
  role TEXT DEFAULT 'member',
  joined_at TIMESTAMPTZ DEFAULT NOW(),
  PRIMARY KEY (group_id, user_id)
);

CREATE INDEX IF NOT EXISTS idx_health_metrics_user_recorded_at
  ON health_metrics (user_id, recorded_at DESC);

CREATE INDEX IF NOT EXISTS idx_group_members_user
  ON group_members (user_id);

