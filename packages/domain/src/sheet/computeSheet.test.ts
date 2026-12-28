import { describe, expect, it } from 'vitest';
import { NO_ARMOR } from '../armor/wornArmor';
import { type CharacterState, freshCharacterState } from '../character/characterState';
import type { Effect } from '../effects/effect';
import { rulesetFor } from '../ruleset/rulesetFor';
import { computeSheet } from './computeSheet';
import type { SheetInput } from './sheetInput';

/** Kleriker der 5. Stufe als Ausgangspunkt; jeder Test ändert nur, was er prüft. */
function aCleric(changes: Partial<SheetInput> = {}): SheetInput {
  return {
    abilityScores: { strength: 10, dexterity: 14, constitution: 14, intelligence: 8, wisdom: 16, charisma: 12 },
    classes: [{ name: 'Kleriker', level: 5, hitDie: 8, spellcasting: { ability: 'wisdom', progression: 'full' } }],
    savingThrowProficiencies: ['wisdom', 'charisma'],
    skillProficiencies: { insight: 'proficient', stealth: 'expertise' },
    baseSpeed: 9,
    hitPointBase: 30,
    armorClassFormulas: [],
    features: [],
    resources: [],
    overrides: {},
    armor: NO_ARMOR,
    weaponEffects: [],
    ...changes,
  };
}

const ruleset2014 = rulesetFor('2014');
const rested = freshCharacterState(40);

const withEffects = (...effects: Effect[]): CharacterState => ({ ...rested, effects });

const anEffect = (changes: Partial<Effect>): Effect => ({
  id: 'effekt',
  name: 'Effekt',
  source: 'spell',
  changes: [],
  duration: { kind: 'untilRemoved' },
  ...changes,
});

describe('computeSheet – von Wirkungen veränderte Werte', () => {
  const armor: Effect = anEffect({
    changes: [{ kind: 'stat', stat: 'armorClass', operation: 'add', value: 2 }],
  });

  it('Given keine Wirkung, Then ist kein Wert verändert', () => {
    const sheet = computeSheet(aCleric(), rested, ruleset2014);

    expect(sheet.affectedValues).toEqual([]);
  });

  it('Given +2 auf die RK, Then ist nur die RK verändert', () => {
    const sheet = computeSheet(aCleric(), withEffects(armor), ruleset2014);

    expect(sheet.affectedValues).toEqual(['armorClass']);
  });

  it('Given Bonuswürfel auf die Initiative, Then gilt sie als verändert, obwohl die Zahl gleich bleibt', () => {
    const dice = anEffect({ changes: [{ kind: 'd20Dice', scope: { test: 'initiative' }, dice: '1W4' }] });

    const sheet = computeSheet(aCleric(), withEffects(dice), ruleset2014);

    expect(sheet.affectedValues).toEqual(['initiative']);
  });

  it('Given ein von Hand gesetzter Wert, When eine Wirkung ihn ändern würde, Then ist er nicht verändert', () => {
    const sheet = computeSheet(aCleric({ overrides: { armorClass: 20 } }), withEffects(armor), ruleset2014);

    expect(sheet.affectedValues).toEqual([]);
  });

  it('Given eine schlechtere Rüstungsformel, When sie die RK nicht hebt, Then ist die RK nicht verändert', () => {
    const weak = anEffect({
      changes: [{ kind: 'armorClassFormula', formula: { name: 'Schwach', base: 5, abilities: [] } }],
    });

    const sheet = computeSheet(aCleric(), withEffects(weak), ruleset2014);

    expect(sheet.affectedValues).toEqual([]);
  });
});

