import {
  CreateHomebrewEntry,
  DeleteHomebrewEntry,
  GetBackground,
  GetClass,
  GetFeature,
  GetHomebrewEntry,
  GetItem,
  GetMonster,
  GetSpecies,
  GetSpell,
  ListBackgrounds,
  ListClasses,
  ListConditions,
  ListContentPacks,
  ListMyHomebrew,
  ListSpecies,
  SearchCompendium,
  SearchFeatures,
  SearchItems,
  SearchMonsters,
  SearchSpells,
  ShareHomebrewEntry,
  UnshareHomebrewEntry,
  UpdateHomebrewEntry,
} from '@dnd/application';
import type { Edition, HomebrewContent, HomebrewId, SpellData, UserId } from '@dnd/domain';
import { CampaignTestbed } from './campaignTestbed';
import { type CatalogContent, InMemoryCompendiumCatalog } from './inMemoryCompendiumCatalog';
import { SequentialIdGenerator } from './sequentialIdGenerator';

/**
 * Test-DSL für Kompendium und Homebrew: unveränderliche Inhalte (SRD, Inhaltspakete) aus dem Konstruktor, Abenteuer
 * aus dem CampaignTestbed.
 */
export class CompendiumTestbed extends CampaignTestbed {
  protected readonly compendiumDeps;

  readonly searchSpells;
  readonly getSpell;
  readonly searchFeatures;
  readonly getFeature;
  readonly listConditions;
  readonly listClasses;
  readonly getClass;
  readonly listSpecies;
  readonly getSpecies;
  readonly listBackgrounds;
  readonly getBackground;
  readonly listContentPacks;
  readonly searchCompendium;
  /** Schatzkammer: Suche und Detail */
  readonly items;
  readonly createHomebrew;
  readonly updateHomebrew;
  readonly deleteHomebrew;
  readonly getHomebrew;
  readonly listMyHomebrew;
  readonly shareHomebrew;
  readonly unshareHomebrew;

  constructor(content: CatalogContent = {}) {
    super();
    this.compendiumDeps = {
      catalog: new InMemoryCompendiumCatalog(content),
      unitOfWork: this.unitOfWork,
      clock: this.clock,
      ids: new SequentialIdGenerator('homebrew'),
    };
    this.searchSpells = new SearchSpells(this.compendiumDeps);
    this.getSpell = new GetSpell(this.compendiumDeps);
    this.searchFeatures = new SearchFeatures(this.compendiumDeps);
    this.getFeature = new GetFeature(this.compendiumDeps);
    this.listConditions = new ListConditions(this.compendiumDeps);
    this.listClasses = new ListClasses(this.compendiumDeps);
    this.getClass = new GetClass(this.compendiumDeps);
    this.listSpecies = new ListSpecies(this.compendiumDeps);
    this.getSpecies = new GetSpecies(this.compendiumDeps);
    this.listBackgrounds = new ListBackgrounds(this.compendiumDeps);
    this.getBackground = new GetBackground(this.compendiumDeps);
    this.listContentPacks = new ListContentPacks(this.compendiumDeps);
    this.searchCompendium = new SearchCompendium(this.compendiumDeps);
    this.items = { search: new SearchItems(this.compendiumDeps), get: new GetItem(this.compendiumDeps) };
    this.createHomebrew = new CreateHomebrewEntry(this.compendiumDeps);
    this.updateHomebrew = new UpdateHomebrewEntry(this.compendiumDeps);
    this.deleteHomebrew = new DeleteHomebrewEntry(this.compendiumDeps);
    this.getHomebrew = new GetHomebrewEntry(this.compendiumDeps);
    this.listMyHomebrew = new ListMyHomebrew(this.compendiumDeps);
    this.shareHomebrew = new ShareHomebrewEntry(this.compendiumDeps);
    this.unshareHomebrew = new UnshareHomebrewEntry(this.compendiumDeps);
  }

  get monsters() {
    return { search: new SearchMonsters(this.compendiumDeps), get: new GetMonster(this.compendiumDeps) };
  }

  async homebrewSpell(ownerId: UserId, spell: Partial<HomebrewSpellInput> & { name: string }): Promise<HomebrewId> {
    const { edition = '2014', ...fields } = spell;
    const { id } = await this.createHomebrew.execute({ actorId: ownerId, edition, content: aHomebrewSpell(fields) });
    return id;
  }
}

type HomebrewSpellInput = SpellData & { edition: Edition };

/** Inhalt eines Homebrew-Zaubers mit sinnvollen Vorgaben */
export function aHomebrewSpell(changes: Partial<SpellData> = {}): HomebrewContent {
  return { kind: 'spell', spell: { ...DEFAULT_SPELL, ...changes } };
}

const DEFAULT_SPELL: SpellData = {
  name: 'Homebrew-Zauber',
  level: 1,
  school: 'enchantment',
  ritual: false,
  concentration: false,
  castingTime: '1 Aktion',
  range: '9 m',
  components: { verbal: true, somatic: false, material: null },
  duration: 'Unmittelbar',
  classes: ['bard'],
  description: 'Eigener Zauber.',
  higherLevels: null,
};
