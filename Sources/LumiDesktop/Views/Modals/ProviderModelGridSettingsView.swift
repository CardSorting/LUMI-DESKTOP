import SwiftUI
import AppKit

/// Model Provider Settings view mirroring codemarie-new/webview-ui's ProviderModelGridSection and SettingsView.
public struct ProviderModelGridSettingsView: View {
    @ObservedObject private var modelService = ModelProviderService.shared
    @Environment(\.colorScheme) private var colorScheme

    @State private var selectedProvider: ModelProviderId = .openrouter
    @State private var searchQuery: String = ""
    @State private var selectedCategoryFilter: ModelCategory = .all
    @State private var currentPage: Int = 1
    @State private var itemsPerPage: Int = 20
    @State private var showApiKey: Bool = false
    @State private var customApiKey: String = ""
    @State private var customBaseUrl: String = ""
    @State private var lastActivatedModelId: String? = nil
    @State private var showSavedBanner: Bool = false

    public init() {}

    public var body: some View {
        HStack(spacing: 0) {
            // Left Provider Sidebar Tab List (Mirroring codemarie-new Settings TabList)
            providerSidebar
                .frame(width: 210)
                .background(colorScheme == .dark ? Color(red: 0.09, green: 0.09, blue: 0.11) : Color(red: 0.96, green: 0.96, blue: 0.97))

            Divider().opacity(0.2)

            // Main Provider Content Area
            ScrollView {
                VStack(alignment: .leading, spacing: 14) {
                    // Global Model Reasoning & Thinking Controls
                    globalReasoningSection

                    // Provider Header Banner
                    providerHeaderCard

                    // Provider Credentials & Keys Box
                    providerCredentialsBox

                    // Search & Filter Tabs
                    searchAndFilterDock

                    // Paginated Compact Model List
                    if paginatedModels.isEmpty {
                        emptyModelsView
                    } else {
                        compactModelsListView
                    }

                    // Pagination Bar
                    if totalPages > 1 {
                        paginationBar
                    }
                }
                .padding(16)
            }
            .background(
                VisualEffectBlur(material: .sidebar, blendingMode: .behindWindow, state: .active)
                    .overlay(
                        colorScheme == .dark
                            ? Color(red: 0.08, green: 0.08, blue: 0.10).opacity(0.85)
                            : Color.white.opacity(0.85)
                    )
            )
        }
        .onAppear {
            loadProviderCredentials()
        }
        .onChange(of: selectedProvider) { _, newP in
            loadProviderCredentials()
            currentPage = 1
            searchQuery = ""
            Task {
                await modelService.refreshModels(for: newP)
            }
        }
    }

    // MARK: - Left Provider Sidebar Tab List

    private var providerSidebar: some View {
        VStack(alignment: .leading, spacing: 2) {
            Text("AI PROVIDERS")
                .font(.system(size: 10, weight: .bold))
                .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                .padding(.horizontal, 12)
                .padding(.top, 12)
                .padding(.bottom, 6)

            ScrollView {
                VStack(spacing: 2) {
                    ForEach(ModelProviderId.allCases) { p in
                        let isSelected = selectedProvider == p
                        let modelCount = countForProvider(p)
                        let isConfigured = modelService.isProviderConfigured(p)

                        Button(action: {
                            withAnimation(LumiTheme.quickSpring) {
                                selectedProvider = p
                            }
                        }) {
                            HStack(spacing: 8) {
                                Image(systemName: p.iconSystemName)
                                    .font(.system(size: 12))
                                    .foregroundColor(isSelected ? LumiTheme.chatGptGreen : Color(hex: p.brandColorHex))
                                    .frame(width: 16)

                                Text(p.displayName.components(separatedBy: " (").first ?? p.displayName)
                                    .font(.system(size: 12, weight: isSelected ? .semibold : .medium))
                                    .foregroundColor(isSelected ? LumiTheme.textPrimary(for: colorScheme) : LumiTheme.textSecondary(for: colorScheme))
                                    .lineLimit(1)

                                Spacer()

                                if isConfigured {
                                    Circle()
                                        .fill(LumiTheme.chatGptGreen)
                                        .frame(width: 5, height: 5)
                                }

                                Text("\(modelCount)")
                                    .font(.system(size: 10, design: .monospaced))
                                    .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                                    .padding(.horizontal, 5)
                                    .padding(.vertical, 1)
                                    .background(
                                        RoundedRectangle(cornerRadius: 3)
                                            .fill(colorScheme == .dark ? Color.white.opacity(0.05) : Color.black.opacity(0.04))
                                    )
                            }
                            .padding(.horizontal, 10)
                            .padding(.vertical, 6)
                            .background(
                                RoundedRectangle(cornerRadius: 6)
                                    .fill(isSelected ? (colorScheme == .dark ? Color.white.opacity(0.08) : Color.black.opacity(0.06)) : Color.clear)
                            )
                        }
                        .buttonStyle(.plain)
                    }
                }
                .padding(.horizontal, 6)
            }
        }
    }

