import SwiftUI
import AppKit
import WebKit

public enum ArcadeFilterCategory: String, CaseIterable {
    case all = "All Games"
    case myGames = "My Created Games"
    case presets = "Arcade Classics"
    case actionAdventure = "Action & Adventure"
    case racing3d = "3D & Racing"

    public var icon: String {
        switch self {
        case .all: return "sparkles"
        case .myGames: return "person.crop.circle.fill"
        case .presets: return "star.fill"
        case .actionAdventure: return "shield.fill"
        case .racing3d: return "cube.fill"
        }
    }
}

/// Visual, plug-and-play Game Arcade.
/// Displays the full game library and features an embedded full-screen Live Game Player with voice remixing.
public struct GameArcadeGalleryView: View {
    @ObservedObject var sandboxEngine: UniversalSandboxEngine
    let onPlayGame: (ProductProject) -> Void
    let onRemixInChat: (ProductProject) -> Void
    let onClose: () -> Void

    @Environment(\.colorScheme) private var colorScheme
    @ObservedObject private var speechService = SpeechToTextService.shared

    @State private var isPlayingActiveGame: Bool = false
    @State private var searchQuery: String = ""
    @State private var selectedCategory: ArcadeFilterCategory = .all
    @State private var quickPromptText: String = ""
    @State private var createdPromptTitle: String = ""
    @State private var isCreatingGame: Bool = false
    @State private var hoveredGameId: String? = nil
    @State private var qrProject: ProductProject? = nil
    @State private var gameReloadTrigger: UUID = UUID()
    @State private var liveRemixText: String = ""
    @State private var isRemixing: Bool = false

    private let columns = [
        GridItem(.adaptive(minimum: 280, maximum: 380), spacing: 16)
    ]

    public var body: some View {
        ZStack {
            if isCreatingGame {
                AgentWorkingViewportView(
                    bridge: LumiBridgeService.shared,
                    promptTitle: createdPromptTitle.isEmpty ? "Crafting Your Game..." : createdPromptTitle,
                    onCancel: { isCreatingGame = false }
                )
                .transition(.opacity)
            } else if isPlayingActiveGame, let activeGame = sandboxEngine.activeProject {
                liveGamePlayerView(game: activeGame)
                    .transition(.opacity)
            } else {
                galleryGridView
                    .transition(.opacity)
            }
        }
        .frame(maxWidth: .infinity, maxHeight: .infinity)
        .background(colorScheme == .dark ? Color(red: 0.10, green: 0.10, blue: 0.12) : Color(red: 0.98, green: 0.98, blue: 0.99))
        .sheet(item: $qrProject) { proj in
            LanQrCodeModalView(urlString: proj.lanServerUrl, gameTitle: proj.name) {
                qrProject = nil
            }
        }
    }

    // MARK: - Gallery Grid View

    private var galleryGridView: some View {
        VStack(spacing: 0) {
            // Header Bar
            headerBar

            Divider().opacity(0.2)

            // Quick Create / Voice Prompt Dock
            VStack(spacing: 8) {
                quickVoiceCreateDock

                // Quick Starter Game Chips
                ScrollView(.horizontal, showsIndicators: false) {
                    HStack(spacing: 6) {
                        Text("Suggested:")
                            .font(.system(size: 10, weight: .bold, design: .monospaced))
                            .foregroundColor(LumiTheme.textTertiary(for: colorScheme))

                        starterGameChip(title: "🏓 Retro Neon Pong", prompt: "Make a neon retro pong game with smooth paddle physics and sound")
                        starterGameChip(title: "🏎️ 3D Cyber Racer", prompt: "3D futuristic racer with neon tracks and speed boosts")
                        starterGameChip(title: "🥷 Pixel Ninja", prompt: "2D retro pixel ninja game with double jumps and coins")
                        starterGameChip(title: "🚀 Cosmic Dogfight", prompt: "3D space dogfight game in an asteroid field with lasers")
                        starterGameChip(title: "👾 Chiptune Defender", prompt: "8-bit base defense arcade game with chiptune synthesizer")
                    }
                }
            }
            .padding(.horizontal, 20)
            .padding(.vertical, 10)

            Divider().opacity(0.15)

            // Category Pills & Search Filter
            filterBar
                .padding(.horizontal, 20)
                .padding(.vertical, 8)

            Divider().opacity(0.15)

            // Main Games Grid
            ScrollView {
                VStack(spacing: 16) {
                    if filteredGames.isEmpty {
                        emptyGamesView
                            .frame(maxWidth: .infinity, minHeight: 280)
                    } else {
                        LazyVGrid(columns: columns, spacing: 16) {
                            ForEach(filteredGames) { game in
                                arcadeGameCard(game: game)
                            }
                        }
                        .padding(.horizontal, 20)
                        .padding(.top, 14)
                    }
                }
                .padding(.bottom, 24)
            }
        }
    }

