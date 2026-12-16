<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/Perspective-AI/mcp/main/assets/logo-dark.svg">
    <img src="https://raw.githubusercontent.com/Perspective-AI/mcp/main/assets/logo-light.svg" alt="Perspective AI" width="400">
  </picture>
</p>

# Perspective AI

Find out why customers subscribe, stay or cancel — through AI-moderated conversations, not surveys.

MCP server for Perspective AI. Design a study, field it to your customers or a recruited audience, and read the findings, without leaving your AI client.

## What this MCP server does

Once connected, your AI assistant can design an interview study, test it with AI participants, share it by link, embed or invite, and analyze every conversation, from Claude, ChatGPT, Cursor, or any MCP client. Try prompts like:

```text
Set up exit interviews with customers who cancelled last month, then rank the fixes by revenue at risk.
```
```text
What are churned customers saying about pricing? Show me the themes and the quotes behind them.
```
```text
Whenever a conversation scores above 80 on trust, push it to HubSpot and ping #sales in Slack.
```

See [Use cases](#use-cases) for the full workflow and [Available tools](#available-tools) for every tool.

## What the tools can change

Most tools only read. These ones act outside the chat or can't be undone:

- **Send email.** `participant_invite` emails an invitation to each participant you pass when `send_email` is on. Email automations send results to the addresses you set.
- **Call and email people.** `campaign_manage` calls and emails the participants on a campaign once you start it. Calls are real phone calls.
- **Post to other apps.** Automations deliver conversation results to Slack, HubSpot, Gmail, Google Docs, Notion, Confluence or a webhook. `automation_test` sends a real delivery.
- **Delete or overwrite.** `automation_delete` permanently deletes an automation. `perspective_update` and `automation_update` overwrite settings, and the previous version isn't kept.
- **Use credits.** Campaign calls and `perspective_test` (conversations with AI participants) use workspace credits.
- **Answer as you.** `perspective_participate` records answers in your name.
- **Change access.** `onboarding_start` can create a workspace, join one you were invited to, or ask a team's admins to let you in. `integration_manage` only returns a setup link. You connect apps in the browser.

## Connect via OAuth (recommended)

Add the MCP URL to your client and complete a one-time browser sign-in. Tokens stay out of config files; every connected app shows up under **Settings → Connected Apps** in your workspace, and you can revoke access anytime.

The MCP URL is the same for everyone:

```
https://getperspective.ai/mcp
```

### Cursor (Marketplace - recommended)

Install the official Perspective AI plugin from the Cursor Marketplace:

1. Open **Customize** in the Cursor sidebar
2. Search for **"Perspective AI"** in the marketplace
3. Click **Install**
4. Complete the OAuth flow when prompted

The plugin includes the MCP server configuration and a skill that helps your AI assistant know when to use Perspective tools.

### Cursor and VS Code (manual)

Add to your `mcp.json`:
```json
{
  "mcpServers": {
    "perspective": {
      "type": "http",
      "url": "https://getperspective.ai/mcp"
    }
  }
}
```

### Antigravity

Install the plugin from this repository:

```bash
agy plugin install https://github.com/Perspective-AI/mcp
```

The plugin includes the MCP server configuration and the same skill as the Cursor plugin. Antigravity opens a browser sign-in the first time it connects.

### Claude Code

```bash
claude mcp add --transport http perspective https://getperspective.ai/mcp
```

### Claude.ai (web and desktop)

Open [the Add custom connector modal](https://claude.ai/settings/connectors?modal=add-custom-connector) and fill:

| Field | Value |
|-------|-------|
| Name | `Perspective AI` |
| Remote MCP server URL | `https://getperspective.ai/mcp` |

Click **Add**, then complete the OAuth browser flow. (Manual path: **Customize → Connectors → Add custom connector**. See [Anthropic's guide](https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp). Available on Free, Pro, Max, Team, and Enterprise plans.)

### Other MCP clients

Stdio-only clients can use [`mcp-remote`](https://www.npmjs.com/package/mcp-remote), which discovers OAuth metadata automatically:
```json
{
  "mcpServers": {
    "perspective": {
      "command": "npx",
      "args": ["mcp-remote", "https://getperspective.ai/mcp"]
    }
  }
}
```

The first time you call a Perspective tool, your client opens a browser window to complete OAuth. Subsequent requests reuse the token.

## Connect with a personal access token

If your client doesn't support OAuth or you'd rather authenticate with a long-lived token, generate one at [Perspective AI Settings → MCP](https://getperspective.ai/settings/mcp).

![Generate an MCP access token](https://raw.githubusercontent.com/Perspective-AI/mcp/main/assets/generate-mcp-token.gif)

### Claude Desktop one-click install

1. Download [`perspective.mcpb`](https://github.com/Perspective-AI/mcp/releases/latest/download/perspective.mcpb)
2. Double-click to open in Claude Desktop
3. Click **Install**, then paste your token when prompted

### Claude Code

```bash
claude mcp add perspective --transport http https://getperspective.ai/mcp --header "Authorization: Bearer YOUR_TOKEN"
```

### Cursor and VS Code

Add to your `mcp.json`:
```json
{
  "mcpServers": {
    "perspective": {
      "type": "http",
      "url": "https://getperspective.ai/mcp",
      "headers": {
        "Authorization": "Bearer YOUR_TOKEN"
      }
    }
  }
}
```

### Other MCP clients

For stdio-only clients, use `mcp-remote` with an explicit `Authorization` header:
```json
{
  "mcpServers": {
    "perspective": {
      "command": "npx",
      "args": [
        "mcp-remote",
        "https://getperspective.ai/mcp",
        "--header",
        "Authorization: Bearer YOUR_TOKEN"
      ]
    }
  }
}
```

See the [full MCP documentation](https://getperspective.ai/docs/build/mcp) for troubleshooting and advanced setup.

## Available tools

Once connected, your AI assistant can call the following 41 tools, grouped by lifecycle stage:

**Workspaces & onboarding**
- **workspace_list**: List all workspaces you can access
- **workspace_get**: Get details for a workspace
- **workspace_get_default**: Get your default workspace
- **onboarding_start**: Set up a new account from inside the agent: join an invited workspace or team, or start your own

**Agent Library**
- **agent_template_search**: Search the public Agent Library for templates that fit a company, audience, or use case
- **agent_template_get**: Get the full detail of one agent template, ready to brief `perspective_create`

**Design & iterate**
- **perspective_list**: List perspectives in a workspace, or search by name across all workspaces
- **perspective_get**: Get full configuration and stats for a perspective
- **perspective_create**: Create a new perspective from a natural-language brief
- **perspective_respond**: Answer a follow-up question during perspective design
- **perspective_update**: Refine a perspective with natural-language feedback
- **perspective_test**: Run the conversation with AI participants before real people take part
- **perspective_await_job**: Long-poll a design, test, import, or explorer job to completion
- **perspective_get_preview_link**: Get a shareable preview URL for testing before deployment

**Deploy & distribute**
- **perspective_get_embed_options**: Get share links, embed snippets (fullpage, widget, popup, slider, float, card), and the SDK reference
- **participant_search**: Search participants and participant groups by name or email
- **participant_invite**: Create 48-hour magic-link invites, optionally sent via email
- **campaign_manage**: Run an outreach campaign that calls and emails a participant list
- **campaign_get**: Read a campaign's status, totals, and each participant's calls, emails, and outcomes
- **perspective_participate**: Take part in a perspective as the signed-in user, one question at a time

**Analyze**
- **read_perspective_status**: Health snapshot: phase, outline state, conversation counts, insights, automations, and credit balance
- **perspective_get_stats**: Aggregate stats and distributions over a time period
- **perspective_list_conversations**: List conversations with filters (status, trust score, date)
- **perspective_get_conversation**: Get full conversation details, including transcript and trust assessment
- **perspective_get_conversations**: Token-efficient batch fetch of conversations for bulk analysis
- **conversations_search**: Semantic search across transcripts, answered with source references
- **conversations_explorer**: Deep read of raw transcripts for exact phrases and cross-conversation patterns, with citations
- **conversations_data_analysis**: Read-only aggregation over conversations for exact counts, distributions, and trends
- **read_insights**: List analyst insights on a perspective, drafts and published
- **read_insight**: Get the full content of one insight
- **perspective_import_conversation**: Import a transcript from a meeting or call held outside Perspective, analyzed like a native conversation

**Automate**
- **automation_list**: List automations on a perspective with status, channel, and metadata
- **automation_create**: Create an automation (webhook, email, Slack, HubSpot, Gmail, Google Docs, Notion, Confluence)
- **automation_update**: Update fields on an existing automation
- **automation_delete**: Permanently delete an automation
- **automation_test**: Run an end-to-end test against a mock conversation
- **integration_manage**: List providers and their connection status, get a connect link, and search a provider's actions

**Slack channels**
- **slack_channel_search**: Search a workspace's indexed Slack channels by name
- **slack_channel_resolve**: Confirm one Slack channel live before an automation posts to it
- **slack_channel_refresh**: Re-index the Slack channel directory when a channel can't be found
- **slack_channel_refresh_status**: Wait on a Slack directory refresh that's already running

## Use cases

Once installed, ask your AI assistant to drive the full perspective lifecycle: design, deploy, analyze, and automate.

- **Design & iterate**. Create any of four conversation agent types:
  - [**Interviewer**](https://getperspective.ai/agents/interviewer): Scales deep, qualitative interviews without losing quality
  - [**Concierge**](https://getperspective.ai/agents/concierge): Replaces static forms with delightful conversational flow
  - [**Evaluator**](https://getperspective.ai/agents/evaluator): Turns boring surveys into engaging conversations
  - [**Advocate**](https://getperspective.ai/agents/advocate): Listens first, then responds on behalf of a position, brand, or cause

  Browse [180+ templates](https://getperspective.ai/templates) or [use cases by role and industry](https://getperspective.ai/use-cases) for inspiration. Example prompts:
  - "Build an Interviewer for churn research. Find out why customers left, what alternatives they chose, and what would have kept them."
  - "Design a Concierge that qualifies pricing-page leads by budget and timeline. Keep the tone warm, not salesy."
  - "Spin up an Evaluator for 30-day onboarding feedback. What's working and what's confusing?"
  - "Set up an Advocate for our refund policy. Listen first, then explain the process without sounding defensive."
- **Deploy & distribute**. Embed on your site or send personalized invites to specific participants:
  - "Give me the popup embed snippet for my concierge and walk me through adding it to our pricing page in Next.js."
  - "Invite our 20 design partners to my beta-feedback perspective, and prefill each person's name and email."
- **Analyze**: "Why are people abandoning my lead-capture concierge this week? Pull the drop-off conversations and summarize the top reasons."
- **Automate**: "Whenever a conversation scores above 80 on trust, push it to HubSpot as a contact and ping #sales in Slack."

## Security & data

- **OAuth**: Tokens issued via OAuth are scoped to the workspace and tied to the connected client. Revoke anytime under Settings → Connected Apps.
- **Personal access tokens**: PATs are tied to your Perspective AI account and authorize the server to act on your behalf within your workspaces. Generate, rotate, or revoke at [getperspective.ai/settings/mcp](https://getperspective.ai/settings/mcp).
- **Transport**: All traffic is TLS-encrypted. Tokens are sent only in the `Authorization` header to `https://getperspective.ai/mcp`.
- **Data residency**: Conversation data stays inside your Perspective AI workspace. The `.mcpb` bundle is a thin stdio-to-HTTP proxy; it does not store or cache responses locally.

## Building from Source

```bash
npm install
npm run pack
```

Outputs `perspective.mcpb` in the current directory.

`npm run pack:chatgpt` builds the ChatGPT app upload from `chatgpt-app/`. See [chatgpt-app/README.md](chatgpt-app/README.md).

## Releasing

```bash
npm run release
```

Bumps version, commits, tags, and pushes. GitHub Action creates the release.

## Links

- [Get Access Token](https://getperspective.ai/settings/mcp)
- [Full MCP Documentation](https://getperspective.ai/docs/build/mcp)
- [Brand Assets](https://getperspective.ai/assets)
- [Support](https://github.com/Perspective-AI/mcp/issues)

## Badges

[![Smithery badge](https://smithery.ai/badge/perspective-ai/concierge)](https://smithery.ai/servers/perspective-ai/concierge)
[![Glama MCP server](https://glama.ai/mcp/servers/Perspective-AI/mcp/badges/score.svg)](https://glama.ai/mcp/servers/Perspective-AI/mcp)
