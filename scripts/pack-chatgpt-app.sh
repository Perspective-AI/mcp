#!/usr/bin/env bash
# Builds the ZIP the OpenAI platform takes for the Perspective AI ChatGPT app.
#
# Usage: npm run pack:chatgpt
# Output: <plugin name>-<version>.zip in the repo root, the same name and layout
# as the ZIP the platform exports.

set -euo pipefail

cd "$(dirname "$0")/.."

node scripts/check-listing.js

MANIFEST=chatgpt-app/.codex-plugin/plugin.json
NAME=$(node -p "require('./$MANIFEST').name")
VERSION=$(node -p "require('./$MANIFEST').version")
OUT="$PWD/$NAME-$VERSION.zip"

rm -f "$OUT"
# Package the supported Codex layout directly at the ZIP root, including
# every referenced resource. Explicit paths keep local files out of the upload;
# -MM fails instead of silently omitting a missing or unreadable input.
(cd chatgpt-app && zip -q -X -D -MM "$OUT" \
  .codex-plugin/plugin.json .mcp.json assets/icon.png)

echo "Built $OUT"
