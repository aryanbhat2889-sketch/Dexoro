import bcrypt from 'bcrypt';

export const hashPassword = async (pass: string): Promise<string> => {
  const saltRounds = 10;
  const hashedPass = await bcrypt.hash(pass, saltRounds);
  return hashedPass;
};

export const comparePassword = async (
  pass: string,
  dbPass: string
): Promise<boolean> => {
  const comparePass = await bcrypt.compare(pass, dbPass);
  return comparePass;
};
