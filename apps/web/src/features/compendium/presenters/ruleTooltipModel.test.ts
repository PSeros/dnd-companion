import { aCondition, aFeature, aSpell } from '@dnd/testing';
import { describe, expect, it } from 'vitest';
import { conditionTooltipModel, featureTooltipModel, plainExcerpt, spellTooltipModel } from './ruleTooltipModel';

const labels = {
  school: (school: string) => ({ evocation: 'Hervorrufung' })[school] ?? school,
  level: (level: number) => (level === 0 ? 'Zaubertrick' : `${level}. Grad`),
};

describe('spellTooltipModel', () => {
  it('fasst die wichtigsten Werte zusammen und verlinkt die Detailseite', () => {
    const spell = aSpell({
      name: 'Feuerball',
      slug: 'feuerball',
      level: 3,
      school: 'evocation',
      range: '45 m',
      components: { verbal: true, somatic: true, material: 'Guano' },
      concentration: false,
      description: 'Ein heller **Lichtstrahl**.',
    });

    expect(spellTooltipModel(spell, labels)).toEqual({
      title: 'Feuerball',
      subtitle: 'Hervorrufung · 3. Grad',
      facts: [
        { key: 'castingTime', value: '1 Aktion' },
        { key: 'range', value: '45 m' },
        { key: 'components', value: 'V, G, M' },
        { key: 'duration', value: 'Unmittelbar' },
      ],
      tags: [],
      excerpt: 'Ein heller Lichtstrahl.',
      href: '/compendium/spells/feuerball?regeln=2014',
    });
  });

  it('markiert Ritual und Konzentration', () => {
    const spell = aSpell({ name: 'Magie entdecken', ritual: true, concentration: true });

    expect(spellTooltipModel(spell, labels).tags).toEqual(['ritual', 'concentration']);
  });
});

describe('conditionTooltipModel', () => {
  it('zeigt den Regeltext eines Zustands', () => {
    const condition = aCondition({ name: 'Vergiftet', key: 'poisoned', slug: 'vergiftet', description: '- Nachteil.' });

    expect(conditionTooltipModel(condition)).toMatchObject({
      title: 'Vergiftet',
      excerpt: 'Nachteil.',
      href: '/compendium/conditions?regeln=2014#vergiftet',
    });
  });
});

describe('featureTooltipModel', () => {
  it('zeigt Voraussetzung, Text und Link der Fähigkeit', () => {
    const feature = aFeature({
      name: 'Ringer',
      slug: 'ringer',
      kind: 'feat',
      edition: '2024',
      prerequisite: 'min. 4. Stufe',
      description: 'Du **packst** zu.',
    });

    expect(featureTooltipModel(feature, 'Talent · Allgemein')).toEqual({
      title: 'Ringer',
      subtitle: 'Talent · Allgemein',
      facts: [{ key: 'prerequisite', value: 'min. 4. Stufe' }],
      tags: [],
      excerpt: 'Du packst zu.',
      href: '/compendium/abilities/ringer?regeln=2024',
    });
  });
});

describe('plainExcerpt', () => {
  it('entfernt Markdown und kürzt an einer Wortgrenze', () => {
    const excerpt = plainExcerpt('| a | b |\n| --- | --- |\n\nDas ist **ein** sehr langer Text', 20);

    expect(excerpt).toBe('a b Das ist ein sehr…');
  });
});