    private func starterGameChip(title: String, prompt: String) -> some View {
        Button(action: {
            quickPromptText = prompt
            createGameFromPrompt()
        }) {
            Text(title)
                .font(.system(size: 11, weight: .medium))
                .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                .padding(.horizontal, 8)
                .padding(.vertical, 4)
                .background(
                    RoundedRectangle(cornerRadius: 6)
                        .fill(colorScheme == .dark ? Color.white.opacity(0.05) : Color.black.opacity(0.04))
                )
                .overlay(
                    RoundedRectangle(cornerRadius: 6)
                        .stroke(LumiTheme.border(for: colorScheme), lineWidth: 0.7)
                )
        }
        .buttonStyle(.plain)
    }

    // MARK: - Live Game Player View (Full Screen Playable Stage)

    private func liveGamePlayerView(game: ProductProject) -> some View {
        let gameUrl = URL(fileURLWithPath: "\(game.sandboxDirectory)/index.html")

        return VStack(spacing: 0) {
            // Top Player Header Bar
            HStack(spacing: 10) {
                Button(action: {
                    withAnimation(LumiTheme.quickSpring) {
                        isPlayingActiveGame = false
                    }
                }) {
                    HStack(spacing: 5) {
                        Image(systemName: "chevron.left")
                            .font(.system(size: 11, weight: .bold))
                        Text("Game Arcade")
                            .font(.system(size: 12, weight: .semibold))
                    }
                    .foregroundColor(LumiTheme.textPrimary(for: colorScheme))
                    .padding(.horizontal, 10)
                    .padding(.vertical, 5)
                    .background(
                        RoundedRectangle(cornerRadius: 6)
                            .fill(colorScheme == .dark ? Color.white.opacity(0.06) : Color.black.opacity(0.04))
                    )
                }
                .buttonStyle(.plain)

                Divider().frame(height: 16).opacity(0.3)

                // Game Title & Genre
                HStack(spacing: 8) {
                    Text(game.name)
                        .font(.system(size: 14, weight: .bold))
                        .foregroundColor(LumiTheme.textPrimary(for: colorScheme))

                    Text(game.archetype.gameGenre)
                        .font(.system(size: 10.5, weight: .medium))
                        .foregroundColor(LumiTheme.chatGptGreen)
                        .padding(.horizontal, 7)
                        .padding(.vertical, 2)
                        .background(Capsule().fill(LumiTheme.chatGptGreen.opacity(0.12)))
                }

                Spacer()

                // 60 FPS Indicator
                HStack(spacing: 4) {
                    Circle().fill(Color.green).frame(width: 5, height: 5)
                    Text("60 FPS")
                        .font(.system(size: 10, weight: .bold, design: .monospaced))
                        .foregroundColor(LumiTheme.chatGptGreen)
                }
                .padding(.horizontal, 8)
                .padding(.vertical, 4)
                .background(Capsule().fill(LumiTheme.chatGptGreen.opacity(0.12)))

                // Restart Game Button
                Button(action: {
                    gameReloadTrigger = UUID()
                }) {
                    HStack(spacing: 4) {
                        Image(systemName: "arrow.clockwise")
                        Text("Restart")
                    }
                    .font(.system(size: 11, weight: .semibold))
                    .foregroundColor(LumiTheme.textPrimary(for: colorScheme))
                    .padding(.horizontal, 9)
                    .padding(.vertical, 5)
                    .background(
                        RoundedRectangle(cornerRadius: 6)
                            .fill(colorScheme == .dark ? Color.white.opacity(0.06) : Color.black.opacity(0.04))
                    )
                }
                .buttonStyle(.plain)
                .help("Restart Game Loop")

                // Mobile QR Button
                Button(action: { qrProject = game }) {
                    Image(systemName: "iphone.radiowaves.left.and.right")
                        .font(.system(size: 11))
                        .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                        .padding(6)
                        .background(
                            RoundedRectangle(cornerRadius: 6)
                                .fill(colorScheme == .dark ? Color.white.opacity(0.06) : Color.black.opacity(0.04))
                        )
                }
                .buttonStyle(.plain)
                .help("Play on iPhone / iPad over WiFi")

                // Open in External Browser Button
                if let url = URL(string: game.localServerUrl) {
                    Button(action: { NSWorkspace.shared.open(url) }) {
                        Image(systemName: "safari")
                            .font(.system(size: 11))
                            .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                            .padding(6)
                            .background(
                                RoundedRectangle(cornerRadius: 6)
                                    .fill(colorScheme == .dark ? Color.white.opacity(0.06) : Color.black.opacity(0.04))
                            )
                    }
                    .buttonStyle(.plain)
                    .help("Open in Safari / Chrome")
                }

                // Remix in Chat Button
                Button(action: {
                    onRemixInChat(game)
                }) {
                    HStack(spacing: 4) {
                        Image(systemName: "bubble.left.and.bubble.right.fill")
                        Text("Remix in Chat")
                    }
                    .font(.system(size: 11, weight: .bold))
                    .foregroundColor(.white)
                    .padding(.horizontal, 10)
                    .padding(.vertical, 5)
                    .background(Capsule().fill(LumiTheme.chatGptGreen))
                }
                .buttonStyle(.plain)
            }
            .padding(.horizontal, 16)
            .padding(.vertical, 8)
            .background(colorScheme == .dark ? Color(red: 0.12, green: 0.12, blue: 0.14) : Color(white: 0.97))

            Divider().opacity(0.2)

            // Interactive Full-Screen Game Viewport
            ZStack {
                Color.black

                ArcadeWebViewRepresentable(
                    url: gameUrl,
                    reloadTrigger: gameReloadTrigger,
                    onError: { sandboxEngine.handleRuntimeError($0) }
                )
                .frame(maxWidth: .infinity, maxHeight: .infinity)
            }
            .frame(maxWidth: .infinity, maxHeight: .infinity)

            Divider().opacity(0.2)

            // In-Game Live Voice & Chat Prompt Bar
            HStack(spacing: 10) {
                Image(systemName: "sparkles")
                    .foregroundColor(LumiTheme.chatGptGreen)

                TextField("Speak (⌘⇧V) or type to modify this game (e.g. 'Increase jump height and add laser cannons')...", text: $liveRemixText)
                    .textFieldStyle(.plain)
                    .font(.system(size: 12))
                    .onSubmit(executeLiveRemix)

                // Voice Dictation
                Button(action: toggleLiveVoice) {
                    HStack(spacing: 4) {
                        Image(systemName: speechService.isListening ? "mic.fill" : "mic")
                            .foregroundColor(speechService.isListening ? .red : LumiTheme.chatGptGreen)
                        Text(speechService.isListening ? "Listening..." : "Voice (⌘⇧V)")
                            .font(.system(size: 10.5, weight: .semibold))
                            .foregroundColor(speechService.isListening ? .red : LumiTheme.chatGptGreen)
                    }
                    .padding(.horizontal, 8)
                    .padding(.vertical, 4)
                    .background(Capsule().fill(speechService.isListening ? Color.red.opacity(0.15) : LumiTheme.chatGptGreen.opacity(0.12)))
                }
                .buttonStyle(.plain)

                // Apply Change Button
                Button(action: executeLiveRemix) {
                    HStack(spacing: 4) {
                        if isRemixing {
                            ProgressView().scaleEffect(0.6)
                        } else {
                            Image(systemName: "bolt.fill")
                        }
                        Text(isRemixing ? "Applying..." : "Apply Live Change")
                    }
                    .font(.system(size: 11, weight: .bold))
                    .foregroundColor(.white)
                    .padding(.horizontal, 12)
                    .padding(.vertical, 5)
                    .background(Capsule().fill(LumiTheme.chatGptGreen))
                }
                .buttonStyle(.plain)
                .disabled(liveRemixText.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty || isRemixing)
            }
            .padding(.horizontal, 16)
            .padding(.vertical, 8)
            .background(colorScheme == .dark ? Color(red: 0.12, green: 0.12, blue: 0.14) : Color(white: 0.98))
        }
    }

