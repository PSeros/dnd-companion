import {
  InvalidCastTargetsError,
  InvalidSpellSlotError,
  NO_ENTRY_MECHANICS,
  NotEnoughResourceError,
} from '@dnd/domain';
import { aFeature, aSpell, CHARACTER_CATALOG, CharacterTestbed } from '@dnd/testing';
import { describe, expect, it } from 'vitest';
import { CompendiumEntryNotFoundError } from '../errors';
import type { StateChange } from './stateChange';

const wizardFeature = (name: string, changes: Parameters<typeof aFeature>[0]) =>
  aFeature({ ...changes, name, kind: 'classFeature', origin: 'Magier', characterClass: 'wizard', level: 1 });

const SHARP_SHOT = wizardFeature('Probeschalter', {
  name: '',
  mechanics: {
    ...NO_ENTRY_MECHANICS,
    toggles: [{ changes: [{ kind: 'weaponBonus', attack: -2, damage: 4, when: 'rangedWeapon' }] }],
  },
});
const RALLY = wizardFeature('Probeanführer', {
  name: '',
  uses: { count: { kind: 'fixed', count: 1 }, recharge: 'shortRest' },
  mechanics: {
    ...NO_ENTRY_MECHANICS,
    actions: [
      {
        kind: 'temporaryHitPoints',
        targets: { allies: 2, perSlotAbove: 0 },
        amount: { perLevel: 1, ability: 'intelligence' },
      },
    ],
  },
});
const CURE_WOUNDS = aSpell({
  name: 'Wunden heilen',
  level: 1,
  classes: ['cleric'],
  mechanics: {
    ...NO_ENTRY_MECHANICS,
    actions: [{ kind: 'heal', targets: { allies: 1, perSlotAbove: 0 }, amount: 'entered' }],
  },
});
const GIFT = wizardFeature('Probegabe', {
  name: '',
  mechanics: {
    ...NO_ENTRY_MECHANICS,
    grants: {
      spells: [{ name: 'Wunden heilen', uses: 1, recharge: 'longRest' }],
      savingThrows: ['constitution'],
    },
  },
});
const RECOVERY_SHIELD = wizardFeature('Probeschild', {
  name: '',
  mechanics: {
    ...NO_ENTRY_MECHANICS,
    actions: [
      {
        kind: 'effect',
        targets: { allies: 1, perSlotAbove: 0, self: true },
        duration: { concentration: false, rounds: 10 },
        changes: [{ kind: 'stat', stat: 'armorClass', operation: 'add', value: 2 }],
      },
    ],
    cost: { pool: 'wizard.arcaneRecovery', amount: 1 },
  },
});
const RECOVERY_HANDS = wizardFeature('Probehände', {
  name: '',
  mechanics: {
    ...NO_ENTRY_MECHANICS,
    actions: [{ kind: 'heal', targets: { allies: 1, perSlotAbove: 0 }, amount: 'entered' }],
    cost: { pool: 'wizard.arcaneRecovery', amount: 'entered' },
  },
});
/** Wie Leben erhalten: 5 TP je Stufe, aufgeteilt, höchstens bis zur Hälfte */
const PRESERVE = wizardFeature('Probeleben', {
  name: '',
  mechanics: {
    ...NO_ENTRY_MECHANICS,
    actions: [
      {
        kind: 'heal',
        targets: { allies: 99, perSlotAbove: 0 },
        amount: 'entered',
        shared: { total: 0, perLevel: 5 },
        upToHalf: true,
      },
    ],
  },
});
/** Wie Massen-Heilung, nur kleiner */
const HEALING_FLOOD = aSpell({
  name: 'Probeflut',
  level: 1,
  classes: ['cleric'],
  mechanics: {
    ...NO_ENTRY_MECHANICS,
    actions: [{ kind: 'heal', targets: { allies: 99, perSlotAbove: 0 }, amount: 'entered', shared: { total: 4 } }],
  },
});
const FLOOD_GIFT = wizardFeature('Probequell', {
  name: '',
  effects: [
    {
      target: 'sheet',
      change: { kind: 'healingBonus', bonus: { base: 1, perSpellLevel: 1 } },
      when: null,
      per: null,
    },
  ],
  mechanics: {
    ...NO_ENTRY_MECHANICS,
    grants: { spells: [{ name: 'Probeflut', uses: 1, recharge: 'longRest' }], savingThrows: [] },
  },
});
const MAGE_ARMOR = aSpell({ name: 'Magierrüstung', level: 1 });
const SHIELD_OF_FAITH = aSpell({ name: 'Schild des Glaubens', level: 1, classes: ['cleric'] });
const DARKNESS = aSpell({ name: 'Dunkelheit', level: 2 });
const SLEEP = aSpell({ name: 'Schlaf', level: 1, classes: ['bard'] });
const grantsOf = (grants: Partial<(typeof NO_ENTRY_MECHANICS)['grants']>) => ({
  ...NO_ENTRY_MECHANICS,
  grants: { ...NO_ENTRY_MECHANICS.grants, ...grants },
});
const AT_WILL = wizardFeature('Probequelle', {
  name: '',
  mechanics: grantsOf({ spells: [{ name: 'Magierrüstung', uses: 'atWill', recharge: 'longRest' }] }),
});
const FROM_RECOVERY = wizardFeature('Probeglaube', {
  name: '',
  mechanics: grantsOf({
    spells: [{ name: 'Schild des Glaubens', uses: { resource: 'wizard.arcaneRecovery' }, recharge: 'longRest' }],
  }),
});
const LATER = wizardFeature('Probeerbe', {
  name: '',
  mechanics: grantsOf({ spells: [{ name: 'Dunkelheit', uses: 1, recharge: 'longRest', minLevel: 3 }] }),
});
const DOMAIN = wizardFeature('Probedomäne', {
  name: '',
  mechanics: grantsOf({ preparedSpells: [{ minLevel: 1, names: ['Schlaf'] }] }),
});
const FOREIGN = aFeature({ name: 'Fremd', kind: 'feat', origin: '', characterClass: null, level: null });

