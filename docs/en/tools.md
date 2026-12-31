---
title: Tools
description: Reference of all 70 tools of opencloud-mcp: files, search, tags, trash, versions, shares, spaces, activities, apps and administration with their parameters.
order: 40
slug: tools
section: Reference
---

## Overview

| Tool                    | Kind           | Group      | Purpose                         |
|-------------------------|----------------|------------|---------------------------------|
| `list_folder`           | 📖 Read         | `files`    | List folder                     |
| `get_item`              | 📖 Read         | `files`    | Get file or folder              |
| `read_file`             | 📖 Read         | `files`    | Read file as text               |
| `download_file`         | 📖 Read         | `files`    | Download file                   |
| `preview_image`         | 📖 Read         | `files`    | Preview image                   |
| `write_file`            | ⚠️ Destructive | `files`    | Write text file                 |
| `edit_file`             | ⚠️ Destructive | `files`    | Edit text file                  |
| `upload_file`           | ⚠️ Destructive | `files`    | Upload file                     |
| `create_folder`         | ✏️ Write       | `files`    | Create folder                   |
| `move_item`             | ⚠️ Destructive | `files`    | Move or rename                  |
| `copy_item`             | ⚠️ Destructive | `files`    | Copy file or folder             |
| `delete_item`           | ⚠️ Destructive | `files`    | Delete file or folder           |
| `add_favorite`          | ✏️ Write       | `files`    | Add favorite                    |
| `remove_favorite`       | ✏️ Write       | `files`    | Remove favorite                 |
| `search`                | 📖 Read         | `search`   | Search                          |
| `list_favorites`        | 📖 Read         | `search`   | List favorites                  |
| `list_tags`             | 📖 Read         | `tags`     | List tags                       |
| `add_tags`              | ✏️ Write       | `tags`     | Add tags                        |
| `remove_tags`           | ✏️ Write       | `tags`     | Remove tags                     |
| `list_trash`            | 📖 Read         | `trash`    | List trash                      |
| `restore_from_trash`    | ✏️ Write       | `trash`    | Restore from trash              |
| `delete_from_trash`     | ⚠️ Destructive | `trash`    | Delete from trash               |
| `empty_trash`           | ⚠️ Destructive | `trash`    | Empty trash                     |
| `list_versions`         | 📖 Read         | `versions` | List versions                   |
| `read_version`          | 📖 Read         | `versions` | Read version as text            |
| `restore_version`       | ⚠️ Destructive | `versions` | Restore version                 |
| `list_share_roles`      | 📖 Read         | `sharing`  | List share roles                |
| `list_permissions`      | 📖 Read         | `sharing`  | List shares and links           |
| `share_item`            | ✏️ Write       | `sharing`  | Share file or folder            |
| `create_link`           | ✏️ Write       | `sharing`  | Create link                     |
| `update_permission`     | ⚠️ Destructive | `sharing`  | Change share or link            |
| `set_link_password`     | ⚠️ Destructive | `sharing`  | Set link password               |
| `remove_permission`     | ⚠️ Destructive | `sharing`  | Remove share or link            |
| `list_shared_with_me`   | 📖 Read         | `sharing`  | List shares from others         |
| `list_shared_by_me`     | 📖 Read         | `sharing`  | List own shares                 |
| `accept_share`          | ✏️ Write       | `sharing`  | Accept share                    |
| `decline_share`         | ✏️ Write       | `sharing`  | Decline share                   |
| `hide_share`            | ✏️ Write       | `sharing`  | Hide share                      |
| `list_spaces`           | 📖 Read         | `spaces`   | List spaces                     |
| `get_space`             | 📖 Read         | `spaces`   | Get space                       |
| `create_space`          | ✏️ Write       | `spaces`   | Create project space            |
| `update_space`          | ⚠️ Destructive | `spaces`   | Change space                    |
| `disable_space`         | ⚠️ Destructive | `spaces`   | Disable space                   |
| `restore_space`         | ✏️ Write       | `spaces`   | Enable space again              |
| `delete_space`          | ⚠️ Destructive | `spaces`   | Delete space                    |
| `add_space_member`      | ✏️ Write       | `spaces`   | Add space member                |
| `get_me`                | 📖 Read         | `people`   | Get signed-in user              |
| `find_users`            | 📖 Read         | `people`   | Find users                      |
| `find_groups`           | 📖 Read         | `people`   | Find groups                     |
| `list_activities`       | 📖 Read         | `activity` | List activities                 |
| `list_notifications`    | 📖 Read         | `activity` | List notifications              |
| `dismiss_notifications` | ✏️ Write       | `activity` | Dismiss notifications           |
| `list_apps`             | 📖 Read         | `apps`     | List apps                       |
| `open_in_app`           | 📖 Read         | `apps`     | Get link to open in app         |
| `create_document`       | ✏️ Write       | `apps`     | Create office document          |
| `list_all_spaces`       | 📖 Read         | `admin`    | List all spaces of the instance |
| `list_users`            | 📖 Read         | `admin`    | List users                      |
| `get_user`              | 📖 Read         | `admin`    | Get user                        |
| `create_user`           | ✏️ Write       | `admin`    | Create user                     |
| `update_user`           | ⚠️ Destructive | `admin`    | Change user                     |
| `delete_user`           | ⚠️ Destructive | `admin`    | Delete user                     |
| `list_user_roles`       | 📖 Read         | `admin`    | List user roles                 |
| `assign_role`           | ⚠️ Destructive | `admin`    | Assign user role                |
| `list_groups`           | 📖 Read         | `admin`    | List groups                     |
| `create_group`          | ✏️ Write       | `admin`    | Create group                    |
| `rename_group`          | ⚠️ Destructive | `admin`    | Rename group                    |
| `delete_group`          | ⚠️ Destructive | `admin`    | Delete group                    |
| `list_group_members`    | 📖 Read         | `admin`    | List group members              |
| `add_group_member`      | ✏️ Write       | `admin`    | Add group member                |
| `remove_group_member`   | ⚠️ Destructive | `admin`    | Remove group member             |

