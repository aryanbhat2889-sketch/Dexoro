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
    const orders = OrderData.getInstance().getOrders();
    const parsedData: MappedBinanceCoinsDataType =
      JSON.parse(message);
    const { data } = parsedData;

    if (orders.length === 0) {
      return;
    }

    orders.forEach((order) => {
      if (order.leverage !== 1 && order.asset === data.symbol) {
        const loss =
          (order.openPrice - data.bid) *
          ((order.margin * order.leverage) / order.openPrice);

        if (loss > order.margin) {
          CancelOrder(order, loss, data.bid);
        }
      }
    });
  });
};

function CancelOrder(order: Order, loss: number, closePrice: number) {
  order.status = 'closed';
  order.pnl = loss;
  order.closePrice = closePrice;
}
