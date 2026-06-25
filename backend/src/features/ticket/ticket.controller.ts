import { NextFunction, Request, Response } from 'express';
import {
  checkinTicketService,
  getTicketByIdService,
  getTicketsByBookingService,
} from './ticket.service';
import { sendSuccess } from '../../core/utils/response';
import { AuthRequest } from '../../core/middleware/auth.middleware';

export async function getTicketsByBooking(req: Request, res: Response, next: NextFunction) {
  try {
    const user = (req as AuthRequest).user!;
    const isAdmin = ['ADMIN', 'STAFF'].includes(user.role);
    const tickets = await getTicketsByBookingService(
      Number(req.params.booking_id),
      isAdmin ? undefined : user.userId
    );
    return sendSuccess(res, 'Tickets fetched', tickets);
  } catch (e) { next(e); }
}

export async function getTicketById(req: Request, res: Response, next: NextFunction) {
  try {
    const user = (req as AuthRequest).user!;
    const isAdmin = ['ADMIN', 'STAFF'].includes(user.role);
    const ticket = await getTicketByIdService(
      Number(req.params.id),
      isAdmin ? undefined : user.userId
    );
    return sendSuccess(res, 'Ticket fetched', ticket);
  } catch (e) { next(e); }
}

export async function checkinTicket(req: Request, res: Response, next: NextFunction) {
  try {
    const ticket = await checkinTicketService(Number(req.params.id));
    return sendSuccess(res, 'Ticket checked in', ticket);
  } catch (e) { next(e); }
}
