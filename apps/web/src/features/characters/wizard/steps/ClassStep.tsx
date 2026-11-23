import {
  canTakeBackLevel,
  choiceDemands,
  choosesSkills,
  type ClassDescription,
  characterLevelOf,
  choiceName,
  type ResolvedBuild,
} from '@dnd/domain';
import { Undo2 } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useId } from 'react';
import { Button } from '@/components/ui/button';
import { ProgressionBadge } from '../../../compendium/components/ProgressionBadge';
import { abilitiesText, skillChoiceText } from '../../../compendium/presenters/characterOptionLabels';
import { ChoiceCard, ChoiceGrid } from '../ChoiceCard';
import { CustomClassForm, NEW_CUSTOM_CLASS } from '../custom/CustomClassForm';
import { FeatureChoiceList } from '../../choices/FeatureChoiceList';
import type { SpellOption } from '../../spells/PrepareSpellsDialog';
import {
  withClass,
  withCustomClass,
  withFeatureSelection,
  withLevelTakenBack,
  withSubclass,
  type WizardDraft,
} from '../wizardDraft';
import type { StepProps } from './stepProps';

/**
 * Auf Stufe 1 wird die Klasse gewählt; ein aufgestiegener Charakter (Bearbeiten) zeigt seine Klassen mit Stufen.
 * Darunter stehen die Wahlen der Merkmale (Kampfstil, Anrufungen …); Expertise kommt bei den Übungen.
 */
export function ClassStep(props: StepProps) {
  return (
    <div className="space-y-8">
      {characterLevelOf(props.draft.build) > 1 ? <ClassLevelsEditor {...props} /> : <ClassChoice {...props} />}
      <FeatureChoices {...props} expertise={false} />
    </div>
  );
}

/** Die Wahlen der Merkmale, entweder nur die Fertigkeiten (Expertise, Fertigkeitswahl) oder alles außer ihnen */
export function FeatureChoices(props: {
  readonly draft: WizardDraft;
  readonly resolved: ResolvedBuild;
  readonly spellOptions: readonly SpellOption[];
  readonly onChange: (draft: WizardDraft) => void;
  readonly expertise: boolean;
}) {
  const demands = choiceDemands(props.resolved).filter(
    (demand) => choosesSkills(demand.choice.source) === props.expertise,
  );
  return (
    <FeatureChoiceList
      demands={demands}
      spells={props.spellOptions}
      onChange={(selection) => props.onChange(withFeatureSelection(props.draft, selection))}
    />
  );
}

function ClassChoice({ draft, options, onChange }: StepProps) {
  const t = useTranslations();
  const chosen = draft.build.classes[0];
  const choice = chosen?.characterClass;
  const selectedEntry = options.catalog.classes.find(
    (entry) => choice?.source === 'compendium' && choice.id === entry.id,
  );
  return (
    <div className="space-y-8">
      <ChoiceGrid label={t('characters.wizard.steps.class')}>
        {options.catalog.classes.map((entry) => (
          <ChoiceCard
            key={entry.id}
            title={entry.name}
            selected={entry === selectedEntry}
            onSelect={() => onChange(withClass(draft, { source: 'compendium', id: entry.id, name: entry.name }))}
          >
            {t('characterClasses.primaryAbilities')}: {abilitiesText(entry.primaryAbilities, t)}
            {entry.spellcasting !== null && (
              <span className="block">
                <ProgressionBadge progression={entry.spellcasting.progression} />
              </span>
            )}
          </ChoiceCard>
        ))}
        <ChoiceCard
          custom
          title={t('characters.wizard.custom.class')}
          selected={choice?.source === 'custom'}
          onSelect={() => onChange(withClass(draft, { source: 'custom', entry: NEW_CUSTOM_CLASS }))}
        >
          {t('characters.wizard.custom.hint')}
        </ChoiceCard>
      </ChoiceGrid>
      {choice?.source === 'custom' && (
        <CustomClassForm entry={choice.entry} onChange={(entry) => onChange(withCustomClass(draft, entry))} />
      )}
      {selectedEntry !== undefined && (
        <>
          <SubclassChoice
            entry={selectedEntry}
            subclasses={options.subclasses[selectedEntry.id] ?? []}
            level={1}
            subclass={chosen?.subclass ?? null}
            onSubclass={(subclass) => onChange(withSubclass(draft, { index: 0, subclass }))}
          />
          <ClassFacts entry={selectedEntry} />
        </>
      )}
    </div>
  );
}

