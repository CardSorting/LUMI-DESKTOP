export interface KeybindingBinding {
    action: string;
    shortcut: string;
    description?: string;
}
/**
 * Pass 94: Keybindings Controller
 * Ingests configurable keybindings & shortcut mapping concepts from `packages/coding-agent/src/core/keybindings.ts`.
 * Manages CLI keyboard shortcut mappings and matches input key combinations.
 */
export declare class KeybindingsController {
    private keybindings;
    constructor();
    registerKeybinding(action: string, shortcut: string, description?: string): KeybindingBinding;
    matchesKey(shortcut: string, eventKey: string): boolean;
    getKeybindingMap(): ReadonlyMap<string, KeybindingBinding>;
    getActionForShortcut(shortcut: string): string | undefined;
}
