/* Virginia 2023 Grade 3 Math SOL — Number and Number Sense (NS)
 * Implements all 21 SOL codes:
 *   3.NS.1, 3.NS.1.a, 3.NS.1.b, 3.NS.1.c
 *   3.NS.2, 3.NS.2.a, 3.NS.2.b
 *   3.NS.3, 3.NS.3.a, 3.NS.3.b, 3.NS.3.c, 3.NS.3.d, 3.NS.3.e, 3.NS.3.f, 3.NS.3.g, 3.NS.3.h
 *   3.NS.4, 3.NS.4.a, 3.NS.4.b, 3.NS.4.c, 3.NS.4.d
 */
(() => {
  "use strict";

  const G = 3;
  const DENS = [2, 3, 4, 5, 6, 8, 10];
  const PLACES = ["ones", "tens", "hundreds", "thousands", "ten thousands", "hundred thousands"];
  const STORE_ITEMS = [
    "sticker pack", "pencil box", "eraser set", "notebook", "marker pack", "ruler",
    "sketch pad", "bookmark", "crayon box", "glue stick", "folder", "keychain",
    "toy car", "jump rope", "bouncy ball", "yo-yo", "storybook", "comic book",
    "water bottle", "juice box", "apple bag", "granola bar", "pretzel bag", "muffin"
  ];
  const COIN_VAL = { "5$": 500, "1$": 100, Q: 25, D: 10, N: 5, P: 1 };
  const COIN_NAME = { "5$": "$5 bill", "1$": "$1 bill", Q: "quarter", D: "dime", N: "nickel", P: "penny" };

  // ---------------------------------------------------------------- Local Helpers
  function symCmp(a, b) { return a < b ? "<" : a > b ? ">" : "="; }
  function fracCmp(n1, d1, n2, d2) { return symCmp(n1 * d2, n2 * d1); }

  function wordNumComma(n) {
    n = Math.floor(n);
    const thou = Math.floor(n / 1000), rem = n % 1000;
    if (thou && rem) return `${wordNum(thou)} thousand, ${wordNum(rem)}`;
    return wordNum(n);
  }

  function underlineDigit(n, placeIdx) {
    const s = fmtNum(n);
    let digitPos = 0;
    const chars = s.split("");
    for (let i = chars.length - 1; i >= 0; i--) {
      if (chars[i] >= "0" && chars[i] <= "9") {
        if (digitPos === placeIdx) {
          chars[i] = `<u style="font-weight:700;color:#1d4ed8;text-underline-offset:3px">${chars[i]}</u>`;
          break;
        }
        digitPos++;
      }
    }
    return `<span style="font-size:14pt;font-weight:700;letter-spacing:0.02em">${chars.join("")}</span>`;
  }

  function digitAt(n, placeIdx) {
    return Math.floor(n / Math.pow(10, placeIdx)) % 10;
  }

  function makeDistinctDigits(rng, len) {
    const first = rng.int(1, 9);
    const pool = rng.shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8, 9].filter(d => d !== first));
    const digs = [first, ...pool.slice(0, len - 1)];
    return parseInt(digs.join(""), 10);
  }

  function baseTen4Svg(n, opts = {}) {
    const th = Math.floor(n / 1000);
    const rem = n % 1000;
    const s = opts.scale || 0.78;
    if (th === 0) return baseTenSvg(rem, { scale: s });
    const parts = [];
    const sz = Math.round(34 * s);
    let x = 4;
    for (let i = 0; i < th; i++) {
      parts.push(`<rect x="${x}" y="10" width="${sz}" height="${sz}" fill="#c7d2fe" stroke="#111" stroke-width="1.1"/>`);
      parts.push(`<polygon points="${x},10 ${x + 8},3 ${x + sz + 8},3 ${x + sz},10" fill="#e0e7ff" stroke="#111" stroke-width="1"/>`);
      parts.push(`<polygon points="${x + sz},10 ${x + sz + 8},3 ${x + sz + 8},${3 + sz} ${x + sz},${10 + sz}" fill="#a5b4fc" stroke="#111" stroke-width="1"/>`);
      parts.push(`<text x="${x + sz / 2}" y="${10 + sz * 0.64}" text-anchor="middle" font-size="8.5" font-weight="700" fill="#1e1b4b">1000</text>`);
      x += sz + 13;
    }
    const thSvg = `<span class="svgwrap"><svg width="${x + 2}" height="${sz + 14}" viewBox="0 0 ${x + 2} ${sz + 14}" xmlns="http://www.w3.org/2000/svg" font-family="AH,Arial">${parts.join("")}</svg></span>`;
    return rem ? `<span style="display:inline-flex;align-items:center;gap:4px;flex-wrap:wrap">${thSvg}${baseTenSvg(rem, { scale: s })}</span>` : thSvg;
  }

  function fractionSetSvg(n, d, opts = {}) {
    const key = !!opts.key, inter = !!opts.interactive && !key;
    const shape = opts.shape || "circle";
    const fill = key && opts.interactive ? "#fca5a5" : (opts.fill || "#93c5fd");
    const cols = d <= 5 ? d : Math.ceil(d / 2);
    const rows = Math.ceil(d / cols);
    const cell = opts.cell || 26;
    const W = cols * cell + 8, H = rows * cell + 8;
    const parts = [];
    for (let i = 0; i < d; i++) {
      const r = Math.floor(i / cols), c = i % cols;
      const cx = 4 + c * cell + cell / 2, cy = 4 + r * cell + cell / 2;
      const sh = (!inter && i < n);
      const cls = inter ? ` class="fi-part" data-idx="${i}" data-base-fill="#fff" style="cursor:pointer"` : "";
      if (shape === "square") {
        parts.push(`<rect x="${(cx - 8.5).toFixed(1)}" y="${(cy - 8.5).toFixed(1)}" width="17" height="17" rx="2.5" fill="${sh ? fill : "#fff"}" stroke="#111" stroke-width="1.3"${cls}/>`);
      } else {
        parts.push(`<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="9" fill="${sh ? fill : "#fff"}" stroke="#111" stroke-width="1.3"${cls}/>`);
      }
    }
    const attrs = inter ? ` data-fi-svg="shade" data-ans-count="${n}" data-fill="#93c5fd" class="fi-svg-interactive"` : "";
    return `<span class="svgwrap"><svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg"${attrs}>${parts.join("")}</svg></span>`;
  }

  function twoColorBarSvg(a, b, d, opts = {}) {
    const total = a + b;
    const wholes = opts.wholes || Math.max(1, Math.ceil(total / d));
    const w = opts.w || 180, h = opts.h || 22, gap = 5;
    const Hh = wholes * (h + gap) - gap + 4;
    const parts = [];
    for (let wb = 0; wb < wholes; wb++) {
      const y = 2 + wb * (h + gap);
      const pw = (w - 4) / d;
      for (let k = 0; k < d; k++) {
        const idx = wb * d + k;
        const fill = idx < a ? "#93c5fd" : idx < a + b ? "#86efac" : "#fff";
        parts.push(`<rect x="${(2 + k * pw).toFixed(1)}" y="${y}" width="${pw.toFixed(1)}" height="${h}" fill="${fill}" stroke="#111" stroke-width="1.2"/>`);
      }
    }
    return `<span class="svgwrap"><svg width="${w}" height="${Hh}" viewBox="0 0 ${w} ${Hh}" xmlns="http://www.w3.org/2000/svg">${parts.join("")}</svg></span>`;
  }

  function fracNumLineSvg(n, d, opts = {}) {
    const maxW = opts.max || Math.max(1, Math.ceil(n / d));
    const w = opts.w || 220;
    const marks = opts.hideMark ? [] : [{ v: n / d, label: opts.markLabel || "●", color: "#1d4ed8" }];
    return numberLineSvg({ min: 0, max: maxW, step: 1 / d, labelStep: 1, w, h: 44, marks });
  }

  function mixedHtmlFromImproper(n, d) {
    const w = Math.floor(n / d), r = n % d;
    if (r === 0) return String(w);
    return w ? mixed(w, r, d) : frac(r, d);
  }
  function mixedStrFromImproper(n, d) {
    const w = Math.floor(n / d), r = n % d;
    if (r === 0) return String(w);
    return w ? `${w} ${r}/${d}` : `${r}/${d}`;
  }

  function unitSumHtml(n, d) {
    const parts = [];
    for (let i = 0; i < n; i++) parts.push(frac(1, d));
    return parts.join(" + ");
  }
  function unitSumStr(n, d) {
    return Array(n).fill(`1/${d}`).join(" + ");
  }

  function moneyAns(cents) {
    const d = fmtDollar(cents);
    return cents < 100 ? `${d}||${cents}¢||${cents}` : d;
  }
  function moneyInp(key, cents, opts = {}) {
    return inp(key, moneyAns(cents), { disp: fmtDollar(cents), size: 7, ph: "$0.00", ...opts });
  }

  function coinsTotal(items) {
    return items.reduce((s, k) => s + (COIN_VAL[k] || 0), 0);
  }

  function coinsGreedy(cents, allowFive = false) {
    const out = [];
    let rem = Math.round(cents);
    if (allowFive && rem >= 500) { out.push("5$"); rem -= 500; }
    while (rem >= 100) { out.push("1$"); rem -= 100; }
    while (rem >= 25) { out.push("Q"); rem -= 25; }
    while (rem >= 10) { out.push("D"); rem -= 10; }
    while (rem >= 5) { out.push("N"); rem -= 5; }
    while (rem >= 1) { out.push("P"); rem -= 1; }
    return out;
  }

  function coinsAlt(cents, rng) {
    const base = coinsGreedy(cents, false);
    const out = base.slice();
    // Apply 1 or 2 realistic substitutions to create varied sets without getting too long
    const qIdx = out.indexOf("Q");
    if (qIdx >= 0 && rng.int(0, 1) === 1) {
      out.splice(qIdx, 1, "D", "D", "N");
    } else {
      const dIdx = out.indexOf("D");
      if (dIdx >= 0) out.splice(dIdx, 1, "N", "N");
      else if (out.includes("1$") && out.length <= 5) {
        const bIdx = out.indexOf("1$");
        out.splice(bIdx, 1, "Q", "Q", "Q", "Q");
      }
    }
    return out;
  }

  function coinsWrap(items, maxPerRow = 7) {
    if (items.length <= maxPerRow) return coinsSvg(items);
    const bills = items.filter(x => x === "5$" || x === "1$");
    const coins = items.filter(x => x !== "5$" && x !== "1$");
    if (bills.length && coins.length && bills.length <= maxPerRow && coins.length <= maxPerRow) {
      return `<div style="display:flex;flex-direction:column;gap:2px;align-items:flex-start">${coinsSvg(bills)}${coinsSvg(coins)}</div>`;
    }
    const mid = Math.ceil(items.length / 2);
    return `<div style="display:flex;flex-direction:column;gap:2px;align-items:flex-start">${coinsSvg(items.slice(0, mid))}${coinsSvg(items.slice(mid))}</div>`;
  }

  function describeCoins(items) {
    const cnt = { "5$": 0, "1$": 0, Q: 0, D: 0, N: 0, P: 0 };
    items.forEach(x => { if (cnt[x] !== undefined) cnt[x]++; });
    const parts = [];
    if (cnt["5$"]) parts.push(`${cnt["5$"]} five-dollar ${cnt["5$"] === 1 ? "bill" : "bills"}`);
    if (cnt["1$"]) parts.push(`${cnt["1$"]} one-dollar ${cnt["1$"] === 1 ? "bill" : "bills"}`);
    if (cnt.Q) parts.push(`${cnt.Q} ${cnt.Q === 1 ? "quarter" : "quarters"}`);
    if (cnt.D) parts.push(`${cnt.D} ${cnt.D === 1 ? "dime" : "dimes"}`);
    if (cnt.N) parts.push(`${cnt.N} ${cnt.N === 1 ? "nickel" : "nickels"}`);
    if (cnt.P) parts.push(`${cnt.P} ${cnt.P === 1 ? "penny" : "pennies"}`);
    return parts.length > 1 ? parts.slice(0, -1).join(", ") + ", and " + parts[parts.length - 1] : (parts[0] || "0¢");
  }

  function buildPaymentBills(payCents) {
    if (payCents === 500) return ["5$"];
    return Array(Math.round(payCents / 100)).fill("1$");
  }

  function buildChoicesUnique(rng, correctStr, distractors) {
    const uniq = [correctStr];
    for (const d of distractors) {
      if (d !== undefined && d !== null && !uniq.includes(d)) uniq.push(d);
      if (uniq.length === 4) break;
    }
    const shuffled = rng.shuffle(uniq);
    return { opts: shuffled, ansIdx: shuffled.indexOf(correctStr) };
  }

  // All equivalent fraction pairs within Virginia Grade 3 denominators [2,3,4,5,6,8,10]
  const EQUIV_PAIRS = [
    [1, 2, 2, 4], [1, 2, 3, 6], [1, 2, 4, 8], [1, 2, 5, 10],
    [2, 4, 3, 6], [2, 4, 4, 8], [2, 4, 5, 10], [3, 6, 4, 8], [3, 6, 5, 10], [4, 8, 5, 10],
    [1, 3, 2, 6], [2, 3, 4, 6],
    [1, 4, 2, 8], [3, 4, 6, 8],
    [1, 5, 2, 10], [2, 5, 4, 10], [3, 5, 6, 10], [4, 5, 8, 10]
  ];

  // Unambiguous fractions for benchmark 0, 1/2, 1 (no 1/4 or 3/4 ties)
  const BENCH_POOL = [
    { n: 1, d: 10, b: "0" }, { n: 1, d: 8, b: "0" }, { n: 1, d: 6, b: "0" }, { n: 1, d: 5, b: "0" }, { n: 2, d: 10, b: "0" },
    { n: 1, d: 2, b: "1/2" }, { n: 2, d: 4, b: "1/2" }, { n: 3, d: 6, b: "1/2" }, { n: 4, d: 8, b: "1/2" }, { n: 5, d: 10, b: "1/2" },
    { n: 2, d: 5, b: "1/2" }, { n: 3, d: 5, b: "1/2" }, { n: 3, d: 8, b: "1/2" }, { n: 5, d: 8, b: "1/2" },
    { n: 4, d: 10, b: "1/2" }, { n: 6, d: 10, b: "1/2" }, { n: 1, d: 3, b: "1/2" }, { n: 2, d: 3, b: "1/2" },
    { n: 4, d: 5, b: "1" }, { n: 5, d: 6, b: "1" }, { n: 7, d: 8, b: "1" }, { n: 8, d: 10, b: "1" }, { n: 9, d: 10, b: "1" },
    { n: 6, d: 6, b: "1" }, { n: 8, d: 8, b: "1" }
  ];

  // =========================================================================
  // 3.NS.1.a — Standard, Expanded, and Word Form (up to 6 digits)
  // =========================================================================
  register({
    code: "3.NS.1.a",
    strand: "NS",
    title: "Six-Digit Whole Numbers: Standard, Expanded & Word Form",
    levels: [
      "Standard & Expanded Form (4- to 5-Digit)",
      "Word Form & Standard Form (5- to 6-Digit)",
      "Six-Digit Conversions with Zeros & Scrambled Form"
    ],
    build(ctx) {
      // L1: 6 cells — 3 expanded→standard, 3 missing term in expanded form
      const l1A = ctx.gen(3, rng => {
        const n = rng.int(1204, 89995);
        return { id: `1aL1a:${n}`, n };
      });
      const l1B = ctx.gen(3, rng => {
        const d4 = rng.int(1, 9), d3 = rng.int(1, 9), d2 = rng.int(1, 9), d1 = rng.int(1, 9), d0 = rng.int(1, 9);
        const n = d4 * 10000 + d3 * 1000 + d2 * 100 + d1 * 10 + d0;
        const hideIdx = rng.int(0, 3); // hide ten-thousands, thousands, hundreds, or tens
        const vals = [d4 * 10000, d3 * 1000, d2 * 100, d1 * 10, d0];
        return { id: `1aL1b:${n}:${hideIdx}`, n, vals, hideIdx };
      });
      l1A.forEach((it, i) => ctx.rec(1, i + 1, `Write in standard form: ${expandedForm(it.n)}`, fmtNum(it.n)));
      l1B.forEach((it, i) => ctx.rec(1, i + 4, `Complete expanded form of ${fmtNum(it.n)}`, fmtNum(it.vals[it.hideIdx])));

      const s1 = sheet(G, ctx, 1, "Standard & Expanded Form", "Read & write 4- and 5-digit numbers",
        "Write each number in standard form, or fill in the missing expanded-form value.",
        key => grid([
          ...l1A.map((it, i) => qcell(i + 1, "Write in standard form:",
            `<div style="font-size:11.5pt">${expandedForm(it.n)}</div><div class="qrow"><b>Standard form:</b> ${inp(key, fmtNum(it.n), { size: 9 })}</div>`)),
          ...l1B.map((it, i) => qcell(i + 4, `Fill in the missing value for <b>${fmtNum(it.n)}</b>:`,
            `<div class="qrow" style="font-size:11pt">${it.vals.map((v, j) => j === it.hideIdx ? inp(key, fmtNum(v), { size: 7 }) : fmtNum(v)).join(" + ")}</div>`))
        ], 2),
        `40,000 + 3,000 + 200 + 50 + 8 = <b>43,258</b>`
      );

      // L2: 5 items (vlist) — 3 word→standard (5- to 6-digit), 2 standard→choose word form
      const l2W = ctx.gen(3, rng => {
        const n = rng.int(102315, 989764);
        return { id: `1aL2w:${n}`, n };
      });
      const l2C = ctx.gen(2, rng => {
        const th = rng.int(105, 895);
        const h = rng.int(1, 9), t = rng.int(1, 9), o = rng.int(1, 9);
        const n = th * 1000 + h * 100 + t * 10 + o;
        const alt1 = (th * 1000) + (t * 100) + (h * 10) + o;
        const alt2 = Math.floor(th / 10) * 10000 + (th % 10) * 100 + h * 10 + o;
        const corr = wordNumComma(n);
        const d1 = wordNumComma(alt1 === n ? n + 100 : alt1);
        const d2 = wordNumComma(alt2 === n ? n + 1000 : alt2);
        const opts = rng.shuffle([corr, d1, d2]);
        return { id: `1aL2c:${n}`, n, opts, ansIdx: opts.indexOf(corr), corr };
      });
      l2W.forEach((it, i) => ctx.rec(2, i + 1, `Write in standard form: ${wordNumComma(it.n)}`, fmtNum(it.n)));
      l2C.forEach((it, i) => ctx.rec(2, i + 4, `Choose the word form of ${fmtNum(it.n)}`, it.corr));

      const s2 = sheet(G, ctx, 2, "Word Form & Standard Form", "Six-digit whole numbers",
        "Write each word form in standard form, or select the matching word form.",
        key => vlist([
          ...l2W.map((it, i) => qcell(i + 1, `Write <b>${wordNumComma(it.n)}</b> in standard form.`,
            `<div class="qrow">Standard form: ${inp(key, fmtNum(it.n), { size: 10 })}</div>`)),
          ...l2C.map((it, i) => qcell(i + 4, `Which word form represents <b>${fmtNum(it.n)}</b>?`,
            choice(key, it.opts, it.ansIdx)))
        ]),
        `two hundred fifteen thousand, four hundred nine = <b>215,409</b>`
      );

      // L3: 5 items (vlist) — internal zeros, scrambled expanded, contextual word form
      const l3Z = ctx.gen(2, rng => {
        const a = rng.int(1, 9), b = rng.pick([0, 0, rng.int(1, 9)]), c = rng.int(1, 9);
        const d = b === 0 ? rng.int(1, 9) : 0;
        const e = d === 0 ? rng.int(1, 9) : 0;
        const f = rng.int(1, 9);
        const n = a * 100000 + b * 10000 + c * 1000 + d * 100 + e * 10 + f;
        return { id: `1aL3z:${n}`, n };
      });
      const l3S = ctx.gen(2, rng => {
        const a = rng.int(1, 9), b = rng.int(0, 9), c = rng.int(1, 9), d = rng.int(0, 9), e = rng.int(1, 9), f = rng.int(1, 9);
        const n = a * 100000 + b * 10000 + c * 1000 + d * 100 + e * 10 + f;
        const terms = [a * 100000, b * 10000, c * 1000, d * 100, e * 10, f].filter(x => x > 0);
        const scram = rng.shuffle(terms);
        return { id: `1aL3s:${n}`, n, expr: scram.map(fmtNum).join(" + ") };
      });
      const l3Ctx = ctx.gen(1, rng => {
        const city = rng.pick(["Richmond", "Norfolk", "Roanoke", "Alexandria", "Charlottesville", "Lynchburg"]);
        const n = rng.int(104020, 895090);
        const clean = Math.floor(n / 1000) * 1000 + (rng.int(0, 1) ? rng.int(1, 9) * 10 + rng.int(1, 9) : rng.int(1, 9) * 100 + rng.int(1, 9));
        return { id: `1aL3ctx:${clean}`, city, n: clean };
      })[0];

      l3Z.forEach((it, i) => ctx.rec(3, i + 1, `Write in standard form: ${wordNumComma(it.n)}`, fmtNum(it.n)));
      l3S.forEach((it, i) => ctx.rec(3, i + 3, `Write in standard form: ${it.expr}`, fmtNum(it.n)));
      ctx.rec(3, 5, `A stadium near ${l3Ctx.city} sold ${wordNumComma(l3Ctx.n)} tickets. Write in standard form.`, fmtNum(l3Ctx.n));

      const s3 = sheet(G, ctx, 3, "Six-Digit Number Mastery", "Internal zeros & scrambled expanded form",
        "Pay close attention to zero placeholders and scrambled place values to write each 6-digit number.",
        key => vlist([
          ...l3Z.map((it, i) => qcell(i + 1, `Write in standard form: <b>${wordNumComma(it.n)}</b>`,
            `<div class="qrow">Standard form: ${inp(key, fmtNum(it.n), { size: 10 })}</div>`)),
          ...l3S.map((it, i) => qcell(i + 3, `Write the standard form of this scrambled expanded form: <b>${it.expr}</b>`,
            `<div class="qrow">Standard form: ${inp(key, fmtNum(it.n), { size: 10 })}</div>`)),
          qcell(5, `Last year, a museum near ${l3Ctx.city} welcomed <b>${wordNumComma(l3Ctx.n)}</b> visitors. Write this number in standard form.`,
            `<div class="qrow">Visitors: ${inp(key, fmtNum(l3Ctx.n), { size: 10 })}</div>`)
        ]),
        `500 + 300,000 + 4 + 7,000 = <b>307,504</b>`
      );
      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // =========================================================================
  // 3.NS.1.b — Place and Value of Each Digit in a Six-Digit Whole Number
  // =========================================================================
  register({
    code: "3.NS.1.b",
    strand: "NS",
    title: "Place and Value of Digits (Up to Six Digits)",
    levels: [
      "Identify the Place Name",
      "Identify the Value of a Digit",
      "Place, Value & Digit-Value Reasoning"
    ],
    build(ctx) {
      // L1: 6 cells — underline a digit, choose its place name
      const l1 = ctx.gen(6, (rng, idx) => {
        const n = makeDistinctDigits(rng, 6);
        const pIdx = idx % 6;
        const corr = PLACES[pIdx];
        const others = rng.shuffle(PLACES.filter(p => p !== corr)).slice(0, 3);
        const opts = rng.shuffle([corr, ...others]);
        return { id: `1bL1:${n}:${pIdx}`, n, pIdx, corr, opts, ansIdx: opts.indexOf(corr) };
      });
      l1.forEach((it, i) => ctx.rec(1, i + 1, `Place of digit ${digitAt(it.n, it.pIdx)} in ${fmtNum(it.n)}`, it.corr));

      const s1 = sheet(G, ctx, 1, "Identify the Place Name", "Ones through hundred thousands",
        "Look at the underlined digit in each 6-digit number. Click its place name.",
        key => grid(l1.map((it, i) => qcell(i + 1, `What place is the underlined digit in?`,
          `<div class="qrow">${underlineDigit(it.n, it.pIdx)}</div>${choice(key, it.opts, it.ansIdx)}`)), 2),
        `In <u>4</u>82,915, the 4 is in the <b>hundred thousands</b> place.`
      );

      // L2: 6 cells — underline a digit, write its value
      const l2 = ctx.gen(6, (rng, idx) => {
        const n = makeDistinctDigits(rng, 6);
        const pIdx = (idx + rng.int(0, 1)) % 6;
        const d = digitAt(n, pIdx);
        if (d === 0) return null;
        const val = d * Math.pow(10, pIdx);
        return { id: `1bL2:${n}:${pIdx}`, n, pIdx, d, val };
      });
      l2.forEach((it, i) => ctx.rec(2, i + 1, `Value of digit ${it.d} in ${fmtNum(it.n)}`, fmtNum(it.val)));

      const s2 = sheet(G, ctx, 2, "Identify the Value of a Digit", "Up to hundred thousands",
        "Write the value of the underlined digit in each number.",
        key => grid(l2.map((it, i) => qcell(i + 1, "Find the value of the underlined digit:",
          `<div class="qrow">${underlineDigit(it.n, it.pIdx)}</div><div class="qrow">Value: ${inp(key, fmtNum(it.val), { size: 9 })}</div>`)), 2),
        `In 6<u>7</u>3,204, the value of the 7 is <b>70,000</b>.`
      );

      // L3: 5 items (vlist) — 2 both place & value, 2 "which number has digit d with value v", 1 riddle
      const l3A = ctx.gen(2, rng => {
        const n = makeDistinctDigits(rng, 6);
        const pIdx = rng.pick([2, 3, 4, 5]);
        const d = digitAt(n, pIdx);
        if (d === 0) return null;
        const val = d * Math.pow(10, pIdx);
        const pOpts = rng.shuffle([PLACES[pIdx], ...rng.shuffle(PLACES.filter((_, j) => j !== pIdx)).slice(0, 2)]);
        return { id: `1bL3a:${n}:${pIdx}`, n, pIdx, d, val, pOpts, pAns: pOpts.indexOf(PLACES[pIdx]) };
      });
      const l3B = ctx.gen(2, rng => {
        const d = rng.int(2, 9);
        const pIdx = rng.pick([2, 3, 4, 5]);
        const val = d * Math.pow(10, pIdx);
        const makeWithDAt = (targetP) => {
          const others = rng.shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8, 9].filter(x => x !== d));
          const digs = [];
          for (let i = 5; i >= 0; i--) {
            if (i === targetP) digs.push(d);
            else {
              let x = others.pop();
              if (i === 5 && x === 0) x = others.pop();
              digs.push(x);
            }
          }
          return parseInt(digs.join(""), 10);
        };
        const wrongPs = rng.shuffle([0, 1, 2, 3, 4, 5].filter(x => x !== pIdx)).slice(0, 3);
        const corrNum = fmtNum(makeWithDAt(pIdx));
        const opts = rng.shuffle([corrNum, ...wrongPs.map(p => fmtNum(makeWithDAt(p)))]);
        return { id: `1bL3b:${d}:${pIdx}:${corrNum}`, d, pIdx, val, corrNum, opts, ansIdx: opts.indexOf(corrNum) };
      });
      const l3R = ctx.gen(1, rng => {
        const d5 = rng.int(1, 9), d4 = rng.int(1, 9), d3 = rng.int(0, 9), d2 = rng.int(1, 9), d1 = rng.int(0, 9), d0 = rng.int(1, 9);
        const n = d5 * 100000 + d4 * 10000 + d3 * 1000 + d2 * 100 + d1 * 10 + d0;
        return { id: `1bL3r:${n}`, d5, d4, d3, d2, d1, d0, n };
      })[0];

      l3A.forEach((it, i) => ctx.rec(3, i + 1, `Place and value of ${it.d} in ${fmtNum(it.n)}`, `${PLACES[it.pIdx]}; ${fmtNum(it.val)}`));
      l3B.forEach((it, i) => ctx.rec(3, i + 3, `Which number has digit ${it.d} with value ${fmtNum(it.val)}?`, it.corrNum));
      ctx.rec(3, 5, `Place-value riddle for ${fmtNum(l3R.n)}`, fmtNum(l3R.n));

      const s3 = sheet(G, ctx, 3, "Place & Value Problem Solving", "Distinguish place name from digit value",
        "Answer each place-value question carefully. Remember: <i>place</i> is a name, and <i>value</i> is a number.",
        key => vlist([
          ...l3A.map((it, i) => qcell(i + 1, `For ${underlineDigit(it.n, it.pIdx)}, choose the <b>place</b> and write the <b>value</b>:`,
            `<div class="qrow">Place: ${choice(key, it.pOpts, it.pAns)} &nbsp; Value: ${inp(key, fmtNum(it.val), { size: 9 })}</div>`)),
          ...l3B.map((it, i) => qcell(i + 3, `In which number does the digit <b>${it.d}</b> have a value of <b>${fmtNum(it.val)}</b>?`,
            choice(key, it.opts, it.ansIdx))),
          qcell(5, `<b>Number Riddle:</b> A 6-digit number has <b>${l3R.d5}</b> in the hundred thousands place, <b>${l3R.d4}</b> in the ten thousands place, <b>${l3R.d3}</b> in the thousands place, <b>${l3R.d2}</b> in the hundreds place, <b>${l3R.d1}</b> in the tens place, and <b>${l3R.d0}</b> in the ones place. What is the number?`,
            `<div class="qrow">Number: ${inp(key, fmtNum(l3R.n), { size: 10 })}</div>`)
        ]),
        `In <u>5</u>04,218: Place = <b>hundred thousands</b>; Value = <b>500,000</b>.`
      );
      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // =========================================================================
  // 3.NS.1.c — Compose and Decompose Numbers up to 9,999 in Multiple Ways
  // =========================================================================
  register({
    code: "3.NS.1.c",
    strand: "NS",
    title: "Compose & Decompose Whole Numbers (Up to 9,999)",
    levels: [
      "Base-10 Block Models & Basic Regrouping",
      "Compose & Decompose Up to 9,999",
      "Multiple Equivalent Representations"
    ],
    build(ctx) {
      // L1: 6 cells — 4 baseTenSvg/baseTen4Svg models, 2 regrouped place-value sums
      const l1Vis = ctx.gen(4, (rng, idx) => {
        const th = idx < 2 ? 0 : rng.int(1, 2);
        const h = rng.int(1, 3), t = rng.int(1, 6), o = rng.int(1, 8);
        const n = th * 1000 + h * 100 + t * 10 + o;
        return { id: `1cL1v:${n}`, n };
      });
      const l1Reg = ctx.gen(2, rng => {
        const th = rng.int(1, 4), h = rng.int(11, 18), t = rng.int(1, 8), o = rng.int(1, 9);
        const n = th * 1000 + h * 100 + t * 10 + o;
        return { id: `1cL1r:${th}:${h}:${t}:${o}`, th, h, t, o, n };
      });
      l1Vis.forEach((it, i) => ctx.rec(1, i + 1, `Write the number shown by base-10 blocks`, fmtNum(it.n)));
      l1Reg.forEach((it, i) => ctx.rec(1, i + 5, `Compose ${it.th} thousands + ${it.h} hundreds + ${it.t} tens + ${it.o} ones`, fmtNum(it.n)));

      const s1 = sheet(G, ctx, 1, "Base-10 Models & Composing", "Build whole numbers up to 9,999",
        "Write the standard number shown by each base-10 model or regrouped place-value description.",
        key => grid([
          ...l1Vis.map((it, i) => qcell(i + 1, "Write the number shown:",
            `${baseTen4Svg(it.n, { scale: 0.78 })}<div class="qrow">Number: ${inp(key, fmtNum(it.n), { size: 7 })}</div>`)),
          ...l1Reg.map((it, i) => qcell(i + 5, "Compose this number:",
            `<div style="font-size:11.5pt">${it.th} thousands + ${it.h} hundreds + ${it.t} tens + ${it.o} ones</div><div class="qrow">Standard form: ${inp(key, fmtNum(it.n), { size: 7 })}</div>`))
        ], 2),
        `1 thousand + 13 hundreds + 4 tens + 2 ones = 1,000 + 1,300 + 40 + 2 = <b>2,342</b>`
      );

      // L2: 6 cells — 3 compose with regrouping, 3 fill in missing decomposed value
      const l2Comp = ctx.gen(3, rng => {
        const mode = rng.int(0, 1);
        if (mode === 0) {
          const th = rng.int(1, 7), h = rng.int(11, 19), t = rng.int(1, 9), o = rng.int(0, 9);
          const n = th * 1000 + h * 100 + t * 10 + o;
          if (n > 9999) return null;
          return { id: `1cL2c:${th}:${h}:${t}:${o}`, txt: `${th} thousands + ${h} hundreds + ${t} tens + ${o} ones`, n };
        }
        const th = rng.int(2, 8), h = rng.int(1, 8), t = rng.int(12, 24), o = rng.int(1, 9);
        const n = th * 1000 + h * 100 + t * 10 + o;
        if (n > 9999) return null;
        return { id: `1cL2c2:${th}:${h}:${t}:${o}`, txt: `${th} thousands + ${h} hundreds + ${t} tens + ${o} ones`, n };
      });
      const l2Miss = ctx.gen(3, rng => {
        const th = rng.int(2, 8), h = rng.int(1, 8), t = rng.int(1, 8), o = rng.int(1, 9);
        const n = th * 1000 + h * 100 + t * 10 + o;
        const type = rng.int(0, 1);
        if (type === 0) {
          // borrow 1 thousand → +10 hundreds
          return { id: `1cL2m0:${n}`, n, before: `${th - 1} thousands + `, unit: ` hundreds + ${t} tens + ${o} ones`, ans: h + 10 };
        }
        // borrow 1 hundred → +10 tens
        return { id: `1cL2m1:${n}`, n, before: `${th} thousands + ${h - 1} hundreds + `, unit: ` tens + ${o} ones`, ans: t + 10 };
      });
      l2Comp.forEach((it, i) => ctx.rec(2, i + 1, `Compose ${it.txt}`, fmtNum(it.n)));
      l2Miss.forEach((it, i) => ctx.rec(2, i + 4, `Decompose ${fmtNum(it.n)}`, String(it.ans)));

      const s2 = sheet(G, ctx, 2, "Compose & Decompose Up to 9,999", "Regroup thousands, hundreds, tens, and ones",
        "Compose each regrouped number into standard form, or find the missing place-value count.",
        key => grid([
          ...l2Comp.map((it, i) => qcell(i + 1, "Write in standard form:",
            `<div style="font-size:11.5pt">${it.txt}</div><div class="qrow">Standard form: ${inp(key, fmtNum(it.n), { size: 7 })}</div>`)),
          ...l2Miss.map((it, i) => qcell(i + 4, `Complete the decomposition of <b>${fmtNum(it.n)}</b>:`,
            `<div class="qrow" style="font-size:11pt">${it.before}${inp(key, String(it.ans), { size: 4 })}${it.unit}</div>`))
        ], 2),
        `3,425 = 2 thousands + <b>14</b> hundreds + 2 tens + 5 ones`
      );

      // L3: 5 items (vlist) — 2 multi-select equivalent forms, 2 two-step missing regroup, 1 contextual factory problem
      const l3Multi = ctx.gen(2, rng => {
        const th = rng.int(2, 7), h = rng.int(1, 7), t = rng.int(1, 7), o = rng.int(1, 8);
        const n = th * 1000 + h * 100 + t * 10 + o;
        const c1 = `${th - 1} thousands + ${h + 10} hundreds + ${t} tens + ${o} ones`;
        const c2 = `${th} thousands + ${h - 1} hundreds + ${t + 10} tens + ${o} ones`;
        const w1 = `${th - 1} thousands + ${h + 1} hundreds + ${t} tens + ${o} ones`;
        const w2 = `${th} thousands + ${h} hundreds + ${t + 10} tens + ${o} ones`;
        const all = rng.shuffle([
          { txt: c1, ok: true }, { txt: c2, ok: true },
          { txt: w1, ok: false }, { txt: w2, ok: false }
        ]);
        const ansIdxs = all.map((x, idx) => x.ok ? idx : -1).filter(x => x >= 0);
        return { id: `1cL3m:${n}`, n, opts: all.map(x => x.txt), ansIdxs, ansStr: `${c1}; ${c2}` };
      });
      const l3Two = ctx.gen(2, rng => {
        const th = rng.int(3, 8), h = rng.int(2, 8), t = rng.int(1, 8), o = rng.int(1, 9);
        const n = th * 1000 + h * 100 + t * 10 + o;
        // n = (th-1) thousands + (h+9) hundreds + (t+10) tens + o ones
        return { id: `1cL3t:${n}`, n, th, h, t, o, ans: t + 10 };
      });
      const l3Word = ctx.gen(1, rng => {
        const name = rng.pick(NAMES);
        const item = rng.pick(["pencils", "stickers", "beads", "cards", "marbles"]);
        const th = rng.int(2, 6), h = rng.int(1, 8), t = rng.int(1, 8);
        const n = th * 1000 + h * 100 + t * 10;
        const boxes = th - 1;
        const ansH = h + 10;
        return { id: `1cL3w:${n}`, name, item, n, boxes, t, ansH };
      })[0];

      l3Multi.forEach((it, i) => ctx.rec(3, i + 1, `Select ALL equivalent ways to represent ${fmtNum(it.n)}`, it.ansStr));
      l3Two.forEach((it, i) => ctx.rec(3, i + 3, `Find missing tens in decomposition of ${fmtNum(it.n)}`, String(it.ans)));
      ctx.rec(3, 5, `${l3Word.name} packs ${fmtNum(l3Word.n)} ${l3Word.item} using ${l3Word.boxes} boxes of 1,000 and ${l3Word.t} packs of 10. How many packs of 100?`, String(l3Word.ansH));

      const s3 = sheet(G, ctx, 3, "Multiple Equivalent Ways", "Flexible composing & decomposing up to 9,999",
        "Represent numbers in more than one equivalent way by trading between place values.",
        key => vlist([
          ...l3Multi.map((it, i) => qcell(i + 1, `Select <b>BOTH</b> representations that equal <b>${fmtNum(it.n)}</b>:`,
            choice(key, it.opts, it.ansIdxs, true))),
          ...l3Two.map((it, i) => qcell(i + 3, `Fill in the missing number so both sides equal <b>${fmtNum(it.n)}</b>:`,
            `<div class="qrow">${fmtNum(it.n)} = ${it.th - 1} thousands + ${it.h + 9} hundreds + ${inp(key, String(it.ans), { size: 4 })} tens + ${it.o} ones</div>`)),
          qcell(5, `${l3Word.name} is packing <b>${fmtNum(l3Word.n)}</b> ${l3Word.item} into boxes of 1,000, packs of 100, and bundles of 10. If ${l3Word.name} uses <b>${l3Word.boxes}</b> boxes of 1,000 and <b>${l3Word.t}</b> bundles of 10, how many packs of 100 are needed?`,
            `<div class="qrow">Packs of 100: ${inp(key, String(l3Word.ansH), { size: 5 })}</div>`)
        ]),
        `4,230 = 3 thousands + 12 hundreds + 3 tens = 4 thousands + 1 hundred + 13 tens`
      );
      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // =========================================================================
  // 3.NS.1 — Parent: Place Value of Whole Numbers up to Six Digits
  // =========================================================================
  register({
    code: "3.NS.1",
    strand: "NS",
    title: "Place Value of Whole Numbers (Up to Six Digits)",
    parent: ["3.NS.1.a", "3.NS.1.b", "3.NS.1.c"],
    levels: [
      "Foundations: Forms, Places & Base-10 Models",
      "Standard Practice: 6-Digit Forms, Values & Regrouping",
      "Challenge: Multi-Way Place Value Synthesis"
    ],
    build(ctx) {
      // L1: 6 cells (2×3)
      const l1 = ctx.gen(1, rng => {
        const n1 = rng.int(12340, 89765);
        const n2 = rng.int(2104, 8956);
        const n3 = makeDistinctDigits(rng, 6), p3 = rng.pick([2, 3, 4, 5]);
        const n4 = makeDistinctDigits(rng, 5), p4 = rng.pick([1, 2, 3, 4]);
        const d4 = digitAt(n4, p4) || 1;
        const n5 = rng.int(1, 3) * 100 + rng.int(1, 5) * 10 + rng.int(1, 8);
        const th6 = rng.int(1, 3), h6 = rng.int(11, 16), t6 = rng.int(1, 7), o6 = rng.int(1, 9);
        const n6 = th6 * 1000 + h6 * 100 + t6 * 10 + o6;
        const pOpts3 = rng.shuffle([PLACES[p3], ...rng.shuffle(PLACES.filter((_, j) => j !== p3)).slice(0, 2)]);
        return {
          id: `1L1:${n1}:${n2}:${n3}:${n5}:${n6}`,
          n1, n2, n3, p3, pOpts3, pAns3: pOpts3.indexOf(PLACES[p3]),
          n4, p4, v4: digitAt(n4, p4) * Math.pow(10, p4),
          n5, th6, h6, t6, o6, n6
        };
      })[0];
      ctx.rec(1, 1, `Standard form of ${expandedForm(l1.n1)}`, fmtNum(l1.n1));
      ctx.rec(1, 2, `Standard form of ${wordNumComma(l1.n2)}`, fmtNum(l1.n2));
      ctx.rec(1, 3, `Place of digit ${digitAt(l1.n3, l1.p3)} in ${fmtNum(l1.n3)}`, PLACES[l1.p3]);
      ctx.rec(1, 4, `Value of digit ${digitAt(l1.n4, l1.p4)} in ${fmtNum(l1.n4)}`, fmtNum(l1.v4));
      ctx.rec(1, 5, `Number shown by base-10 blocks`, fmtNum(l1.n5));
      ctx.rec(1, 6, `Compose ${l1.th6} thousands + ${l1.h6} hundreds + ${l1.t6} tens + ${l1.o6} ones`, fmtNum(l1.n6));

      const s1 = sheet(G, ctx, 1, "Place Value Review: Foundations", "Forms, digit places, values & base-10",
        "Complete each place-value problem using standard form, place names, digit values, or base-10 blocks.",
        key => grid([
          qcell(1, "Write in standard form:", `<div style="font-size:11pt">${expandedForm(l1.n1)}</div><div class="qrow">Standard: ${inp(key, fmtNum(l1.n1), { size: 8 })}</div>`),
          qcell(2, "Write in standard form:", `<div style="font-size:11pt">${wordNumComma(l1.n2)}</div><div class="qrow">Standard: ${inp(key, fmtNum(l1.n2), { size: 8 })}</div>`),
          qcell(3, "Choose the place of the underlined digit:", `${underlineDigit(l1.n3, l1.p3)}${choice(key, l1.pOpts3, l1.pAns3)}`),
          qcell(4, "Write the value of the underlined digit:", `${underlineDigit(l1.n4, l1.p4)}<div class="qrow">Value: ${inp(key, fmtNum(l1.v4), { size: 8 })}</div>`),
          qcell(5, "Write the number shown:", `${baseTenSvg(l1.n5, { scale: 0.8 })}<div class="qrow">Number: ${inp(key, fmtNum(l1.n5), { size: 6 })}</div>`),
          qcell(6, "Compose the regrouped number:", `<div style="font-size:11pt">${l1.th6} thousands + ${l1.h6} hundreds + ${l1.t6} tens + ${l1.o6} ones</div><div class="qrow">Number: ${inp(key, fmtNum(l1.n6), { size: 7 })}</div>`)
        ], 2),
        `34,502 = 30,000 + 4,000 + 500 + 2`
      );

      // L2: 6 cells (2×3)
      const l2 = ctx.gen(1, rng => {
        const n1 = rng.int(105040, 950890);
        const n2 = makeDistinctDigits(rng, 6), p2 = rng.pick([3, 4, 5]);
        const d2 = digitAt(n2, p2);
        if (!d2) return null;
        const n3 = makeDistinctDigits(rng, 6), p3 = rng.pick([2, 3, 4, 5]);
        const pOpts3 = rng.shuffle([PLACES[p3], ...rng.shuffle(PLACES.filter((_, j) => j !== p3)).slice(0, 2)]);
        const th4 = rng.int(2, 7), h4 = rng.int(1, 8), t4 = rng.int(1, 8), o4 = rng.int(1, 9);
        const n4 = th4 * 1000 + h4 * 100 + t4 * 10 + o4;
        const th5 = rng.int(1, 2), h5 = rng.int(1, 3), t5 = rng.int(2, 5), o5 = rng.int(1, 7);
        const n5 = th5 * 1000 + h5 * 100 + t5 * 10 + o5;
        const a6 = rng.int(1, 8), b6 = rng.int(1, 9), c6 = rng.int(1, 9), d6 = rng.int(1, 9);
        const n6 = a6 * 100000 + b6 * 1000 + c6 * 100 + d6;
        return {
          id: `1L2:${n1}:${n2}:${n4}:${n5}:${n6}`,
          n1, n2, p2, v2: d2 * Math.pow(10, p2),
          n3, p3, pOpts3, pAns3: pOpts3.indexOf(PLACES[p3]),
          th4, h4, t4, o4, n4, n5, n6
        };
      })[0];
      ctx.rec(2, 1, `Standard form of ${wordNumComma(l2.n1)}`, fmtNum(l2.n1));
      ctx.rec(2, 2, `Value of digit ${digitAt(l2.n2, l2.p2)} in ${fmtNum(l2.n2)}`, fmtNum(l2.v2));
      ctx.rec(2, 3, `Place of digit ${digitAt(l2.n3, l2.p3)} in ${fmtNum(l2.n3)}`, PLACES[l2.p3]);
      ctx.rec(2, 4, `Missing hundreds in ${fmtNum(l2.n4)}`, String(l2.h4 + 10));
      ctx.rec(2, 5, `Number shown by base-10 blocks`, fmtNum(l2.n5));
      ctx.rec(2, 6, `Standard form of ${expandedForm(l2.n6)}`, fmtNum(l2.n6));

      const s2 = sheet(G, ctx, 2, "Six-Digit Place Value Practice", "Read, write, identify values & regroup",
        "Solve each place-value problem involving numbers up to 999,999.",
        key => grid([
          qcell(1, "Write in standard form:", `<div style="font-size:10.5pt">${wordNumComma(l2.n1)}</div><div class="qrow">Standard: ${inp(key, fmtNum(l2.n1), { size: 9 })}</div>`),
          qcell(2, "Write the value of the underlined digit:", `${underlineDigit(l2.n2, l2.p2)}<div class="qrow">Value: ${inp(key, fmtNum(l2.v2), { size: 9 })}</div>`),
          qcell(3, "Choose the place of the underlined digit:", `${underlineDigit(l2.n3, l2.p3)}${choice(key, l2.pOpts3, l2.pAns3)}`),
          qcell(4, `Decompose <b>${fmtNum(l2.n4)}</b>:`, `<div class="qrow" style="font-size:11pt">${l2.th4 - 1} thousands + ${inp(key, String(l2.h4 + 10), { size: 4 })} hundreds + ${l2.t4} tens + ${l2.o4} ones</div>`),
          qcell(5, "Write the number shown:", `${baseTen4Svg(l2.n5, { scale: 0.72 })}<div class="qrow">Number: ${inp(key, fmtNum(l2.n5), { size: 7 })}</div>`),
          qcell(6, "Write in standard form:", `<div style="font-size:11pt">${expandedForm(l2.n6)}</div><div class="qrow">Standard: ${inp(key, fmtNum(l2.n6), { size: 9 })}</div>`)
        ], 2),
        `508,042 has <b>8</b> in the thousands place (value <b>8,000</b>).`
      );

      // L3: 5 items (vlist)
      const l3 = ctx.gen(1, rng => {
        const n1 = rng.int(2, 9) * 100000 + rng.int(1, 9) * 1000 + rng.int(1, 9) * 10 + rng.int(1, 9);
        const scram = rng.shuffle(expandedForm(n1).split(" + ")).join(" + ");
        const d2 = rng.int(2, 9), p2 = rng.pick([3, 4, 5]), val2 = d2 * Math.pow(10, p2);
        const mkWith = tp => {
          const rest = rng.shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9].filter(x => x !== d2));
          return parseInt([5, 4, 3, 2, 1, 0].map(i => i === tp ? d2 : rest.pop()).join(""), 10);
        };
        const cNum2 = fmtNum(mkWith(p2));
        const wps = rng.shuffle([0, 1, 2, 3, 4, 5].filter(x => x !== p2)).slice(0, 3);
        const opts2 = rng.shuffle([cNum2, ...wps.map(p => fmtNum(mkWith(p)))]);

        const th3 = rng.int(2, 7), h3 = rng.int(1, 7), t3 = rng.int(1, 7), o3 = rng.int(1, 8);
        const n3 = th3 * 1000 + h3 * 100 + t3 * 10 + o3;
        const eqA = `${th3 - 1} thousands + ${h3 + 10} hundreds + ${t3} tens + ${o3} ones`;
        const eqB = `${th3} thousands + ${h3 - 1} hundreds + ${t3 + 10} tens + ${o3} ones`;
        const badA = `${th3 - 1} thousands + ${h3 + 1} hundreds + ${t3} tens + ${o3} ones`;
        const badB = `${th3} thousands + ${h3 + 10} hundreds + ${t3} tens + ${o3} ones`;
        const m3 = rng.shuffle([{ t: eqA, ok: 1 }, { t: eqB, ok: 1 }, { t: badA, ok: 0 }, { t: badB, ok: 0 }]);

        const n4 = rng.int(301005, 809095);
        const clean4 = Math.floor(n4 / 100000) * 100000 + rng.int(1, 9) * 1000 + rng.int(1, 9) * 10 + rng.int(1, 9);

        const th5 = rng.int(3, 8), h5 = rng.int(1, 8), t5 = rng.int(1, 8), o5 = rng.int(1, 9);
        const n5 = th5 * 1000 + h5 * 100 + t5 * 10 + o5;
        return {
          id: `1L3:${n1}:${cNum2}:${n3}:${clean4}:${n5}`,
          n1, scram, d2, val2, cNum2, opts2, ans2: opts2.indexOf(cNum2),
          n3, opts3: m3.map(x => x.t), ans3: m3.map((x, i) => x.ok ? i : -1).filter(i => i >= 0), ans3Str: `${eqA}; ${eqB}`,
          n4: clean4, th5, h5, t5, o5, n5
        };
      })[0];

      ctx.rec(3, 1, `Standard form of ${l3.scram}`, fmtNum(l3.n1));
      ctx.rec(3, 2, `Which number has digit ${l3.d2} with value ${fmtNum(l3.val2)}?`, l3.cNum2);
      ctx.rec(3, 3, `Select BOTH equivalent decompositions of ${fmtNum(l3.n3)}`, l3.ans3Str);
      ctx.rec(3, 4, `Standard form of ${wordNumComma(l3.n4)}`, fmtNum(l3.n4));
      ctx.rec(3, 5, `Find missing tens in ${fmtNum(l3.n5)}`, String(l3.t5 + 10));

      const s3 = sheet(G, ctx, 3, "Place Value Synthesis Challenge", "Six-digit forms, values & flexible regrouping",
        "Apply all Grade 3 place-value strategies to solve each problem.",
        key => vlist([
          qcell(1, `Write this scrambled expanded form in standard form: <b>${l3.scram}</b>`,
            `<div class="qrow">Standard form: ${inp(key, fmtNum(l3.n1), { size: 10 })}</div>`),
          qcell(2, `In which number does the digit <b>${l3.d2}</b> have a value of <b>${fmtNum(l3.val2)}</b>?`,
            choice(key, l3.opts2, l3.ans2)),
          qcell(3, `Select <b>BOTH</b> equivalent ways to compose <b>${fmtNum(l3.n3)}</b>:`,
            choice(key, l3.opts3, l3.ans3, true)),
          qcell(4, `Write <b>${wordNumComma(l3.n4)}</b> in standard form:`,
            `<div class="qrow">Standard form: ${inp(key, fmtNum(l3.n4), { size: 10 })}</div>`),
          qcell(5, `Fill in the missing tens: <b>${fmtNum(l3.n5)}</b> = ${l3.th5 - 1} thousands + ${l3.h5 + 9} hundreds + ${inp(key, String(l3.t5 + 10), { size: 4 })} tens + ${l3.o5} ones`, "")
        ]),
        `7,042 = 6 thousands + 10 hundreds + 4 tens + 2 ones`
      );
      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // =========================================================================
  // 3.NS.2.a — Compare Two Whole Numbers (≤ 9,999) Using Words & Symbols
  // =========================================================================
  register({
    code: "3.NS.2.a",
    strand: "NS",
    title: "Compare Two Whole Numbers (Up to 9,999)",
    levels: [
      "Compare 3- and 4-Digit Numbers (<, =, >)",
      "Compare Close Numbers & Expressions (<, =, >, ≠)",
      "Comparison Words, Missing Digits & Word Problems"
    ],
    build(ctx) {
      // L1: 6 cells — 2 with baseTenSvg (3-digit), 4 with 4-digit numbers (include 1 equal pair)
      const l1 = ctx.gen(6, (rng, idx) => {
        if (idx < 2) {
          const a = rng.int(1, 3) * 100 + rng.int(1, 5) * 10 + rng.int(1, 8);
          const b = rng.int(1, 3) * 100 + rng.int(1, 5) * 10 + rng.int(1, 8);
          return { id: `2aL1v:${a}:${b}`, a, b, vis: true, sym: symCmp(a, b) };
        }
        if (idx === 5) {
          const a = rng.int(1200, 9500);
          return { id: `2aL1e:${a}`, a, b: a, vis: false, sym: "=" };
        }
        const a = rng.int(1050, 9890);
        const delta = rng.pick([-1000, -100, -10, 10, 100, 1000, -250, 340]);
        const b = Math.max(1000, Math.min(9999, a + delta));
        if (a === b) return null;
        return { id: `2aL1n:${a}:${b}`, a, b, vis: false, sym: symCmp(a, b) };
      });
      l1.forEach((it, i) => ctx.rec(1, i + 1, `Compare ${fmtNum(it.a)} and ${fmtNum(it.b)}`, it.sym));

      const s1 = sheet(G, ctx, 1, "Compare Whole Numbers", "Use <, =, or > up to 9,999",
        "Click each circle to choose <b>&lt;</b>, <b>=</b>, or <b>&gt;</b> to compare the two numbers.",
        key => grid(l1.map((it, i) => qcell(i + 1, "Compare the two numbers:",
          it.vis
            ? `<div class="qrow" style="justify-content:center;width:100%">${baseTenSvg(it.a, { scale: 0.62 })} ${cmp(key, it.sym, "<,=,>")} ${baseTenSvg(it.b, { scale: 0.62 })}</div><div class="small" style="text-align:center;width:100%">${fmtNum(it.a)} &nbsp;&nbsp; ${fmtNum(it.b)}</div>`
            : `<div class="qrow big-eq" style="justify-content:center;width:100%">${fmtNum(it.a)} ${cmp(key, it.sym, "<,=,>")} ${fmtNum(it.b)}</div>`, true)), 2),
        `3,482 <b>&lt;</b> 3,842 &nbsp;(4 hundreds is less than 8 hundreds)`
      );

      // L2: 6 cells — 4 tricky 4-digit pairs (<,=,>), 2 standard vs expanded (=, ≠)
      const l2A = ctx.gen(4, rng => {
        const th = rng.int(1, 9), h = rng.int(0, 9), t = rng.int(0, 9), o = rng.int(0, 9);
        const a = th * 1000 + h * 100 + t * 10 + o;
        const swap = rng.pick([
          th * 1000 + t * 100 + h * 10 + o,
          th * 1000 + h * 100 + o * 10 + t,
          th * 1000 + o * 100 + t * 10 + h
        ]);
        const b = swap;
        return { id: `2aL2a:${a}:${b}`, a, b, sym: symCmp(a, b) };
      });
      const l2B = ctx.gen(2, (rng, idx) => {
        const th = rng.int(2, 8), h = rng.int(1, 9), t = rng.int(1, 9), o = rng.int(1, 9);
        const a = th * 1000 + h * 100 + t * 10 + o;
        const isEq = idx === 0;
        const b = isEq ? a : th * 1000 + h * 100 + o; // missing tens term
        return { id: `2aL2b:${a}:${b}`, a, b, bDisp: expandedForm(b), sym: isEq ? "=" : "≠" };
      });
      l2A.forEach((it, i) => ctx.rec(2, i + 1, `Compare ${fmtNum(it.a)} and ${fmtNum(it.b)}`, it.sym));
      l2B.forEach((it, i) => ctx.rec(2, i + 5, `Compare ${fmtNum(it.a)} and ${it.bDisp} (= or ≠)`, it.sym));

      const s2 = sheet(G, ctx, 2, "Compare with <, =, >, and ≠", "Close digits & expanded forms (≤ 9,999)",
        "Click each circle to choose the true symbol (<b>&lt;, =, &gt;</b> or <b>=, ≠</b>).",
        key => grid([
          ...l2A.map((it, i) => qcell(i + 1, "Compare (<, =, >):",
            `<div class="qrow big-eq" style="justify-content:center;width:100%">${fmtNum(it.a)} ${cmp(key, it.sym, "<,=,>")} ${fmtNum(it.b)}</div>`, true)),
          ...l2B.map((it, i) => qcell(i + 5, "Equal (=) or Not Equal (≠)?",
            `<div class="qrow" style="justify-content:center;width:100%;font-size:12pt"><b>${fmtNum(it.a)}</b> ${cmp(key, it.sym, "=,≠")} <b>${it.bDisp}</b></div>`, true))
        ], 2),
        `5,420 <b>≠</b> 5,000 + 400 + 2 &nbsp;(because 5,420 ≠ 5,402)`
      );

      // L3: 5 items (vlist) — 2 words comparison choice, 2 regrouped/expanded cmp, 1 word problem
      const l3W = ctx.gen(2, rng => {
        const a = rng.int(1400, 9600);
        const b = a + rng.pick([-400, -50, 0, 60, 500]);
        const phrase = a < b ? "is less than" : a > b ? "is greater than" : "is equal to";
        const opts = ["is greater than", "is less than", "is equal to"];
        return { id: `2aL3w:${a}:${b}`, a, b, opts, ansIdx: opts.indexOf(phrase), phrase };
      });
      const l3E = ctx.gen(2, (rng, idx) => {
        const th = rng.int(2, 7), h = rng.int(1, 8), t = rng.int(1, 8), o = rng.int(1, 9);
        const a = th * 1000 + h * 100 + t * 10 + o;
        const eq = idx === 0;
        const bTxt = eq
          ? `${th - 1} thousands + ${h + 10} hundreds + ${t} tens + ${o} ones`
          : `${th - 1} thousands + ${h + 1} hundreds + ${t} tens + ${o} ones`;
        return { id: `2aL3e:${a}:${eq}`, a, bTxt, sym: eq ? "=" : "≠" };
      });
      const l3Ctx = ctx.gen(1, rng => {
        const [n1, n2] = pickNames(rng, 2);
        const a = rng.int(2100, 8900);
        const b = a + rng.pick([-310, -85, 95, 420]);
        const askMore = rng.int(0, 1) === 1;
        const winner = askMore ? (a > b ? n1 : n2) : (a < b ? n1 : n2);
        return { id: `2aL3ctx:${a}:${b}:${askMore}`, n1, n2, a, b, askMore, winner };
      })[0];

      l3W.forEach((it, i) => ctx.rec(3, i + 1, `Words to compare ${fmtNum(it.a)} and ${fmtNum(it.b)}`, it.phrase));
      l3E.forEach((it, i) => ctx.rec(3, i + 3, `Compare ${fmtNum(it.a)} and ${it.bTxt}`, it.sym));
      ctx.rec(3, 5, `${l3Ctx.n1} (${fmtNum(l3Ctx.a)} steps) vs ${l3Ctx.n2} (${fmtNum(l3Ctx.b)} steps): who walked ${l3Ctx.askMore ? "more" : "fewer"}?`, l3Ctx.winner);

      const s3 = sheet(G, ctx, 3, "Comparing Numbers in Words & Stories", "Symbols, regrouped forms & contexts",
        "Compare whole numbers up to 9,999 using words, symbols, and real-world data.",
        key => vlist([
          ...l3W.map((it, i) => qcell(i + 1, `Choose the words that make a true statement: <b>${fmtNum(it.a)}</b> ________ <b>${fmtNum(it.b)}</b>`,
            choice(key, it.opts, it.ansIdx))),
          ...l3E.map((it, i) => qcell(i + 3, "Click the circle to choose <b>=</b> or <b>≠</b>:",
            `<div class="qrow"><b>${fmtNum(it.a)}</b> ${cmp(key, it.sym, "=,≠")} <span>${it.bTxt}</span></div>`)),
          qcell(5, `${l3Ctx.n1} walked <b>${fmtNum(l3Ctx.a)}</b> steps and ${l3Ctx.n2} walked <b>${fmtNum(l3Ctx.b)}</b> steps. Who walked <b>${l3Ctx.askMore ? "more" : "fewer"}</b> steps?`,
            choice(key, [l3Ctx.n1, l3Ctx.n2], l3Ctx.winner === l3Ctx.n1 ? 0 : 1))
        ]),
        `4,250 <b>is greater than</b> 4,205 &nbsp;(4,250 &gt; 4,205)`
      );
      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // =========================================================================
  // 3.NS.2.b — Order Up to Three Whole Numbers (≤ 9,999)
  // =========================================================================
  register({
    code: "3.NS.2.b",
    strand: "NS",
    title: "Order Up to Three Whole Numbers (≤ 9,999)",
    levels: [
      "Order 3 Numbers: Least to Greatest",
      "Least to Greatest & Greatest to Least (Close Digits)",
      "Contextual Ordering & Missing Middle Number"
    ],
    build(ctx) {
      function makeTriple(rng, close) {
        if (!close) {
          const set = new Set();
          while (set.size < 3) set.add(rng.int(450, 9850));
          return [...set];
        }
        const th = rng.int(1, 9);
        const digs = rng.shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 3);
        const set = new Set([
          th * 1000 + digs[0] * 100 + digs[1] * 10 + digs[2],
          th * 1000 + digs[1] * 100 + digs[2] * 10 + digs[0],
          th * 1000 + digs[2] * 100 + digs[0] * 10 + digs[1]
        ]);
        if (set.size < 3) return null;
        return [...set];
      }

      // L1: 5 items (vlist) — Least to Greatest
      const l1 = ctx.gen(5, rng => {
        const nums = makeTriple(rng, false);
        const sorted = [...nums].sort((a, b) => a - b);
        let shown = rng.shuffle(nums);
        if (shown.every((v, i) => v === sorted[i])) shown = [shown[1], shown[2], shown[0]];
        return { id: `2bL1:${sorted.join(",")}`, shown: shown.map(fmtNum), sorted: sorted.map(fmtNum) };
      });
      l1.forEach((it, i) => ctx.rec(1, i + 1, `Order least to greatest: ${it.shown.join(", ")}`, it.sorted.join(", ")));

      const s1 = sheet(G, ctx, 1, "Order 3 Numbers: Least → Greatest", "Whole numbers up to 9,999",
        "Click or drag the number chips into the boxes in order from <b>least to greatest</b>.",
        key => vlist(l1.map((it, i) => qcell(i + 1, "Order from least to greatest:",
          ord(key, it.shown, it.sorted, "Least → Greatest")))),
        `3,410 , 985 , 3,140 &nbsp;→&nbsp; <b>985 , 3,140 , 3,410</b>`
      );

      // L2: 5 items (vlist) — 3 Least→Greatest, 2 Greatest→Least with close digits
      const l2 = ctx.gen(5, (rng, idx) => {
        const nums = makeTriple(rng, true);
        if (!nums) return null;
        const desc = idx >= 3;
        const sorted = [...nums].sort((a, b) => desc ? b - a : a - b);
        let shown = rng.shuffle(nums);
        if (shown.every((v, i) => v === sorted[i])) shown = [shown[2], shown[0], shown[1]];
        return { id: `2bL2:${desc}:${sorted.join(",")}`, desc, shown: shown.map(fmtNum), sorted: sorted.map(fmtNum) };
      });
      l2.forEach((it, i) => ctx.rec(2, i + 1, `Order ${it.desc ? "greatest to least" : "least to greatest"}: ${it.shown.join(", ")}`, it.sorted.join(", ")));

      const s2 = sheet(G, ctx, 2, "Order Close 4-Digit Numbers", "Least → Greatest & Greatest → Least",
        "Compare place values from left to right, then place the chips in the requested order.",
        key => vlist(l2.map((it, i) => qcell(i + 1, `Order from <b>${it.desc ? "greatest to least" : "least to greatest"}</b>:`,
          ord(key, it.shown, it.sorted, it.desc ? "Greatest → Least" : "Least → Greatest")))),
        `Greatest → Least: 6,804 , 6,480 , 6,084`
      );

      // L3: 5 items (vlist) — 3 contextual ord, 2 missing middle number choice
      const contexts = [
        { unit: "feet tall", label: "mountain heights" },
        { unit: "points", label: "video game scores" },
        { unit: "books", label: "library books" },
        { unit: "miles", label: "road-trip distances" }
      ];
      const l3Ord = ctx.gen(3, (rng, idx) => {
        const nums = makeTriple(rng, true);
        if (!nums) return null;
        const desc = idx === 2;
        const sorted = [...nums].sort((a, b) => desc ? b - a : a - b);
        let shown = rng.shuffle(nums);
        if (shown.every((v, i) => v === sorted[i])) shown = [shown[1], shown[2], shown[0]];
        const c = contexts[idx % contexts.length];
        return { id: `2bL3o:${sorted.join(",")}:${desc}`, c, desc, shown: shown.map(fmtNum), sorted: sorted.map(fmtNum) };
      });
      const l3Mid = ctx.gen(2, rng => {
        const lo = rng.int(2100, 7500);
        const hi = lo + rng.int(120, 450);
        const mid = rng.int(lo + 20, hi - 20);
        const d1 = lo - rng.int(10, 120);
        const d2 = hi + rng.int(10, 180);
        const d3 = lo - rng.int(200, 500);
        const opts = rng.shuffle([mid, d1, d2, d3]).map(fmtNum);
        return { id: `2bL3m:${lo}:${mid}:${hi}`, lo, hi, mid, opts, ansIdx: opts.indexOf(fmtNum(mid)) };
      });
      l3Ord.forEach((it, i) => ctx.rec(3, i + 1, `Order ${it.c.label} (${it.desc ? "greatest to least" : "least to greatest"}): ${it.shown.join(", ")}`, it.sorted.join(", ")));
      l3Mid.forEach((it, i) => ctx.rec(3, i + 4, `Number between ${fmtNum(it.lo)} and ${fmtNum(it.hi)}`, fmtNum(it.mid)));

      const s3 = sheet(G, ctx, 3, "Ordering Numbers in Context", "Real-world ordering & missing-number reasoning",
        "Order each real-world set of numbers, or choose the number that belongs in the middle.",
        key => vlist([
          ...l3Ord.map((it, i) => qcell(i + 1, `Order these ${it.c.label} (${it.c.unit}) from <b>${it.desc ? "greatest to least" : "least to greatest"}</b>:`,
            ord(key, it.shown, it.sorted, it.desc ? "Greatest → Least" : "Least → Greatest"))),
          ...l3Mid.map((it, i) => qcell(i + 4, `Which number makes this list go from <b>least to greatest</b>? &nbsp; <b>${fmtNum(it.lo)}</b> , ____ , <b>${fmtNum(it.hi)}</b>`,
            choice(key, it.opts, it.ansIdx)))
        ]),
        `4,120 , <b>4,250</b> , 4,310 is ordered least → greatest.`
      );
      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // =========================================================================
  // 3.NS.2 — Parent: Compare and Order Whole Numbers up to 9,999
  // =========================================================================
  register({
    code: "3.NS.2",
    strand: "NS",
    title: "Compare & Order Whole Numbers (Up to 9,999)",
    parent: ["3.NS.2.a", "3.NS.2.b"],
    levels: [
      "Foundations: Compare & Order ≤ 9,999",
      "Standard Practice: <, =, >, ≠ & Both Directions",
      "Challenge: Multi-Form Comparisons & Ordering"
    ],
    build(ctx) {
      function mkOrd(rng, desc) {
        const th = rng.int(1, 9);
        const d = rng.shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 3);
        const nums = [th * 1000 + d[0] * 100 + d[1] * 10 + d[2], th * 1000 + d[1] * 100 + d[2] * 10 + d[0], th * 1000 + d[2] * 100 + d[0] * 10 + d[1]];
        const sorted = [...nums].sort((a, b) => desc ? b - a : a - b);
        let shown = rng.shuffle(nums);
        if (shown.every((v, i) => v === sorted[i])) shown = [shown[1], shown[2], shown[0]];
        return { shown: shown.map(fmtNum), sorted: sorted.map(fmtNum) };
      }

      // L1: 5 items (vlist): 3 cmp + 2 ord
      const l1C = ctx.gen(3, rng => {
        const a = rng.int(1100, 9500), b = a + rng.pick([-500, -40, 0, 80, 600]);
        return { id: `2L1c:${a}:${b}`, a, b, sym: symCmp(a, b) };
      });
      const l1O = ctx.gen(2, rng => {
        const o = mkOrd(rng, false);
        return { id: `2L1o:${o.sorted.join(",")}`, ...o };
      });
      l1C.forEach((it, i) => ctx.rec(1, i + 1, `Compare ${fmtNum(it.a)} and ${fmtNum(it.b)}`, it.sym));
      l1O.forEach((it, i) => ctx.rec(1, i + 4, `Order least to greatest: ${it.shown.join(", ")}`, it.sorted.join(", ")));

      const s1 = sheet(G, ctx, 1, "Compare & Order Review: Foundations", "Whole numbers up to 9,999",
        "Compare each pair of numbers using <, =, or >, then order each set of three numbers.",
        key => vlist([
          ...l1C.map((it, i) => qcell(i + 1, "Compare:", `<div class="qrow big-eq">${fmtNum(it.a)} ${cmp(key, it.sym, "<,=,>")} ${fmtNum(it.b)}</div>`)),
          ...l1O.map((it, i) => qcell(i + 4, "Order from least to greatest:", ord(key, it.shown, it.sorted, "Least → Greatest")))
        ]),
        `2,315 &lt; 2,513 &nbsp;|&nbsp; Least → Greatest: 1,402 , 1,420 , 1,429`
      );

      // L2: 5 items (vlist): 2 cmp (<,=,>), 1 cmp (=,≠), 2 ord (1 L→G, 1 G→L)
      const l2C = ctx.gen(2, rng => {
        const th = rng.int(2, 9), h = rng.int(1, 8), t = rng.int(0, 9), o = rng.int(1, 9);
        const a = th * 1000 + h * 100 + t * 10 + o;
        const b = th * 1000 + t * 100 + h * 10 + o;
        return { id: `2L2c:${a}:${b}`, a, b, sym: symCmp(a, b) };
      });
      const l2E = ctx.gen(1, rng => {
        const th = rng.int(2, 8), h = rng.int(1, 8), t = rng.int(1, 8), o = rng.int(1, 9);
        const a = th * 1000 + h * 100 + t * 10 + o;
        const eq = rng.int(0, 1) === 1;
        const b = eq ? a : th * 1000 + h * 100 + o;
        return { id: `2L2e:${a}:${eq}`, a, bDisp: expandedForm(b), sym: eq ? "=" : "≠" };
      })[0];
      const l2O = ctx.gen(2, (rng, idx) => {
        const desc = idx === 1;
        const o = mkOrd(rng, desc);
        return { id: `2L2o:${desc}:${o.sorted.join(",")}`, desc, ...o };
      });
      l2C.forEach((it, i) => ctx.rec(2, i + 1, `Compare ${fmtNum(it.a)} and ${fmtNum(it.b)}`, it.sym));
      ctx.rec(2, 3, `Compare ${fmtNum(l2E.a)} and ${l2E.bDisp}`, l2E.sym);
      l2O.forEach((it, i) => ctx.rec(2, i + 4, `Order ${it.desc ? "greatest to least" : "least to greatest"}: ${it.shown.join(", ")}`, it.sorted.join(", ")));

      const s2 = sheet(G, ctx, 2, "Compare & Order Practice", "Use <, =, >, ≠ and order in both directions",
        "Choose the correct comparison symbol, then order each trio of 4-digit numbers.",
        key => vlist([
          ...l2C.map((it, i) => qcell(i + 1, "Compare (<, =, >):", `<div class="qrow big-eq">${fmtNum(it.a)} ${cmp(key, it.sym, "<,=,>")} ${fmtNum(it.b)}</div>`)),
          qcell(3, "Equal (=) or Not Equal (≠)?", `<div class="qrow"><b>${fmtNum(l2E.a)}</b> ${cmp(key, l2E.sym, "=,≠")} <b>${l2E.bDisp}</b></div>`),
          ...l2O.map((it, i) => qcell(i + 4, `Order from <b>${it.desc ? "greatest to least" : "least to greatest"}</b>:`,
            ord(key, it.shown, it.sorted, it.desc ? "Greatest → Least" : "Least → Greatest")))
        ]),
        `7,048 ≠ 7,000 + 400 + 8`
      );

      // L3: 5 items (vlist)
      const l3 = ctx.gen(1, rng => {
        const a1 = rng.int(2300, 8900), b1 = a1 + rng.pick([-120, 140]);
        const ph1 = a1 < b1 ? "is less than" : "is greater than";
        const th2 = rng.int(2, 7), h2 = rng.int(1, 8), t2 = rng.int(1, 8), o2 = rng.int(1, 9);
        const a2 = th2 * 1000 + h2 * 100 + t2 * 10 + o2;
        const eq2 = rng.int(0, 1) === 1;
        const b2Txt = eq2 ? `${th2 - 1} thousands + ${h2 + 10} hundreds + ${t2} tens + ${o2} ones`
          : `${th2 - 1} thousands + ${h2 + 1} hundreds + ${t2} tens + ${o2} ones`;
        const o3 = mkOrd(rng, false);
        const o4 = mkOrd(rng, true);
        const lo5 = rng.int(3100, 7200), hi5 = lo5 + rng.int(180, 420), mid5 = rng.int(lo5 + 25, hi5 - 25);
        const opts5 = rng.shuffle([mid5, lo5 - 40, hi5 + 55, lo5 - 210]).map(fmtNum);
        return {
          id: `2L3:${a1}:${b1}:${a2}:${o3.sorted.join(",")}:${mid5}`,
          a1, b1, ph1, a2, b2Txt, sym2: eq2 ? "=" : "≠", o3, o4, lo5, hi5, mid5, opts5, ans5: opts5.indexOf(fmtNum(mid5))
        };
      })[0];
      ctx.rec(3, 1, `Words to compare ${fmtNum(l3.a1)} and ${fmtNum(l3.b1)}`, l3.ph1);
      ctx.rec(3, 2, `Compare ${fmtNum(l3.a2)} and ${l3.b2Txt}`, l3.sym2);
      ctx.rec(3, 3, `Order least to greatest: ${l3.o3.shown.join(", ")}`, l3.o3.sorted.join(", "));
      ctx.rec(3, 4, `Order greatest to least: ${l3.o4.shown.join(", ")}`, l3.o4.sorted.join(", "));
      ctx.rec(3, 5, `Number between ${fmtNum(l3.lo5)} and ${fmtNum(l3.hi5)}`, fmtNum(l3.mid5));

      const s3 = sheet(G, ctx, 3, "Compare & Order Challenge", "Words, regrouped forms & missing values",
        "Compare and order 4-digit numbers across symbols, words, and regrouped forms.",
        key => vlist([
          qcell(1, `Choose the words that make a true statement: <b>${fmtNum(l3.a1)}</b> ____ <b>${fmtNum(l3.b1)}</b>`,
            choice(key, ["is greater than", "is less than", "is equal to"], l3.ph1 === "is greater than" ? 0 : 1)),
          qcell(2, "Choose <b>=</b> or <b>≠</b>:", `<div class="qrow"><b>${fmtNum(l3.a2)}</b> ${cmp(key, l3.sym2, "=,≠")} ${l3.b2Txt}</div>`),
          qcell(3, "Order these ticket counts from <b>least to greatest</b>:", ord(key, l3.o3.shown, l3.o3.sorted, "Least → Greatest")),
          qcell(4, "Order these game scores from <b>greatest to least</b>:", ord(key, l3.o4.shown, l3.o4.sorted, "Greatest → Least")),
          qcell(5, `Which number fits in order from least to greatest? &nbsp; <b>${fmtNum(l3.lo5)}</b> , ____ , <b>${fmtNum(l3.hi5)}</b>`,
            choice(key, l3.opts5, l3.ans5))
        ]),
        `5,120 &lt; 5,201 &lt; 5,210`
      );
      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // =========================================================================
  // 3.NS.3.a — Represent & Name Fractions and Mixed Numbers (Area, Length, Set)
  // =========================================================================
  register({
    code: "3.NS.3.a",
    strand: "NS",
    title: "Represent & Name Fractions and Mixed Numbers",
    levels: [
      "Name Fractions from Area, Set & Length Models",
      "Shade Models & Name Mixed Numbers",
      "Mixed Models & Real-World Fraction Reasoning"
    ],
    build(ctx) {
      // L1: 6 cells — 2 area (bar, circle), 2 set, 2 length (number line)
      const l1 = ctx.gen(6, (rng, idx) => {
        const d = rng.pick(DENS);
        const n = rng.int(1, d - 1);
        const kind = idx < 2 ? (idx === 0 ? "bar" : "circle") : idx < 4 ? "set" : "line";
        return { id: `3aL1:${kind}:${n}/${d}`, n, d, kind };
      });
      l1.forEach((it, i) => ctx.rec(1, i + 1, `Name the fraction shown (${it.kind} model)`, `${it.n}/${it.d}`));

      const s1 = sheet(G, ctx, 1, "Name Fractions from Models", "Area, set, and length models",
        "Write the fraction represented by the shaded part or marked point on each model.",
        key => grid(l1.map((it, i) => {
          const vis = it.kind === "bar" ? fractionBarSvg(it.n, it.d, { w: 185, h: 24 })
            : it.kind === "circle" ? fractionCircleSvg(it.n, it.d, { r: 29 })
            : it.kind === "set" ? fractionSetSvg(it.n, it.d, { shape: i % 2 ? "square" : "circle" })
            : fracNumLineSvg(it.n, it.d, { max: 1, w: 220 });
          const pr = it.kind === "line" ? "What fraction is at the blue dot?"
            : it.kind === "set" ? "What fraction of the set is shaded?"
            : "What fraction of the whole is shaded?";
          return qcell(i + 1, pr, `${vis}<div class="qrow">Fraction: ${inp(key, `${it.n}/${it.d}`, { disp: frac(it.n, it.d), size: 6 })}</div>`, true);
        }), 2),
        `3 out of 4 equal parts shaded = ${frac(3, 4)}`
      );

      // L2: 6 cells — 3 interactive shade (bar, circle, set — 1 mixed number!), 3 read mixed number from model
      const l2Sh = ctx.gen(3, (rng, idx) => {
        if (idx === 2) {
          const d = rng.pick([2, 3, 4, 5, 6]);
          const r = rng.int(1, d - 1);
          return { id: `3aL2shM:1_${r}/${d}`, n: d + r, d, w: 1, r, kind: "bar", wholes: 2 };
        }
        const d = rng.pick(DENS);
        const n = rng.int(1, d - 1);
        return { id: `3aL2sh:${idx}:${n}/${d}`, n, d, w: 0, r: n, kind: idx === 0 ? "circle" : "set", wholes: 1 };
      });
      const l2Rd = ctx.gen(3, (rng, idx) => {
        const d = rng.pick([2, 3, 4, 5, 6, 8]);
        const w = rng.int(1, 2);
        const r = rng.int(1, d - 1);
        const kind = idx === 0 ? "bar" : idx === 1 ? "circle" : "line";
        return { id: `3aL2rd:${kind}:${w}_${r}/${d}`, n: w * d + r, d, w, r, kind };
      });
      l2Sh.forEach((it, i) => ctx.rec(2, i + 1, `Shade ${mixedStrFromImproper(it.n, it.d)}`, `${it.n} parts shaded`));
      l2Rd.forEach((it, i) => ctx.rec(2, i + 4, `Write the mixed number shown (${it.kind})`, mixedStrFromImproper(it.n, it.d)));

      const s2 = sheet(G, ctx, 2, "Shade Fractions & Name Mixed Numbers", "Interactive area, set & number-line models",
        "Click parts to shade each fraction or mixed number, then write the mixed number shown by each model.",
        key => grid([
          ...l2Sh.map((it, i) => {
            const vis = it.kind === "bar" ? fractionBarSvg(it.n, it.d, { wholes: it.wholes, w: 170, h: 20, interactive: true, key })
              : it.kind === "circle" ? fractionCircleSvg(it.n, it.d, { r: 28, interactive: true, key })
              : fractionSetSvg(it.n, it.d, { interactive: true, key });
            return qcell(i + 1, `Click to shade <b>${mixedHtmlFromImproper(it.n, it.d)}</b>:`, vis, true);
          }),
          ...l2Rd.map((it, i) => {
            const vis = it.kind === "bar" ? fractionBarSvg(it.n, it.d, { w: 165, h: 18 })
              : it.kind === "circle" ? fractionCircleSvg(it.n, it.d, { r: 22 })
              : fracNumLineSvg(it.n, it.d, { max: it.w + 1, w: 220 });
            return qcell(i + 4, "Write the mixed number shown:",
              `${vis}<div class="qrow">Mixed number: ${inp(key, mixedStrFromImproper(it.n, it.d), { disp: mixedHtmlFromImproper(it.n, it.d), size: 7 })}</div>`, true);
          })
        ], 2),
        `1 whole and ${frac(2, 3)} more = <b>${mixed(1, 2, 3)}</b>`
      );

      // L3: 5 items (vlist) — complement set problem, number line mixed, interactive shade mixed circle, model matching choice, story
      const l3 = ctx.gen(1, rng => {
        const d1 = rng.pick([4, 5, 6, 8, 10]), a1 = rng.int(1, d1 - 1), notA1 = d1 - a1;
        const name1 = rng.pick(NAMES), item1 = rng.pick(["marbles", "buttons", "beads", "tiles", "shells"]);
        const d2 = rng.pick([3, 4, 5, 6, 8]), w2 = rng.int(1, 2), r2 = rng.int(1, d2 - 1);
        const d3 = rng.pick([3, 4, 6]), r3 = rng.int(1, d3 - 1);
        const d4 = rng.pick([3, 4, 5, 6, 8]), n4 = rng.int(1, d4 - 1);
        const wrong4 = [
          { n: Math.max(1, d4 - n4), d: d4 },
          { n: n4, d: d4 === 4 ? 6 : 4 }
        ];
        if (wrong4[0].n === n4) wrong4[0].n = (n4 % (d4 - 1)) + 1;
        if (wrong4[1].n >= wrong4[1].d) wrong4[1].n = 1;
        const mOpts = rng.shuffle([
          { n: n4, d: d4, ok: true },
          { n: wrong4[0].n, d: wrong4[0].d, ok: false },
          { n: wrong4[1].n, d: wrong4[1].d, ok: false }
        ]);
        const d5 = rng.pick([4, 6, 8]), w5 = rng.int(1, 2), r5 = rng.int(1, d5 - 1);
        const name5 = rng.pick(NAMES.filter(x => x !== name1));
        return {
          id: `3aL3:${a1}/${d1}:${w2}_${r2}/${d2}:${r3}/${d3}:${n4}/${d4}:${w5}_${r5}/${d5}`,
          name1, item1, d1, a1, notA1,
          d2, w2, r2, n2: w2 * d2 + r2,
          d3, r3, n3: d3 + r3,
          d4, n4, mOpts, ans4: mOpts.findIndex(x => x.ok),
          name5, d5, w5, r5
        };
      })[0];

      ctx.rec(3, 1, `Set of ${l3.d1} ${l3.item1} with ${l3.a1} shaded: fraction NOT shaded`, `${l3.notA1}/${l3.d1}`);
      ctx.rec(3, 2, `Mixed number on number line`, `${l3.w2} ${l3.r2}/${l3.d2}`);
      ctx.rec(3, 3, `Shade ${mixedStrFromImproper(l3.n3, l3.d3)} on circles`, `${l3.n3} parts shaded`);
      ctx.rec(3, 4, `Choose model representing ${l3.n4}/${l3.d4}`, `Model showing ${l3.n4}/${l3.d4}`);
      ctx.rec(3, 5, `${l3.name5} runs ${l3.w5} whole miles and ${l3.r5}/${l3.d5} of another mile`, `${l3.w5} ${l3.r5}/${l3.d5}`);

      const s3 = sheet(G, ctx, 3, "Fraction Models & Reasoning", "Connect area, length, and set models",
        "Use area, set, and number-line models to name and represent fractions and mixed numbers.",
        key => vlist([
          qcell(1, `${l3.name1} has a set of <b>${l3.d1}</b> ${l3.item1}. The shaded ones are blue. What fraction of the set is <b>NOT</b> blue?`,
            `<div class="qrow">${fractionSetSvg(l3.a1, l3.d1)} &nbsp; Not blue: ${inp(key, `${l3.notA1}/${l3.d1}`, { disp: frac(l3.notA1, l3.d1), size: 6 })}</div>`),
          qcell(2, "What mixed number is marked on this number line?",
            `<div class="qrow">${fracNumLineSvg(l3.n2, l3.d2, { max: l3.w2 + 1, w: 300 })} &nbsp; ${inp(key, `${l3.w2} ${l3.r2}/${l3.d2}`, { disp: mixed(l3.w2, l3.r2, l3.d2), size: 7 })}</div>`),
          qcell(3, `Click slices to shade <b>${mixed(1, l3.r3, l3.d3)}</b>:`,
            `<div class="qrow">${fractionCircleSvg(l3.n3, l3.d3, { wholes: 2, r: 24, interactive: true, key })}</div>`),
          qcell(4, `Which model represents <b>${frac(l3.n4, l3.d4)}</b>?`,
            choice(key, l3.mOpts.map(m => fractionBarSvg(m.n, m.d, { w: 120, h: 18 })), l3.ans4)),
          qcell(5, `${l3.name5} jogged <b>${l3.w5}</b> whole miles and <b>${l3.r5}</b> out of <b>${l3.d5}</b> equal parts of another mile. Write the total distance as a mixed number:`,
            `<div class="qrow">Distance: ${inp(key, `${l3.w5} ${l3.r5}/${l3.d5}`, { disp: mixed(l3.w5, l3.r5, l3.d5), size: 7 })} miles</div>`)
        ]),
        `If 3 of 8 tiles are shaded, then <b>${frac(5, 8)}</b> are NOT shaded.`
      );
      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // =========================================================================
  // 3.NS.3.b — Identify a Fraction as a Sum of Unit Fractions
  // =========================================================================
  register({
    code: "3.NS.3.b",
    strand: "NS",
    title: "Fractions as Sums of Unit Fractions",
    levels: [
      "Models & Sums of Unit Fractions",
      "Build Fractions & Improper Sums from Unit Fractions",
      "Unit Fraction Word Problems & Reasoning"
    ],
    build(ctx) {
      // L1: 6 cells — 3 model → choose unit fraction sum, 3 sum of unit fractions → write fraction
      const l1A = ctx.gen(3, rng => {
        const d = rng.pick([3, 4, 5, 6, 8]);
        const n = rng.int(2, Math.min(5, d - 1));
        const corr = unitSumHtml(n, d);
        const w1 = unitSumHtml(n === 2 ? 3 : n - 1, d);
        const w2 = unitSumHtml(n, d === 4 ? 6 : 4);
        const opts = rng.shuffle([corr, w1, w2]);
        return { id: `3bL1a:${n}/${d}`, n, d, opts, ansIdx: opts.indexOf(corr), corrStr: unitSumStr(n, d) };
      });
      const l1B = ctx.gen(3, rng => {
        const d = rng.pick([3, 4, 5, 6, 8, 10]);
        const n = rng.int(2, Math.min(6, d));
        return { id: `3bL1b:${n}/${d}`, n, d };
      });
      l1A.forEach((it, i) => ctx.rec(1, i + 1, `Unit fraction sum for ${it.n}/${it.d}`, it.corrStr));
      l1B.forEach((it, i) => ctx.rec(1, i + 4, `Fraction equal to ${unitSumStr(it.n, it.d)}`, `${it.n}/${it.d}`));

      const s1 = sheet(G, ctx, 1, "Unit Fraction Sums", "Build fractions from unit fractions",
        "Choose the unit-fraction sum that matches each model, or add the unit fractions.",
        key => grid([
          ...l1A.map((it, i) => qcell(i + 1, "Choose the matching unit-fraction sum:",
            `${fractionBarSvg(it.n, it.d, { w: 170, h: 20 })}${choice(key, it.opts, it.ansIdx)}`, true)),
          ...l1B.map((it, i) => qcell(i + 4, "Write the fraction for this sum:",
            `<div class="qrow">${unitSumHtml(it.n, it.d)} = ${inp(key, `${it.n}/${it.d}`, { disp: frac(it.n, it.d), size: 6 })}</div>`, true))
        ], 2),
        `${frac(3, 5)} = ${frac(1, 5)} + ${frac(1, 5)} + ${frac(1, 5)}`
      );

      // L2: 6 cells — 3 sums > 1 → write fraction, 3 "n/d is the sum of ___ copies of 1/d"
      const l2A = ctx.gen(3, rng => {
        const d = rng.pick([2, 3, 4, 5]);
        const n = rng.int(d + 1, Math.min(7, d * 2));
        return { id: `3bL2a:${n}/${d}`, n, d };
      });
      const l2B = ctx.gen(3, rng => {
        const d = rng.pick(DENS);
        const n = rng.int(2, Math.min(9, d + 3));
        return { id: `3bL2b:${n}/${d}`, n, d };
      });
      l2A.forEach((it, i) => ctx.rec(2, i + 1, `Sum of ${it.n} copies of 1/${it.d}`, `${it.n}/${it.d}`));
      l2B.forEach((it, i) => ctx.rec(2, i + 4, `How many 1/${it.d} pieces make ${it.n}/${it.d}?`, String(it.n)));

      const s2 = sheet(G, ctx, 2, "Counting Unit Fractions", "Proper fractions and fractions greater than 1",
        "Add each sum of unit fractions, or find how many unit fractions make the given fraction.",
        key => grid([
          ...l2A.map((it, i) => qcell(i + 1, "Write the fraction:",
            `<div class="qrow" style="font-size:11pt">${unitSumHtml(it.n, it.d)} = ${inp(key, `${it.n}/${it.d}`, { disp: frac(it.n, it.d), size: 6 })}</div>`, true)),
          ...l2B.map((it, i) => qcell(i + 4, "Fill in the missing count:",
            `<div class="qrow"><b>${frac(it.n, it.d)}</b> is the sum of ${inp(key, String(it.n), { size: 4 })} copies of <b>${frac(1, it.d)}</b>.</div>`))
        ], 2),
        `${frac(5, 4)} is the sum of <b>5</b> copies of ${frac(1, 4)}.`
      );

      // L3: 5 items (vlist) — missing unit fraction, 2 word problems, mixed number to unit count, choose correct statement
      const l3 = ctx.gen(1, rng => {
        const d1 = rng.pick([4, 5, 6, 8]), n1 = rng.int(3, Math.min(5, d1 - 1));
        const [nm1, nm2] = pickNames(rng, 2);
        const d2 = rng.pick([4, 5, 6, 8, 10]), laps2 = rng.int(3, d2 - 1);
        const d3 = rng.pick([2, 3, 4, 5]), scoops3 = rng.int(d3 + 1, d3 * 2 - 1);
        const d4 = rng.pick([3, 4, 5, 6, 8]), w4 = rng.int(1, 2), r4 = rng.int(1, d4 - 1);
        const tot4 = w4 * d4 + r4;
        const d5 = rng.pick([4, 5, 6, 8]), n5 = rng.int(2, Math.min(4, d5 - 1));
        const altD5 = d5 === 6 ? 8 : 6;
        const c5 = `${frac(n5, d5)} = ${unitSumHtml(n5, d5)}`;
        const w5a = `${frac(n5, d5)} = ${unitSumHtml(n5 + 1, d5)}`;
        const w5b = `${frac(n5, d5)} = ${unitSumHtml(n5, altD5)}`;
        const opts5 = rng.shuffle([c5, w5a, w5b]);
        return {
          id: `3bL3:${n1}/${d1}:${laps2}/${d2}:${scoops3}/${d3}:${tot4}/${d4}:${n5}/${d5}`,
          d1, n1, nm1, nm2, d2, laps2, d3, scoops3, d4, w4, r4, tot4,
          d5, n5, opts5, ans5: opts5.indexOf(c5)
        };
      })[0];

      ctx.rec(3, 1, `Missing unit fraction in ${l3.n1}/${l3.d1}`, `1/${l3.d1}`);
      ctx.rec(3, 2, `${l3.nm1} walks ${l3.laps2} laps of 1/${l3.d2} mile`, `${l3.laps2}/${l3.d2}`);
      ctx.rec(3, 3, `${l3.nm2} uses ${l3.scoops3} scoops of 1/${l3.d3} cup`, `${l3.scoops3}/${l3.d3}`);
      ctx.rec(3, 4, `How many 1/${l3.d4} unit fractions make ${l3.w4} ${l3.r4}/${l3.d4}?`, String(l3.tot4));
      ctx.rec(3, 5, `Choose true unit-fraction equation for ${l3.n5}/${l3.d5}`, `${l3.n5}/${l3.d5} = ${unitSumStr(l3.n5, l3.d5)}`);

      const s3 = sheet(G, ctx, 3, "Unit Fractions in Problem Solving", "Apply unit-fraction sums to stories & mixed numbers",
        "Use unit fractions to complete equations and solve each story problem.",
        key => vlist([
          qcell(1, "Fill in the missing unit fraction:",
            `<div class="qrow">${frac(l3.n1, l3.d1)} = ${unitSumHtml(l3.n1 - 1, l3.d1)} + ${inp(key, `1/${l3.d1}`, { disp: frac(1, l3.d1), size: 5 })}</div>`),
          qcell(2, `${l3.nm1} jogs ${frac(1, l3.d2)} mile each lap around the track. How far does ${l3.nm1} jog in <b>${l3.laps2}</b> laps?`,
            `<div class="qrow">Distance: ${inp(key, `${l3.laps2}/${l3.d2}`, { disp: frac(l3.laps2, l3.d2), size: 6 })} mile</div>`),
          qcell(3, `A recipe uses <b>${l3.scoops3}</b> scoops of flour. Each scoop holds ${frac(1, l3.d3)} cup. Write the total flour as a fraction or mixed number:`,
            `<div class="qrow">Flour: ${inp(key, `${l3.scoops3}/${l3.d3}`, { disp: `${frac(l3.scoops3, l3.d3)} (or ${mixedHtmlFromImproper(l3.scoops3, l3.d3)})`, size: 7 })} cups</div>`),
          qcell(4, `How many ${frac(1, l3.d4)} unit fractions are in <b>${mixed(l3.w4, l3.r4, l3.d4)}</b>?`,
            `<div class="qrow">Count: ${inp(key, String(l3.tot4), { size: 5 })} unit fractions</div>`),
          qcell(5, `Which equation correctly shows <b>${frac(l3.n5, l3.d5)}</b> as a sum of unit fractions?`,
            choice(key, l3.opts5, l3.ans5))
        ]),
        `${mixed(1, 2, 3)} has <b>5</b> unit fractions of ${frac(1, 3)} because 3 + 2 = 5.`
      );
      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // =========================================================================
  // 3.NS.3.c — Improper Fractions and Mixed Numbers (> 1)
  // =========================================================================
  register({
    code: "3.NS.3.c",
    strand: "NS",
    title: "Improper Fractions & Mixed Numbers (> 1)",
    levels: [
      "Read Improper Fractions & Mixed Numbers from Models",
      "Number Lines & Converting (> 1)",
      "Shade Models & Real-World Fraction Stories"
    ],
    build(ctx) {
      // L1: 6 cells — visual model (>1) → write improper fraction AND mixed number
      const l1 = ctx.gen(6, (rng, idx) => {
        const d = rng.pick([2, 3, 4, 5, 6, 8]);
        const w = rng.int(1, 2);
        const r = rng.int(1, d - 1);
        const n = w * d + r;
        return { id: `3cL1:${n}/${d}`, n, d, w, r, bar: idx % 2 === 0 };
      });
      l1.forEach((it, i) => ctx.rec(1, i + 1, `Improper and mixed form for model`, `${it.n}/${it.d} = ${it.w} ${it.r}/${it.d}`));

      const s1 = sheet(G, ctx, 1, "Improper Fractions & Mixed Numbers", "Count fractional parts greater than 1 whole",
        "Write each shaded model as BOTH an <b>improper fraction</b> and a <b>mixed number</b>.",
        key => grid(l1.map((it, i) => qcell(i + 1, "Name the shaded amount:",
          `${it.bar ? fractionBarSvg(it.n, it.d, { w: 165, h: 17 }) : fractionCircleSvg(it.n, it.d, { r: 21 })}` +
          `<div class="qrow">Improper: ${inp(key, `${it.n}/${it.d}`, { disp: frac(it.n, it.d), size: 5 })} &nbsp; Mixed: ${inp(key, `${it.w} ${it.r}/${it.d}`, { disp: mixed(it.w, it.r, it.d), size: 6 })}</div>`, true)), 2),
        `5 shaded fourths = <b>${frac(5, 4)}</b> = <b>${mixed(1, 1, 4)}</b>`
      );

      // L2: 6 cells — 2 number lines, 2 improper→choose mixed, 2 mixed→write improper
      const l2NL = ctx.gen(2, rng => {
        const d = rng.pick([2, 3, 4, 5, 6]);
        const w = rng.int(1, 2), r = rng.int(1, d - 1);
        return { id: `3cL2nl:${w * d + r}/${d}`, n: w * d + r, d, w, r };
      });
      const l2Ch = ctx.gen(2, rng => {
        const d = rng.pick([2, 3, 4, 5, 6, 8]);
        const w = rng.int(1, 3), r = rng.int(1, d - 1);
        const n = w * d + r;
        const corr = mixed(w, r, d);
        const o1 = mixed(w + 1, r, d);
        const o2 = mixed(w, r === 1 ? Math.min(d - 1, 2) : r - 1, d);
        const o3 = mixed(r, w, d);
        const opts = rng.shuffle([corr, o1, o2, o3].filter((v, idx, arr) => arr.indexOf(v) === idx));
        return { id: `3cL2ch:${n}/${d}`, n, d, w, r, opts, ansIdx: opts.indexOf(corr) };
      });
      const l2Imp = ctx.gen(2, rng => {
        const d = rng.pick([2, 3, 4, 5, 6, 8, 10]);
        const w = rng.int(1, 3), r = rng.int(1, d - 1);
        const n = w * d + r;
        return { id: `3cL2im:${n}/${d}`, n, d, w, r };
      });
      l2NL.forEach((it, i) => ctx.rec(2, i + 1, `Number line point as improper fraction`, `${it.n}/${it.d}`));
      l2Ch.forEach((it, i) => ctx.rec(2, i + 3, `Mixed number equal to ${it.n}/${it.d}`, `${it.w} ${it.r}/${it.d}`));
      l2Imp.forEach((it, i) => ctx.rec(2, i + 5, `Improper fraction equal to ${it.w} ${it.r}/${it.d}`, `${it.n}/${it.d}`));

      const s2 = sheet(G, ctx, 2, "Convert Improper & Mixed Numbers", "Number lines and equivalent forms (> 1)",
        "Name each point on the number line, or convert between improper fractions and mixed numbers.",
        key => grid([
          ...l2NL.map((it, i) => qcell(i + 1, "Write the improper fraction at the dot:",
            `${fracNumLineSvg(it.n, it.d, { max: it.w + 1, w: 220 })}<div class="qrow">Improper: ${inp(key, `${it.n}/${it.d}`, { disp: frac(it.n, it.d), size: 6 })}</div>`, true)),
          ...l2Ch.map((it, i) => qcell(i + 3, `Which mixed number equals <b>${frac(it.n, it.d)}</b>?`,
            choice(key, it.opts, it.ansIdx))),
          ...l2Imp.map((it, i) => qcell(i + 5, `Write <b>${mixed(it.w, it.r, it.d)}</b> as an improper fraction:`,
            `<div class="qrow">${mixed(it.w, it.r, it.d)} = ${inp(key, `${it.n}/${it.d}`, { disp: frac(it.n, it.d), size: 6 })}</div>`, true))
        ], 2),
        `${mixed(2, 1, 3)} = ${frac(3, 3)} + ${frac(3, 3)} + ${frac(1, 3)} = <b>${frac(7, 3)}</b>`
      );

      // L3: 5 items (vlist) — 2 interactive shading (>1), 2 contextual word problems, 1 true/false pair choice
      const l3Sh = ctx.gen(2, (rng, idx) => {
        const d = rng.pick([3, 4, 5, 6]);
        const r = rng.int(1, d - 1);
        const n = d + r;
        return { id: `3cL3sh:${idx}:${n}/${d}`, n, d, w: 1, r, bar: idx === 0 };
      });
      const l3Wp = ctx.gen(2, (rng, idx) => {
        const name = rng.pick(NAMES);
        const d = rng.pick([4, 6, 8]);
        const w = rng.int(1, 2), r = rng.int(1, d - 1), n = w * d + r;
        const txt = idx === 0
          ? `Each pizza is cut into <b>${d}</b> equal slices. ${name}'s class ate <b>${n}</b> slices. Write how many pizzas they ate as a mixed number:`
          : `Each granola bar is cut into <b>${d}</b> equal pieces. ${name} shared <b>${n}</b> pieces. Write the total bars shared as a mixed number:`;
        return { id: `3cL3wp:${idx}:${n}/${d}`, txt, n, d, w, r };
      });
      const l3Eq = ctx.gen(1, rng => {
        const d = rng.pick([3, 4, 5, 6, 8]);
        const w = rng.int(1, 2), r = rng.int(1, d - 1);
        const n = w * d + r;
        const c = `${frac(n, d)} = ${mixed(w, r, d)}`;
        const b1 = `${frac(n + 1, d)} = ${mixed(w, r, d)}`;
        const b2 = `${frac(w * d, d)} = ${mixed(w, r, d)}`;
        const opts = rng.shuffle([c, b1, b2]);
        return { id: `3cL3eq:${n}/${d}`, opts, ansIdx: opts.indexOf(c), ansStr: `${n}/${d} = ${w} ${r}/${d}` };
      })[0];

      l3Sh.forEach((it, i) => ctx.rec(3, i + 1, `Shade ${it.bar ? `${it.n}/${it.d}` : `${it.w} ${it.r}/${it.d}`}`, `${it.n} parts shaded`));
      l3Wp.forEach((it, i) => ctx.rec(3, i + 3, `Mixed number for ${it.n}/${it.d}`, `${it.w} ${it.r}/${it.d}`));
      ctx.rec(3, 5, `Choose the true equation`, l3Eq.ansStr);

      const s3 = sheet(G, ctx, 3, "Model & Apply Fractions Greater Than 1", "Interactive shading & real-world stories",
        "Shade models to show fractions greater than 1 and solve contextual problems.",
        key => vlist([
          ...l3Sh.map((it, i) => qcell(i + 1, `Click parts to shade <b>${it.bar ? frac(it.n, it.d) : mixed(it.w, it.r, it.d)}</b>:`,
            it.bar ? fractionBarSvg(it.n, it.d, { wholes: 2, w: 190, h: 18, interactive: true, key })
              : fractionCircleSvg(it.n, it.d, { wholes: 2, r: 23, interactive: true, key }))),
          ...l3Wp.map((it, i) => qcell(i + 3, it.txt,
            `<div class="qrow">Mixed number: ${inp(key, `${it.w} ${it.r}/${it.d}`, { disp: mixed(it.w, it.r, it.d), size: 7 })}</div>`)),
          qcell(5, "Which equation is <b>true</b>?", choice(key, l3Eq.opts, l3Eq.ansIdx))
        ]),
        `10 sixths = <b>${frac(10, 6)}</b> = <b>${mixed(1, 4, 6)}</b>`
      );
      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // =========================================================================
  // 3.NS.3.d — Compose and Decompose Fractions in Multiple Ways with Models
  // =========================================================================
  register({
    code: "3.NS.3.d",
    strand: "NS",
    title: "Compose & Decompose Fractions with Models",
    levels: [
      "Decompose with Two-Color Fraction Bars",
      "Missing Addends (2-Part & 3-Part Decompositions)",
      "Multiple Ways to Decompose & Mixed Numbers"
    ],
    build(ctx) {
      // L1: 6 cells — two-color fraction bar → fill missing part
      const l1 = ctx.gen(6, rng => {
        const d = rng.pick([4, 5, 6, 8, 10]);
        const tot = rng.int(3, d);
        const a = rng.int(1, tot - 1), b = tot - a;
        return { id: `3dL1:${a}+${b}/${d}`, a, b, tot, d };
      });
      l1.forEach((it, i) => ctx.rec(1, i + 1, `Complete ${it.tot}/${it.d} = ${it.a}/${it.d} + ___`, `${it.b}/${it.d}`));

      const s1 = sheet(G, ctx, 1, "Decompose Fractions with Models", "Use two-color fraction bars",
        "Look at the blue and green parts in each bar. Fill in the missing fraction to complete the equation.",
        key => grid(l1.map((it, i) => qcell(i + 1, "Complete the decomposition:",
          `${twoColorBarSvg(it.a, it.b, it.d, { w: 185, h: 22 })}` +
          `<div class="qrow">${frac(it.tot, it.d)} = ${frac(it.a, it.d)} + ${inp(key, `${it.b}/${it.d}`, { disp: frac(it.b, it.d), size: 5 })}</div>`, true)), 2),
        `${frac(5, 6)} = ${frac(2, 6)} + <b>${frac(3, 6)}</b>`
      );

      // L2: 6 cells — 3 two-part (including improper), 3 three-part decompositions
      const l2A = ctx.gen(3, rng => {
        const d = rng.pick([4, 5, 6, 8, 10]);
        const tot = rng.int(4, d + 2);
        const a = rng.int(1, tot - 2), b = tot - a;
        return { id: `3dL2a:${a}+${b}/${d}`, a, b, tot, d };
      });
      const l2B = ctx.gen(3, rng => {
        const d = rng.pick([5, 6, 8, 10]);
        const tot = rng.int(4, d);
        const a = rng.int(1, tot - 2);
        const b = rng.int(1, tot - a - 1);
        const c = tot - a - b;
        return { id: `3dL2b:${a}+${b}+${c}/${d}`, a, b, c, tot, d };
      });
      l2A.forEach((it, i) => ctx.rec(2, i + 1, `${it.tot}/${it.d} = ${it.a}/${it.d} + ___`, `${it.b}/${it.d}`));
      l2B.forEach((it, i) => ctx.rec(2, i + 4, `${it.tot}/${it.d} = ${it.a}/${it.d} + ${it.b}/${it.d} + ___`, `${it.c}/${it.d}`));

      const s2 = sheet(G, ctx, 2, "Compose & Decompose Equations", "2-part and 3-part fraction decompositions",
        "Write the missing fraction that makes each equation true.",
        key => grid([
          ...l2A.map((it, i) => qcell(i + 1, "Find the missing fraction:",
            `<div class="qrow big-eq">${frac(it.tot, it.d)} = ${frac(it.a, it.d)} + ${inp(key, `${it.b}/${it.d}`, { disp: frac(it.b, it.d), size: 5 })}</div>`, true)),
          ...l2B.map((it, i) => qcell(i + 4, "Find the missing fraction:",
            `<div class="qrow" style="font-size:13pt;font-weight:700">${frac(it.tot, it.d)} = ${frac(it.a, it.d)} + ${frac(it.b, it.d)} + ${inp(key, `${it.c}/${it.d}`, { disp: frac(it.c, it.d), size: 5 })}</div>`, true))
        ], 2),
        `${frac(7, 8)} = ${frac(3, 8)} + ${frac(2, 8)} + <b>${frac(2, 8)}</b>`
      );

      // L3: 5 items (vlist) — 2 multi-select decompositions, 2 mixed-number decompositions, 1 word problem
      const l3M = ctx.gen(2, rng => {
        const d = rng.pick([6, 8, 10]);
        const tot = rng.int(5, d - 1);
        const a1 = 1, b1 = tot - 1;
        const a2 = 2, b2 = tot - 2;
        const c1 = `${frac(a1, d)} + ${frac(b1, d)}`;
        const c2 = `${frac(a2, d)} + ${frac(b2, d)}`;
        const w1 = `${frac(a1, d)} + ${frac(tot, d)}`;
        const w2 = `${frac(a2, d)} + ${frac(Math.max(1, b2 - 1), d)}`;
        const all = rng.shuffle([{ t: c1, ok: 1 }, { t: c2, ok: 1 }, { t: w1, ok: 0 }, { t: w2, ok: 0 }]);
        return {
          id: `3dL3m:${tot}/${d}`, tot, d,
          opts: all.map(x => x.t),
          ansIdxs: all.map((x, i) => x.ok ? i : -1).filter(i => i >= 0),
          ansStr: `${a1}/${d} + ${b1}/${d}; ${a2}/${d} + ${b2}/${d}`
        };
      });
      const l3Mx = ctx.gen(2, rng => {
        const d = rng.pick([4, 5, 6, 8]);
        const r = rng.int(1, d - 1);
        const tot = d + r;
        const a = rng.int(2, d - 1), b = tot - a;
        return { id: `3dL3mx:${d}:${r}:${a}`, d, r, a, b };
      });
      const l3Wp = ctx.gen(1, rng => {
        const name = rng.pick(NAMES);
        const d = rng.pick([6, 8, 10]);
        const tot = rng.int(5, d);
        const a = rng.int(1, Math.floor(tot / 2));
        const b = rng.int(1, tot - a - 1);
        const c = tot - a - b;
        return { id: `3dL3wp:${tot}/${d}:${a}:${b}`, name, d, tot, a, b, c };
      })[0];

      l3M.forEach((it, i) => ctx.rec(3, i + 1, `Select BOTH decompositions of ${it.tot}/${it.d}`, it.ansStr));
      l3Mx.forEach((it, i) => ctx.rec(3, i + 3, `1 ${it.r}/${it.d} = ${it.a}/${it.d} + ___`, `${it.b}/${it.d}`));
      ctx.rec(3, 5, `Remaining part of ${l3Wp.tot}/${l3Wp.d} after ${l3Wp.a}/${l3Wp.d} and ${l3Wp.b}/${l3Wp.d}`, `${l3Wp.c}/${l3Wp.d}`);

      const s3 = sheet(G, ctx, 3, "Multiple Ways to Decompose", "Flexible decompositions & mixed numbers",
        "Break apart fractions and mixed numbers in multiple equivalent ways.",
        key => vlist([
          ...l3M.map((it, i) => qcell(i + 1, `Select <b>BOTH</b> ways to decompose <b>${frac(it.tot, it.d)}</b>:`,
            choice(key, it.opts, it.ansIdxs, true))),
          ...l3Mx.map((it, i) => qcell(i + 3, "Complete the mixed-number decomposition:",
            `<div class="qrow"><b>${mixed(1, it.r, it.d)}</b> = ${frac(it.a, it.d)} + ${inp(key, `${it.b}/${it.d}`, { disp: frac(it.b, it.d), size: 5 })}</div>`)),
          qcell(5, `${l3Wp.name} painted ${frac(l3Wp.tot, l3Wp.d)} of a fence using three colors: ${frac(l3Wp.a, l3Wp.d)} blue, ${frac(l3Wp.b, l3Wp.d)} yellow, and the rest red. What fraction of the fence was painted red?`,
            `<div class="qrow">Red: ${inp(key, `${l3Wp.c}/${l3Wp.d}`, { disp: frac(l3Wp.c, l3Wp.d), size: 6 })}</div>`)
        ]),
        `${mixed(1, 2, 5)} = ${frac(7, 5)} = ${frac(4, 5)} + <b>${frac(3, 5)}</b>`
      );
      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // =========================================================================
  // 3.NS.3.e — Compare Fractions to Benchmarks 0, 1/2, and 1
  // =========================================================================
  register({
    code: "3.NS.3.e",
    strand: "NS",
    title: "Compare Fractions to Benchmarks (0, 1/2, 1)",
    levels: [
      "Compare to 1/2 with Models",
      "Closest Benchmark: 0, 1/2, or 1",
      "Benchmark Reasoning to Compare Fractions"
    ],
    build(ctx) {
      // L1: 6 cells — bar vs 1/2 reference bar, compare with cmp
      const l1 = ctx.gen(6, rng => {
        const d = rng.pick([3, 4, 5, 6, 8, 10]);
        const n = rng.int(1, d - 1);
        return { id: `3eL1:${n}/${d}`, n, d, sym: fracCmp(n, d, 1, 2) };
      });
      l1.forEach((it, i) => ctx.rec(1, i + 1, `Compare ${it.n}/${it.d} to 1/2`, it.sym));

      const s1 = sheet(G, ctx, 1, "Compare Fractions to 1/2", "Visual benchmark comparison",
        `Use the ${frac(1, 2)} reference bar to compare each fraction. Click the circle to choose <b>&lt;</b>, <b>=</b>, or <b>&gt;</b>.`,
        key => grid(l1.map((it, i) => qcell(i + 1, `Compare <b>${frac(it.n, it.d)}</b> to <b>${frac(1, 2)}</b>:`,
          `<div style="display:flex;flex-direction:column;gap:2px;align-items:center">${fractionBarSvg(it.n, it.d, { w: 175, h: 17 })}${fractionBarSvg(1, 2, { w: 175, h: 14, fill: "#fde68a" })}</div>` +
          `<div class="qrow">${frac(it.n, it.d)} ${cmp(key, it.sym, "<,=,>")} ${frac(1, 2)}</div>`, true)), 2),
        `${frac(3, 8)} <b>&lt;</b> ${frac(1, 2)} &nbsp;(because ${frac(4, 8)} = ${frac(1, 2)})`
      );

      // L2: 6 cells — closest benchmark (0, 1/2, or 1) from unambiguous BENCH_POOL
      const l2 = ctx.fresh(BENCH_POOL, 6, x => `3eL2:${x.n}/${x.d}`);
      const bOpts = ["Closer to 0", "Close / Equal to 1/2", "Closer to 1"];
      const bMap = { "0": 0, "1/2": 1, "1": 2 };
      l2.forEach((it, i) => ctx.rec(2, i + 1, `Closest benchmark for ${it.n}/${it.d}`, it.b));

      const s2 = sheet(G, ctx, 2, "Benchmarks: 0, 1/2, and 1", "Reason about fraction size",
        "Decide whether each fraction is closer to <b>0</b>, close or equal to <b>1/2</b>, or closer to <b>1</b>.",
        key => grid(l2.map((it, i) => qcell(i + 1, `Which benchmark is <b>${frac(it.n, it.d)}</b> closest to?`,
          choice(key, bOpts, bMap[it.b]))), 2),
        `${frac(1, 8)} is closer to <b>0</b> &nbsp;|&nbsp; ${frac(7, 8)} is closer to <b>1</b>`
      );

      // L3: 5 items (vlist) — 3 compare across 1/2 benchmark, 2 multi-select > 1/2 or < 1/2
      const lessHalf = [[1, 3], [1, 4], [1, 5], [2, 5], [1, 6], [2, 6], [1, 8], [2, 8], [3, 8], [2, 10], [3, 10], [4, 10]];
      const moreHalf = [[2, 3], [3, 4], [3, 5], [4, 5], [4, 6], [5, 6], [5, 8], [6, 8], [7, 8], [6, 10], [7, 10], [8, 10]];
      const l3C = ctx.gen(3, rng => {
        const [nL, dL] = rng.pick(lessHalf);
        const [nM, dM] = rng.pick(moreHalf);
        if (dL === dM || nL === nM) return null;
        const flip = rng.int(0, 1) === 1;
        const a = flip ? [nM, dM] : [nL, dL];
        const b = flip ? [nL, dL] : [nM, dM];
        return { id: `3eL3c:${a[0]}/${a[1]}:${b[0]}/${b[1]}`, a, b, sym: fracCmp(a[0], a[1], b[0], b[1]) };
      });
      const l3M = ctx.gen(2, (rng, idx) => {
        const wantGreater = idx === 0;
        const goods = rng.shuffle(wantGreater ? moreHalf : lessHalf).slice(0, 2);
        const bads = rng.shuffle(wantGreater ? lessHalf : moreHalf).slice(0, 2);
        const all = rng.shuffle([
          { n: goods[0][0], d: goods[0][1], ok: 1 },
          { n: goods[1][0], d: goods[1][1], ok: 1 },
          { n: bads[0][0], d: bads[0][1], ok: 0 },
          { n: bads[1][0], d: bads[1][1], ok: 0 }
        ]);
        return {
          id: `3eL3m:${wantGreater}:${goods.map(g => g.join("/")).join(",")}`,
          wantGreater,
          opts: all.map(x => frac(x.n, x.d)),
          ansIdxs: all.map((x, i) => x.ok ? i : -1).filter(i => i >= 0),
          ansStr: goods.map(g => `${g[0]}/${g[1]}`).join(", ")
        };
      });

      l3C.forEach((it, i) => ctx.rec(3, i + 1, `Use 1/2 benchmark to compare ${it.a[0]}/${it.a[1]} and ${it.b[0]}/${it.b[1]}`, it.sym));
      l3M.forEach((it, i) => ctx.rec(3, i + 4, `Select BOTH fractions ${it.wantGreater ? "> 1/2" : "< 1/2"}`, it.ansStr));

      const s3 = sheet(G, ctx, 3, "Benchmark Fraction Reasoning", "Use 0, 1/2, and 1 to compare fractions",
        "Use the benchmark <b>1/2</b> to compare fractions with different denominators.",
        key => vlist([
          ...l3C.map((it, i) => qcell(i + 1, "Use the benchmark 1/2 to compare (<, =, >):",
            `<div class="qrow big-eq">${frac(it.a[0], it.a[1])} ${cmp(key, it.sym, "<,=,>")} ${frac(it.b[0], it.b[1])}</div>`)),
          ...l3M.map((it, i) => qcell(i + 4, `Select <b>BOTH</b> fractions that are <b>${it.wantGreater ? "greater than" : "less than"} ${frac(1, 2)}</b>:`,
            choice(key, it.opts, it.ansIdxs, true)))
        ]),
        `${frac(3, 8)} &lt; ${frac(1, 2)} and ${frac(4, 6)} &gt; ${frac(1, 2)}, so ${frac(3, 8)} <b>&lt;</b> ${frac(4, 6)}.`
      );
      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // =========================================================================
  // 3.NS.3.f — Compare Fractions & Mixed Numbers with Like Numerators
  // =========================================================================
  register({
    code: "3.NS.3.f",
    strand: "NS",
    title: "Compare Fractions with Like Numerators",
    levels: [
      "Compare Like-Numerator Fractions with Models",
      "Compare Like-Numerator Fractions & Mixed Numbers",
      "Order & Reason with Like Numerators"
    ],
    build(ctx) {
      // L1: 6 cells — visual bars with same numerator
      const l1 = ctx.gen(6, rng => {
        const d1 = rng.pick(DENS), d2 = rng.pick(DENS.filter(x => x !== d1));
        const maxN = Math.min(d1, d2) - 1;
        const n = maxN <= 1 ? 1 : rng.int(1, Math.min(4, maxN));
        return { id: `3fL1:${n}/${d1}:${n}/${d2}`, n, d1, d2, sym: fracCmp(n, d1, n, d2) };
      });
      l1.forEach((it, i) => ctx.rec(1, i + 1, `Compare ${it.n}/${it.d1} and ${it.n}/${it.d2}`, it.sym));

      const s1 = sheet(G, ctx, 1, "Compare Like Numerators with Models", "Smaller denominator = larger pieces",
        "Look at the equal-length fraction bars. Click each circle to choose <b>&lt;</b>, <b>=</b>, or <b>&gt;</b>.",
        key => grid(l1.map((it, i) => qcell(i + 1, "Compare the two fractions:",
          `<div style="display:flex;flex-direction:column;gap:2px;align-items:center">${fractionBarSvg(it.n, it.d1, { w: 170, h: 15 })}${fractionBarSvg(it.n, it.d2, { w: 170, h: 15, fill: "#86efac" })}</div>` +
          `<div class="qrow">${frac(it.n, it.d1)} ${cmp(key, it.sym, "<,=,>")} ${frac(it.n, it.d2)}</div>`, true)), 2),
        `${frac(2, 3)} <b>&gt;</b> ${frac(2, 6)} &nbsp;(thirds are larger than sixths)`
      );

      // L2: 6 cells — 3 proper, 3 mixed numbers with same whole & same numerator
      const l2P = ctx.gen(3, rng => {
        const d1 = rng.pick(DENS), d2 = rng.pick(DENS);
        const maxN = Math.min(d1, d2);
        const n = rng.int(1, Math.min(5, maxN));
        return { id: `3fL2p:${n}/${d1}:${n}/${d2}`, w: 0, n, d1, d2, sym: fracCmp(n, d1, n, d2) };
      });
      const l2M = ctx.gen(3, rng => {
        const w = rng.int(1, 3);
        const d1 = rng.pick(DENS), d2 = rng.pick(DENS.filter(x => x !== d1));
        const maxN = Math.min(d1, d2) - 1;
        const n = maxN <= 1 ? 1 : rng.int(1, Math.min(4, maxN));
        return { id: `3fL2m:${w}:${n}/${d1}:${n}/${d2}`, w, n, d1, d2, sym: fracCmp(n, d1, n, d2) };
      });
      const l2All = [...l2P, ...l2M];
      l2All.forEach((it, i) => ctx.rec(2, i + 1, `Compare ${it.w ? `${it.w} ` : ""}${it.n}/${it.d1} and ${it.w ? `${it.w} ` : ""}${it.n}/${it.d2}`, it.sym));

      const s2 = sheet(G, ctx, 2, "Compare Like Numerators", "Fractions and mixed numbers",
        "Compare each pair of fractions or mixed numbers with the same numerator.",
        key => grid(l2All.map((it, i) => qcell(i + 1, "Compare (<, =, >):",
          `<div class="qrow big-eq">${it.w ? mixed(it.w, it.n, it.d1) : frac(it.n, it.d1)} ${cmp(key, it.sym, "<,=,>")} ${it.w ? mixed(it.w, it.n, it.d2) : frac(it.n, it.d2)}</div>`, true)), 2),
        `${mixed(1, 2, 4)} <b>&gt;</b> ${mixed(1, 2, 8)} &nbsp;(same wholes, 2 fourths &gt; 2 eighths)`
      );

      // L3: 5 items (vlist) — 2 ord (3 like-numerator fractions), 2 word problems, 1 missing denominator choice
      const l3O = ctx.gen(2, (rng, idx) => {
        const ds = rng.shuffle([3, 4, 5, 6, 8, 10]).slice(0, 3);
        const n = rng.int(1, Math.min(...ds) - 1);
        const desc = idx === 1;
        const sortedD = [...ds].sort((a, b) => desc ? a - b : b - a); // smaller denom = larger fraction
        let shownD = rng.shuffle(ds);
        if (shownD.every((v, i) => v === sortedD[i])) shownD = [shownD[1], shownD[2], shownD[0]];
        return {
          id: `3fL3o:${n}:${ds.sort().join(",")}:${desc}`,
          desc,
          shown: shownD.map(d => `${n}/${d}`),
          sorted: sortedD.map(d => `${n}/${d}`)
        };
      });
      const l3W = ctx.gen(2, rng => {
        const [nm1, nm2] = pickNames(rng, 2);
        const d1 = rng.pick([3, 4, 5, 6, 8, 10]);
        const d2 = rng.pick([3, 4, 5, 6, 8, 10].filter(x => x !== d1));
        const n = rng.int(1, Math.min(d1, d2) - 1);
        const item = rng.pick(["sandwich", "pizza", "granola bar", "ribbon", "trail"]);
        const winner = d1 < d2 ? nm1 : nm2;
        return { id: `3fL3w:${n}:${d1}:${d2}`, nm1, nm2, n, d1, d2, item, winner };
      });
      const l3D = ctx.gen(1, rng => {
        // n/d1 > n/___ → need denominator > d1
        const d1 = rng.pick([4, 5, 6]);
        const n = rng.int(2, d1 - 1);
        const good = rng.pick(DENS.filter(x => x > d1));
        const bads = rng.shuffle(DENS.filter(x => x <= d1 && x >= n)).slice(0, 3);
        if (bads.length < 2) return null;
        const opts = rng.shuffle([good, ...bads]).map(String);
        return { id: `3fL3d:${n}/${d1}:${good}`, n, d1, good, opts, ansIdx: opts.indexOf(String(good)) };
      })[0];

      l3O.forEach((it, i) => ctx.rec(3, i + 1, `Order ${it.desc ? "greatest to least" : "least to greatest"}: ${it.shown.join(", ")}`, it.sorted.join(", ")));
      l3W.forEach((it, i) => ctx.rec(3, i + 3, `${it.nm1} (${it.n}/${it.d1}) vs ${it.nm2} (${it.n}/${it.d2}): who has more?`, it.winner));
      ctx.rec(3, 5, `Denominator making ${l3D.n}/${l3D.d1} > ${l3D.n}/___ true`, String(l3D.good));

      const s3 = sheet(G, ctx, 3, "Order & Reason: Like Numerators", "Ordering, word problems & missing denominators",
        "Use piece-size reasoning with like numerators to order fractions and solve each problem.",
        key => vlist([
          ...l3O.map((it, i) => qcell(i + 1, `Order from <b>${it.desc ? "greatest to least" : "least to greatest"}</b>:`,
            ord(key, it.shown, it.sorted, it.desc ? "Greatest → Least" : "Least → Greatest"))),
          ...l3W.map((it, i) => qcell(i + 3, `${it.nm1} used ${frac(it.n, it.d1)} of a ${it.item}. ${it.nm2} used ${frac(it.n, it.d2)} of an identical ${it.item}. Who used <b>more</b>?`,
            choice(key, [it.nm1, it.nm2], it.winner === it.nm1 ? 0 : 1))),
          qcell(5, `Which denominator makes <b>${frac(l3D.n, l3D.d1)} &gt; ${frac(l3D.n, "___")}</b> true?`,
            choice(key, l3D.opts, l3D.ansIdx))
        ]),
        `Least → Greatest: ${frac(2, 8)} , ${frac(2, 5)} , ${frac(2, 3)}`
      );
      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // =========================================================================
  // 3.NS.3.g — Compare Fractions & Mixed Numbers with Like Denominators
  // =========================================================================
  register({
    code: "3.NS.3.g",
    strand: "NS",
    title: "Compare Fractions with Like Denominators",
    levels: [
      "Compare Like-Denominator Fractions with Models",
      "Compare Fractions, Mixed & Improper (Like Denominators)",
      "Order & Solve with Like Denominators"
    ],
    build(ctx) {
      // L1: 6 cells — bars with same denominator
      const l1 = ctx.gen(6, rng => {
        const d = rng.pick([3, 4, 5, 6, 8, 10]);
        const n1 = rng.int(1, d - 1), n2 = rng.int(1, d - 1);
        return { id: `3gL1:${n1}:${n2}/${d}`, n1, n2, d, sym: symCmp(n1, n2) };
      });
      l1.forEach((it, i) => ctx.rec(1, i + 1, `Compare ${it.n1}/${it.d} and ${it.n2}/${it.d}`, it.sym));

      const s1 = sheet(G, ctx, 1, "Compare Like Denominators with Models", "Same-sized pieces → compare numerators",
        "Look at the fraction bars. Click each circle to choose <b>&lt;</b>, <b>=</b>, or <b>&gt;</b>.",
        key => grid(l1.map((it, i) => qcell(i + 1, "Compare the two fractions:",
          `<div style="display:flex;flex-direction:column;gap:2px;align-items:center">${fractionBarSvg(it.n1, it.d, { w: 170, h: 15 })}${fractionBarSvg(it.n2, it.d, { w: 170, h: 15, fill: "#86efac" })}</div>` +
          `<div class="qrow">${frac(it.n1, it.d)} ${cmp(key, it.sym, "<,=,>")} ${frac(it.n2, it.d)}</div>`, true)), 2),
        `${frac(5, 8)} <b>&gt;</b> ${frac(3, 8)} &nbsp;(5 eighths is more than 3 eighths)`
      );

      // L2: 6 cells — proper, mixed, and improper vs mixed with same denominator
      const l2 = ctx.gen(6, (rng, idx) => {
        const d = rng.pick([3, 4, 5, 6, 8, 10]);
        if (idx < 2) {
          const n1 = rng.int(1, d - 1), n2 = rng.int(1, d - 1);
          if (n1 === n2) return null;
          return { id: `3gL2p:${n1}:${n2}/${d}`, h1: frac(n1, d), h2: frac(n2, d), s1: `${n1}/${d}`, s2: `${n2}/${d}`, sym: symCmp(n1, n2) };
        }
        if (idx < 4) {
          const w1 = rng.int(1, 2), w2 = idx === 2 ? w1 : rng.int(1, 2);
          const r1 = rng.int(1, d - 1), r2 = rng.int(1, d - 1);
          const v1 = w1 * d + r1, v2 = w2 * d + r2;
          return { id: `3gL2m:${v1}:${v2}/${d}`, h1: mixed(w1, r1, d), h2: mixed(w2, r2, d), s1: `${w1} ${r1}/${d}`, s2: `${w2} ${r2}/${d}`, sym: symCmp(v1, v2) };
        }
        // improper vs mixed (sometimes equal!)
        const w = rng.int(1, 2), r = rng.int(1, d - 1);
        const v1 = w * d + r;
        const v2 = idx === 5 ? v1 : v1 + rng.pick([-1, 1, 2]);
        if (v2 <= d) return null;
        return {
          id: `3gL2i:${v1}:${v2}/${d}`,
          h1: frac(v2, d), h2: mixed(w, r, d),
          s1: `${v2}/${d}`, s2: `${w} ${r}/${d}`,
          sym: symCmp(v2, v1)
        };
      });
      l2.forEach((it, i) => ctx.rec(2, i + 1, `Compare ${it.s1} and ${it.s2}`, it.sym));

      const s2 = sheet(G, ctx, 2, "Compare Like Denominators", "Proper, improper, and mixed numbers",
        "Compare each pair of fractions or mixed numbers that share the same denominator.",
        key => grid(l2.map((it, i) => qcell(i + 1, "Compare (<, =, >):",
          `<div class="qrow big-eq">${it.h1} ${cmp(key, it.sym, "<,=,>")} ${it.h2}</div>`, true)), 2),
        `${frac(7, 4)} <b>&gt;</b> ${mixed(1, 2, 4)} &nbsp;(because ${mixed(1, 2, 4)} = ${frac(6, 4)})`
      );

      // L3: 5 items (vlist) — 2 ord (3 like-denominator fractions/mixed), 2 word problems, 1 improper vs mixed cmp
      const l3O = ctx.gen(2, (rng, idx) => {
        const d = rng.pick([4, 5, 6, 8, 10]);
        const nums = rng.shuffle(range(1, d + 3)).slice(0, 3);
        const desc = idx === 1;
        const sortedN = [...nums].sort((a, b) => desc ? b - a : a - b);
        let shownN = rng.shuffle(nums);
        if (shownN.every((v, i) => v === sortedN[i])) shownN = [shownN[1], shownN[2], shownN[0]];
        const fmt = n => n > d && idx === 1 ? mixedStrFromImproper(n, d) : `${n}/${d}`;
        return {
          id: `3gL3o:${d}:${nums.sort().join(",")}:${desc}`,
          desc,
          shown: shownN.map(fmt),
          sorted: sortedN.map(fmt)
        };
      });
      const l3W = ctx.gen(2, rng => {
        const [nm1, nm2] = pickNames(rng, 2);
        const d = rng.pick([4, 5, 6, 8, 10]);
        const w1 = rng.int(1, 2), r1 = rng.int(1, d - 1);
        const r2 = rng.pick(range(1, d - 1).filter(x => x !== r1));
        const v1 = w1 * d + r1, v2 = w1 * d + r2;
        const unit = rng.pick(["miles", "cups of juice", "yards of string", "hours"]);
        const winner = v1 > v2 ? nm1 : nm2;
        return { id: `3gL3w:${w1}:${r1}:${r2}/${d}`, nm1, nm2, w1, r1, r2, d, unit, winner };
      });
      const l3I = ctx.gen(1, rng => {
        const d = rng.pick([3, 4, 5, 6, 8]);
        const w = rng.int(1, 2), r = rng.int(1, d - 1);
        const imp = w * d + r + rng.pick([-1, 0, 1]);
        if (imp <= d) return null;
        return { id: `3gL3i:${imp}:${w}_${r}/${d}`, imp, w, r, d, sym: symCmp(imp, w * d + r) };
      })[0];

      l3O.forEach((it, i) => ctx.rec(3, i + 1, `Order ${it.desc ? "greatest to least" : "least to greatest"}: ${it.shown.join(", ")}`, it.sorted.join(", ")));
      l3W.forEach((it, i) => ctx.rec(3, i + 3, `${it.nm1} (${it.w1} ${it.r1}/${it.d}) vs ${it.nm2} (${it.w1} ${it.r2}/${it.d})`, it.winner));
      ctx.rec(3, 5, `Compare ${l3I.imp}/${l3I.d} and ${l3I.w} ${l3I.r}/${l3I.d}`, l3I.sym);

      const s3 = sheet(G, ctx, 3, "Order & Solve: Like Denominators", "Ordering, word problems & improper/mixed comparisons",
        "Compare and order fractions and mixed numbers with like denominators.",
        key => vlist([
          ...l3O.map((it, i) => qcell(i + 1, `Order from <b>${it.desc ? "greatest to least" : "least to greatest"}</b>:`,
            ord(key, it.shown, it.sorted, it.desc ? "Greatest → Least" : "Least → Greatest"))),
          ...l3W.map((it, i) => qcell(i + 3, `${it.nm1} measured ${mixed(it.w1, it.r1, it.d)} ${it.unit} and ${it.nm2} measured ${mixed(it.w1, it.r2, it.d)} ${it.unit}. Who measured <b>more</b>?`,
            choice(key, [it.nm1, it.nm2], it.winner === it.nm1 ? 0 : 1))),
          qcell(5, "Compare the improper fraction and mixed number (<, =, >):",
            `<div class="qrow big-eq">${frac(l3I.imp, l3I.d)} ${cmp(key, l3I.sym, "<,=,>")} ${mixed(l3I.w, l3I.r, l3I.d)}</div>`)
        ]),
        `Least → Greatest: ${frac(2, 6)} , ${frac(5, 6)} , ${frac(7, 6)}`
      );
      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // =========================================================================
  // 3.NS.3.h — Represent Equivalent Fractions (Denominators 2,3,4,5,6,8,10)
  // =========================================================================
  register({
    code: "3.NS.3.h",
    strand: "NS",
    title: "Represent Equivalent Fractions",
    levels: [
      "Equivalent Fractions with Visual Models",
      "Find Missing Numerators & Denominators",
      "Match & Select Equivalent Fractions"
    ],
    build(ctx) {
      // Expand pool with orientation flips and mixed numbers so 30+ versions have endless fresh items
      const dirPairs = [];
      for (const [a, b, c, d] of EQUIV_PAIRS) {
        dirPairs.push({ n1: a, d1: b, n2: c, d2: d });
        dirPairs.push({ n1: c, d1: d, n2: a, d2: b });
      }

      // L1: 6 cells — 4 stacked bars with missing numerator, 2 interactive shade to match equivalent bar
      const l1A = ctx.fresh(dirPairs, 4, p => `3hL1a:${p.n1}/${p.d1}=${p.n2}/${p.d2}`);
      const l1B = ctx.fresh(EQUIV_PAIRS, 2, p => `3hL1b:${p[0]}/${p[1]}=${p[2]}/${p[3]}`);
      l1A.forEach((p, i) => ctx.rec(1, i + 1, `${p.n1}/${p.d1} = ___/${p.d2}`, String(p.n2)));
      l1B.forEach((p, i) => ctx.rec(1, i + 5, `Shade fraction equivalent to ${p[0]}/${p[1]} in ${p[3]}ths`, `${p[2]}/${p[3]}`));

      const s1 = sheet(G, ctx, 1, "Equivalent Fractions with Models", "Same amount of the whole, different parts",
        "Use the fraction bars to find each equivalent fraction, or click to shade an equivalent bar.",
        key => grid([
          ...l1A.map((p, i) => qcell(i + 1, "Find the missing numerator:",
            `<div style="display:flex;flex-direction:column;gap:2px;align-items:center">${fractionBarSvg(p.n1, p.d1, { w: 170, h: 15 })}${fractionBarSvg(p.n2, p.d2, { w: 170, h: 15, fill: "#86efac" })}</div>` +
            `<div class="qrow">${frac(p.n1, p.d1)} = ${frac(inp(key, String(p.n2), { size: 3, sm: true }), p.d2)}</div>`, true)),
          ...l1B.map((p, i) => qcell(i + 5, `Click the bottom bar to shade a fraction equal to <b>${frac(p[0], p[1])}</b>:`,
            `<div style="display:flex;flex-direction:column;gap:3px;align-items:center">${fractionBarSvg(p[0], p[1], { w: 170, h: 16 })}${fractionBarSvg(p[2], p[3], { w: 170, h: 18, interactive: true, key })}</div>`, true))
        ], 2),
        `${frac(1, 2)} = ${frac(2, 4)} = ${frac(3, 6)} = ${frac(4, 8)} = ${frac(5, 10)}`
      );

      // L2: 6 cells — 3 missing numerator, 2 missing denominator, 1 choose equivalent
      const l2N = ctx.gen(3, rng => {
        const p = rng.pick(dirPairs);
        const w = rng.pick([0, 0, 1]); // occasionally include mixed number equivalence!
        return { id: `3hL2n:${w}:${p.n1}/${p.d1}=${p.n2}/${p.d2}`, ...p, w };
      });
      const l2D = ctx.fresh(dirPairs, 2, p => `3hL2d:${p.n1}/${p.d1}=${p.n2}/${p.d2}`);
      const l2C = ctx.gen(1, rng => {
        const p = rng.pick(EQUIV_PAIRS);
        const corr = frac(p[2], p[3]);
        const b1 = frac(Math.min(p[3] - 1, p[2] + 1), p[3]);
        const b2 = frac(p[0], p[3]);
        const b3 = frac(p[2], p[1] === 2 ? 6 : p[1]);
        const opts = rng.shuffle([corr, b1, b2, b3].filter((v, idx, a) => a.indexOf(v) === idx));
        return { id: `3hL2c:${p.join(",")}`, n1: p[0], d1: p[1], n2: p[2], d2: p[3], opts, ansIdx: opts.indexOf(corr) };
      })[0];

      l2N.forEach((p, i) => ctx.rec(2, i + 1, `${p.w ? `${p.w} ` : ""}${p.n1}/${p.d1} = ${p.w ? `${p.w} ` : ""}___/${p.d2}`, String(p.n2)));
      l2D.forEach((p, i) => ctx.rec(2, i + 4, `${p.n1}/${p.d1} = ${p.n2}/___`, String(p.d2)));
      ctx.rec(2, 6, `Choose fraction equivalent to ${l2C.n1}/${l2C.d1}`, `${l2C.n2}/${l2C.d2}`);

      const s2 = sheet(G, ctx, 2, "Find Equivalent Fractions", "Denominators 2, 3, 4, 5, 6, 8, and 10",
        "Fill in each missing numerator or denominator to make an equivalent fraction.",
        key => grid([
          ...l2N.map((p, i) => qcell(i + 1, "Find the missing numerator:",
            `<div class="qrow big-eq">${p.w ? mixed(p.w, p.n1, p.d1) : frac(p.n1, p.d1)} = ${p.w ? `${p.w} ` : ""}${frac(inp(key, String(p.n2), { size: 3, sm: true }), p.d2)}</div>`, true)),
          ...l2D.map((p, i) => qcell(i + 4, "Find the missing denominator:",
            `<div class="qrow big-eq">${frac(p.n1, p.d1)} = ${frac(p.n2, inp(key, String(p.d2), { size: 3, sm: true }))}</div>`, true)),
          qcell(6, `Which fraction is equivalent to <b>${frac(l2C.n1, l2C.d1)}</b>?`, choice(key, l2C.opts, l2C.ansIdx))
        ], 2),
        `${frac(2, 3)} = ${frac(4, 6)} &nbsp;|&nbsp; ${frac(3, 5)} = ${frac(6, 10)}`
      );

      // L3: 4-pair match + 2 multi-select equivalence questions
      const families = [
        { k: "1/2", items: [[1, 2], [2, 4], [3, 6], [4, 8], [5, 10]] },
        { k: "1/3", items: [[1, 3], [2, 6]] },
        { k: "2/3", items: [[2, 3], [4, 6]] },
        { k: "1/4", items: [[1, 4], [2, 8]] },
        { k: "3/4", items: [[3, 4], [6, 8]] },
        { k: "1/5", items: [[1, 5], [2, 10]] },
        { k: "2/5", items: [[2, 5], [4, 10]] },
        { k: "3/5", items: [[3, 5], [6, 10]] },
        { k: "4/5", items: [[4, 5], [8, 10]] },
        { k: "1", items: [[2, 2], [3, 3], [4, 4], [5, 5], [6, 6], [8, 8]] }
      ];
      const l3M = ctx.gen(1, rng => {
        const chosen = rng.shuffle(families).slice(0, 4);
        const left = [], right = [];
        chosen.forEach(f => {
          const [a, b] = rng.shuffle(f.items).slice(0, 2);
          left.push(a); right.push(b);
        });
        const order = rng.shuffle([0, 1, 2, 3]);
        const rightSh = order.map(i => right[i]);
        const perm = [0, 1, 2, 3].map(lIdx => order.indexOf(lIdx));
        return { id: `3hL3match:${left.map(x => x.join("/")).join(",")}:${order.join("")}`, left, rightSh, perm };
      })[0];
      const l3Sel = ctx.gen(2, (rng, idx) => {
        if (idx === 0) {
          const goods = rng.shuffle([[2, 4], [3, 6], [4, 8], [5, 10]]).slice(0, 2);
          const bads = rng.shuffle([[2, 3], [3, 8], [4, 6], [3, 5], [4, 10]]).slice(0, 2);
          const all = rng.shuffle([
            { f: goods[0], ok: 1 }, { f: goods[1], ok: 1 },
            { f: bads[0], ok: 0 }, { f: bads[1], ok: 0 }
          ]);
          return {
            id: `3hL3sel0:${goods.map(g => g.join("/")).join(",")}`,
            target: [1, 2], all,
            ansIdxs: all.map((x, i) => x.ok ? i : -1).filter(i => i >= 0),
            ansStr: goods.map(g => g.join("/")).join(", ")
          };
        }
        const goods = rng.shuffle([[2, 2], [3, 3], [4, 4], [6, 6], [8, 8], [10, 10]]).slice(0, 2);
        const bads = rng.shuffle([[3, 4], [5, 6], [7, 8], [4, 5]]).slice(0, 2);
        const all = rng.shuffle([
          { f: goods[0], ok: 1 }, { f: goods[1], ok: 1 },
          { f: bads[0], ok: 0 }, { f: bads[1], ok: 0 }
        ]);
        return {
          id: `3hL3sel1:${goods.map(g => g.join("/")).join(",")}`,
          target: null, all,
          ansIdxs: all.map((x, i) => x.ok ? i : -1).filter(i => i >= 0),
          ansStr: goods.map(g => g.join("/")).join(", ")
        };
      });

      l3M.left.forEach((lf, i) => {
        const rf = l3M.rightSh[l3M.perm[i]];
        ctx.rec(3, `1.${i + 1}`, `Match ${lf[0]}/${lf[1]}`, `${rf[0]}/${rf[1]}`);
      });
      l3Sel.forEach((it, i) => ctx.rec(3, i + 2, `Select BOTH fractions equal to ${it.target ? "1/2" : "1 whole"}`, it.ansStr));

      const s3 = sheet(G, ctx, 3, "Match & Verify Equivalent Fractions", "Connect equivalent fractions across denominators",
        "Click a fraction on the left and its equivalent fraction on the right to connect them, then answer the questions below.",
        key => `<div class="part">Part 1 <span class="pd">Match each fraction to an equivalent fraction.</span></div>` +
          match(key,
            l3M.left.map(x => `<span style="font-size:13pt;font-weight:700">${frac(x[0], x[1])}</span>`),
            l3M.rightSh.map(x => `<span style="font-size:13pt;font-weight:700">${frac(x[0], x[1])}</span>`),
            l3M.perm) +
          `<div class="part">Part 2 <span class="pd">Select all equivalent fractions.</span></div>` +
          vlist(l3Sel.map((it, i) => qcell(i + 2, `Select <b>BOTH</b> fractions equivalent to <b>${it.target ? frac(1, 2) : "1 whole"}</b>:`,
            choice(key, it.all.map(x => frac(x.f[0], x.f[1])), it.ansIdxs, true)))),
        `${frac(3, 4)} = ${frac(6, 8)} &nbsp;|&nbsp; ${frac(4, 4)} = ${frac(8, 8)} = 1`
      );
      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // =========================================================================
  // 3.NS.3 — Parent: Fractions & Mixed Numbers (Denominators 2,3,4,5,6,8,10)
  // =========================================================================
  register({
    code: "3.NS.3",
    strand: "NS",
    title: "Fractions & Mixed Numbers Comprehensive Review",
    parent: ["3.NS.3.a", "3.NS.3.b", "3.NS.3.c", "3.NS.3.d", "3.NS.3.e", "3.NS.3.f", "3.NS.3.g", "3.NS.3.h"],
    levels: [
      "Foundations: Models, Unit Sums, Benchmarks & Equivalence",
      "Standard Practice: Shade, Convert, Decompose & Compare",
      "Challenge: Ordering, Equivalence & Word Problems"
    ],
    build(ctx) {
      // L1: 6 cells (3a, 3b, 3c, 3d, 3e, 3h)
      const l1 = ctx.gen(1, rng => {
        const d1 = rng.pick([4, 5, 6, 8]), n1 = rng.int(1, d1 - 1);
        const d2 = rng.pick([4, 5, 6, 8]), n2 = rng.int(2, Math.min(5, d2 - 1));
        const d3 = rng.pick([2, 3, 4, 6]), r3 = rng.int(1, d3 - 1), n3 = d3 + r3;
        const d4 = rng.pick([5, 6, 8]), tot4 = rng.int(4, d4), a4 = rng.int(1, tot4 - 1), b4 = tot4 - a4;
        const d5 = rng.pick([3, 5, 6, 8, 10]), n5 = rng.int(1, d5 - 1);
        const p6 = rng.pick(EQUIV_PAIRS);
        return {
          id: `3L1:${n1}/${d1}:${n2}/${d2}:${n3}/${d3}:${a4}+${b4}/${d4}:${n5}/${d5}:${p6.join(",")}`,
          n1, d1, n2, d2, n3, d3, r3, d4, tot4, a4, b4, n5, d5, sym5: fracCmp(n5, d5, 1, 2), p6
        };
      })[0];
      ctx.rec(1, 1, `Name fraction from set model`, `${l1.n1}/${l1.d1}`);
      ctx.rec(1, 2, `Sum of unit fractions ${unitSumStr(l1.n2, l1.d2)}`, `${l1.n2}/${l1.d2}`);
      ctx.rec(1, 3, `Mixed number for model > 1`, `1 ${l1.r3}/${l1.d3}`);
      ctx.rec(1, 4, `Decompose ${l1.tot4}/${l1.d4} = ${l1.a4}/${l1.d4} + ___`, `${l1.b4}/${l1.d4}`);
      ctx.rec(1, 5, `Compare ${l1.n5}/${l1.d5} to 1/2`, l1.sym5);
      ctx.rec(1, 6, `${l1.p6[0]}/${l1.p6[1]} = ___/${l1.p6[3]}`, String(l1.p6[2]));

      const s1 = sheet(G, ctx, 1, "Fractions Review: Foundations", "Models, unit sums, benchmarks & equivalence",
        "Solve each fraction problem using the visual models.",
        key => grid([
          qcell(1, "What fraction of the set is shaded?", `${fractionSetSvg(l1.n1, l1.d1)}<div class="qrow">Fraction: ${inp(key, `${l1.n1}/${l1.d1}`, { disp: frac(l1.n1, l1.d1), size: 5 })}</div>`, true),
          qcell(2, "Add the unit fractions:", `<div class="qrow">${unitSumHtml(l1.n2, l1.d2)} = ${inp(key, `${l1.n2}/${l1.d2}`, { disp: frac(l1.n2, l1.d2), size: 5 })}</div>`, true),
          qcell(3, "Write the mixed number shown:", `${fractionCircleSvg(l1.n3, l1.d3, { r: 22 })}<div class="qrow">Mixed: ${inp(key, `1 ${l1.r3}/${l1.d3}`, { disp: mixed(1, l1.r3, l1.d3), size: 6 })}</div>`, true),
          qcell(4, "Complete the decomposition:", `${twoColorBarSvg(l1.a4, l1.b4, l1.d4, { w: 165, h: 18 })}<div class="qrow">${frac(l1.tot4, l1.d4)} = ${frac(l1.a4, l1.d4)} + ${inp(key, `${l1.b4}/${l1.d4}`, { disp: frac(l1.b4, l1.d4), size: 5 })}</div>`, true),
          qcell(5, `Compare to ${frac(1, 2)}:`, `${fractionBarSvg(l1.n5, l1.d5, { w: 165, h: 16 })}<div class="qrow">${frac(l1.n5, l1.d5)} ${cmp(key, l1.sym5, "<,=,>")} ${frac(1, 2)}</div>`, true),
          qcell(6, "Find the equivalent fraction:", `<div style="display:flex;flex-direction:column;gap:2px">${fractionBarSvg(l1.p6[0], l1.p6[1], { w: 160, h: 14 })}${fractionBarSvg(l1.p6[2], l1.p6[3], { w: 160, h: 14, fill: "#86efac" })}</div><div class="qrow">${frac(l1.p6[0], l1.p6[1])} = ${frac(inp(key, String(l1.p6[2]), { size: 3, sm: true }), l1.p6[3])}</div>`, true)
        ], 2),
        `${frac(1, 4)} + ${frac(1, 4)} + ${frac(1, 4)} = ${frac(3, 4)}`
      );

      // L2: 6 cells (shade, unit sum > 1, convert, decompose, compare like num, compare like den)
      const l2 = ctx.gen(1, rng => {
        const d1 = rng.pick([3, 4, 5, 6, 8]), n1 = rng.int(2, d1 - 1);
        const d2 = rng.pick([3, 4, 5]), n2 = rng.int(d2 + 1, Math.min(7, d2 * 2 - 1));
        const d3 = rng.pick([3, 4, 5, 6, 8]), w3 = rng.int(1, 2), r3 = rng.int(1, d3 - 1);
        const d4 = rng.pick([6, 8, 10]), tot4 = rng.int(5, d4), a4 = rng.int(1, 2), b4 = rng.int(1, tot4 - a4 - 1), c4 = tot4 - a4 - b4;
        const d5a = rng.pick([3, 4, 5, 6, 8]), d5b = rng.pick([3, 4, 5, 6, 8, 10].filter(x => x !== d5a));
        const n5 = rng.int(1, Math.min(d5a, d5b) - 1);
        const d6 = rng.pick([4, 5, 6, 8, 10]), w6 = rng.int(1, 2), r6a = rng.int(1, d6 - 1), r6b = rng.pick(range(1, d6 - 1).filter(x => x !== r6a));
        return {
          id: `3L2:${n1}/${d1}:${n2}/${d2}:${w3}_${r3}/${d3}:${tot4}/${d4}:${n5}/${d5a}_${d5b}:${r6a}_${r6b}/${d6}`,
          n1, d1, n2, d2, d3, w3, r3, n3: w3 * d3 + r3,
          d4, tot4, a4, b4, c4,
          n5, d5a, d5b, sym5: fracCmp(n5, d5a, n5, d5b),
          d6, w6, r6a, r6b, sym6: symCmp(r6a, r6b)
        };
      })[0];
      ctx.rec(2, 1, `Shade ${l2.n1}/${l2.d1}`, `${l2.n1} parts shaded`);
      ctx.rec(2, 2, `Sum of ${l2.n2} copies of 1/${l2.d2}`, `${l2.n2}/${l2.d2}`);
      ctx.rec(2, 3, `Improper fraction for ${l2.w3} ${l2.r3}/${l2.d3}`, `${l2.n3}/${l2.d3}`);
      ctx.rec(2, 4, `${l2.tot4}/${l2.d4} = ${l2.a4}/${l2.d4} + ${l2.b4}/${l2.d4} + ___`, `${l2.c4}/${l2.d4}`);
      ctx.rec(2, 5, `Compare ${l2.n5}/${l2.d5a} and ${l2.n5}/${l2.d5b}`, l2.sym5);
      ctx.rec(2, 6, `Compare ${l2.w6} ${l2.r6a}/${l2.d6} and ${l2.w6} ${l2.r6b}/${l2.d6}`, l2.sym6);

      const s2 = sheet(G, ctx, 2, "Fractions Practice", "Shade, convert, decompose, and compare",
        "Complete each Grade 3 fraction skill below.",
        key => grid([
          qcell(1, `Click to shade <b>${frac(l2.n1, l2.d1)}</b>:`, fractionBarSvg(l2.n1, l2.d1, { w: 175, h: 24, interactive: true, key }), true),
          qcell(2, "Write as an improper fraction:", `<div class="qrow" style="font-size:11pt">${unitSumHtml(l2.n2, l2.d2)} = ${inp(key, `${l2.n2}/${l2.d2}`, { disp: frac(l2.n2, l2.d2), size: 5 })}</div>`, true),
          qcell(3, `Write <b>${mixed(l2.w3, l2.r3, l2.d3)}</b> as an improper fraction:`, `<div class="qrow big-eq">${mixed(l2.w3, l2.r3, l2.d3)} = ${inp(key, `${l2.n3}/${l2.d3}`, { disp: frac(l2.n3, l2.d3), size: 5 })}</div>`, true),
          qcell(4, "Fill in the missing fraction:", `<div class="qrow">${frac(l2.tot4, l2.d4)} = ${frac(l2.a4, l2.d4)} + ${frac(l2.b4, l2.d4)} + ${inp(key, `${l2.c4}/${l2.d4}`, { disp: frac(l2.c4, l2.d4), size: 5 })}</div>`, true),
          qcell(5, "Compare (like numerators):", `<div class="qrow big-eq">${frac(l2.n5, l2.d5a)} ${cmp(key, l2.sym5, "<,=,>")} ${frac(l2.n5, l2.d5b)}</div>`, true),
          qcell(6, "Compare (like denominators):", `<div class="qrow big-eq">${mixed(l2.w6, l2.r6a, l2.d6)} ${cmp(key, l2.sym6, "<,=,>")} ${mixed(l2.w6, l2.r6b, l2.d6)}</div>`, true)
        ], 2),
        `${frac(3, 5)} &gt; ${frac(3, 8)} &nbsp;|&nbsp; ${mixed(1, 2, 6)} &lt; ${mixed(1, 5, 6)}`
      );

      // L3: 5 items (vlist)
      const l3 = ctx.gen(1, rng => {
        const a1 = rng.pick([[2, 5], [3, 8], [1, 3], [3, 10]]), b1 = rng.pick([[3, 4], [4, 6], [5, 8], [7, 10]]);
        const flip1 = rng.int(0, 1) === 1;
        const p1a = flip1 ? b1 : a1, p1b = flip1 ? a1 : b1;
        const ds2 = rng.shuffle([3, 4, 6, 8, 10]).slice(0, 3);
        const n2 = rng.int(1, Math.min(...ds2) - 1);
        const sorted2 = [...ds2].sort((a, b) => b - a).map(d => `${n2}/${d}`);
        let shown2 = rng.shuffle(ds2).map(d => `${n2}/${d}`);
        if (shown2.every((v, i) => v === sorted2[i])) shown2 = [shown2[1], shown2[2], shown2[0]];
        const g3 = rng.shuffle([[2, 4], [3, 6], [4, 8], [5, 10]]).slice(0, 2);
        const b3 = rng.shuffle([[2, 3], [3, 8], [4, 6], [3, 5]]).slice(0, 2);
        const all3 = rng.shuffle([{ f: g3[0], ok: 1 }, { f: g3[1], ok: 1 }, { f: b3[0], ok: 0 }, { f: b3[1], ok: 0 }]);
        const d4 = rng.pick([4, 5, 6, 8]), r4 = rng.int(1, d4 - 1), a4 = rng.int(2, d4 - 1), b4 = d4 + r4 - a4;
        const name5 = rng.pick(NAMES), d5 = rng.pick([4, 6, 8]), w5 = rng.int(1, 2), r5 = rng.int(1, d5 - 1), n5 = w5 * d5 + r5;
        return {
          id: `3L3:${p1a.join("/")}:${n2}_${ds2.join(",")}:${d4}_${r4}_${a4}:${n5}/${d5}`,
          p1a, p1b, sym1: fracCmp(p1a[0], p1a[1], p1b[0], p1b[1]),
          shown2, sorted2,
          all3, ans3: all3.map((x, i) => x.ok ? i : -1).filter(i => i >= 0), ans3Str: g3.map(x => x.join("/")).join(", "),
          d4, r4, a4, b4, name5, d5, w5, r5, n5
        };
      })[0];
      ctx.rec(3, 1, `Benchmark compare ${l3.p1a[0]}/${l3.p1a[1]} and ${l3.p1b[0]}/${l3.p1b[1]}`, l3.sym1);
      ctx.rec(3, 2, `Order least to greatest: ${l3.shown2.join(", ")}`, l3.sorted2.join(", "));
      ctx.rec(3, 3, `Select BOTH fractions equivalent to 1/2`, l3.ans3Str);
      ctx.rec(3, 4, `1 ${l3.r4}/${l3.d4} = ${l3.a4}/${l3.d4} + ___`, `${l3.b4}/${l3.d4}`);
      ctx.rec(3, 5, `${l3.name5} ate ${l3.n5} slices (${l3.d5} per pie): mixed number`, `${l3.w5} ${l3.r5}/${l3.d5}`);

      const s3 = sheet(G, ctx, 3, "Fractions Mastery Challenge", "Benchmarks, ordering, equivalence & word problems",
        "Use all your Grade 3 fraction strategies to solve each problem.",
        key => vlist([
          qcell(1, "Use the benchmark 1/2 to compare (<, =, >):",
            `<div class="qrow big-eq">${frac(l3.p1a[0], l3.p1a[1])} ${cmp(key, l3.sym1, "<,=,>")} ${frac(l3.p1b[0], l3.p1b[1])}</div>`),
          qcell(2, "Order from <b>least to greatest</b>:", ord(key, l3.shown2, l3.sorted2, "Least → Greatest")),
          qcell(3, `Select <b>BOTH</b> fractions equivalent to <b>${frac(1, 2)}</b>:`,
            choice(key, l3.all3.map(x => frac(x.f[0], x.f[1])), l3.ans3, true)),
          qcell(4, "Complete the mixed-number decomposition:",
            `<div class="qrow"><b>${mixed(1, l3.r4, l3.d4)}</b> = ${frac(l3.a4, l3.d4)} + ${inp(key, `${l3.b4}/${l3.d4}`, { disp: frac(l3.b4, l3.d4), size: 5 })}</div>`),
          qcell(5, `Each pie is cut into <b>${l3.d5}</b> equal slices. ${l3.name5}'s family ate <b>${l3.n5}</b> slices. Write the amount eaten as a mixed number:`,
            `<div class="qrow">Pies eaten: ${inp(key, `${l3.w5} ${l3.r5}/${l3.d5}`, { disp: mixed(l3.w5, l3.r5, l3.d5), size: 7 })}</div>`)
        ]),
        `${frac(3, 8)} &lt; ${frac(1, 2)} &lt; ${frac(4, 6)}`
      );
      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // =========================================================================
  // 3.NS.4.a — Determine the Value of Bills and Coins Totaling $5.00 or Less
  // =========================================================================
  register({
    code: "3.NS.4.a",
    strand: "NS",
    title: "Count Bills & Coins (Up to $5.00)",
    levels: [
      "Count Ordered Bills & Coins (Up to $2.00)",
      "Count Mixed Bills & Coins (Up to $5.00)",
      "Unordered Collections & Money Stories (Up to $5.00)"
    ],
    build(ctx) {
      // L1: 6 cells — ordered bills & coins up to $2.00
      const l1 = ctx.gen(6, rng => {
        const cents = rng.int(37, 198);
        const items = coinsGreedy(cents, false);
        if (items.length < 4 || items.length > 8) return null;
        return { id: `4aL1:${cents}`, cents, items };
      });
      l1.forEach((it, i) => ctx.rec(1, i + 1, `Count ${describeCoins(it.items)}`, fmtDollar(it.cents)));

      const s1 = sheet(G, ctx, 1, "Count Bills & Coins (Up to $2.00)", "Ordered from greatest to least value",
        "Count the bills and coins in each box. Write the total value using a dollar sign and decimal point (e.g., $1.42).",
        key => grid(l1.map((it, i) => qcell(i + 1, "Find the total value:",
          `${coinsWrap(it.items, 7)}<div class="qrow">Total: ${moneyInp(key, it.cents)}</div>`)), 2),
        `$1 + 25¢ + 10¢ + 5¢ + 1¢ = <b>$1.41</b>`
      );

      // L2: 6 cells — mixed bills & coins up to $5.00
      const l2 = ctx.gen(6, rng => {
        const cents = rng.int(126, 496);
        const items = rng.int(0, 1) ? coinsGreedy(cents, false) : coinsAlt(cents, rng);
        if (items.length > 12 || coinsTotal(items) !== cents) return null;
        return { id: `4aL2:${cents}:${items.join("")}`, cents, items };
      });
      l2.forEach((it, i) => ctx.rec(2, i + 1, `Count ${describeCoins(it.items)}`, fmtDollar(it.cents)));

      const s2 = sheet(G, ctx, 2, "Count Mixed Money (Up to $5.00)", "Dollars, quarters, dimes, nickels & pennies",
        "Count each collection of bills and coins totaling $5.00 or less.",
        key => grid(l2.map((it, i) => qcell(i + 1, "Find the total value:",
          `${coinsWrap(it.items, 6)}<div class="qrow">Total: ${moneyInp(key, it.cents)}</div>`)), 2),
        `Three $1 bills + 3 quarters + 2 dimes + 3 pennies = <b>$3.98</b>`
      );

      // L3: 5 items (vlist) — 3 shuffled collections up to $5.00, 2 word descriptions (with regrouping > 4 quarters!)
      const l3Sh = ctx.gen(3, rng => {
        const cents = rng.int(215, 498);
        const base = coinsAlt(cents, rng);
        if (base.length > 13 || coinsTotal(base) !== cents) return null;
        const items = rng.shuffle(base);
        return { id: `4aL3s:${cents}:${items.length}`, cents, items };
      });
      const l3W = ctx.gen(2, rng => {
        const name = rng.pick(NAMES);
        const bills = rng.int(1, 3);
        const q = rng.int(4, 6); // regroup quarters into dollars!
        const d = rng.int(1, 4), n = rng.int(1, 3), p = rng.int(1, 4);
        const cents = bills * 100 + q * 25 + d * 10 + n * 5 + p;
        if (cents > 500) return null;
        const txt = `${name} has <b>${bills}</b> one-dollar ${bills === 1 ? "bill" : "bills"}, <b>${q}</b> quarters, <b>${d}</b> ${d === 1 ? "dime" : "dimes"}, <b>${n}</b> ${n === 1 ? "nickel" : "nickels"}, and <b>${p}</b> ${p === 1 ? "penny" : "pennies"}. How much money does ${name} have?`;
        return { id: `4aL3w:${bills}:${q}:${d}:${n}:${p}`, txt, cents };
      });
      l3Sh.forEach((it, i) => ctx.rec(3, i + 1, `Count unordered collection totaling ${fmtDollar(it.cents)}`, fmtDollar(it.cents)));
      l3W.forEach((it, i) => ctx.rec(3, i + 4, it.txt.replace(/<[^>]+>/g, ""), fmtDollar(it.cents)));

      const s3 = sheet(G, ctx, 3, "Unordered Money & Word Problems", "Count collections up to $5.00",
        "Sort and count each unordered money collection, then solve the money word problems.",
        key => vlist([
          ...l3Sh.map((it, i) => qcell(i + 1, "Count the unordered bills and coins:",
            `<div class="qrow" style="justify-content:space-between;width:100%">${coinsWrap(it.items, 12)} <span>Total: ${moneyInp(key, it.cents)}</span></div>`)),
          ...l3W.map((it, i) => qcell(i + 4, it.txt, `<div class="qrow">Total: ${moneyInp(key, it.cents)}</div>`))
        ]),
        `2 one-dollar bills + 5 quarters ($1.25) + 1 dime = <b>$3.35</b>`
      );
      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // =========================================================================
  // 3.NS.4.b — Construct a Set of Bills & Coins for an Amount up to $5.00
  // =========================================================================
  register({
    code: "3.NS.4.b",
    strand: "NS",
    title: "Construct a Set of Bills & Coins (Up to $5.00)",
    levels: [
      "Choose the Set Matching a Target Amount",
      "Complete the Coin & Bill Set",
      "Multiple Ways to Make the Same Amount"
    ],
    build(ctx) {
      // L1: 5 items (vlist) — choose which coinsSvg set equals target amount
      const l1 = ctx.gen(5, rng => {
        const cents = rng.int(115, 465);
        const good = coinsGreedy(cents, false);
        if (good.length > 7) return null;
        const w1 = coinsGreedy(Math.min(500, cents + rng.pick([10, 15, 25])), false);
        const w2 = coinsGreedy(Math.max(25, cents - rng.pick([5, 10, 20])), false);
        if (w1.length > 7 || w2.length > 7) return null;
        const all = rng.shuffle([{ it: good, ok: 1 }, { it: w1, ok: 0 }, { it: w2, ok: 0 }]);
        return {
          id: `4bL1:${cents}`, cents, all,
          ansIdx: all.findIndex(x => x.ok),
          ansStr: describeCoins(good)
        };
      });
      l1.forEach((it, i) => ctx.rec(1, i + 1, `Choose set equal to ${fmtDollar(it.cents)}`, it.ansStr));

      const s1 = sheet(G, ctx, 1, "Choose the Matching Money Set", "Match bills & coins to target amounts",
        "Click the set of bills and coins that has the exact target value.",
        key => vlist(l1.map((it, i) => qcell(i + 1, `Which set equals <b>${fmtDollar(it.cents)}</b>?`,
          choice(key, it.all.map(x => coinsSvg(x.it)), it.ansIdx)))),
        `$1.60 = one $1 bill, 2 quarters, and 1 dime`
      );

      // L2: 6 cells — 3 "add 1 coin to make target" (choice), 3 fill in missing coin count
      const l2Add = ctx.gen(3, rng => {
        const coin = rng.pick(["Q", "D", "N", "P"]);
        const addVal = COIN_VAL[coin];
        const target = rng.int(120, 480);
        const start = target - addVal;
        const startItems = coinsGreedy(start, false);
        if (startItems.length > 8) return null;
        const opts = ["quarter (25¢)", "dime (10¢)", "nickel (5¢)", "penny (1¢)"];
        const map = { Q: 0, D: 1, N: 2, P: 3 };
        return { id: `4bL2a:${target}:${coin}`, target, startItems, opts, ansIdx: map[coin], coinName: opts[map[coin]] };
      });
      const l2Cnt = ctx.gen(3, rng => {
        const bills = rng.int(1, 4);
        const q = rng.int(1, 3), d = rng.int(1, 2), n = rng.int(0, 1), p = rng.int(1, 4);
        const target = bills * 100 + q * 25 + d * 10 + n * 5 + p;
        if (target > 500) return null;
        const hide = rng.pick(["q", "d"]);
        return { id: `4bL2c:${target}:${hide}`, target, bills, q, d, n, p, hide, ans: hide === "q" ? q : d };
      });
      l2Add.forEach((it, i) => ctx.rec(2, i + 1, `Coin needed to reach ${fmtDollar(it.target)}`, it.coinName));
      l2Cnt.forEach((it, i) => ctx.rec(2, i + 4, `Missing ${it.hide === "q" ? "quarters" : "dimes"} to make ${fmtDollar(it.target)}`, String(it.ans)));

      const s2 = sheet(G, ctx, 2, "Complete the Money Set", "Build exact amounts up to $5.00",
        "Choose the coin needed to reach the target, or fill in the missing coin count.",
        key => grid([
          ...l2Add.map((it, i) => qcell(i + 1, `Which <b>1 coin</b> makes <b>${fmtDollar(it.target)}</b>?`,
            `${coinsWrap(it.startItems, 6)}${choice(key, it.opts, it.ansIdx)}`)),
          ...l2Cnt.map((it, i) => qcell(i + 4, `Complete the set to make <b>${fmtDollar(it.target)}</b>:`,
            `<div class="qrow" style="font-size:11pt">${it.bills} $1 bills, ${it.hide === "q" ? inp(key, String(it.q), { size: 3 }) : it.q} quarters, ${it.hide === "d" ? inp(key, String(it.d), { size: 3 }) : it.d} dimes${it.n ? `, ${it.n} nickel` : ""}, ${it.p} pennies</div>`))
        ], 2),
        `To make $2.65: 2 $1 bills + 2 quarters ($0.50) + <b>1</b> dime + 1 nickel`
      );

      // L3: 5 items (vlist) — 2 multi-select equivalent sets, 2 coin-constraint problems, 1 fewest bills+coins count
      const l3M = ctx.gen(2, rng => {
        const cents = rng.int(125, 450);
        const clean = Math.round(cents / 5) * 5;
        const g1 = coinsGreedy(clean, false);
        const g2 = coinsAlt(clean, rng);
        if (g1.join(",") === g2.join(",") || coinsTotal(g2) !== clean || g2.length > 10) return null;
        const b1 = coinsGreedy(Math.min(500, clean + 15), false);
        const b2 = coinsGreedy(Math.max(30, clean - 10), false);
        const all = rng.shuffle([
          { txt: describeCoins(g1), ok: 1 },
          { txt: describeCoins(g2), ok: 1 },
          { txt: describeCoins(b1), ok: 0 },
          { txt: describeCoins(b2), ok: 0 }
        ]);
        return {
          id: `4bL3m:${clean}`, cents: clean, all,
          ansIdxs: all.map((x, i) => x.ok ? i : -1).filter(i => i >= 0),
          ansStr: `${describeCoins(g1)}; ${describeCoins(g2)}`
        };
      });
      const l3C = ctx.gen(2, rng => {
        const name = rng.pick(NAMES);
        const bills = rng.int(1, 3);
        const q = rng.int(1, 3), d = rng.int(2, 6);
        const total = bills * 100 + q * 25 + d * 10;
        if (total > 500) return null;
        return { id: `4bL3c:${total}:${q}:${d}`, name, bills, q, d, total };
      });
      const l3Few = ctx.gen(1, rng => {
        const cents = rng.int(136, 489);
        const g = coinsGreedy(cents, false);
        return { id: `4bL3f:${cents}`, cents, count: g.length, desc: describeCoins(g) };
      })[0];

      l3M.forEach((it, i) => ctx.rec(3, i + 1, `Select BOTH sets equal to ${fmtDollar(it.cents)}`, it.ansStr));
      l3C.forEach((it, i) => ctx.rec(3, i + 3, `Dimes needed with ${it.bills} $1 bills and ${it.q} quarters for ${fmtDollar(it.total)}`, String(it.d)));
      ctx.rec(3, 5, `Fewest total bills and coins to make ${fmtDollar(l3Few.cents)}`, `${l3Few.count} (${l3Few.desc})`);

      const s3 = sheet(G, ctx, 3, "Multiple Ways to Make Money Amounts", "Equivalent collections & fewest coins (≤ $5.00)",
        "Find equivalent combinations of bills and coins for each target amount up to $5.00.",
        key => vlist([
          ...l3M.map((it, i) => qcell(i + 1, `Select <b>BOTH</b> money sets that equal <b>${fmtDollar(it.cents)}</b>:`,
            choice(key, it.all.map(x => x.txt), it.ansIdxs, true))),
          ...l3C.map((it, i) => qcell(i + 3, `${it.name} wants to make <b>${fmtDollar(it.total)}</b> using ${it.bills} one-dollar ${it.bills === 1 ? "bill" : "bills"}, ${it.q} ${it.q === 1 ? "quarter" : "quarters"}, and some dimes. How many dimes does ${it.name} need?`,
            `<div class="qrow">Dimes: ${inp(key, String(it.d), { size: 4 })}</div>`)),
          qcell(5, `What is the <b>fewest total number</b> of $1 bills and coins needed to make <b>${fmtDollar(l3Few.cents)}</b>?`,
            `<div class="qrow">Total bills &amp; coins: ${inp(key, String(l3Few.count), { size: 4 })}</div>`)
        ]),
        `$1.50 can be made with 1 $1 bill + 2 quarters OR 1 $1 bill + 5 dimes.`
      );
      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // =========================================================================
  // 3.NS.4.c — Compare Two Sets of Money up to $5.00 Using >, <, =
  // =========================================================================
  register({
    code: "3.NS.4.c",
    strand: "NS",
    title: "Compare Two Sets of Money (Up to $5.00)",
    levels: [
      "Compare Two Money Sets (Up to $2.50)",
      "Compare Tricky Money Sets (Up to $5.00)",
      "Compare Money in Context & Order Amounts"
    ],
    build(ctx) {
      // L1: 5 items (vlist) — Set A ○ Set B up to $2.50 (include 1 equal pair!)
      const l1 = ctx.gen(5, (rng, idx) => {
        const aC = Math.round(rng.int(65, 245) / 5) * 5;
        const isEq = idx === 2;
        const bC = isEq ? aC : Math.max(40, Math.min(250, aC + rng.pick([-35, -15, -10, 10, 15, 30])));
        const aIt = coinsGreedy(aC, false);
        const bIt = isEq ? coinsAlt(bC, rng) : coinsGreedy(bC, false);
        if (isEq && aIt.join(",") === bIt.join(",")) return null;
        if (aIt.length > 7 || bIt.length > 7 || coinsTotal(bIt) !== bC) return null;
        return { id: `4cL1:${aC}:${bC}:${isEq}`, aC, bC, aIt, bIt, sym: symCmp(aC, bC) };
      });
      l1.forEach((it, i) => ctx.rec(1, i + 1, `Compare ${fmtDollar(it.aC)} and ${fmtDollar(it.bC)}`, it.sym));

      const s1 = sheet(G, ctx, 1, "Compare Money Sets (Up to $2.50)", "Count each set, then compare with <, =, >",
        "Find the value of each set of bills and coins, then click the circle to choose <b>&lt;</b>, <b>=</b>, or <b>&gt;</b>.",
        key => vlist(l1.map((it, i) => qcell(i + 1, "Compare the two sets:",
          `<div class="qrow" style="justify-content:space-between;width:100%">${coinsSvg(it.aIt)} ${cmp(key, it.sym, "<,=,>")} ${coinsSvg(it.bIt)}</div>`))),
        `$1 + 2 quarters ($1.50) <b>=</b> $1 + 5 dimes ($1.50)`
      );

      // L2: 5 items (vlist) — up to $5.00 with varied/tricky coin counts
      const l2 = ctx.gen(5, (rng, idx) => {
        const aC = Math.round(rng.int(175, 485) / 5) * 5;
        const isEq = idx === 4;
        const bC = isEq ? aC : Math.max(150, Math.min(495, aC + rng.pick([-40, -25, -10, 10, 20, 35])));
        const aIt = idx % 2 === 0 ? coinsGreedy(aC, false) : coinsAlt(aC, rng);
        const bIt = idx % 2 === 0 ? coinsAlt(bC, rng) : coinsGreedy(bC, false);
        if (isEq && aIt.join(",") === bIt.join(",")) return null;
        if (aIt.length > 9 || bIt.length > 9 || coinsTotal(aIt) !== aC || coinsTotal(bIt) !== bC) return null;
        return { id: `4cL2:${aC}:${bC}:${idx}`, aC, bC, aIt, bIt, sym: symCmp(aC, bC) };
      });
      l2.forEach((it, i) => ctx.rec(2, i + 1, `Compare ${fmtDollar(it.aC)} and ${fmtDollar(it.bC)}`, it.sym));

      const s2 = sheet(G, ctx, 2, "Compare Money Sets (Up to $5.00)", "More coins does not always mean more money",
        "Count carefully—a set with fewer coins can have a greater value! Choose <b>&lt;</b>, <b>=</b>, or <b>&gt;</b>.",
        key => vlist(l2.map((it, i) => qcell(i + 1, "Compare the two sets:",
          `<div class="qrow" style="justify-content:space-between;width:100%">${coinsWrap(it.aIt, 5)} ${cmp(key, it.sym, "<,=,>")} ${coinsWrap(it.bIt, 5)}</div>`))),
        `$2 + 3 quarters ($2.75) <b>&gt;</b> $2 + 6 dimes + 1 nickel ($2.65)`
      );

      // L3: 5 items (vlist) — 2 set vs written/description cmp, 2 word problems, 1 ord 3 money amounts
      const l3C = ctx.gen(2, rng => {
        const aC = rng.int(180, 485);
        const bC = Math.min(500, Math.max(120, aC + rng.pick([-25, -10, 0, 15, 30])));
        const aIt = coinsGreedy(aC, false);
        if (aIt.length > 8) return null;
        return { id: `4cL3c:${aC}:${bC}`, aC, bC, aIt, sym: symCmp(aC, bC) };
      });
      const l3W = ctx.gen(2, rng => {
        const [n1, n2] = pickNames(rng, 2);
        const b1 = rng.int(1, 3), q1 = rng.int(2, 5), d1 = rng.int(1, 3);
        const c1 = b1 * 100 + q1 * 25 + d1 * 10;
        const c2 = Math.min(500, Math.max(100, c1 + rng.pick([-35, -15, 15, 25])));
        if (c1 > 500 || c1 === c2) return null;
        const winner = c1 > c2 ? n1 : n2;
        return { id: `4cL3w:${c1}:${c2}`, n1, n2, b1, q1, d1, c1, c2, winner };
      });
      const l3O = ctx.gen(1, rng => {
        const base = rng.int(150, 420);
        const vals = [base, base + rng.int(15, 40), base + rng.int(45, 75)];
        const sorted = vals.map(fmtDollar);
        let shown = rng.shuffle(vals).map(fmtDollar);
        if (shown.every((v, i) => v === sorted[i])) shown = [shown[1], shown[2], shown[0]];
        return { id: `4cL3o:${vals.join(",")}`, shown, sorted };
      })[0];

      l3C.forEach((it, i) => ctx.rec(3, i + 1, `Compare ${fmtDollar(it.aC)} and ${fmtDollar(it.bC)}`, it.sym));
      l3W.forEach((it, i) => ctx.rec(3, i + 3, `${it.n1} (${fmtDollar(it.c1)}) vs ${it.n2} (${fmtDollar(it.c2)}): who has more?`, it.winner));
      ctx.rec(3, 5, `Order least to greatest: ${l3O.shown.join(", ")}`, l3O.sorted.join(", "));

      const s3 = sheet(G, ctx, 3, "Compare Money in Words & Stories", "Symbols, stories & ordering amounts ≤ $5.00",
        "Compare money sets with written amounts, solve the money stories, and order amounts from least to greatest.",
        key => vlist([
          ...l3C.map((it, i) => qcell(i + 1, "Compare the set and the written amount (<, =, >):",
            `<div class="qrow" style="justify-content:space-between;width:100%">${coinsSvg(it.aIt)} ${cmp(key, it.sym, "<,=,>")} <span class="big-eq">${fmtDollar(it.bC)}</span></div>`)),
          ...l3W.map((it, i) => qcell(i + 3, `${it.n1} has ${it.b1} one-dollar ${it.b1 === 1 ? "bill" : "bills"}, ${it.q1} quarters, and ${it.d1} ${it.d1 === 1 ? "dime" : "dimes"}. ${it.n2} has <b>${fmtDollar(it.c2)}</b>. Who has <b>more</b> money?`,
            choice(key, [it.n1, it.n2], it.winner === it.n1 ? 0 : 1))),
          qcell(5, "Order these money amounts from <b>least to greatest</b>:",
            ord(key, l3O.shown, l3O.sorted, "Least → Greatest"))
        ]),
        `2 $1 bills + 4 quarters + 1 dime = $3.10 &gt; $2.95`
      );
      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // =========================================================================
  // 3.NS.4.d — Make Change from $5.00 or Less in Contextual Problems
  // =========================================================================
  register({
    code: "3.NS.4.d",
    strand: "NS",
    title: "Make Change from $5.00 or Less",
    levels: [
      "Make Change from $1.00 or $2.00",
      "Make Change from $5.00 or Less",
      "Two-Item Purchases & Change Coin Sets"
    ],
    build(ctx) {
      // L1: 6 cells — pay $1.00 or $2.00, clean 5¢-multiple prices
      const l1 = ctx.gen(6, (rng, idx) => {
        const pay = idx < 3 ? 100 : 200;
        const cost = pay === 100 ? rng.int(4, 18) * 5 : rng.int(22, 38) * 5;
        const change = pay - cost;
        const item = rng.pick(STORE_ITEMS);
        return { id: `4dL1:${pay}:${cost}:${item}`, pay, cost, change, item };
      });
      l1.forEach((it, i) => ctx.rec(1, i + 1, `Buy ${it.item} (${fmtDollar(it.cost)}), pay ${fmtDollar(it.pay)}: change`, fmtDollar(it.change)));

      const s1 = sheet(G, ctx, 1, "Make Change from $1.00 or $2.00", "Count on or subtract to find change",
        "Find how much change the buyer receives for each purchase.",
        key => grid(l1.map((it, i) => qcell(i + 1, `A ${it.item} costs <b>${fmtDollar(it.cost)}</b>. You pay with:`,
          `<div class="qrow">${coinsSvg(buildPaymentBills(it.pay))}</div><div class="qrow">Change: ${moneyInp(key, it.change)}</div>`)), 2),
        `Cost $0.65, paid $1.00 → count on 35¢ → Change = <b>$0.35</b>`
      );

      // L2: 6 cells — pay $2, $3, $4, or $5 with any exact cent price
      const l2 = ctx.gen(6, rng => {
        const pay = rng.pick([200, 300, 400, 500]);
        const cost = rng.int(pay - 185, pay - 17);
        if (cost <= 25) return null;
        const change = pay - cost;
        const name = rng.pick(NAMES), item = rng.pick(STORE_ITEMS);
        return { id: `4dL2:${pay}:${cost}`, pay, cost, change, name, item };
      });
      l2.forEach((it, i) => ctx.rec(2, i + 1, `${it.name} buys ${it.item} (${fmtDollar(it.cost)}) with ${fmtDollar(it.pay)}`, fmtDollar(it.change)));

      const s2 = sheet(G, ctx, 2, "Make Change from $5.00 or Less", "Exact change in store word problems",
        "Solve each word problem to find the exact change from $5.00 or less.",
        key => grid(l2.map((it, i) => qcell(i + 1, `${it.name} buys a ${it.item} for <b>${fmtDollar(it.cost)}</b> and pays with <b>${fmtDollar(it.pay)}</b>.`,
          `<div class="qrow">${coinsSvg(buildPaymentBills(it.pay))}</div><div class="qrow">Change: ${moneyInp(key, it.change)}</div>`)), 2),
        `Paid $5.00 for a $3.42 book → $5.00 − $3.42 = <b>$1.58</b>`
      );

      // L3: 5 items (vlist) — 3 two-item purchases paid with $5.00 or $4.00, 2 choose change coinsSvg set
      const l3Two = ctx.gen(3, rng => {
        const name = rng.pick(NAMES);
        const [it1, it2] = rng.shuffle(STORE_ITEMS).slice(0, 2);
        const pay = rng.pick([400, 500]);
        const c1 = rng.int(85, Math.floor(pay / 2) - 10);
        const c2 = rng.int(65, pay - c1 - 25);
        const total = c1 + c2, change = pay - total;
        if (change < 15) return null;
        return { id: `4dL3t:${pay}:${c1}:${c2}`, name, it1, it2, pay, c1, c2, total, change };
      });
      const l3Ch = ctx.gen(2, rng => {
        const name = rng.pick(NAMES), item = rng.pick(STORE_ITEMS);
        const pay = rng.pick([200, 300, 500]);
        const change = Math.round(rng.int(35, 165) / 5) * 5;
        const cost = pay - change;
        const good = coinsGreedy(change, false);
        const w1 = coinsGreedy(change + 15, false);
        const w2 = coinsGreedy(Math.max(15, change - 10), false);
        if (good.length > 7 || w1.length > 7 || w2.length > 7) return null;
        const all = rng.shuffle([{ it: good, ok: 1 }, { it: w1, ok: 0 }, { it: w2, ok: 0 }]);
        return { id: `4dL3c:${pay}:${cost}`, name, item, pay, cost, change, all, ansIdx: all.findIndex(x => x.ok) };
      });
      l3Two.forEach((it, i) => ctx.rec(3, i + 1, `${it.name} buys ${it.it1} (${fmtDollar(it.c1)}) & ${it.it2} (${fmtDollar(it.c2)}), pays ${fmtDollar(it.pay)}`, fmtDollar(it.change)));
      l3Ch.forEach((it, i) => ctx.rec(3, i + 4, `Choose coin set showing change for ${fmtDollar(it.cost)} paid with ${fmtDollar(it.pay)}`, fmtDollar(it.change)));

      const s3 = sheet(G, ctx, 3, "Multi-Item Change & Coin Sets", "Make change from $5.00 or less",
        "Find the total cost first for 2-item purchases, then find or choose the exact change.",
        key => vlist([
          ...l3Two.map((it, i) => qcell(i + 1, `${it.name} buys a ${it.it1} for <b>${fmtDollar(it.c1)}</b> and a ${it.it2} for <b>${fmtDollar(it.c2)}</b>. ${it.name} pays with <b>${fmtDollar(it.pay)}</b>. How much change should ${it.name} get?`,
            `<div class="qrow">Change: ${moneyInp(key, it.change)}</div>`)),
          ...l3Ch.map((it, i) => qcell(i + 4, `${it.name} buys a ${it.item} for <b>${fmtDollar(it.cost)}</b> and pays with <b>${fmtDollar(it.pay)}</b>. Which set shows the exact change?`,
            choice(key, it.all.map(x => coinsSvg(x.it)), it.ansIdx)))
        ]),
        `$1.45 + $2.20 = $3.65 &nbsp;→&nbsp; $5.00 − $3.65 = <b>$1.35</b>`
      );
      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // =========================================================================
  // 3.NS.4 — Parent: Count, Compare, Represent & Make Change up to $5.00
  // =========================================================================
  register({
    code: "3.NS.4",
    strand: "NS",
    title: "Money Up to $5.00 Comprehensive Review",
    parent: ["3.NS.4.a", "3.NS.4.b", "3.NS.4.c", "3.NS.4.d"],
    levels: [
      "Foundations: Count, Match, Compare & Simple Change",
      "Standard Practice: Mixed Money Up to $5.00",
      "Challenge: Multi-Step Money Problem Solving"
    ],
    build(ctx) {
      // L1: 5 items (vlist) — 2 count, 1 choose set, 1 compare, 1 change from $1 or $2
      const l1 = ctx.gen(1, rng => {
        const c1 = rng.int(65, 195), it1 = coinsGreedy(c1, false);
        const c2 = rng.int(115, 245), it2 = coinsGreedy(c2, false);
        const t3 = Math.round(rng.int(115, 285) / 5) * 5;
        const g3 = coinsGreedy(t3, false), b3a = coinsGreedy(t3 + 15, false), b3b = coinsGreedy(t3 - 10, false);
        const c4a = Math.round(rng.int(90, 220) / 5) * 5, c4b = c4a + rng.pick([-20, 0, 15]);
        const i4a = coinsGreedy(c4a, false), i4b = c4a === c4b ? coinsAlt(c4b, rng) : coinsGreedy(c4b, false);
        const pay5 = 200, cost5 = rng.int(22, 37) * 5;
        if (it1.length > 8 || it2.length > 8 || g3.length > 7 || b3a.length > 7 || b3b.length > 7 || i4a.length > 7 || i4b.length > 7) return null;
        const all3 = rng.shuffle([{ it: g3, ok: 1 }, { it: b3a, ok: 0 }, { it: b3b, ok: 0 }]);
        return {
          id: `4L1:${c1}:${c2}:${t3}:${c4a}:${c4b}:${cost5}`,
          c1, it1, c2, it2, t3, all3, ans3: all3.findIndex(x => x.ok),
          c4a, c4b, i4a, i4b, sym4: symCmp(c4a, c4b),
          pay5, cost5, chg5: pay5 - cost5, item5: rng.pick(STORE_ITEMS)
        };
      })[0];
      ctx.rec(1, 1, `Count collection totaling ${fmtDollar(l1.c1)}`, fmtDollar(l1.c1));
      ctx.rec(1, 2, `Count collection totaling ${fmtDollar(l1.c2)}`, fmtDollar(l1.c2));
      ctx.rec(1, 3, `Choose set equal to ${fmtDollar(l1.t3)}`, fmtDollar(l1.t3));
      ctx.rec(1, 4, `Compare ${fmtDollar(l1.c4a)} and ${fmtDollar(l1.c4b)}`, l1.sym4);
      ctx.rec(1, 5, `Change for ${fmtDollar(l1.cost5)} paid with ${fmtDollar(l1.pay5)}`, fmtDollar(l1.chg5));

      const s1 = sheet(G, ctx, 1, "Money Review: Foundations", "Count, construct, compare & make change",
        "Complete each money problem using bills and coins.",
        key => vlist([
          qcell(1, "Count the money:", `<div class="qrow" style="justify-content:space-between;width:100%">${coinsSvg(l1.it1)} <span>Total: ${moneyInp(key, l1.c1)}</span></div>`),
          qcell(2, "Count the money:", `<div class="qrow" style="justify-content:space-between;width:100%">${coinsSvg(l1.it2)} <span>Total: ${moneyInp(key, l1.c2)}</span></div>`),
          qcell(3, `Which set equals <b>${fmtDollar(l1.t3)}</b>?`, choice(key, l1.all3.map(x => coinsSvg(x.it)), l1.ans3)),
          qcell(4, "Compare the two sets (<, =, >):", `<div class="qrow" style="justify-content:space-between;width:100%">${coinsSvg(l1.i4a)} ${cmp(key, l1.sym4, "<,=,>")} ${coinsSvg(l1.i4b)}</div>`),
          qcell(5, `A ${l1.item5} costs <b>${fmtDollar(l1.cost5)}</b>. You pay with <b>${fmtDollar(l1.pay5)}</b>. How much change do you get?`,
            `<div class="qrow">Change: ${moneyInp(key, l1.chg5)}</div>`)
        ]),
        `$2.00 − $1.35 = <b>$0.65</b>`
      );

      // L2: 5 items (vlist) — count ≤$5, missing coin count, compare ≤$5, 2 change problems ≤$5
      const l2 = ctx.gen(1, rng => {
        const c1 = rng.int(235, 488), it1 = coinsAlt(c1, rng);
        const b2 = rng.int(2, 4), q2 = rng.int(1, 3), d2 = rng.int(1, 3), p2 = rng.int(1, 4);
        const t2 = b2 * 100 + q2 * 25 + d2 * 10 + p2;
        const c3a = Math.round(rng.int(220, 470) / 5) * 5, c3b = Math.min(495, c3a + rng.pick([-25, -10, 0, 15, 30]));
        const i3a = coinsGreedy(c3a, false), i3b = coinsAlt(c3b, rng);
        const pay4 = rng.pick([300, 400, 500]), cost4 = rng.int(pay4 - 165, pay4 - 22);
        const pay5 = 500, cost5 = rng.int(215, 468);
        if (t2 > 500 || it1.length > 11 || i3a.length > 8 || i3b.length > 9 || coinsTotal(i3b) !== c3b) return null;
        return {
          id: `4L2:${c1}:${t2}:${c3a}:${c3b}:${cost4}:${cost5}`,
          c1, it1, b2, q2, d2, p2, t2,
          c3a, c3b, i3a, i3b, sym3: symCmp(c3a, c3b),
          pay4, cost4, chg4: pay4 - cost4, item4: rng.pick(STORE_ITEMS),
          pay5, cost5, chg5: pay5 - cost5, item5: rng.pick(STORE_ITEMS), nm5: rng.pick(NAMES)
        };
      })[0];
      ctx.rec(2, 1, `Count collection totaling ${fmtDollar(l2.c1)}`, fmtDollar(l2.c1));
      ctx.rec(2, 2, `Missing quarters to make ${fmtDollar(l2.t2)}`, String(l2.q2));
      ctx.rec(2, 3, `Compare ${fmtDollar(l2.c3a)} and ${fmtDollar(l2.c3b)}`, l2.sym3);
      ctx.rec(2, 4, `Change for ${fmtDollar(l2.cost4)} paid with ${fmtDollar(l2.pay4)}`, fmtDollar(l2.chg4));
      ctx.rec(2, 5, `Change for ${fmtDollar(l2.cost5)} paid with ${fmtDollar(l2.pay5)}`, fmtDollar(l2.chg5));

      const s2 = sheet(G, ctx, 2, "Money Practice (Up to $5.00)", "Count, build, compare & make change",
        "Solve each money problem totaling $5.00 or less.",
        key => vlist([
          qcell(1, "Find the total value:", `<div class="qrow" style="justify-content:space-between;width:100%">${coinsWrap(l2.it1, 10)} <span>Total: ${moneyInp(key, l2.c1)}</span></div>`),
          qcell(2, `Fill in the missing number of quarters to make <b>${fmtDollar(l2.t2)}</b>:`,
            `<div class="qrow">${l2.b2} $1 bills + ${inp(key, String(l2.q2), { size: 3 })} quarters + ${l2.d2} dimes + ${l2.p2} pennies = ${fmtDollar(l2.t2)}</div>`),
          qcell(3, "Compare the two sets (<, =, >):", `<div class="qrow" style="justify-content:space-between;width:100%">${coinsWrap(l2.i3a, 5)} ${cmp(key, l2.sym3, "<,=,>")} ${coinsWrap(l2.i3b, 5)}</div>`),
          qcell(4, `A ${l2.item4} costs <b>${fmtDollar(l2.cost4)}</b>. You pay with <b>${fmtDollar(l2.pay4)}</b>. How much change do you get?`,
            `<div class="qrow">Change: ${moneyInp(key, l2.chg4)}</div>`),
          qcell(5, `${l2.nm5} buys a ${l2.item5} for <b>${fmtDollar(l2.cost5)}</b> and pays with a <b>$5.00</b> bill. How much change does ${l2.nm5} receive?`,
            `<div class="qrow">Change: ${moneyInp(key, l2.chg5)}</div>`)
        ]),
        `3 $1 bills + 2 quarters + 3 dimes = <b>$3.80</b>`
      );

      // L3: 5 items (vlist) — unordered count, multi-select sets, set vs written cmp, 2-item change, choose change set
      const l3 = ctx.gen(1, rng => {
        const c1 = rng.int(240, 492), it1 = rng.shuffle(coinsAlt(c1, rng));
        const t2 = Math.round(rng.int(165, 445) / 5) * 5;
        const g2a = coinsGreedy(t2, false), g2b = coinsAlt(t2, rng);
        const b2a = coinsGreedy(Math.min(500, t2 + 15), false), b2b = coinsGreedy(t2 - 10, false);
        const c3a = rng.int(220, 470), i3a = coinsGreedy(c3a, false), c3b = Math.min(500, c3a + rng.pick([-20, 0, 25]));
        const p4a = rng.int(115, 225), p4b = rng.int(95, 470 - p4a), chg4 = 500 - (p4a + p4b);
        const chg5 = Math.round(rng.int(45, 165) / 5) * 5, cost5 = 500 - chg5;
        const g5 = coinsGreedy(chg5, false), b5a = coinsGreedy(chg5 + 15, false), b5b = coinsGreedy(chg5 - 10, false);
        if (it1.length > 12 || g2a.join(",") === g2b.join(",") || coinsTotal(g2b) !== t2 || i3a.length > 8 || g5.length > 7 || b5a.length > 7 || b5b.length > 7) return null;
        const all2 = rng.shuffle([
          { txt: describeCoins(g2a), ok: 1 }, { txt: describeCoins(g2b), ok: 1 },
          { txt: describeCoins(b2a), ok: 0 }, { txt: describeCoins(b2b), ok: 0 }
        ]);
        const all5 = rng.shuffle([{ it: g5, ok: 1 }, { it: b5a, ok: 0 }, { it: b5b, ok: 0 }]);
        const [nm4, nm5] = pickNames(rng, 2);
        const [st4a, st4b, st5] = rng.shuffle(STORE_ITEMS).slice(0, 3);
        return {
          id: `4L3:${c1}:${t2}:${c3a}:${c3b}:${p4a}:${p4b}:${cost5}`,
          c1, it1, t2, all2, ans2: all2.map((x, i) => x.ok ? i : -1).filter(i => i >= 0), ans2Str: `${describeCoins(g2a)}; ${describeCoins(g2b)}`,
          c3a, i3a, c3b, sym3: symCmp(c3a, c3b),
          nm4, st4a, st4b, p4a, p4b, chg4,
          nm5, st5, cost5, chg5, all5, ans5: all5.findIndex(x => x.ok)
        };
      })[0];
      ctx.rec(3, 1, `Count unordered collection totaling ${fmtDollar(l3.c1)}`, fmtDollar(l3.c1));
      ctx.rec(3, 2, `Select BOTH sets equal to ${fmtDollar(l3.t2)}`, l3.ans2Str);
      ctx.rec(3, 3, `Compare ${fmtDollar(l3.c3a)} and ${fmtDollar(l3.c3b)}`, l3.sym3);
      ctx.rec(3, 4, `${l3.nm4} buys ${l3.st4a} (${fmtDollar(l3.p4a)}) & ${l3.st4b} (${fmtDollar(l3.p4b)}) with $5.00`, fmtDollar(l3.chg4));
      ctx.rec(3, 5, `Choose coin set for change of ${fmtDollar(l3.cost5)} paid with $5.00`, fmtDollar(l3.chg5));

      const s3 = sheet(G, ctx, 3, "Money Problem Solving Challenge", "All Grade 3 money skills up to $5.00",
        "Apply counting, constructing, comparing, and making change to solve each problem.",
        key => vlist([
          qcell(1, "Count this unordered money collection:",
            `<div class="qrow" style="justify-content:space-between;width:100%">${coinsWrap(l3.it1, 11)} <span>Total: ${moneyInp(key, l3.c1)}</span></div>`),
          qcell(2, `Select <b>BOTH</b> sets equal to <b>${fmtDollar(l3.t2)}</b>:`,
            choice(key, l3.all2.map(x => x.txt), l3.ans2, true)),
          qcell(3, "Compare the money set and the written amount (<, =, >):",
            `<div class="qrow" style="justify-content:space-between;width:100%">${coinsSvg(l3.i3a)} ${cmp(key, l3.sym3, "<,=,>")} <span class="big-eq">${fmtDollar(l3.c3b)}</span></div>`),
          qcell(4, `${l3.nm4} buys a ${l3.st4a} for <b>${fmtDollar(l3.p4a)}</b> and a ${l3.st4b} for <b>${fmtDollar(l3.p4b)}</b>, and pays with a <b>$5.00</b> bill. How much change should ${l3.nm4} receive?`,
            `<div class="qrow">Change: ${moneyInp(key, l3.chg4)}</div>`),
          qcell(5, `${l3.nm5} buys a ${l3.st5} for <b>${fmtDollar(l3.cost5)}</b> and pays with <b>$5.00</b>. Which coin/bill set shows the exact change?`,
            choice(key, l3.all5.map(x => coinsSvg(x.it)), l3.ans5))
        ]),
        `$5.00 − ($1.65 + $1.80) = $5.00 − $3.45 = <b>$1.55</b>`
      );
      return { 1: s1, 2: s2, 3: s3 };
    }
  });
})();
