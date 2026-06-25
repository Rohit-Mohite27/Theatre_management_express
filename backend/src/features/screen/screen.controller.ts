import { NextFunction, Request, Response } from 'express';
import {
  createScreenService,
  deleteScreenService,
  getAllScreensService,
  getScreenByIdService,
  updateScreenService,
} from './screen.service';
import { sendSuccess, sendError } from '../../core/utils/response';

export async function createScreen(req: Request, res: Response, next: NextFunction) {
  try {
    const screen = await createScreenService(req.body);
    return sendSuccess(res, 'Screen created', screen, 201);
  } catch (error: any) {
    next(error);
  }
}

export async function getAllScreens(req: Request, res: Response, next: NextFunction) {
  try {
    const screens = await getAllScreensService();
    return sendSuccess(res, 'Screens fetched', screens);
  } catch (error: any) {
    next(error);
  }
}

export async function getScreenById(req: Request, res: Response, next: NextFunction) {
  try {
    const screen_id = Number(req.params.id);
    const screen = await getScreenByIdService(screen_id);
    if (!screen) return sendError(res, 'Screen not found', 404);
    return sendSuccess(res, 'Screen fetched', screen);
  } catch (error: any) {
    next(error);
  }
}

export async function updateScreen(req: Request, res: Response, next: NextFunction) {
  try {
    const screen_id = Number(req.params.id);
    const screen = await updateScreenService(screen_id, req.body);
    return sendSuccess(res, 'Screen updated', screen);
  } catch (error: any) {
    next(error);
  }
}

export async function deleteScreen(req: Request, res: Response, next: NextFunction) {
  try {
    const screen_id = Number(req.params.id);
    await deleteScreenService(screen_id);
    return sendSuccess(res, 'Screen deleted');
  } catch (error: any) {
    next(error);
  }
}
