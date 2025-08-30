import { redisClient } from '@repo/redis';
import {
  PUB_SUB_NAME,
  type MappedBinanceCoinsDataType,
  type SymbolTypes,
} from '@repo/types';
import type { OrderSchemaType } from '@repo/zod/schemas';
import { v4 as uuidv4 } from 'uuid';
import type { redisData } from '../types/order';

export async function RedisOrder(
  asset: SymbolTypes
): Promise<redisData> {
  return new Promise(async (resolve, reject) => {
    try {
      const redis = await redisClient();

      await redis.subscribe(PUB_SUB_NAME, async (message: string) => {
        const parsedData: MappedBinanceCoinsDataType =
          JSON.parse(message);
        const { data } = parsedData;

        if (asset !== data.symbol) {
          return;
        }

        const redisData = {
          openPrice: data.ask,
          orderId: uuidv4(),
        };
        await redis.unsubscribe(PUB_SUB_NAME);
        resolve(redisData);
      });
    } catch (err) {
      reject(new Error('Error with redis client'));
    }
  });
}
