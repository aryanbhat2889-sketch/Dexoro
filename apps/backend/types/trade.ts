const tradeType = ['buy', 'sell'];
export type TradeType = (typeof tradeType)[number];
export type LeverageOptions = 1 | 5 | 10 | 20 | 100;
