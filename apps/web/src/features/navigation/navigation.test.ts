import { describe, expect, it } from 'vitest';
import { campaignNavigation } from './navigation';

const entryAt = (input: { gameMaster: boolean; ownCharacterIds: readonly string[]; combatLive?: boolean }) =>
  campaignNavigation({ campaignId: 'c1', combatLive: false, ...input }).find(
    (entry) => entry.key === 'combat' || entry.key === 'character',
  );

describe('campaignNavigation', () => {
  it('zeigt der Spielleitung den Kampf', () => {
    expect(entryAt({ gameMaster: true, ownCharacterIds: [] })?.href).toBe('/campaigns/c1/combat');
  });

  it('markiert den laufenden Kampf als live', () => {
    expect(entryAt({ gameMaster: true, ownCharacterIds: [], combatLive: true })?.live).toBe(true);
  });

  it('führt Mitspieler direkt zu ihrem Charakter', () => {
    expect(entryAt({ gameMaster: false, ownCharacterIds: ['h1'] })).toMatchObject({
      key: 'character',
      href: '/characters/h1',
    });
  });

  it('führt bei mehreren Charakteren zur Heldenseite', () => {
    expect(entryAt({ gameMaster: false, ownCharacterIds: ['h1', 'h2'] })?.href).toBe('/campaigns/c1/heroes');
  });

  it('führt ohne Charakter zur Heldenseite', () => {
    expect(entryAt({ gameMaster: false, ownCharacterIds: [] })?.href).toBe('/campaigns/c1/heroes');
  });

  it('zeigt Mitspielern keinen Reiter „Kampf“', () => {
    const keys = campaignNavigation({
      campaignId: 'c1',
      gameMaster: false,
      ownCharacterIds: [],
      combatLive: false,
    }).map((entry) => entry.key);

    expect(keys).not.toContain('combat');
  });

  it('zeigt die Regeln der Spielleitung', () => {
    const keys = campaignNavigation({
      campaignId: 'c1',
      gameMaster: true,
      ownCharacterIds: [],
      combatLive: false,
    }).map((entry) => entry.key);

    expect(keys).toContain('rules');
  });

  it('zeigt Mitspielern keine Regeln', () => {
    const keys = campaignNavigation({
      campaignId: 'c1',
      gameMaster: false,
      ownCharacterIds: [],
      combatLive: false,
    }).map((entry) => entry.key);

    expect(keys).not.toContain('rules');
  });

  it('überlässt Zauber und Fähigkeiten dem Kompendium', () => {
    const keys = campaignNavigation({
      campaignId: 'c1',
      gameMaster: true,
      ownCharacterIds: [],
      combatLive: false,
    }).map((entry) => entry.key);

    expect(keys).not.toContain('spells');
    expect(keys).not.toContain('abilities');
  });
});