    // MARK: - Header Bar

    private var headerBar: some View {
        HStack(spacing: 10) {
            ZStack {
                Circle()
                    .fill(LumiTheme.chatGptGreen.opacity(0.18))
                    .frame(width: 32, height: 32)
                Image(systemName: "gamecontroller.fill")
                    .font(.system(size: 15, weight: .bold))
                    .foregroundColor(LumiTheme.chatGptGreen)
            }

            VStack(alignment: .leading, spacing: 1) {
                HStack(spacing: 6) {
                    Text("LUMI Game Arcade")
                        .font(.system(size: 15, weight: .bold))
                        .foregroundColor(LumiTheme.textPrimary(for: colorScheme))

                    Text("(\(filteredGames.count) Games)")
                        .font(.system(size: 11, weight: .semibold, design: .monospaced))
                        .foregroundColor(LumiTheme.chatGptGreen)
                }

                Text("Pick any game to play instantly, or describe a new game with your voice.")
                    .font(.system(size: 11))
                    .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
            }

            Spacer()

            Button(action: pickRandomGame) {
                HStack(spacing: 5) {
                    Image(systemName: "dice.fill")
                    Text("Random Game 🎲")
                }
                .font(.system(size: 11.5, weight: .bold))
                .foregroundColor(LumiTheme.chatGptGreen)
                .padding(.horizontal, 10)
                .padding(.vertical, 6)
                .background(
                    RoundedRectangle(cornerRadius: 6)
                        .fill(LumiTheme.chatGptGreen.opacity(0.12))
                )
            }
            .buttonStyle(.plain)
            .help("Pick a random game to play")

            Button(action: onClose) {
                Image(systemName: "xmark")
                    .font(.system(size: 11, weight: .bold))
                    .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                    .padding(6)
            }
            .buttonStyle(.plain)
        }
        .padding(.horizontal, 20)
        .padding(.vertical, 10)
    }

