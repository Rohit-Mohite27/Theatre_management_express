import { Router } from 'express';
import { checkinTicket, getTicketById, getTicketsByBooking } from './ticket.controller';
import { authMiddleware } from '../../core/middleware/auth.middleware';
import { roleMiddleware } from '../../core/middleware/role.middleware';

const router = Router();

router.use(authMiddleware);

router.get('/booking/:booking_id', getTicketsByBooking);
router.get('/:id', getTicketById);
router.post('/:id/checkin', roleMiddleware(['STAFF', 'ADMIN']), checkinTicket);

export default router;
