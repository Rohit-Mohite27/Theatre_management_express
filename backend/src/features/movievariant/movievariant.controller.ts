import { NextFunction, Request, Response } from 'express';
import {
  createMovieVariantService,
  deleteMovieVariantService,
  getAllMovieVariantsService,
  getMovieVariantByIdService,
  updateMovieVariantService,
} from './movievariant.service';
import { sendSuccess, sendError } from '../../core/utils/response';

export const createMovieVariant = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const movieVariant = await createMovieVariantService(req.body);
    return sendSuccess(res, 'Variant created', movieVariant, 201);
  } catch (error: any) {
    next(error);
  }
};

export const getAllMovieVariants = async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const movieVariants = await getAllMovieVariantsService();
    return sendSuccess(res, 'Variants fetched', movieVariants);
  } catch (error: any) {
    next(error);
  }
};

export const getMovieVariantById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const movie_variant_id = Number(req.params.id);
    const movieVariant = await getMovieVariantByIdService(movie_variant_id);
    if (!movieVariant) return sendError(res, 'Movie variant not found', 404);
    return sendSuccess(res, 'Variant fetched', movieVariant);
  } catch (error: any) {
    next(error);
  }
};

export const updateMovieVariant = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const movie_variant_id = Number(req.params.id);
    const movieVariant = await updateMovieVariantService(movie_variant_id, req.body);
    return sendSuccess(res, 'Variant updated', movieVariant);
  } catch (error: any) {
    next(error);
  }
};

export const deleteMovieVariant = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const movie_variant_id = Number(req.params.id);
    await deleteMovieVariantService(movie_variant_id);
    return sendSuccess(res, 'Variant deleted');
  } catch (error: any) {
    next(error);
  }
};
