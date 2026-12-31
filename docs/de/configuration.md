---
title: Konfiguration
description: Alle Umgebungsvariablen von opencloud-mcp mit Standardwerten, dazu wie du einen App-Token anlegst und Tools per Lesemodus, Gruppen und Filter einschränkst.
order: 20
slug: konfiguration
section: Einrichtung
---

opencloud-mcp wird komplett über Umgebungsvariablen konfiguriert. Eine Vorlage liegt in [`.env.example`](https://github.com/DasRed/opencloud-mcp/blob/main/.env.example).

## Umgebungsvariablen

| Name                                | Standard   | Beschreibung                                                                                    |
|-------------------------------------|------------|-------------------------------------------------------------------------------------------------|
| `OPENCLOUD_MCP_OPENCLOUD_URL`       | –          | Pflicht. URL von OpenCloud, wie der Container sie erreicht, z. B. `https://cloud.example.com`.  |
| `OPENCLOUD_MCP_OPENCLOUD_USERNAME`  | –          | Pflicht. Login-Name des Benutzers, zu dem der App-Token gehört.                                 |
| `OPENCLOUD_MCP_OPENCLOUD_APP_TOKEN` | –          | Pflicht. App-Token dieses Benutzers, nicht sein Passwort.                                       |
| `OPENCLOUD_MCP_OPENCLOUD_TIMEOUT`   | `60000`    | Timeout je Anfrage an OpenCloud in Millisekunden.                                               |
| `OPENCLOUD_MCP_READ_ONLY`           | `true`     | Nur lesende Tools anbieten. Erlaubt `true`/`false`, `1`/`0`, `yes`/`no`, `on`/`off`.            |
| `OPENCLOUD_MCP_ADMIN_TOOLS`         | `false`    | Tools für Benutzer, Gruppen und alle Spaces der Instanz anbieten. Braucht einen Admin-Benutzer. |
| `OPENCLOUD_MCP_TOOL_GROUPS`         | leer       | Kommagetrennte Tool-Gruppen, die angeboten werden. Leer: alle.                                  |
| `OPENCLOUD_MCP_TOOLS_ALLOW`         | leer       | Kommagetrennte Tool-Namen, die bleiben. `*` als Platzhalter.                                    |
| `OPENCLOUD_MCP_TOOLS_DENY`          | leer       | Kommagetrennte Tool-Namen, die entfernt werden. `*` als Platzhalter.                            |
| `OPENCLOUD_MCP_MAX_FILE_SIZE`       | `10485760` | Größte Datei in Byte, die gelesen, hoch- oder heruntergeladen wird.                             |
| `OPENCLOUD_MCP_AUTH_TOKEN`          | leer       | Wenn gesetzt, verlangt `/mcp` den Header `Authorization: Bearer <token>`.                       |
| `OPENCLOUD_MCP_PATH`                | `/mcp`     | Pfad des MCP-Endpunkts.                                                                         |
| `OPENCLOUD_MCP_SERVER_HOST`         | `0.0.0.0`  | Adresse, auf der der Server lauscht.                                                            |
| `OPENCLOUD_MCP_SERVER_PORT`         | `3000`     | Port, auf dem der Server lauscht.                                                               |
| `OPENCLOUD_MCP_SERVER_LOG_LEVEL`    | `info`     | `fatal`, `error`, `warn`, `info`, `debug`, `trace` oder `silent`.                               |

Fehlt eine Pflichtangabe oder ist ein Wert ungültig, bricht der Server beim Start mit einer klaren Meldung ab.

## Benutzer und App-Token

Der Server arbeitet als ein OpenCloud-Benutzer. Soll Claude an deine eigenen Dateien, nimmst du deinen Benutzer. Soll er nur einen Teil sehen, legst du einen eigenen Benutzer an und gibst ihm die passenden Ordner oder Spaces frei.

Den App-Token erzeugst du auf dem Server von OpenCloud, hier mit dem Containernamen `opencloud` und einem Jahr Laufzeit:

```sh
docker exec opencloud opencloud auth-app create --user-name=claude --expiration=8760h
```

Der Token besteht aus mehreren Wörtern mit Leerzeichen, setz ihn deshalb in Anführungszeichen.

> [!IMPORTANT]
> App-Tokens laufen immer ab. Danach melden alle Tools, dass OpenCloud die Anmeldung abgelehnt hat. Dann erzeugst du einen neuen und startest den Container neu.

## Tool-Filter

Die Filter greifen in dieser Reihenfolge:

1. **`OPENCLOUD_MCP_READ_ONLY`** entfernt alle schreibenden Tools.
2. **`OPENCLOUD_MCP_TOOL_GROUPS`** behält nur die genannten Gruppen (falls gesetzt), **`OPENCLOUD_MCP_ADMIN_TOOLS`** schaltet die Administration dazu.
3. **`OPENCLOUD_MCP_TOOLS_ALLOW`** behält nur passende Tools (falls gesetzt).
4. **`OPENCLOUD_MCP_TOOLS_DENY`** entfernt passende Tools.

| Gruppe     | Tools                                                                                                                                                                                                                         |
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

Jedes Tool belegt Platz im Kontext von Claude. Brauchst du nur Dateien und Suche, lohnt sich die Beschränkung auf diese Gruppen.

Beispiele:

```sh
# Nur stöbern, suchen und lesen
OPENCLOUD_MCP_TOOLS_ALLOW=list_*,get_*,read_file,search

# Alles außer endgültigem Löschen
OPENCLOUD_MCP_READ_ONLY=false
OPENCLOUD_MCP_TOOLS_DENY=empty_trash,delete_from_trash,delete_space

# Mit Dateien arbeiten, aber nichts teilen
OPENCLOUD_MCP_READ_ONLY=false
OPENCLOUD_MCP_TOOL_GROUPS=files,search,spaces
```

Alle verfügbaren Tools stehen unter [Tools](tools.md).

## Dateigröße

`OPENCLOUD_MCP_MAX_FILE_SIZE` begrenzt, was der Server in den Speicher lädt. Hoch- und heruntergeladene Dateien laufen als Base64 durch die Unterhaltung mit Claude und stoßen dort viel früher an Grenzen. Für große Dateien ist der Sync-Client der bessere Weg.
