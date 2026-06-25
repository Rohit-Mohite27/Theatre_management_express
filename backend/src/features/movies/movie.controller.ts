import { NextFunction, Request, Response } from 'express';
import {
  createMovieService,
  deleteMovieService,
  getAllMoviesService,
  getMovieByIdService,
  updateMovieService,
} from './movie.service';
import { sendSuccess, sendError } from '../../core/utils/response';

export const createMovie = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const movie = await createMovieService(req.body);
    return sendSuccess(res, 'Movie created', movie, 201);
  } catch (error: any) {
    next(error);
  }
};

export const getAllMovies = async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const movies = await getAllMoviesService();
    return sendSuccess(res, 'Movies fetched', movies);
  } catch (error: any) {
    next(error);
  }
};

export const getMovieById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const movie_id = Number(req.params.id);
    const movie = await getMovieByIdService(movie_id);
    if (!movie) return sendError(res, 'Movie not found', 404);
    return sendSuccess(res, 'Movie fetched', movie);
  } catch (error: any) {
    next(error);
  }
};

export const updateMovie = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const movie_id = Number(req.params.id);
    const movie = await updateMovieService(movie_id, req.body);
    return sendSuccess(res, 'Movie updated', movie);
  } catch (error: any) {
    next(error);
  }
};

export const deleteMovie = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const movie_id = Number(req.params.id);
    await deleteMovieService(movie_id);
    return sendSuccess(res, 'Movie deleted');
  } catch (error: any) {
    next(error);
  }
};
