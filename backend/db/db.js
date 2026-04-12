import pg from "pg";
import dotenv from "dotenv";
dotenv.config();

const { Pool } = pg;

const poolDetails = process.env.DATABASE_URL
  ? {
      connectionString: process.env.DATABASE_URL,
      ssl: { rejectUnauthorized: false }
    }
  : {
      user: process.env.PG_USER,
      host: process.env.PG_HOST,
      database: process.env.PG_DB,
      password: process.env.PG_PASSWORD,
      port: process.env.PG_PORT,
    };

const pool = new Pool(poolDetails);

export default pool;
