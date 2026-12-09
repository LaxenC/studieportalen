/* =====================================================================
   UPPGIFTER – Newtons lagar (åk 8–9)
   ---------------------------------------------------------------------
   Mallar för varje uppgiftstyp finns i mallar.md.
   Avsnitt: newton1, newton2, newton3
   ===================================================================== */
Portal.uppgifter([

  /* ---------- Newtons första lag ---------- */

  { id: "nw-resultant-flerval", kapitel: "newton", avsnitt: ["newton1"], titel: "Vad är en resultant?",
    typ: "flerval", nivaer: [0, 1], punkter: ["resultant"],
    varianter: [
      { fraga: "Vad är en resultant?",
        alt: [ { t: "Alla krafter på en kropp ihopslagna till en kraft", s: "ratt", f: "resultanten visar vad alla krafter gör tillsammans." },
               { t: "Den största kraften som verkar på en kropp", s: "fel", f: "resultanten är alla krafter ihopslagna, inte bara den största." },
               { t: "Kraften som bromsar en kropp", s: "fel", f: "det är friktion eller luftmotstånd. Resultanten är alla krafter ihopslagna till en." } ] },
      { bild: "![Lådan dras med 20 N åt vänster och 20 N åt höger](bilder/lada-krafter-1.svg)",
        fraga: "Lådan dras med 20 N åt höger och 20 N åt vänster. Hur stor är resultanten?",
        alt: [ { t: "0 N", s: "ratt", f: "krafterna är lika stora och åt motsatt håll. De tar ut varandra." },
               { t: "40 N", s: "fel", f: "krafterna verkar åt motsatt håll. Då drar man bort den ena från den andra: 20 − 20 = 0 N." },
               { t: "20 N", s: "fel", f: "de två krafterna tar ut varandra. Resultanten blir 0 N." } ] }
    ] },

  { id: "nw-resultant-rakna", kapitel: "newton", avsnitt: ["newton1"], titel: "Räkna ut resultanten",
    typ: "lucktext", nivaer: [1, 2], punkter: ["resultant"],
    ordlista: ["höger", "vänster"],
    varianter: [
      { rubrik: "Lådan dras med 30 N åt höger och 10 N åt vänster.",
        text: "Resultanten är [20] N åt [höger]." },
      { rubrik: "Två barn drar i ett rep. Det ena drar med 150 N åt vänster och det andra med 120 N åt höger.",
        text: "Resultanten är [30] N åt [vänster]." },
      { rubrik: "Två personer skjuter en bil åt höger med 200 N var. Friktionen bromsar med 300 N.",
        text: "Resultanten är [100] N åt [höger]." }
    ] },

  { id: "nw-n1-flerval", kapitel: "newton", avsnitt: ["newton1"], titel: "Tröghetslagen",
    typ: "flerval", nivaer: [1, 2], punkter: ["newton1"],
    varianter: [
      { fraga: "En bil kör i 70 km/h rakt fram och hastigheten ändras aldrig. Vad kan du säga om krafterna på bilen?",
        alt: [ { t: "Resultanten är noll", s: "ratt", f: "motorns kraft framåt är lika stor som friktionen och luftmotståndet bakåt. Därför ändras inte rörelsen." },
               { t: "Kraften framåt är större än kraften bakåt", s: "fel", f: "då skulle bilen öka farten. Bilen har samma hastighet, så resultanten är noll." },
               { t: "Det verkar inga krafter alls på bilen", s: "fel", f: "både motorn, friktionen och luftmotståndet verkar på bilen. De tar ut varandra." } ] },
      { fraga: "En hockeypuck glider på blank is med nästan samma hastighet länge. Varför?",
        alt: [ { t: "Nästan ingen kraft bromsar den, så resultanten är nästan noll", s: "ratt", f: "enligt tröghetslagen fortsätter pucken med samma hastighet när resultanten är noll." },
               { t: "Klubban fortsätter att trycka på den", s: "fel", f: "klubban rör pucken bara i början. Sedan glider den vidare på grund av tröghet." },
               { t: "Isen drar pucken framåt", s: "fel", f: "isen bromsar lite med friktion. Pucken fortsätter för att nästan ingenting bromsar den." } ] }
    ] },

  { id: "nw-n1-sf", kapitel: "newton", avsnitt: ["newton1"], titel: "Första lagen – sant eller falskt",
    typ: "santfalskt", nivaer: [1, 2], punkter: ["newton1", "resultant"],
    varianter: [
      { pst: [["Är resultanten noll kan en kropp röra sig med samma hastighet rakt fram.", true],
              ["En kropp som står still har resultanten noll.", true],
              ["Det behövs en kraft för att en kropp ska fortsätta röra sig med samma hastighet.", false],
              ["Lika stora krafter åt motsatt håll ger resultanten noll.", true],
              ["En bil som kör i jämn fart på en rak väg har en resultant framåt.", false]] }
    ] },

  { id: "nw-n1-forklara", kapitel: "newton", avsnitt: ["newton1"], titel: "Förklara: cyklisten",
    typ: "forklara", nivaer: [2, 3], rullista: [2], punkter: ["newton1", "resultant"],
    varianter: [
      { fraga: "Kim cyklar med samma hastighet rakt fram på en plan väg. Förklara med Newtons första lag varför hastigheten är densamma.",
        begrepp: ["resultant|resultanten", "noll", "friktion|luftmotstånd", "lika stor|lika stora"], valj: ["resultant", "tröghetslagen"], fel: ["acceleration", "vridmoment", "tyngdpunkt"],
        modell: "Kims kraft framåt är **lika stor** som **friktionen** och **luftmotståndet** bakåt. Krafterna tar ut varandra, så **resultanten** är **noll**. Enligt tröghetslagen ändras då inte rörelsen. **Därför** cyklar Kim med samma hastighet." }
    ] },

  /* ---------- Newtons andra lag ---------- */

  { id: "nw-acc-valjflera", kapitel: "newton", avsnitt: ["newton2"], titel: "Vad är acceleration?",
    typ: "valjflera", nivaer: [0, 1], punkter: ["acceleration"],
    varianter: [
      { fraga: "I vilka fall accelererar bilen?",
        ratt: ["Bilen ökar farten", "Bilen bromsar", "Bilen svänger i en kurva"],
        fel: ["Bilen står parkerad", "Bilen kör i 50 km/h rakt fram hela tiden"],
        forklaring: "acceleration betyder att hastigheten ändras. Det gäller när farten ökar, när den minskar och när riktningen ändras." }
    ] },

  { id: "nw-acc-sortera", kapitel: "newton", avsnitt: ["newton2"], titel: "Accelererar eller samma hastighet?",
    typ: "sortera", nivaer: [1, 2], punkter: ["acceleration", "newton1"],
    varianter: [
      { grupper: ["Accelererar", "Samma hastighet rakt fram eller stilla"],
        saker: [["En boll som sparkas iväg", 0], ["En cyklist som bromsar vid ett rödljus", 0], ["En karusell som snurrar", 0], ["Ett äpple som faller från ett träd", 0],
                ["Ett tåg som kör i 100 km/h på rak bana", 1], ["En bok som ligger på ett bord", 1], ["En hiss som åker uppåt med jämn fart", 1]] }
    ] },

  { id: "nw-n2-flerval", kapitel: "newton", avsnitt: ["newton2"], titel: "Accelerationslagen",
    typ: "flerval", nivaer: [1, 2], punkter: ["newton2-kraft"],
    varianter: [
      { fraga: "Du sparkar på en fotboll, först löst och sedan hårt. Vad händer när du sparkar hårt?",
        alt: [ { t: "Bollen får större acceleration", s: "ratt", f: "större kraft ger större acceleration. Bollen får snabbare upp farten." },
               { t: "Bollen får mindre acceleration", s: "fel", f: "det är tvärtom. Större kraft ger större acceleration." },
               { t: "Bollen får samma acceleration", s: "fel", f: "accelerationen beror på kraften. Större kraft ger större acceleration." } ] },
      { fraga: "Två likadana bilar startar. Den ena har en starkare motor. Vilken får upp farten snabbast?",
        alt: [ { t: "Bilen med den starkare motorn", s: "ratt", f: "den starkare motorn ger större kraft. Större kraft ger större acceleration." },
               { t: "Båda får upp farten lika snabbt", s: "fel", f: "bilarna har samma massa men olika stor kraft. Större kraft ger större acceleration." },
               { t: "Bilen med den svagare motorn", s: "fel", f: "mindre kraft ger mindre acceleration. Den starkare motorn vinner." } ] }
    ] },

  { id: "nw-n2-massa-flerval", kapitel: "newton", avsnitt: ["newton2"], titel: "Massa och acceleration",
    typ: "flerval", nivaer: [1, 2], punkter: ["newton2-massa"],
    varianter: [
      { fraga: "Du knuffar en tom och en full kundvagn lika hårt. Vilken får störst acceleration?",
        alt: [ { t: "Den tomma kundvagnen", s: "ratt", f: "den tomma har minst massa. Med samma kraft ger mindre massa större acceleration." },
               { t: "Den fulla kundvagnen", s: "fel", f: "den fulla har större massa. Större massa ger mindre acceleration." },
               { t: "Båda får samma acceleration", s: "fel", f: "kraften är lika stor, men massan är olika. Den lättare vagnen får större acceleration." } ] },
      { fraga: "En personbil och en fullastad lastbil ska komma upp i 50 km/h lika snabbt. Vad behöver lastbilen?",
        alt: [ { t: "En större kraft från motorn", s: "ratt", f: "lastbilen har större massa. För att få samma acceleration behövs en större kraft." },
               { t: "Samma kraft som personbilen", s: "fel", f: "med samma kraft får lastbilen mindre acceleration, eftersom massan är större." },
               { t: "En mindre kraft än personbilen", s: "fel", f: "större massa kräver större kraft för samma acceleration." } ] }
    ] },

  { id: "nw-n2-sf", kapitel: "newton", avsnitt: ["newton2"], titel: "Andra lagen – sant eller falskt",
    typ: "santfalskt", nivaer: [1, 2], punkter: ["newton2-kraft", "newton2-massa", "acceleration"],
    varianter: [
      { pst: [["Större kraft ger större acceleration.", true],
              ["Större massa ger större acceleration med samma kraft.", false],
              ["En bil som bromsar accelererar också, i fysikens mening.", true],
              ["En tung kropp behöver större kraft för att få upp farten lika snabbt som en lätt.", true],
              ["Acceleration betyder bara att farten ökar.", false]] }
    ] },

  { id: "nw-n2-forklara", kapitel: "newton", avsnitt: ["newton2"], titel: "Förklara: lastbilen",
    typ: "forklara", nivaer: [2, 3], rullista: [2], punkter: ["newton2-massa", "newton2-kraft"],
    varianter: [
      { fraga: "Varför behöver en fullastad lastbil en starkare motor än en personbil för att komma upp i fart lika snabbt? Förklara med Newtons andra lag.",
        begrepp: ["massa", "acceleration", "större kraft|starkare"], valj: ["massa", "acceleration"], fel: ["vridmoment", "resultant noll", "tyngdpunkt"],
        modell: "Lastbilen har mycket större **massa** än personbilen. Med samma kraft får en kropp med större massa mindre **acceleration**. **Därför** behövs en **större kraft** från motorn för att lastbilen ska få upp farten lika snabbt." }
    ] },

  { id: "nw-gkraft-flerval", kapitel: "newton", avsnitt: ["newton2"], titel: "G-kraft",
    typ: "flerval", nivaer: [3], punkter: ["acceleration"],
    varianter: [
      { fraga: "En formel 1-förare känner 5 g i en kurva. Vad betyder det?",
        alt: [ { t: "Sätet trycker på föraren med en kraft som är fem gånger förarens tyngd", s: "ratt", f: "g-kraft jämför accelerationen med tyngdkraftens. Vid 5 g är kraften fem gånger så stor som tyngden." },
               { t: "Föraren väger fem gånger mer än vanligt", s: "fel", f: "massan är densamma. Det är kraften från sätet som blir fem gånger så stor som tyngden." },
               { t: "Bilen kör fem gånger fortare än vanligt", s: "fel", f: "g-kraft handlar om acceleration, alltså hur snabbt hastigheten ändras – inte om hur fort bilen kör." } ] },
      { fraga: "Varför trycks du mot sätet när en berg-och-dalbana svänger snabbt?",
        alt: [ { t: "Kroppen har tröghet och vill fortsätta rakt fram", s: "ratt", f: "sätet måste trycka på dig med en stor kraft för att ändra din rörelse. Det är den kraften du känner." },
               { t: "Tyngdkraften blir större i svängen", s: "fel", f: "tyngdkraften är densamma. Du känner sätet som trycker för att ändra din rörelse." },
               { t: "Det finns en kraft som drar dig utåt", s: "fel", f: "kroppen vill fortsätta rakt fram på grund av tröghet. Sätet trycker dig in i svängen." } ] }
    ] },

  /* ---------- Newtons tredje lag ---------- */

  { id: "nw-n3-flerval", kapitel: "newton", avsnitt: ["newton3"], titel: "Verkan och motverkan",
    typ: "flerval", nivaer: [0, 1], punkter: ["newton3"],
    varianter: [
      { fraga: "Du trycker på en vägg med 50 N. Hur stor kraft trycker väggen tillbaka på dig?",
        alt: [ { t: "50 N", s: "ratt", f: "enligt Newtons tredje lag är krafterna alltid lika stora och åt motsatt håll." },
               { t: "0 N", s: "fel", f: "väggen trycker tillbaka. Krafterna är lika stora: 50 N." },
               { t: "Mindre än 50 N, eftersom väggen står still", s: "fel", f: "väggen trycker tillbaka med lika stor kraft. Den står still för att den sitter fast i huset." } ] },
      { fraga: "En raket trycker ut heta gaser bakåt. Vad händer enligt Newtons tredje lag?",
        alt: [ { t: "Gaserna trycker raketen framåt lika mycket", s: "ratt", f: "raketen och gaserna påverkar varandra med lika stora krafter åt motsatt håll." },
               { t: "Luften bakom raketen trycker den framåt", s: "fel", f: "raketen kan röra sig i rymden där det saknas luft. Det är gaserna som trycker tillbaka." },
               { t: "Raketen dras framåt av tyngdkraften", s: "fel", f: "tyngdkraften drar nedåt. Det är gaserna som trycker raketen framåt." } ] }
    ] },

  { id: "nw-n3-olika-flerval", kapitel: "newton", avsnitt: ["newton3"], titel: "Olika kroppar",
    typ: "flerval", nivaer: [2, 3], punkter: ["newton3-olika"],
    varianter: [
      { fraga: "Du kliver från en liten båt upp på bryggan. Du och båten trycker på varandra med lika stora krafter. Ändå rör ni er båda. Varför?",
        alt: [ { t: "Krafterna verkar på olika kroppar – en på dig och en på båten", s: "ratt", f: "krafter tar bara ut varandra när de verkar på samma kropp." },
               { t: "Din kraft är egentligen lite större", s: "fel", f: "krafterna är exakt lika stora. De verkar på olika kroppar och kan därför ge rörelse åt båda." },
               { t: "Vattnet trycker båten bakåt", s: "fel", f: "det är du som trycker båten bakåt. Båten trycker dig framåt lika mycket." } ] },
      { fraga: "Du och båten trycker på varandra lika hårt. Varför glider båten iväg längre än du?",
        alt: [ { t: "Båten har mindre massa och får större acceleration", s: "ratt", f: "krafterna är lika stora. Enligt andra lagen ger mindre massa större acceleration." },
               { t: "Båten får en större kraft än du", s: "fel", f: "enligt tredje lagen är krafterna lika stora. Det som skiljer är massan." },
               { t: "Du har mer tröghet för att du står upp", s: "fel", f: "trögheten beror på massan. Du har större massa än båten, och därför rör du dig mindre." } ] }
    ] },

  { id: "nw-n3-sf", kapitel: "newton", avsnitt: ["newton3"], titel: "Tredje lagen – sant eller falskt",
    typ: "santfalskt", nivaer: [1, 2], punkter: ["newton3", "newton3-olika"],
    varianter: [
      { pst: [["Två kroppar påverkar alltid varandra med lika stora krafter åt motsatt håll.", true],
              ["Krafterna i tredje lagen verkar på samma kropp.", false],
              ["När du går trycker foten marken bakåt och marken trycker foten framåt.", true],
              ["En lastbil som krockar med en bil påverkar bilen med större kraft än bilen påverkar lastbilen.", false],
              ["Krafterna i tredje lagen tar ut varandra.", false]] }
    ] },

  { id: "nw-n3-forklara", kapitel: "newton", avsnitt: ["newton3"], titel: "Förklara: raketen",
    typ: "forklara", nivaer: [2, 3], rullista: [2], punkter: ["newton3", "newton3-olika"],
    varianter: [
      { fraga: "Hur kan en raket röra sig framåt i rymden där det saknas luft att trycka mot? Förklara med Newtons tredje lag.",
        begrepp: ["gaser|gaserna", "bakåt", "framåt", "lika stor|lika mycket"], valj: ["verkan och motverkan"], fel: ["tröghet", "friktion", "vridmoment"],
        modell: "Raketen trycker ut heta **gaser** **bakåt**. Enligt Newtons tredje lag trycker gaserna tillbaka på raketen **lika mycket** **framåt**. Krafterna verkar på olika kroppar. **Därför** rör sig raketen framåt." },
      { fraga: "Du står på en skateboard och trycker på en vägg. Förklara med Newtons tredje lag varför du rullar bakåt.",
        begrepp: ["väggen", "tillbaka", "lika stor|lika mycket", "bakåt"], valj: ["verkan och motverkan"], fel: ["tröghet", "friktion", "vridmoment"],
        modell: "Jag trycker på **väggen**. Väggen trycker **tillbaka** på mig med en **lika stor** kraft åt motsatt håll. Den kraften verkar på mig. **Därför** rullar jag **bakåt**." }
    ] },

  { id: "nw-lagar-dra", kapitel: "newton", avsnitt: ["newton1", "newton2", "newton3"], titel: "Vilken lag?",
    typ: "dra", nivaer: [2, 3], punkter: ["newton1", "newton2-kraft", "newton3"],
    varianter: [
      { rubrik: "Dra varje exempel till rätt lag.",
        par: [["Första lagen – tröghetslagen", "Ett tåg kör i jämn fart rakt fram när motorns kraft är lika stor som friktionen"],
              ["Andra lagen – accelerationslagen", "En hårdare spark ger bollen snabbare fart"],
              ["Tredje lagen – verkan och motverkan", "En simmare trycker vattnet bakåt och glider framåt"]] }
    ] }
]);
