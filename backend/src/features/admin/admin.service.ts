import { prisma } from '../../config/prisma';
import { hashPassword } from '../../core/utils/hash';
import { omitPassword } from '../../core/utils/response';

export async function createAdminService(data: {
  email: string;
  password: string;
  first_name: string;
  last_name: string;
}) {
  const existing = await prisma.account.findUnique({ where: { email: data.email } });
  if (existing) throw new Error('Email already exists');

  const account = await prisma.account.create({
    data: {
      email: data.email,
      password_hash: await hashPassword(data.password),
      role: 'ADMIN',
      adminprofile: {
        create: {
          first_name: data.first_name,
          last_name: data.last_name,
        },
      },
    },
    include: { adminprofile: true },
  });

  return { account: omitPassword(account), adminprofile: account.adminprofile };
}

export async function createStaffService(data: {
  email: string;
  password: string;
  first_name: string;
  last_name: string;
  theatre_id?: number;
  role_title?: string;
}) {
  const existing = await prisma.account.findUnique({ where: { email: data.email } });
  if (existing) throw new Error('Email already exists');

  const account = await prisma.account.create({
    data: {
      email: data.email,
      password_hash: await hashPassword(data.password),
      role: 'STAFF',
      staff: {
        create: {
          first_name: data.first_name,
          last_name: data.last_name,
          role: 'STAFF',
          role_title: data.role_title,
          theatre_id: data.theatre_id,
        },
      },
    },
    include: { staff: true },
  });

  return { account: omitPassword(account), staff: account.staff };
}

export async function getAllAccountsService(filters: { role?: string; is_active?: boolean }) {
  return prisma.account.findMany({
    where: {
      ...(filters.role && { role: filters.role }),
      ...(filters.is_active !== undefined && { is_active: filters.is_active }),
    },
    include: { user: true, adminprofile: true, staff: true },
    orderBy: { created_at: 'desc' },
  }).then((accounts) => accounts.map(omitPassword));
}

export async function toggleAccountActiveService(account_id: number) {
  const account = await prisma.account.findUnique({ where: { account_id } });
  if (!account) throw new Error('Account not found');

  const updated = await prisma.account.update({
    where: { account_id },
    data: { is_active: !account.is_active },
    include: { user: true, adminprofile: true, staff: true },
  });

  return omitPassword(updated);
}
