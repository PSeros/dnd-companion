import { type CharacterBuild, EMPTY_INVENTORY, freshCharacterState, WildShapeError } from '@dnd/domain';
import { aClass, aFeature, aMonster, CHARACTER_CATALOG, CharacterTestbed, HIGH_ELF_WIZARD_BUILD } from '@dnd/testing';
import { describe, expect, it } from 'vitest';
import type { WildShapeChange } from './changeWildShape';
import { applyStateChange, type StateChange } from './stateChange';

const druid = aClass({
  name: 'Druide',
  key: 'druid',
  skillChoice: { count: 2, options: ['arcana', 'history'] },
  spellcasting: { ability: 'wisdom', progression: 'full' },
  resources: [
    {
      id: 'druid.wildShape',
      name: 'Tiergestalt',
      levels: { from: 2, to: 19 },
      uses: { kind: 'steps', steps: [[2, 2]] },
      recharges: [{ on: 'shortRest', amount: 'all' }],
    },
  ],
});

const WOLF = '2014:wolf';
const CROCODILE = '2014:krokodil';
const KOBOLD = '2014:kobold';

/** Ein erfundener Zirkel, der die Mechanik der Zirkelgestalten trägt */
const TEST_CIRCLE = 'Zirkel der Probe';
const circleForms = aFeature({
  name: 'Probegestalten',
  kind: 'subclassFeature',
  origin: TEST_CIRCLE,
  characterClass: 'druid',
  level: 2,
  effects: [{ target: 'wildShape', effect: { kind: 'maxChallenge', divisor: 3, minimum: 1 } }],
});

const combatWildShape = aFeature({
  name: 'Kampfprobe',
  kind: 'subclassFeature',
  origin: TEST_CIRCLE,
  characterClass: 'druid',
  level: 2,
  effects: [{ target: 'wildShape', effect: { kind: 'slotHealing', die: 8 } }],
});

const CATALOG = {
  ...CHARACTER_CATALOG,
  features: [...(CHARACTER_CATALOG.features ?? []), circleForms, combatWildShape],
  classes: [...(CHARACTER_CATALOG.classes ?? []), druid],
  monsters: [
    aMonster({ name: 'Wolf' }),
    aMonster({ name: 'Krokodil', challengeRating: 0.5, speeds: { walk: 6, swim: 9 }, armorClass: 12, hitPoints: 19 }),
    aMonster({ name: 'Kobold', type: 'humanoid', challengeRating: 0.125, armorClass: 12, hitPoints: 5 }),
    aMonster({ name: 'Braunbär', challengeRating: 1, armorClass: 11, hitPoints: 34 }),
  ],
};

function druidBuild(level: number, subclass: string | null = null): CharacterBuild {
  return {
    ...HIGH_ELF_WIZARD_BUILD,
    classes: [
      {
        characterClass: { source: 'compendium', id: druid.id, name: druid.name },
        level,
        subclass,
        levelUps: [],
      },
    ],
  };
}

async function aDruid(level = 3, subclass: string | null = null) {
  const bed = new CharacterTestbed(CATALOG);
  const lyra = bed.user('Lyra');
  const { characterId } = await bed.createCharacter.execute({
    actorId: lyra,
    name: 'Liora',
    edition: '2014',
    build: druidBuild(level, subclass),
  });
  const change = (wildShape: WildShapeChange) =>
    bed.changeWildShape.execute({ actorId: lyra, characterId, change: wildShape });
  const view = () => bed.getCharacter.execute({ actorId: lyra, characterId });
  return { bed, lyra, characterId, change, view };
}

describe('Tiergestalt im Bogen', () => {
  it('Given eine Druidin der Stufe 3, When der Bogen geladen wird, Then stehen nur erlaubte Tiere zur Wahl', async () => {
    const { view } = await aDruid();

    const { wildShape } = await view();

    expect(wildShape?.options.map((option) => option.name)).toEqual(['Wolf']);
  });

  it('Given ein Magier, When der Bogen geladen wird, Then hat er keine Tiergestalt', async () => {
    const bed = new CharacterTestbed(CATALOG);
    const lyra = bed.user('Lyra');
    const characterId = await bed.characterOf(lyra);

    const { wildShape } = await bed.getCharacter.execute({ actorId: lyra, characterId });

    expect(wildShape).toBeNull();
  });
});

