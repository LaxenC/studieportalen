/* =====================================================================
   UPPGIFTER – Blandningar och lösningar (åk 7)
   Avsnitt: blandning, losning, mattad, suspension, legering
   ===================================================================== */
Portal.uppgifter([

  /* ---------- Rena ämnen och blandningar ---------- */

  { id: "bl-rent-sortera", kapitel: "blandningar", avsnitt: ["blandning"], titel: "Rent ämne eller blandning?",
    typ: "sortera", nivaer: [0, 1, 2], punkter: ["rent-amne", "blandning"],
    varianter: [
      { grupper: ["Rent ämne", "Blandning"],
        saker: [["Guld", 0], ["Rent vatten", 0], ["Socker", 0], ["Syrgas", 0],
                ["Luft", 1], ["Saltvatten", 1], ["Müsli", 1], ["Saft", 1]] },
      { grupper: ["Rent ämne", "Blandning"],
        saker: [["Silver", 0], ["Koldioxid", 0], ["Koppar", 0],
                ["Havsvatten", 1], ["Te", 1], ["Sand och vatten", 1]] }
    ] },

  { id: "bl-blandning-flerval", kapitel: "blandningar", avsnitt: ["blandning"], titel: "Rena ämnen och blandningar",
    typ: "flerval", nivaer: [0, 1, 2], punkter: ["rent-amne", "blandning"],
    varianter: [
      { bild: "![Grundämne, förening och blandning](bilder/rent-blandning.svg?v=2)",
        fraga: "Vad är det som visar att lådan till höger är en blandning?",
        alt: [ { t: "Det finns två sorters partiklar i den", s: "ratt", f: "i ett rent ämne är alla partiklar likadana." },
               { t: "Partiklarna ligger långt ifrån varandra", s: "fel", f: "det gör de i vattnet också, och det är ett rent ämne. Titta på vilka sorters partiklar som finns." },
               { t: "Partiklarna är olika stora", s: "fel", f: "det viktiga är att det finns två olika sorters partiklar, alltså två ämnen." } ] },
      { fraga: "Varför smakar saltvatten salt?",
        alt: [ { t: "Saltet finns kvar och behåller sina egenskaper", s: "ratt", f: "i en blandning behåller varje ämne sina egenskaper." },
               { t: "Vattnet har blivit ett nytt ämne", s: "fel", f: "inget nytt ämne bildas. Saltet och vattnet ligger bara bland varandra." },
               { t: "Saltet och vattnet sitter ihop", s: "fel", f: "i en blandning sitter ämnena inte ihop. Saltet finns kvar som salt." } ] },
      { fraga: "Rent vatten består av väte och syre. Varför är det ändå ett rent ämne?",
        alt: [ { t: "Alla molekyler är likadana, H₂O", s: "ratt", f: "ett rent ämne kan vara en kemisk förening så länge alla partiklar är likadana." },
               { t: "Det är klart och genomskinligt", s: "fel", f: "saltvatten är också klart men är en blandning. Det viktiga är att alla partiklar är likadana." },
               { t: "Det går att dricka", s: "fel", f: "det säger inget om ämnet. Det viktiga är att alla molekyler är likadana." } ] }
    ] },

  { id: "bl-homogen-sortera", kapitel: "blandningar", avsnitt: ["blandning"], titel: "Homogen eller heterogen?",
    typ: "sortera", nivaer: [0, 1, 2], punkter: ["homogen", "heterogen"],
    varianter: [
      { grupper: ["Homogen", "Heterogen"],
        saker: [["Saltvatten", 0], ["Saft", 0], ["Luft", 0], ["Te", 0],
                ["Müsli", 1], ["Sand och vatten", 1], ["Sallad", 1]] }
    ] },

  { id: "bl-homogen-flerval", kapitel: "blandningar", avsnitt: ["blandning"], titel: "Homogena och heterogena blandningar",
    typ: "flerval", nivaer: [0, 1, 2], punkter: ["homogen", "heterogen"],
    varianter: [
      { fraga: "Vad är en heterogen blandning?",
        alt: [ { t: "En blandning där man kan se de olika delarna", s: "ratt", f: "till exempel müsli eller sand i vatten." },
               { t: "En blandning som ser likadan ut överallt", s: "fel", f: "det är en homogen blandning, till exempel saltvatten." },
               { t: "Ett rent ämne", s: "fel", f: "ett rent ämne är ingen blandning. I en heterogen blandning ser man delarna." } ] },
      { fraga: "Varför är saltvatten en homogen blandning?",
        alt: [ { t: "Det ser likadant ut överallt", s: "ratt", f: "saltet har löst sig och syns inte – blandningen är likadan i alla delar." },
               { t: "Man kan se saltkornen", s: "fel", f: "saltet har löst sig och syns inte. Det är därför den är homogen." },
               { t: "Det är ett grundämne", s: "fel", f: "saltvatten är en blandning av salt och vatten. Den är homogen för att den ser likadan ut överallt." } ] }
    ] },

  { id: "bl-luft-forklara", kapitel: "blandningar", avsnitt: ["blandning"], titel: "Förklara: müsli",
    typ: "forklara", nivaer: [2, 3], rullista: [2], punkter: ["blandning"],
    varianter: [
      { fraga: "Müsli är en blandning. Förklara vad det betyder och hur man kan se det.",
        begrepp: ["blandning", "ämnen", "egenskaper", "separera"],
        modell: "Müsli är en **blandning** av flera **ämnen**, till exempel havregryn, russin och nötter. De sitter inte ihop, så varje del behåller sina **egenskaper** – russinen är söta och nötterna är hårda. Man kan se de olika delarna, och man kan **separera** dem genom att plocka isär dem." }
    ] },

  /* ---------- Lösningar ---------- */

  { id: "bl-losning-luck", kapitel: "blandningar", avsnitt: ["losning"], titel: "Löst ämne och lösningsmedel",
    typ: "lucktext", nivaer: [0, 1], rullista: [0, 1], punkter: ["losning", "lost-amne", "losningsmedel"],
    ordlista: ["löst ämne", "lösningsmedel", "lösning"],
    engelska: { "löst ämne": "solute", "lösningsmedel": "solvent", "lösning": "solution" },
    varianter: [
      { rubrik: "Fyll i rätt ord.",
        text: "Lisa rör ner socker i vatten. Sockret är [löst ämne] och vattnet är [lösningsmedel].\nSockervattnet är en [lösning]." },
      { rubrik: "Fyll i rätt ord.",
        text: "I saltvatten är salt [löst ämne] och vatten [lösningsmedel].\nSaltvatten är en [lösning]." }
    ] },

  { id: "bl-losning-sf", kapitel: "blandningar", avsnitt: ["losning"], titel: "Lösningar – sant eller falskt",
    typ: "santfalskt", nivaer: [0, 1], punkter: ["losning", "lost-amne", "losningsmedel"],
    varianter: [
      { pst: [["En lösning är klar – den är aldrig grumlig.", true],
              ["När socker löser sig i vatten försvinner sockret helt.", false],
              ["Vatten är det vanligaste lösningsmedlet.", true],
              ["Olja löser sig bra i vatten.", false],
              ["En lösning kan ha färg, till exempel saft.", true]] },
      { pst: [["En gas kan lösa sig i en vätska, till exempel kolsyra i läsk.", true],
              ["En lösning är alltid färglös.", false],
              ["Saft är en lösning fast den har färg.", true],
              ["Fett kan lösa sig i T-röd.", true],
              ["I sockervatten är vattnet det lösta ämnet.", false]] }
    ] },

  { id: "bl-losning-flerval", kapitel: "blandningar", avsnitt: ["losning"], titel: "Vad händer när något löser sig?",
    typ: "flerval", nivaer: [1, 2], punkter: ["losning", "losningsmedel"],
    varianter: [
      { bild: "![Socker löser sig i vatten](bilder/losning.svg)",
        fraga: "Vad händer med sockret när det löser sig i vatten?",
        alt: [ { t: "Sockermolekylerna sprids ut mellan vattenmolekylerna", s: "ratt", f: "sockret finns kvar, men i så små delar att man inte kan se dem." },
               { t: "Sockret blir till vatten", s: "fel", f: "sockret finns kvar – vattnet smakar sött. Molekylerna har bara spridits ut." },
               { t: "Sockret försvinner helt", s: "fel", f: "sockret finns kvar – du känner att vattnet är sött." } ] },
      { fraga: "Elsa har spillt matolja på tröjan och sköljer med vatten. Oljan sitter kvar. Varför?",
        alt: [ { t: "Olja löser sig inte i vatten", s: "ratt", f: "då behövs ett annat lösningsmedel, eller tvål som gör att oljan kan blandas med vattnet." },
               { t: "Vattnet är för kallt", s: "fel", f: "olja löser sig inte i vatten, oavsett temperatur. Det behövs tvål eller ett annat lösningsmedel." },
               { t: "Olja är ett grundämne", s: "fel", f: "olja är en blandning av ämnen. Problemet är att olja inte löser sig i vatten." } ] }
    ] },

  { id: "bl-socker-forklara", kapitel: "blandningar", avsnitt: ["losning"], titel: "Förklara: var tar sockret vägen?",
    typ: "forklara", nivaer: [2, 3], rullista: [2], punkter: ["losning"],
    varianter: [
      { fraga: "Ahmed säger: \"Sockret i teet försvann.\" Förklara vad som egentligen har hänt med sockret.",
        begrepp: ["löst sig", "lösning", "molekyler", "lösningsmedel"],
        modell: "Sockret har **löst sig** i teet. Sockrets **molekyler** har spridits ut mellan vattenmolekylerna, och de är så små att man inte ser dem. Sockret finns kvar – teet smakar sött. Teet är en **lösning** där socker är löst ämne och vatten är **lösningsmedel**." }
    ] },

  /* ---------- Löslighet och mättad lösning ---------- */

  { id: "bl-mattad-flerval", kapitel: "blandningar", avsnitt: ["mattad"], titel: "Mättad lösning",
    typ: "flerval", nivaer: [1, 2], punkter: ["mattad", "loslighet", "temperatur", "kristallisering"],
    varianter: [
      { fraga: "Elsa löser mycket socker i varmt vatten och låter det svalna. Efter några dagar har det bildats kristaller. Varför?",
        alt: [ { t: "När vattnet svalnar kan mindre socker vara löst, så sockret kommer ut som kristaller", s: "ratt", f: "det kallas kristallisering." },
               { t: "Vattnet har blivit till socker", s: "fel", f: "vattnet ändras inte. Sockret som var löst kommer ut ur lösningen när den svalnar." },
               { t: "Det har bildats ett nytt ämne", s: "fel", f: "kristallerna är samma socker som förut. Det kallas kristallisering." } ] },
      { bild: "![Tre glas med socker](bilder/mattad.svg)",
        fraga: "Hur vet man att lösningen i det högra glaset är mättad?",
        alt: [ { t: "Det ligger socker på botten som inte löser sig", s: "ratt", f: "när inget mer kan lösa sig lägger sig resten på botten." },
               { t: "Det finns mycket socker i vattnet", s: "fel", f: "det är inte mängden som visar det. Det är att sockret slutar lösa sig och lägger sig på botten." },
               { t: "Vattnet har blivit rosa", s: "fel", f: "färgen säger inget. Det som visar att lösningen är mättad är sockret på botten." } ] },
      { fraga: "Socker har högre löslighet än salt. Vad betyder det?",
        alt: [ { t: "Det går att lösa mer socker än salt i samma mängd vatten", s: "ratt", f: "löslighet är hur mycket av ett ämne som kan lösa sig." },
               { t: "Socker löser sig snabbare än salt", s: "fel", f: "löslighet handlar om hur mycket som kan lösa sig, inte hur snabbt." },
               { t: "Socker smälter lättare än salt", s: "fel", f: "att lösa sig är inte samma sak som att smälta. Löslighet är hur mycket som kan lösa sig." } ] },
      { fraga: "Du har ett glas mättad sockerlösning. Hur kan du få mer socker att lösa sig?",
        alt: [ { t: "Värma lösningen", s: "ratt", f: "de flesta fasta ämnen löser sig bättre i varmt vatten." },
               { t: "Ställa den i kylen", s: "fel", f: "socker löser sig sämre i kallt vatten. Då blir det ännu mer på botten." },
               { t: "Det går inte på något sätt", s: "fel", f: "om du värmer lösningen eller häller i mer vatten kan mer socker lösa sig." } ] }
    ] },

  { id: "bl-mattad-sf", kapitel: "blandningar", avsnitt: ["mattad"], titel: "Löslighet – sant eller falskt",
    typ: "santfalskt", nivaer: [0, 1], punkter: ["mattad", "loslighet", "temperatur", "kristallisering"],
    varianter: [
      { pst: [["I en mättad lösning kan inget mer av ämnet lösa sig.", true],
              ["Alla ämnen har samma löslighet.", false],
              ["Socker löser sig bättre i varmt te än i kallt.", true],
              ["Det går att lösa mer socker än salt i ett glas vatten.", true],
              ["När en varm sockerlösning svalnar kan det bildas sockerkristaller.", true]] }
    ] },

  { id: "bl-iste-forklara", kapitel: "blandningar", avsnitt: ["mattad"], titel: "Förklara: sockret i isteet",
    typ: "forklara", nivaer: [2, 3], rullista: [2], punkter: ["mattad", "temperatur"],
    varianter: [
      { fraga: "Omar gör iste. Han rör ner mycket socker i kallt te, men en del socker ligger kvar på botten. Förklara varför, och vad han kunde ha gjort i stället.",
        begrepp: ["mättad", "löslighet", "temperatur"],
        modell: "Lösningen är **mättad** – inget mer socker kan lösa sig, så resten lägger sig på botten. Socker löser sig sämre i kallt vatten, så **temperaturen** påverkar hur mycket som kan lösa sig. Omar kunde ha löst sockret i varmt te först och sedan kylt det." }
    ] },

  /* ---------- Suspension och emulsion ---------- */

  { id: "bl-typ-sortera", kapitel: "blandningar", avsnitt: ["suspension"], titel: "Lösning, suspension eller emulsion?",
    typ: "sortera", nivaer: [1, 2], punkter: ["suspension", "emulsion", "losning"],
    varianter: [
      { grupper: ["Lösning (solution)", "Suspension (suspension)", "Emulsion (emulsion)"],
        saker: [["Saltvatten", 0], ["Saft", 0],
                ["Lerigt vatten", 1], ["Apelsinjuice med fruktkött", 1], ["Vattenfärg", 1],
                ["Mjölk", 2], ["Majonnäs", 2], ["Vinägrett", 2]] },
      { grupper: ["Lösning (solution)", "Suspension (suspension)", "Emulsion (emulsion)"],
        saker: [["Klar, men kan ha färg", 0],
                ["Fasta korn som sjunker till botten", 1],
                ["Små droppar av en vätska som inte löser sig i den andra vätskan", 2],
                ["Sockervatten", 0], ["Sand som rörs runt i vatten", 1], ["Olja som skakas med vatten", 2]] }
    ] },

  { id: "bl-suspension-flerval", kapitel: "blandningar", avsnitt: ["suspension"], titel: "Grumliga blandningar",
    typ: "flerval", nivaer: [1, 2], punkter: ["suspension", "emulsion"],
    varianter: [
      { bild: "![Lösning, suspension och emulsion](bilder/suspension-emulsion.svg)",
        fraga: "Hur kan man se skillnad på en lösning och en suspension?",
        alt: [ { t: "En lösning är klar, en suspension är grumlig", s: "ratt", f: "i en suspension finns fasta korn som inte har löst sig." },
               { t: "En lösning har färg, en suspension har ingen färg", s: "fel", f: "båda kan ha färg. Skillnaden är att en suspension är grumlig." },
               { t: "Det går inte att se någon skillnad", s: "fel", f: "en suspension är grumlig, och kornen sjunker om den får stå." } ] },
      { fraga: "Varför är mjölk en emulsion?",
        alt: [ { t: "Den innehåller små droppar fett i vatten", s: "ratt", f: "en emulsion är en vätska med droppar av en annan vätska." },
               { t: "Den innehåller fasta korn som sjunker", s: "fel", f: "det är en suspension. Mjölk har små droppar fett, alltså en vätska i en vätska." },
               { t: "Den är klar", s: "fel", f: "mjölk är vit och grumlig. Den innehåller små droppar fett." } ] },
      { fraga: "Varför innehåller majonnäs äggula?",
        alt: [ { t: "Äggulan gör att oljedropparna inte flyter ihop", s: "ratt", f: "äggula är ett emulgeringsmedel." },
               { t: "Äggulan löser upp oljan", s: "fel", f: "oljan löser sig inte. Äggulan gör att dropparna håller sig åtskilda." },
               { t: "Äggulan gör majonnäsen klar", s: "fel", f: "majonnäs är grumlig. Äggulan gör att oljedropparna inte flyter ihop." } ] }
    ] },

  { id: "bl-juice-forklara", kapitel: "blandningar", avsnitt: ["suspension"], titel: "Förklara: skakas före användning",
    typ: "forklara", nivaer: [2, 3], rullista: [2], punkter: ["suspension", "emulsion"],
    varianter: [
      { fraga: "På en flaska vinägrett står det \"skakas före användning\". Förklara varför.",
        begrepp: ["emulsion", "droppar", "löser sig inte"],
        modell: "Vinägrett är olja och vinäger. Oljan **löser sig inte** i vinägern. När man skakar bildas små **droppar** av olja i vinägern – en **emulsion**. Om flaskan står stilla flyter oljedropparna ihop och lägger sig överst. **Därför** måste man skaka innan man häller." }
    ] },

  { id: "bl-alla-typer-sortera", kapitel: "blandningar", avsnitt: ["losning", "suspension", "legering"], titel: "Vilken sorts blandning?",
    typ: "sortera", nivaer: [1, 2], punkter: ["losning", "suspension", "emulsion", "legering"],
    varianter: [
      { grupper: ["Lösning (solution)", "Suspension (suspension)", "Emulsion (emulsion)", "Legering (alloy)"],
        saker: [["Saltvatten", 0], ["Saft", 0],
                ["Lerigt vatten", 1], ["Apelsinjuice med fruktkött", 1],
                ["Mjölk", 2], ["Majonnäs", 2],
                ["Stål", 3], ["Mässing", 3]] },
      { grupper: ["Lösning (solution)", "Suspension (suspension)", "Emulsion (emulsion)", "Legering (alloy)"],
        saker: [["Sockervatten", 0], ["Te", 0],
                ["Vattenfärg", 1], ["Sand som rörs runt i vatten", 1],
                ["Vinägrett som har skakats", 2], ["Grädde", 2],
                ["Brons", 3], ["Guldsmycke av 18 karat guld", 3]] }
    ] },

  /* ---------- Legeringar ---------- */

  { id: "bl-legering-dra", kapitel: "blandningar", avsnitt: ["legering"], titel: "Vad består legeringen av?",
    typ: "dra", nivaer: [1, 2], punkter: ["legering"],
    varianter: [
      { rubrik: "Dra varje legering till det den består av.",
        par: [["Stål", "järn + kol"],
              ["Rostfritt stål", "järn + kol + krom"],
              ["Mässing", "koppar + zink"],
              ["Brons", "koppar + tenn"]] }
    ] },

  { id: "bl-legering-flerval", kapitel: "blandningar", avsnitt: ["legering"], titel: "Legeringar",
    typ: "flerval", nivaer: [0, 1, 2], punkter: ["legering"],
    varianter: [
      { fraga: "Vad är en legering?",
        alt: [ { t: "En blandning av en metall och andra ämnen", s: "ratt", f: "oftast är det flera metaller som har smälts ihop." },
               { t: "En ren metall", s: "fel", f: "en legering är en blandning – en metall blandad med andra ämnen." },
               { t: "En kemisk förening av metall och syre", s: "fel", f: "det är en oxid. En legering är en blandning av metaller." } ] },
      { fraga: "Varför gör man stål av järn i stället för att använda rent järn?",
        alt: [ { t: "Stål är hårdare", s: "ratt", f: "lite kol i järnet gör stålet mycket hårdare." },
               { t: "Stål är billigare än järn", s: "fel", f: "man gör stål för att få bättre egenskaper – stål är hårdare än rent järn." },
               { t: "Stål är lättare än järn", s: "fel", f: "stål väger ungefär lika mycket. Man gör stål för att det är hårdare." } ] },
      { fraga: "Guldsmycken görs oftast av guld blandat med silver eller koppar. Varför?",
        alt: [ { t: "Rent guld är så mjukt att det böjs lätt", s: "ratt", f: "man blandar in silver eller koppar så att smycket blir hårdare." },
               { t: "Rent guld rostar", s: "fel", f: "guld rostar inte. Problemet är att rent guld är mjukt." },
               { t: "Rent guld har ingen glans", s: "fel", f: "rent guld är blankt. Problemet är att det är mjukt." } ] }
    ] },

  { id: "bl-bestick-forklara", kapitel: "blandningar", avsnitt: ["legering"], titel: "Förklara: besticken",
    typ: "forklara", nivaer: [2, 3], rullista: [2], punkter: ["legering"],
    varianter: [
      { fraga: "Förklara varför bestick görs av rostfritt stål i stället för rent järn.",
        begrepp: ["legering", "egenskaper", "rostar"],
        modell: "Rent järn är ganska mjukt och **rostar** när det blir blött. Rostfritt stål är en **legering** av järn, kol och krom. Legeringen har bättre **egenskaper** – den är hård och rostar inte. **Därför** håller besticken länge fast de diskas varje dag." }
    ] }

]);
