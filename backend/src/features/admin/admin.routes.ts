import { Router } from 'express';
import { createAdmin, createStaff, getAccounts, toggleActive } from './admin.controller';
import { authMiddleware } from '../../core/middleware/auth.middleware';
import { roleMiddleware } from '../../core/middleware/role.middleware';
import { validate } from '../../core/middleware/validate.middleware';
import { createAdminSchema, createStaffSchema } from './admin.validators';

const router = Router();

router.use(authMiddleware, roleMiddleware(['ADMIN']));

router.post('/create-admin', validate(createAdminSchema), createAdmin);
router.post('/create-staff', validate(createStaffSchema), createStaff);
router.get('/accounts', getAccounts);
router.put('/accounts/:account_id/toggle-active', toggleActive);

export default router;
