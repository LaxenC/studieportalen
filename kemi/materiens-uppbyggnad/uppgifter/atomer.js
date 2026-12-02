/* =====================================================================
   UPPGIFTER – Atomer och grundämnen
   Avsnitt: atomen, grundamnen, periodiska, foreningar, skal
   ===================================================================== */
Portal.uppgifter([

  /* ---------- Atomen ---------- */

  { id: "at-delar-dra", kapitel: "atomer", avsnitt: ["atomen"], titel: "Atomens delar",
    typ: "dra", nivaer: [0, 1], punkter: ["atom-delar"],
    varianter: [
      { rubrik: "Dra varje del till rätt beskrivning.",
        par: [["Proton", "Positivt laddad partikel i kärnan"],
              ["Neutron", "Oladdad partikel i kärnan"],
              ["Elektron", "Negativt laddad partikel runt kärnan"],
              ["Atomkärna", "Mitten av atomen"]] }
    ] },

  { id: "at-atom-sf", kapitel: "atomer", avsnitt: ["atomen"], titel: "Atomen – sant eller falskt",
    typ: "santfalskt", nivaer: [0, 1], punkter: ["atom-delar", "protoner"],
    varianter: [
      { pst: [["Protoner och neutroner finns i atomkärnan.", true],
              ["Elektroner är positivt laddade.", false],
              ["En atom har lika många elektroner som protoner.", true],
              ["Antalet neutroner bestämmer vilket ämne det är.", false],
              ["En atom med 8 protoner är alltid syre.", true]] }
    ] },

  { id: "at-protoner-flerval", kapitel: "atomer", avsnitt: ["atomen"], titel: "Vilken atom?",
    typ: "flerval", nivaer: [1, 2], punkter: ["protoner"],
    varianter: [
      { bild: "[[atom p=6 n=6 e=6]]",
        fraga: "Vad är det som avgör att atomen på bilden är en kolatom?",
        alt: [ { t: "Att den har 6 protoner", s: "ratt", f: "antalet protoner bestämmer vilket ämne det är." },
               { t: "Att den har 6 neutroner", s: "fel", f: "antalet neutroner kan variera. Det är protonerna som avgör." },
               { t: "Att den har 6 elektroner", s: "fel", f: "en atom kan ta upp eller lämna ifrån sig elektroner. Det är protonerna som avgör." } ] },
      { fraga: "En atom har 8 protoner, 9 neutroner och 8 elektroner. Vilket grundämne är det?",
        alt: [ { t: "Syre", s: "ratt", f: "8 protoner betyder alltid syre." },
               { t: "Fluor", s: "fel", f: "fluor har 9 protoner. Här är det neutronerna som är 9." },
               { t: "Kol", s: "fel", f: "kol har 6 protoner." } ] }
    ] },

  /* ---------- Grundämnen ---------- */

  { id: "at-tecken-dra", kapitel: "atomer", avsnitt: ["grundamnen"], titel: "Kemisk beteckning",
    typ: "dra", nivaer: [0, 1], punkter: ["tecken"],
    varianter: [
      { rubrik: "Dra varje grundämne till rätt kemisk beteckning.",
        par: [["Väte", "H"], ["Helium", "He"], ["Kol", "C"], ["Syre", "O"], ["Silver", "Ag"], ["Guld", "Au"]] }
    ] },

  { id: "at-grundamne-flerval", kapitel: "atomer", avsnitt: ["grundamnen"], titel: "Vad är ett grundämne?",
    typ: "flerval", nivaer: [0, 1], punkter: ["grundamne"],
    varianter: [
      { fraga: "Vad är ett grundämne?",
        alt: [ { t: "Ett ämne som bara består av en sorts atomer", s: "ratt", f: "till exempel guld, som bara består av guldatomer." },
               { t: "Ett ämne som finns i marken", s: "fel", f: "ett grundämne består bara av en sorts atomer, var det än finns." },
               { t: "Ett ämne som består av molekyler", s: "fel", f: "många ämnen består av molekyler. Ett grundämne består bara av en sorts atomer." } ] },
      { fraga: "Hur många grundämnen känner vi till i dag?",
        alt: [ { t: "118", s: "ratt", f: "ungefär 90 finns naturligt på jorden, resten har tillverkats." },
               { t: "Ungefär 10", s: "fel", f: "det finns många fler – 118 stycken." },
               { t: "Flera miljoner", s: "fel", f: "det finns miljontals ämnen, men bara 118 grundämnen." } ] }
    ] },

  { id: "at-amnen-sortera", kapitel: "atomer", avsnitt: ["grundamnen", "foreningar"], titel: "Grundämne eller kemisk förening?",
    typ: "sortera", nivaer: [1, 2], punkter: ["grundamne", "forening"],
    varianter: [
      { grupper: ["Grundämne", "Kemisk förening"],
        saker: [["Guld (Au)", 0], ["Syrgas (O₂)", 0], ["Järn (Fe)", 0], ["Kol (C)", 0],
                ["Vatten (H₂O)", 1], ["Koldioxid (CO₂)", 1], ["Koksalt (NaCl)", 1], ["Socker", 1]] }
    ] },

  { id: "at-alkemi-forklara", kapitel: "atomer", avsnitt: ["grundamnen"], titel: "Förklara: guld av bly",
    typ: "forklara", nivaer: [2, 3], rullista: [2], punkter: ["protoner", "grundamne"],
    varianter: [
      { fraga: "Förr försökte alkemister göra guld av bly. Förklara varför det är omöjligt med kemi.",
        begrepp: ["proton", "grundämne", "atomkärna"],
        modell: "Det är antalet **protoner** som bestämmer vilket **grundämne** en atom är. Bly har 82 protoner och guld 79. Vid kemiska reaktioner ändras aldrig antalet protoner i **atomkärnan**. **Därför** kan man inte göra guld av bly med kemi." }
    ] },

  /* ---------- Periodiska systemet ---------- */

  { id: "at-periodiska-dra", kapitel: "atomer", avsnitt: ["periodiska"], titel: "Periodiska systemet – begrepp",
    typ: "dra", nivaer: [0, 1], punkter: ["periodiska", "grupper"],
    varianter: [
      { rubrik: "Dra varje begrepp till rätt beskrivning.",
        par: [["Atomnummer", "Antalet protoner i atomen"],
              ["Grupp", "En kolumn i periodiska systemet"],
              ["Period", "En rad i periodiska systemet"],
              ["Ädelgaser", "Grupp 18 – reagerar nästan aldrig"]] }
    ] },

  { id: "at-masstal-flerval", kapitel: "atomer", avsnitt: ["periodiska"], titel: "Atomnummer och masstal",
    typ: "flerval", nivaer: [1, 2], punkter: ["masstal", "periodiska"],
    varianter: [
      { fraga: "Vad är masstalet?",
        alt: [ { t: "Antalet protoner + neutroner", s: "ratt", f: "protonerna och neutronerna i kärnan." },
               { t: "Antalet protoner", s: "fel", f: "det är atomnumret. Masstalet är protoner + neutroner." },
               { t: "Antalet elektroner", s: "fel", f: "elektronerna väger nästan ingenting. Masstalet är protoner + neutroner." } ] },
      { fraga: "Natrium har atomnummer 11 och masstal 23. Hur många neutroner har atomen?",
        alt: [ { t: "12", s: "ratt", f: "23 − 11 = 12 neutroner." },
               { t: "11", s: "fel", f: "11 är antalet protoner. Neutroner = masstal − atomnummer = 23 − 11." },
               { t: "34", s: "fel", f: "man ska ta masstalet minus atomnumret: 23 − 11 = 12." } ] },
      { fraga: "Syre har atomnummer 8 och masstal 16. Hur många protoner, neutroner och elektroner har atomen?",
        alt: [ { t: "8 protoner, 8 neutroner, 8 elektroner", s: "ratt", f: "neutroner: 16 − 8 = 8. Elektronerna är lika många som protonerna." },
               { t: "8 protoner, 16 neutroner, 8 elektroner", s: "fel", f: "16 är protoner + neutroner tillsammans. Neutroner = 16 − 8 = 8." },
               { t: "16 protoner, 8 neutroner, 16 elektroner", s: "fel", f: "atomnumret, 8, är antalet protoner." } ] }
    ] },

  { id: "at-masstal-sf", kapitel: "atomer", avsnitt: ["periodiska"], titel: "Masstal – sant eller falskt",
    typ: "santfalskt", nivaer: [0, 1], punkter: ["masstal"],
    varianter: [
      { pst: [["Masstalet är antalet protoner + neutroner.", true],
              ["Antal neutroner = masstal − atomnummer.", true],
              ["Elektronerna står för det mesta av atomens massa.", false],
              ["Kol med masstal 12 har 6 neutroner.", true]] }
    ] },

  { id: "at-periodiska-flerval", kapitel: "atomer", avsnitt: ["periodiska"], titel: "Läs i periodiska systemet",
    typ: "flerval", nivaer: [1, 2], punkter: ["periodiska", "metall", "grupper"],
    varianter: [
      { bild: "![Periodiska systemet](bilder/periodiska-systemet.svg)",
        fraga: "Vilket grundämne liknar natrium (Na) mest?",
        alt: [ { t: "Kalium (K)", s: "ratt", f: "kalium står i samma grupp som natrium, grupp 1. Grundämnen i samma grupp liknar varandra." },
               { t: "Magnesium (Mg)", s: "fel", f: "magnesium står bredvid natrium, men i en annan grupp. Det är grupperna som liknar varandra." },
               { t: "Neon (Ne)", s: "fel", f: "neon är en ädelgas i grupp 18. Natrium står i grupp 1." } ] },
      { bild: "![Periodiska systemet](bilder/periodiska-systemet.svg)",
        fraga: "Vilket grundämne är en ickemetall?",
        alt: [ { t: "Svavel (S)", s: "ratt", f: "svavel står uppe till höger, bland ickemetallerna." },
               { t: "Järn (Fe)", s: "fel", f: "järn står i mitten av tabellen och är en metall." },
               { t: "Kalcium (Ca)", s: "fel", f: "kalcium står till vänster och är en metall." } ] },
      { fraga: "Vilket atomnummer har syre, som har 8 protoner?",
        alt: [ { t: "8", s: "ratt", f: "atomnumret är samma som antalet protoner." },
               { t: "16", s: "fel", f: "16 är masstalet för den vanligaste syreatomen. Atomnumret är antalet protoner." },
               { t: "2", s: "fel", f: "atomnumret är antalet protoner, alltså 8." } ] }
    ] },

  { id: "at-grupper-dra", kapitel: "atomer", avsnitt: ["periodiska"], titel: "Grupper i periodiska systemet",
    typ: "dra", nivaer: [1, 2], punkter: ["grupper"],
    varianter: [
      { rubrik: "Dra varje grupp till rätt beskrivning.",
        par: [["Grupp 1 – alkalimetaller", "Mjuka metaller som reagerar häftigt med vatten"],
              ["Grupp 17 – halogener", "Reagerar lätt med andra ämnen"],
              ["Grupp 18 – ädelgaser", "Reagerar nästan aldrig"]] }
    ] },

  { id: "at-helium-forklara", kapitel: "atomer", avsnitt: ["periodiska"], titel: "Förklara: heliumballongen",
    typ: "forklara", nivaer: [2, 3], rullista: [2], punkter: ["grupper"],
    varianter: [
      { fraga: "Förr fylldes luftskepp med väte. I dag använder man helium. Förklara varför helium är säkrare. Använd periodiska systemet.",
        begrepp: ["ädelgas", "grupp", "reagerar"],
        modell: "Helium är en **ädelgas** och står i **grupp** 18. Ädelgaserna **reagerar** nästan aldrig med andra ämnen. Väte kan brinna och explodera. **Därför** är helium säkrare." }
    ] },

  /* ---------- Kemiska föreningar och molekyler ---------- */

  { id: "at-formel-luck", kapitel: "atomer", avsnitt: ["foreningar"], titel: "Läs en kemisk formel",
    typ: "lucktext", nivaer: [1, 2], punkter: ["formel"],
    varianter: [
      { bild: "![Molekyler](bilder/molekyler.svg)",
        rubrik: "Hur många atomer av varje sort finns i molekylen?",
        text: "H₂O: [2] väteatomer och [1] syreatom.\nCO₂: [1] kolatom och [2] syreatomer." },
      { rubrik: "Hur många atomer av varje sort finns i molekylen?",
        text: "NH₃ (ammoniak): [1] kväveatom och [3] väteatomer.\nCH₄ (metan): [1] kolatom och [4] väteatomer." }
    ] },

  { id: "at-forening-sf", kapitel: "atomer", avsnitt: ["foreningar"], titel: "Föreningar och molekyler – sant eller falskt",
    typ: "santfalskt", nivaer: [0, 1], punkter: ["forening", "molekyl", "formel"],
    varianter: [
      { pst: [["En molekyl består av två eller fler atomer som sitter ihop.", true],
              ["En kemisk förening har samma egenskaper som grundämnena den är gjord av.", false],
              ["Syrgas (O₂) är en molekyl.", true],
              ["Vatten är ett grundämne.", false],
              ["Koksalt är en kemisk förening av natrium och klor.", true],
              ["I formeln CO₂ visar 2:an att det finns två syreatomer.", true]] }
    ] },

  { id: "at-molekyl-flerval", kapitel: "atomer", avsnitt: ["foreningar"], titel: "Molekyler och formler",
    typ: "flerval", nivaer: [0, 1, 2], punkter: ["molekyl", "formel"],
    varianter: [
      { fraga: "Vilket av dessa är en molekyl?",
        alt: [{ t: "O₂", s: "ratt", f: "två syreatomer sitter ihop." },
              { t: "O", s: "fel", f: "O är bara en syreatom. En molekyl har minst två atomer som sitter ihop." },
              { t: "Na⁺", s: "fel", f: "Na⁺ är en jon, alltså en enda laddad atom." }] },
      { fraga: "Hur många atomer finns det totalt i en molekyl CH₄?",
        alt: [{ t: "5", s: "ratt", f: "1 kolatom och 4 väteatomer." },
              { t: "4", s: "fel", f: "glöm inte kolatomen. Står det ingen siffra efter C finns det en." },
              { t: "2", s: "fel", f: "den lilla siffran 4 visar att det finns fyra väteatomer." }] },
      { fraga: "Vad visar den lilla siffran i H₂O?",
        alt: [{ t: "Att det finns två väteatomer", s: "ratt", f: "siffran gäller atomen som står precis före." },
              { t: "Att det finns två vattenmolekyler", s: "fel", f: "antalet molekyler skrivs med en stor siffra framför, till exempel 2 H₂O." },
              { t: "Att det finns två syreatomer", s: "fel", f: "siffran står efter H, så den gäller väte." }] }
    ] },

  { id: "at-vatten-forklara", kapitel: "atomer", avsnitt: ["foreningar"], titel: "Förklara: vatten av två gaser",
    typ: "forklara", nivaer: [2, 3], rullista: [2], punkter: ["forening"],
    varianter: [
      { fraga: "Vatten består av väte och syre, som båda är gaser. Förklara hur vatten kan vara flytande.",
        begrepp: ["kemisk förening", "molekyl", "egenskaper"],
        modell: "Vatten är en **kemisk förening**. Väte och syre sitter ihop i vatten**molekyler**. En kemisk förening har nya **egenskaper** som skiljer sig från grundämnenas. **Därför** kan vatten vara flytande fast det är gjort av två gaser." },
      { fraga: "Natrium är en metall som reagerar häftigt med vatten, och klor är en giftig gas. Förklara varför koksalt, som består av natrium och klor, går att äta.",
        begrepp: ["kemisk förening", "egenskaper", "grundämne"],
        modell: "Koksalt är en **kemisk förening** av **grundämnena** natrium och klor. När de sitter ihop får ämnet helt nya **egenskaper**. **Därför** är koksalt ofarligt fast natrium och klor var för sig är farliga." }
    ] },

  /* ---------- Elektronskal (åk 8–9) ---------- */

  { id: "at-skal-luck", kapitel: "atomer", avsnitt: ["skal"], titel: "Fyll elektronskalen",
    typ: "lucktext", nivaer: [1, 2], punkter: ["skal"],
    varianter: [
      { rubrik: "Hur fördelas elektronerna i skalen?",
        text: "Kväve har 7 elektroner: [2] i K-skalet och [5] i L-skalet.\nNeon har 10 elektroner: [2] i K-skalet och [8] i L-skalet." },
      { rubrik: "Hur fördelas elektronerna i skalen?",
        text: "Kol har 6 elektroner: [2] i K-skalet och [4] i L-skalet.\nFluor har 9 elektroner: [2] i K-skalet och [7] i L-skalet." }
    ] },

  { id: "at-valens-flerval", kapitel: "atomer", avsnitt: ["skal"], titel: "Valenselektroner",
    typ: "flerval", nivaer: [1, 2, 3], punkter: ["valens"],
    varianter: [
      { bild: "[[atom p=8 n=8 e=8 skalnamn]]",
        fraga: "Hur många valenselektroner har syreatomen?",
        alt: [ { t: "6", s: "ratt", f: "valenselektronerna är de i det yttersta skalet, L-skalet. Där finns 6." },
               { t: "8", s: "fel", f: "syre har 8 elektroner totalt, men bara de i det yttersta skalet är valenselektroner." },
               { t: "2", s: "fel", f: "de 2 i K-skalet är inte i det yttersta skalet." } ] },
      { fraga: "Litium och natrium står i grupp 1. Varför reagerar de på liknande sätt?",
        alt: [ { t: "De har lika många valenselektroner", s: "ratt", f: "båda har 1 valenselektron, och det är valenselektronerna som bestämmer hur atomen reagerar." },
               { t: "De har lika många protoner", s: "fel", f: "litium har 3 protoner och natrium 11. Det som är lika är antalet valenselektroner." },
               { t: "De har lika många elektronskal", s: "fel", f: "litium har 2 skal och natrium 3. Det som är lika är antalet valenselektroner." } ] }
    ] },

  { id: "at-adelgas-forklara", kapitel: "atomer", avsnitt: ["skal"], titel: "Förklara: ädelgaserna",
    typ: "forklara", nivaer: [2, 3], rullista: [2], punkter: ["valens", "skal"],
    varianter: [
      { fraga: "Förklara varför ädelgaserna nästan aldrig reagerar med andra ämnen. Använd begreppen elektronskal och valenselektroner.",
        begrepp: ["elektronskal", "valenselektroner", "fullt"],
        modell: "Ädelgaserna har ett **fullt** yttersta **elektronskal**. Det är **valenselektronerna** som bestämmer hur en atom reagerar. **Eftersom** skalet redan är fullt reagerar ädelgaserna nästan aldrig." }
    ] }

]);
