import { z } from 'zod';
import { FulfillmentType, FoodOrderStatus } from '@prisma/client';

export const createBookingFoodSchema = z.object({
  booking_id: z.number().int().positive(),
  items: z.array(
    z.object({
      food_id: z.number().int().positive(),
      quantity: z.number().int().positive(),
      fulfillment_type: z.nativeEnum(FulfillmentType).optional(),
    })
  ).min(1),
});

export const updateBookingFoodStatusSchema = z.object({
  status: z.nativeEnum(FoodOrderStatus),
  staff_id: z.number().int().positive().optional(),
});
