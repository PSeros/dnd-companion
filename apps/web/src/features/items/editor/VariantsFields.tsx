'use client';

import type { ItemPower, ItemVariant } from '@dnd/domain';
import { Plus, X } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Block } from '../../homebrew/mechanics/fields';
import { removedAt, replacedAt } from '../../homebrew/mechanics/mechanicsDraft';
import { CHANGE_KINDS } from './changeInput';
import { ChangesEditor } from './ChangesEditor';
import { FIELD } from './editorStyles';
import { newPower } from './itemMechanicsDraft';
import { type ItemMechanicsOptions, PowerFields } from './PowerFields';

/** Zur Wahl gibt es mindestens zwei Sorten; ihre Werte und Eigenschaften kommen zu den festen dazu. */
export function VariantsFields(props: {
  readonly variants: readonly ItemVariant[];
  /** Die festen Eigenschaften: Namen gelten im ganzen Gegenstand. */
  readonly powers: readonly ItemPower[];
  readonly hasCharges: boolean;
  readonly options: ItemMechanicsOptions;
  readonly onChange: (variants: readonly ItemVariant[]) => void;
}) {
  const t = useTranslations('itemEditor.mechanics');
  const { variants, onChange } = props;
  return (
    <div className="space-y-3">
      {variants.map((variant, index) => (
        <VariantFields
          key={index}
          variant={variant}
          removable={variants.length > 2}
          powers={props.powers}
          hasCharges={props.hasCharges}
          options={props.options}
          onChange={(next) => onChange(replacedAt(variants, index, next))}
          onRemove={() => onChange(removedAt(variants, index))}
        />
      ))}
      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={() => onChange([...variants, newVariant(variants.length + 1, t)])}
      >
        <Plus aria-hidden />
        {t('addVariant')}
      </Button>
    </div>
  );
}

export function newVariant(number: number, t: (key: string, values: Record<string, number>) => string): ItemVariant {
  return { name: t('variantDefault', { number }), passive: [], powers: [] };
}

function VariantFields(props: {
  readonly variant: ItemVariant;
  readonly removable: boolean;
  readonly powers: readonly ItemPower[];
  readonly hasCharges: boolean;
  readonly options: ItemMechanicsOptions;
  readonly onChange: (variant: ItemVariant) => void;
  readonly onRemove: () => void;
}) {
  const t = useTranslations('itemEditor.mechanics');
  const { variant, onChange } = props;
  const setPowers = (powers: readonly ItemPower[]) => onChange({ ...variant, powers });
  return (
    <div className="space-y-3 rounded-lg border p-3">
      <div className="flex items-end gap-2">
        <label className={`${FIELD} flex-1`}>
          {t('variantName')}
          <Input
            value={variant.name}
            maxLength={80}
            required
            onChange={(event) => onChange({ ...variant, name: event.target.value })}
            className="h-9"
          />
        </label>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          disabled={!props.removable}
          aria-label={t('removeVariant', { name: variant.name })}
          onClick={props.onRemove}
        >
          <X aria-hidden />
        </Button>
      </div>
      <ChangesEditor
        legend={t('variantChanges')}
        kinds={CHANGE_KINDS}
        changes={variant.passive.map(({ change }) => change)}
        onChange={(changes) => onChange({ ...variant, passive: changes.map((change) => ({ change })) })}
      />
      {variant.powers.map((power, index) => (
        <Block
          key={index}
          title={t('blocks.power', { name: power.name })}
          onRemove={() => setPowers(removedAt(variant.powers, index))}
        >
          <PowerFields
            power={power}
            hasCharges={props.hasCharges}
            options={props.options}
            onChange={(next) => setPowers(replacedAt(variant.powers, index, next))}
          />
        </Block>
      ))}
      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={() =>
          setPowers([
            ...variant.powers,
            newPower([...props.powers, ...variant.powers], (number) => t('powerDefault', { number })),
          ])
        }
      >
        <Plus aria-hidden />
        {t('add.power')}
      </Button>
    </div>
  );
}
