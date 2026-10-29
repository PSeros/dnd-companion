import { describe, expect, it } from 'vitest';
import { coreTraitsOf } from './coreTraitsTable';

describe('coreTraitsOf', () => {
  it('fügt umbrochene Zeilen zusammen und zieht Silbentrennung zusammen', () => {
    const traits = coreTraitsOf([
      '| Hauptattribut | Geschicklichkeit und Weisheit |',
      '| --- | --- |',
      '| Fertigkeiten, in | Wähle zwei aus: Arkane |',
      '| denen du geübt bist | Kunde, Geschichte oder Religion |',
      '| Übung im Umgang | Einfache Waffen und Kriegswaf- |',
      '| mit Waffen | fen mit der Eigenschaft Leicht |',
    ]);

    expect(traits.get('skills')).toBe('Wähle zwei aus: Arkane Kunde, Geschichte oder Religion');
    expect(traits.get('weapons')).toBe('Einfache Waffen und Kriegswaffen mit der Eigenschaft Leicht');
  });

  it('erkennt Zeilen am Namensanfang, wenn der Umbruch fehlt', () => {
    const traits = coreTraitsOf(['| Rettungswürfe, in | Stärke und Konstitution |']);

    expect(traits.get('savingThrows')).toBe('Stärke und Konstitution');
  });

  it('liest „Übung im Umgang“ ohne Umbruch zuerst als Waffen, dann als Werkzeug', () => {
    const traits = coreTraitsOf([
      '| Übung im Umgang | Einfache Waffen |',
      '| Übung im Umgang | Kräuterkundeausrüstung |',
      '| Rüstungsvertrautheit | Leichte Rüstung und Schilde |',
    ]);

    expect([traits.get('weapons'), traits.get('tools')]).toEqual(['Einfache Waffen', 'Kräuterkundeausrüstung']);
  });
});
