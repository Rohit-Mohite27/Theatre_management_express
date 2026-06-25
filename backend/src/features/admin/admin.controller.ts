import { NextFunction, Request, Response } from 'express';
import {
  createAdminService,
  createStaffService,
  getAllAccountsService,
  toggleAccountActiveService,
} from './admin.service';
import { sendSuccess } from '../../core/utils/response';

export async function createAdmin(req: Request, res: Response, next: NextFunction) {
  try {
    const result = await createAdminService(req.body);
    return sendSuccess(res, 'Admin created', result, 201);
  } catch (error) {
    next(error);
  }
}

export async function createStaff(req: Request, res: Response, next: NextFunction) {
  try {
    const result = await createStaffService(req.body);
    return sendSuccess(res, 'Staff created', result, 201);
  } catch (error) {
    next(error);
  }
}

export async function getAccounts(req: Request, res: Response, next: NextFunction) {
  try {
    const role = req.query.role as string | undefined;
    const is_active =
      req.query.is_active === 'true' ? true : req.query.is_active === 'false' ? false : undefined;
    const accounts = await getAllAccountsService({ role, is_active });
    return sendSuccess(res, 'Accounts fetched', accounts);
  } catch (error) {
    next(error);
  }
}

export async function toggleActive(req: Request, res: Response, next: NextFunction) {
  try {
    const account_id = Number(req.params.account_id);
    const account = await toggleAccountActiveService(account_id);
    return sendSuccess(res, 'Account updated', account);
  } catch (error) {
    next(error);
  }
}
