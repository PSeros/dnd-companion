import {
  asWikiPageId,
  assertCanManageWikiPage,
  assertNoWikiPageCycle,
  type Campaign,
  contributionWithRenamedLinks,
  playSessionWithRenamedLinks,
  type CampaignId,
  changeWikiPageAudience,
  createWikiPage,
  isVisibleTo,
  noteWithRenamedLinks,
  reviseWikiPage,
  type UserId,
  type AudienceChoice,
  type WikiPage,
  type WikiPageContent,
  type WikiPageId,
  type WikiProperty,
  wikilinkKey,
  type WikiTemplate,
  wikiTemplateAsSeenBy,
  withRenamedLinks,
  type WikiTemplateId,
} from '@dnd/domain';
import { loadCampaignForMember } from '../campaigns/loadCampaignForMember';
import { ConcurrentModificationError, WikiPageNotFoundError, WikiTemplateNotFoundError } from '../errors';
import type { Clock } from '../ports/clock';
import type { IdGenerator } from '../ports/idGenerator';
import type { Repositories, UnitOfWork } from '../ports/unitOfWork';
import type { WikiPageRepository } from '../ports/wikiPageRepository';
import type { WikiTemplateRepository } from '../ports/wikiTemplateRepository';
import {
  loadVisibleWikiPage,
  pagesSeenBy,
  sessionsLinkingTo,
  wikiPageSummary,
  type WikiPageSummary,
  type WikiPageView,
  wikiPageView,
  withTemplateFields,
} from './wikiPageView';

interface WikiPageTarget {
  readonly actorId: UserId;
  readonly campaignId: CampaignId;
  readonly id: WikiPageId;
}

export class ListWikiPages {
  constructor(private readonly deps: { readonly unitOfWork: UnitOfWork }) {}

  async execute(input: {
    readonly actorId: UserId;
    readonly campaignId: CampaignId;
  }): Promise<readonly WikiPageSummary[]> {
    return this.deps.unitOfWork.run(async ({ campaigns, wikiPages }) => {
      const campaign = await loadCampaignForMember(campaigns, input.campaignId, input.actorId);
      const pages = await wikiPages.findByCampaign(campaign.id);
      return pagesSeenBy(campaign, pages, input.actorId)
        .map(wikiPageSummary)
        .sort((a, b) => a.title.localeCompare(b.title, 'de'));
    });
  }
}

export class GetWikiPage {
  constructor(private readonly deps: { readonly unitOfWork: UnitOfWork }) {}

  async execute(input: WikiPageTarget): Promise<WikiPageView> {
    return this.deps.unitOfWork.run(async (repositories) => {
      const { campaigns, wikiPages, wikiImages, wikiTemplates, playSessions, sessionContributions } = repositories;
      const campaign = await loadCampaignForMember(campaigns, input.campaignId, input.actorId);
      const pages = withTemplateFields(
        pagesSeenBy(campaign, await wikiPages.findByCampaign(campaign.id), input.actorId),
        await wikiTemplates.findByCampaign(campaign.id),
      );
      const page = pages.find((candidate) => candidate.id === input.id);
      if (page === undefined) {
        throw new WikiPageNotFoundError(input.id);
      }
      const imageUpdatedAt = await wikiImages.updatedAt(page.id);
      const sessionBacklinks = sessionsLinkingTo(campaign, {
        title: page.title,
        sessions: await playSessions.findByCampaign(campaign.id),
        contributions: await sessionContributions.findByCampaign(campaign.id),
        userId: input.actorId,
      });
      return wikiPageView(campaign, {
        page,
        visiblePages: pages,
        userId: input.actorId,
        imageUpdatedAt,
        sessionBacklinks,
      });
    });
  }
}

export class CreateWikiPage {
  constructor(
    private readonly deps: { readonly unitOfWork: UnitOfWork; readonly clock: Clock; readonly ids: IdGenerator },
  ) {}

  async execute(input: {
    readonly actorId: UserId;
    readonly campaignId: CampaignId;
    readonly content: WikiPageContent;
    readonly audience: AudienceChoice;
  }): Promise<{ readonly id: WikiPageId }> {
    return this.deps.unitOfWork.run(async ({ campaigns, wikiPages, events }) => {
      const campaign = await loadCampaignForMember(campaigns, input.campaignId, input.actorId);
      const page = createWikiPage(campaign, {
        id: asWikiPageId(this.deps.ids.next()),
        actorId: input.actorId,
        content: input.content,
        audience: input.audience,
        now: this.deps.clock.now(),
      });
      await assertNewParentAllowed(campaign, { wikiPages, page, actorId: input.actorId });
      await wikiPages.save(page);
      await events.record(campaign.id, []);
      return { id: page.id };
    });
  }
}

