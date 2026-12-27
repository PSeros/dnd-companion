import type { EffectAction, EntryAction, EntryMechanics } from '../compendium/entryMechanics';
import type { Feature } from '../compendium/feature';
import type { EffectChange } from '../effects/effectChange';
import { isAmountRoll } from '../spellcasting/amountRoll';
import type { FeatureData } from './homebrewContent';

const MAX_ACTIONS = 8;
const MAX_TOGGLES = 6;
const MAX_ENTRIES = 20;
const MAX_TARGETS = 99;
/** 24 Stunden */
const MAX_ROUNDS = 14_400;
const MAX_NAME_LENGTH = 80;
/** „1W4“ oder „-1W4“ (Schwächen) */
const DICE = /^-?\d{1,2}W\d{1,3}$/;
/** Zusatzschaden auch als feste Zahl: „14“ bei einer natürlichen 20 */
const DAMAGE_DICE = /^-?\d{1,2}(W\d{1,3})?$/;

export class InvalidMechanicsError extends Error {
  constructor(reason: string) {
    super(`Ungültige Mechanik: ${reason}`);
    this.name = 'InvalidMechanicsError';
  }
}

/** Zauber wirken nur beim Wirken: Schalter, Gewährtes und Kosten gibt es bei ihnen nicht. */
export function validSpellMechanics(mechanics: EntryMechanics): EntryMechanics {
  const { grants } = mechanics;
  check(
    mechanics.toggles.length === 0 && mechanics.cost === undefined && grants.spells.length === 0,
    'Zauber haben nur Wirkungen beim Wirken',
  );
  check(grants.savingThrows.length === 0 && (grants.skills ?? []).length === 0, 'Zauber gewähren keine Übung');
  return validEntryMechanics(mechanics);
}

/** Prüft Wirkung, Anwendungen und Mechanik einer Fähigkeit und gibt nur die Felder zurück, die sie hat. */
export function validFeatureMechanics(feature: FeatureData): Partial<Pick<Feature, 'effects' | 'uses' | 'mechanics'>> {
  const effects = feature.effects ?? [];
  check(effects.length <= MAX_ENTRIES, `höchstens ${MAX_ENTRIES} Wirkungen`);
  checkChanges(effects.flatMap((effect) => (effect.target === 'sheet' ? [effect.change] : [])));
  return {
    ...(feature.effects === undefined ? {} : { effects }),
    ...(feature.uses === undefined ? {} : { uses: feature.uses }),
    ...(feature.mechanics === undefined ? {} : { mechanics: validEntryMechanics(feature.mechanics) }),
  };
}

function validEntryMechanics(mechanics: EntryMechanics): EntryMechanics {
  check(mechanics.actions.length <= MAX_ACTIONS, `höchstens ${MAX_ACTIONS} Wirkungen beim Auslösen`);
  check(mechanics.toggles.length <= MAX_TOGGLES, `höchstens ${MAX_TOGGLES} Schalter`);
  check(mechanics.grants.spells.length <= MAX_ENTRIES, `höchstens ${MAX_ENTRIES} gewährte Zauber`);
  mechanics.actions.forEach(checkAction);
  mechanics.toggles.forEach((toggle) => {
    checkChanges(toggle.changes);
    check(
      toggle.rounds === undefined ||
        (Number.isInteger(toggle.rounds) && toggle.rounds >= 1 && toggle.rounds <= MAX_ROUNDS),
      'Schalter laufen 1 Runde bis 24 Stunden',
    );
  });
  mechanics.grants.spells.forEach((spell) => checkName(spell.name));
  return mechanics;
}

function checkAction(action: EntryAction): void {
  if (action.kind === 'summon') {
    checkCreatures(action.creatures);
    return;
  }
  check(
    Number.isInteger(action.targets.allies) && action.targets.allies >= 1 && action.targets.allies <= MAX_TARGETS,
    'Ziele müssen 1–99 sein',
  );
  if (action.kind === 'heal' || action.kind === 'temporaryHitPoints') {
    check(action.roll === undefined || isAmountRoll(action.roll), 'Würfel wie 1W8');
  }
  if (action.kind === 'effect') {
    checkEffect(action);
  }
}

function checkEffect(action: EffectAction): void {
  check((action.variants ?? []).length <= MAX_ENTRIES && (action.higherSlots ?? []).length <= MAX_ENTRIES, 'zu viele');
  checkChanges([
    ...action.changes,
    ...(action.variants ?? []).flatMap((variant) => variant.changes),
    ...(action.higherSlots ?? []).flatMap((slot) => slot.changes),
  ]);
}

function checkCreatures(creatures: readonly string[]): void {
  check(creatures.length > 0 && creatures.length <= MAX_ENTRIES, 'eine bis 20 Kreaturen');
  creatures.forEach(checkName);
}

function checkChanges(changes: readonly EffectChange[]): void {
  check(changes.length <= MAX_ENTRIES * MAX_ENTRIES, 'zu viele Werte');
  changes.forEach((change) => {
    if (change.kind === 'd20Dice') {
      check(DICE.test(change.dice), `„${change.dice}“ ist kein Würfel wie 1W4`);
    }
    if (change.kind === 'weaponDamageDice') {
      check(DAMAGE_DICE.test(change.dice), `„${change.dice}“ ist kein Würfel wie 1W4`);
    }
  });
}

function checkName(name: string): void {
  check(name.trim().length > 0 && name.trim().length <= MAX_NAME_LENGTH, 'Namen müssen 1–80 Zeichen lang sein');
}

function check(condition: boolean, reason: string): void {
  if (!condition) {
    throw new InvalidMechanicsError(reason);
  }
}
