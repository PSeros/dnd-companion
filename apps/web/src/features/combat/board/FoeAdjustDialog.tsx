'use client';

import { ABILITIES, type FoeAdjustment, type FoeTraitText, type Monster } from '@dnd/domain';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { adjustmentOf, parseWholeNumber } from '../encounterPresenter';
import type { EncounterCommands } from '../useEncounterChange';
import { iconButton } from '../controlStyles';

/** Werte, Merkmale und Aktionen für diesen Kampf ändern: Der Wertekasten im Kompendium bleibt unberührt. */
export function FoeAdjustDialog(props: {
  readonly ids: readonly string[];
  readonly monster: Monster;
  readonly name: string;
  readonly commands: EncounterCommands;
}) {
  const t = useTranslations('combat.adjust');
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<FoeAdjustment>(() => adjustmentOf(props.monster));
  const { run, pending, error } = props.commands;
  const onOpenChange = (next: boolean) => {
    if (next) {
      setDraft(adjustmentOf(props.monster));
    }
    setOpen(next);
  };
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger aria-label={t('open', { name: props.name })} className={iconButton('neutral')}>
        <Pencil aria-hidden className="size-4.5" />
      </DialogTrigger>
      <DialogContent
        aria-describedby={undefined}
        className="flex max-h-[90vh] flex-col gap-4 overflow-y-auto sm:max-w-2xl"
      >
        <DialogTitle className="font-display text-xl">{t('title', { name: props.name })}</DialogTitle>
        <NumberGrid draft={draft} onChange={setDraft} />
        <TraitEditor title={t('traits')} traits={draft.traits} onChange={(traits) => setDraft({ ...draft, traits })} />
        <TraitEditor
          title={t('actions')}
          traits={draft.actions}
          onChange={(actions) => setDraft({ ...draft, actions })}
        />
        {error !== null && (
          <p role="alert" className="text-sm text-destructive">
            {error}
          </p>
        )}
        <Button
          disabled={pending}
          className="self-end"
          onClick={() => run({ kind: 'adjust', ids: props.ids, adjustment: draft }, () => setOpen(false))}
        >
          {t('save')}
        </Button>
      </DialogContent>
    </Dialog>
  );
}

function NumberGrid(props: { readonly draft: FoeAdjustment; readonly onChange: (draft: FoeAdjustment) => void }) {
  const t = useTranslations('combat.adjust');
  const tAbilities = useTranslations('combat.abilities');
  const { draft, onChange } = props;
  return (
    <div className="grid gap-3">
      <Field label={t('name')}>
        <Input value={draft.name} onChange={(event) => onChange({ ...draft, name: event.target.value })} />
      </Field>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <NumberField
          label={t('armorClass')}
          value={draft.armorClass}
          onChange={(armorClass) => onChange({ ...draft, armorClass })}
        />
        <NumberField
          label={t('hitPoints')}
          value={draft.hitPoints}
          onChange={(hitPoints) => onChange({ ...draft, hitPoints })}
        />
        <NumberField
          label={t('initiative')}
          value={draft.initiative}
          onChange={(initiative) => onChange({ ...draft, initiative })}
        />
        <NumberField
          label={t('walkSpeed')}
          value={draft.walkSpeed}
          onChange={(walkSpeed) => onChange({ ...draft, walkSpeed })}
        />
      </div>
      <div className="grid grid-cols-3 gap-3 sm:grid-cols-6">
        {ABILITIES.map((ability) => (
          <NumberField
            key={ability}
            label={tAbilities(ability)}
            value={draft.abilities[ability]}
            onChange={(score) => onChange({ ...draft, abilities: { ...draft.abilities, [ability]: score } })}
          />
        ))}
      </div>
    </div>
  );
}

function NumberField(props: {
  readonly label: string;
  readonly value: number;
  readonly onChange: (value: number) => void;
}) {
  return (
    <Field label={props.label}>
      <Input
        inputMode="numeric"
        defaultValue={props.value}
        onChange={(event) => props.onChange(parseWholeNumber(event.target.value, props.value))}
      />
    </Field>
  );
}

function Field(props: { readonly label: string; readonly children: React.ReactNode }) {
  return (
    <Label className="grid gap-1.5 text-xs text-muted-foreground">
      {props.label}
      {props.children}
    </Label>
  );
}

function TraitEditor(props: {
  readonly title: string;
  readonly traits: readonly FoeTraitText[];
  readonly onChange: (traits: readonly FoeTraitText[]) => void;
}) {
  const t = useTranslations('combat.adjust');
  const { traits, onChange } = props;
  const update = (index: number, change: Partial<FoeTraitText>) =>
    onChange(traits.map((trait, other) => (other === index ? { ...trait, ...change } : trait)));
  return (
    <section className="grid gap-2">
      <h3 className="font-display text-base font-semibold text-primary">{props.title}</h3>
      {traits.map((trait, index) => (
        <div key={index} className="grid gap-1.5 rounded-lg border p-2.5">
          <div className="flex gap-2">
            <Input
              aria-label={t('traitName')}
              value={trait.name}
              onChange={(event) => update(index, { name: event.target.value })}
            />
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label={t('removeTrait', { name: trait.name })}
              onClick={() => onChange(traits.filter((_, other) => other !== index))}
            >
              <Trash2 aria-hidden />
            </Button>
          </div>
          <Textarea
            aria-label={t('traitText')}
            rows={2}
            value={trait.description}
            onChange={(event) => update(index, { description: event.target.value })}
          />
        </div>
      ))}
      <Button
        type="button"
        variant="outline"
        size="sm"
        className="justify-self-start"
        onClick={() => onChange([...traits, { name: t('newTrait'), description: '' }])}
      >
        <Plus aria-hidden />
        {t('addTrait')}
      </Button>
    </section>
  );
}
