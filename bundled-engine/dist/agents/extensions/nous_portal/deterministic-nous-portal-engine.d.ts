/**
 * Deterministic Nous Portal Provider Bridge, Product Attribution & JWT / Device Code Engine
 * Reference: hermes-agent-main/agent/portal_tags.py, hermes_cli/nous_account.py, hermes_cli/auth.py
 * Subsystem: Target #73 / ADR-116
 */
import type { NousPortalAccountInfo, NousPortalCompletionResponse, NousPortalDeviceCodeSession, NousPortalModelSpec, NousPortalRequestPayload, NousPortalTokenResponse } from "../../../core/contracts/nous-portal.contracts.js";
import { BroccoliNousPortalSubstrate } from "../../../sessions/extensions/nous_portal/broccoli-nous-portal-substrate.js";
export declare class DeterministicNousPortalEngine {
    private readonly substrate;
    private readonly clientVersion;
    private readonly productName;
    constructor(substrate: BroccoliNousPortalSubstrate);
    /**
     * Generates canonical Nous Portal product-attribution tags.
     * Format: ["product=lumi-joy", "client=lumi-client-v<version>", "conversation=<sessionId>"]
     */
    generateAttributionTags(sessionId?: string): string[];
    /**
     * Initiates a deterministic device-code login session for the Nous Portal.
     */
    initiateDeviceLogin(options?: {
        portalUrl?: string;
        clientId?: string;
        scope?: string;
    }): NousPortalDeviceCodeSession;
    /**
     * Simulates/Resolves exchange of device code for JWT bearer credentials.
     */
    exchangeDeviceToken(deviceCode: string, options?: {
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
    /**
     * Deterministic mock / local provider completion execution with full product attribution.
     */
    executeChatCompletion(payload: NousPortalRequestPayload): Promise<NousPortalCompletionResponse>;
    /**
     * Fast-path model catalog query.
     */
    getAvailableModels(): NousPortalModelSpec[];
    /**
     * Dynamically fetches live models from the Nous Portal inference API endpoint.
     * Reference: hermes_cli/auth.py fetch_nous_models()
     */
    fetchDynamicModels(options?: {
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
    /**
     * Fast-path account entitlement check.
     */
    checkToolPoolEntitlement(category: string): {
        eligible: boolean;
        reason: string;
    };
}
