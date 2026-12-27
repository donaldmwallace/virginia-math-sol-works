/* Grade 3 — Computation and Estimation (3.CE.1 – 3.CE.2, 14 Virginia 2023 SOL codes) */
(() => {
"use strict";

const sh = (ctx, lvl, title, sub, dirs, bodyf, exHtml) => sheet(3, ctx, lvl, title, sub, dirs, bodyf, exHtml);
const roundTo = (n, p) => Math.round(n / p) * p;

function vertHtml(a, op, b, k, ans, w = "66px") {
  return `<div class="vert-op"><span></span><span>${fmtNum(a)}</span><span>${op}</span><span>${fmtNum(b)}</span><span class="vbar">${inp(k, ans, { sm: true, w })}</span></div>`;
}

function makeChoices(rng, correctVal, distractors) {
  const seen = new Set([String(correctVal)]);
  const pool = [String(correctVal)];
  for (const d of distractors) {
    const s = String(d);
    if (!seen.has(s)) { seen.add(s); pool.push(s); }
    if (pool.length === 4) break;
  }
  const opts = rng.shuffle(pool);
  return { opts, idx: opts.indexOf(String(correctVal)) };
}

function makeMatchData(rng, pairs) {
  // pairs: [{ l, r, val }] with distinct val
  const n = pairs.length;
  const order = rng.shuffle(range(0, n - 1));
  const rightHtml = order.map(i => pairs[i].r);
  const perm = range(0, n - 1).map(lIdx => order.indexOf(lIdx));
  const leftHtml = pairs.map(p => p.l);
  return { leftHtml, rightHtml, perm };
}

// Helpers for 3-digit addition & subtraction within 1,000
function genAddNoRegroup(rng) {
  const a1 = rng.int(1, 7), b1 = rng.int(1, 9 - a1);
  const a10 = rng.int(1, 7), b10 = rng.int(1, 9 - a10);
  const a100 = rng.int(1, 7), b100 = rng.int(1, 9 - a100);
  const a = a100 * 100 + a10 * 10 + a1;
  const b = b100 * 100 + b10 * 10 + b1;
  return { id: `anr_${a}_${b}`, a, b, op: "+", ans: a + b };
}

function genSubNoRegroup(rng) {
  const b1 = rng.int(1, 7), a1 = rng.int(b1 + 1, 9);
  const b10 = rng.int(1, 7), a10 = rng.int(b10, 9);
  const b100 = rng.int(1, 7), a100 = rng.int(b100 + 1, 9);
  const a = a100 * 100 + a10 * 10 + a1;
  const b = b100 * 100 + b10 * 10 + b1;
  return { id: `snr_${a}_${b}`, a, b, op: "−", ans: a - b };
}

function genAddRegroup(rng) {
  const a = rng.int(145, 789);
  const maxB = Math.min(845, 1000 - a);
  if (maxB < 125) return null;
  const b = rng.int(125, maxB);
  const a1 = a % 10, b1 = b % 10;
  const a10 = Math.floor((a % 100) / 10), b10 = Math.floor((b % 100) / 10);
  if (a1 + b1 < 10 && a10 + b10 < 10) return null;
  return { id: `arg_${a}_${b}`, a, b, op: "+", ans: a + b };
}

function genSubRegroup(rng) {
  const a = rng.int(312, 994);
  const b = rng.int(125, a - 45);
  const a1 = a % 10, b1 = b % 10;
  const a10 = Math.floor((a % 100) / 10), b10 = Math.floor((b % 100) / 10);
  if (a1 >= b1 && a10 >= b10) return null;
  return { id: `srg_${a}_${b}`, a, b, op: "−", ans: a - b };
}

function genSubAcrossZero(rng) {
  const h = rng.int(4, 9);
  const o = rng.next() < 0.45 ? 0 : rng.int(1, 6);
  const a = h * 100 + o;
  const b1 = o === 0 ? rng.int(2, 9) : rng.int(o + 1, 9);
  const b10 = rng.int(1, 8);
  const b100 = rng.int(1, h - 1);
  const b = b100 * 100 + b10 * 10 + b1;
  if (b >= a) return null;
  return { id: `saz_${a}_${b}`, a, b, op: "−", ans: a - b };
}

function genNearMult50(rng, minH = 1, maxH = 8) {
  const base = rng.int(minH * 2, maxH * 2) * 50;
  const delta = rng.pick([-14, -12, -9, -8, -7, -6, -4, -3, -2, 2, 3, 4, 6, 7, 8, 9, 12, 14]);
  const val = base + delta;
  if (val < 55 || val > 950) return null;
  return { val, compat: base };
}

// ============================================================================
// 3.CE.1.a — Determine whether an estimate or exact answer is appropriate
// ============================================================================
register({
  code: "3.CE.1.a",
  strand: "CE",
  title: "Estimate vs. Exact Answer",
  levels: ["Clue Words & Context", "Choose & Solve", "Real-World Reasoning"],
  build(ctx) {
    const l1 = ctx.gen(6, (rng, idx) => {
      const [n1, n2] = pickNames(rng, 2);
      const isEst = idx % 2 === 0;
      const a = rng.int(124, 486), b = rng.int(115, 478);
      if (a + b > 990 || a <= b + 20 && !isEst) { /* adjusted per template */ }
      const estTemplates = [
        () => `${n1} read ${a} pages in May and ${b} pages in June. <b>About</b> how many pages did ${n1} read in all?`,
        () => `A school sold ${a} tickets on Friday and ${b} tickets on Saturday. <b>Roughly</b> how many tickets were sold?`,
        () => `${n1} has ${a} stickers and ${n2} has ${b} stickers. <b>Approximately</b> how many stickers do they have together?`,
        () => `A museum had ${Math.max(a, b) + 120} visitors on Saturday and ${Math.min(a, b)} on Sunday. <b>About</b> how many more visited on Saturday?`,
        () => `A baker made ${a} muffins and ${b} bagels. The sign needs a <b>rounded</b> total for the newsletter. Should the baker estimate or find the exact total?`,
        () => `${n1} wants to know <b>roughly</b> how many miles the family drove over two days (${a} miles and ${b} miles).`
      ];
      const exactTemplates = [
        () => `${n1} pays with a \$10 bill for a game that costs \$6. The cashier needs to give the <b>exact</b> change.`,
        () => `There are ${a} third graders and ${b} fourth graders going on a field trip. The teacher must order <b>one seat</b> for every student. How many seats are needed?`,
        () => `${n1} saved ${a} points and earned ${b} more points. The prize costs <b>precisely</b> ${a + b} points. Does ${n1} have enough?`,
        () => `A librarian logged ${Math.max(a, b) + 110} books and checked out ${Math.min(a, b)} books. She must record the <b>exact</b> count left on the shelves.`,
        () => `${n1} collected ${a} cans and ${n2} collected ${b} cans. The principal writes the <b>exact</b> total on the official contest form.`,
        () => `A coach needs <b>one jersey</b> for each of ${a} soccer players and ${b} baseball players. How many jerseys should the coach order?`
      ];
      const tIdx = rng.int(0, 5);
      const text = isEst ? estTemplates[tIdx]() : exactTemplates[tIdx]();
      return { id: `ce1a_1_${isEst ? "e" : "x"}_${tIdx}_${a}_${b}`, text, isEst, ans: isEst ? "Estimate" : "Exact" };
    });

    const l2 = ctx.gen(4, (rng, idx) => {
      const [n1] = pickNames(rng, 1);
      const isEst = idx % 2 === 0;
      const isAdd = idx < 2;
      let a, b, ans, note, text;
      if (isAdd) {
        a = rng.int(123, 468); b = rng.int(114, 487);
        if (a % 10 === 0 || b % 10 === 0 || a + b > 980) return null;
        const ra = roundTo(a, 100), rb = roundTo(b, 100);
        if (ra + rb > 1000) return null;
        if (isEst) {
          ans = ra + rb;
          text = `${n1}'s school collected ${a} books in fall and ${b} books in spring. <b>About</b> how many books did they collect? (Round to the nearest hundred.)`;
          note = `${ra} + ${rb} = ${ans}`;
        } else {
          ans = a + b;
          text = `${n1}'s club sold ${a} wristbands on Monday and ${b} on Tuesday. The treasurer needs the <b>exact</b> total sold.`;
          note = `${a} + ${b} = ${ans}`;
        }
      } else {
        a = rng.int(456, 948); b = rng.int(124, a - 140);
        if (a % 100 === 0 || b % 100 === 0) return null;
        const ra = roundTo(a, 100), rb = roundTo(b, 100);
        if (ra <= rb) return null;
        if (isEst) {
          ans = ra - rb;
          text = `A park printed ${a} maps and gave out ${b} maps. <b>About</b> how many maps are left? (Round to the nearest hundred.)`;
          note = `${ra} − ${rb} = ${ans}`;
        } else {
          ans = a - b;
          text = `A theater has ${a} seats and ${b} seats are filled. How many <b>exact</b> empty seats remain?`;
          note = `${a} − ${b} = ${ans}`;
        }
      }
      return { id: `ce1a_2_${isEst ? "e" : "x"}_${a}_${b}`, text, isEst, ans, note };
    });

    const l3 = ctx.gen(4, (rng, idx) => {
      const [n1, n2] = pickNames(rng, 2);
      const scenarios = [
        () => {
          const a = rng.int(262, 438), b = rng.int(264, 428);
          const ra = roundTo(a, 100), rb = roundTo(b, 100);
          if (a + b > 950 || ra + rb > 1000) return null;
          return {
            id: `ce1a_3_s0_${a}_${b}`,
            text: `${n1} is writing a quick newspaper blurb telling families how many people came to the fair (${a} on Saturday and ${b} on Sunday). Round each to the nearest hundred if an estimate fits.`,
            isEst: true, ans: ra + rb, note: `Estimate: ${ra} + ${rb} = ${ra + rb}`
          };
        },
        () => {
          const a = rng.int(135, 395), b = rng.int(125, 385);
          return {
            id: `ce1a_3_s1_${a}_${b}`,
            text: `The principal is printing name tags for ${a} students in Building A and ${b} students in Building B so every student gets one tag. Find the number of name tags to print.`,
            isEst: false, ans: a + b, note: `Exact: ${a} + ${b} = ${a + b}`
          };
        },
        () => {
          const a = rng.int(520, 880), b = rng.int(135, 385);
          if (a - b < 110) return null;
          return {
            id: `ce1a_3_s2_${a}_${b}`,
            text: `${n2} has ${a} beads and uses ${b} beads for bracelets. ${n2} needs to list the leftover beads on an inventory sheet. How many beads are left?`,
            isEst: false, ans: a - b, note: `Exact: ${a} − ${b} = ${a - b}`
          };
        },
        () => {
          const a = rng.int(565, 888), b = rng.int(182, 342);
          const ra = roundTo(a, 100), rb = roundTo(b, 100);
          if (ra <= rb) return null;
          return {
            id: `ce1a_3_s3_${a}_${b}`,
            text: `A zoo had ${a} guests last week and ${b} guests on rainy Monday. For a poster headline, ${n1} wants a quick rounded difference (nearest hundred) between the two numbers.`,
            isEst: true, ans: ra - rb, note: `Estimate: ${ra} − ${rb} = ${ra - rb}`
          };
        }
      ];
      return scenarios[idx % 4]();
    });

    l1.forEach((p, i) => ctx.rec(1, i + 1, p.text.replace(/<[^>]+>/g, ""), p.ans));
    l2.forEach((p, i) => ctx.rec(2, i + 1, p.text.replace(/<[^>]+>/g, ""), `${p.isEst ? "Estimate" : "Exact"}; ${p.ans}`, p.note));
    l3.forEach((p, i) => ctx.rec(3, i + 1, p.text.replace(/<[^>]+>/g, ""), `${p.isEst ? "Estimate" : "Exact"}; ${p.ans}`, p.note));

    const s1 = sh(ctx, 1, "Estimate or Exact?", "Deciding When to Estimate",
      "Read each story problem. Click <b>Estimate</b> if an approximate answer makes sense, or <b>Exact</b> if a precise answer is needed.",
      k => grid(l1.map((p, i) => qcell(i + 1, p.text, choice(k, ["Estimate", "Exact"], p.isEst ? 0 : 1), true)), 2),
      `"<b>About</b> how many apples?" → <b>Estimate</b> &nbsp;|&nbsp; "Give the <b>exact</b> change" → <b>Exact</b>`
    );

    const s2 = sh(ctx, 2, "Estimate or Exact? Choose & Solve", "Applying Estimation vs. Exact Computation",
      "For each story, choose <b>Estimate</b> or <b>Exact</b>, then find the matching answer.",
      k => vlist(l2.map((p, i) =>
        `<div class="qhead"><span class="qn">${i + 1})</span><span>${p.text}</span></div>` +
        `<div class="qrow" style="margin-top:3px"><span>Best choice:</span> ${choice(k, ["Estimate", "Exact"], p.isEst ? 0 : 1)} <span style="margin-left:10px">Answer:</span> ${inp(k, p.ans, { w: "78px" })}</div>`
      )),
      `"<b>About</b> how many: 312 + 489?" → <b>Estimate</b>, 300 + 500 = <b>800</b>`
    );

    const s3 = sh(ctx, 3, "Estimate or Exact? Real-World Reasoning", "Context-Based Problem Solving",
      "Decide from the situation whether an <b>Estimate</b> or an <b>Exact</b> answer is more appropriate, then solve.",
      k => vlist(l3.map((p, i) =>
        `<div class="qhead"><span class="qn">${i + 1})</span><span>${p.text}</span></div>` +
        `<div class="qrow" style="margin-top:3px"><span>Appropriate type:</span> ${choice(k, ["Estimate", "Exact"], p.isEst ? 0 : 1)} <span style="margin-left:10px">Result:</span> ${inp(k, p.ans, { w: "78px" })}</div>`
      )),
      `Printing 1 badge per student needs an <b>Exact</b> count; a quick newsletter headline can use an <b>Estimate</b>.`
    );

    return { 1: s1, 2: s2, 3: s3 };
  }
});

// ============================================================================
// 3.CE.1.b — Estimate sums and differences within 1,000
// ============================================================================
register({
  code: "3.CE.1.b",
  strand: "CE",
  title: "Estimate Sums & Differences (≤ 1,000)",
  levels: ["Round to Nearest Ten", "Round to Nearest Hundred", "Compatible Numbers & Choices"],
  build(ctx) {
    const l1 = ctx.gen(6, (rng, idx) => {
      const isAdd = idx < 3;
      if (isAdd) {
        const a = rng.int(112, 548), b = rng.int(112, 438);
        if (a % 10 === 0 || b % 10 === 0) return null;
        const ra = roundTo(a, 10), rb = roundTo(b, 10);
        if (a + b > 995 || ra + rb > 1000) return null;
        return { id: `ce1b_1_a_${a}_${b}`, a, b, op: "+", ra, rb, est: ra + rb };
      } else {
        const a = rng.int(342, 968), b = rng.int(112, a - 65);
        if (a % 10 === 0 || b % 10 === 0) return null;
        const ra = roundTo(a, 10), rb = roundTo(b, 10);
        if (ra <= rb) return null;
        return { id: `ce1b_1_s_${a}_${b}`, a, b, op: "−", ra, rb, est: ra - rb };
      }
    });

    const l2 = ctx.gen(6, (rng, idx) => {
      const isAdd = idx < 3;
      if (isAdd) {
        const a = rng.int(115, 585), b = rng.int(115, 485);
        if (a % 100 === 0 || b % 100 === 0) return null;
        const ra = roundTo(a, 100), rb = roundTo(b, 100);
        if (a + b > 995 || ra + rb > 1000 || ra === 0 || rb === 0) return null;
        return { id: `ce1b_2_a_${a}_${b}`, a, b, op: "+", ra, rb, est: ra + rb };
      } else {
        const a = rng.int(355, 945), b = rng.int(115, a - 140);
        if (a % 100 === 0 || b % 100 === 0) return null;
        const ra = roundTo(a, 100), rb = roundTo(b, 100);
        if (ra <= rb || rb === 0) return null;
        return { id: `ce1b_2_s_${a}_${b}`, a, b, op: "−", ra, rb, est: ra - rb };
      }
    });

    const l3Compat = ctx.gen(4, (rng, idx) => {
      const isAdd = idx < 2;
      const p1 = genNearMult50(rng, 1, 7), p2 = genNearMult50(rng, 1, 6);
      if (!p1 || !p2) return null;
      if (isAdd) {
        if (p1.compat + p2.compat > 1000 || p1.val + p2.val > 1000) return null;
        return { id: `ce1b_3_ca_${p1.val}_${p2.val}`, a: p1.val, b: p2.val, op: "+", ca: p1.compat, cb: p2.compat, est: p1.compat + p2.compat };
      } else {
        const hi = p1.compat > p2.compat ? p1 : p2;
        const lo = p1.compat > p2.compat ? p2 : p1;
        if (hi.compat - lo.compat < 100 || hi.val <= lo.val) return null;
        return { id: `ce1b_3_cs_${hi.val}_${lo.val}`, a: hi.val, b: lo.val, op: "−", ca: hi.compat, cb: lo.compat, est: hi.compat - lo.compat };
      }
    });

    const l3Choice = ctx.gen(2, (rng, idx) => {
      const [name] = pickNames(rng, 1);
      const isAdd = idx === 0;
      if (isAdd) {
        const a = rng.int(215, 485), b = rng.int(215, 475);
        const est = roundTo(a, 100) + roundTo(b, 100);
        if (est > 1000 || est < 400) return null;
        const ch = makeChoices(rng, est, [est - 200, est - 100, est + 100, est + 200].filter(v => v > 0 && v <= 1000));
        return { id: `ce1b_3_ma_${a}_${b}`, text: `${name} collected ${a} shells and ${b} pebbles. Which is the best estimate of the total?`, opts: ch.opts, idx: ch.idx, ans: est };
      } else {
        const a = rng.int(585, 935), b = rng.int(185, 435);
        const est = roundTo(a, 100) - roundTo(b, 100);
        if (est < 200) return null;
        const ch = makeChoices(rng, est, [est - 200, est - 100, est + 100, est + 200].filter(v => v > 0 && v <= 1000));
        return { id: `ce1b_3_ms_${a}_${b}`, text: `A store had ${a} balloons and sold ${b}. Which is the best estimate of balloons left?`, opts: ch.opts, idx: ch.idx, ans: est };
      }
    });

    l1.forEach((p, i) => ctx.rec(1, i + 1, `Round to nearest 10: ${p.a} ${p.op} ${p.b}`, `${p.ra} ${p.op} ${p.rb} = ${p.est}`));
    l2.forEach((p, i) => ctx.rec(2, i + 1, `Round to nearest 100: ${p.a} ${p.op} ${p.b}`, `${p.ra} ${p.op} ${p.rb} = ${p.est}`));
    l3Compat.forEach((p, i) => ctx.rec(3, i + 1, `Compatible 50s: ${p.a} ${p.op} ${p.b}`, `${p.ca} ${p.op} ${p.cb} = ${p.est}`));
    l3Choice.forEach((p, i) => ctx.rec(3, i + 5, p.text, p.ans));

    const s1 = sh(ctx, 1, "Estimate by Rounding to the Nearest Ten", "Sums & Differences Within 1,000",
      "Round each number to the nearest <b>ten</b>, then estimate the sum or difference.",
      k => grid(l1.map((p, i) => qcell(i + 1, `<span class="big-eq">${p.a} ${p.op} ${p.b}</span>`,
        `<div class="qrow">${inp(k, p.ra, { sm: true, w: "56px" })} ${p.op} ${inp(k, p.rb, { sm: true, w: "56px" })} = ${inp(k, p.est, { sm: true, w: "62px" })}</div>`, true)), 2),
      `248 + 314 → <b>250 + 310 = 560</b>`
    );

    const s2 = sh(ctx, 2, "Estimate by Rounding to the Nearest Hundred", "Sums & Differences Within 1,000",
      "Round each number to the nearest <b>hundred</b>, then estimate the sum or difference.",
      k => grid(l2.map((p, i) => qcell(i + 1, `<span class="big-eq">${p.a} ${p.op} ${p.b}</span>`,
        `<div class="qrow">${inp(k, p.ra, { sm: true, w: "56px" })} ${p.op} ${inp(k, p.rb, { sm: true, w: "56px" })} = ${inp(k, p.est, { sm: true, w: "62px" })}</div>`, true)), 2),
      `682 − 219 → <b>700 − 200 = 500</b>`
    );

    const s3 = sh(ctx, 3, "Compatible Numbers & Smart Estimates", "Flexible Estimation Strategies",
      "For 1–4, round each number to the nearest friendly multiple of <b>50</b> to estimate. For 5–6, click the best estimate.",
      k => grid([
        ...l3Compat.map((p, i) => qcell(i + 1, `<span class="big-eq">${p.a} ${p.op} ${p.b}</span>`,
          `<div class="qrow">${inp(k, p.ca, { sm: true, w: "56px" })} ${p.op} ${inp(k, p.cb, { sm: true, w: "56px" })} = ${inp(k, p.est, { sm: true, w: "62px" })}</div>`, true)),
        ...l3Choice.map((p, i) => qcell(i + 5, p.text, choice(k, p.opts, p.idx), true))
      ], 2),
      `248 + 354 → compatible 50s: <b>250 + 350 = 600</b>`
    );

    return { 1: s1, 2: s2, 3: s3 };
  }
});

// ============================================================================
// 3.CE.1.c — Add and subtract whole numbers up to 1,000
// ============================================================================
register({
  code: "3.CE.1.c",
  strand: "CE",
  title: "Add & Subtract Within 1,000",
  levels: ["Without Regrouping", "With Regrouping", "Across Zero & Missing Numbers"],
  build(ctx) {
    const l1 = [
      ...ctx.gen(3, genAddNoRegroup),
      ...ctx.gen(3, genSubNoRegroup)
    ];
    const l2 = [
      ...ctx.gen(3, genAddRegroup),
      ...ctx.gen(3, genSubRegroup)
    ];
    const l3Zero = ctx.gen(2, genSubAcrossZero);
    const l3Add = ctx.gen(2, genAddRegroup);
    const l3Miss = ctx.gen(2, (rng, idx) => {
      if (idx === 0) {
        const a = rng.int(165, 485), x = rng.int(135, 980 - a);
        const total = a + x;
        return { id: `ce1c_ma_${a}_${x}`, qHtml: `${a} + ${"__"} = ${total}`, a, total, ans: x, kind: "add" };
      } else {
        const a = rng.int(520, 960), x = rng.int(135, a - 145);
        const rem = a - x;
        return { id: `ce1c_ms_${a}_${x}`, qHtml: `${a} − ${"__"} = ${rem}`, a, rem, ans: x, kind: "sub" };
      }
    });

    l1.forEach((p, i) => ctx.rec(1, i + 1, `${p.a} ${p.op} ${p.b}`, p.ans));
    l2.forEach((p, i) => ctx.rec(2, i + 1, `${p.a} ${p.op} ${p.b}`, p.ans));
    l3Zero.forEach((p, i) => ctx.rec(3, i + 1, `${p.a} − ${p.b}`, p.ans));
    l3Add.forEach((p, i) => ctx.rec(3, i + 3, `${p.a} + ${p.b}`, p.ans));
    l3Miss.forEach((p, i) => ctx.rec(3, i + 5, p.kind === "add" ? `${p.a} + ? = ${p.total}` : `${p.a} − ? = ${p.rem}`, p.ans));

    const s1 = sh(ctx, 1, "3-Digit Addition & Subtraction (No Regrouping)", "Place-Value Computation Within 1,000",
      "Add or subtract ones, tens, and hundreds to find each exact answer.",
      k => grid(l1.map((p, i) => qcell(i + 1, p.op === "+" ? "Find the sum." : "Find the difference.", vertHtml(p.a, p.op, p.b, k, p.ans), true)), 3),
      `342 + 215 = <b>557</b> &nbsp;|&nbsp; 689 − 243 = <b>446</b>`
    );

    const s2 = sh(ctx, 2, "3-Digit Addition & Subtraction (With Regrouping)", "Regrouping Within 1,000",
      "Solve each problem carefully. Regroup tens or hundreds when needed.",
      k => grid(l2.map((p, i) => qcell(i + 1, p.op === "+" ? "Find the sum." : "Find the difference.", vertHtml(p.a, p.op, p.b, k, p.ans), true)), 3),
      `468 + 257 = <b>725</b> &nbsp;|&nbsp; 634 − 278 = <b>356</b>`
    );

    const s3 = sh(ctx, 3, "Regrouping Across Zero & Missing Numbers", "Advanced Computation Within 1,000",
      "Solve each subtraction across zero, addition with regrouping, or missing-number equation.",
      k => grid([
        ...l3Zero.map((p, i) => qcell(i + 1, "Subtract across zero.", vertHtml(p.a, "−", p.b, k, p.ans), true)),
        ...l3Add.map((p, i) => qcell(i + 3, "Add with regrouping.", vertHtml(p.a, "+", p.b, k, p.ans), true)),
        ...l3Miss.map((p, i) => qcell(i + 5, "Find the missing number.",
          `<div class="big-eq">${p.kind === "add" ? `${p.a} + ${inp(k, p.ans, { w: "68px" })} = ${p.total}` : `${p.a} − ${inp(k, p.ans, { w: "68px" })} = ${p.rem}`}</div>`, true))
      ], 2),
      `700 − 264 = <b>436</b> &nbsp;|&nbsp; 345 + <b>275</b> = 620`
    );

    return { 1: s1, 2: s2, 3: s3 };
  }
});

// ============================================================================
// 3.CE.1.d — Use = and ≠ to compare addition and subtraction expressions
// ============================================================================
register({
  code: "3.CE.1.d",
  strand: "CE",
  title: "Compare Expressions with = and ≠",
  levels: ["Compare Sums & Differences", "Mixed Expressions & Balance Scales", "Match & Balance Equations"],
  build(ctx) {
    function genCmpPair(rng, wantEq, mixOps) {
      const a = rng.int(120, 480), b = rng.int(45, 380);
      if (a + b > 950) return null;
      const v1 = a + b;
      const left = `${a} + ${b}`;
      let right, v2;
      if (mixOps) {
        const d = rng.int(65, 290);
        const start = v1 + d;
        if (start > 995) return null;
        if (wantEq) { v2 = v1; right = `${start} − ${d}`; }
        else {
          const off = rng.pick([-20, -10, -2, 2, 10, 20]);
          if (start + off > 999 || start + off <= d) return null;
          v2 = v1 + off; right = `${start + off} − ${d}`;
        }
      } else {
        const shift = rng.pick([-15, -10, -5, -4, 4, 5, 10, 15]);
        const c = a + shift, d = b - shift;
        if (c < 40 || d < 40) return null;
        if (wantEq) { v2 = v1; right = `${c} + ${d}`; }
        else {
          const off = rng.pick([-10, -2, -1, 1, 2, 10]);
          if (d + off < 20 || c + d + off > 999) return null;
          v2 = v1 + off; right = `${c} + ${d + off}`;
        }
      }
      const sym = v1 === v2 ? "=" : "≠";
      return { id: `ce1d_${left}_${right}`, left, right, v1, v2, sym };
    }

    const l1 = ctx.gen(6, (rng, idx) => genCmpPair(rng, idx % 2 === 0, false));
    const l2Cmp = ctx.gen(4, (rng, idx) => genCmpPair(rng, idx % 2 === 0, true));
    const l2Bal = ctx.gen(2, (rng, idx) => {
      const a = rng.int(120, 380), b = rng.int(60, 280);
      const val = a + b;
      if (idx === 0) {
        const c = rng.int(80, val - 60), ans = val - c;
        return { id: `ce1d_b0_${a}_${b}_${c}`, left: `${a} + ${b}`, right: `${c} + ?`, eqRight: `${c} + `, ans, val };
      } else {
        const c = rng.int(val + 60, Math.min(980, val + 320)), ans = c - val;
        return { id: `ce1d_b1_${a}_${b}_${c}`, left: `${a} + ${b}`, right: `${c} − ?`, eqRight: `${c} − `, ans, val };
      }
    });

    // Level 3: 4-pair match + 2 balance equations
    const l3MatchPairs = ctx.gen(4, (rng) => {
      const target = rng.int(240, 780);
      const a = rng.int(80, target - 80), b = target - a;
      const d = rng.int(65, Math.min(260, 990 - target));
      const m = target + d;
      return { id: `ce1d_m_${target}`, val: target, l: `${a} + ${b}`, r: `${m} − ${d}` };
    });
    const l3Match = makeMatchData(ctx.rng, l3MatchPairs);
    const l3Bal = ctx.gen(2, (rng, idx) => {
      const a = rng.int(210, 440), b = rng.int(120, 340);
      const val = a + b;
      if (val > 880) return null;
      if (idx === 0) {
        const start = val + rng.int(75, 110);
        if (start > 995) return null;
        return { id: `ce1d_3b0_${a}_${b}_${start}`, left: `${a} + ${b}`, right: `${start} − ?`, pre: `${start} − `, ans: start - val, val };
      } else {
        const c = rng.int(110, val - 110);
        return { id: `ce1d_3b1_${a}_${b}_${c}`, left: `${a} + ${b}`, right: `? + ${c}`, post: ` + ${c}`, ans: val - c, val };
      }
    });

    l1.forEach((p, i) => ctx.rec(1, i + 1, `${p.left} [ ] ${p.right}`, p.sym, `${p.v1} ${p.sym} ${p.v2}`));
    l2Cmp.forEach((p, i) => ctx.rec(2, i + 1, `${p.left} [ ] ${p.right}`, p.sym, `${p.v1} ${p.sym} ${p.v2}`));
    l2Bal.forEach((p, i) => ctx.rec(2, i + 5, `Balance: ${p.left} = ${p.right}`, p.ans, `Both = ${p.val}`));
    l3MatchPairs.forEach((p, i) => ctx.rec(3, `M${i + 1}`, `Match ${p.l}`, `${"ABCD"[l3Match.perm[i]]} (${p.r})`, `Both = ${p.val}`));
    l3Bal.forEach((p, i) => ctx.rec(3, i + 5, `Balance: ${p.left} = ${p.right}`, p.ans, `Both = ${p.val}`));

    const s1 = sh(ctx, 1, "Equal (=) or Not Equal (≠)?", "Comparing Addition Expressions",
      "Click each circle to choose <b>=</b> if both expressions have the same value, or <b>≠</b> if they do not.",
      k => grid(l1.map((p, i) => qcell(i + 1, "Compare both sides.",
        `<div class="qrow big-eq">${p.left} ${cmp(k, p.sym, "=,≠")} ${p.right}</div>`, true)), 2),
      `145 + 125 <b>=</b> 150 + 120 (both equal 270) &nbsp;|&nbsp; 240 + 115 <b>≠</b> 240 + 125`
    );

    const s2 = sh(ctx, 2, "Mixed Expressions & Balance Scales", "Equality Between Addition & Subtraction",
      "For 1–4, click each circle to choose <b>=</b> or <b>≠</b>. For 5–6, find the missing number that balances the scale.",
      k => grid([
        ...l2Cmp.map((p, i) => qcell(i + 1, "Compare the expressions.",
          `<div class="qrow big-eq">${p.left} ${cmp(k, p.sym, "=,≠")} ${p.right}</div>`, true)),
        ...l2Bal.map((p, i) => qcell(i + 5, "Make both sides equal.",
          `${balanceScaleSvg(p.left, p.right)}<div class="qrow">${p.left} = ${p.eqRight}${inp(k, p.ans, { sm: true, w: "64px" })}</div>`, true))
      ], 2),
      `320 + 180 <b>=</b> 700 − 200 (both equal 500)`
    );

    const s3 = sh(ctx, 3, "Match & Balance Equivalent Equations", "Relational Thinking Within 1,000",
      "<b>Part A:</b> Click a left expression, then click its equal match on the right. <b>Part B:</b> Find the missing number to balance each scale.",
      k => `<div class="part">Part A <span class="pd">Connect equivalent expressions</span></div>` +
        match(k, l3Match.leftHtml, l3Match.rightHtml, l3Match.perm) +
        `<div class="part">Part B <span class="pd">Balance each equation</span></div>` +
        grid(l3Bal.map((p, i) => qcell(i + 5, "Find the missing value.",
          `${balanceScaleSvg(p.left, p.right)}<div class="qrow">${p.left} = ${p.pre ? p.pre + inp(k, p.ans, { sm: true, w: "62px" }) : inp(k, p.ans, { sm: true, w: "62px" }) + p.post}</div>`, true)), 2),
      `275 + 125 = <b>600 − 200</b> (both equal 400)`
    );

    return { 1: s1, 2: s2, 3: s3 };
  }
});

// ============================================================================
// 3.CE.1.e — Single-step and multistep + / − word problems within 1,000
// ============================================================================
register({
  code: "3.CE.1.e",
  strand: "CE",
  title: "+ / − Word Problems Within 1,000",
  levels: ["Single-Step Stories", "Two-Step Stories", "Multistep Challenge"],
  build(ctx) {
    const l1 = ctx.gen(4, (rng, idx) => {
      const [n1, n2] = pickNames(rng, 2);
      const item = rng.pick(["books", "stickers", "tickets", "marbles", "crayons", "shells", "acorns", "cards"]);
      if (idx === 0) {
        const a = rng.int(165, 485), b = rng.int(145, 980 - a);
        return { id: `ce1e_1_0_${a}_${b}`, text: `${n1} collected ${a} ${item} and ${n2} collected ${b} ${item}. How many ${item} did they collect altogether?`, ans: a + b, unit: item, note: `${a} + ${b} = ${a + b}` };
      } else if (idx === 1) {
        const a = rng.int(425, 935), b = rng.int(138, a - 120);
        return { id: `ce1e_1_1_${a}_${b}`, text: `A school store had ${a} ${item}. Students bought ${b} ${item} this week. How many ${item} are left?`, ans: a - b, unit: item, note: `${a} − ${b} = ${a - b}` };
      } else if (idx === 2) {
        const a = rng.int(385, 860), b = rng.int(145, a - 95);
        return { id: `ce1e_1_2_${a}_${b}`, text: `${n1} earned ${a} points in a reading challenge. ${n2} earned ${b} points. How many more points did ${n1} earn than ${n2}?`, ans: a - b, unit: "points", note: `${a} − ${b} = ${a - b}` };
      } else {
        const goal = rng.int(600, 950), has = rng.int(235, goal - 140);
        return { id: `ce1e_1_3_${goal}_${has}`, text: `Third grade wants to collect ${goal} cans for a food drive. They have collected ${has} cans so far. How many more cans do they need?`, ans: goal - has, unit: "cans", note: `${goal} − ${has} = ${goal - has}` };
      }
    });

    const l2 = ctx.gen(4, (rng, idx) => {
      const [n1, n2] = pickNames(rng, 2);
      if (idx === 0) {
        const a = rng.int(185, 395), b = rng.int(145, 365), c = rng.int(115, a + b - 110);
        const s1 = a + b, ans = s1 - c;
        if (s1 > 980) return null;
        return { id: `ce1e_2_0_${a}_${b}_${c}`, text: `${n1} baked ${a} blueberry muffins and ${b} banana muffins. ${n1} sold ${c} muffins at the bake sale. How many muffins are left?`, s1, ans, unit: "muffins", note: `${a} + ${b} = ${s1}; ${s1} − ${c} = ${ans}` };
      } else if (idx === 1) {
        const a = rng.int(460, 840), b = rng.int(145, 310), c = rng.int(115, 980 - (a - b));
        const s1 = a - b, ans = s1 + c;
        if (ans > 995) return null;
        return { id: `ce1e_2_1_${a}_${b}_${c}`, text: `A library had ${a} mystery books. Students checked out ${b} books, and then ${c} new books arrived. How many mystery books are there now?`, s1, ans, unit: "books", note: `${a} − ${b} = ${s1}; ${s1} + ${c} = ${ans}` };
      } else if (idx === 2) {
        const a = rng.int(145, 310), b = rng.int(135, 310), c = rng.int(125, 290);
        const s1 = a + b, ans = s1 + c;
        if (ans > 995) return null;
        return { id: `ce1e_2_2_${a}_${b}_${c}`, text: `A park counted ${a} visitors on Friday, ${b} visitors on Saturday, and ${c} visitors on Sunday. How many total visitors came over all three days?`, s1, ans, unit: "visitors", note: `${a} + ${b} = ${s1}; ${s1} + ${c} = ${ans}` };
      } else {
        const start = rng.int(650, 960), spent1 = rng.int(145, 295), spent2 = rng.int(135, 285);
        const s1 = start - spent1, ans = s1 - spent2;
        if (ans < 75) return null;
        return { id: `ce1e_2_3_${start}_${spent1}_${spent2}`, text: `${n2} had ${start} craft beads. ${n2} used ${spent1} beads for necklaces and ${spent2} beads for keychains. How many beads remain?`, s1, ans, unit: "beads", note: `${start} − ${spent1} = ${s1}; ${s1} − ${spent2} = ${ans}` };
      }
    });

    const l3 = ctx.gen(4, (rng, idx) => {
      const [n1, n2] = pickNames(rng, 2);
      if (idx === 0) {
        const goal = 1000, a = rng.int(245, 435), b = rng.int(215, 425);
        if (a + b >= 950) return null;
        const ans = goal - (a + b);
        return { id: `ce1e_3_0_${a}_${b}`, text: `A school's goal is 1,000 Box Tops. Grade 2 brought in ${a} and Grade 3 brought in ${b}. How many more Box Tops are needed to reach 1,000?`, ans, unit: "Box Tops", note: `${a} + ${b} = ${a + b}; 1000 − ${a + b} = ${ans}` };
      } else if (idx === 1) {
        const a = rng.int(265, 455), diff = rng.int(45, 135);
        const b = a - diff;
        if (a + b > 980) return null;
        const ans = a + b;
        return { id: `ce1e_3_1_${a}_${diff}`, text: `${n1} read ${a} pages this month. ${n2} read ${diff} fewer pages than ${n1}. How many pages did they read <b>altogether</b>?`, ans, unit: "pages", note: `${n2}: ${a} − ${diff} = ${b}; Total: ${a} + ${b} = ${ans}` };
      } else if (idx === 2) {
        const a = rng.int(195, 365), extra = rng.int(45, 125);
        const b = a + extra;
        if (a + b > 980) return null;
        const ans = a + b;
        return { id: `ce1e_3_2_${a}_${extra}`, text: `On Monday, a bakery sold ${a} pretzels. On Tuesday, it sold ${extra} more pretzels than on Monday. How many pretzels were sold in all across both days?`, ans, unit: "pretzels", note: `Tue: ${a} + ${extra} = ${b}; Total: ${a} + ${b} = ${ans}` };
      } else {
        const m = rng.int(165, 295), t = rng.int(155, 285), w = rng.int(145, 275), cap = 950;
        const tot = m + t + w;
        if (tot >= cap - 40) return null;
        const ans = cap - tot;
        return { id: `ce1e_3_3_${m}_${t}_${w}`, text: `A recycling bin holds ${cap} bottles. Students added ${m} bottles Monday, ${t} Tuesday, and ${w} Wednesday. How many more bottles can fit in the bin?`, ans, unit: "bottles", note: `Total = ${tot}; ${cap} − ${tot} = ${ans}` };
      }
    });

    l1.forEach((p, i) => ctx.rec(1, i + 1, p.text, `${p.ans} ${p.unit}`, p.note));
    l2.forEach((p, i) => ctx.rec(2, i + 1, p.text, `${p.ans} ${p.unit}`, p.note));
    l3.forEach((p, i) => ctx.rec(3, i + 1, p.text.replace(/<[^>]+>/g, ""), `${p.ans} ${p.unit}`, p.note));

    const s1 = sh(ctx, 1, "Single-Step Addition & Subtraction Stories", "Problem Solving Within 1,000",
      "Read each story carefully. Solve using addition or subtraction and write your exact answer.",
      k => vlist(l1.map((p, i) =>
        `<div class="qhead"><span class="qn">${i + 1})</span><span>${p.text}</span></div>` +
        `<div class="qrow" style="margin-top:4px"><b>Answer:</b> ${inp(k, p.ans, { w: "80px" })} ${p.unit}</div>`
      )),
      `245 stickers + 178 stickers = <b>423 stickers</b>`
    );

    const s2 = sh(ctx, 2, "Two-Step Addition & Subtraction Stories", "Multistep Problem Solving Within 1,000",
      "Solve each two-step story problem. Record your Step 1 result and your final answer.",
      k => vlist(l2.map((p, i) =>
        `<div class="qhead"><span class="qn">${i + 1})</span><span>${p.text}</span></div>` +
        `<div class="qrow" style="margin-top:4px"><span class="small">Step 1:</span> ${inp(k, p.s1, { sm: true, w: "70px" })} <span style="margin-left:12px"><b>Final Answer:</b></span> ${inp(k, p.ans, { w: "80px" })} ${p.unit}</div>`
      )),
      `Step 1: 215 + 140 = <b>355</b> → Step 2: 355 − 120 = <b>235</b>`
    );

    const s3 = sh(ctx, 3, "Multistep Word Problem Challenge", "Complex Stories Within 1,000",
      "Use two or more steps to solve each real-world problem carefully.",
      k => vlist(l3.map((p, i) =>
        `<div class="qhead"><span class="qn">${i + 1})</span><span>${p.text}</span></div>` +
        `<div class="qrow" style="margin-top:4px"><b>Final Answer:</b> ${inp(k, p.ans, { w: "84px" })} ${p.unit}</div>`
      )),
      `"Read 240 pages; friend read 35 fewer" → Friend: 205 → Together: 240 + 205 = <b>445 pages</b>`
    );

    return { 1: s1, 2: s2, 3: s3 };
  }
});

// ============================================================================
// 3.CE.1 — Parent: Estimate, add, and subtract whole numbers up to 1,000
// ============================================================================
register({
  code: "3.CE.1",
  strand: "CE",
  title: "Add, Subtract & Estimate Within 1,000",
  levels: ["Foundations Review", "On-Level Mixed Practice", "Mastery Review"],
  parent: ["3.CE.1.a", "3.CE.1.b", "3.CE.1.c", "3.CE.1.d", "3.CE.1.e"],
  build(ctx) {
    // Level 1 (6 cells)
    const p1_a = ctx.gen(1, rng => {
      const [n] = pickNames(rng, 1); const a = rng.int(130, 380), b = rng.int(120, 340);
      return { id: `ce1_1a_${a}_${b}`, text: `${n} wants to know <b>about</b> how many books (${a} and ${b}) are on two shelves.`, ans: "Estimate", idx: 0 };
    })[0];
    const p1_b = ctx.gen(1, rng => {
      const a = rng.int(123, 467), b = rng.int(114, 418);
      if (a % 10 === 0 || b % 10 === 0) return null;
      const ra = roundTo(a, 10), rb = roundTo(b, 10);
      if (ra + rb > 1000) return null;
      return { id: `ce1_1b_${a}_${b}`, a, b, ra, rb, est: ra + rb };
    })[0];
    const p1_c = ctx.gen(1, genAddNoRegroup)[0];
    const p1_d = ctx.gen(1, genSubNoRegroup)[0];
    const p1_e = ctx.gen(1, rng => {
      const a = rng.int(120, 340), b = rng.int(110, 260);
      const eq = rng.next() < 0.5;
      const c = a + 10, d = eq ? b - 10 : b - 5;
      return { id: `ce1_1e_${a}_${b}_${d}`, left: `${a} + ${b}`, right: `${c} + ${d}`, sym: eq ? "=" : "≠" };
    })[0];
    const p1_f = ctx.gen(1, rng => {
      const [n] = pickNames(rng, 1); const a = rng.int(220, 460), b = rng.int(130, 380);
      return { id: `ce1_1f_${a}_${b}`, text: `${n} had ${a} stickers and got ${b} more. How many stickers in all?`, ans: a + b };
    })[0];

    // Level 2 (6 cells)
    const p2_a = ctx.gen(1, rng => {
      const a = rng.int(145, 385), b = rng.int(125, 345);
      return { id: `ce1_2a_${a}_${b}`, text: `A teacher orders 1 pencil each for ${a} boys and ${b} girls. Estimate or Exact?`, ans: "Exact", total: a + b };
    })[0];
    const p2_b = ctx.gen(1, rng => {
      const a = rng.int(535, 925), b = rng.int(165, 435);
      const ra = roundTo(a, 100), rb = roundTo(b, 100);
      if (a % 100 === 0 || b % 100 === 0 || ra <= rb) return null;
      return { id: `ce1_2b_${a}_${b}`, a, b, ra, rb, est: ra - rb };
    })[0];
    const p2_c = ctx.gen(1, genAddRegroup)[0];
    const p2_d = ctx.gen(1, genSubRegroup)[0];
    const p2_e = ctx.gen(1, rng => {
      const a = rng.int(180, 360), b = rng.int(120, 260), v = a + b;
      const eq = rng.next() < 0.5;
      const d = rng.int(80, 220), start = v + d + (eq ? 0 : 10);
      if (start > 990) return null;
      return { id: `ce1_2e_${a}_${b}_${start}`, left: `${a} + ${b}`, right: `${start} − ${d}`, sym: eq ? "=" : "≠" };
    })[0];
    const p2_f = ctx.gen(1, rng => {
      const [n] = pickNames(rng, 1);
      const a = rng.int(210, 380), b = rng.int(140, 290), c = rng.int(110, 260);
      if (a + b > 950 || a + b <= c + 50) return null;
      return { id: `ce1_2f_${a}_${b}_${c}`, text: `${n} had ${a} cards, bought ${b} more, then gave away ${c}. How many cards left?`, ans: a + b - c };
    })[0];

    // Level 3 (6 cells)
    const p3_a = ctx.gen(1, rng => {
      const x = genNearMult50(rng, 2, 5), y = genNearMult50(rng, 2, 4);
      if (!x || !y || x.compat + y.compat > 950) return null;
      const est = x.compat + y.compat;
      const ch = makeChoices(rng, est, [est - 100, est - 50, est + 50, est + 100].filter(v => v > 0 && v <= 1000));
      return { id: `ce1_3a_${x.val}_${y.val}`, a: x.val, b: y.val, est, opts: ch.opts, idx: ch.idx };
    })[0];
    const p3_b = ctx.gen(1, genSubAcrossZero)[0];
    const p3_c = ctx.gen(1, rng => {
      const a = rng.int(185, 365), b = rng.int(125, 295), v = a + b;
      const start = v + rng.int(95, 195);
      if (start > 990) return null;
      return { id: `ce1_3c_${a}_${b}_${start}`, left: `${a} + ${b}`, right: `${start} − ?`, start, ans: start - v };
    })[0];
    const p3_d = ctx.gen(1, rng => {
      const a = rng.int(215, 445), b = rng.int(135, 345);
      const eq = rng.next() < 0.5;
      const c = a + 8, d = eq ? b - 8 : b + 8;
      return { id: `ce1_3d_${a}_${b}_${d}`, left: `${a} + ${b}`, right: `${c} + ${d}`, sym: eq ? "=" : "≠" };
    })[0];
    const p3_e = ctx.gen(1, rng => {
      const [n] = pickNames(rng, 1);
      const a = rng.int(235, 415), b = rng.int(215, 395);
      if (a + b >= 950) return null;
      return { id: `ce1_3e_${a}_${b}`, text: `${n}'s goal is 1,000 steps. ${n} walked ${a} in the morning and ${b} at lunch. How many more to reach 1,000?`, ans: 1000 - a - b };
    })[0];
    const p3_f = ctx.gen(1, rng => {
      const [n1, n2] = pickNames(rng, 2);
      const a = rng.int(240, 420), diff = rng.int(45, 115);
      return { id: `ce1_3f_${a}_${diff}`, text: `${n1} saved ${a} coins. ${n2} saved ${diff} fewer coins than ${n1}. How many coins do they have together?`, ans: a + (a - diff) };
    })[0];

    ctx.rec(1, 1, p1_a.text.replace(/<[^>]+>/g, ""), p1_a.ans);
    ctx.rec(1, 2, `Estimate (nearest 10): ${p1_b.a} + ${p1_b.b}`, `${p1_b.est} (${p1_b.ra} + ${p1_b.rb})`);
    ctx.rec(1, 3, `${p1_c.a} + ${p1_c.b}`, p1_c.ans);
    ctx.rec(1, 4, `${p1_d.a} − ${p1_d.b}`, p1_d.ans);
    ctx.rec(1, 5, `${p1_e.left} [ ] ${p1_e.right}`, p1_e.sym);
    ctx.rec(1, 6, p1_f.text, p1_f.ans);

    ctx.rec(2, 1, p2_a.text, `${p2_a.ans}; ${p2_a.total}`);
    ctx.rec(2, 2, `Estimate (nearest 100): ${p2_b.a} − ${p2_b.b}`, `${p2_b.est} (${p2_b.ra} − ${p2_b.rb})`);
    ctx.rec(2, 3, `${p2_c.a} + ${p2_c.b}`, p2_c.ans);
    ctx.rec(2, 4, `${p2_d.a} − ${p2_d.b}`, p2_d.ans);
    ctx.rec(2, 5, `${p2_e.left} [ ] ${p2_e.right}`, p2_e.sym);
    ctx.rec(2, 6, p2_f.text, p2_f.ans);

    ctx.rec(3, 1, `Best compatible estimate: ${p3_a.a} + ${p3_a.b}`, p3_a.est);
    ctx.rec(3, 2, `${p3_b.a} − ${p3_b.b}`, p3_b.ans);
    ctx.rec(3, 3, `Balance: ${p3_c.left} = ${p3_c.right}`, p3_c.ans);
    ctx.rec(3, 4, `${p3_d.left} [ ] ${p3_d.right}`, p3_d.sym);
    ctx.rec(3, 5, p3_e.text, p3_e.ans);
    ctx.rec(3, 6, p3_f.text, p3_f.ans);

    const s1 = sh(ctx, 1, "Add, Subtract & Estimate Within 1,000", "Mixed Review — Level 1",
      "Solve each problem using estimation, place-value addition/subtraction, and equality reasoning.",
      k => grid([
        qcell(1, p1_a.text, choice(k, ["Estimate", "Exact"], 0), true),
        qcell(2, `Round to the nearest <b>ten</b> to estimate: <b>${p1_b.a} + ${p1_b.b}</b>`,
          `<div class="qrow">${inp(k, p1_b.ra, { sm: true, w: "52px" })} + ${inp(k, p1_b.rb, { sm: true, w: "52px" })} = ${inp(k, p1_b.est, { sm: true, w: "58px" })}</div>`, true),
        qcell(3, "Find the exact sum.", vertHtml(p1_c.a, "+", p1_c.b, k, p1_c.ans), true),
        qcell(4, "Find the exact difference.", vertHtml(p1_d.a, "−", p1_d.b, k, p1_d.ans), true),
        qcell(5, "Click to choose <b>=</b> or <b>≠</b>.", `<div class="qrow big-eq">${p1_e.left} ${cmp(k, p1_e.sym, "=,≠")} ${p1_e.right}</div>`, true),
        qcell(6, p1_f.text, `<div class="qrow">Answer: ${inp(k, p1_f.ans, { w: "76px" })} stickers</div>`, true)
      ], 2),
      `Check clue words, line up place values, and compare both sides carefully.`
    );

    const s2 = sh(ctx, 2, "Add, Subtract & Estimate Within 1,000", "Mixed Review — Level 2",
      "Complete each estimation, regrouping, equality, and two-step problem.",
      k => grid([
        qcell(1, p2_a.text, `<div class="qrow">${choice(k, ["Estimate", "Exact"], 1)} Total: ${inp(k, p2_a.total, { sm: true, w: "62px" })}</div>`, true),
        qcell(2, `Round to the nearest <b>hundred</b> to estimate: <b>${p2_b.a} − ${p2_b.b}</b>`,
          `<div class="qrow">${inp(k, p2_b.ra, { sm: true, w: "52px" })} − ${inp(k, p2_b.rb, { sm: true, w: "52px" })} = ${inp(k, p2_b.est, { sm: true, w: "58px" })}</div>`, true),
        qcell(3, "Add with regrouping.", vertHtml(p2_c.a, "+", p2_c.b, k, p2_c.ans), true),
        qcell(4, "Subtract with regrouping.", vertHtml(p2_d.a, "−", p2_d.b, k, p2_d.ans), true),
        qcell(5, "Compare with <b>=</b> or <b>≠</b>.", `<div class="qrow big-eq">${p2_e.left} ${cmp(k, p2_e.sym, "=,≠")} ${p2_e.right}</div>`, true),
        qcell(6, p2_f.text, `<div class="qrow">Answer: ${inp(k, p2_f.ans, { w: "76px" })} cards</div>`, true)
      ], 2),
      `Regroup 10 ones = 1 ten and 10 tens = 1 hundred when needed.`
    );

    const s3 = sh(ctx, 3, "Add, Subtract & Estimate Within 1,000", "Mastery Review — Level 3",
      "Apply compatible numbers, subtraction across zero, equation balancing, and multistep strategies.",
      k => grid([
        qcell(1, `Choose the best compatible-number estimate for <b>${p3_a.a} + ${p3_a.b}</b>.`, choice(k, p3_a.opts, p3_a.idx), true),
        qcell(2, "Subtract across zero.", vertHtml(p3_b.a, "−", p3_b.b, k, p3_b.ans), true),
        qcell(3, "Find the missing number to balance the scale.",
          `${balanceScaleSvg(p3_c.left, p3_c.right)}<div class="qrow">${p3_c.left} = ${p3_c.start} − ${inp(k, p3_c.ans, { sm: true, w: "60px" })}</div>`, true),
        qcell(4, "Compare with <b>=</b> or <b>≠</b>.", `<div class="qrow big-eq">${p3_d.left} ${cmp(k, p3_d.sym, "=,≠")} ${p3_d.right}</div>`, true),
        qcell(5, p3_e.text, `<div class="qrow">Answer: ${inp(k, p3_e.ans, { w: "76px" })} steps</div>`, true),
        qcell(6, p3_f.text, `<div class="qrow">Answer: ${inp(k, p3_f.ans, { w: "76px" })} coins</div>`, true)
      ], 2),
      `Use inverse operations and compatible 50s to check reasonableness.`
    );

    return { 1: s1, 2: s2, 3: s3 };
  }
});

// ============================================================================
// 3.CE.2.a — Represent multiplication and division through 10 × 10 with models
// ============================================================================
register({
  code: "3.CE.2.a",
  strand: "CE",
  title: "Model Multiplication & Division (10×10)",
  levels: ["Arrays for × and ÷", "Number Lines & Array Division", "Match Models to Equations"],
  build(ctx) {
    const colors = ["#2563eb", "#16a34a", "#d97706", "#7c3aed", "#0891b2", "#e11d48"];
    const l1 = ctx.gen(6, (rng, idx) => {
      const r = rng.int(2, 6), c = rng.int(2, 8);
      if (r === c && idx < 4) return null;
      const isDiv = idx >= 4;
      return { id: `ce2a_1_${isDiv ? "d" : "m"}_${r}_${c}`, r, c, prod: r * c, isDiv, fill: colors[idx % colors.length], shape: idx % 2 === 0 ? "circle" : "square" };
    });

    const l2Lines = ctx.gen(3, (rng) => {
      const jumps = rng.int(3, 7), step = rng.int(2, 9);
      if (jumps * step > 70) return null;
      return { id: `ce2a_2_nl_${jumps}_${step}`, jumps, step, prod: jumps * step };
    });
    const l2Arr = ctx.gen(3, (rng, idx) => {
      const r = rng.int(2, 6), c = rng.int(3, 9);
      return { id: `ce2a_2_ad_${r}_${c}`, r, c, prod: r * c, fill: colors[(idx + 2) % colors.length] };
    });

    const l3Pairs = ctx.gen(4, (rng, idx) => {
      const rows = rng.int(2, 5), cols = rng.int(3, 8);
      const prod = rows * cols;
      const isDiv = idx >= 2;
      const modelHtml = isDiv
        ? arraySvg(rows, cols, { s: 9, fill: colors[idx], shape: "square" })
        : arraySvg(rows, cols, { s: 9, fill: colors[idx], shape: "circle" });
      const eq = isDiv ? `${prod} ÷ ${rows} = ${cols}` : `${rows} × ${cols} = ${prod}`;
      return { id: `ce2a_3_m_${prod}`, val: `${rows}_${cols}_${isDiv}`, rows, cols, prod, l: modelHtml, r: `<b>${eq}</b>`, eq };
    });
    const l3Match = makeMatchData(ctx.rng, l3Pairs);

    const l3Big = ctx.gen(2, (rng, idx) => {
      if (idx === 0) {
        const r = rng.int(6, 9), c = rng.int(6, 10);
        const prod = r * c;
        const ch = makeChoices(rng, `${r} × ${c} = ${prod}`, [
          `${r} + ${c} = ${r + c}`,
          `${r} × ${c - 1} = ${r * (c - 1)}`,
          `${r - 1} × ${c} = ${(r - 1) * c}`
        ]);
        return { id: `ce2a_3_b0_${r}_${c}`, kind: "arr", r, c, prod, opts: ch.opts, idx: ch.idx, ans: `${r} × ${c} = ${prod}` };
      } else {
        const jumps = rng.int(4, 8), step = rng.int(4, 9);
        const prod = jumps * step;
        const ch = makeChoices(rng, `${prod} ÷ ${step} = ${jumps}`, [
          `${prod} ÷ ${jumps} = ${step - 1}`,
          `${prod} − ${step} = ${prod - step}`,
          `${jumps} + ${step} = ${jumps + step}`
        ]);
        return { id: `ce2a_3_b1_${jumps}_${step}`, kind: "nl", jumps, step, prod, opts: ch.opts, idx: ch.idx, ans: `${prod} ÷ ${step} = ${jumps}` };
      }
    });

    l1.forEach((p, i) => ctx.rec(1, i + 1, p.isDiv ? `Array ${p.prod} in ${p.r} rows` : `Array ${p.r} rows of ${p.c}`,
      p.isDiv ? `${p.prod} ÷ ${p.r} = ${p.c}` : `${p.r} × ${p.c} = ${p.prod}`));
    l2Lines.forEach((p, i) => ctx.rec(2, i + 1, `Number line: ${p.jumps} jumps of ${p.step}`, `${p.jumps} × ${p.step} = ${p.prod}`));
    l2Arr.forEach((p, i) => ctx.rec(2, i + 4, `Array ${p.prod} split into ${p.r} equal rows`, `${p.prod} ÷ ${p.r} = ${p.c}`));
    l3Pairs.forEach((p, i) => ctx.rec(3, `M${i + 1}`, `Match ${p.rows}×${p.cols} array`, `${"ABCD"[l3Match.perm[i]]} (${p.eq})`));
    l3Big.forEach((p, i) => ctx.rec(3, i + 5, p.kind === "arr" ? `${p.r}×${p.c} array` : `Number line 0 to ${p.prod} by ${p.step}s`, p.ans));

    function skipLine(jumps, step, hideLast = false) {
      const total = jumps * step;
      const marks = range(1, jumps).map(j => ({ v: j * step, label: `+${step}`, color: "#1d4ed8" }));
      const labels = range(0, jumps).map(j => (hideLast && j === jumps) ? "?" : String(j * step));
      return numberLineSvg({ min: 0, max: total, step, labelStep: step, w: 245, h: 48, marks, labels });
    }

    const s1 = sh(ctx, 1, "Arrays for Multiplication & Division", "Visual Models Through 10 × 10",
      "Look at each array. Write the matching multiplication (1–4) or division (5–6) equation.",
      k => grid(l1.map((p, i) => qcell(i + 1,
        p.isDiv ? `<b>${p.prod}</b> objects in <b>${p.r}</b> equal rows:` : `Write the multiplication fact (rows × columns):`,
        `${arraySvg(p.r, p.c, { s: 12, fill: p.fill, shape: p.shape })}` +
        (p.isDiv
          ? `<div class="qrow">${p.prod} ÷ ${p.r} = ${inp(k, p.c, { sm: true, w: "44px" })}</div>`
          : `<div class="qrow">${inp(k, p.r, { sm: true, w: "38px" })} × ${inp(k, p.c, { sm: true, w: "38px" })} = ${inp(k, p.prod, { sm: true, w: "48px" })}</div>`),
        true)), 2),
      `3 rows of 5 dots → <b>3 × 5 = 15</b> &nbsp;|&nbsp; 15 split into 3 rows → <b>15 ÷ 3 = 5</b>`
    );

    const s2 = sh(ctx, 2, "Number Lines & Array Division", "Connecting Jumps & Equal Rows",
      "For 1–3, write the multiplication equation shown by the jumps. For 4–6, write the division equation for the array.",
      k => grid([
        ...l2Lines.map((p, i) => qcell(i + 1, "Count the equal jumps on the number line.",
          `${skipLine(p.jumps, p.step, true)}<div class="qrow">${inp(k, p.jumps, { sm: true, w: "38px" })} × ${inp(k, p.step, { sm: true, w: "38px" })} = ${inp(k, p.prod, { sm: true, w: "48px" })}</div>`, true)),
        ...l2Arr.map((p, i) => qcell(i + 4, `Split <b>${p.prod}</b> into <b>${p.r}</b> equal rows.`,
          `${arraySvg(p.r, p.c, { s: 11, fill: p.fill, shape: "square" })}<div class="qrow">${inp(k, p.prod, { sm: true, w: "44px" })} ÷ ${p.r} = ${inp(k, p.c, { sm: true, w: "42px" })}</div>`, true))
      ], 2),
      `4 jumps of 6 → <b>4 × 6 = 24</b> &nbsp;|&nbsp; 24 tiles in 4 rows → <b>24 ÷ 4 = 6</b>`
    );

    const s3 = sh(ctx, 3, "Connect Models to × and ÷ Equations", "Representing Facts Through 10 × 10",
      "<b>Part A:</b> Connect each array to its matching equation. <b>Part B:</b> Click the equation that matches each model.",
      k => `<div class="part">Part A <span class="pd">Match each model to its equation</span></div>` +
        match(k, l3Match.leftHtml, l3Match.rightHtml, l3Match.perm) +
        `<div class="part">Part B <span class="pd">Choose the matching equation</span></div>` +
        grid(l3Big.map((p, i) => qcell(i + 5,
          p.kind === "arr" ? "Which equation represents this array?" : "Which division equation matches the equal jumps?",
          `${p.kind === "arr" ? arraySvg(p.r, p.c, { s: 8.5, fill: "#2563eb", shape: "square" }) : skipLine(p.jumps, p.step, false)}${choice(k, p.opts, p.idx)}`, true)), 2),
      `An array of 6 rows of 8 squares shows <b>6 × 8 = 48</b> and <b>48 ÷ 6 = 8</b>.`
    );

    return { 1: s1, 2: s2, 3: s3 };
  }
});

// ============================================================================
// 3.CE.2.b — Write related multiplication and division fact families
// ============================================================================
register({
  code: "3.CE.2.b",
  strand: "CE",
  title: "Multiplication & Division Fact Families",
  levels: ["Complete the Fact Family", "Build All Four Facts", "Inverse Facts & Odd One Out"],
  build(ctx) {
    const l1 = ctx.gen(4, rng => {
      const a = rng.int(2, 6), b = rng.int(a + 1, 8);
      return { id: `ce2b_1_${a}_${b}`, a, b, p: a * b };
    });
    const l2 = ctx.gen(4, rng => {
      const a = rng.int(3, 8), b = rng.int(a + 1, 10);
      return { id: `ce2b_2_${a}_${b}`, a, b, p: a * b };
    });
    const l3Inv = ctx.gen(4, rng => {
      const a = rng.int(3, 9), b = rng.int(3, 10);
      if (a === b) return null;
      return { id: `ce2b_3_inv_${a}_${b}`, a, b, p: a * b };
    });
    const l3Odd = ctx.gen(2, rng => {
      const a = rng.int(3, 8), b = rng.int(a + 1, 10);
      const p = a * b;
      const fake = `${p} ÷ ${a} = ${b + 1}`;
      const ch = makeChoices(rng, fake, [`${a} × ${b} = ${p}`, `${b} × ${a} = ${p}`, `${p} ÷ ${b} = ${a}`]);
      return { id: `ce2b_3_odd_${a}_${b}`, a, b, p, opts: ch.opts, idx: ch.idx, ans: fake };
    });

    l1.forEach((f, i) => ctx.rec(1, i + 1, `Fact family (${f.a}, ${f.b}, ${f.p})`, `${f.b}×${f.a}=${f.p}; ${f.p}÷${f.a}=${f.b}; ${f.p}÷${f.b}=${f.a}`));
    l2.forEach((f, i) => ctx.rec(2, i + 1, `Fact family (${f.a}, ${f.b}, ${f.p})`, `${f.a}×${f.b}=${f.p}, ${f.b}×${f.a}=${f.p}, ${f.p}÷${f.a}=${f.b}, ${f.p}÷${f.b}=${f.a}`));
    l3Inv.forEach((f, i) => ctx.rec(3, i + 1, `Inverse: ? × ${f.b} = ${f.p} → ${f.p} ÷ ${f.b} = ?`, `${f.a}; ${f.a}`));
    l3Odd.forEach((f, i) => ctx.rec(3, i + 5, `Not in (${f.a}, ${f.b}, ${f.p}) family`, f.ans));

    const s1 = sh(ctx, 1, "Complete Each Fact Family", "Inverse Relationships (× and ÷)",
      "Use the three numbers shown to complete the remaining multiplication and division facts in each family.",
      k => grid(l1.map((f, i) => qcell(i + 1, `Family numbers: <b>${f.a}, ${f.b}, ${f.p}</b>`,
        `<div class="qrow"><b>${f.a} × ${f.b} = ${f.p}</b></div>` +
        `<div class="qrow">${f.b} × ${inp(k, f.a, { sm: true, w: "40px" })} = ${inp(k, f.p, { sm: true, w: "46px" })}</div>` +
        `<div class="qrow">${f.p} ÷ ${f.a} = ${inp(k, f.b, { sm: true, w: "40px" })}</div>` +
        `<div class="qrow">${f.p} ÷ ${f.b} = ${inp(k, f.a, { sm: true, w: "40px" })}</div>`)), 2),
      `3, 5, 15 → <b>3×5=15</b>, <b>5×3=15</b>, <b>15÷3=5</b>, <b>15÷5=3</b>`
    );

    const s2 = sh(ctx, 2, "Build All Four Fact-Family Equations", "Fact Families Through 10 × 10",
      "Use the three numbers to write all four related multiplication and division equations.",
      k => grid(l2.map((f, i) => qcell(i + 1, `Numbers: <b>${f.a}, ${f.b}, ${f.p}</b>`,
        `<div class="qrow">${f.a} × ${inp(k, f.b, { sm: true, w: "40px" })} = ${inp(k, f.p, { sm: true, w: "46px" })}</div>` +
        `<div class="qrow">${f.b} × ${inp(k, f.a, { sm: true, w: "40px" })} = ${inp(k, f.p, { sm: true, w: "46px" })}</div>` +
        `<div class="qrow">${f.p} ÷ ${inp(k, f.a, { sm: true, w: "40px" })} = ${f.b}</div>` +
        `<div class="qrow">${f.p} ÷ ${inp(k, f.b, { sm: true, w: "40px" })} = ${f.a}</div>`)), 2),
      `Multiplication and division are inverse (opposite) operations.`
    );

    const s3 = sh(ctx, 3, "Think Multiplication to Divide", "Using Inverse Relationships",
      "For 1–4, use multiplication to solve each division fact. For 5–6, click the equation that does <b>NOT</b> belong in the fact family.",
      k => grid([
        ...l3Inv.map((f, i) => qcell(i + 1, `Use a related multiplication fact:`,
          `<div class="qrow">Since ${inp(k, f.a, { sm: true, w: "42px" })} × ${f.b} = ${f.p},</div>` +
          `<div class="qrow"><b>${f.p} ÷ ${f.b} =</b> ${inp(k, f.a, { sm: true, w: "44px" })}</div>`, true)),
        ...l3Odd.map((f, i) => qcell(i + 5, `Which equation does <b>NOT</b> belong to the <b>(${f.a}, ${f.b}, ${f.p})</b> family?`,
          choice(k, f.opts, f.idx), true))
      ], 2),
      `To solve <b>56 ÷ 8</b>, think: <b>7 × 8 = 56</b>, so <b>56 ÷ 8 = 7</b>.`
    );

    return { 1: s1, 2: s2, 3: s3 };
  }
});

// ============================================================================
// 3.CE.2.c — Apply properties and strategies for multiplication and division
// ============================================================================
register({
  code: "3.CE.2.c",
  strand: "CE",
  title: "Multiplication & Division Properties",
  levels: ["Zero, Identity & Commutative", "Distributive & Associative", "Identify & Apply Properties"],
  build(ctx) {
    const l1 = [
      ...ctx.gen(2, (rng, idx) => {
        const n = rng.int(2, 10);
        return idx === 0
          ? { id: `ce2c_1_z0_${n}`, prompt: "Zero Property of Multiplication", eq: `${n} × 0 = `, ans: 0 }
          : { id: `ce2c_1_z1_${n}`, prompt: "Zero Divided by a Number", eq: `0 ÷ ${n} = `, ans: 0 };
      }),
      ...ctx.gen(2, (rng, idx) => {
        const n = rng.int(2, 10);
        return idx === 0
          ? { id: `ce2c_1_i0_${n}`, prompt: "Identity Property of Multiplication", eq: `${n} × 1 = `, ans: n }
          : { id: `ce2c_1_i1_${n}`, prompt: "Dividing by 1", eq: `${n} ÷ 1 = `, ans: n };
      }),
      ...ctx.gen(2, (rng) => {
        const a = rng.int(2, 9), b = rng.int(2, 10);
        if (a === b) return null;
        return { id: `ce2c_1_c_${a}_${b}`, prompt: "Commutative Property (Order)", eq: `${a} × ${b} = ${b} × `, ans: a, extra: `= ${a * b}` };
      })
    ];

    const l2Dist = ctx.gen(4, rng => {
      const a = rng.pick([6, 7, 8, 9]), b = rng.int(3, 9);
      const p1 = 5, p2 = a - 5;
      return { id: `ce2c_2_d_${a}_${b}`, a, b, p1, p2, s1: p1 * b, s2: p2 * b, prod: a * b };
    });
    const l2Assoc = ctx.gen(2, rng => {
      const a = rng.pick([2, 3]), b = rng.pick([2, 3, 4]), c = rng.pick([2, 3, 4, 5]);
      if (a * b * c > 90 || a === b) return null;
      return { id: `ce2c_2_as_${a}_${b}_${c}`, a, b, c, prod: a * b * c };
    });

    const l3Id = ctx.gen(3, (rng, idx) => {
      const a = rng.int(2, 9), b = rng.int(2, 9);
      if (a === b) return null;
      const kinds = [
        { eq: `${a} × ${b} = ${b} × ${a}`, ans: "Commutative" },
        { eq: `${a} × 1 = ${a}`, ans: "Identity" },
        { eq: `${a} × 0 = 0`, ans: "Zero" },
        { eq: `7 × ${b} = (5 × ${b}) + (2 × ${b})`, ans: "Distributive" },
        { eq: `(2 × 3) × ${Math.min(b, 5)} = 2 × (3 × ${Math.min(b, 5)})`, ans: "Associative" }
      ];
      const pick = kinds[(idx + rng.int(0, 1) * 2) % kinds.length];
      const allProps = ["Commutative", "Associative", "Distributive", "Identity", "Zero"];
      const ch = makeChoices(rng, pick.ans, allProps.filter(x => x !== pick.ans));
      return { id: `ce2c_3_id_${pick.ans}_${a}_${b}`, eq: pick.eq, ans: pick.ans, opts: ch.opts, idx: ch.idx };
    });
    const l3Strat = ctx.gen(3, (rng, idx) => {
      if (idx === 0) {
        const b = rng.int(3, 9);
        return { id: `ce2c_3_st0_${b}`, title: "Double a 4s fact to find an 8s fact:", line1: `8 × ${b} = (4 × ${b}) + (4 × ${b})`, v1: 4 * b, v2: 4 * b, op: "+", ans: 8 * b };
      } else if (idx === 1) {
        const b = rng.int(3, 9);
        return { id: `ce2c_3_st1_${b}`, title: "Subtract from a 10s fact to find a 9s fact:", line1: `9 × ${b} = (10 × ${b}) − (1 × ${b})`, v1: 10 * b, v2: b, op: "−", ans: 9 * b };
      } else {
        const b = rng.int(3, 9);
        return { id: `ce2c_3_st2_${b}`, title: "Add to a 5s fact to find a 6s fact:", line1: `6 × ${b} = (5 × ${b}) + (1 × ${b})`, v1: 5 * b, v2: b, op: "+", ans: 6 * b };
      }
    });

    l1.forEach((p, i) => ctx.rec(1, i + 1, `${p.prompt}: ${p.eq}?`, p.ans));
    l2Dist.forEach((p, i) => ctx.rec(2, i + 1, `Distributive: ${p.a}×${p.b} = (${p.p1}×${p.b}) + (${p.p2}×${p.b})`, `${p.s1} + ${p.s2} = ${p.prod}`));
    l2Assoc.forEach((p, i) => ctx.rec(2, i + 5, `Associative: (${p.a}×${p.b})×${p.c} = ${p.a}×(${p.b}×?)`, `${p.c}; ${p.prod}`));
    l3Id.forEach((p, i) => ctx.rec(3, i + 1, `Property: ${p.eq}`, p.ans));
    l3Strat.forEach((p, i) => ctx.rec(3, i + 4, p.line1, `${p.v1} ${p.op} ${p.v2} = ${p.ans}`));

    const s1 = sh(ctx, 1, "Zero, Identity & Commutative Properties", "Foundational Multiplication & Division Rules",
      "Use the Zero, Identity (1), and Commutative properties to fill in each missing number.",
      k => grid(l1.map((p, i) => qcell(i + 1, p.prompt,
        `<div class="qrow big-eq">${p.eq}${inp(k, p.ans, { w: "52px" })}</div>`, true)), 2),
      `<b>Zero:</b> 7×0 = 0 &nbsp;|&nbsp; <b>Identity:</b> 7×1 = 7 &nbsp;|&nbsp; <b>Commutative:</b> 3×8 = 8×3`
    );

    const s2 = sh(ctx, 2, "Distributive & Associative Properties", "Break-Apart & Grouping Strategies",
      "For 1–4, break apart the first factor using the <b>Distributive Property</b>. For 5–6, regroup using the <b>Associative Property</b>.",
      k => grid([
        ...l2Dist.map((p, i) => qcell(i + 1, `Break apart <b>${p.a} × ${p.b}</b>:`,
          `<div class="qrow">(${p.p1} × ${p.b}) + (${inp(k, p.p2, { sm: true, w: "34px" })} × ${p.b})</div>` +
          `<div class="qrow">= ${inp(k, p.s1, { sm: true, w: "44px" })} + ${inp(k, p.s2, { sm: true, w: "44px" })} = ${inp(k, p.prod, { sm: true, w: "48px" })}</div>`, true)),
        ...l2Assoc.map((p, i) => qcell(i + 5, `Regroup the factors:`,
          `<div class="qrow">(${p.a} × ${p.b}) × ${p.c} = ${p.a} × (${p.b} × ${inp(k, p.c, { sm: true, w: "36px" })})</div>` +
          `<div class="qrow">Product = ${inp(k, p.prod, { sm: true, w: "48px" })}</div>`, true))
      ], 2),
      `7 × 6 = (5 × 6) + (2 × 6) = <b>30 + 12 = 42</b>`
    );

    const s3 = sh(ctx, 3, "Identify & Apply Multiplication Properties", "Strategic Fact Reasoning",
      "For 1–3, click the property shown. For 4–6, use the mental-math strategy to compute the product.",
      k => grid([
        ...l3Id.map((p, i) => qcell(i + 1, `Which property is shown?<br><b>${p.eq}</b>`, choice(k, p.opts, p.idx), true)),
        ...l3Strat.map((p, i) => qcell(i + 4, p.title,
          `<div class="qrow"><b>${p.line1}</b></div>` +
          `<div class="qrow">= ${inp(k, p.v1, { sm: true, w: "44px" })} ${p.op} ${inp(k, p.v2, { sm: true, w: "44px" })} = ${inp(k, p.ans, { sm: true, w: "48px" })}</div>`, true))
      ], 2),
      `9 × 7 = (10 × 7) − (1 × 7) = <b>70 − 7 = 63</b>`
    );

    return { 1: s1, 2: s2, 3: s3 };
  }
});

// ============================================================================
// 3.CE.2.d — Demonstrate fluency with multiplication and missing-factor facts to 10×10
// ============================================================================
register({
  code: "3.CE.2.d",
  strand: "CE",
  title: "Missing-Factor Fluency (10 × 10)",
  levels: ["Friendly Facts (1, 2, 5, 10)", "Upper Facts (3, 4, 6, 7, 8, 9)", "Strategies & Factor Tables"],
  build(ctx) {
    const l1 = ctx.gen(8, (rng, idx) => {
      const f1 = rng.pick([1, 2, 5, 10]), f2 = rng.int(2, 10);
      const prod = f1 * f2;
      const blankFirst = idx % 2 === 0;
      return { id: `ce2d_1_${f1}_${f2}_${blankFirst ? "f" : "s"}`, f1, f2, prod, blankFirst, ans: blankFirst ? f1 : f2 };
    });

    const l2 = ctx.gen(8, (rng, idx) => {
      const a = rng.pick([3, 4, 6, 7, 8, 9]), b = rng.int(3, 9);
      const prod = a * b;
      const mode = idx % 3; // 0: ? × b = p, 1: a × ? = p, 2: p ÷ ? = a
      return { id: `ce2d_2_${mode}_${a}_${b}`, a, b, prod, mode, ans: mode === 0 ? a : b };
    });

    const l3Chains = ctx.gen(4, (rng, idx) => {
      const n = rng.int(3, 9);
      if (idx === 0) return { id: `ce2d_3_c0_${n}`, text: `Use <b>5 × ${n} = ${5 * n}</b> to find <b>6 × ${n}</b>.`, eq: `6 × ${n} = `, ans: 6 * n };
      if (idx === 1) return { id: `ce2d_3_c1_${n}`, text: `Double <b>4 × ${n} = ${4 * n}</b> to find <b>8 × ${n}</b>.`, eq: `8 × ${n} = `, ans: 8 * n };
      if (idx === 2) return { id: `ce2d_3_c2_${n}`, text: `Use <b>10 × ${n} = ${10 * n}</b> to find <b>9 × ${n}</b>.`, eq: `9 × ${n} = `, ans: 9 * n };
      return { id: `ce2d_3_c3_${n}`, text: `Double <b>3 × ${n} = ${3 * n}</b> to find <b>6 × ${n}</b>.`, eq: `6 × ${n} = `, ans: 6 * n };
    });

    const l3Tabs = ctx.gen(2, rng => {
      const mult = rng.pick([4, 6, 7, 8, 9]);
      const ins = rng.shuffle([2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 3).sort((x, y) => x - y);
      return { id: `ce2d_3_t_${mult}_${ins.join("_")}`, mult, ins, outs: ins.map(x => x * mult) };
    });

    l1.forEach((p, i) => ctx.rec(1, i + 1, p.blankFirst ? `? × ${p.f2} = ${p.prod}` : `${p.f1} × ? = ${p.prod}`, p.ans));
    l2.forEach((p, i) => ctx.rec(2, i + 1, p.mode === 0 ? `? × ${p.b} = ${p.prod}` : p.mode === 1 ? `${p.a} × ? = ${p.prod}` : `${p.prod} ÷ ? = ${p.a}`, p.ans));
    l3Chains.forEach((p, i) => ctx.rec(3, i + 1, p.text.replace(/<[^>]+>/g, ""), p.ans));
    l3Tabs.forEach((t, i) => ctx.rec(3, i + 5, `×${t.mult} table for ${t.ins.join(", ")}`, `out=${t.outs[1]}, in=${t.ins[2]}`));

    const s1 = sh(ctx, 1, "Missing Factors: Friendly Facts", "Fluency with 1s, 2s, 5s, and 10s",
      "Find the missing factor that makes each multiplication equation true.",
      k => grid(l1.map((p, i) => qcell(i + 1, "Find the missing factor.",
        `<div class="big-eq">${p.blankFirst ? `${inp(k, p.ans, { w: "50px" })} × ${p.f2} = ${p.prod}` : `${p.f1} × ${inp(k, p.ans, { w: "50px" })} = ${p.prod}`}</div>`, true)), 2),
      `5 × <b>7</b> = 35 &nbsp;|&nbsp; <b>10</b> × 6 = 60`
    );

    const s2 = sh(ctx, 2, "Missing Factors & Divisors (3s–9s)", "Multiplication & Division Fluency",
      "Find each missing factor or divisor to make the equation true.",
      k => grid(l2.map((p, i) => qcell(i + 1, p.mode === 2 ? "Find the missing divisor." : "Find the missing factor.",
        `<div class="big-eq">${p.mode === 0 ? `${inp(k, p.ans, { w: "50px" })} × ${p.b} = ${p.prod}` : p.mode === 1 ? `${p.a} × ${inp(k, p.ans, { w: "50px" })} = ${p.prod}` : `${p.prod} ÷ ${inp(k, p.ans, { w: "50px" })} = ${p.a}`}</div>`, true)), 2),
      `<b>7</b> × 8 = 56 &nbsp;|&nbsp; 42 ÷ <b>6</b> = 7`
    );

    const s3 = sh(ctx, 3, "Fact Strategies & Factor Tables", "Derived-Fact Fluency Through 10 × 10",
      "For 1–4, use the helper fact to find the product. For 5–6, complete the missing values in each multiplication table.",
      k => grid([
        ...l3Chains.map((p, i) => qcell(i + 1, p.text, `<div class="big-eq">${p.eq}${inp(k, p.ans, { w: "56px" })}</div>`, true)),
        ...l3Tabs.map((t, i) => qcell(i + 5, `Rule: <b>Multiply by ${t.mult}</b>`,
          `<table class="dtab"><tr><th>In</th><th>${t.ins[0]}</th><th>${t.ins[1]}</th><th>${inp(k, t.ins[2], { sm: true, w: "38px" })}</th></tr>` +
          `<tr><th>Out</th><td>${t.outs[0]}</td><td>${inp(k, t.outs[1], { sm: true, w: "42px" })}</td><td>${t.outs[2]}</td></tr></table>`, true))
      ], 2),
      `Know <b>4 × 7 = 28</b> → double it to get <b>8 × 7 = 56</b>!`
    );

    return { 1: s1, 2: s2, 3: s3 };
  }
});

// ============================================================================
// 3.CE.2.e — Single-step contextual word problems using × and ÷ through 10 × 10
// ============================================================================
register({
  code: "3.CE.2.e",
  strand: "CE",
  title: "Multiplication & Division Word Problems",
  levels: ["Equal Groups & Arrays (×)", "Sharing & Grouping (÷)", "Mixed × and ÷ Stories"],
  build(ctx) {
    const l1 = ctx.gen(4, (rng, idx) => {
      const [name] = pickNames(rng, 1);
      const a = rng.int(3, 9), b = rng.int(3, 9);
      const prod = a * b;
      const templates = [
        { text: `${name} bought ${a} packs of markers. Each pack has ${b} markers. How many markers did ${name} buy in all?`, unit: "markers" },
        { text: `A garden has ${a} rows of tomato plants with ${b} plants in each row. How many tomato plants are in the garden?`, unit: "plants" },
        { text: `There are ${a} tables in the art room, and ${b} students sit at each table. How many students can sit in the art room?`, unit: "students" },
        { text: `${name} put ${b} stickers on each of ${a} pages in a notebook. How many stickers did ${name} use?`, unit: "stickers" }
      ];
      const t = templates[idx % 4];
      return { id: `ce2e_1_${idx}_${a}_${b}`, text: t.text, a, b, ans: prod, unit: t.unit };
    });

    const l2 = ctx.gen(4, (rng, idx) => {
      const [name] = pickNames(rng, 1);
      const a = rng.int(3, 9), b = rng.int(3, 9);
      const total = a * b;
      const templates = [
        { text: `${name} has ${total} cookies to share equally among ${a} friends. How many cookies will each friend get?`, ans: b, unit: "cookies", note: `${total} ÷ ${a} = ${b}` },
        { text: `A baker puts ${total} muffins into boxes that hold ${b} muffins each. How many boxes does the baker fill?`, ans: a, unit: "boxes", note: `${total} ÷ ${b} = ${a}` },
        { text: `${total} third graders form ${a} equal teams for relay races. How many students are on each team?`, ans: b, unit: "students", note: `${total} ÷ ${a} = ${b}` },
        { text: `${name} places ${total} books equally onto ${b} shelves. How many books go on each shelf?`, ans: a, unit: "books", note: `${total} ÷ ${b} = ${a}` }
      ];
      const t = templates[idx % 4];
      return { id: `ce2e_2_${idx}_${a}_${b}`, text: t.text, ans: t.ans, unit: t.unit, note: t.note };
    });

    const l3 = ctx.gen(4, (rng, idx) => {
      const [name] = pickNames(rng, 1);
      const a = rng.int(4, 9), b = rng.int(3, 10);
      const total = a * b;
      const isMul = idx % 2 === 0;
      if (idx === 0) {
        return { id: `ce2e_3_0_${a}_${b}`, text: `A band marches in ${a} rows with ${b} musicians in each row. How many musicians are in the band?`, op: "×", opIdx: 0, ans: total, unit: "musicians", note: `${a} × ${b} = ${total}` };
      } else if (idx === 1) {
        return { id: `ce2e_3_1_${a}_${b}`, text: `${name} has ${total} trading cards and puts ${b} cards in each sleeve. How many sleeves does ${name} fill?`, op: "÷", opIdx: 1, ans: a, unit: "sleeves", note: `${total} ÷ ${b} = ${a}` };
      } else if (idx === 2) {
        return { id: `ce2e_3_2_${a}_${b}`, text: `Each spider toy has ${a} legs. ${name} has ${b} spider toys in a bin. How many legs are there in all?`, op: "×", opIdx: 0, ans: total, unit: "legs", note: `${b} × ${a} = ${total}` };
      } else {
        return { id: `ce2e_3_3_${a}_${b}`, text: `A teacher shares ${total} pencils equally among ${a} lab groups. How many pencils does each group receive?`, op: "÷", opIdx: 1, ans: b, unit: "pencils", note: `${total} ÷ ${a} = ${b}` };
      }
    });

    l1.forEach((p, i) => ctx.rec(1, i + 1, p.text, `${p.ans} ${p.unit}`, `${p.a} × ${p.b} = ${p.ans}`));
    l2.forEach((p, i) => ctx.rec(2, i + 1, p.text, `${p.ans} ${p.unit}`, p.note));
    l3.forEach((p, i) => ctx.rec(3, i + 1, p.text, `${p.op}; ${p.ans} ${p.unit}`, p.note));

    const s1 = sh(ctx, 1, "Multiplication Word Problems", "Equal Groups & Arrays Through 10 × 10",
      "Read each story and write a multiplication equation or solve for the total.",
      k => vlist(l1.map((p, i) =>
        `<div class="qhead"><span class="qn">${i + 1})</span><span>${p.text}</span></div>` +
        `<div class="qrow" style="margin-top:4px"><b>Answer:</b> ${inp(k, p.ans, { w: "74px" })} ${p.unit}</div>`
      )),
      `4 packs of 6 crayons → 4 × 6 = <b>24 crayons</b>`
    );

    const s2 = sh(ctx, 2, "Division Word Problems", "Fair Sharing & Equal Grouping",
      "Read each division story and find the number in each group or the number of equal groups.",
      k => vlist(l2.map((p, i) =>
        `<div class="qhead"><span class="qn">${i + 1})</span><span>${p.text}</span></div>` +
        `<div class="qrow" style="margin-top:4px"><b>Answer:</b> ${inp(k, p.ans, { w: "74px" })} ${p.unit}</div>`
      )),
      `32 muffins ÷ 4 per box = <b>8 boxes</b>`
    );

    const s3 = sh(ctx, 3, "Mixed Multiplication & Division Stories", "Choose the Operation & Solve",
      "For each story, click <b>×</b> (Multiply) or <b>÷</b> (Divide), then find the answer.",
      k => vlist(l3.map((p, i) =>
        `<div class="qhead"><span class="qn">${i + 1})</span><span>${p.text}</span></div>` +
        `<div class="qrow" style="margin-top:4px"><span>Operation:</span> ${choice(k, ["× (Multiply)", "÷ (Divide)"], p.opIdx)} <span style="margin-left:10px"><b>Answer:</b></span> ${inp(k, p.ans, { w: "74px" })} ${p.unit}</div>`
      )),
      `Finding a total from equal groups → <b>×</b> &nbsp;|&nbsp; Splitting a total equally → <b>÷</b>`
    );

    return { 1: s1, 2: s2, 3: s3 };
  }
});

// ============================================================================
// 3.CE.2.f — Recall multiplication and division facts through 10 × 10 with automaticity
// ============================================================================
register({
  code: "3.CE.2.f",
  strand: "CE",
  title: "Multiplication & Division Automaticity",
  levels: ["Core Facts (0, 1, 2, 5, 10)", "Upper Facts (3, 4, 6, 7, 8, 9)", "Mixed 10 × 10 Automaticity"],
  build(ctx) {
    const l1 = ctx.gen(8, rng => {
      const m1 = rng.pick([0, 1, 2, 5, 10]), m2 = rng.int(1, 10);
      const d1 = rng.pick([1, 2, 5, 10]), d2 = rng.int(1, 10);
      return { id: `ce2f_1_${m1}_${m2}_${d1}_${d2}`, m1, m2, mp: m1 * m2, div: d1 * d2, d1, d2 };
    });

    const l2 = ctx.gen(8, rng => {
      const m1 = rng.pick([3, 4, 6, 7, 8, 9]), m2 = rng.int(3, 9);
      const d1 = rng.pick([3, 4, 6, 7, 8, 9]), d2 = rng.int(3, 9);
      if (m1 === d1 && m2 === d2) return null;
      return { id: `ce2f_2_${m1}_${m2}_${d1}_${d2}`, m1, m2, mp: m1 * m2, div: d1 * d2, d1, d2 };
    });

    const l3 = ctx.gen(8, (rng, idx) => {
      if (idx === 0) {
        const s = rng.int(4, 10), d1 = rng.int(3, 9), d2 = rng.int(3, 9);
        return { id: `ce2f_3_sq_${s}_${d1}_${d2}`, m1: s, m2: s, mp: s * s, div: d1 * d2, d1, d2 };
      }
      if (idx === 1) {
        const m1 = rng.int(4, 9), m2 = rng.int(4, 9), d1 = rng.int(2, 10);
        return { id: `ce2f_3_z_${m1}_${m2}_${d1}`, m1, m2, mp: m1 * m2, div: 0, d1, d2: 0 };
      }
      const m1 = rng.int(2, 10), m2 = rng.int(2, 10);
      const d1 = rng.int(2, 10), d2 = rng.int(2, 10);
      return { id: `ce2f_3_${m1}_${m2}_${d1}_${d2}`, m1, m2, mp: m1 * m2, div: d1 * d2, d1, d2 };
    });

    l1.forEach((p, i) => ctx.rec(1, i + 1, `${p.m1}×${p.m2} and ${p.div}÷${p.d1}`, `${p.mp}; ${p.d2}`));
    l2.forEach((p, i) => ctx.rec(2, i + 1, `${p.m1}×${p.m2} and ${p.div}÷${p.d1}`, `${p.mp}; ${p.d2}`));
    l3.forEach((p, i) => ctx.rec(3, i + 1, `${p.m1}×${p.m2} and ${p.div}÷${p.d1}`, `${p.mp}; ${p.d2}`));

    const renderAuto = (list, k) => grid(list.map((p, i) => qcell(i + 1, "Solve both facts:",
      `<div class="qrow big-eq">${p.m1} × ${p.m2} = ${inp(k, p.mp, { sm: true, w: "52px" })}</div>` +
      `<div class="qrow big-eq">${p.div} ÷ ${p.d1} = ${inp(k, p.d2, { sm: true, w: "52px" })}</div>`, true)), 2);

    const s1 = sh(ctx, 1, "Fact Fluency: 0s, 1s, 2s, 5s, and 10s", "Recall with Automaticity",
      "Solve each multiplication and division fact quickly and accurately.",
      k => renderAuto(l1, k),
      `5 × 8 = <b>40</b> &nbsp;|&nbsp; 30 ÷ 5 = <b>6</b>`
    );

    const s2 = sh(ctx, 2, "Fact Fluency: 3s, 4s, 6s, 7s, 8s, and 9s", "Upper Multiplication & Division Facts",
      "Solve each multiplication and division fact with accuracy and speed.",
      k => renderAuto(l2, k),
      `7 × 8 = <b>56</b> &nbsp;|&nbsp; 54 ÷ 6 = <b>9</b>`
    );

    const s3 = sh(ctx, 3, "Mixed 10 × 10 Automaticity Sprint", "All Facts Through 10 × 10",
      "Solve all mixed multiplication and division facts (including squares and zero facts).",
      k => renderAuto(l3, k),
      `9 × 9 = <b>81</b> &nbsp;|&nbsp; 0 ÷ 7 = <b>0</b>`
    );

    return { 1: s1, 2: s2, 3: s3 };
  }
});

// ============================================================================
// 3.CE.2.g — Create equations representing equivalent × / ÷ expressions
// ============================================================================
register({
  code: "3.CE.2.g",
  strand: "CE",
  title: "Equivalent × and ÷ Equations",
  levels: ["Balance the Scale", "Compare with = and ≠", "Match & Balance × / ÷"],
  build(ctx) {
    // Rich catalog of non-trivial same-product multiplication pairs through 10×10
    const SAME_PROD = [
      [2, 6, 3, 4], [2, 8, 4, 4], [2, 9, 3, 6], [2, 10, 4, 5],
      [3, 8, 4, 6], [3, 10, 5, 6], [4, 9, 6, 6], [4, 10, 5, 8],
      [1, 6, 2, 3], [1, 8, 2, 4], [1, 9, 3, 3], [1, 10, 2, 5]
    ];

    function genEquivMulDiv(rng) {
      // Generates a × b = (val * d) ÷ d where val = a*b <= 10 and d in 2..10
      const pairs = [[1,4],[1,5],[1,6],[1,7],[1,8],[1,9],[1,10],[2,2],[2,3],[2,4],[2,5],[3,2],[3,3],[4,2],[5,2]];
      const [a, b] = rng.pick(pairs);
      const val = a * b;
      const d = rng.int(2, 10);
      const div = val * d;
      return { a, b, div, d, val };
    }

    function genEquivDivDiv(rng) {
      const q = rng.int(2, 10);
      const d1 = rng.int(2, 9);
      const d2 = rng.int(2, 10);
      if (d1 === d2) return null;
      return { div1: q * d1, d1, div2: q * d2, d2, val: q };
    }

    const l1 = ctx.gen(6, (rng, idx) => {
      if (idx < 3) {
        const [a, b, c, d] = rng.pick(SAME_PROD);
        const flip = rng.next() < 0.5;
        const [x1, y1, x2, y2] = flip ? [c, d, a, b] : [a, b, c, d];
        return { id: `ce2g_1_p_${x1}_${y1}_${x2}_${y2}`, left: `${x1} × ${y1}`, right: `${x2} × ?`, eqPre: `${x2} × `, ans: y2, val: x1 * y1 };
      } else {
        const md = genEquivMulDiv(rng);
        return { id: `ce2g_1_md_${md.a}_${md.b}_${md.d}`, left: `${md.a} × ${md.b}`, right: `${md.div} ÷ ?`, eqPre: `${md.div} ÷ `, ans: md.d, val: md.val };
      }
    });

    const l2 = ctx.gen(6, (rng, idx) => {
      const wantEq = idx % 2 === 0;
      if (idx < 2) {
        const [a, b, c, d] = rng.pick(SAME_PROD);
        if (wantEq) return { id: `ce2g_2_me_${a}_${b}_${c}_${d}`, left: `${a} × ${b}`, right: `${c} × ${d}`, sym: "=", v1: a * b, v2: c * d };
        const d2 = d < 10 ? d + 1 : d - 1;
        return { id: `ce2g_2_mn_${a}_${b}_${c}_${d2}`, left: `${a} × ${b}`, right: `${c} × ${d2}`, sym: "≠", v1: a * b, v2: c * d2 };
      } else if (idx < 4) {
        const dd = genEquivDivDiv(rng);
        if (!dd) return null;
        if (wantEq) return { id: `ce2g_2_de_${dd.div1}_${dd.d1}_${dd.div2}_${dd.d2}`, left: `${dd.div1} ÷ ${dd.d1}`, right: `${dd.div2} ÷ ${dd.d2}`, sym: "=", v1: dd.val, v2: dd.val };
        const q2 = dd.val < 10 ? dd.val + 1 : dd.val - 1;
        return { id: `ce2g_2_dn_${dd.div1}_${dd.d1}_${q2 * dd.d2}_${dd.d2}`, left: `${dd.div1} ÷ ${dd.d1}`, right: `${q2 * dd.d2} ÷ ${dd.d2}`, sym: "≠", v1: dd.val, v2: q2 };
      } else {
        const md = genEquivMulDiv(rng);
        if (wantEq) return { id: `ce2g_2_xe_${md.a}_${md.b}_${md.div}_${md.d}`, left: `${md.a} × ${md.b}`, right: `${md.div} ÷ ${md.d}`, sym: "=", v1: md.val, v2: md.val };
        const q2 = md.val < 10 ? md.val + 1 : md.val - 1;
        return { id: `ce2g_2_xn_${md.a}_${md.b}_${q2 * md.d}_${md.d}`, left: `${md.a} × ${md.b}`, right: `${q2 * md.d} ÷ ${md.d}`, sym: "≠", v1: md.val, v2: q2 };
      }
    });

    // Level 3: Match 4 equivalent ×/÷ pairs with distinct values + 2 balance scales
    const l3Vals = ctx.rng.shuffle([4, 6, 8, 9, 10, 12, 16, 18, 20, 24, 30, 36]).slice(0, 4);
    const l3Pairs = l3Vals.map(val => {
      if (val <= 10) {
        const mdOpts = [[1,val]];
        for (let a = 2; a <= Math.sqrt(val); a++) if (val % a === 0) mdOpts.push([a, val / a]);
        const [a, b] = ctx.rng.pick(mdOpts.length > 1 ? mdOpts.slice(1) : mdOpts);
        const d = ctx.rng.int(3, 9);
        return { val, l: `<b>${a} × ${b}</b>`, r: `<b>${val * d} ÷ ${d}</b>`, lt: `${a} × ${b}`, rt: `${val * d} ÷ ${d}` };
      } else {
        const matchRow = SAME_PROD.find(([a, b]) => a * b === val);
        const [a, b, c, d] = matchRow;
        return { val, l: `<b>${a} × ${b}</b>`, r: `<b>${c} × ${d}</b>`, lt: `${a} × ${b}`, rt: `${c} × ${d}` };
      }
    });
    const l3Match = makeMatchData(ctx.rng, l3Pairs);

    const l3Bal = ctx.gen(2, (rng, idx) => {
      if (idx === 0) {
        const dd = genEquivDivDiv(rng);
        if (!dd) return null;
        return { id: `ce2g_3_b0_${dd.div1}_${dd.d1}_${dd.d2}`, left: `${dd.div1} ÷ ${dd.d1}`, right: `? ÷ ${dd.d2}`, post: ` ÷ ${dd.d2}`, ans: dd.div2, val: dd.val };
      } else {
        const md = genEquivMulDiv(rng);
        if (md.a === 1) return null;
        return { id: `ce2g_3_b1_${md.div}_${md.d}_${md.a}_${md.b}`, left: `${md.div} ÷ ${md.d}`, right: `? × ${md.b}`, post: ` × ${md.b}`, ans: md.a, val: md.val };
      }
    });

    l1.forEach((p, i) => ctx.rec(1, i + 1, `${p.left} = ${p.right}`, p.ans, `Both = ${p.val}`));
    l2.forEach((p, i) => ctx.rec(2, i + 1, `${p.left} [ ] ${p.right}`, p.sym, `${p.v1} ${p.sym} ${p.v2}`));
    l3Pairs.forEach((p, i) => ctx.rec(3, `M${i + 1}`, `Match ${p.lt}`, `${"ABCD"[l3Match.perm[i]]} (${p.rt})`, `Both = ${p.val}`));
    l3Bal.forEach((p, i) => ctx.rec(3, i + 5, `Balance: ${p.left} = ${p.right}`, p.ans, `Both = ${p.val}`));

    const s1 = sh(ctx, 1, "Balance Multiplication & Division Scales", "Creating Equivalent Equations",
      "Find the missing number that makes both sides of each scale equal.",
      k => grid(l1.map((p, i) => qcell(i + 1, "Balance the equation.",
        `${balanceScaleSvg(p.left, p.right)}<div class="qrow">${p.left} = ${p.eqPre}${inp(k, p.ans, { sm: true, w: "46px" })}</div>`, true)), 2),
      `4 × 6 = 24 and 3 × <b>8</b> = 24, so <b>4 × 6 = 3 × 8</b>.`
    );

    const s2 = sh(ctx, 2, "Compare × and ÷ Expressions (= or ≠)", "Testing Equivalence",
      "Evaluate both sides, then click the circle to choose <b>=</b> or <b>≠</b>.",
      k => grid(l2.map((p, i) => qcell(i + 1, "Are the expressions equal?",
        `<div class="qrow big-eq">${p.left} ${cmp(k, p.sym, "=,≠")} ${p.right}</div>`, true)), 2),
      `24 ÷ 4 <b>=</b> 42 ÷ 7 (both equal 6) &nbsp;|&nbsp; 3 × 6 <b>≠</b> 4 × 5`
    );

    const s3 = sh(ctx, 3, "Match & Create Equivalent × / ÷ Equations", "Relational Thinking with Facts",
      "<b>Part A:</b> Connect equivalent expressions. <b>Part B:</b> Find the missing number to balance each scale.",
      k => `<div class="part">Part A <span class="pd">Connect equivalent × and ÷ expressions</span></div>` +
        match(k, l3Match.leftHtml, l3Match.rightHtml, l3Match.perm) +
        `<div class="part">Part B <span class="pd">Balance each equation</span></div>` +
        grid(l3Bal.map((p, i) => qcell(i + 5, "Find the missing value.",
          `${balanceScaleSvg(p.left, p.right)}<div class="qrow">${p.left} = ${inp(k, p.ans, { sm: true, w: "48px" })}${p.post}</div>`, true)), 2),
      `56 ÷ 7 = 8 and <b>4</b> × 2 = 8, so <b>56 ÷ 7 = 4 × 2</b>.`
    );

    return { 1: s1, 2: s2, 3: s3 };
  }
});

// ============================================================================
// 3.CE.2 — Parent: Multiplication and division facts through 10 × 10 and word problems
// ============================================================================
register({
  code: "3.CE.2",
  strand: "CE",
  title: "Multiplication & Division (10 × 10)",
  levels: ["Models, Families & Core Facts", "Strategies, Division & Fluency", "10 × 10 Mastery Review"],
  parent: ["3.CE.2.a", "3.CE.2.b", "3.CE.2.c", "3.CE.2.d", "3.CE.2.e", "3.CE.2.f", "3.CE.2.g"],
  build(ctx) {
    // Level 1 (6 cells)
    const q1_1 = ctx.gen(1, rng => { const r = rng.int(2, 5), c = rng.int(3, 7); return { id: `ce2_1a_${r}_${c}`, r, c, p: r * c }; })[0];
    const q1_2 = ctx.gen(1, rng => { const a = rng.int(2, 5), b = rng.int(a + 1, 8); return { id: `ce2_1b_${a}_${b}`, a, b, p: a * b }; })[0];
    const q1_3 = ctx.gen(1, rng => { const n = rng.int(3, 10); return { id: `ce2_1c_${n}`, n }; })[0];
    const q1_4 = ctx.gen(1, rng => { const a = rng.pick([2, 5, 10]), b = rng.int(3, 9); return { id: `ce2_1d_${a}_${b}`, a, b, p: a * b }; })[0];
    const q1_5 = ctx.gen(1, rng => {
      const [name] = pickNames(rng, 1); const a = rng.int(3, 7), b = rng.int(2, 6);
      return { id: `ce2_1e_${a}_${b}`, text: `${name} has ${a} bags with ${b} apples in each bag. How many apples in all?`, ans: a * b };
    })[0];
    const q1_6 = ctx.gen(1, rng => {
      const pairs = [[2, 6, 3, 4], [2, 8, 4, 4], [2, 9, 3, 6], [2, 10, 4, 5]];
      const [a, b, c, d] = rng.pick(pairs);
      return { id: `ce2_1g_${a}_${b}_${c}_${d}`, left: `${a} × ${b}`, right: `${c} × ?`, c, ans: d };
    })[0];

    // Level 2 (6 cells)
    const q2_1 = ctx.gen(1, rng => { const j = rng.int(3, 6), st = rng.int(3, 8); return { id: `ce2_2a_${j}_${st}`, j, st, p: j * st }; })[0];
    const q2_2 = ctx.gen(1, rng => { const a = rng.int(4, 9), b = rng.int(3, 9); if (a === b) return null; return { id: `ce2_2b_${a}_${b}`, a, b, p: a * b }; })[0];
    const q2_3 = ctx.gen(1, rng => { const a = rng.pick([6, 7, 8]), b = rng.int(3, 8); return { id: `ce2_2c_${a}_${b}`, a, b, p2: a - 5, s1: 5 * b, s2: (a - 5) * b, prod: a * b }; })[0];
    const q2_4 = ctx.gen(1, rng => { const a = rng.int(4, 9), b = rng.int(4, 9); return { id: `ce2_2d_${a}_${b}`, a, b, p: a * b }; })[0];
    const q2_5 = ctx.gen(1, rng => {
      const [name] = pickNames(rng, 1); const a = rng.int(4, 8), b = rng.int(3, 9);
      return { id: `ce2_2e_${a}_${b}`, text: `${name} shares ${a * b} stickers equally among ${a} friends. How many stickers does each friend get?`, ans: b };
    })[0];
    const q2_6 = ctx.gen(1, rng => {
      const q = rng.int(3, 9), d1 = rng.int(2, 7), d2 = rng.int(2, 9);
      if (d1 === d2) return null;
      const eq = rng.next() < 0.5;
      const rightDiv = eq ? q * d2 : (q + 1) * d2;
      if (rightDiv > 100) return null;
      return { id: `ce2_2g_${q}_${d1}_${d2}_${eq ? 1 : 0}`, left: `${q * d1} ÷ ${d1}`, right: `${rightDiv} ÷ ${d2}`, sym: eq ? "=" : "≠" };
    })[0];

    // Level 3 (6 cells)
    const q3_1 = ctx.gen(1, rng => {
      const a = rng.int(6, 9), b = rng.int(6, 9), c = rng.int(4, 9), d = rng.int(4, 9);
      return { id: `ce2_3f_${a}_${b}_${c}_${d}`, a, b, mp: a * b, div: c * d, c, d };
    })[0];
    const q3_2 = ctx.gen(1, rng => {
      const a = rng.int(3, 9), b = rng.int(3, 9);
      if (a === b) return null;
      const items = [
        { eq: `${a} × ${b} = ${b} × ${a}`, ans: "Commutative" },
        { eq: `8 × ${b} = (5 × ${b}) + (3 × ${b})`, ans: "Distributive" },
        { eq: `${a} × 0 = 0`, ans: "Zero" }
      ];
      const pick = rng.pick(items);
      const ch = makeChoices(rng, pick.ans, ["Commutative", "Distributive", "Zero", "Identity"].filter(x => x !== pick.ans));
      return { id: `ce2_3c_${pick.ans}_${a}_${b}`, eq: pick.eq, ans: pick.ans, opts: ch.opts, idx: ch.idx };
    })[0];
    const q3_3 = ctx.gen(1, rng => { const a = rng.int(5, 9), b = rng.int(4, 10); return { id: `ce2_3d_${a}_${b}`, a, b, p: a * b }; })[0];
    const q3_4 = ctx.gen(1, rng => {
      const a = rng.pick([2, 3, 4]), b = rng.pick([2, 3]);
      const val = a * b, d = rng.int(4, 9);
      return { id: `ce2_3g_${a}_${b}_${d}`, left: `${val * d} ÷ ${d}`, right: `? × ${b}`, b, ans: a };
    })[0];
    const q3_5 = ctx.gen(1, rng => {
      const [name] = pickNames(rng, 1); const a = rng.int(5, 9), b = rng.int(4, 9);
      const isDiv = rng.next() < 0.5;
      return isDiv
        ? { id: `ce2_3e_d_${a}_${b}`, text: `A florist puts ${a * b} roses into bouquets of ${a}. How many bouquets?`, opIdx: 1, op: "÷", ans: b, unit: "bouquets" }
        : { id: `ce2_3e_m_${a}_${b}`, text: `${name} stacks ${a} boxes with ${b} books in each box. How many books in all?`, opIdx: 0, op: "×", ans: a * b, unit: "books" };
    })[0];
    const q3_6 = ctx.gen(1, rng => {
      const a = rng.int(4, 8), b = rng.int(a + 1, 10), p = a * b;
      const fake = `${p} ÷ ${a} = ${b - 1}`;
      const ch = makeChoices(rng, fake, [`${a} × ${b} = ${p}`, `${b} × ${a} = ${p}`, `${p} ÷ ${b} = ${a}`]);
      return { id: `ce2_3b_${a}_${b}`, a, b, p, opts: ch.opts, idx: ch.idx, ans: fake };
    })[0];

    ctx.rec(1, 1, `Array ${q1_1.r}×${q1_1.c}`, `${q1_1.r} × ${q1_1.c} = ${q1_1.p}`);
    ctx.rec(1, 2, `Fact family (${q1_2.a}, ${q1_2.b}, ${q1_2.p})`, `${q1_2.b}×${q1_2.a}=${q1_2.p}; ${q1_2.p}÷${q1_2.a}=${q1_2.b}`);
    ctx.rec(1, 3, `${q1_3.n}×0 and ${q1_3.n}×1`, `0; ${q1_3.n}`);
    ctx.rec(1, 4, `${q1_4.a} × ? = ${q1_4.p}`, q1_4.b);
    ctx.rec(1, 5, q1_5.text, `${q1_5.ans} apples`);
    ctx.rec(1, 6, `Balance: ${q1_6.left} = ${q1_6.right}`, q1_6.ans);

    ctx.rec(2, 1, `Number line: ${q2_1.j} jumps of ${q2_1.st}`, `${q2_1.j} × ${q2_1.st} = ${q2_1.p}`);
    ctx.rec(2, 2, `Inverse: ?×${q2_2.b}=${q2_2.p} → ${q2_2.p}÷${q2_2.b}`, `${q2_2.a}; ${q2_2.a}`);
    ctx.rec(2, 3, `Distributive: ${q2_3.a}×${q2_3.b}`, `${q2_3.s1} + ${q2_3.s2} = ${q2_3.prod}`);
    ctx.rec(2, 4, `${q2_4.p} ÷ ? = ${q2_4.a}`, q2_4.b);
    ctx.rec(2, 5, q2_5.text, `${q2_5.ans} stickers`);
    ctx.rec(2, 6, `${q2_6.left} [ ] ${q2_6.right}`, q2_6.sym);

    ctx.rec(3, 1, `${q3_1.a}×${q3_1.b} and ${q3_1.div}÷${q3_1.c}`, `${q3_1.mp}; ${q3_1.d}`);
    ctx.rec(3, 2, `Property: ${q3_2.eq}`, q3_2.ans);
    ctx.rec(3, 3, `? × ${q3_3.b} = ${q3_3.p}`, q3_3.a);
    ctx.rec(3, 4, `Balance: ${q3_4.left} = ${q3_4.right}`, q3_4.ans);
    ctx.rec(3, 5, q3_5.text, `${q3_5.op}; ${q3_5.ans} ${q3_5.unit}`);
    ctx.rec(3, 6, `Not in (${q3_6.a}, ${q3_6.b}, ${q3_6.p}) family`, q3_6.ans);

    const s1 = sh(ctx, 1, "Multiplication & Division Review", "Models, Fact Families & Core Facts",
      "Solve each problem using arrays, fact families, properties, and equal groups.",
      k => grid([
        qcell(1, "Write the multiplication equation for the array.",
          `${arraySvg(q1_1.r, q1_1.c, { s: 11, fill: "#2563eb" })}<div class="qrow">${inp(k, q1_1.r, { sm: true, w: "36px" })} × ${inp(k, q1_1.c, { sm: true, w: "36px" })} = ${inp(k, q1_1.p, { sm: true, w: "44px" })}</div>`, true),
        qcell(2, `Complete the fact family for <b>${q1_2.a}, ${q1_2.b}, ${q1_2.p}</b>:`,
          `<div class="qrow">${q1_2.b} × ${inp(k, q1_2.a, { sm: true, w: "38px" })} = ${q1_2.p}</div>` +
          `<div class="qrow">${q1_2.p} ÷ ${q1_2.a} = ${inp(k, q1_2.b, { sm: true, w: "38px" })}</div>`, true),
        qcell(3, "Apply Zero and Identity properties:",
          `<div class="qrow big-eq">${q1_3.n} × 0 = ${inp(k, 0, { sm: true, w: "44px" })}</div>` +
          `<div class="qrow big-eq">${q1_3.n} × 1 = ${inp(k, q1_3.n, { sm: true, w: "44px" })}</div>`, true),
        qcell(4, "Find the missing factor.",
          `<div class="big-eq">${q1_4.a} × ${inp(k, q1_4.b, { w: "50px" })} = ${q1_4.p}</div>`, true),
        qcell(5, q1_5.text, `<div class="qrow">Answer: ${inp(k, q1_5.ans, { w: "62px" })} apples</div>`, true),
        qcell(6, "Balance the scale.",
          `${balanceScaleSvg(q1_6.left, q1_6.right)}<div class="qrow">${q1_6.left} = ${q1_6.c} × ${inp(k, q1_6.ans, { sm: true, w: "42px" })}</div>`, true)
      ], 2),
      `Arrays, fact families, and properties all connect multiplication and division.`
    );

    const marks2 = range(1, q2_1.j).map(x => ({ v: x * q2_1.st, label: `+${q2_1.st}`, color: "#1d4ed8" }));
    const labels2 = range(0, q2_1.j).map(x => x === q2_1.j ? "?" : String(x * q2_1.st));

    const s2 = sh(ctx, 2, "Multiplication & Division Review", "Strategies, Division & Equivalence",
      "Use number lines, inverse facts, break-apart strategies, and equivalence to solve.",
      k => grid([
        qcell(1, "Write the multiplication equation for the jumps.",
          `${numberLineSvg({ min: 0, max: q2_1.p, step: q2_1.st, labelStep: q2_1.st, w: 235, h: 46, marks: marks2, labels: labels2 })}` +
          `<div class="qrow">${inp(k, q2_1.j, { sm: true, w: "36px" })} × ${inp(k, q2_1.st, { sm: true, w: "36px" })} = ${inp(k, q2_1.p, { sm: true, w: "46px" })}</div>`, true),
        qcell(2, "Think multiplication to divide:",
          `<div class="qrow">${inp(k, q2_2.a, { sm: true, w: "40px" })} × ${q2_2.b} = ${q2_2.p}</div>` +
          `<div class="qrow"><b>${q2_2.p} ÷ ${q2_2.b} =</b> ${inp(k, q2_2.a, { sm: true, w: "44px" })}</div>`, true),
        qcell(3, `Distributive Property for <b>${q2_3.a} × ${q2_3.b}</b>:`,
          `<div class="qrow">(5 × ${q2_3.b}) + (${q2_3.p2} × ${q2_3.b})</div>` +
          `<div class="qrow">= ${inp(k, q2_3.s1, { sm: true, w: "42px" })} + ${inp(k, q2_3.s2, { sm: true, w: "42px" })} = ${inp(k, q2_3.prod, { sm: true, w: "46px" })}</div>`, true),
        qcell(4, "Find the missing divisor.", `<div class="big-eq">${q2_4.p} ÷ ${inp(k, q2_4.b, { w: "50px" })} = ${q2_4.a}</div>`, true),
        qcell(5, q2_5.text, `<div class="qrow">Answer: ${inp(k, q2_5.ans, { w: "62px" })} stickers</div>`, true),
        qcell(6, "Click to choose <b>=</b> or <b>≠</b>.", `<div class="qrow big-eq">${q2_6.left} ${cmp(k, q2_6.sym, "=,≠")} ${q2_6.right}</div>`, true)
      ], 2),
      `Break big factors into 5 + a smaller number, and check division by multiplying!`
    );

    const s3 = sh(ctx, 3, "Multiplication & Division Mastery Review", "All Facts & Reasoning Through 10 × 10",
      "Show mastery across automaticity, properties, missing factors, balancing, word problems, and fact families.",
      k => grid([
        qcell(1, "Solve both facts:",
          `<div class="qrow big-eq">${q3_1.a} × ${q3_1.b} = ${inp(k, q3_1.mp, { sm: true, w: "48px" })}</div>` +
          `<div class="qrow big-eq">${q3_1.div} ÷ ${q3_1.c} = ${inp(k, q3_1.d, { sm: true, w: "48px" })}</div>`, true),
        qcell(2, `Which property is shown?<br><b>${q3_2.eq}</b>`, choice(k, q3_2.opts, q3_2.idx), true),
        qcell(3, "Find the missing factor.", `<div class="big-eq">${inp(k, q3_3.a, { w: "50px" })} × ${q3_3.b} = ${q3_3.p}</div>`, true),
        qcell(4, "Balance the equation.",
          `${balanceScaleSvg(q3_4.left, q3_4.right)}<div class="qrow">${q3_4.left} = ${inp(k, q3_4.ans, { sm: true, w: "44px" })} × ${q3_4.b}</div>`, true),
        qcell(5, q3_5.text, `<div class="qrow">${choice(k, ["×", "÷"], q3_5.opIdx)} ${inp(k, q3_5.ans, { sm: true, w: "56px" })} ${q3_5.unit}</div>`, true),
        qcell(6, `Which does <b>NOT</b> belong in the <b>(${q3_6.a}, ${q3_6.b}, ${q3_6.p})</b> family?`, choice(k, q3_6.opts, q3_6.idx), true)
      ], 2),
      `Evaluate each side separately to verify balanced × and ÷ equations.`
    );

    return { 1: s1, 2: s2, 3: s3 };
  }
});

})();
