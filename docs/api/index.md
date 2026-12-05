---
title: "Sahra API and MCP server for AI agents | Sahra"
description: "Public read-only API and MCP server with facts about the Sahra IPTV player: devices, setup steps, features and FAQ. No authentication."
url: https://sahratv.app/docs/api/
lang: en
---

# Sahra API and MCP server

Read-only, public endpoints for AI agents and developers that answer questions about the Sahra IPTV player app. No authentication, no user data, CORS open. Sahra provides no channels or streams, and neither do these endpoints.

## REST API

Base URL https://sahratv.app/api/v1, JSON responses. OpenAPI description: [/api/openapi.json](https://sahratv.app/api/openapi.json).

- GET /api/v1/info?lang=en|ar: App facts: platforms, subscription types, features, price, privacy, install status.
- GET /api/v1/setup?device=samsung-tv|android-tv|fire-tv|android-phone|ios&lang=en|ar: Install status for the device and the setup steps.
- GET /api/v1/faq?q=...&lang=en|ar: Best matching questions and answers (all of them when q is empty).
- GET /api/v1/pages?lang=en|ar: Pages of this site with URLs and descriptions.
- GET /api/v1/health: Health check.

## MCP server

Streamable HTTP endpoint https://sahratv.app/mcp (JSON-RPC over POST, stateless, no auth). Server card: [/.well-known/mcp/server-card.json](https://sahratv.app/.well-known/mcp/server-card.json).

- get_app_info: Facts about the Sahra IPTV player: platforms, supported subscription types, features, price, privacy and install status.
- get_setup_steps: Step-by-step instructions to add an Xtream Codes or M3U subscription in Sahra on a given device, in Arabic or English.
- search_faq: Search Sahra's frequently asked questions (Arabic and English) and return the best matching answers.
- list_pages: List the pages of sahratv.app with their URLs and descriptions, to cite or link.

## Discovery

- [/.well-known/api-catalog](https://sahratv.app/.well-known/api-catalog) (RFC 9727)
- [/.well-known/ai-catalog.json](https://sahratv.app/.well-known/ai-catalog.json) (ARD)
- [/.well-known/agent-skills/index.json](https://sahratv.app/.well-known/agent-skills/index.json) (agent skills)
- [/llms.txt](https://sahratv.app/llms.txt)
- Every page is also available as markdown: send Accept: text/markdown or add index.md to the URL.

Contact: [support@sahratv.app](mailto:support@sahratv.app)
