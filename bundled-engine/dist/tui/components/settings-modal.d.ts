import type { Component, Focusable } from "../tui.js";
import { type SettingItem } from "./settings-list.js";
export declare class SettingsModal implements Component, Focusable {
    focused: boolean;
    private readonly container;
    private readonly settingsList;
    private readonly onClose;
    constructor(items: SettingItem[], onChange: (id: string, newValue: string) => void, onClose: () => void);
    invalidate(): void;
    handleInput(data: string): void;
    render(width: number): string[];
}