const TOGGLE_POOL = 'feature:';
const GIFT_POOL = `grant:${GIFT.id}:wunden-heilen`;

/** Lyra spielt die Magierin Elaria, Morn spielt Marik; beide sind im selben Abenteuer. */
async function aParty() {
  const bed = new CharacterTestbed({
    ...CHARACTER_CATALOG,
    spells: [
      ...(CHARACTER_CATALOG.spells ?? []),
      CURE_WOUNDS,
      HEALING_FLOOD,
      MAGE_ARMOR,
      SHIELD_OF_FAITH,
      DARKNESS,
      SLEEP,
    ],
    features: [
      ...(CHARACTER_CATALOG.features ?? []),
      SHARP_SHOT,
      RALLY,
      GIFT,
      RECOVERY_SHIELD,
      RECOVERY_HANDS,
      PRESERVE,
      FLOOD_GIFT,
      AT_WILL,
      FROM_RECOVERY,
      LATER,
      DOMAIN,
      FOREIGN,
    ],
  });
  const mira = bed.user('Mira');
  const lyra = bed.user('Lyra');
  const morn = bed.user('Morn');
  const campaignId = await bed.campaignLedBy(mira);
  await bed.join(campaignId, { invitedBy: mira, userId: lyra });
  await bed.join(campaignId, { invitedBy: mira, userId: morn });
  const elaria = await bed.characterOf(lyra, 'Elaria');
  const marik = await bed.characterOf(morn, 'Marik');
  await bed.assignToCampaign.execute({ actorId: lyra, characterId: elaria, campaignId });
  await bed.assignToCampaign.execute({ actorId: morn, characterId: marik, campaignId });
  const change = (next: StateChange) => bed.changeState.execute({ actorId: lyra, characterId: elaria, change: next });
  const changeMarik = (next: StateChange) =>
    bed.changeState.execute({ actorId: morn, characterId: marik, change: next });
  const view = () => bed.getCharacter.execute({ actorId: lyra, characterId: elaria });
  const marikState = async () =>
    (await bed.getCharacter.execute({ actorId: morn, characterId: marik })).character.state;
  return { bed, lyra, morn, elaria, marik, change, changeMarik, view, marikState };
}

