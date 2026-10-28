import { access, readdir, readFile } from 'node:fs/promises';
import { basename, join, relative, sep } from 'node:path';
import { MANIFEST_FILE, type PackFolder } from './parseContentPack';

/**
 * Liest Inhaltspakete von der Platte: Liegt `paket.yaml` direkt im Ordner, ist er selbst ein Paket, sonst ist jeder
 * Unterordner mit `paket.yaml` eines. Versteckte Ordner (`.git`, `.obsidian`) werden übersprungen.
 */
export async function readPackFolders(root: string): Promise<PackFolder[]> {
  if (await hasManifest(root)) {
    return [await readPackFolder(root)];
  }
  const children = (await readdir(root, { withFileTypes: true }))
    .filter((entry) => entry.isDirectory() && !entry.name.startsWith('.'))
    .map((entry) => join(root, entry.name))
    .sort();
  const packDirs = (await Promise.all(children.map(async (dir) => ((await hasManifest(dir)) ? [dir] : [])))).flat();
  return Promise.all(packDirs.map(readPackFolder));
}

async function hasManifest(dir: string): Promise<boolean> {
  return access(join(dir, MANIFEST_FILE)).then(
    () => true,
    () => false,
  );
}

async function readPackFolder(dir: string): Promise<PackFolder> {
  const entries = await readdir(dir, { withFileTypes: true, recursive: true });
  const paths = entries
    .filter((entry) => entry.isFile() && entry.name.endsWith('.md'))
    .map((entry) => relative(dir, join(entry.parentPath, entry.name)))
    .filter((path) => !path.split(sep).some((part) => part.startsWith('.')))
    .sort();
  return {
    name: basename(dir),
    manifest: await readFile(join(dir, MANIFEST_FILE), 'utf8'),
    files: await Promise.all(
      paths.map(async (path) => ({ path: path.split(sep).join('/'), text: await readFile(join(dir, path), 'utf8') })),
    ),
  };
}
