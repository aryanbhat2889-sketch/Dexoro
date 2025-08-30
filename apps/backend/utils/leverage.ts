import { redisClient } from '@repo/redis';
import { OrderData } from '../in_memory_data/order';
import {
  PUB_SUB_NAME,
  type MappedBinanceCoinsDataType,
} from '@repo/types';
import type { Order } from '../types/order';

export const dipForLeverageOrders = async () => {
  const redis = await redisClient();

  await redis.subscribe(PUB_SUB_NAME, (message) => {
    const orders = OrderData.getInstance().getOpenOrders();
    const parsedData: MappedBinanceCoinsDataType =
      JSON.parse(message);
    const { data } = parsedData;
    if (orders.length === 0) {
      return;
    }

    orders.forEach((order) => {
      if (order.leverage !== 1 && order.asset === data.symbol) {
        if (order.type === 'buy') {
          const exposure = order.margin * order.leverage;
          const pnl =
            (data.bid - order.openPrice) *
            (exposure / order.openPrice);

          if (pnl + order.margin <= 0) {
            CancelOrder(order, pnl, data.bid);
          }
        }
      }
    });
  });
};

function CancelOrder(order: Order, pnl: number, closePrice: number) {
  order.status = 'closed';
  order.pnl = pnl;
  order.closePrice = closePrice;
}
