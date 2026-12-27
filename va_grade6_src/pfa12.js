// ============================================================================================
// 6.PFA.1 & 6.PFA.2 — RATIOS & PROPORTIONAL RELATIONSHIPS (13 codes)
// ============================================================================================
"use strict";

const PFA12_RATIO_PAIRS = [
  { a: "apples", b: "oranges", sa: "apple", sb: "orange", place: "fruit bowl", whole: "fruits" },
  { a: "dogs", b: "cats", sa: "dog", sb: "cat", place: "shelter", whole: "pets" },
  { a: "pencils", b: "pens", sa: "pencil", sb: "pen", place: "pencil box", whole: "writing tools" },
  { a: "red marbles", b: "blue marbles", sa: "red marble", sb: "blue marble", place: "jar", whole: "marbles" },
  { a: "boys", b: "girls", sa: "boy", sb: "girl", place: "classroom", whole: "students" },
  { a: "violins", b: "flutes", sa: "violin", sb: "flute", place: "orchestra", whole: "instruments" },
  { a: "soccer balls", b: "basketballs", sa: "soccer ball", sb: "basketball", place: "gym bin", whole: "balls" },
  { a: "muffins", b: "bagels", sa: "muffin", sb: "bagel", place: "bakery tray", whole: "pastries" },
  { a: "oaks", b: "pines", sa: "oak", sb: "pine", place: "park", whole: "trees" },
  { a: "markers", b: "crayons", sa: "marker", sb: "crayon", place: "art box", whole: "supplies" },
  { a: "cars", b: "trucks", sa: "car", sb: "truck", place: "parking lot", whole: "vehicles" },
  { a: "forks", b: "spoons", sa: "fork", sb: "spoon", place: "drawer", whole: "utensils" },
  { a: "fiction books", b: "nonfiction books", sa: "fiction book", sb: "nonfiction book", place: "shelf", whole: "books" },
  { a: "daisies", b: "roses", sa: "daisy", sb: "rose", place: "bouquet", whole: "flowers" },
  { a: "cats", b: "birds", sa: "cat", sb: "bird", place: "pet shop", whole: "animals" },
  { a: "guitars", b: "drums", sa: "guitar", sb: "drum", place: "music room", whole: "instruments" },
  { a: "hoodies", b: "jackets", sa: "hoodie", sb: "jacket", place: "coat rack", whole: "coats" },
  { a: "chairs", b: "desks", sa: "chair", sb: "desk", place: "room", whole: "pieces" },
  { a: "notebooks", b: "folders", sa: "notebook", sb: "folder", place: "backpack", whole: "supplies" },
  { a: "pennies", b: "nickels", sa: "penny", sb: "nickel", place: "coin jar", whole: "coins" },
  { a: "frogs", b: "turtles", sa: "frog", sb: "turtle", place: "pond", whole: "animals" },
  { a: "tacos", b: "burritos", sa: "taco", sb: "burrito", place: "platter", whole: "entrees" },
  { a: "tiles", b: "bricks", sa: "tile", sb: "brick", place: "stack", whole: "blocks" },
  { a: "beads", b: "charms", sa: "bead", sb: "charm", place: "craft kit", whole: "pieces" },
  { a: "pears", b: "peaches", sa: "pear", sb: "peach", place: "basket", whole: "fruits" },
  { a: "wins", b: "losses", sa: "win", sb: "loss", place: "season", whole: "games" },
  { a: "goldfish", b: "guppies", sa: "goldfish", sb: "guppy", place: "aquarium", whole: "fish" },
  { a: "novels", b: "comics", sa: "novel", sb: "comic", place: "bookcase", whole: "books" }
];

const PFA12_MIXTURES = [
  { name: "smoothie", h1: "Berries", h2: "Yogurt", u1: "cups berries", u2: "cups yogurt", unit2: "cups", verb: "uses" },
  { name: "green paint", h1: "Blue", h2: "Yellow", u1: "parts blue", u2: "parts yellow", unit2: "parts", verb: "mixes" },
  { name: "bakery box", h1: "Muffins", h2: "Cookies", u1: "muffins", u2: "cookies", unit2: "cookies", verb: "packs" },
  { name: "map scale", h1: "Inches", h2: "Miles", u1: "inches", u2: "miles", unit2: "miles", verb: "uses" },
  { name: "fruit punch", h1: "Juice", h2: "Water", u1: "cups juice", u2: "cups water", unit2: "cups", verb: "mixes" },
  { name: "field trip", h1: "Adults", h2: "Students", u1: "adults", u2: "students", unit2: "students", verb: "needs" },
  { name: "trail mix", h1: "Peanuts", h2: "Raisins", u1: "cups peanuts", u2: "cups raisins", unit2: "cups", verb: "uses" },
  { name: "lemonade", h1: "Lemons", h2: "Water", u1: "cups lemon", u2: "cups water", unit2: "cups", verb: "mixes" },
  { name: "purple paint", h1: "Red", h2: "Blue", u1: "parts red", u2: "parts blue", unit2: "parts", verb: "mixes" },
  { name: "pancake mix", h1: "Flour", h2: "Milk", u1: "cups flour", u2: "cups milk", unit2: "cups", verb: "uses" },
  { name: "snack pack", h1: "Pretzels", h2: "Crackers", u1: "pretzels", u2: "crackers", unit2: "crackers", verb: "packs" },
  { name: "craft kit", h1: "Beads", h2: "Charms", u1: "beads", u2: "charms", unit2: "charms", verb: "includes" },
  { name: "cocoa mix", h1: "Cocoa", h2: "Milk", u1: "scoops cocoa", u2: "cups milk", unit2: "cups", verb: "uses" },
  { name: "rice dish", h1: "Rice", h2: "Water", u1: "cups rice", u2: "cups water", unit2: "cups", verb: "uses" },
  { name: "garden bed", h1: "Roses", h2: "Tulips", u1: "roses", u2: "tulips", unit2: "tulips", verb: "plants" },
  { name: "concrete mix", h1: "Sand", h2: "Gravel", u1: "bags sand", u2: "bags gravel", unit2: "bags", verb: "uses" }
];

const PFA12_UNIT_RATES = [
  { subj: "A car drives", y: "miles", x: "hours", x1: "hour", hX: "Hours", hY: "Miles", rates: [30, 35, 40, 45, 50, 55, 60, 65], money: false },
  { subj: "Apples cost", y: "dollars", x: "pounds", x1: "pound", hX: "Pounds", hY: "Cost", rates: [2, 2.5, 3, 3.5, 4, 4.5, 5], money: true },
  { subj: "A printer prints", y: "pages", x: "minutes", x1: "minute", hX: "Minutes", hY: "Pages", rates: [6, 8, 9, 10, 12, 15, 18, 20, 24], money: false },
  { subj: "A baker makes", y: "muffins", x: "pans", x1: "pan", hX: "Pans", hY: "Muffins", rates: [6, 8, 9, 10, 12, 14, 16, 18], money: false },
  { subj: "A typist types", y: "words", x: "minutes", x1: "minute", hX: "Minutes", hY: "Words", rates: [30, 35, 40, 45, 50, 55, 60, 65], money: false },
  { subj: "A swimmer swims", y: "laps", x: "minutes", x1: "minute", hX: "Minutes", hY: "Laps", rates: [2, 3, 4, 5, 6, 7, 8], money: false },
  { subj: "Tickets cost", y: "dollars", x: "tickets", x1: "ticket", hX: "Tickets", hY: "Cost", rates: [4, 5, 6, 7, 8, 9, 10, 12, 15], money: true },
  { subj: "A walker takes", y: "steps", x: "minutes", x1: "minute", hX: "Minutes", hY: "Steps", rates: [40, 45, 50, 55, 60, 65], money: false },
  { subj: "A pump moves", y: "gallons", x: "hours", x1: "hour", hX: "Hours", hY: "Gallons", rates: [8, 10, 12, 15, 18, 20, 24, 30], money: false },
  { subj: "A maker strings", y: "beads", x: "bracelets", x1: "bracelet", hX: "Bracelets", hY: "Beads", rates: [10, 12, 14, 15, 16, 18, 20, 24], money: false },
  { subj: "A farm packs", y: "apples", x: "bags", x1: "bag", hX: "Bags", hY: "Apples", rates: [4, 5, 6, 8, 9, 10, 12, 15], money: false },
  { subj: "Shirts cost", y: "dollars", x: "shirts", x1: "shirt", hX: "Shirts", hY: "Cost", rates: [8, 10, 12, 14, 15, 16, 18, 20, 24], money: true },
  { subj: "A pack holds", y: "stickers", x: "sheets", x1: "sheet", hX: "Sheets", hY: "Stickers", rates: [8, 10, 12, 15, 16, 18, 20, 24], money: false },
  { subj: "A shop packs", y: "cookies", x: "boxes", x1: "box", hX: "Boxes", hY: "Cookies", rates: [6, 8, 10, 12, 14, 15, 16, 18], money: false },
  { subj: "A player scores", y: "points", x: "games", x1: "game", hX: "Games", hY: "Points", rates: [4, 6, 8, 10, 12, 14, 16, 18, 20], money: false },
  { subj: "A gardener sows", y: "seeds", x: "packets", x1: "packet", hX: "Packets", hY: "Seeds", rates: [10, 12, 15, 16, 20, 24, 25, 30], money: false },
  { subj: "A case holds", y: "bottles", x: "packs", x1: "pack", hX: "Packs", hY: "Bottles", rates: [4, 6, 8, 10, 12, 15, 16], money: false },
  { subj: "A runner sprints", y: "meters", x: "seconds", x1: "second", hX: "Seconds", hY: "Meters", rates: [3, 4, 5, 6, 7, 8, 9], money: false },
  { subj: "An app plays", y: "songs", x: "playlists", x1: "playlist", hX: "Playlists", hY: "Songs", rates: [8, 10, 12, 14, 15, 16, 18, 20], money: false },
  { subj: "A tutor earns", y: "dollars", x: "hours", x1: "hour", hX: "Hours", hY: "Pay", rates: [12, 14, 15, 16, 18, 20, 22, 24, 25, 30], money: true },
  { subj: "A hiker walks", y: "miles", x: "hours", x1: "hour", hX: "Hours", hY: "Miles", rates: [2, 3, 4, 5, 6, 7], money: false },
  { subj: "Notebooks cost", y: "dollars", x: "notebooks", x1: "notebook", hX: "Notebooks", hY: "Cost", rates: [2, 2.5, 3, 3.5, 4, 4.5, 5, 6], money: true },
  { subj: "A car goes", y: "miles", x: "gallons", x1: "gallon", hX: "Gallons", hY: "Miles", rates: [20, 22, 24, 25, 28, 30, 32, 35, 40], money: false },
  { subj: "A cyclist rides", y: "miles", x: "hours", x1: "hour", hX: "Hours", hY: "Miles", rates: [8, 9, 10, 12, 14, 15, 16, 18], money: false }
];

const PFA12_BUY_ITEMS = [
  { pl: "apples", sg: "apple", prices: [45, 50, 55, 60, 65, 70, 75, 80, 85, 90] },
  { pl: "markers", sg: "marker", prices: [40, 45, 50, 55, 60, 65, 70, 75, 80, 90] },
  { pl: "muffins", sg: "muffin", prices: [75, 80, 90, 100, 110, 120, 125, 140, 150] },
  { pl: "notebooks", sg: "notebook", prices: [80, 90, 100, 115, 120, 125, 130, 140, 150, 160] },
  { pl: "pens", sg: "pen", prices: [35, 40, 45, 50, 55, 60, 65, 70, 75, 80] },
  { pl: "bagels", sg: "bagel", prices: [60, 65, 70, 75, 80, 85, 90, 95, 100, 110] },
  { pl: "granola bars", sg: "bar", prices: [40, 45, 50, 55, 60, 65, 70, 75, 80, 85] },
  { pl: "folders", sg: "folder", prices: [30, 35, 40, 45, 50, 55, 60, 65, 70, 75] },
  { pl: "juice boxes", sg: "box", prices: [35, 40, 45, 50, 55, 60, 65, 70, 75] },
  { pl: "batteries", sg: "battery", prices: [45, 50, 55, 60, 65, 70, 75, 80, 90] },
  { pl: "pencils", sg: "pencil", prices: [20, 25, 30, 35, 40, 45, 50, 55, 60] },
  { pl: "cans of soup", sg: "can", prices: [75, 80, 85, 90, 95, 100, 110, 120, 125, 140] }
];

function pfa12Coprime(rng, lo = 2, hi = 9) {
  for (let i = 0; i < 80; i++) {
    const a = rng.int(lo, hi), b = rng.int(lo, hi);
    if (a !== b && gcd(a, b) === 1) return [a, b];
  }
  return [2, 3];
}

function pfa12RateText(u, r, d) {
  const tot = Math.round(r * d * 100) / 100;
  if (u.money) {
    const totStr = Number.isInteger(tot) ? `$${tot}` : `$${tot.toFixed(2)}`;
    const unitStr = `$${r.toFixed(2)} per ${u.x1}`;
    const s = u.subj.includes("earns")
      ? `${u.subj} ${totStr} in ${d} ${u.x}`
      : `${totStr} for ${d} ${u.x}`;
    return { s, totStr, unitStr };
  }
  const s = `${fmtDec(tot, 2)} ${u.y} ${u.x === "hours" || u.x === "minutes" || u.x === "seconds" ? "in" : u.x === "gallons" ? "on" : "for"} ${d} ${u.x}`;
  const unitStr = `${fmtDec(r, 2)} ${u.y} per ${u.x1}`;
  return { s, totStr: fmtDec(tot, 2), unitStr };
}

