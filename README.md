# Abenteuer-Companion

Eine selbst gehostete Companion-App für 5e-Pen-&-Paper-Runden. Sie umfasst:

- Charakterverwaltung mit Regel-Engine (2014 und 2024)
- Live-Kampf mit Initiative, Zuständen und Konzentration
- Durchsuchbares Kompendium mit Hover-Tooltips
- Gemeinsames Wiki, Session-Log und Notizen mit Sichtbarkeiten

„Abenteuer-Companion“ ist ein Arbeitstitel; er wird in `apps/web/messages/de.json` geändert.

## Schnellstart (Entwicklung)

Voraussetzungen: Node 24, corepack, Docker oder Podman.

```bash
corepack enable                 # einmalig; alternativ jeden Befehl mit "corepack pnpm" aufrufen
pnpm install
cp .env.example apps/web/.env.local   # BETTER_AUTH_SECRET setzen: openssl rand -base64 32
pnpm db:up                      # Postgres starten (Podman: CONTAINER_ENGINE=podman pnpm db:up)
pnpm dev                        # http://localhost:3000
```

Für `podman compose` muss der Podman-Socket laufen: `systemctl --user enable --now podman.socket`.

## Qualität

```bash
pnpm check                      # Format, Lint, Architekturregeln, Typen, Unit-Tests
pnpm e2e                        # Akzeptanztests (einmalig: pnpm exec playwright install chromium)
```

Die Regeln dahinter stehen in [docs/guidelines.md](docs/guidelines.md), die Begriffe in
[docs/glossary.md](docs/glossary.md) und der Plan in [docs/roadmap.md](docs/roadmap.md).

## Betrieb (Proxmox)

```bash
cp .env.example .env            # Passwörter + BETTER_AUTH_SECRET/-URL anpassen!
docker compose up -d --build    # oder: podman compose up -d --build
```

- **LXC:** Der Container braucht `nesting=1` (Optionen → Features), damit Docker darin läuft. Alternativ eine
  kleine VM verwenden.
- **Reverse-Proxy** (Caddy oder nginx) für HTTPS: Für den Live-Stream (`/api/campaigns/*/stream`) muss Response
  Buffering deaktiviert sein.
- **Migrationen** laufen beim Start der App automatisch.
- **Backups:** `docker compose exec db pg_dump -U companion companion > backup.sql`

## Lizenz der Regelinhalte

Die Regelinhalte stammen aus dem SRD 5.1 bzw. 5.2.1 von Wizards of the Coast (CC-BY-4.0). Die Pflichthinweise
stehen in der App unter `/legal/attribution`. Die App ist „5E-kompatibel“ und steht in keiner Verbindung zu
Wizards of the Coast.
