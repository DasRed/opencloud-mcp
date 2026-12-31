---
title: Connect to Claude
description: Add opencloud-mcp as a custom connector in Claude (web, desktop, mobile) or as a remote MCP server in Claude Code, test the connection and find errors.
order: 30
slug: claude
section: Setup
---

## Requirements

- opencloud-mcp is running and reachable from the internet by HTTPS, e.g. at `https://opencloud.mcp.example.com/mcp`.
- Access is restricted (see [Security](security.md)).

> [!IMPORTANT]
> Custom connectors in Claude connect from Anthropic's servers, not from your computer. A URL that only works in your home network is not enough.

## Claude (web, desktop, mobile)

1. **Settings** → **Connectors** → **Add custom connector**.
2. Name: e.g. `OpenCloud`.
3. URL: `https://opencloud.mcp.example.com/mcp`
4. Save.

Connectors in Claude cannot send their own headers, so no bearer token either. Restrict the endpoint at the reverse proxy instead, e.g. with basic auth or an access list with the [outbound IP addresses of Anthropic](https://docs.claude.com/en/api/ip-addresses).

With write mode enabled you can choose for each tool in Claude's connector settings whether Claude has to ask first. That makes sense for `empty_trash`, `delete_from_trash`, `delete_space`, `create_link`, `share_item` and `delete_user`.

## Claude Code

In Claude Code you can pass the bearer token directly:

```sh
claude mcp add --transport http opencloud https://opencloud.mcp.example.com/mcp \
  --header "Authorization: Bearer your-mcp-auth-token"
```

This needs `OPENCLOUD_MCP_AUTH_TOKEN` on the server.

For other MCP clients with a JSON configuration see [Other MCP clients](clients.md).

## Test

Ask Claude for example:

- "Which spaces do I have in OpenCloud and how full are they?"
- "Search OpenCloud for all PDFs of this year with invoice in the name."
- "Summarize the file Notes/plan.md."

Claude should call `list_spaces`, `get_space`, `search` or `read_file` for that.

## Troubleshooting

| Symptom                                   | Cause                                                                                    |
|-------------------------------------------|------------------------------------------------------------------------------------------|
| Connector does not connect                | Server not publicly reachable or the proxy blocks Anthropic's IPs.                       |
| `401 Unauthorized` from the MCP server    | `OPENCLOUD_MCP_AUTH_TOKEN` is set, the client sends no token or a wrong one.             |
| `405 Method not allowed`                  | Normal for `GET`. The server is stateless and only takes `POST`.                         |
| `413` on upload                           | File larger than `OPENCLOUD_MCP_MAX_FILE_SIZE`, or the reverse proxy limits the request. |
| Tools are missing                         | Read-only mode, groups or the allow/deny lists filter them out.                          |
| Tool reports `refused the sign-in`        | App token expired or wrong user name.                                                    |
| Tool reports `OpenCloud is not reachable` | `OPENCLOUD_MCP_OPENCLOUD_URL` is wrong, DNS is missing or the certificate is invalid.    |
| `search` finds nothing inside files       | Without Apache Tika OpenCloud indexes names and metadata only.                           |
| `search` reports `HTTP 404`               | OpenCloud is older than version 9.3.                                                     |

After a change of the tools, disconnect the connector in Claude once and connect it again, so it loads the new tool list.
