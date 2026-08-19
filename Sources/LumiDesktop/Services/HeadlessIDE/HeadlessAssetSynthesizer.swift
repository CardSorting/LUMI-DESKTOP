import Foundation

/// Headless Asset Synthesizer generating procedural Vector SVGs and WebAudio sound routines.
public final class HeadlessAssetSynthesizer: Sendable {
    public static let shared = HeadlessAssetSynthesizer()

    private init() {}

    /// Generates a tailored modern vector SVG logo badge.
    public func synthesizeSvgLogo(title: String, accentHex: String = "#10A37F") -> String {
        let initial = String(title.prefix(1)).uppercased()
        return """
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" class="w-10 h-10">
            <defs>
                <linearGradient id="lumiGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="\(accentHex)" />
                    <stop offset="100%" stop-color="#00D2B4" />
                </linearGradient>
            </defs>
            <rect width="100" height="100" rx="28" fill="url(#lumiGrad)" />
            <text x="50" y="65" font-family="system-ui, sans-serif" font-size="44" font-weight="bold" fill="#000000" text-anchor="middle">\(initial)</text>
        </svg>
        """
    }

    /// Generates procedural WebAudio synthesizer routines for zero-dependency sound effects.
    public func generateWebAudioSoundScript() -> String {
        return """
        <script>
            // Procedural WebAudio sound effects
            const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
            function playLumiTone(freq = 440, type = 'sine', duration = 0.15) {
                try {
                    const osc = audioCtx.createOscillator();
                    const gain = audioCtx.createGain();
                    osc.type = type;
                    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
                    gain.gain.setValueAtTime(0.1, audioCtx.currentTime);
                    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
                    osc.connect(gain);
                    gain.connect(audioCtx.destination);
                    osc.start();
                    osc.stop(audioCtx.currentTime + duration);
                } catch(e) {}
            }
            function playSuccessChime() {
                playLumiTone(587.33, 'triangle', 0.1);
                setTimeout(() => playLumiTone(880, 'triangle', 0.2), 100);
            }
        </script>
        """
    }
}
