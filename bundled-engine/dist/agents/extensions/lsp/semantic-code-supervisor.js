/**
 * semantic-code-supervisor.ts
 *
 * Master Semantic Code Intelligence Supervisor.
 * Coordinates in-memory document parsing, symbol indexing, hover inspections,
 * definition resolutions, cross-file reference finding, and pre-edit/post-edit delta diagnostics.
 */
import * as fs from "node:fs";
import * as path from "node:path";
import { DeterministicLspEngine } from "../../../tooling/extensions/lsp/deterministic-lsp-engine.js";
import { BroccoliLspSubstrate } from "../../../sessions/extensions/lsp/broccoli-lsp-substrate.js";
export class SemanticCodeSupervisor {
    engine;
    substrate;
    constructor(engine, substrate) {
        this.engine = engine ?? new DeterministicLspEngine();
        this.substrate = substrate ?? new BroccoliLspSubstrate(this.engine);
    }
    getEngine() {
        return this.engine;
    }
    getSubstrate() {
        return this.substrate;
    }
    /**
     * Syncs file content into the in-memory LSP substrate.
     */
    touchFile(filePath, content, cwd = process.cwd()) {
        const fullPath = path.isAbsolute(filePath) ? filePath : path.join(cwd, filePath);
        let fileContent = content;
        if (fileContent === undefined && fs.existsSync(fullPath)) {
            try {
                fileContent = fs.readFileSync(fullPath, "utf-8");
            }
            catch {
                // Skip unreadable files
                return;
            }
        }
        if (fileContent !== undefined) {
            this.substrate.openOrUpdateDocument(fullPath, fileContent);
        }
    }
    /**
     * Captures a pre-edit baseline for the given file to compute delta diagnostics.
     */
    snapshotPreEdit(filePath, cwd = process.cwd()) {
        const fullPath = path.isAbsolute(filePath) ? filePath : path.join(cwd, filePath);
        this.touchFile(fullPath, undefined, cwd);
        this.substrate.snapshotBaseline(fullPath);
    }
    /**
     * Retrieves diagnostics for a file or workspace.
     */
    getDiagnostics(filePath, deltaOnly = false, cwd = process.cwd()) {
        if (filePath) {
            const fullPath = path.isAbsolute(filePath) ? filePath : path.join(cwd, filePath);
            this.touchFile(fullPath, undefined, cwd);
            return deltaOnly
                ? this.substrate.getDeltaDiagnostics(fullPath)
                : this.substrate.getDiagnostics(fullPath);
        }
        return this.substrate.getDiagnostics();
    }
    /**
     * Gets hover card information at position (line, character).
     */
    getHover(filePath, line, character, cwd = process.cwd()) {
        const fullPath = path.isAbsolute(filePath) ? filePath : path.join(cwd, filePath);
        this.touchFile(fullPath, undefined, cwd);
        const doc = this.substrate.getDocument(fullPath);
        if (!doc)
            return null;
        const position = { line, character };
        return this.engine.getHoverInfo(doc.content, fullPath, position);
    }
    /**
     * Resolves definition location for symbol at position.
     */
    getDefinition(filePath, line, character, cwd = process.cwd()) {
        const fullPath = path.isAbsolute(filePath) ? filePath : path.join(cwd, filePath);
        this.touchFile(fullPath, undefined, cwd);
        const position = { line, character };
        return this.engine.resolveDefinition(this.substrate.getAllDocuments(), fullPath, position);
    }
    /**
     * Finds all references and call sites for a symbol across workspace.
     */
    getReferences(symbolName) {
        return this.engine.findReferences(this.substrate.getAllDocuments(), symbolName);
    }
    /**
     * Extracts document outline symbols.
     */
    getDocumentSymbols(filePath, cwd = process.cwd()) {
        const fullPath = path.isAbsolute(filePath) ? filePath : path.join(cwd, filePath);
        this.touchFile(fullPath, undefined, cwd);
        const doc = this.substrate.getDocument(fullPath);
        return doc ? doc.symbols : [];
    }
    /**
     * Searches workspace symbols matching a query prefix.
     */
    searchWorkspaceSymbols(query) {
        return this.substrate.searchWorkspaceSymbols(query);
    }
}
