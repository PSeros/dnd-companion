# ADR 0002 – Betrieb auf Vercel, Docker und LXC

- **Status:** angenommen
- **Datum:** 2026-10-29
- **Ergänzt:** ADR 0001 (Zeilen „Realtime“ und „Deployment“)

## Kontext

Die Gruppe will die App ohne eigenen Server und Reverse-Proxy nutzen: auf **Vercel (Hobby)**. Selbst gehostet soll sie
weiter laufen, mit **Docker** (compose) und **nativ in einem Proxmox-LXC** ohne Docker. Vercel bringt Bedingungen mit,
die ADR 0001 noch nicht kannte (Stand Oktober 2026):

- Funktionen sind kurzlebig und laufen in mehreren Instanzen nebeneinander, ohne gemeinsamen Speicher.
- Eine Funktion läuft höchstens 300 s (Hobby), eine Anfrage oder Antwort ist höchstens 4,5 MB groß.
- Es gibt kein beschreibbares, bleibendes Dateisystem; Dateien aus dem Deployment sind nur lesbar.
- Postgres läuft nicht bei Vercel selbst, sondern über den Marketplace (Neon, Free: 1 GB, 100 CU-Stunden im Monat,
  pausiert nach 5 Minuten ohne Zugriff).
- Die Adresse ist öffentlich (`*.vercel.app`), und Hobby ist nur für nicht-kommerzielle Nutzung erlaubt.

## Entscheidung

| Thema            | Wahl                                                                                                          | Begründung                                                                                                                                                                                                 |
| ---------------- | ------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Zustand          | Alles Bleibende liegt in Postgres, auch Bilder (`bytea`) und Inhaltspakete                                    | Ein Ort für Backups; derselbe Code auf allen drei Wegen                                                                                                                                                    |
| Datenbanktreiber | `pg` (node-postgres) mit `attachDatabasePool` aus `@vercel/functions`                                         | Von Vercel für Fluid Compute unterstützt; gibt freie Verbindungen vor dem Einfrieren zurück, sonst wirkungslos. Docker/LXC hält zwei Verbindungen offen; gelesen wird ohne Transaktion (`UnitOfWork.read`) |
| Migrationen      | Vercel: im Build des Produktions-Deployments (`scripts/vercelBuild.sh`); sonst beim Start                     | Im Funktionspaket fehlt `drizzle/`, und parallele Kaltstarts würden gleichzeitig migrieren                                                                                                                 |
| Inhaltspakete    | `pnpm content:push <ordner>` lädt geprüfte Pakete in die Tabelle `content_packs`                              | Kein Ordner zur Laufzeit nötig; neue Pakete gelten nach höchstens 30 s ohne Redeploy                                                                                                                       |
| Registrierung    | Standard `REGISTRATION=invite`: erstes Konto frei (Admin), danach nur mit Einladungs- oder Registrierungslink | Öffentliche Adresse und Buchinhalte aus Paketen; `/api/auth/sign-up/email` ist gesperrt                                                                                                                    |
| Uploads          | Der Browser verkleinert Bilder vor dem Hochladen; Server-Grenze 4 MB                                          | Unter der Anfragegrenze von Vercel; spart auf dem Handy Datenvolumen                                                                                                                                       |
| Realtime         | Ereignistabelle in Postgres; ein SSE-Endpunkt liest neue Ereignisse, der Browser verbindet neu                | Ersetzt „zuerst in-memory, später LISTEN/NOTIFY“: In-Memory-Busse erreichen andere Instanzen nicht, LISTEN braucht eine Verbindung ohne Pooler                                                             |
| Region           | Vercel `fra1`, Neon Frankfurt (`aws-eu-central-1`)                                                            | Kurze Wege zwischen Funktion und Datenbank; die Gruppe sitzt in Deutschland                                                                                                                                |
| Wege             | Vercel (Git oder `vercel deploy`), Docker compose, nativ im LXC per `deploy/lxc/install.sh`                   | Siehe docs/deployment.md                                                                                                                                                                                   |

## Konsequenzen

- Neue Funktionen müssen auf allen drei Wegen laufen. Kein Schreiben ins Dateisystem zur Laufzeit, keine Zustände im
  Speicher einer Instanz, keine Anfrage über 4,5 MB und keine Arbeit über 300 s; Größeres (etwa Karten)
  wird in Teilen hochgeladen oder landet in einem Objektspeicher hinter einem Port.
- Der Live-Kampf (Phase 4) wird pollend: Jede SSE-Verbindung fragt die Ereignistabelle in kurzen Abständen ab und endet
  vor 300 s; `EventSource` verbindet mit `Last-Event-ID` neu. Während einer Sitzung pausiert Neon deshalb nicht.
  Ohne laufenden Kampf trennt der Browser nach 10 Minuten ohne Eingabe und verbindet erst bei der nächsten Eingabe
  neu, damit ein vergessener Tab Funktion und Datenbank nicht wach hält.
- Jedes Ereignis nennt seine Themen (`LiveTopic`): Eine Seite lädt nur neu, wenn sie eines davon zeigt
  (`<LiveTopics interests=… />`), die Kampfleiste lädt für sich über `/api/live/bar`. Neue Seiten mit Live-Daten melden
  ihre Themen an, und ihre Lader rufen vorher `loadLiveCursor()` auf. Ereignisse ohne Themen betreffen alle Seiten.
- `next build` braucht keine Laufzeitvariablen: Sitzungen werden erst nach `connection()` gelesen.
- Die Anmeldung steht fünf Minuten signiert im Cookie (Better-Auth `cookieCache`), damit nicht jede Anfrage die
  Datenbank fragt. Abmelden und neues Passwort wirken auf anderen Geräten deshalb erst nach höchstens fünf Minuten.
- Vorschau-Deployments migrieren nicht. Teilen sie die Produktionsdatenbank, darf eine Vorschau keine neue Migration
  voraussetzen (oder man nutzt Neon-Branches für Vorschauen).
- Wer zuerst die Registrierung einer frischen Instanz öffnet, bekommt das erste Konto – direkt nach dem ersten
  Deployment selbst registrieren.
