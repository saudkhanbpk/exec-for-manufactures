import type { Transaction } from '../../../database/database.types';

export abstract class AbstractUserService {
    // TODO Remove this helper function once auth is implemented.
    abstract fetchDummyUser(db: Transaction): Promise<number>;
}
