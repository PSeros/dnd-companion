'use client';

import {
  COINS,
  type CustomItem,
  type Edition,
  ITEM_CATEGORIES,
  ITEM_RARITIES,
  ITEM_VISIBILITIES,
  type ItemRarity,
  type ItemVisibility,
  type Coin,
} from '@dnd/domain';
import type { Route } from 'next';
import { Link } from '@/components/link/Link';
import { useTranslations } from 'next-intl';
import { type FormEvent, useState, useTransition } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';
import { COIN_LABELS } from '../../compendium/presenters/itemLabels';
import type { FormState } from '../../shared/formState';
import type { ItemTemplate } from '../itemTemplates';
import { ArmorFields } from './ArmorFields';
import { CHECK, FIELD, SECTION, SECTION_TITLE, SELECT } from './editorStyles';
import { customItemOf, draftFromTemplate, draftOf, EMPTY_DRAFT, type ItemDraft } from './itemDraft';
import { ItemMechanicsEditor } from './ItemMechanicsEditor';
import { withoutCopyChoices } from './itemMechanicsDraft';
import { ItemPreview } from './ItemPreview';
import type { ItemMechanicsOptions } from './PowerFields';
import { TemplatePicker } from './TemplatePicker';
import { ChipGroup, WeaponFields } from './WeaponFields';

export interface ItemEditorProps {
  readonly eyebrow: string;
  readonly initial: CustomItem | null;
  readonly edition: Edition;
  readonly templates: readonly ItemTemplate[];
  readonly cancelHref: string;
  /** Vorschläge für Zauber und Kreaturen der Eigenschaften */
  readonly options: ItemMechanicsOptions;
  /**
   * Sorte und Zauber der Schriftrolle werden je Exemplar beim Hinzufügen bzw. Geben gewählt; eigene Gegenstände der
   * Spieler sind nur ein Exemplar und haben darum keine.
   */
  readonly copies: boolean;
  /** Nur im Abenteuer: öffentlich oder geheim */
  readonly visibility?: ItemVisibility;
  readonly save: (input: { readonly item: CustomItem; readonly visibility: ItemVisibility }) => Promise<FormState>;
}

