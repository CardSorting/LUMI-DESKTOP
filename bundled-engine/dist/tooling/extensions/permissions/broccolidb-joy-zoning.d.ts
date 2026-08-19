/**
 * [LAYER: TOOLING EXTENSION]
 * Pass 163: Zero-Dependency Broccoli Joy-Zoning Engine
 *
 * Lifted from /Users/bozoegg/Downloads/codemarie-new/src/utils/joy-zoning.ts.
 * Implements architectural layer classification (getLayer), layer header tag parsing (parseLayerTag),
 * comment style mapping, and header tag injection across TypeScript, JavaScript, Python, Shell, HTML, Rust, Go, SQL. Zero external npm dependencies.
 */
export type JoyLayer = "domain" | "core" | "infrastructure" | "plumbing" | "ui";
export type CommentStyle = "jsdoc" | "slash" | "hash" | "dash" | "html";
export declare const CommentStyleMap: {
    readonly JSDOC: CommentStyle;
    readonly SLASH: CommentStyle;
    readonly HASH: CommentStyle;
    readonly DASH: CommentStyle;
    readonly HTML: CommentStyle;
};
export declare class BroccoliJoyZoningEngine {
    private readonly pathLayerCache;
    /**
     * Parses an explicit header layer tag from file content.
     */
    parseLayerTag(content: string): JoyLayer | null;
    /**
     * Determines the appropriate comment style based on file extension.
     */
    getCommentStyle(filePath: string): CommentStyle;
    /**
     * Injects or updates an explicit [LAYER: TYPE] tag header in content.
     */
    injectOrUpdateLayerTag(content: string, filePath: string, layer: JoyLayer): string;
    /**
     * Resolves the architectural layer for a given file path and optional content.
     */
    getLayer(filePath: string, content?: string): JoyLayer;
}