const toggle: StateChange = { kind: 'toggleFeature', featureId: SHARP_SHOT.id, toggleIndex: 0 };

describe('Schalter', () => {
  it('Given ein Schalter aus, When er eingeschaltet wird, Then gilt der Waffenbonus und ein Zeichen erscheint', async () => {
    const { change, view } = await aParty();

    await change(toggle);

    const { character, sheet } = await view();
    expect([
      character.state.effects.map(({ name, source, casterName }) => [name, source, casterName]),
      sheet?.weaponEffects.filter(({ name }) => name === 'Probeschalter').map(({ attack, damage }) => [attack, damage]),
    ]).toEqual([[['Probeschalter', 'feature', undefined]], [[-2, 4]]]);
  });

  it('Given ein Schalter an, When er ausgeschaltet wird, Then ist die Wirkung weg', async () => {
    const { change, view } = await aParty();
    await change(toggle);

    await change(toggle);

    expect((await view()).character.state.effects).toEqual([]);
  });

  it('Given ein Merkmal, das der Charakter nicht hat, When es geschaltet wird, Then wird abgelehnt', async () => {
    const { change } = await aParty();

    await expect(change({ kind: 'toggleFeature', featureId: FOREIGN.id, toggleIndex: 0 })).rejects.toThrow(
      CompendiumEntryNotFoundError,
    );
  });

  it('Given einen unbekannten Schalter, When er geschaltet wird, Then wird abgelehnt', async () => {
    const { change } = await aParty();

    await expect(change({ kind: 'toggleFeature', featureId: SHARP_SHOT.id, toggleIndex: 3 })).rejects.toThrow(
      CompendiumEntryNotFoundError,
    );
  });
});

describe('Auslösen', () => {
  const rally = (...targetIds: string[]): StateChange => ({ kind: 'useFeature', featureId: RALLY.id, targetIds });

  it('Given Anwendungen, When ausgelöst wird, Then bekommen Ziele temporäre TP aus Stufe und Attribut', async () => {
    const { elaria, marik, change, view, marikState } = await aParty();

    await change(rally(elaria, marik));

    expect([(await view()).character.state.temporaryHitPoints, (await marikState()).temporaryHitPoints]).toEqual([
      4, 4,
    ]);
  });

  it('Given ein Auslösen, When es erfolgt ist, Then ist die Anwendung verbraucht', async () => {
    const { elaria, change, view } = await aParty();

    await change(rally(elaria));

    const { sheet } = await view();
    expect(sheet?.resources.find(({ pool }) => pool.id === `${TOGGLE_POOL}${RALLY.id}`)?.remaining).toBe(0);
  });

  it('Given keine Anwendung mehr, When ausgelöst wird, Then wird abgelehnt', async () => {
    const { elaria, change } = await aParty();
    await change(rally(elaria));

    await expect(change(rally(elaria))).rejects.toThrow(NotEnoughResourceError);
  });

  it('Given zu viele Ziele, When ausgelöst wird, Then wird abgelehnt', async () => {
    const { bed, lyra, elaria, marik, change, view } = await aParty();
    const thirdId = (await view()).character.id;
    await bed.characterOf(lyra, 'Thorek');

    await expect(change(rally(elaria, marik, thirdId))).rejects.toThrow(InvalidCastTargetsError);
  });

  it('Given ein Merkmal ohne Wirkung, When ausgelöst wird, Then wird abgelehnt', async () => {
    const { change } = await aParty();

    await expect(change({ kind: 'useFeature', featureId: FOREIGN.id })).rejects.toThrow(CompendiumEntryNotFoundError);
  });
});