/** Ein Editor für alle selbst angelegten Gegenstände: eigene der Spieler und die der Spielleitung im Abenteuer */
export function ItemEditor(props: ItemEditorProps) {
  const t = useTranslations();
  const [draft, setDraft] = useState<ItemDraft>(props.initial === null ? EMPTY_DRAFT : draftOf(props.initial));
  const [visibility, setVisibility] = useState<ItemVisibility>(props.visibility ?? 'secret');
  const [status, setStatus] = useState<FormState>({ status: 'idle' });
  const [pending, startTransition] = useTransition();
  /** Eine Vorlage ersetzt alle Bausteine; die Felder beginnen dann neu. */
  const [templates, setTemplates] = useState(0);
  const set = (changes: Partial<ItemDraft>) => setDraft({ ...draft, ...changes });
  const pickTemplate = (picked: ItemDraft) => {
    setDraft(props.copies ? picked : { ...picked, mechanics: withoutCopyChoices(picked.mechanics) });
    setTemplates(templates + 1);
  };
  const item = customItemOf(draft, t);
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    startTransition(async () => {
      const state = await props.save({ item, visibility });
      setStatus(state);
    });
  };
  return (
    <form onSubmit={submit} className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs tracking-[0.14em] text-muted-foreground uppercase">{props.eyebrow}</p>
          <h1 className="mt-1 text-3xl font-semibold sm:text-4xl">
            {t(props.initial === null ? 'itemEditor.newTitle' : 'itemEditor.editTitle')}
          </h1>
        </div>
        <div className="flex gap-2">
          <Button asChild variant="outline">
            <Link href={props.cancelHref as Route}>{t('itemEditor.cancel')}</Link>
          </Button>
          <Button type="submit" disabled={pending}>
            {t(props.initial === null ? 'itemEditor.create' : 'itemEditor.save')}
          </Button>
        </div>
      </div>
      <p
        role="status"
        className={cn(
          'min-h-5 text-sm empty:hidden',
          status.status === 'error' ? 'text-destructive' : 'text-muted-foreground',
        )}
      >
        {status.status === 'idle' ? null : status.message}
      </p>
      <ChipGroup
        label={t('itemEditor.category')}
        options={ITEM_CATEGORIES.map((value) => ({ value, label: t(`items.categories.${value}`) }))}
        value={draft.category}
        onChange={(category) => set({ category })}
      />
      <div className="flex flex-wrap items-start gap-5">
        <div className="min-w-0 flex-[999_1_36rem] space-y-4">
          <BasicsSection draft={draft} templates={props.templates} onChange={setDraft} onTemplate={pickTemplate} />
          {draft.category === 'weapon' && (
            <WeaponFields
              weapon={draft.weapon}
              showsMastery={props.edition === '2024'}
              onChange={(weapon) => set({ weapon })}
            />
          )}
          {draft.category === 'armor' && <ArmorFields armor={draft.armor} onChange={(armor) => set({ armor })} />}
          <MagicSection
            key={templates}
            draft={draft}
            copies={props.copies}
            options={props.options}
            onChange={setDraft}
          />
          <section aria-labelledby="description-title" className={SECTION}>
            <h2 id="description-title" className={SECTION_TITLE}>
              {t('itemEditor.description')}
            </h2>
            <Textarea
              aria-labelledby="description-title"
              value={draft.description}
              onChange={(event) => set({ description: event.target.value })}
              rows={6}
              maxLength={20_000}
            />
          </section>
        </div>
        <aside className="min-w-0 flex-[1_1_20rem] space-y-3 lg:sticky lg:top-24">
          <p className="text-xs tracking-[0.12em] text-muted-foreground uppercase">{t('itemEditor.preview')}</p>
          <ItemPreview item={item} edition={props.edition} />
          {props.visibility !== undefined && <VisibilityBox value={visibility} onChange={setVisibility} />}
        </aside>
      </div>
    </form>
  );
}

function MagicSection(props: {
  readonly draft: ItemDraft;
  readonly copies: boolean;
  readonly options: ItemMechanicsOptions;
  readonly onChange: (draft: ItemDraft) => void;
}) {
  const t = useTranslations('itemEditor');
  const { draft } = props;
  const set = (changes: Partial<ItemDraft>) => props.onChange({ ...draft, ...changes });
  return (
    <section aria-labelledby="magic-title" className={SECTION}>
      <h2 id="magic-title" className={SECTION_TITLE}>
        {t('magic')}
      </h2>
      {(draft.category === 'weapon' || draft.category === 'armor') && (
        <ChipGroup
          label={t('bonus')}
          options={[
            { value: '0', label: t('bonusNone') },
            ...['1', '2', '3'].map((value) => ({ value, label: `+${value}` })),
          ]}
          value={String(draft.bonus ?? 0)}
          onChange={(value) => set({ bonus: value === '0' ? null : Number(value) })}
        />
      )}
      <ItemMechanicsEditor
        draft={draft.mechanics}
        category={draft.category}
        attunement={draft.attunement}
        copies={props.copies}
        options={props.options}
        onChange={(mechanics) => set({ mechanics })}
      />
    </section>
  );
}

