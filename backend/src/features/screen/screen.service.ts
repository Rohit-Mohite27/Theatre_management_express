import { prisma } from '../../config/prisma';

const notDeleted = { deleted_at: null };

type CreateScreenInput = { theatre_id: number; screen_no: number; screen_type: string };
type UpdateScreenInput = Partial<CreateScreenInput>;

export async function createScreenService(data: CreateScreenInput) {
  return prisma.screen.create({ data });
}

export async function getAllScreensService() {
  return prisma.screen.findMany({
    where: notDeleted,
    orderBy: { screen_id: 'asc' },
    include: { theatre: true },
  });
}

export async function getScreenByIdService(screen_id: number) {
  return prisma.screen.findFirst({
    where: { screen_id, ...notDeleted },
    include: { theatre: true, seat: { where: notDeleted } },
  });
}

export async function updateScreenService(screen_id: number, data: UpdateScreenInput) {
  return prisma.screen.update({ where: { screen_id }, data });
}

export async function deleteScreenService(screen_id: number) {
  return prisma.screen.update({
    where: { screen_id },
    data: { deleted_at: new Date() },
  });
}
