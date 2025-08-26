import { z } from 'zod';

export const SignupInputSchema = z.object({
  id: z.string(),
  password: z.string().min(8).max(32),
});

export type SignupInputType = z.infer<typeof SignupInputSchema>;
