/**
 * broccoli-email-substrate.ts
 *
 * In-memory Broccolidb repository for email inbox threads, staged outbox drafts,
 * quarantined prompt-injection threats, VIP contact routing rules, follow-up reminders,
 * thread collision locks, and sender screener records (Phase 93 / ADR-123).
 */
import type { EmailBulkMutationResult, EmailDisposition, EmailDraft, EmailDslQueryFilter, EmailGroupBy, EmailGroupedLane, EmailHealthAuditReport, EmailMessage, EmailMetricsReport, EmailSkillConfig, EmailSortBy, EmailSortDirection, EmailSubstrateSnapshot, EmailThreatAlert, FollowUpReminder, IBroccoliEmailSubstrate, SenderAuthSecurityStatus, ThreadCollisionLock, VipContactRule } from "../../../core/contracts/email.contracts.js";
import type { IBroccoliDatabaseKernel } from "../../../core/contracts/broccolidb.contracts.js";
import { EmailDesktopNotificationDispatcher } from "../../../tooling/extensions/email/email-notification-dispatcher.js";
export declare class BroccoliEmailSubstrate implements IBroccoliEmailSubstrate {
    private messages;
    private drafts;
    private quarantinedThreats;
    private vipRules;
    private reminders;
    private collisionLocks;
    private screenerQuarantine;
    private config;
    private readonly undoStack;
    private readonly redoStack;
    private static readonly MAX_UNDO_STACK;
    private notificationDispatcher?;
    private readonly dbKernel?;
    private messagesTable?;
    private draftsTable?;
    private triageTable?;
    private notificationsTable?;
    private remindersTable?;
    constructor(initialConfig?: Partial<EmailSkillConfig>, dbKernel?: IBroccoliDatabaseKernel, notificationDispatcher?: EmailDesktopNotificationDispatcher);
    private initBroccoliDbTables;
    setNotificationDispatcher(dispatcher: EmailDesktopNotificationDispatcher): void;
    getNotificationDispatcher(): EmailDesktopNotificationDispatcher | undefined;
    initialize(initialMessages?: readonly EmailMessage[]): void;
    getConfig(): EmailSkillConfig;
    updateConfig(updates: Partial<EmailSkillConfig>): EmailSkillConfig;
    storeMessage(message: EmailMessage): void;
    saveMessage(message: EmailMessage): void;
    getMessage(id: string): EmailMessage | undefined;
    getMessages(): readonly EmailMessage[];
    listMessages(): readonly EmailMessage[];
    getThreadMessages(threadId: string): readonly EmailMessage[];
    storeDraft(draft: EmailDraft): void;
    saveDraft(draft: EmailDraft): void;
    getDraft(draftId: string): EmailDraft | undefined;
    getDrafts(): readonly EmailDraft[];
    listDrafts(): readonly EmailDraft[];
    updateDraftStatus(draftId: string, status: EmailDraft["status"]): boolean;
    approveDraft(draftId: string): boolean;
    discardDraft(draftId: string): boolean;
    recordThreat(threat: EmailThreatAlert): void;
    listThreats(): readonly EmailThreatAlert[];
    storeVipRule(rule: VipContactRule): void;
    getVipRule(emailOrDomain: string): VipContactRule | undefined;
    listVipRules(): readonly VipContactRule[];
    storeReminder(reminder: FollowUpReminder): void;
    getReminder(reminderId: string): FollowUpReminder | undefined;
    listReminders(): readonly FollowUpReminder[];
    acquireThreadLock(threadId: string, agentId: string, durationMs?: number): ThreadCollisionLock;
    releaseThreadLock(threadId: string): boolean;
    getThreadLock(threadId: string): ThreadCollisionLock | undefined;
    storeScreenerStatus(status: SenderAuthSecurityStatus): void;
    getScreenerStatus(senderEmail: string): SenderAuthSecurityStatus | undefined;
    auditEmailHealth(): EmailHealthAuditReport;
    getEmailMetrics(): EmailMetricsReport;
    getGroupedEmails(groupBy?: EmailGroupBy, sortBy?: EmailSortBy, direction?: EmailSortDirection): readonly EmailGroupedLane[];
    parseDslQuery(rawQuery: string): EmailDslQueryFilter;
    queryEmailsDsl(query: EmailDslQueryFilter | string): readonly EmailMessage[];
    bulkTriage(emailIds: readonly string[], disposition: EmailDisposition): EmailBulkMutationResult;
    private recordUndo;
    undo(): boolean;
    redo(): boolean;
    exportSnapshot(): EmailSubstrateSnapshot;
    importSnapshot(snapshot: EmailSubstrateSnapshot): void;
    clear(): void;
    exportMarkdownReport(): string;
    exportCsvReport(): string;
    exportInteractiveHtmlView(): string;
}
