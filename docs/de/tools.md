---
title: Tools
description: Referenz aller 70 Tools von opencloud-mcp: Dateien, Suche, Tags, Papierkorb, Versionen, Freigaben, Spaces, Aktivitäten, Apps und Administration mit Parametern.
order: 40
slug: tools
section: Referenz
---

## Übersicht

| Tool                    | Art           | Gruppe     | Zweck                                               |
|-------------------------|---------------|------------|-----------------------------------------------------|
| `list_folder`           | 📖 Lesen       | `files`    | Dateien und Ordner in einem Ordner auflisten        |
| `get_item`              | 📖 Lesen       | `files`    | Alle Angaben zu einer Datei oder einem Ordner       |
| `read_file`             | 📖 Lesen       | `files`    | Datei als Text lesen, auch PDF und Office-Dokumente |
| `download_file`         | 📖 Lesen       | `files`    | Rohinhalt einer Datei als Base64                    |
| `preview_image`         | 📖 Lesen       | `files`    | Bild oder erste Seite eines Dokuments ansehen       |
| `write_file`            | ⚠️ Destruktiv | `files`    | Textdatei anlegen oder ersetzen                     |
| `edit_file`             | ⚠️ Destruktiv | `files`    | Textstelle in einer Datei ersetzen                  |
| `upload_file`           | ⚠️ Destruktiv | `files`    | Beliebige Datei aus Base64 hochladen                |
| `create_folder`         | ✏️ Schreiben  | `files`    | Ordner anlegen                                      |
| `move_item`             | ⚠️ Destruktiv | `files`    | Verschieben oder umbenennen                         |
| `copy_item`             | ⚠️ Destruktiv | `files`    | Kopieren, auch in einen anderen Space               |
| `delete_item`           | ⚠️ Destruktiv | `files`    | In den Papierkorb löschen                           |
| `add_favorite`          | ✏️ Schreiben  | `files`    | Als Favorit markieren                               |
| `remove_favorite`       | ✏️ Schreiben  | `files`    | Favorit entfernen                                   |
| `search`                | 📖 Lesen       | `search`   | Dateien und Ordner suchen                           |
| `list_favorites`        | 📖 Lesen       | `search`   | Favoriten auflisten                                 |
| `list_tags`             | 📖 Lesen       | `tags`     | Alle benutzten Tags                                 |
| `add_tags`              | ✏️ Schreiben  | `tags`     | Tags hinzufügen                                     |
| `remove_tags`           | ✏️ Schreiben  | `tags`     | Tags entfernen                                      |
| `list_trash`            | 📖 Lesen       | `trash`    | Papierkorb anzeigen                                 |
| `restore_from_trash`    | ✏️ Schreiben  | `trash`    | Aus dem Papierkorb zurückholen                      |
| `delete_from_trash`     | ⚠️ Destruktiv | `trash`    | Eintrag endgültig löschen                           |
| `empty_trash`           | ⚠️ Destruktiv | `trash`    | Papierkorb endgültig leeren                         |
| `list_versions`         | 📖 Lesen       | `versions` | Frühere Versionen einer Datei                       |
| `read_version`          | 📖 Lesen       | `versions` | Frühere Version als Text lesen                      |
| `restore_version`       | ⚠️ Destruktiv | `versions` | Frühere Version wiederherstellen                    |
| `list_share_roles`      | 📖 Lesen       | `sharing`  | Rollen für Freigaben und Mitglieder                 |
| `list_permissions`      | 📖 Lesen       | `sharing`  | Freigaben und Links anzeigen                        |
| `share_item`            | ✏️ Schreiben  | `sharing`  | Mit Benutzern oder Gruppen teilen                   |
| `create_link`           | ✏️ Schreiben  | `sharing`  | Link erstellen                                      |
| `update_permission`     | ⚠️ Destruktiv | `sharing`  | Freigabe oder Link ändern                           |
| `set_link_password`     | ⚠️ Destruktiv | `sharing`  | Passwort eines Links setzen                         |
| `remove_permission`     | ⚠️ Destruktiv | `sharing`  | Freigabe beenden oder Link löschen                  |
| `list_shared_with_me`   | 📖 Lesen       | `sharing`  | Was andere mit dir teilen                           |
| `list_shared_by_me`     | 📖 Lesen       | `sharing`  | Was du teilst                                       |
| `accept_share`          | ✏️ Schreiben  | `sharing`  | Freigabe annehmen                                   |
| `decline_share`         | ✏️ Schreiben  | `sharing`  | Freigabe ablehnen                                   |
| `hide_share`            | ✏️ Schreiben  | `sharing`  | Freigabe aus- oder einblenden                       |
| `list_spaces`           | 📖 Lesen       | `spaces`   | Alle sichtbaren Spaces                              |
| `get_space`             | 📖 Lesen       | `spaces`   | Ein Space mit Speicherplatz und Beschreibung        |
| `create_space`          | ✏️ Schreiben  | `spaces`   | Projekt-Space anlegen                               |
| `update_space`          | ⚠️ Destruktiv | `spaces`   | Name, Beschreibung, Limit oder Bild ändern          |
| `disable_space`         | ⚠️ Destruktiv | `spaces`   | Projekt-Space deaktivieren                          |
| `restore_space`         | ✏️ Schreiben  | `spaces`   | Deaktivierten Space wieder aktivieren               |
| `delete_space`          | ⚠️ Destruktiv | `spaces`   | Deaktivierten Space endgültig löschen               |
| `add_space_member`      | ✏️ Schreiben  | `spaces`   | Mitglied zu einem Space hinzufügen                  |
| `get_me`                | 📖 Lesen       | `people`   | Der angemeldete Benutzer                            |
| `find_users`            | 📖 Lesen       | `people`   | Benutzer suchen                                     |
| `find_groups`           | 📖 Lesen       | `people`   | Gruppen suchen                                      |
| `list_activities`       | 📖 Lesen       | `activity` | Was mit Dateien passiert ist                        |
| `list_notifications`    | 📖 Lesen       | `activity` | Benachrichtigungen anzeigen                         |
| `dismiss_notifications` | ✏️ Schreiben  | `activity` | Benachrichtigungen verwerfen                        |
| `list_apps`             | 📖 Lesen       | `apps`     | Verbundene Apps wie Collabora                       |
| `open_in_app`           | 📖 Lesen       | `apps`     | Link zum Öffnen in einer App                        |
| `create_document`       | ✏️ Schreiben  | `apps`     | Leeres Office-Dokument anlegen                      |
| `list_all_spaces`       | 📖 Lesen       | `admin`    | Alle Spaces der Instanz mit Belegung                |
| `list_users`            | 📖 Lesen       | `admin`    | Alle Benutzer                                       |
| `get_user`              | 📖 Lesen       | `admin`    | Benutzer mit Gruppen und Rolle                      |
| `create_user`           | ✏️ Schreiben  | `admin`    | Benutzer anlegen                                    |
| `update_user`           | ⚠️ Destruktiv | `admin`    | Benutzer ändern oder sperren                        |
| `delete_user`           | ⚠️ Destruktiv | `admin`    | Benutzer samt persönlichem Space löschen            |
| `list_user_roles`       | 📖 Lesen       | `admin`    | Rollen für Benutzer                                 |
| `assign_role`           | ⚠️ Destruktiv | `admin`    | Rolle eines Benutzers ändern                        |
| `list_groups`           | 📖 Lesen       | `admin`    | Alle Gruppen                                        |
| `create_group`          | ✏️ Schreiben  | `admin`    | Gruppe anlegen                                      |
| `rename_group`          | ⚠️ Destruktiv | `admin`    | Gruppe umbenennen                                   |
| `delete_group`          | ⚠️ Destruktiv | `admin`    | Gruppe löschen                                      |
| `list_group_members`    | 📖 Lesen       | `admin`    | Mitglieder einer Gruppe                             |
| `add_group_member`      | ✏️ Schreiben  | `admin`    | Benutzer zu einer Gruppe hinzufügen                 |
| `remove_group_member`   | ⚠️ Destruktiv | `admin`    | Benutzer aus einer Gruppe entfernen                 |

