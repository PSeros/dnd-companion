import type { Spell } from '@dnd/domain';
import type { Route } from 'next';
import { Link } from '@/components/link/Link';
import { useTranslations } from 'next-intl';
import { Markdown } from '@/components/markdown/Markdown';
import { compendiumHref } from '../../compendium/compendiumLinks';
import { componentCodes } from '../../compendium/presenters/ruleTooltipModel';

/** Der aufgeklappte Zauber: Eckdaten, Regeltext und der Weg ins Kompendium */
export function SpellDetails({ spell }: { readonly spell: Spell | null }) {
  const t = useTranslations();
  if (spell === null) {
    return <p className="text-sm text-muted-foreground">{t('characters.spells.missing')}</p>;
  }
  const facts = [
    [t('spells.fields.castingTime'), spell.castingTime],
    [t('spells.fields.range'), spell.range],
    [t('spells.fields.components'), componentCodes(spell)],
    [t('spells.fields.duration'), spell.duration],
  ];
  return (
    <div className="space-y-3">
      <dl className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm sm:grid-cols-4">
        {facts.map(([label, value]) => (
          <div key={label}>
            <dt className="text-xs text-muted-foreground">{label}</dt>
            <dd className="text-heading">{value}</dd>
          </div>
        ))}
      </dl>
      {spell.components.material !== null && (
        <p className="text-xs text-muted-foreground">{t('spells.material', { material: spell.components.material })}</p>
      )}
      <Markdown className="text-sm">{spell.description}</Markdown>
      {spell.higherLevels !== null && (
        <div className="rounded-xl border border-buff-border bg-secondary/40 px-3 py-2">
          <p className="text-sm font-semibold text-buff-foreground">{t('spells.higherLevels')}</p>
          <Markdown className="text-sm">{spell.higherLevels}</Markdown>
        </div>
      )}
      <Link
        href={compendiumHref({ kind: 'spell', slug: spell.slug, edition: spell.edition }) as Route}
        className="inline-block text-sm text-buff-foreground hover:underline"
      >
        {t('characters.sheet.openInCompendium')}
      </Link>
    </div>
  );
}
