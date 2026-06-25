import { Router } from 'express';
import { getAccounts } from './accounts.controller';
import { authMiddleware } from '../../core/middleware/auth.middleware';
import { roleMiddleware } from '../../core/middleware/role.middleware';

const router = Router();

router.get('/', authMiddleware, roleMiddleware(['ADMIN']), getAccounts);

export default router;
