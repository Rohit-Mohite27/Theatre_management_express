import { prisma } from '../../config/prisma';

export async function getTicketsByBookingService(booking_id: number, userId?: number) {
  const booking = await prisma.booking.findFirst({
    where: { booking_id, ...(userId && { user_id: userId }) },
  });
  if (!booking) throw new Error('Booking not found');

  return prisma.ticket.findMany({
    where: { booking_id },
    include: { showseatavailable: { include: { seat: true } } },
  });
}

export async function getTicketByIdService(ticket_id: number, userId?: number) {
  const ticket = await prisma.ticket.findUnique({
    where: { ticket_id },
    include: {
      booking: true,
      showseatavailable: { include: { seat: true, showtime: true } },
    },
  });
  if (!ticket) throw new Error('Ticket not found');
  if (userId && ticket.booking.user_id !== userId) throw new Error('Forbidden');
  return ticket;
}

export async function checkinTicketService(ticket_id: number) {
  return prisma.ticket.update({
    where: { ticket_id },
    data: { checked_in_at: new Date() },
  });
}
