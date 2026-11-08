import { hitPointStatus, type HitPointStatus, type HitPointVisibility, type UserId } from '@dnd/domain';

/** Wie es einem Helden geht, gefiltert auf das, was der Betrachter wissen darf; alles andere verlässt den Server nicht */
export type HeroHealth =
  | { readonly kind: 'exact'; readonly current: number; readonly maximum: number }
  | { readonly kind: 'status'; readonly status: HitPointStatus }
  | { readonly kind: 'hidden' };

export interface HealthViewer {
  readonly id: UserId;
  readonly seesSheets: boolean;
  readonly rule: HitPointVisibility;
}

/** Eigene Helden und die Spielleitung sehen immer alles; für alle anderen gilt die Abenteuer-Regel. */
export function visibilityFor(ownerId: UserId, viewer: HealthViewer): HitPointVisibility {
  return ownerId === viewer.id || viewer.seesSheets ? 'exact' : viewer.rule;
}

export function healthOf(
  current: number,
  scale: { readonly maximum: number; readonly visibility: HitPointVisibility },
): HeroHealth {
  const { maximum, visibility } = scale;
  switch (visibility) {
    case 'exact':
      return { kind: 'exact', current, maximum };
    case 'status':
      return { kind: 'status', status: hitPointStatus(current, maximum) };
    case 'none':
      return { kind: 'hidden' };
  }
}
