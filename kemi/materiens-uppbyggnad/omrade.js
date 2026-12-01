/* =====================================================================
   ARBETSOMRÅDE – Materiens uppbyggnad
   ---------------------------------------------------------------------
   Kapitel (i ordning). Texterna finns i texter/<id>.md och
   uppgifterna i uppgifter/<id>.js.
   ===================================================================== */
Portal.omrade({
  id: "materiens-uppbyggnad",
  namn: "Materiens uppbyggnad",
  text: "Atomer och grundämnen, kemiska bindningar och formler – och ämnens egenskaper.",
  bild: '<img src="kemi/materiens-uppbyggnad/bilder/kort.svg?v=1" alt="" style="width:120px;height:auto">',
  arskurs: [7, 8, 9],
  kapitel: [
    { id: "atomer", namn: "Atomer och grundämnen", farg: "green", bild: '<div class="art"><img src="kemi/materiens-uppbyggnad/bilder/kort-atomer.svg?v=1" alt="" style="height:96px;width:auto"></div>',
      text: "Vad är ett grundämne – och hur hänger atomer ihop till nya ämnen?" },
    { id: "bindningar", namn: "Kemiska bindningar", farg: "blue", bild: '<div class="art"><img src="kemi/materiens-uppbyggnad/bilder/kort-bindningar.svg?v=1" alt="" style="height:96px;width:auto"></div>', arskurs: [8, 9],
      text: "Varför sitter atomer ihop?" },
    { id: "formler", namn: "Formler och molekylers form", farg: "purple", bild: '<div class="art"><img src="kemi/materiens-uppbyggnad/bilder/kort-formler.svg?v=1" alt="" style="height:96px;width:auto"></div>', arskurs: [8, 9],
      text: "Vad betyder H₂O – och varför är vattenmolekylen böjd?" },
    { id: "egenskaper", namn: "Ämnens egenskaper", farg: "orange", bild: '<div class="art"><img src="kemi/materiens-uppbyggnad/bilder/kort-egenskaper.svg?v=1" alt="" style="height:96px;width:auto"></div>',
      text: "Hur känner man igen ett ämne – och när blir det ett nytt ämne?" }
  ],
  aktiviteter: []
});
