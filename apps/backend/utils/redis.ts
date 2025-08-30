import { redisClient } from '@repo/redis';
import {
  PUB_SUB_NAME,
  type MappedBinanceCoinsDataType,
  type SymbolTypes,
} from '@repo/types';

import { v4 as uuidv4 } from 'uuid';
import type { redisData } from '../types/order';

export async function RedisOrder(
  asset: SymbolTypes
): Promise<redisData> {
  return new Promise(async (resolve, reject) => {
    try {
      const redis = await redisClient();
      let resolved = false;

      await redis.subscribe(PUB_SUB_NAME, async (message: string) => {
        const parsedData: MappedBinanceCoinsDataType =
          JSON.parse(message);
        const { data } = parsedData;

        const redisData = [];

        if (resolved) return;
        if (data.symbol === asset && redisData.length === 0) {
          resolved = true;
          console.log('data.symbol inside redis.ts', data.symbol);
          await redis.unsubscribe(PUB_SUB_NAME);
          redisData.push({
            asset: data.symbol,
            openPrice: data.ask,
            closePrice: data.bid,
            orderId: uuidv4(),
          });
          // setTimeout(() => {}, 1000);
          resolve(redisData[0]);
        }
      });
    } catch (err) {
      reject(new Error('Error with redis client'));
    }
  });
}
