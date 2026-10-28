/**
 * Entwickler-Werkzeug (braucht poppler `pdftohtml`): Extrahiert ein zweispaltiges SRD-PDF als strukturierten Text.
 *
 *   pnpm content:extract <eingabe.pdf> <ausgabe.md>
 *
 * Schriftgröße und -farbe ergeben die Überschriften, fette Einleitungen werden `**…**`, Absätze Leerzeilen.
 */
import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { parsePdfXml } from '../src/pdf/pdfXml';
import { structuredText } from '../src/pdf/structuredText';

const [pdfPath, outputPath] = process.argv.slice(2);
if (pdfPath === undefined || outputPath === undefined) {
  throw new Error('Aufruf: pnpm content:extract <eingabe.pdf> <ausgabe.md>');
}

const xml = execFileSync('pdftohtml', ['-xml', '-i', '-q', '-stdout', pdfPath], { maxBuffer: 1024 ** 3 }).toString();
const pages = parsePdfXml(xml);
writeFileSync(outputPath, structuredText(pages));
console.log(`${pages.length} Seiten → ${outputPath}`);
