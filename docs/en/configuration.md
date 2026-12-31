---
title: Configuration
description: All environment variables of opencloud-mcp with defaults, plus how to create an app token and restrict the tools by read-only mode, groups and filters.
order: 20
slug: configuration
section: Setup
---

opencloud-mcp is configured entirely by environment variables. A template is in [`.env.example`](https://github.com/DasRed/opencloud-mcp/blob/main/.env.example).

## Environment variables

| Name                                | Default    | Description                                                                               |
|-------------------------------------|------------|-------------------------------------------------------------------------------------------|
| `OPENCLOUD_MCP_OPENCLOUD_URL`       | –          | Required. URL of OpenCloud as the container reaches it, e.g. `https://cloud.example.com`. |
| `OPENCLOUD_MCP_OPENCLOUD_USERNAME`  | –          | Required. Login name of the user the app token belongs to.                                |
| `OPENCLOUD_MCP_OPENCLOUD_APP_TOKEN` | –          | Required. App token of that user, not the password.                                       |
| `OPENCLOUD_MCP_OPENCLOUD_TIMEOUT`   | `60000`    | Timeout per request against OpenCloud in milliseconds.                                    |
| `OPENCLOUD_MCP_READ_ONLY`           | `true`     | Offer reading tools only. Accepts `true`/`false`, `1`/`0`, `yes`/`no`, `on`/`off`.        |
| `OPENCLOUD_MCP_ADMIN_TOOLS`         | `false`    | Offer the tools for users, groups and all spaces of the instance. Needs an admin user.    |
| `OPENCLOUD_MCP_TOOL_GROUPS`         | empty      | Comma-separated tool groups to offer. Empty: all.                                         |
| `OPENCLOUD_MCP_TOOLS_ALLOW`         | empty      | Comma-separated tool names to keep. `*` as wildcard.                                      |
| `OPENCLOUD_MCP_TOOLS_DENY`          | empty      | Comma-separated tool names to remove. `*` as wildcard.                                    |
| `OPENCLOUD_MCP_MAX_FILE_SIZE`       | `10485760` | Largest file in bytes that is read, uploaded or downloaded.                               |
| `OPENCLOUD_MCP_AUTH_TOKEN`          | empty      | If set, `/mcp` requires the header `Authorization: Bearer <token>`.                       |
| `OPENCLOUD_MCP_PATH`                | `/mcp`     | Path of the MCP endpoint.                                                                 |
| `OPENCLOUD_MCP_SERVER_HOST`         | `0.0.0.0`  | Address the server listens on.                                                            |
| `OPENCLOUD_MCP_SERVER_PORT`         | `3000`     | Port the server listens on.                                                               |
| `OPENCLOUD_MCP_SERVER_LOG_LEVEL`    | `info`     | `fatal`, `error`, `warn`, `info`, `debug`, `trace` or `silent`.                           |

If a required value is missing or a value is invalid, the server stops at startup with a clear message.

## User and app token

The server works as one OpenCloud user. If Claude should reach your own files, use your user. If it should see only a part, create a separate user and share the right folders or spaces with it.

You create the app token on the OpenCloud server, here with the container name `opencloud` and a lifetime of one year:

```sh
docker exec opencloud opencloud auth-app create --user-name=claude --expiration=8760h
```

The token consists of several words with spaces, so put it in quotes.

> [!IMPORTANT]
> App tokens always expire. After that all tools report that OpenCloud refused the sign-in. Create a new one then and restart the container.

## Tool filter

The filters apply in this order:

1. **`OPENCLOUD_MCP_READ_ONLY`** removes all writing tools.
2. **`OPENCLOUD_MCP_TOOL_GROUPS`** keeps only the named groups (if set), **`OPENCLOUD_MCP_ADMIN_TOOLS`** adds the administration.
3. **`OPENCLOUD_MCP_TOOLS_ALLOW`** keeps only matching tools (if set).
4. **`OPENCLOUD_MCP_TOOLS_DENY`** removes matching tools.

| Group      | Tools                                                                                                                                                                                                                         |
|------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| `activity` | `list_activities`, `list_notifications`, `dismiss_notifications`                                                                                                                                                              |
| `apps`     | `list_apps`, `open_in_app`, `create_document`                                                                                                                                                                                 |
| `files`    | `list_folder`, `get_item`, `read_file`, `download_file`, `preview_image`, `write_file`, `edit_file`, `upload_file`, `create_folder`, `move_item`, `copy_item`, `delete_item`, `add_favorite`, `remove_favorite`               |
| `people`   | `get_me`, `find_users`, `find_groups`                                                                                                                                                                                         |
| `search`   | `search`, `list_favorites`                                                                                                                                                                                                    |
| `sharing`  | `list_share_roles`, `list_permissions`, `share_item`, `create_link`, `update_permission`, `set_link_password`, `remove_permission`, `list_shared_with_me`, `list_shared_by_me`, `accept_share`, `decline_share`, `hide_share` |
| `spaces`   | `list_spaces`, `get_space`, `create_space`, `update_space`, `disable_space`, `restore_space`, `delete_space`, `add_space_member`                                                                                              |
| `tags`     | `list_tags`, `add_tags`, `remove_tags`                                                                                                                                                                                        |
| `trash`    | `list_trash`, `restore_from_trash`, `delete_from_trash`, `empty_trash`                                                                                                                                                        |
| `versions` | `list_versions`, `read_version`, `restore_version`                                                                                                                                                                            |

Every tool takes up space in Claude's context. If you only need files and search, limiting it to those groups pays off.

Examples:

```sh
# Browse, search and read only
OPENCLOUD_MCP_TOOLS_ALLOW=list_*,get_*,read_file,search

# Everything but deleting for good
OPENCLOUD_MCP_READ_ONLY=false
OPENCLOUD_MCP_TOOLS_DENY=empty_trash,delete_from_trash,delete_space

# Work with files but share nothing
OPENCLOUD_MCP_READ_ONLY=false
OPENCLOUD_MCP_TOOL_GROUPS=files,search,spaces
```

All available tools are listed under [Tools](tools.md).

## File size

`OPENCLOUD_MCP_MAX_FILE_SIZE` limits what the server loads into memory. Uploaded and downloaded files pass through the conversation with Claude as base64 and hit limits there much earlier. For large files the sync client is the better way.
