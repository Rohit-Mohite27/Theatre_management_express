import jwt, { Secret, SignOptions } from 'jsonwebtoken';
import { env } from '../../config/env';

const accessSecret: Secret = env.ACCESS_TOKEN_SECRET;
const refreshSecret: Secret = env.REFRESH_TOKEN_SECRET;

const accessExpiresIn = (process.env.ACCESS_TOKEN_EXPIRES_IN || '15m') as SignOptions['expiresIn'];
const refreshExpiresIn = (process.env.REFRESH_TOKEN_EXPIRES_IN || '7d') as SignOptions['expiresIn'];

export type JwtPayload = {
  accountId: number;
  role: string;
  userId?: number;
};

export function signAccessToken(payload: JwtPayload) {
  return jwt.sign(payload, accessSecret, {
    expiresIn: accessExpiresIn,
  });
}

export function signRefreshToken(payload: JwtPayload) {
  return jwt.sign(payload, refreshSecret, {
    expiresIn: refreshExpiresIn,
  });
}

export function verifyAccessToken(token: string): JwtPayload {
  return jwt.verify(token, accessSecret) as JwtPayload;
}

export function verifyRefreshToken(token: string): JwtPayload {
  return jwt.verify(token, refreshSecret) as JwtPayload;
}