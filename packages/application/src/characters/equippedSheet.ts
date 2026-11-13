import {
  attunedCount,
  type BuildCatalog,
  carriedWeight,
  type CharacterBuild,
  type CharacterState,
  type Coins,
  computeSheet,
  computeWildShapeSheet,
  type CreatureSize,
  type DerivedSheet,
  type Edition,
  type Encumbrance,
  type EncumbranceRule,
  encumbranceFeature,
  encumbranceOf,
  type EntryResolver,
  entryResolver,
  equipmentOf,
  type Inventory,
  type InventoryEntry,
  isTrainedWith,
  type Item,
  type Monster,
  multiclassWeaponTraining,
  ownChangesOf,
  type ResolvedBuild,
  resolveBuild,
  rulesetFor,
  type SheetEquipment,
  type SheetInput,
  sheetInputOf,
  type WeaponAttack,
  weaponAttackOf,
  wildShapeBoostsOf,
  withEquipment,
} from '@dnd/domain';

export interface InventoryEntryView {
  readonly entry: InventoryEntry;
  /** null, wenn der Gegenstand im Kompendium fehlt (etwa ein entferntes Paket) */
  readonly item: Item | null;
  /** Angriff und Schaden, wenn der Gegenstand eine Waffe ist und der Bogen berechnet werden kann */
  readonly attack: WeaponAttack | null;
}

export interface InventoryView {
  readonly entries: readonly InventoryEntryView[];
  readonly coins: Coins;
  readonly attuned: number;
  /** Kilogramm samt Münzen */
  readonly weight: number;
  /** null, wenn das Abenteuer die Traglast nicht verfolgt */
  readonly encumbrance: Encumbrance | null;
}

export interface EquippedSheet {
  /** null, solange keine Klasse gewählt ist */
  readonly sheet: DerivedSheet | null;
  readonly inventory: InventoryView;
}

interface EquippedCharacter {
  readonly edition: Edition;
  readonly build: CharacterBuild;
  readonly state: CharacterState;
  readonly inventory: Inventory;
}

/** Ohne bekannte Klasse (freier Modus) wird Übung mit allen Waffen angenommen. */
const ALL_WEAPONS = 'Einfache Waffen, Kriegswaffen';

export interface EquippedSheetContext {
  readonly catalog: BuildCatalog;
  readonly items: readonly Item[];
  readonly encumbrance: EncumbranceRule;
  /** Die angenommene Tiergestalt; null in eigener Gestalt */
  readonly form: Monster | null;
}

/**
 * Der Bogen mit Ausrüstung: Rüstung und Magie am Körper fließen ein, danach – mit der Stärke des fertigen Bogens –
 * die Belastung, falls das Abenteuer die Variante nutzt. In Tiergestalt gelten stattdessen die Werte des Tiers.
 */
export function equippedSheet(character: EquippedCharacter, context: EquippedSheetContext): EquippedSheet {
  const byId = new Map(context.items.map((item) => [item.id, item]));
  const resolve = entryResolver((id) => byId.get(id) ?? null, character.edition);
  const resolved = resolveBuild(character.build, context.catalog);
  const input = sheetInputOf(resolved);
  const weight = carriedWeight(character.inventory, resolve);
  if (input === null) {
    return { sheet: null, inventory: inventoryView(character.inventory, { resolve, weight, encumbrance: null }) };
  }
  const equipment = equipmentOf(character.inventory, resolve);
  const { sheet, encumbrance } = sheetWithEquipment(character, {
    input,
    equipment,
    resolved,
    weight,
    rule: context.encumbrance,
    form: context.form,
  });
  const training = [...weaponTrainingOf(resolved, context.catalog), ...equipment.proficiencies.weapons];
  const attackOf = attacksWith(sheet, { training, effects: character.state.effects });
  return { sheet, inventory: inventoryView(character.inventory, { resolve, weight, encumbrance, attackOf }) };
}

