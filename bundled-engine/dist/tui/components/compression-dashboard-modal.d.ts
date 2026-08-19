/**
 * compression-dashboard-modal.ts
 *
 * Interactive terminal TUI modal component for visualizing Semantic Context Compression,
 * trajectory summaries, token budget allocations, and SLA health audits (Phase 86 / ADR-038).
 */
import { BroccoliCompressionSubstrate } from "../../sessions/extensions/compaction/broccoli-compression-substrate.js";
export type CompressionDashboardViewMode = "summaries" | "budget" | "metrics" | "health" | "raw";
export declare class CompressionDashboardModal {
    private readonly substrate;
    private viewMode;
    private selectedIndex;
    private isVisible;
    constructor(substrate: BroccoliCompressionSubstrate);
    open(): void;
    close(): void;
    isOpen(): boolean;
    setViewMode(mode: CompressionDashboardViewMode): void;
    cycleViewMode(): CompressionDashboardViewMode;
    handleKey(key: string): {
        action: "render" | "close" | "none";
        viewMode: CompressionDashboardViewMode;
    };
    render(): string;
}
