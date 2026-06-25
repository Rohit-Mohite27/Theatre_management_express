import { NextFunction, Request, Response } from 'express';
import {
  getPaymentByBookingService,
  initiatePaymentService,
  verifyPaymentService,
} from './payment.service';
import { sendSuccess, sendError } from '../../core/utils/response';
import { AuthRequest } from '../../core/middleware/auth.middleware';

export async function initiatePayment(req: Request, res: Response, next: NextFunction) {
  try {
    const user = (req as AuthRequest).user!;
    if (!user.userId) return sendError(res, 'User profile required', 400);
    const payment = await initiatePaymentService(req.body.booking_id, user.userId);
    return sendSuccess(res, 'Payment initiated', payment, 201);
  } catch (e) { next(e); }
}

export async function verifyPayment(req: Request, res: Response, next: NextFunction) {
  try {
    const result = await verifyPaymentService(req.body);
    return sendSuccess(res, 'Payment verified', result);
  } catch (e) { next(e); }
}

export async function getPaymentByBooking(req: Request, res: Response, next: NextFunction) {
  try {
    const user = (req as AuthRequest).user!;
    const isAdmin = user.role === 'ADMIN';
    const payments = await getPaymentByBookingService(
      Number(req.params.booking_id),
      isAdmin ? undefined : user.userId
    );
    return sendSuccess(res, 'Payments fetched', payments);
  } catch (e) { next(e); }
}
