import { describe, expect, it } from 'vitest';
import { type PackFile, parseContentPack } from './parseContentPack';

const MANIFEST_2024 = 'name: Unser Buch\nedition: 2024\n';

function aPack(files: readonly PackFile[], manifest = MANIFEST_2024) {
  return parseContentPack({ name: 'Unser Buch', manifest, files });
}

const file = (path: string, ...lines: string[]): PackFile => ({ path, text: lines.join('\n') });

const SPELL = file(
  'zauber/funkenregen.md',
  '---',
  'type: spell',
  'name: Funkenregen',
  'level: 2',
  'school: evocation',
  'classes: [sorcerer, wizard]',
  'castingTime: Aktion',
  'range: 18 Meter',
  'components: V, G, M (ein Feuerstein)',
  'duration: Konzentration, bis zu 1 Minute',
  '---',
  'Funken regnen herab.',
);

const BEAST = [
  'Mittelgroßes Tier, gesinnungslos',
  '',
  'Rüstungsklasse 15 (natürliche Rüstung)',
  '',
  'Trefferpunkte 20 (3W8)',
  '',
  'Bewegungsrate 12 m, Klettern 12 m',
  '',
  'STR GES KON INT WEI CHA',
  '',
  '14 (+2) 14 (+2) 15 (+2) 8 (−1) 14 (+2) 11 (+0)',
  '',
  'Sinne Dunkelsicht 18 m, Passive Wahrnehmung 12',
  '',
  'Sprachen −',
  '',
  'Herausforderungsgrad 0 (0 EP)',
  '',
  '**Aktionen**',
  '',
  '**Biss:** Nahkampfwaffenangriff: +4 auf Treffer, Reichweite 1,5 m, ein Ziel. Treffer: 8 (1W8+4) Hiebschaden.',
];

describe('Wertekästen', () => {
  it('Given ein Wertekasten wie im SRD, When das Paket gelesen wird, Then steht er mit Werten und Angriff da', () => {
    const pack = aPack([file('wertekaesten/x.md', '---', 'type: monster', 'name: Nebelwolf', '---', ...BEAST)]);

    expect(pack.monsters[0]?.entry).toMatchObject({
      id: '2024:nebelwolf',
      type: 'beast',
      armorClass: 15,
      hitPoints: 20,
      speeds: { walk: 12, climb: 12 },
      actions: [{ name: 'Biss', attack: { attackBonus: 4, damage: [{ average: 8, dice: '1W8+4' }] } }],
    });
  });

  it('Given ein mitwachsendes Wesen, When das Paket gelesen wird, Then kennt es Klasse und TP je Stufe', () => {
    const scaling = 'scaling: { class: ranger, hitPoints: 5, hitPointsPerLevel: 5 }';
    const pack = aPack([file('x.md', '---', 'type: monster', 'name: Nebelwolf', scaling, '---', ...BEAST)]);

    expect(pack.monsters[0]?.entry.scaling).toEqual({
      characterClass: 'ranger',
      hitPoints: 5,
      hitPointsPerLevel: 5,
    });
  });

  it('Given ein Wertekasten ohne Pflichtangaben, When das Paket gelesen wird, Then wird die Datei gemeldet', () => {
    const pack = aPack([file('x.md', '---', 'type: monster', 'name: Nebelwolf', '---', 'Nur Text.')]);

    expect([pack.monsters, pack.problems.map((problem) => problem.file)]).toEqual([[], ['Unser Buch/x.md']]);
  });
});

