import { readFileSync } from 'fs';
import { Client } from 'pg';

const initSql = readFileSync('./timescale.sql', 'utf-8');

async function main() {
  if (!process.env.TIMESCALE_DB)
    throw new Error('Cannot find timescale DB');

  const client = new Client({
    connectionString: process.env.TIMESCALE_DB,
  });

  await client.connect();

  try {
    const statements = initSql
      .split(';')
      .map((s) => s.trim())
      .filter((s) => s.length > 0);

    for (const stmt of statements) {
      await client.query(stmt);
    }
  } catch (error) {
    console.error('Error initializing database:', error);
    throw error;
  } finally {
    await client.end();
  }
}

main().catch(console.error);
