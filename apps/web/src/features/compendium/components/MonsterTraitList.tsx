import type { Monster, MonsterTrait } from '@dnd/domain';
import { useTranslations } from 'next-intl';
import { Markdown } from '@/components/markdown/Markdown';
import { signed } from '../../characters/wizard/wizardLabels';
import { damageText, traitHeading } from '../presenters/monsterLabels';
import { TraitHint } from './TraitHint';

export type TraitSection = 'traits' | 'actions' | 'bonusActions' | 'reactions' | 'legendaryActions';

export const MONSTER_SECTIONS: readonly TraitSection[] = [
  'traits',
  'actions',
  'bonusActions',
  'reactions',
  'legendaryActions',
];

/** Ein Abschnitt des Wertekastens (Merkmale, Aktionen …); leer erscheint er nicht. */
export function MonsterTraitList({ section, monster }: { readonly section: TraitSection; readonly monster: Monster }) {
  const t = useTranslations('monsters');
  const traits = monster[section];
  const intro = section === 'legendaryActions' ? monster.legendaryActionsIntro : null;
  if (traits.length === 0) {
    return null;
  }
  return (
    <section className="rounded-2xl border bg-card p-5">
      <h2 className="mb-3 font-display text-lg font-semibold text-primary">{t(`sections.${section}`)}</h2>
      {intro !== null && <p className="mb-3 text-sm text-muted-foreground">{intro}</p>}
      <div className="space-y-4">
        {traits.map((trait, index) => (
          <TraitEntry key={`${index}-${trait.name}`} trait={trait} />
        ))}
      </div>
    </section>
  );
}

/** Name mit Angriffswerten und Text eines Merkmals oder einer Aktion */
export function TraitEntry({ trait }: { readonly trait: MonsterTrait }) {
  const t = useTranslations();
  const { name, note } = traitHeading(trait.name);
  const { attack } = trait;
  return (
    <div>
      <h3 className="flex flex-wrap items-center gap-2 font-sans text-base font-semibold text-heading">
        {name}
        {note !== null && (
          <span className="rounded-full border px-2 py-px text-xs font-normal text-muted-foreground">{note}</span>
        )}
        {attack !== null && (
          <>
            <span
              title={t('monsters.attackBonus')}
              className="rounded-md border border-buff-border bg-secondary px-2 py-px text-xs font-semibold text-secondary-foreground"
            >
              {signed(attack.attackBonus)}
            </span>
            <span title={t('monsters.reach')} className="rounded-md border px-2 py-px text-xs font-normal">
              {attack.reach}
            </span>
            {attack.damage.map((damage, index) => (
              <span
                key={`${index}-${damage.type}`}
                title={t('monsters.damage')}
                className="rounded-md border border-condition-border bg-condition px-2 py-px text-xs font-normal text-condition-foreground"
              >
                {damageText(damage, t)}
              </span>
            ))}
          </>
        )}
      </h3>
      <Markdown className="mt-1">{trait.description}</Markdown>
    </div>
  );
}

/** Was die Kampfkarte als Namen zeigt; der Text erscheint beim Überfahren */
const NAMED_SECTIONS: readonly TraitSection[] = ['traits', 'actions', 'bonusActions', 'reactions'];

/** Merkmale und Aktionen nur mit Namen – für Karten, neben denen kein Platz für den vollen Wertekasten ist */
export function MonsterTraitNames({ monster }: { readonly monster: Monster }) {
  const t = useTranslations('monsters');
  const sections = NAMED_SECTIONS.filter((section) => monster[section].length > 0);
  if (sections.length === 0) {
    return null;
  }
  return (
    <dl className="space-y-2 text-sm">
      {sections.map((section) => (
        <div key={section}>
          <dt className="text-[11px] tracking-wider text-muted-foreground uppercase">{t(`sections.${section}`)}</dt>
          <dd className="mt-1 flex flex-wrap gap-1.5">
            {monster[section].map((trait, index) => (
              <TraitHint key={`${index}-${trait.name}`} label={traitHeading(trait.name).name}>
                <TraitEntry trait={trait} />
              </TraitHint>
            ))}
          </dd>
        </div>
      ))}
    </dl>
  );
}
