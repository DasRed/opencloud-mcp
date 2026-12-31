---
title: In Claude einbinden
description: opencloud-mcp als Custom Connector in Claude (Web, Desktop, Mobile) oder als Remote-MCP-Server in Claude Code einbinden, Verbindung testen und Fehler finden.
order: 30
slug: claude
section: Einrichtung
---

## Voraussetzungen

- opencloud-mcp läuft und ist per HTTPS aus dem Internet erreichbar, z. B. unter `https://opencloud.mcp.example.com/mcp`.
- Der Zugriff ist eingeschränkt (siehe [Sicherheit](security.md)).

> [!IMPORTANT]
> Custom Connectors in Claude verbinden sich von den Servern von Anthropic aus, nicht von deinem Rechner. Eine URL, die nur in deinem Heimnetz funktioniert, reicht nicht.

## Claude (Web, Desktop, Mobile)

1. **Einstellungen** → **Connectors** → **Custom Connector hinzufügen**.
2. Name: z. B. `OpenCloud`.
3. URL: `https://opencloud.mcp.example.com/mcp`
4. Speichern.

Connectors in Claude können keine eigenen Header schicken, also auch keinen Bearer-Token. Schränk den Endpunkt stattdessen am Reverse Proxy ein, z. B. mit Basic Auth oder einer Access List mit den [ausgehenden IP-Adressen von Anthropic](https://docs.claude.com/en/api/ip-addresses).

Mit aktivem Schreibmodus kannst du in den Connector-Einstellungen von Claude je Tool festlegen, ob Claude vorher fragen muss. Sinnvoll für `empty_trash`, `delete_from_trash`, `delete_space`, `create_link`, `share_item` und `delete_user`.

## Claude Code

In Claude Code kannst du den Bearer-Token direkt mitgeben:

```sh
claude mcp add --transport http opencloud https://opencloud.mcp.example.com/mcp \
  --header "Authorization: Bearer dein-mcp-auth-token"
```

Dafür muss auf dem Server `OPENCLOUD_MCP_AUTH_TOKEN` gesetzt sein.

Für andere MCP-Clients mit JSON-Konfiguration siehe [Andere MCP-Clients](clients.md).

## Testen

Frag Claude zum Beispiel:

- „Welche Spaces habe ich in OpenCloud und wie voll sind sie?“
- „Such in OpenCloud alle PDFs aus diesem Jahr mit Rechnung im Namen.“
- „Fass mir die Datei Notizen/plan.md zusammen.“

Claude sollte dafür `list_spaces`, `get_space`, `search` oder `read_file` aufrufen.

## Fehlersuche

| Symptom                                     | Ursache                                                                                       |
|---------------------------------------------|-----------------------------------------------------------------------------------------------|
| Connector verbindet nicht                   | Server nicht öffentlich erreichbar oder der Proxy sperrt die IPs von Anthropic.               |
| `401 Unauthorized` vom MCP-Server           | `OPENCLOUD_MCP_AUTH_TOKEN` ist gesetzt, der Client schickt keinen oder einen falschen Token.  |
| `405 Method not allowed`                    | Normal bei `GET`. Der Server ist zustandslos und nimmt nur `POST` an.                         |
| `413` beim Hochladen                        | Datei größer als `OPENCLOUD_MCP_MAX_FILE_SIZE` oder der Reverse Proxy begrenzt die Anfrage.   |
| Tools fehlen                                | Lesemodus, Gruppen oder die Allow-/Deny-Listen filtern sie heraus.                            |
| Tool meldet `refused the sign-in`           | App-Token abgelaufen oder falscher Benutzername.                                              |
| Tool meldet `OpenCloud is not reachable`    | `OPENCLOUD_MCP_OPENCLOUD_URL` stimmt nicht, DNS fehlt oder das Zertifikat ist ungültig.       |
| `search` findet nichts im Text der Dateien  | OpenCloud indiziert ohne Apache Tika nur Namen und Metadaten.                                 |
| `search` meldet `HTTP 404`                  | OpenCloud ist älter als Version 9.3.                                                          |

Nach einer Änderung der Tools trennst du den Connector in Claude einmal und verbindest ihn neu, damit er die neue Tool-Liste lädt.