⚠️ steht für Tools mit `destructiveHint`: Sie überschreiben oder löschen Daten oder nehmen Zugriff weg. Im Standardmodus (`OPENCLOUD_MCP_READ_ONLY=true`) sind nur die 📖-Tools verfügbar. Die Gruppe `admin` gibt es nur mit `OPENCLOUD_MCP_ADMIN_TOOLS=true`.

> [!NOTE]
> Pfade gelten innerhalb eines Space und beginnen ohne Schrägstrich. Ohne `space` ist immer dein persönlicher Space gemeint. Zeiten sind ISO 8601, Größen sind Byte.

## Dateien und Ordner

### `list_folder`

Dateien und Ordner mit Größe und Änderungszeit. Mit `depth` auch die Unterordner. `truncated` zeigt, dass es mehr als `limit` Einträge gibt.

| Parameter | Standard | Beschreibung                                              |
|-----------|----------|-----------------------------------------------------------|
| `space`   | –        | Name oder ID des Space, ohne Angabe der persönliche Space |
| `path`    | leer     | Pfad im Space, leer für den Space selbst                  |
| `depth`   | `1`      | Wie viele Ordnerebenen aufgelistet werden                 |
| `limit`   | `500`    | Maximale Zahl der Einträge                                |

### `get_item`

