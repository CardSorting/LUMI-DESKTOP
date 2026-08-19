/**
 * [LAYER: TOOLING EXTENSION]
 * Pass 178: Zero-Dependency Broccoli Integrity Protocol
 *
 * Lifted from /Users/bozoegg/Downloads/codemarie-new/src/core/policy/IntegrityProtocol.ts.
 * Provides TRIAD AUDIT template generation (The Architect, The Critic, The SRE), section headers,
 * and semantic compliance checking for strategic Plan Mode reviews. Zero external npm dependencies.
 */
export interface TriadAuditCheck {
    architectReview: boolean;
    criticReview: boolean;
    sreReview: boolean;
    complete: boolean;
}
export declare class BroccoliIntegrityProtocol {
    static readonly HEADERS: {
        readonly ARCHITECT: "### The Architect";
        readonly CRITIC: "### The Critic";
        readonly SRE: "### The SRE";
    };
    /**
     * Generates a standard TRIAD AUDIT template string.
     */
    static generateAuditTemplate(topic?: string): string;
    /**
     * Evaluates whether a markdown document contains required TRIAD AUDIT sections.
     */
    evaluateAudit(content: string): TriadAuditCheck;
}
