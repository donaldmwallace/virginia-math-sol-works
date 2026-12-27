// ============================================================================================
// 6.PS — PROBABILITY AND STATISTICS (11 codes: 6.PS.1, 1.a-f; 6.PS.2, 2.a-c)
// ============================================================================================
"use strict";

// ---------------------------------------------------------------- Shared parametric banks & helpers
const PS_THEMES = [
  { key: "sports", title: "Favorite Sport", unit: "students", topic: "favorite sport", verb: "chose", cats: ["Soccer", "Track", "Swim", "Tennis", "Hoops", "Golf"] },
  { key: "pets", title: "Favorite Pet", unit: "students", topic: "favorite pet", verb: "chose", cats: ["Dogs", "Cats", "Fish", "Birds", "Turtles", "Rabbits"] },
  { key: "lunch", title: "School Lunch", unit: "students", topic: "favorite lunch", verb: "chose", cats: ["Pizza", "Tacos", "Pasta", "Salad", "Soup", "Wraps"] },
  { key: "clubs", title: "School Club", unit: "students", topic: "after-school club", verb: "joined", cats: ["Art", "Chess", "Drama", "Coding", "Band", "Debate"] },
  { key: "music", title: "Music Genre", unit: "students", topic: "favorite music genre", verb: "chose", cats: ["Pop", "Rock", "Jazz", "HipHop", "Folk", "Country"] },
  { key: "books", title: "Library Books", unit: "checkouts", topic: "favorite book genre", verb: "checked out", cats: ["Fiction", "Comics", "History", "SciFi", "Mystery", "Poetry"] },
  { key: "snacks", title: "Favorite Snack", unit: "students", topic: "favorite snack", verb: "chose", cats: ["Fruit", "Chips", "Popcorn", "Pretzels", "Yogurt", "Nuts"] },
  { key: "travel", title: "Travel to School", unit: "students", topic: "way to get to school", verb: "use", cats: ["Bus", "Car", "Walk", "Bike", "Train", "Scooter"] },
  { key: "seasons", title: "Favorite Season", unit: "students", topic: "favorite season", verb: "chose", cats: ["Summer", "Fall", "Spring", "Winter"] },
  { key: "hobbies", title: "Weekend Hobby", unit: "students", topic: "weekend hobby", verb: "prefer", cats: ["Sports", "Games", "Reading", "Drawing", "Cooking", "Hiking"] },
  { key: "fruit", title: "Favorite Fruit", unit: "students", topic: "favorite fruit", verb: "chose", cats: ["Apple", "Banana", "Grapes", "Orange", "Mango", "Berry"] },
  { key: "drinks", title: "Lunch Drink", unit: "students", topic: "favorite drink", verb: "chose", cats: ["Water", "Juice", "Milk", "Tea", "Cocoa", "Cider"] },
  { key: "games", title: "Favorite Game", unit: "students", topic: "favorite game", verb: "chose", cats: ["Board", "Card", "Puzzle", "Trivia", "Video", "Word"] },
  { key: "movies", title: "Movie Genre", unit: "votes", topic: "favorite movie genre", verb: "voted for", cats: ["Comedy", "Action", "SciFi", "Mystery", "Drama", "Fantasy"] },
  { key: "colors", title: "Favorite Color", unit: "votes", topic: "favorite color", verb: "voted for", cats: ["Blue", "Red", "Green", "Yellow", "Purple", "Orange"] },
  { key: "subjects", title: "School Subject", unit: "students", topic: "favorite school subject", verb: "chose", cats: ["Math", "Science", "Art", "History", "English", "Music"] },
  { key: "budget", title: "Monthly Budget", unit: "dollars", isMoney: true, topic: "monthly budget", verb: "goes to", cats: ["Rent", "Food", "Savings", "Travel", "Books", "Fun"] },
  { key: "allowance", title: "Weekly Allowance", unit: "dollars", isMoney: true, topic: "weekly allowance", verb: "goes to", cats: ["Savings", "Snacks", "Games", "Books", "Gifts", "Clothes"] },
  { key: "instruments", title: "Band Instrument", unit: "students", topic: "band instrument", verb: "play", cats: ["Piano", "Guitar", "Drums", "Violin", "Flute", "Trumpet"] },
  { key: "weather", title: "Monthly Weather", unit: "days", topic: "monthly weather", verb: "were", cats: ["Sunny", "Cloudy", "Rainy", "Windy", "Snowy"] }
];

const PS_GROUPS = [
  "6th graders", "students in our school", "students in our class", "athletes on the team",
  "visitors at the library", "members of the band", "campers at summer camp", "readers in the book club",
  "players in the league", "families in our town", "kids in our neighborhood", "members of the art club",
  "riders on the school bus", "volunteers at the park", "swimmers on the squad", "members of the choir"
];

const PS_ROLES = [
  "principal", "coach", "librarian", "mayor", "art teacher", "bus driver", "cafeteria chef", "school nurse", "band director"
];

/** Split 100% into nSlices multiples of `step`, each >= `minPct`. */
function psSplitPcts(rng, nSlices, { step = 5, minPct = 10, uniqueExtremes = false, allDistinct = false, descending = false } = {}) {
  const U = Math.round(100 / step);
  const m = Math.ceil(minPct / step);
  const R = U - nSlices * m;
  if (R < 0) return null;
  for (let tries = 0; tries < 60; tries++) {
    const cuts = [0, R];
    for (let i = 0; i < nSlices - 1; i++) cuts.push(rng.int(0, R));
    cuts.sort((a, b) => a - b);
    const pcts = [];
    for (let i = 0; i < nSlices; i++) pcts.push((cuts[i + 1] - cuts[i] + m) * step);
    if (allDistinct && new Set(pcts).size < nSlices) continue;
    const srt = pcts.slice().sort((a, b) => b - a);
    if (uniqueExtremes && (srt[0] === srt[1] || srt[nSlices - 1] === srt[nSlices - 2])) continue;
    return descending ? srt : pcts;
  }
  return null;
}

/** Generate an exact frequency/circle-graph dataset with clean integer counts, percents (>= 10%), and optional exact angles. */
function psGenPie(rng, { nSlices = 4, totals = [20, 40, 50, 60, 80, 100, 120, 160, 200], exactAngles = false, uniqueExtremes = false, allDistinct = false, descending = false, excludeThemes = null, noMoney = false } = {}) {
  const pool = PS_THEMES.filter(th => th.cats.length >= nSlices && (!excludeThemes || !excludeThemes.has(th.key)) && (!noMoney || !th.isMoney));
  if (!pool.length) return null;
  const theme = rng.pick(pool);
  const total = rng.pick(totals);
  let step = 5, minPct = 10;
  if (exactAngles) {
    step = total % 20 === 0 ? 5 : 10;
    minPct = 10;
  } else if (total === 25) {
    step = 4; minPct = 12;
  } else if (total === 50) {
    step = rng.pick([2, 10]); minPct = 10;
  } else {
    step = 5; minPct = 10;
  }
  const pcts = psSplitPcts(rng, nSlices, { step, minPct, uniqueExtremes, allDistinct, descending });
  if (!pcts) return null;
  const cats = rng.shuffle(theme.cats).slice(0, nSlices);
  const slices = cats.map((lab, i) => ({
    lab,
    p: pcts[i],
    v: Math.round(total * pcts[i] / 100),
    ang: Math.round(pcts[i] * 3.6)
  }));
  if (sum(slices.map(s => s.v)) !== total) return null;
  if (exactAngles && slices.some(s => (s.v * 360) % total !== 0)) return null;
  const title = theme.isMoney ? `${theme.title} ($${total})` : `${theme.title} (${total} ${theme.unit})`;
  return {
    theme,
    total,
    title,
    unit: theme.unit,
    isMoney: !!theme.isMoney,
    slices,
    id: `${theme.key}:${total}:${slices.map(s => `${s.lab}${s.p}`).join(",")}`
  };
}

/** Synthesize a good (categorical part-of-whole) or bad circle-graph question. */
function psGenQuestion(rng, wantGood, nameFn) {
  const grp = rng.pick(PS_GROUPS);
  const th = rng.pick(PS_THEMES.filter(x => !x.isMoney && x.key !== "weather"));
  const c3 = rng.shuffle(th.cats).slice(0, 3).map(s => s.toLowerCase());
  const c4 = rng.shuffle(th.cats).slice(0, 4).map(s => s.toLowerCase());
  if (wantGood) {
    const kind = rng.int(0, 5);
    if (kind === 0) return { q: `What is each member's ${th.topic} among ${grp}?`, ok: true, topic: th.topic, why: "Categorical data showing parts of one whole group", id: `g0:${th.key}:${grp}` };
    if (kind === 1) return { q: `What percent of ${grp} prefer ${c3[0]}, ${c3[1]}, or ${c3[2]}?`, ok: true, topic: th.topic, why: "Shows percent parts of one whole group (100%)", id: `g1:${th.key}:${grp}:${c3[0]}` };
    if (kind === 2) return { q: `Which ${th.title.toLowerCase()} is each person's #1 choice among ${grp}?`, ok: true, topic: th.topic, why: "Each person picks one category of the whole", id: `g2:${th.key}:${grp}` };
    if (kind === 3) return { q: `What fraction of ${grp} choose ${c4[0]}, ${c4[1]}, ${c4[2]}, or ${c4[3]}?`, ok: true, topic: th.topic, why: "Categorical fractions that sum to one whole", id: `g3:${th.key}:${grp}:${c4[0]}` };
    if (kind === 4) {
      const wholeCases = [
        { q: `What fraction of a family's monthly budget goes to rent, food, savings, and fun?`, topic: "monthly budget", id: "gw:budget" },
        { q: `What percent of a 24-hour day does a student spend sleeping, at school, and playing?`, topic: "daily schedule", id: "gw:day" },
        { q: `What percent of library checkouts are fiction, comics, history, or mystery?`, topic: "library checkouts", id: "gw:lib" },
        { q: `What percent of days in ${rng.pick(["March", "April", "May", "June", "October"])} were sunny, cloudy, or rainy?`, topic: "monthly weather", id: `gw:wx:${rng.int(1, 5)}` },
        { q: `How do ${grp} split their after-school hours among homework, sports, and free time?`, topic: "after-school time", id: `gw:after:${grp}` },
        { q: `What percent of items in the recycling bin are paper, plastic, glass, or metal?`, topic: "recycling bin", id: "gw:rec" },
        { q: `What fraction of school fundraiser sales came from cookies, popcorn, cards, or shirts?`, topic: "fundraiser sales", id: "gw:fund" },
        { q: `What percent of a town's land is used for parks, homes, farms, or shops?`, topic: "land use", id: "gw:land" }
      ];
      const w = rng.pick(wholeCases);
      return { q: w.q, ok: true, topic: w.topic, why: "Shows categorical parts of one whole (100%)", id: w.id };
    }
    return { q: `How do ${grp} compare across ${th.title.toLowerCase()} categories?`, ok: true, topic: th.topic, why: "Categorical responses forming parts of one whole", id: `g5:${th.key}:${grp}` };
  }
  const badKind = rng.int(0, 3);
  if (badKind === 0) {
    // Single-person non-statistical question
    const who = rng.int(0, 1) ? nameFn() : `the ${rng.pick(PS_ROLES)}`;
    return { q: `What is ${who}'s ${th.topic}?`, ok: false, topic: th.topic, why: "Only one person's answer—not a statistical question", id: `b0:${who}:${th.key}` };
  }
  if (badKind === 1) {
    // Fixed fact (no variability)
    const n = rng.int(2, 6);
    const facts = [
      `How many inches are in ${n} feet?`,
      `How many minutes are in ${n} hours?`,
      `How many days are in ${rng.pick(["January", "March", "April", "June", "July", "October", "November"])}?`,
      `How many sides does a ${rng.pick(["pentagon", "hexagon", "heptagon", "octagon", "decagon"])} have?`,
      `How many cents are in ${n} quarters?`,
      `How many ounces are in ${n} pounds?`,
      `How many legs does a ${rng.pick(["spider", "dog", "beetle", "lobster"])} have?`,
      `How many players start on a ${rng.pick(["soccer", "basketball", "baseball", "volleyball"])} team?`
    ];
    const fq = rng.pick(facts);
    return { q: fq, ok: false, topic: "facts", why: "Fixed fact with no variability or data to collect", id: `b1:${fq}` };
  }
  if (badKind === 2) {
    // Change over time -> line graph
    const metric = rng.pick(["outdoor temperature", "plant height", "lake water level", "daily rainfall", "gym attendance", "library visitors"]);
    const span = rng.pick(["each hour from 8 AM to 4 PM", "each day for 2 weeks", "each month for a year", "each week for 6 weeks"]);
    return { q: `How did the ${metric} change ${span}?`, ok: false, topic: metric, why: "Change over time fits a line graph, not a circle graph", id: `b2:${metric}:${span}` };
  }
  // Numerical measurement -> line plot or histogram
  const numQ = rng.pick([
    `How tall is each person among ${grp}, to the nearest inch?`,
    `How many minutes did ${grp} spend reading last night?`,
    `What is the exact weight of each student's backpack in pounds?`,
    `What score did each student earn on the ${rng.pick(["math", "science", "history", "spelling"])} quiz?`,
    `How many hours of sleep did ${grp} get last night?`,
    `What is each student's exact shoe size among ${grp}?`,
    `How many books did each member of ${grp} read this year?`,
    `How many minutes is each student's morning commute among ${grp}?`
  ]);
  return { q: numQ, ok: false, topic: "measurements", why: "Numerical measurements—better for a line plot or histogram", id: `b3:${numQ}` };
}

/** Synthesize a representative or biased sampling scenario for 6.PS.1.c & 6.PS.1 (1000+ each). */
function psGenSample(rng, wantRep) {
  const topics = [
    "favorite lunch", "favorite sport", "after-school clubs", "music preferences", "weekend hobbies",
    "favorite book genres", "school spirit themes", "favorite snacks", "travel habits", "park funding",
    "homework time", "favorite electives", "library hours", "community events", "favorite pets", "dress-code ideas"
  ];
  const topic = rng.pick(topics);
  if (wantRep) {
    const n = rng.pick([30, 35, 40, 45, 50, 60, 75, 80, 90, 100, 120, 150, 200]);
    const k = rng.int(3, 12);
    const kind = rng.int(0, 7);
    let pop, s, why;
    if (kind === 0) {
      const place = rng.pick(["a middle school", "a high school", "an elementary school", "a school district"]);
      pop = `all students in ${place}`;
      s = `Randomly selecting ${n} students from the full roster to ask about ${topic}`;
      why = "Random selection gives every student an equal chance.";
    } else if (kind === 1) {
      const grade = rng.pick(["6th graders", "7th graders", "8th graders", "middle schoolers"]);
      pop = `all ${grade}`;
      s = `Drawing ${k} names from a hat in every homeroom to ask about ${topic}`;
      why = "Every homeroom is included randomly.";
    } else if (kind === 2) {
      const place = rng.pick(["the public library", "a state park", "a museum", "a community center", "a grocery store", "a mall"]);
      pop = `all visitors to ${place}`;
      s = `Surveying every ${k + 4}th person entering ${place} across all days about ${topic}`;
      why = "Systematic sampling across all days and times avoids bias.";
    } else if (kind === 3) {
      const route = rng.pick(["a city bus route", "school buses", "a commuter rail line", "a bike-share program"]);
      pop = `all riders on ${route}`;
      s = `Randomly surveying ${n} riders across morning and afternoon trips about ${topic}`;
      why = "Random sample across all times of day.";
    } else if (kind === 4) {
      const region = rng.pick(["a town", "a county", "a city", "a neighborhood"]);
      pop = `all residents of ${region}`;
      s = `Calling ${n} households chosen at random from the full ${region.split(" ")[1]} directory about ${topic}`;
      why = "Every household has an equal chance of being chosen.";
    } else if (kind === 5) {
      const org = rng.pick(["a summer camp", "a youth league", "a sports club", "a recreation center"]);
      pop = `all members of ${org}`;
      s = `Randomly picking ${n} ID numbers from the complete membership list to ask about ${topic}`;
      why = "Randomly draws from the entire membership.";
    } else if (kind === 6) {
      const org = rng.pick(["a summer camp", "a school district", "a youth league", "a town"]);
      const sub = org === "a summer camp" ? "cabin" : org === "a school district" ? "school" : org === "a youth league" ? "team" : "precinct";
      pop = `all participants in ${org}`;
      s = `Randomly choosing ${k} people from every ${sub} to survey about ${topic}`;
      why = `Every ${sub} is represented fairly and randomly.`;
    } else {
      const store = rng.pick(["a bookstore", "a cafeteria", "a farmers market", "a pet store"]);
      pop = `all customers of ${store}`;
      s = `Randomly selecting ${n} receipts across all sections and days to study ${topic}`;
      why = "Covers all sections and days randomly.";
    }
    return { pop, s, ok: true, why, id: `rep:${pop}:${s}` };
  }
  const smallN = rng.int(3, 12);
  const kind = rng.int(0, 7);
  let pop, s, why;
  if (kind === 0) {
    const club = rng.pick(["school band", "drama club", "robotics club", "chess club", "choir", "art club", "swim team", "track team", "debate club", "soccer team"]);
    pop = rng.pick(["all students at a middle school", "all 6th graders", "all students in a school district"]);
    s = `Surveying only members of the ${club} about ${topic}`;
    why = `Members of the ${club} do not represent the whole population.`;
  } else if (kind === 1) {
    const shop = rng.pick(["sports store", "gym", "bike shop", "bakery", "comic shop", "music store", "pet store", "coffee shop", "arcade"]);
    pop = rng.pick(["all voters in a town", "all residents of a county", "all shoppers at a mall"]);
    s = `Asking only shoppers leaving a ${shop} about ${topic}`;
    why = `Shoppers at a ${shop} strongly favor one point of view.`;
  } else if (kind === 2) {
    const loc = rng.pick(["dog park", "cat café", "skate park", "golf course", "hockey arena", "swim center", "botanical garden", "bowling alley"]);
    pop = rng.pick(["all residents of a city", "all families in a town", "all pet owners in a city"]);
    s = `Surveying only people visiting a ${loc} about ${topic}`;
    why = `Visitors at a ${loc} are a biased subgroup.`;
  } else if (kind === 3) {
    const who = rng.pick(["best friends", "lunch-table friends", "neighbors on one block", "teammates", "relatives"]);
    pop = rng.pick(["all 6th graders", "all students at a middle school", "all kids in town"]);
    s = `Asking only your ${smallN} ${who} about ${topic}`;
    why = "Too small and not randomly chosen.";
  } else if (kind === 4) {
    const aisle = rng.pick(["graphic novel", "mystery", "history", "sci-fi", "cookbook", "poetry", "children's", "biography"]);
    pop = rng.pick(["all library visitors", "all customers of a bookstore", "all 6th-grade readers"]);
    s = `Surveying only people browsing the ${aisle} section about ${topic}`;
    why = `People in the ${aisle} section already share one preference.`;
  } else if (kind === 5) {
    const page = rng.pick(["skating", "gardening", "gaming", "hiking", "cycling", "cooking", "swimming", "music"]);
    pop = rng.pick(["all residents of a county", "all voters in a town", "all students at a school"]);
    s = `Posting an optional poll on a ${page} fan page about ${topic}`;
    why = "Self-selected fan-page followers are biased.";
  } else if (kind === 6) {
    const time = rng.pick(["6:00 AM", "6:30 AM", "11:00 PM", "Tuesday morning", "rainy Monday"]);
    const group = rng.pick(["bus riders", "park visitors", "mall shoppers", "gym members", "cafeteria diners"]);
    pop = `all ${group}`;
    s = `Surveying only ${smallN} ${group} present at ${time} about ${topic}`;
    why = `Sampling only at ${time} misses most of the population.`;
  } else {
    const sub = rng.pick(["8th graders", "front-row VIP fans", "honor-roll students", "early arrivals", "parents at a swim meet", "coaches"]);
    pop = rng.pick(["all students at a middle school", "all families in a town", "all fans at a stadium"]);
    s = `Surveying only ${sub} (${smallN} people) about ${topic}`;
    why = "One small subgroup does not reflect the whole population.";
  }
  return { pop, s, ok: false, why, id: `bias:${pop}:${s}` };
}

