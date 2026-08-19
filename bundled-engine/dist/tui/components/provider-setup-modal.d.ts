import type { Component, Focusable } from "../tui.js";
import type { SetupWizard } from "../../agents/extensions/setup/setup-wizard.js";
export declare class ProviderSetupModal implements Component, Focusable {
    focused: boolean;
    private readonly container;
    private readonly settingsList;
    private readonly setupWizard;
    private readonly onClose;
    constructor(setupWizard: SetupWizard, onSelectProvider: (providerId: string) => void, onClose: () => void);
    invalidate(): void;
    handleInput(data: string): void;
    render(width: number): string[];
}
