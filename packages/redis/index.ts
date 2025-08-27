import type { RedisClientType } from '@redis/client';
import { createClient } from 'redis';
import dotenv from 'dotenv';
import path from 'path';
import type { MappedBinanceCoinsDataType } from '@repo/types';

dotenv.config({ path: path.resolve(__dirname, './env') });

let client: RedisClientType | null = null;

export async function redisClient(): Promise<RedisClientType> {
  if (!client) {
    client = createClient({
      url: process.env.REDIS_URL ?? 'redis://localhost:6379',
    });

    client.on('error', (err) =>
      console.error('Redis client Error:', err)
    );
    await client.connect();
  }
  return client;
}

export async function enqueue(
  queueName: string,
  payload: MappedBinanceCoinsDataType
) {
  const redis = await redisClient();
  const payloadStringified = JSON.stringify(payload);
  await redis.lPush(queueName, payloadStringified);
}

export async function dequeueTillLimit(
  queueName: string,
  limit: number
) {
  const redis = await redisClient();
  const items = await redis.rPopCount(queueName, limit);
  return items;
}

export async function queueLength(
  queueName: string
): Promise<number> {
  const redis = await redisClient();
  return redis.lLen(queueName);
}
