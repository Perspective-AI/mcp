#!/usr/bin/env node
// Fails when listing copy is over a directory's character limit. The MCP
// Registry rejects an over-long description with a 422 only after the release
// tag is pushed, so this runs before `npm version` and before packing the
// ChatGPT app.
const path = require("path");

const root = path.join(__dirname, "..");
const read = (file) => require(path.join(root, file));

const checks = [
  ["server.json", "description", read("server.json").description, 100],
];

const app = read("chatgpt-app/.codex-plugin/plugin.json").interface;
checks.push(
  ["chatgpt-app plugin.json", "interface.displayName", app.displayName, 30],
  ["chatgpt-app plugin.json", "interface.shortDescription", app.shortDescription, 30],
  ["chatgpt-app plugin.json", "interface.longDescription", app.longDescription, 4000],
  ["chatgpt-app plugin.json", "interface.developerName", app.developerName, 80],
);

let failed = false;
for (const [file, field, value, limit] of checks) {
  const length = [...(value ?? "")].length;
  if (!length || length > limit) {
    failed = true;
    console.error(`✗ ${file} ${field}: ${length} / ${limit}`);
  } else {
    console.log(`✓ ${file} ${field}: ${length} / ${limit}`);
  }
}
process.exit(failed ? 1 : 0);
