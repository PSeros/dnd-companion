import { describe, expect, it } from 'vitest';
import { fitWithin } from './shrinkForUpload';

describe('fitWithin', () => {
  it('Given ein Hochformat-Foto, When es eingepasst wird, Then misst die längere Kante das Maximum', () => {
    const size = fitWithin({ width: 3024, height: 4032 }, 1600);

    expect(size).toEqual({ width: 1200, height: 1600 });
  });

  it('Given ein Querformat-Foto, When es eingepasst wird, Then bleibt das Seitenverhältnis', () => {
    const size = fitWithin({ width: 4000, height: 3000 }, 1600);

    expect(size).toEqual({ width: 1600, height: 1200 });
  });

  it('Given ein kleines Bild, When es eingepasst wird, Then bleibt es so groß, wie es ist', () => {
    const size = fitWithin({ width: 300, height: 400 }, 1600);

    expect(size).toEqual({ width: 300, height: 400 });
  });
});
