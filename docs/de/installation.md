---
title: Installation
description: opencloud-mcp als Docker-Container starten, per docker run oder Compose, mit Voraussetzungen, Ports, Endpunkten und einer Prüfung, ob der Server läuft.
order: 10
slug: installation
section: Einrichtung
---

## Image

Das Image liegt in der GitHub Container Registry, für `linux/amd64` und `linux/arm64`:

```text
ghcr.io/dasred/opencloud-mcp
```

Verfügbare Tags: `latest`, `<major>` (z. B. `1`), `<major>.<minor>` und die volle Version. Für dauerhafte Installationen nimmst du am besten den Major-Tag.

## Voraussetzungen

- OpenCloud ab Version 9.3, vom Container aus per HTTP oder HTTPS erreichbar. Bei HTTPS muss das Zertifikat gültig sein.
- Ein Benutzer und ein App-Token (siehe [Konfiguration](configuration.md#benutzer-und-app-token)).

## Schnellstart

```sh
docker run -d --name mcp-opencloud \
  -p 3000:3000 \
  -e OPENCLOUD_MCP_OPENCLOUD_URL=https://cloud.example.com \
  -e OPENCLOUD_MCP_OPENCLOUD_USERNAME=claude \
  -e OPENCLOUD_MCP_OPENCLOUD_APP_TOKEN="dein App-Token" \
  ghcr.io/dasred/opencloud-mcp:1
```

Prüfen, ob der Server läuft:

```sh
curl http://localhost:3000/healthz
```

Antwort: `{"status":"ok"}`. Der Health-Check prüft nur den MCP-Server selbst, nicht die Verbindung zu OpenCloud. Im Startlog siehst du, welche Tools aktiv sind.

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

Benutzername und Token gehören in eine `.env`-Datei neben der `compose.yaml`, nicht in die Datei selbst.

> [!TIP]
> Der Server speichert nichts auf der Platte, deshalb funktionieren `read_only: true` und `cap_drop: ALL` ohne Volumes.

## Ports und Endpunkte

| Pfad       | Methode | Beschreibung                                           |
|------------|---------|--------------------------------------------------------|
| `/mcp`     | `POST`  | MCP-Endpunkt (Pfad über `OPENCLOUD_MCP_PATH` änderbar) |
| `/healthz` | `GET`   | Health-Check, ohne Authentifizierung                   |

Der Container lauscht auf Port `3000`. Andere Methoden als `POST` auf `/mcp` liefern `405`, weil der Server zustandslos ist.

## Für Claude erreichbar machen

Custom Connectors in Claude verbinden sich von den Servern von Anthropic aus. Der MCP-Server braucht deshalb eine öffentliche HTTPS-Adresse, z. B. `https://opencloud.mcp.example.com/mcp` über einen Reverse Proxy wie den Nginx Proxy Manager. OpenCloud selbst muss nicht öffentlich sein, nur der MCP-Server muss es erreichen.

Wie du den Zugriff einschränkst, steht unter [Sicherheit](security.md).
