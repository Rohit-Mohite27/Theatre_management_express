import { Router } from 'express';
import {
  createTheatre,
  deleteTheatre,
  getAllTheatres,
  getTheatreById,
  updateTheatre,
} from './theatre.controller';
import { authMiddleware } from '../../core/middleware/auth.middleware';
import { roleMiddleware } from '../../core/middleware/role.middleware';
import { validate } from '../../core/middleware/validate.middleware';
import { createTheatreSchema, updateTheatreSchema } from './theatre.validators';

const router = Router();

router.get('/', getAllTheatres);
router.get('/:id', getTheatreById);
router.post('/', authMiddleware, roleMiddleware(['ADMIN']), validate(createTheatreSchema), createTheatre);
router.put('/:id', authMiddleware, roleMiddleware(['ADMIN']), validate(updateTheatreSchema), updateTheatre);
router.delete('/:id', authMiddleware, roleMiddleware(['ADMIN']), deleteTheatre);

export default router;
