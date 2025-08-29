import bcrypt from 'bcrypt';

export const hashPassword = async (pass: string): Promise<string> => {
  const saltRounds = 10;
  const hashedPass = await bcrypt.hash(pass, saltRounds);
  return hashedPass;
};
