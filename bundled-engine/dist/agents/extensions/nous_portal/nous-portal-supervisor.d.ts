/**
 * Supervisor for Native Nous Portal Provider Subsystem
 * Subsystem: Target #73 / ADR-116
 */
import type { NousPortalAccountInfo, NousPortalCompletionResponse, NousPortalDeviceCodeSession, NousPortalModelSpec, NousPortalRequestPayload, NousPortalTokenResponse } from "../../../core/contracts/nous-portal.contracts.js";
import { BroccoliNousPortalSubstrate } from "../../../sessions/extensions/nous_portal/broccoli-nous-portal-substrate.js";
import { DeterministicNousPortalEngine } from "./deterministic-nous-portal-engine.js";
export declare class NousPortalSupervisor {
    private readonly substrate;
    private readonly engine;
    constructor(substrate: BroccoliNousPortalSubstrate, engine: DeterministicNousPortalEngine);
    getAccount(): NousPortalAccountInfo;
    setAccount(account: NousPortalAccountInfo | null): void;
    startDeviceLogin(portalUrl?: string): NousPortalDeviceCodeSession;
    completeDeviceLogin(deviceCode: string, options?: {
        userId?: string;
        email?: string;
        orgId?: string;
        plan?: string;
        creditsRemaining?: number;
    }): {
        success: boolean;
        tokens?: NousPortalTokenResponse;
        account?: NousPortalAccountInfo;
        error?: string;
    };
    invokeModel(payload: NousPortalRequestPayload): Promise<NousPortalCompletionResponse>;
    listModels(): NousPortalModelSpec[];
    fetchRemoteModels(options?: {
        inferenceBaseUrl?: string;
        apiKey?: string;
        timeoutMs?: number;
        forceFresh?: boolean;
        fetchFn?: (input: string | URL | any, init?: any) => Promise<Response>;
    }): Promise<{
        success: boolean;
        count: number;
        models: NousPortalModelSpec[];
        error?: string;
        cached: boolean;
        fetchedAtMs: number;
    }>;
    checkToolPool(category: string): {
        eligible: boolean;
        reason: string;
    };
    getMetrics(): {
        totalInvocations: number;
        totalTokensConsumed: number;
        totalEstimatedSpendUsd: number;
        lastFetchedAtMs: number;
        lastUpdatedMs: number;
    };
}
