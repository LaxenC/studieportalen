/* =====================================================================
   ARBETSOMRÅDE – Blandningar och separationsmetoder
   ---------------------------------------------------------------------
   Kapitel (i ordning). Texterna finns i texter/<id>.md och
   uppgifterna i uppgifter/<id>.js.
   ===================================================================== */
Portal.omrade({
  id: "blandningar-separation",
  namn: "Blandningar och separationsmetoder",
  text: "Rena ämnen, blandningar och lösningar – och hur man separerar dem.",
  bild: '<img src="kemi/blandningar-separation/bilder/kort.svg?v=1" alt="" style="width:120px;height:auto">',
  arskurs: [7],
  kapitel: [
    { id: "blandningar", namn: "Blandningar och lösningar", farg: "blue", bild: '<div class="art"><img src="kemi/blandningar-separation/bilder/kort-blandningar.svg?v=1" alt="" style="height:96px;width:auto"></div>',
      text: "Var tar sockret vägen när det löser sig i teet?",
      trad: { t: "Ämnen", barn: [
        { t: "Rena ämnen", av: "blandning", barn: [
          { t: "Grundämnen", lank: "#/kemi/materiens-uppbyggnad/las/atomer/grundamnen" },
          { t: "Kemiska föreningar", lank: "#/kemi/materiens-uppbyggnad/las/atomer/foreningar" } ] },
        { t: "Blandningar", av: "blandning", barn: [
          { t: "Homogena", las: "blandning", barn: [
            { t: "Lösning", av: ["losning", "mattad"] },
            { t: "Legering", av: "legering" } ] },
          { t: "Heterogena", las: "blandning", barn: [
            { t: "Suspension", av: "suspension" },
            { t: "Emulsion", av: "suspension" } ] } ] } ] }, },
    { id: "separation", namn: "Separera och analysera", farg: "green", bild: '<div class="art"><img src="kemi/blandningar-separation/bilder/kort-separation.svg?v=1" alt="" style="height:96px;width:auto"></div>',
      text: "Hur får man ut saltet ur saltvattnet igen?",
      trad: { t: "Separationsmetoder", av: "separera", barn: [
        { t: "Olika storlek", las: "filtrera", barn: [
          { t: "Sikta", av: "filtrera" },
          { t: "Filtrera", av: "filtrera" } ] },
        { t: "Olika densitet", las: "dekantera", barn: [
          { t: "Sedimentera", av: "dekantera" },
          { t: "Dekantera", av: "dekantera" },
          { t: "Centrifugera", av: "dekantera" } ] },
        { t: "Olika kokpunkt", las: "destillation", barn: [
          { t: "Indunstning", av: "destillation" },
          { t: "Destillation", av: "destillation" } ] },
        { t: "Olika magnetism", las: "separera", barn: [
          { t: "Magnet", las: "separera" } ] },
        { t: "Följer med vätskan olika långt", las: "kromatografi", barn: [
          { t: "Kromatografi", av: "kromatografi" } ] } ] }, }
  ],
  aktiviteter: []
});
