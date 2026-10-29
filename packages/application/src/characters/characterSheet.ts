import {
  type BuildCatalog,
  type CharacterBuild,
  type CharacterState,
  computeSheet,
  type DerivedSheet,
  type Edition,
  resolveBuild,
  rulesetFor,
  sheetInputOf,
} from '@dnd/domain';

/** Der berechnete Bogen eines Aufbaus; null, solange keine Klasse gewählt ist */
export function characterSheet(
  character: { readonly edition: Edition; readonly build: CharacterBuild; readonly state: CharacterState },
  catalog: BuildCatalog,
): DerivedSheet | null {
  const input = sheetInputOf(resolveBuild(character.build, catalog));
  return input === null ? null : computeSheet(input, character.state, rulesetFor(character.edition));
}
