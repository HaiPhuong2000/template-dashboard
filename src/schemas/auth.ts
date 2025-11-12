import { z } from 'zod';

// Login schema
export const loginSchema = z.object({
  email: z
    .string({
      message: 'Email is required',
    })
    .min(1, 'Email is required')
    .email('Please enter a valid email address'),
  password: z
    .string({
      message: 'Password is required',
    })
    .min(1, 'Password is required')
    .min(6, 'Password must be at least 6 characters'),
});

// Type inference from schema
export type LoginFormValues = z.infer<typeof loginSchema>;

