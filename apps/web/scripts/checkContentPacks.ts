/**
 * Prüft Inhaltspakete, bevor sie hochgeladen werden (siehe docs/content-packs.md):
 *
 *   pnpm content:check <ordner>
 *
 * Nennt pro Paket, was es enthält, und jede fehlerhafte Datei; mit Fehlern endet der Befehl mit Exit-Code 1.
 */
import { directoryArgument, reportContentPacks } from './contentPackReport';

const { valid } = await reportContentPacks(directoryArgument('content:check'));
process.exitCode = valid ? 0 : 1;
