/**
 * computer-use-supervisor.ts
 *
 * Master Computer Use Supervisor coordinating virtual display actions, Set-of-Marks
 * element indexing, and deterministic action recording (Phase 88 / ADR-040).
 */
import type { ComputerActionResult, ComputerActionType, ComputerUseBulkMutationResult, ComputerUseDslQueryFilter, ComputerUseGroupBy, ComputerUseGroupedLane, ComputerUseHealthAuditReport, ComputerUseMetricsReport, ComputerUseSortBy, ComputerUseSortDirection, ComputerWorkspaceSnapshot, UiElement, VirtualWindow } from "../../../core/contracts/computer-use.contracts.js";
import { DeterministicDisplayDriver } from "../../../tooling/extensions/computer-use/deterministic-display-driver.js";
import { BroccoliDisplaySubstrate } from "../../../sessions/extensions/computer-use/broccoli-display-substrate.js";
export declare class ComputerUseSupervisor {
    private readonly driver;
    private readonly substrate;
    constructor(driver?: DeterministicDisplayDriver, substrate?: BroccoliDisplaySubstrate);
    /**
     * Executes a typed computer use action on the virtual display.
     */
    executeAction(action: ComputerActionType, params?: Record<string, unknown>): ComputerActionResult;
    getAction(actionId: string): ComputerActionResult | undefined;
    listActions(limit?: number): readonly ComputerActionResult[];
    listWindows(): readonly VirtualWindow[];
    listElements(): readonly UiElement[];
    registerWindow(window: VirtualWindow): void;
    addElement(windowId: string, element: UiElement): boolean;
    auditHealth(): ComputerUseHealthAuditReport;
    getMetrics(): ComputerUseMetricsReport;
    getGroupedActions(groupBy?: ComputerUseGroupBy, sortBy?: ComputerUseSortBy, direction?: ComputerUseSortDirection): readonly ComputerUseGroupedLane[];
    queryDsl(query: ComputerUseDslQueryFilter | string): readonly ComputerActionResult[];
    bulkPurge(actionIds: readonly string[]): ComputerUseBulkMutationResult;
    getStats(): ComputerWorkspaceSnapshot;
    undo(): boolean;
    redo(): boolean;
    exportHtml(): string;
    exportMarkdown(): string;
    exportCsv(): string;
    getDriver(): DeterministicDisplayDriver;
    getSubstrate(): BroccoliDisplaySubstrate;
}
