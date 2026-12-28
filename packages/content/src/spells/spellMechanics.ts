import {
  type Ability,
  type ActionDuration,
  type ChallengeOption,
  type ChallengeStep,
  type ActionTargets,
  type AmountRoll,
  ANY_NUMBER_OF_ALLIES,
  type D20Scope,
  type DamageType,
  type EffectChange,
  type EffectCondition,
  type EffectVariant,
  type EntryAction,
  type EntryMechanics,
  NO_ENTRY_MECHANICS,
  type NumericStat,
  type Skill,
  SKILLS,
  type SpecialMovementMode,
  type SummonByChallenge,
} from '@dnd/domain';

/** Was die App an einem Zauber rechnet, nach Zaubername; alles andere bleibt Text. */
export type CuratedSpellMechanics = Readonly<Record<string, EntryMechanics>>;

/** Für die Prüfung, dass jeder Name im Bestiarium steht */
export function summonedCreatures(curated: CuratedSpellMechanics): readonly string[] {
  return Object.values(curated).flatMap(({ actions }) =>
    actions.flatMap((action) => (action.kind === 'summon' ? action.creatures : [])),
  );
}

// Bausteine. Dauern in Runden: 1 Minute = 10, 10 Minuten = 100; ab einer Stunde läuft nichts herunter.

export const ONE_ROUND = 1;
export const ONE_MINUTE = 10;
export const TEN_MINUTES = 100;

export const ONE_ALLY: ActionTargets = { allies: 1, perSlotAbove: 0 };
export const SELF: ActionTargets = { allies: 1, perSlotAbove: 0, self: true };
export const ANY_ALLIES: ActionTargets = { allies: ANY_NUMBER_OF_ALLIES, perSlotAbove: 0 };

export function allies(count: number, perSlotAbove: number): ActionTargets {
  return { allies: count, perSlotAbove };
}

export function concentration(rounds: number | null): ActionDuration {
  return { concentration: true, rounds };
}

export function lasting(rounds: number | null): ActionDuration {
  return { concentration: false, rounds };
}

/** 8 oder 24 Stunden ohne Konzentration: endet spätestens mit der langen Rast */
export const UNTIL_LONG_REST: ActionDuration = { concentration: false, rounds: null, endsOnRest: 'longRest' };

function spell(...actions: EntryAction[]): EntryMechanics {
  return { ...NO_ENTRY_MECHANICS, actions };
}

export function effect(
  targets: ActionTargets,
  duration: ActionDuration,
  changes: readonly EffectChange[],
): EntryAction {
  return { kind: 'effect', targets, duration, changes };
}

/** Nur ein Zeichen mit Dauer und Konzentration: Die Wirkung selbst rechnet die App nicht. */
export function marker(targets: ActionTargets, duration: ActionDuration): EntryAction {
  return effect(targets, duration, []);
}

export function withCondition(action: EntryAction, condition: EffectCondition): EntryAction {
  return action.kind === 'effect' ? { ...action, condition } : action;
}

export function withVariants(action: EntryAction, variants: readonly EffectVariant[]): EntryAction {
  return action.kind === 'effect' ? { ...action, variants } : action;
}

export function heal(targets: ActionTargets, amount: 'entered' | number): EntryAction {
  return { kind: 'heal', targets, amount };
}

/** Wer mit 1 TP zurückkehrt, wird nicht geheilt: Heilboni zählen nicht. */
function revive(targets: ActionTargets): EntryAction {
  return { kind: 'heal', targets, amount: 1, withoutBonus: true };
}

/** Am Tisch gewürfelt und eingetippt; der Dialog zeigt, was zu würfeln ist. */
export function rolledHeal(targets: ActionTargets, roll: AmountRoll): EntryAction {
  return { kind: 'heal', targets, amount: 'entered', roll };
}

export function rolledTemporaryHitPoints(targets: ActionTargets, roll: AmountRoll): EntryAction {
  return { kind: 'temporaryHitPoints', targets, amount: 'entered', roll };
}

export function cure(targets: ActionTargets, conditions: readonly EffectCondition[], pick: 'one' | 'all'): EntryAction {
  return { kind: 'removeConditions', targets, conditions, pick };
}

export function add(stat: NumericStat, value: number): EffectChange {
  return { kind: 'stat', stat, operation: 'add', value };
}

