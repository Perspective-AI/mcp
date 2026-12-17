---
name: perspective-mcp
description: Use Perspective AI MCP to design, field and analyze AI-moderated customer interviews. Use for customer research such as churn and exit interviews, win/loss, onboarding research, NPS follow-up, concept and pricing tests, and conversational lead intake, and for reading the themes, quotes and structured data those conversations produce. Don't use it for web or market research, for forms and surveys in other tools, or for data that didn't come from Perspective conversations.
---

# Perspective AI MCP

Perspective AI runs customer research as AI-moderated conversations. An AI interviewer talks with each participant, follows up on vague answers, and returns quotes plus structured data. This server lets you design the study, launch it and analyze the results from the chat.

## When to use

- **Design a study.** Create a perspective from a one-sentence brief or an Agent Library template (`agent_template_search`), answer the design agent's follow-ups, and revise the outline. Agent types are Interviewer (research), Concierge (intake and lead qualification), Evaluator (feedback) and Advocate (responds on behalf of a position).
- **Test before launch.** Run the conversation with AI participants (`perspective_test`) and suggest outline changes from what they said.
- **Launch.** Get a share link or embed snippet (`perspective_get_embed_options`), create invite links (`participant_invite`), or run an outreach campaign that calls and emails a participant list (`campaign_manage`).
- **Analyze.** Check status and completion (`read_perspective_status`), read transcripts, search themes across conversations (`conversations_search`), read raw transcripts in depth (`conversations_explorer`), count and cross-tab structured fields (`conversations_data_analysis`), and read analyst insights (`read_insights`). Import interviews held elsewhere from their transcripts (`perspective_import_conversation`).
- **Automate.** Send results to Slack, HubSpot, Gmail, Google Docs, Notion, Confluence or a webhook (`automation_create`), and find Slack channels to post to (`slack_channel_search`, `slack_channel_resolve`).

## Confirm before these

Ask the user before any call that acts outside the chat or can't be undone:

- `participant_invite` with `send_email`, which emails every participant passed
- `campaign_manage` start or contact, which places real calls and sends emails
- `automation_test`, which sends a real delivery
- `automation_delete`, which permanently deletes an automation
- `perspective_update` and `automation_update`, which overwrite settings without keeping the old version
- `perspective_test` and campaign calls, which use workspace credits
- `perspective_participate` start, which records answers in the user's name (confirming once at the start covers the answers that follow)

## Example prompts

- "Set up exit interviews with customers who cancelled last month, then rank the fixes by revenue at risk."
- "What are churned customers saying about pricing? Show me the themes and the quotes behind them."
- "Build a win/loss study for deals we closed or lost this quarter and give me the link to share."
- "Give me the popup embed snippet for my onboarding interview."
- "Whenever a conversation scores above 80 on trust, push it to HubSpot and ping #sales in Slack."

## Authentication

The server uses OAuth. On first use your client opens a browser window to sign in to Perspective. Revoke access any time under Settings → Connected Apps in your Perspective workspace. New users can create their account from the chat with `onboarding_start`.