ID, Größe, Typ, Tags, Favorit, Art der Freigabe, deine Rechte, Foto- und Audio-Angaben und der Link in die Weboberfläche.

| Parameter | Standard | Beschreibung                                              |
|-----------|----------|-----------------------------------------------------------|
| `space`   | –        | Name oder ID des Space, ohne Angabe der persönliche Space |
| `path`    | leer     | Pfad im Space, leer für den Space selbst                  |
| `id`      | –        | ID der Datei oder des Ordners statt Space und Pfad        |

### `read_file`

Text, Markdown, CSV und Code kommen unverändert, aus PDF- und Office-Dateien (docx, xlsx, pptx, odt, ods, odp) liest der Server den Text aus. Lange Texte werden gekürzt, weiter geht es mit `offset` = `nextOffset`. Gescannte PDFs haben keinen Text, dafür gibt es `preview_image`.

| Parameter        | Standard | Beschreibung                                              |
|------------------|----------|-----------------------------------------------------------|
| `space`          | –        | Name oder ID des Space, ohne Angabe der persönliche Space |
| `path`           | –        | Pflicht. Pfad im Space, z. B. `Documents/plan.md`         |
| `offset`         | `0`      | Erstes Zeichen, das zurückkommt                           |
| `max_characters` | `50000`  | Maximale Länge des Textes                                 |

### `download_file`

Der Rohinhalt als Base64 bis `OPENCLOUD_MCP_MAX_FILE_SIZE`. Base64 belegt viel Platz im Kontext, für Text und Bilder sind `read_file` und `preview_image` besser.

| Parameter | Standard | Beschreibung                                              |
|-----------|----------|-----------------------------------------------------------|
| `space`   | –        | Name oder ID des Space, ohne Angabe der persönliche Space |
| `path`    | –        | Pflicht. Pfad im Space, z. B. `Documents/plan.md`         |

### `preview_image`

Gibt das Bild selbst zurück, so wie OpenCloud es rendert.

| Parameter | Standard | Beschreibung                                              |
|-----------|----------|-----------------------------------------------------------|
| `space`   | –        | Name oder ID des Space, ohne Angabe der persönliche Space |
| `path`    | –        | Pflicht. Pfad im Space, z. B. `Documents/plan.md`         |
| `size`    | `1024`   | Längste Seite in Pixeln                                   |

### `write_file`

Legt eine Textdatei samt fehlenden Ordnern an. Eine vorhandene Datei wird nur mit `overwrite` ersetzt, der alte Inhalt bleibt als Version.

| Parameter   | Standard | Beschreibung                                              |
|-------------|----------|-----------------------------------------------------------|
| `space`     | –        | Name oder ID des Space, ohne Angabe der persönliche Space |
| `path`      | –        | Pflicht. Pfad im Space, z. B. `Documents/plan.md`         |
| `content`   | –        | Pflicht. Der komplette Inhalt der Datei                   |
| `overwrite` | `false`  | Vorhandene Datei ersetzen                                 |

### `edit_file`

Ersetzt eine Stelle, ohne die ganze Datei zu schicken. `old_text` muss genau einmal vorkommen, außer mit `replace_all`. Der alte Inhalt bleibt als Version.

| Parameter     | Standard | Beschreibung                                              |
|---------------|----------|-----------------------------------------------------------|
| `space`       | –        | Name oder ID des Space, ohne Angabe der persönliche Space |
| `path`        | –        | Pflicht. Pfad im Space, z. B. `Documents/plan.md`         |
| `old_text`    | –        | Pflicht. Text, der ersetzt wird, genau wie in der Datei   |
| `new_text`    | –        | Pflicht. Neuer Text, leer zum Löschen der Stelle          |
| `replace_all` | `false`  | Alle Vorkommen ersetzen                                   |

### `upload_file`

Lädt eine beliebige Datei bis `OPENCLOUD_MCP_MAX_FILE_SIZE` hoch und legt fehlende Ordner an.

| Parameter        | Standard | Beschreibung                                              |
|------------------|----------|-----------------------------------------------------------|
| `space`          | –        | Name oder ID des Space, ohne Angabe der persönliche Space |
| `path`           | –        | Pflicht. Pfad im Space, z. B. `Documents/plan.md`         |
| `content_base64` | –        | Pflicht. Inhalt der Datei als Base64                      |
| `overwrite`      | `false`  | Vorhandene Datei ersetzen                                 |
| `modified`       | –        | Änderungszeit, die gesetzt wird, ISO 8601 mit Zeitzone    |

### `create_folder`

Legt den Ordner samt allen Ordnern darüber an. Gibt es ihn schon, ist das kein Fehler.