describe('parseContentPack', () => {
  it('Given eingetippte Heilung mit roll, When das Paket gelesen wird, Then weiß der Dialog, was zu würfeln ist', () => {
    const action =
      '  - { targets: { allies: 1 }, heal: entered, roll: { diceByLevel: { 7: 2W8, 1: 1W8 }, ability: wisdom } }';
    const pack = aPack([file('x.md', '---', 'type: feat', 'name: X', 'actions:', action, '---', 'Text.')]);

    expect(pack.features[0]?.entry.mechanics.actions[0]).toMatchObject({
      roll: {
        diceByLevel: [
          [1, '1W8'],
          [7, '2W8'],
        ],
        ability: 'wisdom',
      },
    });
  });

  it('Given ein Zauber mit Wirkung auf Ziele, When das Paket gelesen wird, Then trägt er die Mechanik', () => {
    const pack = aPack([
      file(
        'zauber/x.md',
        '---',
        'type: spell',
        'name: Probesegen',
        'level: 1',
        'school: enchantment',
        'castingTime: 1 Aktion',
        'range: 9 m',
        'components: V',
        'duration: Konzentration, bis zu 1 Minute',
        'actions:',
        '  - targets: { allies: 3, perSlotAbove: 1 }',
        '    duration: { concentration: true, rounds: 10 }',
        '    apply: { attackRolls: 1W4, armorClass: 2 }',
        '---',
        'Text.',
      ),
    ]);

    expect(pack.spells[0]?.entry.mechanics.actions).toEqual([
      {
        kind: 'effect',
        targets: { allies: 3, perSlotAbove: 1 },
        duration: { concentration: true, rounds: 10 },
        changes: [
          { kind: 'd20Dice', scope: { test: 'attackRoll' }, dice: '1W4' },
          { kind: 'stat', stat: 'armorClass', operation: 'add', value: 2 },
        ],
      },
    ]);
  });

  it('Given Heilung und Beschwörung, When das Paket gelesen wird, Then werden sie zu Wirkungsarten', () => {
    const pack = aPack([
      file(
        'talente/x.md',
        '---',
        'type: feat',
        'name: Probetalent',
        'actions:',
        '  - targets: { allies: 1 }',
        '    heal: entered',
        '  - summon: { creatures: [Eule, Katze], count: 1, exclusive: true }',
        '  - targets: { allies: 6 }',
        '    temporaryHitPoints: { perLevel: 1, ability: charisma }',
        '---',
        'Text.',
      ),
    ]);

    expect(pack.features[0]?.entry.mechanics.actions).toEqual([
      { kind: 'heal', targets: { allies: 1, perSlotAbove: 0 }, amount: 'entered' },
      { kind: 'summon', creatures: ['Eule', 'Katze'], count: 1, exclusive: true },
      {
        kind: 'temporaryHitPoints',
        targets: { allies: 6, perSlotAbove: 0 },
        amount: { perLevel: 1, ability: 'charisma' },
      },
    ]);
  });

  it('Given ein Zauber nur auf sich mit festen temporären TP je Grad und gebundenem Zeichen, When das Paket gelesen wird, Then trägt er alles', () => {
    const pack = aPack([
      file(
        'zauber/x.md',
        '---',
        'type: spell',
        'name: Probefrost',
        'level: 1',
        'school: abjuration',
        'castingTime: 1 Aktion',
        'range: Selbst',
        'components: V',
        'duration: 1 Stunde',
        'actions:',
        '  - targets: { self: true }',
        '    temporaryHitPoints: { perLevel: 0, base: 5, perSlotAbove: 5 }',
        '  - targets: { self: true }',
        '    duration: { whileTemporaryHitPoints: true }',
        '    apply: {}',
        '---',
        'Text.',
      ),
    ]);

    expect(pack.spells[0]?.entry.mechanics.actions).toEqual([
      {
        kind: 'temporaryHitPoints',
        targets: { allies: 1, perSlotAbove: 0, self: true },
        amount: { perLevel: 0, ability: null, base: 5, perSlotAbove: 5 },
      },
      {
        kind: 'effect',
        targets: { allies: 1, perSlotAbove: 0, self: true },
        duration: { concentration: false, rounds: null, whileTemporaryHitPoints: true },
        changes: [],
      },
    ]);
  });

  it('Given Wahl, Zustand, Bewegung, Waffenwürfel und Rast-Ende, When das Paket gelesen wird, Then stehen sie in der Wirkung', () => {
    const pack = aPack([
      file(
        'talente/x.md',
        '---',
        'type: feat',
        'name: Probetalent',
        'actions:',
        '  - targets: { allies: any }',
        '    duration: { endsOnRest: longRest }',
        '    apply: { condition: invisible, fly: 18, climb: walking, weaponDice: { dice: 1W4, type: radiant } }',
        '    variants:',
        '      - { name: Feuer, apply: { resistance: fire } }',
        '      - { name: Kälte, apply: { resistance: cold } }',
        '    higherSlots: [{ minSlot: 4, apply: { armorClass: 2 } }]',
        '---',
        'Text.',
      ),
    ]);

    expect(pack.features[0]?.entry.mechanics.actions).toEqual([
      {
        kind: 'effect',
        targets: { allies: 99, perSlotAbove: 0 },
        duration: { concentration: false, rounds: null, endsOnRest: 'longRest' },
        condition: 'invisible',
        changes: [
          { kind: 'movement', mode: 'fly', value: 18 },
          { kind: 'movement', mode: 'climb', value: 'walking' },
          { kind: 'weaponDamageDice', dice: '1W4', damageType: 'radiant' },
        ],
        variants: [
          { name: 'Feuer', changes: [{ kind: 'damageDefense', defense: 'resistance', damageType: 'fire' }] },
          { name: 'Kälte', changes: [{ kind: 'damageDefense', defense: 'resistance', damageType: 'cold' }] },
        ],
        higherSlots: [{ minSlot: 4, changes: [{ kind: 'stat', stat: 'armorClass', operation: 'add', value: 2 }] }],
      },
    ]);
  });

  it('Given Zustände beenden, feste Heilung je Grad, eingetippte temporäre TP und mehr Wesen je Grad, When das Paket gelesen wird, Then werden sie zu Wirkungsarten', () => {
    const pack = aPack([
      file(
        'talente/x.md',
        '---',
        'type: feat',
        'name: Probetalent',
        'actions:',
        '  - targets: { allies: 1 }',
        '    cure: { conditions: [blinded, poisoned], pick: one }',
        '  - targets: { allies: 1 }',
        '    heal: { amount: 70, perSlotAbove: 10 }',
        '  - targets: { self: true }',
        '    temporaryHitPoints: entered',
        '  - summon: { creatures: [Skelett], perSlotAbove: 2 }',
        '---',
        'Text.',
      ),
    ]);

    expect(pack.features[0]?.entry.mechanics.actions).toEqual([
      {
        kind: 'removeConditions',
        targets: { allies: 1, perSlotAbove: 0 },
        conditions: ['blinded', 'poisoned'],
        pick: 'one',
      },
      { kind: 'heal', targets: { allies: 1, perSlotAbove: 0 }, amount: 70, perSlotAbove: 10 },
      { kind: 'temporaryHitPoints', targets: { allies: 1, perSlotAbove: 0, self: true }, amount: 'entered' },
      { kind: 'summon', creatures: ['Skelett'], count: 1, exclusive: false, perSlotAbove: 2 },
    ]);
  });

  it('Given eine Wirkung ohne Werte, When das Paket gelesen wird, Then ist sie ein Zeichen ohne Änderungen', () => {
    const pack = aPack([
      file(
        'talente/x.md',
        '---',
        'type: feat',
        'name: Probetalent',
        'actions: [{ targets: { allies: 1 }, duration: { rounds: 10 }, apply: {} }]',
        '---',
        'Text.',
      ),
    ]);

    expect(pack.features[0]?.entry.mechanics.actions[0]).toMatchObject({ kind: 'effect', changes: [] });
  });

  it('Given Schalter und Gewährtes, When das Paket gelesen wird, Then stehen sie in der Mechanik', () => {
    const pack = aPack([
      file(
        'talente/x.md',
        '---',
        'type: feat',
        'name: Probetalent',
        'toggles:',
        '  - { weaponAttack: -2, weaponDamage: 4, when: rangedWeapon }',
        'grants:',
        '  spells: [{ name: Wunden heilen, uses: 1, recharge: longRest }]',
        '  savingThrows: [constitution]',
        '---',
        'Text.',
      ),
    ]);

    const mechanics = pack.features[0]?.entry.mechanics;
    expect([mechanics?.toggles, mechanics?.grants]).toEqual([
      [{ changes: [{ kind: 'weaponBonus', attack: -2, damage: 4, when: 'rangedWeapon' }] }],
      { spells: [{ name: 'Wunden heilen', uses: 1, recharge: 'longRest' }], savingThrows: ['constitution'] },
    ]);
  });

  it('Given Sinne, Vorteil gegen Gift, halbe Übung und Werte nach Stufe, When das Paket gelesen wird, Then stehen sie als passive Wirkungen da', () => {
    const pack = aPack([
      file(
        'spezies/x.md',
        '---',
        'type: speciesTrait',
        'name: Probeblut',
        'origin: Probevolk',
        'effects:',
        '  - darkvision: 18',
        '  - advantage: { test: savingThrow, against: poison }',
        '  - conditionImmunity: poisoned',
        '  - halfProficiency: { test: abilityCheck, ability: strength, rounding: up }',
        '  - minimumRoll: { value: 10, test: abilityCheck, proficientOnly: true }',
        '  - criticalRange: 19',
        '  - healingBonus: { base: 2, perSpellLevel: 1 }',
        '  - maximumHealing: true',
        '  - climb: walking',
        '  - weaponDice: { dice: 1W8, type: radiant }',
        '    when: meleeWeapon',
        '  - speed: { steps: { 2: 3, 6: 4.5 } }',
        '    when: noArmorNoShield',
        '  - savingThrows: { ability: charisma, minimum: 1 }',
        '---',
        'Text.',
      ),
    ]);

    const sheet = (change: object, extra: object = {}) => ({
      target: 'sheet',
      change,
      when: null,
      per: null,
      ...extra,
    });
    expect(pack.features[0]?.entry.effects).toEqual([
      sheet({ kind: 'sense', sense: 'darkvision', value: 18 }),
      sheet({ kind: 'rollMode', scope: { test: 'savingThrow', against: 'poison' }, mode: 'advantage' }),
      sheet({ kind: 'conditionImmunity', condition: 'poisoned' }),
      sheet({ kind: 'halfProficiency', scope: { test: 'abilityCheck', ability: 'strength' }, rounding: 'up' }),
      sheet({ kind: 'minimumRoll', scope: { test: 'abilityCheck' }, value: 10, proficientOnly: true }),
      sheet({ kind: 'criticalRange', minimum: 19 }),
      sheet({ kind: 'healingBonus', bonus: { base: 2, perSpellLevel: 1 } }),
      sheet({ kind: 'maximumHealing' }),
      sheet({ kind: 'movement', mode: 'climb', value: 'walking' }),
      sheet({ kind: 'weaponDamageDice', dice: '1W8', damageType: 'radiant', when: 'meleeWeapon' }),
      {
        ...sheet(
          { kind: 'stat', stat: 'speed', operation: 'add', value: 0 },
          {
            scale: {
              kind: 'steps',
              steps: [
                [2, 3],
                [6, 4.5],
              ],
            },
          },
        ),
        when: 'noArmorNoShield',
      },
      sheet(
        { kind: 'd20Bonus', scope: { test: 'savingThrow' }, amount: 0 },
        { scale: { kind: 'abilityModifier', ability: 'charisma', minimum: 1 } },
      ),
    ]);
  });

  it('Given Kampfrausch mit Kosten, Schaden nach Stufe und Schalter, When das Paket gelesen wird, Then trägt er alles', () => {
    const pack = aPack([
      file(
        'klassen/x.md',
        '---',
        'type: classFeature',
        'name: Proberausch',
        'origin: Barbar',
        'class: barbarian',
        'cost: { pool: barbarian.rage, amount: 1 }',
        'actions:',
        '  - targets: { self: true }',
        '    duration: { rounds: 10 }',
        '    apply:',
        '      resistance: [bludgeoning, piercing]',
        '      advantage: { test: savingThrow, ability: strength }',
        '      weapon: { damage: { steps: { 1: 2, 9: 3 } }, when: strengthMeleeWeapon }',
        'toggles:',
        '  - { apply: { conditionImmunity: [charmed, frightened] } }',
        '---',
        'Text.',
      ),
    ]);

    const mechanics = pack.features[0]?.entry.mechanics;
    expect(mechanics).toEqual({
      actions: [
        {
          kind: 'effect',
          targets: { allies: 1, perSlotAbove: 0, self: true },
          duration: { concentration: false, rounds: 10 },
          changes: [
            { kind: 'damageDefense', defense: 'resistance', damageType: 'bludgeoning' },
            { kind: 'damageDefense', defense: 'resistance', damageType: 'piercing' },
            { kind: 'rollMode', scope: { test: 'savingThrow', ability: 'strength' }, mode: 'advantage' },
          ],
          scaled: [
            {
              change: { kind: 'weaponBonus', attack: 0, damage: 0, when: 'strengthMeleeWeapon' },
              value: {
                kind: 'steps',
                steps: [
                  [1, 2],
                  [9, 3],
                ],
              },
            },
          ],
        },
      ],
      toggles: [
        {
          changes: [
            { kind: 'conditionImmunity', condition: 'charmed' },
            { kind: 'conditionImmunity', condition: 'frightened' },
          ],
        },
      ],
      grants: { spells: [], savingThrows: [] },
      cost: { pool: 'barbarian.rage', amount: 1 },
    });
  });

  it('Given Zauber beliebig oft, ab Stufe, aus einer Ressource, immer vorbereitete Zauber und Fertigkeiten, When das Paket gelesen wird, Then stehen sie im Gewährten', () => {
    const pack = aPack([
      file(
        'unterklassen/x.md',
        '---',
        'type: subclassFeature',
        'name: Probeschwur',
        'origin: Schwur der Probe',
        'class: paladin',
        'choice: { skills: [nature, survival], count: 1 }',
        'grants:',
        '  spells:',
        '    - { name: Magierhand, uses: atWill }',
        '    - { name: Schweben, uses: proficiencyBonus, minLevel: 3 }',
        '    - { name: Vertrauten finden, uses: { resource: druid.wildShape } }',
        '  preparedSpells: { 5: [Nebelschritt], 3: [Segnen, Verderben] }',
        '  skills: [athletics]',
        '---',
        'Text.',
      ),
    ]);

    const { entry } = pack.features[0] ?? {};
    expect([entry?.choice?.source, entry?.mechanics.grants]).toEqual([
      { kind: 'skills', from: ['nature', 'survival'] },
      {
        spells: [
          { name: 'Magierhand', uses: 'atWill', recharge: 'longRest' },
          { name: 'Schweben', uses: 'proficiencyBonus', recharge: 'longRest', minLevel: 3 },
          { name: 'Vertrauten finden', uses: { resource: 'druid.wildShape' }, recharge: 'longRest' },
        ],
        savingThrows: [],
        preparedSpells: [
          { minLevel: 3, names: ['Segnen', 'Verderben'] },
          { minLevel: 5, names: ['Nebelschritt'] },
        ],
        skills: ['athletics'],
      },
    ]);
  });

  it('Given eine Wahl des Rettungswurfs, When das Paket gelesen wird, Then steht sie als Wahl aus allen Attributen da', () => {
    const pack = aPack([
      file(
        'talente/x.md',
        '---',
        'type: feat',
        'name: Probezäh',
        'choice: { savingThrows: any, count: 1 }',
        '---',
        'Text.',
      ),
    ]);

    expect(pack.features[0]?.entry.choice).toEqual({
      source: { kind: 'savingThrows', from: null },
      count: { kind: 'fixed', count: 1 },
      swappable: false,
    });
  });

  it('Given eine Zauberwahl ohne Attribut, When das Paket gelesen wird, Then gilt das Attribut der Liste', () => {
    const pack = aPack([
      file(
        'talente/x.md',
        '---',
        'type: feat',
        'name: Probezauberer',
        'choice: { spells: { lists: [bard, wizard], cantrips: 2, spells: 1 } }',
        '---',
        'Text.',
      ),
    ]);

    expect(pack.features[0]?.entry.choice?.source).toEqual({
      kind: 'spells',
      lists: ['bard', 'wizard'],
      abilities: null,
      cantrips: 2,
      spells: 1,
      spellLevel: 1,
    });
  });

  it('Given eine Optionswahl ohne Anzahl, When das Paket gelesen wird, Then meldet es das', () => {
    const pack = aPack([
      file('talente/x.md', '---', 'type: feat', 'name: Probestil', 'choice: { from: Kampfstil }', '---', 'Text.'),
    ]);

    expect(pack.problems[0]?.message).toContain('count fehlt');
  });

  it('Given ein Halbtalent mit zwei Attributen, When das Paket gelesen wird, Then darf es eins davon erhöhen', () => {
    const pack = aPack([
      file(
        'talente/x.md',
        '---',
        'type: feat',
        'name: Probeathlet',
        'abilityIncrease: [strength, dexterity]',
        '---',
        'Text.',
      ),
    ]);

    expect(pack.features[0]?.entry.abilityIncrease).toEqual(['strength', 'dexterity']);
  });

  it('Given ein Halbtalent mit beliebigem Attribut, When das Paket gelesen wird, Then darf es jedes erhöhen', () => {
    const pack = aPack([
      file('talente/x.md', '---', 'type: feat', 'name: Probe', 'abilityIncrease: any', '---', 'Text.'),
    ]);

    expect(pack.features[0]?.entry.abilityIncrease).toEqual([
      'strength',
      'dexterity',
      'constitution',
      'intelligence',
      'wisdom',
      'charisma',
    ]);
  });

  it('Given ein Talent ohne Erhöhung, When das Paket gelesen wird, Then erhöht es kein Attribut', () => {
    const pack = aPack([file('talente/x.md', '---', 'type: feat', 'name: Probe', '---', 'Text.')]);

    expect(pack.features[0]?.entry.abilityIncrease).toEqual([]);
  });

  it('Given ein Wert nach Stufe in einem Schalter, When das Paket gelesen wird, Then ist das ein Problem', () => {
    const pack = aPack([
      file(
        'talente/x.md',
        '---',
        'type: feat',
        'name: Probeschalter',
        'toggles:',
        '  - { apply: { armorClass: { steps: { 1: 1, 5: 2 } } } }',
        '---',
        'Text.',
      ),
    ]);

    expect([pack.features.length, pack.problems.length]).toEqual([0, 1]);
  });

  it('Given eine Wirkung ohne Ziele, When das Paket gelesen wird, Then ist das ein Problem', () => {
    const pack = aPack([
      file('talente/x.md', '---', 'type: feat', 'name: X', 'actions: [{ heal: entered }]', '---', 'Text.'),
    ]);

    expect(pack.problems).toHaveLength(1);
  });

  it('Given Heilung und Beschwörung in einer Wirkung, When das Paket gelesen wird, Then ist das ein Problem', () => {
    const pack = aPack([
      file(
        'talente/x.md',
        '---',
        'type: feat',
        'name: X',
        'actions: [{ targets: { allies: 1 }, heal: 3, summon: { creatures: [Eule] } }]',
        '---',
        'Text.',
      ),
    ]);

    expect(pack.problems).toHaveLength(1);
  });

  it('beschreibt das Paket mit Kennung aus dem Ordnernamen', () => {
    expect(aPack([]).pack).toEqual({
      id: 'unser-buch',
      source: 'pack:unser-buch',
      name: 'Unser Buch',
      edition: '2024',
    });
  });

  it('liest einen Zauber und leitet die Konzentration aus der Wirkungsdauer ab', () => {
    expect(aPack([SPELL]).spells[0]?.entry).toMatchObject({
      id: '2024:funkenregen',
      slug: 'funkenregen',
      source: 'pack:unser-buch',
      edition: '2024',
      concentration: true,
      ritual: false,
      components: { verbal: true, somatic: true, material: 'ein Feuerstein' },
      classes: ['sorcerer', 'wizard'],
      description: 'Funken regnen herab.',
      higherLevels: null,
    });
  });

  it('liest ein Unterklassenmerkmal mit Klasse und Gruppe', () => {
    const pack = aPack([
      file(
        'unterklassen/sturm.md',
        '---',
        'type: subclassFeature',
        'name: Sturmzorn',
        'origin: Domäne des Sturms',
        'class: cleric',
        'level: 1',
        '---',
        'Blitz und Donner.',
      ),
    ]);

    expect(pack.features[0]?.entry).toMatchObject({
      slug: 'domaene-des-sturms-sturmzorn',
      kind: 'subclassFeature',
      origin: 'Domäne des Sturms',
      characterClass: 'cleric',
      level: 1,
    });
  });

  it('ordnet ein Volksmerkmal seinem Volk zu, wenn keines angegeben ist', () => {
    const pack = aPack([
      file('spezies/fee.md', '---', 'type: speciesTrait', 'name: Feenflug', 'origin: Fee', '---', 'Du fliegst.'),
    ]);

    expect(pack.features[0]?.entry).toMatchObject({ origin: 'Fee', species: 'Fee' });
  });

  it('liest Wahl, Wirkung und Anwendungen einer Fähigkeit', () => {
    const pack = aPack(
      [
        file(
          'klassen/paladin/kampfstil.md',
          '---',
          'type: classFeature',
          'name: Kampfstil',
          'origin: Paladin',
          'class: paladin',
          'level: 2',
          'choice: { from: Kampfstil, names: [Duellieren, Verteidigung], count: 1 }',
          '---',
          'Wähle einen Kampfstil.',
        ),
        file(
          'klassen/kampfstil/verteidigung.md',
          '---',
          'type: classFeature',
          'name: Verteidigung',
          'origin: Kampfstil',
          'class: fighter',
          'effects: [{ armorClass: 1, when: wearingArmor }]',
          '---',
          '+1 RK in Rüstung.',
        ),
        file(
          'spezies/shadar-kai/segen.md',
          '---',
          'type: speciesTrait',
          'name: Segen der Rabenkönigin',
          'origin: Shadar-kai',
          'species: Elf',
          'uses: { count: proficiencyBonus, recharge: longRest }',
          '---',
          'Teleport.',
        ),
      ],
      'name: Alt\nedition: 2014',
    );

    expect(pack.features.map(({ entry }) => [entry.choice, entry.effects, entry.uses])).toEqual([
      [
        {
          source: { kind: 'options', origin: 'Kampfstil', names: ['Duellieren', 'Verteidigung'] },
          count: { kind: 'fixed', count: 1 },
          swappable: false,
        },
        [],
        null,
      ],
      [
        null,
        [
          {
            target: 'sheet',
            change: { kind: 'stat', stat: 'armorClass', operation: 'add', value: 1 },
            when: 'wearingArmor',
            per: null,
          },
        ],
        null,
      ],
      [null, [], { count: { kind: 'proficiencyBonus' }, recharge: 'longRest' }],
    ]);
  });

  it('liest eine Anzahl nach Stufen und meldet eine Waffenwirkung ohne Waffenbedingung', () => {
    const pack = aPack([
      file(
        'klassen/metamagie.md',
        '---',
        'type: classFeature',
        'name: Metamagie',
        'origin: Zauberer',
        'class: sorcerer',
        'choice: { from: Metamagie, count: { steps: { 10: 3, 3: 2 } } }',
        '---',
        'Wähle.',
      ),
      file('talente/x.md', '---', 'type: feat', 'name: X', 'effects: [{ weaponAttack: 2 }]', '---', 'Text.'),
    ]);

    expect([pack.features[0]?.entry.choice?.count, pack.problems.length]).toEqual([
      {
        kind: 'steps',
        steps: [
          [3, 2],
          [10, 3],
        ],
      },
      1,
    ]);
  });

  it('liest die Wirkungen eines Zirkels auf die Tiergestalt', () => {
    const pack = aPack(
      [
        file(
          'unterklassen/zirkel-der-probe/probegestalten.md',
          '---',
          'type: subclassFeature',
          'name: Probegestalten',
          'origin: Zirkel der Probe',
          'class: druid',
          'level: 2',
          'effects:',
          '  - wildShape: { maxChallenge: { divisor: 3, minimum: 1 } }',
          '  - wildShape: { armorClass: { base: 13, ability: wisdom } }',
          '  - wildShape: { temporaryHitPoints: 3 }',
          '  - wildShape: { forms: [Luftelementar, Erdelementar], cost: 2 }',
          '  - wildShape: { savingThrow: constitution, bonus: wisdom }',
          '  - wildShape: { slotHealing: 8 }',
          '---',
          'Gestalten.',
        ),
      ],
      'name: Alt\nedition: 2014',
    );

    expect(pack.features[0]?.entry.effects).toEqual([
      { target: 'wildShape', effect: { kind: 'maxChallenge', divisor: 3, minimum: 1 } },
      { target: 'wildShape', effect: { kind: 'armorClass', base: 13, ability: 'wisdom' } },
      { target: 'wildShape', effect: { kind: 'temporaryHitPoints', perLevel: 3 } },
      { target: 'wildShape', effect: { kind: 'extraForms', names: ['Luftelementar', 'Erdelementar'], cost: 2 } },
      { target: 'wildShape', effect: { kind: 'savingThrowBonus', ability: 'constitution', bonusFrom: 'wisdom' } },
      { target: 'wildShape', effect: { kind: 'slotHealing', die: 8 } },
    ]);
  });

  it('meldet eine Tiergestalt-Wirkung mit zwei Werten', () => {
    const pack = aPack([
      file(
        'unterklassen/x.md',
        '---',
        'type: subclassFeature',
        'name: X',
        'origin: Zirkel',
        'class: druid',
        'effects: [{ wildShape: { temporaryHitPoints: 3, forms: [Wolf] } }]',
        '---',
        'Text.',
      ),
    ]);

    expect(pack.problems.length).toBe(1);
  });

  it('gibt Talenten nach den Regeln von 2014 die Kategorie „allgemein“', () => {
    const pack = aPack(
      [file('talente/zaeh.md', '---', 'type: feat', 'name: Zäh', '---', 'Mehr TP.')],
      'name: Alt\nedition: 2014',
    );

    expect(pack.features[0]?.entry).toMatchObject({ slug: 'zaeh', featCategory: 'general', edition: '2014' });
  });

  it('liest die Kennung des Eintrags, an dessen Stelle er tritt – auch als Name geschrieben', () => {
    const feat = file(
      'talente/flink.md',
      '---',
      'type: feat',
      'name: Flink',
      'replaces: Leichtfüßig',
      '---',
      'Schnell.',
    );

    expect(aPack([feat]).features[0]?.replaces).toBe('leichtfuessig');
  });

  it('liest ein Volk mit Größe, Bewegungsrate und Attributswerterhöhung', () => {
    const fairy = file(
      'spezies/fee.md',
      '---',
      'type: species',
      'name: Fee',
      'sizes: [small]',
      'speed: 9',
      'abilityScoreIncrease: { dexterity: 2 }',
      'abilityScoreChoice: { count: 1, amount: 1 }',
      '---',
      'Kleine Flügelwesen.',
    );

    expect(aPack([fairy], 'name: Alt\nedition: 2014').species[0]?.entry).toEqual({
      id: '2014:fee',
      slug: 'fee',
      source: 'pack:unser-buch',
      edition: '2014',
      name: 'Fee',
      parent: null,
      sizes: ['small'],
      speed: 9,
      abilityScoreIncrease: { fixed: { dexterity: 2 }, choice: { count: 1, amount: 1 } },
      description: 'Kleine Flügelwesen.',
    });
  });

  it('erlaubt einer Unterart, Größe und Bewegungsrate ihres Volkes zu behalten', () => {
    const woodElf = file('spezies/waldelf.md', '---', 'type: species', 'name: Waldelf', 'parent: Elf', '---', 'Text.');

    expect(aPack([woodElf]).species[0]?.entry).toMatchObject({ parent: 'Elf', sizes: [], speed: null });
  });

  it('meldet ein Volk ohne Größe und Bewegungsrate', () => {
    const broken = file('spezies/x.md', '---', 'type: species', 'name: X', '---', 'Text.');

    expect(aPack([broken]).problems[0]?.message).toContain('sizes und speed fehlen');
  });

  it('liest einen Hintergrund mit Attributen, Herkunftstalent und Übungen', () => {
    const sage = file(
      'hintergruende/gelehrter.md',
      '---',
      'type: background',
      'name: Gelehrter',
      'skills: [arcana, history]',
      'tools: Kalligrafiewerkzeug',
      'equipment: Buch und 8 GM',
      'abilityScores: [constitution, intelligence, wisdom]',
      'feat: Eingeweihter der Magie (Magier)',
      '---',
      'Du hast studiert.',
    );

    expect(aPack([sage]).backgrounds[0]?.entry).toMatchObject({
      slug: 'gelehrter',
      skillProficiencies: ['arcana', 'history'],
      toolProficiencies: 'Kalligrafiewerkzeug',
      languages: null,
      abilityScores: ['constitution', 'intelligence', 'wisdom'],
      feat: 'Eingeweihter der Magie (Magier)',
    });
  });

  it('liest einen magischen Gegenstand mit Grundwaffe, Kosten und Ladungen', () => {
    const hammer = file(
      'gegenstaende/hammer-der-bergfeste.md',
      '---',
      'type: item',
      'name: Hammer der Bergfeste',
      'category: weapon',
      'rarity: uncommon',
      'attunement: true',
      'attunementRequirement: durch einen Zwerg',
      'cost: 500 GM',
      'base: Kriegshammer',
      'charges: 3',
      '---',
      'Einmal pro langer Rast …',
    );

    expect(aPack([hammer]).items[0]?.entry).toMatchObject({
      id: '2024:hammer-der-bergfeste',
      category: 'weapon',
      rarity: 'uncommon',
      attunement: true,
      attunementRequirement: 'durch einen Zwerg',
      cost: { amount: 500, coin: 'gp' },
      variant: 'Kriegshammer',
      charges: { maximum: 3, recharge: null, start: 'full' },
      weapon: null,
    });
  });

  it('liest Ladungen mit Aufladen, Startbestand und Sammeln nach Schaden', () => {
    const amulet = file(
      'gegenstaende/seelenamulett.md',
      '---',
      'type: item',
      'name: Seelenamulett',
      'category: wondrous',
      'rarity: rare',
      'charges: { maximum: 20, recharge: { amount: 1W6+4 }, start: empty, gainOnDamage: 2 }',
      '---',
      'Sammelt.',
    );

    expect(aPack([amulet]).items[0]?.entry.charges).toEqual({
      maximum: 20,
      recharge: { on: 'dawn', amount: { dice: '1W6+4' } },
      start: 'empty',
      gainOnDamage: { divisor: 2 },
    });
  });

  it('liest Eigenschaften mit Zauber, Wirkung in Höhe der Ladungen und dauerhafter Erhöhung', () => {
    const staff = file(
      'gegenstaende/probestab.md',
      '---',
      'type: item',
      'name: Probestab',
      'category: staff',
      'rarity: rare',
      'charges: 10',
      'powers:',
      '  - { name: Wunden heilen, spell: Wunden heilen, cost: { charges: 1, perLevelAbove: 1, maxLevel: 4 } }',
      '  - name: Freisetzen',
      '    cost: all',
      '    uses: { count: 1, recharge: longRest }',
      '    actions: [{ targets: { self: true }, temporaryHitPoints: spentCharges }]',
      '  - { name: Studieren, cost: consume, adjustment: { abilityScore: { ability: constitution, value: 2, maximum: 22 } } }',
      '  - { name: Rammen, cost: { min: 1, max: 3 } }',
      '---',
      'Ein Stab.',
    );

    expect(aPack([staff]).items[0]?.entry.mechanics.powers).toEqual([
      {
        name: 'Wunden heilen',
        effect: { kind: 'spell', spell: 'Wunden heilen' },
        cost: { kind: 'charges', amount: 1, perLevelAbove: 1, maxLevel: 4 },
      },
      {
        name: 'Freisetzen',
        effect: {
          kind: 'actions',
          actions: [
            {
              kind: 'temporaryHitPoints',
              targets: { allies: 1, perSlotAbove: 0, self: true },
              amount: 'spentCharges',
            },
          ],
        },
        cost: { kind: 'allCharges' },
        uses: { count: 1, recharge: 'longRest' },
      },
      {
        name: 'Studieren',
        effect: {
          kind: 'adjustment',
          change: { kind: 'stat', stat: 'constitution', operation: 'add', value: 2, maximum: 22 },
        },
        cost: { kind: 'consume' },
      },
      { name: 'Rammen', effect: { kind: 'actions', actions: [] }, cost: { kind: 'chosenCharges', min: 1, max: 3 } },
    ]);
  });

  it('liest passive Werte mit Bedingung, Schalter, Übungen und Sorten', () => {
    const blade = file(
      'gegenstaende/probeklinge.md',
      '---',
      'type: item',
      'name: Probeklinge',
      'category: weapon',
      'rarity: rare',
      'base: Langschwert',
      'effects:',
      '  - { armorClass: 1, when: noArmor }',
      '  - { weaponDamage: 2, when: bow }',
      '  - { weaponDice: { dice: 2W6, type: radiant, against: undead }, when: thisWeapon }',
      'toggles: [{ apply: { weaponDice: { dice: 2W6, type: fire, when: thisWeapon } } }]',
      'grants: { weapons: [Langschwert] }',
      'variants:',
      '  - { name: Feuer, effects: [{ resistance: fire }] }',
      '  - { name: Kälte, effects: [{ resistance: cold }] }',
      '---',
      'Eine Klinge.',
    );

    const { mechanics } = aPack([blade]).items[0]?.entry ?? {};

    expect([mechanics?.passive, mechanics?.toggles, mechanics?.grants, mechanics?.variants[1]]).toEqual([
      [
        { change: { kind: 'stat', stat: 'armorClass', operation: 'add', value: 1 }, when: 'noArmor' },
        { change: { kind: 'weaponBonus', attack: 0, damage: 2, when: 'bow' } },
        {
          change: {
            kind: 'weaponDamageDice',
            dice: '2W6',
            damageType: 'radiant',
            when: 'thisWeapon',
            against: 'undead',
          },
        },
      ],
      [{ changes: [{ kind: 'weaponDamageDice', dice: '2W6', damageType: 'fire', when: 'thisWeapon' }] }],
      { savingThrows: [], skills: [], weapons: ['Langschwert'] },
      {
        name: 'Kälte',
        passive: [{ change: { kind: 'damageDefense', defense: 'resistance', damageType: 'cold' } }],
        powers: [],
      },
    ]);
  });

  it('meldet feste Werte des Zaubers an einer Eigenschaft ohne Zauber', () => {
    const wand = file(
      'gegenstaende/kaputt.md',
      '---',
      'type: item',
      'name: Kaputt',
      'category: wand',
      'powers: [{ name: Blitz, saveDc: 15 }]',
      '---',
      'Text.',
    );

    expect(aPack([wand]).problems[0]?.message).toContain('nur zusammen mit spell');
  });

  it('liest eine eigene Waffe mit Werten wie in der Tabelle', () => {
    const blade = file(
      'gegenstaende/zwergenklinge.md',
      '---',
      'type: item',
      'name: Zwergenklinge',
      'category: weapon',
      'weight: 1.5',
      'weapon: { category: martial, kind: melee, damage: 1W8 Hieb, properties: Vielseitig (1W10), mastery: Auslaugen }',
      '---',
      'Eine schwere Klinge.',
    );

    expect(aPack([blade]).items[0]?.entry.weapon).toEqual({
      category: 'martial',
      kind: 'melee',
      damage: { dice: '1W8', type: 'slashing' },
      extraDamage: [],
      ability: null,
      versatileDice: '1W10',
      range: null,
      properties: ['versatile'],
      propertiesText: 'Vielseitig (1W10)',
      mastery: 'Auslaugen',
    });
  });

  it('liest Zusatzschaden, festes Attribut und Pakt der Klinge', () => {
    const blade = file(
      'gegenstaende/paktklinge.md',
      '---',
      'type: item',
      'name: Paktklinge',
      'category: weapon',
      'weapon: { category: martial, kind: melee, damage: 1W8 Hieb + 1W4 Gift, ability: wisdom, properties: Pakt der Klinge }',
      '---',
      'Flüstert.',
    );

    const weapon = aPack([blade]).items[0]?.entry.weapon;

    expect([weapon?.damage, weapon?.extraDamage, weapon?.ability, weapon?.properties]).toEqual([
      { dice: '1W8', type: 'slashing' },
      [{ dice: '1W4', type: 'poison' }],
      'wisdom',
      ['pactOfTheBlade'],
    ]);
  });

  it('meldet einen unlesbaren Schaden', () => {
    const blade = file(
      'gegenstaende/kaputt.md',
      '---',
      'type: item',
      'name: Kaputt',
      'category: weapon',
      'weapon: { category: simple, kind: melee, damage: viel Gift }',
      '---',
      'Text.',
    );

    expect(aPack([blade]).problems[0]?.message).toContain('Schaden wie');
  });

  it('meldet ungültige Felder mit Pfad und überspringt den Eintrag', () => {
    const broken = file('zauber/kaputt.md', '---', 'type: spell', 'name: Kaputt', 'level: 12', '---', 'Text.');

    const pack = aPack([broken, SPELL]);

    expect([pack.spells.length, pack.problems[0]?.file, pack.problems[0]?.message]).toEqual([
      1,
      'Unser Buch/zauber/kaputt.md',
      expect.stringContaining('level: Zu groß'),
    ]);
  });

  it('meldet Tippfehler in Feldnamen', () => {
    const typo = file('talente/x.md', '---', 'type: feat', 'name: X', 'prerequisit: Stufe 4', '---', 'Text.');

    expect(aPack([typo]).problems[0]?.message).toContain('prerequisit');
  });

  it('meldet einen Eintrag ohne Beschreibung', () => {
    const empty = file('talente/leer.md', '---', 'type: feat', 'name: Leer', '---', '');

    expect(aPack([empty]).problems).toEqual([
      { file: 'Unser Buch/talente/leer.md', message: 'Beschreibung fehlt (Text unter dem Kopf)' },
    ]);
  });

  it('überspringt Markdown ohne Kopf, etwa eine README', () => {
    const pack = aPack([file('README.md', '# Unser Buch', '', 'Hinweise.')]);

    expect([pack.spells, pack.features, pack.species, pack.backgrounds, pack.problems]).toEqual([[], [], [], [], []]);
  });

  it('überspringt das ganze Paket, wenn paket.yaml fehlerhaft ist', () => {
    const pack = aPack([SPELL], 'name: Ohne Regelversion\n');

    expect([pack.pack, pack.spells.length, pack.problems[0]?.file]).toEqual([null, 0, 'Unser Buch/paket.yaml']);
  });
});
