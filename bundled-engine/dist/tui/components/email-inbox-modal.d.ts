import { BroccoliEmailSubstrate } from "../../sessions/extensions/email/broccoli-email-substrate.js";
export type EmailInboxViewMode = "inbox" | "urgent" | "drafts" | "threads" | "health" | "metrics";
/**
 * EmailInboxModal.
 * Interactive Terminal TUI Modal Component for Superhuman-Grade Native Email (ADR-123).
 *
 * Features:
 * - Executive KPI Ribbon
 * - Filter Presets (1: All, 2: Urgent Only, 3: Unread Only, 4: VIP Contacts)
 * - 6 View Modes (Inbox, Urgent, Drafts, Threads, Health, Metrics)
 * - Actions: View Message, Stage Smart Reply, Approve Draft, Discard Draft, Dispatch Test Alert
 */
export declare class EmailInboxModal {
    private readonly substrate;
    private readonly onClose;
    private selectedIndex;
    private filterMode;
    private viewMode;
    private showHelp;
    constructor(substrate: BroccoliEmailSubstrate, onClose: () => void);
    render(maxWidth?: number): readonly string[];
    private renderInboxView;
    private renderDraftsView;
    private renderThreadsView;
    private renderHealthView;
    private renderMetricsView;
    handleInput(key: string): void;
    private getFilteredMessages;
    private formatLine;
}
