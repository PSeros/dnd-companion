/**
 * Für welche Waffenangriffe eine Wirkung gilt (Bogenschießen, Duellieren). `thisWeapon`: nur Angriffe mit dem
 * Gegenstand selbst (Flammenzunge). `unarmed` und `thrownAttack` rechnet kein Waffenangriff ein: Waffenlose Angriffe
 * stehen nicht im Inventar, und ob eine Wurfwaffe geworfen wird, entscheidet erst der Wurf.
 */
export const WEAPON_CONDITIONS = [
  'rangedWeapon',
  'meleeWeapon',
  'oneHandedMeleeWeapon',
  'heavyWeapon',
  'thrownWeapon',
  'strengthMeleeWeapon',
  'bow',
  'thisWeapon',
  'thrownAttack',
  'unarmed',
] as const;
export type WeaponCondition = (typeof WEAPON_CONDITIONS)[number];
