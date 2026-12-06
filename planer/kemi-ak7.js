/* =====================================================================
   STUDIEPLAN – Kemi: lösningar, atomer och separation (åk 7)
   Målen kommer från lärarens "Chemistry Review" (repetitionslistan).
   Varje mål pekar på avsnitt i portalen: "område/kapitel/avsnitt".
   Adress: #/plan/kemi-ak7
   ===================================================================== */
Portal.plan({
  id: "kemi-ak7",
  titel: "Kemi – studiekompis",
  text: "Det här ska du kunna till provet enligt repetitionslistan. Bocka av målen när du kan dem.",
  arskurs: 7,
  mal: [
    { text: "Vet vad ett löst ämne, lösningsmedel och lösning är. (solute, solvent, solution)",
      avsnitt: ["blandningar-separation/blandningar/losning"],
      quiz: "kemi7-losning" },
    { text: "Kan förklara upplöst och mättat. (dissolved, saturated)",
      avsnitt: ["blandningar-separation/blandningar/losning", "blandningar-separation/blandningar/mattad"],
      quiz: "kemi7-mattad" },
    { text: "Skillnaden mellan grundämnen, blandningar och föreningar. (elements, mixtures, compounds)",
      avsnitt: ["materiens-uppbyggnad/atomer/grundamnen", "materiens-uppbyggnad/atomer/foreningar",
                "blandningar-separation/blandningar/blandning"],
      quiz: "kemi7-amnen" },
    { text: "Delar av en atom och var de är placerade. (parts of an atom)",
      avsnitt: ["materiens-uppbyggnad/atomer/atomen", "atom-och-karnfysik/atom/karna"],
      quiz: "kemi7-atomen" },
    { text: "Skillnaden mellan atommassan och atomnumret. (atomic mass, atomic number)",
      avsnitt: ["materiens-uppbyggnad/atomer/periodiska"],
      quiz: "kemi7-atomnummer" },
    { text: "Hur dekantering, filtrering, destillation, kromatografi och centrifugering fungerar.",
      avsnitt: ["blandningar-separation/separation/separera", "blandningar-separation/separation/dekantera",
                "blandningar-separation/separation/filtrera", "blandningar-separation/separation/destillation",
                "blandningar-separation/separation/kromatografi"],
      quiz: "kemi7-separation" }
  ]
});
