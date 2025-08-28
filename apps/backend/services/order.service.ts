import type { OrderSchemaType } from '@repo/zod/schemas';
import { redisClient } from '@repo/redis';
import type { MappedBinanceCoinsDataType } from '@repo/types';

const QUEUE_NAME = 'prices';

class OrderService {
  async placeOrder(orderData: OrderSchemaType) {
    const redis = await redisClient();
    let incomingData;
    const dataArray = [];

    await redis.subscribe(QUEUE_NAME, async (message: string) => {
      const parsedData: MappedBinanceCoinsDataType =
        JSON.parse(message);
      const { data } = parsedData;
      console.log('data', data);
      console.log('code reached here 1');
      incomingData = {
        symbol: data.symbol,
        ask: data.ask,
        bid: data.bid,
        T: data.T,
      };
      console.log('code reached here 2');
      return;
    });
    await redis.unsubscribe(QUEUE_NAME);
    console.log('outside redis subscribe');
    return;
  }
}
export const orderService = new OrderService();
