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
# The platform reads .codex-plugin/plugin.json from the ZIP root.
(cd chatgpt-app && zip -q -X -D -r "$OUT" .codex-plugin)

echo "Built $OUT"
