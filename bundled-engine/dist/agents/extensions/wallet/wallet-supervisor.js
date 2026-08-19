/**
 * wallet-supervisor.ts
 *
 * Master Wallet Skill Supervisor coordinating opt-in enablement, multi-chain address checks,
 * transaction dry-run simulations, dangerous allowance audits, swap quotes, DeFi health factor scoring,
 * EIP-712 permit inspection, Across/LiFi bridging, ERC-4337 UserOp simulation, yield staking optimization,
 * Gnosis Safe multi-sig staging, gas advice, and address book directories (Phase 93 / ADR-123).
 */
import { BroccoliWalletSubstrate } from "../../../sessions/extensions/wallet/broccoli-wallet-substrate.js";
import { DeterministicWalletEngine } from "../../../tooling/extensions/wallet/deterministic-wallet-engine.js";
export class WalletSupervisor {
    substrate;
    engine;
    constructor(substrate, engine) {
        this.substrate = substrate;
        this.engine = engine;
    }
    isSkillEnabled() {
        return this.substrate.getConfig().enabled;
    }
    getConfig() {
        return this.substrate.getConfig();
    }
    updateConfig(updates) {
        return this.substrate.updateConfig(updates);
    }
    /**
     * Retrieves the wallet portfolio across requested chain.
     */
    getPortfolio(address, chain = "base") {
        if (!this.isSkillEnabled()) {
            return {
                success: false,
                error: "Skill 'wallet' is currently disabled by user policy. Enable it via wallet_manage_config({ enabled: true }).",
            };
        }
        const config = this.getConfig();
        if (!config.allowedChains.includes(chain)) {
            return {
                success: false,
                error: `Chain '${chain}' is not in the allowedChains whitelist: [${config.allowedChains.join(", ")}]`,
            };
        }
        const portfolio = this.engine.fetchPortfolio(address, chain);
        this.substrate.storePortfolio(portfolio);
        return {
            success: true,
            portfolio,
        };
    }
    /**
     * Audits token allowances for high-risk infinite spenders.
     */
    auditAllowances(address, chain = "base") {
        if (!this.isSkillEnabled()) {
            return {
                success: false,
                error: "Skill 'wallet' is currently disabled by user policy. Enable it via wallet_manage_config({ enabled: true }).",
            };
        }
        const records = this.engine.auditAllowances(address, chain);
        for (const r of records) {
            this.substrate.storeAllowance(r);
        }
        return {
            success: true,
            allowances: records,
        };
    }
    /**
     * Simulates a transaction dry-run before execution, verifying safety and calculating asset deltas.
     */
    simulateTransaction(request) {
        if (!this.isSkillEnabled()) {
            return {
                success: false,
                error: "Skill 'wallet' is currently disabled by user policy. Enable it via wallet_manage_config({ enabled: true }).",
            };
        }
        const sim = this.engine.simulateTransaction(request);
        this.substrate.storeSimulation(sim);
        return {
            success: sim.success,
            simulation: sim,
            error: sim.error,
        };
    }
    /**
     * Inspects smart contract bytecode and security signals.
     */
    inspectContract(address, chain = "base") {
        if (!this.isSkillEnabled()) {
            return {
                success: false,
                error: "Skill 'wallet' is currently disabled by user policy. Enable it via wallet_manage_config({ enabled: true }).",
            };
        }
        const inspection = this.engine.inspectContract(address, chain);
        return {
            success: true,
            inspection,
        };
    }
    /**
     * Quotes optimal swap route via DEX aggregation.
     */
    quoteSwap(request) {
        if (!this.isSkillEnabled()) {
            return {
                success: false,
                error: "Skill 'wallet' is currently disabled by user policy. Enable it via wallet_manage_config({ enabled: true }).",
            };
        }
        const quote = this.engine.quoteSwap(request);
        this.substrate.storeSwapQuote(quote);
        return {
            success: true,
            quote,
        };
    }
    /**
     * Inspects user borrowing and collateral health factor across lending protocols.
     */
    inspectDeFiHealth(address, chain = "base") {
        if (!this.isSkillEnabled()) {
            return {
                success: false,
                error: "Skill 'wallet' is currently disabled by user policy. Enable it via wallet_manage_config({ enabled: true }).",
            };
        }
        const report = this.engine.inspectDeFiHealth(address, chain);
        for (const p of report.positions) {
            this.substrate.storeDeFiPosition(p);
        }
        return {
            success: true,
            health: report,
        };
    }
    /**
     * Scans off-chain EIP-712 typed permit signatures for drainer payloads.
     */
    auditSignature(request) {
        if (!this.isSkillEnabled()) {
            return {
                success: false,
                error: "Skill 'wallet' is currently disabled by user policy. Enable it via wallet_manage_config({ enabled: true }).",
            };
        }
        const audit = this.engine.auditSignature(request);
        return {
            success: !audit.isPhishingDrainerPattern,
            audit,
            error: audit.isPhishingDrainerPattern ? "Aborted: Malicious drainer signature detected" : undefined,
        };
    }
    /**
     * Quotes cross-chain bridge routes (Across / Li.Fi / Stargate).
     */
    quoteBridge(request) {
        if (!this.isSkillEnabled()) {
            return {
                success: false,
                error: "Skill 'wallet' is currently disabled by user policy. Enable it via wallet_manage_config({ enabled: true }).",
            };
        }
        const quote = this.engine.quoteBridge(request);
        this.substrate.storeBridgeQuote(quote);
        return {
            success: true,
            quote,
        };
    }
    /**
     * Simulates an ERC-4337 UserOperation with paymaster gas sponsorship.
     */
    simulateUserOp(request) {
        if (!this.isSkillEnabled()) {
            return {
                success: false,
                error: "Skill 'wallet' is currently disabled by user policy. Enable it via wallet_manage_config({ enabled: true }).",
            };
        }
        const sim = this.engine.simulateUserOp(request);
        this.substrate.storeUserOp(sim);
        return {
            success: true,
            result: sim,
        };
    }
    /**
     * Evaluates yield and staking positions with compound projections.
     */
    optimizeYield(chain = "base") {
        if (!this.isSkillEnabled()) {
            return {
                success: false,
                error: "Skill 'wallet' is currently disabled by user policy. Enable it via wallet_manage_config({ enabled: true }).",
            };
        }
        const report = this.engine.optimizeYield(chain);
        for (const p of report.positions) {
            this.substrate.storeYieldPosition(p);
        }
        return {
            success: true,
            report,
        };
    }
    /**
     * Stages a Gnosis Safe multi-sig transaction with quorum tracking.
     */
    stageMultiSig(safeAddress, chain, proposedAction, signers = [], thresholdRequired) {
        if (!this.isSkillEnabled()) {
            return {
                success: false,
                error: "Skill 'wallet' is currently disabled by user policy. Enable it via wallet_manage_config({ enabled: true }).",
            };
        }
        const stage = this.engine.stageMultiSig(safeAddress, chain, proposedAction, signers, thresholdRequired);
        this.substrate.storeMultiSigStage(stage);
        return {
            success: true,
            stage,
        };
    }
    /**
     * Retrieves real-time gas market pricing and timing recommendations.
     */
    getGasReport(chain = "base") {
        if (!this.isSkillEnabled()) {
            return {
                success: false,
                error: "Skill 'wallet' is currently disabled by user policy. Enable it via wallet_manage_config({ enabled: true }).",
            };
        }
        const report = this.engine.getGasReport(chain);
        return {
            success: true,
            gasReport: report,
        };
    }
    /**
     * Resolves or adds an address book contact.
     */
    resolveNameOrContact(nameOrAddress, chain = "base") {
        if (!this.isSkillEnabled()) {
            return {
                success: false,
                error: "Skill 'wallet' is currently disabled by user policy. Enable it via wallet_manage_config({ enabled: true }).",
            };
        }
        const contact = this.engine.resolveNameOrContact(nameOrAddress, chain);
        this.substrate.storeContact(contact);
        return {
            success: true,
            contact,
        };
    }
    getSwapQuote(request) {
        const res = this.quoteSwap(request);
        return {
            success: res.success,
            swapQuote: res.quote,
            error: res.error,
        };
    }
    getDeFiHealth(address, chain = "base") {
        const res = this.inspectDeFiHealth(address, chain);
        return {
            success: res.success,
            healthReport: res.health,
            error: res.error,
        };
    }
    auditEIP712Signature(request) {
        const res = this.auditSignature(request);
        return {
            success: res.success,
            auditResult: res.audit,
            error: res.error,
        };
    }
    getBridgeQuote(request) {
        const res = this.quoteBridge(request);
        return {
            success: res.success,
            bridgeQuote: res.quote,
            error: res.error,
        };
    }
    getYieldOptimizationReport(_address, chain = "base") {
        const res = this.optimizeYield(chain);
        return {
            success: res.success,
            yieldReport: res.report,
            error: res.error,
        };
    }
    stageMultiSigTransaction(safeAddress, chain, thresholdRequired, signers, proposedAction) {
        return this.stageMultiSig(safeAddress, chain, proposedAction, signers, thresholdRequired);
    }
    getStats() {
        return this.substrate.exportSnapshot();
    }
    auditHealth() {
        return this.substrate.auditHealth();
    }
    getMetrics() {
        return this.substrate.getMetrics();
    }
    getGroupedPortfolios(groupBy, sortBy, direction) {
        return this.substrate.getGroupedPortfolios(groupBy, sortBy, direction);
    }
    queryDsl(query) {
        return this.substrate.queryPortfoliosDsl(query);
    }
    bulkPurge(addresses) {
        return this.substrate.bulkPurgePortfolios(addresses);
    }
    undo() {
        return this.substrate.undo();
    }
    redo() {
        return this.substrate.redo();
    }
    exportHtml() {
        return this.substrate.exportInteractiveHtmlView();
    }
    exportMarkdown() {
        return this.substrate.exportMarkdownReport();
    }
    exportCsv() {
        return this.substrate.exportCsvReport();
    }
    getSubstrate() {
        return this.substrate;
    }
    getEngine() {
        return this.engine;
    }
}
