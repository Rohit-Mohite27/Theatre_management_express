import { prisma } from '../../config/prisma';
import { SeatStatus } from '@prisma/client';

const notDeleted = { deleted_at: null };

export async function createShowtimeService(data: any) {
  const { movie_id, movie_variant_id, screen_id, start_time, end_time, status } = data;

  const start = new Date(start_time);
  const end = new Date(end_time);

  if (start >= end) throw new Error('start_time must be before end_time');

  const overlapping = await prisma.showtime.findFirst({
    where: {
      screen_id: Number(screen_id),
      NOT: {
        OR: [{ end_time: { lte: start } }, { start_time: { gte: end } }],
      },
    },
  });

  if (overlapping) {
    throw new Error('Screen already has a showtime in this time slot');
  }

  return prisma.$transaction(async (tx) => {
    const showtime = await tx.showtime.create({
      data: {
        movie_id: Number(movie_id),
        movie_variant_id: movie_variant_id ? Number(movie_variant_id) : null,
        screen_id: Number(screen_id),
        start_time: start,
        end_time: end,
        status,
      },
      include: { movie: true, movievariant: true, screen: { include: { theatre: true } } },
    });

    const seats = await tx.seat.findMany({
      where: { screen_id: Number(screen_id), ...notDeleted },
    });

    if (seats.length > 0) {
      await tx.showseatavailable.createMany({
        data: seats.map((seat) => ({
          showtime_id: showtime.showtime_id,
          seat_id: seat.seat_id,
          status: SeatStatus.AVAILABLE,
        })),
      });
    }

    return showtime;
  });
}

export async function getAllShowtimesService() {
  return prisma.showtime.findMany({
    orderBy: { created_at: 'desc' },
    include: {
      movie: true,
      movievariant: true,
      screen: { include: { theatre: true } },
    },
  });
}

export async function getShowtimeByIdService(showtime_id: number) {
  return prisma.showtime.findUnique({
    where: { showtime_id },
    include: {
      movie: true,
      movievariant: true,
      screen: { include: { theatre: true } },
      showseatavailable: { include: { seat: true, seatlock: true } },
    },
  });
}

export async function updateShowtimeService(showtime_id: number, data: any) {
  const { movie_id, movie_variant_id, screen_id, start_time, end_time, status } = data;
  const payload: any = {};

  if (movie_id !== undefined) payload.movie_id = Number(movie_id);
  if (movie_variant_id !== undefined) payload.movie_variant_id = movie_variant_id ? Number(movie_variant_id) : null;
  if (screen_id !== undefined) payload.screen_id = Number(screen_id);
  if (start_time !== undefined) payload.start_time = new Date(start_time);
  if (end_time !== undefined) payload.end_time = new Date(end_time);
  if (status !== undefined) payload.status = status;

  return prisma.showtime.update({
    where: { showtime_id },
    data: payload,
    include: { movie: true, movievariant: true, screen: { include: { theatre: true } } },
  });
}

export async function deleteShowtimeService(showtime_id: number) {
  return prisma.showtime.delete({ where: { showtime_id } });
}
