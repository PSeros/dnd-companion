'use client';

import { type ReactNode, useState } from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export interface SelectOption<V extends string> {
  readonly value: V;
  readonly label: string;
  readonly icon?: ReactNode;
}

/**
 * Select für Formulare mit festen Optionen. Rendert den gewählten Text selbst, statt ihn wie Radix
 * erst im Browser zu ermitteln – sonst wirkt das Feld bis zur Hydration leer.
 */
export function OptionSelect<V extends string>(props: {
  readonly name: string;
  readonly options: readonly SelectOption<V>[];
  readonly defaultValue?: V;
  readonly value?: V;
  readonly onValueChange?: (value: V) => void;
  readonly id?: string;
  readonly ariaLabel?: string;
  readonly size?: 'sm' | 'default';
  readonly className?: string;
  readonly disabled?: boolean;
}) {
  const [uncontrolledValue, setUncontrolledValue] = useState(props.defaultValue);
  const value = props.value ?? uncontrolledValue;
  const selected = props.options.find((option) => option.value === value);

  function change(next: string): void {
    setUncontrolledValue(next as V);
    props.onValueChange?.(next as V);
  }

  return (
    <Select name={props.name} value={value} onValueChange={change} disabled={props.disabled}>
      <SelectTrigger id={props.id} size={props.size} className={props.className} aria-label={props.ariaLabel}>
        <SelectValue>
          {selected?.icon}
          {selected?.label}
        </SelectValue>
      </SelectTrigger>
      <SelectContent>
        {props.options.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            {option.icon}
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
