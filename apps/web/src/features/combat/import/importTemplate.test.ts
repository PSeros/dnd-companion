import { describe, expect, it } from 'vitest';
import { STAT_BLOCK_FIELDS } from './encounterFileSchema';
import { ENCOUNTER_TEMPLATE, FOES_TEMPLATE } from './importTemplate';

function statBlockFieldsIn(template: string): readonly string[] {
  const body = /"custom": \{\n([\s\S]*?)\n {6}\}/.exec(template)?.[1] ?? '';
  return [...body.replace(/\[\{.*?\}\]/g, '').matchAll(/"(\w+)"\??:/g)].map((match) => match[1] ?? '');
}

describe('Vorlagen zum Kopieren', () => {
  it.each([
    ['einen Kampf', ENCOUNTER_TEMPLATE],
    ['einzelne Gegner', FOES_TEMPLATE],
  ])(
    'Given die Vorlage für %s, When man ihr Format liest, Then nennt es genau die Felder des Imports',
    (_, template) => {
      expect(statBlockFieldsIn(template).toSorted()).toEqual(STAT_BLOCK_FIELDS.toSorted());
    },
  );
});