    // MARK: - Quick Voice Create Dock

    private var quickVoiceCreateDock: some View {
        HStack(spacing: 10) {
            Image(systemName: "sparkles")
                .font(.system(size: 14, weight: .semibold))
                .foregroundColor(LumiTheme.chatGptGreen)

            TextField("Describe any game you want to create (e.g. '3D hover racer on Mars with speed boosts')...", text: $quickPromptText)
                .textFieldStyle(.plain)
                .font(.system(size: 12.5))
                .onSubmit(createGameFromPrompt)

            // Voice Dictation Button
            Button(action: toggleVoice) {
                HStack(spacing: 4) {
                    Image(systemName: speechService.isListening ? "mic.fill" : "mic")
                        .foregroundColor(speechService.isListening ? .red : LumiTheme.chatGptGreen)
                    Text(speechService.isListening ? "Listening..." : "Voice (⌘⇧V)")
                        .font(.system(size: 11, weight: .semibold))
                        .foregroundColor(speechService.isListening ? .red : LumiTheme.chatGptGreen)
                }
                .padding(.horizontal, 9)
                .padding(.vertical, 5)
                .background(
                    Capsule().fill(speechService.isListening ? Color.red.opacity(0.15) : LumiTheme.chatGptGreen.opacity(0.12))
                )
            }
            .buttonStyle(.plain)

            // Create Game Button
            Button(action: createGameFromPrompt) {
                HStack(spacing: 5) {
                    if isCreatingGame {
                        ProgressView()
                            .scaleEffect(0.6)
                    } else {
                        Image(systemName: "bolt.fill")
                    }
                    Text(isCreatingGame ? "Creating..." : "Create Game")
                }
                .font(.system(size: 11.5, weight: .bold))
                .foregroundColor(.white)
                .padding(.horizontal, 14)
                .padding(.vertical, 6)
                .background(
                    Capsule().fill(LumiTheme.chatGptGreen)
                )
            }
            .buttonStyle(.plain)
            .disabled(quickPromptText.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty || isCreatingGame)
        }
        .padding(8)
        .background(
            RoundedRectangle(cornerRadius: 8)
                .fill(colorScheme == .dark ? Color.white.opacity(0.04) : Color.black.opacity(0.03))
        )
        .overlay(
            RoundedRectangle(cornerRadius: 8)
                .stroke(LumiTheme.border(for: colorScheme), lineWidth: 0.8)
        )
    }

