/**
 * wallet-supervisor.ts
 *
 * Master Wallet Skill Supervisor coordinating opt-in enablement, multi-chain address checks,
 * transaction dry-run simulations, dangerous allowance audits, swap quotes, DeFi health factor scoring,
 * EIP-712 permit inspection, Across/LiFi bridging, ERC-4337 UserOp simulation, yield staking optimization,
 * Gnosis Safe multi-sig staging, gas advice, and address book directories (Phase 93 / ADR-123).
 */
import type { AccountAbstractionSimulationResult, AddressBookContact, BridgeQuoteRequest, BridgeQuoteResult, ContractInspectionResult, DeFiHealthReport, EIP712SignatureAuditRequest, EIP712SignatureAuditResult, GasMarketReport, MultiSigTransactionStage, SupportedChain, SwapQuoteRequest, SwapQuoteResult, TokenAllowanceRecord, TransactionSimulationRequest, TransactionSimulationResult, UserOperationRequest, WalletBulkMutationResult, WalletDslQueryFilter, WalletGroupBy, WalletGroupedLane, WalletHealthAuditReport, WalletMetricsReport, WalletPortfolio, WalletSkillConfig, WalletSortBy, WalletSortDirection, WalletSubstrateSnapshot, YieldOptimizationReport } from "../../../core/contracts/wallet.contracts.js";
import { BroccoliWalletSubstrate } from "../../../sessions/extensions/wallet/broccoli-wallet-substrate.js";
import { DeterministicWalletEngine } from "../../../tooling/extensions/wallet/deterministic-wallet-engine.js";
export declare class WalletSupervisor {
    private substrate;
    private engine;
    constructor(substrate: BroccoliWalletSubstrate, engine: DeterministicWalletEngine);
    isSkillEnabled(): boolean;
    getConfig(): WalletSkillConfig;
    updateConfig(updates: Partial<WalletSkillConfig>): WalletSkillConfig;
    /**
     * Retrieves the wallet portfolio across requested chain.
     */
    getPortfolio(address: string, chain?: SupportedChain): {
        success: boolean;
        portfolio?: WalletPortfolio;
        error?: string;
    };
    /**
     * Audits token allowances for high-risk infinite spenders.
     */
    auditAllowances(address: string, chain?: SupportedChain): {
        success: boolean;
        allowances?: readonly TokenAllowanceRecord[];
        error?: string;
    };
    /**
     * Simulates a transaction dry-run before execution, verifying safety and calculating asset deltas.
     */
    simulateTransaction(request: TransactionSimulationRequest): {
        success: boolean;
        simulation?: TransactionSimulationResult;
        error?: string;
    };
    /**
     * Inspects smart contract bytecode and security signals.
     */
    inspectContract(address: string, chain?: SupportedChain): {
        success: boolean;
        inspection?: ContractInspectionResult;
        error?: string;
    };
    /**
     * Quotes optimal swap route via DEX aggregation.
     */
    quoteSwap(request: SwapQuoteRequest): {
        success: boolean;
        quote?: SwapQuoteResult;
        error?: string;
    };
    /**
     * Inspects user borrowing and collateral health factor across lending protocols.
     */
    inspectDeFiHealth(address: string, chain?: SupportedChain): {
        success: boolean;
        health?: DeFiHealthReport;
        error?: string;
    };
    /**
     * Scans off-chain EIP-712 typed permit signatures for drainer payloads.
     */
    auditSignature(request: EIP712SignatureAuditRequest): {
        success: boolean;
        audit?: EIP712SignatureAuditResult;
        error?: string;
    };
    /**
     * Quotes cross-chain bridge routes (Across / Li.Fi / Stargate).
     */
    quoteBridge(request: BridgeQuoteRequest): {
        success: boolean;
        quote?: BridgeQuoteResult;
        error?: string;
    };
    /**
     * Simulates an ERC-4337 UserOperation with paymaster gas sponsorship.
     */
    simulateUserOp(request: UserOperationRequest): {
        success: boolean;
        result?: AccountAbstractionSimulationResult;
        error?: string;
    };
    /**
     * Evaluates yield and staking positions with compound projections.
     */
    optimizeYield(chain?: SupportedChain): {
        success: boolean;
        report?: YieldOptimizationReport;
        error?: string;
    };
    /**
     * Stages a Gnosis Safe multi-sig transaction with quorum tracking.
     */
    stageMultiSig(safeAddress: string, chain: SupportedChain, proposedAction: string, signers?: readonly string[], thresholdRequired?: number): {
        success: boolean;
        stage?: MultiSigTransactionStage;
        error?: string;
    };
    /**
     * Retrieves real-time gas market pricing and timing recommendations.
     */
    getGasReport(chain?: SupportedChain): {
        success: boolean;
        gasReport?: GasMarketReport;
        error?: string;
    };
    /**
     * Resolves or adds an address book contact.
     */
    resolveNameOrContact(nameOrAddress: string, chain?: SupportedChain): {
        success: boolean;
        contact?: AddressBookContact;
        error?: string;
    };
    getSwapQuote(request: SwapQuoteRequest): {
        success: boolean;
        swapQuote?: SwapQuoteResult;
        error?: string;
    };
    getDeFiHealth(address: string, chain?: SupportedChain): {
        success: boolean;
        healthReport?: DeFiHealthReport;
        error?: string;
    };
    auditEIP712Signature(request: EIP712SignatureAuditRequest): {
        success: boolean;
        auditResult?: EIP712SignatureAuditResult;
        error?: string;
    };
    getBridgeQuote(request: BridgeQuoteRequest): {
        success: boolean;
        bridgeQuote?: BridgeQuoteResult;
        error?: string;
    };
    getYieldOptimizationReport(_address: string, chain?: SupportedChain): {
        success: boolean;
        yieldReport?: YieldOptimizationReport;
        error?: string;
    };
    stageMultiSigTransaction(safeAddress: string, chain: SupportedChain, thresholdRequired: number, signers: readonly string[], proposedAction: string): {
        success: boolean;
        stage?: MultiSigTransactionStage;
        error?: string;
    };
    getStats(): WalletSubstrateSnapshot;
    auditHealth(): WalletHealthAuditReport;
    getMetrics(): WalletMetricsReport;
    getGroupedPortfolios(groupBy?: WalletGroupBy, sortBy?: WalletSortBy, direction?: WalletSortDirection): readonly WalletGroupedLane[];
    queryDsl(query: WalletDslQueryFilter | string): readonly WalletPortfolio[];
    bulkPurge(addresses: readonly string[]): WalletBulkMutationResult;
    undo(): boolean;
    redo(): boolean;
    exportHtml(): string;
    exportMarkdown(): string;
    exportCsv(): string;
    getSubstrate(): BroccoliWalletSubstrate;
    getEngine(): DeterministicWalletEngine;
}
