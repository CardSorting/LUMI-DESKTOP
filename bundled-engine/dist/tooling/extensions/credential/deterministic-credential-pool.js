import { TokenBucketRateGovernor } from "./token-bucket-rate-governor.js";
/**
 * Deterministic Credential Pool for Provider Failover & Load Balancing.
 */
export class DeterministicCredentialPool {
    substrate;
    rateGovernor;
    strategy;
    rotationIndex = 0;
    constructor(substrate, rateGovernor = new TokenBucketRateGovernor(), strategy = "least_utilized") {
        this.substrate = substrate;
        this.rateGovernor = rateGovernor;
        this.strategy = strategy;
    }
    setStrategy(strategy) {
        this.strategy = strategy;
    }
    getStrategy() {
        return this.strategy;
    }
    addAccount(input) {
        const bucket = this.rateGovernor.createDefaultBucket();
        const account = {
            ...input,
            status: "healthy",
            totalRequestsServed: 0,
            totalTokensConsumed: 0,
            consecutiveFailures: 0,
            tokenBucket: bucket,
            createdTimestampMs: Date.now(),
        };
        this.substrate.addAccount(account);
        return account;
    }
    removeAccount(accountId) {
        this.substrate.removeAccount(accountId);
    }
    getAccount(accountId) {
        return this.substrate.getAccount(accountId);
    }
    listAccounts(provider) {
        return this.substrate.listAccounts(provider);
    }
    selectAccount(provider, requiredTokens = 100, nowMs = Date.now()) {
        const all = this.substrate.listAccounts(provider);
        if (all.length === 0) {
            return { reason: `No credentials registered for provider '${provider}'` };
        }
        // Filter healthy or recovered accounts
        const available = all.filter((acc) => {
            if (acc.status === "dead")
                return false;
            if (acc.status === "cooldown" && acc.cooldownUntilTimestampMs && nowMs >= acc.cooldownUntilTimestampMs) {
                // Recovered from cooldown
                return true;
            }
            return acc.status === "healthy";
        });
        if (available.length === 0) {
            return { reason: `All credentials for provider '${provider}' are exhausted, dead, or on cooldown` };
        }
        // Filter by token bucket availability
        const capable = available.filter((acc) => this.rateGovernor.canConsume(acc.tokenBucket, requiredTokens, 1, nowMs));
        const candidates = capable.length > 0 ? capable : available;
        let selected;
        switch (this.strategy) {
            case "round_robin": {
                const idx = this.rotationIndex % candidates.length;
                selected = candidates[idx];
                this.rotationIndex++;
                break;
            }
            case "priority_failover": {
                // Sort descending by priority, ascending by consecutive failures
                selected = [...candidates].sort((a, b) => b.priority - a.priority || a.consecutiveFailures - b.consecutiveFailures)[0];
                break;
            }
            case "least_utilized":
            default: {
                // Sort ascending by totalRequestsServed, descending by weight
                selected = [...candidates].sort((a, b) => a.totalRequestsServed - b.totalRequestsServed || b.weight - a.weight)[0];
                break;
            }
        }
        return { account: selected };
    }
    recordUsage(accountId, tokensUsed, nowMs = Date.now()) {
        const acc = this.substrate.getAccount(accountId);
        if (!acc)
            return;
        const { bucket } = this.rateGovernor.consume(acc.tokenBucket, tokensUsed, 1, nowMs);
        const updated = {
            ...acc,
            totalRequestsServed: acc.totalRequestsServed + 1,
            totalTokensConsumed: acc.totalTokensConsumed + tokensUsed,
            tokenBucket: bucket,
        };
        this.substrate.updateAccount(updated);
    }
    recordSuccess(accountId) {
        const acc = this.substrate.getAccount(accountId);
        if (!acc)
            return;
        const updated = {
            ...acc,
            status: "healthy",
            consecutiveFailures: 0,
            cooldownUntilTimestampMs: undefined,
        };
        this.substrate.updateAccount(updated);
    }
    recordFailure(accountId, errorReason, isRateLimit = false, nowMs = Date.now()) {
        const acc = this.substrate.getAccount(accountId);
        if (!acc)
            return { newStatus: "dead" };
        const consecutiveFailures = acc.consecutiveFailures + 1;
        let newStatus = "cooldown";
        let cooldownMs = 1000 * Math.pow(2, Math.min(consecutiveFailures, 6)); // Exponential backoff up to 64s
        if (isRateLimit) {
            cooldownMs = Math.max(cooldownMs, 30000); // 30s min for 429
        }
        if (consecutiveFailures >= 5) {
            newStatus = "exhausted";
            cooldownMs = 300000; // 5 min
        }
        const updated = {
            ...acc,
            status: newStatus,
            consecutiveFailures,
            cooldownUntilTimestampMs: nowMs + cooldownMs,
        };
        this.substrate.updateAccount(updated);
        return { newStatus, cooldownMs };
    }
}
