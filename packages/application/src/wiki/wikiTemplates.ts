import {
  asWikiTemplateId,
  type CampaignId,
  createWikiTemplate,
  requireRole,
  reviseWikiTemplate,
  type UserId,
  type WikiFieldRename,
  type WikiPage,
  wikiPageFields,
  withRenamedFields,
  type WikiTemplate,
  wikiTemplateAsSeenBy,
  type WikiTemplateContent,
  type WikiTemplateId,
} from '@dnd/domain';
import { loadCampaignForMember } from '../campaigns/loadCampaignForMember';
import { ConcurrentModificationError, WikiTemplateNotFoundError } from '../errors';
import type { Clock } from '../ports/clock';
import type { IdGenerator } from '../ports/idGenerator';
import type { UnitOfWork } from '../ports/unitOfWork';
import type { WikiPageRepository } from '../ports/wikiPageRepository';
import type { WikiTemplateRepository } from '../ports/wikiTemplateRepository';

interface WikiTemplateTarget {
  readonly actorId: UserId;
  readonly campaignId: CampaignId;
  readonly id: WikiTemplateId;
}

export class ListWikiTemplates {
  constructor(private readonly deps: { readonly unitOfWork: UnitOfWork }) {}

  async execute(input: {
    readonly actorId: UserId;
    readonly campaignId: CampaignId;
  }): Promise<readonly WikiTemplate[]> {
    return this.deps.unitOfWork.read(async ({ campaigns, wikiTemplates }) => {
      const campaign = await loadCampaignForMember(campaigns, input.campaignId, input.actorId);
      const templates = await wikiTemplates.findByCampaign(campaign.id);
      return templates
        .map((template) => wikiTemplateAsSeenBy(campaign, template, input.actorId))
        .sort((a, b) => a.name.localeCompare(b.name, 'de'));
    });
  }
}

export class CreateWikiTemplate {
  constructor(
    private readonly deps: { readonly unitOfWork: UnitOfWork; readonly clock: Clock; readonly ids: IdGenerator },
  ) {}

  async execute(input: {
    readonly actorId: UserId;
    readonly campaignId: CampaignId;
    readonly content: WikiTemplateContent;
  }): Promise<{ readonly id: WikiTemplateId }> {
    return this.deps.unitOfWork.run(async ({ campaigns, wikiTemplates }) => {
      const campaign = await loadCampaignForMember(campaigns, input.campaignId, input.actorId);
      const template = createWikiTemplate(campaign, {
        id: asWikiTemplateId(this.deps.ids.next()),
        actorId: input.actorId,
        content: input.content,
        now: this.deps.clock.now(),
      });
      await wikiTemplates.save(template);
      return { id: template.id };
    });
  }
}

export class UpdateWikiTemplate {
  constructor(private readonly deps: { readonly unitOfWork: UnitOfWork; readonly clock: Clock }) {}

  async execute(
    input: WikiTemplateTarget & {
      readonly content: WikiTemplateContent;
      readonly version: number;
      /** Umbenannte Felder: Die Werte auf den Seiten ziehen mit. */
      readonly renames?: readonly WikiFieldRename[];
    },
  ): Promise<void> {
    await this.deps.unitOfWork.run(async ({ campaigns, wikiTemplates, wikiPages, events }) => {
      const campaign = await loadCampaignForMember(campaigns, input.campaignId, input.actorId);
      const stored = await loadTemplate(wikiTemplates, input);
      if (stored.version !== input.version) {
        throw new ConcurrentModificationError('WikiTemplate', input.id);
      }
      await wikiTemplates.save(
        reviseWikiTemplate(campaign, stored, {
          actorId: input.actorId,
          content: input.content,
          now: this.deps.clock.now(),
        }),
      );
      await renameFieldsOnPages(wikiPages, {
        template: stored,
        renames: input.renames ?? [],
        now: this.deps.clock.now(),
      });
      await events.record(campaign.id, { topics: ['wiki'] });
    });
  }
}

/** Seiten bleiben, wenn die Vorlage geht: Sie behalten die Felder, die sie gerade zeigen, und sind danach frei. */
export class DeleteWikiTemplate {
  constructor(private readonly deps: { readonly unitOfWork: UnitOfWork; readonly clock: Clock }) {}

  async execute(input: WikiTemplateTarget): Promise<void> {
    await this.deps.unitOfWork.run(async ({ campaigns, wikiTemplates, wikiPages, events }) => {
      const campaign = await loadCampaignForMember(campaigns, input.campaignId, input.actorId);
      requireRole(campaign, input.actorId);
      const template = await loadTemplate(wikiTemplates, input);
      await releasePages(wikiPages, { template, now: this.deps.clock.now() });
      await wikiTemplates.delete(template.id);
      await events.record(campaign.id, { topics: ['wiki'] });
    });
  }
}

async function pagesOf(wikiPages: WikiPageRepository, template: WikiTemplate): Promise<readonly WikiPage[]> {
  const pages = await wikiPages.findByCampaign(template.campaignId);
  return pages.filter((page) => page.templateId === template.id);
}

async function renameFieldsOnPages(
  wikiPages: WikiPageRepository,
  change: { readonly template: WikiTemplate; readonly renames: readonly WikiFieldRename[]; readonly now: Date },
): Promise<void> {
  if (change.renames.length === 0) {
    return;
  }
  for (const page of await pagesOf(wikiPages, change.template)) {
    await wikiPages.save({
      ...page,
      properties: withRenamedFields(page.properties, change.renames),
      updatedAt: change.now,
    });
  }
}

async function releasePages(
  wikiPages: WikiPageRepository,
  change: { readonly template: WikiTemplate; readonly now: Date },
): Promise<void> {
  for (const page of await pagesOf(wikiPages, change.template)) {
    await wikiPages.save({
      ...page,
      templateId: null,
      properties: wikiPageFields(page.properties, change.template.properties),
      updatedAt: change.now,
    });
  }
}

async function loadTemplate(repository: WikiTemplateRepository, target: WikiTemplateTarget): Promise<WikiTemplate> {
  const template = await repository.findById(target.id);
  if (template === null || template.campaignId !== target.campaignId) {
    throw new WikiTemplateNotFoundError(target.id);
  }
  return template;
}
