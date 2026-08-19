import { BroccoliCheckpointSubstrate } from "../../sessions/extensions/checkpoint/broccoli-checkpoint-substrate.js";
export type CheckpointDashboardViewMode = "overview" | "commits" | "tree" | "blobs" | "health" | "metrics";
/**
 * CheckpointDashboardModal.
 * Interactive Terminal TUI Modal Component for Content-Addressable Blob Store,
 * Checkpoint Kernel & Merkle Tree Subsystem (ADR-039).
 *
 * Features:
 * - Executive KPI Ribbon
 * - Filter Presets (1: All, 2: Large >100KB, 3: Multi-file >5, 4: Frame >10)
 * - 6 View Modes (Overview, Commits, Tree, Blobs, Health, Metrics)
 * - Actions: Delete Commit, Filter Cycling, View Switching
 */
export declare class CheckpointDashboardModal {
    private readonly substrate;
    private readonly onClose;
    private selectedIndex;
    private filterMode;
    private viewMode;
    private showHelp;
    constructor(substrate: BroccoliCheckpointSubstrate, onClose?: () => void);
    render(maxWidth?: number): readonly string[];
    private renderOverviewView;
    private renderCommitsView;
    private renderTreeView;
    private renderBlobsView;
    private renderHealthView;
    private renderMetricsView;
    handleInput(key: string): void;
    private getFilteredCommits;
    private formatLine;
}
