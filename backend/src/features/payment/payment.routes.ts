import { Router } from 'express';
import { getPaymentByBooking, initiatePayment, verifyPayment } from './payment.controller';
import { authMiddleware } from '../../core/middleware/auth.middleware';
import { roleMiddleware } from '../../core/middleware/role.middleware';
import { validate } from '../../core/middleware/validate.middleware';
import { initiatePaymentSchema, verifyPaymentSchema } from './payment.validators';

const router = Router();

router.use(authMiddleware);

router.post('/initiate', roleMiddleware(['USER']), validate(initiatePaymentSchema), initiatePayment);
router.post('/verify', roleMiddleware(['USER']), validate(verifyPaymentSchema), verifyPayment);
router.get('/:booking_id', getPaymentByBooking);

export default router;