export function advantage(scope: D20Scope): EffectChange {
  return { kind: 'rollMode', scope, mode: 'advantage' };
}

export function disadvantage(scope: D20Scope): EffectChange {
  return { kind: 'rollMode', scope, mode: 'disadvantage' };
}

export function resistance(damageType: DamageType | 'all'): EffectChange {
  return { kind: 'damageDefense', defense: 'resistance', damageType };
}

export function immunity(damageType: DamageType): EffectChange {
  return { kind: 'damageDefense', defense: 'immunity', damageType };
}

export function immuneTo(condition: EffectCondition): EffectChange {
  return { kind: 'conditionImmunity', condition };
}

export function speed(mode: SpecialMovementMode, value: number | 'walking'): EffectChange {
  return { kind: 'movement', mode, value };
}

function weaponBonus(value: number): readonly EffectChange[] {
  return [
    { kind: 'weaponBonus', attack: value, damage: value, when: 'meleeWeapon' },
    { kind: 'weaponBonus', attack: value, damage: value, when: 'rangedWeapon' },
  ];
}

export const PHYSICAL_RESISTANCES = [resistance('bludgeoning'), resistance('piercing'), resistance('slashing')];

const SKILL_NAMES: Readonly<Record<Skill, string>> = {
  acrobatics: 'Akrobatik',
  animalHandling: 'Mit Tieren umgehen',
  arcana: 'Arkane Kunde',
  athletics: 'Athletik',
  deception: 'Täuschen',
  history: 'Geschichte',
  insight: 'Motiv erkennen',
  intimidation: 'Einschüchtern',
  investigation: 'Nachforschungen',
  medicine: 'Heilkunde',
  nature: 'Naturkunde',
  perception: 'Wahrnehmung',
  performance: 'Auftreten',
  persuasion: 'Überzeugen',
  religion: 'Religion',
  sleightOfHand: 'Fingerfertigkeit',
  stealth: 'Heimlichkeit',
  survival: 'Überlebenskunst',
};

const checkAdvantage = (name: string, ability: Ability): EffectVariant => ({
  name,
  changes: [advantage({ test: 'abilityCheck', ability })],
});

// In beiden Regelversionen gleich

export const BLESS = spell(
  effect(allies(3, 1), concentration(ONE_MINUTE), [
    { kind: 'd20Dice', scope: { test: 'attackRoll' }, dice: '1W4' },
    { kind: 'd20Dice', scope: { test: 'savingThrow' }, dice: '1W4' },
  ]),
);

/** Heilung mit Zauberwirken-Modifikator; jeder Grad darüber bringt `dicePerSlotAbove` Würfel mehr. */
function castingHeal(targets: ActionTargets, dice: string, dicePerSlotAbove: number): EntryMechanics {
  return spell(rolledHeal(targets, { dice, dicePerSlotAbove, ability: 'spellcasting' }));
}

export const CURE_WOUNDS_2014 = castingHeal(ONE_ALLY, '1W8', 1);
export const CURE_WOUNDS_2024 = castingHeal(ONE_ALLY, '2W8', 2);
export const HEALING_WORD_2014 = castingHeal(ONE_ALLY, '1W4', 1);
export const HEALING_WORD_2024 = castingHeal(ONE_ALLY, '2W4', 2);
export const MASS_HEALING_WORD_2014 = castingHeal(allies(6, 0), '1W4', 1);
export const MASS_HEALING_WORD_2024 = castingHeal(allies(6, 0), '2W4', 1);
export const MASS_CURE_WOUNDS_2014 = castingHeal(allies(6, 0), '3W8', 1);
export const MASS_CURE_WOUNDS_2024 = castingHeal(allies(6, 0), '5W8', 1);
export const PRAYER_OF_HEALING_2014 = castingHeal(allies(6, 0), '2W8', 1);
export const PRAYER_OF_HEALING_2024 = spell(rolledHeal(allies(5, 0), { dice: '2W8', dicePerSlotAbove: 1 }));
/** Die erste Heilung wird eingetippt; das Zeichen erinnert eine Stunde lang an 1 TP zu Beginn jedes Zuges. */
export const REGENERATE = spell(rolledHeal(ONE_ALLY, { dice: '4W8', bonus: 15 }), marker(ONE_ALLY, lasting(null)));
/** Das Zeichen hält mit der Konzentration: So lange lässt sich der Angriff wiederholen. */
export const VAMPIRIC_TOUCH = spell(
  rolledHeal(SELF, { dice: '3W6', dicePerSlotAbove: 1, half: true }),
  marker(SELF, concentration(ONE_MINUTE)),
);
/** Zurück mit 1 TP; die Heilung setzt auch die Todesrettungswürfe zurück. */
export const REVIVIFY = spell(revive(ONE_ALLY));

