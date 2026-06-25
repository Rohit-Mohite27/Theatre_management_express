import { z } from 'zod';

export const movieSchema = z.object({
  movie_name: z.string().min(1),
  genre: z.string().min(1),
  language: z.string().min(1),
  duration: z.number().int().positive(),
  rating: z.number().min(0).max(10),
  release_date: z.string(),
  description: z.string().optional().nullable(),
  poster_url: z.string().url().optional().nullable().or(z.literal('')),
});

export const updateMovieSchema = movieSchema.partial();
