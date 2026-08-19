/**
 * deterministic-auth-federator.ts
 *
 * Deterministic in-memory authentication and identity federation engine (Phase 98 / ADR-052).
 */
import type { AuthProviderId, DeviceAuthorizationPending, PkceChallengePair, SubscriptionEntitlement, SubscriptionTier, TokenLeaseRecord } from "../../../core/contracts/identity-federation.contracts.js";
export declare class DeterministicAuthFederator {
    /**
     * Generates a deterministic or cryptographic RFC 7636 PKCE S256 code verifier and challenge.
     */
    generatePkcePair(seed?: number): PkceChallengePair;
    /**
     * Initiates a deterministic OAuth2 device authorization flow for a provider.
     */
    initiateDeviceFlow(providerId: AuthProviderId, _clientId: string, _scopes: readonly string[]): DeviceAuthorizationPending;
    /**
     * Simulates exchanging a device code for an active token lease.
     */
    exchangeDeviceCode(deviceCode: string, providerId: AuthProviderId, tier?: SubscriptionTier): TokenLeaseRecord;
    /**
     * Maps subscription tier to feature and quota entitlements.
     */
    getEntitlements(tier: SubscriptionTier): SubscriptionEntitlement;
    /**
     * Verifies if a token lease is currently valid and unexpired.
     */
    verifyTokenLease(lease: TokenLeaseRecord, currentTime?: number): boolean;
    /**
     * Deterministically rotates and refreshes an expiring token lease.
     */
    refreshTokenLease(lease: TokenLeaseRecord): TokenLeaseRecord;
    formatTokenLease(lease: TokenLeaseRecord): string;
    formatDeviceAuth(auth: DeviceAuthorizationPending): string;
    formatEntitlement(entitlement: SubscriptionEntitlement): string;
}
