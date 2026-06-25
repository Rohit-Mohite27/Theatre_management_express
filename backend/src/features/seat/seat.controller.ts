import { NextFunction, Request, Response } from 'express';
import {
  bulkCreateSeatsService,
  createSeatService,
  deleteSeatService,
  getAllSeatsService,
  getSeatByIdService,
  getSeatsByScreenService,
  updateSeatService,
} from './seat.service';
import { sendSuccess, sendError } from '../../core/utils/response';

export async function getAllSeats(req: Request, res: Response, next: NextFunction) {
  try {
    const seats = await getAllSeatsService();
    return sendSuccess(res, 'Seats fetched', seats);
  } catch (e) { next(e); }
}

export async function getSeatById(req: Request, res: Response, next: NextFunction) {
  try {
    const seat = await getSeatByIdService(Number(req.params.id));
    if (!seat) return sendError(res, 'Seat not found', 404);
    return sendSuccess(res, 'Seat fetched', seat);
  } catch (e) { next(e); }
}

export async function getSeatsByScreen(req: Request, res: Response, next: NextFunction) {
  try {
    const seats = await getSeatsByScreenService(Number(req.params.screen_id));
    return sendSuccess(res, 'Seats fetched', seats);
  } catch (e) { next(e); }
}

export async function createSeat(req: Request, res: Response, next: NextFunction) {
  try {
    const seat = await createSeatService(req.body);
    return sendSuccess(res, 'Seat created', seat, 201);
  } catch (e) { next(e); }
}

export async function bulkCreateSeats(req: Request, res: Response, next: NextFunction) {
  try {
    const result = await bulkCreateSeatsService(req.body);
    return sendSuccess(res, 'Seats created', result, 201);
  } catch (e) { next(e); }
}

export async function updateSeat(req: Request, res: Response, next: NextFunction) {
  try {
    const seat = await updateSeatService(Number(req.params.id), req.body);
    return sendSuccess(res, 'Seat updated', seat);
  } catch (e) { next(e); }
}

export async function deleteSeat(req: Request, res: Response, next: NextFunction) {
  try {
    await deleteSeatService(Number(req.params.id));
    return sendSuccess(res, 'Seat deleted');
  } catch (e) { next(e); }
}
