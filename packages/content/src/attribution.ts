export interface ContentSourceAttribution {
  readonly sourceKey: 'srd51' | 'srd521';
  readonly title: string;
  readonly noticeDe: string;
  readonly noticeEn: string;
}

/**
 * Pflichttexte gemäß CC-BY-4.0, wortgetreu aus den offiziellen SRD-PDFs (DE/EN).
 * Weitere Zuschreibungen an Wizards sind laut Lizenzhinweis nicht erlaubt – Texte daher nicht umformulieren.
 */
export const CONTENT_ATTRIBUTIONS: readonly ContentSourceAttribution[] = [
  {
    sourceKey: 'srd51',
    title: 'System Reference Document 5.1',
    noticeDe:
      'Dieses Werk enthält Material aus dem Systemreferenzdokument 5.1 („SRD 5.1”) von Wizards of the Coast LLC, ' +
      'das unter https://dnd.wizards.com/de/resources/systems-reference-document verfügbar ist. Das SRD 5.1 ist ' +
      'lizenziert gemäß der Lizenz Creative Commons Namensnennung 4.0 International, die unter ' +
      'https://creativecommons.org/licenses/by/4.0/legalcode.de verfügbar ist.',
    noticeEn:
      'This work includes material taken from the System Reference Document 5.1 (“SRD 5.1”) by Wizards of the ' +
      'Coast LLC and available at https://dnd.wizards.com/resources/systems-reference-document. The SRD 5.1 is ' +
      'licensed under the Creative Commons Attribution 4.0 International License available at ' +
      'https://creativecommons.org/licenses/by/4.0/legalcode.',
  },
  {
    sourceKey: 'srd521',
    title: 'System Reference Document 5.2.1',
    noticeDe:
      'Dieses Werk enthält Material aus dem Systemreferenzdokument 5.2.1 („SRD 5.2.1“) von Wizards of the Coast LLC, ' +
      'verfügbar unter https://www.dndbeyond.com/srd. Das SRD 5.2.1 ist lizenziert gemäß Creative Commons ' +
      'Namensnennung 4.0 International Public License (verfügbar unter ' +
      'https://creativecommons.org/licenses/by/4.0/legalcode.de).',
    noticeEn:
      'This work includes material from the System Reference Document 5.2.1 ("SRD 5.2.1") by Wizards of the Coast ' +
      'LLC, available at https://www.dndbeyond.com/srd. The SRD 5.2.1 is licensed under the Creative Commons ' +
      'Attribution 4.0 International License, available at https://creativecommons.org/licenses/by/4.0/legalcode.',
  },
];
