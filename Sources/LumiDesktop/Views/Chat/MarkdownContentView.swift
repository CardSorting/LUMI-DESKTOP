import SwiftUI

public enum MarkdownSegment: Identifiable {
    case heading(level: Int, text: String)
    case codeBlock(language: String, code: String)
    case paragraph(text: String)
    case bulletItem(text: String)
    case numberedItem(index: String, text: String)
    case blockQuote(text: String)
    case divider
    
    public var id: String {
        switch self {
        case .heading(let l, let t): return "h-\(l)-\(t.hashValue)"
        case .codeBlock(let l, let c): return "code-\(l)-\(c.hashValue)"
        case .paragraph(let t): return "p-\(t.hashValue)"
        case .bulletItem(let t): return "bullet-\(t.hashValue)"
        case .numberedItem(let i, let t): return "num-\(i)-\(t.hashValue)"
        case .blockQuote(let t): return "quote-\(t.hashValue)"
        case .divider: return "hr-\(UUID().uuidString)"
        }
    }
}

/// Renders markdown text into native SwiftUI views including code blocks, lists, and headings.
public struct MarkdownContentView: View {
    let rawMarkdown: String
    @Environment(\.colorScheme) private var colorScheme

    public init(_ rawMarkdown: String) {
        self.rawMarkdown = rawMarkdown
    }

    public var body: some View {
        let segments = parseSegments(from: rawMarkdown)

        VStack(alignment: .leading, spacing: 10) {
            ForEach(segments) { segment in
                switch segment {
                case .heading(let level, let text):
                    renderHeading(level: level, text: text)

                case .codeBlock(let language, let code):
                    CodeBlockView(language: language, code: code)

                case .paragraph(let text):
                    renderFormattedText(text)

                case .bulletItem(let text):
                    HStack(alignment: .top, spacing: 8) {
                        Text("•")
                            .font(.system(size: 14, weight: .bold))
                            .foregroundColor(LumiTheme.chatGptGreen)
                            .padding(.top, 1)
                        renderFormattedText(text)
                    }
                    .padding(.leading, 6)

                case .numberedItem(let index, let text):
                    HStack(alignment: .top, spacing: 6) {
                        Text("\(index).")
                            .font(.system(size: 13, weight: .semibold, design: .monospaced))
                            .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                            .frame(width: 22, alignment: .trailing)
                        renderFormattedText(text)
                    }

                case .blockQuote(let text):
                    HStack(alignment: .top, spacing: 10) {
                        Rectangle()
                            .fill(LumiTheme.chatGptGreen)
                            .frame(width: 3)
                            .cornerRadius(1.5)
                        renderFormattedText(text)
                            .italic()
                            .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                    }
                    .padding(.vertical, 2)

                case .divider:
                    Divider()
                        .padding(.vertical, 4)
                }
            }
        }
        .textSelection(.enabled)
    }

    @ViewBuilder
    private func renderHeading(level: Int, text: String) -> some View {
        let fontSize: CGFloat = level == 1 ? 20 : (level == 2 ? 17 : 15)
        let weight: Font.Weight = level == 1 ? .bold : .semibold

        Text(LocalizedStringKey(text))
            .font(.system(size: fontSize, weight: weight))
            .foregroundColor(LumiTheme.textPrimary(for: colorScheme))
            .padding(.top, level == 1 ? 6 : 4)
            .padding(.bottom, 2)
    }

    @ViewBuilder
    private func renderFormattedText(_ text: String) -> some View {
        Text(LocalizedStringKey(text))
            .font(.system(size: 14, weight: .regular))
            .lineSpacing(4)
            .foregroundColor(LumiTheme.textPrimary(for: colorScheme))
    }

    private func parseSegments(from input: String) -> [MarkdownSegment] {
        var segments: [MarkdownSegment] = []
        let lines = input.components(separatedBy: .newlines)
        var inCodeBlock = false
        var currentCodeLang = ""
        var currentCodeLines: [String] = []

        var currentParagraph: [String] = []

        let flushParagraph = {
            if !currentParagraph.isEmpty {
                let joined = currentParagraph.joined(separator: " ").trimmingCharacters(in: .whitespacesAndNewlines)
                if !joined.isEmpty {
                    segments.append(.paragraph(text: joined))
                }
                currentParagraph.removeAll()
            }
        }

        for line in lines {
            let trimmed = line.trimmingCharacters(in: .whitespaces)

            if trimmed.hasPrefix("```") {
                if inCodeBlock {
                    // Close code block
                    segments.append(.codeBlock(language: currentCodeLang, code: currentCodeLines.joined(separator: "\n")))
                    currentCodeLines.removeAll()
                    currentCodeLang = ""
                    inCodeBlock = false
                } else {
                    flushParagraph()
                    inCodeBlock = true
                    currentCodeLang = String(trimmed.dropFirst(3)).trimmingCharacters(in: .whitespaces)
                }
                continue
            }

            if inCodeBlock {
                currentCodeLines.append(line)
                continue
            }

            if trimmed.isEmpty {
                flushParagraph()
                continue
            }

            if trimmed == "---" || trimmed == "***" || trimmed == "___" {
                flushParagraph()
                segments.append(.divider)
                continue
            }

            if trimmed.hasPrefix("### ") {
                flushParagraph()
                segments.append(.heading(level: 3, text: String(trimmed.dropFirst(4))))
            } else if trimmed.hasPrefix("## ") {
                flushParagraph()
                segments.append(.heading(level: 2, text: String(trimmed.dropFirst(3))))
            } else if trimmed.hasPrefix("# ") {
                flushParagraph()
                segments.append(.heading(level: 1, text: String(trimmed.dropFirst(2))))
            } else if trimmed.hasPrefix("- ") || trimmed.hasPrefix("* ") {
                flushParagraph()
                segments.append(.bulletItem(text: String(trimmed.dropFirst(2))))
            } else if let match = trimmed.range(of: "^[0-9]+\\.\\s+", options: .regularExpression) {
                flushParagraph()
                let num = trimmed[match].trimmingCharacters(in: .punctuationCharacters.union(.whitespaces))
                let content = String(trimmed[match.upperBound...])
                segments.append(.numberedItem(index: num, text: content))
            } else if trimmed.hasPrefix("> ") {
                flushParagraph()
                segments.append(.blockQuote(text: String(trimmed.dropFirst(2))))
            } else {
                currentParagraph.append(trimmed)
            }
        }

        flushParagraph()

        if inCodeBlock && !currentCodeLines.isEmpty {
            segments.append(.codeBlock(language: currentCodeLang, code: currentCodeLines.joined(separator: "\n")))
        }

        return segments
    }
}
