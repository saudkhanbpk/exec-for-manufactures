import { ChangeSet } from '../types/common.no-deps';

export function isEmptyChangeSet<C, U>(changeSet: ChangeSet<C, U>): boolean {
    return changeSet.toCreate.length === 0 && changeSet.toUpdate.length === 0;
}
