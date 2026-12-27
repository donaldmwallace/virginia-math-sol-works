// ============================================================================================
// 6.NS — NUMBER AND NUMBER SENSE (16 codes: 6.NS.1, 1.a-e; 6.NS.2, 2.a-d; 6.NS.3, 3.a-d)
// ============================================================================================
"use strict";

// Shared VA 6.NS.1 denominator pools & helpers
const NS1_DENS_100 = [2, 4, 5, 10, 20, 25, 50, 100];
const NS1_DENS_TERM = [2, 4, 5, 8, 10, 16, 20, 25, 40, 50, 100];
const NS1_DENS_REP = [3, 6, 9, 12, 15];
const NS1_DENS_ALL = [2, 3, 4, 5, 6, 8, 9, 10, 12, 15, 16, 20, 25, 40, 50, 100];

function pickReducedFrac(rng, dens, maxWhole = 0) {
  const d = rng.pick(dens);
  const nums = range(1, d - 1).filter(n => gcd(n, d) === 1);
  const n = rng.pick(nums);
  const w = maxWhole > 0 ? rng.int(0, maxWhole) : 0;
  return [w, n, d];
}

function fmtRationalForm(fr, kind) {
  const q = V(fr);
  if (kind === "f") return { q, h: H(fr), txt: T(fr), kind };
  if (kind === "d") {
    const s = terminates(q) ? decStr(q) : repDec(q);
    return { q, h: D(s), txt: s, kind };
  }
  const s = pctStr(q);
  return { q, h: D(s), txt: s, kind };
}

