export const EDITIONS = ['2014', '2024'] as const;
export type Edition = (typeof EDITIONS)[number];

export function isEdition(value: string): value is Edition {
  return (EDITIONS as readonly string[]).includes(value);
}
