import { ABILITIES, abilityModifier, type Monster } from '@dnd/domain';
import { Heart, Shield, Zap } from 'lucide-react';
import { useTranslations } from 'next-intl';
import type { ReactNode } from 'react';
import { signed } from '../../characters/wizard/wizardLabels';
import { speedText } from '../presenters/characterOptionLabels';
import { armorNoteText, challengeText, isProficientSave, specialSpeeds } from '../presenters/monsterLabels';
import { MOVEMENT_ICONS } from './movementIcons';

const NUMBER = new Intl.NumberFormat('de');

/** Die Kampfkarte eines Wertekastens: was man am Spieltisch ständig braucht, kompakt untereinander */
export function MonsterCard(props: {
  readonly monster: Monster;
  readonly heading: ReactNode;
  /** Unter den Eigenschaften, etwa Merkmale und Aktionen als Namen */
  readonly children?: ReactNode;
}) {
  const { monster, heading } = props;
  const t = useTranslations();
  return (
    <aside aria-label={t('monsters.card')} className="space-y-4 rounded-2xl border border-buff-border bg-card p-5">
      <header>
        {heading}
        <p className="text-sm text-muted-foreground">
          {monster.typeText} · {monster.alignment}
        </p>
        <p className="mt-2.5 flex flex-wrap gap-1.5 text-xs">
          <span className="rounded-full border border-buff-border bg-secondary px-2.5 py-0.5 font-semibold text-secondary-foreground">
            {challengeText(monster.challengeRating, t)}
          </span>
          <span className="rounded-full border px-2.5 py-0.5 text-muted-foreground">
            {t('monsters.experience', { value: NUMBER.format(monster.experience) })}
          </span>
          {monster.lairExperience !== null && (
            <span className="rounded-full border px-2.5 py-0.5 text-muted-foreground">
              {t('monsters.lairExperience', { value: NUMBER.format(monster.lairExperience) })}
            </span>
          )}
          <span className="rounded-full border px-2.5 py-0.5 text-muted-foreground">
            {t('monsters.proficiencyBonus', { value: signed(monster.proficiencyBonus) })}
          </span>
        </p>
      </header>
      <dl className="grid grid-cols-3 gap-2 text-center">
        <StatTile
          icon={<Shield aria-hidden className="mx-auto size-4.5 text-buff-foreground" />}
          label={t('monsters.armorClass')}
          value={String(monster.armorClass)}
          detail={armorNoteText(monster.armorClassNote)}
        />
        <StatTile
          icon={<Heart aria-hidden className="mx-auto size-4.5 text-destructive" />}
          label={t('monsters.hitPoints')}
          value={String(monster.hitPoints)}
          detail={monster.hitDice.replace('-', '−')}
        />
        <StatTile
          icon={<Zap aria-hidden className="mx-auto size-4.5 text-buff-foreground" />}
          label={t('monsters.initiative')}
          value={signed(monster.initiative)}
          detail={null}
        />
      </dl>
      <Speeds monster={monster} />
      <Abilities monster={monster} />
      <Properties monster={monster} />
      {props.children}
    </aside>
  );
}

function StatTile(props: {
  readonly icon: ReactNode;
  readonly label: string;
  readonly value: string;
  readonly detail: string | null;
}) {
  return (
    <div className="rounded-xl border bg-background p-2">
      {props.icon}
      <dt className="sr-only">{props.label}</dt>
      <dd className="text-2xl font-semibold text-heading">{props.value}</dd>
      {props.detail !== null && <dd className="text-[11px] leading-tight text-muted-foreground">{props.detail}</dd>}
    </div>
  );
}

function Speeds({ monster }: { readonly monster: Monster }) {
  const t = useTranslations('monsters');
  const speeds = [{ mode: 'walk' as const, text: speedText(monster.speeds.walk) }, ...specialSpeeds(monster.speeds)];
  return (
    <ul aria-label={t('movement.walk')} className="flex flex-wrap gap-1.5 text-sm">
      {speeds.map(({ mode, text }) => {
        const Icon = MOVEMENT_ICONS[mode];
        return (
          <li key={mode} className="inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1">
            <Icon aria-hidden className="size-3.5 text-muted-foreground" />
            {mode === 'walk' ? text : `${t(`movement.${mode}`)} ${text}`}
            {mode === 'fly' && monster.hover && <span className="text-muted-foreground">({t('hover')})</span>}
          </li>
        );
      })}
    </ul>
  );
}

function Abilities({ monster }: { readonly monster: Monster }) {
  const t = useTranslations();
  return (
    <dl className="grid grid-cols-3 gap-2 text-center">
      {ABILITIES.map((ability) => {
        const proficient = isProficientSave(monster, ability);
        return (
          <div key={ability} className="rounded-xl border p-2">
            <dt
              className="text-[11px] font-semibold tracking-wider text-muted-foreground"
              title={t(`attributes.${ability}`)}
            >
              {t(`characters.abilityShort.${ability}`)}
            </dt>
            <dd className="text-xl font-semibold text-heading">
              {signed(abilityModifier(monster.abilities[ability]))}
            </dd>
            <dd className="text-xs text-muted-foreground">
              {monster.abilities[ability]} ·{' '}
              <span
                className={proficient ? 'font-semibold text-buff-foreground' : undefined}
                title={proficient ? t('monsters.proficientSave') : undefined}
              >
                {t('monsters.savingThrow', { value: signed(monster.savingThrows[ability]) })}
              </span>
            </dd>
          </div>
        );
      })}
    </dl>
  );
}

function Properties({ monster }: { readonly monster: Monster }) {
  const t = useTranslations();
  const skills = monster.skills.map(({ skill, bonus }) => `${t(`skills.${skill}`)} ${signed(bonus)}`).join(', ');
  const passive = t('monsters.passivePerception', { value: monster.passivePerception });
  const properties: readonly [string, string | null][] = [
    ['skills', skills === '' ? null : skills],
    ['vulnerabilities', monster.vulnerabilities],
    ['resistances', monster.resistances],
    ['immunities', monster.immunities],
    ['conditionImmunities', monster.conditionImmunities],
    ['senses', monster.senses === null ? passive : `${monster.senses} · ${passive}`],
    ['languages', monster.languages ?? t('monsters.noLanguages')],
    ['gear', monster.gear],
  ];
  return (
    <dl className="space-y-2 text-sm">
      {properties.flatMap(([key, value]) =>
        value === null
          ? []
          : [
              <div key={key}>
                <dt className="text-[11px] tracking-wider text-muted-foreground uppercase">
                  {t(`monsters.fields.${key}`)}
                </dt>
                <dd className="mt-0.5">{value}</dd>
              </div>,
            ],
      )}
    </dl>
  );
}
