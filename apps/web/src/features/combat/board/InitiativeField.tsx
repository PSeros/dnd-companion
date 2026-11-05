'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';
import { parseInitiative } from '../encounterPresenter';
import { INPUT_FEEDBACK } from '../controlStyles';

/** Wird beim Verlassen des Felds gespeichert; eine neue Zahl vom Server ersetzt die Eingabe. */
export function InitiativeField(props: {
  readonly value: number | null;
  readonly label: string;
  readonly highlight?: boolean;
  readonly onCommit: (value: number) => void;
}) {
  const [text, setText] = useState(props.value === null ? '' : String(props.value));
  const [known, setKnown] = useState(props.value);
  if (props.value !== known) {
    setKnown(props.value);
    setText(props.value === null ? '' : String(props.value));
  }
  const commit = () => {
    const parsed = parseInitiative(text);
    if (parsed !== null && parsed !== props.value) {
      props.onCommit(parsed);
    }
  };
  return (
    <input
      inputMode="numeric"
      aria-label={props.label}
      placeholder="–"
      value={text}
      onChange={(event) => setText(event.target.value)}
      onBlur={commit}
      onKeyDown={(event) => {
        if (event.key === 'Enter') {
          commit();
        }
      }}
      className={cn(
        'h-10 w-12 rounded-lg border bg-background text-center font-bold',
        INPUT_FEEDBACK,
        props.value === null ? 'border-primary' : 'border-input',
        props.highlight === true ? 'text-buff-foreground' : 'text-heading',
      )}
    />
  );
}
