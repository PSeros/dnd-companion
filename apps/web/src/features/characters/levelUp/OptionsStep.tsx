'use client';

import { type ChoiceDemand, type ChoicePick, picksOf } from '@dnd/domain';
import { FeatureChoiceList } from '../choices/FeatureChoiceList';
import type { LevelUpStepProps } from './levelUpInput';
import { withFeatureChoice } from './levelUpDraft';

/**
 * Kampfstil, Anrufungen, Metamagie, Expertise: Neues kommt dazu; was schon gewählt war, bleibt – außer bei
 * tauschbaren Wahlen, dort darf mit der Stufe eine Option gegen eine andere getauscht werden.
 */
export function OptionsStep({ input, draft, comparison, onChange }: LevelUpStepProps) {
  const before = (demand: ChoiceDemand) => picksOf(input.character.build, demand.feature.id);
  const locked = (demand: ChoiceDemand, pick: ChoicePick) => {
    const previous = before(demand);
    if (!previous.some(({ id }) => id === pick.id)) {
      return false;
    }
    const removed = previous.filter(({ id }) => !demand.picks.some((kept) => kept.id === id));
    return !demand.choice.swappable || removed.length > 0;
  };
  return (
    <FeatureChoiceList
      demands={comparison.choices}
      locked={locked}
      spells={input.spells}
      onChange={(selection) => onChange(withFeatureChoice(draft, selection))}
    />
  );
}
