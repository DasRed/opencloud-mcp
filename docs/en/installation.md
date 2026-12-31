---
title: Installation
description: Start opencloud-mcp as a Docker container with docker run or Compose, including requirements, ports, endpoints and a quick check that the server is running.
order: 10
slug: installation
section: Setup
---

## Image

The image is in the GitHub Container Registry, for `linux/amd64` and `linux/arm64`:

```text
ghcr.io/dasred/opencloud-mcp
```

Available tags: `latest`, `<major>` (e.g. `1`), `<major>.<minor>` and the full version. For permanent installations the major tag is the best choice.

## Requirements

- OpenCloud 9.3 or newer, reachable from the container by HTTP or HTTPS. With HTTPS the certificate has to be valid.
- A user and an app token (see [Configuration](configuration.md#user-and-app-token)).

## Quick start

```sh
docker run -d --name mcp-opencloud \
  -p 3000:3000 \
  -e OPENCLOUD_MCP_OPENCLOUD_URL=https://cloud.example.com \
  -e OPENCLOUD_MCP_OPENCLOUD_USERNAME=claude \
  -e OPENCLOUD_MCP_OPENCLOUD_APP_TOKEN="your app token" \
  ghcr.io/dasred/opencloud-mcp:1
```

Check that the server is running:

```sh
curl http://localhost:3000/healthz
```

Answer: `{"status":"ok"}`. The health check covers the MCP server only, not the connection to OpenCloud. The startup log shows which tools are active.

## Docker Compose

```yaml
services:
  mcp-opencloud:
    image: ghcr.io/dasred/opencloud-mcp:1
    restart: unless-stopped
    read_only: true
    cap_drop:
      - ALL
    security_opt:
      - no-new-privileges:true
    ports:
      - "3000:3000"
    environment:
      OPENCLOUD_MCP_OPENCLOUD_URL: https://cloud.example.com
      OPENCLOUD_MCP_OPENCLOUD_USERNAME: ${OPENCLOUD_USERNAME}
      OPENCLOUD_MCP_OPENCLOUD_APP_TOKEN: ${OPENCLOUD_APP_TOKEN}
      OPENCLOUD_MCP_READ_ONLY: 'true'
```

User name and token belong in a `.env` file next to the `compose.yaml`, not in the file itself.

> [!TIP]
> The server stores nothing on disk, so `read_only: true` and `cap_drop: ALL` work without volumes.

## Ports and endpoints

| Path       | Method | Description                                         |
|------------|--------|-----------------------------------------------------|
| `/mcp`     | `POST` | MCP endpoint (change the path: `OPENCLOUD_MCP_PATH`) |
| `/healthz` | `GET`  | Health check, without authentication                |

The container listens on port `3000`. Methods other than `POST` on `/mcp` return `405`, because the server is stateless.

## Make it reachable for Claude

Custom connectors in Claude connect from Anthropic's servers. The MCP server therefore needs a public HTTPS address, e.g. `https://opencloud.mcp.example.com/mcp` through a reverse proxy like Nginx Proxy Manager. OpenCloud itself does not have to be public, only the MCP server has to reach it.

How to restrict access is described under [Security](security.md).
