import { NextFunction, Request, Response } from 'express';
import { getAllAccountsService } from '../admin/admin.service';
import { sendSuccess } from '../../core/utils/response';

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