describe('Auslösen mit Kosten aus einer Klassenressource', () => {
  const recoveryLeft = async (view: () => ReturnType<CharacterTestbed['getCharacter']['execute']>) =>
    (await view()).sheet?.resources.find(({ pool }) => pool.id === 'wizard.arcaneRecovery')?.remaining;

  it('Given ein Merkmal, das Arkane Erholung kostet, When es ausgelöst wird, Then ist der Punkt verbraucht', async () => {
    const { elaria, change, view } = await aParty();

    await change({ kind: 'useFeature', featureId: RECOVERY_SHIELD.id, targetIds: [elaria] });

    expect(await recoveryLeft(view)).toBe(0);
  });

  it('Given Kosten nach eingetippter Heilung, When 2 TP mit nur einem Punkt geheilt werden sollen, Then wird abgelehnt', async () => {
    const { elaria, change } = await aParty();

    await expect(
      change({ kind: 'useFeature', featureId: RECOVERY_HANDS.id, targetIds: [elaria], healing: 2 }),
    ).rejects.toThrow(NotEnoughResourceError);
  });

  it('Given Kosten nach eingetippter Heilung, When 1 TP geheilt wird, Then kostet es einen Punkt', async () => {
    const { elaria, change, view } = await aParty();

    await change({ kind: 'useFeature', featureId: RECOVERY_HANDS.id, targetIds: [elaria], healing: 1 });

    expect(await recoveryLeft(view)).toBe(0);
  });
});

describe('Heilung zum Aufteilen', () => {
  const preserve = (...healingShares: { readonly targetId: string; readonly amount: number }[]): StateChange => ({
    kind: 'useFeature',
    featureId: PRESERVE.id,
    targetIds: healingShares.map(({ targetId }) => targetId),
    healingShares,
  });

  /** Beide liegen bei 0 TP. */
  async function aDownedParty() {
    const party = await aParty();
    await party.change({ kind: 'damage', amount: 10 });
    await party.changeMarik({ kind: 'damage', amount: 10 });
    return party;
  }

  it('Given Stufe 1, When 5 TP aufgeteilt werden, Then bekommt jeder seinen Anteil', async () => {
    const { elaria, marik, change, view, marikState } = await aDownedParty();
    const before = (await view()).character.state.hitPoints;

    await change(preserve({ targetId: elaria, amount: 1 }, { targetId: marik, amount: 3 }));

    expect([before, (await view()).character.state.hitPoints, (await marikState()).hitPoints]).toEqual([0, 1, 3]);
  });

  it('Given Stufe 1, When 6 TP verteilt werden, Then wird abgelehnt', async () => {
    const { elaria, marik, change } = await aDownedParty();

    await expect(change(preserve({ targetId: elaria, amount: 3 }, { targetId: marik, amount: 3 }))).rejects.toThrow(
      InvalidCastTargetsError,
    );
  });

  it('Given Marik bei 0 TP, When mehr auf ihn geht als bis zur Hälfte fehlt, Then verfällt der Rest', async () => {
    const { marik, change, marikState } = await aDownedParty();

    await change(preserve({ targetId: marik, amount: 5 }));

    expect((await marikState()).hitPoints).toBe(3);
  });

  it('Given ein Zauber mit Vorrat und ein Heilbonus, Then bekommt jedes Ziel den Bonus zusätzlich', async () => {
    const { elaria, marik, change, view, marikState } = await aDownedParty();
    const healingShares = [
      { targetId: elaria, amount: 1 },
      { targetId: marik, amount: 3 },
    ];

    await change({
      kind: 'castSpell',
      spellId: HEALING_FLOOD.id,
      poolId: `grant:${FLOOD_GIFT.id}:probeflut`,
      targetIds: [elaria, marik],
      healingShares,
    });

    expect([(await view()).character.state.hitPoints, (await marikState()).hitPoints]).toEqual([3, 5]);
  });

  it('Given ein Betrag für alle statt Anteilen, Then wird abgelehnt', async () => {
    const { elaria, change } = await aDownedParty();

    await expect(
      change({ kind: 'useFeature', featureId: PRESERVE.id, targetIds: [elaria], healing: 3 }),
    ).rejects.toThrow(InvalidCastTargetsError);
  });
});

