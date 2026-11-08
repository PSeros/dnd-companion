'use client';

import { MAX_CALLED_AT_ONCE } from '@dnd/domain';
import { WandSparkles } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { CREATURE_PRIMARY_ACTION } from '../creatures/creatureActionStyles';
import { parseAmount } from '../hitPoints/numberInput';
import { useSheetEditable } from '../sheet/SheetAccess';
import { ChangeButton } from '../spells/ChangeButton';

/** Wie viele gerufen werden, tippt man ein; meist bleibt es bei einem. */
export function CallCompanionControls(props: { readonly characterId: string; readonly creatureId: string }) {
  const t = useTranslations('characters.companions');
  const editable = useSheetEditable();
  const [text, setText] = useState('1');
  if (!editable) {
    return null;
  }
  const count = parseAmount(text);
  const valid = count !== null && count >= 1 && count <= MAX_CALLED_AT_ONCE;
  return (
    <div className="flex flex-1 items-center gap-2">
      <Input
        aria-label={t('count')}
        inputMode="numeric"
        value={text}
        onChange={(event) => setText(event.target.value)}
        className="h-11 w-16 text-center"
      />
      <ChangeButton
        characterId={props.characterId}
        request={{ kind: 'companions', change: { kind: 'call', creatureId: props.creatureId, count: count ?? 1 } }}
        disabled={!valid}
        className={CREATURE_PRIMARY_ACTION}
      >
        <WandSparkles aria-hidden className="size-4.5" />
        {t('call')}
      </ChangeButton>
    </div>
  );
}
