/**
 * diagnostic-doctor-dashboard-modal.ts
 *
 * Interactive terminal TUI modal component for browsing diagnostic health reports,
 * check categories, session transcript salvages, and SLA health audits (Phase 97 / ADR-049 / Target #68).
 */
import { BroccoliDoctorSubstrate } from "../../sessions/extensions/doctor/broccoli-doctor-substrate.js";
import { DeterministicDiagnosticDoctor } from "../../tooling/extensions/doctor/deterministic-diagnostic-doctor.js";
export type DiagnosticDoctorDashboardViewMode = "overview" | "checks" | "salvage" | "health" | "raw";
export declare class DiagnosticDoctorDashboardModal {
    private readonly substrate;
    private readonly doctor;
    private viewMode;
    private selectedIndex;
    private isVisible;
    constructor(substrate: BroccoliDoctorSubstrate, doctor?: DeterministicDiagnosticDoctor);
    open(): void;
    close(): void;
    isOpen(): boolean;
    setViewMode(mode: DiagnosticDoctorDashboardViewMode): void;
    cycleViewMode(): DiagnosticDoctorDashboardViewMode;
    handleKey(key: string): {
        action: "render" | "close" | "none";
        viewMode: DiagnosticDoctorDashboardViewMode;
    };
    render(): string;
}