describe('computeSheet – Waffenbonus aus Wirkungen', () => {
  it('Given ein eingeschalteter Schalter, Then zählt sein Waffenbonus zu den Waffenwirkungen', () => {
    const toggle = anEffect({
      name: 'Probeschalter',
      changes: [{ kind: 'weaponBonus', attack: -2, damage: 4, when: 'rangedWeapon' }],
    });

    const sheet = computeSheet(aCleric(), withEffects(toggle), ruleset2014);

    expect(sheet.weaponEffects).toEqual([{ name: 'Probeschalter', attack: -2, damage: 4, when: 'rangedWeapon' }]);
  });

  it('Given ein Gegenstand mit +2 Schaden für Bögen, Then zählt er zu den Waffenwirkungen', () => {
    const bracers = {
      name: 'Armschienen',
      changes: [{ kind: 'weaponBonus', attack: 0, damage: 2, when: 'bow' }],
    } as const;

    const sheet = computeSheet(aCleric({ features: [bracers] }), rested, ruleset2014);

    expect(sheet.weaponEffects).toEqual([{ name: 'Armschienen', attack: 0, damage: 2, when: 'bow' }]);
  });

  it('Given ein Waffenbonus nur ohne Rüstung, When eine Rüstung getragen wird, Then zählt er nicht', () => {
    const unarmored = {
      name: 'Probe',
      changes: [{ kind: 'weaponBonus', attack: 1, damage: 0, when: 'meleeWeapon' }],
      when: 'noArmor',
    } as const;

    const sheet = computeSheet(
      aCleric({ features: [unarmored], armor: { body: 'light', shield: false } }),
      rested,
      ruleset2014,
    );

    expect(sheet.weaponEffects).toEqual([]);
  });
});

describe('computeSheet – Bewegungsarten aus Wirkungen', () => {
  it('Given Fliegen mit 18 m, Then hat der Bogen eine Flugrate und die Bewegung gilt als verändert', () => {
    const fly = anEffect({ changes: [{ kind: 'movement', mode: 'fly', value: 18 }] });

    const sheet = computeSheet(aCleric(), withEffects(fly), ruleset2014);

    expect([sheet.otherSpeeds, sheet.affectedValues]).toEqual([{ fly: 18 }, ['speed']]);
  });

  it('Given Spinnenklettern und eine höhere Gehrate, Then klettert der Charakter so schnell, wie er geht', () => {
    const climb = anEffect({
      changes: [
        { kind: 'movement', mode: 'climb', value: 'walking' },
        { kind: 'stat', stat: 'speed', operation: 'add', value: 3 },
      ],
    });

    const sheet = computeSheet(aCleric(), withEffects(climb), ruleset2014);

    expect(sheet.otherSpeeds).toEqual({ climb: 12 });
  });

  it('Given zwei Flugraten, Then gilt die höhere', () => {
    const slow = anEffect({ id: 'langsam', changes: [{ kind: 'movement', mode: 'fly', value: 3 }] });
    const fast = anEffect({ id: 'schnell', changes: [{ kind: 'movement', mode: 'fly', value: 18 }] });

    const sheet = computeSheet(aCleric(), withEffects(slow, fast), ruleset2014);

    expect(sheet.otherSpeeds).toEqual({ fly: 18 });
  });
});

describe('computeSheet – Zusatzwürfel auf Waffentreffer', () => {
  it('Given Göttliche Gunst, Then trägt der Bogen 1W4 gleißenden Schaden für Waffenangriffe', () => {
    const favor = anEffect({
      name: 'Göttliche Gunst',
      changes: [{ kind: 'weaponDamageDice', dice: '1W4', damageType: 'radiant' }],
    });

    const sheet = computeSheet(aCleric(), withEffects(favor), ruleset2014);

    expect(sheet.extraWeaponDamage).toEqual([{ dice: '1W4', type: 'radiant' }]);
  });
});

describe('computeSheet – Grundwerte', () => {
  it('leitet Stufe und Übungsbonus aus den Klassen ab', () => {
    const sheet = computeSheet(aCleric(), rested, ruleset2014);

    expect([sheet.level, sheet.proficiencyBonus]).toEqual([5, 3]);
  });

  it('addiert bei geübten Rettungswürfen den Übungsbonus', () => {
    const sheet = computeSheet(aCleric(), rested, ruleset2014);

    expect(sheet.savingThrows.wisdom.modifier).toBe(6);
  });

  it('verdoppelt bei Expertise den Übungsbonus', () => {
    const sheet = computeSheet(aCleric(), rested, ruleset2014);

    expect(sheet.skills.stealth.modifier).toBe(8);
  });

  it('berechnet passive Werte als 10 + Modifikator', () => {
    const sheet = computeSheet(aCleric(), rested, ruleset2014);

    expect(sheet.skills.insight.passive).toBe(16);
  });

  it('erhöht passive Werte bei Vorteil um 5', () => {
    const keenSenses = anEffect({ changes: [{ kind: 'rollMode', scope: { skill: 'insight' }, mode: 'advantage' }] });

    const sheet = computeSheet(aCleric(), withEffects(keenSenses), ruleset2014);

    expect(sheet.skills.insight.passive).toBe(21);
  });

  it('nutzt für die Initiative den Geschicklichkeitsmodifikator', () => {
    const sheet = computeSheet(aCleric(), rested, ruleset2014);

    expect(sheet.initiative.modifier).toBe(2);
  });

  it('erhöht Attributswerte durch Gegenstände höchstens bis zum festen Wert', () => {
    const gauntlets = {
      name: 'Ogerkraft-Handschuhe',
      changes: [{ kind: 'stat', stat: 'strength', operation: 'atLeast', value: 19 }],
    } as const;

    const sheet = computeSheet(aCleric({ features: [gauntlets] }), rested, ruleset2014);

    expect(sheet.abilities.strength).toEqual({ score: 19, modifier: 4 });
  });
});

