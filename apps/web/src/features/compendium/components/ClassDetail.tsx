import type { ClassView } from '@dnd/application';
import type { ClassDescription } from '@dnd/domain';
import { Shield } from 'lucide-react';
import type { Route } from 'next';
import { Link } from '@/components/link/Link';
import { useTranslations } from 'next-intl';
import { Markdown } from '@/components/markdown/Markdown';
import { catalogHref, compendiumHref, featureCatalogHref } from '../compendiumLinks';
import { abilitiesText, skillChoiceText, spellcastingText } from '../presenters/characterOptionLabels';
import { ClassTableView } from './ClassTableView';
import { EntryHeader } from './EntryHeader';
import { type Fact, FactList } from './FactList';
import { FeatureLinkList } from './FeatureLinkList';
import { SourceNote } from './SourceNote';

export function ClassDetail({ view }: { readonly view: ClassView }) {
  const t = useTranslations();
  const { entry } = view;
  return (
    <article className="space-y-8">
      <EntryHeader
        backHref={catalogHref('class', entry.edition)}
        icon={Shield}
        subtitle={t('characterClasses.kind')}
        name={entry.name}
        edition={entry.edition}
        source={entry.source}
        editions={view.editions}
        hrefFor={(edition) => compendiumHref({ kind: 'class', slug: entry.slug, edition })}
      />
      <section aria-labelledby="core-traits" className="space-y-3">
        <h2 id="core-traits" className="text-xl font-semibold">
          {t('characterClasses.coreTraits')}
        </h2>
        <FactList facts={coreTraits(entry, t)} />
      </section>
      <section aria-labelledby="class-table" className="space-y-3">
        <h2 id="class-table" className="text-xl font-semibold">
          {t('characterClasses.table')}
        </h2>
        <ClassTableView table={entry.table} caption={`${t('characterClasses.table')} ${entry.name}`} />
      </section>
      {view.features.length > 0 && (
        <section aria-labelledby="class-features" className="space-y-3">
          <h2 id="class-features" className="text-xl font-semibold">
            {t('characterClasses.features')}
          </h2>
          <FeatureLinkList features={view.features} />
        </section>
      )}
      <GroupLinks heading={t('characterClasses.subclasses')} groups={view.subclasses} entry={entry} />
      <GroupLinks heading={t('characterClasses.optionLists')} groups={view.optionLists} entry={entry} />
      <section aria-labelledby="equipment" className="space-y-3">
        <h2 id="equipment" className="text-xl font-semibold">
          {t('characterClasses.equipment')}
        </h2>
        <Markdown>{entry.startingEquipment}</Markdown>
      </section>
      <SourceNote source={entry.source} pack={view.pack} />
    </article>
  );
}

function coreTraits(entry: ClassDescription, t: ReturnType<typeof useTranslations>): (Fact | null)[] {
  const none = t('characterOptions.none');
  return [
    entry.primaryAbilities.length === 0
      ? null
      : { label: t('characterClasses.primaryAbilities'), value: abilitiesText(entry.primaryAbilities, t) },
    { label: t('characterClasses.hitDie'), value: t('characterClasses.hitDieValue', { die: entry.hitDie }) },
    { label: t('characterClasses.savingThrows'), value: abilitiesText(entry.savingThrows, t) },
    { label: t('characterClasses.skills'), value: skillChoiceText(entry.skillChoice, t) },
    { label: t('characterClasses.armor'), value: entry.armorTraining ?? none },
    { label: t('characterClasses.weapons'), value: entry.weaponProficiencies },
    { label: t('characterClasses.tools'), value: entry.toolProficiencies ?? none },
    entry.spellcasting === null
      ? null
      : { label: t('characterClasses.spellcasting'), value: spellcastingText(entry.spellcasting, t) },
    {
      label: t('characterClasses.subclassLevel'),
      value: t('characterClasses.subclassLevelValue', { level: entry.subclassLevel }),
    },
  ];
}

/** Unterklassen und Optionslisten führen in den Fähigkeiten-Katalog, gefiltert auf ihre Merkmale. */
function GroupLinks(props: {
  readonly heading: string;
  readonly groups: readonly string[];
  readonly entry: ClassDescription;
}) {
  if (props.groups.length === 0) {
    return null;
  }
  return (
    <section className="space-y-3">
      <h2 className="text-xl font-semibold">{props.heading}</h2>
      <ul className="flex flex-wrap gap-2">
        {props.groups.map((group) => (
          <li key={group}>
            <Link
              href={
                featureCatalogHref({
                  edition: props.entry.edition,
                  classes: [props.entry.key],
                  origins: [group],
                }) as Route
              }
              className="inline-flex rounded-full border border-buff-border bg-secondary px-3 py-1 text-sm text-secondary-foreground transition-colors hover:border-primary"
            >
              {group}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
