(() => {
  "use strict";

  // ============================================================================
  // Shared Local Helpers for Grade 3 PS (3.PS.1) & PFA (3.PFA.1)
  // ============================================================================

  const TEACHERS = [
    "Ms. Rivera", "Mr. Brooks", "Ms. Patel", "Mr. Kim", "Mrs. Alvarez",
    "Mr. Carter", "Ms. Nguyen", "Mr. Foster", "Ms. Morales", "Mr. Jenkins",
    "Mrs. Grant", "Mr. Bennett", "Ms. Diaz", "Mr. Cho", "Mrs. Wallace", "Mr. Reed"
  ];

  const PICTO_SYMS = ["★", "●", "▲", "◆", "♥", "■"];

  // Rich pool of Grade 3 categorical data themes (short x-axis-safe category labels)
  const DATA_THEMES = [
    { key: "pets", title: "Favorite Pets", unit: "students", qTopic: "favorite pet", cats: ["Dogs", "Cats", "Fish", "Birds", "Turtles", "Rabbits", "Hamsters"] },
    { key: "fruit", title: "Favorite Fruits", unit: "students", qTopic: "favorite fruit", cats: ["Apples", "Grapes", "Berries", "Melon", "Peaches", "Pears", "Plums"] },
    { key: "sports", title: "Favorite Sports", unit: "students", qTopic: "favorite sport", cats: ["Soccer", "Hoops", "Swim", "Track", "Tennis", "Dance", "Skating"] },
    { key: "colors", title: "Favorite Colors", unit: "students", qTopic: "favorite color", cats: ["Blue", "Green", "Red", "Purple", "Orange", "Yellow", "Teal"] },
    { key: "subjects", title: "Favorite Subjects", unit: "students", qTopic: "favorite school subject", cats: ["Math", "Art", "Music", "Science", "Reading", "Gym", "History"] },
    { key: "snacks", title: "Class Snacks", unit: "votes", qTopic: "favorite snack", cats: ["Pretzel", "Popcorn", "Crackers", "Yogurt", "Cheese", "Carrots", "Muffin"] },
    { key: "books", title: "Books Read by Genre", unit: "books", qTopic: "favorite type of book", cats: ["Mystery", "Comics", "Animals", "Space", "Sports", "Poetry", "History"] },
    { key: "weather", title: "Monthly Weather", unit: "days", qTopic: "type of weather each day", cats: ["Sunny", "Cloudy", "Rainy", "Windy", "Foggy", "Snowy"] },
    { key: "travel", title: "Way to School", unit: "students", qTopic: "way students get to school", cats: ["Bus", "Car", "Walk", "Bike", "Scooter", "Van"] },
    { key: "seasons", title: "Favorite Seasons", unit: "students", qTopic: "favorite season", cats: ["Spring", "Summer", "Fall", "Winter"] },
    { key: "games", title: "Recess Games", unit: "students", qTopic: "favorite recess game", cats: ["Tag", "Swings", "Slide", "Jump", "Chalk", "Ball"] },
    { key: "lunch", title: "Cafeteria Choices", unit: "orders", qTopic: "favorite school lunch", cats: ["Pizza", "Tacos", "Pasta", "Salad", "Wrap", "Soup", "Sub"] },
    { key: "instruments", title: "Music Instruments", unit: "students", qTopic: "favorite instrument", cats: ["Drums", "Piano", "Guitar", "Flute", "Violin", "Horn"] },
    { key: "flowers", title: "Garden Flowers", unit: "flowers", qTopic: "types of flowers in the garden", cats: ["Roses", "Tulips", "Daisies", "Lilies", "Pansies", "Poppies"] },
    { key: "bugs", title: "Park Insects Spotted", unit: "insects", qTopic: "insects spotted at the park", cats: ["Ants", "Bees", "Beetles", "Moths", "Crickets", "Spiders"] },
    { key: "drinks", title: "Picnic Drinks", unit: "cups", qTopic: "favorite picnic drink", cats: ["Water", "Juice", "Milk", "Cider", "Punch", "Cocoa"] },
    { key: "clubs", title: "After-School Clubs", unit: "members", qTopic: "favorite after-school club", cats: ["Chess", "Art", "Coding", "Drama", "Garden", "Choir"] },
    { key: "bake", title: "Bake Sale Items", unit: "items", qTopic: "items sold at the bake sale", cats: ["Cookies", "Cupcake", "Brownie", "Pie", "Donut", "Scone"] }
  ];

  // Crisp SVG tally marks (groups of 5 with diagonal slash)
  function tallySvg(n) {
    const groups = Math.floor(n / 5), rem = n % 5;
    const parts = [];
    let x = 3;
    for (let g = 0; g < groups; g++) {
      for (let i = 0; i < 4; i++) {
        parts.push(`<line x1="${x + i * 4.5}" y1="3" x2="${x + i * 4.5}" y2="17" stroke="#111" stroke-width="1.5" stroke-linecap="round"/>`);
      }
      parts.push(`<line x1="${x - 2}" y1="15" x2="${x + 15.5}" y2="5" stroke="#1d4ed8" stroke-width="1.5" stroke-linecap="round"/>`);
      x += 23;
    }
    for (let i = 0; i < rem; i++) {
      parts.push(`<line x1="${x + i * 4.5}" y1="3" x2="${x + i * 4.5}" y2="17" stroke="#111" stroke-width="1.5" stroke-linecap="round"/>`);
    }
    const W = Math.max(24, x + rem * 4.5 + 4);
    return `<span class="svgwrap"><svg width="${W.toFixed(0)}" height="20" viewBox="0 0 ${W.toFixed(0)} 20" xmlns="http://www.w3.org/2000/svg">${parts.join("")}</svg></span>`;
  }

  // Frequency / Tally Table HTML
  function freqTableHtml({ title = "", cats = [], vals = [], showTally = false, blankIdxs = [], showTotal = false, blankTotal = false, key = false, compact = false }) {
    const bSet = new Set(blankIdxs);
    const total = vals.reduce((a, b) => a + b, 0);
    const pad = compact ? ' style="padding:2px 6px;font-size:10.5pt"' : "";
    const rows = cats.map((c, i) => {
      const cntCell = bSet.has(i) ? inp(key, vals[i], { sm: true, size: 3 }) : `<b>${vals[i]}</b>`;
      return `<tr><td${pad} style="text-align:left;font-weight:700${compact ? ";padding:2px 6px;font-size:10.5pt" : ""}">${c}</td>` +
        (showTally ? `<td${pad}>${tallySvg(vals[i])}</td>` : "") +
        `<td${pad}>${cntCell}</td></tr>`;
    }).join("");
    const totRow = showTotal
      ? `<tr><td${pad} style="text-align:left;font-weight:700;background:#f8fafc">Total</td>` +
        (showTally ? `<td${pad} style="background:#f8fafc">—</td>` : "") +
        `<td${pad} style="background:#f8fafc">${blankTotal ? inp(key, total, { sm: true, size: 3 }) : `<b>${total}</b>`}</td></tr>`
      : "";
    return `<div>${title ? `<div style="font-weight:700;font-size:10.5pt;margin-bottom:2px">${title}</div>` : ""}` +
      `<table class="dtab"><tr><th${pad}>Category</th>${showTally ? `<th${pad}>Tally</th>` : ""}<th${pad}>Count</th></tr>${rows}${totRow}</table></div>`;
  }

  // Generate a scaled dataset for bar graphs or pictographs
  // Guarantees distinct max & min (when desired) and valid multiples of scale (or half-scale)
  function makeDataset(rng, { nCats = 4, scale = 2, maxMult = 6, minMult = 1, allowHalf = false, maxTotal = null, distinctAll = false, distinctExtremes = true }) {
    const pool = DATA_THEMES.filter(t => t.cats.length >= nCats);
    const theme = rng.pick(pool);
    const cats = rng.shuffle(theme.cats).slice(0, nCats);
    const vals = [];
    for (let i = 0; i < nCats; i++) {
      const m = rng.int(minMult, maxMult);
      let v = m * scale;
      if (allowHalf && (scale === 2 || scale === 10) && rng.next() < 0.45 && v + scale / 2 <= maxMult * scale) {
        v += scale / 2;
      }
      vals.push(v);
    }
    if (allowHalf && (scale === 2 || scale === 10) && vals.every(v => v % scale === 0)) {
      const idx = rng.int(0, nCats - 1);
      if (vals[idx] + scale / 2 <= maxMult * scale) vals[idx] += scale / 2;
      else if (vals[idx] - scale / 2 >= scale) vals[idx] -= scale / 2;
    }
    if (distinctAll) {
      const used = new Set();
      for (let i = 0; i < nCats; i++) {
        let tries = 0;
        while (used.has(vals[i]) && tries++ < 30) {
          vals[i] = rng.int(minMult, maxMult) * scale;
        }
        if (used.has(vals[i])) return null;
        used.add(vals[i]);
      }
    }
    const sum = vals.reduce((a, b) => a + b, 0);
    if (maxTotal !== null && sum > maxTotal) return null;
    const maxV = Math.max(...vals), minV = Math.min(...vals);
    if (distinctExtremes) {
      if (vals.filter(v => v === maxV).length !== 1) return null;
      if (vals.filter(v => v === minV).length !== 1) return null;
    }
    const maxVal = Math.ceil(maxV / scale) * scale + (maxV === maxMult * scale ? 0 : scale);
    return {
      theme,
      title: theme.title,
      unit: theme.unit,
      cats,
      vals,
      scale,
      maxVal: Math.max(scale * 4, Math.min(maxVal, (maxMult + 1) * scale)),
      sum,
      maxV,
      minV,
      maxIdx: vals.indexOf(maxV),
      minIdx: vals.indexOf(minV)
    };
  }

  // Visual Growing/Shrinking Pattern SVG (stacked/tiled squares or dots for Steps 1..k)
  function patternBlocksSvg(counts, opts = {}) {
    const shape = opts.shape || "square"; // "square" | "circle"
    const fill = opts.fill || "#93c5fd";
    const stroke = opts.stroke || "#1d4ed8";
    const maxCols = opts.cols || 4;
    const cell = opts.cell || 9;
    const compact = !!opts.compact;
    const gap = compact ? 10 : 14;
    const maxRows = Math.max(...counts.map(c => Math.ceil(c / maxCols)), 1);
    const stepW = Math.max(maxCols * cell, 22);
    const gridH = maxRows * cell;
    const labelH = compact ? 11 : 14;
    const W = counts.length * stepW + (counts.length - 1) * gap + 10;
    const Hh = gridH + labelH + 6;
    const parts = [];
    counts.forEach((cnt, sIdx) => {
      const ox = 5 + sIdx * (stepW + gap);
      for (let k = 0; k < cnt; k++) {
        const r = Math.floor(k / maxCols);
        const c = k % maxCols;
        const x = ox + c * cell;
        const y = gridH - (r + 1) * cell + 2;
        if (shape === "circle") {
          parts.push(`<circle cx="${(x + cell / 2).toFixed(1)}" cy="${(y + cell / 2).toFixed(1)}" r="${(cell * 0.38).toFixed(1)}" fill="${fill}" stroke="${stroke}" stroke-width="0.9"/>`);
        } else {
          parts.push(`<rect x="${(x + 0.7).toFixed(1)}" y="${(y + 0.7).toFixed(1)}" width="${(cell - 1.4).toFixed(1)}" height="${(cell - 1.4).toFixed(1)}" rx="1.2" fill="${fill}" stroke="${stroke}" stroke-width="0.9"/>`);
        }
      }
      if (!opts.hideLabels) {
        parts.push(`<text x="${(ox + stepW / 2).toFixed(1)}" y="${(gridH + labelH + 2).toFixed(1)}" text-anchor="middle" font-size="${compact ? 8.5 : 9.5}" font-weight="700" fill="#334155">Step ${sIdx + 1}</text>`);
      }
    });
    return `<span class="svgwrap"><svg width="${W.toFixed(0)}" height="${Hh.toFixed(0)}" viewBox="0 0 ${W.toFixed(0)} ${Hh.toFixed(0)}" xmlns="http://www.w3.org/2000/svg" font-family="AH,Arial">${parts.join("")}</svg></span>`;
  }

  // Horizontal Step/Term Pattern Table
  function patternTableHtml({ topLabel = "Step", botLabel = "Value", steps = [], vals = [], blankIdxs = [], key = false, compact = false }) {
    const bSet = new Set(blankIdxs);
    const pad = compact ? ' style="padding:2px 6px;font-size:10pt"' : "";
    const topRow = `<tr><th${pad}>${topLabel}</th>${steps.map(s => `<td${pad}><b>${s}</b></td>`).join("")}</tr>`;
    const botRow = `<tr><th${pad}>${botLabel}</th>${vals.map((v, i) => `<td${pad}>${bSet.has(i) ? inp(key, v, { sm: true, size: 3 }) : v}</td>`).join("")}</tr>`;
    return `<table class="dtab">${topRow}${botRow}</table>`;
  }

  // Build arithmetic sequence: start + i * delta (delta > 0 increasing, delta < 0 decreasing)
  function makeSeq(start, delta, len) {
    const out = [];
    for (let i = 0; i < len; i++) out.push(start + i * delta);
    return out;
  }

  function ruleText(delta) {
    return delta > 0 ? `Add ${delta}` : `Subtract ${Math.abs(delta)}`;
  }

  function seqChipHtml(terms, blankIdxs, key) {
    const bSet = new Set(blankIdxs);
    return `<div class="qrow" style="gap:5px;font-size:12.5pt;font-weight:700">` +
      terms.map((v, i) => {
        const piece = bSet.has(i) ? inp(key, v, { sm: true, size: Math.max(3, String(v).length + 1) }) : `<span>${v}</span>`;
        return piece + (i < terms.length - 1 ? `<span style="color:#64748b">,</span>` : "");
      }).join("") + `</div>`;
  }

  // ============================================================================
  // 1. SOL 3.PS.1.a — Formulate questions that require collecting data
  // ============================================================================
  const DATA_Q_TEMPLATES = [
    (t, g) => `What is the favorite recess game of students in ${t}'s Grade ${g} class?`,
    (t, g) => `How do students in ${t}'s class travel to school each morning?`,
    (t, g) => `Which fruit do Grade ${g} students pick most often at lunch?`,
    (t, g) => `What type of pet do students in ${t}'s class own?`,
    (t, g) => `Which book genre do students in Grade ${g} enjoy reading most?`,
    (t, g) => `What is the favorite season of students in ${t}'s class?`,
    (t, g) => `Which color T-shirt do Grade ${g} students want for Field Day?`,
    (t, g) => `Which after-school club do students in ${t}'s class want to join?`,
    (t, g) => `What snack do Grade ${g} students prefer for the class picnic?`,
    (t, g) => `Which musical instrument would students in ${t}'s class like to try?`,
    (t, g) => `What sport do students in Grade ${g} play most after school?`,
    (t, g) => `Which school subject is the favorite in ${t}'s class?`,
    (t, g) => `What type of weather happens on each day this month?`,
    (t, g) => `Which drink do Grade ${g} students choose most in the cafeteria?`,
    (t, g) => `Which board game do students in ${t}'s class want for rainy-day recess?`,
    (t, g) => `Which flower should Grade ${g} plant in the school garden?`
  ];

  const SINGLE_FACT_TEMPLATES = [
    (t, g, n) => `How many days are in the month of October?`,
    (t, g, n) => `What room number is ${t}'s classroom in?`,
    (t, g, n) => `How many sides does a hexagon have?`,
    (t, g, n) => `What time does the first morning bell ring at our school?`,
    (t, g, n) => `How many pennies are equal to one dollar?`,
    (t, g, n) => `What is ${n}'s birthday month?`,
    (t, g, n) => `How many minutes are in one hour?`,
    (t, g, n) => `What is the name of the principal at ${n}'s school?`,
    (t, g, n) => `How many inches are in one foot?`,
    (t, g, n) => `What color is ${n}'s backpack today?`,
    (t, g, n) => `How many legs does an octopus have?`,
    (t, g, n) => `What is the capital city of Virginia?`,
    (t, g, n) => `How many desks are in ${t}'s room right now?`,
    (t, g, n) => `What page does Chapter ${g} start on in ${n}'s book?`,
    (t, g, n) => `How many wheels are on ${n}'s bicycle?`,
    (t, g, n) => `Which day of the week comes right after Wednesday?`
  ];

  const SCENARIO_BANK = [
    {
      id: "fruit",
      goal: (t) => `${t} wants to buy the most popular fruit for a class snack.`,
      good: "Which fruit is your favorite: apple, grape, peach, or pear?",
      bad1: "How many apples are in one bag at the grocery store?",
      bad2: "Don't you agree that apples are better than pears?",
      cats: ["Apples", "Grapes", "Peaches", "Pears"]
    },
    {
      id: "fieldtrip",
      goal: (t) => `${t}'s class is voting on where to go for the spring field trip.`,
      good: "Which place would you like to visit: zoo, museum, farm, or aquarium?",
      bad1: "How many miles away is the science museum?",
      bad2: "Why is the zoo the most fun place to visit?",
      cats: ["Zoo", "Museum", "Farm", "Aquarium"]
    },
    {
      id: "books",
      goal: (t) => `The school librarian asks ${t}'s class what kinds of new books to order.`,
      good: "Which kind of book do you like best: mystery, comics, animals, or space?",
      bad1: "How many pages are in the newest space book?",
      bad2: "What is the name of our school librarian?",
      cats: ["Mystery", "Comics", "Animals", "Space"]
    },
    {
      id: "recess",
      goal: (t) => `The P.E. teacher wants to know which recess activity third graders prefer.`,
      good: "Which recess game do you like most: tag, swings, kickball, or jump rope?",
      bad1: "How many swings are on the playground?",
      bad2: "Isn't kickball way more exciting than swings?",
      cats: ["Tag", "Swings", "Kickball", "Jump Rope"]
    },
    {
      id: "pets",
      goal: (t) => `${t}'s class is making a bar graph about pets students have at home.`,
      good: "What kind of pet do you have: dog, cat, fish, bird, or none?",
      bad1: "How old is Maya's pet dog?",
      bad2: "Why are dogs the best pets to own?",
      cats: ["Dog", "Cat", "Fish", "Bird", "None"]
    },
    {
      id: "shirt",
      goal: (t) => `The third-grade teachers want to choose a Field Day T-shirt color.`,
      good: "Which shirt color do you want: blue, green, red, or purple?",
      bad1: "What color shirt is the teacher wearing today?",
      bad2: "Shouldn't everyone vote for blue shirts?",
      cats: ["Blue", "Green", "Red", "Purple"]
    },
    {
      id: "music",
      goal: (t) => `The music teacher wants to find out which instrument students want to learn.`,
      good: "Which instrument would you like to play: drums, piano, guitar, or flute?",
      bad1: "How many keys are on the classroom piano?",
      bad2: "Don't you think drums are cooler than flutes?",
      cats: ["Drums", "Piano", "Guitar", "Flute"]
    },
    {
      id: "travel",
      goal: (t) => `The safety patrol wants to graph how students arrive at school.`,
      good: "How do you usually get to school: bus, car, walk, or bike?",
      bad1: "What time does Bus 14 arrive at school?",
      bad2: "How many wheels does a school bus have?",
      cats: ["Bus", "Car", "Walk", "Bike"]
    },
    {
      id: "club",
      goal: (t) => `${t} is starting a new after-school club based on student interest.`,
      good: "Which club would you join: chess, art, coding, or garden?",
      bad1: "What day of the week does school end early?",
      bad2: "Isn't the art club better than chess club?",
      cats: ["Chess", "Art", "Coding", "Garden"]
    },
    {
      id: "lunch",
      goal: (t) => `The cafeteria manager wants to know which Friday lunch students prefer.`,
      good: "Which Friday lunch do you like best: pizza, tacos, pasta, or wrap?",
      bad1: "How much does one slice of pizza cost?",
      bad2: "Doesn't everybody love pizza the most?",
      cats: ["Pizza", "Tacos", "Pasta", "Wrap"]
    },
    {
      id: "season",
      goal: (t) => `${t}'s class is making a pictograph of students' favorite seasons.`,
      good: "Which season is your favorite: spring, summer, fall, or winter?",
      bad1: "What season comes after summer?",
      bad2: "How many months are in one year?",
      cats: ["Spring", "Summer", "Fall", "Winter"]
    },
    {
      id: "garden",
      goal: (t) => `The Science Club wants to pick which flower to plant by the entrance.`,
      good: "Which flower should we plant: roses, tulips, daisies, or lilies?",
      bad1: "How tall is the tallest sunflower on record?",
      bad2: "Don't tulips look prettier than daisies?",
      cats: ["Roses", "Tulips", "Daisies", "Lilies"]
    },
    {
      id: "snack",
      goal: (t) => `${t} wants to know which healthy snack to pack for a class hike.`,
      good: "Which trail snack do you prefer: pretzels, popcorn, carrots, or cheese?",
      bad1: "How many carrots are in the teacher's lunchbox?",
      bad2: "What time does the class hike begin?",
      cats: ["Pretzels", "Popcorn", "Carrots", "Cheese"]
    },
    {
      id: "sport",
      goal: (t) => `The coach wants to graph the sports students play on weekends.`,
      good: "Which weekend sport do you play: soccer, swim, hoops, or track?",
      bad1: "How many players are on a soccer team?",
      bad2: "Why is soccer better than swimming?",
      cats: ["Soccer", "Swim", "Hoops", "Track"]
    }
  ];

  register({
    code: "3.PS.1.a",
    strand: "PS",
    title: "Formulate Data Collection Questions",
    levels: ["L1: Survey vs. Single-Fact", "L2: Choose the Best Survey Question", "L3: Refine & Match Survey Questions"],
    build(ctx) {
      // Level 1: 5 questions — Does this question require collecting data?
      const p1 = ctx.gen(5, (rng, idx) => {
        const isData = (idx % 2 === 0) ? (rng.next() < 0.7) : (rng.next() < 0.45);
        const teacher = rng.pick(TEACHERS);
        const grade = rng.pick([2, 3, 4]);
        const name = rng.pick(NAMES);
        const ti = rng.int(0, (isData ? DATA_Q_TEMPLATES.length : SINGLE_FACT_TEMPLATES.length) - 1);
        const text = isData ? DATA_Q_TEMPLATES[ti](teacher, grade) : SINGLE_FACT_TEMPLATES[ti](teacher, grade, name);
        return {
          id: `ps1a-L1-${isData ? "D" : "F"}-${ti}-${teacher}-${name}-${grade}`,
          text,
          isData,
          ansIdx: isData ? 0 : 1
        };
      });
      // Ensure mix of Yes and No
      need(p1.some(x => x.isData) && p1.some(x => !x.isData), "mix of data and single-fact");
      p1.forEach((p, i) => ctx.rec(1, i + 1, p.text, p.isData ? "Yes — Needs Data" : "No — Single Fact", "Data questions gather varied responses from a group."));

      // Level 2: 5 scenarios — Choose the best categorical survey question
      const p2 = ctx.gen(5, (rng) => {
        const sc = rng.pick(SCENARIO_BANK);
        const teacher = rng.pick(TEACHERS);
        const opts = rng.shuffle([
          { txt: sc.good, ok: true },
          { txt: sc.bad1, ok: false },
          { txt: sc.bad2, ok: false }
        ]);
        const ansIdx = opts.findIndex(o => o.ok);
        return {
          id: `ps1a-L2-${sc.id}-${teacher}`,
          goal: sc.goal(teacher),
          opts: opts.map(o => o.txt),
          ansIdx,
          good: sc.good
        };
      });
      p2.forEach((p, i) => ctx.rec(2, i + 1, p.goal, p.good, "Fair, clear categorical question that requires collecting data."));

      // Level 3: 4 items — Match a graph's categories to the best survey question + count categories
      const p3 = ctx.gen(4, (rng) => {
        const sc = rng.pick(SCENARIO_BANK);
        const teacher = rng.pick(TEACHERS);
        const other = rng.pick(SCENARIO_BANK.filter(s => s.id !== sc.id));
        const opts = rng.shuffle([
          { txt: sc.good, ok: true },
          { txt: sc.bad2, ok: false },
          { txt: other.good, ok: false }
        ]);
        const ansIdx = opts.findIndex(o => o.ok);
        return {
          id: `ps1a-L3-${sc.id}-${other.id}-${teacher}`,
          teacher,
          cats: sc.cats,
          badQ: sc.bad1,
          opts: opts.map(o => o.txt),
          ansIdx,
          good: sc.good
        };
      });
      p3.forEach((p, i) => ctx.rec(3, i + 1, `Categories: ${p.cats.join(", ")}`, `${p.good} (${p.cats.length} categories)`, "Match question to categories (≤ 8 categories) and avoid bias."));

      return {
        1: sheet(3, ctx, 1, "Formulate Data Questions", "Survey Questions vs. Single Facts",
          "Decide whether each question requires collecting data from a group (Yes) or has only one fixed fact (No).",
          key => vlist(p1.map((p, i) =>
            `<div class="qhead"><span class="qn">${i + 1})</span><span>"${p.text}"</span></div>` +
            `<div class="qrow">${choice(key, ["Yes — Needs Data", "No — Single Fact"], p.ansIdx)}</div>`
          )),
          `"What is our class's favorite sport?" → <b>Yes — Needs Data</b> &nbsp;|&nbsp; "How many days are in a week?" → <b>No — Single Fact</b>`
        ),
        2: sheet(3, ctx, 2, "Formulate Data Questions", "Choosing the Best Survey Question",
          "Read each class goal. Select the best fair survey question to collect categorical data.",
          key => vlist(p2.map((p, i) =>
            `<div class="qhead"><span class="qn">${i + 1})</span><span>${p.goal}</span></div>` +
            `<div class="qrow">${choice(key, p.opts, p.ansIdx)}</div>`
          )),
          `A good survey question is <b>fair</b>, asks a group, and leads to <b>clear categories</b> (no opinion pressure).`
        ),
        3: sheet(3, ctx, 3, "Formulate Data Questions", "Matching Questions to Graph Categories",
          "Each table below lists the categories a class plans to graph. Select the best survey question for those categories, then write the number of categories.",
          key => vlist(p3.map((p, i) =>
            `<div class="qhead"><span class="qn">${i + 1})</span><span><b>${p.teacher}'s Graph Categories:</b> ${p.cats.join(" · ")}</span></div>` +
            `<div class="qrow">${choice(key, p.opts, p.ansIdx)}</div>` +
            `<div class="qrow"><span class="small">Number of categories:</span> ${inp(key, p.cats.length, { sm: true, size: 3 })} <span class="small">(Grade 3 limit: at most 8 categories)</span></div>`
          )),
          `Check that every category on the graph answers the survey question directly.`
        )
      };
    }
  });

  // ============================================================================
  // 2. SOL 3.PS.1.b — Collect and organize data (≤ 30 points, ≤ 8 categories)
  // ============================================================================
  register({
    code: "3.PS.1.b",
    strand: "PS",
    title: "Collect and Organize Data",
    levels: ["L1: Read Tally Charts", "L2: Organize Raw Survey Lists", "L3: Missing Counts & Totals (≤ 30)"],
    build(ctx) {
      // Level 1: 4 tally charts (4 cats, sum ≤ 26), fill 2 missing counts + grand total
      const p1 = ctx.gen(4, (rng) => {
        const ds = makeDataset(rng, { nCats: 4, scale: 1, minMult: 2, maxMult: 8, maxTotal: 26, distinctExtremes: true });
        if (!ds) return null;
        const blanks = rng.shuffle([0, 1, 2, 3]).slice(0, 2).sort((a, b) => a - b);
        return { id: `ps1b-L1-${ds.theme.key}-${ds.vals.join("-")}-${blanks.join("")}`, ds, blanks };
      });
      p1.forEach((p, i) => {
        const ans = p.blanks.map(b => `${p.ds.cats[b]}=${p.ds.vals[b]}`).join(", ") + `, Total=${p.ds.sum}`;
        ctx.rec(1, i + 1, `${p.ds.title} tally chart`, ans, "Each slashed bundle equals 5.");
      });

      // Level 2: 4 raw data lists (14–22 responses, 4 categories) -> organize into frequency table + pick most
      const p2 = ctx.gen(4, (rng) => {
        const ds = makeDataset(rng, { nCats: 4, scale: 1, minMult: 2, maxMult: 7, maxTotal: 22, distinctExtremes: true });
        if (!ds || ds.sum < 13) return null;
        const raw = [];
        ds.cats.forEach((c, idx) => { for (let k = 0; k < ds.vals[idx]; k++) raw.push(c); });
        const list = rng.shuffle(raw);
        return { id: `ps1b-L2-${ds.theme.key}-${ds.vals.join("-")}`, ds, list };
      });
      p2.forEach((p, i) => {
        const counts = p.ds.cats.map((c, idx) => `${c}=${p.ds.vals[idx]}`).join(", ");
        ctx.rec(2, i + 1, `Organize ${p.ds.sum} responses for ${p.ds.title}`, `${counts}; Most: ${p.ds.cats[p.ds.maxIdx]}`, "Cross off each item as you count.");
      });

      // Level 3: 4 tables with 5–6 categories and total ≤ 30, one missing tally/count found by subtracting from grand total + range
      const p3 = ctx.gen(4, (rng, idx) => {
        const nCats = idx % 2 === 0 ? 5 : 6;
        const ds = makeDataset(rng, { nCats, scale: 1, minMult: 2, maxMult: 8, maxTotal: 30, distinctExtremes: true });
        if (!ds || ds.sum < 18) return null;
        const missIdx = rng.int(0, nCats - 1);
        const diff = ds.maxV - ds.minV;
        return { id: `ps1b-L3-${ds.theme.key}-${nCats}-${ds.vals.join("-")}-${missIdx}`, ds, missIdx, diff };
      });
      p3.forEach((p, i) => {
        ctx.rec(3, i + 1, `${p.ds.title} (${p.ds.sum} total, missing ${p.ds.cats[p.missIdx]})`,
          `${p.ds.cats[p.missIdx]}=${p.ds.vals[p.missIdx]}; Greatest−Least=${p.diff}`,
          "Subtract known counts from the grand total.");
      });

      return {
        1: sheet(3, ctx, 1, "Collect and Organize Data", "Counting Tally Charts",
          "Count the tally marks to complete the missing counts and find the total number of responses.",
          key => grid(p1.map((p, i) => qcell(i + 1, `Complete the table for <b>${p.ds.title}</b>.`,
            freqTableHtml({ cats: p.ds.cats, vals: p.ds.vals, showTally: true, blankIdxs: p.blanks, showTotal: true, blankTotal: true, key, compact: true })
          )), 2),
          `${tallySvg(7)} = 5 + 2 = <b>7</b> &nbsp;(Each group of 4 lines with 1 diagonal slash equals 5.)`
        ),
        2: sheet(3, ctx, 2, "Collect and Organize Data", "Organizing Raw Survey Data",
          "Count each response in the list to complete the frequency table, then select the most popular category.",
          key => grid(p2.map((p, i) => qcell(i + 1, `<b>${p.ds.title}</b> (${p.ds.sum} ${p.ds.unit}):`,
            `<div style="font-size:9.8pt;background:#f8fafc;border:1px solid #cbd5e1;border-radius:4px;padding:4px 6px;line-height:1.3">${p.list.join(", ")}</div>` +
            freqTableHtml({ cats: p.ds.cats, vals: p.ds.vals, showTally: false, blankIdxs: [0, 1, 2, 3], showTotal: false, key, compact: true }) +
            `<div class="qrow"><span class="small">Most:</span> ${choice(key, p.ds.cats, p.ds.maxIdx)}</div>`
          )), 2),
          `Count each category carefully and check that your counts add up to the total number of responses.`
        ),
        3: sheet(3, ctx, 3, "Collect and Organize Data", "Multi-Category Tables & Totals (≤ 30)",
          "Use the given total to find the missing category count in each table, then find the difference between greatest and least.",
          key => grid(p3.map((p, i) => {
            const rows = p.ds.cats.map((c, idx) => {
              const isM = idx === p.missIdx;
              return `<tr><td style="text-align:left;font-weight:700;padding:2px 6px;font-size:10pt">${c}</td>` +
                `<td style="padding:2px 6px;font-size:10pt">${isM ? `<span class="small">?</span>` : tallySvg(p.ds.vals[idx])}</td>` +
                `<td style="padding:2px 6px;font-size:10pt">${isM ? inp(key, p.ds.vals[idx], { sm: true, size: 3 }) : `<b>${p.ds.vals[idx]}</b>`}</td></tr>`;
            }).join("");
            const tbl = `<table class="dtab"><tr><th style="padding:2px 6px;font-size:10pt">Category</th><th style="padding:2px 6px;font-size:10pt">Tally</th><th style="padding:2px 6px;font-size:10pt">Count</th></tr>${rows}` +
              `<tr><td style="text-align:left;font-weight:700;background:#f8fafc;padding:2px 6px;font-size:10pt">Total</td><td style="background:#f8fafc;padding:2px 6px">—</td><td style="background:#f8fafc;padding:2px 6px"><b>${p.ds.sum}</b></td></tr></table>`;
            return qcell(i + 1, `<b>${p.ds.title}</b> (${p.ds.sum} in all):`,
              tbl +
              `<div class="qrow"><span class="small">Greatest − Least =</span> ${inp(key, p.diff, { sm: true, size: 3 })}</div>`
            );
          }), 2),
          `Add the known counts, then subtract from the Total to find the missing count.`
        )
      };
    }
  });

  // ============================================================================
  // 3. SOL 3.PS.1.c — Scaled pictographs (key 1, 2, 5, 10)
  // ============================================================================
  register({
    code: "3.PS.1.c",
    strand: "PS",
    title: "Scaled Pictographs",
    levels: ["L1: Read Pictographs (Key 1 & 2)", "L2: Scaled Pictographs (Key 2, 5, 10)", "L3: Half-Symbols & Symbol Counts"],
    build(ctx) {
      // Level 1: 4 pictographs with key 1 or 2 (exact multiples)
      const p1 = ctx.gen(4, (rng, idx) => {
        const keyVal = idx < 2 ? 1 : 2;
        const ds = makeDataset(rng, { nCats: 4, scale: keyVal, minMult: 2, maxMult: 6, distinctExtremes: true });
        if (!ds) return null;
        const sym = PICTO_SYMS[(idx + rng.int(0, 5)) % PICTO_SYMS.length];
        const askIdx = rng.int(0, 3);
        const pair = rng.shuffle([0, 1, 2, 3]).slice(0, 2);
        return {
          id: `ps1c-L1-${ds.theme.key}-${keyVal}-${ds.vals.join("-")}-${askIdx}`,
          ds, sym, keyVal, askIdx, pair,
          pairSum: ds.vals[pair[0]] + ds.vals[pair[1]]
        };
      });
      p1.forEach((p, i) => ctx.rec(1, i + 1, `${p.ds.title} pictograph (key=${p.keyVal})`,
        `${p.ds.cats[p.askIdx]}=${p.ds.vals[p.askIdx]}; ${p.ds.cats[p.pair[0]]}+${p.ds.cats[p.pair[1]]}=${p.pairSum}; Most=${p.ds.cats[p.ds.maxIdx]}`,
        `Multiply symbols by ${p.keyVal}.`));

      // Level 2: 4 pictographs with key 2, 5, or 10
      const keysL2 = [2, 5, 5, 10];
      const p2 = ctx.gen(4, (rng, idx) => {
        const keyVal = keysL2[idx];
        const ds = makeDataset(rng, { nCats: 4, scale: keyVal, minMult: 2, maxMult: 6, distinctExtremes: true });
        if (!ds) return null;
        const sym = PICTO_SYMS[(idx + rng.int(0, 5)) % PICTO_SYMS.length];
        const askIdx = rng.int(0, 3);
        const extraMult = rng.int(3, 8);
        const extraVal = extraMult * keyVal;
        return {
          id: `ps1c-L2-${ds.theme.key}-${keyVal}-${ds.vals.join("-")}-${extraMult}`,
          ds, sym, keyVal, askIdx, extraVal, extraMult
        };
      });
      p2.forEach((p, i) => ctx.rec(2, i + 1, `${p.ds.title} pictograph (key=${p.keyVal})`,
        `${p.ds.cats[p.askIdx]}=${p.ds.vals[p.askIdx]}; Total=${p.ds.sum}; Symbols for ${p.extraVal}=${p.extraMult}`,
        `Each symbol represents ${p.keyVal}.`));

      // Level 3: Q1-Q2 read pictographs with half-symbols (key 2 or 10); Q3-Q4 compute symbol counts from table (key 5 or 10)
      const p3Read = ctx.gen(2, (rng, idx) => {
        const keyVal = idx === 0 ? 2 : 10;
        const ds = makeDataset(rng, { nCats: 4, scale: keyVal, minMult: 2, maxMult: 5, allowHalf: true, distinctExtremes: true });
        if (!ds) return null;
        const halfIdxs = ds.vals.map((v, i) => (v % keyVal !== 0 ? i : -1)).filter(i => i >= 0);
        if (!halfIdxs.length) return null;
        const askIdx = halfIdxs[0];
        const otherIdx = (askIdx + 1) % 4;
        const sym = PICTO_SYMS[(idx + rng.int(0, 5)) % PICTO_SYMS.length];
        return {
          id: `ps1c-L3R-${ds.theme.key}-${keyVal}-${ds.vals.join("-")}`,
          ds, sym, keyVal, askIdx, otherIdx,
          bothSum: ds.vals[askIdx] + ds.vals[otherIdx]
        };
      });
      const p3Build = ctx.gen(2, (rng, idx) => {
        const keyVal = idx === 0 ? 5 : 10;
        const ds = makeDataset(rng, { nCats: 4, scale: keyVal, minMult: 2, maxMult: 7, distinctAll: true });
        if (!ds) return null;
        const sym = PICTO_SYMS[(idx + 2 + rng.int(0, 3)) % PICTO_SYMS.length];
        const symCounts = ds.vals.map(v => v / keyVal);
        return { id: `ps1c-L3B-${ds.theme.key}-${keyVal}-${ds.vals.join("-")}`, ds, sym, keyVal, symCounts };
      });
      p3Read.forEach((p, i) => ctx.rec(3, i + 1, `${p.ds.title} half-symbol pictograph (key=${p.keyVal})`,
        `${p.ds.cats[p.askIdx]}=${p.ds.vals[p.askIdx]}; ${p.ds.cats[p.askIdx]}+${p.ds.cats[p.otherIdx]}=${p.bothSum}`,
        `Half symbol = ${p.keyVal / 2}.`));
      p3Build.forEach((p, i) => ctx.rec(3, i + 3, `Plan pictograph for ${p.ds.title} (key=${p.keyVal})`,
        p.ds.cats.map((c, k) => `${c}=${p.symCounts[k]} symbols`).join(", "),
        `Divide each count by ${p.keyVal}.`));

      return {
        1: sheet(3, ctx, 1, "Scaled Pictographs", "Reading Pictographs (Key of 1 and 2)",
          "Use each pictograph's key to answer the questions.",
          key => grid(p1.map((p, i) => qcell(i + 1, `Use the pictograph key to answer:`,
            pictographHtml({ title: p.ds.title, cats: p.ds.cats, vals: p.ds.vals, keyVal: p.keyVal, sym: p.sym }) +
            `<div class="qrow"><span class="small">a) ${p.ds.cats[p.askIdx]}:</span> ${inp(key, p.ds.vals[p.askIdx], { sm: true, size: 3 })}` +
            `<span class="small">b) ${p.ds.cats[p.pair[0]]} + ${p.ds.cats[p.pair[1]]}:</span> ${inp(key, p.pairSum, { sm: true, size: 3 })}</div>` +
            `<div class="qrow"><span class="small">c) Most:</span> ${choice(key, p.ds.cats, p.ds.maxIdx)}</div>`
          )), 2),
          `If Key: Each ★ = 2, then ★★★ stands for 3 × 2 = <b>6</b>.`
        ),
        2: sheet(3, ctx, 2, "Scaled Pictographs", "Pictographs with Keys of 2, 5, and 10",
          "Decode each scaled pictograph and find how many symbols represent a given number.",
          key => grid(p2.map((p, i) => qcell(i + 1, `Use the key (Each ${p.sym} = ${p.keyVal}):`,
            pictographHtml({ title: p.ds.title, cats: p.ds.cats, vals: p.ds.vals, keyVal: p.keyVal, sym: p.sym }) +
            `<div class="qrow"><span class="small">a) ${p.ds.cats[p.askIdx]}:</span> ${inp(key, p.ds.vals[p.askIdx], { sm: true, size: 3 })}` +
            `<span class="small">b) Total in all:</span> ${inp(key, p.ds.sum, { sm: true, size: 3 })}</div>` +
            `<div class="qrow"><span class="small">c) How many ${p.sym} for ${p.extraVal}?</span> ${inp(key, p.extraMult, { sm: true, size: 3 })}</div>`
          )), 2),
          `To find symbols needed, divide by the key: for 25 with Key = 5, draw 25 ÷ 5 = <b>5 symbols</b>.`
        ),
        3: sheet(3, ctx, 3, "Scaled Pictographs", "Half-Symbols & Planning Scaled Pictographs",
          "For #1–2, decode pictographs with half-symbols. For #3–4, write how many symbols to draw for each category.",
          key => grid([
            ...p3Read.map((p, i) => qcell(i + 1, `Half-symbol key (Each ${p.sym} = ${p.keyVal}, ½${p.sym} = ${p.keyVal / 2}):`,
              pictographHtml({ title: p.ds.title, cats: p.ds.cats, vals: p.ds.vals, keyVal: p.keyVal, sym: p.sym }) +
              `<div class="qrow"><span class="small">a) ${p.ds.cats[p.askIdx]}:</span> ${inp(key, p.ds.vals[p.askIdx], { sm: true, size: 3 })}</div>` +
              `<div class="qrow"><span class="small">b) ${p.ds.cats[p.askIdx]} + ${p.ds.cats[p.otherIdx]}:</span> ${inp(key, p.bothSum, { sm: true, size: 3 })}</div>`
            )),
            ...p3Build.map((p, i) => {
              const rows = p.ds.cats.map((c, k) =>
                `<tr><td style="text-align:left;font-weight:700;padding:2px 6px">${c}</td><td style="padding:2px 6px"><b>${p.ds.vals[k]}</b></td>` +
                `<td style="padding:2px 6px">${inp(key, p.symCounts[k], { sm: true, size: 3 })} ${p.sym}</td></tr>`
              ).join("");
              return qcell(i + 3, `Plan a pictograph for <b>${p.ds.title}</b> (Key: Each ${p.sym} = ${p.keyVal}):`,
                `<table class="dtab"><tr><th style="padding:2px 6px">Category</th><th style="padding:2px 6px">Count</th><th style="padding:2px 6px"># of ${p.sym}</th></tr>${rows}</table>`
              );
            })
          ], 2),
          `When Each ★ = 10, a half-symbol (½★) = <b>5</b>. So ★★★½★ = <b>35</b>.`
        )
      };
    }
  });

  // ============================================================================
  // 4. SOL 3.PS.1.d — Scaled bar graphs (scale 1, 2, 5, 10)
  // ============================================================================
  register({
    code: "3.PS.1.d",
    strand: "PS",
    title: "Scaled Bar Graphs",
    levels: ["L1: Build Bar Graphs (Scale 1 & 2)", "L2: Build Bar Graphs (Scale 2 & 5)", "L3: Scale 5 & 10 + Choose Best Scale"],
    build(ctx) {
      // Level 1: 4 interactive bar graphs (scale 1 and 2, 4 cats)
      const p1 = ctx.gen(4, (rng, idx) => {
        const scale = idx < 2 ? 1 : 2;
        const ds = makeDataset(rng, { nCats: 4, scale, minMult: 1, maxMult: 5, distinctExtremes: true });
        if (!ds) return null;
        return { id: `ps1d-L1-${ds.theme.key}-${scale}-${ds.vals.join("-")}`, ds, scale };
      });
      p1.forEach((p, i) => ctx.rec(1, i + 1, `Build bar graph: ${p.ds.title} (scale ${p.scale})`,
        p.ds.cats.map((c, k) => `${c}=${p.ds.vals[k]}`).join(", "),
        "Click each bar column to the exact height in the table."));

      // Level 2: 4 interactive bar graphs (scale 2 and 5, 4 cats)
      const p2 = ctx.gen(4, (rng, idx) => {
        const scale = idx < 2 ? 2 : 5;
        const ds = makeDataset(rng, { nCats: 4, scale, minMult: 1, maxMult: 6, distinctExtremes: true });
        if (!ds) return null;
        return { id: `ps1d-L2-${ds.theme.key}-${scale}-${ds.vals.join("-")}`, ds, scale };
      });
      p2.forEach((p, i) => ctx.rec(2, i + 1, `Build bar graph: ${p.ds.title} (scale ${p.scale})`,
        p.ds.cats.map((c, k) => `${c}=${p.ds.vals[k]}`).join(", "),
        `Vertical axis counts by ${p.scale}s.`));

      // Level 3: Q1-Q3 interactive bar graphs (scale 5 or 10) + total/diff; Q4 choose best scale + build interactive bar graph
      const p3 = ctx.gen(4, (rng, idx) => {
        const scale = idx % 2 === 0 ? 5 : 10;
        const ds = makeDataset(rng, { nCats: 4, scale, minMult: 1, maxMult: 6, distinctExtremes: true });
        if (!ds) return null;
        const diff = ds.maxV - ds.minV;
        return { id: `ps1d-L3-${ds.theme.key}-${scale}-${ds.vals.join("-")}`, ds, scale, diff, askScale: idx === 3 };
      });
      p3.forEach((p, i) => ctx.rec(3, i + 1, `Build bar graph: ${p.ds.title} (scale ${p.scale})`,
        p.ds.cats.map((c, k) => `${c}=${p.ds.vals[k]}`).join(", ") + (p.askScale ? `; Best scale: ${p.scale}` : `; Greatest−Least=${p.diff}`),
        `Scale of ${p.scale} matches multiples of ${p.scale}.`));

      function miniDataRow(ds) {
        return `<table class="dtab"><tr>${ds.cats.map(c => `<th style="padding:2px 6px;font-size:9.5pt">${c}</th>`).join("")}</tr>` +
          `<tr>${ds.vals.map(v => `<td style="padding:2px 6px;font-size:10pt"><b>${v}</b></td>`).join("")}</tr></table>`;
      }

      return {
        1: sheet(3, ctx, 1, "Scaled Bar Graphs", "Building Bar Graphs (Scale of 1 and 2)",
          "Use each data table to click and build the bars to the correct height.",
          key => grid(p1.map((p, i) => qcell(i + 1, `<b>${p.ds.title}</b> (Scale: ${p.scale}):`,
            miniDataRow(p.ds) +
            barGraphSvg({ title: p.ds.title, cats: p.ds.cats, vals: p.ds.vals, scale: p.scale, maxVal: p.ds.maxVal, w: 268, h: 132, interactive: true, key }),
            true
          )), 2),
          `Click a column to set its bar height to match the table. Click the same top cell again to clear.`
        ),
        2: sheet(3, ctx, 2, "Scaled Bar Graphs", "Building Scaled Bar Graphs (Scale of 2 and 5)",
          "Read each table and build the matching scaled bar graph by clicking each bar's height.",
          key => grid(p2.map((p, i) => qcell(i + 1, `<b>${p.ds.title}</b> (Scale: ${p.scale}):`,
            miniDataRow(p.ds) +
            barGraphSvg({ title: p.ds.title, cats: p.ds.cats, vals: p.ds.vals, scale: p.scale, maxVal: p.ds.maxVal, w: 268, h: 134, interactive: true, key }),
            true
          )), 2),
          `Watch the y-axis scale! On a scale of 5, each grid step equals <b>5</b>.`
        ),
        3: sheet(3, ctx, 3, "Scaled Bar Graphs", "Building Scale 5 & 10 Graphs & Choosing a Scale",
          "Build each scaled bar graph from its table and answer the analysis question.",
          key => grid(p3.map((p, i) => qcell(i + 1, `<b>${p.ds.title}</b>:`,
            miniDataRow(p.ds) +
            barGraphSvg({ title: p.ds.title, cats: p.ds.cats, vals: p.ds.vals, scale: p.scale, maxVal: p.ds.maxVal, w: 264, h: 126, interactive: true, key }) +
            (p.askScale
              ? `<div class="qrow"><span class="small">Best scale:</span> ${choice(key, ["1", "2", "5", "10"], [1, 2, 5, 10].indexOf(p.scale))}</div>`
              : `<div class="qrow"><span class="small">Greatest − Least =</span> ${inp(key, p.diff, { sm: true, size: 3 })}</div>`)
          )), 2),
          `Choose a scale (1, 2, 5, or 10) that fits the largest value cleanly in about 5–7 grid lines.`
        )
      };
    }
  });

  // ============================================================================
  // 5. SOL 3.PS.1.e — Analyze pictographs & bar graphs; 1- and 2-step problems
  // ============================================================================
  register({
    code: "3.PS.1.e",
    strand: "PS",
    title: "Analyze Graphs & Solve Problems",
    levels: ["L1: Greatest, Least & 1-Step", "L2: 1-Step & 2-Step Graph Problems", "L3: Multi-Step Analysis & Predictions"],
    build(ctx) {
      // Level 1: 4 graphs (2 bar, 2 picto) -> greatest/least choice + 1-step +/-
      const p1 = ctx.gen(4, (rng, idx) => {
        const isBar = idx % 2 === 0;
        const scale = idx < 2 ? 2 : 5;
        const ds = makeDataset(rng, { nCats: 4, scale, minMult: 2, maxMult: 6, distinctExtremes: true });
        if (!ds) return null;
        const sym = PICTO_SYMS[(idx + rng.int(0, 5)) % PICTO_SYMS.length];
        const askMost = idx % 2 === 0;
        const isAdd = idx >= 2;
        const pair = rng.shuffle([0, 1, 2, 3]).slice(0, 2);
        const hi = ds.vals[pair[0]] >= ds.vals[pair[1]] ? pair[0] : pair[1];
        const lo = hi === pair[0] ? pair[1] : pair[0];
        const stepAns = isAdd ? ds.vals[pair[0]] + ds.vals[pair[1]] : ds.vals[ds.maxIdx] - ds.vals[ds.minIdx];
        const stepQ = isAdd
          ? `How many chose ${ds.cats[pair[0]]} and ${ds.cats[pair[1]]} combined?`
          : `How many more chose ${ds.cats[ds.maxIdx]} than ${ds.cats[ds.minIdx]}?`;
        return {
          id: `ps1e-L1-${ds.theme.key}-${scale}-${ds.vals.join("-")}-${isBar ? "B" : "P"}`,
          ds, isBar, scale, sym, askMost, stepQ, stepAns,
          extAnsIdx: askMost ? ds.maxIdx : ds.minIdx,
          hi, lo
        };
      });
      p1.forEach((p, i) => ctx.rec(1, i + 1, `${p.ds.title} (${p.isBar ? "bar" : "picto"})`,
        `${p.askMost ? "Most" : "Least"}=${p.ds.cats[p.extAnsIdx]}; ${p.stepQ} → ${p.stepAns}`,
        "Read values using the scale/key first."));

      // Level 2: 4 graphs (2 bar, 2 picto) -> 1-step + 2-step +/- problem
      const p2 = ctx.gen(4, (rng, idx) => {
        const isBar = idx % 2 === 0;
        const scale = idx < 2 ? 5 : 10;
        const ds = makeDataset(rng, { nCats: 4, scale, minMult: 2, maxMult: 6, distinctAll: true });
        if (!ds) return null;
        const sym = PICTO_SYMS[(idx + rng.int(0, 5)) % PICTO_SYMS.length];
        // Sort indices by value descending
        const sorted = [0, 1, 2, 3].sort((a, b) => ds.vals[b] - ds.vals[a]);
        const [a, b, c, d] = sorted;
        // 1-step: difference between top two or sum of bottom two
        const q1Add = idx % 2 === 1;
        const q1Txt = q1Add
          ? `Total for ${ds.cats[c]} and ${ds.cats[d]}:`
          : `How many more ${ds.cats[a]} than ${ds.cats[b]}?`;
        const q1Ans = q1Add ? ds.vals[c] + ds.vals[d] : ds.vals[a] - ds.vals[b];
        // 2-step: (b + c) - a or (a + d) - b (guaranteed > 0)
        const comb1 = ds.vals[b] + ds.vals[c];
        const twoType = (comb1 > ds.vals[a] && idx % 2 === 0) ? 0 : 1;
        const q2Txt = twoType === 0
          ? `How many more chose ${ds.cats[b]} and ${ds.cats[c]} combined than ${ds.cats[a]}?`
          : `How many more chose ${ds.cats[a]} and ${ds.cats[d]} combined than ${ds.cats[b]}?`;
        const q2Ans = twoType === 0 ? (comb1 - ds.vals[a]) : (ds.vals[a] + ds.vals[d] - ds.vals[b]);
        if (q2Ans <= 0) return null;
        return {
          id: `ps1e-L2-${ds.theme.key}-${scale}-${ds.vals.join("-")}-${twoType}`,
          ds, isBar, scale, sym, q1Txt, q1Ans, q2Txt, q2Ans
        };
      });
      p2.forEach((p, i) => ctx.rec(2, i + 1, `${p.ds.title} 1-step & 2-step`,
        `a) ${p.q1Ans}; b) ${p.q2Ans}`,
        "Add the two categories first, then subtract."));

      // Level 3: 4 rich graphs (2 bar scale 5/10, 2 picto with half-symbols) -> 2-step problem + true statement/prediction
      const p3 = ctx.gen(4, (rng, idx) => {
        const isBar = idx % 2 === 0;
        const scale = isBar ? (idx === 0 ? 5 : 10) : (idx === 1 ? 2 : 10);
        const ds = makeDataset(rng, { nCats: 4, scale, minMult: 2, maxMult: 6, allowHalf: !isBar, distinctAll: true });
        if (!ds) return null;
        const sym = PICTO_SYMS[(idx + rng.int(0, 5)) % PICTO_SYMS.length];
        const sorted = [0, 1, 2, 3].sort((a, b) => ds.vals[b] - ds.vals[a]);
        const [a, b, c, d] = sorted;
        // 2-step: total minus top, OR (a + b) - (c + d)
        const mode = idx % 2;
        const q1Txt = mode === 0
          ? `How many more chose ${ds.cats[a]} and ${ds.cats[b]} together than ${ds.cats[c]} and ${ds.cats[d]} together?`
          : `If ${ds.sum} ${ds.unit} voted in all, how many did NOT choose ${ds.cats[a]} or ${ds.cats[d]}?`;
        const q1Ans = mode === 0
          ? (ds.vals[a] + ds.vals[b]) - (ds.vals[c] + ds.vals[d])
          : (ds.vals[b] + ds.vals[c]);
        if (q1Ans <= 0) return null;
        const stmts = rng.shuffle([
          { txt: `${ds.cats[a]} had the most, with ${ds.vals[a] - ds.vals[d]} more than ${ds.cats[d]}.`, ok: true },
          { txt: `${ds.cats[c]} had more ${ds.unit} than ${ds.cats[b]}.`, ok: false },
          { txt: `The total for all four categories is ${ds.sum + scale * 2}.`, ok: false }
        ]);
        const okIdx = stmts.findIndex(s => s.ok);
        return {
          id: `ps1e-L3-${ds.theme.key}-${scale}-${ds.vals.join("-")}-${mode}`,
          ds, isBar, scale, sym, q1Txt, q1Ans,
          stmtOpts: stmts.map(s => s.txt),
          okIdx,
          trueStmt: stmts[okIdx].txt
        };
      });
      p3.forEach((p, i) => ctx.rec(3, i + 1, `${p.ds.title} multi-step analysis`,
        `a) ${p.q1Ans}; b) ${p.trueStmt}`,
        "Check every value carefully against the scale or key."));

      return {
        1: sheet(3, ctx, 1, "Analyze Graphs & Solve Problems", "Comparing Data & 1-Step Problems",
          "Use each bar graph or pictograph to answer the comparison and 1-step questions.",
          key => grid(p1.map((p, i) => {
            const gHtml = p.isBar
              ? barGraphSvg({ title: p.ds.title, cats: p.ds.cats, vals: p.ds.vals, scale: p.scale, maxVal: p.ds.maxVal, w: 262, h: 128 })
              : pictographHtml({ title: p.ds.title, cats: p.ds.cats, vals: p.ds.vals, keyVal: p.scale, sym: p.sym });
            return qcell(i + 1, `Use the graph for <b>${p.ds.title}</b>:`,
              gHtml +
              `<div class="qrow"><span class="small">a) Which has the <b>${p.askMost ? "most" : "least"}</b>?</span> ${choice(key, p.ds.cats, p.extAnsIdx)}</div>` +
              `<div class="qrow"><span class="small">b) ${p.stepQ}</span> ${inp(key, p.stepAns, { sm: true, size: 4 })}</div>`
            );
          }), 2),
          `"How many more" → <b>subtract</b>. &nbsp;"Combined / in all" → <b>add</b>.`
        ),
        2: sheet(3, ctx, 2, "Analyze Graphs & Solve Problems", "1-Step & 2-Step Graph Problems",
          "Read each scaled graph carefully to solve the 1-step and 2-step problems.",
          key => grid(p2.map((p, i) => {
            const gHtml = p.isBar
              ? barGraphSvg({ title: p.ds.title, cats: p.ds.cats, vals: p.ds.vals, scale: p.scale, maxVal: p.ds.maxVal, w: 262, h: 126 })
              : pictographHtml({ title: p.ds.title, cats: p.ds.cats, vals: p.ds.vals, keyVal: p.scale, sym: p.sym });
            return qcell(i + 1, `<b>${p.ds.title}</b>:`,
              gHtml +
              `<div class="qrow"><span class="small">a) ${p.q1Txt}</span> ${inp(key, p.q1Ans, { sm: true, size: 4 })}</div>` +
              `<div class="qrow"><span class="small">b) ${p.q2Txt}</span> ${inp(key, p.q2Ans, { sm: true, size: 4 })}</div>`
            );
          }), 2),
          `For 2-step problems, first combine the two named categories, then compare by subtracting.`
        ),
        3: sheet(3, ctx, 3, "Analyze Graphs & Solve Problems", "Multi-Step Analysis & Conclusions",
          "Solve the 2-step problem for each graph, then select the statement that is TRUE based on the data.",
          key => vlist(p3.map((p, i) => {
            const gHtml = p.isBar
              ? barGraphSvg({ title: p.ds.title, cats: p.ds.cats, vals: p.ds.vals, scale: p.scale, maxVal: p.ds.maxVal, w: 245, h: 124 })
              : pictographHtml({ title: p.ds.title, cats: p.ds.cats, vals: p.ds.vals, keyVal: p.scale, sym: p.sym });
            return `<div style="display:flex;gap:12px;align-items:center">` +
              `<div style="flex-shrink:0">${gHtml}</div>` +
              `<div style="flex:1;display:flex;flex-direction:column;gap:5px;min-width:0">` +
                `<div class="qhead"><span class="qn">${i + 1})</span><span style="font-size:11pt"><b>a)</b> ${p.q1Txt} ${inp(key, p.q1Ans, { sm: true, size: 4 })}</span></div>` +
                `<div style="font-size:10.5pt"><b>b)</b> Which statement is TRUE? ${choice(key, p.stmtOpts, p.okIdx)}</div>` +
              `</div></div>`;
          })),
          `Test each statement against the exact counts from the graph scale or key.`
        )
      };
    }
  });

  // ============================================================================
  // 6. SOL 3.PS.1 — Parent Capstone: Full Data Cycle
  // ============================================================================
  register({
    code: "3.PS.1",
    strand: "PS",
    title: "Data Cycle: Pictographs & Bar Graphs",
    parent: ["3.PS.1.a", "3.PS.1.b", "3.PS.1.c", "3.PS.1.d", "3.PS.1.e"],
    levels: ["L1: Guided Data Cycle", "L2: Full Data Cycle Practice", "L3: Scaled Graphs & 2-Step Analysis"],
    build(ctx) {
      // Level 1: 4 items — Q1 survey Q, Q2 tally chart, Q3 pictograph (key 2), Q4 interactive bar graph (scale 2)
      const [l1] = ctx.gen(1, (rng) => {
        const sc = rng.pick(SCENARIO_BANK);
        const teacher = rng.pick(TEACHERS);
        const qOpts = rng.shuffle([{ t: sc.good, ok: 1 }, { t: sc.bad1, ok: 0 }, { t: sc.bad2, ok: 0 }]);
        const dsT = makeDataset(rng, { nCats: 4, scale: 1, minMult: 2, maxMult: 7, maxTotal: 24, distinctExtremes: true });
        const dsP = makeDataset(rng, { nCats: 4, scale: 2, minMult: 2, maxMult: 5, distinctExtremes: true });
        const dsB = makeDataset(rng, { nCats: 4, scale: 2, minMult: 1, maxMult: 5, distinctExtremes: true });
        if (!dsT || !dsP || !dsB) return null;
        return {
          id: `ps1-L1-${sc.id}-${dsT.vals.join("")}-${dsP.vals.join("")}-${dsB.vals.join("")}`,
          sc, teacher, qOpts, qAns: qOpts.findIndex(o => o.ok),
          dsT, dsP, dsB, sym: rng.pick(PICTO_SYMS)
        };
      });
      ctx.rec(1, 1, l1.sc.goal(l1.teacher), l1.sc.good, "Formulate a fair data question.");
      ctx.rec(1, 2, `Tally chart: ${l1.dsT.title}`, `${l1.dsT.cats[0]}=${l1.dsT.vals[0]}, Total=${l1.dsT.sum}`, "Count tally bundles of 5.");
      ctx.rec(1, 3, `Pictograph: ${l1.dsP.title} (key=2)`, `Most=${l1.dsP.cats[l1.dsP.maxIdx]}; Greatest−Least=${l1.dsP.maxV - l1.dsP.minV}`, "Multiply symbols by 2.");
      ctx.rec(1, 4, `Build bar graph: ${l1.dsB.title} (scale=2)`, l1.dsB.cats.map((c, k) => `${c}=${l1.dsB.vals[k]}`).join(", "), "Click bars to match table.");

      // Level 2: 4 items — Q1 raw data -> count + most, Q2 pictograph key 5 + 1-step, Q3 interactive bar graph scale 5, Q4 bar graph 2-step
      const [l2] = ctx.gen(1, (rng) => {
        const dsR = makeDataset(rng, { nCats: 4, scale: 1, minMult: 2, maxMult: 6, maxTotal: 18, distinctExtremes: true });
        const dsP = makeDataset(rng, { nCats: 4, scale: 5, minMult: 2, maxMult: 6, distinctExtremes: true });
        const dsB = makeDataset(rng, { nCats: 4, scale: 5, minMult: 1, maxMult: 6, distinctExtremes: true });
        const dsA = makeDataset(rng, { nCats: 4, scale: 5, minMult: 2, maxMult: 6, distinctAll: true });
        if (!dsR || !dsP || !dsB || !dsA) return null;
        const raw = [];
        dsR.cats.forEach((c, idx) => { for (let k = 0; k < dsR.vals[idx]; k++) raw.push(c); });
        const sA = [0, 1, 2, 3].sort((x, y) => dsA.vals[y] - dsA.vals[x]);
        const twoAns = dsA.vals[sA[0]] + dsA.vals[sA[3]] - dsA.vals[sA[1]];
        if (twoAns <= 0) return null;
        return {
          id: `ps1-L2-${dsR.theme.key}-${dsR.vals.join("")}-${dsP.vals.join("")}-${dsB.vals.join("")}-${dsA.vals.join("")}`,
          dsR, raw: rng.shuffle(raw), dsP, dsB, dsA, sA, twoAns, sym: rng.pick(PICTO_SYMS)
        };
      });
      ctx.rec(2, 1, `Organize ${l2.dsR.sum} data points (${l2.dsR.title})`, l2.dsR.cats.map((c, k) => `${c}=${l2.dsR.vals[k]}`).join(", "), "Tally each item.");
      ctx.rec(2, 2, `Pictograph: ${l2.dsP.title} (key=5)`, `Total=${l2.dsP.sum}; Diff=${l2.dsP.maxV - l2.dsP.minV}`, "Each symbol = 5.");
      ctx.rec(2, 3, `Build bar graph: ${l2.dsB.title} (scale=5)`, l2.dsB.cats.map((c, k) => `${c}=${l2.dsB.vals[k]}`).join(", "), "Scale counts by 5.");
      ctx.rec(2, 4, `2-step bar graph: ${l2.dsA.title}`, `${l2.twoAns}`, "Add first two categories, then subtract.");

      // Level 3: 4 items — Q1 missing table value from total ≤ 30, Q2 half-symbol pictograph key 10, Q3 interactive bar graph scale 10, Q4 2-step + true statement
      const [l3] = ctx.gen(1, (rng) => {
        const dsT = makeDataset(rng, { nCats: 5, scale: 1, minMult: 2, maxMult: 8, maxTotal: 30, distinctExtremes: true });
        const dsP = makeDataset(rng, { nCats: 4, scale: 10, minMult: 2, maxMult: 5, allowHalf: true, distinctExtremes: true });
        const dsB = makeDataset(rng, { nCats: 4, scale: 10, minMult: 1, maxMult: 6, distinctExtremes: true });
        const dsA = makeDataset(rng, { nCats: 4, scale: 5, minMult: 2, maxMult: 6, distinctAll: true });
        if (!dsT || !dsP || !dsB || !dsA) return null;
        const halfIdx = dsP.vals.findIndex(v => v % 10 !== 0);
        if (halfIdx < 0) return null;
        const missIdx = rng.int(0, 4);
        const sA = [0, 1, 2, 3].sort((x, y) => dsA.vals[y] - dsA.vals[x]);
        const twoAns = (dsA.vals[sA[0]] + dsA.vals[sA[1]]) - (dsA.vals[sA[2]] + dsA.vals[sA[3]]);
        if (twoAns <= 0) return null;
        return {
          id: `ps1-L3-${dsT.vals.join("")}-${dsP.vals.join("")}-${dsB.vals.join("")}-${dsA.vals.join("")}`,
          dsT, missIdx, dsP, halfIdx, dsB, dsA, sA, twoAns, sym: rng.pick(PICTO_SYMS)
        };
      });
      ctx.rec(3, 1, `Missing count in ${l3.dsT.title} (total ${l3.dsT.sum})`, `${l3.dsT.cats[l3.missIdx]}=${l3.dsT.vals[l3.missIdx]}`, "Subtract known counts from total.");
      ctx.rec(3, 2, `Half-symbol pictograph: ${l3.dsP.title} (key=10)`, `${l3.dsP.cats[l3.halfIdx]}=${l3.dsP.vals[l3.halfIdx]}; Total=${l3.dsP.sum}`, "Half symbol = 5.");
      ctx.rec(3, 3, `Build bar graph: ${l3.dsB.title} (scale=10)`, l3.dsB.cats.map((c, k) => `${c}=${l3.dsB.vals[k]}`).join(", "), "Scale counts by 10.");
      ctx.rec(3, 4, `2-step comparison: ${l3.dsA.title}`, `${l3.twoAns}; Most=${l3.dsA.cats[l3.sA[0]]}`, "Compare top two combined vs bottom two combined.");

      return {
        1: sheet(3, ctx, 1, "Data Cycle Review", "Formulate, Collect, Represent & Analyze",
          "Complete all four steps of the data cycle below.",
          key => grid([
            qcell(1, `<b>Formulate:</b> ${l1.sc.goal(l1.teacher)} Pick the best survey question:`,
              choice(key, l1.qOpts.map(o => o.t), l1.qAns)
            ),
            qcell(2, `<b>Collect:</b> Complete the tally table for <b>${l1.dsT.title}</b>:`,
              freqTableHtml({ cats: l1.dsT.cats, vals: l1.dsT.vals, showTally: true, blankIdxs: [0], showTotal: true, blankTotal: true, key, compact: true })
            ),
            qcell(3, `<b>Pictograph:</b> Use the key (Each ${l1.sym} = 2):`,
              pictographHtml({ title: l1.dsP.title, cats: l1.dsP.cats, vals: l1.dsP.vals, keyVal: 2, sym: l1.sym }) +
              `<div class="qrow"><span class="small">Most:</span> ${choice(key, l1.dsP.cats, l1.dsP.maxIdx)}</div>` +
              `<div class="qrow"><span class="small">Greatest − Least =</span> ${inp(key, l1.dsP.maxV - l1.dsP.minV, { sm: true, size: 3 })}</div>`
            ),
            qcell(4, `<b>Bar Graph:</b> Build the bar graph (Scale: 2):`,
              `<table class="dtab"><tr>${l1.dsB.cats.map(c => `<th style="padding:2px 5px;font-size:9.5pt">${c}</th>`).join("")}</tr><tr>${l1.dsB.vals.map(v => `<td style="padding:2px 5px;font-size:10pt"><b>${v}</b></td>`).join("")}</tr></table>` +
              barGraphSvg({ title: l1.dsB.title, cats: l1.dsB.cats, vals: l1.dsB.vals, scale: 2, maxVal: l1.dsB.maxVal, w: 264, h: 126, interactive: true, key }),
              true
            )
          ], 2),
          `Data Cycle: <b>1) Ask a question</b> → <b>2) Collect data</b> → <b>3) Graph with a scale</b> → <b>4) Analyze</b>.`
        ),
        2: sheet(3, ctx, 2, "Data Cycle Review", "Organizing Data, Scaled Graphs & 2-Step Problems",
          "Organize raw data, read and build scaled graphs, and solve 2-step problems.",
          key => grid([
            qcell(1, `<b>Organize:</b> Count the ${l2.dsR.sum} responses for <b>${l2.dsR.title}</b>:`,
              `<div style="font-size:9.5pt;background:#f8fafc;border:1px solid #cbd5e1;border-radius:4px;padding:3px 5px">${l2.raw.join(", ")}</div>` +
              freqTableHtml({ cats: l2.dsR.cats, vals: l2.dsR.vals, blankIdxs: [0, 1, 2, 3], key, compact: true })
            ),
            qcell(2, `<b>Pictograph:</b> Each ${l2.sym} = 5.`,
              pictographHtml({ title: l2.dsP.title, cats: l2.dsP.cats, vals: l2.dsP.vals, keyVal: 5, sym: l2.sym }) +
              `<div class="qrow"><span class="small">Total:</span> ${inp(key, l2.dsP.sum, { sm: true, size: 3 })} <span class="small">Most − Least:</span> ${inp(key, l2.dsP.maxV - l2.dsP.minV, { sm: true, size: 3 })}</div>`
            ),
            qcell(3, `<b>Build Bar Graph</b> (Scale: 5):`,
              `<table class="dtab"><tr>${l2.dsB.cats.map(c => `<th style="padding:2px 5px;font-size:9.5pt">${c}</th>`).join("")}</tr><tr>${l2.dsB.vals.map(v => `<td style="padding:2px 5px;font-size:10pt"><b>${v}</b></td>`).join("")}</tr></table>` +
              barGraphSvg({ title: l2.dsB.title, cats: l2.dsB.cats, vals: l2.dsB.vals, scale: 5, maxVal: l2.dsB.maxVal, w: 264, h: 126, interactive: true, key }),
              true
            ),
            qcell(4, `<b>Analyze:</b> Solve the 2-step problem:`,
              barGraphSvg({ title: l2.dsA.title, cats: l2.dsA.cats, vals: l2.dsA.vals, scale: 5, maxVal: l2.dsA.maxVal, w: 260, h: 122 }) +
              `<div class="qrow"><span class="small">How many more chose ${l2.dsA.cats[l2.sA[0]]} and ${l2.dsA.cats[l2.sA[3]]} combined than ${l2.dsA.cats[l2.sA[1]]}?</span> ${inp(key, l2.twoAns, { sm: true, size: 3 })}</div>`
            )
          ], 2),
          `Always check the scale or key before adding or subtracting graph values.`
        ),
        3: sheet(3, ctx, 3, "Data Cycle Review", "Challenge: Missing Data, Half-Symbols & Multi-Step",
          "Apply the full Grade 3 data cycle with multi-category tables, half-symbols, and 2-step analysis.",
          key => grid([
            qcell(1, `<b>Find Missing Count</b> (${l3.dsT.sum} total):`,
              freqTableHtml({ cats: l3.dsT.cats, vals: l3.dsT.vals, blankIdxs: [l3.missIdx], showTotal: true, key, compact: true })
            ),
            qcell(2, `<b>Half-Symbol Pictograph</b> (Each ${l3.sym} = 10, ½${l3.sym} = 5):`,
              pictographHtml({ title: l3.dsP.title, cats: l3.dsP.cats, vals: l3.dsP.vals, keyVal: 10, sym: l3.sym }) +
              `<div class="qrow"><span class="small">${l3.dsP.cats[l3.halfIdx]}:</span> ${inp(key, l3.dsP.vals[l3.halfIdx], { sm: true, size: 3 })} <span class="small">Total:</span> ${inp(key, l3.dsP.sum, { sm: true, size: 4 })}</div>`
            ),
            qcell(3, `<b>Build Bar Graph</b> (Scale: 10):`,
              `<table class="dtab"><tr>${l3.dsB.cats.map(c => `<th style="padding:2px 5px;font-size:9.5pt">${c}</th>`).join("")}</tr><tr>${l3.dsB.vals.map(v => `<td style="padding:2px 5px;font-size:10pt"><b>${v}</b></td>`).join("")}</tr></table>` +
              barGraphSvg({ title: l3.dsB.title, cats: l3.dsB.cats, vals: l3.dsB.vals, scale: 10, maxVal: l3.dsB.maxVal, w: 264, h: 124, interactive: true, key }),
              true
            ),
            qcell(4, `<b>2-Step Analysis:</b>`,
              barGraphSvg({ title: l3.dsA.title, cats: l3.dsA.cats, vals: l3.dsA.vals, scale: 5, maxVal: l3.dsA.maxVal, w: 260, h: 120 }) +
              `<div class="qrow"><span class="small">(${l3.dsA.cats[l3.sA[0]]} + ${l3.dsA.cats[l3.sA[1]]}) − (${l3.dsA.cats[l3.sA[2]]} + ${l3.dsA.cats[l3.sA[3]]}) =</span> ${inp(key, l3.twoAns, { sm: true, size: 3 })}</div>` +
              `<div class="qrow"><span class="small">Most popular:</span> ${choice(key, l3.dsA.cats, l3.sA[0])}</div>`
            )
          ], 2),
          `Break 2-step problems into Step 1 (find each pair sum) and Step 2 (subtract to compare).`
        )
      };
    }
  });

  // ============================================================================
  // 7. SOL 3.PFA.1.a — Identify & describe increasing and decreasing patterns
  // ============================================================================
  register({
    code: "3.PFA.1.a",
    strand: "PFA",
    title: "Identify & Describe Patterns",
    levels: ["L1: Increasing or Decreasing?", "L2: Describe the Rule (+ or −)", "L3: Multi-Digit & Visual Pattern Rules"],
    build(ctx) {
      // Level 1: 6 sequences (steps ±2..±10) -> choice Increasing/Decreasing + step amount
      const p1 = ctx.gen(6, (rng, idx) => {
        const inc = idx % 2 === 0;
        const step = rng.pick([2, 3, 4, 5, 6, 7, 8, 9, 10]);
        const start = inc ? rng.int(2, 35) : rng.int(step * 4 + 4, 85);
        const delta = inc ? step : -step;
        const seq = makeSeq(start, delta, 5);
        return { id: `pfa1a-L1-${start}-${delta}`, seq, inc, step, delta };
      });
      p1.forEach((p, i) => ctx.rec(1, i + 1, p.seq.join(", "), `${p.inc ? "Increasing" : "Decreasing"} by ${p.step}`, "Check if numbers grow (+) or shrink (−)."));

      // Level 2: 4 numeric sequences + 2 visual block patterns -> choose exact rule + next term
      const p2 = ctx.gen(6, (rng, idx) => {
        const isVis = idx >= 4;
        const inc = isVis ? (idx === 4) : (idx % 2 === 0);
        const step = isVis ? rng.pick([1, 2, 3, 4, 5]) : rng.pick([3, 4, 6, 7, 8, 9, 11, 12, 15]);
        const start = isVis
          ? (inc ? rng.int(1, 8) : rng.int(step * 3 + 1, step * 3 + 8))
          : (inc ? rng.int(6, 55) : rng.int(step * 5 + 6, 130));
        const delta = inc ? step : -step;
        const seq = makeSeq(start, delta, isVis ? 4 : 5);
        const nextVal = seq[seq.length - 1] + delta;
        const altStep = step + (step < 10 ? 1 : -2);
        const ruleOpts = rng.shuffle([
          { txt: ruleText(delta), ok: true },
          { txt: ruleText(-delta), ok: false },
          { txt: ruleText(inc ? altStep : -altStep), ok: false }
        ]);
        const ansIdx = ruleOpts.findIndex(o => o.ok);
        const shape = rng.pick(["square", "circle"]);
        return {
          id: `pfa1a-L2-${isVis ? "V-" + shape : "N"}-${start}-${delta}`,
          isVis, seq, inc, step, delta, nextVal,
          opts: ruleOpts.map(o => o.txt), ansIdx,
          shape
        };
      });
      p2.forEach((p, i) => ctx.rec(2, i + 1, `${p.isVis ? "Visual pattern" : "Sequence"}: ${p.seq.join(", ")}`,
        `${ruleText(p.delta)}; Next=${p.nextVal}`, "Find the constant difference between consecutive terms."));

      // Level 3: 6 patterns (2- and 3-digit sequences bridging tens/hundreds + step tables) -> choice Inc/Dec + rule number + next term
      const p3 = ctx.gen(6, (rng, idx) => {
        const isTbl = idx >= 4;
        const inc = idx % 2 === 0;
        const step = rng.pick([6, 7, 8, 9, 11, 12, 14, 15, 18, 20, 25]);
        const start = inc ? rng.int(85, 320) : rng.int(step * 5 + 95, 450);
        const delta = inc ? step : -step;
        const seq = makeSeq(start, delta, 5);
        const nextVal = seq[4] + delta;
        return { id: `pfa1a-L3-${isTbl ? "T" : "N"}-${start}-${delta}`, isTbl, seq, inc, step, delta, nextVal };
      });
      p3.forEach((p, i) => ctx.rec(3, i + 1, p.seq.join(", "),
        `${p.inc ? "Increasing" : "Decreasing"}, ${ruleText(p.delta)}, Next=${p.nextVal}`, "Subtract neighboring terms to verify the rule."));

      return {
        1: sheet(3, ctx, 1, "Identify & Describe Patterns", "Increasing or Decreasing Patterns",
          "Decide whether each pattern is increasing or decreasing, then write the amount it changes by each time.",
          key => grid(p1.map((p, i) => qcell(i + 1, `<b>${p.seq.join(",  ")}</b>`,
            `<div class="qrow">${choice(key, ["Increasing", "Decreasing"], p.inc ? 0 : 1)}</div>` +
            `<div class="qrow"><span class="small">Changes by:</span> ${inp(key, p.step, { sm: true, size: 3 })}</div>`
          )), 2),
          `<b>14, 19, 24, 29, 34</b> → <b>Increasing</b>, changes by <b>5</b> (Rule: Add 5).`
        ),
        2: sheet(3, ctx, 2, "Identify & Describe Patterns", "Finding Addition & Subtraction Rules",
          "Choose the rule for each number or visual pattern, then write the next term.",
          key => grid(p2.map((p, i) => qcell(i + 1, p.isVis ? `Look at the tile pattern:` : `<b>${p.seq.join(",  ")}</b>`,
            (p.isVis ? patternBlocksSvg(p.seq, { shape: p.shape, cell: 9, cols: 4 }) : "") +
            `<div class="qrow"><span class="small">Rule:</span> ${choice(key, p.opts, p.ansIdx)}</div>` +
            `<div class="qrow"><span class="small">Next term:</span> ${inp(key, p.nextVal, { sm: true, size: 4 })}</div>`
          )), 2),
          `Check from term to term: <b>42, 36, 30, 24</b> goes down by 6 each time → <b>Subtract 6</b>, next is <b>18</b>.`
        ),
        3: sheet(3, ctx, 3, "Identify & Describe Patterns", "Multi-Digit Sequences & Pattern Tables",
          "Identify whether each pattern is increasing or decreasing, write the amount added or subtracted, and find the next term.",
          key => grid(p3.map((p, i) => qcell(i + 1, p.isTbl ? `Study the pattern table:` : `<b>${p.seq.join(",  ")}</b>`,
            (p.isTbl ? patternTableHtml({ steps: [1, 2, 3, 4, 5], vals: p.seq, compact: true }) : "") +
            `<div class="qrow">${choice(key, ["Increasing (+)", "Decreasing (−)"], p.inc ? 0 : 1)} <span class="small">by</span> ${inp(key, p.step, { sm: true, size: 3 })}</div>` +
            `<div class="qrow"><span class="small">Next term:</span> ${inp(key, p.nextVal, { sm: true, size: 4 })}</div>`
          )), 2),
          `For <b>192, 207, 222, 237</b>: 207 − 192 = <b>15</b> → <b>Increasing (+) by 15</b>, next = <b>252</b>.`
        )
      };
    }
  });

  // ============================================================================
  // 8. SOL 3.PFA.1.b — Analyze patterns to extend or find missing terms
  // ============================================================================
  register({
    code: "3.PFA.1.b",
    strand: "PFA",
    title: "Extend Patterns & Find Missing Terms",
    levels: ["L1: Find the Next Two Terms", "L2: Find Missing Interior Terms", "L3: Missing Start, Tables & Visuals"],
    build(ctx) {
      // Level 1: 6 sequences (last 2 terms blank), plus #6 shown on numberLineSvg
      const p1 = ctx.gen(6, (rng, idx) => {
        const inc = idx % 2 === 0;
        const step = idx === 5 ? rng.pick([2, 3, 4, 5, 6]) : rng.pick([2, 3, 4, 5, 6, 7, 8, 9, 10]);
        const start = idx === 5
          ? (inc ? rng.int(1, 35) : rng.int(step * 5 + 2, step * 5 + 40))
          : (inc ? rng.int(3, 40) : rng.int(step * 5 + 4, 95));
        const delta = inc ? step : -step;
        const seq = makeSeq(start, delta, 6);
        return { id: `pfa1b-L1-${idx === 5 ? "NL" : "S"}-${start}-${delta}`, seq, delta, isNL: idx === 5 };
      });
      p1.forEach((p, i) => ctx.rec(1, i + 1, `${p.seq.slice(0, 4).join(", ")}, __, __`, `${p.seq[4]}, ${p.seq[5]}`, `Rule: ${ruleText(p.delta)}.`));

      // Level 2: 6 sequences with 2 missing interior terms (indices 1 & 4 or 2 & 4)
      const p2 = ctx.gen(6, (rng, idx) => {
        const inc = idx % 2 === 0;
        const step = rng.pick([3, 4, 5, 6, 7, 8, 9, 11, 12, 15]);
        const start = inc ? rng.int(8, 75) : rng.int(step * 5 + 10, 175);
        const delta = inc ? step : -step;
        const seq = makeSeq(start, delta, 6);
        const blanks = idx % 2 === 0 ? [1, 4] : [2, 5];
        return { id: `pfa1b-L2-${start}-${delta}-${blanks.join("")}`, seq, delta, blanks };
      });
      p2.forEach((p, i) => ctx.rec(2, i + 1,
        p.seq.map((v, k) => p.blanks.includes(k) ? "__" : v).join(", "),
        p.blanks.map(b => p.seq[b]).join(", "),
        `Rule: ${ruleText(p.delta)}.`));

      // Level 3: Q1-Q2 missing FIRST and interior term (3-digit); Q3-Q4 pattern tables jumping to Step 6; Q5-Q6 visual blocks asking for Step 5 & 6
      const p3Seq = ctx.gen(2, (rng, idx) => {
        const inc = idx === 0;
        const step = rng.pick([7, 8, 9, 12, 13, 15, 18, 25]);
        const start = inc ? rng.int(105, 290) : rng.int(step * 5 + 115, 420);
        const delta = inc ? step : -step;
        const seq = makeSeq(start, delta, 6);
        const blanks = [0, 3];
        return { id: `pfa1b-L3S-${start}-${delta}`, seq, delta, blanks };
      });
      const p3Tbl = ctx.gen(2, (rng, idx) => {
        const inc = idx === 0;
        const step = rng.pick([6, 7, 8, 9, 11, 12, 15]);
        const start = inc ? rng.int(12, 65) : rng.int(step * 6 + 15, 160);
        const delta = inc ? step : -step;
        const steps = [1, 2, 3, 4, 5, 6];
        const vals = makeSeq(start, delta, 6);
        const blanks = [3, 5];
        return { id: `pfa1b-L3T-${start}-${delta}`, steps, vals, delta, blanks };
      });
      const p3Vis = ctx.gen(2, (rng, idx) => {
        const inc = idx === 0;
        const step = rng.pick([1, 2, 3, 4, 5]);
        const start = inc ? rng.int(1, 10) : rng.int(step * 5 + 1, step * 5 + 9);
        const delta = inc ? step : -step;
        const seq = makeSeq(start, delta, 6);
        const shape = rng.pick(["square", "circle"]);
        return { id: `pfa1b-L3V-${shape}-${start}-${delta}`, seq, delta, inc, shape };
      });
      p3Seq.forEach((p, i) => ctx.rec(3, i + 1, p.seq.map((v, k) => p.blanks.includes(k) ? "__" : v).join(", "),
        `${p.seq[0]}, ${p.seq[3]}`, `Rule: ${ruleText(p.delta)} (work backward for term 1).`));
      p3Tbl.forEach((p, i) => ctx.rec(3, i + 3, `Pattern table (${p.vals.slice(0, 3).join(", ")}, ...)`,
        `Step 4=${p.vals[3]}, Step 6=${p.vals[5]}`, `Rule: ${ruleText(p.delta)}.`));
      p3Vis.forEach((p, i) => ctx.rec(3, i + 5, `Visual pattern (${p.seq.slice(0, 4).join(", ")})`,
        `Step 5=${p.seq[4]}, Step 6=${p.seq[5]}`, `Rule: ${ruleText(p.delta)}.`));

      return {
        1: sheet(3, ctx, 1, "Extend Patterns", "Finding the Next Two Terms",
          "Find the addition or subtraction rule for each pattern and fill in the next two terms.",
          key => grid(p1.map((p, i) => {
            if (p.isNL) {
              const allMin = Math.min(...p.seq), allMax = Math.max(...p.seq);
              const nlMin = Math.max(0, Math.floor(allMin / 2) * 2 - 2);
              const nlMax = Math.ceil(allMax / 2) * 2 + 2;
              const nlStep = (nlMax - nlMin) > 22 ? 2 : 1;
              const marks = p.seq.slice(0, 4).map(v => ({ v, color: "#1d4ed8", label: String(v) }));
              return qcell(i + 1, `Extend the pattern shown on the number line:`,
                numberLineSvg({ min: nlMin, max: nlMax, step: nlStep, labelStep: nlStep * 2, w: 270, h: 48, marks }) +
                `<div class="qrow"><span class="small">Next two terms:</span> ${inp(key, p.seq[4], { sm: true, size: 3 })}, ${inp(key, p.seq[5], { sm: true, size: 3 })}</div>`
              );
            }
            return qcell(i + 1, `Find the next two terms:`,
              seqChipHtml(p.seq, [4, 5], key)
            );
          }), 2),
          `<b>8, 14, 20, 26, __, __</b> → Rule is Add 6 → <b>32, 38</b>.`
        ),
        2: sheet(3, ctx, 2, "Find Missing Pattern Terms", "Missing Interior Terms",
          "Use the neighboring numbers to discover the rule, then fill in both missing terms.",
          key => grid(p2.map((p, i) => qcell(i + 1, `Fill in the missing numbers:`,
            seqChipHtml(p.seq, p.blanks, key)
          )), 2),
          `Look at two consecutive given numbers first: in <b>15, __, 29, 36</b>, 36 − 29 = 7, so 15 + 7 = <b>22</b>.`
        ),
        3: sheet(3, ctx, 3, "Analyze Patterns", "Missing First Terms, Tables & Visual Patterns",
          "Work forward and backward to complete each sequence, table, or tile pattern.",
          key => grid([
            ...p3Seq.map((p, i) => qcell(i + 1, `Find the missing first and interior terms:`,
              seqChipHtml(p.seq, p.blanks, key)
            )),
            ...p3Tbl.map((p, i) => qcell(i + 3, `Complete the pattern table:`,
              patternTableHtml({ steps: p.steps, vals: p.vals, blankIdxs: p.blanks, key, compact: true })
            )),
            ...p3Vis.map((p, i) => qcell(i + 5, `How many ${p.shape === "square" ? "squares" : "dots"} in Step 5 and Step 6?`,
              patternBlocksSvg(p.seq.slice(0, 4), { shape: p.shape, cell: 8, cols: 6 }) +
              `<div class="qrow"><span class="small">Step 5:</span> ${inp(key, p.seq[4], { sm: true, size: 3 })} <span class="small">Step 6:</span> ${inp(key, p.seq[5], { sm: true, size: 3 })}</div>`
            ))
          ], 2),
          `To find a missing <b>first</b> term in an adding pattern, subtract the step from the second term.`
        )
      };
    }
  });

  // ============================================================================
  // 9. SOL 3.PFA.1.c — Solve contextual problems using patterns
  // ============================================================================
  const STORY_INC = [
    { id: "save", stepUnit: "Week", item: "dollars", make: (n, s, d) => `${n} has $${s} in a savings jar on Week 1 and adds $${d} each week.` },
    { id: "read", stepUnit: "Day", item: "pages", make: (n, s, d) => `${n} reads ${s} pages on Day 1 and increases by ${d} pages each day.` },
    { id: "stickers", stepUnit: "Day", item: "stickers", make: (n, s, d) => `${n} starts with ${s} stickers on Day 1 and earns ${d} more stickers each day.` },
    { id: "plant", stepUnit: "Week", item: "centimeters", make: (n, s, d) => `${n}'s sunflower is ${s} cm tall in Week 1 and grows ${d} cm taller each week.` },
    { id: "books", stepUnit: "Month", item: "books", make: (n, s, d) => `${n}'s class library has ${s} books in Month 1 and adds ${d} new books each month.` },
    { id: "shells", stepUnit: "Day", item: "shells", make: (n, s, d) => `${n} has ${s} shells on Day 1 at the beach and finds ${d} more shells each day.` },
    { id: "blocks", stepUnit: "Tower", item: "blocks", make: (n, s, d) => `${n} builds Tower 1 with ${s} blocks and adds ${d} blocks for each next tower.` },
    { id: "laps", stepUnit: "Day", item: "laps", make: (n, s, d) => `${n} walks ${s} laps on Day 1 and adds ${d} more laps every day.` }
  ];

  const STORY_DEC = [
    { id: "marbles", stepUnit: "Day", item: "marbles", make: (n, s, d) => `${n} has ${s} marbles on Day 1 and gives ${d} marbles to friends each day.` },
    { id: "crayons", stepUnit: "Week", item: "crayons", make: (n, s, d) => `An art bin has ${s} crayons in Week 1 and uses ${d} crayons each week.` },
    { id: "tickets", stepUnit: "Game", item: "tickets", make: (n, s, d) => `${n} starts Game 1 with ${s} arcade tickets and spends ${d} tickets on each next game.` },
    { id: "apples", stepUnit: "Day", item: "apples", make: (n, s, d) => `A farm stand has ${s} apples on Day 1 and sells ${d} apples each day.` },
    { id: "cards", stepUnit: "Round", item: "cards", make: (n, s, d) => `${n} holds ${s} cards in Round 1 and plays ${d} cards each next round.` },
    { id: "beads", stepUnit: "Bracelet", item: "beads", make: (n, s, d) => `${n} has ${s} beads left after Bracelet 1 and uses ${d} beads for each next bracelet.` },
    { id: "cookies", stepUnit: "Tray", item: "cookies", make: (n, s, d) => `A bakery has ${s} cookies left after Tray 1 and packs ${d} fewer cookies each next tray.` },
    { id: "water", stepUnit: "Hour", item: "liters", make: (n, s, d) => `A rain barrel holds ${s} liters in Hour 1 and drains ${d} liters each hour.` }
  ];

  register({
    code: "3.PFA.1.c",
    strand: "PFA",
    title: "Pattern Word Problems",
    levels: ["L1: Guided Story Tables", "L2: Growing & Shrinking Stories", "L3: Multi-Step Pattern Stories"],
    build(ctx) {
      // Level 1: 4 guided stories with a 5-step table (Steps 1-3 given, Steps 4 & 5 blank)
      const p1 = ctx.gen(4, (rng, idx) => {
        const inc = idx % 2 === 0;
        const tpl = rng.pick(inc ? STORY_INC : STORY_DEC);
        const name = rng.pick(NAMES);
        const step = rng.pick([3, 4, 5, 6, 7, 8]);
        const start = inc ? rng.int(5, 25) : rng.int(step * 4 + 10, 75);
        const delta = inc ? step : -step;
        const vals = makeSeq(start, delta, 5);
        return {
          id: `pfa1c-L1-${tpl.id}-${name}-${start}-${delta}`,
          story: tpl.make(name, start, step),
          stepUnit: tpl.stepUnit,
          item: tpl.item,
          vals, delta
        };
      });
      p1.forEach((p, i) => ctx.rec(1, i + 1, p.story,
        `${p.stepUnit} 4=${p.vals[3]}, ${p.stepUnit} 5=${p.vals[4]}`, `Rule: ${ruleText(p.delta)}.`));

      // Level 2: 4 contextual word problems (2 inc, 2 dec) -> ask for Step 4 and Step 6 (no table given)
      const p2 = ctx.gen(4, (rng, idx) => {
        const inc = idx % 2 === 0;
        const tpl = rng.pick(inc ? STORY_INC : STORY_DEC);
        const name = rng.pick(NAMES);
        const step = rng.pick([4, 5, 6, 7, 8, 9, 10, 12]);
        const start = inc ? rng.int(10, 45) : rng.int(step * 6 + 12, 135);
        const delta = inc ? step : -step;
        const vals = makeSeq(start, delta, 6);
        return {
          id: `pfa1c-L2-${tpl.id}-${name}-${start}-${delta}`,
          story: tpl.make(name, start, step),
          stepUnit: tpl.stepUnit,
          item: tpl.item,
          vals, delta
        };
      });
      p2.forEach((p, i) => ctx.rec(2, i + 1, p.story,
        `${p.stepUnit} 4=${p.vals[3]}; ${p.stepUnit} 6=${p.vals[5]}`, `Pattern: ${p.vals.join(", ")}.`));

      // Level 3: 4 multi-step stories -> (a) value at Step 5 or 6, AND (b) which step reaches a target value (Step 7 or 8)!
      const p3 = ctx.gen(4, (rng, idx) => {
        const inc = idx % 2 === 0;
        const tpl = rng.pick(inc ? STORY_INC : STORY_DEC);
        const name = rng.pick(NAMES);
        const step = rng.pick([6, 7, 8, 9, 12, 15, 20]);
        const targetStep = rng.pick([7, 8]);
        const start = inc ? rng.int(15, 75) : rng.int(step * (targetStep - 1) + 12, step * (targetStep - 1) + 55);
        const delta = inc ? step : -step;
        const vals = makeSeq(start, delta, targetStep);
        const askStep = rng.pick([4, 5]);
        return {
          id: `pfa1c-L3-${tpl.id}-${name}-${start}-${delta}-${targetStep}`,
          story: tpl.make(name, start, step),
          stepUnit: tpl.stepUnit,
          item: tpl.item,
          askStep, askVal: vals[askStep - 1],
          targetStep, targetVal: vals[targetStep - 1],
          vals, delta
        };
      });
      p3.forEach((p, i) => ctx.rec(3, i + 1, p.story,
        `a) ${p.stepUnit} ${p.askStep}=${p.askVal}; b) ${p.stepUnit} ${p.targetStep} reaches ${p.targetVal}`,
        `Pattern: ${p.vals.join(", ")}.`));

      return {
        1: sheet(3, ctx, 1, "Pattern Word Problems", "Guided Growing & Shrinking Stories",
          "Read each story and complete the pattern table to find the missing values.",
          key => vlist(p1.map((p, i) =>
            `<div class="qhead"><span class="qn">${i + 1})</span><span>${p.story}</span></div>` +
            `<div class="qrow">${patternTableHtml({ topLabel: p.stepUnit, botLabel: p.item[0].toUpperCase() + p.item.slice(1), steps: [1, 2, 3, 4, 5], vals: p.vals, blankIdxs: [3, 4], key })}</div>`
          )),
          `Day 1 = 12, adds 4 each day → Day 2 = 16, Day 3 = 20, Day 4 = <b>24</b>, Day 5 = <b>28</b>.`
        ),
        2: sheet(3, ctx, 2, "Pattern Word Problems", "Solving Contextual Pattern Stories",
          "Use an addition or subtraction pattern to solve each story problem.",
          key => vlist(p2.map((p, i) =>
            `<div class="qhead"><span class="qn">${i + 1})</span><span>${p.story}</span></div>` +
            `<div class="qrow">` +
              `<span class="small">a) How many ${p.item} on <b>${p.stepUnit} 4</b>?</span> ${inp(key, p.vals[3], { sm: true, size: 4 })}` +
              `<span class="small" style="margin-left:14px">b) How many ${p.item} on <b>${p.stepUnit} 6</b>?</span> ${inp(key, p.vals[5], { sm: true, size: 4 })}` +
            `</div>`
          )),
          `List the terms step-by-step from Step 1 to avoid off-by-one mistakes.`
        ),
        3: sheet(3, ctx, 3, "Pattern Word Problems", "Multi-Step Pattern Extensions",
          "Extend each story pattern to find the value at a later step and determine which step reaches the target number.",
          key => vlist(p3.map((p, i) =>
            `<div class="qhead"><span class="qn">${i + 1})</span><span>${p.story}</span></div>` +
            `<div class="qrow">` +
              `<span class="small">a) How many ${p.item} on <b>${p.stepUnit} ${p.askStep}</b>?</span> ${inp(key, p.askVal, { sm: true, size: 4 })}` +
            `</div>` +
            `<div class="qrow">` +
              `<span class="small">b) On which <b>${p.stepUnit}</b> will the amount equal <b>${p.targetVal}</b>? ${p.stepUnit}</span> ${inp(key, p.targetStep, { sm: true, size: 3 })}` +
            `</div>`
          )),
          `Keep extending the pattern term by term and number each step (1, 2, 3, …) until you hit the target.`
        )
      };
    }
  });

  // ============================================================================
  // 10. SOL 3.PFA.1.d — Create increasing and decreasing patterns from a rule
  // ============================================================================
  register({
    code: "3.PFA.1.d",
    strand: "PFA",
    title: "Create Patterns from a Rule",
    levels: ["L1: Write Sequences from Rules", "L2: Plot Patterns on Number Lines", "L3: Scaled Number Lines & Tables"],
    build(ctx) {
      // Level 1: 6 rules (start + Add/Subtract d) -> write next 4 terms
      const p1 = ctx.gen(6, (rng, idx) => {
        const inc = idx % 2 === 0;
        const step = rng.pick([2, 3, 4, 5, 6, 7, 8, 9, 10]);
        const start = inc ? rng.int(2, 40) : rng.int(step * 4 + 5, 95);
        const delta = inc ? step : -step;
        const seq = makeSeq(start, delta, 5);
        return { id: `pfa1d-L1-${start}-${delta}`, start, delta, seq };
      });
      p1.forEach((p, i) => ctx.rec(1, i + 1, `Start at ${p.start}. Rule: ${ruleText(p.delta)}.`,
        p.seq.slice(1).join(", "), "Apply the rule 4 times."));

      // Level 2: 4 interactive numberLineSvg problems!
      // CRITICAL: min is always a multiple of tick so every tick snaps cleanly in interactive.js!
      const nlConfigsL2 = [
        { tick: 2, spanTicks: 14, labelStep: 4, diffs: [2, 4, 6] },
        { tick: 5, spanTicks: 12, labelStep: 10, diffs: [5, 10, 15] },
        { tick: 3, spanTicks: 12, labelStep: 6, diffs: [3, 6, 9] },
        { tick: 4, spanTicks: 12, labelStep: 8, diffs: [4, 8, 12] }
      ];
      const p2 = ctx.gen(4, (rng, idx) => {
        const cfg = nlConfigsL2[idx];
        const inc = idx % 2 === 0;
        const diff = rng.pick(cfg.diffs);
        const delta = inc ? diff : -diff;
        const baseTicks = rng.int(0, 12);
        const min = baseTicks * cfg.tick;
        const max = (baseTicks + cfg.spanTicks) * cfg.tick;
        const dTicks = diff / cfg.tick;
        const relStart = inc
          ? rng.int(1, cfg.spanTicks - 3 * dTicks)
          : rng.int(3 * dTicks + 1, cfg.spanTicks);
        if (relStart < 0 || relStart > cfg.spanTicks) return null;
        const start = min + relStart * cfg.tick;
        const seq = makeSeq(start, delta, 4);
        if (seq.some(v => v < min || v > max)) return null;
        return {
          id: `pfa1d-L2-${cfg.tick}-${min}-${start}-${delta}`,
          min, max, tick: cfg.tick, labelStep: cfg.labelStep,
          start, delta, seq, ans: seq.slice(1)
        };
      });
      p2.forEach((p, i) => ctx.rec(2, i + 1, `Start at ${p.start}. Rule: ${ruleText(p.delta)}. Plot next 3 terms.`,
        p.ans.join(", "), `Number line ticks count by ${p.tick}.`));

      // Level 3: Q1-Q2 interactive numberLineSvg (scale 5 or 10 with shifted min, plot next 4 terms + write 6th term);
      // Q3-Q4 create a 5-step table from rule + find 7th term
      const p3NL = ctx.gen(2, (rng, idx) => {
        const inc = idx === 0;
        const tick = rng.pick(idx === 0 ? [3, 4, 5] : [5, 10]);
        const spanTicks = 12;
        const baseTicks = rng.int(0, 15) * 2;
        const min = baseTicks * tick;
        const max = (baseTicks + spanTicks) * tick;
        const labelStep = tick * 2;
        const diff = tick * rng.pick([1, 2]);
        const delta = inc ? diff : -diff;
        const dTicks = diff / tick;
        const relStart = inc ? rng.int(1, spanTicks - 4 * dTicks) : rng.int(4 * dTicks + 1, spanTicks);
        const start = min + relStart * tick;
        const seq = makeSeq(start, delta, 6);
        if (seq.slice(0, 5).some(v => v < min || v > max) || seq[5] < 0) return null;
        return {
          id: `pfa1d-L3NL-${tick}-${min}-${start}-${delta}`,
          min, max, tick, labelStep, start, delta, seq, ans: seq.slice(1, 5), sixth: seq[5]
        };
      });
      const p3Tbl = ctx.gen(2, (rng, idx) => {
        const inc = idx === 0;
        const step = rng.pick([7, 8, 9, 12, 14, 15, 18, 25]);
        const start = inc ? rng.int(25, 110) : rng.int(step * 6 + 20, 260);
        const delta = inc ? step : -step;
        const seq = makeSeq(start, delta, 7);
        return { id: `pfa1d-L3T-${start}-${delta}`, start, delta, seq };
      });
      p3NL.forEach((p, i) => ctx.rec(3, i + 1, `Start at ${p.start}. Rule: ${ruleText(p.delta)}. Plot next 4 terms & write 6th term.`,
        `Plot: ${p.ans.join(", ")}; 6th term=${p.sixth}`, `Scale counts by ${p.tick}.`));
      p3Tbl.forEach((p, i) => ctx.rec(3, i + 3, `Create table: Start at ${p.start}, Rule: ${ruleText(p.delta)}.`,
        `Steps 2–5: ${p.seq.slice(1, 5).join(", ")}; Step 7=${p.seq[6]}`, "Continue the rule to Step 7."));

      return {
        1: sheet(3, ctx, 1, "Create Patterns from a Rule", "Building Number Patterns",
          "Start at the given number and apply the rule to write the next four terms of each pattern.",
          key => grid(p1.map((p, i) => qcell(i + 1, `Start at <b>${p.start}</b>. &nbsp;Rule: <b>${ruleText(p.delta)}</b>`,
            seqChipHtml(p.seq, [1, 2, 3, 4], key)
          )), 2),
          `Start at <b>20</b>, Rule: <b>Subtract 4</b> → 20, <b>16, 12, 8, 4</b>.`
        ),
        2: sheet(3, ctx, 2, "Create Patterns on Number Lines", "Plotting Increasing & Decreasing Patterns",
          "The starting number is marked with a blue dot. Click on the number line to plot the next 3 terms of each pattern.",
          key => vlist(p2.map((p, i) =>
            `<div class="qhead"><span class="qn">${i + 1})</span><span>Start at <b>${p.start}</b> (blue dot). Rule: <b>${ruleText(p.delta)}</b>. Plot the next 3 terms.</span></div>` +
            `<div class="qrow" style="justify-content:center">${numberLineSvg({
              min: p.min, max: p.max, step: p.tick, labelStep: p.labelStep, w: 500, h: 52,
              marks: [{ v: p.start, color: "#1d4ed8", label: String(p.start) }],
              interactive: true, key, ans: p.ans, showVal: true
            })}</div>`
          )),
          `Click a tick mark to place a point. Click a placed point again to remove it.`
        ),
        3: sheet(3, ctx, 3, "Create Patterns from a Rule", "Scaled Number Lines & Pattern Tables",
          "For #1–2, plot the next 4 terms on the number line and write the 6th term. For #3–4, complete the table and find Step 7.",
          key => vlist([
            ...p3NL.map((p, i) =>
              `<div class="qhead"><span class="qn">${i + 1})</span><span>Start at <b>${p.start}</b> (blue dot). Rule: <b>${ruleText(p.delta)}</b>. Plot the next 4 terms.</span></div>` +
              `<div class="qrow" style="justify-content:center">${numberLineSvg({
                min: p.min, max: p.max, step: p.tick, labelStep: p.labelStep, w: 480, h: 50,
                marks: [{ v: p.start, color: "#1d4ed8", label: String(p.start) }],
                interactive: true, key, ans: p.ans, showVal: true
              })}</div>` +
              `<div class="qrow"><span class="small">What is the <b>6th term</b> in this pattern?</span> ${inp(key, p.sixth, { sm: true, size: 4 })}</div>`
            ),
            ...p3Tbl.map((p, i) =>
              `<div class="qhead"><span class="qn">${i + 3})</span><span>Start at <b>${p.start}</b> (Step 1). Rule: <b>${ruleText(p.delta)}</b>. Complete the table:</span></div>` +
              `<div class="qrow" style="justify-content:space-between">` +
                patternTableHtml({ steps: [1, 2, 3, 4, 5], vals: p.seq.slice(0, 5), blankIdxs: [1, 2, 3, 4], key, compact: true }) +
                `<span><span class="small">Step 7:</span> ${inp(key, p.seq[6], { sm: true, size: 4 })}</span>` +
              `</div>`
            )
          ]),
          `Double-check each step on the number line by counting jumps of the rule.`
        )
      };
    }
  });

  // ============================================================================
  // 11. SOL 3.PFA.1.e — Connect two different representations of the same pattern
  // ============================================================================
  register({
    code: "3.PFA.1.e",
    strand: "PFA",
    title: "Connect Pattern Representations",
    levels: ["L1: Match Lists to Rules & Visuals", "L2: Match Mixed Representations", "L3: Choose Matching Representation & Extend"],
    build(ctx) {
      // Level 1: 5-pair match() — Left: 4-term number list; Right: word rule + start OR visual block pattern
      const l1Pairs = ctx.gen(5, (rng, idx) => {
        const inc = idx % 2 === 0;
        const isVis = idx < 2;
        const step = isVis ? rng.pick([1, 2, 3, 4]) : rng.pick([3, 4, 5, 6, 7, 8, 9, 10]);
        const start = isVis
          ? (inc ? rng.int(1, 7) : rng.int(step * 3 + 1, step * 3 + 7))
          : (inc ? rng.int(4, 35) : rng.int(step * 3 + 8, 78));
        const delta = inc ? step : -step;
        const seq = makeSeq(start, delta, 4);
        const shape = rng.pick(["square", "circle"]);
        return {
          id: `pfa1e-L1-${isVis ? "V-" + shape : "R"}-${start}-${delta}`,
          seq, start, delta, isVis,
          left: `<b>${seq.join(", ")}</b>`,
          right: isVis
            ? patternBlocksSvg(seq, { shape, cell: 6.5, cols: 5, compact: true, hideLabels: true })
            : `Start at <b>${start}</b>, ${ruleText(delta)}`
        };
      });
      // Ensure all 5 sequences have distinct starts/deltas (already guaranteed by id, double check distinct first terms too)
      need(new Set(l1Pairs.map(p => `${p.start}:${p.delta}`)).size === 5, "distinct pairs L1");
      const l1Order = ctx.rng.shuffle([0, 1, 2, 3, 4]);
      const l1Perm = l1Pairs.map((_, i) => l1Order.indexOf(i));
      l1Pairs.forEach((p, i) => ctx.rec(1, i + 1, p.seq.join(", "),
        `${"ABCDE"[l1Perm[i]]} (Start ${p.start}, ${ruleText(p.delta)})`, "Match each sequence to its equivalent representation."));

      // Level 2: 5-pair match() — Diverse representations:
      // 0: Visual blocks ↔ Number list
      // 1: Step table ↔ Start + Rule
      // 2: Number line ↔ Number list
      // 3: Short story ↔ Number list
      // 4: Step table ↔ Mini number line
      const [l2] = ctx.gen(1, (rng) => {
        const usedKeys = new Set();
        function pickPat(inc, steps, sMin, sMax) {
          for (let t = 0; t < 40; t++) {
            const st = rng.pick(steps);
            const delta = inc ? st : -st;
            const s = rng.int(sMin, sMax);
            const k = `${s}:${delta}`;
            if (!usedKeys.has(k)) { usedKeys.add(k); return { start: s, delta, seq: makeSeq(s, delta, 4) }; }
          }
          return null;
        }
        const p0 = pickPat(true, [2, 3], 1, 3);
        const p1 = pickPat(false, [4, 5, 6, 7], 36, 68);
        const p2 = pickPat(true, [4, 5], 2, 10);
        const p3 = pickPat(false, [3, 6, 8], 32, 60);
        const p4 = pickPat(true, [3, 6], 3, 9);
        if (!p0 || !p1 || !p2 || !p3 || !p4) return null;

        const nlMin2 = 0, nlMax2 = Math.ceil(p2.seq[3] / 5) * 5 + 5;
        const nlMin4 = 0, nlMax4 = Math.ceil(p4.seq[3] / 5) * 5 + 5;
        const nm = rng.pick(NAMES);
        const pairs = [
          {
            desc: `Visual tiles (${p0.seq.join(", ")})`,
            left: patternBlocksSvg(p0.seq, { shape: "square", cell: 7, cols: 4, compact: true, hideLabels: true }),
            right: `<b>${p0.seq.join(", ")}</b>`
          },
          {
            desc: `Table (${p1.seq.join(", ")})`,
            left: `<span style="font-size:10pt">Step 1→<b>${p1.seq[0]}</b>, 2→<b>${p1.seq[1]}</b>, 3→<b>${p1.seq[2]}</b>, 4→<b>${p1.seq[3]}</b></span>`,
            right: `Start at <b>${p1.start}</b>, ${ruleText(p1.delta)}`
          },
          {
            desc: `Number line (${p2.seq.join(", ")})`,
            left: numberLineSvg({ min: nlMin2, max: nlMax2, step: 5, labelStep: 10, w: 190, h: 42, marks: p2.seq.map(v => ({ v, color: "#1d4ed8", label: String(v) })) }),
            right: `<b>${p2.seq.join(", ")}</b>`
          },
          {
            desc: `Story (${p3.seq.join(", ")})`,
            left: `<span style="font-size:10pt">${nm} has ${p3.start} stickers and gives away ${Math.abs(p3.delta)} each day.</span>`,
            right: `<b>${p3.seq.join(", ")}</b>`
          },
          {
            desc: `Table (${p4.seq.join(", ")})`,
            left: `<span style="font-size:10pt">Step 1→<b>${p4.seq[0]}</b>, 2→<b>${p4.seq[1]}</b>, 3→<b>${p4.seq[2]}</b>, 4→<b>${p4.seq[3]}</b></span>`,
            right: numberLineSvg({ min: nlMin4, max: nlMax4, step: 5, labelStep: 10, w: 190, h: 42, marks: p4.seq.map(v => ({ v, color: "#15803d", label: String(v) })) })
          }
        ];
        const order = rng.shuffle([0, 1, 2, 3, 4]);
        const perm = pairs.map((_, i) => order.indexOf(i));
        return {
          id: `pfa1e-L2-${p0.start}${p0.delta}-${p1.start}${p1.delta}-${p2.start}${p2.delta}-${p3.start}${p3.delta}-${p4.start}${p4.delta}`,
          pairs, order, perm
        };
      });
      l2.pairs.forEach((p, i) => ctx.rec(2, i + 1, p.desc, `${"ABCDE"[l2.perm[i]]}`, "Compare the starting value and step change."));

      // Level 3: 4 items in 2×2 grid — Given one representation (visual, number line, story, table), pick matching representation + write 5th term
      const p3 = ctx.gen(4, (rng, idx) => {
        const inc = idx % 2 === 0;
        const kind = ["visual", "numline", "story", "table"][idx];
        const step = kind === "visual" ? rng.pick([2, 3]) : rng.pick([4, 5, 6, 7, 8, 9, 12]);
        const start = kind === "visual"
          ? (inc ? rng.int(2, 4) : rng.int(step * 3 + 2, step * 3 + 4))
          : kind === "numline"
            ? (inc ? rng.int(4, 12) : rng.int(step * 3 + 6, step * 3 + 14))
            : (inc ? rng.int(12, 55) : rng.int(step * 4 + 14, 115));
        const delta = inc ? step : -step;
        const seq = makeSeq(start, delta, 5);
        const goodStr = seq.slice(0, 4).join(", ");
        const bad1 = makeSeq(start, -delta, 4).map(v => Math.max(0, v)).join(", ");
        const bad2 = makeSeq(start, inc ? step + 2 : -(step + 2), 4).map(v => Math.max(0, v)).join(", ");
        if (bad1 === goodStr || bad2 === goodStr || bad1 === bad2) return null;
        const opts = rng.shuffle([
          { txt: goodStr, ok: true },
          { txt: bad1, ok: false },
          { txt: bad2, ok: false }
        ]);
        const ansIdx = opts.findIndex(o => o.ok);
        const nm = rng.pick(NAMES);
        const tpl = rng.pick(inc ? STORY_INC : STORY_DEC);
        return {
          id: `pfa1e-L3-${kind}-${start}-${delta}-${nm}`,
          kind, start, delta, step, seq, opts: opts.map(o => o.txt), ansIdx,
          story: tpl.make(nm, start, step), goodStr
        };
      });
      p3.forEach((p, i) => ctx.rec(3, i + 1, `${p.kind} pattern (${p.goodStr})`,
        `Match: ${p.goodStr}; 5th term=${p.seq[4]}`, `Rule: ${ruleText(p.delta)}.`));

      return {
        1: sheet(3, ctx, 1, "Connect Pattern Representations", "Matching Sequences to Rules & Visuals",
          "Click a dot on the left and then its matching dot on the right to connect each number pattern to the same pattern shown another way.",
          key => match(key, l1Pairs.map(p => p.left), l1Order.map(idx => l1Pairs[idx].right), l1Perm),
          `<b>3, 6, 9, 12</b> matches <b>Start at 3, Add 3</b> (and a tile pattern with 3, 6, 9, 12 tiles).`
        ),
        2: sheet(3, ctx, 2, "Connect Pattern Representations", "Matching Tables, Visuals, Stories & Number Lines",
          "Connect each pattern on the left to the different representation of the SAME pattern on the right.",
          key => match(key, l2.pairs.map(p => p.left), l2.order.map(idx => l2.pairs[idx].right), l2.perm),
          `Check the <b>starting term</b> and the <b>change between steps</b> to match representations.`
        ),
        3: sheet(3, ctx, 3, "Connect Pattern Representations", "Translating & Extending Patterns",
          "For each representation, select the number sequence that matches the exact same pattern, then find the 5th term.",
          key => grid(p3.map((p, i) => {
            let repHtml = "";
            if (p.kind === "visual") {
              repHtml = patternBlocksSvg(p.seq.slice(0, 4), { shape: "square", cell: 8.5, cols: 4 });
            } else if (p.kind === "numline") {
              const mx = Math.ceil(Math.max(...p.seq.slice(0, 4)) / 5) * 5 + 5;
              repHtml = numberLineSvg({ min: 0, max: mx, step: 5, labelStep: 10, w: 268, h: 48, marks: p.seq.slice(0, 4).map(v => ({ v, color: "#1d4ed8", label: String(v) })) });
            } else if (p.kind === "story") {
              repHtml = `<div style="font-size:10.5pt;background:#f8fafc;border:1px solid #cbd5e1;border-radius:4px;padding:5px 7px">${p.story}</div>`;
            } else {
              repHtml = patternTableHtml({ steps: [1, 2, 3, 4], vals: p.seq.slice(0, 4), compact: true });
            }
            return qcell(i + 1, `Match this <b>${p.kind === "numline" ? "number line" : p.kind}</b> pattern:`,
              repHtml +
              `<div class="qrow"><span class="small">Same pattern:</span> ${choice(key, p.opts, p.ansIdx)}</div>` +
              `<div class="qrow"><span class="small">5th term:</span> ${inp(key, p.seq[4], { sm: true, size: 4 })}</div>`
            );
          }), 2),
          `Two representations match only when they have the <b>same starting value</b> AND the <b>same +/− rule</b>.`
        )
      };
    }
  });

  // ============================================================================
  // 12. SOL 3.PFA.1 — Parent Capstone: Increasing & Decreasing Patterns
  // ============================================================================
  register({
    code: "3.PFA.1",
    strand: "PFA",
    title: "Increasing & Decreasing Patterns",
    parent: ["3.PFA.1.a", "3.PFA.1.b", "3.PFA.1.c", "3.PFA.1.d", "3.PFA.1.e"],
    levels: ["L1: Core Pattern Skills", "L2: Mixed Pattern Fluency", "L3: Multi-Representation Mastery"],
    build(ctx) {
      // Level 1: 4 items in 2×2 grid — Q1 describe inc/dec + step, Q2 extend by 2 terms, Q3 guided story table, Q4 create from rule
      const [l1] = ctx.gen(1, (rng) => {
        const d1 = rng.pick([3, 4, 5, 6, 7]);
        const s1 = rng.int(d1 * 4 + 6, 70);
        const seq1 = makeSeq(s1, -d1, 5);

        const d2 = rng.pick([4, 5, 6, 8, 9]);
        const s2 = rng.int(5, 35);
        const seq2 = makeSeq(s2, d2, 6);

        const tpl = rng.pick(STORY_INC);
        const nm = rng.pick(NAMES);
        const d3 = rng.pick([3, 4, 5, 6]);
        const s3 = rng.int(6, 20);
        const seq3 = makeSeq(s3, d3, 5);

        const d4 = rng.pick([3, 4, 5, 6, 7]);
        const s4 = rng.int(8, 30);
        const seq4 = makeSeq(s4, d4, 4);
        return {
          id: `pfa1-L1-${s1}${d1}-${s2}${d2}-${s3}${d3}-${s4}${d4}`,
          seq1, d1, seq2, d2, tpl, nm, seq3, d3, seq4, d4
        };
      });
      ctx.rec(1, 1, `Describe: ${l1.seq1.join(", ")}`, `Decreasing by ${l1.d1}`, "Numbers go down.");
      ctx.rec(1, 2, `Extend: ${l1.seq2.slice(0, 4).join(", ")}, __, __`, `${l1.seq2[4]}, ${l1.seq2[5]}`, `Add ${l1.d2}.`);
      ctx.rec(1, 3, l1.tpl.make(l1.nm, l1.seq3[0], l1.d3), `${l1.tpl.stepUnit} 4=${l1.seq3[3]}, ${l1.tpl.stepUnit} 5=${l1.seq3[4]}`, `Add ${l1.d3}.`);
      ctx.rec(1, 4, `Create: Start at ${l1.seq4[0]}, Add ${l1.d4}`, l1.seq4.slice(1).join(", "), "Apply rule 3 times.");

      // Level 2: 4 items in vlist — Q1 describe & missing interior terms, Q2 contextual story, Q3 interactive numberLineSvg, Q4 match visual to list
      const [l2] = ctx.gen(1, (rng) => {
        const d1 = rng.pick([6, 7, 8, 9, 12]);
        const s1 = rng.int(12, 60);
        const seq1 = makeSeq(s1, d1, 6);

        const tpl = rng.pick(STORY_DEC);
        const nm = rng.pick(NAMES);
        const d2 = rng.pick([5, 6, 7, 8]);
        const s2 = rng.int(d2 * 5 + 15, 110);
        const seq2 = makeSeq(s2, -d2, 6);

        const tick = 5, max = 60, diff = rng.pick([5, 10]);
        const startTick = rng.int(1, 12 - 3 * (diff / tick));
        const s3 = startTick * tick;
        const seq3 = makeSeq(s3, diff, 4);

        const d4 = rng.pick([2, 3]);
        const s4 = rng.int(2, 4);
        const seq4 = makeSeq(s4, d4, 4);
        const opts4 = rng.shuffle([
          { txt: seq4.join(", "), ok: true },
          { txt: makeSeq(s4, d4 + 1, 4).join(", "), ok: false },
          { txt: makeSeq(s4 + 1, d4, 4).join(", "), ok: false }
        ]);
        return {
          id: `pfa1-L2-${s1}${d1}-${s2}${d2}-${s3}${diff}-${s4}${d4}`,
          seq1, d1, tpl, nm, seq2, d2, tick, max, diff, s3, seq3, seq4, d4,
          opts4: opts4.map(o => o.txt), ans4: opts4.findIndex(o => o.ok)
        };
      });
      ctx.rec(2, 1, `Missing terms: ${l2.seq1[0]}, __, ${l2.seq1[2]}, ${l2.seq1[3]}, __, ${l2.seq1[5]}`,
        `${l2.seq1[1]}, ${l2.seq1[4]} (Add ${l2.d1})`, "Find constant difference.");
      ctx.rec(2, 2, l2.tpl.make(l2.nm, l2.seq2[0], l2.d2), `${l2.tpl.stepUnit} 4=${l2.seq2[3]}, ${l2.tpl.stepUnit} 6=${l2.seq2[5]}`, `Subtract ${l2.d2}.`);
      ctx.rec(2, 3, `Plot from ${l2.s3}, Add ${l2.diff}`, l2.seq3.slice(1).join(", "), "Plot next 3 terms.");
      ctx.rec(2, 4, `Match tile pattern (${l2.seq4.join(", ")})`, l2.seq4.join(", "), "Count tiles in each step.");

      // Level 3: 4 items in vlist — Q1 3-digit missing first & middle term, Q2 2-step story ("which step?"), Q3 interactive decreasing numberLineSvg (scale 10), Q4 connect table to rule & 6th term
      const [l3] = ctx.gen(1, (rng) => {
        const d1 = rng.pick([8, 9, 12, 14, 15, 18]);
        const s1 = rng.int(120, 290);
        const seq1 = makeSeq(s1, d1, 6);

        const tpl = rng.pick(STORY_INC);
        const nm = rng.pick(NAMES);
        const d2 = rng.pick([7, 8, 9, 12, 15]);
        const s2 = rng.int(18, 60);
        const targetStep = rng.pick([6, 7]);
        const seq2 = makeSeq(s2, d2, targetStep);

        const tick = 10, max = 120, diff = rng.pick([10, 20]);
        const startTick = rng.int(4 * (diff / tick) + 1, 12);
        const s3 = startTick * tick;
        const seq3 = makeSeq(s3, -diff, 5);

        const d4 = rng.pick([6, 7, 8, 9, 11]);
        const s4 = rng.int(d4 * 5 + 18, 130);
        const seq4 = makeSeq(s4, -d4, 6);
        const opts4 = rng.shuffle([
          { txt: `Start at ${s4}, Subtract ${d4}`, ok: true },
          { txt: `Start at ${s4}, Add ${d4}`, ok: false },
          { txt: `Start at ${s4}, Subtract ${d4 + 2}`, ok: false }
        ]);
        return {
          id: `pfa1-L3-${s1}${d1}-${s2}${d2}-${s3}${diff}-${s4}${d4}`,
          seq1, d1, tpl, nm, seq2, d2, targetStep, tick, max, diff, s3, seq3, seq4, d4,
          opts4: opts4.map(o => o.txt), ans4: opts4.findIndex(o => o.ok)
        };
      });
      ctx.rec(3, 1, `Missing terms: __, ${l3.seq1[1]}, ${l3.seq1[2]}, __, ${l3.seq1[4]}, ${l3.seq1[5]}`,
        `${l3.seq1[0]}, ${l3.seq1[3]}`, `Rule: Add ${l3.d1}.`);
      ctx.rec(3, 2, l3.tpl.make(l3.nm, l3.seq2[0], l3.d2),
        `${l3.tpl.stepUnit} 4=${l3.seq2[3]}; Reaches ${l3.seq2[l3.targetStep - 1]} on ${l3.tpl.stepUnit} ${l3.targetStep}`, `Add ${l3.d2}.`);
      ctx.rec(3, 3, `Plot decreasing from ${l3.s3}, Subtract ${l3.diff}`, l3.seq3.slice(1).join(", "), "Plot next 4 terms.");
      ctx.rec(3, 4, `Table (${l3.seq4.slice(0, 4).join(", ")})`, `Start at ${l3.seq4[0]}, Subtract ${l3.d4}; Step 6=${l3.seq4[5]}`, "Connect table to rule.");

      return {
        1: sheet(3, ctx, 1, "Increasing & Decreasing Patterns", "Core Pattern Skills Review",
          "Identify, extend, apply, and create addition and subtraction patterns.",
          key => grid([
            qcell(1, `<b>Identify:</b> ${l1.seq1.join(",  ")}`,
              `<div class="qrow">${choice(key, ["Increasing", "Decreasing"], 1)} <span class="small">by</span> ${inp(key, l1.d1, { sm: true, size: 3 })}</div>`
            ),
            qcell(2, `<b>Extend:</b> Find the next two terms:`,
              seqChipHtml(l1.seq2, [4, 5], key)
            ),
            qcell(3, `<b>Word Problem:</b> ${l1.tpl.make(l1.nm, l1.seq3[0], l1.d3)}`,
              patternTableHtml({ topLabel: l1.tpl.stepUnit, botLabel: l1.tpl.item[0].toUpperCase() + l1.tpl.item.slice(1), steps: [1, 2, 3, 4, 5], vals: l1.seq3, blankIdxs: [3, 4], key, compact: true })
            ),
            qcell(4, `<b>Create:</b> Start at <b>${l1.seq4[0]}</b>. Rule: <b>Add ${l1.d4}</b>.`,
              seqChipHtml(l1.seq4, [1, 2, 3], key)
            )
          ], 2),
          `Find how much changes from one term to the next, then keep adding or subtracting that same amount.`
        ),
        2: sheet(3, ctx, 2, "Increasing & Decreasing Patterns", "Mixed Pattern Fluency",
          "Solve all four pattern tasks across lists, stories, number lines, and visuals.",
          key => vlist([
            `<div class="qhead"><span class="qn">1)</span><span>Fill in the missing terms:</span></div>` +
              `<div class="qrow">${seqChipHtml(l2.seq1, [1, 4], key)}</div>`,
            `<div class="qhead"><span class="qn">2)</span><span>${l2.tpl.make(l2.nm, l2.seq2[0], l2.d2)}</span></div>` +
              `<div class="qrow"><span class="small">${l2.tpl.stepUnit} 4:</span> ${inp(key, l2.seq2[3], { sm: true, size: 4 })} <span class="small" style="margin-left:12px">${l2.tpl.stepUnit} 6:</span> ${inp(key, l2.seq2[5], { sm: true, size: 4 })}</div>`,
            `<div class="qhead"><span class="qn">3)</span><span>Start at <b>${l2.s3}</b> (blue dot). Rule: <b>Add ${l2.diff}</b>. Click to plot the next 3 terms:</span></div>` +
              `<div class="qrow" style="justify-content:center">${numberLineSvg({ min: 0, max: l2.max, step: l2.tick, labelStep: 10, w: 480, h: 48, marks: [{ v: l2.s3, color: "#1d4ed8", label: String(l2.s3) }], interactive: true, key, ans: l2.seq3.slice(1), showVal: true })}</div>`,
            `<div class="qhead"><span class="qn">4)</span><span>Which number pattern matches these growing tiles?</span></div>` +
              `<div class="qrow" style="justify-content:space-between">${patternBlocksSvg(l2.seq4, { shape: "square", cell: 8.5, cols: 4 })} ${choice(key, l2.opts4, l2.ans4)}</div>`
          ]),
          `Check whether each pattern is increasing (+) or decreasing (−) before computing.`
        ),
        3: sheet(3, ctx, 3, "Increasing & Decreasing Patterns", "Multi-Representation Mastery",
          "Work forward and backward, solve multi-step pattern stories, plot decreasing patterns, and connect representations.",
          key => vlist([
            `<div class="qhead"><span class="qn">1)</span><span>Find the missing first and middle terms:</span></div>` +
              `<div class="qrow">${seqChipHtml(l3.seq1, [0, 3], key)}</div>`,
            `<div class="qhead"><span class="qn">2)</span><span>${l3.tpl.make(l3.nm, l3.seq2[0], l3.d2)}</span></div>` +
              `<div class="qrow"><span class="small">a) ${l3.tpl.stepUnit} 4:</span> ${inp(key, l3.seq2[3], { sm: true, size: 4 })} <span class="small" style="margin-left:12px">b) Which ${l3.tpl.stepUnit} reaches <b>${l3.seq2[l3.targetStep - 1]}</b>?</span> ${inp(key, l3.targetStep, { sm: true, size: 3 })}</div>`,
            `<div class="qhead"><span class="qn">3)</span><span>Start at <b>${l3.s3}</b> (blue dot). Rule: <b>Subtract ${l3.diff}</b>. Click to plot the next 4 terms:</span></div>` +
              `<div class="qrow" style="justify-content:center">${numberLineSvg({ min: 0, max: l3.max, step: l3.tick, labelStep: 20, w: 480, h: 48, marks: [{ v: l3.s3, color: "#1d4ed8", label: String(l3.s3) }], interactive: true, key, ans: l3.seq3.slice(1), showVal: true })}</div>`,
            `<div class="qhead"><span class="qn">4)</span><span>Match this table to its rule and find Step 6:</span></div>` +
              `<div class="qrow" style="justify-content:space-between">${patternTableHtml({ steps: [1, 2, 3, 4], vals: l3.seq4.slice(0, 4), compact: true })} ${choice(key, l3.opts4, l3.ans4)} <span><span class="small">Step 6:</span> ${inp(key, l3.seq4[5], { sm: true, size: 4 })}</span></div>`
          ]),
          `Check your answers by verifying every consecutive difference matches the rule.`
        )
      };
    }
  });
})();
