'use client';

import { AmountControls } from '../hitPoints/AmountControls';
import { useSheetEditable } from '../sheet/SheetAccess';
import { changeCompanionsAction } from './actions';

/** Schaden, Heilung und temporäre TP eines Gefährten – dieselben Knöpfe wie beim Helden */
export function CompanionAmountControls(props: {
  readonly characterId: string;
  readonly companionId: string;
  /** Eindeutig je Seite: Karte und Reiter zeigen dieselben Gefährten */
  readonly place: 'card' | 'tab';
  readonly className?: string;
}) {
  const editable = useSheetEditable();
  if (!editable) {
    return null;
  }
  return (
    <AmountControls
      inputId={`companion-amount-${props.place}-${props.companionId}`}
      className={props.className}
      onApply={(kind, amount) =>
        changeCompanionsAction(props.characterId, { kind, companionId: props.companionId, amount })
      }
    />
  );
}