// ---------------------------------------------------------------- 6.PFA.1.a  Represent relationships using ratios
function buildPFA1a(ctx) {
  const t = "Represent Ratios with Models";
  const askModes = [
    (a, b) => ({ l1: "Circles to squares", a1: `${a}:${b}`, l2: "Circles to all shapes", a2: `${a}:${a + b}` }),
    (a, b) => ({ l1: "Squares to circles", a1: `${b}:${a}`, l2: "Squares to all shapes", a2: `${b}:${a + b}` }),
    (a, b) => ({ l1: "Circles to squares", a1: `${a}:${b}`, l2: "Squares to all shapes", a2: `${b}:${a + b}` }),
    (a, b) => ({ l1: "Squares to circles", a1: `${b}:${a}`, l2: "Circles to all shapes", a2: `${a}:${a + b}` })
  ];
  const it1 = ctx.gen(6, (rng, idx) => {
    const a = rng.int(1, 8), b = rng.int(1, 8);
    if (a + b > 13 || a === b) return null;
    const modeIdx = (idx + rng.int(0, 3)) % askModes.length;
    const m = askModes[modeIdx](a, b);
    const sz = a + b > 10 ? 11 : 13;
    return {
      id: `pfa1a1:${a}:${b}:${modeIdx}`,
      q: `Model has ${a} circles and ${b} squares. ${m.l1} and ${m.l2}?`,
      a: `${m.a1} and ${m.a2}`, note: `Total shapes = ${a + b}`,
      html: k => `<div class="stack"><div class="svgwrap">${ratioModelSVG(a, b, { s: sz })}</div><div class="row"><span>${m.l1}:</span>${blank(k, m.a1, "xs")}</div><div class="row"><span>${m.l2}:</span>${blank(k, m.a2, "xs")}</div></div>`
    };
  }, x => x.id);
  recItems(ctx, 1, it1);
  const s1 = sheet(ctx, 1, t, "Ratios from models", "Count the shaded circles and white squares in each model. Write each ratio in the exact order asked.",
    k => wpCells(numbered(it1.map(it => it.html(k))), ROWS3),
    [`<span class="svgwrap">${ratioModelSVG(3, 2, { s: 11 })}</span><span>Circles to squares = <b>3:2</b>; circles to all = <b>3:5</b>.</span>`, "3 circles, 2 squares → 3:2 and 3:5."], PB);

  // L2: Simplify ratios (k*sa : k*sb with gcd(sa,sb)=1, k in 2..9)
  const it2 = ctx.gen(8, rng => {
    const [sa, sb] = pfa12Coprime(rng, 1, 9);
    const k = rng.int(2, 9);
    const a = sa * k, b = sb * k;
    if (a > 72 || b > 72) return null;
    return {
      id: `pfa1a2:${a}:${b}`,
      q: `Simplify the ratio ${a}:${b}`, a: `${sa}:${sb}`, note: `÷ ${k}`, a0: a, b0: b, g: k
    };
  }, x => x.id);
  recItems(ctx, 2, it2);
  const s2 = sheet(ctx, 2, t, "Simplify ratios", "Divide both parts of each ratio by their greatest common factor to write the ratio in simplest form.",
    k => g2(it2.map((it, i) => eqrow(i + 1, `<span class="eqbig">${it.a0}:${it.b0}${EQ}${blank(k, it.a, "xs")}</span>`, k, `÷ ${it.g}`))),
    [`<span>8:12 → divide both numbers by 4 → <b>2:3</b>.</span>`, "8:12 = 2:3."]);

  // L3: Parametric ratio reasoning
  const colorSets = [
    ["red", "blue", "green", "tiles"], ["red", "yellow", "blue", "beads"],
    ["green", "orange", "purple", "marbles"], ["red", "white", "black", "buttons"],
    ["blue", "pink", "yellow", "cubes"], ["red", "green", "gold", "tokens"]
  ];
  const l3a = ctx.gen(1, rng => {
    const [c1, c2, c3, obj] = rng.pick(colorSets);
    const r = rng.int(2, 10), bl = rng.int(2, 10), gr = rng.int(2, 10);
    const tot = r + bl + gr;
    const g1 = gcd(bl, gr), g2 = gcd(r, tot);
    if (g2 < 2 || bl === gr) return null;
    const a1 = `${bl / g1}:${gr / g1}`, a2 = `${r / g2}:${tot / g2}`;
    return {
      id: `pfa1a3a:${c1}:${r}:${bl}:${gr}`,
      q: `A bag has ${r} ${c1}, ${bl} ${c2}, and ${gr} ${c3} ${obj}. Write ${c2} to ${c3} and ${c1} to all ${obj} in simplest form.`,
      a: `${a1} and ${a2}`, note: `${r}:${tot} = ${a2}`,
      html: k => cellbox(k, `A bag has <b>${r} ${c1}, ${bl} ${c2}, and ${gr} ${c3}</b> ${obj}. Write each ratio in simplest form:`, `<div class="row"><span>${c2[0].toUpperCase() + c2.slice(1)} to ${c3}:</span>${blank(k, a1, "xs")}</div><div class="row"><span>${c1[0].toUpperCase() + c1.slice(1)} to all ${obj}:</span>${blank(k, a2, "xs")}</div>`, "", `${r}:${tot} = ${a2}`)
    };
  }, x => x.id)[0];

  const l3b = ctx.gen(1, rng => {
    const [a, b] = pfa12Coprime(rng, 2, 11);
    const p = rng.pick(PFA12_RATIO_PAIRS);
    return {
      id: `pfa1a3b:${a}:${b}:${p.a}`,
      q: `Is the ratio ${a}:${b} the same as ${b}:${a} for ${p.a} to ${p.b}? Explain why order matters.`,
      a: `No (${a} ${p.a} per ${b} ${p.b} vs ${b} ${p.a} per ${a} ${p.b}).`, note: "",
      html: k => cellbox(k, `For ${p.a} to ${p.b}, is <b>${a}:${b}</b> the same as <b>${b}:${a}</b>? Explain why order matters.`, `<div class="row">${words(k, ["Yes", "No"], 1)}</div>`, wline(k), `${a}:${b} compares ${a} ${p.a} to ${b} ${p.b}; ${b}:${a} reverses them.`)
    };
  }, x => x.id)[0];

  const l3c = ctx.gen(1, rng => {
    const p = rng.pick(PFA12_RATIO_PAIRS);
    const [sa, sb] = pfa12Coprime(rng, 2, 9);
    const mult = rng.int(2, 5);
    const av = sa * mult, bv = sb * mult, tot = av + bv;
    return {
      id: `pfa1a3c:${p.place}:${av}:${bv}`,
      q: `In a ${p.place} of ${tot} ${p.whole}, ${av} are ${p.a} and the rest are ${p.b}. Ratio of ${p.b} to ${p.a} in simplest form?`,
      a: `${sb}:${sa}`, note: `${tot}−${av} = ${bv} ${p.b}; ${bv}:${av} = ${sb}:${sa}`,
      html: k => wpBody(k, { text: `In a ${p.place} of <b>${tot} ${p.whole}</b>, <b>${av}</b> are ${p.a} and the rest are ${p.b}. <b>Find the ratio of ${p.b} to ${p.a} in simplest form.</b>`, ans: `${sb}:${sa}`, steps: `${tot}−${av} = ${bv} ${p.b}; ${bv}:${av} = ${sb}:${sa}` })
    };
  }, x => x.id)[0];

  const l3d = ctx.gen(1, rng => {
    const [a, b] = pfa12Coprime(rng, 2, 11);
    return {
      id: `pfa1a3d:${a}:${b}`,
      q: `Write two different ratios that are equivalent to ${a}:${b}.`,
      a: `Example: ${a * 2}:${b * 2} and ${a * 3}:${b * 3}`, note: "Multiply both parts by the same nonzero whole number.",
      html: k => cellbox(k, `Write <b>two ratios</b> equivalent to <b>${a}:${b}</b>.`, "", `<div class="row">${blank(k, `Example: ${a * 2}:${b * 2}`, "s")}<span>and</span>${blank(k, `Example: ${a * 3}:${b * 3}`, "s")}</div>`)
    };
  }, x => x.id)[0];

  const it3 = [l3a, l3b, l3c, l3d];
  recItems(ctx, 3, it3, true);
  const s3 = sheet(ctx, 3, t, "Ratio reasoning", "Watch the order of quantities and simplify ratios when asked.",
    k => wpCells(lettered(it3.map(it => it.html(k))), ROWS2),
    [`<span>Order matters! "Girls to boys" puts girls FIRST and boys SECOND.</span>`, "Match the order of words in the question."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "6.PFA.1.a", strand: "PFA", title: "Represent Ratios with Models", levels: ["Ratios from models", "Simplify ratios", "Ratio reasoning"], build: buildPFA1a });

// ---------------------------------------------------------------- 6.PFA.1.b  Three ratio notations: a/b, a:b, a to b
function buildPFA1b(ctx) {
  const t = "Three Ways to Write a Ratio";
  const it1 = ctx.gen(5, rng => {
    const p = rng.pick(PFA12_RATIO_PAIRS);
    const [a, b] = pfa12Coprime(rng, 2, 15);
    const s = `${a} ${p.a} and ${b} ${p.b}`;
    const ask = `${p.a} to ${p.b}`;
    return {
      id: `pfa1b1:${p.a}:${a}:${b}`,
      q: `${s} (${ask}): write in 3 notations`,
      a: `${a} to ${b}, ${a}:${b}, ${a}/${b}`, note: "", s, ask, a0: a, b0: b
    };
  }, x => x.id);
  recItems(ctx, 1, it1);
  const s1 = sheet(ctx, 1, t, "Write all three notations", "Write each ratio in all three notations: words (a to b), colon (a:b), and fraction (a/b).",
    k => `<table class="tbl" style="width:100%;margin-top:6pt"><tr><th>Situation</th><th>a to b</th><th>a : b</th><th>a / b</th></tr>` +
      it1.map(it => `<tr><td style="text-align:left;font-size:11.5pt">${it.s} (<b>${it.ask}</b>)</td><td>${blank(k, `${it.a0} to ${it.b0}`, "s")}</td><td>${blank(k, `${it.a0}:${it.b0}`, "xs")}</td><td>${blank(k, frac(it.a0, it.b0), "xs")}</td></tr>`).join("") +
      `</table>`,
    [`<span>4 books and 9 magazines → <b>4 to 9</b>, <b>4:9</b>, and <b>${frac(4, 9)}</b>.</span>`, "4 to 9, 4:9, 4/9."]);

  // L2: Reverse order & simplify all 3 notations
  const it2 = ctx.gen(5, rng => {
    const p = rng.pick(PFA12_RATIO_PAIRS);
    const [sa, sb] = pfa12Coprime(rng, 1, 9);
    const mult = rng.int(2, 6);
    const av = sa * mult, bv = sb * mult;
    const rev = rng.int(0, 1) === 1;
    const ask = rev ? `${p.b} to ${p.a}` : `${p.a} to ${p.b}`;
    const r1 = rev ? sb : sa, r2 = rev ? sa : sb;
    const s = `${av} ${p.a} and ${bv} ${p.b}`;
    return {
      id: `pfa1b2:${p.a}:${av}:${bv}:${rev ? 1 : 0}`,
      q: `${s} — ratio of ${ask} in simplest form (all 3 ways)`,
      a: `${r1} to ${r2}, ${r1}:${r2}, ${r1}/${r2}`, note: `÷ ${mult}`, s, ask, a0: r1, b0: r2
    };
  }, x => x.id);
  recItems(ctx, 2, it2);
  const s2 = sheet(ctx, 2, t, "Watch the order and simplify", "Check which quantity is asked FIRST, simplify, and write all three notations (leave improper fractions as a/b—do not change ratios to mixed numbers!).",
    k => `<table class="tbl" style="width:100%;margin-top:6pt"><tr><th>Situation (watch order!)</th><th>a to b</th><th>a : b</th><th>a / b</th></tr>` +
      it2.map(it => `<tr><td style="text-align:left;font-size:11.5pt">${it.s} (<b>${it.ask}</b>)</td><td>${blank(k, `${it.a0} to ${it.b0}`, "s")}</td><td>${blank(k, `${it.a0}:${it.b0}`, "xs")}</td><td>${blank(k, frac(it.a0, it.b0), "xs")}</td></tr>`).join("") +
      `</table>`,
    [`<span>6 apples, 4 pears → pears to apples = 4:6 = <b>2:3</b>. Keep ratios like 3/2 as <b>${frac(3, 2)}</b>, not 1½!</span>`, "Keep ratios as a/b (never mixed numbers)."]);

  // L3: Parametric notation reasoning
  const l3a = ctx.gen(1, rng => {
    const p = rng.pick(PFA12_RATIO_PAIRS);
    const b = rng.int(2, 6), w = rng.int(1, 3), r = rng.int(1, b - 1);
    if (gcd(r, b) !== 1) return null;
    const a = w * b + r;
    return {
      id: `pfa1b3a:${p.a}:${a}:${b}`,
      q: `Why should you write a ratio of ${a} ${p.a} to ${b} ${p.b} as ${a}/${b} instead of ${w} ${r}/${b}?`,
      a: `A ratio compares two separate quantities (${a} and ${b}); a mixed number hides the two parts.`, note: "",
      html: k => cellbox(k, `Why should the ratio of ${a} ${p.a} to ${b} ${p.b} be written as <b>${frac(a, b)}</b> and NOT as ${w}${frac(r, b)}?`, "", wline(k), `A ratio compares two separate quantities (${a} to ${b}); ${w} ${r}/${b} loses the comparison.`)
    };
  }, x => x.id)[0];

  const l3b = ctx.gen(1, rng => {
    const [a, b] = pfa12Coprime(rng, 2, 9);
    const mult = rng.int(2, 4);
    const raw = [
      { h: `${a}:${b}`, t: `${a}:${b}`, bad: false },
      { h: frac(a, b), t: `${a}/${b}`, bad: false },
      { h: `${b}:${a}`, t: `${b}:${a}`, bad: true },
      { h: `${a * mult}:${b * mult}`, t: `${a * mult}:${b * mult}`, bad: false }
    ];
    const sh = rng.shuffle(raw);
    const ok = sh.findIndex(o => o.bad);
    return {
      id: `pfa1b3b:${a}:${b}:${mult}`,
      q: `Which notation is NOT equivalent to ${a} to ${b}: ${sh.map(o => o.t).join(", ")}?`,
      a: `${b}:${a}`, note: `${b}:${a} reverses the order`,
      html: k => cellbox(k, `Circle the ratio that is <b>NOT</b> equivalent to <b>${a} to ${b}</b>.`, `<div class="mc1">${choices(k, sh.map(o => o.h), ok, "")}</div>`)
    };
  }, x => x.id)[0];

  const l3c = ctx.gen(1, rng => {
    const m = rng.pick(PFA12_MIXTURES);
    const [a, b] = pfa12Coprime(rng, 2, 11);
    return {
      id: `pfa1b3c:${m.name}:${a}:${b}`,
      q: `A ${m.name} ${m.verb} ${a} ${m.u1} and ${b} ${m.u2}. Write ${m.h2.toLowerCase()} to ${m.h1.toLowerCase()} in all three ways.`,
      a: `${b} to ${a}, ${b}:${a}, ${b}/${a}`, note: "",
      html: k => cellbox(k, `A ${m.name} ${m.verb} <b>${a} ${m.u1}</b> and <b>${b} ${m.u2}</b>. Write <b>${m.h2.toLowerCase()} to ${m.h1.toLowerCase()}</b> three ways.`, "", `<div class="row">${blank(k, `${b} to ${a}, ${b}:${a}, ${b}/${a}`, "l")}</div>`)
    };
  }, x => x.id)[0];

  const l3d = ctx.gen(1, rng => {
    const p = rng.pick(PFA12_RATIO_PAIRS);
    const [sa, sb] = pfa12Coprime(rng, 1, 7);
    const mult = rng.int(2, 5);
    const av = sa * mult, bv = sb * mult, tot = av + bv, stot = sa + sb;
    return {
      id: `pfa1b3d:${p.a}:${av}:${bv}`,
      q: `A ${p.place} has ${av} ${p.a} and ${bv} ${p.b}. Write ${p.a} to TOTAL ${p.whole} in simplest form (three ways).`,
      a: `${sa} to ${stot}, ${sa}:${stot}, ${sa}/${stot}`, note: `${av} to ${tot} = ${sa} to ${stot}`,
      html: k => wpBody(k, { text: `A ${p.place} has <b>${av} ${p.a}</b> and <b>${bv} ${p.b}</b>. Write <b>${p.a} to total ${p.whole}</b> in simplest form, three ways.`, ans: `${sa} to ${stot}, ${sa}:${stot}, ${sa}/${stot}`, steps: `Total = ${tot}; ${av}:${tot} = ${sa}:${stot}` })
    };
  }, x => x.id)[0];

  const it3 = [l3a, l3b, l3c, l3d];
  recItems(ctx, 3, it3, true);
  const s3 = sheet(ctx, 3, t, "Ratio notation reasoning", "Compare notations carefully and watch for part-to-whole totals.",
    k => wpCells(lettered(it3.map(it => it.html(k))), ROWS2),
    [`<span>A ratio written as a fraction (${frac(5, 2)}) stays a comparison of 5 to 2—never rewrite it as a mixed number.</span>`, "Never convert a ratio to a mixed number."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "6.PFA.1.b", strand: "PFA", title: "Three Ways to Write a Ratio", levels: ["Write all three notations", "Watch the order and simplify", "Ratio notation reasoning"], build: buildPFA1b });

// ---------------------------------------------------------------- 6.PFA.1.c  Part-to-part, part-to-whole, whole-to-part
function buildPFA1c(ctx) {
  const t = "Part-to-Part & Part-to-Whole Ratios";
  const bags = ctx.gen(2, rng => {
    const p = rng.pick(PFA12_RATIO_PAIRS);
    const av = rng.int(2, 14), bv = rng.int(2, 14);
    if (av === bv) return null;
    const swapOrder = rng.int(0, 1) === 1;
    return {
      id: `pfa1c1:${p.place}:${av}:${bv}:${swapOrder ? 1 : 0}`,
      name: p.place, a: p.a, b: p.b, whole: p.whole, av, bv, tot: av + bv, swapOrder
    };
  }, x => x.id);
  const it1 = [];
  bags.forEach(g => {
    const rows = g.swapOrder
      ? [
          { lab: `${g.b} to ${g.a}`, ans: `${g.bv}:${g.av}`, kind: 0, kn: "part-to-part" },
          { lab: `${g.b} to all ${g.whole}`, ans: `${g.bv}:${g.tot}`, kind: 1, kn: "part-to-whole" },
          { lab: `all ${g.whole} to ${g.a}`, ans: `${g.tot}:${g.av}`, kind: 2, kn: "whole-to-part" }
        ]
      : [
          { lab: `${g.a} to ${g.b}`, ans: `${g.av}:${g.bv}`, kind: 0, kn: "part-to-part" },
          { lab: `${g.a} to all ${g.whole}`, ans: `${g.av}:${g.tot}`, kind: 1, kn: "part-to-whole" },
          { lab: `all ${g.whole} to ${g.b}`, ans: `${g.tot}:${g.bv}`, kind: 2, kn: "whole-to-part" }
        ];
    g.rows = rows;
    rows.forEach(r => it1.push({ q: `${g.name} (${g.av} ${g.a}, ${g.bv} ${g.b}): ${r.lab} (${r.kn})`, a: r.ans, note: r.kn }));
  });
  recItems(ctx, 1, it1);
  const s1 = sheet(ctx, 1, t, "Write part-to-part and part-to-whole", "Write each ratio and circle whether it is Part-to-Part, Part-to-Whole, or Whole-to-Part.",
    k => bags.map((g, idx) => `<div class="g6card" style="margin-bottom:8pt"><div class="ct">${idx + 1}) A ${g.name} has ${g.av} ${g.a} and ${g.bv} ${g.b} (${g.tot} total).</div>` +
      g.rows.map((r, j) => eqrowIn("abc"[j], `<span>${r.lab}:</span>${blank(k, r.ans, "xs")}${words(k, ["Part-to-Part", "Part-to-Whole", "Whole-to-Part"], r.kind)}`, k, "")).join("") +
      `</div>`).join(""),
    [`<span>3 cats, 5 dogs (8 pets): <b>3:5</b> is part-to-part; <b>3:8</b> is part-to-whole; <b>8:5</b> is whole-to-part.</span>`, "Part-to-part (3:5), part-to-whole (3:8), whole-to-part (8:5)."]);

  // L2: Given part-to-part, deduce part-to-whole (and vice versa!)
  const it2 = ctx.gen(6, (rng, idx) => {
    const p = rng.pick(PFA12_RATIO_PAIRS);
    const [a, b] = pfa12Coprime(rng, 2, 11);
    const tot = a + b, tp = idx % 3;
    if (tp === 0) {
      return {
        id: `pfa1c2:0:${p.a}:${a}:${b}`,
        q: `The ratio of ${p.a} to ${p.b} is ${a}:${b}. What is the ratio of ${p.a} to ALL ${p.whole}?`,
        a: `${a}:${tot}`, note: `${a} + ${b} = ${tot} total parts`,
        html: k => wpBody(k, { text: `The ratio of ${p.a} to ${p.b} is <b>${a}:${b}</b>. <b>What is the ratio of ${p.a} to all ${p.whole}?</b>`, ans: `${a}:${tot}`, steps: `${a} + ${b} = ${tot} total parts` })
      };
    } else if (tp === 1) {
      return {
        id: `pfa1c2:1:${p.a}:${a}:${b}`,
        q: `${a} out of every ${tot} ${p.whole} are ${p.a} (the rest are ${p.b}). What is the ratio of ${p.a} to ${p.b}?`,
        a: `${a}:${b}`, note: `${tot} − ${a} = ${b} ${p.b}`,
        html: k => wpBody(k, { text: `<b>${a} out of every ${tot}</b> ${p.whole} are ${p.a}; the rest are ${p.b}. <b>Find the ratio of ${p.a} to ${p.b}.</b>`, ans: `${a}:${b}`, steps: `${tot} − ${a} = ${b} ${p.b}` })
      };
    } else {
      return {
        id: `pfa1c2:2:${p.a}:${a}:${b}`,
        q: `The ratio of ${p.a} to ${p.b} is ${a}:${b}. What is the ratio of ALL ${p.whole} to ${p.b}?`,
        a: `${tot}:${b}`, note: `${a} + ${b} = ${tot} total parts`,
        html: k => wpBody(k, { text: `The ratio of ${p.a} to ${p.b} is <b>${a}:${b}</b>. <b>What is the ratio of all ${p.whole} to ${p.b}?</b>`, ans: `${tot}:${b}`, steps: `${a} + ${b} = ${tot} total parts` })
      };
    }
  }, x => x.id);
  recItems(ctx, 2, it2);
  const s2 = sheet(ctx, 2, t, "Switch between part-to-part and part-to-whole", "Add the parts to find the whole, or subtract a part from the whole to find the other part.",
    k => wpCells(numbered(it2.map(it => it.html(k))), ROWS3),
    [`<span>Boys to girls = 2:3 → total = 2+3 = 5 parts → boys to all = <b>2:5</b>.</span>`, "Add parts for whole; subtract from whole for other part."], PB);

  // L3: Three-part groups and scaling part-to-whole
  const threeMixes = [
    ["fruit salad", "berries", "melon", "grapes", "cups"],
    ["trail mix", "peanuts", "raisins", "pretzels", "cups"],
    ["bouquet", "roses", "tulips", "daisies", "flowers"],
    ["bead jar", "red beads", "blue beads", "gold beads", "beads"],
    ["smoothie", "strawberries", "bananas", "yogurt", "cups"],
    ["snack bowl", "almonds", "cashews", "cranberries", "scoops"]
  ];
  const l3a = ctx.gen(1, rng => {
    const [nm, i1, i2, i3, u] = rng.pick(threeMixes);
    const c1 = rng.int(2, 7), c2 = rng.int(2, 8), c3 = rng.int(2, 8);
    const tot = c1 + c2 + c3, g = gcd(c2, tot);
    const ans = `${c2 / g}:${tot / g}`;
    return {
      id: `pfa1c3a:${nm}:${c1}:${c2}:${c3}`,
      q: `A ${nm} uses ${c1} ${u} ${i1}, ${c2} ${u} ${i2}, and ${c3} ${u} ${i3}. Write the ratio of ${i2} to total in simplest form.`,
      a: ans, note: `${c1}+${c2}+${c3} = ${tot} total → ${c2}:${tot} = ${ans}`,
      html: k => wpBody(k, { text: `A ${nm} has <b>${c1} ${i1}, ${c2} ${i2}, and ${c3} ${i3}</b> (${u}). Write <b>${i2} to total</b> in simplest form.`, ans, steps: `Total = ${tot} → ${c2}:${tot} = ${ans}` })
    };
  }, x => x.id)[0];

  const l3b = ctx.gen(1, rng => {
    const p = rng.pick(PFA12_RATIO_PAIRS);
    const [a, b] = pfa12Coprime(rng, 2, 6);
    const mult = rng.int(3, 9), tot = (a + b) * mult, ans = a * mult;
    return {
      id: `pfa1c3b:${p.a}:${a}:${b}:${mult}`,
      q: `The ratio of ${p.a} to ${p.b} is ${a}:${b}. If there are ${tot} ${p.whole} in all, how many are ${p.a}?`,
      a: `${ans} ${p.a}`, note: `${a}+${b}=${a + b} parts; ${tot}÷${a + b}=${mult}; ${a}×${mult}=${ans}`,
      html: k => wpBody(k, { text: `The ratio of <b>${p.a} to ${p.b} is ${a}:${b}</b>. There are <b>${tot} ${p.whole}</b> in all. <b>How many are ${p.a}?</b>`, unit: p.a, ans: String(ans), steps: `${a + b} parts = ${tot} → 1 part = ${mult} → ${a}×${mult} = ${ans}` })
    };
  }, x => x.id)[0];

  const l3c = ctx.gen(1, rng => {
    const m = rng.pick(PFA12_MIXTURES);
    const [a, b] = pfa12Coprime(rng, 2, 6);
    const mult = rng.int(3, 8), tot = (a + b) * mult, ans = b * mult;
    return {
      id: `pfa1c3c:${m.name}:${a}:${b}:${mult}`,
      q: `A ${m.name} is ${a} parts ${m.h1.toLowerCase()} to ${b} parts ${m.h2.toLowerCase()}. If you make ${tot} ${m.unit2} total, how much ${m.h2.toLowerCase()}?`,
      a: `${ans} ${m.unit2}`, note: `${a}+${b}=${a + b} parts; ${tot}÷${a + b}=${mult}; ${b}×${mult}=${ans}`,
      html: k => wpBody(k, { text: `A ${m.name} uses <b>${a} parts ${m.h1.toLowerCase()} to ${b} parts ${m.h2.toLowerCase()}</b>. You make <b>${tot} ${m.unit2} total</b>. <b>How much ${m.h2.toLowerCase()}?</b>`, unit: m.unit2, ans: String(ans), steps: `${a + b} parts = ${tot} → 1 part = ${mult} → ${b}×${mult} = ${ans}` })
    };
  }, x => x.id)[0];

  const l3d = ctx.gen(1, rng => {
    const d = rng.pick([4, 5, 10, 20, 25]);
    const n = rng.int(1, d - 1);
    if (gcd(n, d) !== 1) return null;
    const pct = (n * 100) / d;
    return {
      id: `pfa1c3d:${n}:${d}`,
      q: `Can the part-to-whole ratio ${n}:${d} be written as a percent? Find the percent.`,
      a: `Yes (${pct}%)`, note: `${n}/${d} = ${pct}/100 = ${pct}%`,
      html: k => cellbox(k, `Can the <b>part-to-whole</b> ratio <b>${n}:${d}</b> be written as a percent? Write the percent.`, `<div class="row">${words(k, ["Yes", "No"], 0)}${blank(k, `${pct}%`, "s")}</div>`, "", `${n}/${d} = ${pct}%`)
    };
  }, x => x.id)[0];

  const it3 = [l3a, l3b, l3c, l3d];
  recItems(ctx, 3, it3, true);
  const s3 = sheet(ctx, 3, t, "Using totals to solve ratio problems", "Use the total number of parts to solve each part-to-part and part-to-whole problem.",
    k => wpCells(lettered(it3.map(it => it.html(k))), ROWS2),
    [`<span>Ratio 2:3 with 20 total → 5 parts = 20 → 1 part = 4 → 8 and 12.</span>`, "Find value of 1 part using total parts."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "6.PFA.1.c", strand: "PFA", title: "Part-to-Part & Part-to-Whole Ratios", levels: ["Write part-to-part and part-to-whole", "Switch between part-to-part and part-to-whole", "Using totals to solve ratio problems"], build: buildPFA1c });

// ---------------------------------------------------------------- 6.PFA.1.d  Create verbal relationship from symbolic ratio
function buildPFA1d(ctx) {
  const t = "Describe Ratios in Words";
  const it1 = ctx.gen(6, (rng, idx) => {
    const p = rng.pick(PFA12_RATIO_PAIRS);
    const wholeMode = idx % 3 === 2;
    if (wholeMode) {
      const a = rng.int(1, 7), tot = rng.int(a + 2, 15);
      if (gcd(a, tot) !== 1) return null;
      const r = `${a}:${tot}`, label = `${p.a} to all ${p.whole}`;
      const ans = `${a} out of every ${tot} ${p.whole} ${a === 1 ? "is" : "are"} ${a === 1 ? p.sa : p.a}.`;
      return { id: `pfa1d1:w:${p.a}:${a}:${tot}`, r, ctx: label, q: `Write "${r}" (${label}) in words.`, a: ans, note: "" };
    } else {
      const [a, b] = pfa12Coprime(rng, 1, 13);
      const r = `${a}:${b}`, label = `${p.a} to ${p.b}`;
      const aPhrase = `${a} ${a === 1 ? p.sa : p.a}`;
      const bPhrase = `${b === 1 ? "is 1" : `are ${b}`} ${b === 1 ? p.sb : p.b}`;
      const ans = `For every ${aPhrase}, there ${bPhrase}.`;
      return { id: `pfa1d1:p:${p.a}:${a}:${b}`, r, ctx: label, q: `Write "${r}" (${label}) in words.`, a: ans, note: "" };
    }
  }, x => x.id);
  recItems(ctx, 1, it1);
  const s1 = sheet(ctx, 1, t, "Write ratios with 'for every'", "Write a clear sentence describing each ratio using the words 'For every...' or '...out of every...'.",
    k => `<div class="qrows">${it1.map((it, i) => `<div style="padding:3pt 0"><div class="row"><span class="qn">${i + 1})</span><span><b>${it.r}</b> (${it.ctx})</span></div><div class="row" style="margin-left:28pt">${blank(k, it.a, "xl")}</div></div>`).join("")}</div>`,
    [`<span><b>3:5</b> (boys to girls) → "<b>For every 3 boys, there are 5 girls.</b>"</span>`, "For every 3 boys, there are 5 girls."]);

  // L2: Match symbolic ratio to the right verbal description
  const it2 = ctx.gen(6, (rng, idx) => {
    const p = rng.pick(PFA12_RATIO_PAIRS);
    const [a, b] = pfa12Coprime(rng, 1, 11);
    const fmtIdx = idx % 3;
    const sym = fmtIdx === 0 ? `${a}:${b}` : fmtIdx === 1 ? `${a}/${b}` : `${a} to ${b}`;
    const symH = fmtIdx === 1 ? frac(a, b) : sym;
    const aW = `${a} ${a === 1 ? p.sa : p.a}`, bW = `${b} ${b === 1 ? p.sb : p.b}`;
    const aW2 = `${a} ${a === 1 ? p.sb : p.b}`, bW2 = `${b} ${b === 1 ? p.sa : p.a}`;
    const good = idx % 2 === 0
      ? `For every ${aW}, there ${b === 1 ? "is" : "are"} ${bW}.`
      : `${a} out of every ${a + b} ${p.whole} ${a === 1 ? "is" : "are"} ${a === 1 ? p.sa : p.a}.`;
    const askLabel = idx % 2 === 0 ? `${p.a} to ${p.b}` : `${p.a} to all ${p.whole}`;
    const symDisp = idx % 2 === 0 ? sym : (fmtIdx === 0 ? `${a}:${a + b}` : fmtIdx === 1 ? `${a}/${a + b}` : `${a} to ${a + b}`);
    const symDispH = idx % 2 === 0 ? symH : (fmtIdx === 1 ? frac(a, a + b) : symDisp);
    const bad1 = `For every ${bW2}, there ${a === 1 ? "is" : "are"} ${aW2}.`;
    const bad2 = idx % 2 === 0
      ? `${b} out of every ${a + b} ${p.whole} are ${p.a}.`
      : `For every ${a + b} ${p.a}, there ${a === 1 ? "is" : "are"} ${a} ${p.b}.`;
    const arr = rng.shuffle([{ t: good, ok: true }, { t: bad1, ok: false }, { t: bad2, ok: false }]);
    const ok = arr.findIndex(o => o.ok);
    return {
      id: `pfa1d2:${p.a}:${symDisp}:${idx % 2}`,
      q: `Which sentence matches ${symDisp} (${askLabel})?`, a: good, note: "",
      html: k => cellbox(k, `Circle the statement matching <b>${symDispH}</b> (${askLabel}).`, `<div class="mc1 mcsm">${choices(k, arr.map(o => o.t), ok, "")}</div>`)
    };
  }, x => x.id);
  recItems(ctx, 2, it2);
  const s2 = sheet(ctx, 2, t, "Match symbolic ratios to words", "Carefully check the order of the numbers and circle the matching verbal description.",
    k => wpCells(numbered(it2.map(it => it.html(k))), ROWS3),
    [`<span><b>3:1</b> (spoons to forks) means "For every 3 spoons there is 1 fork" (3 times as many spoons).</span>`, "Match the exact order of quantities."], PB);

  // L3: Invent your own story for a symbolic ratio
  const it3 = ctx.gen(4, (rng, idx) => {
    const [a, b] = pfa12Coprime(rng, 1, 12);
    const p = rng.pick(PFA12_RATIO_PAIRS);
    const mode = idx % 3;
    const sym = mode === 0 ? `${a}:${b}` : mode === 1 ? `${a}/${b}` : `${a} to ${b}`;
    const symH = mode === 1 ? frac(a, b) : sym;
    const ex = `Example: For every ${a} ${a === 1 ? p.sa : p.a}, there ${b === 1 ? "is" : "are"} ${b} ${b === 1 ? p.sb : p.b}.`;
    return {
      id: `pfa1d3:${sym}`,
      q: `Create a real-life story that represents the ratio ${sym}.`,
      a: `Any valid story matching ${sym} in order`, note: `First : Second = ${sym}`,
      html: k => cellbox(k, `Write a real-life sentence or short story that represents the ratio <b>${symH}</b>.`, "", `${wline(k)}${wline(k)}`, ex)
    };
  }, x => x.id);
  recItems(ctx, 3, it3, true);
  const s3 = sheet(ctx, 3, t, "Create your own ratio stories", "Invent a clear real-world comparison that matches each symbolic ratio in the exact order given.",
    k => wpCells(lettered(it3.map(it => it.html(k))), ROWS2),
    [`<span>Given <b>2:5</b> → "In my pencil case, for every 2 pens there are 5 pencils."</span>`, "Match both numbers in exact order."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "6.PFA.1.d", strand: "PFA", title: "Describe Ratios in Words", levels: ["Write ratios with 'for every'", "Match symbolic ratios to words", "Create your own ratio stories"], build: buildPFA1d });

// ---------------------------------------------------------------- 6.PFA.1.e  Tables of equivalent ratios from a given ratio
function buildPFA1e(ctx) {
  const t = "Tables of Equivalent Ratios";
  const multSets = [[1, 2, 3, 4, 5], [1, 2, 3, 5, 6], [1, 2, 4, 5, 7], [1, 3, 4, 6, 8], [1, 2, 3, 4, 7], [1, 2, 5, 6, 9]];
  const it1 = ctx.gen(4, rng => {
    const [a, b] = pfa12Coprime(rng, 1, 9);
    const ms = rng.pick(multSets);
    return {
      id: `pfa1e1:${a}:${b}:${ms.join(",")}`,
      q: `Complete equivalent ratio table for ${a}:${b} (×${ms.join(", ×")})`,
      a: ms.map(m => `${a * m}:${b * m}`).join(", "), note: "", a, b, ms
    };
  }, x => x.id);
  recItems(ctx, 1, it1);
  const s1 = sheet(ctx, 1, t, "Build equivalent ratio tables", "Multiply both parts of the starting ratio by the same scale factor to complete each ratio table.",
    k => wpCells(numbered(it1.map(it => {
      const m = it.ms;
      return `<div class="stack"><div>Starting ratio: <b>${it.a}:${it.b}</b></div><table class="rtbl"><tr><th>Part A</th><td>${it.a * m[0]}</td><td>${it.a * m[1]}</td><td>${blank(k, String(it.a * m[2]), "xs")}</td><td>${it.a * m[3]}</td><td>${blank(k, String(it.a * m[4]), "xs")}</td></tr><tr><th>Part B</th><td>${it.b * m[0]}</td><td>${blank(k, String(it.b * m[1]), "xs")}</td><td>${it.b * m[2]}</td><td>${blank(k, String(it.b * m[3]), "xs")}</td><td>${it.b * m[4]}</td></tr></table></div>`;
    })), ROWS2),
    [`<span>For 2:3 → multiply both by 2, 3, 4: <b>2:3, 4:6, 6:9, 8:12</b>.</span>`, "Multiply both rows by the same number."], PB);

  // L2: Ratio tables with scaling up AND scaling down (simplifying first!)
  const it2 = ctx.gen(4, rng => {
    const [sa, sb] = pfa12Coprime(rng, 1, 8);
    const k0 = rng.int(2, 4), m1 = rng.int(5, 7), m2 = rng.int(8, 12);
    const a = sa * k0, b = sb * k0;
    return {
      id: `pfa1e2:${a}:${b}:${m1}:${m2}`,
      q: `Ratio table from ${a}:${b}: simplify to ${sa}:${sb}, then scale to ×${m1} and ×${m2}.`,
      a: `${sa}:${sb}, ${sa * m1}:${sb * m1}, ${sa * m2}:${sb * m2}`, note: `Base ratio ${sa}:${sb}`,
      html: k => `<div class="stack"><div>Given ratio: <b>${a}:${b}</b> (scale down first, then scale up!)</div><table class="rtbl"><tr><th>A</th><td>${blank(k, String(sa), "xs")}</td><td>${a}</td><td>${sa * m1}</td><td>${blank(k, String(sa * m2), "xs")}</td></tr><tr><th>B</th><td>${sb}</td><td>${b}</td><td>${blank(k, String(sb * m1), "xs")}</td><td>${sb * m2}</td></tr></table></div>`
    };
  }, x => x.id);
  recItems(ctx, 2, it2);
  const s2 = sheet(ctx, 2, t, "Scale down and scale up", "Divide both numbers to find the simplest equivalent ratio, then multiply to fill the rest of the table.",
    k => wpCells(numbered(it2.map(it => it.html(k))), ROWS2),
    [`<span>Given 8:12 → divide by 4 to get <b>2:3</b> → multiply by 5 to get <b>10:15</b>.</span>`, "Simplify first, then scale up."], PB);

  // L3: Parametric equivalence checks and reasoning
  const l3a = ctx.gen(1, rng => {
    const [a, b] = pfa12Coprime(rng, 2, 7);
    const k1 = rng.int(2, 4), k2 = rng.int(5, 8);
    const same = rng.int(0, 1) === 0;
    const x1 = a * k1, y1 = b * k1;
    const x2 = a * k2, y2 = same ? b * k2 : b * k2 + rng.pick([1, 2]);
    const g2 = gcd(x2, y2);
    const why = same ? `Both simplify to ${a}:${b}.` : `${x1}:${y1} = ${a}:${b}, but ${x2}:${y2} = ${x2 / g2}:${y2 / g2}.`;
    return {
      id: `pfa1e3a:${x1}:${y1}:${x2}:${y2}`,
      q: `Are ${x1}:${y1} and ${x2}:${y2} equivalent ratios? Explain.`,
      a: same ? `Yes (both simplify to ${a}:${b})` : `No (${why})`, note: why,
      html: k => cellbox(k, `Are <b>${x1}:${y1}</b> and <b>${x2}:${y2}</b> equivalent ratios? Explain how you know.`, `<div class="row">${words(k, ["Yes", "No"], same ? 0 : 1)}</div>`, wline(k), why)
    };
  }, x => x.id)[0];

  const l3b = ctx.gen(1, rng => {
    const [a, b] = pfa12Coprime(rng, 2, 8);
    const add = rng.int(2, 6);
    return {
      id: `pfa1e3b:${a}:${b}:${add}`,
      q: `A student added ${add} to both sides of ${a}:${b} to get ${a + add}:${b + add}. Equivalent? Explain.`,
      a: "No (must multiply or divide, not add)", note: "Equivalent ratios scale by multiplying/dividing.",
      html: k => cellbox(k, `A student added ${add} to both parts of <b>${a}:${b}</b> to get <b>${a + add}:${b + add}</b>. Are they equivalent? Explain.`, `<div class="row">${words(k, ["Yes", "No"], 1)}</div>`, wline(k), "Equivalent ratios come from multiplying or dividing, never adding.")
    };
  }, x => x.id)[0];

  const l3c = ctx.gen(1, rng => {
    const [a, b] = pfa12Coprime(rng, 2, 8);
    const k1 = rng.int(2, 4), k2 = rng.int(5, 9);
    if (k2 % k1 === 0) return null;
    const hideFirst = rng.int(0, 1) === 0;
    const ans = hideFirst ? a * k2 : b * k2;
    const qStr = hideFirst ? `${a * k1}:${b * k1} = ___:${b * k2}` : `${a * k1}:${b * k1} = ${a * k2}:___`;
    return {
      id: `pfa1e3c:${a}:${b}:${k1}:${k2}:${hideFirst ? 1 : 0}`,
      q: `Find the missing number: ${qStr}`, a: String(ans),
      note: `${a * k1}:${b * k1} = ${a}:${b} = ${a * k2}:${b * k2}`,
      html: k => cellbox(k, `Find the missing number so the ratios are equivalent:`,
        hideFirst
          ? `<div class="row" style="justify-content:center;font-size:15pt"><b>${a * k1} : ${b * k1} =</b> ${blank(k, String(ans), "xs")} <b>: ${b * k2}</b></div>`
          : `<div class="row" style="justify-content:center;font-size:15pt"><b>${a * k1} : ${b * k1} = ${a * k2} :</b> ${blank(k, String(ans), "xs")}</div>`,
        "", `${a * k1}:${b * k1} = ${a}:${b} = ${a * k2}:${b * k2}`)
    };
  }, x => x.id)[0];

  const l3d = ctx.gen(1, rng => {
    const [a, b] = pfa12Coprime(rng, 2, 11);
    const ex = [1, 2, 3, 4].map(m => `${a * m}:${b * m}`).join(", ");
    return {
      id: `pfa1e3d:${a}:${b}`,
      q: `Make your own table of 4 equivalent ratios starting with ${a}:${b}.`,
      a: `Example: ${ex}`, note: "",
      html: k => cellbox(k, `Write <b>four equivalent ratios</b> starting with <b>${a}:${b}</b>.`, "", `<div class="row">${blank(k, `Example: ${ex}`, "xl")}</div>`)
    };
  }, x => x.id)[0];

  const it3 = [l3a, l3b, l3c, l3d];
  recItems(ctx, 3, it3, true);
  const s3 = sheet(ctx, 3, t, "Equivalence checks and reasoning", "Test whether ratios are equivalent by simplifying or scaling by multiplication/division.",
    k => wpCells(lettered(it3.map(it => it.html(k))), ROWS2),
    [`<span>Adding the same number to both parts does <b>NOT</b> make an equivalent ratio—only multiplying or dividing does!</span>`, "Multiply or divide both parts, never add."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "6.PFA.1.e", strand: "PFA", title: "Tables of Equivalent Ratios", levels: ["Build equivalent ratio tables", "Scale down and scale up", "Equivalence checks and reasoning"], build: buildPFA1e });

// ---------------------------------------------------------------- 6.PFA.1.f  Tables of equivalent ratios from context
function buildPFA1f(ctx) {
  const t = "Ratio Tables in Context";
  const it1 = ctx.gen(4, rng => {
    const m = rng.pick(PFA12_MIXTURES);
    const [a, b] = pfa12Coprime(rng, 2, 9);
    const m3 = rng.int(3, 4), m4 = rng.int(5, 8);
    const mults = [1, 2, m3, m4];
    const askFirst = rng.int(0, 1) === 0;
    const txt = `A ${m.name} ${m.verb} ${a} ${m.u1} for every ${b} ${m.u2}.`;
    const ask = askFirst
      ? `How much ${m.h2.toLowerCase()} for ${a * m4} ${m.u1}?`
      : `How much ${m.h1.toLowerCase()} for ${b * m4} ${m.u2}?`;
    const ans = askFirst ? `${b * m4} ${m.unit2}` : `${a * m4}`;
    return {
      id: `pfa1f1:${m.name}:${a}:${b}:${m4}:${askFirst ? 1 : 0}`,
      q: `${txt} Complete table & answer: ${ask}`, a: ans, note: `${a}:${b}`,
      html: k => `<div class="stack"><div class="small">${txt}</div><table class="rtbl"><tr><th>${m.h1}</th>${mults.map((mm, i) => `<td>${i === 0 || i === 2 ? a * mm : blank(k, String(a * mm), "xs")}</td>`).join("")}</tr><tr><th>${m.h2}</th>${mults.map((mm, i) => `<td>${i === 0 || i === 1 ? b * mm : blank(k, String(b * mm), "xs")}</td>`).join("")}</tr></table><div class="row"><span class="small">${ask}</span>${blank(k, ans, "s")}</div></div>`
    };
  }, x => x.id);
  recItems(ctx, 1, it1);
  const s1 = sheet(ctx, 1, t, "Complete contextual ratio tables", "Complete each ratio table from the story, then use it to answer the question.",
    k => wpCells(numbered(it1.map(it => it.html(k))), ROWS2),
    [`<span>2 cups rice : 3 cups water → multiply by 4 → 8 cups rice : <b>12 cups water</b>.</span>`, "Scale both quantities together."], PB);

  // L2: Compare two recipes / mixtures using ratio tables!
  const cmpTemplates = [
    { label: "Mix", i1: "scoops cocoa", i2: "cups milk", adj: "more chocolaty" },
    { label: "Paint", i1: "parts blue", i2: "parts yellow", adj: "bluer" },
    { label: "Juice", i1: "cups syrup", i2: "cups water", adj: "sweeter" },
    { label: "Punch", i1: "cups berry", i2: "cups soda", adj: "fruitier" },
    { label: "Tea", i1: "spoons honey", i2: "cups tea", adj: "sweeter" },
    { label: "Smoothie", i1: "cups berries", i2: "cups yogurt", adj: "more berry-flavored" },
    { label: "Pink Paint", i1: "parts red", i2: "parts white", adj: "darker pink" },
    { label: "Lemonade", i1: "cups lemon", i2: "cups water", adj: "more sour" }
  ];
  const it2 = ctx.gen(4, rng => {
    const tp = rng.pick(cmpTemplates);
    const [a1, b1] = pfa12Coprime(rng, 2, 7);
    const [a2, b2] = pfa12Coprime(rng, 2, 8);
    if (a1 >= b1 || a2 >= b2) return null;
    if (a1 * b2 === a2 * b1) return null;
    const L = lcm(b1, b2);
    if (L > 36) return null;
    const s1 = a1 * (L / b1), s2 = a2 * (L / b2);
    const win = s1 > s2 ? `${tp.label} A` : `${tp.label} B`;
    const txt = `${tp.label} A uses ${a1} ${tp.i1} per ${b1} ${tp.i2}. ${tp.label} B uses ${a2} ${tp.i1} per ${b2} ${tp.i2}. Which is ${tp.adj}?`;
    const ans = `${win} (${s1}:${L} vs ${s2}:${L})`;
    const st = `For ${L} ${tp.i2}: A has ${s1}, B has ${s2}`;
    return {
      id: `pfa1f2:${tp.label}:${a1}:${b1}:${a2}:${b2}`,
      q: txt, a: ans, note: st,
      html: k => wpBody(k, { text: txt, ans, steps: st, lineSize: "m" })
    };
  }, x => x.id);
  recItems(ctx, 2, it2);
  const s2 = sheet(ctx, 2, t, "Compare mixtures with ratio tables", "Scale both ratios to a common amount of one ingredient to compare them fairly.",
    k => wpCells(numbered(it2.map(it => it.html(k))), ROWS2),
    [`<span>Compare 2:3 and 3:5 → scale to 15 cups milk: <b>10:15</b> vs <b>9:15</b> → 2:3 is stronger.</span>`, "Match one quantity in both tables to compare."], PB);

  // L3: Parametric multi-step contextual scaling
  const l3a = ctx.gen(1, rng => {
    const r = rng.pick([20, 24, 25, 28, 30, 32, 35, 40]);
    const g1 = rng.int(3, 6), g2 = rng.int(7, 12);
    return {
      id: `pfa1f3a:${r}:${g1}:${g2}`,
      q: `A car travels ${r * g1} miles on ${g1} gallons of gas. How far on ${g2} gallons?`,
      a: `${r * g2} miles`, note: `${r} mi/gal × ${g2} = ${r * g2}`,
      html: k => wpBody(k, { text: `A car drives <b>${r * g1} miles on ${g1} gallons</b>. Find the distance for 1 gallon, then for <b>${g2} gallons</b>.`, unit: "miles", ans: String(r * g2), steps: `${r * g1}÷${g1} = ${r} mi/gal; ${r}×${g2} = ${r * g2}` })
    };
  }, x => x.id)[0];

  const l3b = ctx.gen(1, rng => {
    const item = rng.pick(["notebooks", "markers", "folders", "muffins", "pens", "bagels", "comics", "bottles"]);
    const [q0, c0] = pfa12Coprime(rng, 3, 11);
    const mult = rng.int(2, 6);
    return {
      id: `pfa1f3b:${item}:${q0}:${c0}:${mult}`,
      q: `${q0} ${item} cost $${c0}. How much do ${q0 * mult} ${item} cost?`,
      a: `$${c0 * mult}`, note: `${q0}×${mult} = ${q0 * mult} → $${c0}×${mult} = $${c0 * mult}`,
      html: k => wpBody(k, { text: `<b>${q0} ${item} cost $${c0}</b>. Use equivalent ratios to find the cost of <b>${q0 * mult} ${item}</b>.`, ans: `$${c0 * mult}`, steps: `×${mult}: ${q0}:${c0} = ${q0 * mult}:${c0 * mult}` })
    };
  }, x => x.id)[0];

  const l3c = ctx.gen(1, rng => {
    const r = rng.int(4, 12), t1 = rng.int(2, 5), t2 = rng.int(6, 12);
    return {
      id: `pfa1f3c:${r}:${t1}:${t2}`,
      q: `A printer prints ${r * t1} pages in ${t1} minutes. How many minutes to print ${r * t2} pages?`,
      a: `${t2} minutes`, note: `${r} pages/min; ${r * t2}÷${r} = ${t2}`,
      html: k => wpBody(k, { text: `A printer prints <b>${r * t1} pages in ${t1} minutes</b>. <b>How long will ${r * t2} pages take?</b>`, unit: "minutes", ans: String(t2), steps: `${r} pages/min → ${r * t2}÷${r} = ${t2}` })
    };
  }, x => x.id)[0];

  const l3d = ctx.gen(1, rng => {
    const [sa, sb] = pfa12Coprime(rng, 2, 6);
    const k1 = rng.int(2, 4), k2 = rng.int(5, 9);
    if (k2 % k1 === 0) return null;
    const m = rng.pick(PFA12_MIXTURES);
    return {
      id: `pfa1f3d:${m.name}:${sa}:${sb}:${k1}:${k2}`,
      q: `A ${m.name} for ${sa * k1} ${m.u1} uses ${sb * k1} ${m.u2}. How many ${m.unit2} for ${sa * k2} ${m.u1}?`,
      a: `${sb * k2} ${m.unit2}`, note: `${sa * k1}:${sb * k1} = ${sa}:${sb}; ×${k2} → ${sa * k2}:${sb * k2}`,
      html: k => wpBody(k, { text: `A ${m.name} uses <b>${sa * k1} ${m.u1} with ${sb * k1} ${m.u2}</b>. <b>How many ${m.unit2} are needed for ${sa * k2} ${m.u1}?</b>`, unit: m.unit2, ans: String(sb * k2), steps: `Simplify ${sa * k1}:${sb * k1} → ${sa}:${sb}, then ×${k2} → ${sb * k2}` })
    };
  }, x => x.id)[0];

  const it3 = [l3a, l3b, l3c, l3d];
  recItems(ctx, 3, it3, true);
  const s3 = sheet(ctx, 3, t, "Solve real-world ratio problems", "Use ratio tables (scaling down and up) to solve each problem.",
    k => wpCells(lettered(it3.map(it => it.html(k))), ROWS2),
    [`<span>6 pancakes : 4 eggs → divide by 2 → 3:2 → multiply by 5 → 15 pancakes : <b>10 eggs</b>.</span>`, "Scale down, then scale up."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "6.PFA.1.f", strand: "PFA", title: "Ratio Tables in Context", levels: ["Complete contextual ratio tables", "Compare mixtures with ratio tables", "Solve real-world ratio problems"], build: buildPFA1f });

// ---------------------------------------------------------------- 6.PFA.1  Parent Review
function buildPFA1(ctx) {
  const mk = (lvl) => {
    const c1 = ctx.gen(1, rng => {
      const a = rng.int(2, 7), b = rng.int(2, 7);
      if (a === b || a + b > 12) return null;
      const askWhole = rng.int(0, 1) === 1;
      const ask = askWhole ? "Circles to all shapes" : "Circles to squares";
      const ans = askWhole ? `${a}:${a + b}` : `${a}:${b}`;
      return {
        id: `pfa1r_m:${lvl}:${a}:${b}:${askWhole ? 1 : 0}`,
        q: `Model has ${a} circles and ${b} squares. ${ask}?`, a: ans, note: "",
        html: k => `<div class="stack"><div class="svgwrap">${ratioModelSVG(a, b, { s: 12 })}</div><div class="row"><span>${ask}:</span>${blank(k, ans, "xs")}</div></div>`
      };
    }, x => x.id)[0];

    const c2 = ctx.gen(1, rng => {
      const [a, b] = pfa12Coprime(rng, 2, 13);
      return {
        id: `pfa1r_n:${lvl}:${a}:${b}`,
        q: `Write ${a} to ${b} in all three notations.`, a: `${a} to ${b}, ${a}:${b}, ${a}/${b}`, note: "",
        html: k => cellbox(k, `Write the ratio <b>${a} to ${b}</b> in all three notations.`, "", `<div class="row">${blank(k, `${a} to ${b}, ${a}:${b}, ${a}/${b}`, "l")}</div>`)
      };
    }, x => x.id)[0];

    const c3 = ctx.gen(1, rng => {
      const p = rng.pick(PFA12_RATIO_PAIRS);
      const [a, b] = pfa12Coprime(rng, 2, 9);
      const tot = a + b;
      return {
        id: `pfa1r_pw:${lvl}:${p.a}:${a}:${b}`,
        q: `Ratio of ${p.a} to ${p.b} is ${a}:${b}. Write ${p.a} to ALL ${p.whole}.`, a: `${a}:${tot}`, note: `${a}+${b}=${tot}`,
        html: k => cellbox(k, `The ratio of ${p.a} to ${p.b} is <b>${a}:${b}</b>. Find <b>${p.a} to all ${p.whole}</b>.`, "", `<div class="row">${blank(k, `${a}:${tot}`, "xs")}</div>`)
      };
    }, x => x.id)[0];

    const c4 = ctx.gen(1, rng => {
      const [sa, sb] = pfa12Coprime(rng, 2, 8);
      const mult = rng.int(2, 8);
      return {
        id: `pfa1r_s:${lvl}:${sa * mult}:${sb * mult}`,
        q: `Simplify the ratio ${sa * mult}:${sb * mult}.`, a: `${sa}:${sb}`, note: `÷${mult}`,
        html: k => cellbox(k, `Write <b>${sa * mult}:${sb * mult}</b> in simplest form.`, "", `<div class="row">${blank(k, `${sa}:${sb}`, "xs")}</div>`, `÷ ${mult}`)
      };
    }, x => x.id)[0];

    const c5 = ctx.gen(1, rng => {
      const [a, b] = pfa12Coprime(rng, 2, 8);
      const mult = rng.int(2, 7);
      const hideB = rng.int(0, 1) === 0;
      const ans = hideB ? b * mult : a * mult;
      return {
        id: `pfa1r_eq:${lvl}:${a}:${b}:${mult}:${hideB ? 1 : 0}`,
        q: hideB ? `Find the missing value: ${a}:${b} = ${a * mult}:___` : `Find the missing value: ${a}:${b} = ___:${b * mult}`,
        a: String(ans), note: `×${mult}`,
        html: k => cellbox(k, `Find the missing value:`,
          hideB
            ? `<div class="row" style="justify-content:center"><b>${a} : ${b} = ${a * mult} :</b> ${blank(k, String(ans), "xs")}</div>`
            : `<div class="row" style="justify-content:center"><b>${a} : ${b} =</b> ${blank(k, String(ans), "xs")} <b>: ${b * mult}</b></div>`)
      };
    }, x => x.id)[0];

    const c6 = ctx.gen(1, rng => {
      const m = rng.pick(PFA12_MIXTURES);
      const [a, b] = pfa12Coprime(rng, 2, 7);
      const mult = rng.int(3, 8);
      return {
        id: `pfa1r_wp:${lvl}:${m.name}:${a}:${b}:${mult}`,
        q: `${m.name}: ${a} ${m.u1} to ${b} ${m.u2}. How many ${m.unit2} for ${a * mult} ${m.u1}?`,
        a: `${b * mult} ${m.unit2}`, note: `×${mult}`,
        html: k => wpBody(k, { text: `A ${m.name} ${m.verb} <b>${a} ${m.u1} to ${b} ${m.u2}</b>. <b>How many ${m.unit2} for ${a * mult} ${m.u1}?</b>`, unit: m.unit2, ans: String(b * mult), steps: `×${mult}: ${b}×${mult} = ${b * mult}` })
      };
    }, x => x.id)[0];

    return [c1, c2, c3, c4, c5, c6];
  };
  return buildReview(ctx, "Ratios Review", ["Mixed review", "Mixed review", "Mixed review"],
    ["Mixed review of SOL 6.PFA.1 (ratio models, notations, part-to-whole, and equivalent ratio tables).", "Mixed review of SOL 6.PFA.1. Show your work.", "Mixed review of SOL 6.PFA.1. Solve and justify."],
    [[`<span>Three notations: a to b, a:b, a/b. Simplify by dividing both parts by their GCF.</span>`, "a to b, a:b, a/b."],
     [`<span>Part-to-whole adds all parts together for the second number.</span>`, "Whole = sum of parts."],
     [`<span>Equivalent ratios multiply or divide both parts by the same nonzero number.</span>`, "Multiply/divide both parts."]],
    () => mk(1), () => mk(2), () => mk(3));
}
register({ code: "6.PFA.1", strand: "PFA", title: "Ratios Review", levels: ["Mixed review", "Mixed review", "Mixed review"], parent: ["6.PFA.1.a", "6.PFA.1.b", "6.PFA.1.c", "6.PFA.1.d", "6.PFA.1.e", "6.PFA.1.f"], build: buildPFA1 });

// ---------------------------------------------------------------- 6.PFA.2.a  Identify unit rates (tables, contexts, graphs)
function buildPFA2a(ctx) {
  const t = "Identify Unit Rates";
  const it1 = ctx.gen(6, rng => {
    const u = rng.pick(PFA12_UNIT_RATES);
    const r = rng.pick(u.rates);
    const d = rng.int(2, 11);
    const info = pfa12RateText(u, r, d);
    return {
      id: `pfa2a1:${u.y}:${u.x}:${r}:${d}`,
      q: `Find the unit rate: ${info.s}`, a: info.unitStr,
      note: `${info.totStr} ÷ ${d} = ${fmtDec(r, 2)}`, s: info.s, ans: info.unitStr
    };
  }, x => x.id);
  recItems(ctx, 1, it1);
  const s1 = sheet(ctx, 1, t, "Unit rates from contexts", "A unit rate compares a quantity to 1 unit. Divide to find each unit rate and include the units.",
    k => `<div class="qrows">${it1.map((it, i) => `<div class="mrow"><span class="qn">${i + 1})</span><span class="mt">${it.s}</span>${blank(k, it.ans, "l")}</div>`).join("")}</div>`,
    [`<span>120 miles in 3 hours → 120 ÷ 3 = <b>40 miles per hour</b>.</span>`, "Divide by the number of units."]);

  // L2: Unit rates from tables and Quadrant I graphs!
  const tblRates = [1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5, 6, 7, 8, 9, 10, 12, 15, 18, 20];
  const tblXs = [[2, 4, 6], [2, 4, 8], [2, 6, 10], [4, 6, 8], [2, 3, 5], [3, 5, 7], [3, 6, 9], [2, 5, 8]];
  const it2a = ctx.gen(2, rng => {
    const r = rng.pick(tblRates);
    const xs = rng.pick(tblXs);
    if (!Number.isInteger(r) && xs.some(x => x % 2 !== 0)) return null;
    const ys = xs.map(x => fmtDec(x * r));
    return {
      id: `pfa2a2t:${r}:${xs.join(",")}`,
      q: `Proportional table x=${xs.join(",")}, y=${ys.join(",")}. Unit rate (y per 1 x)?`,
      a: fmtDec(r), note: `${ys[0]} ÷ ${xs[0]} = ${fmtDec(r)}`,
      html: k => `<div class="stack"><div>Find the unit rate (<b>y per 1 x</b>) from the table:</div><table class="rtbl"><tr><th>x</th>${xs.map(x => `<td>${x}</td>`).join("")}</tr><tr><th>y</th>${ys.map(y => `<td>${y}</td>`).join("")}</tr></table><div class="row"><span>Unit rate:</span>${blank(k, fmtDec(r), "xs")}</div></div>`
    };
  }, x => x.id);

  const it2b = ctx.gen(2, rng => {
    const rr = rng.int(2, 25);
    const xMax = rng.pick([4, 5]);
    const pts = range(0, xMax - 1).map(x => [x, x * rr]);
    return {
      id: `pfa2a2g:${rr}:${xMax}`,
      q: `Graph passes through (0,0), (1,${rr}), (2,${2 * rr}). Unit rate?`,
      a: String(rr), note: `At x = 1, y = ${rr}`,
      html: k => `<div class="hpair"><div class="svgwrap">${coordPlane({ q1Only: true, xMax, yMax: rr * xMax, yStep: rr, linePts: pts, points: pts.slice(1).map(([x, y]) => ({ x, y })), size: 122 })}</div><div class="stack"><div class="small">Find the unit rate from the graph:</div><div class="row"><span>Rate:</span>${blank(k, `${rr} per 1`, "s")}</div></div></div>`
    };
  }, x => x.id);

  const it2 = [...it2a, ...it2b];
  recItems(ctx, 2, it2);
  const s2 = sheet(ctx, 2, t, "Unit rates from tables and graphs", "Divide y ÷ x (or read the y-value at x = 1 on the graph) to find each unit rate.",
    k => wpCells(numbered(it2.map(it => it.html(k))), ROWS2),
    [`<span>On a proportional graph, the point <b>(1, r)</b> gives the unit rate <b>r</b>!</span>`, "(1, r) gives the unit rate."], PB);

  // L3: Parametric better-buy & faster-speed unit rate comparisons
  const buyPair = ctx.gen(2, rng => {
    const itm = rng.pick(PFA12_BUY_ITEMS);
    const pA = rng.pick(itm.prices), pB = rng.pick(itm.prices);
    if (pA === pB) return null;
    const qA = rng.int(3, 8), qB = rng.int(4, 12);
    if (qA === qB) return null;
    const totA = fmtMoney(pA * qA), totB = fmtMoney(pB * qB);
    const uA = fmtMoney(pA), uB = fmtMoney(pB);
    const win = pA < pB ? "Store A" : "Store B";
    const s = `Store A sells ${qA} ${itm.pl} for ${totA}. Store B sells ${qB} ${itm.pl} for ${totB}. Which is the better buy?`;
    const ans = `${win} (${pA < pB ? uA : uB} vs ${pA < pB ? uB : uA})`;
    const st = `A: ${uA}/${itm.sg}; B: ${uB}/${itm.sg}`;
    return {
      id: `pfa2a3b:${itm.pl}:${qA}:${pA}:${qB}:${pB}`,
      q: s, a: ans, note: st,
      html: k => wpBody(k, { text: s, ans, steps: st, lineSize: "m" })
    };
  }, x => x.id);

  const speedThemes = [
    { who: "Runner", verb: "runs", y: "miles", x: "hours", u: "mph", rates: [5, 6, 7, 8, 9, 10], ask: "Who is faster?" },
    { who: "Car", verb: "drives", y: "miles", x: "gallons", u: "mpg", rates: [22, 24, 25, 28, 30, 32, 35, 38], ask: "Which gets better gas mileage?" },
    { who: "Printer", verb: "prints", y: "pages", x: "minutes", u: "ppm", rates: [12, 15, 16, 18, 20, 22, 24, 28], ask: "Which prints faster?" },
    { who: "Cyclist", verb: "rides", y: "miles", x: "hours", u: "mph", rates: [10, 12, 14, 15, 16, 18, 20], ask: "Who rides faster?" },
    { who: "Typist", verb: "types", y: "words", x: "minutes", u: "wpm", rates: [35, 40, 45, 50, 55, 60, 65], ask: "Who types faster?" }
  ];
  const speedPair = ctx.gen(2, rng => {
    const th = rng.pick(speedThemes);
    const rA = rng.pick(th.rates), rB = rng.pick(th.rates);
    if (rA === rB) return null;
    const dA = rng.int(2, 6), dB = rng.int(3, 8);
    if (dA === dB) return null;
    const prep = th.x === "gallons" ? "on" : "in";
    const win = rA > rB ? `${th.who} A` : `${th.who} B`;
    const s = `${th.who} A ${th.verb} ${rA * dA} ${th.y} ${prep} ${dA} ${th.x}. ${th.who} B ${th.verb} ${rB * dB} ${th.y} ${prep} ${dB} ${th.x}. ${th.ask}`;
    const ans = `${win} (${Math.max(rA, rB)} ${th.u} vs ${Math.min(rA, rB)} ${th.u})`;
    const st = `A: ${rA} ${th.u}; B: ${rB} ${th.u}`;
    return {
      id: `pfa2a3s:${th.who}:${rA}:${dA}:${rB}:${dB}`,
      q: s, a: ans, note: st,
      html: k => wpBody(k, { text: s, ans, steps: st, lineSize: "m" })
    };
  }, x => x.id);

  const it3 = [buyPair[0], speedPair[0], buyPair[1], speedPair[1]];
  recItems(ctx, 3, it3, true);
  const s3 = sheet(ctx, 3, t, "Compare unit rates (better buy & speed)", "Calculate BOTH unit rates to compare prices, speeds, or mileage.",
    k => wpCells(lettered(it3.map(it => it.html(k))), ROWS2),
    [`<span>For "better buy," compare <b>cost ÷ quantity</b>—the lower unit price is the better deal!</span>`, "Lower unit price = better buy."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "6.PFA.2.a", strand: "PFA", title: "Identify Unit Rates", levels: ["Unit rates from contexts", "Unit rates from tables and graphs", "Compare unit rates (better buy & speed)"], build: buildPFA2a });

// ---------------------------------------------------------------- 6.PFA.2.b  Missing value in ratio table using unit rate
function buildPFA2b(ctx) {
  const t = "Missing Values with Unit Rates";
  const it1 = ctx.gen(4, rng => {
    const u = rng.pick(PFA12_UNIT_RATES);
    const intRates = u.rates.filter(Number.isInteger);
    const rate = rng.pick(intRates);
    const x2 = rng.int(2, 4), x3 = rng.int(x2 + 1, 7), x4 = rng.int(x3 + 1, 12);
    const xs = [1, x2, x3, x4];
    const unitAns = u.money ? `$${rate} per ${u.x1}` : `${rate} ${u.y} per ${u.x1}`;
    return {
      id: `pfa2b1:${u.hX}:${u.hY}:${rate}:${xs.join(",")}`,
      q: `${u.hX}/${u.hY} at ${rate} per 1. Complete missing values for ${xs.join(",")}.`,
      a: xs.map(x => `${x}:${x * rate}`).join(", "), note: `Unit rate = ${rate}`,
      html: k => `<div class="stack"><table class="rtbl"><tr><th>${u.hX}</th><td>${xs[0]}</td><td>${xs[1]}</td><td>${blank(k, String(xs[2]), "xs")}</td><td>${xs[3]}</td></tr><tr><th>${u.hY}</th><td>${xs[0] * rate}</td><td>${blank(k, String(xs[1] * rate), "xs")}</td><td>${xs[2] * rate}</td><td>${blank(k, String(xs[3] * rate), "xs")}</td></tr></table><div class="row"><span class="small">Unit rate:</span>${blank(k, unitAns, "m")}</div></div>`
    };
  }, x => x.id);
  recItems(ctx, 1, it1);
  const s1 = sheet(ctx, 1, t, "Use the given unit rate", "Use the unit rate (for 1) to multiply or divide and fill in every missing value in the table.",
    k => wpCells(numbered(it1.map(it => it.html(k))), ROWS2),
    [`<span>Unit rate = 8 dollars/ticket → 5 tickets = 5 × 8 = <b>$40</b>; $72 ÷ 8 = <b>9 tickets</b>.</span>`, "Multiply by unit rate; divide to go backwards."], PB);

  // L2: Unit rate NOT shown in table (must find it first!)
  const it2 = ctx.gen(4, rng => {
    const u = rng.pick(PFA12_UNIT_RATES);
    const rate = rng.pick(u.rates);
    const x1 = rng.int(2, 4), x2 = rng.int(x1 + 1, 6), x3 = rng.int(x2 + 1, 8), x4 = rng.int(x3 + 1, 12);
    const xs = [x1, x2, x3, x4];
    if (!Number.isInteger(rate) && xs.some(x => x % 2 !== 0)) return null;
    return {
      id: `pfa2b2:${u.hX}:${u.hY}:${rate}:${xs.join(",")}`,
      q: `${u.hX}/${u.hY} proportional table (${xs[0]}→${fmtDec(xs[0] * rate)}). Find unit rate and missing values.`,
      a: `Rate ${fmtDec(rate)}; ${xs.map(x => `${x}:${fmtDec(x * rate)}`).join(", ")}`, note: "",
      html: k => `<div class="stack"><div class="small">Find the unit rate first, then complete the table:</div><table class="rtbl"><tr><th>${u.hX}</th><td>${xs[0]}</td><td>${xs[1]}</td><td>${blank(k, String(xs[2]), "xs")}</td><td>${xs[3]}</td></tr><tr><th>${u.hY}</th><td>${fmtDec(xs[0] * rate)}</td><td>${blank(k, fmtDec(xs[1] * rate), "xs")}</td><td>${fmtDec(xs[2] * rate)}</td><td>${blank(k, fmtDec(xs[3] * rate), "xs")}</td></tr></table><div class="row"><span class="small">Unit rate:</span>${blank(k, fmtDec(rate), "xs")}</div></div>`
    };
  }, x => x.id);
  recItems(ctx, 2, it2);
  const s2 = sheet(ctx, 2, t, "Find the unit rate first", "Divide a complete column (bottom ÷ top) to find the unit rate, then complete every missing value.",
    k => wpCells(numbered(it2.map(it => it.html(k))), ROWS2),
    [`<span>2 lb cost $7 → unit rate = $7 ÷ 2 = <b>$3.50/lb</b> → 5 lb cost 5 × $3.50 = <b>$17.50</b>.</span>`, "Divide complete column for unit rate."], PB);

  // L3: Parametric contextual multi-step unit rate problems
  const N = namer(ctx);
  const l3a = ctx.gen(1, rng => {
    const itm = rng.pick(PFA12_BUY_ITEMS);
    const p = rng.pick(itm.prices);
    const q1 = rng.int(2, 5), q2 = rng.int(6, 12);
    if (q2 % q1 === 0) return null;
    const c1 = fmtMoney(p * q1), c2 = fmtMoney(p * q2), u = fmtMoney(p);
    return {
      id: `pfa2b3a:${itm.pl}:${p}:${q1}:${q2}`,
      q: `${q1} ${itm.pl} cost ${c1}. Use the unit rate to find the cost of ${q2} ${itm.pl}.`,
      a: c2, note: `${u} × ${q2} = ${c2}`,
      html: k => wpBody(k, { text: `<b>${q1} ${itm.pl} cost ${c1}</b>. Use the unit rate to find the cost of <b>${q2} ${itm.pl}</b>.`, ans: c2, steps: `${c1} ÷ ${q1} = ${u}/${itm.sg}; ${q2} × ${u} = ${c2}` })
    };
  }, x => x.id)[0];

  const l3b = ctx.gen(1, rng => {
    const nm = N();
    const rate = rng.int(3, 12), w1 = rng.int(3, 7), w2 = rng.int(8, 18);
    if (w2 % w1 === 0) return null;
    return {
      id: `pfa2b3b:${rate}:${w1}:${w2}`,
      q: `${nm} saves $${rate * w1} in ${w1} weeks at a constant rate. How many weeks to save $${rate * w2}?`,
      a: `${w2} weeks`, note: `$${rate}/week; $${rate * w2} ÷ $${rate} = ${w2}`,
      html: k => wpBody(k, { text: `${nm} saves <b>$${rate * w1} in ${w1} weeks</b> at the same rate each week. <b>How many weeks to save $${rate * w2}?</b>`, unit: "weeks", ans: String(w2), steps: `$${rate * w1}÷${w1} = $${rate}/wk; $${rate * w2}÷$${rate} = ${w2}` })
    };
  }, x => x.id)[0];

  const l3c = ctx.gen(1, rng => {
    const u = rng.pick(PFA12_UNIT_RATES.filter(x => !x.money));
    const rate = rng.pick(u.rates.filter(Number.isInteger));
    const d1 = rng.int(2, 5), d2 = rng.int(6, 11);
    if (d2 % d1 === 0) return null;
    const prep = u.x === "hours" || u.x === "minutes" || u.x === "seconds" ? "in" : u.x === "gallons" ? "on" : "for";
    return {
      id: `pfa2b3c:${u.y}:${rate}:${d1}:${d2}`,
      q: `${u.subj} ${rate * d1} ${u.y} ${prep} ${d1} ${u.x}. At this rate, how many ${u.y} ${prep} ${d2} ${u.x}?`,
      a: `${rate * d2} ${u.y}`, note: `${rate}/${u.x1} × ${d2} = ${rate * d2}`,
      html: k => wpBody(k, { text: `${u.subj} <b>${rate * d1} ${u.y} ${prep} ${d1} ${u.x}</b> at a constant rate. <b>How many ${u.y} ${prep} ${d2} ${u.x}?</b>`, unit: u.y, ans: String(rate * d2), steps: `${rate * d1}÷${d1} = ${rate}/${u.x1}; ${rate}×${d2} = ${rate * d2}` })
    };
  }, x => x.id)[0];

  const l3d = ctx.gen(1, rng => {
    const itm = rng.pick(PFA12_BUY_ITEMS);
    const p = rng.pick([50, 75, 100, 125, 150]);
    const q1 = rng.int(2, 5), q2 = rng.int(6, 14);
    if (q2 === q1) return null;
    const c1 = fmtMoney(p * q1), budget = fmtMoney(p * q2), u = fmtMoney(p);
    return {
      id: `pfa2b3d:${itm.pl}:${p}:${q1}:${q2}`,
      q: `${q1} ${itm.pl} cost ${c1}. How many ${itm.pl} can you buy for ${budget}?`,
      a: `${q2} ${itm.pl}`, note: `${u}/${itm.sg}; ${budget} ÷ ${u} = ${q2}`,
      html: k => wpBody(k, { text: `<b>${q1} ${itm.pl} cost ${c1}</b>. <b>How many ${itm.pl} can you buy for ${budget}?</b>`, unit: itm.pl, ans: String(q2), steps: `${u}/${itm.sg}; ${budget} ÷ ${u} = ${q2}` })
    };
  }, x => x.id)[0];

  const it3 = [l3a, l3b, l3c, l3d];
  recItems(ctx, 3, it3, true);
  const s3 = sheet(ctx, 3, t, "Unit-rate word problems", "Find the unit rate first, then multiply or divide to answer each question.",
    k => wpCells(lettered(it3.map(it => it.html(k))), ROWS2),
    [`<span>Find the rate for 1 unit, then scale to the target quantity.</span>`, "Find rate for 1, then scale."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "6.PFA.2.b", strand: "PFA", title: "Missing Values with Unit Rates", levels: ["Use the given unit rate", "Find the unit rate first", "Unit-rate word problems"], build: buildPFA2b });

// ---------------------------------------------------------------- 6.PFA.2.c  Proportional or not? (tables, contexts, graphs)
function buildPFA2c(ctx) {
  const t = "Proportional or Not?";
  const xSets = [[1, 2, 3, 4], [2, 4, 6, 8], [1, 3, 5, 7], [2, 3, 5, 6], [1, 2, 4, 5], [2, 4, 5, 8]];
  const prop1 = ctx.gen(3, rng => {
    const k = rng.pick([1.5, 2, 2.5, 3, 3.5, 4, 5, 6, 7, 8, 9, 10, 12]);
    const xs = rng.pick(xSets);
    if (!Number.isInteger(k) && xs.some(x => x % 2 !== 0)) return null;
    const ys = xs.map(x => fmtDec(x * k));
    return {
      id: `pfa2c1:p:${k}:${xs.join(",")}`,
      xs, ys, ok: true, why: `y ÷ x = ${fmtDec(k)} for every pair`
    };
  }, x => x.id);

  const nonProp1 = ctx.gen(3, (rng, idx) => {
    const mode = idx % 3;
    if (mode === 0) {
      const xs = rng.pick([[1, 2, 3, 4], [1, 2, 4, 5], [2, 3, 4, 6]]);
      const k = rng.int(2, 7), b = rng.int(1, 8);
      const ys = xs.map(x => x * k + b);
      return {
        id: `pfa2c1:n0:${k}:${b}:${xs.join(",")}`,
        xs, ys, ok: false, why: `y ÷ x changes (${fmtDec(ys[0] / xs[0], 2)}, ${fmtDec(ys[1] / xs[1], 2)}…)`
      };
    } else if (mode === 1) {
      const xs = [0, 1, 2, 3];
      const k = rng.int(2, 8), b = rng.int(1, 9);
      const ys = xs.map(x => x * k + b);
      return {
        id: `pfa2c1:n1:${k}:${b}`,
        xs, ys, ok: false, why: `Does not pass through (0, 0) — starts at (0, ${b})`
      };
    } else {
      const xs = [1, 2, 3, 4];
      const a = rng.int(1, 3), c = rng.int(0, 4);
      const ys = xs.map(x => a * x * x + c);
      return {
        id: `pfa2c1:n2:${a}:${c}`,
        xs, ys, ok: false, why: `y ÷ x changes (${ys.map((y, i) => fmtDec(y / xs[i], 1)).join(", ")})`
      };
    }
  }, x => x.id);

  const tbls1 = ctx.rng.shuffle([...prop1, ...nonProp1]);
  const it1 = tbls1.map(x => ({
    q: `Table x=${x.xs.join(",")}, y=${x.ys.join(",")}. Proportional?`,
    a: x.ok ? "Proportional" : "Not proportional", note: x.why,
    html: k => `<div class="stack"><table class="rtbl"><tr><th>x</th>${x.xs.map(v => `<td>${v}</td>`).join("")}</tr><tr><th>y</th>${x.ys.map(v => `<td>${v}</td>`).join("")}</tr></table><div class="row">${words(k, ["Proportional", "Not proportional"], x.ok ? 0 : 1)}</div>${kstep(k, x.why)}</div>`
  }));
  recItems(ctx, 1, it1);
  const s1 = sheet(ctx, 1, t, "Check tables for constant ratio", "A table is proportional if y ÷ x is the SAME for every nonzero pair (and x = 0 gives y = 0). Circle your choice.",
    k => wpCells(numbered(it1.map(it => it.html(k))), ROWS3),
    [`<span>Check <b>y ÷ x</b> for every column. If all ratios match (and (0,0) fits), it is <b>Proportional</b>!</span>`, "Constant y ÷ x and passes through (0,0)."], PB);

  // L2: Parametric graphs (straight line through origin vs nonzero y-intercept vs curved)
  const gProp = ctx.gen(2, rng => {
    const yStep = rng.pick([1, 2, 3, 4, 5, 6]);
    const slope = rng.pick([1, 2]);
    const xMax = slope === 1 ? rng.pick([4, 6]) : 3;
    const pts = slope === 1
      ? (xMax === 6 ? [[0, 0], [2, 2 * yStep], [4, 4 * yStep], [6, 6 * yStep]] : [[0, 0], [1, yStep], [2, 2 * yStep], [3, 3 * yStep], [4, 4 * yStep]])
      : [[0, 0], [1, 2 * yStep], [2, 4 * yStep], [3, 6 * yStep]];
    const yMax = slope === 1 ? xMax * yStep : 6 * yStep;
    return {
      id: `pfa2c2:p:${yStep}:${slope}:${xMax}`,
      pts, xMax: slope === 2 ? 4 : xMax, yMax, yStep, ok: true,
      why: `Straight line through (0, 0) with constant rate ${slope * yStep}`
    };
  }, x => x.id);

  const gNon = ctx.gen(2, (rng, idx) => {
    const yStep = rng.pick([1, 2, 3, 4, 5]);
    if (idx === 0) {
      const bUnits = rng.pick([1, 2, 3]);
      const b = bUnits * yStep;
      const pts = [[0, b], [1, b + yStep], [2, b + 2 * yStep], [3, b + 3 * yStep]];
      return {
        id: `pfa2c2:nb:${yStep}:${bUnits}`,
        pts, xMax: 4, yMax: (bUnits + 3) * yStep, yStep, ok: false,
        why: `Straight line, but starts at (0, ${b}) not (0, 0)`
      };
    } else {
      const curveType = rng.int(0, 1);
      const raw = curveType === 0 ? [[0, 0], [1, 1], [2, 3], [3, 6]] : [[0, 0], [1, 2], [2, 3], [3, 6]];
      const pts = raw.map(([x, y]) => [x, y * yStep]);
      return {
        id: `pfa2c2:nc:${yStep}:${curveType}`,
        pts, xMax: 4, yMax: 6 * yStep, yStep, ok: false,
        why: "Not a straight line (rate changes)"
      };
    }
  }, x => x.id);

  const g2s = ctx.rng.shuffle([...gProp, ...gNon]);
  const it2 = g2s.map((g, i) => ({
    q: `Graph ${i + 1} (${g.pts.map(p => `(${p[0]},${p[1]})`).join(", ")}). Proportional?`,
    a: g.ok ? "Proportional" : "Not proportional", note: g.why,
    html: k => `<div class="hpair"><div class="svgwrap">${coordPlane({ q1Only: true, xMax: g.xMax, yMax: g.yMax, yStep: g.yStep, linePts: g.pts, points: g.pts.map(([x, y]) => ({ x, y })), size: 126 })}</div><div class="stack"><div class="row">${words(k, ["Proportional", "Not proportional"], g.ok ? 0 : 1)}</div>${kstep(k, g.why)}</div></div>`
  }));
  recItems(ctx, 2, it2);
  const s2 = sheet(ctx, 2, t, "Check graphs", "A graph represents a proportional relationship ONLY if it is a straight line passing through the origin (0, 0).",
    k => wpCells(numbered(it2.map(it => it.html(k))), ROWS2),
    [`<span>Proportional graph = <b>straight line</b> + <b>passes through (0, 0)</b>.</span>`, "Straight line through (0,0)."], PB);

  // L3: Parametric contextual situations (pure rate vs fixed startup fee/initial value)
  const propTpl = [
    r => ({ s: `Movie tickets cost $${r} each with no extra fee.`, why: `Cost ÷ tickets = $${r}; 0 tickets = $0` }),
    r => ({ s: `A car travels at a constant speed of ${r} miles per hour.`, why: `Distance ÷ hours = ${r}; 0 hours = 0 miles` }),
    r => ({ s: `Apples cost $${r.toFixed(2)} per pound.`, why: `Constant rate $${r.toFixed(2)}/lb; 0 lb = $0` }),
    r => ({ s: `A baker makes ${r} muffins in each pan.`, why: `Muffins ÷ pans = ${r}; 0 pans = 0 muffins` }),
    r => ({ s: `A tutor earns $${r} per hour with no base fee.`, why: `Pay ÷ hours = $${r}; 0 hours = $0` }),
    r => ({ s: `A printer outputs ${r} pages per minute at a steady rate.`, why: `Pages ÷ minutes = ${r}; 0 min = 0 pages` }),
    r => ({ s: `A cyclist rides at a steady ${r} miles per hour.`, why: `Miles ÷ hours = ${r}; 0 hours = 0 miles` }),
    r => ({ s: `Notebooks cost $${r.toFixed(2)} each with no tax or fee.`, why: `Constant price $${r.toFixed(2)} each; 0 = $0` })
  ];
  const nonPropTpl = [
    (b, r) => ({ s: `A gym charges a $${b} sign-up fee plus $${r} per month.`, why: `At 0 months, cost is $${b} (not $0)` }),
    (b, r) => ({ s: `A plumber charges $${b} to visit plus $${r} per hour.`, why: `$${b} visit fee means ratio changes each hour` }),
    (b, r) => ({ s: `A plant starts ${b} inches tall and grows ${r} inches per week.`, why: `Starts at (0, ${b}), not (0, 0)` }),
    (b, r) => ({ s: `A taxi charges a $${b} base fare plus $${r} per mile.`, why: `Starts at $${b} for 0 miles (not $0)` }),
    (b, r) => ({ s: `A pool starts with ${b} gallons and fills at ${r} gal/min.`, why: `Starts at (0, ${b}), not (0, 0)` }),
    (b, r) => ({ s: `Bowling shoes cost $${b} to rent plus $${r} per game.`, why: `Fixed $${b} shoe fee breaks proportionality` }),
    (b, r) => ({ s: `A club charges $${b} to join plus $${r} per workshop.`, why: `$${b} join fee means 0 workshops ≠ $0` }),
    (b, r) => ({ s: `A savings account starts with $${b} and adds $${r} each week.`, why: `Starts at (0, ${b}), not (0, 0)` })
  ];

  const c3Prop = ctx.gen(3, rng => {
    const ti = rng.int(0, propTpl.length - 1);
    const isDec = ti === 2 || ti === 7;
    const r = isDec ? rng.pick([1.5, 2.25, 2.5, 3.25, 3.5, 4.5])
      : ti === 1 ? rng.pick([35, 40, 45, 50, 55, 60, 65])
      : rng.int(5, 25);
    const obj = propTpl[ti](r);
    return { id: `pfa2c3:p:${ti}:${r}`, s: obj.s, ok: true, why: obj.why };
  }, x => x.id);

  const c3Non = ctx.gen(3, rng => {
    const ti = rng.int(0, nonPropTpl.length - 1);
    const b = ti === 2 ? rng.int(3, 12) : ti === 4 ? rng.pick([20, 30, 40, 50, 60]) : rng.pick([4, 5, 10, 15, 20, 25, 30, 35, 40, 50]);
    const r = ti === 2 ? rng.int(1, 5) : rng.int(3, 45);
    const obj = nonPropTpl[ti](b, r);
    return { id: `pfa2c3:n:${ti}:${b}:${r}`, s: obj.s, ok: false, why: obj.why };
  }, x => x.id);

  const ctx3 = ctx.rng.shuffle([...c3Prop, ...c3Non]);
  const it3 = ctx3.map(x => ({ q: `Proportional? ${x.s}`, a: x.ok ? "Proportional" : "Not proportional", note: x.why, html: k => cellbox(k, x.s, `<div class="row">${words(k, ["Proportional", "Not proportional"], x.ok ? 0 : 1)}</div>`, "", x.why) }));
  recItems(ctx, 3, it3, true);
  const s3 = sheet(ctx, 3, t, "Proportional situations in context", "Watch for fixed starting fees or initial heights—those break proportionality!",
    k => wpCells(lettered(it3.map(it => it.html(k))), ROWS3),
    [`<span>No starting fee + constant rate → <b>Proportional</b>. Starting fee (e.g., +$20) → <b>Not proportional</b>.</span>`, "Fixed starting fee → not proportional."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "6.PFA.2.c", strand: "PFA", title: "Proportional or Not?", levels: ["Check tables for constant ratio", "Check graphs", "Proportional situations in context"], build: buildPFA2c });

// ---------------------------------------------------------------- 6.PFA.2.d  From context, find unit rate and create table/graph
function buildPFA2d(ctx) {
  const t = "Build Tables & Graphs from Context";
  const smallCtx = [
    { mk: (d, r) => `A hiker walks ${d * r} miles in ${d} hours at a steady pace.`, xL: "Hours", yL: "Miles", rates: [2, 3, 4, 5, 6] },
    { mk: (d, r) => `Tickets cost $${d * r} for ${d} tickets.`, xL: "Tickets", yL: "Cost", rates: [3, 4, 5, 6, 7, 8, 9] },
    { mk: (d, r) => `A faucet fills ${d * r} gallons in ${d} minutes.`, xL: "Minutes", yL: "Gallons", rates: [2, 3, 4, 5, 6, 8] },
    { mk: (d, r) => `A bike rolls ${d * r} meters in ${d} seconds.`, xL: "Seconds", yL: "Meters", rates: [3, 4, 5, 6, 7, 8] },
    { mk: (d, r) => `A swimmer swims ${d * r} laps in ${d} minutes.`, xL: "Minutes", yL: "Laps", rates: [2, 3, 4, 5, 6, 7] },
    { mk: (d, r) => `A farm packs ${d * r} apples in ${d} bags.`, xL: "Bags", yL: "Apples", rates: [4, 5, 6, 7, 8, 9] },
    { mk: (d, r) => `A baker bakes ${d * r} muffins in ${d} pans.`, xL: "Pans", yL: "Muffins", rates: [4, 6, 8, 9] },
    { mk: (d, r) => `A player scores ${d * r} points in ${d} games.`, xL: "Games", yL: "Points", rates: [3, 4, 5, 6, 8, 9] },
    { mk: (d, r) => `Notebooks cost $${d * r} for ${d} notebooks.`, xL: "Books", yL: "Cost", rates: [2, 3, 4, 5, 6] },
    { mk: (d, r) => `A case holds ${d * r} bottles in ${d} packs.`, xL: "Packs", yL: "Bottles", rates: [4, 6, 8, 9] }
  ];
  const c1 = ctx.gen(2, rng => {
    const tpl = rng.pick(smallCtx);
    const rate = rng.pick(tpl.rates), d = rng.int(2, 4);
    return {
      id: `pfa2d1:${tpl.xL}:${tpl.yL}:${rate}:${d}`,
      s: tpl.mk(d, rate), xL: tpl.xL, yL: tpl.yL, rate
    };
  }, x => x.id);
  const it1 = c1.map(c => ({
    q: `${c.s} Unit rate, table for x=0..4, and graph.`,
    a: `Rate=${c.rate}; (0,0),(1,${c.rate}),(2,${2 * c.rate}),(3,${3 * c.rate}),(4,${4 * c.rate})`, note: "", c
  }));
  recItems(ctx, 1, it1);
  const s1 = sheet(ctx, 1, t, "Find unit rate, table, and graph", "Find the unit rate from each story, fill in the table, and graph the points on the coordinate plane.",
    k => g2(it1.map((it, i) => {
      const c = it.c, xs = [0, 1, 2, 3, 4], pts = xs.map(x => [x, x * c.rate]);
      return `<div class="stack"><div class="small"><b>${i + 1})</b> ${c.s}</div><div class="row"><span>Unit rate:</span>${blank(k, `${c.rate} ${c.yL.toLowerCase()}/${c.xL.slice(0, -1).toLowerCase()}`, "m")}</div><table class="rtbl"><tr><th>${c.xL}</th>${xs.map(x => `<td>${x}</td>`).join("")}</tr><tr><th>${c.yL}</th>${xs.map((x, j) => `<td>${j === 0 ? 0 : blank(k, String(x * c.rate), "xs")}</td>`).join("")}</tr></table><div class="svgcenter">${coordPlane({ q1Only: true, xMax: 4, yMax: c.rate * 4, yStep: c.rate, xLabel: c.xL[0].toLowerCase(), yLabel: c.yL[0].toLowerCase(), linePts: k ? pts : null, keyPoints: k ? pts.map(([x, y]) => ({ x, y })) : [], interactive: !k, mode: "line", targetPts: pts, size: 175 })}</div></div>`;
    })),
    [`<span>Find the rate for 1 unit, multiply for x = 1, 2, 3, 4, and plot (0, 0), (1, r), (2, 2r)… in a straight line.</span>`, "Plot (0,0), (1,r), (2,2r)..."]);

  // L2: Two more contexts with larger y-scales (compact 1-word headers!)
  const largeCtx = [
    { mk: (d, r) => `A car drives ${d * r} miles in ${d} hours.`, xL: "Hours", yL: "Miles", rates: [30, 35, 40, 45, 50, 55, 60] },
    { mk: (d, r) => `A store sells ${d} shirts for $${d * r}.`, xL: "Shirts", yL: "Cost", rates: [10, 12, 14, 15, 16, 18, 20, 25] },
    { mk: (d, r) => `A printer prints ${d * r} pages in ${d} minutes.`, xL: "Minutes", yL: "Pages", rates: [12, 15, 18, 20, 24, 25, 30] },
    { mk: (d, r) => `A baker makes ${d * r} muffins in ${d} pans.`, xL: "Pans", yL: "Muffins", rates: [10, 12, 14, 16, 18, 20] },
    { mk: (d, r) => `A tutor earns $${d * r} in ${d} hours.`, xL: "Hours", yL: "Pay", rates: [12, 15, 16, 18, 20, 24, 25, 30] },
    { mk: (d, r) => `A typist types ${d * r} words in ${d} minutes.`, xL: "Minutes", yL: "Words", rates: [30, 35, 40, 45, 50, 60] },
    { mk: (d, r) => `A truck goes ${d * r} miles on ${d} gallons.`, xL: "Gallons", yL: "Miles", rates: [18, 20, 24, 25, 30, 35] },
    { mk: (d, r) => `A pack holds ${d * r} stickers on ${d} sheets.`, xL: "Sheets", yL: "Stickers", rates: [10, 12, 15, 16, 20, 24] },
    { mk: (d, r) => `A maker uses ${d * r} beads for ${d} bracelets.`, xL: "Items", yL: "Beads", rates: [12, 15, 16, 18, 20, 25] },
    { mk: (d, r) => `A cyclist rides ${d * r} miles in ${d} hours.`, xL: "Hours", yL: "Miles", rates: [10, 12, 14, 15, 16, 18, 20] }
  ];
  const c2 = ctx.gen(2, rng => {
    const tpl = rng.pick(largeCtx);
    const rate = rng.pick(tpl.rates), d = rng.int(2, 4);
    return {
      id: `pfa2d2:${tpl.xL}:${tpl.yL}:${rate}:${d}`,
      s: tpl.mk(d, rate), xL: tpl.xL, yL: tpl.yL, rate, yStep: rate
    };
  }, x => x.id);
  const it2 = c2.map(c => ({ q: `${c.s} Unit rate, table (0..4), and graph.`, a: `Rate=${c.rate}; (1,${c.rate}), (2,${2 * c.rate}), (3,${3 * c.rate}), (4,${4 * c.rate})`, note: "", c }));
  recItems(ctx, 2, it2);
  const s2 = sheet(ctx, 2, t, "Scaled proportional graphs", "Find the unit rate, complete the table, and click points on the scaled grid to graph each line.",
    k => g2(it2.map((it, i) => {
      const c = it.c, xs = [0, 1, 2, 3, 4], pts = xs.map(x => [x, x * c.rate]);
      return `<div class="stack"><div class="small"><b>${i + 1})</b> ${c.s}</div><div class="row"><span>Unit rate:</span>${blank(k, String(c.rate), "xs")}</div><table class="rtbl"><tr><th>${c.xL}</th>${xs.map(x => `<td>${x}</td>`).join("")}</tr><tr><th>${c.yL}</th>${xs.map(x => `<td>${blank(k, String(x * c.rate), "xs")}</td>`).join("")}</tr></table><div class="svgcenter">${coordPlane({ q1Only: true, xMax: 4, yMax: c.rate * 4, yStep: c.yStep, xLabel: c.xL[0].toLowerCase(), yLabel: c.yL[0].toLowerCase(), linePts: k ? pts : null, keyPoints: k ? pts.map(([x, y]) => ({ x, y })) : [], interactive: !k, mode: "line", targetPts: pts, size: 175 })}</div></div>`;
    })),
    [`<span>Every proportional table starts at (0, 0) and rises by the unit rate for each +1 step in x.</span>`, "Add unit rate per +1 in x."]);

  // L3: Parametric graph interpretation
  const l3a = ctx.gen(1, rng => {
    const u = rng.pick(PFA12_UNIT_RATES.filter(x => !x.money));
    const r = rng.pick(u.rates.filter(Number.isInteger));
    const x2 = rng.int(3, 7);
    return {
      id: `pfa2d3a:${u.y}:${r}:${x2}`,
      q: `${u.subj} ${r} ${u.y} per ${u.x1}. Explain what (0, 0), (1, ${r}), and (${x2}, ${x2 * r}) mean.`,
      a: `0 ${u.x}→0 ${u.y}; 1 ${u.x1}→${r} ${u.y} (unit rate); ${x2} ${u.x}→${x2 * r} ${u.y}`, note: "",
      html: k => cellbox(k, `${u.subj} <b>${r} ${u.y} per ${u.x1}</b>. Explain what <b>(0, 0)</b>, <b>(1, ${r})</b>, and <b>(${x2}, ${x2 * r})</b> mean.`, "", `${wline(k)}${wline(k)}`, `0 ${u.x}: 0 ${u.y}; 1 ${u.x1}: ${r} ${u.y} (unit rate); ${x2} ${u.x}: ${x2 * r} ${u.y}.`)
    };
  }, x => x.id)[0];

  const l3b = ctx.gen(1, rng => {
    const r = rng.int(3, 14), x1 = rng.int(2, 6), x2 = rng.int(5, 11);
    if (x2 === x1) return null;
    return {
      id: `pfa2d3b:${r}:${x1}:${x2}`,
      q: `On a proportional graph, point (${x1}, ${x1 * r}) is on the line. Name the points where x = 1 and x = ${x2}.`,
      a: `(1, ${r}) and (${x2}, ${x2 * r})`, note: `${x1 * r} ÷ ${x1} = ${r}; ${x2} × ${r} = ${x2 * r}`,
      html: k => wpBody(k, { text: `A proportional graph goes through <b>(${x1}, ${x1 * r})</b>. Find the points for <b>x = 1</b> and <b>x = ${x2}</b>.`, ans: `(1, ${r}) and (${x2}, ${x2 * r})`, steps: `Unit rate = ${x1 * r}÷${x1} = ${r}` })
    };
  }, x => x.id)[0];

  const l3c = ctx.gen(1, rng => {
    const rA = rng.int(2, 12), rB = rng.int(2, 12);
    if (rA === rB) return null;
    const win = rA > rB ? "Line A" : "Line B";
    const hi = Math.max(rA, rB), lo = Math.min(rA, rB);
    return {
      id: `pfa2d3c:${rA}:${rB}`,
      q: `Line A passes through (0,0) and (1,${rA}). Line B passes through (0,0) and (1,${rB}). Which is steeper? Why?`,
      a: `${win} (larger unit rate: ${hi} > ${lo})`, note: "",
      html: k => cellbox(k, `Line A goes through (0,0) and (1,${rA}). Line B goes through (0,0) and (1,${rB}). Which is <b>steeper</b> and why?`, "", wline(k), `${win} has the larger unit rate (${hi} > ${lo}), so y grows faster.`)
    };
  }, x => x.id)[0];

  const l3d = ctx.gen(1, rng => {
    const itm = rng.pick(["Apples", "Peaches", "Oranges", "Grapes", "Tickets", "Notebooks", "Muffins", "Shirts"]);
    const unit = itm === "Tickets" ? "ticket" : itm === "Notebooks" ? "notebook" : itm === "Muffins" ? "muffin" : itm === "Shirts" ? "shirt" : "pound";
    const r = rng.int(2, 10), x0 = rng.int(3, 9);
    const onLine = rng.int(0, 1) === 0;
    const yTest = onLine ? x0 * r : x0 * r + rng.pick([-3, -2, 2, 3, 4]);
    const why = onLine ? `${x0} × $${r} = $${x0 * r}, so (${x0}, ${yTest}) is on the graph.` : `${x0} × $${r} = $${x0 * r}, not $${yTest}.`;
    return {
      id: `pfa2d3d:${itm}:${r}:${x0}:${yTest}`,
      q: `${itm} cost $${r} per ${unit}. Would (${x0}, ${yTest}) lie on the graph? Explain.`,
      a: onLine ? `Yes (${x0} × ${r} = ${yTest})` : `No (${x0} × ${r} = ${x0 * r}, not ${yTest})`, note: "",
      html: k => cellbox(k, `${itm} cost <b>$${r} per ${unit}</b>. Does <b>(${x0}, ${yTest})</b> lie on the graph? Explain.`, `<div class="row">${words(k, ["Yes", "No"], onLine ? 0 : 1)}</div>`, wline(k), why)
    };
  }, x => x.id)[0];

  const it3 = [l3a, l3b, l3c, l3d];
  recItems(ctx, 3, it3, true);
  const s3 = sheet(ctx, 3, t, "Interpret proportional graphs", "Connect ordered pairs on a proportional graph back to the real-world unit rate.",
    k => wpCells(lettered(it3.map(it => it.html(k))), ROWS2),
    [`<span>The point <b>(1, r)</b> always shows the unit rate, and a larger unit rate makes a <b>steeper</b> line.</span>`, "(1,r) is unit rate; larger r = steeper."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "6.PFA.2.d", strand: "PFA", title: "Build Tables & Graphs from Context", levels: ["Find unit rate, table, and graph", "Scaled proportional graphs", "Interpret proportional graphs"], build: buildPFA2d });

// ---------------------------------------------------------------- 6.PFA.2.e  Connect verbal, table, and graph representations
function buildPFA2e(ctx) {
  const t = "Connect Descriptions, Tables & Graphs";
  const l1Pick = ctx.gen(1, rng => {
    const u = rng.pick(PFA12_UNIT_RATES);
    const r = rng.pick(u.rates.filter(Number.isInteger));
    const xT = rng.int(4, 7), xAsk = rng.int(8, 13);
    return { id: `pfa2e1:${u.hX}:${u.hY}:${r}:${xT}:${xAsk}`, u, r, xT, xAsk };
  }, x => x.id)[0];
  const { u: u1, r: r1, xT, xAsk } = l1Pick;
  const fmtY = v => u1.money ? `$${v}` : String(v);
  const tblXs1 = [1, 2, 3, xT];
  const it1 = [
    { q: `Unit rate from the graph through (0,0), (1,${r1}), (2,${2 * r1})`, a: u1.money ? `$${r1} per ${u1.x1}` : `${r1} ${u1.y} per ${u1.x1}`, note: "" },
    { q: `Fill table for ${tblXs1.join(", ")} ${u1.x}`, a: tblXs1.map(x => fmtY(x * r1)).join(", "), note: "" },
    { q: `Write a sentence describing the relationship`, a: u1.money ? `Each ${u1.x1} is $${r1}.` : `There are ${r1} ${u1.y} per ${u1.x1}.`, note: "" },
    { q: `What is the ${u1.hY.toLowerCase()} for ${xAsk} ${u1.x}?`, a: fmtY(xAsk * r1), note: `${xAsk} × ${r1}` }
  ];
  recItems(ctx, 1, it1);
  const pts1 = [[0, 0], [1, r1], [2, 2 * r1], [3, 3 * r1], [4, 4 * r1]];
  const s1 = sheet(ctx, 1, t, "Graph → table → words", `Use the graph (${u1.hX} vs. ${u1.hY}) to fill in the table and write a verbal description.`,
    k => `<div class="hpair" style="justify-content:center;gap:20pt;margin-bottom:8pt"><div>${coordPlane({ q1Only: true, xMax: 4, yMax: 4 * r1, yStep: r1, xLabel: u1.hX[0].toLowerCase(), yLabel: u1.money ? "$" : u1.hY[0].toLowerCase(), linePts: pts1, points: pts1.slice(1).map(([x, y]) => ({ x, y })), size: 170 })}</div><table class="rtbl"><tr><th>${u1.hX}</th><th>${u1.hY}</th></tr>${tblXs1.map(x => `<tr><td>${x}</td><td>${blank(k, fmtY(x * r1), "xs")}</td></tr>`).join("")}</table></div>` +
      `<div class="qrows">${it1.map((it, i) => `<div class="mrow"><span class="qn">${i + 1})</span><span class="mt">${it.q}</span>${blank(k, it.a, "l")}</div>`).join("")}</div>`,
    [`<span>Verbal description, ratio table, and straight-line graph through (0,0) all share the SAME unit rate!</span>`, "All three representations share the same unit rate."]);

  // L2: Parametric matching of descriptions, tables, and graphs
  const l2a = ctx.gen(1, rng => {
    const u = rng.pick(PFA12_UNIT_RATES.filter(x => !x.money && x.rates.some(v => Number.isInteger(v) && v >= 2 && v <= 15)));
    const r = rng.pick(u.rates.filter(v => Number.isInteger(v) && v >= 2 && v <= 15));
    const good = `(1,${r}), (2,${2 * r}), (3,${3 * r})`;
    const bad1 = `(1,${r + 1}), (2,${r + 2}), (3,${r + 3})`;
    const rAlt = r > 2 ? r - 1 : r + 2;
    const bad2 = `(1,${rAlt}), (2,${2 * rAlt}), (3,${3 * rAlt})`;
    const opts = rng.shuffle([{ t: good, ok: true }, { t: bad1, ok: false }, { t: bad2, ok: false }]);
    const ok = opts.findIndex(o => o.ok);
    const story = `${u.subj} ${r} ${u.y} per ${u.x1}.`;
    return {
      id: `pfa2e2a:${u.y}:${r}`,
      q: `Story: "${story}" Circle the matching table.`, a: good, note: `y ÷ x = ${r}`,
      html: k => cellbox(k, `Story: <b>"${story}"</b> Circle the matching table of (${u.x}, ${u.y}).`, `<div class="mc1">${choices(k, opts.map(o => o.t), ok, "")}</div>`)
    };
  }, x => x.id)[0];

  const l2b = ctx.gen(1, rng => {
    const r = rng.int(3, 18);
    const xs = rng.pick([[2, 4, 6], [2, 3, 5], [3, 5, 7], [2, 5, 8]]);
    const pairs = xs.map(x => `(${x}, ${x * r})`).join(", ");
    const u = rng.pick(PFA12_UNIT_RATES);
    const ex = u.money ? `Example: Each ${u.x1} costs $${r}.` : `Example: ${r} ${u.y} per ${u.x1}.`;
    return {
      id: `pfa2e2b:${r}:${xs.join(",")}`,
      q: `Table shows ${pairs}. Find the unit rate and write a matching verbal description.`,
      a: `${r} per 1 (${ex})`, note: `${xs[0] * r} ÷ ${xs[0]} = ${r}`,
      html: k => cellbox(k, `Table: <b>${pairs}</b>. Find the unit rate and write a matching real-world sentence.`, "", `<div class="row"><span>Rate:</span>${blank(k, String(r), "xs")}</div>${wline(k)}`, ex)
    };
  }, x => x.id)[0];

  const l2c = ctx.gen(1, rng => {
    const r = rng.int(3, 15), x0 = rng.pick([2, 3, 4]);
    const xs = [1, 2, 3, 4];
    return {
      id: `pfa2e2c:${r}:${x0}`,
      q: `Graph passes through (0, 0) and (${x0}, ${x0 * r}). Write the matching table for x = 1, 2, 3, 4.`,
      a: xs.map(x => `(${x},${x * r})`).join(", "), note: `${x0 * r} ÷ ${x0} = ${r}`,
      html: k => `<div class="stack"><div>A proportional graph passes through <b>(0, 0)</b> and <b>(${x0}, ${x0 * r})</b>. Complete the table:</div><table class="rtbl"><tr><th>x</th>${xs.map(x => `<td>${x}</td>`).join("")}</tr><tr><th>y</th>${xs.map(x => `<td>${x === x0 ? x0 * r : blank(k, String(x * r), "xs")}</td>`).join("")}</tr></table></div>`
    };
  }, x => x.id)[0];

  const l2d = ctx.gen(1, rng => {
    const u = rng.pick(PFA12_UNIT_RATES.filter(x => !x.money && x.rates.some(v => Number.isInteger(v) && v >= 3 && v <= 16)));
    const r = rng.pick(u.rates.filter(v => Number.isInteger(v) && v >= 3 && v <= 16));
    const bad = `Table: (1,${r + 1}), (2,${r + 2})`;
    const opts = rng.shuffle([
      { t: `Table: (2,${2 * r}), (3,${3 * r})`, bad: false },
      { t: `Graph through (0,0) and (1,${r})`, bad: false },
      { t: bad, bad: true }
    ]);
    const ok = opts.findIndex(o => o.bad);
    return {
      id: `pfa2e2d:${u.y}:${r}`,
      q: `Which representation does NOT match "${r} ${u.y} per ${u.x1}"?`, a: bad,
      note: `Adds ${r} instead of multiplying by ${r}`,
      html: k => cellbox(k, `Circle the representation that does <b>NOT</b> match <b>"${r} ${u.y} per ${u.x1}"</b>.`, `<div class="mc1 mcsm">${choices(k, opts.map(o => o.t), ok, "")}</div>`)
    };
  }, x => x.id)[0];

  const it2 = [l2a, l2b, l2c, l2d];
  recItems(ctx, 2, it2);
  const s2 = sheet(ctx, 2, t, "Match representations", "Use the unit rate to connect descriptions, tables, and graphs.",
    k => wpCells(numbered(it2.map(it => it.html(k))), ROWS2),
    [`<span>Check y ÷ x in every representation—all matching forms have the exact same unit rate and pass through (0, 0).</span>`, "Match the unit rate across forms."], PB);

  // L3: Parametric comparison across representations
  const l3a = ctx.gen(1, rng => {
    const rA = rng.pick([35, 40, 45, 50, 55, 60, 65]), rB = rng.pick([35, 40, 45, 50, 55, 60, 65]);
    if (rA === rB) return null;
    const h1 = rng.int(2, 4), h2 = h1 + rng.int(2, 3);
    const win = rA > rB ? "Car A" : "Car B";
    return {
      id: `pfa2e3a:${rA}:${rB}:${h1}`,
      q: `Car A's table: (${h1} hr, ${h1 * rA} mi), (${h2} hr, ${h2 * rA} mi). Car B drives ${rB} mph. Which car is faster?`,
      a: `${win} (${Math.max(rA, rB)} vs ${Math.min(rA, rB)} mph)`, note: `Car A: ${h1 * rA}÷${h1} = ${rA} mph`,
      html: k => wpBody(k, { text: `Car A's table shows <b>(${h1} hr, ${h1 * rA} mi)</b> and <b>(${h2} hr, ${h2 * rA} mi)</b>. Car B drives <b>${rB} mph</b>. <b>Which car is faster?</b>`, ans: `${win} (${Math.max(rA, rB)} vs ${Math.min(rA, rB)} mph)`, steps: `Car A = ${h1 * rA}÷${h1} = ${rA} mph` })
    };
  }, x => x.id)[0];

  const l3b = ctx.gen(1, rng => {
    const rA = rng.int(5, 16), rB = rng.int(5, 16);
    if (rA === rB) return null;
    const x0 = rng.int(3, 7);
    const win = rA < rB ? "Plan A" : "Plan B";
    return {
      id: `pfa2e3b:${rA}:${rB}:${x0}`,
      q: `Plan A graph passes through (0,0) and (${x0}, ${x0 * rA}). Plan B costs $${rB} per hour. Which costs less per hour?`,
      a: `${win} ($${Math.min(rA, rB)} vs $${Math.max(rA, rB)})`, note: `Plan A: ${x0 * rA}÷${x0} = $${rA}/hr`,
      html: k => wpBody(k, { text: `Plan A's graph goes through <b>(0, 0)</b> and <b>(${x0}, ${x0 * rA})</b>. Plan B costs <b>$${rB} per hour</b>. <b>Which costs less per hour?</b>`, ans: `${win} ($${Math.min(rA, rB)} vs $${Math.max(rA, rB)})`, steps: `Plan A = ${x0 * rA}÷${x0} = $${rA}/hr` })
    };
  }, x => x.id)[0];

  const l3c = ctx.gen(1, rng => {
    const r = rng.int(3, 12), x1 = rng.int(2, 5);
    const prompts = [
      { q: `How can you tell that a table with (${x1}, ${x1 * r}), a graph through (0,0) & (1,${r}), and "${r} per 1" match?`, a: `All three start at (0,0) and share the same unit rate (${r}).` },
      { q: `A proportional graph goes through (0,0) and (${x1}, ${x1 * r}). What does the point (1, ${r}) tell you?`, a: `The unit rate is ${r} per 1 unit.` },
      { q: `Why must BOTH the table and graph for "$${r} per item" include the point (0, 0)?`, a: `0 items cost $0, so a proportional relationship always passes through (0,0).` }
    ];
    const pr = rng.pick(prompts);
    return {
      id: `pfa2e3c:${r}:${x1}:${pr.q.slice(0, 12)}`,
      q: pr.q, a: pr.a, note: "",
      html: k => cellbox(k, pr.q, "", wline(k), pr.a)
    };
  }, x => x.id)[0];

  const l3d = ctx.gen(1, rng => {
    const r = rng.int(2, 14), x1 = rng.int(2, 4), x2 = rng.int(5, 7), x3 = rng.int(8, 13);
    return {
      id: `pfa2e3d:${r}:${x1}:${x2}:${x3}`,
      q: `A table shows (${x1}, ${x1 * r}) and (${x2}, ${x2 * r}). What y-value goes with x = ${x3} on the graph?`,
      a: String(x3 * r), note: `Unit rate = ${r}; ${x3} × ${r} = ${x3 * r}`,
      html: k => wpBody(k, { text: `A proportional table has <b>(${x1}, ${x1 * r})</b> and <b>(${x2}, ${x2 * r})</b>. <b>What is y when x = ${x3} on the graph?</b>`, ans: String(x3 * r), steps: `${x1 * r}÷${x1} = ${r}; ${x3}×${r} = ${x3 * r}` })
    };
  }, x => x.id)[0];

  const it3 = [l3a, l3b, l3c, l3d];
  recItems(ctx, 3, it3, true);
  const s3 = sheet(ctx, 3, t, "Compare across representations", "Find the unit rate from each representation (table, graph, or story) to compare them.",
    k => wpCells(lettered(it3.map(it => it.html(k))), ROWS2),
    [`<span>Convert each representation to its <b>unit rate</b> so you can compare apples to apples!</span>`, "Find both unit rates to compare."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "6.PFA.2.e", strand: "PFA", title: "Connect Descriptions, Tables & Graphs", levels: ["Graph → table → words", "Match representations", "Compare across representations"], build: buildPFA2e });

// ---------------------------------------------------------------- 6.PFA.2  Parent Review
function buildPFA2(ctx) {
  const mk = (lvl) => {
    const c1 = ctx.gen(1, rng => {
      const u = rng.pick(PFA12_UNIT_RATES.filter(x => !x.money));
      const r = rng.pick(u.rates.filter(Number.isInteger)), d = rng.int(2, 8);
      const info = pfa12RateText(u, r, d);
      return {
        id: `pfa2r_ur:${lvl}:${u.y}:${r}:${d}`,
        q: `Find unit rate: ${info.s}.`, a: info.unitStr, note: "",
        html: k => cellbox(k, `Find the unit rate: <b>${info.s}</b>.`, "", `<div class="row">${blank(k, info.unitStr, "m")}</div>`)
      };
    }, x => x.id)[0];

    const c2 = ctx.gen(1, rng => {
      const r = rng.int(3, 14), x1 = rng.int(2, 4), x2 = rng.int(5, 11);
      return {
        id: `pfa2r_mv:${lvl}:${r}:${x1}:${x2}`,
        q: `Proportional table (${x1}, ${x1 * r}), (${x2}, ___). Find missing value.`, a: String(x2 * r), note: "",
        html: k => cellbox(k, `Proportional table: x=${x1} gives y=${x1 * r}. What is y when <b>x = ${x2}</b>?`, "", `<div class="row">${blank(k, String(x2 * r), "xs")}</div>`)
      };
    }, x => x.id)[0];

    const c3 = ctx.gen(1, rng => {
      const isProp = rng.int(0, 1) === 0;
      const k0 = rng.int(2, 8), b = isProp ? 0 : rng.int(1, 7);
      const pts = [1, 2, 3].map(x => `(${x}, ${x * k0 + b})`).join(", ");
      return {
        id: `pfa2r_tb:${lvl}:${k0}:${b}`,
        q: `Is table ${pts} proportional?`, a: isProp ? "Yes" : "No",
        note: isProp ? `y ÷ x = ${k0}` : `y ÷ x changes`,
        html: k => cellbox(k, `Table: <b>${pts}</b>. Is this proportional?`, `<div class="row">${words(k, ["Yes", "No"], isProp ? 0 : 1)}</div>`)
      };
    }, x => x.id)[0];

    const c4 = ctx.gen(1, rng => {
      const r = rng.int(2, 15), x0 = rng.int(2, 5);
      return {
        id: `pfa2r_gr:${lvl}:${r}:${x0}`,
        q: `A line passes through (0, 0) and (${x0}, ${x0 * r}). Proportional? Unit rate?`, a: `Yes, ${r}`, note: "",
        html: k => cellbox(k, `A straight line goes through <b>(0, 0)</b> and <b>(${x0}, ${x0 * r})</b>. Proportional? Unit rate?`, `<div class="row">${words(k, ["Yes", "No"], 0)}<span>Rate:</span>${blank(k, String(r), "xs")}</div>`)
      };
    }, x => x.id)[0];

    const c5 = ctx.gen(1, rng => {
      const itm = rng.pick(PFA12_BUY_ITEMS);
      const p = rng.pick(itm.prices), q1 = rng.int(2, 5), q2 = rng.int(6, 10);
      if (q2 % q1 === 0) return null;
      const c1Str = fmtMoney(p * q1), c2Str = fmtMoney(p * q2), uStr = fmtMoney(p);
      return {
        id: `pfa2r_wp:${lvl}:${itm.pl}:${p}:${q1}:${q2}`,
        q: `${q1} ${itm.pl} cost ${c1Str}. Cost of ${q2} ${itm.pl}?`, a: c2Str, note: `${uStr} × ${q2}`,
        html: k => wpBody(k, { text: `<b>${q1} ${itm.pl} cost ${c1Str}</b>. Use the unit rate to find the cost of <b>${q2} ${itm.pl}</b>.`, ans: c2Str, steps: `${uStr} × ${q2} = ${c2Str}` })
      };
    }, x => x.id)[0];

    const c6 = ctx.gen(1, rng => {
      const isProp = rng.int(0, 1) === 0;
      const b = rng.pick([10, 15, 20, 25, 30, 40]), r = rng.int(4, 20);
      const s = isProp
        ? rng.pick([
            `Tickets cost $${r} each with no extra fee.`,
            `A hiker walks at a steady ${r} miles per hour.`,
            `A shop sells muffins for $${r} per box with no fee.`
          ])
        : rng.pick([
            `A gym charges a $${b} join fee plus $${r}/month.`,
            `A plumber charges $${b} to visit plus $${r}/hour.`,
            `A plant starts ${b} cm tall and grows ${r} cm/week.`
          ]);
      return {
        id: `pfa2r_ctx:${lvl}:${isProp ? 1 : 0}:${b}:${r}`,
        q: `${s} Proportional?`, a: isProp ? "Yes" : `No (starts at ${b})`, note: "",
        html: k => cellbox(k, `${s} Proportional?`, `<div class="row">${words(k, ["Yes", "No"], isProp ? 0 : 1)}</div>`)
      };
    }, x => x.id)[0];

    return [c1, c2, c3, c4, c5, c6];
  };
  return buildReview(ctx, "Proportional Relationships Review", ["Mixed review", "Mixed review", "Mixed review"],
    ["Mixed review of SOL 6.PFA.2 (unit rates, ratio tables, proportional graphs and contexts).", "Mixed review of SOL 6.PFA.2. Show your work.", "Mixed review of SOL 6.PFA.2. Solve and justify."],
    [[`<span>Unit rate = y ÷ x. Proportional graphs are straight lines through (0, 0).</span>`, "Unit rate = y ÷ x; line through (0,0)."],
     [`<span>Fixed starting fees make a relationship NOT proportional.</span>`, "Starting fee → not proportional."],
     [`<span>All three representations (words, table, graph) share the same unit rate.</span>`, "Same unit rate across all forms."]],
    () => mk(1), () => mk(2), () => mk(3));
}
register({ code: "6.PFA.2", strand: "PFA", title: "Proportional Relationships Review", levels: ["Mixed review", "Mixed review", "Mixed review"], parent: ["6.PFA.2.a", "6.PFA.2.b", "6.PFA.2.c", "6.PFA.2.d", "6.PFA.2.e"], build: buildPFA2 });
