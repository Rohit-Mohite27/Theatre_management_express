import { z } from 'zod';

export const foodSchema = z.object({
  food_name: z.string().min(1),
  description: z.string().optional().nullable(),
  price: z.number().positive(),
  category: z.string().min(1),
  is_available: z.boolean().optional(),
});

export const updateFoodSchema = foodSchema.partial();
