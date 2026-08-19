/**
 * osv-dashboard-modal.ts
 *
 * Interactive terminal TUI modal component for reviewing OSV security advisories,
 * package malware detections, cache status, and health posture (Phase 128 / ADR-104 / Target #81).
 */
import { BroccoliOsvSubstrate } from "../../sessions/extensions/osv/broccoli-osv-substrate.js";
import { DeterministicOsvParser } from "../../agents/extensions/osv/deterministic-osv-parser.js";
export type OsvDashboardViewMode = "overview" | "scans" | "cache" | "health" | "raw";
export declare class OsvDashboardModal {
    private readonly substrate;
    private readonly parser;
    private viewMode;
    private selectedIndex;
    private isVisible;
    constructor(substrate: BroccoliOsvSubstrate, parser?: DeterministicOsvParser);
    open(mode?: OsvDashboardViewMode): void;
    close(): void;
    isOpen(): boolean;
    setViewMode(mode: OsvDashboardViewMode): void;
    cycleViewMode(): OsvDashboardViewMode;
    handleKey(key: string): {
        action: "render" | "close" | "none";
        viewMode: OsvDashboardViewMode;
    };
    render(): string;
}
