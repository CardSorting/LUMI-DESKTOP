import { BroccoliLearningSubstrate } from "../../sessions/extensions/memory/broccoli-learning-substrate.js";
export type MemoryCuratorViewMode = "overview" | "nodes" | "graph" | "decay" | "health" | "metrics";
/**
 * MemoryCuratorModal.
 * Interactive Terminal TUI Modal Component for Persistent Memory Substrate & Knowledge Graph (ADR-028).
 *
 * Features:
 * - Executive KPI Ribbon
 * - Filter Presets (1: All, 2: Preferences, 3: Facts, 4: Skills)
 * - 6 View Modes (Overview, Nodes, Graph, Decay, Health, Metrics)
 * - Actions: Forget Node, Consolidate Nodes, View Topology, Filter Cycling
 */
export declare class MemoryCuratorModal {
    private readonly substrate;
    private readonly onClose;
    private selectedIndex;
    private filterMode;
    private viewMode;
    private showHelp;
    constructor(substrate: BroccoliLearningSubstrate, onClose: () => void);
    render(maxWidth?: number): readonly string[];
    private renderOverviewView;
    private renderNodesView;
    private renderGraphView;
    private renderDecayView;
    private renderHealthView;
    private renderMetricsView;
    handleInput(key: string): void;
    private getFilteredNodes;
    private formatLine;
}
