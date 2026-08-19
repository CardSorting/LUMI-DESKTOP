/**
 * heredoc-terminal-tool-suite.ts
 *
 * 30 Specialized Model Tool Definitions exposing Conservative Heredoc Sanitization, Script Synthesis,
 * Command Safety Analysis, Failure Diagnostics, DSL Query, and Multi-Format Exports (Phase 110 / ADR-086 / Target #86).
 */
import type { ToolDefinition } from "../../../core/contracts/tooling.contracts.js";
import type { HeredocTerminalSupervisor } from "../../../agents/extensions/heredoc_terminal/heredoc-terminal-supervisor.js";
import { DeterministicHeredocSanitizer } from "../../../agents/extensions/heredoc_terminal/deterministic-heredoc-sanitizer.js";
import { TerminalDiagnosticsEngine } from "../../../agents/extensions/heredoc_terminal/terminal-diagnostics-engine.js";
import type { HeredocTerminalSnapshotManager } from "../../../sessions/extensions/heredoc_terminal/heredoc-terminal-snapshot-manager.js";
export declare class HeredocTerminalToolSuite {
    private readonly supervisor;
    private readonly sanitizer;
    private readonly diagnosticsEngine;
    private readonly snapshotManager?;
    constructor(supervisor: HeredocTerminalSupervisor, sanitizer?: DeterministicHeredocSanitizer, diagnosticsEngine?: TerminalDiagnosticsEngine, snapshotManager?: HeredocTerminalSnapshotManager);
    getTools(): ToolDefinition[];
}
