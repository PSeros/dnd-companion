import { asCampaignId, asWikiTemplateId, type WikiTemplate } from '@dnd/domain';
import { describe, expect, it } from 'vitest';
import { mergeTemplate, templateFieldRenames, type WikiDraft } from './wikiDraft';

const TEMPLATE: WikiTemplate = {
  id: asWikiTemplateId('t'),
  campaignId: asCampaignId('c'),
  name: 'Schiff',
  pageType: 'Schiff',
  properties: [
    { key: 'Heimathafen', value: '' },
    { key: 'Besitz', value: 'Vorschlag' },
  ],
  body: '# Crew',
  updatedAt: new Date('2026-11-05T18:00:00Z'),
  version: 1,
};

const DRAFT: WikiDraft = {
  title: 'Manticore',
  type: 'Sonstiges',
  parentId: null,
  templateId: null,
  properties: [],
  body: '',
};

describe('mergeTemplate', () => {
  it('füllt einen leeren Eintrag', () => {
    expect(mergeTemplate(DRAFT, TEMPLATE)).toEqual({
      ...DRAFT,
      type: 'Schiff',
      templateId: 't',
      properties: TEMPLATE.properties,
      body: '# Crew',
    });
  });

  it('hängt den Text an vorhandenen Text an', () => {
    expect(mergeTemplate({ ...DRAFT, body: 'Schon da\n' }, TEMPLATE).body).toBe('Schon da\n\n# Crew');
  });

  it('zeigt die Felder der Vorlage und behält vorhandene Werte', () => {
    const properties = [
      { key: 'Besitz', value: 'Odalric' },
      { key: 'Fremd', value: 'unsichtbar' },
    ];

    expect(mergeTemplate({ ...DRAFT, properties }, TEMPLATE).properties).toEqual([
      { key: 'Heimathafen', value: '' },
      { key: 'Besitz', value: 'Odalric' },
    ]);
  });

  it('behält einen selbst gewählten Typ', () => {
    expect(mergeTemplate({ ...DRAFT, type: 'NPC' }, TEMPLATE).type).toBe('NPC');
  });
});

describe('templateFieldRenames', () => {
  it('erkennt umbenannte Felder', () => {
    expect(templateFieldRenames([{ key: ' Volk ', value: '', originalKey: 'Rasse' }])).toEqual([
      { from: 'Rasse', to: 'Volk' },
    ]);
  });

  it('übergeht neue und unveränderte Felder', () => {
    const rows = [
      { key: 'Neu', value: '', originalKey: null },
      { key: 'Gleich', value: '', originalKey: 'Gleich' },
    ];

    expect(templateFieldRenames(rows)).toEqual([]);
  });

  it('übergeht geleerte Felder, weil sie beim Speichern wegfallen', () => {
    expect(templateFieldRenames([{ key: ' ', value: '', originalKey: 'Rasse' }])).toEqual([]);
  });
});
