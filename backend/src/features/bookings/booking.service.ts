import { prisma } from '../../config/prisma';
import { Prisma, BookingStatus, LockStatus, SeatStatus } from '@prisma/client';
import { generateQR } from '../../core/utils/qrcode';

const BOOKING_EXPIRY_MINUTES = 15;

const bookingInclude = {
  user: true,
  showtime: {
    include: { movie: true, movievariant: true, screen: { include: { theatre: true } } },
  },
  bookingfood: { include: { food: true } },
  payment: true,
  ticket: true,
};

export async function createBookingService(
  userId: number,
  accountId: number,
  data: { showtime_id: number; seat_ids: number[]; ticket_price_per_seat: number }
) {
  const { showtime_id, seat_ids, ticket_price_per_seat } = data;

  return prisma.$transaction(async (tx) => {
    const showSeats = await tx.showseatavailable.findMany({
      where: { showtime_id, seat_id: { in: seat_ids } },
      include: { seatlock: true },
    });

    if (showSeats.length !== seat_ids.length) {
      throw new Error('Invalid seats for this showtime');
    }

    for (const ss of showSeats) {
      const lock = ss.seatlock;
      if (
        !lock ||
        lock.status !== LockStatus.ACTIVE ||
        lock.account_id !== accountId ||
        lock.expires_at < new Date()
      ) {
        throw new Error(`Seat ${ss.seat_id} is not locked by you`);
      }
    }

    const seat_count = seat_ids.length;
    const ticket_total = new Prisma.Decimal(seat_count * ticket_price_per_seat);
    const food_total = new Prisma.Decimal(0);
    const total_amount = ticket_total;
    const expires_at = new Date(Date.now() + BOOKING_EXPIRY_MINUTES * 60 * 1000);

    const booking = await tx.booking.create({
      data: {
        user_id: userId,
        showtime_id,
        seat_count,
        ticket_total,
        food_total,
        total_amount,
        status: BookingStatus.PENDING,
        expires_at,
      },
    });

    const tickets = [];
    for (const ss of showSeats) {
      const ticket = await tx.ticket.create({
        data: {
          booking_id: booking.booking_id,
          seat_available_id: ss.seat_available_id,
          price: new Prisma.Decimal(ticket_price_per_seat),
          ticket_no: `TKT-${booking.booking_id}-${ss.seat_id}`,
        },
      });

      const qr_code = await generateQR(`${ticket.ticket_id}:${booking.booking_id}`);
      const updatedTicket = await tx.ticket.update({
        where: { ticket_id: ticket.ticket_id },
        data: { qr_code },
      });
      tickets.push(updatedTicket);

      await tx.seatlock.update({
        where: { lock_id: ss.seatlock!.lock_id },
        data: { status: LockStatus.CONFIRMED },
      });

      await tx.showseatavailable.update({
        where: { seat_available_id: ss.seat_available_id },
        data: { status: SeatStatus.BOOKED },
      });
    }

    return { booking, tickets };
  });
}

export async function getAllBookingsService(userId?: number) {
  return prisma.booking.findMany({
    where: userId ? { user_id: userId } : undefined,
    orderBy: { created_at: 'desc' },
    include: bookingInclude,
  });
}

export async function getBookingByIdService(booking_id: number, userId?: number) {
  return prisma.booking.findFirst({
    where: { booking_id, ...(userId && { user_id: userId }) },
    include: bookingInclude,
  });
}

export async function updateBookingService(booking_id: number, status: BookingStatus) {
  return prisma.booking.update({
    where: { booking_id },
    data: { status },
    include: bookingInclude,
  });
}

export async function cancelBookingService(booking_id: number, userId: number) {
  return prisma.$transaction(async (tx) => {
    const booking = await tx.booking.findFirst({
      where: { booking_id, user_id: userId },
      include: { ticket: true },
    });

    if (!booking) throw new Error('Booking not found');
    const cancellable =
      booking.status === BookingStatus.PENDING || booking.status === BookingStatus.LOCKED;
    if (!cancellable) {
      throw new Error('Booking cannot be cancelled');
    }

    for (const ticket of booking.ticket) {
      await tx.showseatavailable.update({
        where: { seat_available_id: ticket.seat_available_id },
        data: { status: SeatStatus.AVAILABLE },
      });
      const lock = await tx.seatlock.findUnique({
        where: { seat_available_id: ticket.seat_available_id },
      });
      if (lock) {
        await tx.seatlock.update({
          where: { lock_id: lock.lock_id },
          data: { status: LockStatus.EXPIRED },
        });
      }
    }

    return tx.booking.update({
      where: { booking_id },
      data: { status: BookingStatus.CANCELLED },
      include: bookingInclude,
    });
  });
}

export async function deleteBookingService(booking_id: number) {
  return prisma.booking.update({
    where: { booking_id },
    data: { status: BookingStatus.CANCELLED },
  });
}
