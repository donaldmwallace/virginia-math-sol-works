(() => {
  "use strict";
  const G = 2;

  // ============================================================================
  // Shared Helpers for 2.PS (Data Cycle) & 2.PFA (Repeating & Increasing Patterns)
  // ============================================================================

  const SURVEY_TOPICS = [
    { id: "fruit", title: "Favorite Fruit", q: "Which fruit do you like best?", sym: "★", unit: "students", cats: ["Apple", "Banana", "Grape", "Orange", "Peach", "Berry"] },
    { id: "pet", title: "Favorite Pet", q: "Which pet would you like to have?", sym: "♥", unit: "students", cats: ["Dog", "Cat", "Fish", "Bird", "Turtle", "Bunny"] },
    { id: "color", title: "Favorite Color", q: "What is your favorite color?", sym: "●", unit: "students", cats: ["Red", "Blue", "Green", "Yellow", "Purple", "Orange"] },
    { id: "sport", title: "Favorite Sport", q: "Which sport do you like to play?", sym: "★", unit: "students", cats: ["Soccer", "T-Ball", "Swim", "Track", "Tennis", "Dance"] },
    { id: "travel", title: "Way to School", q: "How do you travel to school?", sym: "▲", unit: "students", cats: ["Bus", "Car", "Walk", "Bike", "Van", "Train"] },
    { id: "snack", title: "Favorite Snack", q: "Which snack do you want for class?", sym: "■", unit: "students", cats: ["Pretzel", "Yogurt", "Cracker", "Popcorn", "Cheese", "Muffin"] },
    { id: "book", title: "Favorite Books", q: "What kind of book do you like best?", sym: "★", unit: "students", cats: ["Animals", "Space", "Funny", "Sports", "Nature", "Mystery"] },
    { id: "subj", title: "Favorite Subject", q: "Which school subject is your favorite?", sym: "●", unit: "students", cats: ["Math", "Reading", "Art", "Music", "Science", "Gym"] },
    { id: "cream", title: "Ice Cream Flavor", q: "Which ice cream flavor is your favorite?", sym: "♥", unit: "students", cats: ["Vanilla", "Choco", "Berry", "Mint", "Peach", "Swirl"] },
    { id: "weather", title: "Monthly Weather", q: "What kind of weather did we see each day?", sym: "☀", unit: "days", cats: ["Sunny", "Cloudy", "Rainy", "Windy", "Snowy", "Foggy"] },
    { id: "bugs", title: "Bugs Spotted", q: "Which garden bugs did our class spot?", sym: "●", unit: "bugs", cats: ["Ant", "Bee", "Beetle", "Moth", "Spider", "Firefly"] },
    { id: "park", title: "Park Fun", q: "Which park activity do you like best?", sym: "★", unit: "students", cats: ["Swings", "Slide", "Climb", "Tag", "Sandbox", "Picnic"] },
    { id: "veg", title: "Favorite Veggie", q: "Which vegetable do you like best?", sym: "▲", unit: "students", cats: ["Carrot", "Corn", "Peas", "Beans", "Celery", "Pepper"] },
    { id: "drink", title: "Favorite Drink", q: "Which drink do you pick with lunch?", sym: "●", unit: "students", cats: ["Water", "Milk", "Juice", "Cider", "Cocoa", "Punch"] },
    { id: "music", title: "Favorite Instrument", q: "Which instrument would you like to play?", sym: "♪", unit: "students", cats: ["Drum", "Piano", "Flute", "Guitar", "Bell", "Horn"] },
    { id: "farm", title: "Farm Animals", q: "Which farm animal is your favorite?", sym: "★", unit: "students", cats: ["Cow", "Pig", "Duck", "Horse", "Goat", "Sheep"] },
    { id: "zoo", title: "Zoo Animals", q: "Which zoo animal do you want to see first?", sym: "♥", unit: "students", cats: ["Lion", "Bear", "Zebra", "Panda", "Seal", "Otter"] },
    { id: "art", title: "Art Supplies", q: "Which art supply do you enjoy using most?", sym: "■", unit: "students", cats: ["Crayon", "Paint", "Clay", "Marker", "Chalk", "Glue"] },
    { id: "lunch", title: "Favorite Lunch", q: "Which hot lunch do you like best?", sym: "★", unit: "students", cats: ["Pizza", "Taco", "Pasta", "Soup", "Wrap", "Salad"] },
    { id: "game", title: "Recess Games", q: "Which recess game should we play today?", sym: "●", unit: "students", cats: ["Kickball", "Tag", "Jump", "Relay", "Hoops", "Chalk"] },
    { id: "season", title: "Favorite Season", q: "Which season of the year do you like best?", sym: "★", unit: "students", cats: ["Spring", "Summer", "Fall", "Winter"] },
    { id: "flower", title: "Garden Flowers", q: "Which flower did you count in the garden?", sym: "✿", unit: "flowers", cats: ["Rose", "Tulip", "Daisy", "Lily", "Poppy", "Iris"] },
    { id: "shell", title: "Shells Found", q: "Which kind of shell did we collect?", sym: "▲", unit: "shells", cats: ["Conch", "Clam", "Spiral", "Fan", "Star", "Sand"] },
    { id: "treat", title: "Bake Sale Treats", q: "Which bake sale treat sold the most?", sym: "♥", unit: "treats", cats: ["Cookie", "Pie", "Cupcake", "Fudge", "Brownie", "Donut"] }
  ];

  const CLASSES = [
    "Ms. Kim's class", "Mr. Diaz's class", "Room 204", "Room 212", "Mrs. Patel's class",
    "Mr. Brooks's class", "Grade 2", "the reading club", "the art club", "Ms. Rivera's class",
    "Mr. Chen's class", "Mrs. Hall's class", "the nature club", "the music class"
  ];

  const BAD_FACT_QS = [
    "How many days are in one week?",
    "What is 8 + 7?",
    "What day comes after Tuesday?",
    "How many minutes are in one hour?",
    "How many sides does a triangle have?",
    "What month comes after April?",
    "How many cents are in one quarter?",
    "What is the name of our school principal?",
    "How many fingers are on two hands?",
    "What color is a stop sign?",
    "How many legs does a spider have?",
    "What is 20 − 6?",
    "How many inches are in one foot?",
    "Which shape has 4 equal sides?",
    "How many seasons are in a year?",
    "What time does the school bell ring?"
  ];

  const BAD_WIDE_QS = [
    "What is every student's exact street address?",
    "What is your favorite number from 1 to 1,000?",
    "What is the exact page number of your favorite word?",
    "What are the last 4 digits of your phone number?",
    "What is the exact weight of every rock outside?",
    "Pick any whole number between 1 and 500."
  ];

  const BAD_SINGLE_QS = [
    name => `Did ${name} wear blue shoes today?`,
    name => `How old is ${name}'s puppy?`,
    name => `What color is ${name}'s backpack?`,
    name => `How many pencils are in ${name}'s desk?`,
    name => `Did ${name} pack an apple today?`,
    name => `What is ${name}'s middle name?`
  ];

  /** Render crisp SVG tally marks for integer n (0..25). */
  function tallySvg(n) {
    n = Math.max(0, Math.floor(n));
    if (n === 0) return `<span class="small">—</span>`;
    const groups = Math.floor(n / 5), rem = n % 5;
    const parts = [];
    let x = 4;
    for (let g = 0; g < groups; g++) {
      for (let i = 0; i < 4; i++) {
        parts.push(`<line x1="${x + i * 5}" y1="3" x2="${x + i * 5}" y2="19" stroke="${INK}" stroke-width="1.6" stroke-linecap="round"/>`);
      }
      parts.push(`<line x1="${x - 2}" y1="17" x2="${x + 17}" y2="5" stroke="#1d4ed8" stroke-width="1.7" stroke-linecap="round"/>`);
      x += 24;
    }
    for (let i = 0; i < rem; i++) {
      parts.push(`<line x1="${x + i * 5}" y1="3" x2="${x + i * 5}" y2="19" stroke="${INK}" stroke-width="1.6" stroke-linecap="round"/>`);
    }
    const W = Math.max(20, x + rem * 5 + 4);
    return `<span class="svgwrap"><svg width="${W}" height="22" viewBox="0 0 ${W} 22" xmlns="http://www.w3.org/2000/svg">${parts.join("")}</svg></span>`;
  }

  /**
   * Generate a clean categorical dataset with unique max & unique min.
   * Guarantees total <= maxSum (when provided) and each value in [minV, maxV] with given step.
   */
  function makeDataset(rng, { nCats = 4, minV = 1, maxV = 8, step = 1, maxSum = 25, allowHalf = false }) {
    const eligible = SURVEY_TOPICS.filter(t => t.cats.length >= nCats);
    const topic = rng.pick(eligible);
    const cats = rng.shuffle(topic.cats).slice(0, nCats);
    const pool = [];
    for (let v = minV; v <= maxV; v += step) pool.push(v);

    for (let attempt = 0; attempt < 200; attempt++) {
      let vals;
      if (allowHalf && step === 2) {
        // Mix even values + 1 or 2 odd values (for half-symbol pictographs)
        const oddPool = [];
        for (let v = Math.max(1, minV - 1); v <= maxV - 1; v += 2) {
          if (v >= 3) oddPool.push(v);
        }
        vals = cats.map(() => rng.pick(pool));
        const oddCount = rng.int(1, Math.min(2, nCats - 1));
        const idxs = rng.shuffle(range(0, nCats - 1)).slice(0, oddCount);
        idxs.forEach(idx => { vals[idx] = rng.pick(oddPool); });
      } else {
        vals = cats.map(() => rng.pick(pool));
      }
      const sum = vals.reduce((a, b) => a + b, 0);
      if (maxSum && sum > maxSum) continue;
      const mx = Math.max(...vals), mn = Math.min(...vals);
      if (mx === mn) continue;
      if (vals.filter(v => v === mx).length !== 1) continue;
      if (vals.filter(v => v === mn).length !== 1) continue;
      const maxIdx = vals.indexOf(mx), minIdx = vals.indexOf(mn);
      return {
        topic,
        title: topic.title,
        q: topic.q,
        sym: topic.sym,
        unit: topic.unit,
        cats,
        vals,
        sum,
        maxValData: mx,
        minValData: mn,
        maxIdx,
        minIdx,
        maxCat: cats[maxIdx],
        minCat: cats[minIdx]
      };
    }
    // Deterministic fallback
    const vals = [];
    for (let i = 0; i < nCats; i++) vals.push(minV + i * step);
    if (allowHalf && step === 2 && nCats >= 2) vals[1] = Math.max(3, vals[1] - 1);
    const sum = vals.reduce((a, b) => a + b, 0);
    const mx = Math.max(...vals), mn = Math.min(...vals);
    const maxIdx = vals.indexOf(mx), minIdx = vals.indexOf(mn);
    return {
      topic, title: topic.title, q: topic.q, sym: topic.sym, unit: topic.unit,
      cats, vals, sum, maxValData: mx, minValData: mn,
      maxIdx, minIdx, maxCat: cats[maxIdx], minCat: cats[minIdx]
    };
  }

  /** Compact HTML frequency table for a dataset. */
  function freqTableHtml(title, cats, vals, col2 = "Count", compact = false) {
    const pad = compact ? ' style="padding:2px 6px;font-size:10pt"' : "";
    const rows = cats.map((c, i) => `<tr><td${pad} style="text-align:left;font-weight:700${compact ? ";padding:2px 6px;font-size:10pt" : ""}">${c}</td><td${pad}>${vals[i]}</td></tr>`).join("");
    return `<div>${title ? `<div style="font-weight:700;font-size:${compact ? 10 : 10.5}pt;margin-bottom:2px">${title}</div>` : ""}<table class="dtab"><tr><th${pad}>Category</th><th${pad}>${col2}</th></tr>${rows}</table></div>`;
  }

  /** Build a deranged-ish permutation array of 0..n-1 for match(). */
  function makeMatchPerm(rng, n) {
    const arr = range(0, n - 1);
    for (let t = 0; t < 40; t++) {
      const sh = rng.shuffle(arr);
      const fixed = sh.filter((v, i) => v === i).length;
      if (fixed <= 1) return sh;
    }
    return arr.map((_, i) => (i + 1) % n);
  }

  /** Deduplicated choice helper returning { opts, idx } after shuffling. */
  function buildChoice(rng, correctStr, distractors) {
    const seen = new Set([String(correctStr)]);
    const list = [String(correctStr)];
    for (const d of distractors) {
      const s = String(d);
      if (!seen.has(s)) { seen.add(s); list.push(s); }
    }
    const sh = rng.shuffle(list);
    return { opts: sh, idx: sh.indexOf(String(correctStr)) };
  }

  // ---- Pattern Visual Builders for 2.PFA ----
  const PAT_SHAPES = [
    { key: "circle", name: "Circle", sym: "●", fill: "#60a5fa", stroke: "#1d4ed8" },
    { key: "square", name: "Square", sym: "■", fill: "#f87171", stroke: "#b91c1c" },
    { key: "triangle", name: "Triangle", sym: "▲", fill: "#4ade80", stroke: "#15803d" },
    { key: "star", name: "Star", sym: "★", fill: "#facc15", stroke: "#a16207" },
    { key: "diamond", name: "Diamond", sym: "◆", fill: "#c084fc", stroke: "#7e22ce" },
    { key: "heart", name: "Heart", sym: "♥", fill: "#fb7185", stroke: "#be123c" },
    { key: "hex", name: "Hexagon", sym: "⬡", fill: "#fb923c", stroke: "#c2410c" },
    { key: "pent", name: "Pentagon", sym: "⬠", fill: "#2dd4bf", stroke: "#0f766e" }
  ];

  function patIconSvg(sh, sz = 20) {
    const c = sz / 2, r = sz * 0.4;
    let body = "";
    if (sh.key === "circle") {
      body = `<circle cx="${c}" cy="${c}" r="${r.toFixed(1)}" fill="${sh.fill}" stroke="${sh.stroke}" stroke-width="1.4"/>`;
    } else if (sh.key === "square") {
      const s = r * 1.65;
      body = `<rect x="${(c - s / 2).toFixed(1)}" y="${(c - s / 2).toFixed(1)}" width="${s.toFixed(1)}" height="${s.toFixed(1)}" rx="1.5" fill="${sh.fill}" stroke="${sh.stroke}" stroke-width="1.4"/>`;
    } else if (sh.key === "triangle") {
      body = `<polygon points="${c},${(c - r).toFixed(1)} ${(c + r * 0.96).toFixed(1)},${(c + r * 0.82).toFixed(1)} ${(c - r * 0.96).toFixed(1)},${(c + r * 0.82).toFixed(1)}" fill="${sh.fill}" stroke="${sh.stroke}" stroke-width="1.4"/>`;
    } else if (sh.key === "diamond") {
      body = `<polygon points="${c},${(c - r).toFixed(1)} ${(c + r * 0.82).toFixed(1)},${c} ${c},${(c + r).toFixed(1)} ${(c - r * 0.82).toFixed(1)},${c}" fill="${sh.fill}" stroke="${sh.stroke}" stroke-width="1.4"/>`;
    } else if (sh.key === "star") {
      const pts = [];
      for (let i = 0; i < 10; i++) {
        const rad = i % 2 === 0 ? r * 1.05 : r * 0.45;
        const a = -Math.PI / 2 + (i * Math.PI) / 5;
        pts.push(`${(c + rad * Math.cos(a)).toFixed(1)},${(c + rad * Math.sin(a)).toFixed(1)}`);
      }
      body = `<polygon points="${pts.join(" ")}" fill="${sh.fill}" stroke="${sh.stroke}" stroke-width="1.3"/>`;
    } else if (sh.key === "heart") {
      body = `<path d="M${c} ${(c + r * 0.85).toFixed(1)} C${(c - r * 1.2).toFixed(1)} ${(c + r * 0.1).toFixed(1)} ${(c - r * 0.95).toFixed(1)} ${(c - r * 0.95).toFixed(1)} ${c} ${(c - r * 0.25).toFixed(1)} C${(c + r * 0.95).toFixed(1)} ${(c - r * 0.95).toFixed(1)} ${(c + r * 1.2).toFixed(1)} ${(c + r * 0.1).toFixed(1)} ${c} ${(c + r * 0.85).toFixed(1)} Z" fill="${sh.fill}" stroke="${sh.stroke}" stroke-width="1.3"/>`;
    } else if (sh.key === "hex") {
      const pts = [];
      for (let i = 0; i < 6; i++) {
        const a = -Math.PI / 2 + (i * Math.PI) / 3;
        pts.push(`${(c + r * Math.cos(a)).toFixed(1)},${(c + r * Math.sin(a)).toFixed(1)}`);
      }
      body = `<polygon points="${pts.join(" ")}" fill="${sh.fill}" stroke="${sh.stroke}" stroke-width="1.4"/>`;
    } else {
      const pts = [];
      for (let i = 0; i < 5; i++) {
        const a = -Math.PI / 2 + (2 * Math.PI * i) / 5;
        pts.push(`${(c + r * Math.cos(a)).toFixed(1)},${(c + r * Math.sin(a)).toFixed(1)}`);
      }
      body = `<polygon points="${pts.join(" ")}" fill="${sh.fill}" stroke="${sh.stroke}" stroke-width="1.4"/>`;
    }
    return `<svg width="${sz}" height="${sz}" viewBox="0 0 ${sz} ${sz}" style="vertical-align:middle" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
  }

  function patSeqHtml(shapeArr, sz = 20, trailingBlanks = 0) {
    const items = shapeArr.map(sh => patIconSvg(sh, sz));
    for (let i = 0; i < trailingBlanks; i++) {
      items.push(`<span style="display:inline-flex;align-items:center;justify-content:center;width:${sz}px;height:${sz}px;border:1.5px dashed #64748b;border-radius:4px;font-size:10pt;font-weight:700;color:#64748b">?</span>`);
    }
    return `<span style="display:inline-flex;align-items:center;gap:4px;flex-wrap:wrap">${items.join("")}</span>`;
  }

  /** Render visual growing pattern of stacked square tiles (Step 1, 2, 3, ...). */
  function growingBlocksSvg(counts, opts = {}) {
    const cs = opts.cs || 10;
    const colsPerStep = opts.cols || 2;
    const stepGap = opts.gap || 14;
    const showStepLabel = opts.labels !== false;
    const maxRows = Math.max(...counts.map(c => Math.ceil(c / colsPerStep)));
    const topPad = 4;
    const plotH = maxRows * cs;
    const Hh = topPad + plotH + (showStepLabel ? 16 : 6);
    let x = 6;
    const parts = [];
    counts.forEach((cnt, sIdx) => {
      const wCols = Math.min(colsPerStep, Math.max(1, cnt));
      for (let k = 0; k < cnt; k++) {
        const r = Math.floor(k / colsPerStep), c = k % colsPerStep;
        const rx = x + c * cs;
        const ry = topPad + plotH - (r + 1) * cs;
        parts.push(`<rect x="${rx}" y="${ry}" width="${cs - 1}" height="${cs - 1}" fill="#93c5fd" stroke="#1d4ed8" stroke-width="0.9"/>`);
      }
      const stepW = Math.max(colsPerStep * cs, 18);
      if (showStepLabel) {
        parts.push(`<text x="${(x + (wCols * cs) / 2).toFixed(1)}" y="${topPad + plotH + 12}" text-anchor="middle" font-size="9" fill="#475569">${opts.stepNums ? cnt : `Step ${sIdx + 1}`}</text>`);
      }
      x += stepW + stepGap;
    });
    const W = Math.max(60, x - stepGap + 8);
    return `<span class="svgwrap"><svg width="${W}" height="${Hh}" viewBox="0 0 ${W} ${Hh}" xmlns="http://www.w3.org/2000/svg" font-family="AH,Arial">${parts.join("")}</svg></span>`;
  }

  const REPEAT_CORES = [
    { code: "AB", idx: [0, 1] },
    { code: "AAB", idx: [0, 0, 1] },
    { code: "ABB", idx: [0, 1, 1] },
    { code: "ABC", idx: [0, 1, 2] },
    { code: "AABB", idx: [0, 0, 1, 1] },
    { code: "ABAC", idx: [0, 1, 0, 2] },
    { code: "ABBC", idx: [0, 1, 1, 2] },
    { code: "ABCD", idx: [0, 1, 2, 3] },
    { code: "AABC", idx: [0, 0, 1, 2] },
    { code: "ABCC", idx: [0, 1, 2, 2] }
  ];

  const ACTION_SETS = [
    ["Clap", "Snap", "Pat", "Hop"],
    ["Jump", "Spin", "Wave", "Tap"],
    ["Stomp", "Clap", "Nod", "Skip"],
    ["Red", "Blue", "Gold", "Pink"],
    ["Dot", "Dash", "Star", "Ring"],
    ["High", "Low", "Loud", "Soft"]
  ];

  function expandCore(coreIdx, symbols, totalLen) {
    const out = [];
    for (let i = 0; i < totalLen; i++) out.push(symbols[coreIdx[i % coreIdx.length]]);
    return out;
  }

  function coreCodeToLetters(coreIdx, letters = ["A", "B", "C", "D"], totalLen = null) {
    const len = totalLen || Math.max(6, coreIdx.length * 2);
    return expandCore(coreIdx, letters, len).join(" ");
  }

  // ============================================================================
  // 2.PS.1.a — Pose Questions Requiring Data Collection (≤ 6 categories)
  // ============================================================================
  register({
    code: "2.PS.1.a",
    strand: "PS",
    title: "Pose Data Collection Questions",
    levels: ["Good Survey Questions", "Check Categories (≤ 6)", "Plan & Refine Surveys"],
    build(ctx) {
      // ---- Level 1: Choose good survey questions & count categories
      const l1Qs = ctx.gen(3, (rng) => {
        const topic = rng.pick(SURVEY_TOPICS);
        const cls = rng.pick(CLASSES);
        const nm = rng.pick(NAMES);
        const bad1 = rng.pick(BAD_FACT_QS);
        const bad2 = rng.pick(BAD_SINGLE_QS)(nm);
        const ch = buildChoice(rng, topic.q, [bad1, bad2]);
        return { id: `ps1a-L1-${topic.id}-${cls}-${bad1.slice(0, 10)}-${nm}`, cls, topic, ch };
      });
      const l1Cat = ctx.gen(1, (rng) => {
        const topic = rng.pick(SURVEY_TOPICS.filter(t => t.cats.length >= 4));
        const k = rng.int(3, Math.min(6, topic.cats.length));
        const cats = rng.shuffle(topic.cats).slice(0, k);
        return { id: `ps1a-L1-cat-${topic.id}-${k}-${cats.join("")}`, topic, cats, k };
      })[0];

      l1Qs.forEach((p, i) => ctx.rec(1, i + 1, `Which question collects data from ${p.cls}?`, p.topic.q, "Survey question"));
      ctx.rec(1, 4, `${l1Cat.topic.q} Choices: ${l1Cat.cats.join(", ")}. Count categories & check ≤ 6.`, `${l1Cat.k} categories; Yes (≤ 6)`, "Category limit");

      const s1 = sheet(G, ctx, 1, "Posing Survey Questions", "Data Cycle · Step 1",
        "Choose the question that asks a group for data. For #4, count the categories.",
        key => vlist([
          ...l1Qs.map((p, i) => `<div><div class="qhead"><span class="qn">${i + 1})</span><span><b>${p.cls}</b> wants to collect data about <b>${p.topic.title.toLowerCase()}</b>. Which is a good survey question?</span></div><div class="qbody" style="margin-top:4px">${choice(key, p.ch.opts, p.ch.idx)}</div></div>`),
          `<div><div class="qhead"><span class="qn">4)</span><span>Look at this survey: <i>"${l1Cat.topic.q}"</i><br>Choices: <b>${l1Cat.cats.join(", ")}</b></span></div><div class="qbody" style="margin-top:4px"><div class="qrow">How many categories? ${inp(key, l1Cat.k, { size: 4 })} &nbsp;&nbsp; Does it have 6 or fewer categories? ${choice(key, ["Yes (≤ 6)", "No (> 6)"], 0)}</div></div></div>`
        ]),
        `Good survey question: <b>"What is your favorite fruit?"</b> (asks a group; 4 categories ≤ 6).`
      );

      // ---- Level 2: Design & check category counts (valid vs too many > 6)
      const l2Pick = ctx.gen(2, (rng) => {
        const topic = rng.pick(SURVEY_TOPICS);
        const cls = rng.pick(CLASSES);
        const bad1 = rng.pick(BAD_FACT_QS);
        const bad2 = rng.pick(BAD_WIDE_QS);
        const ch = buildChoice(rng, topic.q, [bad1, bad2]);
        return { id: `ps1a-L2-p-${topic.id}-${cls}-${bad2.slice(0, 10)}`, cls, topic, ch };
      });
      const l2Check = ctx.gen(2, (rng, idx) => {
        const topic = rng.pick(SURVEY_TOPICS.filter(t => t.cats.length >= 6));
        const tooMany = idx === 1;
        let cats;
        if (tooMany) {
          const extraCnt = rng.int(1, 2);
          const extras = topic.id === "fruit"
            ? ["Plum", "Kiwi"].slice(0, extraCnt)
            : ["Other", "None", "Extra"].slice(0, extraCnt);
          cats = [...topic.cats, ...extras];
        } else {
          cats = rng.shuffle(topic.cats).slice(0, rng.int(4, 6));
        }
        return { id: `ps1a-L2-c-${topic.id}-${cats.length}-${tooMany}`, topic, cats, tooMany };
      });
      const l2MatchCat = ctx.gen(1, (rng) => {
        const pair = rng.shuffle(SURVEY_TOPICS.filter(t => t.cats.length >= 4)).slice(0, 2);
        const goodCats = rng.shuffle(pair[0].cats).slice(0, 4).join(", ");
        const wrongCats = rng.shuffle(pair[1].cats).slice(0, 4).join(", ");
        const ch = buildChoice(rng, goodCats, [wrongCats, "Yes, No, 100, 200, 300, 400, 500"]);
        return { id: `ps1a-L2-m-${pair[0].id}-${pair[1].id}-${goodCats}`, topic: pair[0], goodCats, ch };
      })[0];

      l2Pick.forEach((p, i) => ctx.rec(2, i + 1, `Best survey question for ${p.cls} (${p.topic.title})`, p.topic.q));
      l2Check.forEach((p, i) => ctx.rec(2, i + 3, `Count categories for ${p.topic.title} (${p.cats.join(", ")})`, `${p.cats.length}; ${p.tooMany ? "Too many (> 6)" : "Good (≤ 6)"}`));
      ctx.rec(2, 5, `Best category list for "${l2MatchCat.topic.q}"`, l2MatchCat.goodCats);

      const s2 = sheet(G, ctx, 2, "Survey Questions & Categories", "Data Cycle · ≤ 6 Categories",
        "Select the best survey question or check whether each category list fits the ≤ 6 categories rule.",
        key => vlist([
          ...l2Pick.map((p, i) => `<div><div class="qhead"><span class="qn">${i + 1})</span><span><b>${p.cls}</b> wants to make a graph of <b>${p.topic.title.toLowerCase()}</b>. Which question works best?</span></div><div class="qbody" style="margin-top:3px">${choice(key, p.ch.opts, p.ch.idx)}</div></div>`),
          ...l2Check.map((p, i) => `<div><div class="qhead"><span class="qn">${i + 3})</span><span>Survey: <i>"${p.topic.q}"</i> &nbsp; Categories: <b>${p.cats.join(", ")}</b></span></div><div class="qbody" style="margin-top:3px"><div class="qrow">Count: ${inp(key, p.cats.length, { size: 4 })} &nbsp;&nbsp; Fits Grade 2 rule (≤ 6)? ${choice(key, ["Good (≤ 6)", "Too many (> 6)"], p.tooMany ? 1 : 0)}</div></div></div>`),
          `<div><div class="qhead"><span class="qn">5)</span><span>Which category list best matches the question: <i>"${l2MatchCat.topic.q}"</i>?</span></div><div class="qbody" style="margin-top:3px">${choice(key, l2MatchCat.ch.opts, l2MatchCat.ch.idx)}</div></div>`
        ]),
        `A Grade 2 survey should have <b>6 or fewer categories</b> and gather answers from a group.`
      );

      // ---- Level 3: Multi-select good questions, trim >6 categories, write own question
      const l3Multi = ctx.gen(2, (rng) => {
        const goodPair = rng.shuffle(SURVEY_TOPICS).slice(0, 2);
        const bad1 = rng.pick(BAD_FACT_QS);
        const bad2 = rng.pick(BAD_WIDE_QS);
        const tagged = rng.shuffle([
          { t: goodPair[0].q, ok: true },
          { t: goodPair[1].q, ok: true },
          { t: bad1, ok: false },
          { t: bad2, ok: false }
        ]);
        const idxs = tagged.map((x, i) => x.ok ? i : -1).filter(i => i >= 0);
        return { id: `ps1a-L3-m-${goodPair[0].id}-${goodPair[1].id}-${bad1.slice(0, 8)}`, opts: tagged.map(x => x.t), idxs, ansTxt: goodPair.map(x => x.q).join(" & ") };
      });
      const l3Trim = ctx.gen(1, (rng) => {
        const topic = rng.pick(SURVEY_TOPICS.filter(t => t.cats.length >= 6));
        const totalCats = rng.int(7, 9);
        const drop = totalCats - 6;
        const nm = rng.pick(NAMES);
        return { id: `ps1a-L3-tr-${topic.id}-${totalCats}-${nm}`, topic, totalCats, drop, nm };
      })[0];
      const l3Write = ctx.gen(1, (rng) => {
        const topic = rng.pick(SURVEY_TOPICS.filter(t => t.cats.length >= 4));
        const cls = rng.pick(CLASSES);
        const cats = rng.shuffle(topic.cats).slice(0, 4);
        const ch = buildChoice(rng, "Ask 20 students and use 4 categories", [
          "Ask 1 student and use 10 categories",
          "Ask 40 students and use 12 categories"
        ]);
        return { id: `ps1a-L3-w-${topic.id}-${cls}`, topic, cls, cats, ch };
      })[0];

      l3Multi.forEach((p, i) => ctx.rec(3, i + 1, "Select ALL good survey questions", p.ansTxt));
      ctx.rec(3, 3, `${l3Trim.nm} listed ${l3Trim.totalCats} categories for ${l3Trim.topic.title}. How many to drop to have 6?`, String(l3Trim.drop));
      ctx.rec(3, 4, `Plan a survey for ${l3Write.cls} about ${l3Write.topic.title}`, `Ask 20 students & 4 categories; Sample: "${l3Write.topic.q}"`);

      const s3 = sheet(G, ctx, 3, "Refine & Plan Class Surveys", "Data Cycle · ≤ 25 Points & ≤ 6 Categories",
        "Select ALL good survey questions for #1–2, then solve the survey planning problems.",
        key => vlist([
          ...l3Multi.map((p, i) => `<div><div class="qhead"><span class="qn">${i + 1})</span><span>Select <b>ALL</b> questions that are good class survey questions (pick 2):</span></div><div class="qbody" style="margin-top:4px">${choice(key, p.opts, p.idxs, true)}</div></div>`),
          `<div><div class="qhead"><span class="qn">3)</span><span>${l3Trim.nm} wrote <b>${l3Trim.totalCats}</b> categories for a <b>${l3Trim.topic.title}</b> survey. Grade 2 surveys allow at most <b>6</b> categories.</span></div><div class="qbody" style="margin-top:4px"><div class="qrow">At least how many categories must ${l3Trim.nm} remove or combine? ${inp(key, l3Trim.drop, { size: 4 })} categories</div></div></div>`,
          `<div><div class="qhead"><span class="qn">4)</span><span><b>${l3Write.cls}</b> wants to survey students about <b>${l3Write.topic.title.toLowerCase()}</b> (${l3Write.cats.join(", ")}).</span></div><div class="qbody" style="margin-top:4px"><div class="qrow">Best plan: ${choice(key, l3Write.ch.opts, l3Write.ch.idx)}</div><div class="qrow" style="margin-top:3px">Write a survey question: ${inp(key, l3Write.topic.q, { open: true, size: 32, ph: "Write your survey question..." })}</div></div></div>`
        ]),
        `A strong Grade 2 survey plan uses <b>≤ 25 data points</b> and <b>≤ 6 clear categories</b>.`
      );

      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // ============================================================================
  // 2.PS.1.b — Collect and Record Data in Tally Charts and Tables
  // ============================================================================
  register({
    code: "2.PS.1.b",
    strand: "PS",
    title: "Tally Charts & Frequency Tables",
    levels: ["Read Tally Charts (≤ 15)", "Organize Raw Data (≤ 25)", "Missing Tallies & Totals"],
    build(ctx) {
      // ---- Level 1: 4 tally charts (total <= 15, 3-4 cats)
      const l1 = ctx.gen(4, (rng) => {
        const ds = makeDataset(rng, { nCats: rng.pick([3, 4]), minV: 1, maxV: 6, step: 1, maxSum: 15 });
        const askIdxs = rng.shuffle(range(0, ds.cats.length - 1)).slice(0, 2);
        return { id: `ps1b-L1-${ds.topic.id}-${ds.vals.join(",")}`, ds, askIdxs };
      });
      l1.forEach((p, i) => {
        const [a, b] = p.askIdxs;
        ctx.rec(1, i + 1, `${p.ds.title} tally chart`, `${p.ds.cats[a]}=${p.ds.vals[a]}, ${p.ds.cats[b]}=${p.ds.vals[b]}, Total=${p.ds.sum}`);
      });

      const s1 = sheet(G, ctx, 1, "Reading Tally Charts", "Data Cycle · Count Tallies",
        "Count the tally marks in each chart and fill in the answers.",
        key => grid(l1.map((p, i) => {
          const [a, b] = p.askIdxs;
          const rows = p.ds.cats.map((c, j) => `<tr><td style="text-align:left;font-weight:700;padding:2px 6px">${c}</td><td style="text-align:left;padding:2px 6px">${tallySvg(p.ds.vals[j])}</td></tr>`).join("");
          return qcell(i + 1, `<b>${p.ds.title}</b>`,
            `<table class="dtab" style="width:100%"><tr><th>Category</th><th>Tally</th></tr>${rows}</table>` +
            `<div class="qrow" style="margin-top:4px">${p.ds.cats[a]}: ${inp(key, p.ds.vals[a], { size: 3 })} &nbsp; ${p.ds.cats[b]}: ${inp(key, p.ds.vals[b], { size: 3 })}</div>` +
            `<div class="qrow">Total ${p.ds.unit}: ${inp(key, p.ds.sum, { size: 4 })}</div>`
          );
        }), 2),
        `${tallySvg(5)} = <b>5</b> &nbsp;&nbsp; ${tallySvg(7)} = <b>7</b> (5 + 2)`
      );

      // ---- Level 2: 2 raw-data-to-table + 2 tally-to-table (4 cats, total <= 25)
      const l2 = ctx.gen(4, (rng, idx) => {
        const isRaw = idx < 2;
        const ds = makeDataset(rng, { nCats: 4, minV: 1, maxV: isRaw ? 6 : 8, step: 1, maxSum: isRaw ? 15 : 24 });
        let rawList = [];
        if (isRaw) {
          ds.cats.forEach((c, j) => { for (let k = 0; k < ds.vals[j]; k++) rawList.push(c); });
          rawList = rng.shuffle(rawList);
        }
        return { id: `ps1b-L2-${isRaw ? "r" : "t"}-${ds.topic.id}-${ds.vals.join(",")}`, ds, isRaw, rawList };
      });
      l2.forEach((p, i) => ctx.rec(2, i + 1, `${p.ds.title} (${p.isRaw ? "raw list" : "tally"})`,
        p.ds.cats.map((c, j) => `${c}=${p.ds.vals[j]}`).join(", ") + `; Total=${p.ds.sum}`));

      const s2 = sheet(G, ctx, 2, "Organize Data in Tables", "Data Cycle · Tally Charts & Tables",
        "Count each item from the list or tally chart and complete every frequency table.",
        key => grid(l2.map((p, i) => {
          if (p.isRaw) {
            const rows = p.ds.cats.map((c, j) => `<tr><td style="text-align:left;font-weight:700;padding:2px 6px">${c}</td><td style="padding:2px 6px">${inp(key, p.ds.vals[j], { size: 3, sm: true })}</td></tr>`).join("");
            return qcell(i + 1, `<b>${p.ds.title}</b> (Raw Responses)`,
              `<div class="small" style="background:#f8fafc;border:1px solid #cbd5e1;border-radius:5px;padding:4px 6px;line-height:1.35">${p.rawList.join(", ")}</div>` +
              `<table class="dtab" style="width:100%;margin-top:3px"><tr><th>Category</th><th>Count</th></tr>${rows}<tr><td style="font-weight:700;padding:2px 6px">Total</td><td style="padding:2px 6px">${inp(key, p.ds.sum, { size: 3, sm: true })}</td></tr></table>`
            );
          } else {
            const rows = p.ds.cats.map((c, j) => `<tr><td style="text-align:left;font-weight:700;padding:2px 6px">${c}</td><td style="text-align:left;padding:2px 6px">${tallySvg(p.ds.vals[j])}</td><td style="padding:2px 6px">${inp(key, p.ds.vals[j], { size: 3, sm: true })}</td></tr>`).join("");
            return qcell(i + 1, `<b>${p.ds.title}</b> (Tally to Table)`,
              `<table class="dtab" style="width:100%"><tr><th>Category</th><th>Tally</th><th>Count</th></tr>${rows}<tr><td colspan="2" style="font-weight:700;text-align:right;padding:2px 6px">Total:</td><td style="padding:2px 6px">${inp(key, p.ds.sum, { size: 3, sm: true })}</td></tr></table>`
            );
          }
        }), 2),
        `Cross off each word as you count it, or group tallies by 5s, then add all rows to check the total.`
      );

      // ---- Level 3: Missing category count given total (<= 25) + read tallies + most/least
      const l3 = ctx.gen(4, (rng, idx) => {
        const ds = makeDataset(rng, { nCats: 4, minV: 2, maxV: 9, step: 1, maxSum: 25 });
        const missIdx = rng.int(0, 3);
        const knownIdxs = range(0, 3).filter(j => j !== missIdx);
        const askMost = idx % 2 === 0;
        const ch = buildChoice(rng, askMost ? ds.maxCat : ds.minCat, ds.cats);
        return { id: `ps1b-L3-${ds.topic.id}-${ds.vals.join(",")}-${missIdx}`, ds, missIdx, knownIdxs, askMost, ch };
      });
      l3.forEach((p, i) => ctx.rec(3, i + 1, `${p.ds.title} (Total ${p.ds.sum}, missing ${p.ds.cats[p.missIdx]})`,
        `${p.ds.cats[p.missIdx]}=${p.ds.vals[p.missIdx]}; ${p.askMost ? "Most" : "Fewest"}=${p.askMost ? p.ds.maxCat : p.ds.minCat}`));

      const s3 = sheet(G, ctx, 3, "Missing Data in Tally Tables", "Data Cycle · Reasoning with Totals",
        "Count the tallies, use the Total to find the missing count, and answer the question.",
        key => grid(l3.map((p, i) => {
          const rows = p.ds.cats.map((c, j) => {
            if (j === p.missIdx) {
              return `<tr><td style="text-align:left;font-weight:700;padding:2px 6px">${c}</td><td class="small" style="padding:2px 6px"><i>missing</i></td><td style="padding:2px 6px">${inp(key, p.ds.vals[j], { size: 3, sm: true })}</td></tr>`;
            }
            const showCount = j === p.knownIdxs[0];
            return `<tr><td style="text-align:left;font-weight:700;padding:2px 6px">${c}</td><td style="text-align:left;padding:2px 6px">${tallySvg(p.ds.vals[j])}</td><td style="padding:2px 6px">${showCount ? `<b>${p.ds.vals[j]}</b>` : inp(key, p.ds.vals[j], { size: 3, sm: true })}</td></tr>`;
          }).join("");
          return qcell(i + 1, `<b>${p.ds.title}</b> (Total = <b>${p.ds.sum}</b>)`,
            `<table class="dtab" style="width:100%"><tr><th>Category</th><th>Tally</th><th>Count</th></tr>${rows}</table>` +
            `<div class="qrow" style="margin-top:3px"><span class="small">${p.askMost ? "Most" : "Fewest"}:</span> ${choice(key, p.ch.opts, p.ch.idx)}</div>`
          );
        }), 2),
        `Add the known counts, then subtract from the Total to find the missing category.`
      );

      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // ============================================================================
  // 2.PS.1.c — Represent Data in Pictographs (Each Symbol = 1 or 2)
  // ============================================================================
  register({
    code: "2.PS.1.c",
    strand: "PS",
    title: "Pictographs (Key = 1 or 2)",
    levels: ["Read Pictographs (Key = 1)", "Pictographs (Key = 2)", "Build & Half-Symbols (Key = 2)"],
    build(ctx) {
      // ---- Level 1: key = 1, 4 pictographs (total <= 20)
      const l1 = ctx.gen(4, (rng) => {
        const ds = makeDataset(rng, { nCats: 4, minV: 1, maxV: 6, step: 1, maxSum: 20 });
        const askIdx = rng.int(0, 3);
        const ch = buildChoice(rng, ds.maxCat, ds.cats);
        return { id: `ps1c-L1-${ds.topic.id}-${ds.vals.join(",")}-${askIdx}`, ds, askIdx, ch };
      });
      l1.forEach((p, i) => ctx.rec(1, i + 1, `${p.ds.title} pictograph (Key=1)`,
        `${p.ds.cats[p.askIdx]}=${p.ds.vals[p.askIdx]}, Total=${p.ds.sum}, Most=${p.ds.maxCat}`));

      const s1 = sheet(G, ctx, 1, "Reading Pictographs (Key = 1)", "Data Cycle · Each Symbol = 1",
        "Use each pictograph and its key to answer the questions.",
        key => grid(l1.map((p, i) => qcell(i + 1, `<b>${p.ds.title}</b>`,
          pictographHtml({ cats: p.ds.cats, vals: p.ds.vals, keyVal: 1, sym: p.ds.sym }) +
          `<div class="qrow" style="margin-top:4px">${p.ds.cats[p.askIdx]}: ${inp(key, p.ds.vals[p.askIdx], { size: 3 })} &nbsp; Total: ${inp(key, p.ds.sum, { size: 3 })}</div>` +
          `<div class="qrow"><span class="small">Most:</span> ${choice(key, p.ch.opts, p.ch.idx)}</div>`
        )), 2),
        `When the key says <b>Each ★ = 1</b>, count each symbol by 1s.`
      );

      // ---- Level 2: key = 2, even values (total <= 24)
      const l2 = ctx.gen(4, (rng) => {
        const ds = makeDataset(rng, { nCats: 4, minV: 2, maxV: 10, step: 2, maxSum: 24 });
        const askIdx = rng.int(0, 3);
        const symAskIdx = (askIdx + 1) % 4;
        return { id: `ps1c-L2-${ds.topic.id}-${ds.vals.join(",")}-${askIdx}`, ds, askIdx, symAskIdx };
      });
      l2.forEach((p, i) => ctx.rec(2, i + 1, `${p.ds.title} pictograph (Key=2)`,
        `${p.ds.cats[p.askIdx]}=${p.ds.vals[p.askIdx]}, Symbols for ${p.ds.vals[p.symAskIdx]}=${p.ds.vals[p.symAskIdx] / 2}, Total=${p.ds.sum}`));

      const s2 = sheet(G, ctx, 2, "Pictographs with Key = 2", "Data Cycle · Skip-Count by 2s",
        "Each symbol stands for 2. Count by 2s to answer each question.",
        key => grid(l2.map((p, i) => qcell(i + 1, `<b>${p.ds.title}</b>`,
          pictographHtml({ cats: p.ds.cats, vals: p.ds.vals, keyVal: 2, sym: p.ds.sym }) +
          `<div class="qrow" style="margin-top:4px">How many ${p.ds.cats[p.askIdx]}? ${inp(key, p.ds.vals[p.askIdx], { size: 3 })} &nbsp; Total: ${inp(key, p.ds.sum, { size: 3 })}</div>` +
          `<div class="qrow">How many ${p.ds.sym} show <b>${p.ds.vals[p.symAskIdx]}</b>? ${inp(key, p.ds.vals[p.symAskIdx] / 2, { size: 3 })}</div>`
        )), 2),
        `Key: Each ★ = 2. So <b>★★★</b> = 2 + 2 + 2 = <b>6</b>, and <b>8</b> needs <b>4</b> stars.`
      );

      // ---- Level 3: 2 "build pictograph symbol counts (Key=2)" + 2 "half-symbol pictographs (Key=2)"
      const l3Build = ctx.gen(2, (rng) => {
        const ds = makeDataset(rng, { nCats: 4, minV: 2, maxV: 10, step: 2, maxSum: 24 });
        return { id: `ps1c-L3-b-${ds.topic.id}-${ds.vals.join(",")}`, ds };
      });
      const l3Half = ctx.gen(2, (rng) => {
        const ds = makeDataset(rng, { nCats: 4, minV: 2, maxV: 10, step: 2, maxSum: 24, allowHalf: true });
        const oddIdx = ds.vals.findIndex(v => v % 2 === 1);
        const diff = ds.maxValData - ds.minValData;
        return { id: `ps1c-L3-h-${ds.topic.id}-${ds.vals.join(",")}`, ds, oddIdx, diff };
      });

      l3Build.forEach((p, i) => ctx.rec(3, i + 1, `Build pictograph (Key=2) for ${p.ds.title}`,
        p.ds.cats.map((c, j) => `${c}: ${p.ds.vals[j] / 2} symbols`).join(", ")));
      l3Half.forEach((p, i) => ctx.rec(3, i + 3, `Half-symbol pictograph (Key=2) for ${p.ds.title}`,
        `${p.ds.cats[p.oddIdx]}=${p.ds.vals[p.oddIdx]}, Total=${p.ds.sum}, Most−Fewest=${p.diff}`));

      const s3 = sheet(G, ctx, 3, "Building & Reading Pictographs", "Data Cycle · Key = 2 & Half-Symbols",
        "For #1–2, write how many symbols to draw (Each = 2). For #3–4, use half-symbols (½ = 1).",
        key => grid([
          ...l3Build.map((p, i) => {
            const rows = p.ds.cats.map((c, j) => `<tr><td style="text-align:left;font-weight:700;padding:2px 6px">${c}</td><td style="padding:2px 6px">${p.ds.vals[j]}</td><td style="padding:2px 6px">${inp(key, p.ds.vals[j] / 2, { size: 3, sm: true })} ${p.ds.sym}</td></tr>`).join("");
            return qcell(i + 1, `<b>${p.ds.title}</b> (Key: 1 ${p.ds.sym} = 2)`,
              `<div class="small">Write how many ${p.ds.sym} symbols to draw for each row:</div>` +
              `<table class="dtab" style="width:100%"><tr><th>Category</th><th>Count</th><th># of ${p.ds.sym}</th></tr>${rows}</table>`
            );
          }),
          ...l3Half.map((p, i) => qcell(i + 3, `<b>${p.ds.title}</b> (½${p.ds.sym} = 1)`,
            pictographHtml({ cats: p.ds.cats, vals: p.ds.vals, keyVal: 2, sym: p.ds.sym }) +
            `<div class="qrow" style="margin-top:4px">${p.ds.cats[p.oddIdx]}: ${inp(key, p.ds.vals[p.oddIdx], { size: 3 })} &nbsp; Total: ${inp(key, p.ds.sum, { size: 3 })}</div>` +
            `<div class="qrow">${p.ds.maxCat} − ${p.ds.minCat} = ${inp(key, p.diff, { size: 3 })}</div>`
          ))
        ], 2),
        `Key: Each ★ = 2, so <b>★★½★</b> = 2 + 2 + 1 = <b>5</b>.`
      );

      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // ============================================================================
  // 2.PS.1.d — Represent Data in Bar Graphs (Scale of 1 or 2)
  // ============================================================================
  register({
    code: "2.PS.1.d",
    strand: "PS",
    title: "Build Interactive Bar Graphs",
    levels: ["Build Bar Graphs (Scale 1)", "Build Bar Graphs (Scale 2)", "Tallies & Lists to Bar Graphs"],
    build(ctx) {
      // ---- Level 1: 4 interactive bar graphs, scale = 1, maxVal = 8, total <= 22
      const l1 = ctx.gen(4, (rng) => {
        const ds = makeDataset(rng, { nCats: 4, minV: 1, maxV: 8, step: 1, maxSum: 22 });
        return { id: `ps1d-L1-${ds.topic.id}-${ds.vals.join(",")}`, ds };
      });
      l1.forEach((p, i) => ctx.rec(1, i + 1, `Build bar graph (Scale 1): ${p.ds.title}`,
        p.ds.cats.map((c, j) => `${c}=${p.ds.vals[j]}`).join(", ")));

      const s1 = sheet(G, ctx, 1, "Building Bar Graphs (Scale of 1)", "Data Cycle · Interactive Graphing",
        "Click on each column in the bar graph to match the counts in the table.",
        key => grid(l1.map((p, i) => qcell(i + 1, `<b>${p.ds.title}</b>`,
          `<div class="small" style="margin-bottom:2px">${p.ds.cats.map((c, j) => `<b>${c}:</b> ${p.ds.vals[j]}`).join(" &nbsp;·&nbsp; ")}</div>` +
          barGraphSvg({ cats: p.ds.cats, vals: p.ds.vals, scale: 1, maxVal: 8, w: 265, h: 146, interactive: true, key }),
          true
        )), 2),
        `Find each category along the bottom, then click the height that matches its number in the table.`
      );

      // ---- Level 2: 4 interactive bar graphs, scale = 2, even values 2..10, total <= 24
      const l2 = ctx.gen(4, (rng) => {
        const ds = makeDataset(rng, { nCats: 4, minV: 2, maxV: 10, step: 2, maxSum: 24 });
        return { id: `ps1d-L2-${ds.topic.id}-${ds.vals.join(",")}`, ds };
      });
      l2.forEach((p, i) => ctx.rec(2, i + 1, `Build bar graph (Scale 2): ${p.ds.title}`,
        p.ds.cats.map((c, j) => `${c}=${p.ds.vals[j]}`).join(", ")));

      const s2 = sheet(G, ctx, 2, "Building Bar Graphs (Scale of 2)", "Data Cycle · Count by 2s",
        "Each grid line increases by 2. Click the bars to represent the data in each table.",
        key => grid(l2.map((p, i) => qcell(i + 1, `<b>${p.ds.title}</b>`,
          `<div class="small" style="margin-bottom:2px">${p.ds.cats.map((c, j) => `<b>${c}:</b> ${p.ds.vals[j]}`).join(" &nbsp;·&nbsp; ")}</div>` +
          barGraphSvg({ cats: p.ds.cats, vals: p.ds.vals, scale: 2, maxVal: 10, w: 265, h: 146, interactive: true, key }),
          true
        )), 2),
        `On a <b>scale of 2</b>, the grid lines read <b>0, 2, 4, 6, 8, 10</b>. Click the line that matches each count.`
      );

      // ---- Level 3: 2 from tally charts (scale 2) + 2 from raw data (scale 1), plus follow-up input
      const l3Tally = ctx.gen(2, (rng) => {
        const ds = makeDataset(rng, { nCats: 4, minV: 2, maxV: 10, step: 2, maxSum: 24 });
        return { id: `ps1d-L3-t-${ds.topic.id}-${ds.vals.join(",")}`, ds };
      });
      const l3Raw = ctx.gen(2, (rng) => {
        const ds = makeDataset(rng, { nCats: 4, minV: 1, maxV: 7, step: 1, maxSum: 16 });
        let raw = [];
        ds.cats.forEach((c, j) => { for (let k = 0; k < ds.vals[j]; k++) raw.push(c); });
        raw = rng.shuffle(raw);
        return { id: `ps1d-L3-r-${ds.topic.id}-${ds.vals.join(",")}`, ds, raw };
      });

      l3Tally.forEach((p, i) => ctx.rec(3, i + 1, `Tally to bar graph (Scale 2): ${p.ds.title}`,
        p.ds.cats.map((c, j) => `${c}=${p.ds.vals[j]}`).join(", ") + `; Total=${p.ds.sum}`));
      l3Raw.forEach((p, i) => ctx.rec(3, i + 3, `Raw list to bar graph (Scale 1): ${p.ds.title}`,
        p.ds.cats.map((c, j) => `${c}=${p.ds.vals[j]}`).join(", ") + `; Diff=${p.ds.maxValData - p.ds.minValData}`));

      const s3 = sheet(G, ctx, 3, "From Tallies & Data to Bar Graphs", "Data Cycle · Scale 1 & Scale 2",
        "Count the tallies or raw list, click to build each bar graph, and answer the question below it.",
        key => grid([
          ...l3Tally.map((p, i) => qcell(i + 1, `<b>${p.ds.title}</b> (Scale 2)`,
            `<div style="display:flex;flex-wrap:wrap;gap:3px 10px;font-size:10pt">${p.ds.cats.map((c, j) => `<span><b>${c}:</b> ${tallySvg(p.ds.vals[j])}</span>`).join("")}</div>` +
            barGraphSvg({ cats: p.ds.cats, vals: p.ds.vals, scale: 2, maxVal: 10, w: 260, h: 126, interactive: true, key }) +
            `<div class="qrow">Total ${p.ds.unit}: ${inp(key, p.ds.sum, { size: 4 })}</div>`,
            true
          )),
          ...l3Raw.map((p, i) => qcell(i + 3, `<b>${p.ds.title}</b> (Scale 1)`,
            `<div class="small" style="background:#f8fafc;border:1px solid #cbd5e1;border-radius:4px;padding:2px 5px;line-height:1.25">${p.raw.join(", ")}</div>` +
            barGraphSvg({ cats: p.ds.cats, vals: p.ds.vals, scale: 1, maxVal: 8, w: 260, h: 126, interactive: true, key }) +
            `<div class="qrow">Most − Fewest = ${inp(key, p.ds.maxValData - p.ds.minValData, { size: 4 })}</div>`,
            true
          ))
        ], 2),
        `Count each category carefully first, click the matching bar heights, then compute the total or difference.`
      );

      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // ============================================================================
  // 2.PS.1.e — Analyze Pictographs & Bar Graphs and Draw Conclusions (Scales 1,2,5,10)
  // ============================================================================
  register({
    code: "2.PS.1.e",
    strand: "PS",
    title: "Analyze Graphs & Draw Conclusions",
    levels: ["Analyze Graphs (Scales 1 & 2)", "Scaled Graphs (Scales 2, 5, 10)", "Multi-Step Analysis & Predictions"],
    build(ctx) {
      // ---- Level 1: Featured Pictograph (Key 2) + Bar Graph (Scale 1 or 2) + 6 questions
      const l1 = ctx.gen(1, (rng) => {
        const gA = makeDataset(rng, { nCats: 4, minV: 2, maxV: 10, step: 2, maxSum: 24 });
        let gB = makeDataset(rng, { nCats: 4, minV: 1, maxV: 8, step: 1, maxSum: 22 });
        while (gB.topic.id === gA.topic.id) gB = makeDataset(rng, { nCats: 4, minV: 1, maxV: 8, step: 1, maxSum: 22 });
        const aRead = rng.int(0, 3);
        const bPair = rng.shuffle(range(0, 3)).slice(0, 2);
        const chA = buildChoice(rng, gA.maxCat, gA.cats);
        const trueStmt = `${gB.maxCat} has more votes than ${gB.minCat}.`;
        const falseStmt1 = `${gB.minCat} has the most votes.`;
        const falseStmt2 = `All four categories have the same number.`;
        const chConcl = buildChoice(rng, trueStmt, [falseStmt1, falseStmt2]);
        return {
          id: `ps1e-L1-${gA.topic.id}-${gA.vals.join(",")}-${gB.topic.id}-${gB.vals.join(",")}`,
          gA, gB, aRead, bPair, chA, chConcl, trueStmt
        };
      })[0];

      ctx.rec(1, 1, `Graph A: How many chose ${l1.gA.cats[l1.aRead]}?`, String(l1.gA.vals[l1.aRead]));
      ctx.rec(1, 2, `Graph A: Which category got the most?`, l1.gA.maxCat);
      ctx.rec(1, 3, `Graph A: How many more chose ${l1.gA.maxCat} than ${l1.gA.minCat}?`, String(l1.gA.maxValData - l1.gA.minValData));
      ctx.rec(1, 4, `Graph B: Total of ${l1.gB.cats[l1.bPair[0]]} and ${l1.gB.cats[l1.bPair[1]]}`, String(l1.gB.vals[l1.bPair[0]] + l1.gB.vals[l1.bPair[1]]));
      ctx.rec(1, 5, `Graph B: Total ${l1.gB.unit} surveyed`, String(l1.gB.sum));
      ctx.rec(1, 6, `Graph B: True conclusion`, l1.trueStmt);

      const s1 = sheet(G, ctx, 1, "Analyzing Pictographs & Bar Graphs", "Data Cycle · Scales of 1 & 2",
        "Study Graph A and Graph B below, then answer questions #1–6.",
        key => {
          const topGraphs = `<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;align-items:center;border:1.2px solid #94a3b8;border-radius:6px;padding:7px 10px;background:#fafcfb">` +
            `<div><div style="font-weight:700;font-size:10.5pt;color:#1d4ed8">Graph A · ${l1.gA.title}</div>${pictographHtml({ cats: l1.gA.cats, vals: l1.gA.vals, keyVal: 2, sym: l1.gA.sym })}</div>` +
            `<div style="text-align:center"><div style="font-weight:700;font-size:10.5pt;color:#1d4ed8">Graph B · ${l1.gB.title}</div>${barGraphSvg({ cats: l1.gB.cats, vals: l1.gB.vals, scale: 1, maxVal: 8, w: 270, h: 142 })}</div>` +
            `</div>`;
          const qs = grid([
            qcell(1, `<b>Graph A:</b> How many chose <b>${l1.gA.cats[l1.aRead]}</b>?`, `<div class="qrow">${inp(key, l1.gA.vals[l1.aRead], { size: 5 })} ${l1.gA.unit}</div>`),
            qcell(2, `<b>Graph A:</b> Which category is the most popular?`, choice(key, l1.chA.opts, l1.chA.idx)),
            qcell(3, `<b>Graph A:</b> How many more chose <b>${l1.gA.maxCat}</b> than <b>${l1.gA.minCat}</b>?`, `<div class="qrow">${inp(key, l1.gA.maxValData - l1.gA.minValData, { size: 5 })} more</div>`),
            qcell(4, `<b>Graph B:</b> How many chose <b>${l1.gB.cats[l1.bPair[0]]}</b> and <b>${l1.gB.cats[l1.bPair[1]]}</b> altogether?`, `<div class="qrow">${inp(key, l1.gB.vals[l1.bPair[0]] + l1.gB.vals[l1.bPair[1]], { size: 5 })} ${l1.gB.unit}</div>`),
            qcell(5, `<b>Graph B:</b> How many ${l1.gB.unit} are shown in all?`, `<div class="qrow">${inp(key, l1.gB.sum, { size: 5 })} in all</div>`),
            qcell(6, `<b>Graph B:</b> Which conclusion is <b>true</b>?`, choice(key, l1.chConcl.opts, l1.chConcl.idx))
          ], 2);
          return topGraphs + qs;
        },
        `Check the <b>key</b> on a pictograph and the <b>scale numbers</b> on a bar graph before comparing.`
      );

      // ---- Level 2: Scales 5 and 10 (Pictograph key=5, Bar Graph scale=5 or 10)
      const l2 = ctx.gen(1, (rng) => {
        const gA = makeDataset(rng, { nCats: 4, minV: 5, maxV: 25, step: 5, maxSum: 0 });
        const bScale = rng.pick([5, 10]);
        let gB = makeDataset(rng, { nCats: 4, minV: bScale, maxV: bScale * 5, step: bScale, maxSum: 0 });
        while (gB.topic.id === gA.topic.id) gB = makeDataset(rng, { nCats: 4, minV: bScale, maxV: bScale * 5, step: bScale, maxSum: 0 });
        const aPair = rng.shuffle(range(0, 3)).slice(0, 2);
        const bAsk = rng.int(0, 3);
        const chFew = buildChoice(rng, gB.minCat, gB.cats);
        const goodConcl = `${gA.maxCat} is the top choice, with ${gA.maxValData - gA.minValData} more than ${gA.minCat}.`;
        const chConcl = buildChoice(rng, goodConcl, [
          `${gA.minCat} has more than ${gA.maxCat}.`,
          `Each symbol in Graph A stands for 1.`
        ]);
        return {
          id: `ps1e-L2-${gA.topic.id}-${gA.vals.join(",")}-${gB.topic.id}-${bScale}-${gB.vals.join(",")}`,
          gA, gB, bScale, aPair, bAsk, chFew, chConcl, goodConcl
        };
      })[0];

      ctx.rec(2, 1, `Graph A (Key=5): Sum of ${l2.gA.cats[l2.aPair[0]]} and ${l2.gA.cats[l2.aPair[1]]}`, String(l2.gA.vals[l2.aPair[0]] + l2.gA.vals[l2.aPair[1]]));
      ctx.rec(2, 2, `Graph A (Key=5): How many fewer chose ${l2.gA.minCat} than ${l2.gA.maxCat}?`, String(l2.gA.maxValData - l2.gA.minValData));
      ctx.rec(2, 3, `Graph A (Key=5): Total`, String(l2.gA.sum));
      ctx.rec(2, 4, `Graph B (Scale=${l2.bScale}): Value for ${l2.gB.cats[l2.bAsk]}`, String(l2.gB.vals[l2.bAsk]));
      ctx.rec(2, 5, `Graph B (Scale=${l2.bScale}): Fewest category`, l2.gB.minCat);
      ctx.rec(2, 6, `Graph A: Valid conclusion`, l2.goodConcl);

      const s2 = sheet(G, ctx, 2, "Analyzing Scaled Graphs (5s & 10s)", "Data Cycle · Keys & Scales 2, 5, 10",
        "Use the keys and scales on Graph A and Graph B to solve #1–6.",
        key => {
          const topGraphs = `<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;align-items:center;border:1.2px solid #94a3b8;border-radius:6px;padding:7px 10px;background:#fafcfb">` +
            `<div><div style="font-weight:700;font-size:10.5pt;color:#1d4ed8">Graph A · ${l2.gA.title}</div>${pictographHtml({ cats: l2.gA.cats, vals: l2.gA.vals, keyVal: 5, sym: l2.gA.sym })}</div>` +
            `<div style="text-align:center"><div style="font-weight:700;font-size:10.5pt;color:#1d4ed8">Graph B · ${l2.gB.title}</div>${barGraphSvg({ cats: l2.gB.cats, vals: l2.gB.vals, scale: l2.bScale, maxVal: l2.bScale * 5, w: 270, h: 142 })}</div>` +
            `</div>`;
          const qs = grid([
            qcell(1, `<b>Graph A:</b> How many chose <b>${l2.gA.cats[l2.aPair[0]]}</b> and <b>${l2.gA.cats[l2.aPair[1]]}</b> together?`, `<div class="qrow">${inp(key, l2.gA.vals[l2.aPair[0]] + l2.gA.vals[l2.aPair[1]], { size: 5 })}</div>`),
            qcell(2, `<b>Graph A:</b> How many fewer chose <b>${l2.gA.minCat}</b> than <b>${l2.gA.maxCat}</b>?`, `<div class="qrow">${inp(key, l2.gA.maxValData - l2.gA.minValData, { size: 5 })} fewer</div>`),
            qcell(3, `<b>Graph A:</b> What is the total number across all 4 categories?`, `<div class="qrow">${inp(key, l2.gA.sum, { size: 5 })} total</div>`),
            qcell(4, `<b>Graph B:</b> How many are shown for <b>${l2.gB.cats[l2.bAsk]}</b>?`, `<div class="qrow">${inp(key, l2.gB.vals[l2.bAsk], { size: 5 })} ${l2.gB.unit}</div>`),
            qcell(5, `<b>Graph B:</b> Which category has the <b>fewest</b>?`, choice(key, l2.chFew.opts, l2.chFew.idx)),
            qcell(6, `<b>Graph A:</b> Which conclusion matches the graph?`, choice(key, l2.chConcl.opts, l2.chConcl.idx))
          ], 2);
          return topGraphs + qs;
        },
        `Key = 5 means skip-count symbols by 5s (5, 10, 15, 20…). Scale = 10 means count lines by 10s.`
      );

      // ---- Level 3: Multi-step comparisons & predictions (Pictograph Key=10 + Bar Graph Scale=5)
      const l3 = ctx.gen(1, (rng) => {
        const gA = makeDataset(rng, { nCats: 4, minV: 10, maxV: 50, step: 10, maxSum: 0 });
        let gB = makeDataset(rng, { nCats: 5, minV: 5, maxV: 30, step: 5, maxSum: 0 });
        while (gB.topic.id === gA.topic.id) gB = makeDataset(rng, { nCats: 5, minV: 5, maxV: 30, step: 5, maxSum: 0 });
        const sortedA = range(0, 3).sort((i, j) => gA.vals[j] - gA.vals[i]);
        const top2A = gA.vals[sortedA[0]] + gA.vals[sortedA[1]];
        const bot2A = gA.vals[sortedA[2]] + gA.vals[sortedA[3]];
        const diffPairsA = top2A - bot2A;
        const sortedB = range(0, 4).sort((i, j) => gB.vals[j] - gB.vals[i]);
        const otherSumB = gB.vals[sortedB[2]] + gB.vals[sortedB[3]];
        const extraAdd = 15;
        const chPred = buildChoice(rng, gA.maxCat, [gA.minCat, gA.cats[sortedA[2]]]);
        const falseStmt = `${gB.cats[sortedB[4]]} has more than ${gB.cats[sortedB[0]]}.`;
        const chFalse = buildChoice(rng, falseStmt, [
          `${gB.cats[sortedB[0]]} has the greatest number.`,
          `${gB.cats[sortedB[0]]} has ${gB.vals[sortedB[0]] - gB.vals[sortedB[4]]} more than ${gB.cats[sortedB[4]]}.`
        ]);
        return {
          id: `ps1e-L3-${gA.topic.id}-${gA.vals.join(",")}-${gB.topic.id}-${gB.vals.join(",")}`,
          gA, gB, sortedA, sortedB, top2A, bot2A, diffPairsA, otherSumB, extraAdd, chPred, chFalse, falseStmt
        };
      })[0];

      ctx.rec(3, 1, `Graph A (Key=10): Top 2 combined minus bottom 2 combined`, String(l3.diffPairsA));
      ctx.rec(3, 2, `Graph A: If 10 more vote for ${l3.gA.minCat}, new count`, String(l3.gA.minValData + 10));
      ctx.rec(3, 3, `Graph A: Prediction for most popular next week`, l3.gA.maxCat);
      ctx.rec(3, 4, `Graph B (Scale=5): Total of all 5 categories`, String(l3.gB.sum));
      ctx.rec(3, 5, `Graph B: ${l3.gB.cats[l3.sortedB[2]]} + ${l3.gB.cats[l3.sortedB[3]]} compared to ${l3.gB.cats[l3.sortedB[0]]}`, String(Math.abs(l3.otherSumB - l3.gB.vals[l3.sortedB[0]])));
      ctx.rec(3, 6, `Graph B: Which statement is FALSE?`, l3.falseStmt);

      const s3 = sheet(G, ctx, 3, "Multi-Step Analysis & Predictions", "Data Cycle · Scales 5 & 10",
        "Use Graph A and Graph B to solve multi-step questions and make predictions.",
        key => {
          const topGraphs = `<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;align-items:center;border:1.2px solid #94a3b8;border-radius:6px;padding:7px 10px;background:#fafcfb">` +
            `<div><div style="font-weight:700;font-size:10.5pt;color:#1d4ed8">Graph A · ${l3.gA.title}</div>${pictographHtml({ cats: l3.gA.cats, vals: l3.gA.vals, keyVal: 10, sym: l3.gA.sym })}</div>` +
            `<div style="text-align:center"><div style="font-weight:700;font-size:10.5pt;color:#1d4ed8">Graph B · ${l3.gB.title}</div>${barGraphSvg({ cats: l3.gB.cats, vals: l3.gB.vals, scale: 5, maxVal: 30, w: 280, h: 142 })}</div>` +
            `</div>`;
          const qs = grid([
            qcell(1, `<b>Graph A:</b> How many more chose <b>${l3.gA.cats[l3.sortedA[0]]} &amp; ${l3.gA.cats[l3.sortedA[1]]}</b> combined than <b>${l3.gA.cats[l3.sortedA[2]]} &amp; ${l3.gA.cats[l3.sortedA[3]]}</b> combined?`, `<div class="qrow">${inp(key, l3.diffPairsA, { size: 5 })} more</div>`),
            qcell(2, `<b>Graph A:</b> If 10 more ${l3.gA.unit} pick <b>${l3.gA.minCat}</b>, how many will ${l3.gA.minCat} have?`, `<div class="qrow">${inp(key, l3.gA.minValData + 10, { size: 5 })}</div>`),
            qcell(3, `<b>Graph A:</b> Based on this data, which choice is most likely to stay #1 next week?`, choice(key, l3.chPred.opts, l3.chPred.idx)),
            qcell(4, `<b>Graph B:</b> What is the total across all 5 categories?`, `<div class="qrow">${inp(key, l3.gB.sum, { size: 5 })} total</div>`),
            qcell(5, `<b>Graph B:</b> What is the difference between (<b>${l3.gB.cats[l3.sortedB[2]]} + ${l3.gB.cats[l3.sortedB[3]]}</b>) and <b>${l3.gB.cats[l3.sortedB[0]]}</b>?`, `<div class="qrow">${inp(key, Math.abs(l3.otherSumB - l3.gB.vals[l3.sortedB[0]]), { size: 5 })}</div>`),
            qcell(6, `<b>Graph B:</b> Which statement is <b>FALSE</b>?`, choice(key, l3.chFalse.opts, l3.chFalse.idx))
          ], 2);
          return topGraphs + qs;
        },
        `For multi-step questions, find each category's value using the key/scale first, then add or subtract.`
      );

      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // ============================================================================
  // 2.PS.1 — Complete Data Cycle (Parent: 2.PS.1.a–2.PS.1.e)
  // ============================================================================
  register({
    code: "2.PS.1",
    strand: "PS",
    title: "The Data Cycle: Collect, Graph & Analyze",
    parent: ["2.PS.1.a", "2.PS.1.b", "2.PS.1.c", "2.PS.1.d", "2.PS.1.e"],
    levels: ["Data Cycle Walkthrough (Scale 1)", "Pictograph & Bar Graph Cycle (Scale 2)", "Full Data Cycle Challenge"],
    build(ctx) {
      // ---- Level 1: One unified survey walkthrough across all 4 cells (scale 1, <= 20 points)
      const p1 = ctx.gen(1, (rng) => {
        const ds = makeDataset(rng, { nCats: 4, minV: 1, maxV: 7, step: 1, maxSum: 20 });
        const cls = rng.pick(CLASSES);
        const chQ = buildChoice(rng, ds.q, [rng.pick(BAD_FACT_QS), rng.pick(BAD_WIDE_QS)]);
        const chMost = buildChoice(rng, ds.maxCat, ds.cats);
        return { id: `ps1-L1-${ds.topic.id}-${cls}-${ds.vals.join(",")}`, ds, cls, chQ, chMost };
      })[0];

      ctx.rec(1, 1, `Pose question for ${p1.cls} (${p1.ds.title})`, p1.ds.q);
      ctx.rec(1, 2, `Record tally counts for ${p1.ds.title}`, p1.ds.cats.map((c, j) => `${c}=${p1.ds.vals[j]}`).join(", ") + `; Total=${p1.ds.sum}`);
      ctx.rec(1, 3, `Build bar graph (Scale 1) for ${p1.ds.title}`, p1.ds.cats.map((c, j) => `${c}=${p1.ds.vals[j]}`).join(", "));
      ctx.rec(1, 4, `Analyze ${p1.ds.title}`, `Most=${p1.ds.maxCat}, Diff=${p1.ds.maxValData - p1.ds.minValData}`);

      const s1 = sheet(G, ctx, 1, "The Data Cycle Walkthrough", "Ask · Collect · Graph · Analyze",
        `Follow ${p1.cls}'s survey through all 4 steps of the data cycle.`,
        key => grid([
          qcell(1, `<b>Step 1 · Pose a Question:</b> ${p1.cls} wants to survey <b>${p1.ds.title.toLowerCase()}</b>. Pick the best question:`, choice(key, p1.chQ.opts, p1.chQ.idx)),
          qcell(2, `<b>Step 2 · Record Tallies:</b> Count each row:`,
            `<table class="dtab" style="width:100%"><tr><th>Category</th><th>Tally</th><th>Count</th></tr>` +
            p1.ds.cats.map((c, j) => `<tr><td style="text-align:left;font-weight:700;padding:2px 5px">${c}</td><td style="text-align:left;padding:2px 5px">${tallySvg(p1.ds.vals[j])}</td><td style="padding:2px 5px">${inp(key, p1.ds.vals[j], { size: 3, sm: true })}</td></tr>`).join("") +
            `<tr><td colspan="2" style="text-align:right;font-weight:700;padding:2px 5px">Total:</td><td style="padding:2px 5px">${inp(key, p1.ds.sum, { size: 3, sm: true })}</td></tr></table>`
          ),
          qcell(3, `<b>Step 3 · Build the Bar Graph:</b> Click bars to match Step 2:`,
            barGraphSvg({ cats: p1.ds.cats, vals: p1.ds.vals, scale: 1, maxVal: 8, w: 265, h: 148, interactive: true, key }),
            true
          ),
          qcell(4, `<b>Step 4 · Analyze Data:</b>`,
            `<div class="qrow">Most popular: ${choice(key, p1.chMost.opts, p1.chMost.idx)}</div>` +
            `<div class="qrow" style="margin-top:6px">How many more chose <b>${p1.ds.maxCat}</b> than <b>${p1.ds.minCat}</b>? ${inp(key, p1.ds.maxValData - p1.ds.minValData, { size: 4 })}</div>`
          )
        ], 2),
        `The Data Cycle has 4 steps: <b>1. Pose a question → 2. Collect data → 3. Graph it → 4. Analyze!</b>`
      );

      // ---- Level 2: Scale 2 cycle (tally + pictograph key 2 + interactive bar graph scale 2 + analysis)
      const p2 = ctx.gen(1, (rng) => {
        const dsA = makeDataset(rng, { nCats: 4, minV: 2, maxV: 10, step: 2, maxSum: 24 });
        let dsB = makeDataset(rng, { nCats: 4, minV: 2, maxV: 10, step: 2, maxSum: 24 });
        while (dsB.topic.id === dsA.topic.id) dsB = makeDataset(rng, { nCats: 4, minV: 2, maxV: 10, step: 2, maxSum: 24 });
        const askA = rng.int(0, 3);
        const goodConcl = `${dsA.maxCat} got ${dsA.maxValData - dsA.minValData} more votes than ${dsA.minCat}.`;
        const chConcl = buildChoice(rng, goodConcl, [
          `${dsA.minCat} got the most votes.`,
          `More than 25 students voted in this survey.`
        ]);
        return { id: `ps1-L2-${dsA.topic.id}-${dsA.vals.join(",")}-${dsB.topic.id}-${dsB.vals.join(",")}`, dsA, dsB, askA, chConcl, goodConcl };
      })[0];

      ctx.rec(2, 1, `Check tally & category rule for ${p2.dsB.title}`, `Total=${p2.dsB.sum}, ≤ 6 categories=Yes`);
      ctx.rec(2, 2, `Read pictograph (Key=2): ${p2.dsA.title}`, `${p2.dsA.cats[p2.askA]}=${p2.dsA.vals[p2.askA]}, Total=${p2.dsA.sum}`);
      ctx.rec(2, 3, `Build bar graph (Scale 2): ${p2.dsB.title}`, p2.dsB.cats.map((c, j) => `${c}=${p2.dsB.vals[j]}`).join(", "));
      ctx.rec(2, 4, `Analyze ${p2.dsA.title}`, `Diff=${p2.dsA.maxValData - p2.dsA.minValData}; ${p2.goodConcl}`);

      const s2 = sheet(G, ctx, 2, "Data Cycle: Pictographs & Bar Graphs", "Scale of 2 · ≤ 25 Data Points",
        "Complete all four data cycle tasks using keys and scales of 2.",
        key => grid([
          qcell(1, `<b>Tally & Survey Check (${p2.dsB.title}):</b>`,
            `<div style="display:grid;grid-template-columns:1fr 1fr;gap:4px 8px;font-size:10.5pt">${p2.dsB.cats.map((c, j) => `<span><b>${c}:</b> ${tallySvg(p2.dsB.vals[j])}</span>`).join("")}</div>` +
            `<div class="qrow" style="margin-top:4px">Total ${p2.dsB.unit}: ${inp(key, p2.dsB.sum, { size: 4 })}</div>` +
            `<div class="qrow"><span class="small">Has ≤ 6 categories?</span> ${choice(key, ["Yes", "No"], 0)}</div>`
          ),
          qcell(2, `<b>Read Pictograph (${p2.dsA.title}):</b>`,
            pictographHtml({ cats: p2.dsA.cats, vals: p2.dsA.vals, keyVal: 2, sym: p2.dsA.sym }) +
            `<div class="qrow" style="margin-top:4px">${p2.dsA.cats[p2.askA]}: ${inp(key, p2.dsA.vals[p2.askA], { size: 3 })} &nbsp; Total: ${inp(key, p2.dsA.sum, { size: 3 })}</div>`
          ),
          qcell(3, `<b>Build Bar Graph (${p2.dsB.title}, Scale 2):</b> Use tallies from #1:`,
            barGraphSvg({ cats: p2.dsB.cats, vals: p2.dsB.vals, scale: 2, maxVal: 10, w: 265, h: 146, interactive: true, key }),
            true
          ),
          qcell(4, `<b>Analyze & Conclude (${p2.dsA.title}):</b>`,
            `<div class="qrow">${p2.dsA.maxCat} − ${p2.dsA.minCat} = ${inp(key, p2.dsA.maxValData - p2.dsA.minValData, { size: 4 })}</div>` +
            `<div class="qrow" style="margin-top:4px">${choice(key, p2.chConcl.opts, p2.chConcl.idx)}</div>`
          )
        ], 2),
        `Both a pictograph (Each ★ = 2) and a bar graph (scale of 2) skip-count by 2s.`
      );

      // ---- Level 3: Full challenge (raw data -> table -> interactive scale-2 bar graph + half-symbol picto + scale-5/10 analysis)
      const p3 = ctx.gen(1, (rng) => {
        const ds1 = makeDataset(rng, { nCats: 4, minV: 2, maxV: 8, step: 2, maxSum: 20 });
        let raw1 = [];
        ds1.cats.forEach((c, j) => { for (let k = 0; k < ds1.vals[j]; k++) raw1.push(c); });
        raw1 = rng.shuffle(raw1);
        let ds2 = makeDataset(rng, { nCats: 4, minV: 2, maxV: 10, step: 2, maxSum: 24, allowHalf: true });
        while (ds2.topic.id === ds1.topic.id) ds2 = makeDataset(rng, { nCats: 4, minV: 2, maxV: 10, step: 2, maxSum: 24, allowHalf: true });
        let ds3 = makeDataset(rng, { nCats: 4, minV: 5, maxV: 25, step: 5, maxSum: 0 });
        while (ds3.topic.id === ds1.topic.id || ds3.topic.id === ds2.topic.id) ds3 = makeDataset(rng, { nCats: 4, minV: 5, maxV: 25, step: 5, maxSum: 0 });
        const oddIdx = ds2.vals.findIndex(v => v % 2 === 1);
        const chPred = buildChoice(rng, ds3.maxCat, ds3.cats);
        return {
          id: `ps1-L3-${ds1.topic.id}-${ds1.vals.join(",")}-${ds2.topic.id}-${ds2.vals.join(",")}-${ds3.topic.id}-${ds3.vals.join(",")}`,
          ds1, raw1, ds2, oddIdx, ds3, chPred
        };
      })[0];

      ctx.rec(3, 1, `Organize raw data for ${p3.ds1.title}`, p3.ds1.cats.map((c, j) => `${c}=${p3.ds1.vals[j]}`).join(", "));
      ctx.rec(3, 2, `Build bar graph (Scale 2) for ${p3.ds1.title}`, p3.ds1.cats.map((c, j) => `${c}=${p3.ds1.vals[j]}`).join(", "));
      ctx.rec(3, 3, `Half-symbol pictograph (${p3.ds2.title})`, `${p3.ds2.cats[p3.oddIdx]}=${p3.ds2.vals[p3.oddIdx]}, Total=${p3.ds2.sum}`);
      ctx.rec(3, 4, `Analyze scale-5 bar graph (${p3.ds3.title})`, `Most−Fewest=${p3.ds3.maxValData - p3.ds3.minValData}, Top=${p3.ds3.maxCat}`);

      const s3 = sheet(G, ctx, 3, "Data Cycle Mastery Challenge", "Raw Data · Scaled Graphs · Conclusions",
        "Organize raw data, build a scaled bar graph, read half-symbols, and analyze a scale-5 graph.",
        key => grid([
          qcell(1, `<b>Organize Raw Data (${p3.ds1.title}):</b>`,
            `<div class="small" style="background:#f8fafc;border:1px solid #cbd5e1;border-radius:4px;padding:3px 5px;line-height:1.25">${p3.raw1.join(", ")}</div>` +
            `<div class="qrow" style="margin-top:4px">${p3.ds1.cats.map((c, j) => `<span><b>${c}:</b> ${inp(key, p3.ds1.vals[j], { size: 2, sm: true })}</span>`).join(" &nbsp; ")}</div>`
          ),
          qcell(2, `<b>Build Bar Graph (${p3.ds1.title}, Scale 2):</b> Use #1:`,
            barGraphSvg({ cats: p3.ds1.cats, vals: p3.ds1.vals, scale: 2, maxVal: 10, w: 265, h: 146, interactive: true, key }),
            true
          ),
          qcell(3, `<b>Half-Symbol Pictograph (${p3.ds2.title}):</b>`,
            pictographHtml({ cats: p3.ds2.cats, vals: p3.ds2.vals, keyVal: 2, sym: p3.ds2.sym }) +
            `<div class="qrow" style="margin-top:4px">${p3.ds2.cats[p3.oddIdx]}: ${inp(key, p3.ds2.vals[p3.oddIdx], { size: 3 })} &nbsp; Total: ${inp(key, p3.ds2.sum, { size: 3 })}</div>`
          ),
          qcell(4, `<b>Analyze Scale-5 Graph (${p3.ds3.title}):</b>`,
            barGraphSvg({ cats: p3.ds3.cats, vals: p3.ds3.vals, scale: 5, maxVal: 25, w: 260, h: 118 }) +
            `<div class="qrow">Most − Fewest = ${inp(key, p3.ds3.maxValData - p3.ds3.minValData, { size: 3 })} &nbsp; Top: ${choice(key, p3.chPred.opts, p3.chPred.idx)}</div>`,
            true
          )
        ], 2),
        `Count raw items carefully, check every graph's scale or key, and verify your totals!`
      );

      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // ============================================================================
  // 2.PFA.1.a — Identify and Describe Repeating and Increasing Patterns
  // ============================================================================
  register({
    code: "2.PFA.1.a",
    strand: "PFA",
    title: "Identify & Describe Patterns",
    levels: ["Repeating or Increasing?", "Core & Addition Rules", "Visual & Multi-Step Patterns"],
    build(ctx) {
      // ---- Level 1: 6 cells (3 repeating, 3 increasing)
      const l1Rep = ctx.gen(3, (rng) => {
        const core = rng.pick(REPEAT_CORES.slice(0, 4)); // AB, AAB, ABB, ABC
        const shapes = rng.shuffle(PAT_SHAPES).slice(0, 3);
        const seq = expandCore(core.idx, shapes, core.idx.length * 2 + 1);
        const coreCh = buildChoice(rng, core.code, ["AB", "AAB", "ABB", "ABC"]);
        return { id: `pfa1a-L1-r-${core.code}-${shapes.map(s => s.key).join("")}`, kind: "rep", core, shapes, seq, coreCh };
      });
      const l1Inc = ctx.gen(3, (rng) => {
        const step = rng.pick([2, 3, 5, 10]);
        const start = rng.int(1, 20);
        const seq = [0, 1, 2, 3, 4].map(i => start + i * step);
        const ruleCh = buildChoice(rng, `Add ${step}`, [2, 3, 4, 5, 10].filter(x => x !== step).slice(0, 2).map(x => `Add ${x}`));
        return { id: `pfa1a-L1-i-${start}-${step}`, kind: "inc", start, step, seq, ruleCh };
      });
      const l1 = [l1Rep[0], l1Inc[0], l1Rep[1], l1Inc[1], l1Rep[2], l1Inc[2]];
      l1.forEach((p, i) => {
        if (p.kind === "rep") ctx.rec(1, i + 1, `Repeating shape pattern (${p.core.code})`, `Repeating; Core=${p.core.code}`);
        else ctx.rec(1, i + 1, `Number pattern ${p.seq.join(", ")}`, `Increasing; Add ${p.step}`);
      });

      const s1 = sheet(G, ctx, 1, "Repeating or Increasing Patterns?", "Patterns · Identify Type & Rule",
        "Decide if each pattern is Repeating or Increasing, then choose its core or rule.",
        key => grid(l1.map((p, i) => {
          if (p.kind === "rep") {
            return qcell(i + 1, `Look at the shape pattern:`,
              patSeqHtml(p.seq, 21) +
              `<div class="qrow" style="margin-top:4px">${choice(key, ["Repeating", "Increasing"], 0)}</div>` +
              `<div class="qrow"><span class="small">Core:</span> ${choice(key, p.coreCh.opts, p.coreCh.idx)}</div>`
            );
          } else {
            return qcell(i + 1, `Look at the number pattern:`,
              `<div class="big-eq">${p.seq.join(", ")}, …</div>` +
              `<div class="qrow" style="margin-top:4px">${choice(key, ["Repeating", "Increasing"], 1)}</div>` +
              `<div class="qrow"><span class="small">Rule:</span> ${choice(key, p.ruleCh.opts, p.ruleCh.idx)}</div>`
            );
          }
        }), 2),
        `<b>Repeating</b> patterns copy a core (● ■ ● ■). <b>Increasing</b> patterns grow by adding (+2: 4, 6, 8, 10).`
      );

      // ---- Level 2: 3 repeating (core + core length) & 3 increasing (number or growing blocks -> write rule)
      const l2Rep = ctx.gen(3, (rng, idx) => {
        const core = rng.pick(REPEAT_CORES.slice(1, 7)); // AAB, ABB, ABC, AABB, ABAC, ABBC
        const useNums = idx === 2;
        const shapes = rng.shuffle(PAT_SHAPES).slice(0, 3);
        const nums = rng.shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 3);
        const seq = useNums ? expandCore(core.idx, nums, core.idx.length * 2) : expandCore(core.idx, shapes, core.idx.length * 2 + 1);
        const coreCh = buildChoice(rng, core.code, REPEAT_CORES.map(c => c.code).filter(c => c !== core.code).slice(0, 3));
        return { id: `pfa1a-L2-r-${core.code}-${useNums ? nums.join("") : shapes.map(s => s.key).join("")}`, kind: "rep", core, useNums, seq, coreCh };
      });
      const l2Inc = ctx.gen(3, (rng, idx) => {
        const useBlocks = idx === 2;
        const step = useBlocks ? rng.pick([2, 3]) : rng.pick([3, 4, 6, 7, 8, 9]);
        const start = useBlocks ? rng.int(1, 3) : rng.int(5, 35);
        const seq = [0, 1, 2, 3].map(i => start + i * step);
        return { id: `pfa1a-L2-i-${useBlocks ? "b" : "n"}-${start}-${step}`, kind: "inc", useBlocks, start, step, seq };
      });
      const l2 = [l2Rep[0], l2Inc[0], l2Rep[1], l2Inc[1], l2Rep[2], l2Inc[2]];
      l2.forEach((p, i) => {
        if (p.kind === "rep") ctx.rec(2, i + 1, `Describe repeating pattern (${p.core.code})`, `Core=${p.core.code}, Length=${p.core.idx.length}`);
        else ctx.rec(2, i + 1, `Describe increasing pattern (${p.seq.join(", ")})`, `Add ${p.step} (+${p.step})`);
      });

      const s2 = sheet(G, ctx, 2, "Describing Cores & Addition Rules", "Patterns · Core & Growing Step",
        "Identify the core and length of each repeating pattern, or write the addition rule for each growing pattern.",
        key => grid(l2.map((p, i) => {
          if (p.kind === "rep") {
            const disp = p.useNums ? `<div class="big-eq">${p.seq.join(", ")}, …</div>` : patSeqHtml(p.seq, 20);
            return qcell(i + 1, `Describe this repeating pattern:`,
              disp +
              `<div class="qrow" style="margin-top:4px"><span class="small">Core:</span> ${choice(key, p.coreCh.opts, p.coreCh.idx)}</div>` +
              `<div class="qrow">Items in one core: ${inp(key, p.core.idx.length, { size: 3 })}</div>`
            );
          } else {
            const disp = p.useBlocks ? growingBlocksSvg(p.seq, { cs: 10, cols: 2 }) : `<div class="big-eq">${p.seq.join(", ")}, …</div>`;
            return qcell(i + 1, `Describe this increasing pattern:`,
              disp +
              `<div class="qrow" style="margin-top:4px">Rule: Add ${inp(key, `${p.step}||+${p.step}||add ${p.step}`, { disp: String(p.step), size: 4 })} each step</div>`
            );
          }
        }), 2),
        `Find how much increases from one term to the next: <b>9, 13, 17, 21</b> → 13 − 9 = <b>4</b> (Rule: <b>Add 4</b>).`
      );

      // ---- Level 3: 5 richer analysis items (growing blocks, 4-term core nth item, spot odd-one-out, growing-step description)
      const l3Blk = ctx.gen(2, (rng) => {
        const start = rng.int(1, 3);
        const step = rng.pick([2, 3, 4]);
        const seq = [0, 1, 2, 3].map(i => start + i * step);
        const step5 = start + 4 * step;
        return { id: `pfa1a-L3-b-${start}-${step}`, start, step, seq, step5 };
      });
      const l3Core = ctx.gen(1, (rng) => {
        const core = rng.pick(REPEAT_CORES.slice(4)); // 4-element cores
        const shapes = rng.shuffle(PAT_SHAPES).slice(0, 4);
        const seq = expandCore(core.idx, shapes, 8);
        const targetPos = rng.pick([10, 11, 12]);
        const ansSh = shapes[core.idx[(targetPos - 1) % core.idx.length]];
        const usedUnique = [...new Set(core.idx)].map(ix => shapes[ix]);
        if (usedUnique.length < 3) usedUnique.push(shapes.find(s => !usedUnique.includes(s)));
        const ch = buildChoice(rng, `${patIconSvg(ansSh, 16)} ${ansSh.name}`, usedUnique.filter(s => s.key !== ansSh.key).map(s => `${patIconSvg(s, 16)} ${s.name}`));
        return { id: `pfa1a-L3-c-${core.code}-${targetPos}-${shapes[0].key}`, core, shapes, seq, targetPos, ansSh, ch };
      })[0];
      const l3Odd = ctx.gen(1, (rng) => {
        const step = rng.pick([4, 5, 6, 7]);
        const s1 = rng.int(2, 18), s2 = rng.int(20, 40), s3 = rng.int(5, 25);
        const pGood1 = [0, 1, 2, 3].map(i => s1 + i * step).join(", ");
        const pGood2 = [0, 1, 2, 3].map(i => s2 + i * step).join(", ");
        const wrongStep = step + rng.pick([2, 3]);
        const pBad = [0, 1, 2, 3].map(i => s3 + i * wrongStep).join(", ");
        const ch = buildChoice(rng, pBad, [pGood1, pGood2]);
        return { id: `pfa1a-L3-o-${step}-${s1}-${s3}`, step, pBad, ch };
      })[0];
      const l3Grow = ctx.gen(1, (rng) => {
        const start = rng.int(1, 6);
        const d0 = rng.pick([1, 2]);
        const seq = [start];
        for (let i = 0; i < 4; i++) seq.push(seq[i] + d0 + i);
        const ch = buildChoice(rng, `Add ${d0}, then +${d0 + 1}, +${d0 + 2}, +${d0 + 3}`, [
          `Add ${d0} every time`,
          `Repeating pattern with core of 2`
        ]);
        return { id: `pfa1a-L3-g-${start}-${d0}`, seq, d0, ch, ansTxt: `Add ${d0}, then +${d0 + 1}, +${d0 + 2}, +${d0 + 3}` };
      })[0];

      l3Blk.forEach((p, i) => ctx.rec(3, i + 1, `Growing blocks ${p.seq.join(", ")}`, `Increasing; Add ${p.step}; Step 5=${p.step5}`));
      ctx.rec(3, 3, `Core ${l3Core.core.code}, item #${l3Core.targetPos}`, l3Core.ansSh.name);
      ctx.rec(3, 4, `Pattern that does NOT follow Add ${l3Odd.step}`, l3Odd.pBad);
      ctx.rec(3, 5, `Describe ${l3Grow.seq.join(", ")}`, l3Grow.ansTxt);

      const s3 = sheet(G, ctx, 3, "Analyze & Compare Patterns", "Patterns · Reasoning with Rules",
        "Analyze each visual or number pattern and describe how it grows or repeats.",
        key => vlist([
          ...l3Blk.map((p, i) => `<div><div class="qhead"><span class="qn">${i + 1})</span><span>Look at the growing block pattern:</span></div><div class="qbody" style="margin-top:3px"><div class="qrow">${growingBlocksSvg(p.seq, { cs: 9, cols: 2 })} &nbsp; Rule: Add ${inp(key, `${p.step}||+${p.step}`, { disp: String(p.step), size: 3 })} &nbsp; Step 5 blocks: ${inp(key, p.step5, { size: 4 })}</div></div></div>`),
          `<div><div class="qhead"><span class="qn">3)</span><span>Look at the 4-part repeating pattern: ${patSeqHtml(l3Core.seq, 19)}</span></div><div class="qbody" style="margin-top:3px"><div class="qrow">What will the <b>${l3Core.targetPos}th</b> shape be? ${choice(key, l3Core.ch.opts, l3Core.ch.idx)}</div></div></div>`,
          `<div><div class="qhead"><span class="qn">4)</span><span>Which number pattern does <b>NOT</b> follow the rule <b>"Add ${l3Odd.step}"</b>?</span></div><div class="qbody" style="margin-top:3px">${choice(key, l3Odd.ch.opts, l3Odd.ch.idx)}</div></div>`,
          `<div><div class="qhead"><span class="qn">5)</span><span>How does this increasing pattern grow? &nbsp; <b>${l3Grow.seq.join(", ")}, …</b></span></div><div class="qbody" style="margin-top:3px">${choice(key, l3Grow.ch.opts, l3Grow.ch.idx)}</div></div>`
        ]),
        `Check the jump between every pair of numbers! Some growing patterns add the same number, while others add 1 more each step.`
      );

      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // ============================================================================
  // 2.PFA.1.b — Extend Repeating and Increasing Patterns (Shapes & Numbers)
  // ============================================================================
  register({
    code: "2.PFA.1.b",
    strand: "PFA",
    title: "Extend Repeating & Increasing Patterns",
    levels: ["What Comes Next?", "Extend Shape, Block & Number Patterns", "Missing Terms & Growing Steps"],
    build(ctx) {
      // ---- Level 1: 3 repeating shape (next shape) + 3 increasing numbers (+2, +5, +10)
      const l1Rep = ctx.gen(3, (rng) => {
        const core = rng.pick(REPEAT_CORES.slice(0, 4));
        const shapes = rng.shuffle(PAT_SHAPES).slice(0, 3);
        const showLen = core.idx.length * 2 + rng.int(0, core.idx.length - 1);
        const seq = expandCore(core.idx, shapes, showLen);
        const nextSh = shapes[core.idx[showLen % core.idx.length]];
        const poolSh = rng.shuffle(shapes).slice(0, 3);
        if (!poolSh.some(s => s.key === nextSh.key)) poolSh[0] = nextSh;
        const ch = buildChoice(rng, `${patIconSvg(nextSh, 16)} ${nextSh.name}`, poolSh.map(s => `${patIconSvg(s, 16)} ${s.name}`));
        return { id: `pfa1b-L1-r-${core.code}-${showLen}-${shapes.map(s => s.key).join("")}`, kind: "rep", seq, nextSh, ch };
      });
      const l1Inc = ctx.gen(3, (rng) => {
        const step = rng.pick([2, 3, 5, 10]);
        const start = rng.int(1, 25);
        const seq = [0, 1, 2, 3].map(i => start + i * step);
        const a1 = start + 4 * step, a2 = start + 5 * step;
        return { id: `pfa1b-L1-i-${start}-${step}`, kind: "inc", seq, step, a1, a2 };
      });
      const l1 = [l1Rep[0], l1Inc[0], l1Rep[1], l1Inc[1], l1Rep[2], l1Inc[2]];
      l1.forEach((p, i) => {
        if (p.kind === "rep") ctx.rec(1, i + 1, "Next shape in repeating pattern", p.nextSh.name);
        else ctx.rec(1, i + 1, `Extend ${p.seq.join(", ")} (+${p.step})`, `${p.a1}, ${p.a2}`);
      });

      const s1 = sheet(G, ctx, 1, "Extending Patterns: What Comes Next?", "Patterns · Shapes & Numbers",
        "Choose the next shape in each repeating pattern, or write the next two numbers.",
        key => grid(l1.map((p, i) => {
          if (p.kind === "rep") {
            return qcell(i + 1, `Choose the next shape:`,
              patSeqHtml(p.seq, 21, 1) +
              `<div class="qrow" style="margin-top:5px">${choice(key, p.ch.opts, p.ch.idx)}</div>`
            );
          } else {
            return qcell(i + 1, `Write the next two numbers:`,
              `<div class="qrow" style="font-size:14pt;font-weight:700">${p.seq.join(", ")}, ${inp(key, p.a1, { size: 3 })}, ${inp(key, p.a2, { size: 3 })}</div>`
            );
          }
        }), 2),
        `Pattern: <b>5, 10, 15, 20, <span class="key">25</span>, <span class="key">30</span></b> (add 5 each time).`
      );

      // ---- Level 2: 2 repeating (next 2 items), 2 increasing numbers (next 3), 2 growing blocks (next 2 steps)
      const l2Rep = ctx.gen(2, (rng) => {
        const core = rng.pick(REPEAT_CORES.slice(2, 7)); // ABB, ABC, AABB, ABAC, ABBC
        const shapes = rng.shuffle(PAT_SHAPES).slice(0, 3);
        const showLen = core.idx.length * 2 + rng.int(0, 1);
        const seq = expandCore(core.idx, shapes, showLen);
        const n1 = shapes[core.idx[showLen % core.idx.length]];
        const n2 = shapes[core.idx[(showLen + 1) % core.idx.length]];
        const ansHtml = `${patIconSvg(n1, 16)} ${patIconSvg(n2, 16)}`;
        const d1 = `${patIconSvg(n2, 16)} ${patIconSvg(n1, 16)}`;
        const alt = shapes.find(s => s.key !== n1.key) || shapes[0];
        const d2 = `${patIconSvg(alt, 16)} ${patIconSvg(alt, 16)}`;
        const d3 = `${patIconSvg(n1, 16)} ${patIconSvg(alt, 16)}`;
        const ch = buildChoice(rng, ansHtml, [d1, d2, d3]);
        return { id: `pfa1b-L2-r-${core.code}-${showLen}-${shapes.map(s => s.key).join("")}`, kind: "rep", seq, n1, n2, ch };
      });
      const l2Inc = ctx.gen(2, (rng) => {
        const step = rng.pick([3, 4, 6, 7, 8]);
        const start = rng.int(4, 32);
        const seq = [0, 1, 2, 3].map(i => start + i * step);
        const ans = [4, 5, 6].map(i => start + i * step);
        return { id: `pfa1b-L2-i-${start}-${step}`, kind: "inc", seq, step, ans };
      });
      const l2Blk = ctx.gen(2, (rng) => {
        const start = rng.int(1, 3);
        const step = rng.pick([2, 3, 4]);
        const seq = [0, 1, 2, 3].map(i => start + i * step);
        const a1 = start + 4 * step, a2 = start + 5 * step;
        return { id: `pfa1b-L2-b-${start}-${step}`, kind: "blk", seq, step, a1, a2 };
      });
      const l2 = [l2Rep[0], l2Inc[0], l2Rep[1], l2Inc[1], l2Blk[0], l2Blk[1]];
      l2.forEach((p, i) => {
        if (p.kind === "rep") ctx.rec(2, i + 1, "Next 2 shapes in repeating pattern", `${p.n1.name}, ${p.n2.name}`);
        else if (p.kind === "inc") ctx.rec(2, i + 1, `Extend ${p.seq.join(", ")} (+${p.step})`, p.ans.join(", "));
        else ctx.rec(2, i + 1, `Extend block pattern ${p.seq.join(", ")}`, `Step 5=${p.a1}, Step 6=${p.a2}`);
      });

      const s2 = sheet(G, ctx, 2, "Extending Shape, Block & Number Patterns", "Patterns · Multi-Term Extension",
        "Find the next shapes, numbers, or block counts to extend each pattern.",
        key => grid(l2.map((p, i) => {
          if (p.kind === "rep") {
            return qcell(i + 1, `Choose the next <b>two</b> shapes:`,
              patSeqHtml(p.seq, 19, 2) +
              `<div class="qrow" style="margin-top:5px">${choice(key, p.ch.opts, p.ch.idx)}</div>`
            );
          } else if (p.kind === "inc") {
            return qcell(i + 1, `Write the next <b>three</b> numbers:`,
              `<div class="qrow" style="font-size:13.5pt;font-weight:700">${p.seq.join(", ")}, ${inp(key, p.ans[0], { size: 3 })}, ${inp(key, p.ans[1], { size: 3 })}, ${inp(key, p.ans[2], { size: 3 })}</div>`
            );
          } else {
            return qcell(i + 1, `Count blocks & extend:`,
              growingBlocksSvg(p.seq, { cs: 9, cols: 2 }) +
              `<div class="qrow" style="margin-top:3px">Step 5: ${inp(key, p.a1, { size: 3 })} &nbsp; Step 6: ${inp(key, p.a2, { size: 3 })}</div>`
            );
          }
        }), 2),
        `Find the core for shape patterns, or find how many are added each step for number and block patterns.`
      );

      // ---- Level 3: 2 missing-middle number patterns, 2 growing-step (+1,+2,+3,+4) patterns, 2 repeating nth-position
      const l3Mid = ctx.gen(2, (rng) => {
        const step = rng.pick([6, 7, 8, 9, 11, 12]);
        const start = rng.int(5, 35);
        const terms = [0, 1, 2, 3, 4, 5].map(i => start + i * step);
        return { id: `pfa1b-L3-m-${start}-${step}`, kind: "mid", terms, step };
      });
      const l3Grow = ctx.gen(2, (rng) => {
        const start = rng.int(1, 12);
        const d0 = rng.pick([1, 2]);
        const t = [start];
        for (let i = 0; i < 5; i++) t.push(t[i] + d0 + i);
        return { id: `pfa1b-L3-g-${start}-${d0}`, kind: "grow", t, d0 };
      });
      const l3Pos = ctx.gen(2, (rng) => {
        const core = rng.pick(REPEAT_CORES.slice(3, 8)); // ABC, AABB, ABAC, ABBC, ABCD
        const shapes = rng.shuffle(PAT_SHAPES).slice(0, 4);
        const seq = expandCore(core.idx, shapes, core.idx.length * 2);
        const pos = rng.pick([9, 10, 11, 12]);
        const ans = shapes[core.idx[(pos - 1) % core.idx.length]];
        const used = [...new Set(core.idx)].map(ix => shapes[ix]);
        if (used.length < 3) used.push(shapes.find(s => !used.includes(s)));
        const ch = buildChoice(rng, `${patIconSvg(ans, 16)} ${ans.name}`, used.filter(s => s.key !== ans.key).map(s => `${patIconSvg(s, 16)} ${s.name}`));
        return { id: `pfa1b-L3-p-${core.code}-${pos}-${shapes[0].key}`, kind: "pos", seq, pos, ans, ch };
      });
      const l3 = [l3Mid[0], l3Grow[0], l3Pos[0], l3Mid[1], l3Grow[1], l3Pos[1]];
      l3.forEach((p, i) => {
        if (p.kind === "mid") ctx.rec(3, i + 1, `Missing terms (+${p.step})`, `${p.terms[2]}, ${p.terms[5]}`);
        else if (p.kind === "grow") ctx.rec(3, i + 1, `Growing-step pattern ${p.t.slice(0, 4).join(", ")}`, `${p.t[4]}, ${p.t[5]}`);
        else ctx.rec(3, i + 1, `Shape #${p.pos} in repeating pattern`, p.ans.name);
      });

      const s3 = sheet(G, ctx, 3, "Missing Terms & Growing-Step Patterns", "Patterns · Challenge Extensions",
        "Fill in the missing numbers in each pattern, or predict the shape at the given position.",
        key => grid(l3.map((p, i) => {
          if (p.kind === "mid") {
            return qcell(i + 1, `Find the missing numbers:`,
              `<div class="qrow" style="font-size:13.5pt;font-weight:700">${p.terms[0]}, ${p.terms[1]}, ${inp(key, p.terms[2], { size: 3 })}, ${p.terms[3]}, ${p.terms[4]}, ${inp(key, p.terms[5], { size: 3 })}</div>`
            );
          } else if (p.kind === "grow") {
            return qcell(i + 1, `Watch how the jump grows! Extend:`,
              `<div class="qrow" style="font-size:13.5pt;font-weight:700">${p.t[0]}, ${p.t[1]}, ${p.t[2]}, ${p.t[3]}, ${inp(key, p.t[4], { size: 3 })}, ${inp(key, p.t[5], { size: 3 })}</div>` +
              `<div class="small">Jumps: +${p.d0}, +${p.d0 + 1}, +${p.d0 + 2}, …</div>`
            );
          } else {
            return qcell(i + 1, `What is the <b>${p.pos}th</b> shape?`,
              patSeqHtml(p.seq, 18) +
              `<div class="qrow" style="margin-top:4px">${choice(key, p.ch.opts, p.ch.idx)}</div>`
            );
          }
        }), 2),
        `For a growing-step pattern like <b>2, 3, 5, 8</b> (+1, +2, +3), the next jump is <b>+4</b> → 8 + 4 = <b>12</b>.`
      );

      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // ============================================================================
  // 2.PFA.1.c — Create Repeating or Increasing Patterns from a Rule
  // ============================================================================
  register({
    code: "2.PFA.1.c",
    strand: "PFA",
    title: "Create Patterns from a Rule",
    levels: ["Build Patterns from Rules", "Create Core & Addition Patterns", "Design Patterns with Constraints"],
    build(ctx) {
      // ---- Level 1: 2 repeating-core builds (choice) + 3 addition-rule builds (4 blanks each)
      const l1Rep = ctx.gen(2, (rng) => {
        const core = rng.pick(REPEAT_CORES.slice(0, 4));
        const shapes = rng.shuffle(PAT_SHAPES).slice(0, 3);
        const good = expandCore(core.idx, shapes, 6);
        const bad1 = expandCore(core.code === "AB" ? [0, 0, 1] : [0, 1], shapes, 6);
        const bad2 = expandCore(core.code === "ABB" ? [0, 1, 2] : [0, 1, 1], shapes, 6);
        const ch = buildChoice(rng, patSeqHtml(good, 16), [patSeqHtml(bad1, 16), patSeqHtml(bad2, 16)]);
        const legend = [...new Set(core.idx)].map((ix, j) => `${"ABC"[j]} = ${patIconSvg(shapes[ix], 16)}`).join(" &nbsp; ");
        return { id: `pfa1c-L1-r-${core.code}-${shapes.map(s => s.key).join("")}`, core, shapes, legend, ch, goodTxt: good.map(s => s.name).join(", ") };
      });
      const l1Num = ctx.gen(3, (rng) => {
        const step = rng.pick([2, 3, 5, 10]);
        const start = rng.int(1, 20);
        const t = [0, 1, 2, 3, 4].map(i => start + i * step);
        return { id: `pfa1c-L1-n-${start}-${step}`, start, step, t };
      });

      l1Rep.forEach((p, i) => ctx.rec(1, i + 1, `Create ${p.core.code} pattern`, p.goodTxt));
      l1Num.forEach((p, i) => ctx.rec(1, i + 3, `Start at ${p.start}, add ${p.step}`, p.t.join(", ")));

      const s1 = sheet(G, ctx, 1, "Creating Patterns from a Rule", "Patterns · Build Repeating & Growing",
        "Choose the pattern that matches each core rule, then build each number pattern from its rule.",
        key => vlist([
          ...l1Rep.map((p, i) => `<div><div class="qhead"><span class="qn">${i + 1})</span><span>Build an <b>${p.core.code}</b> pattern using ${p.legend}:</span></div><div class="qbody" style="margin-top:4px">${choice(key, p.ch.opts, p.ch.idx)}</div></div>`),
          ...l1Num.map((p, i) => `<div><div class="qhead"><span class="qn">${i + 3})</span><span><b>Rule:</b> Start at <b>${p.start}</b> and <b>add ${p.step}</b> each time. Write 5 numbers:</span></div><div class="qbody" style="margin-top:4px"><div class="qrow" style="font-size:14pt;font-weight:700">${p.t[0]}, ${inp(key, p.t[1], { size: 3 })}, ${inp(key, p.t[2], { size: 3 })}, ${inp(key, p.t[3], { size: 3 })}, ${inp(key, p.t[4], { size: 3 })}</div></div></div>`)
        ]),
        `Rule: Start at <b>4</b>, add <b>3</b> → <b>4, <span class="key">7</span>, <span class="key">10</span>, <span class="key">13</span>, <span class="key">16</span></b>.`
      );

      // ---- Level 2: 2 letter/number repeating core builds (inp) + 3 addition rules (+3,+4,+6,+7,+8)
      const l2Rep = ctx.gen(2, (rng) => {
        const core = rng.pick(REPEAT_CORES.slice(1, 6)); // AAB, ABB, ABC, AABB, ABAC
        const vals = rng.shuffle([2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 3);
        const seq = expandCore(core.idx, vals, 7);
        const legend = [...new Set(core.idx)].map((ix, j) => `${"ABC"[j]} = ${vals[ix]}`).join(", ");
        return { id: `pfa1c-L2-r-${core.code}-${vals.join("")}`, core, vals, seq, legend };
      });
      const l2Num = ctx.gen(3, (rng) => {
        const step = rng.pick([3, 4, 6, 7, 8, 9]);
        const start = rng.int(6, 40);
        const t = [0, 1, 2, 3, 4].map(i => start + i * step);
        return { id: `pfa1c-L2-n-${start}-${step}`, start, step, t };
      });

      l2Rep.forEach((p, i) => ctx.rec(2, i + 1, `Create ${p.core.code} number pattern (${p.legend})`, p.seq.join(", ")));
      l2Num.forEach((p, i) => ctx.rec(2, i + 3, `Start at ${p.start}, add ${p.step}`, p.t.join(", ")));

      const s2 = sheet(G, ctx, 2, "Creating Core & Addition Patterns", "Patterns · Follow the Rule",
        "Complete each pattern by following the given repeating core or addition rule.",
        key => vlist([
          ...l2Rep.map((p, i) => `<div><div class="qhead"><span class="qn">${i + 1})</span><span>Create a <b>${p.core.code}</b> repeating pattern (${p.legend}):</span></div><div class="qbody" style="margin-top:4px"><div class="qrow" style="font-size:13.5pt;font-weight:700">${p.seq[0]}, ${p.seq[1]}, ${inp(key, p.seq[2], { size: 2 })}, ${inp(key, p.seq[3], { size: 2 })}, ${inp(key, p.seq[4], { size: 2 })}, ${inp(key, p.seq[5], { size: 2 })}, ${inp(key, p.seq[6], { size: 2 })}</div></div></div>`),
          ...l2Num.map((p, i) => `<div><div class="qhead"><span class="qn">${i + 3})</span><span><b>Rule:</b> Start at <b>${p.start}</b> and <b>add ${p.step}</b> each time.</span></div><div class="qbody" style="margin-top:4px"><div class="qrow" style="font-size:13.5pt;font-weight:700">${p.t[0]}, ${inp(key, p.t[1], { size: 3 })}, ${inp(key, p.t[2], { size: 3 })}, ${inp(key, p.t[3], { size: 3 })}, ${inp(key, p.t[4], { size: 3 })}</div></div></div>`)
        ]),
        `For core <b>ABB</b> with A = 2, B = 5 → <b>2, 5, 5, 2, 5, 5, 2</b>.`
      );

      // ---- Level 3: Constrained creations (even/odd check, 6th item constraint, growing-step build, own pattern)
      const l3Add = ctx.gen(2, (rng) => {
        const step = rng.pick([6, 7, 8, 9, 11, 12]);
        const start = rng.int(11, 45);
        const t = [0, 1, 2, 3, 4].map(i => start + i * step);
        const eo = t[4] % 2 === 0 ? 0 : 1;
        return { id: `pfa1c-L3-a-${start}-${step}`, start, step, t, eo };
      });
      const l3Con = ctx.gen(1, (rng) => {
        const target = rng.pick(["A", "B", "C"]);
        const cands = [
          { txt: "A B C A B C", sixth: "C" },
          { txt: "A B A B A B", sixth: "B" },
          { txt: "A A B A A B", sixth: "B" },
          { txt: "B C A B C A", sixth: "A" },
          { txt: "C A B C A B", sixth: "B" },
          { txt: "A B B A B B", sixth: "B" },
          { txt: "B A A B A A", sixth: "A" },
          { txt: "C B C C B C", sixth: "C" }
        ];
        const good = rng.pick(cands.filter(c => c.sixth === target));
        const bads = rng.shuffle(cands.filter(c => c.sixth !== target)).slice(0, 2);
        const ch = buildChoice(rng, good.txt, bads.map(b => b.txt));
        return { id: `pfa1c-L3-c-${target}-${good.txt}`, target, good, ch };
      })[0];
      const l3Grow = ctx.gen(1, (rng) => {
        const start = rng.int(2, 10);
        const d0 = rng.pick([1, 2]);
        const t = [start];
        for (let i = 0; i < 4; i++) t.push(t[i] + d0 + i);
        return { id: `pfa1c-L3-g-${start}-${d0}`, start, d0, t };
      })[0];
      const l3Own = ctx.gen(1, (rng) => {
        const start = rng.int(4, 25);
        const sampleStep = rng.pick([3, 4, 5, 6]);
        const sample = [0, 1, 2, 3, 4].map(i => start + i * sampleStep).join(", ");
        return { id: `pfa1c-L3-o-${start}-${sampleStep}`, start, sampleStep, sample };
      })[0];

      l3Add.forEach((p, i) => ctx.rec(3, i + 1, `Start at ${p.start}, add ${p.step}`, `${p.t.join(", ")} (${p.eo === 0 ? "Even" : "Odd"})`));
      ctx.rec(3, 3, `Repeating pattern with 6th letter = ${l3Con.target}`, l3Con.good.txt);
      ctx.rec(3, 4, `Start at ${l3Grow.start}: +${l3Grow.d0}, +${l3Grow.d0 + 1}, +${l3Grow.d0 + 2}, +${l3Grow.d0 + 3}`, l3Grow.t.join(", "));
      ctx.rec(3, 5, `Create own increasing pattern starting at ${l3Own.start}`, `Sample: ${l3Own.sample} (Add ${l3Own.sampleStep})`);

      const s3 = sheet(G, ctx, 3, "Designing Patterns with Constraints", "Patterns · Create & Verify",
        "Build each pattern from its rule and check the extra condition.",
        key => vlist([
          ...l3Add.map((p, i) => `<div><div class="qhead"><span class="qn">${i + 1})</span><span>Start at <b>${p.start}</b>, <b>add ${p.step}</b> each time:</span></div><div class="qbody" style="margin-top:3px"><div class="qrow" style="font-size:13pt;font-weight:700">${p.t[0]}, ${inp(key, p.t[1], { size: 3 })}, ${inp(key, p.t[2], { size: 3 })}, ${inp(key, p.t[3], { size: 3 })}, ${inp(key, p.t[4], { size: 3 })} &nbsp;&nbsp; <span class="small">5th number:</span> ${choice(key, ["Even", "Odd"], p.eo)}</div></div></div>`),
          `<div><div class="qhead"><span class="qn">3)</span><span>Which repeating pattern has <b>"${l3Con.target}"</b> as its <b>6th</b> letter?</span></div><div class="qbody" style="margin-top:3px">${choice(key, l3Con.ch.opts, l3Con.ch.idx)}</div></div>`,
          `<div><div class="qhead"><span class="qn">4)</span><span><b>Growing-Step Rule:</b> Start at <b>${l3Grow.start}</b>. Add <b>+${l3Grow.d0}, +${l3Grow.d0 + 1}, +${l3Grow.d0 + 2}, +${l3Grow.d0 + 3}</b>:</span></div><div class="qbody" style="margin-top:3px"><div class="qrow" style="font-size:13.5pt;font-weight:700">${l3Grow.t[0]}, ${inp(key, l3Grow.t[1], { size: 3 })}, ${inp(key, l3Grow.t[2], { size: 3 })}, ${inp(key, l3Grow.t[3], { size: 3 })}, ${inp(key, l3Grow.t[4], { size: 3 })}</div></div></div>`,
          `<div><div class="qhead"><span class="qn">5)</span><span>Create your own increasing addition pattern starting at <b>${l3Own.start}</b> (5 numbers) and state your rule:</span></div><div class="qbody" style="margin-top:3px"><div class="qrow">Pattern: ${inp(key, l3Own.sample, { open: true, size: 22, ph: `${l3Own.start}, ...` })} &nbsp; Rule: ${inp(key, `Add ${l3Own.sampleStep}`, { open: true, size: 10, ph: "Add ___" })}</div></div></div>`
        ]),
        `Check every step of your pattern carefully to be sure each jump matches the rule!`
      );

      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // ============================================================================
  // 2.PFA.1.d — Transfer a Pattern from One Representation to Another
  // ============================================================================
  register({
    code: "2.PFA.1.d",
    strand: "PFA",
    title: "Transfer Patterns Between Forms",
    levels: ["Match Shapes to Letters", "Shapes, Blocks, Numbers & Actions", "Multi-Form Pattern Transfers"],
    build(ctx) {
      // ---- Level 1: 5-row match (shapes -> letter patterns) + 1 follow-up choice (shapes -> actions)
      const p1 = ctx.gen(1, (rng) => {
        const cores = rng.shuffle(REPEAT_CORES.slice(0, 5)); // AB, AAB, ABB, ABC, AABB
        const perm = makeMatchPerm(rng, 5);
        const rows = cores.map(core => {
          const sh = rng.shuffle(PAT_SHAPES).slice(0, 3);
          const seq = expandCore(core.idx, sh, 6);
          const letters = coreCodeToLetters(core.idx, ["A", "B", "C", "D"], 6);
          return { core, seq, letters };
        });
        const leftHtml = rows.map(r => patSeqHtml(r.seq, 18));
        const rightHtml = Array(5);
        rows.forEach((r, lIdx) => { rightHtml[perm[lIdx]] = `<b>${r.letters}</b>`; });

        // Follow-up choice: transfer a shape pattern to an action pattern
        const fCore = rng.pick(REPEAT_CORES.slice(0, 4));
        const fSh = rng.shuffle(PAT_SHAPES).slice(0, 3);
        const fActs = rng.pick(ACTION_SETS);
        const fSeq = expandCore(fCore.idx, fSh, 6);
        const goodAct = expandCore(fCore.idx, fActs, 6).join(", ");
        const badCores = REPEAT_CORES.slice(0, 4).filter(c => c.code !== fCore.code).slice(0, 2);
        const ch = buildChoice(rng, goodAct, badCores.map(c => expandCore(c.idx, fActs, 6).join(", ")));
        return {
          id: `pfa1d-L1-${cores.map(c => c.code).join("-")}-${perm.join("")}-${fCore.code}-${fActs[0]}`,
          rows, perm, leftHtml, rightHtml, fCore, fSeq, goodAct, ch
        };
      })[0];

      p1.rows.forEach((r, i) => ctx.rec(1, i + 1, `Match shape pattern #${i + 1} (${r.core.code})`, `${"ABCDE"[p1.perm[i]]}: ${r.letters}`));
      ctx.rec(1, 6, `Transfer ${p1.fCore.code} shape pattern to words`, p1.goodAct);

      const s1 = sheet(G, ctx, 1, "Transferring Patterns: Shapes ↔ Letters", "Patterns · Same Structure, New Form",
        "Click to connect each shape pattern on the left to its matching letter pattern on the right, then answer #6.",
        key => `<div style="display:flex;flex-direction:column;gap:10px;flex:1">` +
          match(key, p1.leftHtml, p1.rightHtml, p1.perm) +
          `<div class="vitem" style="flex:0 0 auto"><div class="qhead"><span class="qn">6)</span><span>Which word pattern has the <b>same structure</b> as ${patSeqHtml(p1.fSeq, 18)}?</span></div><div class="qbody" style="margin-top:4px">${choice(key, p1.ch.opts, p1.ch.idx)}</div></div>` +
          `</div>`,
        `<b>● ■ ● ■ ● ■</b> and <b>A B A B A B</b> both have the same <b>AB</b> pattern!`
      );

      // ---- Level 2: 5-row match (3 repeating shapes + 2 growing blocks <-> numbers/letters) + 2 transfer choices
      const p2 = ctx.gen(1, (rng) => {
        const repCores = rng.shuffle(REPEAT_CORES.slice(1, 6)).slice(0, 3);
        const perm = makeMatchPerm(rng, 5);
        const numSet = rng.shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]);
        const leftItems = [];
        const rightPairs = [];
        repCores.forEach((core, idx) => {
          const sh = rng.shuffle(PAT_SHAPES).slice(0, 3);
          const seq = expandCore(core.idx, sh, 6);
          const nToks = numSet.slice(idx * 3, idx * 3 + 3);
          const numStr = expandCore(core.idx, nToks, 6).join(", ");
          leftItems.push({ label: `Shape ${core.code}`, html: patSeqHtml(seq, 17) });
          rightPairs.push({ text: numStr, html: `<b>${numStr}</b>` });
        });
        // 2 growing block patterns with distinct sequences
        const s1 = rng.int(1, 2), d1 = 2;
        const s2 = rng.int(1, 3), d2 = 3;
        const b1 = [0, 1, 2, 3].map(i => s1 + i * d1);
        const b2 = [0, 1, 2, 3].map(i => s2 + i * d2);
        leftItems.push({ label: `Blocks ${b1.join(",")}`, html: growingBlocksSvg(b1, { cs: 8, cols: 2, labels: false }) });
        rightPairs.push({ text: b1.join(", "), html: `<b>${b1.join(", ")}</b> (+${d1})` });
        leftItems.push({ label: `Blocks ${b2.join(",")}`, html: growingBlocksSvg(b2, { cs: 8, cols: 2, labels: false }) });
        rightPairs.push({ text: b2.join(", "), html: `<b>${b2.join(", ")}</b> (+${d2})` });

        const leftHtml = leftItems.map(x => x.html);
        const rightHtml = Array(5);
        rightPairs.forEach((r, lIdx) => { rightHtml[perm[lIdx]] = r.html; });

        // 1 follow-up choice: transfer numbers -> shapes
        const cCore = rng.pick(REPEAT_CORES.slice(1, 5));
        const cNums = rng.shuffle([2, 4, 5, 7, 8, 9]).slice(0, 3);
        const cSh = rng.shuffle(PAT_SHAPES).slice(0, 3);
        const givenNums = expandCore(cCore.idx, cNums, 6).join(", ");
        const goodSh = patSeqHtml(expandCore(cCore.idx, cSh, 6), 16);
        const badC = REPEAT_CORES.slice(0, 5).filter(c => c.code !== cCore.code).slice(0, 2);
        const ch = buildChoice(rng, goodSh, badC.map(c => patSeqHtml(expandCore(c.idx, cSh, 6), 16)));
        return {
          id: `pfa1d-L2-${repCores.map(c => c.code).join("")}-${s1}-${s2}-${perm.join("")}-${cCore.code}`,
          leftItems, rightPairs, perm, leftHtml, rightHtml, givenNums, cCore, ch
        };
      })[0];

      p2.leftItems.forEach((x, i) => ctx.rec(2, i + 1, `Match ${x.label}`, `${"ABCDE"[p2.perm[i]]}: ${p2.rightPairs[i].text}`));
      ctx.rec(2, 6, `Transfer ${p2.givenNums} to matching shapes`, `Core ${p2.cCore.code}`);

      const s2 = sheet(G, ctx, 2, "Transferring Repeating & Growing Patterns", "Patterns · Shapes, Blocks & Numbers",
        "Connect each visual pattern on the left to its matching number pattern on the right, then answer #6.",
        key => `<div style="display:flex;flex-direction:column;gap:8px;flex:1">` +
          match(key, p2.leftHtml, p2.rightHtml, p2.perm) +
          `<div class="vitem" style="flex:0 0 auto"><div class="qhead"><span class="qn">6)</span><span>Which shape pattern matches the number pattern <b>${p2.givenNums}</b>?</span></div><div class="qbody" style="margin-top:4px">${choice(key, p2.ch.opts, p2.ch.idx)}</div></div>` +
          `</div>`,
        `Count the blocks in each step to turn a block pattern into a number pattern, or match repeating positions!`
      );

      // ---- Level 3: 4-element cores + growing patterns match + write letter transfer input
      const p3 = ctx.gen(1, (rng) => {
        const repCores = rng.shuffle(REPEAT_CORES.slice(4, 10)).slice(0, 3); // AABB, ABAC, ABBC, ABCD, AABC, ABCC
        const perm = makeMatchPerm(rng, 5);
        const acts = rng.pick(ACTION_SETS);
        const leftItems = [];
        const rightPairs = [];
        repCores.forEach((core) => {
          const sh = rng.shuffle(PAT_SHAPES).slice(0, 4);
          const seq = expandCore(core.idx, sh, 6);
          const actStr = expandCore(core.idx, acts, 6).join(" · ");
          leftItems.push({ label: `Shape ${core.code}`, html: patSeqHtml(seq, 17) });
          rightPairs.push({ text: actStr, html: `<span style="font-size:10.5pt;font-weight:700">${actStr}</span>` });
        });
        const s1 = rng.int(2, 3), d1 = 2;
        const s2 = rng.int(1, 2), d2 = 4;
        const b1 = [0, 1, 2, 3].map(i => s1 + i * d1);
        const b2 = [0, 1, 2, 3].map(i => s2 + i * d2);
        leftItems.push({ label: `Blocks ${b1.join(",")}`, html: growingBlocksSvg(b1, { cs: 7.5, cols: 2, labels: false }) });
        rightPairs.push({ text: b1.join(", "), html: `<b>${b1.join(", ")}</b>` });
        leftItems.push({ label: `Blocks ${b2.join(",")}`, html: growingBlocksSvg(b2, { cs: 7.5, cols: 2, labels: false }) });
        rightPairs.push({ text: b2.join(", "), html: `<b>${b2.join(", ")}</b>` });

        const leftHtml = leftItems.map(x => x.html);
        const rightHtml = Array(5);
        rightPairs.forEach((r, lIdx) => { rightHtml[perm[lIdx]] = r.html; });

        // Question 6: write letter translation using A, B, C
        const wCore = rng.pick(REPEAT_CORES.slice(1, 6)); // AAB, ABB, ABC, AABB, ABAC
        const wSh = rng.shuffle(PAT_SHAPES).slice(0, 3);
        const wSeq = expandCore(wCore.idx, wSh, 6);
        const wLetters = expandCore(wCore.idx, ["A", "B", "C"], 6);
        const ansSpaced = wLetters.join(" ");
        const ansCompact = wLetters.join("");
        const ansComma = wLetters.join(", ");
        return {
          id: `pfa1d-L3-${repCores.map(c => c.code).join("")}-${s1}-${s2}-${perm.join("")}-${wCore.code}`,
          leftItems, rightPairs, perm, leftHtml, rightHtml, wCore, wSeq, ansSpaced, ansCompact, ansComma
        };
      })[0];

      p3.leftItems.forEach((x, i) => ctx.rec(3, i + 1, `Match ${x.label}`, `${"ABCDE"[p3.perm[i]]}: ${p3.rightPairs[i].text}`));
      ctx.rec(3, 6, `Translate ${p3.wCore.code} shape pattern to letters (A, B, C)`, p3.ansSpaced);

      const s3 = sheet(G, ctx, 3, "Multi-Form Pattern Transfers", "Patterns · Shapes, Words, Blocks & Letters",
        "Match each pattern on the left to its equivalent pattern on the right, then write #6 in letters.",
        key => `<div style="display:flex;flex-direction:column;gap:8px;flex:1">` +
          match(key, p3.leftHtml, p3.rightHtml, p3.perm) +
          `<div class="vitem" style="flex:0 0 auto"><div class="qhead"><span class="qn">6)</span><span>Translate this shape pattern into <b>A, B, C</b> letters (6 letters): &nbsp; ${patSeqHtml(p3.wSeq, 18)}</span></div><div class="qbody" style="margin-top:4px"><div class="qrow">Letters: ${inp(key, `${p3.ansSpaced}||${p3.ansCompact}||${p3.ansComma}`, { disp: p3.ansSpaced, size: 14, ph: "e.g. A B A B A B" })}</div></div></div>` +
          `</div>`,
        `Use <b>A</b> for the 1st new shape, <b>B</b> for the 2nd new shape, and <b>C</b> for the 3rd new shape.`
      );

      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // ============================================================================
  // 2.PFA.1 — Repeating & Increasing Patterns Mixed Review (Parent: 2.PFA.1.a–d)
  // ============================================================================
  register({
    code: "2.PFA.1",
    strand: "PFA",
    title: "Repeating & Increasing Patterns",
    parent: ["2.PFA.1.a", "2.PFA.1.b", "2.PFA.1.c", "2.PFA.1.d"],
    levels: ["Patterns Foundations", "Mixed Patterns & Matching", "Patterns Mastery Challenge"],
    build(ctx) {
      // ---- Level 1: 4 cells covering a, b, c, d
      const p1 = ctx.gen(1, (rng) => {
        const coreA = rng.pick(REPEAT_CORES.slice(0, 4));
        const shA = rng.shuffle(PAT_SHAPES).slice(0, 3);
        const seqA = expandCore(coreA.idx, shA, 6);
        const chCoreA = buildChoice(rng, coreA.code, ["AB", "AAB", "ABB", "ABC"]);

        const stepB = rng.pick([2, 5, 10]);
        const startB = rng.int(2, 20);
        const seqB = [0, 1, 2, 3].map(i => startB + i * stepB);
        const nextB = [startB + 4 * stepB, startB + 5 * stepB];

        const stepC = rng.pick([2, 3, 4, 5]);
        const startC = rng.int(1, 15);
        const seqC = [0, 1, 2, 3, 4].map(i => startC + i * stepC);

        const coreD = rng.pick(REPEAT_CORES.slice(0, 4).filter(c => c.code !== coreA.code));
        const shD = rng.shuffle(PAT_SHAPES).slice(0, 3);
        const seqD = expandCore(coreD.idx, shD, 6);
        const goodLet = coreCodeToLetters(coreD.idx, ["A", "B", "C"], 6);
        const badLets = REPEAT_CORES.slice(0, 4).filter(c => c.code !== coreD.code).slice(0, 2).map(c => coreCodeToLetters(c.idx, ["A", "B", "C"], 6));
        const chD = buildChoice(rng, goodLet, badLets);

        return {
          id: `pfa1-L1-${coreA.code}-${startB}-${stepB}-${startC}-${stepC}-${coreD.code}`,
          coreA, seqA, chCoreA, seqB, stepB, nextB, startC, stepC, seqC, coreD, seqD, goodLet, chD
        };
      })[0];

      ctx.rec(1, 1, `Identify pattern (${p1.coreA.code})`, `Repeating; Core=${p1.coreA.code}`);
      ctx.rec(1, 2, `Extend ${p1.seqB.join(", ")} (+${p1.stepB})`, p1.nextB.join(", "));
      ctx.rec(1, 3, `Create pattern: Start ${p1.startC}, add ${p1.stepC}`, p1.seqC.join(", "));
      ctx.rec(1, 4, `Transfer ${p1.coreD.code} shapes to letters`, p1.goodLet);

      const s1 = sheet(G, ctx, 1, "Repeating & Increasing Patterns", "Describe · Extend · Create · Transfer",
        "Complete all four pattern tasks: identify, extend, create, and transfer.",
        key => grid([
          qcell(1, `<b>Identify & Describe:</b>`,
            patSeqHtml(p1.seqA, 20) +
            `<div class="qrow" style="margin-top:4px">${choice(key, ["Repeating", "Increasing"], 0)}</div>` +
            `<div class="qrow"><span class="small">Core:</span> ${choice(key, p1.chCoreA.opts, p1.chCoreA.idx)}</div>`
          ),
          qcell(2, `<b>Extend the Pattern:</b>`,
            `<div class="qrow" style="font-size:14pt;font-weight:700">${p1.seqB.join(", ")}, ${inp(key, p1.nextB[0], { size: 3 })}, ${inp(key, p1.nextB[1], { size: 3 })}</div>` +
            `<div class="qrow" style="margin-top:4px">Rule: Add ${inp(key, `${p1.stepB}||+${p1.stepB}`, { disp: String(p1.stepB), size: 3 })}</div>`
          ),
          qcell(3, `<b>Create from a Rule:</b> Start at <b>${p1.startC}</b>, <b>add ${p1.stepC}</b>:`,
            `<div class="qrow" style="font-size:13.5pt;font-weight:700">${p1.seqC[0]}, ${inp(key, p1.seqC[1], { size: 3 })}, ${inp(key, p1.seqC[2], { size: 3 })}, ${inp(key, p1.seqC[3], { size: 3 })}, ${inp(key, p1.seqC[4], { size: 3 })}</div>`
          ),
          qcell(4, `<b>Transfer to Letters:</b> Which matches?`,
            patSeqHtml(p1.seqD, 20) +
            `<div class="qrow" style="margin-top:5px">${choice(key, p1.chD.opts, p1.chD.idx)}</div>`
          )
        ], 2),
        `Patterns can <b>repeat</b> a core (A B A B) or <b>increase</b> by adding (+3: 5, 8, 11, 14).`
      );

      // ---- Level 2: 3 vitems (a, b, c) + 3-row match() (d)
      const p2 = ctx.gen(1, (rng) => {
        const sA = rng.int(1, 3), dA = rng.pick([2, 3]);
        const blkA = [0, 1, 2, 3].map(i => sA + i * dA);
        const step5A = sA + 4 * dA;

        const stepB = rng.pick([4, 6, 7, 8]);
        const startB = rng.int(8, 35);
        const seqB = [0, 1, 2, 3].map(i => startB + i * stepB);
        const nextB = [4, 5].map(i => startB + i * stepB);

        const stepC = rng.pick([3, 5, 6, 9]);
        const startC = rng.int(5, 30);
        const seqC = [0, 1, 2, 3, 4].map(i => startC + i * stepC);

        const mCores = rng.shuffle(REPEAT_CORES.slice(1, 6)).slice(0, 3);
        const perm = makeMatchPerm(rng, 3);
        const leftHtml = [], rightHtml = Array(3), rightTxt = [];
        mCores.forEach((core, idx) => {
          const sh = rng.shuffle(PAT_SHAPES).slice(0, 3);
          leftHtml.push(patSeqHtml(expandCore(core.idx, sh, 6), 18));
          const letStr = coreCodeToLetters(core.idx, ["A", "B", "C"], 6);
          rightHtml[perm[idx]] = `<b>${letStr}</b>`;
          rightTxt.push(letStr);
        });
        return {
          id: `pfa1-L2-${sA}-${dA}-${startB}-${stepB}-${startC}-${stepC}-${mCores.map(c => c.code).join("")}`,
          blkA, dA, step5A, seqB, stepB, nextB, startC, stepC, seqC, mCores, perm, leftHtml, rightHtml, rightTxt
        };
      })[0];

      ctx.rec(2, 1, `Growing blocks ${p2.blkA.join(", ")}`, `Add ${p2.dA}; Step 5=${p2.step5A}`);
      ctx.rec(2, 2, `Extend ${p2.seqB.join(", ")} (+${p2.stepB})`, p2.nextB.join(", "));
      ctx.rec(2, 3, `Create: Start ${p2.startC}, add ${p2.stepC}`, p2.seqC.join(", "));
      ctx.rec(2, 4, `Match 3 shape patterns to letter patterns`, p2.mCores.map((c, i) => `${i + 1}→${"ABC"[p2.perm[i]]} (${p2.rightTxt[i]})`).join("; "));

      const s2 = sheet(G, ctx, 2, "Patterns Practice: All Four Skills", "Describe · Extend · Create · Transfer",
        "Describe, extend, and create each pattern in #1–3, then connect the matching patterns in #4.",
        key => `<div style="display:flex;flex-direction:column;gap:7px;flex:1">` +
          `<div class="vitem" style="flex:0 0 auto"><div class="qhead"><span class="qn">1)</span><span><b>Describe &amp; Extend Blocks:</b></span></div><div class="qbody" style="margin-top:3px"><div class="qrow">${growingBlocksSvg(p2.blkA, { cs: 9, cols: 2 })} &nbsp; Rule: Add ${inp(key, `${p2.dA}||+${p2.dA}`, { disp: String(p2.dA), size: 3 })} &nbsp; Step 5: ${inp(key, p2.step5A, { size: 3 })}</div></div></div>` +
          `<div class="vitem" style="flex:0 0 auto"><div class="qhead"><span class="qn">2)</span><span><b>Extend Number Pattern:</b></span></div><div class="qbody" style="margin-top:3px"><div class="qrow" style="font-size:13.5pt;font-weight:700">${p2.seqB.join(", ")}, ${inp(key, p2.nextB[0], { size: 3 })}, ${inp(key, p2.nextB[1], { size: 3 })}</div></div></div>` +
          `<div class="vitem" style="flex:0 0 auto"><div class="qhead"><span class="qn">3)</span><span><b>Create from Rule:</b> Start at <b>${p2.startC}</b> and <b>add ${p2.stepC}</b> each time:</span></div><div class="qbody" style="margin-top:3px"><div class="qrow" style="font-size:13.5pt;font-weight:700">${p2.seqC[0]}, ${inp(key, p2.seqC[1], { size: 3 })}, ${inp(key, p2.seqC[2], { size: 3 })}, ${inp(key, p2.seqC[3], { size: 3 })}, ${inp(key, p2.seqC[4], { size: 3 })}</div></div></div>` +
          `<div class="vitem" style="flex:1"><div class="qhead"><span class="qn">4)</span><span><b>Transfer Patterns:</b> Connect each shape pattern to its matching letter pattern:</span></div>${match(key, p2.leftHtml, p2.rightHtml, p2.perm)}</div>` +
          `</div>`,
        `Check whether a pattern repeats a core or grows by addition, then apply the exact rule!`
      );

      // ---- Level 3: 3 challenging vitems (missing term, growing-step, 10th shape) + 3-row multi-form match()
      const p3 = ctx.gen(1, (rng) => {
        const step1 = rng.pick([7, 8, 9, 11, 12]);
        const start1 = rng.int(10, 40);
        const t1 = [0, 1, 2, 3, 4, 5].map(i => start1 + i * step1);

        const start2 = rng.int(2, 10), d0 = rng.pick([1, 2]);
        const t2 = [start2];
        for (let i = 0; i < 4; i++) t2.push(t2[i] + d0 + i);

        const core3 = rng.pick(REPEAT_CORES.slice(4, 9));
        const sh3 = rng.shuffle(PAT_SHAPES).slice(0, 4);
        const seq3 = expandCore(core3.idx, sh3, 8);
        const pos3 = rng.pick([10, 11, 12]);
        const ans3 = sh3[core3.idx[(pos3 - 1) % core3.idx.length]];
        const ch3 = buildChoice(rng, `${patIconSvg(ans3, 16)} ${ans3.name}`, [...new Set(core3.idx)].map(ix => sh3[ix]).filter(s => s.key !== ans3.key).map(s => `${patIconSvg(s, 16)} ${s.name}`));

        const mCores = rng.shuffle(REPEAT_CORES.slice(4, 9)).slice(0, 2);
        const acts = rng.pick(ACTION_SETS);
        const perm = makeMatchPerm(rng, 3);
        const leftHtml = [], rightHtml = Array(3), rightTxt = [];
        mCores.forEach((core, idx) => {
          const sh = rng.shuffle(PAT_SHAPES).slice(0, 4);
          leftHtml.push(patSeqHtml(expandCore(core.idx, sh, 6), 17));
          const aStr = expandCore(core.idx, acts, 6).join(" · ");
          rightHtml[perm[idx]] = `<span style="font-size:10.5pt;font-weight:700">${aStr}</span>`;
          rightTxt.push(aStr);
        });
        const bs = rng.int(1, 2), bd = 3;
        const bSeq = [0, 1, 2, 3].map(i => bs + i * bd);
        leftHtml.push(growingBlocksSvg(bSeq, { cs: 7.5, cols: 2, labels: false }));
        rightHtml[perm[2]] = `<b>${bSeq.join(", ")}</b> (+${bd})`;
        rightTxt.push(bSeq.join(", "));

        return {
          id: `pfa1-L3-${start1}-${step1}-${start2}-${d0}-${core3.code}-${pos3}-${perm.join("")}`,
          t1, step1, t2, d0, seq3, pos3, ans3, ch3, perm, leftHtml, rightHtml, rightTxt
        };
      })[0];

      ctx.rec(3, 1, `Missing terms (+${p3.step1})`, `${p3.t1[2]}, ${p3.t1[5]}`);
      ctx.rec(3, 2, `Growing-step build (+${p3.d0}, +${p3.d0 + 1}...)`, p3.t2.join(", "));
      ctx.rec(3, 3, `Find ${p3.pos3}th shape`, p3.ans3.name);
      ctx.rec(3, 4, `Transfer 3 patterns (shapes & blocks)`, [0, 1, 2].map(i => `${i + 1}→${"ABC"[p3.perm[i]]} (${p3.rightTxt[i]})`).join("; "));

      const s3 = sheet(G, ctx, 3, "Patterns Mastery Challenge", "Missing Terms · Growing Steps · Transfers",
        "Solve the missing-term and growing-step patterns, predict the position, and match equivalent forms.",
        key => `<div style="display:flex;flex-direction:column;gap:7px;flex:1">` +
          `<div class="vitem" style="flex:0 0 auto"><div class="qhead"><span class="qn">1)</span><span><b>Find Missing Numbers &amp; Rule:</b></span></div><div class="qbody" style="margin-top:3px"><div class="qrow" style="font-size:13pt;font-weight:700">${p3.t1[0]}, ${p3.t1[1]}, ${inp(key, p3.t1[2], { size: 3 })}, ${p3.t1[3]}, ${p3.t1[4]}, ${inp(key, p3.t1[5], { size: 3 })} &nbsp; <span class="small">Rule: +</span>${inp(key, `${p3.step1}||+${p3.step1}`, { disp: String(p3.step1), size: 3 })}</div></div></div>` +
          `<div class="vitem" style="flex:0 0 auto"><div class="qhead"><span class="qn">2)</span><span><b>Create Growing-Step Pattern:</b> Start at <b>${p3.t2[0]}</b>, add <b>+${p3.d0}, +${p3.d0 + 1}, +${p3.d0 + 2}, +${p3.d0 + 3}</b>:</span></div><div class="qbody" style="margin-top:3px"><div class="qrow" style="font-size:13pt;font-weight:700">${p3.t2[0]}, ${inp(key, p3.t2[1], { size: 3 })}, ${inp(key, p3.t2[2], { size: 3 })}, ${inp(key, p3.t2[3], { size: 3 })}, ${inp(key, p3.t2[4], { size: 3 })}</div></div></div>` +
          `<div class="vitem" style="flex:0 0 auto"><div class="qhead"><span class="qn">3)</span><span><b>Predict Position:</b> ${patSeqHtml(p3.seq3, 18)} &nbsp; What is the <b>${p3.pos3}th</b> shape?</span></div><div class="qbody" style="margin-top:3px">${choice(key, p3.ch3.opts, p3.ch3.idx)}</div></div>` +
          `<div class="vitem" style="flex:1"><div class="qhead"><span class="qn">4)</span><span><b>Transfer Patterns:</b> Connect each visual pattern to its matching word or number pattern:</span></div>${match(key, p3.leftHtml, p3.rightHtml, p3.perm)}</div>` +
          `</div>`,
        `Look closely at the jumps between numbers and the exact core length before predicting or matching!`
      );

      return { 1: s1, 2: s2, 3: s3 };
    }
  });
})();
