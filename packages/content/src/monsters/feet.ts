/** 5 Fuß sind im Regelwerk 1,5 m, also 0,3 m je Fuß. */
const METERS_PER_FOOT = 0.3;

export function metersFromFeet(feet: number): number {
  return Math.round(feet * METERS_PER_FOOT * 10) / 10;
}

export function feetFromMeters(meters: number): number {
  return Math.round(meters / METERS_PER_FOOT);
}

/** 1.5 → „1,5“ */
export function germanMeters(meters: number): string {
  return String(meters).replace('.', ',');
}
