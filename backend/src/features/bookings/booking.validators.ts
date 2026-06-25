import { z } from 'zod';
import { BookingStatus } from '@prisma/client';

export const createBookingSchema = z.object({
  showtime_id: z.number().int().positive(),
  seat_ids: z.array(z.number().int().positive()).min(1),
  ticket_price_per_seat: z.number().positive(),
});

export const updateBookingSchema = z.object({
  status: z.nativeEnum(BookingStatus),
});
