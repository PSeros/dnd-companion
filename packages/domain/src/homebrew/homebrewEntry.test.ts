import { describe, expect, it } from 'vitest';
import { type Campaign, createCampaign } from '../campaign/campaign';
import { asCampaignId, asHomebrewId, asUserId } from '../shared/ids';
import {
  createHomebrewEntry,
  HomebrewEditionMismatchError,
  type HomebrewEntry,
  HomebrewPermissionError,
  homebrewFeature,
  homebrewItem,
  homebrewItemIdOf,
  homebrewSpell,
  isHomebrewVisibleTo,
  reviseHomebrewEntry,
  shareHomebrewEntry,
  unshareHomebrewEntry,
} from './homebrewEntry';
import type { HomebrewContent } from './homebrewContent';
import { InvalidHomebrewError } from './homebrewValidation';

const owner = asUserId('lyra');
const stranger = asUserId('goblin');
const now = new Date('2026-10-28T10:00:00Z');

const fairyDust: HomebrewContent = {
  kind: 'spell',
  spell: {
    name: '  Feenstaub ',
    level: 1,
    school: 'enchantment',
    ritual: false,
    concentration: true,
    castingTime: '1 Aktion',
    range: '9 m',
    components: { verbal: true, somatic: true, material: ' ' },
    duration: 'Konzentration, bis zu 1 Minute',
    classes: ['bard'],
    description: 'Glitzernder Staub legt sich auf die Ziele.',
    higherLevels: '',
  },
};

function anEntry(changes: Partial<HomebrewEntry> = {}): HomebrewEntry {
  return {
    ...createHomebrewEntry({
      id: asHomebrewId('1a2b3c4d-0000-4000-8000-000000000000'),
      ownerId: owner,
      edition: '2014',
      content: fairyDust,
      now,
    }),
    ...changes,
  };
}

function aCampaign(edition: Campaign['edition'] = '2014'): Campaign {
  return createCampaign({
    id: asCampaignId('feywild'),
    name: 'Feenwild',
    description: '',
    edition,
    gameMasterId: owner,
    createdAt: now,
  });
}

describe('createHomebrewEntry', () => {
  it('schneidet Leerraum ab und macht leere optionale Texte zu null', () => {
    const entry = anEntry();

    expect(entry.content).toMatchObject({
      spell: { name: 'Feenstaub', components: { material: null }, higherLevels: null },
    });
  });

  it('lehnt Zauber mit ungültigem Grad ab', () => {
    const content = { kind: 'spell', spell: { ...fairyDust.spell, level: 10 } } as HomebrewContent;

    expect(() => createHomebrewEntry({ id: asHomebrewId('x'), ownerId: owner, edition: '2014', content, now })).toThrow(
      InvalidHomebrewError,
    );
  });

  it('lehnt einen leeren Namen ab', () => {
    const content = { kind: 'spell', spell: { ...fairyDust.spell, name: ' ' } } as HomebrewContent;

    expect(() => createHomebrewEntry({ id: asHomebrewId('x'), ownerId: owner, edition: '2014', content, now })).toThrow(
      InvalidHomebrewError,
    );
  });
});

describe('Homebrew als Kompendium-Eintrag', () => {
  it('erhält eine lesbare, eindeutige Kennung mit Quelle Homebrew', () => {
    expect(homebrewSpell(anEntry())).toMatchObject({
      mechanics: { actions: [], toggles: [], grants: { spells: [], savingThrows: [] } },
      id: 'homebrew:feenstaub-1a2b3c4d',
      slug: 'feenstaub-1a2b3c4d',
      source: 'homebrew',
      edition: '2014',
    });
  });

  it('ordnet ein eigenes Volksmerkmal dem Volk seiner Herkunft zu', () => {
    const content: HomebrewContent = {
      kind: 'feature',
      feature: {
        name: 'Feenflügel',
        kind: 'speciesTrait',
        origin: 'Fee',
        characterClass: null,
        level: null,
        featCategory: null,
        prerequisite: null,
        description: 'Du kannst fliegen.',
      },
    };

    expect(homebrewFeature(anEntry({ content }))?.species).toBe('Fee');
  });

  it('ist kein Merkmal, wenn es ein Zauber ist', () => {
    expect(homebrewFeature(anEntry())).toBeNull();
  });
});

