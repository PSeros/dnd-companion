'use client';

import { ARMOR_TYPES } from '@dnd/domain';
import { useTranslations } from 'next-intl';
import { Input } from '@/components/ui/input';
import { CHECK, FIELD, SECTION, SECTION_TITLE } from './editorStyles';
import type { ArmorDraft } from './itemDraft';
import { ChipGroup } from './WeaponFields';

/** Beim Schild ist die Rüstungsklasse der Bonus (+2). */
export function ArmorFields(props: { readonly armor: ArmorDraft; readonly onChange: (armor: ArmorDraft) => void }) {
  const t = useTranslations('itemEditor');
  const { armor } = props;
  const set = (changes: Partial<ArmorDraft>) => props.onChange({ ...armor, ...changes });
  const shield = armor.type === 'shield';
  return (
    <section aria-labelledby="armor-title" className={SECTION}>
      <h2 id="armor-title" className={SECTION_TITLE}>
        {t('armor')}
      </h2>
      <ChipGroup
        label={t('armorType')}
        options={ARMOR_TYPES.map((value) => ({ value, label: t(`armorTypes.${value}`) }))}
        value={armor.type}
        onChange={(type) => set({ type, ...(type === 'shield' ? { armorClass: '2', strength: '' } : {}) })}
      />
      <div className="grid gap-3 sm:grid-cols-3">
        <label className={FIELD}>
          {shield ? t('shieldBonus') : t('armorClass')}
          <Input
            type="number"
            min={0}
            max={30}
            required
            value={armor.armorClass}
            onChange={(event) => set({ armorClass: event.target.value })}
            className="h-9"
          />
        </label>
        {!shield && (
          <label className={FIELD}>
            {t('strength')}
            <Input
              type="number"
              min={1}
              max={30}
              value={armor.strength}
              onChange={(event) => set({ strength: event.target.value })}
              className="h-9"
            />
          </label>
        )}
        <label className={`${CHECK} sm:pt-5`}>
          <input
            type="checkbox"
            checked={armor.stealthDisadvantage}
            onChange={(event) => set({ stealthDisadvantage: event.target.checked })}
            className="size-4 accent-primary"
          />
          {t('stealthDisadvantage')}
        </label>
      </div>
    </section>
  );
}
