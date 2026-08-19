/**
 * Zero-GC Slab Allocator & Arena Buffer Pooling for V8 Mechanical Sympathy.
 * Absorbed from packages/broccolidb (Pass 6).
 */
export declare class ArenaAllocator {
    private static readonly encoder;
    private static readonly decoder;
    private readonly buffer;
    private readonly uint32View;
    private readonly uint8View;
    private offset;
    private resetCount;
    constructor(sizeInBytes?: number);
    allocateNode(id: number, flags: number): number;
    allocateRawBytes(byteLength: number): number;
    allocateString(str: string): number;
    readString(byteOffset: number, byteLength: number): string;
    getOffset(): number;
    getCapacityBytes(): number;
    getAllocatedBytes(): number;
    getResetCount(): number;
    getUint32View(): Uint32Array;
    getUint8View(): Uint8Array;
    getBuffer(): ArrayBuffer;
    setOffset(offsetWords: number): void;
    reset(): void;
}
