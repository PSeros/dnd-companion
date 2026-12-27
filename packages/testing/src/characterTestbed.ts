import {
  AssignCharacterToCampaign,
  ChangeAdjustments,
  ChangeCharacterState,
  ChangeEncounter,
  CreateEncounter,
  DeleteEncounter,
  ChangeInventory,
  ChangeSpells,
  ChangeCompanions,
  ChangeWildShape,
  CreateCharacter,
  DeleteCharacter,
  EndEncounter,
  EnterInitiative,
  GetBattleBar,
  GetCampaignHeroes,
  GetComrades,
  GetCampaignNavigation,
  GetCharacter,
  GetCharacterPortrait,
  GetCharacterProfile,
  GetEncounter,
  GetSavedEncounter,
  GetLevelUpOptions,
  LatestCampaignEvent,
  CampaignNewsSince,
  PassTime,
  LevelUpCharacter,
  ListBuildOptions,
  ListLiveCampaigns,
  ListSavedEncounters,
  ListMyCharacters,
  RecallEncounter,
  RemoveCharacterPortrait,
  SearchFoes,
  PreviewEncounterImport,
  ImportEncounter,
  ExportEncounter,
  SetCharacterPortrait,
  UnassignCharacter,
  UpdateCharacter,
  UpdateCharacterNotes,
  UpdateCharacterProfile,
} from '@dnd/application';
import {
  type CharacterBuild,
  type CharacterId,
  type Effect,
  EMPTY_BUILD,
  NO_ITEM_MECHANICS,
  passiveMechanics,
  type UserId,
} from '@dnd/domain';
import { aBackground, aClass, aFeature, anItem, aSpecies, aSpell } from './compendiumBuilders';
import { CompendiumTestbed } from './compendiumTestbed';
import type { CatalogContent } from './inMemoryCompendiumCatalog';
import { PassThroughImageProcessor } from './passThroughImageProcessor';
import { ScriptedRandomSource } from './scriptedRandomSource';
import { SequentialIdGenerator } from './sequentialIdGenerator';

