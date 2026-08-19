/**
 * [LAYER: TOOLING EXTENSION]
 * Pass 130: Zero-Dependency Broccoli LSP Protocol Bridge
 *
 * Lifted from /Users/bozoegg/Downloads/codemarie-new/broccolidb (core/agent-context/LspService.ts).
 * Formats JSON-RPC LSP protocol requests (initialize, textDocument/definition, textDocument/hover),
 * manages language server executable maps, and indexes diagnostic notifications. Zero external npm dependencies.
 */
export interface LspLocation {
    uri: string;
    range: {
        start: {
            line: number;
            character: number;
        };
        end: {
            line: number;
            character: number;
        };
    };
}
export interface LspDiagnostic {
    uri: string;
    message: string;
    severity: "error" | "warning" | "info" | "hint";
    line: number;
    character: number;
}
export declare class BroccoliLspProtocolBridge {
    private readonly workspaceRoot;
    private readonly activeServers;
    private readonly diagnosticsMap;
    private requestId;
    private readonly SERVER_REGISTRY;
    constructor(workspaceRoot?: string);
    /**
     * Formats a standard JSON-RPC 2.0 protocol message payload string.
     */
    static formatJsonRpc(method: string, params: unknown, id?: number): string;
    /**
     * Identifies language server registry configuration for a file extension.
     */
    getServerConfigForFile(filePath: string): {
        languageId: string;
        command: string;
        args: string[];
    } | undefined;
    /**
     * Records a diagnostic item into the diagnostics map.
     */
    recordDiagnostic(uri: string, diagnostic: LspDiagnostic): void;
    /**
     * Returns current diagnostics for a file URI.
     */
    getDiagnostics(uri: string): LspDiagnostic[];
    /**
     * Stops all running child language servers.
     */
    shutdown(): void;
}
