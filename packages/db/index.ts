import { Client } from 'pg';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(__dirname, './.env') });

export const pool = new Client({
  connectionString: process.env.TIMESCALE_DB,
});

export const dbConnect = async () => {
  try {
    await pool.connect();
    console.log('db connected');
  } catch (e) {
    console.error('error while connecting to db', e);
  }
};
