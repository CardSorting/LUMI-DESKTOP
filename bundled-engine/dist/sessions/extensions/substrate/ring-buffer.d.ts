/**
 * FixedRingBuffer.
 * Absorbed from packages/utils/src/ring.ts (Pass 52 / ADR-012).
 *
 * Fixed-capacity circular ring buffer with O(1) push operations and zero array resizing.
 */
export declare class FixedRingBuffer<T> {
    private readonly capacity;
    private readonly buffer;
    private head;
    private tail;
    private sizeCount;
    constructor(capacity: number);
    push(item: T): void;
    pop(): T | undefined;
    toArray(): T[];
    size(): number;
    isFull(): boolean;
    clear(): void;
}
