// ============================================================================================
// 6.PFA.3 & 6.PFA.4 — ONE-STEP LINEAR EQUATIONS & INEQUALITIES (13 codes)
// ============================================================================================
"use strict";

const PFA34_VARS = ["x", "y", "n", "m", "k", "p", "t", "w", "a", "b", "c", "d"];
const PFA34_INEQ_VARS = ["x", "n", "y", "m", "k", "p", "t", "w"];
const PFA34_INEQ_OPS = [">", "<", "≥", "≤"];
const FLIP_OP = { "<": ">", ">": "<", "≤": "≥", "≥": "≤" };
const pfa34EscOp = o => (o === "<" ? "&lt;" : o === ">" ? "&gt;" : o);
const pfa34Dec = v => (v < 0 ? `−${Math.abs(v)}` : String(v));

function pfa34TapeEqSVG(a, v, total) {
  const w = 212, h = 48, pad = 10, bw = (w - 2 * pad) / a;
  const o = [`<svg width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg" font-family="AH, Arial" font-size="11">`];
  for (let i = 0; i < a; i++) {
    const x = pad + i * bw;
    o.push(`<rect x="${x.toFixed(1)}" y="4" width="${bw.toFixed(1)}" height="22" fill="${SHADE}" stroke="${INK}" stroke-width="1.2"/>`);
    o.push(`<text x="${(x + bw / 2).toFixed(1)}" y="19" text-anchor="middle" font-weight="700" fill="${INK}">${v}</text>`);
  }
  o.push(`<path d="M${pad} 29 v5 H${w - pad} v-5" fill="none" stroke="${INK}" stroke-width="1.1"/>`);
  o.push(`<text x="${w / 2}" y="45" text-anchor="middle" font-weight="700" fill="${INK}">Total = ${total}</text>`);
  return o.join("") + "</svg>";
}

function pfa34ScaleEqSVG(leftTxt, rightTxt) {
  const w = 212, h = 50, mid = w / 2;
  const o = [`<svg width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg" font-family="AH, Arial" font-size="11.5">`];
  o.push(`<line x1="22" y1="31" x2="${w - 22}" y2="31" stroke="${INK}" stroke-width="1.8"/>`);
  o.push(`<polygon points="${mid},31 ${mid - 11},47 ${mid + 11},47" fill="${SHADE}" stroke="${INK}" stroke-width="1.2"/>`);
  o.push(`<rect x="18" y="8" width="76" height="22" rx="4" fill="#fff" stroke="${INK}" stroke-width="1.2"/>`);
  o.push(`<text x="56" y="23" text-anchor="middle" font-weight="700" fill="${INK}">${leftTxt}</text>`);
  o.push(`<rect x="${w - 94}" y="8" width="76" height="22" rx="4" fill="#fff" stroke="${INK}" stroke-width="1.2"/>`);
  o.push(`<text x="${w - 56}" y="23" text-anchor="middle" font-weight="700" fill="${INK}">${rightTxt}</text>`);
  return o.join("") + "</svg>";
}

function pfa34EqStory(rng, N, mode = null) {
  const tp = mode !== null ? mode : rng.int(0, 17);
  const nm = N();
  switch (tp) {
    case 0: { const x = rng.int(8, 35), p = rng.int(6, 22); return { id: `st0:${x}:${p}`, txt: `${nm} had some stickers, earned <b>${p}</b> more, and now has <b>${x + p}</b>. <b>How many at the start?</b>`, eq: `x + ${p} = ${x + p}`, a: String(x), u: "stickers" }; }
    case 1: { const a = rng.int(3, 9), x = rng.int(4, 14); return { id: `st1:${a}:${x}`, txt: `<b>${a}</b> identical bags hold <b>${a * x} apples</b> in all. <b>How many apples are in 1 bag?</b>`, eq: `${a}x = ${a * x}`, a: String(x), u: "apples" }; }
    case 2: { const x = rng.int(22, 65), p = rng.int(8, 25); return { id: `st2:${x}:${p}`, txt: `${nm} spent <b>$${p}</b> from savings and has <b>$${x - p}</b> left. <b>How much was in savings at first?</b>`, eq: `x − ${p} = ${x - p}`, a: `$${x}`, u: "" }; }
    case 3: { const d = rng.int(3, 8), q = rng.int(4, 12); return { id: `st3:${d}:${q}`, txt: `<b>${d}</b> friends split a box of pencils equally; each got <b>${q}</b>. <b>How many pencils were in the box?</b>`, eq: `x/${d} = ${q}`, a: String(d * q), u: "pencils" }; }
    case 4: { const x = rng.int(2, 14), p = rng.int(x + 2, x + 12); return { id: `st4:${x}:${p}`, txt: `A temperature dropped <b>${p}°F</b> to reach <b>${fmtInt(x - p)}°F</b>. <b>What was the starting temperature?</b>`, eq: `t − ${p} = ${fmtInt(x - p)}`, a: String(x), u: "°F" }; }
    case 5: { const a = rng.int(3, 8), x = rng.int(3, 10); return { id: `st5:${a}:${x}`, txt: `A diver descended <b>${a} ft/min</b> to reach <b>${fmtInt(-a * x)} ft</b>. <b>How many minutes did the dive take?</b>`, eq: `−${a}m = ${fmtInt(-a * x)}`, a: String(x), u: "minutes" }; }
    case 6: { const x = rng.int(10, 40), p = rng.int(5, 18); return { id: `st6:${x}:${p}`, txt: `${nm} read some pages yesterday and <b>${p}</b> more today for <b>${x + p} pages</b> total. <b>How many yesterday?</b>`, eq: `p + ${p} = ${x + p}`, a: String(x), u: "pages" }; }
    case 7: { const a = rng.int(4, 12), x = rng.int(4, 15); return { id: `st7:${a}:${x}`, txt: `Tickets cost <b>$${a} each</b> and a group paid <b>$${a * x}</b>. <b>How many tickets did they buy?</b>`, eq: `${a}t = ${a * x}`, a: String(x), u: "tickets" }; }
    case 8: { const x = rng.int(18, 55), p = rng.int(6, 17); return { id: `st8:${x}:${p}`, txt: `A baker sold <b>${p} muffins</b> and had <b>${x - p}</b> left. <b>How many muffins were baked at first?</b>`, eq: `m − ${p} = ${x - p}`, a: String(x), u: "muffins" }; }
    case 9: { const d = rng.int(3, 7), q = rng.int(5, 14); return { id: `st9:${d}:${q}`, txt: `A ribbon was cut into <b>${d}</b> equal pieces of <b>${q} in</b> each. <b>What was the original length?</b>`, eq: `w/${d} = ${q}`, a: String(d * q), u: "in" }; }
    case 10: { const a = rng.int(3, 9), x = rng.int(5, 15); return { id: `st10:${a}:${x}`, txt: `${nm} packed <b>${a} boxes</b> with the same number of books for <b>${a * x} books</b> total. <b>How many per box?</b>`, eq: `${a}b = ${a * x}`, a: String(x), u: "books" }; }
    case 11: { const x = rng.int(12, 45), p = rng.int(7, 24); return { id: `st11:${x}:${p}`, txt: `${nm} deposited <b>$${p}</b> into an account and now has <b>$${x + p}</b>. <b>What was the starting balance?</b>`, eq: `b + ${p} = ${x + p}`, a: `$${x}`, u: "" }; }
    case 12: { const d = rng.int(2, 6), q = rng.int(4, 12); return { id: `st12:${d}:${q}`, txt: `A coach split players into <b>${d}</b> equal teams of <b>${q}</b>. <b>How many players tried out?</b>`, eq: `n/${d} = ${q}`, a: String(d * q), u: "players" }; }
    case 13: { const x = rng.int(20, 60), p = rng.int(8, 19); return { id: `st13:${x}:${p}`, txt: `${nm} gave away <b>${p} cards</b> and kept <b>${x - p}</b>. <b>How many cards did ${nm} start with?</b>`, eq: `c − ${p} = ${x - p}`, a: String(x), u: "cards" }; }
    case 14: { const a = rng.int(4, 11), x = rng.int(3, 12); return { id: `st14:${a}:${x}`, txt: `A hiker walked <b>${a} miles</b> each day for a total of <b>${a * x} miles</b>. <b>How many days?</b>`, eq: `${a}d = ${a * x}`, a: String(x), u: "days" }; }
    case 15: { const x = rng.int(-28, -8), p = rng.int(5, 15); return { id: `st15:${x}:${p}`, txt: `A submarine rose <b>${p} m</b> to reach <b>${fmtInt(x + p)} m</b>. <b>What was its starting depth?</b>`, eq: `d + ${p} = ${fmtInt(x + p)}`, a: fmtInt(x), u: "m" }; }
    case 16: { const d = rng.int(3, 6), q = rng.int(5, 13); return { id: `st16:${d}:${q}`, txt: `<b>1/${d}</b> of a class is <b>${q} students</b>. <b>How many students are in the whole class?</b>`, eq: `(1/${d})c = ${q}`, a: String(d * q), u: "students" }; }
    default: { const x = rng.int(15, 48), p = rng.int(6, 20); return { id: `st17:${x}:${p}`, txt: `After gaining <b>${p} points</b>, ${nm}'s score is <b>${x + p}</b>. <b>What was the earlier score?</b>`, eq: `k + ${p} = ${x + p}`, a: String(x), u: "points" }; }
  }
}

const PFA34_INEQ_CONTEXTS = [
  { mk: rng => { const c = rng.pick([40, 42, 44, 46, 48, 50, 52, 54]); return { s: `Riders must be at least ${c} inches tall (use h).`, v: "h", o: "≥", c, n: "at least → ≥", u: "in", item: "height" }; } },
  { mk: rng => { const c = rng.pick([15, 20, 25, 30, 35, 40, 45, 50, 60, 75]); return { s: `A shopper can spend at most $${c} (use c).`, v: "c", o: "≤", c, n: "at most → ≤", u: "dollars", item: "cost" }; } },
  { mk: rng => { const c = rng.int(8, 42); return { s: `More than ${c} students signed up (use s).`, v: "s", o: ">", c, n: "more than → >", u: "students", item: "students" }; } },
  { mk: rng => { const c = rng.int(5, 24); return { s: `Fewer than ${c} apples are left (use a).`, v: "a", o: "<", c, n: "fewer than → <", u: "apples", item: "apples" }; } },
  { mk: rng => { const c = rng.pick([20, 25, 30, 35, 40, 45, 50, 60, 70, 80]); return { s: `A box can hold no more than ${c} pounds (use w).`, v: "w", o: "≤", c, n: "no more than → ≤", u: "lb", item: "weight" }; } },
  { mk: rng => { const c = rng.pick([50, 55, 60, 65, 70, 75, 80, 85, 90]); return { s: `A team needs a minimum of ${c} points to qualify (use p).`, v: "p", o: "≥", c, n: "minimum of → ≥", u: "points", item: "score" }; } },
  { mk: rng => { const c = rng.pick([20, 25, 30, 35, 40, 45, 50, 55, 65]); return { s: `The speed limit is ${c} mph or less (use r).`, v: "r", o: "≤", c, n: "or less → ≤", u: "mph", item: "speed" }; } },
  { mk: rng => { const c = rng.int(-15, 8); return { s: `The temperature stayed below ${fmtInt(c)}°F (use t).`, v: "t", o: "<", c, n: "below → <", u: "°F", item: "temp" }; } },
  { mk: rng => { const c = rng.int(8, 21); return { s: `You must be over ${c} years old to join (use y).`, v: "y", o: ">", c, n: "over → >", u: "years", item: "age" }; } },
  { mk: rng => { const c = rng.pick([10, 12, 14, 15, 16, 18, 20, 24, 25, 30]); return { s: `No fewer than ${c} volunteers are needed (use v).`, v: "v", o: "≥", c, n: "no fewer than → ≥", u: "volunteers", item: "volunteers" }; } },
  { mk: rng => { const c = rng.pick([15, 20, 25, 30, 35, 40, 45, 50, 60]); return { s: `Read for at least ${c} minutes tonight (use m).`, v: "m", o: "≥", c, n: "at least → ≥", u: "min", item: "reading time" }; } },
  { mk: rng => { const c = rng.int(8, 24); return { s: `An elevator holds a maximum of ${c} people (use k).`, v: "k", o: "≤", c, n: "maximum of → ≤", u: "people", item: "riders" }; } },
  { mk: rng => { const c = rng.pick([25, 30, 35, 40, 45, 50, 55]); return { s: `Carry-on luggage must weigh under ${c} pounds (use w).`, v: "w", o: "<", c, n: "under → <", u: "lb", item: "bag weight" }; } },
  { mk: rng => { const c = rng.pick([10, 15, 20, 25, 30]); return { s: `Low-battery alert sounds at less than ${c}% (use b).`, v: "b", o: "<", c, n: "less than → <", u: "%", item: "battery" }; } },
  { mk: rng => { const c = rng.pick([500, 750, 900, 1000, 1200, 1500, 2000]); return { s: `Snow fell at elevations above ${fmt(c)} feet (use e).`, v: "e", o: ">", c, n: "above → >", u: "ft", item: "elevation" }; } },
  { mk: rng => { const c = rng.pick([30, 40, 50, 60, 80, 100, 120, 150]); return { s: `More than ${c} guests attended the concert (use n).`, v: "n", o: ">", c, n: "more than → >", u: "guests", item: "attendance" }; } },
  { mk: rng => { const c = rng.pick([25, 35, 40, 50, 60, 75, 100, 120]); return { s: `A student wants to save at least $${c} (use d).`, v: "d", o: "≥", c, n: "at least → ≥", u: "dollars", item: "savings" }; } },
  { mk: rng => { const c = rng.pick([25, 30, 35, 40, 45, 50, 60, 75]); return { s: `Free shipping applies to orders over $${c} (use s).`, v: "s", o: ">", c, n: "over → >", u: "dollars", item: "order" }; } },
  { mk: rng => { const c = rng.pick([65, 70, 75, 80, 85, 90]); return { s: `A passing quiz score is at least ${c}% (use q).`, v: "q", o: "≥", c, n: "at least → ≥", u: "%", item: "score" }; } },
  { mk: rng => { const c = rng.pick([-5, -10, -15, -20, -25, -30, -40]); return { s: `The submarine dived below ${fmtInt(c)} meters (use d).`, v: "d", o: "<", c, n: "below → <", u: "m", item: "depth" }; } },
  { mk: rng => { const c = rng.int(-18, -2); return { s: `The freezer must stay at most ${fmtInt(c)}°C (use t).`, v: "t", o: "≤", c, n: "at most → ≤", u: "°C", item: "freezer temp" }; } },
  { mk: rng => { const c = rng.int(10, 18); return { s: `Bridge clearance is under ${c} feet (use h).`, v: "h", o: "<", c, n: "under → <", u: "ft", item: "truck height" }; } },
  { mk: rng => { const c = rng.int(18, 34); return { s: `Each class has no more than ${c} students (use c).`, v: "c", o: "≤", c, n: "no more than → ≤", u: "students", item: "class size" }; } },
  { mk: rng => { const c = rng.pick([85, 90, 95, 100, 105, 110, 120]); return { s: `The movie is shorter than ${c} minutes (use t).`, v: "t", o: "<", c, n: "shorter than → <", u: "min", item: "runtime" }; } },
  { mk: rng => { const c = rng.int(4, 22); return { s: `A runner trained more than ${c} miles this week (use d).`, v: "d", o: ">", c, n: "more than → >", u: "miles", item: "distance" }; } },
  { mk: rng => { const c = rng.pick([20, 25, 30, 40, 50, 60, 75, 100]); return { s: `A coupon requires a minimum purchase of $${c} (use p).`, v: "p", o: "≥", c, n: "minimum → ≥", u: "dollars", item: "purchase" }; } },
  { mk: rng => { const c = rng.int(68, 82); return { s: `The aquarium water must stay warmer than ${c}°F (use t).`, v: "t", o: ">", c, n: "warmer than → >", u: "°F", item: "water temp" }; } },
  { mk: rng => { const c = rng.int(2, 9); return { s: `Parking is limited to at most ${c} hours (use h).`, v: "h", o: "≤", c, n: "at most → ≤", u: "hours", item: "parking time" }; } },
  { mk: rng => { const c = rng.int(5, 20); return { s: `You may check out no more than ${c} library books (use b).`, v: "b", o: "≤", c, n: "no more than → ≤", u: "books", item: "books" }; } },
  { mk: rng => { const c = rng.pick([100, 150, 200, 250, 300, 400, 500]); return { s: `The fundraiser must raise at least $${c} (use g).`, v: "g", o: "≥", c, n: "at least → ≥", u: "dollars", item: "amount" }; } },
  { mk: rng => { const c = rng.int(3, 15); return { s: `Less than ${c} inches of snow fell overnight (use s).`, v: "s", o: "<", c, n: "less than → <", u: "in", item: "snowfall" }; } },
  { mk: rng => { const c = rng.int(2, 10); return { s: `The board game needs at least ${c} players (use p).`, v: "p", o: "≥", c, n: "at least → ≥", u: "players", item: "players" }; } }
];

