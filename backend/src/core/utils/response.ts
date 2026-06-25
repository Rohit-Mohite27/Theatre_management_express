import { Response } from 'express';

export function sendSuccess(
  res: Response,
  message: string,
  data: unknown = null,
  statusCode = 200
) {
  return res.status(statusCode).json({ success: true, message, data });
}

export function sendError(res: Response, message: string, statusCode = 400) {
  return res.status(statusCode).json({ success: false, message, data: null });
}

export function omitPassword<T extends { password_hash?: string }>(account: T) {
  const { password_hash, ...rest } = account;
  return rest;
}
