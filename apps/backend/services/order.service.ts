import type { OrderSchemaType } from '@repo/zod/schemas';
import { redisClient } from '@repo/redis';
import {
  PUB_SUB_NAME,
  type DataArrayBinanceCoinsData,
  type MappedBinanceCoinsDataType,
} from '@repo/types';

class OrderService {
  async placeBuyOrder(orderData: OrderSchemaType) {
    const redis = await redisClient();
    const dataArray: DataArrayBinanceCoinsData[] = [];

    await redis.subscribe(PUB_SUB_NAME, async (message: string) => {
      const parsedData: MappedBinanceCoinsDataType =
        JSON.parse(message);

      const { data } = parsedData;

      if (dataArray.length === 1) {
        await redis.unsubscribe(PUB_SUB_NAME);
        return;
      }

      if (orderData.asset !== data.symbol || dataArray.length !== 0) {
        return;
      }
      dataArray.push(data);
      console.log('dataArray', dataArray);
    });

    return;
  }

  #buyOrderWithLeverage() {}

  #buyOrderWithoutLeverage() {}

  async placeSellOrder() {}
}
export const orderService = new OrderService();
