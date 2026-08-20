import SwiftUI

/// Modal displaying detailed technical specs and pricing for curated models.
public struct ModelCatalogModalView: View {
    let onClose: () -> Void
    @Environment(\.colorScheme) private var colorScheme

    public var body: some View {
        VStack(alignment: .leading, spacing: 16) {
            // Header
            HStack {
                HStack(spacing: 8) {
                    Image(systemName: "cpu")
                        .font(.system(size: 18, weight: .bold))
                        .foregroundColor(LumiTheme.chatGptGreen)
                    Text("Curated Model Catalog & Specifications")
                        .font(.system(size: 16, weight: .semibold))
                        .foregroundColor(LumiTheme.textPrimary(for: colorScheme))
                }

                Spacer()

                Button(action: onClose) {
                    Image(systemName: "xmark.circle.fill")
                        .font(.system(size: 16))
                        .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                }
                .buttonStyle(.plain)
            }

            Divider().opacity(0.4)

            // Models List
            ScrollView {
                VStack(spacing: 12) {
                    ForEach(ModelProviderService.coreCodexModels) { model in
                        VStack(alignment: .leading, spacing: 6) {
                            HStack {
                                Text(model.name)
                                    .font(.system(size: 14, weight: .semibold))
                                    .foregroundColor(LumiTheme.textPrimary(for: colorScheme))

                                Text(model.provider.displayName)
                                    .font(.system(size: 10, weight: .medium))
                                    .foregroundColor(LumiTheme.chatGptGreen)
                                    .padding(.horizontal, 6)
                                    .padding(.vertical, 2)
                                    .background(Capsule().fill(LumiTheme.chatGptGreen.opacity(0.12)))

                                Spacer()

                                Text(model.contextFormatted)
                                    .font(.system(size: 11, weight: .semibold, design: .monospaced))
                                    .foregroundColor(LumiTheme.lumiAmber)
                            }

                            Text(model.description)
                                .font(.system(size: 12))
                                .foregroundColor(LumiTheme.textSecondary(for: colorScheme))

                            HStack(spacing: 12) {
                                Label("Max Output: \(model.maxOutputTokens / 1000)k", systemImage: "arrow.up.forward.app")
                                if model.supportsReasoning {
                                    Label("Reasoning: Enabled", systemImage: "brain")
                                }
                                if model.supportsVision {
                                    Label("Vision: Supported", systemImage: "eye")
                                }
                            }
                            .font(.system(size: 10))
                            .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                        }
                        .padding(12)
                        .background(
                            RoundedRectangle(cornerRadius: 10, style: .continuous)
                                .fill(colorScheme == .dark ? Color.white.opacity(0.04) : Color.black.opacity(0.02))
                        )
                        .overlay(
                            RoundedRectangle(cornerRadius: 10, style: .continuous)
                                .stroke(LumiTheme.border(for: colorScheme), lineWidth: 0.6)
                        )
                    }
                }
            }
            .frame(maxHeight: 380)

            Divider().opacity(0.4)

            HStack {
                Spacer()
                Button("Close", action: onClose)
                    .keyboardShortcut(.defaultAction)
            }
        }
        .padding(20)
        .frame(width: 560)
        .background(colorScheme == .dark ? Color(red: 0.12, green: 0.12, blue: 0.14) : Color.white)
    }
}
