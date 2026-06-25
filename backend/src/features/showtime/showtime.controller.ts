import { NextFunction, Request, Response } from 'express';
import {
  createShowtimeService,
  deleteShowtimeService,
  getAllShowtimesService,
  getShowtimeByIdService,
  updateShowtimeService,
} from './showtime.service';
import { sendSuccess, sendError } from '../../core/utils/response';

export async function createShowtime(req: Request, res: Response, next: NextFunction) {
  try {
    const showtime = await createShowtimeService(req.body);
    return sendSuccess(res, 'Showtime created', showtime, 201);
  } catch (error: any) {
    return sendError(res, error.message, 400);
  }
}

export async function getAllShowtimes(req: Request, res: Response, next: NextFunction) {
  try {
    const showtimes = await getAllShowtimesService();
    return sendSuccess(res, 'Showtimes fetched', showtimes);
  } catch (error: any) {
    next(error);
  }
}

export async function getShowtimeById(req: Request, res: Response, next: NextFunction) {
  try {
    const showtime_id = Number(req.params.id);
    const showtime = await getShowtimeByIdService(showtime_id);
    if (!showtime) return sendError(res, 'Showtime not found', 404);
    return sendSuccess(res, 'Showtime fetched', showtime);
  } catch (error: any) {
    next(error);
  }
}

export async function updateShowtime(req: Request, res: Response, next: NextFunction) {
  try {
    const showtime_id = Number(req.params.id);
    const showtime = await updateShowtimeService(showtime_id, req.body);
    return sendSuccess(res, 'Showtime updated', showtime);
  } catch (error: any) {
    next(error);
  }
}

export async function deleteShowtime(req: Request, res: Response, next: NextFunction) {
  try {
    const showtime_id = Number(req.params.id);
    await deleteShowtimeService(showtime_id);
    return sendSuccess(res, 'Showtime deleted');
  } catch (error: any) {
    next(error);
  }
}