/** Nur die Spielleitung im Abenteuer: Geheimes sehen Mitspieler erst, wenn sie es bekommen. */
function VisibilityBox(props: { readonly value: ItemVisibility; readonly onChange: (value: ItemVisibility) => void }) {
  const t = useTranslations('itemEditor');
  return (
    <section aria-labelledby="campaign-title" className={`${SECTION} border-dashed`}>
      <div className="flex items-center justify-between gap-2">
        <h2 id="campaign-title" className={SECTION_TITLE}>
          {t('inCampaign')}
        </h2>
        <span className="rounded-md border border-buff-border px-2 py-0.5 text-xs text-buff-foreground">
          {t('gmOnly')}
        </span>
      </div>
      <ChipGroup
        label={t('inCampaign')}
        options={ITEM_VISIBILITIES.map((value) => ({ value, label: t(`visibility.${value}`) }))}
        value={props.value}
        onChange={props.onChange}
      />
    </section>
  );
}

function BasicsSection(props: {
  readonly draft: ItemDraft;
  readonly templates: readonly ItemTemplate[];
  readonly onChange: (draft: ItemDraft) => void;
  readonly onTemplate: (draft: ItemDraft) => void;
}) {
  const t = useTranslations();
  const { draft } = props;
  const set = (changes: Partial<ItemDraft>) => props.onChange({ ...draft, ...changes });
  return (
    <section aria-labelledby="basics-title" className={SECTION}>
      <h2 id="basics-title" className={SECTION_TITLE}>
        {t('itemEditor.basics')}
      </h2>
      <TemplatePicker
        templates={props.templates}
        category={draft.category}
        onPick={(template) => props.onTemplate(draftFromTemplate(draft, template))}
      />
      <div className="grid gap-3 sm:grid-cols-4">
        <label className={`${FIELD} sm:col-span-2`}>
          {t('itemEditor.name')}
          <Input
            value={draft.name}
            onChange={(event) => set({ name: event.target.value })}
            required
            maxLength={80}
            className="h-9"
          />
        </label>
        <label className={FIELD}>
          {t('itemEditor.rarity')}
          <select
            value={draft.rarity ?? ''}
            onChange={(event) => set({ rarity: event.target.value === '' ? null : (event.target.value as ItemRarity) })}
            className={SELECT}
          >
            <option value="">{t('itemEditor.nonmagic')}</option>
            {ITEM_RARITIES.map((rarity) => (
              <option key={rarity} value={rarity}>
                {t(`items.rarities.${rarity}`)}
              </option>
            ))}
          </select>
        </label>
        <label className={FIELD}>
          {t('itemEditor.weight')}
          <Input
            inputMode="decimal"
            value={draft.weight}
            onChange={(event) => set({ weight: event.target.value })}
            pattern="\d+([.,]\d+)?"
            placeholder="0,5"
            className="h-9"
          />
        </label>
        <fieldset className={`${FIELD} sm:col-span-2`}>
          <legend className="mb-1.5">{t('itemEditor.price')}</legend>
          <div className="flex gap-1.5">
            <Input
              type="number"
              min={0}
              max={1_000_000}
              aria-label={t('itemEditor.priceAmount')}
              value={draft.costAmount}
              onChange={(event) => set({ costAmount: event.target.value })}
              className="h-9 min-w-0 flex-1"
            />
            <select
              aria-label={t('itemEditor.priceCoin')}
              value={draft.costCoin}
              onChange={(event) => set({ costCoin: event.target.value as Coin })}
              className={`${SELECT} w-20 shrink-0`}
            >
              {COINS.map((coin) => (
                <option key={coin} value={coin}>
                  {COIN_LABELS[coin]}
                </option>
              ))}
            </select>
          </div>
        </fieldset>
        <div className="flex flex-wrap items-center gap-4 sm:col-span-4">
          <label className={CHECK}>
            <input
              type="checkbox"
              checked={draft.attunement}
              onChange={(event) => set({ attunement: event.target.checked })}
              className="size-4 accent-primary"
            />
            {t('itemEditor.attunement')}
          </label>
          <label className={CHECK}>
            <input
              type="checkbox"
              checked={draft.container}
              onChange={(event) => set({ container: event.target.checked })}
              className="size-4 accent-primary"
            />
            {t('itemEditor.container')}
          </label>
        </div>
      </div>
    </section>
  );
}
