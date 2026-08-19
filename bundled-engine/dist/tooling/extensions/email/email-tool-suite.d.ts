/**
 * email-tool-suite.ts
 *
 * Model tool surface for the Native Email Subsystem (Phase 93 / ADR-123).
 * Exposes Superhuman-grade inbox triage, thread executive summarization with action items,
 * outbound Data Loss Prevention (DLP) leak scanning, persona tone styling, 1-click smart reply suggestions,
 * calendar meeting scheduling intent extraction, Hey.com sender authentication screening, and thread collision locking.
 */
import type { ToolDefinition } from "../../../core/contracts/tooling.contracts.js";
import { EmailSupervisor } from "../../../agents/extensions/email/email-supervisor.js";
import { BroccoliEmailSubstrate } from "../../../sessions/extensions/email/broccoli-email-substrate.js";
import { DeterministicEmailEngine } from "./deterministic-email-engine.js";
export declare class EmailToolSuite {
    private readonly supervisor;
    private readonly substrate;
    private readonly engine;
    private readonly snapshotManager;
    private readonly notificationDispatcher;
    constructor(supervisor?: EmailSupervisor, substrate?: BroccoliEmailSubstrate, engine?: DeterministicEmailEngine);
    getTools(): ToolDefinition[];
    executeTool(name: string, args: Record<string, unknown>, _cwd?: string): Promise<{
        success: boolean;
        data?: unknown;
        [key: string]: unknown;
        error?: string;
    }>;
}
