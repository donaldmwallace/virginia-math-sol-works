/* Grade 2 Virginia 2023 SOL — Computation and Estimation (CE)
 * Implements all 11 codes:
 *   2.CE.1, 2.CE.1.a, 2.CE.1.b, 2.CE.1.c, 2.CE.1.d, 2.CE.1.e,
 *   2.CE.1.f, 2.CE.1.g, 2.CE.1.h, 2.CE.1.i, 2.CE.1.j
 */
(() => {
  "use strict";

  const G = 2;

  // ---------------------------------------------------------------- Local helpers
  function roundTen(n) {
    return Math.round(n / 10) * 10;
  }

  function vertOp(a, op, b, key, ans) {
    return `<div class="vert-op"><span></span><span>${a}</span><span>${op}</span><span>${b}</span>` +
      `<div class="vbar">${inp(key, ans, { sm: true, size: 4 })}</div></div>`;
  }

  function factTriangleSvg(a, b, c) {
    return `<span class="svgwrap"><svg width="96" height="72" viewBox="0 0 96 72" xmlns="http://www.w3.org/2000/svg" font-family="AH,Arial">` +
      `<polygon points="48,5 8,66 88,66" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.6"/>` +
      `<text x="48" y="27" text-anchor="middle" font-size="13" font-weight="700" fill="#b3261e">${c}</text>` +
      `<text x="48" y="42" text-anchor="middle" font-size="9.5" fill="#475569">+, −</text>` +
      `<text x="24" y="60" text-anchor="middle" font-size="13" font-weight="700" fill="#111">${a}</text>` +
      `<text x="72" y="60" text-anchor="middle" font-size="13" font-weight="700" fill="#111">${b}</text>` +
      `</svg></span>`;
  }

  function makeNumChoices(rng, ans, min = 0, max = 100, step = 1, k = 4) {
    const set = new Set([ans]);
    const deltas = rng.shuffle([-3, -2, -1, 1, 2, 3, -4, 4, -5, 5]).map(d => d * step);
    for (const d of deltas) {
      if (set.size >= k) break;
      const cand = ans + d;
      if (cand >= min && cand <= max) set.add(cand);
    }
    let guard = 0;
    while (set.size < k && guard++ < 200) {
      const steps = Math.max(1, Math.floor((max - min) / step));
      const cand = min + rng.int(0, steps) * step;
      if (cand >= min && cand <= max) set.add(cand);
    }
    const opts = rng.shuffle([...set]).map(String);
    return { opts, idx: opts.indexOf(String(ans)) };
  }

  function makeExprVal(rng, val, allowSub = true) {
    const modes = allowSub ? (val >= 2 && val <= 18 ? ["+", "−"] : ["+"]) : ["+"];
    const op = rng.pick(modes);
    if (op === "+") {
      const lo = Math.max(1, val - 10);
      const hi = Math.min(10, val - 1);
      if (lo <= hi) {
        const a = rng.int(lo, hi);
        const b = val - a;
        return { text: `${a} + ${b}`, val, a, b, op: "+" };
      }
      const a = Math.floor(val / 2);
      const b = val - a;
      return { text: `${a} + ${b}`, val, a, b, op: "+" };
    }
    const maxSub = Math.min(10, 20 - val);
    const b = rng.int(1, Math.max(1, maxSub));
    const a = val + b;
    return { text: `${a} − ${b}`, val, a, b, op: "−" };
  }

  function buildMatchData(rng, pairs) {
    const idx = rng.shuffle(pairs.map((_, i) => i));
    const leftHtml = pairs.map(p => p.l);
    const rightHtml = idx.map(i => pairs[i].r);
    const perm = pairs.map((_, lIdx) => idx.indexOf(lIdx));
    const letters = "ABCDEFGH";
    const keyLines = perm.map((rIdx, lIdx) => `${lIdx + 1}→${letters[rIdx]} (${pairs[lIdx].plain})`);
    return { leftHtml, rightHtml, perm, keyLines };
  }

  const CE_OBJECTS = [
    "stickers", "marbles", "pencils", "books", "apples", "shells", "blocks",
    "cards", "beads", "buttons", "crayons", "markers", "stars", "acorns",
    "pebbles", "tickets", "ribbons", "stamps", "shells", "berries"
  ];

  // ================================================================ 2.CE.1.a
  // Estimate sums and differences within 100
  register({
    code: "2.CE.1.a",
    strand: "CE",
    title: "Estimate Sums & Differences",
    levels: ["Round to Ten & Estimate", "Estimate Sums & Differences", "Estimate in Context & Check"],
    build(ctx) {
      // L1: 4 items with numberLineSvg showing both numbers on 0..100
      const l1Items = ctx.gen(4, (rng, i) => {
        const op = i < 2 ? "+" : "−";
        const a = rng.int(11, 89);
        const b = rng.int(11, 89);
        if (a % 10 === 0 || b % 10 === 0) return null;
        if (Math.abs(a - b) < 18) return null;
        const ra = roundTen(a), rb = roundTen(b);
        if (op === "+") {
          if (a + b > 100 || ra + rb > 100) return null;
          return { id: `e1a_1_+_${a}_${b}`, op, a, b, ra, rb, est: ra + rb };
        }
        if (a <= b || ra <= rb) return null;
        return { id: `e1a_1_-_${a}_${b}`, op, a, b, ra, rb, est: ra - rb };
      });
      l1Items.forEach((it, idx) => {
        ctx.rec(1, idx + 1, `Estimate ${it.a} ${it.op} ${it.b} by rounding to the nearest ten.`,
          `${it.ra} ${it.op} ${it.rb} = ${it.est}`, `Exact: ${it.op === "+" ? it.a + it.b : it.a - it.b}`);
      });

      const s1 = sheet(G, ctx, 1, "Estimate Sums & Differences", "Round to the Nearest Ten",
        "Use the number line to round each number to the nearest ten, then estimate the sum or difference.",
        key => grid(l1Items.map((it, idx) => {
          const nl = numberLineSvg({
            min: 0, max: 100, step: 10, labelStep: 10, w: 270, h: 48,
            marks: [
              { v: it.a, label: String(it.a), color: "#1d4ed8" },
              { v: it.b, label: String(it.b), color: "#15803d" }
            ]
          });
          return qcell(idx + 1, `Estimate <span class="big-eq">${it.a} ${it.op} ${it.b}</span>`,
            `${nl}` +
            `<div class="qrow">Round: ${inp(key, it.ra, { sm: true, size: 3 })} ${it.op} ${inp(key, it.rb, { sm: true, size: 3 })} = ${inp(key, it.est, { sm: true, size: 4 })}</div>`,
            true);
        }), 2),
        `38 + 21 → <b>40 + 20 = 60</b>`
      );

      // L2: 6 items (3 sums, 3 differences)
      const l2Items = ctx.gen(6, (rng, i) => {
        const op = i % 2 === 0 ? "+" : "−";
        const a = rng.int(11, 89);
        const b = rng.int(11, 89);
        if (a % 10 === 0 || b % 10 === 0) return null;
        const ra = roundTen(a), rb = roundTen(b);
        if (op === "+") {
          if (a + b > 100 || ra + rb > 100 || ra + rb < 30) return null;
          return { id: `e1a_2_+_${a}_${b}`, op, a, b, ra, rb, est: ra + rb };
        }
        if (a - b < 10 || ra <= rb) return null;
        return { id: `e1a_2_-_${a}_${b}`, op, a, b, ra, rb, est: ra - rb };
      });
      l2Items.forEach((it, idx) => {
        ctx.rec(2, idx + 1, `Estimate ${it.a} ${it.op} ${it.b}`,
          `${it.est}`, `${it.ra} ${it.op} ${it.rb} = ${it.est}`);
      });

      const s2 = sheet(G, ctx, 2, "Estimate Sums & Differences", "Sums & Differences Within 100",
        "Round each number to the nearest ten and write the estimated sum or difference.",
        key => grid(l2Items.map((it, idx) => qcell(idx + 1,
          `Estimate by rounding to the nearest ten:`,
          `<div class="big-eq">${it.a} ${it.op} ${it.b}</div>` +
          `<div class="qrow">${inp(key, it.ra, { sm: true, size: 3 })} ${it.op} ${inp(key, it.rb, { sm: true, size: 3 })} = ${inp(key, it.est, { sm: true, size: 4 })}</div>`,
          true)), 2),
        `62 − 29 → <b>60 − 30 = 30</b>`
      );

      // L3: 5 items in vlist (3 word-problem estimation choices + 2 benchmark reasonableness)
      const l3Items = ctx.gen(5, (rng, i) => {
        const [n1, n2] = pickNames(rng, 2);
        const obj = rng.pick(CE_OBJECTS);
        if (i < 3) {
          const op = i === 1 ? "−" : "+";
          const a = rng.int(16, 84);
          const b = rng.int(12, 74);
          if (a % 10 === 0 || b % 10 === 0 || a % 10 === 5 || b % 10 === 5) return null;
          const ra = roundTen(a), rb = roundTen(b);
          if (op === "+") {
            if (a + b > 100 || ra + rb > 100 || ra + rb < 30) return null;
            const est = ra + rb;
            const ch = makeNumChoices(rng, est, 20, 100, 10, 4);
            const prompt = `${n1} has ${a} ${obj} and ${n2} has ${b} ${obj}. Round to the nearest ten: about how many ${obj} do they have altogether?`;
            return { id: `e1a_3w_+_${a}_${b}_${obj}`, kind: "word", prompt, ch, est, note: `${ra} + ${rb} = ${est}` };
          }
          if (a - b < 12 || ra - rb < 10) return null;
          const est = ra - rb;
          const ch = makeNumChoices(rng, est, 10, 90, 10, 4);
          const prompt = `${n1} collected ${a} ${obj} and gave ${b} ${obj} to ${n2}. Round to the nearest ten: about how many ${obj} does ${n1} have left?`;
          return { id: `e1a_3w_-_${a}_${b}_${obj}`, kind: "word", prompt, ch, est, note: `${ra} − ${rb} = ${est}` };
        }
        const op = i === 3 ? "+" : "−";
        const a = rng.int(18, 86);
        const b = rng.int(12, 68);
        if (a % 10 === 0 || b % 10 === 0 || a % 10 === 5 || b % 10 === 5) return null;
        const ra = roundTen(a), rb = roundTen(b);
        const exact = op === "+" ? a + b : a - b;
        const est = op === "+" ? ra + rb : ra - rb;
        if (exact < 15 || exact > 95 || est < 20 || est > 100) return null;
        const bench = rng.pick([40, 50, 60, 70]);
        if (Math.abs(exact - bench) < 6 || Math.abs(est - bench) < 10) return null;
        if ((exact > bench) !== (est > bench)) return null;
        const isGreater = exact > bench;
        const opts = [`Greater than ${bench}`, `Less than ${bench}`];
        const prompt = `Round to the nearest ten to estimate ${a} ${op} ${b}. Is the answer greater than or less than ${bench}?`;
        return {
          id: `e1a_3b_${op}_${a}_${b}_${bench}`, kind: "bench", prompt, a, b, op, est,
          opts, idx: isGreater ? 0 : 1, note: `Estimate: ${ra} ${op} ${rb} = ${est}`
        };
      });
      l3Items.forEach((it, idx) => {
        if (it.kind === "word") {
          ctx.rec(3, idx + 1, it.prompt, `About ${it.est}`, it.note);
        } else {
          ctx.rec(3, idx + 1, it.prompt, `${it.opts[it.idx]} (estimate: ${it.est})`, it.note);
        }
      });

      const s3 = sheet(G, ctx, 3, "Estimate Sums & Differences", "Word Problems & Reasonableness",
        "Round each number to the nearest ten to choose the best estimate or compare to a benchmark.",
        key => vlist(l3Items.map((it, idx) => {
          if (it.kind === "word") {
            return `<div class="qhead"><span class="qn">${idx + 1})</span><span>${it.prompt}</span></div>` +
              `<div class="qrow">${choice(key, it.ch.opts.map(v => `About ${v}`), it.ch.idx)}</div>`;
          }
          return `<div class="qhead"><span class="qn">${idx + 1})</span><span>${it.prompt}</span></div>` +
            `<div class="qrow">Estimate: ${inp(key, it.est, { sm: true, size: 4 })} &nbsp; ${choice(key, it.opts, it.idx)}</div>`;
        })),
        `Is 39 + 28 greater than 50? 40 + 30 = 70 → <b>Greater than 50</b>`
      );

      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // ================================================================ 2.CE.1.b
  // Add and subtract two whole numbers within 100
  register({
    code: "2.CE.1.b",
    strand: "CE",
    title: "Add & Subtract Within 100",
    levels: ["No Regrouping", "With Regrouping", "Mixed 2-Digit Fluency"],
    build(ctx) {
      // L1: 6 items, no regrouping (3+, 3-)
      const l1Items = ctx.gen(6, (rng, i) => {
        const op = i < 3 ? "+" : "−";
        if (op === "+") {
          const t1 = rng.int(1, 7), o1 = rng.int(1, 8);
          const t2 = rng.int(1, 9 - t1), o2 = rng.int(1, 9 - o1);
          const a = t1 * 10 + o1, b = t2 * 10 + o2;
          if (a + b > 99) return null;
          return { id: `e1b_1_+_${a}_${b}`, op, a, b, ans: a + b };
        }
        const t1 = rng.int(3, 9), o1 = rng.int(2, 9);
        const t2 = rng.int(1, t1 - 1), o2 = rng.int(1, o1);
        const a = t1 * 10 + o1, b = t2 * 10 + o2;
        return { id: `e1b_1_-_${a}_${b}`, op, a, b, ans: a - b };
      });
      l1Items.forEach((it, idx) => ctx.rec(1, idx + 1, `${it.a} ${it.op} ${it.b}`, it.ans, "No regrouping"));

      const s1 = sheet(G, ctx, 1, "Add & Subtract Within 100", "Without Regrouping",
        "Add or subtract the ones first, then the tens.",
        key => grid(l1Items.map((it, idx) => qcell(idx + 1,
          it.op === "+" ? "Find the sum." : "Find the difference.",
          vertOp(it.a, it.op, it.b, key, it.ans), true)), 2),
        `42 + 35 → ones: 2 + 5 = 7, tens: 40 + 30 = 70 → <b>77</b>`
      );

      // L2: 6 items, with regrouping (3+, 3-)
      const l2Items = ctx.gen(6, (rng, i) => {
        const op = i < 3 ? "+" : "−";
        if (op === "+") {
          const o1 = rng.int(2, 9), o2 = rng.int(10 - o1, 9);
          const t1 = rng.int(1, 7), t2 = rng.int(1, 8 - t1);
          const a = t1 * 10 + o1, b = t2 * 10 + o2;
          if (a + b > 100) return null;
          return { id: `e1b_2_+_${a}_${b}`, op, a, b, ans: a + b };
        }
        const o1 = rng.int(0, 8), o2 = rng.int(o1 + 1, 9);
        const t1 = rng.int(3, 9), t2 = rng.int(1, t1 - 2);
        const a = t1 * 10 + o1, b = t2 * 10 + o2;
        return { id: `e1b_2_-_${a}_${b}`, op, a, b, ans: a - b };
      });
      l2Items.forEach((it, idx) => ctx.rec(2, idx + 1, `${it.a} ${it.op} ${it.b}`, it.ans, "With regrouping"));

      const s2 = sheet(G, ctx, 2, "Add & Subtract Within 100", "With Regrouping",
        "Regroup 10 ones as 1 ten when adding, or trade 1 ten for 10 ones when subtracting.",
        key => grid(l2Items.map((it, idx) => qcell(idx + 1,
          it.op === "+" ? "Find the sum." : "Find the difference.",
          vertOp(it.a, it.op, it.b, key, it.ans), true)), 2),
        `37 + 26 → 7 + 6 = 13 (regroup 1 ten) → <b>63</b>`
      );

      // L3: 6 items, mixed 2-digit fluency (regrouping, subtracting across 0, make 100, inverse check)
      const l3Items = ctx.gen(6, (rng, i) => {
        if (i === 0) {
          // Make 100 or high 90s with regrouping
          const a = rng.int(23, 78);
          if (a % 10 === 0) return null;
          const ans = rng.pick([100, 90, 95, 92, 96]);
          const b = ans - a;
          if (b < 12 || (a % 10 + b % 10) < 10) return null;
          return { id: `e1b_3_0_${a}_${b}`, kind: "vert", op: "+", a, b, ans };
        }
        if (i === 1) {
          // Subtract from a multiple of 10 (e.g. 80 - 34)
          const a = rng.int(4, 10) * 10;
          const b = rng.int(12, a - 14);
          if (b % 10 === 0) return null;
          return { id: `e1b_3_1_${a}_${b}`, kind: "vert", op: "−", a, b, ans: a - b };
        }
        if (i === 2) {
          // Regrouping addition horizontal
          const o1 = rng.int(3, 9), o2 = rng.int(10 - o1, 9);
          const t1 = rng.int(1, 6), t2 = rng.int(1, 8 - t1);
          const a = t1 * 10 + o1, b = t2 * 10 + o2;
          if (a + b > 100) return null;
          return { id: `e1b_3_2_${a}_${b}`, kind: "horiz", op: "+", a, b, ans: a + b };
        }
        if (i === 3) {
          // Regrouping subtraction horizontal
          const o1 = rng.int(1, 7), o2 = rng.int(o1 + 1, 9);
          const t1 = rng.int(4, 9), t2 = rng.int(1, t1 - 2);
          const a = t1 * 10 + o1, b = t2 * 10 + o2;
          return { id: `e1b_3_3_${a}_${b}`, kind: "horiz", op: "−", a, b, ans: a - b };
        }
        if (i === 4) {
          // Missing addend to 100 or <= 95
          const total = rng.pick([60, 70, 80, 90, 100]);
          const a = rng.int(14, total - 15);
          if (a % 10 === 0) return null;
          return { id: `e1b_3_4_${a}_${total}`, kind: "miss", a, total, ans: total - a };
        }
        // Solve and check by inverse operation
        const b = rng.int(15, 44);
        const diff = rng.int(16, 48);
        const a = b + diff;
        if (a > 99 || a % 10 >= b % 10) return null;
        return { id: `e1b_3_5_${a}_${b}`, kind: "check", a, b, diff };
      });
      l3Items.forEach((it, idx) => {
        if (it.kind === "vert" || it.kind === "horiz") {
          ctx.rec(3, idx + 1, `${it.a} ${it.op} ${it.b}`, it.ans);
        } else if (it.kind === "miss") {
          ctx.rec(3, idx + 1, `${it.a} + ___ = ${it.total}`, it.ans);
        } else {
          ctx.rec(3, idx + 1, `Solve ${it.a} − ${it.b} and check with addition.`, `${it.diff} (Check: ${it.diff} + ${it.b} = ${it.a})`);
        }
      });

      const s3 = sheet(G, ctx, 3, "Add & Subtract Within 100", "Mixed 2-Digit Fluency",
        "Solve each 2-digit addition or subtraction problem. Watch for regrouping!",
        key => grid(l3Items.map((it, idx) => {
          if (it.kind === "vert") {
            return qcell(idx + 1, it.op === "+" ? "Find the sum." : "Subtract across zero.",
              vertOp(it.a, it.op, it.b, key, it.ans), true);
          }
          if (it.kind === "horiz") {
            return qcell(idx + 1, "Compute mentally or rewrite vertically.",
              `<div class="big-eq">${it.a} ${it.op} ${it.b} = ${inp(key, it.ans, { size: 4 })}</div>`, true);
          }
          if (it.kind === "miss") {
            return qcell(idx + 1, "Find the missing number.",
              `<div class="big-eq">${it.a} + ${inp(key, it.ans, { size: 4 })} = ${it.total}</div>`, true);
          }
          return qcell(idx + 1, "Subtract, then check with addition.",
            `<div class="qrow"><b>${it.a} − ${it.b} =</b> ${inp(key, it.diff, { sm: true, size: 4 })}</div>` +
            `<div class="qrow small">Check: ${inp(key, it.diff, { sm: true, size: 3 })} + ${it.b} = ${inp(key, it.a, { sm: true, size: 3 })}</div>`,
            true);
        }), 2),
        `70 − 26 = <b>44</b> &nbsp; (Check: 44 + 26 = 70)`
      );

      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // ================================================================ 2.CE.1.c
  // Single-step and multistep + / - word problems within 100
  register({
    code: "2.CE.1.c",
    strand: "CE",
    title: "Addition & Subtraction Word Problems",
    levels: ["Single-Step Stories", "Compare & Change Stories", "Two-Step Word Problems"],
    build(ctx) {
      // L1: 5 single-step join/separate problems within 100
      const l1Items = ctx.gen(5, (rng, i) => {
        const [n1, n2] = pickNames(rng, 2);
        const obj = rng.pick(CE_OBJECTS);
        const isAdd = i % 2 === 0;
        if (isAdd) {
          const a = rng.int(14, 62), b = rng.int(12, 98 - a);
          const ans = a + b;
          const templates = [
            `${n1} had ${a} ${obj}. ${n2} gave ${n1} ${b} more ${obj}. How many ${obj} does ${n1} have now?`,
            `There were ${a} ${obj} in a box and ${b} ${obj} on a table. How many ${obj} are there in all?`,
            `${n1} collected ${a} ${obj} on Saturday and ${b} ${obj} on Sunday. How many ${obj} did ${n1} collect altogether?`
          ];
          const text = templates[i % templates.length];
          return { id: `e1c_1_+_${a}_${b}_${obj}_${n1}`, text, ans, eq: `${a} + ${b} = ${ans}`, unit: obj };
        }
        const a = rng.int(34, 96), b = rng.int(12, a - 11);
        const ans = a - b;
        const templates = [
          `${n1} had ${a} ${obj} and gave ${b} of them to ${n2}. How many ${obj} does ${n1} have left?`,
          `A class had ${a} ${obj}. Students used ${b} ${obj} for a project. How many ${obj} are left?`
        ];
        const text = templates[i % templates.length];
        return { id: `e1c_1_-_${a}_${b}_${obj}_${n1}`, text, ans, eq: `${a} − ${b} = ${ans}`, unit: obj };
      });
      l1Items.forEach((it, idx) => ctx.rec(1, idx + 1, it.text, `${it.ans} ${it.unit}`, it.eq));

      const s1 = sheet(G, ctx, 1, "Addition & Subtraction Word Problems", "Single-Step Stories Within 100",
        "Read each story problem carefully. Decide whether to add or subtract, then write the answer.",
        key => vlist(l1Items.map((it, idx) =>
          `<div class="qhead"><span class="qn">${idx + 1})</span><span>${it.text}</span></div>` +
          `<div class="qrow">Answer: ${inp(key, it.ans, { size: 5 })} <span class="small">${it.unit}</span></div>`
        )),
        `28 apples + 17 apples = <b>45 apples</b>`
      );

      // L2: 5 compare, part-part-whole, and change-unknown problems within 100
      const l2Items = ctx.gen(5, (rng, i) => {
        const [n1, n2] = pickNames(rng, 2);
        const obj = rng.pick(CE_OBJECTS);
        if (i === 0 || i === 3) {
          // Compare: how many more
          const big = rng.int(35, 92), small = rng.int(14, big - 11);
          const ans = big - small;
          const text = `${n1} has ${big} ${obj}. ${n2} has ${small} ${obj}. How many more ${obj} does ${n1} have than ${n2}?`;
          return { id: `e1c_2_cmp_${big}_${small}_${obj}`, text, ans, eq: `${big} − ${small} = ${ans}`, unit: obj };
        }
        if (i === 1) {
          // Change unknown (addition)
          const start = rng.int(18, 52), added = rng.int(14, 96 - start);
          const total = start + added;
          const text = `${n1} had ${start} ${obj}. After getting some more, ${n1} now has ${total} ${obj}. How many more ${obj} did ${n1} get?`;
          return { id: `e1c_2_chg_${start}_${total}_${obj}`, text, ans: added, eq: `${total} − ${start} = ${added}`, unit: obj };
        }
        if (i === 2) {
          // Part-part-whole
          const part1 = rng.int(16, 55), part2 = rng.int(14, 95 - part1);
          const total = part1 + part2;
          const text = `There are ${total} ${obj} in a jar. ${part1} of them are blue and the rest are red. How many ${obj} are red?`;
          return { id: `e1c_2_ppw_${total}_${part1}_${obj}`, text, ans: part2, eq: `${total} − ${part1} = ${part2}`, unit: obj };
        }
        // Compare: fewer (find larger or smaller)
        const small = rng.int(18, 54), diff = rng.int(12, 95 - small);
        const big = small + diff;
        const text = `${n1} read ${small} pages. ${n2} read ${diff} more pages than ${n1}. How many pages did ${n2} read?`;
        return { id: `e1c_2_more_${small}_${diff}_${n1}`, text, ans: big, eq: `${small} + ${diff} = ${big}`, unit: "pages" };
      });
      l2Items.forEach((it, idx) => ctx.rec(2, idx + 1, it.text, `${it.ans} ${it.unit}`, it.eq));

      const s2 = sheet(G, ctx, 2, "Addition & Subtraction Word Problems", "Compare & Unknown-Part Stories",
        "Solve each comparison or missing-part word problem within 100.",
        key => vlist(l2Items.map((it, idx) =>
          `<div class="qhead"><span class="qn">${idx + 1})</span><span>${it.text}</span></div>` +
          `<div class="qrow">Answer: ${inp(key, it.ans, { size: 5 })} <span class="small">${it.unit}</span></div>`
        )),
        `54 stickers vs. 29 stickers → 54 − 29 = <b>25 more stickers</b>`
      );

      // L3: 4 two-step word problems within 100
      const l3Items = ctx.gen(4, (rng, i) => {
        const [n1, n2, n3] = pickNames(rng, 3);
        const obj = rng.pick(CE_OBJECTS);
        if (i === 0) {
          // + then -
          const a = rng.int(22, 48), b = rng.int(14, 42);
          const s1 = a + b;
          if (s1 > 96) return null;
          const c = rng.int(12, s1 - 12);
          const ans = s1 - c;
          const text = `${n1} had ${a} ${obj} and earned ${b} more ${obj}. Then ${n1} gave ${c} ${obj} to ${n2}. How many ${obj} does ${n1} have left?`;
          return { id: `e1c_3_pm_${a}_${b}_${c}_${obj}`, text, step1: s1, ans, unit: obj, note: `Step 1: ${a} + ${b} = ${s1}; Step 2: ${s1} − ${c} = ${ans}` };
        }
        if (i === 1) {
          // - then +
          const a = rng.int(42, 85), b = rng.int(13, a - 15);
          const s1 = a - b;
          const c = rng.int(12, 98 - s1);
          const ans = s1 + c;
          const text = `A shop had ${a} ${obj}. They sold ${b} ${obj} in the morning and unpacked ${c} new ${obj} in the afternoon. How many ${obj} are in the shop now?`;
          return { id: `e1c_3_mp_${a}_${b}_${c}_${obj}`, text, step1: s1, ans, unit: obj, note: `Step 1: ${a} − ${b} = ${s1}; Step 2: ${s1} + ${c} = ${ans}` };
        }
        if (i === 2) {
          // + then +
          const a = rng.int(15, 34), b = rng.int(14, 34), c = rng.int(12, 30);
          const s1 = a + b, ans = s1 + c;
          if (ans > 100) return null;
          const text = `${n1} found ${a} ${obj}, ${n2} found ${b} ${obj}, and ${n3} found ${c} ${obj}. How many ${obj} did they find altogether?`;
          return { id: `e1c_3_pp_${a}_${b}_${c}_${obj}`, text, step1: s1, ans, unit: obj, note: `Step 1: ${a} + ${b} = ${s1}; Step 2: ${s1} + ${c} = ${ans}` };
        }
        // - then -
        const a = rng.int(58, 96), b = rng.int(14, 32), c = rng.int(12, 30);
        const s1 = a - b, ans = s1 - c;
        if (ans < 8) return null;
        const text = `${n1} started with ${a} ${obj}. ${n1} gave ${b} ${obj} to ${n2} and ${c} ${obj} to ${n3}. How many ${obj} does ${n1} have left?`;
        return { id: `e1c_3_mm_${a}_${b}_${c}_${obj}`, text, step1: s1, ans, unit: obj, note: `Step 1: ${a} − ${b} = ${s1}; Step 2: ${s1} − ${c} = ${ans}` };
      });
      l3Items.forEach((it, idx) => ctx.rec(3, idx + 1, it.text, `${it.ans} ${it.unit}`, it.note));

      const s3 = sheet(G, ctx, 3, "Addition & Subtraction Word Problems", "Two-Step Word Problems Within 100",
        "Solve each two-step story problem. Record your Step 1 result, then find the final answer.",
        key => vlist(l3Items.map((it, idx) =>
          `<div class="qhead"><span class="qn">${idx + 1})</span><span>${it.text}</span></div>` +
          `<div class="qrow"><span class="small">After Step 1:</span> ${inp(key, it.step1, { sm: true, size: 4 })} &nbsp;&nbsp; <b>Final Answer:</b> ${inp(key, it.ans, { size: 5 })} <span class="small">${it.unit}</span></div>`
        )),
        `35 + 24 = 59, then 59 − 18 = <b>41</b>`
      );

      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // ================================================================ 2.CE.1.d
  // Fluency strategies for addition and subtraction within 20
  register({
    code: "2.CE.1.d",
    strand: "CE",
    title: "Addition & Subtraction Strategies to 20",
    levels: ["Doubles & Near-Doubles", "Make-a-Ten Strategy", "Choose a Strategy to 20"],
    build(ctx) {
      // L1: 6 items — Doubles, Near-Doubles, and Think-Doubles with tenFrameSvg
      const l1Items = ctx.gen(6, (rng, i) => {
        if (i < 2) {
          const d = rng.int(4, 10);
          return { id: `e1d_1_dbl_${d}`, kind: "dbl", d, ans: 2 * d };
        }
        if (i < 5) {
          const d = rng.int(3, 9);
          const swap = rng.int(0, 1) === 1;
          const a = swap ? d + 1 : d, b = swap ? d : d + 1;
          return { id: `e1d_1_nd_${a}_${b}`, kind: "nd", d, a, b, dbl: 2 * d, ans: 2 * d + 1 };
        }
        const d = rng.int(4, 9);
        const isPlusOne = rng.int(0, 1) === 1;
        const tot = isPlusOne ? 2 * d + 1 : 2 * d;
        return { id: `e1d_1_sub_${tot}_${d}`, kind: "subdbl", d, tot, ans: tot - d };
      });
      l1Items.forEach((it, idx) => {
        if (it.kind === "dbl") ctx.rec(1, idx + 1, `Double: ${it.d} + ${it.d}`, it.ans, "Show on ten-frames");
        else if (it.kind === "nd") ctx.rec(1, idx + 1, `Near-double: ${it.a} + ${it.b}`, `${it.ans} (${it.d} + ${it.d} + 1 = ${it.dbl} + 1)`, "Near-doubles");
        else ctx.rec(1, idx + 1, `Use doubles: ${it.tot} − ${it.d}`, it.ans, `Think ${it.d} + ${it.ans} = ${it.tot}`);
      });

      const s1 = sheet(G, ctx, 1, "Addition & Subtraction Strategies to 20", "Doubles & Near-Doubles",
        "Use doubles and near-doubles to solve. Click circles on the empty ten-frames to model the doubles!",
        key => grid(l1Items.map((it, idx) => {
          if (it.kind === "dbl") {
            return qcell(idx + 1, `Double: <b>${it.d} + ${it.d}</b> <span class="small">(shade ${it.ans})</span>`,
              `${tenFrameSvg(it.ans, { frames: 2, cell: 17, interactive: true, key })}` +
              `<div class="qrow"><b>${it.d} + ${it.d} =</b> ${inp(key, it.ans, { sm: true, size: 3 })}</div>`, true);
          }
          if (it.kind === "nd") {
            return qcell(idx + 1, `Near-Double: <b>${it.a} + ${it.b}</b>`,
              `${tenFrameSvg(it.ans, { frames: 2, cell: 16 })}` +
              `<div class="qrow small">${it.d} + ${it.d} = ${inp(key, it.dbl, { sm: true, size: 3 })}, plus 1 = ${inp(key, it.ans, { sm: true, size: 3 })}</div>`, true);
          }
          return qcell(idx + 1, `Think Doubles: <b>${it.tot} − ${it.d}</b>`,
            `${tenFrameSvg(it.tot, { frames: 2, cell: 16 })}` +
            `<div class="qrow"><b>${it.tot} − ${it.d} =</b> ${inp(key, it.ans, { sm: true, size: 3 })}</div>`, true);
        }), 2),
        `6 + 7 → 6 + 6 = 12, then 12 + 1 = <b>13</b>`
      );

      // L2: 6 items — Make-a-Ten strategy with tenFrameSvg
      const l2Items = ctx.gen(6, (rng, i) => {
        const a = rng.pick([7, 8, 9]);
        const need = 10 - a;
        const b = rng.int(need + 1, 9);
        if (a + b > 18) return null;
        const rem = b - need;
        const swap = i % 3 === 2;
        return { id: `e1d_2_${a}_${b}_${swap ? 1 : 0}`, a, b, need, rem, sum: a + b, swap };
      });
      l2Items.forEach((it, idx) => {
        const expr = it.swap ? `${it.b} + ${it.a}` : `${it.a} + ${it.b}`;
        ctx.rec(2, idx + 1, `Make a ten to solve ${expr}`, `${it.sum}`, `10 + ${it.rem} = ${it.sum}`);
      });

      const s2 = sheet(G, ctx, 2, "Addition & Subtraction Strategies to 20", "Make-a-Ten Strategy",
        "Look at the ten-frame to see how many more make 10. Rewrite as 10 plus the leftover ones!",
        key => grid(l2Items.map((it, idx) => {
          const expr = it.swap ? `${it.b} + ${it.a}` : `${it.a} + ${it.b}`;
          return qcell(idx + 1, `Make 10 to solve <b>${expr}</b>`,
            `${tenFrameSvg(it.a, { frames: 2, cell: 16 })}` +
            `<div class="qrow"><b>${expr} = 10 +</b> ${inp(key, it.rem, { sm: true, size: 3 })} <b>=</b> ${inp(key, it.sum, { sm: true, size: 3 })}</div>`,
            true);
        }), 2),
        `8 + 5 → move 2 to make 10 → <b>10 + 3 = 13</b>`
      );

      // L3: 6 items — Get Back to 10 (numberLineSvg), Think Addition, and Pick Best Strategy
      const l3Items = ctx.gen(6, (rng, i) => {
        if (i < 2) {
          const t = rng.int(12, 17);
          const backToTen = t - 10;
          const s = rng.int(backToTen + 1, 9);
          const rem = s - backToTen;
          const ans = t - s;
          if (ans < 3) return null;
          return { id: `e1d_3_b10_${t}_${s}`, kind: "back10", t, s, backToTen, rem, ans };
        }
        if (i < 4) {
          const a = rng.int(4, 9), ans = rng.int(4, 9);
          const tot = a + ans;
          if (tot < 11 || tot > 19) return null;
          return { id: `e1d_3_ta_${tot}_${a}`, kind: "thinkadd", tot, a, ans };
        }
        // Choose best strategy
        const isDbl = i === 4;
        if (isDbl) {
          const d = rng.int(5, 9);
          const a = d, b = d + 1;
          return {
            id: `e1d_3_ch_nd_${a}_${b}`, kind: "choose", expr: `${a} + ${b}`, ans: a + b,
            opts: ["Near-Doubles", "Make 10 with 9", "Subtract from 10"], idx: 0
          };
        }
        const b = rng.int(3, 8);
        return {
          id: `e1d_3_ch_m10_9_${b}`, kind: "choose", expr: `9 + ${b}`, ans: 9 + b,
          opts: ["Doubles", "Make a Ten", "Subtract 0"], idx: 1
        };
      });
      l3Items.forEach((it, idx) => {
        if (it.kind === "back10") ctx.rec(3, idx + 1, `Get back to 10: ${it.t} − ${it.s}`, it.ans, `${it.t} − ${it.backToTen} − ${it.rem} = ${it.ans}`);
        else if (it.kind === "thinkadd") ctx.rec(3, idx + 1, `Think addition: ${it.tot} − ${it.a}`, it.ans, `${it.a} + ${it.ans} = ${it.tot}`);
        else ctx.rec(3, idx + 1, `Best strategy & sum for ${it.expr}`, `${it.ans} (${it.opts[it.idx]})`);
      });

      const s3 = sheet(G, ctx, 3, "Addition & Subtraction Strategies to 20", "Mixed & Subtraction Strategies",
        "Use Get-Back-to-10, Think Addition, or choose the best mental strategy to solve within 20.",
        key => grid(l3Items.map((it, idx) => {
          if (it.kind === "back10") {
            const nl = numberLineSvg({
              min: 0, max: 20, step: 1, labelStep: 2, w: 245, h: 44,
              marks: [{ v: it.t, label: String(it.t), color: "#1d4ed8" }, { v: 10, label: "10", color: "#15803d" }]
            });
            return qcell(idx + 1, `Get back to 10: <b>${it.t} − ${it.s}</b>`,
              `${nl}<div class="qrow small">${it.t} − ${it.backToTen} − ${inp(key, it.rem, { sm: true, size: 3 })} = ${inp(key, it.ans, { sm: true, size: 3 })}</div>`, true);
          }
          if (it.kind === "thinkadd") {
            return qcell(idx + 1, `Think Addition: <b>${it.tot} − ${it.a}</b>`,
              `<div class="qrow">${it.a} + ${inp(key, it.ans, { sm: true, size: 3 })} = ${it.tot}</div>` +
              `<div class="qrow">So <b>${it.tot} − ${it.a} =</b> ${inp(key, it.ans, { sm: true, size: 3 })}</div>`, true);
          }
          return qcell(idx + 1, `Solve <b>${it.expr}</b> & pick the strategy:`,
            `<div class="qrow"><b>${it.expr} =</b> ${inp(key, it.ans, { sm: true, size: 3 })}</div>` +
            choice(key, it.opts, it.idx), true);
        }), 2),
        `14 − 6 → 14 − 4 = 10, then 10 − 2 = <b>8</b>`
      );

      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // ================================================================ 2.CE.1.e
  // Recall addition and subtraction facts within 20 with automaticity
  register({
    code: "2.CE.1.e",
    strand: "CE",
    title: "Fact Fluency Within 20",
    levels: ["Addition Facts to 20", "Subtraction Facts Within 20", "Mixed Facts & Fact Match"],
    build(ctx) {
      // L1: 8 addition facts within 20
      const l1Items = ctx.gen(8, (rng) => {
        const a = rng.int(2, 10), b = rng.int(2, 10);
        if (a + b < 8 || a + b > 20) return null;
        return { id: `e1e_1_${a}_${b}`, a, b, ans: a + b };
      });
      l1Items.forEach((it, idx) => ctx.rec(1, idx + 1, `${it.a} + ${it.b}`, it.ans));

      const s1 = sheet(G, ctx, 1, "Fact Fluency Within 20", "Addition Facts to 20",
        "Recall each addition fact quickly and accurately.",
        key => grid(l1Items.map((it, idx) => qcell(idx + 1, "Find the sum.",
          `<div class="big-eq">${it.a} + ${it.b} = ${inp(key, it.ans, { size: 4 })}</div>`, true)), 2),
        `8 + 7 = <b>15</b>`
      );

      // L2: 8 subtraction facts within 20
      const l2Items = ctx.gen(8, (rng) => {
        const a = rng.int(10, 20), b = rng.int(2, 10);
        const ans = a - b;
        if (ans < 2 || ans > 10) return null;
        return { id: `e1e_2_${a}_${b}`, a, b, ans };
      });
      l2Items.forEach((it, idx) => ctx.rec(2, idx + 1, `${it.a} − ${it.b}`, it.ans));

      const s2 = sheet(G, ctx, 2, "Fact Fluency Within 20", "Subtraction Facts Within 20",
        "Recall each subtraction fact quickly and accurately.",
        key => grid(l2Items.map((it, idx) => qcell(idx + 1, "Find the difference.",
          `<div class="big-eq">${it.a} − ${it.b} = ${inp(key, it.ans, { size: 4 })}</div>`, true)), 2),
        `15 − 6 = <b>9</b>`
      );

      // L3: Part A (4 mixed facts) + Part B (match 4 expressions to 4 distinct sums/differences)
      const l3A = ctx.gen(4, (rng, i) => {
        if (i % 2 === 0) {
          const a = rng.int(4, 10), b = rng.int(4, 10);
          if (a + b > 20) return null;
          return { id: `e1e_3a_+_${a}_${b}`, op: "+", a, b, ans: a + b };
        }
        const a = rng.int(11, 20), b = rng.int(3, 10);
        if (a - b < 2) return null;
        return { id: `e1e_3a_-_${a}_${b}`, op: "−", a, b, ans: a - b };
      });
      const matchVals = ctx.rng.shuffle(range(6, 18)).slice(0, 4);
      const l3Pairs = matchVals.map((val, i) => {
        const e = makeExprVal(ctx.rng, val, i % 2 === 1);
        return { l: `<b>${e.text}</b>`, r: `<b>${val}</b>`, plain: `${e.text} = ${val}`, expr: e.text, val };
      });
      const mData = buildMatchData(ctx.rng, l3Pairs);

      l3A.forEach((it, idx) => ctx.rec(3, idx + 1, `${it.a} ${it.op} ${it.b}`, it.ans));
      l3Pairs.forEach((p, idx) => ctx.rec(3, idx + 5, `Match ${p.expr}`, `${p.val} (${mData.keyLines[idx]})`));

      const s3 = sheet(G, ctx, 3, "Fact Fluency Within 20", "Mixed Facts & Expression Match",
        "Solve the mixed facts in Part A, then click to connect each expression to its value in Part B.",
        key =>
          `<div class="part">Part A <span class="pd">Mixed Addition & Subtraction Facts</span></div>` +
          grid(l3A.map((it, idx) => qcell(idx + 1, "Solve.",
            `<div class="big-eq">${it.a} ${it.op} ${it.b} = ${inp(key, it.ans, { size: 4 })}</div>`, true)), 2) +
          `<div class="part">Part B <span class="pd">Match Each Expression to Its Value</span></div>` +
          match(key, mData.leftHtml, mData.rightHtml, mData.perm),
        `13 − 5 = <b>8</b> &nbsp; · &nbsp; 9 + 7 = <b>16</b>`
      );

      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // ================================================================ 2.CE.1.f
  // Use properties of addition and subtraction for fluency
  register({
    code: "2.CE.1.f",
    strand: "CE",
    title: "Properties of Addition & Subtraction",
    levels: ["Zero & Commutative Rules", "Apply Properties to Solve", "True/False & Property Reasoning"],
    build(ctx) {
      // L1: 6 items — 3 commutative fill-ins, 3 zero-property fill-ins
      const l1Items = ctx.gen(6, (rng, i) => {
        if (i < 3) {
          const a = rng.int(2, 10), b = rng.int(2, 10);
          if (a === b || a + b > 20) return null;
          return { id: `e1f_1_c_${a}_${b}`, kind: "comm", a, b, pos: i % 2 };
        }
        const a = rng.int(4, 20);
        const subKind = i - 3; // 0: a + 0 = ?, 1: a - 0 = ?, 2: a - ? = 0
        return { id: `e1f_1_z_${subKind}_${a}`, kind: "zero", subKind, a };
      });
      l1Items.forEach((it, idx) => {
        if (it.kind === "comm") {
          const q = it.pos === 0 ? `${it.a} + ${it.b} = ___ + ${it.a}` : `${it.a} + ${it.b} = ${it.b} + ___`;
          ctx.rec(1, idx + 1, q, it.pos === 0 ? it.b : it.a, "Commutative Property");
        } else if (it.subKind === 0) {
          ctx.rec(1, idx + 1, `${it.a} + 0 = ___`, it.a, "Zero Property");
        } else if (it.subKind === 1) {
          ctx.rec(1, idx + 1, `${it.a} − 0 = ___`, it.a, "Zero Property");
        } else {
          ctx.rec(1, idx + 1, `${it.a} − ___ = 0`, it.a, "Subtract a number from itself");
        }
      });

      const s1 = sheet(G, ctx, 1, "Properties of Addition & Subtraction", "Commutative & Zero Properties",
        "Use the Commutative Property (add in any order) and the Zero Property to fill in each blank.",
        key => grid(l1Items.map((it, idx) => {
          if (it.kind === "comm") {
            const rhs = it.pos === 0
              ? `${inp(key, it.b, { sm: true, size: 3 })} + ${it.a}`
              : `${it.b} + ${inp(key, it.a, { sm: true, size: 3 })}`;
            return qcell(idx + 1, "Order Property (Commutative):",
              `<div class="big-eq">${it.a} + ${it.b} = ${rhs}</div>`, true);
          }
          if (it.subKind === 0) {
            return qcell(idx + 1, "Zero Property of Addition:",
              `<div class="big-eq">${it.a} + 0 = ${inp(key, it.a, { sm: true, size: 3 })}</div>`, true);
          }
          if (it.subKind === 1) {
            return qcell(idx + 1, "Subtracting Zero:",
              `<div class="big-eq">${it.a} − 0 = ${inp(key, it.a, { sm: true, size: 3 })}</div>`, true);
          }
          return qcell(idx + 1, "Subtracting All:",
            `<div class="big-eq">${it.a} − ${inp(key, it.a, { sm: true, size: 3 })} = 0</div>`, true);
        }), 2),
        `7 + 5 = <b>5</b> + 7 &nbsp; · &nbsp; 14 + 0 = <b>14</b> &nbsp; · &nbsp; 9 − 9 = <b>0</b>`
      );

      // L2: 6 items — 3 make-10 3-addend grouping + 3 equivalent expression choices
      const l2Items = ctx.gen(6, (rng, i) => {
        if (i < 3) {
          const p = rng.int(1, 9), q = 10 - p;
          if (p === q) return null;
          const mid = rng.int(2, 9);
          return { id: `e1f_2_g_${p}_${mid}_${q}`, kind: "group", p, mid, q, ans: 10 + mid };
        }
        const a = rng.int(3, 10), b = rng.int(2, 10);
        if (a === b || a + b > 20) return null;
        const good = `${b} + ${a}`;
        const d1 = `${a} − ${b}`, d2 = `${a + 1} + ${b}`, d3 = `${b} + ${a > 2 ? a - 1 : a + 2}`;
        const opts = rng.shuffle([good, d1, d2, d3]);
        return { id: `e1f_2_ch_${a}_${b}`, kind: "eqch", a, b, opts, idx: opts.indexOf(good) };
      });
      l2Items.forEach((it, idx) => {
        if (it.kind === "group") {
          ctx.rec(2, idx + 1, `Group to make 10: ${it.p} + ${it.mid} + ${it.q}`, it.ans, `(${it.p} + ${it.q}) + ${it.mid} = 10 + ${it.mid} = ${it.ans}`);
        } else {
          ctx.rec(2, idx + 1, `Which has the same sum as ${it.a} + ${it.b}?`, it.opts[it.idx], "Commutative Property");
        }
      });

      const s2 = sheet(G, ctx, 2, "Properties of Addition & Subtraction", "Apply Properties for Fluency",
        "Group numbers that make 10, or choose the expression that equals the given sum.",
        key => grid(l2Items.map((it, idx) => {
          if (it.kind === "group") {
            return qcell(idx + 1, `Make 10 first: <b>${it.p} + ${it.mid} + ${it.q}</b>`,
              `<div class="qrow">10 + ${inp(key, it.mid, { sm: true, size: 3 })} = ${inp(key, it.ans, { sm: true, size: 3 })}</div>`, true);
          }
          return qcell(idx + 1, `Same sum as <b>${it.a} + ${it.b}</b>?`,
            choice(key, it.opts, it.idx), true);
        }), 2),
        `6 + 7 + 4 → (6 + 4) + 7 = 10 + 7 = <b>17</b>`
      );

      // L3: 6 items — Identify property, True/False (including non-commutativity of subtraction), and balance
      const l3Items = ctx.gen(6, (rng, i) => {
        if (i < 2) {
          const isComm = i === 0;
          if (isComm) {
            const a = rng.int(3, 10), b = rng.int(2, 10);
            if (a === b || a + b > 20) return null;
            return {
              id: `e1f_3_id_c_${a}_${b}`, kind: "id", eq: `${a} + ${b} = ${b} + ${a}`,
              opts: ["Commutative Property", "Zero Property", "Make-10 Grouping"], idx: 0
            };
          }
          const a = rng.int(5, 19);
          const eq = rng.pick([`${a} + 0 = ${a}`, `0 + ${a} = ${a}`, `${a} − 0 = ${a}`]);
          return {
            id: `e1f_3_id_z_${eq}`, kind: "id", eq,
            opts: ["Commutative Property", "Zero Property", "Make-10 Grouping"], idx: 1
          };
        }
        if (i < 4) {
          const isTrue = i === 2;
          if (isTrue) {
            const a = rng.int(3, 10), b = rng.int(2, 9);
            if (a === b || a + b > 20) return null;
            return { id: `e1f_3_tf_t_${a}_${b}`, kind: "tf", stmt: `${a} + ${b} = ${b} + ${a}`, idx: 0, ansText: "True" };
          }
          const a = rng.int(8, 18), b = rng.int(2, a - 2);
          return { id: `e1f_3_tf_f_${a}_${b}`, kind: "tf", stmt: `${a} − ${b} = ${b} − ${a}`, idx: 1, ansText: "False" };
        }
        // Missing number using zero or commutative property
        if (i === 4) {
          const a = rng.int(4, 18);
          return { id: `e1f_3_m0_${a}`, kind: "miss", prompt: `0 + ${a} = ${a} −`, ans: 0, eqText: `0 + ${a} = ${a} − ___` };
        }
        const p = rng.int(2, 8), q = 10 - p, m = rng.int(3, 9);
        if (p === q || m === p || m === q) return null;
        return { id: `e1f_3_mg_${p}_${m}_${q}`, kind: "miss3", p, m, q, ans: m };
      });
      l3Items.forEach((it, idx) => {
        if (it.kind === "id") ctx.rec(3, idx + 1, `Name the property: ${it.eq}`, it.opts[it.idx]);
        else if (it.kind === "tf") ctx.rec(3, idx + 1, `True or False: ${it.stmt}`, it.ansText, it.idx === 1 ? "Order matters in subtraction" : "Addition can be done in any order");
        else if (it.kind === "miss") ctx.rec(3, idx + 1, it.eqText, it.ans, "Zero Property");
        else ctx.rec(3, idx + 1, `${it.p} + ${it.m} + ${it.q} = (${it.p} + ${it.q}) + ___`, it.ans, "Group to make 10");
      });

      const s3 = sheet(G, ctx, 3, "Properties of Addition & Subtraction", "Property Reasoning & True/False",
        "Identify properties, test whether order works for addition and subtraction, and complete each equation.",
        key => grid(l3Items.map((it, idx) => {
          if (it.kind === "id") {
            return qcell(idx + 1, `Which property? <b>${it.eq}</b>`, choice(key, it.opts, it.idx), true);
          }
          if (it.kind === "tf") {
            return qcell(idx + 1, `True or False? <span class="big-eq">${it.stmt}</span>`,
              choice(key, ["True", "False"], it.idx), true);
          }
          if (it.kind === "miss") {
            return qcell(idx + 1, "Complete using the Zero Property:",
              `<div class="big-eq">${it.prompt} ${inp(key, it.ans, { sm: true, size: 3 })}</div>`, true);
          }
          return qcell(idx + 1, "Complete the grouping:",
            `<div class="qrow"><b>${it.p} + ${it.m} + ${it.q} = (${it.p} + ${it.q}) +</b> ${inp(key, it.ans, { sm: true, size: 3 })}</div>`, true);
        }), 2),
        `Does 12 − 5 = 5 − 12? <b>False</b> (you cannot switch subtraction order!)`
      );

      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // ================================================================ 2.CE.1.g
  // Find the missing number in an equation within 20
  register({
    code: "2.CE.1.g",
    strand: "CE",
    title: "Missing Numbers in Equations",
    levels: ["Missing Addend Within 20", "Missing Number in Subtraction", "Balanced Equations & Stories"],
    build(ctx) {
      // L1: 6 items — missing addend with tenFrameSvg
      const l1Items = ctx.gen(6, (rng, i) => {
        const a = rng.int(3, 12), b = rng.int(2, 10);
        const c = a + b;
        if (c < 9 || c > 20) return null;
        const form = i % 3; // 0: a + ? = c, 1: ? + b = c, 2: c = a + ?
        return { id: `e1g_1_${form}_${a}_${b}`, form, a, b, c, known: form === 1 ? b : a, ans: form === 1 ? a : b };
      });
      l1Items.forEach((it, idx) => {
        const q = it.form === 0 ? `${it.a} + ___ = ${it.c}` : it.form === 1 ? `___ + ${it.b} = ${it.c}` : `${it.c} = ${it.a} + ___`;
        ctx.rec(1, idx + 1, q, it.ans);
      });

      const s1 = sheet(G, ctx, 1, "Missing Numbers in Equations", "Missing Addend Within 20",
        "Use the ten-frame showing the known part to count on and find the missing addend.",
        key => grid(l1Items.map((it, idx) => {
          const eq = it.form === 0
            ? `${it.a} + ${inp(key, it.ans, { sm: true, size: 3 })} = ${it.c}`
            : it.form === 1
              ? `${inp(key, it.ans, { sm: true, size: 3 })} + ${it.b} = ${it.c}`
              : `${it.c} = ${it.a} + ${inp(key, it.ans, { sm: true, size: 3 })}`;
          return qcell(idx + 1, `Total is <b>${it.c}</b>. Find the missing part:`,
            `${tenFrameSvg(it.known, { frames: 2, cell: 16 })}<div class="big-eq">${eq}</div>`, true);
        }), 2),
        `8 + <b>5</b> = 13 &nbsp; (count on from 8 to 13)`
      );

      // L2: 6 items — missing subtrahend or minuend with numberLineSvg
      const l2Items = ctx.gen(6, (rng, i) => {
        const form = i % 3; // 0: a - ? = c, 1: ? - b = c, 2: c = a - ?
        const b = rng.int(2, 10), c = rng.int(2, 10);
        const a = b + c;
        if (a < 9 || a > 20) return null;
        return { id: `e1g_2_${form}_${a}_${b}`, form, a, b, c, ans: form === 1 ? a : b };
      });
      l2Items.forEach((it, idx) => {
        const q = it.form === 0 ? `${it.a} − ___ = ${it.c}` : it.form === 1 ? `___ − ${it.b} = ${it.c}` : `${it.c} = ${it.a} − ___`;
        ctx.rec(2, idx + 1, q, it.ans);
      });

      const s2 = sheet(G, ctx, 2, "Missing Numbers in Equations", "Missing Number in Subtraction",
        "Use the number line or related addition to find each missing number within 20.",
        key => grid(l2Items.map((it, idx) => {
          const marks = it.form === 1
            ? [{ v: it.c, label: String(it.c), color: "#15803d" }]
            : [{ v: it.a, label: String(it.a), color: "#1d4ed8" }, { v: it.c, label: String(it.c), color: "#15803d" }];
          const nl = numberLineSvg({ min: 0, max: 20, step: 1, labelStep: 2, w: 240, h: 42, marks });
          const eq = it.form === 0
            ? `${it.a} − ${inp(key, it.ans, { sm: true, size: 3 })} = ${it.c}`
            : it.form === 1
              ? `${inp(key, it.ans, { sm: true, size: 3 })} − ${it.b} = ${it.c}`
              : `${it.c} = ${it.a} − ${inp(key, it.ans, { sm: true, size: 3 })}`;
          return qcell(idx + 1, "Find the missing number:",
            `${nl}<div class="big-eq">${eq}</div>`, true);
        }), 2),
        `14 − <b>6</b> = 8 &nbsp; · &nbsp; <b>15</b> − 7 = 8`
      );

      // L3: 6 items — 2 balance scale equations, 2 mixed equations, 2 mini story equations
      const l3Items = ctx.gen(6, (rng, i) => {
        if (i < 2) {
          const total = rng.int(10, 19);
          const a = rng.int(2, total - 2), b = total - a;
          const c = rng.int(2, total - 2);
          if (c === a || c === b) return null;
          const ans = total - c;
          return { id: `e1g_3_bal_${a}_${b}_${c}`, kind: "bal", a, b, c, ans, total };
        }
        if (i < 4) {
          const b = rng.int(3, 9), c = rng.int(4, 11);
          const a = b + c;
          if (a > 20) return null;
          if (i === 2) return { id: `e1g_3_eqm_${a}_${b}`, kind: "subm", a, b, c, ans: a };
          return { id: `e1g_3_eqs_${a}_${b}`, kind: "subs", a, b, c, ans: b };
        }
        const [name] = pickNames(rng, 1);
        const obj = rng.pick(CE_OBJECTS);
        const total = rng.int(12, 20), part = rng.int(3, total - 3);
        const ans = total - part;
        if (i === 4) {
          return {
            id: `e1g_3_st1_${total}_${part}_${obj}`, kind: "story",
            prompt: `${name} had ${part} ${obj} and got some more. Now ${name} has ${total}.`,
            eqL: `${part} +`, eqR: `= ${total}`, ans
          };
        }
        return {
          id: `e1g_3_st2_${total}_${part}_${obj}`, kind: "story",
          prompt: `${name} had ${total} ${obj}, gave some away, and has ${part} left.`,
          eqL: `${total} −`, eqR: `= ${part}`, ans
        };
      });
      l3Items.forEach((it, idx) => {
        if (it.kind === "bal") ctx.rec(3, idx + 1, `Balance: ${it.a} + ${it.b} = ${it.c} + ___`, it.ans, `Both sides = ${it.total}`);
        else if (it.kind === "subm") ctx.rec(3, idx + 1, `___ − ${it.b} = ${it.c}`, it.ans);
        else if (it.kind === "subs") ctx.rec(3, idx + 1, `${it.a} − ___ = ${it.c}`, it.ans);
        else ctx.rec(3, idx + 1, `${it.prompt} (${it.eqL} ___ ${it.eqR})`, it.ans);
      });

      const s3 = sheet(G, ctx, 3, "Missing Numbers in Equations", "Balanced Equations & Stories",
        "Find the missing number that makes each equation or story true.",
        key => grid(l3Items.map((it, idx) => {
          if (it.kind === "bal") {
            return qcell(idx + 1, "Balance both sides:",
              `${balanceScaleSvg(`${it.a} + ${it.b}`, `${it.c} + ?`)}` +
              `<div class="qrow"><b>${it.a} + ${it.b} = ${it.c} +</b> ${inp(key, it.ans, { sm: true, size: 3 })}</div>`, true);
          }
          if (it.kind === "subm") {
            return qcell(idx + 1, "Find the starting number:",
              `<div class="big-eq">${inp(key, it.ans, { sm: true, size: 3 })} − ${it.b} = ${it.c}</div>`, true);
          }
          if (it.kind === "subs") {
            return qcell(idx + 1, "Find the missing number:",
              `<div class="big-eq">${it.a} − ${inp(key, it.ans, { sm: true, size: 3 })} = ${it.c}</div>`, true);
          }
          return qcell(idx + 1, it.prompt,
            `<div class="big-eq">${it.eqL} ${inp(key, it.ans, { sm: true, size: 3 })} ${it.eqR}</div>`, true);
        }), 2),
        `8 + 6 = 9 + <b>5</b> &nbsp; (both sides equal 14)`
      );

      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // ================================================================ 2.CE.1.h
  // Write related addition and subtraction fact families within 20
  register({
    code: "2.CE.1.h",
    strand: "CE",
    title: "Related Fact Families Within 20",
    levels: ["Complete the Fact Family", "Build All 4 Related Facts", "Fact Family Match & Reasoning"],
    build(ctx) {
      // Helper to generate distinct (a, b, c) triples with a < b and a + b = c <= 20
      const makeTriple = (rng, tag) => {
        const a = rng.int(2, 9), b = rng.int(a + 1, Math.min(15, 20 - a));
        const c = a + b;
        if (c < 7 || c > 20) return null;
        return { id: `${tag}_${a}_${b}_${c}`, a, b, c };
      };

      // L1: 4 items — 2 facts given, complete the other 2
      const l1Items = ctx.gen(4, rng => makeTriple(rng, "e1h_1"));
      l1Items.forEach((it, idx) => {
        ctx.rec(1, idx + 1, `Fact family (${it.a}, ${it.b}, ${it.c})`,
          `${it.b} + ${it.a} = ${it.c}; ${it.c} − ${it.b} = ${it.a}`,
          `Given ${it.a} + ${it.b} = ${it.c} and ${it.c} − ${it.a} = ${it.b}`);
      });

      const s1 = sheet(G, ctx, 1, "Related Fact Families Within 20", "Complete the Fact Family",
        "Use the three numbers in each triangle to complete the two missing related facts.",
        key => grid(l1Items.map((it, idx) => qcell(idx + 1,
          `Family: <b>${it.a}, ${it.b}, ${it.c}</b>`,
          `<div class="qrow">${factTriangleSvg(it.a, it.b, it.c)}` +
          `<div style="display:flex;flex-direction:column;gap:4px;font-size:12.5pt">` +
          `<div>${it.a} + ${it.b} = ${it.c}</div>` +
          `<div>${it.b} + ${inp(key, it.a, { sm: true, size: 3 })} = ${inp(key, it.c, { sm: true, size: 3 })}</div>` +
          `<div>${it.c} − ${it.a} = ${it.b}</div>` +
          `<div>${it.c} − ${inp(key, it.b, { sm: true, size: 3 })} = ${inp(key, it.a, { sm: true, size: 3 })}</div>` +
          `</div></div>`, true)), 2),
        `Family (5, 8, 13): 5 + 8 = 13, <b>8 + 5 = 13</b>, 13 − 5 = 8, <b>13 − 8 = 5</b>`
      );

      // L2: 4 items — build all 4 related facts from triangle (first number anchored for clean auto-grading)
      const l2Items = ctx.gen(4, rng => makeTriple(rng, "e1h_2"));
      l2Items.forEach((it, idx) => {
        ctx.rec(2, idx + 1, `Write all 4 facts for (${it.a}, ${it.b}, ${it.c})`,
          `${it.a}+${it.b}=${it.c}, ${it.b}+${it.a}=${it.c}, ${it.c}−${it.a}=${it.b}, ${it.c}−${it.b}=${it.a}`);
      });

      const s2 = sheet(G, ctx, 2, "Related Fact Families Within 20", "Build All 4 Related Facts",
        "Use the fact triangle to complete all four addition and subtraction facts in each family.",
        key => grid(l2Items.map((it, idx) => qcell(idx + 1,
          `Numbers: <b>${it.a}, ${it.b}, ${it.c}</b>`,
          `<div class="qrow">${factTriangleSvg(it.a, it.b, it.c)}` +
          `<div style="display:flex;flex-direction:column;gap:4px;font-size:12pt">` +
          `<div>${it.a} + ${inp(key, it.b, { sm: true, size: 2 })} = ${inp(key, it.c, { sm: true, size: 2 })}</div>` +
          `<div>${it.b} + ${inp(key, it.a, { sm: true, size: 2 })} = ${inp(key, it.c, { sm: true, size: 2 })}</div>` +
          `<div>${it.c} − ${inp(key, it.a, { sm: true, size: 2 })} = ${inp(key, it.b, { sm: true, size: 2 })}</div>` +
          `<div>${it.c} − ${inp(key, it.b, { sm: true, size: 2 })} = ${inp(key, it.a, { sm: true, size: 2 })}</div>` +
          `</div></div>`, true)), 2),
        `(4, 9, 13) → <b>4 + 9 = 13, 9 + 4 = 13, 13 − 4 = 9, 13 − 9 = 4</b>`
      );

      // L3: Part A (3 choice reasoning items) + Part B (match 4 addition facts to related subtraction facts)
      const l3Choices = ctx.gen(3, (rng, i) => {
        const t = makeTriple(rng, `e1h_3c_${i}`);
        if (!t) return null;
        const { a, b, c } = t;
        if (i < 2) {
          // Which subtraction fact is in the same family as a + b = c?
          const good = `${c} − ${a} = ${b}`;
          const d1 = `${b} − ${a} = ${b - a}`;
          const d2 = `${c} − ${a + 1} = ${b - 1}`;
          const d3 = `${c - 1} − ${a} = ${b - 1}`;
          if (a + 1 === b) return null;
          const set = new Set([good, d1, d2, d3]);
          if (set.size < 4) return null;
          const opts = rng.shuffle([...set]);
          return {
            id: `e1h_3c_in_${a}_${b}`, prompt: `Which fact is in the same family as <b>${a} + ${b} = ${c}</b>?`,
            opts, idx: opts.indexOf(good)
          };
        }
        // Which fact does NOT belong? (Use a true fact outside the family: b - a = b - a)
        const f1 = `${a} + ${b} = ${c}`, f2 = `${b} + ${a} = ${c}`, f3 = `${c} − ${b} = ${a}`;
        const odd = `${b} − ${a} = ${b - a}`;
        const set = new Set([f1, f2, f3, odd]);
        if (set.size < 4) return null;
        const opts = rng.shuffle([...set]);
        return {
          id: `e1h_3c_out_${a}_${b}`, prompt: `Which fact does <b>NOT</b> belong in the (${a}, ${b}, ${c}) family?`,
          opts, idx: opts.indexOf(odd)
        };
      });

      const l3MatchTriples = ctx.gen(4, (rng) => makeTriple(rng, "e1h_3m"));
      const mPairs = l3MatchTriples.map((t, i) => {
        const sub = i % 2 === 0 ? `${t.c} − ${t.a} = ${t.b}` : `${t.c} − ${t.b} = ${t.a}`;
        return {
          l: `<b>${t.a} + ${t.b} = ${t.c}</b>`,
          r: `<b>${sub}</b>`,
          plain: `${t.a}+${t.b}=${t.c} ↔ ${sub}`
        };
      });
      const mData = buildMatchData(ctx.rng, mPairs);

      l3Choices.forEach((it, idx) => ctx.rec(3, idx + 1, it.prompt.replace(/<[^>]+>/g, ""), it.opts[it.idx]));
      mPairs.forEach((p, idx) => ctx.rec(3, idx + 4, `Match related fact for ${p.l.replace(/<[^>]+>/g, "")}`, mData.keyLines[idx]));

      const s3 = sheet(G, ctx, 3, "Related Fact Families Within 20", "Fact Family Match & Odd Fact Out",
        "Answer the reasoning questions in Part A, then connect each addition fact to its related subtraction fact in Part B.",
        key =>
          `<div class="part">Part A <span class="pd">Choose the Best Answer</span></div>` +
          vlist(l3Choices.map((it, idx) =>
            `<div class="qhead"><span class="qn">${idx + 1})</span><span>${it.prompt}</span></div>` +
            choice(key, it.opts, it.idx)
          )) +
          `<div class="part">Part B <span class="pd">Match Related Addition & Subtraction Facts</span></div>` +
          match(key, mData.leftHtml, mData.rightHtml, mData.perm),
        `6 + 9 = 15 is related to <b>15 − 6 = 9</b>`
      );

      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // ================================================================ 2.CE.1.i
  // Understand and use the not-equal symbol (≠)
  register({
    code: "2.CE.1.i",
    strand: "CE",
    title: "Understanding Not Equal (≠)",
    levels: ["Equal or Not Equal?", "Spot Expressions That Are ≠", "Make True ≠ Statements"],
    build(ctx) {
      // L1: 6 items — compare expression to number with cmp(key, sym, "=,≠"), emphasize ≠ (4 ≠, 2 =)
      const l1Syms = ctx.rng.shuffle(["≠", "≠", "≠", "≠", "=", "="]);
      const l1Items = ctx.gen(6, (rng, i) => {
        const sym = l1Syms[i];
        const val = rng.int(7, 18);
        const e = makeExprVal(rng, val, i % 2 === 1);
        const rhs = sym === "=" ? val : val + rng.pick([-3, -2, -1, 1, 2, 3]);
        if (rhs < 1 || rhs > 20) return null;
        return { id: `e1i_1_${e.text}_${rhs}`, expr: e.text, val, rhs, sym };
      });
      l1Items.forEach((it, idx) => ctx.rec(1, idx + 1, `${it.expr} ○ ${it.rhs}`, it.sym, `${it.expr} = ${it.val}`));

      const s1 = sheet(G, ctx, 1, "Understanding Not Equal (≠)", "Equal (=) or Not Equal (≠)?",
        "Click each circle to choose <b>=</b> (same value) or <b>≠</b> (different values).",
        key => grid(l1Items.map((it, idx) => qcell(idx + 1, "Compare the value:",
          `<div class="big-eq qrow">${it.expr} &nbsp; ${cmp(key, it.sym, "=,≠")} &nbsp; ${it.rhs}</div>`, true)), 2),
        `7 + 5 = 12, and 12 is not 14 → 7 + 5 <b>≠</b> 14`
      );

      // L2: 6 items — 4 expression-vs-expression with cmp(key, sym, "=,≠") + 2 choice "Which is NOT equal to N?"
      const l2Syms = ctx.rng.shuffle(["≠", "≠", "≠", "="]);
      const l2Items = ctx.gen(6, (rng, i) => {
        if (i < 4) {
          const sym = l2Syms[i];
          const v1 = rng.int(7, 17);
          const v2 = sym === "=" ? v1 : v1 + rng.pick([-3, -2, -1, 1, 2, 3]);
          if (v2 < 3 || v2 > 19) return null;
          const e1 = makeExprVal(rng, v1, i % 2 === 0);
          const e2 = makeExprVal(rng, v2, i % 2 === 1);
          if (e1.text === e2.text) return null;
          return { id: `e1i_2_cmp_${e1.text}_${e2.text}`, kind: "cmp", e1, e2, sym };
        }
        // Pick the expression that is NOT equal to target
        const target = rng.int(9, 16);
        const eqSet = new Set();
        let tries = 0;
        while (eqSet.size < 3 && tries++ < 80) {
          const e = makeExprVal(rng, target, tries % 2 === 0);
          eqSet.add(e.text);
        }
        if (eqSet.size < 3) return null;
        const badVal = target + rng.pick([-2, -1, 1, 2]);
        const badE = makeExprVal(rng, badVal, i === 5);
        const opts = rng.shuffle([...eqSet, badE.text]);
        return {
          id: `e1i_2_ch_${target}_${badE.text}`, kind: "notEq", target,
          opts, idx: opts.indexOf(badE.text), badVal
        };
      });
      l2Items.forEach((it, idx) => {
        if (it.kind === "cmp") ctx.rec(2, idx + 1, `${it.e1.text} ○ ${it.e2.text}`, it.sym, `${it.e1.val} ${it.sym} ${it.e2.val}`);
        else ctx.rec(2, idx + 1, `Which expression is NOT equal (≠) to ${it.target}?`, it.opts[it.idx], `Equals ${it.badVal}`);
      });

      const s2 = sheet(G, ctx, 2, "Understanding Not Equal (≠)", "Spot Expressions That Are ≠",
        "Choose = or ≠ for each pair, or select the expression that is NOT equal to the target number.",
        key => grid(l2Items.map((it, idx) => {
          if (it.kind === "cmp") {
            return qcell(idx + 1, "Choose = or ≠:",
              `<div class="big-eq qrow">${it.e1.text} ${cmp(key, it.sym, "=,≠")} ${it.e2.text}</div>`, true);
          }
          return qcell(idx + 1, `Which expression is <b>≠ ${it.target}</b>?`,
            choice(key, it.opts, it.idx), true);
        }), 2),
        `8 + 6 = 14 and 9 + 4 = 13 → 8 + 6 <b>≠</b> 9 + 4`
      );

      // L3: 5 items in vlist — balance scale + cmp, make true ≠ statement, and identify true statement
      const l3Items = ctx.gen(5, (rng, i) => {
        if (i < 2) {
          const sym = i === 0 ? "≠" : "=";
          const v1 = rng.int(8, 17);
          const v2 = sym === "=" ? v1 : v1 + rng.pick([-2, -1, 1, 2]);
          const e1 = makeExprVal(rng, v1, i === 1);
          const e2 = makeExprVal(rng, v2, i === 0);
          if (e1.text === e2.text) return null;
          return { id: `e1i_3_sc_${e1.text}_${e2.text}`, kind: "scale", e1, e2, sym };
        }
        if (i < 4) {
          // Make "target ≠ ____" true (3 choices equal target, 1 does not)
          const target = rng.int(10, 17);
          const eLeft = makeExprVal(rng, target, i === 3);
          const eqSet = new Set();
          let tries = 0;
          while (eqSet.size < 3 && tries++ < 80) {
            const e = makeExprVal(rng, target, tries % 2 === 1);
            if (e.text !== eLeft.text) eqSet.add(e.text);
          }
          if (eqSet.size < 3) return null;
          const diffVal = target + rng.pick([-3, -2, -1, 1, 2]);
          const goodE = makeExprVal(rng, diffVal, i === 2);
          const opts = rng.shuffle([...eqSet, goodE.text]);
          return {
            id: `e1i_3_mk_${eLeft.text}_${goodE.text}`, kind: "makeNeq",
            eLeft, opts, idx: opts.indexOf(goodE.text), diffVal
          };
        }
        // Which statement is TRUE?
        const v1 = rng.int(9, 16);
        const e1a = makeExprVal(rng, v1, false), e1b = makeExprVal(rng, v1 + 1, false);
        const trueStmt = `${e1a.text} ≠ ${e1b.text}`;
        const v2 = rng.int(8, 15);
        const f1 = `${makeExprVal(rng, v2, false).text} ≠ ${v2}`;
        const f2 = `${makeExprVal(rng, v2, true).text} = ${v2 + 2}`;
        const f3 = `${makeExprVal(rng, v1, false).text} = ${v1 - 1}`;
        const set = new Set([trueStmt, f1, f2, f3]);
        if (set.size < 4) return null;
        const opts = rng.shuffle([...set]);
        return { id: `e1i_3_tr_${trueStmt}_${v2}`, kind: "trueStmt", opts, idx: opts.indexOf(trueStmt) };
      });
      l3Items.forEach((it, idx) => {
        if (it.kind === "scale") ctx.rec(3, idx + 1, `Scale: ${it.e1.text} ○ ${it.e2.text}`, `${it.sym} (${it.e1.val} ${it.sym} ${it.e2.val})`);
        else if (it.kind === "makeNeq") ctx.rec(3, idx + 1, `Make true: ${it.eLeft.text} ≠ ___`, it.opts[it.idx], `${it.eLeft.val} ≠ ${it.diffVal}`);
        else ctx.rec(3, idx + 1, "Which statement is TRUE?", it.opts[it.idx]);
      });

      const s3 = sheet(G, ctx, 3, "Understanding Not Equal (≠)", "Make True ≠ Statements",
        "Evaluate both sides carefully to decide = or ≠ and build true not-equal statements.",
        key => vlist(l3Items.map((it, idx) => {
          if (it.kind === "scale") {
            return `<div class="qhead"><span class="qn">${idx + 1})</span><span>Evaluate each side and choose = or ≠:</span></div>` +
              `<div class="qrow">${balanceScaleSvg(it.e1.text, it.e2.text)} &nbsp; ` +
              `<span class="small">Left =</span> ${inp(key, it.e1.val, { sm: true, size: 3 })} &nbsp; ${cmp(key, it.sym, "=,≠")} &nbsp; <span class="small">Right =</span> ${inp(key, it.e2.val, { sm: true, size: 3 })}</div>`;
          }
          if (it.kind === "makeNeq") {
            return `<div class="qhead"><span class="qn">${idx + 1})</span><span>Choose the expression that makes <b>${it.eLeft.text} ≠ ___</b> TRUE:</span></div>` +
              choice(key, it.opts, it.idx);
          }
          return `<div class="qhead"><span class="qn">${idx + 1})</span><span>Which number sentence is <b>TRUE</b>?</span></div>` +
            choice(key, it.opts, it.idx);
        })),
        `9 + 5 = 14 and 8 + 7 = 15 → <b>9 + 5 ≠ 8 + 7</b> is TRUE`
      );

      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // ================================================================ 2.CE.1.j
  // Compare expressions using = and ≠
  register({
    code: "2.CE.1.j",
    strand: "CE",
    title: "Comparing Expressions with = and ≠",
    levels: ["Balance Scales (= and ≠)", "Evaluate & Compare Expressions", "Balance & Challenge Comparisons"],
    build(ctx) {
      // L1: 6 items — balanceScaleSvg + cmp(key, sym, "=,≠")
      const l1Syms = ctx.rng.shuffle(["=", "=", "=", "≠", "≠", "≠"]);
      const l1Items = ctx.gen(6, (rng, i) => {
        const sym = l1Syms[i];
        const v1 = rng.int(6, 17);
        const v2 = sym === "=" ? v1 : v1 + rng.pick([-3, -2, -1, 1, 2, 3]);
        if (v2 < 3 || v2 > 19) return null;
        const e1 = makeExprVal(rng, v1, i >= 3);
        const e2 = makeExprVal(rng, v2, i >= 4);
        if (e1.text === e2.text) return null;
        return { id: `e1j_1_${e1.text}_${e2.text}`, e1, e2, sym };
      });
      l1Items.forEach((it, idx) => ctx.rec(1, idx + 1, `${it.e1.text} ○ ${it.e2.text}`, it.sym, `${it.e1.val} ${it.sym} ${it.e2.val}`));

      const s1 = sheet(G, ctx, 1, "Comparing Expressions with = and ≠", "Balance Scales (= and ≠)",
        "Check both pans of each balance scale. Click the circle to choose <b>=</b> (balanced) or <b>≠</b> (not balanced).",
        key => grid(l1Items.map((it, idx) => qcell(idx + 1, "Equal or Not Equal?",
          `${balanceScaleSvg(it.e1.text, it.e2.text)}` +
          `<div class="qrow"><b>${it.e1.text}</b> ${cmp(key, it.sym, "=,≠")} <b>${it.e2.text}</b></div>`, true)), 2),
        `6 + 7 = 13 and 9 + 4 = 13 → <b>=</b>`
      );

      // L2: 6 items — evaluate left & right + cmp(key, sym, "=,≠") (mix + vs +, - vs -, + vs -)
      const l2Syms = ctx.rng.shuffle(["=", "=", "=", "≠", "≠", "≠"]);
      const l2Items = ctx.gen(6, (rng, i) => {
        const sym = l2Syms[i];
        const v1 = rng.int(6, 16);
        const v2 = sym === "=" ? v1 : v1 + rng.pick([-2, -1, 1, 2]);
        if (v2 < 3 || v2 > 18) return null;
        const e1 = makeExprVal(rng, v1, i % 2 === 1);
        const e2 = makeExprVal(rng, v2, i % 2 === 0);
        if (e1.text === e2.text) return null;
        return { id: `e1j_2_${e1.text}_${e2.text}`, e1, e2, sym };
      });
      l2Items.forEach((it, idx) => ctx.rec(2, idx + 1, `${it.e1.text} ○ ${it.e2.text}`,
        `${it.sym} (${it.e1.val} ${it.sym} ${it.e2.val})`));

      const s2 = sheet(G, ctx, 2, "Comparing Expressions with = and ≠", "Evaluate & Compare Expressions",
        "Find the value of each side, then click the circle to choose <b>=</b> or <b>≠</b>.",
        key => grid(l2Items.map((it, idx) => qcell(idx + 1, "Find both values, then compare:",
          `<div class="big-eq qrow">${it.e1.text} &nbsp; ${cmp(key, it.sym, "=,≠")} &nbsp; ${it.e2.text}</div>` +
          `<div class="qrow small">Left = ${inp(key, it.e1.val, { sm: true, size: 3 })} &nbsp;&nbsp; Right = ${inp(key, it.e2.val, { sm: true, size: 3 })}</div>`,
          true)), 2),
        `17 − 5 = 12 and 6 + 6 = 12 → 17 − 5 <b>=</b> 6 + 6`
      );

      // L3: 6 items — 3 balance scale missing numbers + 3 multi-term / tens comparisons with cmp
      const l3Items = ctx.gen(6, (rng, i) => {
        if (i < 3) {
          const val = rng.int(9, 18);
          const e1 = makeExprVal(rng, val, i === 2);
          if (i < 2) {
            const c = rng.int(2, val - 2);
            const ans = val - c;
            if (c === e1.a || c === e1.b) return null;
            return { id: `e1j_3_b1_${e1.text}_${c}`, kind: "balAdd", e1, c, ans, val };
          }
          const c = rng.int(val + 2, 20);
          const ans = c - val;
          return { id: `e1j_3_b2_${e1.text}_${c}`, kind: "balSub", e1, c, ans, val };
        }
        const sym = i === 4 ? "≠" : "=";
        if (i === 3) {
          // 3 addends vs 2 addends within 20
          const a = rng.int(2, 6), b = rng.int(2, 6), c = rng.int(2, 6);
          const sum = a + b + c;
          if (sum > 20) return null;
          const e2 = makeExprVal(rng, sum, false);
          return { id: `e1j_3_3a_${a}_${b}_${c}_${e2.text}`, kind: "cmp", lTxt: `${a} + ${b} + ${c}`, rTxt: e2.text, v1: sum, v2: sum, sym: "=" };
        }
        // Multiples of 10 within 100
        const t1 = rng.int(2, 6) * 10, t2 = rng.int(1, 3) * 10;
        const v1 = t1 + t2;
        if (v1 > 90) return null;
        const v2 = sym === "=" ? v1 : v1 + rng.pick([-10, 10]);
        if (v2 < 20 || v2 > 90) return null;
        const rBig = v2 + rng.int(1, Math.min(3, (100 - v2) / 10)) * 10;
        if (rBig > 100) return null;
        const rSub = rBig - v2;
        return { id: `e1j_3_ten_${t1}_${t2}_${rBig}_${rSub}`, kind: "cmp", lTxt: `${t1} + ${t2}`, rTxt: `${rBig} − ${rSub}`, v1, v2, sym };
      });
      l3Items.forEach((it, idx) => {
        if (it.kind === "balAdd") ctx.rec(3, idx + 1, `Balance: ${it.e1.text} = ${it.c} + ___`, it.ans, `Both = ${it.val}`);
        else if (it.kind === "balSub") ctx.rec(3, idx + 1, `Balance: ${it.e1.text} = ${it.c} − ___`, it.ans, `Both = ${it.val}`);
        else ctx.rec(3, idx + 1, `${it.lTxt} ○ ${it.rTxt}`, it.sym, `${it.v1} ${it.sym} ${it.v2}`);
      });

      const s3 = sheet(G, ctx, 3, "Comparing Expressions with = and ≠", "Balance & Challenge Comparisons",
        "Find the missing number to balance each scale, or compare the expressions using = or ≠.",
        key => grid(l3Items.map((it, idx) => {
          if (it.kind === "balAdd") {
            return qcell(idx + 1, "Make the scale equal (=):",
              `${balanceScaleSvg(it.e1.text, `${it.c} + ?`)}` +
              `<div class="qrow"><b>${it.e1.text} = ${it.c} +</b> ${inp(key, it.ans, { sm: true, size: 3 })}</div>`, true);
          }
          if (it.kind === "balSub") {
            return qcell(idx + 1, "Make the scale equal (=):",
              `${balanceScaleSvg(it.e1.text, `${it.c} − ?`)}` +
              `<div class="qrow"><b>${it.e1.text} = ${it.c} −</b> ${inp(key, it.ans, { sm: true, size: 3 })}</div>`, true);
          }
          return qcell(idx + 1, "Compare with = or ≠:",
            `<div class="big-eq qrow">${it.lTxt} ${cmp(key, it.sym, "=,≠")} ${it.rTxt}</div>`, true);
        }), 2),
        `30 + 20 = 70 − 20 (both equal 50) → <b>=</b>`
      );

      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // ================================================================ 2.CE.1 (Parent)
  // Comprehensive Computation & Estimation review covering 2.CE.1.a through 2.CE.1.j
  register({
    code: "2.CE.1",
    strand: "CE",
    title: "Addition & Subtraction Review",
    levels: ["Facts to 20 & Strategies", "2-Digit Computation & Estimation", "Mixed Mastery & Word Problems"],
    parent: [
      "2.CE.1.a", "2.CE.1.b", "2.CE.1.c", "2.CE.1.d", "2.CE.1.e",
      "2.CE.1.f", "2.CE.1.g", "2.CE.1.h", "2.CE.1.i", "2.CE.1.j"
    ],
    build(ctx) {
      // L1: 6 items reviewing 2.CE.1.d, e, f, g, h, i/j
      const l1 = ctx.gen(6, (rng, i) => {
        if (i === 0) {
          // 2.CE.1.d Make-a-ten with tenFrameSvg
          const a = rng.pick([8, 9]), b = rng.int(11 - a, 9);
          return { id: `ce1_1_d_${a}_${b}`, kind: "m10", a, b, rem: b - (10 - a), ans: a + b };
        }
        if (i === 1) {
          // 2.CE.1.e Subtraction fact within 20
          const a = rng.int(12, 19), b = rng.int(4, 9);
          if (a - b < 3 || a - b > 10) return null;
          return { id: `ce1_1_e_${a}_${b}`, kind: "fact", a, b, ans: a - b };
        }
        if (i === 2) {
          // 2.CE.1.f Property (commutative or zero)
          const a = rng.int(3, 10), b = rng.int(2, 9);
          if (a === b || a + b > 20) return null;
          return { id: `ce1_1_f_${a}_${b}`, kind: "prop", a, b };
        }
        if (i === 3) {
          // 2.CE.1.g Missing number
          const a = rng.int(4, 10), ans = rng.int(3, 9);
          if (a + ans > 20) return null;
          return { id: `ce1_1_g_${a}_${ans}`, kind: "miss", a, ans, c: a + ans };
        }
        if (i === 4) {
          // 2.CE.1.h Related fact
          const a = rng.int(3, 8), b = rng.int(a + 1, 10);
          if (a + b > 20) return null;
          return { id: `ce1_1_h_${a}_${b}`, kind: "fam", a, b, c: a + b };
        }
        // 2.CE.1.i/j Balance scale = or ≠
        const sym = rng.pick(["=", "≠"]);
        const v1 = rng.int(8, 16);
        const v2 = sym === "=" ? v1 : v1 + rng.pick([-2, -1, 1, 2]);
        const e1 = makeExprVal(rng, v1, false), e2 = makeExprVal(rng, v2, true);
        if (e1.text === e2.text) return null;
        return { id: `ce1_1_j_${e1.text}_${e2.text}`, kind: "cmp", e1, e2, sym };
      });
      l1.forEach((it, idx) => {
        if (it.kind === "m10") ctx.rec(1, idx + 1, `Make 10: ${it.a} + ${it.b}`, `${it.ans} (10 + ${it.rem})`);
        else if (it.kind === "fact") ctx.rec(1, idx + 1, `${it.a} − ${it.b}`, it.ans);
        else if (it.kind === "prop") ctx.rec(1, idx + 1, `${it.a} + ${it.b} = ___ + ${it.a}`, it.b, "Commutative Property");
        else if (it.kind === "miss") ctx.rec(1, idx + 1, `${it.a} + ___ = ${it.c}`, it.ans);
        else if (it.kind === "fam") ctx.rec(1, idx + 1, `Related subtraction for ${it.a} + ${it.b} = ${it.c}: ${it.c} − ${it.a} = ___`, it.b);
        else ctx.rec(1, idx + 1, `Compare: ${it.e1.text} ○ ${it.e2.text}`, it.sym, `${it.e1.val} ${it.sym} ${it.e2.val}`);
      });

      const s1 = sheet(G, ctx, 1, "Addition & Subtraction Review", "Facts to 20, Strategies & Equality",
        "Use strategies, properties, fact families, and = or ≠ to solve each problem.",
        key => grid(l1.map((it, idx) => {
          if (it.kind === "m10") {
            return qcell(idx + 1, `Make 10: <b>${it.a} + ${it.b}</b>`,
              `${tenFrameSvg(it.a, { frames: 2, cell: 16 })}` +
              `<div class="qrow">10 + ${inp(key, it.rem, { sm: true, size: 3 })} = ${inp(key, it.ans, { sm: true, size: 3 })}</div>`, true);
          }
          if (it.kind === "fact") {
            return qcell(idx + 1, "Subtraction Fact:",
              `<div class="big-eq">${it.a} − ${it.b} = ${inp(key, it.ans, { sm: true, size: 3 })}</div>`, true);
          }
          if (it.kind === "prop") {
            return qcell(idx + 1, "Commutative Property:",
              `<div class="big-eq">${it.a} + ${it.b} = ${inp(key, it.b, { sm: true, size: 3 })} + ${it.a}</div>`, true);
          }
          if (it.kind === "miss") {
            return qcell(idx + 1, "Find the Missing Number:",
              `<div class="big-eq">${it.a} + ${inp(key, it.ans, { sm: true, size: 3 })} = ${it.c}</div>`, true);
          }
          if (it.kind === "fam") {
            return qcell(idx + 1, `Related Fact for <b>${it.a} + ${it.b} = ${it.c}</b>:`,
              `<div class="big-eq">${it.c} − ${it.a} = ${inp(key, it.b, { sm: true, size: 3 })}</div>`, true);
          }
          return qcell(idx + 1, "Choose = or ≠:",
            `${balanceScaleSvg(it.e1.text, it.e2.text)}` +
            `<div class="qrow"><b>${it.e1.text}</b> ${cmp(key, it.sym, "=,≠")} <b>${it.e2.text}</b></div>`, true);
        }), 2),
        `8 + 5 = 10 + 3 = <b>13</b> &nbsp; · &nbsp; 9 + 4 <b>=</b> 15 − 2`
      );

      // L2: 6 items reviewing 2.CE.1.a, b, c, j
      const l2 = ctx.gen(6, (rng, i) => {
        if (i === 0) {
          // Estimate sum
          const a = rng.int(12, 58), b = rng.int(12, 48);
          if (a % 10 === 0 || b % 10 === 0) return null;
          const ra = roundTen(a), rb = roundTen(b);
          if (a + b > 100 || ra + rb > 100) return null;
          return { id: `ce1_2_ea_${a}_${b}`, kind: "est", op: "+", a, b, ra, rb, est: ra + rb };
        }
        if (i === 1) {
          // Estimate difference
          const a = rng.int(42, 89), b = rng.int(12, 39);
          if (a % 10 === 0 || b % 10 === 0) return null;
          const ra = roundTen(a), rb = roundTen(b);
          if (ra <= rb) return null;
          return { id: `ce1_2_es_${a}_${b}`, kind: "est", op: "−", a, b, ra, rb, est: ra - rb };
        }
        if (i === 2) {
          // 2-digit addition with regrouping
          const o1 = rng.int(3, 9), o2 = rng.int(10 - o1, 9);
          const t1 = rng.int(1, 6), t2 = rng.int(1, 8 - t1);
          const a = t1 * 10 + o1, b = t2 * 10 + o2;
          if (a + b > 100) return null;
          return { id: `ce1_2_ba_${a}_${b}`, kind: "vert", op: "+", a, b, ans: a + b };
        }
        if (i === 3) {
          // 2-digit subtraction with regrouping
          const o1 = rng.int(1, 7), o2 = rng.int(o1 + 1, 9);
          const t1 = rng.int(4, 9), t2 = rng.int(1, t1 - 2);
          const a = t1 * 10 + o1, b = t2 * 10 + o2;
          return { id: `ce1_2_bs_${a}_${b}`, kind: "vert", op: "−", a, b, ans: a - b };
        }
        if (i === 4) {
          // Single-step word problem
          const [n1, n2] = pickNames(rng, 2);
          const obj = rng.pick(CE_OBJECTS);
          const big = rng.int(38, 86), small = rng.int(14, big - 12);
          return {
            id: `ce1_2_wp_${big}_${small}_${obj}`, kind: "wp",
            text: `${n1} has ${big} ${obj}. ${n2} has ${small} ${obj}. How many more ${obj} does ${n1} have?`,
            ans: big - small, unit: obj
          };
        }
        // Compare expressions
        const sym = rng.pick(["=", "≠"]);
        const v1 = rng.int(7, 17);
        const v2 = sym === "=" ? v1 : v1 + rng.pick([-2, -1, 1, 2]);
        const e1 = makeExprVal(rng, v1, true), e2 = makeExprVal(rng, v2, false);
        if (e1.text === e2.text) return null;
        return { id: `ce1_2_cmp_${e1.text}_${e2.text}`, kind: "cmp", e1, e2, sym };
      });
      l2.forEach((it, idx) => {
        if (it.kind === "est") ctx.rec(2, idx + 1, `Estimate ${it.a} ${it.op} ${it.b}`, `${it.est}`, `${it.ra} ${it.op} ${it.rb} = ${it.est}`);
        else if (it.kind === "vert") ctx.rec(2, idx + 1, `${it.a} ${it.op} ${it.b}`, it.ans);
        else if (it.kind === "wp") ctx.rec(2, idx + 1, it.text, `${it.ans} ${it.unit}`);
        else ctx.rec(2, idx + 1, `Compare: ${it.e1.text} ○ ${it.e2.text}`, it.sym, `${it.e1.val} ${it.sym} ${it.e2.val}`);
      });

      const s2 = sheet(G, ctx, 2, "Addition & Subtraction Review", "2-Digit Computation, Estimation & Equality",
        "Estimate by rounding to the nearest ten, solve 2-digit problems, and compare expressions.",
        key => grid(l2.map((it, idx) => {
          if (it.kind === "est") {
            return qcell(idx + 1, `Estimate <b>${it.a} ${it.op} ${it.b}</b>:`,
              `<div class="qrow">${inp(key, it.ra, { sm: true, size: 3 })} ${it.op} ${inp(key, it.rb, { sm: true, size: 3 })} = ${inp(key, it.est, { sm: true, size: 4 })}</div>`, true);
          }
          if (it.kind === "vert") {
            return qcell(idx + 1, it.op === "+" ? "Add:" : "Subtract:",
              vertOp(it.a, it.op, it.b, key, it.ans), true);
          }
          if (it.kind === "wp") {
            return qcell(idx + 1, it.text,
              `<div class="qrow">Answer: ${inp(key, it.ans, { sm: true, size: 4 })} <span class="small">${it.unit}</span></div>`, false);
          }
          return qcell(idx + 1, "Choose = or ≠:",
            `<div class="big-eq qrow">${it.e1.text} ${cmp(key, it.sym, "=,≠")} ${it.e2.text}</div>`, true);
        }), 2),
        `48 + 27 → Estimate: 50 + 30 = <b>80</b> &nbsp; · &nbsp; Exact: <b>75</b>`
      );

      // L3: 5 items in vlist — comprehensive mastery across all 2.CE.1 skills
      const l3 = ctx.gen(5, (rng, i) => {
        const [n1, n2] = pickNames(rng, 2);
        const obj = rng.pick(CE_OBJECTS);
        if (i === 0) {
          // Two-step word problem (2.CE.1.c)
          const a = rng.int(26, 52), b = rng.int(14, 38);
          const s1 = a + b;
          if (s1 > 95) return null;
          const c = rng.int(13, s1 - 12);
          const ans = s1 - c;
          return {
            id: `ce1_3_2s_${a}_${b}_${c}_${obj}`, kind: "twoStep",
            prompt: `${n1} had ${a} ${obj} and bought ${b} more. Then ${n1} gave ${c} ${obj} to ${n2}. How many ${obj} does ${n1} have left?`,
            s1, ans, unit: obj
          };
        }
        if (i === 1) {
          // Estimation choice in context (2.CE.1.a)
          const a = rng.int(18, 54), b = rng.int(16, 44);
          if (a % 10 === 0 || b % 10 === 0 || a % 10 === 5 || b % 10 === 5) return null;
          const ra = roundTen(a), rb = roundTen(b), est = ra + rb;
          if (a + b > 100 || est > 100) return null;
          const ch = makeNumChoices(rng, est, 20, 100, 10, 4);
          return {
            id: `ce1_3_est_${a}_${b}_${obj}`, kind: "estCh",
            prompt: `A shelf holds ${a} fiction books and ${b} science books. Round to the nearest ten: about how many books are on the shelf?`,
            ch, est, note: `${ra} + ${rb} = ${est}`
          };
        }
        if (i === 2) {
          // Subtract from a ten (2.CE.1.b)
          const a = rng.int(5, 10) * 10;
          const b = rng.int(14, a - 16);
          if (b % 10 === 0) return null;
          return { id: `ce1_3_sub0_${a}_${b}`, kind: "sub0", a, b, ans: a - b };
        }
        if (i === 3) {
          // Balance scale missing number (2.CE.1.g / 2.CE.1.j)
          const total = rng.int(11, 19);
          const a = rng.int(3, total - 3), b = total - a;
          const c = rng.int(2, total - 2);
          if (c === a || c === b) return null;
          return { id: `ce1_3_bal_${a}_${b}_${c}`, kind: "bal", a, b, c, ans: total - c, total };
        }
        // Fact family + expression comparison (2.CE.1.h / 2.CE.1.i / 2.CE.1.j)
        const sym = rng.pick(["=", "≠"]);
        const v1 = rng.int(9, 17);
        const v2 = sym === "=" ? v1 : v1 + rng.pick([-2, -1, 1, 2]);
        const e1 = makeExprVal(rng, v1, true), e2 = makeExprVal(rng, v2, false);
        if (e1.text === e2.text) return null;
        return { id: `ce1_3_cmp_${e1.text}_${e2.text}`, kind: "cmp", e1, e2, sym };
      });
      l3.forEach((it, idx) => {
        if (it.kind === "twoStep") ctx.rec(3, idx + 1, it.prompt, `${it.ans} ${it.unit}`, `Step 1: ${it.s1}; Final: ${it.ans}`);
        else if (it.kind === "estCh") ctx.rec(3, idx + 1, it.prompt, `About ${it.est}`, it.note);
        else if (it.kind === "sub0") ctx.rec(3, idx + 1, `${it.a} − ${it.b}`, it.ans);
        else if (it.kind === "bal") ctx.rec(3, idx + 1, `Balance: ${it.a} + ${it.b} = ${it.c} + ___`, it.ans, `Both = ${it.total}`);
        else ctx.rec(3, idx + 1, `Compare: ${it.e1.text} ○ ${it.e2.text}`, it.sym, `${it.e1.val} ${it.sym} ${it.e2.val}`);
      });

      const s3 = sheet(G, ctx, 3, "Addition & Subtraction Review", "Mixed Mastery & Word Problems",
        "Apply estimation, 2-digit regrouping, multistep problem solving, and equation balancing.",
        key => vlist(l3.map((it, idx) => {
          if (it.kind === "twoStep") {
            return `<div class="qhead"><span class="qn">${idx + 1})</span><span>${it.prompt}</span></div>` +
              `<div class="qrow"><span class="small">Step 1:</span> ${inp(key, it.s1, { sm: true, size: 4 })} &nbsp;&nbsp; <b>Final Answer:</b> ${inp(key, it.ans, { size: 4 })} <span class="small">${it.unit}</span></div>`;
          }
          if (it.kind === "estCh") {
            return `<div class="qhead"><span class="qn">${idx + 1})</span><span>${it.prompt}</span></div>` +
              choice(key, it.ch.opts.map(v => `About ${v}`), it.ch.idx);
          }
          if (it.kind === "sub0") {
            return `<div class="qhead"><span class="qn">${idx + 1})</span><span>Compute carefully (regroup from the tens):</span></div>` +
              `<div class="qrow"><span class="big-eq">${it.a} − ${it.b} = ${inp(key, it.ans, { size: 4 })}</span></div>`;
          }
          if (it.kind === "bal") {
            return `<div class="qhead"><span class="qn">${idx + 1})</span><span>Find the missing number that balances the scale:</span></div>` +
              `<div class="qrow">${balanceScaleSvg(`${it.a} + ${it.b}`, `${it.c} + ?`)} &nbsp; <b>${it.a} + ${it.b} = ${it.c} +</b> ${inp(key, it.ans, { sm: true, size: 3 })}</div>`;
          }
          return `<div class="qhead"><span class="qn">${idx + 1})</span><span>Compare the two expressions using = or ≠:</span></div>` +
            `<div class="qrow"><span class="big-eq">${it.e1.text}</span> ${cmp(key, it.sym, "=,≠")} <span class="big-eq">${it.e2.text}</span></div>`;
        })),
        `80 − 34 = <b>46</b> &nbsp; · &nbsp; 9 + 6 = 7 + <b>8</b>`
      );

      return { 1: s1, 2: s2, 3: s3 };
    }
  });
})();