| Parameter | Standard | Beschreibung                                              |
|-----------|----------|-----------------------------------------------------------|
| `space`   | –        | Name oder ID des Space, ohne Angabe der persönliche Space |
| `path`    | –        | Pflicht. Pfad im Space, z. B. `Documents/plan.md`         |

### `move_item`

Innerhalb eines Space bleiben Freigaben, Tags und Versionen erhalten. In einen anderen Space wird kopiert und das Original in den Papierkorb gelegt, Freigaben und Versionen gehen dabei verloren.

| Parameter      | Standard | Beschreibung                                              |
|----------------|----------|-----------------------------------------------------------|
| `space`        | –        | Name oder ID des Space, ohne Angabe der persönliche Space |
| `path`         | –        | Pflicht. Pfad im Space, z. B. `Documents/plan.md`         |
| `target`       | –        | Pflicht. Neuer Pfad einschließlich Name                   |
| `target_space` | –        | Name oder ID des Ziel-Space, ohne Angabe derselbe         |
| `overwrite`    | `false`  | Vorhandene Datei ersetzen                                 |

### `copy_item`

Kopieren, auch in einen anderen Space.

| Parameter      | Standard | Beschreibung                                              |
|----------------|----------|-----------------------------------------------------------|
| `space`        | –        | Name oder ID des Space, ohne Angabe der persönliche Space |
| `path`         | –        | Pflicht. Pfad im Space, z. B. `Documents/plan.md`         |
| `target`       | –        | Pflicht. Neuer Pfad einschließlich Name                   |
| `target_space` | –        | Name oder ID des Ziel-Space, ohne Angabe derselbe         |
| `overwrite`    | `false`  | Vorhandene Datei ersetzen                                 |

### `delete_item`

Löscht in den Papierkorb, `restore_from_trash` holt es zurück.

| Parameter | Standard | Beschreibung                                              |
|-----------|----------|-----------------------------------------------------------|
| `space`   | –        | Name oder ID des Space, ohne Angabe der persönliche Space |
| `path`    | –        | Pflicht. Pfad im Space, z. B. `Documents/plan.md`         |

### `add_favorite`

Als Favorit markieren.

| Parameter | Standard | Beschreibung                                              |
|-----------|----------|-----------------------------------------------------------|
| `space`   | –        | Name oder ID des Space, ohne Angabe der persönliche Space |
| `path`    | –        | Pflicht. Pfad im Space, z. B. `Documents/plan.md`         |

### `remove_favorite`

Favorit entfernen.

| Parameter | Standard | Beschreibung                                              |
|-----------|----------|-----------------------------------------------------------|
| `space`   | –        | Name oder ID des Space, ohne Angabe der persönliche Space |
| `path`    | –        | Pflicht. Pfad im Space, z. B. `Documents/plan.md`         |

## Suche

### `search`

Sucht über Namen und Metadaten. Wörter im Text findet OpenCloud nur mit Volltextsuche (Apache Tika). Neue Dateien tauchen mit kurzer Verzögerung auf. Mit `aggregations` zählt oder misst die Suche über alle Treffer.

| Parameter         | Standard | Beschreibung                                                                                                                                |
|-------------------|----------|---------------------------------------------------------------------------------------------------------------------------------------------|
| `query`           | –        | Wörter im Namen oder, falls OpenCloud ihn auswertet, im Text                                                                                |
| `space`           | –        | Name oder ID des Space, ohne Angabe alle Spaces                                                                                             |
| `folder`          | –        | Nur unterhalb dieses Ordners                                                                                                                |
| `tags`            | –        | Nur mit allen diesen Tags                                                                                                                   |
| `type`            | –        | `archive`, `audio`, `document`, `file`, `folder`, `image`, `pdf`, `presentation`, `spreadsheet`, `video` oder ein MIME-Typ wie `image/*`    |
| `modified_after`  | –        | Geändert nach diesem Zeitpunkt                                                                                                              |
| `modified_before` | –        | Geändert vor diesem Zeitpunkt                                                                                                               |
| `larger_than`     | –        | Größer als diese Größe in Byte                                                                                                              |
| `smaller_than`    | –        | Kleiner als diese Größe in Byte                                                                                                             |
| `favorites`       | `false`  | Nur Favoriten                                                                                                                               |
| `kql`             | –        | Zusätzliche Abfrage in KQL, der Abfragesprache von OpenCloud, z. B. `name:"*.md" OR tag:todo`                                               |
| `sort_by`         | –        | `name`, `size`, `mimeType`, `lastModifiedDateTime` oder ein Detail wie `photo.takenDateTime`                                                |
| `descending`      | `false`  | Absteigend sortieren                                                                                                                        |
| `limit`           | `25`     | Maximale Zahl der Treffer                                                                                                                   |
| `offset`          | `0`      | So viele Treffer überspringen                                                                                                               |
| `aggregations`    | –        | Anzahl je Wert eines Feldes, z. B. `{"field": "mimeType"}`, Bereiche (`ranges`) oder eine Kennzahl wie `{"field": "size", "metric": "sum"}` |