    // MARK: - Category & Search Filter Bar

    private var filterBar: some View {
        HStack(spacing: 12) {
            // Category Switcher
            ScrollView(.horizontal, showsIndicators: false) {
                HStack(spacing: 4) {
                    ForEach(ArcadeFilterCategory.allCases, id: \.self) { cat in
                        Button(action: {
                            withAnimation(LumiTheme.quickSpring) {
                                selectedCategory = cat
                            }
                        }) {
                            HStack(spacing: 4) {
                                Image(systemName: cat.icon)
                                    .font(.system(size: 10))
                                Text(cat.rawValue)
                                    .font(.system(size: 11, weight: selectedCategory == cat ? .bold : .regular))
                            }
                            .foregroundColor(selectedCategory == cat ? LumiTheme.chatGptGreen : LumiTheme.textSecondary(for: colorScheme))
                            .padding(.horizontal, 10)
                            .padding(.vertical, 5)
                            .background(
                                RoundedRectangle(cornerRadius: 6)
                                    .fill(selectedCategory == cat ? LumiTheme.chatGptGreen.opacity(0.14) : Color.clear)
                            )
                        }
                        .buttonStyle(.plain)
                    }
                }
            }

            Spacer()

            // Search Bar
            HStack(spacing: 6) {
                Image(systemName: "magnifyingglass")
                    .font(.system(size: 11))
                    .foregroundColor(LumiTheme.textTertiary(for: colorScheme))

                TextField("Search games...", text: $searchQuery)
                    .textFieldStyle(.plain)
                    .font(.system(size: 11))
                    .frame(width: 130)

                if !searchQuery.isEmpty {
                    Button(action: { searchQuery = "" }) {
                        Image(systemName: "xmark.circle.fill")
                            .font(.system(size: 10))
                            .foregroundColor(LumiTheme.textTertiary(for: colorScheme))
                    }
                    .buttonStyle(.plain)
                }
            }
            .padding(.horizontal, 8)
            .padding(.vertical, 4)
            .background(
                RoundedRectangle(cornerRadius: 6)
                    .fill(colorScheme == .dark ? Color.white.opacity(0.04) : Color.black.opacity(0.03))
            )
        }
    }

    // MARK: - Game Card View

