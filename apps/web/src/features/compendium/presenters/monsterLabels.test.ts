import { describe, expect, it } from 'vitest';
import { armorNoteText, damageText, isProficientSave, specialSpeeds, traitHeading } from './monsterLabels';

const t = (key: string, values?: Record<string, string | number>) =>
  values === undefined ? key : `${key}(${Object.values(values).join(',')})`;

describe('monsterLabels', () => {
  it('Given Bewegungsraten, When die besonderen gefragt sind, Then ohne Schrittbewegung in Regelwerk-Reihenfolge', () => {
    expect(specialSpeeds({ walk: 3, swim: 12, fly: 7.5 })).toEqual([
      { mode: 'fly', text: '7,5 m' },
      { mode: 'swim', text: '12 m' },
    ]);
  });

  it('Given einen RK-Zusatz in Klammern, When er auf der Karte steht, Then ohne Klammern', () => {
    expect(armorNoteText('(natürliche Rüstung)')).toBe('natürliche Rüstung');
  });

  it('Given einen Namen mit Zusatz in Klammern, When er zerlegt wird, Then Name und Zusatz getrennt', () => {
    expect(traitHeading('Versklaven (3-mal täglich)')).toEqual({ name: 'Versklaven', note: '3-mal täglich' });
  });

  it('Given einen Namen ohne Zusatz, When er zerlegt wird, Then bleibt er ganz', () => {
    expect(traitHeading('Mehrfachangriff')).toEqual({ name: 'Mehrfachangriff', note: null });
  });

  it('Given Schaden mit negativem Modifikator, When er formatiert wird, Then mit echtem Minus', () => {
    expect(damageText({ average: 1, dice: '1W4-1', type: 'piercing' }, t)).toBe('1 (1W4−1) items.damageTypes.piercing');
  });

  it('Given einen Rettungswurf über dem Modifikator, When nach Übung gefragt wird, Then ist er geübt', () => {
    const abilities = { strength: 21, dexterity: 9, constitution: 15, intelligence: 18, wisdom: 15, charisma: 18 };
    const savingThrows = { strength: 5, dexterity: -1, constitution: 6, intelligence: 8, wisdom: 6, charisma: 4 };

    expect([
      isProficientSave({ abilities, savingThrows }, 'constitution'),
      isProficientSave({ abilities, savingThrows }, 'strength'),
    ]).toEqual([true, false]);
  });
});
