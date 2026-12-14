# ChatGPT app

Source for the Perspective AI listing in the ChatGPT app directory
(`plugin_asdk_app_69f853f6fe608191a7502617434a91f2`). The upload uses OpenAI's
supported Codex compatibility format, with these files at the ZIP root:

```text
.codex-plugin/plugin.json
.mcp.json
assets/icon.png
```

The manifest contains the listing text and references the bundled MCP
configuration and icon. `.mcp.json` declares `https://getperspective.ai/mcp`
without authentication overrides. This package updates an app that already
has authentication configured; the portal rejects ZIP auth overrides for it.
Keep authentication settings on the existing app and omit
`extensions.com.openai.auth` from `.mcp.json` to reuse its connection.
The tools themselves come from that hosted server when a reviewer runs
**Scan Tools**. No credentials are bundled.

## Update the listing

1. Edit `.codex-plugin/plugin.json`. For a new release, bump `version` past
   the one the platform last accepted. Local rebuilds keep the same version.
2. Run `npm run pack:chatgpt` from the repo root. It checks the character limits
   (displayName and shortDescription 30, developerName 80, longDescription 4,000),
   rejects authentication overrides for the existing app,
   and writes `app-69f853f6fe608191a7502617434a91f2-<version>.zip`, including
   the MCP configuration and the 512 × 512 PNG used for both listing and composer.
3. Upload the ZIP as a new version on the OpenAI platform, then rescan tools and
   fill the justifications for any tool added since the last review.

The submission answers, test cases and review history are in the main
Perspective repo at `docs/chatgpt_apps_submission_form.md`.

See OpenAI's [package and manifest requirements](https://developers.openai.com/plugins/deploy/submission#automatically-provide-submission-and-review-information).
