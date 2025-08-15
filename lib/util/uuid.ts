import { v7 } from 'uuid';
import type { UUID } from '../types/common.no-deps';

export function generateUUID(): UUID {
    // Use v7 UUID because it is sortable.
    return v7();
}