### `list_favorites`

Favoriten auflisten.

| Parameter | Standard | Beschreibung                                    |
|-----------|----------|-------------------------------------------------|
| `space`   | –        | Name oder ID des Space, ohne Angabe alle Spaces |
| `limit`   | `100`    | Maximale Zahl der Treffer                       |

## Tags

### `list_tags`

Alle benutzten Tags.

### `add_tags`

Tags hinzufügen.

| Parameter | Standard | Beschreibung                                              |
|-----------|----------|-----------------------------------------------------------|
| `space`   | –        | Name oder ID des Space, ohne Angabe der persönliche Space |
| `path`    | –        | Pflicht. Pfad im Space, z. B. `Documents/plan.md`         |
| `tags`    | –        | Pflicht. Tags, ohne Komma                                 |

### `remove_tags`

Tags entfernen.

| Parameter | Standard | Beschreibung                                              |
|-----------|----------|-----------------------------------------------------------|
| `space`   | –        | Name oder ID des Space, ohne Angabe der persönliche Space |
| `path`    | –        | Pflicht. Pfad im Space, z. B. `Documents/plan.md`         |
| `tags`    | –        | Pflicht. Tags, ohne Komma                                 |

## Papierkorb

Jeder Space hat seinen eigenen Papierkorb.

### `list_trash`

Papierkorb anzeigen.

| Parameter | Standard | Beschreibung                                              |
|-----------|----------|-----------------------------------------------------------|
| `space`   | –        | Name oder ID des Space, ohne Angabe der persönliche Space |
| `limit`   | `200`    | Maximale Zahl der Einträge                                |

### `restore_from_trash`

Holt den Eintrag an seinen alten oder einen neuen Platz zurück. Liegt dort schon etwas, schlägt der Aufruf fehl.

| Parameter | Standard | Beschreibung                                              |
|-----------|----------|-----------------------------------------------------------|
| `space`   | –        | Name oder ID des Space, ohne Angabe der persönliche Space |
| `key`     | –        | Pflicht. Schlüssel des Eintrags aus `list_trash`          |
| `target`  | –        | Pfad für die Wiederherstellung, ohne Angabe der alte      |

### `delete_from_trash`

Löscht einen Eintrag endgültig. Das lässt sich nicht rückgängig machen.

| Parameter | Standard | Beschreibung                                              |
|-----------|----------|-----------------------------------------------------------|
| `space`   | –        | Name oder ID des Space, ohne Angabe der persönliche Space |
| `key`     | –        | Pflicht. Schlüssel des Eintrags aus `list_trash`          |

### `empty_trash`

Löscht alles im Papierkorb eines Space endgültig. Das lässt sich nicht rückgängig machen, deshalb ist `space` hier Pflicht.

| Parameter | Standard | Beschreibung                    |
|-----------|----------|---------------------------------|
| `space`   | –        | Pflicht. Name oder ID des Space |

## Versionen

### `list_versions`

Frühere Versionen einer Datei.

| Parameter | Standard | Beschreibung                                              |
|-----------|----------|-----------------------------------------------------------|
| `space`   | –        | Name oder ID des Space, ohne Angabe der persönliche Space |
| `path`    | –        | Pflicht. Pfad im Space, z. B. `Documents/plan.md`         |

### `read_version`

Frühere Version als Text lesen.

| Parameter        | Standard | Beschreibung                                              |
|------------------|----------|-----------------------------------------------------------|
| `space`          | –        | Name oder ID des Space, ohne Angabe der persönliche Space |
| `path`           | –        | Pflicht. Pfad im Space, z. B. `Documents/plan.md`         |
| `key`            | –        | Pflicht. Schlüssel der Version aus `list_versions`        |
| `offset`         | `0`      | Erstes Zeichen, das zurückkommt                           |
| `max_characters` | `50000`  | Maximale Länge des Textes                                 |

### `restore_version`

Der aktuelle Inhalt wird dabei selbst zu einer Version.

| Parameter | Standard | Beschreibung                                              |
|-----------|----------|-----------------------------------------------------------|
| `space`   | –        | Name oder ID des Space, ohne Angabe der persönliche Space |
| `path`    | –        | Pflicht. Pfad im Space, z. B. `Documents/plan.md`         |
| `key`     | –        | Pflicht. Schlüssel der Version aus `list_versions`        |

## Freigaben und Links

### `list_share_roles`

