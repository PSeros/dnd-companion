---
type: feat
name: Probetalent
prerequisite: Mindestens Charisma 13
abilityIncrease: [strength, dexterity]
uses: { count: 1, recharge: shortRest }
actions:
  - targets: { allies: 6 }
    temporaryHitPoints: { perLevel: 3, ability: intelligence }
toggles:
  - { weaponAttack: -2, weaponDamage: 4, when: rangedWeapon }
grants:
  spells: [{ name: Wunden heilen, uses: 1, recharge: longRest }]
  savingThrows: [constitution]
---

Ein Talent nur für die Akzeptanztests.
