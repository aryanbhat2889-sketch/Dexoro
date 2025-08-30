import type { SignupInputType } from '@repo/zod/schemas';
import type { UserAccount } from '../types/user.account';
import { v4 as uuidv4 } from 'uuid';
import { marginMultiplierForDecimal } from '../types/decimal';

export class Users {
  private static instance: Users;
  private users: UserAccount[] = [];

  private constructor() {}

  public static getInstance(): Users {
    if (!Users.instance) {
      Users.instance = new Users();
    }
    return Users.instance;
  }

  public addUser(userData: SignupInputType): string {
    const usd = 5000 * marginMultiplierForDecimal;
    const user = {
      id: uuidv4(),
      email: userData.email,
      password: userData.password,
      balance: {
        usd,
      },
    };
    this.users.push(user);

    return user.id;
  }
  public getUsers() {
    return this.users;
  }
  public getUser(id: string) {
    return this.users.find((user) => user.id === id);
  }
  public getUserBalance(id: string) {
    const user = this.users.find((user) => user.id === id);
    return user?.balance;
  }
}
