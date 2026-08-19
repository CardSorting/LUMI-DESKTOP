/**
 * terminal-cleaner-tool-suite.ts
 *
 * Model tool surface for Deterministic Terminal Output Cleaner, ANSI Sanitizer
 * & Binary Asset Safeguards Subsystem (Phase 136 / ADR-112 / Target #76):
 * 30 specialized model tools for cleaning terminal output, stripping ANSI codes,
 * classifying file assets, DSL searches, swimlanes, dashboards, and HTML/Markdown/CSV exports.
 */
import type { ToolDefinition } from "../../../core/contracts/tooling.contracts.js";
import { TerminalCleanerSupervisor } from "../../../agents/extensions/terminal_cleaner/terminal-cleaner-supervisor.js";
export declare class TerminalCleanerToolSuite {
    private readonly supervisor;
    private readonly snapshotManager;
    constructor(supervisor: TerminalCleanerSupervisor);
    getTools(): ToolDefinition[];
    executeTool(name: string, args: Record<string, unknown>): Promise<{
        success: boolean;
        data?: unknown;
        [key: string]: unknown;
        error?: string;
    }>;
}
