import type { RedisClientType } from '@redis/client';
import { createClient } from 'redis';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(__dirname, './env') });

let publisher: RedisClientType | null = null;
let subscriber: RedisClientType | null = null;

export async function getPublisher(): Promise<RedisClientType> {
  if (!publisher) {
    publisher = createClient({
      url: process.env.REDIS_URL ?? 'redis://localhost:6379',
    });

    publisher.on('error', (err) =>
      console.error('Redis Publisher Error:', err)
    );
    await publisher.connect();
  }
  return publisher;
}

export async function getSubscriber(): Promise<RedisClientType> {
  if (!subscriber) {
    subscriber = createClient({
      url: process.env.REDIS_URL ?? 'redis://localhost:6379',
    });

    subscriber.on('error', (err) =>
      console.error('Redis Subscriber Error:', err)
    );
    await subscriber.connect();
  }
  return subscriber;
}
