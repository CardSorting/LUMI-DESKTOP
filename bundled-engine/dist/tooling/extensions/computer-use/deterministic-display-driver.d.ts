/**
 * deterministic-display-driver.ts
 *
 * In-memory zero-GC virtual display driver and Set-of-Marks (SoM) element overlay engine (Phase 88 / ADR-040).
 */
import type { ComputerActionType, UiElement, VirtualDisplayFrame, VirtualWindow } from "../../../core/contracts/computer-use.contracts.js";
export declare class DeterministicDisplayDriver {
    private width;
    private height;
    private cursorX;
    private cursorY;
    private cursorPressed;
    private activeWindowId?;
    private windows;
    private frameCount;
    constructor(width?: number, height?: number);
    /**
     * Generates a deterministic action ID.
     */
    generateActionId(action: ComputerActionType, timestamp?: number): string;
    private initDefaultWorkspace;
    /**
     * Adds or updates a window in the virtual display.
     */
    registerWindow(window: VirtualWindow): void;
    /**
     * Adds an element to an existing window.
     */
    addElement(windowId: string, element: UiElement): boolean;
    /**
     * Captures the current virtual display state as a VirtualDisplayFrame.
     */
    captureFrame(): VirtualDisplayFrame;
    /**
     * Simulates clicking the cursor at coordinates or targeting an element.
     */
    click(params?: {
        x?: number;
        y?: number;
        elementId?: number;
        button?: "left" | "right" | "middle";
    }): VirtualDisplayFrame;
    doubleClick(params?: {
        x?: number;
        y?: number;
        elementId?: number;
    }): VirtualDisplayFrame;
    rightClick(params?: {
        x?: number;
        y?: number;
        elementId?: number;
    }): VirtualDisplayFrame;
    /**
     * Simulates typing text into the currently focused or active input element.
     */
    type(text: string): VirtualDisplayFrame;
    setValue(elementId: number, value: string): VirtualDisplayFrame;
    /**
     * Simulates dragging from start to end coordinates.
     */
    drag(startX: number, startY: number, endX: number, endY: number): VirtualDisplayFrame;
    /**
     * Simulates scrolling the virtual display.
     */
    scroll(deltaX?: number, deltaY?: number): VirtualDisplayFrame;
    /**
     * Changes the active virtual window.
     */
    focusWindow(windowId: string): VirtualDisplayFrame;
    listWindows(): readonly VirtualWindow[];
    findElement(id: number): UiElement | undefined;
    getResolution(): {
        width: number;
        height: number;
    };
    getCursor(): {
        x: number;
        y: number;
        pressed: boolean;
    };
    clear(): void;
}
