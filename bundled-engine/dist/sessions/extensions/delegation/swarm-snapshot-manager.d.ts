import type { ISwarmSnapshotManager, SwarmStateSnapshot } from "../../../core/contracts/delegation.contracts.js";
import { BroccoliSwarmSubstrate } from "./broccoli-swarm-substrate.js";
/**
 * SwarmSnapshotManager.
 * Absorbed under ADR-015 (AKD-DSO Osmosis Paradigm).
 *
 * Implements deterministic O(1) state snapshotting and rewinds (< 0.05 ms SLA)
 * across active subagent tasks and execution ledgers.
 */
export declare class SwarmSnapshotManager implements ISwarmSnapshotManager {
    private readonly substrate;
    private readonly snapshots;
    private static readonly MAX_SNAPSHOTS;
    constructor(substrate: BroccoliSwarmSubstrate);
    createSnapshot(snapshotTick: number): SwarmStateSnapshot;
    restoreSnapshot(snapshot: SwarmStateSnapshot): void;
    getRecentSnapshots(): readonly SwarmStateSnapshot[];
}
