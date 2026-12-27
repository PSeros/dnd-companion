import type { DamageType, EffectChange, ItemMechanics, ItemPower, ItemVariant } from '@dnd/domain';
import {
  advantage,
  concentration,
  rolledHeal,
  immunity,
  lasting,
  marker,
  ONE_MINUTE,
  resistance,
  SELF,
  speed,
  withCondition,
} from '../../spells/spellMechanics';
import {
  always,
  chargeCost,
  chosenChargeCost,
  FREE,
  item,
  type ItemTable,
  power,
  PROTECTION,
  RESISTANCE_TYPES,
  spellAtWill,
  spellFor,
  variant,
  withCasting,
  withUses,
} from '../itemMechanics';

/** Je Sorte eine Resistenz, beim Hinzufügen gewählt (der Edelstein zeigt die Schadensart) */
function resistanceRing(): ItemMechanics {
  return item({
    variants: RESISTANCE_TYPES.map(([name, damageType]: readonly [string, DamageType]) =>
      variant(name, { passive: always(resistance(damageType)) }),
    ),
  });
}

/** Beleuchtungszauber ohne Ladungen, dazu Ladungs-Eigenschaften (Ring der Sternschnuppen) */
function shootingStarsRing(lightSpell: string): ItemMechanics {
  return item({
    powers: [
      spellAtWill('Tanzende Lichter'),
      spellAtWill(lightSpell),
      spellFor('Feenfeuer', { charges: 1 }),
      power('Kugelblitz', chargeCost(2)),
      power('Sternschnuppen', chosenChargeCost(1, 3)),
    ],
  });
}

interface ElementPlane {
  readonly name: string;
  readonly passive: readonly EffectChange[];
  readonly spells: readonly ItemPower[];
}

function elementalSpell(name: string, charges: number, saveDc: number): ItemPower {
  return withCasting(spellFor(name, { charges }), { saveDc });
}

function planeVariant(plane: ElementPlane, name: string): ItemVariant {
  return variant(name, { passive: always(...plane.passive), powers: plane.spells });
}

/** Elementare der Ebene beherrschen: zwei Ladungen, auf allen Ebenen gleich */
function dominateElemental(saveDc: number): ItemPower {
  return elementalSpell('Monster beherrschen', 2, saveDc);
}

// 2014 kommen Eigenschaften erst dazu, wenn der Träger hilft, einen Elementar der Ebene zu töten: eine eigene Sorte.
const PLANES_2014_BASE: readonly ElementPlane[] = [
  { name: 'Erde', passive: [], spells: [] },
  { name: 'Feuer', passive: [resistance('fire')], spells: [] },
  { name: 'Luft', passive: [], spells: [] },
  { name: 'Wasser', passive: [], spells: [] },
];

const PLANES_2014_UNLOCKED: readonly ElementPlane[] = [
  {
    name: 'Erde',
    passive: [resistance('acid')],
    spells: [
      elementalSpell('Stein formen', 2, 17),
      elementalSpell('Steinhaut', 3, 17),
      elementalSpell('Steinwand', 3, 17),
    ],
  },
  {
    name: 'Feuer',
    passive: [immunity('fire')],
    spells: [
      elementalSpell('Brennende Hände', 1, 17),
      elementalSpell('Feuerball', 2, 17),
      elementalSpell('Feuerwand', 3, 17),
    ],
  },
  {
    name: 'Luft',
    passive: [resistance('lightning'), speed('fly', 'walking')],
    spells: [
      elementalSpell('Kettenblitz', 3, 17),
      elementalSpell('Windstoß', 2, 17),
      elementalSpell('Windwall', 1, 17),
    ],
  },
  {
    name: 'Wasser',
    passive: [speed('swim', 'walking')],
    spells: [
      elementalSpell('Eissturm', 2, 17),
      elementalSpell('Eiswand', 3, 17),
      elementalSpell('Wasser erschaffen oder zerstören', 1, 17),
      elementalSpell('Wasser kontrollieren', 3, 17),
    ],
  },
];

const PLANES_2024: readonly ElementPlane[] = [
  {
    name: 'Erde',
    passive: [resistance('acid')],
    spells: [
      elementalSpell('Erdbeben', 5, 18),
      elementalSpell('Stein formen', 2, 18),
      elementalSpell('Steinhaut', 3, 18),
      elementalSpell('Steinwand', 3, 18),
    ],
  },
  {
    name: 'Feuer',
    passive: [immunity('fire')],
    spells: [
      elementalSpell('Brennende Hände', 1, 18),
      elementalSpell('Feuerball', 2, 18),
      elementalSpell('Feuersturm', 4, 18),
      elementalSpell('Feuerwand', 3, 18),
    ],
  },
  {
    name: 'Luft',
    passive: [resistance('lightning'), speed('fly', 'walking')],
    spells: [
      spellAtWill('Federfall'),
      elementalSpell('Kettenblitz', 3, 18),
      elementalSpell('Windstoß', 2, 18),
      elementalSpell('Windwall', 1, 18),
    ],
  },
  {
    name: 'Wasser',
    passive: [speed('swim', 18)],
    spells: [
      elementalSpell('Eissturm', 2, 18),
      elementalSpell('Eiswand', 3, 18),
      elementalSpell('Tsunami', 5, 18),
      elementalSpell('Wasser erschaffen oder zerstören', 1, 18),
      elementalSpell('Wasserwandeln', 2, 18),
    ],
  },
];

