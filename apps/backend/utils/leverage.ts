import { OrderData } from '../in_memory_data/order';

export const dipForLeverageOrders = () => {
  const orderInstance = OrderData.getInstance();
  const orders = orderInstance.getOrders();
};
