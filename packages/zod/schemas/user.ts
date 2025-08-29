import { z } from 'zod';

export const SignupInputSchema = z.object({
  email: z.string(),
  password: z.string().min(8).max(32),
});

export type SignupInputType = z.infer<typeof SignupInputSchema>;

export const SigninInputSchema = z.object({
  email: z.string(),
  password: z.string().min(8).max(32),
});

export type SigninInputType = z.infer<typeof SigninInputSchema>;
