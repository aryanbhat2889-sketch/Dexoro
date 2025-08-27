import type { OrderSchemaType } from '@repo/zod/schemas';
import { redisClient } from '@repo/redis';
import type { MappedBinanceCoinsDataType } from '@repo/types';
//WORK STILL REMAINING

const QUEUE_NAME = 'prices';

class OrderService {
  async placeOrder(orderData: OrderSchemaType) {
    const redis = await redisClient();
    let incomingData;
    await redis.subscribe(QUEUE_NAME, (message: string) => {
      const parsedData: MappedBinanceCoinsDataType =
        JSON.parse(message);
      const { data } = parsedData;
      incomingData = {
        symbol: data.symbol,
        ask: data.ask,
        bid: data.bid,
        T: data.T,
      };
    });
    console.log('data', incomingData);
    return;
  }
}
export const orderService = new OrderService();
