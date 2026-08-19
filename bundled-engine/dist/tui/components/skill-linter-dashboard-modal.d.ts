/**
 * skill-linter-dashboard-modal.ts
 *
 * Interactive terminal TUI modal component for browsing skill tree lint reports,
 * quality findings, frontmatter compliance, and health metrics (Phase 135 / ADR-111 / Target #75).
 */
import { BroccoliSkillLinterSubstrate } from "../../sessions/extensions/skill_linter/broccoli-skill-linter-substrate.js";
import { DeterministicSkillLinterEngine } from "../../agents/extensions/skill_linter/deterministic-skill-linter-engine.js";
export type SkillLinterDashboardViewMode = "overview" | "skills" | "findings" | "health" | "raw";
export declare class SkillLinterDashboardModal {
    private readonly substrate;
    private readonly engine;
    private viewMode;
    private selectedIndex;
    private isVisible;
    constructor(substrate: BroccoliSkillLinterSubstrate, engine?: DeterministicSkillLinterEngine);
    open(): void;
    close(): void;
    isOpen(): boolean;
    setViewMode(mode: SkillLinterDashboardViewMode): void;
    cycleViewMode(): SkillLinterDashboardViewMode;
    handleKey(key: string): {
        action: "render" | "close" | "none";
        viewMode: SkillLinterDashboardViewMode;
    };
    render(): string;
}