⚠️ marks tools with `destructiveHint`: they overwrite or delete data or take access away. In the default mode (`OPENCLOUD_MCP_READ_ONLY=true`) only the 📖 tools are available. The group `admin` exists only with `OPENCLOUD_MCP_ADMIN_TOOLS=true`.

> [!NOTE]
> Paths are relative to a space and have no leading slash. Without `space` your personal space is meant. Times are ISO 8601, sizes are bytes.

## Files and folders

### `list_folder`

List the files and folders in a folder of a space, with size and modification time. Pass depth to include subfolders. Use search to find a file whose folder is unknown.

| Parameter | Default | Description                                            |
|-----------|---------|--------------------------------------------------------|
| `space`   | –       | Name or ID of the space, default is the personal space |
| `path`    | empty   | Path inside the space, empty for the space itself      |
| `depth`   | `1`     | How many levels of folders to list                     |
| `limit`   | `500`   | Maximum number of entries                              |

### `get_item`

Get everything OpenCloud knows about a file or folder: ID, size, type, tags, favorite, how it is shared, what the user may do with it, photo and audio details and the link to it in the web UI. Pass either path or id.

| Parameter | Default | Description                                            |
|-----------|---------|--------------------------------------------------------|
| `space`   | –       | Name or ID of the space, default is the personal space |
| `path`    | empty   | Path inside the space, empty for the space itself      |
| `id`      | –       | ID of the file or folder instead of space and path     |

### `read_file`

Read a file as text: plain text, Markdown, CSV and code as they are, PDF and Office documents (docx, xlsx, pptx, odt, ods, odp) as extracted text. Long texts are cut, continue with offset set to nextOffset.

| Parameter        | Default | Description                                             |
|------------------|---------|---------------------------------------------------------|
| `space`          | –       | Name or ID of the space, default is the personal space  |
| `path`           | –       | Required. Path inside the space, e.g. Documents/plan.md |
| `offset`         | `0`     | First character to return                               |
| `max_characters` | `50000` | Maximum length of the returned text                     |

### `download_file`

Get the raw content of any file as base64, limited by the maximum file size of the server. Prefer read_file for text and preview_image to look at images, base64 needs a lot of space.

| Parameter | Default | Description                                             |
|-----------|---------|---------------------------------------------------------|
| `space`   | –       | Name or ID of the space, default is the personal space  |
| `path`    | –       | Required. Path inside the space, e.g. Documents/plan.md |

### `preview_image`

Look at an image or the first page of a document as OpenCloud renders it. Returns the image itself.

