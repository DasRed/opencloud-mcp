---
title: Security
description: What opencloud-mcp may do with your files, how read-only and write mode work and how to protect the app token, the admin tools and the MCP endpoint.
order: 50
slug: security
section: Reference
---

## Default: read only

Without further settings the server offers only the 24 reading tools. Claude can find and read files but cannot change, delete or share anything.

> [!IMPORTANT]
> An app token has no restricted permissions, it may do everything the user may do. The "read only" limit is enforced by opencloud-mcp alone. For a hard limit use a separate user who gets the folders shared for viewing only.

## Write mode

With `OPENCLOUD_MCP_READ_ONLY=false` Claude can write, move, share and delete files. Much of that can be undone:

| Action                                      | Undo with                            |
|---------------------------------------------|--------------------------------------|
| Overwriting or editing a file               | `restore_version`                    |
| Deleting with `delete_item`                 | `restore_from_trash`                 |
| Disabling a space                           | `restore_space`                      |
| `delete_from_trash`, `empty_trash`          | not possible                         |
| `delete_space`, `delete_user`               | not possible                         |
| A share or link somebody has used already   | can be ended, what was read is read  |

> [!CAUTION]
> Files can contain text that tries to talk Claude into something. Let Claude ask before it shares or deletes for good, or remove those tools with `OPENCLOUD_MCP_TOOLS_DENY`.

The tools carry MCP hints: `readOnlyHint` for reading tools and `destructiveHint` for tools that overwrite or delete data or take access away.

## Admin tools

`OPENCLOUD_MCP_ADMIN_TOOLS=true` adds 15 tools for users, groups and all spaces. They need the app token of an admin, who may then do anything anywhere. Switch them on only if you really use them, preferably in a second instance with its own admin user.

## Credentials

- The app token stays in the container. It only goes to `OPENCLOUD_MCP_OPENCLOUD_URL`, never to Claude. The server does not follow redirects to other addresses.
- An app token is independent of the password. Deleting it leaves the account untouched.
- Passwords for links and new users that you tell Claude are part of the conversation.
- What Claude reads goes to Anthropic. Do not share files with the user of the server that should not.

## Protect the endpoint

Whoever reaches `/mcp` can call all active tools. Never leave the endpoint open on the internet.

| Option                                    | Good for                      | How                                                                                     |
|-------------------------------------------|-------------------------------|-----------------------------------------------------------------------------------------|
| Basic auth or access list at the proxy    | Claude (web, desktop, mobile) | E.g. allow only the [IPs of Anthropic](https://docs.claude.com/en/api/ip-addresses).    |
| Bearer token (`OPENCLOUD_MCP_AUTH_TOKEN`) | Claude Code, own clients      | Long random value, e.g. `openssl rand -hex 32`.                                         |
| Internal only                             | Clients in the same network   | Publish no port, reachable in the Docker network only.                                  |

The token comparison runs in constant time. `/healthz` is reachable without authentication on purpose and only returns `{"status":"ok"}`.

## Container

- The server is stateless and writes nothing to disk. You can run it with `read_only: true`, `cap_drop: ALL` and `no-new-privileges`. It runs as the user `node`.
- Requests to `/mcp` are limited to 1.4 times `OPENCLOUD_MCP_MAX_FILE_SIZE`, at least 4 MB.
- Secrets belong in a `.env` file or a secret store, not in a `compose.yaml` in Git.
