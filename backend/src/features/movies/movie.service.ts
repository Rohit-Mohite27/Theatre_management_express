import { prisma } from '../../config/prisma';

const notDeleted = { deleted_at: null };

export const createMovieService = async (data: any) => {
  return prisma.movie.create({
    data: {
      ...data,
      release_date: new Date(data.release_date),
      poster_url: data.poster_url || null,
      description: data.description || null,
    },
  });
};

export const getAllMoviesService = async () => {
  return prisma.movie.findMany({
    where: notDeleted,
    include: { movievariants: true },
    orderBy: { created_at: 'desc' },
  });
};

export const getMovieByIdService = async (movie_id: number) => {
  return prisma.movie.findFirst({
    where: { movie_id, ...notDeleted },
    include: { movievariants: true },
  });
};

export const updateMovieService = async (movie_id: number, data: any) => {
  const payload = { ...data };
  if (payload.release_date) payload.release_date = new Date(payload.release_date);
  return prisma.movie.update({ where: { movie_id }, data: payload });
};

export const deleteMovieService = async (movie_id: number) => {
  return prisma.movie.update({
    where: { movie_id },
    data: { deleted_at: new Date() },
  });
};
