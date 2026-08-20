import SwiftUI

/// Elegant Model Browser and Codex Engine Inspector.
public struct AdvancedModelBrowserModal: View {
    let onClose: () -> Void
    var onSelectModel: ((String) -> Void)? = nil

    @ObservedObject private var service = ModelProviderService.shared
    @ObservedObject private var authService = CodexAuthService.shared
    @Environment(\.colorScheme) private var colorScheme

    @State private var searchQuery: String = ""
    @State private var inspectedModel: LumiModel? = nil

    public init(onClose: @escaping () -> Void, onSelectModel: ((String) -> Void)? = nil) {
        self.onClose = onClose
        self.onSelectModel = onSelectModel
    }

    private var filteredModels: [LumiModel] {
        let all = ModelProviderService.coreCodexModels
        if searchQuery.isEmpty { return all }
        return all.filter {
            $0.name.localizedCaseInsensitiveContains(searchQuery) ||
            $0.id.localizedCaseInsensitiveContains(searchQuery) ||
            $0.description.localizedCaseInsensitiveContains(searchQuery)
        }
    }

    public var body: some View {
        VStack(spacing: 0) {
            // Header Bar
            headerBar

            Divider().opacity(0.3)

            // Search Bar
            HStack(spacing: 6) {
                Image(systemName: "magnifyingglass")
                    .font(.system(size: 12))
                    .foregroundColor(LumiTheme.textTertiary(for: colorScheme))

                TextField("Search OpenAI Codex models...", text: $searchQuery)
                    .textFieldStyle(.plain)
                    .font(.system(size: 12.5))

                if !searchQuery.isEmpty {
                    Button(action: { searchQuery = "" }) {
                        Image(systemName: "xmark.circle.fill")
                            .font(.system(size: 11))
                            .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                    }
                    .buttonStyle(.plain)
                }
            }
            .padding(.horizontal, 12)
            .padding(.vertical, 8)
            .background(colorScheme == .dark ? Color.white.opacity(0.04) : Color.black.opacity(0.02))

            Divider().opacity(0.3)

            // Main Split Content: Left List, Right Inspector
            HStack(spacing: 0) {
                // Models List
                ScrollView {
                    VStack(spacing: 8) {
                        ForEach(filteredModels) { model in
                            let isSelected = (inspectedModel?.id ?? service.activeModelId) == model.id
                            let isActive = service.activeModelId == model.id

                            Button(action: {
                                inspectedModel = model
                            }) {
                                HStack(spacing: 12) {
                                    VStack(alignment: .leading, spacing: 3) {
                                        HStack(spacing: 6) {
                                            Text(model.name)
                                                .font(.system(size: 13, weight: .semibold))
                                                .foregroundColor(LumiTheme.textPrimary(for: colorScheme))

                                            if isActive {
                                                Text("ACTIVE")
                                                    .font(.system(size: 9, weight: .bold))
                                                    .foregroundColor(.white)
                                                    .padding(.horizontal, 5)
                                                    .padding(.vertical, 1.5)
                                                    .background(Capsule().fill(LumiTheme.chatGptGreen))
                                            }
                                        }

                                        Text(model.id)
                                            .font(.system(size: 10.5, design: .monospaced))
                                            .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                                    }

                                    Spacer()

                                    Text(model.contextFormatted)
                                        .font(.system(size: 11, design: .monospaced))
                                        .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                                }
                                .padding(10)
                                .background(
                                    RoundedRectangle(cornerRadius: 8)
                                        .fill(isSelected ? LumiTheme.chatGptGreen.opacity(0.12) : (colorScheme == .dark ? Color.white.opacity(0.02) : Color.black.opacity(0.01)))
                                )
                                .overlay(
                                    RoundedRectangle(cornerRadius: 8)
                                        .stroke(isSelected ? LumiTheme.chatGptGreen : Color.clear, lineWidth: 1)
                                )
                            }
                            .buttonStyle(.plain)
                        }
                    }
                    .padding(12)
                }
                .frame(minWidth: 360)

                Divider().opacity(0.3)

                // Detailed Model Inspector Panel
                if let model = inspectedModel ?? ModelProviderService.coreCodexModels.first {
                    modelInspector(for: model)
                        .frame(width: 320)
                }
            }

            Divider().opacity(0.3)

            // Footer
            footerBar
        }
        .frame(width: 720, height: 520)
        .appleGlassModal(cornerRadius: 18)
        .onAppear {
            if inspectedModel == nil {
                inspectedModel = service.resolveModel(for: service.activeModelId)
            }
        }
    }

