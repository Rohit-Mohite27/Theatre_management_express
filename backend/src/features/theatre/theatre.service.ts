import { prisma } from '../../config/prisma';

const notDeleted = { deleted_at: null };

type CreateTheatreInput = { theatre_name: string; location: string };
type UpdateTheatreInput = Partial<CreateTheatreInput>;

export async function createTheatreService(data: CreateTheatreInput) {
  return prisma.theatre.create({ data });
}

export async function getAllTheatresService() {
  return prisma.theatre.findMany({ where: notDeleted, orderBy: { theatre_id: 'asc' } });
}

export async function getTheatreByIdService(theatre_id: number) {
  return prisma.theatre.findFirst({
    where: { theatre_id, ...notDeleted },
    include: { screen: { where: notDeleted } },
  });
}

export async function updateTheatreService(theatre_id: number, data: UpdateTheatreInput) {
  return prisma.theatre.update({ where: { theatre_id }, data });
}

export async function deleteTheatreService(theatre_id: number) {
  return prisma.theatre.update({
    where: { theatre_id },
    data: { deleted_at: new Date() },
  });
}
