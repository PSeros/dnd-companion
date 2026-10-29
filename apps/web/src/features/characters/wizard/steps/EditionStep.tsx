import { EDITIONS } from '@dnd/domain';
import { useTranslations } from 'next-intl';
import { ChoiceCard, ChoiceGrid } from '../ChoiceCard';
import { withEdition } from '../wizardDraft';
import type { StepProps } from './stepProps';

export function EditionStep({ draft, onChange }: StepProps) {
  const t = useTranslations();
  return (
    <ChoiceGrid label={t('characters.wizard.steps.edition')}>
      {EDITIONS.map((edition) => (
        <ChoiceCard
          key={edition}
          title={t(`editions.${edition}`)}
          selected={draft.edition === edition}
          onSelect={() => onChange(withEdition(draft, edition))}
        >
          {t(`characters.wizard.editionHint.${edition}`)}
        </ChoiceCard>
      ))}
    </ChoiceGrid>
  );
}