describe('Gewährtes', () => {
  const castGranted = (...targetIds: string[]): StateChange => ({
    kind: 'castSpell',
    spellId: CURE_WOUNDS.id,
    poolId: GIFT_POOL,
    targetIds,
    healing: 3,
  });

  it('Given eine gewährte Übung, When der Bogen berechnet wird, Then ist der Rettungswurf geübt', async () => {
    const { view } = await aParty();

    expect((await view()).sheet?.savingThrows.constitution.proficiency).toBe('proficient');
  });

  it('Given ein gewährter Zauber, When der Bogen berechnet wird, Then gibt es seinen Vorrat', async () => {
    const { view } = await aParty();

    const value = (await view()).sheet?.resources.find(({ pool }) => pool.id === GIFT_POOL);

    expect([value?.pool.kind === 'feature' ? value.pool.name : null, value?.remaining]).toEqual(['Wunden heilen', 1]);
  });

  it('Given ein gewährter Zauber, When er auf Marik gewirkt wird, Then heilt er ohne Zauberplatz', async () => {
    const { marik, change, changeMarik, marikState, view } = await aParty();
    await changeMarik({ kind: 'damage', amount: 5 });

    await change(castGranted(marik));

    const { sheet } = await view();
    expect([
      (await marikState()).hitPoints,
      sheet?.resources.find(({ pool }) => pool.id === 'spellSlot:1')?.remaining,
      sheet?.resources.find(({ pool }) => pool.id === GIFT_POOL)?.remaining,
    ]).toEqual([5, 2, 0]);
  });

  it('Given der Vorrat ist leer, When gewirkt wird, Then wird abgelehnt', async () => {
    const { marik, change } = await aParty();
    await change(castGranted(marik));

    await expect(change(castGranted(marik))).rejects.toThrow(NotEnoughResourceError);
  });

  it('Given ein Merkmals-Vorrat ohne Gewährung, When ein Zauber damit gewirkt wird, Then wird abgelehnt', async () => {
    const { change } = await aParty();

    await expect(
      change({ kind: 'castSpell', spellId: CURE_WOUNDS.id, poolId: `${TOGGLE_POOL}${RALLY.id}` }),
    ).rejects.toThrow(InvalidSpellSlotError);
  });
});

describe('Gewährte Zauber: beliebig oft, aus Klassenressource, ab Stufe, immer vorbereitet', () => {
  const remaining = async (view: () => ReturnType<CharacterTestbed['getCharacter']['execute']>, poolId: string) =>
    (await view()).sheet?.resources.find(({ pool }) => pool.id === poolId)?.remaining;

  it('Given Magierrüstung beliebig oft, When sie zweimal ohne Platz gewirkt wird, Then bleiben die Plätze voll', async () => {
    const { change, view } = await aParty();
    const cast: StateChange = { kind: 'castSpell', spellId: MAGE_ARMOR.id, poolId: null };

    await change(cast);
    await change(cast);

    expect(await remaining(view, 'spellSlot:1')).toBe(2);
  });

  it('Given ein Zauber aus Arkaner Erholung, When er gewirkt wird, Then kostet er deren Punkt statt eines Platzes', async () => {
    const { change, view } = await aParty();

    await change({ kind: 'castSpell', spellId: SHIELD_OF_FAITH.id, poolId: 'wizard.arcaneRecovery' });

    expect([await remaining(view, 'wizard.arcaneRecovery'), await remaining(view, 'spellSlot:1')]).toEqual([0, 2]);
  });

  it('Given ein Zauber ab Stufe 3, When die Magierin Stufe 1 hat, Then gibt es seinen Vorrat noch nicht', async () => {
    const { view } = await aParty();

    expect(await remaining(view, `grant:${LATER.id}:dunkelheit`)).toBeUndefined();
  });

  it('Given ein immer vorbereiteter Zauber, When er mit einem Platz gewirkt wird, Then kostet er den Platz', async () => {
    const { change, view } = await aParty();

    await change({ kind: 'castSpell', spellId: SLEEP.id, poolId: 'spellSlot:1' });

    expect(await remaining(view, 'spellSlot:1')).toBe(1);
  });

  it('Given ein immer vorbereiteter Zauber, Then steht er in der Zauberliste der Klasse', async () => {
    const { view } = await aParty();

    const entry = (await view()).spells.entries.find(({ entry: candidate }) => candidate.spell.id === SLEEP.id);

    expect([entry?.entry.alwaysPrepared, entry?.grantedBy]).toEqual([true, 'Probedomäne']);
  });
});
