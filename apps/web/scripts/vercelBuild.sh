#!/bin/sh
# Build auf Vercel (vercel.json, docs/deployment.md). Migriert wird nur beim Produktions-Deployment: Vorschauen teilen
# sonst die Produktionsdatenbank, und ein Zweig mit neuer Migration würde sie schon vor dem Merge verändern.
set -eu
if [ "${VERCEL_ENV:-}" = production ]; then
  # drizzle-kit bricht ohne Datenbank kommentarlos ab; so steht im Log, was fehlt.
  if [ -z "${DATABASE_URL_UNPOOLED:-}${DATABASE_URL:-}" ]; then
    echo "Keine Datenbank verbunden: im Projekt unter Storage eine Neon-Datenbank anlegen und verbinden," >&2
    echo "dann neu deployen (docs/deployment.md, Abschnitt Vercel)." >&2
    exit 1
  fi
  pnpm db:migrate
fi
pnpm build
