/* =====================================================================
   STUDIEPLAN – Kemi: lösningar, atomer och separation (åk 7)
   Målen kommer från lärarens "Chemistry Review" och bedömningsmatris.
   Varje mål pekar på avsnitt i portalen: "område/kapitel/avsnitt".
   Adress: #/plan/kemi-ak7
   ===================================================================== */
Portal.plan({
  id: "kemi-ak7",
  titel: "Kemi – studiekompis",
  text: "Det här ska du kunna till provet. Bocka av målen när du kan dem. Mål 7 och 8 står inte på repetitionslistan, men finns i bedömningsmatrisen.",
  arskurs: 7,
  mal: [
    { text: "Vet vad ett löst ämne, lösningsmedel och lösning är. (solute, solvent, solution)",
      avsnitt: ["blandningar-separation/blandningar/losning"] },
    { text: "Kan förklara upplöst och mättat. (dissolved, saturated)",
      avsnitt: ["blandningar-separation/blandningar/losning", "blandningar-separation/blandningar/mattad"],
      saknas: "\"Lika löser lika\" (polär och opolär) finns bara som fördjupning i Formler och molekylers form, för åk 8–9." },
    { text: "Skillnaden mellan grundämnen, blandningar och föreningar. (elements, mixtures, compounds)",
      avsnitt: ["materiens-uppbyggnad/atomer/grundamnen", "materiens-uppbyggnad/atomer/foreningar",
                "blandningar-separation/blandningar/blandning"] },
    { text: "Delar av en atom och var de är placerade. (parts of an atom)",
      avsnitt: ["materiens-uppbyggnad/atomer/atomen", "atom-och-karnfysik/atom/karna"] },
    { text: "Skillnaden mellan atommassan och atomnumret. (atomic mass, atomic number)",
      avsnitt: ["materiens-uppbyggnad/atomer/periodiska", "atom-och-karnfysik/notation/notation"],
      saknas: "Atommassan förklaras inte i kemidelen än. Masstalet i Atomnotation är nästan samma sak: antalet protoner + neutroner." },
    { text: "Hur dekantering, filtrering, destillation, kromatografi och centrifugering fungerar.",
      avsnitt: ["blandningar-separation/separation/dekantera", "blandningar-separation/separation/filtrera",
                "blandningar-separation/separation/destillation", "blandningar-separation/separation/kromatografi"],
      saknas: "Centrifugen finns som fördjupning under Sedimentering och dekantering." },
    { text: "Förklara fast, flytande och gas med orden energi, vibration, temperatur, partiklar och avstånd. (states of matter)",
      avsnitt: ["materiens-uppbyggnad/egenskaper/aggregation"] },
    { text: "Vattenföroreningar: varifrån de kommer, vad de gör och hur man kan stoppa dem. (pollution)",
      avsnitt: ["blandningar-separation/separation/reningsverk"],
      saknas: "Vattenföroreningar finns inte i portalen än – bara hur reningsverket renar vattnet." }
  ]
});
