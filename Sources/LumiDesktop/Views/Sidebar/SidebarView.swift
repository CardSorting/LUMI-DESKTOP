import SwiftUI
import AppKit

/// Bespoke, agency-grade sidebar navigation for LUMI Desktop with refined aesthetics and inline view routing.
public struct SidebarView: View {
    @ObservedObject var storage: SessionStorageService
    @ObservedObject var authService: CodexAuthService
    @ObservedObject private var modelService = ModelProviderService.shared
    @ObservedObject private var sandboxEngine = UniversalSandboxEngine.shared
    @Binding var selectedSessionId: String
    @Binding var selectedDestination: LumiSidebarDestination
    @Binding var isArchitectMode: Bool
    @Binding var selectedPersona: AssistantPersona
    let onNewChat: () -> Void

    @Environment(\.colorScheme) private var colorScheme
    @State private var searchText: String = ""
    @State private var renamingSession: Session? = nil
    @State private var newTitleText: String = ""

    public var body: some View {
        VStack(spacing: 0) {
            // Header with Brand, New Chat & Search
            SidebarHeaderView(searchText: $searchText, onNewChat: {
                onNewChat()
                selectedDestination = .chat
            })

            // Primary Navigation Hub (Inline View Switchers)
            primaryNavHub
                .padding(.horizontal, 8)
                .padding(.top, 6)
                .padding(.bottom, 6)

            Divider()
                .opacity(colorScheme == .dark ? 0.15 : 0.25)
                .padding(.horizontal, 10)

            // Scrollable Chat History List
            ScrollView {
                VStack(alignment: .leading, spacing: 8) {
                    // Chat Sessions Header with New Chat Button
                    HStack {
                        Text("CHATS")
                            .font(.system(size: 9.5, weight: .bold, design: .monospaced))
                            .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                            .tracking(0.6)

                        Spacer()

                        Button(action: {
                            onNewChat()
                            selectedDestination = .chat
                        }) {
                            HStack(spacing: 3) {
                                Image(systemName: "plus")
                                    .font(.system(size: 9, weight: .bold))
                                Text("New Chat")
                                    .font(.system(size: 10, weight: .semibold))
                            }
                            .foregroundColor(LumiTheme.chatGptGreen)
                            .padding(.horizontal, 6)
                            .padding(.vertical, 2.5)
                            .background(
                                Capsule().fill(LumiTheme.chatGptGreen.opacity(0.12))
                            )
                        }
                        .buttonStyle(.plain)
                        .help("Create New Chat (⌘N)")
                    }
                    .padding(.horizontal, 6)
                    .padding(.top, 4)

                    // Pinned Chats
                    let pinned = filteredSessions.filter { $0.isPinned }
                    if !pinned.isEmpty {
                        sessionSection(title: "PINNED", sessions: pinned)
                    }

                    // Categorized Chats
                    let unpinned = filteredSessions.filter { !$0.isPinned }
                    let categories = ["Today", "Yesterday", "Previous 7 Days", "Previous 30 Days", "Older"]

                    ForEach(categories, id: \.self) { category in
                        let items = unpinned.filter { $0.timeCategory == category }
                        if !items.isEmpty {
                            sessionSection(title: category.uppercased(), sessions: items)
                        }
                    }
                }
                .padding(.horizontal, 8)
                .padding(.vertical, 6)
            }

            Divider()
                .opacity(colorScheme == .dark ? 0.15 : 0.25)
                .padding(.horizontal, 10)

            // Bottom Tools & Settings Row
            bottomToolsRow
                .padding(.horizontal, 8)
                .padding(.vertical, 4)

            // Bottom User Profile Card
            UserProfileCard(authService: authService, onOpenSettings: {
                withAnimation(LumiTheme.quickSpring) {
                    selectedDestination = .settings
                }
            })
        }
        .frame(minWidth: 240, idealWidth: 265, maxWidth: 320)
        .background(
            VisualEffectBlur(material: .sidebar, blendingMode: .behindWindow, state: .active)
                .overlay(
                    colorScheme == .dark
                        ? Color(red: 0.08, green: 0.08, blue: 0.09).opacity(0.65)
                        : Color(red: 0.96, green: 0.96, blue: 0.98).opacity(0.75)
                )
        )
        .sheet(item: $renamingSession) { session in
            renameSheet(for: session)
        }
    }

