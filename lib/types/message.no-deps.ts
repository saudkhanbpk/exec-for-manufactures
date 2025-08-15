export interface Message<P, T extends string> {
    payload: P;
    type: T;
}
