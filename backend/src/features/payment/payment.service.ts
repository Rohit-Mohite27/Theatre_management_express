import { prisma } from '../../config/prisma';
import { Prisma, BookingStatus, PaymentStatus } from '@prisma/client';

export async function initiatePaymentService(booking_id: number, userId: number) {
  const booking = await prisma.booking.findFirst({
    where: { booking_id, user_id: userId },
  });
  if (!booking) throw new Error('Booking not found');
  const payable =
    booking.status === BookingStatus.PENDING || booking.status === BookingStatus.LOCKED;
  if (!payable) {
    throw new Error('Booking is not payable');
  }

  const payment = await prisma.$transaction(async (tx) => {
    const p = await tx.payment.create({
      data: {
        booking_id,
        amount: booking.total_amount,
        currency: 'INR',
        status: PaymentStatus.PENDING,
      },
    });
    await tx.booking.update({
      where: { booking_id },
      data: { status: BookingStatus.LOCKED },
    });
    return p;
  });

  return payment;
}

export async function verifyPaymentService(data: {
  payment_id: number;
  gateway_order_id: string;
  gateway_signature: string;
  paid_amount: number;
  provider: string;
}) {
  return prisma.$transaction(async (tx) => {
    const payment = await tx.payment.findUnique({ where: { payment_id: data.payment_id } });
    if (!payment) throw new Error('Payment not found');

    const updatedPayment = await tx.payment.update({
      where: { payment_id: data.payment_id },
      data: {
        gateway_order_id: data.gateway_order_id,
        gateway_signature: data.gateway_signature,
        paid_amount: new Prisma.Decimal(data.paid_amount),
        provider: data.provider,
        status: PaymentStatus.SUCCESS,
        payment_date: new Date(),
      },
    });

    const booking = await tx.booking.update({
      where: { booking_id: payment.booking_id },
      data: { status: BookingStatus.PAID },
    });

    await tx.ticket.updateMany({
      where: { booking_id: payment.booking_id },
      data: { issued_at: new Date() },
    });

    return { payment: updatedPayment, booking };
  });
}

export async function getPaymentByBookingService(booking_id: number, userId?: number) {
  const booking = await prisma.booking.findFirst({
    where: { booking_id, ...(userId && { user_id: userId }) },
  });
  if (!booking) throw new Error('Booking not found');

  return prisma.payment.findMany({
    where: { booking_id },
    orderBy: { created_at: 'desc' },
  });
}
