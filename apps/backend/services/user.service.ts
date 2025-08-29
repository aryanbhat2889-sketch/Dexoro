import type {
  SigninInputType,
  SignupInputType,
} from '@repo/zod/schemas';
import jwt from 'jsonwebtoken';

import type { UserAccountInfo } from '../types/user.account';
import { Users } from '../in_memory_data/users';
import { comparePassword, hashPassword } from '../utils/password';

class UserService {
  async addUser(data: SignupInputType): Promise<string> {
    const userInstance = Users.getInstance();
    const users = userInstance.getUsers();

    const isUser = users.find((user) => user.email === data.email);

    if (isUser) {
      throw new Error('Email already in use');
    }

    const hashedPassword = await hashPassword(data.password);

    data = {
      email: data.email,
      password: hashedPassword,
    };

    const createdUserId = userInstance.addUser(data);
    return createdUserId;
  }

  async getUser(data: SigninInputType): Promise<string> {
    const userInstance = Users.getInstance();
    const users = userInstance.getUsers();
    const isUser = users.find((user) => data.email === user.email);

    if (!isUser) {
      throw new Error('User does not exist');
    }
    const isPasswordCorrect = await comparePassword(
      data.password,
      isUser.password
    );
    if (!isPasswordCorrect) {
      throw new Error('Incorrect password');
    }

    const token = jwt.sign({ id: isUser.id }, process.env.JWT_SECRET);
    return token;
  }
  async getUserBalance(data: SigninInputType) {
    const userInstance = Users.getInstance();
    const users = userInstance.getUsers();
    const isUser = users.find((user) => data.email === user.email);

    if (!isUser) {
      throw new Error('User does not exist');
    }

    if (isUser.password !== data.password) {
      throw new Error('Incorrect password');
    }

    return {
      balance: isUser.balance,
    };
  }
}

export const userService = new UserService();
