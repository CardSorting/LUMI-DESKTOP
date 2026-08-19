import type { SessionContext } from "../../../sessions/base/session-context.js";
import type { PersistentSessionStore } from "../../../sessions/extensions/persistence/session-store.js";
import type { SessionCompactor } from "../../../sessions/extensions/compaction/session-compactor.js";
import type { SessionVfs } from "../../../sessions/extensions/vfs/session-vfs.js";
import type { SessionMemoryStore } from "../../../sessions/extensions/memory/session-memory-store.js";
import type { ModelResolver } from "./model-resolver.js";
import type { ValidatingToolRegistry } from "../../../tooling/extensions/registry/tool-registry.js";
export interface SlashRouteContext {
    sessionContext: SessionContext;
    sessionStore: PersistentSessionStore;
    sessionCompactor: SessionCompactor;
    sessionVfs: SessionVfs;
    sessionMemoryStore: SessionMemoryStore;
    modelResolver: ModelResolver;
    toolRegistry: ValidatingToolRegistry;
}
export interface SlashRouteResult {
    handled: boolean;
    output?: string;
}
export declare class AgentSlashRouter {
    handleSlashCommand(commandStr: string, context: SlashRouteContext): Promise<SlashRouteResult>;
}
