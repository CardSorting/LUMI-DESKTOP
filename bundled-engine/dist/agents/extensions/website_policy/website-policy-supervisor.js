/**
 * website-policy-supervisor.ts
 *
 * Master supervisor coordinating website domain checks, dynamic rule additions,
 * shared file blocklists, and in-memory substrate tracking (Phase 120 / ADR-096 / Target #53).
 */
export class WebsitePolicySupervisor {
    substrate;
    policyEngine;
    enabled = true;
    constructor(substrate, policyEngine) {
        this.substrate = substrate;
        this.policyEngine = policyEngine;
    }
    setEnabled(enabled) {
        this.enabled = enabled;
    }
    isEnabled() {
        return this.enabled;
    }
    addRule(pattern, source = "runtime", sourcePath) {
        const normalized = this.policyEngine.normalizeRule(pattern);
        if (!normalized) {
            return false;
        }
        const rule = {
            pattern: normalized,
            source,
            sourcePath,
            enabled: true,
        };
        this.substrate.setRule(rule);
        return true;
    }
    removeRule(pattern) {
        const normalized = this.policyEngine.normalizeRule(pattern);
        if (!normalized) {
            return false;
        }
        return this.substrate.removeRule(normalized);
    }
    loadSharedBlocklist(fileContent, sourcePath) {
        const parsedRules = this.policyEngine.parseBlocklistFile(fileContent, sourcePath);
        for (const rule of parsedRules) {
            this.substrate.setRule(rule);
        }
        return parsedRules.length;
    }
    checkAccess(urlOrHost) {
        const rules = this.substrate.getRules();
        const result = this.policyEngine.checkAccess(urlOrHost, rules, this.enabled);
        this.substrate.recordCheck(result);
        return result;
    }
    getRules() {
        return this.substrate.getRules();
    }
    getHistory() {
        return this.substrate.getHistory();
    }
    getMetrics() {
        return this.substrate.getMetrics();
    }
    clear() {
        this.substrate.clear();
    }
}
