import type { BinanceCoins } from '@repo/types';
import type { TradeType } from './trade';

export type Order = {
  id: string;
  type: TradeType;
  qty: number;
  asset: BinanceCoins;
  stopLoss?: number;
  takeProfit?: number;
  userId: string;
  assetPrice: number;
};
