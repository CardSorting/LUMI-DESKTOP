/**
 * deterministic-wallet-engine.ts
 *
 * Deterministic execution engine for Native Wallet operations (Phase 93 / ADR-123).
 * Implements EIP-55 mixed-case checksumming, Solana Base58 validation, Revoke.cash-grade
 * dangerous allowance auditing, Blowfish-grade pre-execution dry-run simulations,
 * 1inch/Jupiter-style DEX swap aggregation, DeFi health factor scoring, EIP-712 permit inspection,
 * Across/LiFi cross-chain bridging, ERC-4337 Account Abstraction paymaster simulation,
 * automated yield staking, and Gnosis Safe multi-sig staging.
 */
import type { AccountAbstractionSimulationResult, AddressBookContact, BridgeQuoteRequest, BridgeQuoteResult, ContractInspectionResult, DeFiHealthReport, EIP712SignatureAuditRequest, EIP712SignatureAuditResult, GasMarketReport, MultiSigTransactionStage, SupportedChain, SwapQuoteRequest, SwapQuoteResult, TokenAllowanceRecord, TransactionSimulationRequest, TransactionSimulationResult, UserOperationRequest, WalletPortfolio, YieldOptimizationReport } from "../../../core/contracts/wallet.contracts.js";
export declare class DeterministicWalletEngine {
    /** Known native asset symbols per chain */
    private readonly nativeSymbols;
    /** Known high-reputation protocol and contract addresses */
    private readonly verifiedContracts;
    /** Known drainer & high-risk malicious spender addresses */
    private readonly maliciousSpenders;
    /**
     * Validates and computes EIP-55 mixed-case checksum for EVM addresses,
     * or validates Base58 format for Solana addresses.
     */
    validateAndNormalizeAddress(rawAddress: string, chain?: SupportedChain): {
        valid: boolean;
        normalizedAddress: string;
        error?: string;
    };
    /**
     * Deterministically constructs mock multi-token portfolio balance data with live USD pricing.
     */
    fetchPortfolio(address: string, chain?: SupportedChain): WalletPortfolio;
    /**
     * Audits token allowances for high-risk infinite approvals and unverified spenders.
     */
    auditAllowances(walletAddress: string, chain?: SupportedChain): readonly TokenAllowanceRecord[];
    /**
     * Simulates a transaction dry-run before execution, calculating exact asset deltas, gas fees, and risks.
     */
    simulateTransaction(request: TransactionSimulationRequest): TransactionSimulationResult;
    /**
     * Inspects smart contract bytecode, checking proxy implementation, ERC standards, and risk signals.
     */
    inspectContract(address: string, chain?: SupportedChain): ContractInspectionResult;
    /**
     * Computes optimal DEX aggregation route, minimum received, price impact, and MEV protection.
     */
    quoteSwap(request: SwapQuoteRequest): SwapQuoteResult;
    /**
     * Inspects borrowing health factor across DeFi lending protocols.
     */
    inspectDeFiHealth(userAddress: string, chain?: SupportedChain): DeFiHealthReport;
    /**
     * Analyzes off-chain EIP-712 typed signatures (Permit, Permit2, Seaport) for hidden token drain vectors.
     */
    auditSignature(request: EIP712SignatureAuditRequest): EIP712SignatureAuditResult;
    /**
     * Retrieves real-time multi-tier gas pricing and recommends optimal transaction execution windows.
     */
    getGasReport(chain?: SupportedChain): GasMarketReport;
    /**
     * Resolves human names (vitalik.eth, toly.sol) or creates verified address book contacts.
     */
    resolveNameOrContact(nameOrAddress: string, chain?: SupportedChain): AddressBookContact;
    /**
     * Quotes optimal cross-chain bridge routes (Across v3, Li.Fi, Stargate) with estimated fees & transit latency.
     */
    quoteBridge(request: BridgeQuoteRequest): BridgeQuoteResult;
    /**
     * Simulates an ERC-4337 UserOperation with paymaster gas sponsorship.
     */
    simulateUserOp(request: UserOperationRequest): AccountAbstractionSimulationResult;
    /**
     * Evaluates liquid staking and lending yield positions with auto-compound projections.
     */
    optimizeYield(chain?: SupportedChain): YieldOptimizationReport;
    /**
     * Stages a multi-sig Safe transaction with quorum tracking.
     */
    stageMultiSig(safeAddress: string, chain: SupportedChain, proposedAction: string, signers?: readonly string[], thresholdRequired?: number): MultiSigTransactionStage;
}
