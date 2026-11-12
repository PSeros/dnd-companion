'use client';

import type { EffectChange } from '@dnd/domain';
import { useTranslations } from 'next-intl';
import type { ChangeKind } from './changeInput';
import { ChangesEditor } from './ChangesEditor';

/** Die Domain lässt an Gegenständen nur diese Arten zu; Formeln, Würfel und Sinne bleiben Kompendium und Homebrew. */
const ITEM_KINDS: readonly ChangeKind[] = ['stat', 'd20Bonus', 'rollMode', 'damageDefense'];

/** Was der Gegenstand am Körper (und eingestimmt, wenn er es verlangt) am Bogen ändert */
export function EffectsField(props: {
  readonly changes: readonly EffectChange[];
  readonly attunement: boolean;
  readonly onChange: (changes: readonly EffectChange[]) => void;
}) {
  const t = useTranslations('itemEditor.effects');
  return (
    <ChangesEditor
      legend={t('label')}
      kinds={ITEM_KINDS}
      changes={props.changes}
      onChange={props.onChange}
      {...(props.attunement ? { note: t('whenAttuned') } : {})}
    />
  );
}
