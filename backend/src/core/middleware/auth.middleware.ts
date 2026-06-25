import { NextFunction, Request, Response } from 'express';
import { verifyAccessToken, JwtPayload } from '../utils/jwt';
import { sendError } from '../utils/response';

export type AuthRequest = Request & { user?: JwtPayload };

export function authMiddleware(req: Request, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return sendError(res, 'Authentication required', 401);
  }

  try {
    const token = authHeader.split(' ')[1];
    const decoded = verifyAccessToken(token);
    (req as AuthRequest).user = decoded;
    next();
  } catch {
    return sendError(res, 'Invalid or expired token', 401);
  }
}

export const verifyToken = authMiddleware;