/** Das Zeichen hält, solange die temporären TP da sind (2014 höchstens eine Stunde); 2024 wirkt der Zauber nur sofort. */
export const FALSE_LIFE_2014 = spell(
  rolledTemporaryHitPoints(SELF, { dice: '1W4', bonus: 4, bonusPerSlotAbove: 5 }),
  marker(SELF, { concentration: false, rounds: null, whileTemporaryHitPoints: true }),
);
export const FALSE_LIFE_2024 = spell(rolledTemporaryHitPoints(SELF, { dice: '2W4', bonus: 4, bonusPerSlotAbove: 5 }));

export const FEATHER_FALL = spell(marker(allies(5, 0), lasting(ONE_MINUTE)));
export const SANCTUARY = spell(marker(ONE_ALLY, lasting(ONE_MINUTE)));
/** Die temporären TP zu Beginn jedes Zuges bleiben am Tisch. */
export const HEROISM = spell(effect(allies(1, 1), concentration(ONE_MINUTE), [immuneTo('frightened')]));
export const LONGSTRIDER = spell(effect(allies(1, 1), lasting(null), [add('speed', 3)]));
export const MAGE_ARMOR = spell(
  effect(ONE_ALLY, UNTIL_LONG_REST, [
    { kind: 'armorClassFormula', formula: { name: 'Magierrüstung', base: 13, abilities: ['dexterity'] } },
  ]),
);
export const SHIELD = spell(effect(SELF, lasting(ONE_ROUND), [add('armorClass', 5)]));
export const SHIELD_OF_FAITH = spell(effect(ONE_ALLY, concentration(TEN_MINUTES), [add('armorClass', 2)]));
export const PROTECTION_FROM_EVIL_AND_GOOD = spell(marker(ONE_ALLY, concentration(TEN_MINUTES)));
export const DARKVISION = spell(marker(ONE_ALLY, UNTIL_LONG_REST));

/** TP-Maximum und aktuelle TP steigen um 5, je Grad über dem 2. um 5 mehr. */
export const AID = spell(
  {
    kind: 'effect',
    targets: allies(3, 0),
    duration: UNTIL_LONG_REST,
    changes: [add('hitPointMaximum', 5)],
    higherSlots: [3, 4, 5, 6, 7, 8, 9].map((minSlot) => ({
      minSlot,
      changes: [add('hitPointMaximum', 5 * (minSlot - 1))],
    })),
  },
  { kind: 'heal', targets: allies(3, 0), amount: 5, perSlotAbove: 5, withoutBonus: true },
);

