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
  bild: "[[amne-kemi]]",
  arskurs: [7, 8, 9],
  kapitel: [
    { id: "atomer", namn: "Atomer och grundämnen", farg: "green", bild: "[[kort-atom]]",
      text: "Vad är ett grundämne – och hur hänger atomer ihop till nya ämnen?" },
    { id: "bindningar", namn: "Kemiska bindningar", farg: "blue", arskurs: [8, 9],
      text: "Varför sitter atomer ihop?" },
    { id: "formler", namn: "Formler och molekylers form", farg: "purple", arskurs: [8, 9],
      text: "Vad betyder H₂O – och varför är vattenmolekylen böjd?" },
    { id: "egenskaper", namn: "Ämnens egenskaper", farg: "orange",
      text: "Hur känner man igen ett ämne – och när blir det ett nytt ämne?" }
  ],
  aktiviteter: []
});
