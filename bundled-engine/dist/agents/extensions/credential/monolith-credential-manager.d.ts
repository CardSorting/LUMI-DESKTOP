import type { CredentialAccount, CredentialRotationStrategy, ICredentialPool } from "../../../core/contracts/credential.contracts.js";
import { DeterministicCredentialPool } from "../../../tooling/extensions/credential/deterministic-credential-pool.js";
import { CredentialCircuitBreaker } from "./credential-circuit-breaker.js";
import { TokenBucketRateGovernor } from "../../../tooling/extensions/credential/token-bucket-rate-governor.js";
import { BroccoliCredentialSubstrate } from "../../../sessions/extensions/credential/broccoli-credential-substrate.js";
/**
 * Monolith Credential Manager & Dispatch Orchestrator.
 */
export declare class MonolithCredentialManager {
    private readonly substrate;
    private readonly pool;
    private readonly circuitBreaker;
    private readonly rateGovernor;
    constructor(substrate: BroccoliCredentialSubstrate, pool: DeterministicCredentialPool, circuitBreaker: CredentialCircuitBreaker, rateGovernor: TokenBucketRateGovernor);
    getPool(): ICredentialPool;
    setStrategy(strategy: CredentialRotationStrategy): void;
    acquireCredential(provider: string, estimatedTokens?: number): {
        account?: CredentialAccount;
        error?: string;
    };
    handleExecutionSuccess(accountId: string, tokensUsed: number): void;
    handleExecutionFailure(accountId: string, errorReason: string): {
        newStatus: string;
        isTerminal: boolean;
    };
}
