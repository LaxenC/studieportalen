/* =====================================================================
   UPPGIFTER – Separera och analysera (åk 7)
   Avsnitt: separera, filtrera, dekantera, destillation, kromatografi, reningsverk, analys
   ===================================================================== */
Portal.uppgifter([

  /* ---------- Att separera ---------- */

  { id: "se-metod-dra", kapitel: "separation", avsnitt: ["separera"], titel: "Välj separationsmetod",
    typ: "dra", nivaer: [1, 2], punkter: ["separera", "valja-metod", "sikt", "indunstning", "kromatografi", "destillering"],
    varianter: [
      { rubrik: "Dra varje blandning till den metod som passar bäst.",
        par: [["Stenar i sand", "sikta"],
              ["Järnspån i sand", "magnet"],
              ["Få ut saltet ur saltvatten", "indunstning"],
              ["Få rent vatten ur saltvatten", "destillation"],
              ["Färgerna i en tuschpenna", "kromatografi"],
              ["Blodkroppar i ett blodprov", "centrifug"]] }
    ] },

  { id: "se-separera-flerval", kapitel: "separation", avsnitt: ["separera"], titel: "Att separera",
    typ: "flerval", nivaer: [0, 1, 2], punkter: ["separera", "valja-metod"],
    varianter: [
      { fraga: "Vad betyder det att separera en blandning?",
        alt: [ { t: "Att dela upp den i de ämnen den består av", s: "ratt", f: "man får isär ämnena igen." },
               { t: "Att blanda ihop två ämnen", s: "fel", f: "det är tvärtom – att separera är att dela upp." },
               { t: "Att göra ett nytt ämne", s: "fel", f: "när man separerar bildas inga nya ämnen. Man får isär de som redan finns." } ] },
      { fraga: "Varför går det att separera ämnena i en blandning?",
        alt: [ { t: "Ämnena behåller sina egna egenskaper", s: "ratt", f: "man kan utnyttja en egenskap där ämnena skiljer sig." },
               { t: "Ämnena har blivit ett nytt ämne", s: "fel", f: "i en blandning bildas inget nytt ämne. Varje ämne behåller sina egenskaper." },
               { t: "Alla ämnen är lika tunga", s: "fel", f: "ämnena har olika egenskaper – det är just det man utnyttjar." } ] },
      { fraga: "Ahmed separerar järnspån och sand med en magnet. Vilken egenskap utnyttjar han?",
        alt: [ { t: "Att järn är magnetiskt", s: "ratt", f: "järnet dras till magneten, men sanden blir kvar." },
               { t: "Att järn har högre kokpunkt", s: "fel", f: "ingenting kokas här. Han utnyttjar att järn dras till en magnet." },
               { t: "Att sand löser sig i vatten", s: "fel", f: "sand löser sig aldrig i vatten, och det finns inget vatten här. Det är magnetismen som skiljer." } ] }
    ] },

  { id: "se-sand-salt-forklara", kapitel: "separation", avsnitt: ["separera"], titel: "Förklara: sand, salt och vatten",
    typ: "forklara", nivaer: [2, 3], rullista: [2], punkter: ["valja-metod"],
    varianter: [
      { fraga: "Du har en blandning av sand, salt och vatten. Beskriv hur du kan få ut saltet. Förklara varför varje steg fungerar.",
        begrepp: ["filtrera", "löst sig", "indunstning", "kokpunkt"],
        modell: "Först **filtrerar** man. Sanden är korn som fastnar i filtret, men saltet har **löst sig** och följer med vattnet. Sedan värmer man saltvattnet – **indunstning**. Vattnet har lägre **kokpunkt** och kokar bort, men saltet blir kvar." }
    ] },

  /* ---------- Sikta, filtrera och dekantera ---------- */

  { id: "se-filter-sf", kapitel: "separation", avsnitt: ["filtrera"], titel: "Sikta och filtrera – sant eller falskt",
    typ: "santfalskt", nivaer: [0, 1], punkter: ["sikt", "filter", "filtrat", "filter-lost"],
    varianter: [
      { pst: [["Med en sikt kan man skilja stora bitar från små.", true],
              ["När man filtrerar lerigt vatten fastnar leran i filtret.", true],
              ["Salt som har löst sig fastnar i ett filter.", false],
              ["Det som rinner igenom filtret kallas filtrat.", true],
              ["Ett durkslag är en sorts sikt.", true]] },
      { pst: [["Ett kaffefilter håller kvar kaffesumpen.", true],
              ["Ett filter fungerar som en mycket fin sikt.", true],
              ["Socker som har löst sig i vatten kan filtreras bort.", false],
              ["Filtratet är det som fastnar i filtret.", false]] }
    ] },

  { id: "se-filter-flerval", kapitel: "separation", avsnitt: ["filtrera"], titel: "Sikta och filtrera",
    typ: "flerval", nivaer: [0, 1, 2], punkter: ["sikt", "filter", "filtrat", "filter-lost"],
    varianter: [
      { bild: "![Sikta och filtrera](bilder/sikta-filtrera.svg)",
        fraga: "Vad kallas vätskan som har runnit igenom filtret?",
        alt: [ { t: "Filtrat", s: "ratt", f: "det som rinner igenom filtret kallas filtrat." },
               { t: "Lösningsmedel", s: "fel", f: "lösningsmedel är vätskan som något löser sig i. Det som rinner igenom ett filter kallas filtrat." },
               { t: "Bottensats", s: "fel", f: "bottensats är det som lägger sig på botten vid sedimentering. Det som rinner igenom filtret kallas filtrat." } ] },
      { fraga: "Lisa häller saltvatten genom ett filter. Vad finns i filtratet?",
        alt: [ { t: "Saltvatten", s: "ratt", f: "saltet har löst sig och följer med vattnet genom filtret." },
               { t: "Rent vatten", s: "fel", f: "saltet har löst sig och är för litet för att fastna. Det följer med vattnet." },
               { t: "Bara salt", s: "fel", f: "vattnet rinner igenom, och saltet följer med. Det blir saltvatten." } ] },
      { fraga: "Ali vill ta bort stenar ur sanden i sandlådan. Vilken metod är enklast?",
        alt: [ { t: "Sikta", s: "ratt", f: "sanden faller igenom hålen, stenarna blir kvar." },
               { t: "Destillera", s: "fel", f: "destillation används för vätskor med olika kokpunkt. Här räcker en sikt." },
               { t: "Kromatografi", s: "fel", f: "kromatografi används för färgämnen. Här räcker en sikt." } ] }
    ] },

  { id: "se-kaffe-forklara", kapitel: "separation", avsnitt: ["filtrera"], titel: "Förklara: kaffefiltret",
    typ: "forklara", nivaer: [2, 3], rullista: [2], punkter: ["filter"],
    varianter: [
      { fraga: "När man kokar kaffe blir sumpen kvar i filtret, men kaffet rinner igenom. Förklara varför.",
        begrepp: ["filter", "korn", "löst sig", "filtrat"],
        modell: "Kaffesumpen är **korn** som är för stora för hålen i **filtret**, så de fastnar. Ämnena som ger kaffet smak och färg har **löst sig** i vattnet. De är mycket mindre än hålen och följer med vattnet. Kaffet i kannan är **filtratet**." }
    ] },

  /* ---------- Sedimentering och dekantering ---------- */

  { id: "se-sediment-sf", kapitel: "separation", avsnitt: ["dekantera"], titel: "Sedimentering, dekantering och centrifug – sant eller falskt",
    typ: "santfalskt", nivaer: [0, 1], punkter: ["sedimentering", "dekantera", "centrifug"],
    varianter: [
      { pst: [["Leran sjunker till botten eftersom den har högre densitet än vattnet.", true],
              ["Det som har lagt sig på botten kallas bottensats.", true],
              ["Att dekantera är att hälla av vätskan när bottensatsen har lagt sig.", true],
              ["Man dekanterar genom att koka bort vätskan.", false],
              ["Fin lera sjunker lika snabbt som sand.", false],
              ["En centrifug gör att sedimenteringen går mycket snabbare.", true]] }
    ] },

  { id: "se-sediment-flerval", kapitel: "separation", avsnitt: ["dekantera"], titel: "Sedimentering och dekantering",
    typ: "flerval", nivaer: [0, 1, 2], punkter: ["sedimentering", "dekantera", "centrifug"],
    varianter: [
      { fraga: "På sjukhuset vill man snabbt skilja blodkropparna från blodplasman i ett blodprov. Vilken metod använder man?",
        alt: [ { t: "Centrifugering", s: "ratt", f: "centrifugen snurrar så fort att blodkropparna hamnar i botten på några minuter." },
               { t: "Destillation", s: "fel", f: "man kokar inte blodet. En centrifug pressar blodkropparna till botten." },
               { t: "Kromatografi", s: "fel", f: "kromatografi används för färgämnen. Blod centrifugeras." } ] },
      { bild: "![Sedimentering och dekantering](bilder/sedimentera-dekantera.svg)",
        fraga: "Varför sjunker leran till botten när glaset får stå?",
        alt: [ { t: "Leran har högre densitet än vattnet", s: "ratt", f: "korn med högre densitet än vätskan sjunker – det kallas sedimentering." },
               { t: "Leran löser sig i vattnet", s: "fel", f: "om leran hade löst sig hade den stannat kvar i vattnet. Den sjunker för att den har högre densitet." },
               { t: "Vattnet avdunstar", s: "fel", f: "vattnet är kvar. Leran sjunker för att den har högre densitet än vattnet." } ] },
      { fraga: "Omar låter lerigt vatten stå en stund och häller sedan försiktigt av vattnet. Vad kallas det han gör när han häller av?",
        alt: [ { t: "Dekantera", s: "ratt", f: "han häller av vätskan, och bottensatsen blir kvar." },
               { t: "Filtrera", s: "fel", f: "han använder inget filter. Att hälla av vätskan kallas att dekantera." },
               { t: "Indunsta", s: "fel", f: "vid indunstning kokar man bort vätskan. Här hälls den av." } ] },
      { fraga: "Fruktköttet i en flaska apelsinjuice har lagt sig på botten. Vad kallas det som har hänt?",
        alt: [ { t: "Sedimentering", s: "ratt", f: "fruktköttet har sjunkit till botten och bildat en bottensats." },
               { t: "Destillation", s: "fel", f: "ingenting har kokat. Fruktköttet har sjunkit – det kallas sedimentering." },
               { t: "Kromatografi", s: "fel", f: "kromatografi görs med papper och vatten. Här har fruktköttet sjunkit – det är sedimentering." } ] }
    ] },

  { id: "se-lera-forklara", kapitel: "separation", avsnitt: ["dekantera"], titel: "Förklara: klart vatten utan filter",
    typ: "forklara", nivaer: [2, 3], rullista: [2], punkter: ["sedimentering", "dekantera"],
    varianter: [
      { fraga: "Elsa har en hink med lerigt vatten men inget filter. Beskriv hur hon kan få klarare vatten, och förklara varför det fungerar.",
        begrepp: ["sedimentering", "densitet", "bottensats", "dekantera"],
        modell: "Hon låter hinken stå en stund. Leran har högre **densitet** än vattnet och sjunker till botten – det kallas **sedimentering**. När leran har lagt sig som en **bottensats** häller hon försiktigt av det klara vattnet. Det kallas att **dekantera**." }
    ] },

  /* ---------- Indunstning och destillation ---------- */

  { id: "se-dest-luck", kapitel: "separation", avsnitt: ["destillation"], titel: "Indunstning och destillation",
    typ: "lucktext", nivaer: [0, 1], rullista: [0, 1], punkter: ["indunstning", "destillering"],
    ordlista: ["vattnet", "saltet", "indunstning", "destillation", "kondenserar"],
    varianter: [
      { rubrik: "Fyll i rätt ord.",
        text: "När man värmer saltvatten kokar [vattnet] bort och [saltet] blir kvar. Det kallas [indunstning].\nOm ångan leds genom ett kylrör [kondenserar] den till vatten igen. Det kallas [destillation]." }
    ] },

  { id: "se-dest-flerval", kapitel: "separation", avsnitt: ["destillation"], titel: "Destillation",
    typ: "flerval", nivaer: [1, 2], punkter: ["indunstning", "destillering", "kokpunkt-separera"],
    varianter: [
      { bild: "![Destillation av saltvatten](bilder/destillation.svg)",
        fraga: "Vad händer med vattenångan i kylröret?",
        alt: [ { t: "Den kondenserar till vatten", s: "ratt", f: "ångan kyls ner och blir vätska igen." },
               { t: "Den blir till salt", s: "fel", f: "saltet blir kvar i kolven. Ångan är vatten som kyls och blir vätska igen." },
               { t: "Den försvinner ut i luften", s: "fel", f: "det händer vid indunstning. I kylröret kyls ångan och blir vatten igen." } ] },
      { fraga: "Vad skiljer destillation från indunstning?",
        alt: [ { t: "Vid destillation tar man vara på vätskan", s: "ratt", f: "ångan kyls och samlas upp. Vid indunstning försvinner den ut i luften." },
               { t: "Vid destillation används ett filter", s: "fel", f: "båda metoderna utnyttjar kokpunkt. Vid destillation kyler man ångan så att man får tillbaka vätskan." },
               { t: "Vid destillation blir saltet kvar i filtret", s: "fel", f: "saltet blir kvar i kolven. Skillnaden är att man tar vara på vätskan." } ] },
      { fraga: "Varför blir saltet kvar i kolven när man värmer saltvatten?",
        alt: [ { t: "Saltet har mycket högre kokpunkt än vatten", s: "ratt", f: "vattnet kokar bort långt innan saltet gör det." },
               { t: "Saltet är tyngre än vattnet", s: "fel", f: "det är kokpunkten som avgör. Vattnet kokar vid 100 °C, saltet vid mycket högre temperatur." },
               { t: "Saltet fastnar i kylröret", s: "fel", f: "saltet följer aldrig med ångan. Det har mycket högre kokpunkt." } ] }
    ] },

  { id: "se-dest-sf", kapitel: "separation", avsnitt: ["destillation"], titel: "Indunstning och destillation – sant eller falskt",
    typ: "santfalskt", nivaer: [0, 1], punkter: ["kokpunkt-separera", "indunstning", "destillering"],
    varianter: [
      { pst: [["Indunstning och destillation utnyttjar att ämnena har olika kokpunkt.", true],
              ["Vid indunstning blir saltet kvar när vattnet har kokat bort.", true],
              ["Vid destillation tar man vara på vattnet.", true],
              ["Salt och vatten har samma kokpunkt.", false],
              ["Alkohol och vatten kan separeras med destillation.", true]] }
    ] },

  { id: "se-havsvatten-forklara", kapitel: "separation", avsnitt: ["destillation"], titel: "Förklara: dricksvatten ur havet",
    typ: "forklara", nivaer: [2, 3], rullista: [2], punkter: ["destillering"],
    varianter: [
      { fraga: "Ett fartyg ute på havet behöver dricksvatten. Förklara hur man kan göra dricksvatten av havsvatten.",
        begrepp: ["lösning", "kokpunkt", "kondenserar", "destillation"],
        modell: "Havsvatten är en **lösning** av salt i vatten, så saltet går igenom ett filter. Vattnet har lägre **kokpunkt** än saltet. När man värmer kokar vattnet bort och saltet blir kvar. Ångan leds genom ett kylrör där den **kondenserar** till rent vatten. Det kallas **destillation**." }
    ] },

  /* ---------- Kromatografi ---------- */

  { id: "se-krom-flerval", kapitel: "separation", avsnitt: ["kromatografi"], titel: "Kromatografi",
    typ: "flerval", nivaer: [0, 1, 2], punkter: ["kromatografi"],
    varianter: [
      { bild: "![Kromatografi med svart tusch](bilder/kromatografi.svg)",
        fraga: "Vad visar försöket om den svarta tuschen?",
        alt: [ { t: "Den är en blandning av flera färgämnen", s: "ratt", f: "färgämnena separeras och syns som olika band." },
               { t: "Den är ett rent ämne", s: "fel", f: "då hade den stannat som en enda färg. Den delar upp sig, alltså är den en blandning." },
               { t: "Vattnet har färgat papperet", s: "fel", f: "vattnet är färglöst. Färgerna kommer från tuschen." } ] },
      { fraga: "Varför hamnar färgämnena på olika höjd på papperet?",
        alt: [ { t: "De följer med vattnet olika lätt", s: "ratt", f: "vissa följer med långt, andra fastnar mer i papperet." },
               { t: "De har olika kokpunkt", s: "fel", f: "ingenting kokar. Det handlar om hur lätt de följer med vattnet." },
               { t: "De är magnetiska", s: "fel", f: "magnetism har inget med kromatografi att göra. Färgämnena följer med vattnet olika lätt." } ] }
    ] },

  { id: "se-krom-sf", kapitel: "separation", avsnitt: ["kromatografi"], titel: "Kromatografi – sant eller falskt",
    typ: "santfalskt", nivaer: [0, 1], punkter: ["kromatografi", "analys"],
    varianter: [
      { pst: [["Svart tusch kan bestå av flera färger.", true],
              ["Vid kromatografi sugs vattnet uppåt i papperet.", true],
              ["Alla färgämnen åker lika långt.", false],
              ["Kromatografi kan användas för att ta reda på vilka ämnen något innehåller.", true]] }
    ] },

  { id: "se-tusch-forklara", kapitel: "separation", avsnitt: ["kromatografi"], titel: "Förklara: den svarta tuschen",
    typ: "forklara", nivaer: [2, 3], rullista: [2], punkter: ["kromatografi"],
    varianter: [
      { fraga: "Elsa gör kromatografi med en svart tuschpenna. Efter en stund syns blått, gult och rosa på papperet. Förklara vad som har hänt.",
        begrepp: ["blandning", "färgämnen", "kromatografi", "separeras"],
        modell: "Den svarta tuschen är en **blandning** av flera **färgämnen**. Vid **kromatografi** sugs vattnet uppåt i papperet och tar med sig färgämnena. Vissa följer med långt, andra kortare. Därför **separeras** de och syns som olika färger." }
    ] },

  /* ---------- Reningsverket ---------- */

  { id: "se-rening-sortera", kapitel: "separation", avsnitt: ["reningsverk"], titel: "Reningsverkets steg",
    typ: "sortera", nivaer: [1, 2], punkter: ["reningsverk", "mekanisk", "biologisk"],
    varianter: [
      { grupper: ["Mekanisk rening", "Biologisk rening", "Kemisk rening"],
        saker: [["Ett galler fångar papper och trasor", 0], ["Sand och slam sjunker till botten", 0],
                ["Bakterier äter upp lösta ämnen", 1], ["Matrester bryts ner av små levande organismer", 1],
                ["Fosfor tas bort med ett tillsatt ämne", 2]] }
    ] },

  { id: "se-rening-flerval", kapitel: "separation", avsnitt: ["reningsverk"], titel: "Reningsverket",
    typ: "flerval", nivaer: [0, 1, 2], punkter: ["reningsverk", "mekanisk", "biologisk"],
    varianter: [
      { bild: "![Reningsverket i tre steg](bilder/reningsverk.svg)",
        fraga: "Vilken separationsmetod liknar gallret i den mekaniska reningen?",
        alt: [ { t: "Sikta", s: "ratt", f: "gallret släpper igenom vattnet men fångar stora saker, precis som en sikt." },
               { t: "Destillera", s: "fel", f: "ingenting kokas i gallret. Det fångar stora saker, som en sikt." },
               { t: "Kromatografi", s: "fel", f: "gallret fångar stora saker, precis som en sikt." } ] },
      { fraga: "Vad gör bakterierna i den biologiska reningen?",
        alt: [ { t: "De äter upp lösta ämnen", s: "ratt", f: "bakterierna bryter ner till exempel matrester som har löst sig i vattnet." },
               { t: "De fångar papper och trasor", s: "fel", f: "det gör gallret i den mekaniska reningen." },
               { t: "De tar bort sand", s: "fel", f: "sanden sjunker till botten i den mekaniska reningen." } ] },
      { fraga: "Vad händer med vattnet när det har renats?",
        alt: [ { t: "Det släpps ut i en sjö eller ett vattendrag", s: "ratt", f: "det renade vattnet går tillbaka till naturen." },
               { t: "Det blir dricksvatten direkt", s: "fel", f: "det renade avloppsvattnet släpps ut i naturen. Dricksvatten görs i ett vattenverk." },
               { t: "Det rötas till biogas", s: "fel", f: "det är slammet som kan rötas till biogas. Vattnet släpps ut i naturen." } ] }
    ] },

  { id: "se-vatservett-forklara", kapitel: "separation", avsnitt: ["reningsverk"], titel: "Förklara: våtservetter",
    typ: "forklara", nivaer: [2, 3], rullista: [2], punkter: ["reningsverk", "mekanisk"],
    varianter: [
      { fraga: "På toaletten i skolan sitter en skylt: \"Släng våtservetter i papperskorgen!\" Förklara varför.",
        begrepp: ["löser sig", "galler", "reningsverk", "mekanisk rening"],
        modell: "Toalettpapper **löser sig** nästan i vatten, men våtservetter håller ihop. De kan täppa till rören. På **reningsverket** fastnar de i **gallret** i den **mekaniska reningen** och måste tas bort. Därför ska de slängas i papperskorgen." }
    ] },

  /* ---------- Kemisk analys ---------- */

  { id: "se-analys-flerval", kapitel: "separation", avsnitt: ["analys"], titel: "Kemisk analys",
    typ: "flerval", nivaer: [1, 2], punkter: ["analys", "kanna-igen"],
    varianter: [
      { fraga: "Vad är kemisk analys?",
        alt: [ { t: "Att ta reda på vilka ämnen något innehåller", s: "ratt", f: "man undersöker provet för att se vad det består av." },
               { t: "Att blanda ämnen till något nytt", s: "fel", f: "det är en kemisk reaktion. Analys är att ta reda på vad något innehåller." },
               { t: "Att rena vatten", s: "fel", f: "det gör ett reningsverk. Analys är att ta reda på vad något innehåller." } ] },
      { fraga: "En klar vätska kokar vid 104 °C. Vad kan du säga om den?",
        alt: [ { t: "Den är något annat än rent vatten", s: "ratt", f: "rent vatten kokar vid 100 °C. Kanske finns det något löst i vattnet." },
               { t: "Den är rent vatten", s: "fel", f: "rent vatten kokar vid exakt 100 °C. Den här vätskan kokar vid en annan temperatur." },
               { t: "Den är en suspension", s: "fel", f: "vätskan är klar, så den är ingen suspension. Kokpunkten visar att det är något annat än rent vatten." } ] },
      { fraga: "Hur kan man avslöja ett falskt guldsmycke?",
        alt: [ { t: "Mäta densiteten", s: "ratt", f: "guld har mycket högre densitet än de flesta andra metaller." },
               { t: "Titta på färgen", s: "fel", f: "andra metaller kan målas eller blandas så att de ser ut som guld. Densiteten avslöjar." },
               { t: "Känna om det är kallt", s: "fel", f: "alla metaller känns kalla. Densiteten är ett säkrare sätt." } ] }
    ] },

  { id: "se-analys-sf", kapitel: "separation", avsnitt: ["analys"], titel: "Kemisk analys – sant eller falskt",
    typ: "santfalskt", nivaer: [0, 1], punkter: ["analys", "kanna-igen"],
    varianter: [
      { pst: [["Ett ämne kan kännas igen på sin kokpunkt.", true],
              ["Rent vatten kokar vid 100 °C.", true],
              ["Alla metaller har samma densitet.", false],
              ["Kalkvatten blir grumligt av koldioxid.", true],
              ["Kemisk analys är att ta reda på vilka ämnen något innehåller.", true]] }
    ] },

  { id: "se-vatten-forklara", kapitel: "separation", avsnitt: ["analys"], titel: "Förklara: är vattnet rent?",
    typ: "forklara", nivaer: [2, 3], rullista: [2], punkter: ["kanna-igen"],
    varianter: [
      { fraga: "Du har två glas med klar vätska. Det ena är rent vatten, det andra saltvatten. Beskriv två sätt att ta reda på vilket som är vilket.",
        begrepp: ["kokpunkt", "indunstning", "egenskaper"],
        modell: "Ämnen kan kännas igen på sina **egenskaper**. 1. Mät **kokpunkten**: rent vatten kokar vid 100 °C, saltvatten vid en högre temperatur. 2. Gör en **indunstning**: låt vattnet koka bort. I glaset med saltvatten blir det salt kvar." }
    ] }

]);
