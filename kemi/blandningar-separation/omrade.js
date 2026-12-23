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
      text: "Var tar sockret vägen när det löser sig i teet?" },
    { id: "separation", namn: "Separera och analysera", farg: "green", bild: '<div class="art"><img src="kemi/blandningar-separation/bilder/kort-separation.svg?v=1" alt="" style="height:96px;width:auto"></div>',
      text: "Hur får man ut saltet ur saltvattnet igen?" }
  ],
  trad: { t: "Ämnen", barn: [
    { t: "Rena ämnen", av: "blandningar/blandning", barn: [
      { t: "Grundämnen", lank: "#/kemi/materiens-uppbyggnad/las/atomer/grundamnen" },
      { t: "Kemiska föreningar", lank: "#/kemi/materiens-uppbyggnad/las/atomer/foreningar" } ] },
    { t: "Blandningar", av: "blandningar/blandning", barn: [
      { t: "Homogena", las: "blandningar/blandning", barn: [
        { t: "Lösning", av: ["blandningar/losning", "blandningar/mattad"] },
        { t: "Legering", av: "blandningar/legering" } ] },
      { t: "Heterogena", las: "blandningar/blandning", barn: [
        { t: "Suspension", av: "blandningar/suspension" },
        { t: "Emulsion", av: "blandningar/suspension" } ] } ] },
      { t: "Separation", av: "separation/separera", barn: [
      { t: "Olika storlek", las: "separation/filtrera", barn: [
        { t: "Sikta", av: "separation/filtrera" },
        { t: "Filtrera", av: "separation/filtrera" } ] },
      { t: "Olika densitet", las: "separation/dekantera", barn: [
        { t: "Sedimentera", av: "separation/dekantera" },
        { t: "Dekantera", av: "separation/dekantera" },
        { t: "Centrifugera", av: "separation/dekantera" } ] },
      { t: "Olika kokpunkt", las: "separation/destillation", barn: [
        { t: "Indunstning", av: "separation/destillation" },
        { t: "Destillation", av: "separation/destillation" } ] },
      { t: "Olika magnetism", las: "separation/separera", barn: [
        { t: "Magnet", las: "separation/separera" } ] },
      { t: "Olika löslighet", las: "separation/kromatografi", barn: [
        { t: "Kromatografi", av: "separation/kromatografi" } ] } ] } ] },
  aktiviteter: []
});
