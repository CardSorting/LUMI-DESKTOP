import { AbstractHands } from "../../../core/abstracts/abstract-hands.js";
import type { CommandResult, AnchoredEditResult } from "../../../core/contracts/tooling.contracts.js";
import { CommandPermissionController } from "../permissions/command-permission-controller.js";
export declare class AnchoredHands extends AbstractHands {
    readonly permissionController: CommandPermissionController;
    constructor(permissionController?: CommandPermissionController);
    computeLineHash(content: string): string;
    applyAnchoredEdit(filePath: string, targetLine: number, expectedHash: string, replacement: string): Promise<AnchoredEditResult>;
    runCommand(command: string, cwd?: string): Promise<CommandResult>;
}
export { AnchoredHands as Hands };
