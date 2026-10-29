#!/usr/bin/env bash
# Installiert oder aktualisiert die App nativ in einem Debian-13-LXC (Proxmox), ohne Docker: Node 24, PostgreSQL 18 und
# ein systemd-Dienst (docs/deployment.md). Als root aus einem Checkout des Repositorys aufrufen:
#
#   ./deploy/lxc/install.sh http://192.168.1.20:3000   # erste Installation mit der Adresse, unter der die App läuft
#   git pull && ./deploy/lxc/install.sh                # Update – Einstellungen und Daten bleiben
set -euo pipefail

SOURCE_DIR=$(cd "$(dirname "$0")/../.." && pwd)
APP_DIR=/opt/companion
NODE_DIR=/opt/node
ENV_FILE=/etc/companion/companion.env
SERVICE=companion
NODE_DIST=https://nodejs.org/dist/latest-v24.x

main() {
  require_root
  install_packages
  install_node
  ensure_user
  ensure_configuration "${1:-}"
  build_app
  install_app
  start_service
}

require_root() {
  if [ "$(id -u)" -ne 0 ]; then
    echo "Bitte als root ausführen." >&2
    exit 1
  fi
}

# PostgreSQL 18 aus dem PGDG-Repository – dieselbe Version wie im Docker-Image und in der CI
install_packages() {
  apt-get update
  apt-get install -y --no-install-recommends ca-certificates curl xz-utils git openssl postgresql-common
  if ! dpkg -s postgresql-18 >/dev/null 2>&1; then
    /usr/share/postgresql-common/pgdg/apt.postgresql.org.sh -y
    apt-get install -y --no-install-recommends postgresql-18
  fi
  systemctl enable --now postgresql
}

# Neueste Node-24-Version von nodejs.org, geprüft gegen die veröffentlichten Prüfsummen
install_node() {
  local arch tarball
  case "$(dpkg --print-architecture)" in
    amd64) arch=x64 ;;
    arm64) arch=arm64 ;;
    *) echo "Nicht unterstützte Architektur: $(dpkg --print-architecture)" >&2 && exit 1 ;;
  esac
  tarball=$(curl -fsSL "$NODE_DIST/SHASUMS256.txt" | grep -o "node-v24[^ ]*-linux-$arch\.tar\.xz" | head -n 1)
  if [ -x "$NODE_DIR/bin/node" ] && [ "node-$("$NODE_DIR/bin/node" --version)-linux-$arch.tar.xz" = "$tarball" ]; then
    return
  fi
  curl -fsSL -o "/tmp/$tarball" "$NODE_DIST/$tarball"
  (cd /tmp && curl -fsSL "$NODE_DIST/SHASUMS256.txt" | grep " $tarball\$" | sha256sum -c -)
  rm -rf "$NODE_DIR"
  mkdir -p "$NODE_DIR"
  tar -xJf "/tmp/$tarball" -C "$NODE_DIR" --strip-components=1
  rm "/tmp/$tarball"
}

ensure_user() {
  if ! id companion >/dev/null 2>&1; then
    useradd --system --home-dir "$APP_DIR" --shell /usr/sbin/nologin companion
  fi
}

# Nur bei der ersten Installation: Datenbank, Zugangsdaten und Schlüssel erzeugen
ensure_configuration() {
  local public_url=$1 db_password
  if [ -f "$ENV_FILE" ]; then
    return
  fi
  if [ -z "$public_url" ]; then
    echo "Erste Installation: Adresse der App angeben, z. B. $0 http://192.168.1.20:3000" >&2
    exit 1
  fi
  db_password=$(openssl rand -hex 24)
  runuser -u postgres -- psql -v ON_ERROR_STOP=1 -q <<SQL
do \$\$ begin
  if not exists (select from pg_roles where rolname = 'companion') then create role companion login; end if;
end \$\$;
alter role companion password '$db_password';
SQL
  if ! runuser -u postgres -- psql -tAc "select 1 from pg_database where datname = 'companion'" | grep -q 1; then
    runuser -u postgres -- createdb --owner companion companion
  fi
  install -d -m 750 -o root -g companion "$(dirname "$ENV_FILE")"
  install -m 640 -o root -g companion /dev/null "$ENV_FILE"
  cat >"$ENV_FILE" <<ENV
DATABASE_URL=postgres://companion:$db_password@127.0.0.1:5432/companion
BETTER_AUTH_SECRET=$(openssl rand -base64 48 | tr -d '\n')
BETTER_AUTH_URL=$public_url
REGISTRATION=invite
NODE_ENV=production
NEXT_TELEMETRY_DISABLED=1
PORT=3000
HOSTNAME=0.0.0.0
ENV
}

build_app() {
  export PATH="$NODE_DIR/bin:$PATH" COREPACK_ENABLE_DOWNLOAD_PROMPT=0 NEXT_TELEMETRY_DISABLED=1
  corepack enable
  cd "$SOURCE_DIR"
  pnpm install --frozen-lockfile
  pnpm build
}

# Wie im Dockerfile: Standalone-Server plus statische Dateien und Migrationen; die alte Fassung bleibt als app.old
install_app() {
  local web="$SOURCE_DIR/apps/web" next="$APP_DIR/app.new"
  rm -rf "$next"
  mkdir -p "$next"
  cp -a "$web/.next/standalone/." "$next/"
  cp -a "$web/.next/static" "$next/apps/web/.next/static"
  cp -a "$web/public" "$next/apps/web/public"
  cp -a "$web/drizzle" "$next/apps/web/drizzle"
  chown -R companion:companion "$next"
  systemctl stop "$SERVICE" 2>/dev/null || true
  rm -rf "$APP_DIR/app.old"
  if [ -d "$APP_DIR/app" ]; then
    mv "$APP_DIR/app" "$APP_DIR/app.old"
  fi
  mv "$next" "$APP_DIR/app"
}

start_service() {
  install -m 644 "$SOURCE_DIR/deploy/lxc/companion.service" "/etc/systemd/system/$SERVICE.service"
  systemctl daemon-reload
  systemctl enable "$SERVICE"
  systemctl restart "$SERVICE"
  for _ in $(seq 1 30); do
    if curl -fsS http://127.0.0.1:3000/api/health >/dev/null 2>&1; then
      echo "Läuft: $(grep '^BETTER_AUTH_URL=' "$ENV_FILE" | cut -d= -f2-) – Logs: journalctl -u $SERVICE -f"
      return
    fi
    sleep 2
  done
  echo "Der Dienst antwortet nicht. Logs: journalctl -u $SERVICE -e" >&2
  exit 1
}

main "$@"