export const PROTECTION_FROM_POISON = spell(
  cure(ONE_ALLY, ['poisoned'], 'all'),
  effect(ONE_ALLY, lasting(null), [resistance('poison')]),
);
export const LESSER_RESTORATION = spell(cure(ONE_ALLY, ['blinded', 'deafened', 'paralyzed', 'poisoned'], 'one'));
export const GREATER_RESTORATION = spell(cure(ONE_ALLY, ['charmed', 'petrified'], 'one'));
export const WARDING_BOND = spell(
  effect(ONE_ALLY, lasting(null), [
    add('armorClass', 1),
    { kind: 'd20Bonus', scope: { test: 'savingThrow' }, amount: 1 },
    resistance('all'),
  ]),
);
export const PASS_WITHOUT_TRACE = spell(
  effect(ANY_ALLIES, concentration(null), [
    { kind: 'd20Bonus', scope: { test: 'abilityCheck', skill: 'stealth' }, amount: 10 },
  ]),
);
export const SEE_INVISIBILITY = spell(marker(SELF, lasting(null)));
export const INVISIBILITY = spell(withCondition(marker(allies(1, 1), concentration(null)), 'invisible'));
export const ENLARGE_REDUCE = spell(
  withVariants(marker(ONE_ALLY, concentration(ONE_MINUTE)), [
    {
      name: 'Vergrößern',
      changes: [
        advantage({ test: 'abilityCheck', ability: 'strength' }),
        advantage({ test: 'savingThrow', ability: 'strength' }),
        { kind: 'weaponDamageDice', dice: '1W4', damageType: null },
      ],
    },
    {
      name: 'Verkleinern',
      changes: [
        disadvantage({ test: 'abilityCheck', ability: 'strength' }),
        disadvantage({ test: 'savingThrow', ability: 'strength' }),
      ],
    },
  ]),
);
export const BLUR = spell(marker(SELF, concentration(ONE_MINUTE)));
export const WATER_WALK = spell(marker(allies(10, 0), lasting(null)));
export const FLY = spell(effect(allies(1, 1), concentration(TEN_MINUTES), [speed('fly', 18)]));
export const PHANTOM_STEED = spell({ kind: 'summon', creatures: ['Reitpferd'], count: 1, exclusive: true });
export const HASTE = spell(
  effect(ONE_ALLY, concentration(ONE_MINUTE), [
    { kind: 'stat', stat: 'speed', operation: 'multiply', value: 2 },
    add('armorClass', 2),
    advantage({ test: 'savingThrow', ability: 'dexterity' }),
  ]),
);
export const BEACON_OF_HOPE = spell(
  effect(ANY_ALLIES, concentration(ONE_MINUTE), [advantage({ test: 'savingThrow', ability: 'wisdom' })]),
);
export const PROTECTION_FROM_ENERGY = spell(
  withVariants(marker(ONE_ALLY, concentration(null)), [
    { name: 'Blitz', changes: [resistance('lightning')] },
    { name: 'Feuer', changes: [resistance('fire')] },
    { name: 'Kälte', changes: [resistance('cold')] },
    { name: 'Säure', changes: [resistance('acid')] },
    { name: 'Schall', changes: [resistance('thunder')] },
  ]),
);
export const TONGUES = spell(marker(ONE_ALLY, lasting(null)));
export const NONDETECTION = spell(marker(ONE_ALLY, UNTIL_LONG_REST));
export const WATER_BREATHING = spell(marker(allies(10, 0), UNTIL_LONG_REST));
export const ANIMATE_DEAD = spell({
  kind: 'summon',
  creatures: ['Skelett', 'Zombie'],
  count: 1,
  exclusive: false,
  perSlotAbove: 2,
});
export const FIRE_SHIELD = spell(
  withVariants(marker(SELF, lasting(TEN_MINUTES)), [
    { name: 'Wärmeschild', changes: [resistance('cold')] },
    { name: 'Kälteschild', changes: [resistance('fire')] },
  ]),
);
export const GREATER_INVISIBILITY = spell(withCondition(marker(ONE_ALLY, concentration(ONE_MINUTE)), 'invisible'));
export const STONESKIN = spell(effect(ONE_ALLY, concentration(null), PHYSICAL_RESISTANCES));
export const DEATH_WARD = spell(marker(ONE_ALLY, UNTIL_LONG_REST));
export const MISLEAD = spell(withCondition(marker(SELF, concentration(null)), 'invisible'));
export const DISPEL_EVIL_AND_GOOD = spell(marker(SELF, concentration(ONE_MINUTE)));
export const TELEPATHIC_BOND = spell(marker(allies(8, 0), lasting(null)));
export const CREATE_UNDEAD = spell({
  kind: 'summon',
  creatures: ['Ghul', 'Grul', 'Gruftschrecken', 'Mumie'],
  count: 3,
  exclusive: false,
  perSlotAbove: 1,
});
export const TRUE_SEEING = spell(marker(ONE_ALLY, lasting(null)));
export const ETHEREALNESS = spell(marker(allies(1, 3), UNTIL_LONG_REST));
export const MIND_BLANK = spell(effect(ONE_ALLY, UNTIL_LONG_REST, [immunity('psychic'), immuneTo('charmed')]));
export const HOLY_AURA = spell(effect(ANY_ALLIES, concentration(ONE_MINUTE), [advantage({ test: 'savingThrow' })]));
export const GLIBNESS = spell(
  effect(SELF, lasting(null), [
    { kind: 'minimumRoll', scope: { test: 'abilityCheck', ability: 'charisma' }, value: 15, proficientOnly: false },
  ]),
);

