/* =====================================================================
   UPPGIFTER – Formler och molekylers form (åk 8–9)
   Avsnitt: formler, jonformler, form
   ===================================================================== */
Portal.uppgifter([

  /* ---------- Kemiska formler ---------- */

  { id: "fo-index-luck", kapitel: "formler", avsnitt: ["formler"], titel: "Räkna atomerna",
    typ: "lucktext", nivaer: [0, 1], punkter: ["index"],
    varianter: [
      { rubrik: "Hur många atomer av varje sort finns i en molekyl?",
        text: "CH₄: [1] kolatom och [4] väteatomer.\nNH₃: [1] kväveatom och [3] väteatomer." },
      { rubrik: "Hur många atomer av varje sort finns i en molekyl?",
        text: "C₂H₆ (etan): [2] kolatomer och [6] väteatomer.\nH₂SO₄ (svavelsyra): [2] väteatomer, [1] svavelatom och [4] syreatomer." }
    ] },

  { id: "fo-formel-dra", kapitel: "formler", avsnitt: ["formler"], titel: "Formel och namn",
    typ: "dra", nivaer: [0, 1], punkter: ["index"],
    varianter: [
      { rubrik: "Dra varje formel till rätt namn.",
        par: [["H₂O", "vatten"], ["CO₂", "koldioxid"], ["NH₃", "ammoniak"], ["CH₄", "metan"], ["O₂", "syrgas"]] }
    ] },

  { id: "fo-koeff-flerval", kapitel: "formler", avsnitt: ["formler"], titel: "Siffran framför",
    typ: "flerval", nivaer: [1, 2], punkter: ["koefficient", "index"],
    varianter: [
      { fraga: "Hur många väteatomer finns det i 3 H₂O?",
        alt: [ { t: "6", s: "ratt", f: "3 molekyler med 2 väteatomer i varje: 3 · 2 = 6." },
               { t: "5", s: "fel", f: "siffran framför multipliceras med indexet: 3 · 2 = 6." },
               { t: "2", s: "fel", f: "i en molekyl finns 2 väteatomer, men här är det 3 molekyler." } ] },
      { fraga: "Vad betyder 2 O₂?",
        alt: [ { t: "Två syrgasmolekyler, alltså 4 syreatomer", s: "ratt", f: "2 framför = två molekyler. Varje molekyl har 2 syreatomer." },
               { t: "En molekyl med 4 syreatomer", s: "fel", f: "siffran framför visar antalet molekyler. Det är två molekyler med 2 atomer var." },
               { t: "Två syreatomer", s: "fel", f: "det är två molekyler med 2 syreatomer var – 4 atomer." } ] }
    ] },

  { id: "fo-struktur-flerval", kapitel: "formler", avsnitt: ["formler"], titel: "Strukturformler",
    typ: "flerval", nivaer: [1, 2, 3], punkter: ["index"],
    varianter: [
      { bild: "![Strukturformler](bilder/strukturformler.svg)",
        fraga: "Varför har kolatomen i metan fyra streck i strukturformeln?",
        alt: [ { t: "Kol har 4 valenselektroner och bildar 4 bindningar", s: "ratt", f: "kol saknar 4 elektroner för ett fullt skal och delar därför 4 elektronpar." },
               { t: "Kol är en metall", s: "fel", f: "kol är en ickemetall. Det bildar 4 bindningar för att det har 4 valenselektroner." },
               { t: "Det sitter 4 kolatomer i molekylen", s: "fel", f: "det finns 1 kolatom. Strecken är bindningar till de fyra väteatomerna." } ] }
    ] },

  { id: "fo-koeff-forklara", kapitel: "formler", avsnitt: ["formler"], titel: "Förklara: 2 CO₂",
    typ: "forklara", nivaer: [2, 3], rullista: [2], punkter: ["koefficient", "index"],
    varianter: [
      { fraga: "Förklara vad 2 CO₂ betyder och hur många atomer det finns av varje sort.",
        begrepp: ["molekyl", "index", "koefficient"],
        modell: "Siffran 2 framför är en **koefficient** och betyder två **molekyler** koldioxid. Den lilla 2:an efter O är ett **index** och betyder att varje molekyl har 2 syreatomer. **Därför** finns det 2 kolatomer och 4 syreatomer." }
    ] },

  /* ---------- Formler för jonföreningar ---------- */

  { id: "fo-jonformel-flerval", kapitel: "formler", avsnitt: ["jonformler"], titel: "Skriv jonformeln",
    typ: "flerval", nivaer: [1, 2], punkter: ["jonformel"],
    varianter: [
      { bild: "![Jonformler](bilder/jonformler.svg)",
        fraga: "Kalcium bildar Ca²⁺ och klor bildar Cl⁻. Vilken formel har kalciumklorid?",
        alt: [ { t: "CaCl₂", s: "ratt", f: "två Cl⁻ behövs för att ta ut laddningen 2+." },
               { t: "CaCl", s: "fel", f: "ett Cl⁻ tar bara ut en av de två plusladdningarna." },
               { t: "Ca₂Cl", s: "fel", f: "två Ca²⁺ ger 4+ och ett Cl⁻ bara 1−. Laddningarna måste ta ut varandra." } ] },
      { fraga: "Kalium bildar K⁺ och syre bildar O²⁻. Vilken formel har kaliumoxid?",
        alt: [ { t: "K₂O", s: "ratt", f: "två K⁺ (+2) tar ut ett O²⁻ (−2)." },
               { t: "KO", s: "fel", f: "ett K⁺ tar bara ut hälften av syrets laddning." },
               { t: "KO₂", s: "fel", f: "två O²⁻ ger −4, men ett K⁺ bara +1." } ] },
      { fraga: "Magnesium bildar Mg²⁺ och syre bildar O²⁻. Vilken formel har magnesiumoxid?",
        alt: [ { t: "MgO", s: "ratt", f: "+2 och −2 tar ut varandra." },
               { t: "MgO₂", s: "fel", f: "två O²⁻ ger −4, men Mg²⁺ bara +2." },
               { t: "Mg₂O", s: "fel", f: "två Mg²⁺ ger +4, men O²⁻ bara −2." } ] }
    ] },

  { id: "fo-namn-dra", kapitel: "formler", avsnitt: ["jonformler"], titel: "Namnge jonföreningen",
    typ: "dra", nivaer: [0, 1], punkter: ["id", "jonformel"],
    varianter: [
      { rubrik: "Dra varje formel till rätt namn.",
        par: [["NaCl", "natriumklorid"], ["MgO", "magnesiumoxid"], ["CaCl₂", "kalciumklorid"], ["K₂O", "kaliumoxid"]] }
    ] },

  { id: "fo-jon-sf", kapitel: "formler", avsnitt: ["jonformler"], titel: "Jonföreningar – sant eller falskt",
    typ: "santfalskt", nivaer: [0, 1], punkter: ["jonformel", "id"],
    varianter: [
      { pst: [["I en jonförening tar de positiva och negativa laddningarna ut varandra.", true],
              ["Natriumklorid skrivs NaCl₂.", false],
              ["Ickemetallens namn får ändelsen -id, till exempel oxid och klorid.", true],
              ["MgCl₂ innehåller två magnesiumjoner.", false]] }
    ] },

  { id: "fo-mgcl2-forklara", kapitel: "formler", avsnitt: ["jonformler"], titel: "Förklara: MgCl₂",
    typ: "forklara", nivaer: [2, 3], rullista: [2], punkter: ["jonformel"],
    varianter: [
      { fraga: "Förklara varför magnesiumklorid skrivs MgCl₂ medan natriumklorid skrivs NaCl.",
        begrepp: ["laddning", "jon", "ta ut varandra"],
        modell: "Magnesium**jonen** har **laddningen** 2+ och kloridjonen 1−. Det behövs två kloridjoner för att laddningarna ska **ta ut varandra**. **Därför** står det Cl₂. Natriumjonen har bara 1+, så där räcker det med en kloridjon: NaCl." }
    ] },

  /* ---------- Molekylernas form ---------- */

  { id: "fo-form-dra", kapitel: "formler", avsnitt: ["form"], titel: "Molekylernas form",
    typ: "dra", nivaer: [1, 2], punkter: ["form"],
    varianter: [
      { rubrik: "Dra varje molekyl till rätt form.",
        par: [["CO₂", "rak"], ["H₂O", "böjd"], ["NH₃", "pyramid"], ["CH₄", "tetraeder"]] }
    ] },

  { id: "fo-form-flerval", kapitel: "formler", avsnitt: ["form"], titel: "Varför olika form?",
    typ: "flerval", nivaer: [1, 2], punkter: ["form"],
    varianter: [
      { bild: "![Molekylernas form](bilder/molekylformer.svg)",
        fraga: "Vad är det som bestämmer formen på en molekyl?",
        alt: [ { t: "Elektronparen runt mittatomen stöter bort varandra", s: "ratt", f: "elektronparen är negativa och hamnar så långt ifrån varandra som möjligt." },
               { t: "Hur tunga atomerna är", s: "fel", f: "formen beror på elektronparen, som stöter bort varandra." },
               { t: "Hur stor molekylen är", s: "fel", f: "formen beror på hur många elektronpar som finns runt mittatomen." } ] }
    ] },

  { id: "fo-vatten-forklara", kapitel: "formler", avsnitt: ["form"], titel: "Förklara: den böjda vattenmolekylen",
    typ: "forklara", nivaer: [2, 3], rullista: [2], punkter: ["form"],
    varianter: [
      { bild: "![Molekylernas form](bilder/molekylformer.svg)",
        fraga: "Förklara varför vattenmolekylen är böjd medan koldioxidmolekylen är rak.",
        begrepp: ["elektronpar", "stöter bort", "bindningar"],
        modell: "Runt kolet i CO₂ finns två **bindningar**. De **stöter bort** varandra och hamnar på var sin sida, så molekylen blir rak. Runt syret i H₂O finns två bindningar och två obundna **elektronpar**. Alla fyra stöter bort varandra. **Därför** trycks väteatomerna ihop och molekylen blir böjd." }
    ] }

]);
