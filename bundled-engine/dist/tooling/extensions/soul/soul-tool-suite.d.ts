import type { ToolDefinition } from "../../../core/contracts/tooling.contracts.js";
import { DeterministicSoulParser } from "./deterministic-soul-parser.js";
import { AnchoredSoulMutator } from "./anchored-soul-mutator.js";
import { BroccoliSoulSubstrate } from "../../../sessions/extensions/soul/broccoli-soul-substrate.js";
/**
 * SoulToolSuite.
 * Absorbed under ADR-014 (AKD-DSO Osmosis Paradigm) & SOUL-001.
 *
 * Model tool suite exposing persona inspection, trait tuning, archetype switching,
 * integrity verification, SLA diagnostics, and snapshot management.
 */
export declare class SoulToolSuite {
    private readonly parser;
    private readonly mutator;
    private substrate;
    private readonly snapshotManager;
    private readonly threatGuard;
    private readonly promptComposer;
    constructor(parser?: DeterministicSoulParser, mutator?: AnchoredSoulMutator, substrate?: BroccoliSoulSubstrate);
    setSubstrate(substrate: BroccoliSoulSubstrate): void;
    getTools(): ToolDefinition[];
    executeTool(name: string, args: Record<string, unknown>, _cwd?: string): Promise<{
        success: boolean;
        data?: unknown;
        [key: string]: unknown;
        error?: string;
    }>;
}
