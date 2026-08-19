/**
 * [LAYER: AGENTS EXTENSION]
 * Pass 140: Zero-Dependency Broccoli Inter-Agent Mailbox
 *
 * Lifted from /Users/bozoegg/Downloads/codemarie-new/broccolidb (core/agent-context/MailboxService.ts).
 * Provides decentralized inter-subagent communication queues (postMessage, pollInbox, postStatus)
 * with ring-buffer FIFO message bounds. Zero external npm dependencies.
 */
export interface MailboxMessage {
    id: string;
    from: string;
    to: string;
    type: "vibe" | "audit" | "error" | "permission_request" | "permission_response";
    payload: unknown;
    timestamp: number;
    read: boolean;
}
export declare class BroccoliInterAgentMailbox {
    private readonly messages;
    private readonly maxMessages;
    constructor(maxMessages?: number);
    /**
     * Posts a message to a specific target agent's inbox.
     */
    postMessage(to: string, from: string, type: MailboxMessage["type"], payload: unknown): MailboxMessage;
    /**
     * Helper method to broadcast status notifications.
     */
    postStatus(agentId: string, status: string): MailboxMessage;
    /**
     * Polls all unread messages for a target agent and marks them read.
     */
    pollInbox(agentId: string): MailboxMessage[];
}
