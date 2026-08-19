/**
 * broccoli-wallet-substrate.ts
 *
 * In-memory zero-GC Broccolidb repository for tracked wallet portfolios, token price caches,
 * allowance security audits, swap quotes, cross-chain bridge quotes, ERC-4337 UserOps,
 * DeFi health positions, yield staking ledgers, and multi-sig stages (Phase 91/93 / ADR-123 / ADR-043).
 */
import type { AccountAbstractionSimulationResult, AddressBookContact, BridgeQuoteResult, DeFiPosition, IBroccoliWalletSubstrate, MultiSigTransactionStage, SwapQuoteResult, TokenAllowanceRecord, TransactionSimulationResult, WalletBulkMutationResult, WalletDslQueryFilter, WalletGroupBy, WalletGroupedLane, WalletHealthAuditReport, WalletMetricsReport, WalletPortfolio, WalletSkillConfig, WalletSortBy, WalletSortDirection, WalletSubstrateSnapshot, YieldStakingPosition } from "../../../core/contracts/wallet.contracts.js";
import type { IBroccoliDatabaseKernel } from "../../../core/contracts/broccolidb.contracts.js";
export declare class BroccoliWalletSubstrate implements IBroccoliWalletSubstrate {
    private portfolios;
    private allowances;
    private simulations;
    private swapQuotes;
    private defiPositions;
    private contacts;
    private bridgeQuotes;
    private userOps;
    private yieldPositions;
    private multiSigStages;
    private auditLogs;
    private config;
    private readonly undoStack;
    private readonly redoStack;
    private static readonly MAX_UNDO_STACK;
    private readonly dbKernel?;
    private portfoliosTable?;
    private allowancesTable?;
    private simulationsTable?;
    private auditsTable?;
    constructor(initialConfig?: Partial<WalletSkillConfig>, dbKernel?: IBroccoliDatabaseKernel);
    private pushUndoRecord;
    undo(): boolean;
    redo(): boolean;
    getConfig(): WalletSkillConfig;
    updateConfig(updates: Partial<WalletSkillConfig>): WalletSkillConfig;
    storePortfolio(portfolio: WalletPortfolio): void;
    getPortfolio(address: string, chain: string): WalletPortfolio | undefined;
    listPortfolios(): readonly WalletPortfolio[];
    storeAllowance(record: TokenAllowanceRecord): void;
    getAllowances(walletAddress: string): readonly TokenAllowanceRecord[];
    storeSimulation(sim: TransactionSimulationResult): void;
    getSimulation(id: string): TransactionSimulationResult | undefined;
    listSimulations(limit?: number): readonly TransactionSimulationResult[];
    storeSwapQuote(quote: SwapQuoteResult): void;
    getSwapQuote(id: string): SwapQuoteResult | undefined;
    storeDeFiPosition(pos: DeFiPosition): void;
    listDeFiPositions(userAddress?: string): readonly DeFiPosition[];
    storeContact(contact: AddressBookContact): void;
    getContact(address: string, chain?: string): AddressBookContact | undefined;
    listContacts(): readonly AddressBookContact[];
    storeBridgeQuote(quote: BridgeQuoteResult): void;
    getBridgeQuote(id: string): BridgeQuoteResult | undefined;
    storeUserOp(userOp: AccountAbstractionSimulationResult): void;
    getUserOp(userOpHash: string): AccountAbstractionSimulationResult | undefined;
    storeYieldPosition(pos: YieldStakingPosition): void;
    listYieldPositions(): readonly YieldStakingPosition[];
    storeMultiSigStage(stage: MultiSigTransactionStage): void;
    getMultiSigStage(safeTxHash: string): MultiSigTransactionStage | undefined;
    listMultiSigStages(): readonly MultiSigTransactionStage[];
    auditHealth(): WalletHealthAuditReport;
    getMetrics(): WalletMetricsReport;
    getGroupedPortfolios(groupBy?: WalletGroupBy, sortBy?: WalletSortBy, direction?: WalletSortDirection): readonly WalletGroupedLane[];
    queryPortfoliosDsl(query: WalletDslQueryFilter | string): readonly WalletPortfolio[];
    private parseDslQuery;
    bulkPurgePortfolios(addresses: readonly string[]): WalletBulkMutationResult;
    exportInteractiveHtmlView(): string;
    exportMarkdownReport(): string;
    exportCsvReport(): string;
    exportSnapshot(): WalletSubstrateSnapshot;
    importSnapshot(snapshot: WalletSubstrateSnapshot): void;
    recordAudit(address: string, action: string, operator: string, details: string): void;
    clear(): void;
}
