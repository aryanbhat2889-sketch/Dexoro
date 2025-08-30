import type { OrderSchemaType } from '@repo/zod/schemas';
import type { dataOrder, redisData } from '../types/order';
import { Users } from '../in_memory_data/users';
import type { UserAccount } from '../types/user.account';
import { OrderData } from '../in_memory_data/order';
import { RedisOrder } from '../utils/redis';
import { marginMultiplierForDecimal } from '../types/decimal';
import { dipForLeverageOrders } from '../utils/leverage';

dipForLeverageOrders();

class OrderService {
  async placeBuyOrder(
    orderData: OrderSchemaType,
    userId: string
  ): Promise<string | void> {
    const getUserInstance = Users.getInstance();
    const user = getUserInstance.getUser(userId);

    if (!user) {
      throw new Error('User not found');
    }

    if (orderData.margin > user?.balance.usd) {
      throw new Error('Insufficient funds');
    }

    const dataRedis: redisData = await RedisOrder(orderData.asset);

    const buyOrderData = {
      asset: dataRedis.asset,
      orderId: dataRedis.orderId,
      openPrice: dataRedis.openPrice,
      closePrice: dataRedis.closePrice,
      leverage: orderData.leverage,
      margin: orderData.margin,
      status: 'open',
      userId,
      type: 'buy',
    };

    this.#buyOrder(buyOrderData, user);

    return dataRedis.orderId;
  }

  #buyOrder(data: dataOrder, user: UserAccount) {
    user.balance.usd -= data.margin * marginMultiplierForDecimal;
    console.log('user balance after updation', user.balance.usd);
    const orderInstance = OrderData.getInstance();
    const orderId = orderInstance.placeOrder(data);
    return orderId;
  }

  async placeSellOrder() {}
}
export const orderService = new OrderService();
