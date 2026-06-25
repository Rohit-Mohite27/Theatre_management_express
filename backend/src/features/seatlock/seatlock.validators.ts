import { z } from 'zod';

export const lockSeatsSchema = z.object({
  showtime_id: z.number().int().positive(),
  seat_ids: z.array(z.number().int().positive()).min(1),
});

export const releaseLocksSchema = z.object({
  lock_ids: z.array(z.number().int().positive()).min(1),
});