// Bausteine für Zauber, die sich zwischen den Regelversionen unterscheiden

/** Einmal vor dem Ende darf das Ziel 1W4 dazurechnen; das Zeichen erinnert daran, bis es beendet wird. */
export const GUIDANCE_2014 = spell(
  effect(ONE_ALLY, concentration(ONE_MINUTE), [{ kind: 'd20Dice', scope: { test: 'abilityCheck' }, dice: '1W4' }]),
);

/** 2024: Die Fertigkeit wird beim Wirken gewählt. */
export const GUIDANCE_2024 = spell(
  withVariants(
    marker(ONE_ALLY, concentration(ONE_MINUTE)),
    SKILLS.map((skill) => ({
      name: SKILL_NAMES[skill],
      changes: [{ kind: 'd20Dice', scope: { test: 'abilityCheck', skill }, dice: '1W4' }],
    })),
  ),
);

export const RESISTANCE_2014 = spell(
  effect(ONE_ALLY, concentration(ONE_MINUTE), [{ kind: 'd20Dice', scope: { test: 'savingThrow' }, dice: '1W4' }]),
);
export const RESISTANCE_2024 = spell(marker(ONE_ALLY, concentration(ONE_MINUTE)));

const RADIANT_WEAPON_DICE: EffectChange = { kind: 'weaponDamageDice', dice: '1W4', damageType: 'radiant' };

export const DIVINE_FAVOR_2014 = spell(effect(SELF, concentration(ONE_MINUTE), [RADIANT_WEAPON_DICE]));
export const DIVINE_FAVOR_2024 = spell(effect(SELF, lasting(ONE_MINUTE), [RADIANT_WEAPON_DICE]));

export function jump(perSlotAbove: number): EntryMechanics {
  return spell(marker(allies(1, perSlotAbove), lasting(ONE_MINUTE)));
}

export const ENHANCE_ABILITY_2014 = spell(
  withVariants(marker(allies(1, 1), concentration(null)), [
    checkAdvantage('Anmut der Katze', 'dexterity'),
    checkAdvantage('Ausdauer des Bären', 'constitution'),
    checkAdvantage('Gerissenheit des Fuchses', 'intelligence'),
    checkAdvantage('Pracht des Adlers', 'charisma'),
    checkAdvantage('Stärke des Stiers', 'strength'),
    checkAdvantage('Weisheit der Eule', 'wisdom'),
  ]),
);
export const ENHANCE_ABILITY_2024 = spell(
  withVariants(marker(allies(1, 1), concentration(null)), [
    checkAdvantage('Charisma', 'charisma'),
    checkAdvantage('Geschicklichkeit', 'dexterity'),
    checkAdvantage('Intelligenz', 'intelligence'),
    checkAdvantage('Stärke', 'strength'),
    checkAdvantage('Weisheit', 'wisdom'),
  ]),
);

/** Nur die Wasseranpassung rechnet die App; die anderen Gestalten stehen zur Wahl, damit das Zeichen sie nennt. */
function alterSelf(appearance: string): EntryMechanics {
  return spell(
    withVariants(marker(SELF, concentration(null)), [
      { name: 'Aquatische Anpassung', changes: [speed('swim', 'walking')] },
      { name: appearance, changes: [] },
      { name: 'Natürliche Waffen', changes: [] },
    ]),
  );
}

export const ALTER_SELF_2014 = alterSelf('Aussehen ändern');
export const ALTER_SELF_2024 = alterSelf('Erscheinungsbild ändern');

/** Der Bonus gehört der Waffe; welche das ist, weiß nur der Tisch, darum gilt er für Nah- und Fernkampf. */
function magicWeapon(input: { readonly duration: ActionDuration; readonly plusTwoFrom: number }): EntryMechanics {
  return spell({
    kind: 'effect',
    targets: ONE_ALLY,
    duration: input.duration,
    changes: weaponBonus(1),
    higherSlots: [
      { minSlot: input.plusTwoFrom, changes: weaponBonus(2) },
      { minSlot: 6, changes: weaponBonus(3) },
    ],
  });
}

