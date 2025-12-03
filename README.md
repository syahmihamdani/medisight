
  # Medisight

  This is a code bundle for Medisight. The original project is available at https://www.figma.com/design/kIQEzw5UrPG0ouuJJh0MpP/Medisight.

  ## Prerequisites

  - Node.js 18+
  - PostgreSQL 13+

  ## Environment

  1. Copy `env.example` to `.env` and update the values for both the frontend (`VITE_API_BASE_URL`) and backend (database credentials, `JWT_SECRET`, `GEMINI_API_KEY`, etc.).
  2. For the backend, make sure the `CLIENT_ORIGIN` matches the URL where Vite runs (default `http://localhost:5173`).

  ## Backend Setup

  ```bash
  cd backend
  npm install
  # seed the database tables
  psql -d <your_db_name> -f db/schema.sql
  npm run dev
  ```

  The API defaults to `http://localhost:5000`.

  ## Frontend Setup

  ```bash
  npm install
  npm run dev
  ```

  The Vite dev server defaults to `http://localhost:5173`.
  