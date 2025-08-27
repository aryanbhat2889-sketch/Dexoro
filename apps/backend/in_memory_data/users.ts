import type { SignupInputType } from '@repo/zod/schemas';
import type { UserAccount } from '../types/user.account';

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

  public addUser(userData: SignupInputType) {
    const user = {
      id: userData.id,
      password: userData.password,
      balance: {
        usd: {
          qty: Math.ceil(Math.random() * 10000),
        },
      },
    };
    this.users.push(user);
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
