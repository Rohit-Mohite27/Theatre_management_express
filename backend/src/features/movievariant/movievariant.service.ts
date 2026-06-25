import { prisma } from '../../config/prisma';

export const createMovieVariantService = async (data: any) => {
  return prisma.movievariant.create({ data });
};

export const getAllMovieVariantsService = async () => {
  return prisma.movievariant.findMany({ include: { movie: true }, orderBy: { created_at: 'desc' } });
};

export const getMovieVariantByIdService = async (movie_variant_id: number) => {
  return prisma.movievariant.findUnique({
    where: { movie_variant_id },
    include: { movie: true },
  });
};

export const updateMovieVariantService = async (movie_variant_id: number, data: any) => {
  return prisma.movievariant.update({ where: { movie_variant_id }, data });
};

export const deleteMovieVariantService = async (movie_variant_id: number) => {
  return prisma.movievariant.delete({ where: { movie_variant_id } });
};
