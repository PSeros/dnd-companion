import type { MonsterData } from '@dnd/domain';
import { describe, expect, it } from 'vitest';
import type { ClashEntity } from './clashEntity';
import { clashFromMonster } from './clashFromMonster';
import { monsterFromClash } from './monsterFromClash';

const HOBGOBLIN_CAPTAIN: ClashEntity = {
  unitName: 'Hobgoblin Captain',
  unitType: 'Humanoid (Goblinoid)',
  unitSize: 'Medium',
  maxHP: 39,
  armorClass: 17,
  dexScore: 14,
  wisScore: 10,
  challengeRating: '3',
  alignment: 'Lawful Evil',
  skills: 'Athletics +4, Animal Handling +2',
  senses: 'Darkvision 60 ft.',
  speedWalk: 30,
  speedClimb: 15,
  hitDice: '6d8+12',
  standardActions: [
    {
      name: 'Greatsword',
      desc: 'Melee Weapon Attack: +4 to hit, reach 5 ft., one target. Hit: 9 (2d6 + 2) slashing damage.',
    },
  ],
  reactions: [{ name: 'Parry', desc: 'Adds 2 to its AC.' }],
};

function converted(entity: ClashEntity): MonsterData {
  const conversion = monsterFromClash(entity);
  if (!conversion.ok) {
    throw new Error(`Nicht übersetzbar: ${conversion.problem.kind}`);
  }
  return conversion.monster;
}

describe('clashFromMonster', () => {
  it('Given einen übersetzten Wertekasten, When exportiert und wieder eingelesen, Then ist er gleich', () => {
    const monster = converted(HOBGOBLIN_CAPTAIN);

    expect(converted(clashFromMonster(monster))).toEqual(monster);
  });

  it('Given Bewegung in Metern, When exportiert, Then in Fuß', () => {
    const entity = clashFromMonster(converted(HOBGOBLIN_CAPTAIN));

    expect([entity.speedWalk, entity.speedClimb, entity.speedFly]).toEqual([30, 15, 0]);
  });

  it('Given Fertigkeiten, When exportiert, Then mit englischen Namen', () => {
    expect(clashFromMonster(converted(HOBGOBLIN_CAPTAIN)).skills).toBe('Athletics +4, Animal Handling +2');
  });

  it('Given Typ mit Schlagwort, When exportiert, Then wie in CLASH!', () => {
    expect(clashFromMonster(converted(HOBGOBLIN_CAPTAIN)).unitType).toBe('Humanoid (Goblinoid)');
  });
});