    // MARK: - Global Model Reasoning & Thinking Controls

    private var globalReasoningSection: some View {
        VStack(alignment: .leading, spacing: 8) {
            HStack {
                Text("ACTIVE MODEL & REASONING CONFIGURATION")
                    .font(.system(size: 10, weight: .bold))
                    .foregroundColor(LumiTheme.textTertiary(for: colorScheme))

                Spacer()

                HStack(spacing: 4) {
                    Circle().fill(LumiTheme.chatGptGreen).frame(width: 5, height: 5)
                    Text("Active: \(modelService.resolveModel(for: modelService.activeModelId).name)")
                        .font(.system(size: 10.5, weight: .semibold))
                        .foregroundColor(LumiTheme.chatGptGreen)
                }
            }

            // Reasoning Effort & Thinking Budget
            HStack(spacing: 14) {
                VStack(alignment: .leading, spacing: 2) {
                    Text("Reasoning Effort")
                        .font(.system(size: 10, weight: .medium))
                        .foregroundColor(LumiTheme.textTertiary(for: colorScheme))

                    Picker("", selection: $modelService.reasoningEffort) {
                        Text("Off").tag("off")
                        Text("Low").tag("low")
                        Text("Med").tag("medium")
                        Text("High").tag("high")
                    }
                    .pickerStyle(.segmented)
                }
                .frame(width: 180)

                VStack(alignment: .leading, spacing: 2) {
                    HStack {
                        Text("Thinking Budget")
                            .font(.system(size: 10, weight: .medium))
                            .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                        Spacer()
                        Text("\(modelService.thinkingBudgetTokens.formatted()) tok")
                            .font(.system(size: 10, weight: .bold, design: .monospaced))
                            .foregroundColor(LumiTheme.chatGptGreen)
                    }

                    Slider(
                        value: Binding(
                            get: { Double(modelService.thinkingBudgetTokens) },
                            set: { modelService.thinkingBudgetTokens = Int($0) }
                        ),
                        in: 1000...64000,
                        step: 1000
                    )
                }
            }
            .padding(.top, 2)
        }
        .padding(10)
        .background(
            RoundedRectangle(cornerRadius: 8)
                .fill(colorScheme == .dark ? Color.white.opacity(0.03) : Color.black.opacity(0.02))
        )
        .overlay(
            RoundedRectangle(cornerRadius: 8)
                .stroke(LumiTheme.border(for: colorScheme), lineWidth: 0.6)
        )
    }

    // MARK: - Provider Header Card

    private var providerHeaderCard: some View {
        HStack(spacing: 10) {
            ZStack {
                RoundedRectangle(cornerRadius: 8)
                    .fill(Color(hex: selectedProvider.brandColorHex).opacity(0.15))
                    .frame(width: 36, height: 36)

                Image(systemName: selectedProvider.iconSystemName)
                    .font(.system(size: 16, weight: .bold))
                    .foregroundColor(Color(hex: selectedProvider.brandColorHex))
            }

            VStack(alignment: .leading, spacing: 1) {
                HStack(spacing: 6) {
                    Text(selectedProvider.displayName)
                        .font(.system(size: 13, weight: .bold))
                        .foregroundColor(LumiTheme.textPrimary(for: colorScheme))

                    Text("\(countForProvider(selectedProvider)) Models")
                        .font(.system(size: 10, weight: .medium))
                        .foregroundColor(LumiTheme.chatGptGreen)
                        .padding(.horizontal, 6)
                        .padding(.vertical, 1.5)
                        .background(
                            Capsule().fill(LumiTheme.chatGptGreen.opacity(0.12))
                        )
                }

                Text(selectedProvider.description)
                    .font(.system(size: 11))
                    .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                    .lineLimit(1)
            }

            Spacer()

            let isSyncing = modelService.isSyncing(provider: selectedProvider)
            Button(action: {
                Task {
                    await modelService.refreshModels(for: selectedProvider)
                }
            }) {
                HStack(spacing: 4) {
                    if isSyncing {
                        ProgressView()
                            .scaleEffect(0.6)
                            .frame(width: 12, height: 12)
                    } else {
                        Image(systemName: "arrow.clockwise")
                            .font(.system(size: 10, weight: .semibold))
                    }
                    Text(isSyncing ? "Syncing..." : "Sync Live Models")
                        .font(.system(size: 11, weight: .medium))
                }
                .foregroundColor(LumiTheme.chatGptGreen)
                .padding(.horizontal, 8)
                .padding(.vertical, 4)
                .background(
                    RoundedRectangle(cornerRadius: 6)
                        .fill(LumiTheme.chatGptGreen.opacity(0.12))
                )
            }
            .buttonStyle(.plain)
            .disabled(isSyncing)
        }
        .padding(10)
        .background(
            RoundedRectangle(cornerRadius: 8)
                .fill(colorScheme == .dark ? Color.white.opacity(0.03) : Color.black.opacity(0.02))
        )
    }

