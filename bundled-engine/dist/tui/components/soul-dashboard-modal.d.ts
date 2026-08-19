import { BroccoliSoulSubstrate } from "../../sessions/extensions/soul/broccoli-soul-substrate.js";
export type SoulDashboardViewMode = "traits" | "axioms" | "style" | "mutations" | "health" | "metrics";
/**
 * SoulDashboardModal.
 * Interactive Terminal TUI Modal Component for SOUL Persona & Ethos Kernel (SOUL-001).
 *
 * Features:
 * - Executive KPI Ribbon
 * - Filter Presets (1: All Traits, 2: Cognition, 3: Execution, 4: High Weight)
 * - 6 View Modes (Traits Matrix, Axioms, Style Directives, Mutations, Health Diagnostics, Metrics)
 * - Actions: Tune Trait Weight, Cycle Archetype, Inspect
 */
export declare class SoulDashboardModal {
    private readonly substrate;
    private readonly onClose;
    private selectedIndex;
    private categoryFilter?;
    private highWeightFilterOnly;
    private viewMode;
    private showHelp;
    constructor(substrate: BroccoliSoulSubstrate, onClose: () => void);
    render(maxWidth?: number): readonly string[];
    private renderTraitsView;
    private renderAxiomsView;
    private renderStyleView;
    private renderMutationsView;
    private renderHealthView;
    private renderMetricsView;
    handleInput(key: string): void;
    private getFilteredTraits;
    private formatLine;
}
