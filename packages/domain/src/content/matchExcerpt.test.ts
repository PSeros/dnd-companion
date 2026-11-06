import { describe, expect, it } from 'vitest';
import { matchExcerpt } from './matchExcerpt';

describe('matchExcerpt', () => {
  it('zeigt den Anfang, wenn das Wort gleich am Anfang steht', () => {
    expect(matchExcerpt('Odalric öffnet die Kette.', 'odalric', 80)).toBe('Odalric öffnet die Kette.');
  });

  it('springt zum gefundenen Wort und beginnt dabei mit einem ganzen Wort', () => {
    const text = 'Am ersten Abend trafen wir im Hafenviertel einen alten Bekannten, der uns den Weg zur Brosche wies.';

    expect(matchExcerpt(text, 'brosche', 40)).toBe('… der uns den Weg zur Brosche wies.');
  });

  it('kürzt auf die gewünschte Länge', () => {
    expect(matchExcerpt('Seil und Öl und Fackeln', 'seil', 8)).toBe('Seil und …');
  });

  it('findet Wörter ohne Rücksicht auf Akzente und Großschreibung', () => {
    const text = 'Lange Einleitung, die mit dem gesuchten Wort überhaupt nichts zu tun hat, und dann FÖRSTER Maren.';

    expect(matchExcerpt(text, 'forster', 60)).toContain('FÖRSTER Maren');
  });

  it('zeigt ohne Fund den Anfang', () => {
    expect(matchExcerpt('Seil und Öl', 'brosche', 40)).toBe('Seil und Öl');
  });

  it('lässt Aufgaben-Häkchen und die Kennzeichnung von Geheimblöcken weg', () => {
    expect(matchExcerpt('- [x] Seil\n- [ ] Öl\n\n> [!sl]\n> Geheim', 'seil', 80)).toBe('Seil Öl Geheim');
  });
});