export const MAGIC_WEAPON_2014 = magicWeapon({ duration: concentration(null), plusTwoFrom: 4 });
export const MAGIC_WEAPON_2024 = magicWeapon({ duration: lasting(null), plusTwoFrom: 3 });

export const BARKSKIN_2014 = spell(
  effect(ONE_ALLY, concentration(null), [{ kind: 'stat', stat: 'armorClass', operation: 'atLeast', value: 16 }]),
);
export const BARKSKIN_2024 = spell(
  effect(ONE_ALLY, lasting(null), [{ kind: 'stat', stat: 'armorClass', operation: 'atLeast', value: 17 }]),
);

export function spiderClimb(perSlotAbove: number): EntryMechanics {
  return spell(effect(allies(1, perSlotAbove), concentration(null), [speed('climb', 'walking')]));
}

const GASEOUS_SAVES = [
  advantage({ test: 'savingThrow', ability: 'strength' }),
  advantage({ test: 'savingThrow', ability: 'dexterity' }),
  advantage({ test: 'savingThrow', ability: 'constitution' }),
];

/** 2014 gilt die Resistenz nur gegen nichtmagischen Schaden; das kann die App nicht unterscheiden. */
export const GASEOUS_FORM_2014 = spell(effect(ONE_ALLY, concentration(null), [speed('fly', 3), ...GASEOUS_SAVES]));
export const GASEOUS_FORM_2024 = spell(
  effect(allies(1, 1), concentration(null), [speed('fly', 3), ...GASEOUS_SAVES, ...PHYSICAL_RESISTANCES]),
);

export const FREEDOM_OF_MOVEMENT_2014 = spell(marker(ONE_ALLY, lasting(null)));
export const FREEDOM_OF_MOVEMENT_2024 = spell(effect(allies(1, 1), lasting(null), [speed('swim', 'walking')]));

export const AURA_OF_LIFE = spell(effect(ANY_ALLIES, concentration(TEN_MINUTES), [resistance('necrotic')]));

export const DRAGONS_BREATH = spell(marker(ONE_ALLY, concentration(ONE_MINUTE)));

/** Der Malus sinkt mit jeder langen Rast um 1; die App zeigt ihn, bis jemand ihn beendet. */
function revivalPenalty(changes: readonly EffectChange[]): EntryAction {
  return effect(ONE_ALLY, lasting(null), changes);
}

const PENALTY_2014: readonly EffectChange[] = [
  { kind: 'd20Bonus', scope: { test: 'attackRoll' }, amount: -4 },
  { kind: 'd20Bonus', scope: { test: 'abilityCheck' }, amount: -4 },
  { kind: 'd20Bonus', scope: { test: 'savingThrow' }, amount: -4 },
];
const PENALTY_2024: readonly EffectChange[] = [{ kind: 'd20Bonus', scope: {}, amount: -4 }];

export const RAISE_DEAD_2014 = spell(revivalPenalty(PENALTY_2014), revive(ONE_ALLY));
export const RAISE_DEAD_2024 = spell(revivalPenalty(PENALTY_2024), revive(ONE_ALLY));
export const RESURRECTION_2014 = spell(revivalPenalty(PENALTY_2014));
export const RESURRECTION_2024 = spell(revivalPenalty(PENALTY_2024));

export function healSpell(endedConditions: readonly EffectCondition[]): EntryMechanics {
  return spell(
    { kind: 'heal', targets: ONE_ALLY, amount: 70, perSlotAbove: 10 },
    cure(ONE_ALLY, endedConditions, 'all'),
  );
}

/** 700 TP, die der Wirkende unter den Zielen aufteilt */
export function massHeal(endedConditions: readonly EffectCondition[]): EntryMechanics {
  return spell(
    { kind: 'heal', targets: ANY_ALLIES, amount: 'entered', shared: { total: 700 } },
    cure(ANY_ALLIES, endedConditions, 'all'),
  );
}

/** „Gegen Gift immun“ heißt auch: nicht vergiftet. Das TP-Maximum (+2W10) bleibt am Tisch. */
export const HEROES_FEAST_2014 = spell(
  effect(allies(13, 0), UNTIL_LONG_REST, [
    immunity('poison'),
    immuneTo('poisoned'),
    immuneTo('frightened'),
    advantage({ test: 'savingThrow', ability: 'wisdom' }),
  ]),
);
export const HEROES_FEAST_2024 = spell(
  effect(allies(12, 0), UNTIL_LONG_REST, [resistance('poison'), immuneTo('frightened'), immuneTo('poisoned')]),
);

