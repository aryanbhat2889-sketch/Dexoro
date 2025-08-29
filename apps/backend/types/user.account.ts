import type { TradeType } from './trade';

export type UserAccount = {
  id: string;
  email: string;
  password: string;
  balance: {
    usd: {
      qty: number;
    };
  };
};

export type UserAccountInfo = Omit<UserAccount, 'password'>;