    // MARK: - Primary Navigation Hub

    @ViewBuilder
    private var primaryNavHub: some View {
        VStack(spacing: 2) {
            navButton(
                destination: .chat,
                title: "Game Chat",
                icon: "bubble.left.and.bubble.right.fill",
                accentColor: LumiTheme.chatGptGreen,
                badgeText: "\(storage.sessions.count)"
            )

            navButton(
                destination: .modelProviders,
                title: "AI Game Models",
                icon: "cpu.fill",
                accentColor: Color(red: 0.96, green: 0.62, blue: 0.15),
                badgeText: "\(modelService.allAvailableModels.count)"
            )

            navButton(
                destination: .gameArcade,
                title: "Game Arcade",
                icon: "gamecontroller.fill",
                accentColor: Color(red: 0.20, green: 0.70, blue: 0.95),
                badgeText: "\(sandboxEngine.allProjects.count)"
            )

            navButton(
                destination: .voiceRoom,
                title: "Voice Director",
                icon: "mic.fill",
                accentColor: Color(red: 0.75, green: 0.40, blue: 0.95),
                badgeText: "Live"
            )
        }
    }

    private func navButton(
        destination: LumiSidebarDestination,
        title: String,
        icon: String,
        accentColor: Color,
        badgeText: String? = nil
    ) -> some View {
        let isSelected = selectedDestination == destination
        return Button(action: {
            withAnimation(LumiTheme.quickSpring) {
                selectedDestination = destination
            }
        }) {
            HStack(spacing: 8) {
                // Icon Capsule Box
                ZStack {
                    RoundedRectangle(cornerRadius: 5, style: .continuous)
                        .fill(isSelected ? accentColor.opacity(0.18) : (colorScheme == .dark ? Color.white.opacity(0.04) : Color.black.opacity(0.03)))
                        .frame(width: 22, height: 22)

                    Image(systemName: icon)
                        .font(.system(size: 10.5, weight: .semibold))
                        .foregroundColor(isSelected ? accentColor : LumiTheme.textSecondary(for: colorScheme))
                }

                Text(title)
                    .font(.system(size: 12, weight: isSelected ? .semibold : .medium))
                    .foregroundColor(isSelected ? LumiTheme.textPrimary(for: colorScheme) : LumiTheme.textSecondary(for: colorScheme))

                Spacer()

                if let badge = badgeText {
                    Text(badge)
                        .font(.system(size: 9.5, weight: .medium, design: .monospaced))
                        .foregroundColor(isSelected ? accentColor : LumiTheme.textTertiary(for: colorScheme))
                        .padding(.horizontal, 5)
                        .padding(.vertical, 1.5)
                        .background(
                            RoundedRectangle(cornerRadius: 4, style: .continuous)
                                .fill(isSelected ? accentColor.opacity(0.12) : (colorScheme == .dark ? Color.white.opacity(0.04) : Color.black.opacity(0.03)))
                        )
                }
            }
            .padding(.horizontal, 8)
            .padding(.vertical, 5)
            .background(
                RoundedRectangle(cornerRadius: 6, style: .continuous)
                    .fill(
                        isSelected
                            ? (colorScheme == .dark ? Color.white.opacity(0.07) : Color.black.opacity(0.05))
                            : Color.clear
                    )
            )
            .overlay(
                RoundedRectangle(cornerRadius: 6, style: .continuous)
                    .stroke(
                        isSelected
                            ? (colorScheme == .dark ? Color.white.opacity(0.08) : Color.black.opacity(0.06))
                            : Color.clear,
                        lineWidth: 0.5
                    )
            )
        }
        .buttonStyle(.plain)
    }

    // MARK: - Bottom Tools Row