/** Die Klassen eines aufgestiegenen Charakters: Unterklasse ändern oder die höchste Stufe zurücknehmen */
function ClassLevelsEditor({ draft, options, resolved, onChange }: StepProps) {
  const t = useTranslations('characters.wizard');
  return (
    <ul aria-label={t('classLevels')} className="space-y-4">
      {draft.build.classes.map((levels, index) => {
        const { characterClass } = levels;
        const entry = options.catalog.classes.find(
          (candidate) => characterClass.source === 'compendium' && candidate.id === characterClass.id,
        );
        const name = choiceName(characterClass);
        return (
          <li key={`${name}-${index}`} className="space-y-4 rounded-xl border bg-card p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-lg font-semibold">{t('classLevel', { name, level: levels.level })}</h2>
              {canTakeBackLevel(draft.build, index) && (
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => onChange(withLevelTakenBack(draft, resolved, index))}
                >
                  <Undo2 aria-hidden />
                  {t('takeBackLevel')}
                </Button>
              )}
            </div>
            {entry !== undefined && (
              <SubclassChoice
                entry={entry}
                subclasses={options.subclasses[entry.id] ?? []}
                level={levels.level}
                subclass={levels.subclass}
                onSubclass={(subclass) => onChange(withSubclass(draft, { index, subclass }))}
              />
            )}
          </li>
        );
      })}
    </ul>
  );
}

/**
 * Ist die Unterklasse fällig (2014 bei Kleriker, Zauberer, Hexenmeister schon auf Stufe 1), wird sie hier gewählt –
 * ein zweiter Klick hebt die Wahl auf. Sonst sagt der Abschnitt, ab wann sie kommt und welche es gibt.
 */
function SubclassChoice(props: {
  readonly entry: ClassDescription;
  readonly subclasses: readonly string[];
  readonly level: number;
  readonly subclass: string | null;
  readonly onSubclass: (subclass: string | null) => void;
}) {
  const t = useTranslations('characters.wizard');
  const headingId = useId();
  const { entry, subclasses } = props;
  const options = subclasses.length === 0 ? '' : t('subclassOptions', { options: subclasses.join(', ') });
  return (
    <section aria-labelledby={headingId} className="space-y-3">
      <h2 id={headingId} className="text-lg font-semibold">
        {t('subclass')}
      </h2>
      {entry.subclassLevel <= props.level && subclasses.length > 0 ? (
        <ChoiceGrid label={t('subclass')}>
          {subclasses.map((name) => (
            <ChoiceCard
              key={name}
              title={name}
              selected={props.subclass === name}
              onSelect={() => props.onSubclass(props.subclass === name ? null : name)}
            />
          ))}
        </ChoiceGrid>
      ) : (
        <p className="text-sm text-muted-foreground">
          {t('subclassAtLevel', { name: entry.name, level: entry.subclassLevel })} {options}
        </p>
      )}
    </section>
  );
}

/** Was die gewählte Klasse mitbringt */
function ClassFacts({ entry }: { readonly entry: ClassDescription }) {
  const t = useTranslations();
  const facts = [
    [t('characterClasses.hitDie'), t('characterClasses.hitDieValue', { die: entry.hitDie })],
    [t('characterClasses.savingThrows'), abilitiesText(entry.savingThrows, t)],
    [t('characterClasses.skills'), skillChoiceText(entry.skillChoice, t)],
    [t('characterClasses.armor'), entry.armorTraining ?? t('characterOptions.none')],
    [t('characterClasses.weapons'), entry.weaponProficiencies],
  ] as const;
  return (
    <section aria-label={entry.name} className="rounded-xl border bg-card p-5">
      <dl className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
        {facts.map(([label, value]) => (
          <div key={label}>
            <dt className="text-xs tracking-wider text-muted-foreground uppercase">{label}</dt>
            <dd className="text-heading">{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
