/* =====================================================================
   UPPGIFTER – Ämnens egenskaper (åk 7)
   Avsnitt: egenskaper, aggregation, densitet, forandring, reaktion
   ===================================================================== */
Portal.uppgifter([

  /* ---------- Egenskaper ---------- */

  { id: "eg-egenskap-flerval", kapitel: "egenskaper", avsnitt: ["egenskaper"], titel: "Rätt ämne till rätt sak",
    typ: "flerval", nivaer: [0, 1], punkter: ["egenskap", "metall-egenskap"],
    varianter: [
      { fraga: "Varför görs elkablar av koppar?",
        alt: [ { t: "Koppar leder el bra", s: "ratt", f: "koppar har hög ledningsförmåga för el." },
               { t: "Koppar är magnetiskt", s: "fel", f: "koppar är inte magnetiskt. Det används för att det leder el bra." },
               { t: "Koppar är billigt och lätt", s: "fel", f: "det viktigaste är att koppar leder el bra." } ] },
      { fraga: "Vilken egenskap kan man använda för att skilja järn från aluminium?",
        alt: [ { t: "Järn dras till en magnet, aluminium gör det inte", s: "ratt", f: "bara några få metaller är magnetiska, och järn är en av dem." },
               { t: "Järn leder el, aluminium gör det inte", s: "fel", f: "båda är metaller och leder el." },
               { t: "Järn är blankt, aluminium är matt", s: "fel", f: "båda är metaller och kan vara blanka." } ] },
      { fraga: "Ahmed säger: \"En kopparkastrull är ett ämne.\" Elsa säger: \"Kastrullen är ett föremål, koppar är ämnet.\" Vem har rätt?",
        alt: [ { t: "Elsa", s: "ratt", f: "kastrullen är ett föremål som är gjort av ämnet koppar." },
               { t: "Ahmed", s: "fel", f: "kastrullen är ett föremål. Ämnet är det den är gjord av – koppar." },
               { t: "Båda", s: "fel", f: "föremål och ämne är olika saker. Kastrullen är föremålet, koppar är ämnet." } ] }
    ] },

  { id: "eg-metall-sf", kapitel: "egenskaper", avsnitt: ["egenskaper"], titel: "Metaller och ickemetaller – sant eller falskt",
    typ: "santfalskt", nivaer: [0, 1], punkter: ["metall-egenskap", "egenskap", "ickemetall-egenskap", "halvmetall"],
    varianter: [
      { pst: [["Metaller leder el bra.", true],
              ["Alla metaller är magnetiska.", false],
              ["Metaller leder värme bra.", true],
              ["Metaller går lätt sönder när man böjer dem.", false],
              ["Järn dras till en magnet.", true]] },
      { pst: [["Syre och kväve är ickemetaller.", true],
              ["Ickemetaller leder el bra.", false],
              ["Svavel är sprött och går sönder om man böjer det.", true],
              ["Kisel är en halvmetall som används i datorchip.", true],
              ["Halvmetaller leder el bättre än metaller.", false]] }
    ] },

  { id: "eg-typ-sortera", kapitel: "egenskaper", avsnitt: ["egenskaper"], titel: "Metall, ickemetall eller halvmetall?",
    typ: "sortera", nivaer: [0, 1, 2], punkter: ["metall-egenskap", "ickemetall-egenskap", "halvmetall"],
    varianter: [
      { grupper: ["Metall", "Ickemetall", "Halvmetall"],
        saker: [["Koppar", 0], ["Aluminium", 0], ["Guld", 0],
                ["Syre", 1], ["Svavel", 1], ["Neon", 1],
                ["Kisel", 2]] },
      { grupper: ["Metall", "Ickemetall", "Halvmetall"],
        saker: [["Blankt och går att böja", 0], ["Leder el och värme bra", 0],
                ["En gas som leder el dåligt", 1], ["Gult, sprött och leder inte el", 1],
                ["Ser ut som en metall men är sprött och leder el lite grann", 2]] }
    ] },

  { id: "eg-kastrull-forklara", kapitel: "egenskaper", avsnitt: ["egenskaper"], titel: "Förklara: kastrullen",
    typ: "forklara", nivaer: [2, 3], rullista: [2], punkter: ["egenskap", "metall-egenskap"],
    varianter: [
      { fraga: "En kastrull är gjord av metall men har ett handtag av plast. Förklara varför man har valt de två ämnena.",
        begrepp: ["leder värme", "egenskap", "metall"],
        modell: "**Metall** **leder värme** bra. **Därför** blir maten varm snabbt. Plast leder värme dåligt, så handtaget blir svalt och man bränner sig inte. Man väljer ämne efter vilken **egenskap** man behöver." }
    ] },

  /* ---------- Fast, flytande och gas ---------- */

  { id: "eg-former-dra", kapitel: "egenskaper", avsnitt: ["aggregation"], titel: "Partiklarna i de tre formerna",
    typ: "dra", nivaer: [0, 1], punkter: ["tre-former"],
    varianter: [
      { rubrik: "Dra varje form till rätt beskrivning.",
        par: [["Fast", "Partiklarna sitter tätt i ordning och vibrerar på plats"],
              ["Flytande", "Partiklarna sitter tätt men glider förbi varandra"],
              ["Gas", "Partiklarna är långt ifrån varandra och rör sig fritt"]] }
    ] },

  { id: "eg-overgang-dra", kapitel: "egenskaper", avsnitt: ["aggregation"], titel: "Byta form",
    typ: "dra", nivaer: [0, 1], punkter: ["fasovergang"],
    varianter: [
      { rubrik: "Dra varje övergång till rätt namn.",
        par: [["fast → flytande", "smälter"], ["flytande → gas", "förångas"], ["gas → flytande", "kondenserar"], ["flytande → fast", "stelnar"]] }
    ] },

  { id: "eg-form-flerval", kapitel: "egenskaper", avsnitt: ["aggregation"], titel: "Vad händer med partiklarna?",
    typ: "flerval", nivaer: [1, 2], punkter: ["fasovergang", "tre-former"],
    varianter: [
      { fraga: "Vad händer med partiklarna när is smälter?",
        alt: [ { t: "De rör sig snabbare och kan glida förbi varandra", s: "ratt", f: "värmen gör att partiklarna rör sig snabbare och släpper sin fasta ordning." },
               { t: "De blir större", s: "fel", f: "partiklarna ändrar inte storlek. De rör sig snabbare." },
               { t: "De blir till nya partiklar", s: "fel", f: "det är fortfarande vattenpartiklar. Smältning är en fysikalisk förändring." } ] },
      { fraga: "Ett glas med kall läsk blir vått på utsidan en varm dag. Vad har hänt?",
        alt: [ { t: "Vattenånga i luften har kondenserat på det kalla glaset", s: "ratt", f: "vattenångan kyls ner och blir små droppar – den kondenserar." },
               { t: "Läsken har läckt ut genom glaset", s: "fel", f: "glaset är tätt. Vattnet kommer från luften." },
               { t: "Glaset har smält lite", s: "fel", f: "glas smälter vid mycket höga temperaturer. Vattnet kommer från luften." } ] }
    ] },

  { id: "eg-spegel-forklara", kapitel: "egenskaper", avsnitt: ["aggregation"], titel: "Förklara: den immiga spegeln",
    typ: "forklara", nivaer: [2, 3], rullista: [2], punkter: ["fasovergang", "tre-former"],
    varianter: [
      { fraga: "Förklara med partikelmodellen varför badrumsspegeln blir immig när du duschar varmt.",
        begrepp: ["gas", "partiklar", "kondenserar"],
        modell: "Det varma vattnet förångas, och luften fylls av vattenånga i **gas**form. När vattenångan träffar den kalla spegeln rör sig **partiklarna** långsammare och dras ihop. **Därför** **kondenserar** ångan till små vattendroppar på spegeln." }
    ] },

  /* ---------- Densitet ---------- */

  { id: "eg-densitet-flerval", kapitel: "egenskaper", avsnitt: ["densitet"], titel: "Flyta eller sjunka",
    typ: "flerval", nivaer: [0, 1, 2], punkter: ["densitet"],
    varianter: [
      { fraga: "Varför flyter is på vatten?",
        alt: [ { t: "Is har lägre densitet än vatten", s: "ratt", f: "ett ämne med lägre densitet flyter på ett ämne med högre densitet." },
               { t: "Is är lättare än vatten", s: "fel", f: "en stor isbit kan väga mer än lite vatten. Det är densiteten som avgör." },
               { t: "Is är kallare än vatten", s: "fel", f: "det är densiteten som avgör om något flyter." } ] },
      { fraga: "En kloss har massan 60 g och volymen 30 cm³. Vilken densitet har den?",
        alt: [ { t: "2 g/cm³", s: "ratt", f: "densitet = massa / volym = 60 / 30 = 2 g/cm³." },
               { t: "1800 g/cm³", s: "fel", f: "man ska dela, inte multiplicera: 60 / 30 = 2." },
               { t: "0,5 g/cm³", s: "fel", f: "massan ska delas med volymen: 60 / 30 = 2." } ] }
    ] },

  { id: "eg-densitet-sf", kapitel: "egenskaper", avsnitt: ["densitet"], titel: "Densitet – sant eller falskt",
    typ: "santfalskt", nivaer: [0, 1], punkter: ["densitet"],
    varianter: [
      { pst: [["Densitet = massa / volym.", true],
              ["Ett ämne med högre densitet än vatten flyter.", false],
              ["Is har lägre densitet än flytande vatten.", true],
              ["Densitet är en egenskap som kan användas för att känna igen ett ämne.", true]] }
    ] },

  /* ---------- Fysikalisk och kemisk förändring ---------- */

  { id: "eg-forandring-sortera", kapitel: "egenskaper", avsnitt: ["forandring"], titel: "Fysikalisk eller kemisk?",
    typ: "sortera", nivaer: [0, 1, 2], punkter: ["fysikalisk", "kemisk"],
    varianter: [
      { grupper: ["Fysikalisk förändring", "Kemisk förändring"],
        saker: [["Is smälter", 0], ["Socker löser sig i te", 0], ["Vatten kokar", 0], ["Ett glas går sönder", 0],
                ["Ved brinner", 1], ["En cykel rostar", 1], ["En kaka gräddas", 1], ["En brustablett fräser", 1]] },
      { grupper: ["Fysikalisk förändring", "Kemisk förändring"],
        saker: [["Smör smälter i stekpannan", 0], ["Saltvatten indunstar", 0], ["Imma på spegeln", 0], ["Papper klipps sönder", 0],
                ["Ett äpple blir brunt", 1], ["En tändsticka tänds", 1], ["Mjölk surnar", 1], ["Ett ägg kokas", 1]] }
    ] },

  { id: "eg-tecken-flerval", kapitel: "egenskaper", avsnitt: ["forandring"], titel: "Har ett nytt ämne bildats?",
    typ: "flerval", nivaer: [1, 2], punkter: ["tecken", "fysikalisk", "kemisk"],
    varianter: [
      { fraga: "Lisa blandar bakpulver och vinäger. Det bubblar kraftigt. Vad visar bubblorna?",
        alt: [ { t: "Att en gas bildas – ett tecken på kemisk reaktion", s: "ratt", f: "gasen fanns inte där innan. Ett nytt ämne har bildats." },
               { t: "Att vinägern kokar", s: "fel", f: "blandningen blir inte varm nog att koka. Bubblorna är en ny gas." },
               { t: "Att bakpulvret löser sig", s: "fel", f: "upplösning ger inga bubblor. Bubblorna är en ny gas som har bildats." } ] },
      { fraga: "Vilket av följande är ett tecken på att ett nytt ämne har bildats?",
        alt: [ { t: "Färgen ändras och det blir varmt", s: "ratt", f: "färgändring och värme är vanliga tecken på en kemisk reaktion." },
               { t: "Ämnet blir mindre", s: "fel", f: "om något blir mindre kan det bara ha delats. Leta efter gas, färg, värme eller ljus." },
               { t: "Ämnet byter form från fast till flytande", s: "fel", f: "smältning är en fysikalisk förändring – det är samma ämne kvar." } ] },
      { fraga: "Omar låter ett glas med sockervatten och ett glas där en brustablett har fräst stå tills vattnet har avdunstat. Vad finns kvar i glasen?",
        alt: [ { t: "Socker finns kvar, men inte brustabletten", s: "ratt", f: "sockret har bara löst sig och finns kvar. Brustablettens ämnen har reagerat och blivit nya ämnen." },
               { t: "Både socker och brustablett finns kvar", s: "fel", f: "brustabletten har reagerat. En del har blivit koldioxid som har försvunnit ut i luften." },
               { t: "Ingenting finns kvar i något av glasen", s: "fel", f: "sockret avdunstar inte. Det finns kvar när vattnet är borta." } ] }
    ] },

  { id: "eg-brus-forklara", kapitel: "egenskaper", avsnitt: ["forandring"], titel: "Förklara: fysikalisk eller kemisk",
    typ: "forklara", nivaer: [2, 3], rullista: [2], punkter: ["fysikalisk", "kemisk", "tecken"],
    varianter: [
      { fraga: "Socker löser sig i vatten. En brustablett fräser i vatten. Förklara vilken som är en fysikalisk och vilken som är en kemisk förändring.",
        begrepp: ["fysikalisk", "kemisk", "nytt ämne"],
        modell: "När socker löser sig finns sockret kvar – teet blir sött. Det är samma ämne, så det är en **fysikalisk** förändring. När brustabletten fräser reagerar ämnena i den och det bildas bubblor av koldioxid, en gas som inte fanns innan. Ett **nytt ämne** bildas, och **därför** är det en **kemisk** förändring." }
    ] },

  /* ---------- Kemisk reaktion ---------- */

  { id: "eg-reaktion-sf", kapitel: "egenskaper", avsnitt: ["reaktion"], titel: "Kemisk reaktion – sant eller falskt",
    typ: "santfalskt", nivaer: [0, 1], punkter: ["reaktion", "atomer-bevaras", "brandtriangel"],
    varianter: [
      { pst: [["Vid en kemisk reaktion byter atomerna partner.", true],
              ["Vid en kemisk reaktion försvinner en del atomer.", false],
              ["Massan är lika stor före och efter en kemisk reaktion.", true],
              ["Ämnena som bildas vid en reaktion kallas produkter.", true],
              ["Väte + syre → vatten är en kemisk reaktion.", true],
              ["För att något ska brinna behövs bränsle, syre och värme.", true]] }
    ] },

  { id: "eg-atomer-flerval", kapitel: "egenskaper", avsnitt: ["reaktion"], titel: "Atomerna i reaktionen",
    typ: "flerval", nivaer: [1, 2, 3], punkter: ["atomer-bevaras", "reaktion"],
    varianter: [
      { bild: "![Väte och syre blir vatten](bilder/reaktion-atomer.svg)",
        fraga: "Hur många väteatomer finns det efter reaktionen?",
        alt: [ { t: "4", s: "ratt", f: "före reaktionen finns 4 väteatomer. Inga atomer försvinner, så efter finns också 4." },
               { t: "2", s: "fel", f: "räkna i båda vattenmolekylerna: 2 + 2 = 4." },
               { t: "6", s: "fel", f: "inga nya atomer skapas. Det finns 4 före och 4 efter." } ] },
      { fraga: "En vedklabb väger 2 kg. När den har brunnit återstår 0,1 kg aska. Var har resten tagit vägen?",
        alt: [ { t: "Atomerna har bildat gaser som koldioxid och vattenånga", s: "ratt", f: "atomerna har reagerat med syre och bildat gaser som har försvunnit upp i luften." },
               { t: "Atomerna har förstörts av elden", s: "fel", f: "atomer kan inte förstöras vid en kemisk reaktion. De har bildat gaser." },
               { t: "Massan har blivit till ljus", s: "fel", f: "atomerna finns kvar i gaserna som bildades." } ] }
    ] },

  { id: "eg-brand-dra", kapitel: "egenskaper", avsnitt: ["reaktion"], titel: "Släck branden",
    typ: "dra", nivaer: [0, 1], punkter: ["brandtriangel"],
    varianter: [
      { rubrik: "Vilken del av brandtriangeln tar man bort?",
        par: [["Lägga en brandfilt över elden", "syre"], ["Spruta vatten på elden", "värme"], ["Flytta bort vedtraven", "bränsle"]] }
    ] },

  { id: "eg-ljus-forklara", kapitel: "egenskaper", avsnitt: ["reaktion"], titel: "Förklara: ljuset under glaset",
    typ: "forklara", nivaer: [2, 3], rullista: [2], punkter: ["brandtriangel", "reaktion"],
    varianter: [
      { fraga: "Förklara varför ett tänt ljus slocknar om du sätter ett glas över det. Använd brandtriangeln.",
        begrepp: ["syre", "bränsle", "värme"],
        modell: "För att något ska brinna behövs **bränsle**, **värme** och **syre**. Under glaset tar syret snart slut, och nytt syre kommer inte in. **Därför** slocknar ljuset – en av brandtriangelns sidor saknas." },
      { fraga: "Förklara varför man ska lägga ett lock på en kastrull där oljan har börjat brinna, i stället för att hälla på vatten.",
        begrepp: ["syre", "brandtriangel", "lock"],
        modell: "Med ett **lock** stänger man ute **syret**, och då slocknar elden eftersom en sida av **brandtriangeln** saknas. Vatten är farligt, eftersom det sjunker ner i den heta oljan, kokar explosionsartat och sprutar upp brinnande olja." }
    ] }

]);
