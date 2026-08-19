import type { Component, Focusable } from "../tui.js";
export declare class HelpModal implements Component, Focusable {
    focused: boolean;
    private readonly container;
    private readonly onClose;
    constructor(onClose: () => void);
    invalidate(): void;
    handleInput(data: string): void;
    render(width: number): string[];
}
