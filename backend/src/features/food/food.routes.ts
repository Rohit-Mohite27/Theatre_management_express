import { Router } from 'express';
import { createFood, deleteFood, getAllFood, getFoodById, updateFood } from './food.controller';
import { authMiddleware } from '../../core/middleware/auth.middleware';
import { roleMiddleware } from '../../core/middleware/role.middleware';
import { validate } from '../../core/middleware/validate.middleware';
import { foodSchema, updateFoodSchema } from './food.validators';

const router = Router();

router.get('/', getAllFood);
router.get('/:id', getFoodById);
router.post('/', authMiddleware, roleMiddleware(['ADMIN']), validate(foodSchema), createFood);
router.put('/:id', authMiddleware, roleMiddleware(['ADMIN']), validate(updateFoodSchema), updateFood);
router.delete('/:id', authMiddleware, roleMiddleware(['ADMIN']), deleteFood);

export default router;
