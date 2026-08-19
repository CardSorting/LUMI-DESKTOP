/**
 * Zero-GC Slab Allocator & Arena Buffer Pooling for V8 Mechanical Sympathy.
 * Absorbed from packages/broccolidb (Pass 6).
 */
export class ArenaAllocator {
    static encoder = new TextEncoder();
    static decoder = new TextDecoder("utf-8");
    buffer;
    uint32View;
    uint8View;
    offset = 0;
    resetCount = 0;
    constructor(sizeInBytes = 16 * 1024 * 1024) {
        this.buffer = new ArrayBuffer(sizeInBytes);
        this.uint32View = new Uint32Array(this.buffer);
        this.uint8View = new Uint8Array(this.buffer);
    }
    allocateNode(id, flags) {
        const ptr = this.offset;
        if (ptr + 2 > this.uint32View.length) {
            throw new Error(`ArenaAllocator slab exhausted (capacity: ${this.uint32View.length * 4} bytes)`);
        }
        this.uint32View[ptr] = id;
        this.uint32View[ptr + 1] = flags;
        this.offset += 2;
        return ptr;
    }
    allocateRawBytes(byteLength) {
        const byteOffset = this.offset * 4;
        const wordsNeeded = Math.ceil(byteLength / 4);
        if (this.offset + wordsNeeded > this.uint32View.length) {
            throw new Error("ArenaAllocator slab exhausted for raw bytes allocation");
        }
        this.offset += wordsNeeded;
        return byteOffset;
    }
    allocateString(str) {
        const bytes = ArenaAllocator.encoder.encode(str);
        const byteOffset = this.allocateRawBytes(bytes.byteLength);
        this.uint8View.set(bytes, byteOffset);
        return byteOffset;
    }
    readString(byteOffset, byteLength) {
        if (byteOffset < 0 || byteOffset + byteLength > this.uint8View.length) {
            throw new Error(`Out of bounds readString: offset ${byteOffset}, length ${byteLength}`);
        }
        return ArenaAllocator.decoder.decode(this.uint8View.subarray(byteOffset, byteOffset + byteLength));
    }
    getOffset() {
        return this.offset;
    }
    getCapacityBytes() {
        return this.buffer.byteLength;
    }
    getAllocatedBytes() {
        return this.offset * 4;
    }
    getResetCount() {
        return this.resetCount;
    }
    getUint32View() {
        return this.uint32View;
    }
    getUint8View() {
        return this.uint8View;
    }
    getBuffer() {
        return this.buffer;
    }
    setOffset(offsetWords) {
        if (offsetWords < 0 || offsetWords > this.uint32View.length) {
            throw new Error(`Invalid offsetWords ${offsetWords}`);
        }
        this.offset = offsetWords;
    }
    reset() {
        this.offset = 0;
        this.resetCount += 1;
    }
}