| Parameter | Default | Description                                             |
|-----------|---------|---------------------------------------------------------|
| `space`   | –       | Name or ID of the space, default is the personal space  |
| `path`    | –       | Required. Path inside the space, e.g. Documents/plan.md |
| `size`    | `1024`  | Longest side in pixels                                  |

### `write_file`

Create a text file with all folders above it, or replace its whole content with overwrite. The previous content stays available as a version. Use edit_file for small changes and upload_file for binary files.

| Parameter   | Default | Description                                             |
|-------------|---------|---------------------------------------------------------|
| `space`     | –       | Name or ID of the space, default is the personal space  |
| `path`      | –       | Required. Path inside the space, e.g. Documents/plan.md |
| `content`   | –       | Required. The whole content of the file                 |
| `overwrite` | `false` | Replace a file that exists already                      |

### `edit_file`

Replace one passage of a UTF-8 text file without sending the whole file. old_text has to occur exactly once unless replace_all is set. The previous content stays available as a version.

| Parameter     | Default | Description                                             |
|---------------|---------|---------------------------------------------------------|
| `space`       | –       | Name or ID of the space, default is the personal space  |
| `path`        | –       | Required. Path inside the space, e.g. Documents/plan.md |
| `old_text`    | –       | Required. Text to replace, exactly as it is in the file |
| `new_text`    | –       | Required. New text, empty to delete the passage         |
| `replace_all` | `false` | Replace every occurrence                                |

### `upload_file`

Upload a file of any type from base64 content, with all folders above it. Limited by the maximum file size of the server.

| Parameter        | Default | Description                                             |
|------------------|---------|---------------------------------------------------------|
| `space`          | –       | Name or ID of the space, default is the personal space  |
| `path`           | –       | Required. Path inside the space, e.g. Documents/plan.md |
| `content_base64` | –       | Required. Content of the file as base64                 |
| `overwrite`      | `false` | Replace a file that exists already                      |
| `modified`       | –       | Modification time to set, ISO 8601 with time zone       |

### `create_folder`

Create a folder with all folders above it. A folder that exists already is fine.

| Parameter | Default | Description                                             |
|-----------|---------|---------------------------------------------------------|
| `space`   | –       | Name or ID of the space, default is the personal space  |
| `path`    | –       | Required. Path inside the space, e.g. Documents/plan.md |

### `move_item`

Move or rename a file or folder. Shares, tags and versions stay inside a space. Into another space it is copied and the original goes to the trash, there shares and versions are lost.

| Parameter      | Default | Description                                               |
|----------------|---------|-----------------------------------------------------------|
| `space`        | –       | Name or ID of the space, default is the personal space    |
| `path`         | –       | Required. Path inside the space, e.g. Documents/plan.md   |
| `target`       | –       | Required. New path including the name                     |
| `target_space` | –       | Name or ID of the target space, default is the same space |
| `overwrite`    | `false` | Replace a file that exists already                        |

### `copy_item`

Copy a file or folder with its content, also into another space.

| Parameter      | Default | Description                                               |
|----------------|---------|-----------------------------------------------------------|
| `space`        | –       | Name or ID of the space, default is the personal space    |
| `path`         | –       | Required. Path inside the space, e.g. Documents/plan.md   |
| `target`       | –       | Required. New path including the name                     |
| `target_space` | –       | Name or ID of the target space, default is the same space |
| `overwrite`    | `false` | Replace a file that exists already                        |

### `delete_item`

Delete a file or folder. It goes into the trash of the space and can be restored with restore_from_trash.

| Parameter | Default | Description                                             |
|-----------|---------|---------------------------------------------------------|
| `space`   | –       | Name or ID of the space, default is the personal space  |
| `path`    | –       | Required. Path inside the space, e.g. Documents/plan.md |

### `add_favorite`

Mark a file or folder as a favorite of the user.

| Parameter | Default | Description                                             |
|-----------|---------|---------------------------------------------------------|
| `space`   | –       | Name or ID of the space, default is the personal space  |
| `path`    | –       | Required. Path inside the space, e.g. Documents/plan.md |

### `remove_favorite`

Remove a file or folder from the favorites of the user.

