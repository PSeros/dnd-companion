import {
  DEFAULT_WIKI_PAGE_TYPE,
  type WikiFieldRename,
  wikiPageFields,
  type WikiProperty,
  type WikiTemplate,
} from '@dnd/domain';

export interface WikiDraft {
  readonly title: string;
  readonly type: string;
  readonly parentId: string | null;
  readonly templateId: string | null;
  readonly properties: readonly WikiProperty[];
  readonly body: string;
}

/** Eine Zeile im Vorlagen-Editor; `originalKey` erkennt Umbenennungen, null heißt: gerade neu angelegt. */
export interface TemplateFieldRow extends WikiProperty {
  readonly originalKey: string | null;
}

/** Eine Vorlage wählen: Ihre Felder gelten ab jetzt, vorhandene Werte bleiben, ihr Text kommt ans Ende. */
export function mergeTemplate(draft: WikiDraft, template: WikiTemplate): WikiDraft {
  return {
    ...draft,
    templateId: template.id,
    type: draft.type === DEFAULT_WIKI_PAGE_TYPE ? template.pageType : draft.type,
    properties: wikiPageFields(draft.properties, template.properties),
    body: draft.body.trim() === '' ? template.body : `${draft.body.trimEnd()}\n\n${template.body}`,
  };
}

export function templateFieldRows(fields: readonly WikiProperty[]): readonly TemplateFieldRow[] {
  return fields.map((field) => ({ ...field, originalKey: field.key }));
}

export function templateFieldRenames(rows: readonly TemplateFieldRow[]): readonly WikiFieldRename[] {
  return rows.flatMap((row) =>
    row.originalKey === null || row.originalKey === row.key.trim() || row.key.trim() === ''
      ? []
      : [{ from: row.originalKey, to: row.key.trim() }],
  );
}
