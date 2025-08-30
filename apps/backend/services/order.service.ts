import type { OrderSchemaType } from '@repo/zod/schemas';
import { redisClient } from '@repo/redis';
import {
  PUB_SUB_NAME,
  type DataArrayBinanceCoinsData,
  type MappedBinanceCoinsDataType,
} from '@repo/types';
import type { dataOrder } from '../types/order';
import { Users } from '../in_memory_data/users';
import type { UserAccount } from '../types/user.account';
import { OrderData } from '../in_memory_data/order';

class OrderService {
  async placeBuyOrder(orderData: OrderSchemaType, userId: string) {
    const getUserInstance = Users.getInstance();
    const user = getUserInstance.getUser(userId);
    console.log('user balance before updation', user?.balance.usd);
    if (!user) {
      throw new Error('User not found');
    }

    if (orderData.margin > user?.balance.usd) {
      throw new Error('Insufficient funds');
    }

    const redis = await redisClient();
    const dataArray: DataArrayBinanceCoinsData[] = [];

    let orderId;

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

      const dataOrder = {
        userId,
        type: orderData.type,
        margin: orderData.margin,
        leverage: orderData.leverage,
        openPrice: dataArray[0].ask,
        asset: orderData.asset,
        status: 'open',
      };

      orderId = await this.#buyOrder(dataOrder, user);
    });

    return orderId;
  }

  async #buyOrder(data: dataOrder, user: UserAccount) {
    user.balance.usd -= data.margin;
    console.log('user balance after sub margin', user.balance.usd);

    const orderInstance = OrderData.getInstance();
    const orderId = orderInstance.placeOrder(data);

    return orderId;
  }

  async placeSellOrder() {}
}
export const orderService = new OrderService();