const wizard = aClass({
  name: 'Magier',
  key: 'wizard',
  hitDie: 6,
  savingThrows: ['intelligence', 'wisdom'],
  skillChoice: { count: 2, options: ['arcana', 'history', 'insight', 'religion'] },
  spellcasting: { ability: 'intelligence', progression: 'full' },
  spellPreparation: {
    mode: 'spellbook',
    spells: { kind: 'levelPlusModifier', divisor: 1 },
    cantripsColumn: 'Bekannte Zaubertricks',
  },
  resources: [
    {
      id: 'wizard.arcaneRecovery',
      name: 'Arkane Erholung',
      levels: { from: 1, to: 20 },
      uses: { kind: 'steps', steps: [[1, 1]] },
      recharges: [{ on: 'longRest', amount: 'all' }],
    },
  ],
  subclassLevel: 2,
  featLevels: [{ level: 4, grant: 'abilityScoreImprovement' }],
  table: {
    columns: ['Übungsbonus', 'Bekannte Zaubertricks'],
    rows: Array.from({ length: 20 }, (_, index) => [`+${2 + Math.floor(index / 4)}`, index < 3 ? '3' : '4']),
  },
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

const armor = (type: 'light' | 'medium' | 'heavy' | 'shield', armorClass: number) => ({
  type,
  armorClass,
  strength: null,
  stealthDisadvantage: false,
});

/** Ausrüstung nach SRD 5.1: Rüstungen, Waffen, ein Rucksack samt Paket, ein magischer Ring und Armschienen */
export const CHARACTER_ITEMS = [
  anItem({ name: 'Kettenhemd', category: 'armor', weight: 10, armor: armor('medium', 13) }),
  anItem({ name: 'Schild', category: 'armor', weight: 3, armor: armor('shield', 2) }),
  anItem({
    name: 'Dolch',
    category: 'weapon',
    weight: 0.5,
    weapon: {
      category: 'simple',
      kind: 'melee',
      damage: { dice: '1W4', type: 'piercing' },
      extraDamage: [],
      ability: null,
      versatileDice: null,
      range: { normal: 6, long: 18 },
      properties: ['finesse', 'light', 'thrown'],
      propertiesText: 'Finesse, leicht, Wurfwaffe (Reichweite 6/18)',
      mastery: null,
    },
  }),
  anItem({ name: 'Rucksack', weight: 2.5, container: { capacity: 15, weightless: false } }),
  anItem({ name: 'Fackel', weight: 0.5 }),
  anItem({
    name: 'Entdeckerausrüstung',
    slug: 'entdeckerausruestung',
    weight: 7.5,
    contents: [
      { slug: 'rucksack', quantity: 1 },
      { slug: 'fackel', quantity: 10 },
    ],
  }),
  anItem({
    name: 'Ring des Schutzes',
    slug: 'ring-des-schutzes',
    category: 'ring',
    rarity: 'rare',
    attunement: true,
    weight: null,
    mechanics: passiveMechanics([{ kind: 'stat', stat: 'armorClass', operation: 'add', value: 1 }]),
  }),
  anItem({
    name: 'Langbogen',
    category: 'weapon',
    weight: 1,
    weapon: {
      category: 'martial',
      kind: 'ranged',
      damage: { dice: '1W8', type: 'piercing' },
      extraDamage: [],
      ability: null,
      versatileDice: null,
      range: { normal: 45, long: 180 },
      properties: ['ammunition', 'heavy', 'twoHanded'],
      propertiesText: 'Geschosse (Reichweite 45/180), schwer, zweihändig',
      mastery: null,
    },
  }),
  anItem({
    name: 'Armschienen des Bogenschützen',
    slug: 'armschienen-des-bogenschuetzen',
    category: 'wondrous',
    rarity: 'uncommon',
    attunement: true,
    weight: null,
    mechanics: {
      ...NO_ITEM_MECHANICS,
      passive: [{ change: { kind: 'weaponBonus', attack: 0, damage: 2, when: 'bow' } }],
      grants: { ...NO_ITEM_MECHANICS.grants, weapons: ['Langbogen, Kurzbogen'] },
    },
  }),
];

/** Zauber nach SRD 5.1: ein Zaubertrick, Grad 1 und 2, ein Ritual mit Konzentration, einer nur für Kleriker */
export const CHARACTER_SPELLS = [
  aSpell({ name: 'Feuerpfeil', level: 0 }),
  aSpell({ name: 'Magisches Geschoss', level: 1 }),
  aSpell({ name: 'Magie entdecken', level: 1, school: 'divination', ritual: true, concentration: true }),
  aSpell({ name: 'Spinnennetz', level: 2, school: 'conjuration', concentration: true }),
  aSpell({ name: 'Heilendes Wort', level: 1, classes: ['cleric', 'bard'] }),
  aSpell({
    name: 'Magisches Geschoss',
    slug: 'magisches-geschoss',
    id: '2024:magisches-geschoss',
    source: 'srd521',
    edition: '2024',
  }),
];

/** Ein kleiner Katalog nach SRD 5.1: Magier, Elf mit Hochelf, Tempeldiener */
export const CHARACTER_CATALOG: CatalogContent = {
  classes: [wizard],
  species: [elf, highElf],
  backgrounds: [acolyte],
  items: CHARACTER_ITEMS,
  spells: CHARACTER_SPELLS,
  features: [
    aFeature({
      name: 'Hervorrufungsexperte',
      kind: 'subclassFeature',
      origin: 'Hervorrufer',
      characterClass: 'wizard',
      level: 2,
    }),
    aFeature({ name: 'Arkane Tradition', origin: 'Magier', characterClass: 'wizard', level: 2 }),
    aFeature({ name: 'Ringer', kind: 'feat', origin: '', characterClass: null, level: null }),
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
  classes: [
    {
      characterClass: { source: 'compendium', id: wizard.id, name: wizard.name },
      level: 1,
      subclass: null,
      levelUps: [],
    },
  ],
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
  readonly changeInventory;
  readonly changeSpells;
  readonly changeState;
  readonly changeWildShape;
  readonly changeCompanions;
  readonly assignToCampaign;
  readonly unassign;
  readonly getProfile;
  readonly updateProfile;
  readonly getCampaignHeroes;
  readonly getComrades;
  readonly levelUp;
  readonly changeAdjustments;
  readonly getLevelUpOptions;
  readonly updateCharacter;
  /** Würfe, die der Server würfeln würde (etwa die Initiative der Gegner); Tests legen sie mit `enqueue` fest. */
  readonly dice = new ScriptedRandomSource([]);
  /** Erst nach `super` verfügbar, darum als Feld: Kompendium und Benutzer kommen von der Basisklasse. */
  protected readonly characterDeps = {
    ...this.compendiumDeps,
    random: this.dice,
    ids: new SequentialIdGenerator('character'),
    images: new PassThroughImageProcessor(),
    users: this.users,
    eventFeed: this.unitOfWork,
  };
  readonly createEncounter = new CreateEncounter(this.characterDeps);
  readonly recallEncounter = new RecallEncounter(this.characterDeps);
  readonly deleteEncounter = new DeleteEncounter(this.characterDeps);
  readonly listSavedEncounters = new ListSavedEncounters(this.characterDeps);
  readonly getSavedEncounter = new GetSavedEncounter(this.characterDeps);
  readonly changeEncounter = new ChangeEncounter(this.characterDeps);
  readonly endEncounter = new EndEncounter(this.characterDeps);
  readonly enterInitiative = new EnterInitiative(this.characterDeps);
  readonly getEncounter = new GetEncounter(this.characterDeps);
  readonly getBattleBar = new GetBattleBar(this.characterDeps);
  readonly getCampaignNavigation = new GetCampaignNavigation(this.characterDeps);
  readonly searchFoes = new SearchFoes(this.characterDeps);
  readonly previewEncounterImport = new PreviewEncounterImport(this.characterDeps);
  readonly importEncounter = new ImportEncounter(this.characterDeps);
  readonly exportEncounter = new ExportEncounter(this.characterDeps);
  readonly listLiveCampaigns = new ListLiveCampaigns(this.characterDeps);
  readonly latestCampaignEvent = new LatestCampaignEvent(this.characterDeps);
  readonly campaignNewsSince = new CampaignNewsSince(this.characterDeps);
  readonly passTime = new PassTime(this.characterDeps);

  constructor(content: CatalogContent = CHARACTER_CATALOG) {
    super(content);
    const deps = this.characterDeps;
    this.listBuildOptions = new ListBuildOptions(deps);
    this.createCharacter = new CreateCharacter(deps);
    this.listMyCharacters = new ListMyCharacters(deps);
    this.getCharacter = new GetCharacter(deps);
    this.deleteCharacter = new DeleteCharacter(deps);
    this.setPortrait = new SetCharacterPortrait(deps);
    this.removePortrait = new RemoveCharacterPortrait(deps);
    this.getPortrait = new GetCharacterPortrait(deps);
    this.updateNotes = new UpdateCharacterNotes(deps);
    this.changeInventory = new ChangeInventory(deps);
    this.changeSpells = new ChangeSpells(deps);
    this.changeState = new ChangeCharacterState(deps);
    this.changeWildShape = new ChangeWildShape(deps);
    this.changeCompanions = new ChangeCompanions(deps);
    this.assignToCampaign = new AssignCharacterToCampaign(deps);
    this.unassign = new UnassignCharacter(deps);
    this.getProfile = new GetCharacterProfile(deps);
    this.updateProfile = new UpdateCharacterProfile(deps);
    this.getCampaignHeroes = new GetCampaignHeroes(deps);
    this.getComrades = new GetComrades(deps);
    this.levelUp = new LevelUpCharacter(deps);
    this.changeAdjustments = new ChangeAdjustments(deps);
    this.getLevelUpOptions = new GetLevelUpOptions(deps);
    this.updateCharacter = new UpdateCharacter(deps);
  }

  /** Legt eine Wirkung direkt auf das erste Wesen, wenn ein Test nicht das Wirken selbst prüft */
  async seedCompanionEffect(characterId: CharacterId, effect: Effect): Promise<void> {
    await this.unitOfWork.run(async ({ characters }) => {
      const character = await characters.findById(characterId);
      if (character !== null) {
        const companions = character.companions.map((companion, index) =>
          index === 0 ? { ...companion, effects: [effect] } : companion,
        );
        await characters.save({ ...character, companions });
      }
    });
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
