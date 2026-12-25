import type { EncounterExport, ExportedFoeGroup, ImportedFoe, ResolvedFoe } from '@dnd/application';
import { type ClashEntity, type ClashProblem, clashFromMonster, monsterFromClash } from '@dnd/content/clash';
import type { MonsterAttack } from '@dnd/domain';
import { type FileError, type FileFoe, parseEncounterFile } from './encounterFileSchema';

/** Ein Eintrag, der in den Kampf kann, oder ein eigener Wertekasten, der sich nicht übersetzen lässt */
export type FileEntry =
  | { readonly kind: 'foe'; readonly foe: ImportedFoe }
  | { readonly kind: 'problem'; readonly name: string; readonly problem: ClashProblem };

export type FileRead =
  | { readonly ok: true; readonly name: string | null; readonly entries: readonly FileEntry[] }
  | { readonly ok: false; readonly error: FileError };

/** Was die Vorschau je Eintrag zeigt; die Aktionen nur bei eigenen Wesen, damit man sieht, was erkannt wurde */
export type CheckedEntry =
  | {
      readonly kind: 'foe';
      readonly name: string;
      readonly count: number;
      readonly hidden: boolean;
      readonly individualInitiative: boolean;
      readonly custom: boolean;
      readonly armorClass: number;
      readonly hitPoints: number;
      readonly challengeRating: number;
      readonly attacks: readonly { readonly name: string; readonly attack: MonsterAttack }[];
    }
  | { readonly kind: 'unknownMonster'; readonly name: string }
  | { readonly kind: 'problem'; readonly name: string; readonly problem: ClashProblem };

export type ImportCheck =
  | { readonly ok: true; readonly name: string | null; readonly entries: readonly CheckedEntry[] }
  | { readonly ok: false; readonly error: FileError };

/** Die Gegner, die eine Kampf-Datei beschreibt; Bestiariums-Namen prüft erst der Server gegen die Regelversion. */
export function readEncounterFile(text: string): FileRead {
  const parsed = parseEncounterFile(text);
  if (!parsed.ok) {
    return parsed;
  }
  return { ok: true, name: parsed.file.name, entries: parsed.file.foes.map(fileEntry) };
}

export function hasProblem(entries: readonly FileEntry[]): boolean {
  return entries.some((entry) => entry.kind === 'problem');
}

export function importedFoesOf(entries: readonly FileEntry[]): readonly ImportedFoe[] {
  return entries.flatMap((entry) => (entry.kind === 'foe' ? [entry.foe] : []));
}

/** Legt die Antwort des Servers wieder an die Stellen der Datei, zwischen die Einträge, die schon scheiterten. */
export function checkedEntries(
  entries: readonly FileEntry[],
  resolved: readonly ResolvedFoe[],
): readonly CheckedEntry[] {
  return entries.map((entry, index): CheckedEntry => {
    if (entry.kind === 'problem') {
      return entry;
    }
    const foesBefore = entries.slice(0, index).filter((other) => other.kind === 'foe').length;
    const monster = resolved[foesBefore]?.monster ?? null;
    return monster === null
      ? { kind: 'unknownMonster', name: entry.foe.source.kind === 'bestiary' ? entry.foe.source.name : '' }
      : {
          kind: 'foe',
          name: monster.name,
          count: entry.foe.count,
          hidden: entry.foe.hidden,
          individualInitiative: entry.foe.individualInitiative,
          custom: entry.foe.source.kind === 'custom',
          armorClass: monster.armorClass,
          hitPoints: monster.hitPoints,
          challengeRating: monster.challengeRating,
          attacks: entry.foe.source.kind === 'custom' ? attacksOf(monster.actions) : [],
        };
  });
}

/** Die Datei, die „Als JSON exportieren“ liefert; sie lässt sich unverändert wieder einlesen. */
export function encounterFileOf(exported: EncounterExport): object {
  return { name: exported.name, foes: exported.groups.map(fileFoeOf) };
}

function fileEntry(foe: FileFoe): FileEntry {
  const { count, hidden, individualInitiative } = foe;
  if (foe.source.kind === 'bestiary') {
    return { kind: 'foe', foe: { source: foe.source, count, hidden, individualInitiative } };
  }
  const conversion = monsterFromClash(foe.source.entity);
  return conversion.ok
    ? {
        kind: 'foe',
        foe: { source: { kind: 'custom', monster: conversion.monster }, count, hidden, individualInitiative },
      }
    : { kind: 'problem', name: foe.source.entity.unitName, problem: conversion.problem };
}

function attacksOf(
  actions: readonly { readonly name: string; readonly attack: MonsterAttack | null }[],
): readonly { readonly name: string; readonly attack: MonsterAttack }[] {
  return actions.flatMap(({ name, attack }) => (attack === null ? [] : [{ name, attack }]));
}

interface FileFoeOptions {
  readonly count: number;
  readonly hidden?: true;
  readonly initiative?: 'individual';
}

type ExportedFileFoe =
  ({ readonly monster: string } & FileFoeOptions) | ({ readonly custom: ClashEntity } & FileFoeOptions);

/** Was dem Standard entspricht (sichtbar, gemeinsame Initiative), bleibt weg. */
function fileFoeOf(group: ExportedFoeGroup): ExportedFileFoe {
  const options: FileFoeOptions = {
    count: group.count,
    ...(group.hidden ? { hidden: true } : {}),
    ...(group.individualInitiative ? { initiative: 'individual' } : {}),
  };
  return group.foe.kind === 'bestiary'
    ? { monster: group.foe.name, ...options }
    : { custom: clashFromMonster(group.foe.monster), ...options };
}
