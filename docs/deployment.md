# Betrieb

Die App läuft auf drei Wegen mit demselben Code (Begründung: [ADR 0002](adr/0002-betrieb.md)):

| Weg                                     | Für wen                                  | Datenbank                        |
| --------------------------------------- | ---------------------------------------- | -------------------------------- |
| [Vercel](#vercel-hobby)                 | Ohne eigenen Server, HTTPS inklusive     | Neon über den Vercel Marketplace |
| [Docker](#docker-compose)               | Eigener Server oder VM mit Docker/Podman | Postgres-Container aus compose   |
| [Proxmox-LXC](#proxmox-lxc-ohne-docker) | Schlanker Container ohne Docker          | Postgres 18 im selben Container  |

Auf allen Wegen gilt:

- **Erstes Konto:** Die erste Registrierung einer frischen Instanz ist frei, danach geht sie nur noch über
  Einladungslinks zu Abenteuern (`REGISTRATION=invite`). Direkt nach der Installation selbst registrieren!
- **Inhaltspakete** kommen mit `pnpm content:push <ordner>` in die Datenbank (siehe
  [content-packs.md](content-packs.md)).
- **Umgebungsvariablen:** `DATABASE_URL`, `BETTER_AUTH_SECRET` (mindestens 32 Zeichen, `openssl rand -base64 32`),
  `BETTER_AUTH_URL` (öffentliche Adresse; auf Vercel optional) und optional `REGISTRATION` (`invite` oder `open`).

## Vercel (Hobby)

Vercel Hobby ist kostenlos, aber nur für nicht-kommerzielle Nutzung erlaubt – für eine private Runde passt das.

### Einmalig einrichten

1. **Repository auf GitHub** (privat, unter deinem **persönlichen** Konto – Hobby-Projekte können keine Repositories
   einer GitHub-Organisation verbinden). Ohne GitHub geht es auch mit `vercel deploy --prod` vom Rechner; dann sorgt
   `.vercelignore` dafür, dass Arbeitsmaterial und `.env`-Dateien nicht hochgeladen werden.
2. **Projekt anlegen:** vercel.com → _Add New… → Project_ → Repository importieren.
   - **Root Directory:** `apps/web` (Framework: Next.js wird erkannt). Build-Befehl und Region stehen in
     `apps/web/vercel.json`, die Einstellungen dafür bleiben auf Standard.
   - **Environment Variables** (für _Production_ und _Preview_):
     - `ENABLE_EXPERIMENTAL_COREPACK` = `1` – damit Vercel die pnpm-Version aus `package.json` nimmt
     - `BETTER_AUTH_SECRET` = Ergebnis von `openssl rand -base64 32`
     - `BETTER_AUTH_URL` nur mit eigener Domain; ohne Angabe gilt die Produktionsadresse `https://<projekt>.vercel.app`
3. **Datenbank:** im Projekt _Storage → Create Database → Neon_, Region **Frankfurt (aws-eu-central-1)**, mit dem
   Projekt verbinden. Neon trägt `DATABASE_URL` (mit Connection-Pooler, für die App) und `DATABASE_URL_UNPOOLED`
   (direkt, für Migrationen) selbst ein – unter _Settings → Environment Variables_ kurz prüfen.
4. **Deployen:** _Deployments → Redeploy_ (oder ein Push auf `main`). Das Produktions-Deployment migriert die Datenbank im
   Build (`apps/web/scripts/vercelBuild.sh`); die Funktionen laufen in Frankfurt (`fra1`).
5. **Sofort selbst registrieren:** `https://<projekt>.vercel.app/register` – das erste Konto ist frei.
6. **Inhaltspakete hochladen** – mit der direkten Adresse aus dem Neon-Dashboard (_Connect_, ohne „-pooler“) oder aus
   `vercel env pull`:

   ```bash
   DATABASE_URL='postgresql://…' pnpm content:push ~/Projects/dnd-inhalte
   ```

7. **Freunde einladen:** Abenteuer anlegen → _Mitglieder_ → _Link erstellen_ → Link teilen. Wer ihn öffnet, kann sich
   darüber registrieren.

### Gut zu wissen

- **Updates:** Jeder Push auf `main` deployt neu. Andere Branches erzeugen Vorschau-Deployments; die migrieren **nicht**
  und teilen sich die Datenbank mit der Produktion – Vorschauen mit neuer Migration also nicht gegen echte Daten
  testen (oder Neon-Branches für Vorschauen einrichten).
- **Kontingent (Stand Oktober 2026):** Vercel Hobby: 1 Mio. Funktionsaufrufe, 4 h aktive CPU, 360 GB-Stunden
  Speicher, 100 GB Datenübertragung im Monat; Logs bleiben 1 Stunde. Neon Free: 1 GB Daten, 100 CU-Stunden im Monat,
  5 GB ausgehender Verkehr. Für eine Gruppe reicht das bequem.
- **Erster Aufruf nach einer Pause:** Neon pausiert nach 5 Minuten ohne Zugriff; die erste Anfrage danach dauert einen
  Moment länger.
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
