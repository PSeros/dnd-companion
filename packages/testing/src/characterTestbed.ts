import {
  CreateCharacter,
  DeleteCharacter,
  GetCharacter,
  GetCharacterPortrait,
  ListBuildOptions,
  ListMyCharacters,
  RemoveCharacterPortrait,
  SetCharacterPortrait,
  UpdateCharacterNotes,
} from '@dnd/application';
import { type CharacterBuild, type CharacterId, EMPTY_BUILD, type UserId } from '@dnd/domain';
import { aBackground, aClass, aFeature, aSpecies } from './compendiumBuilders';
import { CompendiumTestbed } from './compendiumTestbed';
import type { CatalogContent } from './inMemoryCompendiumCatalog';
import { PassThroughImageProcessor } from './passThroughImageProcessor';
import { SequentialIdGenerator } from './sequentialIdGenerator';

const wizard = aClass({
  name: 'Magier',
  key: 'wizard',
  hitDie: 6,
  savingThrows: ['intelligence', 'wisdom'],
  skillChoice: { count: 2, options: ['arcana', 'history', 'insight', 'religion'] },
  spellcasting: { ability: 'intelligence', progression: 'full' },
  subclassLevel: 2,
});
const elf = aSpecies({ name: 'Elf', abilityScoreIncrease: { fixed: { dexterity: 2 }, choice: null } });
const highElf = aSpecies({
  name: 'Hochelf',
  parent: 'Elf',
  sizes: [],
  speed: null,
  abilityScoreIncrease: { fixed: { intelligence: 1 }, choice: null },
});
const acolyte = aBackground({ name: 'Tempeldiener', skillProficiencies: ['insight', 'religion'] });

/** Ein kleiner Katalog nach SRD 5.1: Magier, Elf mit Hochelf, Tempeldiener */
export const CHARACTER_CATALOG: CatalogContent = {
  classes: [wizard],
  species: [elf, highElf],
  backgrounds: [acolyte],
  features: [
    aFeature({
      name: 'Hervorrufungsexperte',
      kind: 'subclassFeature',
      origin: 'Hervorrufer',
      characterClass: 'wizard',
      level: 2,
    }),
    aFeature({ name: 'Arkane Tradition', origin: 'Magier', characterClass: 'wizard', level: 2 }),
    aFeature({
      name: 'Dunkelsicht',
      kind: 'speciesTrait',
      origin: 'Elf',
      characterClass: null,
      species: 'Elf',
      level: null,
    }),
  ],
};

/** Ein gültiger Hochelf-Magier mit Standardreihe – TP 7 auf Stufe 1 */
export const HIGH_ELF_WIZARD_BUILD: CharacterBuild = {
  ...EMPTY_BUILD,
  species: { source: 'compendium', id: elf.id, name: elf.name },
  subspecies: { id: highElf.id, name: highElf.name },
  classes: [{ characterClass: { source: 'compendium', id: wizard.id, name: wizard.name }, level: 1, subclass: null }],
  background: { source: 'compendium', id: acolyte.id, name: acolyte.name },
  abilityScoreMethod: 'standardArray',
  baseAbilityScores: { strength: 8, dexterity: 14, constitution: 13, intelligence: 15, wisdom: 12, charisma: 10 },
  classSkills: ['arcana', 'history'],
};

/** Test-DSL für Charaktere: Kompendium (Standard: CHARACTER_CATALOG) plus Charakter-Use-Cases */
export class CharacterTestbed extends CompendiumTestbed {
  readonly listBuildOptions;
  readonly createCharacter;
  readonly listMyCharacters;
  readonly getCharacter;
  readonly deleteCharacter;
  readonly setPortrait;
  readonly removePortrait;
  readonly getPortrait;
  readonly updateNotes;

  constructor(content: CatalogContent = CHARACTER_CATALOG) {
    super(content);
    const deps = {
      ...this.compendiumDeps,
      ids: new SequentialIdGenerator('character'),
      images: new PassThroughImageProcessor(),
    };
    this.listBuildOptions = new ListBuildOptions(deps);
    this.createCharacter = new CreateCharacter(deps);
    this.listMyCharacters = new ListMyCharacters(deps);
    this.getCharacter = new GetCharacter(deps);
    this.deleteCharacter = new DeleteCharacter(deps);
    this.setPortrait = new SetCharacterPortrait(deps);
    this.removePortrait = new RemoveCharacterPortrait(deps);
    this.getPortrait = new GetCharacterPortrait(deps);
    this.updateNotes = new UpdateCharacterNotes(deps);
  }

  async characterOf(ownerId: UserId, name = 'Elaria'): Promise<CharacterId> {
    const { characterId } = await this.createCharacter.execute({
      actorId: ownerId,
      name,
      edition: '2014',
      build: HIGH_ELF_WIZARD_BUILD,
    });
    return characterId;
  }
}
