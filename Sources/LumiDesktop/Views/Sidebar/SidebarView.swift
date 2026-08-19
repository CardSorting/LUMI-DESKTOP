import SwiftUI
import AppKit

/// World-class ChatGPT-inspired sidebar with Friendly / Architect mode toggle, personas, and session actions.
public struct SidebarView: View {
    @ObservedObject var storage: SessionStorageService
    @ObservedObject var authService: CodexAuthService
    @Binding var selectedSessionId: String
    @Binding var isArchitectMode: Bool
    @Binding var selectedPersona: AssistantPersona
    let onNewChat: () -> Void
    let onOpenSettings: () -> Void
    let onOpenDoctor: () -> Void
    let onOpenModelCatalog: () -> Void
    let onOpenProjectsGallery: () -> Void

    @Environment(\.colorScheme) private var colorScheme
    @State private var searchText: String = ""
    @State private var renamingSession: Session? = nil
    @State private var newTitleText: String = ""
    @State private var selectedFilterTag: String = "All"

    private let filterTags = ["All", "⭐ Pinned", "📱 Apps", "✍️ Docs", "📊 Data"]

    public var body: some View {
        VStack(spacing: 0) {
            // Header with New Chat & Search
            SidebarHeaderView(searchText: $searchText, onNewChat: onNewChat)

            // Mode & Persona Switcher Bar
            modeAndPersonaBar
                .padding(.horizontal, 10)
                .padding(.bottom, 6)

            // Category Filter Pills
            categoryFilterPills
                .padding(.horizontal, 10)
                .padding(.bottom, 4)

            Divider().opacity(0.3)

            // Scrollable Chat List & Tools
            ScrollView {
                VStack(alignment: .leading, spacing: 14) {
                    // Quick Projects Gallery Launcher
                    quickProjectsSection

                    // Architect Tools Section (visible in Architect mode)
                    if isArchitectMode {
                        architectToolsSection
                    }

                    // Pinned Chats
                    let pinned = filteredSessions.filter { $0.isPinned }
                    if !pinned.isEmpty && (selectedFilterTag == "All" || selectedFilterTag == "⭐ Pinned") {
                        sessionSection(title: "Pinned", sessions: pinned)
                    }

                    // Categorized Chats (if not filtered to only pinned)
                    if selectedFilterTag != "⭐ Pinned" {
                        let unpinned = filteredSessions.filter { !$0.isPinned }
                        let categories = ["Today", "Yesterday", "Previous 7 Days", "Previous 30 Days", "Older"]

                        ForEach(categories, id: \.self) { category in
                            let items = unpinned.filter { $0.timeCategory == category }
                            if !items.isEmpty {
                                sessionSection(title: category, sessions: items)
                            }
                        }
                    }
                }
                .padding(.horizontal, 8)
                .padding(.vertical, 8)
            }

            Divider().opacity(0.3)

            // Bottom User Profile Card
            UserProfileCard(authService: authService, onOpenSettings: onOpenSettings)
        }
        .frame(minWidth: 250, idealWidth: 270, maxWidth: 330)
        .background(LumiTheme.bgSidebar(for: colorScheme))
        .sheet(item: $renamingSession) { session in
            renameSheet(for: session)
        }
    }

    private var filteredSessions: [Session] {
        var result = storage.sessions
        if !searchText.isEmpty {
            result = result.filter {
                $0.title.localizedCaseInsensitiveContains(searchText) ||
                $0.previewSnippet.localizedCaseInsensitiveContains(searchText)
            }
        }
        if selectedFilterTag == "⭐ Pinned" {
            result = result.filter { $0.isPinned }
        }
        return result
    }

