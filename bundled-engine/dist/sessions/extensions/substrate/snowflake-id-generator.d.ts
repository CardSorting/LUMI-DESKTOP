/**
 * SnowflakeIdGenerator.
 * Absorbed from packages/utils/src/snowflake.ts (Pass 41 / ADR-012).
 *
 * Generates 64-bit time-ordered Snowflake identifiers for collision-free event and snapshot tracking.
 */
export declare class SnowflakeIdGenerator {
    private readonly workerId;
    private sequence;
    private lastTimestamp;
    constructor(workerId?: number);
    nextId(): string;
}
