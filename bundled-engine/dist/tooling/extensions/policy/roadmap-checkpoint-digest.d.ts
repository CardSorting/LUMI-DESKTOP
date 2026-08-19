export interface CheckpointDigest {
    checkpointId: string;
    timestamp: number;
    hash: string;
    deliverablesCount: number;
}
/**
 * RoadmapCheckpointDigest.
 * Absorbed from packages/codemarie/src/services/roadmap/RoadmapCheckpointDigest.ts (Pass 83 / ADR-012).
 *
 * Computes cryptographic checksum digests over active milestone deliverables and progress state for session verification.
 */
export declare class RoadmapCheckpointDigest {
    computeDigest(checkpointId: string, deliverables: string[]): CheckpointDigest;
}
