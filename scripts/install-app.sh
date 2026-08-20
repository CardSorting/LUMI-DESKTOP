#!/usr/bin/env bash
set -euo pipefail

# scripts/install-app.sh
# Builds and installs LUMI AI Game Studio into /Applications/LUMI.app

DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

echo "🚀 [1/3] Building latest LUMI AI Game Studio release..."
bash "$DIR/scripts/build-app.sh"

echo "🛑 [2/3] Checking for running instances..."
pkill -x LumiDesktop 2>/dev/null || true

echo "📦 [3/3] Installing to /Applications/LUMI.app..."
rm -rf /Applications/LUMI.app
cp -R "$DIR/build/LUMI.app" /Applications/LUMI.app

echo "✨ Successfully installed LUMI AI Game Studio update to /Applications/LUMI.app!"
