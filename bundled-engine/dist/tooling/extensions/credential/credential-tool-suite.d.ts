import type { ToolDefinition } from "../../../core/contracts/tooling.contracts.js";
import type { ICredentialPool } from "../../../core/contracts/credential.contracts.js";
/**
 * Model-facing tool suite for credential pool inspection and rotation.
 */
export declare class CredentialToolSuite {
    private pool;
    constructor(pool: ICredentialPool);
    setPool(pool: ICredentialPool): void;
    getTools(): ToolDefinition[];
    executeTool(name: string, args: Record<string, unknown>): Promise<{
        success: boolean;
        data?: unknown;
        error?: string;
    }>;
}
