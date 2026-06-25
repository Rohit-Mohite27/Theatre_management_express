import { NextFunction, Request, Response } from 'express';
import {
  getBookingsAnalytics,
  getFoodSalesAnalytics,
  getOccupancyAnalytics,
  getPopularMoviesAnalytics,
  getRevenueAnalytics,
} from './analytics.service';
import { sendSuccess } from '../../core/utils/response';

export async function revenueAnalytics(req: Request, res: Response, next: NextFunction) {
  try {
    const from = req.query.from ? new Date(req.query.from as string) : undefined;
    const to = req.query.to ? new Date(req.query.to as string) : undefined;
    const data = await getRevenueAnalytics(from, to);
    return sendSuccess(res, 'Revenue analytics', data);
  } catch (e) { next(e); }
}

export async function occupancyAnalytics(req: Request, res: Response, next: NextFunction) {
  try {
    const showtime_id = req.query.showtime_id ? Number(req.query.showtime_id) : undefined;
    const from = req.query.from ? new Date(req.query.from as string) : undefined;
    const to = req.query.to ? new Date(req.query.to as string) : undefined;
    const data = await getOccupancyAnalytics(showtime_id, from, to);
    return sendSuccess(res, 'Occupancy analytics', data);
  } catch (e) { next(e); }
}

export async function foodSalesAnalytics(_req: Request, res: Response, next: NextFunction) {
  try {
    const data = await getFoodSalesAnalytics();
    return sendSuccess(res, 'Food sales analytics', data);
  } catch (e) { next(e); }
}

export async function bookingsAnalytics(_req: Request, res: Response, next: NextFunction) {
  try {
    const data = await getBookingsAnalytics();
    return sendSuccess(res, 'Bookings analytics', data);
  } catch (e) { next(e); }
}

export async function popularMoviesAnalytics(_req: Request, res: Response, next: NextFunction) {
  try {
    const data = await getPopularMoviesAnalytics();
    return sendSuccess(res, 'Popular movies analytics', data);
  } catch (e) { next(e); }
}
