import 'dotenv/config';
import express, { Application } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { prisma } from './config/prisma';
import { errorMiddleware } from './core/middleware/error.middleware';

import authRoutes from './features/auth/auth.routes';
import adminRoutes from './features/admin/admin.routes';
import accountsRoutes from './features/accounts/accounts.routes';
import theatreRoutes from './features/theatre/theatre.routes';
import screenRoutes from './features/screen/screen.routes';
import movieRoutes from './features/movies/movie.routes';
import movieVariantRoutes from './features/movievariant/movievariant.routes';
import showtimeRoutes from './features/showtime/showtime.routes';
import seatRoutes from './features/seat/seat.routes';
import seatlockRoutes from './features/seatlock/seatlock.routes';
import bookingRoutes from './features/bookings/booking.routes';
import paymentRoutes from './features/payment/payment.routes';
import ticketRoutes from './features/ticket/ticket.routes';
import foodRoutes from './features/food/food.routes';
import bookingfoodRoutes from './features/bookingfood/bookingfood.routes';
import analyticsRoutes from './features/analytics/analytics.routes';

const app: Application = express();

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.use('/auth', authRoutes);
app.use('/admin', adminRoutes);
app.use('/accounts', accountsRoutes);
app.use('/theatres', theatreRoutes);
app.use('/screens', screenRoutes);
app.use('/movies', movieRoutes);
app.use('/movievariants', movieVariantRoutes);
app.use('/showtimes', showtimeRoutes);
app.use('/seats', seatRoutes);
app.use('/seatlocks', seatlockRoutes);
app.use('/bookings', bookingRoutes);
app.use('/payments', paymentRoutes);
app.use('/tickets', ticketRoutes);
app.use('/food', foodRoutes);
app.use('/bookingfood', bookingfoodRoutes);
app.use('/analytics', analyticsRoutes);

app.get('/health', (_req, res) => {
  res.status(200).json({
    success: true,
    message: 'Server is running',
  });
});

app.get('/db-test', async (_req, res) => {
  const data = await prisma.account.findMany();
  res.json(data);
});

app.use(errorMiddleware);

export default app;