// ---------------------------------------------------------------- 6.NS.1.a  Percent from models (incl. >100% and <1%)
function buildNS1a(ctx) {
  const t = "Percents from Models";
  // L1: Hundred grids (1%-99%)
  const pcts1 = ctx.gen(6, rng => rng.int(1, 99), p => `ns1a1:${p}`);
  const it1 = pcts1.map(p => ({
    q: `A 100-grid has ${p} squares shaded. What percent is shaded?`,
    a: `${p}%`, note: `${p} out of 100 = ${p}%`,
    html: k => `<div class="stack"><div class="svgwrap">${hundredGrid(p, 96)}</div><div class="row"><span>Percent shaded:</span>${blank(k, `${p}%`, "s")}</div></div>`
  }));
  recItems(ctx, 1, it1);
  const s1 = sheet(ctx, 1, t, "Hundred grids", "Each grid has 100 equal squares (100%). Count the shaded squares and write the percent.",
    k => wpCells(numbered(it1.map(it => it.html(k))), ROWS3),
    [`<span class="svgwrap">${hundredGrid(35, 58)}</span><span>35 out of 100 squares are shaded → <b>35%</b>.</span>`, "35 out of 100 squares = 35%."], PB);

  // L2: Bar models across varied denominators d ∈ {2,4,5,8,10,20,25} and n in 1..2d
  const barDens = [2, 4, 5, 8, 10, 20, 25];
  const bars2 = ctx.gen(6, (rng, idx) => {
    const over = idx >= 3;
    const d = over ? rng.pick([2, 4, 5, 8, 10, 20]) : rng.pick(barDens);
    const n = over ? rng.int(d + 1, 2 * d) : rng.int(1, d - 1);
    const w = over ? 2 : 1;
    const q = new Q(n, d);
    const p = pctStr(q);
    return { n, d, w, p, id: `ns1a2:${n}/${d}` };
  }, x => x.id);
  const it2 = bars2.map(x => ({
    q: `${x.w > 1 ? "Each bar is 100%. " : "The bar is 100%. "}${x.n} of ${x.d} equal parts (${x.w} ${x.w > 1 ? "bars" : "bar"}) shaded. What percent?`,
    a: x.p, note: `${x.n}/${x.d} = ${x.p}`,
    html: k => `<div class="stack"><div class="small">${x.w > 1 ? "Each whole bar = 100%" : "Whole bar = 100%"}</div><div class="svgwrap">${barModel(x.n, x.d, 194, 22, x.w)}</div><div class="row"><span>Percent:</span>${blank(k, x.p, "s")}</div>${kstep(k, `${x.n}/${x.d} = ${x.p}`)}</div>`
  }));
  recItems(ctx, 2, it2);
  const s2 = sheet(ctx, 2, t, "Bars and percents over 100%", "Use each model to determine the percent represented. Notice when more than one whole is shaded.",
    k => wpCells(numbered(it2.map(it => it.html(k))), ROWS3),
    [`<span class="svgwrap">${barModel(5, 4, 120, 16, 2)}</span><span>1 whole bar (100%) + 1/4 bar (25%) = <b>125%</b>.</span>`, "1 whole + 1/4 = 125%."], PB);

  // L3: Percents > 100%, < 1%, dynamic number lines, and dynamic word problems
  const N = namer(ctx);
  const over = ctx.gen(2, rng => rng.int(105, 195), p => `ns1a3o:${p}`);
  const underPool = [
    [0.1, "one-tenth of 1 square", "1/10 of 1%"],
    [0.2, "one-fifth of 1 square", "1/5 of 1%"],
    [0.25, "one-fourth of 1 square", "1/4 of 1%"],
    [0.3, "three-tenths of 1 square", "3/10 of 1%"],
    [0.4, "two-fifths of 1 square", "2/5 of 1%"],
    [0.5, "half of 1 square", "1/2 of 1%"],
    [0.6, "three-fifths of 1 square", "3/5 of 1%"],
    [0.75, "three-fourths of 1 square", "3/4 of 1%"],
    [0.8, "four-fifths of 1 square", "4/5 of 1%"],
    [0.9, "nine-tenths of 1 square", "9/10 of 1%"]
  ];
  const under = ctx.gen(2, rng => rng.pick(underPool), x => `ns1a3u:${x[0]}`);
  const nlPt = ctx.gen(1, rng => {
    const overLine = rng.next() < 0.45;
    if (overLine) {
      const d = rng.pick([4, 5, 8, 10]);
      const n = rng.int(d + 1, 2 * d - 1);
      const ps = pctStr(new Q(n, d));
      return { ticks: 2 * d, pos: n, below: { 0: "0%", [d]: "100%", [2 * d]: "200%" }, fracTxt: `${n}/${d}`, maxLbl: "200%", ps, id: `ns1a3n:2:${n}/${d}` };
    }
    const d = rng.pick([4, 5, 8, 10, 20]);
    const n = rng.int(1, d - 1);
    const ps = pctStr(new Q(n, d));
    return { ticks: d, pos: n, below: { 0: "0%", [d]: "100%" }, fracTxt: `${n}/${d}`, maxLbl: "100%", ps, id: `ns1a3n:1:${n}/${d}` };
  }, x => x.id)[0];

  const estCase = ctx.gen(1, rng => {
    const who = N();
    const kind = rng.int(0, 6);
    if (kind === 0) {
      const base = rng.pick([40, 50, 80, 100, 200, 250, 400]);
      const addP = rng.pick([10, 15, 20, 25, 30, 35, 40, 45, 50, 60, 75, 80]);
      const extra = base * addP / 100;
      if (!Number.isInteger(extra)) return null;
      const tot = base + extra, pct = 100 + addP;
      return { desc: `${who}'s fundraiser set a $${base} goal and raised $${extra} more than the goal.`, a: `${pct}%`, note: `${tot}/${base} = ${pct}%`, id: `ns1a3v:fund:${base}:${extra}` };
    }
    if (kind === 1) {
      const goal = rng.pick([20, 25, 40, 50, 60, 80]);
      const pct = rng.pick([110, 115, 120, 125, 130, 140, 150, 160, 175, 180]);
      const actual = goal * pct / 100;
      if (!Number.isInteger(actual)) return null;
      return { desc: `${who}'s class set a goal of ${goal} books and read ${actual} books.`, a: `${pct}%`, note: `${actual}/${goal} = ${pct}%`, id: `ns1a3v:book:${goal}:${actual}` };
    }
    if (kind === 2) {
      const goal = rng.pick([10, 20, 25, 40, 50]);
      const pct = rng.pick([110, 120, 125, 130, 140, 150, 160, 170, 180, 190]);
      const actual = goal * pct / 100;
      if (!Number.isInteger(actual)) return null;
      return { desc: `${who} planned to bike ${goal} miles this week and biked ${actual} miles.`, a: `${pct}%`, note: `${actual}/${goal} = ${pct}%`, id: `ns1a3v:bike:${goal}:${actual}` };
    }
    if (kind === 3) {
      const goal = rng.pick([20, 25, 40, 50, 80, 100]);
      const pct = rng.pick([112, 115, 120, 125, 135, 140, 145, 150, 160, 165, 175, 180]);
      const actual = goal * pct / 100;
      if (!Number.isInteger(actual)) return null;
      return { desc: `A school club aimed for ${goal} volunteers and signed up ${actual} students.`, a: `${pct}%`, note: `${actual}/${goal} = ${pct}%`, id: `ns1a3v:club:${goal}:${actual}` };
    }
    if (kind === 4) {
      const tot = rng.pick([200, 400, 500, 1000]);
      const k = rng.int(1, Math.min(9, Math.floor(tot / 100) - 1));
      const q = new Q(k, tot);
      return { desc: `Only ${k} out of ${tot} raffle tickets won the grand prize.`, a: pctStr(q), note: `${k}/${tot} = ${decStr(q)} = ${pctStr(q)}`, id: `ns1a3v:tick:${k}/${tot}` };
    }
    if (kind === 5) {
      const tot = rng.pick([200, 250, 400, 500, 1000]);
      const k = rng.int(1, Math.min(7, Math.floor(tot / 100) - 1));
      const q = new Q(k, tot);
      return { desc: `In a shipment of ${tot} light bulbs, ${k} ${k === 1 ? "was" : "were"} defective.`, a: pctStr(q), note: `${k}/${tot} = ${decStr(q)} = ${pctStr(q)}`, id: `ns1a3v:bulb:${k}/${tot}` };
    }
    const goal = rng.pick([20, 25, 40, 50, 100]);
    const pct = rng.pick([105, 110, 120, 125, 130, 140, 150, 160, 175, 185]);
    const actual = goal * pct / 100;
    if (!Number.isInteger(actual)) return null;
    return { desc: `${who}'s garden team planned to plant ${goal} seedlings and planted ${actual}.`, a: `${pct}%`, note: `${actual}/${goal} = ${pct}%`, id: `ns1a3v:seed:${goal}:${actual}` };
  }, x => x.id)[0];

  const reasonName = N();
  const it3 = [
    { q: `Two 100-grids have ${over[0]} squares shaded in all. What percent?`, a: `${over[0]}%`, note: `100% + ${over[0] - 100}% = ${over[0]}%`,
      html: k => `<div class="stack"><div class="svgwrap">${hundredGrid(over[0], 78)}</div><div class="row"><span>Percent:</span>${blank(k, `${over[0]}%`, "s")}</div></div>` },
    { q: `On a 100-grid, ${under[0][1]} is shaded. What percent?`, a: `${under[0][0]}%`, note: `Less than 1 square = ${under[0][0]}%`,
      html: k => `<div class="stack"><div class="small">100-grid (${under[0][1]} shaded):</div><div class="svgwrap">${hundredGrid(under[0][0], 78)}</div><div class="row"><span>Percent:</span>${blank(k, `${under[0][0]}%`, "s")}</div></div>` },
    { q: `Point P is at ${nlPt.fracTxt} on the 0% to ${nlPt.maxLbl} number line. What percent?`, a: nlPt.ps, note: `${nlPt.fracTxt} of 100% = ${nlPt.ps}`,
      html: k => `<div class="stack"><div class="small">What percent does point <b>P</b> represent?</div><div class="svgwrap">${numberLine({ ticks: nlPt.ticks, below: nlPt.below, points: { [nlPt.pos]: "P" }, width: 250, height: 52 })}</div><div class="row"><span>P =</span>${blank(k, nlPt.ps, "s")}</div></div>` },
    { q: `Two 100-grids have ${over[1]} squares shaded. What percent?`, a: `${over[1]}%`, note: `100% + ${over[1] - 100}% = ${over[1]}%`,
      html: k => `<div class="stack"><div class="svgwrap">${hundredGrid(over[1], 78)}</div><div class="row"><span>Percent:</span>${blank(k, `${over[1]}%`, "s")}</div></div>` },
    { q: `${reasonName} shaded ${under[1][1]} on a 100-grid. Write the percent and explain why it is less than 1%.`, a: `${under[1][0]}%`, note: `Less than 1 of 100 squares → ${under[1][0]}% < 1%`,
      html: k => cellbox(k, `${reasonName} shaded <b>${under[1][1]}</b> on a 100-grid. Write the percent and explain why it is less than 1%.`, "", `<div class="row"><span>Percent:</span>${blank(k, `${under[1][0]}%`, "s")}</div>${wline(k)}`, `1 full square is 1%; ${under[1][1]} is ${under[1][0]}%.`) },
    { q: `${estCase.desc} What percent is this?`, a: estCase.a, note: estCase.note,
      html: k => wpBody(k, { text: `${estCase.desc} <b>What percent of the total or goal is this?</b>`, ans: estCase.a, steps: estCase.note }) }
  ];
  recItems(ctx, 3, it3, true);
  const s3 = sheet(ctx, 3, t, "Over 100%, under 1%, and reasoning", "Find each percent from the model or description. Remember: 1 full 100-grid is 100%, and 1 small square is 1%.",
    k => wpCells(lettered(it3.map(it => it.html(k))), ROWS3),
    [`<span><b>&gt; 100%:</b> 1 full grid + 25 squares = <b>125%</b>. &nbsp; <b>&lt; 1%:</b> half of 1 square = <b>0.5%</b>.</span>`, "125% is more than 1 whole; 0.5% is half of 1%."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "6.NS.1.a", strand: "NS", title: "Percents from Models", levels: ["Hundred grids", "Bars and percents over 100%", "Over 100%, under 1%, and reasoning"], build: buildNS1a });

// ---------------------------------------------------------------- 6.NS.1.b  Decimals (thousandths) <-> Percents
function buildNS1b(ctx) {
  const t = "Decimals and Percents";
  // L1: Hundredths & tenths decimals <-> percents (1%..99%)
  const d1a = ctx.gen(6, rng => rng.int(1, 99), p => `ns1b1a:${p}`);
  const d1b = ctx.gen(6, rng => rng.int(1, 99), p => `ns1b1b:${p}`);
  const it1 = [
    ...d1a.map(p => ({ q: `Write ${decStr(new Q(p, 100))} as a percent`, a: `${p}%`, note: `${decStr(new Q(p, 100))} × 100 = ${p}%`, d: decStr(new Q(p, 100)), p: `${p}%` })),
    ...d1b.map(p => ({ q: `Write ${p}% as a decimal`, a: decStr(new Q(p, 100)), note: `${p} ÷ 100 = ${decStr(new Q(p, 100))}`, d: decStr(new Q(p, 100)), p: `${p}%` }))
  ];
  recItems(ctx, 1, it1);
  const s1 = sheet(ctx, 1, t, "Tenths and hundredths", "Convert between decimals and percents. Multiply by 100 (move the decimal 2 places right) for a percent; divide by 100 for a decimal.",
    k => part("Part A", "", "Write each decimal as a percent.") +
      g2(it1.slice(0, 6).map((it, i) => eqrow(i + 1, `${D(it.d)}${EQ}${blank(k, it.p, "s")}`, k, it.note))) +
      part("Part B", "margin-top:10pt", "Write each percent as a decimal.") +
      g2(it1.slice(6).map((it, i) => eqrow(i + 7, `${D(it.p)}${EQ}${blank(k, it.d, "s")}`, k, it.note))),
    [exParts([["Decimal → Percent:", "0.45 = <b>45%</b>"], ["Percent → Decimal:", "60% = <b>0.6</b>"]]), "0.45 = 45%; 60% = 0.6."]);

  // L2: Thousandths, < 1%, and > 100% (parametric across 0.1%..350%)
  const mkL2Val = (rng, idx, tag) => {
    const slot = idx % 3;
    let n, d;
    if (slot === 0) { // < 1%: 0.1%..0.9% or 0.25%, 0.75%
      if (rng.next() < 0.75) { n = rng.int(1, 9); d = 1000; }
      else { n = rng.pick([25, 75]); d = 10000; }
    } else if (slot === 1) { // thousandths: 1.1%..99.9%
      n = rng.int(11, 999);
      if (n % 10 === 0) n += rng.pick([1, 2, 3, 5, 7, 8]);
      if (n > 999) n = 995;
      d = 1000;
    } else { // > 100%: 101%..350% (including occasional .5%)
      if (rng.next() < 0.75) { n = rng.int(101, 350); d = 100; }
      else { n = rng.int(101, 250) * 10 + 5; d = 1000; }
    }
    const q = new Q(n, d);
    return { q, ds: decStr(q), ps: pctStr(q), id: `${tag}:${q}` };
  };
  const pool2a = ctx.gen(6, (rng, idx) => mkL2Val(rng, idx, "ns1b2a"), x => x.id);
  const pool2b = ctx.gen(6, (rng, idx) => mkL2Val(rng, idx, "ns1b2b"), x => x.id);
  const it2 = [
    ...pool2a.map(x => ({ q: `Write ${x.ds} as a percent`, a: x.ps, note: `${x.ds} × 100 = ${x.ps}`, d: x.ds, p: x.ps })),
    ...pool2b.map(x => ({ q: `Write ${x.ps} as a decimal`, a: x.ds, note: `${x.ps} ÷ 100 = ${x.ds}`, d: x.ds, p: x.ps }))
  ];
  recItems(ctx, 2, it2);
  const s2 = sheet(ctx, 2, t, "Thousandths, under 1%, and over 100%", "Convert each decimal to a percent or each percent to a decimal. Watch the decimal place carefully!",
    k => part("Part A", "", "Write each decimal as a percent.") +
      g2(it2.slice(0, 6).map((it, i) => eqrow(i + 1, `${D(it.d)}${EQ}${blank(k, it.p, "s")}`, k, it.note))) +
      part("Part B", "margin-top:10pt", "Write each percent as a decimal.") +
      g2(it2.slice(6).map((it, i) => eqrow(i + 7, `${D(it.p)}${EQ}${blank(k, it.d, "s")}`, k, it.note))),
    [exParts([["Thousandths:", "0.125 = <b>12.5%</b>"], ["Under 1%:", "0.5% = <b>0.005</b>"], ["Over 100%:", "1.4 = <b>140%</b>"]]), "0.125 = 12.5%; 0.5% = 0.005; 1.4 = 140%."]);

  // L3: Dynamic number lines, parametric error analysis, table, and rate word problems
  const N = namer(ctx);
  const errPairs = ctx.gen(2, (rng, idx) => {
    const kind = (idx * 3 + rng.int(0, 2)) % 6;
    if (kind === 0) {
      const d = rng.int(1, 9);
      return { w: `0.0${d}`, wrong: `${d * 10}%`, right: `${d}%`, why: `0.0${d} × 100 = ${d}%, not ${d * 10}% (0.${d} is ${d * 10}%).`, id: `ns1b3e:0:${d}` };
    }
    if (kind === 1) {
      const d = rng.int(1, 9);
      return { w: `0.00${d}`, wrong: `${d}%`, right: `0.${d}%`, why: `0.00${d} × 100 = 0.${d}%, not ${d}%.`, id: `ns1b3e:1:${d}` };
    }
    if (kind === 2) {
      const w = rng.int(1, 3), d = rng.int(1, 9);
      return { w: `${w}.${d}`, wrong: `${w}${d}%`, right: `${w}${d}0%`, why: `${w}.${d} × 100 = ${w}${d}0%, not ${w}${d}%.`, id: `ns1b3e:2:${w}.${d}` };
    }
    if (kind === 3) {
      const d = rng.int(1, 9);
      return { w: `${d}%`, wrong: `0.${d}`, right: `0.0${d}`, why: `${d} ÷ 100 = 0.0${d}, not 0.${d} (0.${d} is ${d * 10}%).`, id: `ns1b3e:3:${d}` };
    }
    if (kind === 4) {
      const d = rng.int(1, 9);
      return { w: `0.${d}%`, wrong: `0.0${d}`, right: `0.00${d}`, why: `0.${d} ÷ 100 = 0.00${d}, not 0.0${d}.`, id: `ns1b3e:4:${d}` };
    }
    const p = rng.int(105, 295);
    if (p % 10 === 0) return null;
    const right = decStr(new Q(p, 100)), wrong = decStr(new Q(p, 10));
    return { w: `${p}%`, wrong, right, why: `${p} ÷ 100 = ${right}, not ${wrong}.`, id: `ns1b3e:5:${p}` };
  }, x => x.id);

  const nlItems = ctx.gen(2, (rng, idx) => {
    const mode = rng.pick([0, 1, 2]);
    if (mode === 0) { // 0 to 1, 10 ticks
      const pos = rng.int(1, 9);
      const q = new Q(pos, 10);
      return { ticks: 10, pos, decBelow: { 0: "0", 5: "0.5", 10: "1" }, pctBelow: { 0: "0%", 5: "50%", 10: "100%" }, ds: decStr(q), ps: pctStr(q), id: `ns1b3n:${idx}:10:${pos}` };
    }
    if (mode === 1) { // 0 to 1, 20 ticks (0.05 increments)
      const pos = rng.pick([1, 3, 5, 7, 9, 11, 13, 15, 17, 19]);
      const q = new Q(pos, 20);
      return { ticks: 20, pos, decBelow: { 0: "0", 10: "0.5", 20: "1" }, pctBelow: { 0: "0%", 10: "50%", 20: "100%" }, ds: decStr(q), ps: pctStr(q), id: `ns1b3n:${idx}:20:${pos}` };
    }
    // 0 to 2, 10 ticks (0.2 increments)
    const pos = rng.pick([1, 2, 3, 4, 6, 7, 8, 9]);
    const q = new Q(pos * 2, 10);
    return { ticks: 10, pos, decBelow: { 0: "0", 5: "1", 10: "2" }, pctBelow: { 0: "0%", 5: "100%", 10: "200%" }, ds: decStr(q), ps: pctStr(q), id: `ns1b3n:${idx}:2:${pos}` };
  }, x => x.id);

  const tblP = ctx.gen(3, (rng, idx) => mkL2Val(rng, idx, "ns1b3t"), x => x.id);

  const rateProb = ctx.gen(1, rng => {
    const who = N();
    const kind = rng.int(0, 5);
    if (kind === 0) {
      const p10 = rng.int(35, 98); // 3.5%..9.8%
      const q = new Q(p10, 1000);
      return { txt: `Sales tax in a Virginia town is <b>${pctStr(q)}</b>. <b>Write this tax rate as a decimal.</b>`, ans: decStr(q), steps: `${pctStr(q)} ÷ 100 = ${decStr(q)}`, id: `ns1b3r:tax:${p10}` };
    }
    if (kind === 1) {
      const p10 = rng.int(12, 85); // 1.2%..8.5%
      const q = new Q(p10, 1000);
      return { txt: `${who}'s savings account earns <b>${pctStr(q)}</b> annual interest. <b>Write this rate as a decimal.</b>`, ans: decStr(q), steps: `${pctStr(q)} ÷ 100 = ${decStr(q)}`, id: `ns1b3r:int:${p10}` };
    }
    if (kind === 2) {
      const n = rng.int(155, 425); // batting average 0.155..0.425
      const q = new Q(n, 1000);
      return { txt: `${who} has a batting average of <b>${decStr(q)}</b>. <b>Write this decimal as a percent.</b>`, ans: pctStr(q), steps: `${decStr(q)} × 100 = ${pctStr(q)}`, id: `ns1b3r:bat:${n}` };
    }
    if (kind === 3) {
      const p10 = rng.int(115, 245); // 11.5%..24.5%
      const q = new Q(p10, 1000);
      return { txt: `A store offers a <b>${pctStr(q)}</b> seasonal discount. <b>Write this percent as a decimal.</b>`, ans: decStr(q), steps: `${pctStr(q)} ÷ 100 = ${decStr(q)}`, id: `ns1b3r:disc:${p10}` };
    }
    if (kind === 4) {
      const n = rng.int(105, 245); // 1.05..2.45 growth factor
      const q = new Q(n, 100);
      return { txt: `A plant grew to <b>${decStr(q)}</b> times its original height. <b>What percent of its original height is that?</b>`, ans: pctStr(q), steps: `${decStr(q)} × 100 = ${pctStr(q)}`, id: `ns1b3r:grow:${n}` };
    }
    const d = rng.int(2, 9);
    const q = new Q(d, 1000);
    return { txt: `A water sample contains <b>${decStr(q)}</b> salt by weight. <b>Write this decimal as a percent.</b>`, ans: pctStr(q), steps: `${decStr(q)} × 100 = ${pctStr(q)}`, id: `ns1b3r:salt:${d}` };
  }, x => x.id)[0];

  const errN1 = N(), errN2 = N();
  const it3 = [
    { q: `Write ${nlItems[0].ds} as a percent using the number line.`, a: nlItems[0].ps, note: `${nlItems[0].ds} = ${nlItems[0].ps}`,
      html: k => `<div class="stack"><div>Point <b>A</b> is at <b>${nlItems[0].ds}</b>. Write its percent.</div><div class="svgwrap">${numberLine({ ticks: nlItems[0].ticks, below: nlItems[0].decBelow, points: { [nlItems[0].pos]: "A" }, width: 240, height: 50 })}</div><div class="row"><span>A =</span>${blank(k, nlItems[0].ps, "s")}</div></div>` },
    { q: `${errN1} says ${errPairs[0].w} = ${errPairs[0].wrong}. Correct? Fix if wrong.`, a: `No; ${errPairs[0].right}`, note: errPairs[0].why,
      html: k => cellbox(k, `${errN1} wrote <b>${errPairs[0].w} = ${errPairs[0].wrong}</b>. Is that right? If not, write the correct value.`, `<div class="row">${words(k, ["Yes", "No"], 1)}<span>Correct:</span>${blank(k, errPairs[0].right, "s")}</div>`, wline(k), errPairs[0].why) },
    { q: `Fill the missing decimals and percents in the table: ${tblP.map(x => x.ds).join(", ")}`, a: tblP.map(x => `${x.ds} = ${x.ps}`).join("; "), note: "×100 or ÷100",
      html: k => `<div class="stack"><div>Complete the equivalence table.</div><table class="rtbl"><tr><th>Decimal</th><th>Percent</th></tr>${tblP.map((x, i) => i % 2 === 0 ? `<tr><td>${x.ds}</td><td>${blank(k, x.ps, "xs")}</td></tr>` : `<tr><td>${blank(k, x.ds, "xs")}</td><td>${x.ps}</td></tr>`).join("")}</table></div>` },
    { q: htmlText(rateProb.txt), a: rateProb.ans, note: rateProb.steps,
      html: k => wpBody(k, { text: rateProb.txt, ans: rateProb.ans, steps: rateProb.steps }) },
    { q: `${errN2} says ${errPairs[1].w} = ${errPairs[1].wrong}. Correct? Fix if wrong.`, a: `No; ${errPairs[1].right}`, note: errPairs[1].why,
      html: k => cellbox(k, `${errN2} wrote <b>${errPairs[1].w} = ${errPairs[1].wrong}</b>. Is that right? Explain.`, `<div class="row">${words(k, ["Yes", "No"], 1)}<span>Correct:</span>${blank(k, errPairs[1].right, "s")}</div>`, wline(k), errPairs[1].why) },
    { q: `Point B is at ${nlItems[1].ps} on the number line. Write its decimal.`, a: nlItems[1].ds, note: `${nlItems[1].ps} = ${nlItems[1].ds}`,
      html: k => `<div class="stack"><div>Point <b>B</b> is at <b>${nlItems[1].ps}</b>. Write its decimal.</div><div class="svgwrap">${numberLine({ ticks: nlItems[1].ticks, below: nlItems[1].pctBelow, points: { [nlItems[1].pos]: "B" }, width: 240, height: 50 })}</div><div class="row"><span>B =</span>${blank(k, nlItems[1].ds, "s")}</div></div>` }
  ];
  recItems(ctx, 3, it3, true);
  const s3 = sheet(ctx, 3, t, "Number lines and reasoning", "Read each box carefully. Use place value to move between decimals and percents.",
    k => wpCells(lettered(it3.map(it => it.html(k))), ROWS3),
    [`<span>Moving the decimal 2 places right multiplies by 100: <b>0.08 = 8%</b>, <b>0.008 = 0.8%</b>.</span>`, "0.08 = 8%, 0.008 = 0.8%."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "6.NS.1.b", strand: "NS", title: "Decimals and Percents", levels: ["Tenths and hundredths", "Thousandths, under 1%, and over 100%", "Number lines and reasoning"], build: buildNS1b });

// ---------------------------------------------------------------- 6.NS.1.c  Fractions & Mixed Numbers <-> Percents
function buildNS1c(ctx) {
  const t = "Fractions and Percents";
  // L1: Factors of 100 (2, 4, 5, 10, 20, 25, 50, 100)
  const f1a = ctx.gen(6, rng => {
    const fr = pickReducedFrac(rng, NS1_DENS_100, 0);
    return { fr, id: `ns1c1a:${T(fr)}` };
  }, x => x.id);
  const p1b = ctx.gen(6, rng => rng.int(2, 98), p => `ns1c1b:${p}`);
  const it1 = [
    ...f1a.map(({ fr }) => ({ q: `Write ${T(fr)} as a percent`, a: pctStr(V(fr)), note: `${T(fr)} = ${V(fr).mul(100)}/100 = ${pctStr(V(fr))}`, fr })),
    ...p1b.map(p => { const q = new Q(p, 100); return { q: `Write ${p}% as a fraction in simplest form`, a: textVal(q), note: `${p}/100 = ${textVal(q)}`, p, q }; })
  ];
  recItems(ctx, 1, it1);
  const s1 = sheet(ctx, 1, t, "Factors of 100", "Write each fraction as a percent (Part A) and each percent as a fraction in simplest form (Part B).",
    k => part("Part A", "", "Write each fraction as a percent.") +
      g2(it1.slice(0, 6).map((it, i) => eqrow(i + 1, `${H(it.fr)}${EQ}${blank(k, it.a, "s")}`, k, it.note))) +
      part("Part B", "margin-top:10pt", "Write each percent as a fraction in simplest form.") +
      g2(it1.slice(6).map((it, i) => eqrow(i + 7, `${D(`${it.p}%`)}${EQ}${blank(k, valHtml(it.q), "s")}`, k, it.note))),
    [exParts([["Fraction → Percent:", `${frac(3, 5)} = ${frac(60, 100)} = <b>60%</b>`], ["Percent → Fraction:", `35% = ${frac(35, 100)} = <b>${frac(7, 20)}</b>`]]), "3/5 = 60%; 35% = 7/20."]);

  // L2: Eighths, sixteenths, fortieths, improper fractions & mixed numbers <-> percents (0.5%..250%)
  const f2a = ctx.gen(6, (rng, idx) => {
    const mode = idx % 3;
    if (mode === 0) { // eighths, sixteenths, fortieths
      const d = rng.pick([8, 16, 40]);
      const nums = range(1, d - 1).filter(n => gcd(n, d) === 1);
      const n = rng.pick(nums);
      const fr = [0, n, d];
      return { fr, imp: false, id: `ns1c2a:p:${T(fr)}` };
    }
    if (mode === 1) { // mixed number
      const d = rng.pick([2, 4, 5, 8, 10, 20, 25]);
      const nums = range(1, d - 1).filter(n => gcd(n, d) === 1);
      const w = rng.int(1, 2), n = rng.pick(nums);
      const fr = [w, n, d];
      return { fr, imp: false, id: `ns1c2a:m:${T(fr)}` };
    }
    // improper fraction
    const d = rng.pick([2, 4, 5, 8, 10, 20, 25]);
    const nums = range(d + 1, Math.min(3 * d - 1, Math.floor(2.5 * d))).filter(n => gcd(n, d) === 1);
    if (!nums.length) return null;
    const n = rng.pick(nums);
    const fr = [0, n, d];
    return { fr, imp: true, id: `ns1c2a:i:${n}/${d}` };
  }, x => x.id);

  const p2b = ctx.gen(6, (rng, idx) => {
    if (idx % 2 === 0) { // >100% integer percents 102%..250%
      const p = rng.int(102, 250);
      const q = new Q(p, 100);
      if (q.d > 50) return null;
      return { pTxt: `${p}%`, q, id: `ns1c2b:o:${p}` };
    }
    // fractional percents (.5% or .25% or .75%) from 0.5%..237.5%
    const k = rng.pick([1, 2, 3, 5, 7, 9, 11, 13, 15, 17, 19, 21, 23, 25, 27, 29, 31, 33, 35, 37, 39, 45, 55, 65, 75, 85, 95, 105, 115, 125, 135, 145, 155, 165, 175, 185, 195, 212.5, 237.5]);
    const isHalf = rng.next() < 0.75;
    let q;
    if (isHalf) {
      const m = rng.int(0, 48); // 0.5%, 2.5%, 7.5%, ... up to 242.5%
      const p10 = m === 0 ? 5 : (m * 50 + (rng.next() < 0.5 ? 25 : 5));
      if (p10 > 2500) return null;
      q = new Q(p10, 1000);
      if (q.d > 200) return null;
      return { pTxt: pctStr(q), q, id: `ns1c2b:f:${q}` };
    }
    const n = rng.pick([1, 3, 5, 7, 9, 11, 13, 15, 17, 19, 21, 23]);
    q = new Q(n, 16);
    return { pTxt: pctStr(q), q, id: `ns1c2b:s:${q}` };
  }, x => x.id);

  const it2 = [
    ...f2a.map(({ fr }) => {
      const q = V(fr);
      return { q: `Write ${T(fr)} as a percent`, a: pctStr(q), note: `${T(fr)} = ${decStr(q)} = ${pctStr(q)}`, fr };
    }),
    ...p2b.map(({ pTxt, q }) => ({ q: `Write ${pTxt} as a fraction or mixed number in simplest form`, a: textVal(q), note: `${pTxt} = ${textVal(q)}`, pTxt, q }))
  ];
  recItems(ctx, 2, it2);
  const s2 = sheet(ctx, 2, t, "Eighths, improper fractions, and mixed numbers", "Convert fractions and mixed numbers to percents, and write percents in simplest form.",
    k => part("Part A", "", "Write each fraction or mixed number as a percent.") +
      g2(it2.slice(0, 6).map((it, i) => eqrow(i + 1, `${H(it.fr)}${EQ}${blank(k, it.a, "s")}`, k, it.note))) +
      part("Part B", "margin-top:10pt", "Write each percent as a fraction or mixed number in simplest form.") +
      g2(it2.slice(6).map((it, i) => eqrow(i + 7, `${D(it.pTxt)}${EQ}${blank(k, valHtml(it.q), "s")}`, k, it.note))),
    [exParts([["Eighths:", `${frac(3, 8)} = 0.375 = <b>37.5%</b>`], ["Over 100%:", `150% = <b>1${frac(1, 2)}</b>`]]), "3/8 = 37.5%; 150% = 1 1/2."]);

  // L3: Parametric contextual word problems, dynamic bar model, dynamic repeating fractions
  const N = namer(ctx);
  const ctxProbs = ctx.gen(4, (rng, idx) => {
    const who = N();
    const dPool = [4, 5, 8, 10, 12, 16, 20, 25, 40, 50];
    const over = idx === 3 && rng.next() < 0.65;
    let den, num, f;
    if (over) {
      den = rng.pick([4, 5, 8, 10, 20, 25]);
      num = rng.int(den + 1, Math.floor(den * 1.8));
      f = new Q(num, den);
    } else {
      den = rng.pick(dPool);
      num = rng.int(1, den - 1);
      f = new Q(num, den);
      if (!terminates(f)) return null; // keep word problems exact terminating percents
    }
    const ps = pctStr(f);
    const overTpls = [
      { s: `A recipe calls for ${den} cups of flour, and ${who} used ${num} cups.`, ask: "What percent of the recipe amount was used?" },
      { s: `${who} set a goal to read ${den} chapters and read ${num} chapters.`, ask: "What percent of the reading goal did they reach?" },
      { s: `A garden bed planned for ${den} tomato plants ended up holding ${num} plants.`, ask: "What percent of the planned number was planted?" },
      { s: `${who}'s goal was to walk ${den} miles, and ${who} walked ${num} miles.`, ask: "What percent of the goal did they walk?" }
    ];
    const propTpls = [
      { s: `${who} made ${num} out of ${den} free throws at practice.`, ask: "What percent of the free throws did they make?" },
      { s: `${who} answered ${num} out of ${den} quiz questions correctly.`, ask: "What percent of the questions were correct?" },
      { s: `In a bag of ${den} marbles, ${num} are blue.`, ask: "What percent of the marbles are blue?" },
      { s: `${who} hiked ${num} out of ${den} miles of a trail before lunch.`, ask: "What percent of the trail did they hike?" },
      { s: `Out of ${den} sixth graders surveyed, ${num} play a musical instrument.`, ask: "What percent play an instrument?" },
      { s: `${who} finished ${num} out of ${den} math problems before dinner.`, ask: "What percent of the assignment is finished?" },
      { s: `A pitcher threw ${num} strikes out of ${den} pitches.`, ask: "What percent of the pitches were strikes?" },
      { s: `${num} out of ${den} seeds in ${who}'s tray sprouted.`, ask: "What percent of the seeds sprouted?" }
    ];
    const ch = rng.pick(over ? overTpls : propTpls);
    return { txt: ch.s, ask: ch.ask, f, ps, num, den, id: `ns1c3p:${over ? "o" : "p"}:${num}/${den}:${ch.ask.slice(0, 12)}` };
  }, x => x.id);

  const barP = ctx.gen(1, rng => {
    const d = rng.pick([4, 5, 8, 10, 16, 20]);
    const n = rng.int(1, d - 1);
    const q = new Q(n, d);
    return { n, d, q, ps: pctStr(q), id: `ns1c3b:${n}/${d}` };
  }, x => x.id)[0];

  const repF = ctx.gen(1, rng => {
    const d = rng.pick(NS1_DENS_REP);
    const nums = range(1, Math.min(2 * d - 1, d + 4)).filter(n => gcd(n, d) === 1 && !terminates(new Q(n, d)));
    if (!nums.length) return null;
    const n = rng.pick(nums);
    const q = new Q(n, d);
    return { n, d, q, ps: pctStr(q), rd: repDec(q), id: `ns1c3r:${n}/${d}` };
  }, x => x.id)[0];

  const it3 = [
    ...ctxProbs.map(cp => ({
      q: `${cp.txt} ${cp.ask}`, a: cp.ps, note: `${cp.num}/${cp.den} = ${cp.ps}`,
      html: k => wpBody(k, { text: `${cp.txt} <b>${cp.ask}</b>`, ans: cp.ps, steps: `${frac(cp.num, cp.den)} = ${valHtml(cp.f)} = ${cp.ps}` })
    })),
    { q: `A bar has ${barP.n} of ${barP.d} equal parts shaded. Write as a fraction (simplest form) and a percent.`, a: `${textVal(barP.q)} and ${barP.ps}`, note: `${barP.n}/${barP.d} = ${textVal(barP.q)} = ${barP.ps}`,
      html: k => `<div class="stack"><div class="small">Write the shaded part as a fraction (simplest form) and a percent.</div><div class="svgwrap">${barModel(barP.n, barP.d, 190, 22, 1)}</div><div class="row"><span>Fraction:</span>${blank(k, valHtml(barP.q), "xs")}<span>Percent:</span>${blank(k, barP.ps, "xs")}</div></div>` },
    { q: `Write ${repF.n}/${repF.d} as a percent rounded to the nearest tenth of a percent.`, a: repF.ps, note: `${repF.n} ÷ ${repF.d} = ${repF.rd} ≈ ${repF.ps}`,
      html: k => wpBody(k, { text: `Write <b>${frac(repF.n, repF.d)}</b> as a percent, rounded to the nearest tenth of a percent.`, ans: repF.ps, steps: `${repF.n} ÷ ${repF.d} = ${repF.rd} ≈ ${repF.ps}` }) }
  ];
  recItems(ctx, 3, it3, true);
  const s3 = sheet(ctx, 3, t, "Models and word problems", "Solve each problem. Express fractions in simplest form and round repeating percents to the nearest tenth.",
    k => wpCells(lettered(it3.map(it => it.html(k))), ROWS3),
    [`<span>9 out of 12 = ${frac(9, 12)} = ${frac(3, 4)} = <b>75%</b>. &nbsp; ${frac(1, 3)} = 0.333… ≈ <b>33.3%</b>.</span>`, "9/12 = 75%; 1/3 ≈ 33.3%."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "6.NS.1.c", strand: "NS", title: "Fractions and Percents", levels: ["Factors of 100", "Eighths, improper fractions, and mixed numbers", "Models and word problems"], build: buildNS1c });

// ---------------------------------------------------------------- 6.NS.1.d  All-three FDP equivalencies
function buildNS1d(ctx) {
  const t = "Fractions, Decimals, and Percents";
  const fdpRow = (fr, given, k) => {
    const q = V(fr), fs = valHtml(q), ds = decStr(q), ps = pctStr(q);
    return `<tr><td>${given === 0 ? fs : blank(k, fs, "xs")}</td><td>${given === 1 ? ds : blank(k, ds, "xs")}</td><td>${given === 2 ? ps : blank(k, ps, "xs")}</td></tr>`;
  };

  // L1: Table of 8 benchmark values from factors of 100 (2,4,5,10,20,25,50,100)
  const g1 = ctx.rng.shuffle([0, 1, 2, 0, 1, 2, 0, 1]);
  const p1 = ctx.gen(8, (rng, idx) => {
    const fr = pickReducedFrac(rng, NS1_DENS_100, 0);
    return { fr, given: g1[idx], id: `ns1d1:${T(fr)}:${g1[idx]}` };
  }, x => x.id);
  const it1 = p1.map(({ fr, given }) => {
    const q = V(fr);
    return { q: `Complete row (${["fraction", "decimal", "percent"][given]} given): ${[T(fr), decStr(q), pctStr(q)][given]}`, a: `${textVal(q)} | ${decStr(q)} | ${pctStr(q)}`, note: "" };
  });
  recItems(ctx, 1, it1);
  const s1 = sheet(ctx, 1, t, "Complete the equivalence chart", "Fill in the missing fraction (simplest form), decimal, or percent in each row.",
    k => `<table class="tbl" style="width:100%;margin-top:4pt"><tr><th>Fraction (simplest form)</th><th>Decimal</th><th>Percent</th></tr>${p1.map(({ fr, given }) => fdpRow(fr, given, k)).join("")}</table>`,
    [`<span>${frac(1, 4)} = 0.25 = <b>25%</b> &nbsp;|&nbsp; ${frac(3, 5)} = 0.6 = <b>60%</b></span>`, "1/4 = 0.25 = 25%; 3/5 = 0.6 = 60%."]);

  // L2: Eighths, sixteenths, fortieths, mixed numbers, and <1% values
  const g2 = ctx.rng.shuffle([0, 1, 2, 0, 1, 2, 1, 2]);
  const p2 = ctx.gen(8, (rng, idx) => {
    const mode = idx % 4;
    let fr;
    if (mode === 0) fr = pickReducedFrac(rng, [8, 16, 40], 0);
    else if (mode === 1) fr = pickReducedFrac(rng, [2, 4, 5, 8, 10, 20, 25], 2);
    else if (mode === 2) {
      const d = rng.pick([2, 4, 5, 8, 10, 20, 25]);
      const nums = range(1, d - 1).filter(n => gcd(n, d) === 1);
      fr = [rng.int(1, 2), rng.pick(nums), d];
    } else {
      const pair = rng.pick([[1, 200], [1, 250], [1, 400], [3, 400], [1, 500], [3, 500], [7, 1000], [9, 1000]]);
      fr = [0, pair[0], pair[1]];
    }
    return { fr, given: g2[idx], id: `ns1d2:${T(fr)}:${g2[idx]}` };
  }, x => x.id);
  const it2 = p2.map(({ fr, given }) => {
    const q = V(fr);
    return { q: `Complete row (${["fraction/mixed", "decimal", "percent"][given]} given): ${[T(fr), decStr(q), pctStr(q)][given]}`, a: `${textVal(q)} | ${decStr(q)} | ${pctStr(q)}`, note: "" };
  });
  recItems(ctx, 2, it2);
  const s2 = sheet(ctx, 2, t, "Eighths and mixed numbers", "Fill in each missing equivalent form. Write fractions and mixed numbers in simplest form.",
    k => `<table class="tbl" style="width:100%;margin-top:4pt"><tr><th>Fraction / Mixed Number</th><th>Decimal</th><th>Percent</th></tr>${p2.map(({ fr, given }) => fdpRow(fr, given, k)).join("")}</table>`,
    [`<span>1${frac(1, 4)} = 1.25 = <b>125%</b> &nbsp;|&nbsp; ${frac(5, 8)} = 0.625 = <b>62.5%</b></span>`, "1 1/4 = 1.25 = 125%; 5/8 = 0.625 = 62.5%."]);

  // L3: Parametric "Which one does NOT belong?" across varied fractions, decimals, percents
  const sets3 = ctx.gen(6, (rng, idx) => {
    const useMixed = idx % 3 === 2;
    const d = useMixed ? rng.pick([2, 4, 5, 8, 10, 20]) : rng.pick([4, 5, 8, 10, 16, 20, 25, 40, 50]);
    const nums = range(1, d - 1).filter(n => gcd(n, d) === 1);
    const n = rng.pick(nums);
    const w = useMixed ? rng.int(1, 2) : 0;
    const fr = [w, n, d];
    const q = V(fr);
    const ds = decStr(q), ps = pctStr(q);
    const eqForms = (useMixed && rng.next() < 0.45)
      ? [H(fr), impHtml(q), ds]
      : [H(fr), ds, ps];

    // Pick a plausible non-equivalent distractor
    let badHtml, badTxt, badQ, why;
    const dk = rng.int(0, 3);
    if (dk === 0) { // decimal-shift percent mistake
      const shiftUp = q.lt(new Q(1, 10));
      badQ = shiftUp ? q.mul(10) : q.div(10);
      if (badQ.eq(q)) return null;
      badTxt = pctStr(badQ);
      badHtml = badTxt;
      why = `${badTxt} equals ${decStr(badQ)}, while the other three equal ${ds} (${ps}).`;
    } else if (dk === 1 && !useMixed && n < 10 && d < 10) { // 0.nd concatenation mistake (e.g. 3/4 -> 0.34)
      const val = n * 10 + d;
      badQ = new Q(val, 100);
      if (badQ.eq(q)) return null;
      badTxt = decStr(badQ);
      badHtml = badTxt;
      why = `${badTxt} is ${pctStr(badQ)}, while the others equal ${ps}.`;
    } else if (dk === 2) { // nearby/inverted fraction
      const altFr = useMixed ? [w, d - n, d] : (n + 1 < d ? [0, n + 1, d] : [0, n, d + 1]);
      badQ = V(altFr);
      if (badQ.eq(q)) return null;
      badHtml = H(altFr);
      badTxt = T(altFr);
      why = `${badTxt} ≈ ${pctStr(badQ)}, while the other three equal ${ps}.`;
    } else { // shifted decimal
      const badP = q.mul(100).num();
      const delta = rng.pick([-10, -5, 5, 10]);
      const cand = Math.round(badP) + delta;
      if (cand <= 0) return null;
      badQ = new Q(cand, 100);
      if (badQ.eq(q)) return null;
      badTxt = decStr(badQ);
      badHtml = badTxt;
      why = `${badTxt} is ${pctStr(badQ)}, while the other three equal ${ps}.`;
    }
    const forms = [...eqForms, badHtml];
    return { base: T(fr), forms, odd: 3, why, badTxt, id: `ns1d3:${T(fr)}:${badTxt}` };
  }, x => x.id);

  const it3 = sets3.map(s => {
    const idx = ctx.rng.shuffle([0, 1, 2, 3]);
    const opts = idx.map(i => s.forms[i]), oddPos = idx.indexOf(s.odd);
    return {
      q: `Which value is NOT equivalent to the others? ${opts.map(htmlText).join(", ")}`,
      a: htmlText(s.forms[s.odd]), note: s.why,
      html: k => cellbox(k, `Circle the value that is <b>NOT equivalent</b> to the other three. Explain.`, `<div class="mc1">${choices(k, opts, oddPos, "")}</div>`, wline(k), s.why)
    };
  });
  recItems(ctx, 3, it3, true);
  const s3 = sheet(ctx, 3, t, "Find the mismatch and justify", "In each box, three values are equivalent and one is different. Circle the one that does NOT belong and explain why.",
    k => wpCells(lettered(it3.map(it => it.html(k))), ROWS3),
    [`<span>${frac(1, 5)}, 0.2, 20%, <b>2%</b> → 2% does not belong because 2% = 0.02, while the others equal 0.20.</span>`, "2% = 0.02, while 1/5 = 0.2 = 20%."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "6.NS.1.d", strand: "NS", title: "Fractions, Decimals, and Percents", levels: ["Complete the equivalence chart", "Eighths and mixed numbers", "Find the mismatch and justify"], build: buildNS1d });

// ---------------------------------------------------------------- 6.NS.1.e  Compare and order up to 4 positive rationals
function buildNS1e(ctx) {
  const t = "Compare and Order Rational Numbers";
  const formsOf = fmtRationalForm;

  // L1: Parametric comparison pairs (<, >, =)
  let eqCount = 0;
  const pairs1 = ctx.gen(10, (rng, idx) => {
    const wantEq = (idx === 2 || idx === 7) && eqCount < 2;
    const useMixed = idx >= 7;
    const dPool = wantEq ? NS1_DENS_TERM.filter(x => x <= 50) : NS1_DENS_ALL.filter(x => x <= 50);
    const frA = pickReducedFrac(rng, dPool, useMixed ? 1 : 0);
    const qA = V(frA);
    let A, B;
    if (wantEq) {
      const k1 = rng.pick(["f", "d", "p"]);
      const k2 = rng.pick(["f", "d", "p"].filter(x => x !== k1));
      A = formsOf(frA, k1);
      B = formsOf(frA, k2);
      eqCount++;
    } else {
      const pPct = Math.round(qA.num() * 100);
      const offset = rng.pick([-12, -9, -7, -5, -4, -3, -2, 2, 3, 4, 5, 7, 9, 12]);
      const candP = pPct + offset;
      if (candP <= 1 || candP > 220) return null;
      const qB = new Q(candP, 100);
      if (Math.abs(qA.num() - qB.num()) < 0.012) return null;
      const bKind = rng.pick(["d", "p"]);
      const bObj = { q: qB, h: D(bKind === "d" ? decStr(qB) : pctStr(qB)), txt: bKind === "d" ? decStr(qB) : pctStr(qB) };
      const aObj = formsOf(frA, "f");
      if (rng.next() < 0.5) { A = aObj; B = bObj; } else { A = bObj; B = aObj; }
    }
    const c = A.q.cmp(B.q), sym = c < 0 ? "<" : c > 0 ? ">" : "=";
    return { A, B, sym, id: `ns1e1:${A.txt}:${B.txt}` };
  }, x => x.id);
  const it1 = pairs1.map(({ A, B, sym }) => ({
    q: `Compare ${A.txt} and ${B.txt}`, a: sym, note: `${pctStr(A.q)} ${sym} ${pctStr(B.q)}`, A, B, sym
  }));
  recItems(ctx, 1, it1);
  const s1 = sheet(ctx, 1, t, "Compare pairs", "Convert both numbers to the same form (such as decimals or percents), then write <, >, or = in each circle.",
    k => g2(it1.map((it, i) => eqrow(i + 1, `<span class="cmpi">${it.A.h}${cmpbox(k, it.sym)}${it.B.h}</span>`, k, it.note))),
    [`<span>${frac(3, 8)} and 40%: ${frac(3, 8)} = 37.5%, so ${frac(3, 8)} <b>&lt;</b> 40%.</span>`, "3/8 = 37.5% < 40%."]);

  // L2: Parametric 4-value distinct mixed FDP sets (PRESERVES .fi-ord-group / .fi-chip / .fi-drop markup!)
  const it2 = ctx.gen(4, (rng, idx) => {
    const asc = idx % 2 === 0;
    const useOver = idx === 3 && rng.next() < 0.65;
    const lo = useOver ? 1.05 : rng.pick([0.08, 0.2, 0.35, 0.5]);
    const hi = useOver ? 1.95 : Math.min(0.96, lo + 0.48);
    const frDens = [2, 3, 4, 5, 6, 8, 10, 12, 20, 25];
    const picked = [];
    const formats = rng.shuffle(["f", "f", "d", "p"]);
    for (let j = 0; j < 4; j++) {
      let obj = null;
      for (let t0 = 0; t0 < 40; t0++) {
        let cand;
        if (formats[j] === "f") {
          const fr = pickReducedFrac(rng, frDens, useOver ? 1 : 0);
          if (useOver && fr[0] === 0) fr[0] = 1;
          cand = formsOf(fr, "f");
        } else if (formats[j] === "d") {
          const v = rng.int(Math.round(lo * 100), Math.round(hi * 100));
          const q = rng.next() < 0.25 ? new Q(v * 10 + 5, 1000) : new Q(v, 100);
          cand = { q, h: D(decStr(q)), txt: decStr(q), kind: "d" };
        } else {
          const v = rng.int(Math.round(lo * 100), Math.round(hi * 100));
          const q = new Q(v, 100);
          cand = { q, h: D(pctStr(q)), txt: pctStr(q), kind: "p" };
        }
        if (cand.q.num() < lo || cand.q.num() > hi) continue;
        if (picked.some(x => Math.abs(x.q.num() - cand.q.num()) < 0.02)) continue;
        obj = cand; break;
      }
      if (!obj) return null;
      picked.push(obj);
    }
    const objs = rng.shuffle(picked);
    const sorted = objs.slice().sort((a, b) => asc ? a.q.cmp(b.q) : b.q.cmp(a.q));
    need(sorted.every((x, i) => i === 0 || !x.q.eq(sorted[i - 1].q)), "distinct values");
    const dirTxt = asc ? "least to greatest" : "greatest to least";
    return {
      q: `Order from ${dirTxt}: ${objs.map(o => o.txt).join(", ")}`,
      a: sorted.map(o => o.txt).join(", "),
      note: sorted.map(o => pctStr(o.q)).join(asc ? " < " : " > "),
      objs, sorted, asc, dirTxt,
      id: `ns1e2:${asc ? "a" : "d"}:${sorted.map(o => o.txt).join("|")}`
    };
  }, x => x.id);
  recItems(ctx, 2, it2);
  const s2 = sheet(ctx, 2, t, "Order sets of four", "Drag (or click) each number into the slots in the order shown (least to greatest or greatest to least). Convert to decimals or percents to check.",
    k => `<div class="qrows">${it2.map((it, i) => `<div${k ? "" : ` class="fi-ord-group" data-fi="order"`} style="padding:4pt 0"><div class="row"><span class="qn">${i + 1})</span><span class="tagpill">${it.dirTxt}</span><span class="set${k ? "" : " fi-ord-bank"}" style="margin-left:8pt">${it.objs.map((o, ci) => k ? o.h : `<span class="fi-chip" draggable="true" tabindex="0" role="button" data-chip-idx="${ci}" data-val="${escAttr(o.txt)}">${o.h}</span>`).join("")}</span></div><div class="ordslots" style="margin-left:28pt">${it.sorted.map((o, j) => `<div class="slot">${k ? `<span class="line"><span class="key">${o.h}</span></span>` : `<span class="line fi-drop" tabindex="0" role="button" data-slot="${j}" data-ans="${escAttr(o.txt)}" title="Drop chip here or click to place/clear"><span class="fi-val"></span></span>`}<small>${j === 0 ? (it.asc ? "least" : "greatest") : j === 3 ? (it.asc ? "greatest" : "least") : ""}</small></div>`).join("")}</div>${kstep(k, it.note)}</div>`).join("")}</div>`,
    [`<span>Least to greatest: ${frac(1, 2)}, 45%, 0.6 → 45% (0.45), ${frac(1, 2)} (0.50), 0.6 (0.60).</span>`, "45% < 1/2 < 0.6."]);

  // L3: Parametric contextual ordering stories & strictly-between reasoning
  const N = namer(ctx);
  const storyTpls = [
    { ctx: "completed their science project", unit: "most finished", over: false },
    { ctx: "made their free throws", unit: "highest accuracy", over: false },
    { ctx: "finished a reading goal", unit: "most completed", over: false },
    { ctx: "ran on a 1-mile track", unit: "farthest distance", over: false },
    { ctx: "filled a rain gauge (in inches)", unit: "most rain", over: true },
    { ctx: "saved toward a new bike", unit: "closest to the goal", over: false },
    { ctx: "painted sections of a mural", unit: "most painted", over: false },
    { ctx: "charged their tablet batteries", unit: "highest charge", over: false },
    { ctx: "reached their fundraising goal", unit: "highest percent of goal", over: true },
    { ctx: "completed a puzzle", unit: "most of the puzzle done", over: false },
    { ctx: "earned points on a math quiz", unit: "highest score", over: false },
    { ctx: "planted rows in a school garden", unit: "most planted", over: false }
  ];
  const stories = ctx.gen(4, rng => {
    const tpl = rng.pick(storyTpls);
    const dPool = [4, 5, 8, 10, 12, 20, 25];
    const fr = pickReducedFrac(rng, dPool, tpl.over ? 1 : 0);
    if (tpl.over && fr[0] === 0) fr[0] = 1;
    const basePct = Math.round(V(fr).num() * 100);
    const off1 = rng.pick([-8, -6, -4, -3, 3, 4, 6, 8]);
    const off2 = rng.pick([-9, -5, -2, 2, 5, 9].filter(x => x !== off1));
    const p1 = basePct + off1, p2 = basePct + off2;
    const minP = tpl.over ? 102 : 10, maxP = tpl.over ? 195 : 96;
    if (p1 < minP || p1 > maxP || p2 < minP || p2 > maxP) return null;
    const q1 = new Q(p1, 100), q2 = new Q(p2, 100);
    if (Math.abs(V(fr).num() - q1.num()) < 0.015 || Math.abs(V(fr).num() - q2.num()) < 0.015 || Math.abs(q1.num() - q2.num()) < 0.015) return null;
    const n1 = N(), n2 = N(), n3 = N();
    const vals = rng.shuffle([
      formsOf(fr, "f"),
      { q: q1, h: D(pctStr(q1)), txt: pctStr(q1) },
      { q: q2, h: D(decStr(q2)), txt: decStr(q2) }
    ]);
    const arr = [{ n: n1, ...vals[0] }, { n: n2, ...vals[1] }, { n: n3, ...vals[2] }];
    const best = arr.slice().sort((x, y) => y.q.cmp(x.q))[0];
    return {
      tpl, arr, best,
      id: `ns1e3s:${tpl.ctx.slice(0, 12)}:${vals.map(v => v.txt).sort().join(",")}`
    };
  }, x => x.id);

  const it3 = stories.map(({ tpl, arr, best }) => ({
    q: `${arr[0].n} (${arr[0].txt}), ${arr[1].n} (${arr[1].txt}), and ${arr[2].n} (${arr[2].txt}) ${tpl.ctx}. Who had the ${tpl.unit}?`,
    a: `${best.n} (${best.txt})`,
    note: arr.map(x => `${x.n}: ${pctStr(x.q)}`).join(", "),
    html: k => wpBody(k, { text: `Three students ${tpl.ctx}: ${arr[0].n} (${arr[0].h}), ${arr[1].n} (${arr[1].h}), and ${arr[2].n} (${arr[2].h}). <b>Who had the ${tpl.unit}? Justify.</b>`, ans: best.n, steps: arr.map(x => `${x.n} = ${pctStr(x.q)}`).join("; ") })
  }));

  const btw = ctx.gen(2, rng => {
    const frLo = pickReducedFrac(rng, [4, 5, 8, 10, 20, 25], 0);
    const qLo = V(frLo);
    const gap = rng.pick([10, 12, 15, 18, 20, 25]);
    const hiPct = Math.round(qLo.num() * 100) + gap;
    if (hiPct > 98) return null;
    const qHi = new Q(hiPct, 100);
    if (!qHi.gt(qLo.add(new Q(6, 100)))) return null;
    const loKind = rng.pick(["f", "d", "p"]);
    const hiKind = rng.pick(["d", "p"].filter(x => x !== loKind));
    const loObj = formsOf(frLo, loKind);
    const hiObj = { q: qHi, h: D(hiKind === "d" ? decStr(qHi) : pctStr(qHi)), txt: hiKind === "d" ? decStr(qHi) : pctStr(qHi) };
    const midP = Math.round((qLo.num() + qHi.num()) * 50);
    const qMid = new Q(midP, 100);
    if (!qMid.gt(qLo) || !qMid.lt(qHi)) return null;
    return {
      lo: loObj.txt, loH: loObj.h, hi: hiObj.txt, hiH: hiObj.h,
      ans: `Example: ${decStr(qMid)} (or ${pctStr(qMid)})`,
      note: `Any value between ${pctStr(qLo)} and ${pctStr(qHi)}`,
      id: `ns1e3b:${loObj.txt}:${hiObj.txt}`
    };
  }, x => x.id);
  btw.forEach(b => it3.push({
    q: `Name a fraction, decimal, or percent strictly between ${b.lo} and ${b.hi}. Explain.`,
    a: b.ans, note: b.note,
    html: k => cellbox(k, `Name a number strictly between <b>${b.loH}</b> and <b>${b.hiH}</b>. Explain how you know.`, "", `<div class="row"><span>Number:</span>${blank(k, b.ans, "m")}</div>${wline(k)}`, b.note)
  }));
  recItems(ctx, 3, it3, true);
  const s3 = sheet(ctx, 3, t, "Compare in context and justify", "Read each box. Convert to a common form to compare and justify your answer.",
    k => wpCells(lettered(it3.map(it => it.html(k))), ROWS3),
    [`<span>Compare ${frac(3, 5)}, 62%, and 0.58: convert to percents → 60%, 62%, 58%. <b>62% is greatest</b>.</span>`, "60%, 62%, 58% → 62% is greatest."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "6.NS.1.e", strand: "NS", title: "Compare and Order Rational Numbers", levels: ["Compare pairs", "Order sets of four", "Compare in context and justify"], build: buildNS1e });

// ---------------------------------------------------------------- 6.NS.1  Parent Review
function buildNS1(ctx) {
  const mk = (level) => {
    const p1 = ctx.gen(1, rng => level === 1 ? rng.int(8, 96) : (level === 2 ? rng.int(105, 195) : (rng.next() < 0.6 ? rng.int(105, 195) : rng.pick([0.2, 0.25, 0.4, 0.5, 0.75, 0.8]))), x => `ns1r_a:${level}:${x}`)[0];
    const dp = ctx.gen(1, rng => {
      if (level === 1) { const p = rng.int(3, 97); return new Q(p, 100); }
      const n = rng.next() < 0.4 ? rng.int(1, 9) : (rng.next() < 0.5 ? rng.int(105, 295) * 10 : rng.int(11, 995));
      return new Q(n, 1000);
    }, q => `ns1r_c:${level}:${q}`)[0];
    const fr1 = ctx.gen(1, rng => pickReducedFrac(rng, level === 1 ? [4, 5, 10, 20, 25, 50] : [8, 16, 20, 25, 40, 50], level === 3 ? 1 : 0), fr => `ns1r_b:${level}:${T(fr)}`)[0];
    const q1 = V(fr1);
    const pc = ctx.gen(1, rng => level === 1 ? rng.int(4, 96) : rng.int(104, 248), p => `ns1r_d:${level}:${p}`)[0];
    const qpc = new Q(pc, 100);
    const cmpObj = ctx.gen(1, rng => {
      const fr = pickReducedFrac(rng, [4, 5, 8, 10, 20, 25, 40], level === 3 ? 1 : 0);
      const qL = V(fr);
      const off = rng.pick([-8, -5, -3, 0, 3, 5, 8]);
      const rPct = Math.round(qL.num() * 100) + off;
      if (rPct <= 2 || rPct > 240) return null;
      const qR = new Q(rPct, 100);
      const rk = rng.pick(["d", "p"]);
      const rTxt = rk === "d" ? decStr(qR) : pctStr(qR);
      const c = qL.cmp(qR), sym = c < 0 ? "<" : c > 0 ? ">" : "=";
      return { fr, qL, qR, rTxt, sym, id: `ns1r_e:${level}:${T(fr)}:${rTxt}` };
    }, x => x.id)[0];
    const ordObj = ctx.gen(1, rng => {
      const asc = level !== 2;
      const fr = pickReducedFrac(rng, [2, 4, 5, 8, 10, 20, 25], level === 3 ? 1 : 0);
      const base = Math.round(V(fr).num() * 100);
      const o1 = rng.pick([-9, -6, -4, 4, 6, 9]);
      const o2 = rng.pick([-11, -5, -2, 2, 5, 11].filter(x => x !== o1));
      const pA = base + o1, pB = base + o2;
      if (pA <= 2 || pB <= 2 || pA > 220 || pB > 220) return null;
      const qA = new Q(pA, 100), qB = new Q(pB, 100);
      if (Math.abs(V(fr).num() - qA.num()) < 0.015 || Math.abs(V(fr).num() - qB.num()) < 0.015 || Math.abs(qA.num() - qB.num()) < 0.015) return null;
      const list = rng.shuffle([
        fmtRationalForm(fr, "f"),
        { q: qA, h: D(pctStr(qA)), txt: pctStr(qA) },
        { q: qB, h: D(decStr(qB)), txt: decStr(qB) }
      ]);
      const sorted = list.slice().sort((a, b) => asc ? a.q.cmp(b.q) : b.q.cmp(a.q));
      return { asc, list, sorted, id: `ns1r_f:${level}:${sorted.map(o => o.txt).join(",")}` };
    }, x => x.id)[0];

    return [
      { q: `Model shows ${p1}% shaded on 100-grid(s). What percent?`, a: `${p1}%`, note: `${p1}%`,
        html: k => `<div class="stack"><div class="svgwrap">${hundredGrid(p1, p1 > 100 ? 74 : 84)}</div><div class="row"><span>Percent:</span>${blank(k, `${p1}%`, "s")}</div></div>` },
      { q: `Write ${decStr(dp)} as a percent.`, a: pctStr(dp), note: `${decStr(dp)} × 100 = ${pctStr(dp)}`,
        html: k => cellbox(k, `Write the decimal <b>${decStr(dp)}</b> as a percent.`, "", `<div class="row">${D(decStr(dp))}${EQ}${blank(k, pctStr(dp), "s")}</div>`, `${decStr(dp)} × 100`) },
      { q: `Write ${T(fr1)} as a decimal and percent.`, a: `${decStr(q1)}, ${pctStr(q1)}`, note: `${T(fr1)} = ${decStr(q1)}`,
        html: k => cellbox(k, `Write <b>${H(fr1)}</b> as a decimal and as a percent.`, "", `<div class="row"><span>Dec:</span>${blank(k, decStr(q1), "xs")}<span>Pct:</span>${blank(k, pctStr(q1), "xs")}</div>`) },
      { q: `Write ${pc}% as a fraction or mixed number in simplest form.`, a: textVal(qpc), note: `${pc}/100 = ${textVal(qpc)}`,
        html: k => cellbox(k, `Write <b>${pc}%</b> as a fraction or mixed number in simplest form.`, "", `<div class="row">${D(`${pc}%`)}${EQ}${blank(k, valHtml(qpc), "s")}</div>`, `${pc}/100 = ${textVal(qpc)}`) },
      { q: `Compare ${T(cmpObj.fr)} and ${cmpObj.rTxt}`, a: cmpObj.sym, note: `${pctStr(cmpObj.qL)} ${cmpObj.sym} ${pctStr(cmpObj.qR)}`,
        html: k => cellbox(k, `Write <b>&lt;</b>, <b>&gt;</b>, or <b>=</b>.`, `<div class="row" style="justify-content:center">${H(cmpObj.fr)}${cmpbox(k, cmpObj.sym)}${D(cmpObj.rTxt)}</div>`, "", `${pctStr(cmpObj.qL)} ${cmpObj.sym} ${pctStr(cmpObj.qR)}`) },
      { q: `Order ${ordObj.asc ? "least to greatest" : "greatest to least"}: ${ordObj.list.map(o => o.txt).join(", ")}`, a: ordObj.sorted.map(o => o.txt).join(", "), note: ordObj.sorted.map(o => pctStr(o.q)).join(ordObj.asc ? " < " : " > "),
        html: k => cellbox(k, `Order from <b>${ordObj.asc ? "least to greatest" : "greatest to least"}</b>: ${ordObj.list.map(o => o.h).join(", ")}`, "", `<div class="row">${blank(k, ordObj.sorted.map(o => o.h).join(", "), "l")}</div>`, ordObj.sorted.map(o => pctStr(o.q)).join(ordObj.asc ? " < " : " > ")) }
    ];
  };
  return buildReview(ctx, "Fractions, Decimals, and Percents Review", ["Mixed review", "Mixed review", "Mixed review"],
    ["Mixed review of SOL 6.NS.1. Show your work in each box.", "Mixed review of SOL 6.NS.1. Convert between forms and compare.", "Mixed review of SOL 6.NS.1. Solve and justify your reasoning."],
    [[`<span>${frac(3, 8)} = 0.375 = <b>37.5%</b>. Convert to the same form to compare.</span>`, "3/8 = 0.375 = 37.5%."],
     [`<span>1${frac(1, 4)} = 1.25 = <b>125%</b>. Watch decimals under 1% (0.005 = 0.5%).</span>`, "1 1/4 = 1.25 = 125%."],
     [`<span>Justify comparisons by writing every value as a decimal or percent.</span>`, "Write all values in the same form."]],
    () => mk(1), () => mk(2), () => mk(3));
}
register({ code: "6.NS.1", strand: "NS", title: "Fractions, Decimals, and Percents Review", levels: ["Mixed review", "Mixed review", "Mixed review"], parent: ["6.NS.1.a", "6.NS.1.b", "6.NS.1.c", "6.NS.1.d", "6.NS.1.e"], build: buildNS1 });

// ---------------------------------------------------------------- 6.NS.2.a  Represent integers & number lines
const INT_CTX = [
  { key: "temp-", t: n => `${n}°F below zero`, v: n => -n, lo: 1, hi: 45, zero: "0°F (zero degrees)" },
  { key: "temp+", t: n => `${n}°F above zero`, v: n => n, lo: 1, hi: 95, zero: "0°F (zero degrees)" },
  { key: "sea-", t: n => `${n} feet below sea level`, v: n => -n, lo: 5, hi: 150, zero: "sea level (0 feet)" },
  { key: "sea+", t: n => `${n} feet above sea level`, v: n => n, lo: 5, hi: 150, zero: "sea level (0 feet)" },
  { key: "dive-", t: n => `a scuba diver descending ${n} meters`, v: n => -n, lo: 3, hi: 90, zero: "the water surface (0 m)" },
  { key: "bank-", t: n => `a withdrawal of $${n}`, v: n => -n, lo: 5, hi: 150, zero: "$0 (no change in balance)" },
  { key: "bank+", t: n => `a deposit of $${n}`, v: n => n, lo: 5, hi: 150, zero: "$0 (no change in balance)" },
  { key: "fb-", t: n => `a loss of ${n} yards in football`, v: n => -n, lo: 1, hi: 35, zero: "the line of scrimmage" },
  { key: "fb+", t: n => `a gain of ${n} yards in football`, v: n => n, lo: 1, hi: 45, zero: "the line of scrimmage" },
  { key: "elev-", t: n => `${n} floors below ground level`, v: n => -n, lo: 1, hi: 12, zero: "ground level (lobby)" },
  { key: "elev+", t: n => `${n} floors above ground level`, v: n => n, lo: 1, hi: 40, zero: "ground level (lobby)" },
  { key: "golf-", t: n => `a golf score of ${n} under par`, v: n => -n, lo: 1, hi: 12, zero: "even par (0)" },
  { key: "golf+", t: n => `a golf score of ${n} over par`, v: n => n, lo: 1, hi: 12, zero: "even par (0)" },
  { key: "score-", t: n => `a drop of ${n} points in a game`, v: n => -n, lo: 2, hi: 120, zero: "no change in score" },
  { key: "score+", t: n => `an increase of ${n} points in a game`, v: n => n, lo: 2, hi: 120, zero: "no change in score" },
  { key: "stair-", t: n => `walking down ${n} stairs`, v: n => -n, lo: 2, hi: 60, zero: "the starting landing" },
  { key: "stair+", t: n => `climbing up ${n} stairs`, v: n => n, lo: 2, hi: 60, zero: "the starting landing" },
  { key: "stock-", t: n => `a stock price falling $${n}`, v: n => -n, lo: 1, hi: 85, zero: "no change in price" },
  { key: "stock+", t: n => `a stock price rising $${n}`, v: n => n, lo: 1, hi: 85, zero: "no change in price" },
  { key: "tide-", t: n => `a tide ${n} inches below normal`, v: n => -n, lo: 2, hi: 48, zero: "normal tide level" },
  { key: "tide+", t: n => `a tide ${n} inches above normal`, v: n => n, lo: 2, hi: 48, zero: "normal tide level" },
  { key: "cany-", t: n => `a canyon floor ${n} meters below the rim`, v: n => -n, lo: 10, hi: 150, zero: "the canyon rim" },
  { key: "sub-", t: n => `a submarine cruising ${n} feet underwater`, v: n => -n, lo: 15, hi: 150, zero: "the ocean surface" },
  { key: "quiz-", t: n => `a penalty of ${n} points on a quiz`, v: n => -n, lo: 1, hi: 25, zero: "no points added or lost" },
  { key: "quiz+", t: n => `a bonus of ${n} points on a quiz`, v: n => n, lo: 1, hi: 25, zero: "no points added or lost" },
  { key: "hike+", t: n => `hiking up ${n} feet along a mountain ridge`, v: n => n, lo: 10, hi: 150, zero: "the trailhead elevation" }
];

function buildNS2a(ctx) {
  const t = "Represent Integers";
  // L1: Contextual situations -> integers (randomized template & magnitude)
  const usedKeys = new Set();
  const it1 = ctx.gen(8, (rng, idx) => {
    const wantNeg = idx % 2 === 0;
    const pool = INT_CTX.filter(c => (c.v(1) < 0) === wantNeg && !usedKeys.has(c.key));
    const c = rng.pick(pool.length ? pool : INT_CTX);
    const n = rng.int(c.lo, c.hi);
    const val = c.v(n);
    const id = `ns2a1:${c.key}:${n}`;
    usedKeys.add(c.key);
    return {
      q: `Write an integer for: ${c.t(n)}`, a: fmtInt(val),
      note: `${val < 0 ? "below/loss/withdrawal/down → negative" : "above/gain/deposit/up → positive"}`,
      txt: c.t(n), val, id
    };
  }, x => x.id);
  recItems(ctx, 1, it1);
  const s1 = sheet(ctx, 1, t, "Integers in real life", "Write an integer (positive or negative) to represent each situation.",
    k => `<div class="qrows">${it1.map((it, i) => `<div class="mrow"><span class="qn">${i + 1})</span><span class="mt">${it.txt[0].toUpperCase() + it.txt.slice(1)}</span>${blank(k, it.a, "s")}</div>`).join("")}</div>`,
    [`<span>12 feet below sea level → <b>−12</b>. &nbsp; A deposit of $25 → <b>25</b> (or +25).</span>`, "12 ft below sea level = −12; deposit of $25 = 25."]);

  // L2: Identify points on horizontal number lines (varied scales) + opposites (-150..150)
  const mkLine4 = (tag) => ctx.gen(1, rng => {
    const sc = rng.pick([{ min: -10, max: 10, step: 1, labelStep: 2 }, { min: -20, max: 20, step: 2, labelStep: 4 }, { min: -50, max: 50, step: 5, labelStep: 10 }]);
    const ticks = [];
    for (let v = sc.min + sc.step; v <= sc.max - sc.step; v += sc.step) if (v !== 0) ticks.push(v);
    const negs = rng.shuffle(ticks.filter(v => v < 0)).slice(0, 2);
    const poss = rng.shuffle(ticks.filter(v => v > 0)).slice(0, 2);
    const pts = rng.shuffle([...negs, ...poss]);
    return { sc, pts, id: `${tag}:${sc.step}:${pts.slice().sort((a, b) => a - b).join(",")}` };
  }, x => x.id)[0];

  const lineA = mkLine4("ns2a2l1"), lineB = mkLine4("ns2a2l2");
  const oppN = ctx.gen(4, rng => {
    let n = 0; while (n === 0) n = rng.int(-150, 150);
    return n;
  }, n => `ns2a2o:${n}`);

  const it2 = [
    { q: `Identify points A, B, C, D on the horizontal number line`, a: `A=${fmtInt(lineA.pts[0])}, B=${fmtInt(lineA.pts[1])}, C=${fmtInt(lineA.pts[2])}, D=${fmtInt(lineA.pts[3])}`, note: "Left of 0 is negative; right is positive" },
    { q: `Identify points E, F, G, H on the horizontal number line`, a: `E=${fmtInt(lineB.pts[0])}, F=${fmtInt(lineB.pts[1])}, G=${fmtInt(lineB.pts[2])}, H=${fmtInt(lineB.pts[3])}`, note: "Check the scale between tick marks" },
    ...oppN.map(n => ({ q: `What is the opposite of ${fmtInt(n)}?`, a: fmtInt(-n), note: `${fmtInt(n)} and ${fmtInt(-n)} are the same distance from 0` }))
  ];
  recItems(ctx, 2, it2);
  const s2 = sheet(ctx, 2, t, "Number lines and opposites", "Write the integer represented by each point on the number line, then find each opposite.",
    k => part("Part A", "", "Write the integer for each labeled point.") +
      `<div class="svgcenter">${intLine({ ...lineA.sc, points: [{ v: lineA.pts[0], lab: "A" }, { v: lineA.pts[1], lab: "B" }, { v: lineA.pts[2], lab: "C" }, { v: lineA.pts[3], lab: "D" }], width: 520, height: 64 })}</div>` +
      `<div class="row" style="justify-content:center;gap:14pt"><span>A =</span>${blank(k, fmtInt(lineA.pts[0]), "xs")}<span>B =</span>${blank(k, fmtInt(lineA.pts[1]), "xs")}<span>C =</span>${blank(k, fmtInt(lineA.pts[2]), "xs")}<span>D =</span>${blank(k, fmtInt(lineA.pts[3]), "xs")}</div>` +
      `<div class="svgcenter" style="margin-top:8pt">${intLine({ ...lineB.sc, points: [{ v: lineB.pts[0], lab: "E" }, { v: lineB.pts[1], lab: "F" }, { v: lineB.pts[2], lab: "G" }, { v: lineB.pts[3], lab: "H" }], width: 520, height: 64 })}</div>` +
      `<div class="row" style="justify-content:center;gap:14pt"><span>E =</span>${blank(k, fmtInt(lineB.pts[0]), "xs")}<span>F =</span>${blank(k, fmtInt(lineB.pts[1]), "xs")}<span>G =</span>${blank(k, fmtInt(lineB.pts[2]), "xs")}<span>H =</span>${blank(k, fmtInt(lineB.pts[3]), "xs")}</div>` +
      part("Part B", "margin-top:10pt", "Write the opposite of each integer.") +
      g2(oppN.map((n, i) => eqrow(i + 3, `<span>Opposite of <b>${fmtInt(n)}</b>:</span>${blank(k, fmtInt(-n), "xs")}`, k, `same distance from 0`))),
    [`<span>On a number line, negatives are left of 0. The opposite of −5 is <b>5</b>.</span>`, "Opposite of −5 is 5."]);

  // L3: Dynamic vertical line, interactive horizontal plotting (PRESERVED!), meaning of 0, dynamic non-integer check
  const vLine = ctx.gen(1, rng => {
    const sc = rng.pick([{ min: -10, max: 10, step: 2, labelStep: 2 }, { min: -20, max: 20, step: 4, labelStep: 4 }, { min: -50, max: 50, step: 10, labelStep: 10 }, { min: -100, max: 100, step: 20, labelStep: 20 }]);
    const ticks = [];
    for (let v = sc.min + sc.step; v <= sc.max - sc.step; v += sc.step) if (v !== 0) ticks.push(v);
    const p = rng.pick(ticks.filter(v => v < 0));
    const q = rng.pick(ticks.filter(v => v > 0));
    const pair = rng.next() < 0.5 ? [p, q] : [q, p];
    return { sc, p: pair[0], q: pair[1], id: `ns2a3v:${sc.step}:${pair[0]}:${pair[1]}` };
  }, x => x.id)[0];

  const plotPair = ctx.gen(1, rng => {
    const a = rng.int(-8, -1), b = rng.int(1, 8);
    const arr = rng.next() < 0.5 ? [a, b] : [b, a];
    return { a: arr[0], b: arr[1], id: `ns2a3p:${arr[0]}:${arr[1]}` };
  }, x => x.id)[0];

  const oppPlot = ctx.gen(1, rng => {
    const v = rng.pick([-7, -6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6, 7]);
    return { v, id: `ns2a3op:${v}` };
  }, x => x.id)[0];

  const zeroCtx = ctx.gen(2, rng => {
    const kind = rng.int(0, 7);
    if (kind === 0) { const a = rng.int(20, 150), b = rng.int(10, 90); return { s: `A submarine is at −${a} feet and a seagull is at +${b} feet.`, z: "sea level (0 feet)", id: `ns2a3z:0:${a}:${b}` }; }
    if (kind === 1) { const a = rng.int(2, 25), b = rng.int(5, 40); return { s: `Yesterday's low temperature was −${a}°F and today's high is ${b}°F.`, z: "0°F", id: `ns2a3z:1:${a}:${b}` }; }
    if (kind === 2) { const a = rng.int(10, 120), b = rng.int(15, 150); return { s: `A bank statement shows a −$${a} withdrawal and a +$${b} deposit.`, z: "$0 (no change in balance)", id: `ns2a3z:2:${a}:${b}` }; }
    if (kind === 3) { const a = rng.int(3, 25), b = rng.int(2, 18); return { s: `A football team gained +${a} yards on first down, then lost −${b} yards.`, z: "the starting line (0 yards)", id: `ns2a3z:3:${a}:${b}` }; }
    if (kind === 4) { const a = rng.int(1, 6), b = rng.int(2, 18); return { s: `An elevator traveled to floor −${a} in the garage and then to floor +${b}.`, z: "ground level (lobby)", id: `ns2a3z:4:${a}:${b}` }; }
    if (kind === 5) { const a = rng.int(1, 8), b = rng.int(1, 8); return { s: `In a golf tournament, one player finished at −${a} and another at +${b}.`, z: "even par (0)", id: `ns2a3z:5:${a}:${b}` }; }
    if (kind === 6) { const a = rng.int(5, 40), b = rng.int(5, 40); return { s: `A river gauge read −${a} inches in August and +${b} inches in April.`, z: "normal water level (0 in)", id: `ns2a3z:6:${a}:${b}` }; }
    const a = rng.int(10, 80), b = rng.int(10, 100);
    return { s: `A cave floor sits at −${a} meters while a lookout tower is at +${b} meters.`, z: "ground level (0 meters)", id: `ns2a3z:7:${a}:${b}` };
  }, x => x.id);

  const nonInt = ctx.gen(1, rng => {
    const neg = fmtInt(-rng.int(2, 45));
    const mid = rng.next() < 0.5 ? "0" : fmtInt(-rng.int(1, 20));
    const pos = fmtInt(rng.int(3, 60));
    const bad = rng.next() < 0.6
      ? `${rng.next() < 0.35 ? "−" : ""}${rng.int(0, 9)}.${rng.pick([1, 2, 25, 4, 5, 6, 75, 8])}`
      : `${rng.next() < 0.35 ? "−" : ""}${rng.pick(["1/2", "3/4", "2/3", "5/4", "1/5", "3/8", "7/2"])}`;
    if (neg === mid) return null;
    const raw = [neg, mid, pos, bad];
    const shuf = rng.shuffle([0, 1, 2, 3]);
    const opts = shuf.map(i => raw[i]);
    const badIdx = shuf.indexOf(3);
    return { opts, bad, badIdx, id: `ns2a3ni:${neg}:${pos}:${bad}` };
  }, x => x.id)[0];

  const it3 = [
    { q: `Read points P and Q on the vertical number line.`, a: `P=${fmtInt(vLine.p)}, Q=${fmtInt(vLine.q)}`, note: "Above 0 is positive; below 0 is negative",
      html: k => `<div class="hpair"><div class="svgwrap">${intLine({ ...vLine.sc, vertical: true, points: [{ v: vLine.p, lab: "P" }, { v: vLine.q, lab: "Q" }], width: 88, height: 145 })}</div><div class="stack"><div>Write the integer for each point:</div><div class="row"><span>P =</span>${blank(k, fmtInt(vLine.p), "xs")}</div><div class="row"><span>Q =</span>${blank(k, fmtInt(vLine.q), "xs")}</div></div></div>` },
    { q: `Plot ${fmtInt(plotPair.a)} and ${fmtInt(plotPair.b)} on the number line.`, a: `Dots at ${fmtInt(plotPair.a)} and ${fmtInt(plotPair.b)}`, note: "Count left for negative, right for positive",
      html: k => `<div class="stack"><div>Plot and label <b>${fmtInt(plotPair.a)}</b> and <b>${fmtInt(plotPair.b)}</b> on the number line.</div><div class="svgwrap">${intLine({ min: -8, max: 8, labelStep: 2, keyPoints: k ? [{ v: plotPair.a, lab: fmtInt(plotPair.a) }, { v: plotPair.b, lab: fmtInt(plotPair.b) }] : [], interactive: !k, targetPts: [plotPair.a, plotPair.b], width: 255, height: 56 })}</div></div>` },
    { q: `${zeroCtx[0].s} What does 0 represent?`, a: zeroCtx[0].z, note: "0 is the reference point between positive and negative",
      html: k => cellbox(k, `${zeroCtx[0].s} <b>What does 0 represent in this situation?</b>`, "", `<div class="row">${blank(k, zeroCtx[0].z, "l")}</div>`) },
    { q: `Plot ${fmtInt(oppPlot.v)} and its opposite ${fmtInt(-oppPlot.v)} on the number line.`, a: `${fmtInt(oppPlot.v)} and ${fmtInt(-oppPlot.v)}`, note: "Opposites are mirror images across 0",
      html: k => `<div class="stack"><div>Plot <b>${fmtInt(oppPlot.v)}</b> and its opposite <b>${fmtInt(-oppPlot.v)}</b>.</div><div class="svgwrap">${intLine({ min: -8, max: 8, labelStep: 2, keyPoints: k ? [{ v: oppPlot.v, lab: fmtInt(oppPlot.v) }, { v: -oppPlot.v, lab: fmtInt(-oppPlot.v) }] : [], interactive: !k, targetPts: [oppPlot.v, -oppPlot.v], width: 255, height: 56 })}</div></div>` },
    { q: `${zeroCtx[1].s} What does 0 represent?`, a: zeroCtx[1].z, note: "0 is the starting reference",
      html: k => cellbox(k, `${zeroCtx[1].s} <b>What does 0 represent?</b>`, "", `<div class="row">${blank(k, zeroCtx[1].z, "l")}</div>`) },
    { q: `Which is NOT an integer: ${nonInt.opts.join(", ")}? Explain.`, a: nonInt.bad, note: "Integers are whole numbers and their opposites (no fractions/decimals).",
      html: k => cellbox(k, `Circle the number that is <b>NOT an integer</b>. Explain why.`, `<div class="mc1">${choices(k, nonInt.opts, nonInt.badIdx, "")}</div>`, wline(k), `Integers are whole numbers and their opposites; ${nonInt.bad} is not a whole number or its opposite.`) }
  ];
  recItems(ctx, 3, it3, true);
  const s3 = sheet(ctx, 3, t, "Vertical lines, plotting, and meaning of zero", "Read each box. Use number lines and real-world meaning of zero and opposites.",
    k => wpCells(lettered(it3.map(it => it.html(k))), ROWS3),
    [`<span><b>Integers</b> = {…, −3, −2, −1, 0, 1, 2, 3, …}. Zero separates positives and negatives.</span>`, "Integers are whole numbers and their opposites."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "6.NS.2.a", strand: "NS", title: "Represent Integers", levels: ["Integers in real life", "Number lines and opposites", "Vertical lines, plotting, and meaning of zero"], build: buildNS2a });

// ---------------------------------------------------------------- 6.NS.2.b  Compare & order integers using a number line
function buildNS2b(ctx) {
  const t = "Order Integers on a Number Line";
  const genMixedSet = (count, lo, hi, k, tag) => ctx.gen(count, rng => {
    const s = new Set();
    while (s.size < k) s.add(rng.int(lo, hi));
    const vals = rng.shuffle([...s]);
    if (!vals.some(v => v < 0) || !vals.some(v => v > 0)) return null;
    const sorted = vals.slice().sort((a, b) => a - b);
    return { vals, sorted, id: `${tag}:${sorted.join(",")}` };
  }, x => x.id);

  // L1: Plot 4 integers on a number line, then list least to greatest (PRESERVES interactive: !k, targetPts!)
  const it1 = genMixedSet(4, -8, 8, 4, "ns2b1").map(({ vals, sorted }) => ({
    q: `Plot and order least to greatest: ${vals.map(fmtInt).join(", ")}`,
    a: sorted.map(fmtInt).join(", "), note: "Left to right on the number line", vals, sorted
  }));
  recItems(ctx, 1, it1);
  const s1 = sheet(ctx, 1, t, "Plot and order least to greatest", "Click the number line to plot each set of integers, then list them from least to greatest (left to right).",
    k => `<div class="qrows">${it1.map((it, i) => `<div><div class="row"><span class="qn">${i + 1})</span><span>Plot: <b>${it.vals.map(fmtInt).join(", ")}</b></span></div><div class="svgcenter">${intLine({ min: -8, max: 8, labelStep: 2, keyPoints: k ? it.vals.map(v => ({ v, lab: fmtInt(v) })) : [], interactive: !k, targetPts: it.vals, width: 470, height: 50 })}</div><div class="row" style="margin-left:28pt"><span>Least to greatest:</span>${blank(k, it.a, "l")}</div></div>`).join("")}</div>`,
    [`<span>On a horizontal number line, numbers increase from left to right: <b>−6, −2, 0, 4</b>.</span>`, "−6 < −2 < 0 < 4."]);

  // L2: Ascending and descending order (integers -150 to 150)
  const sets2 = genMixedSet(6, -150, 150, 5, "ns2b2").map(({ vals }, i) => {
    const asc = i % 2 === 0;
    const sorted = vals.slice().sort((a, b) => asc ? a - b : b - a);
    return { q: `Order from ${asc ? "least to greatest" : "greatest to least"}: ${vals.map(fmtInt).join(", ")}`, a: sorted.map(fmtInt).join(", "), note: asc ? "Smallest (most negative) first" : "Largest (most positive) first", vals, sorted, asc };
  });
  recItems(ctx, 2, sets2);
  const s2 = sheet(ctx, 2, t, "Ascending and descending order", "Order each set of five integers as directed. Remember: −20 is less than −5.",
    k => `<div class="qrows">${sets2.map((it, i) => `<div style="padding:3pt 0"><div class="row"><span class="qn">${i + 1})</span><span class="tagpill">${it.asc ? "least to greatest" : "greatest to least"}</span><b>${it.vals.map(fmtInt).join(",  ")}</b></div><div class="row" style="margin-left:28pt"><span>Order:</span>${blank(k, it.a, "xl")}</div></div>`).join("")}</div>`,
    [`<span>Greatest to least: −12, 5, −3, 0 → <b>5, 0, −3, −12</b>.</span>`, "5, 0, −3, −12."]);

  // L3: Parametric contextual ordering & reasoning
  const N = namer(ctx);
  const temps = genMixedSet(1, -35, 35, 4, "ns2b3t")[0].vals;
  const elevs = genMixedSet(1, -400, 400, 4, "ns2b3e")[0].vals;
  const ctx3 = ctx.gen(1, rng => {
    const kind = rng.int(0, 2);
    const s = new Set();
    if (kind === 0) {
      while (s.size < 4) s.add(rng.int(-12, 10));
      const vals = rng.shuffle([...s]);
      if (!vals.some(v => v < 0)) return null;
      const ans = vals.slice().sort((a, b) => a - b).map(fmtInt).join(", ");
      return { q: `In golf, the lowest score wins. Order from 1st to 4th place: ${vals.map(fmtInt).join(", ")}`, txt: `In golf, the lowest score wins. Four scores are <b>${vals.map(fmtInt).join(", ")}</b>. <b>List them from 1st place to 4th place.</b>`, ans, note: "Least integer wins", id: `ns2b3g:golf:${ans}` };
    }
    if (kind === 1) {
      while (s.size < 4) s.add(rng.int(-90, 90));
      const vals = rng.shuffle([...s]);
      if (!vals.some(v => v < 0) || !vals.some(v => v > 0)) return null;
      const ans = vals.slice().sort((a, b) => a - b).map(v => `${v < 0 ? "−$" + Math.abs(v) : "$" + v}`).join(", ");
      const disp = vals.map(v => `${v < 0 ? "−$" + Math.abs(v) : "$" + v}`).join(", ");
      return { q: `Order four account balances from least to greatest: ${disp}`, txt: `Four account balances are <b>${disp}</b>. <b>Order them from least to greatest.</b>`, ans, note: "Most negative balance is least", id: `ns2b3g:bank:${ans}` };
    }
    while (s.size < 4) s.add(rng.int(-40, 40));
    const vals = rng.shuffle([...s]);
    if (!vals.some(v => v < 0) || !vals.some(v => v > 0)) return null;
    const ans = vals.slice().sort((a, b) => b - a).map(fmtInt).join(", ");
    return { q: `Order four game scores from highest to lowest: ${vals.map(fmtInt).join(", ")}`, txt: `Four trivia scores are <b>${vals.map(fmtInt).join(", ")}</b>. <b>Order them from highest to lowest.</b>`, ans, note: "Greatest positive score is first", id: `ns2b3g:quiz:${ans}` };
  }, x => x.id)[0];

  const btw3 = ctx.gen(1, rng => {
    const lo = rng.int(-40, -5), gap = rng.int(4, 9), hi = lo + gap;
    const ex = [lo + 1, lo + 2, lo + 3].map(fmtInt).join(", ");
    return { lo, hi, ex, id: `ns2b3b:${lo}:${hi}` };
  }, x => x.id)[0];

  const tfItem = ctx.gen(1, rng => {
    const kind = rng.int(0, 4);
    if (kind === 0) {
      const a = rng.int(2, 30), b = rng.int(2, 30);
      if (a === b) return null;
      const isT = -a > -b;
      return { q: `True or false: ${fmtInt(-a)} > ${fmtInt(-b)}. Explain using a number line.`, txt: `<b>True or False:</b> ${fmtInt(-a)} &gt; ${fmtInt(-b)}. Explain using a number line.`, ok: isT ? 0 : 1, ans: isT ? "True" : "False", note: `${fmtInt(-a)} is to the ${isT ? "right" : "left"} of ${fmtInt(-b)} on a number line.`, id: `ns2b3tf:0:${a}:${b}` };
    }
    if (kind === 1) {
      const a = rng.int(1, 50);
      return { q: `True or false: 0 > ${fmtInt(-a)}. Explain using a number line.`, txt: `<b>True or False:</b> 0 &gt; ${fmtInt(-a)}. Explain using a number line.`, ok: 0, ans: "True", note: `0 is to the right of every negative integer, including ${fmtInt(-a)}.`, id: `ns2b3tf:1:${a}` };
    }
    if (kind === 2) {
      const a = rng.int(5, 45), b = rng.int(1, a - 1);
      return { q: `True or false: ${fmtInt(-a)} is to the right of ${fmtInt(-b)} on a horizontal number line.`, txt: `<b>True or False:</b> ${fmtInt(-a)} lies to the right of ${fmtInt(-b)} on a horizontal number line.`, ok: 1, ans: "False", note: `${fmtInt(-a)} < ${fmtInt(-b)}, so ${fmtInt(-a)} is to the left.`, id: `ns2b3tf:2:${a}:${b}` };
    }
    if (kind === 3) {
      const a = rng.int(1, 40), b = rng.int(1, 40);
      return { q: `True or false: ${fmtInt(-a)} is less than ${b}. Explain.`, txt: `<b>True or False:</b> ${fmtInt(-a)} &lt; ${b}. Explain using a number line.`, ok: 0, ans: "True", note: "Every negative integer is to the left of every positive integer.", id: `ns2b3tf:3:${a}:${b}` };
    }
    const a = rng.int(10, 60);
    return { q: `True or false: Every negative integer less than ${fmtInt(-a)} is farther from 0 than ${fmtInt(-a)}.`, txt: `<b>True or False:</b> Any integer less than ${fmtInt(-a)} is farther from 0 than ${fmtInt(-a)}.`, ok: 0, ans: "True", note: `Moving further left of ${fmtInt(-a)} increases distance from 0.`, id: `ns2b3tf:4:${a}` };
  }, x => x.id)[0];

  const errOrd = ctx.gen(1, rng => {
    const b = rng.int(2, 40), a = b + rng.int(3, 35);
    const who = N();
    return { who, a, b, id: `ns2b3err:${a}:${b}` };
  }, x => x.id)[0];

  const it3 = [
    { q: `Order four winter temperatures from coldest to warmest: ${temps.map(x => `${fmtInt(x)}°F`).join(", ")}`, a: temps.slice().sort((a, b) => a - b).map(x => `${fmtInt(x)}°F`).join(", "), note: "Coldest = least integer",
      html: k => wpBody(k, { text: `Four cities had lows of <b>${temps.map(x => `${fmtInt(x)}°F`).join(", ")}</b>. <b>Order them from coldest to warmest.</b>`, ans: temps.slice().sort((a, b) => a - b).map(x => `${fmtInt(x)}°F`).join(", "), lineSize: "l" }) },
    { q: `Order elevations from highest to lowest: ${elevs.map(x => `${fmtInt(x)} ft`).join(", ")}`, a: elevs.slice().sort((a, b) => b - a).map(x => `${fmtInt(x)} ft`).join(", "), note: "Highest = greatest integer",
      html: k => wpBody(k, { text: `Four landmarks are at elevations <b>${elevs.map(x => `${fmtInt(x)} ft`).join(", ")}</b>. <b>Order from highest to lowest.</b>`, ans: elevs.slice().sort((a, b) => b - a).map(x => `${fmtInt(x)} ft`).join(", "), lineSize: "l" }) },
    { q: ctx3.q, a: ctx3.ans, note: ctx3.note,
      html: k => wpBody(k, { text: ctx3.txt, ans: ctx3.ans, lineSize: "m" }) },
    { q: `Name three integers between ${fmtInt(btw3.lo)} and ${fmtInt(btw3.hi)}.`, a: `Example: ${btw3.ex}`, note: `Any three integers from ${fmtInt(btw3.lo + 1)} to ${fmtInt(btw3.hi - 1)}`,
      html: k => cellbox(k, `Name <b>three integers</b> that lie between <b>${fmtInt(btw3.lo)}</b> and <b>${fmtInt(btw3.hi)}</b> on the number line.`, "", `<div class="row">${blank(k, `Example: ${btw3.ex}`, "m")}</div>`, `Any three from ${fmtInt(btw3.lo + 1)} to ${fmtInt(btw3.hi - 1)}`) },
    { q: tfItem.q, a: tfItem.ans, note: tfItem.note,
      html: k => cellbox(k, tfItem.txt, `<div class="row">${words(k, ["True", "False"], tfItem.ok)}</div>`, wline(k), tfItem.note) },
    { q: `${errOrd.who} says ${fmtInt(-errOrd.a)} > ${fmtInt(-errOrd.b)} because ${errOrd.a} > ${errOrd.b}. Explain the mistake.`, a: `${fmtInt(-errOrd.a)} < ${fmtInt(-errOrd.b)}`, note: `${fmtInt(-errOrd.a)} is farther left of 0 than ${fmtInt(-errOrd.b)}, so ${fmtInt(-errOrd.a)} < ${fmtInt(-errOrd.b)}.`,
      html: k => cellbox(k, `${errOrd.who} says <b>${fmtInt(-errOrd.a)} &gt; ${fmtInt(-errOrd.b)}</b> because ${errOrd.a} &gt; ${errOrd.b}. Explain the mistake.`, "", wline(k), `${fmtInt(-errOrd.a)} is farther left on the number line, so ${fmtInt(-errOrd.a)} < ${fmtInt(-errOrd.b)}.`) }
  ];
  recItems(ctx, 3, it3, true);
  const s3 = sheet(ctx, 3, t, "Ordering in context and reasoning", "Solve each problem using what you know about integer order on a number line.",
    k => wpCells(lettered(it3.map(it => it.html(k))), ROWS3),
    [`<span>−12°F is colder than −3°F because −12 is farther to the left of 0 on a number line.</span>`, "−12 < −3."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "6.NS.2.b", strand: "NS", title: "Order Integers on a Number Line", levels: ["Plot and order least to greatest", "Ascending and descending order", "Ordering in context and reasoning"], build: buildNS2b });

// ---------------------------------------------------------------- 6.NS.2.c  Compare integers with <, >, =
function buildNS2c(ctx) {
  const t = "Compare Integers";
  const genPairs = (lo, hi, count, tag) => {
    let eqs = 0;
    return ctx.gen(count, rng => {
      const a = rng.int(lo, hi), b = rng.int(lo, hi);
      if (a >= 0 && b >= 0) return null;
      if (a === b) { if (eqs >= 1) return null; eqs++; }
      return { a, b, id: `${tag}:${a}:${b}` };
    }, x => x.id);
  };
  const p1 = genPairs(-30, 30, 12, "ns2c1");
  const it1 = p1.map(({ a, b }) => { const sym = a < b ? "<" : a > b ? ">" : "="; return { q: `Compare ${fmtInt(a)} and ${fmtInt(b)}`, a: sym, note: `${fmtInt(a)} ${sym} ${fmtInt(b)}`, a0: a, b0: b, sym }; });
  recItems(ctx, 1, it1);
  const s1 = sheet(ctx, 1, t, "Compare with <, >, or =", "Write <, >, or = in each circle to make a true statement.",
    k => g2(it1.map((it, i) => eqrow(i + 1, `<span class="cmpi"><span class="intnum">${fmtInt(it.a0)}</span>${cmpbox(k, it.sym)}<span class="intnum">${fmtInt(it.b0)}</span></span>`, k, it.note))),
    [`<span>−7 &lt; −2 (further left is smaller) &nbsp;|&nbsp; 0 &gt; −4 (zero is greater than any negative).</span>`, "−7 < −2; 0 > −4."]);

  const p2 = genPairs(-150, 150, 12, "ns2c2");
  const it2 = p2.map(({ a, b }) => { const sym = a < b ? "<" : a > b ? ">" : "="; return { q: `Compare ${fmtInt(a)} and ${fmtInt(b)}`, a: sym, note: `${fmtInt(a)} ${sym} ${fmtInt(b)}`, a0: a, b0: b, sym }; });
  recItems(ctx, 2, it2);
  const s2 = sheet(ctx, 2, t, "Larger integers", "Write <, >, or = in each circle. Think about which integer is farther right on the number line.",
    k => g2(it2.map((it, i) => eqrow(i + 1, `<span class="cmpi"><span class="intnum">${fmtInt(it.a0)}</span>${cmpbox(k, it.sym)}<span class="intnum">${fmtInt(it.b0)}</span></span>`, k, it.note))),
    [`<span>−45 &lt; −18 &nbsp;|&nbsp; −30 &lt; 12 &nbsp;|&nbsp; 5 &gt; −50</span>`, "−45 < −18; −30 < 12."]);

  // L3: Parametric inequalities from context & missing integer
  const ctxIneq = ctx.gen(4, rng => {
    const kind = rng.int(0, 7);
    if (kind === 0) { const a = -rng.int(15, 140), b = -rng.int(5, Math.abs(a) - 3); return { s: `A diver at ${fmtInt(a)} ft is deeper than a diver at ${fmtInt(b)} ft.`, a: `${fmtInt(a)} < ${fmtInt(b)}`, id: `ns2c3:0:${a}:${b}` }; }
    if (kind === 1) { const b = -rng.int(10, 40), a = -rng.int(1, Math.abs(b) - 2); return { s: `A temperature of ${fmtInt(a)}°C is warmer than ${fmtInt(b)}°C.`, a: `${fmtInt(a)} > ${fmtInt(b)}`, id: `ns2c3:1:${a}:${b}` }; }
    if (kind === 2) { const a = -rng.int(5, 120), b = rng.int(0, 40); return { s: `An account balance of ${fmtInt(a)} dollars is less than a balance of $${b}.`, a: `${fmtInt(a)} < ${b}`, id: `ns2c3:2:${a}:${b}` }; }
    if (kind === 3) { const a = -rng.int(25, 150), b = -rng.int(5, Math.abs(a) - 5); return { s: `A valley at ${fmtInt(a)} ft is lower than a town at ${fmtInt(b)} ft.`, a: `${fmtInt(a)} < ${fmtInt(b)}`, id: `ns2c3:3:${a}:${b}` }; }
    if (kind === 4) { const a = rng.int(1, 30), b = -rng.int(2, 35); return { s: `A trivia score of ${a} points is higher than a score of ${fmtInt(b)} points.`, a: `${a} > ${fmtInt(b)}`, id: `ns2c3:4:${a}:${b}` }; }
    if (kind === 5) { const a = -rng.int(12, 45), b = -rng.int(1, Math.abs(a) - 2); return { s: `A temperature of ${fmtInt(a)}°F is colder than ${fmtInt(b)}°F.`, a: `${fmtInt(a)} < ${fmtInt(b)}`, id: `ns2c3:5:${a}:${b}` }; }
    if (kind === 6) { const b = -rng.int(20, 150), a = -rng.int(5, Math.abs(b) - 4); return { s: `A submarine at ${fmtInt(a)} m is higher than one at ${fmtInt(b)} m.`, a: `${fmtInt(a)} > ${fmtInt(b)}`, id: `ns2c3:6:${a}:${b}` }; }
    const a = -rng.int(3, 14), b = rng.int(-2, 10);
    if (a >= b) return null;
    return { s: `A golf score of ${fmtInt(a)} is lower (better) than a score of ${fmtInt(b)}.`, a: `${fmtInt(a)} < ${fmtInt(b)}`, id: `ns2c3:7:${a}:${b}` };
  }, x => x.id);

  const miss = ctx.gen(2, rng => {
    const lo = rng.int(-95, -4), gap = rng.int(3, 12), hi = lo + gap;
    return { lo, hi, mid: Math.floor((lo + hi) / 2), id: `ns2c3m:${lo}:${hi}` };
  }, x => x.id);

  const it3 = [
    ...ctxIneq.map(c => ({ q: `Write an inequality: ${c.s}`, a: c.a, note: "Match the order in the sentence", html: k => wpBody(k, { text: `${c.s} <b>Write a comparison statement using &lt; or &gt;.</b>`, ans: c.a }) })),
    ...miss.map(({ lo, hi, mid }) => ({
      q: `Fill in an integer so ${fmtInt(lo)} < ___ < ${fmtInt(hi)} is true.`,
      a: `Example: ${fmtInt(mid)} (any integer from ${fmtInt(lo + 1)} to ${fmtInt(hi - 1)})`, note: "",
      html: k => cellbox(k, `Write an integer that makes the statement true:`, `<div class="row" style="justify-content:center;font-size:15pt"><b>${fmtInt(lo)}</b> &lt; ${blank(k, `Example: ${fmtInt(mid)}`, "s")} &lt; <b>${fmtInt(hi)}</b></div>`, "", `Any integer from ${fmtInt(lo + 1)} to ${fmtInt(hi - 1)}`)
    }))
  ];
  recItems(ctx, 3, it3, true);
  const s3 = sheet(ctx, 3, t, "Statements and reasoning", "Write an inequality statement for each situation or find a missing integer that makes the statement true.",
    k => wpCells(lettered(it3.map(it => it.html(k))), ROWS3),
    [`<span>"−8°F is colder than −3°F" → <b>−8 &lt; −3</b>.</span>`, "−8 < −3."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "6.NS.2.c", strand: "NS", title: "Compare Integers", levels: ["Compare with <, >, or =", "Larger integers", "Statements and reasoning"], build: buildNS2c });

// ---------------------------------------------------------------- 6.NS.2.d  Absolute value of an integer
function buildNS2d(ctx) {
  const t = "Absolute Value";
  const a1 = ctx.gen(10, (rng, idx) => {
    if (idx < 4) return rng.int(-10, 10);
    const sign = rng.next() < 0.65 ? -1 : 1;
    return sign * rng.int(11, 150);
  }, n => `ns2d1:${n}`);
  const it1 = a1.map(n => ({ q: `Find |${fmtInt(n)}|`, a: String(Math.abs(n)), note: `${Math.abs(n)} units from 0`, n }));
  recItems(ctx, 1, it1);
  const s1 = sheet(ctx, 1, t, "Distance from zero", "Absolute value is the distance from 0 on a number line, so it is never negative. Find each absolute value.",
    k => `<div class="svgcenter" style="margin-bottom:6pt">${intLine({ min: -10, max: 10, labelStep: 2, width: 520, height: 50 })}</div>` +
      g2(it1.map((it, i) => eqrow(i + 1, `<span class="eqbig">${absHtml(fmtInt(it.n))}${EQ}${blank(k, it.a, "xs")}</span>`, k, it.note))),
    [`<span>${absHtml("−6")} = <b>6</b> (6 units from 0) &nbsp;|&nbsp; ${absHtml("4")} = <b>4</b> &nbsp;|&nbsp; ${absHtml("0")} = <b>0</b></span>`, "|−6| = 6; |4| = 4; |0| = 0."]);

  // L2: Compare absolute values and integers (-150..150)
  const p2 = ctx.gen(10, (rng, idx) => {
    const both = idx < 6;
    const wantEq = idx === 2 || idx === 7;
    let a = rng.int(-150, 150), b = rng.int(-150, 150);
    if (a === 0 || b === 0) return null;
    if (wantEq) {
      a = -rng.int(4, 120);
      b = both ? Math.abs(a) : Math.abs(a);
    } else if (a > 0 && b > 0) {
      a = -a;
    }
    return { a, b, both, id: `ns2d2:${both ? "b" : "s"}:${a}:${b}` };
  }, x => x.id);
  const it2 = p2.map(({ a, b, both }) => {
    const lv = Math.abs(a), rv = both ? Math.abs(b) : b;
    const sym = lv < rv ? "<" : lv > rv ? ">" : "=";
    return { q: `Compare |${fmtInt(a)}| and ${both ? `|${fmtInt(b)}|` : fmtInt(b)}`, a: sym, note: `${lv} ${sym} ${fmtInt(rv)}`, a, b, both, sym };
  });
  recItems(ctx, 2, it2);
  const s2 = sheet(ctx, 2, t, "Compare with absolute value", "Find each absolute value first, then write <, >, or = in the circle.",
    k => g2(it2.map((it, i) => eqrow(i + 1, `<span class="cmpi"><span class="eqbig">${absHtml(fmtInt(it.a))}</span>${cmpbox(k, it.sym)}<span class="eqbig">${it.both ? absHtml(fmtInt(it.b)) : fmtInt(it.b)}</span></span>`, k, it.note))),
    [`<span>${absHtml("−9")} vs. ${absHtml("6")}: 9 &gt; 6, so ${absHtml("−9")} <b>&gt;</b> ${absHtml("6")}.</span>`, "|−9| = 9 > |6| = 6."]);

  // L3: Parametric magnitude & reasoning
  const N = namer(ctx);
  const kval = ctx.gen(1, rng => rng.int(3, 145), k => `ns2d3k:${k}`)[0];
  const ctxMag = ctx.gen(3, rng => {
    const kind = rng.int(0, 7);
    const m1 = rng.int(12, 145), m2 = rng.int(5, 145);
    if (Math.abs(m1 - m2) < 3) return null;
    const firstWins = m1 > m2;
    if (kind === 0) {
      return { s: `Account A has a balance of −$${m1} and Account B has −$${m2}. <b>Which account owes a greater amount?</b>`, a: firstWins ? `Account A ($${m1})` : `Account B ($${m2})`, note: `|−${m1}| = ${m1} ${firstWins ? ">" : "<"} |−${m2}| = ${m2}`, id: `ns2d3m:0:${m1}:${m2}` };
    }
    if (kind === 1) {
      return { s: `A diver is at −${m1} ft and a gull is at +${m2} ft. <b>Which is farther from sea level?</b>`, a: firstWins ? `The diver (${m1} ft)` : `The gull (${m2} ft)`, note: `|−${m1}| = ${m1} ${firstWins ? ">" : "<"} |${m2}| = ${m2}`, id: `ns2d3m:1:${m1}:${m2}` };
    }
    if (kind === 2) {
      const t1 = rng.int(4, 35), t2 = rng.int(4, 35);
      if (Math.abs(t1 - t2) < 2) return null;
      const w1 = t1 > t2;
      return { s: `Town X is at −${t1}°F and Town Y is at +${t2}°F. <b>Which temperature is farther from 0°F?</b>`, a: w1 ? `Town X (${t1}° away)` : `Town Y (${t2}° away)`, note: `|−${t1}| = ${t1} ${w1 ? ">" : "<"} |${t2}| = ${t2}`, id: `ns2d3m:2:${t1}:${t2}` };
    }
    if (kind === 3) {
      const h1 = m1 * 3, h2 = m2 * 3;
      return { s: `A hiker is at +${h2} ft and a cave explorer is at −${h1} ft. <b>Who is farther from sea level?</b>`, a: firstWins ? `Cave explorer (${h1} ft)` : `Hiker (${h2} ft)`, note: `|−${h1}| = ${h1} ${firstWins ? ">" : "<"} |${h2}| = ${h2}`, id: `ns2d3m:3:${h1}:${h2}` };
    }
    if (kind === 4) {
      return { s: `A submarine is at −${m1} m and a drone is at +${m2} m. <b>Which is closer to sea level?</b>`, a: !firstWins ? `Submarine (${m1} m)` : `Drone (${m2} m)`, note: `|−${m1}| = ${m1} ${firstWins ? ">" : "<"} |${m2}| = ${m2}`, id: `ns2d3m:4:${m1}:${m2}` };
    }
    if (kind === 5) {
      const y1 = rng.int(3, 30), y2 = rng.int(3, 30);
      if (Math.abs(y1 - y2) < 2) return null;
      const w1 = y1 > y2;
      return { s: `Play 1 resulted in −${y1} yards and Play 2 resulted in +${y2} yards. <b>Which play moved the ball a greater distance?</b>`, a: w1 ? `Play 1 (${y1} yd)` : `Play 2 (${y2} yd)`, note: `|−${y1}| = ${y1} ${w1 ? ">" : "<"} |${y2}| = ${y2}`, id: `ns2d3m:5:${y1}:${y2}` };
    }
    if (kind === 6) {
      const g1 = rng.int(2, 12), g2 = rng.int(2, 12);
      if (g1 === g2) return null;
      const w1 = g1 < g2;
      return { s: `${N()} finished golf at −${g1} and ${N()} finished at +${g2}. <b>Whose score is closer to even par (0)?</b>`, a: w1 ? `−${g1} (${g1} away)` : `+${g2} (${g2} away)`, note: `|−${g1}| = ${g1} ${w1 ? "<" : ">"} |${g2}| = ${g2}`, id: `ns2d3m:6:${g1}:${g2}` };
    }
    const f1 = rng.int(2, 12), f2 = rng.int(2, 15);
    if (f1 === f2) return null;
    const w1 = f1 > f2;
    return { s: `Elevator A is at floor −${f1} and Elevator B is at floor +${f2}. <b>Which elevator is farther from the ground floor?</b>`, a: w1 ? `Elevator A (${f1} floors)` : `Elevator B (${f2} floors)`, note: `|−${f1}| = ${f1} ${w1 ? ">" : "<"} |${f2}| = ${f2}`, id: `ns2d3m:7:${f1}:${f2}` };
  }, x => x.id);

  const conceptQ = ctx.gen(1, rng => {
    const kind = rng.int(0, 3);
    if (kind === 0) {
      const k0 = rng.int(2, 50);
      return { q: `Can |n| = −${k0} ever be true for an integer n? Explain.`, html: k => cellbox(k, `Can <b>${absHtml("n")} = −${k0}</b> ever be true for an integer n? Explain.`, `<div class="row">${words(k, ["Yes", "No"], 1)}</div>`, wline(k), "Absolute value is distance from 0 and is never negative."), a: "No", note: "Distance from 0 cannot be negative.", id: `ns2d3c:0:${k0}` };
    }
    if (kind === 1) {
      const k0 = rng.int(3, 80);
      return { q: `If |n| = ${k0} and n < 0, what integer is n? Explain.`, html: k => cellbox(k, `If <b>${absHtml("n")} = ${k0}</b> and <b>n &lt; 0</b>, what integer is n? Explain.`, `<div class="row"><span>n =</span>${blank(k, fmtInt(-k0), "xs")}</div>`, wline(k), `Both −${k0} and ${k0} have absolute value ${k0}; since n < 0, n = −${k0}.`), a: fmtInt(-k0), note: `n = −${k0}`, id: `ns2d3c:1:${k0}` };
    }
    if (kind === 2) {
      const k0 = rng.int(4, 90);
      return { q: `Are |−${k0}| and |${k0}| equal? Explain why.`, html: k => cellbox(k, `Are <b>${absHtml(`−${k0}`)}</b> and <b>${absHtml(String(k0))}</b> equal? Explain why.`, `<div class="row">${words(k, ["Yes", "No"], 0)}</div>`, wline(k), `Opposites −${k0} and ${k0} are both ${k0} units from 0.`), a: "Yes", note: `Both equal ${k0}.`, id: `ns2d3c:2:${k0}` };
    }
    const k0 = rng.int(2, 60);
    return { q: `${N()} says |−${k0}| = −${k0}. Is that correct? Explain.`, html: k => cellbox(k, `${N()} says <b>${absHtml(`−${k0}`)} = −${k0}</b>. Is that correct? Explain.`, `<div class="row">${words(k, ["Yes", "No"], 1)}</div>`, wline(k), `|−${k0}| = ${k0} because distance from 0 is positive.`), a: `No (${k0})`, note: `|−${k0}| = ${k0}`, id: `ns2d3c:3:${k0}` };
  }, x => x.id)[0];

  const greaterAbs = ctx.gen(1, rng => {
    const m1 = rng.int(5, 140), m2 = rng.int(5, 140);
    if (Math.abs(m1 - m2) < 2) return null;
    const a = -m1, b = m2;
    const win = m1 > m2 ? a : b;
    return { a, b, win, note: `|${fmtInt(a)}| = ${m1} ${m1 > m2 ? ">" : "<"} |${b}| = ${m2}`, id: `ns2d3g:${a}:${b}` };
  }, x => x.id)[0];

  const it3 = [
    { q: `Name two integers whose absolute value is ${kval}.`, a: `${fmtInt(-kval)} and ${kval}`, note: "Both are that distance from 0",
      html: k => cellbox(k, `Name <b>two different integers</b> that have an absolute value of <b>${kval}</b>.`, "", `<div class="row">${blank(k, `${fmtInt(-kval)} and ${kval}`, "m")}</div>`, `|${fmtInt(-kval)}| = ${kval} and |${kval}| = ${kval}`) },
    ...ctxMag.map(m => ({ q: htmlText(m.s), a: m.a, note: m.note, html: k => wpBody(k, { text: m.s, ans: m.a, steps: m.note, lineSize: "m" }) })),
    conceptQ,
    { q: `Which integer has the greater absolute value: ${fmtInt(greaterAbs.a)} or ${greaterAbs.b}?`, a: fmtInt(greaterAbs.win), note: greaterAbs.note,
      html: k => cellbox(k, `Which integer has the <b>greater absolute value</b>: <b>${fmtInt(greaterAbs.a)}</b> or <b>${greaterAbs.b}</b>?`, "", `<div class="row">${blank(k, fmtInt(greaterAbs.win), "xs")}</div>`, greaterAbs.note) }
  ];
  recItems(ctx, 3, it3, true);
  const s3 = sheet(ctx, 3, t, "Magnitude and reasoning", "Use absolute value as distance from 0 to answer each question.",
    k => wpCells(lettered(it3.map(it => it.html(k))), ROWS3),
    [`<span>−30 ft is deeper than +20 ft is high because ${absHtml("−30")} = 30 &gt; ${absHtml("20")} = 20.</span>`, "|−30| = 30 > |20| = 20."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "6.NS.2.d", strand: "NS", title: "Absolute Value", levels: ["Distance from zero", "Compare with absolute value", "Magnitude and reasoning"], build: buildNS2d });

// ---------------------------------------------------------------- 6.NS.2  Parent Review
function buildNS2(ctx) {
  const mk = (lvl) => {
    const sit = ctx.gen(1, rng => {
      const c = rng.pick(INT_CTX);
      const n = rng.int(c.lo, c.hi);
      return { txt: c.t(n), cv: c.v(n), id: `ns2r_c:${lvl}:${c.key}:${n}` };
    }, x => x.id)[0];
    const ptObj = ctx.gen(1, rng => {
      const sc = rng.pick([{ min: -10, max: 10, step: 1, labelStep: 2 }, { min: -20, max: 20, step: 2, labelStep: 4 }, { min: -50, max: 50, step: 5, labelStep: 10 }]);
      const ticks = [];
      for (let v = sc.min + sc.step; v <= sc.max - sc.step; v += sc.step) if (v !== 0) ticks.push(v);
      const pt = rng.pick(ticks);
      return { sc, pt, id: `ns2r_p:${lvl}:${sc.step}:${pt}` };
    }, x => x.id)[0];
    const ordObj = ctx.gen(1, rng => {
      const asc = lvl !== 2;
      const lim = lvl === 1 ? 25 : 120;
      const s = new Set();
      while (s.size < 4) s.add(rng.int(-lim, lim));
      const vals = rng.shuffle([...s]);
      if (!vals.some(v => v < 0) || !vals.some(v => v > 0)) return null;
      const sorted = vals.slice().sort((a, b) => asc ? a - b : b - a);
      return { asc, vals, sorted, id: `ns2r_o:${lvl}:${sorted.join(",")}` };
    }, x => x.id)[0];
    const cmpObj = ctx.gen(1, rng => {
      const lim = lvl === 1 ? 35 : 150;
      const ca = rng.int(-lim, lim), cb = rng.int(-lim, lim);
      if (ca >= 0 && cb >= 0) return null;
      const sym = ca < cb ? "<" : ca > cb ? ">" : "=";
      return { ca, cb, sym, id: `ns2r_cmp:${lvl}:${ca}:${cb}` };
    }, x => x.id)[0];
    const av = ctx.gen(1, rng => {
      const sign = rng.next() < 0.7 ? -1 : 1;
      return sign * rng.int(2, lvl === 1 ? 30 : 150);
    }, n => `ns2r_av:${lvl}:${n}`)[0];
    const mag = ctx.gen(1, rng => {
      const m1 = rng.int(4, lvl === 1 ? 30 : 120), m2 = rng.int(4, lvl === 1 ? 30 : 120);
      if (Math.abs(m1 - m2) < 2) return null;
      const a = -m1, b = m2, win = m1 > m2 ? a : b;
      return { a, b, win, note: `|${fmtInt(a)}| = ${m1} ${m1 > m2 ? ">" : "<"} |${b}| = ${m2}`, id: `ns2r_m:${lvl}:${a}:${b}` };
    }, x => x.id)[0];

    return [
      { q: `Write an integer: ${sit.txt}`, a: fmtInt(sit.cv), note: "", html: k => cellbox(k, `Write an integer for: <b>${sit.txt}</b>.`, "", `<div class="row">${blank(k, fmtInt(sit.cv), "s")}</div>`) },
      { q: `Identify point P and its opposite on the number line`, a: `P=${fmtInt(ptObj.pt)}, opposite=${fmtInt(-ptObj.pt)}`, note: "",
        html: k => `<div class="stack"><div>Write point <b>P</b> and its opposite.</div><div class="svgwrap">${intLine({ ...ptObj.sc, points: [{ v: ptObj.pt, lab: "P" }], width: 255, height: 50 })}</div><div class="row"><span>P:</span>${blank(k, fmtInt(ptObj.pt), "xs")}<span>Opp:</span>${blank(k, fmtInt(-ptObj.pt), "xs")}</div></div>` },
      { q: `Order ${ordObj.asc ? "least to greatest" : "greatest to least"}: ${ordObj.vals.map(fmtInt).join(", ")}`, a: ordObj.sorted.map(fmtInt).join(", "), note: "",
        html: k => cellbox(k, `Order from <b>${ordObj.asc ? "least to greatest" : "greatest to least"}</b>: <b>${ordObj.vals.map(fmtInt).join(", ")}</b>`, "", `<div class="row">${blank(k, ordObj.sorted.map(fmtInt).join(", "), "l")}</div>`) },
      { q: `Compare ${fmtInt(cmpObj.ca)} and ${fmtInt(cmpObj.cb)}`, a: cmpObj.sym, note: `${fmtInt(cmpObj.ca)} ${cmpObj.sym} ${fmtInt(cmpObj.cb)}`,
        html: k => cellbox(k, `Compare using <b>&lt;</b>, <b>&gt;</b>, or <b>=</b>.`, `<div class="row" style="justify-content:center"><span class="intnum">${fmtInt(cmpObj.ca)}</span>${cmpbox(k, cmpObj.sym)}<span class="intnum">${fmtInt(cmpObj.cb)}</span></div>`) },
      { q: `Find |${fmtInt(av)}|`, a: String(Math.abs(av)), note: `${Math.abs(av)} units from 0`,
        html: k => cellbox(k, `Find the absolute value:`, `<div class="row" style="justify-content:center"><span class="eqbig">${absHtml(fmtInt(av))}${EQ}${blank(k, String(Math.abs(av)), "xs")}</span></div>`) },
      { q: `Which has greater absolute value: ${fmtInt(mag.a)} or ${mag.b}?`, a: fmtInt(mag.win), note: mag.note,
        html: k => cellbox(k, `Which has the greater absolute value: <b>${fmtInt(mag.a)}</b> or <b>${mag.b}</b>?`, "", `<div class="row">${blank(k, fmtInt(mag.win), "xs")}</div>`, mag.note) }
    ];
  };
  return buildReview(ctx, "Integers Review", ["Mixed review", "Mixed review", "Mixed review"],
    ["Mixed review of SOL 6.NS.2 (integers, opposites, ordering, and absolute value).", "Mixed review of SOL 6.NS.2. Show your work.", "Mixed review of SOL 6.NS.2. Solve and explain."],
    [[`<span>Opposites: −5 and 5. Order: −8 &lt; −2 &lt; 0 &lt; 3. Absolute value: ${absHtml("−8")} = 8.</span>`, "−8 < −2 < 0 < 3; |−8| = 8."],
     [`<span>The farther left an integer is on a number line, the smaller it is.</span>`, "Left = smaller; right = greater."],
     [`<span>Absolute value is distance from 0, so it is always 0 or positive.</span>`, "Absolute value ≥ 0."]],
    () => mk(1), () => mk(2), () => mk(3));
}
register({ code: "6.NS.2", strand: "NS", title: "Integers Review", levels: ["Mixed review", "Mixed review", "Mixed review"], parent: ["6.NS.2.a", "6.NS.2.b", "6.NS.2.c", "6.NS.2.d"], build: buildNS2 });

// ---------------------------------------------------------------- 6.NS.3.a  Whole-number exponents
function buildNS3a(ctx) {
  const t = "Exponents";
  // L1: Expanded form <-> exponential form (bases 2..15, exponents 2..6, manageable products <= 100000)
  const pairs1a = ctx.gen(6, rng => {
    const b = rng.int(2, 15), e = rng.int(2, 6);
    if (b ** e > 1000000) return null;
    return { b, e, id: `ns3a1a:${b}^${e}` };
  }, x => x.id);
  const pairs1b = ctx.gen(6, rng => {
    const b = rng.int(2, 15), e = rng.int(2, 5);
    if (b ** e > 100000) return null;
    return { b, e, id: `ns3a1b:${b}^${e}` };
  }, x => x.id);
  const it1 = [
    ...pairs1a.map(({ b, e }) => ({ q: `Write ${Array(e).fill(b).join(" × ")} using an exponent`, a: `${b}^${e}`, note: `${b} multiplied ${e} times`, b, e })),
    ...pairs1b.map(({ b, e }) => ({ q: `Write ${b}^${e} in expanded form and evaluate`, a: `${Array(e).fill(b).join(" × ")} = ${fmt(b ** e)}`, note: `${b}^${e} = ${fmt(b ** e)}`, b, e }))
  ];
  recItems(ctx, 1, it1);
  const s1 = sheet(ctx, 1, t, "Exponential and expanded form", "Write each repeated multiplication using an exponent (Part A), then expand and evaluate each power (Part B).",
    k => part("Part A", "", "Write using an exponent.") +
      g2(it1.slice(0, 6).map((it, i) => eqrow(i + 1, `<span>${Array(it.e).fill(it.b).join(" × ")}</span>${EQ}${blank(k, expHtml(it.b, it.e), "xs")}`, k, it.note))) +
      part("Part B", "margin-top:10pt", "Write in expanded form and find the value.") +
      g2(it1.slice(6).map((it, i) => eqrow(i + 7, `${expHtml(it.b, it.e)}${EQ}${blank(k, `${Array(it.e).fill(it.b).join("×")} = ${fmt(it.b ** it.e)}`, "m")}`, k, it.note))),
    [exParts([["To exponent:", `3 × 3 × 3 × 3 = <b>${expHtml(3, 4)}</b>`], ["Evaluate:", `${expHtml(2, 4)} = 2 × 2 × 2 × 2 = <b>16</b>`]]), "3^4; 2^4 = 16."]);

  // L2: Evaluate exponents including 0, 1, and bases 2..15 (products <= 100000)
  const p2 = ctx.gen(10, (rng, idx) => {
    if (idx < 7) {
      const b = rng.int(2, 15), e = rng.int(2, 6);
      if (b ** e > 100000) return null;
      return { b, e, id: `ns3a2:${b}^${e}` };
    }
    const kind = idx - 7;
    if (kind === 0) { const b = rng.int(2, 45); return { b, e: 0, id: `ns3a2:${b}^0` }; }
    if (kind === 1) { const b = rng.int(2, 95); return { b, e: 1, id: `ns3a2:${b}^1` }; }
    if (rng.next() < 0.5) { const e = rng.int(2, 12); return { b: 1, e, id: `ns3a2:1^${e}` }; }
    const e = rng.int(2, 9); return { b: 0, e, id: `ns3a2:0^${e}` };
  }, x => x.id);
  const it2 = p2.map(({ b, e }) => ({
    q: `Evaluate ${b}^${e}`, a: fmt(b ** e),
    note: e === 0 ? "Any nonzero base to the 0 power is 1" : e === 1 ? "Exponent 1 equals the base" : Array(e).fill(b).join(" × "),
    b, e
  }));
  recItems(ctx, 2, it2);
  const s2 = sheet(ctx, 2, t, "Evaluate powers (including 0 and 1)", "Find the standard value of each expression. Remember: any nonzero number to the 0 power equals 1.",
    k => g2(it2.map((it, i) => eqrow(i + 1, `${expHtml(it.b, it.e)}${EQ}${blank(k, it.a, "s")}`, k, it.note))),
    [`<span>${expHtml(5, 3)} = 5 × 5 × 5 = <b>125</b> &nbsp;|&nbsp; ${expHtml(9, 1)} = <b>9</b> &nbsp;|&nbsp; ${expHtml(6, 0)} = <b>1</b></span>`, "5^3=125; 9^1=9; 6^0=1."]);

  // L3: Parametric patterns, comparisons, error analysis, missing exponent, and multi-way/expression powers
  const N = namer(ctx);
  const basePat = ctx.gen(1, rng => rng.int(2, 9), b => `ns3a3p:${b}`)[0];
  const cmps = ctx.gen(2, rng => {
    const b1 = rng.int(1, 12), e1 = rng.int(0, 6);
    const b2 = rng.int(1, 12), e2 = rng.int(0, 6);
    if ((b1 === b2 && e1 === e2) || (b1 === 0 && e1 === 0) || (b2 === 0 && e2 === 0)) return null;
    const v1 = b1 ** e1, v2 = b2 ** e2;
    if (v1 > 10000 || v2 > 10000) return null;
    if (Math.max(v1, v2) / Math.max(1, Math.min(v1, v2)) > 20) return null;
    const sym = v1 < v2 ? "<" : v1 > v2 ? ">" : "=";
    return { b1, e1, b2, e2, v1, v2, sym, id: `ns3a3c:${b1}^${e1}:${b2}^${e2}` };
  }, x => x.id);
  const errB = ctx.gen(1, rng => {
    const b = rng.int(2, 12), e = rng.int(2, 5);
    if (b === 2 && e === 2) return null;
    if (b ** e > 50000) return null;
    return { b, e, id: `ns3a3e:${b}^${e}` };
  }, x => x.id)[0];
  const missE = ctx.gen(1, rng => {
    const b = rng.int(2, 12), e = rng.int(2, 6);
    const val = b ** e;
    if (val > 100000) return null;
    return { b, e, val, id: `ns3a3m:${b}^${e}` };
  }, x => x.id)[0];
  const multiOrSum = ctx.gen(1, rng => {
    if (rng.next() < 0.45) {
      const pick = rng.pick([
        { v: 16, p1: [4, 2], p2: [2, 4], extra: "4² = 16 and 2⁴ = 16" },
        { v: 64, p1: [8, 2], p2: [4, 3], extra: "Also 2⁶ = 64" },
        { v: 81, p1: [9, 2], p2: [3, 4], extra: "9² = 81 and 3⁴ = 81" },
        { v: 256, p1: [16, 2], p2: [4, 4], extra: "Also 2⁸ = 256" },
        { v: 625, p1: [25, 2], p2: [5, 4], extra: "25² = 625 and 5⁴ = 625" },
        { v: 729, p1: [27, 2], p2: [9, 3], extra: "Also 3⁶ = 729" },
        { v: 1296, p1: [36, 2], p2: [6, 4], extra: "36² = 1,296 and 6⁴ = 1,296" },
        { v: 10000, p1: [100, 2], p2: [10, 4], extra: "100² = 10,000 and 10⁴ = 10,000" }
      ]);
      return {
        q: `Write ${fmt(pick.v)} as a power in two different ways.`,
        a: `${pick.p1[0]}^${pick.p1[1]} and ${pick.p2[0]}^${pick.p2[1]}`,
        note: pick.extra,
        html: k => cellbox(k, `Write <b>${fmt(pick.v)}</b> using an exponent in <b>two different ways</b>.`, "", `<div class="row">${blank(k, expHtml(pick.p1[0], pick.p1[1]), "xs")}<span>and</span>${blank(k, expHtml(pick.p2[0], pick.p2[1]), "xs")}</div>`, pick.extra),
        id: `ns3a3x:two:${pick.v}`
      };
    }
    const b1 = rng.int(2, 9), e1 = rng.int(2, 4), b2 = rng.int(2, 9), e2 = rng.int(2, 3);
    if (b1 === b2 && e1 === e2) return null;
    const v1 = b1 ** e1, v2 = b2 ** e2;
    if (v1 > 1000 || v2 > 1000) return null;
    const isAdd = rng.next() < 0.6 || v1 <= v2;
    const ans = isAdd ? v1 + v2 : v1 - v2;
    const opSym = isAdd ? "+" : "−";
    return {
      q: `Evaluate ${b1}^${e1} ${opSym} ${b2}^${e2}.`,
      a: fmt(ans), note: `${v1} ${opSym} ${v2} = ${fmt(ans)}`,
      html: k => cellbox(k, `Evaluate the sum or difference of powers:`, `<div class="row" style="justify-content:center">${expHtml(b1, e1)}${op(opSym)}${expHtml(b2, e2)}${EQ}${blank(k, fmt(ans), "s")}</div>`, "", `${v1} ${opSym} ${v2} = ${fmt(ans)}`),
      id: `ns3a3x:op:${b1}^${e1}${opSym}${b2}^${e2}`
    };
  }, x => x.id)[0];

  const errName = N();
  const it3 = [
    { q: `Complete the pattern: ${basePat}^4, ${basePat}^3, ${basePat}^2, ${basePat}^1, ${basePat}^0`, a: [4, 3, 2, 1, 0].map(e => fmt(basePat ** e)).join(", "), note: `Divide by ${basePat} each step`,
      html: k => `<div class="stack"><div>Complete the pattern of powers of <b>${basePat}</b>:</div><table class="rtbl"><tr><th>${expHtml(basePat, 4)}</th><th>${expHtml(basePat, 3)}</th><th>${expHtml(basePat, 2)}</th><th>${expHtml(basePat, 1)}</th><th>${expHtml(basePat, 0)}</th></tr><tr><td>${fmt(basePat ** 4)}</td><td>${fmt(basePat ** 3)}</td><td>${blank(k, fmt(basePat ** 2), "xs")}</td><td>${blank(k, String(basePat), "xs")}</td><td>${blank(k, "1", "xs")}</td></tr></table></div>` },
    ...cmps.map(({ b1, e1, b2, e2, v1, v2, sym }) => ({
      q: `Compare ${b1}^${e1} and ${b2}^${e2}`, a: sym, note: `${fmt(v1)} ${sym} ${fmt(v2)}`,
      html: k => cellbox(k, `Write <b>&lt;</b>, <b>&gt;</b>, or <b>=</b>.`, `<div class="row" style="justify-content:center">${expHtml(b1, e1)}${cmpbox(k, sym)}${expHtml(b2, e2)}</div>`, "", `${fmt(v1)} ${sym} ${fmt(v2)}`)
    })),
    { q: `${errName} says ${errB.b}^${errB.e} = ${errB.b * errB.e}. Explain the error and find the correct value.`, a: fmt(errB.b ** errB.e), note: `${errB.b}^${errB.e} means multiply ${errB.b} by itself ${errB.e} times, not ${errB.b} × ${errB.e}`,
      html: k => cellbox(k, `${errName} wrote <b>${expHtml(errB.b, errB.e)} = ${errB.b * errB.e}</b>. Explain the mistake and give the right answer.`, "", `<div class="row"><span>Correct value:</span>${blank(k, fmt(errB.b ** errB.e), "s")}</div>${wline(k)}`, `${Array(errB.e).fill(errB.b).join("×")} = ${fmt(errB.b ** errB.e)}`) },
    { q: `Find the missing exponent: ${missE.b}^___ = ${fmt(missE.val)}`, a: String(missE.e), note: `${Array(missE.e).fill(missE.b).join("×")} = ${fmt(missE.val)}`,
      html: k => cellbox(k, `Find the missing exponent:`, `<div class="row" style="justify-content:center;font-size:16pt">${missE.b}<sup>${blank(k, String(missE.e), "xs")}</sup> = ${fmt(missE.val)}</div>`, "", `${Array(missE.e).fill(missE.b).join("×")} = ${fmt(missE.val)}`) },
    multiOrSum
  ];
  recItems(ctx, 3, it3, true);
  const s3 = sheet(ctx, 3, t, "Patterns and reasoning", "Use exponent patterns and repeated multiplication to solve each problem.",
    k => wpCells(lettered(it3.map(it => it.html(k))), ROWS3),
    [`<span>${expHtml(2, 3)} = 8 and ${expHtml(3, 2)} = 9, so ${expHtml(2, 3)} &lt; ${expHtml(3, 2)}.</span>`, "2^3 = 8 < 3^2 = 9."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "6.NS.3.a", strand: "NS", title: "Exponents", levels: ["Exponential and expanded form", "Evaluate powers (including 0 and 1)", "Patterns and reasoning"], build: buildNS3a });

// ---------------------------------------------------------------- 6.NS.3.b  Perfect squares (1^2 to 25^2)
function buildNS3b(ctx) {
  const t = "Perfect Squares";
  // L1: Square grid models (1^2 to 12^2)
  const g1 = ctx.gen(6, rng => rng.int(1, 12), n => `ns3b1:${n}`);
  const it1 = g1.map(n => ({
    q: `A ${n}-by-${n} square grid. Write as a power and find the perfect square.`,
    a: `${n}^2 = ${n * n}`, note: `${n} × ${n} = ${n * n}`,
    html: k => `<div class="hpair"><div class="svgwrap">${squareGrid(n, n, 72)}</div><div class="stack"><div class="small">${n} ${n === 1 ? "row" : "rows"} of ${n}</div><div class="row"><span>Power:</span>${blank(k, expHtml(n, 2), "xs")}</div><div class="row"><span>Value:</span>${blank(k, String(n * n), "xs")}</div></div></div>`
  }));
  recItems(ctx, 1, it1);
  const s1 = sheet(ctx, 1, t, "Square models", "Each grid forms a square. Write the exponential form and the total number of unit squares (the perfect square).",
    k => wpCells(numbered(it1.map(it => it.html(k))), ROWS3),
    [`<span class="svgwrap">${squareGrid(4, 4, 48)}</span><span>4 rows of 4 = ${expHtml(4, 2)} = <b>16</b>. 16 is a perfect square.</span>`, "4 × 4 = 4^2 = 16."], PB);

  // L2: Perfect squares 1^2..25^2 (both directions: n^2 -> val, val -> n^2)
  const sqA = ctx.gen(6, rng => rng.int(1, 25), n => `ns3b2a:${n}`);
  const sqB = ctx.gen(6, rng => rng.int(2, 25), n => `ns3b2b:${n}`);
  const it2 = [
    ...sqA.map(n => ({ q: `Evaluate ${n}^2`, a: String(n * n), note: `${n} × ${n} = ${n * n}`, n })),
    ...sqB.map(n => ({ q: `Write ${n * n} as a whole number squared`, a: `${n}^2`, note: `${n} × ${n} = ${n * n}`, n }))
  ];
  recItems(ctx, 2, it2);
  const s2 = sheet(ctx, 2, t, "Perfect squares to 20²", "Find each perfect square (Part A), then write each perfect square using an exponent of 2 (Part B).",
    k => part("Part A", "", "Find the value of each square.") +
      g2(it2.slice(0, 6).map((it, i) => eqrow(i + 1, `${expHtml(it.n, 2)}${EQ}${blank(k, it.a, "s")}`, k, it.note))) +
      part("Part B", "margin-top:10pt", "Write each perfect square as a base squared.") +
      g2(it2.slice(6).map((it, i) => eqrow(i + 7, `<span>${it.n * it.n}</span>${EQ}${blank(k, expHtml(it.n, 2), "s")}`, k, it.note))),
    [exParts([["Square it:", `${expHtml(13, 2)} = 13 × 13 = <b>169</b>`], ["Find the base:", `225 = <b>${expHtml(15, 2)}</b>`]]), "13^2 = 169; 225 = 15^2."]);

  // L3: Parametric sequences, square areas, tile mosaics, and consecutive-odd-difference patterns
  const N = namer(ctx);
  const seqStart = ctx.gen(1, rng => rng.int(1, 20), s => `ns3b3s:${s}`)[0];
  const areaItems = ctx.gen(2, rng => {
    const side = rng.int(6, 25);
    const tpl = rng.pick([
      { obj: "square patio", unit: "feet", sqUnit: "sq ft" },
      { obj: "square garden", unit: "yards", sqUnit: "sq yd" },
      { obj: "square rug", unit: "feet", sqUnit: "sq ft" },
      { obj: "square poster", unit: "cm", sqUnit: "sq cm" },
      { obj: "square deck", unit: "meters", sqUnit: "sq m" },
      { obj: "square canvas", unit: "inches", sqUnit: "sq in" },
      { obj: "square courtyard", unit: "meters", sqUnit: "sq m" }
    ]);
    return { side, area: side * side, ...tpl, id: `ns3b3a:${side}:${tpl.obj}` };
  }, x => x.id);
  const sideItems = ctx.gen(2, rng => {
    const side = rng.int(5, 25);
    const area = side * side;
    const tpl = rng.pick([
      { txt: `A square floor has an area of <b>${area} square feet</b>. <b>What is the length of one side?</b>`, unit: "feet" },
      { txt: `A square playground covers <b>${area} square meters</b>. <b>How long is each side?</b>`, unit: "meters" },
      { txt: `${N()}'s square mosaic uses <b>${area} square tiles</b>. <b>How many tiles are along one edge?</b>`, unit: "tiles" },
      { txt: `A square quilt is made of <b>${area} fabric squares</b>. <b>How many squares wide is the quilt?</b>`, unit: "squares" },
      { txt: `A square mural has an area of <b>${area} square inches</b>. <b>Find its side length.</b>`, unit: "inches" },
      { txt: `${N()} arranged <b>${area} wooden blocks</b> into a solid square. <b>How many blocks are in each row?</b>`, unit: "blocks" }
    ]);
    return { side, area, ...tpl, id: `ns3b3d:${side}:${tpl.unit}` };
  }, x => x.id);
  const oddK = ctx.gen(1, rng => rng.int(4, 22), k => `ns3b3odd:${k}`)[0];
  const prev2 = (oddK - 2) ** 2, prev1 = (oddK - 1) ** 2, cur = oddK ** 2, nextSq = (oddK + 1) ** 2;
  const d1 = prev1 - prev2, d2 = cur - prev1, d3 = nextSq - cur;

  const it3 = [
    { q: `Continue the perfect square sequence: ${seqStart ** 2}, ${(seqStart + 1) ** 2}, ${(seqStart + 2) ** 2}, ___, ___`, a: `${(seqStart + 3) ** 2}, ${(seqStart + 4) ** 2}`, note: `${seqStart + 3}² and ${seqStart + 4}²`,
      html: k => cellbox(k, `Find the next two perfect squares in the pattern:`, `<div class="row"><b>${seqStart ** 2}, ${(seqStart + 1) ** 2}, ${(seqStart + 2) ** 2},</b> ${blank(k, String((seqStart + 3) ** 2), "xs")}, ${blank(k, String((seqStart + 4) ** 2), "xs")}</div>`, "", `${seqStart + 3}² and ${seqStart + 4}²`) },
    { q: `A ${areaItems[0].obj} has sides of ${areaItems[0].side} ${areaItems[0].unit}. What is its area?`, a: `${areaItems[0].area} ${areaItems[0].sqUnit}`, note: `${areaItems[0].side}² = ${areaItems[0].area}`,
      html: k => wpBody(k, { text: `A ${areaItems[0].obj} has sides of <b>${areaItems[0].side} ${areaItems[0].unit}</b>. <b>What is its area?</b>`, unit: areaItems[0].sqUnit, ans: String(areaItems[0].area), steps: `${areaItems[0].side} × ${areaItems[0].side} = ${areaItems[0].area}` }) },
    { q: htmlText(sideItems[0].txt), a: `${sideItems[0].side} ${sideItems[0].unit}`, note: `${sideItems[0].side}² = ${sideItems[0].area}`,
      html: k => wpBody(k, { text: sideItems[0].txt, unit: sideItems[0].unit, ans: String(sideItems[0].side), steps: `${sideItems[0].side} × ${sideItems[0].side} = ${sideItems[0].area}` }) },
    { q: `The gaps between ${prev2}, ${prev1}, ${cur} are +${d1}, +${d2}. Use the odd-number pattern to find ${cur} + ${d3}.`, a: `${nextSq} (${oddK + 1}²)`, note: `Consecutive odd differences: +${d1}, +${d2}, +${d3}`,
      html: k => cellbox(k, `The gaps between ${prev2}, ${prev1}, ${cur} are <b>+${d1}, +${d2}</b>. Use the odd-number pattern to find the next square.`, "", `<div class="row"><span>${cur} + ${d3} =</span>${blank(k, String(nextSq), "xs")}<span>=</span>${blank(k, expHtml(oddK + 1, 2), "xs")}</div>`, `Consecutive odd numbers: ${oddK + 1}² = ${nextSq}`) },
    { q: htmlText(sideItems[1].txt), a: `${sideItems[1].side} ${sideItems[1].unit}`, note: `${sideItems[1].side}² = ${sideItems[1].area}`,
      html: k => wpBody(k, { text: sideItems[1].txt, unit: sideItems[1].unit, ans: String(sideItems[1].side), steps: `${sideItems[1].side}² = ${sideItems[1].area}` }) },
    { q: `A ${areaItems[1].obj} has side length ${areaItems[1].side} ${areaItems[1].unit}. Find its area.`, a: `${areaItems[1].area} ${areaItems[1].sqUnit}`, note: `${areaItems[1].side}² = ${areaItems[1].area}`,
      html: k => wpBody(k, { text: `A ${areaItems[1].obj} has side length <b>${areaItems[1].side} ${areaItems[1].unit}</b>. <b>Find its area.</b>`, unit: areaItems[1].sqUnit, ans: String(areaItems[1].area), steps: `${areaItems[1].side} × ${areaItems[1].side} = ${areaItems[1].area}` }) }
  ];
  recItems(ctx, 3, it3, true);
  const s3 = sheet(ctx, 3, t, "Patterns and square areas", "Use perfect squares up to 25² = 625 to solve each problem.",
    k => wpCells(lettered(it3.map(it => it.html(k))), ROWS3),
    [`<span>A square with area 144 sq ft has side length <b>12 ft</b> because 12 × 12 = 144.</span>`, "12^2 = 144."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "6.NS.3.b", strand: "NS", title: "Perfect Squares", levels: ["Square models", "Perfect squares to 20²", "Patterns and square areas"], build: buildNS3b });

// ---------------------------------------------------------------- 6.NS.3.c  Justify whether 0-400 is a perfect square
function buildNS3c(ctx) {
  const t = "Is It a Perfect Square?";
  const isSq = n => { const r = Math.round(Math.sqrt(n)); return r * r === n; };

  // L1: Yes/No classification (0 to 100) — full range of non-squares 2..99
  const y1 = ctx.gen(4, rng => rng.int(0, 10) ** 2, v => `ns3c1y:${v}`);
  const n1 = ctx.gen(4, rng => { const v = rng.int(2, 99); return isSq(v) ? null : v; }, v => `ns3c1n:${v}`);
  const mix1 = ctx.rng.shuffle([...y1, ...n1]);
  const it1 = mix1.map(v => {
    const ok = isSq(v), r = Math.floor(Math.sqrt(v));
    return { q: `Is ${v} a perfect square?`, a: ok ? `Yes (${r}²)` : `No (between ${r}² and ${r + 1}²)`, note: ok ? `${r} × ${r} = ${v}` : `${r}² = ${r * r} and ${r + 1}² = ${(r + 1) ** 2}`, v, ok, r };
  });
  recItems(ctx, 1, it1);
  const s1 = sheet(ctx, 1, t, "Circle Yes or No (0–100)", "Decide whether each number is a perfect square. Circle Yes or No, and prove it on the line.",
    k => `<div class="qrows">${it1.map((it, i) => `<div class="mrow"><span class="qn">${i + 1})</span><span style="min-width:0.65in;font-size:16pt;font-weight:700">${it.v}</span>${words(k, ["Yes", "No"], it.ok ? 0 : 1)}<span class="small" style="margin-left:8pt">Why:</span>${blank(k, it.note, "l")}</div>`).join("")}</div>`,
    [`<span><b>36</b> → Yes (6 × 6 = 36). &nbsp; <b>20</b> → No (4² = 16 and 5² = 25, so 20 cannot form a square).</span>`, "36 is 6^2; 20 is between 4^2 and 5^2."]);

  // L2: 100 to 400 with justification — full range of non-squares 101..399
  const y2 = ctx.gen(4, rng => rng.int(10, 20) ** 2, v => `ns3c2y:${v}`);
  const n2 = ctx.gen(4, rng => { const v = rng.int(101, 399); return isSq(v) ? null : v; }, v => `ns3c2n:${v}`);
  const mix2 = ctx.rng.shuffle([...y2, ...n2]);
  const it2 = mix2.map(v => {
    const ok = isSq(v), r = Math.floor(Math.sqrt(v));
    return { q: `Is ${v} a perfect square? Justify.`, a: ok ? `Yes (${r} × ${r} = ${v})` : `No (between ${r}²=${r * r} and ${r + 1}²=${(r + 1) ** 2})`, note: ok ? `${r}² = ${v}` : `${r * r} < ${v} < ${(r + 1) ** 2}`, v, ok, r };
  });
  recItems(ctx, 2, it2);
  const s2 = sheet(ctx, 2, t, "Justify (100–400)", "Decide whether each number up to 400 is a perfect square. Justify using a product or the two nearest squares.",
    k => `<div class="qrows">${it2.map((it, i) => `<div class="mrow"><span class="qn">${i + 1})</span><span style="min-width:0.75in;font-size:16pt;font-weight:700">${it.v}</span>${words(k, ["Yes", "No"], it.ok ? 0 : 1)}<span class="small" style="margin-left:8pt">Reason:</span>${blank(k, it.note, "l")}</div>`).join("")}</div>`,
    [`<span><b>289</b> → Yes (17 × 17 = 289). &nbsp; <b>200</b> → No (14² = 196 and 15² = 225).</span>`, "289 = 17^2; 200 is between 196 and 225."]);

  // L3: Parametric deeper reasoning (tile arrangement, multi-select, error analysis, conceptual, bounds, next square)
  const N = namer(ctx);
  const tileChk = ctx.gen(1, rng => {
    const yes = rng.next() < 0.35;
    const n = yes ? rng.int(4, 18) ** 2 : rng.int(10, 260);
    if (!yes && isSq(n)) return null;
    const r = Math.floor(Math.sqrt(n));
    return { n, ok: isSq(n), r, id: `ns3c3t:${n}` };
  }, x => x.id)[0];

  const multiSet = ctx.gen(1, rng => {
    const ys = new Set();
    while (ys.size < 3) ys.add(rng.int(1, 20) ** 2);
    const ns = new Set();
    while (ns.size < 3) {
      const v = rng.int(6, 395);
      if (!isSq(v) && !ys.has(v)) ns.add(v);
    }
    const all = rng.shuffle([...ys, ...ns]);
    const okIdx = all.map((v, i) => isSq(v) ? i : -1).filter(i => i >= 0);
    const okVals = all.filter(isSq);
    return { all, okIdx, okVals, id: `ns3c3m:${all.slice().sort((a, b) => a - b).join(",")}` };
  }, x => x.id)[0];

  const errItem = ctx.gen(1, rng => {
    const who = N();
    const kind = rng.int(0, 2);
    let n, claim;
    if (kind === 0) {
      const b = rng.int(3, 13);
      n = 2 * b * b; // e.g., 18, 32, 50, 72, 98, 128, 162, 200, 242, 288, 338
      claim = `2 × ${b * b} = ${n} and ${b * b} is a square`;
    } else if (kind === 1) {
      const k = rng.int(3, 18);
      n = k * (k + 1);
      claim = `${k} × ${k + 1} = ${n}`;
    } else {
      const m = rng.pick([20, 30, 40, 50, 60, 70, 80, 90, 120, 150, 180, 200, 240, 250, 300, 350]);
      n = m;
      claim = `${n} ends in 0`;
    }
    if (isSq(n)) return null;
    const r = Math.floor(Math.sqrt(n));
    return { who, n, claim, r, id: `ns3c3e:${n}:${kind}` };
  }, x => x.id)[0];

  const specialQ = ctx.gen(1, rng => {
    const kind = rng.int(0, 3);
    if (kind === 0) return { q: `Is 0 a perfect square? Explain.`, txt: `Is <b>0</b> a perfect square? Explain using multiplication.`, ok: 0, a: "Yes (0 × 0 = 0)", note: "0 × 0 = 0, so 0 = 0².", id: `ns3c3sp:0:${rng.int(1, 5)}` };
    if (kind === 1) return { q: `Is 1 a perfect square? Explain.`, txt: `Is <b>1</b> a perfect square? Explain using multiplication.`, ok: 0, a: "Yes (1 × 1 = 1)", note: "1 × 1 = 1, so 1 = 1².", id: `ns3c3sp:1:${rng.int(1, 5)}` };
    if (kind === 2) {
      const b = rng.int(6, 19);
      const n = b * b + 1;
      return { q: `Is ${n} a perfect square? Explain.`, txt: `Is <b>${n}</b> a perfect square? Explain using nearby squares.`, ok: 1, a: `No (${b}²=${b * b}, ${b + 1}²=${(b + 1) ** 2})`, note: `${b}² = ${b * b} and ${b + 1}² = ${(b + 1) ** 2}, so ${n} is between them.`, id: `ns3c3sp:2:${n}` };
    }
    const b = rng.int(11, 20);
    const n = b * b;
    return { q: `Is ${n} a perfect square? Explain.`, txt: `Is <b>${n}</b> a perfect square? Explain using multiplication.`, ok: 0, a: `Yes (${b} × ${b} = ${n})`, note: `${b} × ${b} = ${n}, so ${n} = ${b}².`, id: `ns3c3sp:3:${n}` };
  }, x => x.id)[0];

  const boundN = ctx.gen(1, rng => { const v = rng.int(5, 395); return isSq(v) ? null : v; }, v => `ns3c3bd:${v}`)[0];
  const addN = ctx.gen(1, rng => { const v = rng.int(6, 360); return isSq(v) ? null : v; }, v => `ns3c3ad:${v}`)[0];
  const rBound = Math.floor(Math.sqrt(boundN));
  const rAdd = Math.floor(Math.sqrt(addN)), nxAdd = (rAdd + 1) ** 2;

  const it3 = [
    { q: `Can ${tileChk.n} square tiles be arranged into a solid square with no tiles left over? Explain.`, a: tileChk.ok ? `Yes (${tileChk.r}×${tileChk.r})` : "No", note: tileChk.ok ? `${tileChk.r}² = ${tileChk.n}` : `Nearest squares: ${tileChk.r ** 2} and ${(tileChk.r + 1) ** 2}`,
      html: k => cellbox(k, `Can <b>${tileChk.n}</b> square tiles form a solid square with none left over? Explain.`, `<div class="row">${words(k, ["Yes", "No"], tileChk.ok ? 0 : 1)}</div>`, wline(k), tileChk.ok ? `${tileChk.r} × ${tileChk.r} = ${tileChk.n}.` : `Nearest squares: ${tileChk.r ** 2} and ${(tileChk.r + 1) ** 2}.`) },
    { q: `Circle ALL perfect squares: ${multiSet.all.join(", ")}.`, a: multiSet.okVals.join(", "), note: multiSet.okVals.map(v => `${v}=${Math.round(Math.sqrt(v))}²`).join(", "),
      html: k => cellbox(k, `Circle <b>every</b> perfect square.`, `<div class="mc1">${choices(k, multiSet.all.map(String), multiSet.okIdx, "")}</div>`, "", multiSet.okVals.map(v => `${v}=${Math.round(Math.sqrt(v))}²`).join(", ")) },
    { q: `${errItem.who} says ${errItem.n} is a perfect square because ${errItem.claim}. Explain why that is wrong.`, a: `No (${errItem.r}²=${errItem.r ** 2}, ${errItem.r + 1}²=${(errItem.r + 1) ** 2})`, note: `A perfect square needs two EQUAL whole-number factors.`,
      html: k => cellbox(k, `${errItem.who} says <b>${errItem.n}</b> is a perfect square because ${errItem.claim}. Explain why ${errItem.n} is NOT a perfect square.`, "", wline(k), `${errItem.r}² = ${errItem.r ** 2} and ${errItem.r + 1}² = ${(errItem.r + 1) ** 2}; no whole number times itself equals ${errItem.n}.`) },
    { q: specialQ.q, a: specialQ.a, note: specialQ.note,
      html: k => cellbox(k, specialQ.txt, `<div class="row">${words(k, ["Yes", "No"], specialQ.ok)}</div>`, wline(k), specialQ.note) },
    { q: `Between which two consecutive perfect squares does ${boundN} lie?`, a: `${rBound * rBound} and ${(rBound + 1) ** 2}`, note: `${rBound}² = ${rBound * rBound} and ${rBound + 1}² = ${(rBound + 1) ** 2}`,
      html: k => cellbox(k, `Between which two consecutive perfect squares does <b>${boundN}</b> lie?`, "", `<div class="row">${blank(k, String(rBound * rBound), "xs")}<span>&lt; ${boundN} &lt;</span>${blank(k, String((rBound + 1) ** 2), "xs")}</div>`, `${rBound}² = ${rBound * rBound} and ${rBound + 1}² = ${(rBound + 1) ** 2}`) },
    { q: `How many more tiles must you add to ${addN} tiles to build the next perfect square?`, a: `${nxAdd - addN} tiles`, note: `Next square is ${nxAdd} (${rAdd + 1}²)`,
      html: k => wpBody(k, { text: `How many more tiles must you add to <b>${addN} tiles</b> to build the next perfect square?`, unit: "tiles", ans: String(nxAdd - addN), steps: `Next square is ${nxAdd}; ${nxAdd} − ${addN} = ${nxAdd - addN}` }) }
  ];
  recItems(ctx, 3, it3, true);
  const s3 = sheet(ctx, 3, t, "Prove and reason", "Use models, factors, and nearby squares to justify each answer.",
    k => wpCells(lettered(it3.map(it => it.html(k))), ROWS3),
    [`<span>A perfect square is the product of a whole number with itself (n × n).</span>`, "Perfect square = n × n."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "6.NS.3.c", strand: "NS", title: "Is It a Perfect Square?", levels: ["Circle Yes or No (0–100)", "Justify (100–400)", "Prove and reason"], build: buildNS3c });

// ---------------------------------------------------------------- 6.NS.3.d  Powers of 10 with whole-number exponents
function buildNS3d(ctx) {
  const t = "Powers of 10";
  const PV_NAMES = [
    ["one", 0], ["ten", 1], ["hundred", 2], ["thousand", 3], ["ten thousand", 4],
    ["hundred thousand", 5], ["million", 6], ["ten million", 7], ["hundred million", 8], ["billion", 9]
  ];

  // L1: Powers of 10 chart (varying blank rows) + practice across 10^0..10^9
  const tblStart = ctx.rng.pick([0, 1]);
  const tblExps = range(tblStart, tblStart + 5);
  const blankSet = new Set(ctx.rng.shuffle(tblExps.slice()).slice(0, 3));
  const exps1 = ctx.gen(6, rng => rng.int(0, 9), e => `ns3d1:${e}`);
  const it1 = exps1.map(e => ({ q: `Write 10^${e} in standard form`, a: fmt(10 ** e), note: `1 followed by ${e} ${e === 1 ? "zero" : "zeros"}`, e }));
  recItems(ctx, 1, it1);
  const s1 = sheet(ctx, 1, t, "Standard and exponential form", "Complete the powers-of-10 chart, then write each power of 10 in standard form.",
    k => `<table class="tbl" style="width:100%;margin-bottom:10pt"><tr><th>Power</th><th>Expanded Form</th><th>Standard Form</th><th>Zeros</th></tr>` +
      tblExps.map(e => `<tr><td>${expHtml(10, e)}</td><td>${e === 0 ? "1" : e === 1 ? "10" : Array(e).fill("10").join(" × ")}</td><td>${blankSet.has(e) ? blank(k, fmt(10 ** e), "m") : fmt(10 ** e)}</td><td>${blankSet.has(e) ? blank(k, String(e), "xs") : e}</td></tr>`).join("") +
      `</table>` +
      part("Practice", "", "Write each power of 10 in standard form.") +
      g2(it1.map((it, i) => eqrow(i + 1, `${expHtml(10, it.e)}${EQ}${blank(k, it.a, "m")}`, k, it.note))),
    [`<span>${expHtml(10, 4)} = 10 × 10 × 10 × 10 = <b>10,000</b> (4 zeros). &nbsp; ${expHtml(10, 0)} = <b>1</b> (0 zeros).</span>`, "10^4 = 10,000; 10^0 = 1."]);

  // L2: Standard / word / product form -> power of 10 (10^0..10^9) & multiply whole numbers by powers of 10
  const p2a = ctx.gen(6, (rng, idx) => {
    const e = rng.int(0, 9);
    const form = idx < 3 ? "std" : (idx === 3 && e >= 2 && e <= 5 ? "prod" : (rng.next() < 0.5 && e >= 1 ? "word" : "std"));
    const disp = form === "std" ? fmt(10 ** e) : form === "prod" ? Array(e).fill("10").join(" × ") : `one ${PV_NAMES[e][0]}`;
    return { e, form, disp, id: `ns3d2a:${form}:${e}` };
  }, x => x.id);
  const p2b = ctx.gen(6, rng => {
    const n = rng.int(2, 95), e = rng.int(1, 6);
    if (n * (10 ** e) > 99000000) return null;
    return { n, e, id: `ns3d2b:${n}x10^${e}` };
  }, x => x.id);
  const it2 = [
    ...p2a.map(({ e, disp }) => ({ q: `Write ${disp} as a power of 10`, a: `10^${e}`, note: `${e} ${e === 1 ? "zero" : "zeros"} → 10^${e}`, e, disp })),
    ...p2b.map(({ n, e }) => ({ q: `Evaluate ${n} × 10^${e}`, a: fmt(n * (10 ** e)), note: `${n} × ${fmt(10 ** e)}`, n, e }))
  ];
  recItems(ctx, 2, it2);
  const s2 = sheet(ctx, 2, t, "Place-value patterns", "Write each number as a power of 10 (Part A), then use powers of 10 to find each product (Part B).",
    k => part("Part A", "", "Write as a power of 10.") +
      g2(it2.slice(0, 6).map((it, i) => eqrow(i + 1, `<span>${it.disp}</span>${EQ}${blank(k, expHtml(10, it.e), "xs")}`, k, it.note))) +
      part("Part B", "margin-top:10pt", "Multiply using place-value patterns.") +
      g2(it2.slice(6).map((it, i) => eqrow(i + 7, `<span>${it.n} × ${expHtml(10, it.e)}</span>${EQ}${blank(k, it.a, "m")}`, k, it.note))),
    [exParts([["To power of 10:", `1,000,000 = <b>${expHtml(10, 6)}</b>`], ["Multiply:", `7 × ${expHtml(10, 3)} = <b>7,000</b>`]]), "1,000,000 = 10^6; 7 × 10^3 = 7,000."]);

  // L3: Parametric reasoning, word forms (up to billion), 4/5-digit expanded forms, and relative size
  const N = namer(ctx);
  const reason10 = ctx.gen(1, rng => {
    const kind = rng.int(0, 2);
    if (kind === 0) {
      const top = rng.int(3, 5);
      return {
        q: `Explain why 10^0 = 1 using the pattern 10^${top} down to 10^0.`,
        a: "Each step divides by 10; 10 ÷ 10 = 1", note: `Divide by 10 each step → 10 ÷ 10 = 1`,
        html: k => cellbox(k, `Use the pattern <b>${expHtml(10, top)} = ${fmt(10 ** top)}</b> down to <b>${expHtml(10, 1)} = 10</b> to explain why <b>${expHtml(10, 0)} = 1</b>.`, "", wline(k), "Each time the exponent drops by 1, divide by 10: 10 ÷ 10 = 1."),
        id: `ns3d3r:0:${top}`
      };
    }
    if (kind === 1) {
      const e = rng.int(2, 7), who = N();
      return {
        q: `${who} says 10^${e} = ${e * 10}. Explain the error and find the correct value.`,
        a: fmt(10 ** e), note: `10^${e} = 1 followed by ${e} zeros = ${fmt(10 ** e)}`,
        html: k => cellbox(k, `${who} wrote <b>${expHtml(10, e)} = ${e * 10}</b>. Explain the mistake and give the correct value.`, "", `<div class="row"><span>Correct:</span>${blank(k, fmt(10 ** e), "m")}</div>${wline(k)}`, `10^${e} multiplies ${e} tens → ${fmt(10 ** e)}.`),
        id: `ns3d3r:1:${e}`
      };
    }
    const e = rng.int(2, 8);
    return {
      q: `How many zeros are in the standard form of 10^${e}? Write it in standard form.`,
      a: `${e} zeros; ${fmt(10 ** e)}`, note: `Exponent = number of zeros`,
      html: k => cellbox(k, `How many zeros are in <b>${expHtml(10, e)}</b>? Write it in standard form.`, "", `<div class="row"><span>Zeros:</span>${blank(k, String(e), "xs")}<span>Value:</span>${blank(k, fmt(10 ** e), "m")}</div>`, `${e} zeros → ${fmt(10 ** e)}`),
      id: `ns3d3r:2:${e}`
    };
  }, x => x.id)[0];

  const pvPick = ctx.gen(2, rng => rng.pick(PV_NAMES.slice(2)), x => `ns3d3p:${x[1]}`);
  const expNums = ctx.gen(2, (rng, idx) => {
    const digits = idx === 0 ? 4 : rng.pick([4, 5]);
    const lo = 10 ** (digits - 1), hi = 10 ** digits - 1;
    const num = rng.int(lo, hi);
    const s = String(num);
    const zeros = [...s].filter(c => c === "0").length;
    if (zeros === 0 || zeros >= digits - 1) return null; // ensure 1–2 zero digits for interesting expanded form
    return num;
  }, num => `ns3d3n:${num}`);

  const timesQ = ctx.gen(1, rng => {
    const b = rng.int(0, 6), diff = rng.int(1, Math.min(5, 9 - b)), a = b + diff;
    return { a, b, diff, val: fmt(10 ** diff), id: `ns3d3t:${a}:${b}` };
  }, x => x.id)[0];

  const it3 = [
    reason10,
    ...pvPick.map(([nm, e]) => ({
      q: `Write "one ${nm}" as a power of 10 and in standard form.`, a: `10^${e} = ${fmt(10 ** e)}`, note: `${e} zeros`,
      html: k => cellbox(k, `Write <b>one ${nm}</b> as a power of 10 and in standard form.`, "", `<div class="row">${blank(k, expHtml(10, e), "xs")}${EQ}${blank(k, fmt(10 ** e), "m")}</div>`)
    })),
    ...expNums.map(num => {
      const ds = String(num).split("").map(Number);
      const top = ds.length - 1;
      const parts = ds.map((d, i) => d ? `${d}×10^${top - i}` : null).filter(Boolean).join(" + ");
      const partsH = ds.map((d, i) => d ? `${d}×${expHtml(10, top - i)}` : null).filter(Boolean).join(" + ");
      return {
        q: `Write ${fmt(num)} using powers of 10.`, a: parts, note: "Place value × power of 10",
        html: k => cellbox(k, `Write <b>${fmt(num)}</b> in expanded form using powers of 10.`, "", `<div class="row">${blank(k, partsH, "xl")}</div>`)
      };
    }),
    { q: `How many times greater is 10^${timesQ.a} than 10^${timesQ.b}?`, a: `${timesQ.val} times (10^${timesQ.diff})`, note: `${fmt(10 ** timesQ.a)} ÷ ${fmt(10 ** timesQ.b)} = ${timesQ.val}`,
      html: k => wpBody(k, { text: `How many times greater is <b>${expHtml(10, timesQ.a)}</b> than <b>${expHtml(10, timesQ.b)}</b>?`, unit: "times", ans: timesQ.val, steps: `${fmt(10 ** timesQ.a)} ÷ ${fmt(10 ** timesQ.b)} = ${timesQ.val} (10^${timesQ.diff})` }) }
  ];
  recItems(ctx, 3, it3, true);
  const s3 = sheet(ctx, 3, t, "Expanded form and place-value reasoning", "Use powers of 10 and place-value patterns to answer each question.",
    k => wpCells(lettered(it3.map(it => it.html(k))), ROWS3),
    [`<span>3,405 = 3×${expHtml(10, 3)} + 4×${expHtml(10, 2)} + 5×${expHtml(10, 0)}.</span>`, "3,405 = 3×10^3 + 4×10^2 + 5×10^0."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "6.NS.3.d", strand: "NS", title: "Powers of 10", levels: ["Standard and exponential form", "Place-value patterns", "Expanded form and place-value reasoning"], build: buildNS3d });

// ---------------------------------------------------------------- 6.NS.3  Parent Review
function buildNS3(ctx) {
  const isSq = n => { const r = Math.round(Math.sqrt(n)); return r * r === n; };
  const mk = (lvl) => {
    const pow = ctx.gen(1, rng => {
      const b = rng.int(2, 15), e = lvl === 1 ? rng.int(2, 4) : rng.int(0, 6);
      if (b ** e > 100000) return null;
      return { b, e, id: `ns3r_a:${lvl}:${b}^${e}` };
    }, x => x.id)[0];
    const sq = ctx.gen(1, rng => rng.int(lvl === 1 ? 3 : 8, 25), s => `ns3r_b:${lvl}:${s}`)[0];
    const g = ctx.gen(1, rng => rng.int(2, 11), n => `ns3r_g:${lvl}:${n}`)[0];
    const chk = ctx.gen(1, rng => {
      const yes = rng.next() < 0.5;
      const v = yes ? rng.int(lvl === 1 ? 2 : 10, 20) ** 2 : rng.int(lvl === 1 ? 6 : 101, 399);
      if (!yes && isSq(v)) return null;
      return v;
    }, v => `ns3r_c:${lvl}:${v}`)[0];
    const isP = isSq(chk), rr = Math.floor(Math.sqrt(chk));
    const p10 = ctx.gen(1, rng => rng.int(0, 9), e => `ns3r_d:${lvl}:${e}`)[0];
    const m10 = ctx.gen(1, rng => {
      const n = rng.int(2, 85), e = rng.int(1, 5);
      return { n, e, id: `ns3r_e:${lvl}:${n}x10^${e}` };
    }, x => x.id)[0];

    const powStep = pow.e === 0 ? "Any nonzero base to 0 is 1" : pow.e === 1 ? `${pow.b}` : Array(pow.e).fill(pow.b).join(" × ");
    return [
      { q: `Evaluate ${pow.b}^${pow.e}`, a: fmt(pow.b ** pow.e), note: powStep,
        html: k => cellbox(k, `Evaluate the power:`, `<div class="row" style="justify-content:center">${expHtml(pow.b, pow.e)}${EQ}${blank(k, fmt(pow.b ** pow.e), "s")}</div>`, "", powStep) },
      { q: `Find ${sq}^2`, a: String(sq * sq), note: `${sq} × ${sq}`,
        html: k => cellbox(k, `Find the perfect square:`, `<div class="row" style="justify-content:center">${expHtml(sq, 2)}${EQ}${blank(k, String(sq * sq), "s")}</div>`, "", `${sq} × ${sq} = ${sq * sq}`) },
      { q: `Model shows a ${g}×${g} square. Write power and value.`, a: `${g}^2 = ${g * g}`, note: "",
        html: k => `<div class="hpair"><div class="svgwrap">${squareGrid(g, g, 66)}</div><div class="stack"><div>Write the square:</div><div class="row">${blank(k, expHtml(g, 2), "xs")}${EQ}${blank(k, String(g * g), "xs")}</div></div></div>` },
      { q: `Is ${chk} a perfect square? Justify.`, a: isP ? `Yes (${rr}²)` : `No (${rr}²=${rr * rr}, ${rr + 1}²=${(rr + 1) ** 2})`, note: "",
        html: k => cellbox(k, `Is <b>${chk}</b> a perfect square? Justify.`, `<div class="row">${words(k, ["Yes", "No"], isP ? 0 : 1)}${blank(k, isP ? `${rr}² = ${chk}` : `${rr * rr} < ${chk} < ${(rr + 1) ** 2}`, "m")}</div>`) },
      { q: `Write 10^${p10} in standard form.`, a: fmt(10 ** p10), note: `${p10} ${p10 === 1 ? "zero" : "zeros"}`,
        html: k => cellbox(k, `Write in standard form:`, `<div class="row" style="justify-content:center">${expHtml(10, p10)}${EQ}${blank(k, fmt(10 ** p10), "m")}</div>`) },
      { q: `Evaluate ${m10.n} × 10^${m10.e}`, a: fmt(m10.n * (10 ** m10.e)), note: "",
        html: k => cellbox(k, `Multiply using powers of 10:`, `<div class="row" style="justify-content:center"><span>${m10.n} × ${expHtml(10, m10.e)}</span>${EQ}${blank(k, fmt(m10.n * (10 ** m10.e)), "m")}</div>`) }
    ];
  };
  return buildReview(ctx, "Exponents and Perfect Squares Review", ["Mixed review", "Mixed review", "Mixed review"],
    ["Mixed review of SOL 6.NS.3 (exponents, perfect squares to 25², and powers of 10).", "Mixed review of SOL 6.NS.3. Show your work.", "Mixed review of SOL 6.NS.3. Solve and justify."],
    [[`<span>${expHtml(3, 3)} = 27 &nbsp;|&nbsp; ${expHtml(12, 2)} = 144 &nbsp;|&nbsp; ${expHtml(10, 4)} = 10,000.</span>`, "3^3=27; 12^2=144; 10^4=10,000."],
     [`<span>A perfect square equals n × n for a whole number n.</span>`, "Perfect square = n × n."],
     [`<span>Every step down in powers of 10 divides by 10, so ${expHtml(10, 0)} = 1.</span>`, "10^0 = 1."]],
    () => mk(1), () => mk(2), () => mk(3));
}
register({ code: "6.NS.3", strand: "NS", title: "Exponents and Perfect Squares Review", levels: ["Mixed review", "Mixed review", "Mixed review"], parent: ["6.NS.3.a", "6.NS.3.b", "6.NS.3.c", "6.NS.3.d"], build: buildNS3 });
