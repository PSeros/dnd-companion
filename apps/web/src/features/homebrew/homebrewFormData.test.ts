import { describe, expect, it } from 'vitest';
import { homebrewContentFromForm } from './homebrewFormData';
import { EMPTY_MECHANICS_DRAFT } from './mechanics/mechanicsDraft';

const SPELL_FIELDS = {
  kind: 'spell',
  name: 'Segen der Runen',
  description: 'Runen leuchten.',
  level: '1',
  school: 'enchantment',
  castingTime: '1 Aktion',
  range: '9 m',
  duration: 'Konzentration, bis zu 1 Minute',
};

const FEATURE_FIELDS = {
  kind: 'feature',
  name: 'Eiserne Haut',
  description: 'Hart wie Eisen.',
  featureKind: 'feat',
  origin: '',
  characterClass: '',
  featureLevel: '',
  featCategory: 'general',
  prerequisite: '',
};

function form(entries: Record<string, string | string[]>): FormData {
  const data = new FormData();
  for (const [key, value] of Object.entries(entries)) {
    for (const single of Array.isArray(value) ? value : [value]) {
      data.append(key, single);
    }
  }
  return data;
}

describe('homebrewContentFromForm', () => {
  it('liest einen Zauber samt Komponenten und Klassen', () => {
    const content = homebrewContentFromForm(
      form({
        kind: 'spell',
        name: ' Feenstaub ',
        description: 'Glitzer.',
        level: '1',
        school: 'enchantment',
        castingTime: '1 Aktion',
        range: '9 m',
        duration: 'Konzentration, bis zu 1 Minute',
        verbal: 'on',
        material: 'on',
        materialText: 'eine Prise Feenstaub',
        concentration: 'on',
        classes: ['bard', 'druid'],
        higherLevels: '',
      }),
    );

    expect(content).toEqual({
      kind: 'spell',
      spell: {
        name: 'Feenstaub',
        level: 1,
        school: 'enchantment',
        ritual: false,
        concentration: true,
        castingTime: '1 Aktion',
        range: '9 m',
        components: { verbal: true, somatic: false, material: 'eine Prise Feenstaub' },
        duration: 'Konzentration, bis zu 1 Minute',
        classes: ['bard', 'druid'],
        description: 'Glitzer.',
        higherLevels: null,
      },
    });
  });

  it('liest ein Talent; leere Auswahlfelder werden null', () => {
    const content = homebrewContentFromForm(
      form({
        kind: 'feature',
        name: 'Feenflügel',
        description: 'Du fliegst.',
        featureKind: 'feat',
        origin: '',
        characterClass: '',
        featureLevel: '',
        featCategory: 'origin',
        prerequisite: 'Fairy',
      }),
    );

    expect(content).toEqual({
      kind: 'feature',
      feature: {
        name: 'Feenflügel',
        kind: 'feat',
        origin: '',
        characterClass: null,
        level: null,
        featCategory: 'origin',
        prerequisite: 'Fairy',
        abilityIncrease: [],
        description: 'Du fliegst.',
      },
    });
  });

  it('liest die Attribute, die ein Talent um 1 erhöhen darf', () => {
    const content = homebrewContentFromForm(form({ ...FEATURE_FIELDS, abilityIncrease: ['strength', 'dexterity'] }));

    expect(content?.kind === 'feature' && content.feature.abilityIncrease).toEqual(['strength', 'dexterity']);
  });

  it('übergeht Attribute bei allem außer Talenten', () => {
    const content = homebrewContentFromForm(
      form({ ...FEATURE_FIELDS, featureKind: 'speciesTrait', abilityIncrease: ['strength'] }),
    );

    expect(content?.kind === 'feature' && content.feature.abilityIncrease).toEqual([]);
  });

  it('liest ein Klassenmerkmal, dessen Formular keine Talentkategorie hat', () => {
    const content = homebrewContentFromForm(
      form({
        kind: 'feature',
        name: 'Runenblick',
        description: 'Du siehst Runen.',
        featureKind: 'classFeature',
        origin: 'Runenritter',
        characterClass: 'fighter',
        featureLevel: '3',
        prerequisite: '',
      }),
    );

    expect(content).toEqual({
      kind: 'feature',
      feature: {
        name: 'Runenblick',
        kind: 'classFeature',
        origin: 'Runenritter',
        characterClass: 'fighter',
        level: 3,
        featCategory: null,
        prerequisite: null,
        abilityIncrease: [],
        description: 'Du siehst Runen.',
      },
    });
  });

  it('übernimmt die Wirkung beim Wirken aus dem Baukasten', () => {
    const blessing = {
      kind: 'effect',
      targets: { allies: 3, perSlotAbove: 1 },
      duration: { concentration: true, rounds: 10 },
      changes: [{ kind: 'd20Dice', scope: { test: 'attackRoll' }, dice: '1W4' }],
    };
    const content = homebrewContentFromForm(
      form({ ...SPELL_FIELDS, mechanics: JSON.stringify({ ...EMPTY_MECHANICS_DRAFT, actions: [blessing] }) }),
    );

    expect(content?.kind === 'spell' && content.spell.mechanics?.actions).toEqual([blessing]);
  });

  it('macht aus passiven Bausteinen Wirkungen mit ihrer Bedingung', () => {
    const passive = {
      when: 'noArmor',
      per: null,
      changes: [{ kind: 'stat', stat: 'armorClass', operation: 'add', value: 1 }],
    };
    const content = homebrewContentFromForm(
      form({ ...FEATURE_FIELDS, mechanics: JSON.stringify({ ...EMPTY_MECHANICS_DRAFT, passives: [passive] }) }),
    );

    expect(content?.kind === 'feature' && content.feature.effects).toEqual([
      {
        target: 'sheet',
        change: { kind: 'stat', stat: 'armorClass', operation: 'add', value: 1 },
        when: 'noArmor',
        per: null,
      },
    ]);
  });

  it('lehnt einen unlesbaren Baukasten ab', () => {
    expect(homebrewContentFromForm(form({ ...SPELL_FIELDS, mechanics: '{"actions": 3}' }))).toBeNull();
  });

  it('lehnt ungültige Werte ab', () => {
    expect(homebrewContentFromForm(form({ kind: 'spell', name: 'X', description: 'Y', level: '12' }))).toBeNull();
  });
});
