import SwiftUI

/// Bespoke agency-quality Sidebar Header with glowing live beacon, tactile New Chat action, and recessed search bar.
public struct SidebarHeaderView: View {
    @Binding var searchText: String
    let onNewChat: () -> Void

    @Environment(\.colorScheme) private var colorScheme
    @State private var isNewChatHovered: Bool = false

    public var body: some View {
        VStack(spacing: 8) {
            // Workspace Brand & Tactile New Thread Button
            HStack(spacing: 8) {
                brandBadge
                Spacer()
                newChatButton
            }
            .padding(.horizontal, 10)
            .padding(.top, 10)

            // Recessed Search Input
            searchBar
                .padding(.horizontal, 10)
        }
    }

    private var brandBadge: some View {
        HStack(spacing: 7) {
            ZStack {
                Circle()
                    .fill(LumiTheme.chatGptGreen.opacity(0.2))
                    .frame(width: 18, height: 18)

                Circle()
                    .fill(LumiTheme.chatGptGreen)
                    .frame(width: 7, height: 7)
                    .shadow(color: LumiTheme.chatGptGreen.opacity(0.8), radius: 3)
            }

            VStack(alignment: .leading, spacing: 0) {
                Text("LUMI")
                    .font(.system(size: 13, weight: .bold, design: .rounded))
                    .foregroundColor(LumiTheme.textPrimary(for: colorScheme))
                    .tracking(0.6)

                Text("STUDIO CORE")
                    .font(.system(size: 8.5, weight: .bold, design: .monospaced))
                    .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                    .tracking(0.8)
            }
        }
        .padding(.leading, 2)
    }

    private var newChatButton: some View {
        Button(action: onNewChat) {
            HStack(spacing: 5) {
                Image(systemName: "plus")
                    .font(.system(size: 10, weight: .bold))
                    .foregroundColor(LumiTheme.chatGptGreen)

                Text("New")
                    .font(.system(size: 11.5, weight: .semibold))
                    .foregroundColor(LumiTheme.textPrimary(for: colorScheme))

                Text("⌘N")
                    .font(.system(size: 9, weight: .medium, design: .monospaced))
                    .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                    .padding(.horizontal, 3.5)
                    .padding(.vertical, 1)
                    .background(
                        RoundedRectangle(cornerRadius: 3)
                            .fill(colorScheme == .dark ? Color.white.opacity(0.06) : Color.black.opacity(0.04))
                    )
            }
            .padding(.horizontal, 8)
            .padding(.vertical, 4.5)
            .background(newChatBackground)
            .overlay(newChatBorder)
            .shadow(color: Color.black.opacity(colorScheme == .dark ? 0.2 : 0.03), radius: isNewChatHovered ? 3 : 1, x: 0, y: 1)
        }
        .buttonStyle(.plain)
        .onHover { isNewChatHovered = $0 }
        .keyboardShortcut("n", modifiers: .command)
    }

    private var newChatBackground: some View {
        let darkBg = isNewChatHovered ? Color.white.opacity(0.08) : Color.white.opacity(0.035)
        let lightBg = isNewChatHovered ? Color.black.opacity(0.06) : Color.black.opacity(0.025)
        return RoundedRectangle(cornerRadius: 6, style: .continuous)
            .fill(colorScheme == .dark ? darkBg : lightBg)
    }

    private var newChatBorder: some View {
        let strokeColor: Color
        if isNewChatHovered {
            strokeColor = LumiTheme.chatGptGreen.opacity(0.4)
        } else {
            strokeColor = colorScheme == .dark ? Color.white.opacity(0.08) : Color.black.opacity(0.06)
        }
        return RoundedRectangle(cornerRadius: 6, style: .continuous)
            .stroke(strokeColor, lineWidth: 0.6)
    }

    private var searchBar: some View {
        HStack(spacing: 6) {
            Image(systemName: "magnifyingglass")
                .font(.system(size: 10.5, weight: .medium))
                .foregroundColor(LumiTheme.textTertiary(for: colorScheme))

            TextField("Quick search...", text: $searchText)
                .textFieldStyle(.plain)
                .font(.system(size: 11.5))

            if !searchText.isEmpty {
                Button(action: { searchText = "" }) {
                    Image(systemName: "xmark.circle.fill")
                        .font(.system(size: 10))
                        .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                }
                .buttonStyle(.plain)
            } else {
                Text("⌘K")
                    .font(.system(size: 8.5, weight: .semibold, design: .monospaced))
                    .foregroundColor(LumiTheme.textTertiary(for: colorScheme).opacity(0.6))
                    .padding(.horizontal, 3.5)
                    .padding(.vertical, 1)
                    .background(
                        RoundedRectangle(cornerRadius: 3)
                            .fill(colorScheme == .dark ? Color.white.opacity(0.05) : Color.black.opacity(0.03))
                    )
            }
        }
        .padding(.horizontal, 8)
        .padding(.vertical, 5)
        .background(
            RoundedRectangle(cornerRadius: 6, style: .continuous)
                .fill(colorScheme == .dark ? Color(red: 0.11, green: 0.11, blue: 0.13) : Color(red: 0.94, green: 0.94, blue: 0.95))
        )
        .overlay(
            RoundedRectangle(cornerRadius: 6, style: .continuous)
                .stroke(
                    colorScheme == .dark ? Color.white.opacity(0.06) : Color.black.opacity(0.05),
                    lineWidth: 0.6
                )
        )
    }
}
