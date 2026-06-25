import { NextFunction, Request, Response } from 'express';
import { lockSeatsService, releaseLocksService, getMyLocksService } from './seatlock.service';
import { sendSuccess } from '../../core/utils/response';
import { AuthRequest } from '../../core/middleware/auth.middleware';

export async function lockSeats(req: Request, res: Response, next: NextFunction) {
  try {
    const user = (req as AuthRequest).user!;
    const locks = await lockSeatsService(
      req.body.showtime_id,
      req.body.seat_ids,
      user.accountId,
      user.userId
    );
    return sendSuccess(res, 'Seats locked', { locks }, 201);
  } catch (e) { next(e); }
}

export async function releaseLocks(req: Request, res: Response, next: NextFunction) {
  try {
    const user = (req as AuthRequest).user!;
    await releaseLocksService(req.body.lock_ids, user.accountId);
    return sendSuccess(res, 'Seats released');
  } catch (e) { next(e); }
}

export async function getMyLocks(req: Request, res: Response, next: NextFunction) {
  try {
    const user = (req as AuthRequest).user!;
    const locks = await getMyLocksService(user.accountId);
    return sendSuccess(res, 'Locks fetched', locks);
  } catch (e) { next(e); }
}
