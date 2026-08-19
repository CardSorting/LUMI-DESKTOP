/**
 * broccoli-gateway-substrate.ts
 *
 * In-memory Broccolidb repository for inbound/outbound messaging ledgers,
 * delivery receipts, channel binding rules, unified omnichannel contacts,
 * whisper notes, reactions, and turn leases (Phase 95 / ADR-125).
 */
import type { ChannelBindingRule, DeliveryReceipt, GatewayChannelSession, GatewayHandoverMode, GatewayInlineBallot, GatewayInlineDataTable, GatewayInlineMenuNode, GatewayInlineTabGroup, GatewayInlineWizard, GatewayMessage, GatewayPlatform, GatewayPlatformType, GatewayReaction, GatewaySessionLease, GatewaySkillConfig, GatewaySlaPolicy, GatewaySubstrateSnapshot, GatewayThreadTriage, GatewayWhisperNote, LinkedPlatformIdentity, UnifiedContactProfile } from "../../../core/contracts/gateway.contracts.js";
export declare class BroccoliGatewaySubstrate {
    private inboundLedger;
    private outboundLedger;
    private deliveryReceipts;
    private channelBindings;
    private activeLeases;
    private idempotencyKeys;
    private channelActivity;
    private channels;
    private contacts;
    private identityIndex;
    private handoverStates;
    private whisperNotes;
    private reactions;
    private menus;
    private wizards;
    private tabGroups;
    private dataTables;
    private ballots;
    private threads;
    private slaPolicy;
    private config;
    private readonly maxLedgerCapacity;
    constructor(initialConfig?: Partial<GatewaySkillConfig>);
    getConfig(): GatewaySkillConfig;
    updateConfig(updates: Partial<GatewaySkillConfig>): GatewaySkillConfig;
    registerChannel(session: GatewayChannelSession): void;
    getChannel(channelId: string): GatewayChannelSession | undefined;
    listChannels(platform?: GatewayPlatformType): readonly GatewayChannelSession[];
    recordInbound(channelId: string, platform?: GatewayPlatform): void;
    recordOutbound(channelId: string, platform?: GatewayPlatform): void;
    getChannelActivity(): Readonly<Record<string, number>>;
    recordInboundMessage(message: GatewayMessage): void;
    listInboundMessages(): readonly GatewayMessage[];
    recordOutboundMessage(message: GatewayMessage): void;
    listOutboundMessages(): readonly GatewayMessage[];
    recordDeliveryReceipt(receipt: DeliveryReceipt): void;
    getDeliveryReceipt(receiptId: string): DeliveryReceipt | undefined;
    listDeliveryReceipts(): readonly DeliveryReceipt[];
    storeChannelBinding(binding: ChannelBindingRule): void;
    getChannelBinding(platform: string, channelId: string): ChannelBindingRule | undefined;
    listChannelBindings(): readonly ChannelBindingRule[];
    removeChannelBinding(platform: string, channelId: string): boolean;
    acquireSessionLease(sessionId: string, channelId: string, platform: any, userId: string, ttlMs?: number): GatewaySessionLease;
    releaseSessionLease(sessionId: string): boolean;
    getSessionLease(sessionId: string): GatewaySessionLease | undefined;
    hasIdempotencyKey(key: string): boolean;
    upsertContact(contact: UnifiedContactProfile): UnifiedContactProfile;
    getContact(contactId: string): UnifiedContactProfile | undefined;
    getContactByPlatformIdentity(platform: GatewayPlatform, platformUserId: string): UnifiedContactProfile | undefined;
    listContacts(): readonly UnifiedContactProfile[];
    linkPlatformToContact(contactId: string, identity: LinkedPlatformIdentity): UnifiedContactProfile | undefined;
    setHandoverMode(channelId: string, mode: GatewayHandoverMode): void;
    getHandoverMode(channelId: string): GatewayHandoverMode;
    recordWhisperNote(note: GatewayWhisperNote): void;
    listWhisperNotes(channelId?: string): readonly GatewayWhisperNote[];
    addReaction(reaction: GatewayReaction): void;
    removeReaction(messageId: string, userId: string, emoji: string): boolean;
    listReactions(messageId?: string): readonly GatewayReaction[];
    upsertMenuNode(node: GatewayInlineMenuNode): void;
    getMenuNode(nodeId: string): GatewayInlineMenuNode | undefined;
    listMenuNodes(): readonly GatewayInlineMenuNode[];
    upsertWizard(wizard: GatewayInlineWizard): void;
    getWizard(wizardId: string): GatewayInlineWizard | undefined;
    listWizards(): readonly GatewayInlineWizard[];
    upsertTabGroup(tabGroup: GatewayInlineTabGroup): void;
    getTabGroup(tabGroupId: string): GatewayInlineTabGroup | undefined;
    upsertDataTable(table: GatewayInlineDataTable): void;
    getDataTable(tableId: string): GatewayInlineDataTable | undefined;
    upsertBallot(ballot: GatewayInlineBallot): void;
    getBallot(ballotId: string): GatewayInlineBallot | undefined;
    listBallots(): readonly GatewayInlineBallot[];
    upsertThread(thread: GatewayThreadTriage): void;
    getThread(threadId: string): GatewayThreadTriage | undefined;
    listThreads(status?: "UNASSIGNED" | "ASSIGNED" | "RESOLVED" | "SNOOZED"): readonly GatewayThreadTriage[];
    getSlaPolicy(): GatewaySlaPolicy;
    updateSlaPolicy(updates: Partial<GatewaySlaPolicy>): GatewaySlaPolicy;
    exportSnapshot(): GatewaySubstrateSnapshot;
    importSnapshot(snapshot: GatewaySubstrateSnapshot): void;
    clear(): void;
}