| Parameter | Default | Description                                             |
|-----------|---------|---------------------------------------------------------|
| `space`   | –       | Name or ID of the space, default is the personal space  |
| `path`    | –       | Required. Path inside the space, e.g. Documents/plan.md |

## Search

### `search`

Search files and folders in one or all spaces by words, folder, tags, type, date, size or KQL. Without full text extraction (Apache Tika) in OpenCloud only names and metadata are found. New files appear with a short delay. Aggregations count or measure over everything that matches.

| Parameter         | Default | Description                                                                                                                        |
|-------------------|---------|------------------------------------------------------------------------------------------------------------------------------------|
| `query`           | –       | Words in the name or, if OpenCloud extracts it, in the text                                                                        |
| `space`           | –       | Name or ID of the space, default are all spaces                                                                                    |
| `folder`          | –       | Only below this folder                                                                                                             |
| `tags`            | –       | Only with all of these tags                                                                                                        |
| `type`            | –       | archive, audio, document, file, folder, image, pdf, presentation, spreadsheet, video or a MIME type like image/*                   |
| `modified_after`  | –       | Changed after this time                                                                                                            |
| `modified_before` | –       | Changed before this time                                                                                                           |
| `larger_than`     | –       | Larger than this size in bytes                                                                                                     |
| `smaller_than`    | –       | Smaller than this size in bytes                                                                                                    |
| `favorites`       | `false` | Only favorites                                                                                                                     |
| `kql`             | –       | Additional query in KQL, the query language of OpenCloud, e.g. name:"*.md" OR tag:todo                                             |
| `sort_by`         | –       | name, size, mimeType, lastModifiedDateTime or a detail like photo.takenDateTime                                                    |
| `descending`      | `false` | Reverse the order                                                                                                                  |
| `limit`           | `25`    | Maximum number of hits                                                                                                             |
| `offset`          | `0`     | Skip this many hits                                                                                                                |
| `aggregations`    | –       | Counts per value of a field, e.g. {"field": "mimeType"}, ranges, or a metric over a number like {"field": "size", "metric": "sum"} |

### `list_favorites`

List the files and folders the user marked as favorite, in one or all spaces.

| Parameter | Default | Description                                     |
|-----------|---------|-------------------------------------------------|
| `space`   | –       | Name or ID of the space, default are all spaces |
| `limit`   | `100`   | Maximum number of hits                          |

## Tags

### `list_tags`

List all tags in use on files the user can see.

### `add_tags`

Add tags to a file or folder, returns all tags it has afterwards.

| Parameter | Default | Description                                             |
|-----------|---------|---------------------------------------------------------|
| `space`   | –       | Name or ID of the space, default is the personal space  |
| `path`    | –       | Required. Path inside the space, e.g. Documents/plan.md |
| `tags`    | –       | Required. Tags, without commas                          |

### `remove_tags`

Remove tags from a file or folder, returns the tags that are left.

| Parameter | Default | Description                                             |
|-----------|---------|---------------------------------------------------------|
| `space`   | –       | Name or ID of the space, default is the personal space  |
| `path`    | –       | Required. Path inside the space, e.g. Documents/plan.md |
| `tags`    | –       | Required. Tags, without commas                          |

## Trash

Every space has its own trash.

### `list_trash`

List deleted files and folders of a space, newest first, with the key for restoring them.

| Parameter | Default | Description                                            |
|-----------|---------|--------------------------------------------------------|
| `space`   | –       | Name or ID of the space, default is the personal space |
| `limit`   | `200`   | Maximum number of entries                              |

### `restore_from_trash`

Restore a deleted file or folder to its old place or to another path. Fails if something is there already.

| Parameter | Default | Description                                            |
|-----------|---------|--------------------------------------------------------|
| `space`   | –       | Name or ID of the space, default is the personal space |
| `key`     | –       | Required. Key of the item from list_trash              |
| `target`  | –       | Path to restore to, default is the old one             |

### `delete_from_trash`

Delete one item from the trash for good. This cannot be undone.

| Parameter | Default | Description                                            |
|-----------|---------|--------------------------------------------------------|
| `space`   | –       | Name or ID of the space, default is the personal space |
| `key`     | –       | Required. Key of the item from list_trash              |

### `empty_trash`

Delete everything in the trash of a space for good. This cannot be undone.

| Parameter | Default | Description                       |
|-----------|---------|-----------------------------------|
| `space`   | –       | Required. Name or ID of the space |

## Versions

### `list_versions`

List the earlier versions of a file, newest first.

| Parameter | Default | Description                                             |
|-----------|---------|---------------------------------------------------------|
| `space`   | –       | Name or ID of the space, default is the personal space  |
| `path`    | –       | Required. Path inside the space, e.g. Documents/plan.md |

### `read_version`

Read an earlier version of a file as text, like read_file.

| Parameter        | Default | Description                                             |
|------------------|---------|---------------------------------------------------------|
| `space`          | –       | Name or ID of the space, default is the personal space  |
| `path`           | –       | Required. Path inside the space, e.g. Documents/plan.md |
| `key`            | –       | Required. Key of the version from list_versions         |
| `offset`         | `0`     | First character to return                               |
| `max_characters` | `50000` | Maximum length of the returned text                     |

### `restore_version`

Make an earlier version the current content of a file. The current content becomes a version itself.

| Parameter | Default | Description                                             |
|-----------|---------|---------------------------------------------------------|
| `space`   | –       | Name or ID of the space, default is the personal space  |
| `path`    | –       | Required. Path inside the space, e.g. Documents/plan.md |
| `key`     | –       | Required. Key of the version from list_versions         |

## Shares and links

### `list_share_roles`

List all roles for shares and space members with what they are for (file, folder or space).

### `list_permissions`

List the shares and links of a file or folder and the roles it can be shared with. With an empty path these are the members and links of the space.

| Parameter | Default | Description                                            |
|-----------|---------|--------------------------------------------------------|
| `space`   | –       | Name or ID of the space, default is the personal space |
| `path`    | empty   | Path inside the space, empty for the space itself      |

### `share_item`

Share a file or folder with users or groups of this OpenCloud.

| Parameter    | Default    | Description                                                        |
|--------------|------------|--------------------------------------------------------------------|
| `space`      | –          | Name or ID of the space, default is the personal space             |
| `path`       | –          | Required. Path inside the space, e.g. Documents/plan.md            |
| `recipients` | –          | Required. Logins, names, mail addresses or IDs of users and groups |
| `role`       | `Can view` | Name or ID of the role from list_permissions                       |
| `expires`    | –          | End of the access, ISO 8601 with time zone                         |

### `create_link`

Create a link to a file, folder or space. Everyone with the link has access, only the type internal needs a login and permission. OpenCloud requires a password by default.

| Parameter  | Default | Description                                            |
|------------|---------|--------------------------------------------------------|
| `space`    | –       | Name or ID of the space, default is the personal space |
| `path`     | empty   | Path inside the space, empty for the space itself      |
| `type`     | `view`  | Kind of access                                         |
| `password` | –       | Password of the link                                   |
| `name`     | –       | Name of the link                                       |
| `expires`  | –       | End of the access, ISO 8601 with time zone             |

### `update_permission`

Change the role or expiry of a share or space member, or the type, name or expiry of a link.

| Parameter       | Default | Description                                             |
|-----------------|---------|---------------------------------------------------------|
| `space`         | –       | Name or ID of the space, default is the personal space  |
| `path`          | empty   | Path inside the space, empty for the space itself       |
| `permission_id` | –       | Required. ID of the share or link from list_permissions |
| `role`          | –       | New role of a share or member                           |
| `type`          | –       | New kind of access of a link                            |
| `name`          | –       | New name of a link                                      |
| `expires`       | –       | New end of the access, null removes it                  |

### `set_link_password`

Set or change the password of a link.

| Parameter       | Default | Description                                             |
|-----------------|---------|---------------------------------------------------------|
| `space`         | –       | Name or ID of the space, default is the personal space  |
| `path`          | empty   | Path inside the space, empty for the space itself       |
| `permission_id` | –       | Required. ID of the share or link from list_permissions |
| `password`      | –       | Required. New password                                  |

### `remove_permission`

Stop a share or delete a link of a file, folder or space.

| Parameter       | Default | Description                                             |
|-----------------|---------|---------------------------------------------------------|
| `space`         | –       | Name or ID of the space, default is the personal space  |
| `path`          | empty   | Path inside the space, empty for the space itself       |
| `permission_id` | –       | Required. ID of the share or link from list_permissions |

### `list_shared_with_me`

List files and folders others share with the user.

### `list_shared_by_me`

List files and folders the user shares, each with its shares and links.

### `accept_share`

Accept a share, so it appears among the shares of the user.

| Parameter | Default | Description                                                |
|-----------|---------|------------------------------------------------------------|
| `share`   | –       | Required. ID or name of the share from list_shared_with_me |

### `decline_share`

Decline a share or remove an accepted one. It can be accepted again.

| Parameter | Default | Description                                                |
|-----------|---------|------------------------------------------------------------|
| `share`   | –       | Required. ID or name of the share from list_shared_with_me |

### `hide_share`

Hide a share from the list of shares or show it again.

| Parameter | Default | Description                                                |
|-----------|---------|------------------------------------------------------------|
| `share`   | –       | Required. ID or name of the share from list_shared_with_me |
| `hidden`  | `true`  | false shows it again                                       |

## Spaces

### `list_spaces`

List all spaces the user can see: the personal space, project spaces and shares. Start here to learn the names.

### `get_space`

Get a space with description, quota, used storage, readme and image.

| Parameter | Default | Description                                            |
|-----------|---------|--------------------------------------------------------|
| `space`   | –       | Name or ID of the space, default is the personal space |

### `create_space`

Create a project space, the user becomes its manager. Needs the permission to create spaces.

| Parameter     | Default | Description                    |
|---------------|---------|--------------------------------|
| `name`        | –       | Required. Name of the space    |
| `description` | –       | Short description              |
| `quota`       | –       | Limit in bytes, 0 for no limit |

### `update_space`

Change name, description, quota, readme or image of a space.

| Parameter     | Default | Description                                                                |
|---------------|---------|----------------------------------------------------------------------------|
| `space`       | –       | Required. Name or ID of the space                                          |
| `name`        | –       | New name                                                                   |
| `description` | –       | New description                                                            |
| `quota`       | –       | Limit in bytes, 0 for no limit                                             |
| `readme`      | –       | Path of a Markdown file in the space that is shown as its description page |
| `image`       | –       | Path of an image in the space that is shown as its picture                 |

### `disable_space`

Disable a project space. Its members lose access, the content stays until delete_space.

| Parameter | Default | Description                       |
|-----------|---------|-----------------------------------|
| `space`   | –       | Required. Name or ID of the space |

### `restore_space`

Enable a disabled project space again.

| Parameter | Default | Description                       |
|-----------|---------|-----------------------------------|
| `space`   | –       | Required. Name or ID of the space |

### `delete_space`

Delete a disabled project space with all its content for good. This cannot be undone.

| Parameter | Default | Description                       |
|-----------|---------|-----------------------------------|
| `space`   | –       | Required. Name or ID of the space |

### `add_space_member`

Give users or groups access to a project space. list_permissions with an empty path shows the members, update_permission and remove_permission change them.

| Parameter | Default    | Description                                                        |
|-----------|------------|--------------------------------------------------------------------|
| `space`   | –          | Required. Name or ID of the space                                  |
| `members` | –          | Required. Logins, names, mail addresses or IDs of users and groups |
| `role`    | `Can view` | Name or ID of the role from list_permissions                       |
| `expires` | –          | End of the access, ISO 8601 with time zone                         |

## People

### `get_me`

Get the user this server is signed in as, with groups and language.

### `find_users`

Find users by a part of their name, login or mail address.

| Parameter | Default | Description                                                            |
|-----------|---------|------------------------------------------------------------------------|
| `query`   | –       | Required. At least three characters of the name, login or mail address |

### `find_groups`

Find groups by a part of their name.

| Parameter | Default | Description                                     |
|-----------|---------|-------------------------------------------------|
| `query`   | –       | Required. At least three characters of the name |

## Activities and notifications

### `list_activities`

List what happened to a file, a folder with everything below it, or a whole space, newest first.

| Parameter | Default | Description                                            |
|-----------|---------|--------------------------------------------------------|
| `space`   | –       | Name or ID of the space, default is the personal space |
| `path`    | empty   | Path inside the space, empty for the space itself      |
| `limit`   | `50`    | Maximum number of activities                           |

### `list_notifications`

List the notifications of the user, newest first.

### `dismiss_notifications`

Dismiss notifications of the user.

| Parameter | Default | Description                           |
|-----------|---------|---------------------------------------|
| `ids`     | –       | Required. IDs from list_notifications |

## Apps

These tools need an app connected to OpenCloud, like Collabora Online.

### `list_apps`

List the apps OpenCloud opens files with, like Collabora, with the file types they open and create.

### `open_in_app`

Get the link that opens a file in an app like Collabora in the web UI. The user needs to be signed in there.

| Parameter | Default | Description                                                 |
|-----------|---------|-------------------------------------------------------------|
| `space`   | –       | Name or ID of the space, default is the personal space      |
| `path`    | –       | Required. Path inside the space, e.g. Documents/plan.md     |
| `app`     | –       | Name from list_apps, default is the default app of the type |

### `create_document`

Create an empty office document. The extension decides the type, list_apps shows the possible ones.

| Parameter | Default | Description                                             |
|-----------|---------|---------------------------------------------------------|
| `space`   | –       | Name or ID of the space, default is the personal space  |
| `path`    | –       | Required. Path inside the space, e.g. Documents/plan.md |

## Administration

Only with `OPENCLOUD_MCP_ADMIN_TOOLS=true` and the app token of an admin user. If OpenCloud does not manage its users itself (external LDAP), it refuses changes.

### `list_all_spaces`

List every space of the instance with owner and used storage, also personal spaces of others. Their content stays invisible.

### `list_users`

List all users of the instance.

### `get_user`

Get a user with groups and role.

| Parameter | Default | Description                                           |
|-----------|---------|-------------------------------------------------------|
| `user`    | –       | Required. Login, name, mail address or ID of the user |

### `create_user`

Create a user with an initial password. The role is User until assign_role changes it.

| Parameter  | Default | Description                |
|------------|---------|----------------------------|
| `login`    | –       | Required. Login name       |
| `name`     | –       | Required. Display name     |
| `mail`     | –       | Required. Mail address     |
| `password` | –       | Required. Initial password |

### `update_user`

Change name, mail address, language or password of a user, or lock and unlock the account.

| Parameter  | Default | Description                                           |
|------------|---------|-------------------------------------------------------|
| `user`     | –       | Required. Login, name, mail address or ID of the user |
| `name`     | –       | New display name                                      |
| `mail`     | –       | New mail address                                      |
| `language` | –       | Language code like de or en                           |
| `password` | –       | New password                                          |
| `enabled`  | –       | false locks the account                               |

### `delete_user`

Delete a user together with the personal space. This cannot be undone.

| Parameter | Default | Description                                           |
|-----------|---------|-------------------------------------------------------|
| `user`    | –       | Required. Login, name, mail address or ID of the user |

### `list_user_roles`

List the roles a user can have in the instance, like Admin or User.

### `assign_role`

Give a user another role in the instance, it replaces the current one.

| Parameter | Default | Description                                           |
|-----------|---------|-------------------------------------------------------|
| `user`    | –       | Required. Login, name, mail address or ID of the user |
| `role`    | –       | Required. Name or ID from list_user_roles             |

### `list_groups`

List all groups of the instance.

### `create_group`

Create a group.

| Parameter | Default | Description                 |
|-----------|---------|-----------------------------|
| `name`    | –       | Required. Name of the group |

### `rename_group`

Rename a group.

| Parameter | Default | Description                       |
|-----------|---------|-----------------------------------|
| `group`   | –       | Required. Name or ID of the group |
| `name`    | –       | Required. New name                |

### `delete_group`

Delete a group, its members lose the access they had through it.

| Parameter | Default | Description                       |
|-----------|---------|-----------------------------------|
| `group`   | –       | Required. Name or ID of the group |

### `list_group_members`

List the members of a group.

| Parameter | Default | Description                       |
|-----------|---------|-----------------------------------|
| `group`   | –       | Required. Name or ID of the group |

### `add_group_member`

Add a user to a group.

| Parameter | Default | Description                                           |
|-----------|---------|-------------------------------------------------------|
| `group`   | –       | Required. Name or ID of the group                     |
| `user`    | –       | Required. Login, name, mail address or ID of the user |

### `remove_group_member`

Remove a user from a group.

| Parameter | Default | Description                                           |
|-----------|---------|-------------------------------------------------------|
| `group`   | –       | Required. Name or ID of the group                     |
| `user`    | –       | Required. Login, name, mail address or ID of the user |
