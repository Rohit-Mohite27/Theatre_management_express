import { Router } from 'express';
import { getMyLocks, lockSeats, releaseLocks } from './seatlock.controller';
import { authMiddleware } from '../../core/middleware/auth.middleware';
import { roleMiddleware } from '../../core/middleware/role.middleware';
import { validate } from '../../core/middleware/validate.middleware';
import { lockSeatsSchema, releaseLocksSchema } from './seatlock.validators';

const router = Router();

router.post('/lock', authMiddleware, roleMiddleware(['USER']), validate(lockSeatsSchema), lockSeats);
router.post('/release', authMiddleware, roleMiddleware(['USER']), validate(releaseLocksSchema), releaseLocks);
router.get('/my-locks', authMiddleware, roleMiddleware(['USER']), getMyLocks);

export default router;
