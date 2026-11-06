import { type Campaign, requireRole } from '../campaign/campaign';
import type { CampaignId, UserId, WikiTemplateId } from '../shared/ids';
import {
  bodyAfterEdit,
  bodySeenBy,
  InvalidWikiContentError,
  newBody,
  validProperties,
  validTitle,
  type WikiProperty,
} from './wikiContent';
import { DEFAULT_WIKI_PAGE_TYPE } from './wikiPage';

export interface WikiTemplateContent {
  readonly name: string;
  /** Typ, den eine neue Seite aus dieser Vorlage vorgeschlagen bekommt */
  readonly pageType: string;
  readonly properties: readonly WikiProperty[];
  readonly body: string;
}

/** Der Text wird beim Anlegen kopiert wie in Obsidian; die Felder des Steckbriefs bleiben mit der Vorlage verbunden. */
export interface WikiTemplate extends WikiTemplateContent {
  readonly id: WikiTemplateId;
  readonly campaignId: CampaignId;
  readonly updatedAt: Date;
  /** Für optimistisches Locking – wird ausschließlich von Repositories erhöht. */
  readonly version: number;
}

const section = (...headings: readonly string[]) => headings.map((heading) => `# ${heading}\n\n`).join('');
const fields = (...keys: readonly string[]): readonly WikiProperty[] => keys.map((key) => ({ key, value: '' }));

/** Grundausstattung jedes neuen Abenteuers; alles daran lässt sich danach ändern oder löschen. */
export const DEFAULT_WIKI_TEMPLATES: readonly WikiTemplateContent[] = [
  {
    name: 'NPC',
    pageType: 'NPC',
    properties: fields('Volk', 'Alter', 'Beruf', 'Gesinnung', 'Ort', 'Fraktion'),
    body: section('Beschreibung', 'Persönlichkeit', 'Motiv', 'Stärken und Schwächen'),
  },
  {
    name: 'Ort',
    pageType: 'Ort',
    properties: fields('Art', 'Region'),
    body: section('Beschreibung', 'Besonderheiten', 'Personen'),
  },
  {
    name: 'Fraktion',
    pageType: 'Fraktion',
    properties: fields('Art', 'Sitz', 'Anführung'),
    body: section('Beschreibung', 'Motive', 'Mitglieder'),
  },
  {
    name: 'Legende',
    pageType: 'Legende',
    properties: fields('Herkunft'),
    body: section('Erzählung', 'Bedeutung'),
  },
  {
    name: 'Gottheit',
    pageType: 'Gottheit',
    properties: fields('Domänen', 'Symbol', 'Gesinnung'),
    body: section('Beschreibung', 'Anhänger'),
  },
  {
    name: 'Gegenstand',
    pageType: 'Gegenstand',
    properties: fields('Art', 'Seltenheit', 'Besitz'),
    body: section('Beschreibung', 'Geschichte'),
  },
  { name: 'Sonstiges', pageType: DEFAULT_WIKI_PAGE_TYPE, properties: [], body: '' },
];

/** Jedes Mitglied darf Vorlagen anlegen. */
export function createWikiTemplate(
  campaign: Campaign,
  draft: {
    readonly id: WikiTemplateId;
    readonly actorId: UserId;
    readonly content: WikiTemplateContent;
    readonly now: Date;
  },
): WikiTemplate {
  return {
    id: draft.id,
    campaignId: campaign.id,
    ...validContent(draft.content),
    body: newBody(requireRole(campaign, draft.actorId), draft.content.body),
    updatedAt: draft.now,
    version: 0,
  };
}

/** Grundausstattung eines neuen Abenteuers: Die Spielleitung legt an, geprüft wird wie bei jeder anderen Vorlage. */
export function defaultWikiTemplates(
  campaign: Campaign,
  input: { readonly actorId: UserId; readonly nextId: () => WikiTemplateId; readonly now: Date },
): readonly WikiTemplate[] {
  return DEFAULT_WIKI_TEMPLATES.map((content) =>
    createWikiTemplate(campaign, { id: input.nextId(), actorId: input.actorId, content, now: input.now }),
  );
}

export function reviseWikiTemplate(
  campaign: Campaign,
  template: WikiTemplate,
  draft: { readonly actorId: UserId; readonly content: WikiTemplateContent; readonly now: Date },
): WikiTemplate {
  return {
    ...template,
    ...validContent(draft.content),
    body: bodyAfterEdit(requireRole(campaign, draft.actorId), { stored: template.body, edited: draft.content.body }),
    updatedAt: draft.now,
  };
}

/** Vorlagen dürfen `> [!sl]`-Blöcke enthalten; Mitspieler bekommen sie weder zu sehen noch in ihre Seiten kopiert. */
export function wikiTemplateAsSeenBy(campaign: Campaign, template: WikiTemplate, userId: UserId): WikiTemplate {
  return { ...template, body: bodySeenBy(requireRole(campaign, userId), template.body) };
}

function validContent(content: WikiTemplateContent): Omit<WikiTemplateContent, 'body'> {
  const properties = validProperties(content.properties);
  if (new Set(properties.map((property) => property.key)).size !== properties.length) {
    throw new InvalidWikiContentError('Feldnamen doppelt');
  }
  return {
    name: validTitle(content.name),
    pageType: content.pageType.trim() === '' ? DEFAULT_WIKI_PAGE_TYPE : validTitle(content.pageType),
    properties,
  };
}
