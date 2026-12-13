# ChatGPT app

Source for the Perspective AI listing in the ChatGPT app directory
(`plugin_asdk_app_69f853f6fe608191a7502617434a91f2`). The OpenAI platform takes
a ZIP with `.codex-plugin/plugin.json` at its root, not a server URL. The tools
themselves come from `https://getperspective.ai/mcp` when a reviewer runs
**Scan Tools**.

## Update the listing

1. Edit `.codex-plugin/plugin.json`. Bump `version` past the one the platform
   last accepted.
2. Run `npm run pack:chatgpt` from the repo root. It checks the character limits
   (displayName and shortDescription 30, developerName 80, longDescription 4,000)
   and writes `app-69f853f6fe608191a7502617434a91f2-<version>.zip`.
3. Upload the ZIP as a new version on the OpenAI platform, then rescan tools and
   fill the justifications for any tool added since the last review.

The submission answers, test cases and review history are in the main
Perspective repo at `docs/chatgpt_apps_submission_form.md`.
