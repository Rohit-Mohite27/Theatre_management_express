import { NextFunction, Request, Response } from 'express';
import {
  cancelBookingService,
  createBookingService,
  deleteBookingService,
  getAllBookingsService,
  getBookingByIdService,
  updateBookingService,
} from './booking.service';
import { sendSuccess, sendError } from '../../core/utils/response';
import { AuthRequest } from '../../core/middleware/auth.middleware';

export async function createBookingController(req: Request, res: Response, next: NextFunction) {
  try {
    const user = (req as AuthRequest).user!;
    if (!user.userId) return sendError(res, 'User profile required', 400);
    const result = await createBookingService(user.userId, user.accountId, req.body);
    return sendSuccess(res, 'Booking created', result, 201);
  } catch (e) { next(e); }
}

export async function getAllBookingsController(req: Request, res: Response, next: NextFunction) {
  try {
    const user = (req as AuthRequest).user!;
    const isAdmin = user.role === 'ADMIN';
    const bookings = await getAllBookingsService(isAdmin ? undefined : user.userId);
    return sendSuccess(res, 'Bookings fetched', bookings);
  } catch (e) { next(e); }
}

export async function getBookingByIdController(req: Request, res: Response, next: NextFunction) {
  try {
    const user = (req as AuthRequest).user!;
    const isAdmin = user.role === 'ADMIN';
    const booking = await getBookingByIdService(
      Number(req.params.booking_id),
      isAdmin ? undefined : user.userId
    );
    if (!booking) return sendError(res, 'Booking not found', 404);
    return sendSuccess(res, 'Booking fetched', booking);
  } catch (e) { next(e); }
}

export async function updateBookingController(req: Request, res: Response, next: NextFunction) {
  try {
    const booking = await updateBookingService(Number(req.params.booking_id), req.body.status);
    return sendSuccess(res, 'Booking updated', booking);
  } catch (e) { next(e); }
}

export async function deleteBookingController(req: Request, res: Response, next: NextFunction) {
  try {
    await deleteBookingService(Number(req.params.booking_id));
    return sendSuccess(res, 'Booking cancelled');
  } catch (e) { next(e); }
}

export async function cancelBookingController(req: Request, res: Response, next: NextFunction) {
  try {
    const user = (req as AuthRequest).user!;
    if (!user.userId) return sendError(res, 'User profile required', 400);
    const booking = await cancelBookingService(Number(req.params.booking_id), user.userId);
    return sendSuccess(res, 'Booking cancelled', booking);
  } catch (e) { next(e); }
}
