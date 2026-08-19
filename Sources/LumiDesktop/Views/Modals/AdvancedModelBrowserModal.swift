import SwiftUI

/// Full-featured, interactive Model Browser and Provider Manager (inspired by codemarie-new).
public struct AdvancedModelBrowserModal: View {
    let onClose: () -> Void
    var onSelectModel: ((String) -> Void)? = nil

    @ObservedObject private var service = ModelProviderService.shared
    @Environment(\.colorScheme) private var colorScheme

    @State private var searchQuery: String = ""
    @State private var selectedCategory: ModelCategory = .recommended
    @State private var selectedProviderFilter: ModelProviderId? = nil
    @State private var inspectedModel: LumiModel? = nil

    public init(onClose: @escaping () -> Void, onSelectModel: ((String) -> Void)? = nil) {
        self.onClose = onClose
        self.onSelectModel = onSelectModel
    }

    public var body: some View {
        VStack(spacing: 0) {
            // Header Bar
            headerBar

            Divider().opacity(0.3)

            // Search and Category Tabs
            VStack(spacing: 10) {
                searchAndSyncBar
                categoryFilterTabs
                providerFilterChips
            }
            .padding(.horizontal, 18)
            .padding(.top, 12)
            .padding(.bottom, 8)
            .background(colorScheme == .dark ? Color.white.opacity(0.02) : Color.black.opacity(0.015))

            Divider().opacity(0.3)

            // Main Split Content: Left List, Right Inspector
            HStack(spacing: 0) {
                // Models List
                modelsListView
                    .frame(minWidth: 420)

                Divider().opacity(0.3)

                // Detailed Model Inspector Panel
                modelInspectorPanel
                    .frame(width: 320)
            }

            Divider().opacity(0.3)

            // Footer
            footerBar
        }
        .frame(width: 820, height: 640)
        .background(colorScheme == .dark ? Color(red: 0.12, green: 0.12, blue: 0.14) : Color.white)
        .onAppear {
            if inspectedModel == nil {
                inspectedModel = service.resolveModel(for: service.activeModelId)
            }
        }
    }

