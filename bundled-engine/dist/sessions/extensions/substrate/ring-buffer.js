/**
 * FixedRingBuffer.
 * Absorbed from packages/utils/src/ring.ts (Pass 52 / ADR-012).
 *
 * Fixed-capacity circular ring buffer with O(1) push operations and zero array resizing.
 */
export class FixedRingBuffer {
    capacity;
    buffer;
    head = 0;
    tail = 0;
    sizeCount = 0;
    constructor(capacity) {
        if (capacity <= 0) {
            throw new Error("Ring buffer capacity must be greater than zero");
        }
        this.capacity = capacity;
        this.buffer = new Array(capacity);
    }
    push(item) {
        this.buffer[this.tail] = item;
        this.tail = (this.tail + 1) % this.capacity;
        if (this.sizeCount < this.capacity) {
            this.sizeCount++;
        }
        else {
            this.head = (this.head + 1) % this.capacity; // Evict oldest entry
        }
    }
    pop() {
        if (this.sizeCount === 0)
            return undefined;
        const item = this.buffer[this.head];
        this.buffer[this.head] = undefined;
        this.head = (this.head + 1) % this.capacity;
        this.sizeCount--;
        return item;
    }
    toArray() {
        const result = [];
        let curr = this.head;
        for (let i = 0; i < this.sizeCount; i++) {
            result.push(this.buffer[curr]);
            curr = (curr + 1) % this.capacity;
        }
        return result;
    }
    size() {
        return this.sizeCount;
    }
    isFull() {
        return this.sizeCount === this.capacity;
    }
    clear() {
        this.buffer.fill(undefined);
        this.head = 0;
        this.tail = 0;
        this.sizeCount = 0;
    }
}