/** Kopiert die Vorlage in eine neue Seite; danach sind beide unabhängig. Mitspieler bekommen keine Geheimblöcke mit. */
export class CreateWikiPageFromTemplate {
  constructor(
    private readonly deps: { readonly unitOfWork: UnitOfWork; readonly clock: Clock; readonly ids: IdGenerator },
  ) {}

  async execute(input: {
    readonly actorId: UserId;
    readonly campaignId: CampaignId;
    readonly title: string;
    readonly templateId: WikiTemplateId | null;
    readonly audience: AudienceChoice;
  }): Promise<{ readonly id: WikiPageId }> {
    return this.deps.unitOfWork.run(async (repositories) => {
      const { campaigns, wikiPages, wikiTemplates, events } = repositories;
      const campaign = await loadCampaignForMember(campaigns, input.campaignId, input.actorId);
      const stored = input.templateId === null ? null : await wikiTemplates.findById(input.templateId);
      const template =
        stored?.campaignId === campaign.id ? wikiTemplateAsSeenBy(campaign, stored, input.actorId) : null;
      const page = createWikiPage(campaign, {
        id: asWikiPageId(this.deps.ids.next()),
        actorId: input.actorId,
        content: pageFromTemplate(input.title, template),
        audience: input.audience,
        now: this.deps.clock.now(),
      });
      await wikiPages.save(page);
      await events.record(campaign.id, []);
      return { id: page.id };
    });
  }
}

/** `version` ist der Stand, den der Benutzer bearbeitet hat: Wer zwischendurch gespeichert hat, wird nicht überschrieben. */
export class UpdateWikiPage {
  constructor(private readonly deps: { readonly unitOfWork: UnitOfWork; readonly clock: Clock }) {}

  async execute(
    input: WikiPageTarget & { readonly content: WikiPageContent; readonly version: number },
  ): Promise<{ readonly version: number }> {
    return this.deps.unitOfWork.run(async (repositories) => {
      const { campaigns, wikiPages, wikiTemplates, events } = repositories;
      const campaign = await loadCampaignForMember(campaigns, input.campaignId, input.actorId);
      const stored = await loadVisibleWikiPage(wikiPages, { campaign, id: input.id, userId: input.actorId });
      if (stored.version !== input.version) {
        throw new ConcurrentModificationError('WikiPage', input.id);
      }
      const chosen = input.content.parentId;
      const parentId = await parentAfterEdit({ wikiPages, stored, chosen, actorId: input.actorId });
      const revised = reviseWikiPage(campaign, stored, {
        actorId: input.actorId,
        content: { ...input.content, parentId },
        fields: await fieldsOfTemplate(wikiTemplates, { campaign, templateId: input.content.templateId }),
        now: this.deps.clock.now(),
      });
      if (parentId !== stored.parentId) {
        await assertNewParentAllowed(campaign, { wikiPages, page: revised, actorId: input.actorId });
      }
      await wikiPages.save(revised);
      await followRename(repositories, { stored, title: revised.title, now: this.deps.clock.now() });
      await events.record(campaign.id, []);
      return { version: revised.version + 1 };
    });
  }
}

export class ChangeWikiPageAudience {
  constructor(private readonly deps: { readonly unitOfWork: UnitOfWork; readonly clock: Clock }) {}

  async execute(input: WikiPageTarget & { readonly audience: AudienceChoice }): Promise<void> {
    await this.deps.unitOfWork.run(async ({ campaigns, wikiPages, events }) => {
      const campaign = await loadCampaignForMember(campaigns, input.campaignId, input.actorId);
      const page = await loadVisibleWikiPage(wikiPages, { campaign, id: input.id, userId: input.actorId });
      await wikiPages.save(
        changeWikiPageAudience(campaign, page, {
          actorId: input.actorId,
          audience: input.audience,
          now: this.deps.clock.now(),
        }),
      );
      await events.record(campaign.id, []);
    });
  }
}

/** Unterseiten rücken nach oben, statt mitzuverschwinden. */
export class DeleteWikiPage {
  constructor(private readonly deps: { readonly unitOfWork: UnitOfWork }) {}

  async execute(input: WikiPageTarget): Promise<void> {
    await this.deps.unitOfWork.run(async ({ campaigns, wikiPages, events }) => {
      const campaign = await loadCampaignForMember(campaigns, input.campaignId, input.actorId);
      const page = await loadVisibleWikiPage(wikiPages, { campaign, id: input.id, userId: input.actorId });
      assertCanManageWikiPage(campaign, page, input.actorId);
      const children = (await wikiPages.findByCampaign(campaign.id)).filter((child) => child.parentId === page.id);
      for (const child of children) {
        await wikiPages.save({ ...child, parentId: null });
      }
      await wikiPages.delete(page.id);
      await events.record(campaign.id, []);
    });
  }
}