    private func arcadeGameCard(game: ProductProject) -> some View {
        let isAct = sandboxEngine.activeProject?.id == game.id
        let isHov = hoveredGameId == game.id

        return VStack(alignment: .leading, spacing: 10) {
            // Visual Card Banner
            ZStack(alignment: .topLeading) {
                RoundedRectangle(cornerRadius: 8)
                    .fill(
                        LinearGradient(
                            colors: gradientColors(for: game),
                            startPoint: .topLeading,
                            endPoint: .bottomTrailing
                        )
                    )
                    .frame(height: 76)
                    .overlay(
                        HStack {
                            Spacer()
                            Image(systemName: game.archetype.systemIcon)
                                .font(.system(size: 38, weight: .bold))
                                .foregroundColor(.white.opacity(0.18))
                                .padding(.trailing, 10)
                        }
                    )

                HStack {
                    Text(game.archetype.gameGenre)
                        .font(.system(size: 10, weight: .bold))
                        .foregroundColor(.white)
                        .padding(.horizontal, 7)
                        .padding(.vertical, 3)
                        .background(Capsule().fill(Color.black.opacity(0.4)))

                    Spacer()

                    HStack(spacing: 4) {
                        Circle().fill(Color.green).frame(width: 5, height: 5)
                        Text("60 FPS")
                            .font(.system(size: 9.5, weight: .bold, design: .monospaced))
                            .foregroundColor(.white)
                    }
                    .padding(.horizontal, 6)
                    .padding(.vertical, 3)
                    .background(Capsule().fill(Color.black.opacity(0.4)))
                }
                .padding(8)
            }

            // Game Title & Description
            VStack(alignment: .leading, spacing: 3) {
                Text(game.name)
                    .font(.system(size: 14, weight: .bold))
                    .foregroundColor(LumiTheme.textPrimary(for: colorScheme))
                    .lineLimit(1)

                Text(game.gameplayDescription)
                    .font(.system(size: 11))
                    .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                    .lineLimit(2)
                    .fixedSize(horizontal: false, vertical: true)
                    .frame(minHeight: 28, alignment: .topLeading)
            }
            .padding(.horizontal, 2)

            Spacer(minLength: 2)

            // Primary Action Buttons
            HStack(spacing: 6) {
                // Play Game Button
                Button(action: {
                    sandboxEngine.selectProject(id: game.id)
                    withAnimation(LumiTheme.quickSpring) {
                        isPlayingActiveGame = true
                    }
                    onPlayGame(game)
                }) {
                    HStack(spacing: 5) {
                        Image(systemName: "play.fill")
                            .font(.system(size: 11, weight: .bold))
                        Text("Play Game")
                            .font(.system(size: 12, weight: .bold))
                    }
                    .foregroundColor(.white)
                    .frame(maxWidth: .infinity)
                    .padding(.vertical, 6)
                    .background(
                        RoundedRectangle(cornerRadius: 6)
                            .fill(LumiTheme.chatGptGreen)
                    )
                }
                .buttonStyle(.plain)

                // Mobile LAN QR Button
                Button(action: { qrProject = game }) {
                    Image(systemName: "iphone.radiowaves.left.and.right")
                        .font(.system(size: 11))
                        .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                        .frame(width: 28, height: 28)
                        .background(
                            RoundedRectangle(cornerRadius: 6)
                                .fill(colorScheme == .dark ? Color.white.opacity(0.06) : Color.black.opacity(0.04))
                        )
                }
                .buttonStyle(.plain)
                .help("Play on iPhone / iPad over WiFi")

                // Remix in Chat Button
                Button(action: {
                    onRemixInChat(game)
                }) {
                    Image(systemName: "bubble.left.and.text.bubble.right.fill")
                        .font(.system(size: 11))
                        .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                        .frame(width: 28, height: 28)
                        .background(
                            RoundedRectangle(cornerRadius: 6)
                                .fill(colorScheme == .dark ? Color.white.opacity(0.06) : Color.black.opacity(0.04))
                        )
                }
                .buttonStyle(.plain)
                .help("Remix or customize this game with Voice/Chat")

                if !game.isPreset {
                    Button(action: {
                        withAnimation(LumiTheme.quickSpring) {
                            sandboxEngine.deleteProject(id: game.id)
                        }
                    }) {
                        Image(systemName: "trash")
                            .font(.system(size: 11))
                            .foregroundColor(Color.red.opacity(0.8))
                            .frame(width: 28, height: 28)
                            .background(
                                RoundedRectangle(cornerRadius: 6)
                                    .fill(Color.red.opacity(0.08))
                            )
                    }
                    .buttonStyle(.plain)
                    .help("Delete Game")
                }
            }
        }
        .padding(12)
        .background(
            RoundedRectangle(cornerRadius: 12)
                .fill(colorScheme == .dark ? Color(red: 0.13, green: 0.13, blue: 0.15) : Color.white)
        )
        .overlay(
            RoundedRectangle(cornerRadius: 12)
                .stroke(
                    isAct ? LumiTheme.chatGptGreen : (isHov ? LumiTheme.chatGptGreen.opacity(0.4) : LumiTheme.border(for: colorScheme)),
                    lineWidth: isAct ? 1.4 : 0.8
                )
        )
        .shadow(color: Color.black.opacity(isHov ? 0.15 : 0.03), radius: isHov ? 8 : 2, x: 0, y: 3)
        .onHover { hover in
            hoveredGameId = hover ? game.id : nil
        }
    }

