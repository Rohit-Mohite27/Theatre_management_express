import { Router } from 'express';
import {
  createMovieVariant,
  deleteMovieVariant,
  getAllMovieVariants,
  getMovieVariantById,
  updateMovieVariant,
} from './movievariant.controller';
import { authMiddleware } from '../../core/middleware/auth.middleware';
import { roleMiddleware } from '../../core/middleware/role.middleware';
import { validate } from '../../core/middleware/validate.middleware';
import { movieVariantSchema, updateMovieVariantSchema } from './movievariant.validators';

const router = Router();

router.get('/', getAllMovieVariants);
router.get('/:id', getMovieVariantById);
router.post('/', authMiddleware, roleMiddleware(['ADMIN']), validate(movieVariantSchema), createMovieVariant);
router.put('/:id', authMiddleware, roleMiddleware(['ADMIN']), validate(updateMovieVariantSchema), updateMovieVariant);
router.delete('/:id', authMiddleware, roleMiddleware(['ADMIN']), deleteMovieVariant);

export default router;
