import { prisma } from '../../config/prisma';
import { LockStatus, SeatStatus } from '@prisma/client';

const LOCK_MINUTES = 10;

export async function lockSeatsService(
  showtime_id: number,
  seat_ids: number[],
  accountId: number,
  userId?: number
) {
  return prisma.$transaction(async (tx) => {
    const showSeats = await tx.showseatavailable.findMany({
      where: { showtime_id, seat_id: { in: seat_ids } },
      include: { seatlock: true },
    });

    if (showSeats.length !== seat_ids.length) {
      throw new Error('One or more seats not found for this showtime');
    }

    for (const ss of showSeats) {
      if (ss.status !== SeatStatus.AVAILABLE) {
        throw new Error(`Seat ${ss.seat_id} is not available`);
      }
      if (ss.seatlock?.status === LockStatus.ACTIVE) {
        throw new Error(`Seat ${ss.seat_id} is already locked`);
      }
    }

    const expires_at = new Date(Date.now() + LOCK_MINUTES * 60 * 1000);
    const locks = [];

    for (const ss of showSeats) {
      await tx.showseatavailable.update({
        where: { seat_available_id: ss.seat_available_id },
        data: { status: SeatStatus.LOCKED },
      });

      const lock = await tx.seatlock.create({
        data: {
          seat_available_id: ss.seat_available_id,
          account_id: accountId,
          user_id: userId,
          status: LockStatus.ACTIVE,
          locked_at: new Date(),
          expires_at,
        },
      });
      locks.push(lock);
    }

    return locks;
  });
}

export async function releaseLocksService(lock_ids: number[], accountId: number) {
  return prisma.$transaction(async (tx) => {
    const locks = await tx.seatlock.findMany({
      where: { lock_id: { in: lock_ids }, account_id: accountId },
    });

    for (const lock of locks) {
      await tx.seatlock.update({
        where: { lock_id: lock.lock_id },
        data: { status: LockStatus.EXPIRED },
      });
      await tx.showseatavailable.update({
        where: { seat_available_id: lock.seat_available_id },
        data: { status: SeatStatus.AVAILABLE },
      });
    }
  });
}

export async function getMyLocksService(accountId: number) {
  return prisma.seatlock.findMany({
    where: { account_id: accountId, status: LockStatus.ACTIVE },
    include: { showseatavailable: { include: { seat: true, showtime: true } } },
  });
}

export async function expireStaleLocks() {
  const now = new Date();
  const expired = await prisma.seatlock.findMany({
    where: { status: LockStatus.ACTIVE, expires_at: { lt: now } },
  });

  for (const lock of expired) {
    await prisma.$transaction([
      prisma.seatlock.update({
        where: { lock_id: lock.lock_id },
        data: { status: LockStatus.EXPIRED },
      }),
      prisma.showseatavailable.update({
        where: { seat_available_id: lock.seat_available_id },
        data: { status: SeatStatus.AVAILABLE },
      }),
    ]);
  }

  return expired.length;
}
