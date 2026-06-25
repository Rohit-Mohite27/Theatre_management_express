import { NextFunction, Request, Response } from 'express';
import {
  createFoodService,
  deleteFoodService,
  getAllFoodService,
  getFoodByIdService,
  updateFoodService,
} from './food.service';
import { sendSuccess, sendError } from '../../core/utils/response';

export async function getAllFood(req: Request, res: Response, next: NextFunction) {
  try {
    const food = await getAllFoodService();
    return sendSuccess(res, 'Food items fetched', food);
  } catch (e) { next(e); }
}

export async function getFoodById(req: Request, res: Response, next: NextFunction) {
  try {
    const food = await getFoodByIdService(Number(req.params.id));
    if (!food) return sendError(res, 'Food not found', 404);
    return sendSuccess(res, 'Food fetched', food);
  } catch (e) { next(e); }
}

export async function createFood(req: Request, res: Response, next: NextFunction) {
  try {
    const food = await createFoodService(req.body);
    return sendSuccess(res, 'Food created', food, 201);
  } catch (e) { next(e); }
}

export async function updateFood(req: Request, res: Response, next: NextFunction) {
  try {
    const food = await updateFoodService(Number(req.params.id), req.body);
    return sendSuccess(res, 'Food updated', food);
  } catch (e) { next(e); }
}

export async function deleteFood(req: Request, res: Response, next: NextFunction) {
  try {
    await deleteFoodService(Number(req.params.id));
    return sendSuccess(res, 'Food deleted');
  } catch (e) { next(e); }
}