    // MARK: - Provider Credentials & Keys Box

    private var providerCredentialsBox: some View {
        VStack(alignment: .leading, spacing: 8) {
            HStack {
                Text("PROVIDER CREDENTIALS & ENDPOINT")
                    .font(.system(size: 10, weight: .bold))
                    .foregroundColor(LumiTheme.textTertiary(for: colorScheme))

                Spacer()

                if showSavedBanner {
                    Text("Saved!")
                        .font(.system(size: 10, weight: .semibold))
                        .foregroundColor(LumiTheme.chatGptGreen)
                }
            }

            if selectedProvider == .codex {
                codexCredentialsRow
            } else {
                genericCredentialsRow
            }
        }
        .padding(10)
        .background(
            RoundedRectangle(cornerRadius: 8)
                .fill(colorScheme == .dark ? Color.white.opacity(0.03) : Color.black.opacity(0.02))
        )
        .overlay(
            RoundedRectangle(cornerRadius: 8)
                .stroke(LumiTheme.border(for: colorScheme), lineWidth: 0.6)
        )
    }

    private var codexCredentialsRow: some View {
        let isAuth = CodexAuthService.shared.profile.isAuthenticated
        let email = CodexAuthService.shared.profile.email
        return HStack(spacing: 8) {
            Circle()
                .fill(isAuth ? LumiTheme.chatGptGreen : .orange)
                .frame(width: 6, height: 6)

            Text(isAuth ? "Connected: \(email)" : "Not Logged In")
                .font(.system(size: 11))
                .foregroundColor(LumiTheme.textPrimary(for: colorScheme))

            Spacer()

            Button(action: handleCodexAuthToggle) {
                Text(isAuth ? "Refresh Status" : "Refresh Status")
                    .font(.system(size: 10.5, weight: .medium))
                    .padding(.horizontal, 8)
                    .padding(.vertical, 4)
                    .background(RoundedRectangle(cornerRadius: 5).fill(LumiTheme.chatGptGreen.opacity(0.15)))
                    .foregroundColor(LumiTheme.chatGptGreen)
            }
            .buttonStyle(.plain)
        }
        .padding(8)
        .background(RoundedRectangle(cornerRadius: 6).fill(colorScheme == .dark ? Color.white.opacity(0.04) : Color.black.opacity(0.03)))
    }

    private func handleCodexAuthToggle() {
        CodexAuthService.shared.refreshStatus()
    }

