import { z } from 'zod';

export const createShowtimeSchema = z.object({
  movie_id: z.number().int().positive(),
  movie_variant_id: z.number().int().positive().optional().nullable(),
  screen_id: z.number().int().positive(),
  start_time: z.string().min(1),
  end_time: z.string().min(1),
  status: z.string().default('upcoming'),
});

export const updateShowtimeSchema = createShowtimeSchema.partial();
