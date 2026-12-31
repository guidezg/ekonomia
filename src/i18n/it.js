// Italian texts, with the same structure as en.js.
export default {
  title: "€konomia – Il gioco della politica monetaria",
  subtitle: "Il gioco della politica monetaria",
  close: "Chiudi",
  cancel: "Annulla",
  continue: "Continua",

  welcome: {
    label: "Benvenuto",
    tagline: "Un gioco di strategia economica",
    intro: "Guida il Consiglio monetario per 8 anni. Decidi il tasso d'interesse, affronta gli shock e mantieni l'inflazione appena sotto il 2%!",
    play: "Gioca",
    newGame: "Nuova partita",
    resume: "Continua ({quarter})"
  },
  loader: {
    title: "Stiamo preparando il tuo mandato",
    text: "Raccogliamo gli ultimi dati dell'area euro…"
  },
  registration: {
    title: "Inizia una nuova presidenza",
    name: "Il tuo nome utente",
    namePlaceholder: "es. Alex",
    nameHint: "Da 3 a 20 caratteri. Tutti possono vederlo nella Hall of Fame, quindi non usare il tuo nome completo.",
    nameError: "Inserisci un nome utente di 3-20 caratteri.",
    difficulty: "Difficoltà",
    start: "Inizia"
  },
  difficulty: {
    easy: { name: "Facile", text: "Gli shock sono rari e lievi, e le stelle d'oro sono più facili da ottenere." },
    medium: { name: "Medio", text: "Uno shock ogni 3-5 trimestri. Tieni d'occhio le previsioni." },
    hard: { name: "Difficile", text: "Shock frequenti e violenti, e limiti severi per ogni stella d'oro." }
  },
  language: { title: "Lingua", button: "Lingua: italiano" },
  soundOff: "Disattiva l'audio",
  soundOn: "Attiva l'audio",

  quarter: "T{quarter} {year}",
  quarterShort: "T{quarter}",
  now: "Ora",
  forecast: "Previsione",
  goldStar: "Stella d'oro",
  noStar: "Nessuna stella",
  player: "{difficulty} · Presidente {name}",
  period: "{quarter} · {current} di {total}",
  timeline: "Cronologia del mandato",
  stability: { deflation: "Rischio deflazione", low: "Troppo bassa", stable: "Stabile", elevated: "Elevata", high: "Troppo alta" },

  tabs: {
    label: "Schermate",
    indicators: "Indicatori",
    team: "Il tuo team",
    teamShort: "Team",
    map: "Mappa",
    press: "Sala stampa",
    pressShort: "Stampa",
    glossary: "Glossario"
  },
  rate: {
    label: "Tasso d'interesse",
    down: "Riduci dello 0,25%",
    up: "Aumenta dello 0,25%",
    confirm: "Conferma il tasso e passa al trimestre successivo"
  },

  indicators: {
    money: "Massa monetaria",
    inflation: "Inflazione",
    production: "Produzione",
    moneyPeriod: "Ultimi 4 trimestri (M3)",
    forecastPeriod: "Previsione a 3 trimestri",
    moneyReference: "Riferimento: 4,5%",
    inflationTarget: "Obiettivo: poco sotto il 2%",
    productionReference: "Potenziale: 2,25%"
  },

  map: {
    data: "Dati dell'area euro",
    rate: "Tasso d'interesse",
    inflation: "Inflazione",
    production: "Produzione",
    moneyGrowth: "Moneta (M3)",
    unemployment: "Disoccupazione",
    target: "Obiettivo 2%",
    tryShock: "Prova uno shock:",
    tryShockHint: "Conferma il tasso attuale e passa a un trimestre con questo shock"
  },
  shockButtons: { stock_crash: "Crollo", stock_rally: "Rialzo", floods: "Alluvione", winter_weather: "Gelo", oil_surge: "Petrolio" },
  shocks: {
    stock_crash: {
      title: "Crollo della Borsa",
      headline: "Giornata di panico: le azioni precipitano",
      text: "I prezzi delle azioni sono crollati. Imprese e famiglie, preoccupate, spendono meno e frenano la crescita e l'inflazione."
    },
    stock_rally: {
      title: "Rally della Borsa",
      headline: "Mercati ai massimi storici",
      text: "Le azioni volano. Gli investitori si sentono ricchi, le imprese si espandono e sia la crescita sia i prezzi accelerano."
    },
    floods: {
      title: "Alluvioni",
      headline: "Fiumi in piena dopo giorni di pioggia",
      text: "L'acqua ha interrotto le strade e rovinato i raccolti. L'economia produce meno e il cibo costa di più."
    },
    winter_weather: {
      title: "Ondata di gelo",
      headline: "Ghiaccio e neve paralizzano il continente",
      text: "Cantieri e ferrovie sono fermi, mentre le bollette del riscaldamento salgono. La crescita rallenta e i prezzi aumentano."
    },
    oil_surge: {
      title: "Impennata del petrolio",
      headline: "Il petrolio schizza alle stelle: stangata sui carburanti",
      text: "I costi dell'energia sono balzati in alto. Produrre e trasportare costa di più: l'inflazione sale e la crescita si indebolisce."
    },
    global_boom: {
      title: "Boom delle esportazioni",
      headline: "Il mondo va pazzo per i prodotti europei",
      text: "Dall'estero arrivano ordini a raffica. Le fabbriche lavorano a pieno ritmo e i prezzi iniziano a seguirle."
    },
    confidence_slump: {
      title: "Crollo della fiducia",
      headline: "I consumatori stringono la cinghia",
      text: "Le famiglie risparmiano di più e rimandano le grandi spese. La domanda debole frena la crescita e i prezzi."
    }
  },

  team: {
    title: "I tuoi consiglieri",
    intro: "Seleziona un consigliere per sentire la sua opinione.",
    scene: "I tuoi cinque consiglieri al tavolo del consiglio",
    previous: "Indietro",
    next: "Avanti",
    done: "Fine",
    advice: "Consiglio:"
  },
  advisors: {
    growth: {
      name: "Lukas Weber",
      role: "Analista della crescita",
      metric: "Crescita della produzione",
      body: "Crescita della produzione: {value}. Fabbriche e costruttori chiedono prestiti per investire, quindi risentono di ogni variazione del tasso: se scende ripartono, se sale rallentano.",
      low: { headline: "Le fabbriche si stanno fermando!", advice: "Taglia il tasso dello 0,25% o dello 0,50% per aiutare le imprese a investire di nuovo." },
      high: { headline: "L'economia si sta surriscaldando!", advice: "Alza un po' il tasso adesso, prima che il boom arrivi ai cartellini dei prezzi." },
      ok: { headline: "Gli affari vanno a gonfie vele.", advice: "La crescita è sana. Cambia il tasso solo se lo richiede l'inflazione." }
    },
    inflation: {
      name: "Dott.ssa Sofia Mendez",
      role: "Esperta di inflazione",
      metric: "Inflazione",
      body: "Inflazione: {value}. La vogliamo appena sotto il 2%. Attenzione all'energia e ai salari: quando spingono in alto i prezzi, servono diversi trimestri per calmarli.",
      low: { headline: "I prezzi sono quasi fermi!", advice: "Valuta un taglio del tasso per riportare l'inflazione verso l'obiettivo." },
      high: { headline: "I prezzi salgono troppo in fretta!", advice: "Alza presto il tasso per raffreddare la spesa." },
      ok: { headline: "I prezzi sono sulla strada giusta.", advice: "Mantieni la rotta e controlla le previsioni ogni trimestre." }
    },
    money: {
      name: "Prof. Hans Becker",
      role: "Specialista della moneta",
      metric: "Crescita della moneta (M3)",
      body: "Crescita della massa monetaria: {value}. Il nostro riferimento è il 4,5%. Quando circola molto più denaro, di solito i prezzi salgono qualche trimestre dopo.",
      high: { headline: "C'è troppo denaro in giro!", advice: "Alza il tasso per prudenza, prima che tutto quel denaro arrivi nei negozi." },
      ok: { headline: "La moneta cresce in modo regolare.", advice: "Moneta e credito non ci danno motivo di intervenire ora." }
    },
    employment: {
      name: "Marc Laurent",
      role: "Consigliere per lavoro e consumi",
      metric: "Disoccupazione",
      body: "Disoccupazione: {value}. La stabilità dei prezzi viene prima di tutto, ma ogni decisione sul tasso tocca anche i posti di lavoro: se la crescita si ferma, arrivano i licenziamenti.",
      high: { headline: "Troppe persone sono senza lavoro.", advice: "Evita rialzi bruschi del tasso e lascia all'economia lo spazio per riprendersi." },
      ok: { headline: "Il mercato del lavoro tiene bene.", advice: "Mantieni una crescita costante e il lavoro non mancherà." }
    },
    chief: {
      name: "Elena Vance",
      role: "Responsabile della strategia",
      metric: "Inflazione",
      body: "Io metto insieme i consigli di tutti. Ricorda che le tue decisioni agiscono in ritardo: guarda dove sta andando l'economia, non dove si trova oggi.",
      off: { headline: "Abbiamo del lavoro da fare.", advice: "Guarda la previsione a 3 trimestri prima di confermare il prossimo tasso." },
      ok: { headline: "Siamo esattamente dove vogliamo essere!", advice: "Piccoli passi costanti ci terranno qui." }
    }
  },

  press: {
    more: "Leggi l'articolo completo",
    close: "Chiudi il giornale",
    lag: "I membri del Consiglio monetario hanno ricordato che le variazioni del tasso agiscono solo dopo diversi trimestri. Con l'ultima decisione, che lascia il tasso d'interesse a quota {rate}, il consiglio punta a prezzi stabili nel lungo periodo."
  },
  rateDecision: { raised: "alzato a quota {rate}", cut: "tagliato a quota {rate}", held: "mantenuto a quota {rate}" },
  newspapers: {
    gazette: {
      name: "La Gazzetta Finanziaria",
      high: "I prezzi salgono: il consiglio è in allerta",
      ok: "Un trimestre tranquillo sui mercati",
      shock: "{headline}",
      subhead: "Il tasso d'interesse è stato {decision}, mentre gli analisti studiano gli ultimi dati sulla crescita.",
      body: "Il Consiglio monetario si è riunito oggi per discutere di come mantenere stabili i prezzi. Gli investitori hanno accolto la notizia con calma e i mercati obbligazionari dell'area euro si sono mossi appena.",
      body2: "Gli economisti ricordano ai lettori che la decisione di oggi è come la virata di una grande nave: banche, imprese e consumatori ne sentiranno gli effetti solo nei prossimi trimestri."
    },
    herald: {
      name: "L'Araldo Europeo",
      high: "Le fabbriche dell'area euro girano a pieno ritmo",
      ok: "I consumatori sostengono l'economia",
      shock: "Speciale: {shock}",
      subhead: "Disoccupazione: {unemployment}. Inflazione: {inflation}.",
      body: "I nuovi dati mostrano come stanno imprese e famiglie in questo trimestre. Gli esportatori segnalano ordini solidi, mentre le piccole imprese tengono d'occhio il costo dei prestiti.",
      body2: "Il mercato del lavoro cambia da una regione all'altra. In alcune città le aziende faticano a trovare personale, mentre altre aspettano ancora nuovi posti di lavoro."
    },
    ledger: {
      name: "Il Corriere del Mattino",
      low: "Sempre più voci chiedono un taglio del tasso",
      ok: "Il consiglio punta alla stabilità dei prezzi",
      shock: "Che cosa cambia per te: {shock}",
      subhead: "Il Consiglio monetario promette di restare vigile e di guardare oltre i prossimi mesi.",
      body: "Nella conferenza stampa dopo la decisione, i membri del consiglio hanno ribadito l'obiettivo: un'inflazione appena sotto il 2%, perché famiglie e imprese possano fare progetti.",
      body2: "Ora tutti aspettano i prossimi dati su prezzi, salari e credito. Mostreranno se il tasso d'interesse è destinato a cambiare di nuovo."
    }
  },

  glossary: {
    search: "Cerca nel glossario",
    empty: "Nessuna voce trovata.",
    tip: "Suggerimento:",
    articles: {
      price_stability: {
        title: "Stabilità dei prezzi",
        category: "Il tuo obiettivo",
        text: "I prezzi sono stabili quando aumentano solo lentamente. In questo gioco significa un'inflazione media appena sotto il 2%. Così le persone possono fidarsi del valore del denaro e fare progetti, e l'economia resta a distanza di sicurezza da un calo dei prezzi.",
        tip: "Una media vicina all'1,9% porta il maggior numero di stelle d'oro."
      },
      interest_rate: {
        title: "Tasso d'interesse",
        category: "Politica monetaria",
        text: "Il tasso d'interesse è il tuo strumento principale. Stabilisce il costo dei prestiti per le banche e, di conseguenza, per tutti gli altri. Un tasso più alto rende cari i prestiti e frena la spesa. Un tasso più basso fa il contrario.",
        tip: "I piccoli passi sono più facili da correggere di quelli grandi."
      },
      inflation: {
        title: "Inflazione",
        category: "Indicatore",
        text: "L'inflazione dice quanto è diventata più cara la vita nel giro di un anno. Sale quando le persone vogliono comprare più di quanto l'economia riesca a produrre, o quando beni importanti come l'energia costano di più. Quando scende sotto lo zero si parla di deflazione.",
        tip: "L'area colorata nella previsione mostra quanto l'inflazione potrebbe allontanarsi."
      },
      production: {
        title: "Crescita della produzione (PIL)",
        category: "Indicatore",
        text: "Il prodotto interno lordo, o PIL, è il valore di tutto ciò che un'economia produce. Quando cresce, le imprese assumono e i salari aumentano. Quando cresce più di quanto l'economia possa sostenere, salgono anche i prezzi.",
        tip: "La produzione è la prima a reagire alle tue decisioni. L'inflazione arriva dopo."
      },
      money: {
        title: "Crescita della moneta (M3)",
        category: "Indicatore",
        text: "M3 è una misura ampia della moneta. Comprende i contanti, i depositi bancari e altri risparmi che si possono trasformare in fretta in contanti. Gli economisti la osservano perché una crescita rapida può essere un primo segnale di inflazione.",
        tip: "Se la crescita supera di molto il 4,5%, guarda due volte la previsione."
      },
      time_lags: {
        title: "Effetti ritardati",
        category: "Politica monetaria",
        text: "Le tue decisioni hanno bisogno di tempo. Prima le banche adeguano i prestiti, poi imprese e famiglie cambiano i loro piani, e solo allora reagiscono i prezzi. Servono diversi trimestri per vedere l'effetto completo.",
        tip: "Dai a una decisione il tempo di agire prima di cambiare rotta."
      },
      unemployment: {
        title: "Disoccupazione",
        category: "Indicatore",
        text: "Il tasso di disoccupazione è la quota di persone che cercano un lavoro ma non lo trovano. Sale durante una recessione e scende lentamente quando l'economia si riprende.",
        tip: "Una disoccupazione alta alla fine del mandato ti fa perdere punti."
      },
      council: {
        title: "Consiglio monetario",
        category: "Il tuo team",
        text: "Il Consiglio monetario è l'istituzione immaginaria che guidi in questo gioco. I suoi membri osservano l'economia da punti di vista diversi: crescita, prezzi, moneta e lavoro. La decisione finale spetta a te.",
        tip: "I consiglieri non sono sempre d'accordo. Ascoltane più di uno."
      },
      shocks: {
        title: "Shock economici",
        category: "Eventi",
        text: "Uno shock è un evento improvviso che nessuno può prevedere, come un crollo della Borsa o un'alluvione. Alcuni shock spingono crescita e inflazione nella stessa direzione. Altri, come un'impennata del petrolio, frenano la crescita e allo stesso tempo fanno salire i prezzi.",
        tip: "La maggior parte degli shock si esaurisce da sola: non reagire in modo eccessivo."
      }
    }
  },

  menu: {
    title: "Menu",
    newGame: "Nuova partita",
    hallOfFame: "Hall of Fame",
    share: "Condividi il punteggio",
    help: "Come si gioca",
    language: "Lingua",
    about: "Informazioni"
  },
  newGame: {
    title: "Nuova partita",
    text: "Vuoi iniziare un nuovo mandato? Perderai i progressi della partita in corso.",
    confirm: "Inizia una nuova partita"
  },
  help: {
    goal: "<strong>Obiettivo:</strong> Presiedi il Consiglio monetario per 8 anni, cioè 32 trimestri. Mantieni l'inflazione appena sotto il 2%.",
    rate: "<strong>Tasso d'interesse:</strong> Usa il cursore o i pulsanti accanto al tasso, oppure seleziona il tasso per scriverlo. Premi OK per passare al trimestre successivo.",
    lags: "<strong>Effetti ritardati:</strong> Le tue decisioni agiscono dopo diversi trimestri, quindi gioca d'anticipo.",
    advice: "<strong>Consigli:</strong> Il tuo team e i giornali ti raccontano che cosa succede.",
    stars: "<strong>Stelle d'oro:</strong> Ogni anno viene valutato. Se l'inflazione è rimasta stabile e vicina all'obiettivo, ottieni una stella.",
    saving: "La partita viene salvata dopo ogni trimestre: puoi fermarti quando vuoi e continuare più tardi."
  },
  about: {
    text: "€konomia è un gioco di guidezg. Il Consiglio monetario, i consiglieri e i giornali sono immaginari.",
    license: "Il codice è disponibile con licenza MIT su {link}.",
    fonts: "Caratteri: Fira Sans e Gelasio, con licenza SIL Open Font License 1.1.",
    map: "Dati della mappa: Natural Earth.",
    version: "Versione {version}"
  },

  hallOfFame: {
    title: "Hall of Fame",
    rank: "#",
    player: "Presidente",
    stars: "Stelle",
    score: "Punti",
    you: "(tu)",
    average: "Inflazione media {value}",
    loading: "Caricamento dei punteggi…",
    empty: "Ancora nessun punteggio. Puoi essere il primo!",
    offline: "Al momento la Hall of Fame condivisa non è raggiungibile. Questi sono i punteggi salvati su questo dispositivo. Verranno aggiunti automaticamente."
  },

  share: {
    title: "Condividi il punteggio",
    text: "Testo da condividere",
    share: "Condividi…",
    copy: "Copia",
    copied: "Copiato",
    manual: "Seleziona e copia",
    finished: "€konomia ({difficulty}): {rank}\nStelle d'oro: {stars} / {total}\nPunti: {score}\nInflazione media: {inflation} (variazione: {variation})",
    inProgress: "€konomia ({difficulty}): in carica, {quarter}\nStelle d'oro finora: {stars} / {total}\nInflazione attuale: {inflation}"
  },

  variation: { veryLow: "molto bassa", low: "bassa", moderate: "moderata", high: "alta" },
  review: {
    title: "Bilancio del {year} (anno {number})",
    starEarned: "Hai ottenuto una stella d'oro",
    starMissed: "Nessuna stella d'oro quest'anno",
    averageInflation: "Inflazione media",
    variation: "Variazione",
    verdicts: {
      excellent: { title: "Straordinario!", text: "L'inflazione è rimasta esattamente dove la volevi e si è mossa appena per tutto l'anno. Meglio di così è difficile." },
      good: { title: "Ottimo lavoro!", text: "L'inflazione è rimasta vicina all'obiettivo senza grandi oscillazioni. Meriti una stella d'oro." },
      unsteady: { title: "Un anno movimentato", text: "La media andava bene, ma l'inflazione ha oscillato troppo. Procedi a piccoli passi e usa la previsione per agire in anticipo." },
      deflation: { title: "I prezzi stanno scendendo!", text: "Quest'anno in media i prezzi sono calati. Ora i consumatori aspettano prezzi ancora più bassi e le imprese ne soffrono. Taglia in fretta il tasso." },
      tooLow: { title: "Inflazione troppo bassa", text: "L'inflazione è rimasta troppo al di sotto del 2%. Un tasso d'interesse un po' più basso la farebbe risalire." },
      tooHigh: { title: "Inflazione troppo alta", text: "Quest'anno i prezzi sono saliti troppo in fretta. Alza il tasso appena la previsione punta verso l'alto, non solo quando i prezzi sono già balzati." }
    }
  },
  result: {
    title: "Il tuo mandato è finito",
    stars: "{stars} / {total} stelle d'oro",
    score: "Punti: {score}",
    heading: "Grazie, Presidente {name}!",
    averageProduction: "Produzione media",
    unemployment: "Disoccupazione finale",
    again: "Gioca ancora",
    share: "Condividi",
    ranks: {
      grandMaster: { title: "Custode dell'euro", text: "Otto anni turbolenti, e i prezzi quasi non se ne sono accorti. I futuri presidenti studieranno il tuo mandato." },
      steadyHand: { title: "Mano ferma", text: "Hai mantenuto stabili i prezzi quasi ogni anno, anche quando gli shock arrivavano uno dopo l'altro. Notevole!" },
      prudent: { title: "Capitano prudente", text: "Hai superato diverse tempeste. Con un po' più di anticipo, l'inflazione resterà in rotta più spesso." },
      apprentice: { title: "Presidente apprendista", text: "Guidare un'unione monetaria è difficile. Rileggi la voce sugli effetti ritardati nel glossario e riprova!" }
    }
  }
};
