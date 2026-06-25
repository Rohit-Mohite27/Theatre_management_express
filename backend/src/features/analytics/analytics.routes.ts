import { Router } from 'express';
import {
  bookingsAnalytics,
  foodSalesAnalytics,
  occupancyAnalytics,
  popularMoviesAnalytics,
  revenueAnalytics,
} from './analytics.controller';
import { authMiddleware } from '../../core/middleware/auth.middleware';
import { roleMiddleware } from '../../core/middleware/role.middleware';

const router = Router();

router.use(authMiddleware, roleMiddleware(['ADMIN']));

router.get('/revenue', revenueAnalytics);
router.get('/occupancy', occupancyAnalytics);
router.get('/food-sales', foodSalesAnalytics);
router.get('/bookings', bookingsAnalytics);
router.get('/popular-movies', popularMoviesAnalytics);

export default router;
