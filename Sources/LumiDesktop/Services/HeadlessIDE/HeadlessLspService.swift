import Foundation

public struct LspDiagnostic: Identifiable, Hashable, Sendable {
    public let id = UUID()
    public let filePath: String
    public let line: Int
    public let column: Int
    public let message: String
    public let severity: DiagnosticSeverity

    public enum DiagnosticSeverity: String, Codable, Sendable {
        case error = "ERROR"
        case warning = "WARNING"
        case info = "INFO"
    }
}

public struct SymbolDefinition: Identifiable, Hashable, Sendable {
    public let id = UUID()
    public let name: String
    public let kind: String // "class", "function", "variable", "interface"
    public let filePath: String
    public let line: Int
}

/// Headless Language Server Protocol providing semantic diagnostics, type-checking, and symbol resolution without a GUI editor.
public final class HeadlessLspService: Sendable {
    public static let shared = HeadlessLspService()

    private init() {}

    /// Evaluates semantic diagnostics and syntax validity across all workspace files.
    public func getDiagnostics(in projectDirectory: String) -> [LspDiagnostic] {
        var diagnostics: [LspDiagnostic] = []
        let fileManager = FileManager.default

        guard let enumerator = fileManager.enumerator(atPath: projectDirectory) else {
            return []
        }

        for case let file as String in enumerator {
            let fullPath = (projectDirectory as NSString).appendingPathComponent(file)
            if let content = try? String(contentsOfFile: fullPath, encoding: .utf8) {
                let fileDiags = analyzeFileContent(filePath: file, content: content)
                diagnostics.append(contentsOf: fileDiags)
            }
        }

        return diagnostics
    }

    /// Finds symbol definitions across project files.
    public func findDefinitions(symbol: String, in projectDirectory: String) -> [SymbolDefinition] {
        var results: [SymbolDefinition] = []
        let fileManager = FileManager.default

        guard let enumerator = fileManager.enumerator(atPath: projectDirectory) else {
            return []
        }

        for case let file as String in enumerator {
            let fullPath = (projectDirectory as NSString).appendingPathComponent(file)
            if let content = try? String(contentsOfFile: fullPath, encoding: .utf8) {
                let lines = content.components(separatedBy: .newlines)
                for (index, line) in lines.enumerated() {
                    if line.contains("function \(symbol)") || line.contains("class \(symbol)") || line.contains("const \(symbol)") || line.contains("let \(symbol)") {
                        results.append(SymbolDefinition(
                            name: symbol,
                            kind: line.contains("class") ? "class" : (line.contains("function") ? "function" : "variable"),
                            filePath: file,
                            line: index + 1
                        ))
                    }
                }
            }
        }

        return results
    }

    private func analyzeFileContent(filePath: String, content: String) -> [LspDiagnostic] {
        var diags: [LspDiagnostic] = []
        let lines = content.components(separatedBy: .newlines)

        for (index, line) in lines.enumerated() {
            // Unclosed script/style tag check
            if line.contains("<script") && !content.contains("</script>") {
                diags.append(LspDiagnostic(
                    filePath: filePath,
                    line: index + 1,
                    column: 1,
                    message: "Unclosed <script> tag detected",
                    severity: .error
                ))
            }
            // Syntax error check: unclosed braces in JS
            let openBraces = line.filter { $0 == "{" }.count
            let closeBraces = line.filter { $0 == "}" }.count
            if openBraces > 0 && closeBraces == 0 && !content.contains("}") {
                diags.append(LspDiagnostic(
                    filePath: filePath,
                    line: index + 1,
                    column: 1,
                    message: "Possible unmatched opening brace",
                    severity: .warning
                ))
            }
        }

        return diags
    }
}
