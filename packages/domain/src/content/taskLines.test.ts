import { describe, expect, it } from 'vitest';
import { taskLabel, withTaskChecked } from './taskLines';

describe('withTaskChecked', () => {
  it('hakt genau die genannte Zeile ab und lässt den Rest unberührt', () => {
    const markdown = 'Einkauf\n\n- [ ] Seil\n- [ ] Öl';

    const result = withTaskChecked(markdown, { line: 4, text: '- [ ] Öl', checked: true });

    expect(result).toBe('Einkauf\n\n- [ ] Seil\n- [x] Öl');
  });

  it('nimmt ein Häkchen wieder weg, auch ein großes X', () => {
    const result = withTaskChecked('- [X] Seil', { line: 1, text: '- [X] Seil', checked: false });

    expect(result).toBe('- [ ] Seil');
  });

  it.each([
    ['eingerückt', '  * [ ] Seil', '  * [x] Seil'],
    ['nummeriert', '1. [ ] Seil', '1. [x] Seil'],
    ['im Zitat', '> - [ ] Seil', '> - [x] Seil'],
  ])('kennt Aufgaben %s', (_name, line, expected) => {
    expect(withTaskChecked(line, { line: 1, text: line, checked: true })).toBe(expected);
  });

  it('stört sich nicht daran, wenn jemand die Aufgabe gerade auch abgehakt hat', () => {
    const result = withTaskChecked('- [x] Seil', { line: 1, text: '- [ ] Seil', checked: true });

    expect(result).toBe('- [x] Seil');
  });

  it('meldet, wenn an der Stelle inzwischen eine andere Aufgabe steht', () => {
    const result = withTaskChecked('- [ ] Öl', { line: 1, text: '- [ ] Seil', checked: true });

    expect(result).toBeNull();
  });

  it.each([
    ['die Zeile gibt es nicht', '- [ ] Seil', 2],
    ['die Zeile ist keine Aufgabe', 'Seil', 1],
  ])('ändert nichts, wenn %s', (_name, markdown, line) => {
    expect(withTaskChecked(markdown, { line, text: markdown, checked: true })).toBeNull();
  });
});

describe('taskLabel', () => {
  it('liest den Text ohne Häkchen, Formatierung und Linkklammern', () => {
    expect(taskLabel('- [x] **Seil** für [[Lyra|die Elfe]]')).toBe('Seil für die Elfe');
  });
});
