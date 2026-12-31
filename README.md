# opencloud-mcp

Streamable HTTP [MCP](https://modelcontextprotocol.io) server for [OpenCloud](https://opencloud.eu), shipped as a Docker image. It lets Claude browse, search and read your files – including PDF and Office documents – and, if enabled, write, upload, move, share and restore them, manage spaces and, with a separate switch, users and groups. 70 tools in total.

Read-only by default, tool groups and allow/deny lists to narrow it down, optional bearer token for the MCP endpoint. It signs in with an app token and can do exactly what that OpenCloud user may do.

Documentation: https://www.marco-starker.de/en/projects/opencloud-mcp/docs
(Deutsch: https://www.marco-starker.de/de/projekte/opencloud-mcp/doku)

## Quick start

```sh
docker run -d --name mcp-opencloud \
  -p 3000:3000 \
  -e OPENCLOUD_MCP_OPENCLOUD_URL=https://cloud.example.com \
  -e OPENCLOUD_MCP_OPENCLOUD_USERNAME=claude \
  -e OPENCLOUD_MCP_OPENCLOUD_APP_TOKEN="your app token" \
  ghcr.io/dasred/opencloud-mcp:1
```

The MCP endpoint is `http://localhost:3000/mcp`. Never expose it to the internet without TLS and access control.

Requires OpenCloud 9.3 or newer.

## Local development

Requires Node.js 26 and npm 11.

```sh
npm ci
cp .env.example .env
npm run dev
npm test
npm run build
```

Releases are created by semantic-release from Conventional Commits on `main`.

## Acknowledgements

The scope of the tools is inspired by the official [opencloud-eu/opencloud-mcp](https://github.com/opencloud-eu/opencloud-mcp). This is an independent implementation, not affiliated with OpenCloud.

## License
[MIT](LICENSE)
