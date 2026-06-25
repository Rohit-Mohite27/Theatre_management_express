import { Router } from 'express';
import {
  cancelBookingController,
  createBookingController,
  deleteBookingController,
  getAllBookingsController,
  getBookingByIdController,
  updateBookingController,
} from './booking.controller';
import { authMiddleware } from '../../core/middleware/auth.middleware';
import { roleMiddleware } from '../../core/middleware/role.middleware';
import { validate } from '../../core/middleware/validate.middleware';
import { createBookingSchema, updateBookingSchema } from './booking.validators';

const router = Router();

router.use(authMiddleware);

router.post('/', roleMiddleware(['USER']), validate(createBookingSchema), createBookingController);
router.get('/', getAllBookingsController);
router.get('/:booking_id', getBookingByIdController);
router.put('/:booking_id', roleMiddleware(['ADMIN']), validate(updateBookingSchema), updateBookingController);
router.delete('/:booking_id', roleMiddleware(['ADMIN']), deleteBookingController);
router.post('/:booking_id/cancel', roleMiddleware(['USER']), cancelBookingController);

export default router;
