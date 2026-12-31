---
title: Überblick
description: opencloud-mcp macht deine OpenCloud als Remote-MCP-Server für Claude nutzbar. Was er mit Dateien, Freigaben und Spaces kann, wie er arbeitet, sein Status.
order: 0
section: Einstieg
---

## Was ist opencloud-mcp?

opencloud-mcp ist ein [MCP](https://modelcontextprotocol.io)-Server für [OpenCloud](https://opencloud.eu), die Open-Source-Plattform für Dateien und Zusammenarbeit. Er läuft als Docker-Container und spricht Streamable HTTP, du kannst ihn also als Custom Connector in Claude einbinden.

Claude kann dann in deinen Dateien stöbern, sie durchsuchen und lesen. Wenn du es erlaubst, schreibt, verschiebt, teilt und löscht er auch.

## Wofür?

- **Finden**: „Wo liegt der Mietvertrag von 2024?“ – Claude sucht nach Name, Tag, Typ und Datum.
- **Lesen**: „Was steht in der letzten Rechnung vom Elektriker?“ – auch aus PDF, Word und Excel.
- **Aufräumen**: „Sortier die Scans im Eingang nach Jahr und Absender.“
- **Teilen**: „Gib den Ordner Turnier bis Sonntag per Link mit Passwort frei.“
- **Rückgängig machen**: „Hol die Version der Liste von Montag zurück.“
- **Verwalten**: Spaces anlegen, Mitglieder hinzufügen und, wenn du es einschaltest, Benutzer und Gruppen pflegen.

## Tools

Es gibt 70 Tools: 55 für alles, was ein Benutzer in OpenCloud tun kann, und 15 für die Administration. Standardmäßig sind nur die 24 lesenden Benutzer-Tools aktiv. Die vollständige Liste steht unter [Tools](tools.md).

## So funktioniert es

- **Ein Benutzer**: Der Server meldet sich mit einem App-Token als ein OpenCloud-Benutzer an. Er sieht und darf genau das, was dieser Benutzer sieht und darf.
- **Offizielle APIs**: LibreGraph für Spaces, Freigaben, Suche und Tags, WebDAV für Inhalte, Papierkorb und Versionen.
- **Text statt Binärdaten**: PDF- und Office-Dateien wandelt der Server selbst in Text um, dafür ist kein weiterer Dienst nötig.
- **Zustandslos**: Jeder `POST` auf `/mcp` bekommt eine eigene MCP-Instanz. Es gibt keinen Index, keinen Cache und keine Kopie deiner Dateien.

## Status

Gebaut und getestet gegen OpenCloud 9.3. Ältere Versionen haben die benutzte Suche nicht. Das Image wird bei jedem Release automatisch nach `ghcr.io/dasred/opencloud-mcp` gebaut.

Nicht dabei sind das Anlegen von App-Tokens, Dateisperren, die Schul-Funktionen von OpenCloud und Verbindungen zu anderen Cloud-Servern (OCM).

Es gibt auch einen [offiziellen MCP-Server](https://github.com/opencloud-eu/opencloud-mcp) von OpenCloud. Sein Umfang war das Vorbild, der Code hier ist eigenständig. opencloud-mcp ist kein Projekt von OpenCloud.

## Weiter

1. [Installation](installation.md)
2. [Konfiguration](configuration.md)
3. [In Claude einbinden](claude.md)
4. [Andere MCP-Clients](clients.md)
