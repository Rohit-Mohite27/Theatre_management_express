import { NextFunction, Request, Response } from 'express';
import { getMe, loginUser, logoutUser, refreshAccessToken, registerUser } from './auth.service';
import { sendSuccess, sendError } from '../../core/utils/response';
import { AuthRequest } from '../../core/middleware/auth.middleware';

export async function register(req: Request, res: Response, next: NextFunction) {
  try {
    const result = await registerUser(req.body);
    return sendSuccess(res, 'Registered successfully', result, 201);
  } catch (error: any) {
    next(error);
  }
}

export async function login(req: Request, res: Response, next: NextFunction) {
  try {
    const result = await loginUser(req.body);
    return sendSuccess(res, 'Login successful', result);
  } catch (error: any) {
    return sendError(res, error.message || 'Login failed', 401);
  }
}

export async function refresh(req: Request, res: Response, next: NextFunction) {
  try {
    const result = await refreshAccessToken(req.body.refreshToken);
    return sendSuccess(res, 'Token refreshed', result);
  } catch (error: any) {
    return sendError(res, error.message || 'Refresh failed', 401);
  }
}

export async function logout(req: Request, res: Response, next: NextFunction) {
  try {
    const accountId = (req as AuthRequest).user?.accountId;
    if (!accountId) return sendError(res, 'Unauthorized', 401);
    await logoutUser(accountId);
    return sendSuccess(res, 'Logged out');
  } catch (error: any) {
    next(error);
  }
}

export async function me(req: Request, res: Response, next: NextFunction) {
  try {
    const accountId = (req as AuthRequest).user?.accountId;
    if (!accountId) return sendError(res, 'Unauthorized', 401);
    const account = await getMe(accountId);
    return sendSuccess(res, 'Profile fetched', account);
  } catch (error: any) {
    next(error);
  }
}
