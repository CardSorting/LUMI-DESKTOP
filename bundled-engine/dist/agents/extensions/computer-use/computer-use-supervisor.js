/**
 * computer-use-supervisor.ts
 *
 * Master Computer Use Supervisor coordinating virtual display actions, Set-of-Marks
 * element indexing, and deterministic action recording (Phase 88 / ADR-040).
 */
import { performance } from "node:perf_hooks";
import { DeterministicDisplayDriver } from "../../../tooling/extensions/computer-use/deterministic-display-driver.js";
import { BroccoliDisplaySubstrate } from "../../../sessions/extensions/computer-use/broccoli-display-substrate.js";
export class ComputerUseSupervisor {
    driver;
    substrate;
    constructor(driver, substrate) {
        this.driver = driver ?? new DeterministicDisplayDriver();
        this.substrate = substrate ?? new BroccoliDisplaySubstrate();
    }
    /**
     * Executes a typed computer use action on the virtual display.
     */
    executeAction(action, params = {}) {
        const startedAt = performance.now();
        const actionId = this.driver.generateActionId(action);
        let frame;
        let success = true;
        let errorMsg;
        try {
            switch (action) {
                case "capture":
                    frame = this.driver.captureFrame();
                    break;
                case "click":
                case "double_click":
                case "right_click":
                case "middle_click": {
                    const x = typeof params.x === "number" ? params.x : undefined;
                    const y = typeof params.y === "number" ? params.y : undefined;
                    const elementId = typeof params.elementId === "number" ? params.elementId : undefined;
                    if (action === "double_click") {
                        frame = this.driver.doubleClick({ x, y, elementId });
                    }
                    else if (action === "right_click") {
                        frame = this.driver.rightClick({ x, y, elementId });
                    }
                    else {
                        frame = this.driver.click({ x, y, elementId });
                    }
                    break;
                }
                case "type": {
                    const text = String(params.text || "");
                    frame = this.driver.type(text);
                    break;
                }
                case "drag": {
                    const startX = typeof params.startX === "number" ? params.startX : 0;
                    const startY = typeof params.startY === "number" ? params.startY : 0;
                    const endX = typeof params.endX === "number" ? params.endX : 0;
                    const endY = typeof params.endY === "number" ? params.endY : 0;
                    frame = this.driver.drag(startX, startY, endX, endY);
                    break;
                }
                case "scroll": {
                    const deltaX = typeof params.deltaX === "number" ? params.deltaX : 0;
                    const deltaY = typeof params.deltaY === "number" ? params.deltaY : 0;
                    frame = this.driver.scroll(deltaX, deltaY);
                    break;
                }
                case "set_value": {
                    const elementId = typeof params.elementId === "number" ? params.elementId : 1;
                    const value = String(params.value || "");
                    frame = this.driver.setValue(elementId, value);
                    break;
                }
                case "focus_window": {
                    const windowId = String(params.windowId || "win-main-1");
                    frame = this.driver.focusWindow(windowId);
                    break;
                }
                case "list_windows":
                default:
                    frame = this.driver.captureFrame();
                    break;
            }
        }
        catch (err) {
            success = false;
            errorMsg = err instanceof Error ? err.message : String(err);
            frame = this.driver.captureFrame();
        }
        const durationMs = Number((performance.now() - startedAt).toFixed(2));
        const result = {
            actionId,
            success,
            action,
            frame,
            durationMs,
            error: errorMsg,
            timestamp: Date.now(),
        };
        this.substrate.recordAction(result);
        return result;
    }
    // ---------------------------------------------------------------------------
    // Queries & Diagnostics
    // ---------------------------------------------------------------------------
    getAction(actionId) {
        return this.substrate.getAction(actionId);
    }
    listActions(limit = 20) {
        return this.substrate.listActions(limit);
    }
    listWindows() {
        return this.driver.listWindows();
    }
    listElements() {
        return this.driver.captureFrame().elements;
    }
    registerWindow(window) {
        this.driver.registerWindow(window);
    }
    addElement(windowId, element) {
        return this.driver.addElement(windowId, element);
    }
    auditHealth() {
        return this.substrate.auditHealth();
    }
    getMetrics() {
        return this.substrate.getMetrics();
    }
    getGroupedActions(groupBy, sortBy, direction) {
        return this.substrate.getGroupedActions(groupBy, sortBy, direction);
    }
    queryDsl(query) {
        return this.substrate.queryActionsDsl(query);
    }
    bulkPurge(actionIds) {
        return this.substrate.bulkPurgeActions(actionIds);
    }
    getStats() {
        return this.substrate.exportSnapshot();
    }
    undo() {
        return this.substrate.undo();
    }
    redo() {
        return this.substrate.redo();
    }
    exportHtml() {
        return this.substrate.exportInteractiveHtmlView();
    }
    exportMarkdown() {
        return this.substrate.exportMarkdownReport();
    }
    exportCsv() {
        return this.substrate.exportCsvReport();
    }
    getDriver() {
        return this.driver;
    }
    getSubstrate() {
        return this.substrate;
    }
}
