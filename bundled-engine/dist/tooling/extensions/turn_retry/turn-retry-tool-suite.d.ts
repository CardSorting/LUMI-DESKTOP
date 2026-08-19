/**
 * turn-retry-tool-suite.ts
 *
 * Model tool surface for the Turn Retry State Machine, One-Shot Recovery Guards & Adaptive Payload Restart Subsystem:
 * 30 specialized model tools for retry state management, guard tripping, signal dispatch,
 * error classification, health audits, and multi-format exports (Phase 131 / ADR-107).
 */
import type { ToolDefinition } from "../../../core/contracts/tooling.contracts.js";
import { TurnRetrySupervisor } from "../../../agents/extensions/turn_retry/turn-retry-supervisor.js";
import { BroccoliTurnRetrySubstrate } from "../../../sessions/extensions/turn_retry/broccoli-turn-retry-substrate.js";
import { DeterministicTurnRetryEngine } from "../../../agents/extensions/turn_retry/deterministic-turn-retry-engine.js";
export declare class TurnRetryToolSuite {
    private readonly supervisor;
    private readonly substrate;
    private readonly engine;
    private readonly snapshotManager;
    constructor(supervisor?: TurnRetrySupervisor, substrate?: BroccoliTurnRetrySubstrate, engine?: DeterministicTurnRetryEngine);
    getTools(): ToolDefinition[];
    executeTool(name: string, args: Record<string, unknown>, _cwd?: string): Promise<{
        success: boolean;
        data?: unknown;
        [key: string]: unknown;
        error?: string;
    }>;
}
