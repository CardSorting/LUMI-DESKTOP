import type { IToolRegistry, ToolDefinition } from "../contracts/tooling.contracts.js";
import type { Eyes } from "../../tooling/base/eyes.js";
import type { AbstractHands } from "./abstract-hands.js";
import type { AbstractEars } from "./abstract-ears.js";
export declare abstract class AbstractToolRegistry implements IToolRegistry {
    readonly eyes: Eyes;
    readonly hands: AbstractHands;
    readonly ears: AbstractEars;
    protected readonly tools: Map<string, ToolDefinition>;
    constructor(eyes: Eyes, hands: AbstractHands, ears: AbstractEars);
    registerTool(tool: ToolDefinition): void;
    getTool(name: string): ToolDefinition | undefined;
    listTools(): readonly ToolDefinition[];
    executeTool(name: string, args: Record<string, unknown>, cwd: string): Promise<unknown>;
    protected abstract registerBuiltins(): void;
}
