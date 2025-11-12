import { z } from 'zod';

// Schema for creating/updating a post
export const postFormSchema = z.object({
  userId: z
    .number({
      message: 'User ID must be a number',
    })
    .int('User ID must be an integer')
    .positive('User ID must be a positive number')
    .min(1, 'User ID must be at least 1'),
  title: z
    .string({
      message: 'Title is required',
    })
    .min(1, 'Title cannot be empty')
    .min(3, 'Title must be at least 3 characters')
    .max(200, 'Title must not exceed 200 characters')
    .trim(),
  body: z
    .string({
      message: 'Body is required',
    })
    .min(1, 'Body cannot be empty')
    .min(10, 'Body must be at least 10 characters')
    .max(500, 'Body must not exceed 500 characters')
    .trim(),
});

// Type inference from schema
export type PostFormValues = z.infer<typeof postFormSchema>;
