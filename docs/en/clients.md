---
title: Other MCP clients
description: Add opencloud-mcp to other MCP clients with a JSON configuration, directly by HTTP or through mcp-remote for clients that only support stdio servers.
order: 35
slug: other-clients
section: Setup
---

Many MCP clients are configured by a JSON entry under `mcpServers`, e.g. the `.mcp.json` of Claude Code or clients with their own web interface. There are two ways for opencloud-mcp.

## Entry by HTTP

For clients that support remote servers by HTTP:

```json
{
  "mcpServers": {
    "opencloud": {
      "type": "http",
      "url": "https://opencloud.mcp.example.com/mcp",
      "headers": {
        "Authorization": "Bearer your-mcp-auth-token"
      }
    }
  }
}
```

- `type` is `http` or `streamable-http`, depending on the client.
- Leave out `headers` if `OPENCLOUD_MCP_AUTH_TOKEN` is not set on the server.
- Such clients connect from your computer. An address in your home network is enough here, e.g. `http://192.168.1.10:3000/mcp`.

## Clients with stdio only (mcp-remote)

Clients that only start local servers by stdio (e.g. the `claude_desktop_config.json` of Claude Desktop) connect through [mcp-remote](https://www.npmjs.com/package/mcp-remote):

```json
{
  "mcpServers": {
    "opencloud": {
      "command": "npx",
      "args": [
        "-y",
        "mcp-remote",
        "https://opencloud.mcp.example.com/mcp",
        "--header",
        "Authorization:${AUTH_HEADER}"
      ],
      "env": {
        "AUTH_HEADER": "Bearer your-mcp-auth-token"
      }
    }
  }
}
```

The token is in `env`, because some clients do not pass spaces in `args` correctly. For an `http://` address other than `localhost`, mcp-remote also needs `--allow-http`.

## Test

Testing and troubleshooting work as described under [Connect to Claude](claude.md). After a change of the tools, reload the configuration in the client or restart it, so it loads the new tool list.
