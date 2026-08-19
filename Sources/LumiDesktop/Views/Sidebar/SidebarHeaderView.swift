import SwiftUI

/// Sidebar top header with New Chat button and search input.
public struct SidebarHeaderView: View {
    @Binding var searchText: String
    let onNewChat: () -> Void

    @Environment(\.colorScheme) private var colorScheme
    @State private var isNewChatHovered: Bool = false

    public var body: some View {
        VStack(spacing: 10) {
            // New Chat Button
            Button(action: onNewChat) {
                HStack(spacing: 8) {
                    Image(systemName: "plus")
                        .font(.system(size: 13, weight: .bold))
                        .foregroundColor(LumiTheme.chatGptGreen)

                    Text("New chat")
                        .font(.system(size: 13, weight: .semibold))
                        .foregroundColor(LumiTheme.textPrimary(for: colorScheme))

                    Spacer()

                    Text("⌘N")
                        .font(.system(size: 10, weight: .medium, design: .monospaced))
                        .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                }
                .padding(.horizontal, 12)
                .padding(.vertical, 8)
                .background(
                    RoundedRectangle(cornerRadius: 8, style: .continuous)
                        .fill(isNewChatHovered
                              ? (colorScheme == .dark ? Color.white.opacity(0.08) : Color.black.opacity(0.06))
                              : (colorScheme == .dark ? Color.white.opacity(0.04) : Color.black.opacity(0.03)))
                )
                .overlay(
                    RoundedRectangle(cornerRadius: 8, style: .continuous)
                        .stroke(LumiTheme.border(for: colorScheme), lineWidth: 0.6)
                )
            }
            .buttonStyle(.plain)
            .onHover { isNewChatHovered = $0 }
            .keyboardShortcut("n", modifiers: .command)

            // Search Bar
            HStack(spacing: 6) {
                Image(systemName: "magnifyingglass")
                    .font(.system(size: 11))
                    .foregroundColor(LumiTheme.textTertiary(for: colorScheme))

                TextField("Search chats...", text: $searchText)
                    .textFieldStyle(.plain)
                    .font(.system(size: 12))

                if !searchText.isEmpty {
                    Button(action: { searchText = "" }) {
                        Image(systemName: "xmark.circle.fill")
                            .font(.system(size: 10))
                            .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                    }
                    .buttonStyle(.plain)
                }
            }
            .padding(.horizontal, 8)
            .padding(.vertical, 6)
            .background(
                RoundedRectangle(cornerRadius: 6, style: .continuous)
                    .fill(colorScheme == .dark ? Color.white.opacity(0.04) : Color.black.opacity(0.03))
            )
        }
        .padding(.horizontal, 10)
        .padding(.top, 12)
        .padding(.bottom, 6)
    }
}
