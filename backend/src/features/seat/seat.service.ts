import { prisma } from '../../config/prisma';
import { SeatStatus } from '@prisma/client';

const notDeleted = { deleted_at: null };

export async function getAllSeatsService() {
  return prisma.seat.findMany({ where: notDeleted, include: { screen: true } });
}

export async function getSeatByIdService(seat_id: number) {
  return prisma.seat.findFirst({ where: { seat_id, ...notDeleted }, include: { screen: true } });
}

export async function getSeatsByScreenService(screen_id: number) {
  return prisma.seat.findMany({
    where: { screen_id, ...notDeleted },
    orderBy: [{ row_no: 'asc' }, { col_no: 'asc' }],
  });
}

export async function createSeatService(data: any) {
  return prisma.seat.create({ data });
}

export async function bulkCreateSeatsService(data: { screen_id: number; seats: any[] }) {
  return prisma.seat.createMany({
    data: data.seats.map((s) => ({
      screen_id: data.screen_id,
      seat_no: s.seat_no,
      row_no: s.row_no,
      col_no: s.col_no,
      seat_type: s.seat_type,
      is_accessible: s.is_accessible ?? false,
      status: SeatStatus.AVAILABLE,
    })),
  });
}

export async function updateSeatService(seat_id: number, data: any) {
  return prisma.seat.update({ where: { seat_id }, data });
}

export async function deleteSeatService(seat_id: number) {
  return prisma.seat.update({ where: { seat_id }, data: { deleted_at: new Date() } });
}
