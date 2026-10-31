import type { Monster } from '@dnd/domain';
import { monsterSections, monstersOf } from '../monsters/parseMonsters';
import type { StructuredDocument } from '../structured/structuredDocument';

const SECTIONS = ['Monster von A–Z', 'Tiere'];

/** Druckfehler im deutschen SRD 5.2.1, z. B. fehlende Vorzeichen */
const CORRECTIONS: Readonly<Record<string, (monster: Monster) => Monster>> = {
  'junger-weisser-drache': (monster) => ({
    ...monster,
    savingThrows: { ...monster.savingThrows, intelligence: -2 },
  }),
};

/** Monster von A bis Z (mit Nichtspielercharakteren) und Tiere */
export function parseSrd521Monsters(document: StructuredDocument): Monster[] {
  const sections = SECTIONS.flatMap((title) => monsterSections(document, document.heading(title, { level: 1 })));
  return monstersOf(sections, 'srd521', '2024').map((monster) => CORRECTIONS[monster.slug]?.(monster) ?? monster);
}
