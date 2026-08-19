import { DeterministicCredentialPool } from "../../../tooling/extensions/credential/deterministic-credential-pool.js";
import { CredentialCircuitBreaker } from "./credential-circuit-breaker.js";
import { TokenBucketRateGovernor } from "../../../tooling/extensions/credential/token-bucket-rate-governor.js";
import { BroccoliCredentialSubstrate } from "../../../sessions/extensions/credential/broccoli-credential-substrate.js";
/**
 * Monolith Credential Manager & Dispatch Orchestrator.
 */
export class MonolithCredentialManager {
    substrate;
    pool;
    circuitBreaker;
    rateGovernor;
    constructor(substrate, pool, circuitBreaker, rateGovernor) {
        this.substrate = substrate;
        this.pool = pool;
        this.circuitBreaker = circuitBreaker;
        this.rateGovernor = rateGovernor;
    }
    getPool() {
        return this.pool;
    }
    setStrategy(strategy) {
        this.pool.setStrategy(strategy);
    }
    acquireCredential(provider, estimatedTokens = 100) {
        const result = this.pool.selectAccount(provider, estimatedTokens);
        if (!result.account) {
            return { error: result.reason || "No available credentials" };
        }
        const check = this.circuitBreaker.evaluateAccountStatus(result.account);
        if (!check.canAttempt) {
            return { error: `Selected account '${result.account.id}' is in ${check.status} state` };
        }
        return { account: result.account };
    }
    handleExecutionSuccess(accountId, tokensUsed) {
        this.pool.recordUsage(accountId, tokensUsed);
        this.pool.recordSuccess(accountId);
    }
    handleExecutionFailure(accountId, errorReason) {
        const account = this.substrate.getAccount(accountId);
        if (!account)
            return { newStatus: "dead", isTerminal: true };
        const classification = this.circuitBreaker.classifyFailure(account, errorReason);
        const updated = {
            ...account,
            status: classification.newStatus,
            consecutiveFailures: account.consecutiveFailures + 1,
            cooldownUntilTimestampMs: Date.now() + classification.cooldownMs,
            deadReason: classification.isTerminal ? errorReason : undefined,
        };
        this.substrate.updateAccount(updated);
        return {
            newStatus: classification.newStatus,
            isTerminal: classification.isTerminal,
        };
    }
}
