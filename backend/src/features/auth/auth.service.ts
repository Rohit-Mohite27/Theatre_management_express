import { prisma } from '../../config/prisma';
import { signAccessToken, signRefreshToken, verifyRefreshToken } from '../../core/utils/jwt';
import { hashPassword, comparePassword } from '../../core/utils/hash';
import { omitPassword } from '../../core/utils/response';

type RegisterInput = {
  email: string;
  password: string;
  first_name: string;
  last_name: string;
  phone_no?: string;
  dob?: string;
};

type LoginInput = {
  email: string;
  password: string;
};

function buildTokenPayload(account: { account_id: number; role: string; user?: { user_id: number } | null }) {
  return {
    accountId: account.account_id,
    role: account.role,
    userId: account.user?.user_id,
  };
}

export async function registerUser(input: RegisterInput) {
  const existing = await prisma.account.findUnique({ where: { email: input.email } });
  if (existing) throw new Error('Email already exists');

  const hashedPassword = await hashPassword(input.password);

  const account = await prisma.account.create({
    data: {
      email: input.email,
      password_hash: hashedPassword,
      role: 'USER',
      user: {
        create: {
          first_name: input.first_name,
          last_name: input.last_name,
          phone_no: input.phone_no,
          dob: input.dob ? new Date(input.dob) : undefined,
        },
      },
    },
    include: { user: true },
  });

  return { account: omitPassword(account), user: account.user };
}

export async function loginUser(input: LoginInput) {
  const account = await prisma.account.findUnique({
    where: { email: input.email },
    include: { user: true, adminprofile: true, staff: true },
  });

  if (!account || !account.is_active) throw new Error('Invalid credentials');

  const isValid = await comparePassword(input.password, account.password_hash);
  if (!isValid) throw new Error('Invalid credentials');

  const payload = buildTokenPayload(account);
  const accessToken = signAccessToken(payload);
  const refreshToken = signRefreshToken(payload);

  await prisma.account.update({
    where: { account_id: account.account_id },
    data: { refresh_token: refreshToken, last_login: new Date() },
  });

  return {
    account: omitPassword(account),
    accessToken,
    refreshToken,
  };
}

export async function refreshAccessToken(refreshToken: string) {
  const decoded = verifyRefreshToken(refreshToken);
  const account = await prisma.account.findUnique({
    where: { account_id: decoded.accountId },
    include: { user: true },
  });

  if (!account || account.refresh_token !== refreshToken) {
    throw new Error('Invalid refresh token');
  }

  const accessToken = signAccessToken(buildTokenPayload(account));
  return { accessToken };
}

export async function logoutUser(accountId: number) {
  await prisma.account.update({
    where: { account_id: accountId },
    data: { refresh_token: null },
  });
}

export async function getMe(accountId: number) {
  const account = await prisma.account.findUnique({
    where: { account_id: accountId },
    include: { user: true, adminprofile: true, staff: true },
  });
  if (!account) throw new Error('Account not found');
  return omitPassword(account);
}