Rollen für Freigaben und Mitglieder.

### `list_permissions`

Freigaben, Links und die möglichen Rollen. Mit leerem Pfad sind es die Mitglieder und Links des Space.

| Parameter | Standard | Beschreibung                                              |
|-----------|----------|-----------------------------------------------------------|
| `space`   | –        | Name oder ID des Space, ohne Angabe der persönliche Space |
| `path`    | leer     | Pfad im Space, leer für den Space selbst                  |

### `share_item`

Mit Benutzern oder Gruppen teilen.

| Parameter    | Standard   | Beschreibung                                                               |
|--------------|------------|----------------------------------------------------------------------------|
| `space`      | –          | Name oder ID des Space, ohne Angabe der persönliche Space                  |
| `path`       | –          | Pflicht. Pfad im Space, z. B. `Documents/plan.md`                          |
| `recipients` | –          | Pflicht. Logins, Namen, E-Mail-Adressen oder IDs von Benutzern und Gruppen |
| `role`       | `Can view` | Name oder ID der Rolle aus `list_permissions`                              |
| `expires`    | –          | Ende des Zugriffs, ISO 8601 mit Zeitzone                                   |

### `create_link`

Wer den Link hat, hat Zugriff. Nur der Typ `internal` verlangt Anmeldung und Berechtigung. OpenCloud verlangt standardmäßig ein Passwort.

| Parameter  | Standard | Beschreibung                                                                               |
|------------|----------|--------------------------------------------------------------------------------------------|
| `space`    | –        | Name oder ID des Space, ohne Angabe der persönliche Space                                  |
| `path`     | leer     | Pfad im Space, leer für den Space selbst                                                   |
| `type`     | `view`   | Art des Zugriffs: `view`, `edit`, `upload`, `createOnly`, `blocksDownload` oder `internal` |
| `password` | –        | Passwort des Links                                                                         |
| `name`     | –        | Name des Links                                                                             |
| `expires`  | –        | Ende des Zugriffs, ISO 8601 mit Zeitzone                                                   |

### `update_permission`

Freigabe oder Link ändern.

| Parameter       | Standard | Beschreibung                                                   |
|-----------------|----------|----------------------------------------------------------------|
| `space`         | –        | Name oder ID des Space, ohne Angabe der persönliche Space      |
| `path`          | leer     | Pfad im Space, leer für den Space selbst                       |
| `permission_id` | –        | Pflicht. ID der Freigabe oder des Links aus `list_permissions` |
| `role`          | –        | Neue Rolle einer Freigabe oder eines Mitglieds                 |
| `type`          | –        | Neue Art des Zugriffs eines Links                              |
| `name`          | –        | Neuer Name eines Links                                         |
| `expires`       | –        | Neues Ende des Zugriffs, `null` entfernt es                    |

### `set_link_password`

Passwort eines Links setzen.

| Parameter       | Standard | Beschreibung                                                   |
|-----------------|----------|----------------------------------------------------------------|
| `space`         | –        | Name oder ID des Space, ohne Angabe der persönliche Space      |
| `path`          | leer     | Pfad im Space, leer für den Space selbst                       |
| `permission_id` | –        | Pflicht. ID der Freigabe oder des Links aus `list_permissions` |
| `password`      | –        | Pflicht. Neues Passwort                                        |

### `remove_permission`

Freigabe beenden oder Link löschen.

| Parameter       | Standard | Beschreibung                                                   |
|-----------------|----------|----------------------------------------------------------------|
| `space`         | –        | Name oder ID des Space, ohne Angabe der persönliche Space      |
| `path`          | leer     | Pfad im Space, leer für den Space selbst                       |
| `permission_id` | –        | Pflicht. ID der Freigabe oder des Links aus `list_permissions` |

### `list_shared_with_me`

Was andere mit dir teilen.

### `list_shared_by_me`

Was du teilst.

### `accept_share`

Freigabe annehmen.

| Parameter | Standard | Beschreibung                                                 |
|-----------|----------|--------------------------------------------------------------|
| `share`   | –        | Pflicht. ID oder Name der Freigabe aus `list_shared_with_me` |

### `decline_share`

Lehnt eine Freigabe ab oder entfernt eine angenommene. Du kannst sie später wieder annehmen.

| Parameter | Standard | Beschreibung                                                 |
|-----------|----------|--------------------------------------------------------------|
| `share`   | –        | Pflicht. ID oder Name der Freigabe aus `list_shared_with_me` |

### `hide_share`

Freigabe aus- oder einblenden.

| Parameter | Standard | Beschreibung                                                 |
|-----------|----------|--------------------------------------------------------------|
| `share`   | –        | Pflicht. ID oder Name der Freigabe aus `list_shared_with_me` |
| `hidden`  | `true`   | `false` blendet sie wieder ein                               |

