import type { SignupInputType } from '@repo/zod/schemas';

interface User {
  id: string;
  balance: {
    usd: number;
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
      balance: {
        usd: Math.ceil(Math.random() * 1000),
      },
    };
    this.users.push(user);
  }
  public getUsers() {
    return this.users;
  }
}