function elementalDominionRing2014(): ItemMechanics {
  return item({
    powers: [dominateElemental(17)],
    variants: [
      ...PLANES_2014_BASE.map((plane) => planeVariant(plane, plane.name)),
      ...PLANES_2014_UNLOCKED.map((plane) => planeVariant(plane, `${plane.name}, freigeschaltet`)),
    ],
  });
}

function elementalDominionRing2024(): ItemMechanics {
  return item({ variants: PLANES_2024.map((plane) => planeVariant(plane, plane.name)) });
}

/** Ein Wesen herbeirufen: einmal je Morgengrauen, die Konzentration hält es */
const SUMMON_DJINNI: ItemPower = withUses(
  power(
    'Beschwören',
    FREE,
    { kind: 'summon', creatures: ['Dschinni'], count: 1, exclusive: true },
    marker(SELF, concentration(null)),
  ),
);

const SEE_THROUGH_MARKER = marker(SELF, lasting(ONE_MINUTE));
const SEE_THROUGH: ItemPower = power('Durchsicht', FREE, SEE_THROUGH_MARKER);

/** Heilung im Zeittakt kennt die App nicht; der Knopf trägt die eingetippte Heilung ein. */
const REGENERATION: ItemMechanics = item({ powers: [power('Heilung', FREE, rolledHeal(SELF, { dice: '1W6' }))] });

const INVISIBILITY: ItemMechanics = item({
  powers: [power('Unsichtbar werden', FREE, withCondition(marker(SELF, lasting(null)), 'invisible'))],
});

const SPELL_TURNING: ItemMechanics = item({
  passive: always(advantage({ test: 'savingThrow', against: 'spells' })),
});

const ANIMAL_INFLUENCE: ItemMechanics = item({
  powers: [
    withCasting(spellFor('Furcht', { charges: 1 }), { saveDc: 13 }),
    spellFor('Mit Tieren sprechen', { charges: 1 }),
    withCasting(spellFor('Tierfreundschaft', { charges: 1 }), { saveDc: 13 }),
  ],
});

const EVASION: ItemMechanics = item({ powers: [power('Rettungswurf bestehen', chargeCost(1))] });

const THREE_WISHES: ItemMechanics = item({ powers: [spellFor('Wunsch', { charges: 1 })] });

const SWIMMING: ItemMechanics = item({ passive: always(speed('swim', 12)) });

const WARMTH_2014: ItemMechanics = item({ passive: always(resistance('cold')) });

export const RINGS: ItemTable = {
  shared: {
    'ring-der-dschinni-beschwoerung': { mechanics: item({ powers: [SUMMON_DJINNI] }) },
    'ring-der-drei-wuensche': { mechanics: THREE_WISHES },
    'ring-der-regeneration': { mechanics: REGENERATION },
    'ring-der-telekinese': { mechanics: item({ powers: [spellAtWill('Telekinese')] }) },
    'ring-der-unsichtbarkeit': { mechanics: INVISIBILITY },
    'ring-des-ausweichens': { mechanics: EVASION },
    'ring-des-schutzes': { mechanics: PROTECTION },
    'ring-des-schwimmens': { mechanics: SWIMMING },
    'ring-des-tierumgangs': { mechanics: ANIMAL_INFLUENCE },
    'ring-des-widders': {
      mechanics: item({
        powers: [power('Widderkopf', chosenChargeCost(1, 3)), power('Gegenstand zerstören', chosenChargeCost(1, 3))],
      }),
    },
    'ring-des-zauberwendens': { mechanics: SPELL_TURNING },
  },
  srd51: {
    'ring-der-elementar-herrschaft': { mechanics: elementalDominionRing2014() },
    'ring-der-sternschnuppen': { mechanics: shootingStarsRing('Licht') },
    'ring-der-waerme': { mechanics: WARMTH_2014 },
    'ring-des-roentgenblicks': { mechanics: item({ powers: [power('Röntgenblick', FREE, SEE_THROUGH_MARKER)] }) },
    'ring-des-springens': { mechanics: item({ powers: [spellAtWill('Springen')] }) },
    'ring-des-widerstands': { mechanics: resistanceRing() },
  },
  srd521: {
    'ring-der-durchsicht': { mechanics: item({ powers: [SEE_THROUGH] }) },
    'ring-der-elementar-herrschaft': { mechanics: elementalDominionRing2024() },
    'ring-der-resistenz': { mechanics: resistanceRing() },
    'ring-der-sternschnuppen': { mechanics: shootingStarsRing('Leicht') },
    'ring-des-springens': { mechanics: item({ powers: [spellAtWill('Sprung')] }) },
    'ring-des-wasserwandelns': { mechanics: item({ powers: [spellAtWill('Wasserwandeln')] }) },
  },
};
