export function uniqueArray<T>(items: T[]): T[];
export function uniqueArray<T>(...items: T[]): T[] {
    return Array.from(new Set(items).values());
}

export function flattenArray<T>(itemsOfItems: T[][]): T[] {
    return itemsOfItems.reduce<Array<T>>((acc, items) => {
        acc.push(...items);
        return acc;
    }, []);
}
