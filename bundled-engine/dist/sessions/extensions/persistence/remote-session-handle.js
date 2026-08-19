/**
 * RemoteSessionHandle.
 * Absorbed from packages/client/src/session-handle.ts (Pass 35 / ADR-012).
 *
 * Lightweight handle proxying engine tick requests to a remote LumiMonolith gateway server.
 */
export class RemoteSessionHandle {
    remoteSessionId;
    gatewayServer;
    targetMonolith;
    constructor(remoteSessionId, gatewayServer, targetMonolith) {
        this.remoteSessionId = remoteSessionId;
        this.gatewayServer = gatewayServer;
        this.targetMonolith = targetMonolith;
    }
    async tickRemote(input) {
        const jsonRpcReq = JSON.stringify({
            jsonrpc: "2.0",
            id: `tick-${Date.now()}`,
            method: "engine/tick",
            // AbortSignal and progress callbacks are local process controls and are
            // intentionally not serialized over JSON-RPC.
            params: { prompt: input.prompt },
        });
        const resRaw = await this.gatewayServer.handleJsonRpcRequest(jsonRpcReq, this.targetMonolith);
        const parsed = JSON.parse(resRaw);
        return parsed.result;
    }
}
