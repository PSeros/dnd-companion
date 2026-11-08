'use client';

import { matchesSearch } from '@dnd/domain';
import { Heart, PawPrint, Plus, Shield, Star } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogClose, DialogContent, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { MovementSpeeds } from '../../compendium/components/MovementSpeeds';
import { useSheetEditable } from '../sheet/SheetAccess';
import { ChangeButton, type SheetRequest } from '../spells/ChangeButton';
import type { FormTileModel } from '../wildShape/wildShapePresenter';

type CreatureTarget = 'wildShape' | 'companions';

const NAMESPACE = { wildShape: 'characters.wildShape', companions: 'characters.companions' } as const;

function toggleRequest(
  target: CreatureTarget,
  input: { readonly id: string; readonly remembered: boolean },
): SheetRequest {
  const { id, remembered } = input;
  return target === 'wildShape'
    ? { kind: 'wildShape', change: { kind: remembered ? 'removeForm' : 'addForm', formId: id } }
    : { kind: 'companions', change: { kind: remembered ? 'unfavorite' : 'favorite', creatureId: id } };
}

/**
 * Alle erlaubten Gestalten zum Durchsuchen. 2024 merkt man bekannte Gestalten bis zur Obergrenze; 2014 setzt man
 * Favoriten und kann sich auch direkt in jedes erlaubte Tier verwandeln. Gefährten sind immer Favoriten.
 */
export function AddCreatureDialog(props: {
  readonly characterId: string;
  readonly target: CreatureTarget;
  readonly options: readonly FormTileModel[];
  readonly rememberedIds: readonly string[];
  /** null = Favoriten ohne Obergrenze (2014) */
  readonly limit: number | null;
}) {
  const t = useTranslations(NAMESPACE[props.target]);
  const editable = useSheetEditable();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  if (!editable) {
    return null;
  }
  const remembered = new Set(props.rememberedIds);
  const full = props.limit !== null && remembered.size >= props.limit;
  const options = props.options.filter((option) => query.trim() === '' || matchesSearch(option.name, query));
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="border-buff-border text-buff-foreground">
          <Plus aria-hidden />
          {t('add')}
        </Button>
      </DialogTrigger>
      <DialogContent aria-describedby={undefined} className="flex max-h-[90vh] flex-col gap-3 sm:max-w-2xl">
        <DialogTitle className="font-display text-xl">{t('dialogTitle')}</DialogTitle>
        <Input
          type="search"
          aria-label={t('search')}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={t('searchPlaceholder')}
        />
        <ul className="grid min-h-0 flex-1 content-start gap-1.5 overflow-y-auto">
          {options.length === 0 && <li className="text-sm text-muted-foreground">{t('empty')}</li>}
          {options.map((option) => (
            <OptionRow
              key={option.id}
              characterId={props.characterId}
              target={props.target}
              option={option}
              remembered={remembered.has(option.id)}
              favorites={props.limit === null}
              full={full}
              onTransformed={() => setOpen(false)}
            />
          ))}
        </ul>
        <DialogClose asChild>
          <Button className="self-end">{t('done')}</Button>
        </DialogClose>
      </DialogContent>
    </Dialog>
  );
}

function OptionRow(props: {
  readonly characterId: string;
  readonly target: CreatureTarget;
  readonly option: FormTileModel;
  readonly remembered: boolean;
  readonly favorites: boolean;
  readonly full: boolean;
  readonly onTransformed: () => void;
}) {
  const t = useTranslations(NAMESPACE[props.target]);
  const { option, remembered } = props;
  const toggle = toggleRequest(props.target, { id: option.id, remembered });
  return (
    <li
      className={cn(
        'flex flex-wrap items-center gap-x-3 gap-y-1 rounded-xl border px-3 py-2',
        remembered && 'border-buff-border bg-secondary/40',
      )}
    >
      <span className="min-w-0 basis-full sm:basis-auto sm:flex-1">
        <span className="font-semibold text-heading">{option.name}</span>
        <span className="block text-xs text-muted-foreground">
          {option.typeText} · {option.challenge}
          {option.cost > 1 && <span className="text-buff-foreground"> · {t('cost', { count: option.cost })}</span>}
        </span>
      </span>
      <span className="mr-auto flex items-center gap-3 text-xs text-muted-foreground sm:mr-0">
        <span className="inline-flex items-center gap-1" title={t('armorClass')}>
          <Shield aria-hidden className="size-3.5 text-buff-foreground" />
          {option.armorClass}
        </span>
        <span className="inline-flex items-center gap-1" title={t('hitPoints')}>
          <Heart aria-hidden className="size-3.5 text-destructive" />
          {option.hitPoints}
        </span>
        <span className="inline-flex flex-wrap gap-x-2">
          <MovementSpeeds speeds={option.speeds} />
        </span>
      </span>
      {props.favorites ? (
        <ChangeButton
          characterId={props.characterId}
          request={toggle}
          label={t('favoriteOf', { name: option.name })}
          pressed={remembered}
          className="inline-flex size-9 items-center justify-center rounded-lg text-muted-foreground hover:bg-secondary aria-pressed:text-primary"
        >
          <Star aria-hidden className={cn('size-4', remembered && 'fill-current')} />
        </ChangeButton>
      ) : (
        <ChangeButton
          characterId={props.characterId}
          request={toggle}
          pressed={remembered}
          disabled={!remembered && props.full}
          className="min-h-9 rounded-lg border border-buff-border px-3 text-xs text-buff-foreground aria-pressed:bg-secondary"
        >
          {t(remembered ? 'remembered' : props.full ? 'full' : 'remember')}
        </ChangeButton>
      )}
      {props.favorites && props.target === 'wildShape' && (
        <ChangeButton
          characterId={props.characterId}
          request={{ kind: 'wildShape', change: { kind: 'transform', formId: option.id } }}
          onDone={props.onTransformed}
          className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-primary px-3 text-xs font-medium text-buff-foreground hover:bg-secondary"
        >
          <PawPrint aria-hidden className="size-3.5" />
          {t('transform')}
        </ChangeButton>
      )}
    </li>
  );
}
