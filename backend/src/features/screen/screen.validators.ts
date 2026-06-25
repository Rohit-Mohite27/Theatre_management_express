import { z } from 'zod';

export const createScreenSchema = z.object({
  theatre_id: z.number().int().positive(),
  screen_no: z.number().int().positive(),
  screen_type: z.string().min(1).max(100),
});

export const updateScreenSchema = z.object({
  theatre_id: z.number().int().positive().optional(),
  screen_no: z.number().int().positive().optional(),
  screen_type: z.string().min(1).max(100).optional(),
});