    private func gradientColors(for game: ProductProject) -> [Color] {
        switch game.archetype {
        case .game3d, .spaceCombat3d:
            return [Color.indigo, Color.purple]
        case .phaserGame, .arcade2d:
            return [Color.teal, Color.cyan]
        case .kaboomGame, .isometricRpg:
            return [Color.orange, Color.red.opacity(0.8)]
        case .pixiJs, .godotWeb:
            return [Color.blue, Color.teal]
        case .babylon3d, .raylibCpp:
            return [Color.purple, Color.pink.opacity(0.8)]
        }
    }

    // MARK: - Empty State View

    private var emptyGamesView: some View {
        VStack(spacing: 12) {
            Image(systemName: "gamecontroller")
                .font(.system(size: 36))
                .foregroundColor(LumiTheme.textTertiary(for: colorScheme))

            Text("No games found")
                .font(.system(size: 14, weight: .bold))
                .foregroundColor(LumiTheme.textPrimary(for: colorScheme))

            Text("Try searching for a different title or speak a game idea above!")
                .font(.system(size: 12))
                .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
        }
    }

    // MARK: - Logic

    private var filteredGames: [ProductProject] {
        var list = sandboxEngine.allProjects

        switch selectedCategory {
        case .all:
            break
        case .myGames:
            list = list.filter { !$0.isPreset }
        case .presets:
            list = list.filter { $0.isPreset }
        case .actionAdventure:
            list = list.filter { $0.archetype == .phaserGame || $0.archetype == .kaboomGame || $0.archetype == .isometricRpg || $0.archetype == .godotWeb || $0.archetype == .arcade2d }
        case .racing3d:
            list = list.filter { $0.archetype == .game3d || $0.archetype == .spaceCombat3d || $0.archetype == .babylon3d || $0.archetype == .raylibCpp || $0.archetype == .pixiJs }
        }

        let q = searchQuery.trimmingCharacters(in: .whitespacesAndNewlines).lowercased()
        if !q.isEmpty {
            list = list.filter {
                $0.name.lowercased().contains(q) ||
                $0.gameplayDescription.lowercased().contains(q) ||
                $0.archetype.gameGenre.lowercased().contains(q)
            }
        }

        return list
    }

    private func toggleVoice() {
        if speechService.isListening {
            speechService.stopListening()
            if !speechService.interimTranscript.isEmpty {
                quickPromptText = speechService.interimTranscript
            }
        } else {
            speechService.startListening()
        }
    }

    private func toggleLiveVoice() {
        if speechService.isListening {
            speechService.stopListening()
            if !speechService.interimTranscript.isEmpty {
                liveRemixText = speechService.interimTranscript
            }
        } else {
            speechService.startListening()
        }
    }

    private func createGameFromPrompt() {
        let text = quickPromptText.trimmingCharacters(in: .whitespacesAndNewlines)
        guard !text.isEmpty else { return }
        createdPromptTitle = text
        quickPromptText = ""
        isCreatingGame = true

        DispatchQueue.main.asyncAfter(deadline: .now() + 1.2) {
            let game = sandboxEngine.createProductFromPrompt(text)
            isCreatingGame = false
            sandboxEngine.selectProject(id: game.id)
            withAnimation(LumiTheme.quickSpring) {
                isPlayingActiveGame = true
            }
            onPlayGame(game)
        }
    }

    private func executeLiveRemix() {
        guard let current = sandboxEngine.activeProject else { return }
        let text = liveRemixText.trimmingCharacters(in: .whitespacesAndNewlines)
        guard !text.isEmpty else { return }
        liveRemixText = ""
        isRemixing = true

        DispatchQueue.main.asyncAfter(deadline: .now() + 0.3) {
            let updated = sandboxEngine.createProductFromPrompt(
                "\(current.name): \(text)",
                customTitle: current.name,
                description: "\(current.gameplayDescription) + \(text)"
            )
            isRemixing = false
            sandboxEngine.selectProject(id: updated.id)
            gameReloadTrigger = UUID()
        }
    }

    private func pickRandomGame() {
        if let random = sandboxEngine.allProjects.randomElement() {
            sandboxEngine.selectProject(id: random.id)
            withAnimation(LumiTheme.quickSpring) {
                isPlayingActiveGame = true
            }
            onPlayGame(random)
        }
    }
}

