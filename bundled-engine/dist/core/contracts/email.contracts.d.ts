/**
 * email.contracts.ts
 *
 * Core data contracts for the Deterministic Native Email Subsystem (Phase 93 / ADR-123).
 * Ingested from ancestral Hermes Agent triage & email tools and elevated with Superhuman-grade
 * multi-dimensional triage, thread condensation & action extraction, outbound DLP leak scanning,
 * VIP inbox rule management, one-click smart replies, meeting calendar intent detection,
 * Hey.com-grade sender screener & SPF/DKIM authentication, and team collision locks.
 */
export type EmailDisposition = "urgent_reply" | "reply" | "action_without_reply" | "waiting" | "reference" | "noise";
export type EmailTonePersona = "executive_concise" | "friendly_collaborative" | "technical_precise" | "diplomatic_urgent";
export interface EmailSkillConfig {
    readonly enabled: boolean;
    readonly allowedAccounts: readonly string[];
    readonly allowedSenders?: readonly string[];
    readonly allowedRecipients?: readonly string[];
    readonly draftOnlyMode: boolean;
    readonly quarantineSuspiciousPayloads: boolean;
    readonly enableOutboundDlpScanner: boolean;
    readonly enableMeetingIntentDetector: boolean;
    readonly enableHeyScreener: boolean;
    readonly defaultTone: EmailTonePersona;
    readonly autoTriageBatchSize: number;
}
export interface EmailAddress {
    readonly name?: string;
    readonly email: string;
}
export interface EmailThreatAlert {
    readonly category: "prompt_injection" | "phishing_link" | "trojan_instruction" | "suspicious_sender" | "tracking_pixel";
    readonly severity: "LOW" | "MEDIUM" | "CRITICAL";
    readonly snippet: string;
    readonly neutralizedAction: string;
}
export interface EmailMessage {
    readonly id: string;
    readonly threadId: string;
    readonly account: string;
    readonly from: EmailAddress;
    readonly to: readonly EmailAddress[];
    readonly cc?: readonly EmailAddress[];
    readonly subject: string;
    readonly date: number;
    readonly bodyText: string;
    readonly sanitizedBodyText: string;
    readonly snippet: string;
    readonly disposition: EmailDisposition;
    readonly dispositionReason: string;
    readonly unread: boolean;
    readonly labels: readonly string[];
    readonly threats: readonly EmailThreatAlert[];
    readonly hasAttachments: boolean;
    readonly attachmentNames?: readonly string[];
}
export interface EmailDraft {
    readonly draftId: string;
    readonly threadId: string;
    readonly account: string;
    readonly to: readonly EmailAddress[];
    readonly subject: string;
    readonly bodyMarkdown: string;
    readonly tone: EmailTonePersona;
    readonly rationale: string;
    readonly status: "staged_in_outbox" | "approved" | "dispatched" | "discarded";
    readonly dlpScanPassed: boolean;
    readonly createdAt: number;
    readonly approvedAt?: number;
    readonly formattedCard: string;
}
export interface EmailTriageReport {
    readonly totalProcessed: number;
    readonly urgentCount: number;
    readonly replyNeededCount: number;
    readonly actionNeededCount: number;
    readonly waitingCount: number;
    readonly referenceCount: number;
    readonly noiseCount: number;
    readonly threatsNeutralizedCount: number;
    readonly threads: readonly EmailMessage[];
    readonly summaryCard: string;
    readonly timestamp: number;
}
export interface EmailThreatAnalysis {
    readonly messageId: string;
    readonly isClean: boolean;
    readonly riskScore: number;
    readonly threatsFound: readonly EmailThreatAlert[];
    readonly sanitizedSubject: string;
    readonly sanitizedBody: string;
    readonly inspectionCard: string;
}
export interface ThreadActionItem {
    readonly assignee: string;
    readonly task: string;
    readonly deadline?: string;
    readonly isCompleted: boolean;
}
export interface ThreadSummaryAnalysis {
    readonly threadId: string;
    readonly subject: string;
    readonly messageCount: number;
    readonly participants: readonly string[];
    readonly executiveSummary: string;
    readonly keyDecisionsMade: readonly string[];
    readonly openActionItems: readonly ThreadActionItem[];
    readonly sentiment: "positive" | "neutral" | "urgent_blocker" | "conflicted";
    readonly formattedSummaryCard: string;
}
export interface DataLossPreventionFinding {
    readonly leakType: "api_key" | "private_key" | "credit_card" | "social_security" | "password_credential" | "internal_token";
    readonly severity: "CRITICAL" | "HIGH" | "MEDIUM";
    readonly maskedSnippet: string;
    readonly recommendation: string;
}
export interface OutboundDlpReport {
    readonly isSafeToDispatch: boolean;
    readonly findings: readonly DataLossPreventionFinding[];
    readonly inspectedLength: number;
    readonly formattedReportCard: string;
}
export interface VipContactRule {
    readonly emailOrDomain: string;
    readonly contactName: string;
    readonly priorityBoost: number;
    readonly targetQueue: "VIP_DIRECT" | "INVESTOR" | "EXECUTIVE" | "URGENT_SUPPORT";
    readonly customSlaMinutes: number;
}
export interface FollowUpReminder {
    readonly reminderId: string;
    readonly threadId: string;
    readonly recipientEmail: string;
    readonly subject: string;
    readonly remindAtTimestamp: number;
    readonly note: string;
    readonly isTriggered: boolean;
}
export interface QuickReplyOption {
    readonly optionId: string;
    readonly label: string;
    readonly generatedSnippet: string;
    readonly tone: EmailTonePersona;
}
export interface SmartReplySuggestions {
    readonly threadId: string;
    readonly suggestedOptions: readonly QuickReplyOption[];
    readonly detectedIntent: "approval_request" | "information_inquiry" | "scheduling" | "feedback" | "fyi";
    readonly formattedSuggestionsCard: string;
}
export interface MeetingScheduleIntent {
    readonly threadId: string;
    readonly isMeetingRequested: boolean;
    readonly requestedDurationMinutes?: number;
    readonly proposedTimeWindows: readonly string[];
    readonly timezone?: string;
    readonly suggestedConfirmationDraft: string;
    readonly formattedCalendarCard: string;
}
export interface SenderAuthSecurityStatus {
    readonly senderEmail: string;
    readonly isFirstTimeSender: boolean;
    readonly dkimPassed: boolean;
    readonly spfPassed: boolean;
    readonly dmarcPassed: boolean;
    readonly screenerStatus: "INBOX" | "SCREENER_QUARANTINE" | "BLOCKED_SPAM";
    readonly senderReputationScore: number;
    readonly formattedScreenerCard: string;
}
export interface ThreadCollisionLock {
    readonly threadId: string;
    readonly lockedByAgentId: string;
    readonly lockAcquiredAt: number;
    readonly lockExpiresAt: number;
    readonly activeEditorName?: string;
    readonly isLocked: boolean;
}
export interface EmailSubstrateSnapshot {
    readonly messages: readonly EmailMessage[];
    readonly drafts: readonly EmailDraft[];
    readonly quarantinedThreats: readonly EmailThreatAlert[];
    readonly vipRules: readonly VipContactRule[];
    readonly reminders: readonly FollowUpReminder[];
    readonly collisionLocks: readonly ThreadCollisionLock[];
    readonly totalMessages: number;
    readonly totalDrafts: number;
    readonly totalQuarantinedThreats: number;
    readonly totalVipRules: number;
    readonly totalReminders: number;
    readonly config: EmailSkillConfig;
    readonly timestamp: number;
}
export type EmailHealthStatus = "zero_inbox" | "healthy" | "backlogged" | "urgent_breach";
export interface EmailHealthAuditReport {
    readonly totalMessages: number;
    readonly unreadCount: number;
    readonly urgentCount: number;
    readonly pendingDraftsCount: number;
    readonly quarantinedThreatsCount: number;
    readonly healthStatus: EmailHealthStatus;
    readonly slaBreachedCount: number;
    readonly recommendations: readonly string[];
}
export interface EmailMetricsReport {
    readonly totalMessages: number;
    readonly unreadCount: number;
    readonly dispositionCounts: Record<EmailDisposition, number>;
    readonly stagedDraftsCount: number;
    readonly approvedDraftsCount: number;
    readonly dlpViolationsBlockedCount: number;
    readonly vipContactsCount: number;
    readonly activeRemindersCount: number;
    readonly avgTriageLatencyMs: number;
    readonly p50DispatchLatencyMs: number;
    readonly p95DispatchLatencyMs: number;
}
export type EmailGroupBy = "disposition" | "account" | "priority" | "urgency" | "thread";
export type EmailSortBy = "date" | "priority" | "urgency" | "sender";
export type EmailSortDirection = "asc" | "desc";
export interface EmailGroupedLane {
    readonly key: string;
    readonly title: string;
    readonly count: number;
    readonly messages: readonly EmailMessage[];
}
export type EmailNotificationTrigger = "urgent_received" | "draft_staged" | "draft_approved" | "threat_neutralized" | "dlp_violation" | "reminder_due" | "custom";
export type EmailNotificationUrgency = "low" | "normal" | "critical";
export interface EmailNotificationEvent {
    readonly trigger: EmailNotificationTrigger;
    readonly emailId?: string;
    readonly threadId?: string;
    readonly draftId?: string;
    readonly subject: string;
    readonly snippet: string;
    readonly urgency: EmailNotificationUrgency;
    readonly timestampMs: number;
}
export interface EmailNotificationPreferences {
    readonly enableDesktop: boolean;
    readonly enableTerminalBell: boolean;
    readonly enableTerminalOsc: boolean;
    readonly minUrgency: EmailNotificationUrgency;
    readonly quietHoursStartHour?: number;
    readonly quietHoursEndHour?: number;
    readonly perThreadCooldownMs: number;
}
export interface EmailNotificationRecord {
    readonly id: string;
    readonly event: EmailNotificationEvent;
    readonly deliveredDesktop: boolean;
    readonly deliveredTerminal: boolean;
    readonly timestampMs: number;
    readonly isRead: boolean;
}
export interface EmailMutationUndoRecord {
    readonly mutationType: "triage" | "stage_draft" | "approve_draft" | "discard_draft" | "set_disposition" | "bulk";
    readonly previousSnapshot: EmailSubstrateSnapshot;
    readonly nextSnapshot: EmailSubstrateSnapshot;
    readonly timestampMs: number;
}
export interface EmailDslQueryFilter {
    readonly rawQuery: string;
    readonly disposition?: EmailDisposition;
    readonly account?: string;
    readonly from?: string;
    readonly unread?: boolean;
    readonly hasThreats?: boolean;
    readonly textTerms?: readonly string[];
}
export interface EmailBulkMutationResult {
    readonly matchedCount: number;
    readonly modifiedCount: number;
    readonly updatedEmailIds: readonly string[];
}
export interface EmailMessageRow {
    readonly id: string;
    readonly threadId: string;
    readonly account: string;
    readonly fromEmail: string;
    readonly fromName: string;
    readonly subject: string;
    readonly date: number;
    readonly disposition: string;
    readonly unread: boolean;
    readonly [key: string]: unknown;
}
export interface EmailDraftRow {
    readonly id: string;
    readonly draftId: string;
    readonly threadId: string;
    readonly account: string;
    readonly subject: string;
    readonly status: string;
    readonly dlpScanPassed: boolean;
    readonly createdAt: number;
    readonly [key: string]: unknown;
}
export interface EmailTriageRow {
    readonly id: string;
    readonly totalProcessed: number;
    readonly urgentCount: number;
    readonly timestamp: number;
    readonly [key: string]: unknown;
}
export interface EmailNotificationRow {
    readonly id: string;
    readonly trigger: string;
    readonly subject: string;
    readonly urgency: string;
    readonly timestampMs: number;
    readonly isRead: boolean;
    readonly [key: string]: unknown;
}
export interface EmailReminderRow {
    readonly id: string;
    readonly reminderId: string;
    readonly threadId: string;
    readonly recipientEmail: string;
    readonly remindAtTimestamp: number;
    readonly isTriggered: boolean;
    readonly [key: string]: unknown;
}
export interface IBroccoliEmailSubstrate {
    initialize(initialMessages?: readonly EmailMessage[]): void;
    getMessages(): readonly EmailMessage[];
    getMessage(id: string): EmailMessage | undefined;
    saveMessage(message: EmailMessage): void;
    getDrafts(): readonly EmailDraft[];
    getDraft(draftId: string): EmailDraft | undefined;
    saveDraft(draft: EmailDraft): void;
    approveDraft(draftId: string): boolean;
    discardDraft(draftId: string): boolean;
    auditEmailHealth(): EmailHealthAuditReport;
    getEmailMetrics(): EmailMetricsReport;
    getGroupedEmails(groupBy?: EmailGroupBy, sortBy?: EmailSortBy, direction?: EmailSortDirection): readonly EmailGroupedLane[];
    queryEmailsDsl(query: EmailDslQueryFilter | string): readonly EmailMessage[];
    bulkTriage(emailIds: readonly string[], disposition: EmailDisposition): EmailBulkMutationResult;
    undo(): boolean;
    redo(): boolean;
    exportInteractiveHtmlView(): string;
    exportMarkdownReport(): string;
    exportCsvReport(): string;
}
