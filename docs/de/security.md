---
title: Sicherheit
description: Was opencloud-mcp mit deinen Dateien darf, wie Nur-Lese-Modus und Schreibmodus wirken und wie du App-Token, Admin-Tools und den Endpunkt absicherst.
order: 50
slug: sicherheit
section: Referenz
---

## Standard: nur lesen

Ohne weitere Einstellungen bietet der Server nur die 24 lesenden Tools an. Claude kann Dateien finden und lesen, aber nichts ändern, löschen oder teilen.

> [!IMPORTANT]
> Ein App-Token kennt keine eingeschränkten Rechte, er darf alles, was der Benutzer darf. Die Grenze „nur lesen“ setzt allein opencloud-mcp durch. Eine harte Grenze bekommst du mit einem eigenen Benutzer, der die Ordner nur zum Ansehen freigegeben bekommt.

## Schreibmodus

Mit `OPENCLOUD_MCP_READ_ONLY=false` kann Claude Dateien schreiben, verschieben, teilen und löschen. Vieles davon lässt sich zurückholen:

| Aktion                                          | Zurück mit                                 |
|-------------------------------------------------|--------------------------------------------|
| Datei überschreiben oder bearbeiten             | `restore_version`                          |
| Löschen mit `delete_item`                       | `restore_from_trash`                       |
| Space deaktivieren                              | `restore_space`                            |
| `delete_from_trash`, `empty_trash`              | nicht möglich                              |
| `delete_space`, `delete_user`                   | nicht möglich                              |
| Freigabe oder Link, den schon jemand benutzt hat | beenden ja, gelesene Daten bleiben gelesen |

> [!CAUTION]
> Dateien können Text enthalten, der Claude zu etwas verleiten soll. Lass Claude deshalb vor dem Teilen und vor endgültigem Löschen nachfragen oder nimm diese Tools mit `OPENCLOUD_MCP_TOOLS_DENY` weg.

Die Tools tragen MCP-Hinweise: `readOnlyHint` für lesende Tools und `destructiveHint` für Tools, die Daten überschreiben oder löschen oder Zugriff wegnehmen.

## Admin-Tools

`OPENCLOUD_MCP_ADMIN_TOOLS=true` bringt 15 Tools für Benutzer, Gruppen und alle Spaces. Sie brauchen den App-Token eines Admins, und der darf dann überall alles. Schalte sie nur ein, wenn du sie wirklich nutzt, am besten in einer zweiten Instanz mit eigenem Admin-Benutzer.

## Zugangsdaten

- Der App-Token bleibt im Container. Er geht nur an `OPENCLOUD_MCP_OPENCLOUD_URL`, nie an Claude. Weiterleitungen auf andere Adressen folgt der Server nicht.
- Ein App-Token ist unabhängig vom Passwort. Löschst du ihn, bleibt das Konto unberührt.
- Passwörter für Links und neue Benutzer, die du Claude nennst, stehen in der Unterhaltung.
- Was Claude liest, geht an Anthropic. Dateien, die das nicht sollen, gibst du dem Benutzer des Servers nicht frei.

## Endpunkt absichern

Wer `/mcp` erreicht, kann alle aktiven Tools aufrufen. Lass den Endpunkt nie offen im Internet.

| Möglichkeit                               | Passt für                     | So geht's                                                                               |
|-------------------------------------------|-------------------------------|-----------------------------------------------------------------------------------------|
| Basic Auth oder Access List am Proxy      | Claude (Web, Desktop, Mobile) | Z. B. nur die [IPs von Anthropic](https://docs.claude.com/en/api/ip-addresses) zulassen. |
| Bearer-Token (`OPENCLOUD_MCP_AUTH_TOKEN`) | Claude Code, eigene Clients   | Langer Zufallswert, z. B. `openssl rand -hex 32`.                                        |
| Nur intern                                | Clients im selben Netz        | Keinen Port veröffentlichen, nur im Docker-Netz erreichbar.                              |

Der Token-Vergleich läuft in konstanter Zeit. `/healthz` ist absichtlich ohne Anmeldung erreichbar und liefert nur `{"status":"ok"}`.

## Container

- Der Server ist zustandslos und schreibt nichts auf die Platte. Du kannst ihn mit `read_only: true`, `cap_drop: ALL` und `no-new-privileges` betreiben. Er läuft als Benutzer `node`.
- Anfragen an `/mcp` sind auf das 1,4-Fache von `OPENCLOUD_MCP_MAX_FILE_SIZE` begrenzt, mindestens 4 MB.
- Geheimnisse gehören in eine `.env`-Datei oder einen Secret Store, nicht in eine `compose.yaml` im Git.