// MARK: - AppKit WebKit WebView wrapper for Game Arcade Player

private struct ArcadeWebViewRepresentable: NSViewRepresentable {
    let url: URL
    let reloadTrigger: UUID
    let onError: (String) -> Void

    func makeCoordinator() -> Coordinator {
        Coordinator(self)
    }

    func makeNSView(context: Context) -> WKWebView {
        let config = WKWebViewConfiguration()
        let prefs = WKWebpagePreferences()
        prefs.allowsContentJavaScript = true
        config.defaultWebpagePreferences = prefs
        config.preferences.setValue(true, forKey: "allowFileAccessFromFileURLs")
        config.setValue(true, forKey: "allowUniversalAccessFromFileURLs")

        let userContent = WKUserContentController()
        userContent.add(context.coordinator, name: "lumiError")
        config.userContentController = userContent

        let webView = WKWebView(frame: .zero, configuration: config)
        webView.navigationDelegate = context.coordinator
        webView.setValue(false, forKey: "drawsBackground")

        if url.isFileURL {
            webView.loadFileURL(url, allowingReadAccessTo: url.deletingLastPathComponent())
        } else {
            webView.load(URLRequest(url: url))
        }
        return webView
    }

    func updateNSView(_ nsView: WKWebView, context: Context) {
        if context.coordinator.lastTrigger != reloadTrigger {
            context.coordinator.lastTrigger = reloadTrigger
            if url.isFileURL {
                nsView.loadFileURL(url, allowingReadAccessTo: url.deletingLastPathComponent())
            } else {
                nsView.load(URLRequest(url: url))
            }
        }
    }

    final class Coordinator: NSObject, WKNavigationDelegate, WKScriptMessageHandler {
        var parent: ArcadeWebViewRepresentable
        var lastTrigger: UUID?

        init(_ parent: ArcadeWebViewRepresentable) {
            self.parent = parent
            self.lastTrigger = parent.reloadTrigger
        }

        func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) {
            let script = """
            window.onerror = function(msg, url, line) {
                window.webkit && window.webkit.messageHandlers.lumiError.postMessage(msg + ' at line ' + line);
            };
            """
            webView.evaluateJavaScript(script, completionHandler: nil)
        }

        func userContentController(_ userContentController: WKUserContentController, didReceive message: WKScriptMessage) {
            if message.name == "lumiError", let err = message.body as? String {
                parent.onError(err)
            }
        }
    }
}

// MARK: - Mobile QR Modal Sheet

private struct LanQrCodeModalView: View {
    let urlString: String
    let gameTitle: String
    let onClose: () -> Void

    @Environment(\.colorScheme) private var colorScheme

    var body: some View {
        VStack(spacing: 16) {
            HStack {
                Text("Play on Mobile / iPad")
                    .font(.system(size: 15, weight: .bold))
                Spacer()
                Button(action: onClose) {
                    Image(systemName: "xmark")
                        .font(.system(size: 11, weight: .bold))
                        .foregroundColor(Color.gray)
                }
                .buttonStyle(.plain)
            }

            Text("Scan with your iPhone or iPad camera to play '\(gameTitle)' over local WiFi:")
                .font(.system(size: 12))
                .foregroundColor(LumiTheme.textSecondary(for: colorScheme))
                .multilineTextAlignment(.center)

            LanQrCodeView(urlString: urlString)
                .frame(width: 220, height: 220)

            Text(urlString)
                .font(.system(size: 11, design: .monospaced))
                .foregroundColor(LumiTheme.chatGptGreen)
                .padding(.horizontal, 10)
                .padding(.vertical, 4)
                .background(Capsule().fill(LumiTheme.chatGptGreen.opacity(0.12)))

            Button("Done", action: onClose)
                .font(.system(size: 12, weight: .bold))
                .foregroundColor(.white)
                .padding(.horizontal, 20)
                .padding(.vertical, 6)
                .background(Capsule().fill(LumiTheme.chatGptGreen))
                .buttonStyle(.plain)
        }
        .padding(24)
        .frame(width: 360)
        .background(colorScheme == .dark ? Color(red: 0.12, green: 0.12, blue: 0.14) : Color.white)
    }
}
