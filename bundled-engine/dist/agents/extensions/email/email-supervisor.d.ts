/**
 * email-supervisor.ts
 *
 * Master Email Skill Supervisor coordinating opt-in enablement, Superhuman inbox triage,
 * multi-message thread condensation, outbound DLP leak scanning, VIP contact rules,
 * 1-click smart replies, meeting calendar intents, Hey.com sender authentication screeners,
 * thread collision protection, and safe outbox draft staging (Phase 93 / ADR-123).
 */
import type { EmailDraft, EmailMessage, EmailSkillConfig, EmailSubstrateSnapshot, EmailThreatAnalysis, EmailTonePersona, EmailTriageReport, MeetingScheduleIntent, OutboundDlpReport, SenderAuthSecurityStatus, SmartReplySuggestions, ThreadCollisionLock, ThreadSummaryAnalysis, VipContactRule } from "../../../core/contracts/email.contracts.js";
import { BroccoliEmailSubstrate } from "../../../sessions/extensions/email/broccoli-email-substrate.js";
import { DeterministicEmailEngine } from "../../../tooling/extensions/email/deterministic-email-engine.js";
export declare class EmailSupervisor {
    private substrate;
    private engine;
    constructor(substrate: BroccoliEmailSubstrate, engine: DeterministicEmailEngine);
    isSkillEnabled(): boolean;
    getConfig(): EmailSkillConfig;
    updateConfig(updates: Partial<EmailSkillConfig>): EmailSkillConfig;
    /**
     * Triages inbox messages with Superhuman-grade disposition categorization and threat scanning.
     */
    triageInbox(messages?: readonly Partial<EmailMessage>[]): {
        success: boolean;
        report?: EmailTriageReport;
        error?: string;
    };
    /**
     * Summarizes a multi-message email thread and extracts open action items.
     */
    summarizeThread(threadId: string): {
        success: boolean;
        summary?: ThreadSummaryAnalysis;
        error?: string;
    };
    /**
     * Stages a safe reply draft in the local outbox with persona tone styling and DLP verification.
     */
    draftReply(threadId: string, account: string, to: readonly {
        name?: string;
        email: string;
    }[], subject: string, bodyMarkdown: string, tone?: EmailTonePersona, rationale?: string): {
        success: boolean;
        draft?: EmailDraft;
        error?: string;
    };
    /**
     * Generates 1-click smart reply suggestions based on context.
     */
    generateSmartReplies(threadId: string, subject: string, bodyText: string): {
        success: boolean;
        suggestions?: SmartReplySuggestions;
        error?: string;
    };
    /**
     * Detects calendar meeting scheduling intent and extracts suggested time slots.
     */
    detectMeetingIntent(threadId: string, bodyText: string): {
        success: boolean;
        meeting?: MeetingScheduleIntent;
        error?: string;
    };
    /**
     * Evaluates sender SPF/DKIM authentication and Hey.com Screener status.
     */
    evaluateSenderAuth(senderEmail: string): {
        success: boolean;
        authStatus?: SenderAuthSecurityStatus;
        error?: string;
    };
    /**
     * Acquires a thread edit lock to prevent duplicate team responses.
     */
    acquireThreadLock(threadId: string, agentId?: string): {
        success: boolean;
        lock: ThreadCollisionLock;
    };
    /**
     * Releases a thread edit lock.
     */
    releaseThreadLock(threadId: string): boolean;
    /**
     * Performs an outbound DLP leak check on proposed response text.
     */
    scanOutboundDlp(text: string): {
        success: boolean;
        report?: OutboundDlpReport;
        error?: string;
    };
    /**
     * Performs a forensic scan on an email for prompt injection and phishing threats.
     */
    inspectThreats(subject: string, body: string, messageId?: string): {
        success: boolean;
        analysis?: EmailThreatAnalysis;
        error?: string;
    };
    /**
     * Stores a VIP contact routing rule.
     */
    storeVipRule(rule: VipContactRule): {
        success: boolean;
        rule: VipContactRule;
    };
    listVipRules(): readonly VipContactRule[];
    getStats(): EmailSubstrateSnapshot;
}
