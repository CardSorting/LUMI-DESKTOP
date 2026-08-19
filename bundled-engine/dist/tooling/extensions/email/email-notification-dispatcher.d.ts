import type { EmailNotificationEvent, EmailNotificationPreferences, EmailNotificationRecord } from "../../../core/contracts/email.contracts.js";
export declare const DEFAULT_EMAIL_NOTIFICATION_PREFERENCES: EmailNotificationPreferences;
export declare class EmailDesktopNotificationDispatcher {
    private readonly preferences;
    private readonly notificationHistory;
    private readonly lastNotifiedPerThread;
    private readonly subscribers;
    private static readonly MAX_HISTORY;
    constructor(preferences?: Partial<EmailNotificationPreferences>);
    subscribe(cb: (record: EmailNotificationRecord) => void): () => void;
    getPreferences(): EmailNotificationPreferences;
    getHistory(limit?: number): readonly EmailNotificationRecord[];
    markAllAsRead(): void;
    dispatch(event: EmailNotificationEvent): Promise<EmailNotificationRecord | null>;
    private meetsUrgencyThreshold;
    private isInQuietHours;
    private sendDesktopAlert;
    private sendTerminalAlert;
}
