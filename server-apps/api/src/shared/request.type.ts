import type { Request } from 'express';
import type { Transaction } from '../database/database.types';

export interface ApiRequest extends Request {
    transaction: Transaction;
}
