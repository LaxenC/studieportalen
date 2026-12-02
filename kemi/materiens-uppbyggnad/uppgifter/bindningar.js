/* =====================================================================
   UPPGIFTER – Kemiska bindningar (åk 8–9)
   Avsnitt: kovalent, joner, jonforeningar
   ===================================================================== */
Portal.uppgifter([

  /* ---------- Fullt yttersta skal ---------- */

  { id: "bi-adelgas-flerval", kapitel: "bindningar", avsnitt: ["kovalent"], titel: "Varför bildas bindningar?",
    typ: "flerval", nivaer: [0, 1], punkter: ["adelgasstruktur"],
    varianter: [
      { fraga: "Varför bildar atomer kemiska bindningar?",
        alt: [ { t: "För att få ett fullt yttersta skal", s: "ratt", f: "med ett fullt yttersta skal – ädelgasstruktur – blir atomen stabil." },
               { t: "För att få fler protoner", s: "fel", f: "antalet protoner ändras aldrig vid kemiska reaktioner. Det handlar om elektronerna." },
               { t: "För att bli tyngre", s: "fel", f: "det handlar om att få ett fullt yttersta skal med elektroner." } ] },
      { fraga: "Vad menas med ädelgasstruktur?",
        alt: [ { t: "Att atomen har 8 elektroner i sitt yttersta skal", s: "ratt", f: "som ädelgaserna – i K-skalet räcker det med 2." },
               { t: "Att atomen är en gas", s: "fel", f: "ädelgasstruktur handlar om det yttersta elektronskalet, inte om ämnet är en gas." },
               { t: "Att atomen har lika många protoner som neutroner", s: "fel", f: "ädelgasstruktur handlar om elektronerna i det yttersta skalet." } ] }
    ] },

  { id: "bi-tva-satt-sortera", kapitel: "bindningar", avsnitt: ["kovalent", "jonforeningar"], titel: "Dela eller ge?",
    typ: "sortera", nivaer: [1, 2], punkter: ["adelgasstruktur", "kovalent", "jonbindning"],
    varianter: [
      { grupper: ["Delar elektroner (molekyl)", "Ger och tar elektroner (joner)"],
        saker: [["Vatten, H₂O", 0], ["Syrgas, O₂", 0], ["Koldioxid, CO₂", 0], ["Vätgas, H₂", 0],
                ["Natriumklorid, NaCl", 1], ["Magnesiumoxid, MgO", 1], ["Kaliumklorid, KCl", 1]] }
    ] },

  /* ---------- Bildning av molekyler ---------- */

  { id: "bi-kovalent-sf", kapitel: "bindningar", avsnitt: ["kovalent"], titel: "Elektronparbindning – sant eller falskt",
    typ: "santfalskt", nivaer: [0, 1], punkter: ["kovalent"],
    varianter: [
      { pst: [["I en elektronparbindning delar två atomer elektroner.", true],
              ["Elektronparbindningar bildas mellan en metall och en ickemetall.", false],
              ["Det delade elektronparet räknas till båda atomerna.", true],
              ["Elektronparbindning kallas också kovalent bindning.", true],
              ["I en vätemolekyl har varje väteatom 4 elektroner.", false]] }
    ] },

  { id: "bi-bindningar-luck", kapitel: "bindningar", avsnitt: ["kovalent"], titel: "Hur många bindningar?",
    typ: "lucktext", nivaer: [1, 2], punkter: ["kovalent"],
    varianter: [
      { rubrik: "Hur många bindningar bildar atomen?",
        text: "Syre har 6 valenselektroner. Det saknas [2] för ett fullt skal, så syre bildar [2] bindningar.\nKol har 4 valenselektroner. Det saknas [4], så kol bildar [4] bindningar." },
      { rubrik: "Hur många bindningar bildar atomen?",
        text: "Kväve har 5 valenselektroner. Det saknas [3] för ett fullt skal, så kväve bildar [3] bindningar.\nVäte har 1 elektron. Det saknas [1], så väte bildar [1] bindning." }
    ] },

  { id: "bi-vatten-flerval", kapitel: "bindningar", avsnitt: ["kovalent"], titel: "Vattenmolekylen",
    typ: "flerval", nivaer: [1, 2], punkter: ["kovalent"],
    varianter: [
      { bild: "![En vattenmolekyl](bilder/vatten-skal.svg)",
        fraga: "Hur många elektroner har syret i sitt yttersta skal i vattenmolekylen?",
        alt: [ { t: "8", s: "ratt", f: "6 egna valenselektroner plus en elektron från varje väteatom i de delade paren." },
               { t: "6", s: "fel", f: "syret har 6 egna valenselektroner, men de delade elektronerna från vätet räknas också." },
               { t: "10", s: "fel", f: "det yttersta skalet rymmer högst 8 elektroner." } ] }
    ] },

  { id: "bi-h2-forklara", kapitel: "bindningar", avsnitt: ["kovalent"], titel: "Förklara: vätemolekylen",
    typ: "forklara", nivaer: [2, 3], rullista: [2], punkter: ["kovalent", "adelgasstruktur"],
    varianter: [
      { bild: "![Två väteatomer bildar en vätemolekyl](bilder/kovalent-h2.svg)",
        fraga: "Förklara hur två väteatomer kan bilda en molekyl. Varför sitter de ihop?",
        begrepp: ["elektronpar", "dela", "fullt skal"],
        modell: "Varje väteatom har 1 elektron, men K-skalet rymmer 2. Väteatomerna **delar** sina elektroner, så att de bildar ett **elektronpar**. Elektronparet räknas till båda atomerna. **Därför** har båda ett **fullt skal**, och atomerna sitter ihop i en molekyl." }
    ] },

  /* ---------- Bildning av joner ---------- */

  { id: "bi-jon-sortera", kapitel: "bindningar", avsnitt: ["joner"], titel: "Positiv eller negativ jon?",
    typ: "sortera", nivaer: [0, 1], punkter: ["jon-grupp"],
    varianter: [
      { grupper: ["Blir positiv jon", "Blir negativ jon"],
        saker: [["Natrium (Na)", 0], ["Magnesium (Mg)", 0], ["Kalium (K)", 0], ["Kalcium (Ca)", 0],
                ["Klor (Cl)", 1], ["Syre (O)", 1], ["Fluor (F)", 1]] },
      { grupper: ["Blir positiv jon", "Blir negativ jon", "Bildar ingen jon"],
        saker: [["Litium (Li), grupp 1", 0], ["Aluminium (Al), grupp 13", 0], ["Kalcium (Ca), grupp 2", 0],
                ["Svavel (S), grupp 16", 1], ["Brom (Br), grupp 17", 1],
                ["Neon (Ne), grupp 18", 2], ["Argon (Ar), grupp 18", 2]] }
    ] },

  { id: "bi-jon-flerval", kapitel: "bindningar", avsnitt: ["joner"], titel: "Vad händer med atomen?",
    typ: "flerval", nivaer: [1, 2], punkter: ["jon-bildning", "jon-laddning", "jon-grupp"],
    varianter: [
      { bild: "![Natrium blir en jon](bilder/natrium-jon.svg)",
        fraga: "Varför blir natriumjonen positivt laddad?",
        alt: [ { t: "Den har lämnat ifrån sig en elektron och har fler protoner än elektroner", s: "ratt", f: "11 protoner (+) och 10 elektroner (−) ger laddningen +1." },
               { t: "Den har tagit upp en proton", s: "fel", f: "antalet protoner ändras inte. Det är en elektron som har lämnat atomen." },
               { t: "Den har tagit upp en elektron", s: "fel", f: "en elektron är negativ. Natrium har lämnat ifrån sig en elektron." } ] },
      { fraga: "Klor har 7 valenselektroner. Vilken jon bildar klor?",
        alt: [ { t: "Cl⁻", s: "ratt", f: "klor tar upp 1 elektron och får ett fullt skal. En extra elektron ger laddningen −1." },
               { t: "Cl⁺", s: "fel", f: "klor tar upp en elektron. Då blir jonen negativ." },
               { t: "Cl⁷⁺", s: "fel", f: "det är mycket lättare att ta upp 1 elektron än att lämna 7." } ] },
      { fraga: "Magnesium står i grupp 2. Vilken jon bildar magnesium?",
        alt: [ { t: "Mg²⁺", s: "ratt", f: "magnesium har 2 valenselektroner och lämnar ifrån sig båda." },
               { t: "Mg²⁻", s: "fel", f: "magnesium är en metall och lämnar ifrån sig elektroner. Då blir jonen positiv." },
               { t: "Mg⁺", s: "fel", f: "magnesium har 2 valenselektroner och lämnar båda. Laddningen blir 2+." } ] }
    ] },

  { id: "bi-jon-grupp-dra", kapitel: "bindningar", avsnitt: ["joner"], titel: "Grupp och jon",
    typ: "dra", nivaer: [1, 2], punkter: ["jon-grupp", "jon-bildning"],
    varianter: [
      { rubrik: "Dra varje grupp till den jon som ämnena i gruppen bildar.",
        par: [["Grupp 1", "Lämnar 1 elektron, till exempel Na⁺"],
              ["Grupp 2", "Lämnar 2 elektroner, till exempel Mg²⁺"],
              ["Grupp 16", "Tar upp 2 elektroner, till exempel O²⁻"],
              ["Grupp 17", "Tar upp 1 elektron, till exempel Cl⁻"],
              ["Grupp 18", "Bildar ingen jon"]] }
    ] },

  { id: "bi-jon-luck", kapitel: "bindningar", avsnitt: ["joner"], titel: "Räkna på joner",
    typ: "lucktext", nivaer: [1, 2], punkter: ["jon-laddning"],
    varianter: [
      { rubrik: "Hur många protoner och elektroner har jonen?",
        text: "Natriumjonen Na⁺ har 11 protoner och [10] elektroner.\nKloridjonen Cl⁻ har 17 protoner och [18] elektroner." },
      { rubrik: "Hur många protoner och elektroner har jonen?",
        text: "Magnesiumjonen Mg²⁺ har 12 protoner och [10] elektroner.\nOxidjonen O²⁻ har 8 protoner och [10] elektroner." }
    ] },

  { id: "bi-natrium-forklara", kapitel: "bindningar", avsnitt: ["joner"], titel: "Förklara: natriumjonen",
    typ: "forklara", nivaer: [2, 3], rullista: [2], punkter: ["jon-bildning", "jon-laddning"],
    varianter: [
      { fraga: "Förklara varför natrium bildar en positiv jon och klor en negativ jon.",
        begrepp: ["valenselektron", "lämnar", "tar upp", "fullt skal"],
        modell: "Natrium har bara 1 **valenselektron**. Det skulle behöva 7 till, så det är lättare att **lämna** ifrån sig den enda. Då har natrium fler protoner än elektroner och blir positivt, Na⁺. Klor har 7 valenselektroner och **tar upp** 1 elektron. Då har klor fler elektroner än protoner och blir negativt, Cl⁻. Båda får ett **fullt skal**." }
    ] },

  /* ---------- Jonföreningar ---------- */

  { id: "bi-jonforening-sf", kapitel: "bindningar", avsnitt: ["jonforeningar"], titel: "Jonföreningar – sant eller falskt",
    typ: "santfalskt", nivaer: [0, 1], punkter: ["jonbindning", "jonforening"],
    varianter: [
      { pst: [["I en jonbindning dras positiva och negativa joner till varandra.", true],
              ["Natriumklorid är en jonförening.", true],
              ["Jonföreningar har låga smältpunkter.", false],
              ["En saltkristall leder ström bra när den är torr.", false],
              ["Saltvatten leder ström, eftersom jonerna kan röra sig.", true]] }
    ] },

  { id: "bi-jonbindning-flerval", kapitel: "bindningar", avsnitt: ["jonforeningar"], titel: "Jonbindning",
    typ: "flerval", nivaer: [1, 2], punkter: ["jonbindning", "jonforening"],
    varianter: [
      { bild: "![Natrium ger en elektron till klor](bilder/jonbindning.svg)",
        fraga: "Vad håller ihop natriumjonen och kloridjonen?",
        alt: [ { t: "Att de har motsatta laddningar och dras till varandra", s: "ratt", f: "plus och minus dras till varandra – det kallas jonbindning." },
               { t: "Att de delar ett elektronpar", s: "fel", f: "det är en elektronparbindning. Här har natrium gett sin elektron till klor." },
               { t: "Att de har lika många protoner", s: "fel", f: "natrium har 11 protoner och klor 17. Det är laddningarna som håller ihop dem." } ] },
      { fraga: "Vilket ämne är troligen en jonförening?",
        alt: [ { t: "Kaliumbromid, KBr", s: "ratt", f: "kalium är en metall och brom en ickemetall. Då bildas joner." },
               { t: "Metan, CH₄", s: "fel", f: "kol och väte är båda ickemetaller. De delar elektroner och bildar molekyler." },
               { t: "Kvävgas, N₂", s: "fel", f: "två kväveatomer delar elektroner och bildar en molekyl." } ] }
    ] },

  { id: "bi-saltvatten-forklara", kapitel: "bindningar", avsnitt: ["jonforeningar"], titel: "Förklara: saltvatten och ström",
    typ: "forklara", nivaer: [2, 3], rullista: [2], punkter: ["jonforening"],
    varianter: [
      { fraga: "En torr saltkristall leder ström dåligt, men saltvatten leder ström bra. Förklara varför.",
        begrepp: ["joner", "laddade", "röra sig"],
        modell: "Salt består av **joner**, som är **laddade**. I en torr kristall sitter jonerna fast i ett mönster och kan inte **röra sig**. När saltet löser sig i vatten släpper jonerna från varandra och kan röra sig fritt. **Därför** leder saltvatten ström." }
    ] }

]);
