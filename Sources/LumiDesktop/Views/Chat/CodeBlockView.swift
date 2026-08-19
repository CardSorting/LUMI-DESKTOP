import SwiftUI
import AppKit

/// Renders a syntax-styled code block with language indicator and 1-click clipboard copy.
public struct CodeBlockView: View {
    let language: String
    let code: String
    
    @State private var isCopied: Bool = false
    @Environment(\.colorScheme) private var colorScheme

    public init(language: String, code: String) {
        self.language = language.isEmpty ? "text" : language
        self.code = code
    }

    public var body: some View {
        VStack(alignment: .leading, spacing: 0) {
            // Header Bar
            HStack {
                HStack(spacing: 6) {
                    Circle()
                        .fill(Color.red.opacity(0.7))
                        .frame(width: 8, height: 8)
                    Circle()
                        .fill(Color.yellow.opacity(0.7))
                        .frame(width: 8, height: 8)
                    Circle()
                        .fill(Color.green.opacity(0.7))
                        .frame(width: 8, height: 8)
                    
                    Text(language.lowercased())
                        .font(.system(size: 11, weight: .semibold, design: .monospaced))
                        .foregroundColor(colorScheme == .dark ? Color(white: 0.7) : Color(white: 0.4))
                        .padding(.leading, 4)
                }

                Spacer()

                Button(action: copyToClipboard) {
                    HStack(spacing: 4) {
                        Image(systemName: isCopied ? "checkmark" : "doc.on.doc")
                            .font(.system(size: 11, weight: .medium))
                        Text(isCopied ? "Copied!" : "Copy")
                            .font(.system(size: 11, weight: .medium))
                    }
                    .foregroundColor(isCopied ? LumiTheme.chatGptGreen : (colorScheme == .dark ? Color(white: 0.75) : Color(white: 0.45)))
                    .padding(.horizontal, 8)
                    .padding(.vertical, 4)
                    .background(
                        RoundedRectangle(cornerRadius: 6, style: .continuous)
                            .fill(colorScheme == .dark ? Color.white.opacity(0.08) : Color.black.opacity(0.05))
                    )
                }
                .buttonStyle(.plain)
            }
            .padding(.horizontal, 12)
            .padding(.vertical, 8)
            .background(colorScheme == .dark ? Color(red: 0.12, green: 0.12, blue: 0.14) : Color(red: 0.90, green: 0.90, blue: 0.92))

            Divider()
                .opacity(0.3)

            // Code Content
            ScrollView(.horizontal, showsIndicators: true) {
                Text(code)
                    .font(.system(size: 12.5, weight: .regular, design: .monospaced))
                    .foregroundColor(colorScheme == .dark ? Color(red: 0.90, green: 0.92, blue: 0.95) : Color(red: 0.15, green: 0.15, blue: 0.18))
                    .padding(12)
                    .frame(maxWidth: .infinity, alignment: .leading)
                    .textSelection(.enabled)
            }
            .background(colorScheme == .dark ? Color(red: 0.08, green: 0.08, blue: 0.09) : Color(red: 0.96, green: 0.96, blue: 0.97))
        }
        .clipShape(RoundedRectangle(cornerRadius: 10, style: .continuous))
        .overlay(
            RoundedRectangle(cornerRadius: 10, style: .continuous)
                .stroke(LumiTheme.border(for: colorScheme), lineWidth: 0.8)
        )
        .padding(.vertical, 4)
    }

    private func copyToClipboard() {
        NSPasteboard.general.clearContents()
        NSPasteboard.general.setString(code, forType: .string)
        
        withAnimation(LumiTheme.quickSpring) {
            isCopied = true
        }
        DispatchQueue.main.asyncAfter(deadline: .now() + 2.0) {
            withAnimation(LumiTheme.quickSpring) {
                isCopied = false
            }
        }
    }
}
