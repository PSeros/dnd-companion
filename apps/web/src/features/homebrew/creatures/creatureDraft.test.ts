import { SRD51_MONSTERS, SRD521_MONSTERS } from '@dnd/content';
import { type Monster, type MonsterData, validHomebrewCreature } from '@dnd/domain';
import { createTranslator } from 'next-intl';
import { describe, expect, it } from 'vitest';
import messages from '../../../../messages/de.json';
import { type CreatureDraft, creatureDraftOf, EMPTY_ATTACK, EMPTY_CREATURE_DRAFT, monsterOf } from './creatureDraft';
import { homebrewCreatureSchema } from './creatureSchema';

const translator = createTranslator({ locale: 'de', messages });
const t = (key: string, values?: Record<string, string | number>) => translator(key as never, values as never);

const ALL = [...SRD51_MONSTERS, ...SRD521_MONSTERS];

/** Große Monstrosität, HG 3, STÄ 18, KON 16, 8 Trefferwürfel */
const MARSH_STRIDER: CreatureDraft = {
  ...EMPTY_CREATURE_DRAFT,
  name: 'Moorschreiter',
  size: 'large',
  type: 'monstrosity',
  challengeRating: 3,
  hitDiceCount: '8',
  abilities: { strength: '18', dexterity: '12', constitution: '16', intelligence: '3', wisdom: '14', charisma: '7' },
};

function aBite(changes: Partial<typeof EMPTY_ATTACK>): CreatureDraft {
  const attack = { ...EMPTY_ATTACK, damage: [{ dice: '2W8', type: 'piercing' } as const], ...changes };
  const trait = { name: 'Biss', description: 'Das Ziel ist gepackt (SG 14).', attack };
  return { ...MARSH_STRIDER, sections: { ...MARSH_STRIDER.sections, actions: [trait] } };
}

function srdMonster(id: string): Monster {
  const monster = ALL.find((candidate) => candidate.id === id);
  if (monster === undefined) {
    throw new Error(id);
  }
  return monster;
}

describe('Berechnete Werte', () => {
  it('Given Größe, Attribute und HG, Then folgen TP, Übungsbonus, EP und Artzeile', () => {
    const { hitDice, hitPoints, proficiencyBonus, experience, typeText } = monsterOf(MARSH_STRIDER, t);

    expect({ hitDice, hitPoints, proficiencyBonus, experience, typeText }).toEqual({
      hitDice: '8W10+24',
      hitPoints: 68,
      proficiencyBonus: 2,
      experience: 700,
      typeText: 'Große Monstrosität',
    });
  });

  it('Given eingetragene TP und Initiative, Then gelten sie statt der berechneten', () => {
    const monster = monsterOf({ ...MARSH_STRIDER, hitPoints: '80', initiative: '+5' }, t);

    expect([monster.hitPoints, monster.initiative]).toEqual([80, 5]);
  });

  it('Given doppelt geübte Wahrnehmung, Then steigt auch die passive', () => {
    const monster = monsterOf({ ...MARSH_STRIDER, skills: { perception: 'expert' } }, t);

    expect([monster.skills, monster.passivePerception]).toEqual([[{ skill: 'perception', bonus: 6 }], 16]);
  });

  it('Given ein Angriff mit Stärke, Then rechnen Treffer und Schaden mit, und der Text nennt beide', () => {
    const [bite] = monsterOf(aBite({}), t).actions;

    expect(bite).toEqual({
      name: 'Biss',
      description:
        'Nahkampfangriff: +6 auf Treffer, Reichweite 1,5 m. Treffer: 13 (2W8+4) Stichschaden. Das Ziel ist gepackt (SG 14).',
      attack: {
        kind: 'melee',
        attackBonus: 6,
        reach: '1,5 m',
        damage: [{ average: 13, dice: '2W8+4', type: 'piercing' }],
      },
    });
  });

  it('Given ein Angriff mit festen Werten, Then bleibt er, wie er eingetragen ist', () => {
    const [bite] = monsterOf(aBite({ ability: null, attackBonus: '+9' }), t).actions;

    expect([bite?.attack?.attackBonus, bite?.attack?.damage[0]?.dice]).toEqual([9, '2W8']);
  });
});

describe('Bearbeiten und Vorlagen', () => {
  it('Given eine gespeicherte Kreatur, When sie wieder geöffnet und gespeichert wird, Then ändert sich nichts', () => {
    const saved = monsterOf(aBite({}), t);

    expect(monsterOf(creatureDraftOf(saved), t)).toEqual(saved);
  });

  it('Given der Eulenbär als Vorlage, When seine Stärke auf 22 steigt, Then treffen die Klauen besser', () => {
    const draft = creatureDraftOf(srdMonster('2014:eulenbaer'));

    const monster = monsterOf({ ...draft, abilities: { ...draft.abilities, strength: '22' } }, t);

    expect(monster.actions.find(({ name }) => name === 'Klauen')?.description).toBe(
      'Nahkampfangriff: +8 auf Treffer, Reichweite 1,5 m. Treffer: 15 (2W8+6) Hiebschaden.',
    );
  });

  it('Given alle SRD-Monster als Vorlage, When sie gespeichert werden, Then bleiben Kampfwerte und Angriffe gleich', () => {
    const core = ({ armorClass, hitPoints, initiative, abilities, speeds, challengeRating, actions }: MonsterData) => ({
      ...{ armorClass, hitPoints, initiative, abilities, speeds, challengeRating },
      // Bei sechs Angriffen passt der gedruckte Durchschnitt nicht zu den Würfeln; maßgeblich sind die Würfel.
      attacks: actions.map(({ attack }) => ({
        ...attack,
        damage: attack?.damage.map(({ average, dice, type }) => ({ amount: dice ?? average, type })),
      })),
    });

    const saved = ALL.map((monster) => core(monsterOf(creatureDraftOf(monster), t)));

    expect(saved).toEqual(ALL.map(core));
  });

  it('Given alle SRD-Monster als Vorlage, When sie gespeichert werden, Then lehnen Schema und Domain keins ab', () => {
    const rejected = ALL.flatMap((monster) => {
      const creature = { monster: monsterOf(creatureDraftOf(monster), t), visibility: 'secret', bindings: [] } as const;
      const parsed = homebrewCreatureSchema.safeParse(creature);
      if (!parsed.success) {
        return [`${monster.id}: ${parsed.error.issues.map(({ path }) => path.join('.')).join(', ')}`];
      }
      validHomebrewCreature(parsed.data);
      return [];
    });

    expect(rejected).toEqual([]);
  });
});