    private var genericCredentialsRow: some View {
        VStack(spacing: 6) {
            // API Key input
            HStack(spacing: 8) {
                Text("API Key:")
                    .font(.system(size: 11, weight: .medium))
                    .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                    .frame(width: 60, alignment: .leading)

                if showApiKey {
                    TextField(selectedProvider.envVarName, text: $customApiKey)
                        .textFieldStyle(.plain)
                        .font(.system(size: 11, design: .monospaced))
                } else {
                    SecureField(selectedProvider.envVarName, text: $customApiKey)
                        .textFieldStyle(.plain)
                        .font(.system(size: 11, design: .monospaced))
                }

                Button(action: { showApiKey.toggle() }) {
                    Image(systemName: showApiKey ? "eye.slash" : "eye")
                        .font(.system(size: 10))
                        .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                }
                .buttonStyle(.plain)

                Button("Save", action: saveCredentials)
                    .font(.system(size: 10.5, weight: .semibold))
                    .foregroundColor(LumiTheme.chatGptGreen)
                    .padding(.horizontal, 8)
                    .padding(.vertical, 3)
                    .background(RoundedRectangle(cornerRadius: 5).fill(LumiTheme.chatGptGreen.opacity(0.12)))
                    .buttonStyle(.plain)
            }
            .padding(8)
            .background(
                RoundedRectangle(cornerRadius: 6)
                    .fill(colorScheme == .dark ? Color.white.opacity(0.04) : Color.black.opacity(0.03))
            )

            // Base URL input
            HStack(spacing: 8) {
                Text("Base URL:")
                    .font(.system(size: 11, weight: .medium))
                    .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                    .frame(width: 60, alignment: .leading)

                TextField(selectedProvider.defaultBaseUrl, text: $customBaseUrl)
                    .textFieldStyle(.plain)
                    .font(.system(size: 11, design: .monospaced))

                Button("Reset") {
                    customBaseUrl = selectedProvider.defaultBaseUrl
                    saveCredentials()
                }
                .font(.system(size: 10))
                .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                .buttonStyle(.plain)
            }
            .padding(8)
            .background(
                RoundedRectangle(cornerRadius: 6)
                    .fill(colorScheme == .dark ? Color.white.opacity(0.04) : Color.black.opacity(0.03))
            )
        }
    }

    // MARK: - Search & Filter Dock

