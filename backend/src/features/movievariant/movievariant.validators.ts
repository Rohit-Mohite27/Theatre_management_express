import { z } from 'zod';

export const movieVariantSchema = z.object({
  movie_id: z.number().int().positive(),
  language: z.string().min(1),
  format: z.string().min(1),
});

export const updateMovieVariantSchema = movieVariantSchema.partial();
