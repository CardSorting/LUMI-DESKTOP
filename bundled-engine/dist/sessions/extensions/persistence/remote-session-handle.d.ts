import type { EngineTickInput, EngineTickResult } from "../../../core/contracts/agent.contracts.js";
import type { MonolithGatewayServer } from "../../../tooling/extensions/gateway/monolith-gateway-server.js";
import type { LumiMonolith } from "../../../index.js";
/**
 * RemoteSessionHandle.
 * Absorbed from packages/client/src/session-handle.ts (Pass 35 / ADR-012).
 *
 * Lightweight handle proxying engine tick requests to a remote LumiMonolith gateway server.
 */
export declare class RemoteSessionHandle {
    readonly remoteSessionId: string;
    private readonly gatewayServer;
    private readonly targetMonolith;
    constructor(remoteSessionId: string, gatewayServer: MonolithGatewayServer, targetMonolith: LumiMonolith);
    tickRemote(input: EngineTickInput): Promise<EngineTickResult>;
}
