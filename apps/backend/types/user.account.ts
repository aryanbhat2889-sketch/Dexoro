import type { TradeType } from './trade';

export type UserAccount = {
  id: string;
  email: string;
  password: string;
  balance: {
    usd: number;
  };
};

export type UserAccountInfo = Omit<UserAccount, 'password'>;
