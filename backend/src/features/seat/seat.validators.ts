import { z } from 'zod';
import { SeatStatus } from '@prisma/client';

export const seatSchema = z.object({
  screen_id: z.number().int().positive(),
  seat_no: z.string().min(1),
  row_no: z.string().optional(),
  col_no: z.number().int().optional(),
  seat_type: z.string().min(1),
  is_accessible: z.boolean().optional(),
  status: z.nativeEnum(SeatStatus).optional(),
  maintenance_reason: z.string().optional().nullable(),
});

export const bulkSeatSchema = z.object({
  screen_id: z.number().int().positive(),
  seats: z.array(
    z.object({
      seat_no: z.string().min(1),
      row_no: z.string().optional(),
      col_no: z.number().int().optional(),
      seat_type: z.string().min(1),
      is_accessible: z.boolean().optional(),
    })
  ).min(1),
});

export const updateSeatSchema = seatSchema.partial();
