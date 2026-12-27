// Erzeugt mit `pnpm content:generate` aus packages/content/sources – nicht von Hand bearbeiten.
import type { Item } from '@dnd/domain';

export const SRD521_ITEMS: readonly Item[] = [
  {
    "id": "2024:adamantruestung",
    "slug": "adamantruestung",
    "source": "srd521",
    "edition": "2024",
    "name": "Adamantrüstung",
    "category": "armor",
    "rarity": "uncommon",
    "variant": "beliebige mittelschwere oder schwere Rüstung außer Fellrüstung",
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Diese Rüstung ist mit Adamant verstärkt, einem der härtesten Materialien, die es gibt. Wenn du sie trägst, wird jeder kritische Treffer gegen dich zu einem normalen Treffer."
  },
  {
    "id": "2024:alchemistenausruestung",
    "slug": "alchemistenausruestung",
    "source": "srd521",
    "edition": "2024",
    "name": "Alchemistenausrüstung",
    "category": "tool",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 50,
      "coin": "gp"
    },
    "weight": 4,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Attribut:** Intelligenz Gewicht: 4 kg\n\n**Verwenden:** Eine Substanz identifizieren (SG 15) oder ein Feuer entfachen (SG 15)\n\n**Herstellen:** Alchemistenfeuer, Materialkomponentenbeutel,\n\nÖl, Papier, Parfüm, Säure"
  },
  {
    "id": "2024:alchemistenfeuer",
    "slug": "alchemistenfeuer",
    "source": "srd521",
    "edition": "2024",
    "name": "Alchemistenfeuer",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 50,
      "coin": "gp"
    },
    "weight": 0.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Werfen",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "consume"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du die Angriffsaktion ausführst, kannst du einen deiner Angriffe dadurch ersetzen, dass du eine Flasche mit Alchemistenfeuer wirfst. Wähle ein Ziel (Kreatur oder Gegenstand) im Abstand von bis zu sechs Metern von dir aus, das du sehen kannst. Das Ziel muss einen Geschicklichkeitsrettungswurf (SG 8 plus dein Geschicklichkeitsmodifikator plus dein Übungsbonus) bestehen, oder es erleidet 1W4 Feuerschaden und beginnt zu brennen (siehe „Regelglossar“)."
  },
  {
    "id": "2024:amulett-der-ebenen",
    "slug": "amulett-der-ebenen",
    "source": "srd521",
    "edition": "2024",
    "name": "Amulett der Ebenen",
    "category": "wondrous",
    "rarity": "veryRare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Ebenenwechsel",
          "effect": {
            "kind": "spell",
            "spell": "Ebenenwechsel"
          },
          "cost": {
            "kind": "free"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du dieses Amulett trägst, kannst du eine magische Aktion ausführen, um einen Ort auf einer anderen Existenzebene zu benennen, mit dem du vertraut bist. Führe dann einen SG-15-Intelligenzwurf (Arkane Kunde) aus. Bei einem Erfolg wirkst du den Zauber Ebenenwechsel. Misslingt der Wurf, so gelangst du mit allen Kreaturen und Gegenständen im Abstand von bis zu 4,5 Metern von dir an einen zufälligen Zielort, der mit 1W100 anhand der folgenden Tabelle ermittelt wird:\n\n| 1W100 | Ziel |\n| --- | --- |\n| 1–60 | Zufälliger Ort auf der Ebene, die du nennst |\n| 61–70 | Zufälliger Ort auf einer Inneren Ebene, ermittelt durch Würfeln mit 1W6. 1: Ebene der Luft, 2: Ebene der Erde, 3: Ebene des Feuers, 4: Ebene des Wassers, 5: Feenwildnis, 6: Schattensaum |\n| 71–80 | Zufälliger Ort auf einer Äußeren Ebene, ermittelt durch Würfeln mit 1W8. 1: Arborea, 2: Arcadia, 3: Bestienlande, 4: Bytopia, 5: Elysium, 6: Mechanus, 7: Berg Celestia, 8: Ysgard |\n| 81–90 | Zufälliger Ort auf einer Äußeren Ebene, ermittelt durch Würfeln mit 1W8. 1: Abyss, 2: Acheron, 3: Carceri, 4: Gehenna, 5: Hades, 6: Limbus, 7: Neun Höllen, 8: Pandämonium |\n| 91–100 | Zufälliger Ort auf der Astralebene |"
  },
  {
    "id": "2024:amulett-der-gesundheit",
    "slug": "amulett-der-gesundheit",
    "source": "srd521",
    "edition": "2024",
    "name": "Amulett der Gesundheit",
    "category": "wondrous",
    "rarity": "rare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "stat",
            "stat": "constitution",
            "operation": "atLeast",
            "value": 19
          }
        }
      ],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du dieses Amulett trägst, beträgt dein Konstitutionswert 19. Beträgt dein Konstitutionswert ohnehin mindestens 19, so hat es keinen Effekt auf dich."
  },
  {
    "id": "2024:amulett-des-schutzes-gegen-ortung-und-ausspaehung",
    "slug": "amulett-des-schutzes-gegen-ortung-und-ausspaehung",
    "source": "srd521",
    "edition": "2024",
    "name": "Amulett des Schutzes gegen Ortung und Ausspähung",
    "category": "wondrous",
    "rarity": "uncommon",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du dieses Amulett trägst, kannst du weder zum Ziel von Erkenntniszaubern noch durch magische Ausspähungssensoren wahrgenommen werden, sofern du es nicht gestattest."
  },
  {
    "id": "2024:anhaenger-der-gesundheit",
    "slug": "anhaenger-der-gesundheit",
    "source": "srd521",
    "edition": "2024",
    "name": "Anhänger der Gesundheit",
    "category": "wondrous",
    "rarity": "uncommon",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "rollMode",
            "scope": {
              "test": "savingThrow",
              "against": "poisoned"
            },
            "mode": "advantage"
          }
        }
      ],
      "powers": [
        {
          "name": "Heilen",
          "effect": {
            "kind": "actions",
            "actions": [
              {
                "kind": "heal",
                "targets": {
                  "allies": 1,
                  "perSlotAbove": 0,
                  "self": true
                },
                "amount": "entered",
                "roll": {
                  "dice": "2W4",
                  "bonus": 2
                }
              }
            ]
          },
          "cost": {
            "kind": "free"
          },
          "uses": {
            "count": 1,
            "recharge": "dawn"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Anhänger trägst, kannst du eine magische Aktion ausführen, um 2W4+2 Trefferpunkte zurückzuerhalten. Wurde diese Eigenschaft verwendet, so kann sie erst ab dem nächsten Morgengrauen erneut verwendet werden.\n\nAußerdem bist du bei Rettungswürfen zum Vermeiden oder Beenden des Zustands Vergiftet im Vorteil, solange du diesen Anhänger trägst."
  },
  {
    "id": "2024:anhaenger-der-wundheilung",
    "slug": "anhaenger-der-wundheilung",
    "source": "srd521",
    "edition": "2024",
    "name": "Anhänger der Wundheilung",
    "category": "wondrous",
    "rarity": "uncommon",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Anhänger trägst, erhältst du die folgenden Vorzüge:\n\n**Lebenserhaltung:** Wann immer du einen Todesrettungswurf ausführst, kannst du ein Ergebnis von höchstens 9 in eine 10 verwandeln und einen misslungenen Wurf zu einem erfolgreichen machen.\n\n**Natürlicher Heilungsschub:** Wann immer du mit einem Trefferpunktewürfel würfelst, um Trefferpunkte zurückzuerhalten, verdoppelst du die Anzahl von Trefferpunkten, die er wiederherstellt."
  },
  {
    "id": "2024:anhaenger-des-giftschutzes",
    "slug": "anhaenger-des-giftschutzes",
    "source": "srd521",
    "edition": "2024",
    "name": "Anhänger des Giftschutzes",
    "category": "wondrous",
    "rarity": "rare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "damageDefense",
            "defense": "immunity",
            "damageType": "poison"
          }
        },
        {
          "change": {
            "kind": "conditionImmunity",
            "condition": "poisoned"
          }
        }
      ],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "An dieser feinen Silberkette hängt ein schwarzer Edelsteinanhänger im Brillantschliff. Solange du ihn trägst, bist du gegen den Zustand Vergiftet sowie gegen Giftschaden immun."
  },
  {
    "id": "2024:apparat-der-krabbe",
    "slug": "apparat-der-krabbe",
    "source": "srd521",
    "edition": "2024",
    "name": "Apparat der Krabbe",
    "category": "wondrous",
    "rarity": "legendary",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieser Gegenstand scheint zunächst ein versiegeltes Eisenfass zu sein, das 250 Kilogramm wiegt. Das Fass hat einen versteckten Haken, der mit einem erfolgreichen SG-20-Intelligenzwurf (Nachforschungen) gefunden werden kann. Wird der Haken gelöst, so öffnet sich eine Luke am Ende des Fasses, durch die zwei Kreaturen von höchstens mittelgroßer Größe ins Innere kriechen können. Am anderen Ende des Fassinneren befinden sich zehn Hebel in mittlerer Stellung. Sie können nach oben und nach unten bewegt werden. Wenn bestimmte Hebel bewegt werden, verwandelt sich der Apparat in einen Riesenhummer.\n\nDer Apparat der Krabbe ist ein großer Gegenstand mit den folgenden Werten: RK 20, 200 TP, Bewegungs rate neun Meter, Schwimmbewegungsrate neun Meter (oder jeweils 0 Meter, wenn die Beine nicht ausgefahren sind), gegen Giftschaden und psychischen Schaden immun.\n\nUm als Fahrzeug verwendet zu werden, benötigt der Apparat einen Piloten. Wenn die Luke des Apparats geschlossen ist, ist er luft- und wasserdicht. Der Innenraum enthält genug Atemluft für zehn Stunden (geteilt durch die Anzahl atmender Kreaturen im Apparat).\n\nDer Apparat schwimmt auf dem Wasser. Er kann bis auf 270 Meter Tiefe tauchen. In größeren Tiefen erleidet das Fahrzeug durch den Druck 2W6 Wuchtschaden pro Minute.\n\nEine Kreatur im Apparat kann als Verwenden-Aktion bis zu zwei Hebel nach oben oder unten bewegen. Nach jedem Bedienen kehren die Hebel in ihre neutrale Position zurück. Jeder Hebel funktioniert, von links nach rechts gelesen, wie in der Tabelle „Hebel des Apparats der Krabbe“ angegeben.\n\n**Hebel des Apparats der Krabbe**\n\n| Hebel | Oben | Unten |\n| --- | --- | --- |\n| 1 | Beine werden ausgefahren – der Apparat kann gehen und schwimmen. | Beine werden eingefahren – Bewegungsrate und Schwimmbewegungsrate des Apparats sind 0, und er kann keine Boni auf die Bewegungsrate nutzen. |\n| 2 | Vorderer Fensterladen öffnet sich. | Vorderer Fensterladen schließt sich. |\n| 3 | Seitliche Fensterläden öffnen sich (zwei pro Seite). | Seitliche Fensterläden schließen sich (zwei pro Seite). |\n| 4 | Vorne werden zwei Greifscheren ausgefahren. | Die Greifscheren werden eingefahren. |\n| 5 | Jede ausgefahrene Greifschere führt den folgenden Nahkampfangriff aus: +8 auf Treffer, Reichweite 1,5 m. Treffer: 7 (2W6) Wuchtschaden. | Jede ausgefahrene Greifschere führt den folgenden Nahkampfangriff aus: +8 auf Treffer, Reichweite 1,5 m. Treffer: Das Ziel wird gepackt (Flucht-SG 15). |\n| 6 | Der Apparat bewegt sich gehend oder schwimmend vorwärts, sofern seine Beine ausgefahren sind. | Der Apparat bewegt sich gehend oder schwimmend rückwärts, sofern seine Beine ausgefahren sind. |\n| 7 | Der Apparat dreht sich um 90 Grad gegen den Uhrzeigersinn, sofern seine Beine ausgefahren sind. | Der Apparat dreht sich um 90 Grad im Uhrzeigersinn, sofern seine Beine ausgefahren sind. |\n| 8 | Augenartige Vorrichtungen spenden im Radius von neun Metern helles Licht und im Radius von weiteren neun Metern dämmriges Licht. | Das Licht erlischt. |\n| 9 | Der Apparat sinkt um bis zu sechs Meter, wenn er sich in Flüssigkeit befindet. | Der Apparat steigt um bis zu sechs Meter, wenn er sich in Flüssigkeit befindet. |\n| 10 | Die hintere Luke entriegelt und öffnet sich. | Die hintere Luke schließt und verriegelt sich. |"
  },
  {
    "id": "2024:arkaner-fokus-kristall",
    "slug": "arkaner-fokus-kristall",
    "source": "srd521",
    "edition": "2024",
    "name": "Arkaner Fokus (Kristall)",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 10,
      "coin": "gp"
    },
    "weight": 0.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Ein Arkaner Fokus hat eine der Formen, die in der Tabelle „Arkane Fokusse“ aufgeführt sind. Er ist mit Juwelen besetzt oder mit Schnitzereien versehen, um arkane Magie zu kanalisieren. Hexenmeister, Magier und Zauberer können diese Gegenstände als Zauberfokus verwenden.\n\n**Arkane Fokusse**\n\n| Fokus | Gewicht | Kosten |\n| --- | --- | --- |\n| Kristall | 0,5 kg | 10 GM |\n| Kugel | 1,5 kg | 20 GM |\n| Rute | 1 kg | 10 GM |\n| Stab (auch Kampfstab) | 2 kg | 5 GM |\n| Zauberstab | 0,5 kg | 10 GM |"
  },
  {
    "id": "2024:arkaner-fokus-kugel",
    "slug": "arkaner-fokus-kugel",
    "source": "srd521",
    "edition": "2024",
    "name": "Arkaner Fokus (Kugel)",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 20,
      "coin": "gp"
    },
    "weight": 1.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Ein Arkaner Fokus hat eine der Formen, die in der Tabelle „Arkane Fokusse“ aufgeführt sind. Er ist mit Juwelen besetzt oder mit Schnitzereien versehen, um arkane Magie zu kanalisieren. Hexenmeister, Magier und Zauberer können diese Gegenstände als Zauberfokus verwenden.\n\n**Arkane Fokusse**\n\n| Fokus | Gewicht | Kosten |\n| --- | --- | --- |\n| Kristall | 0,5 kg | 10 GM |\n| Kugel | 1,5 kg | 20 GM |\n| Rute | 1 kg | 10 GM |\n| Stab (auch Kampfstab) | 2 kg | 5 GM |\n| Zauberstab | 0,5 kg | 10 GM |"
  },
  {
    "id": "2024:arkaner-fokus-rute",
    "slug": "arkaner-fokus-rute",
    "source": "srd521",
    "edition": "2024",
    "name": "Arkaner Fokus (Rute)",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 10,
      "coin": "gp"
    },
    "weight": 1,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Ein Arkaner Fokus hat eine der Formen, die in der Tabelle „Arkane Fokusse“ aufgeführt sind. Er ist mit Juwelen besetzt oder mit Schnitzereien versehen, um arkane Magie zu kanalisieren. Hexenmeister, Magier und Zauberer können diese Gegenstände als Zauberfokus verwenden.\n\n**Arkane Fokusse**\n\n| Fokus | Gewicht | Kosten |\n| --- | --- | --- |\n| Kristall | 0,5 kg | 10 GM |\n| Kugel | 1,5 kg | 20 GM |\n| Rute | 1 kg | 10 GM |\n| Stab (auch Kampfstab) | 2 kg | 5 GM |\n| Zauberstab | 0,5 kg | 10 GM |"
  },
  {
    "id": "2024:arkaner-fokus-stab",
    "slug": "arkaner-fokus-stab",
    "source": "srd521",
    "edition": "2024",
    "name": "Arkaner Fokus (Stab)",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 5,
      "coin": "gp"
    },
    "weight": 2,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Ein Arkaner Fokus hat eine der Formen, die in der Tabelle „Arkane Fokusse“ aufgeführt sind. Er ist mit Juwelen besetzt oder mit Schnitzereien versehen, um arkane Magie zu kanalisieren. Hexenmeister, Magier und Zauberer können diese Gegenstände als Zauberfokus verwenden.\n\n**Arkane Fokusse**\n\n| Fokus | Gewicht | Kosten |\n| --- | --- | --- |\n| Kristall | 0,5 kg | 10 GM |\n| Kugel | 1,5 kg | 20 GM |\n| Rute | 1 kg | 10 GM |\n| Stab (auch Kampfstab) | 2 kg | 5 GM |\n| Zauberstab | 0,5 kg | 10 GM |"
  },
  {
    "id": "2024:arkaner-fokus-zauberstab",
    "slug": "arkaner-fokus-zauberstab",
    "source": "srd521",
    "edition": "2024",
    "name": "Arkaner Fokus (Zauberstab)",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 10,
      "coin": "gp"
    },
    "weight": 0.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Ein Arkaner Fokus hat eine der Formen, die in der Tabelle „Arkane Fokusse“ aufgeführt sind. Er ist mit Juwelen besetzt oder mit Schnitzereien versehen, um arkane Magie zu kanalisieren. Hexenmeister, Magier und Zauberer können diese Gegenstände als Zauberfokus verwenden.\n\n**Arkane Fokusse**\n\n| Fokus | Gewicht | Kosten |\n| --- | --- | --- |\n| Kristall | 0,5 kg | 10 GM |\n| Kugel | 1,5 kg | 20 GM |\n| Rute | 1 kg | 10 GM |\n| Stab (auch Kampfstab) | 2 kg | 5 GM |\n| Zauberstab | 0,5 kg | 10 GM |"
  },
  {
    "id": "2024:armschienen-der-verteidigung",
    "slug": "armschienen-der-verteidigung",
    "source": "srd521",
    "edition": "2024",
    "name": "Armschienen der Verteidigung",
    "category": "wondrous",
    "rarity": "rare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "stat",
            "stat": "armorClass",
            "operation": "add",
            "value": 2
          },
          "when": "noArmorNoShield"
        }
      ],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diese Armschienen trägst, erhältst du einen Bonus von +2 auf deine Rüstungsklasse, sofern du keine Rüstung trägst und keinen Schild verwendest."
  },
  {
    "id": "2024:armschienen-des-bogenschuetzen",
    "slug": "armschienen-des-bogenschuetzen",
    "source": "srd521",
    "edition": "2024",
    "name": "Armschienen des Bogenschützen",
    "category": "wondrous",
    "rarity": "uncommon",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "weaponBonus",
            "attack": 0,
            "damage": 2,
            "when": "bow"
          }
        }
      ],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": [
          "Langbogen, Kurzbogen"
        ]
      },
      "variants": []
    },
    "description": "Wenn du diese Armschienen trägst, hast du Übung im Umgang mit Lang- und Kurzbögen und erhältst einen Bonus von +2 auf Schadenswürfe mit solchen Waffen."
  },
  {
    "id": "2024:augen-der-bezauberung",
    "slug": "augen-der-bezauberung",
    "source": "srd521",
    "edition": "2024",
    "name": "Augen der Bezauberung",
    "category": "wondrous",
    "rarity": "uncommon",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 3,
      "recharge": {
        "on": "dawn",
        "amount": "all"
      },
      "start": "full"
    },
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Person bezaubern",
          "effect": {
            "kind": "spell",
            "spell": "Person bezaubern",
            "saveDc": 13
          },
          "cost": {
            "kind": "charges",
            "amount": 1,
            "perLevelAbove": 1
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Diese Kristallgläser können als Brille getragen werden. Sie haben drei Ladungen. Wenn du sie trägst, kannst du mindestens eine Ladung verbrauchen, um Person bezaubern (Rettungswurf-SG 13) zu wirken. Mit einer Ladung wirkst du den Zauber auf dem 1. Grad. Du kannst den Zaubergrad mit jeder weitere Ladung, die du verbrauchst, um eins erhöhen. Die Gläser erhalten täglich im Morgengrauen alle verbrauchten Ladungen zurück."
  },
  {
    "id": "2024:augen-des-adlers",
    "slug": "augen-des-adlers",
    "source": "srd521",
    "edition": "2024",
    "name": "Augen des Adlers",
    "category": "wondrous",
    "rarity": "uncommon",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Diese Kristallgläser können als Brille getragen werden. Wenn du sie trägst, bist du bei Weisheitswürfen (Wahrnehmung) im Vorteil, die Sicht erfordern. Bei klaren Sichtverhältnissen kannst du Details selbst bei extrem weit entfernten Kreaturen und Gegenständen erkennen, sofern diese mindestens 60 Zentimeter groß sind."
  },
  {
    "id": "2024:augen-des-praezisen-sehens",
    "slug": "augen-des-praezisen-sehens",
    "source": "srd521",
    "edition": "2024",
    "name": "Augen des Präzisen Sehens",
    "category": "wondrous",
    "rarity": "uncommon",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "sense",
            "sense": "darkvision",
            "value": 0.3
          }
        },
        {
          "change": {
            "kind": "rollMode",
            "scope": {
              "test": "abilityCheck",
              "skill": "investigation",
              "against": "examining"
            },
            "mode": "advantage"
          }
        }
      ],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Diese Kristallgläser können als Brille getragen werden. Wenn du sie trägst, ist deine Sicht auf eine Reichweite von 30 Zentimetern erheblich verbessert. Du hast Dunkelsicht mit dieser Reichweite und bist bei Intelligenzwürfen (Nachforschungen) zum Untersuchen von etwas innerhalb dieser Reichweite im Vorteil."
  },
  {
    "id": "2024:behaelter-armbrustbolzen",
    "slug": "behaelter-armbrustbolzen",
    "source": "srd521",
    "edition": "2024",
    "name": "Behälter, Armbrustbolzen",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 1,
      "coin": "gp"
    },
    "weight": 0.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": {
      "capacity": null,
      "weightless": false
    },
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Ein Behälter für Armbrustbolzen fasst bis zu 20 Bolzen."
  },
  {
    "id": "2024:behaelter-karten-oder-schriftrollen",
    "slug": "behaelter-karten-oder-schriftrollen",
    "source": "srd521",
    "edition": "2024",
    "name": "Behälter, Karten oder Schriftrollen",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 1,
      "coin": "gp"
    },
    "weight": 0.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Ein Karten- oder Schriftrollenbehälter fasst bis zu zehn Papierbögen oder fünf Pergamentbögen."
  },
  {
    "id": "2024:beil",
    "slug": "beil",
    "source": "srd521",
    "edition": "2024",
    "name": "Beil",
    "category": "weapon",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 5,
      "coin": "gp"
    },
    "weight": 1,
    "bundle": 1,
    "weapon": {
      "category": "simple",
      "kind": "melee",
      "damage": {
        "dice": "1W6",
        "type": "slashing"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [
        "light",
        "thrown"
      ],
      "versatileDice": null,
      "range": {
        "normal": 6,
        "long": 18
      },
      "propertiesText": "Leicht, Wurfwaffe (Reichweite 6/18)",
      "mastery": "Plagen"
    },
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Leicht:** Wenn du in deinem Zug die Angriffsaktion ausführst und mit einer leichten Waffe angreifst, kannst du später im selben Zug als Bonusaktion einen zusätzlichen Angriff ausführen. Dieser zusätzliche Angriff muss mit einer anderen leichten Waffe ausgeführt werden, und du kannst dem Schaden des zusätzlichen Angriffs nicht deinen Attributsmodifikator hinzufügen, sofern dieser Modifikator nicht negativ ist. Beispiel: Du kannst mit einem Kurzschwert in der einen Hand und einem Dolch in der anderen angreifen, indem du die Angriffsaktion und eine Bonusaktion ausführst. Du fügst dem Schadenswurf der Bonusaktion jedoch nicht deinen Stärke- oder Geschicklichkeitsmodifikator hinzu, sofern dieser Modifikator nicht negativ ist.\n\n**Wurfwaffe:** Waffen mit der Eigenschaft Wurfwaffe können geworfen werden, um Fernkampfangriffe auszuführen, und sie können als Teil des Angriffs gezogen werden. Wenn es sich um eine Nahkampfwaffe handelt, die du wirfst, verwendest du bei Angriffs- und Schadenswürfen den gleichen Attributsmodifikator wie bei Nahkampfangriffen mit der Waffe.\n\n**Meisterschaft – Plagen:** Wenn du eine Kreatur mit dieser Waffe triffst und ihr Schaden zufügst, bist du beim nächsten Angriffswurf gegen diese Kreatur vor Ende deines nächsten Zugs im Vorteil."
  },
  {
    "id": "2024:belebter-schild",
    "slug": "belebter-schild",
    "source": "srd521",
    "edition": "2024",
    "name": "Belebter Schild",
    "category": "armor",
    "rarity": "veryRare",
    "variant": "Schild",
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": 3,
    "weapon": null,
    "armor": {
      "type": "shield",
      "armorClass": 2,
      "strength": null,
      "stealthDisadvantage": false
    },
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Beleben",
          "effect": {
            "kind": "actions",
            "actions": [
              {
                "kind": "effect",
                "targets": {
                  "allies": 1,
                  "perSlotAbove": 0,
                  "self": true
                },
                "duration": {
                  "concentration": false,
                  "rounds": 10
                },
                "changes": []
              }
            ]
          },
          "cost": {
            "kind": "free"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Schild hältst, du kannst eine Bonusaktion ausführen, um ihn zu beleben. Der Schild springt in die Luft und schwebt in deinem Bereich. Er schützt dich, als würdest du ihn führen, wobei du die Hände frei hast. Der Schild bleibt belebt, bis eine Minute vergangen ist, bis du eine Bonusaktion ausführst, um den Effekt zu beenden, bis du kampfunfähig wirst oder bis du stirbst.\n\nDann fällt der Schild zu Boden oder in deine Hand, falls du eine Hand frei hast."
  },
  {
    "id": "2024:berserkeraxt",
    "slug": "berserkeraxt",
    "source": "srd521",
    "edition": "2024",
    "name": "Berserkeraxt",
    "category": "weapon",
    "rarity": "rare",
    "variant": "Hellebarde, Streitaxt oder Zweihandaxt",
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": 1,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Du erhältst einen Bonus von +1 auf Angriffs- und Schadenswürfe, die du mit dieser magischen Waffe ausführst. Wenn du auf diese Waffe eingestimmt bist, wird dein Trefferpunktemaximum außerdem für jede Stufe, die du erreicht hast, um 1 erhöht.\n\n**Fluch:** Diese Waffe ist verflucht, und wenn du dich auf sie einstimmst, ergreift der Fluch auch dich.\n\nSolange du verflucht bist, bist du nicht bereit, dich von der Waffe zu trennen. Du behältst sie stets in Reichweite. Außerdem bist du bei Angriffswürfen mit anderen Waffen als dieser im Nachteil.\n\nWann immer eine andere Kreatur dir Schaden zufügt, während du diese Waffe besitzt, musst du einen SG-15-Weisheitsrettungswurf bestehen, oder du wirst rasend. Dieser rasende Zustand endet, wenn du deinen Zug beginnst und sich im Abstand von bis zu 18 Metern von dir keine anderen Kreaturen befinden, die du hören oder sehen kannst.\n\nWenn du rasend bist, betrachtest du die Kreatur, die dir am nächsten ist und die du hören oder sehen kannst, als deinen Gegner. Wenn mehrere Kreaturen in Frage kommen, wähle zufällig eine aus. Du musst dich der Kreatur in jedem deiner Züge so weit wie möglich nähern, die Angriffsaktion ausführen und dabei auf die Kreatur zielen. Kommst du der Kreatur nicht nahe genug, um sie mit der Waffe anzugreifen, so endet dein Zug, nachdem du deine gesamte verfügbare Bewegung verbraucht hast. Wenn die Kreatur stirbt oder du sie nicht mehr hören oder sehen kannst, wird die Kreatur, die dir jetzt am nächsten ist und die du hören oder sehen kannst, zu deinem neuen Ziel."
  },
  {
    "id": "2024:beschlagene-lederruestung",
    "slug": "beschlagene-lederruestung",
    "source": "srd521",
    "edition": "2024",
    "name": "Beschlagene Lederrüstung",
    "category": "armor",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 45,
      "coin": "gp"
    },
    "weight": 6.5,
    "bundle": 1,
    "weapon": null,
    "armor": {
      "type": "light",
      "armorClass": 12,
      "strength": null,
      "stealthDisadvantage": false
    },
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": ""
  },
  {
    "id": "2024:beutel",
    "slug": "beutel",
    "source": "srd521",
    "edition": "2024",
    "name": "Beutel",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 5,
      "coin": "sp"
    },
    "weight": 0.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": {
      "capacity": 3,
      "weightless": false
    },
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Ein Beutel fasst bis zu drei Kilogramm in einem Volumen von 5,6 Litern."
  },
  {
    "id": "2024:blasrohr",
    "slug": "blasrohr",
    "source": "srd521",
    "edition": "2024",
    "name": "Blasrohr",
    "category": "weapon",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 10,
      "coin": "gp"
    },
    "weight": 0.5,
    "bundle": 1,
    "weapon": {
      "category": "martial",
      "kind": "ranged",
      "damage": {
        "dice": "1",
        "type": "piercing"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [
        "ammunition",
        "loading"
      ],
      "versatileDice": null,
      "range": {
        "normal": 7.5,
        "long": 30
      },
      "propertiesText": "Geschosse (Reichweite 7,5/30, Blasrohrpfeil), Laden",
      "mastery": "Plagen"
    },
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Geschosse:** Du kannst Waffen mit der Eigenschaft Geschosse nur für Fernkampfangriffe verwenden, wenn du über entsprechende Geschosse verfügst. Die Art der erforderlichen Geschosse ist jeweils bei der Reichweite der Waffe angegeben. Jeder Angriff verbraucht ein Geschoss. Es ist Teil des Angriffs, die Waffe mit Geschossen zu laden (bei Einhandwaffen muss dazu eine Hand frei sein). Nach einem Kampf kannst du eine Minute damit verbringen, die Hälfte der Geschosse (abgerundet) zu bergen, die du im Kampf verbraucht hast. Der Rest geht verloren.\n\n**i w**\n\n| mprovisierte | Affen |\n| --- | --- |\n\nWenn du einen Gegenstand – ein Tischbein, eine Bratpfanne, eine Flasche – als provisorische Waffe verwendest, lies den Abschnitt „Improvisierte Waffen“ unter „Regelglossar“. Sieh dir diese Regeln auch an, wenn du eine Waffe auf ungewöhnliche Art verwendest, beispielsweise einen Nahkampfangriff mit einer Fernkampfwaffe ausführst.\n\n**Waffen**\n\n| Name | Schaden | Eigenschaften | Beherrschung | Gewicht | Kosten |\n| --- | --- | --- | --- | --- | --- |\n| Einfache Nahkampfwaffen |  |  |  |  |  |\n| Beil | 1W6 Hieb | Leicht, Wurfwaffe (Reichweite 6/18) | Plagen | 1 kg | 5 GM |\n| Dolch | 1W4 Stich | Finesse, Leicht, Wurfwaffe (Reichweite 6/18) | Einkerben | 0,5 kg | 2 GM |\n| Kampfstab | 1W6 Wucht Vielseitig (1W8) |  | Umstoßen | 2 kg | 2 SM |\n| Knüppel | 1W4 Wucht | Leicht | Verlangsamen | 1 kg | 1 SM |\n| Leichter Hammer | 1W4 Wucht | Leicht, Wurfwaffe (Reichweite 6/18) | Einkerben | 1 kg | 2 GM |\n| Sichel | 1W4 Hieb | Leicht | Einkerben | 1 kg | 1 GM |\n| Speer | 1W6 Stich | Vielseitig (1W8), Wurfwaffe (Reichweite 6/18) | Auslaugen | 1,5 kg | 1 GM |\n| Streitkolben | 1W6 Wucht | − | Auslaugen | 2 kg | 5 GM |\n| Wurfspeer | 1W6 Stich | Wurfwaffe (Reichweite 9/36) | Verlangsamen | 1 kg | 5 SM |\n| Zweihandknüppel Einfache Fernkampfwaffen | 1W8 Wucht Zweihändig |  | Stoßen | 5 kg | 2 SM |\n| Kurzbogen | 1W6 Stich | Geschosse (Reichweite 24/96, Pfeil), Zweihändig | Plagen | 1 kg | 25 GM |\n| Leichte Armbrust | 1W8 Stich | Geschosse (Reichweite 24/96, Bolzen), Laden, Zweihändig | Verlangsamen | 2,5 kg | 25 GM |\n| Schleuder | 1W4 Wucht | Geschosse (Reichweite 9/36, Kugel) | Verlangsamen | − | 1 SM |\n| Wurfpfeil Nahkampf-Kriegswaffen | 1W4 Stich | Finesse, Wurfwaffe (Reichweite 6/18) | Plagen | 125 g | 5 KM |\n| Dreizack | 1W8 Stich | Vielseitig (1W10), Wurfwaffe (Reichweite 6/18) | Umstoßen | 2 kg | 5 GM |\n| Flegel | 1W8 Wucht | − | Auslaugen | 1 kg | 10 GM |\n| Glefe | 1W10 Hieb | Schwer, Weitreichend, Zweihändig | Streifen | 3 kg | 20 GM |\n| Hellebarde | 1W10 Hieb | Schwer, Weitreichend, Zweihändig | Spalten | 3 kg | 20 GM |\n| Kriegshammer | 1W8 Wucht Vielseitig (1W10) |  | Stoßen | 2,5 kg | 15 GM |\n| Kriegspicke | 1W8 Stich | Vielseitig (1W10) | Auslaugen | 1 kg | 5 GM |\n| Krummsäbel | 1W6 Hieb | Finesse, Leicht | Einkerben | 1,5 kg | 25 GM |\n| Kurzschwert | 1W6 Stich | Finesse, Leicht | Plagen | 1 kg | 10 GM |\n| Langschwert | 1W8 Hieb | Vielseitig (1W10) | Auslaugen | 1,5 kg | 15 GM |\n| Lanze | 1W10 Stich | Schwer, Weitreichend, Zweihändig (sofern nicht beritten) | Umstoßen | 3 kg | 10 GM |\n| Morgenstern | 1W8 Stich | − | Auslaugen | 2 kg | 15 GM |\n| Peitsche | 1W4 Hieb | Finesse, Weitreichend | Verlangsamen | 1,5 kg | 2 GM |\n| Pike | 1W10 Stich | Schwer, Weitreichend, Zweihändig | Stoßen | 9 kg | 5 GM |\n| Rapier | 1W8 Stich | Finesse | Plagen | 1 kg | 25 GM |\n| Streitaxt | 1W8 Hieb | Vielseitig (1W10) | Umstoßen | 2 kg | 10 GM |\n| Zweihandaxt | 1W12 Hieb | Schwer, Zweihändig | Spalten | 3,5 kg | 30 GM |\n| Zweihandhammer | 2W6 Wucht Schwer, Zweihändig |  | Umstoßen | 5 kg | 10 GM |\n| Zweihandschwert Fernkampf-Kriegswaffen | 2W6 Hieb | Schwer, Zweihändig | Streifen | 3 kg | 50 GM |\n| Blasrohr | 1 Stich | Geschosse (Reichweite 7,5/30, Blasrohrpfeil), Laden | Plagen | 0,5 kg | 10 GM |\n| Handarmbrust | 1W6 Stich | Geschosse (Reichweite 9/36, Bolzen), Leicht, Laden | Plagen | 1,5 kg | 75 GM |\n| Langbogen | 1W8 Stich | Geschosse (Reichweite 45/180, Pfeil), Schwer, Zweihändig | Verlangsamen | 1 kg | 50 GM |\n| Muskete | 1W12 Stich | Geschosse (Reichweite 12/36, Kugel), Laden, Zweihändig | Verlangsamen | 5 kg 500 GM |  |\n| Pistole | 1W10 Stich | Geschosse (Reichweite 9/27, Kugel), Laden | Plagen | 1,5 kg 250 GM |  |\n| Schwere Armbrust 1W10 Stich |  | Geschosse (Reichweite 30/120, Bolzen), Laden, Schwer, Zweihändig | Stoßen | 9 kg | 50 GM |\n\n**Laden:** Du kannst mit einer Aktion, Bonusaktion oder Reaktion immer nur ein Geschoss aus einer Waffe mit der Eigenschaft Laden abfeuern, egal, wie viele Angriffe dir zur Verfügung stehen.\n\n**Meisterschaft – Plagen:** Wenn du eine Kreatur mit dieser Waffe triffst und ihr Schaden zufügst, bist du beim nächsten Angriffswurf gegen diese Kreatur vor Ende deines nächsten Zugs im Vorteil."
  },
  {
    "id": "2024:blendlaterne",
    "slug": "blendlaterne",
    "source": "srd521",
    "edition": "2024",
    "name": "Blendlaterne",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 10,
      "coin": "gp"
    },
    "weight": 1,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Eine Blendlaterne spendet in einem Kegel von 18 Metern helles Licht und in weiteren 18 Metern dämmriges Licht."
  },
  {
    "id": "2024:bohnenbeutel",
    "slug": "bohnenbeutel",
    "source": "srd521",
    "edition": "2024",
    "name": "Bohnenbeutel",
    "category": "wondrous",
    "rarity": "rare",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 12,
      "recharge": null,
      "start": {
        "dice": "3W4"
      }
    },
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Bohne pflanzen",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieser schwere Stoffbeutel enthält 3W4 getrocknete Bohnen, wenn er gefunden wird. Er wiegt 250 Gramm, unabhängig davon, wie viele Bohnen er enthält.\n\nWenn er keine Bohnen mehr enthält, wird er zu einem nichtmagischen Gegenstand.\n\nWenn du mindestens eine Bohne aus dem Sack wirfst, explodiert sie in einer Kugel mit einem Radius von drei Metern um sich. Alle geworfenen Bohnen werden bei der Explosion zerstört, und jede Kreatur in der Kugel (dich eingeschlossen) führt einen SG-15-Geschicklichkeitsrettungswurf aus. Misslingt der Wurf, so erleidet sie 5W4 Energieschaden, anderenfalls die Hälfte.\n\nWenn du eine Bohne aus dem Beutel nimmst, in Erde oder Sand einpflanzt und bewässerst, verschwindet die Bohne eine Minute nach dem Pflanzen und bringt an der Stelle, wo sie gepflanzt wurde, einen Effekt hervor. Der SL kann einen Effekt anhand der folgenden Tabelle auswählen oder zufällig bestimmen.\n\n| 1W100 | Effekt |\n| --- | --- |\n| 1 | 5W4 Pilze sprießen. Wenn eine Kreatur einen Pilz isst, würfle mit einem beliebigen Würfel. Bei einem ungeraden Ergebnis muss die Kreatur einen SG-15-Konstitutionsrettungswurf bestehen, oder sie erleidet 5W6 Giftschaden und ist eine Stunde lang vergiftet. Bei einem geraden Ergebnis erhält sie eine Stunde lang 5W6 temporäre Trefferpunkte. |\n| 2–10 | Ein Geysir bricht aus und speit 1W4 Minuten lang Wasser, Bier, Mayonnaise, Tee, Essig, Wein oder Öl (nach Wahl des SL) neun Meter hoch in die Luft. |\n| 11–20 | Ein Baumhirte sprießt. Würfle mit einem beliebigen Würfel. Bei einem ungeraden Ergebnis ist der Baumhirte chaotisch böse. Bei einem geraden Ergebnis ist der Baumhirte chaotisch gut. |\n| 21–30 | Eine belebte, aber unbewegliche Steinstatue in deiner Gestalt erhebt sich und spricht verbale Drohungen gegen dich aus. Wenn du dich von der Statue entfernst und andere sich ihr nähern, beschreibt sie dich als den schlimmsten Schurken und weist die Neuankömmlinge an, dich zu finden und anzugreifen. Wenn du dich auf derselben Existenzebene wie die Statue befindest, weiß sie, wo du bist. Die Statue wird nach 24 Stunden unbelebt. |\n| 31–40 | Ein Lagerfeuer mit grünen Flammen erscheint und brennt, bis 24 Stunden vergangen sind oder es gelöscht wird. |\n| 41–50 | Drei Kreischerpilze sprießen. |\n| 51–60 | 1W4+4 hellrosa Kröten entstehen. Wenn eine Kröte berührt wird, verwandelt sie sich in ein Monster nach Wahl des SL von höchstens großer Größe, das entsprechend seiner Gesinnung und Natur handelt. Das Monster existiert eine Minute lang und verschwindet dann in einer hellrosa Rauchwolke. |\n| 61–70 | Ein hungriger Landhai gräbt sich an die Oberfläche und greift an. |\n| 71–80 | Ein Obstbaum wächst. Er trägt 1W10+20 Früchte, von denen 1W8 wie zufällig ermittelte Tränke wirken. Der Baum verschwindet nach einer Stunde. Gepflückte Früchte bleiben zurück und behalten etwaige Magie 30 Tage lang. |\n| 81–90 | Ein Nest mit 1W4+3 regenbogenfarbigen Eiern erscheint. Jede Kreatur, die ein Ei isst, führt einen SG-20-Konstitutionsrettungswurf aus. Bei einem erfolgreichen Rettungswurf wird ihr niedrigster Attributswert dauerhaft um 1 erhöht (zwischen mehreren gleich niedrigen Werten wird zufällig ausgewählt). Misslingt der Wurf, so erleidet die Kreatur 10W6 Energieschaden durch eine innere Explosion. |\n| 91–95 | Eine Pyramide mit einem Quadrat von 18 Metern Kantenlänge als Basis bricht aus dem Boden hervor. In ihr befindet sich eine Grabkammer mit einer Mumie, einem Mumienfürsten oder einem anderen Untoten nach Wahl des SL. Der Sarkophag in der Grabkammer enthält Schätze nach Wahl des SL. |\n| 96–100 | Eine riesige Bohnenranke sprießt aus dem Boden und wächst auf eine Höhe heran, die der SL bestimmt. Das obere Ende führt an einen Ort nach Wahl des SL, beispielsweise zu einer herrlichen Aussicht, zum Schloss eines Wolkenriesen oder auf eine andere Existenzebene. |"
  },
  {
    "id": "2024:bolzen",
    "slug": "bolzen",
    "source": "srd521",
    "edition": "2024",
    "name": "Bolzen",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 1,
      "coin": "gp"
    },
    "weight": 0.0375,
    "bundle": 20,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Geschosse werden für Waffen mit der Eigenschaft Geschosse benötigt. Die jeweils erforderliche Art der Geschosse ist in der Waffenbeschreibung angegeben. In der Tabelle „Geschosse“ sind die verschiedenen Arten sowie die Mengen aufgeführt, die du beim Kauf erhältst. Außerdem ist der Gegenstand genannt, der üblicherweise zur Aufbewahrung der Geschosse verwendet wird (er muss separat erworben werden).\n\n**Geschosse**\n\n| Typ | Anzahl | Aufbewahrung | Gewicht | Kosten |\n| --- | --- | --- | --- | --- |\n| Bolzen | 20 | Behälter | 0,75 kg | 1 GM |\n| Munition (Feuerwaffe) | 10 | Beutel | 1 kg | 3 GM |\n| Munition (Schleuder) | 20 | Beutel | 0,75 kg | 4 KM |\n| Pfeile (Blasrohr) | 50 | Beutel | 0,5 kg | 1 GM |\n| Pfeile | 20 | Köcher | 0,5 kg | 1 GM |"
  },
  {
    "id": "2024:boesartige-waffe",
    "slug": "boesartige-waffe",
    "source": "srd521",
    "edition": "2024",
    "name": "Bösartige Waffe",
    "category": "weapon",
    "rarity": "rare",
    "variant": "beliebige einfache Waffe oder Kriegswaffe",
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "weaponDamageDice",
            "dice": "2W6",
            "damageType": null,
            "when": "thisWeapon"
          }
        }
      ],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Diese magische Waffe fügt jeder Kreatur, die sie trifft, zusätzlich 2W6 Schaden zu. Dieser zusätzliche Schaden ist von derselben Art wie der normale Schaden der Waffe."
  },
  {
    "id": "2024:brauereizubehoer",
    "slug": "brauereizubehoer",
    "source": "srd521",
    "edition": "2024",
    "name": "Brauereizubehör",
    "category": "tool",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 20,
      "coin": "gp"
    },
    "weight": 4.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Attribut:** Intelligenz Gewicht: 4,5 kg\n\n**Verwenden:** Ein vergiftetes Getränk erkennen (SG 15) oder Alkohol identifizieren (SG 10)\n\n**Herstellen:** Gegengift"
  },
  {
    "id": "2024:brechstange",
    "slug": "brechstange",
    "source": "srd521",
    "edition": "2024",
    "name": "Brechstange",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 2,
      "coin": "gp"
    },
    "weight": 2.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du eine Brechstange verwendest, bist du bei Stärkewürfen im Vorteil, bei denen sich die Hebelwirkung der Brechstange anwenden lässt."
  },
  {
    "id": "2024:brosche-des-abschirmens",
    "slug": "brosche-des-abschirmens",
    "source": "srd521",
    "edition": "2024",
    "name": "Brosche des Abschirmens",
    "category": "wondrous",
    "rarity": "uncommon",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "damageDefense",
            "defense": "resistance",
            "damageType": "force"
          }
        }
      ],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diese Brosche trägst, bist du gegen Energieschaden resistent und gegen Schaden durch den Zauber Magisches Geschoss immun."
  },
  {
    "id": "2024:brunnen-der-vielen-welten",
    "slug": "brunnen-der-vielen-welten",
    "source": "srd521",
    "edition": "2024",
    "name": "Brunnen der Vielen Welten",
    "category": "wondrous",
    "rarity": "legendary",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieses feine schwarze Tuch ist seidenweich und auf die Größe eines Taschentuchs zusammengefaltet. Ausgebreitet ist es ein kreisrund und hat einen Durchmesser von 1,8 Metern.\n\nDu kannst eine magische Aktion ausführen, um den Brunnen der Vielen Welten zu entfalten und auf einer festen Oberfläche zu platzieren. Dort bildet er ein rundes Zweiwegeportal mit einem Durchmesser von drei Metern, das in eine andere Welt oder auf eine andere Existenzebene führt. Jedes Mal, wenn mit dem Gegenstand ein Portal geöffnet wird, entscheidet der SL, wohin es führt. Das Portal bleibt geöffnet, bis eine Kreatur im Abstand von bis zu 1,5 Metern von ihm eine magische Aktion ausführt, um es zu schließen, indem sie das Tuch an den Rändern greift und zusammenfaltet.\n\nHat der Brunnen der Vielen Welten ein Portal geöffnet, so kann er dies erst nach 1W8 Stunden erneut tun."
  },
  {
    "id": "2024:brustplatte",
    "slug": "brustplatte",
    "source": "srd521",
    "edition": "2024",
    "name": "Brustplatte",
    "category": "armor",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 400,
      "coin": "gp"
    },
    "weight": 10,
    "bundle": 1,
    "weapon": null,
    "armor": {
      "type": "medium",
      "armorClass": 14,
      "strength": null,
      "stealthDisadvantage": false
    },
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": ""
  },
  {
    "id": "2024:buch",
    "slug": "buch",
    "source": "srd521",
    "edition": "2024",
    "name": "Buch",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 25,
      "coin": "gp"
    },
    "weight": 2.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Ein Buch enthält Belletristik oder Sachtexte. Wenn du ein korrektes Sachbuch zu einem Thema liest, erhältst du einen Bonus von +5 auf Intelligenzwürfe (Arkane Kunde, Geschichte, Naturkunde oder Religion) zu diesem Thema."
  },
  {
    "id": "2024:daemonenruestung",
    "slug": "daemonenruestung",
    "source": "srd521",
    "edition": "2024",
    "name": "Dämonenrüstung",
    "category": "armor",
    "rarity": "veryRare",
    "variant": "beliebige leichte, mittelschwere oder schwere Rüstung",
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": 1,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "rollMode",
            "scope": {
              "test": "attackRoll",
              "against": "demons"
            },
            "mode": "disadvantage"
          }
        },
        {
          "change": {
            "kind": "rollMode",
            "scope": {
              "test": "savingThrow",
              "against": "demons"
            },
            "mode": "disadvantage"
          }
        }
      ],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diese Rüstung trägst, erhältst du einen Bonus von +1 auf deine Rüstungsklasse, und du kannst Abyssisch verstehen und sprechen. Außerdem sorgen die klauenbewehrten Panzerhandschuhe der Rüstung dafür, dass deine waffenlosen Angriffe 1W8 Hiebschaden anstatt den üblichen Wuchtschaden bewirken, und du erhältst einen Bonus von +1 auf die Angriffs- und Schadenswürfe deiner waffenlosen Angriffe.\n\n**Fluch:** Wenn du diese verfluchte Rüstung angelegt hast, kannst du sie erst wieder ablegen, wenn du das Ziel des Zaubers Fluch brechen oder ähnlicher Magie wirst. Wenn du die Rüstung trägst, bist du bei Angriffswürfen gegen Dämonen sowie bei Rettungswürfen gegen ihre Zauber und Spezialfähigkeiten im Nachteil."
  },
  {
    "id": "2024:decke",
    "slug": "decke",
    "source": "srd521",
    "edition": "2024",
    "name": "Decke",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 5,
      "coin": "sp"
    },
    "weight": 1.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "rollMode",
            "scope": {
              "test": "savingThrow",
              "against": "extremeCold"
            },
            "mode": "advantage"
          }
        }
      ],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "In eine Decke gewickelt bist du bei Rettungswürfen gegen extreme Kälte (siehe „Werkzeugkasten fürs Spiel“) im Vorteil."
  },
  {
    "id": "2024:diadem-des-versengens",
    "slug": "diadem-des-versengens",
    "source": "srd521",
    "edition": "2024",
    "name": "Diadem des Versengens",
    "category": "wondrous",
    "rarity": "uncommon",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Sengender Strahl",
          "effect": {
            "kind": "spell",
            "spell": "Sengender Strahl",
            "attackBonus": 5
          },
          "cost": {
            "kind": "free"
          },
          "uses": {
            "count": 1,
            "recharge": "dawn"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du dieses Diadem trägst, kannst du damit den Zauber Sengender Strahl (+5 auf Treffer) wirken. Danach kannst du diesen Zauber erst ab dem nächsten Morgengrauen erneut mit dem Diadem wirken."
  },
  {
    "id": "2024:dieb-der-neun-leben",
    "slug": "dieb-der-neun-leben",
    "source": "srd521",
    "edition": "2024",
    "name": "Dieb der Neun Leben",
    "category": "weapon",
    "rarity": "veryRare",
    "variant": "beliebige einfache Waffe oder Kriegswaffe",
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": 2,
    "contents": [],
    "charges": {
      "maximum": 9,
      "recharge": null,
      "start": {
        "dice": "1W8+1"
      }
    },
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Lebensentzug",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Du erhältst einen Bonus von +2 auf Angriffs- und Schadenswürfe mit dieser magischen Waffe.\n\n**Lebensentzug:** Die Waffe hat 1W8+1 Ladungen. Wenn du mit ihr eine Kreatur angreifst, die weniger als 100 Trefferpunkte hat, und beim Angriffswurf eine 20 würfelst, muss die Kreatur einen SG-15-Konstitutionsrettungswurf bestehen, oder sie stirbt sofort, da das Schwert ihr die Lebenskraft entreißt. Konstrukte und Untote bestehen den Rettungswurf automatisch. Wenn die Kreatur getötet wird, verliert die Waffe eine Ladung. Hat sie keine Ladungen mehr, so verliert sie diese Eigenschaft."
  },
  {
    "id": "2024:diebeswerkzeug",
    "slug": "diebeswerkzeug",
    "source": "srd521",
    "edition": "2024",
    "name": "Diebeswerkzeug",
    "category": "tool",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 25,
      "coin": "gp"
    },
    "weight": 0.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Attribut:** Geschicklichkeit Gewicht: 0,5 kg\n\n**Verwenden:** Ein Schloss knacken (SG 15) oder eine Falle entschärfen (SG 15)"
  },
  {
    "id": "2024:dimensionsfesseln",
    "slug": "dimensionsfesseln",
    "source": "srd521",
    "edition": "2024",
    "name": "Dimensionsfesseln",
    "category": "wondrous",
    "rarity": "rare",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Du kannst diese Fesseln als Verwenden-Aktion einer kampfunfähigen Kreatur anlegen. Die Fesseln passen sich an kleine bis große Kreaturen an. Sie verhindern außerdem, dass die gefesselte Kreatur irgendeine Form von extradimensionaler Bewegung nutzen kann. Dazu gehören Teleportation und Reisen in eine andere Existenzebene. Die Fesseln hindern die Kreatur nicht daran, ein interdimensionales Portal zu durchqueren.\n\nDu und jede Kreatur, die du beim Anlegen der Fesseln bestimmst, könnt sie mit der Verwenden-Aktion entfernen. Die gefesselte Kreatur kann alle 30 Tage einmal einen SG-30-Stärkewurf (Athletik) ausführen. Bei einem Erfolg befreit sie sich und zerstört die Fesseln."
  },
  {
    "id": "2024:diplomatenausruestung",
    "slug": "diplomatenausruestung",
    "source": "srd521",
    "edition": "2024",
    "name": "Diplomatenausrüstung",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 39,
      "coin": "gp"
    },
    "weight": 19.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [
      {
        "slug": "behaelter-karten-oder-schriftrollen",
        "quantity": 2
      },
      {
        "slug": "kleidung-fein",
        "quantity": 1
      },
      {
        "slug": "lampe",
        "quantity": 1
      },
      {
        "slug": "oel",
        "quantity": 4
      },
      {
        "slug": "papier",
        "quantity": 5
      },
      {
        "slug": "parfuem",
        "quantity": 1
      },
      {
        "slug": "pergament",
        "quantity": 5
      },
      {
        "slug": "tinte",
        "quantity": 1
      },
      {
        "slug": "tintenfueller",
        "quantity": 5
      },
      {
        "slug": "truhe",
        "quantity": 1
      },
      {
        "slug": "zunderkaestchen",
        "quantity": 1
      }
    ],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Eine Diplomatenausrüstung enthält folgende Gegenstände: zwei Karten- oder Schriftrollenbehälter, feine Kleidung, Lampe, vier Flaschen Öl, fünf Bögen Papier, Parfüm, fünf Bögen Pergament, Tinte, fünf Tintenfüller, Truhe und Zunderkästchen."
  },
  {
    "id": "2024:dolch",
    "slug": "dolch",
    "source": "srd521",
    "edition": "2024",
    "name": "Dolch",
    "category": "weapon",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 2,
      "coin": "gp"
    },
    "weight": 0.5,
    "bundle": 1,
    "weapon": {
      "category": "simple",
      "kind": "melee",
      "damage": {
        "dice": "1W4",
        "type": "piercing"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [
        "finesse",
        "light",
        "thrown"
      ],
      "versatileDice": null,
      "range": {
        "normal": 6,
        "long": 18
      },
      "propertiesText": "Finesse, Leicht, Wurfwaffe (Reichweite 6/18)",
      "mastery": "Einkerben"
    },
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Finesse:** Wenn du mit Finesse-Waffen angreifst, hast du bei Angriffs- und Schadenswürfen die Wahl zwischen deinem Stärke- und deinem Geschicklichkeitsmodifikator. Du musst allerdings bei beiden Würfen denselben Modifikator verwenden.\n\n**Leicht:** Wenn du in deinem Zug die Angriffsaktion ausführst und mit einer leichten Waffe angreifst, kannst du später im selben Zug als Bonusaktion einen zusätzlichen Angriff ausführen. Dieser zusätzliche Angriff muss mit einer anderen leichten Waffe ausgeführt werden, und du kannst dem Schaden des zusätzlichen Angriffs nicht deinen Attributsmodifikator hinzufügen, sofern dieser Modifikator nicht negativ ist. Beispiel: Du kannst mit einem Kurzschwert in der einen Hand und einem Dolch in der anderen angreifen, indem du die Angriffsaktion und eine Bonusaktion ausführst. Du fügst dem Schadenswurf der Bonusaktion jedoch nicht deinen Stärke- oder Geschicklichkeitsmodifikator hinzu, sofern dieser Modifikator nicht negativ ist.\n\n**Wurfwaffe:** Waffen mit der Eigenschaft Wurfwaffe können geworfen werden, um Fernkampfangriffe auszuführen, und sie können als Teil des Angriffs gezogen werden. Wenn es sich um eine Nahkampfwaffe handelt, die du wirfst, verwendest du bei Angriffs- und Schadenswürfen den gleichen Attributsmodifikator wie bei Nahkampfangriffen mit der Waffe.\n\n**Meisterschaft – Einkerben:** Wenn du den zusätzlichen Angriff der Eigenschaft Leicht ausführst, kannst du dies als Teil der Angriffsaktion statt als Bonusaktion tun. Du kannst diesen zusätzlichen Angriff nur einmal pro Zug ausführen."
  },
  {
    "id": "2024:dolch-des-gifts",
    "slug": "dolch-des-gifts",
    "source": "srd521",
    "edition": "2024",
    "name": "Dolch des Gifts",
    "category": "weapon",
    "rarity": "rare",
    "variant": "Dolch",
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": 0.5,
    "weapon": {
      "category": "simple",
      "kind": "melee",
      "damage": {
        "dice": "1W4",
        "type": "piercing"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [
        "finesse",
        "light",
        "thrown"
      ],
      "versatileDice": null,
      "range": {
        "normal": 6,
        "long": 18
      },
      "propertiesText": "Finesse, Leicht, Wurfwaffe (Reichweite 6/18)",
      "mastery": "Einkerben"
    },
    "armor": null,
    "container": null,
    "bonus": 1,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Vergiften",
          "effect": {
            "kind": "actions",
            "actions": [
              {
                "kind": "effect",
                "targets": {
                  "allies": 1,
                  "perSlotAbove": 0,
                  "self": true
                },
                "duration": {
                  "concentration": false,
                  "rounds": 10
                },
                "changes": []
              }
            ]
          },
          "cost": {
            "kind": "free"
          },
          "uses": {
            "count": 1,
            "recharge": "dawn"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Du erhältst einen Bonus von +1 auf Angriffs- und Schadenswürfe, die du mit dieser magischen Waffe ausführst.\n\nDu kannst eine Bonusaktion ausführen, um die Klinge auf magische Art mit Gift zu überziehen.\n\nDas Gift bleibt wirksam, bis eine Minute vergangen ist oder eine Kreatur mit dieser Waffe getroffen wird. Diese Kreatur muss einen SG-15-Konstitutionsrettungswurf bestehen, oder sie erleidet 2W10 Giftschaden und ist eine Minute lang vergiftet. Wurde die Waffe verwendet, so kann sie erst ab dem nächsten Morgengrauen erneut auf diese Weise verwendet werden."
  },
  {
    "id": "2024:donnernder-zweihandknueppel",
    "slug": "donnernder-zweihandknueppel",
    "source": "srd521",
    "edition": "2024",
    "name": "Donnernder Zweihandknüppel",
    "category": "weapon",
    "rarity": "veryRare",
    "variant": "Zweihandknüppel",
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": 5,
    "weapon": {
      "category": "simple",
      "kind": "melee",
      "damage": {
        "dice": "1W8",
        "type": "bludgeoning"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [
        "twoHanded"
      ],
      "versatileDice": null,
      "range": null,
      "propertiesText": "Zweihändig",
      "mastery": "Stoßen"
    },
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "stat",
            "stat": "strength",
            "operation": "atLeast",
            "value": 20
          }
        },
        {
          "change": {
            "kind": "weaponDamageDice",
            "dice": "1W8",
            "damageType": "thunder",
            "when": "thisWeapon"
          }
        }
      ],
      "powers": [
        {
          "name": "Erdbeben",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "free"
          },
          "uses": {
            "count": 1,
            "recharge": "dawn"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du auf diese magische Waffe eingestimmt bist, steigt dein Stärkewert auf 20, sofern er nicht ohnehin 20 oder mehr beträgt. Die Waffe fügt jeder Kreatur, die sie trifft, zusätzlich 1W8 Schallschaden zu. Gegenständen, die nicht getragen oder gehalten werden, fügt sie zusätzlich 3W8 Schallschaden zu.\n\nSie hat folgende zusätzliche Eigenschaften:\n\n**Donnerschlag:** Du kannst als magische Aktion die Waffe gegen eine harte Oberfläche schlagen, um einen Donnerknall zu erzeugen, der bis zu 90 Meter weit zu hören ist. Außerdem erzeugst du einen Kegel von neun Metern aus donnernder Energie. Jede Kreatur im Kegel muss einen SG-15-Stärkerettungswurf bestehen, oder sie wird umgestoßen und hat den Zustand Liegend.\n\nNichtmagische Gegenstände im Kegel, die nicht getragen oder gehalten werden, erleiden 3W8 Schallschaden.\n\n**Erdbeben:** Du kannst als magische Aktion die Waffe auf den Boden schlagen, um im Radius von 15 Metern um den Aufschlagpunkt eine intensive seismische Störung zu erzeugen. In diesem Bereich erleiden Gebäude mit Bodenkontakt 50 Wuchtschaden, und jede Kreatur auf dem Boden muss einen SG-20-Geschicklichkeitsrettungswurf bestehen, oder sie wird umgestoßen und hat den Zustand Liegend. Wenn die Kreatur sich gerade konzentriert, muss sie einen SG-20-Konstitutionsrettungswurf bestehen oder ihre Konzentration wird unterbrochen. Außerdem kannst du bewirken, dass sich an einem beliebigen Ort im Bereich ein neun Meter tiefer, drei Meter breiter Erdspalt öffnet. Jede Kreatur auf einer Stelle, an der sich der Spalt öffnet, muss einen SG-20-Geschicklichkeitsrettungswurf ausführen. Misslingt der Wurf, so stürzt sie in den Spalt. Bei einem Erfolg bewegt sich die Kreatur mit dem Rand des Spalts. Alle Gebäude auf Stellen, an denen der Spalt sich öffnet, brechen zusammen und stürzen in den Spalt. Wurde diese Eigenschaft verwendet, so kann sie erst ab dem nächsten Morgengrauen erneut verwendet werden."
  },
  {
    "id": "2024:drachenschach",
    "slug": "drachenschach",
    "source": "srd521",
    "edition": "2024",
    "name": "Drachenschach",
    "category": "tool",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 1,
      "coin": "gp"
    },
    "weight": null,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Attribut:** Weisheit Gewicht: −\n\n**Verwenden:** Bestimmen, ob jemand mogelt (SG 10), oder das Spiel gewinnen (SG 20)\n\n**Varianten:** Drachenschach (1 GM), Drei-Drachen-Ante\n\n(1 GM), Spielkarten (5 SM), Würfel (1 SM)"
  },
  {
    "id": "2024:drachenschuppenpanzer",
    "slug": "drachenschuppenpanzer",
    "source": "srd521",
    "edition": "2024",
    "name": "Drachenschuppenpanzer",
    "category": "armor",
    "rarity": "veryRare",
    "variant": "Schuppenpanzer",
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": 22.5,
    "weapon": null,
    "armor": {
      "type": "medium",
      "armorClass": 14,
      "strength": null,
      "stealthDisadvantage": true
    },
    "container": null,
    "bonus": 1,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "rollMode",
            "scope": {
              "test": "savingThrow",
              "against": "dragonBreath"
            },
            "mode": "advantage"
          }
        }
      ],
      "powers": [
        {
          "name": "Drachen erspüren",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "free"
          },
          "uses": {
            "count": 1,
            "recharge": "dawn"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": [
        {
          "name": "Blau",
          "passive": [
            {
              "change": {
                "kind": "damageDefense",
                "defense": "resistance",
                "damageType": "lightning"
              }
            }
          ],
          "powers": []
        },
        {
          "name": "Bronze",
          "passive": [
            {
              "change": {
                "kind": "damageDefense",
                "defense": "resistance",
                "damageType": "lightning"
              }
            }
          ],
          "powers": []
        },
        {
          "name": "Gold",
          "passive": [
            {
              "change": {
                "kind": "damageDefense",
                "defense": "resistance",
                "damageType": "fire"
              }
            }
          ],
          "powers": []
        },
        {
          "name": "Grün",
          "passive": [
            {
              "change": {
                "kind": "damageDefense",
                "defense": "resistance",
                "damageType": "poison"
              }
            }
          ],
          "powers": []
        },
        {
          "name": "Kupfer",
          "passive": [
            {
              "change": {
                "kind": "damageDefense",
                "defense": "resistance",
                "damageType": "acid"
              }
            }
          ],
          "powers": []
        },
        {
          "name": "Messing",
          "passive": [
            {
              "change": {
                "kind": "damageDefense",
                "defense": "resistance",
                "damageType": "fire"
              }
            }
          ],
          "powers": []
        },
        {
          "name": "Rot",
          "passive": [
            {
              "change": {
                "kind": "damageDefense",
                "defense": "resistance",
                "damageType": "fire"
              }
            }
          ],
          "powers": []
        },
        {
          "name": "Schwarz",
          "passive": [
            {
              "change": {
                "kind": "damageDefense",
                "defense": "resistance",
                "damageType": "acid"
              }
            }
          ],
          "powers": []
        },
        {
          "name": "Silber",
          "passive": [
            {
              "change": {
                "kind": "damageDefense",
                "defense": "resistance",
                "damageType": "cold"
              }
            }
          ],
          "powers": []
        },
        {
          "name": "Weiß",
          "passive": [
            {
              "change": {
                "kind": "damageDefense",
                "defense": "resistance",
                "damageType": "cold"
              }
            }
          ],
          "powers": []
        }
      ]
    },
    "description": "Ein Drachenschuppenpanzer besteht aus den Schuppen einer bestimmten Drachenart. Manchmal sammeln Drachen ihre abgeworfenen Schuppen und schenken sie Humanoiden. In anderen Fällen machen Jäger die Haut eines toten Drachen sorgsam haltbar. Unabhängig von ihrer Herkunft sind Drachenschuppenpanzer extrem wertvoll.\n\nWenn du diese Rüstung trägst, erhältst du einen Bonus von +1 auf deine RK, bist bei Rettungswürfen gegen die Odemwaffen von Drachen im Vorteil und gegen eine Schadensart resistent. Die Schadensart hängt von der Drachenart ab, von der die Schuppen stammen (siehe Tabelle).\n\nAußerdem kannst du dich als magische Aktion konzentrieren und die Entfernung und Richtung des nächsten Drachen im Abstand von bis zu 48 Kilometern von dir erspüren, dessen Art zu den Drachenschuppen deines Panzers passt. Diese Aktion kann erst ab dem nächsten Morgengrauen erneut verwendet werden.\n\n| Drache | Resistenz | Drache | Resistenz |\n| --- | --- | --- | --- |\n| Blau | Blitz | Messing | Feuer |\n| Bronze | Blitz | Rot | Feuer |\n| Gold | Feuer | Schwarz | Säure |\n| Grün | Gift | Silber | Kälte |\n| Kupfer | Säure | Weiß | Kälte |"
  },
  {
    "id": "2024:drachentoeter",
    "slug": "drachentoeter",
    "source": "srd521",
    "edition": "2024",
    "name": "Drachentöter",
    "category": "weapon",
    "rarity": "rare",
    "variant": "beliebige einfache Waffe oder Kriegswaffe",
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": 1,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "weaponDamageDice",
            "dice": "3W6",
            "damageType": null,
            "when": "thisWeapon",
            "against": "dragons"
          }
        }
      ],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Du erhältst einen Bonus von +1 auf Angriffs- und Schadenswürfe, die du mit dieser magischen Waffe ausführst.\n\nDie Waffe bewirkt zusätzlich 3W6 Schaden nach Art der Waffe, wenn das Ziel ein Drache ist."
  },
  {
    "id": "2024:drei-drachen-ante",
    "slug": "drei-drachen-ante",
    "source": "srd521",
    "edition": "2024",
    "name": "Drei-Drachen-Ante",
    "category": "tool",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 1,
      "coin": "gp"
    },
    "weight": null,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Attribut:** Weisheit Gewicht: −\n\n**Verwenden:** Bestimmen, ob jemand mogelt (SG 10), oder das Spiel gewinnen (SG 20)\n\n**Varianten:** Drachenschach (1 GM), Drei-Drachen-Ante\n\n(1 GM), Spielkarten (5 SM), Würfel (1 SM)"
  },
  {
    "id": "2024:dreizack",
    "slug": "dreizack",
    "source": "srd521",
    "edition": "2024",
    "name": "Dreizack",
    "category": "weapon",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 5,
      "coin": "gp"
    },
    "weight": 2,
    "bundle": 1,
    "weapon": {
      "category": "martial",
      "kind": "melee",
      "damage": {
        "dice": "1W8",
        "type": "piercing"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [
        "versatile",
        "thrown"
      ],
      "versatileDice": "1W10",
      "range": {
        "normal": 6,
        "long": 18
      },
      "propertiesText": "Vielseitig (1W10), Wurfwaffe (Reichweite 6/18)",
      "mastery": "Umstoßen"
    },
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Vielseitig:** Waffen mit der Eigenschaft Vielseitig können mit einer Hand oder mit zwei Händen geführt werden. Mit der Eigenschaft wird ein Schadenswert in Klammern genannt. Diesen Schaden bewirkt die Waffe, wenn sie mit zwei Händen geführt wird, um einen Nahkampfangriff auszuführen.\n\n**Wurfwaffe:** Waffen mit der Eigenschaft Wurfwaffe können geworfen werden, um Fernkampfangriffe auszuführen, und sie können als Teil des Angriffs gezogen werden. Wenn es sich um eine Nahkampfwaffe handelt, die du wirfst, verwendest du bei Angriffs- und Schadenswürfen den gleichen Attributsmodifikator wie bei Nahkampfangriffen mit der Waffe.\n\n**Meisterschaft – Umstoßen:** Wenn du eine Kreatur mit dieser Waffe triffst, kannst du sie zu einem Konstitutionsrettungswurf (SG 8 plus Attributsmodifikator für den Angriffswurf plus dein Übungsbonus) zwingen. Misslingt der Wurf, so wird die Kreatur umgestoßen und hat den Zustand Liegend."
  },
  {
    "id": "2024:dreizack-der-fischherrschaft",
    "slug": "dreizack-der-fischherrschaft",
    "source": "srd521",
    "edition": "2024",
    "name": "Dreizack der Fischherrschaft",
    "category": "weapon",
    "rarity": "uncommon",
    "variant": "Dreizack",
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": 2,
    "weapon": {
      "category": "martial",
      "kind": "melee",
      "damage": {
        "dice": "1W8",
        "type": "piercing"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [
        "versatile",
        "thrown"
      ],
      "versatileDice": "1W10",
      "range": {
        "normal": 6,
        "long": 18
      },
      "propertiesText": "Vielseitig (1W10), Wurfwaffe (Reichweite 6/18)",
      "mastery": "Umstoßen"
    },
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 3,
      "recharge": {
        "on": "dawn",
        "amount": {
          "dice": "1W3"
        }
      },
      "start": "full"
    },
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Tier beherrschen",
          "effect": {
            "kind": "spell",
            "spell": "Tier beherrschen",
            "saveDc": 15
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Diese magische Waffe hat drei Ladungen und erhält täglich im Morgengrauen 1W3 verbrauchte Ladungen zurück. Wenn du sie trägst, kannst du eine Ladung verbrauchen, um Tier beherrschen (Rettungswurf-SG 15) mit der Waffe auf ein Tier zu wirken, das über eine Schwimmbewegungsrate verfügt."
  },
  {
    "id": "2024:druidischer-fokus-holzstab",
    "slug": "druidischer-fokus-holzstab",
    "source": "srd521",
    "edition": "2024",
    "name": "Druidischer Fokus (Holzstab)",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 5,
      "coin": "gp"
    },
    "weight": 2,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Ein Druidischer Fokus hat eine der Formen, die in der Tabelle „Druidische Fokusse“ aufgeführt sind. Er ist mit Schnitzereien, Bändern oder Malereien versehen, um Urmagie zu kanalisieren. Ein Druide oder Waldläufer kann einen solchen Gegenstand als Zauberfokus verwenden.\n\n**Druidische Fokusse**\n\n| Fokus | Gewicht | Kosten |\n| --- | --- | --- |\n| Holzstab (auch Kampfstab) | 2 kg | 5 GM |\n| Mistelzweig | − | 1 GM |\n| Zauberstab aus Eibe | 0,5 kg | 10 GM |"
  },
  {
    "id": "2024:druidischer-fokus-mistelzweig",
    "slug": "druidischer-fokus-mistelzweig",
    "source": "srd521",
    "edition": "2024",
    "name": "Druidischer Fokus (Mistelzweig)",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 1,
      "coin": "gp"
    },
    "weight": null,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Ein Druidischer Fokus hat eine der Formen, die in der Tabelle „Druidische Fokusse“ aufgeführt sind. Er ist mit Schnitzereien, Bändern oder Malereien versehen, um Urmagie zu kanalisieren. Ein Druide oder Waldläufer kann einen solchen Gegenstand als Zauberfokus verwenden.\n\n**Druidische Fokusse**\n\n| Fokus | Gewicht | Kosten |\n| --- | --- | --- |\n| Holzstab (auch Kampfstab) | 2 kg | 5 GM |\n| Mistelzweig | − | 1 GM |\n| Zauberstab aus Eibe | 0,5 kg | 10 GM |"
  },
  {
    "id": "2024:druidischer-fokus-zauberstab-aus-eibe",
    "slug": "druidischer-fokus-zauberstab-aus-eibe",
    "source": "srd521",
    "edition": "2024",
    "name": "Druidischer Fokus (Zauberstab aus Eibe)",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 10,
      "coin": "gp"
    },
    "weight": 0.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Ein Druidischer Fokus hat eine der Formen, die in der Tabelle „Druidische Fokusse“ aufgeführt sind. Er ist mit Schnitzereien, Bändern oder Malereien versehen, um Urmagie zu kanalisieren. Ein Druide oder Waldläufer kann einen solchen Gegenstand als Zauberfokus verwenden.\n\n**Druidische Fokusse**\n\n| Fokus | Gewicht | Kosten |\n| --- | --- | --- |\n| Holzstab (auch Kampfstab) | 2 kg | 5 GM |\n| Mistelzweig | − | 1 GM |\n| Zauberstab aus Eibe | 0,5 kg | 10 GM |"
  },
  {
    "id": "2024:dudelsack",
    "slug": "dudelsack",
    "source": "srd521",
    "edition": "2024",
    "name": "Dudelsack",
    "category": "tool",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 30,
      "coin": "gp"
    },
    "weight": 3,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Attribut:** Charisma Gewicht: Variiert\n\n**Verwenden:** Eine bekannte Melodie spielen (SG 10) oder eine Melodie improvisieren (SG 15)\n\n**Varianten:** Dudelsack (30 GM, 3 kg),\n\nFlöte (2 GM, 0,5 kg), Gambe (30 GM, 0,5 kg), Hackbrett (25 GM, 5 kg), Horn (3 GM, 1 kg), Laute (35 GM, 1 kg), Leier (30 GM, 1 kg), Panflöte (12 GM, 1 kg), Schalmei (2 GM, 0,5 kg),\n\nTrommel (6 GM, 1,5 kg)"
  },
  {
    "id": "2024:edelstein-der-helligkeit",
    "slug": "edelstein-der-helligkeit",
    "source": "srd521",
    "edition": "2024",
    "name": "Edelstein der Helligkeit",
    "category": "wondrous",
    "rarity": "uncommon",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 50,
      "recharge": null,
      "start": "full"
    },
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Strahl",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        },
        {
          "name": "Kegel",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "charges",
            "amount": 5
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieser Edelstein hat 50 Ladungen. Wenn du ihn hältst, kannst du eine magische Aktion ausführen und eines von drei Befehlswörtern aussprechen, um einen der folgenden Effekte zu bewirken:\n\n**Erstes Befehlswort:** Der Edelstein spendet in einem Radius von neun Metern helles Licht und in einem Radius von weiteren neun Metern dämmriges Licht. Dieser Effekt verbraucht keine Ladung. Er hält an, bis du eine Bonusaktion ausführst, um das Befehlswort erneut auszusprechen, oder bis du einen anderen Effekt des Edelsteins verwendest.\n\n**Zweites Befehlswort:** Du verbrauchst eine Ladung, damit der Edelstein einen blendenden Lichtstrahl auf eine Kreatur im Abstand von bis zu 18 Metern von dir schießt, die du sehen kannst. Die Kreatur muss einen SG-15-Konstitutionsrettungswurf bestehen, oder sie ist eine Minute lang blind.\n\nSie wiederholt den Rettungswurf am Ende jedes ihrer Züge. Bei einem Erfolg endet der Effekt bei ihr.\n\n**Drittes Befehlswort:** Du verbrauchst fünf Ladungen, damit der Edelstein in einem Kegel von neun Metern intensives Licht spendet. Jede Kreatur im Kegel führt einen Rettungswurf aus, als wäre sie Ziel des Lichtstrahls vom zweiten Befehlswort.\n\nWenn alle Ladungen verbraucht wurden, wird der Edelstein zu einem nichtmagischen Juwel im Wert von 50 GM."
  },
  {
    "id": "2024:edelstein-des-sehens",
    "slug": "edelstein-des-sehens",
    "source": "srd521",
    "edition": "2024",
    "name": "Edelstein des Sehens",
    "category": "wondrous",
    "rarity": "rare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 3,
      "recharge": {
        "on": "dawn",
        "amount": {
          "dice": "1W3"
        }
      },
      "start": "full"
    },
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Hindurchsehen",
          "effect": {
            "kind": "actions",
            "actions": [
              {
                "kind": "effect",
                "targets": {
                  "allies": 1,
                  "perSlotAbove": 0,
                  "self": true
                },
                "duration": {
                  "concentration": false,
                  "rounds": 100
                },
                "changes": [
                  {
                    "kind": "sense",
                    "sense": "truesight",
                    "value": 36
                  }
                ]
              }
            ]
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieser Edelstein hat drei Ladungen. Du kannst als magische Aktion eine Ladung verbrauchen. In den nächsten zehn Minuten hast du Wahrer Blick mit einer Reichweite von 36 Metern, wenn du durch den Edelstein blickst.\n\nDer Edelstein erhält täglich im Morgengrauen 1W3 verbrauchte Ladungen zurück."
  },
  {
    "id": "2024:effizienter-koecher",
    "slug": "effizienter-koecher",
    "source": "srd521",
    "edition": "2024",
    "name": "Effizienter Köcher",
    "category": "wondrous",
    "rarity": "uncommon",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": 1,
    "weapon": null,
    "armor": null,
    "container": {
      "capacity": null,
      "weightless": true
    },
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieser Köcher hat drei Fächer, die jeweils mit einem extradimensionalen Raum verbunden sind. So kann der Köcher zahlreiche Gegenstände fassen, ohne jemals mehr als ein Kilogramm zu wiegen.\n\nDas kürzeste Fach fasst bis zu 60 Pfeile, Bolzen oder ähnliche Gegenstände. Ins mittlere Fach passen bis zu 18 Wurfspeere oder ähnliche Gegenstände. Das längste Fach bietet genug Platz für sechs lange Gegenstände wie Bögen, Kampfstäbe oder Speere.\n\nDu kannst einen Gegenstand wie aus einem normalen Köcher oder einer normalen Scheide aus dem Köcher herausziehen."
  },
  {
    "id": "2024:eimer",
    "slug": "eimer",
    "source": "srd521",
    "edition": "2024",
    "name": "Eimer",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 5,
      "coin": "cp"
    },
    "weight": 1,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Ein Eimer fasst bis zu 14 Liter."
  },
  {
    "id": "2024:einbrecherausruestung",
    "slug": "einbrecherausruestung",
    "source": "srd521",
    "edition": "2024",
    "name": "Einbrecherausrüstung",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 16,
      "coin": "gp"
    },
    "weight": 21,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [
      {
        "slug": "rucksack",
        "quantity": 1
      },
      {
        "slug": "laterne-abdeckbar",
        "quantity": 1
      },
      {
        "slug": "brechstange",
        "quantity": 1
      },
      {
        "slug": "glocke",
        "quantity": 1
      },
      {
        "slug": "kerze",
        "quantity": 10
      },
      {
        "slug": "metallkuegelchen",
        "quantity": 1
      },
      {
        "slug": "oel",
        "quantity": 7
      },
      {
        "slug": "seil",
        "quantity": 1
      },
      {
        "slug": "rationen",
        "quantity": 5
      },
      {
        "slug": "trinkschlauch",
        "quantity": 1
      },
      {
        "slug": "zunderkaestchen",
        "quantity": 1
      }
    ],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Eine Einbrecherausrüstung enthält folgende Gegenstände: Abdeckbare Laterne, Brechstange, Glocke, zehn Kerzen, Metallkügelchen, sieben Flaschen Öl, Rucksack, Seil, fünf Tagesrationen, Trinkschlauch und Zunderkästchen."
  },
  {
    "id": "2024:eisenbaender",
    "slug": "eisenbaender",
    "source": "srd521",
    "edition": "2024",
    "name": "Eisenbänder",
    "category": "wondrous",
    "rarity": "rare",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Werfen",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "free"
          },
          "uses": {
            "count": 1,
            "recharge": "dawn"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Diese rostige Eisenkugel hat einen Durchmesser von 7,5 Zentimetern und wiegt 0,5 Kilogramm. Du kannst eine magische Aktion ausführen, um die Kugel auf eine Kreatur von höchstens riesiger Größe im Abstand von bis zu 18 Metern von dir zu werfen, die du sehen kannst. Während die Kugel in der Luft ist, öffnet sie sich zu einem Gewirr aus Metallbändern.\n\nFühre einen Fernkampfangriff aus, bei dem der Angriffsbonus deinem Geschicklichkeitsmodifikator plus deinem Übungsbonus entspricht. Bei einem Treffer ist das Ziel festgesetzt, bis du eine Bonusaktion ausführst, um ihre Freilassung zu befehlen.\n\nDies oder ein fehlgeschlagener Angriff führt dazu, dass die Bänder sich wieder zu einer Kugel zusammenziehen.\n\nEine Kreatur, die die Eisenbänder berühren kann (auch die festgesetzte), kann eine Aktion und einen SG-20-Stärkewurf (Athletik) ausführen, um die Bänder zu sprengen. Bei einem Erfolg wird der Gegenstand zerstört, und die festgesetzte Kreatur wird befreit. Misslingt der Wurf, so misslingen automatisch alle weiteren Versuche der Kreatur in den nächsten 24 Stunden.\n\nWurden die Bänder verwendet, so können sie erst ab dem nächsten Morgengrauen erneut verwendet werden."
  },
  {
    "id": "2024:eiserne-flasche",
    "slug": "eiserne-flasche",
    "source": "srd521",
    "edition": "2024",
    "name": "Eiserne Flasche",
    "category": "wondrous",
    "rarity": "legendary",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diese eiserne Flasche mit Messingstopfen hältst, kannst du eine magische Aktion ausführen, um auf eine Kreatur im Abstand von bis zu 18 Metern von dir zu zielen, die du sehen kannst. Ist die Flasche leer, und das Ziel stammt von einer anderen Existenzebene als deiner aktuellen, so muss es einen SG-17-Weisheitsrettungswurf bestehen, oder es wird in der Flasche gefangen. Wenn das Ziel bereits in der Flasche gefangen wurde, ist es bei dem Rettungswurf im Vorteil. Wenn die Kreatur in der Flasche gefangen ist, bleibt sie darin, bis sie wieder freigelassen wird. Die Flasche kann jeweils nur eine Kreatur gleichzeitig aufnehmen. Eine in der Flasche gefangene Kreatur muss weder atmen, essen oder trinken, noch altert sie.\n\nDu kannst eine magische Aktion ausführen, um den Stopfen der Flasche zu entfernen und die Kreatur freizulassen. Diese gehorcht eine Stunde lang deinen Befehlen, die sie auch dann versteht, wenn sie die Sprache nicht kennt, in der sie erteilt werden. Wenn du ihr keine Befehle gibst oder ihr einen Befehl erteilst, der sie wahrscheinlich töten würde, verteidigt sie sich, führt aber ansonsten keine Aktionen aus. Am Ende der Wirkungsdauer verhält sich die Kreatur so, wie es ihrer normalen Veranlagung und Gesinnung entspricht.\n\nDer Zauber Identifizieren offenbart, dass die Flasche eine Kreatur enthält. Um welchen Kreaturentyp es sich handelt, ist nur durch Öffnen der Flasche zu erfahren. Eine gerade entdeckte Eiserne Flasche kann bereits eine vom SL gewählte oder zufällig bestimmte Kreatur enthalten."
  },
  {
    "id": "2024:elementarer-edelstein",
    "slug": "elementarer-edelstein",
    "source": "srd521",
    "edition": "2024",
    "name": "Elementarer Edelstein",
    "category": "wondrous",
    "rarity": "uncommon",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": [
        {
          "name": "Gelber Diamant",
          "passive": [],
          "powers": [
            {
              "name": "Zerbrechen",
              "effect": {
                "kind": "actions",
                "actions": [
                  {
                    "kind": "summon",
                    "creatures": [
                      "Erdelementar"
                    ],
                    "count": 1,
                    "exclusive": true
                  }
                ]
              },
              "cost": {
                "kind": "consume"
              }
            }
          ]
        },
        {
          "name": "Roter Korund",
          "passive": [],
          "powers": [
            {
              "name": "Zerbrechen",
              "effect": {
                "kind": "actions",
                "actions": [
                  {
                    "kind": "summon",
                    "creatures": [
                      "Feuerelementar"
                    ],
                    "count": 1,
                    "exclusive": true
                  }
                ]
              },
              "cost": {
                "kind": "consume"
              }
            }
          ]
        },
        {
          "name": "Blauer Saphir",
          "passive": [],
          "powers": [
            {
              "name": "Zerbrechen",
              "effect": {
                "kind": "actions",
                "actions": [
                  {
                    "kind": "summon",
                    "creatures": [
                      "Luftelementar"
                    ],
                    "count": 1,
                    "exclusive": true
                  }
                ]
              },
              "cost": {
                "kind": "consume"
              }
            }
          ]
        },
        {
          "name": "Smaragd",
          "passive": [],
          "powers": [
            {
              "name": "Zerbrechen",
              "effect": {
                "kind": "actions",
                "actions": [
                  {
                    "kind": "summon",
                    "creatures": [
                      "Wasserelementar"
                    ],
                    "count": 1,
                    "exclusive": true
                  }
                ]
              },
              "cost": {
                "kind": "consume"
              }
            }
          ]
        }
      ]
    },
    "description": "Dieser Edelstein enthält eine Spur von Elementarenergie. Wenn du eine Verwenden-Aktion ausführst, um den Edelstein zu zerbrechen, wird ein Elementar beschworen (Wertekasten siehe „Monster“), und der Edelstein ist nicht mehr magisch. Der Elementar erscheint in einem freien Bereich so nahe wie möglich beim zerbrochenen Edelstein. Er versteht deine Sprachen, gehorcht deinen Befehlen und ist bei deinem Initiativewert unmittelbar nach dir am Zug. Der Elementar verschwindet, wenn eine Stunde vergangen ist, er stirbt oder du ihn als Bonusaktion verwirfst. Die Art des Edelsteins bestimmt den Elementar, wie in der folgenden Tabelle dargestellt:\n\n| Edelstein | Beschworener Elementar |\n| --- | --- |\n| Blauer Saphir | Luftelementar |\n| Gelber Diamant | Erdelementar |\n| Roter Korund | Feuerelementar |\n| Smaragd | Wasserelementar |"
  },
  {
    "id": "2024:elfenruestung",
    "slug": "elfenruestung",
    "source": "srd521",
    "edition": "2024",
    "name": "Elfenrüstung",
    "category": "armor",
    "rarity": "rare",
    "variant": "Kettenhemd oder Kettenpanzer",
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": 1,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diese Rüstung trägst, erhältst du einen Bonus von +1 auf deine Rüstungsklasse. Außerdem bist du vertraut mit dieser Rüstung, auch wenn du keine Vertrautheit mit mittelschweren oder schweren Rüstungen hast."
  },
  {
    "id": "2024:elixier-der-gesundheit",
    "slug": "elixier-der-gesundheit",
    "source": "srd521",
    "edition": "2024",
    "name": "Elixier der Gesundheit",
    "category": "potion",
    "rarity": "rare",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Trinken",
          "effect": {
            "kind": "actions",
            "actions": [
              {
                "kind": "removeConditions",
                "targets": {
                  "allies": 1,
                  "perSlotAbove": 0
                },
                "conditions": [
                  "blinded",
                  "paralyzed",
                  "deafened",
                  "poisoned"
                ],
                "pick": "all"
              }
            ]
          },
          "cost": {
            "kind": "consume"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Trank zu dir nimmst, wirst du von allen magischen Krankheiten geheilt. Außerdem enden die folgenden Zustände bei dir: Blind, Gelähmt, Taub und Vergiftet.\n\nIn der klaren roten Flüssigkeit wirbeln kleine Lichtbläschen."
  },
  {
    "id": "2024:energiebogen",
    "slug": "energiebogen",
    "source": "srd521",
    "edition": "2024",
    "name": "Energiebogen",
    "category": "weapon",
    "rarity": "veryRare",
    "variant": "Kurzbogen oder Langbogen",
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": 1,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Du erhältst einen Bonus von +1 auf Angriffs- und Schadenswürfe mit dieser magischen Waffe, die keine Bogensehne aufweist. Wann immer du den Arm zurückziehst, als würdest du den Bogen spannen, erscheint ein schussbereit angelegter Pfeil aus goldener Energie. Ein Pfeil dieser Waffe bewirkt bei einem Treffer Energie- statt Stichschaden. Wenn er sein Ziel getroffen oder verfehlt hat, verschwindet er. Ehe der Pfeil verschwindet, spendet er in einem Radius von sechs Metern helles Licht und in einem Radius von weiteren sechs Metern dämmriges Licht.\n\nDiese Waffe hat folgende zusätzliche Eigenschaften:\n\n**Energieleiter:** Du kannst als magische Aktion mit dieser Waffe eine Serie von Energiepfeilen auf eine Wand im Abstand von bis zu 18 Metern von dir schießen. Die Pfeile werden zu leuchtenden Sprossen, die eine bis zu 18 Meter lange magische Leiter an der Wand bilden. Die Leiter bleibt eine Minute lang bestehen und verschwindet dann.\n\n**Pfeil des Festsetzens:** Wann immer du mit dieser Waffe einen Fernkampfangriff gegen eine Kreatur ausführst, kannst du versuchen, das Ziel festzusetzen, statt ihm Schaden zuzufügen. Wenn der Pfeil trifft, muss das Ziel einen SG-15-Stärkerettungswurf bestehen, oder es ist eine Minute lang festgesetzt. Als Aktion kann eine vom Pfeil festgesetzte Kreatur einen SG-20-Stärkewurf (Athletik) ausführen, um sich zu befreien. Bei einem Erfolg endet der Effekt bei ihr.\n\n**Pfeil des Transports:** Du kannst als magische Aktion einen Energiepfeil von dieser Waffe auf ein Ziel im Abstand von bis zu 18 Metern von dir schießen, das du sehen kannst. Das Ziel kann entweder eine bereitwillige Kreatur von höchstens mittelgroßer Größe oder ein Gegenstand sein, der nicht getragen oder gehalten wird, sofern er klein genug ist, um in einen Würfel von 1,5 Metern Kantenlänge zu passen. Der Pfeil teleportiert das Ziel in einen freien Bereich im Abstand von bis zu drei Metern von dir, den du sehen kannst."
  },
  {
    "id": "2024:entdeckerausruestung",
    "slug": "entdeckerausruestung",
    "source": "srd521",
    "edition": "2024",
    "name": "Entdeckerausrüstung",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 10,
      "coin": "gp"
    },
    "weight": 27.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [
      {
        "slug": "rucksack",
        "quantity": 1
      },
      {
        "slug": "fackel",
        "quantity": 10
      },
      {
        "slug": "oel",
        "quantity": 2
      },
      {
        "slug": "schlafsack",
        "quantity": 1
      },
      {
        "slug": "seil",
        "quantity": 1
      },
      {
        "slug": "rationen",
        "quantity": 10
      },
      {
        "slug": "trinkschlauch",
        "quantity": 1
      },
      {
        "slug": "zunderkaestchen",
        "quantity": 1
      }
    ],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Eine Entdeckerausrüstung enthält folgende Gegenstände: zehn Fackeln, zwei Flaschen Öl, Rucksack, Schlafsack, Seil, zehn Tagesrationen, Trinkschlauch und Zunderkästchen."
  },
  {
    "id": "2024:enterhaken",
    "slug": "enterhaken",
    "source": "srd521",
    "edition": "2024",
    "name": "Enterhaken",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 2,
      "coin": "gp"
    },
    "weight": 2,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Als Verwenden-Aktion kannst du den Enterhaken nach einer Reling, einem Sims oder einem anderen geeigneten Gegenstand im Abstand von bis zu 15 Metern von dir werfen. Er greift, wenn du einen SG-13-Geschicklichkeitswurf (Akrobatik) bestehst. Wenn du ein Seil am Haken befestigt hast, kannst du daran hochklettern."
  },
  {
    "id": "2024:ewiger-leim",
    "slug": "ewiger-leim",
    "source": "srd521",
    "edition": "2024",
    "name": "Ewiger Leim",
    "category": "wondrous",
    "rarity": "legendary",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Diese zähflüssige weiße Substanz kann zwei Gegenstände dauerhaft miteinander verkleben.\n\nSie muss in einem Behälter aufbewahrt werden, der innen mit Öl der Glätte bestrichen wurde. Wenn ein Behälter mit Ewigem Leim gefunden wird, enthält er (1W6+1) × 30 Milliliter Leim.\n\n30 Milliliter Leim reichen aus, um ein Quadrat mit 0,3 Metern Kantenlänge zu bedecken. Es erfordert eine Verwenden-Aktion, 30 Milliliter Ewigen Leim anzuwenden. Der Leim bindet nach einer Minute ab. Danach kann die Klebeverbindung nur mit Universellem Lösungsmittel, mit Öl der Körperlosigkeit oder mit dem Zauber Wunsch gelöst werden."
  },
  {
    "id": "2024:fackel",
    "slug": "fackel",
    "source": "srd521",
    "edition": "2024",
    "name": "Fackel",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 1,
      "coin": "cp"
    },
    "weight": 0.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Eine Fackel brennt eine Stunde lang. Sie spendet in einem Radius von sechs Metern helles Licht und in einem Radius von weiteren sechs Metern dämmriges Licht. Mithilfe der Angriffsaktion kannst du mit der Fackel angreifen, wobei du sie als einfache Nahkampfwaffe verwendest. Bei einem Treffer erleidet das Ziel 1 Feuerschaden."
  },
  {
    "id": "2024:faelscherausruestung",
    "slug": "faelscherausruestung",
    "source": "srd521",
    "edition": "2024",
    "name": "Fälscherausrüstung",
    "category": "tool",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 15,
      "coin": "gp"
    },
    "weight": 2.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Attribut:** Geschicklichkeit Gewicht: 2,5 kg\n\n**Verwenden:** Höchstens zehn Wörter in der Handschrift eines anderen verfassen (SG 15) oder ein Wachssiegel duplizieren (SG 20)"
  },
  {
    "id": "2024:faltboot",
    "slug": "faltboot",
    "source": "srd521",
    "edition": "2024",
    "name": "Faltboot",
    "category": "wondrous",
    "rarity": "rare",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieser Gegenstand sieht zunächst aus wie eine 30 Zentimeter lange, 15 Zentimeter breite und 15 Zentimeter hohe Holzkiste. Die Kiste wiegt zwei Kilogramm und schwimmt auf Wasser.\n\nSie kann geöffnet werden, um Gegenstände darin zu verstauen. Es gibt außerdem drei Befehlswörter, die auszusprechen jeweils eine magische Aktion erfordert:\n\n**Erstes Befehlswort:** Die Kiste entfaltet sich zu einem Ruderboot.\n\n**Zweites Befehlswort:** Die Kiste entfaltet sich zu einem Kielboot.\n\n**Drittes Befehlswort:** Das Faltboot faltet sich wieder zu einer Kiste zusammen, sofern sich keine Kreaturen an Bord befinden. Alle Gegenstände im Boot, die nicht in die Kiste passen, bleiben außerhalb der Kiste zurück. Alle Gegenstände im Boot, die in die Kiste passen, verbleiben in der Kiste.\n\nWenn die Kiste zu einem Boot wird, wiegt sie so viel wie ein normales Boot dieser Größe, und alles, was in der Kiste verstaut wurde, liegt im Boot.\n\nUnter „Ausrüstung“ findest du die Spielwerte für das Ruderboot und das Kielboot. Wenn die Trefferpunkte eines der Boote auf 0 sinken, wird das Faltboot zerstört."
  },
  {
    "id": "2024:fass",
    "slug": "fass",
    "source": "srd521",
    "edition": "2024",
    "name": "Fass",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 2,
      "coin": "gp"
    },
    "weight": 35,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Ein Fass bietet ein Volumen von 112 Litern und kann Flüssigkeiten oder trockene Güter fassen."
  },
  {
    "id": "2024:federfigur",
    "slug": "federfigur",
    "source": "srd521",
    "edition": "2024",
    "name": "Federfigur",
    "category": "wondrous",
    "rarity": "varies",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieser Gegenstand sieht wie eine Feder aus.\n\nEs gibt verschiedene Federfiguren, die jeweils einen eigenen einmaligen Effekt haben. Der SL wählt die Art der Feder aus oder bestimmt sie zufällig, indem er anhand der Tabelle „Federn“ würfelt. Die Art der Feder bestimmt ihre Seltenheit.\n\n**Anker (ungewöhnlich):** Du kannst eine magische Aktion ausführen, um ein Boot oder ein Schiff mit der Feder zu berühren. In den nächsten 24 Stunden kann das Gefährt durch nichts und niemanden bewegt werden. Wenn die Feder das Gefährt erneut berührt, endet der Effekt, und die Feder verschwindet.\n\n**Baum (ungewöhnlich):** Diese Feder kannst du nur im Freien verwenden. Du kannst eine magische Aktion ausführen, um einen freien Bereich auf dem Boden mit ihr zu berühren. Dann verschwindet die Feder, und an ihrer Stelle erscheint eine nichtmagische Eiche. Der Baum ist 18 Meter hoch. Sein Stamm hat einen Durchmesser von 1,5 Metern, und die Krone erreicht einen Durchmesser von sechs Metern.\n\n**Fächer (ungewöhnlich):** Wenn du dich auf einem Boot oder Schiff befindest, kannst du eine magische Aktion ausführen und die Feder bis zu drei Meter hoch in die Luft werfen. Die Feder verschwindet, und an ihrer Stelle erscheint ein riesiger Fächer. Dieser schwebt und erzeugt einen starken Wind, welcher die Segel des Schiffs füllt und dessen Bewegungsrate acht Stunden lang um acht Kilometer pro Stunde erhöht. Du kannst den Fächer als magische Aktion verwerfen.\n\n**Peitsche (selten):** Du kannst eine magische Aktion ausführen, um die Feder an eine Stelle im Abstand von bis zu drei Metern von dir zu werfen. Dann verschwindet die Feder, und an ihrer Stelle erscheint eine schwebende Peitsche. Du kannst als Bonusaktion einen Nahkampf-Zauberangriff gegen eine Kreatur im Abstand von bis zu drei Metern von der Peitsche ausführen. Der Angriffsbonus beträgt +9. Bei einem Treffer erleidet das Ziel 1W6+5 Energieschaden.\n\nDu kannst die Peitsche als Bonusaktion bis zu sechs Meter weit fliegen lassen und einen weiteren Angriff gegen eine Kreatur im Abstand von bis zu drei Metern von der Peitsche ausführen. Die Peitsche verschwindet, wenn eine Stunde vergangen ist, wenn du die Peitsche mit einer magischen Aktion verwirfst, oder wenn du stirbst oder kampfunfähig wirst.\n\n**Schwanenboot (selten):** Du kannst eine magische Aktion ausführen und ein Gewässer von mindestens 18 Metern Durchmesser mit der Feder berühren. Daraufhin verschwindet die Feder, und an ihrer Stelle erscheint ein 15 Meter langes, sechs Meter breites Boot in Schwanenform. Das Boot bewegt sich von alleine und hat eine Bewegungsrate von 9,6 Kilometern pro Stunde. Während du dich im Boot befindest, kannst du eine magische Aktion ausführen und das Boot fahren oder um bis zu 90 Grad drehen lassen. Das Boot ist 24 Stunden lang vorhanden, dann verschwindet es. Du kannst das Boot als magische Aktion verwerfen.\n\n**Vogel (selten):** Du kannst eine magische Aktion ausführen, um die Feder 1,5 Meter hoch in die Luft zu werfen. Dann verschwindet sie, und an ihrer Stelle erscheint ein riesiger bunter Vogel. Er hat die Spielwerte eines Rochs, kann jedoch nicht angreifen. Der Vogel gehorcht deinen einfachen Befehlen und kann bis zu 250 Kilogramm tragen, ohne dass seine Flugbewegungsrate (25 Kilometer pro Stunde, maximal 230 Kilometer pro Tag bei einer einstündigen Rast alle drei Stunden) verringert wird. Bei halbierter Flugbewegungsrate kann er bis zu 500 Kilogramm tragen. Wenn der Vogel seine maximale Entfernung für einen Tag zurückgelegt hat oder wenn seine Trefferpunkte auf 0 sinken, verschwindet er.\n\nDu kannst den Vogel als magische Aktion verwerfen.\n\n**Federfigur**\n\n| 1W100 | Marke | Seltenheit |\n| --- | --- | --- |\n| 1–20 | Anker | Ungewöhnlich |\n| 21–45 | Baum | Ungewöhnlich |\n| 46–60 | Fächer | Ungewöhnlich |\n| 61–70 | Peitsche | Selten |\n| 71–85 | Schwanenboot | Selten |\n| 86–100 | Vogel | Selten |"
  },
  {
    "id": "2024:fellruestung",
    "slug": "fellruestung",
    "source": "srd521",
    "edition": "2024",
    "name": "Fellrüstung",
    "category": "armor",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 10,
      "coin": "gp"
    },
    "weight": 6,
    "bundle": 1,
    "weapon": null,
    "armor": {
      "type": "medium",
      "armorClass": 12,
      "strength": null,
      "stealthDisadvantage": false
    },
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": ""
  },
  {
    "id": "2024:fernrohr",
    "slug": "fernrohr",
    "source": "srd521",
    "edition": "2024",
    "name": "Fernrohr",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 1000,
      "coin": "gp"
    },
    "weight": 0.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Durch ein Fernrohr erscheint alles doppelt so groß."
  },
  {
    "id": "2024:fesselseil",
    "slug": "fesselseil",
    "source": "srd521",
    "edition": "2024",
    "name": "Fesselseil",
    "category": "wondrous",
    "rarity": "rare",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieses Seil ist neun Meter lang. Wenn du ein Ende des Seils hältst, kannst du eine magische Aktion ausführen, um dem anderen Seilende zu befehlen, auf eine Kreatur im Abstand von bis zu sechs Metern von dir, die du sehen kannst, zuzuschießen und sie zu fesseln. Das Ziel muss einen SG-15-Geschicklichkeitsrettungswurf bestehen, oder wird festgesetzt. Du kannst das Ziel freigeben, indem du dein Seilende loslässt (dann rollt das Seil sich im Bereich des Ziels auf) oder eine Bonusaktion verwendest, um den Befehl zu wiederholen (dann rollt das Seil sich in deiner Hand auf).\n\nEin vom Seil festgesetztes Ziel kann mit einer Aktion nach seiner Wahl entweder einen SG-15-Stärkewurf (Athletik) oder einen SG-15-Geschicklichkeitswurf (Akrobatik) ausführen. Bei einem Erfolg ist das Ziel nicht mehr vom Seil festgesetzt. Falls du das Seil in diesem Moment noch immer hältst, kannst du eine Reaktion ausführen, um ihm zu befehlen, sich in deiner Hand aufzurollen. Anderenfalls rollt es sich im Bereich des Ziels auf.\n\nDas Seil besitzt eine RK von 20, 20 TP und ist gegen Gift- und psychischen Schaden immun. Es erhält alle fünf Minuten 1 Trefferpunkt zurück, sofern es mindestens 1 Trefferpunkt hat. Wenn die Trefferpunkte des Seils auf 0 sinken, ist das Seil zerstört."
  },
  {
    "id": "2024:feuerschale-der-feuerelementar-herrschaft",
    "slug": "feuerschale-der-feuerelementar-herrschaft",
    "source": "srd521",
    "edition": "2024",
    "name": "Feuerschale der Feuerelementar- Herrschaft",
    "category": "wondrous",
    "rarity": "rare",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Herbeirufen",
          "effect": {
            "kind": "actions",
            "actions": [
              {
                "kind": "summon",
                "creatures": [
                  "Feuerelementar"
                ],
                "count": 1,
                "exclusive": true
              }
            ]
          },
          "cost": {
            "kind": "free"
          },
          "uses": {
            "count": 1,
            "recharge": "dawn"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du dich im Abstand von bis zu 1,5 Metern von dieser Feuerschale befindest, kannst du eine magische Aktion ausführen, um einen Feuerelementar herbeizurufen. Der Elementar erscheint in einem freien Bereich so nahe wie möglich bei der Feuerschale. Er versteht deine Sprachen, gehorcht deinen Befehlen und ist bei deinem Initiativewert unmittelbar nach dir am Zug. Der Elementar verschwindet, wenn eine Stunde vergangen ist, er stirbt oder du ihn als Bonusaktion verwirfst. Wurde die Feuerschale verwendet, so kann sie erst ab dem nächsten Morgengrauen erneut auf diese Weise verwendet werden."
  },
  {
    "id": "2024:figur-der-wundersamen-kraft",
    "slug": "figur-der-wundersamen-kraft",
    "source": "srd521",
    "edition": "2024",
    "name": "Figur der wundersamen Kraft",
    "category": "wondrous",
    "rarity": "varies",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": [
        {
          "name": "Bronze-Greif",
          "passive": [],
          "powers": [
            {
              "name": "Beleben",
              "effect": {
                "kind": "actions",
                "actions": [
                  {
                    "kind": "summon",
                    "creatures": [
                      "Greif"
                    ],
                    "count": 1,
                    "exclusive": true
                  }
                ]
              },
              "cost": {
                "kind": "free"
              }
            }
          ]
        },
        {
          "name": "Ebenholz-Fliege",
          "passive": [],
          "powers": [
            {
              "name": "Beleben",
              "effect": {
                "kind": "actions",
                "actions": []
              },
              "cost": {
                "kind": "free"
              }
            }
          ]
        },
        {
          "name": "Ziege des Reisens",
          "passive": [],
          "powers": [
            {
              "name": "Beleben",
              "effect": {
                "kind": "actions",
                "actions": [
                  {
                    "kind": "summon",
                    "creatures": [
                      "Reitpferd"
                    ],
                    "count": 1,
                    "exclusive": true
                  }
                ]
              },
              "cost": {
                "kind": "free"
              }
            }
          ]
        },
        {
          "name": "Ziege der Mühsal",
          "passive": [],
          "powers": [
            {
              "name": "Beleben",
              "effect": {
                "kind": "actions",
                "actions": [
                  {
                    "kind": "summon",
                    "creatures": [
                      "Riesenziege"
                    ],
                    "count": 1,
                    "exclusive": true
                  }
                ]
              },
              "cost": {
                "kind": "free"
              }
            }
          ]
        },
        {
          "name": "Ziege des Schreckens",
          "passive": [],
          "powers": [
            {
              "name": "Beleben",
              "effect": {
                "kind": "actions",
                "actions": [
                  {
                    "kind": "summon",
                    "creatures": [
                      "Riesenziege"
                    ],
                    "count": 1,
                    "exclusive": true
                  }
                ]
              },
              "cost": {
                "kind": "free"
              }
            }
          ]
        },
        {
          "name": "Goldene Löwen",
          "passive": [],
          "powers": [
            {
              "name": "Beleben",
              "effect": {
                "kind": "actions",
                "actions": [
                  {
                    "kind": "summon",
                    "creatures": [
                      "Löwe"
                    ],
                    "count": 2,
                    "exclusive": true
                  }
                ]
              },
              "cost": {
                "kind": "free"
              }
            }
          ]
        },
        {
          "name": "Marmor-Elefant",
          "passive": [],
          "powers": [
            {
              "name": "Beleben",
              "effect": {
                "kind": "actions",
                "actions": [
                  {
                    "kind": "summon",
                    "creatures": [
                      "Elefant"
                    ],
                    "count": 1,
                    "exclusive": true
                  }
                ]
              },
              "cost": {
                "kind": "free"
              }
            }
          ]
        },
        {
          "name": "Obsidian-Pferd",
          "passive": [],
          "powers": [
            {
              "name": "Beleben",
              "effect": {
                "kind": "actions",
                "actions": [
                  {
                    "kind": "summon",
                    "creatures": [
                      "Nachtmahr"
                    ],
                    "count": 1,
                    "exclusive": true
                  }
                ]
              },
              "cost": {
                "kind": "free"
              }
            }
          ]
        },
        {
          "name": "Onyx-Hund",
          "passive": [],
          "powers": [
            {
              "name": "Beleben",
              "effect": {
                "kind": "actions",
                "actions": [
                  {
                    "kind": "summon",
                    "creatures": [
                      "Dogge"
                    ],
                    "count": 1,
                    "exclusive": true
                  }
                ]
              },
              "cost": {
                "kind": "free"
              }
            }
          ]
        },
        {
          "name": "Serpentin-Eule",
          "passive": [],
          "powers": [
            {
              "name": "Beleben",
              "effect": {
                "kind": "actions",
                "actions": [
                  {
                    "kind": "summon",
                    "creatures": [
                      "Rieseneule"
                    ],
                    "count": 1,
                    "exclusive": true
                  }
                ]
              },
              "cost": {
                "kind": "free"
              }
            }
          ]
        },
        {
          "name": "Silberrabe",
          "passive": [],
          "powers": [
            {
              "name": "Beleben",
              "effect": {
                "kind": "actions",
                "actions": [
                  {
                    "kind": "summon",
                    "creatures": [
                      "Rabe"
                    ],
                    "count": 1,
                    "exclusive": true
                  }
                ]
              },
              "cost": {
                "kind": "free"
              }
            },
            {
              "name": "Tierbote",
              "effect": {
                "kind": "spell",
                "spell": "Tierbote"
              },
              "cost": {
                "kind": "free"
              }
            }
          ]
        }
      ]
    },
    "description": "Eine Figur der wundersamen Kraft ist eine Statuette, die klein genug ist, um in eine Tasche zu passen.\n\nWenn du eine magische Aktion ausführst, um die Figur auf einen Punkt auf dem Boden im Abstand von bis zu 18 Metern von dir zu werfen, wird die Figur zu einer lebendigen Kreatur, wie in der jeweiligen Beschreibung unten angegeben. Wenn der Bereich, an der die Kreatur erscheinen würde, von anderen Kreaturen oder Gegenständen besetzt ist oder nicht genügend Platz für die Kreatur bietet, wird die Figur nicht zu einer Kreatur.\n\nDie Kreatur ist dir und deinen Verbündeten gegenüber freundlich gesinnt. Sie versteht deine Sprachen, gehorcht deinen Befehlen und ist bei deinem Initiativewert unmittelbar nach dir am Zug. Wenn du keine Befehle erteilst, verteidigt die Kreatur sich, führt aber keine anderen Aktionen aus.\n\nDie Kreatur existiert für eine für jede Figur spezifische Wirkungsdauer. Am Ende der jeweiligen Dauer wird die Kreatur wieder zur Figur. Sie wird vorzeitig wieder zur Figur, wenn die Trefferpunkte der Kreaturenform auf 0 sinken oder du eine magische Aktion ausführst, während du die Kreatur berührst, damit sie wieder zur Figur wird. Wenn die Kreatur wieder zur Figur geworden ist, kann diese Eigenschaft erst nach der jeweils angegebenen Dauer erneut verwendet werden.\n\n**Bronze-Greif (selten):** Dies ist die Bronzestatue eines wilden Greifs. Sie kann bis zu sechs Stunden lang zu einem Greif werden. Wenn sie verwendet wurde, kann sie erst nach fünf Tagen erneut verwendet werden.\n\n**Ebenholz-Fliege (selten):** Diese Statuette aus Ebenholz ist wie eine Stechfliege geschnitzt. Sie kann bis zu zwölf Stunden lang zu einer Riesenfliege (siehe begleitender Wertekasten) werden und als Reittier dienen. Wenn sie verwendet wurde, kann sie erst nach zwei Tagen erneut verwendet werden.\n\n**Riesenfliege**\n\nGroßes Tier, gesinnungslos\n\nRK 11 Initiative +1 (11) TP 19 (3W10+3) Bewegungsrate 9 m, Fliegen 18 m\n\n| Attribut | Wert | MOD | RW |\n| --- | --- | --- | --- |\n| Stä | 14 | +2 | +2 |\n| GeS | 13 | +1 | +1 |\n| Kon | 13 | +1 | +1 |\n| Int | 2 | −4 | −4 |\n| WeI | 10 | +0 | +0 |\n| Cha | 3 | −4 | −4 |\n\nSinne Dunkelsicht 18 m, Passive Wahrnehmung 10 Sprachen − HG 0 (EP 0; ÜB +2)\n\n---\n\n**Elfenbein-Ziegen (selten):** Diese Ziegenstatuetten aus Elfenbein werden immer zu dritt erschaffen. Jede Ziege sieht einzigartig aus und hat spezielle Eigenschaften. Die Eigenschaften sind:\n\n**Ziege des Schreckens:** Diese Figur kann bis zu drei Stunden lang zu einer Riesenziege werden. Die Ziege kann nicht angreifen, aber du kannst ihre Hörner abnehmen (ohne ihr zu schaden) und als Waffen verwenden. Ein Horn wird zu einer Lanze +1, das andere zu einem Langschwert +2.\n\nEs erfordert eine magische Aktion, ein Horn abzunehmen. Die Waffen verschwinden und werden wieder zu Hörnern, wenn die Ziege wieder zu einer Figur wird. Wenn du auf der Ziege reitest, muss jede feindlich gesinnte Kreatur, die ihren Zug innerhalb einer Ausströmung von neun Metern beginnt, die von der Ziege ausgeht, einen SG-15-Weisheitsrettungswurf bestehen, oder sie ist verängstigt, bis eine Minute vergangen ist, du nicht mehr auf der Ziege reitest oder diese wieder zur Figur wird. Die verängstigte Kreatur wiederholt den Rettungswurf am Ende jedes ihrer Züge. Bei einem Erfolg endet der Effekt bei ihr.\n\nBei einem Erfolg ist die Kreatur in den nächsten 24 Stunden gegen diesen Effekt immun. Wenn die Figur verwendet wurde, kann sie erst nach 15 Tagen erneut verwendet werden.\n\n**Ziege des Reisens:** Diese Figur kann zu einer großen Ziege mit den Spielwerten eines Reitpferds werden. Sie hat 24 Ladungen, und für jede angebrochene Stunde in Ziegengestalt wird eine Ladung verbraucht. Solange die Figur Ladungen hat, kannst du sie beliebig oft verwenden. Sind ihre Ladungen verbraucht, so wird sie wieder zur Figur und kann erst nach sieben Tagen erneut verwendet werden. Sie erhält dann alle Ladungen zurück.\n\n**Ziege der Mühsal:** Diese Figur kann bis zu drei Stunden lang zu einer Riesenziege werden. Wenn sie verwendet wurde, kann sie erst nach 30 Tagen erneut verwendet werden.\n\n**Goldene Löwen (selten):** Diese Goldstatuetten zweier Löwen werden immer als Paar erschaffen. Du kannst die Figuren einzeln oder gemeinsam verwenden. Jede kann für bis zu eine Stunde zu einem Löwen werden. Wenn ein Löwe verwendet wurde, kann er erst nach sieben Tagen erneut verwendet werden.\n\n**Marmor-Elefant (selten):** Diese Marmorstatuette sieht wie ein trompetender Elefant aus. Sie kann bis zu 24 Stunden lang zu einem Elefanten werden. Wenn sie verwendet wurde, kann sie erst nach sieben Tagen erneut verwendet werden.\n\n**Obsidian-Pferd (sehr selten):** Dieses polierte Obsidian-Pferd kann bis zu 24 Stunden lang zu einem Nachtmahr werden. Der Nachtmahr kämpft nur, um sich zu verteidigen. Wenn sie verwendet wurde, kann sie erst nach fünf Tagen erneut verwendet werden.\n\nWann immer du die Figur verwendest, besteht ein Risiko von zehn Prozent, dass der Nachtmahr deine Befehle ignoriert – auch den Befehl, wieder zur Figur zu werden. Wenn du auf den Nachtmahr aufsitzt, während er deine Befehle ignoriert, werdet du und der Nachtmahr sofort an einen zufälligen Ort auf der Ebene Hades transportiert, wo der Nachtmahr sich wieder in eine Figur verwandelt.\n\n**Onyx-Hund (selten):** Diese Onyx-Statuette kann bis zu sechs Stunden lang zu einer Dogge werden. Die Dogge hat einen Intelligenzwert von 8 und kann die Gemeinsprache sprechen. Sie hat außerdem Blindsicht mit einer Reichweite von 18 Metern.\n\nWenn sie verwendet wurde, kann sie erst nach sieben Tagen erneut verwendet werden.\n\n**Serpentin-Eule (selten):** Diese Serpentin-Statuette einer Eule kann bis zu acht Stunden lang zu einer Rieseneule werden. Solange du dich auf derselben Existenzebene wie die Eule befindest, kann sie auf unbegrenzte Reichweite telepathisch mit dir kommunizieren. Wenn sie verwendet wurde, kann sie erst nach zwei Tagen erneut verwendet werden.\n\n**Silberrabe (ungewöhnlich):** Diese silberne Statuette eines Raben kann bis zu zwölf Stunden lang zu einem Raben werden. Wenn sie verwendet wurde, kann sie erst nach zwei Tagen erneut verwendet werden. In ihrer Rabenform gewährt die Figur dir die Fähigkeit, Tierbote auf sie zu wirken."
  },
  {
    "id": "2024:flammenzunge",
    "slug": "flammenzunge",
    "source": "srd521",
    "edition": "2024",
    "name": "Flammenzunge",
    "category": "weapon",
    "rarity": "rare",
    "variant": "beliebige Nahkampfwaffe",
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [
        {
          "changes": [
            {
              "kind": "weaponDamageDice",
              "dice": "2W6",
              "damageType": "fire",
              "when": "thisWeapon"
            }
          ]
        }
      ],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diese magische Waffe hältst, kannst du eine Bonusaktion ausführen und ein Befehlswort aussprechen, damit der Teil der Waffe, der Schaden bewirkt, von Flammen umhüllt wird.\n\nDiese Flammen spenden in einem Radius von zwölf Metern helles Licht und in einem Radius von weiteren zwölf Metern dämmriges Licht. Wenn die Waffe in Flammen steht, bewirkt sie bei einem Treffer zusätzlich 2W6 Feuerschaden. Die Flammen lodern, bis du eine Bonusaktion ausführst, um den Befehl noch einmal auszusprechen, oder bis du die Waffe fallen lässt, wegsteckst oder verstaust."
  },
  {
    "id": "2024:flasche",
    "slug": "flasche",
    "source": "srd521",
    "edition": "2024",
    "name": "Flasche",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 2,
      "coin": "cp"
    },
    "weight": 0.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Eine Flasche fasst bis zu 0,5 Liter."
  },
  {
    "id": "2024:flasche-glas",
    "slug": "flasche-glas",
    "source": "srd521",
    "edition": "2024",
    "name": "Flasche, Glas",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 2,
      "coin": "gp"
    },
    "weight": 1,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Eine Glasflasche fasst bis zu 0,75 Liter."
  },
  {
    "id": "2024:flaschenzug",
    "slug": "flaschenzug",
    "source": "srd521",
    "edition": "2024",
    "name": "Flaschenzug",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 1,
      "coin": "gp"
    },
    "weight": 2.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Mit einem Flaschenzug kannst du das Vierfache des Gewichts anheben, das du auf normale Weise heben könntest."
  },
  {
    "id": "2024:flegel",
    "slug": "flegel",
    "source": "srd521",
    "edition": "2024",
    "name": "Flegel",
    "category": "weapon",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 10,
      "coin": "gp"
    },
    "weight": 1,
    "bundle": 1,
    "weapon": {
      "category": "martial",
      "kind": "melee",
      "damage": {
        "dice": "1W8",
        "type": "bludgeoning"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [],
      "versatileDice": null,
      "range": null,
      "propertiesText": "−",
      "mastery": "Auslaugen"
    },
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Meisterschaft – Auslaugen:** Wenn du eine Kreatur mit dieser Waffe triffst, ist diese Kreatur bei ihrem nächsten Angriffswurf vor Beginn deines nächsten Zugs im Nachteil."
  },
  {
    "id": "2024:fliegender-teppich",
    "slug": "fliegender-teppich",
    "source": "srd521",
    "edition": "2024",
    "name": "Fliegender Teppich",
    "category": "wondrous",
    "rarity": "veryRare",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Du kannst diesen Teppich schweben und fliegen lassen, indem du eine magische Aktion ausführst und das Befehlswort des Teppichs aussprichst.\n\nEr folgt deinen Anweisungen, solange du dich im Abstand von bis zu neun Metern von ihm befindest.\n\nEs gibt vier Größen des Fliegenden Teppichs.\n\nDer SL wählt die Größe aus oder bestimmt sie zufällig, indem er anhand der folgenden Tabelle würfelt:\n\n| 1W100 | Größe | Traglast | Flugbewegungsrate |\n| --- | --- | --- | --- |\n| 1–20 | 0,9 m × 1,5 m | 100 kg | 24 m |\n| 21–55 | 1,2 m × 1,8 m | 200 kg | 18 m |\n| 56–80 | 1,5 m × 2,1 m | 300 kg | 12 m |\n| 81–100 | 1,8 m × 2,7 m | 400 kg | 9 m |\n\nEin Teppich kann das Doppelte der in der Tabelle angegebenen Traglast befördern. Seine Flugbewegungsrate ist jedoch halbiert, wenn die angegebene Traglast überschritten wird."
  },
  {
    "id": "2024:floete",
    "slug": "floete",
    "source": "srd521",
    "edition": "2024",
    "name": "Flöte",
    "category": "tool",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 2,
      "coin": "gp"
    },
    "weight": 0.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Attribut:** Charisma Gewicht: Variiert\n\n**Verwenden:** Eine bekannte Melodie spielen (SG 10) oder eine Melodie improvisieren (SG 15)\n\n**Varianten:** Dudelsack (30 GM, 3 kg),\n\nFlöte (2 GM, 0,5 kg), Gambe (30 GM, 0,5 kg), Hackbrett (25 GM, 5 kg), Horn (3 GM, 1 kg), Laute (35 GM, 1 kg), Leier (30 GM, 1 kg), Panflöte (12 GM, 1 kg), Schalmei (2 GM, 0,5 kg),\n\nTrommel (6 GM, 1,5 kg)"
  },
  {
    "id": "2024:floete-des-rattenfaengers",
    "slug": "floete-des-rattenfaengers",
    "source": "srd521",
    "edition": "2024",
    "name": "Flöte des Rattenfängers",
    "category": "wondrous",
    "rarity": "uncommon",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 3,
      "recharge": {
        "on": "dawn",
        "amount": {
          "dice": "1W3"
        }
      },
      "start": "full"
    },
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Rattenschwarm rufen",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "chosenCharges",
            "min": 1,
            "max": 3
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn diese Flöte sind mit dir führst, sind gewöhnliche Ratten und Riesenratten dir gegenüber gleichgültig und greifen dich nicht an, sofern du sie nicht bedrohst oder ihnen Schaden zufügst.\n\nDie Flöte hat drei Ladungen und erhält täglich im Morgengrauen 1W3 verbrauchte Ladungen zurück. Wenn du die Flöte als magische Aktion spielst, kannst du mit einer Bonusaktion eine bis drei Ladungen verbrauchen. Mit jeder davon kannst du einen Rattenschwarm herbeirufen, sofern sich im Abstand von bis zu 800 Metern von dir genügend Ratten befinden (dies wird vom SL bestimmt). Sind nicht genügend Ratten für einen Schwarm vorhanden, so ist die Ladung vergeudet. Herbeigerufene Schwärme bewegen sich so direkt wie möglich auf die Musik zu, stehen jedoch ansonsten nicht unter deiner Kontrolle.\n\nWann immer ein Rattenschwarm, der nicht unter der Kontrolle einer anderen Kreatur steht, sich dir auf bis zu neun Meter nähert, während du die Flöte spielst, führt der Schwarm einen SG-15-Weisheitsrettungswurf aus. Bei einem erfolgreichen Rettungswurf verhält der Schwarm sich normal und kann in den nächsten 24 Stunden nicht von der Musik der Flöte beeinflusst werden. Misslingt der Wurf, so wird der Schwarm von der Musik beeinflusst. Er ist dir und deinen Verbündeten gegenüber freundlich gesinnt, solange du in jeder Runde als magische Aktion auf der Flöte spielst.\n\nEin freundlich gesinnter Schwarm gehorcht deinen Befehlen. Wenn du einem freundlich gesinnten Schwarm keine Befehle erteilst, verteidigt er sich, führt aber ansonsten keine Aktionen aus. Wenn ein freundlich gesinnter Schwarm seinen Zug mehr als neun Meter entfernt von dir beginnt, endet deine Kontrolle über ihn. Er verhält sich dann normal und kann die nächsten 24 Stunden lang nicht von der Musik der Flöte beeinflusst werden."
  },
  {
    "id": "2024:floete-des-unheimlichen",
    "slug": "floete-des-unheimlichen",
    "source": "srd521",
    "edition": "2024",
    "name": "Flöte des Unheimlichen",
    "category": "wondrous",
    "rarity": "uncommon",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 3,
      "recharge": {
        "on": "dawn",
        "amount": {
          "dice": "1W3"
        }
      },
      "start": "full"
    },
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Unheimliche Melodie",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Diese Flöte hat drei Ladungen und erhält täglich im Morgengrauen 1W3 verbrauchte Ladungen zurück. Du kannst eine magische Aktion ausführen und eine Ladung verbrauchen, um ihr eine unheimliche, fesselnde Melodie zu entlocken. Jede Kreatur deiner Wahl im Abstand von bis zu neun Metern von dir muss einen SG-15-Weisheitsrettungswurf bestehen, oder sie ist eine Minute lang verängstigt. Eine Kreatur, deren Rettungswurf misslingt, wiederholt ihn am Ende jedes ihrer Züge.\n\nBei einem Erfolg endet der Effekt bei ihr. Wenn der eine Kreatur ihren Rettungswurf besteht, ist sie 24 Stunden lang gegen den Effekt der Flöte immun."
  },
  {
    "id": "2024:flotte-festung",
    "slug": "flotte-festung",
    "source": "srd521",
    "edition": "2024",
    "name": "Flotte Festung",
    "category": "wondrous",
    "rarity": "rare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Du kannst als magische Aktion diese 2,5 Zentimeter große Adamant-Statuette auf den Boden stellen und mithilfe eines Befehlsworts rasch zu einem quadratischen Turm aus Adamant wachsen lassen. Wenn du das Befehlswort wiederholst, nimmt der Turm wieder seine Statuettenform an, sofern er leer ist. Jede Kreatur im Bereich, in dem der Turm erscheint, wird in einen freien Bereich neben dem Turm geschoben. Gegenstände im Bereich, die nicht getragen oder gehalten werden, werden ebenfalls aus dem Turm geschoben.\n\nDie Seiten des Turms sind jeweils sechs Meter breit. Der Turm ist neun Meter hoch, hat Schießscharten in alle Richtungen und eine Zinnenkrone auf dem Dach. Das Innere des Turms ist in zwei Etagen unterteilt, die über eine Leiter, Treppe oder Rampe (nach deiner Wahl) verbunden sind. Diese Leiter, Treppe oder Rampe endet an einer Falltür, die aufs Dach führt. Wenn der Turm entsteht, hat er eine einzige Tür auf Bodenniveau, die in deine Richtung weist. Die Tür öffnet sich nur auf deinen Befehl hin, den du als Bonusaktion erteilen kannst. Sie ist immun gegen den Zauber Klopfen und ähnliche Magie.\n\nDer Turm wird auf magische Weise stabilisiert, sodass er nicht umkippen kann. Dach, Tür und Wände besitzen jeweils eine RK von 20, 100 Trefferpunkte und sind gegen Hieb-, Stich- und Wuchtschaden (außer solchem durch Belagerungsausrüstung) immun und gegen alle anderen Schadensarten resistent. Wenn der Turm wieder seine Statuettenform annimmt, werden Schäden an ihm dadurch nicht repariert. Nur der Zauber Wunsch kann den Turm reparieren (diese Verwendung des Zaubers gilt als Replikat eines Zaubers des höchstens 8. Grades). Wann immer der Zauber Wunsch auf den Turm gewirkt wird, erhält dieser all seine Trefferpunkte zurück."
  },
  {
    "id": "2024:flugbesen",
    "slug": "flugbesen",
    "source": "srd521",
    "edition": "2024",
    "name": "Flugbesen",
    "category": "wondrous",
    "rarity": "uncommon",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [
        {
          "changes": [
            {
              "kind": "movement",
              "mode": "fly",
              "value": 15
            }
          ]
        }
      ],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieser hölzerne Besen funktioniert wie ein normaler Besen, bis du dich rittlings daraufsetzt und eine magische Aktion ausführst. Dann beginnt er zu schweben, und du kannst auf ihm durch die Lüfte fliegen. Die Flugbewegungsrate des Besens beträgt 15 Meter. Er kann bis zu 200 Kilogramm tragen. Allerdings sinkt seine Flugbewegungsrate auf neun Meter, wenn er mehr als 100 Kilogramm trägt. Der Besen hört auf zu schweben, wenn du landest oder nicht mehr auf ihm reitest.\n\nDu kannst als magische Aktion den Besen ohne Passagier zu einem Ziel im Abstand von bis zu 1,6 Kilometern von dir schicken. Dazu musst du einen Ort nennen, mit dem du vertraut bist.\n\nDer Besen kommt zu dir zurück, wenn du eine magische Aktion ausführst, ein Befehlswort aussprichst und der Besen sich weiterhin im Abstand von bis zu 1,6 Kilometern von dir befindet."
  },
  {
    "id": "2024:frassbeutel",
    "slug": "frassbeutel",
    "source": "srd521",
    "edition": "2024",
    "name": "Fraßbeutel",
    "category": "wondrous",
    "rarity": "veryRare",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieser Beutel sieht wie ein Nimmervoller Beutel aus, ist jedoch das Maul einer gigantischen extradimensionalen Kreatur. Das Maul kann geschlossen werden, indem der Beutel auf links gedreht wird.\n\nDie zugehörige extradimensionale Kreatur spürt, was in den Beutel gelegt wird. Tierisches oder pflanzliches Material, das sich vollständig im Beutel befindet, wird verschlungen und ist für immer verloren. Wenn eine lebendige Kreatur teilweise in den Beutel gelangt (beispielsweise wenn jemand in den Beutel greift), wird sie mit 50-prozentiger Wahrscheinlichkeit in den Beutel gezogen.\n\nEine Kreatur im Beutel kann eine Aktion ausführen, um zu entkommen zu versuchen. Dies gelingt ihr mit einem erfolgreichen SG-15-Stärkewurf (Athletik). Eine andere Kreatur kann eine Aktion ausführen, um in den Beutel zu greifen und zu versuchen, die Kreatur im Inneren herauszuziehen. Dies gelingt ihr mit einem erfolgreichen SG-20-Stärkewurf (Athletik), sofern sie nicht ebenfalls in den Beutel gezogen wird. Jede Kreatur, die ihren Zug im Inneren des Beutels beginnt, wird verschlungen und ihr Körper wird zerstört.\n\nIm Beutel können unbelebte Gegenstände mit einem Volumen von bis zu 28 Litern aufbewahrt werden. Allerdings verschluckt der Beutel einmal am Tag alle Gegenstände in seinem Inneren und spuckt sie auf einer anderen Existenzebene wieder aus. Der SL bestimmt den Zeitpunkt und die Ebene.\n\nWird der Beutel durchbohrt oder zerrissen, so wird er zerstört, und alles, was sich darin befindet, wird an einen zufälligen Ort auf der Astralebene transportiert."
  },
  {
    "id": "2024:frostbrand",
    "slug": "frostbrand",
    "source": "srd521",
    "edition": "2024",
    "name": "Frostbrand",
    "category": "weapon",
    "rarity": "veryRare",
    "variant": "Glefe, Krummsäbel, Kurzschwert, Langschwert, Rapier oder Zweihandschwert",
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "weaponDamageDice",
            "dice": "1W6",
            "damageType": "cold",
            "when": "thisWeapon"
          }
        },
        {
          "change": {
            "kind": "damageDefense",
            "defense": "resistance",
            "damageType": "fire"
          }
        }
      ],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du bei einem Angriffswurf mit dieser magischen Waffe triffst, erleidet das Ziel zusätzlich 1W6 Kälteschaden. Außerdem bist du gegen Feuerschaden resistent, wenn du die Waffe hältst.\n\nBei eisigen Temperaturen spendet die Waffe im Radius von drei Metern helles Licht und im Radius von weiteren drei Metern dämmriges Licht.\n\nWenn du diese Waffe ziehst, kannst du alle nichtmagischen Flammen im Abstand von bis zu neun Metern von dir löschen. Wurde diese Eigenschaft verwendet, so kann sie erst nach einer Stunde erneut verwendet werden."
  },
  {
    "id": "2024:gambe",
    "slug": "gambe",
    "source": "srd521",
    "edition": "2024",
    "name": "Gambe",
    "category": "tool",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 30,
      "coin": "gp"
    },
    "weight": 0.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Attribut:** Charisma Gewicht: Variiert\n\n**Verwenden:** Eine bekannte Melodie spielen (SG 10) oder eine Melodie improvisieren (SG 15)\n\n**Varianten:** Dudelsack (30 GM, 3 kg),\n\nFlöte (2 GM, 0,5 kg), Gambe (30 GM, 0,5 kg), Hackbrett (25 GM, 5 kg), Horn (3 GM, 1 kg), Laute (35 GM, 1 kg), Leier (30 GM, 1 kg), Panflöte (12 GM, 1 kg), Schalmei (2 GM, 0,5 kg),\n\nTrommel (6 GM, 1,5 kg)"
  },
  {
    "id": "2024:gefluegelte-stiefel",
    "slug": "gefluegelte-stiefel",
    "source": "srd521",
    "edition": "2024",
    "name": "Geflügelte Stiefel",
    "category": "wondrous",
    "rarity": "uncommon",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 4,
      "recharge": {
        "on": "dawn",
        "amount": {
          "dice": "1W4"
        }
      },
      "start": "full"
    },
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Fliegen",
          "effect": {
            "kind": "actions",
            "actions": [
              {
                "kind": "effect",
                "targets": {
                  "allies": 1,
                  "perSlotAbove": 0,
                  "self": true
                },
                "duration": {
                  "concentration": false,
                  "rounds": null
                },
                "changes": [
                  {
                    "kind": "movement",
                    "mode": "fly",
                    "value": 9
                  }
                ]
              }
            ]
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Diese Stiefel haben vier Ladungen und erhalten täglich im Morgengrauen 1W4 verbrauchte Ladungen zurück. Wenn du die Stiefel trägst, kannst du eine magische Aktion ausführen und eine Ladung verbrauchen, um eine Stunde lang über eine Flugbewegungsrate von neun Metern zu verfügen. Fliegst du, wenn die Wirkungsdauer abläuft, so sinkst du um neun Meter pro Runde, bis du landest."
  },
  {
    "id": "2024:gegengift",
    "slug": "gegengift",
    "source": "srd521",
    "edition": "2024",
    "name": "Gegengift",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 50,
      "coin": "gp"
    },
    "weight": null,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Einnehmen",
          "effect": {
            "kind": "actions",
            "actions": [
              {
                "kind": "effect",
                "targets": {
                  "allies": 1,
                  "perSlotAbove": 0,
                  "self": true
                },
                "duration": {
                  "concentration": false,
                  "rounds": null
                },
                "changes": [
                  {
                    "kind": "rollMode",
                    "scope": {
                      "test": "savingThrow",
                      "against": "poisoned"
                    },
                    "mode": "advantage"
                  }
                ]
              }
            ]
          },
          "cost": {
            "kind": "consume"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Als Bonusaktion kannst du eine Phiole mit Gegengift zu dir nehmen, damit deine Rettungswürfe zum Vermeiden oder Beenden des Zustands Vergiftet eine Stunde lang im Vorteil sind."
  },
  {
    "id": "2024:gelehrtenausruestung",
    "slug": "gelehrtenausruestung",
    "source": "srd521",
    "edition": "2024",
    "name": "Gelehrtenausrüstung",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 40,
      "coin": "gp"
    },
    "weight": 11,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [
      {
        "slug": "rucksack",
        "quantity": 1
      },
      {
        "slug": "buch",
        "quantity": 1
      },
      {
        "slug": "lampe",
        "quantity": 1
      },
      {
        "slug": "oel",
        "quantity": 10
      },
      {
        "slug": "pergament",
        "quantity": 10
      },
      {
        "slug": "tinte",
        "quantity": 1
      },
      {
        "slug": "tintenfueller",
        "quantity": 1
      },
      {
        "slug": "zunderkaestchen",
        "quantity": 1
      }
    ],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Eine Gelehrtenausrüstung enthält folgende Gegenstände: Buch, Lampe, zehn Flaschen Öl, zehn Bögen Pergament, Rucksack, Tinte, Tintenfüller und Zunderkästchen."
  },
  {
    "id": "2024:gepolsterte-ruestung",
    "slug": "gepolsterte-ruestung",
    "source": "srd521",
    "edition": "2024",
    "name": "Gepolsterte Rüstung",
    "category": "armor",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 5,
      "coin": "gp"
    },
    "weight": 4,
    "bundle": 1,
    "weapon": null,
    "armor": {
      "type": "light",
      "armorClass": 11,
      "strength": null,
      "stealthDisadvantage": true
    },
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": ""
  },
  {
    "id": "2024:geschoss-1",
    "slug": "geschoss-1",
    "source": "srd521",
    "edition": "2024",
    "name": "Geschoss +1",
    "category": "weapon",
    "rarity": "uncommon",
    "variant": "beliebiges Geschoss",
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": 1,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Du hast einen Bonus auf Angriffs- und Schadenswürfe, die du mit diesem magischen Geschoss ausführst. Der Bonus hängt von der Seltenheit des Geschosses ab. Sobald es ein Ziel trifft, ist das Geschoss nicht mehr magisch.\n\nDas Geschoss wird üblicherweise in Mengen von zehn oder zwanzig Stück gefunden oder verkauft. Zehn Stück dieses Geschosses entsprechen dem Wert eines Tranks derselben Seltenheit."
  },
  {
    "id": "2024:geschoss-2",
    "slug": "geschoss-2",
    "source": "srd521",
    "edition": "2024",
    "name": "Geschoss +2",
    "category": "weapon",
    "rarity": "rare",
    "variant": "beliebiges Geschoss",
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": 2,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Du hast einen Bonus auf Angriffs- und Schadenswürfe, die du mit diesem magischen Geschoss ausführst. Der Bonus hängt von der Seltenheit des Geschosses ab. Sobald es ein Ziel trifft, ist das Geschoss nicht mehr magisch.\n\nDas Geschoss wird üblicherweise in Mengen von zehn oder zwanzig Stück gefunden oder verkauft. Zehn Stück dieses Geschosses entsprechen dem Wert eines Tranks derselben Seltenheit."
  },
  {
    "id": "2024:geschoss-3",
    "slug": "geschoss-3",
    "source": "srd521",
    "edition": "2024",
    "name": "Geschoss +3",
    "category": "weapon",
    "rarity": "veryRare",
    "variant": "beliebiges Geschoss",
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": 3,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Du hast einen Bonus auf Angriffs- und Schadenswürfe, die du mit diesem magischen Geschoss ausführst. Der Bonus hängt von der Seltenheit des Geschosses ab. Sobald es ein Ziel trifft, ist das Geschoss nicht mehr magisch.\n\nDas Geschoss wird üblicherweise in Mengen von zehn oder zwanzig Stück gefunden oder verkauft. Zehn Stück dieses Geschosses entsprechen dem Wert eines Tranks derselben Seltenheit."
  },
  {
    "id": "2024:geschoss-des-toetens",
    "slug": "geschoss-des-toetens",
    "source": "srd521",
    "edition": "2024",
    "name": "Geschoss des Tötens",
    "category": "weapon",
    "rarity": "veryRare",
    "variant": "beliebiges Geschoss",
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieses magische Geschoss soll Kreaturen eines bestimmten Typs töten, den der SL auswählt oder zufällig bestimmt, indem er anhand der Tabelle unten würfelt. Wenn eine Kreatur dieses Typs Schaden durch das Geschoss erleidet, führt sie einen SG-17-Konstitutionsrettungswurf aus. Misslingt der Wurf, so erleidet sie zusätzlich 6W10 Energieschaden, anderenfalls die Hälfte.\n\nWenn das Geschoss einer Kreatur diesen zusätzlichen Schaden zugefügt hat, wird es nichtmagisch.\n\n| 1W100 | Kreaturentyp | 1W100 | Kreaturentyp |\n| --- | --- | --- | --- |\n| 1–10 | Aberrationen | 56–60 | Monstrositäten |\n| 11–15 | Celestische Wesen | 61–65 | Pflanzen |\n| 16–25 | Drachen | 66–70 | Riesen |\n| 26–35 | Elementare | 71–75 | Schlicke |\n| 36–45 | Feenwesen | 76–80 | Tiere |\n| 46–50 | Humanoide | 81–90 | Unholde |\n| 51–55 | Konstrukte | 91–100 | Untote |"
  },
  {
    "id": "2024:gewoelbeforscherausruestung",
    "slug": "gewoelbeforscherausruestung",
    "source": "srd521",
    "edition": "2024",
    "name": "Gewölbeforscherausrüstung",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 12,
      "coin": "gp"
    },
    "weight": 27.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [
      {
        "slug": "rucksack",
        "quantity": 1
      },
      {
        "slug": "brechstange",
        "quantity": 1
      },
      {
        "slug": "fackel",
        "quantity": 10
      },
      {
        "slug": "kraehenfuesse",
        "quantity": 1
      },
      {
        "slug": "oel",
        "quantity": 2
      },
      {
        "slug": "seil",
        "quantity": 1
      },
      {
        "slug": "rationen",
        "quantity": 10
      },
      {
        "slug": "trinkschlauch",
        "quantity": 1
      },
      {
        "slug": "zunderkaestchen",
        "quantity": 1
      }
    ],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Eine Gewölbeforscherausrüstung enthält folgende Gegenstände: Brechstange, zehn Fackeln, Krähenfüße, zwei Flaschen Öl, Rucksack, Seil, zehn Tagesrationen, Trinkschlauch und Zunderkästchen."
  },
  {
    "id": "2024:gift-einfach",
    "slug": "gift-einfach",
    "source": "srd521",
    "edition": "2024",
    "name": "Gift, einfach",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 100,
      "coin": "gp"
    },
    "weight": null,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Auftragen",
          "effect": {
            "kind": "actions",
            "actions": [
              {
                "kind": "effect",
                "targets": {
                  "allies": 1,
                  "perSlotAbove": 0
                },
                "duration": {
                  "concentration": false,
                  "rounds": 10
                },
                "changes": [
                  {
                    "kind": "weaponDamageDice",
                    "dice": "1W4",
                    "damageType": "poison"
                  }
                ]
              }
            ]
          },
          "cost": {
            "kind": "consume"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Als Bonusaktion kannst du mit einer Phiole einfachen Gifts eine Waffe oder bis zu drei Geschosse behandeln. Eine Kreatur, die durch die vergiftete Waffe oder ein vergiftetes Geschoss Hieb- oder Stichschaden erleidet, erleidet zusätzlich 1W4 Giftschaden. Wenn das Gift aufgetragen wurde, bleibt es wirksam, bis eine Minute vergangen ist oder sein Schaden bewirkt wurde, je nachdem, was zuerst eintritt."
  },
  {
    "id": "2024:giftmischerausruestung",
    "slug": "giftmischerausruestung",
    "source": "srd521",
    "edition": "2024",
    "name": "Giftmischerausrüstung",
    "category": "tool",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 50,
      "coin": "gp"
    },
    "weight": 1,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Attribut:** Intelligenz Gewicht: 1 kg\n\n**Verwenden:** Einen vergifteten Gegenstand erkennen\n\n(SG 10)\n\n**Herstellen:** Einfaches Gift"
  },
  {
    "id": "2024:glasblaeserwerkzeug",
    "slug": "glasblaeserwerkzeug",
    "source": "srd521",
    "edition": "2024",
    "name": "Glasbläserwerkzeug",
    "category": "tool",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 30,
      "coin": "gp"
    },
    "weight": 2.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Attribut:** Intelligenz Gewicht: 2,5 kg\n\n**Verwenden:** Bestimmen, was ein Glasbehälter in den letzten 24 Stunden enthalten hat (SG 15)\n\n**Herstellen:** Fernrohr, Glasflasche, Lupe, Phiole"
  },
  {
    "id": "2024:glefe",
    "slug": "glefe",
    "source": "srd521",
    "edition": "2024",
    "name": "Glefe",
    "category": "weapon",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 20,
      "coin": "gp"
    },
    "weight": 3,
    "bundle": 1,
    "weapon": {
      "category": "martial",
      "kind": "melee",
      "damage": {
        "dice": "1W10",
        "type": "slashing"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [
        "heavy",
        "reach",
        "twoHanded"
      ],
      "versatileDice": null,
      "range": null,
      "propertiesText": "Schwer, Weitreichend, Zweihändig",
      "mastery": "Streifen"
    },
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Schwer:** Du bist bei Angriffswürfen mit schweren Waffen im Nachteil, wenn du bei Nahkampfwaffen einen Stärkewert von weniger als 13 und bei Fernkampfwaffen einen Geschicklichkeitswert von weniger als 13 hast.\n\n**Weitreichend:** Bei Waffen mit der Eigenschaft Weitreichend ist die normale Angriffsreichweite um 1,5 Meter erhöht. Dies gilt auch bei Gelegenheitsangriffen.\n\n**Zweihändig:** Waffen mit der Eigenschaft Zweihändig müssen mit zwei Händen geführt werden.\n\n**Meisterschaft – Streifen:** Wenn dein Angriffswurf mit dieser Waffe eine Kreatur verfehlt, kannst du der Kreatur Schaden in Höhe des Attributsmodifikators zufügen, den du für den Angriffswurf verwendet hast. Die Schadensart entspricht der Waffe. Der Schaden kann nur durch Erhöhen des Attributsmodifikators erhöht werden."
  },
  {
    "id": "2024:glocke",
    "slug": "glocke",
    "source": "srd521",
    "edition": "2024",
    "name": "Glocke",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 1,
      "coin": "gp"
    },
    "weight": null,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn eine Glocke mit der Verwenden-Aktion geläutet wird, ist ihr Läuten bis zu 18 Meter weit zu hören."
  },
  {
    "id": "2024:glocke-des-oeffnens",
    "slug": "glocke-des-oeffnens",
    "source": "srd521",
    "edition": "2024",
    "name": "Glocke des Öffnens",
    "category": "wondrous",
    "rarity": "rare",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 10,
      "recharge": null,
      "start": "full"
    },
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Klopfen",
          "effect": {
            "kind": "spell",
            "spell": "Klopfen"
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieses hohle Metallrohr ist etwa 30 Zentimeter lang und wiegt 0,5 Kilogramm. Du kannst als magische Aktion die Glocke läuten, um den Zauber Klopfen zu wirken. Das übliche Klopfgeräusch des Zaubers wird durch den klaren Ton der Glocke ersetzt, der bis zu 90 Meter weit zu hören ist.\n\nDie Glocke kann zehn Mal verwendet werden.\n\nNach dem zehnten Mal springt sie und wird unbrauchbar."
  },
  {
    "id": "2024:gluecksklinge",
    "slug": "gluecksklinge",
    "source": "srd521",
    "edition": "2024",
    "name": "Glücksklinge",
    "category": "weapon",
    "rarity": "legendary",
    "variant": "Glefe, Krummsäbel, Kurzschwert, Langschwert, Rapier, Sichel oder Zweihandschwert",
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": 1,
    "contents": [],
    "charges": {
      "maximum": 3,
      "recharge": null,
      "start": {
        "dice": "1W3"
      }
    },
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "d20Bonus",
            "scope": {
              "test": "savingThrow"
            },
            "amount": 1
          }
        }
      ],
      "powers": [
        {
          "name": "Glück",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "free"
          },
          "uses": {
            "count": 1,
            "recharge": "dawn"
          }
        },
        {
          "name": "Wunsch",
          "effect": {
            "kind": "spell",
            "spell": "Wunsch"
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          },
          "uses": {
            "count": 1,
            "recharge": "dawn"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Du erhältst einen Bonus von +1 auf Angriffs- und Schadenswürfe, die du mit dieser magischen Waffe ausführst. Wenn du diese Waffe mit dir führst, erhältst du einen Bonus von +1 auf Rettungswürfe.\n\n**Glück:** Wenn du diese Waffe mit dir führst, kannst du ihr Glück anrufen (keine Aktion erforderlich), um eine misslungene W20-Prüfung zu wiederholen, sofern du nicht kampfunfähig bist. Diesen zweiten Wurf musst du verwenden. Wurde diese Eigenschaft verwendet, so kann sie erst ab dem nächsten Morgengrauen erneut verwendet werden.\n\n**Wunsch:** Die Waffe hat 1W3 Ladungen. Wenn du sie hältst, kannst du eine Ladung verbrauchen und den Zauber Wunsch mit ihr wirken. Wurde diese Eigenschaft verwendet, so kann sie erst ab dem nächsten Morgengrauen erneut verwendet werden. Die Waffe verliert diese Eigenschaft, wenn sie keine Ladungen mehr hat."
  },
  {
    "id": "2024:guertel-der-riesenstaerke",
    "slug": "guertel-der-riesenstaerke",
    "source": "srd521",
    "edition": "2024",
    "name": "Gürtel der Riesenstärke",
    "category": "wondrous",
    "rarity": "varies",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": [
        {
          "name": "Hügel",
          "passive": [
            {
              "change": {
                "kind": "stat",
                "stat": "strength",
                "operation": "atLeast",
                "value": 21
              }
            }
          ],
          "powers": []
        },
        {
          "name": "Frost oder Stein",
          "passive": [
            {
              "change": {
                "kind": "stat",
                "stat": "strength",
                "operation": "atLeast",
                "value": 23
              }
            }
          ],
          "powers": []
        },
        {
          "name": "Feuer",
          "passive": [
            {
              "change": {
                "kind": "stat",
                "stat": "strength",
                "operation": "atLeast",
                "value": 25
              }
            }
          ],
          "powers": []
        },
        {
          "name": "Wolken",
          "passive": [
            {
              "change": {
                "kind": "stat",
                "stat": "strength",
                "operation": "atLeast",
                "value": 27
              }
            }
          ],
          "powers": []
        },
        {
          "name": "Sturm",
          "passive": [
            {
              "change": {
                "kind": "stat",
                "stat": "strength",
                "operation": "atLeast",
                "value": 29
              }
            }
          ],
          "powers": []
        }
      ]
    },
    "description": "Wenn du diesen Gürtel trägst, ändert sich dein Stärkewert auf einen vom Gürtel bestimmten Wert. Der Wert hängt von der Riesenart ab (siehe Tabelle unten). Der Gegenstand hat keine Wirkung auf dich, wenn deine Stärke bereits mindestens dem Wert des Gürtels entspricht.\n\n| Gürtel | Stä. | Seltenheit |\n| --- | --- | --- |\n| Gürtel der Riesenstärke (Hügel) | 21 | Selten |\n| Gürtel der Riesenstärke (Frost oder Stein) | 23 | Sehr selten |\n| Gürtel der Riesenstärke (Feuer) | 25 | Sehr selten |\n| Gürtel der Riesenstärke (Wolken) | 27 | Legendär |\n| Gürtel der Riesenstärke (Sturm) | 29 | Legendär |"
  },
  {
    "id": "2024:hackbrett",
    "slug": "hackbrett",
    "source": "srd521",
    "edition": "2024",
    "name": "Hackbrett",
    "category": "tool",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 25,
      "coin": "gp"
    },
    "weight": 5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Attribut:** Charisma Gewicht: Variiert\n\n**Verwenden:** Eine bekannte Melodie spielen (SG 10) oder eine Melodie improvisieren (SG 15)\n\n**Varianten:** Dudelsack (30 GM, 3 kg),\n\nFlöte (2 GM, 0,5 kg), Gambe (30 GM, 0,5 kg), Hackbrett (25 GM, 5 kg), Horn (3 GM, 1 kg), Laute (35 GM, 1 kg), Leier (30 GM, 1 kg), Panflöte (12 GM, 1 kg), Schalmei (2 GM, 0,5 kg),\n\nTrommel (6 GM, 1,5 kg)"
  },
  {
    "id": "2024:halskette-der-anpassung",
    "slug": "halskette-der-anpassung",
    "source": "srd521",
    "edition": "2024",
    "name": "Halskette der Anpassung",
    "category": "wondrous",
    "rarity": "uncommon",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "rollMode",
            "scope": {
              "test": "savingThrow",
              "against": "poisoned"
            },
            "mode": "advantage"
          }
        }
      ],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diese Halskette trägst, kannst du in jeder Umgebung normal atmen, und du bist bei Rettungswürfen zum Vermeiden oder Beenden des Zustands Vergiftet im Vorteil."
  },
  {
    "id": "2024:halskette-der-feuerbaelle",
    "slug": "halskette-der-feuerbaelle",
    "source": "srd521",
    "edition": "2024",
    "name": "Halskette der Feuerbälle",
    "category": "wondrous",
    "rarity": "rare",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 9,
      "recharge": null,
      "start": {
        "dice": "1W6+3"
      }
    },
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Feuerball",
          "effect": {
            "kind": "spell",
            "spell": "Feuerball",
            "saveDc": 15
          },
          "cost": {
            "kind": "chosenCharges",
            "min": 1,
            "max": 9
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "An dieser Kette hängen 1W6+3 Perlen. Du kannst eine magische Aktion ausführen, um eine Perle abzunehmen und bis zu 18 Meter weit zu werfen. Am Ende ihrer Flugbahn explodiert die Perle wie beim Feuerball des 3. Grades (Rettungswurf-SG 15).\n\nDu kannst auch mehrere Perlen oder sogar die ganze Kette auf einmal werfen. In diesem Fall wird der Schaden des Feuerballs für jede Perle nach der ersten um 1W6 erhöht (auf höchstens 12W6)."
  },
  {
    "id": "2024:halskette-der-gebetsperlen",
    "slug": "halskette-der-gebetsperlen",
    "source": "srd521",
    "edition": "2024",
    "name": "Halskette der Gebetsperlen",
    "category": "wondrous",
    "rarity": "rare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": "durch einen Druiden, Kleriker oder Paladin",
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Hüter des Glaubens",
          "effect": {
            "kind": "spell",
            "spell": "Hüter des Glaubens"
          },
          "cost": {
            "kind": "free"
          },
          "uses": {
            "count": 1,
            "recharge": "dawn"
          }
        },
        {
          "name": "Vollständige Genesung",
          "effect": {
            "kind": "spell",
            "spell": "Vollständige Genesung"
          },
          "cost": {
            "kind": "free"
          },
          "uses": {
            "count": 1,
            "recharge": "dawn"
          }
        },
        {
          "name": "Wunden heilen",
          "effect": {
            "kind": "spell",
            "spell": "Wunden heilen",
            "level": 2
          },
          "cost": {
            "kind": "free"
          },
          "uses": {
            "count": 1,
            "recharge": "dawn"
          }
        },
        {
          "name": "Strahlendes Niederstrecken",
          "effect": {
            "kind": "spell",
            "spell": "Strahlendes Niederstrecken"
          },
          "cost": {
            "kind": "free"
          },
          "uses": {
            "count": 1,
            "recharge": "dawn"
          }
        },
        {
          "name": "Segnen",
          "effect": {
            "kind": "spell",
            "spell": "Segnen"
          },
          "cost": {
            "kind": "free"
          },
          "uses": {
            "count": 1,
            "recharge": "dawn"
          }
        },
        {
          "name": "Windwandeln",
          "effect": {
            "kind": "spell",
            "spell": "Windwandeln"
          },
          "cost": {
            "kind": "free"
          },
          "uses": {
            "count": 1,
            "recharge": "dawn"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Diese Halskette hat 1W4+2 magische Perlen aus Aquamarin, schwarzen Perlen oder Topas.\n\nAußerdem befinden sich auch nichtmagische Perlen aus Bernstein, Blutstein, Citrin, Jade, Koralle, Perle oder Quarz an der Kette. Wenn eine magische Perle von der Halskette entfernt wird, verliert die Perle ihre Magie.\n\nEs gibt sechs verschiedene magische Perlentypen. Der SL wählt die Art jeder Perle an der Halskette aus oder bestimmt sie zufällig, indem er anhand der Tabelle unten würfelt. Eine Halskette kann mehr als eine Perle desselben Typs haben. Um eine der Perlen zu verwenden, musst du die Halskette tragen. Jede Perle enthält einen Zauber, den du als Bonusaktion mit ihr wirken kannst (mit deinem Zauberrettungswurf-SG, wenn ein Rettungswurf nötig ist). Wurde der Zauber einer magischen Perle gewirkt, so kann diese Perle erst ab dem nächsten Morgengrauen erneut verwendet werden.\n\n| 1W20 | Perle | Zauber |\n| --- | --- | --- |\n| 1 | Perle der Beschwörung | Hüter des Glaubens |\n| 2–5 | Perle der Gunst | Vollständige Genesung |\n| 6–11 | Perle des Heilens | Wunden heilen (Version des 2. Grades) |\n| 12–13 | Perle des Niederstreckens | Strahlendes Niederstrecken |\n| 14–19 | Perle des Segens | Segnen |\n| 20 | Perle des Windwandelns | Windwandeln |"
  },
  {
    "id": "2024:hammer-des-blitzschlags",
    "slug": "hammer-des-blitzschlags",
    "source": "srd521",
    "edition": "2024",
    "name": "Hammer des Blitzschlags",
    "category": "weapon",
    "rarity": "legendary",
    "variant": "Kriegshammer oder Zweihandhammer",
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": 1,
    "contents": [],
    "charges": {
      "maximum": 5,
      "recharge": {
        "on": "dawn",
        "amount": {
          "dice": "1W4+1"
        }
      },
      "start": "full"
    },
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Donnerschlag",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Du erhältst einen Bonus von +1 auf Angriffs- und Schadenswürfe, die du mit dieser magischen Waffe ausführst.\n\nDie Waffe hat fünf Ladungen. Du kannst eine Ladung verbrauchen und einen Fernkampfangriff mit der Waffe ausführen. Dabei wirfst du sie, als wäre sie eine Wurfwaffe mit einer Grundreichweite von sechs Metern und einer Maximalreichweite von 18 Metern. Wenn der Angriff trifft, entfesselt die Waffe einen Donnerschlag, der bis zu 90 Meter weit zu hören ist. Das Ziel und alle Kreaturen im Abstand von bis zu neun Metern von ihm (außer dir) müssen einen SG-17-Konstitutionsrettungswurf bestehen, oder sie sind bis zum Ende deines nächsten Zugs betäubt. Sofort nach dem Angriff fliegt die Waffe zurück in deine Hand. Die Waffe erhält täglich im Morgengrauen 1W4+1 verbrauchte Ladungen zurück.\n\n**Verderben der Riesen:** Wenn du auf die Waffe eingestimmt bist und entweder einen Gürtel der Riesenstärke oder Panzerhandschuhe der Ogerkraft trägst (und auch auf diese Gegenstände eingestimmt bist), erhältst du die folgenden Vorzüge:\n\n**Macht der Riesen:** Der Stärkewert-Bonus durch den Gürtel der Riesenstärke oder die Panzerhandschuhe der Ogerkraft wird um 4 erhöht (auf höchstens 30).\n\n**Verderben der Riesen:** Wenn du bei einem Angriffswurf mit dieser Waffe gegen einen Riesen eine 20 würfelst, muss der Riese einen SG-17-Konstitutionsrettungswurf bestehen, oder er stirbt."
  },
  {
    "id": "2024:handarmbrust",
    "slug": "handarmbrust",
    "source": "srd521",
    "edition": "2024",
    "name": "Handarmbrust",
    "category": "weapon",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 75,
      "coin": "gp"
    },
    "weight": 1.5,
    "bundle": 1,
    "weapon": {
      "category": "martial",
      "kind": "ranged",
      "damage": {
        "dice": "1W6",
        "type": "piercing"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [
        "ammunition",
        "light",
        "loading"
      ],
      "versatileDice": null,
      "range": {
        "normal": 9,
        "long": 36
      },
      "propertiesText": "Geschosse (Reichweite 9/36, Bolzen), Leicht, Laden",
      "mastery": "Plagen"
    },
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Geschosse:** Du kannst Waffen mit der Eigenschaft Geschosse nur für Fernkampfangriffe verwenden, wenn du über entsprechende Geschosse verfügst. Die Art der erforderlichen Geschosse ist jeweils bei der Reichweite der Waffe angegeben. Jeder Angriff verbraucht ein Geschoss. Es ist Teil des Angriffs, die Waffe mit Geschossen zu laden (bei Einhandwaffen muss dazu eine Hand frei sein). Nach einem Kampf kannst du eine Minute damit verbringen, die Hälfte der Geschosse (abgerundet) zu bergen, die du im Kampf verbraucht hast. Der Rest geht verloren.\n\n**i w**\n\n| mprovisierte | Affen |\n| --- | --- |\n\nWenn du einen Gegenstand – ein Tischbein, eine Bratpfanne, eine Flasche – als provisorische Waffe verwendest, lies den Abschnitt „Improvisierte Waffen“ unter „Regelglossar“. Sieh dir diese Regeln auch an, wenn du eine Waffe auf ungewöhnliche Art verwendest, beispielsweise einen Nahkampfangriff mit einer Fernkampfwaffe ausführst.\n\n**Waffen**\n\n| Name | Schaden | Eigenschaften | Beherrschung | Gewicht | Kosten |\n| --- | --- | --- | --- | --- | --- |\n| Einfache Nahkampfwaffen |  |  |  |  |  |\n| Beil | 1W6 Hieb | Leicht, Wurfwaffe (Reichweite 6/18) | Plagen | 1 kg | 5 GM |\n| Dolch | 1W4 Stich | Finesse, Leicht, Wurfwaffe (Reichweite 6/18) | Einkerben | 0,5 kg | 2 GM |\n| Kampfstab | 1W6 Wucht Vielseitig (1W8) |  | Umstoßen | 2 kg | 2 SM |\n| Knüppel | 1W4 Wucht | Leicht | Verlangsamen | 1 kg | 1 SM |\n| Leichter Hammer | 1W4 Wucht | Leicht, Wurfwaffe (Reichweite 6/18) | Einkerben | 1 kg | 2 GM |\n| Sichel | 1W4 Hieb | Leicht | Einkerben | 1 kg | 1 GM |\n| Speer | 1W6 Stich | Vielseitig (1W8), Wurfwaffe (Reichweite 6/18) | Auslaugen | 1,5 kg | 1 GM |\n| Streitkolben | 1W6 Wucht | − | Auslaugen | 2 kg | 5 GM |\n| Wurfspeer | 1W6 Stich | Wurfwaffe (Reichweite 9/36) | Verlangsamen | 1 kg | 5 SM |\n| Zweihandknüppel Einfache Fernkampfwaffen | 1W8 Wucht Zweihändig |  | Stoßen | 5 kg | 2 SM |\n| Kurzbogen | 1W6 Stich | Geschosse (Reichweite 24/96, Pfeil), Zweihändig | Plagen | 1 kg | 25 GM |\n| Leichte Armbrust | 1W8 Stich | Geschosse (Reichweite 24/96, Bolzen), Laden, Zweihändig | Verlangsamen | 2,5 kg | 25 GM |\n| Schleuder | 1W4 Wucht | Geschosse (Reichweite 9/36, Kugel) | Verlangsamen | − | 1 SM |\n| Wurfpfeil Nahkampf-Kriegswaffen | 1W4 Stich | Finesse, Wurfwaffe (Reichweite 6/18) | Plagen | 125 g | 5 KM |\n| Dreizack | 1W8 Stich | Vielseitig (1W10), Wurfwaffe (Reichweite 6/18) | Umstoßen | 2 kg | 5 GM |\n| Flegel | 1W8 Wucht | − | Auslaugen | 1 kg | 10 GM |\n| Glefe | 1W10 Hieb | Schwer, Weitreichend, Zweihändig | Streifen | 3 kg | 20 GM |\n| Hellebarde | 1W10 Hieb | Schwer, Weitreichend, Zweihändig | Spalten | 3 kg | 20 GM |\n| Kriegshammer | 1W8 Wucht Vielseitig (1W10) |  | Stoßen | 2,5 kg | 15 GM |\n| Kriegspicke | 1W8 Stich | Vielseitig (1W10) | Auslaugen | 1 kg | 5 GM |\n| Krummsäbel | 1W6 Hieb | Finesse, Leicht | Einkerben | 1,5 kg | 25 GM |\n| Kurzschwert | 1W6 Stich | Finesse, Leicht | Plagen | 1 kg | 10 GM |\n| Langschwert | 1W8 Hieb | Vielseitig (1W10) | Auslaugen | 1,5 kg | 15 GM |\n| Lanze | 1W10 Stich | Schwer, Weitreichend, Zweihändig (sofern nicht beritten) | Umstoßen | 3 kg | 10 GM |\n| Morgenstern | 1W8 Stich | − | Auslaugen | 2 kg | 15 GM |\n| Peitsche | 1W4 Hieb | Finesse, Weitreichend | Verlangsamen | 1,5 kg | 2 GM |\n| Pike | 1W10 Stich | Schwer, Weitreichend, Zweihändig | Stoßen | 9 kg | 5 GM |\n| Rapier | 1W8 Stich | Finesse | Plagen | 1 kg | 25 GM |\n| Streitaxt | 1W8 Hieb | Vielseitig (1W10) | Umstoßen | 2 kg | 10 GM |\n| Zweihandaxt | 1W12 Hieb | Schwer, Zweihändig | Spalten | 3,5 kg | 30 GM |\n| Zweihandhammer | 2W6 Wucht Schwer, Zweihändig |  | Umstoßen | 5 kg | 10 GM |\n| Zweihandschwert Fernkampf-Kriegswaffen | 2W6 Hieb | Schwer, Zweihändig | Streifen | 3 kg | 50 GM |\n| Blasrohr | 1 Stich | Geschosse (Reichweite 7,5/30, Blasrohrpfeil), Laden | Plagen | 0,5 kg | 10 GM |\n| Handarmbrust | 1W6 Stich | Geschosse (Reichweite 9/36, Bolzen), Leicht, Laden | Plagen | 1,5 kg | 75 GM |\n| Langbogen | 1W8 Stich | Geschosse (Reichweite 45/180, Pfeil), Schwer, Zweihändig | Verlangsamen | 1 kg | 50 GM |\n| Muskete | 1W12 Stich | Geschosse (Reichweite 12/36, Kugel), Laden, Zweihändig | Verlangsamen | 5 kg 500 GM |  |\n| Pistole | 1W10 Stich | Geschosse (Reichweite 9/27, Kugel), Laden | Plagen | 1,5 kg 250 GM |  |\n| Schwere Armbrust 1W10 Stich |  | Geschosse (Reichweite 30/120, Bolzen), Laden, Schwer, Zweihändig | Stoßen | 9 kg | 50 GM |\n\n**Leicht:** Wenn du in deinem Zug die Angriffsaktion ausführst und mit einer leichten Waffe angreifst, kannst du später im selben Zug als Bonusaktion einen zusätzlichen Angriff ausführen. Dieser zusätzliche Angriff muss mit einer anderen leichten Waffe ausgeführt werden, und du kannst dem Schaden des zusätzlichen Angriffs nicht deinen Attributsmodifikator hinzufügen, sofern dieser Modifikator nicht negativ ist. Beispiel: Du kannst mit einem Kurzschwert in der einen Hand und einem Dolch in der anderen angreifen, indem du die Angriffsaktion und eine Bonusaktion ausführst. Du fügst dem Schadenswurf der Bonusaktion jedoch nicht deinen Stärke- oder Geschicklichkeitsmodifikator hinzu, sofern dieser Modifikator nicht negativ ist.\n\n**Laden:** Du kannst mit einer Aktion, Bonusaktion oder Reaktion immer nur ein Geschoss aus einer Waffe mit der Eigenschaft Laden abfeuern, egal, wie viele Angriffe dir zur Verfügung stehen.\n\n**Meisterschaft – Plagen:** Wenn du eine Kreatur mit dieser Waffe triffst und ihr Schaden zufügst, bist du beim nächsten Angriffswurf gegen diese Kreatur vor Ende deines nächsten Zugs im Vorteil."
  },
  {
    "id": "2024:handbuch-der-golems",
    "slug": "handbuch-der-golems",
    "source": "srd521",
    "edition": "2024",
    "name": "Handbuch der Golems",
    "category": "wondrous",
    "rarity": "veryRare",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Erwecken",
          "effect": {
            "kind": "actions",
            "actions": [
              {
                "kind": "summon",
                "creatures": [
                  "Eisengolem",
                  "Fleischgolem",
                  "Lehmgolem",
                  "Steingolem"
                ],
                "count": 1,
                "exclusive": false
              }
            ]
          },
          "cost": {
            "kind": "consume"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieser Foliant enthält die notwendigen Informationen und Beschwörungsformeln, um einen Golem eines bestimmten Typs zu erschaffen. Der SL wählt die Schadensart aus oder bestimmt sie zufällig, indem er anhand der entsprechenden Tabelle würfelt. Um das Handbuch entziffern und verwenden zu können, musst du ein Zauberwirker sein und über mindestens zwei Zauberplätze des 5. Grades verfügen. Eine Kreatur, die das Handbuch der Golems nicht verwenden kann und es dennoch zu lesen versucht, erleidet 6W6 psychischen Schaden.\n\nUm einen Golem zu erschaffen, benötigst du die in der Tabelle angegebene Zeit. Dabei arbeitest du ohne Unterbrechung genau nach der Anleitung im Handbuch und ruhst dich maximal acht Stunden pro Tag aus. Du musst außerdem die angegebenen Kosten für die Materialien bezahlen.\n\nSobald der Golem fertiggestellt ist, wird das Buch von mystischen Flammen verschlungen. Der Golem erwacht zum Leben, wenn die Asche des Handbuchs auf ihn gestreut wird. Den Wertekasten des Golems findest du unter „Monster“. Der Golem steht unter deiner Kontrolle, versteht deine Befehle und gehorcht ihnen.\n\n| 1W20 | Golem | Zeit | Kosten |\n| --- | --- | --- | --- |\n| 1 | Eisengolem | 120 Tage | 100.000 GM |\n| 2–13 | Fleischgolem | 60 Tage | 50.000 GM |\n| 14–18 | Lehmgolem | 30 Tage | 65.000 GM |\n| 19–20 | Steingolem | 90 Tage | 80.000 GM |"
  },
  {
    "id": "2024:handbuch-der-koerperlichen-ertuechtigung",
    "slug": "handbuch-der-koerperlichen-ertuechtigung",
    "source": "srd521",
    "edition": "2024",
    "name": "Handbuch der Körperlichen Ertüchtigung",
    "category": "wondrous",
    "rarity": "veryRare",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Studieren",
          "effect": {
            "kind": "adjustment",
            "change": {
              "kind": "stat",
              "stat": "strength",
              "operation": "add",
              "value": 2,
              "maximum": 30
            }
          },
          "cost": {
            "kind": "consume"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieses magisch aufgeladene Buch beschreibt Übungen zur körperlichen Ertüchtigung. Wenn innerhalb von maximal sechs Tagen 48 Stunden damit verbringst, den Inhalt des Buchs zu studieren und seine Anleitungen zu befolgen, wird dein Stärkewert um 2 erhöht (auf höchstens 30). Danach verliert das Handbuch seine Magie. Es erhält sie jedoch nach einem Jahrhundert zurück."
  },
  {
    "id": "2024:handbuch-der-koerperlichen-gesundheit",
    "slug": "handbuch-der-koerperlichen-gesundheit",
    "source": "srd521",
    "edition": "2024",
    "name": "Handbuch der Körperlichen Gesundheit",
    "category": "wondrous",
    "rarity": "veryRare",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Studieren",
          "effect": {
            "kind": "adjustment",
            "change": {
              "kind": "stat",
              "stat": "constitution",
              "operation": "add",
              "value": 2,
              "maximum": 30
            }
          },
          "cost": {
            "kind": "consume"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieses magisch aufgeladene Buch enthält Gesundheits- und Ernährungstipps. Wenn innerhalb von maximal sechs Tagen 48 Stunden damit verbringst, den Inhalt des Buchs zu studieren und seine Anleitungen zu befolgen, wird dein Konstitutionswert um 2 erhöht (auf höchstens 30). Danach verliert das Handbuch seine Magie. Es erhält sie jedoch nach einem Jahrhundert zurück."
  },
  {
    "id": "2024:handbuch-des-schnellen-handelns",
    "slug": "handbuch-des-schnellen-handelns",
    "source": "srd521",
    "edition": "2024",
    "name": "Handbuch des Schnellen Handelns",
    "category": "wondrous",
    "rarity": "veryRare",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Studieren",
          "effect": {
            "kind": "adjustment",
            "change": {
              "kind": "stat",
              "stat": "dexterity",
              "operation": "add",
              "value": 2,
              "maximum": 30
            }
          },
          "cost": {
            "kind": "consume"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieses magisch aufgeladene Buch enthält Koordinations- und Balanceübungen. Wenn du innerhalb von maximal sechs Tagen 48 Stunden damit verbringst, den Inhalt des Buchs zu studieren und seine Anleitungen zu befolgen, wird dein Geschicklichkeitswert um 2 erhöht (auf höchstens 30). Danach verliert das Handbuch seine Magie. Es erhält sie jedoch nach einem Jahrhundert zurück."
  },
  {
    "id": "2024:handschellen",
    "slug": "handschellen",
    "source": "srd521",
    "edition": "2024",
    "name": "Handschellen",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 2,
      "coin": "gp"
    },
    "weight": 3,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Als Verwenden-Aktion kannst du mit Handschellen eine nicht bereitwillige, kleine oder mittelgroße Kreatur im Abstand von bis zu 1,5 Metern von dir fesseln, die gepackt, kampfunfähig oder festgesetzt ist, sofern du einen SG-13-Geschicklichkeitswurf (Fingerfertigkeit) bestehst. Eine auf diese Art gefesselte Kreatur ist bei Angriffswürfen im Nachteil. Außerdem ist sie festgesetzt, sofern die Handschellen an einem fixierten Gegenstand wie einer Kette oder einem Haken befestigt sind. Aus den Handschellen zu entkommen erfordert einen erfolgreichen SG-20-Geschicklichkeitswurf (Fingerfertigkeit) als Aktion. Die Handschellen zu sprengen erfordert einen erfolgreichen SG-25-Stärkewurf (Athletik) als Aktion.\n\nZu jedem Paar Handschellen gehört ein Schlüssel. Ohne den Schlüssel kann eine Kreatur versuchen, das Schloss der Handschellen mit Diebeswerkzeug und einem erfolgreichen SG-15-Geschicklichkeitswurf (Fingerfertigkeit) zu knacken."
  },
  {
    "id": "2024:handschuhe-des-diebstahls",
    "slug": "handschuhe-des-diebstahls",
    "source": "srd521",
    "edition": "2024",
    "name": "Handschuhe des Diebstahls",
    "category": "wondrous",
    "rarity": "uncommon",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "d20Bonus",
            "scope": {
              "test": "abilityCheck",
              "skill": "sleightOfHand"
            },
            "amount": 5
          }
        }
      ],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Diese Handschuhe sind beim Tragen nicht spürbar. Wenn du sie trägst, hast du einen Bonus von +5 auf Geschicklichkeitswürfe (Fingerfertigkeit)."
  },
  {
    "id": "2024:handschuhe-des-geschossfangens",
    "slug": "handschuhe-des-geschossfangens",
    "source": "srd521",
    "edition": "2024",
    "name": "Handschuhe des Geschossfangens",
    "category": "wondrous",
    "rarity": "uncommon",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diese Handschuhe trägst und von einem Angriffswurf getroffen wirst, der mit einer Fernkampf- oder einer Wurfwaffe ausgeführt wurde, kannst du eine Reaktion ausführen und den Schaden um 1W10 plus deinen Geschicklichkeitsmodifikator verringern, sofern du eine freie Hand hast. Wenn du den Schaden auf 0 verringerst, fängst du das Geschoss oder die Waffe auf, sofern diese klein genug sind, um in deine Hand zu passen."
  },
  {
    "id": "2024:handschuhe-des-schwimmens-und-kletterns",
    "slug": "handschuhe-des-schwimmens-und-kletterns",
    "source": "srd521",
    "edition": "2024",
    "name": "Handschuhe des Schwimmens und Kletterns",
    "category": "wondrous",
    "rarity": "uncommon",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "movement",
            "mode": "climb",
            "value": "walking"
          }
        },
        {
          "change": {
            "kind": "movement",
            "mode": "swim",
            "value": "walking"
          }
        },
        {
          "change": {
            "kind": "d20Bonus",
            "scope": {
              "test": "abilityCheck",
              "ability": "strength",
              "skill": "athletics",
              "against": "climbing"
            },
            "amount": 5
          }
        },
        {
          "change": {
            "kind": "d20Bonus",
            "scope": {
              "test": "abilityCheck",
              "ability": "strength",
              "skill": "athletics",
              "against": "swimming"
            },
            "amount": 5
          }
        }
      ],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diese Handschuhe trägst, hast du eine Kletterbewegungsrate und eine Schwimmbewegungsrate in Höhe deiner Bewegungsrate sowie einen Bonus von +5 auf Stärkewürfe (Athletik), die du ausführst, um zu klettern oder zu schwimmen."
  },
  {
    "id": "2024:heilerausruestung",
    "slug": "heilerausruestung",
    "source": "srd521",
    "edition": "2024",
    "name": "Heilerausrüstung",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 5,
      "coin": "gp"
    },
    "weight": 1.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": {
      "maximum": 10,
      "recharge": null,
      "start": "full"
    },
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Stabilisieren",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Eine Heilerausrüstung reicht für zehn Anwendungen. Als Verwenden-Aktion kannst du eine der Anwendungen verbrauchen, um eine bewusstlose Kreatur mit 0 Trefferpunkten zu stabilisieren, ohne dass du dazu einen Weisheitswurf (Heilkunde) ausführen musst."
  },
  {
    "id": "2024:heiliger-raecher",
    "slug": "heiliger-raecher",
    "source": "srd521",
    "edition": "2024",
    "name": "Heiliger Rächer",
    "category": "weapon",
    "rarity": "legendary",
    "variant": "beliebige einfache Waffe oder Kriegswaffe",
    "attunement": true,
    "attunementRequirement": "durch einen Paladin",
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": 3,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "weaponDamageDice",
            "dice": "2W10",
            "damageType": "radiant",
            "when": "thisWeapon",
            "against": "fiendsAndUndead"
          }
        },
        {
          "change": {
            "kind": "rollMode",
            "scope": {
              "test": "savingThrow",
              "against": "magic"
            },
            "mode": "advantage"
          }
        }
      ],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Du erhältst einen Bonus von +3 auf Angriffs- und Schadenswürfe, die du mit dieser magischen Waffe ausführst. Triffst du einen Unhold oder Untoten damit, so erleidet diese Kreatur zusätzlich 2W10 gleißenden Schaden.\n\nWenn du die gezogene Waffe hältst, erzeugt sie eine Ausströmung von drei Metern, die von dir ausgeht. Du und alle verbündeten Kreaturen innerhalb der Ausströmung seid bei Rettungs würfen gegen Zauber und andere magische Effekte im Vorteil. Wenn du mindestens 17 Stufen als Paladin hast, erhöht sich die Größe der Ausströmung auf neun Meter."
  },
  {
    "id": "2024:heiliges-symbol-amulett",
    "slug": "heiliges-symbol-amulett",
    "source": "srd521",
    "edition": "2024",
    "name": "Heiliges Symbol (Amulett)",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 5,
      "coin": "gp"
    },
    "weight": 0.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Ein heiliges Symbol hat eine der Formen, die in der Tabelle „Heilige Symbole“ aufgeführt sind. Es ist mit Juwelen besetzt oder mit Malereien versehen, um göttliche Magie zu kanalisieren. Kleriker und Paladine können ein heiliges Symbol als Zauberfokus verwenden.\n\nIn der Tabelle ist angegeben, ob ein heiliges Symbol gehalten oder getragen werden oder sich auf Stoff (wie ein Wappenrock oder Banner) oder einem Schild befinden muss.\n\n**Heilige Symbole**\n\n| Symbol | Gewicht | Kosten |\n| --- | --- | --- |\n| Amulett (getragen oder gehalten) | 0,5 kg | 5 GM |\n| Emblem (auf Stoff oder Schild) | − | 5 GM |\n| Reliquie (gehalten) | 1 kg | 5 GM |"
  },
  {
    "id": "2024:heiliges-symbol-emblem",
    "slug": "heiliges-symbol-emblem",
    "source": "srd521",
    "edition": "2024",
    "name": "Heiliges Symbol (Emblem)",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 5,
      "coin": "gp"
    },
    "weight": null,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Ein heiliges Symbol hat eine der Formen, die in der Tabelle „Heilige Symbole“ aufgeführt sind. Es ist mit Juwelen besetzt oder mit Malereien versehen, um göttliche Magie zu kanalisieren. Kleriker und Paladine können ein heiliges Symbol als Zauberfokus verwenden.\n\nIn der Tabelle ist angegeben, ob ein heiliges Symbol gehalten oder getragen werden oder sich auf Stoff (wie ein Wappenrock oder Banner) oder einem Schild befinden muss.\n\n**Heilige Symbole**\n\n| Symbol | Gewicht | Kosten |\n| --- | --- | --- |\n| Amulett (getragen oder gehalten) | 0,5 kg | 5 GM |\n| Emblem (auf Stoff oder Schild) | − | 5 GM |\n| Reliquie (gehalten) | 1 kg | 5 GM |"
  },
  {
    "id": "2024:heiliges-symbol-reliquie",
    "slug": "heiliges-symbol-reliquie",
    "source": "srd521",
    "edition": "2024",
    "name": "Heiliges Symbol (Reliquie)",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 5,
      "coin": "gp"
    },
    "weight": 1,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Ein heiliges Symbol hat eine der Formen, die in der Tabelle „Heilige Symbole“ aufgeführt sind. Es ist mit Juwelen besetzt oder mit Malereien versehen, um göttliche Magie zu kanalisieren. Kleriker und Paladine können ein heiliges Symbol als Zauberfokus verwenden.\n\nIn der Tabelle ist angegeben, ob ein heiliges Symbol gehalten oder getragen werden oder sich auf Stoff (wie ein Wappenrock oder Banner) oder einem Schild befinden muss.\n\n**Heilige Symbole**\n\n| Symbol | Gewicht | Kosten |\n| --- | --- | --- |\n| Amulett (getragen oder gehalten) | 0,5 kg | 5 GM |\n| Emblem (auf Stoff oder Schild) | − | 5 GM |\n| Reliquie (gehalten) | 1 kg | 5 GM |"
  },
  {
    "id": "2024:heiltrank",
    "slug": "heiltrank",
    "source": "srd521",
    "edition": "2024",
    "name": "Heiltrank",
    "category": "potion",
    "rarity": "common",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 50,
      "coin": "gp"
    },
    "weight": 0.25,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Trinken",
          "effect": {
            "kind": "actions",
            "actions": [
              {
                "kind": "heal",
                "targets": {
                  "allies": 1,
                  "perSlotAbove": 0
                },
                "amount": "entered",
                "roll": {
                  "dice": "2W4",
                  "bonus": 2
                }
              }
            ]
          },
          "cost": {
            "kind": "consume"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieser Trank ist ein magischer Gegenstand.\n\nAls Bonusaktion kannst du ihn zu dir nehmen oder einer anderen Kreatur im Abstand von bis zu 1,5 Metern von dir verabreichen. Eine Kreatur, die die magische rote Flüssigkeit in dieser Phiole trinkt, erhält 2W4+2 Trefferpunkte zurück."
  },
  {
    "id": "2024:heiltraenke",
    "slug": "heiltraenke",
    "source": "srd521",
    "edition": "2024",
    "name": "Heiltränke",
    "category": "potion",
    "rarity": "varies",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Trinken",
          "effect": {
            "kind": "actions",
            "actions": [
              {
                "kind": "heal",
                "targets": {
                  "allies": 1,
                  "perSlotAbove": 0
                },
                "amount": "entered"
              }
            ]
          },
          "cost": {
            "kind": "consume"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Trank zu dir nimmst, erhältst du Trefferpunkte zurück. Die Anzahl der wiederhergestellten Trefferpunkte hängt von der Seltenheit des Tranks ab, wie in der nachstehenden Tabelle aufgeführt.\n\nUnabhängig von ihrer Stärke bestehen Heiltränke aus roter Flüssigkeit, die schimmert, wenn sie bewegt wird.\n\n| Trank | Zurückerhaltene TP | Seltenheit |\n| --- | --- | --- |\n| Heiltrank | 2W4+2 | Gewöhnlich |\n| Trank der Mächtigen Heilung | 4W4+4 | Ungewöhnlich |\n| Trank der Überlegenen Heilung | 8W4+8 | Selten |\n| Trank der Höchsten Heilung | 10W4+20 | Sehr selten |"
  },
  {
    "id": "2024:hellebarde",
    "slug": "hellebarde",
    "source": "srd521",
    "edition": "2024",
    "name": "Hellebarde",
    "category": "weapon",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 20,
      "coin": "gp"
    },
    "weight": 3,
    "bundle": 1,
    "weapon": {
      "category": "martial",
      "kind": "melee",
      "damage": {
        "dice": "1W10",
        "type": "slashing"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [
        "heavy",
        "reach",
        "twoHanded"
      ],
      "versatileDice": null,
      "range": null,
      "propertiesText": "Schwer, Weitreichend, Zweihändig",
      "mastery": "Spalten"
    },
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Schwer:** Du bist bei Angriffswürfen mit schweren Waffen im Nachteil, wenn du bei Nahkampfwaffen einen Stärkewert von weniger als 13 und bei Fernkampfwaffen einen Geschicklichkeitswert von weniger als 13 hast.\n\n**Weitreichend:** Bei Waffen mit der Eigenschaft Weitreichend ist die normale Angriffsreichweite um 1,5 Meter erhöht. Dies gilt auch bei Gelegenheitsangriffen.\n\n**Zweihändig:** Waffen mit der Eigenschaft Zweihändig müssen mit zwei Händen geführt werden.\n\n**Meisterschaft – Spalten:** Wenn du eine Kreatur mit einem Nahkampfangriffswurf triffst, den du mit dieser Waffe ausführst, kannst du mit der Waffe einen weiteren Nahkampfangriff auf eine zweite Kreatur im Abstand von bis zu 1,5 Metern von der ersten ausführen, sofern die zweite sich ebenfalls in Reichweite befindet.\n\nBei einem Treffer erleidet die Kreatur den Waffenschaden. Du fügst dem Schaden jedoch nicht deinen Attributsmodifikator hinzu, sofern dieser Modifikator nicht negativ ist. Du kannst diesen zusätzlichen Angriff nur einmal pro Zug ausführen."
  },
  {
    "id": "2024:helm-der-pracht",
    "slug": "helm-der-pracht",
    "source": "srd521",
    "edition": "2024",
    "name": "Helm der Pracht",
    "category": "wondrous",
    "rarity": "veryRare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "damageDefense",
            "defense": "resistance",
            "damageType": "fire"
          }
        }
      ],
      "powers": [
        {
          "name": "Feuerball",
          "effect": {
            "kind": "spell",
            "spell": "Feuerball",
            "saveDc": 18
          },
          "cost": {
            "kind": "free"
          }
        },
        {
          "name": "Feuerwand",
          "effect": {
            "kind": "spell",
            "spell": "Feuerwand",
            "saveDc": 18
          },
          "cost": {
            "kind": "free"
          }
        },
        {
          "name": "Regenbogenspiel",
          "effect": {
            "kind": "spell",
            "spell": "Regenbogenspiel",
            "saveDc": 18
          },
          "cost": {
            "kind": "free"
          }
        },
        {
          "name": "Tageslicht",
          "effect": {
            "kind": "spell",
            "spell": "Tageslicht",
            "saveDc": 18
          },
          "cost": {
            "kind": "free"
          }
        }
      ],
      "toggles": [
        {
          "changes": [
            {
              "kind": "weaponDamageDice",
              "dice": "1W6",
              "damageType": "fire"
            }
          ]
        }
      ],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieser Helm ist mit 1W10 Diamanten, 2W10 Rubinen, 3W10 Feueropalen und 4W10 Opalen besetzt. Wenn ein Edelstein herausgebrochen wird, zerfällt er zu Staub. Wenn alle Edelsteine entfernt oder zerstört wurden, verliert der Helm seine Magie.\n\nWenn du den Helm trägst, erhältst du die folgenden Vorzüge:\n\n**Diamantlicht:** Solange der Helm mindestens einen Diamanten hat, erzeugt er eine Ausströmung von neun Metern. Wenn sich in diesem Bereich mindestens ein Untoter befindet, herrscht dämmriges Licht in der Ausströmung. Untote, die ihren Zug in dem Bereich beginnen, erleiden 1W6 gleißenden Schaden.\n\n**Feueropal-Flammen:** Solange der Helm mindestens einen Feueropal hat, kannst du eine magische Aktion ausführen und eine Waffe, die du hältst, in Flammen aufgehen lassen. Die Flammen spenden in einem Radius von drei Metern helles Licht und in einem Radius von weiteren drei Metern dämmriges Licht. Die Flammen sind für dich und deine Waffe harmlos. Wenn du bei einem Angriff mit der brennenden Waffe triffst, erleidet das Ziel zusätzlich 1W6 Feuerschaden. Die Flammen bleiben bestehen, bis du eine Bonusaktion ausführst, um sie zu löschen, oder bis du die Waffe wegsteckst oder fallen lässt.\n\n**Feuerschaden erleiden:** Würfle mit 1W20, wenn du den Helm trägst und Feuerschaden erleidest, nachdem dir ein Rettungswurf gegen einen Zauber misslungen ist. Wenn du eine 1 würfelst, gibt der Helm Lichtstrahlen von seinen verbleibenden Edelsteinen ab und wird dann zerstört. Jede Kreatur innerhalb einer Ausströmung von 18 Metern, die von dir ausgeht, muss einen SG-17-Geschicklichkeitsrettungswurf bestehen, oder sie wird von einem Strahl getroffen. Dabei erleidet sie so viel gleißenden Schaden, wie Edelsteine am Helm verbleiben.\n\n**Rubin-Resistenz:** Solange der Helm mindestens einen Rubin hat, bist du gegen Feuerschaden resistent.\n\n**Zauber:** Du kannst einen der folgenden Zauber (Rettungswurf-SG 18) wirken und als Komponente einen Edelstein des Helms vom angegebenen Typ verwenden: Feuerball (Feueropal), Feuerwand (Rubin), Regenbogenspiel (Diamant) oder Tageslicht (Opal). Der Edelstein wird zerstört, wenn der Zauber gewirkt wird, und verschwindet vom Helm."
  },
  {
    "id": "2024:helm-der-telepathie",
    "slug": "helm-der-telepathie",
    "source": "srd521",
    "edition": "2024",
    "name": "Helm der Telepathie",
    "category": "wondrous",
    "rarity": "uncommon",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Gedanken wahrnehmen",
          "effect": {
            "kind": "spell",
            "spell": "Gedanken wahrnehmen",
            "saveDc": 13
          },
          "cost": {
            "kind": "free"
          },
          "uses": {
            "count": 1,
            "recharge": "dawn"
          }
        },
        {
          "name": "Einflüsterung",
          "effect": {
            "kind": "spell",
            "spell": "Einflüsterung",
            "saveDc": 13
          },
          "cost": {
            "kind": "free"
          },
          "uses": {
            "count": 1,
            "recharge": "dawn"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Helm trägst, verfügst du über Telepathie mit einer Reichweite von neun Metern, und du kannst die Zauber Gedanken wahrnehmen und Einflüsterung (Rettungswurf-SG 13) mit dem Helm wirken. Wurde einer der Zauber mit dem Helm gewirkt, so kann dieser Zauber erst ab dem nächsten Morgengrauen erneut mit ihm gewirkt werden."
  },
  {
    "id": "2024:helm-der-teleportation",
    "slug": "helm-der-teleportation",
    "source": "srd521",
    "edition": "2024",
    "name": "Helm der Teleportation",
    "category": "wondrous",
    "rarity": "rare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 3,
      "recharge": {
        "on": "dawn",
        "amount": {
          "dice": "1W3"
        }
      },
      "start": "full"
    },
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Teleportieren",
          "effect": {
            "kind": "spell",
            "spell": "Teleportieren"
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieser Helm hat drei Ladungen. Wenn du ihn trägst, kannst du eine Ladung verbrauchen, um den Zauber Teleportieren damit zu wirken. Der Helm erhält täglich im Morgengrauen 1W3 verbrauchte Ladungen zurück."
  },
  {
    "id": "2024:helm-des-sprachenverstehens",
    "slug": "helm-des-sprachenverstehens",
    "source": "srd521",
    "edition": "2024",
    "name": "Helm des Sprachenverstehens",
    "category": "wondrous",
    "rarity": "uncommon",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Sprachen verstehen",
          "effect": {
            "kind": "spell",
            "spell": "Sprachen verstehen"
          },
          "cost": {
            "kind": "free"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Helm trägst, kannst du den Zauber Sprachen verstehen damit wirken."
  },
  {
    "id": "2024:henkersschwert",
    "slug": "henkersschwert",
    "source": "srd521",
    "edition": "2024",
    "name": "Henkersschwert",
    "category": "weapon",
    "rarity": "legendary",
    "variant": "Glefe, Krummsäbel, Langschwert oder Zweihandschwert",
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": 3,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Du erhältst einen Bonus von +3 auf Angriffs- und Schadenswürfe, die du mit dieser magischen Waffe ausführst. Außerdem ignoriert die Waffe Resistenz gegen Hiebschaden.\n\nWenn du mit dieser Waffe eine Kreatur angreifst, die mindestens einen Kopf hat, und beim Angriffswurf eine 20 würfelst, schlägst du der Kreatur einen Kopf ab. Die Kreatur stirbt, wenn sie ohne den verlorenen Kopf nicht leben kann. Kreaturen sind gegen diesen Effekt immun, wenn sie immun gegen Hiebschaden sind, wenn sie keinen Kopf haben oder brauchen oder wenn der SL entscheidet, dass sie zu groß sind, als dass ihr Kopf mit dieser Waffe abgeschlagen werden könnte. Solche Kreaturen erleiden stattdessen zusätzlich 30 Hiebschaden durch den Treffer. Eine Kreatur mit Legendärer Resistenz kann eine tägliche Anwendung dieses Merkmals verbrauchen, um den Kopfverlust zu vermeiden und stattdessen den zusätzlichen Schaden zu erleiden."
  },
  {
    "id": "2024:holzschnitzwerkzeug",
    "slug": "holzschnitzwerkzeug",
    "source": "srd521",
    "edition": "2024",
    "name": "Holzschnitzwerkzeug",
    "category": "tool",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 1,
      "coin": "gp"
    },
    "weight": 2.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Attribut:** Geschicklichkeit Gewicht: 2,5 kg\n\n**Verwenden:** Muster in Holz schnitzen (SG 10)\n\n**Herstellen:** Fernkampfwaffen (außer Muskete, Pistole und Schleuder), Kampfstab, Knüppel, Zweihandknüppel, Arkaner Fokus, Blasrohrpfeile, Bolzen, Druidischer\n\nFokus, Pfeile, Tintenfüller"
  },
  {
    "id": "2024:horn",
    "slug": "horn",
    "source": "srd521",
    "edition": "2024",
    "name": "Horn",
    "category": "tool",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 3,
      "coin": "gp"
    },
    "weight": 1,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Attribut:** Charisma Gewicht: Variiert\n\n**Verwenden:** Eine bekannte Melodie spielen (SG 10) oder eine Melodie improvisieren (SG 15)\n\n**Varianten:** Dudelsack (30 GM, 3 kg),\n\nFlöte (2 GM, 0,5 kg), Gambe (30 GM, 0,5 kg), Hackbrett (25 GM, 5 kg), Horn (3 GM, 1 kg), Laute (35 GM, 1 kg), Leier (30 GM, 1 kg), Panflöte (12 GM, 1 kg), Schalmei (2 GM, 0,5 kg),\n\nTrommel (6 GM, 1,5 kg)"
  },
  {
    "id": "2024:horn-der-sprengung",
    "slug": "horn-der-sprengung",
    "source": "srd521",
    "edition": "2024",
    "name": "Horn der Sprengung",
    "category": "wondrous",
    "rarity": "rare",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Du kannst eine magische Aktion ausführen, um ins Horn zu stoßen. Daraufhin gibt dieses in einem Kegel von neun Metern einen Donnerknall von sich, der bis zu 180 Meter weit zu hören ist. Jede Kreatur im Kegel führt einen SG-15-Konstitutions rettungswurf aus. Misslingt der Wurf, so erleidet die Kreatur 5W8 Schallschaden und ist eine Minute lang taub. Bei einem erfolgreichen Rettungswurf erleidet die Kreatur nur halb so viel Schaden. Gegenstände aus Glas oder Kristall im Kegel, die nicht getragen oder gehalten werden, erleiden 10W8 Schallschaden.\n\nWann immer die Magie des Horns verwendet wird, besteht ein Risiko von 20 Prozent, dass das Horn explodiert. Die Explosion fügt dem Hornbläser 10W6 Energieschaden zu und zerstört das Horn."
  },
  {
    "id": "2024:horn-von-walhalla",
    "slug": "horn-von-walhalla",
    "source": "srd521",
    "edition": "2024",
    "name": "Horn von Walhalla",
    "category": "wondrous",
    "rarity": "varies",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 1,
      "recharge": null,
      "start": "full"
    },
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": [
        {
          "name": "Silber",
          "passive": [],
          "powers": [
            {
              "name": "Blasen",
              "effect": {
                "kind": "actions",
                "actions": [
                  {
                    "kind": "summon",
                    "creatures": [
                      "Berserker"
                    ],
                    "count": 2,
                    "exclusive": true
                  }
                ]
              },
              "cost": {
                "kind": "charges",
                "amount": 1
              }
            }
          ]
        },
        {
          "name": "Messing",
          "passive": [],
          "powers": [
            {
              "name": "Blasen",
              "effect": {
                "kind": "actions",
                "actions": [
                  {
                    "kind": "summon",
                    "creatures": [
                      "Berserker"
                    ],
                    "count": 3,
                    "exclusive": true
                  }
                ]
              },
              "cost": {
                "kind": "charges",
                "amount": 1
              }
            }
          ]
        },
        {
          "name": "Bronze",
          "passive": [],
          "powers": [
            {
              "name": "Blasen",
              "effect": {
                "kind": "actions",
                "actions": [
                  {
                    "kind": "summon",
                    "creatures": [
                      "Berserker"
                    ],
                    "count": 4,
                    "exclusive": true
                  }
                ]
              },
              "cost": {
                "kind": "charges",
                "amount": 1
              }
            }
          ]
        },
        {
          "name": "Eisen",
          "passive": [],
          "powers": [
            {
              "name": "Blasen",
              "effect": {
                "kind": "actions",
                "actions": [
                  {
                    "kind": "summon",
                    "creatures": [
                      "Berserker"
                    ],
                    "count": 5,
                    "exclusive": true
                  }
                ]
              },
              "cost": {
                "kind": "charges",
                "amount": 1
              }
            }
          ]
        }
      ]
    },
    "description": "Du kannst eine magische Aktion ausführen, um ins Horn zu stoßen. Daraufhin erscheinen Geisterkrieger von der Ebene Ysgard in freien Bereichen im Abstand von bis zu 18 Metern von dir. Jeder Geist verwendet den Wertekasten des Berserkers und kehrt nach Ysgard zurück, wenn eine Stunde vergangen ist oder wenn seine Trefferpunkte auf 0 sinken. Die Geister sehen wie lebendige, atmende Krieger aus. Sie sind gegen die Zustände Bezaubert und Verängstigt immun. Wenn das Horn verwendet wurde, kann es erst nach sieben Tagen erneut verwendet werden.\n\nEs sind vier Arten des Horns von Walhalla bekannt, die jeweils aus einem anderen Metall bestehen.\n\nDie Art des Horns bestimmt, wie viele Geister es beschwört und welche Voraussetzung zu seiner Verwendung erfüllt sein muss. Der SL wählt die Art des Horns aus oder bestimmt sie zufällig, indem er anhand der folgenden Tabelle würfelt.\n\nWenn du in das Horn stößt, ohne dass die Voraussetzung erfüllt ist, greifen die beschworenen Geister dich an. Wenn die Voraussetzung erfüllt ist, sind sie dir und deinen Verbündeten gegenüber freundlich gesinnt und gehorchen deinen Befehlen.\n\n| 1W100 | Hornart | Geister | Voraussetzung |\n| --- | --- | --- | --- |\n| 1–40 | Silber | 2 | − |\n| 41–75 | Messing | 3 | Übung im Umgang mit allen einfachen Waffen |\n| 76–90 | Bronze | 4 | Vertrautheit mit allen mittelschweren Rüstungen |\n| 91–100 | Eisen | 5 | Übung im Umgang mit allen Kriegswaffen |"
  },
  {
    "id": "2024:hufeisen-der-geschwindigkeit",
    "slug": "hufeisen-der-geschwindigkeit",
    "source": "srd521",
    "edition": "2024",
    "name": "Hufeisen der Geschwindigkeit",
    "category": "wondrous",
    "rarity": "rare",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Beschlagen",
          "effect": {
            "kind": "actions",
            "actions": [
              {
                "kind": "effect",
                "targets": {
                  "allies": 1,
                  "perSlotAbove": 0
                },
                "duration": {
                  "concentration": false,
                  "rounds": null
                },
                "changes": [
                  {
                    "kind": "stat",
                    "stat": "speed",
                    "operation": "add",
                    "value": 9
                  }
                ]
              }
            ]
          },
          "cost": {
            "kind": "free"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Diese Hufeisen sind in Vierersätzen zu finden.\n\nDu kannst als magische Aktion den Huf eines Pferds oder einer ähnlichen Kreatur mit einem der Hufeisen berühren, woraufhin dieses sich mit dem Huf verbindet. Das Entfernen eines Hufeisens erfordert ebenfalls eine magische Aktion.\n\nWenn alle vier Hufeisen an den Hufen derselben Kreatur befestigt sind, ist deren Bewegungsrate um neun Meter erhöht."
  },
  {
    "id": "2024:hufeisen-des-zephyrs",
    "slug": "hufeisen-des-zephyrs",
    "source": "srd521",
    "edition": "2024",
    "name": "Hufeisen des Zephyrs",
    "category": "wondrous",
    "rarity": "veryRare",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Beschlagen",
          "effect": {
            "kind": "actions",
            "actions": [
              {
                "kind": "effect",
                "targets": {
                  "allies": 1,
                  "perSlotAbove": 0
                },
                "duration": {
                  "concentration": false,
                  "rounds": null
                },
                "changes": []
              }
            ]
          },
          "cost": {
            "kind": "free"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Diese Hufeisen sind in Vierersätzen zu finden.\n\nDu kannst als magische Aktion den Huf eines Pferds oder einer ähnlichen Kreatur mit einem der Hufeisen berühren, woraufhin dieses sich mit dem Huf verbindet. Das Entfernen eines Hufeisens erfordert ebenfalls eine magische Aktion.\n\nWenn alle vier Hufeisen an den Hufen eines Pferds oder einer ähnlichen Kreatur befestigt sind, schwebt die Kreatur zehn Zentimeter über dem Boden und kann sich dabei normal bewegen. Dieser Effekt erlaubt der Kreatur, flüssige oder instabile Oberflächen wie Wasser oder Lava zu überqueren oder über ihnen zu stehen. Die Kreatur hinterlässt keine Spuren und ignoriert schwieriges Gelände. Außerdem kann sie bis zu zwölf Stunden täglich reisen, ohne Erschöpfungsstufen wegen längerem Reisen zu erhalten."
  },
  {
    "id": "2024:hut-der-verkleidung",
    "slug": "hut-der-verkleidung",
    "source": "srd521",
    "edition": "2024",
    "name": "Hut der Verkleidung",
    "category": "wondrous",
    "rarity": "uncommon",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Selbstverkleidung",
          "effect": {
            "kind": "spell",
            "spell": "Selbstverkleidung"
          },
          "cost": {
            "kind": "free"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Hut trägst, kannst du den Zauber Selbstverkleidung wirken. Der Zauber endet, wenn der Hut abgesetzt wird."
  },
  {
    "id": "2024:hut-der-vielen-zauber",
    "slug": "hut-der-vielen-zauber",
    "source": "srd521",
    "edition": "2024",
    "name": "Hut der Vielen Zauber",
    "category": "wondrous",
    "rarity": "veryRare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": "durch einen Magier",
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Unbekannter Zauber",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "free"
          },
          "uses": {
            "count": 1,
            "recharge": "shortRest"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieser spitze Hut hat die folgenden Eigenschaften:\n\n**Zauberfokus:** Wenn du den Hut hältst, kannst du ihn als Zauberfokus für deine Magierzauber verwenden. Jeder Zauber, den du mit dem Hut wirkst, hat eine besondere Gestenkomponente:\n\nDu musst in den Hut greifen und den Zauber „herausziehen“.\n\n**Unbekannter Zauber:** Wenn du den Hut hältst, kannst du versuchen, einen Zauber des mindestens 1. Grades zu wirken, den du nicht kennst.\n\nDer Zauber muss in der Zauberliste des Magiers enthalten sein. Er muss einen Grad aufweisen, den du wirken kannst, und er darf keine Materialkomponenten haben, die mehr als 1.000 GM kosten. Wenn du einen Zauber ausgewählt hast, musst du einen Zauberplatz verbrauchen, dessen Grad dem des Zaubers entspricht. Führe dann einen Intelligenzwurf (Arkane Kunde) aus (SG 10 plus Zaubergrad), um zu ermitteln, ob du den Zauber wirkst. Bei einem Erfolg wirkst du den Zauber mit dem normalen Zeitaufwand, und du kannst diese Eigenschaft erst erneut verwenden, wenn du eine kurze oder lange Rast beendet hast. Misslingt der Wurf, so misslingt auch der Zauber, und stattdessen tritt ein zufälliger Effekt auf, der durch Würfeln anhand der folgenden Tabelle ermittelt wird.\n\nJeder Zauber, den du mit dem Hut wirkst, verwendet deinen Zauberrettungswurf-SG und deinen Zauberangriffsbonus.\n\n| 1W100 | Effekt |\n| --- | --- |\n| 1–50 | Du wirkst einen zufälligen Zauber, der durch Würfeln mit 1W10 ermittelt wird. 1: Vergrößern/Verkleinern (Vergrößern-Effekt), 2: Vergrößern/Verkleinern (Verkleinern-Effekt), 3: Feenfeuer, 4: Feuerball, 5: Windstoß, 6: Unsichtbarkeit (auf dich gewirkt), 7: Blitz, 8: Macht der Vorstellungskraft, 9: Verwandlung, 10: Stinkende Wolke. |\n| 51–55 | Du bist bis zum Ende deines nächsten Zugs betäubt und glaubst, dass soeben etwas Überwältigendes geschehen ist. |\n| 56–60 | Ein harmloser Schmetterlingsschwarm füllt einen Würfel mit drei Metern Kantenlänge im Abstand von bis zu neun Metern von dir. Der Schwarm löst sich nach einer Minute auf. |\n| 61–65 | Du ziehst einen nichtmagischen Gegenstand aus dem Hut. Würfle mit 1W4, um den Gegenstand zu ermitteln. 1: Phiole mit Säure, 2: Flasche mit Alchemistenfeuer, 3: Brechstange, 4: Brennende Fackel. |\n| 66–70 | Du erleidest einen Anfall von „magischer Krankheit“ und bist eine Stunde lang vergiftet. |\n| 71–75 | Du bist bis zum Ende deines nächsten Zugs versteinert. |\n| 76–80 | Du ziehst einen nichtmagischen Gegenstand aus dem Hut. Würfle mit 1W4, um den Gegenstand zu ermitteln. 1: Dolch, 2: Seil mit Enterhaken an einem Ende, 3: Tasche mit Krähenfüßen, 4: Edelstein im Wert von 50 GM. |\n| 81–85 | Eine Kreatur erscheint in einem freien Bereich so nahe wie möglich bei dir. Sie steht nicht unter deiner Kontrolle und handelt, wie sie es normalerweise tun würde. Die Kreatur verschwindet, wenn eine Stunde vergangen ist oder wenn ihre Trefferpunkte auf 0 sinken. Würfle mit 1W4, um die Kreatur zu ermitteln. 1: Kamel, 2: Würgeschlange, 3: Elefant, 4: Maultier. |\n| 86–90 | Ein feindlich gesinnter Fledermausschwarm fliegt aus dem Hut, besetzt deinen Bereich und greift dich an. |\n| 91–95 | Ein vertikales Zweiwegeportal mit drei Metern Durchmesser zu einer anderen Existenzebene öffnet sich in einem freien Bereich im Abstand von bis zu neun Metern von dir und bleibt bis zum Ende deines nächsten Zugs offen. Der SL bestimmt, wohin es führt. |\n| 96–100 | Du ziehst einen magischen Gegenstand aus dem Hut. Würfle mit 1W6, um die Seltenheit des Gegenstands zu ermitteln. 1–3: Gewöhnlich, 4–5: Ungewöhnlich, 6: Selten. Der SL wählt den Gegenstand aus, der nach einer Stunde verschwindet, sofern er bis dahin nicht verbraucht oder zerstört wurde. |"
  },
  {
    "id": "2024:ifrit-flasche",
    "slug": "ifrit-flasche",
    "source": "srd521",
    "edition": "2024",
    "name": "Ifrit-Flasche",
    "category": "wondrous",
    "rarity": "veryRare",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 3,
      "recharge": null,
      "start": "full"
    },
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Öffnen",
          "effect": {
            "kind": "actions",
            "actions": [
              {
                "kind": "summon",
                "creatures": [
                  "Ifrit"
                ],
                "count": 1,
                "exclusive": true
              }
            ]
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du eine magische Aktion ausführst, um den Stopfen dieser bemalten Messingflasche zu entfernen, entströmt ihr eine dichte Rauchwolke. Am Ende deines Zugs verschwindet der Rauch in einer harmlosen Stichflamme, und in einem freien Bereich im Abstand von bis zu neun Metern von dir erscheint ein Ifrit.\n\nWenn die Flasche erstmals geöffnet wird, würfelt der SL anhand der folgenden Tabelle, um zu ermitteln, was geschieht.\n\n| 1W10 | Effekt |\n| --- | --- |\n| 1 | Der Ifrit greift dich an. Nach fünf Kampfrunden verschwindet er, und die Flasche verliert ihre Magie. |\n| 2–9 | Der Ifrit versteht deine Sprachen und gehorcht deinen Befehlen eine Stunde lang. Danach kehrt er in die Flasche zurück, die einen neuen Stopfen erhält. Der Stopfen kann 24 Stunden lang nicht entfernt werden. Wenn die Flasche die nächsten zwei Male geöffnet wird, tritt derselbe Effekt auf. Wenn die Flasche ein viertes Mal geöffnet wird, entflieht der Ifrit, und die Flasche verliert ihre Magie. |\n| 10 | Der Ifrit versteht deine Sprachen und kann einmal den Zauber Wunsch für dich wirken. Wenn er den Wunsch gewährt hat oder eine Stunde vergangen ist, verschwindet er, und die Flasche verliert ihre Magie. |"
  },
  {
    "id": "2024:ioun-stein",
    "slug": "ioun-stein",
    "source": "srd521",
    "edition": "2024",
    "name": "Ioun-Stein",
    "category": "wondrous",
    "rarity": "varies",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": [
        {
          "name": "Absorption",
          "passive": [],
          "powers": []
        },
        {
          "name": "Agilität",
          "passive": [
            {
              "change": {
                "kind": "stat",
                "stat": "dexterity",
                "operation": "add",
                "value": 2,
                "maximum": 20
              }
            }
          ],
          "powers": []
        },
        {
          "name": "Erkenntnis",
          "passive": [
            {
              "change": {
                "kind": "stat",
                "stat": "wisdom",
                "operation": "add",
                "value": 2,
                "maximum": 20
              }
            }
          ],
          "powers": []
        },
        {
          "name": "Ernährung",
          "passive": [],
          "powers": []
        },
        {
          "name": "Führungskraft",
          "passive": [
            {
              "change": {
                "kind": "stat",
                "stat": "charisma",
                "operation": "add",
                "value": 2,
                "maximum": 20
              }
            }
          ],
          "powers": []
        },
        {
          "name": "Höhere Absorption",
          "passive": [],
          "powers": []
        },
        {
          "name": "Meisterschaft",
          "passive": [],
          "powers": []
        },
        {
          "name": "Regeneration",
          "passive": [],
          "powers": [
            {
              "name": "Regenerieren",
              "effect": {
                "kind": "actions",
                "actions": [
                  {
                    "kind": "heal",
                    "targets": {
                      "allies": 1,
                      "perSlotAbove": 0,
                      "self": true
                    },
                    "amount": 15
                  }
                ]
              },
              "cost": {
                "kind": "free"
              }
            }
          ]
        },
        {
          "name": "Reserve",
          "passive": [],
          "powers": []
        },
        {
          "name": "Schutz",
          "passive": [
            {
              "change": {
                "kind": "stat",
                "stat": "armorClass",
                "operation": "add",
                "value": 1
              }
            }
          ],
          "powers": []
        },
        {
          "name": "Standhaftigkeit",
          "passive": [
            {
              "change": {
                "kind": "stat",
                "stat": "constitution",
                "operation": "add",
                "value": 2,
                "maximum": 20
              }
            }
          ],
          "powers": []
        },
        {
          "name": "Stärke",
          "passive": [
            {
              "change": {
                "kind": "stat",
                "stat": "strength",
                "operation": "add",
                "value": 2,
                "maximum": 20
              }
            }
          ],
          "powers": []
        },
        {
          "name": "Verstand",
          "passive": [
            {
              "change": {
                "kind": "stat",
                "stat": "intelligence",
                "operation": "add",
                "value": 2,
                "maximum": 20
              }
            }
          ],
          "powers": []
        },
        {
          "name": "Wahrnehmung",
          "passive": [
            {
              "change": {
                "kind": "rollMode",
                "scope": {
                  "test": "initiative"
                },
                "mode": "advantage"
              }
            },
            {
              "change": {
                "kind": "rollMode",
                "scope": {
                  "test": "abilityCheck",
                  "ability": "wisdom",
                  "skill": "perception"
                },
                "mode": "advantage"
              }
            }
          ],
          "powers": []
        }
      ]
    },
    "description": "Ioun-Steine sind etwa murmelgroß und tragen ihren Namen in Anlehnung an Ioun, Göttin des Wissens und der Prophezeiungen, die in einigen Welten verehrt wird. Es gibt viele Arten von Ioun-Steinen mit jeweils eigenen Kombinationen aus Form und Farbe.\n\nWenn du eine magische Aktion ausführst, um einen Ioun-Stein in die Luft zu werfen, umkreist der Stein deinen Kopf im Abstand von 1W3 × 0,3 Metern und gewährt dir seinen Vorzug. Es können bis zu drei Ioun-Steine gleichzeitig deinen Kopf umkreisen.\n\nJeder Ioun-Stein, der deinen Kopf umkreist, gilt als Gegenstand, den du trägst. Der kreisende Stein vermeidet Kontakt mit anderen Kreaturen und Gegenständen. Er kreist so, dass er Kollisionen sowie allen Versuchen anderer Kreaturen ausweicht, ihn anzugreifen oder zu fangen.\n\nDu kannst als Verwenden-Aktion beliebig viele Ioun-Steine, die deinen Kopf umkreisen, ergreifen und verstauen. Wenn deine Einstimmung auf einen Ioun-Stein endet, während der Stein deinen Kopf umkreist, fällt er zu Boden, als hättest du ihn fallengelassen.\n\nDie Art des Steins bestimmt seine Seltenheit und seine Effekte.\n\n**Absorption (sehr selten):** Wenn dieser blasslilafarbene elliptische Stein deinen Kopf umkreist, kannst du eine Reaktion ausführen und einen Zauber des höchstens 4. Grades aufheben, der von einer Kreatur gewirkt wird, die du sehen kannst. Ein aufgehobener Zauber hat keinen Effekt, und alle Ressourcen, die zum Wirken verwendet wurden, sind vergeudet. Wenn der Stein insgesamt 20 Zaubergrade aufgehoben hat, brennt er aus, wird mattgrau und verliert seine Magie.\n\n**Agilität (sehr selten):** Wenn diese tiefrote Kugel deinen Kopf umkreist, ist dein Geschicklichkeitswert um 2 erhöht (auf höchstens 20).\n\n**Erkenntnis (sehr selten):** Wenn diese leuchtend blaue Kugel deinen Kopf umkreist, ist dein Weisheitswert um 2 erhöht (auf höchstens 20).\n\n**Ernährung (selten):** Wenn dieser farblose spindelförmige Stein deinen Kopf umkreist, musst du weder essen noch trinken.\n\n**Führungskraft (sehr selten):** Wenn diese rosa und grün marmorierte Kugel deinen Kopf umkreist, ist dein Charismawert um 2 erhöht (auf höchstens 20).\n\n**Höhere Absorption (legendär):** Wenn dieser lila und grün marmorierte elliptische Stein deinen Kopf umkreist, kannst du eine Reaktion ausführen und einen Zauber des höchstens 8. Grades aufheben, der von einer Kreatur gewirkt wird, die du sehen kannst. Ein aufgehobener Zauber hat keinen Effekt, und alle Ressourcen, die zum Wirken verwendet wurden, sind vergeudet. Wenn der Stein insgesamt 20 Zaubergrade aufgehoben hat, brennt er aus, wird mattgrau und verliert seine Magie.\n\n**Meisterschaft (legendär):** Wenn dieses blassgrüne Prisma deinen Kopf umkreist, ist dein Übungsbonus um 1 erhöht.\n\n**Regeneration (legendär):** Am Ende jeder Stunde, die dieser perlweiße spindelförmige Stein deinen Kopf umkreist hat, erhältst du 15 Trefferpunkte zurück, sofern du mindestens 1 Trefferpunkt hast.\n\n**Reserve (selten):** Dieses leuchtend violette Prisma speichert Zauber, die in es hineingewirkt werden, sodass du sie später verwenden kannst. Der Stein kann jeweils bis zu vier Zaubergrade aufnehmen. Wenn er gefunden wird, enthält er 1W4 Zaubergrade in Form von Zaubern nach Wahl des SL.\n\nJede Kreatur kann einen Zauber des 1. bis 4. Grades in den Stein wirken. Dazu muss sie den Stein berühren, während sie den Zauber wirkt. Der Zauber hat dann keinen Effekt, sondern wird im Stein gespeichert. Wenn der Stein den Zauber nicht aufnehmen kann, wird der Zauber wirkungslos verbraucht. Der beim Wirken verwendete Zaubergrad bestimmt, wie viel Platz der Zauber im Stein verbraucht.\n\nWenn dieser Stein deinen Kopf umkreist, kannst du einen beliebigen der darin gespeicherten Zauber wirken. Der Zauber verwendet den Zaubergrad, den Zauberrettungswurf-SG, den Zauberangriffsbonus und das Attribut zum Zauberwirken des ursprünglichen Zauberwirkers, wird aber in jeder anderen Form behandelt, als hättest du ihn gewirkt. Danach ist er nicht mehr im Stein gespeichert und gibt seinen Platz frei.\n\n**Stärke (sehr selten):** Wenn dieser hellblaue rautenförmige Stein deinen Kopf umkreist, ist dein Stärkewert um 2 erhöht (auf höchstens 20).\n\n**Schutz (selten):** Wenn dieses altrosafarbene Prisma deinen Kopf umkreist, erhältst du einen Bonus von +1 auf deine Rüstungsklasse.\n\n**Standhaftigkeit (sehr selten):** Wenn dieser rosafarbene rautenförmige Stein deinen Kopf umkreist, ist dein Konstitutionswert um 2 erhöht (auf höchstens 20).\n\n**Verstand (sehr selten):** Wenn diese scharlachrot und blau marmorierte Kugel deinen Kopf umkreist, ist dein Intelligenzwert um 2 erhöht (auf höchstens 20).\n\n**Wahrnehmung (selten):** Wenn dieser dunkelblaue rhombenförmige Stein deinen Kopf umkreist, bist du bei Initiativewürfen und bei Weisheitswürfen (Wahrnehmung) im Vorteil."
  },
  {
    "id": "2024:jagdfalle",
    "slug": "jagdfalle",
    "source": "srd521",
    "edition": "2024",
    "name": "Jagdfalle",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 5,
      "coin": "gp"
    },
    "weight": 12.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Als Verwenden-Aktion kannst du eine Jagdfalle stellen – einen gezahnten Stahlring, der zuschnappt, wenn eine Kreatur auf die Druckplatte in der Mitte tritt. Die Falle ist mit einer schweren Kette an einem Fixpunkt wie einem Baum oder einem in den Boden gerammten Pfahl befestigt. Eine Kreatur, die auf die Platte tritt, muss einen SG-13-Geschicklichkeitsrettungswurf bestehen, oder sie erleidet 1W4 Stichschaden, und ihre Bewegungsrate ist bis zum Beginn ihres nächsten Zugs auf 0 verringert. Anschließend ist die Bewegung der Kreatur durch die Länge der Kette (üblicherweise ein Meter) begrenzt, bis die Kreatur sich aus der Falle befreien kann. Eine Kreatur kann ihre Aktion verwenden, um einen SG-13-Stärkewurf (Athletik) auszuführen. Bei einem Erfolg befreit es sich selbst oder eine andere Kreatur in Reichweite aus der Falle. Jeder misslungene Wurf fügt der Kreatur in der Falle 1 Stichschaden zu."
  },
  {
    "id": "2024:juwelierwerkzeug",
    "slug": "juwelierwerkzeug",
    "source": "srd521",
    "edition": "2024",
    "name": "Juwelierwerkzeug",
    "category": "tool",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 25,
      "coin": "gp"
    },
    "weight": 1,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Attribut:** Intelligenz Gewicht: 1 kg\n\n**Verwenden:** Den Wert eines Edelsteins bestimmen\n\n(SG 15)\n\n**Herstellen:** Arkaner Fokus, Heiliges Symbol"
  },
  {
    "id": "2024:kalligrafiewerkzeug",
    "slug": "kalligrafiewerkzeug",
    "source": "srd521",
    "edition": "2024",
    "name": "Kalligrafiewerkzeug",
    "category": "tool",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 10,
      "coin": "gp"
    },
    "weight": 2.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Attribut:** Geschicklichkeit Gewicht: 2,5 kg\n\n**Verwenden:** Ästhetischen und fälschungssicheren Text notieren (SG 15)\n\n**Herstellen:** Tinte, Zauberschriftrolle"
  },
  {
    "id": "2024:kampfstab",
    "slug": "kampfstab",
    "source": "srd521",
    "edition": "2024",
    "name": "Kampfstab",
    "category": "weapon",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 2,
      "coin": "sp"
    },
    "weight": 2,
    "bundle": 1,
    "weapon": {
      "category": "simple",
      "kind": "melee",
      "damage": {
        "dice": "1W6",
        "type": "bludgeoning"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [
        "versatile"
      ],
      "versatileDice": "1W8",
      "range": null,
      "propertiesText": "Vielseitig (1W8)",
      "mastery": "Umstoßen"
    },
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Vielseitig:** Waffen mit der Eigenschaft Vielseitig können mit einer Hand oder mit zwei Händen geführt werden. Mit der Eigenschaft wird ein Schadenswert in Klammern genannt. Diesen Schaden bewirkt die Waffe, wenn sie mit zwei Händen geführt wird, um einen Nahkampfangriff auszuführen.\n\n**Meisterschaft – Umstoßen:** Wenn du eine Kreatur mit dieser Waffe triffst, kannst du sie zu einem Konstitutionsrettungswurf (SG 8 plus Attributsmodifikator für den Angriffswurf plus dein Übungsbonus) zwingen. Misslingt der Wurf, so wird die Kreatur umgestoßen und hat den Zustand Liegend."
  },
  {
    "id": "2024:kampfstab-des-akrobaten",
    "slug": "kampfstab-des-akrobaten",
    "source": "srd521",
    "edition": "2024",
    "name": "Kampfstab des Akrobaten",
    "category": "weapon",
    "rarity": "veryRare",
    "variant": "Kampfstab",
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": 2,
    "weapon": {
      "category": "simple",
      "kind": "melee",
      "damage": {
        "dice": "1W6",
        "type": "bludgeoning"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [
        "versatile",
        "thrown"
      ],
      "versatileDice": "1W8",
      "range": {
        "normal": 9,
        "long": 36
      },
      "propertiesText": "Vielseitig (1W8), Wurfwaffe (Reichweite 9/36)",
      "mastery": "Umstoßen"
    },
    "armor": null,
    "container": null,
    "bonus": 2,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "rollMode",
            "scope": {
              "test": "abilityCheck",
              "skill": "acrobatics"
            },
            "mode": "advantage"
          }
        }
      ],
      "powers": [
        {
          "name": "Angriffsabwehr",
          "effect": {
            "kind": "actions",
            "actions": [
              {
                "kind": "effect",
                "targets": {
                  "allies": 1,
                  "perSlotAbove": 0,
                  "self": true
                },
                "duration": {
                  "concentration": false,
                  "rounds": 1
                },
                "changes": [
                  {
                    "kind": "stat",
                    "stat": "armorClass",
                    "operation": "add",
                    "value": 5
                  }
                ]
              }
            ]
          },
          "cost": {
            "kind": "free"
          },
          "uses": {
            "count": 1,
            "recharge": "shortRest"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Du hast einen Bonus von +2 auf Angriffs- und Schadenswürfe mit dieser magischen Waffe.\n\nWenn du die Waffe hältst, kannst du sie entweder als Bonusaktion oder nach deinem Initiativewurf in einem Radius von bis zu drei Metern grünes Licht spenden lassen, oder du kannst das Licht als Bonusaktion löschen.\n\nDu kannst außerdem eine Bonusaktion ausführen, um die Form der Waffe zu verändern: Du kannst sie zu einem 15 Zentimeter langen Zepter (zur einfachen Aufbewahrung), zu einer drei Meter langen Stange oder wieder zum Kampfstab werden lassen. Die Waffe kann nicht größer werden, als es der Platz um sie herum erlaubt.\n\nIn bestimmten Formen hat die Waffe folgende zusätzliche Eigenschaften:\n\nAkrobatische Hilfe (nur als Kampfstab und als\n\n**Drei-Meter-Stange):** Wenn du diese Waffe hältst, bist du bei Geschicklichkeitswürfen (Akrobatik) im Vorteil.\n\n**Angriffsabwehr (nur als Kampfstab):** Wenn du von einem Angriff getroffen wirst, während du die Waffe hältst, kannst du eine Reaktion ausführen und die Waffe um dich herumwirbeln lassen.\n\nDadurch erhältst du einen Bonus von +5 auf deine Rüstungsklasse gegen den auslösenden Angriff, sodass dieser möglicherweise misslingt. Du kannst diese Eigenschaft erst nach einer kurzen oder langen Rast erneut verwenden.\n\n**Fernkampfwaffe (nur als Kampfstab):** Diese Waffe ist eine Wurfwaffe mit einer Grundreichweite von neun Metern und einer Maximalreichweite von 36 Metern. Sofort nach einem Fernkampfangriff mit der Waffe fliegt diese zurück in deine Hand."
  },
  {
    "id": "2024:karaffe-des-endlosen-wassers",
    "slug": "karaffe-des-endlosen-wassers",
    "source": "srd521",
    "edition": "2024",
    "name": "Karaffe des Endlosen Wassers",
    "category": "wondrous",
    "rarity": "uncommon",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn diese verkorkte Karaffe geschüttelt wird, schwappt es darin, als enthielte sie Wasser.\n\nDie Karaffe wiegt ein Kilogramm.\n\nDu kannst eine magische Aktion ausführen, um den Stopfen zu entfernen und eines von drei Befehlswörtern auszusprechen. Daraufhin fließt eine bestimmte Menge von Süß- oder Salzwasser (nach deiner Wahl) aus der Karaffe. Das Wasser hört zu Beginn deines nächsten Zugs auf zu fließen. Wähle eines der folgenden Befehlswörter aus:\n\n**Spritzer:** Die Karaffe erzeugt vier Liter Wasser.\n\n**Springbrunnen:** Die Karaffe erzeugt 20 Liter Wasser.\n\n**Geysir:** Die Karaffe erzeugt 120 Liter Wasser, das in einer neun Meter langen und 30 Zentimeter breiten Linie herausschießt. Wenn du die Karaffe hältst, kannst du mit dem Geysir in eine bestimmte Richtung zielen (keine Aktion erforderlich).\n\nEine Kreatur deiner Wahl in der Linie muss einen\n\nSG-13-Stärkerettungswurf bestehen, oder sie erleidet 1W4 Wuchtschaden, wird umgestoßen und hat den Zustand Liegend. Du kannst statt auf eine Kreatur auch auf einen Gegenstand zielen, der nicht getragen oder gehalten wird und der nicht mehr als 100 Kilogramm wiegt.\n\nDer Gegenstand wird vom Geysir umgestoßen."
  },
  {
    "id": "2024:karte",
    "slug": "karte",
    "source": "srd521",
    "edition": "2024",
    "name": "Karte",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 1,
      "coin": "gp"
    },
    "weight": null,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du eine korrekte Karte konsultierst, hast du einen Bonus von +5 auf Weisheitswürfe (Überlebenskunst), die du ausführst, um dich im auf der Karte dargestellten Gebiet zurechtzufinden."
  },
  {
    "id": "2024:karten-der-illusionen",
    "slug": "karten-der-illusionen",
    "source": "srd521",
    "edition": "2024",
    "name": "Karten der Illusionen",
    "category": "wondrous",
    "rarity": "uncommon",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Diese Schatulle enthält einen Satz Karten.\n\nEin vollständiger Satz besteht aus 34 Karten.\n\nDavon stellen 32 bestimmte Kreaturen dar, und zwei haben eine spiegelnde Oberfläche. Wenn die Karten als Teil eines Schatzes gefunden werden, fehlen in der Regel 1W20-1 Karten.\n\nDie Magie des Kartensatzes funktioniert nur, wenn die Karten zufällig gezogen werden.\n\nDu kannst eine magische Aktion ausführen, um eine zufällige Karte aus dem Stapel zu ziehen und an einem Punkt im Abstand von bis zu neun Metern von dir zu Boden zu werfen. Über dieser Karte manifestiert sich die Illusion einer Kreatur, welche durch Würfeln anhand der Tabelle „Karten der Illusionen“ ermittelt wird. Die Illusion bleibt bestehen, bis sie gebannt wird. Sie sieht aus und verhält sich wie eine echte Kreatur dieses Typs, kann allerdings keinen Schaden bewirken.\n\nBefindest du dich im Abstand von bis zu 36 Metern von der Kreatur und kannst sie sehen, so kannst du eine magische Aktion ausführen, um sie an einen anderen Ort im Abstand von bis zu neun Metern von ihrer Karte zu bewegen.\n\nPhysische Interaktionen mit der Kreatur enttarnen sie als illusionär, da Gegenstände sie durchdringen. Eine Kreatur kann eine Studieren-Aktion ausführen, um die illusionäre Kreatur visuell zu inspizieren. Sie erkennt sie als Illusion, wenn sie einen SG-15-Intelligenzwurf (Nachforschungen) besteht.\n\nDie Illusion bleibt bestehen, bis sie gebannt (mit dem Zauber Magie bannen oder einem ähnlichen Effekt) oder ihre Karte bewegt wird. Mit der Illusion verschwindet auch das Bild auf der entsprechenden Karte, und diese kann nicht erneut verwendet werden.\n\n**Karten der Illusionen**\n\n| 1W100 | Illusion* |\n| --- | --- |\n| 1–3 | Assassine |\n| 4–6 | Ausgewachsener roter Drache |\n| 7–9 | Banditenhauptmann |\n| 10–12 | Basilisk |\n| 13–15 | Berserker |\n| 16–18 | Druide |\n| 19–21 | Eisengolem |\n| 22–24 | Erinnye |\n| 25–27 | Erzmagier |\n| 28–30 | Ettin |\n| 31–33 | Feuerriese |\n| 34–36 | Frostriese |\n| 37–39 | Gnollkrieger |\n| 40–42 | Goblinkrieger |\n| 43–45 | Grottenschratkrieger |\n| 46–48 | Hobgoblin-Krieger |\n| 49–51 | Hügelriese |\n| 52–54 | Inkubus |\n| 55–57 | Koboldkrieger |\n| 58–60 | Lich |\n| 61–63 | Medusa |\n| 64–66 | Nachtvettel |\n| 67–69 | Oger |\n| 70–72 | Oni |\n| 73–75 | Priester |\n| 76–78 | Ritter |\n| 79–81 | Sukkubus |\n| 82–84 | Troll |\n| 85–87 | Veteranenkrieger |\n| 88–90 | Wächternaga |\n| 91–93 | Wolkenriese |\n| 94–96 | Wyvern |\n| 97–100 | Der Kartenzieher |\n\n*Wertekästen für diese Kreaturen (außer dem Kartenzieher) findest du im Monsterhandbuch."
  },
  {
    "id": "2024:kartografenwerkzeug",
    "slug": "kartografenwerkzeug",
    "source": "srd521",
    "edition": "2024",
    "name": "Kartografenwerkzeug",
    "category": "tool",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 15,
      "coin": "gp"
    },
    "weight": 3,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Attribut:** Weisheit Gewicht: 3 kg\n\n**Verwenden:** Die Karte eines kleinen Gebiets zeichnen\n\n(SG 15)\n\n**Herstellen:** Karte"
  },
  {
    "id": "2024:kerze",
    "slug": "kerze",
    "source": "srd521",
    "edition": "2024",
    "name": "Kerze",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 1,
      "coin": "cp"
    },
    "weight": null,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Eine brennende Kerze spendet eine Stunde lang in einem Radius von 1,5 Metern helles Licht und in einem Radius von weiteren 1,5 Metern dämmriges Licht."
  },
  {
    "id": "2024:kerze-der-anrufung",
    "slug": "kerze-der-anrufung",
    "source": "srd521",
    "edition": "2024",
    "name": "Kerze der Anrufung",
    "category": "wondrous",
    "rarity": "veryRare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Tor",
          "effect": {
            "kind": "spell",
            "spell": "Tor"
          },
          "cost": {
            "kind": "consume"
          }
        }
      ],
      "toggles": [
        {
          "changes": [
            {
              "kind": "rollMode",
              "scope": {},
              "mode": "advantage"
            }
          ]
        }
      ],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Die Magie dieser Kerze wird aktiviert, indem die Kerze angezündet wird. Dies erfordert eine magische Aktion. Wenn die Kerze vier Stunden lang gebrannt hat, ist sie zerstört. Du kannst sie vorher ausblasen, um sie später wieder zu verwenden.\n\nZiehe die Brenndauer in Minutenschritten von der Gesamtbrenndauer ab.\n\nWenn die Kerze brennt, spendet sie in einem Radius von neun Metern dämmriges Licht.\n\nWenn du dich in diesem Licht befindest, bist du bei W20-Prüfungen im Vorteil. Außerdem können Kleriker und Druiden, die sich in diesem Licht befinden, vorbereitete Zauber des 1. Grades wirken, ohne Zauberplätze zu verbrauchen.\n\nAlternativ kannst du den Zauber Tor wirken, wenn du die Kerze zum ersten Mal anzündest.\n\nDabei wird die Kerze zerstört. Das vom Zauber erzeugte Portal führt zu einer Äußeren Ebene, die der SL auswählt oder durch Würfeln anhand der folgenden Tabelle bestimmt.\n\n| 1W100 | Äußere Ebene | 1W100 | Äußere Ebene |\n| --- | --- | --- | --- |\n| 1–5 | Abyss | 55–62 | Elysium |\n| 6–10 | Acheron | 63–67 | Gehenna |\n| 11–17 | Arborea | 68–72 | Hades |\n| 18–25 | Arcadia | 73–77 | Limbus |\n| 26–33 | Berg Celestia | 78–85 | Mechanus |\n| 34–41 | Bestienlande | 86–90 | Neun Höllen |\n| 42–49 | Bytopia | 91–95 | Pandämonium |\n| 50–54 | Carceri | 96–100 | Ysgard |"
  },
  {
    "id": "2024:kette",
    "slug": "kette",
    "source": "srd521",
    "edition": "2024",
    "name": "Kette",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 5,
      "coin": "gp"
    },
    "weight": 5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Als Verwenden-Aktion kannst du eine Kette um eine nicht bereitwillige Kreatur im Abstand von bis zu 1,5 Metern von dir schlingen, die gepackt, kampfunfähig oder festgesetzt ist, sofern du einen SG-13-Stärkewurf (Athletik) bestehst. Werden die Beine der Kreatur gefesselt, so ist die Kreatur festgesetzt, bis sie entkommt. Um die Kette abzustreifen, muss die Kreatur als Aktion einen SG-18-Geschicklichkeitswurf (Akrobatik) bestehen. Die Kette zu sprengen erfordert einen erfolgreichen SG-20-Stärkewurf (Athletik) als Aktion."
  },
  {
    "id": "2024:kettenhemd",
    "slug": "kettenhemd",
    "source": "srd521",
    "edition": "2024",
    "name": "Kettenhemd",
    "category": "armor",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 50,
      "coin": "gp"
    },
    "weight": 10,
    "bundle": 1,
    "weapon": null,
    "armor": {
      "type": "medium",
      "armorClass": 13,
      "strength": null,
      "stealthDisadvantage": false
    },
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": ""
  },
  {
    "id": "2024:kettenpanzer",
    "slug": "kettenpanzer",
    "source": "srd521",
    "edition": "2024",
    "name": "Kettenpanzer",
    "category": "armor",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 75,
      "coin": "gp"
    },
    "weight": 27.5,
    "bundle": 1,
    "weapon": null,
    "armor": {
      "type": "heavy",
      "armorClass": 16,
      "strength": 13,
      "stealthDisadvantage": true
    },
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": ""
  },
  {
    "id": "2024:kleidung-fein",
    "slug": "kleidung-fein",
    "source": "srd521",
    "edition": "2024",
    "name": "Kleidung, fein",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 15,
      "coin": "gp"
    },
    "weight": 3,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Feine Kleidung besteht aus teuren Stoffen und ist mit kunstvollen Details verziert. Manche Veranstaltungen und Orte können nur in feiner Kleidung besucht werden."
  },
  {
    "id": "2024:kleidung-reise",
    "slug": "kleidung-reise",
    "source": "srd521",
    "edition": "2024",
    "name": "Kleidung, Reise",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 2,
      "coin": "gp"
    },
    "weight": 2,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Reisekleidung besteht aus belastbarem Material und eignet sich zum Reisen durch verschiedene Umgebungen."
  },
  {
    "id": "2024:kletterausruestung",
    "slug": "kletterausruestung",
    "source": "srd521",
    "edition": "2024",
    "name": "Kletterausrüstung",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 25,
      "coin": "gp"
    },
    "weight": 6,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Zur Kletterausrüstung gehören Gurtzeug, Handschuhe, Kletterhaken und Steigeisen. Als Verwenden-Aktion kannst du dich mit der Kletterausrüstung durch Verankern sichern, um vom Ankerpunkt nicht tiefer als 7,5 Meter stürzen zu können. In diesem Fall kannst du dich höchstens 7,5 Meter weit bewegen, ohne den Anker als Bonusaktion zu lösen."
  },
  {
    "id": "2024:knueppel",
    "slug": "knueppel",
    "source": "srd521",
    "edition": "2024",
    "name": "Knüppel",
    "category": "weapon",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 1,
      "coin": "sp"
    },
    "weight": 1,
    "bundle": 1,
    "weapon": {
      "category": "simple",
      "kind": "melee",
      "damage": {
        "dice": "1W4",
        "type": "bludgeoning"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [
        "light"
      ],
      "versatileDice": null,
      "range": null,
      "propertiesText": "Leicht",
      "mastery": "Verlangsamen"
    },
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Leicht:** Wenn du in deinem Zug die Angriffsaktion ausführst und mit einer leichten Waffe angreifst, kannst du später im selben Zug als Bonusaktion einen zusätzlichen Angriff ausführen. Dieser zusätzliche Angriff muss mit einer anderen leichten Waffe ausgeführt werden, und du kannst dem Schaden des zusätzlichen Angriffs nicht deinen Attributsmodifikator hinzufügen, sofern dieser Modifikator nicht negativ ist. Beispiel: Du kannst mit einem Kurzschwert in der einen Hand und einem Dolch in der anderen angreifen, indem du die Angriffsaktion und eine Bonusaktion ausführst. Du fügst dem Schadenswurf der Bonusaktion jedoch nicht deinen Stärke- oder Geschicklichkeitsmodifikator hinzu, sofern dieser Modifikator nicht negativ ist.\n\n**Meisterschaft – Verlangsamen:** Wenn du eine Kreatur mit dieser Waffe triffst und ihr Schaden zufügst, kannst du ihre Bewegungsrate bis zum Beginn deines nächsten Zugs um drei Meter verringern. Wird die Kreatur mehrfach von Waffen mit dieser Eigenschaft getroffen, so wird ihre Bewegungsrate dennoch nur um drei Meter verringert."
  },
  {
    "id": "2024:koecher",
    "slug": "koecher",
    "source": "srd521",
    "edition": "2024",
    "name": "Köcher",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 1,
      "coin": "gp"
    },
    "weight": 0.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": {
      "capacity": null,
      "weightless": false
    },
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Ein Köcher fasst bis zu 20 Pfeile."
  },
  {
    "id": "2024:kochutensilien",
    "slug": "kochutensilien",
    "source": "srd521",
    "edition": "2024",
    "name": "Kochutensilien",
    "category": "tool",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 1,
      "coin": "gp"
    },
    "weight": 4,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Attribut:** Weisheit Gewicht: 4 kg\n\n**Verwenden:** Geschmack von Nahrung verbessern (SG 10), verdorbene oder vergiftete Nahrung erkennen (SG 15)\n\n**Herstellen:** Rationen"
  },
  {
    "id": "2024:korb",
    "slug": "korb",
    "source": "srd521",
    "edition": "2024",
    "name": "Korb",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 4,
      "coin": "sp"
    },
    "weight": 1,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": {
      "capacity": 20,
      "weightless": false
    },
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Ein Korb fasst bis zu 20 Kilogramm in einem Volumen von 56 Litern."
  },
  {
    "id": "2024:kostuem",
    "slug": "kostuem",
    "source": "srd521",
    "edition": "2024",
    "name": "Kostüm",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 5,
      "coin": "gp"
    },
    "weight": 2,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "rollMode",
            "scope": {
              "test": "abilityCheck",
              "against": "disguise"
            },
            "mode": "advantage"
          }
        }
      ],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du ein Kostüm trägst, bist du bei allen Attributswürfen im Vorteil, die du ausführst, um dich als die entsprechende Person oder Art von Person zu tarnen."
  },
  {
    "id": "2024:kraehenfuesse",
    "slug": "kraehenfuesse",
    "source": "srd521",
    "edition": "2024",
    "name": "Krähenfüße",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 1,
      "coin": "gp"
    },
    "weight": 1,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Als Verwenden-Aktion kannst du Krähenfüße aus ihrem Beutel nehmen und in einem Bereich von 2,3 Quadratmetern im Abstand von bis zu 1,5 Metern von dir auslegen. Eine Kreatur, die diesen Bereich erstmals in einem Zug betritt, muss einen SG-15-Geschicklichkeitsrettungswurf bestehen, oder sie erleidet 1 Stichschaden, und ihre Bewegungsrate ist bis zum Beginn ihres nächsten Zugs auf 0 verringert. Es dauert zehn Minuten, die Krähenfüße wieder einzusammeln."
  },
  {
    "id": "2024:kraeuterkundeausruestung",
    "slug": "kraeuterkundeausruestung",
    "source": "srd521",
    "edition": "2024",
    "name": "Kräuterkundeausrüstung",
    "category": "tool",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 5,
      "coin": "gp"
    },
    "weight": 1.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Attribut:** Intelligenz Gewicht: 1,5 kg\n\n**Verwenden:** Eine Pflanze identifizieren (SG 10)\n\n**Herstellen:** Gegengift, Heilerausrüstung, Heiltrank,\n\nKerze"
  },
  {
    "id": "2024:kriegshammer",
    "slug": "kriegshammer",
    "source": "srd521",
    "edition": "2024",
    "name": "Kriegshammer",
    "category": "weapon",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 15,
      "coin": "gp"
    },
    "weight": 2.5,
    "bundle": 1,
    "weapon": {
      "category": "martial",
      "kind": "melee",
      "damage": {
        "dice": "1W8",
        "type": "bludgeoning"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [
        "versatile"
      ],
      "versatileDice": "1W10",
      "range": null,
      "propertiesText": "Vielseitig (1W10)",
      "mastery": "Stoßen"
    },
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Vielseitig:** Waffen mit der Eigenschaft Vielseitig können mit einer Hand oder mit zwei Händen geführt werden. Mit der Eigenschaft wird ein Schadenswert in Klammern genannt. Diesen Schaden bewirkt die Waffe, wenn sie mit zwei Händen geführt wird, um einen Nahkampfangriff auszuführen.\n\n**Meisterschaft – Stoßen:** Wenn du eine Kreatur mit dieser Waffe triffst, kannst du sie bis zu drei Meter weit in gerader Linie von dir wegstoßen, sofern sie von höchstens großer Größe ist."
  },
  {
    "id": "2024:kriegspicke",
    "slug": "kriegspicke",
    "source": "srd521",
    "edition": "2024",
    "name": "Kriegspicke",
    "category": "weapon",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 5,
      "coin": "gp"
    },
    "weight": 1,
    "bundle": 1,
    "weapon": {
      "category": "martial",
      "kind": "melee",
      "damage": {
        "dice": "1W8",
        "type": "piercing"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [
        "versatile"
      ],
      "versatileDice": "1W10",
      "range": null,
      "propertiesText": "Vielseitig (1W10)",
      "mastery": "Auslaugen"
    },
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Vielseitig:** Waffen mit der Eigenschaft Vielseitig können mit einer Hand oder mit zwei Händen geführt werden. Mit der Eigenschaft wird ein Schadenswert in Klammern genannt. Diesen Schaden bewirkt die Waffe, wenn sie mit zwei Händen geführt wird, um einen Nahkampfangriff auszuführen.\n\n**Meisterschaft – Auslaugen:** Wenn du eine Kreatur mit dieser Waffe triffst, ist diese Kreatur bei ihrem nächsten Angriffswurf vor Beginn deines nächsten Zugs im Nachteil."
  },
  {
    "id": "2024:kristallkugel",
    "slug": "kristallkugel",
    "source": "srd521",
    "edition": "2024",
    "name": "Kristallkugel",
    "category": "wondrous",
    "rarity": "veryRare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Ausspähung",
          "effect": {
            "kind": "spell",
            "spell": "Ausspähung",
            "saveDc": 17
          },
          "cost": {
            "kind": "free"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diese Kristallkugel berührst, kannst du Ausspähung (Rettungswurf-SG 17) damit wirken."
  },
  {
    "id": "2024:kristallkugel-der-telepathie",
    "slug": "kristallkugel-der-telepathie",
    "source": "srd521",
    "edition": "2024",
    "name": "Kristallkugel der Telepathie",
    "category": "wondrous",
    "rarity": "legendary",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Ausspähung",
          "effect": {
            "kind": "spell",
            "spell": "Ausspähung",
            "saveDc": 17
          },
          "cost": {
            "kind": "free"
          }
        },
        {
          "name": "Einflüsterung",
          "effect": {
            "kind": "spell",
            "spell": "Einflüsterung",
            "saveDc": 17
          },
          "cost": {
            "kind": "free"
          },
          "uses": {
            "count": 1,
            "recharge": "dawn"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diese Kristallkugel berührst, kannst du Ausspähung (Rettungswurf-SG 17) damit wirken. Außerdem kannst du telepathisch mit Kreaturen im Abstand von bis zu neun Metern vom Sensor des Zaubers kommunizieren, die du sehen kannst. Du kannst auf eine dieser Kreaturen auch den Zauber Einflüsterung (Rettungswurf-SG 17) durch den Sensor wirken. Du brauchst dich nicht auf den Zauber Einflüsterung zu konzentrieren, um ihn während seiner Wirkungsdauer aufrechtzuerhalten. Er endet jedoch, wenn der Zauber Ausspähung endet. Du kannst Einflüsterung erst ab dem nächsten Morgengrauen erneut auf diese Art verwenden."
  },
  {
    "id": "2024:kristallkugel-des-gedankenlesens",
    "slug": "kristallkugel-des-gedankenlesens",
    "source": "srd521",
    "edition": "2024",
    "name": "Kristallkugel des Gedankenlesens",
    "category": "wondrous",
    "rarity": "legendary",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Ausspähung",
          "effect": {
            "kind": "spell",
            "spell": "Ausspähung",
            "saveDc": 17
          },
          "cost": {
            "kind": "free"
          }
        },
        {
          "name": "Gedanken wahrnehmen",
          "effect": {
            "kind": "spell",
            "spell": "Gedanken wahrnehmen",
            "saveDc": 17
          },
          "cost": {
            "kind": "free"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diese Kristallkugel berührst, kannst du Ausspähung (Rettungswurf-SG 17) damit wirken. Außerdem kannst du den Zauber Gedanken wahrnehmen (Rettungswurf-SG 17) auf Kreaturen im Abstand von bis zu neun Metern vom Sensor des Zaubers wirken, die du sehen kannst.\n\nDu brauchst dich nicht auf den Zauber Gedanken wahrnehmen zu konzentrieren, um ihn während seiner Wirkungsdauer aufrechtzuerhalten. Er endet jedoch, wenn der Zauber Ausspähung endet."
  },
  {
    "id": "2024:kristallkugel-des-wahren-blicks",
    "slug": "kristallkugel-des-wahren-blicks",
    "source": "srd521",
    "edition": "2024",
    "name": "Kristallkugel des Wahren Blicks",
    "category": "wondrous",
    "rarity": "legendary",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Ausspähung",
          "effect": {
            "kind": "spell",
            "spell": "Ausspähung",
            "saveDc": 17
          },
          "cost": {
            "kind": "free"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diese Kristallkugel berührst, kannst du Ausspähung (Rettungswurf-SG 17) damit wirken. Außerdem hast du Wahrer Blick mit einer Reichweite von 36 Metern um den Sensor des Zaubers."
  },
  {
    "id": "2024:krug",
    "slug": "krug",
    "source": "srd521",
    "edition": "2024",
    "name": "Krug",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 2,
      "coin": "cp"
    },
    "weight": 2,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Ein Krug fasst bis zu 4 Liter."
  },
  {
    "id": "2024:krummsaebel",
    "slug": "krummsaebel",
    "source": "srd521",
    "edition": "2024",
    "name": "Krummsäbel",
    "category": "weapon",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 25,
      "coin": "gp"
    },
    "weight": 1.5,
    "bundle": 1,
    "weapon": {
      "category": "martial",
      "kind": "melee",
      "damage": {
        "dice": "1W6",
        "type": "slashing"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [
        "finesse",
        "light"
      ],
      "versatileDice": null,
      "range": null,
      "propertiesText": "Finesse, Leicht",
      "mastery": "Einkerben"
    },
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Finesse:** Wenn du mit Finesse-Waffen angreifst, hast du bei Angriffs- und Schadenswürfen die Wahl zwischen deinem Stärke- und deinem Geschicklichkeitsmodifikator. Du musst allerdings bei beiden Würfen denselben Modifikator verwenden.\n\n**Leicht:** Wenn du in deinem Zug die Angriffsaktion ausführst und mit einer leichten Waffe angreifst, kannst du später im selben Zug als Bonusaktion einen zusätzlichen Angriff ausführen. Dieser zusätzliche Angriff muss mit einer anderen leichten Waffe ausgeführt werden, und du kannst dem Schaden des zusätzlichen Angriffs nicht deinen Attributsmodifikator hinzufügen, sofern dieser Modifikator nicht negativ ist. Beispiel: Du kannst mit einem Kurzschwert in der einen Hand und einem Dolch in der anderen angreifen, indem du die Angriffsaktion und eine Bonusaktion ausführst. Du fügst dem Schadenswurf der Bonusaktion jedoch nicht deinen Stärke- oder Geschicklichkeitsmodifikator hinzu, sofern dieser Modifikator nicht negativ ist.\n\n**Meisterschaft – Einkerben:** Wenn du den zusätzlichen Angriff der Eigenschaft Leicht ausführst, kannst du dies als Teil der Angriffsaktion statt als Bonusaktion tun. Du kannst diesen zusätzlichen Angriff nur einmal pro Zug ausführen."
  },
  {
    "id": "2024:krummsaebel-der-geschwindigkeit",
    "slug": "krummsaebel-der-geschwindigkeit",
    "source": "srd521",
    "edition": "2024",
    "name": "Krummsäbel der Geschwindigkeit",
    "category": "weapon",
    "rarity": "veryRare",
    "variant": "Krummsäbel",
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": 1.5,
    "weapon": {
      "category": "martial",
      "kind": "melee",
      "damage": {
        "dice": "1W6",
        "type": "slashing"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [
        "finesse",
        "light"
      ],
      "versatileDice": null,
      "range": null,
      "propertiesText": "Finesse, Leicht",
      "mastery": "Einkerben"
    },
    "armor": null,
    "container": null,
    "bonus": 2,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Du erhältst einen Bonus von +2 auf Angriffs- und Schadenswürfe mit dieser magischen Waffe. Außerdem kannst du in jedem Zug einen Angriff mit ihr als Bonusaktion ausführen."
  },
  {
    "id": "2024:kugel-der-ausloeschung",
    "slug": "kugel-der-ausloeschung",
    "source": "srd521",
    "edition": "2024",
    "name": "Kugel der Auslöschung",
    "category": "wondrous",
    "rarity": "legendary",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Diese schwarze Kugel hat einen Durchmesser von 0,6 Metern. Sie ist ein Loch im Multiversum, das im Raum schwebt und durch ein umgebendes magisches Feld stabilisiert wird.\n\nDie Kugel löscht alle Materie aus, die sie durchdringt oder die von ihr durchdrungen wird. Die einzige Ausnahme sind Artefakte. Sofern sie nicht anfällig für Schaden durch eine Kugel der Auslöschung sind, passieren sie die Kugel, ohne Schaden zu nehmen. Alles andere, was von der Kugel berührt, jedoch nicht vollständig von ihr umschlossen und damit ausgelöscht wird, erleidet 8W10 Energieschaden.\n\n**Die Kugel kontrollieren:** Eine Kugel der Auslöschung ist ortsfest, bis jemand die Kontrolle über sie übernimmt. Wenn du dich im Abstand von bis zu 18 Metern von einer solchen Kugel befindest, kannst du eine magische Aktion und einen SG-25-Intelligenzwurf (Arkane Kunde) ausführen. Bei einem Erfolg kontrollierst du die Kugel bis zum Beginn deines nächsten Zugs. Wenn sie unter der Kontrolle einer anderen Kreatur stand, verliert diese die Kontrolle über die Kugel. Misslingt der Wurf, so bewegt die Kugel sich drei Meter weit in gerader Linie auf dich zu.\n\nWenn du die Kugel kontrollierst, kannst du eine Bonusaktion ausführen, um sie in eine Richtung deiner Wahl zu bewegen. Dabei kann sie eine Strecke in Höhe des 1,5-Fachen deines Intelligenzmodifikators in Metern (mindestens 1,5 Meter) zurücklegen. Eine Kreatur, in deren Bereich die Kugel gelangt, muss einen SG-19-Geschicklichkeitsrettungswurf bestehen, oder sie wird von der Kugel berührt und erleidet 8W10 Energieschaden. Wenn die Trefferpunkte der Kreatur durch diesen Schaden auf 0 sinken, wird die Kreatur ausgelöscht. Ihre Habseligkeiten bleiben zurück, jedoch keinerlei sterbliche Überreste.\n\n**Interaktionen mit der Kugel:** Wenn die Sphäre ein Ebenenportal (wie das durch den Zauber Tor) oder einen extradimensionalen Raum (wie den in einem Tragbaren Loch) berührt, entscheidet der SL mithilfe der folgenden Tabelle, was passiert.\n\n| 1W100 | Ergebnis |\n| --- | --- |\n| 1–50 | Die Kugel wird zerstört. |\n| 51–85 | Die Kugel bewegt sich durch das Portal oder in den extradimensionalen Raum. |\n| 86–100 | Ein Riss im Raum transportiert die Kugel sowie alle Kreaturen und Gegenstände im Abstand von bis zu 54 Metern von ihr auf eine zufällige Existenzebene. |"
  },
  {
    "id": "2024:kugel-der-drachen",
    "slug": "kugel-der-drachen",
    "source": "srd521",
    "edition": "2024",
    "name": "Kugel der Drachen",
    "category": "wondrous",
    "rarity": "artifact",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 7,
      "recharge": {
        "on": "dawn",
        "amount": {
          "dice": "1W4+3"
        }
      },
      "start": "full"
    },
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Ausspähung",
          "effect": {
            "kind": "spell",
            "spell": "Ausspähung",
            "saveDc": 18
          },
          "cost": {
            "kind": "charges",
            "amount": 3
          }
        },
        {
          "name": "Magie entdecken",
          "effect": {
            "kind": "spell",
            "spell": "Magie entdecken"
          },
          "cost": {
            "kind": "free"
          }
        },
        {
          "name": "Tageslicht",
          "effect": {
            "kind": "spell",
            "spell": "Tageslicht"
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        },
        {
          "name": "Todesschutz",
          "effect": {
            "kind": "spell",
            "spell": "Todesschutz"
          },
          "cost": {
            "kind": "charges",
            "amount": 2
          }
        },
        {
          "name": "Wunden heilen",
          "effect": {
            "kind": "spell",
            "spell": "Wunden heilen",
            "level": 9
          },
          "cost": {
            "kind": "charges",
            "amount": 4
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Eine Kugel ist eine geätzte Kristallkugel mit einem Durchmesser von rund 25 Zentimetern. Wenn sie verwendet wird, wächst ihr Durchmesser auf rund 50 Zentimeter an, und in ihrem Inneren beginnt ein Nebel zu wirbeln.\n\nWenn du auf eine Kugel eingestimmt bist, kannst du eine magische Aktion ausführen, um in die Tiefen der Kugel zu blicken. Du musst dann einen SG-15-Charismarettungswurf ausführen.\n\nBei einem erfolgreichen Rettungswurf kontrollierst du die Kugel, solange du auf sie eingestimmt bist. Misslingt der Wurf, so bist du von der Kugel bezaubert, solange du auf sie eingestimmt bist.\n\nSolange du auf diese Art bezaubert bist, kannst du deine Einstimmung auf die Kugel nicht freiwillig beenden, und die Kugel wirkt beliebig oft Einflüsterung (Rettungswurf-SG 18) auf dich und stachelt dich an, ihre bösen Ziele zu verfolgen. Die Drachenessenz in der Kugel kann viele verschiedene Ziele haben: Auslöschung einer bestimmten Gesellschaft oder Organisation, Freiheit von der Kugel, Mehrung des Leids in der Welt, von Tiamats Gefolgschaft oder ein Ziel nach Wahl des SL.\n\n**Zauber:** Die Kugel hat sieben Ladungen und erhält täglich im Morgengrauen 1W4+3 verbrauchte Ladungen zurück. Wenn du die Kugel kontrollierst, kannst du einen der Zauber der nachstehenden Tabelle damit wirken. In der Tabelle ist angegeben, wie viele Ladungen du verbrauchen musst, um den Zauber zu wirken.\n\n| Zauber | Ladungskosten |\n| --- | --- |\n| Ausspähung (Rettungswurf-SG 18) | 3 |\n| Magie entdecken | 0 |\n| Tageslicht | 1 |\n| Todesschutz | 2 |\n| Wunden heilen (Version des 9. Grades) | 4 |\n\n**Drachen herbeirufen:** Wenn du die Kugel kontrollierst, kannst du eine magische Aktion ausführen, damit die Kugel einen telepathischen Ruf 65 Kilometer weit in alle Richtungen aussendet. Chromatische Drachen in Reichweite fühlen sich genötigt, so schnell wie möglich und auf direktem Wege zur Kugel zu kommen. Auf Drachengottheiten wie Tiamat wirkt dieser Ruf nicht. Chromatische Drachen, die von der Kugel angezogen werden, können dir feindlich gesinnt sein, weil du sie genötigt hast. Wurde diese Eigenschaft verwendet, so kann sie erst eine Stunde später erneut verwendet werden.\n\n**Eine Kugel zerstören:** Eine Kugel der Drachen besitzt eine RK von 20 und wird zerstört, wenn sie Schaden durch eine Waffe +3 oder den Zauber Auflösung erleidet. Ansonsten ist sie unzerstörbar."
  },
  {
    "id": "2024:kurzbogen",
    "slug": "kurzbogen",
    "source": "srd521",
    "edition": "2024",
    "name": "Kurzbogen",
    "category": "weapon",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 25,
      "coin": "gp"
    },
    "weight": 1,
    "bundle": 1,
    "weapon": {
      "category": "simple",
      "kind": "ranged",
      "damage": {
        "dice": "1W6",
        "type": "piercing"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [
        "ammunition",
        "twoHanded"
      ],
      "versatileDice": null,
      "range": {
        "normal": 24,
        "long": 96
      },
      "propertiesText": "Geschosse (Reichweite 24/96, Pfeil), Zweihändig",
      "mastery": "Plagen"
    },
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Geschosse:** Du kannst Waffen mit der Eigenschaft Geschosse nur für Fernkampfangriffe verwenden, wenn du über entsprechende Geschosse verfügst. Die Art der erforderlichen Geschosse ist jeweils bei der Reichweite der Waffe angegeben. Jeder Angriff verbraucht ein Geschoss. Es ist Teil des Angriffs, die Waffe mit Geschossen zu laden (bei Einhandwaffen muss dazu eine Hand frei sein). Nach einem Kampf kannst du eine Minute damit verbringen, die Hälfte der Geschosse (abgerundet) zu bergen, die du im Kampf verbraucht hast. Der Rest geht verloren.\n\n**i w**\n\n| mprovisierte | Affen |\n| --- | --- |\n\nWenn du einen Gegenstand – ein Tischbein, eine Bratpfanne, eine Flasche – als provisorische Waffe verwendest, lies den Abschnitt „Improvisierte Waffen“ unter „Regelglossar“. Sieh dir diese Regeln auch an, wenn du eine Waffe auf ungewöhnliche Art verwendest, beispielsweise einen Nahkampfangriff mit einer Fernkampfwaffe ausführst.\n\n**Waffen**\n\n| Name | Schaden | Eigenschaften | Beherrschung | Gewicht | Kosten |\n| --- | --- | --- | --- | --- | --- |\n| Einfache Nahkampfwaffen |  |  |  |  |  |\n| Beil | 1W6 Hieb | Leicht, Wurfwaffe (Reichweite 6/18) | Plagen | 1 kg | 5 GM |\n| Dolch | 1W4 Stich | Finesse, Leicht, Wurfwaffe (Reichweite 6/18) | Einkerben | 0,5 kg | 2 GM |\n| Kampfstab | 1W6 Wucht Vielseitig (1W8) |  | Umstoßen | 2 kg | 2 SM |\n| Knüppel | 1W4 Wucht | Leicht | Verlangsamen | 1 kg | 1 SM |\n| Leichter Hammer | 1W4 Wucht | Leicht, Wurfwaffe (Reichweite 6/18) | Einkerben | 1 kg | 2 GM |\n| Sichel | 1W4 Hieb | Leicht | Einkerben | 1 kg | 1 GM |\n| Speer | 1W6 Stich | Vielseitig (1W8), Wurfwaffe (Reichweite 6/18) | Auslaugen | 1,5 kg | 1 GM |\n| Streitkolben | 1W6 Wucht | − | Auslaugen | 2 kg | 5 GM |\n| Wurfspeer | 1W6 Stich | Wurfwaffe (Reichweite 9/36) | Verlangsamen | 1 kg | 5 SM |\n| Zweihandknüppel Einfache Fernkampfwaffen | 1W8 Wucht Zweihändig |  | Stoßen | 5 kg | 2 SM |\n| Kurzbogen | 1W6 Stich | Geschosse (Reichweite 24/96, Pfeil), Zweihändig | Plagen | 1 kg | 25 GM |\n| Leichte Armbrust | 1W8 Stich | Geschosse (Reichweite 24/96, Bolzen), Laden, Zweihändig | Verlangsamen | 2,5 kg | 25 GM |\n| Schleuder | 1W4 Wucht | Geschosse (Reichweite 9/36, Kugel) | Verlangsamen | − | 1 SM |\n| Wurfpfeil Nahkampf-Kriegswaffen | 1W4 Stich | Finesse, Wurfwaffe (Reichweite 6/18) | Plagen | 125 g | 5 KM |\n| Dreizack | 1W8 Stich | Vielseitig (1W10), Wurfwaffe (Reichweite 6/18) | Umstoßen | 2 kg | 5 GM |\n| Flegel | 1W8 Wucht | − | Auslaugen | 1 kg | 10 GM |\n| Glefe | 1W10 Hieb | Schwer, Weitreichend, Zweihändig | Streifen | 3 kg | 20 GM |\n| Hellebarde | 1W10 Hieb | Schwer, Weitreichend, Zweihändig | Spalten | 3 kg | 20 GM |\n| Kriegshammer | 1W8 Wucht Vielseitig (1W10) |  | Stoßen | 2,5 kg | 15 GM |\n| Kriegspicke | 1W8 Stich | Vielseitig (1W10) | Auslaugen | 1 kg | 5 GM |\n| Krummsäbel | 1W6 Hieb | Finesse, Leicht | Einkerben | 1,5 kg | 25 GM |\n| Kurzschwert | 1W6 Stich | Finesse, Leicht | Plagen | 1 kg | 10 GM |\n| Langschwert | 1W8 Hieb | Vielseitig (1W10) | Auslaugen | 1,5 kg | 15 GM |\n| Lanze | 1W10 Stich | Schwer, Weitreichend, Zweihändig (sofern nicht beritten) | Umstoßen | 3 kg | 10 GM |\n| Morgenstern | 1W8 Stich | − | Auslaugen | 2 kg | 15 GM |\n| Peitsche | 1W4 Hieb | Finesse, Weitreichend | Verlangsamen | 1,5 kg | 2 GM |\n| Pike | 1W10 Stich | Schwer, Weitreichend, Zweihändig | Stoßen | 9 kg | 5 GM |\n| Rapier | 1W8 Stich | Finesse | Plagen | 1 kg | 25 GM |\n| Streitaxt | 1W8 Hieb | Vielseitig (1W10) | Umstoßen | 2 kg | 10 GM |\n| Zweihandaxt | 1W12 Hieb | Schwer, Zweihändig | Spalten | 3,5 kg | 30 GM |\n| Zweihandhammer | 2W6 Wucht Schwer, Zweihändig |  | Umstoßen | 5 kg | 10 GM |\n| Zweihandschwert Fernkampf-Kriegswaffen | 2W6 Hieb | Schwer, Zweihändig | Streifen | 3 kg | 50 GM |\n| Blasrohr | 1 Stich | Geschosse (Reichweite 7,5/30, Blasrohrpfeil), Laden | Plagen | 0,5 kg | 10 GM |\n| Handarmbrust | 1W6 Stich | Geschosse (Reichweite 9/36, Bolzen), Leicht, Laden | Plagen | 1,5 kg | 75 GM |\n| Langbogen | 1W8 Stich | Geschosse (Reichweite 45/180, Pfeil), Schwer, Zweihändig | Verlangsamen | 1 kg | 50 GM |\n| Muskete | 1W12 Stich | Geschosse (Reichweite 12/36, Kugel), Laden, Zweihändig | Verlangsamen | 5 kg 500 GM |  |\n| Pistole | 1W10 Stich | Geschosse (Reichweite 9/27, Kugel), Laden | Plagen | 1,5 kg 250 GM |  |\n| Schwere Armbrust 1W10 Stich |  | Geschosse (Reichweite 30/120, Bolzen), Laden, Schwer, Zweihändig | Stoßen | 9 kg | 50 GM |\n\n**Zweihändig:** Waffen mit der Eigenschaft Zweihändig müssen mit zwei Händen geführt werden.\n\n**Meisterschaft – Plagen:** Wenn du eine Kreatur mit dieser Waffe triffst und ihr Schaden zufügst, bist du beim nächsten Angriffswurf gegen diese Kreatur vor Ende deines nächsten Zugs im Vorteil."
  },
  {
    "id": "2024:kurzschwert",
    "slug": "kurzschwert",
    "source": "srd521",
    "edition": "2024",
    "name": "Kurzschwert",
    "category": "weapon",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 10,
      "coin": "gp"
    },
    "weight": 1,
    "bundle": 1,
    "weapon": {
      "category": "martial",
      "kind": "melee",
      "damage": {
        "dice": "1W6",
        "type": "piercing"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [
        "finesse",
        "light"
      ],
      "versatileDice": null,
      "range": null,
      "propertiesText": "Finesse, Leicht",
      "mastery": "Plagen"
    },
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Finesse:** Wenn du mit Finesse-Waffen angreifst, hast du bei Angriffs- und Schadenswürfen die Wahl zwischen deinem Stärke- und deinem Geschicklichkeitsmodifikator. Du musst allerdings bei beiden Würfen denselben Modifikator verwenden.\n\n**Leicht:** Wenn du in deinem Zug die Angriffsaktion ausführst und mit einer leichten Waffe angreifst, kannst du später im selben Zug als Bonusaktion einen zusätzlichen Angriff ausführen. Dieser zusätzliche Angriff muss mit einer anderen leichten Waffe ausgeführt werden, und du kannst dem Schaden des zusätzlichen Angriffs nicht deinen Attributsmodifikator hinzufügen, sofern dieser Modifikator nicht negativ ist. Beispiel: Du kannst mit einem Kurzschwert in der einen Hand und einem Dolch in der anderen angreifen, indem du die Angriffsaktion und eine Bonusaktion ausführst. Du fügst dem Schadenswurf der Bonusaktion jedoch nicht deinen Stärke- oder Geschicklichkeitsmodifikator hinzu, sofern dieser Modifikator nicht negativ ist.\n\n**Meisterschaft – Plagen:** Wenn du eine Kreatur mit dieser Waffe triffst und ihr Schaden zufügst, bist du beim nächsten Angriffswurf gegen diese Kreatur vor Ende deines nächsten Zugs im Vorteil."
  },
  {
    "id": "2024:lampe",
    "slug": "lampe",
    "source": "srd521",
    "edition": "2024",
    "name": "Lampe",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 5,
      "coin": "sp"
    },
    "weight": 0.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Eine Lampe brennt mit Öl und spendet in einem Radius von 4,5 Metern helles Licht und in einem Radius von weiteren neun Metern dämmriges Licht."
  },
  {
    "id": "2024:langbogen",
    "slug": "langbogen",
    "source": "srd521",
    "edition": "2024",
    "name": "Langbogen",
    "category": "weapon",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 50,
      "coin": "gp"
    },
    "weight": 1,
    "bundle": 1,
    "weapon": {
      "category": "martial",
      "kind": "ranged",
      "damage": {
        "dice": "1W8",
        "type": "piercing"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [
        "ammunition",
        "heavy",
        "twoHanded"
      ],
      "versatileDice": null,
      "range": {
        "normal": 45,
        "long": 180
      },
      "propertiesText": "Geschosse (Reichweite 45/180, Pfeil), Schwer, Zweihändig",
      "mastery": "Verlangsamen"
    },
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Geschosse:** Du kannst Waffen mit der Eigenschaft Geschosse nur für Fernkampfangriffe verwenden, wenn du über entsprechende Geschosse verfügst. Die Art der erforderlichen Geschosse ist jeweils bei der Reichweite der Waffe angegeben. Jeder Angriff verbraucht ein Geschoss. Es ist Teil des Angriffs, die Waffe mit Geschossen zu laden (bei Einhandwaffen muss dazu eine Hand frei sein). Nach einem Kampf kannst du eine Minute damit verbringen, die Hälfte der Geschosse (abgerundet) zu bergen, die du im Kampf verbraucht hast. Der Rest geht verloren.\n\n**i w**\n\n| mprovisierte | Affen |\n| --- | --- |\n\nWenn du einen Gegenstand – ein Tischbein, eine Bratpfanne, eine Flasche – als provisorische Waffe verwendest, lies den Abschnitt „Improvisierte Waffen“ unter „Regelglossar“. Sieh dir diese Regeln auch an, wenn du eine Waffe auf ungewöhnliche Art verwendest, beispielsweise einen Nahkampfangriff mit einer Fernkampfwaffe ausführst.\n\n**Waffen**\n\n| Name | Schaden | Eigenschaften | Beherrschung | Gewicht | Kosten |\n| --- | --- | --- | --- | --- | --- |\n| Einfache Nahkampfwaffen |  |  |  |  |  |\n| Beil | 1W6 Hieb | Leicht, Wurfwaffe (Reichweite 6/18) | Plagen | 1 kg | 5 GM |\n| Dolch | 1W4 Stich | Finesse, Leicht, Wurfwaffe (Reichweite 6/18) | Einkerben | 0,5 kg | 2 GM |\n| Kampfstab | 1W6 Wucht Vielseitig (1W8) |  | Umstoßen | 2 kg | 2 SM |\n| Knüppel | 1W4 Wucht | Leicht | Verlangsamen | 1 kg | 1 SM |\n| Leichter Hammer | 1W4 Wucht | Leicht, Wurfwaffe (Reichweite 6/18) | Einkerben | 1 kg | 2 GM |\n| Sichel | 1W4 Hieb | Leicht | Einkerben | 1 kg | 1 GM |\n| Speer | 1W6 Stich | Vielseitig (1W8), Wurfwaffe (Reichweite 6/18) | Auslaugen | 1,5 kg | 1 GM |\n| Streitkolben | 1W6 Wucht | − | Auslaugen | 2 kg | 5 GM |\n| Wurfspeer | 1W6 Stich | Wurfwaffe (Reichweite 9/36) | Verlangsamen | 1 kg | 5 SM |\n| Zweihandknüppel Einfache Fernkampfwaffen | 1W8 Wucht Zweihändig |  | Stoßen | 5 kg | 2 SM |\n| Kurzbogen | 1W6 Stich | Geschosse (Reichweite 24/96, Pfeil), Zweihändig | Plagen | 1 kg | 25 GM |\n| Leichte Armbrust | 1W8 Stich | Geschosse (Reichweite 24/96, Bolzen), Laden, Zweihändig | Verlangsamen | 2,5 kg | 25 GM |\n| Schleuder | 1W4 Wucht | Geschosse (Reichweite 9/36, Kugel) | Verlangsamen | − | 1 SM |\n| Wurfpfeil Nahkampf-Kriegswaffen | 1W4 Stich | Finesse, Wurfwaffe (Reichweite 6/18) | Plagen | 125 g | 5 KM |\n| Dreizack | 1W8 Stich | Vielseitig (1W10), Wurfwaffe (Reichweite 6/18) | Umstoßen | 2 kg | 5 GM |\n| Flegel | 1W8 Wucht | − | Auslaugen | 1 kg | 10 GM |\n| Glefe | 1W10 Hieb | Schwer, Weitreichend, Zweihändig | Streifen | 3 kg | 20 GM |\n| Hellebarde | 1W10 Hieb | Schwer, Weitreichend, Zweihändig | Spalten | 3 kg | 20 GM |\n| Kriegshammer | 1W8 Wucht Vielseitig (1W10) |  | Stoßen | 2,5 kg | 15 GM |\n| Kriegspicke | 1W8 Stich | Vielseitig (1W10) | Auslaugen | 1 kg | 5 GM |\n| Krummsäbel | 1W6 Hieb | Finesse, Leicht | Einkerben | 1,5 kg | 25 GM |\n| Kurzschwert | 1W6 Stich | Finesse, Leicht | Plagen | 1 kg | 10 GM |\n| Langschwert | 1W8 Hieb | Vielseitig (1W10) | Auslaugen | 1,5 kg | 15 GM |\n| Lanze | 1W10 Stich | Schwer, Weitreichend, Zweihändig (sofern nicht beritten) | Umstoßen | 3 kg | 10 GM |\n| Morgenstern | 1W8 Stich | − | Auslaugen | 2 kg | 15 GM |\n| Peitsche | 1W4 Hieb | Finesse, Weitreichend | Verlangsamen | 1,5 kg | 2 GM |\n| Pike | 1W10 Stich | Schwer, Weitreichend, Zweihändig | Stoßen | 9 kg | 5 GM |\n| Rapier | 1W8 Stich | Finesse | Plagen | 1 kg | 25 GM |\n| Streitaxt | 1W8 Hieb | Vielseitig (1W10) | Umstoßen | 2 kg | 10 GM |\n| Zweihandaxt | 1W12 Hieb | Schwer, Zweihändig | Spalten | 3,5 kg | 30 GM |\n| Zweihandhammer | 2W6 Wucht Schwer, Zweihändig |  | Umstoßen | 5 kg | 10 GM |\n| Zweihandschwert Fernkampf-Kriegswaffen | 2W6 Hieb | Schwer, Zweihändig | Streifen | 3 kg | 50 GM |\n| Blasrohr | 1 Stich | Geschosse (Reichweite 7,5/30, Blasrohrpfeil), Laden | Plagen | 0,5 kg | 10 GM |\n| Handarmbrust | 1W6 Stich | Geschosse (Reichweite 9/36, Bolzen), Leicht, Laden | Plagen | 1,5 kg | 75 GM |\n| Langbogen | 1W8 Stich | Geschosse (Reichweite 45/180, Pfeil), Schwer, Zweihändig | Verlangsamen | 1 kg | 50 GM |\n| Muskete | 1W12 Stich | Geschosse (Reichweite 12/36, Kugel), Laden, Zweihändig | Verlangsamen | 5 kg 500 GM |  |\n| Pistole | 1W10 Stich | Geschosse (Reichweite 9/27, Kugel), Laden | Plagen | 1,5 kg 250 GM |  |\n| Schwere Armbrust 1W10 Stich |  | Geschosse (Reichweite 30/120, Bolzen), Laden, Schwer, Zweihändig | Stoßen | 9 kg | 50 GM |\n\n**Schwer:** Du bist bei Angriffswürfen mit schweren Waffen im Nachteil, wenn du bei Nahkampfwaffen einen Stärkewert von weniger als 13 und bei Fernkampfwaffen einen Geschicklichkeitswert von weniger als 13 hast.\n\n**Zweihändig:** Waffen mit der Eigenschaft Zweihändig müssen mit zwei Händen geführt werden.\n\n**Meisterschaft – Verlangsamen:** Wenn du eine Kreatur mit dieser Waffe triffst und ihr Schaden zufügst, kannst du ihre Bewegungsrate bis zum Beginn deines nächsten Zugs um drei Meter verringern. Wird die Kreatur mehrfach von Waffen mit dieser Eigenschaft getroffen, so wird ihre Bewegungsrate dennoch nur um drei Meter verringert."
  },
  {
    "id": "2024:langschwert",
    "slug": "langschwert",
    "source": "srd521",
    "edition": "2024",
    "name": "Langschwert",
    "category": "weapon",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 15,
      "coin": "gp"
    },
    "weight": 1.5,
    "bundle": 1,
    "weapon": {
      "category": "martial",
      "kind": "melee",
      "damage": {
        "dice": "1W8",
        "type": "slashing"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [
        "versatile"
      ],
      "versatileDice": "1W10",
      "range": null,
      "propertiesText": "Vielseitig (1W10)",
      "mastery": "Auslaugen"
    },
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Vielseitig:** Waffen mit der Eigenschaft Vielseitig können mit einer Hand oder mit zwei Händen geführt werden. Mit der Eigenschaft wird ein Schadenswert in Klammern genannt. Diesen Schaden bewirkt die Waffe, wenn sie mit zwei Händen geführt wird, um einen Nahkampfangriff auszuführen.\n\n**Meisterschaft – Auslaugen:** Wenn du eine Kreatur mit dieser Waffe triffst, ist diese Kreatur bei ihrem nächsten Angriffswurf vor Beginn deines nächsten Zugs im Nachteil."
  },
  {
    "id": "2024:lanze",
    "slug": "lanze",
    "source": "srd521",
    "edition": "2024",
    "name": "Lanze",
    "category": "weapon",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 10,
      "coin": "gp"
    },
    "weight": 3,
    "bundle": 1,
    "weapon": {
      "category": "martial",
      "kind": "melee",
      "damage": {
        "dice": "1W10",
        "type": "piercing"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [
        "heavy",
        "reach",
        "twoHanded"
      ],
      "versatileDice": null,
      "range": null,
      "propertiesText": "Schwer, Weitreichend, Zweihändig (sofern nicht beritten)",
      "mastery": "Umstoßen"
    },
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Schwer:** Du bist bei Angriffswürfen mit schweren Waffen im Nachteil, wenn du bei Nahkampfwaffen einen Stärkewert von weniger als 13 und bei Fernkampfwaffen einen Geschicklichkeitswert von weniger als 13 hast.\n\n**Weitreichend:** Bei Waffen mit der Eigenschaft Weitreichend ist die normale Angriffsreichweite um 1,5 Meter erhöht. Dies gilt auch bei Gelegenheitsangriffen.\n\n**Zweihändig:** Waffen mit der Eigenschaft Zweihändig müssen mit zwei Händen geführt werden.\n\n**Meisterschaft – Umstoßen:** Wenn du eine Kreatur mit dieser Waffe triffst, kannst du sie zu einem Konstitutionsrettungswurf (SG 8 plus Attributsmodifikator für den Angriffswurf plus dein Übungsbonus) zwingen. Misslingt der Wurf, so wird die Kreatur umgestoßen und hat den Zustand Liegend."
  },
  {
    "id": "2024:laterne-der-enttarnung",
    "slug": "laterne-der-enttarnung",
    "source": "srd521",
    "edition": "2024",
    "name": "Laterne der Enttarnung",
    "category": "wondrous",
    "rarity": "uncommon",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn diese abdeckbare Laterne verwendet wird, brennt sie mit 0,5 Litern Öl sechs Stunden lang.\n\nSie spendet im Radius von neun Metern helles Licht und im Radius von weiteren neun Metern dämmriges Licht. Unsichtbare Kreaturen und Gegenstände sind sichtbar, solange sie sich im hellen Licht der Laterne befinden. Du kannst mit einer Verwenden-Aktion die Abdeckung senken und das Licht auf dämmriges Licht in einem Radius von 1,5 Metern verringern."
  },
  {
    "id": "2024:laterne-abdeckbar",
    "slug": "laterne-abdeckbar",
    "source": "srd521",
    "edition": "2024",
    "name": "Laterne, abdeckbar",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 5,
      "coin": "gp"
    },
    "weight": 1,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Eine abdeckbare Laterne spendet in einem Radius von neun Metern helles Licht und in einem Radius von weiteren neun Metern dämmriges Licht.\n\nAls Bonusaktion kannst du die Haube entweder absenken und so das Licht auf dämmriges Licht in einem Radius von 1,5 Metern verringern, oder du kannst die Haube wieder anheben."
  },
  {
    "id": "2024:laute",
    "slug": "laute",
    "source": "srd521",
    "edition": "2024",
    "name": "Laute",
    "category": "tool",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 35,
      "coin": "gp"
    },
    "weight": 1,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Attribut:** Charisma Gewicht: Variiert\n\n**Verwenden:** Eine bekannte Melodie spielen (SG 10) oder eine Melodie improvisieren (SG 15)\n\n**Varianten:** Dudelsack (30 GM, 3 kg),\n\nFlöte (2 GM, 0,5 kg), Gambe (30 GM, 0,5 kg), Hackbrett (25 GM, 5 kg), Horn (3 GM, 1 kg), Laute (35 GM, 1 kg), Leier (30 GM, 1 kg), Panflöte (12 GM, 1 kg), Schalmei (2 GM, 0,5 kg),\n\nTrommel (6 GM, 1,5 kg)"
  },
  {
    "id": "2024:ledererwerkzeug",
    "slug": "ledererwerkzeug",
    "source": "srd521",
    "edition": "2024",
    "name": "Ledererwerkzeug",
    "category": "tool",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 5,
      "coin": "gp"
    },
    "weight": 2.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Attribut:** Geschicklichkeit Gewicht: 2,5 kg\n\n**Verwenden:** Einem Ledergegenstand Verzierungen hinzufügen (SG 10)\n\n**Herstellen:** Peitsche, Schleuder, Fellrüstung, beschlagene\n\nLederrüstung, Lederrüstung, Armbrustbolzen-Beutel, Beutel, Karten- oder Schriftrollenbehälter, Köcher, Pergament, Rucksack, Trinkschlauch"
  },
  {
    "id": "2024:lederruestung",
    "slug": "lederruestung",
    "source": "srd521",
    "edition": "2024",
    "name": "Lederrüstung",
    "category": "armor",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 10,
      "coin": "gp"
    },
    "weight": 5,
    "bundle": 1,
    "weapon": null,
    "armor": {
      "type": "light",
      "armorClass": 11,
      "strength": null,
      "stealthDisadvantage": false
    },
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": ""
  },
  {
    "id": "2024:leichte-armbrust",
    "slug": "leichte-armbrust",
    "source": "srd521",
    "edition": "2024",
    "name": "Leichte Armbrust",
    "category": "weapon",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 25,
      "coin": "gp"
    },
    "weight": 2.5,
    "bundle": 1,
    "weapon": {
      "category": "simple",
      "kind": "ranged",
      "damage": {
        "dice": "1W8",
        "type": "piercing"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [
        "ammunition",
        "loading",
        "twoHanded"
      ],
      "versatileDice": null,
      "range": {
        "normal": 24,
        "long": 96
      },
      "propertiesText": "Geschosse (Reichweite 24/96, Bolzen), Laden, Zweihändig",
      "mastery": "Verlangsamen"
    },
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Geschosse:** Du kannst Waffen mit der Eigenschaft Geschosse nur für Fernkampfangriffe verwenden, wenn du über entsprechende Geschosse verfügst. Die Art der erforderlichen Geschosse ist jeweils bei der Reichweite der Waffe angegeben. Jeder Angriff verbraucht ein Geschoss. Es ist Teil des Angriffs, die Waffe mit Geschossen zu laden (bei Einhandwaffen muss dazu eine Hand frei sein). Nach einem Kampf kannst du eine Minute damit verbringen, die Hälfte der Geschosse (abgerundet) zu bergen, die du im Kampf verbraucht hast. Der Rest geht verloren.\n\n**i w**\n\n| mprovisierte | Affen |\n| --- | --- |\n\nWenn du einen Gegenstand – ein Tischbein, eine Bratpfanne, eine Flasche – als provisorische Waffe verwendest, lies den Abschnitt „Improvisierte Waffen“ unter „Regelglossar“. Sieh dir diese Regeln auch an, wenn du eine Waffe auf ungewöhnliche Art verwendest, beispielsweise einen Nahkampfangriff mit einer Fernkampfwaffe ausführst.\n\n**Waffen**\n\n| Name | Schaden | Eigenschaften | Beherrschung | Gewicht | Kosten |\n| --- | --- | --- | --- | --- | --- |\n| Einfache Nahkampfwaffen |  |  |  |  |  |\n| Beil | 1W6 Hieb | Leicht, Wurfwaffe (Reichweite 6/18) | Plagen | 1 kg | 5 GM |\n| Dolch | 1W4 Stich | Finesse, Leicht, Wurfwaffe (Reichweite 6/18) | Einkerben | 0,5 kg | 2 GM |\n| Kampfstab | 1W6 Wucht Vielseitig (1W8) |  | Umstoßen | 2 kg | 2 SM |\n| Knüppel | 1W4 Wucht | Leicht | Verlangsamen | 1 kg | 1 SM |\n| Leichter Hammer | 1W4 Wucht | Leicht, Wurfwaffe (Reichweite 6/18) | Einkerben | 1 kg | 2 GM |\n| Sichel | 1W4 Hieb | Leicht | Einkerben | 1 kg | 1 GM |\n| Speer | 1W6 Stich | Vielseitig (1W8), Wurfwaffe (Reichweite 6/18) | Auslaugen | 1,5 kg | 1 GM |\n| Streitkolben | 1W6 Wucht | − | Auslaugen | 2 kg | 5 GM |\n| Wurfspeer | 1W6 Stich | Wurfwaffe (Reichweite 9/36) | Verlangsamen | 1 kg | 5 SM |\n| Zweihandknüppel Einfache Fernkampfwaffen | 1W8 Wucht Zweihändig |  | Stoßen | 5 kg | 2 SM |\n| Kurzbogen | 1W6 Stich | Geschosse (Reichweite 24/96, Pfeil), Zweihändig | Plagen | 1 kg | 25 GM |\n| Leichte Armbrust | 1W8 Stich | Geschosse (Reichweite 24/96, Bolzen), Laden, Zweihändig | Verlangsamen | 2,5 kg | 25 GM |\n| Schleuder | 1W4 Wucht | Geschosse (Reichweite 9/36, Kugel) | Verlangsamen | − | 1 SM |\n| Wurfpfeil Nahkampf-Kriegswaffen | 1W4 Stich | Finesse, Wurfwaffe (Reichweite 6/18) | Plagen | 125 g | 5 KM |\n| Dreizack | 1W8 Stich | Vielseitig (1W10), Wurfwaffe (Reichweite 6/18) | Umstoßen | 2 kg | 5 GM |\n| Flegel | 1W8 Wucht | − | Auslaugen | 1 kg | 10 GM |\n| Glefe | 1W10 Hieb | Schwer, Weitreichend, Zweihändig | Streifen | 3 kg | 20 GM |\n| Hellebarde | 1W10 Hieb | Schwer, Weitreichend, Zweihändig | Spalten | 3 kg | 20 GM |\n| Kriegshammer | 1W8 Wucht Vielseitig (1W10) |  | Stoßen | 2,5 kg | 15 GM |\n| Kriegspicke | 1W8 Stich | Vielseitig (1W10) | Auslaugen | 1 kg | 5 GM |\n| Krummsäbel | 1W6 Hieb | Finesse, Leicht | Einkerben | 1,5 kg | 25 GM |\n| Kurzschwert | 1W6 Stich | Finesse, Leicht | Plagen | 1 kg | 10 GM |\n| Langschwert | 1W8 Hieb | Vielseitig (1W10) | Auslaugen | 1,5 kg | 15 GM |\n| Lanze | 1W10 Stich | Schwer, Weitreichend, Zweihändig (sofern nicht beritten) | Umstoßen | 3 kg | 10 GM |\n| Morgenstern | 1W8 Stich | − | Auslaugen | 2 kg | 15 GM |\n| Peitsche | 1W4 Hieb | Finesse, Weitreichend | Verlangsamen | 1,5 kg | 2 GM |\n| Pike | 1W10 Stich | Schwer, Weitreichend, Zweihändig | Stoßen | 9 kg | 5 GM |\n| Rapier | 1W8 Stich | Finesse | Plagen | 1 kg | 25 GM |\n| Streitaxt | 1W8 Hieb | Vielseitig (1W10) | Umstoßen | 2 kg | 10 GM |\n| Zweihandaxt | 1W12 Hieb | Schwer, Zweihändig | Spalten | 3,5 kg | 30 GM |\n| Zweihandhammer | 2W6 Wucht Schwer, Zweihändig |  | Umstoßen | 5 kg | 10 GM |\n| Zweihandschwert Fernkampf-Kriegswaffen | 2W6 Hieb | Schwer, Zweihändig | Streifen | 3 kg | 50 GM |\n| Blasrohr | 1 Stich | Geschosse (Reichweite 7,5/30, Blasrohrpfeil), Laden | Plagen | 0,5 kg | 10 GM |\n| Handarmbrust | 1W6 Stich | Geschosse (Reichweite 9/36, Bolzen), Leicht, Laden | Plagen | 1,5 kg | 75 GM |\n| Langbogen | 1W8 Stich | Geschosse (Reichweite 45/180, Pfeil), Schwer, Zweihändig | Verlangsamen | 1 kg | 50 GM |\n| Muskete | 1W12 Stich | Geschosse (Reichweite 12/36, Kugel), Laden, Zweihändig | Verlangsamen | 5 kg 500 GM |  |\n| Pistole | 1W10 Stich | Geschosse (Reichweite 9/27, Kugel), Laden | Plagen | 1,5 kg 250 GM |  |\n| Schwere Armbrust 1W10 Stich |  | Geschosse (Reichweite 30/120, Bolzen), Laden, Schwer, Zweihändig | Stoßen | 9 kg | 50 GM |\n\n**Laden:** Du kannst mit einer Aktion, Bonusaktion oder Reaktion immer nur ein Geschoss aus einer Waffe mit der Eigenschaft Laden abfeuern, egal, wie viele Angriffe dir zur Verfügung stehen.\n\n**Zweihändig:** Waffen mit der Eigenschaft Zweihändig müssen mit zwei Händen geführt werden.\n\n**Meisterschaft – Verlangsamen:** Wenn du eine Kreatur mit dieser Waffe triffst und ihr Schaden zufügst, kannst du ihre Bewegungsrate bis zum Beginn deines nächsten Zugs um drei Meter verringern. Wird die Kreatur mehrfach von Waffen mit dieser Eigenschaft getroffen, so wird ihre Bewegungsrate dennoch nur um drei Meter verringert."
  },
  {
    "id": "2024:leichter-hammer",
    "slug": "leichter-hammer",
    "source": "srd521",
    "edition": "2024",
    "name": "Leichter Hammer",
    "category": "weapon",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 2,
      "coin": "gp"
    },
    "weight": 1,
    "bundle": 1,
    "weapon": {
      "category": "simple",
      "kind": "melee",
      "damage": {
        "dice": "1W4",
        "type": "bludgeoning"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [
        "light",
        "thrown"
      ],
      "versatileDice": null,
      "range": {
        "normal": 6,
        "long": 18
      },
      "propertiesText": "Leicht, Wurfwaffe (Reichweite 6/18)",
      "mastery": "Einkerben"
    },
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Leicht:** Wenn du in deinem Zug die Angriffsaktion ausführst und mit einer leichten Waffe angreifst, kannst du später im selben Zug als Bonusaktion einen zusätzlichen Angriff ausführen. Dieser zusätzliche Angriff muss mit einer anderen leichten Waffe ausgeführt werden, und du kannst dem Schaden des zusätzlichen Angriffs nicht deinen Attributsmodifikator hinzufügen, sofern dieser Modifikator nicht negativ ist. Beispiel: Du kannst mit einem Kurzschwert in der einen Hand und einem Dolch in der anderen angreifen, indem du die Angriffsaktion und eine Bonusaktion ausführst. Du fügst dem Schadenswurf der Bonusaktion jedoch nicht deinen Stärke- oder Geschicklichkeitsmodifikator hinzu, sofern dieser Modifikator nicht negativ ist.\n\n**Wurfwaffe:** Waffen mit der Eigenschaft Wurfwaffe können geworfen werden, um Fernkampfangriffe auszuführen, und sie können als Teil des Angriffs gezogen werden. Wenn es sich um eine Nahkampfwaffe handelt, die du wirfst, verwendest du bei Angriffs- und Schadenswürfen den gleichen Attributsmodifikator wie bei Nahkampfangriffen mit der Waffe.\n\n**Meisterschaft – Einkerben:** Wenn du den zusätzlichen Angriff der Eigenschaft Leicht ausführst, kannst du dies als Teil der Angriffsaktion statt als Bonusaktion tun. Du kannst diesen zusätzlichen Angriff nur einmal pro Zug ausführen."
  },
  {
    "id": "2024:leier",
    "slug": "leier",
    "source": "srd521",
    "edition": "2024",
    "name": "Leier",
    "category": "tool",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 30,
      "coin": "gp"
    },
    "weight": 1,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Attribut:** Charisma Gewicht: Variiert\n\n**Verwenden:** Eine bekannte Melodie spielen (SG 10) oder eine Melodie improvisieren (SG 15)\n\n**Varianten:** Dudelsack (30 GM, 3 kg),\n\nFlöte (2 GM, 0,5 kg), Gambe (30 GM, 0,5 kg), Hackbrett (25 GM, 5 kg), Horn (3 GM, 1 kg), Laute (35 GM, 1 kg), Leier (30 GM, 1 kg), Panflöte (12 GM, 1 kg), Schalmei (2 GM, 0,5 kg),\n\nTrommel (6 GM, 1,5 kg)"
  },
  {
    "id": "2024:leiter",
    "slug": "leiter",
    "source": "srd521",
    "edition": "2024",
    "name": "Leiter",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 1,
      "coin": "sp"
    },
    "weight": 12.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Eine Leiter ist drei Meter lang. Du musst klettern, um dich an ihr hinauf- oder hinabzubewegen."
  },
  {
    "id": "2024:leitfaden-der-fuehrungskraft-und-der-einflussnahme",
    "slug": "leitfaden-der-fuehrungskraft-und-der-einflussnahme",
    "source": "srd521",
    "edition": "2024",
    "name": "Leitfaden der Führungskraft und der Einflussnahme",
    "category": "wondrous",
    "rarity": "veryRare",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Studieren",
          "effect": {
            "kind": "adjustment",
            "change": {
              "kind": "stat",
              "stat": "charisma",
              "operation": "add",
              "value": 2,
              "maximum": 30
            }
          },
          "cost": {
            "kind": "consume"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieses magisch aufgeladene Buch enthält Anleitungen zum Beeinflussen und Bezaubern anderer. Wenn du innerhalb von maximal sechs Tagen 48 Stunden damit verbringst, den Inhalt des Buchs zu studieren und seine Anleitungen zu befolgen, wird dein Charismawert um 2 erhöht (auf höchstens 30).\n\nDanach verliert das Handbuch seine Magie. Es erhält sie jedoch nach einem Jahrhundert zurück."
  },
  {
    "id": "2024:leitfaden-des-klaren-denkens",
    "slug": "leitfaden-des-klaren-denkens",
    "source": "srd521",
    "edition": "2024",
    "name": "Leitfaden des Klaren Denkens",
    "category": "wondrous",
    "rarity": "veryRare",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Studieren",
          "effect": {
            "kind": "adjustment",
            "change": {
              "kind": "stat",
              "stat": "intelligence",
              "operation": "add",
              "value": 2,
              "maximum": 30
            }
          },
          "cost": {
            "kind": "consume"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieses magisch aufgeladene Buch enthält Gedächtnis- und Logikübungen. Wenn du innerhalb von maximal sechs Tagen 48 Stunden damit verbringst, den Inhalt des Buchs zu studieren und seine Anleitungen zu befolgen, wird dein Intelligenzwert um 2 erhöht (auf höchstens 30). Danach verliert das Handbuch seine Magie. Es erhält sie jedoch nach einem Jahrhundert zurück."
  },
  {
    "id": "2024:leitfaden-des-verstaendnisses",
    "slug": "leitfaden-des-verstaendnisses",
    "source": "srd521",
    "edition": "2024",
    "name": "Leitfaden des Verständnisses",
    "category": "wondrous",
    "rarity": "veryRare",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Studieren",
          "effect": {
            "kind": "adjustment",
            "change": {
              "kind": "stat",
              "stat": "wisdom",
              "operation": "add",
              "value": 2,
              "maximum": 30
            }
          },
          "cost": {
            "kind": "consume"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieses magisch aufgeladene Buch enthält Intuitions- und Verständnisübungen. Wenn du innerhalb von maximal sechs Tagen 48 Stunden damit verbringst, den Inhalt des Buchs zu studieren und seine Anleitungen zu befolgen, wird dein Weisheitswert um 2 erhöht (auf höchstens 30). Das Handbuch verliert dann seine Magie, erhält sie jedoch nach einem Jahrhundert zurück."
  },
  {
    "id": "2024:liebestrank",
    "slug": "liebestrank",
    "source": "srd521",
    "edition": "2024",
    "name": "Liebestrank",
    "category": "potion",
    "rarity": "uncommon",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Trinken",
          "effect": {
            "kind": "actions",
            "actions": [
              {
                "kind": "effect",
                "targets": {
                  "allies": 1,
                  "perSlotAbove": 0
                },
                "duration": {
                  "concentration": false,
                  "rounds": null
                },
                "changes": [],
                "condition": "charmed"
              }
            ]
          },
          "cost": {
            "kind": "consume"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Trank zu dir nimmst, bist du von der nächsten Kreatur, die du innerhalb von zehn Minuten nach dem Trinken siehst, eine Stunde lang bezaubert.\n\nDie rosafarbene sprudelnde Flüssigkeit enthält eine Blase in Herzform, die leicht übersehen wird."
  },
  {
    "id": "2024:lupe",
    "slug": "lupe",
    "source": "srd521",
    "edition": "2024",
    "name": "Lupe",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 100,
      "coin": "gp"
    },
    "weight": null,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "rollMode",
            "scope": {
              "test": "abilityCheck",
              "against": "examining"
            },
            "mode": "advantage"
          }
        }
      ],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Mit einer Lupe bist du bei allen Attributswürfen zum Einschätzen oder Untersuchen kleiner oder detailreicher Gegenstände im Vorteil. Wenn du mit einer Lupe ein Feuer entfachen willst, benötigst du Sonnenlicht oder vergleichbar helles Licht zum Bündeln, Zunder zum Anzünden und etwa fünf Minuten Zeit."
  },
  {
    "id": "2024:malutensilien",
    "slug": "malutensilien",
    "source": "srd521",
    "edition": "2024",
    "name": "Malutensilien",
    "category": "tool",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 10,
      "coin": "gp"
    },
    "weight": 2.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Attribut:** Weisheit Gewicht: 2,5 kg\n\n**Verwenden:** Ein erkennbares Bild von etwas anfertigen, was du gesehen hast (SG 10)\n\n**Herstellen:** Druidischer Fokus, Heiliges Symbol"
  },
  {
    "id": "2024:mantel-der-zauberresistenz",
    "slug": "mantel-der-zauberresistenz",
    "source": "srd521",
    "edition": "2024",
    "name": "Mantel der Zauberresistenz",
    "category": "wondrous",
    "rarity": "rare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "rollMode",
            "scope": {
              "test": "savingThrow",
              "against": "spells"
            },
            "mode": "advantage"
          }
        }
      ],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Mantel trägst, bist du bei Rettungswürfen gegen Zauber im Vorteil."
  },
  {
    "id": "2024:materialkomponentenbeutel",
    "slug": "materialkomponentenbeutel",
    "source": "srd521",
    "edition": "2024",
    "name": "Materialkomponentenbeutel",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 25,
      "coin": "gp"
    },
    "weight": 1,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Ein Materialkomponentenbeutel ist wasserdicht und so unterteilt, dass er alle kostenlosen Materialkomponenten deiner Zauber aufnehmen kann."
  },
  {
    "id": "2024:maurerwerkzeug",
    "slug": "maurerwerkzeug",
    "source": "srd521",
    "edition": "2024",
    "name": "Maurerwerkzeug",
    "category": "tool",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 10,
      "coin": "gp"
    },
    "weight": 4,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Attribut:** Stärke Gewicht: 4 kg\n\n**Verwenden:** Einen Stein mit einem Symbol oder einem\n\nLoch versehen (SG 10)\n\n**Herstellen:** Flaschenzug"
  },
  {
    "id": "2024:medaillon-der-gedanken",
    "slug": "medaillon-der-gedanken",
    "source": "srd521",
    "edition": "2024",
    "name": "Medaillon der Gedanken",
    "category": "wondrous",
    "rarity": "uncommon",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 5,
      "recharge": {
        "on": "dawn",
        "amount": {
          "dice": "1W4"
        }
      },
      "start": "full"
    },
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Gedanken wahrnehmen",
          "effect": {
            "kind": "spell",
            "spell": "Gedanken wahrnehmen",
            "saveDc": 13
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Das Medaillon hat fünf Ladungen. Wenn du es trägst, kannst du eine Ladung verbrauchen, um den Zauber Gedanken wahrnehmen (Rettungswurf-SG 13) damit zu wirken. Das Medaillon erhält täglich im Morgengrauen 1W4 verbrauchte Ladungen zurück."
  },
  {
    "id": "2024:metallkuegelchen",
    "slug": "metallkuegelchen",
    "source": "srd521",
    "edition": "2024",
    "name": "Metallkügelchen",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 1,
      "coin": "gp"
    },
    "weight": 1,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Als Verwenden-Aktion kannst du Metallkügelchen aus ihrem Beutel schütten. Sie verteilen sich und bedecken einen 1 Quadratmeter großen ebenen Bereich im Abstand von bis zu drei Metern von dir. Eine Kreatur, die diesen Bereich erstmals in einem Zug betritt, muss einen SG-10-Geschicklichkeitsrettungswurf bestehen, oder sie stürzt und hat den Zustand Liegend. Es dauert zehn Minuten, die Metallkügelchen wieder einzusammeln."
  },
  {
    "id": "2024:mithralruestung",
    "slug": "mithralruestung",
    "source": "srd521",
    "edition": "2024",
    "name": "Mithralrüstung",
    "category": "armor",
    "rarity": "uncommon",
    "variant": "beliebige mittelschwere oder schwere Rüstung außer Fellrüstung",
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": [],
      "unhinderedArmor": true
    },
    "description": "Mithral ist ein leichtes, flexibles Metall. Rüstungen aus diesem Material können unter normaler Kleidung getragen werden. Wenn die Rüstung normalerweise einen Nachteil bei Geschicklichkeitswürfen (Heimlichkeit) bedeutet oder eine Stärkevoraussetzung hat, gilt bei ihrer Version aus Mithral keines von beidem."
  },
  {
    "id": "2024:morgenstern",
    "slug": "morgenstern",
    "source": "srd521",
    "edition": "2024",
    "name": "Morgenstern",
    "category": "weapon",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 15,
      "coin": "gp"
    },
    "weight": 2,
    "bundle": 1,
    "weapon": {
      "category": "martial",
      "kind": "melee",
      "damage": {
        "dice": "1W8",
        "type": "piercing"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [],
      "versatileDice": null,
      "range": null,
      "propertiesText": "−",
      "mastery": "Auslaugen"
    },
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Meisterschaft – Auslaugen:** Wenn du eine Kreatur mit dieser Waffe triffst, ist diese Kreatur bei ihrem nächsten Angriffswurf vor Beginn deines nächsten Zugs im Nachteil."
  },
  {
    "id": "2024:munition-feuerwaffe",
    "slug": "munition-feuerwaffe",
    "source": "srd521",
    "edition": "2024",
    "name": "Munition (Feuerwaffe)",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 3,
      "coin": "gp"
    },
    "weight": 0.1,
    "bundle": 10,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Geschosse werden für Waffen mit der Eigenschaft Geschosse benötigt. Die jeweils erforderliche Art der Geschosse ist in der Waffenbeschreibung angegeben. In der Tabelle „Geschosse“ sind die verschiedenen Arten sowie die Mengen aufgeführt, die du beim Kauf erhältst. Außerdem ist der Gegenstand genannt, der üblicherweise zur Aufbewahrung der Geschosse verwendet wird (er muss separat erworben werden).\n\n**Geschosse**\n\n| Typ | Anzahl | Aufbewahrung | Gewicht | Kosten |\n| --- | --- | --- | --- | --- |\n| Bolzen | 20 | Behälter | 0,75 kg | 1 GM |\n| Munition (Feuerwaffe) | 10 | Beutel | 1 kg | 3 GM |\n| Munition (Schleuder) | 20 | Beutel | 0,75 kg | 4 KM |\n| Pfeile (Blasrohr) | 50 | Beutel | 0,5 kg | 1 GM |\n| Pfeile | 20 | Köcher | 0,5 kg | 1 GM |"
  },
  {
    "id": "2024:munition-schleuder",
    "slug": "munition-schleuder",
    "source": "srd521",
    "edition": "2024",
    "name": "Munition (Schleuder)",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 4,
      "coin": "cp"
    },
    "weight": 0.0375,
    "bundle": 20,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Geschosse werden für Waffen mit der Eigenschaft Geschosse benötigt. Die jeweils erforderliche Art der Geschosse ist in der Waffenbeschreibung angegeben. In der Tabelle „Geschosse“ sind die verschiedenen Arten sowie die Mengen aufgeführt, die du beim Kauf erhältst. Außerdem ist der Gegenstand genannt, der üblicherweise zur Aufbewahrung der Geschosse verwendet wird (er muss separat erworben werden).\n\n**Geschosse**\n\n| Typ | Anzahl | Aufbewahrung | Gewicht | Kosten |\n| --- | --- | --- | --- | --- |\n| Bolzen | 20 | Behälter | 0,75 kg | 1 GM |\n| Munition (Feuerwaffe) | 10 | Beutel | 1 kg | 3 GM |\n| Munition (Schleuder) | 20 | Beutel | 0,75 kg | 4 KM |\n| Pfeile (Blasrohr) | 50 | Beutel | 0,5 kg | 1 GM |\n| Pfeile | 20 | Köcher | 0,5 kg | 1 GM |"
  },
  {
    "id": "2024:muskete",
    "slug": "muskete",
    "source": "srd521",
    "edition": "2024",
    "name": "Muskete",
    "category": "weapon",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 500,
      "coin": "gp"
    },
    "weight": 5,
    "bundle": 1,
    "weapon": {
      "category": "martial",
      "kind": "ranged",
      "damage": {
        "dice": "1W12",
        "type": "piercing"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [
        "ammunition",
        "loading",
        "twoHanded"
      ],
      "versatileDice": null,
      "range": {
        "normal": 12,
        "long": 36
      },
      "propertiesText": "Geschosse (Reichweite 12/36, Kugel), Laden, Zweihändig",
      "mastery": "Verlangsamen"
    },
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Geschosse:** Du kannst Waffen mit der Eigenschaft Geschosse nur für Fernkampfangriffe verwenden, wenn du über entsprechende Geschosse verfügst. Die Art der erforderlichen Geschosse ist jeweils bei der Reichweite der Waffe angegeben. Jeder Angriff verbraucht ein Geschoss. Es ist Teil des Angriffs, die Waffe mit Geschossen zu laden (bei Einhandwaffen muss dazu eine Hand frei sein). Nach einem Kampf kannst du eine Minute damit verbringen, die Hälfte der Geschosse (abgerundet) zu bergen, die du im Kampf verbraucht hast. Der Rest geht verloren.\n\n**i w**\n\n| mprovisierte | Affen |\n| --- | --- |\n\nWenn du einen Gegenstand – ein Tischbein, eine Bratpfanne, eine Flasche – als provisorische Waffe verwendest, lies den Abschnitt „Improvisierte Waffen“ unter „Regelglossar“. Sieh dir diese Regeln auch an, wenn du eine Waffe auf ungewöhnliche Art verwendest, beispielsweise einen Nahkampfangriff mit einer Fernkampfwaffe ausführst.\n\n**Waffen**\n\n| Name | Schaden | Eigenschaften | Beherrschung | Gewicht | Kosten |\n| --- | --- | --- | --- | --- | --- |\n| Einfache Nahkampfwaffen |  |  |  |  |  |\n| Beil | 1W6 Hieb | Leicht, Wurfwaffe (Reichweite 6/18) | Plagen | 1 kg | 5 GM |\n| Dolch | 1W4 Stich | Finesse, Leicht, Wurfwaffe (Reichweite 6/18) | Einkerben | 0,5 kg | 2 GM |\n| Kampfstab | 1W6 Wucht Vielseitig (1W8) |  | Umstoßen | 2 kg | 2 SM |\n| Knüppel | 1W4 Wucht | Leicht | Verlangsamen | 1 kg | 1 SM |\n| Leichter Hammer | 1W4 Wucht | Leicht, Wurfwaffe (Reichweite 6/18) | Einkerben | 1 kg | 2 GM |\n| Sichel | 1W4 Hieb | Leicht | Einkerben | 1 kg | 1 GM |\n| Speer | 1W6 Stich | Vielseitig (1W8), Wurfwaffe (Reichweite 6/18) | Auslaugen | 1,5 kg | 1 GM |\n| Streitkolben | 1W6 Wucht | − | Auslaugen | 2 kg | 5 GM |\n| Wurfspeer | 1W6 Stich | Wurfwaffe (Reichweite 9/36) | Verlangsamen | 1 kg | 5 SM |\n| Zweihandknüppel Einfache Fernkampfwaffen | 1W8 Wucht Zweihändig |  | Stoßen | 5 kg | 2 SM |\n| Kurzbogen | 1W6 Stich | Geschosse (Reichweite 24/96, Pfeil), Zweihändig | Plagen | 1 kg | 25 GM |\n| Leichte Armbrust | 1W8 Stich | Geschosse (Reichweite 24/96, Bolzen), Laden, Zweihändig | Verlangsamen | 2,5 kg | 25 GM |\n| Schleuder | 1W4 Wucht | Geschosse (Reichweite 9/36, Kugel) | Verlangsamen | − | 1 SM |\n| Wurfpfeil Nahkampf-Kriegswaffen | 1W4 Stich | Finesse, Wurfwaffe (Reichweite 6/18) | Plagen | 125 g | 5 KM |\n| Dreizack | 1W8 Stich | Vielseitig (1W10), Wurfwaffe (Reichweite 6/18) | Umstoßen | 2 kg | 5 GM |\n| Flegel | 1W8 Wucht | − | Auslaugen | 1 kg | 10 GM |\n| Glefe | 1W10 Hieb | Schwer, Weitreichend, Zweihändig | Streifen | 3 kg | 20 GM |\n| Hellebarde | 1W10 Hieb | Schwer, Weitreichend, Zweihändig | Spalten | 3 kg | 20 GM |\n| Kriegshammer | 1W8 Wucht Vielseitig (1W10) |  | Stoßen | 2,5 kg | 15 GM |\n| Kriegspicke | 1W8 Stich | Vielseitig (1W10) | Auslaugen | 1 kg | 5 GM |\n| Krummsäbel | 1W6 Hieb | Finesse, Leicht | Einkerben | 1,5 kg | 25 GM |\n| Kurzschwert | 1W6 Stich | Finesse, Leicht | Plagen | 1 kg | 10 GM |\n| Langschwert | 1W8 Hieb | Vielseitig (1W10) | Auslaugen | 1,5 kg | 15 GM |\n| Lanze | 1W10 Stich | Schwer, Weitreichend, Zweihändig (sofern nicht beritten) | Umstoßen | 3 kg | 10 GM |\n| Morgenstern | 1W8 Stich | − | Auslaugen | 2 kg | 15 GM |\n| Peitsche | 1W4 Hieb | Finesse, Weitreichend | Verlangsamen | 1,5 kg | 2 GM |\n| Pike | 1W10 Stich | Schwer, Weitreichend, Zweihändig | Stoßen | 9 kg | 5 GM |\n| Rapier | 1W8 Stich | Finesse | Plagen | 1 kg | 25 GM |\n| Streitaxt | 1W8 Hieb | Vielseitig (1W10) | Umstoßen | 2 kg | 10 GM |\n| Zweihandaxt | 1W12 Hieb | Schwer, Zweihändig | Spalten | 3,5 kg | 30 GM |\n| Zweihandhammer | 2W6 Wucht Schwer, Zweihändig |  | Umstoßen | 5 kg | 10 GM |\n| Zweihandschwert Fernkampf-Kriegswaffen | 2W6 Hieb | Schwer, Zweihändig | Streifen | 3 kg | 50 GM |\n| Blasrohr | 1 Stich | Geschosse (Reichweite 7,5/30, Blasrohrpfeil), Laden | Plagen | 0,5 kg | 10 GM |\n| Handarmbrust | 1W6 Stich | Geschosse (Reichweite 9/36, Bolzen), Leicht, Laden | Plagen | 1,5 kg | 75 GM |\n| Langbogen | 1W8 Stich | Geschosse (Reichweite 45/180, Pfeil), Schwer, Zweihändig | Verlangsamen | 1 kg | 50 GM |\n| Muskete | 1W12 Stich | Geschosse (Reichweite 12/36, Kugel), Laden, Zweihändig | Verlangsamen | 5 kg 500 GM |  |\n| Pistole | 1W10 Stich | Geschosse (Reichweite 9/27, Kugel), Laden | Plagen | 1,5 kg 250 GM |  |\n| Schwere Armbrust 1W10 Stich |  | Geschosse (Reichweite 30/120, Bolzen), Laden, Schwer, Zweihändig | Stoßen | 9 kg | 50 GM |\n\n**Laden:** Du kannst mit einer Aktion, Bonusaktion oder Reaktion immer nur ein Geschoss aus einer Waffe mit der Eigenschaft Laden abfeuern, egal, wie viele Angriffe dir zur Verfügung stehen.\n\n**Zweihändig:** Waffen mit der Eigenschaft Zweihändig müssen mit zwei Händen geführt werden.\n\n**Meisterschaft – Verlangsamen:** Wenn du eine Kreatur mit dieser Waffe triffst und ihr Schaden zufügst, kannst du ihre Bewegungsrate bis zum Beginn deines nächsten Zugs um drei Meter verringern. Wird die Kreatur mehrfach von Waffen mit dieser Eigenschaft getroffen, so wird ihre Bewegungsrate dennoch nur um drei Meter verringert."
  },
  {
    "id": "2024:mysterioese-karten",
    "slug": "mysterioese-karten",
    "source": "srd521",
    "edition": "2024",
    "name": "Mysteriöse Karten",
    "category": "wondrous",
    "rarity": "legendary",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieser Satz Karten ist meist in einer Schatulle oder einem Beutel zu finden. Die Karten sind aus Elfenbein oder Pergament gefertigt. Die meisten (75 Prozent) dieser Kartensätze haben 13 Karten, und einige haben 22. Verwende die entsprechende Spalte der Tabelle „Mysteriöse Karten“, wenn du die gezogenen Karten zufällig bestimmst.\n\nZunächst musst du ansagen, wie viele Karten du ziehen möchtest. Dann ziehst du diese Anzahl zufällig. Karten, die über die angesagte Anzahl hinaus gezogen werden, haben keinen Effekt. Anderenfalls wirkt die Magie einer Karte, sobald diese gezogen wurde. Zwischen dem Ziehen jeder Karte darf nicht mehr als eine Stunde vergehen. Wenn du weniger als die angesagte Anzahl von Karten ziehst, fliegen die übrigen Karten von selbst aus dem Stapel und entfalten ihre Effekte gleichzeitig.\n\nSobald eine Karte gezogen wurde, verschwindet sie. Sofern es sich nicht um den Narren oder den Hofnarren handelt, erscheint die Karte wieder im Ziehstapel, sodass dieselbe Karte zweimal gezogen werden kann. (Wenn sich der Narr oder der Hofnarr nicht mehr im Stapel befinden, jedoch als Würfelergebnis auftauchen, würfle erneut anhand der Tabelle.)\n\n**Mysteriöse Karten**\n\n| 1W100 (Stapel mit 13 Karten) | 1W100 (Stapel mit 22 Karten) | Karte |\n| --- | --- | --- |\n| − | 1–5 | Balance |\n| − | 6–10 | Edelstein |\n| 1–8 | 11–14 | Euryale |\n| 9–16 | 15–18 | Flammen |\n| 17–24 | 19–23 | Hofnarr |\n| − | 24–28 | Komet |\n| − | 29–32 | Krallen |\n| 25–28 | 33–36 | Leere |\n| 29–36 | 37–41 | Mond |\n| − | 42–45 | Narr |\n| − | 46–49 | Rätsel |\n| 37–44 | 50–54 | Ritter |\n| 45–52 | 55–58 | Ruin |\n| − | 59–63 | Schicksale |\n| 53–60 | 64–68 | Schlüssel |\n| 61–68 | 69–72 | Schurke |\n| 69–76 | 73–77 | Sonne |\n| 77–84 | 78–82 | Stern |\n| 85–92 | 83–87 | Thron |\n| 93–100 | 88–91 | Totenschädel |\n| − | 92–95 | Turm |\n| − | 96–100 | Weiser |\n\nDie Effekte der Karten sind nachfolgend beschrieben.\n\n**Balance:** Du kannst einen deiner Attributswerte um 2 erhöhen (auf höchstens 22), sofern du einen anderen Attributswert um 2 verringerst. Du kannst keinen Attributswert verringern, der höchstens 5 beträgt. Alternativ kannst du beschließen, deine Attributswerte nicht zu verändern. In diesem Fall hat die Karte keinen Effekt.\n\n**Edelstein:** Zu deinen Füßen erscheinen 25 Schmuckstücke im Wert von jeweils 2.000 GM oder 50 Edelsteine im Wert von jeweils 1.000 GM.\n\n**Euryale:** Das medusenähnliche Antlitz auf dieser Karte verflucht dich. Du erhältst einen Malus von −2 auf Rettungswürfe, solange du auf diese Weise verflucht bist. Nur ein Gott oder die Magie der Karte „Schicksale“ kann diesen Fluch aufheben.\n\n**Flammen:** Ein mächtiger Teufel wird dein Feind. Der Teufel trachtet nach deinem Untergang und martert dich. Er genießt dein Leiden, bevor er schließlich versucht, dich zu töten. Diese Feindschaft dauert an, bis du stirbst oder der Teufel tot ist.\n\n**Hofnarr:** Du bist in den nächsten 72 Stunden bei W20-Prüfungen im Vorteil, oder du kannst zwei Karten mehr als die von dir angesagte Anzahl ziehen.\n\n**Komet:** Wenn du das nächste Mal gegen mindestens eine feindlich gesinnte Kreatur kämpfst, kannst du eine davon als deinen Feind auswählen, wenn du die Initiative auswürfelst. Verringerst du in diesem Kampf die Trefferpunkte deines Feindes auf 0, so bist du ein Jahr lang bei Todesrettungswürfen im Vorteil. Wenn jemand anders die Trefferpunkte deines Feindes auf 0 verringert oder du keinen Feind auswählst, hat diese Karte keinen Effekt.\n\n**Krallen:** Jeder magische Gegenstand, den du trägst oder mitführst, zerfällt. Artefakte in deinem Besitz verschwinden stattdessen.\n\n**Leere:** Deine Seele wird deinem Körper entrissen, in einen Gegenstand gesperrt und an einem Ort verborgen, den der SL bestimmt. Mindestens ein mächtiges Wesen bewacht den Ort. Solange deine Seele auf diese Art gefangen ist, verharrt dein Körper reglos, altert nicht und braucht weder Wasser und Nahrung noch Luft. Der Zauber Wunsch kann deine Seele zwar nicht in deinen Körper zurückbringen, doch er kann enthüllen, an welchem Ort sich der Gegenstand mit deiner Seele befindet. Du ziehst keine weiteren Karten.\n\n**Mond:** Du erhältst die Fähigkeit, 1W3-mal den Zauber Wunsch zu wirken.\n\n**Narr:** Du bist in den nächsten 72 Stunden bei W20-Prüfungen im Nachteil. Ziehe eine weitere Karte (die aktuelle zählt nicht als einer deiner angesagten Züge).\n\n**Rätsel:** Dein Intelligenz- oder dein Weisheitswert wird dauerhaft um 1W4+1 verringert (Minimum: 1). Du kannst eine Karte mehr als die von dir angesagte Anzahl ziehen.\n\n**Ritter:** Ein Ritter erscheint auf magische Art in einem freien Bereich deiner Wahl im Abstand von bis zu neun Metern von dir und tritt in deine Dienste. Der Ritter hat dieselbe Gesinnung wie du und dient dir treu bis zum Tod, da er euch vom Schicksal verbunden glaubt. Arbeite mit deinem SL einen Namen und eine Hintergrundgeschichte für diesen NSC aus. Der SL kann nach Wunsch einen anderen Wertekasten verwenden, um den Ritter darzustellen.\n\n**Ruin:** Du verlierst außer magischen Gegenständen alles, was du bei dir trägst oder besitzt. Bewegliches Eigentum verschwindet. Geschäfte, Gebäude und Grundstücke, die du besitzt, gehen auf eine Weise verloren, die die Realität am wenigsten verändert. Eigentumsnachweise für etwas, was du durch diese Karte verlierst, verschwinden ebenfalls.\n\n**Schicksale:** Die Realität gerät aus den Fugen und wird neu zusammengesetzt. Du kannst ein Ereignis vermeiden oder löschen, als wäre es niemals passiert. Du kannst die Magie der Karte sofort nach dem Ziehen nutzen oder zu jedem anderen Zeitpunkt, ehe du stirbst.\n\n**Schlüssel:** Eine seltene oder seltenere magische Waffe erscheint in deinen Händen. Du hast Übung im Umgang mit ihr. Der SL wählt die Waffe aus.\n\n**Schurke:** Ein NSC nach Wahl des SL wird dir gegenüber feindlich gesinnt. Du weißt nicht, wer dieser NSC ist, bis er oder jemand anders dies enthüllt. Diese feindliche Einstellung des NSC kann nur durch den Zauber Wunsch oder durch göttliche Intervention beendet werden.\n\n**Sonne:** Ein magischer Gegenstand (nach Wahl des SL) erscheint bei dir. Außerdem erhältst du täglich im Morgengrauen 10 temporäre Trefferpunkte, bis du stirbst.\n\n**Stern:** Erhöhe einen deiner Attributswerte um 2 (auf höchstens 24).\n\n**Thron:** Du erhältst Übung und Expertise in Geschichte, Motiv erkennen, Einschüchtern oder Überzeugen (nach deiner Wahl). Außerdem erhältst du die Besitzrechte an einem kleinen Bergfried irgendwo auf der Welt. Allerdings beherbergt dieser aktuell mindestens ein Monster, das besiegt oder vertrieben werden muss, damit du den Bergfried beanspruchen kannst.\n\n**Totenschädel:** Ein Avatar des Todes (siehe begleitender Wertekasten) erscheint in einem freien Bereich so nahe wie möglich bei dir. Er erscheint als geisterhaftes Skelett in zerrissener schwarzer Robe, das eine Sense schwingt und seine Angriffe nur auf dich richtet. Der Avatar verschwindet, wenn seine Trefferpunkte auf 0 sinken oder du stirbst. Wenn einer deiner Verbündeten dem Avatar Schaden zufügt, beschwört dieser Verbündete einen weiteren Avatar des Todes. Der neue Avatar erscheint in einem freien Bereich so nahe wie möglich beim Verbündeten und richtet seine Angriffe nur auf den Verbündeten. Du und deine Verbündeten könnt infolge der Kartenziehung nur jeweils einen Avatar herbeirufen. Eine Kreatur, die von einem Avatar getötet wird, kann nicht wiederbelebt werden.\n\n**Turm:** Du verschwindest und wirst in einem scheintoten Zustand in einer extradimensionalen Sphäre eingekerkert. Was du trägst und mit dir führst, verschwindet mit dir. Nur Artefakte bleiben in dem Bereich zurück, den du verlässt. Du bist gefangen, bis du gefunden und aus der Sphäre befreit wirst. Erkenntnismagie kann dich nicht aufspüren. Der Zauber Wunsch kann allerdings enthüllen, wo du eingekerkert bist. Du ziehst keine weiteren Karten.\n\n**Weiser:** Du kannst zu einem beliebigen Zeitpunkt innerhalb eines Jahres nach dem Ziehen dieser Karte meditieren und dabei eine Frage stellen.\n\nEine innere Stimme gibt dir eine wahrheitsgemäße Antwort auf diese Frage.\n\n**Avatar des Todes**\n\nMittelgroßer Untoter, neutral böse\n\nRK 20 Initiative +3 (13) TP Hälfte des TP-Maximums des Beschwörers Bewegungsrate 18 m, Fliegen 18 m (Schweben)\n\n| Attribut | Wert | MOD | RW |\n| --- | --- | --- | --- |\n| Stä | 16 | +3 | +3 |\n| GeS | 16 | +3 | +3 |\n| Kon | 16 | +3 | +3 |\n| Int | 16 | +3 | +3 |\n| WeI | 16 | +3 | +3 |\n| Cha | 16 | +3 | +3 |\n\nImmunitäten Bewusstlos, Bezaubert, Erschöpft, Gelähmt, Gift, Nekrotisch, Verängstigt, Vergiftet, Versteinert Sinne Wahrer Blick 18 m, Passive Wahrnehmung 13 Sprachen Alle Sprachen, die sein Beschwörer kennt HG − (EP 0; ÜB wie der seines Beschwörers)\n\n**Merkmale**\n\n**Körperlose Bewegung:** Der Avatar kann sich durch andere Kreaturen und Gegenstände bewegen, als wären sie schwieriges Gelände. Er erleidet 5 (1W10) Energieschaden, wenn er den Zug in einem Gegenstand beendet.\n\n**Aktionen**\n\n**Mehrfachangriff:** Der Avatar führt eine Anzahl von Sense-schwingen-Angriffen in Höhe der Hälfte des Übungsbonus (aufgerundet) des Beschwörers aus.\n\n**Sense schwingen:** Nahkampfangriffswurf: Automatischer Treffer, Reichweite 1,5 m. Treffer: 7 (1W8+3) Hiebschaden plus 4 (1W8) nekrotischer Schaden."
  },
  {
    "id": "2024:nachtbrille",
    "slug": "nachtbrille",
    "source": "srd521",
    "edition": "2024",
    "name": "Nachtbrille",
    "category": "wondrous",
    "rarity": "uncommon",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "sense",
            "sense": "darkvision",
            "value": 18
          }
        }
      ],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Diese dunkle Brille gibt dir Dunkelsicht auf bis zu 18 Meter. Hast du bereits Dunkelsicht, so erhöht diese Brille deine Sichtweite um 18 Meter."
  },
  {
    "id": "2024:navigationswerkzeug",
    "slug": "navigationswerkzeug",
    "source": "srd521",
    "edition": "2024",
    "name": "Navigationswerkzeug",
    "category": "tool",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 25,
      "coin": "gp"
    },
    "weight": 1,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Attribut:** Weisheit Gewicht: 1 kg\n\n**Verwenden:** Einen Kurs festlegen (SG 10) oder die\n\nPosition durch Sternbeobachtung bestimmen (SG 15)"
  },
  {
    "id": "2024:netz",
    "slug": "netz",
    "source": "srd521",
    "edition": "2024",
    "name": "Netz",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 1,
      "coin": "gp"
    },
    "weight": 1.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du die Angriffsaktion ausführst, kannst du einen deiner Angriffe dadurch ersetzen, dass du ein Netz wirfst. Ziele auf eine Kreatur im Abstand von bis zu 4,5 Metern von dir, die du sehen kannst. Das Ziel muss einen Geschicklichkeitsrettungswurf (SG 8 plus dein Geschicklichkeitsmodifikator plus dein Übungsbonus) bestehen, oder es ist festgesetzt, bis es entkommt. Es besteht den Rettungswurf automatisch, wenn es von mindestens riesiger Größe ist.\n\nZum Entkommen muss das Ziel eine Aktion ausführen und einen SG-10-Stärkewurf (Athletik) bestehen. Alternativ kann eine andere Kreatur im Abstand von bis zu 1,5 Metern vom Ziel auf die gleiche Weise versuchen, das festgesetzte Ziel zu befreien. Durch Zerstören des Netzes (RK 10, 5 TP, Immunität gegen Gift-, psychischen und Wuchtschaden) wird das Ziel ebenfalls befreit, und der Effekt endet."
  },
  {
    "id": "2024:nimmervoller-beutel",
    "slug": "nimmervoller-beutel",
    "source": "srd521",
    "edition": "2024",
    "name": "Nimmervoller Beutel",
    "category": "wondrous",
    "rarity": "uncommon",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": 2.5,
    "weapon": null,
    "armor": null,
    "container": {
      "capacity": 250,
      "weightless": true
    },
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieser Beutel hat einen Innenraum, der erheblich größer ist als seine Außenmaße: Seine Öffnung hat einen Durchmesser von etwa 60 Zentimetern, und er ist 120 Zentimeter tief. Der Beutel kann bis zu 250 Kilogramm Gewicht und bis zu 1.800 Liter Volumen fassen. Er wiegt unabhängig von seinem Inhalt 2,5 Kilogramm. Es erfordert eine Verwenden-Aktion, einen Gegenstand aus dem Beutel zu holen.\n\nWird der Beutel überfüllt, durchbohrt oder zerrissen, so ist er zerstört, und sein Inhalt wird auf der Astralebene verstreut. Wenn der Beutel auf links gedreht wird, fällt sein gesamter Inhalt unbeschädigt heraus. Der Beutel muss wieder auf rechts gedreht werden, damit er erneut verwendet werden kann. Der Beutel enthält genug Atemluft für zehn Minuten (geteilt durch die Anzahl atmender Kreaturen darin).\n\nWenn ein Nimmervoller Beutel in den extradimensionalen Raum eines Praktischen Rucksacks, eines Tragbaren Lochs oder eines ähnlichen Gegenstands gelangt, zerstört dies sofort beide Gegenstände, und ein Tor in die Astralebene öffnet sich. Das Tor erscheint dort, wo der eine Gegenstand in den anderen gelangt ist. Jede Kreatur innerhalb einer Kugel mit einem Radius von drei Metern um das Tor wird hindurchgezogen und gelangt an einen zufälligen Ort auf der Astralebene. Dann schließt sich das Tor. Das Tor funktioniert in eine Richtung und kann nicht wieder geöffnet werden."
  },
  {
    "id": "2024:oel",
    "slug": "oel",
    "source": "srd521",
    "edition": "2024",
    "name": "Öl",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 1,
      "coin": "sp"
    },
    "weight": 0.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Werfen",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "consume"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Du kannst eine Kreatur, einen Gegenstand oder einen Bereich mit Öl bedecken oder das Öl als Brennstoff verwenden wie unten beschrieben.\n\n**Eine Kreatur oder einen Gegenstand bedecken:** Wenn du die Angriffsaktion ausführst, kannst du einen deiner Angriffe dadurch ersetzen, dass du eine Flasche Öl wirfst. Wähle ein Ziel (Kreatur oder Gegenstand) im Abstand von bis zu sechs Metern von dir aus. Das Ziel muss einen Geschicklichkeitsrettungswurf (SG 8 plus dein Geschicklichkeits modifikator plus dein Übungsbonus) bestehen, oder es wird mit Öl bedeckt. Wenn das Ziel Feuerschaden erleidet, bevor das Öl (nach einer Minute) getrocknet ist, bewirkt das brennende Öl zusätzlich 5 Feuerschaden.\n\n**Einen Bereich bedecken:** Als Verwenden-Aktion kannst du eine Ölflasche auf ebenem Boden ausgießen. Das Öl bedeckt einen Bereich von 2,3 Quadratmetern im Abstand von bis zu 1,5 Metern von dir. Wenn das Öl angezündet wird, brennt es bis zum Ende des Zugs zwei Runden nach dem Entzünden (oder zwölf Sekunden lang) und fügt jeder Kreatur, die den Bereich betritt oder ihren Zug darin beendet, 5 Feuerschaden zu. Eine Kreatur kann diesen Schaden nur einmal pro Zug erleiden.\n\n**Brennstoff:** Öl dient als Brennstoff für Lampen und Laternen. Eine Flasche Öl brennt sechs Stunden lang in einer Lampe oder Laterne. Diese Brenndauer muss nicht am Stück erfolgen. Das brennende Öl kann (als Verwenden-Aktion) gelöscht und später erneut entzündet werden, bis es insgesamt sechs Stunden lang gebrannt hat."
  },
  {
    "id": "2024:oel-der-glaette",
    "slug": "oel-der-glaette",
    "source": "srd521",
    "edition": "2024",
    "name": "Öl der Glätte",
    "category": "potion",
    "rarity": "uncommon",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Auftragen",
          "effect": {
            "kind": "actions",
            "actions": [
              {
                "kind": "effect",
                "targets": {
                  "allies": 1,
                  "perSlotAbove": 0
                },
                "duration": {
                  "concentration": false,
                  "rounds": null,
                  "endsOnRest": "longRest"
                },
                "changes": [
                  {
                    "kind": "movement",
                    "mode": "swim",
                    "value": "walking"
                  }
                ]
              }
            ]
          },
          "cost": {
            "kind": "consume"
          }
        },
        {
          "name": "Ausgießen",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "consume"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Mit einer Phiole dieses Öls lässt sich eine Kreatur von höchstens mittelgroßer Größe samt Ausrüstung bedecken (bei größeren Kreaturen ist eine zusätzliche Phiole erforderlich). Das Auftragen des Öls dauert zehn Minuten. Die vom Öl bedeckte Kreatur erhält dann acht Stunden lang den Effekt des Zaubers Bewegungsfreiheit.\n\nAlternativ kann das Öl als magische Aktion auf den Boden gegossen werden, wo es ein Quadrat mit drei Metern Kantenlänge bedeckt. In diesem Bereich erzeugt es acht Stunden lang den Effekt des Zaubers Schmieren.\n\nDiese schwarze klebrige Salbe wirkt im Gefäß sehr schwer und zäh, verteilt sich aber rasch, wenn sie ausgegossen wird."
  },
  {
    "id": "2024:oel-der-koerperlosigkeit",
    "slug": "oel-der-koerperlosigkeit",
    "source": "srd521",
    "edition": "2024",
    "name": "Öl der Körperlosigkeit",
    "category": "potion",
    "rarity": "rare",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Auftragen",
          "effect": {
            "kind": "actions",
            "actions": [
              {
                "kind": "effect",
                "targets": {
                  "allies": 1,
                  "perSlotAbove": 0
                },
                "duration": {
                  "concentration": false,
                  "rounds": null
                },
                "changes": []
              }
            ]
          },
          "cost": {
            "kind": "consume"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Mit einer Phiole dieses Öls lässt sich eine Kreatur von höchstens mittelgroßer Größe samt Ausrüstung bedecken (bei größeren Kreaturen ist eine zusätzliche Phiole erforderlich). Das Auftragen des Öls dauert zehn Minuten. Die betroffene Kreatur erhält dann eine Stunde lang den Effekt des Zaubers Körperlosigkeit.\n\nAn der Außenseite des Behälters bilden sich Tropfen dieses trübgrauen Öls, die sich schnell verflüchtigen."
  },
  {
    "id": "2024:oel-der-schaerfe",
    "slug": "oel-der-schaerfe",
    "source": "srd521",
    "edition": "2024",
    "name": "Öl der Schärfe",
    "category": "potion",
    "rarity": "veryRare",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Auftragen",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "consume"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Mit einer Phiole dieses Öls kann man eine Nahkampfwaffe oder zwanzig Geschosse überziehen (jedoch nur Geschosse und Nahkampfwaffen, die nichtmagisch sind und Hieb- oder Stichschaden bewirken). Das Auftragen des Öls dauert eine Minute. Dann dringt das Öl auf magische Art ein und macht die Waffe zu einer Waffe +3 oder die Geschosse zu Geschossen +3.\n\nIn diesem klaren, geleeartigen Öl glitzern winzige, extrem dünne Silbersplitter."
  },
  {
    "id": "2024:panfloete",
    "slug": "panfloete",
    "source": "srd521",
    "edition": "2024",
    "name": "Panflöte",
    "category": "tool",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 12,
      "coin": "gp"
    },
    "weight": 1,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Attribut:** Charisma Gewicht: Variiert\n\n**Verwenden:** Eine bekannte Melodie spielen (SG 10) oder eine Melodie improvisieren (SG 15)\n\n**Varianten:** Dudelsack (30 GM, 3 kg),\n\nFlöte (2 GM, 0,5 kg), Gambe (30 GM, 0,5 kg), Hackbrett (25 GM, 5 kg), Horn (3 GM, 1 kg), Laute (35 GM, 1 kg), Leier (30 GM, 1 kg), Panflöte (12 GM, 1 kg), Schalmei (2 GM, 0,5 kg),\n\nTrommel (6 GM, 1,5 kg)"
  },
  {
    "id": "2024:panzerhandschuhe-der-ogerkraft",
    "slug": "panzerhandschuhe-der-ogerkraft",
    "source": "srd521",
    "edition": "2024",
    "name": "Panzerhandschuhe der Ogerkraft",
    "category": "wondrous",
    "rarity": "uncommon",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "stat",
            "stat": "strength",
            "operation": "atLeast",
            "value": 19
          }
        }
      ],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diese Panzerhandschuhe trägst, beträgt dein Stärkewert 19. Falls dein Stärkewert ohnehin mindestens 19 beträgt, haben die Panzerhandschuhe keine Wirkung auf dich."
  },
  {
    "id": "2024:papier",
    "slug": "papier",
    "source": "srd521",
    "edition": "2024",
    "name": "Papier",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 2,
      "coin": "sp"
    },
    "weight": null,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Ein Bogen Papier bietet Platz für etwa 250 handgeschriebene Wörter."
  },
  {
    "id": "2024:parfuem",
    "slug": "parfuem",
    "source": "srd521",
    "edition": "2024",
    "name": "Parfüm",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 5,
      "coin": "gp"
    },
    "weight": null,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Parfümieren",
          "effect": {
            "kind": "actions",
            "actions": [
              {
                "kind": "effect",
                "targets": {
                  "allies": 1,
                  "perSlotAbove": 0,
                  "self": true
                },
                "duration": {
                  "concentration": false,
                  "rounds": null
                },
                "changes": []
              }
            ]
          },
          "cost": {
            "kind": "consume"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Parfüm gibt es in Phiolen zu je 120 ml. Wenn du dich parfümierst, bist du eine Stunde lang bei Charismawürfen (Überzeugen) zum Beeinflussen von Humanoiden im Vorteil, die sich im Abstand von bis zu 1,5 Metern von dir befinden und dir gegenüber gleichgültig sind."
  },
  {
    "id": "2024:peitsche",
    "slug": "peitsche",
    "source": "srd521",
    "edition": "2024",
    "name": "Peitsche",
    "category": "weapon",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 2,
      "coin": "gp"
    },
    "weight": 1.5,
    "bundle": 1,
    "weapon": {
      "category": "martial",
      "kind": "melee",
      "damage": {
        "dice": "1W4",
        "type": "slashing"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [
        "finesse",
        "reach"
      ],
      "versatileDice": null,
      "range": null,
      "propertiesText": "Finesse, Weitreichend",
      "mastery": "Verlangsamen"
    },
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Finesse:** Wenn du mit Finesse-Waffen angreifst, hast du bei Angriffs- und Schadenswürfen die Wahl zwischen deinem Stärke- und deinem Geschicklichkeitsmodifikator. Du musst allerdings bei beiden Würfen denselben Modifikator verwenden.\n\n**Weitreichend:** Bei Waffen mit der Eigenschaft Weitreichend ist die normale Angriffsreichweite um 1,5 Meter erhöht. Dies gilt auch bei Gelegenheitsangriffen.\n\n**Meisterschaft – Verlangsamen:** Wenn du eine Kreatur mit dieser Waffe triffst und ihr Schaden zufügst, kannst du ihre Bewegungsrate bis zum Beginn deines nächsten Zugs um drei Meter verringern. Wird die Kreatur mehrfach von Waffen mit dieser Eigenschaft getroffen, so wird ihre Bewegungsrate dennoch nur um drei Meter verringert."
  },
  {
    "id": "2024:pergament",
    "slug": "pergament",
    "source": "srd521",
    "edition": "2024",
    "name": "Pergament",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 1,
      "coin": "sp"
    },
    "weight": null,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Ein Bogen Pergament bietet Platz für etwa 250 handgeschriebene Wörter."
  },
  {
    "id": "2024:perle-der-ernaehrung",
    "slug": "perle-der-ernaehrung",
    "source": "srd521",
    "edition": "2024",
    "name": "Perle der Ernährung",
    "category": "wondrous",
    "rarity": "common",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Essen",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "consume"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Diese geschmacksneutrale gallertartige Perle löst sich auf der Zunge auf und liefert so viel Nahrung wie eine Tagesration."
  },
  {
    "id": "2024:perle-der-kraft",
    "slug": "perle-der-kraft",
    "source": "srd521",
    "edition": "2024",
    "name": "Perle der Kraft",
    "category": "wondrous",
    "rarity": "rare",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 8,
      "recharge": null,
      "start": {
        "dice": "1W4+4"
      }
    },
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Werfen",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Diese kleine schwarze Kugel hat einen Durchmesser von etwa zwei Zentimetern und wiegt rund 30 Gramm. Normalerweise werden 1W4+4 Perlen der Kraft auf einmal gefunden.\n\nDu kannst eine magische Aktion ausführen, um eine Perle bis zu 18 Meter weit zu werfen.\n\nWenn sie auftrifft, explodiert sie in einer Kugel mit einem Radius von drei Metern und wird dabei zerstört. Jede Kreatur in der Kugel muss einen SG-15-Geschicklichkeitsrettungswurf bestehen, oder sie erleidet 5W4 Energieschaden. Dann wird der Bereich eine Minute lang von einer Kugel aus transparenter Energie umschlossen. Jede Kreatur, deren Rettungswurf misslungen ist und die sich vollständig im betroffenen Bereich befindet, ist in der Kugel gefangen. Jede Kreatur, deren Rettungswurf erfolgreich war oder die sich nur teilweise im Bereich der Kugel befindet, wird von deren Zentrum weggestoßen, bis sie sich außerhalb der Kugel befindet. Nur Atemluft kann die Kugel passieren. Für Angriffe und andere Effekte ist sie undurchdringlich.\n\nEine gefangene Kreatur kann eine Verwenden-Aktion ausführen, um sich gegen die Kugelwand zu lehnen und die Kugel so um bis zur halben Bewegungsrate der Kreatur zu bewegen. Die Kugel kann aufgehoben werden. Dank ihrer Magie wiegt sie unabhängig vom Gewicht der Kreaturen darin nur 0,5 Kilogramm."
  },
  {
    "id": "2024:perle-der-macht",
    "slug": "perle-der-macht",
    "source": "srd521",
    "edition": "2024",
    "name": "Perle der Macht",
    "category": "wondrous",
    "rarity": "uncommon",
    "variant": null,
    "attunement": true,
    "attunementRequirement": "durch einen Zauberwirker",
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Zauberplatz zurückerhalten",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "free"
          },
          "uses": {
            "count": 1,
            "recharge": "dawn"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diese Perle mit dir führst, kannst du eine magische Aktion ausführen, um einen verbrauchten Zauberplatz des höchstens 3. Grades zurückzuerhalten. Wurde die Perle verwendet, so kann sie erst ab dem nächsten Morgengrauen erneut verwendet werden."
  },
  {
    "id": "2024:pfeile",
    "slug": "pfeile",
    "source": "srd521",
    "edition": "2024",
    "name": "Pfeile",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 1,
      "coin": "gp"
    },
    "weight": 0.025,
    "bundle": 20,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Geschosse werden für Waffen mit der Eigenschaft Geschosse benötigt. Die jeweils erforderliche Art der Geschosse ist in der Waffenbeschreibung angegeben. In der Tabelle „Geschosse“ sind die verschiedenen Arten sowie die Mengen aufgeführt, die du beim Kauf erhältst. Außerdem ist der Gegenstand genannt, der üblicherweise zur Aufbewahrung der Geschosse verwendet wird (er muss separat erworben werden).\n\n**Geschosse**\n\n| Typ | Anzahl | Aufbewahrung | Gewicht | Kosten |\n| --- | --- | --- | --- | --- |\n| Bolzen | 20 | Behälter | 0,75 kg | 1 GM |\n| Munition (Feuerwaffe) | 10 | Beutel | 1 kg | 3 GM |\n| Munition (Schleuder) | 20 | Beutel | 0,75 kg | 4 KM |\n| Pfeile (Blasrohr) | 50 | Beutel | 0,5 kg | 1 GM |\n| Pfeile | 20 | Köcher | 0,5 kg | 1 GM |"
  },
  {
    "id": "2024:pfeile-blasrohr",
    "slug": "pfeile-blasrohr",
    "source": "srd521",
    "edition": "2024",
    "name": "Pfeile (Blasrohr)",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 1,
      "coin": "gp"
    },
    "weight": 0.01,
    "bundle": 50,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Geschosse werden für Waffen mit der Eigenschaft Geschosse benötigt. Die jeweils erforderliche Art der Geschosse ist in der Waffenbeschreibung angegeben. In der Tabelle „Geschosse“ sind die verschiedenen Arten sowie die Mengen aufgeführt, die du beim Kauf erhältst. Außerdem ist der Gegenstand genannt, der üblicherweise zur Aufbewahrung der Geschosse verwendet wird (er muss separat erworben werden).\n\n**Geschosse**\n\n| Typ | Anzahl | Aufbewahrung | Gewicht | Kosten |\n| --- | --- | --- | --- | --- |\n| Bolzen | 20 | Behälter | 0,75 kg | 1 GM |\n| Munition (Feuerwaffe) | 10 | Beutel | 1 kg | 3 GM |\n| Munition (Schleuder) | 20 | Beutel | 0,75 kg | 4 KM |\n| Pfeile (Blasrohr) | 50 | Beutel | 0,5 kg | 1 GM |\n| Pfeile | 20 | Köcher | 0,5 kg | 1 GM |"
  },
  {
    "id": "2024:pfeilfangender-schild",
    "slug": "pfeilfangender-schild",
    "source": "srd521",
    "edition": "2024",
    "name": "Pfeilfangender Schild",
    "category": "armor",
    "rarity": "rare",
    "variant": "Schild",
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": 3,
    "weapon": null,
    "armor": {
      "type": "shield",
      "armorClass": 2,
      "strength": null,
      "stealthDisadvantage": false
    },
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Schild trägst, hast du gegen Fernkampfangriffswürfe einen Bonus von +2 auf deine Rüstungsklasse. Dieser Bonus des Schildes wirkt zusätzlich zu seinem normalen Bonus auf die RK.\n\nWenn ein Angreifer einen Fernkampfangriff gegen ein Ziel im Abstand von bis zu 1,5 Metern von dir ausführt, kannst du eine Reaktion ausführen, um selbst das Ziel zu werden."
  },
  {
    "id": "2024:phiole",
    "slug": "phiole",
    "source": "srd521",
    "edition": "2024",
    "name": "Phiole",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 1,
      "coin": "gp"
    },
    "weight": null,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Eine Phiole fasst bis zu 120 Milliliter."
  },
  {
    "id": "2024:pike",
    "slug": "pike",
    "source": "srd521",
    "edition": "2024",
    "name": "Pike",
    "category": "weapon",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 5,
      "coin": "gp"
    },
    "weight": 9,
    "bundle": 1,
    "weapon": {
      "category": "martial",
      "kind": "melee",
      "damage": {
        "dice": "1W10",
        "type": "piercing"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [
        "heavy",
        "reach",
        "twoHanded"
      ],
      "versatileDice": null,
      "range": null,
      "propertiesText": "Schwer, Weitreichend, Zweihändig",
      "mastery": "Stoßen"
    },
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Schwer:** Du bist bei Angriffswürfen mit schweren Waffen im Nachteil, wenn du bei Nahkampfwaffen einen Stärkewert von weniger als 13 und bei Fernkampfwaffen einen Geschicklichkeitswert von weniger als 13 hast.\n\n**Weitreichend:** Bei Waffen mit der Eigenschaft Weitreichend ist die normale Angriffsreichweite um 1,5 Meter erhöht. Dies gilt auch bei Gelegenheitsangriffen.\n\n**Zweihändig:** Waffen mit der Eigenschaft Zweihändig müssen mit zwei Händen geführt werden.\n\n**Meisterschaft – Stoßen:** Wenn du eine Kreatur mit dieser Waffe triffst, kannst du sie bis zu drei Meter weit in gerader Linie von dir wegstoßen, sofern sie von höchstens großer Größe ist."
  },
  {
    "id": "2024:pistole",
    "slug": "pistole",
    "source": "srd521",
    "edition": "2024",
    "name": "Pistole",
    "category": "weapon",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 250,
      "coin": "gp"
    },
    "weight": 1.5,
    "bundle": 1,
    "weapon": {
      "category": "martial",
      "kind": "ranged",
      "damage": {
        "dice": "1W10",
        "type": "piercing"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [
        "ammunition",
        "loading"
      ],
      "versatileDice": null,
      "range": {
        "normal": 9,
        "long": 27
      },
      "propertiesText": "Geschosse (Reichweite 9/27, Kugel), Laden",
      "mastery": "Plagen"
    },
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Geschosse:** Du kannst Waffen mit der Eigenschaft Geschosse nur für Fernkampfangriffe verwenden, wenn du über entsprechende Geschosse verfügst. Die Art der erforderlichen Geschosse ist jeweils bei der Reichweite der Waffe angegeben. Jeder Angriff verbraucht ein Geschoss. Es ist Teil des Angriffs, die Waffe mit Geschossen zu laden (bei Einhandwaffen muss dazu eine Hand frei sein). Nach einem Kampf kannst du eine Minute damit verbringen, die Hälfte der Geschosse (abgerundet) zu bergen, die du im Kampf verbraucht hast. Der Rest geht verloren.\n\n**i w**\n\n| mprovisierte | Affen |\n| --- | --- |\n\nWenn du einen Gegenstand – ein Tischbein, eine Bratpfanne, eine Flasche – als provisorische Waffe verwendest, lies den Abschnitt „Improvisierte Waffen“ unter „Regelglossar“. Sieh dir diese Regeln auch an, wenn du eine Waffe auf ungewöhnliche Art verwendest, beispielsweise einen Nahkampfangriff mit einer Fernkampfwaffe ausführst.\n\n**Waffen**\n\n| Name | Schaden | Eigenschaften | Beherrschung | Gewicht | Kosten |\n| --- | --- | --- | --- | --- | --- |\n| Einfache Nahkampfwaffen |  |  |  |  |  |\n| Beil | 1W6 Hieb | Leicht, Wurfwaffe (Reichweite 6/18) | Plagen | 1 kg | 5 GM |\n| Dolch | 1W4 Stich | Finesse, Leicht, Wurfwaffe (Reichweite 6/18) | Einkerben | 0,5 kg | 2 GM |\n| Kampfstab | 1W6 Wucht Vielseitig (1W8) |  | Umstoßen | 2 kg | 2 SM |\n| Knüppel | 1W4 Wucht | Leicht | Verlangsamen | 1 kg | 1 SM |\n| Leichter Hammer | 1W4 Wucht | Leicht, Wurfwaffe (Reichweite 6/18) | Einkerben | 1 kg | 2 GM |\n| Sichel | 1W4 Hieb | Leicht | Einkerben | 1 kg | 1 GM |\n| Speer | 1W6 Stich | Vielseitig (1W8), Wurfwaffe (Reichweite 6/18) | Auslaugen | 1,5 kg | 1 GM |\n| Streitkolben | 1W6 Wucht | − | Auslaugen | 2 kg | 5 GM |\n| Wurfspeer | 1W6 Stich | Wurfwaffe (Reichweite 9/36) | Verlangsamen | 1 kg | 5 SM |\n| Zweihandknüppel Einfache Fernkampfwaffen | 1W8 Wucht Zweihändig |  | Stoßen | 5 kg | 2 SM |\n| Kurzbogen | 1W6 Stich | Geschosse (Reichweite 24/96, Pfeil), Zweihändig | Plagen | 1 kg | 25 GM |\n| Leichte Armbrust | 1W8 Stich | Geschosse (Reichweite 24/96, Bolzen), Laden, Zweihändig | Verlangsamen | 2,5 kg | 25 GM |\n| Schleuder | 1W4 Wucht | Geschosse (Reichweite 9/36, Kugel) | Verlangsamen | − | 1 SM |\n| Wurfpfeil Nahkampf-Kriegswaffen | 1W4 Stich | Finesse, Wurfwaffe (Reichweite 6/18) | Plagen | 125 g | 5 KM |\n| Dreizack | 1W8 Stich | Vielseitig (1W10), Wurfwaffe (Reichweite 6/18) | Umstoßen | 2 kg | 5 GM |\n| Flegel | 1W8 Wucht | − | Auslaugen | 1 kg | 10 GM |\n| Glefe | 1W10 Hieb | Schwer, Weitreichend, Zweihändig | Streifen | 3 kg | 20 GM |\n| Hellebarde | 1W10 Hieb | Schwer, Weitreichend, Zweihändig | Spalten | 3 kg | 20 GM |\n| Kriegshammer | 1W8 Wucht Vielseitig (1W10) |  | Stoßen | 2,5 kg | 15 GM |\n| Kriegspicke | 1W8 Stich | Vielseitig (1W10) | Auslaugen | 1 kg | 5 GM |\n| Krummsäbel | 1W6 Hieb | Finesse, Leicht | Einkerben | 1,5 kg | 25 GM |\n| Kurzschwert | 1W6 Stich | Finesse, Leicht | Plagen | 1 kg | 10 GM |\n| Langschwert | 1W8 Hieb | Vielseitig (1W10) | Auslaugen | 1,5 kg | 15 GM |\n| Lanze | 1W10 Stich | Schwer, Weitreichend, Zweihändig (sofern nicht beritten) | Umstoßen | 3 kg | 10 GM |\n| Morgenstern | 1W8 Stich | − | Auslaugen | 2 kg | 15 GM |\n| Peitsche | 1W4 Hieb | Finesse, Weitreichend | Verlangsamen | 1,5 kg | 2 GM |\n| Pike | 1W10 Stich | Schwer, Weitreichend, Zweihändig | Stoßen | 9 kg | 5 GM |\n| Rapier | 1W8 Stich | Finesse | Plagen | 1 kg | 25 GM |\n| Streitaxt | 1W8 Hieb | Vielseitig (1W10) | Umstoßen | 2 kg | 10 GM |\n| Zweihandaxt | 1W12 Hieb | Schwer, Zweihändig | Spalten | 3,5 kg | 30 GM |\n| Zweihandhammer | 2W6 Wucht Schwer, Zweihändig |  | Umstoßen | 5 kg | 10 GM |\n| Zweihandschwert Fernkampf-Kriegswaffen | 2W6 Hieb | Schwer, Zweihändig | Streifen | 3 kg | 50 GM |\n| Blasrohr | 1 Stich | Geschosse (Reichweite 7,5/30, Blasrohrpfeil), Laden | Plagen | 0,5 kg | 10 GM |\n| Handarmbrust | 1W6 Stich | Geschosse (Reichweite 9/36, Bolzen), Leicht, Laden | Plagen | 1,5 kg | 75 GM |\n| Langbogen | 1W8 Stich | Geschosse (Reichweite 45/180, Pfeil), Schwer, Zweihändig | Verlangsamen | 1 kg | 50 GM |\n| Muskete | 1W12 Stich | Geschosse (Reichweite 12/36, Kugel), Laden, Zweihändig | Verlangsamen | 5 kg 500 GM |  |\n| Pistole | 1W10 Stich | Geschosse (Reichweite 9/27, Kugel), Laden | Plagen | 1,5 kg 250 GM |  |\n| Schwere Armbrust 1W10 Stich |  | Geschosse (Reichweite 30/120, Bolzen), Laden, Schwer, Zweihändig | Stoßen | 9 kg | 50 GM |\n\n**Laden:** Du kannst mit einer Aktion, Bonusaktion oder Reaktion immer nur ein Geschoss aus einer Waffe mit der Eigenschaft Laden abfeuern, egal, wie viele Angriffe dir zur Verfügung stehen.\n\n**Meisterschaft – Plagen:** Wenn du eine Kreatur mit dieser Waffe triffst und ihr Schaden zufügst, bist du beim nächsten Angriffswurf gegen diese Kreatur vor Ende deines nächsten Zugs im Vorteil."
  },
  {
    "id": "2024:plattenpanzer",
    "slug": "plattenpanzer",
    "source": "srd521",
    "edition": "2024",
    "name": "Plattenpanzer",
    "category": "armor",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 750,
      "coin": "gp"
    },
    "weight": 20,
    "bundle": 1,
    "weapon": null,
    "armor": {
      "type": "medium",
      "armorClass": 15,
      "strength": null,
      "stealthDisadvantage": true
    },
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": ""
  },
  {
    "id": "2024:praktischer-rucksack",
    "slug": "praktischer-rucksack",
    "source": "srd521",
    "edition": "2024",
    "name": "Praktischer Rucksack",
    "category": "wondrous",
    "rarity": "rare",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": 2.5,
    "weapon": null,
    "armor": null,
    "container": {
      "capacity": 450,
      "weightless": true
    },
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieser Rucksack hat eine mittlere Tasche und zwei Seitentaschen, die alle einen extradimensionalen Raum enthalten. Jede Seitentasche kann bis zu 100 Kilogramm Material mit einem Volumen von bis zu 700 Litern aufnehmen. Die mittlere Tasche kann bis zu 250 Kilogramm Material mit einem Volumen von bis zu 1.800 Litern aufnehmen.\n\nDer Rucksack wiegt unabhängig von seinem Inhalt immer 2,5 Kilogramm.\n\nEs erfordert eine Verwenden-Aktion oder eine Bonusaktion (nach deiner Wahl), einen Gegenstand aus dem Rucksack zu holen. Wenn du in den Rucksack greifst, um einen bestimmten Gegenstand herauszuholen, liegt dieser auf magische Weise immer obenauf.\n\nWird eine der Taschen überladen, durchbohrt oder zerrissen, so reißt der Rucksack und ist zerstört. Wenn der Rucksack zerstört wird, geht sein Inhalt für immer verloren. Nur Artefakte erscheinen an einem zufälligen Ort wieder. Wenn der Rucksack auf links gedreht wird, fällt sein gesamter Inhalt unbeschädigt heraus. Der Rucksack muss wieder auf rechts gedreht werden, damit er erneut verwendet werden kann.\n\nJede Tasche des Rucksacks enthält genug Atemluft für zehn Minuten (geteilt durch die Anzahl atmender Kreaturen darin).\n\nWenn der Rucksack in den extradimensionalen Raum eines Nimmervollen Beutels, eines Tragbaren Lochs oder eines ähnlichen Gegenstands gelangt, werden beide Gegenstände sofort zerstört, und ein Tor zur Astralebene öffnet sich. Das Tor erscheint dort, wo der eine Gegenstand in den anderen gelangt ist. Alle Kreaturen, die sich im Abstand von bis zu drei Metern vom Tor befinden und nicht über vollständige Deckung verfügen, werden hineingezogen und an einen zufälligen Ort auf der Astralebene transportiert. Dann schließt sich das Tor. Das Tor funktioniert nur in eine Richtung und kann nicht wieder geöffnet werden."
  },
  {
    "id": "2024:priesterausruestung",
    "slug": "priesterausruestung",
    "source": "srd521",
    "edition": "2024",
    "name": "Priesterausrüstung",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 33,
      "coin": "gp"
    },
    "weight": 14.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [
      {
        "slug": "rucksack",
        "quantity": 1
      },
      {
        "slug": "decke",
        "quantity": 1
      },
      {
        "slug": "lampe",
        "quantity": 1
      },
      {
        "slug": "robe",
        "quantity": 1
      },
      {
        "slug": "rationen",
        "quantity": 7
      },
      {
        "slug": "weihwasser",
        "quantity": 1
      },
      {
        "slug": "zunderkaestchen",
        "quantity": 1
      }
    ],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Eine Priesterausrüstung enthält folgende Gegenstände: Decke, Lampe, Rucksack, Robe, sieben Tagesrationen, Weihwasser und Zunderkästchen."
  },
  {
    "id": "2024:rammbock-tragbar",
    "slug": "rammbock-tragbar",
    "source": "srd521",
    "edition": "2024",
    "name": "Rammbock, tragbar",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 4,
      "coin": "gp"
    },
    "weight": 17.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "d20Bonus",
            "scope": {
              "test": "abilityCheck",
              "ability": "strength",
              "against": "breakingDoors"
            },
            "amount": 4
          }
        }
      ],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Mit einem tragbaren Rammbock kannst du Türen aufbrechen. Dabei erhältst du einen Bonus von +4 auf den Stärkewurf. Wenn ein anderer Charakter dir hilft, den Rammbock zu verwenden, bist du bei diesem Wurf im Vorteil."
  },
  {
    "id": "2024:rapier",
    "slug": "rapier",
    "source": "srd521",
    "edition": "2024",
    "name": "Rapier",
    "category": "weapon",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 25,
      "coin": "gp"
    },
    "weight": 1,
    "bundle": 1,
    "weapon": {
      "category": "martial",
      "kind": "melee",
      "damage": {
        "dice": "1W8",
        "type": "piercing"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [
        "finesse"
      ],
      "versatileDice": null,
      "range": null,
      "propertiesText": "Finesse",
      "mastery": "Plagen"
    },
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Finesse:** Wenn du mit Finesse-Waffen angreifst, hast du bei Angriffs- und Schadenswürfen die Wahl zwischen deinem Stärke- und deinem Geschicklichkeitsmodifikator. Du musst allerdings bei beiden Würfen denselben Modifikator verwenden.\n\n**Meisterschaft – Plagen:** Wenn du eine Kreatur mit dieser Waffe triffst und ihr Schaden zufügst, bist du beim nächsten Angriffswurf gegen diese Kreatur vor Ende deines nächsten Zugs im Vorteil."
  },
  {
    "id": "2024:rationen",
    "slug": "rationen",
    "source": "srd521",
    "edition": "2024",
    "name": "Rationen",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 5,
      "coin": "sp"
    },
    "weight": 1,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Rationen enthalten reisetaugliche Nahrung wie Trockenfleisch, Trockenfrüchte, Zwieback und Nüsse. Nahrungsmangel führt zu Risiken, die unter „Unterernährung“ unter „Regelglossar“ aufgeführt sind."
  },
  {
    "id": "2024:rauchfass-der-luftelementar-herrschaft",
    "slug": "rauchfass-der-luftelementar-herrschaft",
    "source": "srd521",
    "edition": "2024",
    "name": "Rauchfass der Luftelementar-Herrschaft",
    "category": "wondrous",
    "rarity": "rare",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Beschwören",
          "effect": {
            "kind": "actions",
            "actions": [
              {
                "kind": "summon",
                "creatures": [
                  "Luftelementar"
                ],
                "count": 1,
                "exclusive": true
              }
            ]
          },
          "cost": {
            "kind": "free"
          },
          "uses": {
            "count": 1,
            "recharge": "dawn"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du dieses Rauchfass sanft schwingst, kannst du eine magische Aktion ausführen, um einen Luftelementar herbeizurufen.\n\nDer Elementar erscheint in einem freien Bereich so nahe wie möglich beim Rauchfass. Er versteht deine Sprachen, gehorcht deinen Befehlen und ist bei deinem Initiativewert unmittelbar nach dir am Zug. Der Elementar verschwindet, wenn eine Stunde vergangen ist, er stirbt oder du ihn als Bonusaktion verwirfst. Wurde das Rauchfass verwendet, so kann es erst ab dem nächsten Morgengrauen erneut auf diese Weise verwendet werden."
  },
  {
    "id": "2024:rauchflasche",
    "slug": "rauchflasche",
    "source": "srd521",
    "edition": "2024",
    "name": "Rauchflasche",
    "category": "wondrous",
    "rarity": "uncommon",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Du kannst als magische Aktion diese Flasche öffnen oder verschließen.\n\nÖffnest du sie, so entsteigt ihr dichter Rauch.\n\nDieser bildet eine Wolke in einer Ausströmung von 18 Metern, die von der Flasche ausgeht. Der Bereich im Rauch ist komplett verschleiert.\n\nMit jeder Minute, die die Flasche geöffnet bleibt, wird die Größe der Ausströmung um drei Meter auf höchstens 36 Meter erhöht.\n\nDurch Schließen der Flasche wird die Wolke fixiert, bis sie sich nach zehn Minuten auflöst. Ein starker Wind (wie durch den Zauber Windstoß) löst die Wolke nach einer Minute auf."
  },
  {
    "id": "2024:riesentoeter",
    "slug": "riesentoeter",
    "source": "srd521",
    "edition": "2024",
    "name": "Riesentöter",
    "category": "weapon",
    "rarity": "rare",
    "variant": "beliebige einfache Waffe oder Kriegswaffe",
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": 1,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "weaponDamageDice",
            "dice": "2W6",
            "damageType": null,
            "when": "thisWeapon",
            "against": "giants"
          }
        }
      ],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Du erhältst einen Bonus von +1 auf Angriffs- und Schadenswürfe, die du mit dieser magischen Waffe ausführst.\n\nWenn du mit ihr einen Riesen triffst, erleidet er zusätzlich 2W6 Schaden nach Art der Waffe.\n\nAußerdem muss er einen SG-15-Stärkerettungswurf bestehen, oder er wird umgestoßen und hat den Zustand Liegend."
  },
  {
    "id": "2024:ring-der-bewegungsfreiheit",
    "slug": "ring-der-bewegungsfreiheit",
    "source": "srd521",
    "edition": "2024",
    "name": "Ring der Bewegungsfreiheit",
    "category": "ring",
    "rarity": "rare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Ring trägst, kostet dich schwieriges Gelände keine zusätzliche Bewegung. Außerdem kann weder mit Magie eine deiner Bewegungsraten eingeschränkt werden, noch kannst du magisch gelähmt oder festgesetzt werden."
  },
  {
    "id": "2024:ring-der-drei-wuensche",
    "slug": "ring-der-drei-wuensche",
    "source": "srd521",
    "edition": "2024",
    "name": "Ring der Drei Wünsche",
    "category": "ring",
    "rarity": "legendary",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 3,
      "recharge": null,
      "start": "full"
    },
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Wunsch",
          "effect": {
            "kind": "spell",
            "spell": "Wunsch"
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Ring trägst, kannst du eine seiner drei Ladungen verbrauchen, um den Zauber Wunsch damit zu wirken. Hast du die letzte Ladung verbraucht, so wird der Ring nichtmagisch."
  },
  {
    "id": "2024:ring-der-dschinni-beschwoerung",
    "slug": "ring-der-dschinni-beschwoerung",
    "source": "srd521",
    "edition": "2024",
    "name": "Ring der Dschinni-Beschwörung",
    "category": "ring",
    "rarity": "legendary",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Beschwören",
          "effect": {
            "kind": "actions",
            "actions": [
              {
                "kind": "summon",
                "creatures": [
                  "Dschinni"
                ],
                "count": 1,
                "exclusive": true
              },
              {
                "kind": "effect",
                "targets": {
                  "allies": 1,
                  "perSlotAbove": 0,
                  "self": true
                },
                "duration": {
                  "concentration": true,
                  "rounds": null
                },
                "changes": []
              }
            ]
          },
          "cost": {
            "kind": "free"
          },
          "uses": {
            "count": 1,
            "recharge": "dawn"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Ring trägst, kannst du eine magische Aktion ausführen, um einen bestimmten Dschinni von der Elementarebene der Luft herbeizurufen. Der Dschinni erscheint in einem freien Bereich deiner Wahl im Abstand von bis zu 36 Metern von dir. Er bleibt, bis eine Stunde vergangen ist, bis seine Trefferpunkte auf 0 sinken oder deine Konzentration unterbrochen wird.\n\nDer beschworene Dschinni ist dir und deinen Verbündeten gegenüber freundlich gesinnt und gehorcht deinen Befehlen. Wenn du keine Befehle erteilst, verteidigt sich der Dschinni gegen Angreifer, führt aber keine anderen Aktionen aus.\n\nNachdem der Dschinni verschwunden ist, kann er 24 Stunden lang nicht erneut gerufen werden. Wenn der Dschinni stirbt, wird der Ring nichtmagisch.\n\nRinge der Dschinni-Beschwörung werden oft vom Dschinni geschaffen, den sie herbeirufen, und Sterblichen als Zeichen von Freundschaft oder Wertschätzung überreicht."
  },
  {
    "id": "2024:ring-der-durchsicht",
    "slug": "ring-der-durchsicht",
    "source": "srd521",
    "edition": "2024",
    "name": "Ring der Durchsicht",
    "category": "ring",
    "rarity": "rare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Durchsicht",
          "effect": {
            "kind": "actions",
            "actions": [
              {
                "kind": "effect",
                "targets": {
                  "allies": 1,
                  "perSlotAbove": 0,
                  "self": true
                },
                "duration": {
                  "concentration": false,
                  "rounds": 10
                },
                "changes": []
              }
            ]
          },
          "cost": {
            "kind": "free"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Ring trägst, kannst du eine magische Aktion ausführen, um eine Minute lang Durchsicht mit einer Reichweite von neun Metern zu erhalten. Für dich wirken feste Gegenstände innerhalb dieses Radius durchsichtig, und Licht kann durch sie hindurchdringen. Die Durchsicht durchdringt 30 Zentimeter Stein, 2,5 Zentimeter gewöhnliches Metall oder einen Meter Holz oder Erde. Dickere Substanzen oder auch eine dünne Bleischicht blockieren die Sicht.\n\nWann immer du den Ring erneut verwendest, ehe du eine lange Rast abgeschlossen hast, musst du einen SG-15-Konstitutionsrettungswurf bestehen, oder du erhältst eine Erschöpfungsstufe."
  },
  {
    "id": "2024:ring-der-elementar-herrschaft",
    "slug": "ring-der-elementar-herrschaft",
    "source": "srd521",
    "edition": "2024",
    "name": "Ring der Elementar-Herrschaft",
    "category": "ring",
    "rarity": "legendary",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 5,
      "recharge": {
        "on": "dawn",
        "amount": {
          "dice": "1W4+1"
        }
      },
      "start": "full"
    },
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": [
        {
          "name": "Erde",
          "passive": [
            {
              "change": {
                "kind": "damageDefense",
                "defense": "resistance",
                "damageType": "acid"
              }
            }
          ],
          "powers": [
            {
              "name": "Erdbeben",
              "effect": {
                "kind": "spell",
                "spell": "Erdbeben",
                "saveDc": 18
              },
              "cost": {
                "kind": "charges",
                "amount": 5
              }
            },
            {
              "name": "Stein formen",
              "effect": {
                "kind": "spell",
                "spell": "Stein formen",
                "saveDc": 18
              },
              "cost": {
                "kind": "charges",
                "amount": 2
              }
            },
            {
              "name": "Steinhaut",
              "effect": {
                "kind": "spell",
                "spell": "Steinhaut",
                "saveDc": 18
              },
              "cost": {
                "kind": "charges",
                "amount": 3
              }
            },
            {
              "name": "Steinwand",
              "effect": {
                "kind": "spell",
                "spell": "Steinwand",
                "saveDc": 18
              },
              "cost": {
                "kind": "charges",
                "amount": 3
              }
            }
          ]
        },
        {
          "name": "Feuer",
          "passive": [
            {
              "change": {
                "kind": "damageDefense",
                "defense": "immunity",
                "damageType": "fire"
              }
            }
          ],
          "powers": [
            {
              "name": "Brennende Hände",
              "effect": {
                "kind": "spell",
                "spell": "Brennende Hände",
                "saveDc": 18
              },
              "cost": {
                "kind": "charges",
                "amount": 1
              }
            },
            {
              "name": "Feuerball",
              "effect": {
                "kind": "spell",
                "spell": "Feuerball",
                "saveDc": 18
              },
              "cost": {
                "kind": "charges",
                "amount": 2
              }
            },
            {
              "name": "Feuersturm",
              "effect": {
                "kind": "spell",
                "spell": "Feuersturm",
                "saveDc": 18
              },
              "cost": {
                "kind": "charges",
                "amount": 4
              }
            },
            {
              "name": "Feuerwand",
              "effect": {
                "kind": "spell",
                "spell": "Feuerwand",
                "saveDc": 18
              },
              "cost": {
                "kind": "charges",
                "amount": 3
              }
            }
          ]
        },
        {
          "name": "Luft",
          "passive": [
            {
              "change": {
                "kind": "damageDefense",
                "defense": "resistance",
                "damageType": "lightning"
              }
            },
            {
              "change": {
                "kind": "movement",
                "mode": "fly",
                "value": "walking"
              }
            }
          ],
          "powers": [
            {
              "name": "Federfall",
              "effect": {
                "kind": "spell",
                "spell": "Federfall"
              },
              "cost": {
                "kind": "free"
              }
            },
            {
              "name": "Kettenblitz",
              "effect": {
                "kind": "spell",
                "spell": "Kettenblitz",
                "saveDc": 18
              },
              "cost": {
                "kind": "charges",
                "amount": 3
              }
            },
            {
              "name": "Windstoß",
              "effect": {
                "kind": "spell",
                "spell": "Windstoß",
                "saveDc": 18
              },
              "cost": {
                "kind": "charges",
                "amount": 2
              }
            },
            {
              "name": "Windwall",
              "effect": {
                "kind": "spell",
                "spell": "Windwall",
                "saveDc": 18
              },
              "cost": {
                "kind": "charges",
                "amount": 1
              }
            }
          ]
        },
        {
          "name": "Wasser",
          "passive": [
            {
              "change": {
                "kind": "movement",
                "mode": "swim",
                "value": 18
              }
            }
          ],
          "powers": [
            {
              "name": "Eissturm",
              "effect": {
                "kind": "spell",
                "spell": "Eissturm",
                "saveDc": 18
              },
              "cost": {
                "kind": "charges",
                "amount": 2
              }
            },
            {
              "name": "Eiswand",
              "effect": {
                "kind": "spell",
                "spell": "Eiswand",
                "saveDc": 18
              },
              "cost": {
                "kind": "charges",
                "amount": 3
              }
            },
            {
              "name": "Tsunami",
              "effect": {
                "kind": "spell",
                "spell": "Tsunami",
                "saveDc": 18
              },
              "cost": {
                "kind": "charges",
                "amount": 5
              }
            },
            {
              "name": "Wasser erschaffen oder zerstören",
              "effect": {
                "kind": "spell",
                "spell": "Wasser erschaffen oder zerstören",
                "saveDc": 18
              },
              "cost": {
                "kind": "charges",
                "amount": 1
              }
            },
            {
              "name": "Wasserwandeln",
              "effect": {
                "kind": "spell",
                "spell": "Wasserwandeln",
                "saveDc": 18
              },
              "cost": {
                "kind": "charges",
                "amount": 2
              }
            }
          ]
        }
      ]
    },
    "description": "Jeder Ring der Elementar-Herrschaft ist mit einer der vier Elementarebenen verbunden. Der SL wählt die verbundene Ebene aus oder bestimmt sie zufällig. Beispiel: Ein Ring der Luftelementar-Herrschaft ist mit der Elementarebene der Luft verbunden.\n\nJeder Ring der Elementar-Herrschaft hat die folgenden beiden Eigenschaften:\n\n**Elementares Verderben:** Wenn du den Ring trägst, bist du bei Angriffswürfen gegen Elementare im Vorteil, und die Elementare sind bei Angriffswürfen gegen dich im Nachteil.\n\n**Elementarer Zwang:** Wenn du den Ring trägst, kannst du eine magische Aktion ausführen und versuchen, dir einen Elementar im Abstand von bis zu 18 Metern von dir, den du sehen kannst, gefügig zu machen. Der Elementar führt einen SG-18-Weisheitsrettungswurf aus. Misslingt der Wurf, so ist der Elementar bis zum Beginn deines nächsten Zugs bezaubert, und du bestimmst seine Bewegung und seine Aktion im nächsten Zug.\n\n**Elementarer Fokus:** Wenn du den Ring trägst, profitierst du von zusätzlichen Eigenschaften je nach Elementarebene, die mit dem Ring verbunden ist:\n\n**Erde:** Du beherrscht Terral und bist gegen Säureschaden resistent. Gelände aus Geröll, Steinen oder Erde zählt für dich nicht als schwieriges Gelände. Außerdem kannst du dich durch massive Erde und durch Stein bewegen wie durch schwieriges Gelände. Dabei bringst du das Material, durch das du dich bewegst, nicht in Unordnung.\n\nWenn du deinen Zug in massiver Erde oder in\n\nStein beendest, wirst du in den nächsten freien\n\nBereich verschoben, den du zuletzt besetzt hast.\n\n**Feuer:** Du beherrscht Ignal und bist gegen Feuerschaden immun.\n\n**Luft:** Du beherrscht Aural, bist gegen Blitzschaden resistent, hast eine Flugbewegungsrate in Höhe deiner Bewegungsrate und kannst schweben.\n\n**Wasser:** Du beherrscht Aqual, hast eine Schwimmbewegungsrate von 18 Metern und kannst unter Wasser atmen.\n\n**Zauberwirken:** Der Ring hat fünf Ladungen und erhält täglich im Morgengrauen 1W4+1 verbrauchte Ladungen zurück. Wenn du diesen Ring trägst, kannst du einen Zauber damit wirken. Wähle den Zauber aus der Liste verfügbarer Zauber je nach Elementarebene aus, mit welcher der Ring verbunden ist, wie in der nachfolgenden Tabelle dargestellt. In der Tabelle ist angegeben, wie viele Ladungen du verbrauchen musst, um den Zauber zu wirken. Der Zauber hat den Rettungswurf-SG 18.\n\n| Ebene | Zauber (Ladungen) |\n| --- | --- |\n| Erde | Erdbeben (5 Ladungen), Stein formen (2 Ladungen), Steinhaut (3 Ladungen), Steinwand (3 Ladungen) |\n| Feuer | Brennende Hände (1 Ladung), Feuerball (2 Ladungen), Feuersturm (4 Ladungen), Feuerwand (3 Ladungen) |\n| Luft | Federfall (0 Ladungen), Kettenblitz (3 Ladungen), Windstoß (2 Ladungen), Windwall (1 Ladung) |\n| Wasser | Eissturm (2 Ladungen), Eiswand (3 Ladungen), Tsunami (5 Ladungen), Wasser erschaffen oder zerstören (1 Ladung), Wasserwandeln (2 Ladungen) |"
  },
  {
    "id": "2024:ring-der-gedankenabschirmung",
    "slug": "ring-der-gedankenabschirmung",
    "source": "srd521",
    "edition": "2024",
    "name": "Ring der Gedankenabschirmung",
    "category": "ring",
    "rarity": "uncommon",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Ring trägst, bist du gegen Magie immun, die anderen Kreaturen ermöglicht, deine Gedanken zu lesen, zu erkennen, ob du die Wahrheit sagst, oder deine Gesinnung oder deinen Kreaturentyp zu erfahren. Kreaturen können nur telepathisch mit dir kommunizieren, wenn du es erlaubst.\n\nDu kannst eine magische Aktion ausführen und bewirken, dass der Ring nicht wahrnehmbar ist, bis du ihn mit einer weiteren magischen Aktion wieder wahrnehmbar machst, bis du ihn entfernst oder bis du stirbst.\n\nWenn du stirbst, während du den Ring trägst, geht deine Seele in den Ring über, sofern sich in diesem noch keine Seele befindet. Deine Seele kann im Ring bleiben oder ins Jenseits reisen. Solange sie sich im Ring befindet, kannst du telepathisch mit jeder Kreatur kommunizieren, die ihn trägt. Der Träger kann diese telepathische Kommunikation nicht unterdrücken."
  },
  {
    "id": "2024:ring-der-regeneration",
    "slug": "ring-der-regeneration",
    "source": "srd521",
    "edition": "2024",
    "name": "Ring der Regeneration",
    "category": "ring",
    "rarity": "veryRare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Heilung",
          "effect": {
            "kind": "actions",
            "actions": [
              {
                "kind": "heal",
                "targets": {
                  "allies": 1,
                  "perSlotAbove": 0,
                  "self": true
                },
                "amount": "entered",
                "roll": {
                  "dice": "1W6"
                }
              }
            ]
          },
          "cost": {
            "kind": "free"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Ring trägst, erhältst du alle zehn Minuten 1W6 Trefferpunkte zurück, sofern du mindestens 1 Trefferpunkt hast. Wenn du einen Körperteil verlierst, lässt der Ring ihn nachwachsen, sodass er nach 1W6+1 Tagen wieder voll einsatzfähig ist, sofern du während der gesamten Zeit mindestens 1 Trefferpunkt hast."
  },
  {
    "id": "2024:ring-der-resistenz",
    "slug": "ring-der-resistenz",
    "source": "srd521",
    "edition": "2024",
    "name": "Ring der Resistenz",
    "category": "ring",
    "rarity": "rare",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": [
        {
          "name": "Blitz",
          "passive": [
            {
              "change": {
                "kind": "damageDefense",
                "defense": "resistance",
                "damageType": "lightning"
              }
            }
          ],
          "powers": []
        },
        {
          "name": "Energie",
          "passive": [
            {
              "change": {
                "kind": "damageDefense",
                "defense": "resistance",
                "damageType": "force"
              }
            }
          ],
          "powers": []
        },
        {
          "name": "Feuer",
          "passive": [
            {
              "change": {
                "kind": "damageDefense",
                "defense": "resistance",
                "damageType": "fire"
              }
            }
          ],
          "powers": []
        },
        {
          "name": "Gift",
          "passive": [
            {
              "change": {
                "kind": "damageDefense",
                "defense": "resistance",
                "damageType": "poison"
              }
            }
          ],
          "powers": []
        },
        {
          "name": "Gleißend",
          "passive": [
            {
              "change": {
                "kind": "damageDefense",
                "defense": "resistance",
                "damageType": "radiant"
              }
            }
          ],
          "powers": []
        },
        {
          "name": "Kälte",
          "passive": [
            {
              "change": {
                "kind": "damageDefense",
                "defense": "resistance",
                "damageType": "cold"
              }
            }
          ],
          "powers": []
        },
        {
          "name": "Nekrotisch",
          "passive": [
            {
              "change": {
                "kind": "damageDefense",
                "defense": "resistance",
                "damageType": "necrotic"
              }
            }
          ],
          "powers": []
        },
        {
          "name": "Psychisch",
          "passive": [
            {
              "change": {
                "kind": "damageDefense",
                "defense": "resistance",
                "damageType": "psychic"
              }
            }
          ],
          "powers": []
        },
        {
          "name": "Säure",
          "passive": [
            {
              "change": {
                "kind": "damageDefense",
                "defense": "resistance",
                "damageType": "acid"
              }
            }
          ],
          "powers": []
        },
        {
          "name": "Schall",
          "passive": [
            {
              "change": {
                "kind": "damageDefense",
                "defense": "resistance",
                "damageType": "thunder"
              }
            }
          ],
          "powers": []
        }
      ]
    },
    "description": "Wenn du diesen Ring trägst, bist du gegen eine Schadensart resistent. Der Edelstein am Ring (vom SL ausgewählt oder durch Würfeln anhand der folgenden Tabelle zufällig bestimmt) gibt die Schadensart an.\n\n| 1W10 | Schadensart | Edelstein |\n| --- | --- | --- |\n| 1 | Blitz | Citrin |\n| 2 | Energie | Saphir |\n| 3 | Feuer | Granat |\n| 4 | Gift | Amethyst |\n| 5 | Gleißend | Topas |\n| 6 | Kälte | Turmalin |\n| 7 | Nekrotisch | Gagat |\n| 8 | Psychisch | Jade |\n| 9 | Säure | Perle |\n| 10 | Schall | Spinell |"
  },
  {
    "id": "2024:ring-der-sternschnuppen",
    "slug": "ring-der-sternschnuppen",
    "source": "srd521",
    "edition": "2024",
    "name": "Ring der Sternschnuppen",
    "category": "ring",
    "rarity": "veryRare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 6,
      "recharge": {
        "on": "dawn",
        "amount": {
          "dice": "1W6"
        }
      },
      "start": "full"
    },
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Tanzende Lichter",
          "effect": {
            "kind": "spell",
            "spell": "Tanzende Lichter"
          },
          "cost": {
            "kind": "free"
          }
        },
        {
          "name": "Leicht",
          "effect": {
            "kind": "spell",
            "spell": "Leicht"
          },
          "cost": {
            "kind": "free"
          }
        },
        {
          "name": "Feenfeuer",
          "effect": {
            "kind": "spell",
            "spell": "Feenfeuer"
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        },
        {
          "name": "Kugelblitz",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "charges",
            "amount": 2
          }
        },
        {
          "name": "Sternschnuppen",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "chosenCharges",
            "min": 1,
            "max": 3
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Du kannst den Zauber Licht oder den Zauber Tanzende Lichter mit dem Ring wirken.\n\nDer Ring hat sechs Ladungen und erhält täglich im Morgengrauen 1W6 verbrauchte Ladungen zurück. Du kannst seine Ladungen verbrauchen, um die folgenden Eigenschaften zu verwenden:\n\n**Feenfeuer:** Du kannst eine Ladung verbrauchen, um den Zauber Feenfeuer mit dem Ring zu wirken.\n\n**Kugelblitze:** Du kannst als magische Aktion zwei Ladungen verbrauchen, um bis zu vier Kugelblitze mit einem Durchmesser von einem Meter mit dem Ring zu wirken.\n\nJeder Kugelblitz erscheint in einem freien Bereich im Abstand von bis zu 36 Metern von dir, den du sehen kannst. Die Kugelblitze bleiben bestehen, bis eine Minute vergangen ist oder deine Konzentration unterbrochen wird. Jeder Kugelblitz spendet in einem Radius von neun Metern dämmriges Licht.\n\nAls Bonusaktion kannst du jeden Kugelblitz bis zu neun Meter weit bewegen. Die Kugelblitze können sich jedoch nicht weiter als 36 Meter von dir entfernen. Wenn ein Kugelblitz sich einer anderen Kreatur als dir, die sich nicht hinter vollständiger Deckung befindet, erstmals auf bis zu 1,5 Meter nähert, entlädt er seine Blitzenergie auf die Kreatur und verschwindet dann. Die Kreatur führt einen SG-15-Geschicklichkeitsrettungswurf aus. Misslingt der Wurf, so erleidet die Kreatur Blitzschaden je nach Anzahl der erzeugten Kugelblitze, wie in der nachstehenden Tabelle dargestellt. Bei einem erfolgreichen Rettungswurf erleidet die Kreatur halb so viel Schaden.\n\n| Anzahl der Kugelblitze | Blitzschaden | Anzahl der Kugelblitze | Blitzschaden |\n| --- | --- | --- | --- |\n| 1 | 4W12 | 3 | 2W6 |\n| 2 | 5W4 | 4 | 2W4 |\n\n**Sternschnuppen:** Du kannst als magische Aktion eine bis drei Ladungen verbrauchen.\n\nFür jede verbrauchte Ladung verschießt der Ring einen Lichtfunken an einen Punkt im Abstand von bis zu 18 Metern von dir, den du sehen kannst.\n\nAuf jede Kreatur innerhalb eines Würfels mit einer Kantenlänge von 4,5 Metern, der von diesem Punkt ausgeht, regnen Funken herab, und die Kreaturen führen einen SG-15-Geschicklichkeitsrettungswurf aus. Misslingt der Wurf, so erleidet die jeweilige Kreatur 5W4 gleißenden Schaden, anderenfalls die Hälfte."
  },
  {
    "id": "2024:ring-der-telekinese",
    "slug": "ring-der-telekinese",
    "source": "srd521",
    "edition": "2024",
    "name": "Ring der Telekinese",
    "category": "ring",
    "rarity": "veryRare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Telekinese",
          "effect": {
            "kind": "spell",
            "spell": "Telekinese"
          },
          "cost": {
            "kind": "free"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Ring trägst, kannst du Telekinese mit ihm wirken."
  },
  {
    "id": "2024:ring-der-unsichtbarkeit",
    "slug": "ring-der-unsichtbarkeit",
    "source": "srd521",
    "edition": "2024",
    "name": "Ring der Unsichtbarkeit",
    "category": "ring",
    "rarity": "legendary",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Unsichtbar werden",
          "effect": {
            "kind": "actions",
            "actions": [
              {
                "kind": "effect",
                "targets": {
                  "allies": 1,
                  "perSlotAbove": 0,
                  "self": true
                },
                "duration": {
                  "concentration": false,
                  "rounds": null
                },
                "changes": [],
                "condition": "invisible"
              }
            ]
          },
          "cost": {
            "kind": "free"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Ring trägst, kannst du eine magische Aktion ausführen, um dich selbst unsichtbar zu machen. Du bleibst unsichtbar, bis der Ring entfernt wird oder du eine Bonusaktion ausführst, um wieder sichtbar zu werden."
  },
  {
    "id": "2024:ring-der-waerme",
    "slug": "ring-der-waerme",
    "source": "srd521",
    "edition": "2024",
    "name": "Ring der Wärme",
    "category": "ring",
    "rarity": "uncommon",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Ring trägst und Kälteschaden erleidest, verringert der Ring diesen Schaden um 2W8.\n\nAußerdem erleidest du mit allem, was du trägst und hältst, durch Temperaturen von −18 Grad Celsius und darunter keinen Schaden, wenn du den Ring trägst."
  },
  {
    "id": "2024:ring-des-ausweichens",
    "slug": "ring-des-ausweichens",
    "source": "srd521",
    "edition": "2024",
    "name": "Ring des Ausweichens",
    "category": "ring",
    "rarity": "rare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 3,
      "recharge": {
        "on": "dawn",
        "amount": {
          "dice": "1W3"
        }
      },
      "start": "full"
    },
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Rettungswurf bestehen",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieser Ring hat drei Ladungen und erhält täglich im Morgengrauen 1W3 verbrauchte Ladungen zurück. Wenn du den Ring trägst und bei einem Geschicklichkeitsrettungswurf scheiterst, kannst du eine Reaktion ausführen und eine Ladung verbrauchen, um den Rettungswurf stattdessen zu bestehen."
  },
  {
    "id": "2024:ring-des-federfalls",
    "slug": "ring-des-federfalls",
    "source": "srd521",
    "edition": "2024",
    "name": "Ring des Federfalls",
    "category": "ring",
    "rarity": "rare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du fällst, während du diesen Ring trägst, sinkst du mit einer Geschwindigkeit von 18 Metern pro Runde und erleidest keinen Fallschaden."
  },
  {
    "id": "2024:ring-des-schutzes",
    "slug": "ring-des-schutzes",
    "source": "srd521",
    "edition": "2024",
    "name": "Ring des Schutzes",
    "category": "ring",
    "rarity": "rare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "stat",
            "stat": "armorClass",
            "operation": "add",
            "value": 1
          }
        },
        {
          "change": {
            "kind": "d20Bonus",
            "scope": {
              "test": "savingThrow"
            },
            "amount": 1
          }
        }
      ],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Ring trägst, erhältst du einen Bonus von +1 auf deine Rüstungsklasse und auf deine Rettungswürfe."
  },
  {
    "id": "2024:ring-des-schwimmens",
    "slug": "ring-des-schwimmens",
    "source": "srd521",
    "edition": "2024",
    "name": "Ring des Schwimmens",
    "category": "ring",
    "rarity": "uncommon",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "movement",
            "mode": "swim",
            "value": 12
          }
        }
      ],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Ring trägst, hast du eine Schwimmbewegungsrate von zwölf Metern."
  },
  {
    "id": "2024:ring-des-springens",
    "slug": "ring-des-springens",
    "source": "srd521",
    "edition": "2024",
    "name": "Ring des Springens",
    "category": "ring",
    "rarity": "uncommon",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Sprung",
          "effect": {
            "kind": "spell",
            "spell": "Sprung"
          },
          "cost": {
            "kind": "free"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Ring trägst, kannst du den Zauber Springen damit wirken, jedoch nur auf dich selbst."
  },
  {
    "id": "2024:ring-des-tierumgangs",
    "slug": "ring-des-tierumgangs",
    "source": "srd521",
    "edition": "2024",
    "name": "Ring des Tierumgangs",
    "category": "ring",
    "rarity": "rare",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 3,
      "recharge": {
        "on": "dawn",
        "amount": {
          "dice": "1W3"
        }
      },
      "start": "full"
    },
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Furcht",
          "effect": {
            "kind": "spell",
            "spell": "Furcht",
            "saveDc": 13
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        },
        {
          "name": "Mit Tieren sprechen",
          "effect": {
            "kind": "spell",
            "spell": "Mit Tieren sprechen"
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        },
        {
          "name": "Tierfreundschaft",
          "effect": {
            "kind": "spell",
            "spell": "Tierfreundschaft",
            "saveDc": 13
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieser Ring hat drei Ladungen und erhält täglich im Morgengrauen 1W3 verbrauchte Ladungen zurück. Wenn du den Ring trägst, kannst du eine Ladung verbrauchen, um einen der folgenden Zauber (Rettungswurf-SG 13) damit zu wirken:\n\n- Tierfreundschaft\n- Furcht (wirkt nur auf Tiere)\n- Mit Tieren sprechen"
  },
  {
    "id": "2024:ring-des-wasserwandelns",
    "slug": "ring-des-wasserwandelns",
    "source": "srd521",
    "edition": "2024",
    "name": "Ring des Wasserwandelns",
    "category": "ring",
    "rarity": "uncommon",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Wasserwandeln",
          "effect": {
            "kind": "spell",
            "spell": "Wasserwandeln"
          },
          "cost": {
            "kind": "free"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Ring trägst, kannst du damit Wasserwandeln auf dich selbst wirken."
  },
  {
    "id": "2024:ring-des-widders",
    "slug": "ring-des-widders",
    "source": "srd521",
    "edition": "2024",
    "name": "Ring des Widders",
    "category": "ring",
    "rarity": "rare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 3,
      "recharge": {
        "on": "dawn",
        "amount": {
          "dice": "1W3"
        }
      },
      "start": "full"
    },
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Widderkopf",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "chosenCharges",
            "min": 1,
            "max": 3
          }
        },
        {
          "name": "Gegenstand zerstören",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "chosenCharges",
            "min": 1,
            "max": 3
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieser Ring hat drei Ladungen und erhält täglich im Morgengrauen 1W3 verbrauchte Ladungen zurück. Wenn du diesen Ring trägst, kannst du eine magische Aktion ausführen und bis zu drei Ladungen verbrauchen, um einen Fernkampf-Zauberangriff gegen eine Kreatur im Abstand von bis zu 18 Metern von dir auszuführen, die du sehen kannst. Der Ring erzeugt einen geisterhaften Widderkopf, der einen Angriffswurf mit einem Bonus von +7 ausführt. Bei einem Treffer erleidet das Ziel für jede verbrauchte Ladung 2W10 Energieschaden und wird 1,5 Meter weit von dir weggestoßen.\n\nAlternativ kannst du als magische Aktion bis zu drei Ladungen des Rings verbrauchen und versuchen, einen nichtmagischen Gegenstand im Abstand von bis zu 18 Metern von dir zu zerstören, den du sehen kannst und der weder getragen noch gehalten wird. Der Ring führt für jede verbrauchte Ladung einen Stärkewurf mit einem Bonus von +5 aus."
  },
  {
    "id": "2024:ring-des-zauberspeichers",
    "slug": "ring-des-zauberspeichers",
    "source": "srd521",
    "edition": "2024",
    "name": "Ring des Zauberspeichers",
    "category": "ring",
    "rarity": "rare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieser Ring speichert Zauber, die in ihn gewirkt werden, bis der eingestimmte Träger des Rings sie verwendet. Der Ring kann Zauber von bis zu fünf Zaubergraden aufnehmen. Wenn er gefunden wird, enthält er 1W6-1 Zaubergrade in Form von Zaubern, die der SL bestimmt.\n\nJede Kreatur kann einen Zauber des 1. bis 5. Grades in den Ring wirken. Dazu muss sie den Ring berühren, während sie den Zauber wirkt.\n\nDer Zauber hat dann keinen Effekt, sondern wird im Ring gespeichert. Wenn der Ring den Zauber nicht aufnehmen kann, ist der Zauber vergeudet. Der beim Wirken verwendete Zaubergrad bestimmt, wie viel Platz der Zauber im Ring verbraucht.\n\nWenn du diesen Ring trägst, kannst du einen beliebigen der darin gespeicherten Zauber wirken. Der Zauber verwendet den Zaubergrad, den Zauberrettungswurf-SG, den Zauberangriffsbonus und das Attribut zum Zauberwirken des ursprünglichen Zauberwirkers, wird aber in jeder anderen Form behandelt, als hättest du ihn gewirkt. Der aus dem Ring gewirkte Zauber ist dann nicht mehr im Ring gespeichert und gibt seinen Platz frei."
  },
  {
    "id": "2024:ring-des-zauberwendens",
    "slug": "ring-des-zauberwendens",
    "source": "srd521",
    "edition": "2024",
    "name": "Ring des Zauberwendens",
    "category": "ring",
    "rarity": "legendary",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "rollMode",
            "scope": {
              "test": "savingThrow",
              "against": "spells"
            },
            "mode": "advantage"
          }
        }
      ],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Ring trägst, bist du bei Rettungswürfen gegen Zauber im Vorteil.\n\nBestehst du einen Rettungswurf gegen Zauber des höchstens 7. Grades, so hat der Zauber keinen Effekt auf dich. Wenn mit diesem Zauber nur auf dich gezielt wurde und er keinen Wirkungsbereich hat, kannst du eine Reaktion ausführen, um den Zauber auf seinen Zauberwirker zurückzulenken. Der Zauberwirker muss einen Rettungswurf gegen den Zauber ausführen und dabei seinen eigenen Zauberrettungswurf-SG verwenden."
  },
  {
    "id": "2024:ringpanzer",
    "slug": "ringpanzer",
    "source": "srd521",
    "edition": "2024",
    "name": "Ringpanzer",
    "category": "armor",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 30,
      "coin": "gp"
    },
    "weight": 20,
    "bundle": 1,
    "weapon": null,
    "armor": {
      "type": "heavy",
      "armorClass": 14,
      "strength": null,
      "stealthDisadvantage": true
    },
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": ""
  },
  {
    "id": "2024:ritterruestung",
    "slug": "ritterruestung",
    "source": "srd521",
    "edition": "2024",
    "name": "Ritterrüstung",
    "category": "armor",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 1500,
      "coin": "gp"
    },
    "weight": 32.5,
    "bundle": 1,
    "weapon": null,
    "armor": {
      "type": "heavy",
      "armorClass": 18,
      "strength": 15,
      "stealthDisadvantage": true
    },
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": ""
  },
  {
    "id": "2024:ritterruestung-der-koerperlosigkeit",
    "slug": "ritterruestung-der-koerperlosigkeit",
    "source": "srd521",
    "edition": "2024",
    "name": "Ritterrüstung der Körperlosigkeit",
    "category": "armor",
    "rarity": "legendary",
    "variant": "Plattenpanzer oder Ritterrüstung",
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": 32.5,
    "weapon": null,
    "armor": {
      "type": "heavy",
      "armorClass": 18,
      "strength": 15,
      "stealthDisadvantage": true
    },
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Ätherisch werden",
          "effect": {
            "kind": "actions",
            "actions": [
              {
                "kind": "effect",
                "targets": {
                  "allies": 1,
                  "perSlotAbove": 0,
                  "self": true
                },
                "duration": {
                  "concentration": false,
                  "rounds": null,
                  "endsOnRest": "longRest"
                },
                "changes": []
              }
            ]
          },
          "cost": {
            "kind": "free"
          },
          "uses": {
            "count": 1,
            "recharge": "dawn"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diese Rüstung trägst, kannst du eine magische Aktion ausführen und ein Befehlswort aussprechen, um den Effekt des Zaubers Körperlosigkeit zu erhalten. The Zauber endet sofort, wenn du die Rüstung ablegst oder eine magische Aktion ausführst, um das Befehlswort zu wiederholen. Diese Eigenschaft der Rüstung kann erst ab dem nächsten Morgengrauen erneut verwendet werden."
  },
  {
    "id": "2024:robe",
    "slug": "robe",
    "source": "srd521",
    "edition": "2024",
    "name": "Robe",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 1,
      "coin": "gp"
    },
    "weight": 2,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Eine Robe hat eine berufliche oder zeremonielle Bedeutung. Manche Veranstaltungen und Orte können nur in Roben von bestimmter Farbe oder mit bestimmten Symbolen besucht werden."
  },
  {
    "id": "2024:robe-der-augen",
    "slug": "robe-der-augen",
    "source": "srd521",
    "edition": "2024",
    "name": "Robe der Augen",
    "category": "wondrous",
    "rarity": "rare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "rollMode",
            "scope": {
              "test": "abilityCheck",
              "skill": "perception",
              "against": "sight"
            },
            "mode": "advantage"
          }
        },
        {
          "change": {
            "kind": "sense",
            "sense": "darkvision",
            "value": 36
          }
        },
        {
          "change": {
            "kind": "sense",
            "sense": "truesight",
            "value": 36
          }
        }
      ],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Diese Robe ist mit augenartigen Mustern verziert. Wenn du diese Robe trägst, erhältst du die folgenden Vorzüge:\n\n**Rundumsicht:** Du bist bei Weisheitswürfen (Wahrnehmung) im Vorteil, die Sicht erfordern.\n\n**Spezialsinne:** Du hast Dunkelsicht und Wahrer Blick, jeweils mit einer Reichweite von 36 Metern.\n\n**Nachteile:** Wird der Zauber Licht auf die Robe gewirkt oder der Zauber Tageslicht im Abstand von bis zu 1,5 Metern von der Robe gewirkt, so bist du eine Minute lang blind. Am Ende jedes deiner Züge führst du einen Konstitutionsrettungswurf (SG 11 bei Licht, SG 15 bei Tageslicht) aus. Bei einem Erfolg endet die Blindheit bei dir."
  },
  {
    "id": "2024:robe-der-erzmagier",
    "slug": "robe-der-erzmagier",
    "source": "srd521",
    "edition": "2024",
    "name": "Robe der Erzmagier",
    "category": "wondrous",
    "rarity": "legendary",
    "variant": null,
    "attunement": true,
    "attunementRequirement": "durch einen Hexenmeister, Magier oder Zauberer",
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "stat",
            "stat": "spellSaveDc",
            "operation": "add",
            "value": 2
          }
        },
        {
          "change": {
            "kind": "stat",
            "stat": "spellAttackBonus",
            "operation": "add",
            "value": 2
          }
        },
        {
          "change": {
            "kind": "rollMode",
            "scope": {
              "test": "savingThrow",
              "against": "magic"
            },
            "mode": "advantage"
          }
        },
        {
          "change": {
            "kind": "armorClassFormula",
            "formula": {
              "name": "Robe der Erzmagier",
              "base": 15,
              "abilities": [
                "dexterity"
              ]
            }
          },
          "when": "noArmor"
        }
      ],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieses elegante Gewand ist aus exquisitem Stoff gefertigt und mit Runen verziert.\n\nWenn du die Robe trägst, erhältst du folgende Vorzüge:\n\n**Kriegsmagier:** Dein Zauberrettungswurf-SG und dein Zauberangriffsbonus werden jeweils um 2 erhöht.\n\n**Magieresistenz:** Du bist bei Rettungswürfen gegen Zauber und andere magische Effekte im Vorteil.\n\n**Rüstung:** Wenn du keine Rüstung trägst, beträgt deine Basis-Rüstungsklasse 15 plus deinen Geschicklichkeitsmodifikator."
  },
  {
    "id": "2024:robe-der-nuetzlichen-dinge",
    "slug": "robe-der-nuetzlichen-dinge",
    "source": "srd521",
    "edition": "2024",
    "name": "Robe der Nützlichen Dinge",
    "category": "wondrous",
    "rarity": "uncommon",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Diese Robe ist mit Flicken in verschiedenen Formen und Farben bedeckt. Wenn du die Robe trägst, kannst du eine magische Aktion ausführen, um einen der Flicken abzureißen. Dieser wird dann zu dem, was er darstellt (Gegenstand oder Kreatur). Wenn der letzte Flicken entfernt wurde, ist die Robe ein gewöhnliches Kleidungsstück.\n\nDie Robe hat jeweils zwei der folgenden Flicken:\n\n- Blendlaterne (gefüllt und angezündet)\n- Dolch\n- Sack\n- Seil (aufgeschossen)\n- Spiegel\n- Stange\n\nAußerdem hat die Robe noch 4W4 weitere Flicken. Der SL wählt sie aus oder bestimmt sie zufällig, indem er anhand der folgenden Tabelle würfelt:\n\n| 1W100 | Flicken |\n| --- | --- |\n| 1–8 | Beutel mit 100 GM |\n| 9–15 | Silberne Truhe (30 Zentimeter lang, 15 Zentimeter breit und hoch) im Wert von 500 GM |\n| 16–22 | Eisentür (bis zu drei Meter hoch und breit, auf einer Seite deiner Wahl verriegelt), die du in eine Öffnung in Reichweite stellen kannst – sie passt sich von selbst an die Öffnung an und befestigt sich dort |\n| 23–30 | 10 Edelsteine im Wert von jeweils 100 GM |\n| 31–44 | Holzleiter (sieben Meter lang) |\n| 45–51 | Reitpferd mit Sattel |\n| 52–59 | Offene Grube (Würfel mit drei Metern Kantenlänge), die du im Abstand von bis zu drei Metern von dir auf dem Boden platzieren kannst |\n| 60–68 | 4 Heiltränke |\n| 69–75 | Ruderboot (3,6 Meter lang) |\n| 76–83 | Zauberschriftrolle mit einem Zauber des 1., 2. oder 3. Grades (nach deiner Wahl) |\n| 84–90 | 2 Doggen |\n| 91–96 | Fenster (0,6 Meter mal 1,2 Meter, bis zu 0,6 Meter dick), das du an einer senkrechen Oberfläche in Reichweite platzieren kannst |\n| 97–100 | Tragbarer Rammbock |"
  },
  {
    "id": "2024:robe-der-schillernden-farben",
    "slug": "robe-der-schillernden-farben",
    "source": "srd521",
    "edition": "2024",
    "name": "Robe der Schillernden Farben",
    "category": "wondrous",
    "rarity": "veryRare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 3,
      "recharge": {
        "on": "dawn",
        "amount": {
          "dice": "1W3"
        }
      },
      "start": "full"
    },
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Schillern",
          "effect": {
            "kind": "actions",
            "actions": [
              {
                "kind": "effect",
                "targets": {
                  "allies": 1,
                  "perSlotAbove": 0,
                  "self": true
                },
                "duration": {
                  "concentration": false,
                  "rounds": 1
                },
                "changes": []
              }
            ]
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Diese Robe hat drei Ladungen und erhält täglich im Morgengrauen 1W3 verbrauchte Ladungen zurück. Wenn du sie trägst, kannst du eine magische Aktion ausführen und eine Ladung verbrauchen. Daraufhin zeigt die Robe bis zum Ende deines nächsten Zugs ein wechselndes Muster aus schillernden Farben. Während dieser Dauer spendet die Robe in einem Radius von neun Metern helles Licht und in einem Radius von weiteren neun Metern dämmriges Licht. Kreaturen, die dich sehen können, sind bei Angriffswürfen gegen dich im Nachteil.\n\nJede Kreatur im hellen Licht, die dich sehen kann, wenn der Effekt der Robe aktiviert wird, muss einen SG-15-Weisheitsrettungswurf bestehen, oder sie ist betäubt, bis der Effekt endet."
  },
  {
    "id": "2024:robe-der-sterne",
    "slug": "robe-der-sterne",
    "source": "srd521",
    "edition": "2024",
    "name": "Robe der Sterne",
    "category": "wondrous",
    "rarity": "veryRare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 6,
      "recharge": {
        "on": "dawn",
        "amount": {
          "dice": "1W6"
        }
      },
      "start": "full"
    },
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "d20Bonus",
            "scope": {
              "test": "savingThrow"
            },
            "amount": 1
          }
        }
      ],
      "powers": [
        {
          "name": "Magisches Geschoss",
          "effect": {
            "kind": "spell",
            "spell": "Magisches Geschoss",
            "level": 5
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Diese schwarze oder dunkelblaue Robe ist mit kleinen weißen oder silbernen Sternen bestickt. Wenn du sie trägst, erhältst du einen Bonus von +1 auf deine Rettungswürfe.\n\nSechs Sterne im oberen Bereich der Vorderseite sind besonders groß. Wenn du die Robe trägst, kannst du eine magische Aktion ausführen und einen dieser Sterne verbrauchen, um den Zauber Magisches Geschoss des 5. Grades zu wirken. In jeder Abenddämmerung erhält die Robe 1W6 verbrauchte Sterne zurück.\n\nWenn du die Robe trägst, kannst du eine magische Aktion ausführen und dich mit allem, was du trägst oder hältst, auf die Astralebene begeben. Du bleibst auf der Astralebene, bis du erneut eine magische Aktion ausführst, um zu deiner Ausgangsebene zurückzukehren. Dort erscheinst du in dem Bereich, in dem du dich zuletzt befunden hast. Falls dieser nicht mehr frei ist, erscheinst du im nächstgelegenen freien Bereich."
  },
  {
    "id": "2024:rucksack",
    "slug": "rucksack",
    "source": "srd521",
    "edition": "2024",
    "name": "Rucksack",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 2,
      "coin": "gp"
    },
    "weight": 2.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": {
      "capacity": 15,
      "weightless": false
    },
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Ein Rucksack fasst bis zu 15 Kilogramm in einem Volumen von 28 Litern. Kann auch als Satteltasche dienen."
  },
  {
    "id": "2024:ruestung-1",
    "slug": "ruestung-1",
    "source": "srd521",
    "edition": "2024",
    "name": "Rüstung +1",
    "category": "armor",
    "rarity": "rare",
    "variant": "beliebige leichte, mittelschwere oder schwere Rüstung",
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": 1,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diese Rüstung trägst, hast du einen Bonus auf deine Rüstungsklasse. Der Bonus wird durch ihre Seltenheit bestimmt."
  },
  {
    "id": "2024:ruestung-2",
    "slug": "ruestung-2",
    "source": "srd521",
    "edition": "2024",
    "name": "Rüstung +2",
    "category": "armor",
    "rarity": "veryRare",
    "variant": "beliebige leichte, mittelschwere oder schwere Rüstung",
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": 2,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diese Rüstung trägst, hast du einen Bonus auf deine Rüstungsklasse. Der Bonus wird durch ihre Seltenheit bestimmt."
  },
  {
    "id": "2024:ruestung-3",
    "slug": "ruestung-3",
    "source": "srd521",
    "edition": "2024",
    "name": "Rüstung +3",
    "category": "armor",
    "rarity": "legendary",
    "variant": "beliebige leichte, mittelschwere oder schwere Rüstung",
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": 3,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diese Rüstung trägst, hast du einen Bonus auf deine Rüstungsklasse. Der Bonus wird durch ihre Seltenheit bestimmt."
  },
  {
    "id": "2024:ruestung-der-resistenz",
    "slug": "ruestung-der-resistenz",
    "source": "srd521",
    "edition": "2024",
    "name": "Rüstung der Resistenz",
    "category": "armor",
    "rarity": "rare",
    "variant": "beliebige leichte, mittelschwere oder schwere Rüstung",
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": [
        {
          "name": "Blitz",
          "passive": [
            {
              "change": {
                "kind": "damageDefense",
                "defense": "resistance",
                "damageType": "lightning"
              }
            }
          ],
          "powers": []
        },
        {
          "name": "Energie",
          "passive": [
            {
              "change": {
                "kind": "damageDefense",
                "defense": "resistance",
                "damageType": "force"
              }
            }
          ],
          "powers": []
        },
        {
          "name": "Feuer",
          "passive": [
            {
              "change": {
                "kind": "damageDefense",
                "defense": "resistance",
                "damageType": "fire"
              }
            }
          ],
          "powers": []
        },
        {
          "name": "Gift",
          "passive": [
            {
              "change": {
                "kind": "damageDefense",
                "defense": "resistance",
                "damageType": "poison"
              }
            }
          ],
          "powers": []
        },
        {
          "name": "Gleißend",
          "passive": [
            {
              "change": {
                "kind": "damageDefense",
                "defense": "resistance",
                "damageType": "radiant"
              }
            }
          ],
          "powers": []
        },
        {
          "name": "Kälte",
          "passive": [
            {
              "change": {
                "kind": "damageDefense",
                "defense": "resistance",
                "damageType": "cold"
              }
            }
          ],
          "powers": []
        },
        {
          "name": "Nekrotisch",
          "passive": [
            {
              "change": {
                "kind": "damageDefense",
                "defense": "resistance",
                "damageType": "necrotic"
              }
            }
          ],
          "powers": []
        },
        {
          "name": "Psychisch",
          "passive": [
            {
              "change": {
                "kind": "damageDefense",
                "defense": "resistance",
                "damageType": "psychic"
              }
            }
          ],
          "powers": []
        },
        {
          "name": "Säure",
          "passive": [
            {
              "change": {
                "kind": "damageDefense",
                "defense": "resistance",
                "damageType": "acid"
              }
            }
          ],
          "powers": []
        },
        {
          "name": "Schall",
          "passive": [
            {
              "change": {
                "kind": "damageDefense",
                "defense": "resistance",
                "damageType": "thunder"
              }
            }
          ],
          "powers": []
        }
      ]
    },
    "description": "Wenn du diese Rüstung trägst, bist du gegen eine Schadensart resistent. Der SL wählt die Schadensart aus oder bestimmt sie zufällig, indem er anhand der folgenden Tabelle würfelt:\n\n| 1W10 | Schadensart | 1W10 | Schadensart |\n| --- | --- | --- | --- |\n| 1 | Blitz | 6 | Kälte |\n| 2 | Energie | 7 | Nekrotisch |\n| 3 | Feuer | 8 | Psychisch |\n| 4 | Gift | 9 | Säure |\n| 5 | Gleißend | 10 | Schall |"
  },
  {
    "id": "2024:ruestung-der-unverwundbarkeit",
    "slug": "ruestung-der-unverwundbarkeit",
    "source": "srd521",
    "edition": "2024",
    "name": "Rüstung der Unverwundbarkeit",
    "category": "armor",
    "rarity": "legendary",
    "variant": "Ritterrüstung",
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": 32.5,
    "weapon": null,
    "armor": {
      "type": "heavy",
      "armorClass": 18,
      "strength": 15,
      "stealthDisadvantage": true
    },
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "damageDefense",
            "defense": "resistance",
            "damageType": "bludgeoning"
          }
        },
        {
          "change": {
            "kind": "damageDefense",
            "defense": "resistance",
            "damageType": "piercing"
          }
        },
        {
          "change": {
            "kind": "damageDefense",
            "defense": "resistance",
            "damageType": "slashing"
          }
        }
      ],
      "powers": [
        {
          "name": "Unverwundbar werden",
          "effect": {
            "kind": "actions",
            "actions": [
              {
                "kind": "effect",
                "targets": {
                  "allies": 1,
                  "perSlotAbove": 0,
                  "self": true
                },
                "duration": {
                  "concentration": false,
                  "rounds": 100
                },
                "changes": [
                  {
                    "kind": "damageDefense",
                    "defense": "immunity",
                    "damageType": "bludgeoning"
                  },
                  {
                    "kind": "damageDefense",
                    "defense": "immunity",
                    "damageType": "piercing"
                  },
                  {
                    "kind": "damageDefense",
                    "defense": "immunity",
                    "damageType": "slashing"
                  }
                ]
              }
            ]
          },
          "cost": {
            "kind": "free"
          },
          "uses": {
            "count": 1,
            "recharge": "dawn"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diese Rüstung trägst, bist du gegen Hieb-, Stich- und Wuchtschaden resistent.\n\n**Metallpanzer:** Du kannst eine magische Aktion ausführen, um gegen Hieb-, Stich- und Wuchtschaden immun zu werden. Die Immunität bleibt bestehen, bis zehn Minuten vergangen sind oder du die Rüstung nicht mehr trägst. Wurde diese Eigenschaft verwendet, so kann sie erst ab dem nächsten Morgengrauen erneut verwendet werden."
  },
  {
    "id": "2024:ruestung-der-verwundbarkeit",
    "slug": "ruestung-der-verwundbarkeit",
    "source": "srd521",
    "edition": "2024",
    "name": "Rüstung der Verwundbarkeit",
    "category": "armor",
    "rarity": "rare",
    "variant": "beliebige leichte, mittelschwere oder schwere Rüstung",
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": [
        {
          "name": "Hieb",
          "passive": [
            {
              "change": {
                "kind": "damageDefense",
                "defense": "resistance",
                "damageType": "slashing"
              }
            }
          ],
          "powers": [
            {
              "name": "Fluch",
              "effect": {
                "kind": "actions",
                "actions": [
                  {
                    "kind": "effect",
                    "targets": {
                      "allies": 1,
                      "perSlotAbove": 0,
                      "self": true
                    },
                    "duration": {
                      "concentration": false,
                      "rounds": null
                    },
                    "changes": [
                      {
                        "kind": "damageDefense",
                        "defense": "vulnerability",
                        "damageType": "piercing"
                      },
                      {
                        "kind": "damageDefense",
                        "defense": "vulnerability",
                        "damageType": "bludgeoning"
                      }
                    ]
                  }
                ]
              },
              "cost": {
                "kind": "free"
              }
            }
          ]
        },
        {
          "name": "Stich",
          "passive": [
            {
              "change": {
                "kind": "damageDefense",
                "defense": "resistance",
                "damageType": "piercing"
              }
            }
          ],
          "powers": [
            {
              "name": "Fluch",
              "effect": {
                "kind": "actions",
                "actions": [
                  {
                    "kind": "effect",
                    "targets": {
                      "allies": 1,
                      "perSlotAbove": 0,
                      "self": true
                    },
                    "duration": {
                      "concentration": false,
                      "rounds": null
                    },
                    "changes": [
                      {
                        "kind": "damageDefense",
                        "defense": "vulnerability",
                        "damageType": "slashing"
                      },
                      {
                        "kind": "damageDefense",
                        "defense": "vulnerability",
                        "damageType": "bludgeoning"
                      }
                    ]
                  }
                ]
              },
              "cost": {
                "kind": "free"
              }
            }
          ]
        },
        {
          "name": "Wucht",
          "passive": [
            {
              "change": {
                "kind": "damageDefense",
                "defense": "resistance",
                "damageType": "bludgeoning"
              }
            }
          ],
          "powers": [
            {
              "name": "Fluch",
              "effect": {
                "kind": "actions",
                "actions": [
                  {
                    "kind": "effect",
                    "targets": {
                      "allies": 1,
                      "perSlotAbove": 0,
                      "self": true
                    },
                    "duration": {
                      "concentration": false,
                      "rounds": null
                    },
                    "changes": [
                      {
                        "kind": "damageDefense",
                        "defense": "vulnerability",
                        "damageType": "slashing"
                      },
                      {
                        "kind": "damageDefense",
                        "defense": "vulnerability",
                        "damageType": "piercing"
                      }
                    ]
                  }
                ]
              },
              "cost": {
                "kind": "free"
              }
            }
          ]
        }
      ]
    },
    "description": "Wenn du diese Rüstung trägst, bist du gegen eine der folgenden Schadensarten resistent: Hieb-, Stich- oder Wuchtschaden. Der SL wählt die Schadensart aus oder bestimmt sie zufällig.\n\n**Fluch:** Diese Rüstung ist verflucht. Dies wird erst offenbar, wenn der Zauber Identifizieren auf sie gewirkt wird oder du dich auf sie einstimmst. Durch Einstimmen auf die Rüstung wirst du verflucht, bis der Zauber Fluch brechen oder ähnliche Magie auf dich gewirkt wird. Das Ablegen der Rüstung beendet den Fluch nicht. Solange du verflucht bist, bist du anfällig für zwei der drei Schadensarten, die mit dieser Rüstung verknüpft sind (nicht für diejenige, gegen die sie resistent macht)."
  },
  {
    "id": "2024:sack",
    "slug": "sack",
    "source": "srd521",
    "edition": "2024",
    "name": "Sack",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 1,
      "coin": "cp"
    },
    "weight": 0.25,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": {
      "capacity": 15,
      "weightless": false
    },
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Ein Sack fasst bis zu 15 Kilogramm in einem Volumen von 28 Litern."
  },
  {
    "id": "2024:saeure",
    "slug": "saeure",
    "source": "srd521",
    "edition": "2024",
    "name": "Säure",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 25,
      "coin": "gp"
    },
    "weight": 0.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Werfen",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "consume"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du die Angriffsaktion ausführst, kannst du einen deiner Angriffe dadurch ersetzen, dass du eine Phiole mit Säure wirfst. Wähle ein Ziel (Kreatur oder Gegenstand) im Abstand von bis zu sechs Metern von dir aus, das du sehen kannst. Das Ziel muss einen Geschicklichkeitsrettungswurf (SG 8 plus dein Geschicklichkeitsmodifikator plus dein Übungsbonus) bestehen, oder es erleidet 2W6 Säureschaden."
  },
  {
    "id": "2024:schale-der-wasserelementar-herrschaft",
    "slug": "schale-der-wasserelementar-herrschaft",
    "source": "srd521",
    "edition": "2024",
    "name": "Schale der Wasserelementar-Herrschaft",
    "category": "wondrous",
    "rarity": "rare",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Beschwören",
          "effect": {
            "kind": "actions",
            "actions": [
              {
                "kind": "summon",
                "creatures": [
                  "Wasserelementar"
                ],
                "count": 1,
                "exclusive": true
              }
            ]
          },
          "cost": {
            "kind": "free"
          },
          "uses": {
            "count": 1,
            "recharge": "dawn"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn diese Schüssel mit Wasser gefüllt ist und du dich im Abstand von bis zu 1,5 Metern davon befindest, kannst du eine magische Aktion ausführen, um einen Wasserelementar herbeizurufen.\n\nDer Elementar erscheint in einem freien Bereich so nahe wie möglich bei der Schüssel. Er versteht deine Sprachen, gehorcht deinen Befehlen und ist bei deinem Initiativewert unmittelbar nach dir am Zug. Der Elementar verschwindet, wenn eine Stunde vergangen ist, er stirbt oder du ihn als Bonusaktion verwirfst. Wurde die Schale verwendet, so kann sie erst ab dem nächsten Morgengrauen erneut auf diese Weise verwendet werden.\n\nDie Schale misst ungefähr 30 Zentimeter im Durchmesser und ist halb so tief. Sie fasst etwa zwölf Liter."
  },
  {
    "id": "2024:schalmei",
    "slug": "schalmei",
    "source": "srd521",
    "edition": "2024",
    "name": "Schalmei",
    "category": "tool",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 2,
      "coin": "gp"
    },
    "weight": 0.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Attribut:** Charisma Gewicht: Variiert\n\n**Verwenden:** Eine bekannte Melodie spielen (SG 10) oder eine Melodie improvisieren (SG 15)\n\n**Varianten:** Dudelsack (30 GM, 3 kg),\n\nFlöte (2 GM, 0,5 kg), Gambe (30 GM, 0,5 kg), Hackbrett (25 GM, 5 kg), Horn (3 GM, 1 kg), Laute (35 GM, 1 kg), Leier (30 GM, 1 kg), Panflöte (12 GM, 1 kg), Schalmei (2 GM, 0,5 kg),\n\nTrommel (6 GM, 1,5 kg)"
  },
  {
    "id": "2024:schaufel",
    "slug": "schaufel",
    "source": "srd521",
    "edition": "2024",
    "name": "Schaufel",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 2,
      "coin": "gp"
    },
    "weight": 2.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Mit der Schaufel kannst du in einer Stunde Arbeit ein Loch von 1,5 Metern Kantenlänge in die Erde (oder vergleichbares Material) graben."
  },
  {
    "id": "2024:schienenpanzer",
    "slug": "schienenpanzer",
    "source": "srd521",
    "edition": "2024",
    "name": "Schienenpanzer",
    "category": "armor",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 200,
      "coin": "gp"
    },
    "weight": 30,
    "bundle": 1,
    "weapon": null,
    "armor": {
      "type": "heavy",
      "armorClass": 17,
      "strength": 15,
      "stealthDisadvantage": true
    },
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": ""
  },
  {
    "id": "2024:schild",
    "slug": "schild",
    "source": "srd521",
    "edition": "2024",
    "name": "Schild",
    "category": "armor",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 10,
      "coin": "gp"
    },
    "weight": 3,
    "bundle": 1,
    "weapon": null,
    "armor": {
      "type": "shield",
      "armorClass": 2,
      "strength": null,
      "stealthDisadvantage": false
    },
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": ""
  },
  {
    "id": "2024:schild-1",
    "slug": "schild-1",
    "source": "srd521",
    "edition": "2024",
    "name": "Schild +1",
    "category": "armor",
    "rarity": "uncommon",
    "variant": "Schild",
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": 3,
    "weapon": null,
    "armor": {
      "type": "shield",
      "armorClass": 2,
      "strength": null,
      "stealthDisadvantage": false
    },
    "container": null,
    "bonus": 1,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Schild hältst, hast du zuzüglich zu dessen normalem Bonus noch einen weiteren Bonus auf deine Rüstungsklasse, die von der Seltenheit des Schildes abhängt."
  },
  {
    "id": "2024:schild-2",
    "slug": "schild-2",
    "source": "srd521",
    "edition": "2024",
    "name": "Schild +2",
    "category": "armor",
    "rarity": "rare",
    "variant": "Schild",
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": 3,
    "weapon": null,
    "armor": {
      "type": "shield",
      "armorClass": 2,
      "strength": null,
      "stealthDisadvantage": false
    },
    "container": null,
    "bonus": 2,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Schild hältst, hast du zuzüglich zu dessen normalem Bonus noch einen weiteren Bonus auf deine Rüstungsklasse, die von der Seltenheit des Schildes abhängt."
  },
  {
    "id": "2024:schild-3",
    "slug": "schild-3",
    "source": "srd521",
    "edition": "2024",
    "name": "Schild +3",
    "category": "armor",
    "rarity": "veryRare",
    "variant": "Schild",
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": 3,
    "weapon": null,
    "armor": {
      "type": "shield",
      "armorClass": 2,
      "strength": null,
      "stealthDisadvantage": false
    },
    "container": null,
    "bonus": 3,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Schild hältst, hast du zuzüglich zu dessen normalem Bonus noch einen weiteren Bonus auf deine Rüstungsklasse, die von der Seltenheit des Schildes abhängt."
  },
  {
    "id": "2024:schild-der-geschossanziehung",
    "slug": "schild-der-geschossanziehung",
    "source": "srd521",
    "edition": "2024",
    "name": "Schild der Geschossanziehung",
    "category": "armor",
    "rarity": "rare",
    "variant": "Schild",
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": 3,
    "weapon": null,
    "armor": {
      "type": "shield",
      "armorClass": 2,
      "strength": null,
      "stealthDisadvantage": false
    },
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Schild hältst, bist du gegen Schaden durch Fernkampfwaffenangriffe resistent.\n\n**Fluch:** Dieser Schild ist verflucht. Durch Einstimmen auf ihn wirst du verflucht, bis der Zauber Fluch brechen oder ähnlicher Magie auf dich gewirkt wird. Das Ablegen des Schildes beendet den Fluch nicht. Wann immer ein Fernkampfwaffenangriff auf eine Kreatur im Abstand von bis zu drei Metern von dir ausgeführt wird, bewirkt der Fluch, dass du stattdessen zum Ziel wirst."
  },
  {
    "id": "2024:schild-des-kavaliers",
    "slug": "schild-des-kavaliers",
    "source": "srd521",
    "edition": "2024",
    "name": "Schild des Kavaliers",
    "category": "armor",
    "rarity": "veryRare",
    "variant": "Schild",
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": 3,
    "weapon": null,
    "armor": {
      "type": "shield",
      "armorClass": 2,
      "strength": null,
      "stealthDisadvantage": false
    },
    "container": null,
    "bonus": 2,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Schützende Barriere",
          "effect": {
            "kind": "actions",
            "actions": [
              {
                "kind": "effect",
                "targets": {
                  "allies": 99,
                  "perSlotAbove": 0
                },
                "duration": {
                  "concentration": true,
                  "rounds": 10
                },
                "changes": []
              }
            ]
          },
          "cost": {
            "kind": "free"
          },
          "uses": {
            "count": 1,
            "recharge": "dawn"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Schild hältst, erhältst du einen Bonus von +2 auf deine Rüstungsklasse. Dieser Bonus des Schildes wirkt zusätzlich zu seinem normalen Bonus auf die RK.\n\nDer Schild hat folgende zusätzliche Eigenschaften, die du verwenden kannst, wenn du ihn hältst:\n\n**Kraftvoller Stoß:** Wenn du die Angriffsaktion ausführst, kannst du einen der Angriffswürfe mit dem Schild gegen ein Ziel im Abstand von bis zu 1,5 Metern von dir ausführen. Wende deinen Übungsbonus und deinen Stärkemodifikator auf den Angriffswurf an. Bei einem Treffer fügt der Schild dem Ziel Energieschaden in Höhe von 2W6+2 plus deinem Stärkemodifikator zu. Wenn das Ziel eine Kreatur ist, kannst du es bis zu drei Meter weit direkt von dir wegstoßen. Wenn die Kreatur höchstens deine Größenkategorie hat, kannst du es außerdem umstoßen, sodass es den Zustand Liegend hat.\n\n**Schützende Barriere:** Wenn du oder ein Verbündeter im Abstand von bis zu 1,5 Metern von dir, den du sehen kannst, Ziel eines Angriffs ist oder einen Rettungswurf gegen einen Wirkungsbereich ausführt, kannst du den Schild verwenden, um eine unbewegliche Ausströmung von 1,5 Metern zu erzeugen, die von dir ausgeht. Wenn die Ausströmung erscheint, werden alle Kreaturen oder Gegenstände, die sich nur teilweise darin befinden, in die nächstgelegenen freien Bereiche außerhalb davon geschoben. Der auslösende Angriff oder Wirkungsbereich hat keinen Effekt auf Kreaturen und Gegenstände innerhalb der Ausströmung.\n\nDiese bleibt bestehen, bis eine Minute vergangen ist oder deine Konzentration unterbrochen wird. Nichts kann in die Ausströmung hinein- oder aus ihr hinausgelangen. Kreaturen und Gegenstände darin können weder durch Angriffe noch durch Effekte von außerhalb Schaden erleiden. Gleichermaßen können Kreaturen in der Ausströmung keinen Schaden außerhalb davon bewirken. Wurde diese Eigenschaft verwendet, so kann sie erst ab dem nächsten Morgengrauen erneut verwendet werden."
  },
  {
    "id": "2024:schlafsack",
    "slug": "schlafsack",
    "source": "srd521",
    "edition": "2024",
    "name": "Schlafsack",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 1,
      "coin": "gp"
    },
    "weight": 3.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "In einem Schlafsack kann eine kleine oder mittelgroße Kreatur schlafen. Im Schlafsack bestehst du Rettungswürfe gegen extreme Kälte (siehe „Werkzeugkasten fürs Spiel“) automatisch."
  },
  {
    "id": "2024:schleuder",
    "slug": "schleuder",
    "source": "srd521",
    "edition": "2024",
    "name": "Schleuder",
    "category": "weapon",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 1,
      "coin": "sp"
    },
    "weight": null,
    "bundle": 1,
    "weapon": {
      "category": "simple",
      "kind": "ranged",
      "damage": {
        "dice": "1W4",
        "type": "bludgeoning"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [
        "ammunition"
      ],
      "versatileDice": null,
      "range": {
        "normal": 9,
        "long": 36
      },
      "propertiesText": "Geschosse (Reichweite 9/36, Kugel)",
      "mastery": "Verlangsamen"
    },
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Geschosse:** Du kannst Waffen mit der Eigenschaft Geschosse nur für Fernkampfangriffe verwenden, wenn du über entsprechende Geschosse verfügst. Die Art der erforderlichen Geschosse ist jeweils bei der Reichweite der Waffe angegeben. Jeder Angriff verbraucht ein Geschoss. Es ist Teil des Angriffs, die Waffe mit Geschossen zu laden (bei Einhandwaffen muss dazu eine Hand frei sein). Nach einem Kampf kannst du eine Minute damit verbringen, die Hälfte der Geschosse (abgerundet) zu bergen, die du im Kampf verbraucht hast. Der Rest geht verloren.\n\n**i w**\n\n| mprovisierte | Affen |\n| --- | --- |\n\nWenn du einen Gegenstand – ein Tischbein, eine Bratpfanne, eine Flasche – als provisorische Waffe verwendest, lies den Abschnitt „Improvisierte Waffen“ unter „Regelglossar“. Sieh dir diese Regeln auch an, wenn du eine Waffe auf ungewöhnliche Art verwendest, beispielsweise einen Nahkampfangriff mit einer Fernkampfwaffe ausführst.\n\n**Waffen**\n\n| Name | Schaden | Eigenschaften | Beherrschung | Gewicht | Kosten |\n| --- | --- | --- | --- | --- | --- |\n| Einfache Nahkampfwaffen |  |  |  |  |  |\n| Beil | 1W6 Hieb | Leicht, Wurfwaffe (Reichweite 6/18) | Plagen | 1 kg | 5 GM |\n| Dolch | 1W4 Stich | Finesse, Leicht, Wurfwaffe (Reichweite 6/18) | Einkerben | 0,5 kg | 2 GM |\n| Kampfstab | 1W6 Wucht Vielseitig (1W8) |  | Umstoßen | 2 kg | 2 SM |\n| Knüppel | 1W4 Wucht | Leicht | Verlangsamen | 1 kg | 1 SM |\n| Leichter Hammer | 1W4 Wucht | Leicht, Wurfwaffe (Reichweite 6/18) | Einkerben | 1 kg | 2 GM |\n| Sichel | 1W4 Hieb | Leicht | Einkerben | 1 kg | 1 GM |\n| Speer | 1W6 Stich | Vielseitig (1W8), Wurfwaffe (Reichweite 6/18) | Auslaugen | 1,5 kg | 1 GM |\n| Streitkolben | 1W6 Wucht | − | Auslaugen | 2 kg | 5 GM |\n| Wurfspeer | 1W6 Stich | Wurfwaffe (Reichweite 9/36) | Verlangsamen | 1 kg | 5 SM |\n| Zweihandknüppel Einfache Fernkampfwaffen | 1W8 Wucht Zweihändig |  | Stoßen | 5 kg | 2 SM |\n| Kurzbogen | 1W6 Stich | Geschosse (Reichweite 24/96, Pfeil), Zweihändig | Plagen | 1 kg | 25 GM |\n| Leichte Armbrust | 1W8 Stich | Geschosse (Reichweite 24/96, Bolzen), Laden, Zweihändig | Verlangsamen | 2,5 kg | 25 GM |\n| Schleuder | 1W4 Wucht | Geschosse (Reichweite 9/36, Kugel) | Verlangsamen | − | 1 SM |\n| Wurfpfeil Nahkampf-Kriegswaffen | 1W4 Stich | Finesse, Wurfwaffe (Reichweite 6/18) | Plagen | 125 g | 5 KM |\n| Dreizack | 1W8 Stich | Vielseitig (1W10), Wurfwaffe (Reichweite 6/18) | Umstoßen | 2 kg | 5 GM |\n| Flegel | 1W8 Wucht | − | Auslaugen | 1 kg | 10 GM |\n| Glefe | 1W10 Hieb | Schwer, Weitreichend, Zweihändig | Streifen | 3 kg | 20 GM |\n| Hellebarde | 1W10 Hieb | Schwer, Weitreichend, Zweihändig | Spalten | 3 kg | 20 GM |\n| Kriegshammer | 1W8 Wucht Vielseitig (1W10) |  | Stoßen | 2,5 kg | 15 GM |\n| Kriegspicke | 1W8 Stich | Vielseitig (1W10) | Auslaugen | 1 kg | 5 GM |\n| Krummsäbel | 1W6 Hieb | Finesse, Leicht | Einkerben | 1,5 kg | 25 GM |\n| Kurzschwert | 1W6 Stich | Finesse, Leicht | Plagen | 1 kg | 10 GM |\n| Langschwert | 1W8 Hieb | Vielseitig (1W10) | Auslaugen | 1,5 kg | 15 GM |\n| Lanze | 1W10 Stich | Schwer, Weitreichend, Zweihändig (sofern nicht beritten) | Umstoßen | 3 kg | 10 GM |\n| Morgenstern | 1W8 Stich | − | Auslaugen | 2 kg | 15 GM |\n| Peitsche | 1W4 Hieb | Finesse, Weitreichend | Verlangsamen | 1,5 kg | 2 GM |\n| Pike | 1W10 Stich | Schwer, Weitreichend, Zweihändig | Stoßen | 9 kg | 5 GM |\n| Rapier | 1W8 Stich | Finesse | Plagen | 1 kg | 25 GM |\n| Streitaxt | 1W8 Hieb | Vielseitig (1W10) | Umstoßen | 2 kg | 10 GM |\n| Zweihandaxt | 1W12 Hieb | Schwer, Zweihändig | Spalten | 3,5 kg | 30 GM |\n| Zweihandhammer | 2W6 Wucht Schwer, Zweihändig |  | Umstoßen | 5 kg | 10 GM |\n| Zweihandschwert Fernkampf-Kriegswaffen | 2W6 Hieb | Schwer, Zweihändig | Streifen | 3 kg | 50 GM |\n| Blasrohr | 1 Stich | Geschosse (Reichweite 7,5/30, Blasrohrpfeil), Laden | Plagen | 0,5 kg | 10 GM |\n| Handarmbrust | 1W6 Stich | Geschosse (Reichweite 9/36, Bolzen), Leicht, Laden | Plagen | 1,5 kg | 75 GM |\n| Langbogen | 1W8 Stich | Geschosse (Reichweite 45/180, Pfeil), Schwer, Zweihändig | Verlangsamen | 1 kg | 50 GM |\n| Muskete | 1W12 Stich | Geschosse (Reichweite 12/36, Kugel), Laden, Zweihändig | Verlangsamen | 5 kg 500 GM |  |\n| Pistole | 1W10 Stich | Geschosse (Reichweite 9/27, Kugel), Laden | Plagen | 1,5 kg 250 GM |  |\n| Schwere Armbrust 1W10 Stich |  | Geschosse (Reichweite 30/120, Bolzen), Laden, Schwer, Zweihändig | Stoßen | 9 kg | 50 GM |\n\n**Meisterschaft – Verlangsamen:** Wenn du eine Kreatur mit dieser Waffe triffst und ihr Schaden zufügst, kannst du ihre Bewegungsrate bis zum Beginn deines nächsten Zugs um drei Meter verringern. Wird die Kreatur mehrfach von Waffen mit dieser Eigenschaft getroffen, so wird ihre Bewegungsrate dennoch nur um drei Meter verringert."
  },
  {
    "id": "2024:schloss",
    "slug": "schloss",
    "source": "srd521",
    "edition": "2024",
    "name": "Schloss",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 10,
      "coin": "gp"
    },
    "weight": 0.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Zu einem Schloss gehört ein Schlüssel. Ohne den Schlüssel kann eine Kreatur versuchen, das Schloss mit Diebeswerkzeug und einem erfolgreichen SG-15-Geschicklichkeitswurf (Fingerfertigkeit) zu knacken."
  },
  {
    "id": "2024:schmiedewerkzeug",
    "slug": "schmiedewerkzeug",
    "source": "srd521",
    "edition": "2024",
    "name": "Schmiedewerkzeug",
    "category": "tool",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 20,
      "coin": "gp"
    },
    "weight": 4,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Attribut:** Stärke Gewicht: 4 kg\n\n**Verwenden:** Eine Tür oder einen Behälter aufbrechen\n\n(SG 20)\n\n**Herstellen:** Jede Nahkampfwaffe (außer Kampfstab,\n\nKnüppel, Peitsche und Zweihandknüppel), mittelschwere Rüstung (außer Fellrüstung), schwere Rüstung, Brechstange, Eimer, Eisenstachel, Eisentopf, Enterhaken, Feuerwaffenmunition, Kette, Krähenfüße, Metallkügelchen, Schleudermunition"
  },
  {
    "id": "2024:schnur",
    "slug": "schnur",
    "source": "srd521",
    "edition": "2024",
    "name": "Schnur",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 1,
      "coin": "sp"
    },
    "weight": null,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Ein Stück Schnur misst drei Meter. Du kannst als Verwenden-Aktion einen Knoten in die Schnur knüpfen."
  },
  {
    "id": "2024:schreinerwerkzeug",
    "slug": "schreinerwerkzeug",
    "source": "srd521",
    "edition": "2024",
    "name": "Schreinerwerkzeug",
    "category": "tool",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 8,
      "coin": "gp"
    },
    "weight": 3,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Attribut:** Stärke Gewicht: 3 kg\n\n**Verwenden:** Eine Tür oder einen Behälter versiegeln oder aufbrechen (SG 20)\n\n**Herstellen:** Kampfstab, Knüppel, Zweihandknüppel,\n\nFackel, Fass, Leiter, Stange, tragbarer Rammbock,\n\nTruhe"
  },
  {
    "id": "2024:schuhe-des-spinnenkletterns",
    "slug": "schuhe-des-spinnenkletterns",
    "source": "srd521",
    "edition": "2024",
    "name": "Schuhe des Spinnenkletterns",
    "category": "wondrous",
    "rarity": "uncommon",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "movement",
            "mode": "climb",
            "value": "walking"
          }
        }
      ],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diese leichten Schuhe trägst, kannst du dich über senkrechte Oberflächen sowie an Decken entlang bewegen, wobei du die Hände frei hast. Du hast eine Kletterbewegungsrate in Höhe deiner Bewegungsrate. Allerdings erlauben die Schuhe es dir nicht, dich normal auf rutschigen (beispielsweise mit Eis oder Öl bedeckten)\n\nOberflächen zu bewegen."
  },
  {
    "id": "2024:schuppenpanzer",
    "slug": "schuppenpanzer",
    "source": "srd521",
    "edition": "2024",
    "name": "Schuppenpanzer",
    "category": "armor",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 50,
      "coin": "gp"
    },
    "weight": 22.5,
    "bundle": 1,
    "weapon": null,
    "armor": {
      "type": "medium",
      "armorClass": 14,
      "strength": null,
      "stealthDisadvantage": true
    },
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": ""
  },
  {
    "id": "2024:schusterwerkzeug",
    "slug": "schusterwerkzeug",
    "source": "srd521",
    "edition": "2024",
    "name": "Schusterwerkzeug",
    "category": "tool",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 5,
      "coin": "gp"
    },
    "weight": 2.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Attribut:** Geschicklichkeit Gewicht: 2,5 kg\n\n**Verwenden:** Schuhe bearbeiten, sodass der nächste\n\nGeschicklichkeitswurf (Akrobatik) des Trägers im\n\nVorteil ist (SG 10)\n\n**Herstellen:** Kletterausrüstung"
  },
  {
    "id": "2024:schwere-armbrust",
    "slug": "schwere-armbrust",
    "source": "srd521",
    "edition": "2024",
    "name": "Schwere Armbrust",
    "category": "weapon",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 50,
      "coin": "gp"
    },
    "weight": 9,
    "bundle": 1,
    "weapon": {
      "category": "martial",
      "kind": "ranged",
      "damage": {
        "dice": "1W10",
        "type": "piercing"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [
        "ammunition",
        "loading",
        "heavy",
        "twoHanded"
      ],
      "versatileDice": null,
      "range": {
        "normal": 30,
        "long": 120
      },
      "propertiesText": "Geschosse (Reichweite 30/120, Bolzen), Laden, Schwer, Zweihändig",
      "mastery": "Stoßen"
    },
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Geschosse:** Du kannst Waffen mit der Eigenschaft Geschosse nur für Fernkampfangriffe verwenden, wenn du über entsprechende Geschosse verfügst. Die Art der erforderlichen Geschosse ist jeweils bei der Reichweite der Waffe angegeben. Jeder Angriff verbraucht ein Geschoss. Es ist Teil des Angriffs, die Waffe mit Geschossen zu laden (bei Einhandwaffen muss dazu eine Hand frei sein). Nach einem Kampf kannst du eine Minute damit verbringen, die Hälfte der Geschosse (abgerundet) zu bergen, die du im Kampf verbraucht hast. Der Rest geht verloren.\n\n**i w**\n\n| mprovisierte | Affen |\n| --- | --- |\n\nWenn du einen Gegenstand – ein Tischbein, eine Bratpfanne, eine Flasche – als provisorische Waffe verwendest, lies den Abschnitt „Improvisierte Waffen“ unter „Regelglossar“. Sieh dir diese Regeln auch an, wenn du eine Waffe auf ungewöhnliche Art verwendest, beispielsweise einen Nahkampfangriff mit einer Fernkampfwaffe ausführst.\n\n**Waffen**\n\n| Name | Schaden | Eigenschaften | Beherrschung | Gewicht | Kosten |\n| --- | --- | --- | --- | --- | --- |\n| Einfache Nahkampfwaffen |  |  |  |  |  |\n| Beil | 1W6 Hieb | Leicht, Wurfwaffe (Reichweite 6/18) | Plagen | 1 kg | 5 GM |\n| Dolch | 1W4 Stich | Finesse, Leicht, Wurfwaffe (Reichweite 6/18) | Einkerben | 0,5 kg | 2 GM |\n| Kampfstab | 1W6 Wucht Vielseitig (1W8) |  | Umstoßen | 2 kg | 2 SM |\n| Knüppel | 1W4 Wucht | Leicht | Verlangsamen | 1 kg | 1 SM |\n| Leichter Hammer | 1W4 Wucht | Leicht, Wurfwaffe (Reichweite 6/18) | Einkerben | 1 kg | 2 GM |\n| Sichel | 1W4 Hieb | Leicht | Einkerben | 1 kg | 1 GM |\n| Speer | 1W6 Stich | Vielseitig (1W8), Wurfwaffe (Reichweite 6/18) | Auslaugen | 1,5 kg | 1 GM |\n| Streitkolben | 1W6 Wucht | − | Auslaugen | 2 kg | 5 GM |\n| Wurfspeer | 1W6 Stich | Wurfwaffe (Reichweite 9/36) | Verlangsamen | 1 kg | 5 SM |\n| Zweihandknüppel Einfache Fernkampfwaffen | 1W8 Wucht Zweihändig |  | Stoßen | 5 kg | 2 SM |\n| Kurzbogen | 1W6 Stich | Geschosse (Reichweite 24/96, Pfeil), Zweihändig | Plagen | 1 kg | 25 GM |\n| Leichte Armbrust | 1W8 Stich | Geschosse (Reichweite 24/96, Bolzen), Laden, Zweihändig | Verlangsamen | 2,5 kg | 25 GM |\n| Schleuder | 1W4 Wucht | Geschosse (Reichweite 9/36, Kugel) | Verlangsamen | − | 1 SM |\n| Wurfpfeil Nahkampf-Kriegswaffen | 1W4 Stich | Finesse, Wurfwaffe (Reichweite 6/18) | Plagen | 125 g | 5 KM |\n| Dreizack | 1W8 Stich | Vielseitig (1W10), Wurfwaffe (Reichweite 6/18) | Umstoßen | 2 kg | 5 GM |\n| Flegel | 1W8 Wucht | − | Auslaugen | 1 kg | 10 GM |\n| Glefe | 1W10 Hieb | Schwer, Weitreichend, Zweihändig | Streifen | 3 kg | 20 GM |\n| Hellebarde | 1W10 Hieb | Schwer, Weitreichend, Zweihändig | Spalten | 3 kg | 20 GM |\n| Kriegshammer | 1W8 Wucht Vielseitig (1W10) |  | Stoßen | 2,5 kg | 15 GM |\n| Kriegspicke | 1W8 Stich | Vielseitig (1W10) | Auslaugen | 1 kg | 5 GM |\n| Krummsäbel | 1W6 Hieb | Finesse, Leicht | Einkerben | 1,5 kg | 25 GM |\n| Kurzschwert | 1W6 Stich | Finesse, Leicht | Plagen | 1 kg | 10 GM |\n| Langschwert | 1W8 Hieb | Vielseitig (1W10) | Auslaugen | 1,5 kg | 15 GM |\n| Lanze | 1W10 Stich | Schwer, Weitreichend, Zweihändig (sofern nicht beritten) | Umstoßen | 3 kg | 10 GM |\n| Morgenstern | 1W8 Stich | − | Auslaugen | 2 kg | 15 GM |\n| Peitsche | 1W4 Hieb | Finesse, Weitreichend | Verlangsamen | 1,5 kg | 2 GM |\n| Pike | 1W10 Stich | Schwer, Weitreichend, Zweihändig | Stoßen | 9 kg | 5 GM |\n| Rapier | 1W8 Stich | Finesse | Plagen | 1 kg | 25 GM |\n| Streitaxt | 1W8 Hieb | Vielseitig (1W10) | Umstoßen | 2 kg | 10 GM |\n| Zweihandaxt | 1W12 Hieb | Schwer, Zweihändig | Spalten | 3,5 kg | 30 GM |\n| Zweihandhammer | 2W6 Wucht Schwer, Zweihändig |  | Umstoßen | 5 kg | 10 GM |\n| Zweihandschwert Fernkampf-Kriegswaffen | 2W6 Hieb | Schwer, Zweihändig | Streifen | 3 kg | 50 GM |\n| Blasrohr | 1 Stich | Geschosse (Reichweite 7,5/30, Blasrohrpfeil), Laden | Plagen | 0,5 kg | 10 GM |\n| Handarmbrust | 1W6 Stich | Geschosse (Reichweite 9/36, Bolzen), Leicht, Laden | Plagen | 1,5 kg | 75 GM |\n| Langbogen | 1W8 Stich | Geschosse (Reichweite 45/180, Pfeil), Schwer, Zweihändig | Verlangsamen | 1 kg | 50 GM |\n| Muskete | 1W12 Stich | Geschosse (Reichweite 12/36, Kugel), Laden, Zweihändig | Verlangsamen | 5 kg 500 GM |  |\n| Pistole | 1W10 Stich | Geschosse (Reichweite 9/27, Kugel), Laden | Plagen | 1,5 kg 250 GM |  |\n| Schwere Armbrust 1W10 Stich |  | Geschosse (Reichweite 30/120, Bolzen), Laden, Schwer, Zweihändig | Stoßen | 9 kg | 50 GM |\n\n**Laden:** Du kannst mit einer Aktion, Bonusaktion oder Reaktion immer nur ein Geschoss aus einer Waffe mit der Eigenschaft Laden abfeuern, egal, wie viele Angriffe dir zur Verfügung stehen.\n\n**Schwer:** Du bist bei Angriffswürfen mit schweren Waffen im Nachteil, wenn du bei Nahkampfwaffen einen Stärkewert von weniger als 13 und bei Fernkampfwaffen einen Geschicklichkeitswert von weniger als 13 hast.\n\n**Zweihändig:** Waffen mit der Eigenschaft Zweihändig müssen mit zwei Händen geführt werden.\n\n**Meisterschaft – Stoßen:** Wenn du eine Kreatur mit dieser Waffe triffst, kannst du sie bis zu drei Meter weit in gerader Linie von dir wegstoßen, sofern sie von höchstens großer Größe ist."
  },
  {
    "id": "2024:schwert-der-schaerfe",
    "slug": "schwert-der-schaerfe",
    "source": "srd521",
    "edition": "2024",
    "name": "Schwert der Schärfe",
    "category": "weapon",
    "rarity": "veryRare",
    "variant": "Glefe, Krummsäbel, Langschwert oder Zweihandschwert",
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "weaponDamageDice",
            "dice": "14",
            "damageType": "slashing",
            "when": "thisWeapon",
            "onNatural20": true
          }
        }
      ],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du mit dieser magischen Waffe einen Gegenstand angreifst und triffst, maximierst du die Waffenschadenswürfel gegen das Ziel.\n\nWenn du eine Kreatur mit dieser Waffe angreifst und beim Angriffswurf eine 20 würfelst, erleidet das Ziel zusätzlich 14 Hiebschaden und erhält eine Erschöpfungsstufe."
  },
  {
    "id": "2024:schwert-der-verwundung",
    "slug": "schwert-der-verwundung",
    "source": "srd521",
    "edition": "2024",
    "name": "Schwert der Verwundung",
    "category": "weapon",
    "rarity": "rare",
    "variant": "Glefe, Krummsäbel, Kurzschwert, Langschwert, Rapier oder Zweihandschwert",
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "weaponDamageDice",
            "dice": "2W6",
            "damageType": "necrotic",
            "when": "thisWeapon"
          }
        }
      ],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du mit dieser magischen Waffe eine Kreatur angreifst und triffst, erleidet das Ziel zusätzlich 2W6 nekrotischen Schaden und muss einen SG-15-Konstitutionsrettungswurf bestehen, oder es kann eine Stunde lang keine Trefferpunkte zurückerhalten. Das Ziel wiederholt den Rettungswurf am Ende jedes seiner Züge. Bei einem Erfolg endet der Effekt bei ihm."
  },
  {
    "id": "2024:schwert-des-lebensentzugs",
    "slug": "schwert-des-lebensentzugs",
    "source": "srd521",
    "edition": "2024",
    "name": "Schwert des Lebensentzugs",
    "category": "weapon",
    "rarity": "rare",
    "variant": "Glefe, Krummsäbel, Kurzschwert, Langschwert, Rapier oder Zweihandschwert",
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "weaponDamageDice",
            "dice": "15",
            "damageType": "necrotic",
            "when": "thisWeapon",
            "onNatural20": true
          }
        }
      ],
      "powers": [
        {
          "name": "Entziehen",
          "effect": {
            "kind": "actions",
            "actions": [
              {
                "kind": "temporaryHitPoints",
                "targets": {
                  "allies": 1,
                  "perSlotAbove": 0,
                  "self": true
                },
                "amount": "entered",
                "roll": {
                  "bonus": 15
                }
              }
            ]
          },
          "cost": {
            "kind": "free"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du eine Kreatur mit dieser magischen Waffe angreifst und beim Angriffswurf eine 20 würfelst, erleidet das Ziel zusätzlich 15 nekrotischen Schaden, sofern es kein Konstrukt und kein Untoter ist, und du erhältst temporäre Trefferpunkte in Höhe des bewirkten nekrotischen Schadens."
  },
  {
    "id": "2024:schwurbogen",
    "slug": "schwurbogen",
    "source": "srd521",
    "edition": "2024",
    "name": "Schwurbogen",
    "category": "weapon",
    "rarity": "veryRare",
    "variant": "Kurzbogen oder Langbogen",
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du einen Pfeil in diesen Bogen einlegst, flüstert dieser auf Elfisch: „Meinen Gegnern einen raschen Tod!“ Verwendest du diese Waffe, um einen Fernkampfangriff auszuführen, so kannst du die folgenden Befehlswörter aussprechen oder singen: „Einen raschen Tod Euch, die Ihr mir Unrecht tatet.“ Das Ziel deines Angriffs wird bis zum Morgengrauen sieben Tage später – oder bis es stirbt – zu deinem Erzfeind. Du kannst nur einen solchen Erzfeind gleichzeitig haben. Stirbt dein Erzfeind, so kannst du erst ab dem nächsten Morgengrauen einen neuen wählen.\n\nWenn du mit dieser Waffe einen Fernkampfangriff gegen deinen Erzfeind ausführst, bist du beim Wurf im Vorteil. Außerdem kann dein Ziel weder von Teildeckung noch von Dreivierteldeckung profitieren, und du bist auf Maximalreichweite nicht im Nachteil. Wenn der Angriff trifft, erleidet dein Erzfeind zusätzlich 3W6 Stichschaden.\n\nSolange dein Erzfeind lebt, bist du bei Angriffswürfen mit allen anderen Waffen im Nachteil."
  },
  {
    "id": "2024:seelenspiegel",
    "slug": "seelenspiegel",
    "source": "srd521",
    "edition": "2024",
    "name": "Seelenspiegel",
    "category": "wondrous",
    "rarity": "veryRare",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn man diesen 1,2 Meter hohen, 60 Zentimeter breiten Spiegel indirekt betrachtet, sind blasse Abbilder von Kreaturen darin zu erkennen.\n\nDer Spiegel wiegt 25 Kilogramm, besitzt eine RK von 11, 10 TP, ist anfällig für Wuchtschaden und gegen Gift- und psychischen Schaden immun.\n\nSinken seine Trefferpunkte auf 0, so zerspringt er und ist zerstört.\n\nWenn der Spiegel an einer senkrechten Oberfläche hängt und du dich im Abstand von bis zu 1,5 Metern von ihm befindest, kannst du eine magische Aktion ausführen und ein Befehlswort aussprechen, um ihn zu aktivieren. Er bleibt aktiviert, bis du eine magische Aktion ausführst und das Befehlswort wiederholst, um ihn zu deaktivieren.\n\nJede Kreatur außer dir, die sich im Abstand von bis zu neun Metern vom aktivierten Spiegel befindet und ihr Spiegelbild darin sieht, muss einen SG-15-Charismarettungswurf bestehen. Misslingt der Wurf, so wird sie mit allem, was sie trägt oder hält, in einer der zwölf extradimensionalen Zellen des Spiegels gefangen. Eine Kreatur, die um die Natur des Spiegels weiß, ist beim Rettungswurf im Vorteil, und Konstrukte bestehen den Rettungswurf automatisch.\n\nEine extradimensionale Zelle ist eine unendliche Weite, die mit dichtem Nebel gefüllt ist. Dieser verringert die Sichtweite auf drei Meter. In den Zellen des Spiegels gefangene Kreaturen altern nicht und müssen nicht essen, trinken oder schlafen. Eine gefangene Kreatur kann mithilfe von Magie entkommen, die Ebenenreisen erlaubt. Anderenfalls ist die Kreatur in der Zelle gefangen, bis sie befreit wird.\n\nWenn der Spiegel eine Kreatur einfängt, während seine zwölf Zellen bereits besetzt sind, gibt der Spiegel eine zufällige gefangene Kreatur frei, um den neuen Gefangenen aufnehmen zu können.\n\nEine befreite Kreatur erscheint in einem freien Bereich in Sichtweite des Spiegels, ist jedoch von ihm abgewandt. Wenn der Spiegel zerstört wird, werden alle Kreaturen daraus befreit und erscheinen in freien Bereichen in seiner Nähe.\n\nWenn du dich im Abstand von bis zu 1,5 Meter vom Spiegel befindest, kannst du eine magische Aktion ausführen und den Namen einer gefangenen Kreatur aussprechen oder eine bestimmte Zellnummer nennen. Die benannte oder in der angegebenen Zelle gefangene Kreatur erscheint als Abbild auf der Oberfläche des Spiegels. Die Kreatur und du könnt dann kommunizieren.\n\nDu kannst auch eine magische Aktion ausführen und ein zweites Befehlswort aussprechen, um eine gefangene Kreatur zu befreien. Die befreite Kreatur erscheint mit ihrem Besitz im dem Spiegel nächsten freien Bereich und ist vom Spiegel abgewandt.\n\nWenn der Spiegel in den extradimensionalen Raum eines Nimmervollen Beutels, eines Tragbaren Lochs oder eines ähnlichen Gegenstands gelangt, werden beide Gegenstände sofort zerstört, und ein Tor zur Astralebene öffnet sich. Das Tor erscheint dort, wo der eine Gegenstand in den anderen gelangt ist. Alle Kreaturen, die sich im Abstand von bis zu drei Metern vom Tor befinden und nicht über vollständige Deckung verfügen, werden hineingezogen und an einen zufälligen Ort auf der Astralebene transportiert. Dann schließt sich das Tor. Das Tor funktioniert nur in eine Richtung und kann nicht wieder geöffnet werden."
  },
  {
    "id": "2024:seil",
    "slug": "seil",
    "source": "srd521",
    "edition": "2024",
    "name": "Seil",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 1,
      "coin": "gp"
    },
    "weight": 2.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Als Verwenden-Aktion kannst du mit einem erfolgreichen SG-10-Geschicklichkeitswurf (Fingerfertigkeit) einen Knoten in ein Seil knüpfen. Das Seil kann mit einem erfolgreichen SG-20-Stärkewurf (Athletik) zerrissen werden.\n\nDu kannst eine Kreatur, die nicht bereitwillig ist, nur dann mit dem Seil fesseln, wenn die Kreatur gepackt, kampfunfähig oder festgesetzt ist.\n\nWerden die Beine der Kreatur gefesselt, so ist die Kreatur festgesetzt, bis sie entkommt. Um das Seil abzustreifen, muss die Kreatur als Aktion einen SG-15-Geschicklichkeitswurf (Akrobatik) bestehen."
  },
  {
    "id": "2024:seil-des-kletterns",
    "slug": "seil-des-kletterns",
    "source": "srd521",
    "edition": "2024",
    "name": "Seil des Kletterns",
    "category": "wondrous",
    "rarity": "uncommon",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieses 18 Meter lange Seil kann bis zu 1.500 Kilogramm tragen. Wenn du ein Ende des Seils hältst, kannst du eine magische Aktion ausführen, dem anderen Seilende zu befehlen, sich zu beleben und auf ein Ziel deiner Wahl im Radius der Seillänge zuzubewegen. Wenn du ihm in deinem Zug den Befehl gibst, bewegt sich jenes Seilende drei Meter weit. In jedem deiner nächsten Züge bewegt es sich jeweils weitere drei Meter weit, bis es sein Ziel erreicht oder du ihm anzuhalten befiehlst.\n\nDu kannst dem Seil auch befehlen, sich sicher an einem Gegenstand zu befestigen oder wieder zu lösen, sich zu ver- oder zu entknoten oder sich aufzurollen, damit du es tragen kannst.\n\nWenn du dem Seil befiehlst, sich zu verknoten, erscheinen große Knoten in Abständen von 30 Zentimetern im Seil. Verknotet ist das Seil nur 15 Meter lang, und du bist bei Attributswürfen im Vorteil, die du ausführst, um an ihm hochzuklettern.\n\nDas Seil besitzt eine RK von 20, 20 TP und ist gegen Gift- und psychischen Schaden immun.\n\nEs erhält alle fünf Minuten 1 Trefferpunkt zurück, sofern es mindestens 1 Trefferpunkt hat. Wenn die Trefferpunkte des Seils auf 0 sinken, ist das Seil zerstört."
  },
  {
    "id": "2024:sichel",
    "slug": "sichel",
    "source": "srd521",
    "edition": "2024",
    "name": "Sichel",
    "category": "weapon",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 1,
      "coin": "gp"
    },
    "weight": 1,
    "bundle": 1,
    "weapon": {
      "category": "simple",
      "kind": "melee",
      "damage": {
        "dice": "1W4",
        "type": "slashing"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [
        "light"
      ],
      "versatileDice": null,
      "range": null,
      "propertiesText": "Leicht",
      "mastery": "Einkerben"
    },
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Leicht:** Wenn du in deinem Zug die Angriffsaktion ausführst und mit einer leichten Waffe angreifst, kannst du später im selben Zug als Bonusaktion einen zusätzlichen Angriff ausführen. Dieser zusätzliche Angriff muss mit einer anderen leichten Waffe ausgeführt werden, und du kannst dem Schaden des zusätzlichen Angriffs nicht deinen Attributsmodifikator hinzufügen, sofern dieser Modifikator nicht negativ ist. Beispiel: Du kannst mit einem Kurzschwert in der einen Hand und einem Dolch in der anderen angreifen, indem du die Angriffsaktion und eine Bonusaktion ausführst. Du fügst dem Schadenswurf der Bonusaktion jedoch nicht deinen Stärke- oder Geschicklichkeitsmodifikator hinzu, sofern dieser Modifikator nicht negativ ist.\n\n**Meisterschaft – Einkerben:** Wenn du den zusätzlichen Angriff der Eigenschaft Leicht ausführst, kannst du dies als Teil der Angriffsaktion statt als Bonusaktion tun. Du kannst diesen zusätzlichen Angriff nur einmal pro Zug ausführen."
  },
  {
    "id": "2024:signalpfeife",
    "slug": "signalpfeife",
    "source": "srd521",
    "edition": "2024",
    "name": "Signalpfeife",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 5,
      "coin": "cp"
    },
    "weight": null,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn eine Signalpfeife mit der Verwenden-Aktion geblasen wird, erzeugt sie einen Ton, der 180 Meter weit zu hören ist."
  },
  {
    "id": "2024:skarabaeus-des-schutzes",
    "slug": "skarabaeus-des-schutzes",
    "source": "srd521",
    "edition": "2024",
    "name": "Skarabäus des Schutzes",
    "category": "wondrous",
    "rarity": "legendary",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 12,
      "recharge": null,
      "start": "full"
    },
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "stat",
            "stat": "armorClass",
            "operation": "add",
            "value": 1
          }
        },
        {
          "change": {
            "kind": "rollMode",
            "scope": {
              "test": "savingThrow",
              "against": "spells"
            },
            "mode": "advantage"
          }
        }
      ],
      "powers": [
        {
          "name": "Erhaltung",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieses käferförmige Medaillon gewährt dir drei Vorzüge, solange du es mit dir führst:\n\n**Erhaltung:** Der Skarabäus hat zwölf Ladungen. Wenn du bei einem Rettungswurf gegen einen Nekromantiezauber oder einen schädlichen Effekt von einem Untoten scheiterst, kannst du deine Reaktion ausführen und eine Ladung verbrauchen, um den Misserfolg zu einem Erfolg zu machen.\n\nWenn die letzte Ladung des Skarabäus verbraucht wurde, zerfällt er zu Staub und ist damit zerstört.\n\n**Verteidigung:** Du erhältst einen Bonus von +1 auf deine Rüstungsklasse.\n\n**Zauberresistenz:** Du bist bei Rettungswürfen gegen Zauber im Vorteil."
  },
  {
    "id": "2024:sonnenklinge",
    "slug": "sonnenklinge",
    "source": "srd521",
    "edition": "2024",
    "name": "Sonnenklinge",
    "category": "weapon",
    "rarity": "rare",
    "variant": "Langschwert",
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": 1.5,
    "weapon": {
      "category": "martial",
      "kind": "melee",
      "damage": {
        "dice": "1W8",
        "type": "radiant"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [
        "finesse",
        "versatile"
      ],
      "versatileDice": "1W10",
      "range": null,
      "propertiesText": "Finesse, Vielseitig (1W10)",
      "mastery": "Auslaugen"
    },
    "armor": null,
    "container": null,
    "bonus": 2,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "weaponDamageDice",
            "dice": "1W8",
            "damageType": "radiant",
            "when": "thisWeapon",
            "against": "undead"
          }
        }
      ],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieser Gegenstand sieht wie ein Schwertgriff aus.\n\n**Klinge des Gleißens:** Wenn du den Griff hältst, kannst du eine Bonusaktion ausführen, um eine Klinge aus purem Gleißen erscheinen oder wieder verschwinden zu lassen. Solange die Klinge existiert, funktioniert diese magische Waffe als Langschwert mit der Eigenschaft Finesse. Wenn du Übung im Umgang mit Lang- oder Kurzschwertern hast, so hast du auch Übung im Umgang mit der Sonnenklinge.\n\nDu erhältst einen Bonus von +2 auf Angriffs- und Schadenswürfe mit dieser Waffe, die gleißenden Schaden statt Hiebschaden bewirkt. Wenn du einen Untoten damit triffst, erleidet das Ziel zusätzlich 1W8 gleißenden Schaden.\n\n**Sonnenlicht:** Die leuchtende Schwertklinge spendet in einem Radius von 4,5 Metern helles Licht und in einem Radius von weiteren 4,5 Metern dämmriges Licht. Das Licht ist Sonnenlicht. Solange die Klinge existiert, kannst du eine magische Aktion ausführen, um den Radius des hellen Lichts und des dämmrigen Lichts um jeweils 1,5 Meter zu vergrößern (auf höchstens neun Meter) oder zu verkleinern (auf mindestens drei Meter)."
  },
  {
    "id": "2024:speer",
    "slug": "speer",
    "source": "srd521",
    "edition": "2024",
    "name": "Speer",
    "category": "weapon",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 1,
      "coin": "gp"
    },
    "weight": 1.5,
    "bundle": 1,
    "weapon": {
      "category": "simple",
      "kind": "melee",
      "damage": {
        "dice": "1W6",
        "type": "piercing"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [
        "versatile",
        "thrown"
      ],
      "versatileDice": "1W8",
      "range": {
        "normal": 6,
        "long": 18
      },
      "propertiesText": "Vielseitig (1W8), Wurfwaffe (Reichweite 6/18)",
      "mastery": "Auslaugen"
    },
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Vielseitig:** Waffen mit der Eigenschaft Vielseitig können mit einer Hand oder mit zwei Händen geführt werden. Mit der Eigenschaft wird ein Schadenswert in Klammern genannt. Diesen Schaden bewirkt die Waffe, wenn sie mit zwei Händen geführt wird, um einen Nahkampfangriff auszuführen.\n\n**Wurfwaffe:** Waffen mit der Eigenschaft Wurfwaffe können geworfen werden, um Fernkampfangriffe auszuführen, und sie können als Teil des Angriffs gezogen werden. Wenn es sich um eine Nahkampfwaffe handelt, die du wirfst, verwendest du bei Angriffs- und Schadenswürfen den gleichen Attributsmodifikator wie bei Nahkampfangriffen mit der Waffe.\n\n**Meisterschaft – Auslaugen:** Wenn du eine Kreatur mit dieser Waffe triffst, ist diese Kreatur bei ihrem nächsten Angriffswurf vor Beginn deines nächsten Zugs im Nachteil."
  },
  {
    "id": "2024:spiegel",
    "slug": "spiegel",
    "source": "srd521",
    "edition": "2024",
    "name": "Spiegel",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 5,
      "coin": "gp"
    },
    "weight": 0.25,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Ein stählerner Handspiegel ist nicht nur zu kosmetischen Zwecken nützlich, sondern auch zum Spähen um Ecken und zum Übermitteln von Lichtsignalen."
  },
  {
    "id": "2024:spielkarten",
    "slug": "spielkarten",
    "source": "srd521",
    "edition": "2024",
    "name": "Spielkarten",
    "category": "tool",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 5,
      "coin": "sp"
    },
    "weight": null,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Attribut:** Weisheit Gewicht: −\n\n**Verwenden:** Bestimmen, ob jemand mogelt (SG 10), oder das Spiel gewinnen (SG 20)\n\n**Varianten:** Drachenschach (1 GM), Drei-Drachen-Ante\n\n(1 GM), Spielkarten (5 SM), Würfel (1 SM)"
  },
  {
    "id": "2024:stab-der-bezauberung",
    "slug": "stab-der-bezauberung",
    "source": "srd521",
    "edition": "2024",
    "name": "Stab der Bezauberung",
    "category": "staff",
    "rarity": "rare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": "durch einen Barden, Druiden, Hexenmeister, Kleriker, Magier oder Zauberer",
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 10,
      "recharge": {
        "on": "dawn",
        "amount": {
          "dice": "1W8+2"
        }
      },
      "start": "full"
    },
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Befehl",
          "effect": {
            "kind": "spell",
            "spell": "Befehl"
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        },
        {
          "name": "Person bezaubern",
          "effect": {
            "kind": "spell",
            "spell": "Person bezaubern"
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        },
        {
          "name": "Sprachen verstehen",
          "effect": {
            "kind": "spell",
            "spell": "Sprachen verstehen"
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        },
        {
          "name": "Verzauberung widerstehen",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "free"
          },
          "uses": {
            "count": 1,
            "recharge": "dawn"
          }
        },
        {
          "name": "Verzauberung reflektieren",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieser Stab hat zehn Ladungen. Wenn du den Stab hältst, kannst du beliebige seiner Eigenschaften verwenden:\n\n**Verzauberung reflektieren:** Wenn du einen Rettungs wurf gegen Verzauberungsmagie bestehst, die nur auf dich zielt, kannst du eine Reaktion ausführen und eine Ladung verbrauchen, um den Zauber auf seinen Zauberwirker zu richten, als hättest du den Zauber gewirkt.\n\n**Verzauberung widerstehen:** Wenn du bei einem Rettungswurf gegen einen Verzauberungszauber scheiterst, der nur auf dich zielt, kannst du den misslungenen Wurf zu einem erfolgreichen machen. Wurde diese Eigenschaft des Stabs verwendet, so kann sie erst ab dem nächsten Morgengrauen erneut verwendet werden.\n\n**Zauber wirken:** Du kannst eine Ladung verbrauchen, um einen der Zauber Befehl, Person bezaubern oder Sprachen verstehen mit ihm zu wirken (verwende deinen Zauberrettungswurf-SG).\n\n**Ladungen zurückerhalten:** Der Stab erhält täglich im Morgengrauen 1W8+2 verbrauchte Ladungen zurück. Wenn du die letzte Ladung verbraucht hast, würfle mit 1W20. Bei einer 1 zerfällt der Stab zu Staub und ist damit zerstört."
  },
  {
    "id": "2024:stab-der-heilung",
    "slug": "stab-der-heilung",
    "source": "srd521",
    "edition": "2024",
    "name": "Stab der Heilung",
    "category": "staff",
    "rarity": "rare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": "durch einen Barden, Druiden oder Kleriker",
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 10,
      "recharge": {
        "on": "dawn",
        "amount": {
          "dice": "1W6+4"
        }
      },
      "start": "full"
    },
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Wunden heilen",
          "effect": {
            "kind": "spell",
            "spell": "Wunden heilen"
          },
          "cost": {
            "kind": "charges",
            "amount": 1,
            "perLevelAbove": 1,
            "maxLevel": 4
          }
        },
        {
          "name": "Schwache Genesung",
          "effect": {
            "kind": "spell",
            "spell": "Schwache Genesung"
          },
          "cost": {
            "kind": "charges",
            "amount": 2
          }
        },
        {
          "name": "Massen-Wunden heilen",
          "effect": {
            "kind": "spell",
            "spell": "Massen-Wunden heilen"
          },
          "cost": {
            "kind": "charges",
            "amount": 5
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieser Stab hat zehn Ladungen. Wenn du ihn hältst, kannst du einen der Zauber der nachstehenden Tabelle damit wirken (verwende deinen Zauberwirken-Attributsmodifikator). In der Tabelle ist angegeben, wie viele Ladungen du verbrauchen musst, um den Zauber zu wirken.\n\n| Zauber | Ladungskosten |\n| --- | --- |\n| Massen-Wunden heilen | 5 |\n| Schwache Genesung | 2 |\n| Wunden heilen | 1 Ladung pro Zaubergrad (max. 4 bei einem Zauber des 4. Grades) |\n\n**Ladungen zurückerhalten:** Der Stab erhält täglich im Morgengrauen 1W6+4 verbrauchte Ladungen zurück. Wenn du die letzte Ladung verbraucht hast, würfle mit 1W20. Bei einer 1 verschwindet der Stab mit einem Lichtblitz und ist für immer verloren."
  },
  {
    "id": "2024:stab-der-insektenschwaerme",
    "slug": "stab-der-insektenschwaerme",
    "source": "srd521",
    "edition": "2024",
    "name": "Stab der Insektenschwärme",
    "category": "staff",
    "rarity": "rare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": "durch einen Barden, Druiden, Hexenmeister, Kleriker, Magier oder Zauberer",
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 10,
      "recharge": {
        "on": "dawn",
        "amount": {
          "dice": "1W6+4"
        }
      },
      "start": "full"
    },
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Insektenplage",
          "effect": {
            "kind": "spell",
            "spell": "Insektenplage"
          },
          "cost": {
            "kind": "charges",
            "amount": 5
          }
        },
        {
          "name": "Rieseninsekt",
          "effect": {
            "kind": "spell",
            "spell": "Rieseninsekt"
          },
          "cost": {
            "kind": "charges",
            "amount": 4
          }
        },
        {
          "name": "Freisetzen",
          "effect": {
            "kind": "actions",
            "actions": [
              {
                "kind": "effect",
                "targets": {
                  "allies": 1,
                  "perSlotAbove": 0,
                  "self": true
                },
                "duration": {
                  "concentration": false,
                  "rounds": 100
                },
                "changes": []
              }
            ]
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieser Stab hat zehn Ladungen.\n\n**Insektenschwarm:** Wenn du den Stab hältst, kannst du eine magische Aktion ausführen und eine Ladung verbrauchen, um in einer Ausströmung von neun Metern, die von dir ausgeht, einen Schwarm harmloser Insekten freizusetzen. Die Insekten verweilen zehn Minuten lang und bewirken, dass der Bereich für alle Kreaturen außer dir komplett verschleiert ist. Ein starker Wind (wie durch den Zauber Windstoß) löst den Schwarm auf und beendet den Effekt.\n\n**Zauber:** Wenn du den Stab hältst, kannst du einen der Zauber der nachstehenden Tabelle damit wirken (verwende deinen Zauberrettungswurf-SG und deinen Zauberangriff-Modifikator). In der Tabelle ist angegeben, wie viele Ladungen du verbrauchen musst, um den Zauber zu wirken.\n\n| Zauber | Ladungskosten |\n| --- | --- |\n| Insektenplage | 5 |\n| Rieseninsekt | 4 |\n\n**Ladungen zurückerhalten:** Der Stab erhält täglich im Morgengrauen 1W6+4 verbrauchte Ladungen zurück. Wenn du die letzte Ladung verbraucht hast, würfle mit 1W20. Bei einer 1 frisst ein Insektenschwarm den Stab auf, zerstört ihn damit und verschwindet dann."
  },
  {
    "id": "2024:stab-der-macht",
    "slug": "stab-der-macht",
    "source": "srd521",
    "edition": "2024",
    "name": "Stab der Macht",
    "category": "staff",
    "rarity": "veryRare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": "durch einen Hexenmeister, Magier oder Zauberer",
    "cost": null,
    "bundle": 1,
    "weight": 2,
    "weapon": {
      "category": "simple",
      "kind": "melee",
      "damage": {
        "dice": "1W6",
        "type": "bludgeoning"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [
        "versatile"
      ],
      "versatileDice": "1W8",
      "range": null,
      "propertiesText": "Vielseitig (1W8)",
      "mastery": "Umstoßen"
    },
    "armor": null,
    "container": null,
    "bonus": 2,
    "contents": [],
    "charges": {
      "maximum": 20,
      "recharge": {
        "on": "dawn",
        "amount": {
          "dice": "2W8+4"
        }
      },
      "start": "full"
    },
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "stat",
            "stat": "armorClass",
            "operation": "add",
            "value": 2
          }
        },
        {
          "change": {
            "kind": "d20Bonus",
            "scope": {
              "test": "savingThrow"
            },
            "amount": 2
          }
        },
        {
          "change": {
            "kind": "stat",
            "stat": "spellAttackBonus",
            "operation": "add",
            "value": 2
          }
        }
      ],
      "powers": [
        {
          "name": "Blitz",
          "effect": {
            "kind": "spell",
            "spell": "Blitz",
            "level": 5
          },
          "cost": {
            "kind": "charges",
            "amount": 5
          }
        },
        {
          "name": "Energiewand",
          "effect": {
            "kind": "spell",
            "spell": "Energiewand"
          },
          "cost": {
            "kind": "charges",
            "amount": 5
          }
        },
        {
          "name": "Feuerball",
          "effect": {
            "kind": "spell",
            "spell": "Feuerball",
            "level": 5
          },
          "cost": {
            "kind": "charges",
            "amount": 5
          }
        },
        {
          "name": "Kältekegel",
          "effect": {
            "kind": "spell",
            "spell": "Kältekegel"
          },
          "cost": {
            "kind": "charges",
            "amount": 5
          }
        },
        {
          "name": "Kugel der Unverwundbarkeit",
          "effect": {
            "kind": "spell",
            "spell": "Kugel der Unverwundbarkeit"
          },
          "cost": {
            "kind": "charges",
            "amount": 6
          }
        },
        {
          "name": "Magisches Geschoss",
          "effect": {
            "kind": "spell",
            "spell": "Magisches Geschoss"
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        },
        {
          "name": "Monster festhalten",
          "effect": {
            "kind": "spell",
            "spell": "Monster festhalten"
          },
          "cost": {
            "kind": "charges",
            "amount": 5
          }
        },
        {
          "name": "Schwächestrahl",
          "effect": {
            "kind": "spell",
            "spell": "Schwächestrahl"
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        },
        {
          "name": "Schweben",
          "effect": {
            "kind": "spell",
            "spell": "Schweben"
          },
          "cost": {
            "kind": "charges",
            "amount": 2
          }
        },
        {
          "name": "Vergeltungsschlag",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "allCharges"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieser Stab hat 20 Ladungen und kann als magischer Kampfstab geführt werden. Dieser gewährt einen Bonus von +2 auf Angriffs- und Schadenswürfe, die mit ihm ausgeführt werden. Wenn du ihn hältst, erhältst du einen Bonus von +2 auf deine Rüstungsklasse, Rettungswürfe und Zauberangriffswürfe.\n\n**Zauber:** Wenn du den Stab hältst, kannst du einen der Zauber der nachstehenden Tabelle damit wirken (verwende deinen Zauberrettungswurf-SG). In der Tabelle ist angegeben, wie viele Ladungen du verbrauchen musst, um den Zauber zu wirken.\n\n| Zauber | Ladungskosten |\n| --- | --- |\n| Blitz (Version des 5. Grades) | 5 |\n| Energiewand | 5 |\n| Feuerball (Version des 5. Grades) | 5 |\n| Kältekegel | 5 |\n| Kugel der Unverwundbarkeit | 6 |\n| Magisches Geschoss | 1 |\n| Monster festhalten | 5 |\n| Schwächestrahl | 1 |\n| Schweben | 2 |\n\n**Ladungen zurückerhalten:** Der Stab erhält täglich im Morgengrauen 2W8+4 verbrauchte Ladungen zurück. Wenn du die letzte Ladung verbraucht hast, würfle mit 1W20. Bei einer 1 behält der Stab seinen Bonus von +2 auf Angriffs- und Schadenswürfe, verliert jedoch all seine anderen Eigenschaften.\n\nBei einer 20 erhält der Stab 1W8+2 Ladungen zurück.\n\n**Vergeltungsschlag:** Du kannst eine magische Aktion ausführen, um den Stab über dem Knie oder an einer stabilen Oberfläche zu zerbrechen. Der Stab wird zerstört und setzt seine Magie in einer Explosion frei. Diese füllt eine Ausströmung von neun Metern, die von dort ausgeht, wo der Stab zerstört wurde. Du hast eine Chance von 50 Prozent, sofort auf eine zufällige Existenzebene transportiert zu werden und der Explosion zu entkommen. Wenn du den Effekt nicht vermeiden kannst, erleidest du Energieschaden in Höhe von 16 × Anzahl der Ladungen des Stabs. Jede andere Kreatur im Bereich führt einen SG-17-Geschicklichkeitsrettungswurf aus. Misslingt der Wurf, so erleidet die Kreatur Energieschaden in Höhe von 4 × Anzahl der Ladungen des Stabs.\n\nBei einem erfolgreichen Rettungswurf erleidet die Kreatur halb so viel Schaden."
  },
  {
    "id": "2024:stab-der-magier",
    "slug": "stab-der-magier",
    "source": "srd521",
    "edition": "2024",
    "name": "Stab der Magier",
    "category": "staff",
    "rarity": "legendary",
    "variant": null,
    "attunement": true,
    "attunementRequirement": "durch einen Hexenmeister, Magier oder Zauberer",
    "cost": null,
    "bundle": 1,
    "weight": 2,
    "weapon": {
      "category": "simple",
      "kind": "melee",
      "damage": {
        "dice": "1W6",
        "type": "bludgeoning"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [
        "versatile"
      ],
      "versatileDice": "1W8",
      "range": null,
      "propertiesText": "Vielseitig (1W8)",
      "mastery": "Umstoßen"
    },
    "armor": null,
    "container": null,
    "bonus": 2,
    "contents": [],
    "charges": {
      "maximum": 50,
      "recharge": {
        "on": "dawn",
        "amount": {
          "dice": "4W6+2"
        }
      },
      "start": "full",
      "gainEntered": true
    },
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "stat",
            "stat": "spellAttackBonus",
            "operation": "add",
            "value": 2
          }
        },
        {
          "change": {
            "kind": "rollMode",
            "scope": {
              "test": "savingThrow",
              "against": "spells"
            },
            "mode": "advantage"
          }
        }
      ],
      "powers": [
        {
          "name": "Blitz",
          "effect": {
            "kind": "spell",
            "spell": "Blitz",
            "level": 7
          },
          "cost": {
            "kind": "charges",
            "amount": 7
          }
        },
        {
          "name": "Ebenenwechsel",
          "effect": {
            "kind": "spell",
            "spell": "Ebenenwechsel"
          },
          "cost": {
            "kind": "charges",
            "amount": 7
          }
        },
        {
          "name": "Eissturm",
          "effect": {
            "kind": "spell",
            "spell": "Eissturm"
          },
          "cost": {
            "kind": "charges",
            "amount": 4
          }
        },
        {
          "name": "Elementar beschwören",
          "effect": {
            "kind": "spell",
            "spell": "Elementar beschwören"
          },
          "cost": {
            "kind": "charges",
            "amount": 7
          }
        },
        {
          "name": "Feuerball",
          "effect": {
            "kind": "spell",
            "spell": "Feuerball",
            "level": 7
          },
          "cost": {
            "kind": "charges",
            "amount": 7
          }
        },
        {
          "name": "Feuerwand",
          "effect": {
            "kind": "spell",
            "spell": "Feuerwand"
          },
          "cost": {
            "kind": "charges",
            "amount": 4
          }
        },
        {
          "name": "Flammenkugel",
          "effect": {
            "kind": "spell",
            "spell": "Flammenkugel"
          },
          "cost": {
            "kind": "charges",
            "amount": 2
          }
        },
        {
          "name": "Klopfen",
          "effect": {
            "kind": "spell",
            "spell": "Klopfen"
          },
          "cost": {
            "kind": "charges",
            "amount": 2
          }
        },
        {
          "name": "Magie bannen",
          "effect": {
            "kind": "spell",
            "spell": "Magie bannen"
          },
          "cost": {
            "kind": "charges",
            "amount": 3
          }
        },
        {
          "name": "Spinnennetz",
          "effect": {
            "kind": "spell",
            "spell": "Spinnennetz"
          },
          "cost": {
            "kind": "charges",
            "amount": 2
          }
        },
        {
          "name": "Telekinese",
          "effect": {
            "kind": "spell",
            "spell": "Telekinese"
          },
          "cost": {
            "kind": "charges",
            "amount": 5
          }
        },
        {
          "name": "Unsichtbarkeit",
          "effect": {
            "kind": "spell",
            "spell": "Unsichtbarkeit"
          },
          "cost": {
            "kind": "charges",
            "amount": 2
          }
        },
        {
          "name": "Wände passieren",
          "effect": {
            "kind": "spell",
            "spell": "Wände passieren"
          },
          "cost": {
            "kind": "charges",
            "amount": 5
          }
        },
        {
          "name": "Arkanes Schloss",
          "effect": {
            "kind": "spell",
            "spell": "Arkanes Schloss"
          },
          "cost": {
            "kind": "free"
          }
        },
        {
          "name": "Leicht",
          "effect": {
            "kind": "spell",
            "spell": "Leicht"
          },
          "cost": {
            "kind": "free"
          }
        },
        {
          "name": "Magie entdecken",
          "effect": {
            "kind": "spell",
            "spell": "Magie entdecken"
          },
          "cost": {
            "kind": "free"
          }
        },
        {
          "name": "Magierhand",
          "effect": {
            "kind": "spell",
            "spell": "Magierhand"
          },
          "cost": {
            "kind": "free"
          }
        },
        {
          "name": "Schutz vor Gut und Böse",
          "effect": {
            "kind": "spell",
            "spell": "Schutz vor Gut und Böse"
          },
          "cost": {
            "kind": "free"
          }
        },
        {
          "name": "Vergrößern/Verkleinern",
          "effect": {
            "kind": "spell",
            "spell": "Vergrößern/Verkleinern"
          },
          "cost": {
            "kind": "free"
          }
        },
        {
          "name": "Vergeltungsschlag",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "allCharges"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieser Stab hat 50 Ladungen und kann als magischer Kampfstab geführt werden. Dieser gewährt einen Bonus von +2 auf Angriffs- und Schadenswürfe, die mit ihm ausgeführt werden. Wenn du ihn hältst, erhältst du einen Bonus von +2 auf Zauberangriffswürfe.\n\n**Zauberabsorption:** Wenn du den Stab hältst, bist du bei Rettungswürfen gegen Zauber im Vorteil. Außerdem kannst du eine Reaktion ausführen, wenn eine andere Kreatur einen Zauber wirkt, der nur auf dich zielt. Wenn du dies tust, absorbiert der Stab die Magie des Zaubers. Der Zauber hat dann keinen Effekt, und der Stab erhält Ladungen in Höhe des Zaubergrades hinzu. Wenn jedoch die Gesamtzahl der Ladungen des Stabs dadurch auf mehr als 50 steigt, explodiert der Stab, als hättest du seinen Vergeltungsschlag (siehe unten) aktiviert.\n\n**Zauber:** Wenn du den Stab hältst, kannst du einen der Zauber der nachstehenden Tabelle damit wirken (verwende deinen Zauberrettungswurf-SG). In der Tabelle ist angegeben, wie viele Ladungen du verbrauchen musst, um den Zauber zu wirken.\n\n| Zauber | Ladungskosten |\n| --- | --- |\n| Arkanes Schloss | 0 |\n| Blitz (Version des 7. Grades) | 7 |\n| Ebenenwechsel | 7 |\n| Eissturm | 4 |\n| Elementar beschwören | 7 |\n| Feuerball (Version des 7. Grades) | 7 |\n| Feuerwand | 4 |\n| Flammenkugel | 2 |\n| Klopfen | 2 |\n| Licht | 0 |\n| Magie bannen | 3 |\n| Magie entdecken | 0 |\n| Magierhand | 0 |\n| Schutz vor Gut und Böse | 0 |\n| Spinnennetz | 2 |\n| Telekinese | 5 |\n| Unsichtbarkeit | 2 |\n| Vergrößern/Verkleinern | 0 |\n| Wände passieren | 5 |\n\n**Ladungen zurückerhalten:** Der Stab erhält täglich im Morgengrauen 4W6+2 verbrauchte Ladungen zurück. Wenn du die letzte Ladung verbraucht hast, würfle mit 1W20. Bei einer 20 erhält der Stab 1W12+1 Ladungen zurück.\n\n**Vergeltungsschlag:** Du kannst eine magische Aktion ausführen, um den Stab über dem Knie oder an einer stabilen Oberfläche zu zerbrechen. Der Stab wird zerstört und setzt seine Magie in einer Explosion frei. Diese füllt eine Ausströmung von neun Metern, die von dort ausgeht, wo der Stab zerstört wurde. Du hast eine Chance von 50 Prozent, sofort auf eine zufällige Existenzebene transportiert zu werden und der Explosion zu entkommen.\n\nWenn du den Effekt nicht vermeiden kannst, erleidest du Energieschaden in Höhe von 16 × Anzahl der Ladungen des Stabs. Jede andere Kreatur im Bereich führt einen SG-17-Geschicklichkeitsrettungswurf aus. Misslingt der Wurf, so erleidet die Kreatur Energieschaden in Höhe von 6 × Anzahl der Ladungen des Stabs. Bei einem erfolgreichen Rettungswurf erleidet die Kreatur halb so viel Schaden."
  },
  {
    "id": "2024:stab-der-python",
    "slug": "stab-der-python",
    "source": "srd521",
    "edition": "2024",
    "name": "Stab der Python",
    "category": "staff",
    "rarity": "uncommon",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Werfen",
          "effect": {
            "kind": "actions",
            "actions": [
              {
                "kind": "summon",
                "creatures": [
                  "Riesenwürgeschlange"
                ],
                "count": 1,
                "exclusive": true
              }
            ]
          },
          "cost": {
            "kind": "free"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Du kannst als magische Aktion diesen Stab werfen, sodass er in einem freien Bereich im Abstand von bis zu drei Metern von dir landet und dort zu einer Riesenwürgeschlange wird. Die Schlange steht unter deiner Kontrolle und ist bei deinem Initiativewert unmittelbar nach dir am Zug.\n\nIn deinem Zug kannst du die Schlange mental befehligen (keine Aktion erforderlich), sofern sie sich im Abstand von bis zu 18 Metern von dir befindet und du nicht kampfunfähig bist. Du entscheidest, welche Aktion die Schlange im Zug ausführt und wohin sie sich bewegt. Alternativ kannst du einen allgemeinen Befehl erteilen, um sie beispielsweise deine Feinde angreifen oder einen Ort bewachen zu lassen. Wenn du ihr keine Befehle erteilst, verteidigt sie sich.\n\nAls Bonusaktion kannst du der Schlange befehlen, sich in ihrem aktuellen Bereich wieder in Stabform zu verwandeln. Du kannst die Eigenschaft des Stabs erst nach einer Stunde erneut verwenden. Wenn die Trefferpunkte der Schlange auf 0 sinken, stirbt sie und nimmt wieder ihre Stabform an, woraufhin der Stab zerbricht und zerstört ist. Wenn die Schlange ihre Stabform annimmt, bevor sie alle Trefferpunkte verliert, erhält der Stab alle Trefferpunkte zurück."
  },
  {
    "id": "2024:stab-der-verkuemmerung",
    "slug": "stab-der-verkuemmerung",
    "source": "srd521",
    "edition": "2024",
    "name": "Stab der Verkümmerung",
    "category": "wand",
    "rarity": "rare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": 2,
    "weapon": {
      "category": "simple",
      "kind": "melee",
      "damage": {
        "dice": "1W6",
        "type": "bludgeoning"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [
        "versatile"
      ],
      "versatileDice": "1W8",
      "range": null,
      "propertiesText": "Vielseitig (1W8)",
      "mastery": "Umstoßen"
    },
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 3,
      "recharge": {
        "on": "dawn",
        "amount": {
          "dice": "1W3"
        }
      },
      "start": "full"
    },
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Verkümmerung",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieser Stab hat drei Ladungen und erhält täglich im Morgengrauen 1W3 verbrauchte Ladungen zurück.\n\nEr kann als magischer Kampfstab verwendet werden. Bei einem Treffer bewirkt er Schaden als normaler Kampfstab, und du kannst eine Ladung verbrauchen, um zusätzlich 2W10 nekrotischen Schaden zu bewirken und das Ziel zu einem SG-15-Konstitutionsrettungswurf zu zwingen.\n\nMisslingt der Wurf, so ist das Ziel eine Stunde lang bei allen Attributs- und Rettungswürfen im Nachteil, die Stärke oder Konstitution verwenden."
  },
  {
    "id": "2024:stab-der-waldlande",
    "slug": "stab-der-waldlande",
    "source": "srd521",
    "edition": "2024",
    "name": "Stab der Waldlande",
    "category": "staff",
    "rarity": "rare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": "durch einen Druiden",
    "cost": null,
    "bundle": 1,
    "weight": 2,
    "weapon": {
      "category": "simple",
      "kind": "melee",
      "damage": {
        "dice": "1W6",
        "type": "bludgeoning"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [
        "versatile"
      ],
      "versatileDice": "1W8",
      "range": null,
      "propertiesText": "Vielseitig (1W8)",
      "mastery": "Umstoßen"
    },
    "armor": null,
    "container": null,
    "bonus": 2,
    "contents": [],
    "charges": {
      "maximum": 6,
      "recharge": {
        "on": "dawn",
        "amount": {
          "dice": "1W6"
        }
      },
      "start": "full"
    },
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "stat",
            "stat": "spellAttackBonus",
            "operation": "add",
            "value": 2
          }
        }
      ],
      "powers": [
        {
          "name": "Dornenwand",
          "effect": {
            "kind": "spell",
            "spell": "Dornenwand"
          },
          "cost": {
            "kind": "charges",
            "amount": 6
          }
        },
        {
          "name": "Erwecken",
          "effect": {
            "kind": "spell",
            "spell": "Erwecken"
          },
          "cost": {
            "kind": "charges",
            "amount": 5
          }
        },
        {
          "name": "Mit Pflanzen sprechen",
          "effect": {
            "kind": "spell",
            "spell": "Mit Pflanzen sprechen"
          },
          "cost": {
            "kind": "charges",
            "amount": 3
          }
        },
        {
          "name": "Mit Tieren sprechen",
          "effect": {
            "kind": "spell",
            "spell": "Mit Tieren sprechen"
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        },
        {
          "name": "Rindenhaut",
          "effect": {
            "kind": "spell",
            "spell": "Rindenhaut"
          },
          "cost": {
            "kind": "charges",
            "amount": 2
          }
        },
        {
          "name": "Tiere oder Pflanzen aufspüren",
          "effect": {
            "kind": "spell",
            "spell": "Tiere oder Pflanzen aufspüren"
          },
          "cost": {
            "kind": "charges",
            "amount": 2
          }
        },
        {
          "name": "Tierfreundschaft",
          "effect": {
            "kind": "spell",
            "spell": "Tierfreundschaft"
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        },
        {
          "name": "Spurloses Gehen",
          "effect": {
            "kind": "spell",
            "spell": "Spurloses Gehen"
          },
          "cost": {
            "kind": "charges",
            "amount": 2
          }
        },
        {
          "name": "Baumform",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieser Stab hat sechs Ladungen und kann als magischer Kampfstab geführt werden. Dieser gewährt einen Bonus von +2 auf Angriffs- und Schadenswürfe, die mit ihm ausgeführt werden.\n\nWenn du ihn hältst, erhältst du einen Bonus von +2 auf Zauberangriffswürfe.\n\n**Zauber:** Wenn du den Stab hältst, kannst du einen der Zauber der nachstehenden Tabelle damit wirken (verwende deinen Zauberrettungswurf-SG). In der Tabelle ist angegeben, wie viele Ladungen du verbrauchen musst, um den Zauber zu wirken.\n\n| Zauber | Ladungskosten |\n| --- | --- |\n| Dornenwand | 6 |\n| Erwecken | 5 |\n| Mit Pflanzen sprechen | 3 |\n| Mit Tieren sprechen | 1 |\n| Rindenhaut | 2 |\n| Spurloses Gehen | 2 |\n| Tiere oder Pflanzen aufspüren | 2 |\n| Tierfreundschaft | 1 |\n\n**Baumform:** Du kannst eine magische Aktion ausführen, um ein Ende des Stabs in einem freien Bereich in den Erdboden einzupflanzen, und eine Ladung verbrauchen, um den Stab in einen gesunden Baum zu verwandeln. Der Baum ist 18 Meter hoch. Sein Stamm hat einen Durchmesser von 1,5 Metern, und die Krone erreicht einen Durchmesser von sechs Metern. Der Baum wirkt gewöhnlich, strahlt jedoch eine schwache Aura von Verwandlungsmagie aus, die mit dem Zauber Magie entdecken aufgespürt werden kann. Wenn du den Baum berührst und eine magische Aktion ausführst, verwandelst du den Stab wieder in seine normale Form. Kreaturen auf dem Baum stürzen ab, wenn der Baum wieder zu einem Stab wird.\n\n**Ladungen zurückerhalten:** Der Stab erhält täglich im Morgengrauen 1W6 verbrauchte Ladungen zurück. Wenn du die letzte Ladung verbraucht hast, würfle mit 1W20. Bei einer 1 verliert der Stab seine Eigenschaften und wird zu einem nichtmagischen Kampfstab."
  },
  {
    "id": "2024:stab-des-blitzes-und-donners",
    "slug": "stab-des-blitzes-und-donners",
    "source": "srd521",
    "edition": "2024",
    "name": "Stab des Blitzes und Donners",
    "category": "staff",
    "rarity": "veryRare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": 2,
    "weapon": {
      "category": "simple",
      "kind": "melee",
      "damage": {
        "dice": "1W6",
        "type": "bludgeoning"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [
        "versatile"
      ],
      "versatileDice": "1W8",
      "range": null,
      "propertiesText": "Vielseitig (1W8)",
      "mastery": "Umstoßen"
    },
    "armor": null,
    "container": null,
    "bonus": 2,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Blitz",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "free"
          },
          "uses": {
            "count": 1,
            "recharge": "dawn"
          }
        },
        {
          "name": "Donner",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "free"
          },
          "uses": {
            "count": 1,
            "recharge": "dawn"
          }
        },
        {
          "name": "Blitz und Donner",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "free"
          },
          "uses": {
            "count": 1,
            "recharge": "dawn"
          }
        },
        {
          "name": "Blitzschlag",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "free"
          },
          "uses": {
            "count": 1,
            "recharge": "dawn"
          }
        },
        {
          "name": "Donnerschlag",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "free"
          },
          "uses": {
            "count": 1,
            "recharge": "dawn"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieser Stab kann als magischer Kampfstab geführt werden. Der Kampfstab gewährt einen Bonus von +2 auf Angriffs- und Schadenswürfe, die mit ihm ausgeführt werden. Außerdem hat er die folgenden zusätzlichen Eigenschaften. Wurde eine dieser Eigenschaften verwendet, so kann sie erst ab dem nächsten Morgengrauen erneut verwendet werden.\n\n**Blitz:** Wenn du bei einem Nahkampfangriff mit dem Stab triffst, kannst du dem Ziel zusätzlich 2W6 Blitzschaden zufügen (keine Aktion erforderlich).\n\n**Donner:** Wenn du bei einem Nahkampfangriff mit dem Stab triffst, gibt er einen Donnerknall von sich, der bis zu 90 Meter weit zu hören ist (keine Aktion erforderlich). Das getroffene Ziel muss einen SG-17-Konstitutionsrettungswurf bestehen, oder es ist bis zum Ende deines nächsten Zugs betäubt.\n\n**Blitz und Donner:** Unmittelbar nachdem du bei einem Nahkampfangriff mit dem Stab getroffen hast, kannst du eine Bonusaktion ausführen, um die Eigenschaften Blitz und Donner (siehe oben) zugleich zu verwenden. Dabei verbrauchst du nicht die tägliche Verwendung der Eigenschaften, sondern nur die Verwendung dieser Eigenschaft.\n\n**Blitzschlag:** Du kannst eine magische Aktion ausführen und einen Blitzschlag entfesseln, der sich von der Spitze des Stabs in einer 1,5 Meter breiten, 36 Meter langen Linie ausbreitet. Jede Kreatur in dieser Line führt einen SG-17-Geschicklichkeitsrettungswurf aus. Misslingt der Wurf, so erleidet sie 9W6 Blitzschaden, anderenfalls die Hälfte.\n\n**Donnerschlag:** Du kannst eine magische Aktion ausführen, damit der Stab einen Donnerschlag von sich gibt, der bis zu 180 Meter weit zu hören ist.\n\nJede Kreatur in einer Ausströmung von 18 Metern, die von dir ausgeht, führt einen SG-17-Konstitutionsrettungswurf aus. Misslingt der Wurf, so erleidet die Kreatur 2W6 Schallschaden und ist eine Minute lang taub. Bei einem erfolgreichen Rettungswurf erleidet die Kreatur nur halb so viel Schaden."
  },
  {
    "id": "2024:stab-des-feuers",
    "slug": "stab-des-feuers",
    "source": "srd521",
    "edition": "2024",
    "name": "Stab des Feuers",
    "category": "staff",
    "rarity": "veryRare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": "durch einen Druiden, Hexenmeister, Magier oder Zauberer",
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 10,
      "recharge": {
        "on": "dawn",
        "amount": {
          "dice": "1W6+4"
        }
      },
      "start": "full"
    },
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "damageDefense",
            "defense": "resistance",
            "damageType": "fire"
          }
        }
      ],
      "powers": [
        {
          "name": "Brennende Hände",
          "effect": {
            "kind": "spell",
            "spell": "Brennende Hände"
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        },
        {
          "name": "Feuerball",
          "effect": {
            "kind": "spell",
            "spell": "Feuerball"
          },
          "cost": {
            "kind": "charges",
            "amount": 3
          }
        },
        {
          "name": "Feuerwand",
          "effect": {
            "kind": "spell",
            "spell": "Feuerwand"
          },
          "cost": {
            "kind": "charges",
            "amount": 4
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Stab hältst, bist du gegen Feuerschaden resistent.\n\n**Zauber:** Der Stab hat zehn Ladungen. Wenn du ihn hältst, kannst du einen der Zauber der nachstehenden Tabelle damit wirken (verwende deinen Zauberrettungswurf-SG). In der Tabelle ist angegeben, wie viele Ladungen du verbrauchen musst, um den Zauber zu wirken.\n\n| Zauber | Ladungskosten | Zauber | Ladungskosten |\n| --- | --- | --- | --- |\n| Brennende Hände | 1 | Feuerwand | 4 |\n| Feuerball | 3 |  |  |\n\n**Ladungen zurückerhalten:** Der Stab erhält täglich im Morgengrauen 1W6+4 verbrauchte Ladungen zurück. Wenn du die letzte Ladung verbraucht hast, würfle mit 1W20. Bei einer 1 zerfällt der Stab zu Asche und ist damit zerstört."
  },
  {
    "id": "2024:stab-des-frosts",
    "slug": "stab-des-frosts",
    "source": "srd521",
    "edition": "2024",
    "name": "Stab des Frosts",
    "category": "staff",
    "rarity": "veryRare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": "durch einen Druiden, Hexenmeister, Magier oder Zauberer",
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 10,
      "recharge": {
        "on": "dawn",
        "amount": {
          "dice": "1W6+4"
        }
      },
      "start": "full"
    },
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "damageDefense",
            "defense": "resistance",
            "damageType": "cold"
          }
        }
      ],
      "powers": [
        {
          "name": "Eissturm",
          "effect": {
            "kind": "spell",
            "spell": "Eissturm"
          },
          "cost": {
            "kind": "charges",
            "amount": 4
          }
        },
        {
          "name": "Eiswand",
          "effect": {
            "kind": "spell",
            "spell": "Eiswand"
          },
          "cost": {
            "kind": "charges",
            "amount": 4
          }
        },
        {
          "name": "Kältekegel",
          "effect": {
            "kind": "spell",
            "spell": "Kältekegel"
          },
          "cost": {
            "kind": "charges",
            "amount": 5
          }
        },
        {
          "name": "Nebelwolke",
          "effect": {
            "kind": "spell",
            "spell": "Nebelwolke"
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Stab hältst, bist du gegen Kälteschaden resistent.\n\n**Zauber:** Der Stab hat zehn Ladungen. Wenn du ihn hältst, kannst du einen der Zauber der nachstehenden Tabelle damit wirken (verwende deinen Zauberrettungswurf-SG). In der Tabelle ist angegeben, wie viele Ladungen du verbrauchen musst, um den Zauber zu wirken.\n\n| Zauber | Ladungskosten | Zauber | Ladungskosten |\n| --- | --- | --- | --- |\n| Eissturm | 4 | Kältekegel | 5 |\n| Eiswand | 4 | Nebelwolke | 1 |\n\n**Ladungen zurückerhalten:** Der Stab erhält täglich im Morgengrauen 1W6+4 verbrauchte Ladungen zurück. Wenn du die letzte Ladung verbraucht hast, würfle mit 1W20. Bei einer 1 wird der Stab zu Wasser und ist damit zerstört."
  },
  {
    "id": "2024:stab-des-schlagens",
    "slug": "stab-des-schlagens",
    "source": "srd521",
    "edition": "2024",
    "name": "Stab des Schlagens",
    "category": "staff",
    "rarity": "veryRare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": 2,
    "weapon": {
      "category": "simple",
      "kind": "melee",
      "damage": {
        "dice": "1W6",
        "type": "bludgeoning"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [
        "versatile"
      ],
      "versatileDice": "1W8",
      "range": null,
      "propertiesText": "Vielseitig (1W8)",
      "mastery": "Umstoßen"
    },
    "armor": null,
    "container": null,
    "bonus": 3,
    "contents": [],
    "charges": {
      "maximum": 10,
      "recharge": {
        "on": "dawn",
        "amount": {
          "dice": "1W6+4"
        }
      },
      "start": "full"
    },
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Kraftschlag",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "chosenCharges",
            "min": 1,
            "max": 3
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieser Stab kann als magischer Kampfstab geführt werden. Der Kampfstab gewährt einen Bonus von +3 auf Angriffs- und Schadenswürfe, die mit ihm ausgeführt werden.\n\nDer Stab hat zehn Ladungen. Wenn du bei einem Nahkampfangriff mit ihm triffst, kannst du bis zu drei Ladungen verbrauchen. Das Ziel erleidet für jede verbrauchte Ladung zusätzlich 1W6 Energieschaden.\n\n**Ladungen zurückerhalten:** Der Stab erhält täglich im Morgengrauen 1W6+4 verbrauchte Ladungen zurück. Wenn du die letzte Ladung verbraucht hast, würfle mit 1W20. Bei einer 1 wird der Stab zu einem nichtmagischen Kampfstab."
  },
  {
    "id": "2024:stachel-eisen",
    "slug": "stachel-eisen",
    "source": "srd521",
    "edition": "2024",
    "name": "Stachel, Eisen",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 1,
      "coin": "gp"
    },
    "weight": 0.25,
    "bundle": 10,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Eisenstachel gibt es in Bündeln zu je zehn Stück.\n\nAls Verwenden-Aktion kannst du einen Eisenstachel mit einem stumpfen Gegenstand wie einem leichten Hammer in Holz, Erde oder ähnliches Material treiben. So kannst du eine Tür verrammeln, oder du kannst ein Seil oder eine Kette am Stachel befestigen."
  },
  {
    "id": "2024:stange",
    "slug": "stange",
    "source": "srd521",
    "edition": "2024",
    "name": "Stange",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 5,
      "coin": "cp"
    },
    "weight": 3.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "rollMode",
            "scope": {
              "test": "abilityCheck",
              "skill": "athletics",
              "against": "jumping"
            },
            "mode": "advantage"
          }
        }
      ],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Eine Stange ist drei Meter lang. Du kannst sie verwenden, um etwas zu berühren, das bis zu drei Meter weit entfernt ist. Wenn du im Rahmen eines Hoch- oder Weitsprungs einen Stärkewurf (Athletik) ausführen musst und beim Springen die Stange verwenden kannst, bist du beim Wurf im Vorteil."
  },
  {
    "id": "2024:staub-der-trockenheit",
    "slug": "staub-der-trockenheit",
    "source": "srd521",
    "edition": "2024",
    "name": "Staub der Trockenheit",
    "category": "wondrous",
    "rarity": "uncommon",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 10,
      "recharge": null,
      "start": {
        "dice": "1W6+4"
      }
    },
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Streuen",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieses kleine Paket enthält 1W6+4 Prisen Staub.\n\nDu kannst als Verwenden-Aktion eine Prise des Staubs auf Wasser streuen und dadurch einen Wasserwürfel von bis zu 4,5 Metern in ein murmelgroßes Kügelchen verwandeln, das beim bestäubten Bereich schwebt oder liegt. Das Gewicht des Kügelchens ist vernachlässigbar. Eine Kreatur kann die Verwenden-Aktion ausführen und das Kügelchen kraftvoll gegen eine harte Oberfläche werfen, damit es zerspringt und das absorbierte Wasser wieder freisetzt. Dadurch wird das Kügelchen zerstört und seine Magie beendet.\n\nDu kannst als Verwenden-Aktion eine Prise des Staubs auf einen Elementar im Abstand von bis zu 1,5 Metern von dir streuen, der überwiegend aus Wasser besteht (wie ein Wasserelementar). Der bestäubte Elementar führt einen SG-13-Konstitutionsrettungswurf aus. Misslingt der Wurf, so erleidet er 10W6 nekrotischen Schaden, anderenfalls die Hälfte."
  },
  {
    "id": "2024:staub-des-niesens-und-erstickens",
    "slug": "staub-des-niesens-und-erstickens",
    "source": "srd521",
    "edition": "2024",
    "name": "Staub des Niesens und Erstickens",
    "category": "wondrous",
    "rarity": "uncommon",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Werfen",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "consume"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieses Pulver wird in einem kleinen Behälter gefunden und sieht wie Staub des Verschwindens aus. Auch der Zauber Identifizieren identifiziert es als solchen. Es ist ausreichend für einen Einsatz.\n\nDu kannst den Staub als Verwenden-Aktion in die Luft werfen und dich selbst sowie jede Kreatur innerhalb einer Ausströmung von neun Metern, die von dir ausgeht, zu einem SG-15-Konstitutionsrettungswurf zwingen. Elementare, Konstrukte, Pflanzen, Schlicke und Untote bestehen den Rettungswurf automatisch.\n\nMisslingt der Wurf, so beginnt die Kreatur unkontrolliert zu niesen und zu ersticken, und sie ist kampfunfähig. Sie wiederholt den Rettungswurf am Ende jedes ihrer Züge. Bei einem Erfolg endet der Effekt bei ihr. Der Effekt endet auch bei jeder Kreatur, auf die der Zauber Schwache Genesung gewirkt wird."
  },
  {
    "id": "2024:staub-des-verschwindens",
    "slug": "staub-des-verschwindens",
    "source": "srd521",
    "edition": "2024",
    "name": "Staub des Verschwindens",
    "category": "wondrous",
    "rarity": "uncommon",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Werfen",
          "effect": {
            "kind": "actions",
            "actions": [
              {
                "kind": "effect",
                "targets": {
                  "allies": 99,
                  "perSlotAbove": 0
                },
                "duration": {
                  "concentration": false,
                  "rounds": null
                },
                "changes": [],
                "condition": "invisible"
              }
            ]
          },
          "cost": {
            "kind": "consume"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieses Pulver ähnelt feinem Sand. Es ist ausreichend für einen Einsatz. Wenn du eine Verwenden-Aktion ausführst, um den Staub in die Luft zu werfen, seid du und alle Kreaturen und Gegenstände innerhalb einer Ausströmung von drei Metern, die von dir ausgeht, 2W4 Minuten lang unsichtbar. Die Dauer gilt für alle Ziele gleichermaßen. Der Staub wird verbraucht, wenn seine Magie wirkt. Wenn eine betroffene Kreatur einen Angriffswurf ausführt, der Schaden bewirkt, oder wenn sie einen Zauber wirkt, endet der Zustand Unsichtbar bei ihr sofort."
  },
  {
    "id": "2024:stein-der-erdelementar-herrschaft",
    "slug": "stein-der-erdelementar-herrschaft",
    "source": "srd521",
    "edition": "2024",
    "name": "Stein der Erdelementar-Herrschaft",
    "category": "wondrous",
    "rarity": "rare",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Herbeirufen",
          "effect": {
            "kind": "actions",
            "actions": [
              {
                "kind": "summon",
                "creatures": [
                  "Erdelementar"
                ],
                "count": 1,
                "exclusive": false
              }
            ]
          },
          "cost": {
            "kind": "free"
          },
          "uses": {
            "count": 1,
            "recharge": "dawn"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du mit diesem 2,5 Kilogramm schweren Stein den Boden berührst, kannst du eine magische Aktion ausführen, um einen Erdelementar herbeizurufen. Dieser erscheint in einem freien Bereich deiner Wahl im Abstand von bis zu neun Metern von dir, gehorcht deinen Befehlen und ist bei deinem Initiativewert unmittelbar nach dir am Zug. Der Elementar verschwindet, wenn eine Stunde vergangen ist, er stirbt oder du ihn als Bonusaktion verwirfst. Der Stein kann erst ab dem nächsten Morgengrauen erneut auf diese Weise verwendet werden."
  },
  {
    "id": "2024:stein-des-gluecks-gluecksstein",
    "slug": "stein-des-gluecks-gluecksstein",
    "source": "srd521",
    "edition": "2024",
    "name": "Stein des Glücks (Glücksstein)",
    "category": "wondrous",
    "rarity": "uncommon",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "d20Bonus",
            "scope": {
              "test": "abilityCheck"
            },
            "amount": 1
          }
        },
        {
          "change": {
            "kind": "d20Bonus",
            "scope": {
              "test": "savingThrow"
            },
            "amount": 1
          }
        }
      ],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen polierten Achat mit dir führst, erhältst du einen Bonus von +1 auf Attributs- und Rettungswürfe."
  },
  {
    "id": "2024:steine-der-verstaendigung",
    "slug": "steine-der-verstaendigung",
    "source": "srd521",
    "edition": "2024",
    "name": "Steine der Verständigung",
    "category": "wondrous",
    "rarity": "uncommon",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Verständigung",
          "effect": {
            "kind": "spell",
            "spell": "Verständigung"
          },
          "cost": {
            "kind": "free"
          },
          "uses": {
            "count": 1,
            "recharge": "dawn"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Steine der Verständigung gibt es in Paaren, die einander gleichen, sodass ihre Zusammengehörigkeit gut erkennbar ist. Wenn du einen der Steine berührst, kannst du den Zauber Verständigung damit wirken. Das Ziel ist der Träger des anderen Steins. Wenn der andere Stein keinen Träger hat, erfährst du dies, sobald du den Stein berührst, sodass du den Zauber nicht wirkst.\n\nWurde mit einem der Steine Verständigung gewirkt, so können die Steine erst ab dem nächsten Morgengrauen erneut verwendet werden. Wird ein Stein des Paars zerstört, so wird der andere nichtmagisch."
  },
  {
    "id": "2024:stiefel-der-elfen",
    "slug": "stiefel-der-elfen",
    "source": "srd521",
    "edition": "2024",
    "name": "Stiefel der Elfen",
    "category": "wondrous",
    "rarity": "uncommon",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "rollMode",
            "scope": {
              "test": "abilityCheck",
              "skill": "stealth"
            },
            "mode": "advantage"
          }
        }
      ],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diese Stiefel trägst, sind deine Schritte unabhängig vom Untergrund geräuschlos.\n\nAußerdem bist du bei Geschicklichkeitswürfen (Heimlichkeit) im Vorteil."
  },
  {
    "id": "2024:stiefel-der-geschwindigkeit",
    "slug": "stiefel-der-geschwindigkeit",
    "source": "srd521",
    "edition": "2024",
    "name": "Stiefel der Geschwindigkeit",
    "category": "wondrous",
    "rarity": "rare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [
        {
          "changes": [
            {
              "kind": "stat",
              "stat": "speed",
              "operation": "multiply",
              "value": 2
            }
          ]
        }
      ],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diese Stiefel trägst, du kannst eine Bonusaktion ausführen, um ihre Hacken gegeneinanderzuschlagen. In diesem Fall verdoppeln die Stiefel deine Bewegungsrate, und jede Kreatur, die einen Gelegenheitsangriff gegen dich ausführt, ist beim Angriffswurf im Nachteil. Du kannst den Effekt beenden, indem du die Hacken erneut gegeneinanderschlägst.\n\nWenn du die Eigenschaft der Stiefel zehn Minuten lang verwendet hast, steht die Magie erst wieder zur Verfügung, nachdem du eine lange Rast beendet hast."
  },
  {
    "id": "2024:stiefel-der-winterlande",
    "slug": "stiefel-der-winterlande",
    "source": "srd521",
    "edition": "2024",
    "name": "Stiefel der Winterlande",
    "category": "wondrous",
    "rarity": "uncommon",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "damageDefense",
            "defense": "resistance",
            "damageType": "cold"
          }
        }
      ],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Diese Pelzstiefel sind bequem und warm. Wenn du sie trägst, erhältst du die folgenden Vorzüge:\n\n**Kälteresistenz:** Du bist gegen Kälteschaden resistent und kannst Temperaturen von −18 Grad Celsius und darunter ohne zusätzlichen Schutz ertragen.\n\n**Winterschreiter:** Du ignorierst schwieriges Gelände, das durch Eis oder Schnee verursacht wird."
  },
  {
    "id": "2024:stiefel-des-schreitens-und-springens",
    "slug": "stiefel-des-schreitens-und-springens",
    "source": "srd521",
    "edition": "2024",
    "name": "Stiefel des Schreitens und Springens",
    "category": "wondrous",
    "rarity": "uncommon",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "stat",
            "stat": "speed",
            "operation": "atLeast",
            "value": 9
          }
        }
      ],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diese Stiefel trägst, hast du eine Bewegungsrate von neun Metern (sofern sie nicht ohnehin darüber liegt), die nicht von Gewicht über deine Traglast hinaus oder durch schwere Rüstung verringert wird.\n\nDu kannst in jedem deiner Züge einmal bis zu neun Meter weit springen und dabei nur drei Meter Bewegung verbrauchen."
  },
  {
    "id": "2024:stiefel-des-schwebens",
    "slug": "stiefel-des-schwebens",
    "source": "srd521",
    "edition": "2024",
    "name": "Stiefel des Schwebens",
    "category": "wondrous",
    "rarity": "rare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Schweben",
          "effect": {
            "kind": "spell",
            "spell": "Schweben"
          },
          "cost": {
            "kind": "free"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diese Stiefel trägst, kannst du Schweben auf dich selbst wirken."
  },
  {
    "id": "2024:stirnband-der-intelligenz",
    "slug": "stirnband-der-intelligenz",
    "source": "srd521",
    "edition": "2024",
    "name": "Stirnband der Intelligenz",
    "category": "wondrous",
    "rarity": "uncommon",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "stat",
            "stat": "intelligence",
            "operation": "atLeast",
            "value": 19
          }
        }
      ],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du dieses Stirnband trägst, beträgt dein Intelligenzwert 19. Beträgt dein Intelligenzwert ohnehin mindestens 19, so hat es keinen Effekt auf dich."
  },
  {
    "id": "2024:streitaxt",
    "slug": "streitaxt",
    "source": "srd521",
    "edition": "2024",
    "name": "Streitaxt",
    "category": "weapon",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 10,
      "coin": "gp"
    },
    "weight": 2,
    "bundle": 1,
    "weapon": {
      "category": "martial",
      "kind": "melee",
      "damage": {
        "dice": "1W8",
        "type": "slashing"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [
        "versatile"
      ],
      "versatileDice": "1W10",
      "range": null,
      "propertiesText": "Vielseitig (1W10)",
      "mastery": "Umstoßen"
    },
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Vielseitig:** Waffen mit der Eigenschaft Vielseitig können mit einer Hand oder mit zwei Händen geführt werden. Mit der Eigenschaft wird ein Schadenswert in Klammern genannt. Diesen Schaden bewirkt die Waffe, wenn sie mit zwei Händen geführt wird, um einen Nahkampfangriff auszuführen.\n\n**Meisterschaft – Umstoßen:** Wenn du eine Kreatur mit dieser Waffe triffst, kannst du sie zu einem Konstitutionsrettungswurf (SG 8 plus Attributsmodifikator für den Angriffswurf plus dein Übungsbonus) zwingen. Misslingt der Wurf, so wird die Kreatur umgestoßen und hat den Zustand Liegend."
  },
  {
    "id": "2024:streitkolben",
    "slug": "streitkolben",
    "source": "srd521",
    "edition": "2024",
    "name": "Streitkolben",
    "category": "weapon",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 5,
      "coin": "gp"
    },
    "weight": 2,
    "bundle": 1,
    "weapon": {
      "category": "simple",
      "kind": "melee",
      "damage": {
        "dice": "1W6",
        "type": "bludgeoning"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [],
      "versatileDice": null,
      "range": null,
      "propertiesText": "−",
      "mastery": "Auslaugen"
    },
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Meisterschaft – Auslaugen:** Wenn du eine Kreatur mit dieser Waffe triffst, ist diese Kreatur bei ihrem nächsten Angriffswurf vor Beginn deines nächsten Zugs im Nachteil."
  },
  {
    "id": "2024:streitkolben-des-niederstreckens",
    "slug": "streitkolben-des-niederstreckens",
    "source": "srd521",
    "edition": "2024",
    "name": "Streitkolben des Niederstreckens",
    "category": "weapon",
    "rarity": "rare",
    "variant": "Streitkolben",
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": 2,
    "weapon": {
      "category": "simple",
      "kind": "melee",
      "damage": {
        "dice": "1W6",
        "type": "bludgeoning"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [],
      "versatileDice": null,
      "range": null,
      "propertiesText": "−",
      "mastery": "Auslaugen"
    },
    "armor": null,
    "container": null,
    "bonus": 1,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "weaponDamageDice",
            "dice": "7",
            "damageType": "bludgeoning",
            "when": "thisWeapon",
            "onNatural20": true
          }
        },
        {
          "change": {
            "kind": "weaponDamageDice",
            "dice": "7",
            "damageType": "bludgeoning",
            "when": "thisWeapon",
            "onNatural20": true,
            "against": "constructs"
          }
        }
      ],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Du erhältst einen Bonus von +1 auf Angriffs- und Schadenswürfe, die du mit dieser magischen Waffe ausführst. Der Bonus erhöht sich auf +3, wenn du mit der Waffe ein Konstrukt angreifst.\n\nWürfelst du bei einem Angriffswurf mit dieser Waffe eine 20, so erleidet das Ziel zusätzlich 7 Wuchtschaden (oder 14 Wuchtschaden, wenn es ein Konstrukt ist). Wenn ein Konstrukt nach Erleiden dieses Schadens nicht mehr als 25 Trefferpunkte hat, wird es zerstört."
  },
  {
    "id": "2024:streitkolben-des-terrors",
    "slug": "streitkolben-des-terrors",
    "source": "srd521",
    "edition": "2024",
    "name": "Streitkolben des Terrors",
    "category": "weapon",
    "rarity": "rare",
    "variant": "Streitkolben",
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": 2,
    "weapon": {
      "category": "simple",
      "kind": "melee",
      "damage": {
        "dice": "1W6",
        "type": "bludgeoning"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [],
      "versatileDice": null,
      "range": null,
      "propertiesText": "−",
      "mastery": "Auslaugen"
    },
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 3,
      "recharge": {
        "on": "dawn",
        "amount": {
          "dice": "1W3"
        }
      },
      "start": "full"
    },
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Woge des Terrors",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Diese magische Waffe hat drei Ladungen und erhält täglich im Morgengrauen 1W3 verbrauchte Ladungen zurück. Wenn du die Waffe hältst, kannst du eine magische Aktion ausführen und eine Ladung verbrauchen, um eine Woge des Schreckens zu entfesseln. Jede Kreatur deiner Wahl im Abstand von bis zu neun Metern von dir muss einen SG-15-Weisheitsrettungswurf bestehen, oder sie ist eine Minute lang verängstigt. Eine auf diese Weise verängstigte Kreatur muss ihre Züge darauf verwenden, sich so weit wie möglich von dir zu entfernen, und sie kann keine Gelegenheitsangriffe ausführen. Als Aktion kann sie nur die Spurt-Aktion ausführen oder versuchen, sich von einem Effekt zu befreien, der sie in ihrer Bewegung einschränkt. Kann die Kreatur sich nirgendwohin bewegen, so kann sie eine Ausweichaktion ausführen.\n\nDie Kreatur wiederholt den Rettungswurf am Ende jedes ihrer Züge. Bei einem Erfolg endet der Effekt bei ihr."
  },
  {
    "id": "2024:streitkolben-des-zusammenbruchs",
    "slug": "streitkolben-des-zusammenbruchs",
    "source": "srd521",
    "edition": "2024",
    "name": "Streitkolben des Zusammenbruchs",
    "category": "weapon",
    "rarity": "rare",
    "variant": "Streitkolben",
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": 2,
    "weapon": {
      "category": "simple",
      "kind": "melee",
      "damage": {
        "dice": "1W6",
        "type": "bludgeoning"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [],
      "versatileDice": null,
      "range": null,
      "propertiesText": "−",
      "mastery": "Auslaugen"
    },
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "weaponDamageDice",
            "dice": "2W6",
            "damageType": "radiant",
            "when": "thisWeapon",
            "against": "fiendsAndUndead"
          }
        }
      ],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du mit dieser magischen Waffe einen Unhold oder Untoten triffst, erleidet diese Kreatur zusätzlich 2W6 gleißenden Schaden. Wenn das Ziel nach Erleiden dieses Schadens nicht mehr als 25 Trefferpunkte hat, muss es einen SG-15-Weisheitsrettungswurf bestehen, oder es wird zerstört. Bei einem erfolgreichen Rettungswurf ist die Kreatur bis zum Ende deines nächsten Zugs verängstigt.\n\n**Licht:** Wenn du diese Waffe hältst, spendet sie in einem Radius von sechs Metern helles Licht und in einem Radius von weiteren sechs Metern dämmriges Licht."
  },
  {
    "id": "2024:talisman-des-absolut-boesen",
    "slug": "talisman-des-absolut-boesen",
    "source": "srd521",
    "edition": "2024",
    "name": "Talisman des Absolut Bösen",
    "category": "wondrous",
    "rarity": "legendary",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 6,
      "recharge": null,
      "start": "full"
    },
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "stat",
            "stat": "spellAttackBonus",
            "operation": "add",
            "value": 2
          }
        }
      ],
      "powers": [
        {
          "name": "Absolutes Ende",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieser Gegenstand ist das Symbol des reuelosen Bösen. Kreaturen außer Unholden und Untoten, die ihn berühren, erleiden 8W6 nekrotischen Schaden. Solange sie den Talisman tragen oder halten, erleiden sie den Schaden am Ende jedes ihrer Züge erneut.\n\n**Absolutes Ende:** Der Talisman hat sechs Ladungen. Wenn du den Talisman trägst oder hältst, kannst du eine magische Aktion ausführen und eine Ladung verbrauchen, um auf eine Kreatur auf dem Boden im Abstand von bis zu 36 Metern von dir zu zielen, die du sehen kannst. Unter dem Ziel öffnet sich ein feuriger Erdspalt, und das Ziel führt einen SG-20-Geschicklichkeitsrettungswurf aus. Wenn das Ziel ein celestisches Wesen ist, so ist es beim Rettungswurf im Nachteil. Misslingt der Wurf, so fällt das Ziel in den Spalt, wird zerstört und hinterlässt keinerlei Überreste. Bei einem erfolgreichen Rettungswurf stürzt das Ziel nicht in den Spalt, erleidet durch das Martyrium jedoch 4W6 psychischen Schaden. In jedem Fall schließt sich der Spalt danach und hinterlässt seinerseits keine Spuren. Wenn du die letzte Ladung verbraucht hast, löst sich der Talisman in übelriechenden Schleim auf und ist zerstört.\n\n**Heiliges Symbol:** Du kannst den Talisman als heiliges Symbol verwenden. Wenn du ihn trägst oder hältst, erhältst du einen Bonus von +2 auf Zauberangriffswürfe."
  },
  {
    "id": "2024:talisman-des-nichts",
    "slug": "talisman-des-nichts",
    "source": "srd521",
    "edition": "2024",
    "name": "Talisman des Nichts",
    "category": "wondrous",
    "rarity": "legendary",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "rollMode",
            "scope": {
              "test": "abilityCheck",
              "skill": "arcana",
              "against": "sphereOfAnnihilation"
            },
            "mode": "advantage"
          }
        }
      ],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Talisman trägst oder hältst, bist du bei allen Intelligenzwürfen (Arkane Kunde) im Vorteil, die du ausführst, um eine Kugel der Auslöschung zu kontrollieren. Wenn du außerdem zu Beginn deines Zugs eine Kugel der Auslöschung kontrollierst, kannst du eine magische Aktion ausführen und sie um drei Meter plus eine Anzahl von Metern in Höhe des Dreifachen deines Intelligenzmodifikators zu bewegen. Diese Bewegung muss nicht in gerader Linie verlaufen."
  },
  {
    "id": "2024:talisman-des-reinen-guten",
    "slug": "talisman-des-reinen-guten",
    "source": "srd521",
    "edition": "2024",
    "name": "Talisman des Reinen Guten",
    "category": "wondrous",
    "rarity": "legendary",
    "variant": null,
    "attunement": true,
    "attunementRequirement": "durch einen Kleriker oder Paladin",
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 7,
      "recharge": null,
      "start": "full"
    },
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "stat",
            "stat": "spellAttackBonus",
            "operation": "add",
            "value": 2
          }
        }
      ],
      "powers": [
        {
          "name": "Reiner Tadel",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieser Talisman ist ein mächtiges Symbol des Guten. Unholde und Untote, die ihn berühren, erleiden 8W6 gleißenden Schaden. Solange sie den Talisman tragen oder halten, erleiden sie den Schaden am Ende jedes ihrer Züge erneut.\n\n**Heiliges Symbol:** Du kannst den Talisman als heiliges Symbol verwenden. Wenn du ihn trägst oder hältst, erhältst du einen Bonus von +2 auf Zauberangriffswürfe.\n\n**Reiner Tadel:** Der Talisman hat sieben Ladungen. Wenn du den Talisman trägst oder hältst, kannst du eine magische Aktion ausführen und eine Ladung verbrauchen, um auf eine Kreatur auf dem Boden im Abstand von bis zu 36 Metern von dir zu zielen, die du sehen kannst. Unter dem Ziel öffnet sich ein feuriger Erdspalt, und das Ziel führt einen SG-20-Geschicklichkeitsrettungswurf aus. Wenn das Ziel ein Unhold oder ein Untoter ist, so ist es beim Rettungswurf im Nachteil. Misslingt der Wurf, so fällt das Ziel in den Spalt, wird zerstört und hinterlässt keinerlei Überreste. Bei einem erfolgreichen Rettungswurf stürzt das Ziel nicht in den Spalt, erleidet durch das Martyrium jedoch 4W6 psychischen Schaden. In jedem Fall schließt sich der Spalt danach und hinterlässt seinerseits keine Spuren. Wenn du die letzte Ladung verbraucht hast, löst sich der Talisman in goldene Lichtfunken auf und ist zerstört."
  },
  {
    "id": "2024:tanzendes-schwert",
    "slug": "tanzendes-schwert",
    "source": "srd521",
    "edition": "2024",
    "name": "Tanzendes Schwert",
    "category": "weapon",
    "rarity": "veryRare",
    "variant": "Krummsäbel, Kurzschwert, Langschwert, Rapier oder Zweihandschwert",
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Du kannst eine Bonusaktion ausführen, um diese magische Waffe in die Luft zu werfen.\n\nIn diesem Fall beginnt sie zu schweben, fliegt bis zu neun Meter weit und greift eine Kreatur deiner Wahl im Abstand von bis zu 1,5 Metern von sich an. Die Waffe verwendet deinen Angriffswurf und fügt Schadenswürfen deinen Attributsmodifikator hinzu.\n\nSolange die Waffe schwebt, kannst du eine Bonusaktion ausführen, um sie bis zu neun Meter weit an einen anderen Ort im Abstand von bis zu neun Metern von dir fliegen zu lassen. Als Teil derselben Bonusaktion kannst du die Waffe eine Kreatur im Abstand von bis zu 1,5 Metern von sich angreifen lassen.\n\nWenn die schwebende Waffe viermal angegriffen hat, fliegt sie zu dir und versucht, in deine Hand zurückzukehren. Falls du keine Hand frei hast, fällt die Waffe in deinem Bereich zu Boden. Falls die Waffe keinen freien Weg zu dir finden kann, bewegt sie sich so weit wie möglich in deine Richtung und fällt dann zu Boden. Sie hört auch auf zu schweben, wenn du sie ergreifst oder dich weiter als neun Meter von ihr entfernst."
  },
  {
    "id": "2024:tinte",
    "slug": "tinte",
    "source": "srd521",
    "edition": "2024",
    "name": "Tinte",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 10,
      "coin": "gp"
    },
    "weight": null,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Tinte gibt es in Flaschen zu je 30 ml (ausreichend für etwa 500 Seiten)."
  },
  {
    "id": "2024:tintenfueller",
    "slug": "tintenfueller",
    "source": "srd521",
    "edition": "2024",
    "name": "Tintenfüller",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 2,
      "coin": "cp"
    },
    "weight": null,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Um mit Tinte zu schreiben oder zu zeichnen, ist ein Tintenfüller erforderlich."
  },
  {
    "id": "2024:topf-eisen",
    "slug": "topf-eisen",
    "source": "srd521",
    "edition": "2024",
    "name": "Topf, Eisen",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 2,
      "coin": "gp"
    },
    "weight": 5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Ein Eisentopf fasst bis zu 4 Liter."
  },
  {
    "id": "2024:toepferwerkzeug",
    "slug": "toepferwerkzeug",
    "source": "srd521",
    "edition": "2024",
    "name": "Töpferwerkzeug",
    "category": "tool",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 10,
      "coin": "gp"
    },
    "weight": 1.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Attribut:** Intelligenz Gewicht: 1,5 kg\n\n**Verwenden:** Bestimmen, was ein Keramikbehälter in den letzten 24 Stunden enthalten hat (SG 15)\n\n**Herstellen:** Krug, Lampe"
  },
  {
    "id": "2024:tragbares-loch",
    "slug": "tragbares-loch",
    "source": "srd521",
    "edition": "2024",
    "name": "Tragbares Loch",
    "category": "wondrous",
    "rarity": "rare",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": {
      "capacity": null,
      "weightless": true
    },
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieses feine schwarze Tuch ist seidenweich und auf die Größe eines Taschentuchs zusammengefaltet. Ausgebreitet ist es ein kreisrund und hat einen Durchmesser von 1,8 Metern.\n\nDu kannst eine magische Aktion ausführen, um das Tragbare Loch zu entfalten und auf oder an einer festen Oberfläche zu platzieren. Daraufhin erzeugt das Tragbare Loch ein drei Meter tiefes extradimensionales Loch. Der zylindrische Raum im Inneren des Lochs befindet sich auf einer anderen Existenzebene. Das Loch kann also nicht dazu verwendet werden, Durchgänge zu öffnen. Eine Kreatur innerhalb eines offenen Tragbaren Lochs kann dieses verlassen, indem sie hinausklettert.\n\nDu kannst eine magische Aktion ausführen und ein Tragbares Loch schließen, indem du das Tuch an den Rändern greifst und zusammenfaltest.\n\nWenn der Stoff gefaltet wird, schließt sich das Loch, und Kreaturen oder Gegenstände darin bleiben im extradimensionalen Raum. Das Loch wiegt unabhängig von seinem Inhalt praktisch nichts.\n\nWenn das Loch zusammengefaltet ist, kann eine Kreatur im Inneren des extradimensionalen Raums als Aktion einen SG-10-Stärkewurf (Athletik) ausführen. Bei einem Erfolg verlässt die Kreatur das Tragbare Loch und erscheint im Abstand von bis zu 1,5 Metern außerhalb davon. Ein geschlossenes Tragbares Loch enthält genug Atemluft für eine Stunde (geteilt durch die Anzahl atmender Kreaturen darin).\n\nWenn ein Tragbares Loch in den extradimensionalen Raum eines Nimmervollen Beutels, eines Praktischen Rucksacks oder eines ähnlichen Gegenstands gelangt, zerstört dies sofort beide Gegenstände, und ein Tor in die Astralebene öffnet sich. Das Tor erscheint dort, wo der eine Gegenstand in den anderen gelangt ist. Alle Kreaturen, die sich im Abstand von bis zu drei Metern vom Tor befinden und nicht über vollständige Deckung verfügen, werden hineingezogen und an einen zufälligen Ort auf der Astralebene transportiert. Dann schließt sich das Tor. Das Tor funktioniert nur in eine Richtung und kann nicht wieder geöffnet werden."
  },
  {
    "id": "2024:trank-der-gasfoermigen-gestalt",
    "slug": "trank-der-gasfoermigen-gestalt",
    "source": "srd521",
    "edition": "2024",
    "name": "Trank der Gasförmigen Gestalt",
    "category": "potion",
    "rarity": "rare",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Trinken",
          "effect": {
            "kind": "actions",
            "actions": [
              {
                "kind": "effect",
                "targets": {
                  "allies": 1,
                  "perSlotAbove": 0
                },
                "duration": {
                  "concentration": false,
                  "rounds": null
                },
                "changes": [
                  {
                    "kind": "movement",
                    "mode": "fly",
                    "value": 3
                  },
                  {
                    "kind": "rollMode",
                    "scope": {
                      "test": "savingThrow",
                      "ability": "strength"
                    },
                    "mode": "advantage"
                  },
                  {
                    "kind": "rollMode",
                    "scope": {
                      "test": "savingThrow",
                      "ability": "dexterity"
                    },
                    "mode": "advantage"
                  },
                  {
                    "kind": "rollMode",
                    "scope": {
                      "test": "savingThrow",
                      "ability": "constitution"
                    },
                    "mode": "advantage"
                  },
                  {
                    "kind": "damageDefense",
                    "defense": "resistance",
                    "damageType": "bludgeoning"
                  },
                  {
                    "kind": "damageDefense",
                    "defense": "resistance",
                    "damageType": "piercing"
                  },
                  {
                    "kind": "damageDefense",
                    "defense": "resistance",
                    "damageType": "slashing"
                  }
                ]
              }
            ]
          },
          "cost": {
            "kind": "consume"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Trank zu dir nimmst, erhältst du den Effekt des Zaubers Gasförmige Gestalt (keine Konzentration erforderlich), bis eine Stunde vergangen ist oder du den Effekt als Bonusaktion beendest.\n\nDer Behälter dieses Tranks scheint mit einem Nebel gefüllt zu sein, der sich wie Wasser ausgießen lässt."
  },
  {
    "id": "2024:trank-der-geschwindigkeit",
    "slug": "trank-der-geschwindigkeit",
    "source": "srd521",
    "edition": "2024",
    "name": "Trank der Geschwindigkeit",
    "category": "potion",
    "rarity": "veryRare",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Trinken",
          "effect": {
            "kind": "actions",
            "actions": [
              {
                "kind": "effect",
                "targets": {
                  "allies": 1,
                  "perSlotAbove": 0
                },
                "duration": {
                  "concentration": false,
                  "rounds": 10
                },
                "changes": [
                  {
                    "kind": "stat",
                    "stat": "speed",
                    "operation": "multiply",
                    "value": 2
                  },
                  {
                    "kind": "stat",
                    "stat": "armorClass",
                    "operation": "add",
                    "value": 2
                  },
                  {
                    "kind": "rollMode",
                    "scope": {
                      "test": "savingThrow",
                      "ability": "dexterity"
                    },
                    "mode": "advantage"
                  }
                ]
              }
            ]
          },
          "cost": {
            "kind": "consume"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Trank zu dir nimmst, erhältst du eine Minute lang den Effekt des Zaubers Hast (keine Konzentration erforderlich), ohne die Welle der Lethargie zu erleiden, die nach Abklingen des Effekts üblicherweise auftritt.\n\nIn dieser gelben Flüssigkeit wirbeln schwarze Streifen."
  },
  {
    "id": "2024:trank-der-langlebigkeit",
    "slug": "trank-der-langlebigkeit",
    "source": "srd521",
    "edition": "2024",
    "name": "Trank der Langlebigkeit",
    "category": "potion",
    "rarity": "veryRare",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Trinken",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "consume"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Trank zu dir nimmst, wird dein physisches Alter um 1W6+6 Jahre verringert (Minimum: 13 Jahre). Wann immer du anschließend einen weiteren Trank der Langlebigkeit zu dir nimmst, besteht ein kumulatives Risiko von zehn Prozent, dass du stattdessen um 1W6+6 Jahre alterst.\n\nIn dieser bernsteinfarbenen Flüssigkeit treibt ein winziges Herz, das unwahrscheinlicherweise schlägt. Diese Zutat verschwindet, wenn der Trank geöffnet wird."
  },
  {
    "id": "2024:trank-der-resistenz",
    "slug": "trank-der-resistenz",
    "source": "srd521",
    "edition": "2024",
    "name": "Trank der Resistenz",
    "category": "potion",
    "rarity": "uncommon",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": [
        {
          "name": "Blitz",
          "passive": [],
          "powers": [
            {
              "name": "Trinken",
              "effect": {
                "kind": "actions",
                "actions": [
                  {
                    "kind": "effect",
                    "targets": {
                      "allies": 1,
                      "perSlotAbove": 0
                    },
                    "duration": {
                      "concentration": false,
                      "rounds": null
                    },
                    "changes": [
                      {
                        "kind": "damageDefense",
                        "defense": "resistance",
                        "damageType": "lightning"
                      }
                    ]
                  }
                ]
              },
              "cost": {
                "kind": "consume"
              }
            }
          ]
        },
        {
          "name": "Energie",
          "passive": [],
          "powers": [
            {
              "name": "Trinken",
              "effect": {
                "kind": "actions",
                "actions": [
                  {
                    "kind": "effect",
                    "targets": {
                      "allies": 1,
                      "perSlotAbove": 0
                    },
                    "duration": {
                      "concentration": false,
                      "rounds": null
                    },
                    "changes": [
                      {
                        "kind": "damageDefense",
                        "defense": "resistance",
                        "damageType": "force"
                      }
                    ]
                  }
                ]
              },
              "cost": {
                "kind": "consume"
              }
            }
          ]
        },
        {
          "name": "Feuer",
          "passive": [],
          "powers": [
            {
              "name": "Trinken",
              "effect": {
                "kind": "actions",
                "actions": [
                  {
                    "kind": "effect",
                    "targets": {
                      "allies": 1,
                      "perSlotAbove": 0
                    },
                    "duration": {
                      "concentration": false,
                      "rounds": null
                    },
                    "changes": [
                      {
                        "kind": "damageDefense",
                        "defense": "resistance",
                        "damageType": "fire"
                      }
                    ]
                  }
                ]
              },
              "cost": {
                "kind": "consume"
              }
            }
          ]
        },
        {
          "name": "Gift",
          "passive": [],
          "powers": [
            {
              "name": "Trinken",
              "effect": {
                "kind": "actions",
                "actions": [
                  {
                    "kind": "effect",
                    "targets": {
                      "allies": 1,
                      "perSlotAbove": 0
                    },
                    "duration": {
                      "concentration": false,
                      "rounds": null
                    },
                    "changes": [
                      {
                        "kind": "damageDefense",
                        "defense": "resistance",
                        "damageType": "poison"
                      }
                    ]
                  }
                ]
              },
              "cost": {
                "kind": "consume"
              }
            }
          ]
        },
        {
          "name": "Gleißend",
          "passive": [],
          "powers": [
            {
              "name": "Trinken",
              "effect": {
                "kind": "actions",
                "actions": [
                  {
                    "kind": "effect",
                    "targets": {
                      "allies": 1,
                      "perSlotAbove": 0
                    },
                    "duration": {
                      "concentration": false,
                      "rounds": null
                    },
                    "changes": [
                      {
                        "kind": "damageDefense",
                        "defense": "resistance",
                        "damageType": "radiant"
                      }
                    ]
                  }
                ]
              },
              "cost": {
                "kind": "consume"
              }
            }
          ]
        },
        {
          "name": "Kälte",
          "passive": [],
          "powers": [
            {
              "name": "Trinken",
              "effect": {
                "kind": "actions",
                "actions": [
                  {
                    "kind": "effect",
                    "targets": {
                      "allies": 1,
                      "perSlotAbove": 0
                    },
                    "duration": {
                      "concentration": false,
                      "rounds": null
                    },
                    "changes": [
                      {
                        "kind": "damageDefense",
                        "defense": "resistance",
                        "damageType": "cold"
                      }
                    ]
                  }
                ]
              },
              "cost": {
                "kind": "consume"
              }
            }
          ]
        },
        {
          "name": "Nekrotisch",
          "passive": [],
          "powers": [
            {
              "name": "Trinken",
              "effect": {
                "kind": "actions",
                "actions": [
                  {
                    "kind": "effect",
                    "targets": {
                      "allies": 1,
                      "perSlotAbove": 0
                    },
                    "duration": {
                      "concentration": false,
                      "rounds": null
                    },
                    "changes": [
                      {
                        "kind": "damageDefense",
                        "defense": "resistance",
                        "damageType": "necrotic"
                      }
                    ]
                  }
                ]
              },
              "cost": {
                "kind": "consume"
              }
            }
          ]
        },
        {
          "name": "Psychisch",
          "passive": [],
          "powers": [
            {
              "name": "Trinken",
              "effect": {
                "kind": "actions",
                "actions": [
                  {
                    "kind": "effect",
                    "targets": {
                      "allies": 1,
                      "perSlotAbove": 0
                    },
                    "duration": {
                      "concentration": false,
                      "rounds": null
                    },
                    "changes": [
                      {
                        "kind": "damageDefense",
                        "defense": "resistance",
                        "damageType": "psychic"
                      }
                    ]
                  }
                ]
              },
              "cost": {
                "kind": "consume"
              }
            }
          ]
        },
        {
          "name": "Säure",
          "passive": [],
          "powers": [
            {
              "name": "Trinken",
              "effect": {
                "kind": "actions",
                "actions": [
                  {
                    "kind": "effect",
                    "targets": {
                      "allies": 1,
                      "perSlotAbove": 0
                    },
                    "duration": {
                      "concentration": false,
                      "rounds": null
                    },
                    "changes": [
                      {
                        "kind": "damageDefense",
                        "defense": "resistance",
                        "damageType": "acid"
                      }
                    ]
                  }
                ]
              },
              "cost": {
                "kind": "consume"
              }
            }
          ]
        },
        {
          "name": "Schall",
          "passive": [],
          "powers": [
            {
              "name": "Trinken",
              "effect": {
                "kind": "actions",
                "actions": [
                  {
                    "kind": "effect",
                    "targets": {
                      "allies": 1,
                      "perSlotAbove": 0
                    },
                    "duration": {
                      "concentration": false,
                      "rounds": null
                    },
                    "changes": [
                      {
                        "kind": "damageDefense",
                        "defense": "resistance",
                        "damageType": "thunder"
                      }
                    ]
                  }
                ]
              },
              "cost": {
                "kind": "consume"
              }
            }
          ]
        }
      ]
    },
    "description": "Wenn du diesen Trank zu dir nimmst, bist du eine Stunde lang gegen eine Schadensart resistent. Der SL wählt die Schadensart aus oder bestimmt sie zufällig, indem er anhand der folgenden Tabelle würfelt:\n\n| 1W10 | Schadensart | 1W10 | Schadensart |\n| --- | --- | --- | --- |\n| 1 | Blitz | 6 | Kälte |\n| 2 | Energie | 7 | Nekrotisch |\n| 3 | Feuer | 8 | Psychisch |\n| 4 | Gift | 9 | Säure |\n| 5 | Gleißend | 10 | Schall |"
  },
  {
    "id": "2024:trank-der-riesenstaerke",
    "slug": "trank-der-riesenstaerke",
    "source": "srd521",
    "edition": "2024",
    "name": "Trank der Riesenstärke",
    "category": "potion",
    "rarity": "varies",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": [
        {
          "name": "Hügel",
          "passive": [],
          "powers": [
            {
              "name": "Trinken",
              "effect": {
                "kind": "actions",
                "actions": [
                  {
                    "kind": "effect",
                    "targets": {
                      "allies": 1,
                      "perSlotAbove": 0
                    },
                    "duration": {
                      "concentration": false,
                      "rounds": null
                    },
                    "changes": [
                      {
                        "kind": "stat",
                        "stat": "strength",
                        "operation": "atLeast",
                        "value": 21
                      }
                    ]
                  }
                ]
              },
              "cost": {
                "kind": "consume"
              }
            }
          ]
        },
        {
          "name": "Frost oder Stein",
          "passive": [],
          "powers": [
            {
              "name": "Trinken",
              "effect": {
                "kind": "actions",
                "actions": [
                  {
                    "kind": "effect",
                    "targets": {
                      "allies": 1,
                      "perSlotAbove": 0
                    },
                    "duration": {
                      "concentration": false,
                      "rounds": null
                    },
                    "changes": [
                      {
                        "kind": "stat",
                        "stat": "strength",
                        "operation": "atLeast",
                        "value": 23
                      }
                    ]
                  }
                ]
              },
              "cost": {
                "kind": "consume"
              }
            }
          ]
        },
        {
          "name": "Feuer",
          "passive": [],
          "powers": [
            {
              "name": "Trinken",
              "effect": {
                "kind": "actions",
                "actions": [
                  {
                    "kind": "effect",
                    "targets": {
                      "allies": 1,
                      "perSlotAbove": 0
                    },
                    "duration": {
                      "concentration": false,
                      "rounds": null
                    },
                    "changes": [
                      {
                        "kind": "stat",
                        "stat": "strength",
                        "operation": "atLeast",
                        "value": 25
                      }
                    ]
                  }
                ]
              },
              "cost": {
                "kind": "consume"
              }
            }
          ]
        },
        {
          "name": "Wolken",
          "passive": [],
          "powers": [
            {
              "name": "Trinken",
              "effect": {
                "kind": "actions",
                "actions": [
                  {
                    "kind": "effect",
                    "targets": {
                      "allies": 1,
                      "perSlotAbove": 0
                    },
                    "duration": {
                      "concentration": false,
                      "rounds": null
                    },
                    "changes": [
                      {
                        "kind": "stat",
                        "stat": "strength",
                        "operation": "atLeast",
                        "value": 27
                      }
                    ]
                  }
                ]
              },
              "cost": {
                "kind": "consume"
              }
            }
          ]
        },
        {
          "name": "Sturm",
          "passive": [],
          "powers": [
            {
              "name": "Trinken",
              "effect": {
                "kind": "actions",
                "actions": [
                  {
                    "kind": "effect",
                    "targets": {
                      "allies": 1,
                      "perSlotAbove": 0
                    },
                    "duration": {
                      "concentration": false,
                      "rounds": null
                    },
                    "changes": [
                      {
                        "kind": "stat",
                        "stat": "strength",
                        "operation": "atLeast",
                        "value": 29
                      }
                    ]
                  }
                ]
              },
              "cost": {
                "kind": "consume"
              }
            }
          ]
        }
      ]
    },
    "description": "Wenn du diesen Trank zu dir nimmst, ist dein Stärkewert eine Stunde lang verändert. Der Wert hängt von der Riesenart ab (siehe Tabelle unten). Der Trank hat keinen Effekt, wenn deine Stärke bereits gleich oder größer als dieser Wert ist.\n\nIn dieser durchsichtigen Flüssigkeit treibt ein Lichtsplitter, der an den Fingernagel eines Riesen erinnert.\n\n| Trank | Stä. | Seltenheit |\n| --- | --- | --- |\n| Trank der Riesenstärke (Hügel) | 21 | Ungewöhnlich |\n| Trank der Riesenstärke (Frost oder Stein) | 23 | Selten |\n| Trank der Riesenstärke (Feuer) | 25 | Selten |\n| Trank der Riesenstärke (Wolken) | 27 | Sehr selten |\n| Trank der Riesenstärke (Sturm) | 29 | Legendär |"
  },
  {
    "id": "2024:trank-der-tierfreundschaft",
    "slug": "trank-der-tierfreundschaft",
    "source": "srd521",
    "edition": "2024",
    "name": "Trank der Tierfreundschaft",
    "category": "potion",
    "rarity": "uncommon",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Tierfreundschaft",
          "effect": {
            "kind": "spell",
            "spell": "Tierfreundschaft",
            "level": 3,
            "saveDc": 13
          },
          "cost": {
            "kind": "consume"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Trank zu dir nimmst, kannst du den Zauber Tierfreundschaft (Rettungswurf-SG 13) des 3. Grades wirken.\n\nWird dieser schlammfarbene Trank geschüttelt, so werden kleine Stücke sichtbar: eine Fischschuppe, eine Kolibrifeder, eine Katzenkralle oder ein Eichhörnchenhaar."
  },
  {
    "id": "2024:trank-der-unsichtbarkeit",
    "slug": "trank-der-unsichtbarkeit",
    "source": "srd521",
    "edition": "2024",
    "name": "Trank der Unsichtbarkeit",
    "category": "potion",
    "rarity": "rare",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Trinken",
          "effect": {
            "kind": "actions",
            "actions": [
              {
                "kind": "effect",
                "targets": {
                  "allies": 1,
                  "perSlotAbove": 0
                },
                "duration": {
                  "concentration": false,
                  "rounds": null
                },
                "changes": [],
                "condition": "invisible"
              }
            ]
          },
          "cost": {
            "kind": "consume"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Der Behälter für diesen Trank sieht leer aus, fühlt sich aber an, als wäre Flüssigkeit darin. Wenn du diesen Trank zu dir nimmst, bist du eine Stunde lang unsichtbar. Der Effekt endet vorzeitig, wenn du einen Angriffswurf ausführst, Schaden bewirkst oder einen Zauber wirkst."
  },
  {
    "id": "2024:trank-der-unverwundbarkeit",
    "slug": "trank-der-unverwundbarkeit",
    "source": "srd521",
    "edition": "2024",
    "name": "Trank der Unverwundbarkeit",
    "category": "potion",
    "rarity": "rare",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Trinken",
          "effect": {
            "kind": "actions",
            "actions": [
              {
                "kind": "effect",
                "targets": {
                  "allies": 1,
                  "perSlotAbove": 0
                },
                "duration": {
                  "concentration": false,
                  "rounds": 10
                },
                "changes": [
                  {
                    "kind": "damageDefense",
                    "defense": "resistance",
                    "damageType": "all"
                  }
                ]
              }
            ]
          },
          "cost": {
            "kind": "consume"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Trank trinkst, bist du eine Minute lang gegen alle Schadensarten resistent.\n\nDiese sirupartige Flüssigkeit sieht wie flüssiges Eisen aus."
  },
  {
    "id": "2024:trank-der-verkleinerung",
    "slug": "trank-der-verkleinerung",
    "source": "srd521",
    "edition": "2024",
    "name": "Trank der Verkleinerung",
    "category": "potion",
    "rarity": "rare",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Trinken",
          "effect": {
            "kind": "actions",
            "actions": [
              {
                "kind": "effect",
                "targets": {
                  "allies": 1,
                  "perSlotAbove": 0
                },
                "duration": {
                  "concentration": false,
                  "rounds": null
                },
                "changes": [
                  {
                    "kind": "rollMode",
                    "scope": {
                      "test": "abilityCheck",
                      "ability": "strength"
                    },
                    "mode": "disadvantage"
                  },
                  {
                    "kind": "rollMode",
                    "scope": {
                      "test": "savingThrow",
                      "ability": "strength"
                    },
                    "mode": "disadvantage"
                  }
                ]
              }
            ]
          },
          "cost": {
            "kind": "consume"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Trank zu dir nimmst, erhältst du 1W4 Stunden lang den Verkleinern-Effekt des Zaubers Vergrößern/Verkleinern (keine Konzentration erforderlich).\n\nDas rote Zentrum dieses Tranks zieht sich zu einem winzigen Kern zusammen und dehnt sich dann wieder aus, bis die gesamte sonst klare Flüssigkeit rot wird. Das Pulsieren wird nicht unterbrochen, wenn der Trank geschüttelt wird."
  },
  {
    "id": "2024:trank-der-vitalitaet",
    "slug": "trank-der-vitalitaet",
    "source": "srd521",
    "edition": "2024",
    "name": "Trank der Vitalität",
    "category": "potion",
    "rarity": "veryRare",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Trinken",
          "effect": {
            "kind": "actions",
            "actions": [
              {
                "kind": "removeConditions",
                "targets": {
                  "allies": 1,
                  "perSlotAbove": 0
                },
                "conditions": [
                  "poisoned"
                ],
                "pick": "all"
              },
              {
                "kind": "effect",
                "targets": {
                  "allies": 1,
                  "perSlotAbove": 0
                },
                "duration": {
                  "concentration": false,
                  "rounds": null,
                  "endsOnRest": "longRest"
                },
                "changes": []
              }
            ]
          },
          "cost": {
            "kind": "consume"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Trank zu dir nimmst, werden alle Erschöpfungsstufen entfernt, die du hast, und der Zustand Vergiftet endet. In den nächsten 24 Stunden erhältst du für jeden Trefferpunktewürfel, den du verbrauchst, die höchstmögliche Anzahl von Trefferpunkten zurück.\n\nIn dieser karminroten Flüssigkeit pulsiert ein schwaches Licht wie ein Herzschlag."
  },
  {
    "id": "2024:trank-der-wasseratmung",
    "slug": "trank-der-wasseratmung",
    "source": "srd521",
    "edition": "2024",
    "name": "Trank der Wasseratmung",
    "category": "potion",
    "rarity": "uncommon",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Trinken",
          "effect": {
            "kind": "actions",
            "actions": [
              {
                "kind": "effect",
                "targets": {
                  "allies": 1,
                  "perSlotAbove": 0
                },
                "duration": {
                  "concentration": false,
                  "rounds": null,
                  "endsOnRest": "longRest"
                },
                "changes": []
              }
            ]
          },
          "cost": {
            "kind": "consume"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Trank zu dir nimmst, kannst du 24 Stunden lang unter Wasser atmen.\n\nDiese wolkige grüne Flüssigkeit riecht nach Meer, und es treibt eine quallenförmige Blase darin."
  },
  {
    "id": "2024:trank-des-fliegens",
    "slug": "trank-des-fliegens",
    "source": "srd521",
    "edition": "2024",
    "name": "Trank des Fliegens",
    "category": "potion",
    "rarity": "veryRare",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Trinken",
          "effect": {
            "kind": "actions",
            "actions": [
              {
                "kind": "effect",
                "targets": {
                  "allies": 1,
                  "perSlotAbove": 0
                },
                "duration": {
                  "concentration": false,
                  "rounds": null
                },
                "changes": [
                  {
                    "kind": "movement",
                    "mode": "fly",
                    "value": "walking"
                  }
                ]
              }
            ]
          },
          "cost": {
            "kind": "consume"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Trank zu dir nimmst, erhältst du eine Stunde lang eine Flugbewegungsrate in Höhe von deiner Bewegungsrate und kannst schweben. Wenn du bei Ende der Wirkung noch in der Luft bist, fällst du zu Boden, sofern du keine anderen Möglichkeiten hast, zu fliegen oder zu schweben.\n\nDie klare Flüssigkeit dieses Tranks schwebt im oberen Teil seines Gefäßes. Wolkige weiße Unreinheiten treiben darin."
  },
  {
    "id": "2024:trank-des-gedankenlesens",
    "slug": "trank-des-gedankenlesens",
    "source": "srd521",
    "edition": "2024",
    "name": "Trank des Gedankenlesens",
    "category": "potion",
    "rarity": "rare",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Trinken",
          "effect": {
            "kind": "actions",
            "actions": [
              {
                "kind": "effect",
                "targets": {
                  "allies": 1,
                  "perSlotAbove": 0
                },
                "duration": {
                  "concentration": false,
                  "rounds": 100
                },
                "changes": []
              }
            ]
          },
          "cost": {
            "kind": "consume"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Trank zu dir nimmst, erhältst du zehn Minuten lang den Effekt des Zaubers Gedanken wahrnehmen (Rettungswurf-SG 13, keine Konzentration erforderlich).\n\nIn dieser zähen violetten Flüssigkeit treibt eine ovale rosafarbene Wolke."
  },
  {
    "id": "2024:trank-des-gifts",
    "slug": "trank-des-gifts",
    "source": "srd521",
    "edition": "2024",
    "name": "Trank des Gifts",
    "category": "potion",
    "rarity": "uncommon",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Trinken",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "consume"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieses Gebräu riecht, schmeckt und sieht wie ein Heiltrank oder ein anderer vorteilhafter Trank aus. Allerdings ist es ein durch Illusionsmagie getarntes Gift. Der Zauber Identifizieren offenbart die wahre Natur des Tranks.\n\nWenn du diesen Trank zu dir nimmst, erleidest du 4W6 Giftschaden und musst einen SG-13-Konstitutionsrettungswurf bestehen, oder du bist eine Stunde lang vergiftet."
  },
  {
    "id": "2024:trank-des-heldenmuts",
    "slug": "trank-des-heldenmuts",
    "source": "srd521",
    "edition": "2024",
    "name": "Trank des Heldenmuts",
    "category": "potion",
    "rarity": "rare",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Trinken",
          "effect": {
            "kind": "actions",
            "actions": [
              {
                "kind": "temporaryHitPoints",
                "targets": {
                  "allies": 1,
                  "perSlotAbove": 0
                },
                "amount": {
                  "perLevel": 0,
                  "ability": null,
                  "base": 10
                }
              },
              {
                "kind": "effect",
                "targets": {
                  "allies": 1,
                  "perSlotAbove": 0
                },
                "duration": {
                  "concentration": false,
                  "rounds": null
                },
                "changes": [
                  {
                    "kind": "d20Dice",
                    "scope": {
                      "test": "attackRoll"
                    },
                    "dice": "1W4"
                  },
                  {
                    "kind": "d20Dice",
                    "scope": {
                      "test": "savingThrow"
                    },
                    "dice": "1W4"
                  }
                ]
              }
            ]
          },
          "cost": {
            "kind": "consume"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Trank zu dir nimmst, erhältst du eine Stunde lang 10 temporäre Trefferpunkte. Für dieselbe Dauer wirkt der Effekt des Zaubers Segnen auf dich (keine Konzentration erforderlich).\n\nDie blaue Flüssigkeit brodelt und dampft, als würde sie kochen."
  },
  {
    "id": "2024:trank-des-hellsehens",
    "slug": "trank-des-hellsehens",
    "source": "srd521",
    "edition": "2024",
    "name": "Trank des Hellsehens",
    "category": "potion",
    "rarity": "rare",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Trinken",
          "effect": {
            "kind": "actions",
            "actions": [
              {
                "kind": "effect",
                "targets": {
                  "allies": 1,
                  "perSlotAbove": 0
                },
                "duration": {
                  "concentration": false,
                  "rounds": 100
                },
                "changes": []
              }
            ]
          },
          "cost": {
            "kind": "consume"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Trank zu dir nimmst, erhältst du den Effekt des Zaubers Hellsehen (keine Konzentration erforderlich).\n\nIn diesem gelblichen Trank schwimmt ein Augapfel. Er verschwindet jedoch, sobald der Trank geöffnet wird."
  },
  {
    "id": "2024:trank-des-kletterns",
    "slug": "trank-des-kletterns",
    "source": "srd521",
    "edition": "2024",
    "name": "Trank des Kletterns",
    "category": "potion",
    "rarity": "common",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Trinken",
          "effect": {
            "kind": "actions",
            "actions": [
              {
                "kind": "effect",
                "targets": {
                  "allies": 1,
                  "perSlotAbove": 0
                },
                "duration": {
                  "concentration": false,
                  "rounds": null
                },
                "changes": [
                  {
                    "kind": "movement",
                    "mode": "climb",
                    "value": "walking"
                  },
                  {
                    "kind": "rollMode",
                    "scope": {
                      "test": "abilityCheck",
                      "skill": "athletics",
                      "against": "climbing"
                    },
                    "mode": "advantage"
                  }
                ]
              }
            ]
          },
          "cost": {
            "kind": "consume"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Trank zu dir nimmst, erhältst du eine Stunde lang eine Kletterbewegungsrate in Höhe deiner Bewegungsrate. Während dieser Zeit bist du bei Stärkewürfen (Athletik) im Vorteil, die du zum Klettern ausführst.\n\nDieser Trank weist braune, silberne und graue Schichten auf und sieht wie mehrere Schichten von Stein aus. Die Schichten vermischen sich nicht, wenn der Trank geschüttelt wird."
  },
  {
    "id": "2024:trank-des-wachstums",
    "slug": "trank-des-wachstums",
    "source": "srd521",
    "edition": "2024",
    "name": "Trank des Wachstums",
    "category": "potion",
    "rarity": "uncommon",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Trinken",
          "effect": {
            "kind": "actions",
            "actions": [
              {
                "kind": "effect",
                "targets": {
                  "allies": 1,
                  "perSlotAbove": 0
                },
                "duration": {
                  "concentration": false,
                  "rounds": 100
                },
                "changes": [
                  {
                    "kind": "rollMode",
                    "scope": {
                      "test": "abilityCheck",
                      "ability": "strength"
                    },
                    "mode": "advantage"
                  },
                  {
                    "kind": "rollMode",
                    "scope": {
                      "test": "savingThrow",
                      "ability": "strength"
                    },
                    "mode": "advantage"
                  },
                  {
                    "kind": "weaponDamageDice",
                    "dice": "1W4",
                    "damageType": null
                  }
                ]
              }
            ]
          },
          "cost": {
            "kind": "consume"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Trank zu dir nimmst, erhältst du zehn Minuten lang den Vergrößern-Effekt des Zaubers Vergrößern/Verkleinern (keine Konzentration erforderlich).\n\nDas winzige rote Zentrum dieses Tranks expandiert, bis die gesamte sonst klare Flüssigkeit rot wird, und zieht sich dann wieder zusammen. Das Pulsieren wird nicht unterbrochen, wenn der Trank geschüttelt wird."
  },
  {
    "id": "2024:trickbeutel",
    "slug": "trickbeutel",
    "source": "srd521",
    "edition": "2024",
    "name": "Trickbeutel",
    "category": "wondrous",
    "rarity": "uncommon",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": [
        {
          "name": "Grau",
          "passive": [],
          "powers": [
            {
              "name": "Herausziehen",
              "effect": {
                "kind": "actions",
                "actions": [
                  {
                    "kind": "summon",
                    "creatures": [
                      "Wiesel",
                      "Riesenratte",
                      "Dachs",
                      "Eber",
                      "Panther",
                      "Riesendachs",
                      "Schreckenswolf",
                      "Riesenelch"
                    ],
                    "count": 1,
                    "exclusive": false
                  }
                ]
              },
              "cost": {
                "kind": "free"
              },
              "uses": {
                "count": 3,
                "recharge": "dawn"
              }
            }
          ]
        },
        {
          "name": "Rostfarben",
          "passive": [],
          "powers": [
            {
              "name": "Herausziehen",
              "effect": {
                "kind": "actions",
                "actions": [
                  {
                    "kind": "summon",
                    "creatures": [
                      "Ratte",
                      "Eule",
                      "Dogge",
                      "Ziege",
                      "Riesenziege",
                      "Rieseneber",
                      "Löwe",
                      "Braunbär"
                    ],
                    "count": 1,
                    "exclusive": false
                  }
                ]
              },
              "cost": {
                "kind": "free"
              },
              "uses": {
                "count": 3,
                "recharge": "dawn"
              }
            }
          ]
        },
        {
          "name": "Beige",
          "passive": [],
          "powers": [
            {
              "name": "Herausziehen",
              "effect": {
                "kind": "actions",
                "actions": [
                  {
                    "kind": "summon",
                    "creatures": [
                      "Schakal",
                      "Menschenaffe",
                      "Pavian",
                      "Axtschnabel",
                      "Schwarzbär",
                      "Riesenwiesel",
                      "Riesenhyäne",
                      "Tiger"
                    ],
                    "count": 1,
                    "exclusive": false
                  }
                ]
              },
              "cost": {
                "kind": "free"
              },
              "uses": {
                "count": 3,
                "recharge": "dawn"
              }
            }
          ]
        }
      ]
    },
    "description": "Dieser Beutel aus beigefarbenem, grauem oder rostfarbenem Stoff scheint leer zu sein. Ein Griff in den Beutel offenbart jedoch einen kleinen flauschigen Gegenstand.\n\nDu kannst eine magische Aktion ausführen, um diesen Gegenstand aus dem Beutel zu ziehen und bis zu sechs Meter weit zu werfen. Wenn der Gegenstand landet, verwandelt er sich in eine Kreatur, die du anhand der Tabelle für die Farbe des Beutels ermittelst. Den Wertekasten der Kreatur findest du unter „Monster“. Die Kreatur verschwindet im nächsten Morgengrauen, oder wenn ihre Trefferpunkte auf 0 sinken.\n\nSie ist dir und deinen Verbündeten freundlich gesinnt und handelt bei deinem Initiativewert unmittelbar nach dir. Du kannst eine Bonusaktion ausführen, um der Kreatur zu befehlen, wie sie sich im nächsten Zug bewegt und welche Aktion sie ausführt (beispielsweise einen Gegner angreifen). Wenn die Kreatur keine Befehle erhält, handelt sie, wie es ihrer Natur entspricht.\n\nWurden drei flauschige Gegenstände aus dem Beutel gezogen, so kann der Beutel erst ab dem nächsten Morgengrauen erneut verwendet werden.\n\n**Grauer Trickbeutel**\n\n| 1W8 | Kreatur | 1W8 | Kreatur |\n| --- | --- | --- | --- |\n| 1 | Wiesel | 5 | Panther |\n| 2 | Riesenratte | 6 | Riesendachs |\n| 3 | Dachs | 7 | Schreckenswolf |\n| 4 | Eber | 8 | Riesenelch |\n\n**Rostfarbener Trickbeutel**\n\n| 1W8 | Kreatur | 1W8 | Kreatur |\n| --- | --- | --- | --- |\n| 1 | Ratte | 5 | Riesenziege |\n| 2 | Eule | 6 | Rieseneber |\n| 3 | Dogge | 7 | Löwe |\n| 4 | Ziege | 8 | Braunbär |\n\n**Beigefarbener Trickbeutel**\n\n| 1W8 | Kreatur | 1W8 | Kreatur |\n| --- | --- | --- | --- |\n| 1 | Schakal | 5 | Schwarzbär |\n| 2 | Menschenaffe | 6 | Riesenwiesel |\n| 3 | Pavian | 7 | Riesenhyäne |\n| 4 | Axtschnabel | 8 | Tiger |"
  },
  {
    "id": "2024:trinkschlauch",
    "slug": "trinkschlauch",
    "source": "srd521",
    "edition": "2024",
    "name": "Trinkschlauch",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 2,
      "coin": "sp"
    },
    "weight": 2.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Ein Trinkschlauch fasst bis zu zwei Liter. Wenn du nicht genügend Wasser trinkst, riskierst du Dehydrierung (siehe „Regelglossar“)."
  },
  {
    "id": "2024:trommel",
    "slug": "trommel",
    "source": "srd521",
    "edition": "2024",
    "name": "Trommel",
    "category": "tool",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 6,
      "coin": "gp"
    },
    "weight": 1.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Attribut:** Charisma Gewicht: Variiert\n\n**Verwenden:** Eine bekannte Melodie spielen (SG 10) oder eine Melodie improvisieren (SG 15)\n\n**Varianten:** Dudelsack (30 GM, 3 kg),\n\nFlöte (2 GM, 0,5 kg), Gambe (30 GM, 0,5 kg), Hackbrett (25 GM, 5 kg), Horn (3 GM, 1 kg), Laute (35 GM, 1 kg), Leier (30 GM, 1 kg), Panflöte (12 GM, 1 kg), Schalmei (2 GM, 0,5 kg),\n\nTrommel (6 GM, 1,5 kg)"
  },
  {
    "id": "2024:truhe",
    "slug": "truhe",
    "source": "srd521",
    "edition": "2024",
    "name": "Truhe",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 5,
      "coin": "gp"
    },
    "weight": 12.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": {
      "capacity": 150,
      "weightless": false
    },
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Eine Truhe bietet ein Volumen von 324 Litern."
  },
  {
    "id": "2024:tueftlerwerkzeug",
    "slug": "tueftlerwerkzeug",
    "source": "srd521",
    "edition": "2024",
    "name": "Tüftlerwerkzeug",
    "category": "tool",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 50,
      "coin": "gp"
    },
    "weight": 5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Attribut:** Geschicklichkeit Gewicht: 5 kg\n\n**Verwenden:** Einen winzigen Gegenstand aus Abfällen herstellen, der nach einer Minute zerfällt (SG 20)\n\n**Herstellen:** Muskete, Pistole, Glocke, abdeckbare\n\nLaterne, Blendlaterne, Flasche, Handschellen, Jagdfalle, Schaufel, Schloss, Signalpfeife, Spiegel, Zunderkästchen"
  },
  {
    "id": "2024:umhang-der-elfen",
    "slug": "umhang-der-elfen",
    "source": "srd521",
    "edition": "2024",
    "name": "Umhang der Elfen",
    "category": "wondrous",
    "rarity": "uncommon",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "rollMode",
            "scope": {
              "test": "abilityCheck",
              "skill": "stealth"
            },
            "mode": "advantage"
          }
        }
      ],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Umhang trägst, sind Weisheitswürfe (Wahrnehmung), die ausgeführt werden, um dich wahrzunehmen, im Nachteil, und du bist bei Geschicklichkeitswürfen (Heimlichkeit) im Vorteil."
  },
  {
    "id": "2024:umhang-der-fledermaus",
    "slug": "umhang-der-fledermaus",
    "source": "srd521",
    "edition": "2024",
    "name": "Umhang der Fledermaus",
    "category": "wondrous",
    "rarity": "rare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "rollMode",
            "scope": {
              "test": "abilityCheck",
              "skill": "stealth"
            },
            "mode": "advantage"
          }
        }
      ],
      "powers": [
        {
          "name": "Verwandlung",
          "effect": {
            "kind": "spell",
            "spell": "Verwandlung"
          },
          "cost": {
            "kind": "free"
          },
          "uses": {
            "count": 1,
            "recharge": "dawn"
          }
        }
      ],
      "toggles": [
        {
          "changes": [
            {
              "kind": "movement",
              "mode": "fly",
              "value": 12
            }
          ]
        }
      ],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Umhang trägst, bist du bei Geschicklichkeitswürfen (Heimlichkeit) im Vorteil. In Bereichen mit dämmrigem Licht oder Dunkelheit kannst du die Säume ergreifen und den Umhang verwenden, um eine Flugbewegungsrate von zwölf Metern zu erhalten. Wenn dir die Säume entgleiten, während du auf diese Weise fliegst, oder wenn du dich nicht mehr in dämmrigem Licht oder in Dunkelheit befindest, verlierst du die Flugbewegungsrate.\n\nWenn du den Umhang in Bereichen mit dämmrigem Licht oder Dunkelheit trägst, kannst du Verwandlung auf dich selbst wirken und die Gestalt einer Fledermaus annehmen. In dieser Gestalt behältst du deine Werte für Intelligenz, Weisheit und Charisma bei. Wurde der Umhang verwendet, so kann er erst ab dem nächsten Morgengrauen erneut auf diese Weise verwendet werden."
  },
  {
    "id": "2024:umhang-der-spinnentiere",
    "slug": "umhang-der-spinnentiere",
    "source": "srd521",
    "edition": "2024",
    "name": "Umhang der Spinnentiere",
    "category": "wondrous",
    "rarity": "veryRare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "damageDefense",
            "defense": "resistance",
            "damageType": "poison"
          }
        },
        {
          "change": {
            "kind": "movement",
            "mode": "climb",
            "value": "walking"
          }
        }
      ],
      "powers": [
        {
          "name": "Spinnennetz",
          "effect": {
            "kind": "spell",
            "spell": "Spinnennetz",
            "saveDc": 13
          },
          "cost": {
            "kind": "free"
          },
          "uses": {
            "count": 1,
            "recharge": "dawn"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieser feine Umhang ist aus schwarzer Seide gewoben und mit zarten, silbrig glänzenden Fäden durchwirkt. Wenn du ihn trägst, erhältst du die folgenden Vorzüge:\n\n**Giftresistenz:** Du bist gegen Giftschaden resistent.\n\n**Spinnenklettern:** Du hast eine Kletterbewegungsrate in Höhe deiner Bewegungsrate und kannst dich in alle Richtungen, über senkrechte Oberflächen sowie an Decken entlang bewegen, wobei du die Hände frei hast.\n\n**Spinnennetz:** Du kannst den Zauber Spinnennetz (Rettungswurf-SG 13) wirken. Das durch den Zauber erzeugte Netz füllt einen Bereich, der doppelt so groß wie der übliche ist. Wurde diese Eigenschaft verwendet, so kann sie erst ab dem nächsten Morgengrauen erneut verwendet werden.\n\n**Spinnenschritt:** Du kannst in keinerlei Netzen gefangen werden und bewegst dich durch Netze, als wären sie schwieriges Gelände."
  },
  {
    "id": "2024:umhang-der-unsichtbarkeit",
    "slug": "umhang-der-unsichtbarkeit",
    "source": "srd521",
    "edition": "2024",
    "name": "Umhang der Unsichtbarkeit",
    "category": "wondrous",
    "rarity": "legendary",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 3,
      "recharge": {
        "on": "dawn",
        "amount": {
          "dice": "1W3"
        }
      },
      "start": "full"
    },
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Unsichtbar werden",
          "effect": {
            "kind": "actions",
            "actions": [
              {
                "kind": "effect",
                "targets": {
                  "allies": 1,
                  "perSlotAbove": 0,
                  "self": true
                },
                "duration": {
                  "concentration": false,
                  "rounds": null
                },
                "changes": [],
                "condition": "invisible"
              }
            ]
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieser Umhang hat drei Ladungen und erhält täglich im Morgengrauen 1W3 verbrauchte Ladungen zurück. Wenn du den Umhang trägst, kannst du eine magische Aktion ausführen, um dir die Kapuze über den Kopf zu ziehen, eine Ladung zu verbrauchen und dich eine Stunde lang unsichtbar zu machen. Der Effekt endet vorzeitig, wenn du die Kapuze abnimmst (keine Aktion erforderlich) oder den Umhang ablegst."
  },
  {
    "id": "2024:umhang-der-verlagerung",
    "slug": "umhang-der-verlagerung",
    "source": "srd521",
    "edition": "2024",
    "name": "Umhang der Verlagerung",
    "category": "wondrous",
    "rarity": "rare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Umhang trägst, projiziert er auf magische Art eine Illusion, die dich in der Nähe deines eigentlichen Standorts erscheinen lässt.\n\nDadurch sind Kreaturen bei Angriffswürfen gegen dich im Nachteil. Wenn du Schaden erleidest, kannst du diese Eigenschaft erst zu Beginn deines nächsten Zugs erneut verwenden. Diese Eigenschaft wird unterdrückt, solange deine Bewegungsrate 0 beträgt."
  },
  {
    "id": "2024:umhang-des-mantarochens",
    "slug": "umhang-des-mantarochens",
    "source": "srd521",
    "edition": "2024",
    "name": "Umhang des Mantarochens",
    "category": "wondrous",
    "rarity": "uncommon",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "movement",
            "mode": "swim",
            "value": 18
          }
        }
      ],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Umhang trägst, kannst du unter Wasser atmen und hast eine Schwimmbewegungsrate von 18 Metern."
  },
  {
    "id": "2024:umhang-des-scharlatans",
    "slug": "umhang-des-scharlatans",
    "source": "srd521",
    "edition": "2024",
    "name": "Umhang des Scharlatans",
    "category": "wondrous",
    "rarity": "rare",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Dimensionstür",
          "effect": {
            "kind": "spell",
            "spell": "Dimensionstür"
          },
          "cost": {
            "kind": "free"
          },
          "uses": {
            "count": 1,
            "recharge": "dawn"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieser Umhang riecht leicht nach Schwefel.\n\nWenn du ihn trägst, kannst du ihn verwenden, um als magische Aktion den Zauber Dimensionstür zu wirken. Diese Eigenschaft kann erst ab dem nächsten Morgengrauen erneut auf diese Weise verwendet werden.\n\nWenn du dich mit diesem Zauber teleportierst, hinterlässt du eine Rauchwolke. Der Bereich, den du verlassen hast, ist bis zum Ende deines nächsten Zugs durch den Rauch leicht verschleiert."
  },
  {
    "id": "2024:umhang-des-schutzes",
    "slug": "umhang-des-schutzes",
    "source": "srd521",
    "edition": "2024",
    "name": "Umhang des Schutzes",
    "category": "wondrous",
    "rarity": "uncommon",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "stat",
            "stat": "armorClass",
            "operation": "add",
            "value": 1
          }
        },
        {
          "change": {
            "kind": "d20Bonus",
            "scope": {
              "test": "savingThrow"
            },
            "amount": 1
          }
        }
      ],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Umhang trägst, erhältst du einen Bonus von +1 auf deine Rüstungsklasse und deine Rettungswürfe."
  },
  {
    "id": "2024:unbewegliches-zepter",
    "slug": "unbewegliches-zepter",
    "source": "srd521",
    "edition": "2024",
    "name": "Unbewegliches Zepter",
    "category": "rod",
    "rarity": "uncommon",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieses eiserne Zepter hat an einem Ende einen Knopf. Diesen Knopf kannst du mit der Verwenden-Aktion drücken, woraufhin das Zepter magisch fixiert wird. Das Zepter bewegt sich nicht, selbst wenn es dabei der Schwerkraft trotzt, bis der Knopf mit einer weiteren Verwenden-Aktion erneut gedrückt wird. Das Zepter kann bis zu 4.000 Kilogramm Gewicht tragen. Bei noch mehr Gewicht wird das Zepter deaktiviert und fällt zu Boden. Eine Kreatur kann eine Verwenden-Aktion und einen SG-30-Stärkewurf (Athletik) ausführen. Bei einem Erfolg bewegt sich das fixierte Zepter um bis zu drei Meter."
  },
  {
    "id": "2024:universelles-loesungsmittel",
    "slug": "universelles-loesungsmittel",
    "source": "srd521",
    "edition": "2024",
    "name": "Universelles Lösungsmittel",
    "category": "wondrous",
    "rarity": "legendary",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 7,
      "recharge": null,
      "start": {
        "dice": "1W6+1"
      }
    },
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Ausgießen",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieses Fläschchen enthält eine milchige Flüssigkeit, die stark nach Alkohol riecht. Wenn ein Fläschchen mit universellem Lösungsmittel gefunden wird, enthält es (1W6+1) × 30 Milliliter Lösungsmittel.\n\nDu kannst als Verwenden-Aktion mindestens 30 Milliliter Lösungsmittel aus dem Fläschchen auf eine Oberfläche in Reichweite gießen. Diese Menge löst auf einem Quadrat mit bis zu 30 Zentimetern Kantenlänge sofort jedes Klebemittel auf, die sie berührt, auch Ewigen Leim."
  },
  {
    "id": "2024:unterhaltungskuenstler-ausruestung",
    "slug": "unterhaltungskuenstler-ausruestung",
    "source": "srd521",
    "edition": "2024",
    "name": "Unterhaltungskünstler-Ausrüstung",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 40,
      "coin": "gp"
    },
    "weight": 29.25,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [
      {
        "slug": "rucksack",
        "quantity": 1
      },
      {
        "slug": "blendlaterne",
        "quantity": 1
      },
      {
        "slug": "glocke",
        "quantity": 1
      },
      {
        "slug": "kostuem",
        "quantity": 3
      },
      {
        "slug": "oel",
        "quantity": 8
      },
      {
        "slug": "schlafsack",
        "quantity": 1
      },
      {
        "slug": "spiegel",
        "quantity": 1
      },
      {
        "slug": "rationen",
        "quantity": 9
      },
      {
        "slug": "trinkschlauch",
        "quantity": 1
      },
      {
        "slug": "zunderkaestchen",
        "quantity": 1
      }
    ],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Eine Unterhaltungskünstler-Ausrüstung enthält folgende Gegenstände: Blendlaterne, Glocke, drei Kostüme, acht Flaschen Öl, Rucksack, Schlafsack, Spiegel, neun Tagesrationen, Trinkschlauch und Zunderkästchen."
  },
  {
    "id": "2024:verkleidungsausruestung",
    "slug": "verkleidungsausruestung",
    "source": "srd521",
    "edition": "2024",
    "name": "Verkleidungsausrüstung",
    "category": "tool",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 25,
      "coin": "gp"
    },
    "weight": 1.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Attribut:** Charisma Gewicht: 1,5 kg\n\n**Verwenden:** Schminke auftragen (SG 10)\n\n**Herstellen:** Kostüm"
  },
  {
    "id": "2024:verteidiger",
    "slug": "verteidiger",
    "source": "srd521",
    "edition": "2024",
    "name": "Verteidiger",
    "category": "weapon",
    "rarity": "legendary",
    "variant": "beliebige Nahkampfwaffe",
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": 3,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [
        {
          "changes": [
            {
              "kind": "stat",
              "stat": "armorClass",
              "operation": "add",
              "value": 1
            },
            {
              "kind": "weaponBonus",
              "attack": -1,
              "damage": -1,
              "when": "thisWeapon"
            }
          ]
        },
        {
          "changes": [
            {
              "kind": "stat",
              "stat": "armorClass",
              "operation": "add",
              "value": 2
            },
            {
              "kind": "weaponBonus",
              "attack": -2,
              "damage": -2,
              "when": "thisWeapon"
            }
          ]
        },
        {
          "changes": [
            {
              "kind": "stat",
              "stat": "armorClass",
              "operation": "add",
              "value": 3
            },
            {
              "kind": "weaponBonus",
              "attack": -3,
              "damage": -3,
              "when": "thisWeapon"
            }
          ]
        }
      ],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Du erhältst einen Bonus von +3 auf Angriffs- und Schadenswürfe, die du mit dieser magischen Waffe ausführst.\n\nBeim ersten Angriff mit der Waffe in jedem deiner Züge kannst du einen Teil oder den gesamten Bonus der Waffe auf deine Rüstungsklasse übertragen, statt ihn in dem Zug für Angriffe zu verwenden. Beispiel: Du könntest den Bonus für deine Angriffs- und Schadenswürfe auf +1 verringern und einen Bonus von +2 auf deine Rüstungsklasse erhalten. Die angepassten Boni bleiben bis zum Beginn deines nächsten Zugs bestehen. Du musst die Waffe allerdings in der Hand halten, um einen Bonus auf deine RK zu erhalten."
  },
  {
    "id": "2024:verzaubertes-beschlagenes-leder",
    "slug": "verzaubertes-beschlagenes-leder",
    "source": "srd521",
    "edition": "2024",
    "name": "Verzaubertes Beschlagenes Leder",
    "category": "armor",
    "rarity": "rare",
    "variant": "beschlagene Lederrüstung",
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": 6.5,
    "weapon": null,
    "armor": {
      "type": "light",
      "armorClass": 12,
      "strength": null,
      "stealthDisadvantage": false
    },
    "container": null,
    "bonus": 1,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diese Rüstung trägst, erhältst du einen Bonus von +1 auf deine Rüstungsklasse. Du kannst außerdem eine Bonusaktion ausführen, damit die Rüstung das Aussehen normaler Kleidung oder einer anderen Rüstung annimmt. Du bestimmst das Aussehen einschließlich Farbe, Stil und Zubehör, doch die Rüstung behält ihre normale Masse und ihr Gewicht bei. Das illusionäre Erscheinungsbild bleibt bestehen, bis du diese Eigenschaft erneut verwendest oder die Rüstung ablegst."
  },
  {
    "id": "2024:waechterschild",
    "slug": "waechterschild",
    "source": "srd521",
    "edition": "2024",
    "name": "Wächterschild",
    "category": "armor",
    "rarity": "uncommon",
    "variant": "Schild",
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": 3,
    "weapon": null,
    "armor": {
      "type": "shield",
      "armorClass": 2,
      "strength": null,
      "stealthDisadvantage": false
    },
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "rollMode",
            "scope": {
              "test": "initiative"
            },
            "mode": "advantage"
          }
        },
        {
          "change": {
            "kind": "rollMode",
            "scope": {
              "test": "abilityCheck",
              "skill": "perception"
            },
            "mode": "advantage"
          }
        }
      ],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Schild hältst, bist du bei Initiativewürfen und Weisheitswürfen (Wahrnehmung) im Vorteil. Der Schild trägt ein Auge als Symbol."
  },
  {
    "id": "2024:waffe-1",
    "slug": "waffe-1",
    "source": "srd521",
    "edition": "2024",
    "name": "Waffe +1",
    "category": "weapon",
    "rarity": "uncommon",
    "variant": "beliebige einfache Waffe oder Kriegswaffe",
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": 1,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Du hast einen Bonus auf Angriffs- und Schadenswürfe mit dieser magischen Waffe. Der Bonus hängt von der Seltenheit der Waffe ab."
  },
  {
    "id": "2024:waffe-2",
    "slug": "waffe-2",
    "source": "srd521",
    "edition": "2024",
    "name": "Waffe +2",
    "category": "weapon",
    "rarity": "rare",
    "variant": "beliebige einfache Waffe oder Kriegswaffe",
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": 2,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Du hast einen Bonus auf Angriffs- und Schadenswürfe mit dieser magischen Waffe. Der Bonus hängt von der Seltenheit der Waffe ab."
  },
  {
    "id": "2024:waffe-3",
    "slug": "waffe-3",
    "source": "srd521",
    "edition": "2024",
    "name": "Waffe +3",
    "category": "weapon",
    "rarity": "veryRare",
    "variant": "beliebige einfache Waffe oder Kriegswaffe",
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": 3,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Du hast einen Bonus auf Angriffs- und Schadenswürfe mit dieser magischen Waffe. Der Bonus hängt von der Seltenheit der Waffe ab."
  },
  {
    "id": "2024:waffe-der-warnung",
    "slug": "waffe-der-warnung",
    "source": "srd521",
    "edition": "2024",
    "name": "Waffe der Warnung",
    "category": "weapon",
    "rarity": "uncommon",
    "variant": "beliebige einfache Waffe oder Kriegswaffe",
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "rollMode",
            "scope": {
              "test": "initiative"
            },
            "mode": "advantage"
          }
        }
      ],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn sich diese Waffe in deiner Reichweite befindet und du auf sie eingestimmt bist, erhaltet du und deine Verbündeten im Abstand von bis zu neun Metern von dir die folgenden Vorzüge:\n\n**Alarm:** Die Waffe weckt auf magische Art jede betroffene Kreatur, die auf natürliche Art schläft, sobald es zu einem Kampf kommt. Dieser Vorzug weckt keine Kreaturen, die auf magische Art zum Einschlafen gebracht wurden.\n\n**Übernatürliche Bereitschaft:** Betroffene Kreaturen sind bei ihren Initiativewürfen im Vorteil."
  },
  {
    "id": "2024:weberwerkzeug",
    "slug": "weberwerkzeug",
    "source": "srd521",
    "edition": "2024",
    "name": "Weberwerkzeug",
    "category": "tool",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 1,
      "coin": "gp"
    },
    "weight": 2.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Attribut:** Geschicklichkeit Gewicht: 2,5 kg\n\n**Verwenden:** Einen Riss in Kleidung flicken (SG 10) oder eine winzige Näharbeit anfertigen (SG 10)\n\n**Herstellen:** Gepolsterte Rüstung, feine Kleidung, Decke,\n\nNetz, Korb, Reisekleidung, Robe, Sack, Seil, Schlafsack,\n\nSchnur, Zelt"
  },
  {
    "id": "2024:weihwasser",
    "slug": "weihwasser",
    "source": "srd521",
    "edition": "2024",
    "name": "Weihwasser",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 25,
      "coin": "gp"
    },
    "weight": 0.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Werfen",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "consume"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du die Angriffsaktion ausführst, kannst du einen deiner Angriffe dadurch ersetzen, dass du eine Flasche mit Weihwasser wirfst.\n\nZiele auf eine Kreatur im Abstand von bis zu sechs Metern von dir, die du sehen kannst. Wenn das Ziel ein Unhold oder ein Untoter ist, muss es einen Geschicklichkeitsrettungswurf (SG 8 plus dein Geschicklichkeitsmodifikator plus dein Übungsbonus) bestehen, oder es erleidet 2W8 gleißenden Schaden."
  },
  {
    "id": "2024:windfaecher",
    "slug": "windfaecher",
    "source": "srd521",
    "edition": "2024",
    "name": "Windfächer",
    "category": "wondrous",
    "rarity": "uncommon",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Windstoß",
          "effect": {
            "kind": "spell",
            "spell": "Windstoß",
            "saveDc": 13
          },
          "cost": {
            "kind": "free"
          },
          "uses": {
            "count": 1,
            "recharge": "dawn"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Fächer hältst, kannst du den Zauber Windstoß (Rettungswurf-SG 13) damit wirken.\n\nBei jeder folgenden Verwendung des Fächers vor dem nächsten Morgengrauen besteht ein kumulatives Risiko von 20 Prozent, dass er nicht funktioniert, sondern in nutzlose, nichtmagische Fetzen zerfällt."
  },
  {
    "id": "2024:wunderfarben",
    "slug": "wunderfarben",
    "source": "srd521",
    "edition": "2024",
    "name": "Wunderfarben",
    "category": "wondrous",
    "rarity": "veryRare",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 4,
      "recharge": null,
      "start": {
        "dice": "1W4"
      }
    },
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Malen",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieses fein gearbeitete Holzkästchen enthält 1W4 Farbtöpfe und einen Pinsel (es wiegt insgesamt 0,5 Kilogramm).\n\nWenn du den Pinsel verwendest und einen Farbtopf verbrauchst, kannst du beliebig viele dreidimensionale Gegenstände und Geländemerk male (wie Mauern, Türen, Bäume, Blumen, Waffen, Spinnweben und Gruben) malen, sofern diese Elemente alle in einen Würfel von sechs Metern Kantenlänge passen. Der Vorgang dauert zehn Minuten (unabhängig davon, wie viele Elemente du malst). Während dieser Dauer musst du dich im Würfel aufhalten und konzentrieren. Wenn deine Konzentration unterbrochen wird oder du den Würfel verlässt, ehe die Arbeit getan ist, verschwinden alle gemalten Elemente, und der Farbtopf ist vergeudet.\n\nIst die Arbeit getan, so werden alle gemalten Gegenstände und Geländemerkmale real. Wenn du also eine Tür an eine Wand malst, erschaffst du eine echte Tür, die geöffnet werden kann und in den Bereich auf der anderen Seite der Wand führt. Malst du eine Grube, so erschaffst du eine echte Grube, die sich allerdings mit ihrer vollständigen Tiefe innerhalb des Würfels von sechs Metern Kantenlänge befinden muss.\n\nKein Gegenstand, der mit einem Farbtopf erschaffen wird, kann einen Wert von mehr als 25 GM haben, und der Gesamtwert aller mit einem Farbtopf erschaffenen Gegenstände kann 500 GM nicht überschreiten. Malst du Gegenstände von größerem Wert (wie einen großen Haufen Goldmünzen), so sehen sie zwar echt aus, doch eine nähere Untersuchung enthüllt, dass sie aus einem wertlosen Material wie Kleister oder Keks bestehen.\n\nWenn du eine Energieform wie Feuer oder Blitze malst, verflüchtigt sich die Energie sofort nach der Fertigstellung des Bildes, ohne Schaden zu bewirken."
  },
  {
    "id": "2024:wuerfel",
    "slug": "wuerfel",
    "source": "srd521",
    "edition": "2024",
    "name": "Würfel",
    "category": "tool",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 1,
      "coin": "sp"
    },
    "weight": null,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Attribut:** Weisheit Gewicht: −\n\n**Verwenden:** Bestimmen, ob jemand mogelt (SG 10), oder das Spiel gewinnen (SG 20)\n\n**Varianten:** Drachenschach (1 GM), Drei-Drachen-Ante\n\n(1 GM), Spielkarten (5 SM), Würfel (1 SM)"
  },
  {
    "id": "2024:wuerfel-der-ebenen",
    "slug": "wuerfel-der-ebenen",
    "source": "srd521",
    "edition": "2024",
    "name": "Würfel der Ebenen",
    "category": "wondrous",
    "rarity": "legendary",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 3,
      "recharge": {
        "on": "dawn",
        "amount": {
          "dice": "1W3"
        }
      },
      "start": "full"
    },
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Tor",
          "effect": {
            "kind": "spell",
            "spell": "Tor"
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        },
        {
          "name": "Ebenenwechsel",
          "effect": {
            "kind": "spell",
            "spell": "Ebenenwechsel"
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieser Würfel hat eine Kantenlänge von 7,5 Zentimetern und strahlt spürbare magische Energie aus. Die sechs Seiten des Würfels sind jeweils mit einer bestimmten Existenzebene verbunden. Eine davon ist die materielle Ebene. Die anderen Seiten sind mit Ebenen verbunden, die der SL bestimmt.\n\nDer Würfel hat drei Ladungen und erhält täglich im Morgengrauen 1W3 verbrauchte Ladungen zurück. Du kannst als magische Aktion eine der Ladungen verbrauchen, um einen der folgenden Zauber mit dem Würfel zu wirken.\n\n**Ebenenwechsel:** Wenn du zweimal auf eine Seite des Würfels drückst, wirkst du Ebenenwechsel und transportierst die Ziele auf die Existenzebene, die mit der Würfelseite verbunden ist.\n\n**Tor:** Wenn du auf eine Seite des Würfels drückst, kannst du Tor wirken und ein Portal zu der Existenzebene öffnen, die mit der Würfelseite verbunden ist."
  },
  {
    "id": "2024:wuerfel-der-kraft",
    "slug": "wuerfel-der-kraft",
    "source": "srd521",
    "edition": "2024",
    "name": "Würfel der Kraft",
    "category": "wondrous",
    "rarity": "rare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 10,
      "recharge": {
        "on": "dawn",
        "amount": {
          "dice": "1W6"
        }
      },
      "start": "full"
    },
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Magierrüstung",
          "effect": {
            "kind": "spell",
            "spell": "Magierrüstung",
            "saveDc": 17
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        },
        {
          "name": "Schild",
          "effect": {
            "kind": "spell",
            "spell": "Schild",
            "saveDc": 17
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        },
        {
          "name": "Winzige Hütte",
          "effect": {
            "kind": "spell",
            "spell": "Winzige Hütte",
            "saveDc": 17
          },
          "cost": {
            "kind": "charges",
            "amount": 3
          }
        },
        {
          "name": "Privates Heiligtum",
          "effect": {
            "kind": "spell",
            "spell": "Privates Heiligtum",
            "saveDc": 17
          },
          "cost": {
            "kind": "charges",
            "amount": 4
          }
        },
        {
          "name": "Unverwüstliche Sphäre",
          "effect": {
            "kind": "spell",
            "spell": "Unverwüstliche Sphäre",
            "saveDc": 17
          },
          "cost": {
            "kind": "charges",
            "amount": 4
          }
        },
        {
          "name": "Energiewand",
          "effect": {
            "kind": "spell",
            "spell": "Energiewand",
            "saveDc": 17
          },
          "cost": {
            "kind": "charges",
            "amount": 5
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieser Würfel hat eine Kantenlänge von etwa 2,5 Zentimetern. Jede Würfelseite weist eine eindeutige Markierung auf. Du kannst auf jede dieser Seiten drücken, die erforderliche Anzahl von Ladungen verbrauchen und so den jeweiligen Zauber (Rettungswurf-SG 17) wirken, wie in der Tabelle „Seiten des Würfels der Kraft“ dargestellt.\n\nDer Würfel hat zunächst zehn Ladungen. Er erhält täglich im Morgengrauen 1W6 verbrauchte Ladungen zurück.\n\n**Seiten des Würfels der Kraft**\n\n| Zauber | Ladungskosten |\n| --- | --- |\n| Magierrüstung | 1 |\n| Schild | 1 |\n| Winzige Hütte | 3 |\n| Privates Heiligtum | 4 |\n| Unverwüstliche Sphäre | 4 |\n| Energiewand | 5 |"
  },
  {
    "id": "2024:wurfpfeil",
    "slug": "wurfpfeil",
    "source": "srd521",
    "edition": "2024",
    "name": "Wurfpfeil",
    "category": "weapon",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 5,
      "coin": "cp"
    },
    "weight": 0.125,
    "bundle": 1,
    "weapon": {
      "category": "simple",
      "kind": "ranged",
      "damage": {
        "dice": "1W4",
        "type": "piercing"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [
        "finesse",
        "thrown"
      ],
      "versatileDice": null,
      "range": {
        "normal": 6,
        "long": 18
      },
      "propertiesText": "Finesse, Wurfwaffe (Reichweite 6/18)",
      "mastery": "Plagen"
    },
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Finesse:** Wenn du mit Finesse-Waffen angreifst, hast du bei Angriffs- und Schadenswürfen die Wahl zwischen deinem Stärke- und deinem Geschicklichkeitsmodifikator. Du musst allerdings bei beiden Würfen denselben Modifikator verwenden.\n\n**Wurfwaffe:** Waffen mit der Eigenschaft Wurfwaffe können geworfen werden, um Fernkampfangriffe auszuführen, und sie können als Teil des Angriffs gezogen werden. Wenn es sich um eine Nahkampfwaffe handelt, die du wirfst, verwendest du bei Angriffs- und Schadenswürfen den gleichen Attributsmodifikator wie bei Nahkampfangriffen mit der Waffe.\n\n**Meisterschaft – Plagen:** Wenn du eine Kreatur mit dieser Waffe triffst und ihr Schaden zufügst, bist du beim nächsten Angriffswurf gegen diese Kreatur vor Ende deines nächsten Zugs im Vorteil."
  },
  {
    "id": "2024:wurfspeer",
    "slug": "wurfspeer",
    "source": "srd521",
    "edition": "2024",
    "name": "Wurfspeer",
    "category": "weapon",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 5,
      "coin": "sp"
    },
    "weight": 1,
    "bundle": 1,
    "weapon": {
      "category": "simple",
      "kind": "melee",
      "damage": {
        "dice": "1W6",
        "type": "piercing"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [
        "thrown"
      ],
      "versatileDice": null,
      "range": {
        "normal": 9,
        "long": 36
      },
      "propertiesText": "Wurfwaffe (Reichweite 9/36)",
      "mastery": "Verlangsamen"
    },
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Wurfwaffe:** Waffen mit der Eigenschaft Wurfwaffe können geworfen werden, um Fernkampfangriffe auszuführen, und sie können als Teil des Angriffs gezogen werden. Wenn es sich um eine Nahkampfwaffe handelt, die du wirfst, verwendest du bei Angriffs- und Schadenswürfen den gleichen Attributsmodifikator wie bei Nahkampfangriffen mit der Waffe.\n\n**Meisterschaft – Verlangsamen:** Wenn du eine Kreatur mit dieser Waffe triffst und ihr Schaden zufügst, kannst du ihre Bewegungsrate bis zum Beginn deines nächsten Zugs um drei Meter verringern. Wird die Kreatur mehrfach von Waffen mit dieser Eigenschaft getroffen, so wird ihre Bewegungsrate dennoch nur um drei Meter verringert."
  },
  {
    "id": "2024:wurfspeer-des-blitzes",
    "slug": "wurfspeer-des-blitzes",
    "source": "srd521",
    "edition": "2024",
    "name": "Wurfspeer des Blitzes",
    "category": "weapon",
    "rarity": "uncommon",
    "variant": "Wurfspeer",
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": 1,
    "weapon": {
      "category": "simple",
      "kind": "melee",
      "damage": {
        "dice": "1W6",
        "type": "piercing"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [
        "thrown"
      ],
      "versatileDice": null,
      "range": {
        "normal": 9,
        "long": 36
      },
      "propertiesText": "Wurfwaffe (Reichweite 9/36)",
      "mastery": "Verlangsamen"
    },
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Blitz",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "free"
          },
          "uses": {
            "count": 1,
            "recharge": "dawn"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wann immer du einen Angriffswurf mit dieser magischen Waffe ausführst, der trifft, kannst du ihn Blitzschaden statt Stichschaden bewirken lassen.\n\n**Blitz:** Wenn du diese Waffe auf ein Ziel im Abstand von bis zu 36 Metern von dir wirfst, brauchst du keinen Fernkampfangriffswurf auszuführen und kannst die Waffe stattdessen in einen Blitz verwandeln. Dieser Blitz bildet eine 1,5 Meter breite Line zwischen dir und dem Ziel. Das Ziel und alle weiteren Kreaturen in der Line (außer dir) führen einen SG-13-Geschicklichkeitsrettungswurf aus.\n\nMisslingt der Wurf, so erleiden sie 4W6 Blitzschaden, anderenfalls die Hälfte. Unmittelbar nach Bewirken dieses Schadens erscheint die Waffe wieder in deiner Hand. Diese Eigenschaft kann erst ab dem nächsten Morgengrauen erneut auf diese Weise verwendet werden."
  },
  {
    "id": "2024:zauberabwehrschild",
    "slug": "zauberabwehrschild",
    "source": "srd521",
    "edition": "2024",
    "name": "Zauberabwehrschild",
    "category": "armor",
    "rarity": "veryRare",
    "variant": "Schild",
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": 3,
    "weapon": null,
    "armor": {
      "type": "shield",
      "armorClass": 2,
      "strength": null,
      "stealthDisadvantage": false
    },
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "rollMode",
            "scope": {
              "test": "savingThrow",
              "against": "magic"
            },
            "mode": "advantage"
          }
        }
      ],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Schild hältst, bist du bei Rettungswürfen gegen Zauber und andere magische Effekte im Vorteil, und Zauberangriffswürfe gegen dich sind im Nachteil."
  },
  {
    "id": "2024:zauberfluegel",
    "slug": "zauberfluegel",
    "source": "srd521",
    "edition": "2024",
    "name": "Zauberflügel",
    "category": "wondrous",
    "rarity": "rare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [
        {
          "changes": [
            {
              "kind": "movement",
              "mode": "fly",
              "value": 18
            }
          ]
        }
      ],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Mantel trägst, kannst du eine magische Aktion ausführen, um den Mantel in ein Flügelpaar auf deinem Rücken zu verwandeln. Diese Flügel bleiben erhalten, bis eine Stunde vergangen ist oder du den Effekt als magische Aktion vorzeitig beendest. Die Flügel verleihen dir eine Flugbewegungsrate von 18 Metern. Befindest du dich in der Luft, wenn die Flügel verschwinden, so stürzt du ab. Wenn die Flügel verschwunden sind, kannst du sie erst nach 1W12 Stunden erneut verwenden."
  },
  {
    "id": "2024:zauberschriftrolle",
    "slug": "zauberschriftrolle",
    "source": "srd521",
    "edition": "2024",
    "name": "Zauberschriftrolle",
    "category": "scroll",
    "rarity": "varies",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": [],
      "spellScroll": true
    },
    "description": "Eine Zauberschriftrolle trägt die Worte eines einzelnen Zaubers in mystischen Zeichen. Wenn sich der Zauber auf deiner Zauberliste befindet, kannst du die Schriftrolle verlesen und den Zauber wirken, ohne Materialkomponenten zu benötigen. Anderenfalls ist die Schriftrolle für dich unleserlich. Wird der Zauber gewirkt, indem die Schriftrolle verlesen wird, so ist der normale Zeitaufwand zum Wirken erforderlich. Sobald der Zauber gewirkt wurde, zerfällt die Schriftrolle zu Staub. Wird das Wirken des Zaubers unterbrochen, so ist die Schriftrolle nicht vergeudet.\n\nWenn sich der Zauber auf deiner Zauberliste befindet, jedoch einen höheren Grad aufweist, als du normalerweise wirken kannst, musst du einen Attributswurf mit deinem Attribut zum Zauberwirken bestehen, um den Zauber erfolgreich zu wirken. Der SG beträgt 10 plus Grad des Zaubers. Misslingt der Wurf, so verschwindet der Zauber ohne weiteren Effekt von der Schriftrolle.\n\nDer Grad des Zaubers auf der Schriftrolle bestimmt den Rettungswurf-SG und den Angriffsbonus des Zaubers sowie die Seltenheit der Schriftrolle wie in der folgenden Tabelle gezeigt.\n\n| Zaubergrad | Seltenheit | Rettungswurf-SG | Angriffsbonus |\n| --- | --- | --- | --- |\n| Zaubertrick | Gewöhnlich | 13 | +5 |\n| 1 | Gewöhnlich | 13 | +5 |\n| 2 | Ungewöhnlich | 13 | +5 |\n| 3 | Ungewöhnlich | 15 | +7 |\n| 4 | Selten | 15 | +7 |\n| 5 | Selten | 17 | +9 |\n| 6 | Sehr selten | 17 | +9 |\n| 7 | Sehr selten | 18 | +10 |\n| 8 | Sehr selten | 18 | +10 |\n| 9 | Legendär | 19 | +11 |\n\n**Eine Schriftrolle in ein Zauberbuch kopieren:** Ein Magierzauber auf einer Zauberschriftrolle kann in ein Zauberbuch kopiert werden. Dazu muss der kopierende Charakter einen Intelligenzwurf (Arkane Kunde) bestehen, wobei der SG gleich 10 plus Zaubergrad ist. Bei einem Erfolg wird der Zauber kopiert. Unabhängig davon, ob der Wurf gelingt, wird die Zauberschriftrolle zerstört."
  },
  {
    "id": "2024:zauberstab-der-angst",
    "slug": "zauberstab-der-angst",
    "source": "srd521",
    "edition": "2024",
    "name": "Zauberstab der Angst",
    "category": "wand",
    "rarity": "rare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 7,
      "recharge": {
        "on": "dawn",
        "amount": {
          "dice": "1W6+1"
        }
      },
      "start": "full"
    },
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Befehl",
          "effect": {
            "kind": "spell",
            "spell": "Befehl",
            "saveDc": 15
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        },
        {
          "name": "Furcht",
          "effect": {
            "kind": "spell",
            "spell": "Furcht",
            "saveDc": 15
          },
          "cost": {
            "kind": "charges",
            "amount": 3
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieser Zauberstab hat sieben Ladungen.\n\n**Zauber:** Wenn du den Zauberstab hältst, kannst du einen der Zauber der nachstehenden Tabelle damit wirken (Rettungswurf-SG 15). In der Tabelle ist angegeben, wie viele Ladungen du verbrauchen musst, um den Zauber zu wirken.\n\n| Zauber | Ladungskosten |\n| --- | --- |\n| Befehl (nur „Fliehen“ oder „Hinlegen“) | 1 |\n| Furcht (18 m, Kegel) | 3 |\n\n**Ladungen zurückerhalten:** Der Zauberstab erhält täglich im Morgengrauen 1W6+1 verbrauchte Ladungen zurück. Wenn du die letzte Ladung des Zauberstabs verbraucht hast, würfle mit 1W20.\n\nBei einer 1 zerfällt der Zauberstab zu Asche und ist damit zerstört."
  },
  {
    "id": "2024:zauberstab-der-bindung",
    "slug": "zauberstab-der-bindung",
    "source": "srd521",
    "edition": "2024",
    "name": "Zauberstab der Bindung",
    "category": "wand",
    "rarity": "rare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 7,
      "recharge": {
        "on": "dawn",
        "amount": {
          "dice": "1W6+1"
        }
      },
      "start": "full"
    },
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Monster festhalten",
          "effect": {
            "kind": "spell",
            "spell": "Monster festhalten",
            "saveDc": 17
          },
          "cost": {
            "kind": "charges",
            "amount": 5
          }
        },
        {
          "name": "Person festhalten",
          "effect": {
            "kind": "spell",
            "spell": "Person festhalten",
            "saveDc": 17
          },
          "cost": {
            "kind": "charges",
            "amount": 2
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieser Zauberstab hat sieben Ladungen.\n\n**Zauber:** Wenn du den Zauberstab hältst, kannst du einen der Zauber der nachstehenden Tabelle damit wirken (Rettungswurf-SG 17). In der Tabelle ist angegeben, wie viele Ladungen du verbrauchen musst, um den Zauber zu wirken.\n\n| Zauber | Ladungskosten |\n| --- | --- |\n| Monster festhalten | 5 |\n| Person festhalten | 2 |\n\n**Ladungen zurückerhalten:** Der Zauberstab erhält täglich im Morgengrauen 1W6+1 verbrauchte Ladungen zurück. Wenn du die letzte Ladung des Zauberstabs verbraucht hast, würfle mit 1W20.\n\nBei einer 1 zerfällt der Zauberstab zu Asche und ist damit zerstört."
  },
  {
    "id": "2024:zauberstab-der-blitzschlaege",
    "slug": "zauberstab-der-blitzschlaege",
    "source": "srd521",
    "edition": "2024",
    "name": "Zauberstab der Blitzschläge",
    "category": "wand",
    "rarity": "rare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": "durch einen Zauberwirker",
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 7,
      "recharge": {
        "on": "dawn",
        "amount": {
          "dice": "1W6+1"
        }
      },
      "start": "full"
    },
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Blitz",
          "effect": {
            "kind": "spell",
            "spell": "Blitz",
            "saveDc": 15
          },
          "cost": {
            "kind": "charges",
            "amount": 1,
            "perLevelAbove": 1,
            "maxLevel": 5
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieser Zauberstab hat sieben Ladungen. Wenn du ihn hältst, kannst du bis zu drei Ladungen verbrauchen, um den Zauber Blitz (Rettungswurf-SG 15) damit zu wirken. Mit einer Ladung wirkst du den Zauber auf dem 3. Grad. Du kannst den Zaubergrad mit jeder weitere Ladung, die du verbrauchst, um eins erhöhen.\n\n**Ladungen zurückerhalten:** Der Zauberstab erhält täglich im Morgengrauen 1W6+1 verbrauchte Ladungen zurück. Wenn du die letzte Ladung des Zauberstabs verbraucht hast, würfle mit 1W20.\n\nBei einer 1 zerfällt der Zauberstab zu Asche und ist damit zerstört."
  },
  {
    "id": "2024:zauberstab-der-feindeslokalisierung",
    "slug": "zauberstab-der-feindeslokalisierung",
    "source": "srd521",
    "edition": "2024",
    "name": "Zauberstab der Feindeslokalisierung",
    "category": "wand",
    "rarity": "rare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 7,
      "recharge": {
        "on": "dawn",
        "amount": {
          "dice": "1W6+1"
        }
      },
      "start": "full"
    },
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Feinde aufspüren",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieser Zauberstab hat sieben Ladungen. Wenn du ihn hältst, kannst du eine magische Aktion ausführen und eine Ladung verbrauchen. Nun weißt du eine Minute lang, in welcher Richtung sich die nächste dir feindlich gesinnte Kreatur im Abstand von bis zu 18 Metern befindet, jedoch nicht, welchen Abstand sie zu dir hat. Der Zauberstab kann die Anwesenheit von ätherischen, unsichtbaren, verkleideten oder versteckten feindlichen Kreaturen genauso erkennen wie die von offen sichtbaren.\n\nDer Effekt endet, wenn du den Zauberstab nicht mehr hältst.\n\n**Ladungen zurückerhalten:** Der Zauberstab erhält täglich im Morgengrauen 1W6+1 verbrauchte Ladungen zurück. Wenn du die letzte Ladung des Zauberstabs verbraucht hast, würfle mit 1W20.\n\nBei einer 1 zerfällt der Zauberstab zu Asche und ist damit zerstört."
  },
  {
    "id": "2024:zauberstab-der-feuerbaelle",
    "slug": "zauberstab-der-feuerbaelle",
    "source": "srd521",
    "edition": "2024",
    "name": "Zauberstab der Feuerbälle",
    "category": "wand",
    "rarity": "rare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": "durch einen Zauberwirker",
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 7,
      "recharge": {
        "on": "dawn",
        "amount": {
          "dice": "1W6+1"
        }
      },
      "start": "full"
    },
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Feuerball",
          "effect": {
            "kind": "spell",
            "spell": "Feuerball",
            "saveDc": 15
          },
          "cost": {
            "kind": "charges",
            "amount": 1,
            "perLevelAbove": 1,
            "maxLevel": 5
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieser Zauberstab hat sieben Ladungen. Wenn du ihn hältst, kannst du bis zu drei Ladungen verbrauchen, um den Zauber Feuerball (Rettungswurf-SG 15) damit zu wirken. Mit einer Ladung wirkst du den Zauber auf dem 3. Grad. Du kannst den Zaubergrad mit jeder weitere Ladung, die du verbrauchst, um eins erhöhen.\n\n**Ladungen zurückerhalten:** Der Zauberstab erhält täglich im Morgengrauen 1W6+1 verbrauchte Ladungen zurück. Wenn du die letzte Ladung des Zauberstabs verbraucht hast, würfle mit 1W20.\n\nBei einer 1 zerfällt der Zauberstab zu Asche und ist damit zerstört."
  },
  {
    "id": "2024:zauberstab-der-geheimnisse",
    "slug": "zauberstab-der-geheimnisse",
    "source": "srd521",
    "edition": "2024",
    "name": "Zauberstab der Geheimnisse",
    "category": "wand",
    "rarity": "uncommon",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 3,
      "recharge": {
        "on": "dawn",
        "amount": {
          "dice": "1W3"
        }
      },
      "start": "full"
    },
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Geheimnisse aufspüren",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieser Zauberstab hat drei Ladungen und erhält täglich im Morgengrauen 1W3 verbrauchte Ladungen zurück. Wenn du ihn hältst, kannst du eine magische Aktion ausführen und eine Ladung verbrauchen. Falls sich im Abstand von bis zu 18 Metern von dir eine Geheimtür oder eine Falle befindet, pulsiert der Zauberstab und zeigt auf die, die dir am nächsten ist."
  },
  {
    "id": "2024:zauberstab-der-magieerkennung",
    "slug": "zauberstab-der-magieerkennung",
    "source": "srd521",
    "edition": "2024",
    "name": "Zauberstab der Magieerkennung",
    "category": "wand",
    "rarity": "uncommon",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 3,
      "recharge": {
        "on": "dawn",
        "amount": {
          "dice": "1W3"
        }
      },
      "start": "full"
    },
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Magie entdecken",
          "effect": {
            "kind": "spell",
            "spell": "Magie entdecken"
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieser Zauberstab hat drei Ladungen. Wenn du ihn hältst, kannst du eine Ladung verbrauchen, um den Zauber Magie entdecken damit zu wirken. Der Zauberstab erhält täglich im Morgengrauen 1W3 verbrauchte Ladungen zurück."
  },
  {
    "id": "2024:zauberstab-der-magischen-geschosse",
    "slug": "zauberstab-der-magischen-geschosse",
    "source": "srd521",
    "edition": "2024",
    "name": "Zauberstab der Magischen Geschosse",
    "category": "wand",
    "rarity": "uncommon",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 7,
      "recharge": {
        "on": "dawn",
        "amount": {
          "dice": "1W6+1"
        }
      },
      "start": "full"
    },
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Magisches Geschoss",
          "effect": {
            "kind": "spell",
            "spell": "Magisches Geschoss"
          },
          "cost": {
            "kind": "charges",
            "amount": 1,
            "perLevelAbove": 1,
            "maxLevel": 3
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieser Zauberstab hat sieben Ladungen. Wenn du ihn hältst, kannst du bis zu drei Ladungen verbrauchen, um den Zauber Magisches Geschoss damit zu wirken. Mit einer Ladung wirkst du den Zauber auf dem 1. Grad. Du kannst den Zaubergrad mit jeder weitere Ladung, die du verbrauchst, um eins erhöhen.\n\n**Ladungen zurückerhalten:** Der Zauberstab erhält täglich im Morgengrauen 1W6+1 verbrauchte Ladungen zurück. Wenn du die letzte Ladung des Zauberstabs verbraucht hast, würfle mit 1W20.\n\nBei einer 1 zerfällt der Zauberstab zu Asche und ist damit zerstört."
  },
  {
    "id": "2024:zauberstab-der-paralyse",
    "slug": "zauberstab-der-paralyse",
    "source": "srd521",
    "edition": "2024",
    "name": "Zauberstab der Paralyse",
    "category": "wand",
    "rarity": "rare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": "durch einen Zauberwirker",
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 7,
      "recharge": {
        "on": "dawn",
        "amount": {
          "dice": "1W6+1"
        }
      },
      "start": "full"
    },
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Paralysestrahl",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieser Zauberstab hat sieben Ladungen. Wenn du ihn hältst, kannst du eine magische Aktion ausführen und eine Ladung verbrauchen, um von seiner Spitze einen dünnen blauen Strahl auf eine Kreatur im Abstand von bis zu 18 Metern von dir abzufeuern, die du sehen kannst. Das Ziel muss einen SG-15-Konstitutionsrettungswurf bestehen, oder es ist eine Minute lang gelähmt. Das Ziel wiederholt den Rettungswurf am Ende jedes seiner Züge. Bei einem Erfolg endet der Effekt bei ihm.\n\n**Ladungen zurückerhalten:** Der Zauberstab erhält täglich im Morgengrauen 1W6+1 verbrauchte Ladungen zurück. Wenn du die letzte Ladung des Zauberstabs verbraucht hast, würfle mit 1W20.\n\nBei einer 1 zerfällt der Zauberstab zu Asche und ist damit zerstört."
  },
  {
    "id": "2024:zauberstab-der-verwandlung",
    "slug": "zauberstab-der-verwandlung",
    "source": "srd521",
    "edition": "2024",
    "name": "Zauberstab der Verwandlung",
    "category": "wand",
    "rarity": "veryRare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": "durch einen Zauberwirker",
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 7,
      "recharge": {
        "on": "dawn",
        "amount": {
          "dice": "1W6+1"
        }
      },
      "start": "full"
    },
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Verwandlung",
          "effect": {
            "kind": "spell",
            "spell": "Verwandlung",
            "saveDc": 15
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieser Zauberstab hat sieben Ladungen. Wenn du ihn hältst, kannst du eine Ladung verbrauchen, um den Zauber Verwandlung (Rettungswurf-SG 15) damit zu wirken.\n\n**Ladungen zurückerhalten:** Der Zauberstab erhält täglich im Morgengrauen 1W6+1 verbrauchte Ladungen zurück. Wenn du die letzte Ladung des Zauberstabs verbraucht hast, würfle mit 1W20.\n\nBei einer 1 zerfällt der Zauberstab zu Asche und ist damit zerstört."
  },
  {
    "id": "2024:zauberstab-des-kriegsmagiers-1",
    "slug": "zauberstab-des-kriegsmagiers-1",
    "source": "srd521",
    "edition": "2024",
    "name": "Zauberstab des Kriegsmagiers +1",
    "category": "wand",
    "rarity": "uncommon",
    "variant": null,
    "attunement": true,
    "attunementRequirement": "durch einen Zauberwirker",
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": 1,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "stat",
            "stat": "spellAttackBonus",
            "operation": "add",
            "value": 1
          }
        }
      ],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Während du diesen Zauberstab hältst, erhältst du einen Bonus auf Zauberangriffswürfe, der von der Seltenheit des Zauberstabs abhängt. Außerdem ignorierst du Teildeckung, wenn du einen Zauberangriffswurf ausführst."
  },
  {
    "id": "2024:zauberstab-des-kriegsmagiers-2",
    "slug": "zauberstab-des-kriegsmagiers-2",
    "source": "srd521",
    "edition": "2024",
    "name": "Zauberstab des Kriegsmagiers +2",
    "category": "wand",
    "rarity": "rare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": "durch einen Zauberwirker",
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": 2,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "stat",
            "stat": "spellAttackBonus",
            "operation": "add",
            "value": 2
          }
        }
      ],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Während du diesen Zauberstab hältst, erhältst du einen Bonus auf Zauberangriffswürfe, der von der Seltenheit des Zauberstabs abhängt. Außerdem ignorierst du Teildeckung, wenn du einen Zauberangriffswurf ausführst."
  },
  {
    "id": "2024:zauberstab-des-kriegsmagiers-3",
    "slug": "zauberstab-des-kriegsmagiers-3",
    "source": "srd521",
    "edition": "2024",
    "name": "Zauberstab des Kriegsmagiers +3",
    "category": "wand",
    "rarity": "veryRare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": "durch einen Zauberwirker",
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": 3,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "stat",
            "stat": "spellAttackBonus",
            "operation": "add",
            "value": 3
          }
        }
      ],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Während du diesen Zauberstab hältst, erhältst du einen Bonus auf Zauberangriffswürfe, der von der Seltenheit des Zauberstabs abhängt. Außerdem ignorierst du Teildeckung, wenn du einen Zauberangriffswurf ausführst."
  },
  {
    "id": "2024:zauberstab-des-netzes",
    "slug": "zauberstab-des-netzes",
    "source": "srd521",
    "edition": "2024",
    "name": "Zauberstab des Netzes",
    "category": "wand",
    "rarity": "uncommon",
    "variant": null,
    "attunement": true,
    "attunementRequirement": "durch einen Zauberwirker",
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 7,
      "recharge": {
        "on": "dawn",
        "amount": {
          "dice": "1W6+1"
        }
      },
      "start": "full"
    },
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Spinnennetz",
          "effect": {
            "kind": "spell",
            "spell": "Spinnennetz",
            "saveDc": 13
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieser Zauberstab hat sieben Ladungen. Wenn du ihn hältst, kannst du eine Ladung verbrauchen, um den Zauber Spinnennetz (Rettungswurf-SG 13) damit zu wirken.\n\n**Ladungen zurückerhalten:** Der Zauberstab erhält täglich im Morgengrauen 1W6+1 verbrauchte Ladungen zurück. Wenn du die letzte Ladung des Zauberstabs verbraucht hast, würfle mit 1W20.\n\nBei einer 1 zerfällt der Zauberstab zu Asche und ist damit zerstört."
  },
  {
    "id": "2024:zauberstab-des-wunders",
    "slug": "zauberstab-des-wunders",
    "source": "srd521",
    "edition": "2024",
    "name": "Zauberstab des Wunders",
    "category": "wand",
    "rarity": "rare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 7,
      "recharge": {
        "on": "dawn",
        "amount": {
          "dice": "1W6+1"
        }
      },
      "start": "full"
    },
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Wunder",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieser Zauberstab hat sieben Ladungen. Wenn du ihn hältst, kannst du eine magische Aktion ausführen und eine Ladung verbrauchen, während du auf einen Punkt im Abstand von bis zu 36 Metern von dir zielst. Dieser Punkt wird zum Ursprung eines Zaubers oder eines anderen magischen Effekts, der durch Würfeln anhand der Tabelle „Zauberstab des Wunders: Effekte“ ermittelt wird. Mit dem Zauberstab gewirkte Zauber haben den Rettungswurf-SG 15. Beträgt die maximale Reichweite des Zaubers normalerweise weniger als 36 Meter, so wird sie zu 36 Metern, wenn der Zauber mit dem Zauberstab gewirkt wird. Wenn ein Effekt mehrere mögliche Ziele hat, bestimmt der SL zufällig, welches von ihnen betroffen ist.\n\n**Ladungen zurückerhalten:** Der Zauberstab erhält täglich im Morgengrauen 1W6+1 verbrauchte Ladungen zurück. Wenn du die letzte Ladung des Zauberstabs verbraucht hast, würfle mit 1W20.\n\nBei einer 1 zerfällt der Zauberstab zu Staub und ist damit zerstört.\n\n**Zauberstab des Wunders: Effekte**\n\n| 1W100 | Effekt |\n| --- | --- |\n| 1–20 | Du wirkst einen Zauber, der vom ausgewählten Punkt ausgeht. Würfle mit 1W10, um den Zauber zu ermitteln. 1–2: Dunkelheit, 3–4: Feenfeuer, 5–6: Feuerball, 7–8: Verlangsamen, 9–10: Stinkende Wolke. |\n| 21–25 | Am ausgewählten Ursprungspunkt geschieht nichts. Stattdessen bist du bis zum Beginn deines nächsten Zugs betäubt und glaubst, dass soeben etwas Überwältigendes geschehen ist. |\n| 26–30 | Du wirkst den Zauber Windstoß. Die Linie des Zaubers erstreckt sich von dir zum ausgewählten Ursprungspunkt. |\n| 31–35 | Am ausgewählten Ursprungspunkt geschieht nichts. Stattdessen erleidest du 1W6 psychischen Schaden. |\n| 36–40 | Starker Regen fällt eine Minute lang in einem 36 Meter hohen Zylinder mit einem Radius von 18 Metern um den ausgewählten Ursprungspunkt. Während dieser Dauer ist der Wirkungsbereich leicht verschleiert. |\n| 41–45 | Eine Wolke aus 600 übergroßen Schmetterlingen füllt einen 18 Meter hohen Zylinder mit einem Radius von neun Metern um den ausgewählten Ursprungspunkt. Die Schmetterlinge bleiben zehn Minuten lang erhalten. Während dieser Dauer ist der Wirkungsbereich komplett verschleiert. |\n| 46–50 | Du wirkst den Zauber Blitz. Die Linie des Zaubers erstreckt sich von dir zum ausgewählten Ursprungspunkt. |\n| 51–55 | Die dem ausgewählten Ursprungspunkt nächste Kreatur wird vergrößert, als hättest du den Zauber Vergrößern/Verkleinern auf sie gewirkt. Wenn das Ziel ein anderes ist als du und es nicht vom Zauber betroffen werden kann, wirst stattdessen du zum Ziel. |\n| 56–60 | Eine auf magische Art entstandene Kreatur erscheint in einem freien Bereich so nahe wie möglich beim ausgewählten Ursprungspunkt. Sie steht nicht unter deiner Kontrolle und handelt, wie sie es normalerweise tun würde. Die Kreatur verschwindet, wenn eine Stunde vergangen ist oder wenn ihre Trefferpunkte auf 0 sinken. Würfle mit 1W4, um zu ermitteln, welche Kreatur erscheint. 1: ein Nashorn erscheint, 2: ein Elefant erscheint, 3–4: eine Ratte erscheint. |\n| 61–64 | Gras bedeckt einen Kreis mit einem Radius von 18 Metern auf dem Boden, dessen Mittelpunkt so nahe wie möglich beim ausgewählten Ursprungspunkt liegt. Wenn dort bereits Gras wächst, nimmt dieses eine Minute lang die zehnfache Größe an. |\n| 65–68 | Ein Gegenstand, den der SL auswählt, verschwindet in die Ätherebene. Der Gegenstand muss sich im Abstand von bis zu 36 Metern vom ausgewählten Ursprungspunkt befinden. Er darf weder getragen noch gehalten werden und in keiner Abmessung größer als drei Meter sein. Wenn sich keine solchen Gegenstände in Reichweite befinden, geschieht nichts. |\n| 69–72 | Am ausgewählten Ursprungspunkt geschieht nichts. Stattdessen schrumpfst du, als hättest du den Zauber Vergrößern/Verkleinern auf dich selbst gewirkt, und bleibst eine Minute lang verkleinert. |\n| 73–77 | Blätter wachsen aus der Kreatur, die dem ausgewählten Ursprungspunkt am nächsten ist. Werden die Blätter nicht abgepflückt, so werden sie nach 24 Stunden braun und fallen ab. |\n| 78–82 | Am ausgewählten Ursprungspunkt geschieht nichts. Stattdessen geht bunt schimmerndes Licht in einer Ausströmung von neun Metern von dir aus. Jede Kreatur in diesem Bereich muss einen SG-15-Konstitutionsrettungswurf bestehen, oder sie ist eine Minute lang blind. Sie wiederholt den Rettungswurf am Ende jedes ihrer Züge. Bei einem Erfolg endet der Effekt bei ihr. |\n| 83–87 | Am ausgewählten Ursprungspunkt geschieht nichts. Stattdessen wirkst du Unsichtbarkeit auf dich selbst. |\n| 88–92 | Am ausgewählten Ursprungspunkt geschieht nichts. Stattdessen schießen 1W4 × 10 Edelsteine im Wert von jeweils 1 GM in einer neun Meter langen, 1,5 Meter breiten Linie von der Spitze des Zauberstabs zum ausgewählten Ursprungspunkt. Jeder Edelstein bewirkt 1 Wuchtschaden. Der Gesamtschaden durch die Edelsteine wird gleichmäßig auf alle Kreaturen in der Linie verteilt. |\n| 93–97 | Du wirkst den Zauber Verwandlung und zielst auf die Kreatur, die dem ausgewählten Ursprungspunkt am nächsten ist. Würfle mit 1W4, um die neue Gestalt des Ziels zu ermitteln. 1: Schwarzbär, 2: Riesenwespe, 3–4: Frosch. |\n| 98–100 | Die Kreatur, die dem ausgewählten Ursprungspunkt am nächsten ist, führt einen SG-15-Konstitutionsrettungswurf aus. Misslingt der Wurf, so ist die Kreatur festgesetzt und beginnt zu versteinern. Solange sie auf diese Art festgesetzt ist, wiederholt die Kreatur den Rettungswurf am Ende ihres nächsten Zugs. Bei einem erfolgreichen Rettungswurf endet der Effekt. Misslingt der Wurf, so ist die Kreatur nicht mehr festgesetzt, sondern versteinert. Die Versteinerung bleibt bestehen, bis die Kreatur vom Zauber Vollständige Genesung oder ähnlicher Magie befreit wird. |"
  },
  {
    "id": "2024:zelt",
    "slug": "zelt",
    "source": "srd521",
    "edition": "2024",
    "name": "Zelt",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 2,
      "coin": "gp"
    },
    "weight": 10,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "In einem Zelt können bis zu zwei kleine oder mittelgroße Kreaturen schlafen."
  },
  {
    "id": "2024:zepter-der-absorption",
    "slug": "zepter-der-absorption",
    "source": "srd521",
    "edition": "2024",
    "name": "Zepter der Absorption",
    "category": "rod",
    "rarity": "veryRare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 50,
      "recharge": null,
      "start": {
        "dice": "1W10"
      },
      "gainEntered": true
    },
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du dieses Zepter hältst, kannst du eine Reaktion ausführen, um einen Zauber zu absorbieren, der nur auf dich zielt und keinen Wirkungsbereich erzeugt. Der Effekt des absorbierten Zaubers wird aufgehoben, und die Energie des Zaubers – nicht aber der Zauber selbst – wird im Zepter gespeichert. Die Energie entspricht dem Grad, mit dem der Zauber gewirkt wurde. Ein aufgehobener Zauber verflüchtigt sich ohne Effekt, und alle Ressourcen, die zum Wirken verwendet wurden, sind vergeudet. Das Zepter kann im Verlauf seiner Existenz insgesamt bis zu 50 Zauberenergiegrade aufnehmen. Nach 50 Zauberenergiegraden kann es keine Energie mehr aufnehmen. Wenn du das Ziel eines Zaubers bist, den das Zepter nicht speichern kann, hat das Zepter keinen Effekt auf diesen Zauber.\n\nWenn du auf das Zepter eingestimmt bist, weißt du, wie viele Zauberenergiegrade es seit seiner Erschaffung absorbiert hat und wie viele aktuell in ihm gespeichert sind.\n\nWenn du ein Zauberwirker bist und das Zepter hältst, kannst du im Zepter gespeicherte Energie in Zauberplätze umwandeln, um Zauber zu wirken, die du vorbereitet hast oder kennst. Du kannst nur Zauberplätze bis zur Gradzahl deiner eigenen Zauberplätze und höchstens des 5. Grades erzeugen. Die gespeicherten Grade verwendest du statt deiner Zauberplätze. Ansonsten wirkst du die Zauber wie gewohnt. Beispiel: Du kannst drei im Zepter gespeicherte Zauberenergiegrade als Zauberplatz des 3. Grades verwenden.\n\nWenn das Zepter gefunden wird, sind in ihm normalerweise 1W10 Zauberenergiegrade gespeichert. Kann das Zepter keine weitere Zauberenergie aufnehmen und hat keine Energie mehr in sich gespeichert, so wird es nichtmagisch."
  },
  {
    "id": "2024:zepter-der-auferstehung",
    "slug": "zepter-der-auferstehung",
    "source": "srd521",
    "edition": "2024",
    "name": "Zepter der Auferstehung",
    "category": "rod",
    "rarity": "legendary",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": {
      "maximum": 5,
      "recharge": {
        "on": "dawn",
        "amount": 1
      },
      "start": "full"
    },
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Heilung",
          "effect": {
            "kind": "spell",
            "spell": "Heilung"
          },
          "cost": {
            "kind": "charges",
            "amount": 1
          }
        },
        {
          "name": "Auferstehung",
          "effect": {
            "kind": "spell",
            "spell": "Auferstehung"
          },
          "cost": {
            "kind": "charges",
            "amount": 5
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Das Zepter hat fünf Ladungen. Wenn du es hältst, kannst du einen der folgenden Zauber damit wirken: Heilung (verbraucht eine Ladung) oder Auferstehung (verbraucht fünf Ladungen).\n\nDas Zepter erhält täglich im Morgengrauen eine verbrauchte Ladung zurück. Wenn du die letzte Ladung verbraucht hast, würfle mit 1W20. Bei einer 1 verschwindet das Zepter in einem harmlosen gleißenden Ausbruch."
  },
  {
    "id": "2024:zepter-der-herrschaft",
    "slug": "zepter-der-herrschaft",
    "source": "srd521",
    "edition": "2024",
    "name": "Zepter der Herrschaft",
    "category": "rod",
    "rarity": "rare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Gehorsam verlangen",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "free"
          },
          "uses": {
            "count": 1,
            "recharge": "dawn"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Du kannst eine magische Aktion ausführen, um das Zepter zu präsentieren und von jeder Kreatur deiner Wahl im Abstand von bis zu 36 Metern von dir, die du sehen kannst, Gehorsam zu verlangen. Jedes Ziel muss einen SG-15-Weisheitsrettungswurf bestehen, oder es ist acht Stunden lang bezaubert. Eine auf diese Art bezauberte Kreatur sieht dich als ihren vertrauenswürdigen Anführer. Wenn ihr von dir oder deinen Verbündeten Schaden zugefügt wird oder sie einen Befehl erhält, der ihrer Natur widerspricht, endet die Bezauberung bei ihr. Wurde diese Eigenschaft verwendet, so kann sie erst ab dem nächsten Morgengrauen erneut verwendet werden."
  },
  {
    "id": "2024:zepter-der-herrschaftlichen-macht",
    "slug": "zepter-der-herrschaftlichen-macht",
    "source": "srd521",
    "edition": "2024",
    "name": "Zepter der Herrschaftlichen Macht",
    "category": "rod",
    "rarity": "legendary",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": 2,
    "weapon": {
      "category": "simple",
      "kind": "melee",
      "damage": {
        "dice": "1W6",
        "type": "bludgeoning"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [],
      "versatileDice": null,
      "range": null,
      "propertiesText": "−",
      "mastery": "Auslaugen"
    },
    "armor": null,
    "container": null,
    "bonus": 3,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [
        {
          "name": "Lähmen",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "free"
          },
          "uses": {
            "count": 1,
            "recharge": "dawn"
          }
        },
        {
          "name": "Leben entziehen",
          "effect": {
            "kind": "actions",
            "actions": [
              {
                "kind": "heal",
                "targets": {
                  "allies": 1,
                  "perSlotAbove": 0,
                  "self": true
                },
                "amount": "entered",
                "roll": {
                  "dice": "4W6",
                  "half": true
                }
              }
            ]
          },
          "cost": {
            "kind": "free"
          },
          "uses": {
            "count": 1,
            "recharge": "dawn"
          }
        },
        {
          "name": "Terrorisieren",
          "effect": {
            "kind": "actions",
            "actions": []
          },
          "cost": {
            "kind": "free"
          },
          "uses": {
            "count": 1,
            "recharge": "dawn"
          }
        }
      ],
      "toggles": [
        {
          "changes": [
            {
              "kind": "weaponDamageDice",
              "dice": "2W6",
              "damageType": "fire",
              "when": "thisWeapon"
            }
          ]
        },
        {
          "changes": [
            {
              "kind": "d20Bonus",
              "scope": {
                "test": "abilityCheck",
                "ability": "strength",
                "against": "breakingDoors"
              },
              "amount": 10
            }
          ]
        }
      ],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieses Zepter hat einen verbreiterten Kopf und kann als magischer Streitkolben verwendet werden. Dieser gewährt einen Bonus von +3 auf Angriffs- und Schadenswürfe, die mit ihm ausgeführt werden. Das Zepter trägt sechs Knöpfe im Heft, die ihm verschiedene Eigenschaften verleihen. Es hat außerdem drei weitere Eigenschaften, die unten aufgeführt sind.\n\n**Knöpfe:** Du kannst als Bonusaktion einen der folgenden Knöpfe drücken. Der Effekt eines Knopfs hält an, bis du einen anderen Knopf drückst (oder denselben Knopf erneut, wodurch das Zepter wieder seine normale Gestalt annimmt):\n\n**Knopf 1:** Aus dem Ende gegenüber dem verbreiterten Zepterkopf wächst eine feurige Klinge. Die Flammen spenden in einem Radius von zwölf Metern helles Licht und in einem Radius von weiteren zwölf Metern dämmriges Licht.\n\nDie Klinge funktioniert als magisches Lang- oder Kurzschwert (nach deiner Wahl) und bewirkt bei einem Treffer zusätzlich 2W6 Feuerschaden.\n\n**Knopf 2:** Der verbreiterte Kopf des Zepters wird schmaler, und zwei halbmondförmige Klingen erscheinen. Das Zepter verwandelt sich in eine magische Streitaxt mit einem Bonus von +3 auf Angriffs- und Schadenswürfe, die du mit ihr ausführst.\n\n**Knopf 3:** Der verbreiterte Kopf des Zepters wird schmaler, eine Speerspitze erscheint am oberen Ende, und der Griff verlängert sich zu einem 1,8 Meter langen Heft. Das Zepter verwandelt sich in einen magischen Speer mit einem Bonus von +3 auf Angriffs- und Schadenswürfe, die du mit ihm ausführst.\n\n**Knopf 4:** Das Zepter verwandelt sich in eine bis zu 15 Meter (nach deiner Wahl) lange Kletterstange, wobei die Knöpfe des Zepters in Reichweite bleiben. In Oberflächen, die hart wie Granit sind, wird die Stange mithilfe eines Dorns am unteren Ende und dreier Haken am oberen Ende verankert. Alle 30 Zentimeter erscheinen 7,5 Zentimeter breite waagerechte Sprossen, sodass eine Leiter entsteht. Die Stange kann bis zu 2.000 Kilogramm Last tragen. Wird sie mit mehr Gewicht belastet oder kann sie sich nicht solide verankern, so nimmt sie wieder ihre normale Form an.\n\n**Knopf 5:** Das Zepter verwandelt sich in einen tragbaren Rammbock. Dieser gewährt dem Anwender einen Bonus von +10 auf Stärkewürfe (Athletik), die ausgeführt werden, um Türen, Barrikaden und andere Barrieren zu durchbrechen.\n\n**Knopf 6:** Das Zepter nimmt seine normale Form an und weist zum magnetischen Norden.\n\n(Wenn diese Funktion des Zepters an einem Ort verwendet wird, der keinen magnetischen Norden hat, geschieht nichts.) Außerdem vermittelt es dir, wie weit du dich unter oder über dem Boden befindest.\n\n**Lähmen:** Wenn du eine Kreatur bei einem Nahkampfangriff mit diesem Zepter triffst, kannst du sie zu einem SG-17-Konstitutionsrettungswurf zwingen. Misslingt der Wurf, so ist das Ziel eine Minute lang gelähmt. Das Ziel wiederholt den Rettungswurf am Ende jedes seiner Züge.\n\nBei einem Erfolg endet der Effekt bei ihm. Wurde diese Eigenschaft verwendet, so kann sie erst im nächsten Morgengrauen erneut verwendet werden.\n\n**Leben entziehen:** Wenn du eine Kreatur bei einem Nahkampfangriff mit diesem Zepter triffst, kannst du sie zu einem SG-17-Konstitutionsrettungswurf zwingen. Misslingt der Wurf, so erleidet das Ziel zusätzlich 4W6 nekrotischen Schaden, und du erhältst eine Anzahl von Trefferpunkten in Höhe der Hälfte des nekrotischen Schadens zurück.\n\nWurde diese Eigenschaft verwendet, so kann sie erst im nächsten Morgengrauen erneut verwendet werden.\n\n**Terrorisieren:** Wenn du das Zepter hältst, kannst du eine magische Aktion ausführen, um jede Kreatur im Abstand von bis zu neun Metern von dir, die du sehen kannst, zu einem SG-17-Weisheitsrettungswurf zu zwingen. Misslingt der Wurf, so ist das Ziel eine Minute lang verängstigt. Ein verängstigtes Ziel wiederholt den Rettungswurf am Ende jedes seiner Züge. Bei einem Erfolg endet der Effekt bei ihm. Wurde diese Eigenschaft verwendet, so kann sie erst im nächsten Morgengrauen erneut verwendet werden."
  },
  {
    "id": "2024:zepter-der-sicherheit",
    "slug": "zepter-der-sicherheit",
    "source": "srd521",
    "edition": "2024",
    "name": "Zepter der Sicherheit",
    "category": "rod",
    "rarity": "veryRare",
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du dieses Zepter hältst, kannst du eine magische Aktion ausführen, um es zu aktivieren. Das Zepter transportiert dann dich und bis zu 199 bereitwillige Kreaturen, die du sehen kannst, sofort auf eine Halbebene. Du bestimmst, welche Form die Halbebene hat. Sie könnte ein ruhiger Garten, eine quirlige Taverne, ein weitläufiger Palast, eine Tropeninsel, ein herrlicher Jahrmarkt oder was immer dir einfällt sein. Unabhängig von ihrer Art gibt es auf der Halbebene genügend Wasser und Nahrung für ihre Besucher, und die Umgebung kann diesen keinen Schaden zufügen. Ansonsten kann alles, womit interagiert werden kann, nur dort existieren. Beispiel: Wird dort eine Blume in einem Garten gepflückt, so verschwindet sie, sobald sie die Halbebene verlässt.\n\nFür jede auf der Halbebene verbrachte Stunde erhält ein Besucher Trefferpunkte zurück, als hätte er 1 Trefferpunktewürfel verbraucht. Außerdem altern Kreaturen dort nicht, obwohl die Zeit normal vergeht. Besucher können bis zu 200 Tage geteilt durch die Anzahl der anwesenden Kreaturen (abgerundet) auf der Halbebene verbringen.\n\nWenn die Zeit abläuft oder du eine magische Aktion ausführst, um den Effekt zu beenden, gelangen alle Besucher wieder in den Bereich, die sie bei Aktivieren des Zepters besetzt hatten, oder in den nächstgelegenen freien Bereich. Wurde diese Eigenschaft verwendet, so kann sie erst nach zehn Tagen erneut verwendet werden."
  },
  {
    "id": "2024:zepter-der-wachsamkeit",
    "slug": "zepter-der-wachsamkeit",
    "source": "srd521",
    "edition": "2024",
    "name": "Zepter der Wachsamkeit",
    "category": "rod",
    "rarity": "veryRare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "rollMode",
            "scope": {
              "test": "abilityCheck",
              "skill": "perception"
            },
            "mode": "advantage"
          }
        },
        {
          "change": {
            "kind": "rollMode",
            "scope": {
              "test": "initiative"
            },
            "mode": "advantage"
          }
        }
      ],
      "powers": [
        {
          "name": "Gift und Krankheit entdecken",
          "effect": {
            "kind": "spell",
            "spell": "Gift und Krankheit entdecken"
          },
          "cost": {
            "kind": "free"
          }
        },
        {
          "name": "Gutes und Böses entdecken",
          "effect": {
            "kind": "spell",
            "spell": "Gutes und Böses entdecken"
          },
          "cost": {
            "kind": "free"
          }
        },
        {
          "name": "Magie entdecken",
          "effect": {
            "kind": "spell",
            "spell": "Magie entdecken"
          },
          "cost": {
            "kind": "free"
          }
        },
        {
          "name": "Unsichtbares sehen",
          "effect": {
            "kind": "spell",
            "spell": "Unsichtbares sehen"
          },
          "cost": {
            "kind": "free"
          }
        },
        {
          "name": "Schützende Aura",
          "effect": {
            "kind": "actions",
            "actions": [
              {
                "kind": "effect",
                "targets": {
                  "allies": 99,
                  "perSlotAbove": 0
                },
                "duration": {
                  "concentration": false,
                  "rounds": 100
                },
                "changes": [
                  {
                    "kind": "stat",
                    "stat": "armorClass",
                    "operation": "add",
                    "value": 1
                  },
                  {
                    "kind": "d20Bonus",
                    "scope": {
                      "test": "savingThrow"
                    },
                    "amount": 1
                  }
                ]
              }
            ]
          },
          "cost": {
            "kind": "free"
          },
          "uses": {
            "count": 1,
            "recharge": "dawn"
          }
        }
      ],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Dieses Zepter hat die folgenden Eigenschaften:\n\n**Wachsamkeit:** Wenn du das Zepter hältst, bist du bei Weisheitswürfen (Wahrnehmung) und Initiativewürfen im Vorteil.\n\n**Zauber:** Wenn du das Zepter hältst, kannst du die folgenden Zauber damit wirken:\n\n- Gutes und Böses entdecken\n- Magie entdecken\n- Gift und Krankheit entdecken\n- Unsichtbares sehen\n\n**Schützende Aura:** Du kannst das Heft des Zepters als magische Aktion in den Boden rammen, woraufhin der Kopf des Zepters in einem Radius von 18 Metern helles Licht und in einem Radius von weiteren 18 Metern dämmriges Licht spendet. Im hellen Licht erhaltet du und deine Verbündeten einen Bonus von +1 auf die Rüstungsklasse und auf Rettungswürfe, und ihr könnt die Position von unsichtbaren feindlich gesinnten Kreaturen spüren, die sich ebenfalls in diesem hellen Licht befinden.\n\nDer Kopf des Zepters hört auf zu leuchten und der Effekt endet, wenn zehn Minuten vergangen sind oder wenn eine Kreatur eine magische Aktion ausführt, um das Zepter aus dem Boden zu ziehen. Wurde diese Eigenschaft verwendet, so kann sie erst im nächsten Morgengrauen erneut verwendet werden."
  },
  {
    "id": "2024:zunderkaestchen",
    "slug": "zunderkaestchen",
    "source": "srd521",
    "edition": "2024",
    "name": "Zunderkästchen",
    "category": "gear",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 5,
      "coin": "sp"
    },
    "weight": 0.5,
    "bundle": 1,
    "weapon": null,
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Ein Zunderkästchen ist ein kleiner Behälter mit Feuerstahl, Feuerstein und Zunder (meist ein ölgetränktes Stoffstück), um ein Feuer zu entfachen. Soll damit eine Fackel, eine Kerze, eine Lampe, eine Laterne oder ein anderer Gegenstand mit freiliegendem Brennstoff entzündet werden, so ist dafür eine Bonusaktion erforderlich. Das Entfachen jedes anderen Feuers dauert eine Minute."
  },
  {
    "id": "2024:zweihandaxt",
    "slug": "zweihandaxt",
    "source": "srd521",
    "edition": "2024",
    "name": "Zweihandaxt",
    "category": "weapon",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 30,
      "coin": "gp"
    },
    "weight": 3.5,
    "bundle": 1,
    "weapon": {
      "category": "martial",
      "kind": "melee",
      "damage": {
        "dice": "1W12",
        "type": "slashing"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [
        "heavy",
        "twoHanded"
      ],
      "versatileDice": null,
      "range": null,
      "propertiesText": "Schwer, Zweihändig",
      "mastery": "Spalten"
    },
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Schwer:** Du bist bei Angriffswürfen mit schweren Waffen im Nachteil, wenn du bei Nahkampfwaffen einen Stärkewert von weniger als 13 und bei Fernkampfwaffen einen Geschicklichkeitswert von weniger als 13 hast.\n\n**Zweihändig:** Waffen mit der Eigenschaft Zweihändig müssen mit zwei Händen geführt werden.\n\n**Meisterschaft – Spalten:** Wenn du eine Kreatur mit einem Nahkampfangriffswurf triffst, den du mit dieser Waffe ausführst, kannst du mit der Waffe einen weiteren Nahkampfangriff auf eine zweite Kreatur im Abstand von bis zu 1,5 Metern von der ersten ausführen, sofern die zweite sich ebenfalls in Reichweite befindet.\n\nBei einem Treffer erleidet die Kreatur den Waffenschaden. Du fügst dem Schaden jedoch nicht deinen Attributsmodifikator hinzu, sofern dieser Modifikator nicht negativ ist. Du kannst diesen zusätzlichen Angriff nur einmal pro Zug ausführen."
  },
  {
    "id": "2024:zweihandhammer",
    "slug": "zweihandhammer",
    "source": "srd521",
    "edition": "2024",
    "name": "Zweihandhammer",
    "category": "weapon",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 10,
      "coin": "gp"
    },
    "weight": 5,
    "bundle": 1,
    "weapon": {
      "category": "martial",
      "kind": "melee",
      "damage": {
        "dice": "2W6",
        "type": "bludgeoning"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [
        "heavy",
        "twoHanded"
      ],
      "versatileDice": null,
      "range": null,
      "propertiesText": "Schwer, Zweihändig",
      "mastery": "Umstoßen"
    },
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Schwer:** Du bist bei Angriffswürfen mit schweren Waffen im Nachteil, wenn du bei Nahkampfwaffen einen Stärkewert von weniger als 13 und bei Fernkampfwaffen einen Geschicklichkeitswert von weniger als 13 hast.\n\n**Zweihändig:** Waffen mit der Eigenschaft Zweihändig müssen mit zwei Händen geführt werden.\n\n**Meisterschaft – Umstoßen:** Wenn du eine Kreatur mit dieser Waffe triffst, kannst du sie zu einem Konstitutionsrettungswurf (SG 8 plus Attributsmodifikator für den Angriffswurf plus dein Übungsbonus) zwingen. Misslingt der Wurf, so wird die Kreatur umgestoßen und hat den Zustand Liegend."
  },
  {
    "id": "2024:zweihandknueppel",
    "slug": "zweihandknueppel",
    "source": "srd521",
    "edition": "2024",
    "name": "Zweihandknüppel",
    "category": "weapon",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 2,
      "coin": "sp"
    },
    "weight": 5,
    "bundle": 1,
    "weapon": {
      "category": "simple",
      "kind": "melee",
      "damage": {
        "dice": "1W8",
        "type": "bludgeoning"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [
        "twoHanded"
      ],
      "versatileDice": null,
      "range": null,
      "propertiesText": "Zweihändig",
      "mastery": "Stoßen"
    },
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Zweihändig:** Waffen mit der Eigenschaft Zweihändig müssen mit zwei Händen geführt werden.\n\n**Meisterschaft – Stoßen:** Wenn du eine Kreatur mit dieser Waffe triffst, kannst du sie bis zu drei Meter weit in gerader Linie von dir wegstoßen, sofern sie von höchstens großer Größe ist."
  },
  {
    "id": "2024:zweihandschwert",
    "slug": "zweihandschwert",
    "source": "srd521",
    "edition": "2024",
    "name": "Zweihandschwert",
    "category": "weapon",
    "rarity": null,
    "variant": null,
    "attunement": false,
    "attunementRequirement": null,
    "cost": {
      "amount": 50,
      "coin": "gp"
    },
    "weight": 3,
    "bundle": 1,
    "weapon": {
      "category": "martial",
      "kind": "melee",
      "damage": {
        "dice": "2W6",
        "type": "slashing"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [
        "heavy",
        "twoHanded"
      ],
      "versatileDice": null,
      "range": null,
      "propertiesText": "Schwer, Zweihändig",
      "mastery": "Streifen"
    },
    "armor": null,
    "bonus": null,
    "container": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "**Schwer:** Du bist bei Angriffswürfen mit schweren Waffen im Nachteil, wenn du bei Nahkampfwaffen einen Stärkewert von weniger als 13 und bei Fernkampfwaffen einen Geschicklichkeitswert von weniger als 13 hast.\n\n**Zweihändig:** Waffen mit der Eigenschaft Zweihändig müssen mit zwei Händen geführt werden.\n\n**Meisterschaft – Streifen:** Wenn dein Angriffswurf mit dieser Waffe eine Kreatur verfehlt, kannst du der Kreatur Schaden in Höhe des Attributsmodifikators zufügen, den du für den Angriffswurf verwendet hast. Die Schadensart entspricht der Waffe. Der Schaden kann nur durch Erhöhen des Attributsmodifikators erhöht werden."
  },
  {
    "id": "2024:zwergische-ritterruestung",
    "slug": "zwergische-ritterruestung",
    "source": "srd521",
    "edition": "2024",
    "name": "Zwergische Ritterrüstung",
    "category": "armor",
    "rarity": "veryRare",
    "variant": "Plattenpanzer oder Ritterrüstung",
    "attunement": false,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": 32.5,
    "weapon": null,
    "armor": {
      "type": "heavy",
      "armorClass": 18,
      "strength": 15,
      "stealthDisadvantage": true
    },
    "container": null,
    "bonus": 2,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diese Rüstung trägst, erhältst du einen Bonus von +2 auf deine Rüstungsklasse. Wenn ein Effekt dich gegen deinen Willen über den Boden bewegt, kannst du außerdem eine Reaktion ausführen, um die Entfernung dieser Bewegung um bis zu drei Meter zu verringern."
  },
  {
    "id": "2024:zwergischer-guertel",
    "slug": "zwergischer-guertel",
    "source": "srd521",
    "edition": "2024",
    "name": "Zwergischer Gürtel",
    "category": "wondrous",
    "rarity": "rare",
    "variant": null,
    "attunement": true,
    "attunementRequirement": null,
    "cost": null,
    "bundle": 1,
    "weight": null,
    "weapon": null,
    "armor": null,
    "container": null,
    "bonus": null,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "stat",
            "stat": "constitution",
            "operation": "add",
            "value": 2,
            "maximum": 20
          }
        },
        {
          "change": {
            "kind": "rollMode",
            "scope": {
              "test": "abilityCheck",
              "ability": "charisma",
              "skill": "persuasion",
              "against": "dwarves"
            },
            "mode": "advantage"
          }
        },
        {
          "change": {
            "kind": "damageDefense",
            "defense": "resistance",
            "damageType": "poison"
          }
        },
        {
          "change": {
            "kind": "rollMode",
            "scope": {
              "test": "savingThrow",
              "against": "poisoned"
            },
            "mode": "advantage"
          }
        },
        {
          "change": {
            "kind": "sense",
            "sense": "darkvision",
            "value": 18
          }
        }
      ],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Wenn du diesen Gürtel trägst, erhältst du die folgenden Vorzüge:\n\n**Zähigkeit:** Dein Konstitutionswert wird um 2 erhöht (auf höchstens 20).\n\n**Zwergenfreund:** Du bist bei Charismawürfen (Überzeugen) im Vorteil, die erfolgen, um mit Zwergen und Duergar zu interagieren.\n\n**Zwergisch:** Du sprichst Zwergisch.\n\nWenn du auf den Gürtel eingestimmt bist, besteht außerdem täglich im Morgengrauen eine Chance von 50 Prozent, dass dir ein Vollbart wächst (sofern dies möglich ist) oder dass dein Bart dichter wird, falls du schon einen hast.\n\nFalls du kein Zwerg oder Duergar bist, erhältst du folgende zusätzliche Vorzüge, wenn du den Gürtel trägst:\n\n**Dunkelsicht:** Du hast Dunkelsicht mit einer Reichweite von 18 Metern.\n\n**Unempfindlichkeit:** Du bist gegen Giftschaden resistent. Außerdem bist du bei Rettungswürfen zum Vermeiden oder Beenden des Zustands Vergiftet im Vorteil."
  },
  {
    "id": "2024:zwergischer-wurfhammer",
    "slug": "zwergischer-wurfhammer",
    "source": "srd521",
    "edition": "2024",
    "name": "Zwergischer Wurfhammer",
    "category": "weapon",
    "rarity": "veryRare",
    "variant": "Kriegshammer",
    "attunement": true,
    "attunementRequirement": "durch einen Zwerg oder eine Kreatur, die auf einen Zwergischen Gürtel eingestimmt ist",
    "cost": null,
    "bundle": 1,
    "weight": 2.5,
    "weapon": {
      "category": "martial",
      "kind": "melee",
      "damage": {
        "dice": "1W8",
        "type": "bludgeoning"
      },
      "extraDamage": [],
      "ability": null,
      "properties": [
        "versatile",
        "thrown"
      ],
      "versatileDice": "1W10",
      "range": {
        "normal": 6,
        "long": 18
      },
      "propertiesText": "Vielseitig (1W10), Wurfwaffe (Reichweite 6/18)",
      "mastery": "Stoßen"
    },
    "armor": null,
    "container": null,
    "bonus": 3,
    "contents": [],
    "charges": null,
    "mechanics": {
      "passive": [
        {
          "change": {
            "kind": "weaponDamageDice",
            "dice": "1W8",
            "damageType": "force",
            "when": "thrownAttack"
          }
        },
        {
          "change": {
            "kind": "weaponDamageDice",
            "dice": "1W8",
            "damageType": "force",
            "when": "thrownAttack",
            "against": "giants"
          }
        }
      ],
      "powers": [],
      "toggles": [],
      "grants": {
        "savingThrows": [],
        "skills": [],
        "weapons": []
      },
      "variants": []
    },
    "description": "Du erhältst einen Bonus von +3 auf Angriffs- und Schadenswürfe, die du mit dieser magischen Waffe ausführst. Sie ist eine Wurfwaffe mit einer Grundreichweite von sechs Metern und einer Maximalreichweite von 18 Metern. Wenn du mit ihr bei einem Fernkampfangriff triffst, bewirkt sie zusätzlich 1W8 Energieschaden (2W8 Energieschaden, wenn das Ziel ein Riese ist). Sofort nach dem Angriff fliegt die Waffe zurück in deine Hand."
  }
];
