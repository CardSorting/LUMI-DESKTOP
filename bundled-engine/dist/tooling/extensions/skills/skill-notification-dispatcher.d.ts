/**
 * skill-notification-dispatcher.ts
 *
 * Cross-Platform Desktop & Terminal Notification Dispatcher for Evolutionary Skill Tree (ADR-014).
 *
 * Supports:
 * - macOS: native osascript notification alerts with audio cues ('Ping', 'Hero', 'Basso')
 * - Linux: native notify-send alerts with urgency flags (-u low/normal/critical)
 * - Windows: PowerShell Toast notifications
 * - Terminal: OSC 99 / OSC 777 escape sequences & Bell alert (\x07)
 * - Web: Web Notification API bridge
 *
 * Includes DND mode, urgency thresholds, per-skill rate limiting, and in-memory history buffer.
 */
import type { SkillNotificationEvent, SkillNotificationPreferences, SkillNotificationRecord } from "../../../core/contracts/skills.contracts.js";
export declare const DEFAULT_SKILL_NOTIFICATION_PREFERENCES: SkillNotificationPreferences;
export type SkillNotificationListener = (record: SkillNotificationRecord) => void;
export declare class SkillDesktopNotificationDispatcher {
    private preferences;
    private readonly history;
    private readonly listeners;
    private readonly lastNotifiedPerSkill;
    private static readonly MAX_HISTORY;
    private static readonly SKILL_COOLDOWN_MS;
    constructor(initialPreferences?: Partial<SkillNotificationPreferences>);
    updatePreferences(updates: Partial<SkillNotificationPreferences>): SkillNotificationPreferences;
    getPreferences(): SkillNotificationPreferences;
    subscribe(listener: SkillNotificationListener): () => void;
    dispatch(event: SkillNotificationEvent): Promise<{
        dispatched: boolean;
        channels: string[];
        record: SkillNotificationRecord;
    }>;
    getHistory(limit?: number, unreadOnly?: boolean): readonly SkillNotificationRecord[];
    markAsRead(recordId?: string): number;
    clearHistory(): void;
    private meetsUrgencyThreshold;
    private dispatchMacOS;
    private dispatchLinux;
    private dispatchWindows;
    private dispatchTerminalOSC;
    private createRecord;
    private pushHistory;
    private notifyListeners;
}