    @ViewBuilder
    private var categoryFilterPills: some View {
        ScrollView(.horizontal, showsIndicators: false) {
            HStack(spacing: 4) {
                ForEach(filterTags, id: \.self) { tag in
                    Button(action: {
                        withAnimation(LumiTheme.quickSpring) {
                            selectedFilterTag = tag
                        }
                    }) {
                        Text(tag)
                            .font(.system(size: 10.5, weight: selectedFilterTag == tag ? .bold : .medium))
                            .foregroundColor(selectedFilterTag == tag ? LumiTheme.chatGptGreen : LumiTheme.textSecondary(for: colorScheme))
                            .padding(.horizontal, 7)
                            .padding(.vertical, 3)
                            .background(
                                Capsule().fill(selectedFilterTag == tag ? LumiTheme.chatGptGreen.opacity(0.14) : Color.clear)
                            )
                    }
                    .buttonStyle(.plain)
                }
            }
        }
    }

    @ViewBuilder
    private var quickProjectsSection: some View {
        Button(action: onOpenProjectsGallery) {
            HStack(spacing: 8) {
                ZStack {
                    RoundedRectangle(cornerRadius: 6)
                        .fill(LumiTheme.chatGptGreen.opacity(0.18))
                        .frame(width: 22, height: 22)
                    Image(systemName: "square.grid.2x2.fill")
                        .font(.system(size: 11, weight: .bold))
                        .foregroundColor(LumiTheme.chatGptGreen)
                }

                Text("Projects Gallery")
                    .font(.system(size: 12, weight: .semibold))
                    .foregroundColor(LumiTheme.textPrimary(for: colorScheme))

                Spacer()

                Image(systemName: "chevron.right")
                    .font(.system(size: 9, weight: .bold))
                    .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
            }
            .padding(.horizontal, 10)
            .padding(.vertical, 6)
            .background(
                RoundedRectangle(cornerRadius: 8)
                    .fill(colorScheme == .dark ? Color.white.opacity(0.04) : Color.black.opacity(0.02))
            )
        }
        .buttonStyle(.plain)
    }

    @ViewBuilder
    private var modeAndPersonaBar: some View {
        HStack(spacing: 6) {
            // Persona Menu
            Menu {
                ForEach(AssistantPersona.allPersonas) { persona in
                    Button(action: { selectedPersona = persona }) {
                        Label(persona.name, systemImage: selectedPersona.id == persona.id ? "checkmark" : persona.icon)
                    }
                }
            } label: {
                HStack(spacing: 4) {
                    Image(systemName: selectedPersona.icon)
                        .font(.system(size: 10))
                        .foregroundColor(LumiTheme.chatGptGreen)
                    Text(selectedPersona.name)
                        .font(.system(size: 11, weight: .medium))
                        .foregroundColor(LumiTheme.textPrimary(for: colorScheme))
                        .lineLimit(1)
                }
                .padding(.horizontal, 8)
                .padding(.vertical, 4)
                .background(
                    RoundedRectangle(cornerRadius: 6)
                        .fill(colorScheme == .dark ? Color.white.opacity(0.06) : Color.black.opacity(0.04))
                )
            }
            .menuStyle(.borderlessButton)
            .fixedSize()

            Spacer()

            // Mode Toggle Pill
            Button(action: {
                withAnimation(LumiTheme.quickSpring) {
                    isArchitectMode.toggle()
                }
            }) {
                HStack(spacing: 4) {
                    Image(systemName: isArchitectMode ? "gearshape.2.fill" : "sparkle")
                        .font(.system(size: 9))
                    Text(isArchitectMode ? "Architect" : "Simple")
                        .font(.system(size: 10, weight: .semibold))
                }
                .foregroundColor(isArchitectMode ? LumiTheme.lumiElectric : LumiTheme.textSecondary(for: colorScheme))
                .padding(.horizontal, 6)
                .padding(.vertical, 3)
                .background(
                    Capsule().fill(isArchitectMode ? LumiTheme.lumiElectric.opacity(0.15) : Color.clear)
                )
                .overlay(
                    Capsule().stroke(isArchitectMode ? LumiTheme.lumiElectric.opacity(0.4) : Color.clear, lineWidth: 0.6)
                )
            }
            .buttonStyle(.plain)
            .help("Toggle between Simple and Architect Modes")
        }
    }