/** Übung aus Klasse und Gegenständen; was nur für eine Waffe gilt, kommt aus ihr selbst und ihren Schaltern. */
function attacksWith(
  sheet: DerivedSheet,
  context: { readonly training: readonly string[]; readonly effects: CharacterState['effects'] },
): (entry: InventoryEntry, item: Item) => WeaponAttack | null {
  return (entry, item) =>
    weaponAttackOf(item, sheet, {
      proficient: isTrainedWith(item, context.training),
      ownChanges: ownChangesOf(entry, item, context.effects),
    });
}

function sheetWithEquipment(
  character: EquippedCharacter,
  context: {
    readonly input: SheetInput;
    readonly equipment: SheetEquipment;
    readonly resolved: ResolvedBuild;
    readonly weight: number;
    readonly rule: EncumbranceRule;
    readonly form: Monster | null;
  },
): { readonly sheet: DerivedSheet; readonly encumbrance: Encumbrance | null } {
  const equipped = withEquipment(context.input, context.equipment);
  // Ausrüstung verschmilzt mit der Gestalt oder fällt zu Boden; Belastung spielt dann keine Rolle.
  if (context.form !== null) {
    return {
      sheet: shapedSheet(character, { equipped, form: context.form, resolved: context.resolved }),
      encumbrance: null,
    };
  }
  const unencumbered = computeSheet(equipped, character.state, rulesetFor(character.edition));
  const encumbrance = encumbranceOf({
    rule: context.rule,
    weight: context.weight,
    strength: unencumbered.abilities.strength.score,
    size: sizeOf(context.resolved),
  });
  return { sheet: withEncumbrance(equipped, { character, unencumbered, encumbrance }), encumbrance };
}

function shapedSheet(
  character: EquippedCharacter,
  context: { readonly equipped: SheetInput; readonly form: Monster; readonly resolved: ResolvedBuild },
): DerivedSheet {
  return computeWildShapeSheet(context.equipped, {
    state: character.state,
    ruleset: rulesetFor(character.edition),
    form: context.form,
    boosts: wildShapeBoostsOf(context.resolved.features.map(({ feature }) => feature)),
  });
}

function withEncumbrance(
  input: SheetInput,
  context: {
    readonly character: EquippedCharacter;
    readonly unencumbered: DerivedSheet;
    readonly encumbrance: Encumbrance | null;
  },
): DerivedSheet {
  const feature = encumbranceFeature(context.encumbrance);
  if (feature === null) {
    return context.unencumbered;
  }
  const { character } = context;
  return computeSheet(
    { ...input, features: [...input.features, feature] },
    character.state,
    rulesetFor(character.edition),
  );
}

function inventoryView(
  inventory: Inventory,
  context: {
    readonly resolve: EntryResolver;
    readonly weight: number;
    readonly encumbrance: Encumbrance | null;
    readonly attackOf?: (entry: InventoryEntry, item: Item) => WeaponAttack | null;
  },
): InventoryView {
  return {
    entries: inventory.entries.map((entry) => {
      const item = context.resolve(entry);
      return { entry, item, attack: item === null ? null : (context.attackOf?.(entry, item) ?? null) };
    }),
    coins: inventory.coins,
    attuned: attunedCount(inventory),
    weight: context.weight,
    encumbrance: context.encumbrance,
  };
}

/** Kleine und mittelgroße Völker tragen gleich viel; gewählt wird die erste genannte Größe. */
function sizeOf(resolved: ResolvedBuild): CreatureSize {
  return resolved.subspecies?.sizes[0] ?? resolved.species?.sizes[0] ?? 'medium';
}

/** Volle Waffenübung bringt nur die erste Klasse, jede weitere die aus der Tabelle der Klassenkombinationen. */
function weaponTrainingOf(resolved: ResolvedBuild, catalog: BuildCatalog): string[] {
  return resolved.build.classes.map(({ characterClass }, index) => {
    if (characterClass.source === 'custom') {
      return ALL_WEAPONS;
    }
    const entry = catalog.classes.find((candidate) => candidate.id === characterClass.id);
    if (entry === undefined) {
      return '';
    }
    return index === 0 ? entry.weaponProficiencies : (multiclassWeaponTraining(entry.key) ?? '');
  });
}
