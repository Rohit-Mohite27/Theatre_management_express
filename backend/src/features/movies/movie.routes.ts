import { Router } from 'express';
import { createMovie, deleteMovie, getAllMovies, getMovieById, updateMovie } from './movie.controller';
import { authMiddleware } from '../../core/middleware/auth.middleware';
import { roleMiddleware } from '../../core/middleware/role.middleware';
import { validate } from '../../core/middleware/validate.middleware';
import { movieSchema, updateMovieSchema } from './movie.validators';

const router = Router();

router.get('/', getAllMovies);
router.get('/:id', getMovieById);
router.post('/', authMiddleware, roleMiddleware(['ADMIN']), validate(movieSchema), createMovie);
router.put('/:id', authMiddleware, roleMiddleware(['ADMIN']), validate(updateMovieSchema), updateMovie);
router.delete('/:id', authMiddleware, roleMiddleware(['ADMIN']), deleteMovie);

export default router;
