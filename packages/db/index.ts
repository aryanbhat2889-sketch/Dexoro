import { Client } from 'pg';

export const pool = new Client({
  connectionString: process.env.TIMESCALE_DB,
});

await pool.connect();

export default pool;