/** Synthesize a best-graph scenario (0=Circle graph, 1=Bar graph, 2=Line plot) for 6.PS.1.f & 6.PS.1. */
function psGenGraphChoice(rng, wantIdx = null) {
  const idx = wantIdx !== null ? wantIdx : rng.int(0, 2);
  const k = rng.int(4, 8);
  const n = rng.int(16, 45);
  if (idx === 0) {
    const th = rng.pick(PS_THEMES);
    const grp = rng.pick(PS_GROUPS);
    const cs = rng.shuffle(th.cats).slice(0, 3).map(s => s.toLowerCase()).join(", ");
    const s = th.isMoney
      ? `Showing what percent of a ${th.title.toLowerCase()} goes to ${cs}, and other`
      : rng.pick([
          `Showing what fraction of ${grp} prefer each ${th.title.toLowerCase()} (${cs})`,
          `Showing the percent share (out of 100%) of ${th.title.toLowerCase()} choices among ${grp}`,
          `Displaying what percent of one whole ${th.key === "weather" ? "month" : "group"} chose ${cs}`
        ]);
    return { s, a: "Circle graph", i: 0, id: `gc:0:${s}` };
  }
  if (idx === 1) {
    const items = [
      ["ticket sales", "movies"], ["books read", "classrooms"], ["points scored", "teams"],
      ["trees planted", "city parks"], ["visitor counts", "Virginia museums"], ["fundraiser dollars", "school clubs"],
      ["lunches sold", "cafeteria stations"], ["medals won", "schools"], ["canned goods collected", "homerooms"],
      ["laps completed", "squads"], ["pizzas ordered", "grade levels"], ["tickets sold", "school concerts"],
      ["miles walked", "classes"], ["animals adopted", "shelters"], ["art entries", "grades"]
    ];
    const [metric, groups] = rng.pick(items);
    const lead = rng.pick(["Comparing exact", "Showing exact totals of", "Comparing the exact number of"]);
    const s = `${lead} ${metric} across ${k} ${groups}`;
    return { s, a: "Bar graph", i: 1, id: `gc:1:${s}` };
  }
  const metrics = [
    "jump lengths (in.)", "math quiz scores", "nightly reading minutes", "shoe sizes",
    "daily high temperatures", "backpack weights (lb)", "sprint times (sec)", "plant heights (in.)",
    "weekly practice hours", "books read this semester", "bowling scores", "pencil lengths (cm)",
    "science lab scores", "commute times (min)", "sleep hours"
  ];
  const feat = rng.pick(["spread and clusters", "median and outliers", "clusters and gaps", "range and mode", "balance point and spread", "distribution and outliers"]);
  const metric = rng.pick(metrics);
  const s = `Showing the ${feat} of ${n} measured ${metric}`;
  return { s, a: "Line plot", i: 2, id: `gc:2:${s}` };
}

/** Generate a valid balance dot plot on 0..10 with exact integer mean and max stack height <= maxStack. */
function psGenBalance(rng, { nMin = 4, nMax = 6, mMin = 2, mMax = 8, maxStack = 3, minSpread = 4 } = {}) {
  const n = rng.int(nMin, nMax);
  const m = rng.int(mMin, mMax);
  const S = n * m;
  const v = [];
  for (let i = 0; i < n - 1; i++) v.push(rng.int(0, 10));
  const last = S - sum(v);
  if (last < 0 || last > 10) return null;
  v.push(last);
  v.sort((a, b) => a - b);
  if (v[v.length - 1] - v[0] < minSpread) return null;
  if (v[0] >= m || v[v.length - 1] <= m) return null;
  if (new Set(v).size < 3) return null;
  const cnt = {};
  for (const x of v) { cnt[x] = (cnt[x] || 0) + 1; if (cnt[x] > maxStack) return null; }
  const leftD = sum(v.filter(z => z < m).map(z => m - z));
  return { v, m, leftD, id: `bal:${v.join(",")}:${m}` };
}

/** Generate a 3- or 4-dot missing-dot balance puzzle on 0..10 with exact integer mean m and answer in 0..10. */
function psGenAddDot(rng, { mMin = 3, mMax = 7, maxStack = 2 } = {}) {
  const nGiven = rng.pick([3, 4]);
  const n = nGiven + 1;
  const m = rng.int(mMin, mMax);
  const given = [];
  for (let i = 0; i < nGiven; i++) given.push(rng.int(0, 10));
  const ans = n * m - sum(given);
  if (ans < 0 || ans > 10) return null;
  given.sort((a, b) => a - b);
  const all = [...given, ans].sort((a, b) => a - b);
  if (all[all.length - 1] - all[0] < 4) return null;
  if (new Set(given).size < 2) return null;
  const cnt = {};
  for (const x of all) { cnt[x] = (cnt[x] || 0) + 1; if (cnt[x] > maxStack) return null; }
  return { given, m, ans, n, id: `adddot:${given.join(",")}:${m}:${ans}` };
}

/** Generate a 5-value dataset (4-value tight cluster + 1 high or low outlier) with EXACT integer means both with and without outlier! */
function psGenOutlier(rng, { dir = null, shuffle = true } = {}) {
  const d = dir || rng.pick(["high", "low"]);
  let c, k, out;
  if (d === "high") {
    c = rng.int(12, 65);
    k = rng.int(5, 14); // outlier offset 25..70
    out = c + 5 * k;
  } else {
    k = rng.int(5, 12); // outlier offset 25..60
    c = rng.int(5 * k + 3, 85);
    out = c - 5 * k;
  }
  const pats = [
    [c - 1, c, c, c + 1],
    [c - 2, c, c, c + 2],
    [c - 2, c - 1, c + 1, c + 2],
    [c - 1, c - 1, c, c + 2],
    [c - 2, c, c + 1, c + 1],
    [c - 2, c - 1, c + 1, c + 2]
  ];
  const clus = rng.pick(pats);
  const raw = [...clus, out];
  const arr = shuffle ? rng.shuffle(raw) : raw.slice().sort((a, b) => a - b);
  return { arr, clus, out, center: c, dir: d, withMean: d === "high" ? c + k : c - k, id: `out:${d}:${c}:${out}:${clus.join(",")}` };
}

/** Generate a data-change case (add, remove, or change) where BOTH old and new means are exact integers. */
function psGenDataChange(rng, actType = null) {
  const type = actType || rng.pick(["add", "remove", "change"]);
  const contexts = [
    { lab: "Quiz scores", lo: 68, hi: 94 },
    { lab: "Laps run", lo: 6, hi: 22 },
    { lab: "Books read", lo: 5, hi: 20 },
    { lab: "Game points", lo: 10, hi: 36 },
    { lab: "Minutes read", lo: 15, hi: 45 },
    { lab: "Temperatures (°F)", lo: 48, hi: 84 },
    { lab: "Daily steps (k)", lo: 5, hi: 18 },
    { lab: "Rainfall (mm)", lo: 8, hi: 32 },
    { lab: "Ages", lo: 8, hi: 24 },
    { lab: "Miles biked", lo: 6, hi: 26 }
  ];
  const cinfo = rng.pick(contexts);
  const n = type === "remove" ? 5 : type === "add" ? 4 : rng.pick([4, 5]);
  const m1 = rng.int(cinfo.lo + 4, cinfo.hi - 4);
  const offs = [];
  for (let i = 0; i < n - 1; i++) offs.push(rng.int(-5, 5));
  const lastOff = -sum(offs);
  if (lastOff < -6 || lastOff > 6) return null;
  offs.push(lastOff);
  const arr = offs.map(o => m1 + o).sort((a, b) => a - b);
  if (arr[0] < 1 || new Set(arr).size < 3) return null;

  let act, next;
  if (type === "add") {
    const dm = rng.pick([-3, -2, -1, 0, 1, 2, 3]);
    const val = m1 + (n + 1) * dm;
    if (val < 1 || val > 100) return null;
    act = `add ${val}`;
    next = [...arr, val].sort((a, b) => a - b);
  } else if (type === "remove") {
    const cands = arr.filter(v => (n * m1 - v) % (n - 1) === 0);
    if (!cands.length) return null;
    const val = rng.pick(cands);
    const idx = arr.indexOf(val);
    next = arr.slice();
    next.splice(idx, 1);
    act = `remove ${val}`;
  } else {
    const uniqIdxs = arr.map((v, i) => i).filter(i => arr.filter(x => x === arr[i]).length === 1);
    if (!uniqIdxs.length) return null;
    const idx = rng.pick(uniqIdxs);
    const oldV = arr[idx];
    const k = rng.pick([-3, -2, -1, 1, 2, 3]);
    const newV = oldV + k * n;
    if (newV < 1 || newV > 100 || newV === oldV) return null;
    next = arr.slice();
    next[idx] = newV;
    next.sort((a, b) => a - b);
    act = `change ${oldV} to ${newV}`;
  }
  return { arr, act, next, type, lab: cinfo.lab, id: `dc:${type}:${arr.join(",")}:${act}` };
}

// ---------------------------------------------------------------- 6.PS.1.a  Formulate questions for circle graphs
function buildPS1a(ctx) {
  const t = "Questions for Circle Graphs";
  const nm = namer(ctx);

  // L1: 4 good + 4 bad circle-graph questions, synthesized parametrically
  const good1 = ctx.gen(4, rng => psGenQuestion(rng, true, nm), x => `ps1a1:${x.id}`);
  const bad1 = ctx.gen(4, rng => psGenQuestion(rng, false, nm), x => `ps1a1:${x.id}`);
  const p1 = ctx.rng.shuffle([...good1, ...bad1]);
  const it1 = p1.map(x => ({ q: `Fits a circle graph? "${x.q}"`, a: x.ok ? "Yes" : "No", note: x.why, ...x }));
  recItems(ctx, 1, it1);
  const s1 = sheet(ctx, 1, t, "Good circle-graph questions?", "Circle graphs show categorical parts of one whole (100%). Circle Yes if the question is well-suited for a circle graph.",
    k => `<div class="qrows">${it1.map((it, i) => `<div class="mrow"><span class="qn">${i + 1})</span><span class="mt">${it.q.replace('Fits a circle graph? ', '')}</span>${words(k, ["Yes", "No"], it.ok ? 0 : 1)}</div>`).join("")}</div>`,
    [`<span><b>Yes:</b> "What is each student's favorite sport?" (parts of the class). <b>No:</b> "What is your teacher's favorite sport?" (only 1 answer).</span>`, "Needs categorical parts of one whole."]);

  // L2: Choose the best circle-graph question from 3 choices (6 parametric boxes)
  const usedTopics2 = new Set();
  const pairs2 = ctx.gen(6, rng => {
    const th = rng.pick(PS_THEMES.filter(x => !usedTopics2.has(x.key)));
    if (!th) return null;
    const grp = rng.pick(PS_GROUPS);
    const cs = rng.shuffle(th.cats).slice(0, 4).map(s => s.toLowerCase());
    const good = th.isMoney
      ? `What fraction of a ${th.title.toLowerCase()} goes to ${cs[0]}, ${cs[1]}, ${cs[2]}, or ${cs[3]}?`
      : th.key === "weather"
        ? `What percent of days in ${rng.pick(["March", "April", "May", "June", "October"])} were ${cs[0]}, ${cs[1]}, or ${cs[2]}?`
        : rng.pick([
            `What percent of ${grp} prefer ${cs[0]}, ${cs[1]}, ${cs[2]}, or ${cs[3]}?`,
            `Which ${th.title.toLowerCase()} is each person's #1 pick among ${grp}?`,
            `What fraction of ${grp} choose ${cs[0]}, ${cs[1]}, or ${cs[2]}?`
          ]);
    const pName = nm();
    const badA = `What is ${pName}'s ${th.topic}?`;
    const badB = rng.pick([
      `How many minutes are in ${rng.int(2, 5)} hours?`,
      `How did the temperature change each hour today?`,
      `How many days are in ${rng.pick(["March", "April", "July", "October"])}?`,
      `What is the ${rng.pick(PS_ROLES)}'s ${th.topic}?`,
      `How tall is each person in ${grp}, to the nearest inch?`
    ]);
    if (badA === badB) return null;
    usedTopics2.add(th.key);
    return { topic: th.title.toLowerCase(), good, bad: [badA, badB], id: `ps1a2:${th.key}:${grp}:${pName}` };
  }, x => x.id);
  const it2 = pairs2.map(p => {
    const opts = ctx.rng.shuffle([p.good, ...p.bad]), ri = opts.indexOf(p.good);
    return {
      q: `Topic: ${p.topic}. Choose the question best answered with a circle graph.`, a: p.good, note: "Collects categorical data as parts of a whole",
      html: k => cellbox(k, `Topic: <b>${p.topic}</b>. Circle the best question for a circle graph.`, `<div class="mc1 mcsm">${choices(k, opts, ri, "")}</div>`)
    };
  });
  recItems(ctx, 2, it2);
  const s2 = sheet(ctx, 2, t, "Choose the best data question", "In each box, circle the question that requires collecting categorical data suitable for a circle graph.",
    k => wpCells(numbered(it2.map(it => it.html(k))), ROWS3),
    [`<span>A circle-graph question asks about <b>categories</b> where everyone/everything is counted once as part of 100%.</span>`, "Look for categories that make up one whole."], PB);

  // L3: Write original circle-graph questions (4) + overlap critique (1) + rewrite non-statistical (1)
  const usedT3 = new Set();
  const wPrompts = ctx.gen(4, rng => {
    const th = rng.pick(PS_THEMES.filter(x => !usedT3.has(x.key)));
    if (!th) return null;
    const grp = rng.pick(PS_GROUPS);
    usedT3.add(th.key);
    const cs = th.cats.slice(0, 3).map(s => s.toLowerCase()).join(", ");
    const ex = th.isMoney
      ? `What percent of a ${th.title.toLowerCase()} goes to ${cs}?`
      : `What is each person's ${th.topic} among ${grp}?`;
    return { top: th.isMoney ? `a family's ${th.title.toLowerCase()}` : `${th.topic} among ${grp}`, ex, id: `ps1a3w:${th.key}:${grp}` };
  }, x => x.id);

  const overlapItem = ctx.gen(1, rng => {
    const ovItem = rng.pick([
      "pizza toppings", "school clubs", "ice cream flavors", "elective classes", "weekend hobbies",
      "favorite snacks", "after-school sports", "music genres", "favorite pets", "movie genres",
      "school subjects", "favorite fruits", "board games", "reading genres", "vacation spots"
    ]);
    const rule = rng.pick(["two or more", "up to three", "all of their"]);
    return {
      id: `ps1a3o:${ovItem}:${rule}`,
      q: `If students can pick ${rule} ${ovItem}, why won't a circle graph work well?`,
      a: "Percents would overlap and add to more than 100%.",
      note: "Each person belongs to exactly one slice in a circle graph.",
      html: k => cellbox(k, `If students are allowed to pick <b>${rule}</b> ${ovItem}, why won't a circle graph work well?`, "", wline(k), "The parts would overlap and sum to more than 100%.")
    };
  }, x => x.id)[0];

  const rewriteItem = ctx.gen(1, rng => {
    const person = nm();
    const th = rng.pick(PS_THEMES.filter(x => !x.isMoney && x.key !== "weather"));
    const grp = rng.pick(PS_GROUPS);
    const orig = `What is ${person}'s ${th.topic}?`;
    const fixed = `What is each person's ${th.topic} among ${grp}?`;
    return {
      id: `ps1a3r:${person}:${th.key}:${grp}`,
      q: `Rewrite "${orig}" as a statistical question for a circle graph.`,
      a: fixed,
      note: "Ask a group so answers vary across categories",
      html: k => cellbox(k, `Rewrite <i>"${orig}"</i> so it is a statistical question for a circle graph.`, "", `<div class="row">${blank(k, fixed, "xl")}</div>`)
    };
  }, x => x.id)[0];

  const it3 = [
    ...wPrompts.map(p => ({
      q: `Write a statistical question about "${p.top}" that could be shown in a circle graph.`, a: `Example: ${p.ex}`, note: "Must anticipate varied categorical responses",
      html: k => cellbox(k, `Write a data question about <b>${p.top}</b> that can be displayed in a circle graph.`, "", `<div class="row">${blank(k, p.ex, "xl")}</div>`)
    })),
    overlapItem,
    rewriteItem
  ];
  recItems(ctx, 3, it3, true);
  const s3 = sheet(ctx, 3, t, "Write and critique questions", "Formulate statistical questions suitable for circle graphs and explain why categories must not overlap.",
    k => wpCells(lettered(it3.map(it => it.html(k))), ROWS3),
    [`<span>Good circle-graph questions ask a <b>group</b> for <b>one category</b> per person so slices total 100%.</span>`, "Ask a group; 1 category per person."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "6.PS.1.a", strand: "PS", title: "Questions for Circle Graphs", levels: ["Good circle-graph questions?", "Choose the best data question", "Write and critique questions"], build: buildPS1a });

