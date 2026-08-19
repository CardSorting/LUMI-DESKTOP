/**
 * billing-usage-supervisor.ts
 *
 * Master supervisor coordinating dollar-denominated billing state, top-up rollover,
 * debit prioritization, status classification, and dual-bar rendering (Phase 132 / ADR-108 / Target #65).
 */
export class BillingUsageSupervisor {
    substrate;
    engine;
    constructor(substrate, engine) {
        this.substrate = substrate;
        this.engine = engine;
    }
    configure(config) {
        this.substrate.setConfig(config);
    }
    getConfig() {
        return this.substrate.getConfig();
    }
    updateAccountInfo(info) {
        this.substrate.setAccountInfo(info);
    }
    getAccountInfo() {
        return this.substrate.getAccountInfo();
    }
    getUsageModel() {
        return this.substrate.getUsageDescriptor();
    }
    debitUsage(amountUsd, reason) {
        const transaction = this.substrate.debitUsage(amountUsd, reason);
        const model = this.getUsageModel();
        return { transaction, model };
    }
    addTopup(amountUsd, reason) {
        const transaction = this.substrate.addTopup(amountUsd, reason);
        const model = this.getUsageModel();
        return { transaction, model };
    }
    getTransactions() {
        return this.substrate.getTransactions();
    }
    getMetrics() {
        return this.substrate.getMetrics();
    }
    /**
     * Generates a compact human-readable ASCII summary for CLI / TUI surfaces.
     */
    formatStatusSummary() {
        const model = this.getUsageModel();
        const config = this.substrate.getConfig();
        const symbol = config.currencySymbol;
        const lines = [];
        lines.push(`Account Status: ${model.status.toUpperCase()}`);
        lines.push(`Total Spendable: ${this.engine.formatUsd(model.totalSpendableUsd, symbol)}`);
        if (model.planBar) {
            const barStr = this.engine.renderAsciiBar(model.planBar.fillFraction, 16);
            lines.push(`Plan Allowance:  ${this.engine.formatUsd(model.planRemainingUsd, symbol)} / ${this.engine.formatUsd(model.planAllowanceUsd, symbol)} [${barStr}] (${model.planBar.pctUsed}% used)`);
            if (model.renewalFormatted) {
                lines.push(`Renews:          ${model.renewalFormatted}`);
            }
        }
        if (model.topupBar) {
            const barStr = this.engine.renderAsciiBar(model.topupBar.fillFraction, 16);
            lines.push(`Top-Up Balance:  ${this.engine.formatUsd(model.topupRemainingUsd, symbol)} [${barStr}] (Rolls over)`);
        }
        if (model.isLowBalance) {
            lines.push(`[ALERT] Balance is below ${this.engine.formatUsd(config.lowBalanceThresholdUsd, symbol)} threshold!`);
        }
        return lines.join("\n");
    }
    auditHealth(accountId) {
        return this.substrate.auditHealth(accountId);
    }
    getGroupedTransactions(groupBy, sortBy, direction) {
        return this.substrate.getGroupedTransactions(groupBy, sortBy, direction);
    }
    queryDsl(query) {
        return this.substrate.queryTransactionsDsl(query);
    }
    bulkPurge(txIds) {
        return this.substrate.bulkPurgeTransactions(txIds);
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
}
