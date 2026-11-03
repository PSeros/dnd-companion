/** Der Testserver, auf dem sich jeder registrieren darf – für fast alle Akzeptanztests */
export const OPEN_SERVER = 'http://localhost:3100';

/** Ein zweiter Server auf derselben Datenbank, wie öffentliche Instanzen: Registrierung nur per Einladungslink */
export const INVITE_ONLY_SERVER = 'http://localhost:3101';

/** Eigene Datenbank neben der Entwicklungsdatenbank: Die Tests ersetzen die Inhaltspakete und legen viele Konten an. */
export function e2eDatabaseUrl(): string {
  const url = new URL(process.env.DATABASE_URL ?? 'postgres://companion:companion@localhost:5432/companion');
  url.pathname = '/companion_e2e';
  return url.href;
}
