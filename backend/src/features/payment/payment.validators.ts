import { z } from 'zod';

export const initiatePaymentSchema = z.object({
  booking_id: z.number().int().positive(),
});

export const verifyPaymentSchema = z.object({
  payment_id: z.number().int().positive(),
  gateway_order_id: z.string().min(1),
  gateway_signature: z.string().min(1),
  paid_amount: z.number().positive(),
  provider: z.string().min(1),
});
