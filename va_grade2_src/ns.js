/* Virginia 2023 Grade 2 Math SOL — Number and Number Sense (NS)
 * Implements all 32 NS codes:
 *   2.NS.1 + 2.NS.1.a..j (11 codes)
 *   2.NS.2 + 2.NS.2.a..h (9 codes)
 *   2.NS.3 + 2.NS.3.a..f (7 codes)
 *   2.NS.4 + 2.NS.4.a..d (5 codes)
 */
(() => {
  "use strict";

  const G = typeof GRADE !== "undefined" ? GRADE : 2;
  const FRAC_DENOMS = [2, 3, 4, 6, 8];
  const PART_SING = { 2: "half", 3: "third", 4: "fourth", 6: "sixth", 8: "eighth" };
  const PART_PLUR = { 2: "halves", 3: "thirds", 4: "fourths", 6: "sixths", 8: "eighths" };

  function fracWord(n, d) {
    return `${wordNum(n)} ${n === 1 ? PART_SING[d] : PART_PLUR[d]}`;
  }

  function cap(s) {
    return s ? s[0].toUpperCase() + s.slice(1) : "";
  }

  function underlineDigit(n, place) {
    const s = String(n).padStart(3, "0");
    const idx = place === "hundreds" ? 0 : place === "tens" ? 1 : 2;
    const raw = String(n);
    const rIdx = raw.length - (3 - idx);
    return raw.split("").map((ch, i) => (i === rIdx ? `<u style="text-underline-offset:3px;font-weight:700">${ch}</u>` : ch)).join("");
  }

  function digitAt(n, place) {
    if (place === "hundreds") return Math.floor(n / 100);
    if (place === "tens") return Math.floor((n % 100) / 10);
    return n % 10;
  }

  function placeVal(n, place) {
    const d = digitAt(n, place);
    return place === "hundreds" ? d * 100 : place === "tens" ? d * 10 : d;
  }

  // Helper: 2-row dot pairing SVG for even/odd up to 25
  function oddPairSvg(n, opts = {}) {
    const pairs = Math.floor(n / 2);
    const rem = n % 2;
    const s = opts.s || (pairs > 9 ? 13 : 15);
    const cols = pairs + rem;
    const W = Math.max(36, cols * s + 8);
    const Hh = 2 * s + 8;
    const parts = [];
    for (let c = 0; c < pairs; c++) {
      const cx = 4 + c * s + s / 2;
      parts.push(`<circle cx="${cx}" cy="${4 + s / 2}" r="${(s * 0.34).toFixed(1)}" fill="#2563eb"/>`);
      parts.push(`<circle cx="${cx}" cy="${4 + 1.5 * s}" r="${(s * 0.34).toFixed(1)}" fill="#2563eb"/>`);
    }
    if (rem) {
      const cx = 4 + pairs * s + s / 2;
      parts.push(`<circle cx="${cx}" cy="${4 + s}" r="${(s * 0.36).toFixed(1)}" fill="#f59e0b" stroke="#92400e" stroke-width="1"/>`);
    }
    return `<span class="svgwrap"><svg width="${W}" height="${Hh}" viewBox="0 0 ${W} ${Hh}" xmlns="http://www.w3.org/2000/svg">${parts.join("")}</svg></span>`;
  }

  // Helper: unequal partition SVG (bar or circle) for 2.NS.3.a
  function unequalShapeSvg(kind, d) {
    if (kind === "circle") {
      const r = 26, cx = 28, cy = 28, sz = 56;
      const parts = [`<circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="${INK}" stroke-width="1.3"/>`];
      if (d === 2) {
        parts.push(`<line x1="${cx - 11}" y1="${cy - 23.5}" x2="${cx - 11}" y2="${cy + 23.5}" stroke="${INK}" stroke-width="1.2"/>`);
      } else if (d === 3) {
        parts.push(`<line x1="${cx - 12}" y1="${cy - 23}" x2="${cx - 12}" y2="${cy + 23}" stroke="${INK}" stroke-width="1.2"/>`);
        parts.push(`<line x1="${cx + 12}" y1="${cy - 23}" x2="${cx + 12}" y2="${cy + 23}" stroke="${INK}" stroke-width="1.2"/>`);
      } else {
        parts.push(`<line x1="${cx - 12}" y1="${cy - 23}" x2="${cx - 12}" y2="${cy + 23}" stroke="${INK}" stroke-width="1.2"/>`);
        parts.push(`<line x1="${cx - 24}" y1="${cy + 10}" x2="${cx + 24}" y2="${cy + 10}" stroke="${INK}" stroke-width="1.2"/>`);
      }
      return `<span class="svgwrap"><svg width="${sz}" height="${sz}" viewBox="0 0 ${sz} ${sz}" xmlns="http://www.w3.org/2000/svg">${parts.join("")}</svg></span>`;
    }
    const w = 152, h = 26;
    const weights = d === 2 ? [0.28, 0.72]
      : d === 3 ? [0.2, 0.56, 0.24]
      : d === 4 ? [0.15, 0.45, 0.16, 0.24]
      : [0.1, 0.34, 0.12, 0.24, 0.1, 0.1];
    const parts = [];
    let x = 2;
    weights.forEach((wt, i) => {
      const pw = (w - 4) * wt;
      parts.push(`<rect x="${x.toFixed(1)}" y="2" width="${pw.toFixed(1)}" height="${h}" fill="${i === 0 ? "#dbeafe" : "#fff"}" stroke="${INK}" stroke-width="1.2"/>`);
      x += pw;
    });
    return `<span class="svgwrap"><svg width="${w}" height="${h + 4}" viewBox="0 0 ${w} ${h + 4}" xmlns="http://www.w3.org/2000/svg">${parts.join("")}</svg></span>`;
  }

  // Helper: set model SVG for 2.NS.3.e
  function setModelSvg(n, d, kind = "circle") {
    const s = 22, gap = 5;
    const cols = d <= 4 ? d : Math.ceil(d / 2);
    const rows = d <= 4 ? 1 : 2;
    const W = cols * (s + gap) + 6, Hh = rows * (s + gap) + 6;
    const parts = [];
    for (let i = 0; i < d; i++) {
      const r = Math.floor(i / cols), c = i % cols;
      const x = 4 + c * (s + gap), y = 4 + r * (s + gap);
      const fill = i < n ? "#60a5fa" : "#fff";
      if (kind === "square") {
        parts.push(`<rect x="${x + 1}" y="${y + 1}" width="${s - 2}" height="${s - 2}" rx="2" fill="${fill}" stroke="${INK}" stroke-width="1.2"/>`);
      } else if (kind === "triangle") {
        parts.push(`<polygon points="${x + s / 2},${y + 1} ${x + s - 1},${y + s - 2} ${x + 1},${y + s - 2}" fill="${fill}" stroke="${INK}" stroke-width="1.2"/>`);
      } else {
        parts.push(`<circle cx="${x + s / 2}" cy="${y + s / 2}" r="${s * 0.43}" fill="${fill}" stroke="${INK}" stroke-width="1.2"/>`);
      }
    }
    return `<span class="svgwrap"><svg width="${W}" height="${Hh}" viewBox="0 0 ${W} ${Hh}" xmlns="http://www.w3.org/2000/svg">${parts.join("")}</svg></span>`;
  }

  // Helper: length model (0 to 1 number line with shaded segment 0 -> n/d) for 2.NS.3.e
  function lengthFracSvg(n, d, w = 210) {
    const L = 16, Rr = w - 16, y = 24;
    const sx = k => L + ((Rr - L) * k) / d;
    const parts = [
      `<rect x="${L}" y="${y - 9}" width="${(sx(n) - L).toFixed(1)}" height="9" fill="#93c5fd" stroke="#1d4ed8" stroke-width="1"/>`,
      `<line x1="${L}" y1="${y}" x2="${Rr}" y2="${y}" stroke="${INK}" stroke-width="1.6"/>`
    ];
    for (let k = 0; k <= d; k++) {
      const x = sx(k);
      const end = k === 0 || k === d;
      parts.push(`<line x1="${x.toFixed(1)}" y1="${y - (end ? 8 : 5)}" x2="${x.toFixed(1)}" y2="${y + (end ? 7 : 5)}" stroke="${INK}" stroke-width="${end ? 1.5 : 1.1}"/>`);
      if (end) parts.push(`<text x="${x.toFixed(1)}" y="${y + 18}" text-anchor="middle" font-size="10.5" font-weight="700" fill="${INK}">${k === 0 ? "0" : "1"}</text>`);
    }
    parts.push(`<circle cx="${sx(n).toFixed(1)}" cy="${y}" r="4.2" fill="#1d4ed8"/>`);
    return `<span class="svgwrap"><svg width="${w}" height="46" viewBox="0 0 ${w} 46" xmlns="http://www.w3.org/2000/svg" font-family="AH,Arial">${parts.join("")}</svg></span>`;
  }

  // Helper: visual estimation jar benchmark SVG for 2.NS.1.g
  function jarEstSvg(bench, mult, seed) {
    const w = 156, h = 64;
    const parts = [
      // Small benchmark jar
      `<rect x="12" y="20" width="34" height="32" rx="5" fill="#f8fafc" stroke="${INK}" stroke-width="1.3"/>`,
      `<rect x="18" y="15" width="22" height="5" rx="2" fill="#cbd5e1" stroke="${INK}" stroke-width="1"/>`,
      `<text x="29" y="61" text-anchor="middle" font-size="9.5" font-weight="700" fill="${INK}">${bench} beads</text>`,
      // Larger target jar
      `<rect x="74" y="10" width="66" height="42" rx="6" fill="#f8fafc" stroke="${INK}" stroke-width="1.3"/>`,
      `<rect x="88" y="5" width="38" height="5" rx="2" fill="#cbd5e1" stroke="${INK}" stroke-width="1"/>`,
      `<text x="107" y="61" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1d4ed8">? beads</text>`
    ];
    const r = new Rng(seed + bench * 31 + mult * 97);
    const smallDots = Math.min(10, bench);
    for (let i = 0; i < smallDots; i++) {
      const cx = 17 + (i % 5) * 6 + r.int(-1, 1);
      const cy = 46 - Math.floor(i / 5) * 6 + r.int(-1, 1);
      parts.push(`<circle cx="${cx}" cy="${cy}" r="2.2" fill="#2563eb"/>`);
    }
    const bigDots = Math.min(48, Math.max(16, smallDots * mult));
    for (let i = 0; i < bigDots; i++) {
      const cols = 10;
      const cx = 80 + (i % cols) * 5.8 + r.int(-1, 1);
      const cy = 47 - Math.floor(i / cols) * 5.8 + r.int(-1, 1);
      if (cy > 14) parts.push(`<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="2.1" fill="#2563eb"/>`);
    }
    return `<span class="svgwrap"><svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" font-family="AH,Arial">${parts.join("")}</svg></span>`;
  }

  // Helper: build coins/bills array totaling exact cents (up to 200)
  const COIN_VAL = { "1$": 100, Q: 25, D: 10, N: 5, P: 1 };
  const COIN_NAME = { "1$": "$1 bill", Q: "quarter", D: "dime", N: "nickel", P: "penny" };

  function coinTotal(arr) {
    return arr.reduce((s, c) => s + (COIN_VAL[c] || 0), 0);
  }

  function makeCoinsFor(cents, rng, opts = {}) {
    const allowDollar = opts.allowDollar !== false;
    const maxLen = opts.maxLen || 8;
    for (let tries = 0; tries < 80; tries++) {
      let rem = cents;
      const out = [];
      if (allowDollar && rem >= 100) {
        const maxBills = Math.floor(rem / 100);
        const bills = (rem === 200 && rng.next() < 0.5) ? 2 : (rng.next() < 0.85 ? Math.min(maxBills, 1) : 0);
        for (let i = 0; i < bills; i++) { out.push("1$"); rem -= 100; }
      }
      const maxQ = Math.floor(rem / 25);
      const q = maxQ > 0 ? rng.int(Math.max(0, maxQ - 1), maxQ) : 0;
      for (let i = 0; i < q; i++) { out.push("Q"); rem -= 25; }
      const maxD = Math.floor(rem / 10);
      const d = maxD > 0 ? rng.int(Math.max(0, maxD - 1), maxD) : 0;
      for (let i = 0; i < d; i++) { out.push("D"); rem -= 10; }
      const maxN = Math.floor(rem / 5);
      const n = maxN > 0 ? rng.int(Math.max(0, maxN - 1), maxN) : 0;
      for (let i = 0; i < n; i++) { out.push("N"); rem -= 5; }
      for (let i = 0; i < rem; i++) out.push("P");
      if (out.length <= maxLen && out.length >= (opts.minLen || 2) && coinTotal(out) === cents) {
        return opts.unsorted ? rng.shuffle(out) : out;
      }
    }
    // Greedy fallback
    let rem = cents;
    const out = [];
    const denoms = allowDollar ? ["1$", "Q", "D", "N", "P"] : ["Q", "D", "N", "P"];
    for (const k of denoms) {
      while (rem >= COIN_VAL[k]) { out.push(k); rem -= COIN_VAL[k]; }
    }
    return opts.unsorted ? rng.shuffle(out) : out;
  }

  function coinsText(arr) {
    const cnt = { "1$": 0, Q: 0, D: 0, N: 0, P: 0 };
    for (const c of arr) cnt[c] = (cnt[c] || 0) + 1;
    const parts = [];
    if (cnt["1$"]) parts.push(`${cnt["1$"]} $1`);
    if (cnt.Q) parts.push(`${cnt.Q}Q`);
    if (cnt.D) parts.push(`${cnt.D}D`);
    if (cnt.N) parts.push(`${cnt.N}N`);
    if (cnt.P) parts.push(`${cnt.P}P`);
    return parts.join(", ");
  }

  // Helper: build a non-identity shuffled matching problem
  function buildMatch(rng, pairs) {
    const n = pairs.length;
    let order = rng.shuffle(range(0, n - 1));
    if (n > 1 && order.every((v, i) => v === i)) {
      [order[0], order[1]] = [order[1], order[0]];
    }
    const leftHtml = pairs.map(p => p.l);
    const rightHtml = order.map(idx => pairs[idx].r);
    const perm = range(0, n - 1).map(i => order.indexOf(i));
    const letters = "ABCDEFGH";
    const keyMap = perm.map((rIdx, lIdx) => `${lIdx + 1}-${letters[rIdx]}`);
    return { leftHtml, rightHtml, perm, keyMap, order };
  }

  // Helper: build a non-sorted shuffled array for ord()
  function shuffleDifferent(rng, sorted) {
    let arr = rng.shuffle(sorted);
    for (let t = 0; t < 10 && arr.every((v, i) => v === sorted[i]); t++) {
      arr = rng.shuffle(sorted);
    }
    if (arr.every((v, i) => v === sorted[i]) && arr.length >= 2) {
      [arr[0], arr[1]] = [arr[1], arr[0]];
    }
    return arr;
  }

  // Helper: render a sequence with blanks at given indices
  function seqHtml(key, terms, blankIdxs, sm = true) {
    const bSet = new Set(blankIdxs);
    return terms.map((v, i) => (bSet.has(i) ? inp(key, String(v), { sm, size: String(v).length + 1 }) : `<b>${v}</b>`)).join(`<span style="color:#666">, </span>`);
  }

  function seqPlain(terms, blankIdxs) {
    const bSet = new Set(blankIdxs);
    return terms.map((v, i) => (bSet.has(i) ? "___" : String(v))).join(", ");
  }

  function seqAns(terms, blankIdxs) {
    return blankIdxs.map(i => String(terms[i])).join(", ");
  }

  // ============================================================================
  // 2.NS.1.a — Forward skip-counting by 2s up to 50
  // ============================================================================
  register({
    code: "2.NS.1.a",
    strand: "NS",
    title: "Forward Skip-Counting by 2s (to 50)",
    levels: [
      "Count Forward by 2s from Small Even Numbers",
      "Skip-Count by 2s from Any Even Number (to 50)",
      "Missing Numbers & Word Problems by 2s"
    ],
    build(ctx) {
      const L1 = ctx.gen(6, rng => {
        const start = rng.int(1, 14) * 2;
        const terms = [0, 1, 2, 3, 4].map(k => start + 2 * k);
        if (terms[4] > 50) return null;
        return { id: `1aL1:${start}`, start, terms, blanks: [3, 4] };
      });
      L1.forEach((p, i) => ctx.rec(1, i + 1, `Count by 2s: ${seqPlain(p.terms, p.blanks)}`, seqAns(p.terms, p.blanks), "Add 2 each time"));

      const L2 = ctx.gen(6, rng => {
        const start = rng.int(1, 20) * 2;
        const terms = [0, 1, 2, 3, 4, 5].map(k => start + 2 * k);
        if (terms[5] > 50) return null;
        const pat = rng.pick([[2, 3, 4], [1, 3, 5], [2, 4, 5], [3, 4, 5]]);
        return { id: `1aL2:${start}:${pat.join(",")}`, terms, blanks: pat };
      });
      L2.forEach((p, i) => ctx.rec(2, i + 1, `Skip-count by 2s: ${seqPlain(p.terms, p.blanks)}`, seqAns(p.terms, p.blanks), "+2 pattern"));

      const pairItems = [
        ["shoes", "pairs of shoes"],
        ["socks", "pairs of socks"],
        ["mittens", "pairs of mittens"],
        ["wheels", "bicycles (2 wheels each)"],
        ["gloves", "pairs of gloves"],
        ["wings", "birds (2 wings each)"],
        ["earrings", "pairs of earrings"],
        ["chopsticks", "pairs of chopsticks"]
      ];
      const L3 = ctx.gen(4, rng => {
        const name = rng.pick(NAMES);
        const [unit, desc] = rng.pick(pairItems);
        const startPairs = rng.int(2, 12);
        const morePairs = rng.int(3, 8);
        const totalPairs = startPairs + morePairs;
        if (totalPairs * 2 > 50) return null;
        const startVal = startPairs * 2;
        const seq = range(0, 3).map(k => startVal + 2 * k);
        const ans = totalPairs * 2;
        return {
          id: `1aL3:${name}:${unit}:${startPairs}:${morePairs}`,
          name, unit, desc, startPairs, morePairs, totalPairs, startVal, seq, ans
        };
      });
      L3.forEach((p, i) => ctx.rec(3, i + 1, `${p.name} counts ${p.totalPairs} ${p.desc} by 2s starting at ${p.startVal}. Total ${p.unit}?`, String(p.ans), `${p.totalPairs} pairs = ${p.ans}`));

      return {
        1: sheet(G, ctx, 1, "Skip-Counting Forward by 2s", "Counting in pairs up to 50",
          "Count forward by 2s. Type the next two even numbers in each row.",
          key => grid(L1.map((p, i) => qcell(i + 1, "Count forward by 2s:",
            `<div class="qrow" style="font-size:13.5pt">${seqHtml(key, p.terms, p.blanks)}</div>` +
            `<div class="small">+2 each step (${oddPairSvg(Math.min(12, p.start), { s: 10 })} …)</div>`
          )), 2),
          `<b>6, 8, 10,</b> <span class="key">12</span>, <span class="key">14</span> <span class="small">(add 2 each time)</span>`),

        2: sheet(G, ctx, 2, "Skip-Counting by 2s to 50", "Any even starting number",
          "Complete each forward skip-counting by 2s pattern. All numbers stay at or below 50.",
          key => grid(L2.map((p, i) => qcell(i + 1, "Fill in the missing numbers (+2):",
            `<div class="qrow" style="font-size:13pt">${seqHtml(key, p.terms, p.blanks)}</div>`
          )), 2),
          `<b>24,</b> <span class="key">26</span>, <b>28,</b> <span class="key">30</span>, <b>32,</b> <span class="key">34</span>`),

        3: sheet(G, ctx, 3, "Counting by 2s in Real Life", "Word problems & sequences up to 50",
          "Solve each story problem by skip-counting forward by 2s.",
          key => vlist(L3.map((p, i) =>
            `<div class="qhead"><span class="qn">${i + 1})</span><span>${p.name} already counted <b>${p.startVal}</b> ${p.unit} (${p.startPairs} pairs) and adds <b>${p.morePairs}</b> more ${p.desc}. Skip-count by 2s to find the total number of ${p.unit}.</span></div>` +
            `<div class="qrow"><span class="small">Next 3 counts after ${p.startVal}:</span> ${inp(key, String(p.startVal + 2), { sm: true, size: 3 })}, ${inp(key, String(p.startVal + 4), { sm: true, size: 3 })}, ${inp(key, String(p.startVal + 6), { sm: true, size: 3 })} &nbsp; <b>Total:</b> ${inp(key, String(p.ans), { sm: true, size: 4 })} ${p.unit}</div>`
          )),
          `4 pairs = 8 shoes. Add 3 more pairs → 10, 12, <span class="key">14</span> shoes total.`)
      };
    }
  });

  // ============================================================================
  // 2.NS.1.b — Forward skip-counting by 5s, 10s, and 25s up to 200
  // ============================================================================
  register({
    code: "2.NS.1.b",
    strand: "NS",
    title: "Skip-Counting by 5s, 10s, and 25s (to 200)",
    levels: [
      "Count Forward by 5s and 10s (to 100)",
      "Skip-Count by 5s, 10s, and 25s (to 200)",
      "Missing Terms & Real-World Counting by 5s, 10s, 25s"
    ],
    build(ctx) {
      const L1 = ctx.gen(6, (rng, idx) => {
        const step = idx < 3 ? 5 : 10;
        const maxS = step === 5 ? 75 : 50;
        const start = rng.int(1, Math.floor(maxS / step)) * step;
        const terms = [0, 1, 2, 3, 4].map(k => start + step * k);
        if (terms[4] > 100) return null;
        return { id: `1bL1:${step}:${start}`, step, terms, blanks: [3, 4] };
      });
      L1.forEach((p, i) => ctx.rec(1, i + 1, `Count by ${p.step}s: ${seqPlain(p.terms, p.blanks)}`, seqAns(p.terms, p.blanks)));

      const L2 = ctx.gen(6, (rng, idx) => {
        const step = idx < 2 ? 5 : idx < 4 ? 10 : 25;
        const maxStart = 200 - step * 4;
        const start = rng.int(0, Math.floor(maxStart / step)) * step;
        const terms = [0, 1, 2, 3, 4].map(k => start + step * k);
        const pat = step === 25 ? rng.pick([[2, 3], [1, 3], [2, 4], [3, 4]]) : rng.pick([[2, 3, 4], [1, 3, 4], [2, 4]]);
        return { id: `1bL2:${step}:${start}:${pat.join(",")}`, step, terms, blanks: pat };
      });
      L2.forEach((p, i) => ctx.rec(2, i + 1, `Count by ${p.step}s: ${seqPlain(p.terms, p.blanks)}`, seqAns(p.terms, p.blanks)));

      const L3 = ctx.gen(4, (rng, idx) => {
        const step = [5, 10, 25, rng.pick([5, 10, 25])][idx];
        const name = rng.pick(NAMES);
        const packLabel = step === 5 ? "packs of 5 stickers" : step === 10 ? "boxes of 10 crayons" : "bags of 25 marbles";
        const item = step === 5 ? "stickers" : step === 10 ? "crayons" : "marbles";
        const maxGroups = Math.min(8, Math.floor(200 / step));
        const groups = rng.int(3, maxGroups);
        const total = groups * step;
        const first3 = [step, step * 2, step * 3];
        return { id: `1bL3:${step}:${name}:${groups}`, step, name, packLabel, item, groups, total, first3 };
      });
      L3.forEach((p, i) => ctx.rec(3, i + 1, `${p.name} has ${p.groups} ${p.packLabel}. Skip-count by ${p.step}s to find the total.`, String(p.total), `${p.groups} × ${p.step} = ${p.total}`));

      return {
        1: sheet(G, ctx, 1, "Skip-Counting by 5s and 10s", "Counting forward up to 100",
          "Count forward by 5s or 10s. Type the next two numbers in each sequence.",
          key => grid(L1.map((p, i) => qcell(i + 1, `Count forward by <b>${p.step}s</b>:`,
            `<div class="qrow" style="font-size:13pt">${seqHtml(key, p.terms, p.blanks)}</div>`
          )), 2),
          `By 5s: <b>25, 30, 35,</b> <span class="key">40</span>, <span class="key">45</span> &nbsp;|&nbsp; By 10s: <b>40, 50, 60,</b> <span class="key">70</span>, <span class="key">80</span>`),

        2: sheet(G, ctx, 2, "Skip-Counting by 5s, 10s, and 25s", "Patterns up to 200",
          "Fill in the missing numbers in each forward skip-counting sequence up to 200.",
          key => grid(L2.map((p, i) => qcell(i + 1, `Count forward by <b>${p.step}s</b>:`,
            `<div class="qrow" style="font-size:13pt">${seqHtml(key, p.terms, p.blanks)}</div>`
          )), 2),
          `By 25s: <b>50, 75,</b> <span class="key">100</span>, <b>125,</b> <span class="key">150</span>`),

        3: sheet(G, ctx, 3, "Skip-Counting by 5s, 10s, and 25s Stories", "Real-world groups up to 200",
          "Use skip-counting by 5s, 10s, or 25s to solve each word problem.",
          key => vlist(L3.map((p, i) =>
            `<div class="qhead"><span class="qn">${i + 1})</span><span>${p.name} buys <b>${p.groups}</b> ${p.packLabel}. How many ${p.item} does ${p.name} have in all?</span></div>` +
            `<div class="qrow"><span class="small">Count by ${p.step}s:</span> <b>${p.first3.join(", ")}</b> … &nbsp; <b>Total ${p.item}:</b> ${inp(key, String(p.total), { sm: true, size: 5 })}</div>`
          )),
          `4 bags of 25 marbles → 25, 50, 75, <span class="key">100</span> marbles.`)
      };
    }
  });

  // ============================================================================
  // 2.NS.1.c — Use skip-counting patterns (2s, 5s, 10s, 25s) to justify next numbers
  // ============================================================================
  register({
    code: "2.NS.1.c",
    strand: "NS",
    title: "Skip-Counting Pattern Rules (2s, 5s, 10s, 25s)",
    levels: [
      "Identify the Skip-Counting Rule",
      "Find the Pattern Rule and Next Number",
      "Spot & Fix Skip-Counting Mistakes"
    ],
    build(ctx) {
      const STEPS = [2, 5, 10, 25];
      const RULE_LABELS = ["Count by 2s", "Count by 5s", "Count by 10s", "Count by 25s"];

      const genSeq = (rng, tag) => {
        const step = rng.pick(STEPS);
        const limit = step === 2 ? 50 : 200;
        const maxS = limit - step * 4;
        const start = rng.int(1, Math.max(1, Math.floor(maxS / step))) * step;
        const terms = [0, 1, 2, 3, 4].map(k => start + step * k);
        return { id: `1c${tag}:${step}:${start}`, step, stepIdx: STEPS.indexOf(step), terms };
      };

      const L1 = ctx.gen(6, rng => genSeq(rng, "L1"));
      L1.forEach((p, i) => ctx.rec(1, i + 1, `Rule for ${p.terms.slice(0, 4).join(", ")}`, RULE_LABELS[p.stepIdx]));

      const L2 = ctx.gen(6, rng => genSeq(rng, "L2"));
      L2.forEach((p, i) => ctx.rec(2, i + 1, `Rule & next for ${p.terms.slice(0, 4).join(", ")}, ___`, `${RULE_LABELS[p.stepIdx]}; next: ${p.terms[4]}`));

      const L3 = ctx.gen(4, rng => {
        const step = rng.pick(STEPS);
        const limit = step === 2 ? 50 : 200;
        const maxS = limit - step * 5;
        const start = rng.int(1, Math.max(1, Math.floor(maxS / step))) * step;
        const good = [0, 1, 2, 3, 4].map(k => start + step * k);
        const badPos = rng.int(2, 4);
        const delta = step === 2 ? rng.pick([1, 3]) : step === 5 ? rng.pick([2, 10]) : step === 10 ? rng.pick([5, 20]) : rng.pick([10, 15, 20]);
        const wrongVal = good[badPos] + delta;
        const shown = good.slice();
        shown[badPos] = wrongVal;
        const name = rng.pick(NAMES);
        return { id: `1cL3:${step}:${start}:${badPos}:${delta}`, name, step, good, shown, badPos, wrongVal, fixVal: good[badPos] };
      });
      L3.forEach((p, i) => ctx.rec(3, i + 1, `${p.name} wrote ${p.shown.join(", ")}. Fix the mistake.`, `Wrong: ${p.wrongVal}; Correct: ${p.fixVal}`, `Rule is +${p.step}`));

      return {
        1: sheet(G, ctx, 1, "Identify the Skip-Counting Rule", "Recognizing +2, +5, +10, and +25 patterns",
          "Look at each number sequence and click the skip-counting rule it follows.",
          key => grid(L1.map((p, i) => qcell(i + 1, `<b>${p.terms.slice(0, 4).join(", ")}, …</b>`,
            choice(key, RULE_LABELS, p.stepIdx)
          )), 2),
          `<b>50, 75, 100, 125</b> → <span class="key">Count by 25s</span> <span class="small">(each number grows by 25)</span>`),

        2: sheet(G, ctx, 2, "Use the Rule to Find the Next Number", "Justifying skip-counting patterns",
          "Choose the skip-counting rule, then type the next number in each sequence.",
          key => grid(L2.map((p, i) => qcell(i + 1, `<b>${p.terms.slice(0, 4).join(", ")},</b> ${inp(key, String(p.terms[4]), { sm: true, size: 4 })}`,
            choice(key, ["+2", "+5", "+10", "+25"], p.stepIdx)
          )), 2),
          `<b>65, 70, 75, 80,</b> <span class="key">85</span> · Rule: <span class="key">+5</span>`),

        3: sheet(G, ctx, 3, "Fix the Skip-Counting Mistake", "Error analysis with 2s, 5s, 10s, and 25s",
          "Each student made ONE mistake while skip-counting. Click the wrong number and type the correct number that follows the pattern.",
          key => vlist(L3.map((p, i) =>
            `<div class="qhead"><span class="qn">${i + 1})</span><span>${p.name} counted by <b>${p.step}s</b>:</span></div>` +
            `<div class="qrow">${choice(key, p.shown.map(String), p.badPos)} &nbsp; <b>Should be:</b> ${inp(key, String(p.fixVal), { sm: true, size: 4 })}</div>`
          )),
          `Counting by 10s: 40, 50, <span class="key">65</span>, 70, 80 → Should be <span class="key">60</span>`)
      };
    }
  });

  // ============================================================================
  // 2.NS.1.d — Count forward by 100s up to 1,000
  // ============================================================================
  register({
    code: "2.NS.1.d",
    strand: "NS",
    title: "Count Forward by 100s (to 1,000)",
    levels: [
      "Skip-Count by 100s with Base-10 Flats",
      "Complete Forward 100s Sequences to 1,000",
      "Count Forward by 100s in Context"
    ],
    build(ctx) {
      const L1 = ctx.gen(6, rng => {
        const h = rng.int(1, 7);
        const terms = [h * 100, (h + 1) * 100, (h + 2) * 100, (h + 3) * 100];
        if (terms[3] > 1000) return null;
        const pat = rng.pick([[2, 3], [1, 3], [1, 2]]);
        return { id: `1dL1:${h}:${pat.join(",")}`, h, terms, blanks: pat };
      });
      L1.forEach((p, i) => ctx.rec(1, i + 1, `Count by 100s: ${seqPlain(p.terms, p.blanks)}`, seqAns(p.terms, p.blanks)));

      const L2 = ctx.gen(6, rng => {
        const start = rng.int(0, 5) * 100;
        const terms = [0, 1, 2, 3, 4].map(k => start + k * 100);
        const pat = rng.pick([[1, 3], [2, 3], [2, 4], [1, 4], [3, 4], [1, 2]]);
        return { id: `1dL2:${start}:${pat.join(",")}`, terms, blanks: pat };
      });
      L2.forEach((p, i) => ctx.rec(2, i + 1, `Count forward by 100s: ${seqPlain(p.terms, p.blanks)}`, seqAns(p.terms, p.blanks)));

      const L3 = ctx.gen(4, (rng, idx) => {
        const name = rng.pick(NAMES);
        const item = rng.pick(["blocks", "stickers", "beads", "paper clips", "cards", "marbles", "crayons"]);
        if (idx < 2) {
          const boxes = rng.int(4, 10);
          const total = boxes * 100;
          return { id: `1dL3:box:${name}:${item}:${boxes}`, kind: "box", name, item, boxes, total };
        }
        const start = rng.int(1, 5) * 100;
        const addH = rng.int(2, Math.min(5, (1000 - start) / 100));
        const total = start + addH * 100;
        return { id: `1dL3:add:${name}:${item}:${start}:${addH}`, kind: "add", name, item, start, addH, total };
      });
      L3.forEach((p, i) => {
        const q = p.kind === "box"
          ? `${p.name} has ${p.boxes} boxes with 100 ${p.item} in each box. Total ${p.item}?`
          : `${p.name} has ${p.start} ${p.item} and gets ${p.addH} more packs of 100. Total ${p.item}?`;
        ctx.rec(3, i + 1, q, fmtNum(p.total));
      });

      return {
        1: sheet(G, ctx, 1, "Counting Forward by 100s", "Using hundreds flats up to 1,000",
          "Count forward by 100s starting with the base-10 hundreds shown. Fill in each blank.",
          key => grid(L1.map((p, i) => qcell(i + 1, "Count by 100s:",
            `${baseTenSvg(p.h * 100, { scale: 0.65 })}` +
            `<div class="qrow" style="font-size:12.5pt">${seqHtml(key, p.terms, p.blanks)}</div>`
          )), 2),
          `${baseTenSvg(200, { scale: 0.6 })} <b>200, 300,</b> <span class="key">400</span>, <span class="key">500</span>`),

        2: sheet(G, ctx, 2, "Skip-Counting by 100s to 1,000", "Completing hundreds patterns",
          "Count forward by 100s to fill in the missing numbers in each row.",
          key => grid(L2.map((p, i) => qcell(i + 1, "Count forward by 100s:",
            `<div class="qrow" style="font-size:12.5pt">${seqHtml(key, p.terms, p.blanks)}</div>`
          )), 2),
          `<b>500,</b> <span class="key">600</span>, <b>700,</b> <span class="key">800</span>, <b>900</b>`),

        3: sheet(G, ctx, 3, "Counting by 100s Word Problems", "Groups of 100 up to 1,000",
          "Skip-count forward by 100s to solve each story problem.",
          key => vlist(L3.map((p, i) => {
            const prompt = p.kind === "box"
              ? `${p.name} has <b>${p.boxes}</b> boxes of 100 ${p.item}. Count by 100s to find how many ${p.item} ${p.name} has in all.`
              : `${p.name} starts with <b>${p.start}</b> ${p.item} and adds <b>${p.addH}</b> more packs of 100 ${p.item}. How many ${p.item} does ${p.name} have now?`;
            const hint = p.kind === "box"
              ? `100, 200, 300 … (${p.boxes} hundreds)`
              : `Start at ${p.start}, count forward ${p.addH} hundreds`;
            return `<div class="qhead"><span class="qn">${i + 1})</span><span>${prompt}</span></div>` +
              `<div class="qrow"><span class="small">${hint} →</span> <b>Total:</b> ${inp(key, `${p.total}||${fmtNum(p.total)}`, { disp: fmtNum(p.total), sm: true, size: 6 })} ${p.item}</div>`;
          })),
          `6 boxes of 100 stickers → 100, 200, 300, 400, 500, <span class="key">600</span> stickers.`)
      };
    }
  });

  // ============================================================================
  // 2.NS.1.e — Count backward by 10s from 200 or less
  // ============================================================================
  register({
    code: "2.NS.1.e",
    strand: "NS",
    title: "Count Backward by 10s (from ≤ 200)",
    levels: [
      "Count Back by 10s from Multiples of 10 (≤ 100)",
      "Count Back by 10s from Any Number ≤ 200",
      "Backward by 10s Word Problems"
    ],
    build(ctx) {
      const L1 = ctx.gen(6, rng => {
        const start = rng.int(5, 10) * 10;
        const terms = [0, 1, 2, 3, 4].map(k => start - 10 * k);
        const pat = rng.pick([[3, 4], [2, 3, 4]]);
        return { id: `1eL1:${start}:${pat.join(",")}`, terms, blanks: pat };
      });
      L1.forEach((p, i) => ctx.rec(1, i + 1, `Count back by 10s: ${seqPlain(p.terms, p.blanks)}`, seqAns(p.terms, p.blanks)));

      const L2 = ctx.gen(6, (rng, idx) => {
        const start = idx < 3 ? rng.int(11, 20) * 10 : rng.int(51, 199);
        const terms = [0, 1, 2, 3, 4].map(k => start - 10 * k);
        if (terms[4] < 0) return null;
        return { id: `1eL2:${start}`, terms, blanks: [2, 3, 4] };
      });
      L2.forEach((p, i) => ctx.rec(2, i + 1, `Count back by 10s: ${seqPlain(p.terms, p.blanks)}`, seqAns(p.terms, p.blanks)));

      const L3 = ctx.gen(4, rng => {
        const name = rng.pick(NAMES);
        const item = rng.pick(["stickers", "marbles", "crayons", "blocks", "cards", "beads", "pencils"]);
        const start = rng.pick([rng.int(11, 20) * 10, rng.int(65, 195)]);
        const packs = rng.int(3, 5);
        const left = start - packs * 10;
        if (left < 5) return null;
        const steps = range(1, packs).map(k => start - 10 * k);
        return { id: `1eL3:${name}:${item}:${start}:${packs}`, name, item, start, packs, left, steps };
      });
      L3.forEach((p, i) => ctx.rec(3, i + 1, `${p.name} has ${p.start} ${p.item} and gives away ${p.packs} packs of 10. How many left?`, String(p.left)));

      return {
        1: sheet(G, ctx, 1, "Counting Backward by 10s", "Starting from 100 or less",
          "Count backward by 10s (subtract 10 each step). Fill in the missing numbers.",
          key => grid(L1.map((p, i) => qcell(i + 1, "Count back by 10s:",
            `<div class="qrow" style="font-size:13pt">${seqHtml(key, p.terms, p.blanks)}</div>`
          )), 2),
          `<b>90, 80, 70,</b> <span class="key">60</span>, <span class="key">50</span>`),

        2: sheet(G, ctx, 2, "Counting Backward by 10s from ≤ 200", "Crossing 100 & off-decade numbers",
          "Count backward by 10s from each starting number. Notice the ones digit stays the same!",
          key => grid(L2.map((p, i) => qcell(i + 1, "Count back by 10s:",
            `<div class="qrow" style="font-size:12.5pt">${seqHtml(key, p.terms, p.blanks)}</div>`
          )), 2),
          `<b>134, 124,</b> <span class="key">114</span>, <span class="key">104</span>, <span class="key">94</span>`),

        3: sheet(G, ctx, 3, "Counting Back by 10s Story Problems", "Subtracting groups of 10 from ≤ 200",
          "Count backward by 10s to find how many items are left in each story.",
          key => vlist(L3.map((p, i) =>
            `<div class="qhead"><span class="qn">${i + 1})</span><span>${p.name} has <b>${p.start}</b> ${p.item}. ${p.name} gives away <b>${p.packs}</b> packs of 10 ${p.item}. Count backward by 10s to find how many ${p.item} are left.</span></div>` +
            `<div class="qrow"><span class="small">Count back from ${p.start}:</span> ${p.steps.map(v => inp(key, String(v), { sm: true, size: 4 })).join(", ")} &nbsp; <b>Left:</b> ${inp(key, String(p.left), { sm: true, size: 4 })}</div>`
          )),
          `140 stickers, give away 3 packs of 10 → 130, 120, <span class="key">110</span> left.`)
      };
    }
  });

  // ============================================================================
  // 2.NS.1.f — Use backward counting by 10s patterns to find missing numbers
  // ============================================================================
  register({
    code: "2.NS.1.f",
    strand: "NS",
    title: "Backward by 10s Patterns & Missing Numbers",
    levels: [
      "Find One Missing Number Counting Back by 10s",
      "Find Multiple Missing Numbers (Crossing 100)",
      "Pattern Rules & Error Analysis (Back by 10s)"
    ],
    build(ctx) {
      const L1 = ctx.gen(6, rng => {
        const start = rng.int(6, 15) * 10;
        const terms = [0, 1, 2, 3, 4].map(k => start - 10 * k);
        const b = rng.int(1, 3);
        return { id: `1fL1:${start}:${b}`, terms, blanks: [b] };
      });
      L1.forEach((p, i) => ctx.rec(1, i + 1, `Missing number: ${seqPlain(p.terms, p.blanks)}`, seqAns(p.terms, p.blanks)));

      const L2 = ctx.gen(6, rng => {
        const start = rng.int(110, 198);
        const terms = [0, 1, 2, 3, 4].map(k => start - 10 * k);
        const pat = rng.pick([[1, 3], [0, 2], [1, 4], [2, 4]]);
        return { id: `1fL2:${start}:${pat.join(",")}`, terms, blanks: pat };
      });
      L2.forEach((p, i) => ctx.rec(2, i + 1, `Complete back-by-10s: ${seqPlain(p.terms, p.blanks)}`, seqAns(p.terms, p.blanks)));

      const L3 = ctx.gen(4, (rng, idx) => {
        if (idx < 2) {
          const start = rng.int(112, 196);
          const good = [0, 1, 2, 3, 4].map(k => start - 10 * k);
          const badPos = rng.int(1, 3);
          const wrongVal = good[badPos] + rng.pick([-5, 5, -1, 1, -20]);
          const shown = good.slice();
          shown[badPos] = wrongVal;
          const name = rng.pick(NAMES);
          return { id: `1fL3:err:${start}:${badPos}:${wrongVal}`, kind: "err", name, shown, badPos, fix: good[badPos] };
        }
        const start = rng.int(120, 199);
        const jumps = rng.int(3, 6);
        const ans = start - jumps * 10;
        const ones = start % 10;
        return { id: `1fL3:jump:${start}:${jumps}`, kind: "jump", start, jumps, ans, ones };
      });
      L3.forEach((p, i) => {
        if (p.kind === "err") ctx.rec(3, i + 1, `Fix back-by-10s mistake in ${p.shown.join(", ")}`, `Wrong: ${p.shown[p.badPos]}; Fix: ${p.fix}`);
        else ctx.rec(3, i + 1, `Start at ${p.start} and count back by 10s ${p.jumps} times. Result & ones digit?`, `${p.ans} (ones digit ${p.ones})`);
      });

      return {
        1: sheet(G, ctx, 1, "Missing Numbers: Counting Back by 10s", "Using the −10 pattern",
          "Each row counts backward by 10s. Type the missing number in each sequence.",
          key => grid(L1.map((p, i) => qcell(i + 1, "Find the missing number:",
            `<div class="qrow" style="font-size:13pt">${seqHtml(key, p.terms, p.blanks)}</div>`
          )), 2),
          `<b>120, 110,</b> <span class="key">100</span>, <b>90, 80</b>`),

        2: sheet(G, ctx, 2, "Backward by 10s: Missing Numbers to 200", "Finding start, middle & end terms",
          "Use the counting-backward-by-10s pattern to complete every blank.",
          key => grid(L2.map((p, i) => qcell(i + 1, "Complete the −10 pattern:",
            `<div class="qrow" style="font-size:12.5pt">${seqHtml(key, p.terms, p.blanks)}</div>`
          )), 2),
          `<b>127,</b> <span class="key">117</span>, <b>107,</b> <span class="key">97</span>, <b>87</b>`),

        3: sheet(G, ctx, 3, "Justify Backward by 10s Patterns", "Error analysis & ones-digit reasoning",
          "Use what you know about counting backward by 10s to fix mistakes and predict numbers.",
          key => vlist(L3.map((p, i) => {
            if (p.kind === "err") {
              return `<div class="qhead"><span class="qn">${i + 1})</span><span>${p.name} counted backward by 10s and made 1 mistake. Click the wrong number and type what it should be:</span></div>` +
                `<div class="qrow">${choice(key, p.shown.map(String), p.badPos)} &nbsp; <b>Should be:</b> ${inp(key, String(p.fix), { sm: true, size: 4 })}</div>`;
            }
            return `<div class="qhead"><span class="qn">${i + 1})</span><span>Start at <b>${p.start}</b> and count backward by 10s <b>${p.jumps}</b> times.</span></div>` +
              `<div class="qrow"><b>Landing number:</b> ${inp(key, String(p.ans), { sm: true, size: 4 })} &nbsp; <b>Ones digit stays:</b> ${inp(key, String(p.ones), { sm: true, size: 2 })}</div>`;
          })),
          `Start at 146, count back 3 tens → <span class="key">116</span> (ones digit stays <span class="key">6</span>).`)
      };
    }
  });

  // ============================================================================
  // 2.NS.1.g — Choose a reasonable estimate up to 1,000 in context
  // ============================================================================
  register({
    code: "2.NS.1.g",
    strand: "NS",
    title: "Reasonable Estimates (up to 1,000)",
    levels: [
      "Visual Jar & Benchmark Estimates (to 100)",
      "Choose Reasonable Estimates (to 500)",
      "Benchmark Estimates in Context (to 1,000)"
    ],
    build(ctx) {
      const L1 = ctx.gen(4, rng => {
        const bench = rng.pick([10, 15, 20]);
        const mult = rng.int(2, 4);
        const est = bench * mult;
        const low = Math.max(5, Math.floor(bench / 2));
        const high = rng.pick([300, 400, 500, 800]);
        const opts = rng.shuffle([low, est, high]);
        return { id: `1gL1:${bench}:${mult}:${high}`, bench, mult, est, opts, ansIdx: opts.indexOf(est), seed: rng.int(1, 9999) };
      });
      L1.forEach((p, i) => ctx.rec(1, i + 1, `Small jar holds ${p.bench} beads. Large jar is about ${p.mult}× bigger. Estimate?`, String(p.est), `Options: ${p.opts.join(", ")}`));

      const ctxs2 = [
        { unit: "books", box: "shelf", per: 50 },
        { unit: "crayons", box: "bin", per: 40 },
        { unit: "stickers", box: "sheet", per: 25 },
        { unit: "marbles", box: "cup", per: 30 },
        { unit: "pencils", box: "jar", per: 20 },
        { unit: "blocks", box: "bucket", per: 50 }
      ];
      const L2 = ctx.gen(4, rng => {
        const c = rng.pick(ctxs2);
        const groups = rng.int(3, 8);
        const est = c.per * groups;
        if (est > 500) return null;
        const tooLow = Math.max(10, Math.floor(c.per / 2));
        const tooHigh = est < 250 ? rng.pick([700, 850, 950]) : 980;
        const opts = rng.shuffle([tooLow, est, tooHigh]);
        const name = rng.pick(NAMES);
        return { id: `1gL2:${c.unit}:${groups}:${tooHigh}`, name, ...c, groups, est, opts, ansIdx: opts.indexOf(est) };
      });
      L2.forEach((p, i) => ctx.rec(2, i + 1, `1 ${p.box} holds about ${p.per} ${p.unit}. About how many in ${p.groups} full ${p.box}s?`, String(p.est)));

      const ctxs3 = [
        { q: (n, k) => `One classroom has about 25 students. ${n}'s school has ${k} classrooms. What is the best estimate for the total students?`, per: 25, ks: [12, 16, 20, 24, 32] },
        { q: (n, k) => `One full jar holds about 100 pennies. ${n} fills ${k} matching jars and part of another jar. What is the most reasonable estimate?`, per: 100, ks: [4, 5, 6, 7, 8, 9], extra: 30 },
        { q: (n, k) => `One chapter of ${n}'s book has about 50 pages. The book has ${k} chapters of similar length. Best estimate for total pages?`, per: 50, ks: [6, 8, 10, 12, 14, 16] },
        { q: (n, k) => `A garden row has about 100 flowers. There are ${k} rows of flowers in the park. Best estimate for the total flowers?`, per: 100, ks: [5, 6, 7, 8, 9] },
        { q: (n, k) => `A tile pack covers 50 square tiles. Workers used ${k} packs for the hallway. Best estimate for the number of tiles?`, per: 50, ks: [8, 10, 12, 15, 18] }
      ];
      const L3 = ctx.gen(4, rng => {
        const tmpl = rng.pick(ctxs3);
        const k = rng.pick(tmpl.ks);
        const est = tmpl.per * k + (tmpl.extra || 0);
        if (est > 1000) return null;
        const low = Math.max(20, Math.round(est / 10));
        const midBad = est < 500 ? Math.min(990, est * 2 + 100) : Math.max(50, Math.round(est / 4));
        const opts = rng.shuffle([low, est, midBad].filter((v, i, a) => a.indexOf(v) === i));
        if (opts.length < 3) return null;
        const name = rng.pick(NAMES);
        return { id: `1gL3:${tmpl.per}:${k}:${est}`, text: tmpl.q(name, k), est, opts, ansIdx: opts.indexOf(est) };
      });
      L3.forEach((p, i) => ctx.rec(3, i + 1, p.text, fmtNum(p.est), `Options: ${p.opts.map(fmtNum).join(", ")}`));

      return {
        1: sheet(G, ctx, 1, "Visual Benchmark Estimates", "Using a small group to estimate a larger group",
          "Use the benchmark jar on the left to choose the most reasonable estimate for the larger jar.",
          key => grid(L1.map((p, i) => qcell(i + 1, `About how many beads are in the large jar?`,
            `${jarEstSvg(p.bench, p.mult, p.seed)}${choice(key, p.opts.map(v => `${v} beads`), p.ansIdx)}`, true
          )), 2),
          `Small jar = 10 beads; large jar looks 3× as full → best estimate is <span class="key">30 beads</span> (not 5 or 400).`),

        2: sheet(G, ctx, 2, "Reasonable Estimates up to 500", "Using benchmarks in everyday situations",
          "Read each benchmark clue and click the most reasonable estimate.",
          key => vlist(L2.map((p, i) =>
            `<div class="qhead"><span class="qn">${i + 1})</span><span>One ${p.box} holds about <b>${p.per}</b> ${p.unit}. ${p.name} has <b>${p.groups}</b> full ${p.box}s. Which is the most reasonable estimate for the total number of ${p.unit}?</span></div>` +
            `<div class="qrow">${choice(key, p.opts.map(v => `${fmtNum(v)} ${p.unit}`), p.ansIdx)}</div>`
          )),
          `1 shelf ≈ 50 books → 4 shelves ≈ <span class="key">200 books</span>.`),

        3: sheet(G, ctx, 3, "Reasonable Estimates up to 1,000", "Benchmark reasoning in real-world contexts",
          "Use the benchmark in each story to choose the most reasonable estimate up to 1,000.",
          key => vlist(L3.map((p, i) =>
            `<div class="qhead"><span class="qn">${i + 1})</span><span>${p.text}</span></div>` +
            `<div class="qrow">${choice(key, p.opts.map(fmtNum), p.ansIdx)}</div>`
          )),
          `1 jar ≈ 100 pennies → 6 jars and a bit more ≈ <span class="key">630</span> pennies.`)
      };
    }
  });

  // ============================================================================
  // 2.NS.1.h — Represent even numbers (up to 50) as two equal groups/addends
  // ============================================================================
  register({
    code: "2.NS.1.h",
    strand: "NS",
    title: "Even Numbers as Two Equal Groups (to 50)",
    levels: [
      "Visual Equal Pairs & Doubles (to 20)",
      "Write Even Numbers as Two Equal Addends (to 50)",
      "Equal-Sharing Stories & Proving Even Numbers"
    ],
    build(ctx) {
      const L1 = ctx.gen(6, rng => {
        const half = rng.int(2, 10);
        const n = half * 2;
        return { id: `1hL1:${n}`, n, half };
      });
      L1.forEach((p, i) => ctx.rec(1, i + 1, `Write ${p.n} as two equal addends`, `${p.half} + ${p.half}`));

      const L2 = ctx.gen(6, rng => {
        const half = rng.int(6, 25);
        const n = half * 2;
        return { id: `1hL2:${n}`, n, half };
      });
      L2.forEach((p, i) => ctx.rec(2, i + 1, `${p.n} = ___ + ___`, `${p.half} + ${p.half}`));

      const L3 = ctx.gen(4, (rng, idx) => {
        const [n1, n2] = pickNames(rng, 2);
        const item = rng.pick(ITEMS);
        const half = rng.int(7, 25);
        const n = half * 2;
        if (idx < 2) {
          return { id: `1hL3:st:${n1}:${n}:${item}`, kind: "story", n1, n2, item, n, half };
        }
        const opts = rng.shuffle([
          `${half} + ${half}`,
          `${half - 1} + ${half + 1}`,
          `${half - 2} + ${half + 2}`
        ]);
        return { id: `1hL3:eq:${n}`, kind: "eq", n, half, opts, ansIdx: opts.indexOf(`${half} + ${half}`) };
      });
      L3.forEach((p, i) => {
        if (p.kind === "story") ctx.rec(3, i + 1, `${p.n1} and ${p.n2} share ${p.n} ${p.item} equally. How many each?`, `${p.half} each (${p.half} + ${p.half} = ${p.n})`);
        else ctx.rec(3, i + 1, `Which doubles equation proves ${p.n} is even?`, `${p.half} + ${p.half}`);
      });

      return {
        1: sheet(G, ctx, 1, "Even Numbers as Two Equal Groups", "Visual doubles up to 20",
          "Count the two equal rows of dots and write each even number as a doubles equation (a + a).",
          key => grid(L1.map((p, i) => qcell(i + 1, `Show <b>${p.n}</b> as two equal groups:`,
            `${oddPairSvg(p.n)}<div class="qrow"><b>${p.n} =</b> ${inp(key, String(p.half), { sm: true, size: 3 })} <b>+</b> ${inp(key, String(p.half), { sm: true, size: 3 })}</div>`
          )), 2),
          `${oddPairSvg(8, { s: 12 })} <b>8 =</b> <span class="key">4</span> <b>+</b> <span class="key">4</span> <span class="small">(two equal groups of 4)</span>`),

        2: sheet(G, ctx, 2, "Even Numbers as Doubles (to 50)", "Splitting even numbers into two equal addends",
          "Write each even number as the sum of two equal addends.",
          key => grid(L2.map((p, i) => qcell(i + 1, `Split <b>${p.n}</b> into two equal addends:`,
            `<div class="qrow big-eq">${p.n} = ${inp(key, String(p.half), { sm: true, size: 3 })} + ${inp(key, String(p.half), { sm: true, size: 3 })}</div>`
          )), 2),
          `<b>34 =</b> <span class="key">17</span> <b>+</b> <span class="key">17</span>`),

        3: sheet(G, ctx, 3, "Proving Even Numbers up to 50", "Equal groups & doubles reasoning",
          "Use two equal groups to solve each sharing story and prove each number is even.",
          key => vlist(L3.map((p, i) => {
            if (p.kind === "story") {
              return `<div class="qhead"><span class="qn">${i + 1})</span><span>${p.n1} and ${p.n2} share <b>${p.n}</b> ${p.item} into 2 equal groups with none left over. How many ${p.item} does each person get?</span></div>` +
                `<div class="qrow"><b>Each gets:</b> ${inp(key, String(p.half), { sm: true, size: 3 })} &nbsp; <b>Doubles equation:</b> ${inp(key, String(p.half), { sm: true, size: 3 })} + ${inp(key, String(p.half), { sm: true, size: 3 })} = <b>${p.n}</b></div>`;
            }
            return `<div class="qhead"><span class="qn">${i + 1})</span><span>Which equation shows <b>${p.n}</b> as two equal addends (proving it is even)?</span></div>` +
              `<div class="qrow">${choice(key, p.opts.map(o => `${o} = ${p.n}`), p.ansIdx)}</div>`;
          })),
          `28 is even because <span class="key">14 + 14 = 28</span> (two equal groups).`)
      };
    }
  });

  // ============================================================================
  // 2.NS.1.i — Represent odd numbers (up to 50) as two equal groups plus 1
  // ============================================================================
  register({
    code: "2.NS.1.i",
    strand: "NS",
    title: "Odd Numbers as Doubles Plus 1 (to 50)",
    levels: [
      "Visual Pairs with 1 Left Over (to 21)",
      "Write Odd Numbers as Doubles + 1 (to 49)",
      "Sharing Odd Numbers & Proving Odd"
    ],
    build(ctx) {
      const L1 = ctx.gen(6, rng => {
        const half = rng.int(2, 10);
        const n = half * 2 + 1;
        return { id: `1iL1:${n}`, n, half };
      });
      L1.forEach((p, i) => ctx.rec(1, i + 1, `Write ${p.n} as doubles + 1`, `${p.half} + ${p.half} + 1`));

      const L2 = ctx.gen(6, rng => {
        const half = rng.int(5, 24);
        const n = half * 2 + 1;
        return { id: `1iL2:${n}`, n, half };
      });
      L2.forEach((p, i) => ctx.rec(2, i + 1, `${p.n} = ___ + ___ + 1`, `${p.half} + ${p.half} + 1`));

      const L3 = ctx.gen(4, (rng, idx) => {
        const [n1, n2] = pickNames(rng, 2);
        const item = rng.pick(ITEMS);
        const half = rng.int(6, 24);
        const n = half * 2 + 1;
        if (idx < 2) {
          return { id: `1iL3:st:${n1}:${n}:${item}`, kind: "story", n1, n2, item, n, half };
        }
        const opts = rng.shuffle([
          `${half} + ${half} + 1`,
          `${half} + ${half}`,
          `${half + 1} + ${half + 1} + 1`
        ]);
        return { id: `1iL3:eq:${n}`, kind: "eq", n, half, opts, ansIdx: opts.indexOf(`${half} + ${half} + 1`) };
      });
      L3.forEach((p, i) => {
        if (p.kind === "story") ctx.rec(3, i + 1, `${p.n1} and ${p.n2} share ${p.n} ${p.item} equally. Each gets? Left over?`, `${p.half} each, 1 left over`);
        else ctx.rec(3, i + 1, `Which doubles + 1 equation shows ${p.n} is odd?`, `${p.half} + ${p.half} + 1`);
      });

      return {
        1: sheet(G, ctx, 1, "Odd Numbers as Pairs Plus 1", "Visual doubles + 1 up to 21",
          "Count the two equal rows and the 1 leftover dot. Write each odd number as a + a + 1.",
          key => grid(L1.map((p, i) => qcell(i + 1, `Show <b>${p.n}</b> as two equal groups plus 1:`,
            `${oddPairSvg(p.n)}<div class="qrow"><b>${p.n} =</b> ${inp(key, String(p.half), { sm: true, size: 3 })} <b>+</b> ${inp(key, String(p.half), { sm: true, size: 3 })} <b>+ 1</b></div>`
          )), 2),
          `${oddPairSvg(9, { s: 12 })} <b>9 =</b> <span class="key">4</span> <b>+</b> <span class="key">4</span> <b>+ 1</b> <span class="small">(1 dot left over)</span>`),

        2: sheet(G, ctx, 2, "Odd Numbers as Doubles Plus 1 (to 49)", "Writing odd numbers as a + a + 1",
          "Write each odd number as two equal addends plus 1.",
          key => grid(L2.map((p, i) => qcell(i + 1, `Split <b>${p.n}</b> as doubles + 1:`,
            `<div class="qrow big-eq">${p.n} = ${inp(key, String(p.half), { sm: true, size: 3 })} + ${inp(key, String(p.half), { sm: true, size: 3 })} + 1</div>`
          )), 2),
          `<b>37 =</b> <span class="key">18</span> <b>+</b> <span class="key">18</span> <b>+ 1</b>`),

        3: sheet(G, ctx, 3, "Proving Odd Numbers up to 50", "Equal groups with 1 left over",
          "Solve each sharing problem and identify the doubles + 1 equation that proves each number is odd.",
          key => vlist(L3.map((p, i) => {
            if (p.kind === "story") {
              return `<div class="qhead"><span class="qn">${i + 1})</span><span>${p.n1} and ${p.n2} share <b>${p.n}</b> ${p.item} as equally as possible into 2 groups.</span></div>` +
                `<div class="qrow"><b>Each gets:</b> ${inp(key, String(p.half), { sm: true, size: 3 })} &nbsp; <b>Left over:</b> ${inp(key, "1", { sm: true, size: 2 })} &nbsp; <span class="small">(${p.n} is odd)</span></div>`;
            }
            return `<div class="qhead"><span class="qn">${i + 1})</span><span>Which equation represents <b>${p.n}</b> as two equal groups plus 1?</span></div>` +
              `<div class="qrow">${choice(key, p.opts.map(o => `${o} = ${p.n}`), p.ansIdx)}</div>`;
          })),
          `25 is odd because <span class="key">12 + 12 + 1 = 25</span> (1 left over).`)
      };
    }
  });

  // ============================================================================
  // 2.NS.1.j — Determine whether a number up to 50 is even or odd
  // ============================================================================
  register({
    code: "2.NS.1.j",
    strand: "NS",
    title: "Classify Even and Odd Numbers (to 50)",
    levels: [
      "Even or Odd with Visual Models (to 20)",
      "Classify Numbers up to 50 as Even or Odd",
      "Select Even/Odd Sets & Pattern Reasoning"
    ],
    build(ctx) {
      const L1 = ctx.gen(6, (rng, idx) => {
        const wantEven = idx % 2 === 0;
        const half = rng.int(3, 9);
        const n = wantEven ? half * 2 : half * 2 + 1;
        return { id: `1jL1:${n}`, n, isEven: wantEven };
      });
      L1.forEach((p, i) => ctx.rec(1, i + 1, `Count model (${p.n}): Even or Odd?`, `${p.n}, ${p.isEven ? "Even" : "Odd"}`));

      const L2 = ctx.gen(6, (rng, idx) => {
        const wantEven = idx % 2 === 0;
        const n = wantEven ? rng.int(6, 25) * 2 : rng.int(5, 24) * 2 + 1;
        return { id: `1jL2:${n}`, n, isEven: wantEven, ones: n % 10 };
      });
      L2.forEach((p, i) => ctx.rec(2, i + 1, `Is ${p.n} even or odd?`, `${p.isEven ? "Even" : "Odd"} (ones digit ${p.ones})`));

      const L3 = ctx.gen(4, (rng, idx) => {
        if (idx < 2) {
          const wantEven = idx === 0;
          const evens = rng.shuffle(range(6, 25).map(x => x * 2)).slice(0, 3);
          const odds = rng.shuffle(range(5, 24).map(x => x * 2 + 1)).slice(0, 3);
          const pool = rng.shuffle(wantEven ? [...evens, ...odds.slice(0, 2)] : [...odds, ...evens.slice(0, 2)]);
          const cIdxs = pool.map((v, i) => ((v % 2 === 0) === wantEven ? i : -1)).filter(i => i >= 0);
          return { id: `1jL3:set:${wantEven}:${pool.join(",")}`, kind: "set", wantEven, pool, cIdxs };
        }
        const n = rng.int(12, 48);
        const add1 = n + 1;
        const isEven = add1 % 2 === 0;
        const name = rng.pick(NAMES);
        const item = rng.pick(ITEMS);
        return { id: `1jL3:p1:${n}:${name}`, kind: "plus1", name, item, n, add1, isEven };
      });
      L3.forEach((p, i) => {
        if (p.kind === "set") ctx.rec(3, i + 1, `Select all ${p.wantEven ? "EVEN" : "ODD"} numbers from ${p.pool.join(", ")}`, p.cIdxs.map(k => p.pool[k]).join(", "));
        else ctx.rec(3, i + 1, `${p.name} has ${p.n} ${p.item} and gets 1 more (${p.add1}). Even or odd?`, `${p.add1}, ${p.isEven ? "Even" : "Odd"}`);
      });

      return {
        1: sheet(G, ctx, 1, "Even or Odd? (Visual Models)", "Pairing dots to check for leftovers",
          "Count the dots in each picture. Type the total, then click Even or Odd.",
          key => grid(L1.map((p, i) => qcell(i + 1, "Count and classify:",
            `${oddPairSvg(p.n)}<div class="qrow"><b>Total:</b> ${inp(key, String(p.n), { sm: true, size: 3 })} &nbsp; ${choice(key, ["Even", "Odd"], p.isEven ? 0 : 1)}</div>`
          )), 2),
          `${oddPairSvg(11, { s: 11 })} Total: <span class="key">11</span> → <span class="key">Odd</span> <span class="small">(1 left over)</span>`),

        2: sheet(G, ctx, 2, "Even and Odd Numbers up to 50", "Using ones digits (0, 2, 4, 6, 8 vs. 1, 3, 5, 7, 9)",
          "Look at the ones digit of each number. Type the ones digit and click Even or Odd.",
          key => grid(L2.map((p, i) => qcell(i + 1, `Number: <span class="big-eq">${p.n}</span>`,
            `<div class="qrow"><b>Ones digit:</b> ${inp(key, String(p.ones), { sm: true, size: 2 })} &nbsp; ${choice(key, ["Even", "Odd"], p.isEven ? 0 : 1)}</div>`
          )), 2),
          `<b>46</b> → Ones digit: <span class="key">6</span> → <span class="key">Even</span>`),

        3: sheet(G, ctx, 3, "Even & Odd Sets and Reasoning", "Sorting & +1 patterns up to 50",
          "Select every matching number in #1–#2, then solve the even/odd stories in #3–#4.",
          key => vlist(L3.map((p, i) => {
            if (p.kind === "set") {
              return `<div class="qhead"><span class="qn">${i + 1})</span><span>Click <b>ALL</b> of the <b>${p.wantEven ? "EVEN" : "ODD"}</b> numbers:</span></div>` +
                `<div class="qrow">${choice(key, p.pool.map(String), p.cIdxs, true)}</div>`;
            }
            return `<div class="qhead"><span class="qn">${i + 1})</span><span>${p.name} has <b>${p.n}</b> ${p.item} and finds <b>1 more</b>. How many ${p.item} does ${p.name} have now, and is that number even or odd?</span></div>` +
              `<div class="qrow"><b>New total:</b> ${inp(key, String(p.add1), { sm: true, size: 3 })} &nbsp; ${choice(key, ["Even", "Odd"], p.isEven ? 0 : 1)}</div>`;
          })),
          `Even numbers end in <b>0, 2, 4, 6, 8</b>; odd numbers end in <b>1, 3, 5, 7, 9</b>. Adding 1 switches even ↔ odd!`)
      };
    }
  });

  // ============================================================================
  // 2.NS.1 — Parent Summary (2.NS.1.a..j)
  // ============================================================================
  register({
    code: "2.NS.1",
    strand: "NS",
    title: "Counting Patterns, Estimating, and Even/Odd Review",
    parent: ["2.NS.1.a","2.NS.1.b","2.NS.1.c","2.NS.1.d","2.NS.1.e","2.NS.1.f","2.NS.1.g","2.NS.1.h","2.NS.1.i","2.NS.1.j"],
    levels: [
      "Mixed Review: Forward Skip-Counting & Even/Odd",
      "Mixed Review: 25s, 100s, Backward 10s & Doubles",
      "Mixed Review: Pattern Rules, Estimates & Reasoning"
    ],
    build(ctx) {
      const L1 = ctx.gen(1, rng => {
        const s2 = rng.int(4, 18) * 2;
        const s5 = rng.int(3, 14) * 5;
        const s100 = rng.int(1, 5) * 100;
        const b10 = rng.int(6, 10) * 10;
        const ev = rng.int(4, 15) * 2;
        const od = rng.int(4, 15) * 2 + 1;
        return { id: `1pL1:${s2}:${s5}:${s100}:${b10}:${ev}:${od}`, s2, s5, s100, b10, ev, od };
      })[0];
      ctx.rec(1, 1, `Count by 2s: ${L1.s2}, ${L1.s2 + 2}, ___, ___`, `${L1.s2 + 4}, ${L1.s2 + 6}`);
      ctx.rec(1, 2, `Count by 5s: ${L1.s5}, ${L1.s5 + 5}, ___, ___`, `${L1.s5 + 10}, ${L1.s5 + 15}`);
      ctx.rec(1, 3, `Count by 100s: ${L1.s100}, ${L1.s100 + 100}, ___, ___`, `${L1.s100 + 200}, ${L1.s100 + 300}`);
      ctx.rec(1, 4, `Count back by 10s: ${L1.b10}, ${L1.b10 - 10}, ___, ___`, `${L1.b10 - 20}, ${L1.b10 - 30}`);
      ctx.rec(1, 5, `Write even ${L1.ev} as doubles`, `${L1.ev / 2} + ${L1.ev / 2}`);
      ctx.rec(1, 6, `Is ${L1.od} even or odd?`, "Odd");

      const L2 = ctx.gen(1, rng => {
        const s25 = rng.int(1, 4) * 25;
        const b10 = rng.int(115, 195);
        const ev = rng.int(10, 24) * 2;
        const od = rng.int(10, 23) * 2 + 1;
        const rStep = rng.pick([2, 5, 10, 25]);
        const rStart = rng.int(2, rStep === 2 ? 15 : 5) * rStep;
        const clsN = rng.int(15, 49);
        return { id: `1pL2:${s25}:${b10}:${ev}:${od}:${rStep}:${rStart}:${clsN}`, s25, b10, ev, od, rStep, rStart, clsN };
      })[0];
      ctx.rec(2, 1, `Count by 25s: ${L2.s25}, ${L2.s25 + 25}, ___, ___`, `${L2.s25 + 50}, ${L2.s25 + 75}`);
      ctx.rec(2, 2, `Count back by 10s: ${L2.b10}, ___, ${L2.b10 - 20}, ___`, `${L2.b10 - 10}, ${L2.b10 - 30}`);
      ctx.rec(2, 3, `Write ${L2.ev} as two equal addends`, `${L2.ev / 2} + ${L2.ev / 2}`);
      ctx.rec(2, 4, `Write ${L2.od} as doubles + 1`, `${(L2.od - 1) / 2} + ${(L2.od - 1) / 2} + 1`);
      ctx.rec(2, 5, `Pattern rule for ${L2.rStart}, ${L2.rStart + L2.rStep}, ${L2.rStart + 2 * L2.rStep}`, `+${L2.rStep}`);
      ctx.rec(2, 6, `Classify ${L2.clsN}`, L2.clsN % 2 === 0 ? "Even" : "Odd");

      const L3 = ctx.gen(1, rng => {
        const name = rng.pick(NAMES);
        const packs25 = rng.int(4, 8);
        const perShelf = 50, shelves = rng.int(4, 9);
        const est = perShelf * shelves;
        const estOpts = rng.shuffle([25, est, 980]);
        const oddN = rng.int(13, 24) * 2 + 1;
        const backStart = rng.int(120, 198);
        const backJumps = rng.int(3, 5);
        return {
          id: `1pL3:${name}:${packs25}:${shelves}:${oddN}:${backStart}:${backJumps}`,
          name, packs25, perShelf, shelves, est, estOpts, estIdx: estOpts.indexOf(est),
          oddN, backStart, backJumps, backAns: backStart - backJumps * 10
        };
      })[0];
      ctx.rec(3, 1, `${L3.packs25} bags of 25 marbles`, String(L3.packs25 * 25));
      ctx.rec(3, 2, `Best estimate for ${L3.shelves} shelves of ~50 books`, String(L3.est));
      ctx.rec(3, 3, `Share ${L3.oddN} cards between 2 friends`, `${(L3.oddN - 1) / 2} each, 1 left over`);
      ctx.rec(3, 4, `Start at ${L3.backStart} and count back by 10s ${L3.backJumps} times`, String(L3.backAns));

      return {
        1: sheet(G, ctx, 1, "Counting Patterns & Even/Odd Review", "SOL 2.NS.1 Mixed Practice",
          "Complete each skip-counting, doubles, and even/odd question.",
          key => grid([
            qcell(1, "Count forward by 2s:", `<div class="qrow">${seqHtml(key, [L1.s2, L1.s2 + 2, L1.s2 + 4, L1.s2 + 6], [2, 3])}</div>`),
            qcell(2, "Count forward by 5s:", `<div class="qrow">${seqHtml(key, [L1.s5, L1.s5 + 5, L1.s5 + 10, L1.s5 + 15], [2, 3])}</div>`),
            qcell(3, "Count forward by 100s:", `<div class="qrow">${seqHtml(key, [L1.s100, L1.s100 + 100, L1.s100 + 200, L1.s100 + 300], [2, 3])}</div>`),
            qcell(4, "Count backward by 10s:", `<div class="qrow">${seqHtml(key, [L1.b10, L1.b10 - 10, L1.b10 - 20, L1.b10 - 30], [2, 3])}</div>`),
            qcell(5, `Write <b>${L1.ev}</b> as two equal addends:`, `<div class="qrow"><b>${L1.ev} =</b> ${inp(key, String(L1.ev / 2), { sm: true, size: 3 })} + ${inp(key, String(L1.ev / 2), { sm: true, size: 3 })}</div>`),
            qcell(6, `Is <b>${L1.od}</b> even or odd?`, choice(key, ["Even", "Odd"], 1))
          ], 2),
          `Check the rule (+2, +5, +100, −10) and remember even numbers split into two equal addends.`),

        2: sheet(G, ctx, 2, "Skip-Counting, Backward 10s & Doubles", "SOL 2.NS.1 On-Level Review",
          "Solve all six mixed number-sense items.",
          key => grid([
            qcell(1, "Count forward by 25s:", `<div class="qrow">${seqHtml(key, [L2.s25, L2.s25 + 25, L2.s25 + 50, L2.s25 + 75], [2, 3])}</div>`),
            qcell(2, "Count backward by 10s:", `<div class="qrow">${seqHtml(key, [L2.b10, L2.b10 - 10, L2.b10 - 20, L2.b10 - 30], [1, 3])}</div>`),
            qcell(3, `Even number <b>${L2.ev}</b> as doubles:`, `<div class="qrow"><b>${L2.ev} =</b> ${inp(key, String(L2.ev / 2), { sm: true, size: 3 })} + ${inp(key, String(L2.ev / 2), { sm: true, size: 3 })}</div>`),
            qcell(4, `Odd number <b>${L2.od}</b> as doubles + 1:`, `<div class="qrow"><b>${L2.od} =</b> ${inp(key, String((L2.od - 1) / 2), { sm: true, size: 3 })} + ${inp(key, String((L2.od - 1) / 2), { sm: true, size: 3 })} + 1</div>`),
            qcell(5, `Rule for <b>${L2.rStart}, ${L2.rStart + L2.rStep}, ${L2.rStart + 2 * L2.rStep}</b>:`, choice(key, ["+2", "+5", "+10", "+25"], [2, 5, 10, 25].indexOf(L2.rStep))),
            qcell(6, `Is <b>${L2.clsN}</b> even or odd?`, choice(key, ["Even", "Odd"], L2.clsN % 2 === 0 ? 0 : 1))
          ], 2),
          `<b>125, 150, 175, 200</b> (+25) &nbsp;|&nbsp; <b>39 = 19 + 19 + 1</b> (Odd)`),

        3: sheet(G, ctx, 3, "Flexible Counting & Estimation Challenge", "SOL 2.NS.1 Application Review",
          "Apply skip-counting, estimation, and even/odd reasoning to solve each problem.",
          key => vlist([
            `<div class="qhead"><span class="qn">1)</span><span>${L3.name} has <b>${L3.packs25}</b> bags with 25 marbles in each bag. Skip-count by 25s to find the total.</span></div>` +
            `<div class="qrow"><b>Total marbles:</b> ${inp(key, String(L3.packs25 * 25), { sm: true, size: 5 })}</div>`,

            `<div class="qhead"><span class="qn">2)</span><span>One bookshelf holds about <b>50 books</b>. The library has <b>${L3.shelves}</b> full shelves. Choose the most reasonable estimate:</span></div>` +
            `<div class="qrow">${choice(key, L3.estOpts.map(v => `${v} books`), L3.estIdx)}</div>`,

            `<div class="qhead"><span class="qn">3)</span><span>Two friends share <b>${L3.oddN}</b> cards as equally as possible. Show why ${L3.oddN} is odd:</span></div>` +
            `<div class="qrow"><b>Each gets:</b> ${inp(key, String((L3.oddN - 1) / 2), { sm: true, size: 3 })} &nbsp; <b>Left over:</b> ${inp(key, "1", { sm: true, size: 2 })}</div>`,

            `<div class="qhead"><span class="qn">4)</span><span>Start at <b>${L3.backStart}</b> and count backward by 10s <b>${L3.backJumps}</b> times. Where do you land?</span></div>` +
            `<div class="qrow"><b>Answer:</b> ${inp(key, String(L3.backAns), { sm: true, size: 5 })}</div>`
          ]),
          `Check each answer by counting forward or backward step by step.`)
      };
    }
  });

  // ============================================================================
  // 2.NS.2.a — Write the 3-digit whole number shown by a base-10 model
  // ============================================================================
  register({
    code: "2.NS.2.a",
    strand: "NS",
    title: "3-Digit Numbers from Base-10 Models",
    levels: [
      "Count Hundreds, Tens, and Ones (No Zeros)",
      "Read Base-10 Models (Including Zero Digits)",
      "Match Base-10 Models to 3-Digit Numbers"
    ],
    build(ctx) {
      const L1 = ctx.gen(6, rng => {
        const h = rng.int(1, 5), t = rng.int(1, 6), o = rng.int(1, 9);
        const n = h * 100 + t * 10 + o;
        return { id: `2aL1:${n}`, n, h, t, o };
      });
      L1.forEach((p, i) => ctx.rec(1, i + 1, `Model: ${p.h}H ${p.t}T ${p.o}O`, String(p.n)));

      const L2 = ctx.gen(6, (rng, idx) => {
        const h = rng.int(1, 8);
        const t = idx < 2 ? 0 : rng.int(1, 7);
        const o = (idx >= 2 && idx < 4) ? 0 : rng.int(1, 9);
        const n = h * 100 + t * 10 + o;
        return { id: `2aL2:${n}`, n, h, t, o };
      });
      L2.forEach((p, i) => ctx.rec(2, i + 1, `Model: ${p.h}H ${p.t}T ${p.o}O`, String(p.n)));

      const L3Items = ctx.gen(5, rng => {
        const h = rng.int(1, 6);
        const mode = rng.pick(["full", "zT", "zO"]);
        const t = mode === "zT" ? 0 : rng.int(1, 6);
        const o = mode === "zO" ? 0 : rng.int(1, 8);
        const n = h * 100 + t * 10 + o;
        return { id: `2aL3:${n}`, n, h, t, o };
      });
      const L3Match = buildMatch(ctx.rng, L3Items.map(p => ({
        l: baseTenSvg(p.n, { scale: 0.56 }),
        r: `<span class="big-eq">${p.n}</span>`
      })));
      L3Items.forEach((p, i) => ctx.rec(3, i + 1, `Match model (${p.h}H ${p.t}T ${p.o}O)`, `${L3Match.keyMap[i]} (${p.n})`));

      return {
        1: sheet(G, ctx, 1, "Reading Base-10 Models", "Hundreds flats, tens rods, and ones cubes",
          "Count the hundreds, tens, and ones in each picture, then write the 3-digit number.",
          key => grid(L1.map((p, i) => qcell(i + 1, "Write the number shown:",
            `${baseTenSvg(p.n, { scale: 0.72 })}` +
            `<div class="qrow small">${inp(key, String(p.h), { sm: true, size: 2 })} H, ${inp(key, String(p.t), { sm: true, size: 2 })} T, ${inp(key, String(p.o), { sm: true, size: 2 })} O &nbsp;→&nbsp; <b>${inp(key, String(p.n), { sm: true, size: 4 })}</b></div>`
          )), 2),
          `${baseTenSvg(234, { scale: 0.55 })} <b>2 H, 3 T, 4 O</b> → <span class="key">234</span>`),

        2: sheet(G, ctx, 2, "3-Digit Base-10 Models (With Zeros)", "Using 0 as a placeholder",
          "Write the 3-digit standard number shown by each base-10 model. Watch for missing tens or ones!",
          key => grid(L2.map((p, i) => qcell(i + 1, "Write the 3-digit number:",
            `${baseTenSvg(p.n, { scale: p.h > 5 ? 0.58 : 0.68 })}` +
            `<div class="qrow"><b>Number:</b> ${inp(key, String(p.n), { sm: true, size: 5 })}</div>`
          )), 2),
          `${baseTenSvg(305, { scale: 0.52 })} 3 hundreds, 0 tens, 5 ones = <span class="key">305</span>`),

        3: sheet(G, ctx, 3, "Match Base-10 Models to Numbers", "Click a model on the left, then click its number on the right",
          "Connect each base-10 block model to the matching 3-digit number.",
          key => match(key, L3Match.leftHtml, L3Match.rightHtml, L3Match.perm),
          `Count flats (100), rods (10), and small cubes (1) to find the exact 3-digit match.`)
      };
    }
  });

  // ============================================================================
  // 2.NS.2.b — Read and write 3-digit numbers in standard, expanded, and word form
  // ============================================================================
  register({
    code: "2.NS.2.b",
    strand: "NS",
    title: "Standard, Expanded, and Word Form (to 999)",
    levels: [
      "Expanded & Word Form to Standard Form",
      "Standard Form to Expanded & Word Form",
      "Scrambled Expanded Form & Zero Placeholders"
    ],
    build(ctx) {
      const L1 = ctx.gen(6, (rng, idx) => {
        const n = rng.int(105, 998);
        return { id: `2bL1:${n}:${idx < 3 ? "exp" : "w"}`, n, kind: idx < 3 ? "exp" : "word" };
      });
      L1.forEach((p, i) => ctx.rec(1, i + 1, p.kind === "exp" ? `Standard form of ${expandedForm(p.n)}` : `Standard form of "${wordNum(p.n)}"`, String(p.n)));

      const L2 = ctx.gen(6, rng => {
        const h = rng.int(1, 9), t = rng.int(0, 9), o = rng.int(0, 9);
        if (t === 0 && o === 0) return null;
        const n = h * 100 + t * 10 + o;
        const wrong1 = h * 100 + o * 10 + t;
        const wrong2 = (h === 9 ? h - 1 : h + 1) * 100 + t * 10 + o;
        if (wrong1 === n || wrong2 === n || wrong1 === wrong2) return null;
        const opts = rng.shuffle([wordNum(n), wordNum(wrong1), wordNum(wrong2)]);
        return { id: `2bL2:${n}`, n, exp: expandedForm(n), opts, ansIdx: opts.indexOf(wordNum(n)) };
      });
      L2.forEach((p, i) => ctx.rec(2, i + 1, `Expanded & word form of ${p.n}`, `${p.exp}; ${wordNum(p.n)}`));

      const L3 = ctx.gen(4, (rng, idx) => {
        if (idx < 2) {
          const h = rng.int(1, 9), t = rng.int(1, 9), o = rng.int(1, 9);
          const n = h * 100 + t * 10 + o;
          const parts = rng.shuffle([String(h * 100), String(t * 10), String(o)]);
          if (parts[0] === String(h * 100) && parts[1] === String(t * 10)) [parts[0], parts[2]] = [parts[2], parts[0]];
          return { id: `2bL3:scr:${n}`, kind: "scr", n, expr: parts.join(" + ") };
        }
        const h = rng.int(1, 9);
        const zTens = idx === 2;
        const t = zTens ? 0 : rng.int(1, 9);
        const o = zTens ? rng.int(1, 9) : 0;
        const n = h * 100 + t * 10 + o;
        const exp = expandedForm(n);
        const fake1 = zTens ? `${h * 100} + ${o * 10}` : `${h * 100} + ${t}`;
        const fake2 = `${h} + ${t} + ${o}`;
        const opts = rng.shuffle([exp, fake1, fake2]);
        return { id: `2bL3:zero:${n}`, kind: "zero", n, exp, opts, ansIdx: opts.indexOf(exp) };
      });
      L3.forEach((p, i) => {
        if (p.kind === "scr") ctx.rec(3, i + 1, `Standard form of scrambled ${p.expr}`, `${p.n} (${wordNum(p.n)})`);
        else ctx.rec(3, i + 1, `Standard & expanded form of "${wordNum(p.n)}"`, `${p.n}; ${p.exp}`);
      });

      return {
        1: sheet(G, ctx, 1, "Write 3-Digit Numbers in Standard Form", "From expanded form and word form",
          "Read each expanded form or word form and type the 3-digit standard number.",
          key => grid(L1.map((p, i) => qcell(i + 1,
            p.kind === "exp" ? `<b>${expandedForm(p.n)}</b>` : `<i>"${cap(wordNum(p.n))}"</i>`,
            `<div class="qrow"><b>Standard form:</b> ${inp(key, String(p.n), { sm: true, size: 5 })}</div>`
          )), 2),
          `<b>400 + 60 + 5</b> = <span class="key">465</span> &nbsp;|&nbsp; <i>"seven hundred twelve"</i> = <span class="key">712</span>`),

        2: sheet(G, ctx, 2, "Expanded Form and Word Form", "Writing 3-digit numbers up to 999",
          "Type the expanded form of each number, then click the matching word form.",
          key => grid(L2.map((p, i) => qcell(i + 1, `<span class="big-eq">${p.n}</span>`,
            `<div class="qrow"><b>Expanded:</b> ${inp(key, p.exp, { sm: true, size: 12, ph: "e.g. 300 + 40 + 5" })}</div>` +
            choice(key, p.opts, p.ansIdx)
          )), 2),
          `<b>508</b> → Expanded: <span class="key">500 + 8</span> · Word: <span class="key">five hundred eight</span>`),

        3: sheet(G, ctx, 3, "Three Forms Mastery (up to 999)", "Scrambled expanded form & zero placeholders",
          "Use place value carefully to convert between standard, expanded, and word forms.",
          key => vlist(L3.map((p, i) => {
            if (p.kind === "scr") {
              return `<div class="qhead"><span class="qn">${i + 1})</span><span>Watch the order! Write <b>${p.expr}</b> in standard form and word form.</span></div>` +
                `<div class="qrow"><b>Standard:</b> ${inp(key, String(p.n), { sm: true, size: 5 })} &nbsp; <b>Word form:</b> ${inp(key, wordNum(p.n), { sm: true, size: 22 })}</div>`;
            }
            return `<div class="qhead"><span class="qn">${i + 1})</span><span>Write <i>"${cap(wordNum(p.n))}"</i> in standard form, then click its true expanded form:</span></div>` +
              `<div class="qrow"><b>Standard:</b> ${inp(key, String(p.n), { sm: true, size: 5 })} &nbsp; ${choice(key, p.opts, p.ansIdx)}</div>`;
          })),
          `<b>7 + 600 + 20</b> = <span class="key">627</span> (six hundred twenty-seven)`)
      };
    }
  });

  // ============================================================================
  // 2.NS.2.c — Identify place (ones, tens, hundreds) and value of each digit
  // ============================================================================
  register({
    code: "2.NS.2.c",
    strand: "NS",
    title: "Place and Value of Digits (to 999)",
    levels: [
      "Identify the Place of an Underlined Digit",
      "Find Both Place and Value of a Digit",
      "Place-Value Riddles & Digit Value Comparisons"
    ],
    build(ctx) {
      const PLACES = ["hundreds", "tens", "ones"];
      const PL_LABS = ["Hundreds", "Tens", "Ones"];

      const L1 = ctx.gen(6, (rng, idx) => {
        const n = rng.int(102, 998);
        const place = PLACES[idx % 3];
        return { id: `2cL1:${n}:${place}`, n, place, pIdx: PLACES.indexOf(place) };
      });
      L1.forEach((p, i) => ctx.rec(1, i + 1, `Place of ${digitAt(p.n, p.place)} in ${p.n}`, PL_LABS[p.pIdx]));

      const L2 = ctx.gen(6, (rng, idx) => {
        const h = rng.int(1, 9), t = rng.int(0, 9), o = rng.int(0, 9);
        const n = h * 100 + t * 10 + o;
        const place = PLACES[idx % 3];
        const d = digitAt(n, place);
        if (d === 0 && idx < 4) return null;
        const val = placeVal(n, place);
        return { id: `2cL2:${n}:${place}`, n, place, pIdx: PLACES.indexOf(place), d, val };
      });
      L2.forEach((p, i) => ctx.rec(2, i + 1, `Place & value of ${p.d} in ${p.n}`, `${PL_LABS[p.pIdx]}, value ${p.val}`));

      const L3 = ctx.gen(4, (rng, idx) => {
        if (idx < 2) {
          const h = rng.int(1, 9), t = rng.int(0, 9), o = rng.int(0, 9);
          const n = h * 100 + t * 10 + o;
          const clues = rng.shuffle([`<b>${h}</b> in the hundreds place`, `<b>${t}</b> in the tens place`, `<b>${o}</b> in the ones place`]);
          return { id: `2cL3:rid:${n}`, kind: "rid", n, clues };
        }
        const d = rng.int(2, 9);
        const a1 = rng.int(1, 9), a2 = rng.int(1, 9);
        if (a1 === d || a2 === d || a1 === a2) return null;
        const num1 = d * 100 + a1 * 10 + a2;
        const num2 = a1 * 100 + d * 10 + a2;
        return { id: `2cL3:cmp:${d}:${num1}:${num2}`, kind: "cmp", d, num1, num2, v1: d * 100, v2: d * 10 };
      });
      L3.forEach((p, i) => {
        if (p.kind === "rid") ctx.rec(3, i + 1, `Riddle number (${p.clues.map(c => c.replace(/<[^>]+>/g, "")).join(", ")})`, String(p.n));
        else ctx.rec(3, i + 1, `Value of ${p.d} in ${p.num1} vs ${p.num2}`, `${p.v1} and ${p.v2}`);
      });

      return {
        1: sheet(G, ctx, 1, "Place of Each Digit", "Ones, tens, and hundreds",
          "Click the place (Hundreds, Tens, or Ones) of the underlined digit in each number.",
          key => grid(L1.map((p, i) => qcell(i + 1, `<span class="big-eq">${underlineDigit(p.n, p.place)}</span>`,
            choice(key, PL_LABS, p.pIdx)
          )), 2),
          `<b>4<u>8</u>2</b> → The 8 is in the <span class="key">Tens</span> place.`),

        2: sheet(G, ctx, 2, "Place and Value of Digits", "Distinguishing place name vs. digit value",
          "For each underlined digit, click its place AND type its value.",
          key => grid(L2.map((p, i) => qcell(i + 1, `<span class="big-eq">${underlineDigit(p.n, p.place)}</span>`,
            `${choice(key, PL_LABS, p.pIdx)}<div class="qrow"><b>Value:</b> ${inp(key, String(p.val), { sm: true, size: 4 })}</div>`
          )), 2),
          `<b><u>6</u>35</b> → Place: <span class="key">Hundreds</span> · Value: <span class="key">600</span>`),

        3: sheet(G, ctx, 3, "Place Value Riddles & Comparisons", "Reasoning about digit positions",
          "Solve the place-value riddles and compare the values of the same digit in different places.",
          key => vlist(L3.map((p, i) => {
            if (p.kind === "rid") {
              return `<div class="qhead"><span class="qn">${i + 1})</span><span>Mystery Number: I have ${p.clues.join(", ")}. What 3-digit number am I?</span></div>` +
                `<div class="qrow"><b>Mystery number:</b> ${inp(key, String(p.n), { sm: true, size: 5 })}</div>`;
            }
            return `<div class="qhead"><span class="qn">${i + 1})</span><span>Compare the digit <b>${p.d}</b> in <b>${p.num1}</b> and <b>${p.num2}</b>.</span></div>` +
              `<div class="qrow">In ${p.num1}, the ${p.d} has value ${inp(key, String(p.v1), { sm: true, size: 4 })}. In ${p.num2}, the ${p.d} has value ${inp(key, String(p.v2), { sm: true, size: 4 })}.</div>`;
          })),
          `In <b>742</b>, 7 is worth <span class="key">700</span>. In <b>472</b>, 7 is worth <span class="key">70</span>.`)
      };
    }
  });

  // ============================================================================
  // 2.NS.2.d — Explain ten-to-one relationships among ones, tens, and hundreds
  // ============================================================================
  register({
    code: "2.NS.2.d",
    strand: "NS",
    title: "Ten-to-One Place Value Trades",
    levels: [
      "Trade Ones, Tens, and Hundreds (10-to-1)",
      "Equivalent Place Value Groups (to 900)",
      "Trading Stories & Regrouping"
    ],
    build(ctx) {
      const L1 = ctx.gen(6, (rng, idx) => {
        if (idx < 2) {
          const t = rng.int(1, 9);
          return { id: `2dL1:o2t:${t}`, q: `<b>${t * 10} ones</b> = ___ tens`, ans: t, unit: "tens" };
        }
        if (idx < 4) {
          const h = rng.int(1, 9);
          return { id: `2dL1:t2h:${h}`, q: `<b>${h * 10} tens</b> = ___ hundreds`, ans: h, unit: "hundreds" };
        }
        const h = rng.int(1, 9);
        return { id: `2dL1:h2t:${h}`, q: `<b>${h} hundreds</b> = ___ tens`, ans: h * 10, unit: "tens" };
      });
      L1.forEach((p, i) => ctx.rec(1, i + 1, p.q.replace(/<[^>]+>/g, ""), `${p.ans} ${p.unit}`));

      const L2 = ctx.gen(6, (rng, idx) => {
        const mode = idx % 4;
        if (mode === 0) {
          const h = rng.int(2, 9);
          return { id: `2dL2:h2o:${h}`, prompt: `<b>${h} hundreds</b> = `, ans: h * 100, suffix: "ones" };
        }
        if (mode === 1) {
          const t = rng.int(2, 9);
          return { id: `2dL2:t2o:${t}`, prompt: `<b>${t} tens</b> = `, ans: t * 10, suffix: "ones" };
        }
        if (mode === 2) {
          const h = rng.int(1, 8);
          return { id: `2dL2:o2h:${h}`, prompt: `<b>${h * 100} ones</b> = `, ans: h, suffix: "hundreds" };
        }
        const h = rng.int(1, 8), t = rng.int(1, 9);
        return { id: `2dL2:ht2t:${h}:${t}`, prompt: `<b>${h} hundreds + ${t} tens</b> = `, ans: h * 10 + t, suffix: "tens" };
      });
      L2.forEach((p, i) => ctx.rec(2, i + 1, `${p.prompt.replace(/<[^>]+>/g, "")}___ ${p.suffix}`, `${p.ans} ${p.suffix}`));

      const L3 = ctx.gen(4, (rng, idx) => {
        const name = rng.pick(NAMES);
        if (idx < 2) {
          const extra = rng.int(1, 9);
          const tens = 10 + extra;
          return { id: `2dL3:t:${name}:${tens}`, kind: "t", name, tens, h: 1, remT: extra, total: tens * 10 };
        }
        const tBase = rng.int(2, 7), extra = rng.int(1, 9);
        const ones = 10 + extra;
        return { id: `2dL3:o:${name}:${tBase}:${ones}`, kind: "o", name, tBase, ones, newT: tBase + 1, remO: extra, total: tBase * 10 + ones };
      });
      L3.forEach((p, i) => {
        if (p.kind === "t") ctx.rec(3, i + 1, `${p.name} trades ${p.tens} tens`, `1 hundred, ${p.remT} tens (${p.total})`);
        else ctx.rec(3, i + 1, `${p.name} has ${p.tBase} tens and ${p.ones} ones; trade 10 ones`, `${p.newT} tens, ${p.remO} ones (${p.total})`);
      });

      return {
        1: sheet(G, ctx, 1, "Ten-to-One Place Value Trades", "10 ones = 1 ten · 10 tens = 1 hundred",
          "Use ten-to-one trades to fill in each missing number.",
          key => grid(L1.map((p, i) => qcell(i + 1, "Complete the trade:",
            `<div class="qrow">${p.q.replace("___", inp(key, String(p.ans), { sm: true, size: 4 }))}</div>`
          )), 2),
          `<b>10 ones = 1 ten</b> &nbsp;|&nbsp; <b>10 tens = 1 hundred</b> &nbsp;|&nbsp; <b>30 tens =</b> <span class="key">3</span> <b>hundreds</b>`),

        2: sheet(G, ctx, 2, "Equivalent Place Value Trades", "Converting ones, tens, and hundreds",
          "Trade between ones, tens, and hundreds to complete each equation.",
          key => grid(L2.map((p, i) => qcell(i + 1, "Find the equivalent amount:",
            `<div class="qrow">${p.prompt}${inp(key, String(p.ans), { sm: true, size: 4 })} <b>${p.suffix}</b></div>`
          )), 2),
          `<b>2 hundreds + 5 tens</b> = <span class="key">25</span> <b>tens</b>`),

        3: sheet(G, ctx, 3, "Trading Blocks Word Problems", "Applying 10-to-1 regrouping",
          "Trade 10 ones for 1 ten or 10 tens for 1 hundred to solve each problem.",
          key => vlist(L3.map((p, i) => {
            if (p.kind === "t") {
              return `<div class="qhead"><span class="qn">${i + 1})</span><span>${p.name} has <b>${p.tens} tens rods</b>. ${p.name} trades 10 tens rods for 1 hundreds flat.</span></div>` +
                `<div class="qrow">Now ${p.name} has ${inp(key, "1", { sm: true, size: 2 })} hundred and ${inp(key, String(p.remT), { sm: true, size: 2 })} tens = <b>${inp(key, String(p.total), { sm: true, size: 4 })}</b> total.</div>`;
            }
            return `<div class="qhead"><span class="qn">${i + 1})</span><span>${p.name} has <b>${p.tBase} tens</b> and <b>${p.ones} ones</b>. ${p.name} trades 10 ones for 1 ten.</span></div>` +
              `<div class="qrow">Now ${p.name} has ${inp(key, String(p.newT), { sm: true, size: 2 })} tens and ${inp(key, String(p.remO), { sm: true, size: 2 })} ones = <b>${inp(key, String(p.total), { sm: true, size: 4 })}</b> total.</div>`;
          })),
          `14 tens → trade 10 tens for 1 hundred → <span class="key">1</span> hundred, <span class="key">4</span> tens = <span class="key">140</span>.`)
      };
    }
  });

  // ============================================================================
  // 2.NS.2.e — Compose and decompose whole numbers up to 200 in multiple ways
  // ============================================================================
  register({
    code: "2.NS.2.e",
    strand: "NS",
    title: "Compose and Decompose Numbers (to 200)",
    levels: [
      "Compose Numbers from Ungrouped Tens & Ones",
      "Decompose Numbers in Two Different Ways (to 200)",
      "Choose All Equivalent Representations (to 200)"
    ],
    build(ctx) {
      const L1 = ctx.gen(6, (rng, idx) => {
        if (idx < 3) {
          const t = rng.int(2, 8), o = rng.int(11, 19);
          const n = t * 10 + o;
          return { id: `2eL1:to:${t}:${o}`, text: `<b>${t} tens + ${o} ones</b>`, n };
        }
        const h = 1, t = rng.int(0, 7), o = rng.int(11, 19);
        const n = h * 100 + t * 10 + o;
        if (n > 200) return null;
        return { id: `2eL1:hto:${t}:${o}`, text: `<b>1 hundred + ${t} tens + ${o} ones</b>`, n };
      });
      L1.forEach((p, i) => ctx.rec(1, i + 1, `Compose ${p.text.replace(/<[^>]+>/g, "")}`, String(p.n)));

      const L2 = ctx.gen(6, (rng, idx) => {
        if (idx < 3) {
          const t = rng.int(3, 9), o = rng.int(1, 9);
          const n = t * 10 + o;
          return { id: `2eL2:2d:${n}`, kind: "2d", n, t, o, altT: t - 1, altO: o + 10 };
        }
        const t = rng.int(1, 8), o = rng.int(1, 9);
        const n = 100 + t * 10 + o;
        return { id: `2eL2:3d:${n}`, kind: "3d", n, t, o, altTens: 10 + t };
      });
      L2.forEach((p, i) => {
        if (p.kind === "2d") ctx.rec(2, i + 1, `${p.n} = ${p.altT} tens + ___ ones`, String(p.altO));
        else ctx.rec(2, i + 1, `${p.n} = ___ tens + ${p.o} ones`, String(p.altTens));
      });

      const L3 = ctx.gen(4, rng => {
        const t = rng.int(2, 8), o = rng.int(1, 8);
        const n = 100 + t * 10 + o;
        const good1 = `1 hundred + ${t} tens + ${o} ones`;
        const good2 = `${10 + t} tens + ${o} ones`;
        const good3 = `1 hundred + ${t - 1} tens + ${o + 10} ones`;
        const bad1 = `1 hundred + ${o} tens + ${t} ones`;
        const bad2 = `${t} tens + ${10 + o} ones`;
        const pickedGood = rng.shuffle([good1, good2, good3]).slice(0, 2);
        const opts = rng.shuffle([...pickedGood, bad1, bad2]);
        const cIdxs = opts.map((s, i) => (pickedGood.includes(s) ? i : -1)).filter(i => i >= 0);
        return { id: `2eL3:${n}`, n, opts, cIdxs };
      });
      L3.forEach((p, i) => ctx.rec(3, i + 1, `Select all ways to make ${p.n}`, p.cIdxs.map(k => p.opts[k]).join(" ; ")));

      return {
        1: sheet(G, ctx, 1, "Compose Numbers up to 200", "Regrouping extra ones into tens",
          "Add the hundreds, tens, and ones to find each standard number.",
          key => grid(L1.map((p, i) => qcell(i + 1, p.text,
            `<div class="qrow"><b>= </b>${inp(key, String(p.n), { sm: true, size: 5 })}</div>`
          )), 2),
          `<b>3 tens + 14 ones</b> = 30 + 14 = <span class="key">44</span>`),

        2: sheet(G, ctx, 2, "Decompose Numbers in Two Ways", "Flexible regrouping up to 200",
          "Fill in each missing number to show a second equivalent way to build the number.",
          key => grid(L2.map((p, i) => qcell(i + 1, `Two ways to make <b>${p.n}</b>:`,
            p.kind === "2d"
              ? `<div class="small">${p.t} tens + ${p.o} ones</div><div class="qrow"><b>${p.altT} tens +</b> ${inp(key, String(p.altO), { sm: true, size: 3 })} <b>ones</b></div>`
              : `<div class="small">1 hundred + ${p.t} tens + ${p.o} ones</div><div class="qrow">${inp(key, String(p.altTens), { sm: true, size: 3 })} <b>tens + ${p.o} ones</b></div>`
          )), 2),
          `<b>136</b> = 1 hundred + 3 tens + 6 ones = <span class="key">13</span> <b>tens + 6 ones</b>`),

        3: sheet(G, ctx, 3, "Multiple Ways to Build a Number", "Selecting equivalent decompositions (to 200)",
          "Click ALL representations that equal the given number. (Each problem has TWO correct answers.)",
          key => vlist(L3.map((p, i) =>
            `<div class="qhead"><span class="qn">${i + 1})</span><span>Select all ways to make <b>${p.n}</b>:</span></div>` +
            `<div class="qrow">${choice(key, p.opts, p.cIdxs, true)}</div>`
          )),
          `<b>142</b> = <span class="key">14 tens + 2 ones</span> and <span class="key">1 hundred + 3 tens + 12 ones</span>.`)
      };
    }
  });

  // ============================================================================
  // 2.NS.2.f — Plot numbers up to 100 on a number line with benchmarks
  // ============================================================================
  register({
    code: "2.NS.2.f",
    strand: "NS",
    title: "Plot Numbers on a Number Line (to 100)",
    levels: [
      "Plot Multiples of 5 & 10 on a 0–100 Number Line",
      "Plot Exact Numbers on Benchmark Number Lines",
      "Read Mystery Points & Plot Two Numbers"
    ],
    build(ctx) {
      const L1 = ctx.gen(4, rng => {
        const target = rng.int(1, 19) * 5;
        return { id: `2fL1:${target}`, target };
      });
      L1.forEach((p, i) => ctx.rec(1, i + 1, `Plot ${p.target} on 0–100 number line (step 5)`, String(p.target)));

      const L2 = ctx.gen(4, rng => {
        const min = rng.int(0, 8) * 10;
        const max = min + 20;
        const target = rng.int(min + 1, max - 1);
        if (target % 5 === 0) return null;
        return { id: `2fL2:${min}:${target}`, min, max, target };
      });
      L2.forEach((p, i) => ctx.rec(2, i + 1, `Plot ${p.target} on ${p.min}–${p.max} number line`, String(p.target)));

      const L3 = ctx.gen(4, (rng, idx) => {
        if (idx < 2) {
          const min = rng.int(1, 7) * 10;
          const max = min + 20;
          const v = rng.int(min + 2, max - 2);
          if (v % 5 === 0) return null;
          return { id: `2fL3:rd:${min}:${v}`, kind: "read", min, max, v };
        }
        const a = rng.int(2, 8) * 5;
        const b = rng.int(11, 18) * 5;
        return { id: `2fL3:two:${a}:${b}`, kind: "two", a, b };
      });
      L3.forEach((p, i) => {
        if (p.kind === "read") ctx.rec(3, i + 1, `Identify point P on ${p.min}–${p.max} number line`, String(p.v));
        else ctx.rec(3, i + 1, `Plot ${p.a} and ${p.b} on 0–100 number line`, `${p.a} and ${p.b}`);
      });

      return {
        1: sheet(G, ctx, 1, "Plot Numbers on a 0–100 Number Line", "Using benchmarks of 5 and 10",
          "Click the number line to place a dot at each given number.",
          key => vlist(L1.map((p, i) =>
            `<div class="qhead"><span class="qn">${i + 1})</span><span>Plot <b>${p.target}</b> on the number line:</span></div>` +
            `<div class="qrow">${numberLineSvg({ min: 0, max: 100, step: 5, labelStep: 10, w: 460, h: 52, interactive: true, key, ans: [p.target], showVal: true })}</div>`
          )),
          `Each small tick is 5, and each labeled tick is 10. Click the tick at <b>65</b> (halfway between 60 and 70).`),

        2: sheet(G, ctx, 2, "Plot Numbers with Benchmarks of 5", "Zoomed number lines within 100",
          "Use the labeled benchmarks to click and plot each exact number on the number line.",
          key => vlist(L2.map((p, i) =>
            `<div class="qhead"><span class="qn">${i + 1})</span><span>Plot <b>${p.target}</b> on the number line:</span></div>` +
            `<div class="qrow">${numberLineSvg({ min: p.min, max: p.max, step: 1, labelStep: 5, w: 460, h: 52, interactive: true, key, ans: [p.target], showVal: true })}</div>`
          )),
          `To plot <b>37</b>, find 35 and count 2 ticks to the right.`),

        3: sheet(G, ctx, 3, "Read & Plot Benchmark Number Lines", "Locating one and two points up to 100",
          "In #1–#2, type the number shown by point P. In #3–#4, click the number line to plot BOTH numbers.",
          key => vlist(L3.map((p, i) => {
            if (p.kind === "read") {
              return `<div class="qhead"><span class="qn">${i + 1})</span><span>What number is shown by point <b>P</b>? &nbsp; <b>P =</b> ${inp(key, String(p.v), { sm: true, size: 4 })}</span></div>` +
                `<div class="qrow">${numberLineSvg({ min: p.min, max: p.max, step: 1, labelStep: 5, w: 460, h: 52, marks: [{ v: p.v, label: "P", color: "#1d4ed8" }] })}</div>`;
            }
            return `<div class="qhead"><span class="qn">${i + 1})</span><span>Plot BOTH <b>${p.a}</b> and <b>${p.b}</b> on the number line:</span></div>` +
              `<div class="qrow">${numberLineSvg({ min: 0, max: 100, step: 5, labelStep: 10, w: 460, h: 52, interactive: true, key, ans: [p.a, p.b], showVal: true })}</div>`;
          })),
          `Use nearby multiples of 5 or 10 as benchmarks to count forward or backward.`)
      };
    }
  });

  // ============================================================================
  // 2.NS.2.g — Compare two whole numbers (≤ 999) using words and >, <, =
  // ============================================================================
  register({
    code: "2.NS.2.g",
    strand: "NS",
    title: "Compare Whole Numbers (up to 999)",
    levels: [
      "Compare Numbers with Place Value (≤ 500)",
      "Compare 3-Digit Numbers Using <, =, > (≤ 999)",
      "Compare Words, Expanded Form & Stories"
    ],
    build(ctx) {
      const symOf = (a, b) => (a < b ? "<" : a > b ? ">" : "=");

      const L1 = ctx.gen(6, (rng, idx) => {
        let a, b;
        if (idx === 5) {
          a = rng.int(110, 490); b = a;
        } else {
          a = rng.int(45, 495);
          b = rng.int(45, 495);
          if (a === b) return null;
        }
        return { id: `2gL1:${a}:${b}`, a, b, sym: symOf(a, b) };
      });
      L1.forEach((p, i) => ctx.rec(1, i + 1, `${p.a} ___ ${p.b}`, p.sym));

      const L2 = ctx.gen(6, (rng, idx) => {
        let a, b;
        if (idx < 2) {
          // Same hundreds digit
          const h = rng.int(2, 9), d1 = rng.int(1, 9), d2 = rng.int(0, 9);
          if (d1 === d2) return null;
          a = h * 100 + d1 * 10 + d2;
          b = h * 100 + d2 * 10 + d1;
        } else if (idx < 4) {
          // Same hundreds and tens
          const h = rng.int(1, 9), t = rng.int(0, 9), o1 = rng.int(0, 9), o2 = rng.int(0, 9);
          if (o1 === o2) return null;
          a = h * 100 + t * 10 + o1;
          b = h * 100 + t * 10 + o2;
        } else if (idx === 4) {
          // Equal
          a = rng.int(120, 989); b = a;
        } else {
          // 2-digit vs 3-digit
          const x = rng.int(75, 99), y = rng.int(101, 220);
          [a, b] = rng.next() < 0.5 ? [x, y] : [y, x];
        }
        return { id: `2gL2:${a}:${b}`, a, b, sym: symOf(a, b) };
      });
      L2.forEach((p, i) => ctx.rec(2, i + 1, `${p.a} ___ ${p.b}`, p.sym));

      const WORD_CMP = ["is less than", "is equal to", "is greater than"];
      const L3 = ctx.gen(4, (rng, idx) => {
        if (idx < 2) {
          const a = rng.int(120, 985);
          const b = idx === 0 ? a : a + rng.pick([-10, 10, -100, 100, -1, 1]);
          if (b < 100 || b > 999) return null;
          const sym = symOf(a, b);
          const wIdx = sym === "<" ? 0 : sym === "=" ? 1 : 2;
          return { id: `2gL3:exp:${a}:${b}`, kind: "exp", a, b, sym, wIdx };
        }
        const [n1, n2] = pickNames(rng, 2);
        const a = rng.int(150, 950), b = rng.int(150, 950);
        if (a === b) return null;
        const sym = symOf(a, b);
        const winner = a > b ? n1 : n2;
        return { id: `2gL3:st:${n1}:${a}:${b}`, kind: "story", n1, n2, a, b, sym, winner };
      });
      L3.forEach((p, i) => {
        if (p.kind === "exp") ctx.rec(3, i + 1, `Compare ${expandedForm(p.a)} and ${p.b}`, `${WORD_CMP[p.wIdx]} (${p.sym})`);
        else ctx.rec(3, i + 1, `${p.n1} has ${p.a} points, ${p.n2} has ${p.b} points`, `${p.a} ${p.sym} ${p.b}; ${p.winner} has more`);
      });

      return {
        1: sheet(G, ctx, 1, "Compare Whole Numbers", "Using <, =, and >",
          "Click each circle to choose < (less than), = (equal to), or > (greater than).",
          key => grid(L1.map((p, i) => qcell(i + 1, "Compare the numbers:",
            `<div class="qrow big-eq" style="justify-content:center;width:100%"><span>${p.a}</span> ${cmp(key, p.sym)} <span>${p.b}</span></div>`, true
          )), 2),
          `<b>248</b> <span class="cmp-circ key">&lt;</span> <b>315</b> <span class="small">(2 hundreds &lt; 3 hundreds)</span>`),

        2: sheet(G, ctx, 2, "Compare 3-Digit Numbers (to 999)", "Comparing hundreds, tens, then ones",
          "Compare each pair of numbers by checking hundreds first, then tens, then ones.",
          key => grid(L2.map((p, i) => qcell(i + 1, "Click the circle for <, =, or >:",
            `<div class="qrow big-eq" style="justify-content:center;width:100%"><span>${p.a}</span> ${cmp(key, p.sym)} <span>${p.b}</span></div>`, true
          )), 2),
          `<b>642</b> <span class="cmp-circ key">&gt;</span> <b>624</b> <span class="small">(same hundreds; 4 tens &gt; 2 tens)</span>`),

        3: sheet(G, ctx, 3, "Compare with Words, Expanded Form & Stories", "Applying place-value comparison up to 999",
          "Choose the comparison phrase or symbol for each problem.",
          key => vlist(L3.map((p, i) => {
            if (p.kind === "exp") {
              return `<div class="qhead"><span class="qn">${i + 1})</span><span>Compare <b>${expandedForm(p.a)}</b> and <b>${p.b}</b>:</span></div>` +
                `<div class="qrow"><b>${expandedForm(p.a)}</b> ${choice(key, WORD_CMP, p.wIdx)} <b>${p.b}</b> &nbsp; ${cmp(key, p.sym)}</div>`;
            }
            return `<div class="qhead"><span class="qn">${i + 1})</span><span>${p.n1} read <b>${p.a}</b> pages and ${p.n2} read <b>${p.b}</b> pages. Compare the numbers and choose who read more:</span></div>` +
              `<div class="qrow"><b>${p.a}</b> ${cmp(key, p.sym)} <b>${p.b}</b> &nbsp; <b>Read more:</b> ${choice(key, [p.n1, p.n2], p.winner === p.n1 ? 0 : 1)}</div>`;
          })),
          `<b>400 + 30 + 8</b> <span class="key">is less than</span> <b>483</b> (<span class="key">&lt;</span>)`)
      };
    }
  });

  // ============================================================================
  // 2.NS.2.h — Order up to three whole numbers (≤ 999)
  // ============================================================================
  register({
    code: "2.NS.2.h",
    strand: "NS",
    title: "Order Three Whole Numbers (up to 999)",
    levels: [
      "Order 3 Numbers: Least to Greatest (≤ 200)",
      "Order 3 Numbers up to 999 (Both Directions)",
      "Order Tricky 3-Digit Numbers in Context"
    ],
    build(ctx) {
      const L1 = ctx.gen(4, rng => {
        const nums = [];
        while (nums.length < 3) {
          const v = rng.int(18, 199);
          if (!nums.includes(v)) nums.push(v);
        }
        const sorted = nums.slice().sort((a, b) => a - b).map(String);
        const shown = shuffleDifferent(rng, sorted);
        return { id: `2hL1:${sorted.join(",")}`, shown, sorted };
      });
      L1.forEach((p, i) => ctx.rec(1, i + 1, `Order ${p.shown.join(", ")} least → greatest`, p.sorted.join(", ")));

      const L2 = ctx.gen(4, (rng, idx) => {
        const asc = idx < 2;
        const nums = [];
        while (nums.length < 3) {
          const v = rng.int(105, 995);
          if (!nums.includes(v)) nums.push(v);
        }
        const sorted = nums.slice().sort((a, b) => (asc ? a - b : b - a)).map(String);
        const shown = shuffleDifferent(rng, sorted);
        return { id: `2hL2:${asc}:${sorted.join(",")}`, asc, shown, sorted, label: asc ? "Least → Greatest" : "Greatest → Least" };
      });
      L2.forEach((p, i) => ctx.rec(2, i + 1, `Order ${p.shown.join(", ")} (${p.label})`, p.sorted.join(", ")));

      const L3 = ctx.gen(4, (rng, idx) => {
        const asc = idx % 2 === 0;
        const h = rng.int(2, 8), a = rng.int(1, 8), b = rng.int(0, 9);
        if (a === b) return null;
        const n1 = h * 100 + a * 10 + b;
        const n2 = h * 100 + b * 10 + a;
        const n3 = h * 100 + a * 10 + ((b + 3) % 10);
        if (n1 === n2 || n1 === n3 || n2 === n3) return null;
        const sorted = [n1, n2, n3].sort((x, y) => (asc ? x - y : y - x)).map(String);
        const shown = shuffleDifferent(rng, sorted);
        const ctxName = rng.pick(["game scores", "sticker counts", "book page counts", "penny jars"]);
        return { id: `2hL3:${asc}:${sorted.join(",")}`, asc, ctxName, shown, sorted, label: asc ? "Least → Greatest" : "Greatest → Least" };
      });
      L3.forEach((p, i) => ctx.rec(3, i + 1, `Order ${p.ctxName} ${p.shown.join(", ")} (${p.label})`, p.sorted.join(", ")));

      return {
        1: sheet(G, ctx, 1, "Order Three Numbers (Least to Greatest)", "Numbers up to 200",
          "Drag (or click) the number chips into the boxes from LEAST to GREATEST.",
          key => vlist(L1.map((p, i) =>
            `<div class="qhead"><span class="qn">${i + 1})</span><span>Put these three numbers in order from <b>least to greatest</b>:</span></div>` +
            ord(key, p.shown, p.sorted, "Least → Greatest")
          )),
          `142, 89, 124 → Least → Greatest: <span class="key">89 , 124 , 142</span>`),

        2: sheet(G, ctx, 2, "Order Three 3-Digit Numbers (to 999)", "Least to greatest & greatest to least",
          "Read each direction carefully! Drag or click the chips into the correct order.",
          key => vlist(L2.map((p, i) =>
            `<div class="qhead"><span class="qn">${i + 1})</span><span>Order these numbers from <b>${p.asc ? "least to greatest" : "greatest to least"}</b>:</span></div>` +
            ord(key, p.shown, p.sorted, p.label)
          )),
          `Greatest → Least: <b>715, 480, 751</b> → <span class="key">751 , 715 , 480</span>`),

        3: sheet(G, ctx, 3, "Order Close 3-Digit Numbers", "Comparing tens and ones when hundreds match",
          "Look closely at the tens and ones digits to order each set of three numbers.",
          key => vlist(L3.map((p, i) =>
            `<div class="qhead"><span class="qn">${i + 1})</span><span>Order these three ${p.ctxName} from <b>${p.asc ? "least to greatest" : "greatest to least"}</b>:</span></div>` +
            ord(key, p.shown, p.sorted, p.label)
          )),
          `<b>508, 580, 518</b> (Least → Greatest) → <span class="key">508 , 518 , 580</span>`)
      };
    }
  });

  // ============================================================================
  // 2.NS.2 — Parent Summary (2.NS.2.a..h)
  // ============================================================================
  register({
    code: "2.NS.2",
    strand: "NS",
    title: "Place Value, Number Lines, Comparing & Ordering Review",
    parent: ["2.NS.2.a","2.NS.2.b","2.NS.2.c","2.NS.2.d","2.NS.2.e","2.NS.2.f","2.NS.2.g","2.NS.2.h"],
    levels: [
      "Mixed Review: Models, Forms & Place Value",
      "Mixed Review: Regrouping, Number Lines & Comparing",
      "Mixed Review: Complete 3-Digit Number Sense"
    ],
    build(ctx) {
      const L1 = ctx.gen(1, rng => {
        const m = rng.int(1, 5) * 100 + rng.int(1, 6) * 10 + rng.int(1, 8);
        const ef = rng.int(125, 989);
        const pv = rng.int(112, 989);
        const pvPlace = rng.pick(["hundreds", "tens", "ones"]);
        const trH = rng.int(2, 8);
        const c1 = rng.int(120, 890), c2 = rng.int(120, 890);
        if (c1 === c2) return null;
        return { id: `2pL1:${m}:${ef}:${pv}:${trH}:${c1}:${c2}`, m, ef, pv, pvPlace, trH, c1, c2, sym: c1 < c2 ? "<" : ">" };
      })[0];
      ctx.rec(1, 1, `Base-10 model value`, String(L1.m));
      ctx.rec(1, 2, `Standard form of ${expandedForm(L1.ef)}`, String(L1.ef));
      ctx.rec(1, 3, `Value of ${digitAt(L1.pv, L1.pvPlace)} in ${L1.pv}`, String(placeVal(L1.pv, L1.pvPlace)));
      ctx.rec(1, 4, `${L1.trH} hundreds = ___ tens`, String(L1.trH * 10));
      ctx.rec(1, 5, `Compare ${L1.c1} and ${L1.c2}`, L1.sym);
      ctx.rec(1, 6, `Word form of ${L1.m}`, wordNum(L1.m));

      const L2 = ctx.gen(1, rng => {
        const t = rng.int(3, 8), o = rng.int(12, 18);
        const comp = t * 10 + o;
        const decT = rng.int(2, 8), decO = rng.int(1, 8);
        const decN = 100 + decT * 10 + decO;
        const nlTarget = rng.int(2, 18) * 5;
        const ordArr = [rng.int(110, 390), rng.int(400, 690), rng.int(700, 990)];
        const sorted = ordArr.slice().sort((a, b) => a - b).map(String);
        const shown = shuffleDifferent(rng, sorted);
        return { id: `2pL2:${comp}:${decN}:${nlTarget}:${sorted.join(",")}`, t, o, comp, decN, decT, decO, nlTarget, shown, sorted };
      })[0];
      ctx.rec(2, 1, `${L2.t} tens + ${L2.o} ones`, String(L2.comp));
      ctx.rec(2, 2, `${L2.decN} = ___ tens + ${L2.decO} ones`, String(10 + L2.decT));
      ctx.rec(2, 3, `Plot ${L2.nlTarget} on 0–100 number line`, String(L2.nlTarget));
      ctx.rec(2, 4, `Order ${L2.shown.join(", ")} least → greatest`, L2.sorted.join(", "));

      const L3 = ctx.gen(1, rng => {
        const h = rng.int(2, 8), a = rng.int(1, 8), b = rng.int(1, 9);
        if (a === b) return null;
        const n1 = h * 100 + a * 10 + b;
        const n2 = h * 100 + b * 10 + a;
        const n3 = h * 100 + a * 10 + ((b + 2) % 10);
        if (n1 === n3 || n2 === n3) return null;
        const sorted = [n1, n2, n3].sort((x, y) => y - x).map(String);
        const shown = shuffleDifferent(rng, sorted);
        const nlMin = rng.int(2, 7) * 10;
        const nlV = nlMin + rng.pick([3, 7, 12, 16]);
        return { id: `2pL3:${n1}:${n2}:${nlV}`, n1, n2, sym: n1 < n2 ? "<" : ">", shown, sorted, nlMin, nlV };
      })[0];
      ctx.rec(3, 1, `Expanded form of ${L3.n1}`, expandedForm(L3.n1));
      ctx.rec(3, 2, `Compare ${L3.n1} and ${L3.n2}`, L3.sym);
      ctx.rec(3, 3, `Plot ${L3.nlV} on ${L3.nlMin}–${L3.nlMin + 20} number line`, String(L3.nlV));
      ctx.rec(3, 4, `Order ${L3.shown.join(", ")} greatest → least`, L3.sorted.join(", "));

      return {
        1: sheet(G, ctx, 1, "Place Value & Comparing Review", "SOL 2.NS.2 Core Practice",
          "Answer all six place-value, base-10, and comparison problems.",
          key => grid([
            qcell(1, "Write the number shown:", `${baseTenSvg(L1.m, { scale: 0.65 })}<div class="qrow">${inp(key, String(L1.m), { sm: true, size: 4 })}</div>`),
            qcell(2, `Standard form of <b>${expandedForm(L1.ef)}</b>:`, `<div class="qrow">${inp(key, String(L1.ef), { sm: true, size: 5 })}</div>`),
            qcell(3, `Value of the underlined digit in <b>${underlineDigit(L1.pv, L1.pvPlace)}</b>:`, `<div class="qrow">${inp(key, String(placeVal(L1.pv, L1.pvPlace)), { sm: true, size: 5 })}</div>`),
            qcell(4, `<b>${L1.trH} hundreds</b> = ___ tens`, `<div class="qrow">${inp(key, String(L1.trH * 10), { sm: true, size: 4 })} tens</div>`),
            qcell(5, "Compare:", `<div class="qrow big-eq">${L1.c1} ${cmp(key, L1.sym)} ${L1.c2}</div>`),
            qcell(6, `Write <b>${L1.m}</b> in word form:`, `<div class="qrow">${inp(key, wordNum(L1.m), { sm: true, size: 18 })}</div>`)
          ], 2),
          `Check hundreds first, then tens, then ones.`),

        2: sheet(G, ctx, 2, "Regrouping, Number Lines & Ordering", "SOL 2.NS.2 On-Level Review",
          "Compose and decompose numbers, plot on a number line, and order three numbers.",
          key => vlist([
            `<div class="qhead"><span class="qn">1)</span><span>Compose: <b>${L2.t} tens + ${L2.o} ones</b> = ${inp(key, String(L2.comp), { sm: true, size: 5 })}</span></div>`,
            `<div class="qhead"><span class="qn">2)</span><span>Decompose: <b>${L2.decN}</b> = ${inp(key, String(10 + L2.decT), { sm: true, size: 3 })} tens + ${L2.decO} ones</span></div>`,
            `<div class="qhead"><span class="qn">3)</span><span>Click to plot <b>${L2.nlTarget}</b> on the number line:</span></div>` +
            `<div class="qrow">${numberLineSvg({ min: 0, max: 100, step: 5, labelStep: 10, w: 460, h: 52, interactive: true, key, ans: [L2.nlTarget], showVal: true })}</div>`,
            `<div class="qhead"><span class="qn">4)</span><span>Order these numbers from <b>least to greatest</b>:</span></div>` +
            ord(key, L2.shown, L2.sorted, "Least → Greatest")
          ]),
          `1 hundred = 10 tens, so <b>145 = 14 tens + 5 ones</b>.`),

        3: sheet(G, ctx, 3, "3-Digit Number Sense Challenge", "SOL 2.NS.2 Comprehensive Review",
          "Show mastery of expanded form, comparison, benchmark number lines, and ordering.",
          key => vlist([
            `<div class="qhead"><span class="qn">1)</span><span>Write <b>${L3.n1}</b> in expanded form: ${inp(key, expandedForm(L3.n1), { sm: true, size: 14 })}</span></div>`,
            `<div class="qhead"><span class="qn">2)</span><span>Compare using &lt;, =, or &gt;: &nbsp; <b style="font-size:15pt">${L3.n1}</b> ${cmp(key, L3.sym)} <b style="font-size:15pt">${L3.n2}</b></span></div>`,
            `<div class="qhead"><span class="qn">3)</span><span>Click to plot <b>${L3.nlV}</b> on the benchmark number line:</span></div>` +
            `<div class="qrow">${numberLineSvg({ min: L3.nlMin, max: L3.nlMin + 20, step: 1, labelStep: 5, w: 460, h: 52, interactive: true, key, ans: [L3.nlV], showVal: true })}</div>`,
            `<div class="qhead"><span class="qn">4)</span><span>Order from <b>greatest to least</b>:</span></div>` +
            ord(key, L3.shown, L3.sorted, "Greatest → Least")
          ]),
          `When hundreds digits match, compare tens, then ones.`)
      };
    }
  });

  // ============================================================================
  // 2.NS.3.a — Model and describe fractions as equal-size parts of a whole
  // ============================================================================
  register({
    code: "2.NS.3.a",
    strand: "NS",
    title: "Equal Parts & Shading Fractions",
    levels: [
      "Identify Equal vs. Unequal Parts",
      "Click to Shade Fractions (Halves to Eighths)",
      "Fair-Share Stories & Interactive Shading"
    ],
    build(ctx) {
      const L1 = ctx.gen(6, (rng, idx) => {
        const equal = idx % 2 === 0;
        const d = equal ? rng.pick(FRAC_DENOMS) : rng.pick([2, 3, 4, 6]);
        const kind = rng.pick(["bar", "circle"]);
        return { id: `3aL1:${equal}:${d}:${kind}:${idx}`, equal, d, kind };
      });
      L1.forEach((p, i) => ctx.rec(1, i + 1, `Shape (${p.kind}, ${p.d} parts): Equal or Not equal?`, p.equal ? `Equal parts (${PART_PLUR[p.d]})` : "Not equal parts"));

      const L2 = ctx.gen(6, (rng, idx) => {
        const d = FRAC_DENOMS[idx % FRAC_DENOMS.length];
        const n = rng.int(1, d - 1);
        const kind = idx % 2 === 0 ? "bar" : "circle";
        return { id: `3aL2:${n}/${d}:${kind}`, n, d, kind };
      });
      L2.forEach((p, i) => ctx.rec(2, i + 1, `Shade ${p.n}/${p.d} (${fracWord(p.n, p.d)})`, `${p.n} of ${p.d} equal parts shaded`));

      const foods = ["brownie", "sandwich", "granola bar", "pizza", "waffle", "pancake", "pie"];
      const L3 = ctx.gen(4, (rng, idx) => {
        const d = rng.pick([2, 3, 4, 6, 8]);
        const n = rng.int(1, Math.min(d - 1, 5));
        const food = rng.pick(foods);
        const name = rng.pick(NAMES);
        const kind = (food === "pizza" || food === "pie" || food === "waffle" || food === "pancake") ? "circle" : "bar";
        return { id: `3aL3:${name}:${food}:${n}/${d}`, name, food, n, d, kind };
      });
      L3.forEach((p, i) => ctx.rec(3, i + 1, `${p.name} cuts a ${p.food} into ${p.d} equal parts and eats ${p.n}. Fraction & shade?`, `${p.n}/${p.d} (${fracWord(p.n, p.d)})`));

      return {
        1: sheet(G, ctx, 1, "Equal vs. Unequal Parts", "Halves, thirds, fourths, sixths, and eighths",
          "Decide if each shape is split into EQUAL-size parts or NOT equal parts.",
          key => grid(L1.map((p, i) => {
            const svg = p.equal
              ? (p.kind === "bar" ? fractionBarSvg(0, p.d, { w: 152, h: 26 }) : fractionCircleSvg(0, p.d, { r: 26 }))
              : unequalShapeSvg(p.kind, p.d);
            return qcell(i + 1, "Are the parts equal?", `${svg}${choice(key, ["Equal parts", "Not equal parts"], p.equal ? 0 : 1)}`, true);
          }), 2),
          `${fractionBarSvg(0, 4, { w: 110, h: 20 })} <span class="key">Equal parts</span> (fourths) &nbsp;|&nbsp; ${unequalShapeSvg("bar", 3)} <span class="key">Not equal parts</span>`),

        2: sheet(G, ctx, 2, "Click to Shade Equal Parts", "Modeling halves, thirds, fourths, sixths & eighths",
          "Click parts of each shape to shade the fraction shown.",
          key => grid(L2.map((p, i) => qcell(i + 1, `Shade ${frac(p.n, p.d)} (<b>${fracWord(p.n, p.d)}</b>):`,
            p.kind === "bar"
              ? fractionBarSvg(p.n, p.d, { w: 185, h: 28, interactive: true, key })
              : fractionCircleSvg(p.n, p.d, { r: 30, interactive: true, key }),
            true
          )), 2),
          `Shade ${frac(3, 4)} (three fourths): ${fractionBarSvg(3, 4, { w: 120, h: 20 })}`),

        3: sheet(G, ctx, 3, "Fair-Share Fractions", "Describing and shading equal shares",
          "Read each fair-share story. Click the model to shade the share and name the equal parts.",
          key => vlist(L3.map((p, i) =>
            `<div class="qhead"><span class="qn">${i + 1})</span><span>${p.name} cuts a ${p.food} into <b>${p.d} equal parts</b> (${PART_PLUR[p.d]}) and eats <b>${p.n}</b> ${p.n === 1 ? "piece" : "pieces"}. Shade the fraction eaten and write it:</span></div>` +
            `<div class="qrow">${p.kind === "bar" ? fractionBarSvg(p.n, p.d, { w: 195, h: 26, interactive: true, key }) : fractionCircleSvg(p.n, p.d, { r: 27, interactive: true, key })} &nbsp; <b>Fraction:</b> ${inp(key, `${p.n}/${p.d}`, { sm: true, size: 5 })}</div>`
          )),
          `4 equal parts, 1 eaten → shade 1 part, write <span class="key">1/4</span>.`)
      };
    }
  });

  // ============================================================================
  // 2.NS.3.b — Relate number of equal parts to the size of each part
  // ============================================================================
  register({
    code: "2.NS.3.b",
    strand: "NS",
    title: "More Equal Parts Means Smaller Pieces",
    levels: [
      "Compare Piece Sizes with Aligned Bars",
      "Relate Number of Parts to Piece Size",
      "Fair-Share Reasoning Stories"
    ],
    build(ctx) {
      const PAIRS = [];
      for (let i = 0; i < FRAC_DENOMS.length; i++) {
        for (let j = i + 1; j < FRAC_DENOMS.length; j++) PAIRS.push([FRAC_DENOMS[i], FRAC_DENOMS[j]]);
      }

      const L1 = ctx.gen(4, (rng, idx) => {
        const [a, b] = rng.pick(PAIRS);
        const [d1, d2] = rng.next() < 0.5 ? [a, b] : [b, a];
        const askLarger = idx % 2 === 0;
        const ansD = askLarger ? Math.min(d1, d2) : Math.max(d1, d2);
        return { id: `3bL1:${d1}:${d2}:${askLarger}`, d1, d2, askLarger, ansIdx: ansD === d1 ? 0 : 1, ansD };
      });
      L1.forEach((p, i) => ctx.rec(1, i + 1, `1/${p.d1} vs 1/${p.d2}: which piece is ${p.askLarger ? "LARGER" : "SMALLER"}?`, `1/${p.ansD}`));

      const L2 = ctx.gen(4, (rng, idx) => {
        const [a, b] = rng.pick(PAIRS);
        const [d1, d2] = rng.next() < 0.5 ? [a, b] : [b, a];
        const askSmaller = idx % 2 === 1;
        const ansD = askSmaller ? Math.max(d1, d2) : Math.min(d1, d2);
        return { id: `3bL2:${d1}:${d2}:${askSmaller}`, d1, d2, askSmaller, ansD, ansIdx: ansD === d1 ? 0 : 1 };
      });
      L2.forEach((p, i) => ctx.rec(2, i + 1, `Whole cut into ${p.d1} vs ${p.d2} equal parts: which gives ${p.askSmaller ? "smaller" : "larger"} pieces?`, `${p.d1 === p.ansD ? p.d1 : p.d2} parts (${PART_PLUR[p.ansD]})`));

      const L3 = ctx.gen(4, (rng, idx) => {
        const [n1, n2] = pickNames(rng, 2);
        const [a, b] = rng.pick(PAIRS);
        const [d1, d2] = rng.next() < 0.5 ? [a, b] : [b, a];
        const food = rng.pick(["pizza", "sub sandwich", "cake", "pie", "ribbon", "brownie pan"]);
        const askBigger = idx % 2 === 0;
        const winIdx = askBigger ? (d1 < d2 ? 0 : 1) : (d1 > d2 ? 0 : 1);
        const winner = winIdx === 0 ? n1 : n2;
        return { id: `3bL3:${n1}:${d1}:${d2}:${food}:${askBigger}`, n1, n2, d1, d2, food, askBigger, winIdx, winner };
      });
      L3.forEach((p, i) => ctx.rec(3, i + 1, `${p.n1} shares a ${p.food} into ${p.d1} equal pieces; ${p.n2} into ${p.d2}. Who gets a ${p.askBigger ? "larger" : "smaller"} piece?`, `${p.winner} (1/${p.winIdx === 0 ? p.d1 : p.d2})`));

      return {
        1: sheet(G, ctx, 1, "Comparing Piece Sizes", "More parts = smaller pieces",
          "Look at the two same-size bars. Click which fraction has the LARGER or SMALLER piece.",
          key => grid(L1.map((p, i) => qcell(i + 1, `Which piece is <b>${p.askLarger ? "LARGER" : "SMALLER"}</b>?`,
            `<div style="display:flex;flex-direction:column;gap:4px;align-items:center">` +
            `<div class="qrow">${fractionBarSvg(1, p.d1, { w: 165, h: 20 })} <b>${frac(1, p.d1)}</b></div>` +
            `<div class="qrow">${fractionBarSvg(1, p.d2, { w: 165, h: 20 })} <b>${frac(1, p.d2)}</b></div>` +
            `</div>${choice(key, [`1/${p.d1} (${PART_SING[p.d1]})`, `1/${p.d2} (${PART_SING[p.d2]})`], p.ansIdx)}`, true
          )), 2),
          `${fractionBarSvg(1, 2, { w: 90, h: 16 })} <b>1/2</b> is larger than ${fractionBarSvg(1, 4, { w: 90, h: 16 })} <b>1/4</b> because 2 parts is fewer than 4 parts.`),

        2: sheet(G, ctx, 2, "Number of Parts vs. Size of Each Part", "Reasoning without counting squares",
          "Remember: When the same whole is cut into MORE equal parts, each piece gets SMALLER.",
          key => vlist(L2.map((p, i) =>
            `<div class="qhead"><span class="qn">${i + 1})</span><span>Two identical cakes are cut equally: Cake A into <b>${p.d1} ${PART_PLUR[p.d1]}</b> and Cake B into <b>${p.d2} ${PART_PLUR[p.d2]}</b>. Which cake has <b>${p.askSmaller ? "SMALLER" : "LARGER"}</b> slices?</span></div>` +
            `<div class="qrow">${choice(key, [`Cake A (${p.d1} ${PART_PLUR[p.d1]})`, `Cake B (${p.d2} ${PART_PLUR[p.d2]})`], p.ansIdx)}</div>`
          )),
          `Cutting into 8 eighths makes <span class="key">smaller</span> slices than cutting into 3 thirds.`),

        3: sheet(G, ctx, 3, "Fair-Share Piece Size Stories", "Applying part-size relationships",
          "Read each story about two identical wholes. Choose who gets the larger or smaller piece.",
          key => vlist(L3.map((p, i) =>
            `<div class="qhead"><span class="qn">${i + 1})</span><span>${p.n1} cuts a ${p.food} into <b>${p.d1} equal pieces</b> and takes 1 piece. ${p.n2} cuts an identical ${p.food} into <b>${p.d2} equal pieces</b> and takes 1 piece. Who gets the <b>${p.askBigger ? "BIGGER" : "SMALLER"}</b> piece?</span></div>` +
            `<div class="qrow">${choice(key, [`${p.n1} (1/${p.d1})`, `${p.n2} (1/${p.d2})`], p.winIdx)}</div>`
          )),
          `Fewer equal shares = bigger pieces; more equal shares = smaller pieces.`)
      };
    }
  });

  // ============================================================================
  // 2.NS.3.c — Compose the whole from a given fractional part
  // ============================================================================
  register({
    code: "2.NS.3.c",
    strand: "NS",
    title: "Compose the Whole from Unit Fractions",
    levels: [
      "How Many Unit Parts Make 1 Whole?",
      "How Many More Parts Complete 1 Whole?",
      "Word Problems Composing 1 Whole"
    ],
    build(ctx) {
      const L1 = ctx.gen(5, (rng, idx) => {
        const d = FRAC_DENOMS[idx];
        const kind = idx % 2 === 0 ? "bar" : "circle";
        return { id: `3cL1:${d}:${kind}`, d, kind };
      });
      L1.forEach((p, i) => ctx.rec(1, i + 1, `How many 1/${p.d} pieces make 1 whole?`, `${p.d} pieces (${p.d}/${p.d})`));

      const L2 = ctx.gen(6, (rng, idx) => {
        const d = FRAC_DENOMS[idx % FRAC_DENOMS.length];
        const n = rng.int(1, d - 1);
        const needMore = d - n;
        const kind = idx % 2 === 0 ? "bar" : "circle";
        return { id: `3cL2:${n}/${d}:${kind}`, n, d, needMore, kind };
      });
      L2.forEach((p, i) => ctx.rec(2, i + 1, `${p.n}/${p.d} is shaded. How many more ${PART_PLUR[p.d]} to make 1 whole?`, `${p.needMore} (${p.needMore}/${p.d})`));

      const L3 = ctx.gen(4, (rng, idx) => {
        const name = rng.pick(NAMES);
        const d = rng.pick(FRAC_DENOMS);
        if (idx < 2) {
          const n = rng.int(1, d - 1);
          const task = rng.pick(["painted a fence", "read a book", "walked a trail", "colored a poster", "filled a garden bed"]);
          return { id: `3cL3:rem:${name}:${d}:${n}`, kind: "rem", name, d, n, rem: d - n, task };
        }
        const obj = rng.pick(["clay strip", "paper ribbon", "wooden block", "pizza slice", "quilt square"]);
        return { id: `3cL3:build:${name}:${d}:${obj}`, kind: "build", name, d, obj };
      });
      L3.forEach((p, i) => {
        if (p.kind === "rem") ctx.rec(3, i + 1, `${p.name} finished ${p.n}/${p.d}. How many more ${PART_PLUR[p.d]} to make 1 whole?`, `${p.rem}/${p.d} (${p.rem} ${p.rem === 1 ? PART_SING[p.d] : PART_PLUR[p.d]})`);
        else ctx.rec(3, i + 1, `One ${p.obj} is 1/${p.d} of 1 whole. How many make 1 whole?`, `${p.d} pieces (${p.d}/${p.d})`);
      });

      return {
        1: sheet(G, ctx, 1, "Making 1 Whole from Unit Fractions", "Counting how many equal parts build 1 whole",
          "Look at each shaded unit fraction. Type how many equal parts like this make 1 whole, and write the fraction for 1 whole.",
          key => grid(L1.map((p, i) => qcell(i + 1, `One piece is ${frac(1, p.d)} (one ${PART_SING[p.d]}):`,
            `${p.kind === "bar" ? fractionBarSvg(1, p.d, { w: 165, h: 24 }) : fractionCircleSvg(1, p.d, { r: 26 })}` +
            `<div class="qrow">${inp(key, String(p.d), { sm: true, size: 2 })} ${PART_PLUR[p.d]} = <b>1 whole</b> = ${inp(key, `${p.d}/${p.d}`, { sm: true, size: 4 })}</div>`, true
          )), 2),
          `${fractionBarSvg(1, 4, { w: 110, h: 18 })} <span class="key">4</span> fourths = <b>1 whole</b> = <span class="key">4/4</span>`),

        2: sheet(G, ctx, 2, "Complete the Whole", "Finding the missing fractional parts",
          "Count how many MORE unit parts are needed to make 1 whole.",
          key => grid(L2.map((p, i) => qcell(i + 1, `<b>${p.n}/${p.d}</b> is shaded. Complete 1 whole:`,
            `${p.kind === "bar" ? fractionBarSvg(p.n, p.d, { w: 165, h: 22 }) : fractionCircleSvg(p.n, p.d, { r: 25 })}` +
            `<div class="qrow">Need ${inp(key, String(p.needMore), { sm: true, size: 2 })} more = ${inp(key, `${p.needMore}/${p.d}`, { sm: true, size: 4 })}</div>`, true
          )), 2),
          `<b>3/8</b> shaded → need <span class="key">5</span> more eighths (<span class="key">5/8</span>) to make 8/8 = 1 whole.`),

        3: sheet(G, ctx, 3, "Composing 1 Whole Word Problems", "Building wholes from unit and non-unit parts",
          "Solve each problem about building 1 whole from equal fractional parts.",
          key => vlist(L3.map((p, i) => {
            if (p.kind === "rem") {
              return `<div class="qhead"><span class="qn">${i + 1})</span><span>${p.name} has finished ${frac(p.n, p.d)} of a project (${p.task}). How many more <b>${PART_PLUR[p.d]}</b> are needed to finish <b>1 whole</b>?</span></div>` +
                `<div class="qrow"><b>More parts needed:</b> ${inp(key, String(p.rem), { sm: true, size: 2 })} ${PART_PLUR[p.d]} &nbsp; <b>Fraction left:</b> ${inp(key, `${p.rem}/${p.d}`, { sm: true, size: 4 })}</div>`;
            }
            return `<div class="qhead"><span class="qn">${i + 1})</span><span>${p.name} holds one ${p.obj} that is ${frac(1, p.d)} of a whole. How many pieces of that exact size are needed to build <b>1 whole</b>?</span></div>` +
              `<div class="qrow"><b>Pieces for 1 whole:</b> ${inp(key, String(p.d), { sm: true, size: 3 })} &nbsp; <b>Whole fraction:</b> ${inp(key, `${p.d}/${p.d}`, { sm: true, size: 4 })}</div>`;
          })),
          `If 1 piece is <b>1/6</b> of a whole, you need <span class="key">6</span> pieces (<span class="key">6/6</span>) to make 1 whole.`)
      };
    }
  });

  // ============================================================================
  // 2.NS.3.d — Count by unit fractions up to two wholes using models
  // ============================================================================
  register({
    code: "2.NS.3.d",
    strand: "NS",
    title: "Count by Unit Fractions (up to 2 Wholes)",
    levels: [
      "Count Shaded Unit Fractions (up to 1 Whole)",
      "Count Unit Fractions Beyond 1 Whole (up to 2 Wholes)",
      "Fraction Counting Sequences & Shading Past 1 Whole"
    ],
    build(ctx) {
      const L1 = ctx.gen(6, (rng, idx) => {
        const d = FRAC_DENOMS[idx % FRAC_DENOMS.length];
        const n = rng.int(2, d);
        const kind = idx % 2 === 0 ? "bar" : "circle";
        return { id: `3dL1:${n}/${d}:${kind}`, n, d, kind };
      });
      L1.forEach((p, i) => ctx.rec(1, i + 1, `Count ${p.n} shaded ${PART_PLUR[p.d]}`, `${p.n}/${p.d}`));

      const L2 = ctx.gen(6, (rng, idx) => {
        const d = FRAC_DENOMS[idx % FRAC_DENOMS.length];
        const n = rng.int(d + 1, d * 2);
        const kind = idx % 2 === 0 ? "bar" : "circle";
        const w = Math.floor(n / d), r = n % d;
        const alt = r === 0 ? `${n}/${d}||${w}` : `${n}/${d}||${w} ${r}/${d}`;
        return { id: `3dL2:${n}/${d}:${kind}`, n, d, kind, alt };
      });
      L2.forEach((p, i) => ctx.rec(2, i + 1, `Count unit fractions across 2 wholes (${p.n} ${PART_PLUR[p.d]})`, `${p.n}/${p.d}`));

      const L3 = ctx.gen(4, (rng, idx) => {
        const d = rng.pick([2, 3, 4, 6, 8]);
        if (idx < 2) {
          const startN = rng.int(Math.max(1, d - 2), d);
          const seq = [0, 1, 2, 3, 4].map(k => startN + k);
          if (seq[4] > d * 2) return null;
          return { id: `3dL3:seq:${d}:${startN}`, kind: "seq", d, seq, blanks: [2, 3] };
        }
        const n = rng.int(d + 1, d * 2 - 1);
        return { id: `3dL3:sh:${n}/${d}`, kind: "shade", n, d };
      });
      L3.forEach((p, i) => {
        if (p.kind === "seq") ctx.rec(3, i + 1, `Count by 1/${p.d}: ${p.seq.map((v, k) => p.blanks.includes(k) ? "___" : `${v}/${p.d}`).join(", ")}`, p.blanks.map(k => `${p.seq[k]}/${p.d}`).join(", "));
        else ctx.rec(3, i + 1, `Shade ${p.n}/${p.d} across 2 wholes`, `${p.n} of ${p.d * 2} parts shaded`);
      });

      return {
        1: sheet(G, ctx, 1, "Counting by Unit Fractions", "Counting shaded pieces up to 1 whole",
          "Count the shaded unit fractions in each model and write the fraction.",
          key => grid(L1.map((p, i) => qcell(i + 1, `Count by ${frac(1, p.d)}:`,
            `${p.kind === "bar" ? fractionBarSvg(p.n, p.d, { wholes: 1, w: 170, h: 24 }) : fractionCircleSvg(p.n, p.d, { wholes: 1, r: 26 })}` +
            `<div class="qrow"><b>Total:</b> ${inp(key, `${p.n}/${p.d}`, { sm: true, size: 5 })} <span class="small">(${PART_PLUR[p.d]})</span></div>`, true
          )), 2),
          `${fractionBarSvg(3, 4, { w: 110, h: 18 })} Count: 1/4, 2/4, <span class="key">3/4</span>`),

        2: sheet(G, ctx, 2, "Counting Unit Fractions up to 2 Wholes", "Counting past 1 whole",
          "Each bar or circle is 1 whole. Count all the shaded unit fractions across BOTH wholes.",
          key => grid(L2.map((p, i) => qcell(i + 1, `Count by ${frac(1, p.d)}:`,
            `${p.kind === "bar" ? fractionBarSvg(p.n, p.d, { wholes: 2, w: 165, h: 20 }) : fractionCircleSvg(p.n, p.d, { wholes: 2, r: 24 })}` +
            `<div class="qrow"><b>Fraction:</b> ${inp(key, p.alt, { disp: `${p.n}/${p.d}`, sm: true, size: 6 })}</div>`, true
          )), 2),
          `${fractionBarSvg(5, 4, { wholes: 2, w: 100, h: 15 })} Count: 1/4, 2/4, 3/4, 4/4, <span class="key">5/4</span>`),

        3: sheet(G, ctx, 3, "Count & Shade Past 1 Whole", "Unit-fraction counting sequences up to 2 wholes",
          "Complete the unit-fraction counting rows in #1–#2, then click to shade past 1 whole in #3–#4.",
          key => vlist(L3.map((p, i) => {
            if (p.kind === "seq") {
              const row = p.seq.map((v, k) => p.blanks.includes(k) ? inp(key, `${v}/${p.d}`, { sm: true, size: 4 }) : `<b>${frac(v, p.d)}</b>`).join(`<span style="color:#666">, </span>`);
              return `<div class="qhead"><span class="qn">${i + 1})</span><span>Count forward by ${frac(1, p.d)}:</span></div><div class="qrow">${row}</div>`;
            }
            return `<div class="qhead"><span class="qn">${i + 1})</span><span>Click to shade ${frac(p.n, p.d)} (<b>${fracWord(p.n, p.d)}</b>) across the 2 wholes:</span></div>` +
              `<div class="qrow">${fractionBarSvg(p.n, p.d, { wholes: 2, w: 220, h: 22, interactive: true, key })}</div>`;
          })),
          `Count by 1/3: <b>2/3, 3/3,</b> <span class="key">4/3</span>, <span class="key">5/3</span>, <b>6/3</b> (2 wholes).`)
      };
    }
  });

  // ============================================================================
  // 2.NS.3.e — Name and write fractions using area, length, and set models
  // ============================================================================
  register({
    code: "2.NS.3.e",
    strand: "NS",
    title: "Name Fractions: Area, Length & Set Models",
    levels: [
      "Name Fractions from Area & Length Models",
      "Name Fractions from Set Models",
      "Mixed Area, Length & Set Models"
    ],
    build(ctx) {
      const L1 = ctx.gen(6, (rng, idx) => {
        const d = FRAC_DENOMS[idx % FRAC_DENOMS.length];
        const n = rng.int(1, d - 1);
        const kind = idx < 3 ? (idx % 2 === 0 ? "bar" : "circle") : "length";
        return { id: `3eL1:${n}/${d}:${kind}`, n, d, kind };
      });
      L1.forEach((p, i) => ctx.rec(1, i + 1, `${cap(p.kind)} model (${p.n} of ${p.d})`, `${p.n}/${p.d}`));

      const shapes = ["circle", "square", "triangle"];
      const L2 = ctx.gen(6, (rng, idx) => {
        const d = FRAC_DENOMS[idx % FRAC_DENOMS.length];
        const n = rng.int(1, d - 1);
        const shape = shapes[idx % shapes.length];
        return { id: `3eL2:${n}/${d}:${shape}`, n, d, shape };
      });
      L2.forEach((p, i) => ctx.rec(2, i + 1, `Set of ${p.d} ${p.shape}s, ${p.n} shaded`, `${p.n}/${p.d}`));

      const L3 = ctx.gen(4, (rng, idx) => {
        const d = rng.pick([3, 4, 6, 8]);
        const n = rng.int(1, d - 1);
        if (idx < 2) {
          const shape = rng.pick(shapes);
          return { id: `3eL3:set:${n}/${d}:${shape}`, kind: "set", n, d, unshaded: d - n, shape };
        }
        return { id: `3eL3:len:${n}/${d}`, kind: "length", n, d };
      });
      L3.forEach((p, i) => {
        if (p.kind === "set") ctx.rec(3, i + 1, `Set of ${p.d} ${p.shape}s: shaded & unshaded fractions`, `Shaded ${p.n}/${p.d}, Unshaded ${p.unshaded}/${p.d}`);
        else ctx.rec(3, i + 1, `Length model ${p.n}/${p.d} in numbers and words`, `${p.n}/${p.d} (${fracWord(p.n, p.d)})`);
      });

      return {
        1: sheet(G, ctx, 1, "Area and Length Fraction Models", "Writing fractions from bars, circles & number lines",
          "Write the fraction represented by the shaded part of each area or length model.",
          key => grid(L1.map((p, i) => {
            const svg = p.kind === "bar" ? fractionBarSvg(p.n, p.d, { w: 170, h: 24 })
              : p.kind === "circle" ? fractionCircleSvg(p.n, p.d, { r: 26 })
              : lengthFracSvg(p.n, p.d, 195);
            return qcell(i + 1, `Write the fraction (${p.kind} model):`,
              `${svg}<div class="qrow"><b>Fraction:</b> ${inp(key, `${p.n}/${p.d}`, { sm: true, size: 5 })}</div>`, true);
          }), 2),
          `${lengthFracSvg(2, 3, 140)} → <span class="key">2/3</span>`),

        2: sheet(G, ctx, 2, "Set Models of Fractions", "Naming part of a group",
          "Look at each set of shapes. Write the fraction of the set that is shaded blue.",
          key => grid(L2.map((p, i) => qcell(i + 1, `What fraction of the ${p.shape}s are shaded?`,
            `${setModelSvg(p.n, p.d, p.shape)}<div class="qrow"><b>Fraction:</b> ${inp(key, `${p.n}/${p.d}`, { sm: true, size: 5 })}</div>`, true
          )), 2),
          `${setModelSvg(3, 4, "circle")} 3 of 4 circles shaded = <span class="key">3/4</span>`),

        3: sheet(G, ctx, 3, "Area, Length, and Set Models Together", "Writing fractions in numbers and words",
          "Name the shaded and unshaded parts of each set, and write each length fraction in numbers and words.",
          key => vlist(L3.map((p, i) => {
            if (p.kind === "set") {
              return `<div class="qhead"><span class="qn">${i + 1})</span><span>Look at the set of ${p.d} ${p.shape}s:</span></div>` +
                `<div class="qrow">${setModelSvg(p.n, p.d, p.shape)} &nbsp; <b>Shaded:</b> ${inp(key, `${p.n}/${p.d}`, { sm: true, size: 4 })} &nbsp; <b>Not shaded:</b> ${inp(key, `${p.unshaded}/${p.d}`, { sm: true, size: 4 })}</div>`;
            }
            return `<div class="qhead"><span class="qn">${i + 1})</span><span>Write the fraction shown on the 0-to-1 length model in numbers and words:</span></div>` +
              `<div class="qrow">${lengthFracSvg(p.n, p.d, 210)} &nbsp; <b>Fraction:</b> ${inp(key, `${p.n}/${p.d}`, { sm: true, size: 4 })} &nbsp; <b>Words:</b> ${inp(key, fracWord(p.n, p.d), { sm: true, size: 13 })}</div>`;
          })),
          `Set of 6 stars with 4 blue → Shaded: <span class="key">4/6</span>, Not shaded: <span class="key">2/6</span>.`)
      };
    }
  });

  // ============================================================================
  // 2.NS.3.f — Compare unit fractions (1/2, 1/3, 1/4, 1/6, 1/8) with models
  // ============================================================================
  register({
    code: "2.NS.3.f",
    strand: "NS",
    title: "Compare Unit Fractions (1/2, 1/3, 1/4, 1/6, 1/8)",
    levels: [
      "Compare Unit Fractions Using Bar Models",
      "Compare Unit Fractions Using <, =, >",
      "Order Unit Fractions & Word Problems"
    ],
    build(ctx) {
      const symU = (d1, d2) => (d1 === d2 ? "=" : d1 < d2 ? ">" : "<");

      const L1 = ctx.gen(6, (rng, idx) => {
        const d1 = rng.pick(FRAC_DENOMS);
        const d2 = idx === 5 ? d1 : rng.pick(FRAC_DENOMS.filter(x => x !== d1));
        return { id: `3fL1:${d1}:${d2}`, d1, d2, sym: symU(d1, d2) };
      });
      L1.forEach((p, i) => ctx.rec(1, i + 1, `1/${p.d1} ___ 1/${p.d2}`, p.sym));

      const L2 = ctx.gen(6, (rng, idx) => {
        const d1 = rng.pick(FRAC_DENOMS);
        const d2 = idx === 4 ? d1 : rng.pick(FRAC_DENOMS.filter(x => x !== d1));
        return { id: `3fL2:${d1}:${d2}`, d1, d2, sym: symU(d1, d2) };
      });
      L2.forEach((p, i) => ctx.rec(2, i + 1, `1/${p.d1} ___ 1/${p.d2}`, p.sym));

      const L3 = ctx.gen(4, (rng, idx) => {
        if (idx < 2) {
          const asc = idx === 0;
          const ds = rng.shuffle(FRAC_DENOMS).slice(0, 3);
          const sortedDs = ds.slice().sort((a, b) => (asc ? b - a : a - b));
          const sorted = sortedDs.map(d => `1/${d}`);
          const shown = shuffleDifferent(rng, sorted);
          return { id: `3fL3:ord:${asc}:${sorted.join(",")}`, kind: "ord", asc, shown, sorted, label: asc ? "Least → Greatest" : "Greatest → Least" };
        }
        const [n1, n2] = pickNames(rng, 2);
        const [d1, d2] = rng.shuffle(FRAC_DENOMS).slice(0, 2);
        const food = rng.pick(["pie", "brownie", "ribbon", "sandwich", "pizza"]);
        const sym = symU(d1, d2);
        const moreIdx = d1 < d2 ? 0 : 1;
        return { id: `3fL3:st:${n1}:${d1}:${d2}`, kind: "story", n1, n2, d1, d2, food, sym, moreIdx };
      });
      L3.forEach((p, i) => {
        if (p.kind === "ord") ctx.rec(3, i + 1, `Order ${p.shown.join(", ")} (${p.label})`, p.sorted.join(", "));
        else ctx.rec(3, i + 1, `${p.n1} ate 1/${p.d1}, ${p.n2} ate 1/${p.d2}. Compare & who ate more?`, `1/${p.d1} ${p.sym} 1/${p.d2}; ${p.moreIdx === 0 ? p.n1 : p.n2}`);
      });

      return {
        1: sheet(G, ctx, 1, "Compare Unit Fractions with Models", "Halves, thirds, fourths, sixths, and eighths",
          "Use the same-size fraction bars to click <, =, or > in each circle.",
          key => grid(L1.map((p, i) => qcell(i + 1, "Compare the shaded unit fractions:",
            `<div style="display:flex;flex-direction:column;gap:3px;align-items:center">` +
            `${fractionBarSvg(1, p.d1, { w: 148, h: 16 })}${fractionBarSvg(1, p.d2, { w: 148, h: 16 })}` +
            `</div><div class="qrow big-eq">${frac(1, p.d1)} ${cmp(key, p.sym)} ${frac(1, p.d2)}</div>`, true
          )), 2),
          `${frac(1, 3)} <span class="cmp-circ key">&gt;</span> ${frac(1, 6)} <span class="small">(thirds are bigger than sixths)</span>`),

        2: sheet(G, ctx, 2, "Compare Unit Fractions (<, =, >)", "Smaller denominator = larger piece",
          "Compare each pair of unit fractions by clicking <, =, or >.",
          key => grid(L2.map((p, i) => qcell(i + 1, "Compare:",
            `<div class="qrow big-eq" style="justify-content:center;width:100%">${frac(1, p.d1)} ${cmp(key, p.sym)} ${frac(1, p.d2)}</div>`, true
          )), 2),
          `${frac(1, 8)} <span class="cmp-circ key">&lt;</span> ${frac(1, 4)} &nbsp;|&nbsp; ${frac(1, 2)} <span class="cmp-circ key">&gt;</span> ${frac(1, 3)}`),

        3: sheet(G, ctx, 3, "Order & Apply Unit Fractions", "Ordering and comparing in stories",
          "Order the unit fractions in #1–#2, then compare the fair shares in #3–#4.",
          key => vlist(L3.map((p, i) => {
            if (p.kind === "ord") {
              return `<div class="qhead"><span class="qn">${i + 1})</span><span>Order these unit fractions from <b>${p.asc ? "least to greatest" : "greatest to least"}</b>:</span></div>` +
                ord(key, p.shown, p.sorted, p.label);
            }
            return `<div class="qhead"><span class="qn">${i + 1})</span><span>${p.n1} ate ${frac(1, p.d1)} of a ${p.food}. ${p.n2} ate ${frac(1, p.d2)} of an identical ${p.food}. Compare and choose who ate more:</span></div>` +
              `<div class="qrow">${frac(1, p.d1)} ${cmp(key, p.sym)} ${frac(1, p.d2)} &nbsp; <b>Ate more:</b> ${choice(key, [p.n1, p.n2], p.moreIdx)}</div>`;
          })),
          `Least → Greatest: <span class="key">1/8 , 1/4 , 1/2</span> <span class="small">(more parts = smaller piece)</span>`)
      };
    }
  });

  // ============================================================================
  // 2.NS.3 — Parent Summary (2.NS.3.a..f)
  // ============================================================================
  register({
    code: "2.NS.3",
    strand: "NS",
    title: "Fractions & Equal Parts Review",
    parent: ["2.NS.3.a","2.NS.3.b","2.NS.3.c","2.NS.3.d","2.NS.3.e","2.NS.3.f"],
    levels: [
      "Mixed Review: Equal Parts, Shading & Naming",
      "Mixed Review: Composing, Counting & Set Models",
      "Mixed Review: All Grade 2 Fraction Skills"
    ],
    build(ctx) {
      const L1 = ctx.gen(1, rng => {
        const dSh = rng.pick([2, 3, 4, 6, 8]), nSh = rng.int(1, dSh - 1);
        const [dA, dB] = rng.shuffle(FRAC_DENOMS).slice(0, 2);
        const dWh = rng.pick(FRAC_DENOMS);
        const dSet = rng.pick([3, 4, 6, 8]), nSet = rng.int(1, dSet - 1);
        const dLen = rng.pick([2, 3, 4, 6]), nLen = rng.int(1, dLen - 1);
        return {
          id: `3pL1:${nSh}/${dSh}:${dA}:${dB}:${dWh}:${nSet}/${dSet}:${nLen}/${dLen}`,
          dSh, nSh, dA, dB, sym: dA < dB ? ">" : "<", dWh, dSet, nSet, dLen, nLen
        };
      })[0];
      ctx.rec(1, 1, `Equal vs unequal bar (3 unequal parts)`, "Not equal parts");
      ctx.rec(1, 2, `Shade ${L1.nSh}/${L1.dSh}`, `${L1.nSh} of ${L1.dSh} shaded`);
      ctx.rec(1, 3, `How many 1/${L1.dWh} make 1 whole?`, String(L1.dWh));
      ctx.rec(1, 4, `Set model (${L1.nSet} of ${L1.dSet} shaded)`, `${L1.nSet}/${L1.dSet}`);
      ctx.rec(1, 5, `Length model (${L1.nLen}/${L1.dLen})`, `${L1.nLen}/${L1.dLen}`);
      ctx.rec(1, 6, `Compare 1/${L1.dA} and 1/${L1.dB}`, L1.sym);

      const L2 = ctx.gen(1, rng => {
        const dC = rng.pick([3, 4, 6, 8]), nC = rng.int(1, dC - 1);
        const d2 = rng.pick([2, 3, 4, 6]), n2 = rng.int(d2 + 1, d2 * 2 - 1);
        const [b1, b2] = rng.shuffle(FRAC_DENOMS).slice(0, 2);
        const dS = rng.pick([4, 6, 8]), nS = rng.int(1, dS - 1);
        const [u1, u2] = rng.shuffle(FRAC_DENOMS).slice(0, 2);
        const dSh = rng.pick([4, 6, 8]), nSh = rng.int(2, dSh - 1);
        return {
          id: `3pL2:${nC}/${dC}:${n2}/${d2}:${b1}:${b2}:${nS}/${dS}:${u1}:${u2}:${nSh}/${dSh}`,
          dC, nC, d2, n2, b1, b2, dS, nS, u1, u2, dSh, nSh
        };
      })[0];
      ctx.rec(2, 1, `Shade ${L2.nSh}/${L2.dSh} of circle`, `${L2.nSh}/${L2.dSh}`);
      ctx.rec(2, 2, `${L2.nC}/${L2.dC} shaded: how many more to make 1 whole?`, `${L2.dC - L2.nC}/${L2.dC}`);
      ctx.rec(2, 3, `Count unit fractions across 2 wholes (${L2.n2}/${L2.d2})`, `${L2.n2}/${L2.d2}`);
      ctx.rec(2, 4, `Larger piece: 1/${L2.b1} or 1/${L2.b2}?`, `1/${Math.min(L2.b1, L2.b2)}`);
      ctx.rec(2, 5, `Set model (${L2.nS} of ${L2.dS})`, `${L2.nS}/${L2.dS}`);
      ctx.rec(2, 6, `Compare 1/${L2.u1} and 1/${L2.u2}`, L2.u1 < L2.u2 ? ">" : "<");

      const L3 = ctx.gen(1, rng => {
        const name = rng.pick(NAMES);
        const dW = rng.pick([3, 4, 6, 8]), nW = rng.int(dW + 1, dW * 2 - 1);
        const dR = rng.pick([4, 6, 8]), nR = rng.int(1, dR - 1);
        const ordDs = rng.shuffle(FRAC_DENOMS).slice(0, 3).sort((a, b) => b - a);
        const sorted = ordDs.map(d => `1/${d}`);
        const shown = shuffleDifferent(rng, sorted);
        const dSet = rng.pick([4, 6, 8]), nSet = rng.int(1, dSet - 1);
        return { id: `3pL3:${name}:${nW}/${dW}:${nR}/${dR}:${sorted.join(",")}:${nSet}/${dSet}`, name, dW, nW, dR, nR, shown, sorted, dSet, nSet };
      })[0];
      ctx.rec(3, 1, `Shade ${L3.nW}/${L3.dW} across 2 wholes`, `${L3.nW} parts shaded`);
      ctx.rec(3, 2, `${L3.name} finished ${L3.nR}/${L3.dR}; fraction left for 1 whole?`, `${L3.dR - L3.nR}/${L3.dR}`);
      ctx.rec(3, 3, `Order ${L3.shown.join(", ")} least → greatest`, L3.sorted.join(", "));
      ctx.rec(3, 4, `Set of ${L3.dSet} squares: shaded & unshaded`, `${L3.nSet}/${L3.dSet} and ${L3.dSet - L3.nSet}/${L3.dSet}`);

      return {
        1: sheet(G, ctx, 1, "Fractions & Equal Parts Review", "SOL 2.NS.3 Core Practice",
          "Complete all six fraction problems using halves, thirds, fourths, sixths, and eighths.",
          key => grid([
            qcell(1, "Are these parts equal?", `${unequalShapeSvg("bar", 3)}${choice(key, ["Equal parts", "Not equal parts"], 1)}`, true),
            qcell(2, `Click to shade ${frac(L1.nSh, L1.dSh)}:`, fractionBarSvg(L1.nSh, L1.dSh, { w: 165, h: 24, interactive: true, key }), true),
            qcell(3, `How many ${frac(1, L1.dWh)} make 1 whole?`, `${fractionCircleSvg(1, L1.dWh, { r: 22 })}<div class="qrow">${inp(key, String(L1.dWh), { sm: true, size: 3 })} ${PART_PLUR[L1.dWh]}</div>`, true),
            qcell(4, "Fraction of set shaded:", `${setModelSvg(L1.nSet, L1.dSet, "circle")}<div class="qrow">${inp(key, `${L1.nSet}/${L1.dSet}`, { sm: true, size: 4 })}</div>`, true),
            qcell(5, "Fraction on length model:", `${lengthFracSvg(L1.nLen, L1.dLen, 175)}<div class="qrow">${inp(key, `${L1.nLen}/${L1.dLen}`, { sm: true, size: 4 })}</div>`, true),
            qcell(6, "Compare unit fractions:", `<div class="qrow big-eq">${frac(1, L1.dA)} ${cmp(key, L1.sym)} ${frac(1, L1.dB)}</div>`, true)
          ], 2),
          `Equal parts must be the same size; more equal parts means smaller pieces.`),

        2: sheet(G, ctx, 2, "Fractions Mastery Review", "SOL 2.NS.3 On-Level Practice",
          "Shade, compose wholes, count beyond 1 whole, and compare unit fractions.",
          key => grid([
            qcell(1, `Click to shade ${frac(L2.nSh, L2.dSh)}:`, fractionCircleSvg(L2.nSh, L2.dSh, { r: 26, interactive: true, key }), true),
            qcell(2, `${L2.nC}/${L2.dC} shaded. More needed for 1 whole:`, `${fractionBarSvg(L2.nC, L2.dC, { w: 155, h: 20 })}<div class="qrow">${inp(key, `${L2.dC - L2.nC}/${L2.dC}`, { sm: true, size: 4 })}</div>`, true),
            qcell(3, "Count shaded unit fractions:", `${fractionBarSvg(L2.n2, L2.d2, { wholes: 2, w: 155, h: 17 })}<div class="qrow">${inp(key, `${L2.n2}/${L2.d2}`, { sm: true, size: 5 })}</div>`, true),
            qcell(4, "Which piece is LARGER?", choice(key, [`1/${L2.b1} (${PART_SING[L2.b1]})`, `1/${L2.b2} (${PART_SING[L2.b2]})`], L2.b1 < L2.b2 ? 0 : 1), true),
            qcell(5, "Fraction of set shaded:", `${setModelSvg(L2.nS, L2.dS, "square")}<div class="qrow">${inp(key, `${L2.nS}/${L2.dS}`, { sm: true, size: 4 })}</div>`, true),
            qcell(6, "Compare unit fractions:", `<div class="qrow big-eq">${frac(1, L2.u1)} ${cmp(key, L2.u1 < L2.u2 ? ">" : "<")} ${frac(1, L2.u2)}</div>`, true)
          ], 2),
          `Count unit fractions past 1 whole: 4/4 = 1 whole, 5/4, 6/4, …`),

        3: sheet(G, ctx, 3, "Fractions Challenge Review", "SOL 2.NS.3 Application Practice",
          "Solve all four multi-step fraction problems.",
          key => vlist([
            `<div class="qhead"><span class="qn">1)</span><span>Click to shade ${frac(L3.nW, L3.dW)} (<b>${fracWord(L3.nW, L3.dW)}</b>) across the two wholes:</span></div>` +
            `<div class="qrow">${fractionBarSvg(L3.nW, L3.dW, { wholes: 2, w: 220, h: 22, interactive: true, key })}</div>`,

            `<div class="qhead"><span class="qn">2)</span><span>${L3.name} finished ${frac(L3.nR, L3.dR)} of a puzzle. What fraction is left to make 1 whole?</span></div>` +
            `<div class="qrow"><b>Fraction left:</b> ${inp(key, `${L3.dR - L3.nR}/${L3.dR}`, { sm: true, size: 5 })}</div>`,

            `<div class="qhead"><span class="qn">3)</span><span>Order these unit fractions from <b>least to greatest</b>:</span></div>` +
            ord(key, L3.shown, L3.sorted, "Least → Greatest"),

            `<div class="qhead"><span class="qn">4)</span><span>Look at the set model and name both fractions:</span></div>` +
            `<div class="qrow">${setModelSvg(L3.nSet, L3.dSet, "square")} &nbsp; <b>Shaded:</b> ${inp(key, `${L3.nSet}/${L3.dSet}`, { sm: true, size: 4 })} &nbsp; <b>Unshaded:</b> ${inp(key, `${L3.dSet - L3.nSet}/${L3.dSet}`, { sm: true, size: 4 })}</div>`
          ]),
          `1 whole = 2/2 = 3/3 = 4/4 = 6/6 = 8/8.`)
      };
    }
  });

  // ============================================================================
  // 2.NS.4.a — Identify a quarter (25¢) and make 25¢ using pennies, nickels, dimes
  // ============================================================================
  register({
    code: "2.NS.4.a",
    strand: "NS",
    title: "Quarters & Making 25¢",
    levels: [
      "Identify a Quarter (25¢) & Equal Coin Sets",
      "Complete Coin Combinations to Make 25¢",
      "Select All Ways to Make 25¢ & Trade for Quarters"
    ],
    build(ctx) {
      const GOOD_25 = [
        ["D", "D", "N"],
        ["D", "N", "N", "N"],
        ["N", "N", "N", "N", "N"],
        ["D", "D", "P", "P", "P", "P", "P"],
        ["D", "N", "N", "P", "P", "P", "P", "P"]
      ];
      const BAD_25 = [
        ["D", "D", "D"],
        ["D", "N", "N"],
        ["N", "N", "N", "N"],
        ["D", "N", "P", "P", "P", "P", "P"],
        ["D", "D", "P", "P", "P"],
        ["N", "N", "N", "P", "P", "P"]
      ];

      const L1 = ctx.gen(6, (rng, idx) => {
        const is25 = idx % 2 === 0;
        const coins = is25 ? rng.pick([["Q"], ...GOOD_25]) : rng.pick(BAD_25);
        const tot = coinTotal(coins);
        return { id: `4aL1:${is25}:${coins.join("")}:${idx}`, coins, tot, is25 };
      });
      L1.forEach((p, i) => ctx.rec(1, i + 1, `Coins (${coinsText(p.coins)}): worth 1 quarter (25¢)?`, `${p.tot}¢ — ${p.is25 ? "Yes (25¢)" : "No"}`));

      const EQUIV_Q = [
        { q: "1 quarter = ___ cents", ans: 25, suffix: "¢" },
        { q: "1 quarter = ___ nickels", ans: 5, suffix: "nickels" },
        { q: "1 quarter = ___ pennies", ans: 25, suffix: "pennies" },
        { q: "2 dimes + ___ nickel = 25¢", ans: 1, suffix: "nickel" },
        { q: "1 dime + ___ nickels = 25¢", ans: 3, suffix: "nickels" },
        { q: "2 dimes + ___ pennies = 25¢", ans: 5, suffix: "pennies" },
        { q: "4 nickels + ___ pennies = 25¢", ans: 5, suffix: "pennies" },
        { q: "3 nickels + ___ dime = 25¢", ans: 1, suffix: "dime" },
        { q: "1 dime + 2 nickels + ___ pennies = 25¢", ans: 5, suffix: "pennies" },
        { q: "3 nickels + ___ pennies = 25¢", ans: 10, suffix: "pennies" },
        { q: "1 dime + 1 nickel + ___ pennies = 25¢", ans: 10, suffix: "pennies" },
        { q: "2 quarters = ___ cents", ans: 50, suffix: "¢" },
        { q: "2 quarters = ___ dimes", ans: 5, suffix: "dimes" },
        { q: "4 quarters = ___ cents ($1.00)", ans: 100, suffix: "¢" }
      ];
      const L2 = ctx.fresh(EQUIV_Q, 6, x => `4aL2:${x.q}`);
      L2.forEach((p, i) => ctx.rec(2, i + 1, p.q, `${p.ans}`));

      const L3 = ctx.gen(4, (rng, idx) => {
        if (idx < 2) {
          const g = rng.shuffle(GOOD_25).slice(0, 2);
          const b = rng.shuffle(BAD_25).slice(0, 2);
          const all = rng.shuffle([...g.map(c => ({ c, ok: true })), ...b.map(c => ({ c, ok: false }))]);
          const cIdxs = all.map((x, i) => (x.ok ? i : -1)).filter(i => i >= 0);
          return { id: `4aL3:ms:${all.map(x => x.c.join("")).join("|")}`, kind: "ms", all, cIdxs };
        }
        const name = rng.pick(NAMES);
        const startCents = rng.pick([10, 12, 15, 16, 17, 18, 19, 20, 21, 22, 23]);
        const have = makeCoinsFor(startCents, rng, { allowDollar: false, maxLen: 6, minLen: 1 });
        const needCents = 25 - startCents;
        return { id: `4aL3:add:${name}:${startCents}`, kind: "add", name, startCents, have, needCents };
      });
      L3.forEach((p, i) => {
        if (p.kind === "ms") ctx.rec(3, i + 1, `Select all coin groups equal to 25¢`, p.cIdxs.map(k => coinsText(p.all[k].c)).join(" ; "));
        else ctx.rec(3, i + 1, `${p.name} has ${p.startCents}¢. How many more cents to trade for 1 quarter (25¢)?`, `${p.needCents}¢`);
      });

      return {
        1: sheet(G, ctx, 1, "Quarters (25¢) and Equal Coin Sets", "Recognizing 1 quarter = 25¢",
          "Count each coin group. Type its value in cents and click whether it equals 1 quarter (25¢).",
          key => grid(L1.map((p, i) => qcell(i + 1, "Does this equal 1 quarter (25¢)?",
            `${coinsSvg(p.coins)}<div class="qrow"><b>Value:</b> ${inp(key, `${p.tot}¢`, { sm: true, size: 4 })} &nbsp; ${choice(key, ["Yes (25¢)", "No"], p.is25 ? 0 : 1)}</div>`, true
          )), 2),
          `${coinsSvg(["Q"])} = <b>25¢</b> = ${coinsSvg(["D", "D", "N"])} <span class="key">Yes (25¢)</span>`),

        2: sheet(G, ctx, 2, "Ways to Make a Quarter (25¢)", "Trading pennies, nickels, and dimes",
          "Fill in each blank to make an amount equal to a quarter (or quarters).",
          key => grid(L2.map((p, i) => qcell(i + 1, "Make an equal trade:",
            `<div class="qrow"><b>${p.q.replace("___", inp(key, String(p.ans), { sm: true, size: 3 }))}</b></div>`
          )), 2),
          `<b>1 quarter = 25¢</b> = <b>2 dimes +</b> <span class="key">1</span> <b>nickel</b> = <span class="key">5</span> <b>nickels</b>`),

        3: sheet(G, ctx, 3, "Quarter Challenges & Coin Trades", "Finding all 25¢ sets & completing 25¢",
          "In #1–#2, click BOTH coin groups worth 25¢. In #3–#4, find how many more cents are needed to trade for 1 quarter.",
          key => vlist(L3.map((p, i) => {
            if (p.kind === "ms") {
              return `<div class="qhead"><span class="qn">${i + 1})</span><span>Click <b>ALL</b> coin groups equal to <b>1 quarter (25¢)</b>:</span></div>` +
                `<div class="qrow">${choice(key, p.all.map(x => coinsSvg(x.c)), p.cIdxs, true)}</div>`;
            }
            return `<div class="qhead"><span class="qn">${i + 1})</span><span>${p.name} has these coins. How many MORE cents does ${p.name} need to trade for <b>1 quarter (25¢)</b>?</span></div>` +
              `<div class="qrow">${coinsSvg(p.have)} &nbsp; <b>Has:</b> ${inp(key, `${p.startCents}¢`, { sm: true, size: 4 })} &nbsp; <b>Needs:</b> ${inp(key, `${p.needCents}¢`, { sm: true, size: 4 })} more</div>`;
          })),
          `2 dimes + 5 pennies = <span class="key">25¢</span>; if you have 18¢, you need <span class="key">7¢</span> more to make 25¢.`)
      };
    }
  });

  // ============================================================================
  // 2.NS.4.b — Count mixed coins and $1 bills up to $2.00
  // ============================================================================
  register({
    code: "2.NS.4.b",
    strand: "NS",
    title: "Count Mixed Coins and $1 Bills (up to $2.00)",
    levels: [
      "Count Mixed Coins (up to 99¢)",
      "Count $1 Bills and Mixed Coins (up to $2.00)",
      "Unsorted Coins & Shopping Stories (up to $2.00)"
    ],
    build(ctx) {
      const L1 = ctx.gen(6, rng => {
        const cents = rng.int(27, 98);
        const coins = makeCoinsFor(cents, rng, { allowDollar: false, maxLen: 7, minLen: 3 });
        if (coins.length > 7) return null;
        return { id: `4bL1:${cents}:${coins.join("")}`, cents, coins };
      });
      L1.forEach((p, i) => ctx.rec(1, i + 1, `Count ${coinsText(p.coins)}`, `${p.cents}¢ (${fmtDollar(p.cents)})`));

      const L2 = ctx.gen(6, rng => {
        const cents = rng.int(105, 199);
        const coins = makeCoinsFor(cents, rng, { allowDollar: true, maxLen: 7, minLen: 3 });
        if (coins.length > 7) return null;
        return { id: `4bL2:${cents}:${coins.join("")}`, cents, coins };
      });
      L2.forEach((p, i) => ctx.rec(2, i + 1, `Count ${coinsText(p.coins)}`, fmtDollar(p.cents)));

      const toys = ["yo-yo", "notebook", "sticker pack", "toy car", "bouncy ball", "marker set", "coloring book", "jump rope"];
      const L3 = ctx.gen(4, (rng, idx) => {
        const name = rng.pick(NAMES);
        const toy = rng.pick(toys);
        const cents = rng.int(110, 198);
        const coins = makeCoinsFor(cents, rng, { allowDollar: true, maxLen: 7, minLen: 4, unsorted: true });
        if (coins.length > 7) return null;
        const canBuy = idx % 2 === 0;
        const price = canBuy ? Math.max(85, cents - rng.int(5, 25)) : Math.min(200, cents + rng.int(5, 25));
        if (price === cents) return null;
        return { id: `4bL3:${name}:${cents}:${price}`, name, toy, cents, coins, price, canBuy };
      });
      L3.forEach((p, i) => ctx.rec(3, i + 1, `${p.name} has ${coinsText(p.coins)}. Enough for ${fmtDollar(p.price)} ${p.toy}?`, `${fmtDollar(p.cents)} — ${p.canBuy ? "Yes" : "No"}`));

      return {
        1: sheet(G, ctx, 1, "Counting Mixed Coins (up to 99¢)", "Skip-counting by 25s, 10s, 5s, and 1s",
          "Count each group of coins from greatest value to least value. Write the total in cents.",
          key => grid(L1.map((p, i) => qcell(i + 1, "Count the coins:",
            `${coinsSvg(p.coins)}<div class="qrow"><b>Total:</b> ${inp(key, `${p.cents}¢||${fmtDollar(p.cents)}`, { disp: `${p.cents}¢`, sm: true, size: 6 })}</div>`, true
          )), 2),
          `${coinsSvg(["Q", "D", "N", "P", "P"])} 25, 35, 40, 41, <span class="key">42¢</span>`),

        2: sheet(G, ctx, 2, "Counting $1 Bills and Coins (up to $2.00)", "Mixed collections from $1.05 to $2.00",
          "Count the dollar bills and coins in each box. Write each total using $ and a decimal point.",
          key => grid(L2.map((p, i) => qcell(i + 1, "Find the total value:",
            `${coinsSvg(p.coins)}<div class="qrow"><b>Total:</b> ${inp(key, fmtDollar(p.cents), { sm: true, size: 7, ph: "$0.00" })}</div>`, true
          )), 2),
          `${coinsSvg(["1$", "Q", "Q", "D", "P"])} $1.00 + 50¢ + 10¢ + 1¢ = <span class="key">$1.61</span>`),

        3: sheet(G, ctx, 3, "Unsorted Coins & Shopping Stories", "Counting mixed collections up to $2.00",
          "Count each unsorted group of bills and coins carefully, then decide if there is enough money to buy the item.",
          key => vlist(L3.map((p, i) =>
            `<div class="qhead"><span class="qn">${i + 1})</span><span>${p.name} wants to buy a ${p.toy} that costs <b>${fmtDollar(p.price)}</b>. Count ${p.name}'s money:</span></div>` +
            `<div class="qrow">${coinsSvg(p.coins)}</div>` +
            `<div class="qrow"><b>Total money:</b> ${inp(key, fmtDollar(p.cents), { sm: true, size: 7 })} &nbsp; <b>Enough to buy?</b> ${choice(key, ["Yes", "No"], p.canBuy ? 0 : 1)}</div>`
          )),
          `Count bills first ($1.00), then quarters (25¢), dimes (10¢), nickels (5¢), and pennies (1¢).`)
      };
    }
  });

  // ============================================================================
  // 2.NS.4.c — Construct a set of coins/bills for a money amount up to $2.00
  // ============================================================================
  register({
    code: "2.NS.4.c",
    strand: "NS",
    title: "Build Money Amounts (up to $2.00)",
    levels: [
      "Choose the Coin Set for a Price (≤ $1.00)",
      "Match Prices to Coin & $1 Bill Sets (≤ $2.00)",
      "Complete the Coin Set for a Target Price"
    ],
    build(ctx) {
      const L1 = ctx.gen(4, rng => {
        const target = rng.int(31, 95);
        const good = makeCoinsFor(target, rng, { allowDollar: false, maxLen: 6, minLen: 3 });
        const d1 = target + rng.pick([-15, -10, -5, 5, 10, 15]);
        const d2 = target + rng.pick([-20, -6, 6, 11, 20]);
        if (d1 < 15 || d2 < 15 || d1 > 99 || d2 > 99 || d1 === target || d2 === target || d1 === d2) return null;
        const bad1 = makeCoinsFor(d1, rng, { allowDollar: false, maxLen: 6, minLen: 2 });
        const bad2 = makeCoinsFor(d2, rng, { allowDollar: false, maxLen: 6, minLen: 2 });
        const opts = rng.shuffle([{ c: good, ok: true }, { c: bad1, ok: false }, { c: bad2, ok: false }]);
        return { id: `4cL1:${target}:${d1}:${d2}`, target, opts, ansIdx: opts.findIndex(x => x.ok) };
      });
      L1.forEach((p, i) => ctx.rec(1, i + 1, `Choose coin set for ${p.target}¢`, coinsText(p.opts[p.ansIdx].c)));

      const L2Items = ctx.gen(5, rng => {
        const cents = rng.int(65, 195);
        const coins = makeCoinsFor(cents, rng, { allowDollar: true, maxLen: 6, minLen: 3 });
        if (coins.length > 6) return null;
        return { id: `4cL2:${cents}`, cents, coins };
      });
      const L2Match = buildMatch(ctx.rng, L2Items.map(p => ({
        l: `<span class="big-eq">${fmtDollar(p.cents)}</span>`,
        r: coinsSvg(p.coins)
      })));
      L2Items.forEach((p, i) => ctx.rec(2, i + 1, `Match ${fmtDollar(p.cents)}`, `${L2Match.keyMap[i]} (${coinsText(p.coins)})`));

      const L3 = ctx.gen(4, (rng, idx) => {
        const coinChoice = [
          { code: "N", val: 5, sing: "nickel", plur: "nickels" },
          { code: "D", val: 10, sing: "dime", plur: "dimes" },
          { code: "Q", val: 25, sing: "quarter", plur: "quarters" },
          { code: "P", val: 1, sing: "penny", plur: "pennies" }
        ][idx];
        const addCnt = coinChoice.code === "Q" ? rng.int(1, 2) : coinChoice.code === "P" ? rng.int(2, 4) : rng.int(1, 4);
        const startCents = rng.int(105, 195 - addCnt * coinChoice.val);
        const target = startCents + addCnt * coinChoice.val;
        if (target > 200) return null;
        const startCoins = makeCoinsFor(startCents, rng, { allowDollar: true, maxLen: 6, minLen: 2 });
        return { id: `4cL3:${coinChoice.code}:${startCents}:${addCnt}`, ...coinChoice, addCnt, startCents, target, startCoins };
      });
      L3.forEach((p, i) => ctx.rec(3, i + 1, `Have ${fmtDollar(p.startCents)}, need ${fmtDollar(p.target)}. How many ${p.plur}?`, `${p.addCnt} ${p.addCnt === 1 ? p.sing : p.plur}`));

      return {
        1: sheet(G, ctx, 1, "Choose the Coin Set for a Price", "Building money amounts up to $1.00",
          "Click the coin collection that matches the exact price tag.",
          key => vlist(L1.map((p, i) =>
            `<div class="qhead"><span class="qn">${i + 1})</span><span>Which coin set equals <b>${p.target}¢</b> (${fmtDollar(p.target)})?</span></div>` +
            `<div class="qrow">${choice(key, p.opts.map(x => coinsSvg(x.c)), p.ansIdx)}</div>`
          )),
          `Target <b>56¢</b> → ${coinsSvg(["Q", "Q", "N", "P"])} (25 + 25 + 5 + 1 = 56¢)`),

        2: sheet(G, ctx, 2, "Match Prices to Coin & Bill Sets", "Up to $2.00 — click left then click right",
          "Connect each price tag on the left to the coin and bill set on the right with the exact same value.",
          key => match(key, L2Match.leftHtml, L2Match.rightHtml, L2Match.perm),
          `Count $1 bills first, then quarters (25¢), dimes (10¢), nickels (5¢), and pennies (1¢).`),

        3: sheet(G, ctx, 3, "Build the Exact Price (up to $2.00)", "Adding coins to reach a target price",
          "Count the money already shown, then find how many more of the named coin are needed to reach the exact price.",
          key => vlist(L3.map((p, i) =>
            `<div class="qhead"><span class="qn">${i + 1})</span><span>Target price: <b>${fmtDollar(p.target)}</b>. You already have these coins and bills:</span></div>` +
            `<div class="qrow">${coinsSvg(p.startCoins)}</div>` +
            `<div class="qrow"><b>Already have:</b> ${inp(key, fmtDollar(p.startCents), { sm: true, size: 6 })} &nbsp; <b>Add:</b> ${inp(key, String(p.addCnt), { sm: true, size: 2 })} more <b>${p.plur}</b> (${p.val}¢ each)</div>`
          )),
          `Have $1.30, target $1.50 → add <span class="key">2</span> more dimes (20¢).`)
      };
    }
  });

  // ============================================================================
  // 2.NS.4.d — Write money values up to $2.00 with ¢, $, and decimal point
  // ============================================================================
  register({
    code: "2.NS.4.d",
    strand: "NS",
    title: "Write Money Using ¢ and $ Notation (to $2.00)",
    levels: [
      "Write Cents with ¢ and $0.__ Notation",
      "Convert Words & Coins to $ and Decimal Point (to $2.00)",
      "Fix Notation Mistakes & Compare Money Values"
    ],
    build(ctx) {
      const L1 = ctx.gen(6, (rng, idx) => {
        const cents = idx < 2 ? rng.int(3, 9) : rng.int(12, 95);
        const coins = makeCoinsFor(cents, rng, { allowDollar: false, maxLen: 6, minLen: 2 });
        return { id: `4dL1:${cents}`, cents, coins };
      });
      L1.forEach((p, i) => ctx.rec(1, i + 1, `Write ${p.cents} cents with ¢ and $`, `${p.cents}¢ and ${fmtDollar(p.cents)}`));

      const L2 = ctx.gen(6, (rng, idx) => {
        if (idx < 2) {
          const c = rng.int(1, 9);
          const total = 100 + c;
          return { id: `4dL2:10x:${total}`, total, words: `one dollar and ${wordNum(c)} ${c === 1 ? "cent" : "cents"}` };
        }
        if (idx < 4) {
          const c = rng.int(11, 99);
          const total = 100 + c;
          return { id: `4dL2:1xx:${total}`, total, words: `one dollar and ${wordNum(c)} cents` };
        }
        const total = idx === 4 ? 200 : rng.int(15, 95);
        const words = total === 200 ? "two dollars" : `${wordNum(total)} cents`;
        return { id: `4dL2:other:${total}`, total, words };
      });
      L2.forEach((p, i) => ctx.rec(2, i + 1, `Write "${p.words}" with $ and decimal point`, fmtDollar(p.total)));

      const L3 = ctx.gen(4, (rng, idx) => {
        if (idx < 2) {
          const c = idx === 0 ? rng.int(2, 9) : rng.int(12, 95);
          const total = 100 + c;
          const good = fmtDollar(total);
          const bad1 = idx === 0 ? `$1.${c}0` : `$${total}`;
          const bad2 = `${good}¢`;
          const bad3 = idx === 0 ? `$0.${c}1` : `$0.${c}`;
          const opts = rng.shuffle([good, bad1, bad2, bad3]);
          return {
            id: `4dL3:fix:${total}`, kind: "fix",
            words: `one dollar and ${wordNum(c)} ${c === 1 ? "cent" : "cents"}`,
            good, opts, ansIdx: opts.indexOf(good)
          };
        }
        const a = rng.int(35, 195);
        const b = idx === 2 ? a : rng.int(35, 195);
        if (idx === 3 && a === b) return null;
        const leftStr = a < 100 ? `${a}¢` : fmtDollar(a);
        const rightStr = a < 100 ? fmtDollar(b) : `${b}¢`;
        const sym = a < b ? "<" : a > b ? ">" : "=";
        return { id: `4dL3:cmp:${a}:${b}`, kind: "cmp", a, b, leftStr, rightStr, sym };
      });
      L3.forEach((p, i) => {
        if (p.kind === "fix") ctx.rec(3, i + 1, `Correct notation for "${p.words}"`, p.good);
        else ctx.rec(3, i + 1, `Compare ${p.leftStr} and ${p.rightStr}`, p.sym);
      });

      return {
        1: sheet(G, ctx, 1, "Writing Money with ¢ and $", "Two ways to write amounts under $1.00",
          "Count the coins, then write each value BOTH ways: with a ¢ sign and with a $ sign and decimal point.",
          key => grid(L1.map((p, i) => qcell(i + 1, "Write two ways:",
            `${coinsSvg(p.coins)}<div class="qrow"><b>¢:</b> ${inp(key, `${p.cents}¢`, { sm: true, size: 4 })} &nbsp; <b>$:</b> ${inp(key, fmtDollar(p.cents), { sm: true, size: 6, ph: "$0.00" })}</div>`, true
          )), 2),
          `8 cents = <span class="key">8¢</span> = <span class="key">$0.08</span> &nbsp;|&nbsp; 45 cents = <span class="key">45¢</span> = <span class="key">$0.45</span>`),

        2: sheet(G, ctx, 2, "Dollar and Decimal Point Notation (to $2.00)", "Converting money words to $0.00 form",
          "Write each money amount using a dollar sign ($) and a decimal point. Always use two digits for cents!",
          key => grid(L2.map((p, i) => qcell(i + 1, `<i>"${cap(p.words)}"</i>`,
            `<div class="qrow"><b>Amount:</b> ${inp(key, fmtDollar(p.total), { sm: true, size: 7, ph: "$0.00" })}</div>`
          )), 2),
          `<i>"One dollar and six cents"</i> = <span class="key">$1.06</span> <span class="small">(not $1.60!)</span>`),

        3: sheet(G, ctx, 3, "Money Notation Check & Comparisons", "Spotting $ / ¢ errors & comparing mixed notation",
          "Choose the correctly written money amount in #1–#2, then compare the mixed-notation amounts in #3–#4.",
          key => vlist(L3.map((p, i) => {
            if (p.kind === "fix") {
              return `<div class="qhead"><span class="qn">${i + 1})</span><span>Which is the ONLY correct way to write <b>${p.words}</b>?</span></div>` +
                `<div class="qrow">${choice(key, p.opts, p.ansIdx)}</div>`;
            }
            return `<div class="qhead"><span class="qn">${i + 1})</span><span>Compare the two money amounts (click &lt;, =, or &gt;):</span></div>` +
              `<div class="qrow big-eq"><span>${p.leftStr}</span> ${cmp(key, p.sym)} <span>${p.rightStr}</span></div>`;
          })),
          `Never use BOTH $ and ¢ together! <b>85¢</b> <span class="cmp-circ key">=</span> <b>$0.85</b>`)
      };
    }
  });

  // ============================================================================
  // 2.NS.4 — Parent Summary (2.NS.4.a..d)
  // ============================================================================
  register({
    code: "2.NS.4",
    strand: "NS",
    title: "Money up to $2.00 Review",
    parent: ["2.NS.4.a","2.NS.4.b","2.NS.4.c","2.NS.4.d"],
    levels: [
      "Mixed Review: Quarters, Counting & Notation",
      "Mixed Review: Coins, $1 Bills & Building Amounts",
      "Mixed Review: Complete Money Problem Solving (to $2.00)"
    ],
    build(ctx) {
      const L1 = ctx.gen(1, rng => {
        const c1 = rng.int(32, 92);
        const c2 = rng.int(108, 195);
        const wCents = rng.int(3, 9);
        const cmpA = rng.int(40, 95), cmpB = rng.int(40, 95);
        if (cmpA === cmpB) return null;
        return {
          id: `4pL1:${c1}:${c2}:${wCents}:${cmpA}:${cmpB}`,
          c1, coins1: makeCoinsFor(c1, rng, { allowDollar: false, maxLen: 6, minLen: 3 }),
          c2, coins2: makeCoinsFor(c2, rng, { allowDollar: true, maxLen: 6, minLen: 3 }),
          wCents, cmpA, cmpB, sym: cmpA < cmpB ? "<" : ">"
        };
      })[0];
      ctx.rec(1, 1, `2 dimes + ___ nickel = 1 quarter (25¢)`, "1");
      ctx.rec(1, 2, `Count ${coinsText(L1.coins1)}`, `${L1.c1}¢`);
      ctx.rec(1, 3, `Count ${coinsText(L1.coins2)}`, fmtDollar(L1.c2));
      ctx.rec(1, 4, `Write ${L1.wCents} cents with $ and decimal`, fmtDollar(L1.wCents));
      ctx.rec(1, 5, `Write one dollar and ${wordNum(L1.wCents)} cents`, fmtDollar(100 + L1.wCents));
      ctx.rec(1, 6, `Compare ${L1.cmpA}¢ and ${fmtDollar(L1.cmpB)}`, L1.sym);

      const L2 = ctx.gen(1, rng => {
        const target = rng.int(45, 95);
        const gCoins = makeCoinsFor(target, rng, { allowDollar: false, maxLen: 6, minLen: 3 });
        const bCoins = makeCoinsFor(Math.max(20, target - 15), rng, { allowDollar: false, maxLen: 6, minLen: 2 });
        const pickOpts = rng.shuffle([{ c: gCoins, ok: true }, { c: bCoins, ok: false }]);
        const mix = rng.int(115, 198);
        const mixCoins = makeCoinsFor(mix, rng, { allowDollar: true, maxLen: 6, minLen: 3, unsorted: true });
        const qNeed = rng.pick([10, 15, 17, 19, 20]);
        const wordTotal = 100 + rng.int(12, 89);
        return {
          id: `4pL2:${target}:${mix}:${qNeed}:${wordTotal}`,
          target, pickOpts, pickIdx: pickOpts.findIndex(x => x.ok),
          mix, mixCoins, qNeed, wordTotal
        };
      })[0];
      ctx.rec(2, 1, `Choose coin set equal to ${L2.target}¢`, coinsText(L2.pickOpts[L2.pickIdx].c));
      ctx.rec(2, 2, `Count unsorted ${coinsText(L2.mixCoins)}`, fmtDollar(L2.mix));
      ctx.rec(2, 3, `Have ${L2.qNeed}¢; how much more for 1 quarter (25¢)?`, `${25 - L2.qNeed}¢`);
      ctx.rec(2, 4, `Write one dollar and ${wordNum(L2.wordTotal - 100)} cents`, fmtDollar(L2.wordTotal));

      const L3 = ctx.gen(1, rng => {
        const name = rng.pick(NAMES);
        const have = rng.int(115, 185);
        const haveCoins = makeCoinsFor(have, rng, { allowDollar: true, maxLen: 6, minLen: 3, unsorted: true });
        const price = have + rng.pick([-15, 10, -20, 15]);
        if (price > 200 || price < 90) return null;
        const startC = rng.int(110, 165);
        const addDimes = rng.int(1, 3);
        const targetC = startC + addDimes * 10;
        const startCoins = makeCoinsFor(startC, rng, { allowDollar: true, maxLen: 5, minLen: 2 });
        const eqC = rng.int(40, 95);
        const cSmall = rng.int(2, 9);
        const fixGood = fmtDollar(100 + cSmall);
        const fixOpts = rng.shuffle([fixGood, `$1.${cSmall}0`, `${fixGood}¢`]);
        return {
          id: `4pL3:${name}:${have}:${price}:${startC}:${addDimes}:${eqC}:${cSmall}`,
          name, have, haveCoins, price, canBuy: have >= price,
          startC, addDimes, targetC, startCoins, eqC, cSmall, fixGood, fixOpts, fixIdx: fixOpts.indexOf(fixGood)
        };
      })[0];
      ctx.rec(3, 1, `${L3.name} has ${coinsText(L3.haveCoins)}. Enough for ${fmtDollar(L3.price)}?`, `${fmtDollar(L3.have)} — ${L3.canBuy ? "Yes" : "No"}`);
      ctx.rec(3, 2, `Have ${fmtDollar(L3.startC)}, target ${fmtDollar(L3.targetC)}. Add how many dimes?`, `${L3.addDimes} dimes`);
      ctx.rec(3, 3, `Compare ${L3.eqC}¢ and ${fmtDollar(L3.eqC)}`, "=");
      ctx.rec(3, 4, `Correct notation for one dollar and ${wordNum(L3.cSmall)} cents`, L3.fixGood);

      return {
        1: sheet(G, ctx, 1, "Money up to $2.00 Review", "SOL 2.NS.4 Core Practice",
          "Count coins and $1 bills, make quarters, and write money with ¢ and $.",
          key => grid([
            qcell(1, "Make 1 quarter (25¢):", `<div class="qrow"><b>2 dimes +</b> ${inp(key, "1", { sm: true, size: 2 })} <b>nickel = 25¢</b></div>`),
            qcell(2, "Count the coins:", `${coinsSvg(L1.coins1)}<div class="qrow">${inp(key, `${L1.c1}¢||${fmtDollar(L1.c1)}`, { disp: `${L1.c1}¢`, sm: true, size: 5 })}</div>`, true),
            qcell(3, "Count bills and coins:", `${coinsSvg(L1.coins2)}<div class="qrow">${inp(key, fmtDollar(L1.c2), { sm: true, size: 6 })}</div>`, true),
            qcell(4, `Write <b>${L1.wCents} cents</b> with $:`, `<div class="qrow">${inp(key, fmtDollar(L1.wCents), { sm: true, size: 6, ph: "$0.00" })}</div>`),
            qcell(5, `Write <i>"one dollar and ${wordNum(L1.wCents)} cents"</i>:`, `<div class="qrow">${inp(key, fmtDollar(100 + L1.wCents), { sm: true, size: 6, ph: "$0.00" })}</div>`),
            qcell(6, "Compare:", `<div class="qrow big-eq">${L1.cmpA}¢ ${cmp(key, L1.sym)} ${fmtDollar(L1.cmpB)}</div>`, true)
          ], 2),
          `1 quarter = 25¢ &nbsp;|&nbsp; 7 cents = <span class="key">$0.07</span> &nbsp;|&nbsp; 107 cents = <span class="key">$1.07</span>`),

        2: sheet(G, ctx, 2, "Coins, $1 Bills & Building Amounts", "SOL 2.NS.4 On-Level Review",
          "Choose coin sets, count unsorted money, make 25¢, and write dollar notation.",
          key => vlist([
            `<div class="qhead"><span class="qn">1)</span><span>Click the coin set equal to <b>${L2.target}¢</b>:</span></div>` +
            `<div class="qrow">${choice(key, L2.pickOpts.map(x => coinsSvg(x.c)), L2.pickIdx)}</div>`,

            `<div class="qhead"><span class="qn">2)</span><span>Count this unsorted collection (write with $ and decimal point):</span></div>` +
            `<div class="qrow">${coinsSvg(L2.mixCoins)} &nbsp; <b>Total:</b> ${inp(key, fmtDollar(L2.mix), { sm: true, size: 7 })}</div>`,

            `<div class="qhead"><span class="qn">3)</span><span>You have <b>${L2.qNeed}¢</b>. How many more cents do you need to trade for <b>1 quarter (25¢)</b>?</span></div>` +
            `<div class="qrow"><b>Need:</b> ${inp(key, `${25 - L2.qNeed}¢`, { sm: true, size: 5 })}</div>`,

            `<div class="qhead"><span class="qn">4)</span><span>Write <i>"one dollar and ${wordNum(L2.wordTotal - 100)} cents"</i> using $ and a decimal point:</span></div>` +
            `<div class="qrow"><b>Amount:</b> ${inp(key, fmtDollar(L2.wordTotal), { sm: true, size: 7 })}</div>`
          ]),
          `Always count from the largest value ($1, then 25¢, 10¢, 5¢, 1¢) even when coins are mixed up.`),

        3: sheet(G, ctx, 3, "Money Problem Solving (up to $2.00)", "SOL 2.NS.4 Application Review",
          "Apply counting, building, comparing, and writing money amounts up to $2.00.",
          key => vlist([
            `<div class="qhead"><span class="qn">1)</span><span>${L3.name} wants a game card costing <b>${fmtDollar(L3.price)}</b>. Count ${L3.name}'s money:</span></div>` +
            `<div class="qrow">${coinsSvg(L3.haveCoins)} &nbsp; <b>Total:</b> ${inp(key, fmtDollar(L3.have), { sm: true, size: 6 })} &nbsp; <b>Enough?</b> ${choice(key, ["Yes", "No"], L3.canBuy ? 0 : 1)}</div>`,

            `<div class="qhead"><span class="qn">2)</span><span>Target: <b>${fmtDollar(L3.targetC)}</b>. Already have:</span></div>` +
            `<div class="qrow">${coinsSvg(L3.startCoins)} &nbsp; <b>Add how many dimes?</b> ${inp(key, String(L3.addDimes), { sm: true, size: 3 })} dimes</div>`,

            `<div class="qhead"><span class="qn">3)</span><span>Compare the two amounts: &nbsp; <b style="font-size:15pt">${L3.eqC}¢</b> ${cmp(key, "=")} <b style="font-size:15pt">${fmtDollar(L3.eqC)}</b></span></div>`,

            `<div class="qhead"><span class="qn">4)</span><span>Click the correct way to write <b>one dollar and ${wordNum(L3.cSmall)} cents</b>:</span></div>` +
            `<div class="qrow">${choice(key, L3.fixOpts, L3.fixIdx)}</div>`
          ]),
          `Check both the $ / ¢ symbol and the two digits after the decimal point!`)
      };
    }
  });
})();
