/* Grade 1 Virginia 2023 SOL — Probability & Statistics (PS) and Patterns, Functions & Algebra (PFA)
 * Implements all 13 codes:
 *   PS (8):  1.PS.1, 1.PS.1.a, 1.PS.1.b, 1.PS.1.c, 1.PS.1.d, 1.PS.1.e, 1.PS.1.f, 1.PS.1.g
 *   PFA (5): 1.PFA.1, 1.PFA.1.a, 1.PFA.1.b, 1.PFA.1.c, 1.PFA.1.d
 */
(() => {
  "use strict";

  const G = 1;

  // ================================================================ Shared Helpers & Visual Builders

  const ATTR_SHAPES = [
    { key: "circle", label: "Circle", plural: "Circles" },
    { key: "square", label: "Square", plural: "Squares" },
    { key: "triangle", label: "Triangle", plural: "Triangles" },
    { key: "star", label: "Star", plural: "Stars" },
    { key: "diamond", label: "Diamond", plural: "Diamonds" }
  ];

  const ATTR_COLORS = [
    { key: "red", label: "Red", fill: "#f87171", stroke: "#991b1b" },
    { key: "blue", label: "Blue", fill: "#60a5fa", stroke: "#1e40af" },
    { key: "yellow", label: "Yellow", fill: "#fde047", stroke: "#854d0e" },
    { key: "green", label: "Green", fill: "#4ade80", stroke: "#166534" },
    { key: "purple", label: "Purple", fill: "#c084fc", stroke: "#6b21a8" }
  ];

  const ATTR_SIZES = [
    { key: "big", label: "Big", r: 11.5 },
    { key: "small", label: "Small", r: 6 }
  ];

  const SHAPE_MAP = Object.fromEntries(ATTR_SHAPES.map(s => [s.key, s]));
  const COLOR_MAP = Object.fromEntries(ATTR_COLORS.map(c => [c.key, c]));
  const SIZE_MAP = Object.fromEntries(ATTR_SIZES.map(s => [s.key, s]));

  function drawTokenPrimitive(shapeKey, colorKey, cx, cy, r) {
    const col = COLOR_MAP[colorKey] || ATTR_COLORS[0];
    const fill = col.fill, stroke = col.stroke;
    if (shapeKey === "circle") {
      return `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r.toFixed(1)}" fill="${fill}" stroke="${stroke}" stroke-width="1.4"/>`;
    }
    if (shapeKey === "square") {
      const s = r * 1.72;
      return `<rect x="${(cx - s / 2).toFixed(1)}" y="${(cy - s / 2).toFixed(1)}" width="${s.toFixed(1)}" height="${s.toFixed(1)}" rx="1.5" fill="${fill}" stroke="${stroke}" stroke-width="1.4"/>`;
    }
    if (shapeKey === "triangle") {
      const p1 = `${cx.toFixed(1)},${(cy - r * 1.05).toFixed(1)}`;
      const p2 = `${(cx + r * 1.02).toFixed(1)},${(cy + r * 0.88).toFixed(1)}`;
      const p3 = `${(cx - r * 1.02).toFixed(1)},${(cy + r * 0.88).toFixed(1)}`;
      return `<polygon points="${p1} ${p2} ${p3}" fill="${fill}" stroke="${stroke}" stroke-width="1.4" stroke-linejoin="round"/>`;
    }
    if (shapeKey === "diamond") {
      const p1 = `${cx.toFixed(1)},${(cy - r * 1.1).toFixed(1)}`;
      const p2 = `${(cx + r * 0.88).toFixed(1)},${cy.toFixed(1)}`;
      const p3 = `${cx.toFixed(1)},${(cy + r * 1.1).toFixed(1)}`;
      const p4 = `${(cx - r * 0.88).toFixed(1)},${cy.toFixed(1)}`;
      return `<polygon points="${p1} ${p2} ${p3} ${p4}" fill="${fill}" stroke="${stroke}" stroke-width="1.4" stroke-linejoin="round"/>`;
    }
    // 5-point star
    const pts = [];
    for (let i = 0; i < 10; i++) {
      const ang = -Math.PI / 2 + (i * Math.PI) / 5;
      const rad = i % 2 === 0 ? r * 1.15 : r * 0.5;
      pts.push(`${(cx + rad * Math.cos(ang)).toFixed(1)},${(cy + rad * Math.sin(ang)).toFixed(1)}`);
    }
    return `<polygon points="${pts.join(" ")}" fill="${fill}" stroke="${stroke}" stroke-width="1.3" stroke-linejoin="round"/>`;
  }

  function tokenInlineSvg(tok, sz = 22) {
    const r = tok.size === "small" ? sz * 0.24 : tok.size === "big" ? sz * 0.42 : sz * 0.36;
    const c = sz / 2;
    return `<svg width="${sz}" height="${sz}" viewBox="0 0 ${sz} ${sz}" style="vertical-align:middle" xmlns="http://www.w3.org/2000/svg">${drawTokenPrimitive(tok.shape, tok.color, c, c, r)}</svg>`;
  }

  function tokenLabel(tok, includeSize = false) {
    const c = COLOR_MAP[tok.color].label;
    const s = SHAPE_MAP[tok.shape].label;
    if (includeSize && tok.size) return `${SIZE_MAP[tok.size].label} ${c} ${s}`;
    return `${c} ${s}`;
  }

  function attrGroupSvg(objs, opts = {}) {
    const cols = opts.cols || Math.min(5, Math.max(3, objs.length));
    const cellW = opts.cellW || 30;
    const cellH = opts.cellH || 28;
    const title = opts.title || "";
    const topPad = title ? 18 : 6;
    const rows = Math.ceil(objs.length / cols);
    const W = cols * cellW + 14;
    const Hh = topPad + rows * cellH + 6;
    const bg = opts.bg || "#f8fafc";
    const border = opts.border || "#94a3b8";
    const parts = [
      `<rect x="1.5" y="1.5" width="${W - 3}" height="${Hh - 3}" rx="6" fill="${bg}" stroke="${border}" stroke-width="1.3"/>`
    ];
    if (title) {
      parts.push(`<text x="${(W / 2).toFixed(1)}" y="13.5" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e293b">${title}</text>`);
    }
    objs.forEach((o, i) => {
      const rIdx = Math.floor(i / cols), cIdx = i % cols;
      const cx = 7 + cIdx * cellW + cellW / 2;
      const cy = topPad + rIdx * cellH + cellH / 2;
      const rad = o.size ? SIZE_MAP[o.size].r : 9.2;
      parts.push(drawTokenPrimitive(o.shape, o.color, cx, cy, rad));
    });
    return `<span class="svgwrap"><svg width="${W}" height="${Hh}" viewBox="0 0 ${W} ${Hh}" xmlns="http://www.w3.org/2000/svg" font-family="AH,Arial">${parts.join("")}</svg></span>`;
  }

  function tallySvg(n, opts = {}) {
    const h = opts.h || 20;
    const color = opts.color || INK;
    const groups = Math.floor(n / 5);
    const rem = n % 5;
    const barGap = 4.6;
    const grpW = 3 * barGap + 4;
    const grpGap = 9;
    const parts = [];
    let x = 5;
    const yTop = 3, yBot = h - 3;
    for (let g = 0; g < groups; g++) {
      for (let b = 0; b < 4; b++) {
        const bx = x + b * barGap;
        parts.push(`<line x1="${bx.toFixed(1)}" y1="${yTop}" x2="${bx.toFixed(1)}" y2="${yBot}" stroke="${color}" stroke-width="1.8" stroke-linecap="round"/>`);
      }
      parts.push(`<line x1="${(x - 2.2).toFixed(1)}" y1="${(yBot - 2).toFixed(1)}" x2="${(x + 3 * barGap + 2.2).toFixed(1)}" y2="${(yTop + 2).toFixed(1)}" stroke="${color}" stroke-width="1.9" stroke-linecap="round"/>`);
      x += grpW + grpGap;
    }
    for (let b = 0; b < rem; b++) {
      const bx = x + b * barGap;
      parts.push(`<line x1="${bx.toFixed(1)}" y1="${yTop}" x2="${bx.toFixed(1)}" y2="${yBot}" stroke="${color}" stroke-width="1.8" stroke-linecap="round"/>`);
    }
    const W = Math.max(24, x + (rem ? (rem - 1) * barGap + 7 : 0));
    return `<span class="svgwrap"><svg width="${W.toFixed(0)}" height="${h}" viewBox="0 0 ${W.toFixed(0)} ${h}" xmlns="http://www.w3.org/2000/svg">${parts.join("")}</svg></span>`;
  }

  function patternStripSvg(tokens, opts = {}) {
    const box = opts.box || 26;
    const gap = opts.gap || 4;
    const key = !!opts.key;
    const blanks = opts.blanks || []; // array of token objects to reveal on key or show "?" on student
    const total = tokens.length + blanks.length;
    const W = total * box + Math.max(0, total - 1) * gap + 8;
    const Hh = box + 8;
    const parts = [];
    tokens.forEach((tok, i) => {
      const x = 4 + i * (box + gap);
      parts.push(`<rect x="${x}" y="4" width="${box}" height="${box}" rx="4" fill="#fff" stroke="#cbd5e1" stroke-width="1"/>`);
      const rad = tok.size === "small" ? box * 0.21 : box * 0.34;
      parts.push(drawTokenPrimitive(tok.shape, tok.color, x + box / 2, 4 + box / 2, rad));
    });
    blanks.forEach((tok, j) => {
      const idx = tokens.length + j;
      const x = 4 + idx * (box + gap);
      if (key && tok) {
        parts.push(`<rect x="${x}" y="4" width="${box}" height="${box}" rx="4" fill="#fef2f2" stroke="${KEYC}" stroke-width="1.5"/>`);
        const rad = tok.size === "small" ? box * 0.21 : box * 0.34;
        parts.push(drawTokenPrimitive(tok.shape, tok.color, x + box / 2, 4 + box / 2, rad));
      } else {
        parts.push(`<rect x="${x}" y="4" width="${box}" height="${box}" rx="4" fill="#fefce8" stroke="#ca8a04" stroke-width="1.4" stroke-dasharray="3,2"/>`);
        parts.push(`<text x="${(x + box / 2).toFixed(1)}" y="${(4 + box / 2 + 5).toFixed(1)}" text-anchor="middle" font-size="13" font-weight="700" fill="#a16207">?</text>`);
      }
    });
    return `<span class="svgwrap"><svg width="${W}" height="${Hh}" viewBox="0 0 ${W} ${Hh}" xmlns="http://www.w3.org/2000/svg" font-family="AH,Arial">${parts.join("")}</svg></span>`;
  }

  function growingBlocksSvg(counts, opts = {}) {
    const unit = opts.unit || 9;
    const gap = opts.gap || 12;
    const fill = opts.fill || "#60a5fa";
    const stroke = opts.stroke || "#1e40af";
    const shape = opts.shape || "square";
    const key = !!opts.key;
    const nextVal = opts.nextVal || 0;
    const showNums = opts.showNums !== false;
    const all = nextVal ? [...counts, nextVal] : counts;
    const maxC = Math.max(...all, 3);
    const colW = Math.max(unit + 4, 18);
    const W = all.length * colW + Math.max(0, all.length - 1) * gap + 16;
    const topPad = 6, botPad = showNums ? 16 : 6;
    const plotH = maxC * unit;
    const Hh = topPad + plotH + botPad;
    const baseY = topPad + plotH;
    const parts = [
      `<line x1="6" y1="${baseY}" x2="${W - 6}" y2="${baseY}" stroke="#64748b" stroke-width="1.2"/>`
    ];
    all.forEach((cnt, idx) => {
      const cx = 8 + idx * (colW + gap) + colW / 2;
      const isNext = nextVal && idx === all.length - 1;
      if (isNext && !key) {
        const bh = Math.max(unit * 2.4, 22);
        parts.push(`<rect x="${(cx - colW / 2 + 1).toFixed(1)}" y="${(baseY - bh).toFixed(1)}" width="${(colW - 2).toFixed(1)}" height="${bh.toFixed(1)}" rx="3" fill="#fefce8" stroke="#ca8a04" stroke-width="1.3" stroke-dasharray="3,2"/>`);
        parts.push(`<text x="${cx.toFixed(1)}" y="${(baseY - bh / 2 + 4).toFixed(1)}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#a16207">?</text>`);
        if (showNums) parts.push(`<text x="${cx.toFixed(1)}" y="${baseY + 12}" text-anchor="middle" font-size="9.5" font-weight="700" fill="#a16207">?</text>`);
      } else {
        const f = isNext ? "#fca5a5" : fill;
        const st = isNext ? KEYC : stroke;
        for (let b = 0; b < cnt; b++) {
          const y = baseY - (b + 1) * unit;
          const cy = y + unit / 2;
          if (shape === "circle") {
            parts.push(`<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${(unit * 0.44).toFixed(1)}" fill="${f}" stroke="${st}" stroke-width="1.1"/>`);
          } else if (shape === "diamond") {
            const r = unit * 0.48;
            parts.push(`<polygon points="${cx.toFixed(1)},${(cy - r).toFixed(1)} ${(cx + r).toFixed(1)},${cy.toFixed(1)} ${cx.toFixed(1)},${(cy + r).toFixed(1)} ${(cx - r).toFixed(1)},${cy.toFixed(1)}" fill="${f}" stroke="${st}" stroke-width="1.1"/>`);
          } else {
            parts.push(`<rect x="${(cx - unit / 2).toFixed(1)}" y="${y.toFixed(1)}" width="${unit}" height="${unit}" fill="${f}" stroke="${st}" stroke-width="1.1"/>`);
          }
        }
        if (showNums) {
          parts.push(`<text x="${cx.toFixed(1)}" y="${baseY + 12}" text-anchor="middle" font-size="9.5" font-weight="700" fill="${isNext ? KEYC : INK}">${cnt}</text>`);
        }
      }
    });
    return `<span class="svgwrap"><svg width="${W}" height="${Hh}" viewBox="0 0 ${W} ${Hh}" xmlns="http://www.w3.org/2000/svg" font-family="AH,Arial">${parts.join("")}</svg></span>`;
  }

  const GROW_SHAPES = ["square", "circle", "diamond"];
  const PATTERN_LETTER_SETS = [
    ["A", "B", "C"], ["X", "Y", "Z"], ["R", "B", "G"], ["M", "N", "P"],
    ["D", "E", "F"], ["H", "J", "K"], ["P", "Q", "R"], ["S", "T", "U"],
    ["C", "D", "E"], ["L", "M", "N"], ["F", "G", "H"], ["W", "X", "Y"],
    ["B", "C", "D"], ["J", "K", "L"], ["K", "L", "M"], ["N", "O", "P"],
    ["T", "U", "V"], ["G", "H", "I"], ["E", "F", "G"], ["V", "W", "X"],
    ["R", "Y", "B"], ["O", "P", "Q"]
  ];
  function tokSig(toks) { return toks.map(t => t.shape[0] + t.color[0]).join(""); }

  function buildMatchData(rng, pairs) {
    const idx = rng.shuffle(pairs.map((_, i) => i));
    const leftHtml = pairs.map(p => p.l);
    const rightHtml = idx.map(i => pairs[i].r);
    const perm = pairs.map((_, lIdx) => idx.indexOf(lIdx));
    const letters = "ABCDEFGH";
    const keyLines = perm.map((rIdx, lIdx) => `${lIdx + 1}→${letters[rIdx]} (${pairs[lIdx].plain})`);
    return { leftHtml, rightHtml, perm, keyLines };
  }

  function makeNumChoices(rng, ans, min = 0, max = 25, k = 4) {
    const set = new Set([ans]);
    const deltas = rng.shuffle([-3, -2, -1, 1, 2, 3, -4, 4, -5, 5]);
    for (const d of deltas) {
      if (set.size >= k) break;
      const cand = ans + d;
      if (cand >= min && cand <= max) set.add(cand);
    }
    let guard = 0;
    while (set.size < k && guard++ < 150) set.add(rng.int(min, max));
    const opts = rng.shuffle([...set]).map(String);
    return { opts, idx: opts.indexOf(String(ans)) };
  }

  // ================================================================ Parametric Survey Bank (PS)
  // 24 kid-friendly topics, each with <= 4 short categories, symbol, good question & non-survey distractors
  const SURVEY_TOPICS = [
    { id: "fruit", title: "Favorite Fruit", q: "What is your favorite fruit?", cats: ["Apple", "Banana", "Grape", "Pear"], sym: "●", bad: ["What color is a banana?", "How many seeds are in one apple?"] },
    { id: "pet", title: "Favorite Pet", q: "Which pet do you like best?", cats: ["Dog", "Cat", "Fish", "Bird"], sym: "★", bad: ["How many legs does a dog have?", "Can a fish swim in water?"] },
    { id: "sport", title: "Favorite Sport", q: "What sport do you like to play?", cats: ["Soccer", "T-Ball", "Swim", "Run"], sym: "●", bad: ["What shape is a soccer ball?", "How many bases are in T-Ball?"] },
    { id: "school", title: "Way to School", q: "How do you get to school?", cats: ["Bus", "Car", "Walk", "Bike"], sym: "▲", bad: ["What color is a school bus?", "How many wheels are on a bike?"] },
    { id: "season", title: "Favorite Season", q: "Which season do you like best?", cats: ["Spring", "Summer", "Fall", "Winter"], sym: "☀", bad: ["How many seasons are in a year?", "Which season comes after summer?"] },
    { id: "color", title: "Favorite Color", q: "What is your favorite color?", cats: ["Red", "Blue", "Green", "Gold"], sym: "■", bad: ["What color is the grass?", "What color do red and yellow make?"] },
    { id: "snack", title: "Class Snack", q: "Which snack do you want today?", cats: ["Apple", "Pretzel", "Cheese", "Berry"], sym: "◆", bad: ["Is a pretzel crunchy?", "How many crackers are in this bag?"] },
    { id: "recess", title: "Recess Game", q: "What game do you like at recess?", cats: ["Tag", "Swings", "Slide", "Jump"], sym: "★", bad: ["Where is the playground located?", "What time does recess start?"] },
    { id: "drink", title: "Lunch Drink", q: "What drink do you pick at lunch?", cats: ["Milk", "Water", "Juice", "Cocoa"], sym: "●", bad: ["Is milk kept in a fridge?", "How many cups are in a pint?"] },
    { id: "bug", title: "Backyard Bugs", q: "Which backyard bug is your favorite?", cats: ["Ant", "Bee", "Beetle", "Moth"], sym: "✿", bad: ["How many legs does an ant have?", "Do bees make honey?"] },
    { id: "weather", title: "Weather Days", q: "What kind of weather do you like best?", cats: ["Sunny", "Rainy", "Snowy", "Windy"], sym: "☀", bad: ["Is snow cold or hot?", "Where does rain fall from?"] },
    { id: "art", title: "Art Supplies", q: "Which art tool do you like using most?", cats: ["Crayon", "Paint", "Clay", "Chalk"], sym: "■", bad: ["How many crayons are in a box of 8?", "Is clay soft when it is wet?"] },
    { id: "book", title: "Storybooks", q: "What kind of book do you like best?", cats: ["Animal", "Space", "Funny", "Fairy"], sym: "★", bad: ["How many pages are in this book?", "Who wrote the book on the desk?"] },
    { id: "icecream", title: "Ice Cream Cone", q: "Which ice cream flavor do you like best?", cats: ["Choco", "Vanilla", "Berry", "Mint"], sym: "♥", bad: ["Does ice cream melt in the sun?", "What color is vanilla ice cream?"] },
    { id: "trip", title: "Field Trip", q: "Where should our class go on a trip?", cats: ["Zoo", "Farm", "Park", "Museum"], sym: "▲", bad: ["How many lions live at the zoo?", "What time does the bus leave?"] },
    { id: "zoo", title: "Zoo Animals", q: "Which zoo animal do you want to see first?", cats: ["Lion", "Bear", "Zebra", "Seal"], sym: "●", bad: ["Does a zebra have stripes?", "How many ears does a bear have?"] },
    { id: "toy", title: "Toy Choice", q: "Which toy do you play with most?", cats: ["Blocks", "Train", "Puzzle", "Truck"], sym: "■", bad: ["How many blocks are in the red bin?", "Is a train longer than a block?"] },
    { id: "music", title: "Music Class", q: "Which instrument do you want to play?", cats: ["Drum", "Bell", "Flute", "Shaker"], sym: "♦", bad: ["How do you play a drum?", "What is a bell made of?"] },
    { id: "veggie", title: "Garden Veggies", q: "Which garden veggie do you like best?", cats: ["Corn", "Peas", "Carrot", "Bean"], sym: "✿", bad: ["What color is a carrot?", "Do peas grow inside pods?"] },
    { id: "hat", title: "Fun Hats", q: "Which hat do you like wearing best?", cats: ["Cap", "Beanie", "Sunhat", "Crown"], sym: "▲", bad: ["Where do you wear a hat?", "How many hats are on the hook?"] },
    { id: "flower", title: "Garden Flowers", q: "Which flower do you want to plant?", cats: ["Rose", "Tulip", "Daisy", "Lily"], sym: "✿", bad: ["Do flowers need sunlight?", "What color are daisy petals?"] },
    { id: "sticker", title: "Sticker Choice", q: "Which sticker do you want on your chart?", cats: ["Star", "Heart", "Rocket", "Puppy"], sym: "★", bad: ["How many points does a star have?", "Is a sticker sticky on the back?"] },
    { id: "bread", title: "Breakfast Food", q: "What breakfast food do you like best?", cats: ["Toast", "Waffle", "Egg", "Oats"], sym: "◆", bad: ["When do you eat breakfast?", "How many eggs are in a dozen?"] },
    { id: "bird", title: "Park Birds", q: "Which bird do you like watching most?", cats: ["Duck", "Robin", "Owl", "Hawk"], sym: "●", bad: ["Do ducks have feathers?", "When do owls stay awake?"] }
  ];

  // Generate valid Grade 1 category counts: k categories (2..4), total <= 25, distinct max & min if requested
  function genSurveyData(rng, k = 3, opts = {}) {
    const topic = opts.topic || rng.pick(SURVEY_TOPICS);
    const cats = topic.cats.slice(0, k);
    const minV = opts.minV !== undefined ? opts.minV : 2;
    const maxV = opts.maxV !== undefined ? opts.maxV : 8;
    const maxTotal = opts.maxTotal || 24;
    const uniqueExtremes = opts.uniqueExtremes !== false;
    for (let tries = 0; tries < 200; tries++) {
      const vals = cats.map(() => rng.int(minV, maxV));
      const sum = vals.reduce((a, b) => a + b, 0);
      if (sum > maxTotal || sum < k * minV + 1) continue;
      if (uniqueExtremes) {
        const mx = Math.max(...vals), mn = Math.min(...vals);
        if (mx === mn) continue;
        if (vals.filter(v => v === mx).length !== 1) continue;
        if (vals.filter(v => v === mn).length !== 1) continue;
      }
      if (opts.allDistinct && new Set(vals).size !== vals.length) continue;
      const mx = Math.max(...vals), mn = Math.min(...vals);
      return {
        topic,
        title: topic.title,
        sym: topic.sym,
        cats,
        vals,
        sum,
        maxVal: mx,
        minVal: mn,
        maxIdx: vals.indexOf(mx),
        minIdx: vals.indexOf(mn)
      };
    }
    const vals = k === 4 ? [3, 6, 4, 2] : k === 3 ? [3, 7, 5] : [4, 7];
    const sum = vals.reduce((a, b) => a + b, 0);
    const mx = Math.max(...vals), mn = Math.min(...vals);
    return { topic, title: topic.title, sym: topic.sym, cats, vals, sum, maxVal: mx, minVal: mn, maxIdx: vals.indexOf(mx), minIdx: vals.indexOf(mn) };
  }

  // Generate pattern sequences
  const PATTERN_CORES = [
    { name: "AB", pattern: [0, 1], letters: ["A", "B"] },
    { name: "AAB", pattern: [0, 0, 1], letters: ["A", "A", "B"] },
    { name: "ABB", pattern: [0, 1, 1], letters: ["A", "B", "B"] },
    { name: "ABC", pattern: [0, 1, 2], letters: ["A", "B", "C"] }
  ];

  function makeDistinctTokens(rng, count, opts = {}) {
    const shapes = rng.shuffle(ATTR_SHAPES).slice(0, count);
    const colors = rng.shuffle(ATTR_COLORS).slice(0, count);
    return range(0, count - 1).map(i => ({
      shape: opts.sameShape ? shapes[0].key : shapes[i].key,
      color: opts.sameColor ? colors[0].key : colors[i].key,
      size: opts.size || "big"
    }));
  }

  function expandCore(core, tokens, totalLen) {
    const out = [];
    for (let i = 0; i < totalLen; i++) {
      out.push(tokens[core.pattern[i % core.pattern.length]]);
    }
    return out;
  }

  function coreLettersStr(core, totalLen) {
    const out = [];
    for (let i = 0; i < totalLen; i++) {
      out.push(core.letters[i % core.letters.length]);
    }
    return out.join(" ");
  }

  // ================================================================ 1.PS.1.a
  // Sort and classify objects by 1 or 2 attributes (shape, size, color)
  register({
    code: "1.PS.1.a",
    strand: "PS",
    title: "Sort & Classify Objects",
    levels: ["Sort by 1 Attribute", "Sort by 2 Attributes", "Classify into Two Groups"],
    build(ctx) {
      // L1: 6 items — Sort & count by 1 attribute (shape or color), 7-9 mixed objects
      const l1 = ctx.gen(6, (rng, i) => {
        const byShape = i % 2 === 0;
        const shapes = rng.shuffle(ATTR_SHAPES).slice(0, 3);
        const colors = rng.shuffle(ATTR_COLORS).slice(0, 3);
        const targetS = shapes[0];
        const targetC = colors[0];
        const targetCount = rng.int(2, 5);
        const otherCount = rng.int(3, 5);
        const objs = [];
        for (let k = 0; k < targetCount; k++) {
          objs.push({
            shape: byShape ? targetS.key : rng.pick(shapes).key,
            color: byShape ? rng.pick(colors).key : targetC.key,
            size: "big"
          });
        }
        for (let k = 0; k < otherCount; k++) {
          objs.push({
            shape: byShape ? rng.pick(shapes.slice(1)).key : rng.pick(shapes).key,
            color: byShape ? rng.pick(colors).key : rng.pick(colors.slice(1)).key,
            size: "big"
          });
        }
        const shuffled = rng.shuffle(objs);
        const label = byShape ? targetS.plural.toLowerCase() : `${targetC.label.toLowerCase()} shapes`;
        return {
          id: `ps1a_1_${byShape ? "s" : "c"}_${targetS.key}_${targetC.key}_${targetCount}_${otherCount}`,
          objs: shuffled,
          byShape,
          label,
          ans: targetCount,
          total: targetCount + otherCount
        };
      });
      l1.forEach((it, idx) => {
        ctx.rec(1, idx + 1, `Count the ${it.label} in the set of ${it.total} objects.`, String(it.ans), `Sort by ${it.byShape ? "shape" : "color"}`);
      });
      const s1 = sheet(G, ctx, 1, "Sort & Classify Objects", "Sort by Shape or Color",
        "Look at each group of shapes. Sort in your mind and count how many match the rule.",
        key => grid(l1.map((it, idx) => qcell(idx + 1,
          `How many <b>${it.label}</b> are in the box?`,
          `${attrGroupSvg(it.objs, { cols: 5, cellW: 32, cellH: 28 })}` +
          `<div class="qrow">Count: ${inp(key, it.ans, { sm: true, size: 3 })} ${it.label}</div>`,
          true)), 2),
        `Count only the matching attribute (all circles, or all blue shapes).`
      );

      // L2: 6 items — Sort by 2 attributes (size + color, size + shape, or color + shape)
      const l2 = ctx.gen(6, (rng, i) => {
        const mode = i % 3; // 0: size+shape, 1: color+shape, 2: size+color
        const shapes = rng.shuffle(ATTR_SHAPES).slice(0, 2);
        const colors = rng.shuffle(ATTR_COLORS).slice(0, 2);
        const szTarget = rng.pick(ATTR_SIZES);
        const szOther = szTarget.key === "big" ? SIZE_MAP.small : SIZE_MAP.big;
        const targetCount = rng.int(2, 4);
        const objs = [];
        let ruleText = "";
        for (let k = 0; k < targetCount; k++) {
          if (mode === 0) objs.push({ shape: shapes[0].key, color: rng.pick(colors).key, size: szTarget.key });
          else if (mode === 1) objs.push({ shape: shapes[0].key, color: colors[0].key, size: rng.pick(ATTR_SIZES).key });
          else objs.push({ shape: rng.pick(shapes).key, color: colors[0].key, size: szTarget.key });
        }
        const distractorCount = rng.int(4, 6);
        for (let k = 0; k < distractorCount; k++) {
          if (mode === 0) {
            const pick = k % 2 === 0
              ? { shape: shapes[0].key, color: rng.pick(colors).key, size: szOther.key }
              : { shape: shapes[1].key, color: rng.pick(colors).key, size: rng.pick(ATTR_SIZES).key };
            objs.push(pick);
          } else if (mode === 1) {
            const pick = k % 2 === 0
              ? { shape: shapes[0].key, color: colors[1].key, size: rng.pick(ATTR_SIZES).key }
              : { shape: shapes[1].key, color: colors[0].key, size: rng.pick(ATTR_SIZES).key };
            objs.push(pick);
          } else {
            const pick = k % 2 === 0
              ? { shape: rng.pick(shapes).key, color: colors[0].key, size: szOther.key }
              : { shape: rng.pick(shapes).key, color: colors[1].key, size: szTarget.key };
            objs.push(pick);
          }
        }
        if (mode === 0) ruleText = `${szTarget.label.toLowerCase()} ${shapes[0].plural.toLowerCase()}`;
        else if (mode === 1) ruleText = `${colors[0].label.toLowerCase()} ${shapes[0].plural.toLowerCase()}`;
        else ruleText = `${szTarget.label.toLowerCase()} ${colors[0].label.toLowerCase()} shapes`;
        return {
          id: `ps1a_2_${mode}_${shapes[0].key}_${colors[0].key}_${szTarget.key}_${targetCount}_${distractorCount}`,
          objs: rng.shuffle(objs),
          ruleText,
          ans: targetCount,
          total: targetCount + distractorCount
        };
      });
      l2.forEach((it, idx) => {
        ctx.rec(2, idx + 1, `Count the ${it.ruleText} in the set of ${it.total} objects.`, String(it.ans), "Sort by 2 attributes");
      });
      const s2 = sheet(G, ctx, 2, "Sort & Classify Objects", "Sort by Two Attributes",
        "Check BOTH attributes (size, color, or shape) to count how many objects belong.",
        key => grid(l2.map((it, idx) => qcell(idx + 1,
          `How many <b>${it.ruleText}</b> are shown?`,
          `${attrGroupSvg(it.objs, { cols: 5, cellW: 32, cellH: 29 })}` +
          `<div class="qrow">Count: ${inp(key, it.ans, { sm: true, size: 3 })}</div>`,
          true)), 2),
        `<b>Big blue shapes</b> must be BOTH big AND blue.`
      );

      // L3: 4 items (2x2 grid) — Classify a full mixed set into two complementary groups & pick which new item belongs
      const l3 = ctx.gen(4, (rng, i) => {
        const byTwo = i >= 2;
        const shapes = rng.shuffle(ATTR_SHAPES).slice(0, 2);
        const colors = rng.shuffle(ATTR_COLORS).slice(0, 2);
        const sz = rng.pick(ATTR_SIZES);
        const szOther = sz.key === "big" ? SIZE_MAP.small : SIZE_MAP.big;
        const inCount = rng.int(3, 5);
        const outCount = rng.int(3, 5);
        const objs = [];
        let binA = "", binB = "", matchTok = null, distractors = [];
        if (!byTwo) {
          binA = `${colors[0].label} Shapes`;
          binB = `Not ${colors[0].label}`;
          for (let k = 0; k < inCount; k++) objs.push({ shape: rng.pick(shapes).key, color: colors[0].key, size: rng.pick(ATTR_SIZES).key });
          for (let k = 0; k < outCount; k++) objs.push({ shape: rng.pick(shapes).key, color: colors[1].key, size: rng.pick(ATTR_SIZES).key });
          matchTok = { shape: shapes[0].key, color: colors[0].key, size: "big" };
          distractors = [
            { shape: shapes[0].key, color: colors[1].key, size: "big" },
            { shape: shapes[1].key, color: colors[1].key, size: "small" }
          ];
        } else {
          binA = `${sz.label} ${shapes[0].plural}`;
          binB = `Other Shapes`;
          for (let k = 0; k < inCount; k++) objs.push({ shape: shapes[0].key, color: rng.pick(colors).key, size: sz.key });
          for (let k = 0; k < outCount; k++) {
            objs.push(k % 2 === 0
              ? { shape: shapes[0].key, color: rng.pick(colors).key, size: szOther.key }
              : { shape: shapes[1].key, color: rng.pick(colors).key, size: sz.key });
          }
          matchTok = { shape: shapes[0].key, color: colors[0].key, size: sz.key };
          distractors = [
            { shape: shapes[0].key, color: colors[0].key, size: szOther.key },
            { shape: shapes[1].key, color: colors[0].key, size: sz.key }
          ];
        }
        const candList = rng.shuffle([{ tok: matchTok, ok: true }, ...distractors.map(t => ({ tok: t, ok: false }))]);
        const okIdx = candList.findIndex(c => c.ok);
        return {
          id: `ps1a_3_${byTwo ? 2 : 1}_${shapes[0].key}_${colors[0].key}_${sz.key}_${inCount}_${outCount}`,
          objs: rng.shuffle(objs),
          binA, binB, inCount, outCount, candList, okIdx,
          matchDesc: tokenLabel(matchTok, true)
        };
      });
      l3.forEach((it, idx) => {
        ctx.rec(3, idx + 1, `Sort into "${it.binA}" vs "${it.binB}", and pick which extra shape belongs in "${it.binA}".`,
          `${it.binA}: ${it.inCount}, ${it.binB}: ${it.outCount}; Fits: ${it.matchDesc}`,
          `Total = ${it.inCount + it.outCount}`);
      });
      const s3 = sheet(G, ctx, 3, "Sort & Classify Objects", "Classify into Two Groups",
        "Sort all objects into the two groups, then choose the new object that belongs in Group 1.",
        key => grid(l3.map((it, idx) => qcell(idx + 1,
          `Sort the set and check which new shape fits <b>${it.binA}</b>:`,
          `${attrGroupSvg(it.objs, { cols: 5, cellW: 31, cellH: 28 })}` +
          `<table class="dtab" style="width:94%"><tr><th>${it.binA}</th><th>${it.binB}</th></tr>` +
          `<tr><td>${inp(key, it.inCount, { sm: true, size: 2 })}</td><td>${inp(key, it.outCount, { sm: true, size: 2 })}</td></tr></table>` +
          `<div class="small" style="color:#111">Which shape belongs in <b>${it.binA}</b>?</div>` +
          choice(key, it.candList.map(c => tokenInlineSvg(c.tok, 24)), it.okIdx),
          true)), 2),
        `Count objects in each group so the two counts add up to the whole set.`
      );

      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // ================================================================ 1.PS.1.b
  // Describe and label the sorting rule of a sorted set
  register({
    code: "1.PS.1.b",
    strand: "PS",
    title: "Describe Sorting Rules",
    levels: ["Name the Sorting Attribute", "Label a Sorted Group", "Match Sorted Sets to Rules"],
    build(ctx) {
      // L1: 6 items — Two sorted groups (Group A & Group B) -> choose Shape, Color, or Size
      const l1 = ctx.gen(6, (rng, i) => {
        const attrIdx = i % 3; // 0: Shape, 1: Color, 2: Size
        const shapes = rng.shuffle(ATTR_SHAPES).slice(0, 3);
        const colors = rng.shuffle(ATTR_COLORS).slice(0, 3);
        let grpA = [], grpB = [], rule = "";
        if (attrIdx === 0) {
          rule = "Shape";
          grpA = range(0, 2).map(k => ({ shape: shapes[0].key, color: colors[k].key, size: "big" }));
          grpB = range(0, 2).map(k => ({ shape: shapes[1].key, color: colors[k].key, size: "big" }));
        } else if (attrIdx === 1) {
          rule = "Color";
          grpA = range(0, 2).map(k => ({ shape: shapes[k].key, color: colors[0].key, size: "big" }));
          grpB = range(0, 2).map(k => ({ shape: shapes[k].key, color: colors[1].key, size: "big" }));
        } else {
          rule = "Size";
          grpA = range(0, 2).map(k => ({ shape: shapes[k].key, color: colors[k].key, size: "big" }));
          grpB = range(0, 2).map(k => ({ shape: shapes[k].key, color: colors[k].key, size: "small" }));
        }
        return {
          id: `ps1b_1_${rule}_${shapes[0].key}_${shapes[1].key}_${colors[0].key}_${colors[1].key}`,
          grpA, grpB, rule, ansIdx: attrIdx
        };
      });
      l1.forEach((it, idx) => {
        ctx.rec(1, idx + 1, `How were Group A and Group B sorted? (Shape, Color, or Size)`, `Sorted by ${it.rule}`, it.rule);
      });
      const s1 = sheet(G, ctx, 1, "Describe Sorting Rules", "Shape, Color, or Size?",
        "Look at Group A and Group B. Choose the attribute used to sort the objects.",
        key => grid(l1.map((it, idx) => qcell(idx + 1,
          `How were these objects sorted?`,
          `<div class="qrow" style="justify-content:center">${attrGroupSvg(it.grpA, { cols: 3, cellW: 28, cellH: 26, title: "Group A" })}${attrGroupSvg(it.grpB, { cols: 3, cellW: 28, cellH: 26, title: "Group B" })}</div>` +
          choice(key, ["Shape", "Color", "Size"], it.ansIdx),
          true)), 2),
        `If Group A is all red and Group B is all blue, the rule is <b>Color</b>.`
      );

      // L2: 6 items — Given 1 sorted box of 4 objects sharing 2 attributes, pick the exact group label
      const l2 = ctx.gen(6, (rng, i) => {
        const mode = i % 3; // 0: color+shape, 1: size+color, 2: size+shape
        const shapes = rng.shuffle(ATTR_SHAPES).slice(0, 3);
        const colors = rng.shuffle(ATTR_COLORS).slice(0, 3);
        const sz = rng.pick(ATTR_SIZES);
        const szOther = sz.key === "big" ? SIZE_MAP.small : SIZE_MAP.big;
        let objs = [], rightLabel = "", distractors = [];
        if (mode === 0) {
          objs = [
            { shape: shapes[0].key, color: colors[0].key, size: "big" },
            { shape: shapes[0].key, color: colors[0].key, size: "small" },
            { shape: shapes[0].key, color: colors[0].key, size: "big" },
            { shape: shapes[0].key, color: colors[0].key, size: "small" }
          ];
          rightLabel = `${colors[0].label} ${shapes[0].plural}`;
          distractors = [`${colors[1].label} ${shapes[0].plural}`, `${colors[0].label} ${shapes[1].plural}`, `Big ${shapes[0].plural}`];
        } else if (mode === 1) {
          objs = range(0, 3).map(k => ({ shape: shapes[k % 3].key, color: colors[0].key, size: sz.key }));
          rightLabel = `${sz.label} ${colors[0].label} Shapes`;
          distractors = [`${szOther.label} ${colors[0].label} Shapes`, `${sz.label} ${colors[1].label} Shapes`, `${colors[0].label} ${shapes[0].plural}`];
        } else {
          objs = range(0, 3).map(k => ({ shape: shapes[0].key, color: colors[k % 3].key, size: sz.key }));
          rightLabel = `${sz.label} ${shapes[0].plural}`;
          distractors = [`${szOther.label} ${shapes[0].plural}`, `${sz.label} ${shapes[1].plural}`, `${colors[0].label} ${shapes[0].plural}`];
        }
        const opts = rng.shuffle([rightLabel, ...distractors.slice(0, 2)]);
        return {
          id: `ps1b_2_${mode}_${shapes.map(s => s.key[0]).join("")}_${colors.map(c => c.key[0]).join("")}_${sz.key}`,
          objs, rightLabel, opts, ansIdx: opts.indexOf(rightLabel)
        };
      });
      l2.forEach((it, idx) => {
        ctx.rec(2, idx + 1, `Choose the best label for the sorted group.`, it.rightLabel, "2-attribute label");
      });
      const s2 = sheet(G, ctx, 2, "Describe Sorting Rules", "Label the Sorted Group",
        "Look at what all the objects in the box have in common. Choose the best label for the group.",
        key => grid(l2.map((it, idx) => qcell(idx + 1,
          `What is the best label for this group?`,
          `${attrGroupSvg(it.objs, { cols: 4, cellW: 32, cellH: 28, title: "Sorted Set" })}` +
          choice(key, it.opts, it.ansIdx),
          true)), 2),
        `Look at size, color, AND shape to find what EVERY object shares.`
      );

      // L3: 5-pair match() connecting 5 sorted visual sets to their exact 2-attribute rules
      const l3Pack = ctx.gen(1, rng => {
        const sh = rng.shuffle(ATTR_SHAPES);
        const co = rng.shuffle(ATTR_COLORS);
        const specs = [
          {
            label: `Big ${co[0].label} Shapes`,
            objs: [0, 1, 2].map(k => ({ shape: sh[k].key, color: co[0].key, size: "big" }))
          },
          {
            label: `Small ${sh[0].plural}`,
            objs: [0, 1, 2].map(k => ({ shape: sh[0].key, color: co[(k + 1) % 5].key, size: "small" }))
          },
          {
            label: `${co[1].label} ${sh[1].plural}`,
            objs: [
              { shape: sh[1].key, color: co[1].key, size: "big" },
              { shape: sh[1].key, color: co[1].key, size: "small" },
              { shape: sh[1].key, color: co[1].key, size: "big" }
            ]
          },
          {
            label: `Small ${co[2].label} Shapes`,
            objs: [2, 3, 4].map(k => ({ shape: sh[k].key, color: co[2].key, size: "small" }))
          },
          {
            label: `Big ${sh[3].plural}`,
            objs: [2, 3, 4].map(k => ({ shape: sh[3].key, color: co[k].key, size: "big" }))
          }
        ];
        const pairs = specs.map(sp => ({
          l: attrGroupSvg(sp.objs, { cols: 3, cellW: 26, cellH: 26 }),
          r: `<b>${sp.label}</b>`,
          plain: sp.label
        }));
        const m = buildMatchData(rng, pairs);
        return { id: `ps1b_3_${sh.map(x => x.key[0]).join("")}_${co.map(x => x.key[0]).join("")}`, m };
      })[0];
      l3Pack.m.keyLines.forEach((line, idx) => {
        ctx.rec(3, idx + 1, `Match sorted set #${idx + 1} to its sorting rule.`, line, "2-attribute sorting rule");
      });
      const s3 = sheet(G, ctx, 3, "Describe Sorting Rules", "Match Sets to Rules",
        "Click a sorted set on the left and connect it to the matching sorting rule on the right.",
        key => match(key, l3Pack.m.leftHtml, l3Pack.m.rightHtml, l3Pack.m.perm),
        `Check which two attributes (size, color, or shape) stay the same in every item of the set.`
      );

      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // ================================================================ 1.PS.1.c
  // Pose questions requiring data collection (<= 4 categories)
  register({
    code: "1.PS.1.c",
    strand: "PS",
    title: "Pose Survey Questions",
    levels: ["Good Survey Questions", "Match Questions to Categories", "Plan a Class Survey"],
    build(ctx) {
      // L1: 6 items — Choose the good survey question (asks people & collects data) vs single-fact questions
      const l1 = ctx.gen(6, rng => {
        const topic = rng.pick(SURVEY_TOPICS);
        const name = rng.pick(NAMES);
        const bad1 = topic.bad[0];
        const bad2 = topic.bad[1];
        const opts = rng.shuffle([topic.q, bad1, bad2]);
        return {
          id: `ps1c_1_${topic.id}_${name}`,
          topic, name, opts, ansIdx: opts.indexOf(topic.q)
        };
      });
      l1.forEach((it, idx) => {
        ctx.rec(1, idx + 1, `${it.name} wants to make a class graph about "${it.topic.title}". Pick the best survey question.`,
          it.topic.q, "Needs data from classmates");
      });
      const s1 = sheet(G, ctx, 1, "Pose Survey Questions", "Pick a Good Survey Question",
        "A good survey question can be asked to many people and has different answers to count. Choose the best survey question for each topic.",
        key => grid(l1.map((it, idx) => qcell(idx + 1,
          `${it.name} wants to make a graph about <b>${it.topic.title}</b>. Which question should ${it.name} ask?`,
          choice(key, it.opts, it.ansIdx),
          false)), 2),
        `Good survey question: <i>"What is your favorite pet?"</i> (has different answers to collect).`
      );

      // L2: 5-pair match() — Connect 5 survey questions to their <= 4 answer categories
      const l2Pack = ctx.gen(1, rng => {
        const chosen = rng.shuffle(SURVEY_TOPICS).slice(0, 5);
        const pairs = chosen.map(t => {
          const catCount = rng.int(3, 4);
          const catsStr = t.cats.slice(0, catCount).join(", ");
          return {
            l: `<span>${t.q}</span>`,
            r: `<span>${catsStr}</span>`,
            plain: `${t.q} → ${catsStr}`
          };
        });
        const m = buildMatchData(rng, pairs);
        return { id: `ps1c_2_${chosen.map(t => t.id).join("_")}`, m };
      })[0];
      l2Pack.m.keyLines.forEach((line, idx) => {
        ctx.rec(2, idx + 1, `Match survey question #${idx + 1} to its categories.`, line, "≤ 4 categories");
      });
      const s2 = sheet(G, ctx, 2, "Pose Survey Questions", "Match Questions & Categories",
        "Connect each survey question on the left to the set of answer choices (4 or fewer categories) on the right.",
        key => match(key, l2Pack.m.leftHtml, l2Pack.m.rightHtml, l2Pack.m.perm),
        `Each survey question matches the choices classmates can pick from.`
      );

      // L3: 4 items (2x2 grid) — Plan a survey: given a table/topic with 3 or 4 categories, find # categories & pick best question
      const l3 = ctx.gen(4, (rng, i) => {
        const topic = rng.pick(SURVEY_TOPICS);
        const other = rng.pick(SURVEY_TOPICS.filter(t => t.id !== topic.id));
        const k = i % 2 === 0 ? 3 : 4;
        const cats = topic.cats.slice(0, k);
        const qOpts = rng.shuffle([topic.q, topic.bad[0], other.q]);
        return {
          id: `ps1c_3_${topic.id}_${k}_${other.id}`,
          topic, cats, k, qOpts, ansIdx: qOpts.indexOf(topic.q)
        };
      });
      l3.forEach((it, idx) => {
        ctx.rec(3, idx + 1, `Survey choices: ${it.cats.join(", ")}. How many categories? Which survey question matches?`,
          `${it.k} categories; "${it.topic.q}"`, "≤ 4 categories");
      });
      const s3 = sheet(G, ctx, 3, "Pose Survey Questions", "Plan a Class Survey",
        "Read the survey choices in each chart. Write how many categories there are, then choose the matching survey question.",
        key => grid(l3.map((it, idx) => qcell(idx + 1,
          `A class chart has these choices:`,
          `<table class="dtab" style="width:96%"><tr>${it.cats.map(c => `<th>${c}</th>`).join("")}</tr></table>` +
          `<div class="qrow">How many categories? ${inp(key, it.k, { sm: true, size: 2 })}</div>` +
          `<div class="small" style="color:#111">Best survey question:</div>` +
          choice(key, it.qOpts, it.ansIdx),
          false)), 2),
        `Grade 1 surveys use <b>4 or fewer</b> clear categories.`
      );

      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // ================================================================ 1.PS.1.d
  // Collect and count data using objects, pictures, or tallies (<= 25)
  register({
    code: "1.PS.1.d",
    strand: "PS",
    title: "Count Objects & Tallies",
    levels: ["Count Tallies & Pictures to 12", "Count Tallies up to 24", "Count & Total Survey Tallies"],
    build(ctx) {
      // L1: 6 items — 3 tally counts (3..12) + 3 picture object counts (4..12)
      const l1 = ctx.gen(6, (rng, i) => {
        const isTally = i % 2 === 0;
        const n = rng.int(3, 12);
        const shape = rng.pick(ATTR_SHAPES);
        const col = rng.pick(ATTR_COLORS);
        const topic = rng.pick(SURVEY_TOPICS);
        const cat = rng.pick(topic.cats);
        return {
          id: `ps1d_1_${isTally ? "t" : "p"}_${n}_${shape.key}_${col.key}_${cat}`,
          isTally, n, shape, col, cat
        };
      });
      l1.forEach((it, idx) => {
        ctx.rec(1, idx + 1, it.isTally ? `Count the tally marks for ${it.cat}.` : `Count the ${it.col.label.toLowerCase()} ${it.shape.plural.toLowerCase()}.`,
          String(it.n), it.isTally ? "5-groups of tallies" : "Count objects");
      });
      const s1 = sheet(G, ctx, 1, "Count Objects & Tallies", "Count Tallies & Pictures",
        "Count each group of tally marks or pictures. Remember that a crossed bundle of tallies equals 5!",
        key => grid(l1.map((it, idx) => {
          if (it.isTally) {
            return qcell(idx + 1,
              `How many votes for <b>${it.cat}</b>?`,
              `${tallySvg(it.n, { h: 24 })}` +
              `<div class="qrow">Total: ${inp(key, it.n, { sm: true, size: 3 })}</div>`,
              true);
          }
          const objs = range(1, it.n).map(() => ({ shape: it.shape.key, color: it.col.key, size: "big" }));
          return qcell(idx + 1,
            `Count the <b>${it.col.label.toLowerCase()} ${it.shape.plural.toLowerCase()}</b>:`,
            `${attrGroupSvg(objs, { cols: 6, cellW: 27, cellH: 26 })}` +
            `<div class="qrow">Count: ${inp(key, it.n, { sm: true, size: 3 })}</div>`,
            true);
        }), 2),
        `${tallySvg(7, { h: 18 })} = <b>5 + 2 = 7</b>`
      );

      // L2: 6 items — Larger tally counts up to 24 & comparing two tally counts (sum <= 25)
      const l2 = ctx.gen(6, (rng, i) => {
        if (i < 4) {
          const n = rng.int(8, 24);
          const topic = rng.pick(SURVEY_TOPICS);
          const cat = rng.pick(topic.cats);
          return { id: `ps1d_2_cnt_${n}_${cat}`, kind: "cnt", n, cat };
        }
        const topic = rng.pick(SURVEY_TOPICS);
        const c1 = topic.cats[0], c2 = topic.cats[1];
        const v1 = rng.int(4, 13);
        let v2 = rng.int(4, Math.min(13, 24 - v1));
        if (v2 === v1) v2 = v1 > 5 ? v1 - 2 : v1 + 2;
        return {
          id: `ps1d_2_cmp_${c1}_${c2}_${v1}_${v2}`,
          kind: "cmp", c1, c2, v1, v2, sum: v1 + v2,
          moreIdx: v1 > v2 ? 0 : 1,
          moreCat: v1 > v2 ? c1 : c2
        };
      });
      l2.forEach((it, idx) => {
        if (it.kind === "cnt") {
          ctx.rec(2, idx + 1, `Skip-count by 5s and count on for ${it.cat} tallies.`, String(it.n), `${Math.floor(it.n / 5)} fives + ${it.n % 5}`);
        } else {
          ctx.rec(2, idx + 1, `Tallies: ${it.c1} (${it.v1}) vs ${it.c2} (${it.v2}). Find total and which has more.`,
            `Total = ${it.sum}, More = ${it.moreCat}`, `${it.v1} + ${it.v2} = ${it.sum}`);
        }
      });
      const s2 = sheet(G, ctx, 2, "Count Objects & Tallies", "Count Tallies up to 24",
        "Skip-count by 5s for each bundle of tally marks, then count on by 1s.",
        key => grid(l2.map((it, idx) => {
          if (it.kind === "cnt") {
            return qcell(idx + 1,
              `How many tallies for <b>${it.cat}</b>?`,
              `${tallySvg(it.n, { h: 24 })}` +
              `<div class="qrow">Count: ${inp(key, it.n, { sm: true, size: 3 })}</div>`,
              true);
          }
          return qcell(idx + 1,
            `Compare the tallies for <b>${it.c1}</b> and <b>${it.c2}</b>:`,
            `<table class="dtab" style="width:94%">` +
            `<tr><td style="font-weight:700">${it.c1}</td><td>${tallySvg(it.v1, { h: 18 })}</td></tr>` +
            `<tr><td style="font-weight:700">${it.c2}</td><td>${tallySvg(it.v2, { h: 18 })}</td></tr></table>` +
            `<div class="qrow">Total: ${inp(key, it.sum, { sm: true, size: 2 })} &nbsp; More: ${choice(key, [it.c1, it.c2], it.moreIdx)}</div>`,
            true);
        }), 2),
        `${tallySvg(13, { h: 18 })} → 5, 10, 11, 12, <b>13</b>`
      );

      // L3: 4 items (2x2 grid) — Mini 3-category tally survey cards (total <= 25): write each count + grand total
      const l3 = ctx.gen(4, rng => {
        const d = genSurveyData(rng, 3, { minV: 2, maxV: 10, maxTotal: 25, uniqueExtremes: true });
        return { id: `ps1d_3_${d.topic.id}_${d.vals.join("_")}`, d };
      });
      l3.forEach((it, idx) => {
        const { cats, vals, sum, title } = it.d;
        ctx.rec(3, idx + 1, `Tally survey "${title}": ${cats.map((c, j) => `${c}=${vals[j]}`).join(", ")}. Write each count and total.`,
          `${vals.join(", ")}; Total = ${sum}`, `Total ≤ 25`);
      });
      const s3 = sheet(G, ctx, 3, "Count Objects & Tallies", "Count & Total Survey Data",
        "Count the tally marks in each row, write each number, and find the total number of votes.",
        key => grid(l3.map((it, idx) => {
          const { title, cats, vals, sum } = it.d;
          const rows = cats.map((c, j) =>
            `<tr><td style="font-weight:700;text-align:left">${c}</td><td style="text-align:left">${tallySvg(vals[j], { h: 19 })}</td><td>${inp(key, vals[j], { sm: true, size: 2 })}</td></tr>`
          ).join("");
          return qcell(idx + 1,
            `<b>${title}</b> — Count each category:`,
            `<table class="dtab" style="width:96%"><tr><th>Choice</th><th>Tallies</th><th>Count</th></tr>${rows}</table>` +
            `<div class="qrow">Total votes altogether: ${inp(key, sum, { sm: true, size: 3 })}</div>`,
            true);
        }), 2),
        `Count each row of tallies first, then add the counts to find the total.`
      );

      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // ================================================================ 1.PS.1.e
  // Organize data into tally charts and T-charts (<= 25 points, <= 4 categories)
  register({
    code: "1.PS.1.e",
    strand: "PS",
    title: "Tally Charts & T-Charts",
    levels: ["Organize into a T-Chart", "Organize 3-Category Data", "Organize 4-Category Surveys"],
    build(ctx) {
      // L1: 4 items (2x2 grid) — Mixed set of 2-category objects (total 9..16) -> organize into a T-Chart
      const l1 = ctx.gen(4, rng => {
        const sh = rng.shuffle(ATTR_SHAPES).slice(0, 2);
        const co = rng.shuffle(ATTR_COLORS).slice(0, 2);
        const v1 = rng.int(3, 8);
        const v2 = rng.int(3, Math.min(8, 15 - v1));
        const objs = [
          ...range(1, v1).map(() => ({ shape: sh[0].key, color: co[0].key, size: "big" })),
          ...range(1, v2).map(() => ({ shape: sh[1].key, color: co[1].key, size: "big" }))
        ];
        return {
          id: `ps1e_1_${sh[0].key}_${sh[1].key}_${co[0].key}_${co[1].key}_${v1}_${v2}`,
          c1: sh[0].plural, c2: sh[1].plural, v1, v2, sum: v1 + v2,
          objs: rng.shuffle(objs)
        };
      });
      l1.forEach((it, idx) => {
        ctx.rec(1, idx + 1, `Organize mixed ${it.c1} and ${it.c2} into a T-chart.`,
          `${it.c1}: ${it.v1}, ${it.c2}: ${it.v2} (Total ${it.sum})`, "T-chart");
      });
      const s1 = sheet(G, ctx, 1, "Tally Charts & T-Charts", "Complete a T-Chart",
        "Count each type of shape in the box and organize the counts into the T-chart.",
        key => grid(l1.map((it, idx) => qcell(idx + 1,
          `Organize the shapes into the T-chart:`,
          `${attrGroupSvg(it.objs, { cols: 6, cellW: 27, cellH: 25 })}` +
          `<table class="dtab" style="width:88%"><tr><th>${it.c1}</th><th>${it.c2}</th></tr>` +
          `<tr><td>${inp(key, it.v1, { sm: true, size: 3 })}</td><td>${inp(key, it.v2, { sm: true, size: 3 })}</td></tr></table>` +
          `<div class="qrow">Total shapes: ${inp(key, it.sum, { sm: true, size: 3 })}</div>`,
          true)), 2),
        `Cross off each shape as you count it so you don't miss or double-count any!`
      );

      // L2: 4 items (2x2 grid) — Raw survey list (3 categories, 10..18 votes) -> organize into tally/count chart
      const l2 = ctx.gen(4, rng => {
        const d = genSurveyData(rng, 3, { minV: 2, maxV: 7, maxTotal: 16, uniqueExtremes: true });
        const raw = [];
        d.cats.forEach((c, j) => { for (let k = 0; k < d.vals[j]; k++) raw.push(c); });
        return { id: `ps1e_2_${d.topic.id}_${d.vals.join("_")}`, d, raw: rng.shuffle(raw) };
      });
      l2.forEach((it, idx) => {
        const { title, cats, vals, sum } = it.d;
        ctx.rec(2, idx + 1, `Organize raw "${title}" votes (${it.raw.join(", ")}) into a chart.`,
          `${cats.map((c, j) => `${c}: ${vals[j]}`).join(", ")}; Total = ${sum}`, "3-category table");
      });
      const s2 = sheet(G, ctx, 2, "Tally Charts & T-Charts", "Organize Survey Votes",
        "Count the class survey votes in the box and write each total in the chart.",
        key => grid(l2.map((it, idx) => {
          const { title, cats, vals, sum } = it.d;
          const chips = it.raw.map(w => `<span style="display:inline-block;padding:1px 5px;margin:1.5px;border:1px solid #cbd5e1;border-radius:4px;background:#f8fafc;font-size:9.5pt">${w}</span>`).join("");
          const rows = cats.map((c, j) =>
            `<tr><td style="font-weight:700;text-align:left">${c}</td><td>${key ? tallySvg(vals[j], { h: 16, color: KEYC }) : `<span class="small" style="color:#94a3b8">draw tallies</span>`}</td><td>${inp(key, vals[j], { sm: true, size: 2 })}</td></tr>`
          ).join("");
          return qcell(idx + 1,
            `<b>${title}</b> — Organize the raw votes:`,
            `<div style="line-height:1.35;margin-bottom:3px">${chips}</div>` +
            `<table class="dtab" style="width:96%"><tr><th>Choice</th><th>Tally</th><th>Count</th></tr>${rows}</table>` +
            `<div class="qrow">Total votes: ${inp(key, sum, { sm: true, size: 2 })}</div>`,
            false);
        }), 2),
        `Count each word one by one, then check that your counts add up to the total.`
      );

      // L3: 4 items (2x2 grid) — 4-category tally chart (total <= 24) with missing counts & verify matching tally
      const l3 = ctx.gen(4, rng => {
        const d = genSurveyData(rng, 4, { minV: 2, maxV: 8, maxTotal: 24, uniqueExtremes: true });
        return { id: `ps1e_3_${d.topic.id}_${d.vals.join("_")}`, d };
      });
      l3.forEach((it, idx) => {
        const { title, cats, vals, sum, maxIdx } = it.d;
        ctx.rec(3, idx + 1, `Complete the 4-category tally chart for "${title}" and find the most popular choice.`,
          `${cats.map((c, j) => `${c}=${vals[j]}`).join(", ")}; Total=${sum}; Most=${cats[maxIdx]}`, "4 categories, ≤ 25 pts");
      });
      const s3 = sheet(G, ctx, 3, "Tally Charts & T-Charts", "4-Category Tally Charts",
        "Complete each 4-category tally chart, write the total, and choose the category with the most votes.",
        key => grid(l3.map((it, idx) => {
          const { title, cats, vals, sum, maxIdx } = it.d;
          const rows = cats.map((c, j) =>
            `<tr><td style="font-weight:700;text-align:left">${c}</td><td style="text-align:left">${tallySvg(vals[j], { h: 17 })}</td><td>${inp(key, vals[j], { sm: true, size: 2 })}</td></tr>`
          ).join("");
          return qcell(idx + 1,
            `<b>${title}</b>:`,
            `<table class="dtab" style="width:96%"><tr><th>Category</th><th>Tallies</th><th>Count</th></tr>${rows}</table>` +
            `<div class="qrow">Total: ${inp(key, sum, { sm: true, size: 2 })} &nbsp; Most: ${choice(key, cats, maxIdx)}</div>`,
            true);
        }), 2),
        `Count the 5-bundles first, then add all 4 categories to find the total.`
      );

      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // ================================================================ 1.PS.1.f
  // Represent data in picture graphs and tables (pictographHtml & interactive barGraphSvg)
  register({
    code: "1.PS.1.f",
    strand: "PS",
    title: "Picture Graphs & Tables",
    levels: ["Picture Graph to Table", "Build Graphs from Tables", "Match & Build Data Displays"],
    build(ctx) {
      // L1: 4 items (2x2 grid) — Given pictographHtml (keyVal: 1), fill in the matching data table
      const l1 = ctx.gen(4, rng => {
        const d = genSurveyData(rng, 3, { minV: 2, maxV: 7, maxTotal: 20, uniqueExtremes: true });
        return { id: `ps1f_1_${d.topic.id}_${d.vals.join("_")}`, d };
      });
      l1.forEach((it, idx) => {
        const { title, cats, vals, sum } = it.d;
        ctx.rec(1, idx + 1, `Turn the "${title}" picture graph into a table.`,
          `${cats.map((c, j) => `${c}: ${vals[j]}`).join(", ")} (Total ${sum})`, "Each picture = 1");
      });
      const s1 = sheet(G, ctx, 1, "Picture Graphs & Tables", "Picture Graph to Table",
        "Count the pictures in each row of the picture graph (each picture = 1) and complete the matching table.",
        key => grid(l1.map((it, idx) => {
          const { title, cats, vals, sym } = it.d;
          return qcell(idx + 1,
            `Complete the table to match the graph:`,
            `${pictographHtml({ title, cats, vals, keyVal: 1, sym })}` +
            `<table class="dtab" style="width:94%;margin-top:3px"><tr>${cats.map(c => `<th>${c}</th>`).join("")}</tr>` +
            `<tr>${vals.map(v => `<td>${inp(key, v, { sm: true, size: 2 })}</td>`).join("")}</tr></table>`,
            true);
        }), 2),
        `Each symbol stands for <b>1</b> vote. Count the symbols in each row.`
      );

      // L2: 4 items (2x2 grid) — Interactive barGraphSvg built from a tally/count table (scale: 1, maxVal: 8)
      const l2 = ctx.gen(4, (rng, i) => {
        const k = i < 2 ? 3 : 4;
        const d = genSurveyData(rng, k, { minV: 1, maxV: 7, maxTotal: 22, uniqueExtremes: true });
        return { id: `ps1f_2_${d.topic.id}_${k}_${d.vals.join("_")}`, d };
      });
      l2.forEach((it, idx) => {
        const { title, cats, vals } = it.d;
        ctx.rec(2, idx + 1, `Build the graph for "${title}" from the data table.`,
          cats.map((c, j) => `${c}=${vals[j]}`).join(", "), "Interactive graph (scale 1)");
      });
      const s2 = sheet(G, ctx, 2, "Picture Graphs & Tables", "Build a Graph from a Table",
        "Read the table, then click the bars on each graph to show the matching count for every category.",
        key => grid(l2.map((it, idx) => {
          const { title, cats, vals } = it.d;
          return qcell(idx + 1,
            `Build the <b>${title}</b> graph:`,
            `<table class="dtab" style="width:94%"><tr>${cats.map(c => `<th>${c}</th>`).join("")}</tr>` +
            `<tr>${vals.map(v => `<td><b>${v}</b></td>`).join("")}</tr></table>` +
            barGraphSvg({ title, cats, vals, scale: 1, maxVal: 8, w: 262, h: 126, interactive: true, key }),
            true);
        }), 2),
        `Click the column height for each category so the bar stops at its number in the table.`
      );

      // L3: 4 items (2x2 grid) — 2 items build graph from tallies, 2 items choose which summary matches the pictographHtml
      const l3 = ctx.gen(4, (rng, i) => {
        const isBuild = i < 2;
        const d = genSurveyData(rng, 3, { minV: 2, maxV: 7, maxTotal: 20, uniqueExtremes: true, allDistinct: true });
        if (isBuild) {
          return { id: `ps1f_3_b_${d.topic.id}_${d.vals.join("_")}`, isBuild: true, d };
        }
        const correctStr = d.cats.map((c, j) => `${c}: ${d.vals[j]}`).join(", ");
        const w1Vals = [d.vals[1], d.vals[0], d.vals[2]];
        const w2Vals = [d.vals[0], d.vals[2], d.vals[1]];
        const opts = rng.shuffle([
          correctStr,
          d.cats.map((c, j) => `${c}: ${w1Vals[j]}`).join(", "),
          d.cats.map((c, j) => `${c}: ${w2Vals[j]}`).join(", ")
        ]);
        return {
          id: `ps1f_3_m_${d.topic.id}_${d.vals.join("_")}`,
          isBuild: false, d, correctStr, opts, ansIdx: opts.indexOf(correctStr)
        };
      });
      l3.forEach((it, idx) => {
        const { title, cats, vals } = it.d;
        if (it.isBuild) {
          ctx.rec(3, idx + 1, `Count the tallies for "${title}" and build the matching graph.`,
            cats.map((c, j) => `${c}=${vals[j]}`).join(", "), "Tally → Graph");
        } else {
          ctx.rec(3, idx + 1, `Which data summary matches the "${title}" picture graph?`,
            it.correctStr, "Match picture graph");
        }
      });
      const s3 = sheet(G, ctx, 3, "Picture Graphs & Tables", "Build & Match Graphs",
        "Use the tallies to build the first two graphs. Then match each picture graph to the correct table summary.",
        key => grid(l3.map((it, idx) => {
          const { title, cats, vals, sym } = it.d;
          if (it.isBuild) {
            const tRow = cats.map((c, j) => `<span><b>${c}:</b> ${tallySvg(vals[j], { h: 15 })}</span>`).join(" &nbsp;");
            return qcell(idx + 1,
              `Count the tallies and build the graph:`,
              `<div class="qrow" style="justify-content:center;font-size:10pt">${tRow}</div>` +
              barGraphSvg({ title, cats, vals, scale: 1, maxVal: 8, w: 262, h: 126, interactive: true, key }),
              true);
          }
          return qcell(idx + 1,
            `Which table matches this picture graph?`,
            `${pictographHtml({ title, cats, vals, keyVal: 1, sym })}` +
            choice(key, it.opts, it.ansIdx),
            true);
        }), 2),
        `Check EVERY category count carefully before choosing or finishing a graph.`
      );

      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // ================================================================ 1.PS.1.g
  // Ask and answer questions and draw conclusions from graphs
  register({
    code: "1.PS.1.g",
    strand: "PS",
    title: "Analyze Graphs & Draw Conclusions",
    levels: ["Most, Fewest & Counts", "Compare & Total Data", "Draw Conclusions from Graphs"],
    build(ctx) {
      // L1: 4 items (2x2 grid) — Read pictographHtml: How many chose X? Which has the most/fewest?
      const l1 = ctx.gen(4, (rng, i) => {
        const d = genSurveyData(rng, 3, { minV: 1, maxV: 8, maxTotal: 22, uniqueExtremes: true });
        const askMost = i % 2 === 0;
        const askIdx = rng.int(0, 2);
        return {
          id: `ps1g_1_${d.topic.id}_${d.vals.join("_")}_${askMost ? "m" : "f"}_${askIdx}`,
          d, askMost, askIdx
        };
      });
      l1.forEach((it, idx) => {
        const { title, cats, vals, maxIdx, minIdx } = it.d;
        const extIdx = it.askMost ? maxIdx : minIdx;
        ctx.rec(1, idx + 1,
          `"${title}" picture graph: How many chose ${cats[it.askIdx]}? Which has the ${it.askMost ? "most" : "fewest"}?`,
          `${vals[it.askIdx]}; ${cats[extIdx]}`, `Most=${cats[maxIdx]}, Fewest=${cats[minIdx]}`);
      });
      const s1 = sheet(G, ctx, 1, "Analyze Graphs", "Most, Fewest & Counts",
        "Use each picture graph (each picture = 1) to answer the questions.",
        key => grid(l1.map((it, idx) => {
          const { title, cats, vals, sym, maxIdx, minIdx } = it.d;
          const extIdx = it.askMost ? maxIdx : minIdx;
          return qcell(idx + 1,
            `Read the picture graph:`,
            `${pictographHtml({ title, cats, vals, keyVal: 1, sym })}` +
            `<div class="qrow">How many chose <b>${cats[it.askIdx]}</b>? ${inp(key, vals[it.askIdx], { sm: true, size: 2 })}</div>` +
            `<div class="qrow">Which has the <b>${it.askMost ? "most" : "fewest"}</b>? ${choice(key, cats, extIdx)}</div>`,
            false);
        }), 2),
        `The longest row has the <b>most</b>. The shortest row has the <b>fewest</b>.`
      );

      // L2: 4 items (2x2 grid) — Mix of pictographHtml (2) and barGraphSvg (2): how many more/fewer + total
      const l2 = ctx.gen(4, (rng, i) => {
        const useBar = i >= 2;
        const k = useBar ? 4 : 3;
        const d = genSurveyData(rng, k, { minV: 2, maxV: 8, maxTotal: 24, uniqueExtremes: true, allDistinct: true });
        const diff = d.maxVal - d.minVal;
        const hiCat = d.cats[d.maxIdx], loCat = d.cats[d.minIdx];
        return {
          id: `ps1g_2_${useBar ? "b" : "p"}_${d.topic.id}_${d.vals.join("_")}`,
          useBar, d, diff, hiCat, loCat
        };
      });
      l2.forEach((it, idx) => {
        const { title, sum } = it.d;
        ctx.rec(2, idx + 1,
          `"${title}" graph: How many more chose ${it.hiCat} than ${it.loCat}? How many votes in all?`,
          `${it.diff} more; ${sum} in all`, `${it.d.maxVal} − ${it.d.minVal} = ${it.diff}`);
      });
      const s2 = sheet(G, ctx, 2, "Analyze Graphs", "Compare & Find Totals",
        "Use each graph to find how many more one category has than another, and find the total votes.",
        key => grid(l2.map((it, idx) => {
          const { title, cats, vals, sym, sum } = it.d;
          const visual = it.useBar
            ? barGraphSvg({ title, cats, vals, scale: 1, maxVal: 8, w: 262, h: 122 })
            : pictographHtml({ title, cats, vals, keyVal: 1, sym });
          return qcell(idx + 1,
            `Compare the data in <b>${title}</b>:`,
            `${visual}` +
            `<div class="qrow">How many more <b>${it.hiCat}</b> than <b>${it.loCat}</b>? ${inp(key, it.diff, { sm: true, size: 2 })}</div>` +
            `<div class="qrow">How many votes altogether? ${inp(key, sum, { sm: true, size: 2 })}</div>`,
            false);
        }), 2),
        `To find <b>how many more</b>, subtract the smaller count from the larger count.`
      );

      // L3: 4 items (2x2 grid) — Draw true conclusions & identify answerable questions from 4-category graphs (total <= 25)
      const l3 = ctx.gen(4, (rng, i) => {
        const d = genSurveyData(rng, 4, { minV: 2, maxV: 8, maxTotal: 25, uniqueExtremes: true, allDistinct: true });
        const useBar = i % 2 === 0;
        const p1 = 0, p2 = 1;
        const pairSum = d.vals[p1] + d.vals[p2];
        const trueStmt = `${d.cats[d.maxIdx]} got the most votes (${d.maxVal}).`;
        const false1 = `${d.cats[d.minIdx]} got more votes than ${d.cats[d.maxIdx]}.`;
        const false2 = `There were ${d.sum + 5} votes in all.`;
        const opts = rng.shuffle([trueStmt, false1, false2]);
        return {
          id: `ps1g_3_${useBar ? "b" : "p"}_${d.topic.id}_${d.vals.join("_")}`,
          useBar, d, p1, p2, pairSum, trueStmt, opts, ansIdx: opts.indexOf(trueStmt)
        };
      });
      l3.forEach((it, idx) => {
        const { title, cats } = it.d;
        ctx.rec(3, idx + 1,
          `"${title}" graph: Find ${cats[it.p1]} + ${cats[it.p2]} and choose the true conclusion.`,
          `${it.pairSum}; ${it.trueStmt}`, `Total = ${it.d.sum}`);
      });
      const s3 = sheet(G, ctx, 3, "Analyze Graphs", "Draw Conclusions from Data",
        "Add two categories from each graph, then choose the statement that is TRUE based on the data.",
        key => grid(l3.map((it, idx) => {
          const { title, cats, vals, sym } = it.d;
          const visual = it.useBar
            ? barGraphSvg({ title, cats, vals, scale: 1, maxVal: 8, w: 262, h: 118 })
            : pictographHtml({ title, cats, vals, keyVal: 1, sym });
          return qcell(idx + 1,
            `Use the <b>${title}</b> graph:`,
            `${visual}` +
            `<div class="qrow"><b>${cats[it.p1]}</b> and <b>${cats[it.p2]}</b> together: ${inp(key, it.pairSum, { sm: true, size: 2 })}</div>` +
            `<div class="small" style="color:#111">Which conclusion is true?</div>` +
            choice(key, it.opts, it.ansIdx),
            false);
        }), 2),
        `Check every number on the graph to prove which statement is true.`
      );

      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // ================================================================ 1.PS.1 (Parent Review)
  register({
    code: "1.PS.1",
    strand: "PS",
    title: "Data Cycle Review",
    levels: ["Sorting, Rules & Survey Questions", "Tallies, T-Charts & Graphs", "Complete Data Cycle Mastery"],
    parent: ["1.PS.1.a", "1.PS.1.b", "1.PS.1.c", "1.PS.1.d", "1.PS.1.e", "1.PS.1.f", "1.PS.1.g"],
    build(ctx) {
      // L1: 6 items reviewing 1.PS.1.a (2), 1.PS.1.b (2), 1.PS.1.c (2)
      const q1a = ctx.gen(1, rng => {
        const sh = rng.shuffle(ATTR_SHAPES).slice(0, 3);
        const co = rng.shuffle(ATTR_COLORS).slice(0, 3);
        const n = rng.int(3, 5), o = rng.int(3, 4);
        const objs = [
          ...range(1, n).map(() => ({ shape: sh[0].key, color: rng.pick(co).key, size: "big" })),
          ...range(1, o).map(() => ({ shape: rng.pick(sh.slice(1)).key, color: rng.pick(co).key, size: "big" }))
        ];
        return { id: `ps1_1a_${sh[0].key}_${n}_${o}`, objs: rng.shuffle(objs), label: sh[0].plural.toLowerCase(), ans: n };
      })[0];
      const q1b = ctx.gen(1, rng => {
        const sh = rng.shuffle(ATTR_SHAPES).slice(0, 2);
        const co = rng.shuffle(ATTR_COLORS).slice(0, 2);
        const sz = rng.pick(ATTR_SIZES);
        const szO = sz.key === "big" ? SIZE_MAP.small : SIZE_MAP.big;
        const n = rng.int(2, 4), o = rng.int(4, 5);
        const objs = [
          ...range(1, n).map(() => ({ shape: sh[0].key, color: co[0].key, size: sz.key })),
          ...range(1, o).map(k => ({ shape: k % 2 ? sh[0].key : sh[1].key, color: k % 2 ? co[1].key : co[0].key, size: k % 2 ? sz.key : szO.key }))
        ];
        return { id: `ps1_1b_${sh[0].key}_${co[0].key}_${sz.key}_${n}`, objs: rng.shuffle(objs), label: `${sz.label.toLowerCase()} ${co[0].label.toLowerCase()} ${sh[0].plural.toLowerCase()}`, ans: n };
      })[0];
      const q1c = ctx.gen(1, rng => {
        const attr = rng.int(0, 2);
        const sh = rng.shuffle(ATTR_SHAPES).slice(0, 3);
        const co = rng.shuffle(ATTR_COLORS).slice(0, 3);
        const grpA = attr === 0 ? [0, 1, 2].map(k => ({ shape: sh[0].key, color: co[k].key, size: "big" }))
          : attr === 1 ? [0, 1, 2].map(k => ({ shape: sh[k].key, color: co[0].key, size: "big" }))
          : [0, 1, 2].map(k => ({ shape: sh[k].key, color: co[k].key, size: "big" }));
        const grpB = attr === 0 ? [0, 1, 2].map(k => ({ shape: sh[1].key, color: co[k].key, size: "big" }))
          : attr === 1 ? [0, 1, 2].map(k => ({ shape: sh[k].key, color: co[1].key, size: "big" }))
          : [0, 1, 2].map(k => ({ shape: sh[k].key, color: co[k].key, size: "small" }));
        const rule = ["Shape", "Color", "Size"][attr];
        return { id: `ps1_1c_${rule}_${sh[0].key}_${co[0].key}`, grpA, grpB, rule, ansIdx: attr };
      })[0];
      const q1d = ctx.gen(1, rng => {
        const sh = rng.shuffle(ATTR_SHAPES).slice(0, 2);
        const co = rng.shuffle(ATTR_COLORS).slice(0, 2);
        const objs = [
          { shape: sh[0].key, color: co[0].key, size: "big" },
          { shape: sh[0].key, color: co[0].key, size: "small" },
          { shape: sh[0].key, color: co[0].key, size: "big" },
          { shape: sh[0].key, color: co[0].key, size: "small" }
        ];
        const right = `${co[0].label} ${sh[0].plural}`;
        const opts = rng.shuffle([right, `${co[1].label} ${sh[0].plural}`, `${co[0].label} ${sh[1].plural}`]);
        return { id: `ps1_1d_${sh[0].key}_${co[0].key}`, objs, right, opts, ansIdx: opts.indexOf(right) };
      })[0];
      const q1e = ctx.gen(1, rng => {
        const t = rng.pick(SURVEY_TOPICS);
        const opts = rng.shuffle([t.q, t.bad[0], t.bad[1]]);
        return { id: `ps1_1e_${t.id}`, t, opts, ansIdx: opts.indexOf(t.q) };
      })[0];
      const q1f = ctx.gen(1, rng => {
        const t = rng.pick(SURVEY_TOPICS);
        const k = rng.int(3, 4);
        const cats = t.cats.slice(0, k);
        return { id: `ps1_1f_${t.id}_${k}`, t, cats, k };
      })[0];

      ctx.rec(1, 1, `Sort by shape: count ${q1a.label}.`, String(q1a.ans), "1.PS.1.a");
      ctx.rec(1, 2, `Sort by attributes: count ${q1b.label}.`, String(q1b.ans), "1.PS.1.a");
      ctx.rec(1, 3, `Identify sorting rule for Group A & Group B.`, q1c.rule, "1.PS.1.b");
      ctx.rec(1, 4, `Label the sorted group.`, q1d.right, "1.PS.1.b");
      ctx.rec(1, 5, `Pick a good survey question for "${q1e.t.title}".`, q1e.t.q, "1.PS.1.c");
      ctx.rec(1, 6, `Count survey categories for "${q1f.t.title}" (${q1f.cats.join(", ")}).`, String(q1f.k), "1.PS.1.c");

      const s1 = sheet(G, ctx, 1, "Data Cycle Review", "Sorting, Rules & Survey Questions",
        "Sort shapes, name sorting rules, and choose good survey questions.",
        key => grid([
          qcell(1, `How many <b>${q1a.label}</b>?`,
            `${attrGroupSvg(q1a.objs, { cols: 5, cellW: 31, cellH: 27 })}<div class="qrow">Count: ${inp(key, q1a.ans, { sm: true, size: 2 })}</div>`, true),
          qcell(2, `How many <b>${q1b.label}</b>?`,
            `${attrGroupSvg(q1b.objs, { cols: 5, cellW: 31, cellH: 27 })}<div class="qrow">Count: ${inp(key, q1b.ans, { sm: true, size: 2 })}</div>`, true),
          qcell(3, `How were these sorted?`,
            `<div class="qrow" style="justify-content:center">${attrGroupSvg(q1c.grpA, { cols: 3, cellW: 27, cellH: 25, title: "A" })}${attrGroupSvg(q1c.grpB, { cols: 3, cellW: 27, cellH: 25, title: "B" })}</div>` +
            choice(key, ["Shape", "Color", "Size"], q1c.ansIdx), true),
          qcell(4, `Label this sorted set:`,
            `${attrGroupSvg(q1d.objs, { cols: 4, cellW: 30, cellH: 26 })}${choice(key, q1d.opts, q1d.ansIdx)}`, true),
          qcell(5, `Best survey question for <b>${q1e.t.title}</b>:`,
            choice(key, q1e.opts, q1e.ansIdx), false),
          qcell(6, `<b>${q1f.t.title}</b> choices: ${q1f.cats.join(", ")}.`,
            `<div class="qrow">How many categories? ${inp(key, q1f.k, { sm: true, size: 2 })}</div>` +
            `<div class="qrow">Is 4 or fewer categories valid? ${choice(key, ["Yes", "No"], 0)}</div>`, false)
        ], 2),
        `Good Grade 1 surveys collect data in <b>4 or fewer</b> categories.`
      );

      // L2: 4 items (2x2 grid) reviewing 1.PS.1.d (tallies), 1.PS.1.e (T-chart), 1.PS.1.f (pictograph + interactive bar graph)
      const q2a = ctx.gen(1, rng => {
        const d = genSurveyData(rng, 3, { minV: 3, maxV: 9, maxTotal: 23, uniqueExtremes: true });
        return { id: `ps1_2a_${d.topic.id}_${d.vals.join("_")}`, d };
      })[0];
      const q2b = ctx.gen(1, rng => {
        const sh = rng.shuffle(ATTR_SHAPES).slice(0, 2);
        const co = rng.shuffle(ATTR_COLORS).slice(0, 2);
        const v1 = rng.int(4, 7), v2 = rng.int(3, 6);
        const objs = [
          ...range(1, v1).map(() => ({ shape: sh[0].key, color: co[0].key, size: "big" })),
          ...range(1, v2).map(() => ({ shape: sh[1].key, color: co[1].key, size: "big" }))
        ];
        return { id: `ps1_2b_${sh[0].key}_${sh[1].key}_${v1}_${v2}`, c1: sh[0].plural, c2: sh[1].plural, v1, v2, objs: rng.shuffle(objs) };
      })[0];
      const q2c = ctx.gen(1, rng => {
        const d = genSurveyData(rng, 3, { minV: 2, maxV: 7, maxTotal: 19, uniqueExtremes: true });
        return { id: `ps1_2c_${d.topic.id}_${d.vals.join("_")}`, d };
      })[0];
      const q2d = ctx.gen(1, rng => {
        const d = genSurveyData(rng, 4, { minV: 2, maxV: 7, maxTotal: 22, uniqueExtremes: true });
        return { id: `ps1_2d_${d.topic.id}_${d.vals.join("_")}`, d };
      })[0];

      ctx.rec(2, 1, `Count tallies for "${q2a.d.title}" and total.`, `${q2a.d.vals.join(", ")}; Total=${q2a.d.sum}`, "1.PS.1.d");
      ctx.rec(2, 2, `Organize ${q2b.c1} and ${q2b.c2} into a T-chart.`, `${q2b.c1}=${q2b.v1}, ${q2b.c2}=${q2b.v2}`, "1.PS.1.e");
      ctx.rec(2, 3, `Read picture graph "${q2c.d.title}" into a table.`, q2c.d.cats.map((c, j) => `${c}=${q2c.d.vals[j]}`).join(", "), "1.PS.1.f");
      ctx.rec(2, 4, `Build graph for "${q2d.d.title}" from table.`, q2d.d.cats.map((c, j) => `${c}=${q2d.d.vals[j]}`).join(", "), "1.PS.1.f");

      const s2 = sheet(G, ctx, 2, "Data Cycle Review", "Tallies, T-Charts & Graphs",
        "Count tallies, organize a T-chart, read a picture graph, and build a graph from a table.",
        key => grid([
          qcell(1, `Count the tallies for <b>${q2a.d.title}</b>:`,
            `<table class="dtab" style="width:96%"><tr><th>Choice</th><th>Tallies</th><th>Count</th></tr>` +
            q2a.d.cats.map((c, j) => `<tr><td style="font-weight:700">${c}</td><td>${tallySvg(q2a.d.vals[j], { h: 17 })}</td><td>${inp(key, q2a.d.vals[j], { sm: true, size: 2 })}</td></tr>`).join("") +
            `</table><div class="qrow">Total: ${inp(key, q2a.d.sum, { sm: true, size: 2 })}</div>`, true),
          qcell(2, `Organize shapes into the T-chart:`,
            `${attrGroupSvg(q2b.objs, { cols: 6, cellW: 26, cellH: 25 })}` +
            `<table class="dtab" style="width:88%"><tr><th>${q2b.c1}</th><th>${q2b.c2}</th></tr>` +
            `<tr><td>${inp(key, q2b.v1, { sm: true, size: 2 })}</td><td>${inp(key, q2b.v2, { sm: true, size: 2 })}</td></tr></table>`, true),
          qcell(3, `Write each count from the picture graph:`,
            `${pictographHtml({ title: q2c.d.title, cats: q2c.d.cats, vals: q2c.d.vals, keyVal: 1, sym: q2c.d.sym })}` +
            `<table class="dtab" style="width:92%;margin-top:3px"><tr>${q2c.d.cats.map(c => `<th>${c}</th>`).join("")}</tr>` +
            `<tr>${q2c.d.vals.map(v => `<td>${inp(key, v, { sm: true, size: 2 })}</td>`).join("")}</tr></table>`, true),
          qcell(4, `Click the bars to build the graph:`,
            `<table class="dtab" style="width:94%"><tr>${q2d.d.cats.map(c => `<th>${c}</th>`).join("")}</tr>` +
            `<tr>${q2d.d.vals.map(v => `<td><b>${v}</b></td>`).join("")}</tr></table>` +
            barGraphSvg({ title: q2d.d.title, cats: q2d.d.cats, vals: q2d.d.vals, scale: 1, maxVal: 8, w: 262, h: 124, interactive: true, key }), true)
        ], 2),
        `Count tallies in 5s, and remember each picture or grid block = <b>1</b>.`
      );

      // L3: 4 items (2x2 grid) — Complete Data Cycle Mastery (build graph + analyze picture & bar graphs + draw conclusions)
      const q3 = ctx.gen(4, (rng, i) => {
        const d = genSurveyData(rng, i % 2 === 0 ? 4 : 3, { minV: 2, maxV: 8, maxTotal: 25, uniqueExtremes: true, allDistinct: true });
        const diff = d.maxVal - d.minVal;
        const trueStmt = `${d.cats[d.maxIdx]} has ${diff} more than ${d.cats[d.minIdx]}.`;
        const false1 = `${d.cats[d.minIdx]} has the most votes.`;
        const false2 = `There are ${d.sum + 4} votes in all.`;
        const opts = rng.shuffle([trueStmt, false1, false2]);
        return { id: `ps1_3_${i}_${d.topic.id}_${d.vals.join("_")}`, idx: i, d, diff, trueStmt, opts, ansIdx: opts.indexOf(trueStmt) };
      });
      q3.forEach((it, idx) => {
        const { title, cats, sum, maxIdx, minIdx } = it.d;
        if (idx === 0) {
          ctx.rec(3, 1, `Build "${title}" graph from table and find total.`, `${it.d.vals.join(", ")}; Total=${sum}`, "1.PS.1.f & g");
        } else if (idx === 1) {
          ctx.rec(3, 2, `Picture graph "${title}": Most, Fewest, and How many more?`, `${cats[maxIdx]}, ${cats[minIdx]}, ${it.diff}`, "1.PS.1.g");
        } else if (idx === 2) {
          ctx.rec(3, 3, `Bar graph "${title}": Total votes and true conclusion.`, `${sum}; ${it.trueStmt}`, "1.PS.1.g");
        } else {
          ctx.rec(3, 4, `Picture graph "${title}": Sum of first 2 categories and total.`, `${it.d.vals[0] + it.d.vals[1]}; Total=${sum}`, "1.PS.1.g");
        }
      });

      const s3 = sheet(G, ctx, 3, "Data Cycle Review", "Complete Data Cycle Mastery",
        "Build graphs, compare categories, find totals, and draw true conclusions from data.",
        key => grid([
          qcell(1, `Build the graph and find the total:`,
            `<table class="dtab" style="width:94%"><tr>${q3[0].d.cats.map(c => `<th>${c}</th>`).join("")}</tr>` +
            `<tr>${q3[0].d.vals.map(v => `<td><b>${v}</b></td>`).join("")}</tr></table>` +
            barGraphSvg({ title: q3[0].d.title, cats: q3[0].d.cats, vals: q3[0].d.vals, scale: 1, maxVal: 8, w: 262, h: 118, interactive: true, key }) +
            `<div class="qrow">Total votes: ${inp(key, q3[0].d.sum, { sm: true, size: 2 })}</div>`, true),
          qcell(2, `Analyze the picture graph:`,
            `${pictographHtml({ title: q3[1].d.title, cats: q3[1].d.cats, vals: q3[1].d.vals, keyVal: 1, sym: q3[1].d.sym })}` +
            `<div class="qrow">Most: ${choice(key, q3[1].d.cats, q3[1].d.maxIdx)}</div>` +
            `<div class="qrow">How many more <b>${q3[1].d.cats[q3[1].d.maxIdx]}</b> than <b>${q3[1].d.cats[q3[1].d.minIdx]}</b>? ${inp(key, q3[1].diff, { sm: true, size: 2 })}</div>`, false),
          qcell(3, `Draw a conclusion from the graph:`,
            `${barGraphSvg({ title: q3[2].d.title, cats: q3[2].d.cats, vals: q3[2].d.vals, scale: 1, maxVal: 8, w: 262, h: 116 })}` +
            `<div class="qrow">Total votes: ${inp(key, q3[2].d.sum, { sm: true, size: 2 })}</div>` +
            choice(key, q3[2].opts, q3[2].ansIdx), false),
          qcell(4, `Combine and total the picture graph:`,
            `${pictographHtml({ title: q3[3].d.title, cats: q3[3].d.cats, vals: q3[3].d.vals, keyVal: 1, sym: q3[3].d.sym })}` +
            `<div class="qrow"><b>${q3[3].d.cats[0]}</b> + <b>${q3[3].d.cats[1]}</b> = ${inp(key, q3[3].d.vals[0] + q3[3].d.vals[1], { sm: true, size: 2 })}</div>` +
            `<div class="qrow">All votes together: ${inp(key, q3[3].d.sum, { sm: true, size: 2 })}</div>`, false)
        ], 2),
        `Use the graph counts to add, subtract, and check which conclusions are true.`
      );

      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // ================================================================ 1.PFA.1.a
  // Identify and describe repeating and increasing patterns
  register({
    code: "1.PFA.1.a",
    strand: "PFA",
    title: "Identify & Describe Patterns",
    levels: ["Find the Repeating Core", "Repeating vs. Increasing", "Describe the Pattern Rule"],
    build(ctx) {
      // L1: 6 items — Identify repeating core (AB, AAB, ABB, ABC) from visual shape/color strip
      const l1 = ctx.gen(6, (rng, i) => {
        const core = PATTERN_CORES[i % 4];
        const toks = makeDistinctTokens(rng, 3);
        const seq = expandCore(core, toks, 6);
        const coreNames = PATTERN_CORES.map(c => c.name);
        return {
          id: `pfa1a_1_${core.name}_${tokSig(toks)}`,
          core, seq, coreNames, ansIdx: coreNames.indexOf(core.name)
        };
      });
      l1.forEach((it, idx) => {
        ctx.rec(1, idx + 1, `Identify the repeating core of pattern #${idx + 1}.`, it.core.name, "Repeating core");
      });
      const s1 = sheet(G, ctx, 1, "Identify & Describe Patterns", "Find the Repeating Core",
        "Look at each pattern strip. Find the shortest part that repeats over and over (the core).",
        key => grid(l1.map((it, idx) => qcell(idx + 1,
          `What is the repeating core?`,
          `${patternStripSvg(it.seq, { box: 28, gap: 4 })}` +
          choice(key, it.coreNames, it.ansIdx),
          true)), 2),
        `● ■ ● ■ ● ■ repeats <b>● ■</b> → core is <b>AB</b>.`
      );

      // L2: 6 items — Classify Repeating vs. Increasing (Growing) using shape strips, growing block towers, & number sequences
      const l2 = ctx.gen(6, (rng, i) => {
        const isGrow = i % 2 === 1;
        if (!isGrow) {
          const core = rng.pick(PATTERN_CORES);
          const toks = makeDistinctTokens(rng, 3);
          const seq = expandCore(core, toks, 6);
          return { id: `pfa1a_2_rep_${core.name}_${tokSig(toks)}`, isGrow: false, core, seq };
        }
        const useNums = i === 5;
        if (useNums) {
          const step = rng.pick([1, 2, 5, 10]);
          const start = step === 10 ? rng.int(1, 50) : step === 5 ? rng.int(1, 60) : rng.int(2, 40);
          const counts = [start, start + step, start + 2 * step, start + 3 * step];
          return { id: `pfa1a_2_gnum_${start}_${step}`, isGrow: true, useNums: true, step, counts };
        }
        const step = rng.pick([1, 2]);
        const start = step === 1 ? rng.int(1, 4) : rng.int(1, 3);
        const counts = [start, start + step, start + 2 * step, start + 3 * step];
        const col = rng.pick(ATTR_COLORS);
        const gShape = rng.pick(GROW_SHAPES);
        return { id: `pfa1a_2_grow_${start}_${step}_${col.key}_${gShape}`, isGrow: true, useNums: false, step, counts, col, gShape };
      });
      l2.forEach((it, idx) => {
        ctx.rec(2, idx + 1,
          it.isGrow ? `Pattern (${it.counts.join(", ")}): Repeating or Increasing?` : `Shape strip (${it.core.name}): Repeating or Increasing?`,
          it.isGrow ? "Increasing (Growing)" : "Repeating",
          it.isGrow ? `Grows by +${it.step}` : `Core ${it.core.name}`);
      });
      const s2 = sheet(G, ctx, 2, "Identify & Describe Patterns", "Repeating or Increasing?",
        "Decide whether each pattern repeats the same core or grows larger each step.",
        key => grid(l2.map((it, idx) => qcell(idx + 1,
          `Is this pattern repeating or increasing?`,
          (it.isGrow
            ? (it.useNums
              ? `<div class="big-eq">${it.counts.join(", ")}, …</div>`
              : growingBlocksSvg(it.counts, { unit: 8.5, fill: it.col.fill, stroke: it.col.stroke, shape: it.gShape }))
            : patternStripSvg(it.seq, { box: 27, gap: 4 })) +
          choice(key, ["Repeating", "Increasing (Growing)"], it.isGrow ? 1 : 0),
          true)), 2),
        `A <b>repeating</b> pattern uses the same core; an <b>increasing</b> pattern grows by a rule.`
      );

      // L3: 6 items — Describe the exact rule: 4 growing number rules (+1, +2, +5, +10) & 2 repeating cores
      const l3 = ctx.gen(6, (rng, i) => {
        const isGrow = i < 4;
        if (isGrow) {
          const step = [1, 2, 5, 10][i];
          const start = step === 10 ? rng.int(1, 55) : step === 5 ? rng.int(1, 70) : rng.int(1, 60);
          const nums = [start, start + step, start + 2 * step, start + 3 * step, start + 4 * step];
          const ruleOpts = ["Add 1 (+1)", "Add 2 (+2)", "Add 5 (+5)", "Add 10 (+10)"];
          return { id: `pfa1a_3_g_${start}_${step}`, isGrow: true, nums, step, ruleOpts, ansIdx: i };
        }
        const core = rng.pick(PATTERN_CORES);
        const toks = makeDistinctTokens(rng, 3);
        const seq = expandCore(core, toks, 6);
        const opts = PATTERN_CORES.map(c => `Core: ${c.name}`);
        return { id: `pfa1a_3_r_${core.name}_${tokSig(toks)}`, isGrow: false, core, seq, opts, ansIdx: PATTERN_CORES.indexOf(core) };
      });
      l3.forEach((it, idx) => {
        if (it.isGrow) {
          ctx.rec(3, idx + 1, `Describe the growing rule for ${it.nums.join(", ")}.`, `Add ${it.step} (+${it.step})`, "Increasing rule");
        } else {
          ctx.rec(3, idx + 1, `Describe the repeating core of pattern #${idx + 1}.`, `Core: ${it.core.name}`, "Repeating core");
        }
      });
      const s3 = sheet(G, ctx, 3, "Identify & Describe Patterns", "Describe the Pattern Rule",
        "Find the rule for each increasing number pattern or repeating shape pattern.",
        key => grid(l3.map((it, idx) => {
          if (it.isGrow) {
            return qcell(idx + 1,
              `What is the growing rule?`,
              `<div class="big-eq">${it.nums.join(", ")}, …</div>` +
              choice(key, it.ruleOpts, it.ansIdx),
              true);
          }
          return qcell(idx + 1,
            `What is the repeating core?`,
            `${patternStripSvg(it.seq, { box: 26, gap: 4 })}` +
            choice(key, it.opts, it.ansIdx),
            true);
        }), 2),
        `4, 6, 8, 10 → each number goes up by 2 → rule is <b>Add 2 (+2)</b>.`
      );

      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // ================================================================ 1.PFA.1.b
  // Extend repeating and increasing patterns
  register({
    code: "1.PFA.1.b",
    strand: "PFA",
    title: "Extend Patterns",
    levels: ["Extend Repeating Patterns", "Extend Increasing Patterns", "Extend by Two More Terms"],
    build(ctx) {
      // L1: 6 items — Extend repeating shape/color patterns (AB, AAB, ABB, ABC) -> pick next shape via choice()
      const l1 = ctx.gen(6, (rng, i) => {
        const core = PATTERN_CORES[i % 4];
        const toks = makeDistinctTokens(rng, 3);
        const showLen = core.pattern.length === 2 ? rng.pick([5, 6]) : rng.pick([6, 7, 8]);
        const full = expandCore(core, toks, showLen + 1);
        const shown = full.slice(0, showLen);
        const nextTok = full[showLen];
        const pool = rng.shuffle(toks);
        const ansIdx = pool.findIndex(t => t.shape === nextTok.shape && t.color === nextTok.color);
        return {
          id: `pfa1b_1_${core.name}_${showLen}_${tokSig(toks)}`,
          core, shown, nextTok, pool, ansIdx
        };
      });
      l1.forEach((it, idx) => {
        ctx.rec(1, idx + 1, `Extend the ${it.core.name} shape pattern (find next shape).`,
          tokenLabel(it.nextTok), `Core ${it.core.name}`);
      });
      const s1 = sheet(G, ctx, 1, "Extend Patterns", "Extend Repeating Shape Patterns",
        "Find the repeating core in each pattern, then choose the shape that comes next.",
        key => grid(l1.map((it, idx) => qcell(idx + 1,
          `What comes next in the pattern?`,
          `${patternStripSvg(it.shown, { box: 26, gap: 3, blanks: [it.nextTok], key })}` +
          choice(key, it.pool.map(t => `${tokenInlineSvg(t, 20)} ${COLOR_MAP[t.color].label}`), it.ansIdx),
          true)), 2),
        `Say the pattern out loud to hear which shape comes next.`
      );

      // L2: 6 items — Extend increasing patterns: 2 growing block towers (+1/+2) + 4 growing number sequences (+1/+2/+5/+10)
      const l2 = ctx.gen(6, (rng, i) => {
        const isBlocks = i < 2;
        if (isBlocks) {
          const step = i === 0 ? 1 : 2;
          const start = step === 1 ? rng.int(1, 4) : rng.int(1, 2);
          const counts = [start, start + step, start + 2 * step, start + 3 * step];
          const nextVal = start + 4 * step;
          const col = rng.pick(ATTR_COLORS);
          const gShape = rng.pick(GROW_SHAPES);
          return { id: `pfa1b_2_blk_${start}_${step}_${col.key}_${gShape}`, isBlocks: true, counts, nextVal, step, col, gShape };
        }
        const step = rng.pick([1, 2, 5, 10]);
        const start = step === 10 ? rng.int(2, 55) : step === 5 ? rng.int(2, 70) : rng.int(2, 55);
        const nums = [start, start + step, start + 2 * step, start + 3 * step];
        const nextVal = start + 4 * step;
        return { id: `pfa1b_2_num_${start}_${step}`, isBlocks: false, nums, nextVal, step };
      });
      l2.forEach((it, idx) => {
        if (it.isBlocks) {
          ctx.rec(2, idx + 1, `Growing towers (${it.counts.join(", ")}): how many blocks in the next tower?`,
            String(it.nextVal), `Rule: +${it.step}`);
        } else {
          ctx.rec(2, idx + 1, `Extend number pattern: ${it.nums.join(", ")}, ?`,
            String(it.nextVal), `Rule: +${it.step}`);
        }
      });
      const s2 = sheet(G, ctx, 2, "Extend Patterns", "Extend Increasing Patterns",
        "Find how much each pattern grows each step, then write the next number.",
        key => grid(l2.map((it, idx) => {
          if (it.isBlocks) {
            return qcell(idx + 1,
              `How many blocks go in the next tower?`,
              `${growingBlocksSvg(it.counts, { unit: 8, fill: it.col.fill, stroke: it.col.stroke, shape: it.gShape, nextVal: it.nextVal, key })}` +
              `<div class="qrow">Next tower: ${inp(key, it.nextVal, { sm: true, size: 3 })}</div>`,
              true);
          }
          return qcell(idx + 1,
            `Write the next number in the pattern:`,
            `<div class="big-eq">${it.nums.join(", ")}, ${inp(key, it.nextVal, { sm: true, size: 3 })}</div>`,
            true);
        }), 2),
        `2, 4, 6, 8 → add 2 each time → next is <b>10</b>.`
      );

      // L3: 6 items — Extend next TWO terms: 3 repeating patterns (shape pair choice) + 3 growing number patterns (+1, +2, +3, +5, +10)
      const l3 = ctx.gen(6, (rng, i) => {
        const isGrow = i >= 3;
        if (!isGrow) {
          const core = PATTERN_CORES[i % 4];
          const toks = makeDistinctTokens(rng, 3);
          const showLen = core.pattern.length === 2 ? rng.pick([5, 6]) : rng.pick([6, 7]);
          const full = expandCore(core, toks, showLen + 2);
          const shown = full.slice(0, showLen);
          const next2 = [full[showLen], full[showLen + 1]];
          const pairKey = p => `${p[0].shape}_${p[0].color}|${p[1].shape}_${p[1].color}`;
          const cands = [next2];
          const seen = new Set([pairKey(next2)]);
          for (let tries = 0; tries < 30 && cands.length < 3; tries++) {
            const p = [rng.pick(toks), rng.pick(toks)];
            const k = pairKey(p);
            if (!seen.has(k)) { seen.add(k); cands.push(p); }
          }
          const shCands = rng.shuffle(cands);
          const ansIdx = shCands.findIndex(p => pairKey(p) === pairKey(next2));
          return {
            id: `pfa1b_3_r_${core.name}_${showLen}_${tokSig(toks)}`,
            isGrow: false, core, shown, next2, shCands, ansIdx
          };
        }
        const step = rng.pick([1, 2, 3, 5, 10]);
        const start = step === 10 ? rng.int(2, 48) : step === 5 ? rng.int(2, 65) : rng.int(2, 55);
        const nums = [start, start + step, start + 2 * step, start + 3 * step];
        const n1 = start + 4 * step, n2 = start + 5 * step;
        return { id: `pfa1b_3_g_${start}_${step}`, isGrow: true, nums, n1, n2, step };
      });
      l3.forEach((it, idx) => {
        if (!it.isGrow) {
          ctx.rec(3, idx + 1, `Find the next 2 shapes in the ${it.core.name} pattern.`,
            `${tokenLabel(it.next2[0])}, ${tokenLabel(it.next2[1])}`, `Core ${it.core.name}`);
        } else {
          ctx.rec(3, idx + 1, `Extend by two terms: ${it.nums.join(", ")}, ?, ?`,
            `${it.n1}, ${it.n2}`, `Rule: +${it.step}`);
        }
      });
      const s3 = sheet(G, ctx, 3, "Extend Patterns", "Extend Two More Terms",
        "Find the NEXT TWO shapes or numbers in each repeating or increasing pattern.",
        key => grid(l3.map((it, idx) => {
          if (!it.isGrow) {
            return qcell(idx + 1,
              `Choose the next <b>two</b> shapes:`,
              `${patternStripSvg(it.shown, { box: 23, gap: 3, blanks: it.next2, key })}` +
              choice(key, it.shCands.map(p => `${tokenInlineSvg(p[0], 19)} ${tokenInlineSvg(p[1], 19)}`), it.ansIdx),
              true);
          }
          return qcell(idx + 1,
            `Write the next <b>two</b> numbers:`,
            `<div class="big-eq">${it.nums.join(", ")}, ${inp(key, it.n1, { sm: true, size: 2 })}, ${inp(key, it.n2, { sm: true, size: 2 })}</div>`,
            true);
        }), 2),
        `3, 5, 7, 9 → add 2 each time → <b>11, 13</b>.`
      );

      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // ================================================================ 1.PFA.1.c
  // Create a repeating or increasing pattern from a rule
  register({
    code: "1.PFA.1.c",
    strand: "PFA",
    title: "Create Patterns from Rules",
    levels: ["Build a Repeating Pattern", "Build an Increasing Pattern", "Match & Create Patterns"],
    build(ctx) {
      // L1: 6 items — Given a core rule (AB, AAB, ABB, ABC) and starter letters, complete the next 3 letters via inp
      const l1 = ctx.gen(6, (rng, i) => {
        const core = PATTERN_CORES[i % 4];
        const ls = rng.pick(PATTERN_LETTER_SETS);
        const givenLen = rng.pick([3, 4]);
        const mapLetter = idx => ls[idx];
        const ruleStr = core.pattern.map(mapLetter).join("");
        const full = range(0, givenLen + 2).map(k => mapLetter(core.pattern[k % core.pattern.length]));
        const given = full.slice(0, givenLen);
        const ans = full.slice(givenLen, givenLen + 3);
        return {
          id: `pfa1c_1_${core.name}_${ls.join("")}_${givenLen}`,
          core, ruleStr, given, ans
        };
      });
      l1.forEach((it, idx) => {
        ctx.rec(1, idx + 1, `Follow the ${it.ruleStr} rule: ${it.given.join(" ")} __ __ __`,
          it.ans.join(" "), `Core ${it.core.name}`);
      });
      const s1 = sheet(G, ctx, 1, "Create Patterns from Rules", "Complete a Repeating Pattern",
        "Follow each pattern rule to finish building the repeating pattern.",
        key => grid(l1.map((it, idx) => qcell(idx + 1,
          `Rule: Make a repeating <b>${it.ruleStr}</b> pattern:`,
          `<div class="big-eq" style="letter-spacing:0.06em">${it.given.join(" ")} ${inp(key, it.ans[0], { sm: true, size: 1 })} ${inp(key, it.ans[1], { sm: true, size: 1 })} ${inp(key, it.ans[2], { sm: true, size: 1 })}</div>`,
          true)), 2),
        `Rule <b>AAB</b>: A A B A <b>A B A</b>`
      );

      // L2: 6 items — Create an increasing number pattern from a start number and +1/+2/+5/+10 rule
      const l2 = ctx.gen(6, (rng, i) => {
        const step = i < 2 ? 1 : i < 4 ? 2 : rng.pick([2, 5, 10]);
        const start = step === 10 ? rng.int(1, 65) : step === 5 ? rng.int(1, 75) : rng.int(1, 65);
        const seq = [start, start + step, start + 2 * step, start + 3 * step];
        return { id: `pfa1c_2_${start}_${step}`, start, step, seq };
      });
      l2.forEach((it, idx) => {
        ctx.rec(2, idx + 1, `Create pattern: Start at ${it.start}, add ${it.step} each time (next 3 numbers).`,
          it.seq.slice(1).join(", "), `Start ${it.start}, +${it.step}`);
      });
      const s2 = sheet(G, ctx, 2, "Create Patterns from Rules", "Build an Increasing Pattern",
        "Start at the given number and follow the rule to create the next 3 numbers in each growing pattern.",
        key => grid(l2.map((it, idx) => qcell(idx + 1,
          `Start at <b>${it.start}</b>. Rule: <b>Add ${it.step}</b> each time.`,
          `<div class="big-eq">${it.start}, ${inp(key, it.seq[1], { sm: true, size: 2 })}, ${inp(key, it.seq[2], { sm: true, size: 2 })}, ${inp(key, it.seq[3], { sm: true, size: 2 })}</div>`,
          true)), 2),
        `Start at 4, Add 2 → 4, <b>6, 8, 10</b>.`
      );

      // L3: 6 items — 3 choose the shape pattern matching a named rule (AB/AAB/ABB/ABC) + 3 finish creating growing patterns
      const l3 = ctx.gen(6, (rng, i) => {
        if (i < 3) {
          const core = PATTERN_CORES[rng.int(0, 3)];
          const toks = makeDistinctTokens(rng, 3);
          const others = rng.shuffle(PATTERN_CORES.filter(c => c.name !== core.name)).slice(0, 2);
          const cands = rng.shuffle([core, ...others]).map(c => ({
            name: c.name,
            seq: expandCore(c, toks, 6)
          }));
          const ansIdx = cands.findIndex(c => c.name === core.name);
          return {
            id: `pfa1c_3_ch_${core.name}_${tokSig(toks)}`,
            isChoice: true, core, toks, cands, ansIdx
          };
        }
        const step = rng.pick([1, 2, 3]);
        const start = step === 3 ? rng.int(1, 2) : rng.int(1, 4);
        const counts = [start, start + step, start + 2 * step];
        const n1 = start + 3 * step, n2 = start + 4 * step;
        const col = rng.pick(ATTR_COLORS);
        const gShape = rng.pick(GROW_SHAPES);
        return { id: `pfa1c_3_gr_${start}_${step}_${col.key}_${gShape}`, isChoice: false, start, step, counts, n1, n2, col, gShape };
      });
      l3.forEach((it, idx) => {
        if (it.isChoice) {
          ctx.rec(3, idx + 1, `Choose the shape strip that follows the ${it.core.name} rule.`,
            `Option ${it.ansIdx + 1} (${it.core.name})`, `Core ${it.core.name}`);
        } else {
          ctx.rec(3, idx + 1, `Rule: Start at ${it.start}, grow by +${it.step}. Write the 4th and 5th counts.`,
            `${it.n1}, ${it.n2}`, `${it.counts.join(", ")}, ${it.n1}, ${it.n2}`);
        }
      });
      const s3 = sheet(G, ctx, 3, "Create Patterns from Rules", "Build & Verify Pattern Rules",
        "Choose the pattern that matches each repeating rule, then finish creating each growing pattern.",
        key => grid(l3.map((it, idx) => {
          if (it.isChoice) {
            return qcell(idx + 1,
              `Which strip makes an <b>${it.core.name}</b> pattern?`,
              choice(key, it.cands.map(c => patternStripSvg(c.seq, { box: 18, gap: 2 })), it.ansIdx),
              true);
          }
          return qcell(idx + 1,
            `Rule: Start at <b>${it.start}</b>, add <b>${it.step}</b> each tower:`,
            `${growingBlocksSvg(it.counts, { unit: 8, fill: it.col.fill, stroke: it.col.stroke, shape: it.gShape })}` +
            `<div class="qrow">Next two towers: ${inp(key, it.n1, { sm: true, size: 2 })} , ${inp(key, it.n2, { sm: true, size: 2 })}</div>`,
            true);
        }), 2),
        `Check that every cycle matches the exact repeating or growing rule.`
      );

      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // ================================================================ 1.PFA.1.d
  // Transfer a repeating or increasing pattern to a new representation (match() and choice())
  register({
    code: "1.PFA.1.d",
    strand: "PFA",
    title: "Transfer Patterns",
    levels: ["Shapes to Letters", "Match Pattern Representations", "Transfer Repeating & Growing Patterns"],
    build(ctx) {
      // L1: 6 items — Translate a visual shape/color pattern into the matching letter pattern via choice()
      const l1 = ctx.gen(6, (rng, i) => {
        const core = PATTERN_CORES[i % 4];
        const toks = makeDistinctTokens(rng, 3);
        const seq = expandCore(core, toks, 6);
        const opts = PATTERN_CORES.map(c => coreLettersStr(c, 6));
        const ansStr = coreLettersStr(core, 6);
        const shOpts = rng.shuffle(opts);
        return {
          id: `pfa1d_1_${core.name}_${tokSig(toks)}`,
          core, seq, ansStr, shOpts, ansIdx: shOpts.indexOf(ansStr)
        };
      });
      l1.forEach((it, idx) => {
        ctx.rec(1, idx + 1, `Transfer the shape pattern to letters.`, it.ansStr, `Core ${it.core.name}`);
      });
      const s1 = sheet(G, ctx, 1, "Transfer Patterns", "Shapes to Letters",
        "Transfer each shape pattern into the matching letter pattern.",
        key => grid(l1.map((it, idx) => qcell(idx + 1,
          `Which letter pattern matches these shapes?`,
          `${patternStripSvg(it.seq, { box: 26, gap: 4 })}` +
          choice(key, it.shOpts, it.ansIdx),
          true)), 2),
        `★ ★ ● ★ ★ ● transfers to <b>A A B A A B</b>.`
      );

      // L2: 5-pair match() — Connect 5 visual patterns (4 repeating + 1 growing) to transferred representations (new shapes/letters/numbers)
      const l2Pack = ctx.gen(1, rng => {
        const toksL = makeDistinctTokens(rng, 3);
        const toksR = makeDistinctTokens(rng, 3);
        const growStep = rng.pick([1, 2]);
        const growStart = growStep === 1 ? rng.int(1, 3) : rng.int(1, 2);
        const growCounts = [growStart, growStart + growStep, growStart + 2 * growStep, growStart + 3 * growStep];
        const growCol = rng.pick(ATTR_COLORS);
        const growShape = rng.pick(GROW_SHAPES);

        const pairs = [
          ...PATTERN_CORES.map((core, idx) => {
            const leftSeq = expandCore(core, toksL, 6);
            const rightHtml = idx % 2 === 0
              ? `<b>${coreLettersStr(core, 6)}</b>`
              : patternStripSvg(expandCore(core, toksR, 6), { box: 20, gap: 3 });
            return {
              l: patternStripSvg(leftSeq, { box: 20, gap: 3 }),
              r: rightHtml,
              plain: `${core.name} (${coreLettersStr(core, 6)})`
            };
          }),
          {
            l: growingBlocksSvg(growCounts, { unit: 7, fill: growCol.fill, stroke: growCol.stroke, shape: growShape, showNums: false }),
            r: `<b>${growCounts.join(", ")}</b> (+${growStep})`,
            plain: `Growing ${growCounts.join(", ")}`
          }
        ];
        const m = buildMatchData(rng, pairs);
        return {
          id: `pfa1d_2_${tokSig(toksL)}_${tokSig(toksR)}_${growStart}_${growStep}_${growShape}`,
          m
        };
      })[0];
      l2Pack.m.keyLines.forEach((line, idx) => {
        ctx.rec(2, idx + 1, `Match pattern #${idx + 1} to its transferred representation.`, line, "Pattern transfer");
      });
      const s2 = sheet(G, ctx, 2, "Transfer Patterns", "Match Pattern Representations",
        "Connect each pattern on the left to the same pattern shown a new way (letters, shapes, or numbers) on the right.",
        key => match(key, l2Pack.m.leftHtml, l2Pack.m.rightHtml, l2Pack.m.perm),
        `Two patterns match when they share the exact same repeating core or growing step!`
      );

      // L3: 6 items — Transfer shapes -> different shapes/colors (3 items, choice) AND growing blocks -> numbers (3 items, inp)
      const l3 = ctx.gen(6, (rng, i) => {
        const isGrow = i >= 3;
        if (!isGrow) {
          const core = PATTERN_CORES[i % 4];
          const srcToks = makeDistinctTokens(rng, 3);
          const dstToks = makeDistinctTokens(rng, 3);
          const srcSeq = expandCore(core, srcToks, 6);
          const otherCores = rng.shuffle(PATTERN_CORES.filter(c => c.name !== core.name)).slice(0, 2);
          const cands = rng.shuffle([core, ...otherCores]).map(c => ({
            name: c.name,
            seq: expandCore(c, dstToks, 6)
          }));
          const ansIdx = cands.findIndex(c => c.name === core.name);
          return {
            id: `pfa1d_3_r_${core.name}_${tokSig(srcToks)}_${tokSig(dstToks)}`,
            isGrow: false, core, srcSeq, cands, ansIdx
          };
        }
        const step = rng.pick([1, 2]);
        const start = step === 1 ? rng.int(1, 4) : rng.int(1, 3);
        const counts = [start, start + step, start + 2 * step, start + 3 * step];
        const col = rng.pick(ATTR_COLORS);
        const gShape = rng.pick(GROW_SHAPES);
        return { id: `pfa1d_3_g_${start}_${step}_${col.key}_${gShape}`, isGrow: true, counts, step, col, gShape };
      });
      l3.forEach((it, idx) => {
        if (!it.isGrow) {
          ctx.rec(3, idx + 1, `Transfer the ${it.core.name} shape pattern to a new shape set.`,
            `Option ${it.ansIdx + 1} (${it.core.name})`, "Shapes → Shapes");
        } else {
          ctx.rec(3, idx + 1, `Transfer the growing block towers into a number pattern.`,
            it.counts.join(", "), `Blocks → Numbers (+${it.step})`);
        }
      });
      const s3 = sheet(G, ctx, 3, "Transfer Patterns", "Transfer Repeating & Growing Patterns",
        "Choose the new shape strip with the same repeating pattern, or write the matching number pattern for each growing picture.",
        key => grid(l3.map((it, idx) => {
          if (!it.isGrow) {
            return qcell(idx + 1,
              `Which strip shows the <b>same</b> pattern?`,
              `${patternStripSvg(it.srcSeq, { box: 22, gap: 3 })}` +
              choice(key, it.cands.map(c => patternStripSvg(c.seq, { box: 17, gap: 2 })), it.ansIdx),
              true);
          }
          return qcell(idx + 1,
            `Write this growing pattern with <b>numbers</b>:`,
            `${growingBlocksSvg(it.counts, { unit: 7.5, fill: it.col.fill, stroke: it.col.stroke, shape: it.gShape, showNums: false })}` +
            `<div class="qrow">${it.counts.map(c => inp(key, c, { sm: true, size: 2 })).join(" , ")}</div>`,
            true);
        }), 2),
        `Count the blocks in each tower to transfer a picture pattern into numbers!`
      );

      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // ================================================================ 1.PFA.1 (Parent Review)
  register({
    code: "1.PFA.1",
    strand: "PFA",
    title: "Patterns Review",
    levels: ["Repeating Patterns Review", "Increasing Patterns Review", "Mixed Patterns Mastery"],
    parent: ["1.PFA.1.a", "1.PFA.1.b", "1.PFA.1.c", "1.PFA.1.d"],
    build(ctx) {
      // L1: 6 items reviewing repeating patterns across 1.PFA.1.a, b, c, d
      const r1 = ctx.gen(6, (rng, i) => {
        const core = PATTERN_CORES[i % 4];
        const toks = makeDistinctTokens(rng, 3);
        const seq6 = expandCore(core, toks, 6);
        const seq7 = expandCore(core, toks, 7);
        const pool = rng.shuffle(toks);
        const nextTok = seq7[6];
        const letterOpts = rng.shuffle(PATTERN_CORES.map(c => coreLettersStr(c, 6)));
        const ansLetter = coreLettersStr(core, 6);
        const ls = rng.pick(PATTERN_LETTER_SETS);
        const ruleStr = core.pattern.map(k => ls[k]).join("");
        const ruleFull = range(0, 5).map(k => ls[core.pattern[k % core.pattern.length]]);
        return {
          id: `pfa1_1_${i}_${core.name}_${tokSig(toks)}_${ls.join("")}`,
          kind: i, core, toks, seq6, nextTok, pool,
          nextIdx: pool.findIndex(t => t.shape === nextTok.shape && t.color === nextTok.color),
          letterOpts, letterIdx: letterOpts.indexOf(ansLetter), ansLetter,
          ruleStr, ruleFull
        };
      });
      ctx.rec(1, 1, `Identify repeating core.`, r1[0].core.name, "1.PFA.1.a");
      ctx.rec(1, 2, `Identify repeating core.`, r1[1].core.name, "1.PFA.1.a");
      ctx.rec(1, 3, `Extend repeating pattern.`, tokenLabel(r1[2].nextTok), "1.PFA.1.b");
      ctx.rec(1, 4, `Create repeating ${r1[3].ruleStr} letters.`, `${r1[3].ruleFull[4]} ${r1[3].ruleFull[5]}`, "1.PFA.1.c");
      ctx.rec(1, 5, `Transfer shape pattern to letters.`, r1[4].ansLetter, "1.PFA.1.d");
      ctx.rec(1, 6, `Extend repeating pattern.`, tokenLabel(r1[5].nextTok), "1.PFA.1.b");

      const coreNames = PATTERN_CORES.map(c => c.name);
      const s1 = sheet(G, ctx, 1, "Patterns Review", "Repeating Patterns Review",
        "Identify cores, extend, create, and transfer repeating patterns.",
        key => grid([
          qcell(1, `Find the repeating core:`,
            `${patternStripSvg(r1[0].seq6, { box: 26, gap: 3 })}${choice(key, coreNames, coreNames.indexOf(r1[0].core.name))}`, true),
          qcell(2, `Find the repeating core:`,
            `${patternStripSvg(r1[1].seq6, { box: 26, gap: 3 })}${choice(key, coreNames, coreNames.indexOf(r1[1].core.name))}`, true),
          qcell(3, `What shape comes next?`,
            `${patternStripSvg(r1[2].seq6, { box: 25, gap: 3, blanks: [r1[2].nextTok], key })}` +
            choice(key, r1[2].pool.map(t => `${tokenInlineSvg(t, 19)} ${COLOR_MAP[t.color].label}`), r1[2].nextIdx), true),
          qcell(4, `Finish the <b>${r1[3].ruleStr}</b> pattern:`,
            `<div class="big-eq">${r1[3].ruleFull.slice(0, 4).join(" ")} ${inp(key, r1[3].ruleFull[4], { sm: true, size: 1 })} ${inp(key, r1[3].ruleFull[5], { sm: true, size: 1 })}</div>`, true),
          qcell(5, `Transfer shapes to letters:`,
            `${patternStripSvg(r1[4].seq6, { box: 25, gap: 3 })}${choice(key, r1[4].letterOpts, r1[4].letterIdx)}`, true),
          qcell(6, `What shape comes next?`,
            `${patternStripSvg(r1[5].seq6, { box: 25, gap: 3, blanks: [r1[5].nextTok], key })}` +
            choice(key, r1[5].pool.map(t => `${tokenInlineSvg(t, 19)} ${COLOR_MAP[t.color].label}`), r1[5].nextIdx), true)
        ], 2),
        `Repeating patterns follow cores like <b>AB</b>, <b>AAB</b>, <b>ABB</b>, or <b>ABC</b>.`
      );

      // L2: 6 items reviewing increasing patterns (+1, +2, +5, +10) across 1.PFA.1.a, b, c, d
      const g2 = ctx.gen(6, (rng, i) => {
        const isVisual = (i === 1 || i === 5);
        const s = isVisual ? rng.pick([1, 2]) : (i === 4 ? rng.pick([2, 5, 10]) : rng.pick([1, 2, 5]));
        const start = isVisual
          ? (s === 1 ? rng.int(1, 4) : rng.int(1, 2))
          : (s === 10 ? rng.int(2, 55) : s === 5 ? rng.int(2, 70) : rng.int(2, 55));
        const seq = [start, start + s, start + 2 * s, start + 3 * s, start + 4 * s, start + 5 * s];
        const col = rng.pick(ATTR_COLORS);
        const gShape = rng.pick(GROW_SHAPES);
        return { id: `pfa1_2_${i}_${start}_${s}_${col.key}_${gShape}`, start, step: s, seq, col, gShape };
      });
      ctx.rec(2, 1, `Find growing rule for ${g2[0].seq.slice(0, 4).join(", ")}.`, `Add ${g2[0].step}`, "1.PFA.1.a");
      ctx.rec(2, 2, `Extend growing towers (${g2[1].seq.slice(0, 4).join(", ")}).`, String(g2[1].seq[4]), "1.PFA.1.b");
      ctx.rec(2, 3, `Extend number pattern ${g2[2].seq.slice(0, 4).join(", ")}, ?, ?`, `${g2[2].seq[4]}, ${g2[2].seq[5]}`, "1.PFA.1.b");
      ctx.rec(2, 4, `Create pattern: Start ${g2[3].start}, add ${g2[3].step}.`, g2[3].seq.slice(1, 4).join(", "), "1.PFA.1.c");
      ctx.rec(2, 5, `Find growing rule for ${g2[4].seq.slice(0, 4).join(", ")}.`, `Add ${g2[4].step}`, "1.PFA.1.a");
      ctx.rec(2, 6, `Transfer growing towers to numbers.`, g2[5].seq.slice(0, 4).join(", "), "1.PFA.1.d");

      const ruleOpts = ["Add 1 (+1)", "Add 2 (+2)", "Add 5 (+5)", "Add 10 (+10)"];
      const s2 = sheet(G, ctx, 2, "Patterns Review", "Increasing Patterns Review",
        "Identify, extend, create, and transfer increasing (growing) patterns.",
        key => grid([
          qcell(1, `What is the growing rule?`,
            `<div class="big-eq">${g2[0].seq.slice(0, 4).join(", ")}, …</div>` +
            choice(key, ruleOpts, [1, 2, 5, 10].indexOf(g2[0].step)), true),
          qcell(2, `How many blocks come next?`,
            `${growingBlocksSvg(g2[1].seq.slice(0, 4), { unit: 8, fill: g2[1].col.fill, stroke: g2[1].col.stroke, shape: g2[1].gShape, nextVal: g2[1].seq[4], key })}` +
            `<div class="qrow">Next: ${inp(key, g2[1].seq[4], { sm: true, size: 2 })} blocks</div>`, true),
          qcell(3, `Write the next two numbers:`,
            `<div class="big-eq">${g2[2].seq.slice(0, 4).join(", ")}, ${inp(key, g2[2].seq[4], { sm: true, size: 2 })}, ${inp(key, g2[2].seq[5], { sm: true, size: 2 })}</div>`, true),
          qcell(4, `Start at <b>${g2[3].start}</b>. Rule: <b>Add ${g2[3].step}</b>:`,
            `<div class="big-eq">${g2[3].start}, ${inp(key, g2[3].seq[1], { sm: true, size: 2 })}, ${inp(key, g2[3].seq[2], { sm: true, size: 2 })}, ${inp(key, g2[3].seq[3], { sm: true, size: 2 })}</div>`, true),
          qcell(5, `What is the growing rule?`,
            `<div class="big-eq">${g2[4].seq.slice(0, 4).join(", ")}, …</div>` +
            choice(key, ruleOpts, [1, 2, 5, 10].indexOf(g2[4].step)), true),
          qcell(6, `Write the block pattern as numbers:`,
            `${growingBlocksSvg(g2[5].seq.slice(0, 4), { unit: 8, fill: g2[5].col.fill, stroke: g2[5].col.stroke, shape: g2[5].gShape, showNums: false })}` +
            `<div class="qrow">${g2[5].seq.slice(0, 4).map(v => inp(key, v, { sm: true, size: 2 })).join(" , ")}</div>`, true)
        ], 2),
        `Find how much is added from one term to the next.`
      );

      // L3: 6 items — Mixed Patterns Mastery (repeating + increasing across all 4 sub-skills)
      const m3 = ctx.gen(1, rng => {
        const c1 = rng.pick(PATTERN_CORES);
        const c2 = rng.pick(PATTERN_CORES.filter(c => c.name !== c1.name));
        const t1 = makeDistinctTokens(rng, 3);
        const t2 = makeDistinctTokens(rng, 3);
        const t3 = makeDistinctTokens(rng, 3);
        const stepA = rng.pick([1, 2]);
        const startA = stepA === 1 ? rng.int(1, 4) : rng.int(1, 2);
        const seqA = [startA, startA + stepA, startA + 2 * stepA, startA + 3 * stepA];
        const stepD = stepA === 1 ? 2 : 1;
        const startD = stepD === 1 ? rng.int(1, 4) : rng.int(1, 2);
        const seqD = [startD, startD + stepD, startD + 2 * stepD, startD + 3 * stepD, startD + 4 * stepD];
        const stepB = rng.pick([2, 3, 5, 10]);
        const startB = stepB === 10 ? rng.int(2, 45) : stepB === 5 ? rng.int(2, 60) : rng.int(3, 45);
        const seqB = [startB, startB + stepB, startB + 2 * stepB, startB + 3 * stepB, startB + 4 * stepB, startB + 5 * stepB];
        const stepC = rng.pick([1, 2, 5]);
        const startC = stepC === 5 ? rng.int(2, 65) : rng.int(4, 55);
        const seqC = [startC, startC + stepC, startC + 2 * stepC, startC + 3 * stepC];
        const srcSeq = expandCore(c2, t2, 6);
        const otherCores = rng.shuffle(PATTERN_CORES.filter(c => c.name !== c2.name)).slice(0, 2);
        const xferCands = rng.shuffle([c2, ...otherCores]).map(c => ({ name: c.name, seq: expandCore(c, t3, 6) }));
        const xferIdx = xferCands.findIndex(c => c.name === c2.name);
        const extSeq = expandCore(c1, t1, 7);
        const extPool = rng.shuffle(t1);
        const extIdx = extPool.findIndex(t => t.shape === extSeq[6].shape && t.color === extSeq[6].color);
        const cols = rng.shuffle(ATTR_COLORS);
        const colA = cols[0], colD = cols[1];
        const shA = rng.pick(GROW_SHAPES), shD = rng.pick(GROW_SHAPES);
        return {
          id: `pfa1_3_${c1.name}_${c2.name}_${tokSig(t1)}_${startA}_${stepA}_${startB}_${stepB}_${startC}_${stepC}_${startD}_${stepD}`,
          c1, c2, t1, extSeq, extPool, extIdx,
          srcSeq, xferCands, xferIdx,
          startA, stepA, seqA, colA, shA,
          startD, stepD, seqD, colD, shD,
          startB, stepB, seqB,
          startC, stepC, seqC
        };
      })[0];

      ctx.rec(3, 1, `Repeating vs Increasing: towers (${m3.seqA.join(", ")}).`, "Increasing (Growing)", "1.PFA.1.a");
      ctx.rec(3, 2, `Extend repeating ${m3.c1.name} pattern.`, tokenLabel(m3.extSeq[6]), "1.PFA.1.b");
      ctx.rec(3, 3, `Extend number pattern ${m3.seqB.slice(0, 4).join(", ")}, ?, ?`, `${m3.seqB[4]}, ${m3.seqB[5]}`, "1.PFA.1.b");
      ctx.rec(3, 4, `Create pattern: Start ${m3.startC}, add ${m3.stepC}.`, m3.seqC.slice(1).join(", "), "1.PFA.1.c");
      ctx.rec(3, 5, `Transfer ${m3.c2.name} shape pattern to new shapes.`, `Option ${m3.xferIdx + 1} (${m3.c2.name})`, "1.PFA.1.d");
      ctx.rec(3, 6, `Find next tower in growing pattern (${m3.seqD.slice(0, 4).join(", ")}).`, String(m3.seqD[4]), "1.PFA.1.b");

      const s3 = sheet(G, ctx, 3, "Patterns Review", "Mixed Patterns Mastery",
        "Solve each repeating and increasing pattern challenge.",
        key => grid([
          qcell(1, `Is this repeating or increasing?`,
            `${growingBlocksSvg(m3.seqA, { unit: 8, fill: m3.colA.fill, stroke: m3.colA.stroke, shape: m3.shA })}` +
            choice(key, ["Repeating", "Increasing (Growing)"], 1), true),
          qcell(2, `What comes next in the <b>${m3.c1.name}</b> pattern?`,
            `${patternStripSvg(m3.extSeq.slice(0, 6), { box: 24, gap: 3, blanks: [m3.extSeq[6]], key })}` +
            choice(key, m3.extPool.map(t => `${tokenInlineSvg(t, 19)} ${COLOR_MAP[t.color].label}`), m3.extIdx), true),
          qcell(3, `Extend by two more numbers:`,
            `<div class="big-eq">${m3.seqB.slice(0, 4).join(", ")}, ${inp(key, m3.seqB[4], { sm: true, size: 2 })}, ${inp(key, m3.seqB[5], { sm: true, size: 2 })}</div>`, true),
          qcell(4, `Start at <b>${m3.startC}</b>. Rule: <b>Add ${m3.stepC}</b>:`,
            `<div class="big-eq">${m3.startC}, ${inp(key, m3.seqC[1], { sm: true, size: 2 })}, ${inp(key, m3.seqC[2], { sm: true, size: 2 })}, ${inp(key, m3.seqC[3], { sm: true, size: 2 })}</div>`, true),
          qcell(5, `Transfer to the matching shape strip:`,
            `${patternStripSvg(m3.srcSeq, { box: 21, gap: 2 })}` +
            choice(key, m3.xferCands.map(c => patternStripSvg(c.seq, { box: 17, gap: 2 })), m3.xferIdx), true),
          qcell(6, `How many blocks in the 5th tower?`,
            `${growingBlocksSvg(m3.seqD.slice(0, 4), { unit: 8, fill: m3.colD.fill, stroke: m3.colD.stroke, shape: m3.shD, nextVal: m3.seqD[4], key })}` +
            `<div class="qrow">5th tower: ${inp(key, m3.seqD[4], { sm: true, size: 2 })} blocks</div>`, true)
        ], 2),
        `Check if the pattern <b>repeats</b> a core or <b>increases</b> by a constant step.`
      );

      return { 1: s1, 2: s2, 3: s3 };
    }
  });
})();
