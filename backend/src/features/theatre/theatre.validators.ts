import { z } from 'zod';

export const createTheatreSchema = z.object({
  theatre_name: z.string().min(2).max(150),
  location: z.string().min(2).max(255),
});

export const updateTheatreSchema = createTheatreSchema.partial();
