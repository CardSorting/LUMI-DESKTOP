import type { CredentialAccount, CredentialStatus, CredentialRotationStrategy, ICredentialPool, IBroccoliCredentialSubstrate } from "../../../core/contracts/credential.contracts.js";
import { TokenBucketRateGovernor } from "./token-bucket-rate-governor.js";
/**
 * Deterministic Credential Pool for Provider Failover & Load Balancing.
 */
export declare class DeterministicCredentialPool implements ICredentialPool {
    private readonly substrate;
    private readonly rateGovernor;
    private strategy;
    private rotationIndex;
    constructor(substrate: IBroccoliCredentialSubstrate, rateGovernor?: TokenBucketRateGovernor, strategy?: CredentialRotationStrategy);
    setStrategy(strategy: CredentialRotationStrategy): void;
    getStrategy(): CredentialRotationStrategy;
    addAccount(input: Omit<CredentialAccount, "totalRequestsServed" | "totalTokensConsumed" | "consecutiveFailures" | "status" | "tokenBucket" | "createdTimestampMs">): CredentialAccount;
    removeAccount(accountId: string): void;
    getAccount(accountId: string): CredentialAccount | undefined;
    listAccounts(provider?: string): readonly CredentialAccount[];
    selectAccount(provider: string, requiredTokens?: number, nowMs?: number): {
        account?: CredentialAccount;
        reason?: string;
    };
    recordUsage(accountId: string, tokensUsed: number, nowMs?: number): void;
    recordSuccess(accountId: string): void;
    recordFailure(accountId: string, errorReason: string, isRateLimit?: boolean, nowMs?: number): {
        newStatus: CredentialStatus;
        cooldownMs?: number;
    };
}
