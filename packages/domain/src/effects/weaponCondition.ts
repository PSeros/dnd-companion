/** Für welche Waffenangriffe eine Wirkung gilt (Bogenschießen, Duellieren) */
export const WEAPON_CONDITIONS = [
  'rangedWeapon',
  'meleeWeapon',
  'oneHandedMeleeWeapon',
  'heavyWeapon',
  'thrownWeapon',
  'strengthMeleeWeapon',
] as const;
export type WeaponCondition = (typeof WEAPON_CONDITIONS)[number];
