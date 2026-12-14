#!/usr/bin/env node
// Checks listing character limits and preserves the existing app's auth. The MCP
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

// This ZIP updates an app with an existing MCP connection. The portal rejects
// auth overrides here; authentication is managed through that existing app.
const servers = read("chatgpt-app/.mcp.json").mcpServers;
for (const [name, server] of Object.entries(servers)) {
  if (server.extensions?.["com.openai"]?.auth !== undefined) {
    failed = true;
    console.error(
      `✗ chatgpt-app .mcp.json ${name}: remove auth overrides to reuse the existing MCP connection`,
    );
  }
}
process.exit(failed ? 1 : 0);