export function windWalk(changes: readonly EffectChange[]): EntryMechanics {
  return spell(effect(allies(11, 0), UNTIL_LONG_REST, [speed('fly', 90), ...changes]));
}

export const WIND_WALK_2014 = windWalk([]);
export const WIND_WALK_2024 = windWalk(PHYSICAL_RESISTANCES);

export const FORESIGHT_2014 = spell(
  effect(ONE_ALLY, UNTIL_LONG_REST, [
    advantage({ test: 'attackRoll' }),
    advantage({ test: 'abilityCheck' }),
    advantage({ test: 'savingThrow' }),
  ]),
);
export const FORESIGHT_2024 = spell(effect(ONE_ALLY, UNTIL_LONG_REST, [advantage({})]));

export const POWER_WORD_HEAL = spell(
  heal(ONE_ALLY, 'entered'),
  cure(ONE_ALLY, ['charmed', 'frightened', 'paralyzed', 'poisoned', 'stunned'], 'all'),
);

/** Tiere beschwören und Verwandte (2014): ein Wesen bis HG 2, zwei bis HG 1, vier bis HG ½ oder acht bis HG ¼ */
const FOUR_CHALLENGE_OPTIONS: readonly ChallengeOption[] = [
  { count: 1, maxChallenge: 2 },
  { count: 2, maxChallenge: 1 },
  { count: 4, maxChallenge: 0.5 },
  { count: 8, maxChallenge: 0.25 },
];

/** Auf höheren Graden mehr Wesen: `[Grad, Faktor]` */
function moreAt(...steps: readonly (readonly [number, number])[]): ChallengeStep[] {
  return steps.map(([minSlot, factor]) => ({ minSlot, factor, challengeBonus: 0 }));
}

/** Auf höheren Graden ein höherer HG: ab `fromSlot` je Grad um `perSlot` mehr */
function strongerFrom(fromSlot: number, perSlot: number): ChallengeStep[] {
  return Array.from({ length: 10 - fromSlot }, (_, index) => ({
    minSlot: fromSlot + index,
    factor: 1,
    challengeBonus: (index + 1) * perSlot,
  }));
}

function conjure(byChallenge: SummonByChallenge): EntryMechanics {
  return spell({ kind: 'summon', creatures: [], count: 1, exclusive: false, byChallenge });
}

export const CONJURE_ANIMALS_2014 = conjure({
  types: ['beast'],
  options: FOUR_CHALLENGE_OPTIONS,
  higherSlots: moreAt([5, 2], [7, 3], [9, 4]),
});
export const CONJURE_WOODLAND_BEINGS_2014 = conjure({
  types: ['fey'],
  options: FOUR_CHALLENGE_OPTIONS,
  higherSlots: moreAt([6, 2], [8, 3]),
});
export const CONJURE_MINOR_ELEMENTALS_2014 = conjure({
  types: ['elemental'],
  options: FOUR_CHALLENGE_OPTIONS,
  higherSlots: moreAt([6, 2], [8, 3]),
});
export const CONJURE_ELEMENTAL_2014 = conjure({
  types: ['elemental'],
  options: [{ count: 1, maxChallenge: 5 }],
  higherSlots: strongerFrom(6, 1),
});
/** Ein Feenwesen oder ein Feengeist in Gestalt eines Tiers */
export const CONJURE_FEY_2014 = conjure({
  types: ['fey', 'beast'],
  options: [{ count: 1, maxChallenge: 6 }],
  higherSlots: strongerFrom(7, 1),
});
export const CONJURE_CELESTIAL_2014 = conjure({
  types: ['celestial'],
  options: [{ count: 1, maxChallenge: 4 }],
  higherSlots: [{ minSlot: 9, factor: 1, challengeBonus: 1 }],
});

export function findFamiliar(creatures: readonly string[]): EntryMechanics {
  return spell({ kind: 'summon', creatures, count: 1, exclusive: true });
}

export const FIND_STEED_2014 = spell({
  kind: 'summon',
  creatures: ['Dogge', 'Elch', 'Kamel', 'Pony', 'Streitross'],
  count: 1,
  exclusive: true,
});
