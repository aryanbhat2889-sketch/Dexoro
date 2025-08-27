export type UserAccount = {
  id: string;
  password: string;
  balance: {
    usd: number;
    btc?: number;
    eth?: number;
  };
};
