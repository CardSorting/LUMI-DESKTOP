/**
 * v4a-patch-supervisor.ts
 *
 * Master supervisor coordinating V4A patch parsing, atomic multi-file application,
 * working tree diff collection, and in-memory substrate tracking (Phase 119 / ADR-095 / Target #52).
 */
import type { BroccoliV4aPatchSubstrate } from "../../../sessions/extensions/v4a_patch/broccoli-v4a-patch-substrate.js";
import type { DeterministicV4aPatch } from "./deterministic-v4a-patch.js";
import type { V4aApplyResult, V4aPatchMetrics, V4aPatchParseResult, WorkingDiffMode, WorkingDiffResult } from "../../../core/contracts/v4a-patch.contracts.js";
export declare class V4aPatchSupervisor {
    private readonly substrate;
    private readonly patchEngine;
    constructor(substrate: BroccoliV4aPatchSubstrate, patchEngine: DeterministicV4aPatch);
    parsePatch(patchContent: string): V4aPatchParseResult;
    applyPatch(patchContent: string, vfsReader: (filePath: string) => string | null, vfsWriter: (filePath: string, content: string | null) => void): V4aApplyResult;
    collectWorkingDiff(cwd: string, mode?: WorkingDiffMode, paths?: readonly string[]): Promise<WorkingDiffResult>;
    getPatchHistory(): readonly V4aApplyResult[];
    getMetrics(): V4aPatchMetrics;
    clear(): void;
}
