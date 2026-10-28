import { describe, expect, it } from 'vitest';
import { homebrewContentFromForm } from './homebrewFormData';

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
        description: 'Du fliegst.',
      },
    });
  });

  it('lehnt ungültige Werte ab', () => {
    expect(homebrewContentFromForm(form({ kind: 'spell', name: 'X', description: 'Y', level: '12' }))).toBeNull();
  });
});
