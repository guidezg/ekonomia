// American English texts. {name} marks a value that the game fills in.
export default {
  title: "€konomia – The Monetary Policy Game",
  subtitle: "The Monetary Policy Game",
  close: "Close",
  cancel: "Cancel",
  continue: "Continue",

  welcome: {
    label: "Welcome",
    tagline: "An economic strategy game",
    intro: "Lead the Monetary Council for 8 years. Set the interest rate, weather the shocks and keep inflation just below 2%!",
    play: "Play",
    newGame: "New game",
    resume: "Continue ({quarter})"
  },
  loader: {
    title: "Preparing your term",
    text: "Gathering the latest figures from the euro area…"
  },
  registration: {
    title: "A new president takes office",
    name: "Your username",
    namePlaceholder: "e.g. Alex",
    nameHint: "3 to 20 characters. Everyone can see it in the Hall of Fame, so don't use your full name.",
    nameError: "Please enter a username with 3 to 20 characters.",
    difficulty: "Difficulty",
    start: "Start"
  },
  difficulty: {
    easy: { name: "Easy", text: "Shocks are rare and mild, and Gold Stars are easier to earn." },
    medium: { name: "Medium", text: "A shock every 3 to 5 quarters. Keep a close eye on the forecast." },
    hard: { name: "Hard", text: "Frequent, violent shocks and strict limits for every Gold Star." }
  },
  language: { title: "Language", button: "Language: English" },
  soundOff: "Turn sound off",
  soundOn: "Turn sound on",

  quarter: "{year} Q{quarter}",
  quarterShort: "Q{quarter}",
  now: "Now",
  forecast: "Forecast",
  goldStar: "Gold Star",
  noStar: "No star",
  player: "{difficulty} · President {name}",
  period: "{quarter} · {current} of {total}",
  timeline: "Timeline of your term",
  stability: { deflation: "Deflation risk", low: "Too low", stable: "Stable", elevated: "Elevated", high: "Too high" },

  tabs: {
    label: "Views",
    indicators: "Indicators",
    team: "Your Team",
    teamShort: "Team",
    map: "Map",
    press: "Press Room",
    pressShort: "Press",
    glossary: "Glossary"
  },
  rate: {
    label: "Interest rate",
    down: "Decrease by 0.25%",
    up: "Increase by 0.25%",
    confirm: "Confirm the rate and move on to the next quarter"
  },

  indicators: {
    money: "Money growth",
    inflation: "Inflation",
    production: "Production",
    moneyPeriod: "Past 4 quarters (M3)",
    forecastPeriod: "3-quarter forecast",
    moneyReference: "Reference: 4.5%",
    inflationTarget: "Target: just below 2%",
    productionReference: "Potential: 2.25%"
  },

  map: {
    data: "Euro area data",
    rate: "Interest rate",
    inflation: "Inflation",
    production: "Production",
    moneyGrowth: "Money (M3)",
    unemployment: "Unemployment",
    target: "2% target",
    tryShock: "Try a shock:",
    tryShockHint: "Confirms the current rate and moves on to a quarter with this shock"
  },
  shockButtons: { stock_crash: "Crash", stock_rally: "Rally", floods: "Flood", winter_weather: "Freeze", oil_surge: "Oil" },
  shocks: {
    stock_crash: {
      title: "Stock Market Crash",
      headline: "Shares Tumble in a Day of Panic",
      text: "Stock prices have collapsed. Worried companies and families are spending less, which drags down growth and inflation."
    },
    stock_rally: {
      title: "Stock Market Rally",
      headline: "Markets Hit Record Highs",
      text: "Share prices are soaring. Investors feel rich, companies expand, and both growth and prices are picking up speed."
    },
    floods: {
      title: "Floods",
      headline: "Rivers Burst Their Banks After Days of Rain",
      text: "Water has cut off roads and ruined harvests. The economy is producing less, and food is getting more expensive."
    },
    winter_weather: {
      title: "Deep Freeze",
      headline: "Ice and Snow Bring the Continent to a Halt",
      text: "Construction sites and railroads are at a standstill, while heating bills climb. Growth slows and prices rise."
    },
    oil_surge: {
      title: "Oil Price Spike",
      headline: "Oil Prices Jump, and Drivers Feel the Pinch",
      text: "Energy costs have shot up. Everything that is made or moved costs more, so inflation rises while growth weakens."
    },
    global_boom: {
      title: "Global Export Boom",
      headline: "The World Can't Get Enough of European Goods",
      text: "Orders are pouring in from abroad. Factories are running at full speed, and prices are starting to follow."
    },
    confidence_slump: {
      title: "Confidence Slump",
      headline: "Shoppers Put Their Wallets Away",
      text: "Families are saving more and postponing big purchases. Weak demand is holding back growth and prices."
    }
  },

  team: {
    title: "Your advisors",
    intro: "Select an advisor to hear what they think.",
    scene: "Your five advisors at the council table",
    previous: "Previous",
    next: "Next",
    done: "Done",
    advice: "Advice:"
  },
  advisors: {
    growth: {
      name: "Lukas Weber",
      role: "Growth Analyst",
      metric: "Production growth",
      body: "Production is growing by {value}. Factories and builders borrow to invest, so they notice every change in the interest rate: a lower rate gets them going, a higher rate slows them down.",
      low: { headline: "The factories are going quiet!", advice: "Cut the rate by 0.25% or 0.50% to help companies invest again." },
      high: { headline: "The economy is overheating!", advice: "Raise the rate a little now, before the boom reaches the price tags." },
      ok: { headline: "Business is running smoothly.", advice: "Growth is healthy. Only change the rate if inflation calls for it." }
    },
    inflation: {
      name: "Dr. Sofia Mendez",
      role: "Inflation Expert",
      metric: "Inflation",
      body: "Inflation is at {value}. We want it just below 2%. Watch energy prices and wages closely: once they push prices up, it takes several quarters to calm them down.",
      low: { headline: "Prices are barely moving!", advice: "Consider a rate cut to lift inflation back toward the target." },
      high: { headline: "Prices are climbing too fast!", advice: "Raise the rate soon to cool down spending." },
      ok: { headline: "Prices are right on track.", advice: "Stay the course, and check the forecast every quarter." }
    },
    money: {
      name: "Prof. Hans Becker",
      role: "Money Supply Specialist",
      metric: "Money growth (M3)",
      body: "The money supply is growing by {value}, compared with our reference of 4.5%. When there is much more money around, prices tend to rise a few quarters later.",
      high: { headline: "Too much money is sloshing around!", advice: "Raise the rate as a precaution, before all that money reaches the stores." },
      ok: { headline: "The money supply is growing steadily.", advice: "Money and credit give us no reason to act right now." }
    },
    employment: {
      name: "Marc Laurent",
      role: "Jobs & Consumer Advisor",
      metric: "Unemployment",
      body: "Unemployment stands at {value}. Stable prices come first, but every rate decision also touches people's jobs: when growth stalls, layoffs follow.",
      high: { headline: "Too many people are out of work.", advice: "Avoid sharp rate hikes, and give the economy room to recover." },
      ok: { headline: "The job market is holding up well.", advice: "Keep growth steady, and the jobs will take care of themselves." }
    },
    chief: {
      name: "Elena Vance",
      role: "Chief Strategist",
      metric: "Inflation",
      body: "I bring everyone's advice together. Remember that your decisions work with a delay, so aim for where the economy is heading, not for where it is today.",
      off: { headline: "We have work to do.", advice: "Look at the 3-quarter forecast before you confirm the next rate." },
      ok: { headline: "We're right where we want to be!", advice: "Small, steady steps will keep us here." }
    }
  },

  press: {
    more: "Read the full article",
    close: "Close newspaper",
    lag: "Members of the Monetary Council pointed out that rate changes take several quarters to work. With its latest decision, which leaves the interest rate at {rate}, the council is aiming for stable prices in the longer run."
  },
  rateDecision: { raised: "raised to {rate}", cut: "cut to {rate}", held: "held at {rate}" },
  newspapers: {
    gazette: {
      name: "Financial Gazette",
      high: "Rising Prices Put the Council on Alert",
      ok: "A Quiet Quarter on the Markets",
      shock: "{headline}",
      subhead: "The interest rate was {decision} as analysts study the latest growth figures.",
      body: "The Monetary Council met today to discuss how to keep prices stable. Investors took the news calmly, and bond markets hardly moved across the euro area.",
      body2: "Economists remind readers that today's decision is like turning a large ship: banks, companies and shoppers will only feel it over the coming quarters."
    },
    herald: {
      name: "The European Herald",
      high: "Factories Are Humming Across the Euro Area",
      ok: "Shoppers Keep the Economy Going",
      shock: "Special Report: {shock}",
      subhead: "Unemployment is at {unemployment}, and inflation comes in at {inflation}.",
      body: "New figures show how companies and households are doing this quarter. Exporters report solid orders, while small businesses are keeping an eye on the cost of borrowing.",
      body2: "The job market looks different from one region to the next. In some cities employers are struggling to find staff, while others are still waiting for new jobs."
    },
    ledger: {
      name: "The Morning Ledger",
      low: "Calls for a Rate Cut Are Getting Louder",
      ok: "Council Stays Focused on Stable Prices",
      shock: "What the Latest Shock Means for You: {shock}",
      subhead: "The Monetary Council promises to stay alert and to look beyond the next few months.",
      body: "At the press conference after the decision, council members repeated their goal: inflation just below 2%, so that families and companies can plan ahead.",
      body2: "All eyes are now on the next figures for prices, wages and credit. They will show whether the interest rate is likely to move again."
    }
  },

  glossary: {
    search: "Search the glossary",
    empty: "No matching topics.",
    tip: "Tip:",
    articles: {
      price_stability: {
        title: "Price Stability",
        category: "Your Goal",
        text: "Prices are stable when they rise only slowly. In this game, that means inflation just below 2% on average. People can then trust the value of their money and plan ahead, and the economy keeps a safe distance from falling prices.",
        tip: "An average close to 1.9% earns the most Gold Stars."
      },
      interest_rate: {
        title: "Interest Rate",
        category: "Monetary Policy",
        text: "The interest rate is your main tool. It sets the price of borrowing for banks, and through them for everyone else. A higher rate makes loans expensive and slows down spending. A lower rate does the opposite.",
        tip: "Small steps are easier to correct than big ones."
      },
      inflation: {
        title: "Inflation",
        category: "Indicator",
        text: "Inflation tells you how much more expensive life has become within a year. It rises when people want to buy more than the economy can produce, or when important goods such as energy cost more. When it falls below zero, it is called deflation.",
        tip: "The shaded area in the forecast shows how far inflation could stray."
      },
      production: {
        title: "Production Growth (GDP)",
        category: "Indicator",
        text: "Gross domestic product, or GDP, is the value of everything an economy produces. When it grows, companies hire and wages rise. When it grows faster than the economy can handle, prices follow.",
        tip: "Production reacts to your decisions first. Inflation comes later."
      },
      money: {
        title: "Money Growth (M3)",
        category: "Indicator",
        text: "M3 is a broad measure of money. It includes cash, bank deposits and other savings that can quickly be turned into cash. Economists watch it because fast money growth can be an early sign of inflation.",
        tip: "Growth well above 4.5% is a reason to look twice at the forecast."
      },
      time_lags: {
        title: "Time Lags",
        category: "Monetary Policy",
        text: "Your decisions take time to work. Banks first adjust their loans, then companies and families change their plans, and only then do prices react. It takes several quarters until you see the full effect.",
        tip: "Give a decision time to work before you change course."
      },
      unemployment: {
        title: "Unemployment",
        category: "Indicator",
        text: "The unemployment rate is the share of people who are looking for a job but cannot find one. It rises in a recession and falls slowly when the economy recovers.",
        tip: "High unemployment at the end of your term costs you points."
      },
      council: {
        title: "Monetary Council",
        category: "Your Team",
        text: "The Monetary Council is the fictional institution that you lead in this game. Its members look at the economy from different angles: growth, prices, money and jobs. You make the final decision.",
        tip: "The advisors do not always agree. Ask more than one."
      },
      shocks: {
        title: "Economic Shocks",
        category: "Events",
        text: "A shock is a sudden event that nobody can plan for, such as a stock market crash or a flood. Some shocks move growth and inflation in the same direction. Others, such as an oil price spike, slow down growth and push up prices at once.",
        tip: "Most shocks fade on their own, so don't overreact."
      }
    }
  },

  menu: {
    title: "Menu",
    newGame: "New game",
    hallOfFame: "Hall of Fame",
    share: "Share scorecard",
    help: "How to play",
    language: "Language",
    about: "About"
  },
  newGame: {
    title: "New game",
    text: "Start a new term? Your progress in the current game will be lost.",
    confirm: "Start new game"
  },
  help: {
    goal: "<strong>Goal:</strong> You are president of the Monetary Council for 8 years, or 32 quarters. Keep inflation just below 2%.",
    rate: "<strong>Interest rate:</strong> Use the slider or the buttons next to the rate, or select the rate to type it. Press OK to move on to the next quarter.",
    lags: "<strong>Time lags:</strong> Your decisions take several quarters to work, so think ahead.",
    advice: "<strong>Advice:</strong> Your team and the newspapers tell you what is going on.",
    stars: "<strong>Gold Stars:</strong> Each year is reviewed. If inflation was close to the target and steady, you earn a star.",
    saving: "The game is saved after every quarter, so you can stop at any time and continue later."
  },
  about: {
    text: "€konomia is a game by guidezg. The Monetary Council, its advisors and the newspapers are fictional.",
    license: "The code is available under the MIT License on {link}.",
    fonts: "Fonts: Fira Sans and Gelasio, under the SIL Open Font License 1.1.",
    map: "Map data: Natural Earth.",
    version: "Version {version}"
  },

  hallOfFame: {
    title: "Hall of Fame",
    rank: "#",
    player: "President",
    stars: "Stars",
    score: "Score",
    you: "(you)",
    average: "Average inflation {value}",
    loading: "Loading scores…",
    empty: "No scores yet. Be the first!",
    offline: "The shared Hall of Fame can't be reached right now. These are the scores saved on this device. They will be added automatically."
  },

  share: {
    title: "Share scorecard",
    text: "Scorecard text",
    share: "Share…",
    copy: "Copy",
    copied: "Copied",
    manual: "Select and copy",
    finished: "€konomia ({difficulty}): {rank}\nGold Stars: {stars} / {total}\nScore: {score}\nAverage inflation: {inflation} (variation: {variation})",
    inProgress: "€konomia ({difficulty}): in office, {quarter}\nGold Stars so far: {stars} / {total}\nCurrent inflation: {inflation}"
  },

  variation: { veryLow: "very low", low: "low", moderate: "moderate", high: "high" },
  review: {
    title: "Review of {year} (year {number})",
    starEarned: "You earned a Gold Star",
    starMissed: "No Gold Star this year",
    averageInflation: "Average inflation",
    variation: "Variation",
    verdicts: {
      excellent: { title: "Brilliant!", text: "Inflation was exactly where you want it and barely moved all year. It hardly gets any better than this." },
      good: { title: "Well done!", text: "Inflation stayed close to the target without big swings. That's worth a Gold Star." },
      unsteady: { title: "A bumpy ride", text: "The average was fine, but inflation jumped around too much. Take smaller steps and use the forecast to act early." },
      deflation: { title: "Prices are falling!", text: "On average, prices fell this year. Shoppers now wait for even lower prices, and companies suffer. Cut the rate quickly." },
      tooLow: { title: "Too little inflation", text: "Inflation stayed too far below 2%. A somewhat lower interest rate would bring it back up." },
      tooHigh: { title: "Too much inflation", text: "Prices rose too fast this year. Raise the rate as soon as the forecast points upward, not only when prices have already jumped." }
    }
  },
  result: {
    title: "Your term is over",
    stars: "{stars} / {total} Gold Stars",
    score: "Score: {score}",
    heading: "Thank you, President {name}!",
    averageProduction: "Average production",
    unemployment: "Final unemployment",
    again: "Play again",
    share: "Share",
    ranks: {
      grandMaster: { title: "Guardian of the Euro", text: "Eight turbulent years, and prices hardly noticed. Future presidents will study your term." },
      steadyHand: { title: "Steady Hand", text: "You kept prices stable in most years, even when the shocks came thick and fast. Impressive!" },
      prudent: { title: "Careful Captain", text: "You steered through several storms. With a little more foresight, inflation will stay on course more often." },
      apprentice: { title: "Apprentice President", text: "Leading a currency union is hard. Have another look at time lags in the glossary, and give it another try!" }
    }
  }
};
