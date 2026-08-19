/**
 * billing-usage.contracts.ts
 *
 * Core contracts, interfaces, and invariants for Dollar-Denominated Billing Usage,
 * Top-Up Balance Rollover & Low-Balance Alerting Subsystem (Phase 132 / ADR-108 / Target #65).
 */
export const DEFAULT_LOW_BALANCE_THRESHOLD_USD = 5.0;
export const DEFAULT_BILLING_USAGE_CONFIG = {
    lowBalanceThresholdUsd: DEFAULT_LOW_BALANCE_THRESHOLD_USD,
    currencySymbol: "$",
    alertOnLowBalance: true,
};
export const DEFAULT_BILLING_ACCOUNT_INFO = {
    accountId: "default-account",
    planAllowanceUsd: 0,
    planRemainingUsd: 0,
    topupRemainingUsd: 0,
    isPaidPlan: false,
};
