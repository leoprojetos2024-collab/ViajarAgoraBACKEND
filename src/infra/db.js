import pkg from 'pg'
const { Pool } = pkg
import dotenv from 'dotenv'
dotenv.config()

const pool = new Pool({
  connectionString: "postgresql://neondb_owner:npg_UIHMglb7u4jN@ep-jolly-wave-ac2umj99-pooler.sa-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require",
  ssl: process.env.PG_SSL === "true" ? {
    rejectUnauthorized: process.env.PG_SSL_REJECT_UNAUTHORIZED === "true"
  } : false
});

export default pool;
