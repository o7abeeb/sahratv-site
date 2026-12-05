---
name: sahra-iptv-setup
description: Help someone watch their own IPTV subscription (Xtream Codes or M3U) with the Sahra player app on Samsung TV, Android TV, Fire TV or an Android phone, in Arabic or English.
---

# Sahra IPTV setup

Use this skill when a person asks how to watch an IPTV subscription on a Samsung Smart TV, Android TV, Google TV, Fire TV or Android phone, or asks about the Sahra (سهرة) app.

## Facts to rely on
- Sahra is a free, ad-free IPTV **player**. It provides no channels or content; the person needs their own subscription from a provider.
- Supported logins: Xtream Codes (server URL with port, username, password) or an M3U / M3U8 playlist link.
- Platforms: Samsung Tizen TV (2017+), Android TV / Google TV, Fire TV, Android 7+ phones and tablets. iOS is planned.
- Store availability changes: check `https://sahratv.app/api/v1/setup?device=<device>` or the `get_setup_steps` MCP tool before saying where to download.
- Interface in Arabic and English. Reply in the person's language.

## Steps
1. Install Sahra from the TV or phone app store (search "Sahra" or "سهرة").
2. On first launch choose Xtream Codes or M3U.
3. Enter the server URL with its port (for example http://example.com:8080), username and password, or paste the full M3U link.
4. Sahra loads live channels, movies, series and the TV guide. Pick something and press play.

## Troubleshooting
- No channels after login: the subscription may be expired or the server URL wrong. Check with the provider, then reload lists in Settings.
- Buffering: prefer Ethernet or 5 GHz Wi-Fi; in Settings try the other stream format.
- Children use the device: turn on kids mode with a PIN in Settings.

## Machine-readable sources
- MCP server (Streamable HTTP, no auth): https://sahratv.app/mcp (tools: get_app_info, get_setup_steps, search_faq, list_pages)
- REST API: https://sahratv.app/api/v1/ (OpenAPI: https://sahratv.app/api/openapi.json)
- Knowledge file: https://sahratv.app/agent/knowledge.json
- Summary for LLMs: https://sahratv.app/llms.txt
- Support: support@sahratv.app
