'use client';

import { CREATURE_BINDING_KINDS, type CreatureBinding, type CreatureBindingKind } from '@dnd/domain';
import { Plus, X } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { FIELD, SECTION, SECTION_TITLE } from '../../items/editor/editorStyles';
import { Choice } from '../mechanics/fields';

export type BindingNames = Readonly<Record<CreatureBindingKind, readonly string[]>>;

const NAMES_LIST = 'creature-binding-names';

/** Zauber und Fähigkeiten, die diese Kreatur beim Beschwören vorschlagen */
export function BindingsSection(props: {
  readonly bindings: readonly CreatureBinding[];
  readonly names: BindingNames;
  readonly onChange: (bindings: readonly CreatureBinding[]) => void;
}) {
  const t = useTranslations('creatureEditor');
  const { bindings, onChange } = props;
  const [kind, setKind] = useState<CreatureBindingKind>('spell');
  const [name, setName] = useState('');
  // Nur bekannte Namen: Ein Tippfehler bliebe sonst unbemerkt ohne Wirkung.
  const known = props.names[kind].find((candidate) => candidate.toLowerCase() === name.trim().toLowerCase());
  const add = () => {
    if (known === undefined) {
      return;
    }
    if (!bindings.some((binding) => binding.kind === kind && binding.name === known)) {
      onChange([...bindings, { kind, name: known }]);
    }
    setName('');
  };
  return (
    <section aria-labelledby="bindings-title" className={SECTION}>
      <h2 id="bindings-title" className={SECTION_TITLE}>
        {t('bindings')}
      </h2>
      {bindings.length > 0 && (
        <ul className="flex flex-wrap gap-1.5">
          {bindings.map((binding) => (
            <li
              key={`${binding.kind}-${binding.name}`}
              className="flex items-center gap-1 rounded-full border pl-3 text-sm"
            >
              <span className="text-muted-foreground">{t(`bindingKinds.${binding.kind}`)}</span>
              {binding.name}
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="size-7 rounded-full"
                aria-label={t('removeBinding', { name: binding.name })}
                onClick={() => onChange(bindings.filter((other) => other !== binding))}
              >
                <X aria-hidden />
              </Button>
            </li>
          ))}
        </ul>
      )}
      <div className="flex flex-wrap items-end gap-3">
        <Choice
          label={t('bindingKind')}
          value={kind}
          options={CREATURE_BINDING_KINDS.map((value) => [value, t(`bindingKinds.${value}`)])}
          onChange={setKind}
        />
        <label className={`${FIELD} flex-1 basis-48`}>
          {t('bindingName')}
          <Input
            list={NAMES_LIST}
            value={name}
            onChange={(event) => setName(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter') {
                event.preventDefault();
                add();
              }
            }}
            className="h-9"
          />
        </label>
        <datalist id={NAMES_LIST}>
          {props.names[kind].map((candidate) => (
            <option key={candidate} value={candidate} />
          ))}
        </datalist>
        <Button type="button" variant="outline" disabled={known === undefined} onClick={add}>
          <Plus aria-hidden />
          {t('bind')}
        </Button>
      </div>
    </section>
  );
}
