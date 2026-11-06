import {
  asCampaignId,
  asWikiPageId,
  asWikiTemplateId,
  type CampaignId,
  type WikiPageId,
  type WikiTemplateId,
} from '@dnd/domain';
import { z } from 'zod';

/** Kennungen aus der URL und aus Aktionen sind ungeprüfte Eingaben. */
export function parseCampaignId(id: string): CampaignId | null {
  const parsed = z.uuid().safeParse(id);
  return parsed.success ? asCampaignId(parsed.data) : null;
}

export function parseWikiPageId(id: string): WikiPageId | null {
  const parsed = z.uuid().safeParse(id);
  return parsed.success ? asWikiPageId(parsed.data) : null;
}

export function parseWikiTemplateId(id: string): WikiTemplateId | null {
  const parsed = z.uuid().safeParse(id);
  return parsed.success ? asWikiTemplateId(parsed.data) : null;
}

export const wikiHref = (campaignId: string): string => `/campaigns/${campaignId}/wiki`;
export const wikiPageHref = (campaignId: string, pageId: string): string => `${wikiHref(campaignId)}/${pageId}`;
export const editWikiPageHref = (campaignId: string, pageId: string): string =>
  `${wikiPageHref(campaignId, pageId)}/edit`;
export const wikiPageImageHref = (campaignId: string, pageId: string, version: number): string =>
  `/api/campaigns/${campaignId}/wiki/${pageId}/image?v=${version}`;
export const newWikiPageHref = (campaignId: string, title?: string): string =>
  `${wikiHref(campaignId)}/new${title === undefined ? '' : `?title=${encodeURIComponent(title)}`}`;
export const wikiTemplatesHref = (campaignId: string): string => `${wikiHref(campaignId)}/templates`;
export const wikiTemplateHref = (campaignId: string, templateId: string): string =>
  `${wikiTemplatesHref(campaignId)}/${templateId}`;
