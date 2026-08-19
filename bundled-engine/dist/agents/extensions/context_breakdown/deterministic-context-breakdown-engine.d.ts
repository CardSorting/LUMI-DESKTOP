/**
 * deterministic-context-breakdown-engine.ts
 *
 * Pure TypeScript Context Window Token Composition Breakdown & Category Metering Engine
 * (Phase 127 / ADR-103 / Target #60).
 */
import type { ContextBreakdownConfig, ContextBreakdownReport } from "../../../core/contracts/context-breakdown.contracts.js";
export declare class DeterministicContextBreakdownEngine {
    /**
     * Fast zero-allocation token estimation from character length (approx. 4 chars per token).
     */
    charsToTokens(text?: string, multiplier?: number): number;
    /**
     * Fast zero-allocation token estimation from JSON serializable objects.
     */
    jsonTokens(val?: unknown, multiplier?: number): number;
    /**
     * Partitions a list of model tools into builtin, MCP, and subagent groups.
     */
    partitionTools(tools: Array<{
        name: string;
        [key: string]: unknown;
    }>): {
        builtin: Array<{
            name: string;
            [key: string]: unknown;
        }>;
        mcp: Array<{
            name: string;
            [key: string]: unknown;
        }>;
        subagent: Array<{
            name: string;
            [key: string]: unknown;
        }>;
    };
    /**
     * Computes a full categorical token breakdown from raw components.
     */
    computeBreakdown(params: {
        systemPrompt?: string;
        rulesText?: string;
        skillsText?: string;
        memoryText?: string;
        tools?: Array<{
            name: string;
            [key: string]: unknown;
        }>;
        messages?: Array<{
            role: string;
            content: string;
        }>;
        model?: string;
        maxContextTokens?: number;
    }, config?: ContextBreakdownConfig): ContextBreakdownReport;
    /**
     * Formats an ASCII visual progress bar for CLI and TUI rendering.
     */
    renderAsciiBar(report: ContextBreakdownReport, width?: number): string;
}
