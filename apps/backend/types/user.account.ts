export type UserAccount = {
  id: string;
  password: string;
  balance: {
    usd: {
      qty: number;
    };
    btc?: {
      qty: number;
      type: TradeType;
    };
    eth?: {
      qty: number;
      type: TradeType;
    };
  };
};

type TradeType = 'buy' | 'sell';
