import {
  ChangeWikiPageAudience,
  CreateWikiPage,
  CreateWikiPageFromTemplate,
  CreateWikiTemplate,
  DeleteWikiPage,
  DeleteWikiTemplate,
  GetWikiPage,
  GetWikiPageExcerpt,
  GetWikiPageImage,
  RemoveWikiPageImage,
  SetWikiPageImage,
  ListWikiPages,
  ListWikiTemplates,
  ResolveWikiLinks,
  UpdateWikiPage,
  UpdateWikiTemplate,
} from '@dnd/application';
import { type CatalogContent, InMemoryCompendiumCatalog } from './inMemoryCompendiumCatalog';
import { PassThroughImageProcessor } from './passThroughImageProcessor';
import { SequentialIdGenerator } from './sequentialIdGenerator';
import { CampaignTestbed } from './campaignTestbed';

/** Test-DSL fürs Wiki: Abenteuer plus Seiten und Vorlagen */
export class WikiTestbed extends CampaignTestbed {
  private readonly wikiDeps;

  readonly listWikiPages: ListWikiPages;
  readonly getWikiPage: GetWikiPage;
  readonly getWikiPageExcerpt: GetWikiPageExcerpt;
  readonly createWikiPage: CreateWikiPage;
  readonly createWikiPageFromTemplate: CreateWikiPageFromTemplate;
  readonly updateWikiPage: UpdateWikiPage;
  readonly changeWikiPageAudience: ChangeWikiPageAudience;
  readonly deleteWikiPage: DeleteWikiPage;
  readonly resolveWikiLinks: ResolveWikiLinks;
  readonly setWikiPageImage: SetWikiPageImage;
  readonly removeWikiPageImage: RemoveWikiPageImage;
  readonly getWikiPageImage: GetWikiPageImage;
  readonly listWikiTemplates: ListWikiTemplates;
  readonly createWikiTemplate: CreateWikiTemplate;
  readonly updateWikiTemplate: UpdateWikiTemplate;
  readonly deleteWikiTemplate: DeleteWikiTemplate;

  constructor(content: CatalogContent = {}) {
    super();
    this.wikiDeps = {
      unitOfWork: this.unitOfWork,
      clock: this.clock,
      ids: new SequentialIdGenerator('wiki'),
      catalog: new InMemoryCompendiumCatalog(content),
      images: new PassThroughImageProcessor(),
    };
    this.listWikiPages = new ListWikiPages(this.wikiDeps);
    this.getWikiPage = new GetWikiPage(this.wikiDeps);
    this.getWikiPageExcerpt = new GetWikiPageExcerpt(this.wikiDeps);
    this.createWikiPage = new CreateWikiPage(this.wikiDeps);
    this.createWikiPageFromTemplate = new CreateWikiPageFromTemplate(this.wikiDeps);
    this.updateWikiPage = new UpdateWikiPage(this.wikiDeps);
    this.changeWikiPageAudience = new ChangeWikiPageAudience(this.wikiDeps);
    this.deleteWikiPage = new DeleteWikiPage(this.wikiDeps);
    this.resolveWikiLinks = new ResolveWikiLinks(this.wikiDeps);
    this.setWikiPageImage = new SetWikiPageImage(this.wikiDeps);
    this.removeWikiPageImage = new RemoveWikiPageImage(this.wikiDeps);
    this.getWikiPageImage = new GetWikiPageImage(this.wikiDeps);
    this.listWikiTemplates = new ListWikiTemplates(this.wikiDeps);
    this.createWikiTemplate = new CreateWikiTemplate(this.wikiDeps);
    this.updateWikiTemplate = new UpdateWikiTemplate(this.wikiDeps);
    this.deleteWikiTemplate = new DeleteWikiTemplate(this.wikiDeps);
  }
}
