import { Pool } from "pg";

const pool = new Pool({
  host: "localhost",
  port: 5432,
  user: "postgres",
  database: "sms",
});

export const checkDatabase = async () => {
  try {
    await pool.query("SELECT NOW()");
    console.log("Database connected");
  } catch (error) {
    console.error("Database connection failed:", error.message);
  }
};

export default pool;
