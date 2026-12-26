# Betrieb

Die App läuft auf drei Wegen mit demselben Code (Begründung: [ADR 0002](adr/0002-betrieb.md)):

| Weg                                     | Für wen                                  | Datenbank                        |
| --------------------------------------- | ---------------------------------------- | -------------------------------- |
| [Vercel](#vercel-hobby)                 | Ohne eigenen Server, HTTPS inklusive     | Neon über den Vercel Marketplace |
| [Docker](#docker-compose)               | Eigener Server oder VM mit Docker/Podman | Postgres-Container aus compose   |
| [Proxmox-LXC](#proxmox-lxc-ohne-docker) | Schlanker Container ohne Docker          | Postgres 18 im selben Container  |

Auf allen Wegen gilt:

- **Erstes Konto:** Die erste Registrierung einer frischen Instanz ist frei, danach geht sie nur noch über
  Registrierungslinks aus der Verwaltung oder Einladungslinks zu Abenteuern (`REGISTRATION=invite`). Das älteste Konto
  ist Admin. Direkt nach der Installation selbst registrieren!
- **Inhaltspakete** kommen mit `pnpm content:push <ordner>` in die Datenbank (siehe
  [content-packs.md](content-packs.md)).
- **Umgebungsvariablen:** `DATABASE_URL`, `BETTER_AUTH_SECRET` (mindestens 32 Zeichen, `openssl rand -base64 32`),
  `BETTER_AUTH_URL` (öffentliche Adresse; auf Vercel optional) und optional `REGISTRATION` (`invite` oder `open`).
- **Als App installieren:** Das geht nur über HTTPS und braucht weiter eine Verbindung, offline läuft die App nicht.
  - Android (Chrome): Seite öffnen → Menü ⋮ → _Zum Startbildschirm hinzufügen_ → _Installieren_.
  - iPhone (Safari): Seite öffnen → Teilen → _Zum Home-Bildschirm_ → _Hinzufügen_; danach einmal neu anmelden.
  - Desktop (Chrome, Edge): Installieren-Symbol rechts in der Adressleiste.

## Vercel (Hobby)

Vercel Hobby ist kostenlos, aber nur für nicht-kommerzielle Nutzung erlaubt – für eine private Runde passt das.

### Einmalig einrichten

So hat es beim ersten Mal funktioniert (Oktober 2026). Bezeichnungen in der Oberfläche können sich ändern.

**1. Repository auf GitHub** – privat und unter deinem **persönlichen** Konto (Hobby-Projekte können keine Repositories
einer GitHub-Organisation verbinden):

```bash
gh repo create dnd-companion --private --source . --push
```

**2. Projekt anlegen:** vercel.com → _Add New… → Project_ → das Repository auswählen → _Import_. Auf der Seite
_Configure Project_:

- **Root Directory:** auf _Edit_ klicken und `apps/web` wählen. Das ist die wichtigste Einstellung.
- **Framework Preset:** Next.js (wird danach erkannt). Build-, Output- und Install-Einstellungen nicht anfassen;
  Build-Befehl und Region stehen in `apps/web/vercel.json`.
- **Environment Variables** – jede einzeln eintragen und als Environment jeweils **„Production and Preview“** wählen.
  Eine `.env`-Datei hochzuladen ist nicht nötig.

  | Name                           | Wert                                                                                       |
  | ------------------------------ | ------------------------------------------------------------------------------------------ |
  | `ENABLE_EXPERIMENTAL_COREPACK` | `1` – damit Vercel die pnpm-Version aus `package.json` nimmt                               |
  | `BETTER_AUTH_SECRET`           | Ausgabe von `openssl rand -base64 32` im eigenen Terminal, komplett kopiert; nie committen |

  `BETTER_AUTH_URL` und `REGISTRATION` **nicht** anlegen: Ohne Angabe gilt `https://<projekt>.vercel.app` und
  „nur per Einladung“. (`BETTER_AUTH_URL` braucht es nur mit eigener Domain, dann nur für _Production_.)

**3. Auf _Deploy_ klicken.** Der erste Build schlägt erwartungsgemäß fehl: „Keine Datenbank verbunden“. Die Datenbank
lässt sich erst verbinden, wenn das Projekt existiert.

> Vercel blendet eventuell einen Hinweis „for AI agents“ ein, das Repository als Projekt mit mehreren _Services_
> (Container aus dem `Dockerfile` plus Next.js) einzurichten. **Ignorieren** – das `Dockerfile` ist nur für den Betrieb
> auf eigener Hardware; auf Vercel läuft allein `apps/web`.

**4. Datenbank anlegen:** im Projekt Reiter _Storage_ → _Create Database_ → **Neon** → Region **Frankfurt
(eu-central-1)**, Plan **Free** → anlegen → mit dem Projekt verbinden, dabei **Production** und **Preview** anhaken
(Development nicht nötig). Unter _Settings → Environment Variables_ stehen danach u. a. `DATABASE_URL` (für die App)
und `DATABASE_URL_UNPOOLED` (direkte Adresse, für Migrationen und `content:push`). Mit beiden ist nichts zu tun – nur
prüfen, dass sie da sind.

**5. Neu deployen:** Reiter _Deployments_ → beim fehlgeschlagenen Eintrag _⋯_ → _Redeploy_. Im Log steht diesmal
`migrations applied successfully`. Gebaut wird in Washington, die Funktionen laufen aber in Frankfurt (`fra1`).

**6. Sofort selbst registrieren:** _Visit_ → `/register` – das erste Konto ist frei und wird Admin, danach
geht es nur per Einladungs- oder Registrierungslink.

**7. Inhaltspakete hochladen:** Die direkte Adresse der Datenbank steht in _Settings → Environment Variables_ unter
`DATABASE_URL_UNPOOLED` (Auge-Symbol zum Anzeigen) oder im Neon-Dashboard unter _Connect_ (ohne „-pooler“ im
Hostnamen). Auf deinem Rechner im App-Repository, die Adresse in **einfachen Anführungszeichen** (sie enthält `&`):

```bash
DATABASE_URL='postgresql://…' pnpm content:push ~/Projects/dnd-inhalte
```

Nach spätestens 30 Sekunden erscheinen die Pakete in der App. Für Änderungen am Paket denselben Befehl erneut ausführen.

**8. Freunde einladen:** Abenteuer anlegen → _Mitglieder_ → _Link erstellen_ → Link teilen. Wer ihn öffnet, kann sich
darüber registrieren. Ohne Abenteuer: Benutzermenü → _Verwaltung_ → _Link erstellen_.

**Passwort vergessen:** Benutzermenü → _Verwaltung_ → _Konten_ → beim Konto _Passwort-Link_ → _Kopieren_ und
verschicken. Der Link gilt einmal und 24 Stunden; ein neuer ersetzt den alten. Wer ihn nutzt, wählt ein neues Passwort,
wird überall abgemeldet (auf anderen Geräten nach spätestens fünf Minuten) und hier gleich wieder angemeldet.

Ohne GitHub geht es auch mit `vercel deploy --prod` vom Rechner; `.vercelignore` hält Arbeitsmaterial und
`.env`-Dateien zurück.

### Gut zu wissen

- **Updates:** Jeder Push auf `main` deployt neu. Andere Branches erzeugen Vorschau-Deployments; die migrieren **nicht**
  und teilen sich die Datenbank mit der Produktion – Vorschauen mit neuer Migration also nicht gegen echte Daten
  testen (oder Neon-Branches für Vorschauen einrichten).
- **Kontingent (Stand Oktober 2026):** Vercel Hobby: 1 Mio. Funktionsaufrufe, 4 h aktive CPU, 360 GB-Stunden
  Speicher, 100 GB Datenübertragung im Monat; Logs bleiben 1 Stunde. Neon Free: 1 GB Daten, 100 CU-Stunden im Monat,
  5 GB ausgehender Verkehr. Für eine Gruppe reicht das bequem.
- **Erster Aufruf nach einer Pause:** Neon pausiert nach 5 Minuten ohne Zugriff; die erste Anfrage danach dauert einen
  Moment länger. Ein offener Tab hält Neon nur wach, solange ein Kampf läuft oder jemand innerhalb der letzten
  10 Minuten etwas eingegeben hat.
- **Backups:** Neon Free stellt nur die letzten 6 Stunden wieder her. Regelmäßig selbst sichern, z. B.
  `podman run --rm docker.io/library/postgres:18-alpine pg_dump 'postgresql://…' > backup.sql`.
- **Grenzen der Plattform:** höchstens 4,5 MB pro Anfrage (Bilder verkleinert der Browser vorher) und 300 s pro
  Funktion. Neue Funktionen müssen das einhalten (ADR 0002).

## Docker (compose)

```bash
cp .env.example .env            # Passwörter, BETTER_AUTH_SECRET und BETTER_AUTH_URL anpassen!
docker compose up -d --build    # oder: podman compose up -d --build
```

- **Migrationen** laufen beim Start der App.
- **Inhaltspakete:** Die Datenbank lauscht auf `127.0.0.1:5432` des Servers. Von deinem Rechner per SSH-Tunnel:

  ```bash
  ssh -L 5433:127.0.0.1:5432 server
  DATABASE_URL='postgres://companion:<passwort>@localhost:5433/companion' pnpm content:push ~/Projects/dnd-inhalte
  ```

- **Reverse-Proxy** (Caddy oder nginx) für HTTPS: Für den Live-Stream (ab Phase 4) muss Response Buffering aus sein.
- **Backups:** `docker compose exec db pg_dump -U companion companion > backup.sql`
- **LXC mit Docker** geht auch: Der Container braucht dann `nesting=1` (Optionen → Features). Ohne Docker siehe unten.

## Proxmox-LXC (ohne Docker)

`deploy/lxc/install.sh` richtet einen frischen **Debian-13**-Container ein: Node 24 von nodejs.org (mit
Prüfsummenkontrolle), PostgreSQL 18 aus dem PGDG-Repository und den systemd-Dienst `companion`.

1. **Container anlegen:** Debian-13-Vorlage, unprivilegiert, 2 Kerne, **4 GB RAM** (der Build braucht so viel; danach
   reichen 1–2 GB), 10 GB Platte, feste IP.
2. **Code in den Container:** `git clone` (privates Repo: mit Deploy-Key oder Token) oder vom Rechner kopieren, z. B.
   `rsync -a --exclude node_modules --exclude .next --exclude Additional_material_ToBeDeletetLater ./ root@<ip>:/root/companion/`.
3. **Installieren** (als root im Checkout), mit der Adresse, unter der die App erreichbar sein wird:

   ```bash
   ./deploy/lxc/install.sh http://192.168.1.20:3000
   ```

   Das Skript legt Datenbank, Benutzer und Schlüssel an und schreibt sie nach `/etc/companion/companion.env`. Danach
   sofort unter dieser Adresse registrieren (erstes Konto).

4. **Updates:** `git pull && ./deploy/lxc/install.sh` – baut neu, ersetzt `/opt/companion/app` (die vorige Fassung
   bleibt als `app.old`) und startet den Dienst; Migrationen laufen beim Start.

- **Logs:** `journalctl -u companion -f`
- **Inhaltspakete:** wie bei Docker per SSH-Tunnel; das Passwort steht in `DATABASE_URL` in
  `/etc/companion/companion.env`.
- **HTTPS:** mit einem Reverse-Proxy davor (z. B. Caddy in einem eigenen Container); `BETTER_AUTH_URL` in der
  Env-Datei dann auf die HTTPS-Adresse setzen und `systemctl restart companion`.
- **Backups:** `runuser -u postgres -- pg_dump companion > backup.sql`
