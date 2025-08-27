import type {
  SigninInputType,
  SignupInputType,
} from '@repo/zod/schemas';

import type { UserAccountInfo } from '../types/user.account';
import { Users } from '../in_memory_data/users';

class UserService {
  async addUser(data: SignupInputType): Promise<void> {
    const userInstance = Users.getInstance();
    const users = userInstance.getUsers();

    const isUser = users.find((user) => user.id === data.id);

    if (isUser) {
      throw new Error('Email already in use');
    }

    userInstance.addUser(data);
  }

  async getUser(data: SigninInputType): Promise<UserAccountInfo> {
    const userInstance = Users.getInstance();
    const users = userInstance.getUsers();
    const isUser = users.find((user) => data.id === user.id);

    if (!isUser) {
      throw new Error('User does not exist');
    }

    if (isUser.password !== data.password) {
      throw new Error('Incorrect password');
    }

    return {
      id: isUser.id,
      balance: isUser.balance,
    };
  }
  async getUserBalance(
    data: SigninInputType
  ): Promise<UserAccountInfo> {
    const userInstance = Users.getInstance();
    const users = userInstance.getUsers();
    const isUser = users.find((user) => data.id === user.id);

    if (!isUser) {
      throw new Error('User does not exist');
    }

    if (isUser.password !== data.password) {
      throw new Error('Incorrect password');
    }

    return {
      id: isUser.id,
      balance: isUser.balance,
    };
  }
}

export const userService = new UserService();
