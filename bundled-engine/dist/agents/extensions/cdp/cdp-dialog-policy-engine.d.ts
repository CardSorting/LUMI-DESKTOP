import type { CdpDialogPolicy, CdpDialogType, IBroccoliBrowserSubstrate, ICdpProtocolClient } from "../../../core/contracts/cdp.contracts.js";
/**
 * Deterministic Non-Blocking Dialog Arbitration Engine.
 *
 * Handles JavaScript dialogs at the protocol level via Page.handleJavaScriptDialog,
 * preventing execution hangs without brittle DOM/XHR monkey-patching.
 */
export declare class CdpDialogPolicyEngine {
    private policy;
    private substrate;
    private cdpClient?;
    private dialogCounter;
    constructor(substrate: IBroccoliBrowserSubstrate, policy?: CdpDialogPolicy, cdpClient?: ICdpProtocolClient);
    setPolicy(policy: CdpDialogPolicy): void;
    getPolicy(): CdpDialogPolicy;
    setCdpClient(cdpClient: ICdpProtocolClient): void;
    handleInboundDialogEvent(targetId: string, type: CdpDialogType, message: string, defaultPrompt?: string): Promise<{
        handled: boolean;
        actionTaken?: "accept" | "dismiss";
        dialogId: string;
    }>;
    respondToDialog(dialogId: string, action: "accept" | "dismiss", promptText?: string): Promise<{
        success: boolean;
        error?: string;
    }>;
}
