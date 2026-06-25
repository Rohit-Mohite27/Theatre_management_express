import { prisma } from '../../config/prisma';
import { Prisma, BookingStatus, FoodOrderStatus } from '@prisma/client';

export async function createBookingFoodService(
  booking_id: number,
  userId: number,
  items: { food_id: number; quantity: number; fulfillment_type?: string }[]
) {
  return prisma.$transaction(async (tx) => {
    const booking = await tx.booking.findFirst({
      where: { booking_id, user_id: userId },
    });
    if (!booking) throw new Error('Booking not found');
    const payable = booking.status === BookingStatus.PAID || booking.status === BookingStatus.CONFIRMED;
    if (!payable) {
      throw new Error('Food can only be added to paid/confirmed bookings');
    }

    const created = [];
    let foodSum = new Prisma.Decimal(0);

    for (const item of items) {
      const food = await tx.food.findUnique({ where: { food_id: item.food_id } });
      if (!food) throw new Error(`Food ${item.food_id} not found`);

      const unit_price = food.price;
      const total_price = new Prisma.Decimal(Number(unit_price) * item.quantity);

      const bf = await tx.bookingfood.create({
        data: {
          booking_id,
          food_id: item.food_id,
          quantity: item.quantity,
          unit_price,
          total_price,
          subtotal: total_price,
          fulfillment_type: (item.fulfillment_type as any) || 'COUNTER_PICKUP',
          status: FoodOrderStatus.PENDING,
        },
        include: { food: true },
      });
      created.push(bf);
      foodSum = foodSum.add(total_price);
    }

    const newFoodTotal = new Prisma.Decimal(Number(booking.food_total)).add(foodSum);
    const updatedBooking = await tx.booking.update({
      where: { booking_id },
      data: {
        food_total: newFoodTotal,
        total_amount: new Prisma.Decimal(Number(booking.ticket_total)).add(newFoodTotal),
      },
    });

    return { bookingfood: created, booking: updatedBooking };
  });
}

export async function getBookingFoodByBookingService(booking_id: number, userId?: number) {
  const booking = await prisma.booking.findFirst({
    where: { booking_id, ...(userId && { user_id: userId }) },
  });
  if (!booking) throw new Error('Booking not found');

  return prisma.bookingfood.findMany({
    where: { booking_id },
    include: { food: true, staff: true },
  });
}

export async function updateBookingFoodStatusService(
  booking_food_id: number,
  status: FoodOrderStatus,
  staff_id?: number
) {
  const data: any = { status };
  if (status === FoodOrderStatus.READY || status === FoodOrderStatus.PREPARING) {
    data.prepared_at = new Date();
  }
  if (status === FoodOrderStatus.DELIVERED) {
    data.delivered_at = new Date();
  }
  if (staff_id) data.staff_id = staff_id;

  return prisma.bookingfood.update({
    where: { booking_food_id },
    data,
    include: { food: true, staff: true },
  });
}
