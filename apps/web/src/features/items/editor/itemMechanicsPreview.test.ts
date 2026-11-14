import { NO_ITEM_MECHANICS } from '@dnd/domain';
import { describe, expect, it } from 'vitest';
import { itemMechanicsPreview } from './itemMechanicsPreview';

const t = (key: string, values: Record<string, string | number> = {}) =>
  Object.keys(values).length === 0 ? key : `${key}(${Object.values(values).join('|')})`;

const amulet = {
  charges: { maximum: 20, recharge: null, start: 'empty', gainOnDamage: { divisor: 2 } },
  mechanics: {
    ...NO_ITEM_MECHANICS,
    powers: [
      {
        name: 'Freisetzen',
        effect: {
          kind: 'actions',
          actions: [
            { kind: 'temporaryHitPoints', targets: { allies: 1, perSlotAbove: 0, self: true }, amount: 'spentCharges' },
          ],
        },
        cost: { kind: 'allCharges' },
        uses: { count: 1, recharge: 'longRest' },
      },
    ],
  },
} as const;

describe('itemMechanicsPreview', () => {
  it('Given das Seelenamulett, Then zeigt die Vorschau Ladungen und Freisetzen mit Kosten, Vorrat und Betrag', () => {
    const sections = itemMechanicsPreview(amulet, t);

    expect(sections).toEqual([
      {
        title: 'itemEditor.mechanics.blocks.charges',
        lines: [
          'characters.spells.chargeCost(20)',
          'itemEditor.mechanics.startText.empty',
          'characters.inventory.gainOnDamage(characters.inventory.share(2))',
        ],
      },
      {
        title: 'itemEditor.mechanics.blocks.power(Freisetzen)',
        lines: [
          'characters.inventory.cost.all',
          'itemEditor.mechanics.usesText(1|homebrew.mechanics.rechargeUntil.longRest)',
          'homebrew.mechanics.summary.self',
          'homebrew.mechanics.summary.temporaryHitPointsSpent',
        ],
      },
    ]);
  });
});
