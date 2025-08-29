import type { BinanceCoins } from '@repo/types';
import type { LeverageOptions, TradeType } from './trade';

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

export type PlacedOrder = {
  type: TradeType;
  qty: number;
  leverage: LeverageOptions;
};
