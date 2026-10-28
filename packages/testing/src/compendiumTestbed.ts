import {
  CreateHomebrewEntry,
  DeleteHomebrewEntry,
  GetFeature,
  GetHomebrewEntry,
  GetSpell,
  ListConditions,
  ListContentPacks,
  ListMyHomebrew,
  SearchCompendium,
  SearchFeatures,
  SearchSpells,
  ShareHomebrewEntry,
  UnshareHomebrewEntry,
  UpdateHomebrewEntry,
} from '@dnd/application';
import type {
  ConditionRule,
  ContentPack,
  Edition,
  Feature,
  HomebrewContent,
  HomebrewId,
  Spell,
  SpellData,
  UserId,
} from '@dnd/domain';
import { CampaignTestbed } from './campaignTestbed';
import { InMemoryCompendiumCatalog } from './inMemoryCompendiumCatalog';
import { SequentialIdGenerator } from './sequentialIdGenerator';

/**
 * Test-DSL für Kompendium und Homebrew: unveränderliche Inhalte (SRD, Inhaltspakete) aus dem Konstruktor, Abenteuer
 * aus dem CampaignTestbed.
 */
export class CompendiumTestbed extends CampaignTestbed {
  private readonly compendiumDeps;

  readonly searchSpells;
  readonly getSpell;
  readonly searchFeatures;
  readonly getFeature;
  readonly listConditions;
  readonly listContentPacks;
  readonly searchCompendium;
  readonly createHomebrew;
  readonly updateHomebrew;
  readonly deleteHomebrew;
  readonly getHomebrew;
  readonly listMyHomebrew;
  readonly shareHomebrew;
  readonly unshareHomebrew;

  constructor(
    content: {
      spells?: readonly Spell[];
      features?: readonly Feature[];
      conditions?: readonly ConditionRule[];
      packs?: readonly ContentPack[];
    } = {},
  ) {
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
    this.listContentPacks = new ListContentPacks(this.compendiumDeps);
    this.searchCompendium = new SearchCompendium(this.compendiumDeps);
    this.createHomebrew = new CreateHomebrewEntry(this.compendiumDeps);
    this.updateHomebrew = new UpdateHomebrewEntry(this.compendiumDeps);
    this.deleteHomebrew = new DeleteHomebrewEntry(this.compendiumDeps);
    this.getHomebrew = new GetHomebrewEntry(this.compendiumDeps);
    this.listMyHomebrew = new ListMyHomebrew(this.compendiumDeps);
    this.shareHomebrew = new ShareHomebrewEntry(this.compendiumDeps);
    this.unshareHomebrew = new UnshareHomebrewEntry(this.compendiumDeps);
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