    private var headerBar: some View {
        HStack(spacing: 8) {
            Image(systemName: "cpu.fill")
                .font(.system(size: 16, weight: .bold))
                .foregroundColor(LumiTheme.chatGptGreen)

            Text("OpenAI Codex Model Catalog")
                .font(.system(size: 15, weight: .semibold))
                .foregroundColor(LumiTheme.textPrimary(for: colorScheme))

            Spacer()

            Button(action: onClose) {
                Image(systemName: "xmark.circle.fill")
                    .font(.system(size: 16))
                    .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
            }
            .buttonStyle(.plain)
        }
        .padding(.horizontal, 18)
        .padding(.vertical, 14)
    }

    private func modelInspector(for model: LumiModel) -> some View {
        VStack(alignment: .leading, spacing: 14) {
            VStack(alignment: .leading, spacing: 4) {
                Text(model.name)
                    .font(.system(size: 16, weight: .bold))
                    .foregroundColor(LumiTheme.textPrimary(for: colorScheme))

                Text(model.id)
                    .font(.system(size: 11, design: .monospaced))
                    .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
            }

            Text(model.description)
                .font(.system(size: 12))
                .foregroundColor(LumiTheme.textSecondary(for: colorScheme))

            Divider().opacity(0.2)

            VStack(alignment: .leading, spacing: 8) {
                Text("SPECIFICATIONS")
                    .font(.system(size: 10, weight: .bold))
                    .foregroundColor(LumiTheme.textTertiary(for: colorScheme))

                HStack {
                    Text("Context Window")
                        .font(.system(size: 11.5))
                        .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                    Spacer()
                    Text(model.contextFormatted)
                        .font(.system(size: 11.5, weight: .semibold, design: .monospaced))
                }

                HStack {
                    Text("Max Output")
                        .font(.system(size: 11.5))
                        .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                    Spacer()
                    Text("\(model.maxOutputTokens / 1000)k tokens")
                        .font(.system(size: 11.5, weight: .semibold, design: .monospaced))
                }

                HStack {
                    Text("Auth Type")
                        .font(.system(size: 11.5))
                        .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                    Spacer()
                    Text("OpenAI Codex OAuth")
                        .font(.system(size: 11.5, weight: .semibold))
                        .foregroundColor(LumiTheme.chatGptGreen)
                }
            }

            Spacer()

            Button(action: {
                service.activeModelId = model.id
                onSelectModel?(model.id)
                onClose()
            }) {
                HStack {
                    Spacer()
                    Text(service.activeModelId == model.id ? "Currently Active" : "Activate Model")
                        .font(.system(size: 12.5, weight: .semibold))
                    Spacer()
                }
                .padding(.vertical, 8)
                .background(
                    Capsule().fill(service.activeModelId == model.id ? Color.gray.opacity(0.3) : LumiTheme.chatGptGreen)
                )
                .foregroundColor(.white)
            }
            .buttonStyle(.plain)
            .disabled(service.activeModelId == model.id)
        }
        .padding(16)
        .background(colorScheme == .dark ? Color.white.opacity(0.02) : Color.black.opacity(0.015))
    }

    private var footerBar: some View {
        HStack {
            Text("OpenAI Codex OAuth lease active · \(authService.profile.email)")
                .font(.system(size: 11))
                .foregroundColor(LumiTheme.textTertiary(for: colorScheme))

            Spacer()

            Button("Done", action: onClose)
                .keyboardShortcut(.defaultAction)
        }
        .padding(.horizontal, 18)
        .padding(.vertical, 10)
    }
}
