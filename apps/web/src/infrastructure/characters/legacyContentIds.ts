import type {
  BuildChoice,
  CharacterBuild,
  CharacterSpell,
  CharacterState,
  ClassLevels,
  Edition,
  Inventory,
  InventoryEntry,
  ItemReference,
} from '@dnd/domain';

const LEGACY_PREFIX = /^(?:srd51|srd521|pack:[^:]+):/;
const FEATURE_POOL_PREFIX = 'feature:';
/** Der Extraktor lieferte die Umlaute zerlegt, die Kennung verlor sie; heute stimmt sie mit 2014 überein. */
const RENAMED: Readonly<Record<string, string>> = {
  '2024:zauberflugel': '2024:zauberfluegel',
  '2024:geflugelte-stiefel': '2024:gefluegelte-stiefel',
};

/**
 * Früher hing die Kennung an der Quelle (`srd51:feuerball`, `pack:vault-2014:hexenpfeil`). Seit sie nur noch an
 * Regelversion und Kennung hängt, übersetzt der Adapter gespeicherte Verweise beim Lesen; gespeichert wird dann neu.
 */
export function currentContentId(id: string, edition: Edition): string {
  const current = id.replace(LEGACY_PREFIX, `${edition}:`);
  return RENAMED[current] ?? current;
}

export function buildWithCurrentIds(build: CharacterBuild, edition: Edition): CharacterBuild {
  const current = (id: string) => currentContentId(id, edition);
  return {
    ...build,
    species: choiceWithCurrentId(build.species, edition),
    subspecies: build.subspecies === null ? null : { ...build.subspecies, id: current(build.subspecies.id) },
    classes: build.classes.map((levels) => classLevelsWithCurrentIds(levels, edition)),
    background: choiceWithCurrentId(build.background, edition),
    featureChoices: build.featureChoices.map((selection) => ({
      featureId: current(selection.featureId),
      picks: selection.picks.map((pick) => ({ ...pick, id: current(pick.id) })),
    })),
  };
}

export function spellsWithCurrentIds(spells: readonly CharacterSpell[], edition: Edition): CharacterSpell[] {
  return spells.map((entry) => ({
    ...entry,
    spell: { ...entry.spell, id: currentContentId(entry.spell.id, edition) },
  }));
}

export function inventoryWithCurrentIds(inventory: Inventory, edition: Edition): Inventory {
  return { ...inventory, entries: inventory.entries.map((entry) => entryWithCurrentIds(entry, edition)) };
}

/** Anwendungen von Merkmalen zählen unter `feature:<Kennung>`. */
export function stateWithCurrentIds(state: CharacterState, edition: Edition): CharacterState {
  const resourcesUsed = Object.fromEntries(
    Object.entries(state.resourcesUsed).map(([poolId, used]) => [poolIdWithCurrentId(poolId, edition), used]),
  );
  return { ...state, resourcesUsed };
}

function choiceWithCurrentId<T>(choice: BuildChoice<T> | null, edition: Edition): BuildChoice<T> | null {
  return choice?.source === 'compendium' ? { ...choice, id: currentContentId(choice.id, edition) } : choice;
}

function classLevelsWithCurrentIds(levels: ClassLevels, edition: Edition): ClassLevels {
  return {
    ...levels,
    characterClass: choiceWithCurrentId(levels.characterClass, edition) ?? levels.characterClass,
    levelUps: levels.levelUps.map((levelUp) =>
      levelUp.feat?.kind === 'feat'
        ? { ...levelUp, feat: { ...levelUp.feat, id: currentContentId(levelUp.feat.id, edition) } }
        : levelUp,
    ),
  };
}

function entryWithCurrentIds(entry: InventoryEntry, edition: Edition): InventoryEntry {
  const item =
    entry.item.source === 'compendium'
      ? { ...entry.item, reference: referenceWithCurrentId(entry.item.reference, edition) }
      : entry.item;
  const baseItem = entry.baseItem === null ? null : referenceWithCurrentId(entry.baseItem, edition);
  return { ...entry, item, baseItem };
}

function referenceWithCurrentId(reference: ItemReference, edition: Edition): ItemReference {
  return { ...reference, id: currentContentId(reference.id, edition) };
}

function poolIdWithCurrentId(poolId: string, edition: Edition): string {
  return poolId.startsWith(FEATURE_POOL_PREFIX)
    ? FEATURE_POOL_PREFIX + currentContentId(poolId.slice(FEATURE_POOL_PREFIX.length), edition)
    : poolId;
}
