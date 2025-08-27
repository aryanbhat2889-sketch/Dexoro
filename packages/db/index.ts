import dotenv from 'dotenv';
import path from 'path';
import { Pool } from 'pg';
import { schema } from './schema';

dotenv.config({ path: path.resolve(__dirname, './env') });

const dbUrl =
  process.env.DATABASE_URL ||
  'postgresql://myuser:mypassword@localhost:5432/mydatabase';

export const pool = new Pool({
  connectionString: dbUrl,
});

const initialiseTimeScale =
  'CREATE EXTENSION IF NOT EXISTS timescaledb CASCADE;';

async function initDb() {
  try {
    await pool
      .query(initialiseTimeScale)
      .then(() => console.log('✅ Timescale extension initialised'));

    await pool
      .query(schema)
      .then(() => console.log('✅ Schema initialised'));
  } catch (err) {
    console.error('❌ Error initialising database:', err);
  } finally {
    await pool.end();
  }
}

initDb();