describe('reviseHomebrewEntry', () => {
  it('erlaubt nur dem Besitzer Änderungen', () => {
    expect(() => reviseHomebrewEntry(anEntry(), { actorId: stranger, content: fairyDust, now })).toThrow(
      HomebrewPermissionError,
    );
  });

  it('übernimmt neue Inhalte und den Zeitpunkt', () => {
    const later = new Date('2026-10-29T10:00:00Z');
    const content = { kind: 'spell', spell: { ...fairyDust.spell, level: 2 } } as const;

    const revised = reviseHomebrewEntry(anEntry(), { actorId: owner, content, now: later });

    expect([revised.content.kind === 'spell' && revised.content.spell.level, revised.updatedAt]).toEqual([2, later]);
  });
});

describe('Teilen mit Abenteuern', () => {
  it('teilt mit einem eigenen Abenteuer derselben Regelversion', () => {
    expect(shareHomebrewEntry(anEntry(), { actorId: owner, campaign: aCampaign() }).sharedWith).toEqual(['feywild']);
  });

  it('lehnt Abenteuer einer anderen Regelversion ab', () => {
    expect(() => shareHomebrewEntry(anEntry(), { actorId: owner, campaign: aCampaign('2024') })).toThrow(
      HomebrewEditionMismatchError,
    );
  });

  it('lehnt Abenteuer ab, in denen der Besitzer kein Mitglied ist', () => {
    const foreign = { ...aCampaign(), members: [] };

    expect(() => shareHomebrewEntry(anEntry(), { actorId: owner, campaign: foreign })).toThrow(HomebrewPermissionError);
  });

  it('hebt die Freigabe wieder auf', () => {
    const shared = anEntry({ sharedWith: [asCampaignId('feywild')] });

    expect(unshareHomebrewEntry(shared, { actorId: owner, campaignId: asCampaignId('feywild') }).sharedWith).toEqual(
      [],
    );
  });
});

describe('isHomebrewVisibleTo', () => {
  const shared = anEntry({ sharedWith: [asCampaignId('feywild')] });

  it('zeigt Homebrew Mitgliedern geteilter Abenteuer', () => {
    expect(isHomebrewVisibleTo(shared, { userId: stranger, campaignIds: [asCampaignId('feywild')] })).toBe(true);
  });

  it('verbirgt Homebrew vor anderen', () => {
    expect(isHomebrewVisibleTo(shared, { userId: stranger, campaignIds: [asCampaignId('anderes')] })).toBe(false);
  });
});

const fang: HomebrewContent = {
  kind: 'item',
  item: {
    name: ' Giftzahn ',
    category: 'weapon',
    rarity: 'rare',
    weight: 0.5,
    cost: { amount: 500, coin: 'gp' },
    attunement: false,
    charges: null,
    container: false,
    weapon: {
      category: 'simple',
      kind: 'melee',
      ability: null,
      damage: { dice: '1W4', type: 'piercing' },
      extraDamage: [{ dice: '1W4', type: 'poison' }],
      versatileDice: null,
      range: null,
      properties: ['finesse'],
      propertiesText: 'Finesse',
      mastery: null,
    },
    armor: null,
    bonus: null,
    changes: [],
    description: '',
  },
};

describe('homebrewItem', () => {
  const id = asHomebrewId('1a2b3c4d-0000-4000-8000-000000000000');
  const entry = createHomebrewEntry({ id, ownerId: owner, edition: '2014', content: fang, now });

  it('Given ein Homebrew-Gegenstand, When er als Gegenstand gelesen wird, Then trägt er die Kennung des Eintrags', () => {
    const item = homebrewItem(entry);

    expect([item?.id, item?.slug, item?.name, item?.source]).toEqual([
      `homebrew:${id}`,
      'giftzahn-1a2b3c4d',
      'Giftzahn',
      'homebrew',
    ]);
  });

  it('Given die Kennung eines Homebrew-Gegenstands, When sie gelesen wird, Then ergibt sie den Eintrag', () => {
    expect([homebrewItemIdOf(`homebrew:${id}`), homebrewItemIdOf('2014:dolch')]).toEqual([id, null]);
  });

  it('Given ein Gegenstand mit Bonus +4, When er angelegt wird, Then ist das Homebrew ungültig', () => {
    const broken: HomebrewContent = { kind: 'item', item: { ...fang.item, bonus: 4 } };

    expect(() => createHomebrewEntry({ id, ownerId: owner, edition: '2014', content: broken, now })).toThrow(
      InvalidHomebrewError,
    );
  });
});