## Spaces

### `list_spaces`

Dein persönlicher Space, Projekt-Spaces und Freigaben mit Namen und IDs. Ein guter Anfang.

### `get_space`

Ein Space mit Speicherplatz und Beschreibung.

| Parameter | Standard | Beschreibung                                              |
|-----------|----------|-----------------------------------------------------------|
| `space`   | –        | Name oder ID des Space, ohne Angabe der persönliche Space |

### `create_space`

Projekt-Space anlegen.

| Parameter     | Standard | Beschreibung                  |
|---------------|----------|-------------------------------|
| `name`        | –        | Pflicht. Name des Space       |
| `description` | –        | Kurze Beschreibung            |
| `quota`       | –        | Limit in Byte, `0` ohne Limit |

### `update_space`

Name, Beschreibung, Limit oder Bild ändern.

| Parameter     | Standard | Beschreibung                                                             |
|---------------|----------|--------------------------------------------------------------------------|
| `space`       | –        | Pflicht. Name oder ID des Space                                          |
| `name`        | –        | Neuer Name                                                               |
| `description` | –        | Neue Beschreibung                                                        |
| `quota`       | –        | Limit in Byte, `0` ohne Limit                                            |
| `readme`      | –        | Pfad einer Markdown-Datei im Space, die als Beschreibungsseite erscheint |
| `image`       | –        | Pfad eines Bildes im Space, das als Titelbild erscheint                  |

### `disable_space`

Die Mitglieder verlieren den Zugriff, der Inhalt bleibt bis `delete_space`.

| Parameter | Standard | Beschreibung                    |
|-----------|----------|---------------------------------|
| `space`   | –        | Pflicht. Name oder ID des Space |

### `restore_space`

Deaktivierten Space wieder aktivieren.

| Parameter | Standard | Beschreibung                    |
|-----------|----------|---------------------------------|
| `space`   | –        | Pflicht. Name oder ID des Space |

### `delete_space`

Löscht einen deaktivierten Space mit allem Inhalt endgültig. Das lässt sich nicht rückgängig machen.

| Parameter | Standard | Beschreibung                    |
|-----------|----------|---------------------------------|
| `space`   | –        | Pflicht. Name oder ID des Space |

### `add_space_member`

Die Mitglieder siehst du mit `list_permissions` und leerem Pfad, ändern und entfernen kannst du sie mit `update_permission` und `remove_permission`.

| Parameter | Standard   | Beschreibung                                                               |
|-----------|------------|----------------------------------------------------------------------------|
| `space`   | –          | Pflicht. Name oder ID des Space                                            |
| `members` | –          | Pflicht. Logins, Namen, E-Mail-Adressen oder IDs von Benutzern und Gruppen |
| `role`    | `Can view` | Name oder ID der Rolle aus `list_permissions`                              |
| `expires` | –          | Ende des Zugriffs, ISO 8601 mit Zeitzone                                   |

## Personen

### `get_me`

Der angemeldete Benutzer.

### `find_users`

Benutzer suchen.

| Parameter | Standard | Beschreibung                                                         |
|-----------|----------|----------------------------------------------------------------------|
| `query`   | –        | Pflicht. Mindestens drei Zeichen von Name, Login oder E-Mail-Adresse |

### `find_groups`

Gruppen suchen.

| Parameter | Standard | Beschreibung                                |
|-----------|----------|---------------------------------------------|
| `query`   | –        | Pflicht. Mindestens drei Zeichen des Namens |

## Aktivitäten und Benachrichtigungen

### `list_activities`

Was mit Dateien passiert ist.

| Parameter | Standard | Beschreibung                                              |
|-----------|----------|-----------------------------------------------------------|
| `space`   | –        | Name oder ID des Space, ohne Angabe der persönliche Space |
| `path`    | leer     | Pfad im Space, leer für den Space selbst                  |
| `limit`   | `50`     | Maximale Zahl der Aktivitäten                             |

### `list_notifications`

Benachrichtigungen anzeigen.

### `dismiss_notifications`

Benachrichtigungen verwerfen.

| Parameter | Standard | Beschreibung                          |
|-----------|----------|---------------------------------------|
| `ids`     | –        | Pflicht. IDs aus `list_notifications` |

## Apps

Diese Tools brauchen eine an OpenCloud angebundene App wie Collabora Online.

### `list_apps`

Verbundene Apps wie Collabora.

### `open_in_app`

Link zum Öffnen in einer App.

| Parameter | Standard | Beschreibung                                                |
|-----------|----------|-------------------------------------------------------------|
| `space`   | –        | Name oder ID des Space, ohne Angabe der persönliche Space   |
| `path`    | –        | Pflicht. Pfad im Space, z. B. `Documents/plan.md`           |
| `app`     | –        | Name aus `list_apps`, ohne Angabe die Standard-App des Typs |

