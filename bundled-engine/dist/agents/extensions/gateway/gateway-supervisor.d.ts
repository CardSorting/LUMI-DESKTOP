/**
 * gateway-supervisor.ts
 *
 * Supervisor orchestrator for the Native Messaging Gateway Subsystem (Phase 95 / ADR-125).
 * Governs omnichannel outbound dispatch, interactive action cards, unified contact identity,
 * human-in-the-loop handover, whisper notes, media streaming, and platform health telemetry.
 */
import type { ChannelBindingRule, DeliveryReceipt, GatewayHandoverMode, GatewayHealthMatrix, GatewayInlineBallot, GatewayInlineWizard, GatewayInPlaceMutationResult, GatewayInteractiveCard, GatewayMediaCard, GatewayMessage, GatewayPlatform, GatewayReaction, GatewaySessionLease, GatewaySkillConfig, GatewaySlaPolicy, GatewayTypingState, GatewayUserIdentity, GatewayWhisperNote, GatewayWizardStep, LinkedPlatformIdentity, UnifiedContactProfile, WebhookVerificationResult } from "../../../core/contracts/gateway.contracts.js";
import { BroccoliGatewaySubstrate } from "../../../sessions/extensions/gateway/broccoli-gateway-substrate.js";
import { DeterministicGatewayEngine } from "../../../tooling/extensions/gateway/deterministic-gateway-engine.js";
export declare class GatewaySupervisor {
    private readonly substrate;
    private readonly engine;
    constructor(substrate: BroccoliGatewaySubstrate, engine: DeterministicGatewayEngine);
    isSkillEnabled(): boolean;
    getConfig(): GatewaySkillConfig;
    updateConfig(updates: Partial<GatewaySkillConfig>): GatewaySkillConfig;
    /**
     * Dispatches an outbound standard text/markdown message.
     */
    sendMessage(platform: GatewayPlatform, channelId: string, rawText: string, recipient?: GatewayUserIdentity, threadId?: string): {
        success: boolean;
        message?: GatewayMessage;
        receipt?: DeliveryReceipt;
        error?: string;
    };
    /**
     * Dispatches an interactive card with native buttons and actions.
     */
    sendInteractiveCard(platform: GatewayPlatform, channelId: string, card: GatewayInteractiveCard, recipient?: GatewayUserIdentity, threadId?: string): {
        success: boolean;
        message?: GatewayMessage;
        receipt?: DeliveryReceipt;
        error?: string;
    };
    /**
     * Dispatches rich media attachments (voice note, image, PDF document, video).
     */
    sendRichMedia(platform: GatewayPlatform, channelId: string, media: GatewayMediaCard, recipient?: GatewayUserIdentity, threadId?: string): {
        success: boolean;
        message?: GatewayMessage;
        receipt?: DeliveryReceipt;
        error?: string;
    };
    /**
     * Broadcasts a message simultaneously across multiple platform channels.
     */
    broadcastAnnouncement(text: string, targetChannels: readonly {
        readonly platform: GatewayPlatform;
        readonly channelId: string;
    }[]): {
        success: boolean;
        totalDispatched: number;
        receipts: readonly DeliveryReceipt[];
        error?: string;
    };
    /**
     * Ingests and validates incoming webhooks with constant-time HMAC comparison.
     */
    processInboundWebhook(platform: GatewayPlatform, rawBody: string, signatureHeader: string, timestampHeader?: string, secretKey?: string): {
        success: boolean;
        verification?: WebhookVerificationResult;
        message?: GatewayMessage;
        error?: string;
    };
    /**
     * Channel Bindings and Session Turn Leases.
     */
    bindChannel(binding: ChannelBindingRule): {
        success: boolean;
        binding: ChannelBindingRule;
    };
    getChannelBinding(platform: string, channelId: string): ChannelBindingRule | undefined;
    acquireSessionLease(sessionId: string, channelId: string, platform: GatewayPlatform, userId: string): {
        success: boolean;
        lease: GatewaySessionLease;
    };
    releaseSessionLease(sessionId: string): boolean;
    /**
     * Handover & Operator Co-Pilot Mode.
     */
    setHandoverMode(channelId: string, mode: GatewayHandoverMode): void;
    getHandoverMode(channelId: string): GatewayHandoverMode;
    postWhisperNote(channelId: string, platform: GatewayPlatform, authorId: string, authorName: string, noteText: string): GatewayWhisperNote;
    listWhisperNotes(channelId?: string): readonly GatewayWhisperNote[];
    /**
     * Reactions & Typestates.
     */
    addReaction(messageId: string, platform: GatewayPlatform, channelId: string, emoji: string, userId?: string): GatewayReaction;
    removeReaction(messageId: string, userId: string, emoji: string): boolean;
    listReactions(messageId?: string): readonly GatewayReaction[];
    sendTypingIndicator(platform: GatewayPlatform, channelId: string, state: GatewayTypingState): {
        success: boolean;
        state: GatewayTypingState;
        platform: GatewayPlatform;
        channelId: string;
    };
    /**
     * Omnichannel Contact Profiles.
     */
    upsertContact(contact: UnifiedContactProfile): UnifiedContactProfile;
    linkContactIdentity(contactId: string, identity: LinkedPlatformIdentity): UnifiedContactProfile | undefined;
    getContactProfile(identifier: string, platform?: GatewayPlatform): UnifiedContactProfile | undefined;
    listContacts(): readonly UnifiedContactProfile[];
    /**
     * Platform Health & Diagnostic Telemetry.
     */
    inspectPlatformHealth(): GatewayHealthMatrix;
    /**
     * Inline Navigation & In-Place Menu Trees.
     */
    renderInlineMenu(nodeId: string, platform?: GatewayPlatform, channelId?: string): GatewayInPlaceMutationResult;
    navigateInlineMenu(currentNodeId: string, action: "back" | "home" | "select", targetNodeId?: string, platform?: GatewayPlatform, channelId?: string): GatewayInPlaceMutationResult;
    /**
     * Progressive Step-by-Step Wizards.
     */
    startInlineWizard(title: string, steps: GatewayWizardStep[], platform?: GatewayPlatform, channelId?: string): {
        success: boolean;
        wizard?: GatewayInlineWizard;
        mutation?: GatewayInPlaceMutationResult;
        error?: string;
    };
    advanceInlineWizard(wizardId: string, selectedValue: string, platform?: GatewayPlatform, channelId?: string): GatewayInPlaceMutationResult;
    /**
     * Inline Tabbed Views.
     */
    renderInlineTabs(tabGroupId: string, activeTabId?: string, platform?: GatewayPlatform, channelId?: string): GatewayInPlaceMutationResult;
    /**
     * Paginated Data Tables.
     */
    renderInlineDataTable(tableId: string, page?: number, activeFilterPillId?: string, platform?: GatewayPlatform, channelId?: string): GatewayInPlaceMutationResult;
    /**
     * Live Quorum Ballots.
     */
    createPollBallot(question: string, optionLabels: string[], quorumRequired?: number, platform?: GatewayPlatform, channelId?: string): {
        success: boolean;
        ballot?: GatewayInlineBallot;
        mutation?: GatewayInPlaceMutationResult;
        error?: string;
    };
    votePollBallot(ballotId: string, optionId: string, voterHandle: string, platform?: GatewayPlatform, channelId?: string): GatewayInPlaceMutationResult;
    /**
     * Thread Triage & SLA Policy.
     */
    manageThreadTriage(action: "create" | "assign" | "resolve" | "snooze" | "list", params?: Record<string, unknown>): Record<string, unknown>;
    configureSlaPolicy(updates: Partial<GatewaySlaPolicy>): GatewaySlaPolicy;
    listDeliveryReceipts(): readonly DeliveryReceipt[];
    getStats(): {
        totalInbound: number;
        totalOutbound: number;
        totalReceipts: number;
        totalContacts: number;
    };
}
