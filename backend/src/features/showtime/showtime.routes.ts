import { Router } from 'express';
import {
  createShowtime,
  deleteShowtime,
  getAllShowtimes,
  getShowtimeById,
  updateShowtime,
} from './showtime.controller';
import { authMiddleware } from '../../core/middleware/auth.middleware';
import { roleMiddleware } from '../../core/middleware/role.middleware';
import { validate } from '../../core/middleware/validate.middleware';
import { createShowtimeSchema, updateShowtimeSchema } from './showtime.validators';

const router = Router();

router.get('/', getAllShowtimes);
router.get('/:id', getShowtimeById);
router.post('/', authMiddleware, roleMiddleware(['ADMIN']), validate(createShowtimeSchema), createShowtime);
router.put('/:id', authMiddleware, roleMiddleware(['ADMIN']), validate(updateShowtimeSchema), updateShowtime);
router.delete('/:id', authMiddleware, roleMiddleware(['ADMIN']), deleteShowtime);

export default router;
