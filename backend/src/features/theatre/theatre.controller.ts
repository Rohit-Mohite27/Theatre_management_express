import { NextFunction, Request, Response } from 'express';
import {
  createTheatreService,
  deleteTheatreService,
  getAllTheatresService,
  getTheatreByIdService,
  updateTheatreService,
} from './theatre.service';
import { sendSuccess, sendError } from '../../core/utils/response';

export async function createTheatre(req: Request, res: Response, next: NextFunction) {
  try {
    const theatre = await createTheatreService(req.body);
    return sendSuccess(res, 'Theatre created', theatre, 201);
  } catch (error: any) {
    next(error);
  }
}

export async function getAllTheatres(req: Request, res: Response, next: NextFunction) {
  try {
    const theatres = await getAllTheatresService();
    return sendSuccess(res, 'Theatres fetched', theatres);
  } catch (error: any) {
    next(error);
  }
}

export async function getTheatreById(req: Request, res: Response, next: NextFunction) {
  try {
    const theatre_id = Number(req.params.id);
    const theatre = await getTheatreByIdService(theatre_id);
    if (!theatre) return sendError(res, 'Theatre not found', 404);
    return sendSuccess(res, 'Theatre fetched', theatre);
  } catch (error: any) {
    next(error);
  }
}

export async function updateTheatre(req: Request, res: Response, next: NextFunction) {
  try {
    const theatre_id = Number(req.params.id);
    const theatre = await updateTheatreService(theatre_id, req.body);
    return sendSuccess(res, 'Theatre updated', theatre);
  } catch (error: any) {
    next(error);
  }
}

export async function deleteTheatre(req: Request, res: Response, next: NextFunction) {
  try {
    const theatre_id = Number(req.params.id);
    await deleteTheatreService(theatre_id);
    return sendSuccess(res, 'Theatre deleted');
  } catch (error: any) {
    next(error);
  }
}
