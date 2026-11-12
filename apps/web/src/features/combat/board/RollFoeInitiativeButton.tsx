'use client';

import type { EncounterRow } from '@dnd/application';
import { Dices } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { textButton } from '../controlStyles';
import { foesWaitForInitiative } from '../encounterPresenter';
import type { EncounterCommands } from '../useEncounterChange';

/** Würfelt auf dem Server für jede Gegnergruppe ohne Initiative; Eingetragenes bleibt stehen. */
export function RollFoeInitiativeButton(props: {
  readonly rows: readonly EncounterRow[];
  readonly commands: EncounterCommands;
}) {
  const t = useTranslations('combat.setup');
  if (!foesWaitForInitiative(props.rows)) {
    return null;
  }
  return (
    <button
      type="button"
      disabled={props.commands.pending}
      onClick={() => props.commands.run({ kind: 'rollFoeInitiative' })}
      className={textButton('buff')}
    >
      <Dices aria-hidden className="size-4.5" />
      {t('rollFoeInitiative')}
    </button>
  );
}
