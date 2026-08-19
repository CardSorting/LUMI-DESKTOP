import type { CdpTarget, CdpDomSnapshot, ICdpSupervisor, ICdpProtocolClient, IBroccoliBrowserSubstrate } from "../../../core/contracts/cdp.contracts.js";
import { CdpNavigationGuard } from "./cdp-navigation-guard.js";
import { CdpDialogPolicyEngine } from "./cdp-dialog-policy-engine.js";
import { CdpDomSnapshotter } from "../../../tooling/extensions/cdp/cdp-dom-snapshotter.js";
/**
 * Deterministic CDP Browser Supervisor Engine.
 *
 * Orchestrates multi-target lifecycle, protocol event dispatching,
 * bounded DOM snapshotting, safe navigation, and dialog resolution.
 */
export declare class CdpSupervisorEngine implements ICdpSupervisor {
    private readonly substrate;
    private readonly navGuard;
    private readonly dialogPolicy;
    private readonly domSnapshotter;
    private readonly cdpClient;
    constructor(substrate: IBroccoliBrowserSubstrate, navGuard: CdpNavigationGuard, dialogPolicy: CdpDialogPolicyEngine, domSnapshotter: CdpDomSnapshotter, cdpClient: ICdpProtocolClient);
    private initializeDefaultTarget;
    private wireProtocolEvents;
    getActiveTarget(): CdpTarget | undefined;
    navigate(url: string, targetId?: string): Promise<{
        success: boolean;
        targetId: string;
        title: string;
        url: string;
        error?: string;
    }>;
    takeSnapshot(targetId?: string, maxDepth?: number): Promise<CdpDomSnapshot>;
    clickElement(selectorOrId: string | number, targetId?: string): Promise<{
        success: boolean;
        error?: string;
    }>;
    typeText(selectorOrId: string | number, text: string, targetId?: string): Promise<{
        success: boolean;
        error?: string;
    }>;
    handleDialog(action: "accept" | "dismiss", promptText?: string, dialogId?: string): Promise<{
        success: boolean;
        dialogId?: string;
        error?: string;
    }>;
    evaluateScript<T = unknown>(expression: string, targetId?: string): Promise<{
        success: boolean;
        result?: T;
        error?: string;
    }>;
    sendRawCdpCommand<T = unknown>(method: string, params?: Record<string, unknown>): Promise<{
        success: boolean;
        result?: T;
        error?: string;
    }>;
}
