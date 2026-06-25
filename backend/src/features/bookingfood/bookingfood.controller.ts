import { NextFunction, Request, Response } from 'express';
import {
  createBookingFoodService,
  getBookingFoodByBookingService,
  updateBookingFoodStatusService,
} from './bookingfood.service';
import { sendSuccess } from '../../core/utils/response';
import { AuthRequest } from '../../core/middleware/auth.middleware';

export async function createBookingFood(req: Request, res: Response, next: NextFunction) {
  try {
    const user = (req as AuthRequest).user!;
    if (!user.userId) throw new Error('User profile required');
    const result = await createBookingFoodService(req.body.booking_id, user.userId, req.body.items);
    return sendSuccess(res, 'Food order created', result, 201);
  } catch (e) { next(e); }
}

export async function getBookingFood(req: Request, res: Response, next: NextFunction) {
  try {
    const user = (req as AuthRequest).user!;
    const isAdmin = ['ADMIN', 'STAFF'].includes(user.role);
    const items = await getBookingFoodByBookingService(
      Number(req.params.booking_id),
      isAdmin ? undefined : user.userId
    );
    return sendSuccess(res, 'Food orders fetched', items);
  } catch (e) { next(e); }
}

export async function updateBookingFoodStatus(req: Request, res: Response, next: NextFunction) {
  try {
    const item = await updateBookingFoodStatusService(
      Number(req.params.id),
      req.body.status,
      req.body.staff_id
    );
    return sendSuccess(res, 'Food order updated', item);
  } catch (e) { next(e); }
}
