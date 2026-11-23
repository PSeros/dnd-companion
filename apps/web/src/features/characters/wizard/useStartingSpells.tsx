import type { DerivedSheet, Edition, ResolvedBuild } from '@dnd/domain';
import { useMemo, useState } from 'react';
import { firstLevelSpellPlan, hasSpellChoices, offeredTo, type SpellPlan } from '../levelUp/levelUpComparison';
import { spellsComplete } from '../levelUp/levelUpDraft';
import { SpellChoices } from '../levelUp/SpellsStep';
import type { SpellOption } from '../spells/PrepareSpellsDialog';

/** Zauber je Regelversion für den Schritt „Zauber“ und für Zauberwahlen der Merkmale */
export type WizardSpells = Readonly<Partial<Record<Edition, readonly SpellOption[]>>>;

export interface StartingSpells {
  /** null, wenn die Klasse nicht zaubert (oder beim Bearbeiten) */
  readonly plan: SpellPlan | null;
  readonly options: readonly SpellOption[];
  /** Gewählte Zauber, die die Klasse noch wählen kann */
  readonly chosen: readonly string[];
  /** Gibt es auf Stufe 1 etwas zu wählen? */
  readonly offered: boolean;
  readonly complete: boolean;
  readonly toggle: (spellId: string) => void;
}

const NO_SPELLS: readonly SpellOption[] = [];

/** Zaubertricks und Zauber der ersten Stufe; nach einem Wechsel der Klasse zählt nur noch, was sie wählen kann. */
export function useStartingSpells(context: {
  readonly resolved: ResolvedBuild;
  readonly sheet: DerivedSheet | null;
  readonly edition: Edition;
  readonly spells: WizardSpells;
}): StartingSpells {
  const { resolved, sheet, edition } = context;
  const [learn, setLearn] = useState<readonly string[]>([]);
  const options = context.spells[edition] ?? NO_SPELLS;
  const plan = useMemo(
    () => (sheet === null ? null : firstLevelSpellPlan(resolved, { sheet, edition, options })),
    [resolved, sheet, edition, options],
  );
  const chosen = plan === null ? [] : learn.filter((id) => isOffered(id, { plan, options }));
  return {
    plan,
    options,
    chosen,
    offered: plan !== null && hasSpellChoices(plan),
    complete: plan === null || spellsComplete(plan, { learn: chosen, forget: [], options }),
    toggle: (id) =>
      setLearn((current) =>
        current.includes(id) ? current.filter((candidate) => candidate !== id) : [...current, id],
      ),
  };
}

function isOffered(id: string, context: { readonly plan: SpellPlan; readonly options: readonly SpellOption[] }) {
  return context.options.some((option) => option.id === id && offeredTo(option, context.plan));
}

/** Der Schritt „Zauber“: dieselbe Auswahl wie beim Stufenaufstieg, nur ohne Tausch */
export function StartingSpellsStep({ spells }: { readonly spells: StartingSpells }) {
  return spells.plan === null ? null : (
    <SpellChoices
      plan={spells.plan}
      options={spells.options}
      learn={spells.chosen}
      forget={[]}
      onToggle={spells.toggle}
      onSwap={() => undefined}
    />
  );
}