describe('ChangeWildShape', () => {
  it('Given eine Druidin, When sie den Wolf als Favoriten merkt, Then steht er bei ihren Gestalten', async () => {
    const { change, view } = await aDruid();

    await change({ kind: 'addForm', formId: WOLF });

    expect((await view()).wildShape?.forms.map((form) => form.monster?.name)).toEqual(['Wolf']);
  });

  it('Given Stufe 3, When die Druidin ein Krokodil merken will, Then ist es nicht erlaubt', async () => {
    const { change } = await aDruid();

    await expect(change({ kind: 'addForm', formId: CROCODILE })).rejects.toThrow(new WildShapeError('notAllowed'));
  });

  it('Given eine Druidin, When sie sich in einen Wolf verwandelt, Then gilt die RK des Wolfs und eine Anwendung ist weg', async () => {
    const { change, view } = await aDruid();

    await change({ kind: 'transform', formId: WOLF });

    const { sheet, wildShape } = await view();
    const uses = sheet?.resources.find(({ pool }) => pool.id === 'druid.wildShape')?.remaining;
    expect([sheet?.armorClass, uses, wildShape?.active?.shape.hitPoints]).toEqual([
      12,
      1,
      { current: 11, maximum: 11 },
    ]);
  });

  it('Given eine verwandelte Druidin, When der Bogen geladen wird, Then kann sie nicht zaubern', async () => {
    const { change, view } = await aDruid();
    await change({ kind: 'transform', formId: WOLF });

    const { wildShape } = await view();

    expect(wildShape?.castingBlocked).toBe(true);
  });

  it('Given eine verwandelte Druidin, When sie sich zurückverwandelt, Then ist sie wieder in eigener Gestalt', async () => {
    const { change, view } = await aDruid();
    await change({ kind: 'transform', formId: WOLF });

    await change({ kind: 'revert' });

    const { sheet, wildShape } = await view();
    expect([wildShape?.active, sheet?.armorClass]).toEqual([null, 13]);
  });

  it('Given die SL erlaubt alle Kreaturen, When die Druidin im Abenteuer spielt, Then kann sie ein Kobold werden', async () => {
    const { bed, lyra, characterId, change, view } = await aDruid();
    const mira = bed.user('Mira');
    const campaignId = await bed.campaignLedBy(mira);
    await bed.join(campaignId, { invitedBy: mira, userId: lyra });
    await bed.assignToCampaign.execute({ actorId: lyra, characterId, campaignId });
    await bed.updateCampaignRules.execute({
      actorId: mira,
      campaignId,
      rules: { encumbrance: 'standard', wildShapeCreatures: 'anyCreature', hitPointVisibility: 'status' },
    });

    await change({ kind: 'transform', formId: KOBOLD });

    expect((await view()).wildShape?.active?.shape.name).toBe('Kobold');
  });

  it('Given eine Druidin der Stufe 1, When sie sich verwandeln will, Then kennt sie Tiergestalt noch nicht', async () => {
    const { change } = await aDruid(1);

    await expect(change({ kind: 'transform', formId: WOLF })).rejects.toThrow(new WildShapeError('unavailable'));
  });
});

describe('Zirkelgestalten', () => {
  it('Given ein Zirkel mit Zirkelgestalten, When die Druidin der Stufe 2 Gestalten sucht, Then steht auch der Braunbär mit HG 1 zur Wahl', async () => {
    const { view } = await aDruid(2, TEST_CIRCLE);

    const { wildShape } = await view();

    expect([wildShape?.limits.maxChallenge, wildShape?.options.map((option) => option.name)]).toEqual([
      1,
      ['Braunbär', 'Wolf'],
    ]);
  });
});

describe('Kampf-Tiergestalt', () => {
  it('Given ein verwundeter Wolf, When ein Platz des 1. Grades mit einer 6 eingesetzt wird, Then heilt der Wolf und der Platz ist weg', async () => {
    const { bed, lyra, characterId, change, view } = await aDruid(2, TEST_CIRCLE);
    const changeState = (stateChange: StateChange) =>
      bed.changeState.execute({ actorId: lyra, characterId, change: stateChange });
    await change({ kind: 'transform', formId: WOLF });
    await changeState({ kind: 'damage', amount: 8 });

    await changeState({ kind: 'slotHealing', poolId: 'spellSlot:1', rolled: 6 });

    const { character, sheet } = await view();
    const slots = sheet?.resources.find(({ pool }) => pool.id === 'spellSlot:1')?.remaining;
    expect([character.state.wildShape?.hitPoints?.current, slots]).toEqual([9, 2]);
  });

  it('Given ein Zirkel ohne Kampf-Tiergestalt, When ein Platz zum Heilen eingesetzt werden soll, Then wird abgelehnt', async () => {
    const { bed, lyra, characterId, change } = await aDruid();
    await change({ kind: 'transform', formId: WOLF });

    await expect(
      bed.changeState.execute({
        actorId: lyra,
        characterId,
        change: { kind: 'slotHealing', poolId: 'spellSlot:1', rolled: 6 },
      }),
    ).rejects.toThrow(new WildShapeError('unavailable'));
  });
});

describe('Zauber in Tiergestalt', () => {
  it('Given das Zaubern ist gesperrt, When ein Zauber gewirkt werden soll, Then wird das abgelehnt', () => {
    const cast = () =>
      applyStateChange(
        freshCharacterState(20),
        { kind: 'castSpell', spellId: '2014:feuerpfeil', poolId: null },
        {
          pools: [],
          spells: [],
          spellById: () => null,
          castingBlocked: true,
          characterId: 'elaria',
          rest: null,
          constitutionModifier: 0,
          slotHealing: null,
          summoner: null,
          ids: { next: () => 'unbenutzt' },
          monsters: [],
          features: [],
          casterSheet: null,
          inventory: EMPTY_INVENTORY,
          resolveItem: () => null,
          spellNamed: () => null,
        },
      );

    expect(cast).toThrow(new WildShapeError('noSpellcasting'));
  });
});
