/**
 * kanban-board-modal.ts
 *
 * Interactive TUI Kanban Board Modal with Keyboard Navigation,
 * Above-the-Fold Executive KPI Ribbon, Quick Filter Pills,
 * DAG Dependency Tree Visualizer, Desktop Notification Trigger, Task Inspector,
 * and Responsive Multi-Column Views (ADR-118).
 */
import type { Component, Focusable } from "../tui.js";
import type { KanbanBoardSupervisor } from "../../agents/extensions/kanban/kanban-board-supervisor.js";
export declare class KanbanBoardModal implements Component, Focusable {
    focused: boolean;
    private readonly container;
    private readonly vstack;
    private readonly supervisor;
    private readonly boardId;
    private readonly onClose;
    private selectedColumnIndex;
    private selectedTaskIndex;
    private groupBy;
    private sortBy;
    private sortDir;
    private filterPreset;
    private searchQuery;
    private isInspecting;
    private isShowingHelp;
    private isShowingDag;
    private inspectedTask?;
    private statusMessage;
    constructor(supervisor: KanbanBoardSupervisor, boardId: string | undefined, onClose: () => void);
    invalidate(): void;
    private rebuildView;
    private getVisibleLanes;
    handleInput(data: string): void;
    private getNextColumn;
    render(width: number): string[];
}
