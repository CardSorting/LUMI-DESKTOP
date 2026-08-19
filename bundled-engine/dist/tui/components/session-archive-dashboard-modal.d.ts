/**
 * session-archive-dashboard-modal.ts
 *
 * Interactive terminal TUI modal component for browsing session archives,
 * export manifests, format footprints, and SLA health audits (Phase 99 / ADR-053 / Target #70).
 */
import { BroccoliArchiveSubstrate } from "../../sessions/extensions/archive/broccoli-archive-substrate.js";
import { DeterministicSessionArchiver } from "../../tooling/extensions/archive/deterministic-session-archiver.js";
export type SessionArchiveDashboardViewMode = "overview" | "archives" | "formats" | "health" | "raw";
export declare class SessionArchiveDashboardModal {
    private readonly substrate;
    private readonly archiver;
    private viewMode;
    private selectedIndex;
    private isVisible;
    constructor(substrate: BroccoliArchiveSubstrate, archiver?: DeterministicSessionArchiver);
    open(): void;
    close(): void;
    isOpen(): boolean;
    setViewMode(mode: SessionArchiveDashboardViewMode): void;
    cycleViewMode(): SessionArchiveDashboardViewMode;
    handleKey(key: string): {
        action: "render" | "close" | "none";
        viewMode: SessionArchiveDashboardViewMode;
    };
    render(): string;
}
