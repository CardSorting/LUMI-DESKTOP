import type { Component, Focusable } from "../tui.js";
export interface SubsystemHealthEntry {
    subsystem: string;
    status: "OPERATIONAL" | "DEGRADED" | "STANDBY";
    details: string;
}
export declare class HealthDiagnosticModal implements Component, Focusable {
    focused: boolean;
    private readonly container;
    private readonly onClose;
    constructor(overallStatus: string, entries: SubsystemHealthEntry[], onClose: () => void);
    invalidate(): void;
    handleInput(data: string): void;
    render(width: number): string[];
}
