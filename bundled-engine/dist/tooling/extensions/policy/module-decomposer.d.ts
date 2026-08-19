import type { Eyes } from "../../base/eyes.js";
export interface DecompositionStep {
    action: "EXTRACT" | "MOVE" | "DECOUPLE" | "HARDEN";
    target: string;
    destination: string;
    reason: string;
    risk: "LOW" | "MEDIUM" | "HIGH";
}
export interface ModuleDecompositionReport {
    filePath: string;
    totalLines: number;
    symbolCount: number;
    integrityScore: number;
    couplingScore: number;
    recommendations: DecompositionStep[];
}
export interface ZombieSymbolResult {
    symbol: string;
    kind: string;
    filePath: string;
    line: number;
    importerCount: number;
    isOrphan: boolean;
}
/**
 * ModuleDecomposer & Zombie Symbol Auditor.
 * Absorbed from packages/codemarie/src/core/policy (Pass 10 / ADR-012).
 *
 * Calculates module coupling metrics, detects zombie/orphan symbols with zero active importers,
 * and generates structural refactoring decomposition plans.
 */
export declare class ModuleDecomposer {
    /**
     * Analyzes file content for structural coupling and integrity metrics.
     */
    analyzeModule(filePath: string, content: string): ModuleDecompositionReport;
    /**
     * Scans a directory for orphan/zombie exported symbols with zero active importers.
     */
    auditZombieSymbols(dirPath: string, eyes: Eyes): Promise<ZombieSymbolResult[]>;
}
