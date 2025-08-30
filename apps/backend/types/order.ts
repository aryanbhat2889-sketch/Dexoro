import type { SymbolTypes } from '@repo/types';
import type { LeverageOptions, TradeType } from './trade';

export type Order = {
  orderId: string;
  userId: string;
  type: TradeType;
  margin: number;
  leverage: LeverageOptions;
  openPrice: number;
  closePrice: number;
  asset: SymbolTypes;
  stopLoss?: number;
  takeProfit?: number;
  pnl?: number;
  status: OrderStatus;
};

export type redisData = {
  asset: SymbolTypes;
  orderId: string;
  openPrice: number;
  closePrice: number;
};

export type dataOrder = {
  orderId: string;
  userId: string;
  type: TradeType;
  margin: number;
  leverage: LeverageOptions;
  openPrice: number;
  closePrice: number;
  asset: SymbolTypes;
  status: OrderStatus;
};

const orderStatus = ['open', 'closed'];
type OrderStatus = (typeof orderStatus)[number];