    @ViewBuilder
    private var architectToolsSection: some View {
        VStack(alignment: .leading, spacing: 2) {
            Text("ARCHITECT SUBSTRATE")
                .font(.system(size: 9, weight: .bold))
                .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                .padding(.horizontal, 10)
                .padding(.bottom, 2)

            quickToolButton(title: "System Health Doctor", icon: "stethoscope", action: onOpenDoctor)
            quickToolButton(title: "Model Specifications", icon: "cpu", action: onOpenModelCatalog)
        }
    }

    private func quickToolButton(title: String, icon: String, action: @escaping () -> Void) -> some View {
        Button(action: action) {
            HStack(spacing: 8) {
                Image(systemName: icon)
                    .font(.system(size: 12))
                    .foregroundColor(LumiTheme.chatGptGreen)
                    .frame(width: 18)

                Text(title)
                    .font(.system(size: 12, weight: .medium))
                    .foregroundColor(LumiTheme.textPrimary(for: colorScheme))

                Spacer()
            }
            .padding(.horizontal, 10)
            .padding(.vertical, 5)
            .background(RoundedRectangle(cornerRadius: 6).fill(Color.clear))
        }
        .buttonStyle(.plain)
    }

    @ViewBuilder
    private func sessionSection(title: String, sessions: [Session]) -> some View {
        VStack(alignment: .leading, spacing: 2) {
            Text(title)
                .font(.system(size: 10, weight: .bold))
                .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                .padding(.horizontal, 10)
                .padding(.top, 4)
                .padding(.bottom, 2)

            ForEach(sessions) { session in
                ChatHistoryItemView(
                    session: session,
                    isSelected: session.id == selectedSessionId,
                    onSelect: {
                        selectedSessionId = session.id
                    },
                    onRename: {
                        newTitleText = session.title
                        renamingSession = session
                    },
                    onPinToggle: {
                        storage.togglePin(id: session.id)
                    },
                    onDelete: {
                        storage.deleteSession(id: session.id)
                    },
                    onFork: {
                        let forked = storage.forkSession(from: session, at: nil)
                        selectedSessionId = forked.id
                    }
                )
                .contextMenu {
                    Button("Rename Chat") {
                        newTitleText = session.title
                        renamingSession = session
                    }
                    Button(session.isPinned ? "Unpin Chat" : "Pin to Top") {
                        storage.togglePin(id: session.id)
                    }
                    Button("Branch Conversation") {
                        let forked = storage.forkSession(from: session, at: nil)
                        selectedSessionId = forked.id
                    }
                    Button("Export as Markdown...") {
                        exportSessionMarkdown(session)
                    }
                    Divider()
                    Button(role: .destructive, action: { storage.deleteSession(id: session.id) }) {
                        Text("Delete Chat")
                    }
                }
            }
        }
    }

    private func exportSessionMarkdown(_ session: Session) {
        let savePanel = NSSavePanel()
        savePanel.nameFieldStringValue = "\(session.title).md"
        if savePanel.runModal() == .OK, let url = savePanel.url {
            let markdown = session.messages.map { msg in
                "### \(msg.role == .user ? "User" : "LUMI") (\(msg.timestamp.formatted()))\n\n\(msg.content)\n\n---"
            }.joined(separator: "\n\n")
            try? markdown.write(to: url, atomically: true, encoding: .utf8)
        }
    }

    private func renameSheet(for session: Session) -> some View {
        VStack(spacing: 16) {
            Text("Rename Chat")
                .font(.system(size: 15, weight: .semibold))

            TextField("Chat Title", text: $newTitleText)
                .textFieldStyle(.roundedBorder)
                .frame(width: 280)

            HStack {
                Button("Cancel") { renamingSession = nil }
                    .keyboardShortcut(.cancelAction)

                Button("Save") {
                    if !newTitleText.trimmingCharacters(in: .whitespaces).isEmpty {
                        var updated = session
                        updated.title = newTitleText.trimmingCharacters(in: .whitespaces)
                        storage.updateSession(updated)
                    }
                    renamingSession = nil
                }
                .keyboardShortcut(.defaultAction)
            }
        }
        .padding(20)
        .frame(width: 320)
    }
}
