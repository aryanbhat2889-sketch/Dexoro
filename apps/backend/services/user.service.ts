import type { SignupInputType } from '@repo/zod/schemas';
import { Users } from '../users';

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
}

export const userService = new UserService();
