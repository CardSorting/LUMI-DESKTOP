import type { Component, Focusable } from "../tui.js";
import type { ModelSpecs } from "../../agents/extensions/resolution/model-catalog.js";
export declare class ModelSelectModal implements Component, Focusable {
    focused: boolean;
    private readonly container;
    private readonly vstack;
    private selectList;
    private readonly availableModels;
    private readonly modelMap;
    private readonly favoriteModels;
    private activeCategory;
    private currentModel;
    private readonly onSelectModel;
    private readonly onClose;
    private inspectorMarkdown;
    constructor(availableModels: ModelSpecs[], currentModel: string, onSelectModel: (modelName: string) => void, onClose: () => void);
    private createSelectListForCategory;
    private renderModal;
    private buildInspectorText;
    invalidate(): void;
    handleInput(data: string): void;
    render(width: number): string[];
}
