import type { ContainerStats, EffectChange } from '@dnd/domain';

/**
 * Regelwirkung magischer Gegenstände, die sich nicht zuverlässig aus dem Text lesen lässt – nach Kennung, für beide
 * Fassungen gleich. Was an Bedingungen hängt (Armschienen der Verteidigung nur ohne Rüstung), fehlt bewusst.
 */
const PROTECTION: readonly EffectChange[] = [
  { kind: 'stat', stat: 'armorClass', operation: 'add', value: 1 },
  { kind: 'd20Bonus', scope: { test: 'savingThrow' }, amount: 1 },
];

export const CURATED_ITEM_CHANGES: Readonly<Record<string, readonly EffectChange[]>> = {
  'ring-des-schutzes': PROTECTION,
  'umhang-des-schutzes': PROTECTION,
  'amulett-der-gesundheit': [{ kind: 'stat', stat: 'constitution', operation: 'atLeast', value: 19 }],
  'stirnband-der-intelligenz': [{ kind: 'stat', stat: 'intelligence', operation: 'atLeast', value: 19 }],
  'panzerhandschuhe-der-ogerkraft': [{ kind: 'stat', stat: 'strength', operation: 'atLeast', value: 19 }],
};

/** Magische Behälter: Gewicht laut Text und ob ihr Inhalt zählt */
export const CURATED_MAGIC_CONTAINERS: Readonly<
  Record<string, { readonly weight: number | null; readonly container: ContainerStats }>
> = {
  'nimmervoller-beutel': { weight: 7.5, container: { capacity: 250, weightless: true } },
  'praktischer-rucksack': { weight: 2.5, container: { capacity: 60, weightless: true } },
  'tragbares-loch': { weight: null, container: { capacity: null, weightless: true } },
};