    // MARK: - Header Bar
    private var headerBar: some View {
        HStack(spacing: 8) {
            Image(systemName: "cpu.fill")
                .font(.system(size: 16, weight: .bold))
                .foregroundColor(LumiTheme.chatGptGreen)

            Text("Model Browser & Frontier Catalog")
                .font(.system(size: 15, weight: .semibold))
                .foregroundColor(LumiTheme.textPrimary(for: colorScheme))

            Text("(\(filteredModels.count) models)")
                .font(.system(size: 12, design: .monospaced))
                .foregroundColor(LumiTheme.textTertiary(for: colorScheme))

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

    // MARK: - Search & Sync Bar
    private var searchAndSyncBar: some View {
        HStack(spacing: 10) {
            HStack(spacing: 6) {
                Image(systemName: "magnifyingglass")
                    .font(.system(size: 12))
                    .foregroundColor(LumiTheme.textTertiary(for: colorScheme))

                TextField("Search models by name, provider, reasoning, or ID...", text: $searchQuery)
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
            .padding(.horizontal, 10)
            .padding(.vertical, 6)
            .background(
                RoundedRectangle(cornerRadius: 8)
                    .fill(colorScheme == .dark ? Color.white.opacity(0.06) : Color.black.opacity(0.04))
            )

            // OpenRouter Sync Button
            Button(action: {
                Task {
                    await service.refreshOpenRouterModels()
                }
            }) {
                HStack(spacing: 5) {
                    if service.isSyncingOpenRouter {
                        ProgressView().scaleEffect(0.5)
                    } else {
                        Image(systemName: "arrow.triangle.2.circlepath")
                            .font(.system(size: 11))
                    }
                    Text(service.isSyncingOpenRouter ? "Syncing..." : "Sync OpenRouter")
                        .font(.system(size: 11.5, weight: .medium))
                }
                .padding(.horizontal, 10)
                .padding(.vertical, 6)
                .background(
                    RoundedRectangle(cornerRadius: 8)
                        .fill(LumiTheme.chatGptGreen.opacity(0.12))
                )
                .foregroundColor(LumiTheme.chatGptGreen)
            }
            .buttonStyle(.plain)
            .disabled(service.isSyncingOpenRouter)
            .help("Fetch 300+ frontier models dynamically from OpenRouter")
        }
    }

    // MARK: - Category Filter Tabs
    private var categoryFilterTabs: some View {
        ScrollView(.horizontal, showsIndicators: false) {
            HStack(spacing: 6) {
                ForEach(ModelCategory.allCases) { cat in
                    Button(action: {
                        withAnimation(LumiTheme.quickSpring) {
                            selectedCategory = cat
                        }
                    }) {
                        HStack(spacing: 4) {
                            Image(systemName: cat.iconSystemName)
                                .font(.system(size: 10))
                            Text(cat.rawValue)
                                .font(.system(size: 11, weight: selectedCategory == cat ? .semibold : .medium))
                        }
                        .padding(.horizontal, 8)
                        .padding(.vertical, 4)
                        .background(
                            Capsule().fill(selectedCategory == cat ? LumiTheme.chatGptGreen : (colorScheme == .dark ? Color.white.opacity(0.05) : Color.black.opacity(0.03)))
                        )
                        .foregroundColor(selectedCategory == cat ? .white : LumiTheme.textSecondary(for: colorScheme))
                    }
                    .buttonStyle(.plain)
                }
            }
        }
    }

    // MARK: - Provider Filter Chips
    private var providerFilterChips: some View {
        ScrollView(.horizontal, showsIndicators: false) {
            HStack(spacing: 5) {
                Button(action: { selectedProviderFilter = nil }) {
                    Text("All Providers")
                        .font(.system(size: 10.5, weight: selectedProviderFilter == nil ? .bold : .medium))
                        .padding(.horizontal, 7)
                        .padding(.vertical, 2.5)
                        .background(
                            RoundedRectangle(cornerRadius: 5)
                                .fill(selectedProviderFilter == nil ? (colorScheme == .dark ? Color.white.opacity(0.12) : Color.black.opacity(0.08)) : Color.clear)
                        )
                        .foregroundColor(selectedProviderFilter == nil ? LumiTheme.textPrimary(for: colorScheme) : LumiTheme.textTertiary(for: colorScheme))
                }
                .buttonStyle(.plain)

                ForEach(ModelProviderId.allCases) { p in
                    Button(action: { selectedProviderFilter = p }) {
                        HStack(spacing: 3) {
                            Image(systemName: p.iconSystemName)
                                .font(.system(size: 8.5))
                            Text(p.displayName.components(separatedBy: " ").first ?? p.displayName)
                                .font(.system(size: 10.5, weight: selectedProviderFilter == p ? .bold : .medium))
                        }
                        .padding(.horizontal, 7)
                        .padding(.vertical, 2.5)
                        .background(
                            RoundedRectangle(cornerRadius: 5)
                                .fill(selectedProviderFilter == p ? Color(hex: p.brandColorHex).opacity(0.2) : Color.clear)
                        )
                        .foregroundColor(selectedProviderFilter == p ? Color(hex: p.brandColorHex) : LumiTheme.textSecondary(for: colorScheme))
                    }
                    .buttonStyle(.plain)
                }
            }
        }
    }

    // MARK: - Models List View
    private var modelsListView: some View {
        ScrollView {
            LazyVStack(spacing: 6) {
                if filteredModels.isEmpty {
                    VStack(spacing: 8) {
                        Image(systemName: "sparkle.magnifyingglass")
                            .font(.system(size: 28))
                            .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                        Text("No matching models found")
                            .font(.system(size: 13, weight: .semibold))
                            .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                        Text("Try adjusting your search query or provider filters.")
                            .font(.system(size: 11))
                            .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                    }
                    .padding(.top, 40)
                } else {
                    ForEach(filteredModels) { model in
                        modelRow(model)
                    }
                }
            }
            .padding(10)
        }
    }

    private func modelRow(_ model: LumiModel) -> some View {
        let isSelected = service.activeModelId == model.id
        let isInspected = inspectedModel?.id == model.id
        let isFav = service.isFavorite(modelId: model.id)

        return HStack(spacing: 10) {
            // Star Favorite Button
            Button(action: { service.toggleFavorite(modelId: model.id) }) {
                Image(systemName: isFav ? "star.fill" : "star")
                    .font(.system(size: 12))
                    .foregroundColor(isFav ? .yellow : LumiTheme.textTertiary(for: colorScheme))
            }
            .buttonStyle(.plain)

            // Model Details
            VStack(alignment: .leading, spacing: 3) {
                HStack(spacing: 6) {
                    Text(model.name)
                        .font(.system(size: 12.5, weight: .semibold))
                        .foregroundColor(LumiTheme.textPrimary(for: colorScheme))
                        .lineLimit(1)

                    if isSelected {
                        Text("ACTIVE")
                            .font(.system(size: 8.5, weight: .bold, design: .monospaced))
                            .foregroundColor(LumiTheme.chatGptGreen)
                            .padding(.horizontal, 5)
                            .padding(.vertical, 1.5)
                            .background(Capsule().fill(LumiTheme.chatGptGreen.opacity(0.18)))
                    }

                    if service.planModeModelId == model.id {
                        Text("PLAN")
                            .font(.system(size: 8.5, weight: .bold, design: .monospaced))
                            .foregroundColor(.purple)
                            .padding(.horizontal, 5)
                            .padding(.vertical, 1.5)
                            .background(Capsule().fill(Color.purple.opacity(0.15)))
                    }

                    if service.actModeModelId == model.id {
                        Text("ACT")
                            .font(.system(size: 8.5, weight: .bold, design: .monospaced))
                            .foregroundColor(.blue)
                            .padding(.horizontal, 5)
                            .padding(.vertical, 1.5)
                            .background(Capsule().fill(Color.blue.opacity(0.15)))
                    }
                }

                Text(model.id)
                    .font(.system(size: 10.5, design: .monospaced))
                    .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                    .lineLimit(1)

                // Capability Badges Row
                HStack(spacing: 8) {
                    Text(model.provider.displayName)
                        .font(.system(size: 9.5, weight: .medium))
                        .foregroundColor(Color(hex: model.provider.brandColorHex))

                    Text("·")
                        .foregroundColor(LumiTheme.textTertiary(for: colorScheme))

                    Text(model.contextFormatted)
                        .font(.system(size: 9.5, weight: .semibold, design: .monospaced))
                        .foregroundColor(LumiTheme.lumiAmber)

                    if model.supportsReasoning {
                        Text("·")
                            .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                        HStack(spacing: 2) {
                            Image(systemName: "brain")
                                .font(.system(size: 8.5))
                            Text("Thinking")
                                .font(.system(size: 9.5, weight: .medium))
                        }
                        .foregroundColor(.purple)
                    }

                    if model.supportsVision {
                        Text("·")
                            .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                        HStack(spacing: 2) {
                            Image(systemName: "eye")
                                .font(.system(size: 8.5))
                            Text("Vision")
                                .font(.system(size: 9.5, weight: .medium))
                        }
                        .foregroundColor(.blue)
                    }

                    Spacer()

                    Text(model.pricing.formattedSummary)
                        .font(.system(size: 9.5, design: .monospaced))
                        .foregroundColor(model.pricing.isFree ? .green : LumiTheme.textTertiary(for: colorScheme))
                }
            }

            Spacer()

            // Select Action
            Button(action: {
                service.activeModelId = model.id
                onSelectModel?(model.id)
            }) {
                Image(systemName: isSelected ? "checkmark.circle.fill" : "circle")
                    .font(.system(size: 14))
                    .foregroundColor(isSelected ? LumiTheme.chatGptGreen : LumiTheme.textTertiary(for: colorScheme))
            }
            .buttonStyle(.plain)
        }
        .padding(10)
        .background(
            RoundedRectangle(cornerRadius: 8)
                .fill(isInspected ? (colorScheme == .dark ? Color.white.opacity(0.08) : Color.black.opacity(0.05)) : (colorScheme == .dark ? Color.white.opacity(0.03) : Color.black.opacity(0.02)))
        )
        .overlay(
            RoundedRectangle(cornerRadius: 8)
                .stroke(isInspected ? LumiTheme.chatGptGreen.opacity(0.7) : Color.clear, lineWidth: 1)
        )
        .contentShape(Rectangle())
        .onTapGesture {
            inspectedModel = model
        }
    }

    // MARK: - Detailed Model Inspector Panel
    private var modelInspectorPanel: some View {
        ScrollView {
            if let model = inspectedModel {
                VStack(alignment: .leading, spacing: 14) {
                    // Header
                    VStack(alignment: .leading, spacing: 4) {
                        HStack {
                            Image(systemName: model.provider.iconSystemName)
                                .foregroundColor(Color(hex: model.provider.brandColorHex))
                            Text(model.provider.displayName)
                                .font(.system(size: 11, weight: .bold))
                                .foregroundColor(Color(hex: model.provider.brandColorHex))
                            Spacer()
                        }

                        Text(model.name)
                            .font(.system(size: 16, weight: .bold))
                            .foregroundColor(LumiTheme.textPrimary(for: colorScheme))

                        Text(model.id)
                            .font(.system(size: 11, design: .monospaced))
                            .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                            .textSelection(.enabled)
                    }

                    Divider().opacity(0.2)

                    // Description
                    Text(model.description)
                        .font(.system(size: 11.5))
                        .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                        .lineSpacing(2)

                    Divider().opacity(0.2)

                    // Specs Grid
                    VStack(alignment: .leading, spacing: 8) {
                        Text("SPECIFICATIONS")
                            .font(.system(size: 10, weight: .bold))
                            .foregroundColor(LumiTheme.textTertiary(for: colorScheme))

                        specRow(title: "Context Window", value: "\(model.contextWindowTokens.formatted()) tokens (\(model.contextFormatted))")
                        specRow(title: "Max Output", value: "\(model.maxOutputTokens.formatted()) tokens")
                        specRow(title: "Pricing Input", value: model.pricing.isFree ? "Free" : "$\(String(format: "%.2f", model.pricing.inputPricePerMillion)) / 1M tokens")
                        specRow(title: "Pricing Output", value: model.pricing.isFree ? "Free" : "$\(String(format: "%.2f", model.pricing.outputPricePerMillion)) / 1M tokens")

                        if let cacheRead = model.pricing.cacheReadPrice {
                            specRow(title: "Prompt Cache Read", value: "$\(String(format: "%.2f", cacheRead)) / 1M (-90%)")
                        }

                        specRow(title: "Vision Multimodal", value: model.supportsVision ? "Supported" : "Text Only")
                        specRow(title: "Reasoning / Chain-of-Thought", value: model.supportsReasoning ? "Supported" : "Standard")
                    }

                    Divider().opacity(0.2)

                    // Role Assignment Actions
                    VStack(spacing: 8) {
                        Button(action: {
                            service.activeModelId = model.id
                            onSelectModel?(model.id)
                        }) {
                            HStack {
                                Image(systemName: "checkmark.circle.fill")
                                Text("Use for Current Chat")
                            }
                            .font(.system(size: 12, weight: .bold))
                            .foregroundColor(.white)
                            .frame(maxWidth: .infinity)
                            .padding(.vertical, 7)
                            .background(RoundedRectangle(cornerRadius: 7).fill(LumiTheme.chatGptGreen))
                        }
                        .buttonStyle(.plain)

                        HStack(spacing: 6) {
                            Button(action: { service.planModeModelId = model.id }) {
                                Text("Set as Plan Model")
                                    .font(.system(size: 10.5, weight: .semibold))
                                    .foregroundColor(.purple)
                                    .frame(maxWidth: .infinity)
                                    .padding(.vertical, 5)
                                    .background(RoundedRectangle(cornerRadius: 6).fill(Color.purple.opacity(0.12)))
                            }
                            .buttonStyle(.plain)

                            Button(action: { service.actModeModelId = model.id }) {
                                Text("Set as Act Model")
                                    .font(.system(size: 10.5, weight: .semibold))
                                    .foregroundColor(.blue)
                                    .frame(maxWidth: .infinity)
                                    .padding(.vertical, 5)
                                    .background(RoundedRectangle(cornerRadius: 6).fill(Color.blue.opacity(0.12)))
                            }
                            .buttonStyle(.plain)
                        }
                    }
                }
                .padding(14)
            } else {
                Text("Select a model to view specifications.")
                    .font(.system(size: 12))
                    .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                    .padding(20)
            }
        }
        .background(colorScheme == .dark ? Color.white.opacity(0.015) : Color.black.opacity(0.01))
    }

    private func specRow(title: String, value: String) -> some View {
        HStack {
            Text(title)
                .font(.system(size: 10.5))
                .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
            Spacer()
            Text(value)
                .font(.system(size: 10.5, weight: .medium, design: .monospaced))
                .foregroundColor(LumiTheme.textPrimary(for: colorScheme))
        }
    }

    // MARK: - Footer Bar
    private var footerBar: some View {
        HStack {
            HStack(spacing: 12) {
                HStack(spacing: 4) {
                    Circle().fill(LumiTheme.chatGptGreen).frame(width: 6, height: 6)
                    Text("Active: \(service.resolveModel(for: service.activeModelId).name)")
                        .font(.system(size: 11, weight: .semibold))
                }

                HStack(spacing: 4) {
                    Circle().fill(Color.purple).frame(width: 6, height: 6)
                    Text("Plan: \(service.resolveModel(for: service.planModeModelId).name)")
                        .font(.system(size: 10.5))
                        .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                }

                HStack(spacing: 4) {
                    Circle().fill(Color.blue).frame(width: 6, height: 6)
                    Text("Act: \(service.resolveModel(for: service.actModeModelId).name)")
                        .font(.system(size: 10.5))
                        .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                }
            }

            Spacer()

            Button("Done", action: onClose)
                .keyboardShortcut(.defaultAction)
        }
        .padding(.horizontal, 18)
        .padding(.vertical, 12)
    }

    // MARK: - Filtering Logic
    private var filteredModels: [LumiModel] {
        var result = service.allAvailableModels

        // 1. Category filter
        switch selectedCategory {
        case .all:
            break
        case .favorites:
            result = result.filter { service.isFavorite(modelId: $0.id) }
        case .recommended:
            result = result.filter { $0.category == .recommended || $0.category == .frontier || $0.provider == .codex || $0.provider == .anthropic }
        case .reasoning:
            result = result.filter { $0.supportsReasoning }
        case .coding:
            result = result.filter { $0.category == .coding || $0.id.contains("coder") || $0.id.contains("code") || $0.provider == .codex || $0.provider == .anthropic }
        case .fastFree:
            result = result.filter { $0.pricing.isFree || $0.category == .fastFree || $0.provider == .groq }
        case .frontier:
            result = result.filter { $0.category == .frontier || $0.contextWindowTokens >= 1_000_000 }
        case .local:
            result = result.filter { $0.provider == .ollama || $0.provider == .lmstudio }
        }

        // 2. Provider chip filter
        if let p = selectedProviderFilter {
            result = result.filter { $0.provider == p }
        }

        // 3. Search query
        let query = searchQuery.trimmingCharacters(in: .whitespacesAndNewlines).lowercased()
        if !query.isEmpty {
            result = result.filter {
                $0.name.lowercased().contains(query) ||
                $0.id.lowercased().contains(query) ||
                $0.provider.displayName.lowercased().contains(query) ||
                $0.description.lowercased().contains(query)
            }
        }

        return result
    }
}

// MARK: - Color Hex Helper Extension
private extension Color {
    init(hex: String) {
        let hex = hex.trimmingCharacters(in: CharacterSet.alphanumerics.inverted)
        var int: UInt64 = 0
        Scanner(string: hex).scanHexInt64(&int)
        let a, r, g, b: UInt64
        switch hex.count {
        case 3: // RGB (12-bit)
            (a, r, g, b) = (255, (int >> 8) * 17, (int >> 4 & 0xF) * 17, (int & 0xF) * 17)
        case 6: // RGB (24-bit)
            (a, r, g, b) = (255, int >> 16, int >> 8 & 0xFF, int & 0xFF)
        case 8: // ARGB (32-bit)
            (a, r, g, b) = (int >> 24, int >> 16 & 0xFF, int >> 8 & 0xFF, int & 0xFF)
        default:
            (a, r, g, b) = (255, 0, 0, 0)
        }

        self.init(
            .sRGB,
            red: Double(r) / 255,
            green: Double(g) / 255,
            blue:  Double(b) / 255,
            opacity: Double(a) / 255
        )
    }
}
