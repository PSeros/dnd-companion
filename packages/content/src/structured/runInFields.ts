import { runInTraits } from '../features/parsedFeature';
import { joinWrappedLines } from '../text/markdown';
import { paragraphsOf } from './paragraphs';

const SEE_ALSO = /\s*\(siehe „[^“]*“\)/g;

/** Kurze Angaben mit fetter Einleitung („**Bewegungsrate:** 9 m“) als Name → Text; es zählt nur der erste Absatz. */
export function runInFields(lines: readonly string[]): ReadonlyMap<string, string> {
  return new Map(
    runInTraits(lines).map((trait) => [
      trait.name,
      withoutCrossReferences(joinWrappedLines(paragraphsOf(trait.lines)[0] ?? [])),
    ]),
  );
}

/** Querverweise wie „(siehe „Talente“)“ entfallen, weil die App selbst verlinkt. */
export function withoutCrossReferences(text: string): string {
  return text.replace(SEE_ALSO, '');
}

/** Der ganze Text einer fetten Einleitung über alle ihre Absätze */
export function runInText(lines: readonly string[], name: string): string | undefined {
  const trait = runInTraits(lines).find((candidate) => candidate.name === name);
  return trait === undefined ? undefined : joinWrappedLines(trait.lines.filter((line) => line.trim() !== ''));
}

/** Text vor der ersten fetten Einleitung, ohne Überschriften */
export function introOf(lines: readonly string[]): string[] {
  const paragraphs = paragraphsOf(lines);
  const firstRunIn = paragraphs.findIndex((paragraph) => /^\*\*.+?[:.]\*\*/.test(paragraph[0] ?? ''));
  return (firstRunIn === -1 ? paragraphs : paragraphs.slice(0, firstRunIn))
    .filter((paragraph) => !(paragraph[0] ?? '').startsWith('#'))
    .flatMap((paragraph) => [...paragraph, '']);
}
