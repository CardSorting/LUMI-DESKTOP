#!/usr/bin/env bash
set -euo pipefail

# scripts/build-app.sh
# Compiles LumiDesktop with Swift 6 and bundles the private LUMI-NEW engine into LUMI.app

DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
LUMI_NEW_DIR="/Users/bozoegg/Desktop/LUMI-NEW"

cd "$DIR"

echo "⚡ [1/4] Preparing and Compiling Private LUMI-NEW Engine..."
if [ -d "$LUMI_NEW_DIR" ]; then
    echo "  -> Found LUMI-NEW source at $LUMI_NEW_DIR. Compiling TypeScript..."
    (cd "$LUMI_NEW_DIR" && npm run build)

    echo "  -> Staging private engine for local desktop execution..."
    mkdir -p "$DIR/bundled-engine"
    rsync -a --delete \
        --exclude '.git' \
        --exclude '.github' \
        --exclude '.wiki' \
        --exclude 'docs' \
        --exclude 'scripts' \
        --exclude 'src' \
        "$LUMI_NEW_DIR/dist" \
        "$LUMI_NEW_DIR/package.json" \
        "$LUMI_NEW_DIR/node_modules" \
        "$DIR/bundled-engine/"
fi

echo "🔨 [2/4] Compiling LumiDesktop with Swift 6 / SPM..."
swift build -c release

APP_NAME="LUMI.app"
APP_DIR="$DIR/build/$APP_NAME"
CONTENTS_DIR="$APP_DIR/Contents"
MACOS_DIR="$CONTENTS_DIR/MacOS"
RESOURCES_DIR="$CONTENTS_DIR/Resources"
ENGINE_RESOURCES_DIR="$RESOURCES_DIR/engine"

echo "📦 [3/4] Assembling macOS Application Bundle & Embedding Engine..."
rm -rf "$APP_DIR"
mkdir -p "$MACOS_DIR" "$RESOURCES_DIR" "$ENGINE_RESOURCES_DIR"

BIN_PATH="$(swift build -c release --show-bin-path)/LumiDesktop"
cp "$BIN_PATH" "$MACOS_DIR/LumiDesktop"
chmod +x "$MACOS_DIR/LumiDesktop"

# Embed the compiled private engine into App Resources
if [ -d "$DIR/bundled-engine" ]; then
    echo "  -> Embedding bundled-engine into $ENGINE_RESOURCES_DIR..."
    cp -R "$DIR/bundled-engine/"* "$ENGINE_RESOURCES_DIR/"
fi

# Create Info.plist
cat > "$CONTENTS_DIR/Info.plist" << 'EOF'
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
    <key>CFBundleExecutable</key>
    <string>LumiDesktop</string>
    <key>CFBundleIdentifier</key>
    <string>com.lumi.desktop</string>
    <key>CFBundleName</key>
    <string>LUMI</string>
    <key>CFBundleDisplayName</key>
    <string>LUMI Agent OS</string>
    <key>CFBundlePackageType</key>
    <string>APPL</string>
    <key>CFBundleShortVersionString</key>
    <string>1.0.0</string>
    <key>CFBundleVersion</key>
    <string>1</string>
    <key>LSMinimumSystemVersion</key>
    <string>14.0</string>
    <key>NSHighResolutionCapable</key>
    <true/>
    <key>NSSupportsAutomaticGraphicsSwitching</key>
    <true/>
    <key>NSAppTransportSecurity</key>
    <dict>
        <key>NSAllowsArbitraryLoads</key>
        <true/>
    </dict>
</dict>
</plist>
EOF

echo "✨ [4/4] Created self-contained $APP_NAME successfully at $APP_DIR"
echo "🚀 You can launch it with: open \"$APP_DIR\""
