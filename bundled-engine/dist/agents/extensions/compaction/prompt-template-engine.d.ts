/**
 * PromptTemplateEngine.
 *
 * Enterprise-grade template engine for prompt compilation.
 * Supports handlebar variable placeholders `{{variable}}`, conditional blocks `{{#if variable}}...{{/if}}`,
 * and `{{#unless variable}}...{{/unless}}`.
 */
export declare class PromptTemplateEngine {
    render(template: string, variables: Record<string, string | boolean | undefined>): string;
}
