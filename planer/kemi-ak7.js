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
      avsnitt: ["blandningar-separation/blandningar/losning"] },
    { text: "Kan förklara upplöst och mättat. (dissolved, saturated)",
      avsnitt: ["blandningar-separation/blandningar/losning", "blandningar-separation/blandningar/mattad"],
      saknas: "I bildspelet finns också kristallisering: när en varm, mättad lösning kyls kommer det lösta ämnet ut som kristaller. Det finns inte i portalen än." },
    { text: "Skillnaden mellan grundämnen, blandningar och föreningar. (elements, mixtures, compounds)",
      avsnitt: ["materiens-uppbyggnad/atomer/grundamnen", "materiens-uppbyggnad/atomer/foreningar",
                "blandningar-separation/blandningar/blandning"],
      saknas: "Orden homogen blandning (ser likadan ut överallt, som saltvatten) och heterogen blandning (man ser delarna, som müsli) används i bildspelet men står inte i portalen än." },
    { text: "Delar av en atom och var de är placerade. (parts of an atom)",
      avsnitt: ["materiens-uppbyggnad/atomer/atomen", "atom-och-karnfysik/atom/karna"] },
    { text: "Skillnaden mellan atommassan och atomnumret. (atomic mass, atomic number)",
      avsnitt: ["materiens-uppbyggnad/atomer/periodiska", "atom-och-karnfysik/notation/notation"],
      saknas: "I bildspelet kallas det masstal: protoner + neutroner. Masstalet förklaras i Atomnotation (fysik). Antal neutroner = masstal − atomnummer." },
    { text: "Hur dekantering, filtrering, destillation, kromatografi och centrifugering fungerar.",
      avsnitt: ["blandningar-separation/separation/separera", "blandningar-separation/separation/dekantera",
                "blandningar-separation/separation/filtrera", "blandningar-separation/separation/destillation",
                "blandningar-separation/separation/kromatografi"],
      saknas: "Centrifugen finns som fördjupning under Sedimentering och dekantering." }
  ]
});
