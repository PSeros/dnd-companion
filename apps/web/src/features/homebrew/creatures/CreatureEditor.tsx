'use client';

import {
  type CreatureBinding,
  type Edition,
  type HomebrewCreature,
  ITEM_VISIBILITIES,
  type ItemVisibility,
  type MonsterData,
} from '@dnd/domain';
import type { Route } from 'next';
import { useTranslations } from 'next-intl';
import { type FormEvent, useState, useTransition } from 'react';
import { Link } from '@/components/link/Link';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { MonsterCard } from '../../compendium/components/MonsterCard';
import { MONSTER_SECTIONS, MonsterTraitList } from '../../compendium/components/MonsterTraitList';
import { SECTION, SECTION_TITLE } from '../../items/editor/editorStyles';
import { TemplateSearch } from '../../items/editor/TemplateSearch';
import { ChipGroup } from '../../items/editor/WeaponFields';
import { FormError } from '../../shared/FormError';
import { FormSuccess } from '../../shared/FormSuccess';
import { type FormState, IDLE_FORM_STATE } from '../../shared/formState';
import { type BindingNames, BindingsSection } from './BindingsSection';
import { creatureTemplateAction } from './creatureActions';
import {
  type CreatureDraft,
  creatureDraftOf,
  creatureValuesOf,
  EMPTY_CREATURE_DRAFT,
  monsterOf,
} from './creatureDraft';
import { AbilitiesSection, BasicsSection, CombatSection, PropertiesSection } from './CreatureValueSections';
import { TraitsSection } from './TraitsSection';

export interface CreatureTemplate {
  readonly id: string;
  readonly slug: string;
  readonly edition: Edition;
  readonly name: string;
  /** „Große Monstrosität · HG 3“ */
  readonly detail: string;
}

export interface CreatureEditorOptions {
  readonly templates: readonly CreatureTemplate[];
  readonly names: BindingNames;
}

/** Nach Entwurf A: links die Felder, rechts der Wertekasten, wie er im Bestiarium steht */
export function CreatureEditor(props: {
  readonly eyebrow: string;
  readonly initial: HomebrewCreature | null;
  readonly edition: Edition;
  readonly options: CreatureEditorOptions;
  readonly save: (creature: HomebrewCreature) => Promise<FormState>;
}) {
  const t = useTranslations();
  const { initial, edition, options } = props;
  const [draft, setDraft] = useState<CreatureDraft>(() =>
    initial === null ? EMPTY_CREATURE_DRAFT : creatureDraftOf(initial.monster),
  );
  const [visibility, setVisibility] = useState<ItemVisibility>(initial?.visibility ?? 'secret');
  const [bindings, setBindings] = useState<readonly CreatureBinding[]>(initial?.bindings ?? []);
  const [state, setState] = useState<FormState>(IDLE_FORM_STATE);
  const [pending, startTransition] = useTransition();
  const values = creatureValuesOf(draft);
  const monster = monsterOf(draft, t);
  const change = (changes: Partial<CreatureDraft>) => setDraft((current) => ({ ...current, ...changes }));
  const pickTemplate = async (template: CreatureTemplate) => {
    const picked = await creatureTemplateAction({ slug: template.slug, edition: template.edition });
    if (picked !== null) {
      setDraft(creatureDraftOf(picked));
    }
  };
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    startTransition(async () => setState(await props.save({ monster, visibility, bindings })));
  };
  const fields = { draft, values, onChange: change };
  return (
    <form onSubmit={submit} className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs tracking-[0.14em] text-muted-foreground uppercase">{props.eyebrow}</p>
          <h1 className="mt-1 text-3xl font-semibold sm:text-4xl">
            {t(initial === null ? 'creatureEditor.newTitle' : 'creatureEditor.editTitle')}
          </h1>
        </div>
        <div className="flex gap-2">
          <Button asChild variant="outline">
            <Link href={'/homebrew' as Route}>{t('itemEditor.cancel')}</Link>
          </Button>
          <Button type="submit" disabled={pending}>
            {t(initial === null ? 'itemEditor.create' : 'itemEditor.save')}
          </Button>
        </div>
      </div>
      <FormError state={state} />
      <FormSuccess state={state} />
      <div className="flex flex-wrap items-start gap-5">
        <div className="min-w-0 flex-[999_1_36rem] space-y-4">
          <TemplateSearch
            templates={options.templates}
            label={t('itemEditor.template')}
            placeholder={t('creatureEditor.templateSearch')}
            emptyText={t('itemEditor.templateNone')}
            onPick={pickTemplate}
          />
          <BasicsSection draft={draft} onChange={change} />
          <CombatSection {...fields} />
          <AbilitiesSection {...fields} />
          <PropertiesSection draft={draft} onChange={change} />
          <TraitsSection {...fields} />
          <BindingsSection bindings={bindings} names={options.names} onChange={setBindings} />
          <section aria-labelledby="description-title" className={SECTION}>
            <h2 id="description-title" className={SECTION_TITLE}>
              {t('monsters.description')}
            </h2>
            <Textarea
              aria-labelledby="description-title"
              value={draft.description}
              onChange={(event) => change({ description: event.target.value })}
              rows={5}
              maxLength={20_000}
            />
          </section>
        </div>
        <aside className="min-w-0 flex-[1_1_20rem] space-y-3">
          <VisibilityBox value={visibility} onChange={setVisibility} />
          <CreaturePreview data={monster} edition={edition} />
        </aside>
      </div>
    </form>
  );
}

/** Geheimes sehen Mitspieler auch nach dem Teilen nicht. */
function VisibilityBox(props: { readonly value: ItemVisibility; readonly onChange: (value: ItemVisibility) => void }) {
  const t = useTranslations();
  return (
    <section aria-labelledby="visibility-title" className={SECTION}>
      <h2 id="visibility-title" className={SECTION_TITLE}>
        {t('creatureEditor.forPlayers')}
      </h2>
      <ChipGroup
        label={t('creatureEditor.forPlayers')}
        options={ITEM_VISIBILITIES.map((value) => ({ value, label: t(`itemEditor.visibility.${value}`) }))}
        value={props.value}
        onChange={props.onChange}
      />
    </section>
  );
}

function CreaturePreview({ data, edition }: { readonly data: MonsterData; readonly edition: Edition }) {
  const t = useTranslations();
  const monster = { ...data, id: 'preview', slug: 'preview', source: 'homebrew', edition } as const;
  return (
    <>
      <MonsterCard
        monster={monster}
        heading={
          <h2 className="font-display text-2xl font-semibold break-words text-heading">
            {monster.name === '' ? t('creatureEditor.newTitle') : monster.name}
          </h2>
        }
      />
      {MONSTER_SECTIONS.map((section) => (
        <MonsterTraitList key={section} section={section} monster={monster} />
      ))}
    </>
  );
}
