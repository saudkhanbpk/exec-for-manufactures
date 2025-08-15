import type { UUID } from 'lib/types/common.no-deps';

const pathDelimiter = '/';

export function toElementPathString(elementPath: UUID[]): string {
    return elementPath.join(pathDelimiter);
}
