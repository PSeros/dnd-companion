import { spawnSync } from 'node:child_process';
import { connect } from 'node:net';

const DB_PORT = 5432;

const succeeds = (command, args) => spawnSync(command, args, { stdio: 'ignore' }).status === 0;

const isDatabaseReachable = () =>
  new Promise((resolve) => {
    const socket = connect({ host: '127.0.0.1', port: DB_PORT });
    socket.once('connect', () => {
      socket.destroy();
      resolve(true);
    });
    socket.once('error', () => resolve(false));
  });

// Der Docker-Daemon kann laufen, ohne dass der Nutzer Zugriff hat; deshalb "info" statt "which".
const containerEngine = () => process.env.CONTAINER_ENGINE ?? (succeeds('docker', ['info']) ? 'docker' : 'podman');

// "podman compose" delegiert an docker-compose, und das spricht nur über den Socket mit Podman.
const prepareEngine = (engine) => {
  if (engine === 'podman') succeeds('systemctl', ['--user', 'start', 'podman.socket']);
};

const compose = (args) => {
  const engine = containerEngine();
  prepareEngine(engine);
  const { status, error } = spawnSync(engine, ['compose', ...args], {
    stdio: 'inherit',
    env: {
      ...process.env,
      // compose wertet die ganze Datei aus, auch das Pflichtfeld des app-Dienstes.
      BETTER_AUTH_SECRET: 'unused',
      PODMAN_COMPOSE_WARNING_LOGS: 'false',
    },
  });
  if (error) console.error(`${engine} nicht startbar: ${error.message}`);
  process.exitCode = status ?? 1;
};

const up = async () => {
  if (await isDatabaseReachable()) return;
  compose(['up', '-d', '--wait', 'db']);
};

const down = () => compose(['down']);

const commands = { up, down };
const command = commands[process.argv[2]];
if (!command) {
  console.error('Aufruf: node scripts/db.mjs up|down');
  process.exit(1);
}
await command();
