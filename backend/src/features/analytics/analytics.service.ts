import { prisma } from '../../config/prisma';
import { BookingStatus, SeatStatus } from '@prisma/client';

export async function getRevenueAnalytics(from?: Date, to?: Date) {
  const where: any = {
    status: { in: [BookingStatus.CONFIRMED, BookingStatus.PAID] },
  };
  if (from || to) {
    where.booking_time = {};
    if (from) where.booking_time.gte = from;
    if (to) where.booking_time.lte = to;
  }

  const bookings = await prisma.booking.findMany({
    where,
    include: { showtime: { include: { movie: true } } },
  });

  const total_revenue = bookings.reduce((s, b) => s + Number(b.total_amount), 0);

  const byMonth: Record<string, number> = {};
  const byMovie: Record<string, number> = {};

  for (const b of bookings) {
    const d = new Date(b.booking_time);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
    byMonth[key] = (byMonth[key] || 0) + Number(b.total_amount);
    const movieName = b.showtime.movie.movie_name;
    byMovie[movieName] = (byMovie[movieName] || 0) + Number(b.total_amount);
  }

  return {
    total_revenue,
    revenue_by_month: Object.entries(byMonth).map(([month, revenue]) => ({ month, revenue })),
    revenue_by_movie: Object.entries(byMovie).map(([movie_name, revenue]) => ({ movie_name, revenue })),
  };
}

export async function getOccupancyAnalytics(showtime_id?: number, from?: Date, to?: Date) {
  const where: any = {};
  if (showtime_id) where.showtime_id = showtime_id;
  if (from || to) {
    where.start_time = {};
    if (from) where.start_time.gte = from;
    if (to) where.start_time.lte = to;
  }

  const showtimes = await prisma.showtime.findMany({
    where,
    include: {
      showseatavailable: true,
      screen: { include: { seat: true } },
    },
  });

  const results = showtimes.map((st) => {
    const total_seats = st.showseatavailable.length;
    const booked_seats = st.showseatavailable.filter((s) => s.status === SeatStatus.BOOKED).length;
    const occupancy_percentage = total_seats ? (booked_seats / total_seats) * 100 : 0;
    return {
      showtime_id: st.showtime_id,
      total_seats,
      booked_seats,
      occupancy_percentage: Math.round(occupancy_percentage * 100) / 100,
    };
  });

  const avg =
    results.length > 0
      ? results.reduce((s, r) => s + r.occupancy_percentage, 0) / results.length
      : 0;

  return { showtimes: results, average_occupancy: Math.round(avg * 100) / 100 };
}

export async function getFoodSalesAnalytics() {
  const items = await prisma.bookingfood.findMany({ include: { food: true } });
  const total_food_revenue = items.reduce((s, i) => s + Number(i.total_price ?? i.subtotal), 0);

  const byFood: Record<number, { food_id: number; name: string; quantity: number }> = {};
  for (const item of items) {
    if (!byFood[item.food_id]) {
      byFood[item.food_id] = { food_id: item.food_id, name: item.food.food_name, quantity: 0 };
    }
    byFood[item.food_id].quantity += item.quantity;
  }

  const top_selling_items = Object.values(byFood).sort((a, b) => b.quantity - a.quantity);

  return { total_food_revenue, top_selling_items };
}

export async function getBookingsAnalytics() {
  const bookings = await prisma.booking.findMany();
  const total_bookings = bookings.length;

  const byStatus: Record<string, number> = {};
  for (const b of bookings) {
    byStatus[b.status] = (byStatus[b.status] || 0) + 1;
  }

  const cancelled = byStatus[BookingStatus.CANCELLED] || 0;
  const cancellation_rate = total_bookings ? (cancelled / total_bookings) * 100 : 0;

  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

  const recent = bookings.filter((b) => new Date(b.booking_time) >= thirtyDaysAgo);
  const byDay: Record<string, number> = {};
  for (const b of recent) {
    const day = new Date(b.booking_time).toISOString().split('T')[0];
    byDay[day] = (byDay[day] || 0) + 1;
  }

  return {
    total_bookings,
    bookings_by_status: Object.entries(byStatus).map(([status, count]) => ({ status, count })),
    cancellation_rate: Math.round(cancellation_rate * 100) / 100,
    bookings_by_day: Object.entries(byDay).map(([date, count]) => ({ date, count })),
  };
}

export async function getPopularMoviesAnalytics() {
  const bookings = await prisma.booking.findMany({
    where: { status: { in: [BookingStatus.CONFIRMED, BookingStatus.PAID] } },
    include: { showtime: { include: { movie: true } } },
  });

  const byMovie: Record<number, { movie_name: string; total_bookings: number; total_revenue: number }> = {};

  for (const b of bookings) {
    const movie = b.showtime.movie;
    if (!byMovie[movie.movie_id]) {
      byMovie[movie.movie_id] = {
        movie_name: movie.movie_name,
        total_bookings: 0,
        total_revenue: 0,
      };
    }
    byMovie[movie.movie_id].total_bookings += 1;
    byMovie[movie.movie_id].total_revenue += Number(b.total_amount);
  }

  return Object.values(byMovie).sort((a, b) => b.total_bookings - a.total_bookings);
}
