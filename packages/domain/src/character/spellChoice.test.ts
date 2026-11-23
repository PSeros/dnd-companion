import { describe, expect, it } from 'vitest';
import type { Background } from '../compendium/background';
import type { ClassDescription } from '../compendium/classDescription';
import { NO_ENTRY_MECHANICS } from '../compendium/entryMechanics';
import type { Feature, SpellsChoiceSource } from '../compendium/feature';
import { rulesetFor } from '../ruleset/rulesetFor';
import { computeSheet } from '../sheet/computeSheet';
import { type BuildCatalog, type CharacterBuild, type ChoicePick, EMPTY_BUILD } from './characterBuild';
import { freshCharacterState } from './characterState';
import { choiceComplete, choiceDemands } from './featureChoices';
import { resolveBuild, sheetInputOf } from './resolvedBuild';
import { abilityPick, listPick, spellChoiceOf, spellPick } from './spellChoice';

const SOURCE: SpellsChoiceSource = {
  kind: 'spells',
  lists: ['cleric', 'druid', 'wizard'],
  abilities: ['intelligence', 'wisdom', 'charisma'],
  cantrips: 2,
  spells: 1,
  spellLevel: 1,
};

const MAGIC_INITIATE: Feature = {
  id: '2024:eingeweihter-der-magie',
  slug: 'eingeweihter-der-magie',
  source: 'srd521',
  edition: '2024',
  name: 'Eingeweihter der Magie',
  kind: 'feat',
  origin: '',
  characterClass: null,
  species: null,
  level: null,
  featCategory: 'origin',
  prerequisite: null,
  abilityIncrease: [],
  description: '',
  choice: { source: SOURCE, count: { kind: 'fixed', count: 1 }, swappable: false },
  effects: [],
  uses: null,
  mechanics: NO_ENTRY_MECHANICS,
};

const cls = (name: string, key: ClassDescription['key']) =>
  ({
    id: `2024:${key}`,
    slug: key,
    edition: '2024',
    name,
    key,
    hitDie: 10,
    savingThrows: [],
    skillChoice: { count: 0, options: [] },
    spellcasting: null,
    spellPreparation: null,
    resources: [],
    featLevels: [],
    table: { columns: [], rows: [] },
  }) as unknown as ClassDescription;

const ACOLYTE = {
  id: '2024:akolyth',
  slug: 'akolyth',
  edition: '2024',
  name: 'Akolyth',
  skillProficiencies: [],
  abilityScores: [],
  feat: 'Eingeweihter der Magie (Kleriker)',
} as unknown as Background;

const CATALOG: BuildCatalog = {
  classes: [cls('Kämpfer', 'fighter'), cls('Kleriker', 'cleric')],
  species: [],
  backgrounds: [ACOLYTE],
  features: [MAGIC_INITIATE],
};

const LIGHT = spellPick({ id: '2024:licht', name: 'Licht', level: 0 });
const GUIDANCE = spellPick({ id: '2024:goettliche-fuehrung', name: 'Göttliche Führung', level: 0 });
const BLESS = spellPick({ id: '2024:segnen', name: 'Segnen', level: 1 });

const acolyteFighter = (picks: readonly ChoicePick[]): CharacterBuild => ({
  ...EMPTY_BUILD,
  abilityScoreMethod: 'manual',
  baseAbilityScores: { strength: 15, dexterity: 12, constitution: 14, intelligence: 10, wisdom: 14, charisma: 8 },
  classes: [
    {
      characterClass: { source: 'compendium', id: '2024:fighter', name: 'Kämpfer' },
      level: 1,
      subclass: null,
      levelUps: [],
    },
  ],
  background: { source: 'compendium', id: ACOLYTE.id, name: ACOLYTE.name },
  featureChoices: picks.length === 0 ? [] : [{ featureId: MAGIC_INITIATE.id, picks }],
});

const demandOf = (picks: readonly ChoicePick[]) => {
  const demand = choiceDemands(resolveBuild(acolyteFighter(picks), CATALOG)).find(
    ({ feature }) => feature.id === MAGIC_INITIATE.id,
  );
  if (demand === undefined) {
    throw new Error('Keine Wahl');
  }
  return demand;
};

const FULL = [listPick('cleric'), abilityPick('wisdom'), LIGHT, GUIDANCE, BLESS];

describe('Eingeweihter der Magie als Herkunftstalent', () => {
  it('Given der Akolyth nennt „(Kleriker)“, Then steht nur die Klerikerliste zur Wahl, dazu die drei Attribute', () => {
    expect(demandOf([]).options.map(({ id }) => id)).toEqual([
      'list:cleric',
      'ability:intelligence',
      'ability:wisdom',
      'ability:charisma',
    ]);
  });

  it('Given Liste, Attribut, zwei Zaubertricks und Segnen, Then ist die Wahl erledigt', () => {
    expect(choiceComplete(demandOf(FULL))).toBe(true);
  });

  it('Given erst ein Zaubertrick, Then ist die Wahl offen', () => {
    expect(choiceComplete(demandOf([listPick('cleric'), abilityPick('wisdom'), LIGHT, BLESS]))).toBe(false);
  });

  it('Given die Wahl ist erledigt, Then gewährt das Talent Zaubertricks beliebig oft und Segnen einmal je lange Rast', () => {
    const feature = resolveBuild(acolyteFighter(FULL), CATALOG).features.find(
      ({ feature: owned }) => owned.id === MAGIC_INITIATE.id,
    )?.feature;

    expect(feature?.mechanics.grants.spells).toEqual([
      { name: 'Licht', uses: 'atWill', recharge: 'longRest' },
      { name: 'Göttliche Führung', uses: 'atWill', recharge: 'longRest' },
      { name: 'Segnen', uses: 1, recharge: 'longRest' },
    ]);
  });

  it('Given Weisheit 14, Then zaubert das Talent mit SG 12 und +4 unter dem Namen der Liste', () => {
    const input = sheetInputOf(resolveBuild(acolyteFighter(FULL), CATALOG));
    if (input === null) {
      throw new Error('Kein Bogen');
    }

    expect(computeSheet(input, freshCharacterState(0), rulesetFor('2024')).spellcasting).toEqual([
      { className: 'Eingeweihter der Magie (Kleriker)', ability: 'wisdom', saveDc: 12, attackBonus: 4 },
    ]);
  });
});

describe('spellChoiceOf', () => {
  it('Given eine Wahl ohne Attribut (2014), Then gilt das Attribut der Liste', () => {
    const source = { ...SOURCE, lists: ['bard', 'wizard'], abilities: null } as const;

    expect(spellChoiceOf(source, [listPick('bard')]).ability).toBe('charisma');
  });
});