/**
 * Links folgen einer umbenannten Seite, auch in Seiten, die der Benutzer nicht sieht; er erfährt davon nichts. Tragen
 * mehrere Seiten den alten oder neuen Titel, wäre unklar, wohin ein Link gehört: Dann bleiben die Links, wie sie sind.
 */
async function followRename(
  repositories: Pick<Repositories, 'wikiPages' | 'playSessions' | 'sessionContributions' | 'notes'>,
  change: { readonly stored: WikiPage; readonly title: string; readonly now: Date },
): Promise<void> {
  const { stored, title, now } = change;
  const { wikiPages } = repositories;
  if (wikilinkKey(stored.title) === wikilinkKey(title)) {
    return;
  }
  const others = (await wikiPages.findByCampaign(stored.campaignId)).filter((page) => page.id !== stored.id);
  const titles = new Set(others.map((page) => wikilinkKey(page.title)));
  if (titles.has(wikilinkKey(stored.title)) || titles.has(wikilinkKey(title))) {
    return;
  }
  const edit = { rename: { from: stored.title, to: title }, now };
  await saveChanged(
    others.map((page) => withRenamedLinks(page, edit)),
    (page) => wikiPages.save(page),
  );
  await renameLinksOutsideWiki(repositories, { campaignId: stored.campaignId, edit });
}

async function renameLinksOutsideWiki(
  repositories: Pick<Repositories, 'playSessions' | 'sessionContributions' | 'notes'>,
  target: {
    readonly campaignId: CampaignId;
    readonly edit: { readonly rename: { readonly from: string; readonly to: string }; readonly now: Date };
  },
): Promise<void> {
  const { playSessions, sessionContributions, notes } = repositories;
  const { campaignId, edit } = target;
  await saveChanged(
    (await playSessions.findByCampaign(campaignId)).map((session) => playSessionWithRenamedLinks(session, edit)),
    (session) => playSessions.save(session),
  );
  await saveChanged(
    (await sessionContributions.findByCampaign(campaignId)).map((item) => contributionWithRenamedLinks(item, edit)),
    (item) => sessionContributions.save(item),
  );
  await saveChanged(
    (await notes.findByCampaign(campaignId)).map((note) => noteWithRenamedLinks(note, edit)),
    (note) => notes.save(note),
  );
}

/** Nacheinander: Eine Transaktion verträgt keine parallelen Abfragen. */
async function saveChanged<T>(changed: readonly (T | null)[], save: (item: T) => Promise<void>): Promise<void> {
  for (const item of changed) {
    if (item !== null) {
      await save(item);
    }
  }
}

function pageFromTemplate(title: string, template: WikiTemplate | null): WikiPageContent {
  if (template === null) {
    return { title, type: '', parentId: null, templateId: null, properties: [], body: '' };
  }
  return {
    title,
    type: template.pageType,
    parentId: null,
    templateId: template.id,
    properties: template.properties,
    body: template.body,
  };
}

async function fieldsOfTemplate(
  wikiTemplates: WikiTemplateRepository,
  target: { readonly campaign: Campaign; readonly templateId: WikiTemplateId | null },
): Promise<readonly WikiProperty[] | null> {
  if (target.templateId === null) {
    return null;
  }
  const template = await wikiTemplates.findById(target.templateId);
  if (template === null || template.campaignId !== target.campaign.id) {
    throw new WikiTemplateNotFoundError(target.templateId);
  }
  return template.properties;
}

/** Eine neu gewählte Elternseite muss sichtbar sein; so erfährt niemand von verborgenen Seiten. */
async function assertNewParentAllowed(
  campaign: Campaign,
  context: { readonly wikiPages: WikiPageRepository; readonly page: WikiPage; readonly actorId: UserId },
): Promise<void> {
  const { page, wikiPages, actorId } = context;
  if (page.parentId === null) {
    return;
  }
  await loadVisibleWikiPage(wikiPages, { campaign, id: page.parentId, userId: actorId });
  assertNoWikiPageCycle(await wikiPages.findByCampaign(campaign.id), { pageId: page.id, parentId: page.parentId });
}

/** Mitspieler sehen eine verborgene Elternseite nicht, ihr leeres Feld darf die Seite deshalb nicht von ihr lösen. */
async function parentAfterEdit(context: {
  readonly wikiPages: WikiPageRepository;
  readonly stored: WikiPage;
  readonly chosen: WikiPageId | null;
  readonly actorId: UserId;
}): Promise<WikiPageId | null> {
  const { stored, chosen, wikiPages, actorId } = context;
  if (chosen !== null || stored.parentId === null) {
    return chosen;
  }
  const parent = await wikiPages.findById(stored.parentId);
  return parent !== null && !isVisibleTo(parent, actorId) ? stored.parentId : null;
}
