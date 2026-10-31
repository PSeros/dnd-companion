import type { Monster } from '@dnd/domain';
import { monsterSections, monstersOf } from '../monsters/parseMonsters';
import type { StructuredDocument } from '../structured/structuredDocument';

const SECTIONS = ['Monster', 'Anhang MM-A: Sonstige Kreaturen', 'Anhang MM-B: Nicht-Spieler- Charaktere'];

/** Monster von A bis Z, sonstige Kreaturen (Tiere) und Nichtspielercharaktere */
export function parseSrd51Monsters(document: StructuredDocument): Monster[] {
  const sections = SECTIONS.flatMap((title) => monsterSections(document, document.heading(title, { level: 2 })));
  return monstersOf(sections, 'srd51', '2014');
}
