import { assertPortraitUpload, type CampaignId, type PortraitImage, type UserId, type WikiPageId } from '@dnd/domain';
import { loadCampaignForMember } from '../campaigns/loadCampaignForMember';
import { WikiPageNotFoundError } from '../errors';
import type { Clock } from '../ports/clock';
import type { ImageProcessor } from '../ports/imageProcessor';
import type { UnitOfWork } from '../ports/unitOfWork';
import { loadVisibleWikiPage } from './wikiPageView';

interface WikiImageTarget {
  readonly actorId: UserId;
  readonly campaignId: CampaignId;
  readonly id: WikiPageId;
}

/** Wer die Seite sehen darf, darf das Bild tauschen. Es gilt sofort und unabhängig vom Speichern des Textes. */
export class SetWikiPageImage {
  constructor(
    private readonly deps: { readonly unitOfWork: UnitOfWork; readonly clock: Clock; readonly images: ImageProcessor },
  ) {}

  async execute(input: WikiImageTarget & { readonly image: PortraitImage }): Promise<void> {
    assertPortraitUpload(input.image);
    const image = await this.deps.images.toWikiImage(input.image);
    await this.deps.unitOfWork.run(async ({ campaigns, wikiPages, wikiImages, events }) => {
      const campaign = await loadCampaignForMember(campaigns, input.campaignId, input.actorId);
      const page = await loadVisibleWikiPage(wikiPages, { campaign, id: input.id, userId: input.actorId });
      await wikiImages.save(page.id, image, this.deps.clock.now());
      await events.record(campaign.id, { topics: ['wiki'] });
    });
  }
}

export class RemoveWikiPageImage {
  constructor(private readonly deps: { readonly unitOfWork: UnitOfWork }) {}

  async execute(input: WikiImageTarget): Promise<void> {
    await this.deps.unitOfWork.run(async ({ campaigns, wikiPages, wikiImages, events }) => {
      const campaign = await loadCampaignForMember(campaigns, input.campaignId, input.actorId);
      const page = await loadVisibleWikiPage(wikiPages, { campaign, id: input.id, userId: input.actorId });
      await wikiImages.delete(page.id);
      await events.record(campaign.id, { topics: ['wiki'] });
    });
  }
}

/** Auch das Bild einer verborgenen Seite gibt es für alle anderen schlicht nicht. */
export class GetWikiPageImage {
  constructor(private readonly deps: { readonly unitOfWork: UnitOfWork }) {}

  async execute(input: WikiImageTarget): Promise<PortraitImage> {
    return this.deps.unitOfWork.read(async ({ campaigns, wikiPages, wikiImages }) => {
      const campaign = await loadCampaignForMember(campaigns, input.campaignId, input.actorId);
      const page = await loadVisibleWikiPage(wikiPages, { campaign, id: input.id, userId: input.actorId });
      const image = await wikiImages.find(page.id);
      if (image === null) {
        throw new WikiPageNotFoundError(page.id);
      }
      return image;
    });
  }
}
