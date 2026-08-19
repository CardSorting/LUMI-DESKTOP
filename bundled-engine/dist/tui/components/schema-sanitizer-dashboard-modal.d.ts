/**
 * schema-sanitizer-dashboard-modal.ts
 *
 * Interactive terminal TUI modal component for reviewing JSON Schema transformations,
 * non-conforming property renamings, and LLM grammar firewall status (Phase 139 / ADR-115 / Target #80).
 */
import { BroccoliSchemaSanitizerSubstrate } from "../../sessions/extensions/schema_sanitizer/broccoli-schema-sanitizer-substrate.js";
import { DeterministicSchemaSanitizerEngine } from "../../agents/extensions/schema_sanitizer/deterministic-schema-sanitizer-engine.js";
export type SchemaSanitizerDashboardViewMode = "overview" | "events" | "config" | "health" | "raw";
export declare class SchemaSanitizerDashboardModal {
    private readonly substrate;
    private readonly engine;
    private viewMode;
    private selectedIndex;
    private isVisible;
    constructor(substrate: BroccoliSchemaSanitizerSubstrate, engine?: DeterministicSchemaSanitizerEngine);
    open(): void;
    close(): void;
    isOpen(): boolean;
    setViewMode(mode: SchemaSanitizerDashboardViewMode): void;
    cycleViewMode(): SchemaSanitizerDashboardViewMode;
    handleKey(key: string): {
        action: "render" | "close" | "none";
        viewMode: SchemaSanitizerDashboardViewMode;
    };
    render(): string;
}
