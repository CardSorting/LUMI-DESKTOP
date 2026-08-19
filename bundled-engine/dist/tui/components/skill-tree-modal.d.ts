import { EvolutionarySkillTreeEngine } from "../../agents/extensions/skills/evolutionary-skill-tree-engine.js";
export type SkillTreeModalViewMode = "skills" | "dag" | "mutations" | "curator" | "health" | "metrics";
/**
 * SkillTreeModal.
 * Interactive Terminal TUI Modal Component for Evolutionary Skill Trees (ADR-014).
 *
 * Features:
 * - Executive KPI Ribbon
 * - Filter Presets (1: All, 2: Active, 3: Pinned, 4: Master+)
 * - 6 View Modes (Skills, DAG Tree, Mutations, Curator Clusters, Health SLA, Metrics)
 * - Actions: Pin/Unpin, Reinforce Mastery, Test Notification
 */
export declare class SkillTreeModal {
    private readonly engine;
    private readonly onClose;
    private selectedIndex;
    private tierFilter?;
    private pinnedFilterOnly;
    private viewMode;
    private showHelp;
    constructor(engine: EvolutionarySkillTreeEngine, onClose: () => void);
    render(maxWidth?: number): readonly string[];
    private renderSkillsView;
    private renderDagView;
    private renderMutationsView;
    private renderCuratorView;
    private renderHealthView;
    private renderMetricsView;
    handleInput(key: string): void;
    private getFilteredSkills;
    private formatLine;
}
