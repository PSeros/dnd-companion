import { ABILITIES, type AbilityScores, type DerivedSheet } from '@dnd/domain';
import { UserRound } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Input } from '@/components/ui/input';
import { signed } from './wizardLabels';

/** Der Charakterbogen wächst mit: Attribute sofort, Kampfwerte, sobald eine Klasse gewählt ist. */
export function SheetPreview(props: {
  readonly name: string;
  readonly onNameChange: (name: string) => void;
  readonly summary: string;
  readonly scores: AbilityScores;
  readonly sheet: DerivedSheet | null;
}) {
  const t = useTranslations('characters');
  const { sheet } = props;
  const spellcasting = sheet?.spellcasting[0];
  const values = [
    { label: t('preview.hitPoints'), value: sheet?.hitPoints.maximum },
    { label: t('preview.armorClass'), value: sheet?.armorClass },
    { label: t('preview.initiative'), value: sheet === null ? undefined : signed(sheet.initiative.modifier) },
    { label: t('preview.spellSaveDc'), value: spellcasting?.saveDc },
  ];
  return (
    <aside aria-label={t('preview.label')} className="space-y-4 rounded-xl border bg-card p-5">
      <div className="flex items-center gap-3">
        <span className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-buff-border bg-secondary">
          <UserRound aria-hidden className="size-6 text-buff-foreground" />
        </span>
        <div className="min-w-0 flex-1">
          <label htmlFor="character-name" className="text-[11px] tracking-wider text-muted-foreground uppercase">
            {t('preview.name')}
          </label>
          <Input
            id="character-name"
            value={props.name}
            maxLength={80}
            placeholder={t('preview.namePlaceholder')}
            onChange={(event) => props.onNameChange(event.target.value)}
            className="h-8 border-0 border-b bg-transparent px-0 font-display text-lg shadow-none placeholder:font-sans placeholder:text-sm dark:bg-transparent"
          />
          <p className="mt-1 truncate text-xs text-muted-foreground">{props.summary}</p>
        </div>
      </div>
      <dl className="grid grid-cols-3 gap-2">
        {ABILITIES.map((ability) => {
          const score = props.scores[ability];
          return (
            <div key={ability} className="rounded-lg border bg-background p-2 text-center">
              <dt className="text-[11px] tracking-wider text-muted-foreground">{t(`abilityShort.${ability}`)}</dt>
              <dd className="text-xl font-semibold text-heading">{signed(Math.floor((score - 10) / 2))}</dd>
              <dd className="text-xs text-muted-foreground">{score}</dd>
            </div>
          );
        })}
      </dl>
      <dl className="grid grid-cols-2 gap-2 text-sm">
        {values.map(({ label, value }) => (
          <div key={label} className="rounded-lg border px-3 py-2">
            <dt className="text-[11px] text-muted-foreground">{label}</dt>
            <dd className="font-semibold text-heading">{value ?? '–'}</dd>
          </div>
        ))}
      </dl>
      <p className="text-xs text-muted-foreground">{t('preview.hint')}</p>
    </aside>
  );
}
