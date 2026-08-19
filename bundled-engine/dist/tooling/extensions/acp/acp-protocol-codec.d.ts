import type { AcpRpcNotification, AcpRpcRequest, IAcpProtocolCodec } from "../../../core/contracts/acp.contracts.js";
/**
 * Strict JSON-RPC 2.0 Protocol Codec for ACP.
 */
export declare class AcpProtocolCodec implements IAcpProtocolCodec {
    encodeResponse(id: string | number, result: unknown): string;
    encodeError(id: string | number, code: number, message: string, data?: unknown): string;
    encodeNotification(method: string, params?: Record<string, unknown>): string;
    parseMessage(rawJson: string): AcpRpcRequest | AcpRpcNotification;
}
