---
title: Overview
description: opencloud-mcp makes your OpenCloud available to Claude as a remote MCP server. What it can do with files, shares and spaces, how it works and its status.
order: 0
section: Getting started
---

## What is opencloud-mcp?

opencloud-mcp is an [MCP](https://modelcontextprotocol.io) server for [OpenCloud](https://opencloud.eu), the open source platform for files and collaboration. It runs as a Docker container and speaks Streamable HTTP, so you can add it to Claude as a custom connector.

Claude can then browse, search and read your files. If you allow it, it also writes, moves, shares and deletes them.

## What for?

- **Find**: "Where is the rental contract from 2024?" – Claude searches by name, tag, type and date.
- **Read**: "What does the last invoice of the electrician say?" – also from PDF, Word and Excel.
- **Tidy up**: "Sort the scans in the inbox by year and sender."
- **Share**: "Share the tournament folder until Sunday with a link and a password."
- **Undo**: "Bring back Monday's version of the list."
- **Manage**: create spaces, add members and, if you switch it on, maintain users and groups.

## Tools

There are 70 tools: 55 for everything a user can do in OpenCloud and 15 for administration. By default only the 24 reading user tools are active. The full list is under [Tools](tools.md).

## How it works

- **One user**: the server signs in as one OpenCloud user with an app token. It sees and may do exactly what this user sees and may do.
- **Official APIs**: LibreGraph for spaces, shares, search and tags, WebDAV for content, trash and versions.
- **Text instead of binary data**: the server turns PDF and Office files into text itself, no other service is needed.
- **Stateless**: every `POST` to `/mcp` gets its own MCP instance. There is no index, no cache and no copy of your files.

## Status

Built and tested against OpenCloud 9.3. Older versions lack the search it uses. The image is built automatically to `ghcr.io/dasred/opencloud-mcp` with every release.

Not included are the creation of app tokens, file locks, the education features of OpenCloud and connections to other cloud servers (OCM).

There is also an [official MCP server](https://github.com/opencloud-eu/opencloud-mcp) by OpenCloud. Its scope was the model, the code here is independent. opencloud-mcp is not a project of OpenCloud.

## Next

1. [Installation](installation.md)
2. [Configuration](configuration.md)
3. [Connect to Claude](claude.md)
4. [Other MCP clients](clients.md)