// ---------------------------------------------------------------- 6.PS.1.b  Determine data needed & collect/acquire data
function buildPS1b(ctx) {
  const t = "Collect and Organize Data";

  // L1: Parametric data-collection scenarios across all 4 methods (Survey, Observation, Existing records, Experiment)
  const mkMethod = (rng, wantIdx) => {
    const n = rng.pick([25, 30, 40, 50, 60, 80, 100, 120, 200, 300, 500]);
    if (wantIdx === 0) {
      const grp = rng.pick(PS_GROUPS);
      const th = rng.pick(PS_THEMES.filter(x => !x.isMoney && x.key !== "weather"));
      const q = rng.pick([
        `Asking ${n} ${grp} to pick their ${th.topic}`,
        `Finding which ${th.title.toLowerCase()} ${n} ${grp} prefer most`,
        `Collecting ${th.title.toLowerCase()} choices from ${n} ${grp}`
      ]);
      return { q, a: "Survey", i: 0, id: `ps1b1:0:${n}:${th.key}:${grp}` };
    }
    if (wantIdx === 1) {
      const mins = rng.pick([10, 15, 20, 30, 45, 60]);
      const obs = [
        `Tallying the colors of ${n} cars passing the school in ${mins} minutes`,
        `Watching and tallying which cafeteria fruit ${n} students pick during lunch`,
        `Counting the types of birds visiting a park feeder over ${mins} minutes`,
        `Observing how ${n} shoppers enter a store (alone, pairs, or groups) in ${mins} minutes`,
        `Tallying the coat colors worn by ${n} students entering school this morning`,
        `Watching ${n} commuters pass an intersection and tallying bikes, cars, or buses`
      ];
      const q = rng.pick(obs);
      return { q, a: "Observation", i: 1, id: `ps1b1:1:${q}` };
    }
    if (wantIdx === 2) {
      const yr = rng.pick(["last year's", "last semester's", "the 2025", "the past 5 years'"]);
      const rec = [
        `Comparing the percent of Virginia land in farms, forests, and cities using a state database`,
        `Checking how a school club spent its budget in ${yr} financial records`,
        `Reviewing ${n} library checkout logs from ${yr} archive by book genre`,
        `Looking up ${yr} town weather logs to find sunny, cloudy, and rainy days`,
        `Checking ${yr} cafeteria sales records for ${n} lunches sold by entree`,
        `Using official census records to compare housing types in a county`
      ];
      const q = rng.pick(rec);
      return { q, a: "Existing records", i: 2, id: `ps1b1:2:${q}` };
    }
    const exp = [
      `Recording how ${n} spins of a spinner land on red, blue, or green`,
      `Tallying the outcomes of ${n} rolls of a 6-sided number cube`,
      `Drawing a marble ${n} times (with replacement) from a mystery bag`,
      `Flipping two coins ${n} times and recording HH, HT, or TT`,
      `Testing ${n} paper-airplane flights across 3 wing designs to count long flights`,
      `Spinning a 4-section prize wheel ${n} times and recording each landing`
    ];
    const q = rng.pick(exp);
    return { q, a: "Experiment", i: 3, id: `ps1b1:3:${q}` };
  };
  const slots1 = ctx.rng.shuffle([0, 1, 2, 3, ctx.rng.int(0, 3), ctx.rng.int(0, 3)]);
  const meth = ctx.gen(6, (rng, idx) => mkMethod(rng, slots1[idx]), x => x.id);
  const it1 = meth.map(m => ({
    q: `Best way to gather data for: ${m.q}`, a: m.a, note: "",
    html: k => cellbox(k, `<b>Goal:</b> ${m.q}. Circle the best collection method.`, `<div class="row">${words(k, ["Survey", "Observation", "Existing records", "Experiment"], m.i)}</div>`)
  }));
  recItems(ctx, 1, it1);
  const s1 = sheet(ctx, 1, t, "Choose how to collect data", "Match each data goal to the best way to collect or acquire the data.",
    k => wpCells(numbered(it1.map(it => it.html(k))), ROWS3),
    [`<span>Preferences → <b>Survey</b>; watching events → <b>Observation</b>; past stats → <b>Existing records</b>; trials → <b>Experiment</b>.</span>`, "Match method to the question."], PB);

  // L2: Parametric frequency tables -> counts -> simplest fraction & percent (2 tables, 4 categories each)
  const usedTh2 = new Set();
  const sets2 = ctx.gen(2, rng => {
    const ds = psGenPie(rng, { nSlices: 4, totals: [20, 25, 40, 50, 80, 100, 120, 200], excludeThemes: usedTh2, descending: true });
    if (!ds) return null;
    usedTh2.add(ds.theme.key);
    return { title: ds.title, rows: ds.slices.map(s => [s.lab, s.v, s.p]), total: ds.total, id: `ps1b2:${ds.id}` };
  }, x => x.id);
  const it2 = [];
  sets2.forEach(s => {
    s.rows.forEach(([nm, v, p]) => it2.push({ q: `${s.title} — ${nm}: ${v} of ${s.total}. Fraction and percent?`, a: `${textVal(new Q(v, s.total))}, ${p}%`, note: "" }));
  });
  recItems(ctx, 2, it2);
  const s2 = sheet(ctx, 2, t, "Organize data into percents", "Complete each frequency table by finding each fraction in simplest form and each percent.",
    k => sets2.map((s, idx) =>
      `<div style="margin-bottom:10pt"><div style="font-weight:700;margin-bottom:4pt">${idx + 1}) ${s.title}</div><table class="tbl" style="width:100%"><tr><th>Category</th><th>Count</th><th>Fraction (simplest)</th><th>Percent</th></tr>` +
      s.rows.map(([nm, v, p]) => `<tr><td>${nm}</td><td>${v}</td><td>${blank(k, valHtml(new Q(v, s.total)), "xs")}</td><td>${blank(k, `${p}%`, "xs")}</td></tr>`).join("") +
      `<tr><td><b>Total</b></td><td><b>${s.total}</b></td><td><b>1</b></td><td><b>100%</b></td></tr></table></div>`
    ).join(""),
    [`<span>8 out of 20 chose soccer: ${frac(8, 20)} = ${frac(2, 5)} = <b>40%</b>. All percents must add to <b>100%</b>.</span>`, "Count ÷ total = fraction = percent."]);

  // L3: Parametric data-collection planning & table-checking (4 boxes)
  const it3a = ctx.gen(1, rng => {
    const grp = rng.pick(PS_GROUPS);
    const th = rng.pick(PS_THEMES.filter(x => !x.isMoney && x.key !== "weather"));
    const exCats = `${th.cats.slice(0, 3).join(", ")}, Other`;
    return {
      id: `ps1b3a:${th.key}:${grp}`,
      q: `You are surveying ${grp} on ${th.topic}. List 4 clear, non-overlapping categories.`,
      a: `Example: ${exCats}`, note: "Include 'Other' so every person fits one category.",
      html: k => cellbox(k, `You are surveying <b>${grp}</b> on <b>${th.topic}</b>. List <b>4 non-overlapping categories</b> (include a catch-all if needed).`, "", wline(k), `${exCats} (every response fits exactly one).`)
    };
  }, x => x.id)[0];

  const it3b = ctx.gen(1, rng => {
    const tot = rng.pick([20, 25, 40, 50, 60, 80, 100]);
    const diff = rng.pick([-3, -2, -1, 1, 2, 3]);
    const ds = psGenPie(rng, { nSlices: 4, totals: [tot], noMoney: true });
    if (!ds) return null;
    const cnts = ds.slices.map(s => s.v);
    if (cnts[3] + diff < 1) return null;
    cnts[3] += diff;
    const got = tot + diff;
    const msg = diff < 0 ? `Total is ${got} (${-diff} missing)` : `Total is ${got} (${diff} extra)`;
    return {
      id: `ps1b3b:${tot}:${cnts.join(",")}`,
      q: `In a survey of ${tot} ${ds.unit}, the counts are ${cnts.join(", ")}. What is wrong with the table?`,
      a: msg, note: `${cnts.join(" + ")} = ${got} ≠ ${tot}`,
      html: k => wpBody(k, { text: `In a survey of <b>${tot} ${ds.unit}</b>, the counts are <b>${cnts.join(", ")}</b>. <b>What is wrong with the table?</b>`, ans: msg, steps: `${cnts.join(" + ")} = ${got} ≠ ${tot}` })
    };
  }, x => x.id)[0];

  const it3c = ctx.gen(1, rng => {
    const opts = [
      { tot: 20, per: "5%", why: "100 ÷ 20 = 5% per response" },
      { tot: 25, per: "4%", why: "100 ÷ 25 = 4% per response" },
      { tot: 50, per: "2%", why: "100 ÷ 50 = 2% per response" },
      { tot: 100, per: "1%", why: "100 ÷ 100 = 1% per response" },
      { tot: 40, per: "2.5%", why: "100 ÷ 40 = 2.5% per response" },
      { tot: 200, per: "0.5%", why: "100 ÷ 200 = 0.5% per response" }
    ];
    const pick = rng.pick(opts);
    const grp = rng.pick(PS_GROUPS);
    return {
      id: `ps1b3c:${pick.tot}:${grp}`,
      q: `In a survey of ${pick.tot} ${grp}, what percent does each single response represent? Why is ${pick.tot} convenient for a circle graph?`,
      a: `${pick.per} (${pick.why})`, note: pick.why,
      html: k => cellbox(k, `In a survey of <b>${pick.tot} ${grp}</b>, what percent is <b>1 response</b>? Why is ${pick.tot} convenient for percents?`, "", `<div class="row"><span>1 response =</span>${blank(k, pick.per, "xs")}</div>`, `${pick.why}—clean terminating percents!`)
    };
  }, x => x.id)[0];

  const it3d = ctx.gen(1, rng => {
    const ds = psGenPie(rng, { nSlices: 4, totals: [100], noMoney: true });
    if (!ds) return null;
    const err = rng.pick([-10, -8, -5, -4, 4, 5, 8, 10]);
    const ps = ds.slices.map(s => s.p);
    if (ps[3] + err < 5) return null;
    ps[3] += err;
    const sTot = 100 + err;
    const ans = err < 0 ? `No (adds to ${sTot}%)` : `No (adds to ${sTot}%)`;
    const step = err < 0 ? `Missing ${-err}% to reach 100%.` : `Exceeds 100% by ${err}%.`;
    return {
      id: `ps1b3d:${ps.join(",")}`,
      q: `A table lists percents ${ps.map(x => `${x}%`).join(", ")}. Is it valid for a circle graph? Explain.`,
      a: ans, note: step,
      html: k => wpBody(k, { text: `A table lists <b>${ps.map(x => `${x}%`).join(", ")}</b>. <b>Is this table valid for a circle graph? Explain.</b>`, ans, steps: step })
    };
  }, x => x.id)[0];

  const it3 = [it3a, it3b, it3c, it3d];
  recItems(ctx, 3, it3, true);
  const s3 = sheet(ctx, 3, t, "Plan and check data collection", "Check data plans and frequency tables for completeness before graphing.",
    k => wpCells(lettered(it3.map(it => it.html(k))), ROWS2),
    [`<span>Before drawing a circle graph, check that counts add to the total and percents add to <b>100%</b>.</span>`, "Counts must sum to total; percents to 100%."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "6.PS.1.b", strand: "PS", title: "Collect and Organize Data", levels: ["Choose how to collect data", "Organize data into percents", "Plan and check data collection"], build: buildPS1b });

// ---------------------------------------------------------------- 6.PS.1.c  Representative vs. biased samples
function buildPS1c(ctx) {
  const t = "Representative Samples";

  // L1: 3 representative + 3 biased parametric scenarios
  const rep1 = ctx.gen(3, rng => psGenSample(rng, true), x => `ps1c1:${x.id}`);
  const bias1 = ctx.gen(3, rng => psGenSample(rng, false), x => `ps1c1:${x.id}`);
  const p1 = ctx.rng.shuffle([...rep1, ...bias1]);
  const it1 = p1.map(x => ({
    q: `Population: ${x.pop}. Sample: ${x.s}. Representative?`, a: x.ok ? "Representative" : "Biased", note: x.why, ...x,
    html: k => cellbox(k, `<b>Population:</b> ${x.pop}.<br><b>Sample:</b> ${x.s}.`, `<div class="row">${words(k, ["Representative", "Biased"], x.ok ? 0 : 1)}</div>`, "", x.why)
  }));
  recItems(ctx, 1, it1);
  const s1 = sheet(ctx, 1, t, "Representative or biased?", "A representative sample reflects the entire population fairly without favoring one group. Circle Representative or Biased.",
    k => wpCells(numbered(it1.map(it => it.html(k))), ROWS3),
    [`<span>A <b>representative sample</b> is large enough and chosen randomly so every member of the population has a fair chance.</span>`, "Representative = random, fair, large enough."], PB);

  // L2: Fix 4 distinct biased samples
  const bad2 = ctx.gen(4, rng => psGenSample(rng, false), x => `ps1c2:${x.id}`);
  const it2 = bad2.map(x => ({
    q: `Explain why this sample is biased and suggest a representative sample: "${x.s}" for ${x.pop}.`,
    a: `Biased (${x.why}); instead survey a random sample of ${x.pop}.`, note: x.why,
    html: k => cellbox(k, `<b>Population:</b> ${x.pop}.<br><b>Sample:</b> ${x.s}.<br>Explain the bias and suggest a fair sample.`, "", wline(k), `${x.why} Fix: randomly sample across all of ${x.pop}.`)
  }));
  recItems(ctx, 2, it2);
  const s2 = sheet(ctx, 2, t, "Fix biased samples", "Explain why each sample is NOT representative, then describe a fair way to sample the population.",
    k => wpCells(numbered(it2.map(it => it.html(k))), ROWS2),
    [`<span>Asking only athletes about school funding is biased. Fix: randomly survey students from every grade and club.</span>`, "Fix bias by sampling randomly across the whole population."], PB);

  // L3: Parametric sample size, population vs sample, key factors, and location bias
  const it3a = ctx.gen(1, rng => {
    const ctxs = [
      ["middle school", "students"], ["town", "residents"], ["youth league", "players"],
      ["public library", "cardholders"], ["state park", "visitors"], ["school district", "families"]
    ];
    const [place, mem] = rng.pick(ctxs);
    const popN = rng.pick([400, 500, 600, 750, 800, 900, 1000, 1200]);
    const sm = rng.int(4, 10);
    const bg = rng.pick([50, 60, 75, 80, 100, 120]);
    return {
      id: `ps1c3a:${place}:${popN}:${sm}:${bg}`,
      q: `A ${place} has ${popN} ${mem}. Which random sample is better: ${sm} or ${bg}? Explain.`,
      a: `${bg} random ${mem}`, note: "Larger random samples better reflect the whole population.",
      html: k => cellbox(k, `A ${place} has <b>${popN} ${mem}</b>. Which sample is more representative: <b>${sm} random</b> or <b>${bg} random</b>? Explain.`, `<div class="row">${words(k, [`${sm} ${mem}`, `${bg} ${mem}`], 1)}</div>`, wline(k), "A larger random sample reduces chance error.")
    };
  }, x => x.id)[0];

  const it3b = ctx.gen(1, rng => {
    const roles = ["principal", "mayor", "coach", "librarian", "director", "superintendent"];
    const subs = ["6th graders", "middle schoolers", "town voters", "library patrons", "campers", "bus riders"];
    const role = rng.pick(roles), sub = rng.pick(subs);
    const popN = rng.pick([180, 240, 300, 360, 450, 500, 600, 800]);
    const sampN = rng.pick([30, 40, 50, 60, 75, 80, 100]);
    return {
      id: `ps1c3b:${role}:${sub}:${popN}:${sampN}`,
      q: `Identify the population and sample: A ${role} surveys ${sampN} randomly chosen ${sub} out of ${popN} ${sub}.`,
      a: `Pop: all ${popN} ${sub}; Sample: ${sampN} surveyed`, note: "",
      html: k => cellbox(k, `A ${role} surveys <b>${sampN} randomly chosen ${sub}</b> out of <b>${popN} ${sub}</b>. Name the population and sample.`, `<div class="row"><span>Population:</span>${blank(k, `${popN} ${sub}`, "m")}</div><div class="row"><span>Sample:</span>${blank(k, `${sampN} surveyed`, "m")}</div>`)
    };
  }, x => x.id)[0];

  const it3c = ctx.gen(1, rng => {
    const sm = rng.pick([40, 45, 50, 60, 75]);
    const bg = rng.pick([120, 150, 180, 200, 240]);
    const fav = rng.pick(["pizza", "soccer", "summer", "music", "dogs", "tacos", "art", "comics", "popcorn", "basketball"]);
    const gr = rng.pick(["6th", "7th", "8th"]);
    const grp = rng.pick(PS_GROUPS);
    const kind = rng.int(0, 2);
    if (kind === 0) {
      const q = `Why can ${sm} randomly selected ${grp} be better than ${bg} from just one ${gr}-grade wing?`;
      return {
        id: `ps1c3c:0:${sm}:${bg}:${grp}:${gr}`, q, a: "Random selection across all groups avoids bias.", note: "A biased sample stays biased even if it is larger.",
        html: k => cellbox(k, `Why can <b>${sm} randomly chosen</b> ${grp} be more representative than <b>${bg}</b> from one ${gr}-grade wing?`, "", wline(k), "A biased sample stays biased no matter how big it is.")
      };
    }
    if (kind === 1) {
      const q = `A survey asks ${grp}: "Don't you agree that ${fav} is the best?" Why is this biased?`;
      return {
        id: `ps1c3c:1:${grp}:${fav}`, q, a: `Leading wording creates response bias toward ${fav}.`, note: "Neutral questions avoid leading bias.",
        html: k => cellbox(k, `A survey asks ${grp}: <i>"Don't you agree that ${fav} is the best?"</i> Why is this biased?`, "", wline(k), `Leading wording pushes people to pick ${fav}.`)
      };
    }
    const th = rng.pick(PS_THEMES.filter(x => !x.isMoney));
    const q = `If a school survey about ${th.topic} leaves out all ${gr} graders, why is the circle graph unreliable?`;
    return {
      id: `ps1c3c:2:${th.key}:${gr}`, q, a: `Excluding ${gr} graders skews the category percents.`, note: "Every subgroup must have a fair chance to be included.",
      html: k => cellbox(k, `If a school survey about <b>${th.topic}</b> leaves out all <b>${gr} graders</b>, why is the circle graph unreliable?`, "", wline(k), `Excluding all ${gr} graders skews the circle-graph percents.`)
    };
  }, x => x.id)[0];

  const it3d = ctx.gen(1, rng => {
    const venues = [
      ["hockey arena", "sport", "Hockey"], ["dog park", "pet", "Dogs"], ["comic book shop", "book genre", "Comics"],
      ["jazz festival", "music genre", "Jazz"], ["bike trail", "way to commute", "Biking"], ["ski lodge", "season", "Winter"],
      ["arcade", "weekend hobby", "Video games"], ["soccer complex", "sport", "Soccer"], ["cat café", "pet", "Cats"],
      ["swim center", "sport", "Swimming"], ["bakery", "snack", "Pastries"], ["art museum", "school club", "Art"]
    ];
    const [venue, cat, over] = rng.pick(venues);
    const region = rng.pick(["Virginia's", "our city's", "the county's", "our state's"]);
    return {
      id: `ps1c3d:${venue}:${region}`,
      q: `A poll at a ${venue} asks for ${region} favorite ${cat}. What bias occurs?`,
      a: `${over} will be over-represented.`, note: `Location strongly favors ${over.toLowerCase()} fans.`,
      html: k => cellbox(k, `A poll at a <b>${venue}</b> asks for ${region} favorite <b>${cat}</b>. How will this bias the circle graph?`, "", wline(k), `${over}'s slice will be much larger than in the true population.`)
    };
  }, x => x.id)[0];

  const it3 = [it3a, it3b, it3c, it3d];
  recItems(ctx, 3, it3, true);
  const s3 = sheet(ctx, 3, t, "Population, sample size, and bias", "Analyze how sample size, randomness, and location affect whether data represent a population.",
    k => wpCells(lettered(it3.map(it => it.html(k))), ROWS2),
    [`<span><b>Population</b> = entire group studied. <b>Sample</b> = subset surveyed to represent it.</span>`, "Population = whole group; sample = subset."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "6.PS.1.c", strand: "PS", title: "Representative Samples", levels: ["Representative or biased?", "Fix biased samples", "Population, sample size, and bias"], build: buildPS1c });

// ---------------------------------------------------------------- 6.PS.1.d  Organize & represent data in circle graphs
function buildPS1d(ctx) {
  const t = "Make Circle Graphs";

  // L1: Convert counts to exact integer percents AND exact integer central angles (2 tables × 4 slices)
  const usedTh1 = new Set();
  const d1 = ctx.gen(2, rng => {
    const ds = psGenPie(rng, { nSlices: 4, totals: [20, 40, 50, 60, 80, 100, 120, 160, 200], exactAngles: true, excludeThemes: usedTh1, descending: true });
    if (!ds) return null;
    usedTh1.add(ds.theme.key);
    return { name: ds.title, slices: ds.slices, total: ds.total, id: `ps1d1:${ds.id}` };
  }, x => x.id);
  const it1 = [];
  d1.forEach(ds => {
    ds.slices.forEach(s => {
      it1.push({ q: `${ds.name} — ${s.lab} (${s.v}/${ds.total}): percent and angle`, a: `${s.p}%, ${s.ang}°`, note: "" });
    });
  });
  recItems(ctx, 1, it1);
  const s1 = sheet(ctx, 1, t, "Find percents and degrees", "For each survey, find the percent and central angle (percent × 360°) for every category so it can be drawn in a circle graph.",
    k => d1.map((ds, idx) =>
      `<div style="margin-bottom:10pt"><div style="font-weight:700;margin-bottom:3pt">${idx + 1}) ${ds.name}</div><div class="hpair"><table class="rtbl" style="flex:1"><tr><th>Category</th><th>Count</th><th>Percent</th><th>Angle (°)</th></tr>` +
      ds.slices.map(s => `<tr><td>${s.lab}</td><td>${s.v}</td><td>${blank(k, `${s.p}%`, "xs")}</td><td>${blank(k, `${s.ang}°`, "xs")}</td></tr>`).join("") +
      `</table><div class="svgwrap">${pieSVG(ds.slices, { size: 96, showPct: k, legend: false })}</div></div></div>`
    ).join(""),
    [`<span>A full circle is <b>100%</b> and <b>360°</b>. If a slice is 25% (${frac(1, 4)}), its angle is ${frac(1, 4)} × 360° = <b>90°</b>.</span>`, "Angle = fraction × 360°."]);

  // L2: Missing slice percent summing to 100% (6 distinct themes, every slice >= 10%)
  const usedTh2 = new Set();
  const miss2 = ctx.gen(6, rng => {
    const pool = PS_THEMES.filter(th => th.cats.length >= 4 && !usedTh2.has(th.key));
    if (!pool.length) return null;
    const th = rng.pick(pool);
    const pcts = psSplitPcts(rng, 4, { step: rng.pick([1, 2, 5]), minPct: 10, allDistinct: false });
    if (!pcts) return null;
    const cats = rng.shuffle(th.cats).slice(0, 4);
    usedTh2.add(th.key);
    return {
      name: th.title,
      given: [[cats[0], pcts[0]], [cats[1], pcts[1]], [cats[2], pcts[2]]],
      miss: cats[3],
      ans: pcts[3],
      id: `ps1d2:${th.key}:${pcts.join(",")}`
    };
  }, x => x.id);
  const it2 = miss2.map(m => {
    const slices = [...m.given.map(([lab, v]) => ({ lab, v })), { lab: m.miss, v: m.ans }];
    return {
      q: `${m.name}: ${m.given.map(g => `${g[0]} ${g[1]}%`).join(", ")}. Find ${m.miss}%.`,
      a: `${m.ans}%`, note: `100% − ${100 - m.ans}% = ${m.ans}%`,
      html: k => `<div class="stack"><div class="small"><b>${m.name}:</b> ${m.given.map(g => `${g[0]} ${g[1]}%`).join(", ")}</div><div class="svgwrap">${pieSVG(slices, { size: 84, showPct: k, legend: false })}</div><div class="row"><span>${m.miss} =</span>${blank(k, `${m.ans}%`, "xs")}</div></div>`
    };
  });
  recItems(ctx, 2, it2);
  const s2 = sheet(ctx, 2, t, "Complete circle graphs (sum to 100%)", "Every circle graph adds up to 100%. Find the missing slice percent in each box.",
    k => wpCells(numbered(it2.map(it => it.html(k))), ROWS3),
    [`<span>Slices shown: 40%, 35%, 15% (sum = 90%). Missing slice = 100% − 90% = <b>10%</b>.</span>`, "100% − sum of other slices."], PB);

  // L3: Fractions of a circle (denominators <= 12 dividing 360) -> exact integer central angle & percent
  const cleanFracs = [
    [1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5],
    [1, 6], [5, 6], [1, 8], [3, 8], [5, 8], [7, 8], [1, 9], [2, 9], [4, 9], [5, 9], [7, 9], [8, 9],
    [1, 10], [3, 10], [7, 10], [9, 10], [1, 12], [5, 12], [7, 12], [11, 12]
  ];
  const usedF3 = new Set();
  const fracSlices = ctx.gen(6, (rng, idx) => {
    const [n, d] = rng.pick(cleanFracs);
    const fk = `${n}/${d}`;
    if (usedF3.has(fk)) return null;
    const deg = (360 * n) / d;
    const pVal = (100 * n) / d;
    const pct = Number.isInteger(pVal) ? `${pVal}%` : `${(Math.round(pVal * 10) / 10).toFixed(1)}%`;
    const th = rng.pick(PS_THEMES.filter(x => !x.isMoney));
    const cat = rng.pick(th.cats);
    usedF3.add(fk);
    if (idx < 3) {
      return {
        f: [n, d], deg, pct, id: `ps1d3f:${fk}:${th.key}:${cat}`,
        q: `In a ${th.title.toLowerCase()} circle graph, ${cat} is ${n}/${d} of the circle. Find its central angle and percent.`,
        a: `${deg}°, ${pct}`, note: `${n}/${d} × 360° = ${deg}°`,
        html: k => cellbox(k, `In a <b>${th.title.toLowerCase()}</b> graph, ${cat} is <b>${frac(n, d)}</b> of the circle. Find its central angle and percent.`, "", `<div class="row"><span>Angle:</span>${blank(k, `${deg}°`, "xs")}<span>Percent:</span>${blank(k, pct, "xs")}</div>`, `${n}/${d} × 360° = ${deg}°`)
      };
    }
    const mult = rng.pick([2, 3, 4, 5, 6, 8, 10]);
    const cnt = n * mult, tot = d * mult;
    return {
      f: [n, d], deg, pct, id: `ps1d3c:${cnt}/${tot}:${th.key}:${cat}`,
      q: `${cnt} out of ${tot} ${th.unit} chose ${cat}. Find its central angle and percent.`,
      a: `${deg}°, ${pct}`, note: `${cnt}/${tot} = ${n}/${d} → ${deg}°`,
      html: k => cellbox(k, `<b>${cnt} of ${tot}</b> ${th.unit} ${th.verb} <b>${cat}</b>. Find its central angle (out of 360°) and percent.`, "", `<div class="row"><span>Angle:</span>${blank(k, `${deg}°`, "xs")}<span>Percent:</span>${blank(k, pct, "xs")}</div>`, `${cnt}/${tot} = ${n}/${d} × 360° = ${deg}°`)
    };
  }, x => x.id);
  recItems(ctx, 3, fracSlices, true);
  const s3 = sheet(ctx, 3, t, "Fractions of a circle to degrees", "Find the central angle (fraction × 360°) and percent for each fraction or survey share.",
    k => wpCells(lettered(fracSlices.map(it => it.html(k))), ROWS3),
    [`<span>${frac(1, 6)} of a circle: ${frac(1, 6)} × 360° = <b>60°</b> (≈ 16.7%).</span>`, "1/6 × 360° = 60°."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "6.PS.1.d", strand: "PS", title: "Make Circle Graphs", levels: ["Find percents and degrees", "Complete circle graphs (sum to 100%)", "Fractions of a circle to degrees"], build: buildPS1d });

// ---------------------------------------------------------------- 6.PS.1.e  Analyze circle graphs
function buildPS1e(ctx) {
  const t = "Analyze Circle Graphs";

  // L1: Parametric circle graph with unique max & unique min, shuffled display order
  const c1 = ctx.gen(1, rng => psGenPie(rng, { nSlices: 4, totals: [20, 40, 50, 60, 80, 100, 120, 160, 200, 240, 300, 400], uniqueExtremes: true }), x => `ps1e1:${x.id}`)[0];
  const s1Sorted = c1.slices.slice().sort((a, b) => b.v - a.v);
  const max1 = s1Sorted[0], mid1A = s1Sorted[1], mid1B = s1Sorted[2], min1 = s1Sorted[3];
  const u1 = c1.isMoney ? "dollars" : c1.unit;
  const it1 = [
    { q: `Which category has the largest section?`, a: `${max1.lab} (${max1.p}%)`, note: "Largest percent" },
    { q: `Which category has the smallest section?`, a: `${min1.lab} (${min1.p}%)`, note: "Smallest percent" },
    { q: `How many ${u1} are in ${max1.lab}?`, a: String(max1.v), note: `${max1.p}% of ${c1.total} = ${max1.v}` },
    { q: `How many ${u1} are in ${mid1A.lab}?`, a: String(mid1A.v), note: `${mid1A.p}% of ${c1.total} = ${mid1A.v}` },
    { q: `What percent are in ${max1.lab} and ${mid1A.lab} combined?`, a: `${max1.p + mid1A.p}%`, note: `${max1.p}% + ${mid1A.p}%` },
    { q: `How many more ${u1} are in ${max1.lab} than in ${mid1B.lab}?`, a: String(max1.v - mid1B.v), note: `${max1.v} − ${mid1B.v}` }
  ];
  recItems(ctx, 1, it1);
  const s1 = sheet(ctx, 1, t, "Read and compute from a circle graph", `Use the circle graph (${c1.title}) to answer each question.`,
    k => `<div class="svgcenter" style="margin-bottom:6pt">${pieSVG(c1.slices, { size: 136, showPct: true, legend: true })}</div>` +
      `<div class="qrows">${it1.map((it, i) => `<div class="mrow"><span class="qn">${i + 1})</span><span class="mt">${it.q}</span>${blank(k, it.a, "m")}</div>`).join("")}</div>`,
    [`<span>To find a count from a percent: multiply <b>percent × total</b>. Example: 25% of 40 = 0.25 × 40 = <b>10</b>.</span>`, "Count = percent × total."]);

  // L2: Distinct parametric circle graph + fractions, ratios, scaling predictions
  const excl2 = new Set([c1.theme.key]);
  const c2 = ctx.gen(1, rng => psGenPie(rng, { nSlices: 4, totals: [20, 40, 50, 60, 80, 100, 120, 160, 200, 300, 400], uniqueExtremes: true, excludeThemes: excl2 }), x => `ps1e2:${x.id}`)[0];
  const s2Sorted = c2.slices.slice().sort((a, b) => b.v - a.v);
  const a2 = s2Sorted[0], b2 = s2Sorted[1], d2 = s2Sorted[2], e2 = s2Sorted[3];
  const gAE = gcd(a2.v, e2.v);
  const scaleMult = ctx.rng.pick([2, 3, 4]);
  const u2 = c2.isMoney ? "dollars" : c2.unit;
  const it2 = [
    { q: `Write the fraction (simplest form) for ${a2.lab}.`, a: textVal(new Q(a2.v, c2.total)), note: `${a2.p}/100` },
    { q: `How many ${u2} are in ${b2.lab} and ${d2.lab} combined?`, a: String(b2.v + d2.v), note: `${b2.v} + ${d2.v}` },
    { q: `What percent are NOT in ${a2.lab}?`, a: `${100 - a2.p}%`, note: `100% − ${a2.p}%` },
    { q: `What is the ratio of ${a2.lab} to ${e2.lab} in simplest form?`, a: `${a2.v / gAE}:${e2.v / gAE}`, note: `${a2.v}:${e2.v}` },
    { q: `If the total scaled to ${c2.total * scaleMult} with the same percents, how many ${u2} would be in ${b2.lab}?`, a: String(b2.v * scaleMult), note: `${b2.p}% of ${c2.total * scaleMult}` },
    { q: `Write one conclusion you can draw from this ${c2.theme.title.toLowerCase()} graph.`, a: `Example: ${a2.lab} is the largest share (${a2.p}%).`, note: "" }
  ];
  recItems(ctx, 2, it2);
  const s2 = sheet(ctx, 2, t, "Fractions, ratios, and predictions", `Use the circle graph (${c2.title}) to answer each question.`,
    k => `<div class="svgcenter" style="margin-bottom:6pt">${pieSVG(c2.slices, { size: 132, showPct: true, legend: true })}</div>` +
      `<div class="qrows">${it2.map((it, i) => `<div class="mrow"><span class="qn">${i + 1})</span><span class="mt">${it.q}</span>${blank(k, it.a, "m")}</div>`).join("")}</div>`,
    [`<span>"NOT in category A" = <b>100% − A%</b>. Ratios compare two slice percents or counts directly.</span>`, "Not A = 100% − A%."]);

  // L3: Parametric reverse-total, two-graph comparison, no-total conceptual, and multi-step count
  const it3a = ctx.gen(1, rng => {
    const p = rng.pick([10, 15, 20, 25, 30, 35, 40, 50]);
    const tot = rng.pick([40, 60, 80, 100, 120, 140, 160, 180, 200, 240, 300]);
    if ((tot * p) % 100 !== 0) return null;
    const part = (tot * p) / 100;
    const th = rng.pick(PS_THEMES.filter(x => !x.isMoney));
    const cat = rng.pick(th.cats);
    return {
      id: `ps1e3a:${th.key}:${cat}:${p}:${tot}`,
      q: `In a ${th.title.toLowerCase()} circle graph, ${p}% chose ${cat} and that slice represents ${part} ${th.unit}. How many ${th.unit} in all?`,
      a: `${tot} ${th.unit}`, note: `${part} ÷ ${p / 100} = ${tot}`,
      html: k => wpBody(k, { text: `In a circle graph, <b>${p}%</b> ${th.verb} <b>${cat}</b> and that equals <b>${part} ${th.unit}</b>. <b>How many ${th.unit} in all?</b>`, unit: th.unit, ans: String(tot), steps: `${part} ÷ (${p}/100) = ${tot}` })
    };
  }, x => x.id)[0];

  const it3b = ctx.gen(1, rng => {
    const scenarios = [
      ["School A", "School B", "students", "walk"],
      ["Club A", "Club B", "members", "chose Chess"],
      ["Library A", "Library B", "checkouts", "were Fiction"],
      ["Camp A", "Camp B", "campers", "chose Swim"],
      ["Team A", "Team B", "votes", "went to Blue"],
      ["Shop A", "Shop B", "orders", "were Pizza"]
    ];
    const [gA, gB, unit, act] = rng.pick(scenarios);
    const totA = rng.pick([80, 100, 120, 150, 160, 200, 250, 300]);
    const totB = rng.pick([40, 50, 60, 80, 100]);
    if (totA <= totB) return null;
    const pA = rng.pick([20, 25, 30, 35, 40]);
    const pB = rng.pick([45, 50, 55, 60, 65, 70]);
    if ((totA * pA) % 100 !== 0 || (totB * pB) % 100 !== 0) return null;
    const cA = (totA * pA) / 100, cB = (totB * pB) / 100;
    if (cA === cB) return null;
    const win = cA > cB ? `${gA} (${cA} vs. ${cB})` : `${gB} (${cB} vs. ${cA})`;
    return {
      id: `ps1e3b:${gA}:${totA}:${pA}:${totB}:${pB}`,
      q: `In ${gA} (${totA} ${unit}), ${pA}% ${act}. In ${gB} (${totB} ${unit}), ${pB}% ${act}. Which has MORE?`,
      a: win, note: `${gA}: ${cA}; ${gB}: ${cB}`,
      html: k => wpBody(k, { text: `In ${gA} (<b>${totA} ${unit}</b>), <b>${pA}%</b> ${act}. In ${gB} (<b>${totB} ${unit}</b>), <b>${pB}%</b> ${act}. <b>Which has more?</b>`, ans: win, steps: `${gA}: ${pA}% of ${totA} = ${cA}; ${gB}: ${pB}% of ${totB} = ${cB}` })
    };
  }, x => x.id)[0];

  const it3c = ctx.gen(1, rng => {
    const th = rng.pick(PS_THEMES.filter(x => !x.isMoney));
    const cat = rng.pick(th.cats);
    const pct = rng.pick([20, 25, 30, 35, 40, 45, 50]);
    const mode = rng.int(0, 1);
    if (mode === 0) {
      return {
        id: `ps1e3c0:${th.key}:${cat}:${pct}`,
        q: `A ${th.title.toLowerCase()} circle graph shows ${pct}% for ${cat} and no total. Why can't you find the exact count?`,
        a: "You need the total to convert percents to counts.", note: "Percents give relative shares only.",
        html: k => cellbox(k, `A <b>${th.title.toLowerCase()}</b> circle graph shows <b>${pct}%</b> for ${cat} and <b>no total</b>. Why can't you find the exact count?`, "", wline(k), "Percents give relative shares; you must know the whole to find counts.")
      };
    }
    return {
      id: `ps1e3c1:${th.key}:${cat}:${pct}`,
      q: `Two ${th.title.toLowerCase()} graphs both show ${pct}% for ${cat}, without totals. Must both groups have the same count? Explain.`,
      a: "No—their totals could be different.", note: `${pct}% of different totals gives different counts.`,
      html: k => cellbox(k, `Two <b>${th.title.toLowerCase()}</b> graphs both show <b>${pct}%</b> for ${cat} (no totals given). Must both groups have the same count?`, "", wline(k), `No—${pct}% of different totals produces different counts.`)
    };
  }, x => x.id)[0];

  const it3d = ctx.gen(1, rng => {
    const ds = psGenPie(rng, { nSlices: 4, totals: [40, 60, 80, 100, 120, 160, 200, 300, 400], noMoney: true });
    if (!ds) return null;
    const srt = ds.slices.slice().sort((a, b) => b.v - a.v);
    const sA = srt[0], sB = srt[1];
    const ask = rng.int(0, 2);
    if (ask === 0) {
      return {
        id: `ps1e3d0:${ds.id}`,
        q: `In a circle graph of ${ds.total} ${ds.unit}, ${sA.p}% ${ds.theme.verb} ${sA.lab}. How many is that?`,
        a: `${sA.v} ${ds.unit}`, note: `${sA.p / 100} × ${ds.total} = ${sA.v}`,
        html: k => wpBody(k, { text: `In a circle graph of <b>${ds.total} ${ds.unit}</b>, <b>${sA.p}%</b> ${ds.theme.verb} <b>${sA.lab}</b>. <b>How many ${ds.unit} is that?</b>`, unit: ds.unit, ans: String(sA.v), steps: `${sA.p}% of ${ds.total} = ${sA.v}` })
      };
    }
    if (ask === 1) {
      const comb = sA.v + sB.v;
      return {
        id: `ps1e3d1:${ds.id}`,
        q: `In a circle graph of ${ds.total} ${ds.unit}, ${sA.p}% ${ds.theme.verb} ${sA.lab} and ${sB.p}% ${ds.theme.verb} ${sB.lab}. How many in all for those two?`,
        a: `${comb} ${ds.unit}`, note: `${sA.p + sB.p}% of ${ds.total} = ${comb}`,
        html: k => wpBody(k, { text: `Out of <b>${ds.total} ${ds.unit}</b>, <b>${sA.p}%</b> ${ds.theme.verb} ${sA.lab} and <b>${sB.p}%</b> ${ds.theme.verb} ${sB.lab}. <b>How many chose either one?</b>`, unit: ds.unit, ans: String(comb), steps: `${sA.p + sB.p}% of ${ds.total} = ${comb}` })
      };
    }
    const diff = sA.v - sB.v;
    if (diff === 0) return null;
    return {
      id: `ps1e3d2:${ds.id}`,
      q: `Out of ${ds.total} ${ds.unit}, ${sA.p}% ${ds.theme.verb} ${sA.lab} and ${sB.p}% ${ds.theme.verb} ${sB.lab}. How many more for ${sA.lab}?`,
      a: `${diff} ${ds.unit}`, note: `${sA.v} − ${sB.v} = ${diff}`,
      html: k => wpBody(k, { text: `Out of <b>${ds.total} ${ds.unit}</b>, <b>${sA.p}%</b> ${ds.theme.verb} ${sA.lab} and <b>${sB.p}%</b> ${ds.theme.verb} ${sB.lab}. <b>How many more for ${sA.lab}?</b>`, unit: ds.unit, ans: String(diff), steps: `${sA.v} − ${sB.v} = ${diff}` })
    };
  }, x => x.id)[0];

  const it3 = [it3a, it3b, it3c, it3d];
  recItems(ctx, 3, it3, true);
  const s3 = sheet(ctx, 3, t, "Totals, comparisons, and conclusions", "Reason carefully about how percents and totals interact in circle graphs.",
    k => wpCells(lettered(it3.map(it => it.html(k))), ROWS2),
    [`<span>A larger percent of a smaller total can be FEWER items than a smaller percent of a larger total!</span>`, "Always check the total when comparing counts."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "6.PS.1.e", strand: "PS", title: "Analyze Circle Graphs", levels: ["Read and compute from a circle graph", "Fractions, ratios, and predictions", "Totals, comparisons, and conclusions"], build: buildPS1e });

// ---------------------------------------------------------------- 6.PS.1.f  Compare circle graphs with bar graphs, pictographs, line plots
function buildPS1f(ctx) {
  const t = "Compare Circle Graphs & Other Graphs";

  // L1: Choose the best graph (2 Circle graph, 2 Bar graph, 2 Line plot, shuffled)
  const gSlots = ctx.rng.shuffle([0, 0, 1, 1, 2, 2]);
  const gPool = ctx.gen(6, (rng, idx) => psGenGraphChoice(rng, gSlots[idx]), x => `ps1f1:${x.id}`);
  const it1 = gPool.map(x => ({ q: `Best graph: ${x.s}`, a: x.a, note: "", html: k => cellbox(k, x.s, `<div class="row">${words(k, ["Circle graph", "Bar graph", "Line plot"], x.i)}</div>`) }));
  recItems(ctx, 1, it1);
  const s1 = sheet(ctx, 1, t, "Choose the best graph", "Circle the graph type that best represents each data situation.",
    k => wpCells(numbered(it1.map(it => it.html(k))), ROWS3),
    [`<span><b>Circle graph</b>: parts of a whole (%). <b>Bar graph</b>: compare category counts. <b>Line plot</b>: numerical spread.</span>`, "Circle = % of whole; Bar = counts; Line plot = numerical spread."], PB);

  // L2: Parametric same data shown in BOTH Circle Graph and Bar Graph (3 crisp 1-word categories)
  const d2 = ctx.gen(1, rng => psGenPie(rng, { nSlices: 3, totals: [20, 25, 40, 50, 60, 80, 100, 120, 200], allDistinct: true, descending: true, noMoney: true }), x => `ps1f2:${x.id}`)[0];
  const [b0, b1, b2] = d2.slices;
  const yMax2 = Math.ceil(b0.v * 1.18);
  const qs2 = [
    { q: `Which graph makes it easier to read the EXACT count for ${b1.lab} (${b1.v})?`, a: "Bar graph", note: "Bar heights read exact frequencies directly" },
    { q: `Which graph makes it easier to see that ${b0.lab} is ${b0.p}% of the whole group?`, a: "Circle graph", note: "Circle graph slices show part-to-whole percents directly" },
    { q: `Do both graphs show the same ${d2.total} ${d2.unit}? Verify: ${b0.v} + ${b1.v} + ${b2.v} = ___.`, a: `Yes; ${d2.total}`, note: `${b0.p}% + ${b1.p}% + ${b2.p}% = 100%` },
    { q: `What percent ${d2.theme.verb} ${b2.lab}? Which graph shows this directly?`, a: `${b2.p}%; Circle graph`, note: `${b2.v}/${d2.total} = ${b2.p}%` },
    { q: `How many more ${d2.unit} are in ${b0.lab} than in ${b2.lab}? Which graph shows this faster?`, a: `${b0.v - b2.v}; Bar graph`, note: `${b0.v} − ${b2.v} = ${b0.v - b2.v}` }
  ];
  recItems(ctx, 2, qs2);
  const s2 = sheet(ctx, 2, t, "Same data, two graphs", `Both graphs display the exact same ${d2.theme.title.toLowerCase()} survey of ${d2.total} ${d2.unit}. Compare what each graph highlights best.`,
    k => `<div class="hpair" style="justify-content:center;gap:24pt;margin-bottom:8pt"><div>${pieSVG(d2.slices, { size: 112, showPct: true, legend: true })}</div><div>${barGraphSVG(d2.slices, { width: 170, height: 112, yMax: yMax2 })}</div></div>` +
      `<div class="qrows">${qs2.map((x, i) => `<div class="mrow"><span class="qn">${i + 1})</span><span class="mt">${x.q}</span>${blank(k, x.a, "m")}</div>`).join("")}</div>`,
    [`<span>Both graphs show the same data: the <b>circle graph</b> emphasizes part-to-whole %, while the <b>bar graph</b> shows exact counts.</span>`, "Circle = part-to-whole; Bar = exact counts."]);

  // L3: Parametric conversions & justifications (4 boxes)
  const it3a = ctx.gen(1, rng => {
    const ds = psGenPie(rng, { nSlices: 3, totals: [20, 25, 40, 50, 80, 100, 200], allDistinct: true, noMoney: true });
    if (!ds) return null;
    const [x0, x1, x2] = ds.slices;
    const pctAns = `${x0.p}%, ${x1.p}%, ${x2.p}%`;
    return {
      id: `ps1f3a:${ds.id}`,
      q: `A bar graph shows ${x0.v} ${x0.lab}, ${x1.v} ${x1.lab}, and ${x2.v} ${x2.lab}. Write the percents to make a circle graph.`,
      a: pctAns, note: `Total = ${ds.total}`,
      html: k => wpBody(k, { text: `A bar graph shows <b>${x0.v} ${x0.lab}, ${x1.v} ${x1.lab}, and ${x2.v} ${x2.lab}</b>. Write the percents to turn it into a <b>circle graph</b>.`, ans: pctAns, steps: `Total = ${ds.total}; ${x0.v}/${ds.total}=${x0.p}%, ${x1.v}/${ds.total}=${x1.p}%, ${x2.v}/${ds.total}=${x2.p}%` })
    };
  }, x => x.id)[0];

  const it3b = ctx.gen(1, rng => {
    const n = rng.int(18, 36);
    const numTopic = rng.pick([
      "math quiz scores", "long-jump distances", "nightly reading minutes", "backpack weights",
      "sprint times", "daily high temperatures", "shoe sizes", "books read this month"
    ]);
    return {
      id: `ps1f3b:${n}:${numTopic}`,
      q: `Why is a line plot better than a circle graph for showing ${n} students' ${numTopic}?`,
      a: "Line plots show numerical order, clusters, gaps, and outliers.", note: "",
      html: k => cellbox(k, `Why is a <b>line plot</b> better than a circle graph for showing <b>${n} students' ${numTopic}</b>?`, "", wline(k), "Line plots keep numbers in order and show spread, clusters, and outliers.")
    };
  }, x => x.id)[0];

  const it3c = ctx.gen(1, rng => {
    const totIcons = rng.pick([4, 5, 8, 10, 20, 25]);
    const validIcons = range(1, totIcons - 1).filter(ic => (ic * 100) % totIcons === 0 && (ic * 100) / totIcons >= 10 && (ic * 100) / totIcons <= 80);
    if (!validIcons.length) return null;
    const icons = rng.pick(validIcons);
    const pct = (icons * 100) / totIcons;
    const scale = rng.pick([2, 4, 5, 10]);
    const th = rng.pick(PS_THEMES.filter(x => !x.isMoney));
    const cat = rng.pick(th.cats);
    return {
      id: `ps1f3c:${th.key}:${cat}:${icons}/${totIcons}:${scale}`,
      q: `In a pictograph (1 icon = ${scale} ${th.unit}), ${cat} has ${icons} icons out of ${totIcons} total icons. What percent is ${cat} in a circle graph?`,
      a: `${pct}%`, note: `${icons}/${totIcons} = ${pct}%`,
      html: k => wpBody(k, { text: `In a pictograph (1 icon = ${scale} ${th.unit}), <b>${cat}</b> has <b>${icons} icons</b> out of <b>${totIcons} total icons</b>. <b>What percent is ${cat} in a circle graph?</b>`, ans: `${pct}%`, steps: `${icons}/${totIcons} = ${pct}%` })
    };
  }, x => x.id)[0];

  const it3d = ctx.gen(1, rng => {
    const th = rng.pick(PS_THEMES.filter(x => !x.isMoney));
    const k = rng.int(6, 14);
    const kind = rng.int(0, 2);
    let txt, a;
    if (kind === 0) {
      txt = `When comparing <b>exact counts</b> across <b>${k} ${th.title.toLowerCase()} categories</b>, why is a <b>bar graph</b> better than a circle graph?`;
      a = "Bar heights compare exact counts clearly without tiny slices.";
    } else if (kind === 1) {
      txt = `Students could pick <b>all ${th.title.toLowerCase()} options</b> they like (overlapping choices). Why use a <b>bar graph</b> instead of a circle graph?`;
      a = "Overlapping categories sum over 100%, so a circle graph won't fit.";
    } else {
      txt = `A ${th.title.toLowerCase()} survey has <b>${k} categories</b>, several under 3%. Why is a <b>bar graph</b> easier to read than a circle graph?`;
      a = "Too many small slices crowd a circle graph; bars stay legible.";
    }
    return {
      id: `ps1f3d:${kind}:${th.key}:${k}`,
      q: htmlText(txt), a, note: "",
      html: k2 => cellbox(k2, txt, "", wline(k2), a)
    };
  }, x => x.id)[0];

  const it3 = [it3a, it3b, it3c, it3d];
  recItems(ctx, 3, it3, true);
  const s3 = sheet(ctx, 3, t, "Convert and justify graph choices", "Translate data between graph types and justify which representation communicates best.",
    k => wpCells(lettered(it3.map(it => it.html(k))), ROWS2),
    [`<span>Convert counts to percents (count ÷ total) to move from a bar graph or pictograph to a circle graph.</span>`, "Count ÷ total = circle graph %."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "6.PS.1.f", strand: "PS", title: "Compare Circle Graphs & Other Graphs", levels: ["Choose the best graph", "Same data, two graphs", "Convert and justify graph choices"], build: buildPS1f });

// ---------------------------------------------------------------- 6.PS.1  Parent Review
function buildPS1(ctx) {
  const nm = namer(ctx);
  const mk = (lvl) => {
    const q1 = ctx.gen(1, rng => psGenQuestion(rng, rng.int(0, 1) === 0, nm), x => `ps1r_q:${x.id}`)[0];
    const s2 = ctx.gen(1, rng => psGenSample(rng, rng.int(0, 1) === 0), x => `ps1r_s:${x.id}`)[0];
    const d3 = ctx.gen(1, rng => {
      const tot = rng.pick([20, 40, 50, 60, 80, 100, 120, 200]);
      const p = rng.pick(tot === 50 ? [10, 20, 30, 40, 60, 70] : [10, 15, 20, 25, 30, 35, 40, 45, 50, 60]);
      const v = (tot * p) / 100;
      if (!Number.isInteger(v)) return null;
      const ang = (p * 18) / 5;
      const th = rng.pick(PS_THEMES.filter(x => !x.isMoney));
      const cat = rng.pick(th.cats);
      return { v, tot, p, ang, unit: th.unit, verb: th.verb, cat, id: `ps1r_ang:${v}/${tot}:${cat}` };
    }, x => x.id)[0];
    const d4 = ctx.gen(1, rng => psGenPie(rng, { nSlices: 3, totals: [20, 40, 50, 60, 80, 100, 120, 200], allDistinct: true, noMoney: true }), x => `ps1r_pie:${x.id}`)[0];
    const tgt4 = ctx.rng.pick(d4.slices);
    const d5 = ctx.gen(1, rng => {
      const pcts = psSplitPcts(rng, 4, { step: rng.pick([1, 2, 5]), minPct: 10 });
      if (!pcts) return null;
      return { given: pcts.slice(0, 3), ans: pcts[3], id: `ps1r_miss:${pcts.join(",")}` };
    }, x => x.id)[0];
    const g6 = ctx.gen(1, rng => {
      const gc = psGenGraphChoice(rng);
      const allG = ["Circle graph", "Bar graph", "Line plot"];
      const alt = rng.pick(allG.filter((_, i) => i !== gc.i));
      const pair = rng.shuffle([gc.a, alt]);
      return {
        txt: `Best graph for: <b>${gc.s}</b>?`,
        choices: pair,
        ci: pair.indexOf(gc.a),
        id: `ps1r_g:${gc.id}`
      };
    }, x => x.id)[0];

    return [
      { q: `Fits a circle graph? "${q1.q}"`, a: q1.ok ? "Yes" : "No", note: q1.why,
        html: k => cellbox(k, `Fits a circle graph? <i>"${q1.q}"</i>`, `<div class="row">${words(k, ["Yes", "No"], q1.ok ? 0 : 1)}</div>`) },
      { q: `Pop: ${s2.pop}. ${s2.s}: representative or biased?`, a: s2.ok ? "Representative" : "Biased", note: s2.why,
        html: k => cellbox(k, `${s2.s} (for ${s2.pop}):`, `<div class="row">${words(k, ["Representative", "Biased"], s2.ok ? 0 : 1)}</div>`) },
      { q: `${d3.v} out of ${d3.tot} ${d3.unit} ${d3.verb} ${d3.cat}. Write as a percent and central angle.`, a: `${d3.p}%, ${d3.ang}°`, note: `${d3.v}/${d3.tot} = ${d3.p}%; ${d3.p}% × 360° = ${d3.ang}°`,
        html: k => cellbox(k, `<b>${d3.v} of ${d3.tot}</b> ${d3.unit} ${d3.verb} ${d3.cat}. Find percent and angle.`, "", `<div class="row">${blank(k, `${d3.p}%`, "xs")}${blank(k, `${d3.ang}°`, "xs")}</div>`) },
      { q: `From the ${d4.title} circle graph, how many ${d4.unit} are in ${tgt4.lab} (${tgt4.p}%)?`, a: `${tgt4.v} ${d4.unit}`, note: `${tgt4.p}% of ${d4.total} = ${tgt4.v}`,
        html: k => `<div class="hpair"><div class="svgwrap">${pieSVG(d4.slices, { size: 78, showPct: true, legend: false })}</div><div class="stack"><div class="small">${d4.total} ${d4.unit} (${tgt4.lab} = ${tgt4.p}%)</div><div class="row"><span>${tgt4.lab} =</span>${blank(k, String(tgt4.v), "xs")}</div></div></div>` },
      { q: `Slices of a circle graph are ${d5.given.map(x => `${x}%`).join(", ")}. What is the 4th slice?`, a: `${d5.ans}%`, note: `100 − ${100 - d5.ans} = ${d5.ans}%`,
        html: k => cellbox(k, `Three slices are <b>${d5.given.map(x => `${x}%`).join(", ")}</b>. What is the 4th slice?`, "", `<div class="row">${blank(k, `${d5.ans}%`, "xs")}</div>`) },
      { q: htmlText(g6.txt), a: g6.choices[g6.ci], note: "",
        html: k => cellbox(k, g6.txt, `<div class="row">${words(k, g6.choices, g6.ci)}</div>`) }
    ];
  };
  return buildReview(ctx, "Circle Graphs Review", ["Mixed review", "Mixed review", "Mixed review"],
    ["Mixed review of SOL 6.PS.1 (data cycle, samples, building and analyzing circle graphs).", "Mixed review of SOL 6.PS.1. Show your work.", "Mixed review of SOL 6.PS.1. Solve and justify."],
    [[`<span>Circle graphs show parts of 100% (360°). Samples must be random to be representative.</span>`, "100% = 360°; random samples."],
     [`<span>Count = percent × total; central angle = fraction × 360°.</span>`, "Count = % × total."],
     [`<span>Circle graphs emphasize part-to-whole; bar graphs emphasize exact counts.</span>`, "Circle = %, Bar = counts."]],
    () => mk(1), () => mk(2), () => mk(3));
}
register({ code: "6.PS.1", strand: "PS", title: "Circle Graphs Review", levels: ["Mixed review", "Mixed review", "Mixed review"], parent: ["6.PS.1.a", "6.PS.1.b", "6.PS.1.c", "6.PS.1.d", "6.PS.1.e", "6.PS.1.f"], build: buildPS1 });

// ---------------------------------------------------------------- 6.PS.2.a  Mean as balance point on a dot plot
function buildPS2a(ctx) {
  const t = "Mean as a Balance Point";

  // L1: Parametrically generated 4-, 5-, and 6-dot balance plots on 0..10 (max stack <= 3)
  const b1 = ctx.gen(6, (rng, idx) => psGenBalance(rng, { nMin: idx < 3 ? 4 : 5, nMax: idx < 3 ? 4 : 6, mMin: 2, mMax: 8, maxStack: 3 }), x => `ps2a1:${x.v.join(",")}`);
  const it1 = b1.map(x => ({
    q: `Dot plot has dots at ${x.v.join(", ")}. Find the balance point (mean).`,
    a: String(x.m), note: `Sum = ${sum(x.v)}, ÷ ${x.v.length} = ${x.m} (left dist = right dist = ${x.leftD})`,
    html: k => `<div class="stack"><div class="svgwrap">${balanceDotPlotSVG(x.v, { min: 0, max: 10, mean: x.m, keyFulcrum: k, interactive: !k, mode: "fulcrum", targetVal: x.m, width: 250, height: 68 })}</div><div class="row"><span>Balance point (mean):</span>${blank(k, String(x.m), "xs")}</div>${kstep(k, `Left dist = ${x.leftD}, Right dist = ${x.leftD}`)}</div>`
  }));
  recItems(ctx, 1, it1);
  const s1 = sheet(ctx, 1, t, "Find the balance point", "The mean is the balance point of a dot plot: the total distance of dots to the left equals the total distance to the right. Click the number line to place the ▲ at the balance point.",
    k => wpCells(numbered(it1.map(it => it.html(k))), ROWS3),
    [`<span class="svgwrap">${balanceDotPlotSVG([2, 4, 8, 10], { min: 1, max: 10, mean: 6, showFulcrum: true, width: 175, height: 52 })}</span><span>Left: (6−2)+(6−4)=<b>6</b>. Right: (8−6)+(10−6)=<b>6</b>. Balances at <b>6</b>!</span>`, "Left distance = right distance = 6 → mean is 6."], PB);

  // L2: Parametrically generated 3-dot or 4-dot missing-dot balance puzzles on 0..10
  const miss2 = ctx.gen(6, rng => psGenAddDot(rng, { mMin: 3, mMax: 7, maxStack: 2 }), x => `ps2a2:${x.given.join(",")}:${x.m}`);
  const it2 = miss2.map(x => {
    const ord = x.n === 4 ? "4th" : "5th";
    const needSum = x.n * x.m;
    return {
      q: `${x.n - 1} dots are at ${x.given.join(", ")}. Where must a ${ord} dot go so the balance point (mean) is ${x.m}?`,
      a: String(x.ans), note: `${x.n} × ${x.m} = ${needSum}; ${needSum} − ${sum(x.given)} = ${x.ans}`,
      html: k => `<div class="stack"><div class="small">Click to add 1 dot so it balances at <b>${x.m}</b>:</div><div class="svgwrap">${balanceDotPlotSVG(k ? [...x.given, x.ans] : x.given, { min: 0, max: 10, mean: x.m, showFulcrum: true, interactive: !k, mode: "addDot", targetVal: x.ans, width: 250, height: 64 })}</div><div class="row"><span>${ord} dot at:</span>${blank(k, String(x.ans), "xs")}</div>${kstep(k, `Total needed: ${x.n}×${x.m}=${needSum} → ${x.ans}`)}</div>`
    };
  });
  recItems(ctx, 2, it2);
  const s2 = sheet(ctx, 2, t, "Place a dot to balance", "Find where to place one more dot on each line plot so the data balances on the ▲ triangle.",
    k => wpCells(numbered(it2.map(it => it.html(k))), ROWS3),
    [`<span>Dots at 2, 4, 7 need mean 5 (4 dots → sum 20). 20 − 13 = <b>7</b>.</span>`, "Sum = 4×5 = 20; 20−13 = 7."], PB);

  // L3: Parametrize ALL 4 balance-point reasoning problems
  const it3a = ctx.gen(1, rng => {
    const bp = psGenBalance(rng, { nMin: 4, nMax: 5, mMin: 3, mMax: 7, maxStack: 2 });
    if (!bp) return null;
    const isTrue = rng.int(0, 1) === 0;
    const cand = isTrue ? bp.m : bp.m + rng.pick([-1, 1]);
    if (cand <= bp.v[0] || cand >= bp.v[bp.v.length - 1]) return null;
    const lTerms = bp.v.filter(z => z < cand).map(z => cand - z);
    const rTerms = bp.v.filter(z => z > cand).map(z => z - cand);
    if (!lTerms.length || !rTerms.length) return null;
    const lSum = sum(lTerms), rSum = sum(rTerms);
    const lStr = lTerms.length > 1 ? `${lTerms.join("+")} = ${lSum}` : String(lSum);
    const rStr = rTerms.length > 1 ? `${rTerms.join("+")} = ${rSum}` : String(rSum);
    return {
      id: `ps2a3a:${bp.v.join(",")}:${cand}`,
      q: `Dots are at ${bp.v.join(", ")}. Test whether ${cand} is the balance point by comparing left and right distances.`,
      a: isTrue ? `Balances (Left = ${lSum}, Right = ${rSum})` : `Does not balance (Left = ${lSum}, Right = ${rSum})`,
      note: isTrue ? `Equal distances: ${lSum} = ${rSum}` : `${lSum} ≠ ${rSum} (true balance is ${bp.m})`,
      html: k => cellbox(k, `Dots are at <b>${bp.v.join(", ")}</b>. Test whether <b>${cand}</b> is the balance point by adding distances left and right.`, `<div class="row"><span>Left sum:</span>${blank(k, lStr, "s")}<span>Right sum:</span>${blank(k, rStr, "s")}</div>`, `<div class="row">${words(k, ["Balances", "Does not balance"], isTrue ? 0 : 1)}</div>`)
    };
  }, x => x.id)[0];

  const it3b = ctx.gen(1, rng => {
    const bp = psGenBalance(rng, { nMin: 4, nMax: 4, mMin: 3, mMax: 7, maxStack: 1, minSpread: 5 });
    if (!bp) return null;
    const shift = rng.pick([1, 2]);
    const leftVal = bp.v[0], rightVal = bp.v[3];
    const dirIn = rng.int(0, 1) === 0;
    const newLeft = dirIn ? leftVal + shift : leftVal - shift;
    const newRight = dirIn ? rightVal - shift : rightVal + shift;
    if (newLeft < 0 || newLeft > 10 || newRight < 0 || newRight > 10) return null;
    const moveWord = dirIn ? "right" : "left";
    const counterWord = dirIn ? "Left" : "Right";
    return {
      id: `ps2a3b:${bp.v.join(",")}:${shift}:${dirIn}`,
      q: `Dots at ${bp.v.join(", ")} balance at ${bp.m}. Move ${leftVal} ${moveWord} by ${shift} (to ${newLeft}). Where must ${rightVal} move to stay balanced at ${bp.m}?`,
      a: `${counterWord} ${shift} to ${newRight}`, note: "Keep total left and right distances equal.",
      html: k => cellbox(k, `Dots at <b>${bp.v.join(", ")}</b> balance at <b>${bp.m}</b>. Move the dot at ${leftVal} ${moveWord} to ${newLeft}. Where must the dot at ${rightVal} move to stay balanced at ${bp.m}?`, "", `<div class="row">${blank(k, `${counterWord} ${shift} to ${newRight}`, "m")}</div>`)
    };
  }, x => x.id)[0];

  const it3c = ctx.gen(1, rng => {
    const n = rng.pick([4, 5, 6]);
    const m = rng.int(3, 8);
    const d = rng.pick([1, 2, 3]);
    const claims = [
      { id: "gt", q: `Can all ${n} dots on a line plot be strictly greater than the balance point ${m}? Explain.`, a: "No (zero distance on the left to balance the right)", yi: 1,
        txt: `Can all <b>${n} dots</b> on a line plot be <b>strictly greater</b> than the mean (${m})? Explain using balance.`, step: "There would be zero distance on the left to balance the right." },
      { id: "lt", q: `Can all ${n} dots on a line plot be strictly less than the balance point ${m}? Explain.`, a: "No (zero distance on the right to balance the left)", yi: 1,
        txt: `Can all <b>${n} dots</b> on a line plot be <b>strictly less</b> than the mean (${m})? Explain using balance.`, step: "There would be zero distance on the right to balance the left." },
      { id: "on", q: `If ${n} dots balance at ${m}, must there be a dot located directly at ${m}? Explain.`, a: "No (dots on both sides can balance with no dot at the mean)", yi: 1,
        txt: `If <b>${n} dots</b> balance at <b>${m}</b>, must there be a dot placed directly on <b>${m}</b>? Explain.`, step: `No—dots spaced equally on both sides balance at ${m} with none on ${m}.` },
      { id: "addm", q: `If ${n} dots balance at ${m} and you add one dot at ${m}, does the balance point change? Explain.`, a: "No (distance 0 adds 0 to both sides)", yi: 1,
        txt: `If <b>${n} dots</b> balance at <b>${m}</b> and you add a dot directly at <b>${m}</b>, does the balance point move? Explain.`, step: `A dot at ${m} has distance 0, so left and right stay equal.` },
      { id: "sh", q: `If all ${n} dots move ${d} units right, does the balance point also move ${d} units right? Explain.`, a: `Yes (every value increases by ${d})`, yi: 0,
        txt: `If every one of <b>${n} dots</b> moves <b>${d} units right</b>, does the balance point also move ${d} units right? Explain.`, step: `All distances to the new fulcrum stay equal when everything shifts by +${d}.` }
    ];
    const cl = rng.pick(claims);
    return {
      id: `ps2a3c:${cl.id}:${n}:${m}:${d}`,
      q: cl.q, a: cl.a, note: cl.step,
      html: k => cellbox(k, cl.txt, `<div class="row">${words(k, ["Yes", "No"], cl.yi)}</div>`, wline(k), cl.step)
    };
  }, x => x.id)[0];

  const it3d = ctx.gen(1, rng => {
    const n = rng.pick([3, 4, 5, 6]);
    const m = rng.int(4, 24);
    const needSum = n * m;
    const ex = n === 3 ? [m - 2, m, m + 2]
      : n === 4 ? [m - 3, m - 1, m + 1, m + 3]
      : n === 5 ? [m - 2, m - 1, m, m + 1, m + 2]
      : [m - 3, m - 2, m - 1, m + 1, m + 2, m + 3];
    const kind = rng.pick(["whole numbers", "quiz scores", "game points", "lap counts", "book counts", "temperatures"]);
    return {
      id: `ps2a3d:${n}:${m}:${kind}`,
      q: `Create ${n} different ${kind} that have a balance point (mean) of ${m}.`,
      a: `Example: ${ex.join(", ")} (any ${n} distinct with sum ${needSum})`, note: `Sum must be ${n} × ${m} = ${needSum}`,
      html: k => cellbox(k, `Choose <b>${n} different ${kind}</b> whose balance point (mean) is <b>${m}</b>.`, "", `<div class="row">${blank(k, ex.join(", "), "m")}</div>`, `Any ${n} distinct values summing to ${needSum}.`)
    };
  }, x => x.id)[0];

  const it3 = [it3a, it3b, it3c, it3d];
  recItems(ctx, 3, it3, true);
  const s3 = sheet(ctx, 3, t, "Balance-point reasoning", "Use equal left and right distances to test, adjust, and construct balanced dot plots.",
    k => wpCells(lettered(it3.map(it => it.html(k))), ROWS2),
    [`<span>If a dot moves 2 units closer to the mean on the left, a dot on the right must also move 2 units closer!</span>`, "Keep left and right total distances equal."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "6.PS.2.a", strand: "PS", title: "Mean as a Balance Point", levels: ["Find the balance point", "Place a dot to balance", "Balance-point reasoning"], build: buildPS2a });

// ---------------------------------------------------------------- 6.PS.2.b  Effect of adding, removing, or changing a value
function statsOf(arr) {
  const s = arr.slice().sort((a, b) => a - b);
  const mean = sum(s) / s.length;
  const mid = Math.floor(s.length / 2);
  const median = s.length % 2 ? s[mid] : (s[mid - 1] + s[mid]) / 2;
  const freq = {}; s.forEach(x => { freq[x] = (freq[x] || 0) + 1; });
  const mx = Math.max(...Object.values(freq));
  const modes = mx > 1 ? Object.keys(freq).filter(k => freq[k] === mx).map(Number).sort((a, b) => a - b) : [];
  return { mean, median, mode: modes.length ? modes.join(", ") : "none", range: s[s.length - 1] - s[0] };
}

function buildPS2b(ctx) {
  const t = "Effects of Changing Data";

  // L1: Parametric prediction of mean direction (2 Increases, 2 Decreases, 2 Stays the same, shuffled)
  const mkPred1 = (rng, wantOut) => {
    const m = rng.int(10, 85);
    const d = rng.int(4, Math.min(25, m - 2));
    if (wantOut === 2) {
      // Stays the same: ADD m or REMOVE m
      const isAdd = rng.int(0, 1) === 0;
      const s = isAdd
        ? `A data set has a mean of ${m}. You ADD the value ${m}.`
        : `A data set has a mean of ${m}. You REMOVE one value of ${m}.`;
      const why = isAdd ? `Adding a value equal to the mean (${m}) leaves it unchanged` : `Removing a value equal to the mean (${m}) keeps it at ${m}`;
      return { s, a: "Stays the same", i: 2, why, id: `ps2b1:2:${isAdd}:${m}` };
    }
    const op = rng.pick(["add", "remove", "change"]);
    if (wantOut === 0) {
      // Increases
      if (op === "add") return { s: `A data set has a mean of ${m}. You ADD the value ${m + d}.`, a: "Increases", i: 0, why: `${m + d} > ${m} pulls the mean up`, id: `ps2b1:0:add:${m}:${d}` };
      if (op === "remove") return { s: `A data set has a mean of ${m}. You REMOVE a low value, ${m - d}.`, a: "Increases", i: 0, why: `Removing ${m - d} (below ${m}) raises the mean`, id: `ps2b1:0:rem:${m}:${d}` };
      const a = rng.int(Math.max(2, m - 10), m + 5), b = a + d;
      return { s: `A data set has a mean of ${m}. You CHANGE one value from ${a} to ${b}.`, a: "Increases", i: 0, why: `Total increases by ${d}, so the mean rises`, id: `ps2b1:0:chg:${m}:${a}:${b}` };
    }
    // Decreases
    if (op === "add") return { s: `A data set has a mean of ${m}. You ADD the value ${m - d}.`, a: "Decreases", i: 1, why: `${m - d} < ${m} pulls the mean down`, id: `ps2b1:1:add:${m}:${d}` };
    if (op === "remove") return { s: `A data set has a mean of ${m}. You REMOVE a high value, ${m + d}.`, a: "Decreases", i: 1, why: `Removing ${m + d} (above ${m}) lowers the mean`, id: `ps2b1:1:rem:${m}:${d}` };
    const b = rng.int(Math.max(2, m - 10), m + 5), a = b + d;
    return { s: `A data set has a mean of ${m}. You CHANGE one value from ${a} to ${b}.`, a: "Decreases", i: 1, why: `Total drops by ${d}, so the mean drops`, id: `ps2b1:1:chg:${m}:${a}:${b}` };
  };
  const outSlots = ctx.rng.shuffle([0, 0, 1, 1, 2, 2]);
  const pred1 = ctx.gen(6, (rng, idx) => mkPred1(rng, outSlots[idx]), x => x.id);
  const it1 = pred1.map(x => ({ q: `${x.s} What happens to the mean?`, a: x.a, note: x.why, ...x }));
  recItems(ctx, 1, it1);
  const s1 = sheet(ctx, 1, t, "Predict how the mean changes", "Circle whether the mean Increases, Decreases, or Stays the same after each change.",
    k => `<div class="qrows">${it1.map((it, i) => `<div style="padding:3pt 0"><div class="mrow"><span class="qn">${i + 1})</span><span class="mt">${it.s}</span>${words(k, ["Increases", "Decreases", "Stays the same"], it.i)}</div>${kstep(k, it.why)}</div>`).join("")}</div>`,
    [`<span>Adding a value <b>above</b> the mean pulls it up; <b>below</b> pulls it down; <b>equal</b> keeps it unchanged.</span>`, "Above → up; below → down; equal → same."]);

  // L2: Parametric before/after mean & median computation (4 cases covering add, remove, change)
  const actOrder = ctx.rng.shuffle(["add", "remove", "change", ctx.rng.pick(["add", "remove", "change"])]);
  const cases2 = ctx.gen(4, (rng, idx) => psGenDataChange(rng, actOrder[idx]), x => `ps2b2:${x.id}`);
  const it2 = cases2.map(c => {
    const oldS = statsOf(c.arr), newS = statsOf(c.next);
    return {
      q: `${c.lab}: ${c.arr.join(", ")}. Then ${c.act}. Old & new mean and median?`,
      a: `Mean: ${fmtDec(oldS.mean)}→${fmtDec(newS.mean)}; Median: ${fmtDec(oldS.median)}→${fmtDec(newS.median)}`,
      note: `Old mode: ${oldS.mode}; New mode: ${newS.mode}`,
      html: k => `<div class="stack"><div>${c.lab}: <b>${c.arr.join(", ")}</b>. Change: <b>${c.act}</b>.</div><table class="rtbl"><tr><th>Measure</th><th>Before</th><th>After</th></tr><tr><td>Mean</td><td>${blank(k, fmtDec(oldS.mean), "xs")}</td><td>${blank(k, fmtDec(newS.mean), "xs")}</td></tr><tr><td>Median</td><td>${blank(k, fmtDec(oldS.median), "xs")}</td><td>${blank(k, fmtDec(newS.median), "xs")}</td></tr></table></div>`
    };
  });
  recItems(ctx, 2, it2);
  const s2 = sheet(ctx, 2, t, "Compute before and after", "Calculate the mean and median BEFORE and AFTER each change to the data set.",
    k => wpCells(numbered(it2.map(it => it.html(k))), ROWS2),
    [`<span>Data 4, 6, 8 (mean 6, median 6). Add 14 → mean = 32÷4 = <b>8</b>, median = (6+8)÷2 = <b>7</b>.</span>`, "Recalculate sum ÷ count for the new mean."], PB);

  // L3: Parametrize ALL 4 target-mean & deeper-effect problems
  const it3a = ctx.gen(1, rng => {
    const ctxs = [
      { nm: "quiz scores", lo: 72, hi: 92 }, { nm: "game points", lo: 12, hi: 28 },
      { nm: "reading minutes", lo: 20, hi: 45 }, { nm: "bowling scores", lo: 75, hi: 115 },
      { nm: "daily laps", lo: 8, hi: 18 }, { nm: "temperatures (°F)", lo: 55, hi: 80 }
    ];
    const c = rng.pick(ctxs);
    const n = rng.pick([4, 5]);
    const targetM = rng.int(c.lo + 4, c.hi - 4);
    const given = [];
    for (let i = 0; i < n - 1; i++) given.push(targetM + rng.int(-6, 6));
    const ans = n * targetM - sum(given);
    if (ans < c.lo - 5 || ans > c.hi + 12 || ans < 1) return null;
    const ord = n === 4 ? "4th" : "5th";
    const cntW = n === 4 ? "Three" : "Four";
    return {
      id: `ps2b3a:${c.nm}:${given.join(",")}:${targetM}`,
      q: `${cntW} ${c.nm} are ${given.join(", ")}. What ${ord} value gives a mean of ${targetM}?`,
      a: String(ans), note: `${n}×${targetM} = ${n * targetM}; ${n * targetM} − ${sum(given)} = ${ans}`,
      html: k => wpBody(k, { text: `${cntW} ${c.nm} are <b>${given.join(", ")}</b>. <b>What ${ord} value gives a mean of ${targetM}?</b>`, ans: String(ans), steps: `${n}×${targetM}=${n * targetM}; ${n * targetM}−${sum(given)}=${ans}` })
    };
  }, x => x.id)[0];

  const it3b = ctx.gen(1, rng => {
    const m = rng.int(6, 25);
    const d1 = rng.int(1, 2), d2 = rng.int(d1 + 1, d1 + 3);
    const arr = [m - d2, m - d1, m, m + d1, m + d2];
    if (arr[0] < 1) return null;
    const jump = rng.pick([10, 15, 20, 25]);
    const oldHi = arr[4], newHi = oldHi + jump;
    const newM = m + jump / 5;
    return {
      id: `ps2b3b:${arr.join(",")}:${newHi}`,
      q: `In ${arr.join(", ")}, change ${oldHi} to ${newHi}. Find the new mean and new median.`,
      a: `Mean ${m}→${newM}; Median stays ${m}`, note: `Mean shifts by +${jump / 5}; median stays ${m}.`,
      html: k => cellbox(k, `In <b>${arr.join(", ")}</b>, change <b>${oldHi} to ${newHi}</b>. Find the new mean and new median.`, `<div class="row"><span>New mean:</span>${blank(k, String(newM), "xs")}<span>New median:</span>${blank(k, String(m), "xs")}</div>`, "", `Mean: ${m}→${newM} (+${jump / 5}); Median stays ${m}!`)
    };
  }, x => x.id)[0];

  const it3c = ctx.gen(1, rng => {
    const base = rng.int(4, 24);
    const step = rng.pick([1, 2, 3]);
    const a = base, b = base + step, c = base + 2 * step, d = base + 3 * step;
    const arr = [a, a, b, c, d];
    const modeKind = rng.int(0, 1);
    if (modeKind === 0) {
      return {
        id: `ps2b3c0:${arr.join(",")}:${b}`,
        q: `Data: ${arr.join(", ")}. Add one more ${b}. What is the new mode?`,
        a: `${a} and ${b} (two modes)`, note: `Both ${a} and ${b} appear twice.`,
        html: k => cellbox(k, `Data: <b>${arr.join(", ")}</b>. Add one more <b>${b}</b>. What is the new mode?`, "", `<div class="row">${blank(k, `${a} and ${b} (two modes)`, "m")}</div>`)
      };
    }
    const arr2 = [a, b, c, d];
    return {
      id: `ps2b3c1:${arr2.join(",")}:${c}`,
      q: `Data: ${arr2.join(", ")} (no mode). Add one more ${c}. What is the new mode?`,
      a: String(c), note: `${c} now appears twice.`,
      html: k => cellbox(k, `Data: <b>${arr2.join(", ")}</b> (no mode). Add one more <b>${c}</b>. What is the new mode?`, "", `<div class="row">${blank(k, String(c), "s")}</div>`)
    };
  }, x => x.id)[0];

  const it3d = ctx.gen(1, rng => {
    const n = rng.pick([5, 6]);
    const m = rng.int(10, 35);
    const newM = m + rng.pick([-3, -2, -1, 1, 2, 3]);
    const remVal = n * m - (n - 1) * newM;
    if (remVal < 1 || remVal > 95 || remVal === m) return null;
    const wordsN = n === 5 ? "Five" : "Six";
    return {
      id: `ps2b3d:${n}:${m}:${remVal}`,
      q: `${wordsN} numbers have a mean of ${m}. Remove ${remVal}. What is the new mean?`,
      a: String(newM), note: `${n}×${m}=${n * m}; ${n * m}−${remVal}=${(n - 1) * newM}; ÷${n - 1}=${newM}`,
      html: k => wpBody(k, { text: `${wordsN} numbers have a mean of <b>${m}</b>. Remove the number <b>${remVal}</b>. <b>What is the new mean?</b>`, ans: String(newM), steps: `${n * m} − ${remVal} = ${(n - 1) * newM}; ÷ ${n - 1} = ${newM}` })
    };
  }, x => x.id)[0];

  const it3 = [it3a, it3b, it3c, it3d];
  recItems(ctx, 3, it3, true);
  const s3 = sheet(ctx, 3, t, "Target means and deeper effects", "Solve each problem involving adding, removing, or changing a single data value.",
    k => wpCells(lettered(it3.map(it => it.html(k))), ROWS2),
    [`<span>Total = mean × count. Use this to find a missing score or the new total after removing a value.</span>`, "Sum = mean × count."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "6.PS.2.b", strand: "PS", title: "Effects of Changing Data", levels: ["Predict how the mean changes", "Compute before and after", "Target means and deeper effects"], build: buildPS2b });

// ---------------------------------------------------------------- 6.PS.2.c  Outliers & their effects
function buildPS2c(ctx) {
  const t = "Outliers and Their Effects";

  // L1: Identify the outlier (3 high + 3 low outliers, shuffled)
  const dir1 = ctx.rng.shuffle(["high", "high", "high", "low", "low", "low"]);
  const o1 = ctx.gen(6, (rng, idx) => psGenOutlier(rng, { dir: dir1[idx], shuffle: true }), x => `ps2c1:${x.id}`);
  const it1 = o1.map(x => ({
    q: `Identify the outlier in: ${x.arr.join(", ")}`, a: String(x.out), note: `${x.out} is far from the cluster around ${x.center}`,
    ...x
  }));
  recItems(ctx, 1, it1);
  const s1 = sheet(ctx, 1, t, "Spot the outlier", "An outlier is a data value much greater or much less than the rest of the data. Write the outlier in each set.",
    k => `<div class="qrows">${it1.map((it, i) => `<div class="mrow"><span class="qn">${i + 1})</span><span class="mt" style="font-size:15pt"><b>${it.arr.join(",  ")}</b></span><span>Outlier:</span>${blank(k, it.a, "xs")}</div>`).join("")}</div>`,
    [`<span>In <b>12, 13, 14, 13, 45</b>, the outlier is <b>45</b> because it sits far above the cluster around 13.</span>`, "45 is far from 12–14."]);

  // L2: Compare mean, median, range WITH vs WITHOUT outlier (exact integer means both ways!)
  const dir2 = ctx.rng.shuffle(["high", "high", "low", "low"]);
  const o2 = ctx.gen(4, (rng, idx) => psGenOutlier(rng, { dir: dir2[idx], shuffle: false }), x => `ps2c2:${x.id}`);
  const it2 = o2.map(x => {
    const wS = statsOf(x.arr), woArr = x.arr.filter(v => v !== x.out), woS = statsOf(woArr);
    return {
      q: `Data ${x.arr.join(", ")} (outlier ${x.out}). Mean, median, range with vs without outlier?`,
      a: `With: mean ${fmtDec(wS.mean)}, med ${fmtDec(wS.median)}, rng ${wS.range} | Without: mean ${fmtDec(woS.mean)}, med ${fmtDec(woS.median)}, rng ${woS.range}`,
      note: "Mean and range change dramatically; median barely changes.",
      html: k => `<div class="stack"><div>Data: <b>${x.arr.join(", ")}</b> (outlier: <b>${x.out}</b>)</div><table class="rtbl"><tr><th>Measure</th><th>With ${x.out}</th><th>Without ${x.out}</th></tr><tr><td>Mean</td><td>${blank(k, fmtDec(wS.mean), "xs")}</td><td>${blank(k, fmtDec(woS.mean), "xs")}</td></tr><tr><td>Median</td><td>${blank(k, fmtDec(wS.median), "xs")}</td><td>${blank(k, fmtDec(woS.median), "xs")}</td></tr><tr><td>Range</td><td>${blank(k, String(wS.range), "xs")}</td><td>${blank(k, String(woS.range), "xs")}</td></tr></table></div>`
    };
  });
  recItems(ctx, 2, it2);
  const s2 = sheet(ctx, 2, t, "With vs. without the outlier", "Compute the mean, median, and range both WITH and WITHOUT the outlier. Notice which measures change the most!",
    k => wpCells(numbered(it2.map(it => it.html(k))), ROWS2),
    [`<span>Outliers pull the <b>mean</b> and stretch the <b>range</b>, while the <b>median</b> stays near the cluster.</span>`, "Outliers affect mean & range most."], PB);

  // L3: Parametrize ALL 4 measure-of-center & outlier reasoning problems
  const it3a = ctx.gen(1, rng => {
    const topic = rng.pick([
      "quiz scores", "daily temperatures", "commute times", "book lengths", "ages at a camp",
      "weekly allowances", "sprint times", "game points", "lap counts", "rainfall totals",
      "backpack weights", "reading minutes", "shoe prices", "ticket prices"
    ]);
    const ox = psGenOutlier(rng, { shuffle: false });
    if (!ox) return null;
    const n = rng.int(6, 15);
    const kind = ox.dir === "high" ? "very high" : "very low";
    return {
      id: `ps2c3a:${topic}:${n}:${ox.center}:${ox.out}`,
      q: `In a set of ${n} ${topic} clustered near ${ox.center}, one value is a ${kind} outlier (${ox.out}). Which measure of center shifts MORE: mean or median? Explain.`,
      a: "Mean", note: "The mean adds every value, so an extreme value pulls it.",
      html: k => cellbox(k, `In <b>${n} ${topic}</b> clustered near <b>${ox.center}</b>, one value is a <b>${kind} outlier (${ox.out})</b>. Which measure of center shifts <b>more</b>? Explain.`, `<div class="row">${words(k, ["Mean", "Median"], 0)}</div>`, wline(k), "The mean includes every value in its sum; the median uses only the middle.")
    };
  }, x => x.id)[0];

  const it3b = ctx.gen(1, rng => {
    const real = [
      { lab: "Home prices", pre: "$", suf: "k", lo: 180, hi: 260, jump: 600 },
      { lab: "Weekly allowances", pre: "$", suf: "", lo: 12, hi: 24, jump: 65 },
      { lab: "Restaurant entrees", pre: "$", suf: "", lo: 14, hi: 22, jump: 55 },
      { lab: "Book page counts", pre: "", suf: "", lo: 120, hi: 180, jump: 350 },
      { lab: "Commute times (min)", pre: "", suf: "", lo: 15, hi: 28, jump: 60 },
      { lab: "Charity donations", pre: "$", suf: "", lo: 20, hi: 35, jump: 150 },
      { lab: "Dog weights (lb)", pre: "", suf: "", lo: 18, hi: 32, jump: 85 },
      { lab: "Concert tickets", pre: "$", suf: "", lo: 35, hi: 55, jump: 180 }
    ];
    const r = rng.pick(real);
    const c = rng.int(r.lo, r.hi);
    const vals = [c - 4, c - 2, c, c + 2, c + r.jump];
    const fmtV = v => `${r.pre}${v}${r.suf}`;
    const listStr = vals.map(fmtV).join(", ");
    return {
      id: `ps2c3b:${r.lab}:${c}`,
      q: `${r.lab}: ${listStr}. Which better represents a typical value: mean or median?`,
      a: `Median (${fmtV(c)})`, note: `${fmtV(vals[4])} is a high outlier that inflates the mean.`,
      html: k => cellbox(k, `${r.lab}: <b>${listStr}</b>. Which better represents a typical value: <b>mean</b> or <b>median</b>?`, `<div class="row">${words(k, ["Mean", "Median"], 1)}</div>`, wline(k), `Median (${fmtV(c)}) isn't skewed by the ${fmtV(vals[4])} outlier.`)
    };
  }, x => x.id)[0];

  const it3c = ctx.gen(1, rng => {
    const ox = psGenOutlier(rng, { shuffle: false });
    if (!ox) return null;
    const wS = statsOf(ox.arr), woS = statsOf(ox.clus);
    const dirW = ox.dir === "low" ? "drops" : "rises";
    return {
      id: `ps2c3c:${ox.id}`,
      q: `Data: ${ox.arr.join(", ")}. How does the outlier ${ox.out} affect the mean and range?`,
      a: `Mean ${dirW} (${woS.mean}→${wS.mean}); Range grows (${woS.range}→${wS.range})`, note: "",
      html: k => cellbox(k, `Data: <b>${ox.arr.join(", ")}</b>. How does the outlier <b>${ox.out}</b> affect the mean and the range?`, `<div class="row"><span>Mean:</span>${blank(k, `${dirW} (${woS.mean}→${wS.mean})`, "m")}</div><div class="row"><span>Range:</span>${blank(k, `grows (${woS.range}→${wS.range})`, "m")}</div>`)
    };
  }, x => x.id)[0];

  const it3d = ctx.gen(1, rng => {
    const topic = rng.pick(["Quiz scores", "Temperatures (°F)", "Lap times (sec)", "Game points", "Reading minutes", "Heights (in.)"]);
    const c = rng.int(22, 88);
    const d1 = rng.int(1, 2), d2 = rng.int(d1 + 1, d1 + 3);
    const arr = [c - d2, c - d1, c, c + d1, c + d2];
    return {
      id: `ps2c3d:${topic}:${arr.join(",")}`,
      q: `${topic}: ${arr.join(", ")}. Are there any outliers? Find the mean and median.`,
      a: `No outlier; Mean and Median are both ${c}`, note: `Symmetric cluster around ${c}.`,
      html: k => cellbox(k, `${topic}: <b>${arr.join(", ")}</b>. Are there any outliers? Find the mean and median.`, `<div class="row"><span>Outlier?</span>${words(k, ["Yes", "No"], 1)}<span>Mean/Med:</span>${blank(k, String(c), "xs")}</div>`)
    };
  }, x => x.id)[0];

  const it3 = [it3a, it3b, it3c, it3d];
  recItems(ctx, 3, it3, true);
  const s3 = sheet(ctx, 3, t, "Choosing the best measure", "Use what you know about outliers to decide whether the mean or median better describes a data set.",
    k => wpCells(lettered(it3.map(it => it.html(k))), ROWS2),
    [`<span><b>With an outlier</b> → median is usually best. <b>No outliers / symmetric</b> → mean works great!</span>`, "Outlier → median; no outlier → mean."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "6.PS.2.c", strand: "PS", title: "Outliers and Their Effects", levels: ["Spot the outlier", "With vs. without the outlier", "Choosing the best measure"], build: buildPS2c });

// ---------------------------------------------------------------- 6.PS.2  Parent Review
function buildPS2(ctx) {
  const mk = (lvl) => {
    // 1) Interactive balance dot plot (max stack <= 2 so it fits cleanly in height: 60)
    const bp = ctx.gen(1, rng => psGenBalance(rng, { nMin: 4, nMax: 5, mMin: 2, mMax: 8, maxStack: 2 }), x => `ps2r_b:${x.v.join(",")}`)[0];

    // 2) Predict mean change (Up / Down / Same)
    const p2 = ctx.gen(1, rng => {
      const m = rng.int(10, 80);
      const mode = rng.int(0, 2); // 0=Up, 1=Down, 2=Same
      const d = rng.int(4, Math.min(20, m - 2));
      if (mode === 2) {
        const isAdd = rng.int(0, 1) === 0;
        const txt = isAdd ? `A set has mean <b>${m}</b>. You add a <b>${m}</b>.` : `A set has mean <b>${m}</b>. You remove a <b>${m}</b>.`;
        return { txt, q: htmlText(txt) + " Mean goes up, down, or same?", a: "Same", ci: 2, id: `ps2r_p:2:${isAdd}:${m}` };
      }
      if (mode === 0) {
        const isAdd = rng.int(0, 1) === 0;
        const txt = isAdd ? `A set has mean <b>${m}</b>. You add <b>${m + d}</b>.` : `A set has mean <b>${m}</b>. You remove <b>${m - d}</b>.`;
        return { txt, q: htmlText(txt) + " Mean goes up, down, or same?", a: "Up", ci: 0, id: `ps2r_p:0:${isAdd}:${m}:${d}` };
      }
      const isAdd = rng.int(0, 1) === 0;
      const txt = isAdd ? `A set has mean <b>${m}</b>. You add <b>${m - d}</b>.` : `A set has mean <b>${m}</b>. You remove <b>${m + d}</b>.`;
      return { txt, q: htmlText(txt) + " Mean goes up, down, or same?", a: "Down", ci: 1, id: `ps2r_p:1:${isAdd}:${m}:${d}` };
    }, x => x.id)[0];

    // 3) Remove or add a value -> exact integer new mean
    const p3 = ctx.gen(1, rng => {
      const dc = psGenDataChange(rng, rng.pick(["remove", "add"]));
      if (!dc) return null;
      const newM = statsOf(dc.next).mean;
      const verb = dc.act.charAt(0).toUpperCase() + dc.act.slice(1);
      return {
        dc, newM,
        q: `${verb} from/to ${dc.arr.join(", ")}. Find the new mean.`,
        a: String(newM),
        steps: `${sum(dc.next)} ÷ ${dc.next.length} = ${newM}`,
        txt: dc.type === "remove"
          ? `Remove <b>${dc.act.replace("remove ", "")}</b> from <b>${dc.arr.join(", ")}</b>. <b>What is the new mean?</b>`
          : `Add <b>${dc.act.replace("add ", "")}</b> to <b>${dc.arr.join(", ")}</b>. <b>What is the new mean?</b>`,
        id: `ps2r_dc:${dc.id}`
      };
    }, x => x.id)[0];

    // 4) Identify the outlier
    const p4 = ctx.gen(1, rng => psGenOutlier(rng, { shuffle: true }), x => `ps2r_out:${x.id}`)[0];

    // 5) Mean vs Median with an outlier
    const p5 = ctx.gen(1, rng => {
      const ox = psGenOutlier(rng, { shuffle: false });
      if (!ox) return null;
      const askMode = rng.int(0, 1);
      if (askMode === 0) {
        return {
          id: `ps2r_mm0:${ox.out}:${ox.dir}`,
          q: `Which measure of center changes more when an outlier like ${ox.out} is added to a cluster around ${ox.center}?`,
          a: "Mean", ci: 0,
          txt: `Which measure of center changes <b>more</b> when a ${ox.dir} outlier (${ox.out}) is added to a cluster near ${ox.center}?`
        };
      }
      return {
        id: `ps2r_mm1:${ox.arr.join(",")}`,
        q: `Data: ${ox.arr.join(", ")}. Which measure better describes the typical value: Mean or Median?`,
        a: "Median", ci: 1,
        txt: `Data: <b>${ox.arr.join(", ")}</b>. Which better describes a typical value: <b>Mean</b> or <b>Median</b>?`
      };
    }, x => x.id)[0];

    // 6) Target-mean missing value
    const p6 = ctx.gen(1, rng => {
      const topic = rng.pick(["scores", "points", "laps", "times", "readings"]);
      const n = rng.pick([4, 5]);
      const targetM = rng.int(12, 88);
      const given = [];
      for (let i = 0; i < n - 1; i++) given.push(targetM + rng.int(-6, 6));
      const ans = n * targetM - sum(given);
      if (ans < 1 || ans > 100) return null;
      const ord = n === 4 ? "4th" : "5th";
      const cntW = n === 4 ? "Three" : "Four";
      return {
        id: `ps2r_tgt:${topic}:${given.join(",")}:${targetM}`,
        q: `${cntW} ${topic} are ${given.join(", ")}. What ${ord} value makes the mean ${targetM}?`,
        a: String(ans),
        steps: `${n}×${targetM}=${n * targetM}; ${n * targetM}−${sum(given)}=${ans}`,
        txt: `${cntW} ${topic} are <b>${given.join(", ")}</b>. <b>What ${ord} value gives a mean of ${targetM}?</b>`
      };
    }, x => x.id)[0];

    return [
      { q: `Find the balance point (mean) of dots at ${bp.v.join(", ")}.`, a: String(bp.m), note: "",
        html: k => `<div class="stack"><div class="svgwrap">${balanceDotPlotSVG(bp.v, { min: 0, max: 10, mean: bp.m, keyFulcrum: k, interactive: !k, mode: "fulcrum", targetVal: bp.m, width: 235, height: 60 })}</div><div class="row"><span>Mean =</span>${blank(k, String(bp.m), "xs")}</div></div>` },
      { q: p2.q, a: p2.a, note: "",
        html: k => cellbox(k, `${p2.txt} Does the mean go up, down, or stay the same?`, `<div class="row">${words(k, ["Up", "Down", "Same"], p2.ci)}</div>`) },
      { q: p3.q, a: p3.a, note: p3.steps,
        html: k => wpBody(k, { text: p3.txt, ans: p3.a, steps: p3.steps }) },
      { q: `Identify the outlier in ${p4.arr.join(", ")}.`, a: String(p4.out), note: "",
        html: k => cellbox(k, `Identify the <b>outlier</b> in: <b>${p4.arr.join(", ")}</b>.`, "", `<div class="row">${blank(k, String(p4.out), "xs")}</div>`) },
      { q: p5.q, a: p5.a, note: "",
        html: k => cellbox(k, p5.txt, `<div class="row">${words(k, ["Mean", "Median"], p5.ci)}</div>`) },
      { q: p6.q, a: p6.a, note: p6.steps,
        html: k => wpBody(k, { text: p6.txt, ans: p6.a, steps: p6.steps }) }
    ];
  };
  return buildReview(ctx, "Mean, Balance Point, and Outliers Review", ["Mixed review", "Mixed review", "Mixed review"],
    ["Mixed review of SOL 6.PS.2 (balance point, adding/removing/changing values, outliers).", "Mixed review of SOL 6.PS.2. Show your work.", "Mixed review of SOL 6.PS.2. Solve and justify."],
    [[`<span>The mean is the balance point where total left distance = total right distance.</span>`, "Mean = balance point."],
     [`<span>Outliers pull the mean and expand the range, while the median resists outliers.</span>`, "Outliers pull mean & range."],
     [`<span>Adding or removing a value equal to the mean leaves the mean unchanged.</span>`, "Value = mean → unchanged."]],
    () => mk(1), () => mk(2), () => mk(3));
}
register({ code: "6.PS.2", strand: "PS", title: "Mean, Balance Point, and Outliers Review", levels: ["Mixed review", "Mixed review", "Mixed review"], parent: ["6.PS.2.a", "6.PS.2.b", "6.PS.2.c"], build: buildPS2 });
