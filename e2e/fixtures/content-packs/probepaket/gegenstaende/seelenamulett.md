---
type: item
name: Seelenamulett
category: wondrous
rarity: rare
charges: { maximum: 20, start: empty, gainOnDamage: 2 }
powers:
  - name: Freisetzen
    cost: all
    uses: { count: 1, recharge: longRest }
    actions: [{ targets: { self: true }, temporaryHitPoints: spentCharges }]
---

Ein Amulett nur für die Akzeptanztests. Erleidest du Schaden, kannst du als Reaktion die Hälfte davon als Punkte
sammeln (höchstens 20). Einmal je langer Rast gibt es alle Punkte als temporäre Trefferpunkte frei.
