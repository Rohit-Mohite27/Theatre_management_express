import { Router } from 'express';
import { createScreen, deleteScreen, getAllScreens, getScreenById, updateScreen } from './screen.controller';
import { authMiddleware } from '../../core/middleware/auth.middleware';
import { roleMiddleware } from '../../core/middleware/role.middleware';
import { validate } from '../../core/middleware/validate.middleware';
import { createScreenSchema, updateScreenSchema } from './screen.validators';

const router = Router();

router.get('/', getAllScreens);
router.get('/:id', getScreenById);
router.post('/', authMiddleware, roleMiddleware(['ADMIN']), validate(createScreenSchema), createScreen);
router.put('/:id', authMiddleware, roleMiddleware(['ADMIN']), validate(updateScreenSchema), updateScreen);
router.delete('/:id', authMiddleware, roleMiddleware(['ADMIN']), deleteScreen);

export default router;
