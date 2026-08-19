/**
 * Deterministic Non-Blocking Dialog Arbitration Engine.
 *
 * Handles JavaScript dialogs at the protocol level via Page.handleJavaScriptDialog,
 * preventing execution hangs without brittle DOM/XHR monkey-patching.
 */
export class CdpDialogPolicyEngine {
    policy;
    substrate;
    cdpClient;
    dialogCounter = 1;
    constructor(substrate, policy = "auto_dismiss", cdpClient) {
        this.substrate = substrate;
        this.policy = policy;
        this.cdpClient = cdpClient;
    }
    setPolicy(policy) {
        this.policy = policy;
    }
    getPolicy() {
        return this.policy;
    }
    setCdpClient(cdpClient) {
        this.cdpClient = cdpClient;
    }
    async handleInboundDialogEvent(targetId, type, message, defaultPrompt) {
        const dialogId = `dialog-${Date.now()}-${this.dialogCounter++}`;
        const dialog = {
            id: dialogId,
            targetId,
            type,
            message,
            defaultPrompt,
            timestampMs: Date.now(),
            status: "pending",
        };
        this.substrate.addDialog(dialog);
        if (this.policy === "auto_dismiss") {
            await this.respondToDialog(dialogId, "dismiss");
            return { handled: true, actionTaken: "dismiss", dialogId };
        }
        if (this.policy === "auto_accept") {
            const responseText = type === "prompt" ? defaultPrompt || "" : undefined;
            await this.respondToDialog(dialogId, "accept", responseText);
            return { handled: true, actionTaken: "accept", dialogId };
        }
        // Interactive policy: leaves dialog pending in substrate
        return { handled: false, dialogId };
    }
    async respondToDialog(dialogId, action, promptText) {
        const pendingList = this.substrate.getPendingDialogs();
        const targetDialog = pendingList.find((d) => d.id === dialogId) || pendingList[0];
        if (!targetDialog) {
            return { success: false, error: `No pending dialog found with ID '${dialogId}'` };
        }
        const accept = action === "accept";
        try {
            if (this.cdpClient && this.cdpClient.isConnected()) {
                await this.cdpClient.sendCommand("Page.handleJavaScriptDialog", {
                    accept,
                    promptText: promptText || targetDialog.defaultPrompt || "",
                });
            }
            this.substrate.updateDialog(targetDialog.id, accept ? "accepted" : "dismissed", promptText);
            return { success: true };
        }
        catch (err) {
            return { success: false, error: err instanceof Error ? err.message : String(err) };
        }
    }
}