// ---------------------------------------------------------------- 6.PFA.3.a  Algebraic vocabulary
function buildPFA3a(ctx) {
  const t = "Algebraic Vocabulary";
  const mv1 = ctx.rng.pick(["x", "n", "y", "m"]), mv2 = ctx.rng.pick(["k", "p", "t", "w"]);
  const ma1 = ctx.rng.int(2, 9), mb1 = ctx.rng.int(2, 12);
  const ma2 = ctx.rng.int(3, 9), ma3 = ctx.rng.int(2, 8), mb3 = ctx.rng.int(3, 15);
  const pairs1 = [
    { term: "variable", def: `A letter or symbol that stands for an unknown number (like ${mv1} or ${mv2})` },
    { term: "expression", def: `A mathematical phrase with numbers/variables and NO equal sign (like ${ma1}${mv1} + ${mb1})` },
    { term: "equation", def: `A mathematical sentence stating two expressions are equal (has an = sign)` },
    { term: "coefficient", def: `The number multiplied by a variable (in ${ma2}${mv2}, it is ${ma2})` },
    { term: "term", def: `Each single part added or subtracted in an expression (in ${ma3}${mv1} + ${mb3}: ${ma3}${mv1} and ${mb3})` }
  ];
  const leftOrder = ctx.rng.shuffle([0, 1, 2, 3, 4]);
  let rightOrder = ctx.rng.shuffle([0, 1, 2, 3, 4]);
  if (rightOrder.every((r, i) => r === leftOrder[i])) rightOrder.push(rightOrder.shift());
  const leftTerms = leftOrder.map(i => pairs1[i].term);
  const rightDefs = rightOrder.map(i => pairs1[i].def);
  const ansMap = leftOrder.map(i => rightOrder.indexOf(i));

  // Part B: 3 parametric quick-check statements
  const qb = ctx.gen(1, rng => {
    const v1 = rng.pick(["x", "y", "n", "m", "k", "p"]), v2 = rng.pick(["x", "y", "n", "m", "k", "p"]);
    const a1 = rng.int(2, 12), b1 = rng.int(1, 25), op1 = rng.pick(["+", "−"]);
    const a2 = rng.int(2, 12), b2 = rng.int(1, 25), c2 = rng.int(10, 45), op2 = rng.pick(["+", "−"]);
    const swap = rng.int(0, 1) === 1;
    const exprStr = `${a1}${v1} ${op1} ${b1}`;
    const eqStr = `${a2}${v2} ${op2} ${b2} = ${c2}`;
    const q6 = swap ? { s: eqStr, ok: 1, ans: "Equation" } : { s: exprStr, ok: 0, ans: "Expression" };
    const q7 = swap ? { s: exprStr, ok: 0, ans: "Expression" } : { s: eqStr, ok: 1, ans: "Equation" };
    const v3 = rng.pick(["x", "y", "n", "m", "k", "p"]);
    const neg3 = rng.int(0, 2) === 0;
    const q8 = neg3
      ? { s: `In the term <b>−${v3}</b> (no digit in front), what is the understood coefficient?`, q: `In the term −${v3}, what is the understood coefficient?`, a: "−1" }
      : { s: `In the term <b>${v3}</b> (no number in front), what is the understood coefficient?`, q: `In the term ${v3}, what is the understood coefficient?`, a: "1" };
    return { id: `pfa3a1b:${q6.s}:${q7.s}:${v3}:${neg3 ? 1 : 0}`, q6, q7, q8 };
  }, x => x.id)[0];

  const defs1 = [
    ...leftOrder.map((orig, i) => ({ q: `Match term (${pairs1[orig].def}): ${pairs1[orig].term}`, a: `${"ABCDE"[ansMap[i]]}. ${pairs1[orig].def}` })),
    { q: `Is ${qb.q6.s} an expression or an equation?`, a: qb.q6.ans },
    { q: `Is ${qb.q7.s} an expression or an equation?`, a: qb.q7.ans },
    { q: qb.q8.q, a: qb.q8.a }
  ];
  recItems(ctx, 1, defs1);
  const s1 = sheet(ctx, 1, t, "Definitions and sorting", "Part A: Connect each vocabulary term to its matching definition. Part B: Answer the quick-check questions.",
    k => part("A. Match each term to its definition") +
      matchWidget(k, leftTerms, rightDefs, ansMap) +
      part("B. Quick check", "margin-top:10pt") +
      `<div class="qrows tight">` +
      `<div class="mrow"><span class="qn">6)</span><span class="mt">Is <b>${qb.q6.s}</b> an expression or an equation?</span>${words(k, ["Expression", "Equation"], qb.q6.ok)}</div>` +
      `<div class="mrow"><span class="qn">7)</span><span class="mt">Is <b>${qb.q7.s}</b> an expression or an equation?</span>${words(k, ["Expression", "Equation"], qb.q7.ok)}</div>` +
      `<div class="mrow"><span class="qn">8)</span><span class="mt">${qb.q8.s}</span>${blank(k, qb.q8.a, "xs")}</div>` +
      `</div>`,
    [`<span>In <b>4x + 7 = 19</b>: <b>x</b> is the variable, <b>4</b> is the coefficient, <b>4x</b> and <b>7</b> are terms, <b>4x + 7</b> is an expression, and the whole sentence is an <b>equation</b>.</span>`, "4x+7=19: var x, coeff 4, terms 4x & 7."]);

  // L2: Parametrically generate 6 fresh expressions & equations
  const l2Raw = ctx.gen(6, (rng, idx) => {
    const v = rng.pick(PFA34_VARS);
    if (idx === 0) {
      const a = rng.int(2, 12), b = rng.int(2, 20), c = rng.int(12, 48), sg = rng.pick(["+", "−"]);
      const e = `${a}${v} ${sg} ${b} = ${c}`;
      return { id: `pfa3a2:0:${e}`, e, h: e, type: "Equation", v, c: String(a), terms: `${a}${v}, ${sg === "−" ? "−" : ""}${b}, ${c}` };
    } else if (idx === 1) {
      const a = rng.int(2, 12), b = rng.int(2, 24), sg = rng.pick(["+", "−"]);
      const e = `${a}${v} ${sg} ${b}`;
      return { id: `pfa3a2:1:${e}`, e, h: e, type: "Expression", v, c: String(a), terms: `${a}${v}, ${sg === "−" ? "−" : ""}${b}` };
    } else if (idx === 2) {
      const a = rng.int(2, 11), x0 = rng.int(2, 10), c = a * x0 * rng.pick([1, -1]);
      const e = `−${a}${v} = ${fmtInt(c)}`;
      return { id: `pfa3a2:2:${e}`, e, h: e, type: "Equation", v, c: `−${a}`, terms: `−${a}${v}, ${fmtInt(c)}` };
    } else if (idx === 3) {
      const b = rng.int(2, 25), sg = rng.pick(["+", "−"]);
      const e = `${v} ${sg} ${b}`;
      return { id: `pfa3a2:3:${e}`, e, h: e, type: "Expression", v, c: "1", terms: `${v}, ${sg === "−" ? "−" : ""}${b}` };
    } else if (idx === 4) {
      const d = rng.pick([2, 3, 4, 5, 6, 8]), c = rng.int(2, 14);
      const e = `(1/${d})${v} = ${c}`;
      return { id: `pfa3a2:4:${e}`, e, h: `${frac(1, d)}${v} = ${c}`, type: "Equation", v, c: `1/${d}`, terms: `(1/${d})${v}, ${c}` };
    } else {
      const v2 = rng.pick(PFA34_VARS.filter(z => z !== v));
      const a = rng.int(2, 11), b = rng.int(2, 11);
      if (a === b) return null;
      const e = `${a}${v} + ${b}${v2}`;
      return { id: `pfa3a2:5:${e}`, e, h: e, type: "Expression", v: `${v}, ${v2}`, c: `${a} and ${b}`, terms: `${a}${v}, ${b}${v2}` };
    }
  }, x => x.id);
  const it2 = ctx.rng.shuffle(l2Raw).map(x => ({ q: `Analyze "${x.e}": type, variable, coefficient`, a: `${x.type}; var ${x.v}; coeff ${x.c}`, note: `Terms: ${x.terms}`, ...x }));
  recItems(ctx, 2, it2);
  const s2 = sheet(ctx, 2, t, "Identify parts of expressions & equations", "Complete each row by identifying whether it is an expression or equation, the variable(s), and the coefficient(s).",
    k => `<table class="tbl" style="width:100%;margin-top:6pt"><tr><th>Math Statement</th><th>Expression or Equation?</th><th>Variable(s)</th><th>Coefficient(s)</th></tr>` +
      it2.map(it => `<tr><td><b>${it.h}</b></td><td>${blank(k, it.type, "s")}</td><td>${blank(k, it.v, "xs")}</td><td>${blank(k, it.c, "xs")}</td></tr>`).join("") +
      `</table>`,
    [`<span>In <b>k + 12</b>, the coefficient of k is <b>1</b> (because 1·k = k), and there is no "=" sign so it is an <b>expression</b>.</span>`, "k has coefficient 1."]);

  // L3: Parametrize all 4 creation/explanation prompts
  const l3a = ctx.gen(1, rng => {
    const v = rng.pick(PFA34_VARS), a = rng.int(2, 12), x0 = rng.int(2, 8);
    return {
      id: `pfa3a3a:${v}:${a}`,
      q: `Write an equation with variable ${v} and coefficient ${a}.`,
      a: `Example: ${a}${v} = ${a * x0}`, note: `Must have '=' and ${a}${v}`,
      html: k => cellbox(k, `Write an <b>equation</b> with variable <b>${v}</b> and coefficient <b>${a}</b>.`, "", `<div class="row">${blank(k, `Example: ${a}${v} = ${a * x0}`, "m")}</div>`)
    };
  }, x => x.id)[0];

  const l3b = ctx.gen(1, rng => {
    const v = rng.pick(PFA34_VARS), a = rng.int(2, 11), b = rng.int(2, 15);
    return {
      id: `pfa3a3b:${v}:${a}:${b}`,
      q: `Write an expression with 2 terms, variable ${v}, and coefficient −${a}.`,
      a: `Example: −${a}${v} + ${b}`, note: "No '=' sign; two terms",
      html: k => cellbox(k, `Write an <b>expression</b> with <b>2 terms</b>, variable <b>${v}</b>, and coefficient <b>−${a}</b>.`, "", `<div class="row">${blank(k, `Example: −${a}${v} + ${b}`, "m")}</div>`)
    };
  }, x => x.id)[0];

  const l3c = ctx.gen(1, rng => {
    const v = rng.pick(PFA34_VARS), a = rng.int(2, 9), b = rng.int(2, 15), c = rng.int(12, 40);
    return {
      id: `pfa3a3c:${v}:${a}:${b}:${c}`,
      q: `Compare ${a}${v} + ${b} and ${a}${v} + ${b} = ${c}. Explain the difference between an expression and an equation.`,
      a: `${a}${v} + ${b} is an expression (no '='); ${a}${v} + ${b} = ${c} is an equation (has '=').`, note: "",
      html: k => cellbox(k, `Compare <b>${a}${v} + ${b}</b> and <b>${a}${v} + ${b} = ${c}</b>. Explain the difference between an expression and an equation.`, "", wline(k), `An equation has '=' showing two equal sides; an expression has no '='.`)
    };
  }, x => x.id)[0];

  const l3d = ctx.gen(1, rng => {
    const v = rng.pick(PFA34_VARS), a = rng.int(2, 11), b = rng.int(2, 18);
    if (a === b) return null;
    const c = b + a * rng.int(2, 6);
    return {
      id: `pfa3a3d:${v}:${b}:${a}:${c}`,
      q: `In ${b} + ${a}${v} = ${c}, why is ${b} NOT a coefficient? What is the coefficient?`,
      a: `${b} is a constant term; ${a} is the coefficient of ${v}.`, note: "",
      html: k => cellbox(k, `In <b>${b} + ${a}${v} = ${c}</b>, why is <b>${b}</b> NOT a coefficient? What is the coefficient?`, "", `<div class="row"><span>Coeff:</span>${blank(k, String(a), "xs")}</div>${wline(k)}`, `${b} is a constant term; ${a} multiplies ${v}.`)
    };
  }, x => x.id)[0];

  const it3 = [l3a, l3b, l3c, l3d];
  recItems(ctx, 3, it3, true);
  const s3 = sheet(ctx, 3, t, "Create examples and explain", "Write your own examples and explain key algebraic vocabulary.",
    k => wpCells(lettered(it3.map(it => it.html(k))), ROWS2),
    [`<span><b>Constant</b>: number alone (7). <b>Coefficient</b>: number multiplying a variable (3 in 3x).</span>`, "Constant stands alone; coefficient multiplies a variable."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "6.PFA.3.a", strand: "PFA", title: "Algebraic Vocabulary", levels: ["Definitions and sorting", "Identify parts of expressions & equations", "Create examples and explain"], build: buildPFA3a });

// ---------------------------------------------------------------- 6.PFA.3.b  Model & solve one-step equations (algebra tiles & models)
function buildPFA3b(ctx) {
  const t = "Model One-Step Equations";
  // L1: 4 algebra-tile addition mats (c <= 15) + 2 balance-scale addition models
  const addTiles = ctx.gen(4, rng => {
    const b = rng.int(1, 10), x = rng.int(1, 14);
    const c = x + b;
    if (c > 15) return null;
    return {
      id: `pfa3b1t:${b}:${c}`,
      q: `Equation mat shows x + ${b} = ${c}. Write the equation and solve for x.`,
      a: `x + ${b} = ${c}; x = ${x}`, note: `Remove ${b} from both sides → x = ${x}`,
      html: k => `<div class="stack"><div class="svgwrap">${tilesEqSVG(1, b, c)}</div><div class="row"><span>Eq:</span>${blank(k, `x + ${b} = ${c}`, "s")}<span>x =</span>${blank(k, String(x), "xs")}</div></div>`
    };
  }, x => x.id);

  const addScales = ctx.gen(2, rng => {
    const v = rng.pick(PFA34_INEQ_VARS), b = rng.int(4, 18), x = rng.int(4, 24), c = x + b;
    return {
      id: `pfa3b1s:${v}:${b}:${c}`,
      q: `Balance scale shows ${v} + ${b} = ${c}. Write the equation and solve.`,
      a: `${v} + ${b} = ${c}; ${v} = ${x}`, note: `Subtract ${b} from both sides → ${v} = ${x}`,
      html: k => `<div class="stack"><div class="svgwrap">${pfa34ScaleEqSVG(`${v} + ${b}`, String(c))}</div><div class="row"><span>Eq:</span>${blank(k, `${v} + ${b} = ${c}`, "s")}<span>${v} =</span>${blank(k, String(x), "xs")}</div></div>`
    };
  }, x => x.id);

  const it1 = [...addTiles, ...addScales];
  recItems(ctx, 1, it1);
  const s1 = sheet(ctx, 1, t, "Addition equation mats", "Each mat or balance shows an addition equation. Write the equation and remove the same amount from both sides to solve.",
    k => wpCells(numbered(it1.map(it => it.html(k))), ROWS3),
    [`<span class="svgwrap">${tilesEqSVG(1, 3, 7)}</span><span>x + 3 = 7 → take 3 ones from both sides → <b>x = 4</b>.</span>`, "x + 3 = 7 → x = 4."], PB);

  // L2: 1 algebra-tile mul mat (c <= 15) + 3 tape-diagram mul models + 2 unit-fraction bar models
  const mulTile = ctx.gen(1, rng => {
    const a = rng.int(2, 5), x = rng.int(1, 7), c = a * x;
    if (c > 15) return null;
    return {
      id: `pfa3b2t:${a}:${c}`,
      q: `Equation mat shows ${a}x = ${c}. Write the equation and divide into ${a} equal groups.`,
      a: `${a}x = ${c}; x = ${x}`, note: `${c} ÷ ${a} = ${x}`,
      html: k => `<div class="stack"><div class="svgwrap">${tilesEqSVG(a, 0, c)}</div><div class="row"><span>Eq:</span>${blank(k, `${a}x = ${c}`, "s")}<span>x =</span>${blank(k, String(x), "xs")}</div></div>`
    };
  }, x => x.id);

  const mulTapes = ctx.gen(3, rng => {
    const v = rng.pick(PFA34_INEQ_VARS), a = rng.int(2, 7), x = rng.int(2, 14), c = a * x;
    return {
      id: `pfa3b2p:${v}:${a}:${c}`,
      q: `Tape diagram shows ${a} equal ${v}-bars totaling ${c}. Write the equation and solve.`,
      a: `${a}${v} = ${c}; ${v} = ${x}`, note: `${c} ÷ ${a} = ${x}`,
      html: k => `<div class="stack"><div class="svgwrap">${pfa34TapeEqSVG(a, v, c)}</div><div class="row"><span>Eq:</span>${blank(k, `${a}${v} = ${c}`, "s")}<span>${v} =</span>${blank(k, String(x), "xs")}</div></div>`
    };
  }, x => x.id);

  const divBars = ctx.gen(2, rng => {
    const v = rng.pick(PFA34_INEQ_VARS), d = rng.int(2, 6), q = rng.int(2, 12);
    return {
      id: `pfa3b2b:${v}:${d}:${q}`,
      q: `Bar model shows 1/${d} of ${v} equals ${q}. Write the equation and solve for ${v}.`,
      a: `(1/${d})${v} = ${q}; ${v} = ${d * q}`, note: `${d} × ${q} = ${d * q}`,
      html: k => `<div class="stack"><div class="small">Shaded part (1/${d} of ${v}) = <b>${q}</b></div><div class="svgwrap">${barModel(1, d, 148, 18, 1)}</div><div class="row"><span>Eq:</span>${blank(k, `(1/${d})${v} = ${q}`, "s")}<span>${v} =</span>${blank(k, String(d * q), "xs")}</div></div>`
    };
  }, x => x.id);

  const it2 = [...mulTile, ...mulTapes, ...divBars];
  recItems(ctx, 2, it2);
  const s2 = sheet(ctx, 2, t, "Multiplication equation mats", "Use each tile mat, tape diagram, or fraction bar model to write and solve the one-step equation.",
    k => wpCells(numbered(it2.map(it => it.html(k))), ROWS3),
    [`<span class="svgwrap">${tilesEqSVG(3, 0, 9)}</span><span>3x = 9 → split 9 into 3 equal groups → <b>x = 3</b>.</span>`, "3x = 9 → x = 3."], PB);

  // L3: Parametric balance reasoning and properties of equality
  const l3a = ctx.gen(1, rng => {
    const v = rng.pick(PFA34_INEQ_VARS), b = rng.int(3, 18), x = rng.int(4, 24), c = x + b;
    return {
      id: `pfa3b3a:${v}:${b}:${c}`,
      q: `On a balance scale, ${v} + ${b} balances ${c}. What must you do to BOTH sides to isolate ${v}?`,
      a: `Subtract ${b} from both sides → ${v} = ${x}`, note: "Subtraction Property of Equality",
      html: k => cellbox(k, `A balance scale shows <b>${v} + ${b} = ${c}</b>. What must you do to <b>both sides</b> to find ${v}?`, "", `<div class="row">${blank(k, `Subtract ${b}; ${v} = ${x}`, "l")}</div>`)
    };
  }, x => x.id)[0];

  const l3b = ctx.gen(1, rng => {
    const v = rng.pick(PFA34_INEQ_VARS), b = rng.int(2, 12), c = rng.int(2, 18), x = c + b;
    return {
      id: `pfa3b3b:${v}:${b}:${c}`,
      q: `A mat shows ${v} − ${b} = ${c} (with ${b} negative tiles beside ${v}). How do zero pairs help solve it?`,
      a: `Add ${b} positive tiles to both sides → ${v} = ${x}`, note: `${b} positives cancel ${b} negatives`,
      html: k => cellbox(k, `To model <b>${v} − ${b} = ${c}</b>, you have ${b} negative tiles with ${v}. How do you cancel them using <b>zero pairs</b>?`, "", `<div class="row">${blank(k, `Add +${b} to both sides; ${v} = ${x}`, "l")}</div>`)
    };
  }, x => x.id)[0];

  const l3c = ctx.gen(1, rng => {
    const v = rng.pick(PFA34_INEQ_VARS), a = rng.int(2, 9), x = rng.int(2, 12), c = a * x;
    return {
      id: `pfa3b3c:${v}:${a}:${c}`,
      q: `A mat has ${a} ${v}-bars balancing ${c} unit tiles. Explain how to find ${v}.`,
      a: `Divide both sides into ${a} equal groups → ${v} = ${x}`, note: "Division Property of Equality",
      html: k => cellbox(k, `<b>${a} ${v}-bars</b> balance <b>${c} unit tiles</b>. Explain how to find the value of one ${v}.`, "", `<div class="row">${blank(k, `Split into ${a} groups; ${v} = ${x}`, "l")}</div>`)
    };
  }, x => x.id)[0];

  const l3d = ctx.gen(1, rng => {
    const v = rng.pick(PFA34_INEQ_VARS), d = rng.int(2, 6), q = rng.int(2, 12), x = d * q;
    return {
      id: `pfa3b3d:${v}:${d}:${q}`,
      q: `If 1/${d} of a bar equals ${q} ((1/${d})${v} = ${q}), what is the whole bar ${v}?`,
      a: `${v} = ${x}`, note: `Multiply both sides by ${d}: ${v} = ${x}`,
      html: k => cellbox(k, `One of ${d} equal parts equals <b>${q}</b> (${frac(1, d)}${v} = ${q}). How much is the whole bar <b>${v}</b>?`, `<div class="svgwrap">${barModel(1, d, 150, 20, 1)}</div>`, `<div class="row"><span>${v} =</span>${blank(k, String(x), "xs")}</div>`, `${d} × ${q} = ${x}`)
    };
  }, x => x.id)[0];

  const it3 = [l3a, l3b, l3c, l3d];
  recItems(ctx, 3, it3, true);
  const s3 = sheet(ctx, 3, t, "Balance reasoning and properties of equality", "Explain how keeping both sides equal isolates the variable in every model.",
    k => wpCells(lettered(it3.map(it => it.html(k))), ROWS2),
    [`<span>Whatever operation you do to one side of an equation, you must do the <b>exact same thing</b> to the other side.</span>`, "Keep both sides balanced."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "6.PFA.3.b", strand: "PFA", title: "Model One-Step Equations", levels: ["Addition equation mats", "Multiplication equation mats", "Balance reasoning and properties of equality"], build: buildPFA3b });

// ---------------------------------------------------------------- 6.PFA.3.c  Solve one-step linear equations (int & unit frac coeff, int terms)
function buildPFA3c(ctx) {
  const t = "Solve One-Step Equations";
  // L1: Whole-number one-step equations (all 4 operations)
  const eq1 = ctx.gen(8, (rng, idx) => {
    const v = rng.pick(PFA34_VARS), tp = idx % 4;
    if (tp === 0) {
      const x = rng.int(3, 28), p = rng.int(4, 22);
      return { id: `pfa3c1:0:${v}:${x}:${p}`, q: `${v} + ${p} = ${x + p}`, a: `${v} = ${x}`, note: `Subtract ${p}: ${x + p} − ${p} = ${x}` };
    } else if (tp === 1) {
      const x = rng.int(10, 38), p = rng.int(3, 16);
      if (x <= p) return null;
      return { id: `pfa3c1:1:${v}:${x}:${p}`, q: `${v} − ${p} = ${x - p}`, a: `${v} = ${x}`, note: `Add ${p}: ${x - p} + ${p} = ${x}` };
    } else if (tp === 2) {
      const a = rng.int(2, 12), x = rng.int(3, 14);
      return { id: `pfa3c1:2:${v}:${a}:${x}`, q: `${a}${v} = ${a * x}`, a: `${v} = ${x}`, note: `Divide by ${a}: ${a * x} ÷ ${a} = ${x}` };
    } else {
      const d = rng.int(2, 9), q = rng.int(3, 12);
      return { id: `pfa3c1:3:${v}:${d}:${q}`, q: `${v}/${d} = ${q}`, h: `${frac(v, d)} = ${q}`, a: `${v} = ${d * q}`, note: `Multiply by ${d}: ${q} × ${d} = ${d * q}` };
    }
  }, x => x.id);
  const sh1 = ctx.rng.shuffle(eq1);
  recItems(ctx, 1, sh1);
  const s1 = sheet(ctx, 1, t, "Whole-number one-step equations", "Use the inverse operation on both sides to solve each equation.",
    k => g2(sh1.map((it, i) => eqrow(i + 1, `<span class="eqbig">${it.h || it.q}</span><span style="margin-left:8pt">→</span>${blank(k, it.a, "s")}`, k, it.note))),
    [exParts([["Add/Sub:", "x − 6 = 11 → <b>x = 17</b>"], ["Mul/Div:", `${frac("n", 4)} = 5 → <b>n = 20</b>`]]), "x=17; n=20."]);

  // L2: Integer terms, negative integer coefficients & unit-fraction coefficients
  const eq2 = ctx.gen(8, (rng, idx) => {
    const v = rng.pick(PFA34_VARS), tp = idx % 4;
    if (tp === 0) {
      const x = rng.int(-18, -2), p = rng.int(3, 18);
      return { id: `pfa3c2:0:${v}:${x}:${p}`, q: `${v} + ${p} = ${fmtInt(x + p)}`, a: `${v} = ${fmtInt(x)}`, note: `Subtract ${p}` };
    } else if (tp === 1) {
      const x = rng.int(-15, 8), p = rng.int(4, 16);
      if (x - p >= 0) return null;
      return { id: `pfa3c2:1:${v}:${x}:${p}`, q: `${v} − ${p} = ${fmtInt(x - p)}`, a: `${v} = ${fmtInt(x)}`, note: `Add ${p}` };
    } else if (tp === 2) {
      const a = -rng.int(2, 11), x = rng.int(-11, 11);
      if (x === 0) return null;
      return { id: `pfa3c2:2:${v}:${a}:${x}`, q: `${fmtInt(a)}${v} = ${fmtInt(a * x)}`, a: `${v} = ${fmtInt(x)}`, note: `Divide by ${fmtInt(a)}` };
    } else {
      const d = rng.int(2, 8), q = rng.int(-10, -2);
      return { id: `pfa3c2:3:${v}:${d}:${q}`, q: `(1/${d})${v} = ${fmtInt(q)}`, h: `${frac(1, d)}${v} = ${fmtInt(q)}`, a: `${v} = ${fmtInt(d * q)}`, note: `Multiply by ${d}` };
    }
  }, x => x.id);
  const sh2 = ctx.rng.shuffle(eq2);
  recItems(ctx, 2, sh2);
  const s2 = sheet(ctx, 2, t, "Integers and unit-fraction coefficients", "Solve each equation using properties of equality. Watch integer signs carefully!",
    k => g2(sh2.map((it, i) => eqrow(i + 1, `<span class="eqbig">${it.h || it.q}</span><span style="margin-left:6pt">→</span>${blank(k, it.a, "s")}`, k, it.note))),
    [exParts([["Negative coeff:", "−5x = 30 → <b>x = −6</b>"], ["Unit fraction:", `${frac(1, 3)}x = −4 → <b>x = −12</b>`]]), "−5x=30 → x=−6; (1/3)x=−4 → x=−12."]);

  // L3: Variable on right side, name property of equality, unit fraction, error check
  const l3a = ctx.gen(1, rng => {
    const v = rng.pick(PFA34_VARS), isAdd = rng.int(0, 1) === 0;
    const x = rng.int(-14, -2), p = rng.int(5, 22);
    const c = isAdd ? x + p : x - p;
    const eq = isAdd ? `${fmtInt(c)} = ${v} + ${p}` : `${fmtInt(c)} = ${v} − ${p}`;
    const prop = isAdd ? "Subtraction Prop. of Equality" : "Addition Prop. of Equality";
    return {
      id: `pfa3c3a:${eq}`,
      q: `Solve: ${eq}. Name the property of equality you used.`,
      a: `${v} = ${fmtInt(x)} (${prop})`, note: "",
      html: k => cellbox(k, `Solve <b>${eq}</b> and name the Property of Equality used.`, `<div class="row"><span>${v} =</span>${blank(k, fmtInt(x), "xs")}</div>`, `<div class="row"><span>Property:</span>${blank(k, prop, "l")}</div>`)
    };
  }, x => x.id)[0];

  const l3b = ctx.gen(1, rng => {
    const v = rng.pick(PFA34_VARS), a = rng.int(2, 11) * rng.pick([1, -1]), x = rng.int(-10, -2);
    const eq = `${fmtInt(a * x)} = ${fmtInt(a)}${v}`;
    return {
      id: `pfa3c3b:${eq}`,
      q: `Solve: ${eq}. Name the property of equality used.`,
      a: `${v} = ${fmtInt(x)} (Division Prop. of Equality)`, note: `${fmtInt(a * x)} ÷ ${fmtInt(a)} = ${fmtInt(x)}`,
      html: k => cellbox(k, `Solve <b>${eq}</b> and name the Property of Equality used.`, `<div class="row"><span>${v} =</span>${blank(k, fmtInt(x), "xs")}</div>`, `<div class="row"><span>Property:</span>${blank(k, "Division Prop. of Equality", "l")}</div>`)
    };
  }, x => x.id)[0];

  const l3c = ctx.gen(1, rng => {
    const v = rng.pick(PFA34_VARS), d = rng.int(2, 9), q = rng.int(-11, -2);
    const flip = rng.int(0, 1) === 1;
    const eqH = flip ? `${fmtInt(q)} = ${frac(1, d)}${v}` : `${frac(1, d)}${v} = ${fmtInt(q)}`;
    const eqQ = flip ? `${fmtInt(q)} = (1/${d})${v}` : `(1/${d})${v} = ${fmtInt(q)}`;
    return {
      id: `pfa3c3c:${eqQ}`,
      q: `Solve: ${eqQ}`, a: `${v} = ${fmtInt(d * q)}`, note: `Multiply both sides by ${d}`,
      html: k => cellbox(k, `Solve <b>${eqH}</b>.`, "", `<div class="row"><span>${v} =</span>${blank(k, fmtInt(d * q), "xs")}</div>`, `Multiplication Prop. of Equality: ${fmtInt(q)} × ${d} = ${fmtInt(d * q)}`)
    };
  }, x => x.id)[0];

  const l3d = ctx.gen(1, rng => {
    const v = rng.pick(PFA34_VARS), mode = rng.int(0, 2);
    if (mode === 0) {
      const p = rng.int(4, 15), c = rng.int(-9, -1), right = c + p, wrong = c - p;
      return {
        id: `pfa3c3d:0:${v}:${p}:${c}`,
        q: `A student solved ${v} − ${p} = ${fmtInt(c)} and got ${fmtInt(wrong)}. Explain the mistake and find the right solution.`,
        a: `${v} = ${fmtInt(right)} (should add ${p}, not subtract ${p})`, note: `${fmtInt(c)} + ${p} = ${fmtInt(right)}`,
        html: k => cellbox(k, `A student solved <b>${v} − ${p} = ${fmtInt(c)}</b> and got <b>${fmtInt(wrong)}</b>. Explain the mistake and solve.`, `<div class="row"><span>Correct: ${v} =</span>${blank(k, fmtInt(right), "xs")}</div>`, wline(k), `Add ${p} to both sides: ${fmtInt(c)} + ${p} = ${fmtInt(right)}.`)
      };
    } else if (mode === 1) {
      const p = rng.int(5, 16), c = rng.int(-8, 4), right = c - p, wrong = c + p;
      return {
        id: `pfa3c3d:1:${v}:${p}:${c}`,
        q: `A student solved ${v} + ${p} = ${fmtInt(c)} and got ${fmtInt(wrong)}. Explain the mistake and find the right solution.`,
        a: `${v} = ${fmtInt(right)} (should subtract ${p}, not add ${p})`, note: `${fmtInt(c)} − ${p} = ${fmtInt(right)}`,
        html: k => cellbox(k, `A student solved <b>${v} + ${p} = ${fmtInt(c)}</b> and got <b>${fmtInt(wrong)}</b>. Explain the mistake and solve.`, `<div class="row"><span>Correct: ${v} =</span>${blank(k, fmtInt(right), "xs")}</div>`, wline(k), `Subtract ${p} from both sides: ${fmtInt(c)} − ${p} = ${fmtInt(right)}.`)
      };
    } else {
      const a = rng.int(2, 8), x = rng.int(3, 10), c = a * x;
      return {
        id: `pfa3c3d:2:${v}:${a}:${x}`,
        q: `A student solved −${a}${v} = ${c} and got ${x}. Explain the mistake and find the right solution.`,
        a: `${v} = −${x} (positive ÷ negative is negative)`, note: `${c} ÷ (−${a}) = −${x}`,
        html: k => cellbox(k, `A student solved <b>−${a}${v} = ${c}</b> and got <b>${x}</b>. Explain the mistake and solve.`, `<div class="row"><span>Correct: ${v} =</span>${blank(k, `−${x}`, "xs")}</div>`, wline(k), `Dividing +${c} by −${a} gives −${x}.`)
      };
    }
  }, x => x.id)[0];

  const eq3 = [l3a, l3b, l3c, l3d];
  recItems(ctx, 3, eq3, true);
  const s3 = sheet(ctx, 3, t, "Properties of equality and error analysis", "Solve each equation, identify the property of equality, and explain any errors.",
    k => wpCells(lettered(eq3.map(it => it.html(k))), ROWS2),
    [`<span>Properties of Equality: Addition, Subtraction, Multiplication, and Division (do the same to both sides).</span>`, "Apply the inverse operation to both sides."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "6.PFA.3.c", strand: "PFA", title: "Solve One-Step Equations", levels: ["Whole-number one-step equations", "Integers and unit-fraction coefficients", "Properties of equality and error analysis"], build: buildPFA3c });

// ---------------------------------------------------------------- 6.PFA.3.d  Confirm solutions by substitution
function buildPFA3d(ctx) {
  const t = "Confirm Solutions to Equations";
  const tests1 = ctx.gen(8, (rng, idx) => {
    const v = rng.pick(PFA34_VARS), tp = idx % 4, ok = idx < 4;
    if (tp === 0) {
      const x = rng.int(-10, 14), p = rng.int(3, 15), c = x + p;
      const val = ok ? x : (x + rng.pick([-4, -2, 2, 4, p]));
      if (!ok && val === x) return null;
      const res = val + p;
      return { id: `pfa3d1:0:${v}:${p}:${c}:${val}`, eq: `${v} + ${p} = ${fmtInt(c)}`, val, ok, chk: ok ? `${fmtInt(val)} + ${p} = ${fmtInt(c)} ✓` : `${fmtInt(val)} + ${p} = ${fmtInt(res)} ≠ ${fmtInt(c)}` };
    } else if (tp === 1) {
      const x = rng.int(-8, 18), p = rng.int(3, 14), c = x - p;
      const val = ok ? x : (c - p === x ? x + 2 : c - p);
      if (!ok && val === x) return null;
      const res = val - p;
      return { id: `pfa3d1:1:${v}:${p}:${c}:${val}`, eq: `${v} − ${p} = ${fmtInt(c)}`, val, ok, chk: ok ? `${fmtInt(val)} − ${p} = ${fmtInt(c)} ✓` : `${fmtInt(val)} − ${p} = ${fmtInt(res)} ≠ ${fmtInt(c)}` };
    } else if (tp === 2) {
      const a = rng.int(2, 9) * rng.pick([1, -1]), x = rng.int(-9, 9);
      if (x === 0) return null;
      const c = a * x;
      const val = ok ? x : -x;
      if (!ok && val === x) return null;
      const res = a * val;
      return { id: `pfa3d1:2:${v}:${a}:${c}:${val}`, eq: `${fmtInt(a)}${v} = ${fmtInt(c)}`, val, ok, chk: ok ? `${fmtInt(a)}(${fmtInt(val)}) = ${fmtInt(c)} ✓` : `${fmtInt(a)}(${fmtInt(val)}) = ${fmtInt(res)} ≠ ${fmtInt(c)}` };
    } else {
      const d = rng.int(2, 7), q = rng.int(2, 10), x = d * q;
      const val = ok ? x : rng.pick([q, d, x + d]);
      if (!ok && (val === x || val % d !== 0)) return null;
      const res = val / d;
      return { id: `pfa3d1:3:${v}:${d}:${q}:${val}`, eq: `${v} ÷ ${d} = ${q}`, val, ok, chk: ok ? `${val} ÷ ${d} = ${q} ✓` : `${val} ÷ ${d} = ${res} ≠ ${q}` };
    }
  }, x => x.id);
  const it1 = ctx.rng.shuffle(tests1).map(x => ({ q: `Is ${fmtInt(x.val)} a solution to ${x.eq}?`, a: x.ok ? "Yes" : "No", note: x.chk, ...x }));
  recItems(ctx, 1, it1);
  const s1 = sheet(ctx, 1, t, "Check by substitution", "Substitute the given value into each equation to check if both sides are equal. Circle Yes or No.",
    k => `<div class="qrows">${it1.map((it, i) => `<div class="mrow"><span class="qn">${i + 1})</span><span class="mt"><b>${it.eq}</b>; &nbsp; test <b>${fmtInt(it.val)}</b></span>${words(k, ["Yes", "No"], it.ok ? 0 : 1)}<span class="small" style="margin-left:6pt">Check:</span>${blank(k, it.chk, "m")}</div>`).join("")}</div>`,
    [`<span>Check <b>x = 4</b> in 3x = 12: 3(4) = 12 → 12 = 12 → <b>Yes</b>!</span>`, "Substitute and verify LHS = RHS."]);

  // L2: Choose which value from a replacement set solves the equation
  const sets2 = ctx.gen(6, (rng, idx) => {
    const v = rng.pick(PFA34_VARS), tp = idx % 5;
    let eq, h, sol, dists;
    if (tp === 0) {
      const x = rng.int(-12, -2), p = rng.int(4, 15), c = x + p;
      eq = `${v} + ${p} = ${fmtInt(c)}`; sol = x;
      dists = [-x, c + p, -(c + p)];
    } else if (tp === 1) {
      const a = -rng.int(2, 9), x = rng.int(-9, 9);
      if (x === 0) return null;
      const c = a * x;
      eq = `${fmtInt(a)}${v} = ${fmtInt(c)}`; sol = x;
      dists = [-x, c - a, -(c - a)];
    } else if (tp === 2) {
      const x = rng.int(-6, 12), p = rng.int(4, 14), c = x - p;
      if (c === 0) return null;
      eq = `${v} − ${p} = ${fmtInt(c)}`; sol = x;
      dists = [-x, c - p, -(c - p)];
    } else if (tp === 3) {
      const d = rng.int(2, 6), q = rng.int(-8, -2);
      eq = `(1/${d})${v} = ${fmtInt(q)}`; h = `${frac(1, d)}${v} = ${fmtInt(q)}`; sol = d * q;
      dists = [-sol, q + d, q - d];
    } else {
      const a = rng.int(3, 10), x = rng.int(-9, -2), c = a * x;
      eq = `${a}${v} = ${fmtInt(c)}`; sol = x;
      dists = [-x, c + a, -(c + a)];
    }
    const uniq = [...new Set([sol, ...dists])];
    if (uniq.length < 4) return null;
    const set = rng.shuffle(uniq.slice(0, 4));
    const ok = set.indexOf(sol);
    return { id: `pfa3d2:${eq}`, eq, h: h || eq, set, ok };
  }, x => x.id);
  const it2 = sets2.map(x => ({
    q: `Which value solves ${x.eq}: {${x.set.map(fmtInt).join(", ")}}?`,
    a: fmtInt(x.set[x.ok]), note: "Substitute to confirm",
    html: k => cellbox(k, `Circle the value that makes <b>${x.h}</b> true.`, `<div class="mc1">${choices(k, x.set.map(fmtInt), x.ok, "")}</div>`)
  }));
  recItems(ctx, 2, it2);
  const s2 = sheet(ctx, 2, t, "Test a replacement set", "Test the values in each set by substitution and circle the true solution.",
    k => wpCells(numbered(it2.map(it => it.html(k))), ROWS3),
    [`<span>For <b>x + 9 = 5</b>, testing −4 gives −4 + 9 = 5 ✓, so <b>−4</b> is the solution.</span>`, "Only one value makes the equation true."], PB);

  // L3: Solve AND confirm with a check step
  const c3 = ctx.gen(4, (rng, idx) => {
    const v = rng.pick(PFA34_VARS);
    if (idx === 0) {
      const x = rng.int(-14, -3), p = rng.int(6, 20), c = x + p;
      return { id: `pfa3d3:0:${v}:${x}:${p}`, eq: `${v} + ${p} = ${fmtInt(c)}`, h: `${v} + ${p} = ${fmtInt(c)}`, ans: fmtInt(x), chk: `${fmtInt(x)} + ${p} = ${fmtInt(c)} ✓` };
    } else if (idx === 1) {
      const a = -rng.int(3, 11), x = rng.int(-9, 9);
      if (x === 0) return null;
      const c = a * x;
      return { id: `pfa3d3:1:${v}:${a}:${x}`, eq: `${fmtInt(a)}${v} = ${fmtInt(c)}`, h: `${fmtInt(a)}${v} = ${fmtInt(c)}`, ans: fmtInt(x), chk: `${fmtInt(a)}(${fmtInt(x)}) = ${fmtInt(c)} ✓` };
    } else if (idx === 2) {
      const x = rng.int(-12, 6), p = rng.int(5, 16), c = x - p;
      if (c >= 0) return null;
      return { id: `pfa3d3:2:${v}:${x}:${p}`, eq: `${v} − ${p} = ${fmtInt(c)}`, h: `${v} − ${p} = ${fmtInt(c)}`, ans: fmtInt(x), chk: `${fmtInt(x)} − ${p} = ${fmtInt(c)} ✓` };
    } else {
      const d = rng.int(2, 7), q = rng.int(-9, -2), x = d * q;
      return { id: `pfa3d3:3:${v}:${d}:${q}`, eq: `(1/${d})${v} = ${fmtInt(q)}`, h: `${frac(1, d)}${v} = ${fmtInt(q)}`, ans: fmtInt(x), chk: `(1/${d})(${fmtInt(x)}) = ${fmtInt(q)} ✓` };
    }
  }, x => x.id);
  const it3 = c3.map(x => ({
    q: `Solve ${x.eq} and confirm by substitution.`, a: `${x.ans} (${x.chk})`, note: "",
    html: k => cellbox(k, `Solve <b>${x.h}</b>, then <b>check</b> your answer by substitution.`, `<div class="row"><span>Solution:</span>${blank(k, x.ans, "xs")}</div>`, `<div class="row"><span>Check:</span>${blank(k, x.chk, "m")}</div>`)
  }));
  recItems(ctx, 3, it3, true);
  const s3 = sheet(ctx, 3, t, "Solve and check", "Solve each equation, then plug your answer back into the original equation to prove it works.",
    k => wpCells(lettered(it3.map(it => it.html(k))), ROWS2),
    [`<span>Solve x − 5 = −2 → x = 3. Check: 3 − 5 = −2 ✓!</span>`, "Always substitute back into the original equation."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "6.PFA.3.d", strand: "PFA", title: "Confirm Solutions to Equations", levels: ["Check by substitution", "Test a replacement set", "Solve and check"], build: buildPFA3d });

// ---------------------------------------------------------------- 6.PFA.3.e  Write & solve one-step equations from verbal situations
function buildPFA3e(ctx) {
  const t = "Write & Solve Equations from Words";
  const N = namer(ctx);
  // L1: Verbal sentences -> equation & solve
  const phr1 = ctx.gen(6, (rng, idx) => {
    const mode = idx % 6;
    if (mode === 0) {
      const x = rng.int(5, 32), p = rng.int(4, 22);
      return { id: `pfa3e1:0:${x}:${p}`, s: `A number increased by ${p} is ${x + p}.`, eq: `n + ${p} = ${x + p}`, a: `n = ${x}` };
    } else if (mode === 1) {
      const x = rng.int(12, 42), p = rng.int(4, 18);
      if (x <= p) return null;
      return { id: `pfa3e1:1:${x}:${p}`, s: `A number decreased by ${p} is ${x - p}.`, eq: `n − ${p} = ${x - p}`, a: `n = ${x}` };
    } else if (mode === 2) {
      const a = rng.int(3, 12), x = rng.int(3, 14);
      const phrase = rng.int(0, 1) === 0 ? `The product of ${a} and a number is ${a * x}.` : `${a} times a number equals ${a * x}.`;
      return { id: `pfa3e1:2:${a}:${x}`, s: phrase, eq: `${a}n = ${a * x}`, a: `n = ${x}` };
    } else if (mode === 3) {
      const d = rng.int(2, 9), q = rng.int(3, 12);
      const phrase = rng.int(0, 1) === 0 ? `A number divided by ${d} equals ${q}.` : `The quotient of a number and ${d} is ${q}.`;
      return { id: `pfa3e1:3:${d}:${q}`, s: phrase, eq: `n/${d} = ${q}`, a: `n = ${d * q}` };
    } else if (mode === 4) {
      const x = rng.int(6, 35), p = rng.int(5, 24);
      return { id: `pfa3e1:4:${x}:${p}`, s: `${p} more than a number is ${x + p}.`, eq: `n + ${p} = ${x + p}`, a: `n = ${x}` };
    } else {
      const x = rng.int(12, 45), p = rng.int(4, 19);
      if (x <= p) return null;
      return { id: `pfa3e1:5:${x}:${p}`, s: `${p} less than a number is ${x - p}.`, eq: `n − ${p} = ${x - p}`, a: `n = ${x}` };
    }
  }, x => x.id);
  const it1 = ctx.rng.shuffle(phr1).map(x => ({ q: `Write and solve: ${x.s}`, a: `${x.eq}; ${x.a}`, note: "", ...x }));
  recItems(ctx, 1, it1);
  const s1 = sheet(ctx, 1, t, "Translate sentences to equations", "Write a one-step equation using n for 'a number,' then solve it.",
    k => `<div class="qrows">${it1.map((it, i) => `<div style="padding:3pt 0"><div class="row"><span class="qn">${i + 1})</span><span>${it.s}</span></div><div class="row" style="margin-left:28pt"><span>Equation:</span>${blank(k, it.eq, "m")}<span>Solution:</span>${blank(k, it.a, "s")}</div></div>`).join("")}</div>`,
    [`<span>"5 less than a number is 18" → <b>n − 5 = 18</b> → <b>n = 23</b>.</span>`, "n − 5 = 18 → n = 23."]);

  // L2: Contextual word problems from parametric 18-story bank
  const it2 = ctx.gen(6, (rng, idx) => {
    const mode = (idx * 3 + rng.int(0, 2)) % 18;
    const c = pfa34EqStory(rng, N, mode);
    return {
      id: `pfa3e2:${c.id}`,
      q: htmlText(c.txt), a: `${c.eq}; ${c.a} ${c.u}`.trim(), note: "",
      html: k => wpBody(k, { text: c.txt, eq: c.eq, ans: c.a, unit: c.u })
    };
  }, x => x.id);
  recItems(ctx, 2, it2);
  const s2 = sheet(ctx, 2, t, "Word problems with equations", "Write a one-step equation for each story, then solve and check your answer.",
    k => wpCells(numbered(it2.map(it => it.html(k))), ROWS3),
    [`<span>"Spent $15 and has $23 left" → x − 15 = 23 → <b>x = $38</b>.</span>`, "x − 15 = 23 → x = 38."], PB);

  // L3: Parametric integer & fraction-coefficient stories
  const splitCtx = [
    ["granola bars", "hikers", "b"], ["cookies", "friends", "c"], ["markers", "tables", "m"],
    ["stickers", "students", "s"], ["pencils", "boxes", "p"], ["apples", "baskets", "a"]
  ];
  const l3a = ctx.gen(1, rng => {
    const [itm, grp, v] = rng.pick(splitCtx);
    const d = rng.int(3, 8), q = rng.int(4, 11);
    const opts = rng.shuffle([
      { h: `${d}${v} = ${q}`, ok: false },
      { h: `${frac(v, d)} = ${q}`, ok: true },
      { h: `${v} − ${d} = ${q}`, ok: false },
      { h: `${v} + ${d} = ${q}`, ok: false }
    ]);
    const ok = opts.findIndex(o => o.ok);
    return {
      id: `pfa3e3a:${itm}:${d}:${q}`,
      q: `A box of ${itm} is split among ${d} ${grp} so each gets ${q}. Circle the equation and solve.`,
      a: `${v}/${d} = ${q} (${v} = ${d * q})`, note: "",
      html: k => cellbox(k, `A box of <b>${v}</b> ${itm} is split equally among <b>${d} ${grp}</b>; each gets <b>${q}</b>. Circle the equation and solve.`, `<div class="mc1">${choices(k, opts.map(o => o.h), ok, "")}</div>`, `<div class="row"><span>${v} =</span>${blank(k, String(d * q), "xs")}</div>`)
    };
  }, x => x.id)[0];

  const fracNames = { 2: "One-half", 3: "One-third", 4: "One-fourth", 5: "One-fifth", 6: "One-sixth" };
  const fracCtx = [
    ["a class", "students", "c"], ["a trail", "miles", "d"], ["a ribbon", "inches", "r"],
    ["a tank", "gallons", "g"], ["a budget", "dollars", "b"], ["a book", "pages", "p"]
  ];
  const l3b = ctx.gen(1, rng => {
    const [thing, unit, v] = rng.pick(fracCtx);
    const d = rng.pick([2, 3, 4, 5, 6]), q = rng.int(4, 15);
    return {
      id: `pfa3e3b:${thing}:${d}:${q}`,
      q: `${fracNames[d]} of ${thing} is ${q} ${unit}. Write and solve an equation for total ${v}.`,
      a: `(1/${d})${v} = ${q}; ${v} = ${d * q}`, note: "",
      html: k => wpBody(k, { text: `<b>${fracNames[d]}</b> of ${thing} is <b>${q} ${unit}</b>. Write an equation and find the total <b>${v}</b>.`, eq: `(1/${d})${v} = ${q}`, ans: String(d * q), unit })
    };
  }, x => x.id)[0];

  const l3c = ctx.gen(1, rng => {
    const mode = rng.int(0, 2);
    const p = rng.int(6, 18), start = rng.int(-36, -12), end = start + p;
    if (mode === 0) {
      return {
        id: `pfa3e3c:0:${start}:${p}`,
        q: `A submarine rose ${p} m to reach ${fmtInt(end)} m. Write and solve an equation for its starting depth d.`,
        a: `d + ${p} = ${fmtInt(end)}; d = ${fmtInt(start)} m`, note: `${fmtInt(end)} − ${p} = ${fmtInt(start)}`,
        html: k => wpBody(k, { text: `A submarine rose <b>${p} m</b> to reach <b>${fmtInt(end)} m</b>. Write an equation and find its starting depth <b>d</b>.`, eq: `d + ${p} = ${fmtInt(end)}`, ans: fmtInt(start), unit: "m" })
      };
    } else if (mode === 1) {
      return {
        id: `pfa3e3c:1:${start}:${p}`,
        q: `The temperature warmed ${p}°F to reach ${fmtInt(end)}°F. Write and solve an equation for the starting temp t.`,
        a: `t + ${p} = ${fmtInt(end)}; t = ${fmtInt(start)}°F`, note: "",
        html: k => wpBody(k, { text: `The temperature warmed <b>${p}°F</b> to reach <b>${fmtInt(end)}°F</b>. Write an equation and find the starting temp <b>t</b>.`, eq: `t + ${p} = ${fmtInt(end)}`, ans: fmtInt(start), unit: "°F" })
      };
    } else {
      return {
        id: `pfa3e3c:2:${start}:${p}`,
        q: `An account received a $${p} deposit and now sits at ${fmtInt(end)} dollars. Find the starting balance b.`,
        a: `b + ${p} = ${fmtInt(end)}; b = ${fmtInt(start)}`, note: "",
        html: k => wpBody(k, { text: `After a <b>$${p} deposit</b>, an account balance is <b>$${fmtInt(end)}</b>. Find the starting balance <b>b</b>.`, eq: `b + ${p} = ${fmtInt(end)}`, ans: fmtInt(start), unit: "dollars" })
      };
    }
  }, x => x.id)[0];

  const l3d = ctx.gen(1, rng => {
    const itm = rng.pick([["tickets", "t"], ["shirts", "s"], ["books", "b"], ["posters", "p"], ["lunches", "m"], ["passes", "k"]]);
    const a = rng.int(5, 16), x = rng.int(4, 15);
    return {
      id: `pfa3e3d:${itm[0]}:${a}:${x}`,
      q: `${itm[0][0].toUpperCase() + itm[0].slice(1)} cost $${a} each and a group spent $${a * x}. Write and solve an equation for ${itm[1]}.`,
      a: `${a}${itm[1]} = ${a * x}; ${itm[1]} = ${x}`, note: "",
      html: k => wpBody(k, { text: `${itm[0][0].toUpperCase() + itm[0].slice(1)} cost <b>$${a} each</b> and a group spent <b>$${a * x}</b>. Write and solve an equation for <b>${itm[1]}</b>.`, eq: `${a}${itm[1]} = ${a * x}`, ans: String(x), unit: itm[0] })
    };
  }, x => x.id)[0];

  const it3 = [l3a, l3b, l3c, l3d];
  recItems(ctx, 3, it3, true);
  const s3 = sheet(ctx, 3, t, "Integer and fraction-coefficient stories", "Write a one-step equation that accurately represents each situation, then solve.",
    k => wpCells(lettered(it3.map(it => it.html(k))), ROWS2),
    [`<span>"One-third of c is 9" → <b>${frac(1, 3)}c = 9</b> → multiply by 3 → <b>c = 27</b>.</span>`, "(1/3)c = 9 → c = 27."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "6.PFA.3.e", strand: "PFA", title: "Write & Solve Equations from Words", levels: ["Translate sentences to equations", "Word problems with equations", "Integer and fraction-coefficient stories"], build: buildPFA3e });

// ---------------------------------------------------------------- 6.PFA.3.f  Create a verbal situation for a given equation
function buildPFA3f(ctx) {
  const t = "Write a Story for an Equation";
  const N = namer(ctx);
  const nouns = [
    ["apples", "bags"], ["cookies", "boxes"], ["markers", "packs"], ["books", "shelves"],
    ["pencils", "cases"], ["stickers", "sheets"], ["grapes", "bowls"], ["marbles", "jars"],
    ["cards", "decks"], ["muffins", "trays"], ["beads", "bins"], ["folders", "stacks"]
  ];

  // L1: Match equation to the correct story (1 each of mul, add, sub, div)
  const m1 = ctx.gen(4, (rng, idx) => {
    const [itm, cont] = rng.pick(nouns);
    const v = rng.pick(PFA34_INEQ_VARS);
    if (idx === 0) {
      const a = rng.int(3, 9), x = rng.int(4, 12), c = a * x;
      const eq = `${a}${v} = ${c}`;
      const good = `${a} ${cont} with ${v} ${itm} each make ${c} ${itm}.`;
      const b1 = `You had ${v} ${itm}, got ${a} more, and now have ${c}.`;
      const b2 = `${v} ${itm} split into ${a} ${cont} gives ${c} per group.`;
      const sh = rng.shuffle([{ t: good, ok: true }, { t: b1, ok: false }, { t: b2, ok: false }]);
      return { id: `pfa3f1:0:${eq}:${itm}`, eq, h: eq, opts: sh.map(o => o.t), ok: sh.findIndex(o => o.ok) };
    } else if (idx === 1) {
      const x = rng.int(8, 28), p = rng.int(5, 18), c = x + p;
      const eq = `${v} + ${p} = ${c}`;
      const good = `You had ${v} ${itm}, got ${p} more, and now have ${c}.`;
      const b1 = `${p} ${cont} of ${v} ${itm} each equal ${c}.`;
      const b2 = `You gave away ${p} of ${v} ${itm} and have ${c} left.`;
      const sh = rng.shuffle([{ t: good, ok: true }, { t: b1, ok: false }, { t: b2, ok: false }]);
      return { id: `pfa3f1:1:${eq}:${itm}`, eq, h: eq, opts: sh.map(o => o.t), ok: sh.findIndex(o => o.ok) };
    } else if (idx === 2) {
      const x = rng.int(14, 38), p = rng.int(4, 13), c = x - p;
      const eq = `${v} − ${p} = ${c}`;
      const good = `You used ${p} from ${v} ${itm} and have ${c} left.`;
      const b1 = `You gained ${p} ${itm} to reach ${c}.`;
      const b2 = `${p} ${cont} with ${v} ${itm} each total ${c}.`;
      const sh = rng.shuffle([{ t: good, ok: true }, { t: b1, ok: false }, { t: b2, ok: false }]);
      return { id: `pfa3f1:2:${eq}:${itm}`, eq, h: eq, opts: sh.map(o => o.t), ok: sh.findIndex(o => o.ok) };
    } else {
      const d = rng.int(3, 8), q = rng.int(4, 12);
      const eq = `${v}/${d} = ${q}`;
      const good = `${v} ${itm} split equally into ${d} ${cont} gives ${q} each.`;
      const b1 = `${d} ${cont} have ${v} ${itm} for ${q} total.`;
      const b2 = `You had ${v} ${itm} and gave ${d} away to leave ${q}.`;
      const sh = rng.shuffle([{ t: good, ok: true }, { t: b1, ok: false }, { t: b2, ok: false }]);
      return { id: `pfa3f1:3:${eq}:${itm}`, eq, h: `${frac(v, d)} = ${q}`, opts: sh.map(o => o.t), ok: sh.findIndex(o => o.ok) };
    }
  }, x => x.id);
  const it1 = ctx.rng.shuffle(m1).map(x => ({
    q: `Which story matches ${x.eq}?`, a: x.opts[x.ok], note: "",
    html: k => cellbox(k, `Circle the story that matches <b>${x.h}</b>.`, `<div class="mc1 mcsm">${choices(k, x.opts, x.ok, "")}</div>`)
  }));
  recItems(ctx, 1, it1);
  const s1 = sheet(ctx, 1, t, "Choose the matching story", "Read each equation carefully and circle the word problem it represents.",
    k => wpCells(numbered(it1.map(it => it.html(k))), ROWS2),
    [`<span><b>x − 6 = 14</b> means starting with x, taking away 6, and ending with 14 (so x = 20).</span>`, "Match the operation in the equation."], PB);

  // L2: Write your own word problem & solve
  const fin2 = ctx.gen(4, (rng, idx) => {
    const v = rng.pick(PFA34_INEQ_VARS), nm = N(), [itm, cont] = rng.pick(nouns);
    if (idx === 0) {
      const x = rng.int(7, 30), p = rng.int(5, 19);
      return { id: `pfa3f2:0:${v}:${x}:${p}`, eq: `${v} + ${p} = ${x + p}`, h: `${v} + ${p} = ${x + p}`, ex: `${nm} had ${v} ${itm}, got ${p} more, and now has ${x + p}.`, sol: `${v} = ${x}` };
    } else if (idx === 1) {
      const a = rng.int(3, 9), x = rng.int(4, 14);
      return { id: `pfa3f2:1:${v}:${a}:${x}`, eq: `${a}${v} = ${a * x}`, h: `${a}${v} = ${a * x}`, ex: `${a} ${cont} with ${v} ${itm} each contain ${a * x} ${itm}.`, sol: `${v} = ${x}` };
    } else if (idx === 2) {
      const x = rng.int(16, 42), p = rng.int(5, 15);
      return { id: `pfa3f2:2:${v}:${x}:${p}`, eq: `${v} − ${p} = ${x - p}`, h: `${v} − ${p} = ${x - p}`, ex: `${nm} spent $${p} from ${v} dollars and has $${x - p} left.`, sol: `${v} = ${x}` };
    } else {
      const d = rng.int(3, 8), q = rng.int(4, 12);
      return { id: `pfa3f2:3:${v}:${d}:${q}`, eq: `${v}/${d} = ${q}`, h: `${frac(v, d)} = ${q}`, ex: `${v} ${itm} shared among ${d} ${cont} give ${q} each.`, sol: `${v} = ${d * q}` };
    }
  }, x => x.id);
  const it2 = fin2.map(x => ({
    q: `Write a contextual word problem for ${x.eq}, state what the variable stands for, and solve.`,
    a: `${x.sol} (${x.ex})`, note: "",
    html: k => cellbox(k, `Write a word problem for <b>${x.h}</b>. State what the variable means and solve.`, "", `${wline(k)}${wline(k)}<div class="row"><span>Solution:</span>${blank(k, x.sol, "s")}</div>`, `Example: ${x.ex}`)
  }));
  recItems(ctx, 2, it2);
  const s2 = sheet(ctx, 2, t, "Write your own word problem", "Create a real-world story for each equation, explain what the variable represents, and solve it.",
    k => wpCells(numbered(it2.map(it => it.html(k))), ROWS2),
    [`<span>For <b>3x = 18</b>: "3 equal boxes hold 18 pencils total. How many pencils (x) are in 1 box?" → <b>x = 6</b>.</span>`, "Define x clearly and solve."], PB);

  // L3: Stories with integers & unit fractions
  const fin3 = ctx.gen(4, (rng, idx) => {
    const v = rng.pick(PFA34_INEQ_VARS);
    if (idx === 0) {
      const x = rng.int(-15, -4), p = rng.int(3, Math.abs(x) - 1), c = x + p;
      return { id: `pfa3f3:0:${v}:${x}:${p}`, eq: `${v} + ${p} = ${fmtInt(c)}`, h: `${v} + ${p} = ${fmtInt(c)}`, ex: `The temp rose ${p}°F to reach ${fmtInt(c)}°F. What was the starting temp ${v}?`, sol: `${v} = ${fmtInt(x)}` };
    } else if (idx === 1) {
      const d = rng.int(2, 6), q = rng.int(4, 13);
      return { id: `pfa3f3:1:${v}:${d}:${q}`, eq: `(1/${d})${v} = ${q}`, h: `${frac(1, d)}${v} = ${q}`, ex: `1/${d} of a ribbon's length ${v} is ${q} in. How long is the ribbon?`, sol: `${v} = ${d * q}` };
    } else if (idx === 2) {
      const a = rng.int(2, 9), x = rng.int(3, 11);
      return { id: `pfa3f3:2:${v}:${a}:${x}`, eq: `−${a}${v} = −${a * x}`, h: `−${a}${v} = −${a * x}`, ex: `A diver sank ${a} ft/min for ${v} minutes to reach −${a * x} ft.`, sol: `${v} = ${x}` };
    } else {
      const x = rng.int(3, 16), p = rng.int(x + 2, x + 12), c = x - p;
      return { id: `pfa3f3:3:${v}:${x}:${p}`, eq: `${v} − ${p} = ${fmtInt(c)}`, h: `${v} − ${p} = ${fmtInt(c)}`, ex: `After spending $${p}, an account balance is $${fmtInt(c)}. Starting balance ${v}?`, sol: `${v} = ${x}` };
    }
  }, x => x.id);
  const it3 = fin3.map(x => ({
    q: `Create a real-world story for ${x.eq} and solve.`, a: `${x.sol} (${x.ex})`, note: "",
    html: k => cellbox(k, `Write a real-world story for <b>${x.h}</b> and solve it.`, "", `${wline(k)}${wline(k)}<div class="row"><span>Solution:</span>${blank(k, x.sol, "s")}</div>`, `Example: ${x.ex}`)
  }));
  recItems(ctx, 3, it3, true);
  const s3 = sheet(ctx, 3, t, "Stories with integers and unit fractions", "Use real-life contexts like temperature, elevation, bank balances, or recipes to match each equation.",
    k => wpCells(lettered(it3.map(it => it.html(k))), ROWS2),
    [`<span>For <b>t − 5 = −1</b>: "The temp dropped 5°F to −1°F. What was the starting temp t?" → <b>t = 4°F</b>.</span>`, "Match negative signs to drops/debts."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "6.PFA.3.f", strand: "PFA", title: "Write a Story for an Equation", levels: ["Choose the matching story", "Write your own word problem", "Stories with integers and unit fractions"], build: buildPFA3f });

// ---------------------------------------------------------------- 6.PFA.3  Parent Review
function buildPFA3(ctx) {
  const N = namer(ctx);
  const mk = (lvl) => {
    const c1 = ctx.gen(1, rng => {
      const v = rng.pick(PFA34_VARS), a = rng.int(2, 12), b = rng.int(2, 18), c = rng.int(15, 48);
      const sg = rng.pick(["+", "−"]);
      return {
        id: `pfa3r_v:${lvl}:${a}:${v}:${b}:${c}`,
        q: `In ${a}${v} ${sg} ${b} = ${c}, name the variable and coefficient.`, a: `var: ${v}, coeff: ${a}`, note: "",
        html: k => cellbox(k, `In <b>${a}${v} ${sg} ${b} = ${c}</b>, identify the variable and coefficient.`, `<div class="row"><span>Var:</span>${blank(k, v, "xs")}<span>Coeff:</span>${blank(k, String(a), "xs")}</div>`)
      };
    }, x => x.id)[0];

    const c2 = ctx.gen(1, rng => {
      const b = rng.int(1, 9), x = rng.int(2, 13), c = x + b;
      if (c > 15) return null;
      return {
        id: `pfa3r_t:${lvl}:${b}:${c}`,
        q: `Mat shows x + ${b} = ${c}. Write equation and solve.`, a: `x + ${b} = ${c}; x = ${x}`, note: "",
        html: k => `<div class="stack"><div class="svgwrap">${tilesEqSVG(1, b, c)}</div><div class="row">${blank(k, `x + ${b} = ${c}`, "s")}<span>x =</span>${blank(k, String(x), "xs")}</div></div>`
      };
    }, x => x.id)[0];

    const c3 = ctx.gen(1, rng => {
      const v = rng.pick(PFA34_VARS), a = rng.int(2, 11), x = rng.int(-10, 10);
      if (x === 0) return null;
      const rhs = -a * x;
      return {
        id: `pfa3r_m:${lvl}:${v}:${a}:${x}`,
        q: `Solve −${a}${v} = ${fmtInt(rhs)}`, a: `${v} = ${fmtInt(x)}`, note: "",
        html: k => cellbox(k, `Solve:`, `<div class="row" style="justify-content:center"><span class="eqbig">−${a}${v} = ${fmtInt(rhs)} →</span>${blank(k, `${v} = ${fmtInt(x)}`, "s")}</div>`)
      };
    }, x => x.id)[0];

    const c4 = ctx.gen(1, rng => {
      const v = rng.pick(PFA34_VARS), d = rng.int(2, 8), q = rng.int(-9, 9);
      if (q === 0 || q === 1 || q === -1) return null;
      return {
        id: `pfa3r_f:${lvl}:${v}:${d}:${q}`,
        q: `Solve (1/${d})${v} = ${fmtInt(q)}`, a: `${v} = ${fmtInt(d * q)}`, note: "",
        html: k => cellbox(k, `Solve:`, `<div class="row" style="justify-content:center"><span class="eqbig">${frac(1, d)}${v} = ${fmtInt(q)} →</span>${blank(k, `${v} = ${fmtInt(d * q)}`, "s")}</div>`)
      };
    }, x => x.id)[0];

    const c5 = ctx.gen(1, rng => {
      const v = rng.pick(PFA34_VARS), ok = rng.int(0, 1) === 0;
      const x = rng.int(-10, 10), p = rng.int(4, 15), c = x + p;
      const test = ok ? x : x + rng.pick([-3, -2, 2, 3]);
      return {
        id: `pfa3r_c:${lvl}:${v}:${p}:${c}:${test}`,
        q: `Is ${fmtInt(test)} a solution to ${v} + ${p} = ${fmtInt(c)}?`,
        a: ok ? `Yes (${fmtInt(test)} + ${p} = ${fmtInt(c)})` : `No (${fmtInt(test)} + ${p} = ${fmtInt(test + p)} ≠ ${fmtInt(c)})`, note: "",
        html: k => cellbox(k, `Is <b>${fmtInt(test)}</b> a solution to <b>${v} + ${p} = ${fmtInt(c)}</b>?`, `<div class="row">${words(k, ["Yes", "No"], ok ? 0 : 1)}</div>`)
      };
    }, x => x.id)[0];

    const c6 = ctx.gen(1, rng => {
      const st = pfa34EqStory(rng, N);
      return {
        id: `pfa3r_w:${lvl}:${st.id}`,
        q: `${htmlText(st.txt)} Write and solve an equation.`, a: `${st.eq}; ${st.a} ${st.u}`.trim(), note: "",
        html: k => wpBody(k, { text: st.txt, eq: st.eq, ans: st.a, unit: st.u })
      };
    }, x => x.id)[0];

    return [c1, c2, c3, c4, c5, c6];
  };
  return buildReview(ctx, "One-Step Linear Equations Review", ["Mixed review", "Mixed review", "Mixed review"],
    ["Mixed review of SOL 6.PFA.3 (vocabulary, models, solving, checking, and word problems).", "Mixed review of SOL 6.PFA.3. Show your work.", "Mixed review of SOL 6.PFA.3. Solve and justify."],
    [[`<span>Use the inverse operation on both sides, then check your answer by substitution!</span>`, "Inverse operation on both sides; check by substitution."],
     [`<span>Unit-fraction coefficient: multiply both sides by the denominator (⅓x = 5 → x = 15).</span>`, "Multiply by denominator."],
     [`<span>Coefficients multiply variables; equations contain '=' while expressions do not.</span>`, "Equation has '='; expression does not."]],
    () => mk(1), () => mk(2), () => mk(3));
}
register({ code: "6.PFA.3", strand: "PFA", title: "One-Step Linear Equations Review", levels: ["Mixed review", "Mixed review", "Mixed review"], parent: ["6.PFA.3.a", "6.PFA.3.b", "6.PFA.3.c", "6.PFA.3.d", "6.PFA.3.e", "6.PFA.3.f"], build: buildPFA3 });

// ---------------------------------------------------------------- 6.PFA.4.a  Write inequalities from graphs in TWO equivalent forms
function buildPFA4a(ctx) {
  const t = "Read Inequality Graphs (Two Forms)";
  const mkG = (lo, hi, count, tag) => ctx.rng.shuffle(ctx.gen(count, (rng, idx) => {
    const c = rng.int(lo, hi), o = PFA34_INEQ_OPS[idx % 4], v = rng.pick(PFA34_INEQ_VARS);
    return {
      id: `${tag}:${v}:${c}:${o}`,
      c, o, v, f1: `${v} ${o} ${fmtInt(c)}`, f2: `${fmtInt(c)} ${FLIP_OP[o]} ${v}`
    };
  }, x => x.id));

  // L1: Nonnegative boundary graphs -> write 2 equivalent forms
  const g1 = mkG(0, 5, 6, "pfa4a1");
  const it1 = g1.map(g => ({
    q: `Graph (${g.v}) with ${g.o === "≥" || g.o === "≤" ? "closed" : "open"} dot at ${g.c} shaded ${g.o === ">" || g.o === "≥" ? "right" : "left"}. Write TWO equivalent inequalities.`,
    a: `${g.f1} and ${g.f2}`, note: "",
    html: k => `<div class="stack"><div class="svgwrap">${ineqLine({ min: -2, max: 6, c: g.c, op: g.o, showGraph: true, width: 255, height: 46 })}</div><div class="row"><span class="small">(use <b>${g.v}</b>)</span>${blank(k, g.f1, "xs")}<span>or</span>${blank(k, g.f2, "xs")}</div></div>`
  }));
  recItems(ctx, 1, it1);
  const s1 = sheet(ctx, 1, t, "Two equivalent forms (nonnegative)", "Write TWO equivalent inequalities for each graph using the given variable (variable on left, and variable on right). Open dot: < or >; closed dot: ≤ or ≥.",
    k => wpCells(numbered(it1.map(it => it.html(k))), ROWS3),
    [`<span class="svgwrap">${ineqLine({ min: -2, max: 6, c: 2, op: "≥", showGraph: true, width: 175, height: 40 })}</span><span>Closed dot at 2, right → <b>x ≥ 2</b> and <b>2 ≤ x</b>.</span>`, "x ≥ 2 and 2 ≤ x."], PB);

  // L2: Including negative integers!
  const g2 = mkG(-5, 5, 6, "pfa4a2");
  const it2 = g2.map(g => ({
    q: `Graph (${g.v}) at ${fmtInt(g.c)} (${g.o}). Write two equivalent inequalities.`, a: `${g.f1} and ${g.f2}`, note: "",
    html: k => `<div class="stack"><div class="svgwrap">${ineqLine({ min: -6, max: 6, c: g.c, op: g.o, showGraph: true, width: 255, height: 46 })}</div><div class="row"><span class="small">(use <b>${g.v}</b>)</span>${blank(k, g.f1, "xs")}<span>or</span>${blank(k, g.f2, "xs")}</div></div>`
  }));
  recItems(ctx, 2, it2);
  const s2 = sheet(ctx, 2, t, "Two equivalent forms with integers", "Write each graphed inequality in two equivalent symbolic forms using the given variable.",
    k => wpCells(numbered(it2.map(it => it.html(k))), ROWS3),
    [`<span>Open dot at −3, arrow left → <b>x &lt; −3</b> and <b>−3 &gt; x</b>.</span>`, "x < −3 and −3 > x."], PB);

  // L3: Rewrite in equivalent form across c in -25..25
  const f3 = ctx.gen(4, (rng, idx) => {
    const v = rng.pick(PFA34_VARS), c = rng.int(-25, 25), o = PFA34_INEQ_OPS[idx % 4];
    const varLeft = idx % 2 === 0;
    const a = varLeft ? `${v} ${o} ${fmtInt(c)}` : `${fmtInt(c)} ${FLIP_OP[o]} ${v}`;
    const b = varLeft ? `${fmtInt(c)} ${FLIP_OP[o]} ${v}` : `${v} ${o} ${fmtInt(c)}`;
    const aH = varLeft ? `${v} ${pfa34EscOp(o)} ${fmtInt(c)}` : `${fmtInt(c)} ${pfa34EscOp(FLIP_OP[o])} ${v}`;
    return { id: `pfa4a3:${a}`, a, b, aH };
  }, x => x.id);
  const it3 = ctx.rng.shuffle(f3).map(x => ({
    q: `Write an equivalent inequality to ${x.a} with the variable on the other side.`, a: x.b,
    note: "Flip both sides AND flip the inequality sign",
    html: k => cellbox(k, `Rewrite <b>${x.aH}</b> with the variable on the opposite side:`, "", `<div class="row">${blank(k, x.b, "s")}</div>`, "Reverse the symbol when swapping sides.")
  }));
  recItems(ctx, 3, it3, true);
  const s3 = sheet(ctx, 3, t, "Equivalent inequality forms", "When you swap the left and right sides of an inequality, the inequality symbol must reverse direction so it still points to the smaller side!",
    k => wpCells(lettered(it3.map(it => it.html(k))), ROWS2),
    [`<span><b>−3 &lt; x</b> means the same as <b>x &gt; −3</b> (the pointed end still points to −3!).</span>`, "−3 < x ⇔ x > −3."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "6.PFA.4.a", strand: "PFA", title: "Read Inequality Graphs (Two Forms)", levels: ["Two equivalent forms (nonnegative)", "Two equivalent forms with integers", "Equivalent inequality forms"], build: buildPFA4a });

// ---------------------------------------------------------------- 6.PFA.4.b  Write inequalities from contextual constraints
function buildPFA4b(ctx) {
  const t = "Write Inequalities from Context";
  const it1 = ctx.gen(6, rng => {
    const item = rng.pick(PFA34_INEQ_CONTEXTS).mk(rng);
    const ans = `${item.v} ${item.o} ${fmtInt(item.c)}`;
    return { id: `pfa4b1:${item.s}`, q: `Write an inequality: ${item.s}`, a: ans, note: item.n, s: item.s };
  }, x => x.id);
  recItems(ctx, 1, it1);
  const s1 = sheet(ctx, 1, t, "Translate key words", "Write an inequality (<, >, ≤, or ≥) to represent each real-world constraint.",
    k => `<div class="qrows">${it1.map((it, i) => `<div class="mrow"><span class="qn">${i + 1})</span><span class="mt">${it.s}</span>${blank(k, it.a, "s")}</div>`).join("")}</div>`,
    [`<span><b>at least / minimum</b> → ≥ &nbsp;|&nbsp; <b>at most / maximum / no more than</b> → ≤ &nbsp;|&nbsp; <b>more than</b> → &gt; &nbsp;|&nbsp; <b>fewer than</b> → &lt;.</span>`, "at least ≥; at most ≤; more >; fewer <."]);

  const it2 = ctx.gen(6, rng => {
    const item = rng.pick(PFA34_INEQ_CONTEXTS).mk(rng);
    const a1 = `${item.v} ${item.o} ${fmtInt(item.c)}`;
    const a2 = `${fmtInt(item.c)} ${FLIP_OP[item.o]} ${item.v}`;
    return { id: `pfa4b2:${item.s}`, q: `Write an inequality in TWO forms: ${item.s}`, a: `${a1} or ${a2}`, note: item.n, s: item.s, a1, a2 };
  }, x => x.id);
  recItems(ctx, 2, it2);
  const s2 = sheet(ctx, 2, t, "Write in two equivalent forms", "Write TWO equivalent inequalities for each constraint (variable on left, and variable on right).",
    k => `<div class="qrows">${it2.map((it, i) => `<div class="mrow"><span class="qn">${i + 1})</span><span class="mt">${it.s}</span>${blank(k, it.a1, "xs")}<span>or</span>${blank(k, it.a2, "xs")}</div>`).join("")}</div>`,
    [`<span>"At most $20" → <b>c ≤ 20</b> or <b>20 ≥ c</b>.</span>`, "c ≤ 20 or 20 ≥ c."]);

  // L3: Parametric boundary-value reasoning
  const l3a = ctx.gen(1, rng => {
    const c = rng.int(5, 50), v = rng.pick(PFA34_INEQ_VARS);
    const pair = rng.pick([
      { p1: `more than ${c}`, s1: `${v} > ${c}`, p2: `at least ${c}`, s2: `${v} ≥ ${c}` },
      { p1: `fewer than ${c}`, s1: `${v} < ${c}`, p2: `at most ${c}`, s2: `${v} ≤ ${c}` },
      { p1: `under ${c}`, s1: `${v} < ${c}`, p2: `no more than ${c}`, s2: `${v} ≤ ${c}` },
      { p1: `over ${c}`, s1: `${v} > ${c}`, p2: `a minimum of ${c}`, s2: `${v} ≥ ${c}` }
    ]);
    return {
      id: `pfa4b3a:${pair.p1}:${pair.p2}`,
      q: `What is the difference between "${pair.p1}" (${pair.s1}) and "${pair.p2}" (${pair.s2})?`,
      a: `${pair.s2} includes ${c}; ${pair.s1} does not.`, note: "",
      html: k => cellbox(k, `Explain the difference between <b>"${pair.p1}"</b> and <b>"${pair.p2}"</b>. Is ${c} included in each?`, "", wline(k), `"${pair.p2}" (${pair.s2}) includes ${c}; "${pair.p1}" (${pair.s1}) does not.`)
    };
  }, x => x.id)[0];

  const l3Rest = ctx.gen(3, (rng, idx) => {
    const wantIncl = idx === 0 ? true : idx === 1 ? false : rng.int(0, 1) === 0;
    const item = rng.pick(PFA34_INEQ_CONTEXTS).mk(rng);
    const incl = item.o === "≤" || item.o === "≥";
    if (incl !== wantIncl) return null;
    const ineq = `${item.v} ${item.o} ${fmtInt(item.c)}`;
    const cDisp = item.u === "dollars" ? `$${item.c}` : `${fmtInt(item.c)} ${item.u}`;
    return {
      id: `pfa4b3b:${item.s}`,
      q: `${item.s} Write the inequality. Does exactly ${cDisp} satisfy it?`,
      a: `${ineq}; ${incl ? "Yes" : "No"}`, note: incl ? `${fmtInt(item.c)} is included` : `${fmtInt(item.c)} is excluded`,
      html: k => cellbox(k, `${item.s} Write the inequality. Does exactly <b>${cDisp}</b> satisfy it?`, `<div class="row">${blank(k, ineq, "s")}${words(k, ["Yes", "No"], incl ? 0 : 1)}</div>`)
    };
  }, x => x.id);

  const it3 = [l3a, ...l3Rest];
  recItems(ctx, 3, it3, true);
  const s3 = sheet(ctx, 3, t, "Boundary values in context", "Think carefully about whether the boundary number itself is included (≤, ≥) or excluded (<, >).",
    k => wpCells(lettered(it3.map(it => it.html(k))), ROWS2),
    [`<span><b>Included (closed dot):</b> at least, at most, maximum, minimum. <b>Excluded (open dot):</b> more than, fewer than, under, over.</span>`, "Check if boundary is included."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "6.PFA.4.b", strand: "PFA", title: "Write Inequalities from Context", levels: ["Translate key words", "Write in two equivalent forms", "Boundary values in context"], build: buildPFA4b });

// ---------------------------------------------------------------- 6.PFA.4.c  Graph inequalities & create stories
function buildPFA4c(ctx) {
  const t = "Graph Inequalities & Write Stories";
  const mkI = (lo, hi, count, tag) => ctx.rng.shuffle(ctx.gen(count, (rng, idx) => {
    const c = rng.int(lo, hi), o = PFA34_INEQ_OPS[idx % 4], v = rng.pick(PFA34_INEQ_VARS);
    return { id: `${tag}:${v}:${c}:${o}`, c, o, v };
  }, x => x.id));

  const g1 = mkI(-5, 5, 6, "pfa4c1");
  const it1 = g1.map(g => ({
    q: `Graph ${g.v} ${g.o} ${fmtInt(g.c)} on the number line.`,
    a: `${g.o === "≥" || g.o === "≤" ? "Closed" : "Open"} dot at ${fmtInt(g.c)}, arrow ${g.o === ">" || g.o === "≥" ? "right" : "left"}`, note: "",
    html: k => `<div class="stack"><div class="row"><b>Graph: ${g.v} ${pfa34EscOp(g.o)} ${fmtInt(g.c)}</b></div><div class="svgwrap">${ineqLine({ min: -6, max: 6, c: g.c, op: g.o, showGraph: k, isKey: true, interactive: !k, width: 255, height: 46 })}</div></div>`
  }));
  recItems(ctx, 1, it1);
  const s1 = sheet(ctx, 1, t, "Graph inequalities on number lines", "Click a number on each line to place the endpoint, then pick Open/Closed and Left/Right. Use OPEN for < or > and CLOSED for ≤ or ≥.",
    k => wpCells(numbered(it1.map(it => it.html(k))), ROWS3),
    [`<span class="svgwrap">${ineqLine({ min: -4, max: 4, c: -1, op: "<", showGraph: true, width: 175, height: 40 })}</span><span><b>x &lt; −1</b>: open circle at −1, shade left.</span>`, "Open circle for <,>; closed for ≤,≥."], PB);

  // L2: Variable on right (flip first, then graph interactively!)
  const g2 = mkI(-5, 5, 6, "pfa4c2");
  const it2 = g2.map(g => ({
    q: `Graph ${fmtInt(g.c)} ${FLIP_OP[g.o]} ${g.v} on the number line.`,
    a: `Same as ${g.v} ${g.o} ${fmtInt(g.c)}`, note: `Rewrite with ${g.v} on the left first`,
    html: k => `<div class="stack"><div class="row"><b>Graph: ${fmtInt(g.c)} ${pfa34EscOp(FLIP_OP[g.o])} ${g.v}</b> <span class="small">(rewrite: ${blank(k, `${g.v} ${g.o} ${fmtInt(g.c)}`, "xs")})</span></div><div class="svgwrap">${ineqLine({ min: -6, max: 6, c: g.c, op: g.o, showGraph: k, isKey: true, interactive: !k, width: 255, height: 46 })}</div></div>`
  }));
  recItems(ctx, 2, it2);
  const s2 = sheet(ctx, 2, t, "Graph when variable is on the right", "Rewrite each inequality with the variable on the left first, then graph it on the number line.",
    k => wpCells(numbered(it2.map(it => it.html(k))), ROWS3),
    [`<span><b>2 ≤ x</b> is the same as <b>x ≥ 2</b> → closed dot at 2, arrow right!</span>`, "Rewrite with variable on the left before graphing."], PB);

  // L3: Create a contextual situation AND graph interactively
  const posStories = {
    "≥": [c => `Read at least ${c} books this month.`, c => `Practice at least ${c} hours this week.`, c => `Score at least ${c} goals this season.`],
    ">": [c => `More than ${c} inches of rain fell.`, c => `Walk more than ${c} miles today.`, c => `Bring more than ${c} snacks to share.`],
    "≤": [c => `A pet can weigh at most ${c} kg.`, c => `Park for at most ${c} hours.`, c => `Check out at most ${c} library books.`],
    "<": [c => `Fewer than ${c} inches of snow fell.`, c => `Wait fewer than ${c} minutes in line.`, c => `Spend under $${c} on lunch.`]
  };
  const negStories = {
    "≥": c => `Temperature was at least ${fmtInt(c)}°C.`,
    ">": c => `Temperature stayed warmer than ${fmtInt(c)}°C.`,
    "≤": c => `Elevation was at most ${fmtInt(c)} meters.`,
    "<": c => `Freezer stayed colder than ${fmtInt(c)}°C.`
  };
  const st3 = ctx.rng.shuffle(ctx.gen(4, (rng, idx) => {
    const o = PFA34_INEQ_OPS[idx % 4], v = rng.pick(PFA34_INEQ_VARS);
    const c = idx === 3 ? rng.int(-5, 0) : rng.int(1, 5);
    const eq = `${v} ${o} ${fmtInt(c)}`, eqH = `${v} ${pfa34EscOp(o)} ${fmtInt(c)}`;
    const ex = c <= 0 ? negStories[o](c) : rng.pick(posStories[o])(c);
    return { id: `pfa4c3:${eq}`, eq, eqH, ex, c, o };
  }, x => x.id));
  const it3 = st3.map(x => ({
    q: `Write a real-world situation for ${x.eq} and graph it.`, a: x.ex, note: "",
    html: k => `<div class="stack"><div>Write a situation for <b>${x.eqH}</b>, then graph it:</div>${wline(k)}<div class="svgwrap">${ineqLine({ min: -6, max: 6, c: x.c, op: x.o, showGraph: k, isKey: true, interactive: !k, width: 255, height: 44 })}</div>${kstep(k, `Ex: ${x.ex}`)}</div>`
  }));
  recItems(ctx, 3, it3, true);
  const s3 = sheet(ctx, 3, t, "Create situations and graph", "Write a matching real-world constraint for each inequality and draw its number-line graph.",
    k => wpCells(lettered(it3.map(it => it.html(k))), ROWS2),
    [`<span><b>x ≥ 12</b>: "You must be at least 12 years old to join the club." Closed dot at 12, arrow right.</span>`, "Match open/closed dot to your wording."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "6.PFA.4.c", strand: "PFA", title: "Graph Inequalities & Write Stories", levels: ["Graph inequalities on number lines", "Graph when variable is on the right", "Create situations and graph"], build: buildPFA4c });

// ---------------------------------------------------------------- 6.PFA.4.d  Justify whether a value makes an inequality true
function evalIneq(v, o, c) { return o === ">" ? v > c : o === "<" ? v < c : o === "≥" ? v >= c : v <= c; }
function buildPFA4d(ctx) {
  const t = "Test Solutions to Inequalities";
  const t1 = ctx.gen(8, (rng, idx) => {
    const vName = rng.pick(PFA34_INEQ_VARS), c = rng.int(-20, 20);
    const wantOk = idx < 4;
    let o = PFA34_INEQ_OPS[idx % 4];
    let val;
    if (idx === 0 || idx === 4) {
      // Boundary test: val === c
      o = wantOk ? rng.pick(["≥", "≤"]) : rng.pick([">", "<"]);
      val = c;
    } else {
      const off = rng.int(1, 9);
      val = rng.int(0, 1) === 0 ? c + off : c - off;
      if (evalIneq(val, o, c) !== wantOk) return null;
    }
    const ok = evalIneq(val, o, c);
    return {
      id: `pfa4d1:${vName}:${o}:${c}:${val}`,
      vName, o, c, v: val, ok,
      q: `Is ${fmtInt(val)} a solution to ${vName} ${o} ${fmtInt(c)}?`,
      a: ok ? "Yes" : "No",
      note: `${fmtInt(val)} ${o} ${fmtInt(c)} is ${ok ? "true" : "false"}`
    };
  }, x => x.id);
  const it1 = ctx.rng.shuffle(t1);
  recItems(ctx, 1, it1);
  const s1 = sheet(ctx, 1, t, "Substitute and test (Yes/No)", "Substitute the given number for the variable. Circle Yes if the inequality is true, or No if it is false.",
    k => `<div class="qrows">${it1.map((it, i) => `<div class="mrow"><span class="qn">${i + 1})</span><span class="mt"><b>${it.vName} ${pfa34EscOp(it.o)} ${fmtInt(it.c)}</b>; &nbsp; test <b>${it.vName} = ${fmtInt(it.v)}</b></span>${words(k, ["Yes", "No"], it.ok ? 0 : 1)}<span class="small" style="margin-left:6pt">Why:</span>${blank(k, it.note, "m")}</div>`).join("")}</div>`,
    [`<span>Is 4 a solution to x &gt; 4? 4 &gt; 4 is <b>False</b> → <b>No</b>. Is 4 a solution to x ≥ 4? 4 ≥ 4 is <b>True</b> → <b>Yes</b>!</span>`, "Check strict (<,>) vs inclusive (≤,≥)."]);

  // L2: Use number-line graph to justify whether values are in the shaded solution set
  const g2 = ctx.rng.shuffle(ctx.gen(4, (rng, idx) => {
    const o = PFA34_INEQ_OPS[idx % 4], c = rng.int(-3, 3);
    const lo1 = c - rng.int(2, 4), mid1 = c + rng.int(1, 2), hi1 = mid1 + rng.int(2, 3);
    const test = [lo1, c, mid1, hi1].sort((a, b) => a - b);
    if (new Set(test).size < 4 || test[0] < -8 || test[3] > 8) return null;
    const okIdx = test.map((v, i) => evalIneq(v, o, c) ? i : -1).filter(i => i >= 0);
    if (okIdx.length === 0 || okIdx.length === 4) return null;
    return { id: `pfa4d2:${c}:${o}:${test.join(",")}`, c, o, test, okIdx };
  }, x => x.id));
  const it2 = g2.map(g => ({
    q: `From the graph of x ${g.o} ${fmtInt(g.c)}, which of {${g.test.map(fmtInt).join(", ")}} are solutions?`,
    a: g.okIdx.map(i => fmtInt(g.test[i])).join(", "), note: "Solutions fall on the shaded ray (and closed dot)",
    html: k => `<div class="stack"><div class="svgwrap">${ineqLine({ min: -6, max: 6, c: g.c, op: g.o, showGraph: true, width: 250, height: 44 })}</div><div class="small">Circle EVERY solution from the set:</div><div class="mc1">${choices(k, g.test.map(fmtInt), g.okIdx, "")}</div></div>`
  }));
  recItems(ctx, 2, it2);
  const s2 = sheet(ctx, 2, t, "Use the graph to justify solutions", "Circle every number in the set that lies on the shaded part of the graph (including a closed dot, excluding an open dot).",
    k => wpCells(numbered(it2.map(it => it.html(k))), ROWS2),
    [`<span>A value is a solution if it falls on the <b>shaded arrow</b> or on a <b>closed dot</b> (NOT an open dot).</span>`, "Closed dot included; open dot excluded."], PB);

  // L3: Parametric reasoning about infinitely many solutions, decimals, negative flips
  const l3a = ctx.gen(1, rng => {
    const v = rng.pick(PFA34_INEQ_VARS), c = rng.int(-8, 15), o = rng.pick([">", "<", "≥", "≤"]);
    return {
      id: `pfa4d3a:${v}:${o}:${c}`,
      q: `How many solutions does ${v} = ${fmtInt(c)} have compared to ${v} ${o} ${fmtInt(c)}? Explain.`,
      a: `${v} = ${fmtInt(c)} has 1 solution; ${v} ${o} ${fmtInt(c)} has infinitely many solutions.`, note: "",
      html: k => cellbox(k, `How many solutions does <b>${v} = ${fmtInt(c)}</b> have compared to <b>${v} ${pfa34EscOp(o)} ${fmtInt(c)}</b>? Explain.`, "", wline(k), `${v} = ${fmtInt(c)} has just 1 solution; ${v} ${o} ${fmtInt(c)} has infinitely many.`)
    };
  }, x => x.id)[0];

  const l3b = ctx.gen(1, rng => {
    const v = rng.pick(PFA34_INEQ_VARS), c = rng.int(-9, 14), o = rng.pick([">", "<"]);
    const delta = rng.pick([-0.5, 0.5]);
    const val = c + delta, ok = evalIneq(val, o, c);
    return {
      id: `pfa4d3b:${v}:${o}:${c}:${val}`,
      q: `Is ${pfa34Dec(val)} a solution to ${v} ${o} ${fmtInt(c)}? Explain.`,
      a: ok ? `Yes (${pfa34Dec(val)} ${o} ${fmtInt(c)})` : `No (${pfa34Dec(val)} is not ${o} ${fmtInt(c)})`, note: "",
      html: k => cellbox(k, `Is <b>${pfa34Dec(val)}</b> a solution to <b>${v} ${pfa34EscOp(o)} ${fmtInt(c)}</b>? Explain.`, `<div class="row">${words(k, ["Yes", "No"], ok ? 0 : 1)}</div>`, wline(k), ok ? `Yes—decimals like ${pfa34Dec(val)} also satisfy ${v} ${o} ${fmtInt(c)}.` : `No—${pfa34Dec(val)} does not make ${v} ${o} ${fmtInt(c)} true.`)
    };
  }, x => x.id)[0];

  const l3c = ctx.gen(1, rng => {
    const v = rng.pick(PFA34_INEQ_VARS), c = rng.int(-12, -2), o = rng.pick(["<", ">"]);
    const val = c + rng.pick([-4, -3, -2, 2, 3, 4]);
    // Inequality is c o v (i.e. v FLIP_OP[o] c)
    const ok = evalIneq(val, FLIP_OP[o], c);
    return {
      id: `pfa4d3c:${v}:${c}:${o}:${val}`,
      q: `Test ${fmtInt(val)} in ${fmtInt(c)} ${o} ${v}. Is it a solution?`,
      a: ok ? `Yes (${fmtInt(c)} ${o} ${fmtInt(val)} is true)` : `No (${fmtInt(c)} ${o} ${fmtInt(val)} is false)`, note: "",
      html: k => cellbox(k, `Is <b>${fmtInt(val)}</b> a solution to <b>${fmtInt(c)} ${pfa34EscOp(o)} ${v}</b>? Justify by substitution.`, `<div class="row">${words(k, ["Yes", "No"], ok ? 0 : 1)}</div>`, wline(k), `${fmtInt(c)} ${o} ${fmtInt(val)} is ${ok ? "true" : "false"}.`)
    };
  }, x => x.id)[0];

  const l3d = ctx.gen(1, rng => {
    const v = rng.pick(PFA34_INEQ_VARS), c = rng.int(-15, 15), incl = rng.int(0, 1) === 0;
    const s1 = incl ? `${v} ≥ ${fmtInt(c)}` : `${v} > ${fmtInt(c)}`;
    const s2 = incl ? `${v} ≤ ${fmtInt(c)}` : `${v} < ${fmtInt(c)}`;
    const s1H = incl ? `${v} ≥ ${fmtInt(c)}` : `${v} &gt; ${fmtInt(c)}`;
    const s2H = incl ? `${v} ≤ ${fmtInt(c)}` : `${v} &lt; ${fmtInt(c)}`;
    return {
      id: `pfa4d3d:${v}:${c}:${incl ? 1 : 0}`,
      q: `Is ${fmtInt(c)} a solution to both ${s1} and ${s2}?`,
      a: incl ? `Yes (${fmtInt(c)} equals ${fmtInt(c)})` : `No (neither < nor > includes ${fmtInt(c)})`, note: "",
      html: k => cellbox(k, `Is <b>${fmtInt(c)}</b> a solution to <b>both</b> ${s1H} and ${s2H}? Explain.`, `<div class="row">${words(k, ["Yes", "No"], incl ? 0 : 1)}</div>`, wline(k), incl ? `Both symbols include "or equal to," and ${fmtInt(c)} = ${fmtInt(c)}.` : `Strict symbols < and > exclude ${fmtInt(c)}.`)
    };
  }, x => x.id)[0];

  const it3 = [l3a, l3b, l3c, l3d];
  recItems(ctx, 3, it3, true);
  const s3 = sheet(ctx, 3, t, "Infinitely many solutions and reasoning", "Explain why inequalities have infinitely many solutions (including decimals/fractions) and test tricky negatives.",
    k => wpCells(lettered(it3.map(it => it.html(k))), ROWS2),
    [`<span>Inequalities like x &gt; 3 have <b>infinitely many</b> solutions—including decimals like 3.1 and 3.5!</span>`, "Infinitely many solutions, including fractions/decimals."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "6.PFA.4.d", strand: "PFA", title: "Test Solutions to Inequalities", levels: ["Substitute and test (Yes/No)", "Use the graph to justify solutions", "Infinitely many solutions and reasoning"], build: buildPFA4d });

// ---------------------------------------------------------------- 6.PFA.4.e  Identify values in the solution set
function buildPFA4e(ctx) {
  const t = "Solution Sets of Inequalities";
  // L1: Name 3 integers in the solution set
  const s1L = ctx.rng.shuffle(ctx.gen(6, (rng, idx) => {
    const v = rng.pick(PFA34_INEQ_VARS), o = PFA34_INEQ_OPS[idx % 4], c = rng.int(-20, 20);
    const start = o === ">" ? c + 1 : o === "≥" ? c : o === "<" ? c - 1 : c;
    const step = (o === ">" || o === "≥") ? 1 : -1;
    const ex = [start, start + step, start + 2 * step].map(fmtInt).join(", ");
    return {
      id: `pfa4e1:${v}:${o}:${c}`, v, o, c, ex,
      q: `Name three integers in the solution set of ${v} ${o} ${fmtInt(c)}`,
      a: `Example: ${ex}`, note: `Any three integers making ${v} ${o} ${fmtInt(c)} true`
    };
  }, x => x.id));
  recItems(ctx, 1, s1L);
  const s1 = sheet(ctx, 1, t, "Name solutions in the set", "Write three different integers that belong to the solution set of each inequality.",
    k => `<div class="qrows">${s1L.map((it, i) => `<div class="mrow"><span class="qn">${i + 1})</span><span style="min-width:1.2in;font-size:16pt;font-weight:700">${it.v} ${pfa34EscOp(it.o)} ${fmtInt(it.c)}</span><span class="small">Three solutions:</span>${blank(k, `Example: ${it.ex}`, "l")}</div>`).join("")}</div>`,
    [`<span>For <b>x ≥ −2</b>: three solutions are <b>−2, −1, 0</b> (any numbers −2 or greater work!).</span>`, "Include boundary only for ≤ or ≥."]);

  // L2: Circle ALL values in the solution set from a list of 6 (with negatives & decimals!)
  const s2L = ctx.rng.shuffle(ctx.gen(6, (rng, idx) => {
    const v = rng.pick(PFA34_INEQ_VARS), o = PFA34_INEQ_OPS[idx % 4], c = rng.int(-14, 14);
    const flip = idx >= 4;
    const eq = flip ? `${fmtInt(c)} ${FLIP_OP[o]} ${v}` : `${v} ${o} ${fmtInt(c)}`;
    const eqH = flip ? `${fmtInt(c)} ${pfa34EscOp(FLIP_OP[o])} ${v}` : `${v} ${pfa34EscOp(o)} ${fmtInt(c)}`;
    const decOff = rng.pick([-0.5, -0.2, 0.1, 0.5]);
    const vals = [c - rng.int(3, 5), c - rng.int(1, 2), c, c + decOff, c + rng.int(1, 2), c + rng.int(3, 5)]
      .map(n => Math.round(n * 10) / 10)
      .sort((a, b) => a - b);
    if (new Set(vals).size < 6) return null;
    const ok = vals.map((val, i) => evalIneq(val, o, c) ? i : -1).filter(i => i >= 0);
    if (ok.length < 2 || ok.length > 4) return null;
    return { id: `pfa4e2:${eq}:${vals.join(",")}`, eq, eqH, o, c, vals, ok };
  }, x => x.id));
  const it2 = s2L.map(x => ({
    q: `Circle ALL solutions of ${x.eq} from {${x.vals.map(pfa34Dec).join(", ")}}`,
    a: x.ok.map(i => pfa34Dec(x.vals[i])).join(", "), note: "",
    html: k => cellbox(k, `Circle <b>every</b> value in the solution set of <b>${x.eqH}</b>.`, `<div class="mc1">${choices(k, x.vals.map(pfa34Dec), x.ok, "")}</div>`)
  }));
  recItems(ctx, 2, it2);
  const s2 = sheet(ctx, 2, t, "Circle all solutions (with decimals & negatives)", "Test every number in the list—including decimals and negative numbers—and circle ALL that make the inequality true.",
    k => wpCells(numbered(it2.map(it => it.html(k))), ROWS3),
    [`<span>For <b>x ≤ 3</b>: −2, 0, 2.5, and <b>3</b> are all solutions; 3.1 and 6 are NOT.</span>`, "Check decimals near the boundary carefully."], PB);

  // L3: Parametric least/greatest integer & contextual solution sets
  const l3a = ctx.gen(1, rng => {
    const v = rng.pick(PFA34_INEQ_VARS), c = rng.int(-20, 15), strict = rng.int(0, 1) === 0;
    const o = strict ? ">" : "≥", ans = strict ? c + 1 : c;
    return {
      id: `pfa4e3a:${v}:${o}:${c}`,
      q: `What is the LEAST integer in the solution set of ${v} ${o} ${fmtInt(c)}?`, a: fmtInt(ans),
      note: strict ? `${fmtInt(c)} is excluded; next integer right is ${fmtInt(ans)}` : `${fmtInt(c)} is included`,
      html: k => cellbox(k, `What is the <b>least integer</b> in the solution set of <b>${v} ${pfa34EscOp(o)} ${fmtInt(c)}</b>?`, "", `<div class="row">${blank(k, fmtInt(ans), "xs")}</div>`, strict ? `${fmtInt(c)} is excluded, so ${fmtInt(ans)} is the smallest integer.` : `${fmtInt(c)} is included because of ≥.`)
    };
  }, x => x.id)[0];

  const l3b = ctx.gen(1, rng => {
    const v = rng.pick(PFA34_INEQ_VARS), c = rng.int(-15, 20), strict = rng.int(0, 1) === 0;
    const o = strict ? "<" : "≤", ans = strict ? c - 1 : c;
    return {
      id: `pfa4e3b:${v}:${o}:${c}`,
      q: `What is the GREATEST integer in the solution set of ${v} ${o} ${fmtInt(c)}?`, a: fmtInt(ans),
      note: strict ? `${fmtInt(c)} is excluded; greatest integer below is ${fmtInt(ans)}` : `${fmtInt(c)} is included`,
      html: k => cellbox(k, `What is the <b>greatest integer</b> in the solution set of <b>${v} ${pfa34EscOp(o)} ${fmtInt(c)}</b>?`, "", `<div class="row">${blank(k, fmtInt(ans), "xs")}</div>`, strict ? `${fmtInt(c)} is excluded, so ${fmtInt(ans)} is the greatest integer.` : `${fmtInt(c)} is included because of ≤.`)
    };
  }, x => x.id)[0];

  const l3c = ctx.gen(1, rng => {
    const item = rng.pick(PFA34_INEQ_CONTEXTS).mk(rng);
    if (item.c < 5 || item.c > 200) return null;
    const vals = [item.c - 2, item.c - 0.5, item.c, item.c + 3];
    const ok = vals.map((val, i) => evalIneq(val, item.o, item.c) ? i : -1).filter(i => i >= 0);
    if (ok.length < 1 || ok.length > 3) return null;
    const fmtV = val => item.u === "dollars" ? `$${val}` : `${val} ${item.u}`;
    const ineqH = `${item.v} ${pfa34EscOp(item.o)} ${fmtInt(item.c)}`;
    return {
      id: `pfa4e3c:${item.s}`,
      q: `Rule: ${item.v} ${item.o} ${fmtInt(item.c)} (${item.item}). Which of {${vals.map(fmtV).join(", ")}} work?`,
      a: ok.map(i => fmtV(vals[i])).join(", "), note: "",
      html: k => cellbox(k, `Rule (${item.item}): <b>${ineqH}</b>. Circle every value that satisfies the rule.`, `<div class="mc1">${choices(k, vals.map(fmtV), ok, "")}</div>`)
    };
  }, x => x.id)[0];

  const l3d = ctx.gen(1, rng => {
    const v = rng.pick(PFA34_INEQ_VARS), c = rng.int(-20, -2), askMax = rng.int(0, 1) === 0;
    const o = askMax ? rng.pick(["<", "≤"]) : rng.pick([">", "≥"]);
    const ans = o === "<" ? c - 1 : o === ">" ? c + 1 : c;
    const word = askMax ? "greatest" : "least";
    return {
      id: `pfa4e3d:${v}:${o}:${c}`,
      q: `What is the ${word.toUpperCase()} integer in the solution set of ${v} ${o} ${fmtInt(c)}?`, a: fmtInt(ans),
      note: "",
      html: k => cellbox(k, `What is the <b>${word} integer</b> in the solution set of <b>${v} ${pfa34EscOp(o)} ${fmtInt(c)}</b>?`, "", `<div class="row">${blank(k, fmtInt(ans), "xs")}</div>`, `${fmtInt(ans)} is the ${word} integer satisfying ${v} ${o} ${fmtInt(c)}.`)
    };
  }, x => x.id)[0];

  const it3 = [l3a, l3b, l3c, l3d];
  recItems(ctx, 3, it3, true);
  const s3 = sheet(ctx, 3, t, "Least and greatest integer solutions", "Pay close attention to whether the boundary integer itself belongs to the solution set.",
    k => wpCells(lettered(it3.map(it => it.html(k))), ROWS2),
    [`<span>Greatest integer for <b>x &lt; 6</b> is <b>5</b>. Greatest integer for <b>x ≤ 6</b> is <b>6</b>.</span>`, "x<6 → max integer 5; x≤6 → max integer 6."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "6.PFA.4.e", strand: "PFA", title: "Solution Sets of Inequalities", levels: ["Name solutions in the set", "Circle all solutions (with decimals & negatives)", "Least and greatest integer solutions"], build: buildPFA4e });

// ---------------------------------------------------------------- 6.PFA.4  Parent Review
function buildPFA4(ctx) {
  const mk = (lvl) => {
    const c1 = ctx.gen(1, rng => {
      const c = rng.int(-4, 4), o = rng.pick(PFA34_INEQ_OPS), v = rng.pick(PFA34_INEQ_VARS);
      const f1 = `${v} ${o} ${fmtInt(c)}`, f2 = `${fmtInt(c)} ${FLIP_OP[o]} ${v}`;
      return {
        id: `pfa4r_rd:${lvl}:${v}:${c}:${o}`,
        q: `Write two equivalent inequalities for graph ${f1}.`, a: `${f1} and ${f2}`, note: "",
        html: k => `<div class="stack"><div class="svgwrap">${ineqLine({ min: -5, max: 5, c, op: o, showGraph: true, width: 240, height: 42 })}</div><div class="row"><span class="small">(${v})</span>${blank(k, f1, "xs")}<span>or</span>${blank(k, f2, "xs")}</div></div>`
      };
    }, x => x.id)[0];

    const c2 = ctx.gen(1, rng => {
      const item = rng.pick(PFA34_INEQ_CONTEXTS).mk(rng);
      const ans = `${item.v} ${item.o} ${fmtInt(item.c)}`;
      return {
        id: `pfa4r_tx:${lvl}:${item.s}`,
        q: `Write an inequality: ${item.s}`, a: ans, note: "",
        html: k => cellbox(k, `${item.s}`, "", `<div class="row">${blank(k, ans, "s")}</div>`)
      };
    }, x => x.id)[0];

    const c3 = ctx.gen(1, rng => {
      const c = rng.int(-4, 4), o = rng.pick(PFA34_INEQ_OPS), v = rng.pick(PFA34_INEQ_VARS);
      return {
        id: `pfa4r_gr:${lvl}:${v}:${c}:${o}`,
        q: `Graph ${v} ${o} ${fmtInt(c)} on the number line.`,
        a: `${o === "≥" || o === "≤" ? "Closed" : "Open"} dot at ${fmtInt(c)}, arrow ${o === ">" || o === "≥" ? "right" : "left"}`, note: "",
        html: k => `<div class="stack"><div class="small">Graph <b>${v} ${pfa34EscOp(o)} ${fmtInt(c)}</b>:</div><div class="svgwrap">${ineqLine({ min: -5, max: 5, c, op: o, showGraph: k, isKey: true, interactive: !k, width: 240, height: 42 })}</div></div>`
      };
    }, x => x.id)[0];

    const c4 = ctx.gen(1, rng => {
      const v = rng.pick(PFA34_INEQ_VARS), c = rng.int(-15, 15), o = rng.pick(PFA34_INEQ_OPS);
      const val = c + rng.pick([-4, -2, 0, 2, 4]);
      const ok = evalIneq(val, o, c);
      return {
        id: `pfa4r_ts:${lvl}:${v}:${c}:${o}:${val}`,
        q: `Is ${fmtInt(val)} a solution to ${v} ${o} ${fmtInt(c)}?`, a: ok ? "Yes" : "No", note: "",
        html: k => cellbox(k, `Is <b>${fmtInt(val)}</b> a solution to <b>${v} ${pfa34EscOp(o)} ${fmtInt(c)}</b>?`, `<div class="row">${words(k, ["Yes", "No"], ok ? 0 : 1)}</div>`)
      };
    }, x => x.id)[0];

    const c5 = ctx.gen(1, rng => {
      const v = rng.pick(PFA34_INEQ_VARS), c = rng.int(-10, 10), o = rng.pick(PFA34_INEQ_OPS);
      const vals = [c - rng.int(2, 4), c - 1, c, c + 0.5, c + rng.int(2, 4)];
      const ok = vals.map((val, i) => evalIneq(val, o, c) ? i : -1).filter(i => i >= 0);
      if (ok.length < 1 || ok.length > 4) return null;
      return {
        id: `pfa4r_ss:${lvl}:${v}:${c}:${o}:${vals.join(",")}`,
        q: `Circle all solutions of ${v} ${o} ${fmtInt(c)} from {${vals.map(pfa34Dec).join(", ")}}.`,
        a: ok.map(i => pfa34Dec(vals[i])).join(", "), note: "",
        html: k => cellbox(k, `Circle all solutions of <b>${v} ${pfa34EscOp(o)} ${fmtInt(c)}</b>:`, `<div class="mc1">${choices(k, vals.map(pfa34Dec), ok, "")}</div>`)
      };
    }, x => x.id)[0];

    const c6 = ctx.gen(1, rng => {
      const v = rng.pick(PFA34_INEQ_VARS), c = rng.int(-18, 18), askMin = rng.int(0, 1) === 0;
      const o = askMin ? rng.pick([">", "≥"]) : rng.pick(["<", "≤"]);
      const ans = o === ">" ? c + 1 : o === "<" ? c - 1 : c;
      const word = askMin ? "least" : "greatest";
      return {
        id: `pfa4r_ex:${lvl}:${v}:${c}:${o}`,
        q: `What is the ${word} integer solution of ${v} ${o} ${fmtInt(c)}?`, a: fmtInt(ans), note: "",
        html: k => cellbox(k, `What is the <b>${word} integer</b> in the solution set of <b>${v} ${pfa34EscOp(o)} ${fmtInt(c)}</b>?`, "", `<div class="row">${blank(k, fmtInt(ans), "xs")}</div>`)
      };
    }, x => x.id)[0];

    return [c1, c2, c3, c4, c5, c6];
  };
  return buildReview(ctx, "Linear Inequalities Review", ["Mixed review", "Mixed review", "Mixed review"],
    ["Mixed review of SOL 6.PFA.4 (equivalent forms, graphing, context, and solution sets).", "Mixed review of SOL 6.PFA.4. Show your work.", "Mixed review of SOL 6.PFA.4. Solve and justify."],
    [[`<span>Open dot = &lt;, &gt; (boundary excluded). Closed dot = ≤, ≥ (boundary included).</span>`, "Open <,>; closed ≤,≥."],
     [`<span>Every inequality has two equivalent forms: x &gt; 3 ⇔ 3 &lt; x.</span>`, "x > 3 ⇔ 3 < x."],
     [`<span>Inequalities have infinitely many solutions, including decimals and fractions.</span>`, "Infinitely many solutions."]],
    () => mk(1), () => mk(2), () => mk(3));
}
register({ code: "6.PFA.4", strand: "PFA", title: "Linear Inequalities Review", levels: ["Mixed review", "Mixed review", "Mixed review"], parent: ["6.PFA.4.a", "6.PFA.4.b", "6.PFA.4.c", "6.PFA.4.d", "6.PFA.4.e"], build: buildPFA4 });
