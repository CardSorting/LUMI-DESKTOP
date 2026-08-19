/**
 * deterministic-gateway-engine.ts
 *
 * Deterministic cryptographic verification, cross-platform interactive card compilation,
 * rich-text formatting, media validation, quiet hours evaluation, and rate limiting (Phase 95 / ADR-125).
 */
import type { GatewayActionButton, GatewayInlineBallot, GatewayInlineDataTable, GatewayInlineMenuNode, GatewayInlineTabGroup, GatewayInlineWizard, GatewayInteractiveCard, GatewayMediaCard, GatewayMessage, GatewayMessageFormat, GatewayPlatform, GatewaySkillConfig, GatewayUserRole, SlashCommandRoute, WebhookVerificationRequest, WebhookVerificationResult } from "../../../core/contracts/gateway.contracts.js";
export declare class DeterministicGatewayEngine {
    private readonly rateLimitBuckets;
    private readonly slashCommandRoutes;
    private readonly roleHierarchy;
    /**
     * Performs constant-time HMAC-SHA256 comparison and timestamp replay defense.
     */
    verifyWebhook(req: WebhookVerificationRequest, jitterToleranceMs?: number): WebhookVerificationResult;
    /**
     * Compiles interactive cards (buttons, actions, selects) into native platform payloads.
     */
    compileInteractiveCard(card: GatewayInteractiveCard, platform: GatewayPlatform): {
        format: GatewayMessageFormat;
        compiledPayload: string;
        formattedPreview: string;
    };
    /**
     * Validates media attachment MIME type, size limits, and filename safety.
     */
    validateMedia(media: GatewayMediaCard): {
        isValid: boolean;
        failureReason?: string;
    };
    /**
     * Checks whether the current UTC hour falls into recipient quiet hours.
     */
    evaluateQuietHours(currentHourUtc?: number, config?: GatewaySkillConfig): {
        inQuietHours: boolean;
        reason?: string;
    };
    /**
     * Compiles standard Markdown into platform-native rich text formats.
     */
    compileMarkdown(rawMarkdown: string, platform: GatewayPlatform): {
        format: GatewayMessageFormat;
        compiledPayload: string;
    };
    /**
     * Normalizes inbound raw webhook payloads into unified GatewayMessage envelopes.
     */
    normalizeInboundPayload(platform: GatewayPlatform, rawJson: Record<string, any>): Omit<GatewayMessage, "compiledFormat" | "compiledPayload">;
    /**
     * Sanitizes input text, removing control bytes and zero-width characters.
     */
    sanitizeInputText(rawText: string): string;
    /**
     * Evaluates role authorization for slash commands.
     */
    evaluateSlashCommand(commandStr: string, userRole: GatewayUserRole): {
        allowed: boolean;
        route?: SlashCommandRoute;
        reason?: string;
    };
    /**
     * Enforces token bucket rate limiting per channel/user.
     */
    checkRateLimit(key: string, limitPerMinute?: number): {
        allowed: boolean;
        remaining: number;
        retryAfterMs?: number;
    };
    /**
     * Compiles hierarchical inline menu trees with breadcrumbs and navigation buttons.
     */
    compileInlineMenu(node: GatewayInlineMenuNode, platform: GatewayPlatform): {
        compiledText: string;
        buttons: readonly GatewayActionButton[];
        format: GatewayMessageFormat;
        compiledPayload: string;
    };
    /**
     * Generates a step in an interactive progressive wizard with an ASCII progress bar.
     */
    compileWizardStep(wizard: GatewayInlineWizard, platform: GatewayPlatform): {
        compiledText: string;
        buttons: readonly GatewayActionButton[];
        compiledPayload: string;
    };
    /**
     * Compiles final wizard completion receipt.
     */
    compileWizardReceipt(wizard: GatewayInlineWizard, platform: GatewayPlatform): {
        compiledText: string;
        buttons: readonly GatewayActionButton[];
        compiledPayload: string;
    };
    /**
     * Compiles segmented tabbed views.
     */
    compileTabGroup(tabGroup: GatewayInlineTabGroup, platform: GatewayPlatform): {
        compiledText: string;
        buttons: readonly GatewayActionButton[];
        compiledPayload: string;
    };
    /**
     * Compiles paginated data table with filter pills.
     */
    compileDataTable(table: GatewayInlineDataTable, platform: GatewayPlatform): {
        compiledText: string;
        buttons: readonly GatewayActionButton[];
        compiledPayload: string;
    };
    /**
     * Compiles live quorum ballot with visual ASCII progress bars.
     */
    compileBallot(ballot: GatewayInlineBallot, platform: GatewayPlatform): {
        compiledText: string;
        buttons: readonly GatewayActionButton[];
        compiledPayload: string;
    };
}