describe('computeSheet – Rüstungsklasse, Bewegung und Trefferpunkte', () => {
  it('ist ungerüstet 10 + GES', () => {
    const sheet = computeSheet(aCleric(), rested, ruleset2014);

    expect(sheet.armorClass).toBe(12);
  });

  it('nimmt die beste Rüstungsformel und addiert den Schild', () => {
    const chainMail = { name: 'Kettenhemd', base: 16, abilities: [] };
    const shield = {
      name: 'Schild',
      changes: [{ kind: 'stat', stat: 'armorClass', operation: 'add', value: 2 }],
    } as const;

    const sheet = computeSheet(aCleric({ armorClassFormulas: [chainMail], features: [shield] }), rested, ruleset2014);

    expect(sheet.armorClass).toBe(18);
  });

  it('lässt manuelle Überschreibungen gewinnen', () => {
    const sheet = computeSheet(aCleric({ overrides: { armorClass: 20 } }), rested, ruleset2014);

    expect(sheet.armorClass).toBe(20);
  });

  it('addiert pro Stufe den Konstitutionsmodifikator zum Trefferpunktemaximum', () => {
    const sheet = computeSheet(aCleric(), rested, ruleset2014);

    expect(sheet.hitPoints).toEqual({ current: 40, maximum: 40, temporary: 0 });
  });

  it('gibt pro Stufe mindestens 1 Trefferpunkt, auch bei sehr niedriger Konstitution', () => {
    const frail = aCleric({ abilityScores: { ...aCleric().abilityScores, constitution: 3 }, hitPointBase: 12 });

    const sheet = computeSheet(frail, rested, ruleset2014);

    expect(sheet.hitPoints.maximum).toBe(5);
  });

  it('halbiert 2014 mit Erschöpfungsstufe 4 Trefferpunktemaximum und Bewegungsrate', () => {
    const sheet = computeSheet(aCleric(), { ...rested, exhaustion: 4 }, ruleset2014);

    expect([sheet.hitPoints.maximum, sheet.speed]).toEqual([20, 4.5]);
  });

  it('zieht 2024 pro Erschöpfungsstufe 2 von W20-Prüfungen und 1,5 m von der Bewegungsrate ab', () => {
    const sheet = computeSheet(aCleric(), { ...rested, exhaustion: 2 }, rulesetFor('2024'));

    expect([sheet.skills.stealth.modifier, sheet.speed]).toEqual([4, 6]);
  });

  it('gilt mit Erschöpfungsstufe 6 als tot', () => {
    const sheet = computeSheet(aCleric(), { ...rested, exhaustion: 6 }, ruleset2014);

    expect(sheet.dead).toBe(true);
  });
});