    private var searchAndFilterDock: some View {
        HStack(spacing: 8) {
            // Category Filter Tabs
            HStack(spacing: 4) {
                ForEach([ModelCategory.all, .reasoning, .coding, .fastFree], id: \.self) { cat in
                    Button(action: {
                        selectedCategoryFilter = cat
                        currentPage = 1
                    }) {
                        Text(cat.rawValue)
                            .font(.system(size: 11, weight: selectedCategoryFilter == cat ? .semibold : .regular))
                            .foregroundColor(selectedCategoryFilter == cat ? LumiTheme.chatGptGreen : LumiTheme.textSecondary(for: colorScheme))
                            .padding(.horizontal, 7)
                            .padding(.vertical, 3.5)
                            .background(
                                RoundedRectangle(cornerRadius: 5)
                                    .fill(selectedCategoryFilter == cat ? LumiTheme.chatGptGreen.opacity(0.12) : Color.clear)
                            )
                    }
                    .buttonStyle(.plain)
                }
            }

            Spacer()

            // Search Input
            HStack(spacing: 6) {
                Image(systemName: "magnifyingglass")
                    .font(.system(size: 10))
                    .foregroundColor(LumiTheme.textTertiary(for: colorScheme))

                TextField("Search \(selectedProvider.displayName.components(separatedBy: " (").first ?? selectedProvider.displayName) models...", text: $searchQuery)
                    .textFieldStyle(.plain)
                    .font(.system(size: 11))
                    .frame(width: 160)
                    .onChange(of: searchQuery) { _, _ in
                        currentPage = 1
                    }

                if !searchQuery.isEmpty {
                    Button(action: { searchQuery = ""; currentPage = 1 }) {
                        Image(systemName: "xmark.circle.fill")
                            .font(.system(size: 10))
                            .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                    }
                    .buttonStyle(.plain)
                }
            }
            .padding(.horizontal, 7)
            .padding(.vertical, 4)
            .background(
                RoundedRectangle(cornerRadius: 6)
                    .fill(colorScheme == .dark ? Color.white.opacity(0.05) : Color.black.opacity(0.03))
            )
            .overlay(
                RoundedRectangle(cornerRadius: 6)
                    .stroke(LumiTheme.border(for: colorScheme), lineWidth: 0.6)
            )
        }
    }

    // MARK: - Compact Models List View

    private var compactModelsListView: some View {
        VStack(spacing: 4) {
            ForEach(paginatedModels) { model in
                let isDefault = modelService.activeModelId == model.id
                let isJustActivated = lastActivatedModelId == model.id

                HStack(spacing: 10) {
                    // Left: NEW badge + Name + Full ID
                    VStack(alignment: .leading, spacing: 2) {
                        HStack(spacing: 5) {
                            if model.isNew {
                                Text("NEW")
                                    .font(.system(size: 8, weight: .bold))
                                    .foregroundColor(.white)
                                    .padding(.horizontal, 4)
                                    .padding(.vertical, 1.5)
                                    .background(Capsule().fill(Color.orange))
                            }

                            Text(model.name)
                                .font(.system(size: 12, weight: .semibold))
                                .foregroundColor(LumiTheme.textPrimary(for: colorScheme))

                            if isDefault {
                                Text("ACTIVE")
                                    .font(.system(size: 8.5, weight: .bold))
                                    .foregroundColor(LumiTheme.chatGptGreen)
                                    .padding(.horizontal, 4)
                                    .padding(.vertical, 1)
                                    .background(Capsule().fill(LumiTheme.chatGptGreen.opacity(0.15)))
                            }
                        }

                        Text(model.id)
                            .font(.system(size: 10, design: .monospaced))
                            .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                            .lineLimit(1)
                    }

                    Spacer()

                    // Middle: Context Window + Pricing
                    HStack(spacing: 8) {
                        Text(model.contextFormatted)
                            .font(.system(size: 10, weight: .medium, design: .monospaced))
                            .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                            .padding(.horizontal, 5)
                            .padding(.vertical, 2)
                            .background(
                                RoundedRectangle(cornerRadius: 4)
                                    .fill(colorScheme == .dark ? Color.white.opacity(0.06) : Color.black.opacity(0.04))
                            )

                        Text(model.pricing.formattedSummary)
                            .font(.system(size: 9.5))
                            .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                            .frame(width: 100, alignment: .trailing)
                    }

                    // Right: Quick Select Button
                    Button(action: {
                        modelService.activeModelId = model.id
                        triggerSuccess(model.id)
                    }) {
                        Text(isJustActivated ? "Active!" : isDefault ? "Selected" : "Select")
                            .font(.system(size: 10.5, weight: .semibold))
                            .foregroundColor(isDefault ? LumiTheme.chatGptGreen : LumiTheme.textPrimary(for: colorScheme))
                            .padding(.horizontal, 10)
                            .padding(.vertical, 4)
                            .background(
                                RoundedRectangle(cornerRadius: 5)
                                    .fill(isDefault ? LumiTheme.chatGptGreen.opacity(0.15) : (colorScheme == .dark ? Color.white.opacity(0.07) : Color.black.opacity(0.05)))
                            )
                    }
                    .buttonStyle(.plain)
                }
                .padding(.horizontal, 10)
                .padding(.vertical, 6)
                .background(
                    RoundedRectangle(cornerRadius: 6)
                        .fill(colorScheme == .dark ? Color.white.opacity(0.025) : Color.black.opacity(0.015))
                )
                .overlay(
                    RoundedRectangle(cornerRadius: 6)
                        .stroke(isDefault ? LumiTheme.chatGptGreen.opacity(0.4) : Color.clear, lineWidth: 0.8)
                )
            }
        }
    }

    // MARK: - Pagination Bar

    private var paginationBar: some View {
        HStack(spacing: 8) {
            Text("Page \(currentPage) of \(totalPages) (\(filteredModels.count) models)")
                .font(.system(size: 10.5))
                .foregroundColor(LumiTheme.textTertiary(for: colorScheme))

            Spacer()

            // Page Size Selector
            HStack(spacing: 3) {
                Text("Show:")
                    .font(.system(size: 10))
                    .foregroundColor(LumiTheme.textTertiary(for: colorScheme))

                ForEach([10, 20, 50, 100], id: \.self) { size in
                    Button(action: {
                        withAnimation(LumiTheme.quickSpring) {
                            itemsPerPage = size
                            currentPage = 1
                        }
                    }) {
                        Text("\(size)")
                            .font(.system(size: 10, weight: itemsPerPage == size ? .bold : .medium))
                            .foregroundColor(itemsPerPage == size ? LumiTheme.chatGptGreen : LumiTheme.textTertiary(for: colorScheme))
                            .padding(.horizontal, 4)
                            .padding(.vertical, 2)
                            .background(
                                RoundedRectangle(cornerRadius: 3)
                                    .fill(itemsPerPage == size ? LumiTheme.chatGptGreen.opacity(0.12) : Color.clear)
                            )
                    }
                    .buttonStyle(.plain)
                }
            }

            Divider().frame(height: 12).opacity(0.3)

            HStack(spacing: 4) {
                Button(action: {
                    if currentPage > 1 {
                        withAnimation(LumiTheme.quickSpring) { currentPage -= 1 }
                    }
                }) {
                    Text("‹ Prev")
                        .font(.system(size: 10.5, weight: .medium))
                        .foregroundColor(currentPage > 1 ? LumiTheme.textPrimary(for: colorScheme) : LumiTheme.textTertiary(for: colorScheme).opacity(0.4))
                        .padding(.horizontal, 6)
                        .padding(.vertical, 2.5)
                        .background(RoundedRectangle(cornerRadius: 4).fill(colorScheme == .dark ? Color.white.opacity(0.04) : Color.black.opacity(0.03)))
                }
                .buttonStyle(.plain)
                .disabled(currentPage <= 1)

                Button(action: {
                    if currentPage < totalPages {
                        withAnimation(LumiTheme.quickSpring) { currentPage += 1 }
                    }
                }) {
                    Text("Next ›")
                        .font(.system(size: 10.5, weight: .medium))
                        .foregroundColor(currentPage < totalPages ? LumiTheme.textPrimary(for: colorScheme) : LumiTheme.textTertiary(for: colorScheme).opacity(0.4))
                        .padding(.horizontal, 6)
                        .padding(.vertical, 2.5)
                        .background(RoundedRectangle(cornerRadius: 4).fill(colorScheme == .dark ? Color.white.opacity(0.04) : Color.black.opacity(0.03)))
                }
                .buttonStyle(.plain)
                .disabled(currentPage >= totalPages)
            }
        }
    }

    private var emptyModelsView: some View {
        VStack(spacing: 6) {
            Image(systemName: "sparkles")
                .font(.system(size: 18))
                .foregroundColor(LumiTheme.textTertiary(for: colorScheme))

            Text("No models match the filter")
                .font(.system(size: 11, weight: .medium))
                .foregroundColor(LumiTheme.textSecondary(for: colorScheme))

            Button("Reset Filter") {
                searchQuery = ""
                selectedCategoryFilter = .all
                currentPage = 1
            }
            .font(.system(size: 10.5))
            .foregroundColor(LumiTheme.chatGptGreen)
            .buttonStyle(.plain)
        }
        .frame(maxWidth: .infinity, minHeight: 100)
    }

    // MARK: - Logic & Helpers

    private var filteredModels: [LumiModel] {
        var list = modelService.allAvailableModels.filter { $0.provider == selectedProvider }

        switch selectedCategoryFilter {
        case .all:
            break
        case .reasoning:
            list = list.filter { $0.supportsReasoning || $0.category == .reasoning }
        case .coding:
            list = list.filter { $0.category == .coding || $0.name.lowercased().contains("code") || $0.name.lowercased().contains("sonnet") }
        case .fastFree:
            list = list.filter { $0.pricing.isFree || $0.category == .fastFree }
        default:
            break
        }

        let q = searchQuery.trimmingCharacters(in: .whitespacesAndNewlines).lowercased()
        if !q.isEmpty {
            list = list.filter {
                $0.name.lowercased().contains(q) ||
                $0.id.lowercased().contains(q) ||
                $0.description.lowercased().contains(q)
            }
        }

        return list
    }

    private var totalPages: Int {
        max(1, Int(ceil(Double(filteredModels.count) / Double(itemsPerPage))))
    }

    private var paginatedModels: [LumiModel] {
        let start = (currentPage - 1) * itemsPerPage
        guard start < filteredModels.count else { return [] }
        let end = min(start + itemsPerPage, filteredModels.count)
        return Array(filteredModels[start..<end])
    }

    private func countForProvider(_ provider: ModelProviderId) -> Int {
        modelService.allAvailableModels.filter { $0.provider == provider }.count
    }

    private func loadProviderCredentials() {
        customApiKey = modelService.getApiKey(for: selectedProvider)
        customBaseUrl = modelService.getBaseUrl(for: selectedProvider)
    }

    private func saveCredentials() {
        modelService.setApiKey(customApiKey, for: selectedProvider)
        modelService.setBaseUrl(customBaseUrl, for: selectedProvider)
        withAnimation(LumiTheme.quickSpring) {
            showSavedBanner = true
        }
        Task {
            await modelService.refreshModels(for: selectedProvider)
        }
        DispatchQueue.main.asyncAfter(deadline: .now() + 1.5) {
            withAnimation(LumiTheme.quickSpring) {
                showSavedBanner = false
            }
        }
    }

    private func triggerSuccess(_ id: String) {
        withAnimation(LumiTheme.quickSpring) {
            lastActivatedModelId = id
        }
        DispatchQueue.main.asyncAfter(deadline: .now() + 1.5) {
            withAnimation(LumiTheme.quickSpring) {
                lastActivatedModelId = nil
            }
        }
    }
}
