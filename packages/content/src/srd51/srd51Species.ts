import { contentId, slugify, type Species } from '@dnd/domain';
import { runInTraits } from '../features/parsedFeature';
import { abilityScoreIncreaseIn } from '../species/abilityScoreIncrease';
import { required } from '../structured/required';
import { introOf, runInFields, runInText } from '../structured/runInFields';
import type { StructuredDocument } from '../structured/structuredDocument';
import { metersIn, sizesIn } from '../text/germanTerms';
import { toMarkdown } from '../text/markdown';
import { DESCRIPTIVE_TRAITS, singular, SRD51_SPECIES } from './srd51Features';

const SOURCE = 'srd51';
const SUBSPECIES_LEVEL = 6;
const INCREASE = 'Attributswerterhöhung';

/** Völker und ihre Unterarten (Hochelf, Hügelzwerg …) des SRD 5.1 */
export function parseSrd51Species(document: StructuredDocument): Species[] {
  return SRD51_SPECIES.flatMap((title) => {
    const section = document.heading(title, { level: 3 });
    const subspecies = document.headingsWithin(section, SUBSPECIES_LEVEL);
    const name = singular(title);
    return [
      species(name, document.body(section, subspecies[0]?.line)),
      ...subspecies.map((heading) => subspeciesOf(name, singular(heading.title), document.body(heading))),
    ];
  });
}

function species(name: string, lines: readonly string[]): Species {
  return {
    ...identity(name, lines),
    parent: null,
    sizes: sizesIn(required(runInText(lines, 'Größe'), `Größe ${name}`)),
    speed: required(metersIn(runInText(lines, 'Bewegungsrate') ?? ''), `Bewegungsrate ${name}`),
  };
}

function subspeciesOf(parent: string, name: string, lines: readonly string[]): Species {
  return { ...identity(name, lines), parent, sizes: [], speed: null };
}

function identity(name: string, lines: readonly string[]) {
  const increase = runInFields(lines).get(INCREASE);
  return {
    id: contentId(SOURCE, slugify(name)),
    slug: slugify(name),
    source: SOURCE,
    edition: '2014',
    name,
    abilityScoreIncrease: abilityScoreIncreaseIn(required(increase, `${INCREASE} ${name}`)),
    description: description(lines),
  } as const;
}

/** Einleitung und die Angaben ohne eigene Fähigkeit (Alter, Gesinnung, Größe, Sprachen …) */
function description(lines: readonly string[]): string {
  const details = runInTraits(lines)
    .filter((trait) => DESCRIPTIVE_TRAITS.has(trait.name) && trait.name !== INCREASE)
    .flatMap(({ name, lines: [first = '', ...rest] }) => [`**${name}:** ${first}`, ...rest, '']);
  return toMarkdown([...introOf(lines), ...details]);
}
