'use client';

import { type Edition, rulesetFor } from '@dnd/domain';
import { useState } from 'react';
import { changeStateAction } from '../spells/actions';
import { useSheetEditable } from '../sheet/SheetAccess';
import { AmountControls } from './AmountControls';
import { type ChargeGainer, ChargeGainOffers } from './ChargeGainOffers';
import { ConcentrationCheck } from './ConcentrationCheck';

/**
 * Betrag eintippen, dann Schaden, Heilung oder temporäre TP. Läuft danach noch Konzentration, fragt die Karte den
 * Rettungswurf ab – erst nach dem Neuladen, weil Schaden bis 0 TP die Konzentration schon beendet. Gegenstände, die
 * aus Schaden Ladungen sammeln, bieten das danach an.
 */
export function HitPointControls(props: {
  readonly characterId: string;
  readonly edition: Edition;
  readonly concentratingOn: string | null;
  readonly gainers: readonly ChargeGainer[];
}) {
  const editable = useSheetEditable();
  const [checkDc, setCheckDc] = useState<number | null>(null);
  const [damage, setDamage] = useState<number | null>(null);
  if (checkDc !== null && props.concentratingOn === null) {
    setCheckDc(null);
  }
  if (!editable) {
    return null;
  }
  return (
    <>
      <AmountControls
        inputId="hit-point-amount"
        className="mt-3"
        onApply={(kind, amount) => changeStateAction(props.characterId, { kind, amount })}
        onApplied={(kind, amount) => {
          setCheckDc(kind === 'damage' ? rulesetFor(props.edition).concentrationSaveDc(amount) : null);
          setDamage(kind === 'damage' ? amount : null);
        }}
      />
      {damage !== null && (
        <ChargeGainOffers
          characterId={props.characterId}
          gainers={props.gainers}
          damage={damage}
          onClose={() => setDamage(null)}
        />
      )}
      {checkDc !== null && props.concentratingOn !== null && (
        <ConcentrationCheck
          characterId={props.characterId}
          spell={props.concentratingOn}
          dc={checkDc}
          onClose={() => setCheckDc(null)}
        />
      )}
    </>
  );
}
