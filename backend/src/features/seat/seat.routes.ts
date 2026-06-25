import { Router } from 'express';
import {
  bulkCreateSeats,
  createSeat,
  deleteSeat,
  getAllSeats,
  getSeatById,
  getSeatsByScreen,
  updateSeat,
} from './seat.controller';
import { authMiddleware } from '../../core/middleware/auth.middleware';
import { roleMiddleware } from '../../core/middleware/role.middleware';
import { validate } from '../../core/middleware/validate.middleware';
import { bulkSeatSchema, seatSchema, updateSeatSchema } from './seat.validators';

const router = Router();

router.get('/screen/:screen_id', getSeatsByScreen);
router.get('/', authMiddleware, roleMiddleware(['ADMIN']), getAllSeats);
router.get('/:id', authMiddleware, roleMiddleware(['ADMIN']), getSeatById);
router.post('/bulk', authMiddleware, roleMiddleware(['ADMIN']), validate(bulkSeatSchema), bulkCreateSeats);
router.post('/', authMiddleware, roleMiddleware(['ADMIN']), validate(seatSchema), createSeat);
router.put('/:id', authMiddleware, roleMiddleware(['ADMIN']), validate(updateSeatSchema), updateSeat);
router.delete('/:id', authMiddleware, roleMiddleware(['ADMIN']), deleteSeat);

export default router;
