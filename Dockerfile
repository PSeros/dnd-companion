# syntax=docker/dockerfile:1

FROM docker.io/library/node:24-alpine AS base
RUN corepack enable
WORKDIR /repo

# Abhängigkeiten in eigener Schicht, damit Code-Änderungen den Install-Cache nicht invalidieren.
FROM base AS deps
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY apps/web/package.json apps/web/
COPY packages/domain/package.json packages/domain/
COPY packages/application/package.json packages/application/
COPY packages/content/package.json packages/content/
COPY packages/testing/package.json packages/testing/
RUN pnpm install --frozen-lockfile

FROM deps AS build
COPY . .
ENV NEXT_TELEMETRY_DISABLED=1
RUN pnpm --filter @dnd/web build

FROM docker.io/library/node:24-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    PORT=3000 \
    HOSTNAME=0.0.0.0
RUN addgroup -S companion && adduser -S companion -G companion
COPY --from=build --chown=companion:companion /repo/apps/web/.next/standalone ./
COPY --from=build --chown=companion:companion /repo/apps/web/.next/static ./apps/web/.next/static
COPY --from=build --chown=companion:companion /repo/apps/web/public ./apps/web/public
COPY --from=build --chown=companion:companion /repo/apps/web/drizzle ./apps/web/drizzle
USER companion
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=5s --start-period=20s \
  CMD wget -qO- http://127.0.0.1:3000/api/health >/dev/null || exit 1
CMD ["node", "apps/web/server.js"]