### `create_document`

Leeres Office-Dokument anlegen.

| Parameter | Standard | Beschreibung                                              |
|-----------|----------|-----------------------------------------------------------|
| `space`   | –        | Name oder ID des Space, ohne Angabe der persönliche Space |
| `path`    | –        | Pflicht. Pfad im Space, z. B. `Documents/plan.md`         |

## Administration

Nur mit `OPENCLOUD_MCP_ADMIN_TOOLS=true` und dem App-Token eines Admin-Benutzers. Verwaltet OpenCloud seine Benutzer nicht selbst (externes LDAP), lehnt es Änderungen ab.

### `list_all_spaces`

Alle Spaces mit Besitzer und Belegung, auch persönliche Spaces anderer. Deren Inhalt bleibt unsichtbar.

### `list_users`

Alle Benutzer.

### `get_user`

Benutzer mit Gruppen und Rolle.

| Parameter | Standard | Beschreibung                                               |
|-----------|----------|------------------------------------------------------------|
| `user`    | –        | Pflicht. Login, Name, E-Mail-Adresse oder ID des Benutzers |

### `create_user`

Neue Benutzer haben die Rolle User, `assign_role` ändert das.

| Parameter  | Standard | Beschreibung             |
|------------|----------|--------------------------|
| `login`    | –        | Pflicht. Login-Name      |
| `name`     | –        | Pflicht. Anzeigename     |
| `mail`     | –        | Pflicht. E-Mail-Adresse  |
| `password` | –        | Pflicht. Erstes Passwort |

### `update_user`

Benutzer ändern oder sperren.

| Parameter  | Standard | Beschreibung                                               |
|------------|----------|------------------------------------------------------------|
| `user`     | –        | Pflicht. Login, Name, E-Mail-Adresse oder ID des Benutzers |
| `name`     | –        | Neuer Anzeigename                                          |
| `mail`     | –        | Neue E-Mail-Adresse                                        |
| `language` | –        | Sprachkürzel wie `de` oder `en`                            |
| `password` | –        | Neues Passwort                                             |
| `enabled`  | –        | `false` sperrt das Konto                                   |

### `delete_user`

Löscht den Benutzer samt persönlichem Space. Das lässt sich nicht rückgängig machen.

| Parameter | Standard | Beschreibung                                               |
|-----------|----------|------------------------------------------------------------|
| `user`    | –        | Pflicht. Login, Name, E-Mail-Adresse oder ID des Benutzers |

### `list_user_roles`

Rollen für Benutzer.

### `assign_role`

Die neue Rolle ersetzt die alte.

| Parameter | Standard | Beschreibung                                               |
|-----------|----------|------------------------------------------------------------|
| `user`    | –        | Pflicht. Login, Name, E-Mail-Adresse oder ID des Benutzers |
| `role`    | –        | Pflicht. Name oder ID aus `list_user_roles`                |

### `list_groups`

Alle Gruppen.

### `create_group`

Gruppe anlegen.

| Parameter | Standard | Beschreibung             |
|-----------|----------|--------------------------|
| `name`    | –        | Pflicht. Name der Gruppe |

### `rename_group`

Gruppe umbenennen.

| Parameter | Standard | Beschreibung                     |
|-----------|----------|----------------------------------|
| `group`   | –        | Pflicht. Name oder ID der Gruppe |
| `name`    | –        | Pflicht. Neuer Name              |

### `delete_group`

Gruppe löschen.

| Parameter | Standard | Beschreibung                     |
|-----------|----------|----------------------------------|
| `group`   | –        | Pflicht. Name oder ID der Gruppe |

### `list_group_members`

Mitglieder einer Gruppe.

| Parameter | Standard | Beschreibung                     |
|-----------|----------|----------------------------------|
| `group`   | –        | Pflicht. Name oder ID der Gruppe |

### `add_group_member`

Benutzer zu einer Gruppe hinzufügen.

| Parameter | Standard | Beschreibung                                               |
|-----------|----------|------------------------------------------------------------|
| `group`   | –        | Pflicht. Name oder ID der Gruppe                           |
| `user`    | –        | Pflicht. Login, Name, E-Mail-Adresse oder ID des Benutzers |

### `remove_group_member`

Benutzer aus einer Gruppe entfernen.

| Parameter | Standard | Beschreibung                                               |
|-----------|----------|------------------------------------------------------------|
| `group`   | –        | Pflicht. Name oder ID der Gruppe                           |
| `user`    | –        | Pflicht. Login, Name, E-Mail-Adresse oder ID des Benutzers |
