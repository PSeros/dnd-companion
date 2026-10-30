import {
  attunedCount,
  type BuildCatalog,
  carriedWeight,
  type CharacterBuild,
  type CharacterState,
  type Coins,
  computeSheet,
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
  multiclassWeaponTraining,
  type ResolvedBuild,
  resolveBuild,
  rulesetFor,
  type SheetInput,
  sheetInputOf,
  type WeaponAttack,
  weaponAttackOf,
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

/**
 * Der Bogen mit Ausrüstung: Rüstung und Magie am Körper fließen ein, danach – mit der Stärke des fertigen Bogens –
 * die Belastung, falls das Abenteuer die Variante nutzt.
 */
export function equippedSheet(
  character: EquippedCharacter,
  context: { readonly catalog: BuildCatalog; readonly items: readonly Item[]; readonly encumbrance: EncumbranceRule },
): EquippedSheet {
  const byId = new Map(context.items.map((item) => [item.id, item]));
  const resolve = entryResolver((id) => byId.get(id) ?? null, character.edition);
  const resolved = resolveBuild(character.build, context.catalog);
  const input = sheetInputOf(resolved);
  const weight = carriedWeight(character.inventory, resolve);
  if (input === null) {
    return { sheet: null, inventory: inventoryView(character.inventory, { resolve, weight, encumbrance: null }) };
  }
  const { sheet, encumbrance } = sheetWithEquipment(character, {
    input,
    resolve,
    resolved,
    weight,
    rule: context.encumbrance,
  });
  const training = weaponTrainingOf(resolved, context.catalog);
  return {
    sheet,
    inventory: inventoryView(character.inventory, {
      resolve,
      weight,
      encumbrance,
      attackOf: (item) => weaponAttackOf(item, sheet, { proficient: isTrainedWith(item, training) }),
    }),
  };
}

function sheetWithEquipment(
  character: EquippedCharacter,
  context: {
    readonly input: SheetInput;
    readonly resolve: EntryResolver;
    readonly resolved: ResolvedBuild;
    readonly weight: number;
    readonly rule: EncumbranceRule;
  },
): { readonly sheet: DerivedSheet; readonly encumbrance: Encumbrance | null } {
  const equipped = withEquipment(context.input, equipmentOf(character.inventory, context.resolve));
  const unencumbered = computeSheet(equipped, character.state, rulesetFor(character.edition));
  const encumbrance = encumbranceOf({
    rule: context.rule,
    weight: context.weight,
    strength: unencumbered.abilities.strength.score,
    size: sizeOf(context.resolved),
  });
  return { sheet: withEncumbrance(equipped, { character, unencumbered, encumbrance }), encumbrance };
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
    readonly attackOf?: (item: Item) => WeaponAttack | null;
  },
): InventoryView {
  return {
    entries: inventory.entries.map((entry) => {
      const item = context.resolve(entry);
      return { entry, item, attack: item === null ? null : (context.attackOf?.(item) ?? null) };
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
