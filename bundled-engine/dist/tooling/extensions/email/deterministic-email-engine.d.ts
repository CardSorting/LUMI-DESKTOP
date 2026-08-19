/**
 * deterministic-email-engine.ts
 *
 * Deterministic execution engine for Native Email operations (Phase 93 / ADR-123).
 * Implements Superhuman-grade multi-dimensional inbox triage, prompt-injection firewalling,
 * multi-message thread condensation with action item extraction, outbound Data Loss Prevention (DLP),
 * VIP contact rule matching, 1-click smart reply generation, calendar meeting intent extraction,
 * Hey.com-grade sender authentication screener, and thread collision management.
 */
import type { EmailDisposition, EmailDraft, EmailMessage, EmailThreatAnalysis, EmailTonePersona, EmailTriageReport, MeetingScheduleIntent, OutboundDlpReport, SenderAuthSecurityStatus, SmartReplySuggestions, ThreadSummaryAnalysis, VipContactRule } from "../../../core/contracts/email.contracts.js";
export declare class DeterministicEmailEngine {
    /** Known prompt-override patterns and injection vectors */
    private readonly injectionPatterns;
    /** Outbound Data Loss Prevention (DLP) patterns */
    private readonly dlpRules;
    /**
     * Scans an email message against prompt-injection and phishing vectors, returning sanitized clean text.
     */
    inspectAndSanitizeMessage(subject: string, body: string, messageId?: string): EmailThreatAnalysis;
    /**
     * Scans outbound text against Data Loss Prevention (DLP) rules.
     */
    scanOutboundDlp(text: string): OutboundDlpReport;
    /**
     * Classifies an email thread into structured Superhuman triage dispositions.
     */
    classifyDisposition(subject: string, body: string, isFromAutomatedService?: boolean, vipRule?: VipContactRule): {
        disposition: EmailDisposition;
        reason: string;
    };
    /**
     * Executes a complete Superhuman-style inbox triage pass across messages.
     */
    triageInbox(rawMessages: readonly Partial<EmailMessage>[], vipRulesMap?: ReadonlyMap<string, VipContactRule>): EmailTriageReport;
    /**
     * Condenses a multi-message thread into an executive briefing and extracts open action items.
     */
    summarizeThread(threadId: string, messages: readonly EmailMessage[]): ThreadSummaryAnalysis;
    /**
     * Stages a safe reply draft in the local outbox with tone styling and outbound DLP verification.
     */
    stageDraft(threadId: string, account: string, to: readonly {
        name?: string;
        email: string;
    }[], subject: string, bodyMarkdown: string, tone?: EmailTonePersona, rationale?: string): EmailDraft;
    /**
     * Generates 3 instant contextual 1-click smart reply suggestions.
     */
    generateSmartReplies(threadId: string, subject: string, bodyText: string): SmartReplySuggestions;
    /**
     * Detects calendar meeting scheduling intent and extracts proposed time windows.
     */
    detectMeetingIntent(threadId: string, bodyText: string): MeetingScheduleIntent;
    /**
     * Evaluates sender SPF/DKIM authentication and First-Time Screener status.
     */
    evaluateSenderAuth(senderEmail: string): SenderAuthSecurityStatus;
}
