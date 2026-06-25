import { NextFunction, Request, Response } from 'express';
import { sendError } from '../utils/response';
import { AuthRequest } from './auth.middleware';

export function roleMiddleware(roles: string[]) {
  return (req: Request, res: Response, next: NextFunction) => {
    const user = (req as AuthRequest).user;

    if (!user || !roles.includes(user.role)) {
      return sendError(res, 'Forbidden', 403);
    }

    next();
  };
}

export const requireRole = roleMiddleware;