describe('computeSheet – Effekte und Zustände', () => {
  it('gibt Vergifteten Nachteil bei Attributs- und Angriffswürfen', () => {
    const sheet = computeSheet(
      aCleric(),
      withEffects(anEffect({ source: 'condition', condition: 'poisoned' })),
      ruleset2014,
    );

    expect([sheet.skills.insight.mode, sheet.attackRolls.mode]).toEqual(['disadvantage', 'disadvantage']);
  });

  it('senkt passive Werte bei Nachteil um 5', () => {
    const sheet = computeSheet(
      aCleric(),
      withEffects(anEffect({ source: 'condition', condition: 'poisoned' })),
      ruleset2014,
    );

    expect(sheet.skills.insight.passive).toBe(11);
  });

  it('listet aktive Zustände', () => {
    const sheet = computeSheet(
      aCleric(),
      withEffects(anEffect({ source: 'condition', condition: 'prone' })),
      ruleset2014,
    );

    expect(sheet.conditions).toEqual(['prone']);
  });

  it('gibt bei Segnen einen W4 auf Rettungswürfe', () => {
    const bless = anEffect({
      name: 'Segnen',
      changes: [{ kind: 'd20Dice', scope: { test: 'savingThrow' }, dice: '1W4' }],
    });

    const sheet = computeSheet(aCleric(), withEffects(bless), ruleset2014);

    expect(sheet.savingThrows.dexterity.dice).toEqual(['1W4']);
  });

  it('lässt Gelähmte bei Stärkerettungswürfen automatisch scheitern', () => {
    const sheet = computeSheet(
      aCleric(),
      withEffects(anEffect({ source: 'condition', condition: 'paralyzed' })),
      ruleset2014,
    );

    expect(sheet.savingThrows.strength.autoFail).toBe(true);
  });

  it('sammelt Resistenzen aus Zuständen', () => {
    const sheet = computeSheet(
      aCleric(),
      withEffects(anEffect({ source: 'condition', condition: 'petrified' })),
      ruleset2014,
    );

    expect(sheet.defenses).toEqual({ resistance: ['all'], immunity: [], vulnerability: [] });
  });
});

describe('computeSheet – Zauberwirken und Ressourcen', () => {
  it('berechnet Zauberrettungswurf-SG und Zauberangriffsbonus pro Klasse', () => {
    const sheet = computeSheet(aCleric(), rested, ruleset2014);

    expect(sheet.spellcasting).toEqual([{ className: 'Kleriker', ability: 'wisdom', saveDc: 14, attackBonus: 6 }]);
  });

  it('legt Zauberplätze nach der Zauberwirkerstufe an', () => {
    const sheet = computeSheet(aCleric(), { ...rested, resourcesUsed: { 'spellSlot:1': 1 } }, ruleset2014);

    expect(sheet.resources.map(({ pool, remaining }) => [pool.id, remaining])).toEqual([
      ['spellSlot:1', 3],
      ['spellSlot:2', 3],
      ['spellSlot:3', 2],
    ]);
  });

  it('führt Paktmagie als eigenen Pool neben den Zauberplätzen', () => {
    const warlockSorcerer = aCleric({
      classes: [
        { name: 'Hexenmeister', level: 3, hitDie: 8, spellcasting: { ability: 'charisma', progression: 'pact' } },
        { name: 'Zauberer', level: 2, hitDie: 6, spellcasting: { ability: 'charisma', progression: 'full' } },
      ],
    });

    const sheet = computeSheet(warlockSorcerer, rested, ruleset2014);

    expect(sheet.resources.map(({ pool }) => [pool.id, pool.maximum])).toEqual([
      ['spellSlot:1', 3],
      ['pactMagic', 2],
    ]);
  });

  it('führt Trefferwürfel getrennt nach Würfelgröße', () => {
    const multiclass = aCleric({
      classes: [
        { name: 'Kleriker', level: 3, hitDie: 8 },
        { name: 'Kämpfer', level: 2, hitDie: 10 },
      ],
    });

    const sheet = computeSheet(multiclass, rested, ruleset2014);

    expect(sheet.hitDice).toEqual([
      { die: 10, total: 2 },
      { die: 8, total: 3 },
    ]);
  });

  it('zeigt verbrauchte Anwendungen eigener Ressourcen', () => {
    const channelDivinity = {
      id: 'gm',
      name: 'Göttliche Macht',
      maximum: 1,
      recharges: [{ on: 'shortRest', amount: 'all' }],
    } as const;

    const sheet = computeSheet(
      aCleric({ resources: [channelDivinity] }),
      { ...rested, resourcesUsed: { gm: 1 } },
      ruleset2014,
    );

    expect(sheet.resources.at(-1)).toMatchObject({ used: 1, remaining: 0 });
  });
});

