# Physimetric (MediSight)

Physimetric is a health and physical-activity tracking app for students and lecturers. Students log their body data and weekly activities. The app calculates health metrics (BMI, BMR, TEE, MET-minutes) and gives AI-powered recommendations. Lecturers manage student groups and analyze group health data with AI.

It runs as a web app and as an Android app (via Capacitor), and supports English and Indonesian.

## Features

**Students**
- Register with email OTP verification, log in, reset password (identity check via email + name)
- Enter health data: age, gender, height, weight
- Log physical activities from 220+ entries with validated MET values (duration + frequency)
- Automatic BMI, BMR, TEE and physical-activity-level calculation
- Metric history with charts
- Personalized recommendations
- AI health assistant (Google Gemini, with offline fallback answers)
- Join or leave a lecturer's group

**Lecturers**
- Create, edit and delete student groups
- View student and group statistics
- AI group analysis

## Tech Stack

| Part | Technology |
|------|------------|
| Frontend | React 18, TypeScript, Vite, Tailwind, Radix UI, Recharts |
| Mobile | Capacitor 8 (Android) |
| Backend | Node.js, Express 5 |
| Database | PostgreSQL |
| Auth | JWT, bcrypt |
| AI | Google Gemini (`@google/generative-ai`) |
| Email | Nodemailer (Gmail SMTP) |
| Deployment | Vercel (backend) |

## Project Structure

```
.
├── src/                  # React frontend
│   ├── components/       # Pages: Login, UserDashboard, ActivityTracker, History,
│   │                     # Recommendations, HealthAIAssistant, LecturerDashboard, ...
│   ├── context/          # AuthContext (login state)
│   ├── data/             # Physical activities (MET values), PA levels
│   ├── i18n/             # English / Indonesian translations
│   ├── lib/api.ts        # API client
│   ├── utils/            # AI fallbacks, AI response formatting
│   └── md/               # Feature guides
├── backend/              # Express API
│   ├── routes/           # users, metrics, groups, recommendations, ai
│   ├── controllers/      # Request handlers
│   ├── models/           # DB queries
│   ├── services/         # Email, recommendation logic
│   ├── middleware/       # JWT auth + role check
│   ├── db/schema.sql     # Database schema
│   └── index.js          # Server entry
├── android/              # Capacitor Android project
├── base/reports/         # Research and financial reports
└── capacitor.config.json
```

## Getting Started

### Prerequisites
- Node.js 20+
- PostgreSQL
- Android Studio (only for the Android build)

### 1. Database

Create a PostgreSQL database, then load the schema:

```bash
psql -U <user> -d <database> -f backend/db/schema.sql
```

Tables: `users`, `health_metrics`, `groups`, `group_members`.

### 2. Backend

Create `backend/.env`:

```env
PORT=5000
CLIENT_ORIGIN=http://localhost:3000
JWT_SECRET=your_secret
GEMINI_API_KEY=your_gemini_key
PG_USER=postgres
PG_HOST=localhost
PG_DB=physimetric
PG_PASSWORD=your_password
PG_PORT=5432
EMAIL_USER=your_gmail@gmail.com
EMAIL_APP_PASSWORD=your_gmail_app_password
```

Run it:

```bash
cd backend
npm install
npm run dev
```

Check `http://localhost:5000/health` returns `{"status":"ok"}`.

### 3. Frontend

Create `.env` in the project root:

```env
VITE_API_BASE_URL=http://localhost:5000
```

Run it:

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

### 4. Android (optional)

```bash
npm run build
npx cap sync android
npx cap open android
```

Build and run from Android Studio.

## API Overview

All routes except register/login/password/OTP need a JWT `Authorization: Bearer <token>` header.

| Route | Description |
|-------|-------------|
| `POST /api/users/register`, `/login`, `/verify-otp`, `/resend-otp` | Account and email verification |
| `POST /api/users/verify-identity`, `/reset-password` | Forgot password |
| `GET /api/users/me` | Current user profile |
| `GET/POST /api/metrics`, `GET /api/metrics/latest` | Health metrics |
| `POST /api/recommendations` | Health recommendations |
| `GET /api/groups/mine`, `POST /join`, `POST /leave` | Student group actions |
| `GET/POST/PUT/DELETE /api/groups` | Group management (lecturer) |
| `POST /api/ai/health-question` | AI health assistant |
| `POST /api/ai/group-analysis` | AI group analysis (lecturer) |

## Scripts

| Where | Command | Action |
|-------|---------|--------|
| root | `npm run dev` | Start frontend dev server |
| root | `npm run build` | Build frontend to `build/` |
| backend | `npm run dev` | Start API with nodemon |
| backend | `npm start` | Start API |

## Attributions

See [Attributions.md](Attributions.md).