    @ViewBuilder
    private var bottomToolsRow: some View {
        HStack(spacing: 4) {
            Button(action: {
                withAnimation(LumiTheme.quickSpring) {
                    selectedDestination = .settings
                }
            }) {
                HStack(spacing: 5) {
                    Image(systemName: "gearshape.fill")
                        .font(.system(size: 10.5))
                    Text("Settings")
                        .font(.system(size: 11, weight: selectedDestination == .settings ? .semibold : .medium))
                }
                .foregroundColor(selectedDestination == .settings ? LumiTheme.chatGptGreen : LumiTheme.textSecondary(for: colorScheme))
                .frame(maxWidth: .infinity)
                .padding(.vertical, 5)
                .background(
                    RoundedRectangle(cornerRadius: 6, style: .continuous)
                        .fill(selectedDestination == .settings ? (colorScheme == .dark ? Color.white.opacity(0.08) : Color.black.opacity(0.06)) : Color.clear)
                )
                .overlay(
                    RoundedRectangle(cornerRadius: 6, style: .continuous)
                        .stroke(selectedDestination == .settings ? LumiTheme.chatGptGreen.opacity(0.3) : Color.clear, lineWidth: 0.5)
                )
            }
            .buttonStyle(.plain)

            Button(action: {
                withAnimation(LumiTheme.quickSpring) {
                    selectedDestination = .doctor
                }
            }) {
                HStack(spacing: 5) {
                    Image(systemName: "stethoscope")
                        .font(.system(size: 10.5))
                    Text("Doctor")
                        .font(.system(size: 11, weight: selectedDestination == .doctor ? .semibold : .medium))
                }
                .foregroundColor(selectedDestination == .doctor ? LumiTheme.chatGptGreen : LumiTheme.textSecondary(for: colorScheme))
                .frame(maxWidth: .infinity)
                .padding(.vertical, 5)
                .background(
                    RoundedRectangle(cornerRadius: 6, style: .continuous)
                        .fill(selectedDestination == .doctor ? (colorScheme == .dark ? Color.white.opacity(0.08) : Color.black.opacity(0.06)) : Color.clear)
                )
                .overlay(
                    RoundedRectangle(cornerRadius: 6, style: .continuous)
                        .stroke(selectedDestination == .doctor ? LumiTheme.chatGptGreen.opacity(0.3) : Color.clear, lineWidth: 0.5)
                )
            }
            .buttonStyle(.plain)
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
        return result
    }

    @ViewBuilder
    private func sessionSection(title: String, sessions: [Session]) -> some View {
        VStack(alignment: .leading, spacing: 2) {
            HStack {
                Text(title)
                    .font(.system(size: 9, weight: .bold, design: .monospaced))
                    .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                    .tracking(0.5)

                Spacer()

                Text("\(sessions.count)")
                    .font(.system(size: 8.5, weight: .medium, design: .monospaced))
                    .foregroundColor(LumiTheme.textTertiary(for: colorScheme).opacity(0.6))
            }
            .padding(.horizontal, 10)
            .padding(.top, 4)
            .padding(.bottom, 2)

            ForEach(sessions) { session in
                let isSessionSelected = session.id == selectedSessionId && selectedDestination == .chat
                ChatHistoryItemView(
                    session: session,
                    isSelected: isSessionSelected,
                    onSelect: {
                        selectedSessionId = session.id
                        selectedDestination = .chat
                    },
                    onRename: {
                        newTitleText = session.title
                        renamingSession = session
                    },
                    onPinToggle: {
                        storage.togglePin(id: session.id)
                    },
                    onDelete: {
                        handleDeleteSession(id: session.id)
                    },
                    onFork: {
                        let forked = storage.forkSession(from: session, at: nil)
                        selectedSessionId = forked.id
                        selectedDestination = .chat
                    }
                )
                .contextMenu {
                    Button("Rename Thread") {
                        newTitleText = session.title
                        renamingSession = session
                    }
                    Button(session.isPinned ? "Unpin Thread" : "Pin to Top") {
                        storage.togglePin(id: session.id)
                    }
                    Button("Branch Conversation") {
                        let forked = storage.forkSession(from: session, at: nil)
                        selectedSessionId = forked.id
                        selectedDestination = .chat
                    }
                    Button("Export as Markdown...") {
                        exportSessionMarkdown(session)
                    }
                    Divider()
                    Button(role: .destructive, action: { handleDeleteSession(id: session.id) }) {
                        Text("Delete Thread")
                    }
                }
            }
        }
    }

    private func handleDeleteSession(id: String) {
        storage.deleteSession(id: id)
        if selectedSessionId == id || !storage.sessions.contains(where: { $0.id == selectedSessionId }) {
            if let next = storage.sessions.first {
                selectedSessionId = next.id
            } else {
                let created = storage.createNewSession()
                selectedSessionId = created.id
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
            Text("Rename Thread")
                .font(.system(size: 14, weight: .semibold))

            TextField("Thread Title", text: $newTitleText)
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
