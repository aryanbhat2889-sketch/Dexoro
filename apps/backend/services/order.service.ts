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
    const orderMargin = orderData.margin * marginMultiplierForDecimal;
    if (orderMargin > user?.balance.usd) {
      throw new Error('Insufficient funds');
    }
    console.log('redisAsset', orderData.asset);
    const dataRedis: redisData = await RedisOrder(orderData.asset);

    const buyOrderData = {
      asset: dataRedis.asset,
      orderId: dataRedis.orderId,
      openPrice: dataRedis.openPrice,
      closePrice: dataRedis.closePrice,
      leverage: orderData.leverage,
      margin: orderMargin,
      status: 'open',
      userId,
      type: 'buy',
    };

    this.#buyOrder(buyOrderData, user);

    return dataRedis.orderId;
  }

  #buyOrder(data: dataOrder, user: UserAccount) {
    console.log('data', data.margin, 'user', user.balance.usd);
    user.balance.usd -= data.margin;
    console.log('user balance after updation', user.balance.usd);
    const orderId = OrderData.getInstance().placeOrder(data);
    console.log(
      'OPEN ORDERS',
      OrderData.getInstance().getOpenOrders()
    );
    console.log(
      'CLOSED ORDERS',
      OrderData.getInstance().getClosedOrders()
    );
    return orderId;
  }

  async placeSellOrder() {}
}
export const orderService = new OrderService();
