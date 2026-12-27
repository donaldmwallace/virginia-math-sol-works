// ============================================================================================
// 6.CE — COMPUTATION AND ESTIMATION (11 codes: 6.CE.1, 1.a-e; 6.CE.2, 2.a-d)
// ============================================================================================
"use strict";

function pickNonZero(rng, lo, hi) {
  let v = 0;
  while (v === 0) v = rng.int(lo, hi);
  return v;
}

// ---------------------------------------------------------------- 6.CE.1.a  Model fraction × and ÷
function buildCE1a(ctx) {
  const t = "Model Fraction Multiplication & Division";
  const areaDens = [2, 3, 4, 5, 6];
  const genArea = (k, tag) => ctx.gen(k, rng => {
    const b = rng.pick(areaDens), d = rng.pick(areaDens);
    const a = rng.int(1, b - 1), c = rng.int(1, d - 1);
    if (gcd(a, b) > 1 || gcd(c, d) > 1) return null;
    return { a, b, c, d, prod: new Q(a * c, b * d), id: `${tag}:${a}/${b}x${c}/${d}` };
  }, x => x.id);

  // L1: Parametric area models a/b × c/d (b, d ∈ {2,3,4,5,6})
  const a1 = genArea(6, "ce1a1");
  const it1 = a1.map(({ a, b, c, d, prod }) => ({
    q: `Area model for ${a}/${b} × ${c}/${d}. Write the product in simplest form.`,
    a: textVal(prod), note: `${a * c}/${b * d} = ${textVal(prod)}`,
    html: k => `<div class="hpair"><div class="svgwrap">${fracAreaSVG(a, b, c, d, { w: 108, h: 76 })}</div><div class="stack"><div class="row">${frac(a, b)}${op("×")}${frac(c, d)}${EQ}${blank(k, valHtml(prod), "xs")}</div><div class="small">${a * c} double-shaded out of ${b * d}</div>${kstep(k, `${frac(a * c, b * d)} = ${valHtml(prod)}`)}</div></div>`
  }));
  recItems(ctx, 1, it1);
  const s1 = sheet(ctx, 1, t, "Area models for multiplication", "The darkest region shows the overlap of both fractions. Write each product in simplest form.",
    k => wpCells(numbered(it1.map(it => it.html(k))), ROWS3),
    [`<span class="svgwrap">${fracAreaSVG(2, 3, 3, 4, { w: 72, h: 52 })}</span><span>${frac(2, 3)} × ${frac(3, 4)}: 6 of 12 overlap → ${frac(6, 12)} = <b>${frac(1, 2)}</b>.</span>`, "2/3 × 3/4 = 6/12 = 1/2."], PB);

  // L2: Parametric bar division models w ÷ n/d with exact integer quotients (w ∈ 1..6, d ∈ 2..6,8)
  const divMod = ctx.gen(6, rng => {
    const w = rng.int(1, 6), d = rng.pick([2, 3, 4, 5, 6, 8]);
    const n = rng.int(1, d - 1);
    if (gcd(n, d) > 1) return null;
    if ((w * d) % n !== 0) return null;
    const q = (w * d) / n;
    if (q < 2 || q > 24) return null;
    return { w, n, d, q, id: `ce1a2:${w}/${n}/${d}` };
  }, x => x.id);
  const it2 = divMod.map(m => {
    const bh = m.w >= 5 ? 11 : (m.w === 4 ? 14 : 16);
    const bg = m.w >= 5 ? 2 : 4;
    return {
      q: `Use the bar model to find ${m.w} ÷ ${m.n}/${m.d} (how many ${m.n}/${m.d}s fit in ${m.w}?)`,
      a: String(m.q), note: `${m.w} wholes = ${m.w * m.d}/${m.d}; ${m.w * m.d} ÷ ${m.n} = ${m.q}`,
      html: k => `<div class="stack"><div class="small">How many ${frac(m.n, m.d, "sm")} are in <b>${m.w}</b>?</div><div class="svgwrap">${barModel(m.w * m.d, m.d, 185, bh, m.w, LIGHT, bg)}</div><div class="row"><span>${m.w}</span>${op("÷")}${frac(m.n, m.d)}${EQ}${blank(k, String(m.q), "xs")}</div>${kstep(k, `${m.w * m.d} parts ÷ ${m.n} = ${m.q}`)}</div>`
    };
  });
  recItems(ctx, 2, it2);
  const s2 = sheet(ctx, 2, t, "Bar models for division", "Each bar represents 1 whole. Count how many groups of the divisor fit into the shaded wholes.",
    k => wpCells(numbered(it2.map(it => it.html(k))), ROWS3),
    [`<span class="svgwrap">${barModel(6, 3, 110, 14, 2, LIGHT, 3)}</span><span>2 ÷ ${frac(2, 3)}: 6 thirds grouped by 2 thirds = <b>3 groups</b>.</span>`, "2 ÷ 2/3 = 3."], PB);

  // L3: Parametric number-line fraction division (d ∈ 3..12) & area model equation writing
  const nlDiv = ctx.gen(4, rng => {
    const d = rng.int(3, 12);
    if (rng.next() < 0.65) {
      // Same denominator: a/d ÷ b/d
      const b = rng.int(1, Math.floor(d / 2));
      const qMax = Math.floor(d / b);
      if (qMax < 2) return null;
      const qv = rng.int(2, qMax);
      const a = b * qv;
      if (a > d) return null;
      const ticks = d;
      return { a: [a, d], b: [b, d], q: new Q(qv, 1), ticks, dotPos: a, id: `ce1a3:s:${a}/${d}:${b}/${d}` };
    }
    // Related denominator: a1/d1 ÷ b/d where d1 divides d
    const facs = factorsOf(d).filter(f => f >= 2 && f < d);
    if (!facs.length) return null;
    const d1 = rng.pick(facs), mult = d / d1;
    const a1 = rng.int(1, d1 - 1);
    if (gcd(a1, d1) > 1) return null;
    const aScaled = a1 * mult;
    const divs = factorsOf(aScaled).filter(b => b < aScaled && b < d);
    if (!divs.length) return null;
    const b = rng.pick(divs);
    const qv = aScaled / b;
    if (qv < 2) return null;
    return { a: [a1, d1], b: [b, d], q: new Q(qv, 1), ticks: d, dotPos: aScaled, id: `ce1a3:r:${a1}/${d1}:${b}/${d}` };
  }, x => x.id);
  const matchA = genArea(2, "ce1a3m");
  const it3 = [
    ...nlDiv.map(x => ({
      q: `Use the number line to find ${x.a[0]}/${x.a[1]} ÷ ${x.b[0]}/${x.b[1]}`,
      a: textVal(x.q), note: `${textVal(x.q)} jumps of ${x.b[0]}/${x.b[1]} reach ${x.a[0]}/${x.a[1]}`,
      html: k => `<div class="stack"><div class="row">${frac(x.a[0], x.a[1])}${op("÷")}${frac(x.b[0], x.b[1])}${EQ}${blank(k, valHtml(x.q), "xs")}</div><div class="svgwrap">${numberLine({ ticks: x.ticks, below: { 0: "0", [x.ticks]: "1" }, points: { [x.dotPos]: "" }, width: 245, height: 48 })}</div>${kstep(k, `${textVal(x.q)} jumps of ${x.b[0]}/${x.b[1]}`)}</div>`
    })),
    ...matchA.map(({ a, b, c, d, prod }) => ({
      q: `Write the multiplication equation shown by the ${b}-by-${d} area model (${a} cols, ${c} rows shaded).`,
      a: `${a}/${b} × ${c}/${d} = ${textVal(prod)}`, note: `${a * c}/${b * d} = ${textVal(prod)}`,
      html: k => `<div class="hpair"><div class="svgwrap">${fracAreaSVG(a, b, c, d, { w: 96, h: 68 })}</div><div class="stack"><div class="small">Write the equation:</div><div class="row">${blank(k, `${frac(a, b)}×${frac(c, d)}=${valHtml(prod)}`, "m")}</div></div></div>`
    }))
  ];
  recItems(ctx, 3, it3, true);
  const s3 = sheet(ctx, 3, t, "Number lines and writing equations", "Use the number lines to divide fractions, and write the multiplication equation for each area model.",
    k => wpCells(lettered(it3.map(it => it.html(k))), ROWS3),
    [`<span>${frac(4, 5)} ÷ ${frac(2, 5)}: count jumps of ${frac(2, 5)} from 0 to ${frac(4, 5)} → <b>2 jumps</b>.</span>`, "4/5 ÷ 2/5 = 2."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "6.CE.1.a", strand: "CE", title: "Model Fraction Multiplication & Division", levels: ["Area models for multiplication", "Bar models for division", "Number lines and writing equations"], build: buildCE1a });

// ---------------------------------------------------------------- 6.CE.1.b  Multiply & divide fractions & mixed numbers (den <= 12)
function buildCE1b(ctx) {
  const t = "Multiply & Divide Fractions";
  const dens = [2, 3, 4, 5, 6, 8, 9, 10, 12];
  const genPairs = (k, mixed, opSym, tag) => ctx.gen(k, rng => {
    const d1 = rng.pick(dens), d2 = rng.pick(dens);
    const n1 = rng.int(1, d1 - 1), n2 = rng.int(1, d2 - 1);
    if (gcd(n1, d1) > 1 || gcd(n2, d2) > 1) return null;
    const w1 = mixed ? rng.int(1, 3) : 0, w2 = mixed ? rng.int(0, 2) : 0;
    if (mixed && w1 === 0 && w2 === 0) return null;
    const a = [w1, n1, d1], b = [w2, n2, d2];
    const qa = V(a), qb = V(b);
    const ans = opSym === "×" ? qa.mul(qb) : qa.div(qb);
    if (ans.d > 24 || ans.num() > 15) return null;
    return { a, b, qa, qb, opSym, ans, id: `${tag}:${T(a)}${opSym}${T(b)}` };
  }, x => x.id);

  // L1: Proper fractions × and ÷
  const it1 = [...genPairs(5, false, "×", "ce1b1m"), ...genPairs(5, false, "÷", "ce1b1d")].map(p => ({
    q: `${T(p.a)} ${p.opSym} ${T(p.b)}`, a: textVal(p.ans),
    note: p.opSym === "×" ? `${p.qa.n * p.qb.n}/${p.qa.d * p.qb.d} = ${textVal(p.ans)}` : `${T(p.a)} × ${p.qb.d}/${p.qb.n} = ${textVal(p.ans)}`, ...p
  }));
  recItems(ctx, 1, it1);
  const s1 = sheet(ctx, 1, t, "Proper fractions", "Multiply or divide. Write every answer in simplest form (mixed number if greater than 1).",
    k => part("Part A", "", "Multiply.") +
      g2(it1.slice(0, 5).map((it, i) => eqrow(i + 1, `${H(it.a)}${op("×")}${H(it.b)}${EQ}${ansbox(k, valHtml(it.ans), "0.85in", "0.46in")}`, k, it.note))) +
      part("Part B", "margin-top:8pt", "Divide (multiply by the reciprocal).") +
      g2(it1.slice(5).map((it, i) => eqrow(i + 6, `${H(it.a)}${op("÷")}${H(it.b)}${EQ}${ansbox(k, valHtml(it.ans), "0.85in", "0.46in")}`, k, it.note))),
    [exParts([["Multiply:", `${frac(2, 3)} × ${frac(3, 4)} = ${frac(6, 12)} = <b>${frac(1, 2)}</b>`], ["Divide:", `${frac(3, 4)} ÷ ${frac(1, 2)} = ${frac(3, 4)} × ${frac(2, 1)} = <b>1${frac(1, 2)}</b>`]]), "2/3 × 3/4 = 1/2; 3/4 ÷ 1/2 = 1 1/2."]);

  // L2: Mixed numbers & improper fractions × and ÷
  const it2 = [...genPairs(4, true, "×", "ce1b2m"), ...genPairs(4, true, "÷", "ce1b2d")].map(p => ({
    q: `${T(p.a)} ${p.opSym} ${T(p.b)}`, a: textVal(p.ans),
    note: p.opSym === "×" ? `${p.qa} × ${p.qb} = ${textVal(p.ans)}` : `${p.qa} × ${p.qb.inv()} = ${textVal(p.ans)}`, ...p
  }));
  recItems(ctx, 2, it2);
  const s2 = sheet(ctx, 2, t, "Mixed numbers and improper fractions", "Rename mixed numbers as improper fractions first. Multiply or divide, then simplify.",
    k => g2(it2.map((it, i) => eqrow(i + 1, `${H(it.a)}${op(it.opSym)}${H(it.b)}${EQ}${ansbox(k, valHtml(it.ans), "0.9in", "0.48in")}`, k, it.note))),
    [`<span>1${frac(1, 2)} ÷ ${frac(3, 4)} = ${frac(3, 2)} × ${frac(4, 3)} = ${frac(12, 6)} = <b>2</b>.</span>`, "1 1/2 ÷ 3/4 = 2."]);

  // L3: Parametric reciprocals, error analysis, mixed compute, missing factor, and two-step simplify
  const N = namer(ctx);
  const recItem = ctx.gen(1, rng => {
    const useMix = rng.next() < 0.5;
    const d = rng.pick([2, 3, 4, 5, 6, 7, 8, 9, 10, 12]);
    const n = rng.int(1, d - 1);
    if (gcd(n, d) > 1) return null;
    const w = useMix ? rng.int(1, 4) : 0;
    const fr = [w, n, d], q = V(fr);
    return { fr, q, inv: q.inv(), id: `ce1b3r:${T(fr)}` };
  }, x => x.id)[0];

  const errItem = ctx.gen(1, rng => {
    const d1 = rng.pick([2, 3, 4, 5, 6, 8]), d2 = rng.pick([2, 3, 4, 5, 6, 8]);
    const n1 = rng.int(1, d1 - 1), n2 = rng.int(1, d2 - 1);
    if (gcd(n1, d1) > 1 || gcd(n2, d2) > 1) return null;
    const q1 = new Q(n1, d1), q2 = new Q(n2, d2);
    const wrong = q1.inv().mul(q2), right = q1.div(q2);
    if (wrong.eq(right) || right.d > 16 || right.num() > 12 || wrong.d > 24) return null;
    return { who: N(), q1, q2, wrong, right, id: `ce1b3err:${q1}:${q2}` };
  }, x => x.id)[0];

  const m1 = genPairs(1, true, "×", "ce1b3x")[0];
  const m2 = genPairs(1, true, "÷", "ce1b3y")[0];

  const missItem = ctx.gen(1, rng => {
    const d1 = rng.pick([2, 3, 4, 5, 6, 8, 9, 10]), d2 = rng.pick([2, 3, 4, 5, 6, 8, 9, 10]);
    const n1 = rng.int(1, d1 - 1), n2 = rng.int(1, d2 - 1);
    if (gcd(n1, d1) > 1 || gcd(n2, d2) > 1) return null;
    const f1 = new Q(n1, d1), f2 = new Q(n2, d2), prod = f1.mul(f2);
    if (prod.d > 20 || prod.n === 1 && prod.d === 1) return null;
    return { f1, f2, prod, id: `ce1b3ms:${f1}:${f2}` };
  }, x => x.id)[0];

  const twoStep = ctx.gen(1, rng => {
    const ds = [2, 3, 4, 5, 6, 8, 9, 10];
    const d1 = rng.pick(ds), d2 = rng.pick(ds), d3 = rng.pick(ds);
    const n1 = rng.int(1, d1 - 1), n2 = rng.int(1, d2 - 1), n3 = rng.int(1, d3 - 1);
    if (gcd(n1, d1) > 1 || gcd(n2, d2) > 1 || gcd(n3, d3) > 1) return null;
    const f1 = new Q(n1, d1), f2 = new Q(n2, d2), f3 = new Q(n3, d3);
    const step1 = f1.mul(f2), ans = step1.div(f3);
    if (ans.d > 12 || ans.num() > 10 || step1.d > 20) return null;
    return { f1, f2, f3, step1, ans, id: `ce1b3ts:${f1}x${f2}/${f3}` };
  }, x => x.id)[0];

  const it3 = [
    { q: `Find the reciprocal of ${T(recItem.fr)}.`, a: `${recItem.inv.d === 1 ? recItem.inv.n : `${recItem.inv.n}/${recItem.inv.d}`}`, note: `${recItem.q} × ${recItem.inv} = 1`,
      html: k => cellbox(k, `Write the <b>reciprocal</b> of ${H(recItem.fr)} and check that their product is 1.`, "", `<div class="row"><span>Reciprocal:</span>${blank(k, impHtml(recItem.inv), "s")}</div>`, `${recItem.q} × ${recItem.inv} = 1`) },
    { q: `${errItem.who} computed ${errItem.q1} ÷ ${errItem.q2} by multiplying ${errItem.q1.inv()} × ${errItem.q2} = ${textVal(errItem.wrong)}. Explain the error and find the right quotient.`, a: textVal(errItem.right), note: `Invert the DIVISOR (${errItem.q2} → ${errItem.q2.inv()}), not the dividend: ${errItem.q1} × ${errItem.q2.inv()} = ${textVal(errItem.right)}.`,
      html: k => cellbox(k, `${errItem.who} solved <b>${impHtml(errItem.q1)} ÷ ${impHtml(errItem.q2)}</b> as ${impHtml(errItem.q1.inv())} × ${impHtml(errItem.q2)} = ${valHtml(errItem.wrong)}. Explain the mistake and find the true quotient.`, "", `<div class="row"><span>Correct:</span>${blank(k, valHtml(errItem.right), "s")}</div>${wline(k)}`, `Flip the 2nd fraction (divisor): ${errItem.q1} × ${errItem.q2.inv()} = ${textVal(errItem.right)}.`) },
    { q: `Compute ${T(m1.a)} × ${T(m1.b)} in simplest form.`, a: textVal(m1.ans), note: `${m1.qa} × ${m1.qb}`,
      html: k => wpBody(k, { text: `Estimate first, then find the exact product: <b>${H(m1.a)} × ${H(m1.b)}</b>.`, ans: valHtml(m1.ans), steps: `${impHtml(m1.qa)} × ${impHtml(m1.qb)} = ${valHtml(m1.ans)}` }) },
    { q: `Compute ${T(m2.a)} ÷ ${T(m2.b)} in simplest form.`, a: textVal(m2.ans), note: `${m2.qa} × ${m2.qb.inv()}`,
      html: k => wpBody(k, { text: `Estimate first, then find the exact quotient: <b>${H(m2.a)} ÷ ${H(m2.b)}</b>.`, ans: valHtml(m2.ans), steps: `${impHtml(m2.qa)} × ${impHtml(m2.qb.inv())} = ${valHtml(m2.ans)}` }) },
    { q: `Find the missing fraction: ${missItem.f1} × ___ = ${missItem.prod}`, a: textVal(missItem.f2), note: `${missItem.prod} ÷ ${missItem.f1} = ${textVal(missItem.f2)}`,
      html: k => cellbox(k, `Find the missing fraction in simplest form:`, `<div class="row" style="justify-content:center">${impHtml(missItem.f1)}${op("×")}${blank(k, valHtml(missItem.f2), "xs")}${EQ}${impHtml(missItem.prod)}</div>`, "", `${missItem.prod} ÷ ${missItem.f1} = ${textVal(missItem.f2)}`) },
    { q: `Simplify (${twoStep.f1} × ${twoStep.f2}) ÷ ${twoStep.f3}`, a: textVal(twoStep.ans), note: `${twoStep.f1} × ${twoStep.f2} = ${textVal(twoStep.step1)}; ${textVal(twoStep.step1)} ÷ ${twoStep.f3} = ${textVal(twoStep.ans)}`,
      html: k => wpBody(k, { text: `Simplify: <b>(${impHtml(twoStep.f1)} × ${impHtml(twoStep.f2)}) ÷ ${impHtml(twoStep.f3)}</b>.`, ans: valHtml(twoStep.ans), steps: `${twoStep.f1} × ${twoStep.f2} = ${textVal(twoStep.step1)}; then ÷ ${twoStep.f3} = ${textVal(twoStep.ans)}` }) }
  ];
  recItems(ctx, 3, it3, true);
  const s3 = sheet(ctx, 3, t, "Reciprocals, errors, and reasoning", "Solve each box. Show your steps and express every answer in simplest form.",
    k => wpCells(lettered(it3.map(it => it.html(k))), ROWS3),
    [`<span>To divide by a fraction, multiply by its <b>reciprocal</b>: a/b ÷ c/d = a/b × d/c.</span>`, "Multiply by the reciprocal of the divisor."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "6.CE.1.b", strand: "CE", title: "Multiply & Divide Fractions", levels: ["Proper fractions", "Mixed numbers and improper fractions", "Reciprocals, errors, and reasoning"], build: buildCE1b });

// ---------------------------------------------------------------- 6.CE.1.c  Effect of × or ÷ by a number between 0 and 1
function buildCE1c(ctx) {
  const t = "Multiplying & Dividing by Numbers Between 0 and 1";
  const genScaling = (opSym, count, tag) => ctx.gen(count, rng => {
    let b, qb, bH, bT;
    const bKind = rng.int(0, 2);
    if (bKind === 0) {
      b = rng.int(2, 24);
      qb = new Q(b, 1); bH = `<span class="wh">${b}</span>`; bT = String(b);
    } else {
      const d = rng.pick([2, 3, 4, 5, 6, 8, 9, 10, 12]);
      const n = rng.int(1, d - 1);
      if (gcd(n, d) > 1) return null;
      const w = bKind === 2 ? rng.int(1, 4) : 0;
      b = [w, n, d]; qb = V(b); bH = H(b); bT = T(b);
    }
    const lessOne = rng.next() < 0.6;
    const sd = rng.pick([2, 3, 4, 5, 6, 8, 9, 10, 12]);
    const sn = rng.int(1, sd - 1);
    if (gcd(sn, sd) > 1) return null;
    const sc = lessOne ? [0, sn, sd] : (rng.next() < 0.5 ? [rng.int(1, 2), sn, sd] : [0, sd + sn, sd]);
    const qsc = V(sc);
    const res = opSym === "×" ? qb.mul(qsc) : qb.div(qsc);
    const cmp = res.cmp(qb);
    if (cmp === 0) return null;
    return { b, sc, qb, qsc, opSym, res, cmp, bH, bT, id: `${tag}:${bT}:${opSym}:${T(sc)}` };
  }, x => x.id);

  // L1: Predict larger or smaller without computing
  const it1 = [...genScaling("×", 5, "ce1c1m"), ...genScaling("÷", 5, "ce1c1d")].map(x => ({
    q: `Is ${x.bT} ${x.opSym} ${T(x.sc)} greater than or less than ${x.bT}?`,
    a: x.cmp > 0 ? "Greater" : "Less",
    note: `${x.opSym === "×" ? (x.qsc.lt(1) ? "Multiplying by < 1 shrinks" : "Multiplying by > 1 grows") : (x.qsc.lt(1) ? "Dividing by < 1 grows" : "Dividing by > 1 shrinks")}`, ...x
  }));
  recItems(ctx, 1, it1);
  const s1 = sheet(ctx, 1, t, "Predict: greater or less?", "Without calculating, circle whether the result is Greater than or Less than the first number.",
    k => `<div class="qrows">${it1.map((it, i) => `<div class="mrow"><span class="qn">${i + 1})</span><span style="min-width:1.7in;display:inline-flex;align-items:center;gap:4pt">${it.bH}${op(it.opSym)}${H(it.sc)}</span><span class="small">compared to ${it.bH}:</span>${words(k, ["Less", "Greater"], it.cmp > 0 ? 1 : 0)}</div>`).join("")}</div>`,
    [`<span><b>× by &lt; 1</b> makes a positive number <b>smaller</b> (8 × ${frac(1, 2)} = 4). &nbsp; <b>÷ by &lt; 1</b> makes it <b>larger</b> (8 ÷ ${frac(1, 2)} = 16).</span>`, "× by <1 shrinks; ÷ by <1 grows."]);

  // L2: Compare expressions using <, >, = without calculating
  const it2 = [...genScaling("×", 5, "ce1c2m"), ...genScaling("÷", 5, "ce1c2d")].map(x => ({
    q: `Compare ${x.bT} ${x.opSym} ${T(x.sc)} ___ ${x.bT}`,
    a: x.cmp > 0 ? ">" : "<",
    note: `${T(x.sc)} ${x.qsc.lt(1) ? "< 1" : "> 1"}`, ...x, sym: x.cmp > 0 ? ">" : "<"
  }));
  recItems(ctx, 2, it2);
  const s2 = sheet(ctx, 2, t, "Compare without calculating", "Write < or > in each circle by reasoning about whether the second number is less than 1 or greater than 1.",
    k => g2(it2.map((it, i) => eqrow(i + 1, `<span class="cmpi"><span>${it.bH}${op(it.opSym)}${H(it.sc)}</span>${cmpbox(k, it.sym)}${it.bH}</span>`, k, it.note))),
    [`<span>${frac(3, 5)} ÷ ${frac(1, 2)} <b>&gt;</b> ${frac(3, 5)} because dividing by a fraction between 0 and 1 gives MORE parts!</span>`, "3/5 ÷ 1/2 > 3/5."]);

  // L3: Fully parametrized scaling investigation & justification
  const N = namer(ctx);
  const pairCmp = ctx.gen(1, rng => {
    const d = rng.pick([2, 3, 4, 5, 6, 8]);
    const n = rng.int(1, d - 1);
    if (gcd(n, d) > 1) return null;
    const baseStep = lcm(n, d);
    const kMult = rng.int(1, Math.max(1, Math.floor(36 / baseStep)));
    const w = baseStep * kMult;
    if (w < 4 || w > 36) return null;
    const prod = (w * n) / d, quot = (w * d) / n;
    return { w, n, d, prod, quot, id: `ce1c3a:${w}:${n}/${d}` };
  }, x => x.id)[0];

  const ceDiv = ctx.gen(1, rng => {
    const who = N(), w = rng.int(3, 12), d = rng.pick([2, 3, 4, 5]);
    return { who, w, d, res: w * d, id: `ce1c3b:${who}:${w}:${d}` };
  }, x => x.id)[0];

  const ceMul = ctx.gen(1, rng => {
    const who = N(), d = rng.pick([2, 3, 4, 5]), w = d * rng.int(2, 5);
    return { who, w, d, res: w / d, id: `ce1c3c:${who}:${w}:${d}` };
  }, x => x.id)[0];

  const ord3 = ctx.gen(1, rng => {
    const B = rng.int(3, 18);
    const d = rng.pick([2, 3, 4, 5, 6, 8]), n = rng.int(1, d - 1);
    if (gcd(n, d) > 1) return null;
    const asc = rng.next() < 0.6;
    const eMul = { h: `${B} × ${frac(n, d)}`, t: `${B} × ${n}/${d}`, rank: 0 };
    const eOne = { h: `${B} × 1`, t: `${B} × 1`, rank: 1 };
    const eDiv = { h: `${B} ÷ ${frac(n, d)}`, t: `${B} ÷ ${n}/${d}`, rank: 2 };
    const shown = rng.shuffle([eMul, eOne, eDiv]);
    const sorted = asc ? [eMul, eOne, eDiv] : [eDiv, eOne, eMul];
    return { B, n, d, asc, shown, sorted, id: `ce1c3o:${asc ? "a" : "d"}:${B}:${n}/${d}` };
  }, x => x.id)[0];

  const missD = ctx.gen(1, rng => {
    const B = rng.int(3, 15), num = rng.int(2, 8);
    const isMul = rng.next() < 0.55;
    const sym = isMul ? "<" : ">";
    const opS = isMul ? "×" : "÷";
    return { B, num, isMul, sym, opS, ex: num + 1, id: `ce1c3d:${opS}:${B}:${num}` };
  }, x => x.id)[0];

  const cutStory = ctx.gen(1, rng => {
    const w = rng.int(2, 9), d = rng.pick([2, 3, 4, 5, 6, 8]);
    const tpl = rng.pick([
      { item: "ribbon", unit: "yard", part: "pieces" },
      { item: "rope", unit: "foot", part: "strips" },
      { item: "wooden board", unit: "meter", part: "sections" },
      { item: "craft wire", unit: "foot", part: "pieces" },
      { item: "fabric strip", unit: "yard", part: "strips" }
    ]);
    return { w, d, total: w * d, ...tpl, id: `ce1c3f:${w}:${d}:${tpl.item}` };
  }, x => x.id)[0];

  const it3 = [
    { q: `Compute ${pairCmp.w} × ${pairCmp.n}/${pairCmp.d} and ${pairCmp.w} ÷ ${pairCmp.n}/${pairCmp.d}. Why is one less than ${pairCmp.w} and the other greater?`, a: `${pairCmp.prod} and ${pairCmp.quot}`, note: `${pairCmp.n}/${pairCmp.d} of ${pairCmp.w} is ${pairCmp.prod} (<${pairCmp.w}); there are ${pairCmp.quot} groups of ${pairCmp.n}/${pairCmp.d} in ${pairCmp.w} (>${pairCmp.w}).`,
      html: k => cellbox(k, `Find <b>${pairCmp.w} × ${frac(pairCmp.n, pairCmp.d)}</b> and <b>${pairCmp.w} ÷ ${frac(pairCmp.n, pairCmp.d)}</b>. Explain why one is less than ${pairCmp.w} and the other is greater.`, `<div class="row"><span>${pairCmp.w} × ${frac(pairCmp.n, pairCmp.d)} =</span>${blank(k, String(pairCmp.prod), "xs")}<span>${pairCmp.w} ÷ ${frac(pairCmp.n, pairCmp.d)} =</span>${blank(k, String(pairCmp.quot), "xs")}</div>`, wline(k), `Multiplying by ${pairCmp.n}/${pairCmp.d} (<1) gives ${pairCmp.prod}; dividing gives ${pairCmp.quot}.`) },
    { q: `${ceDiv.who} says "division always makes numbers smaller." Give a counterexample using a fraction between 0 and 1.`, a: `Example: ${ceDiv.w} ÷ 1/${ceDiv.d} = ${ceDiv.res} (> ${ceDiv.w})`, note: "Dividing any positive number by a fraction between 0 and 1 yields a larger quotient.",
      html: k => cellbox(k, `${ceDiv.who} says: <i>"Dividing always makes a positive number smaller."</i> Show a <b>counterexample</b> and explain why it is false.`, "", wline(k), `Example: ${ceDiv.w} ÷ 1/${ceDiv.d} = ${ceDiv.res}, and ${ceDiv.res} > ${ceDiv.w}.`) },
    { q: `${ceMul.who} says "multiplication always makes numbers bigger." Give a counterexample.`, a: `Example: ${ceMul.w} × 1/${ceMul.d} = ${ceMul.res} (< ${ceMul.w})`, note: "Multiplying by a fraction between 0 and 1 gives a smaller product.",
      html: k => cellbox(k, `${ceMul.who} says: <i>"Multiplying always makes a positive number bigger."</i> Show a <b>counterexample</b> and explain.`, "", wline(k), `Example: ${ceMul.w} × 1/${ceMul.d} = ${ceMul.res}, and ${ceMul.res} < ${ceMul.w}.`) },
    { q: `Order from ${ord3.asc ? "least to greatest" : "greatest to least"} without calculating: ${ord3.shown.map(x => x.t).join(", ")}`, a: ord3.sorted.map(x => x.t).join(", "), note: ord3.asc ? "×(<1) < ×1 < ÷(<1)" : "÷(<1) > ×1 > ×(<1)",
      html: k => cellbox(k, `Order from <b>${ord3.asc ? "least to greatest" : "greatest to least"}</b> without calculating: <b>${ord3.shown.map(x => x.h).join("</b>, <b>")}</b>.`, "", `<div class="row">${blank(k, ord3.sorted.map(x => x.h).join(", "), "xl")}</div>`, ord3.asc ? "×(<1) < ×1 < ÷(<1)" : "÷(<1) > ×1 > ×(<1)") },
    { q: `Choose a whole-number denominator d so that ${missD.B} ${missD.opS} ${missD.num}/d ${missD.sym} ${missD.B}.`, a: `Example: ${missD.ex} (any d > ${missD.num})`, note: `Need ${missD.num}/d < 1, so d > ${missD.num}.`,
      html: k => cellbox(k, `Write a whole number in the denominator so that <b>${missD.B} ${missD.opS} ${frac(missD.num, "?")} ${missD.sym === "<" ? "&lt;" : "&gt;"} ${missD.B}</b>.`, "", `<div class="row"><span>Denominator =</span>${blank(k, `Example: ${missD.ex} (any > ${missD.num})`, "m")}</div>`, `${missD.num}/d must be < 1, so d > ${missD.num}.`) },
    { q: `If you cut a ${cutStory.w}-${cutStory.unit} ${cutStory.item} into 1/${cutStory.d}-${cutStory.unit} ${cutStory.part}, will you get more than ${cutStory.w} or fewer than ${cutStory.w} ${cutStory.part}? How many?`, a: `More; ${cutStory.total} ${cutStory.part}`, note: `${cutStory.w} ÷ 1/${cutStory.d} = ${cutStory.total}`,
      html: k => wpBody(k, { text: `You cut a <b>${cutStory.w}-${cutStory.unit}</b> ${cutStory.item} into <b>${frac(1, cutStory.d)}-${cutStory.unit}</b> ${cutStory.part}. Will you get <b>more than ${cutStory.w}</b> or <b>fewer than ${cutStory.w}</b> ${cutStory.part}? How many?`, ans: `More; ${cutStory.total} ${cutStory.part}`, steps: `${cutStory.w} ÷ 1/${cutStory.d} = ${cutStory.total}` }) }
  ];
  recItems(ctx, 3, it3, true);
  const s3 = sheet(ctx, 3, t, "Explain and justify", "Explain how multiplying or dividing by a number between 0 and 1 affects the size of the answer.",
    k => wpCells(lettered(it3.map(it => it.html(k))), ROWS3),
    [`<span>For any positive number n and fraction f between 0 and 1: <b>n × f &lt; n</b> and <b>n ÷ f &gt; n</b>.</span>`, "n × f < n and n ÷ f > n when 0 < f < 1."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "6.CE.1.c", strand: "CE", title: "Effect of × and ÷ by Numbers Between 0 and 1", levels: ["Predict: greater or less?", "Compare without calculating", "Explain and justify"], build: buildCE1c });

// ---------------------------------------------------------------- 6.CE.1.d  Word problems: + and - fractions & mixed numbers
function buildCE1d(ctx) {
  const t = "Fraction Add & Subtract Word Problems";
  const N = namer(ctx);
  const dens = [2, 3, 4, 5, 6, 8, 10, 12];
  const genWP = (count, mixed, twoStep, tag) => ctx.gen(count, (rng, idx) => {
    const d1 = rng.pick(dens), d2 = rng.pick(dens);
    if (lcm(d1, d2) > 24) return null;
    const n1 = rng.int(1, d1 - 1), n2 = rng.int(1, d2 - 1);
    if (gcd(n1, d1) > 1 || gcd(n2, d2) > 1) return null;
    const w1 = mixed ? rng.int(2, 6) : 0, w2 = mixed ? rng.int(1, 4) : 0;
    const a = [w1, n1, d1], b = [w2, n2, d2];
    const qa = V(a), qb = V(b);
    if (!qa.gt(qb)) return null;
    const who = N();
    if (!twoStep) {
      const isAdd = idx % 2 === 0;
      const ans = isAdd ? qa.add(qb) : qa.sub(qb);
      const tpls = isAdd ? [
        { txt: `${who} hiked ${H(a)} miles in the morning and ${H(b)} miles in the afternoon. <b>How far did ${who} hike in all?</b>`, unit: "miles", key: "hike" },
        { txt: `A recipe uses ${H(a)} cups of white flour and ${H(b)} cups of wheat flour. <b>How much flour in all?</b>`, unit: "cups", key: "flour" },
        { txt: `${who} practiced piano for ${H(a)} hours on Monday and ${H(b)} hours on Tuesday. <b>Total hours practiced?</b>`, unit: "hours", key: "piano" },
        { txt: `${who} sewed a ${H(a)}-yd blue ribbon to a ${H(b)}-yd red ribbon. <b>Total ribbon length?</b>`, unit: "yd", key: "rib" },
        { txt: `A painter mixed ${H(a)} gal of white paint and ${H(b)} gal of blue paint. <b>How much paint in all?</b>`, unit: "gal", key: "paint" },
        { txt: `${who} biked ${H(a)} miles on Saturday and ${H(b)} miles on Sunday. <b>Total distance biked?</b>`, unit: "miles", key: "bike" },
        { txt: `A rain gauge collected ${H(a)} in of rain Monday and ${H(b)} in Tuesday. <b>Total rainfall?</b>`, unit: "in", key: "rain" },
        { txt: `${who} added ${H(a)} lb of compost and ${H(b)} lb of topsoil to a bed. <b>Total weight added?</b>`, unit: "lb", key: "soil" }
      ] : [
        { txt: `A board is ${H(a)} feet long. ${who} cuts off ${H(b)} feet. <b>How much board is left?</b>`, unit: "feet", key: "board" },
        { txt: `A pitcher held ${H(a)} quarts of lemonade. Friends drank ${H(b)} quarts. <b>How much remains?</b>`, unit: "quarts", key: "lem" },
        { txt: `${who} had ${H(a)} pounds of trail mix and gave away ${H(b)} pounds. <b>How much is left?</b>`, unit: "pounds", key: "mix" },
        { txt: `A rope was ${H(a)} meters long. ${who} trimmed ${H(b)} meters off one end. <b>Remaining length?</b>`, unit: "meters", key: "rope" },
        { txt: `A bolt of fabric had ${H(a)} yards. ${who} used ${H(b)} yards for a costume. <b>How much is left?</b>`, unit: "yards", key: "fab" },
        { txt: `${who}'s water bottle held ${H(a)} liters. After recess ${H(b)} liters were gone. <b>How much remains?</b>`, unit: "liters", key: "wat" },
        { txt: `A spool had ${H(a)} feet of yarn. ${who} knitted with ${H(b)} feet. <b>How much yarn is left?</b>`, unit: "feet", key: "yarn" },
        { txt: `A tank held ${H(a)} gallons of fuel. A mower used ${H(b)} gallons. <b>How much fuel remains?</b>`, unit: "gallons", key: "fuel" }
      ];
      const ch = rng.pick(tpls);
      return {
        q: htmlText(ch.txt), a: `${textVal(ans)} ${ch.unit}`, note: `${T(a)} ${isAdd ? "+" : "−"} ${T(b)} = ${textVal(ans)}`,
        html: k => wpBody(k, { text: ch.txt, unit: ch.unit, ans: valHtml(ans), steps: `${H(a)} ${isAdd ? "+" : "−"} ${H(b)} = ${valHtml(ans)}` }),
        id: `${tag}:${ch.key}:${T(a)}:${isAdd ? "+" : "-"}:${T(b)}`
      };
    }
    const d3 = rng.pick([2, 3, 4, 6, 8]), n3 = rng.int(1, d3 - 1);
    if (gcd(n3, d3) > 1) return null;
    const c = [rng.next() < 0.35 ? 1 : 0, n3, d3], qc = V(c);
    const tot = qa.add(qb);
    if (!tot.gt(qc)) return null;
    const ans = tot.sub(qc);
    const tpls2 = [
      { txt: `${who} bought ${H(a)} lb of apples and ${H(b)} lb of pears, then used ${H(c)} lb for a pie. <b>How many pounds of fruit are left?</b>`, unit: "lb", key: "fruit" },
      { txt: `A painter mixed ${H(a)} gal of yellow and ${H(b)} gal of blue paint, then used ${H(c)} gal on a mural. <b>How much paint remains?</b>`, unit: "gal", key: "mural" },
      { txt: `${who} joined a ${H(a)}-ft board and a ${H(b)}-ft board, then sawed off ${H(c)} ft. <b>What is the final length?</b>`, unit: "ft", key: "saw" },
      { txt: `A baker combined ${H(a)} cups and ${H(b)} cups of flour, then used ${H(c)} cups for muffins. <b>How much flour is left?</b>`, unit: "cups", key: "muff" },
      { txt: `${who} poured ${H(a)} L and ${H(b)} L of punch into a bowl, and guests drank ${H(c)} L. <b>How much punch remains?</b>`, unit: "L", key: "punch" },
      { txt: `${who} sewed ${H(a)} yd and ${H(b)} yd of trim together, then cut off ${H(c)} yd for a hem. <b>What length of trim remains?</b>`, unit: "yd", key: "trim" },
      { txt: `A trail team cleared ${H(a)} mi Monday and ${H(b)} mi Tuesday, but storm debris blocked ${H(c)} mi. <b>How many clear miles remain?</b>`, unit: "mi", key: "trail" }
    ];
    const ch = rng.pick(tpls2);
    return {
      q: htmlText(ch.txt), a: `${textVal(ans)} ${ch.unit}`, note: `(${T(a)} + ${T(b)}) − ${T(c)} = ${textVal(ans)}`,
      html: k => wpBody(k, { text: ch.txt, unit: ch.unit, ans: valHtml(ans), steps: `${H(a)} + ${H(b)} = ${valHtml(tot)}; ${valHtml(tot)} − ${H(c)} = ${valHtml(ans)}` }),
      id: `${tag}:${ch.key}:${T(a)}+${T(b)}-${T(c)}`
    };
  }, x => x.id);

  const it1 = genWP(6, false, false, "ce1d1");
  recItems(ctx, 1, it1);
  const s1 = sheet(ctx, 1, t, "Single-step proper fractions", "Estimate first, then solve each word problem. Write your answer in simplest form.",
    k => wpCells(numbered(it1.map(it => it.html(k))), ROWS3),
    [`<span>${frac(3, 4)} + ${frac(1, 6)} = ${frac(9, 12)} + ${frac(2, 12)} = <b>${frac(11, 12)}</b>.</span>`, "3/4 + 1/6 = 11/12."], PB);

  const it2 = genWP(6, true, false, "ce1d2");
  recItems(ctx, 2, it2);
  const s2 = sheet(ctx, 2, t, "Mixed numbers with and without regrouping", "Find a common denominator, regroup if needed, and simplify your answer.",
    k => wpCells(numbered(it2.map(it => it.html(k))), ROWS3),
    [`<span>3${frac(1, 4)} − 1${frac(3, 4)} = 2${frac(5, 4)} − 1${frac(3, 4)} = 1${frac(2, 4)} = <b>1${frac(1, 2)}</b>.</span>`, "3 1/4 − 1 3/4 = 1 1/2."], PB);

  const it3 = genWP(6, true, true, "ce1d3");
  recItems(ctx, 3, it3, true);
  const s3 = sheet(ctx, 3, t, "Multistep word problems", "Solve each two-step problem. Estimate to check that your answer is reasonable, and simplify.",
    k => wpCells(lettered(it3.map(it => it.html(k))), ROWS3),
    [`<span>Add the two amounts first, then subtract the amount used. Always simplify the final fraction.</span>`, "Add first, then subtract; simplify."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "6.CE.1.d", strand: "CE", title: "Fraction Add & Subtract Word Problems", levels: ["Single-step proper fractions", "Mixed numbers with and without regrouping", "Multistep word problems"], build: buildCE1d });

// ---------------------------------------------------------------- 6.CE.1.e  Word problems: × and ÷ fractions & mixed numbers
function buildCE1e(ctx) {
  const t = "Fraction Multiply & Divide Word Problems";
  const N = namer(ctx);
  const dens = [2, 3, 4, 5, 6, 8, 10, 12];
  const genMulDiv = (count, mixed, twoStep, tag) => ctx.gen(count, (rng, idx) => {
    const d1 = rng.pick(dens), d2 = rng.pick([2, 3, 4, 5, 6, 8]);
    const n1 = rng.int(1, d1 - 1), n2 = rng.int(1, d2 - 1);
    if (gcd(n1, d1) > 1 || gcd(n2, d2) > 1) return null;
    const a = [mixed ? rng.int(1, 4) : 0, n1, d1], b = [0, n2, d2];
    const qa = V(a), qb = V(b);
    const who = N();
    if (!twoStep) {
      const isMul = idx % 2 === 0;
      const ans = isMul ? qa.mul(qb) : qa.div(qb);
      if (ans.d > 24 || ans.num() > 24) return null;
      const ch = isMul ? rng.pick([
        { txt: `A recipe needs ${H(a)} cups of milk. ${who} makes ${H(b)} of the recipe. <b>How much milk is needed?</b>`, unit: "cups", key: "milk" },
        { txt: `A garden bed is ${H(a)} yd long and ${H(b)} yd wide. <b>What is its area?</b>`, unit: "sq yd", key: "gard" },
        { txt: `${who} had ${H(a)} lb of nuts and ate ${H(b)} of them. <b>How many pounds did ${who} eat?</b>`, unit: "lb", key: "nuts" },
        { txt: `A trail is ${H(a)} miles long. ${who} jogged ${H(b)} of the trail. <b>How many miles did ${who} jog?</b>`, unit: "miles", key: "jog" },
        { txt: `A canvas is ${H(a)} ft long and ${H(b)} ft wide. <b>What is its area?</b>`, unit: "sq ft", key: "canv" },
        { txt: `${who} had ${H(a)} gal of paint and used ${H(b)} of it on a shed. <b>How many gallons were used?</b>`, unit: "gal", key: "shed" },
        { txt: `A movie is ${H(a)} hours long. ${who} watched ${H(b)} of it before dinner. <b>How many hours did ${who} watch?</b>`, unit: "hours", key: "mov" }
      ]) : rng.pick([
        { txt: `${who} has ${H(a)} yards of ribbon and cuts pieces of ${H(b)} yard each. <b>How many pieces can ${who} make?</b>`, unit: "pieces", key: "rib" },
        { txt: `A pitcher holds ${H(a)} liters of juice. Each glass holds ${H(b)} liter. <b>How many glasses can be filled?</b>`, unit: "glasses", key: "juic" },
        { txt: `${who} walks ${H(a)} miles, stopping every ${H(b)} mile. <b>How many segments is the walk?</b>`, unit: "segments", key: "walk" },
        { txt: `A jar holds ${H(a)} cups of trail mix. Each scoop is ${H(b)} cup. <b>How many scoops are in the jar?</b>`, unit: "scoops", key: "scoo" },
        { txt: `A plank is ${H(a)} feet long. ${who} cuts shelves of ${H(b)} foot each. <b>How many shelves can be cut?</b>`, unit: "shelves", key: "shlf" },
        { txt: `A bottle holds ${H(a)} quarts of oil. Each small jar holds ${H(b)} quart. <b>How many jars can be filled?</b>`, unit: "jars", key: "oil" },
        { txt: `${who} has ${H(a)} meters of wire and cuts pieces of ${H(b)} meter each. <b>How many pieces?</b>`, unit: "pieces", key: "wire" }
      ]);
      return {
        q: htmlText(ch.txt), a: `${textVal(ans)} ${ch.unit}`, note: `${T(a)} ${isMul ? "×" : "÷"} ${T(b)} = ${textVal(ans)}`,
        html: k => wpBody(k, { text: ch.txt, unit: ch.unit, ans: valHtml(ans), steps: `${H(a)} ${isMul ? "×" : "÷"} ${H(b)} = ${valHtml(ans)}` }),
        id: `${tag}:${ch.key}:${T(a)}:${isMul ? "*" : "/"}:${T(b)}`
      };
    }
    const kMult = rng.int(2, 5);
    const step1 = qa.mul(kMult);
    const ans2 = step1.div(qb);
    if (ans2.d > 16 || ans2.num() > 36) return null;
    const ch = rng.pick([
      { txt: `${who} made ${kMult} batches of soup, each using ${H(a)} cups of broth. If each bowl holds ${H(b)} cup, <b>how many bowls is that?</b>`, unit: "bowls", key: "soup" },
      { txt: `A baker bought ${kMult} bags of flour weighing ${H(a)} lb each. Each loaf takes ${H(b)} lb. <b>How many loaves can be baked?</b>`, unit: "loaves", key: "loaf" },
      { txt: `${who} has ${kMult} rolls of ribbon, each ${H(a)} yd long. Each bow uses ${H(b)} yd. <b>How many bows can ${who} make?</b>`, unit: "bows", key: "bows" },
      { txt: `A team filled ${kMult} coolers with ${H(a)} gal of water each. Each cup holds ${H(b)} gal. <b>How many cups can be poured?</b>`, unit: "cups", key: "cool" },
      { txt: `An art class has ${kMult} blocks of clay weighing ${H(a)} lb each. Each sculpture needs ${H(b)} lb. <b>How many sculptures?</b>`, unit: "sculptures", key: "clay" },
      { txt: `A carpenter has ${kMult} boards each ${H(a)} ft long and cuts pieces of ${H(b)} ft. <b>How many pieces in all?</b>`, unit: "pieces", key: "carp" }
    ]);
    return {
      q: htmlText(ch.txt), a: `${textVal(ans2)} ${ch.unit}`, note: `(${kMult} × ${T(a)}) ÷ ${T(b)} = ${textVal(ans2)}`,
      html: k => wpBody(k, { text: ch.txt, unit: ch.unit, ans: valHtml(ans2), steps: `${kMult} × ${H(a)} = ${valHtml(step1)}; ${valHtml(step1)} ÷ ${H(b)} = ${valHtml(ans2)}` }),
      id: `${tag}:${ch.key}:${kMult}x${T(a)}/${T(b)}`
    };
  }, x => x.id);

  const it1 = genMulDiv(6, false, false, "ce1e1");
  recItems(ctx, 1, it1);
  const s1 = sheet(ctx, 1, t, "Single-step proper fractions", "Decide whether to multiply or divide. Solve and write your answer in simplest form.",
    k => wpCells(numbered(it1.map(it => it.html(k))), ROWS3),
    [`<span>"How many ${frac(1, 4)}-yd pieces from ${frac(3, 4)} yd?" → divide: ${frac(3, 4)} ÷ ${frac(1, 4)} = <b>3 pieces</b>.</span>`, "3/4 ÷ 1/4 = 3."], PB);

  const it2 = genMulDiv(6, true, false, "ce1e2");
  recItems(ctx, 2, it2);
  const s2 = sheet(ctx, 2, t, "Mixed numbers in context", "Convert mixed numbers to improper fractions, compute, and write your answer in simplest form.",
    k => wpCells(numbered(it2.map(it => it.html(k))), ROWS3),
    [`<span>2${frac(1, 2)} ÷ ${frac(1, 2)} = ${frac(5, 2)} × ${frac(2, 1)} = <b>5</b>.</span>`, "2 1/2 ÷ 1/2 = 5."], PB);

  const it3 = genMulDiv(6, true, true, "ce1e3");
  recItems(ctx, 3, it3, true);
  const s3 = sheet(ctx, 3, t, "Multistep fraction problems", "Solve each multistep problem. Show every step and express answers in simplest form.",
    k => wpCells(lettered(it3.map(it => it.html(k))), ROWS3),
    [`<span>Step 1: Multiply to find the total. Step 2: Divide by the serving size.</span>`, "Multiply to find total, then divide."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "6.CE.1.e", strand: "CE", title: "Fraction Multiply & Divide Word Problems", levels: ["Single-step proper fractions", "Mixed numbers in context", "Multistep fraction problems"], build: buildCE1e });

// ---------------------------------------------------------------- 6.CE.1  Parent Review
function buildCE1(ctx) {
  const N = namer(ctx);
  const dens = [2, 3, 4, 5, 6, 8, 10, 12];
  const mk = (lvl) => {
    const a1 = ctx.gen(1, rng => {
      const b = rng.pick([2, 3, 4, 5, 6]), d = rng.pick([2, 3, 4, 5, 6]);
      const a = rng.int(1, b - 1), c = rng.int(1, d - 1);
      if (gcd(a, b) > 1 || gcd(c, d) > 1) return null;
      return { a, b, c, d, p: new Q(a * c, b * d), id: `ce1r_a:${lvl}:${a}/${b}x${c}/${d}` };
    }, x => x.id)[0];

    const m1 = ctx.gen(1, rng => {
      const d1 = rng.pick(dens), d2 = rng.pick([2, 3, 4, 5, 6, 8]);
      const n1 = rng.int(1, d1 - 1), n2 = rng.int(1, d2 - 1);
      if (gcd(n1, d1) > 1 || gcd(n2, d2) > 1) return null;
      const f1 = [lvl === 1 ? 0 : rng.int(1, 3), n1, d1], f2 = [lvl === 3 ? rng.int(0, 2) : 0, n2, d2];
      const ans = V(f1).mul(V(f2));
      if (ans.d > 24 || ans.num() > 15) return null;
      return { f1, f2, ans, id: `ce1r_m:${lvl}:${T(f1)}x${T(f2)}` };
    }, x => x.id)[0];

    const d1 = ctx.gen(1, rng => {
      const dA = rng.pick(dens), dB = rng.pick([2, 3, 4, 5, 6, 8, 12]);
      const nA = rng.int(1, dA - 1), nB = rng.int(1, dB - 1);
      if (gcd(nA, dA) > 1 || gcd(nB, dB) > 1) return null;
      const f1 = [lvl === 1 ? 0 : rng.int(1, 3), nA, dA], f2 = [0, nB, dB];
      const ans = V(f1).div(V(f2));
      if (ans.d > 20 || ans.num() > 16) return null;
      return { f1, f2, ans, id: `ce1r_d:${lvl}:${T(f1)}/${T(f2)}` };
    }, x => x.id)[0];

    const sc = ctx.gen(1, rng => {
      const opS = rng.pick(["×", "÷"]);
      const base = rng.int(3, 18);
      const sd = rng.pick([2, 3, 4, 5, 6, 8]), sn = rng.int(1, sd - 1);
      if (gcd(sn, sd) > 1) return null;
      const lessOne = rng.next() < 0.65;
      const f = lessOne ? [0, sn, sd] : [1, sn, sd];
      const res = opS === "×" ? new Q(base, 1).mul(V(f)) : new Q(base, 1).div(V(f));
      const sym = res.gt(base) ? ">" : "<";
      return { opS, base, f, sym, id: `ce1r_s:${lvl}:${base}${opS}${T(f)}` };
    }, x => x.id)[0];

    const as = ctx.gen(1, rng => {
      const da = rng.pick([2, 3, 4, 6, 8, 12]), db = rng.pick([2, 3, 4, 6, 8, 12]);
      if (lcm(da, db) > 24) return null;
      const na = rng.int(1, da - 1), nb = rng.int(1, db - 1);
      if (gcd(na, da) > 1 || gcd(nb, db) > 1) return null;
      const f1 = [rng.int(2, 5), na, da], f2 = [rng.int(1, 3), nb, db];
      if (!V(f1).gt(V(f2))) return null;
      const isAdd = rng.next() < 0.4;
      const ans = isAdd ? V(f1).add(V(f2)) : V(f1).sub(V(f2));
      const who = N();
      const txt = isAdd
        ? `${who} walked ${H(f1)} mi Monday and ${H(f2)} mi Tuesday. <b>Total miles walked?</b>`
        : `A rope is ${H(f1)} ft long. ${who} cuts off ${H(f2)} ft. <b>How much is left?</b>`;
      const unit = isAdd ? "mi" : "ft";
      return { txt, unit, ans, id: `ce1r_as:${lvl}:${T(f1)}${isAdd ? "+" : "-"}${T(f2)}` };
    }, x => x.id)[0];

    const wp = ctx.gen(1, rng => {
      const w = rng.int(2, 8), d = rng.pick([2, 3, 4, 5, 6, 8]), n = rng.int(1, d - 1);
      if (gcd(n, d) > 1) return null;
      const f = [0, n, d], q = new Q(w, 1).div(V(f));
      if (q.d > 8 || q.num() > 24) return null;
      const tpl = rng.pick([
        { txt: `You have <b>${w} cups</b> of trail mix. Each serving is ${H(f)} cup. <b>How many servings?</b>`, unit: "servings" },
        { txt: `A roll has <b>${w} yards</b> of ribbon. Each bow uses ${H(f)} yd. <b>How many bows?</b>`, unit: "bows" },
        { txt: `A jug holds <b>${w} liters</b> of juice. Each glass holds ${H(f)} L. <b>How many glasses?</b>`, unit: "glasses" }
      ]);
      return { ...tpl, ans: q, id: `ce1r_w:${lvl}:${w}/${T(f)}:${tpl.unit}` };
    }, x => x.id)[0];

    return [
      { q: `Model shows ${a1.a}/${a1.b} × ${a1.c}/${a1.d}. Find the product.`, a: textVal(a1.p), note: "",
        html: k => `<div class="hpair"><div class="svgwrap">${fracAreaSVG(a1.a, a1.b, a1.c, a1.d, { w: 88, h: 62 })}</div><div class="stack"><div class="row">${frac(a1.a, a1.b)}${op("×")}${frac(a1.c, a1.d)}${EQ}${blank(k, valHtml(a1.p), "xs")}</div></div></div>` },
      { q: `Multiply ${T(m1.f1)} × ${T(m1.f2)}`, a: textVal(m1.ans), note: "",
        html: k => cellbox(k, `Multiply in simplest form:`, `<div class="row" style="justify-content:center">${H(m1.f1)}${op("×")}${H(m1.f2)}${EQ}${blank(k, valHtml(m1.ans), "s")}</div>`) },
      { q: `Divide ${T(d1.f1)} ÷ ${T(d1.f2)}`, a: textVal(d1.ans), note: "",
        html: k => cellbox(k, `Divide in simplest form:`, `<div class="row" style="justify-content:center">${H(d1.f1)}${op("÷")}${H(d1.f2)}${EQ}${blank(k, valHtml(d1.ans), "s")}</div>`) },
      { q: `Compare ${sc.base} ${sc.opS} ${T(sc.f)} ___ ${sc.base} without calculating.`, a: sc.sym, note: "",
        html: k => cellbox(k, `Compare without computing (<b>&lt;</b> or <b>&gt;</b>):`, `<div class="row" style="justify-content:center"><span>${sc.base} ${sc.opS} ${H(sc.f)}</span>${cmpbox(k, sc.sym)}<span>${sc.base}</span></div>`) },
      { q: htmlText(as.txt), a: `${textVal(as.ans)} ${as.unit}`, note: "",
        html: k => wpBody(k, { text: as.txt, unit: as.unit, ans: valHtml(as.ans) }) },
      { q: htmlText(wp.txt), a: `${textVal(wp.ans)} ${wp.unit}`, note: "",
        html: k => wpBody(k, { text: wp.txt, unit: wp.unit, ans: valHtml(wp.ans) }) }
    ];
  };
  return buildReview(ctx, "Fraction Operations Review", ["Mixed review", "Mixed review", "Mixed review"],
    ["Mixed review of SOL 6.CE.1 (models, multiplying & dividing fractions, scaling, and word problems).", "Mixed review of SOL 6.CE.1. Express all answers in simplest form.", "Mixed review of SOL 6.CE.1. Solve and justify."],
    [[`<span>Multiply numerators and denominators; to divide, multiply by the reciprocal.</span>`, "Multiply by the reciprocal to divide."],
     [`<span>Multiplying by a fraction between 0 and 1 makes a positive number smaller; dividing makes it larger.</span>`, "×(<1) shrinks; ÷(<1) grows."],
     [`<span>Rename mixed numbers as improper fractions before multiplying or dividing.</span>`, "Convert mixed numbers first."]],
    () => mk(1), () => mk(2), () => mk(3));
}
register({ code: "6.CE.1", strand: "CE", title: "Fraction Operations Review", levels: ["Mixed review", "Mixed review", "Mixed review"], parent: ["6.CE.1.a", "6.CE.1.b", "6.CE.1.c", "6.CE.1.d", "6.CE.1.e"], build: buildCE1 });

// ---------------------------------------------------------------- 6.CE.2.a  Model integer operations (counters & number lines)
function buildCE2a(ctx) {
  const t = "Model Integer Operations";
  // L1: Parametric two-color counter models (pos ∈ 1..9, neg ∈ 1..9, pos != neg)
  const c1 = ctx.gen(6, rng => {
    const p = rng.int(1, 9), n = rng.int(1, 9);
    if (p === n) return null;
    return { p, n, val: p - n, pairs: Math.min(p, n), id: `ce2a1:${p}:${n}` };
  }, x => x.id);
  const it1 = c1.map(({ p, n, val, pairs }) => ({
    q: `Counter model with ${p} positive (+) and ${n} negative (−) counters. Write the addition equation and sum.`,
    a: `${p} + (${fmtInt(-n)}) = ${fmtInt(val)}`, note: `${pairs} zero ${pairs === 1 ? "pair cancels" : "pairs cancel"}; ${Math.abs(val)} ${val >= 0 ? "positive" : "negative"} left`,
    html: k => `<div class="stack"><div class="svgwrap">${countersSVG(p, n, { showPairs: k, r: Math.max(p, n) >= 9 ? 7.8 : 8.5 })}</div><div class="row"><span>${p} + (${fmtInt(-n)})</span>${EQ}${blank(k, fmtInt(val), "xs")}</div>${kstep(k, `${pairs} zero ${pairs === 1 ? "pair" : "pairs"} → ${fmtInt(val)}`)}</div>`
  }));
  recItems(ctx, 1, it1);
  const s1 = sheet(ctx, 1, t, "Two-color counters", "White (+) counters are positive; dark (−) counters are negative. Each (+, −) pair makes 0. Find each sum.",
    k => wpCells(numbered(it1.map(it => it.html(k))), ROWS3),
    [`<span class="svgwrap">${countersSVG(3, 5, { showPairs: true, r: 7 })}</span><span>3 + (−5): 3 zero pairs cancel, leaving 2 negative counters → <b>−2</b>.</span>`, "3 + (−5) = −2."], PB);

  // L2: Parametric number-line jump models (a ∈ -8..8, d ∈ -8..8, result in -9..9)
  const n2 = ctx.gen(6, rng => {
    const a = pickNonZero(rng, -8, 8), d = pickNonZero(rng, -8, 8);
    if (a > 0 && d > 0) return null;
    const res = a + d;
    if (res < -9 || res > 9) return null;
    return { a, d, res, id: `ce2a2:${a}:${d}` };
  }, x => x.id);
  const it2 = n2.map(x => {
    const expr = `${fmtInt(x.a)} + (${fmtInt(x.d)})`;
    return {
      q: `Number line starts at ${fmtInt(x.a)} and jumps ${x.d > 0 ? `+${x.d} right` : `${fmtInt(x.d)} left`}. Find ${expr}.`,
      a: fmtInt(x.res), note: `${expr} = ${fmtInt(x.res)}`,
      html: k => `<div class="stack"><div class="svgwrap">${intLine({ min: -9, max: 9, labelStep: 3, points: [{ v: x.a, lab: "" }], keyPoints: k ? [{ v: x.res, lab: fmtInt(x.res) }] : [], jumps: [{ from: x.a, to: x.res, label: x.d > 0 ? `+${x.d}` : fmtInt(x.d), key: false }], width: 255, height: 56 })}</div><div class="row"><span>${expr}</span>${EQ}${blank(k, fmtInt(x.res), "xs")}</div></div>`
    };
  });
  recItems(ctx, 2, it2);
  const s2 = sheet(ctx, 2, t, "Number-line jumps", "Start at the dot and follow the arrow (right for positive, left for negative) to find each sum.",
    k => wpCells(numbered(it2.map(it => it.html(k))), ROWS3),
    [`<span class="svgwrap">${intLine({ min: -6, max: 6, labelStep: 2, points: [{ v: -2 }], keyPoints: [{ v: 3, lab: "3" }], jumps: [{ from: -2, to: 3, label: "+5" }], width: 190, height: 48 })}</span><span>Start at −2, move right 5 → <b>3</b>.</span>`, "−2 + 5 = 3."], PB);

  // L3: Parametric repeated-jump multiplication (g ∈ 2..5, sz ∈ -5..-1 or 1..5) & subtraction as adding opposite
  const mulNL = ctx.gen(3, (rng, idx) => {
    const g = rng.int(2, 5);
    const neg = idx < 2 || rng.next() < 0.7;
    const sz = neg ? -rng.int(1, 5) : rng.int(2, 4);
    const prod = g * sz;
    if (Math.abs(prod) > 12) return null;
    return { g, sz, prod, id: `ce2a3m:${g}x${sz}` };
  }, x => x.id);

  const subC = ctx.gen(3, rng => {
    const a = pickNonZero(rng, -15, 15), b = pickNonZero(rng, -15, 15);
    if (a > 0 && b > 0 && a >= b) return null;
    return { a, b, res: a - b, id: `ce2a3s:${a}-${b}` };
  }, x => x.id);

  const it3 = [
    ...mulNL.map(({ g, sz, prod }) => {
      const jumps = range(0, g - 1).map(i => ({ from: i * sz, to: (i + 1) * sz, label: sz > 0 ? `+${sz}` : fmtInt(sz) }));
      const lo = sz < 0 ? Math.min(-10, Math.floor((prod - 1) / 2) * 2) : -2;
      const hi = sz < 0 ? 2 : Math.max(10, Math.ceil((prod + 1) / 2) * 2);
      const szDisp = sz < 0 ? `(${fmtInt(sz)})` : String(sz);
      return {
        q: `Write the multiplication equation shown by ${g} jumps of ${fmtInt(sz)} from 0.`,
        a: `${g} × ${szDisp} = ${fmtInt(prod)}`, note: `${g} groups of ${fmtInt(sz)} = ${fmtInt(prod)}`,
        html: k => `<div class="stack"><div class="small">Write the multiplication equation:</div><div class="svgwrap">${intLine({ min: lo, max: hi, labelStep: 2, points: [{ v: 0 }], keyPoints: k ? [{ v: prod, lab: fmtInt(prod) }] : [], jumps, width: 255, height: 56 })}</div><div class="row">${blank(k, `${g} × ${szDisp} = ${fmtInt(prod)}`, "m")}</div></div>`
      };
    }),
    ...subC.map(({ a, b, res }) => ({
      q: `Rewrite ${fmtInt(a)} − ${b < 0 ? `(${fmtInt(b)})` : b} as adding the opposite, then solve.`,
      a: `${fmtInt(a)} + ${-b < 0 ? `(${fmtInt(-b)})` : -b} = ${fmtInt(res)}`, note: "Subtracting an integer = adding its opposite",
      html: k => cellbox(k, `Rewrite as addition of the opposite, then find the value:`, `<div class="row"><span>${fmtInt(a)} − ${b < 0 ? `(${fmtInt(b)})` : b} = ${fmtInt(a)} +</span>${blank(k, fmtInt(-b), "xs")}${EQ}${blank(k, fmtInt(res), "xs")}</div>`)
    }))
  ];
  recItems(ctx, 3, it3, true);
  const s3 = sheet(ctx, 3, t, "Multiplication jumps and subtraction as adding the opposite", "Write the multiplication equation for each number line, and rewrite each subtraction using the opposite.",
    k => wpCells(lettered(it3.map(it => it.html(k))), ROWS3),
    [`<span>3 jumps of −2 from 0: 3 × (−2) = <b>−6</b>. &nbsp; 4 − (−3) = 4 + 3 = <b>7</b>.</span>`, "3×(−2)=−6; 4−(−3)=4+3=7."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "6.CE.2.a", strand: "CE", title: "Model Integer Operations", levels: ["Two-color counters", "Number-line jumps", "Multiplication jumps and subtraction as adding the opposite"], build: buildCE2a });

// ---------------------------------------------------------------- 6.CE.2.b  Add, subtract, multiply, divide two integers
function buildCE2b(ctx) {
  const t = "Operations with Integers";
  // L1: Add and subtract two integers (-25..25) via ctx.gen
  const add1 = ctx.gen(6, rng => {
    const a = pickNonZero(rng, -25, 25), b = pickNonZero(rng, -25, 25);
    if (a > 0 && b > 0) return null;
    const ans = a + b;
    return { q: `${fmtInt(a)} + ${b < 0 ? `(${fmtInt(b)})` : b}`, a: fmtInt(ans), note: `${fmtInt(a)} + ${fmtInt(b)} = ${fmtInt(ans)}`, a0: a, b0: b, id: `ce2b1a:${a}+${b}` };
  }, x => x.id);
  const sub1 = ctx.gen(6, rng => {
    const a = pickNonZero(rng, -25, 25), b = pickNonZero(rng, -25, 25);
    if (a > 0 && b > 0 && a >= b) return null;
    const ans = a - b;
    return { q: `${fmtInt(a)} − ${b < 0 ? `(${fmtInt(b)})` : b}`, a: fmtInt(ans), note: `${fmtInt(a)} + ${fmtInt(-b)} = ${fmtInt(ans)}`, a0: a, b0: b, id: `ce2b1s:${a}-${b}` };
  }, x => x.id);
  const as1 = [...add1, ...sub1];
  recItems(ctx, 1, as1);
  const s1 = sheet(ctx, 1, t, "Add and subtract integers", "Find each sum (Part A) or difference (Part B). Watch the signs carefully!",
    k => part("Part A", "", "Add.") +
      g2(as1.slice(0, 6).map((it, i) => eqrow(i + 1, `<span class="eqbig">${it.q}${EQ}${blank(k, it.a, "xs")}</span>`, k, ""))) +
      part("Part B", "margin-top:10pt", "Subtract (add the opposite).") +
      g2(as1.slice(6).map((it, i) => eqrow(i + 7, `<span class="eqbig">${it.q}${EQ}${blank(k, it.a, "xs")}</span>`, k, `${fmtInt(it.a0)} + ${fmtInt(-it.b0)} = ${it.a}`))),
    [exParts([["Add:", "−7 + 4 = <b>−3</b>"], ["Subtract:", "3 − (−5) = 3 + 5 = <b>8</b>"]]), "−7 + 4 = −3; 3 − (−5) = 8."]);

  // L2: Multiply and divide two integers (-15..15) via ctx.gen
  const mul2 = ctx.gen(6, rng => {
    const a = pickNonZero(rng, -15, 15), b = pickNonZero(rng, -15, 15);
    if (a > 0 && b > 0) return null;
    return { q: `${fmtInt(a)} × ${b < 0 ? `(${fmtInt(b)})` : b}`, a: fmtInt(a * b), note: (a * b > 0 ? "Same signs → +" : "Different signs → −"), id: `ce2b2m:${a}x${b}` };
  }, x => x.id);
  const div2 = ctx.gen(6, rng => {
    const b = pickNonZero(rng, -15, 15), qv = pickNonZero(rng, -15, 15), a = b * qv;
    if (a > 0 && b > 0) return null;
    return { q: `${fmtInt(a)} ÷ ${b < 0 ? `(${fmtInt(b)})` : b}`, a: fmtInt(qv), note: (qv > 0 ? "Same signs → +" : "Different signs → −"), id: `ce2b2d:${a}/${b}` };
  }, x => x.id);
  const md2 = [...mul2, ...div2];
  recItems(ctx, 2, md2);
  const s2 = sheet(ctx, 2, t, "Multiply and divide integers", "Same signs give a positive answer; different signs give a negative answer.",
    k => part("Part A", "", "Multiply.") +
      g2(md2.slice(0, 6).map((it, i) => eqrow(i + 1, `<span class="eqbig">${it.q}${EQ}${blank(k, it.a, "xs")}</span>`, k, it.note))) +
      part("Part B", "margin-top:10pt", "Divide.") +
      g2(md2.slice(6).map((it, i) => eqrow(i + 7, `<span class="eqbig">${it.q}${EQ}${blank(k, it.a, "xs")}</span>`, k, it.note))),
    [exParts([["Same signs (+):", "(−4) × (−6) = <b>24</b>"], ["Different signs (−):", "−36 ÷ 9 = <b>−4</b>"]]), "(−4)(−6)=24; −36÷9=−4."]);

  // L3: Mixed operations and missing integers via ctx.gen
  const ops = ["+", "−", "×", "÷", "+", "×"];
  const m3 = ctx.gen(6, (rng, idx) => {
    const o = ops[idx];
    if (o === "+" || o === "−") {
      const a = pickNonZero(rng, -25, 25), b = pickNonZero(rng, -25, 25);
      if (a > 0 && b > 0 && o === "+") return null;
      const ans = o === "+" ? a + b : a - b;
      const firstBlank = rng.next() < 0.35;
      if (firstBlank) {
        return {
          q: `Find the missing integer: ___ ${o} ${b < 0 ? `(${fmtInt(b)})` : b} = ${fmtInt(ans)}`, a: fmtInt(a),
          note: `${fmtInt(a)} ${o} (${fmtInt(b)}) = ${fmtInt(ans)}`,
          html: k => cellbox(k, `Find the missing integer:`, `<div class="row" style="justify-content:center"><span class="eqbig">${blank(k, fmtInt(a), "xs")} ${o} ${b < 0 ? `(${fmtInt(b)})` : b} = ${fmtInt(ans)}</span></div>`),
          id: `ce2b3:1:${o}:${a}:${b}`
        };
      }
      return {
        q: `Find the missing integer: ${fmtInt(a)} ${o} ___ = ${fmtInt(ans)}`, a: fmtInt(b),
        note: `${fmtInt(a)} ${o} (${fmtInt(b)}) = ${fmtInt(ans)}`,
        html: k => cellbox(k, `Find the missing integer:`, `<div class="row" style="justify-content:center"><span class="eqbig">${fmtInt(a)} ${o} ${blank(k, fmtInt(b), "xs")} = ${fmtInt(ans)}</span></div>`),
        id: `ce2b3:2:${o}:${a}:${b}`
      };
    }
    if (o === "×") {
      const a = pickNonZero(rng, -12, 12), b = pickNonZero(rng, -12, 12);
      if (a > 0 && b > 0) return null;
      return {
        q: `Find the missing integer: ${fmtInt(a)} × ___ = ${fmtInt(a * b)}`, a: fmtInt(b),
        note: `${fmtInt(a * b)} ÷ ${fmtInt(a)} = ${fmtInt(b)}`,
        html: k => cellbox(k, `Find the missing integer:`, `<div class="row" style="justify-content:center"><span class="eqbig">${fmtInt(a)} × ${blank(k, fmtInt(b), "xs")} = ${fmtInt(a * b)}</span></div>`),
        id: `ce2b3:x:${a}:${b}`
      };
    }
    const b = pickNonZero(rng, -12, 12), qv = pickNonZero(rng, -12, 12), a = b * qv;
    if (a > 0 && b > 0) return null;
    return {
      q: `Find the missing integer: ___ ÷ ${b < 0 ? `(${fmtInt(b)})` : b} = ${fmtInt(qv)}`, a: fmtInt(a),
      note: `${fmtInt(b)} × ${fmtInt(qv)} = ${fmtInt(a)}`,
      html: k => cellbox(k, `Find the missing integer:`, `<div class="row" style="justify-content:center"><span class="eqbig">${blank(k, fmtInt(a), "xs")} ÷ ${b < 0 ? `(${fmtInt(b)})` : b} = ${fmtInt(qv)}</span></div>`),
      id: `ce2b3:d:${a}:${b}`
    };
  }, x => x.id);
  recItems(ctx, 3, m3, true);
  const s3 = sheet(ctx, 3, t, "Mixed operations and missing integers", "Use inverse operations and sign rules to find each missing integer.",
    k => wpCells(lettered(m3.map(it => it.html(k))), ROWS3),
    [`<span>(−6) × ___ = 42 → 42 ÷ (−6) = <b>−7</b> (negative × negative = positive).</span>`, "(−6) × (−7) = 42."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "6.CE.2.b", strand: "CE", title: "Operations with Integers", levels: ["Add and subtract integers", "Multiply and divide integers", "Mixed operations and missing integers"], build: buildCE2b });

// ---------------------------------------------------------------- 6.CE.2.c  Simplify expressions with | | and graph on number line
function buildCE2c(ctx) {
  const t = "Absolute Value Expressions";
  const genAbsOp = (inside, count, tag) => ctx.gen(count, rng => {
    const a = pickNonZero(rng, -10, 10), b = pickNonZero(rng, -10, 10);
    if (inside) {
      const isAdd = rng.next() < 0.5;
      if (a > 0 && b > 0 && isAdd) return null;
      const inner = isAdd ? a + b : a - b;
      const val = Math.abs(inner);
      if (val > 10) return null;
      const exprT = `|${fmtInt(a)} ${isAdd ? "+" : "−"} ${b < 0 ? `(${fmtInt(b)})` : b}|`;
      const exprH = absHtml(`${fmtInt(a)} ${isAdd ? "+" : "−"} ${b < 0 ? `(${fmtInt(b)})` : b}`);
      return { q: `Simplify ${exprT} and plot on the number line`, a: String(val), note: `Inside = ${fmtInt(inner)}, |${fmtInt(inner)}| = ${val}`, exprH, val, inner, id: `${tag}:in:${a}:${isAdd ? "+" : "-"}:${b}` };
    }
    const isAdd = rng.next() < 0.45;
    if (a > 0 && b > 0) return null;
    const val = isAdd ? Math.abs(a) + Math.abs(b) : Math.abs(a) - Math.abs(b);
    if (val < -10 || val > 10) return null;
    const exprT = `|${fmtInt(a)}| ${isAdd ? "+" : "−"} |${fmtInt(b)}|`;
    const exprH = `${absHtml(fmtInt(a))} ${op(isAdd ? "+" : "−")} ${absHtml(fmtInt(b))}`;
    return { q: `Simplify ${exprT} and plot on the number line`, a: fmtInt(val), note: `${Math.abs(a)} ${isAdd ? "+" : "−"} ${Math.abs(b)} = ${fmtInt(val)}`, exprH, val, id: `${tag}:out:${a}:${isAdd ? "+" : "-"}:${b}` };
  }, x => x.id);

  // L1: |a + b| and |a - b| + plot result on interactive number line
  const it1 = genAbsOp(true, 6, "ce2c1").map(x => ({
    ...x,
    html: k => `<div class="stack"><div class="row"><span class="eqbig">${x.exprH}${EQ}${blank(k, x.a, "xs")}</span></div><div class="svgwrap">${intLine({ min: -10, max: 10, labelStep: 2, keyPoints: k ? [{ v: x.val, lab: x.a }] : [], interactive: !k, targetPts: [x.val], width: 255, height: 48 })}</div>${kstep(k, x.note)}</div>`
  }));
  recItems(ctx, 1, it1);
  const s1 = sheet(ctx, 1, t, "Simplify inside absolute value bars", "Simplify the operation inside the absolute value bars first, take the absolute value, and plot the result on the number line.",
    k => wpCells(numbered(it1.map(it => it.html(k))), ROWS3),
    [`<span>${absHtml("−7 + 3")} = ${absHtml("−4")} = <b>4</b>. Plot a dot at 4 on the number line.</span>`, "|−7 + 3| = |−4| = 4."], PB);

  // L2: |a| ± |b| + interactive number line
  const it2 = genAbsOp(false, 6, "ce2c2").map(x => ({
    ...x,
    html: k => `<div class="stack"><div class="row"><span class="eqbig">${x.exprH}${EQ}${blank(k, x.a, "xs")}</span></div><div class="svgwrap">${intLine({ min: -10, max: 10, labelStep: 2, keyPoints: k ? [{ v: x.val, lab: x.a }] : [], interactive: !k, targetPts: [x.val], width: 255, height: 48 })}</div>${kstep(k, x.note)}</div>`
  }));
  recItems(ctx, 2, it2);
  const s2 = sheet(ctx, 2, t, "Absolute values with operations", "Find each absolute value first, then add or subtract. Plot your answer on the number line.",
    k => wpCells(numbered(it2.map(it => it.html(k))), ROWS3),
    [`<span>${absHtml("−3")} − ${absHtml("−7")} = 3 − 7 = <b>−4</b>. (Notice: subtracting absolute values CAN be negative!)</span>`, "|−3| − |−7| = 3 − 7 = −4."], PB);

  // L3: Parametric multiply/divide inside | |, compare |a + b| vs |a| + |b|, |a| - |b| plot, |a - b| vs |a| - |b|
  const mulDivAbs = ctx.gen(3, (rng, idx) => {
    const isMul = idx < 2;
    if (isMul) {
      const a = pickNonZero(rng, -5, 5), b = pickNonZero(rng, -5, 5);
      if (a > 0 && b > 0) return null;
      const inner = a * b, val = Math.abs(inner);
      if (val < 1 || val > 10) return null;
      const exprH = absHtml(`${fmtInt(a)} × ${b < 0 ? `(${fmtInt(b)})` : b}`);
      return { a, b, isMul, inner, val, exprH, id: `ce2c3m:x:${a}:${b}` };
    }
    const b = pickNonZero(rng, -6, 6), qv = pickNonZero(rng, -10, 10);
    const a = b * qv;
    if (a > 0 && b > 0) return null;
    if (Math.abs(a) > 60) return null;
    const val = Math.abs(qv);
    const exprH = absHtml(`${fmtInt(a)} ÷ ${b < 0 ? `(${fmtInt(b)})` : b}`);
    return { a, b, isMul, inner: qv, val, exprH, id: `ce2c3m:d:${a}:${b}` };
  }, x => x.id);

  const cmpAdd = ctx.gen(1, rng => {
    const sameSign = rng.next() < 0.25;
    let a, b;
    if (sameSign) {
      a = -rng.int(2, 9); b = -rng.int(2, 9);
    } else {
      a = -rng.int(2, 10); b = rng.int(1, 9);
      if (rng.next() < 0.5) { const t0 = a; a = b; b = t0; }
    }
    const v1 = Math.abs(a + b), v2 = Math.abs(a) + Math.abs(b);
    const eq = v1 === v2;
    const bDisp = b < 0 ? `(${fmtInt(b)})` : String(b);
    return { a, b, bDisp, v1, v2, eq, id: `ce2c3ca:${a}:${b}` };
  }, x => x.id)[0];

  const subPlot = ctx.gen(1, rng => {
    const a = -rng.int(2, 10), b = -rng.int(2, 10);
    if (a === b) return null;
    const val = Math.abs(a) - Math.abs(b);
    if (val < -8 || val > 8) return null;
    return { a, b, val, id: `ce2c3sp:${a}:${b}` };
  }, x => x.id)[0];

  const cmpSub = ctx.gen(1, rng => {
    const a = -rng.int(2, 10), b = rng.int(1, 9);
    const v1 = Math.abs(a - b), v2 = Math.abs(a) - Math.abs(b);
    if (v1 === v2) return null;
    return { a, b, v1, v2, id: `ce2c3cs:${a}:${b}` };
  }, x => x.id)[0];

  const it3 = [
    ...mulDivAbs.map(({ a, b, isMul, inner, val, exprH }) => ({
      q: `Simplify |${fmtInt(a)} ${isMul ? "×" : "÷"} ${fmtInt(b)}| and plot`, a: String(val), note: `|${fmtInt(inner)}| = ${val}`,
      html: k => `<div class="stack"><div class="row"><span class="eqbig">${exprH}${EQ}${blank(k, String(val), "xs")}</span></div><div class="svgwrap">${intLine({ min: -10, max: 10, labelStep: 2, keyPoints: k ? [{ v: val, lab: String(val) }] : [], interactive: !k, targetPts: [val], width: 255, height: 48 })}</div>${kstep(k, `|${fmtInt(inner)}| = ${val}`)}</div>`
    })),
    { q: `Compare |${fmtInt(cmpAdd.a)} + ${cmpAdd.bDisp}| and |${fmtInt(cmpAdd.a)}| + |${fmtInt(cmpAdd.b)}|. Are they equal?`, a: `${cmpAdd.eq ? "Yes" : "No"} (${cmpAdd.v1} vs. ${cmpAdd.v2})`, note: `|${fmtInt(cmpAdd.a + cmpAdd.b)}| = ${cmpAdd.v1}, while ${Math.abs(cmpAdd.a)} + ${Math.abs(cmpAdd.b)} = ${cmpAdd.v2}.`,
      html: k => cellbox(k, `Compare <b>${absHtml(`${fmtInt(cmpAdd.a)} + ${cmpAdd.bDisp}`)}</b> and <b>${absHtml(fmtInt(cmpAdd.a))} + ${absHtml(fmtInt(cmpAdd.b))}</b>. Are they equal?`, `<div class="row">${words(k, ["Yes", "No"], cmpAdd.eq ? 0 : 1)}${blank(k, `${cmpAdd.v1} vs. ${cmpAdd.v2}`, "s")}</div>`, wline(k), `|${fmtInt(cmpAdd.a + cmpAdd.b)}| = ${cmpAdd.v1}, and ${Math.abs(cmpAdd.a)} + ${Math.abs(cmpAdd.b)} = ${cmpAdd.v2}.`) },
    { q: `Simplify |${fmtInt(subPlot.a)}| − |${fmtInt(subPlot.b)}| and plot on the number line.`, a: fmtInt(subPlot.val), note: `${Math.abs(subPlot.a)} − ${Math.abs(subPlot.b)} = ${fmtInt(subPlot.val)}`,
      html: k => cellbox(k, `Simplify <b>${absHtml(fmtInt(subPlot.a))} − ${absHtml(fmtInt(subPlot.b))}</b> and plot it.`, `<div class="row"><span>Value:</span>${blank(k, fmtInt(subPlot.val), "xs")}</div><div class="svgwrap">${intLine({ min: -8, max: 8, labelStep: 2, keyPoints: k ? [{ v: subPlot.val, lab: fmtInt(subPlot.val) }] : [], interactive: !k, targetPts: [subPlot.val], width: 250, height: 46 })}</div>`) },
    { q: `Evaluate |${fmtInt(cmpSub.a)} − ${cmpSub.b}| and |${fmtInt(cmpSub.a)}| − |${cmpSub.b}|.`, a: `${cmpSub.v1} vs. ${fmtInt(cmpSub.v2)}`, note: `|${fmtInt(cmpSub.a - cmpSub.b)}| = ${cmpSub.v1}, while ${Math.abs(cmpSub.a)} − ${cmpSub.b} = ${fmtInt(cmpSub.v2)}.`,
      html: k => cellbox(k, `Evaluate both: <b>${absHtml(`${fmtInt(cmpSub.a)} − ${cmpSub.b}`)}</b> and <b>${absHtml(fmtInt(cmpSub.a))} − ${absHtml(String(cmpSub.b))}</b>.`, `<div class="row"><span>${absHtml(`${fmtInt(cmpSub.a)} − ${cmpSub.b}`)} =</span>${blank(k, String(cmpSub.v1), "xs")}<span>${absHtml(fmtInt(cmpSub.a))} − ${absHtml(String(cmpSub.b))} =</span>${blank(k, fmtInt(cmpSub.v2), "xs")}</div>`, "", `|${fmtInt(cmpSub.a - cmpSub.b)}| = ${cmpSub.v1} vs. ${Math.abs(cmpSub.a)} − ${cmpSub.b} = ${fmtInt(cmpSub.v2)}`) }
  ];
  recItems(ctx, 3, it3, true);
  const s3 = sheet(ctx, 3, t, "Multiply, divide, and compare", "Evaluate each absolute value expression carefully—order of operations inside vs. outside bars matters!",
    k => wpCells(lettered(it3.map(it => it.html(k))), ROWS3),
    [`<span>${absHtml("−3 × 2")} = ${absHtml("−6")} = <b>6</b>. &nbsp; ${absHtml("−4 + 1")} = 3, but ${absHtml("−4")} + ${absHtml("1")} = 5.</span>`, "|−3×2|=6; |−4+1|=3 vs |−4|+|1|=5."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "6.CE.2.c", strand: "CE", title: "Absolute Value Expressions", levels: ["Simplify inside absolute value bars", "Absolute values with operations", "Multiply, divide, and compare"], build: buildCE2c });

// ---------------------------------------------------------------- 6.CE.2.d  1- and 2-step integer word problems
function buildCE2d(ctx) {
  const t = "Integer Word Problems";
  const N = namer(ctx);

  // L1: One-step add/subtract integer word problems (10 parametric templates via ctx.gen)
  const usedT1 = new Set();
  const p1 = ctx.gen(6, rng => {
    const tpls = [
      () => { const a = -rng.int(3, 25), b = rng.int(5, 35), r = a + b; return { key: "t1", txt: `The morning temperature was <b>${fmtInt(a)}°F</b>. It rose by <b>${b}°F</b> by noon. <b>What was the noon temperature?</b>`, unit: "°F", ans: fmtInt(r), steps: `${fmtInt(a)} + ${b} = ${fmtInt(r)}`, id: `ce2d1:t1:${a}:${b}` }; },
      () => { const a = rng.int(2, 22), b = rng.int(10, 38), r = a - b; return { key: "t2", txt: `The afternoon temperature was <b>${a}°F</b>. It dropped <b>${b}°F</b> overnight. <b>What was the overnight temperature?</b>`, unit: "°F", ans: fmtInt(r), steps: `${a} − ${b} = ${fmtInt(r)}`, id: `ce2d1:t2:${a}:${b}` }; },
      () => { const a = -rng.int(12, 75), b = rng.int(8, 55), r = a - b; return { key: "d1", txt: `A diver was at <b>${fmtInt(a)} feet</b> and swam down another <b>${b} feet</b>. <b>What is the diver's new elevation?</b>`, unit: "ft", ans: fmtInt(r), steps: `${fmtInt(a)} − ${b} = ${fmtInt(r)}`, id: `ce2d1:d1:${a}:${b}` }; },
      () => { const a = -rng.int(25, 110), b = rng.int(12, 85), r = a + b; return { key: "s1", txt: `A submarine was at <b>${fmtInt(a)} meters</b> and rose <b>${b} meters</b>. <b>What is its new depth?</b>`, unit: "m", ans: fmtInt(r), steps: `${fmtInt(a)} + ${b} = ${fmtInt(r)}`, id: `ce2d1:s1:${a}:${b}` }; },
      () => { const a = rng.int(15, 75), b = rng.int(25, 120), r = a - b; if (b <= a) return null; return { key: "b1", txt: `${N()} had <b>$${a}</b> in an account and withdrew <b>$${b}</b>. <b>What is the new balance?</b>`, unit: "dollars", ans: fmtInt(r), steps: `${a} − ${b} = ${fmtInt(r)}`, id: `ce2d1:b1:${a}:${b}` }; },
      () => { const a = -rng.int(5, 45), b = rng.int(10, 65), r = b - a; return { key: "e1", txt: `A valley is at <b>${fmtInt(a)} ft</b> and a hill is at <b>+${b} ft</b>. <b>What is the difference in elevation?</b>`, unit: "ft", ans: fmtInt(r), steps: `${b} − (${fmtInt(a)}) = ${b} + ${Math.abs(a)} = ${r}`, id: `ce2d1:e1:${a}:${b}` }; },
      () => { const a = -rng.int(2, 6), b = rng.int(5, 18), r = a + b; return { key: "el", txt: `An elevator started at floor <b>${fmtInt(a)}</b> in the garage and went up <b>${b} floors</b>. <b>What floor is it on now?</b>`, unit: "floor", ans: fmtInt(r), steps: `${fmtInt(a)} + ${b} = ${fmtInt(r)}`, id: `ce2d1:el:${a}:${b}` }; },
      () => { const a = -rng.int(3, 15), b = rng.int(4, 24), r = a + b; return { key: "fb", txt: `A football team lost <b>${Math.abs(a)} yards</b> on first down and gained <b>${b} yards</b> on second down. <b>What is the net change?</b>`, unit: "yards", ans: fmtInt(r), steps: `${fmtInt(a)} + ${b} = ${fmtInt(r)}`, id: `ce2d1:fb:${a}:${b}` }; },
      () => { const a = -rng.int(10, 40), b = rng.int(15, 65), r = a + b; return { key: "sc", txt: `${N()} had a trivia score of <b>${fmtInt(a)} points</b> and earned <b>${b} points</b>. <b>What is the new score?</b>`, unit: "points", ans: fmtInt(r), steps: `${fmtInt(a)} + ${b} = ${fmtInt(r)}`, id: `ce2d1:sc:${a}:${b}` }; },
      () => { const a = -rng.int(4, 22), b = rng.int(6, 30), r = a - b; return { key: "fr", txt: `A freezer was set to <b>${fmtInt(a)}°C</b> and cooled by another <b>${b}°C</b>. <b>What is the new temperature?</b>`, unit: "°C", ans: fmtInt(r), steps: `${fmtInt(a)} − ${b} = ${fmtInt(r)}`, id: `ce2d1:fr:${a}:${b}` }; }
    ];
    const item = rng.pick(tpls)();
    if (!item || usedT1.has(item.key)) return null;
    usedT1.add(item.key);
    return item;
  }, x => x.id);
  const it1 = p1.map(x => ({ q: htmlText(x.txt), a: `${x.ans} ${x.unit}`, note: x.steps, html: k => wpBody(k, { text: x.txt, unit: x.unit, ans: x.ans, steps: x.steps }) }));
  recItems(ctx, 1, it1);
  const s1 = sheet(ctx, 1, t, "One-step add and subtract", "Write an integer equation and solve each real-world problem.",
    k => wpCells(numbered(it1.map(it => it.html(k))), ROWS3),
    [`<span>Start at −6°F, rise 10°F: −6 + 10 = <b>4°F</b>.</span>`, "−6 + 10 = 4°F."], PB);

  // L2: One-step multiply/divide integer word problems (10 parametric templates via ctx.gen)
  const usedT2 = new Set();
  const p2 = ctx.gen(6, rng => {
    const tpls = [
      () => { const d = rng.int(2, 9), h = rng.int(3, 9), r = -d * h; return { key: "td", txt: `The temperature dropped <b>${d}°F each hour</b> for <b>${h} hours</b>. <b>What was the total change in temperature?</b>`, unit: "°F", ans: fmtInt(r), steps: `${h} × (−${d}) = ${fmtInt(r)}`, id: `ce2d2:td:${d}:${h}` }; },
      () => { const d = rng.int(3, 12), m = rng.int(4, 10), r = -d * m; return { key: "dv", txt: `A scuba diver descends <b>${d} feet per minute</b> for <b>${m} minutes</b>. <b>What is the change in elevation?</b>`, unit: "ft", ans: fmtInt(r), steps: `${m} × (−${d}) = ${fmtInt(r)}`, id: `ce2d2:dv:${d}:${m}` }; },
      () => { const per = rng.int(3, 14), n = rng.int(3, 8), tot = -per * n; return { key: "st", txt: `A stock dropped <b>$${Math.abs(tot)}</b> evenly over <b>${n} days</b>. <b>What was the average change per day?</b>`, unit: "dollars/day", ans: fmtInt(-per), steps: `${fmtInt(tot)} ÷ ${n} = ${fmtInt(-per)}`, id: `ce2d2:st:${per}:${n}` }; },
      () => { const per = rng.int(2, 9), n = rng.int(4, 9), tot = -per * n; return { key: "tc", txt: `The temperature changed by <b>${fmtInt(tot)}°C</b> equally over <b>${n} hours</b>. <b>What was the hourly change?</b>`, unit: "°C/hr", ans: fmtInt(-per), steps: `${fmtInt(tot)} ÷ ${n} = ${fmtInt(-per)}`, id: `ce2d2:tc:${per}:${n}` }; },
      () => { const w = rng.int(5, 25), wk = rng.int(3, 8), r = -w * wk; return { key: "ln", txt: `${N()} spends <b>$${w}</b> on lunch every week for <b>${wk} weeks</b>. <b>Represent the total change in savings.</b>`, unit: "dollars", ans: fmtInt(r), steps: `${wk} × (−${w}) = ${fmtInt(r)}`, id: `ce2d2:ln:${w}:${wk}` }; },
      () => { const p = rng.int(3, 12), n = rng.int(4, 11), r = -p * n; return { key: "tr", txt: `In a trivia game, each wrong answer loses <b>${p} points</b>. ${N()} missed <b>${n} questions</b>. <b>What is the point change?</b>`, unit: "points", ans: fmtInt(r), steps: `${n} × (−${p}) = ${fmtInt(r)}`, id: `ce2d2:tr:${p}:${n}` }; },
      () => { const per = rng.int(4, 15), n = rng.int(3, 8), tot = -per * n; return { key: "sb", txt: `A submarine descended <b>${Math.abs(tot)} meters</b> at a steady rate over <b>${n} minutes</b>. <b>What was the change per minute?</b>`, unit: "m/min", ans: fmtInt(-per), steps: `${fmtInt(tot)} ÷ ${n} = ${fmtInt(-per)}`, id: `ce2d2:sb:${per}:${n}` }; },
      () => { const d = rng.int(2, 8), s = rng.int(4, 9), r = -d * s; return { key: "dr", txt: `A drone lowers its altitude by <b>${d} meters each second</b> for <b>${s} seconds</b>. <b>Total change in altitude?</b>`, unit: "m", ans: fmtInt(r), steps: `${s} × (−${d}) = ${fmtInt(r)}`, id: `ce2d2:dr:${d}:${s}` }; },
      () => { const per = rng.int(5, 20), n = rng.int(3, 7), tot = -per * n; return { key: "db", txt: `A group of <b>${n} friends</b> shared a debt of <b>${fmtInt(tot)} dollars</b> equally. <b>What integer represents each friend's share?</b>`, unit: "dollars", ans: fmtInt(-per), steps: `${fmtInt(tot)} ÷ ${n} = ${fmtInt(-per)}`, id: `ce2d2:db:${per}:${n}` }; },
      () => { const p = rng.int(2, 6), rds = rng.int(3, 8), r = -p * rds; return { key: "gf", txt: `${N()} scored <b>−${p}</b> on each of <b>${rds} golf rounds</b>. <b>What was ${N()}'s total score?</b>`, unit: "points", ans: fmtInt(r), steps: `${rds} × (−${p}) = ${fmtInt(r)}`, id: `ce2d2:gf:${p}:${rds}` }; }
    ];
    const item = rng.pick(tpls)();
    if (!item || usedT2.has(item.key)) return null;
    usedT2.add(item.key);
    return item;
  }, x => x.id);
  const it2 = p2.map(x => ({ q: htmlText(x.txt), a: `${x.ans} ${x.unit}`, note: x.steps, html: k => wpBody(k, { text: x.txt, unit: x.unit, ans: x.ans, steps: x.steps }) }));
  recItems(ctx, 2, it2);
  const s2 = sheet(ctx, 2, t, "Multiply and divide in context", "Use negative integers for drops, losses, or descents. Write an equation and solve.",
    k => wpCells(numbered(it2.map(it => it.html(k))), ROWS3),
    [`<span>Drops 4°F per hour for 5 hours: 5 × (−4) = <b>−20°F</b>.</span>`, "5 × (−4) = −20°F."], PB);

  // L3: Two-step integer word problems (10 parametric templates via ctx.gen)
  const usedT3 = new Set();
  const p3 = ctx.gen(6, rng => {
    const tpls = [
      () => { const st = rng.int(4, 24), dr = rng.int(3, 8), hr = rng.int(4, 7), r = st - dr * hr; return { key: "t3", txt: `At 6 PM it was <b>${st}°F</b>. The temperature dropped <b>${dr}°F per hour</b> for <b>${hr} hours</b>. <b>What was the final temperature?</b>`, unit: "°F", ans: fmtInt(r), steps: `${st} + ${hr}×(−${dr}) = ${st} − ${dr * hr} = ${fmtInt(r)}`, id: `ce2d3:t3:${st}:${dr}:${hr}` }; },
      () => { const st = -rng.int(15, 65), up = rng.int(4, 12), m = rng.int(3, 7), r = st + up * m; return { key: "s3", txt: `A submarine starts at <b>${fmtInt(st)} m</b> and rises <b>${up} m per minute</b> for <b>${m} minutes</b>. <b>What is its new depth?</b>`, unit: "m", ans: fmtInt(r), steps: `${fmtInt(st)} + ${up * m} = ${fmtInt(r)}`, id: `ce2d3:s3:${st}:${up}:${m}` }; },
      () => { const bal = rng.int(20, 65), w = rng.int(12, 28), n = rng.int(3, 5), r = bal - w * n; return { key: "b3", txt: `${N()} has <b>$${bal}</b> and makes <b>${n} withdrawals of $${w}</b> each. <b>What is the ending balance?</b>`, unit: "dollars", ans: fmtInt(r), steps: `${bal} − ${w * n} = ${fmtInt(r)}`, id: `ce2d3:b3:${bal}:${w}:${n}` }; },
      () => { const r1 = -rng.int(4, 14), r2 = rng.int(8, 24), r3 = -rng.int(5, 16), r = r1 + r2 + r3; return { key: "f3", txt: `On three football plays, a team had <b>${fmtInt(r1)} yd</b>, <b>+${r2} yd</b>, and <b>${fmtInt(r3)} yd</b>. <b>What was the net gain or loss?</b>`, unit: "yards", ans: fmtInt(r), steps: `${fmtInt(r1)} + ${r2} + (${fmtInt(r3)}) = ${fmtInt(r)}`, id: `ce2d3:f3:${r1}:${r2}:${r3}` }; },
      () => { const c = rng.int(4, 11), w = rng.int(3, 9), rp = rng.pick([3, 4, 5]), wp = rng.pick([2, 3]), r = c * rp - w * wp; return { key: "q3", txt: `A quiz gives <b>+${rp} points</b> per right answer and <b>−${wp}</b> per wrong answer. ${N()} got <b>${c} right</b> and <b>${w} wrong</b>. <b>Total score?</b>`, unit: "points", ans: fmtInt(r), steps: `${c}×${rp} + ${w}×(−${wp}) = ${c * rp} − ${w * wp} = ${fmtInt(r)}`, id: `ce2d3:q3:${c}:${w}:${rp}:${wp}` }; },
      () => { const mean = rng.int(-10, 6); const a = rng.int(-18, -2), b = rng.int(2, 16), c = rng.int(-14, 4); const d = mean * 4 - (a + b + c); if (Math.abs(d) > 25) return null; return { key: "m3", txt: `Four winter lows were <b>${fmtInt(a)}°F</b>, <b>${fmtInt(b)}°F</b>, <b>${fmtInt(c)}°F</b>, and <b>${fmtInt(d)}°F</b>. <b>What was the mean low temperature?</b>`, unit: "°F", ans: fmtInt(mean), steps: `Sum = ${fmtInt(mean * 4)}; ${fmtInt(mean * 4)} ÷ 4 = ${fmtInt(mean)}`, id: `ce2d3:m3:${a}:${b}:${c}:${d}` }; },
      () => { const st = -rng.int(8, 30), dep = rng.int(20, 60), w = rng.int(10, 25), n = rng.int(2, 4), r = st + dep - w * n; return { key: "bk", txt: `${N()}'s account started at <b>${fmtInt(st)} dollars</b>, received a <b>$${dep} deposit</b>, then had <b>${n} fees of $${w}</b>. <b>Ending balance?</b>`, unit: "dollars", ans: fmtInt(r), steps: `${fmtInt(st)} + ${dep} − ${w * n} = ${fmtInt(r)}`, id: `ce2d3:bk:${st}:${dep}:${w}:${n}` }; },
      () => { const st = -rng.int(20, 50), dn = rng.int(5, 12), m = rng.int(3, 5), up = rng.int(15, 45), r = st - dn * m + up; return { key: "dv", txt: `A diver at <b>${fmtInt(st)} ft</b> descended <b>${dn} ft/min for ${m} min</b>, then rose <b>${up} ft</b>. <b>Final elevation?</b>`, unit: "ft", ans: fmtInt(r), steps: `${fmtInt(st)} − ${dn * m} + ${up} = ${fmtInt(r)}`, id: `ce2d3:dv:${st}:${dn}:${m}:${up}` }; },
      () => { const st = rng.int(35, 80), dr = rng.int(4, 11), dy = rng.int(4, 6), rb = rng.int(6, 18), r = st - dr * dy + rb; return { key: "sk", txt: `A stock started at <b>$${st}</b>, fell <b>$${dr} per day for ${dy} days</b>, then rose <b>$${rb}</b>. <b>Final price?</b>`, unit: "dollars", ans: fmtInt(r), steps: `${st} − ${dr * dy} + ${rb} = ${fmtInt(r)}`, id: `ce2d3:sk:${st}:${dr}:${dy}:${rb}` }; },
      () => { const st = rng.int(10, 25), c1 = -rng.int(4, 9), rds = rng.int(3, 6), bon = rng.int(5, 15), r = st + c1 * rds + bon; return { key: "gm", txt: `${N()} had <b>${st} points</b>, lost <b>${Math.abs(c1)} points in each of ${rds} rounds</b>, then won a <b>${bon}-point bonus</b>. <b>Final score?</b>`, unit: "points", ans: fmtInt(r), steps: `${st} + ${rds}×(${fmtInt(c1)}) + ${bon} = ${fmtInt(r)}`, id: `ce2d3:gm:${st}:${c1}:${rds}:${bon}` }; }
    ];
    const item = rng.pick(tpls)();
    if (!item || usedT3.has(item.key)) return null;
    usedT3.add(item.key);
    return item;
  }, x => x.id);
  const it3 = p3.map(x => ({ q: htmlText(x.txt), a: `${x.ans} ${x.unit}`, note: x.steps, html: k => wpBody(k, { text: x.txt, unit: x.unit, ans: x.ans, steps: x.steps }) }));
  recItems(ctx, 3, it3, true);
  const s3 = sheet(ctx, 3, t, "Two-step integer problems", "Solve each two-step problem. Show both steps and check whether your sign makes sense.",
    k => wpCells(lettered(it3.map(it => it.html(k))), ROWS3),
    [`<span>Start at 10°F, drop 4°F/hr for 4 hr: 10 + 4×(−4) = 10 − 16 = <b>−6°F</b>.</span>`, "10 − 16 = −6°F."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "6.CE.2.d", strand: "CE", title: "Integer Word Problems", levels: ["One-step add and subtract", "Multiply and divide in context", "Two-step integer problems"], build: buildCE2d });

// ---------------------------------------------------------------- 6.CE.2  Parent Review
function buildCE2(ctx) {
  const N = namer(ctx);
  const mk = (lvl) => {
    const cnt = ctx.gen(1, rng => {
      const p = rng.int(1, 9), n = rng.int(1, 9);
      if (p === n) return null;
      return { p, n, id: `ce2r_c:${lvl}:${p}:${n}` };
    }, x => x.id)[0];

    const sub = ctx.gen(1, rng => {
      const a = pickNonZero(rng, -22, 22), b = pickNonZero(rng, -22, 22);
      if (a > 0 && b > 0 && a >= b) return null;
      return { a, b, ans: a - b, id: `ce2r_s:${lvl}:${a}-${b}` };
    }, x => x.id)[0];

    const mul = ctx.gen(1, rng => {
      const a = pickNonZero(rng, -12, 12), b = pickNonZero(rng, -12, 12);
      if (a > 0 && b > 0) return null;
      return { a, b, ans: a * b, id: `ce2r_m:${lvl}:${a}x${b}` };
    }, x => x.id)[0];

    const div = ctx.gen(1, rng => {
      const d = pickNonZero(rng, -12, 12), q = pickNonZero(rng, -12, 12);
      if (d > 0 && q > 0) return null;
      return { a: d * q, d, q, id: `ce2r_d:${lvl}:${d * q}/${d}` };
    }, x => x.id)[0];

    const ab = ctx.gen(1, rng => {
      const a = pickNonZero(rng, -10, 10), b = pickNonZero(rng, -10, 10);
      if (lvl === 3) {
        const val = Math.abs(a) - Math.abs(b);
        return { q: `Simplify |${fmtInt(a)}| − |${fmtInt(b)}|`, h: `${absHtml(fmtInt(a))} ${op("−")} ${absHtml(fmtInt(b))}`, ans: fmtInt(val), note: `${Math.abs(a)} − ${Math.abs(b)} = ${fmtInt(val)}`, id: `ce2r_ab:${lvl}:o:${a}:${b}` };
      }
      const isAdd = lvl === 1 || rng.next() < 0.5;
      const inner = isAdd ? a + b : a - b, val = Math.abs(inner);
      const bDisp = b < 0 ? `(${fmtInt(b)})` : String(b);
      const opS = isAdd ? "+" : "−";
      return { q: `Simplify |${fmtInt(a)} ${opS} ${bDisp}|`, h: absHtml(`${fmtInt(a)} ${opS} ${bDisp}`), ans: String(val), note: `|${fmtInt(inner)}| = ${val}`, id: `ce2r_ab:${lvl}:i:${a}${opS}${b}` };
    }, x => x.id)[0];

    const wp = ctx.gen(1, rng => {
      const kind = rng.int(0, 3);
      if (kind === 0) {
        const st = rng.int(3, 18), dr = rng.int(3, 7), hr = rng.int(3, 6), r = st - dr * hr;
        return { txt: `It was <b>${st}°F</b> and dropped <b>${dr}°F per hour</b> for <b>${hr} hours</b>. <b>Final temperature?</b>`, unit: "°F", ans: fmtInt(r), id: `ce2r_w:${lvl}:t:${st}:${dr}:${hr}` };
      }
      if (kind === 1) {
        const st = -rng.int(12, 45), up = rng.int(4, 9), m = rng.int(3, 6), r = st + up * m;
        return { txt: `A diver at <b>${fmtInt(st)} ft</b> rises <b>${up} ft/min</b> for <b>${m} minutes</b>. <b>New elevation?</b>`, unit: "ft", ans: fmtInt(r), id: `ce2r_w:${lvl}:d:${st}:${up}:${m}` };
      }
      if (kind === 2) {
        const bal = rng.int(15, 50), w = rng.int(10, 22), n = rng.int(3, 5), r = bal - w * n;
        return { txt: `${N()} had <b>$${bal}</b> and made <b>${n} withdrawals of $${w}</b>. <b>Ending balance?</b>`, unit: "dollars", ans: fmtInt(r), id: `ce2r_w:${lvl}:b:${bal}:${w}:${n}` };
      }
      const c = rng.int(4, 10), w = rng.int(3, 8), r = c * 3 - w * 2;
      return { txt: `A quiz gives <b>+3</b> per right and <b>−2</b> per wrong answer. ${N()} got <b>${c} right</b> and <b>${w} wrong</b>. <b>Score?</b>`, unit: "points", ans: fmtInt(r), id: `ce2r_w:${lvl}:q:${c}:${w}` };
    }, x => x.id)[0];

    return [
      { q: `Model: ${cnt.p} positive and ${cnt.n} negative counters. Find the sum.`, a: fmtInt(cnt.p - cnt.n), note: "",
        html: k => `<div class="stack"><div class="svgwrap">${countersSVG(cnt.p, cnt.n, { showPairs: k, r: Math.max(cnt.p, cnt.n) >= 9 ? 7.5 : 8 })}</div><div class="row"><span>${cnt.p} + (${fmtInt(-cnt.n)}) =</span>${blank(k, fmtInt(cnt.p - cnt.n), "xs")}</div></div>` },
      { q: `Subtract: ${fmtInt(sub.a)} − ${sub.b < 0 ? `(${fmtInt(sub.b)})` : sub.b}`, a: fmtInt(sub.ans), note: `${fmtInt(sub.a)} + ${fmtInt(-sub.b)}`,
        html: k => cellbox(k, `Find the difference:`, `<div class="row" style="justify-content:center"><span class="eqbig">${fmtInt(sub.a)} − ${sub.b < 0 ? `(${fmtInt(sub.b)})` : sub.b}${EQ}${blank(k, fmtInt(sub.ans), "xs")}</span></div>`) },
      { q: `Multiply: ${fmtInt(mul.a)} × ${mul.b < 0 ? `(${fmtInt(mul.b)})` : mul.b}`, a: fmtInt(mul.ans), note: "",
        html: k => cellbox(k, `Find the product:`, `<div class="row" style="justify-content:center"><span class="eqbig">${fmtInt(mul.a)} × ${mul.b < 0 ? `(${fmtInt(mul.b)})` : mul.b}${EQ}${blank(k, fmtInt(mul.ans), "xs")}</span></div>`) },
      { q: `Divide: ${fmtInt(div.a)} ÷ ${div.d < 0 ? `(${fmtInt(div.d)})` : div.d}`, a: fmtInt(div.q), note: "",
        html: k => cellbox(k, `Find the quotient:`, `<div class="row" style="justify-content:center"><span class="eqbig">${fmtInt(div.a)} ÷ ${div.d < 0 ? `(${fmtInt(div.d)})` : div.d}${EQ}${blank(k, fmtInt(div.q), "xs")}</span></div>`) },
      { q: ab.q, a: ab.ans, note: ab.note,
        html: k => cellbox(k, `Simplify:`, `<div class="row" style="justify-content:center"><span class="eqbig">${ab.h}${EQ}${blank(k, ab.ans, "xs")}</span></div>`) },
      { q: htmlText(wp.txt), a: `${wp.ans} ${wp.unit}`, note: "",
        html: k => wpBody(k, { text: wp.txt, unit: wp.unit, ans: wp.ans }) }
    ];
  };
  return buildReview(ctx, "Integer Operations Review", ["Mixed review", "Mixed review", "Mixed review"],
    ["Mixed review of SOL 6.CE.2 (integer models, +, −, ×, ÷, absolute value, and word problems).", "Mixed review of SOL 6.CE.2. Show your work.", "Mixed review of SOL 6.CE.2. Solve and justify."],
    [[`<span>Add opposite to subtract; same signs → positive (×, ÷), different signs → negative.</span>`, "Same signs +, different signs −."],
     [`<span>Simplify inside | | bars before taking the absolute value.</span>`, "Inside | | first."],
     [`<span>Use negative integers for drops, losses, and depths.</span>`, "Drops and depths are negative."]],
    () => mk(1), () => mk(2), () => mk(3));
}
register({ code: "6.CE.2", strand: "CE", title: "Integer Operations Review", levels: ["Mixed review", "Mixed review", "Mixed review"], parent: ["6.CE.2.a", "6.CE.2.b", "6.CE.2.c", "6.CE.2.d"], build: buildCE2 });
