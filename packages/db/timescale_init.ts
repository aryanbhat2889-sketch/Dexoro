import { Client } from 'pg';
import { initSql } from './initSql';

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
    console.log('Tables created');
  } catch (error) {
    console.error('Error initializing database:', error);
    throw error;
  } finally {
    await client.end();
  }
}

main().catch(console.error);
