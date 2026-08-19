import type { LumiMonolith } from "../../../index.js";
export interface GatewayRequestEnvelope {
    jsonrpc: "2.0";
    id: string | number;
    method: string;
    params?: Record<string, unknown>;
}
export interface GatewayResponseEnvelope {
    jsonrpc: "2.0";
    id: string | number;
    result?: unknown;
    error?: {
        code: number;
        message: string;
    };
}
/**
 * MonolithGatewayServer.
 * Absorbed from packages/server (Pass 17 / ADR-012).
 *
 * Provides a remote JSON-RPC 2.0 RPC gateway for web applications, webviews, and external client tools.
 */
export declare class MonolithGatewayServer {
    handleJsonRpcRequest(rawJson: string, monolith: LumiMonolith): Promise<string>;
    private formatSuccess;
}