describe('computeSheet – Merkmale ohne Rechenwert im W20', () => {
  const withFeature = (...changes: SheetInput['features'][number]['changes']) =>
    aCleric({ features: [{ name: 'Merkmal', changes }] });

  it('Given Dunkelsicht 18 m und 36 m, Then gilt die weitere', () => {
    const input = withFeature(
      { kind: 'sense', sense: 'darkvision', value: 18 },
      { kind: 'sense', sense: 'darkvision', value: 36 },
    );

    const sheet = computeSheet(input, rested, ruleset2014);

    expect(sheet.senses).toEqual({ darkvision: 36 });
  });

  it('Given Immunität gegen Vergiftet, When der Charakter vergiftet ist, Then hat er keinen Nachteil', () => {
    const input = withFeature({ kind: 'conditionImmunity', condition: 'poisoned' });
    const poisoned = withEffects(anEffect({ source: 'condition', condition: 'poisoned' }));

    const sheet = computeSheet(input, poisoned, ruleset2014);

    expect([sheet.conditionImmunities, sheet.attackRolls.mode]).toEqual([['poisoned'], 'normal']);
  });

  it('Given Vorteil gegen Gift, Then rechnet der Rettungswurf ihn nicht ein, sondern nennt ihn', () => {
    const input = withFeature({
      kind: 'rollMode',
      scope: { test: 'savingThrow', against: 'poison' },
      mode: 'advantage',
    });

    const sheet = computeSheet(input, rested, ruleset2014);

    expect([sheet.savingThrows.constitution.mode, sheet.savingThrows.constitution.conditional]).toEqual([
      'normal',
      [{ mode: 'advantage', against: 'poison' }],
    ]);
  });
});

describe('computeSheet – halbe Übung und Mindestwurf', () => {
  const withFeature = (...changes: SheetInput['features'][number]['changes']) =>
    aCleric({ features: [{ name: 'Merkmal', changes }] });

  it('Given Alleskönner, Then bekommt eine ungeübte Fertigkeit den halben Übungsbonus abgerundet', () => {
    const input = withFeature({ kind: 'halfProficiency', scope: { test: 'abilityCheck' }, rounding: 'down' });

    const sheet = computeSheet(input, rested, ruleset2014);

    expect([sheet.skills.athletics.modifier, sheet.skills.athletics.proficiency]).toEqual([1, 'half']);
  });

  it('Given aufgerundete halbe Übung, Then bringt der Übungsbonus 3 zwei Punkte', () => {
    const input = withFeature({
      kind: 'halfProficiency',
      scope: { test: 'abilityCheck', ability: 'strength' },
      rounding: 'up',
    });

    const sheet = computeSheet(input, rested, ruleset2014);

    expect(sheet.skills.athletics.modifier).toBe(2);
  });

  it('Given Alleskönner, Then bleibt eine geübte Fertigkeit beim vollen Übungsbonus', () => {
    const input = withFeature({ kind: 'halfProficiency', scope: { test: 'abilityCheck' }, rounding: 'down' });

    const sheet = computeSheet(input, rested, ruleset2014);

    expect(sheet.skills.insight.modifier).toBe(6);
  });

  it('Given Alleskönner, Then zählt er auch für die Initiative', () => {
    const input = withFeature({ kind: 'halfProficiency', scope: { test: 'abilityCheck' }, rounding: 'down' });

    const sheet = computeSheet(input, rested, ruleset2014);

    expect(sheet.initiative.modifier).toBe(3);
  });

  it('Given Verlässliches Talent, Then nennen nur geübte Fertigkeiten den Mindestwurf', () => {
    const input = withFeature({
      kind: 'minimumRoll',
      scope: { test: 'abilityCheck' },
      value: 10,
      proficientOnly: true,
    });

    const sheet = computeSheet(input, rested, ruleset2014);

    expect([sheet.skills.insight.minimumRoll, sheet.skills.athletics.minimumRoll]).toEqual([10, null]);
  });

  it('Given kein Merkmal, Then treffen Waffen ab 20 kritisch', () => {
    const sheet = computeSheet(aCleric(), rested, ruleset2014);

    expect(sheet.criticalRange).toBe(20);
  });

  it('Given Verbesserter und Überlegener kritischer Treffer, Then gilt die kleinste Zahl', () => {
    const input = withFeature({ kind: 'criticalRange', minimum: 19 }, { kind: 'criticalRange', minimum: 18 });

    const sheet = computeSheet(input, rested, ruleset2014);

    expect(sheet.criticalRange).toBe(18);
  });

  it('Given Jünger des Lebens und Höchste Heilung, Then stehen beide für die Heilzauber am Bogen', () => {
    const input = withFeature(
      { kind: 'healingBonus', bonus: { base: 2, perSpellLevel: 1 } },
      { kind: 'maximumHealing' },
    );

    const sheet = computeSheet(input, rested, ruleset2014);

    expect(sheet.spellHealing).toEqual({ bonuses: [{ base: 2, perSpellLevel: 1 }], maximized: true });
  });
});
