import type { SignupInputType } from '@repo/zod/schemas';

interface User {
  id: string;
  password: string;
  balance: {
    usd: number;
    btc?: number;
    eth?: number;
  };
}

export class Users {
  private static instance: Users;
  private users: User[] = [];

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
        usd: Math.ceil(Math.random() * 10000),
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
}
