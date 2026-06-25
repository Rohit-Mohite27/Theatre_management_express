import { Router } from 'express';
import {
  createBookingFood,
  getBookingFood,
  updateBookingFoodStatus,
} from './bookingfood.controller';
import { authMiddleware } from '../../core/middleware/auth.middleware';
import { roleMiddleware } from '../../core/middleware/role.middleware';
import { validate } from '../../core/middleware/validate.middleware';
import {
  createBookingFoodSchema,
  updateBookingFoodStatusSchema,
} from './bookingfood.validators';

const router = Router();

router.use(authMiddleware);

router.post('/', roleMiddleware(['USER']), validate(createBookingFoodSchema), createBookingFood);
router.get('/booking/:booking_id', getBookingFood);
router.put(
  '/:id/status',
  roleMiddleware(['STAFF', 'ADMIN']),
  validate(updateBookingFoodStatusSchema),
  updateBookingFoodStatus
);

export default router;
