import type { RedisClientType } from '@redis/client';
import { createClient } from 'redis';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(__dirname, './env') });

let redisClient: RedisClientType | null = null;

export async function getRedisClient(): Promise<RedisClientType> {
  if (!redisClient) {
    redisClient = createClient({
      url: process.env.REDIS_URL ?? 'redis://localhost:6379',
    });

    await redisClient.connect();
  }
  return redisClient;
}
