import type { AcpSessionInfo, IAcpBridgeServer, IAcpPermissionGate, IAcpProtocolCodec, IBroccoliAcpSubstrate } from "../../../core/contracts/acp.contracts.js";
/**
 * High-Performance Agent Client Protocol (ACP) JSON-RPC 2.0 Bridge Server.
 */
export declare class AcpBridgeServer implements IAcpBridgeServer {
    private readonly codec;
    private readonly permissionGate;
    private readonly substrate;
    constructor(codec: IAcpProtocolCodec, permissionGate: IAcpPermissionGate, substrate: IBroccoliAcpSubstrate);
    handleRpcMessage(rawJson: string): Promise<string | undefined>;
    sendNotification(method: string, params?: Record<string, unknown>): string;
    getActiveSessions(): readonly AcpSessionInfo[];
    private dispatchMethod;
    private handleNotification;
}
