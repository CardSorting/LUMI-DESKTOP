/**
 * clarify-inquiry-tool-suite.ts
 *
 * Model tool surface for the Clarification, Interactive Inquiry & Intent Disambiguation Subsystem:
 * 30 specialized model tools for asking questions, single/multi-choice validation,
 * grill-me interview sessions, decision trees, auto-resolution policies, and SLA telemetry (Phase 85 / ADR-037).
 */
import type { ToolDefinition } from "../../../core/contracts/tooling.contracts.js";
import { ClarifyInquirySupervisor } from "../../../agents/extensions/clarify/clarify-inquiry-supervisor.js";
import { BroccoliClarifySubstrate } from "../../../sessions/extensions/clarify/broccoli-clarify-substrate.js";
import { DeterministicClarifyEngine } from "./deterministic-clarify-engine.js";
export declare class ClarifyInquiryToolSuite {
    private readonly supervisor;
    private readonly substrate;
    private readonly engine;
    private readonly snapshotManager;
    constructor(supervisor?: ClarifyInquirySupervisor, substrate?: BroccoliClarifySubstrate, engine?: DeterministicClarifyEngine);
    getTools(): ToolDefinition[];
    executeTool(name: string, args: Record<string, unknown>, _cwd?: string): Promise<{
        success: boolean;
        data?: unknown;
        [key: string]: unknown;
        error?: string;
    }>;
}
