/**
 * verification-evidence-dashboard-modal.ts
 *
 * Interactive terminal TUI modal component for browsing verification evidence records,
 * unverified modified source files, stop-gate status, and quality metrics (Phase 92 / ADR-044 / Target #73).
 */
import { BroccoliEvidenceSubstrate } from "../../sessions/extensions/evidence/broccoli-evidence-substrate.js";
import { DeterministicEvidenceLedger } from "../../tooling/extensions/evidence/deterministic-evidence-ledger.js";
export type VerificationEvidenceDashboardViewMode = "overview" | "evidence" | "unverified" | "health" | "raw";
export declare class VerificationEvidenceDashboardModal {
    private readonly substrate;
    private readonly ledger;
    private viewMode;
    private selectedIndex;
    private isVisible;
    constructor(substrate: BroccoliEvidenceSubstrate, ledger?: DeterministicEvidenceLedger);
    open(): void;
    close(): void;
    isOpen(): boolean;
    setViewMode(mode: VerificationEvidenceDashboardViewMode): void;
    cycleViewMode(): VerificationEvidenceDashboardViewMode;
    handleKey(key: string): {
        action: "render" | "close" | "none";
        viewMode: VerificationEvidenceDashboardViewMode;
    };
    render(): string;
}
