'use client';

import { type ItemCharges, type ItemRecharge, RECHARGE_TRIGGERS, type RechargeTrigger } from '@dnd/domain';
import { useTranslations } from 'next-intl';
import { Input } from '@/components/ui/input';
import { Choice, NumberField } from '../../homebrew/mechanics/fields';
import { CHECK, FIELD } from './editorStyles';

/** Würfel wie im Regelwerk: „1W6+4“ */
export const ROLLED_PATTERN = '\\d{1,2}W\\d{1,3}([+\\-]\\d{1,3})?';

type StartKind = 'full' | 'empty' | 'rolled';
type RechargeKind = 'never' | RechargeTrigger;
type AmountKind = 'all' | 'number' | 'rolled';
/** Welcher Anteil des Schadens als Ladungen gesammelt wird; 0 = nichts */
const GAIN_DIVISORS = [0, 1, 2, 3, 4] as const;

/** Höchstzahl, Startbestand, Aufladen und Sammeln bei Schaden (Seelenamulett) */
export function ChargesFields(props: {
  readonly charges: ItemCharges;
  readonly onChange: (charges: ItemCharges) => void;
}) {
  const t = useTranslations('itemEditor.mechanics');
  const { charges, onChange } = props;
  const set = (changes: Partial<ItemCharges>) => onChange({ ...charges, ...changes });
  return (
    <>
      <div className="flex flex-wrap items-end gap-3">
        <NumberField
          label={t('maximum')}
          value={charges.maximum}
          range={[1, 100]}
          onChange={(maximum) => set({ maximum })}
        />
        <StartFields charges={charges} onChange={set} />
      </div>
      <RechargeFields recharge={charges.recharge} onChange={(recharge) => set({ recharge })} />
      <GainFields charges={charges} onChange={onChange} />
    </>
  );
}

function StartFields(props: {
  readonly charges: ItemCharges;
  readonly onChange: (changes: Pick<ItemCharges, 'start'>) => void;
}) {
  const t = useTranslations('itemEditor.mechanics');
  const { start } = props.charges;
  const kind: StartKind = typeof start === 'object' ? 'rolled' : start;
  return (
    <>
      <Choice
        label={t('start')}
        value={kind}
        options={(['full', 'empty', 'rolled'] as const).map((value) => [value, t(`starts.${value}`)])}
        onChange={(next) =>
          props.onChange({ start: next === 'rolled' ? { dice: `1W${props.charges.maximum}` } : next })
        }
      />
      {typeof start === 'object' && (
        <DiceField label={t('dice')} value={start.dice} onChange={(dice) => props.onChange({ start: { dice } })} />
      )}
    </>
  );
}

function RechargeFields(props: {
  readonly recharge: ItemRecharge | null;
  readonly onChange: (recharge: ItemRecharge | null) => void;
}) {
  const t = useTranslations();
  const { recharge, onChange } = props;
  return (
    <div className="flex flex-wrap items-end gap-3">
      <Choice<RechargeKind>
        label={t('itemEditor.mechanics.recharge')}
        value={recharge?.on ?? 'never'}
        options={[
          ['never', t('itemEditor.mechanics.rechargeNever')],
          ...RECHARGE_TRIGGERS.map((on): [RechargeKind, string] => [on, t(`homebrew.mechanics.recharge.${on}`)]),
        ]}
        onChange={(on) => onChange(on === 'never' ? null : { on, amount: recharge?.amount ?? 'all' })}
      />
      {recharge !== null && <RechargeAmountFields recharge={recharge} onChange={onChange} />}
    </div>
  );
}

function RechargeAmountFields(props: {
  readonly recharge: ItemRecharge;
  readonly onChange: (recharge: ItemRecharge) => void;
}) {
  const t = useTranslations('itemEditor.mechanics');
  const { recharge, onChange } = props;
  const { amount } = recharge;
  const kind: AmountKind = amount === 'all' ? 'all' : typeof amount === 'number' ? 'number' : 'rolled';
  const amounts: Readonly<Record<AmountKind, ItemRecharge['amount']>> = {
    all: 'all',
    number: 1,
    rolled: { dice: '1W6' },
  };
  return (
    <>
      <Choice
        label={t('rechargeAmount')}
        value={kind}
        options={(['all', 'number', 'rolled'] as const).map((value) => [value, t(`amounts.${value}`)])}
        onChange={(next) => onChange({ ...recharge, amount: amounts[next] })}
      />
      {typeof amount === 'number' && (
        <NumberField
          label={t('count')}
          value={amount}
          range={[1, 100]}
          onChange={(next) => onChange({ ...recharge, amount: next })}
        />
      )}
      {typeof amount === 'object' && (
        <DiceField
          label={t('dice')}
          value={amount.dice}
          onChange={(dice) => onChange({ ...recharge, amount: { dice } })}
        />
      )}
    </>
  );
}

/** Nach erlittenem Schaden ein Angebot, einen Teil davon zu sammeln; oder Aufladen um einen eingetippten Betrag */
function GainFields(props: { readonly charges: ItemCharges; readonly onChange: (charges: ItemCharges) => void }) {
  const t = useTranslations();
  const { charges, onChange } = props;
  const rest = withoutGains(charges);
  const divisor = charges.gainOnDamage?.divisor ?? 0;
  return (
    <div className="flex flex-wrap items-end gap-3">
      <Choice
        label={t('itemEditor.mechanics.gainOnDamage')}
        value={String(divisor)}
        options={GAIN_DIVISORS.map((value) => [String(value), gainLabel(value, t)])}
        onChange={(value) =>
          onChange({
            ...rest,
            ...(value === '0' ? {} : { gainOnDamage: { divisor: Number(value) } }),
            ...(charges.gainEntered === true ? { gainEntered: true } : {}),
          })
        }
      />
      <label className={`${CHECK} pb-2`}>
        <input
          type="checkbox"
          checked={charges.gainEntered === true}
          onChange={(event) =>
            onChange({
              ...rest,
              ...(charges.gainOnDamage === undefined ? {} : { gainOnDamage: charges.gainOnDamage }),
              ...(event.target.checked ? { gainEntered: true } : {}),
            })
          }
          className="size-4 accent-primary"
        />
        {t('itemEditor.mechanics.gainEntered')}
      </label>
    </div>
  );
}

function withoutGains({ gainOnDamage: _gain, gainEntered: _entered, ...charges }: ItemCharges): ItemCharges {
  return charges;
}

function gainLabel(divisor: (typeof GAIN_DIVISORS)[number], t: ReturnType<typeof useTranslations>): string {
  if (divisor === 0) {
    return t('itemEditor.mechanics.gain.none');
  }
  return divisor === 1 ? t('itemEditor.mechanics.gain.full') : t('characters.inventory.share', { divisor });
}

/** Großes W wie im Regelwerk; die Domain prüft die Schreibweise beim Speichern. */
export function DiceField(props: {
  readonly label: string;
  readonly value: string;
  readonly onChange: (dice: string) => void;
}) {
  return (
    <label className={FIELD}>
      {props.label}
      <Input
        value={props.value}
        pattern={ROLLED_PATTERN}
        onChange={(event) => props.onChange(event.target.value.toUpperCase().replace(/\s/g, ''))}
        className="h-9 w-24"
      />
    </label>
  );
}
