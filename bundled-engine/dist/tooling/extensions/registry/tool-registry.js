import { AbstractToolRegistry } from "../../../core/abstracts/abstract-tool-registry.js";
import { SkillsIngestor } from "./skills-ingestor.js";
import { BroccoliCircuitBreaker } from "../policy/broccoli-circuit-breaker.js";
import { ModuleDecomposer } from "../policy/module-decomposer.js";
import { StabilityDoctor } from "../../../sessions/extensions/integrity/stability-doctor.js";
import { BroccoliStreamingToolExecutor } from "./broccolidb-streaming-tool-executor.js";
export class ValidatingToolRegistry extends AbstractToolRegistry {
    skillsIngestor;
    skillTreeToolSuite;
    soulToolSuite;
    swarmToolSuite;
    cronToolSuite;
    cdpToolSuite;
    credentialToolSuite;
    gatewayToolSuite;
    compressionToolSuite;
    searchToolSuite;
    environmentToolSuite;
    faultDiagnosticToolSuite;
    acpToolSuite;
    mcpClientToolSuite;
    processToolSuite;
    arbiterToolSuite;
    learningCuratorToolSuite;
    fileMutationToolSuite;
    lspCodeIntelligenceToolSuite;
    voiceSpeechToolSuite;
    multimodalVisionToolSuite;
    kanbanOrchestrationToolSuite;
    webIntelligenceToolSuite;
    codeExecutionToolSuite;
    batchEvaluationToolSuite;
    clarifyInquiryToolSuite;
    threatFirewallToolSuite;
    checkpointKernelToolSuite;
    computerUseToolSuite;
    skillsHubToolSuite;
    costGovernanceToolSuite;
    toolDisclosureToolSuite;
    verificationEvidenceToolSuite;
    promptCacheToolSuite;
    toolExecutionGuardToolSuite;
    secretRedactionToolSuite;
    backgroundReviewToolSuite;
    diagnosticDoctorToolSuite;
    identityFederationToolSuite;
    sessionArchiveToolSuite;
    terminalSkinToolSuite;
    auxiliaryRouterToolSuite;
    reasoningToolSuite;
    fuzzyMatcherToolSuite;
    titleInsightsToolSuite;
    heredocTerminalToolSuite;
    stealthBrowserToolSuite;
    skillsSyncToolSuite;
    preflightToolSuite;
    audioContainerToolSuite;
    speechNormalizerToolSuite;
    docExtractorToolSuite;
    spillVaultToolSuite;
    urlSafetyToolSuite;
    v4aPatchToolSuite;
    websitePolicyToolSuite;
    wakeWordToolSuite;
    mediaSourceToolSuite;
    worktreeToolSuite;
    transcriptionToolSuite;
    deadlineToolSuite;
    fileSafetyToolSuite;
    contextBreakdownToolSuite;
    osvScannerToolSuite;
    subdirHintsToolSuite;
    streamDiagToolSuite;
    turnRetryToolSuite;
    billingUsageToolSuite;
    threadContextToolSuite;
    envProbeToolSuite;
    skillLinterToolSuite;
    terminalCleanerToolSuite;
    streamingScrubberToolSuite;
    selfRepoGuardToolSuite;
    schemaSanitizerToolSuite;
    nousPortalToolSuite;
    goalToolSuite;
    profileToolSuite;
    databaseToolSuite;
    walletToolSuite;
    emailToolSuite;
    otlpToolSuite;
    daemonToolSuite;
    memoryStore;
    moduleDecomposer;
    stabilityDoctor;
    circuitBreaker;
    streamingExecutor;
    constructor(eyes, hands, ears, skillsIngestor, memoryStore, skillTreeToolSuite, soulToolSuite, swarmToolSuite, cronToolSuite, cdpToolSuite, credentialToolSuite, gatewayToolSuite, compressionToolSuite, searchToolSuite, environmentToolSuite, faultDiagnosticToolSuite, acpToolSuite, mcpClientToolSuite, processToolSuite, arbiterToolSuite, learningCuratorToolSuite, fileMutationToolSuite, lspCodeIntelligenceToolSuite, voiceSpeechToolSuite, multimodalVisionToolSuite, kanbanOrchestrationToolSuite, webIntelligenceToolSuite, codeExecutionToolSuite, batchEvaluationToolSuite, clarifyInquiryToolSuite, threatFirewallToolSuite, checkpointKernelToolSuite, computerUseToolSuite, skillsHubToolSuite, costGovernanceToolSuite, toolDisclosureToolSuite, verificationEvidenceToolSuite, promptCacheToolSuite, toolExecutionGuardToolSuite, secretRedactionToolSuite, backgroundReviewToolSuite, diagnosticDoctorToolSuite, identityFederationToolSuite, sessionArchiveToolSuite, terminalSkinToolSuite, auxiliaryRouterToolSuite, reasoningToolSuite, fuzzyMatcherToolSuite, titleInsightsToolSuite, heredocTerminalToolSuite, stealthBrowserToolSuite, skillsSyncToolSuite, preflightToolSuite, audioContainerToolSuite, speechNormalizerToolSuite, docExtractorToolSuite, spillVaultToolSuite, urlSafetyToolSuite, v4aPatchToolSuite, websitePolicyToolSuite, wakeWordToolSuite, mediaSourceToolSuite, worktreeToolSuite, transcriptionToolSuite, deadlineToolSuite, fileSafetyToolSuite, contextBreakdownToolSuite, osvScannerToolSuite, subdirHintsToolSuite, streamDiagToolSuite, turnRetryToolSuite, billingUsageToolSuite, threadContextToolSuite, envProbeToolSuite, skillLinterToolSuite, terminalCleanerToolSuite, streamingScrubberToolSuite, selfRepoGuardToolSuite, schemaSanitizerToolSuite, nousPortalToolSuite, goalToolSuite, profileToolSuite, databaseToolSuite, walletToolSuite, emailToolSuite, otlpToolSuite, daemonToolSuite) {
        super(eyes, hands, ears);
        this.skillsIngestor = skillsIngestor ?? new SkillsIngestor(eyes);
        this.skillTreeToolSuite = skillTreeToolSuite;
        this.soulToolSuite = soulToolSuite;
        this.swarmToolSuite = swarmToolSuite;
        this.cronToolSuite = cronToolSuite;
        this.cdpToolSuite = cdpToolSuite;
        this.credentialToolSuite = credentialToolSuite;
        this.gatewayToolSuite = gatewayToolSuite;
        this.compressionToolSuite = compressionToolSuite;
        this.searchToolSuite = searchToolSuite;
        this.environmentToolSuite = environmentToolSuite;
        this.faultDiagnosticToolSuite = faultDiagnosticToolSuite;
        this.acpToolSuite = acpToolSuite;
        this.mcpClientToolSuite = mcpClientToolSuite;
        this.processToolSuite = processToolSuite;
        this.arbiterToolSuite = arbiterToolSuite;
        this.learningCuratorToolSuite = learningCuratorToolSuite;
        this.fileMutationToolSuite = fileMutationToolSuite;
        this.lspCodeIntelligenceToolSuite = lspCodeIntelligenceToolSuite;
        this.voiceSpeechToolSuite = voiceSpeechToolSuite;
        this.multimodalVisionToolSuite = multimodalVisionToolSuite;
        this.kanbanOrchestrationToolSuite = kanbanOrchestrationToolSuite;
        this.webIntelligenceToolSuite = webIntelligenceToolSuite;
        this.codeExecutionToolSuite = codeExecutionToolSuite;
        this.batchEvaluationToolSuite = batchEvaluationToolSuite;
        this.clarifyInquiryToolSuite = clarifyInquiryToolSuite;
        this.threatFirewallToolSuite = threatFirewallToolSuite;
        this.checkpointKernelToolSuite = checkpointKernelToolSuite;
        this.computerUseToolSuite = computerUseToolSuite;
        this.skillsHubToolSuite = skillsHubToolSuite;
        this.costGovernanceToolSuite = costGovernanceToolSuite;
        this.toolDisclosureToolSuite = toolDisclosureToolSuite;
        this.verificationEvidenceToolSuite = verificationEvidenceToolSuite;
        this.promptCacheToolSuite = promptCacheToolSuite;
        this.toolExecutionGuardToolSuite = toolExecutionGuardToolSuite;
        this.secretRedactionToolSuite = secretRedactionToolSuite;
        this.backgroundReviewToolSuite = backgroundReviewToolSuite;
        this.diagnosticDoctorToolSuite = diagnosticDoctorToolSuite;
        this.identityFederationToolSuite = identityFederationToolSuite;
        this.sessionArchiveToolSuite = sessionArchiveToolSuite;
        this.terminalSkinToolSuite = terminalSkinToolSuite;
        this.auxiliaryRouterToolSuite = auxiliaryRouterToolSuite;
        this.reasoningToolSuite = reasoningToolSuite;
        this.fuzzyMatcherToolSuite = fuzzyMatcherToolSuite;
        this.titleInsightsToolSuite = titleInsightsToolSuite;
        this.heredocTerminalToolSuite = heredocTerminalToolSuite;
        this.stealthBrowserToolSuite = stealthBrowserToolSuite;
        this.skillsSyncToolSuite = skillsSyncToolSuite;
        this.preflightToolSuite = preflightToolSuite;
        this.audioContainerToolSuite = audioContainerToolSuite;
        this.speechNormalizerToolSuite = speechNormalizerToolSuite;
        this.docExtractorToolSuite = docExtractorToolSuite;
        this.spillVaultToolSuite = spillVaultToolSuite;
        this.urlSafetyToolSuite = urlSafetyToolSuite;
        this.v4aPatchToolSuite = v4aPatchToolSuite;
        this.websitePolicyToolSuite = websitePolicyToolSuite;
        this.wakeWordToolSuite = wakeWordToolSuite;
        this.mediaSourceToolSuite = mediaSourceToolSuite;
        this.worktreeToolSuite = worktreeToolSuite;
        this.transcriptionToolSuite = transcriptionToolSuite;
        this.deadlineToolSuite = deadlineToolSuite;
        this.fileSafetyToolSuite = fileSafetyToolSuite;
        this.contextBreakdownToolSuite = contextBreakdownToolSuite;
        this.osvScannerToolSuite = osvScannerToolSuite;
        this.subdirHintsToolSuite = subdirHintsToolSuite;
        this.streamDiagToolSuite = streamDiagToolSuite;
        this.turnRetryToolSuite = turnRetryToolSuite;
        this.billingUsageToolSuite = billingUsageToolSuite;
        this.threadContextToolSuite = threadContextToolSuite;
        this.envProbeToolSuite = envProbeToolSuite;
        this.skillLinterToolSuite = skillLinterToolSuite;
        this.terminalCleanerToolSuite = terminalCleanerToolSuite;
        this.streamingScrubberToolSuite = streamingScrubberToolSuite;
        this.selfRepoGuardToolSuite = selfRepoGuardToolSuite;
        this.schemaSanitizerToolSuite = schemaSanitizerToolSuite;
        this.nousPortalToolSuite = nousPortalToolSuite;
        this.goalToolSuite = goalToolSuite;
        this.profileToolSuite = profileToolSuite;
        this.databaseToolSuite = databaseToolSuite;
        this.walletToolSuite = walletToolSuite;
        this.emailToolSuite = emailToolSuite;
        this.otlpToolSuite = otlpToolSuite;
        this.daemonToolSuite = daemonToolSuite;
        this.memoryStore = memoryStore;
        this.moduleDecomposer = new ModuleDecomposer();
        this.stabilityDoctor = new StabilityDoctor();
        this.circuitBreaker = new BroccoliCircuitBreaker();
        this.streamingExecutor = new BroccoliStreamingToolExecutor();
        this.registerBuiltins();
    }
    validateToolArgs(name, args) {
        const tool = this.tools.get(name);
        if (!tool) {
            return { valid: false, errors: [`Tool '${name}' not found`] };
        }
        if (!tool.parameters) {
            return { valid: true, errors: [] };
        }
        const errors = [];
        for (const [paramName, schema] of Object.entries(tool.parameters)) {
            const val = args[paramName];
            if (schema.required && (val === undefined || val === null || val === "")) {
                errors.push(`Missing required parameter '${paramName}'`);
                continue;
            }
            if (val !== undefined && val !== null) {
                const actualType = typeof val;
                if (actualType !== schema.type) {
                    errors.push(`Parameter '${paramName}' must be of type '${schema.type}', got '${actualType}'`);
                }
            }
        }
        return {
            valid: errors.length === 0,
            errors,
        };
    }
    async executeTool(name, args, cwd) {
        if (!this.circuitBreaker.canExecute(name)) {
            throw new Error(`Circuit Breaker OPEN: Execution of tool '${name}' is temporarily blocked due to repeated failures.`);
        }
        const validation = this.validateToolArgs(name, args);
        if (!validation.valid) {
            this.circuitBreaker.recordFailure(name);
            throw new Error(`Tool '${name}' argument schema validation failed: ${validation.errors.join("; ")}`);
        }
        try {
            const result = await super.executeTool(name, args, cwd);
            this.circuitBreaker.recordSuccess(name);
            return result;
        }
        catch (err) {
            this.circuitBreaker.recordFailure(name);
            throw err;
        }
    }
    registerBuiltins() {
        const hands = this.hands;
        this.registerTool({
            name: "view_file",
            description: "Read contents of a file (Eyes)",
            parameters: {
                path: { type: "string", required: true, description: "Absolute or relative file path" },
            },
            execute: async (args) => {
                const filePath = String(args.path);
                const startLine = typeof args.startLine === "number" ? args.startLine : undefined;
                const endLine = typeof args.endLine === "number" ? args.endLine : undefined;
                return this.eyes.readFile(filePath, { startLine, endLine });
            },
        });
        this.registerTool({
            name: "write_file",
            description: "Write content to a file (Hands)",
            parameters: {
                path: { type: "string", required: true, description: "Target file path" },
                content: { type: "string", required: true, description: "Content string" },
            },
            execute: async (args) => {
                const filePath = String(args.path);
                const content = String(args.content);
                await hands.writeFile(filePath, content);
                return { success: true, path: filePath };
            },
        });
        this.registerTool({
            name: "edit_file_anchored",
            description: "Apply hash-anchored line edit to a file (Hands - hashline)",
            parameters: {
                path: { type: "string", required: true },
                line: { type: "number", required: true },
                hash: { type: "string", required: true },
                replacement: { type: "string", required: true },
            },
            execute: async (args) => {
                const filePath = String(args.path);
                const line = Number(args.line);
                const hash = String(args.hash);
                const replacement = String(args.replacement);
                return hands.applyAnchoredEdit(filePath, line, hash, replacement);
            },
        });
        this.registerTool({
            name: "run_command",
            description: "Execute a shell command (Hands)",
            parameters: {
                command: { type: "string", required: true, description: "Shell command string" },
            },
            execute: async (args, cwd) => {
                const command = String(args.command);
                const effectiveCwd = typeof args.cwd === "string" ? args.cwd : cwd;
                return hands.runCommand(command, effectiveCwd);
            },
        });
        this.registerTool({
            name: "list_skills",
            description: "Discover available workspace skill manifests (SkillsIngestor)",
            execute: async (_args, cwd) => {
                return this.skillsIngestor.discoverSkills(cwd);
            },
        });
        this.registerTool({
            name: "search_memory",
            description: "Search long-term agent memories & Knowledge Items (SessionMemoryStore)",
            parameters: {
                query: { type: "string", required: true },
            },
            execute: async (args) => {
                if (!this.memoryStore)
                    return [];
                const query = String(args.query ?? "");
                return this.memoryStore.searchMemories(query);
            },
        });
        this.registerTool({
            name: "save_memory",
            description: "Save a persistent fact or Knowledge Item (SessionMemoryStore)",
            parameters: {
                key: { type: "string", required: true },
                value: { type: "string", required: true },
            },
            execute: async (args) => {
                if (!this.memoryStore)
                    return { success: false, reason: "No memory store configured" };
                const key = String(args.key);
                const value = String(args.value);
                const category = args.category ?? "fact";
                const entry = this.memoryStore.saveMemory(key, value, category);
                return { success: true, entry };
            },
        });
        this.registerTool({
            name: "search_symbols",
            description: "Search AST code symbols (classes, functions, interfaces, types) in workspace (Eyes)",
            parameters: {
                query: { type: "string", required: true, description: "Symbol name or substring to match" },
            },
            execute: async (args, cwd) => {
                const query = String(args.query);
                const searchPath = typeof args.path === "string" ? args.path : cwd;
                const astEyes = this.eyes;
                return astEyes.searchSymbols ? astEyes.searchSymbols(searchPath, query) : [];
            },
        });
        this.registerTool({
            name: "audit_symbols",
            description: "Audit workspace orphan zombie symbols and module coupling metrics (ModuleDecomposer)",
            execute: async (_args, cwd) => {
                return this.moduleDecomposer.auditZombieSymbols(cwd, this.eyes);
            },
        });
        this.registerTool({
            name: "audit_integrity",
            description: "Audit workspace environmental leases, write access, and forensic healing (StabilityDoctor)",
            execute: async (_args, cwd) => {
                return this.stabilityDoctor.auditEnvironment(cwd, this.eyes);
            },
        });
        if (this.skillTreeToolSuite) {
            for (const tool of this.skillTreeToolSuite.getTools()) {
                this.registerTool(tool);
            }
        }
        if (this.soulToolSuite) {
            for (const tool of this.soulToolSuite.getTools()) {
                this.registerTool(tool);
            }
        }
        if (this.swarmToolSuite) {
            for (const tool of this.swarmToolSuite.getTools()) {
                this.registerTool(tool);
            }
        }
        if (this.cronToolSuite) {
            for (const tool of this.cronToolSuite.getTools()) {
                this.registerTool(tool);
            }
        }
        if (this.cdpToolSuite) {
            for (const tool of this.cdpToolSuite.getTools()) {
                this.registerTool(tool);
            }
        }
        if (this.credentialToolSuite) {
            for (const tool of this.credentialToolSuite.getTools()) {
                this.registerTool(tool);
            }
        }
        if (this.gatewayToolSuite) {
            for (const tool of this.gatewayToolSuite.getTools()) {
                this.registerTool(tool);
            }
        }
        if (this.compressionToolSuite) {
            for (const tool of this.compressionToolSuite.getTools()) {
                this.registerTool(tool);
            }
        }
        if (this.searchToolSuite) {
            for (const tool of this.searchToolSuite.getTools()) {
                this.registerTool(tool);
            }
        }
        if (this.environmentToolSuite) {
            for (const tool of this.environmentToolSuite.getTools()) {
                this.registerTool(tool);
            }
        }
        if (this.faultDiagnosticToolSuite) {
            for (const tool of this.faultDiagnosticToolSuite.getTools()) {
                this.registerTool(tool);
            }
        }
        if (this.acpToolSuite) {
            for (const tool of this.acpToolSuite.getTools()) {
                this.registerTool(tool);
            }
        }
        if (this.mcpClientToolSuite) {
            for (const tool of this.mcpClientToolSuite.getTools()) {
                this.registerTool(tool);
            }
        }
        if (this.processToolSuite) {
            for (const tool of this.processToolSuite.getTools()) {
                this.registerTool(tool);
            }
        }
        if (this.arbiterToolSuite) {
            for (const tool of this.arbiterToolSuite.getTools()) {
                this.registerTool(tool);
            }
        }
        if (this.learningCuratorToolSuite) {
            for (const tool of this.learningCuratorToolSuite.getTools()) {
                this.registerTool(tool);
            }
        }
        if (this.fileMutationToolSuite) {
            for (const tool of this.fileMutationToolSuite.getTools()) {
                this.registerTool(tool);
            }
        }
        if (this.lspCodeIntelligenceToolSuite) {
            for (const tool of this.lspCodeIntelligenceToolSuite.getTools()) {
                this.registerTool(tool);
            }
        }
        if (this.voiceSpeechToolSuite) {
            for (const tool of this.voiceSpeechToolSuite.getTools()) {
                this.registerTool(tool);
            }
        }
        if (this.multimodalVisionToolSuite) {
            for (const tool of this.multimodalVisionToolSuite.getTools()) {
                this.registerTool(tool);
            }
        }
        if (this.kanbanOrchestrationToolSuite) {
            for (const tool of this.kanbanOrchestrationToolSuite.getTools()) {
                this.registerTool(tool);
            }
        }
        if (this.webIntelligenceToolSuite) {
            for (const tool of this.webIntelligenceToolSuite.getTools()) {
                this.registerTool(tool);
            }
        }
        if (this.codeExecutionToolSuite) {
            for (const tool of this.codeExecutionToolSuite.getTools()) {
                this.registerTool(tool);
            }
        }
        if (this.batchEvaluationToolSuite) {
            for (const tool of this.batchEvaluationToolSuite.getTools()) {
                this.registerTool(tool);
            }
        }
        if (this.clarifyInquiryToolSuite) {
            for (const tool of this.clarifyInquiryToolSuite.getTools()) {
                this.registerTool(tool);
            }
        }
        if (this.threatFirewallToolSuite) {
            for (const tool of this.threatFirewallToolSuite.getTools()) {
                this.registerTool(tool);
            }
        }
        if (this.checkpointKernelToolSuite) {
            for (const tool of this.checkpointKernelToolSuite.getTools()) {
                this.registerTool(tool);
            }
        }
        if (this.computerUseToolSuite) {
            for (const tool of this.computerUseToolSuite.getTools()) {
                this.registerTool(tool);
            }
        }
        if (this.skillsHubToolSuite) {
            for (const tool of this.skillsHubToolSuite.getTools()) {
                this.registerTool(tool);
            }
        }
        if (this.costGovernanceToolSuite) {
            for (const tool of this.costGovernanceToolSuite.getTools()) {
                this.registerTool(tool);
            }
        }
        if (this.toolDisclosureToolSuite) {
            for (const tool of this.toolDisclosureToolSuite.getTools()) {
                this.registerTool(tool);
            }
        }
        if (this.verificationEvidenceToolSuite) {
            for (const tool of this.verificationEvidenceToolSuite.getTools()) {
                this.registerTool(tool);
            }
        }
        if (this.promptCacheToolSuite) {
            for (const tool of this.promptCacheToolSuite.getTools()) {
                this.registerTool(tool);
            }
        }
        if (this.toolExecutionGuardToolSuite) {
            for (const tool of this.toolExecutionGuardToolSuite.getTools()) {
                this.registerTool(tool);
            }
        }
        if (this.secretRedactionToolSuite) {
            for (const tool of this.secretRedactionToolSuite.getTools()) {
                this.registerTool(tool);
            }
        }
        if (this.backgroundReviewToolSuite) {
            for (const tool of this.backgroundReviewToolSuite.getTools()) {
                this.registerTool(tool);
            }
        }
        if (this.diagnosticDoctorToolSuite) {
            for (const tool of this.diagnosticDoctorToolSuite.getTools()) {
                this.registerTool(tool);
            }
        }
        if (this.identityFederationToolSuite) {
            for (const tool of this.identityFederationToolSuite.getTools()) {
                this.registerTool(tool);
            }
        }
        if (this.sessionArchiveToolSuite) {
            for (const tool of this.sessionArchiveToolSuite.getTools()) {
                this.registerTool(tool);
            }
        }
        if (this.terminalSkinToolSuite) {
            for (const tool of this.terminalSkinToolSuite.getTools()) {
                this.registerTool(tool);
            }
        }
        if (this.auxiliaryRouterToolSuite) {
            for (const tool of this.auxiliaryRouterToolSuite.getTools()) {
                this.registerTool(tool);
            }
        }
        if (this.reasoningToolSuite) {
            for (const tool of this.reasoningToolSuite.getTools()) {
                this.registerTool(tool);
            }
        }
        if (this.fuzzyMatcherToolSuite) {
            for (const tool of this.fuzzyMatcherToolSuite.getTools()) {
                this.registerTool(tool);
            }
        }
        if (this.titleInsightsToolSuite) {
            for (const tool of this.titleInsightsToolSuite.getTools()) {
                this.registerTool(tool);
            }
        }
        if (this.heredocTerminalToolSuite) {
            for (const tool of this.heredocTerminalToolSuite.getTools()) {
                this.registerTool(tool);
            }
        }
        if (this.stealthBrowserToolSuite) {
            for (const tool of this.stealthBrowserToolSuite.getTools()) {
                this.registerTool(tool);
            }
        }
        if (this.skillsSyncToolSuite) {
            for (const tool of this.skillsSyncToolSuite.getTools()) {
                this.registerTool(tool);
            }
        }
        if (this.preflightToolSuite) {
            for (const tool of this.preflightToolSuite.getTools()) {
                this.registerTool(tool);
            }
        }
        if (this.audioContainerToolSuite) {
            for (const tool of this.audioContainerToolSuite.getTools()) {
                this.registerTool(tool);
            }
        }
        if (this.speechNormalizerToolSuite) {
            for (const tool of this.speechNormalizerToolSuite.getTools()) {
                this.registerTool(tool);
            }
        }
        if (this.docExtractorToolSuite) {
            for (const tool of this.docExtractorToolSuite.getTools()) {
                this.registerTool(tool);
            }
        }
        if (this.spillVaultToolSuite) {
            for (const tool of this.spillVaultToolSuite.getTools()) {
                this.registerTool(tool);
            }
        }
        if (this.urlSafetyToolSuite) {
            for (const tool of this.urlSafetyToolSuite.getTools()) {
                this.registerTool(tool);
            }
        }
        if (this.v4aPatchToolSuite) {
            for (const tool of this.v4aPatchToolSuite.getTools()) {
                this.registerTool(tool);
            }
        }
        if (this.websitePolicyToolSuite) {
            for (const tool of this.websitePolicyToolSuite.getTools()) {
                this.registerTool(tool);
            }
        }
        if (this.wakeWordToolSuite) {
            for (const tool of this.wakeWordToolSuite.getTools()) {
                this.registerTool(tool);
            }
        }
        if (this.mediaSourceToolSuite) {
            for (const tool of this.mediaSourceToolSuite.getTools()) {
                this.registerTool(tool);
            }
        }
        if (this.worktreeToolSuite) {
            for (const tool of this.worktreeToolSuite.getTools()) {
                this.registerTool(tool);
            }
        }
        if (this.transcriptionToolSuite) {
            for (const tool of this.transcriptionToolSuite.getTools()) {
                this.registerTool(tool);
            }
        }
        if (this.deadlineToolSuite) {
            for (const tool of this.deadlineToolSuite.getTools()) {
                this.registerTool(tool);
            }
        }
        if (this.fileSafetyToolSuite) {
            for (const tool of this.fileSafetyToolSuite.getTools()) {
                this.registerTool(tool);
            }
        }
        if (this.contextBreakdownToolSuite) {
            for (const tool of this.contextBreakdownToolSuite.getTools()) {
                this.registerTool(tool);
            }
        }
        if (this.osvScannerToolSuite) {
            for (const tool of this.osvScannerToolSuite.getTools()) {
                this.registerTool(tool);
            }
        }
        if (this.subdirHintsToolSuite) {
            for (const tool of this.subdirHintsToolSuite.getTools()) {
                this.registerTool(tool);
            }
        }
        if (this.streamDiagToolSuite) {
            for (const tool of this.streamDiagToolSuite.getTools()) {
                this.registerTool(tool);
            }
        }
        if (this.turnRetryToolSuite) {
            for (const tool of this.turnRetryToolSuite.getTools()) {
                this.registerTool(tool);
            }
        }
        if (this.billingUsageToolSuite) {
            for (const tool of this.billingUsageToolSuite.getTools()) {
                this.registerTool(tool);
            }
        }
        if (this.threadContextToolSuite) {
            for (const tool of this.threadContextToolSuite.getTools()) {
                this.registerTool(tool);
            }
        }
        if (this.envProbeToolSuite) {
            for (const tool of this.envProbeToolSuite.getTools()) {
                this.registerTool(tool);
            }
        }
        if (this.skillLinterToolSuite) {
            for (const tool of this.skillLinterToolSuite.getTools()) {
                this.registerTool(tool);
            }
        }
        if (this.terminalCleanerToolSuite) {
            for (const tool of this.terminalCleanerToolSuite.getTools()) {
                this.registerTool(tool);
            }
        }
        if (this.streamingScrubberToolSuite) {
            for (const tool of this.streamingScrubberToolSuite.getTools()) {
                this.registerTool(tool);
            }
        }
        if (this.selfRepoGuardToolSuite) {
            for (const tool of this.selfRepoGuardToolSuite.getTools()) {
                this.registerTool(tool);
            }
        }
        if (this.schemaSanitizerToolSuite) {
            for (const tool of this.schemaSanitizerToolSuite.getTools()) {
                this.registerTool(tool);
            }
        }
        if (this.nousPortalToolSuite) {
            for (const tool of this.nousPortalToolSuite.getTools()) {
                this.registerTool(tool);
            }
        }
        if (this.goalToolSuite) {
            for (const tool of this.goalToolSuite.getTools()) {
                this.registerTool(tool);
            }
        }
        if (this.profileToolSuite) {
            for (const tool of this.profileToolSuite.getTools()) {
                this.registerTool(tool);
            }
        }
        if (this.databaseToolSuite) {
            for (const tool of this.databaseToolSuite.getTools()) {
                this.registerTool(tool);
            }
        }
        if (this.walletToolSuite) {
            for (const tool of this.walletToolSuite.getTools()) {
                this.registerTool(tool);
            }
        }
        if (this.emailToolSuite) {
            for (const tool of this.emailToolSuite.getTools()) {
                this.registerTool(tool);
            }
        }
        if (this.otlpToolSuite) {
            for (const tool of this.otlpToolSuite.getTools()) {
                this.registerTool(tool);
            }
        }
        if (this.daemonToolSuite) {
            for (const tool of this.daemonToolSuite.getTools()) {
                this.registerTool(tool);
            }
        }
    }
}
export { ValidatingToolRegistry as ToolRegistry };
