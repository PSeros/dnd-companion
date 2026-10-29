#!/bin/sh
# Build auf Vercel (vercel.json, docs/deployment.md). Migriert wird nur beim Produktions-Deployment: Vorschauen teilen
# sonst die Produktionsdatenbank, und ein Zweig mit neuer Migration würde sie schon vor dem Merge verändern.
set -eu
if [ "${VERCEL_ENV:-}" = production ]; then
  pnpm db:migrate
fi
pnpm build
