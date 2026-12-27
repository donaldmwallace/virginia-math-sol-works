/* Grade 4 — Number and Number Sense (4.NS.1 – 4.NS.5, 25 SOL codes)
 * Virginia 2023 Mathematics Standards of Learning
 */
(() => {
  "use strict";

  const sh = (ctx, lvl, title, sub, dirs, bodyf, ex) =>
    sheet(GRADE, ctx, lvl, title, sub, dirs, bodyf, ex);

  // ---------------------------------------------------------------- Local Helpers
  const WHOLE_PLACES = [
    "ones", "tens", "hundreds",
    "thousands", "ten thousands", "hundred thousands",
    "millions", "ten millions", "hundred millions"
  ];

  const DEC_PLACES_RIGHT = ["tenths", "hundredths", "thousandths"];

  function randNDigits(rng, digits) {
    const min = Math.pow(10, digits - 1);
    const max = Math.pow(10, digits) - 1;
    return rng.int(min, max);
  }

  /** Build an n-digit whole number with at least one internal zero for realistic place-value practice. */
  function randWithZero(rng, digits) {
    const arr = [rng.int(1, 9)];
    for (let i = 1; i < digits; i++) arr.push(rng.int(0, 9));
    if (digits >= 5 && !arr.slice(1).includes(0)) {
      arr[rng.int(1, digits - 2)] = 0;
    }
    return parseInt(arr.join(""), 10);
  }

  /** Underline the digit at `posFromRight` (0 = ones) in a formatted whole number. */
  function underlineWhole(n, posFromRight) {
    const raw = String(Math.floor(n));
    const idxRaw = raw.length - 1 - posFromRight;
    const digit = +raw[idxRaw];
    const fmt = fmtNum(n);
    // Map raw index to formatted string index
    let seen = 0, html = "", plain = "";
    for (let i = 0; i < fmt.length; i++) {
      const ch = fmt[i];
      if (ch >= "0" && ch <= "9") {
        if (seen === idxRaw) {
          html += `<u style="text-decoration-thickness:2.2px;color:#1d4ed8;font-weight:700">${ch}</u>`;
          plain += `[${ch}]`;
        } else {
          html += ch;
          plain += ch;
        }
        seen++;
      } else {
        html += ch;
        plain += ch;
      }
    }
    const val = digit * Math.pow(10, posFromRight);
    const place = WHOLE_PLACES[posFromRight];
    return { html, plain, digit, place, val, valFmt: fmtNum(val) };
  }

  /** Underline a digit in a decimal string like "24.308". targetIdx is index in string (must be a digit). */
  function underlineDec(str, strIdx) {
    const dot = str.indexOf(".");
    const digit = +str[strIdx];
    let place, valStr, valAlts;
    if (strIdx < dot) {
      const p = dot - 1 - strIdx;
      place = WHOLE_PLACES[p];
      const v = digit * Math.pow(10, p);
      valStr = fmtNum(v);
      valAlts = `${valStr}||${v}`;
    } else {
      const p = strIdx - dot; // 1 = tenths, 2 = hundredths, 3 = thousandths
      place = DEC_PLACES_RIGHT[p - 1];
      if (digit === 0) {
        valStr = "0";
        valAlts = "0||0.0||0.00||0.000";
      } else {
        const zeros = "0".repeat(p - 1);
        valStr = `0.${zeros}${digit}`;
        const den = Math.pow(10, p);
        const unit = digit === 1 ? place.slice(0, -1) : place;
        valAlts = `${valStr}||${digit}/${den}||${digit} ${unit}`;
      }
    }
    const html = str.slice(0, strIdx) +
      `<u style="text-decoration-thickness:2.2px;color:#1d4ed8;font-weight:700">${str[strIdx]}</u>` +
      str.slice(strIdx + 1);
    const plain = `${str.slice(0, strIdx)}[${str[strIdx]}]${str.slice(strIdx + 1)}`;
    return { html, plain, digit, place, valStr, valAlts };
  }

  /** Format integer scaled by 10^-places as exact decimal string without float errors. */
  function fmtDecInt(whole, fracInt, places) {
    const f = String(fracInt).padStart(places, "0");
    return `${whole}.${f}`;
  }

  /** Expanded form of a decimal string like "4.308" -> "4 + 0.3 + 0.008" */
  function decExpanded(str) {
    const [wStr, fStr = ""] = String(str).split(".");
    const parts = [];
    const w = parseInt(wStr || "0", 10);
    if (w > 0) {
      for (let i = 0; i < wStr.length; i++) {
        const d = +wStr[i];
        if (d) parts.push(String(d * Math.pow(10, wStr.length - 1 - i)));
      }
    }
    for (let i = 0; i < fStr.length; i++) {
      const d = +fStr[i];
      if (d) parts.push(`0.${"0".repeat(i)}${d}`);
    }
    return parts.length ? parts.join(" + ") : "0";
  }

  function decExpandedFrac(str) {
    const [wStr, fStr = ""] = String(str).split(".");
    const parts = [];
    const w = parseInt(wStr || "0", 10);
    if (w > 0) {
      for (let i = 0; i < wStr.length; i++) {
        const d = +wStr[i];
        if (d) parts.push(String(d * Math.pow(10, wStr.length - 1 - i)));
      }
    }
    for (let i = 0; i < fStr.length; i++) {
      const d = +fStr[i];
      if (d) parts.push(`${d}/${Math.pow(10, i + 1)}`);
    }
    return parts.length ? parts.join(" + ") : "0";
  }

  /** Ensure a shuffled copy of arr is not identical to arr (when arr.length >= 2). */
  function ensureShuffled(rng, arr) {
    if (arr.length < 2) return arr.slice();
    for (let t = 0; t < 20; t++) {
      const shuf = rng.shuffle(arr);
      if (shuf.some((v, i) => v !== arr[i])) return shuf;
    }
    return [arr[1], arr[0], ...arr.slice(2)];
  }

  /** Build a match() dataset from array of { leftHtml, rightHtml, leftTxt, rightTxt }. */
  function buildMatch(rng, rows) {
    const idx = ensureShuffled(rng, rows.map((_, i) => i));
    // rightHtml[j] is rows[idx[j]].rightHtml
    const rightHtml = idx.map(orig => rows[orig].rightHtml);
    const leftHtml = rows.map(r => r.leftHtml);
    // perm[lIdx] = rIdx where idx[rIdx] === lIdx
    const perm = rows.map((_, lIdx) => idx.indexOf(lIdx));
    const ansSummary = rows.map((r, lIdx) => `${lIdx + 1}→${"ABCDEFGH"[perm[lIdx]]} (${r.leftTxt} = ${r.rightTxt})`).join("; ");
    return { leftHtml, rightHtml, perm, ansSummary };
  }

  /** Plain string for fraction or mixed number. */
  function fracTxt(n, d) { return `${n}/${d}`; }
  function mixedTxt(w, n, d) { return w ? `${w} ${n}/${d}` : `${n}/${d}`; }
  function cmpSym(a, b) { return a < b ? "<" : a > b ? ">" : "="; }
  function fracHtmlVal(w, n, d) { return w ? mixed(w, n, d) : frac(n, d); }

  const DENS_4 = [2, 3, 4, 5, 6, 8, 10, 12];
  const DENS_ALL = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

  // Clean fraction/decimal pairs restricted strictly to halves, fourths, fifths, tenths, hundredths (4.NS.5)
  const NS5_BENCH = [
    { n: 1, d: 2, dec: "0.5", dec2: "0.50", pct: 50 },
    { n: 1, d: 4, dec: "0.25", dec2: "0.25", pct: 25 },
    { n: 3, d: 4, dec: "0.75", dec2: "0.75", pct: 75 },
    { n: 1, d: 5, dec: "0.2", dec2: "0.20", pct: 20 },
    { n: 2, d: 5, dec: "0.4", dec2: "0.40", pct: 40 },
    { n: 3, d: 5, dec: "0.6", dec2: "0.60", pct: 60 },
    { n: 4, d: 5, dec: "0.8", dec2: "0.80", pct: 80 },
    { n: 1, d: 10, dec: "0.1", dec2: "0.10", pct: 10 },
    { n: 3, d: 10, dec: "0.3", dec2: "0.30", pct: 30 },
    { n: 7, d: 10, dec: "0.7", dec2: "0.70", pct: 70 },
    { n: 9, d: 10, dec: "0.9", dec2: "0.90", pct: 90 }
  ];

  function genNS5Pair(rng, allowHundredths = true, maxWhole = 0) {
    const w = maxWhole > 0 ? rng.int(1, maxWhole) : 0;
    const mode = allowHundredths ? rng.int(0, 3) : rng.int(0, 2);
    if (mode <= 2) {
      const b = rng.pick(NS5_BENCH);
      const dec = w ? `${w}.${b.dec.split(".")[1]}` : b.dec;
      const dec2 = w ? `${w}.${b.dec2.split(".")[1]}` : b.dec2;
      return { w, n: b.n, d: b.d, pct: b.pct, dec, dec2, val: w + b.pct / 100 };
    }
    let h = rng.int(1, 99);
    while (h % 10 === 0 || h === 25 || h === 75) h = rng.int(1, 99);
    const dec = `${w}.${String(h).padStart(2, "0")}`;
    return { w, n: h, d: 100, pct: h, dec, dec2: dec, val: w + h / 100 };
  }

  // =========================================================================
  // 4.NS.1.a — Read 9-digit whole numbers in standard form and write word form
  // =========================================================================
  register({
    code: "4.NS.1.a",
    strand: "NS",
    title: "Writing Whole Numbers in Word Form",
    levels: ["6-Digit Word Form", "9-Digit Word Form", "Real-World Word Form & Reasoning"],
    build(ctx) {
      const l1 = ctx.gen(4, rng => {
        const n = randWithZero(rng, 6);
        return { id: `1a_l1_${n}`, n, w: wordNum(n) };
      });
      const l2 = ctx.gen(4, rng => {
        const dig = rng.pick([7, 8, 9, 9]);
        const n = randWithZero(rng, dig);
        return { id: `1a_l2_${n}`, n, w: wordNum(n) };
      });
      const contexts = [
        "visitors at a national park", "books checked out across Virginia libraries",
        "miles traveled by a space probe", "views on a science video",
        "tickets sold at a ballpark", "steps walked by a school district",
        "gallons of water in a reservoir", "acorns counted in a forest study"
      ];
      const l3w = ctx.gen(2, (rng, i) => {
        const n = randWithZero(rng, rng.pick([8, 9]));
        const topic = rng.pick(contexts);
        return { id: `1a_l3w_${n}_${i}`, n, w: wordNum(n), topic };
      });
      const l3c = ctx.gen(2, rng => {
        const m = rng.int(10, 99);
        const th = rng.int(1, 9) * 100 + rng.int(1, 9); // e.g. 405
        const r = rng.int(1, 9) * 10 + rng.int(1, 9);   // e.g. 38
        const n = m * 1e6 + th * 1e3 + r;
        const correct = wordNum(n);
        const d1 = wordNum(m * 1e6 + (Math.floor(th / 100) * 10 + (th % 10)) * 1e3 + r);
        const d2 = wordNum(m * 1e6 + th * 1e3 + r * 10);
        const d3 = wordNum(m * 1e5 + th * 1e3 + r);
        const opts = rng.shuffle([correct, d1, d2, d3]);
        if (new Set(opts).size < 4) return null;
        return { id: `1a_l3c_${n}`, n, opts, ansIdx: opts.indexOf(correct), correct };
      });

      l1.forEach((p, i) => ctx.rec(1, i + 1, `Write ${fmtNum(p.n)} in word form.`, p.w));
      l2.forEach((p, i) => ctx.rec(2, i + 1, `Write ${fmtNum(p.n)} in word form.`, p.w));
      l3w.forEach((p, i) => ctx.rec(3, i + 1, `Write ${fmtNum(p.n)} (${p.topic}) in word form.`, p.w));
      l3c.forEach((p, i) => ctx.rec(3, i + 3, `Select the correct word form for ${fmtNum(p.n)}.`, p.correct));

      const s1 = sh(ctx, 1, "Whole Numbers: Standard to Word Form", "Up to Hundred Thousands",
        "Read each 6-digit number carefully and type its word form. Remember to name the thousands period.",
        k => vlist(l1.map((p, i) =>
          `<div class="qhead"><span class="qn">${i + 1})</span><span class="big-eq">${fmtNum(p.n)}</span></div>` +
          `<div class="qrow" style="width:100%">${inp(k, p.w, { w: "98%", ph: "Type word form…" })}</div>`
        )),
        `<b>408,215</b> → four hundred eight thousand two hundred fifteen`
      );
      const s2 = sh(ctx, 2, "9-Digit Numbers in Word Form", "Millions through Hundred Millions",
        "Write each 7-, 8-, or 9-digit whole number in word form. Watch carefully for zero placeholders.",
        k => vlist(l2.map((p, i) =>
          `<div class="qhead"><span class="qn">${i + 1})</span><span class="big-eq">${fmtNum(p.n)}</span></div>` +
          `<div class="qrow" style="width:100%">${inp(k, p.w, { w: "98%", ph: "Type word form…" })}</div>`
        )),
        `<b>305,040,219</b> → three hundred five million forty thousand two hundred nineteen`
      );
      const s3 = sh(ctx, 3, "9-Digit Word Form in Context", "Writing & Verifying Large Numbers",
        "Write the real-world numbers in word form for 1–2. Select the exact word form for 3–4.",
        k => vlist([
          ...l3w.map((p, i) =>
            `<div class="qhead"><span class="qn">${i + 1})</span><span>A report recorded <b>${fmtNum(p.n)}</b> ${p.topic}. Write this number in word form:</span></div>` +
            `<div class="qrow" style="width:100%">${inp(k, p.w, { w: "98%", ph: "Type word form…" })}</div>`
          ),
          ...l3c.map((p, i) =>
            `<div class="qhead"><span class="qn">${i + 3})</span><span>Which word form matches <b>${fmtNum(p.n)}</b>?</span></div>` +
            choice(k, p.opts, p.ansIdx)
          )
        ]),
        `Check each 3-digit period: <b>millions</b> | <b>thousands</b> | <b>ones</b>.`
      );
      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // =========================================================================
  // 4.NS.1.b — Write 9-digit whole numbers in standard form from words
  // =========================================================================
  register({
    code: "4.NS.1.b",
    strand: "NS",
    title: "Writing Whole Numbers in Standard Form",
    levels: ["5- & 6-Digit Standard Form", "9-Digit Standard Form", "Word Form, Expanded & Clues"],
    build(ctx) {
      const l1 = ctx.gen(6, rng => {
        const n = randWithZero(rng, rng.pick([5, 6, 6]));
        return { id: `1b_l1_${n}`, n, w: wordNum(n) };
      });
      const l2 = ctx.gen(6, rng => {
        const n = randWithZero(rng, rng.pick([7, 8, 9, 9]));
        return { id: `1b_l2_${n}`, n, w: wordNum(n) };
      });
      const l3 = ctx.gen(6, (rng, idx) => {
        if (idx < 3) {
          // Sparse 9-digit with zero-heavy periods
          const m = rng.int(1, 9) * 100 + rng.int(1, 9);
          const th = rng.int(1, 99);
          const r = rng.int(1, 99);
          const n = m * 1e6 + th * 1e3 + r;
          return { id: `1b_l3a_${n}`, prompt: `Write in standard form: <i>${wordNum(n)}</i>`, n };
        }
        const m = rng.int(1, 9) * 100 + rng.int(1, 9) * 10;
        const th = rng.int(1, 9) * 100 + rng.int(1, 9);
        const r = rng.int(1, 9) * 100 + rng.int(1, 9);
        const base = m * 1e6 + th * 1e3 + r;
        const delta = rng.pick([10000, 100000, 1000000]);
        const n = base + delta;
        return {
          id: `1b_l3b_${base}_${delta}`,
          prompt: `Write the standard number that is <b>${fmtNum(delta)} more</b> than <i>${wordNum(base)}</i>:`,
          n
        };
      });

      l1.forEach((p, i) => ctx.rec(1, i + 1, `Standard form of "${p.w}"`, fmtNum(p.n)));
      l2.forEach((p, i) => ctx.rec(2, i + 1, `Standard form of "${p.w}"`, fmtNum(p.n)));
      l3.forEach((p, i) => ctx.rec(3, i + 1, p.prompt.replace(/<[^>]+>/g, ""), fmtNum(p.n)));

      const s1 = sh(ctx, 1, "Word Form to Standard Form", "5- and 6-Digit Numbers",
        "Read each word name and write the number in standard form using digits (commas optional).",
        k => grid(l1.map((p, i) => qcell(i + 1, `<i>${p.w}</i>`,
          `<div class="qrow">Standard form: ${inp(k, fmtNum(p.n), { w: "150px", ph: "000,000" })}</div>`
        )), 2),
        `<i>three hundred four thousand fifty-two</i> → <b>304,052</b>`
      );
      const s2 = sh(ctx, 2, "9-Digit Numbers in Standard Form", "Up to Hundred Millions",
        "Write each number in standard form. Use zeros to hold any empty place values.",
        k => grid(l2.map((p, i) => qcell(i + 1, `<span style="font-size:11pt"><i>${p.w}</i></span>`,
          `<div class="qrow">Standard form: ${inp(k, fmtNum(p.n), { w: "165px", ph: "000,000,000" })}</div>`
        )), 2),
        `<i>six hundred million twelve thousand nine</i> → <b>600,012,009</b>`
      );
      const s3 = sh(ctx, 3, "Standard Form & Place-Value Shifts", "9-Digit Challenges",
        "Write each number in standard form. Pay close attention to zero periods and place-value increases.",
        k => grid(l3.map((p, i) => qcell(i + 1, `<span style="font-size:10.8pt">${p.prompt}</span>`,
          `<div class="qrow">Answer: ${inp(k, fmtNum(p.n), { w: "165px" })}</div>`
        )), 2),
        `100,000 more than <i>two million four hundred thousand</i> → <b>2,500,000</b>`
      );
      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // =========================================================================
  // 4.NS.1.c — Identify the place and value of each digit in 9-digit numbers
  // =========================================================================
  register({
    code: "4.NS.1.c",
    strand: "NS",
    title: "Place, Value, and Expanded Form (9-Digit)",
    levels: ["Place & Value (Up to 7 Digits)", "9-Digit Place, Value & Expanded", "Base-10 Ten-Times Reasoning"],
    build(ctx) {
      const l1 = ctx.gen(6, rng => {
        const dig = rng.pick([6, 7]);
        const n = randNDigits(rng, dig);
        const pos = rng.int(1, dig - 1);
        const u = underlineWhole(n, pos);
        if (u.digit === 0) return null;
        return { id: `1c_l1_${n}_${pos}`, n, u };
      });
      const l2a = ctx.gen(4, rng => {
        const dig = rng.pick([8, 9]);
        const n = randWithZero(rng, dig);
        const pos = rng.int(3, dig - 1);
        const u = underlineWhole(n, pos);
        if (u.digit === 0) return null;
        return { id: `1c_l2a_${n}_${pos}`, n, u };
      });
      const l2b = ctx.gen(2, rng => {
        // Sparse 8- or 9-digit number (4 non-zero digits) for crisp expanded form
        const places = rng.shuffle([8, 7, 6, 5, 4, 3, 2, 1, 0]).slice(0, 4);
        if (!places.includes(8) && !places.includes(7)) places[0] = rng.pick([7, 8]);
        let n = 0;
        for (const p of places) n += rng.int(1, 9) * Math.pow(10, p);
        return { id: `1c_l2b_${n}`, n, exp: expandedForm(n) };
      });
      const l3 = ctx.gen(6, (rng, idx) => {
        if (idx < 3) {
          const d = rng.int(2, 9);
          const pLow = rng.int(1, 4);
          const multPow = rng.pick([1, 2, 3]);
          const pHigh = Math.min(8, pLow + multPow);
          const actualPow = pHigh - pLow;
          const mult = Math.pow(10, actualPow);
          // Build a 9-digit number with d at pHigh and pLow, other digits != d
          const digits = Array.from({ length: 9 }, () => {
            let x = rng.int(1, 9);
            while (x === d) x = rng.int(1, 9);
            return x;
          });
          digits[8 - pHigh] = d;
          digits[8 - pLow] = d;
          const n = parseInt(digits.join(""), 10);
          return {
            id: `1c_l3m_${n}_${d}`,
            kind: "mult",
            prompt: `In <b>${fmtNum(n)}</b>, the value of the <b>${d}</b> in the <i>${WHOLE_PLACES[pHigh]}</i> place is how many times the value of the <b>${d}</b> in the <i>${WHOLE_PLACES[pLow]}</i> place?`,
            ans: fmtNum(mult)
          };
        }
        const d = rng.int(2, 9);
        const pos = rng.int(5, 8);
        const val = d * Math.pow(10, pos);
        const makeNum = targetPos => {
          const arr = Array.from({ length: 9 }, () => {
            let x = rng.int(1, 9);
            while (x === d) x = rng.int(1, 9);
            return x;
          });
          arr[8 - targetPos] = d;
          return fmtNum(parseInt(arr.join(""), 10));
        };
        const wrongPos = rng.shuffle([2, 3, 4, 5, 6, 7, 8].filter(p => p !== pos)).slice(0, 3);
        const corr = makeNum(pos);
        const opts = rng.shuffle([corr, ...wrongPos.map(makeNum)]);
        return {
          id: `1c_l3c_${d}_${pos}_${corr}`,
          kind: "choice",
          prompt: `Which number has a <b>${d}</b> with a value of <b>${fmtNum(val)}</b>?`,
          opts,
          ansIdx: opts.indexOf(corr),
          ans: corr
        };
      });

      l1.forEach((p, i) => ctx.rec(1, i + 1, `Place & value of underlined digit in ${p.u.plain}`, `${p.u.place}; ${p.u.valFmt}`));
      l2a.forEach((p, i) => ctx.rec(2, i + 1, `Place & value of underlined digit in ${p.u.plain}`, `${p.u.place}; ${p.u.valFmt}`));
      l2b.forEach((p, i) => ctx.rec(2, i + 5, `Write ${fmtNum(p.n)} in expanded form`, p.exp));
      l3.forEach((p, i) => ctx.rec(3, i + 1, p.prompt.replace(/<[^>]+>/g, ""), p.ans));

      const s1 = sh(ctx, 1, "Place and Value of Digits", "Up to Millions",
        "For each number, write the <b>place name</b> and the <b>value</b> of the underlined digit.",
        k => grid(l1.map((p, i) => qcell(i + 1, `<span class="big-eq">${p.u.html}</span>`,
          `<div class="qrow">Place: ${inp(k, p.u.place, { w: "140px" })}</div>` +
          `<div class="qrow">Value: ${inp(k, p.u.valFmt, { w: "130px" })}</div>`
        )), 2),
        `In 4,<u>6</u>25,190: Place = <b>hundred thousands</b>, Value = <b>600,000</b>`
      );
      const s2 = sh(ctx, 2, "9-Digit Place Value & Expanded Form", "Hundred Millions",
        "Find the place and value of the underlined digit in 1–4. Write 5–6 in expanded form.",
        k => `<div class="box">` +
          grid(l2a.map((p, i) => qcell(i + 1, `<span class="big-eq" style="font-size:14.5pt">${p.u.html}</span>`,
            `<div class="qrow">Place: ${inp(k, p.u.place, { w: "145px" })}</div>` +
            `<div class="qrow">Value: ${inp(k, p.u.valFmt, { w: "140px" })}</div>`
          )), 2) +
          `<div class="part">Part B <span class="pd">Write each number in expanded form</span></div>` +
          vlist(l2b.map((p, i) =>
            `<div class="qhead"><span class="qn">${i + 5})</span><b>${fmtNum(p.n)}</b> = ${inp(k, p.exp, { w: "74%", ph: "e.g. 500,000,000 + ..." })}</div>`
          )) + `</div>`,
        `40,500,080 = <b>40,000,000 + 500,000 + 80</b>`
      );
      const s3 = sh(ctx, 3, "Base-10 Relationships in 9-Digit Numbers", "Place-Value Reasoning",
        "Use the 10-to-1 base-10 place-value system to answer each question.",
        k => grid(l3.map((p, i) => qcell(i + 1, `<span style="font-size:10.8pt">${p.prompt}</span>`,
          p.kind === "mult"
            ? `<div class="qrow">${inp(k, p.ans, { w: "100px" })} times greater</div>`
            : choice(k, p.opts, p.ansIdx)
        )), 2),
        `Moving 1 place left multiplies value by <b>10</b>; 2 places left multiplies by <b>100</b>.`
      );
      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // =========================================================================
  // 4.NS.1 — Parent Overview: 9-digit whole numbers
  // =========================================================================
  register({
    code: "4.NS.1",
    strand: "NS",
    title: "9-Digit Whole Numbers Review",
    parent: ["4.NS.1.a", "4.NS.1.b", "4.NS.1.c"],
    levels: ["Foundational (Up to Millions)", "Grade-Level (9-Digit Mastery)", "Application & Problem Solving"],
    build(ctx) {
      const l1 = ctx.gen(1, rng => {
        const n1 = randWithZero(rng, 6);
        const n2 = randWithZero(rng, 6);
        const n3 = randNDigits(rng, 7);
        const u3 = underlineWhole(n3, rng.int(3, 6));
        if (u3.digit === 0) return null;
        const n4 = randNDigits(rng, 6);
        const u4 = underlineWhole(n4, rng.int(2, 5));
        if (u4.digit === 0) return null;
        return { id: `1_l1_${n1}_${n2}_${n3}`, n1, n2, u3, u4 };
      })[0];

      const l2 = ctx.gen(1, rng => {
        const n1 = randWithZero(rng, 9);
        const n2 = randWithZero(rng, 8);
        const n3 = randWithZero(rng, 9);
        const u3 = underlineWhole(n3, rng.int(5, 8));
        if (u3.digit === 0) return null;
        const p4 = rng.shuffle([8, 7, 6, 5, 4, 3, 2, 1]).slice(0, 4);
        if (!p4.includes(8)) p4[0] = 8;
        let n4 = 0; for (const p of p4) n4 += rng.int(1, 9) * Math.pow(10, p);
        return { id: `1_l2_${n1}_${n2}_${n3}_${n4}`, n1, n2, u3, n4, exp4: expandedForm(n4) };
      })[0];

      const l3 = ctx.gen(1, rng => {
        const cities = rng.shuffle(["Metro North", "Bayview Region", "Piedmont Valley", "Tidewater Coast"]);
        const pops = [
          randWithZero(rng, 8),
          randWithZero(rng, 9),
          randWithZero(rng, 8),
          randWithZero(rng, 9)
        ];
        const u = underlineWhole(pops[1], rng.int(6, 8));
        if (u.digit === 0) return null;
        const d = rng.int(2, 8);
        const nRiddle = d * 1e8 + rng.int(1, 9) * 1e6 + rng.int(1, 9) * 1e4 + rng.int(1, 9) * 100 + rng.int(1, 9);
        const clues = `${d} in hundred millions, ${Math.floor((nRiddle % 1e7) / 1e6)} in millions, ${Math.floor((nRiddle % 1e5) / 1e4)} in ten thousands, ${Math.floor((nRiddle % 1e3) / 100)} in hundreds, ${nRiddle % 10} in ones, and 0 in all other places`;
        return { id: `1_l3_${pops[0]}_${pops[1]}_${nRiddle}`, cities, pops, u, nRiddle, clues };
      })[0];

      ctx.rec(1, 1, `Write ${fmtNum(l1.n1)} in word form.`, wordNum(l1.n1));
      ctx.rec(1, 2, `Write "${wordNum(l1.n2)}" in standard form.`, fmtNum(l1.n2));
      ctx.rec(1, 3, `Place & value of underlined digit in ${l1.u3.plain}`, `${l1.u3.place}; ${l1.u3.valFmt}`);
      ctx.rec(1, 4, `Place & value of underlined digit in ${l1.u4.plain}`, `${l1.u4.place}; ${l1.u4.valFmt}`);

      ctx.rec(2, 1, `Write ${fmtNum(l2.n1)} in word form.`, wordNum(l2.n1));
      ctx.rec(2, 2, `Write "${wordNum(l2.n2)}" in standard form.`, fmtNum(l2.n2));
      ctx.rec(2, 3, `Place & value of underlined digit in ${l2.u3.plain}`, `${l2.u3.place}; ${l2.u3.valFmt}`);
      ctx.rec(2, 4, `Write standard form of ${l2.exp4}`, fmtNum(l2.n4));

      ctx.rec(3, 1, `Write ${l3.cities[0]} (${fmtNum(l3.pops[0])}) in word form.`, wordNum(l3.pops[0]));
      ctx.rec(3, 2, `Place & value of underlined digit in ${l3.u.plain}`, `${l3.u.place}; ${l3.u.valFmt}`);
      ctx.rec(3, 3, `Write "${wordNum(l3.pops[2])}" in standard form.`, fmtNum(l3.pops[2]));
      ctx.rec(3, 4, `Build 9-digit number from clues: ${l3.clues}`, fmtNum(l3.nRiddle));

      const s1 = sh(ctx, 1, "Place Value & Number Forms", "Review: Up to Millions",
        "Convert between standard and word form, then identify the place and value of each underlined digit.",
        k => vlist([
          `<div class="qhead"><span class="qn">1)</span><span>Write <b>${fmtNum(l1.n1)}</b> in word form:</span></div>` +
            `<div class="qrow" style="width:100%">${inp(k, wordNum(l1.n1), { w: "98%" })}</div>`,
          `<div class="qhead"><span class="qn">2)</span><span>Write <i>${wordNum(l1.n2)}</i> in standard form:</span></div>` +
            `<div class="qrow">${inp(k, fmtNum(l1.n2), { w: "160px" })}</div>`,
          `<div class="qhead"><span class="qn">3)</span><span>In <b style="font-size:14pt">${l1.u3.html}</b>, find the place and value of the underlined digit:</span></div>` +
            `<div class="qrow">Place: ${inp(k, l1.u3.place, { w: "150px" })} &nbsp; Value: ${inp(k, l1.u3.valFmt, { w: "140px" })}</div>`,
          `<div class="qhead"><span class="qn">4)</span><span>In <b style="font-size:14pt">${l1.u4.html}</b>, find the place and value of the underlined digit:</span></div>` +
            `<div class="qrow">Place: ${inp(k, l1.u4.place, { w: "150px" })} &nbsp; Value: ${inp(k, l1.u4.valFmt, { w: "140px" })}</div>`
        ]),
        `4,<u>7</u>02,150 → Place: <b>hundred thousands</b>, Value: <b>700,000</b>`
      );

      const s2 = sh(ctx, 2, "9-Digit Whole Numbers Mastery", "Standard, Word, Place & Expanded",
        "Complete all four place-value tasks for numbers up to the hundred millions place.",
        k => vlist([
          `<div class="qhead"><span class="qn">1)</span><span>Write <b>${fmtNum(l2.n1)}</b> in word form:</span></div>` +
            `<div class="qrow" style="width:100%">${inp(k, wordNum(l2.n1), { w: "98%" })}</div>`,
          `<div class="qhead"><span class="qn">2)</span><span>Write <i>${wordNum(l2.n2)}</i> in standard form:</span></div>` +
            `<div class="qrow">${inp(k, fmtNum(l2.n2), { w: "180px" })}</div>`,
          `<div class="qhead"><span class="qn">3)</span><span>In <b style="font-size:14pt">${l2.u3.html}</b>, state the place and value of the underlined digit:</span></div>` +
            `<div class="qrow">Place: ${inp(k, l2.u3.place, { w: "155px" })} &nbsp; Value: ${inp(k, l2.u3.valFmt, { w: "155px" })}</div>`,
          `<div class="qhead"><span class="qn">4)</span><span>Write the standard form of <b>${l2.exp4}</b>:</span></div>` +
            `<div class="qrow">${inp(k, fmtNum(l2.n4), { w: "180px" })}</div>`
        ]),
        `300,000,000 + 50,000 + 8 = <b>300,050,008</b>`
      );

      const s3 = sh(ctx, 3, "9-Digit Place Value Applications", "Regional Data & Number Riddles",
        "Use the regional annual transit ridership table and clues to answer each question.",
        k => `<div class="box">` +
          `<table class="dtab" style="width:100%"><tr><th>Region</th><th>${l3.cities[0]}</th><th>${l3.cities[1]}</th><th>${l3.cities[2]}</th></tr>` +
          `<tr><td><b>Annual Riders</b></td><td>${fmtNum(l3.pops[0])}</td><td>${l3.u.html}</td><td><i>(see #3)</i></td></tr></table>` +
          vlist([
            `<div class="qhead"><span class="qn">1)</span><span>Write ${l3.cities[0]}'s ridership (<b>${fmtNum(l3.pops[0])}</b>) in word form:</span></div>` +
              `<div class="qrow" style="width:100%">${inp(k, wordNum(l3.pops[0]), { w: "98%" })}</div>`,
            `<div class="qhead"><span class="qn">2)</span><span>In ${l3.cities[1]}'s ridership (<b>${l3.u.html}</b>), find the underlined digit's place and value:</span></div>` +
              `<div class="qrow">Place: ${inp(k, l3.u.place, { w: "155px" })} &nbsp; Value: ${inp(k, l3.u.valFmt, { w: "155px" })}</div>`,
            `<div class="qhead"><span class="qn">3)</span><span>${l3.cities[2]} recorded <i>${wordNum(l3.pops[2])}</i> riders. Write in standard form: ${inp(k, fmtNum(l3.pops[2]), { w: "165px" })}</span></div>`,
            `<div class="qhead"><span class="qn">4)</span><span><b>Number Riddle:</b> Build the 9-digit number with ${l3.clues}: ${inp(k, fmtNum(l3.nRiddle), { w: "170px" })}</span></div>`
          ]) + `</div>`,
        `Line up each period: <b>hundred millions · ten millions · millions</b>.`
      );
      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // =========================================================================
  // 4.NS.2.a — Compare two whole numbers up to 7 digits (>, <, =, ≠)
  // =========================================================================
  register({
    code: "4.NS.2.a",
    strand: "NS",
    title: "Comparing Whole Numbers (Up to 7 Digits)",
    levels: ["5- & 6-Digit Comparisons", "7-Digit Symbols (>, <, =, ≠)", "Missing Digits & Reasoning"],
    build(ctx) {
      function makeClosePair(rng, dig, allowEq = false) {
        const a = randNDigits(rng, dig);
        if (allowEq && rng.int(0, 4) === 0) return [a, a];
        const s = String(a).split("");
        const p = rng.int(1, Math.min(3, dig - 1));
        let nd = rng.int(0, 9);
        while (nd === +s[p]) nd = rng.int(0, 9);
        s[p] = String(nd);
        const b = parseInt(s.join(""), 10);
        return [a, b];
      }

      const l1 = ctx.gen(8, (rng, i) => {
        const dig = rng.pick([5, 6]);
        const [a, b] = makeClosePair(rng, dig, i === 3 || i === 6);
        return { id: `2a_l1_${a}_${b}`, a, b, sym: cmpSym(a, b) };
      });
      const l2 = ctx.gen(8, (rng, i) => {
        const dig = rng.pick([6, 7, 7]);
        const [a, b] = makeClosePair(rng, dig, i === 5 || i === 7);
        const isNeq = i >= 6;
        const sym = isNeq ? (a === b ? "=" : "≠") : cmpSym(a, b);
        const ops = isNeq ? "=,≠" : "<,=,>";
        return { id: `2a_l2_${a}_${b}_${isNeq}`, a, b, sym, ops, isNeq };
      });
      const l3 = ctx.gen(6, (rng, i) => {
        if (i < 4) {
          // Missing digit inequality: e.g., 4,3_8,210 > 4,368,210 (choose a valid digit or largest/smallest digit)
          const d0 = rng.int(1, 8), d1 = rng.int(0, 9), d2 = rng.int(1, 7), rest = rng.int(1000, 9999);
          const wantGt = i % 2 === 0;
          const b = d0 * 1e6 + d1 * 1e5 + d2 * 1e4 + rest;
          const ansDigit = wantGt ? d2 + 1 : d2 - 1;
          const masked = `${d0},${d1}□${Math.floor(rest / 1000)},${String(rest % 1000).padStart(3, "0")}`;
          const prompt = wantGt
            ? `What is the <b>smallest</b> digit for □ that makes <b>${masked} &gt; ${fmtNum(b)}</b> true?`
            : `What is the <b>largest</b> digit for □ that makes <b>${masked} &lt; ${fmtNum(b)}</b> true?`;
          const plainPrompt = wantGt
            ? `What is the smallest digit for □ that makes ${masked} > ${fmtNum(b)} true?`
            : `What is the largest digit for □ that makes ${masked} < ${fmtNum(b)} true?`;
          return { id: `2a_l3d_${b}_${wantGt}`, kind: "inp", prompt, plainPrompt, ans: String(ansDigit) };
        }
        const [n1, n2] = pickNames(rng, 2);
        const [a, b] = makeClosePair(rng, 7, false);
        const topic = rng.pick(["game points", "steps this year", "views on a channel", "miles flown"]);
        const sym = cmpSym(a, b);
        return {
          id: `2a_l3w_${a}_${b}`,
          kind: "word",
          prompt: `${n1} has <b>${fmtNum(a)}</b> ${topic} and ${n2} has <b>${fmtNum(b)}</b> ${topic}. Compare ${n1} to ${n2}:`,
          plainPrompt: `${n1} has ${fmtNum(a)} ${topic} and ${n2} has ${fmtNum(b)} ${topic}. Compare ${n1} to ${n2}:`,
          a, b, sym
        };
      });

      l1.forEach((p, i) => ctx.rec(1, i + 1, `${fmtNum(p.a)} ___ ${fmtNum(p.b)}`, p.sym));
      l2.forEach((p, i) => ctx.rec(2, i + 1, `${fmtNum(p.a)} ___ ${fmtNum(p.b)} (${p.ops})`, p.sym));
      l3.forEach((p, i) => ctx.rec(3, i + 1, p.plainPrompt, p.kind === "inp" ? p.ans : p.sym));

      const s1 = sh(ctx, 1, "Compare 5- and 6-Digit Numbers", "Using <, =, and >",
        "Click each circle to choose <b>&lt;</b>, <b>=</b>, or <b>&gt;</b> to compare the two numbers.",
        k => grid(l1.map((p, i) => qcell(i + 1, "",
          `<div class="qrow" style="font-size:13.5pt;font-weight:700">${fmtNum(p.a)} ${cmp(k, p.sym)} ${fmtNum(p.b)}</div>`, true
        )), 2),
        `<b>458,210</b> <span class="cmp-circ key">&lt;</span> <b>468,210</b> (compare ten thousands: 5 &lt; 6)`
      );
      const s2 = sh(ctx, 2, "Compare 7-Digit Whole Numbers", "Using <, >, =, and ≠",
        "Click each circle to compare. Use <b>&lt;, =, &gt;</b> for 1–6 and <b>=, ≠</b> for 7–8.",
        k => grid(l2.map((p, i) => qcell(i + 1, p.isNeq ? `<span class="small">Equal or Not Equal (= / ≠)</span>` : "",
          `<div class="qrow" style="font-size:13pt;font-weight:700">${fmtNum(p.a)} ${cmp(k, p.sym, p.ops)} ${fmtNum(p.b)}</div>`, true
        )), 2),
        `<b>2,405,190</b> <span class="cmp-circ key">≠</span> <b>2,450,190</b>`
      );
      const s3 = sh(ctx, 3, "Comparison Reasoning & Missing Digits", "7-Digit Problem Solving",
        "Find the missing digit to make each inequality true in 1–4, then compare the real-world data in 5–6.",
        k => grid(l3.map((p, i) => qcell(i + 1, `<span style="font-size:10.8pt">${p.prompt}</span>`,
          p.kind === "inp"
            ? `<div class="qrow">Digit □ = ${inp(k, p.ans, { w: "64px" })}</div>`
            : `<div class="qrow" style="font-size:12.5pt;font-weight:700">${fmtNum(p.a)} ${cmp(k, p.sym)} ${fmtNum(p.b)}</div>`
        )), 2),
        `For 5,3□2,000 &gt; 5,342,000, the smallest digit for □ is <b>5</b>.`
      );
      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // =========================================================================
  // 4.NS.2.b — Order up to four whole numbers (up to 7 digits)
  // =========================================================================
  register({
    code: "4.NS.2.b",
    strand: "NS",
    title: "Ordering Whole Numbers (Up to 7 Digits)",
    levels: ["Order 3 Numbers (5–6 Digits)", "Order 4 Numbers (Up to 7 Digits)", "Contextual 7-Digit Ordering"],
    build(ctx) {
      function makeCloseSet(rng, count, dig) {
        const prefix = rng.int(1, 9) * Math.pow(10, dig - 1) + rng.int(0, 9) * Math.pow(10, dig - 2);
        const set = new Set();
        while (set.size < count) {
          const tail = rng.int(100, Math.pow(10, dig - 2) - 1);
          set.add(prefix + tail);
        }
        return [...set];
      }

      const l1 = ctx.gen(5, rng => {
        const nums = makeCloseSet(rng, 3, rng.pick([5, 6]));
        const sorted = [...nums].sort((a, b) => a - b).map(fmtNum);
        const items = ensureShuffled(rng, sorted);
        return { id: `2b_l1_${sorted.join("_")}`, items, sorted, dir: "Least → Greatest" };
      });
      const l2 = ctx.gen(5, (rng, i) => {
        const nums = makeCloseSet(rng, 4, rng.pick([6, 7, 7]));
        const desc = i >= 3;
        const sorted = [...nums].sort((a, b) => desc ? b - a : a - b).map(fmtNum);
        const items = ensureShuffled(rng, sorted);
        return { id: `2b_l2_${sorted.join("_")}_${desc}`, items, sorted, dir: desc ? "Greatest → Least" : "Least → Greatest" };
      });
      const themes = [
        { title: "National Park Visitors", unit: "visitors" },
        { title: "Stadium Annual Attendance", unit: "fans" },
        { title: "State Library Downloads", unit: "e-books" },
        { title: "City Recycling Totals", unit: "bottles" },
        { title: "Space Probe Distances", unit: "miles" }
      ];
      const l3 = ctx.gen(4, (rng, i) => {
        const th = themes[i % themes.length];
        const nums = makeCloseSet(rng, 4, 7);
        const desc = i % 2 === 1;
        const sorted = [...nums].sort((a, b) => desc ? b - a : a - b).map(fmtNum);
        const items = ensureShuffled(rng, sorted);
        return { id: `2b_l3_${sorted.join("_")}`, th, items, sorted, dir: desc ? "Greatest → Least" : "Least → Greatest" };
      });

      l1.forEach((p, i) => ctx.rec(1, i + 1, `Order ${p.dir}: ${p.items.join(", ")}`, p.sorted.join(", ")));
      l2.forEach((p, i) => ctx.rec(2, i + 1, `Order ${p.dir}: ${p.items.join(", ")}`, p.sorted.join(", ")));
      l3.forEach((p, i) => ctx.rec(3, i + 1, `${p.th.title} — Order ${p.dir}: ${p.items.join(", ")}`, p.sorted.join(", ")));

      const s1 = sh(ctx, 1, "Ordering 3 Whole Numbers", "Least to Greatest",
        "Drag or click the number tiles into the slots from <b>Least to Greatest</b>.",
        k => vlist(l1.map((p, i) =>
          `<div class="qhead"><span class="qn">${i + 1})</span><span>Order from least to greatest:</span></div>` +
          ord(k, p.items, p.sorted, p.dir)
        )),
        `241,800 → 245,100 → 249,050`
      );
      const s2 = sh(ctx, 2, "Ordering 4 Multi-Digit Numbers", "Up to 7 Digits",
        "Watch the direction! Drag or click the 4 tiles into the slots from <b>Least → Greatest</b> (1–3) or <b>Greatest → Least</b> (4–5).",
        k => vlist(l2.map((p, i) =>
          `<div class="qhead"><span class="qn">${i + 1})</span><span>Order <b>${p.dir}</b>:</span></div>` +
          ord(k, p.items, p.sorted, p.dir)
        )),
        `Line up digits by place value from left to right before ordering.`
      );
      const s3 = sh(ctx, 3, "Ordering 7-Digit Real-World Data", "Greatest & Least Contexts",
        "Order each set of real-world 7-digit measurements carefully in the requested direction.",
        k => vlist(l3.map((p, i) =>
          `<div class="qhead"><span class="qn">${i + 1})</span><span><b>${p.th.title}</b> (${p.th.unit}) — Order <b>${p.dir}</b>:</span></div>` +
          ord(k, p.items, p.sorted, p.dir)
        )),
        `Always check the millions place first, then hundred thousands, then ten thousands.`
      );
      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // =========================================================================
  // 4.NS.2 — Parent Overview: Compare & order up to 7 digits
  // =========================================================================
  register({
    code: "4.NS.2",
    strand: "NS",
    title: "Compare & Order Whole Numbers (7-Digit)",
    parent: ["4.NS.2.a", "4.NS.2.b"],
    levels: ["Foundational (5–6 Digits)", "Grade-Level (7 Digits)", "Applied Data Comparison"],
    build(ctx) {
      function mkClose(rng, dig, count) {
        const pre = rng.int(1, 9) * Math.pow(10, dig - 1) + rng.int(0, 9) * Math.pow(10, dig - 2);
        const s = new Set();
        while (s.size < count) s.add(pre + rng.int(100, Math.pow(10, dig - 2) - 1));
        return [...s];
      }
      const l1c = ctx.gen(4, (rng, i) => {
        const [a, b] = mkClose(rng, 6, 2);
        const eq = i === 3;
        const bb = eq ? a : b;
        return { id: `2_l1c_${a}_${bb}`, a, b: bb, sym: cmpSym(a, bb) };
      });
      const l1o = ctx.gen(2, rng => {
        const arr = mkClose(rng, 6, 3);
        const sorted = [...arr].sort((a, b) => a - b).map(fmtNum);
        return { id: `2_l1o_${sorted.join("_")}`, items: ensureShuffled(rng, sorted), sorted };
      });
      const l2c = ctx.gen(4, (rng, i) => {
        const [a, b] = mkClose(rng, 7, 2);
        const isNeq = i === 3;
        return { id: `2_l2c_${a}_${b}_${isNeq}`, a, b, sym: isNeq ? "≠" : cmpSym(a, b), ops: isNeq ? "=,≠" : "<,=,>" };
      });
      const l2o = ctx.gen(2, (rng, i) => {
        const arr = mkClose(rng, 7, 4);
        const desc = i === 1;
        const sorted = [...arr].sort((a, b) => desc ? b - a : a - b).map(fmtNum);
        return { id: `2_l2o_${sorted.join("_")}_${desc}`, items: ensureShuffled(rng, sorted), sorted, dir: desc ? "Greatest → Least" : "Least → Greatest" };
      });
      const l3 = ctx.gen(1, rng => {
        const towns = rng.shuffle(["Oakridge", "Riverton", "Cedarburg", "Pinecrest"]);
        const arr = mkClose(rng, 7, 4);
        const sortedDesc = [...arr].sort((a, b) => b - a).map(fmtNum);
        const items = ensureShuffled(rng, sortedDesc);
        const pairs = [[arr[0], arr[1]], [arr[2], arr[3]]];
        const minIdx = arr.indexOf(Math.min(...arr));
        return { id: `2_l3_${arr.join("_")}`, towns, arr, sortedDesc, items, pairs, minTown: towns[minIdx], minIdx };
      })[0];

      l1c.forEach((p, i) => ctx.rec(1, i + 1, `${fmtNum(p.a)} ___ ${fmtNum(p.b)}`, p.sym));
      l1o.forEach((p, i) => ctx.rec(1, i + 5, `Order Least→Greatest: ${p.items.join(", ")}`, p.sorted.join(", ")));
      l2c.forEach((p, i) => ctx.rec(2, i + 1, `${fmtNum(p.a)} ___ ${fmtNum(p.b)} (${p.ops})`, p.sym));
      l2o.forEach((p, i) => ctx.rec(2, i + 5, `Order ${p.dir}: ${p.items.join(", ")}`, p.sorted.join(", ")));
      ctx.rec(3, 1, `Compare ${l3.towns[0]} (${fmtNum(l3.arr[0])}) vs ${l3.towns[1]} (${fmtNum(l3.arr[1])})`, cmpSym(l3.arr[0], l3.arr[1]));
      ctx.rec(3, 2, `Compare ${l3.towns[2]} (${fmtNum(l3.arr[2])}) vs ${l3.towns[3]} (${fmtNum(l3.arr[3])})`, cmpSym(l3.arr[2], l3.arr[3]));
      ctx.rec(3, 3, `Order all 4 budgets Greatest→Least`, l3.sortedDesc.join(", "));
      ctx.rec(3, 4, `Which district had the lowest total?`, l3.minTown);

      const s1 = sh(ctx, 1, "Compare & Order Whole Numbers", "Review: 6-Digit Numbers",
        "Compare each pair in Part A, then drag or click to order the sets in Part B.",
        k => `<div class="box">` +
          `<div class="part">Part A <span class="pd">Click each circle to choose &lt;, =, or &gt;</span></div>` +
          grid(l1c.map((p, i) => qcell(i + 1, "",
            `<div class="qrow" style="font-size:13pt;font-weight:700">${fmtNum(p.a)} ${cmp(k, p.sym)} ${fmtNum(p.b)}</div>`, true
          )), 2) +
          `<div class="part">Part B <span class="pd">Order each set from Least to Greatest</span></div>` +
          vlist(l1o.map((p, i) =>
            `<div class="qhead"><span class="qn">${i + 5})</span><span>Least → Greatest:</span></div>` + ord(k, p.items, p.sorted)
          )) + `</div>`,
        `Compare place by place from left to right.`
      );
      const s2 = sh(ctx, 2, "Compare & Order 7-Digit Numbers", "Symbols (<, >, =, ≠) & Ordering",
        "Compare each 7-digit pair in Part A, then order each set of 4 numbers in Part B.",
        k => `<div class="box">` +
          `<div class="part">Part A <span class="pd">Choose &lt;, =, &gt; (1–3) or =, ≠ (4)</span></div>` +
          grid(l2c.map((p, i) => qcell(i + 1, "",
            `<div class="qrow" style="font-size:12.5pt;font-weight:700">${fmtNum(p.a)} ${cmp(k, p.sym, p.ops)} ${fmtNum(p.b)}</div>`, true
          )), 2) +
          `<div class="part">Part B <span class="pd">Order the 4 numbers in the direction shown</span></div>` +
          vlist(l2o.map((p, i) =>
            `<div class="qhead"><span class="qn">${i + 5})</span><span>Order <b>${p.dir}</b>:</span></div>` + ord(k, p.items, p.sorted, p.dir)
          )) + `</div>`,
        `3,412,000 ≠ 3,421,000 because 1 ten thousand &lt; 2 ten thousands.`
      );
      const s3 = sh(ctx, 3, "7-Digit Data Comparison & Ordering", "Applied Problem Solving",
        "Use the four county library book-count totals to compare and order the data.",
        k => `<div class="box">` +
          `<table class="dtab" style="width:100%"><tr>${l3.towns.map(t => `<th>${t}</th>`).join("")}</tr>` +
          `<tr>${l3.arr.map(v => `<td><b>${fmtNum(v)}</b></td>`).join("")}</tr></table>` +
          vlist([
            `<div class="qhead"><span class="qn">1)</span><span>Compare ${l3.towns[0]} and ${l3.towns[1]}: &nbsp; <b>${fmtNum(l3.arr[0])}</b> ${cmp(k, cmpSym(l3.arr[0], l3.arr[1]))} <b>${fmtNum(l3.arr[1])}</b></span></div>`,
            `<div class="qhead"><span class="qn">2)</span><span>Compare ${l3.towns[2]} and ${l3.towns[3]}: &nbsp; <b>${fmtNum(l3.arr[2])}</b> ${cmp(k, cmpSym(l3.arr[2], l3.arr[3]))} <b>${fmtNum(l3.arr[3])}</b></span></div>`,
            `<div class="qhead"><span class="qn">3)</span><span>Order all four totals from <b>Greatest → Least</b>:</span></div>` + ord(k, l3.items, l3.sortedDesc, "Greatest → Least"),
            `<div class="qhead"><span class="qn">4)</span><span>Which county has the <b>fewest</b> books?</span></div>` + choice(k, l3.towns, l3.minIdx)
          ]) + `</div>`,
        `Read every digit carefully when numbers share the same millions digit.`
      );
      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // =========================================================================
  // 4.NS.3.a — Compare and order fractions/mixed numbers with like denominators
  // =========================================================================
  register({
    code: "4.NS.3.a",
    strand: "NS",
    title: "Like-Denominator Fractions & Mixed Numbers",
    levels: ["Visual Like-Denominator Compare", "Compare & Order Like Denominators", "Mixed & Improper Like-Denominator Order"],
    build(ctx) {
      const l1 = ctx.gen(6, rng => {
        const d = rng.pick([4, 5, 6, 8, 10, 12]);
        const n1 = rng.int(1, d - 1), n2 = rng.int(1, d - 1);
        return { id: `3a_l1_${n1}_${n2}_${d}`, n1, n2, d, sym: cmpSym(n1, n2) };
      });
      const l2c = ctx.gen(4, rng => {
        const d = rng.pick(DENS_ALL);
        const w1 = rng.int(1, 3), n1 = rng.int(1, d - 1);
        const w2 = rng.pick([w1, w1 + rng.pick([-1, 1])]);
        const safeW2 = Math.max(1, w2);
        const n2 = rng.int(1, d - 1);
        const v1 = w1 * d + n1, v2 = safeW2 * d + n2;
        return { id: `3a_l2c_${w1}_${n1}_${safeW2}_${n2}_${d}`, w1, n1, w2: safeW2, n2, d, sym: cmpSym(v1, v2) };
      });
      const l2o = ctx.gen(2, (rng, idx) => {
        const d = rng.pick([5, 6, 8, 10, 12]);
        const nums = rng.shuffle(range(1, d + 4)).slice(0, 4);
        const desc = idx === 1;
        const sortedNums = [...nums].sort((a, b) => desc ? b - a : a - b);
        const fmt = n => n > d ? mixedTxt(Math.floor(n / d), n % d, d) : fracTxt(n, d);
        if (nums.some(n => n === d)) return null;
        const sorted = sortedNums.map(fmt);
        return { id: `3a_l2o_${d}_${sortedNums.join("_")}`, items: ensureShuffled(rng, sorted), sorted, dir: desc ? "Greatest → Least" : "Least → Greatest" };
      });
      const l3 = ctx.gen(4, (rng, idx) => {
        const d = rng.pick([4, 6, 8, 10, 12]);
        const vals = rng.shuffle(range(2, 2 * d + d - 1).filter(n => n % d !== 0)).slice(0, 4);
        const desc = idx % 2 === 1;
        const sortedVals = [...vals].sort((a, b) => desc ? b - a : a - b);
        // Mix improper & mixed representations!
        const mapDisp = new Map();
        vals.forEach((v, j) => {
          if (v > d && j % 2 === 0) mapDisp.set(v, `${Math.floor(v / d)} ${v % d}/${d}`);
          else mapDisp.set(v, `${v}/${d}`);
        });
        const sorted = sortedVals.map(v => mapDisp.get(v));
        const items = ensureShuffled(rng, sorted);
        const topic = rng.pick(["trail distances (mi)", "ribbon lengths (ft)", "juice pitchers (cups)", "wood planks (ft)"]);
        return { id: `3a_l3_${d}_${sortedVals.join("_")}`, items, sorted, dir: desc ? "Greatest → Least" : "Least → Greatest", topic };
      });

      l1.forEach((p, i) => ctx.rec(1, i + 1, `${p.n1}/${p.d} ___ ${p.n2}/${p.d}`, p.sym));
      l2c.forEach((p, i) => ctx.rec(2, i + 1, `${mixedTxt(p.w1, p.n1, p.d)} ___ ${mixedTxt(p.w2, p.n2, p.d)}`, p.sym));
      l2o.forEach((p, i) => ctx.rec(2, i + 5, `Order ${p.dir}: ${p.items.join(", ")}`, p.sorted.join(", ")));
      l3.forEach((p, i) => ctx.rec(3, i + 1, `Order ${p.topic} ${p.dir}: ${p.items.join(", ")}`, p.sorted.join(", ")));

      const s1 = sh(ctx, 1, "Compare Like-Denominator Fractions", "Visual Fraction Bars",
        "Use the shaded fraction bars to compare each pair. Click each circle to select <b>&lt;, =, or &gt;</b>.",
        k => grid(l1.map((p, i) => qcell(i + 1, "",
          `<div style="display:flex;flex-direction:column;align-items:center;gap:4px">` +
          fractionBarSvg(p.n1, p.d, { w: 175, h: 18 }) +
          fractionBarSvg(p.n2, p.d, { w: 175, h: 18, fill: "#bbf7d0" }) +
          `<div class="qrow" style="font-size:13pt;font-weight:700">${frac(p.n1, p.d)} ${cmp(k, p.sym)} ${frac(p.n2, p.d)}</div></div>`, true
        )), 2),
        `Same denominator → larger numerator is greater: ${frac(5, 8)} <span class="cmp-circ key">&gt;</span> ${frac(3, 8)}`
      );
      const s2 = sh(ctx, 2, "Like-Denominator Compare & Order", "Mixed Numbers & Fractions",
        "Compare each pair of mixed numbers in Part A, then drag or click to order the sets in Part B.",
        k => `<div class="box">` +
          `<div class="part">Part A <span class="pd">Click each circle to choose &lt;, =, or &gt;</span></div>` +
          grid(l2c.map((p, i) => qcell(i + 1, "",
            `<div class="qrow" style="font-size:13pt;font-weight:700">${mixed(p.w1, p.n1, p.d)} ${cmp(k, p.sym)} ${mixed(p.w2, p.n2, p.d)}</div>`, true
          )), 2) +
          `<div class="part">Part B <span class="pd">Order the four values</span></div>` +
          vlist(l2o.map((p, i) =>
            `<div class="qhead"><span class="qn">${i + 5})</span><span>Order <b>${p.dir}</b>:</span></div>` + ord(k, p.items, p.sorted, p.dir)
          )) + `</div>`,
        `Compare whole numbers first, then numerators when denominators match.`
      );
      const s3 = sh(ctx, 3, "Ordering Mixed & Improper Like Fractions", "Convert & Order",
        "Each set mixes improper fractions and mixed numbers with like denominators. Drag or click to order them.",
        k => vlist(l3.map((p, i) =>
          `<div class="qhead"><span class="qn">${i + 1})</span><span><b>${p.topic}</b> — Order <b>${p.dir}</b>:</span></div>` +
          ord(k, p.items, p.sorted, p.dir)
        )),
        `Hint: Convert mixed numbers to improper fractions (e.g., 1 3/8 = 11/8) to compare quickly!`
      );
      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // =========================================================================
  // 4.NS.3.b — Compare and order fractions with like numerators
  // =========================================================================
  register({
    code: "4.NS.3.b",
    strand: "NS",
    title: "Like-Numerator Fraction Reasoning",
    levels: ["Piece-Size Visual Models", "Compare & Order Like Numerators", "Contextual Like-Numerator Problems"],
    build(ctx) {
      const l1 = ctx.gen(6, rng => {
        const d1 = rng.pick([2, 3, 4, 5, 6, 8, 10, 12]);
        const d2 = rng.pick([2, 3, 4, 5, 6, 8, 10, 12].filter(x => x !== d1));
        const maxN = Math.min(d1, d2) - 1;
        const n = rng.int(1, Math.max(1, maxN));
        return { id: `3b_l1_${n}_${d1}_${d2}`, n, d1, d2, sym: cmpSym(n / d1, n / d2) };
      });
      const l2c = ctx.gen(4, rng => {
        const d1 = rng.pick(DENS_ALL);
        const d2 = rng.pick(DENS_ALL.filter(x => x !== d1));
        const n = rng.int(2, Math.min(d1, d2) - 1);
        if (n < 1) return null;
        return { id: `3b_l2c_${n}_${d1}_${d2}`, n, d1, d2, sym: cmpSym(n / d1, n / d2) };
      });
      const l2o = ctx.gen(2, (rng, idx) => {
        const n = rng.int(2, 4);
        const pool = DENS_ALL.filter(d => d > n);
        const ds = rng.shuffle(pool).slice(0, 4);
        const desc = idx === 1;
        // Larger denominator -> smaller fraction!
        const sortedDs = [...ds].sort((a, b) => desc ? a - b : b - a);
        const sorted = sortedDs.map(d => `${n}/${d}`);
        return { id: `3b_l2o_${n}_${sortedDs.join("_")}_${desc}`, items: ensureShuffled(rng, sorted), sorted, dir: desc ? "Greatest → Least" : "Least → Greatest" };
      });
      const l3w = ctx.gen(3, rng => {
        const [p1, p2] = pickNames(rng, 2);
        const d1 = rng.pick([3, 4, 5, 6, 8, 9, 10, 12]);
        const d2 = rng.pick([3, 4, 5, 6, 8, 9, 10, 12].filter(x => x !== d1));
        const n = rng.int(2, Math.min(d1, d2) - 1);
        if (n < 1) return null;
        const item = rng.pick(["a granola bar", "a sub sandwich", "a pan of brownies", "a pizza", "a ribbon"]);
        const winner = d1 < d2 ? p1 : p2;
        return { id: `3b_l3w_${n}_${d1}_${d2}`, p1, p2, n, d1, d2, item, opts: [p1, p2, "Same amount"], ansIdx: d1 < d2 ? 0 : 1, winner };
      });
      const l3o = ctx.gen(2, (rng, idx) => {
        const w = rng.int(1, 3);
        const n = rng.int(2, 4);
        const ds = rng.shuffle(DENS_ALL.filter(d => d > n)).slice(0, 4);
        const desc = idx === 1;
        const sortedDs = [...ds].sort((a, b) => desc ? a - b : b - a);
        const sorted = sortedDs.map(d => `${w} ${n}/${d}`);
        return { id: `3b_l3o_${w}_${n}_${sortedDs.join("_")}`, items: ensureShuffled(rng, sorted), sorted, dir: desc ? "Greatest → Least" : "Least → Greatest" };
      });

      l1.forEach((p, i) => ctx.rec(1, i + 1, `${p.n}/${p.d1} ___ ${p.n}/${p.d2}`, p.sym));
      l2c.forEach((p, i) => ctx.rec(2, i + 1, `${p.n}/${p.d1} ___ ${p.n}/${p.d2}`, p.sym));
      l2o.forEach((p, i) => ctx.rec(2, i + 5, `Order ${p.dir}: ${p.items.join(", ")}`, p.sorted.join(", ")));
      l3w.forEach((p, i) => ctx.rec(3, i + 1, `${p.p1} (${p.n}/${p.d1}) vs ${p.p2} (${p.n}/${p.d2}) of ${p.item}: who has more?`, p.winner));
      l3o.forEach((p, i) => ctx.rec(3, i + 4, `Order ${p.dir}: ${p.items.join(", ")}`, p.sorted.join(", ")));

      const s1 = sh(ctx, 1, "Compare Like-Numerator Fractions", "Reasoning About Piece Size",
        "Look at the size of each piece! Click each circle to choose <b>&lt;, =, or &gt;</b>.",
        k => grid(l1.map((p, i) => qcell(i + 1, "",
          `<div style="display:flex;flex-direction:column;align-items:center;gap:4px">` +
          fractionBarSvg(p.n, p.d1, { w: 175, h: 18 }) +
          fractionBarSvg(p.n, p.d2, { w: 175, h: 18, fill: "#fde68a" }) +
          `<div class="qrow" style="font-size:13pt;font-weight:700">${frac(p.n, p.d1)} ${cmp(k, p.sym)} ${frac(p.n, p.d2)}</div></div>`, true
        )), 2),
        `Fewer equal parts means <b>larger pieces</b>: ${frac(2, 5)} <span class="cmp-circ key">&gt;</span> ${frac(2, 8)}`
      );
      const s2 = sh(ctx, 2, "Like Numerators: Compare & Order", "Unlike Denominators (≤ 12)",
        "Use piece-size reasoning: when numerators match, a smaller denominator means a larger fraction.",
        k => `<div class="box">` +
          `<div class="part">Part A <span class="pd">Click each circle to choose &lt;, =, or &gt;</span></div>` +
          grid(l2c.map((p, i) => qcell(i + 1, "",
            `<div class="qrow" style="font-size:13.5pt;font-weight:700">${frac(p.n, p.d1)} ${cmp(k, p.sym)} ${frac(p.n, p.d2)}</div>`, true
          )), 2) +
          `<div class="part">Part B <span class="pd">Drag or click tiles to order each set</span></div>` +
          vlist(l2o.map((p, i) =>
            `<div class="qhead"><span class="qn">${i + 5})</span><span>Order <b>${p.dir}</b>:</span></div>` + ord(k, p.items, p.sorted, p.dir)
          )) + `</div>`,
        `${frac(3, 10)} &lt; ${frac(3, 8)} &lt; ${frac(3, 5)} &lt; ${frac(3, 4)}`
      );
      const s3 = sh(ctx, 3, "Like-Numerator Word Problems & Ordering", "Mixed Numbers & Stories",
        "Answer each word problem in 1–3, then order the mixed numbers with like numerators in 4–5.",
        k => vlist([
          ...l3w.map((p, i) =>
            `<div class="qhead"><span class="qn">${i + 1})</span><span>${p.p1} ate ${frac(p.n, p.d1)} of ${p.item} and ${p.p2} ate ${frac(p.n, p.d2)} of an identical one. Who ate more?</span></div>` +
            choice(k, p.opts, p.ansIdx)
          ),
          ...l3o.map((p, i) =>
            `<div class="qhead"><span class="qn">${i + 4})</span><span>Order <b>${p.dir}</b>:</span></div>` + ord(k, p.items, p.sorted, p.dir)
          )
        ]),
        `Same whole &amp; same numerator: smaller denominator = larger pieces!`
      );
      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // =========================================================================
  // 4.NS.3.c — Use benchmarks (0, 1/2, 1) to compare and order fractions
  // =========================================================================
  register({
    code: "4.NS.3.c",
    strand: "NS",
    title: "Using Benchmarks (0, 1/2, 1)",
    levels: ["Compare to Benchmark 1/2", "Compare Fractions Using Benchmarks", "Order 4 Fractions via Benchmarks"],
    build(ctx) {
      const l1 = ctx.gen(6, rng => {
        const d = rng.pick([3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
        const n = rng.int(1, d - 1);
        const rel = 2 * n < d ? 0 : 2 * n === d ? 1 : 2;
        return { id: `3c_l1_${n}_${d}`, n, d, rel, ans: ["Less than 1/2", "Equal to 1/2", "Greater than 1/2"][rel] };
      });
      const l2 = ctx.gen(6, rng => {
        // Choose two unlike-denominator fractions separated cleanly by 1/2 or 1
        const mode = rng.int(0, 2);
        let n1, d1, n2, d2;
        if (mode === 0) {
          // One < 1/2, one > 1/2
          d1 = rng.pick([3, 5, 6, 7, 8, 9, 10, 12]);
          d2 = rng.pick([3, 5, 6, 7, 8, 9, 10, 12].filter(x => x !== d1));
          const lt = range(1, Math.floor((d1 - 1) / 2));
          const gt = range(Math.floor(d2 / 2) + 1, d2 - 1);
          if (!lt.length || !gt.length) return null;
          n1 = rng.pick(lt); n2 = rng.pick(gt);
          if (rng.int(0, 1)) { [n1, d1, n2, d2] = [n2, d2, n1, d1]; }
        } else if (mode === 1) {
          // One = 1/2, one != 1/2
          d1 = rng.pick([2, 4, 6, 8, 10, 12]); n1 = d1 / 2;
          d2 = rng.pick([3, 5, 7, 8, 9, 10, 12].filter(x => x !== d1));
          n2 = rng.int(1, d2 - 1);
          if (rng.int(0, 1)) { [n1, d1, n2, d2] = [n2, d2, n1, d1]; }
        } else {
          // One < 1, one > 1
          d1 = rng.pick([3, 4, 5, 6, 8, 10, 12]); n1 = rng.int(Math.ceil(d1 / 2), d1 - 1);
          d2 = rng.pick([3, 4, 5, 6, 8, 10, 12].filter(x => x !== d1)); n2 = rng.int(d2 + 1, d2 + 3);
          if (rng.int(0, 1)) { [n1, d1, n2, d2] = [n2, d2, n1, d1]; }
        }
        return { id: `3c_l2_${n1}_${d1}_${n2}_${d2}`, n1, d1, n2, d2, sym: cmpSym(n1 / d1, n2 / d2) };
      });
      const l3 = ctx.gen(4, (rng, idx) => {
        // 4 fractions cleanly separated by benchmarks: near 0 (< 1/4), between 1/4 & 1/2, = 1/2 or > 1/2 (< 1), and > 1
        const b0 = rng.pick([[1, 8], [1, 10], [1, 12], [1, 6], [2, 12]]);
        const b1 = rng.pick([[2, 5], [3, 8], [4, 10], [5, 12], [1, 3]]);
        const b2 = rng.pick([[1, 2], [3, 6], [4, 8], [5, 10]]);
        const b3 = rng.pick([[3, 4], [5, 6], [7, 8], [4, 5], [9, 10], [11, 12]]);
        const b4 = rng.pick([[5, 4], [7, 6], [9, 8], [6, 5], [11, 10]]);
        const chosen = idx % 2 === 0 ? [b0, b1, b3, b4] : [b0, b2, b3, b4];
        const desc = idx >= 2;
        const sortedArr = [...chosen].sort((a, b) => desc ? (b[0] / b[1] - a[0] / a[1]) : (a[0] / a[1] - b[0] / b[1]));
        const sorted = sortedArr.map(f => `${f[0]}/${f[1]}`);
        return { id: `3c_l3_${sorted.join("_")}_${desc}`, items: ensureShuffled(rng, sorted), sorted, dir: desc ? "Greatest → Least" : "Least → Greatest" };
      });

      l1.forEach((p, i) => ctx.rec(1, i + 1, `Compare ${p.n}/${p.d} to 1/2`, p.ans));
      l2.forEach((p, i) => ctx.rec(2, i + 1, `${p.n1}/${p.d1} ___ ${p.n2}/${p.d2}`, p.sym));
      l3.forEach((p, i) => ctx.rec(3, i + 1, `Order ${p.dir}: ${p.items.join(", ")}`, p.sorted.join(", ")));

      const refLine = numberLineSvg({ min: 0, max: 1, step: 0.5, labelStep: 0.5, w: 190, h: 40, labels: { 0: "0", 1: "1/2", 2: "1" } });

      const s1 = sh(ctx, 1, "Benchmark Sorting: Less, Equal, or Greater Than 1/2", "Benchmarks 0, 1/2, 1",
        "Compare each fraction to the benchmark <b>1/2</b> by comparing the numerator to half of the denominator.",
        k => grid(l1.map((p, i) => qcell(i + 1, `<span class="big-eq">${frac(p.n, p.d)}</span>`,
          choice(k, ["Less than 1/2", "Equal to 1/2", "Greater than 1/2"], p.rel), true
        )), 2),
        `${refLine} Half of 8 is 4, so ${frac(3, 8)} is <b>Less than 1/2</b>.`
      );
      const s2 = sh(ctx, 2, "Compare Unlike Fractions Using Benchmarks", "Benchmarks 0, 1/2, 1",
        "Use the benchmarks <b>0, 1/2, and 1</b> to compare each pair of fractions. Click each circle to select <b>&lt;, =, or &gt;</b>.",
        k => grid(l2.map((p, i) => qcell(i + 1, "",
          `<div class="qrow" style="font-size:14pt;font-weight:700">${frac(p.n1, p.d1)} ${cmp(k, p.sym)} ${frac(p.n2, p.d2)}</div>`, true
        )), 2),
        `${frac(3, 8)} &lt; ${frac(1, 2)} and ${frac(4, 6)} &gt; ${frac(1, 2)}, so ${frac(3, 8)} <span class="cmp-circ key">&lt;</span> ${frac(4, 6)}`
      );
      const s3 = sh(ctx, 3, "Order Unlike Fractions Using Benchmarks", "Benchmarks 0, 1/2, and 1",
        "Classify each fraction relative to <b>0, 1/2, and 1</b>, then drag or click the tiles into order.",
        k => vlist(l3.map((p, i) =>
          `<div class="qhead"><span class="qn">${i + 1})</span><span>Order <b>${p.dir}</b>:</span></div>` +
          ord(k, p.items, p.sorted, p.dir)
        )),
        `Near 0 (${frac(1, 10)}) → Less than 1/2 (${frac(3, 8)}) → Near 1 (${frac(5, 6)}) → Greater than 1 (${frac(5, 4)})`
      );
      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // =========================================================================
  // 4.NS.3.d — Compare two fractions or mixed numbers using >, <, =
  // =========================================================================
  register({
    code: "4.NS.3.d",
    strand: "NS",
    title: "Comparing Fractions & Mixed Numbers",
    levels: ["Visual Fraction Comparisons", "Proper, Improper & Mixed Compare", "Equivalent & Contextual Comparisons"],
    build(ctx) {
      const l1 = ctx.gen(6, rng => {
        const d1 = rng.pick([2, 3, 4, 5, 6, 8, 10, 12]);
        const d2 = rng.pick([2, 3, 4, 5, 6, 8, 10, 12]);
        const n1 = rng.int(1, d1 - 1), n2 = rng.int(1, d2 - 1);
        if (d1 === d2 && n1 === n2) return null;
        return { id: `3d_l1_${n1}_${d1}_${n2}_${d2}`, n1, d1, n2, d2, sym: cmpSym(n1 * d2, n2 * d1) };
      });
      const l2 = ctx.gen(8, (rng, i) => {
        const d1 = rng.pick(DENS_4), d2 = rng.pick(DENS_4);
        if (i < 4) {
          const n1 = rng.int(1, d1 - 1), n2 = rng.int(1, d2 - 1);
          if (d1 === d2 && n1 === n2) return null;
          return { id: `3d_l2p_${n1}_${d1}_${n2}_${d2}`, w1: 0, n1, d1, w2: 0, n2, d2, sym: cmpSym(n1 * d2, n2 * d1) };
        }
        const w1 = rng.int(1, 3), n1 = rng.int(1, d1 - 1);
        const w2 = i === 7 ? w1 : rng.pick([w1, w1 + 1]);
        const n2 = rng.int(1, d2 - 1);
        const v1 = new Q(w1 * d1 + n1, d1), v2 = new Q(w2 * d2 + n2, d2);
        return { id: `3d_l2m_${w1}_${n1}_${d1}_${w2}_${n2}_${d2}`, w1, n1, d1, w2, n2, d2, sym: cmpSym(v1.cmp(v2), 0) };
      });
      const l3 = ctx.gen(6, (rng, i) => {
        if (i < 3) {
          // Compare mixed number vs improper fraction (including equivalent ones!)
          const d1 = rng.pick([2, 3, 4, 5, 6]);
          const w1 = rng.int(1, 2), n1 = rng.int(1, d1 - 1);
          const mult = rng.pick([1, 2]);
          const d2 = d1 * mult <= 12 ? d1 * mult : d1;
          const exactN2 = (w1 * d1 + n1) * (d2 / d1);
          const n2 = i === 0 ? exactN2 : Math.max(d2 + 1, exactN2 + rng.pick([-2, -1, 1, 2]));
          const v1 = new Q(w1 * d1 + n1, d1), v2 = new Q(n2, d2);
          return { id: `3d_l3i_${w1}_${n1}_${d1}_${n2}_${d2}`, kind: "cmp", w1, n1, d1, w2: 0, n2, d2, sym: cmpSym(v1.cmp(v2), 0) };
        }
        const [p1, p2] = pickNames(rng, 2);
        const d1 = rng.pick([3, 4, 5, 6, 8, 10, 12]), d2 = rng.pick([3, 4, 5, 6, 8, 10, 12].filter(x => x !== d1));
        const w = rng.int(1, 3);
        const n1 = rng.int(1, d1 - 1), n2 = rng.int(1, d2 - 1);
        const v1 = new Q(w * d1 + n1, d1), v2 = new Q(w * d2 + n2, d2);
        const sym = cmpSym(v1.cmp(v2), 0);
        const unit = rng.pick(["miles", "cups of flour", "hours practicing", "feet of yarn"]);
        return { id: `3d_l3w_${w}_${n1}_${d1}_${n2}_${d2}`, kind: "word", p1, p2, w, n1, d1, n2, d2, unit, sym };
      });

      l1.forEach((p, i) => ctx.rec(1, i + 1, `${p.n1}/${p.d1} ___ ${p.n2}/${p.d2}`, p.sym));
      l2.forEach((p, i) => ctx.rec(2, i + 1, `${mixedTxt(p.w1, p.n1, p.d1)} ___ ${mixedTxt(p.w2, p.n2, p.d2)}`, p.sym));
      l3.forEach((p, i) => ctx.rec(3, i + 1, p.kind === "cmp"
        ? `${mixedTxt(p.w1, p.n1, p.d1)} ___ ${p.n2}/${p.d2}`
        : `${p.p1} (${p.w} ${p.n1}/${p.d1} ${p.unit}) ___ ${p.p2} (${p.w} ${p.n2}/${p.d2} ${p.unit})`, p.sym));

      const s1 = sh(ctx, 1, "Compare Fractions With Models", "Visual Bars (<, =, >)",
        "Use the fraction bars to compare each pair of fractions. Click each circle to choose <b>&lt;, =, or &gt;</b>.",
        k => grid(l1.map((p, i) => qcell(i + 1, "",
          `<div style="display:flex;flex-direction:column;align-items:center;gap:4px">` +
          fractionBarSvg(p.n1, p.d1, { w: 175, h: 18 }) +
          fractionBarSvg(p.n2, p.d2, { w: 175, h: 18, fill: "#bbf7d0" }) +
          `<div class="qrow" style="font-size:13pt;font-weight:700">${frac(p.n1, p.d1)} ${cmp(k, p.sym)} ${frac(p.n2, p.d2)}</div></div>`, true
        )), 2),
        `${frac(2, 3)} <span class="cmp-circ key">=</span> ${frac(4, 6)}`
      );
      const s2 = sh(ctx, 2, "Compare Fractions & Mixed Numbers", "Denominators 12 or Less",
        "Click each circle to choose <b>&lt;</b>, <b>=</b>, or <b>&gt;</b>. Use benchmarks, common denominators, or equivalent fractions.",
        k => grid(l2.map((p, i) => qcell(i + 1, "",
          `<div class="qrow" style="font-size:13.5pt;font-weight:700">${fracHtmlVal(p.w1, p.n1, p.d1)} ${cmp(k, p.sym)} ${fracHtmlVal(p.w2, p.n2, p.d2)}</div>`, true
        )), 2),
        `2 ${frac(3, 4)} <span class="cmp-circ key">&gt;</span> 2 ${frac(5, 8)} because ${frac(3, 4)} = ${frac(6, 8)}`
      );
      const s3 = sh(ctx, 3, "Mixed, Improper & Real-World Comparisons", "Fraction Comparison Mastery",
        "Compare mixed numbers and improper fractions in 1–3, then compare the contextual quantities in 4–6.",
        k => grid(l3.map((p, i) => qcell(i + 1,
          p.kind === "word" ? `<span style="font-size:10.5pt">${p.p1} had ${mixed(p.w, p.n1, p.d1)} ${p.unit} and ${p.p2} had ${mixed(p.w, p.n2, p.d2)} ${p.unit}.</span>` : "",
          `<div class="qrow" style="font-size:13pt;font-weight:700">${p.kind === "cmp" ? mixed(p.w1, p.n1, p.d1) : mixed(p.w, p.n1, p.d1)} ${cmp(k, p.sym)} ${p.kind === "cmp" ? frac(p.n2, p.d2) : mixed(p.w, p.n2, p.d2)}</div>`, true
        )), 2),
        `1 ${frac(2, 3)} = ${frac(5, 3)} = ${frac(10, 6)}`
      );
      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // =========================================================================
  // 4.NS.3.e — Represent equivalent fractions (denominators ≤ 12)
  // =========================================================================
  register({
    code: "4.NS.3.e",
    strand: "NS",
    title: "Equivalent Fractions (Denominators ≤ 12)",
    levels: ["Interactive Equivalent Fraction Models", "Find Missing Numerators & Denominators", "Match & Multi-Select Equivalent Fractions"],
    build(ctx) {
      const equivPairs = [
        [1, 2, 2, 4], [1, 2, 3, 6], [1, 2, 4, 8], [1, 2, 5, 10], [1, 2, 6, 12],
        [1, 3, 2, 6], [1, 3, 3, 9], [1, 3, 4, 12],
        [2, 3, 4, 6], [2, 3, 6, 9], [2, 3, 8, 12],
        [1, 4, 2, 8], [1, 4, 3, 12], [3, 4, 6, 8], [3, 4, 9, 12],
        [1, 5, 2, 10], [2, 5, 4, 10], [3, 5, 6, 10], [4, 5, 8, 10],
        [1, 6, 2, 12], [5, 6, 10, 12], [2, 4, 4, 8], [2, 4, 3, 6], [4, 6, 8, 12]
      ];
      const l1 = ctx.gen(6, rng => {
        const [n1, d1, n2, d2] = rng.pick(equivPairs);
        const useCircle = d2 <= 8 && rng.int(0, 2) === 0;
        return { id: `3e_l1_${n1}_${d1}_${n2}_${d2}_${useCircle}`, n1, d1, n2, d2, useCircle };
      });
      const l2 = ctx.gen(6, (rng, i) => {
        const [n1, d1, n2, d2] = rng.pick(equivPairs);
        const flip = i % 2 === 1;
        const a = flip ? n2 : n1, b = flip ? d2 : d1, c = flip ? n1 : n2, d = flip ? d1 : d2;
        const hideDen = i >= 4;
        return { id: `3e_l2_${a}_${b}_${c}_${d}_${hideDen}`, a, b, c, d, hideDen, ans: String(hideDen ? d : c) };
      });
      const l3m = ctx.gen(1, rng => {
        // 4 distinct simplified bases for match()
        const families = rng.shuffle([
          { base: [1, 2], alts: [[2, 4], [3, 6], [4, 8], [5, 10], [6, 12]] },
          { base: [1, 3], alts: [[2, 6], [3, 9], [4, 12]] },
          { base: [2, 3], alts: [[4, 6], [6, 9], [8, 12]] },
          { base: [1, 4], alts: [[2, 8], [3, 12]] },
          { base: [3, 4], alts: [[6, 8], [9, 12]] },
          { base: [2, 5], alts: [[4, 10]] },
          { base: [3, 5], alts: [[6, 10]] },
          { base: [4, 5], alts: [[8, 10]] },
          { base: [5, 6], alts: [[10, 12]] }
        ]).slice(0, 4);
        const rows = families.map(f => {
          const alt = rng.pick(f.alts);
          return {
            leftHtml: `${frac(f.base[0], f.base[1])} &nbsp; ${fractionBarSvg(f.base[0], f.base[1], { w: 80, h: 14 })}`,
            rightHtml: `${frac(alt[0], alt[1])}`,
            leftTxt: `${f.base[0]}/${f.base[1]}`,
            rightTxt: `${alt[0]}/${alt[1]}`
          };
        });
        const m = buildMatch(rng, rows);
        return { id: `3e_l3m_${rows.map(r => r.leftTxt + r.rightTxt).join("_")}`, m };
      })[0];
      const l3c = ctx.gen(2, rng => {
        const fam = rng.pick([
          { base: [1, 2], good: [[2, 4], [3, 6], [4, 8], [5, 10], [6, 12]], bad: [[2, 5], [3, 8], [4, 10], [5, 12]] },
          { base: [2, 3], good: [[4, 6], [6, 9], [8, 12]], bad: [[3, 4], [5, 8], [4, 9], [7, 12]] },
          { base: [3, 4], good: [[6, 8], [9, 12]], bad: [[5, 8], [7, 10], [8, 12], [4, 6]] },
          { base: [1, 3], good: [[2, 6], [3, 9], [4, 12]], bad: [[2, 5], [3, 8], [4, 10], [2, 9]] }
        ]);
        const goods = rng.shuffle(fam.good).slice(0, 2);
        const bads = rng.shuffle(fam.bad).slice(0, 2);
        const all = rng.shuffle([...goods.map(g => ({ f: g, ok: true })), ...bads.map(b => ({ f: b, ok: false }))]);
        const ansIdxs = all.map((x, i) => x.ok ? i : -1).filter(i => i >= 0);
        return {
          id: `3e_l3c_${fam.base.join("_")}_${all.map(x => x.f.join("/")).join("_")}`,
          base: fam.base,
          opts: all.map(x => frac(x.f[0], x.f[1])),
          ansIdxs,
          ansTxt: all.filter(x => x.ok).map(x => `${x.f[0]}/${x.f[1]}`).join(", ")
        };
      });

      l1.forEach((p, i) => ctx.rec(1, i + 1, `Shade equivalent to ${p.n1}/${p.d1} in ${p.d2}ths`, `${p.n2}/${p.d2}`));
      l2.forEach((p, i) => ctx.rec(2, i + 1, p.hideDen ? `${p.a}/${p.b} = ${p.c}/?` : `${p.a}/${p.b} = ?/${p.d}`, p.ans));
      ctx.rec(3, 1, "Match each fraction model to its equivalent fraction", l3m.m.ansSummary);
      l3c.forEach((p, i) => ctx.rec(3, i + 2, `Select ALL fractions equivalent to ${p.base[0]}/${p.base[1]}`, p.ansTxt));

      const s1 = sh(ctx, 1, "Model Equivalent Fractions", "Click to Shade Equivalent Parts",
        "Click parts on the blank model to shade an <b>equivalent fraction</b>, then fill in the missing numerator.",
        k => grid(l1.map((p, i) => qcell(i + 1, `Shade an equivalent fraction for <b>${frac(p.n1, p.d1)}</b>:`,
          `<div style="display:flex;flex-direction:column;align-items:center;gap:4px">` +
          (p.useCircle
            ? `<div class="qrow">${fractionCircleSvg(p.n1, p.d1, { r: 24 })} <span>=</span> ${fractionCircleSvg(p.n2, p.d2, { r: 24, interactive: true, key: k })}</div>`
            : fractionBarSvg(p.n1, p.d1, { w: 185, h: 19 }) + fractionBarSvg(p.n2, p.d2, { w: 185, h: 19, interactive: true, key: k })) +
          `<div class="qrow" style="font-weight:700">${frac(p.n1, p.d1)} = ${inp(k, p.n2, { sm: true, w: "38px" })} / ${p.d2}</div></div>`, true
        )), 2),
        `${frac(1, 2)} = ${frac(3, 6)} (same amount of the whole is shaded)`
      );
      const s2 = sh(ctx, 2, "Find Equivalent Fractions", "Multiply or Divide Top & Bottom",
        "Find the missing numerator or denominator so each pair of fractions is equivalent.",
        k => grid(l2.map((p, i) => qcell(i + 1, "",
          `<div class="qrow" style="font-size:14pt;font-weight:700">${frac(p.a, p.b)} = ` +
          (p.hideDen
            ? `<span class="fr"><span class="nu">${p.c}</span><span class="de">${inp(k, p.d, { sm: true, w: "42px" })}</span></span>`
            : `<span class="fr"><span class="nu">${inp(k, p.c, { sm: true, w: "42px" })}</span><span class="de">${p.d}</span></span>`) +
          `</div>`, true
        )), 2),
        `${frac(2, 3)} = ${frac(8, 12)} (multiply numerator and denominator by 4)`
      );
      const s3 = sh(ctx, 3, "Equivalent Fraction Matching & Sets", "Multi-Select & Connections",
        "Click a left dot then a right dot to connect equivalent fractions in Part A. Select ALL equivalent fractions in Part B.",
        k => `<div class="box">` +
          `<div class="part">Part A <span class="pd">Connect each fraction model to its equivalent fraction</span></div>` +
          match(k, l3m.m.leftHtml, l3m.m.rightHtml, l3m.m.perm) +
          `<div class="part">Part B <span class="pd">Select ALL fractions equivalent to the target</span></div>` +
          vlist(l3c.map((p, i) =>
            `<div class="qhead"><span class="qn">${i + 2})</span><span>Select ALL fractions equivalent to <b>${frac(p.base[0], p.base[1])}</b>:</span></div>` +
            choice(k, p.opts, p.ansIdxs, true)
          )) + `</div>`,
        `Equivalent fractions represent the same point on a number line and the same part of a whole.`
      );
      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // =========================================================================
  // 4.NS.3.f — Compose and decompose fractions and mixed numbers
  // =========================================================================
  register({
    code: "4.NS.3.f",
    strand: "NS",
    title: "Composing & Decomposing Fractions",
    levels: ["Unit Fraction Sums", "Missing Addends & Mixed Numbers", "Multiple Decompositions"],
    build(ctx) {
      const l1 = ctx.gen(6, (rng, i) => {
        const d = rng.pick([4, 5, 6, 8, 10, 12]);
        const n = rng.int(2, Math.min(5, d - 1));
        if (i < 3) {
          // Compose unit fractions into a/d
          return { id: `3f_l1c_${n}_${d}`, kind: "compose", n, d, ans: `${n}/${d}` };
        }
        // Decompose: how many unit fractions?
        const a = rng.int(1, n - 1), b = n - a;
        return { id: `3f_l1d_${n}_${a}_${b}_${d}`, kind: "split", n, a, b, d, ans: `${b}/${d}` };
      });
      const l2 = ctx.gen(6, (rng, i) => {
        const d = rng.pick([4, 5, 6, 8, 10, 12]);
        if (i < 3) {
          // 3-part decomposition of proper fraction
          const n = rng.int(4, d - 1);
          const a = rng.int(1, n - 2);
          const b = rng.int(1, n - a - 1);
          const c = n - a - b;
          return { id: `3f_l2p_${n}_${a}_${b}_${d}`, kind: "prop", n, a, b, c, d, ans: `${c}/${d}` };
        }
        // Mixed number decomposition: 1 r/d = a/d + ___
        const r = rng.int(1, d - 1);
        const tot = d + r;
        const a = rng.int(2, tot - 2);
        const c = tot - a;
        return { id: `3f_l2m_${r}_${a}_${d}`, kind: "mixed", w: 1, r, a, c, d, ans: `${c}/${d}` };
      });
      const l3 = ctx.gen(4, rng => {
        const d = rng.pick([5, 6, 8, 10, 12]);
        const w = rng.pick([0, 1]);
        const r = rng.int(3, d - 1);
        const tot = w * d + r;
        // Build 2 valid decompositions and 2 invalid ones
        const a1 = rng.int(1, tot - 2), b1 = tot - a1;
        const a2 = rng.int(1, Math.max(1, Math.floor(tot / 3)));
        const b2 = rng.int(1, Math.max(1, tot - a2 - 1));
        const c2 = tot - a2 - b2;
        if (c2 <= 0) return null;
        const g1 = { html: `${frac(a1, d)} + ${frac(b1, d)}`, txt: `${a1}/${d} + ${b1}/${d}`, ok: true };
        const g2 = { html: `${frac(a2, d)} + ${frac(b2, d)} + ${frac(c2, d)}`, txt: `${a2}/${d} + ${b2}/${d} + ${c2}/${d}`, ok: true };
        const bad1 = { html: `${frac(a1 + 1, d)} + ${frac(b1, d)}`, txt: `${a1 + 1}/${d} + ${b1}/${d}`, ok: false };
        const bad2 = { html: `${frac(a1, d + 1)} + ${frac(b1, d + 1)}`, txt: `${a1}/${d + 1} + ${b1}/${d + 1}`, ok: false };
        const opts = rng.shuffle([g1, g2, bad1, bad2]);
        const ansIdxs = opts.map((x, idx) => x.ok ? idx : -1).filter(idx => idx >= 0);
        return {
          id: `3f_l3_${w}_${r}_${d}_${a1}_${a2}`,
          w, r, d,
          targetHtml: w ? mixed(w, r, d) : frac(r, d),
          targetTxt: w ? `${w} ${r}/${d}` : `${r}/${d}`,
          opts: opts.map(o => o.html),
          ansIdxs,
          ansTxt: opts.filter(o => o.ok).map(o => o.txt).join(" ; ")
        };
      });

      l1.forEach((p, i) => ctx.rec(1, i + 1, p.kind === "compose"
        ? `Compose ${Array(p.n).fill(`1/${p.d}`).join(" + ")}`
        : `${p.n}/${p.d} = ${p.a}/${p.d} + ___`, p.ans));
      l2.forEach((p, i) => ctx.rec(2, i + 1, p.kind === "prop"
        ? `${p.n}/${p.d} = ${p.a}/${p.d} + ${p.b}/${p.d} + ___`
        : `1 ${p.r}/${p.d} = ${p.a}/${p.d} + ___`, p.ans));
      l3.forEach((p, i) => ctx.rec(3, i + 1, `Select ALL valid decompositions of ${p.targetTxt}`, p.ansTxt));

      const s1 = sh(ctx, 1, "Compose & Decompose Fractions", "Unit Fraction Building Blocks",
        "Write the composed fraction for 1–3, and fill in the missing fraction part for 4–6.",
        k => grid(l1.map((p, i) => qcell(i + 1, "",
          `<div style="display:flex;flex-direction:column;align-items:center;gap:5px">` +
          fractionBarSvg(p.n, p.d, { w: 175, h: 18 }) +
          (p.kind === "compose"
            ? `<div class="qrow" style="font-weight:700">${Array(p.n).fill(frac(1, p.d)).join(" + ")} = ${inp(k, p.ans, { w: "62px" })}</div>`
            : `<div class="qrow" style="font-weight:700">${frac(p.n, p.d)} = ${frac(p.a, p.d)} + ${inp(k, p.ans, { w: "62px" })}</div>`) +
          `</div>`, true
        )), 2),
        `${frac(1, 5)} + ${frac(1, 5)} + ${frac(1, 5)} = <b>${frac(3, 5)}</b> &nbsp;and&nbsp; ${frac(5, 8)} = ${frac(2, 8)} + <b>${frac(3, 8)}</b>`
      );
      const s2 = sh(ctx, 2, "Decompose Fractions & Mixed Numbers", "Missing Fraction Addends",
        "Write the missing fraction (like <b>3/8</b>) that makes each decomposition equation true.",
        k => grid(l2.map((p, i) => qcell(i + 1, "",
          p.kind === "prop"
            ? `<div class="qrow" style="font-size:13pt;font-weight:700">${frac(p.n, p.d)} = ${frac(p.a, p.d)} + ${frac(p.b, p.d)} + ${inp(k, p.ans, { w: "64px" })}</div>`
            : `<div class="qrow" style="font-size:13pt;font-weight:700">${mixed(p.w, p.r, p.d)} = ${frac(p.a, p.d)} + ${inp(k, p.ans, { w: "64px" })}</div>`,
          true
        )), 2),
        `1 ${frac(2, 5)} = ${frac(7, 5)} = ${frac(4, 5)} + <b>${frac(3, 5)}</b>`
      );
      const s3 = sh(ctx, 3, "Multiple Ways to Decompose Fractions", "Select All Equivalent Sums",
        "For each fraction or mixed number, select <b>ALL</b> expressions that decompose it accurately.",
        k => vlist(l3.map((p, i) =>
          `<div class="qhead"><span class="qn">${i + 1})</span><span>Select ALL decompositions equal to <b style="font-size:13.5pt">${p.targetHtml}</b>:</span></div>` +
          choice(k, p.opts, p.ansIdxs, true)
        )),
        `Keep the denominator the same and check that the numerators add to the total!`
      );
      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // =========================================================================
  // 4.NS.3.g — Represent division of two whole numbers as a fraction in context
  // =========================================================================
  register({
    code: "4.NS.3.g",
    strand: "NS",
    title: "Division as a Fraction in Context",
    levels: ["Fair-Sharing Proper Fractions", "Fair-Sharing Mixed Numbers", "Between Two Whole Numbers & Stories"],
    build(ctx) {
      const foods = ["granola bars", "pizzas", "pies", "sub sandwiches", "loaves of bread", "brownie pans", "fruit tarts", "waffles"];
      const groups = ["friends", "students", "tables", "siblings", "teammates", "campers"];

      const l1 = ctx.gen(6, rng => {
        const d = rng.pick([3, 4, 5, 6, 8, 10, 12]);
        const n = rng.int(1, d - 1);
        const food = rng.pick(foods), grp = rng.pick(groups);
        const q = new Q(n, d);
        const ans = `${n}/${d}`;
        const disp = q.d !== d ? `${n}/${d} (or ${q.toStr()})` : `${n}/${d}`;
        return { id: `3g_l1_${n}_${d}_${food}`, n, d, food, grp, ans, disp };
      });
      const l2 = ctx.gen(6, rng => {
        const d = rng.pick([2, 3, 4, 5, 6, 8, 10]);
        const n = rng.int(d + 1, d * 3 - 1);
        if (n % d === 0) return null;
        const food = rng.pick(foods), grp = rng.pick(groups);
        const q = new Q(n, d);
        const ans = `${n}/${d}||${q.toMixed()}`;
        const disp = `${n}/${d} = ${q.toMixed()}`;
        return { id: `3g_l2_${n}_${d}_${food}`, n, d, food, grp, ans, disp };
      });
      const l3 = ctx.gen(5, (rng, i) => {
        const d = rng.pick([3, 4, 5, 6, 8, 9, 10, 12]);
        const w = rng.int(1, 4);
        const r = rng.int(1, d - 1);
        const n = w * d + r;
        if (i < 3) {
          const opts = [`${w - 1} and ${w}`, `${w} and ${w + 1}`, `${w + 1} and ${w + 2}`, `${w + 2} and ${w + 3}`];
          const food = rng.pick(foods), grp = rng.pick(groups);
          return {
            id: `3g_l3b_${n}_${d}`,
            kind: "between",
            prompt: `<b>${n}</b> ${food} are shared equally among <b>${d}</b> ${grp}. Each person gets an amount between which two whole numbers?`,
            opts, ansIdx: 1, ans: `${w} and ${w + 1}`
          };
        }
        const [name] = pickNames(rng, 1);
        const item = rng.pick(["feet of ribbon", "liters of punch", "pounds of clay", "yards of fabric"]);
        const q = new Q(n, d);
        return {
          id: `3g_l3w_${n}_${d}_${item}`,
          kind: "inp",
          prompt: `${name} cuts <b>${n}</b> ${item} into <b>${d}</b> equal pieces. Write the length of each piece as a fraction or mixed number:`,
          ans: `${n}/${d}||${q.toMixed()}`,
          disp: q.toMixed()
        };
      });

      l1.forEach((p, i) => ctx.rec(1, i + 1, `${p.n} ${p.food} shared by ${p.d} ${p.grp}`, p.disp));
      l2.forEach((p, i) => ctx.rec(2, i + 1, `${p.n} ${p.food} shared by ${p.d} ${p.grp}`, p.disp));
      l3.forEach((p, i) => ctx.rec(3, i + 1, p.prompt.replace(/<[^>]+>/g, ""), p.kind === "between" ? p.ans : p.disp));

      const s1 = sh(ctx, 1, "Fair Sharing as Fractions", "Division → Proper Fraction",
        "Each problem shares whole items equally. Write a fraction (like <b>3/4</b>) showing how much each person gets.",
        k => grid(l1.map((p, i) => qcell(i + 1, `<span style="font-size:10.8pt"><b>${p.n}</b> ${p.food} shared equally among <b>${p.d}</b> ${p.grp}.</span>`,
          `<div style="display:flex;flex-direction:column;align-items:center;gap:4px">` +
          fractionBarSvg(p.n, p.d, { w: 165, h: 17 }) +
          `<div class="qrow">${p.n} ÷ ${p.d} = ${inp(k, p.ans, { disp: p.disp, w: "86px" })}</div></div>`, true
        )), 2),
        `<b>3</b> pies ÷ <b>4</b> friends = <b>${frac(3, 4)}</b> of a pie each`
      );
      const s2 = sh(ctx, 2, "Fair Sharing Resulting in Mixed Numbers", "Division → Fraction or Mixed Number",
        "Write each fair-sharing quotient as an improper fraction or a mixed number (both are accepted!).",
        k => grid(l2.map((p, i) => qcell(i + 1, `<span style="font-size:11pt"><b>${p.n}</b> ${p.food} are shared equally among <b>${p.d}</b> ${p.grp}. How much does each get?</span>`,
          `<div class="qrow"><b>${p.n} ÷ ${p.d} =</b> ${inp(k, p.ans, { disp: p.disp, w: "110px", ph: "e.g. 7/4 or 1 3/4" })}</div>`
        )), 2),
        `<b>7</b> pizzas ÷ <b>4</b> tables = <b>${frac(7, 4)}</b> or <b>1 ${frac(3, 4)}</b> pizzas per table`
      );
      const s3 = sh(ctx, 3, "Division as Fractions: Bounds & Contexts", "Estimating & Solving Fair Shares",
        "Determine which two whole numbers each share falls between in 1–3, then solve the measurement shares in 4–5.",
        k => vlist(l3.map((p, i) =>
          `<div class="qhead"><span class="qn">${i + 1})</span><span>${p.prompt}</span></div>` +
          (p.kind === "between"
            ? choice(k, p.opts, p.ansIdx)
            : `<div class="qrow">Each piece: ${inp(k, p.ans, { disp: p.disp, w: "110px" })}</div>`)
        )),
        `11 ÷ 4 = 2 ${frac(3, 4)}, which is between <b>2 and 3</b>.`
      );
      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // =========================================================================
  // 4.NS.3 — Parent Overview: Fractions & Mixed Numbers (den ≤ 12)
  // =========================================================================
  register({
    code: "4.NS.3",
    strand: "NS",
    title: "Fractions & Mixed Numbers Review",
    parent: ["4.NS.3.a", "4.NS.3.b", "4.NS.3.c", "4.NS.3.d", "4.NS.3.e", "4.NS.3.f", "4.NS.3.g"],
    levels: ["Foundational Fraction Review", "Grade-Level Fraction Mastery", "Multi-Skill Fraction Challenge"],
    build(ctx) {
      const l1 = ctx.gen(1, rng => {
        const d1 = rng.pick([5, 6, 8, 10]); const a1 = rng.int(1, d1 - 2), b1 = rng.int(a1 + 1, d1 - 1);
        const n2 = rng.int(2, 3), d2a = rng.pick([4, 5, 6]), d2b = rng.pick([8, 10, 12]);
        const d3 = rng.pick([6, 8, 10, 12]); const n3 = rng.pick([1, 2, d3 - 1, d3 - 2]);
        const rel3 = 2 * n3 < d3 ? 0 : 2 * n3 === d3 ? 1 : 2;
        const eq = rng.pick([[1, 2, 3, 6], [1, 3, 2, 6], [2, 3, 4, 6], [1, 4, 2, 8], [3, 4, 6, 8], [2, 5, 4, 10]]);
        const dc = rng.pick([5, 6, 8]); const nc = rng.int(3, dc - 1);
        const fd = rng.pick([4, 5, 6, 8]); const fn = rng.int(2, fd - 1);
        return {
          id: `3_l1_${a1}_${b1}_${d1}_${eq.join("_")}_${fn}_${fd}`,
          a1, b1, d1, n2, d2a, d2b, n3, d3, rel3, eq, dc, nc, fn, fd
        };
      })[0];

      const l2 = ctx.gen(1, rng => {
        const w1 = rng.int(1, 3), d1 = rng.pick([4, 6, 8]), n1 = rng.int(1, d1 - 1);
        const d2 = rng.pick([5, 8, 10, 12].filter(x => x !== d1)), n2 = rng.int(1, d2 - 1);
        const sym1 = cmpSym(new Q(w1 * d1 + n1, d1).cmp(new Q(w1 * d2 + n2, d2)), 0);
        const eq = rng.pick([[2, 3, 8, 12], [3, 4, 9, 12], [3, 5, 6, 10], [4, 5, 8, 10], [5, 6, 10, 12]]);
        const dd = rng.pick([6, 8, 10, 12]), nd = rng.int(4, dd - 1), da = rng.int(1, nd - 2), db = nd - da;
        const shD = rng.pick([3, 4, 5, 6]), shN = rng.int(shD + 1, shD * 2 + 2);
        if (shN % shD === 0) return null;
        const shQ = new Q(shN, shD);
        // 4 unlike fractions for ord()
        const oArr = [rng.pick([[1, 8], [1, 10], [1, 12]]), rng.pick([[2, 5], [3, 8]]), rng.pick([[3, 4], [5, 6], [7, 8]]), rng.pick([[5, 4], [7, 6]])];
        const oSorted = oArr.map(f => `${f[0]}/${f[1]}`);
        return {
          id: `3_l2_${w1}_${n1}_${d1}_${n2}_${d2}_${shN}_${shD}`,
          w1, n1, d1, n2, d2, sym1, eq, dd, nd, da, db, shN, shD, shQ,
          oItems: ensureShuffled(rng, oSorted), oSorted
        };
      })[0];

      const l3 = ctx.gen(1, rng => {
        const oArr = [
          rng.pick([[1, 6], [1, 8], [1, 10]]),
          rng.pick([[1, 2], [3, 6], [4, 8]]),
          rng.pick([[4, 5], [5, 6], [7, 8], [9, 10]]),
          rng.pick([[1, 1, 4], [1, 2, 5], [1, 1, 3]])
        ];
        const fmtO = x => x.length === 3 ? `${x[0]} ${x[1]}/${x[2]}` : `${x[0]}/${x[1]}`;
        const oSorted = oArr.map(fmtO).reverse(); // Greatest -> Least
        const d1 = rng.pick([3, 4, 5, 6]), w1 = rng.int(1, 2), n1 = rng.int(1, d1 - 1);
        const impN = (w1 * d1 + n1) * 2 + rng.pick([-1, 0, 1]);
        const impD = d1 * 2;
        if (impD > 12) return null;
        const symImp = cmpSym(new Q(w1 * d1 + n1, d1).cmp(new Q(impN, impD)), 0);
        const eqBase = rng.pick([
          { b: [3, 4], g: [[6, 8], [9, 12]], bad: [[5, 8], [7, 10]] },
          { b: [2, 3], g: [[4, 6], [8, 12]], bad: [[3, 5], [5, 9]] },
          { b: [1, 2], g: [[4, 8], [6, 12]], bad: [[3, 8], [5, 12]] }
        ]);
        const eqOpts = rng.shuffle([...eqBase.g.map(f => ({ f, ok: true })), ...eqBase.bad.map(f => ({ f, ok: false }))]);
        const eqIdxs = eqOpts.map((x, i) => x.ok ? i : -1).filter(i => i >= 0);
        const fd = rng.pick([4, 5, 6, 8]), fn = rng.int(fd + 2, fd * 3 - 1);
        if (fn % fd === 0) return null;
        const fq = new Q(fn, fd);
        return {
          id: `3_l3_${w1}_${n1}_${d1}_${impN}_${fn}_${fd}`,
          oItems: ensureShuffled(rng, oSorted), oSorted,
          w1, n1, d1, impN, impD, symImp,
          eqBase, eqOpts, eqIdxs, fn, fd, fq
        };
      })[0];

      ctx.rec(1, 1, `${l1.a1}/${l1.d1} ___ ${l1.b1}/${l1.d1}`, "<");
      ctx.rec(1, 2, `${l1.n2}/${l1.d2a} ___ ${l1.n2}/${l1.d2b}`, ">");
      ctx.rec(1, 3, `Compare ${l1.n3}/${l1.d3} to 1/2`, ["Less than 1/2", "Equal to 1/2", "Greater than 1/2"][l1.rel3]);
      ctx.rec(1, 4, `Equivalent fraction: ${l1.eq[0]}/${l1.eq[1]} = ?/${l1.eq[3]}`, String(l1.eq[2]));
      ctx.rec(1, 5, `Compose ${l1.nc} unit fractions of 1/${l1.dc}`, `${l1.nc}/${l1.dc}`);
      ctx.rec(1, 6, `${l1.fn} pies shared among ${l1.fd} friends`, `${l1.fn}/${l1.fd}`);

      ctx.rec(2, 1, `${l2.w1} ${l2.n1}/${l2.d1} ___ ${l2.w1} ${l2.n2}/${l2.d2}`, l2.sym1);
      ctx.rec(2, 2, `${l2.eq[0]}/${l2.eq[1]} = ?/${l2.eq[3]}`, String(l2.eq[2]));
      ctx.rec(2, 3, `${l2.nd}/${l2.dd} = ${l2.da}/${l2.dd} + ___`, `${l2.db}/${l2.dd}`);
      ctx.rec(2, 4, `${l2.shN} loaves shared among ${l2.shD} tables`, l2.shQ.toMixed());
      ctx.rec(2, 5, `Order Least→Greatest: ${l2.oItems.join(", ")}`, l2.oSorted.join(", "));

      ctx.rec(3, 1, `Order Greatest→Least: ${l3.oItems.join(", ")}`, l3.oSorted.join(", "));
      ctx.rec(3, 2, `${l3.w1} ${l3.n1}/${l3.d1} ___ ${l3.impN}/${l3.impD}`, l3.symImp);
      ctx.rec(3, 3, `Select ALL equivalent to ${l3.eqBase.b[0]}/${l3.eqBase.b[1]}`, l3.eqOpts.filter(x => x.ok).map(x => `${x.f[0]}/${x.f[1]}`).join(", "));
      ctx.rec(3, 4, `${l3.fn} yards of ribbon cut into ${l3.fd} equal pieces`, l3.fq.toMixed());

      const s1 = sh(ctx, 1, "Fractions Review (Denominators ≤ 12)", "Foundational Skills",
        "Complete each fraction skill: compare, benchmark, shade an equivalent bar, compose, and share.",
        k => grid([
          qcell(1, "Compare (like denominators):", `<div class="qrow" style="font-size:13.5pt;font-weight:700">${frac(l1.a1, l1.d1)} ${cmp(k, "<")} ${frac(l1.b1, l1.d1)}</div>`, true),
          qcell(2, "Compare (like numerators):", `<div class="qrow" style="font-size:13.5pt;font-weight:700">${frac(l1.n2, l1.d2a)} ${cmp(k, ">")} ${frac(l1.n2, l1.d2b)}</div>`, true),
          qcell(3, `Compare ${frac(l1.n3, l1.d3)} to 1/2:`, choice(k, ["Less than 1/2", "Equal to 1/2", "Greater than 1/2"], l1.rel3), true),
          qcell(4, `Shade equivalent to ${frac(l1.eq[0], l1.eq[1])}:`,
            `<div style="display:flex;flex-direction:column;align-items:center;gap:3px">${fractionBarSvg(l1.eq[2], l1.eq[3], { w: 165, h: 18, interactive: true, key: k })}` +
            `<div class="qrow">${frac(l1.eq[0], l1.eq[1])} = ${inp(k, l1.eq[2], { sm: true, w: "36px" })}/${l1.eq[3]}</div></div>`, true),
          qcell(5, "Compose unit fractions:", `<div class="qrow" style="font-weight:700">${Array(l1.nc).fill(frac(1, l1.dc)).join("+")} = ${inp(k, `${l1.nc}/${l1.dc}`, { w: "62px" })}</div>`, true),
          qcell(6, `${l1.fn} pies shared by ${l1.fd} friends:`, `<div class="qrow">Each gets: ${inp(k, `${l1.fn}/${l1.fd}`, { w: "68px" })} pie</div>`, true)
        ], 2),
        `Use piece size, benchmarks (0, 1/2, 1), and equal parts to reason about every fraction.`
      );
      const s2 = sh(ctx, 2, "Fractions & Mixed Numbers Mastery", "Comprehensive Review",
        "Solve each fraction problem in Part A, then order the four unlike fractions in Part B.",
        k => `<div class="box">` +
          grid([
            qcell(1, "Compare mixed numbers:", `<div class="qrow" style="font-size:13.5pt;font-weight:700">${mixed(l2.w1, l2.n1, l2.d1)} ${cmp(k, l2.sym1)} ${mixed(l2.w1, l2.n2, l2.d2)}</div>`, true),
            qcell(2, "Find the equivalent numerator:", `<div class="qrow" style="font-size:13.5pt;font-weight:700">${frac(l2.eq[0], l2.eq[1])} = ${inp(k, l2.eq[2], { sm: true, w: "40px" })} / ${l2.eq[3]}</div>`, true),
            qcell(3, "Complete the decomposition:", `<div class="qrow" style="font-size:13pt;font-weight:700">${frac(l2.nd, l2.dd)} = ${frac(l2.da, l2.dd)} + ${inp(k, `${l2.db}/${l2.dd}`, { w: "64px" })}</div>`, true),
            qcell(4, `${l2.shN} loaves shared by ${l2.shD} tables:`, `<div class="qrow">Each table: ${inp(k, `${l2.shN}/${l2.shD}||${l2.shQ.toMixed()}`, { disp: l2.shQ.toMixed(), w: "90px" })}</div>`, true)
          ], 2) +
          `<div class="part">Part B <span class="pd">Order using benchmarks 0, 1/2, and 1</span></div>` +
          vlist([`<div class="qhead"><span class="qn">5)</span><span>Order <b>Least → Greatest</b>:</span></div>` + ord(k, l2.oItems, l2.oSorted)]) +
          `</div>`,
        `Check whether each fraction is less than 1/2, greater than 1/2, or greater than 1.`
      );
      const s3 = sh(ctx, 3, "Fractions & Mixed Numbers Challenge", "Multi-Skill Problem Solving",
        "Apply ordering, equivalence, mixed-number conversion, and division as fractions.",
        k => vlist([
          `<div class="qhead"><span class="qn">1)</span><span>Order these fractions and mixed numbers from <b>Greatest → Least</b>:</span></div>` +
            ord(k, l3.oItems, l3.oSorted, "Greatest → Least"),
          `<div class="qhead"><span class="qn">2)</span><span>Compare the mixed number and improper fraction: &nbsp; <b>${mixed(l3.w1, l3.n1, l3.d1)}</b> ${cmp(k, l3.symImp)} <b>${frac(l3.impN, l3.impD)}</b></span></div>`,
          `<div class="qhead"><span class="qn">3)</span><span>Select <b>ALL</b> fractions equivalent to <b>${frac(l3.eqBase.b[0], l3.eqBase.b[1])}</b>:</span></div>` +
            choice(k, l3.eqOpts.map(x => frac(x.f[0], x.f[1])), l3.eqIdxs, true),
          `<div class="qhead"><span class="qn">4)</span><span>A crafter cuts <b>${l3.fn}</b> yards of ribbon into <b>${l3.fd}</b> equal pieces. Length of each piece: ${inp(k, `${l3.fn}/${l3.fd}||${l3.fq.toMixed()}`, { disp: l3.fq.toMixed(), w: "100px" })} yd</span></div>`
        ]),
        `Convert mixed numbers to improper fractions (or vice versa) to compare cleanly.`
      );
      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // =========================================================================
  // 4.NS.4.a — Ten-to-one place value relationships for decimals
  // =========================================================================
  register({
    code: "4.NS.4.a",
    strand: "NS",
    title: "Decimal 10-to-1 Place Value Relationships",
    levels: ["Ones, Tenths & Hundredths", "10× and 1/10 Through Thousandths", "Comparing Digit Values in Decimals"],
    build(ctx) {
      const l1 = ctx.gen(6, (rng, i) => {
        const d = rng.int(2, 9);
        if (i < 2) {
          return { id: `4a_l1a_${d}`, prompt: `<b>${d}</b> tenths = ___ hundredths`, ans: String(d * 10), grid: d * 10 };
        }
        if (i < 4) {
          return { id: `4a_l1b_${d}`, prompt: `<b>${d * 10}</b> hundredths = ___ tenths`, ans: String(d), grid: d * 10 };
        }
        return { id: `4a_l1c_${d}`, prompt: `<b>${d}</b> ones = ___ tenths`, ans: String(d * 10), grid: 0 };
      });
      const l2 = ctx.gen(6, (rng, i) => {
        const d = rng.int(1, 9);
        if (i === 0) return { id: `4a_l2_0_${d}`, prompt: `10 times as much as <b>0.0${d}</b> is:`, ans: `0.${d}` };
        if (i === 1) return { id: `4a_l2_1_${d}`, prompt: `10 times as much as <b>0.00${d}</b> is:`, ans: `0.0${d}` };
        if (i === 2) return { id: `4a_l2_2_${d}`, prompt: `${frac(1, 10)} of <b>0.${d}</b> is:`, ans: `0.0${d}` };
        if (i === 3) return { id: `4a_l2_3_${d}`, prompt: `${frac(1, 10)} of <b>0.0${d}</b> is:`, ans: `0.00${d}` };
        if (i === 4) return { id: `4a_l2_4_${d}`, prompt: `<b>${d}</b> hundredths = ___ thousandths`, ans: String(d * 10) };
        return { id: `4a_l2_5_${d}`, prompt: `<b>${d}</b> tenths = ___ thousandths`, ans: String(d * 100) };
      });
      const l3 = ctx.gen(6, (rng, i) => {
        const d = rng.int(2, 9);
        const o1 = rng.int(1, 9), o2 = rng.int(1, 9);
        if (o1 === d || o2 === d) return null;
        if (i < 3) {
          const mult = rng.pick([10, 100]);
          const nA = mult === 10 ? `${o1}.${d}${o2}` : `${o1}.${d}${o2}1`;
          const nB = mult === 10 ? `${o1}.${o2}${d}` : `${o1}.${o2}1${d}`;
          return {
            id: `4a_l3m_${nA}_${nB}`,
            kind: "inp",
            prompt: `The value of <b>${d}</b> in <b>${nA}</b> is how many times the value of <b>${d}</b> in <b>${nB}</b>?`,
            ans: String(mult)
          };
        }
        // Choose decimal where digit d is 1/10 of its value in target
        const target = `${o1}.${d}${o2}`;
        const corr = `${o2}.${o1}${d}`;
        const opts = rng.shuffle([corr, `${d}.${o1}${o2}`, `${o1}.${o2}${o1}${d}`, `${o1}.${d}0${o2}`]);
        if (new Set(opts).size < 4) return null;
        return {
          id: `4a_l3c_${target}_${corr}`,
          kind: "choice",
          prompt: `In which decimal is the <b>${d}</b> worth ${frac(1, 10)} of its value in <b>${target}</b>?`,
          opts, ansIdx: opts.indexOf(corr), ans: corr
        };
      });

      l1.forEach((p, i) => ctx.rec(1, i + 1, p.prompt.replace(/<[^>]+>/g, ""), p.ans));
      l2.forEach((p, i) => ctx.rec(2, i + 1, p.prompt.replace(/<[^>]+>/g, ""), p.ans));
      l3.forEach((p, i) => ctx.rec(3, i + 1, p.prompt.replace(/<[^>]+>/g, ""), p.ans));

      const s1 = sh(ctx, 1, "10-to-1 Decimal Place Value", "Ones, Tenths, and Hundredths",
        "Use the 10-to-1 relationship (1 whole = 10 tenths = 100 hundredths) to complete each statement.",
        k => grid(l1.map((p, i) => qcell(i + 1, p.prompt,
          `<div style="display:flex;align-items:center;gap:10px">` +
          (p.grid ? hundredGridSvg(p.grid, { size: 70 }) : "") +
          `<div>Answer: ${inp(k, p.ans, { w: "68px" })}</div></div>`, !p.grid
        )), 2),
        `1 tenth = <b>10</b> hundredths, so 4 tenths = <b>40</b> hundredths.`
      );
      const s2 = sh(ctx, 2, "10× and 1/10 Through Thousandths", "Decimal Place-Value Patterns",
        "Each place to the left is <b>10 times</b> as great; each place to the right is <b>1/10</b> as great.",
        k => grid(l2.map((p, i) => qcell(i + 1, p.prompt,
          `<div class="qrow">Answer: ${inp(k, p.ans, { w: "92px" })}</div>`, true
        )), 2),
        `10 × 0.03 = <b>0.3</b> &nbsp;|&nbsp; ${frac(1, 10)} of 0.03 = <b>0.003</b>`
      );
      const s3 = sh(ctx, 3, "Compare Digit Values Across Decimals", "Ten-Times & One-Tenth Reasoning",
        "Compare the place values of the highlighted digits across two decimal numbers.",
        k => grid(l3.map((p, i) => qcell(i + 1, `<span style="font-size:10.8pt">${p.prompt}</span>`,
          p.kind === "inp"
            ? `<div class="qrow">${inp(k, p.ans, { w: "76px" })} times</div>`
            : choice(k, p.opts, p.ansIdx)
        )), 2),
        `Tenths → hundredths is 1 place right (${frac(1, 10)} as much). Hundredths → tenths is 10× as much.`
      );
      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // =========================================================================
  // 4.NS.4.b — Represent and identify decimals through thousandths using models
  // =========================================================================
  register({
    code: "4.NS.4.b",
    strand: "NS",
    title: "Decimal Models (Grids & Number Lines)",
    levels: ["Hundredths Grids (Read & Shade)", "Decimal Number Lines (Read & Plot)", "Thousandths Number Lines & Models"],
    build(ctx) {
      const l1 = ctx.gen(6, (rng, i) => {
        const h = rng.int(4, 96);
        const dec = `0.${String(h).padStart(2, "0")}`;
        const decShort = h % 10 === 0 ? `0.${h / 10}` : dec;
        const ans = dec === decShort ? dec : `${dec}||${decShort}`;
        return { id: `4b_l1_${h}_${i < 3}`, h, dec, ans, interactive: i >= 3 };
      });
      const l2 = ctx.gen(5, (rng, i) => {
        if (i < 2) {
          // Tenths number line (0 to 1 or w to w+1), read marked point
          const w = rng.int(0, 4);
          const t = rng.int(1, 9);
          const val = +(w + t / 10).toFixed(1);
          return { id: `4b_l2r1_${val}`, kind: "read", min: w, max: w + 1, step: 0.1, labelStep: 0.5, val, disp: `${w}.${t}` };
        }
        if (i === 2) {
          // Hundredths zoom line (e.g., 0.4 to 0.5), read marked point
          const w = rng.int(0, 2), t = rng.int(1, 8), h = rng.int(1, 9);
          const min = +(w + t / 10).toFixed(1);
          const max = +(min + 0.1).toFixed(1);
          const val = +(min + h / 100).toFixed(2);
          return { id: `4b_l2r2_${val}`, kind: "read", min, max, step: 0.01, labelStep: 0.05, val, disp: `${w}.${t}${h}` };
        }
        // Interactive plot on hundredths or tenths number line
        const isHund = i === 4;
        if (!isHund) {
          const w = rng.int(1, 5), t = rng.int(1, 9);
          const val = +(w + t / 10).toFixed(1);
          return { id: `4b_l2p1_${val}`, kind: "plot", min: w, max: w + 1, step: 0.1, labelStep: 0.5, val, disp: `${w}.${t}` };
        }
        const w = rng.int(0, 3), t = rng.int(1, 8), h = rng.int(1, 9);
        const min = +(w + t / 10).toFixed(1), max = +(min + 0.1).toFixed(1);
        const val = +(min + h / 100).toFixed(2);
        return { id: `4b_l2p2_${val}`, kind: "plot", min, max, step: 0.01, labelStep: 0.05, val, disp: `${w}.${t}${h}` };
      });
      const l3 = ctx.gen(5, (rng, i) => {
        if (i < 2) {
          // Zoomed thousandths number line (e.g., 0.34 to 0.35), read marked point
          const t = rng.int(1, 8), h = rng.int(1, 8), th = rng.int(1, 9);
          const min = +(t / 10 + h / 100).toFixed(2);
          const max = +(min + 0.01).toFixed(2);
          const val = +(min + th / 1000).toFixed(3);
          const disp = `0.${t}${h}${th}`;
          return { id: `4b_l3r_${disp}`, kind: "read", min, max, step: 0.001, labelStep: 0.005, val, disp, labels: { 0: `0.${t}${h}`, 5: `0.${t}${h}5`, 10: max.toFixed(2) } };
        }
        if (i === 2) {
          // Interactive plot on thousandths number line!
          const t = rng.int(1, 8), h = rng.int(1, 8), th = rng.int(1, 9);
          const min = +(t / 10 + h / 100).toFixed(2);
          const max = +(min + 0.01).toFixed(2);
          const val = +(min + th / 1000).toFixed(3);
          const disp = `0.${t}${h}${th}`;
          return { id: `4b_l3p_${disp}`, kind: "plot", min, max, step: 0.001, labelStep: 0.005, val, disp, labels: { 0: `0.${t}${h}`, 5: `0.${t}${h}5`, 10: max.toFixed(2) } };
        }
        // Place-value chart model through thousandths
        const ones = rng.int(0, 6), t = rng.int(0, 9), h = rng.int(0, 9), th = rng.int(1, 9);
        const disp = `${ones}.${t}${h}${th}`;
        return { id: `4b_l3pv_${disp}`, kind: "pv", ones, t, h, th, disp };
      });

      l1.forEach((p, i) => ctx.rec(1, i + 1, p.interactive ? `Shade ${p.dec} on the hundredths grid` : `Decimal shown by ${p.h}/100 grid`, p.dec));
      l2.forEach((p, i) => ctx.rec(2, i + 1, p.kind === "read" ? `Read decimal on number line (${p.min} to ${p.max})` : `Plot ${p.disp} on number line`, p.disp));
      l3.forEach((p, i) => ctx.rec(3, i + 1, p.kind === "pv" ? `Decimal from place-value chart (${p.ones} ones, ${p.t} tenths, ${p.h} hundredths, ${p.th} thousandths)` : `${p.kind === "read" ? "Read" : "Plot"} ${p.disp} on thousandths number line`, p.disp));

      const s1 = sh(ctx, 1, "Model Decimals on Hundredths Grids", "Read & Click to Shade",
        "Write the decimal shown in 1–3. For 4–6, click squares on the grid to shade the given decimal.",
        k => grid(l1.map((p, i) => qcell(i + 1,
          p.interactive ? `Click squares to shade <b>${p.dec}</b>:` : `Write the decimal shown:`,
          `<div style="display:flex;flex-direction:column;align-items:center;gap:5px">` +
          hundredGridSvg(p.h, { size: 84, interactive: p.interactive, key: k }) +
          (p.interactive ? `<span class="small">(${p.h} squares)</span>`.replace(String(p.h), k ? String(p.h) : "click squares") : `<div class="qrow">Decimal: ${inp(k, p.ans, { disp: p.dec, w: "78px" })}</div>`) +
          `</div>`, true
        )), 2),
        `3 columns (30) + 4 squares = <b>0.34</b>`
      );
      const s2 = sh(ctx, 2, "Decimals on Number Lines", "Tenths & Hundredths",
        "Write the decimal marked by the dot in 1–3. Click on the number line to plot each decimal in 4–5.",
        k => vlist(l2.map((p, i) =>
          p.kind === "read"
            ? `<div class="qhead"><span class="qn">${i + 1})</span><span>Write the decimal at point <b>P</b>: ${inp(k, p.disp, { w: "80px" })}</span></div>` +
              `<div class="qbody center">${numberLineSvg({ min: p.min, max: p.max, step: p.step, labelStep: p.labelStep, w: 420, h: 46, marks: [{ v: p.val, label: "P", color: "#1d4ed8" }] })}</div>`
            : `<div class="qhead"><span class="qn">${i + 1})</span><span>Click the number line to plot <b>${p.disp}</b>:</span></div>` +
              `<div class="qbody center">${numberLineSvg({ min: p.min, max: p.max, step: p.step, labelStep: p.labelStep, w: 420, h: 46, interactive: true, key: k, ans: [p.val], showVal: true })}</div>`
        )),
        `Between 0.4 and 0.5, each small tick is <b>0.01</b> (one hundredth).`
      );
      const s3 = sh(ctx, 3, "Representing Thousandths With Models", "Zoomed Number Lines & Place-Value Charts",
        "Read the thousandths point in 1–2, click to plot the thousandths point in 3, and read the place-value models in 4–5.",
        k => vlist(l3.map((p, i) => {
          if (p.kind === "read") {
            return `<div class="qhead"><span class="qn">${i + 1})</span><span>Write the decimal at point <b>A</b>: ${inp(k, p.disp, { w: "86px" })}</span></div>` +
              `<div class="qbody center">${numberLineSvg({ min: p.min, max: p.max, step: p.step, labelStep: p.labelStep, w: 430, h: 46, labels: p.labels, marks: [{ v: p.val, label: "A", color: "#1d4ed8" }] })}</div>`;
          }
          if (p.kind === "plot") {
            return `<div class="qhead"><span class="qn">${i + 1})</span><span>Click the number line to plot <b>${p.disp}</b>:</span></div>` +
              `<div class="qbody center">${numberLineSvg({ min: p.min, max: p.max, step: p.step, labelStep: p.labelStep, w: 430, h: 46, labels: p.labels, interactive: true, key: k, ans: [p.val], showVal: true })}</div>`;
          }
          return `<div class="qhead"><span class="qn">${i + 1})</span><span>Write the decimal shown in the place-value chart: ${inp(k, p.disp, { w: "92px" })}</span></div>` +
            `<table class="dtab"><tr><th>Ones</th><th>·</th><th>Tenths</th><th>Hundredths</th><th>Thousandths</th></tr>` +
            `<tr><td>${"●".repeat(p.ones) || "—"}</td><td><b>.</b></td><td>${"●".repeat(p.t) || "—"}</td><td>${"●".repeat(p.h) || "—"}</td><td>${"●".repeat(p.th)}</td></tr></table>`;
        })),
        `Between 0.34 and 0.35, each small tick is <b>0.001</b> (one thousandth).`
      );
      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // =========================================================================
  // 4.NS.4.c — Read and write decimals through thousandths (standard/word/expanded)
  // =========================================================================
  register({
    code: "4.NS.4.c",
    strand: "NS",
    title: "Decimal Standard, Word & Expanded Form",
    levels: ["Tenths & Hundredths Forms", "Thousandths Standard & Word Form", "Expanded Form Through Thousandths"],
    build(ctx) {
      const l1 = ctx.gen(6, (rng, i) => {
        const w = rng.int(0, 19);
        const places = rng.pick([1, 2, 2]);
        const f = places === 1 ? rng.int(1, 9) : rng.int(1, 99);
        if (places === 2 && f % 10 === 0) return null;
        const dec = fmtDecInt(w, f, places);
        return { id: `4c_l1_${dec}_${i < 3}`, dec, word: decWord(dec), toStd: i < 3 };
      });
      const l2 = ctx.gen(5, (rng, i) => {
        const w = rng.int(0, 25);
        const f = rng.int(1, 999);
        if (f % 10 === 0) return null;
        const dec = fmtDecInt(w, f, 3);
        return { id: `4c_l2_${dec}_${i}`, dec, word: decWord(dec), toStd: i < 3 };
      });
      const l3 = ctx.gen(5, (rng, i) => {
        const w = rng.int(1, 49);
        const d1 = rng.pick([0, rng.int(1, 9)]), d2 = rng.pick([0, rng.int(1, 9)]), d3 = rng.int(1, 9);
        if (d1 === 0 && d2 === 0) return null;
        const dec = `${w}.${d1}${d2}${d3}`;
        const expD = decExpanded(dec), expF = decExpandedFrac(dec);
        return { id: `4c_l3_${dec}_${i}`, dec, expD, expF, word: decWord(dec), kind: i < 2 ? "toExp" : i < 4 ? "fromExp" : "wordToStd" };
      });

      l1.forEach((p, i) => ctx.rec(1, i + 1, p.toStd ? `Standard form of "${p.word}"` : `Word form of ${p.dec}`, p.toStd ? p.dec : p.word));
      l2.forEach((p, i) => ctx.rec(2, i + 1, p.toStd ? `Standard form of "${p.word}"` : `Word form of ${p.dec}`, p.toStd ? p.dec : p.word));
      l3.forEach((p, i) => ctx.rec(3, i + 1, p.kind === "toExp" ? `Expanded form of ${p.dec}` : p.kind === "fromExp" ? `Standard form of ${p.expD}` : `Standard form of "${p.word}"`, p.kind === "toExp" ? p.expD : p.dec));

      const s1 = sh(ctx, 1, "Reading & Writing Decimals", "Tenths and Hundredths",
        "Write the standard decimal for 1–3, and write the word form for 4–6.",
        k => grid(l1.map((p, i) => qcell(i + 1,
          p.toStd ? `<i>${p.word}</i>` : `<span class="big-eq">${p.dec}</span>`,
          p.toStd
            ? `<div class="qrow">Standard: ${inp(k, p.dec, { w: "100px" })}</div>`
            : `<div class="qrow" style="width:100%">${inp(k, p.word, { w: "96%", ph: "Type word form…" })}</div>`
        )), 2),
        `<i>four and seven hundredths</i> ↔ <b>4.07</b>`
      );
      const s2 = sh(ctx, 2, "Decimals Through Thousandths", "Standard & Word Form",
        "Write the standard decimal in 1–3, and write the word form in 4–5.",
        k => vlist(l2.map((p, i) =>
          p.toStd
            ? `<div class="qhead"><span class="qn">${i + 1})</span><span><i>${p.word}</i></span></div>` +
              `<div class="qrow">Standard form: ${inp(k, p.dec, { w: "120px" })}</div>`
            : `<div class="qhead"><span class="qn">${i + 1})</span><span>Write <b class="big-eq">${p.dec}</b> in word form:</span></div>` +
              `<div class="qrow" style="width:100%">${inp(k, p.word, { w: "98%", ph: "Type word form…" })}</div>`
        )),
        `<b>6.042</b> → <i>six and forty-two thousandths</i>`
      );
      const s3 = sh(ctx, 3, "Expanded Form Through Thousandths", "Standard, Expanded & Word Forms",
        "Write expanded form in 1–2 (e.g. 5 + 0.3 + 0.008), and convert to standard decimal form in 3–5.",
        k => vlist(l3.map((p, i) => {
          if (p.kind === "toExp") {
            return `<div class="qhead"><span class="qn">${i + 1})</span><span>Write <b>${p.dec}</b> in expanded form:</span></div>` +
              `<div class="qrow" style="width:100%">${inp(k, `${p.expD}||${p.expF}`, { disp: p.expD, w: "96%", ph: "e.g. 10 + 4 + 0.2 + 0.007" })}</div>`;
          }
          if (p.kind === "fromExp") {
            return `<div class="qhead"><span class="qn">${i + 1})</span><span>Standard form of <b>${p.expD}</b>: ${inp(k, p.dec, { w: "120px" })}</span></div>`;
          }
          return `<div class="qhead"><span class="qn">${i + 1})</span><span>Standard form of <i>${p.word}</i>: ${inp(k, p.dec, { w: "120px" })}</span></div>`;
        })),
        `12.409 = <b>10 + 2 + 0.4 + 0.009</b>`
      );
      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // =========================================================================
  // 4.NS.4.d — Identify place and value of each digit in decimals
  // =========================================================================
  register({
    code: "4.NS.4.d",
    strand: "NS",
    title: "Place & Value of Decimal Digits",
    levels: ["Tenths & Hundredths Place/Value", "Through Thousandths Place/Value", "Decimal Place-Value Riddles"],
    build(ctx) {
      const l1 = ctx.gen(6, rng => {
        const w = rng.int(1, 29), t = rng.int(1, 9), h = rng.int(1, 9);
        const s = `${w}.${t}${h}`;
        const dot = s.indexOf(".");
        const idx = rng.pick([dot - 1, dot + 1, dot + 2]);
        const u = underlineDec(s, idx);
        return { id: `4d_l1_${s}_${idx}`, s, u };
      });
      const l2 = ctx.gen(6, rng => {
        const w = rng.int(1, 99), t = rng.int(0, 9), h = rng.int(0, 9), th = rng.int(1, 9);
        const s = `${w}.${t}${h}${th}`;
        const dot = s.indexOf(".");
        const cands = [dot + 1, dot + 2, dot + 3].filter(i => s[i] !== "0");
        const idx = rng.pick(cands);
        const u = underlineDec(s, idx);
        return { id: `4d_l2_${s}_${idx}`, s, u };
      });
      const l3 = ctx.gen(6, (rng, i) => {
        if (i < 3) {
          const o = rng.int(1, 9), t = rng.int(0, 9), h = rng.int(0, 9), th = rng.int(1, 9);
          const ans = `${o}.${t}${h}${th}`;
          return {
            id: `4d_l3r_${ans}`,
            kind: "inp",
            prompt: `Build the decimal: <b>${o}</b> ones, <b>${t}</b> tenths, <b>${h}</b> hundredths, <b>${th}</b> thousandths.`,
            ans
          };
        }
        const d = rng.int(2, 9);
        const placeIdx = rng.pick([1, 2, 3]); // 1=tenths, 2=hundredths, 3=thousandths
        const placeName = DEC_PLACES_RIGHT[placeIdx - 1];
        const mk = pos => {
          const arr = [rng.int(1, 9), rng.int(1, 9), rng.int(1, 9), rng.int(1, 9)].map(x => x === d ? ((x % 8) + 1 === d ? 1 : (x % 8) + 1) : x);
          arr[pos] = d;
          return `${arr[0]}.${arr[1]}${arr[2]}${arr[3]}`;
        };
        const corr = mk(placeIdx);
        const opts = rng.shuffle([corr, ...[0, 1, 2, 3].filter(p => p !== placeIdx).map(mk)]);
        return {
          id: `4d_l3c_${d}_${placeIdx}_${corr}`,
          kind: "choice",
          prompt: `Which decimal has a <b>${d}</b> in the <b>${placeName}</b> place?`,
          opts, ansIdx: opts.indexOf(corr), ans: corr
        };
      });

      l1.forEach((p, i) => ctx.rec(1, i + 1, `Place & value of underlined digit in ${p.u.plain}`, `${p.u.place}; ${p.u.valStr}`));
      l2.forEach((p, i) => ctx.rec(2, i + 1, `Place & value of underlined digit in ${p.u.plain}`, `${p.u.place}; ${p.u.valStr}`));
      l3.forEach((p, i) => ctx.rec(3, i + 1, p.prompt.replace(/<[^>]+>/g, ""), p.ans));

      const s1 = sh(ctx, 1, "Decimal Place & Digit Value", "Ones, Tenths & Hundredths",
        "Write the <b>place name</b> and the <b>value</b> of each underlined digit.",
        k => grid(l1.map((p, i) => qcell(i + 1, `<span class="big-eq">${p.u.html}</span>`,
          `<div class="qrow">Place: ${inp(k, p.u.place, { w: "115px" })}</div>` +
          `<div class="qrow">Value: ${inp(k, p.u.valAlts, { disp: p.u.valStr, w: "96px" })}</div>`
        )), 2),
        `In 14.3<u>7</u>: Place = <b>hundredths</b>, Value = <b>0.07</b>`
      );
      const s2 = sh(ctx, 2, "Place & Value Through Thousandths", "Identifying Decimal Digits",
        "State the place name and value (as a decimal like <b>0.005</b> or fraction <b>5/1000</b>) of each underlined digit.",
        k => grid(l2.map((p, i) => qcell(i + 1, `<span class="big-eq">${p.u.html}</span>`,
          `<div class="qrow">Place: ${inp(k, p.u.place, { w: "120px" })}</div>` +
          `<div class="qrow">Value: ${inp(k, p.u.valAlts, { disp: p.u.valStr, w: "100px" })}</div>`
        )), 2),
        `In 8.20<u>6</u>: Place = <b>thousandths</b>, Value = <b>0.006</b>`
      );
      const s3 = sh(ctx, 3, "Decimal Place-Value Riddles", "Building & Identifying Thousandths",
        "Build each decimal from place-value clues in 1–3, then select the matching decimal in 4–6.",
        k => grid(l3.map((p, i) => qcell(i + 1, `<span style="font-size:10.8pt">${p.prompt}</span>`,
          p.kind === "inp"
            ? `<div class="qrow">Decimal: ${inp(k, p.ans, { w: "105px" })}</div>`
            : choice(k, p.opts, p.ansIdx)
        )), 2),
        `3 ones, 0 tenths, 4 hundredths, 9 thousandths → <b>3.049</b>`
      );
      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // =========================================================================
  // 4.NS.4.e — Compare and order up to four decimals through thousandths
  // =========================================================================
  register({
    code: "4.NS.4.e",
    strand: "NS",
    title: "Compare & Order Decimals Through Thousandths",
    levels: ["Compare Tenths & Hundredths", "Compare & Order Thousandths", "Real-World Decimal Comparisons"],
    build(ctx) {
      const l1 = ctx.gen(6, (rng, i) => {
        if (i === 2) {
          const t = rng.int(1, 9);
          return { id: `4e_l1eq_${t}`, a: `0.${t}`, b: `0.${t}0`, va: t * 10, vb: t * 10, sym: "=", showGrid: true };
        }
        const va = rng.int(5, 95), vb = rng.int(5, 95);
        if (va === vb) return null;
        const fmt = v => (v % 10 === 0 && rng.int(0, 1)) ? `0.${v / 10}` : `0.${String(v).padStart(2, "0")}`;
        return { id: `4e_l1_${va}_${vb}`, a: fmt(va), b: fmt(vb), va, vb, sym: cmpSym(va, vb), showGrid: i < 2 };
      });
      const l2c = ctx.gen(4, (rng, i) => {
        const w = rng.int(0, 9);
        const t = rng.int(0, 8);
        if (i === 3) {
          const h = rng.int(1, 9);
          return { id: `4e_l2eq_${w}_${t}_${h}`, a: `${w}.${t}${h}`, b: `${w}.${t}${h}0`, sym: "=" };
        }
        const aInt = w * 1000 + t * 100 + rng.int(1, 99);
        const bInt = w * 1000 + t * 100 + rng.int(1, 99);
        if (aInt === bInt) return null;
        const fmt = x => {
          const f = String(x % 1000).padStart(3, "0").replace(/0$/, "");
          return `${Math.floor(x / 1000)}.${f}`;
        };
        return { id: `4e_l2c_${aInt}_${bInt}`, a: fmt(aInt), b: fmt(bInt), sym: cmpSym(aInt, bInt) };
      });
      const l2o = ctx.gen(2, (rng, i) => {
        const w = rng.int(0, 6), t = rng.int(1, 8);
        const set = new Set();
        while (set.size < 4) set.add(w * 1000 + t * 100 + rng.int(1, 99));
        const desc = i === 1;
        const sortedInts = [...set].sort((a, b) => desc ? b - a : a - b);
        const fmt = x => {
          const f = String(x % 1000).padStart(3, "0");
          return (x % 10 === 0) ? `${Math.floor(x / 1000)}.${f.slice(0, 2)}` : `${Math.floor(x / 1000)}.${f}`;
        };
        const sorted = sortedInts.map(fmt);
        return { id: `4e_l2o_${sortedInts.join("_")}_${desc}`, items: ensureShuffled(rng, sorted), sorted, dir: desc ? "Greatest → Least" : "Least → Greatest" };
      });
      const l3 = ctx.gen(1, rng => {
        const runners = pickNames(rng, 4);
        const base = rng.int(11, 16) * 1000;
        const tSet = new Set();
        while (tSet.size < 4) tSet.add(base + rng.int(105, 895));
        const times = [...tSet];
        const fmtT = x => `${Math.floor(x / 1000)}.${String(x % 1000).padStart(3, "0")}`;
        const timeStrs = times.map(fmtT);
        const sortedFast = [...times].sort((a, b) => a - b).map(fmtT);
        const fastIdx = times.indexOf(Math.min(...times));
        // Second ordering: rainfall in inches Greatest -> Least
        const rSet = new Set();
        const rBase = rng.int(1, 4) * 1000;
        while (rSet.size < 4) rSet.add(rBase + rng.int(15, 985));
        const rainDesc = [...rSet].sort((a, b) => b - a).map(fmtT);
        return {
          id: `4e_l3_${times.join("_")}_${rainDesc[0]}`,
          runners, times, timeStrs,
          ordFastItems: ensureShuffled(rng, sortedFast), sortedFast,
          fastRunner: runners[fastIdx], fastIdx,
          rainItems: ensureShuffled(rng, rainDesc), rainDesc
        };
      })[0];

      l1.forEach((p, i) => ctx.rec(1, i + 1, `${p.a} ___ ${p.b}`, p.sym));
      l2c.forEach((p, i) => ctx.rec(2, i + 1, `${p.a} ___ ${p.b}`, p.sym));
      l2o.forEach((p, i) => ctx.rec(2, i + 5, `Order ${p.dir}: ${p.items.join(", ")}`, p.sorted.join(", ")));
      ctx.rec(3, 1, `Compare ${l3.runners[0]} (${l3.timeStrs[0]} s) vs ${l3.runners[1]} (${l3.timeStrs[1]} s)`, cmpSym(l3.times[0], l3.times[1]));
      ctx.rec(3, 2, `Order race times Least→Greatest (fastest first)`, l3.sortedFast.join(", "));
      ctx.rec(3, 3, `Who won the race (fastest/least time)?`, l3.fastRunner);
      ctx.rec(3, 4, `Order rainfall totals Greatest→Least`, l3.rainDesc.join(", "));

      const s1 = sh(ctx, 1, "Compare Decimals (Tenths & Hundredths)", "Using <, =, and >",
        "Click each circle to choose <b>&lt;</b>, <b>=</b>, or <b>&gt;</b>. Use the hundredths grids to help on 1–3.",
        k => grid(l1.map((p, i) => qcell(i + 1, "",
          `<div style="display:flex;flex-direction:column;align-items:center;gap:4px">` +
          (p.showGrid ? `<div class="qrow">${hundredGridSvg(p.va, { size: 68 })} ${hundredGridSvg(p.vb, { size: 68 })}</div>` : "") +
          `<div class="qrow" style="font-size:13.5pt;font-weight:700">${p.a} ${cmp(k, p.sym)} ${p.b}</div></div>`, true
        )), 2),
        `<b>0.4</b> <span class="cmp-circ key">=</span> <b>0.40</b> (trailing zeros do not change value)`
      );
      const s2 = sh(ctx, 2, "Compare & Order Through Thousandths", "Up to Four Decimals",
        "Compare each pair in Part A, then drag or click the tiles to order each set in Part B.",
        k => `<div class="box">` +
          `<div class="part">Part A <span class="pd">Click each circle to select &lt;, =, or &gt;</span></div>` +
          grid(l2c.map((p, i) => qcell(i + 1, "",
            `<div class="qrow" style="font-size:13.5pt;font-weight:700">${p.a} ${cmp(k, p.sym)} ${p.b}</div>`, true
          )), 2) +
          `<div class="part">Part B <span class="pd">Order the four decimals</span></div>` +
          vlist(l2o.map((p, i) =>
            `<div class="qhead"><span class="qn">${i + 5})</span><span>Order <b>${p.dir}</b>:</span></div>` + ord(k, p.items, p.sorted, p.dir)
          )) + `</div>`,
        `Line up decimal points and annex zeros: 3.4 = 3.400 &gt; 3.395`
      );
      const s3 = sh(ctx, 3, "Decimal Comparisons in Track & Weather", "Thousandths Applications",
        "Use the 100-meter dash times (in seconds) for 1–3, then order the monthly rainfall data in 4.",
        k => `<div class="box">` +
          `<table class="dtab" style="width:100%"><tr><th>Runner</th>${l3.runners.map(r => `<th>${r}</th>`).join("")}</tr>` +
          `<tr><td><b>Time (sec)</b></td>${l3.timeStrs.map(t => `<td>${t}</td>`).join("")}</tr></table>` +
          vlist([
            `<div class="qhead"><span class="qn">1)</span><span>Compare ${l3.runners[0]} and ${l3.runners[1]}: &nbsp; <b>${l3.timeStrs[0]}</b> ${cmp(k, cmpSym(l3.times[0], l3.times[1]))} <b>${l3.timeStrs[1]}</b></span></div>`,
            `<div class="qhead"><span class="qn">2)</span><span>Order all four times from <b>Least → Greatest</b> (fastest to slowest):</span></div>` + ord(k, l3.ordFastItems, l3.sortedFast, "Least → Greatest"),
            `<div class="qhead"><span class="qn">3)</span><span>Which runner finished <b>first</b> (fastest time)?</span></div>` + choice(k, l3.runners, l3.fastIdx),
            `<div class="qhead"><span class="qn">4)</span><span><b>Monthly Rainfall (inches)</b> — Order from <b>Greatest → Least</b>:</span></div>` + ord(k, l3.rainItems, l3.rainDesc, "Greatest → Least")
          ]) + `</div>`,
        `In a race, the <b>least</b> time is the fastest runner!`
      );
      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // =========================================================================
  // 4.NS.4 — Parent Overview: Decimals through thousandths
  // =========================================================================
  register({
    code: "4.NS.4",
    strand: "NS",
    title: "Decimals Through Thousandths Review",
    parent: ["4.NS.4.a", "4.NS.4.b", "4.NS.4.c", "4.NS.4.d", "4.NS.4.e"],
    levels: ["Foundational (Tenths & Hundredths)", "Grade-Level (Through Thousandths)", "Applied Thousandths Mastery"],
    build(ctx) {
      const l1 = ctx.gen(1, rng => {
        const g1 = rng.int(12, 88), g2 = rng.int(15, 85);
        const w3 = rng.int(1, 9), f3 = rng.int(11, 99);
        if (f3 % 10 === 0) return null;
        const d3 = `${w3}.${f3}`;
        const d4 = `${rng.int(1, 9)}.${rng.int(1, 9)}${rng.int(1, 9)}`;
        const u4 = underlineDec(d4, rng.pick([2, 3]));
        const m5 = rng.int(2, 9);
        const c6a = rng.int(12, 89), c6b = rng.int(12, 89);
        if (c6a === c6b) return null;
        return { id: `4_l1_${g1}_${g2}_${d3}_${d4}`, g1, g2, d3, w3str: decWord(d3), u4, m5, c6a, c6b };
      })[0];

      const l2 = ctx.gen(1, rng => {
        const w = rng.int(1, 5), t = rng.int(1, 8), h = rng.int(1, 9);
        const min = +(w + t / 10).toFixed(1), max = +(min + 0.1).toFixed(1), val = +(min + h / 100).toFixed(2);
        const disp1 = `${w}.${t}${h}`;
        const f2 = rng.int(11, 989); if (f2 % 10 === 0) return null;
        const d2 = `${rng.int(1, 15)}.${String(f2).padStart(3, "0")}`;
        const d3 = `${rng.int(1, 9)}.${rng.int(1, 9)}${rng.int(0, 9)}${rng.int(1, 9)}`;
        const u3 = underlineDec(d3, 4); // thousandths
        const k4 = rng.int(2, 9);
        const oBase = rng.int(2, 7) * 1000 + rng.int(1, 7) * 100;
        const oSet = new Set(); while (oSet.size < 4) oSet.add(oBase + rng.int(5, 95));
        const oSorted = [...oSet].sort((a, b) => a - b).map(x => `${Math.floor(x / 1000)}.${String(x % 1000).padStart(3, "0")}`);
        return { id: `4_l2_${disp1}_${d2}_${d3}`, min, max, val, disp1, d2, word2: decWord(d2), u3, k4, oItems: ensureShuffled(rng, oSorted), oSorted };
      })[0];

      const l3 = ctx.gen(1, rng => {
        const d1 = `${rng.int(2, 9)}.${rng.int(1, 9)}0${rng.int(1, 9)}`;
        const t = rng.int(2, 8), h = rng.int(1, 8), th = rng.int(1, 9);
        const min = +(t / 10 + h / 100).toFixed(2), max = +(min + 0.01).toFixed(2), val = +(min + th / 1000).toFixed(3);
        const disp2 = `0.${t}${h}${th}`;
        const dig = rng.int(2, 8), o = rng.int(1, 9); if (o === dig) return null;
        const nA = `${o}.${dig}1`, nB = `${o}.1${dig}`;
        const base = rng.int(1, 5) * 1000 + rng.int(2, 7) * 100;
        const set = new Set(); while (set.size < 4) set.add(base + rng.int(11, 98));
        const desc = [...set].sort((a, b) => b - a).map(x => `${Math.floor(x / 1000)}.${String(x % 1000).padStart(3, "0")}`);
        return {
          id: `4_l3_${d1}_${disp2}_${dig}_${desc[0]}`,
          d1, exp1: decExpanded(d1), exp1f: decExpandedFrac(d1),
          min, max, val, disp2, labels2: { 0: `0.${t}${h}`, 5: `0.${t}${h}5`, 10: max.toFixed(2) },
          dig, nA, nB, oItems: ensureShuffled(rng, desc), desc
        };
      })[0];

      ctx.rec(1, 1, `Decimal for ${l1.g1}/100 grid`, `0.${String(l1.g1).padStart(2, "0")}`);
      ctx.rec(1, 2, `Shade 0.${String(l1.g2).padStart(2, "0")}`, `0.${String(l1.g2).padStart(2, "0")}`);
      ctx.rec(1, 3, `Standard form of "${l1.w3str}"`, l1.d3);
      ctx.rec(1, 4, `Place & value of underlined digit in ${l1.u4.plain}`, `${l1.u4.place}; ${l1.u4.valStr}`);
      ctx.rec(1, 5, `${l1.m5} tenths = ___ hundredths`, String(l1.m5 * 10));
      ctx.rec(1, 6, `0.${l1.c6a} ___ 0.${l1.c6b}`, cmpSym(l1.c6a, l1.c6b));

      ctx.rec(2, 1, `Plot ${l2.disp1} on the number line`, l2.disp1);
      ctx.rec(2, 2, `Standard form of "${l2.word2}"`, l2.d2);
      ctx.rec(2, 3, `Place & value of underlined digit in ${l2.u3.plain}`, `${l2.u3.place}; ${l2.u3.valStr}`);
      ctx.rec(2, 4, `10 times 0.00${l2.k4}`, `0.0${l2.k4}`);
      ctx.rec(2, 5, `Order Least→Greatest: ${l2.oItems.join(", ")}`, l2.oSorted.join(", "));

      ctx.rec(3, 1, `Expanded form of ${l3.d1}`, l3.exp1);
      ctx.rec(3, 2, `Plot ${l3.disp2} on thousandths number line`, l3.disp2);
      ctx.rec(3, 3, `How many times greater is ${l3.dig} in ${l3.nA} than in ${l3.nB}?`, "10");
      ctx.rec(3, 4, `Order Greatest→Least: ${l3.oItems.join(", ")}`, l3.desc.join(", "));

      const s1 = sh(ctx, 1, "Decimals Review (Tenths & Hundredths)", "Models, Forms & Place Value",
        "Read and shade grids, write decimals, identify place value, and compare.",
        k => grid([
          qcell(1, "Write the decimal shown:", `<div style="display:flex;flex-direction:column;align-items:center;gap:4px">${hundredGridSvg(l1.g1, { size: 78 })} ${inp(k, `0.${String(l1.g1).padStart(2, "0")}`, { w: "74px" })}</div>`, true),
          qcell(2, `Shade <b>0.${String(l1.g2).padStart(2, "0")}</b>:`, hundredGridSvg(l1.g2, { size: 78, interactive: true, key: k }), true),
          qcell(3, `Write in standard form: <i>${l1.w3str}</i>`, `<div class="qrow">${inp(k, l1.d3, { w: "96px" })}</div>`, true),
          qcell(4, `In <b style="font-size:14pt">${l1.u4.html}</b>, find place & value:`, `<div class="qrow">Place: ${inp(k, l1.u4.place, { w: "105px" })} &nbsp; Val: ${inp(k, l1.u4.valAlts, { disp: l1.u4.valStr, w: "72px" })}</div>`),
          qcell(5, `<b>${l1.m5}</b> tenths = ___ hundredths`, `<div class="qrow">${inp(k, String(l1.m5 * 10), { w: "72px" })}</div>`, true),
          qcell(6, "Compare:", `<div class="qrow" style="font-size:14pt;font-weight:700">0.${l1.c6a} ${cmp(k, cmpSym(l1.c6a, l1.c6b))} 0.${l1.c6b}</div>`, true)
        ], 2),
        `10 hundredths = 1 tenth, and 0.5 = 0.50`
      );
      const s2 = sh(ctx, 2, "Decimals Through Thousandths Review", "Plot, Read, Place Value & Order",
        "Complete each decimal task through the thousandths place.",
        k => vlist([
          `<div class="qhead"><span class="qn">1)</span><span>Click the number line to plot <b>${l2.disp1}</b>:</span></div>` +
            `<div class="qbody center">${numberLineSvg({ min: l2.min, max: l2.max, step: 0.01, labelStep: 0.05, w: 420, h: 46, interactive: true, key: k, ans: [l2.val], showVal: true })}</div>`,
          `<div class="qhead"><span class="qn">2)</span><span>Write <i>${l2.word2}</i> in standard form: ${inp(k, l2.d2, { w: "110px" })}</span></div>`,
          `<div class="qhead"><span class="qn">3)</span><span>In <b>${l2.u3.html}</b>, Place: ${inp(k, l2.u3.place, { w: "115px" })} &nbsp; Value: ${inp(k, l2.u3.valAlts, { disp: l2.u3.valStr, w: "86px" })}</span></div>`,
          `<div class="qhead"><span class="qn">4)</span><span>10 times as much as <b>0.00${l2.k4}</b> is: ${inp(k, `0.0${l2.k4}`, { w: "84px" })}</span></div>`,
          `<div class="qhead"><span class="qn">5)</span><span>Order <b>Least → Greatest</b>:</span></div>` + ord(k, l2.oItems, l2.oSorted)
        ]),
        `Thousandths is the third place to the right of the decimal point.`
      );
      const s3 = sh(ctx, 3, "Thousandths Mastery & Applications", "Expanded Form, Number Line & Ordering",
        "Apply expanded form, zoomed thousandths number lines, 10× reasoning, and ordering.",
        k => vlist([
          `<div class="qhead"><span class="qn">1)</span><span>Write <b>${l3.d1}</b> in expanded form: ${inp(k, `${l3.exp1}||${l3.exp1f}`, { disp: l3.exp1, w: "240px" })}</span></div>`,
          `<div class="qhead"><span class="qn">2)</span><span>Click the zoomed number line to plot <b>${l3.disp2}</b>:</span></div>` +
            `<div class="qbody center">${numberLineSvg({ min: l3.min, max: l3.max, step: 0.001, labelStep: 0.005, w: 430, h: 46, labels: l3.labels2, interactive: true, key: k, ans: [l3.val], showVal: true })}</div>`,
          `<div class="qhead"><span class="qn">3)</span><span>The <b>${l3.dig}</b> in <b>${l3.nA}</b> is ${inp(k, "10", { w: "62px" })} times greater than the <b>${l3.dig}</b> in <b>${l3.nB}</b>.</span></div>`,
          `<div class="qhead"><span class="qn">4)</span><span>Order these lab measurements (grams) from <b>Greatest → Least</b>:</span></div>` + ord(k, l3.oItems, l3.desc, "Greatest → Least")
        ]),
        `Remember: 0.345 is halfway between 0.34 and 0.35.`
      );
      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // =========================================================================
  // 4.NS.5.a — Represent fractions & mixed numbers as decimals (2,4,5,10,100)
  // =========================================================================
  register({
    code: "4.NS.5.a",
    strand: "NS",
    title: "Fractions & Mixed Numbers as Decimals",
    levels: ["Benchmark Fractions → Decimals", "Mixed Numbers → Decimals", "Two-Way Conversions & Word Problems"],
    build(ctx) {
      const l1 = ctx.gen(8, rng => {
        const p = genNS5Pair(rng, true, 0);
        return { id: `5a_l1_${p.n}_${p.d}`, ...p };
      });
      const l2 = ctx.gen(8, rng => {
        const p = genNS5Pair(rng, true, 9);
        return { id: `5a_l2_${p.w}_${p.n}_${p.d}`, ...p };
      });
      const l3 = ctx.gen(6, (rng, i) => {
        if (i < 3) {
          // Decimal to fraction/mixed number
          const p = genNS5Pair(rng, true, 5);
          const fAns = p.w ? `${p.w} ${p.n}/${p.d}||${p.w * p.d + p.n}/${p.d}` : `${p.n}/${p.d}`;
          const fDisp = p.w ? `${p.w} ${p.n}/${p.d}` : `${p.n}/${p.d}`;
          return { id: `5a_l3d_${p.w}_${p.n}_${p.d}`, kind: "d2f", ...p, fAns, fDisp };
        }
        const p = genNS5Pair(rng, false, 6);
        const [name] = pickNames(rng, 1);
        const ctxItem = rng.pick(["meters of rope", "miles on a bike trail", "liters of water", "kilograms of apples", "hours reading"]);
        return {
          id: `5a_l3w_${p.w}_${p.n}_${p.d}_${ctxItem}`,
          kind: "word",
          ...p,
          prompt: `${name} measured <b>${mixed(p.w, p.n, p.d)}</b> ${ctxItem}. Write this measurement as a decimal:`
        };
      });

      l1.forEach((p, i) => ctx.rec(1, i + 1, `Write ${p.n}/${p.d} as a decimal`, p.dec));
      l2.forEach((p, i) => ctx.rec(2, i + 1, `Write ${p.w} ${p.n}/${p.d} as a decimal`, p.dec));
      l3.forEach((p, i) => ctx.rec(3, i + 1, p.kind === "d2f" ? `Write ${p.dec} as a fraction or mixed number` : p.prompt.replace(/<[^>]+>/g, ""), p.kind === "d2f" ? p.fDisp : p.dec));

      const s1 = sh(ctx, 1, "Convert Fractions to Decimals", "Halves, Fourths, Fifths, Tenths & Hundredths",
        "Write an equivalent decimal for each fraction.",
        k => grid(l1.map((p, i) => qcell(i + 1, "",
          `<div class="qrow" style="font-size:14pt;font-weight:700">${frac(p.n, p.d)} = ${inp(k, `${p.dec}||${p.dec2}`, { disp: p.dec, w: "86px" })}</div>`, true
        )), 2),
        `${frac(1, 4)} = <b>0.25</b> &nbsp;|&nbsp; ${frac(3, 5)} = ${frac(6, 10)} = <b>0.6</b> &nbsp;|&nbsp; ${frac(7, 100)} = <b>0.07</b>`
      );
      const s2 = sh(ctx, 2, "Convert Mixed Numbers to Decimals", "Through Hundredths",
        "Write each mixed number as an equivalent decimal.",
        k => grid(l2.map((p, i) => qcell(i + 1, "",
          `<div class="qrow" style="font-size:14pt;font-weight:700">${mixed(p.w, p.n, p.d)} = ${inp(k, `${p.dec}||${p.dec2}`, { disp: p.dec, w: "92px" })}</div>`, true
        )), 2),
        `3 ${frac(3, 4)} = <b>3.75</b> &nbsp;|&nbsp; 2 ${frac(9, 100)} = <b>2.09</b>`
      );
      const s3 = sh(ctx, 3, "Fraction ↔ Decimal Conversions & Stories", "Halves, Fourths, Fifths, Tenths & Hundredths",
        "Write each decimal as a fraction or mixed number in 1–3, then convert each story measurement to a decimal in 4–6.",
        k => grid(l3.map((p, i) => qcell(i + 1,
          p.kind === "d2f" ? `Write <b>${p.dec}</b> as a mixed number:` : `<span style="font-size:10.8pt">${p.prompt}</span>`,
          p.kind === "d2f"
            ? `<div class="qrow">${p.dec} = ${inp(k, p.fAns, { disp: p.fDisp, w: "96px" })}</div>`
            : `<div class="qrow">Decimal: ${inp(k, `${p.dec}||${p.dec2}`, { disp: p.dec, w: "90px" })}</div>`, true
        )), 2),
        `4.6 = <b>4 ${frac(3, 5)}</b> (or 4 ${frac(6, 10)}) &nbsp;|&nbsp; 2 ${frac(1, 5)} m = <b>2.2</b> m`
      );
      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // =========================================================================
  // 4.NS.5.b — Identify and model equivalent fractions and decimals
  // =========================================================================
  register({
    code: "4.NS.5.b",
    strand: "NS",
    title: "Modeling Equivalent Fractions & Decimals",
    levels: ["Shade Grids & Write Equivalents", "Match & Plot Equivalent Values", "Multi-Select & Compare Fractions vs. Decimals"],
    build(ctx) {
      const l1 = ctx.gen(6, rng => {
        const b = rng.pick(NS5_BENCH);
        return { id: `5b_l1_${b.n}_${b.d}`, ...b };
      });
      const l2m = ctx.gen(1, rng => {
        const picked = rng.shuffle(NS5_BENCH).slice(0, 4);
        const rows = picked.map((b, i) => {
          const w = i >= 2 ? rng.int(1, 4) : 0;
          const dec = w ? `${w}.${b.dec.split(".")[1]}` : b.dec;
          return {
            leftHtml: w ? mixed(w, b.n, b.d) : frac(b.n, b.d),
            rightHtml: `<b>${dec}</b>`,
            leftTxt: w ? `${w} ${b.n}/${b.d}` : `${b.n}/${b.d}`,
            rightTxt: dec
          };
        });
        const m = buildMatch(rng, rows);
        return { id: `5b_l2m_${rows.map(r => r.leftTxt).join("_")}`, m };
      })[0];
      const l2p = ctx.gen(2, rng => {
        // Plot a benchmark fraction on a 0–1 decimal number line (step 0.05)
        const b = rng.pick(NS5_BENCH.filter(x => x.pct % 5 === 0));
        return { id: `5b_l2p_${b.n}_${b.d}`, ...b, val: b.pct / 100 };
      });
      const l3m = ctx.gen(2, rng => {
        const fam = rng.pick([
          { f: [1, 2], good: ["0.5", "0.50", "5/10", "50/100"], bad: ["0.05", "1.2", "2/5"] },
          { f: [1, 4], good: ["0.25", "25/100"], bad: ["0.4", "1.4", "0.14", "4/10"] },
          { f: [3, 4], good: ["0.75", "75/100"], bad: ["0.34", "3.4", "0.7", "7/10"] },
          { f: [2, 5], good: ["0.4", "0.40", "4/10", "40/100"], bad: ["0.25", "2.5", "0.04"] },
          { f: [4, 5], good: ["0.8", "0.80", "8/10", "80/100"], bad: ["0.45", "4.5", "0.08"] },
          { f: [3, 5], good: ["0.6", "0.60", "6/10", "60/100"], bad: ["0.35", "3.5", "0.06"] }
        ]);
        const goods = rng.shuffle(fam.good).slice(0, 2);
        const bads = rng.shuffle(fam.bad).slice(0, 2);
        const opts = rng.shuffle([...goods.map(t => ({ t, ok: true })), ...bads.map(t => ({ t, ok: false }))]);
        return {
          id: `5b_l3m_${fam.f.join("_")}_${opts.map(x => x.t).join("_")}`,
          f: fam.f, opts: opts.map(o => o.t),
          ansIdxs: opts.map((o, i) => o.ok ? i : -1).filter(i => i >= 0),
          ansTxt: opts.filter(o => o.ok).map(o => o.t).join(", ")
        };
      });
      const l3c = ctx.gen(4, (rng, i) => {
        const b = rng.pick(NS5_BENCH);
        const w = rng.pick([0, 1, 2]);
        const vFrac = w * 100 + b.pct;
        const vDec = i === 0 ? vFrac : Math.max(5, Math.min(w * 100 + 95, vFrac + rng.pick([-15, -10, -5, 5, 10, 15])));
        const dStr = `${Math.floor(vDec / 100)}.${String(vDec % 100).padStart(2, "0").replace(/0$/, "") || "0"}`;
        return { id: `5b_l3c_${w}_${b.n}_${b.d}_${dStr}`, w, b, dStr, sym: cmpSym(vFrac, vDec) };
      });

      l1.forEach((p, i) => ctx.rec(1, i + 1, `Shade ${p.n}/${p.d} on hundredths grid & write decimal`, p.dec));
      ctx.rec(2, 1, "Match fractions/mixed numbers to equivalent decimals", l2m.m.ansSummary);
      l2p.forEach((p, i) => ctx.rec(2, i + 2, `Plot ${p.n}/${p.d} on the 0–1 decimal number line`, p.dec));
      l3m.forEach((p, i) => ctx.rec(3, i + 1, `Select ALL equivalent to ${p.f[0]}/${p.f[1]}`, p.ansTxt));
      l3c.forEach((p, i) => ctx.rec(3, i + 3, `${mixedTxt(p.w, p.b.n, p.b.d)} ___ ${p.dStr}`, p.sym));

      const s1 = sh(ctx, 1, "Model Equivalent Fractions & Decimals", "Click to Shade Hundredths Grids",
        "Click squares on each 10×10 grid to shade the given fraction, then write its equivalent decimal.",
        k => grid(l1.map((p, i) => qcell(i + 1, `Shade <b>${frac(p.n, p.d)}</b> and write the decimal:`,
          `<div style="display:flex;flex-direction:column;align-items:center;gap:4px">` +
          hundredGridSvg(p.pct, { size: 80, interactive: true, key: k }) +
          `<div class="qrow">Decimal: ${inp(k, `${p.dec}||${p.dec2}`, { disp: p.dec, w: "74px" })}</div></div>`, true
        )), 2),
        `${frac(3, 4)} = 75 hundredths = <b>0.75</b>`
      );
      const s2 = sh(ctx, 2, "Match & Plot Equivalent Fractions and Decimals", "Matching & Number Lines",
        "Connect each fraction or mixed number to its equivalent decimal in Part A, then click to plot on the decimal number line in Part B.",
        k => `<div class="box">` +
          `<div class="part">Part A <span class="pd">Click a left dot then a right dot to connect equivalents</span></div>` +
          match(k, l2m.m.leftHtml, l2m.m.rightHtml, l2m.m.perm) +
          `<div class="part">Part B <span class="pd">Click the 0–1 decimal number line to plot each fraction</span></div>` +
          vlist(l2p.map((p, i) =>
            `<div class="qhead"><span class="qn">${i + 2})</span><span>Plot <b>${frac(p.n, p.d)}</b> on the decimal number line:</span></div>` +
            `<div class="qbody center">${numberLineSvg({ min: 0, max: 1, step: 0.05, labelStep: 0.25, w: 420, h: 46, interactive: true, key: k, ans: [p.val], showVal: true })}</div>`
          )) + `</div>`,
        `Each small tick on a 0–1 line divided into 20 parts is <b>0.05</b>.`
      );
      const s3 = sh(ctx, 3, "Identify & Compare Equivalent Fractions and Decimals", "Multi-Select & Comparisons",
        "Select ALL equivalent forms in 1–2, then compare each fraction and decimal in 3–6.",
        k => `<div class="box">` +
          vlist(l3m.map((p, i) =>
            `<div class="qhead"><span class="qn">${i + 1})</span><span>Select <b>ALL</b> values equivalent to <b>${frac(p.f[0], p.f[1])}</b>:</span></div>` +
            choice(k, p.opts, p.ansIdxs, true)
          )) +
          `<div class="part">Part B <span class="pd">Click each circle to choose &lt;, =, or &gt;</span></div>` +
          grid(l3c.map((p, i) => qcell(i + 3, "",
            `<div class="qrow" style="font-size:13.5pt;font-weight:700">${fracHtmlVal(p.w, p.b.n, p.b.d)} ${cmp(k, p.sym)} ${p.dStr}</div>`, true
          )), 2) + `</div>`,
        `Convert the fraction to a decimal first: 1 ${frac(1, 4)} = 1.25 &lt; 1.3`
      );
      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // =========================================================================
  // 4.NS.5.c — Write the decimal and fraction equivalent for a given model
  // =========================================================================
  register({
    code: "4.NS.5.c",
    strand: "NS",
    title: "Fraction & Decimal From a Model",
    levels: ["Bars & Hundredths Grids", "Circles, Bars & Number Lines", "Mixed-Number Models (> 1)"],
    build(ctx) {
      const l1 = ctx.gen(6, (rng, i) => {
        if (i < 3) {
          const b = rng.pick(NS5_BENCH);
          return { id: `5c_l1b_${b.n}_${b.d}`, kind: "bar", ...b, fAns: `${b.n}/${b.d}`, fDisp: `${b.n}/${b.d}` };
        }
        const p = genNS5Pair(rng, true, 0);
        const fDisp = p.d === 100 ? `${p.n}/100` : `${p.n}/${p.d}`;
        return { id: `5c_l1g_${p.pct}`, kind: "grid", ...p, fAns: `${p.pct}/100||${p.n}/${p.d}`, fDisp };
      });
      const l2 = ctx.gen(6, (rng, i) => {
        const b = rng.pick(NS5_BENCH);
        if (i < 2) return { id: `5c_l2c_${b.n}_${b.d}`, kind: "circle", ...b };
        if (i < 4) return { id: `5c_l2n_${b.n}_${b.d}`, kind: "line", ...b, val: b.pct / 100 };
        const p = genNS5Pair(rng, true, 0);
        return { id: `5c_l2g_${p.pct}`, kind: "grid", ...p };
      });
      const l3 = ctx.gen(4, (rng, i) => {
        const b = rng.pick(NS5_BENCH.filter(x => x.d <= 10));
        const w = i < 2 ? 1 : rng.pick([1, 2]);
        const dec = `${w}.${b.dec.split(".")[1]}`;
        const dec2 = `${w}.${b.dec2.split(".")[1]}`;
        const fAns = `${w} ${b.n}/${b.d}||${w * b.d + b.n}/${b.d}`;
        const fDisp = `${w} ${b.n}/${b.d}`;
        const kind = i < 2 ? "grids" : i === 2 ? "bars" : "line";
        return { id: `5c_l3_${kind}_${w}_${b.n}_${b.d}`, kind, w, ...b, dec, dec2, fAns, fDisp, val: w + b.pct / 100 };
      });

      l1.forEach((p, i) => ctx.rec(1, i + 1, `Fraction & decimal for ${p.kind} model (${p.pct}%)`, `${p.fDisp} ; ${p.dec}`));
      l2.forEach((p, i) => ctx.rec(2, i + 1, `Fraction & decimal for ${p.kind} model (${p.pct}%)`, `${p.n}/${p.d} ; ${p.dec}`));
      l3.forEach((p, i) => ctx.rec(3, i + 1, `Mixed number & decimal for ${p.kind} model (${p.dec})`, `${p.fDisp} ; ${p.dec}`));

      const s1 = sh(ctx, 1, "Write Both Fraction & Decimal From Models", "Fraction Bars & Hundredths Grids",
        "For each shaded model, write an equivalent <b>fraction</b> AND an equivalent <b>decimal</b>.",
        k => grid(l1.map((p, i) => qcell(i + 1, "",
          `<div style="display:flex;flex-direction:column;align-items:center;gap:5px">` +
          (p.kind === "bar" ? fractionBarSvg(p.n, p.d, { w: 185, h: 24 }) : hundredGridSvg(p.pct, { size: 78 })) +
          `<div class="qrow">Frac: ${inp(k, p.fAns, { disp: p.fDisp, w: "66px" })} &nbsp; Dec: ${inp(k, `${p.dec}||${p.dec2}`, { disp: p.dec, w: "66px" })}</div></div>`, true
        )), 2),
        `3 of 5 shaded → Fraction: <b>${frac(3, 5)}</b>, Decimal: <b>0.6</b>`
      );
      const s2 = sh(ctx, 2, "Fraction & Decimal From Varied Models", "Circles, Number Lines & Grids",
        "Write both an equivalent <b>fraction</b> and <b>decimal</b> for every model.",
        k => grid(l2.map((p, i) => qcell(i + 1, "",
          `<div style="display:flex;flex-direction:column;align-items:center;gap:5px">` +
          (p.kind === "circle" ? fractionCircleSvg(p.n, p.d, { r: 28 })
            : p.kind === "line" ? numberLineSvg({ min: 0, max: 1, step: 1 / p.d, labelStep: 1, w: 215, h: 42, marks: [{ v: p.val, label: "P", color: "#1d4ed8" }] })
            : hundredGridSvg(p.pct, { size: 78 })) +
          `<div class="qrow">Frac: ${inp(k, `${p.n}/${p.d}||${p.pct}/100`, { disp: `${p.n}/${p.d}`, w: "68px" })} &nbsp; Dec: ${inp(k, `${p.dec}||${p.dec2}`, { disp: p.dec, w: "66px" })}</div></div>`, true
        )), 2),
        `Point P at 3 of 4 equal jumps from 0 to 1 → <b>${frac(3, 4)}</b> and <b>0.75</b>`
      );
      const s3 = sh(ctx, 3, "Mixed Number & Decimal Models", "Values Greater Than 1",
        "Each model shows more than 1 whole. Write BOTH the equivalent <b>mixed number</b> and <b>decimal</b>.",
        k => vlist(l3.map((p, i) => {
          let viz = "";
          if (p.kind === "grids") {
            viz = `<div class="qrow">${hundredGridSvg(100, { size: 68 })} ${hundredGridSvg(p.pct, { size: 68 })}</div>`;
          } else if (p.kind === "bars") {
            viz = fractionBarSvg(p.w * p.d + p.n, p.d, { wholes: p.w + 1, w: 190, h: 17 });
          } else {
            viz = numberLineSvg({ min: 0, max: 3, step: 1 / p.d, labelStep: 1, w: 360, h: 44, marks: [{ v: p.val, label: "M", color: "#1d4ed8" }] });
          }
          return `<div class="qhead"><span class="qn">${i + 1})</span><span>Mixed number: ${inp(k, p.fAns, { disp: p.fDisp, w: "86px" })} &nbsp;&nbsp; Decimal: ${inp(k, `${p.dec}||${p.dec2}`, { disp: p.dec, w: "78px" })}</span></div>` +
            `<div class="qbody center">${viz}</div>`;
        })),
        `1 full grid + 25 hundredths → Mixed number: <b>1 ${frac(1, 4)}</b>, Decimal: <b>1.25</b>`
      );
      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // =========================================================================
  // 4.NS.5 — Parent Overview: Equivalent fractions & decimals
  // =========================================================================
  register({
    code: "4.NS.5",
    strand: "NS",
    title: "Equivalent Fractions & Decimals Review",
    parent: ["4.NS.5.a", "4.NS.5.b", "4.NS.5.c"],
    levels: ["Foundational Conversions & Models", "Grade-Level Matching & Mixed Numbers", "Ordering & Multi-Form Mastery"],
    build(ctx) {
      const l1 = ctx.gen(1, rng => {
        const b1 = rng.pick(NS5_BENCH);
        const p2 = genNS5Pair(rng, true, 0);
        const b3 = rng.pick(NS5_BENCH.filter(x => x.d !== b1.d));
        const b4 = rng.pick(NS5_BENCH.filter(x => x.pct !== b1.pct && x.pct !== b3.pct));
        const b5 = rng.pick(NS5_BENCH.filter(x => x.pct !== b4.pct));
        const bads = rng.shuffle(NS5_BENCH.filter(x => x.pct !== b5.pct)).slice(0, 3).map(x => x.dec);
        const opts6 = rng.shuffle([b5.dec, ...bads]);
        return { id: `5_l1_${b1.pct}_${p2.pct}_${b3.pct}_${b4.pct}_${b5.pct}`, b1, p2, b3, b4, b5, opts6, ansIdx6: opts6.indexOf(b5.dec) };
      })[0];

      const l2 = ctx.gen(1, rng => {
        const m1 = genNS5Pair(rng, false, 7);
        const m2 = genNS5Pair(rng, true, 5);
        const b3 = rng.pick(NS5_BENCH.filter(x => x.d <= 5));
        const cmpPair = rng.pick(NS5_BENCH);
        const w4 = rng.int(1, 3);
        const decVal = Math.max(10, Math.min(90, cmpPair.pct + rng.pick([-15, 0, 15])));
        const dStr4 = `${w4}.${String(decVal).padStart(2, "0").replace(/0$/, "")}`;
        const picked = rng.shuffle(NS5_BENCH).slice(0, 4);
        const rows = picked.map((b, i) => {
          const w = i >= 2 ? rng.int(1, 3) : 0;
          const dec = w ? `${w}.${b.dec.split(".")[1]}` : b.dec;
          return {
            leftHtml: w ? mixed(w, b.n, b.d) : frac(b.n, b.d),
            rightHtml: `<b>${dec}</b>`,
            leftTxt: w ? `${w} ${b.n}/${b.d}` : `${b.n}/${b.d}`,
            rightTxt: dec
          };
        });
        const m = buildMatch(rng, rows);
        return { id: `5_l2_${m1.w}_${m1.pct}_${m2.pct}_${b3.pct}_${rows[0].leftTxt}`, m1, m2, b3, cmpPair, w4, dStr4, sym4: cmpSym(cmpPair.pct, decVal), m };
      })[0];

      const l3 = ctx.gen(1, rng => {
        // Order 4 mixed fraction/decimal values from Least -> Greatest
        const pool = rng.shuffle([
          { disp: "1/4", v: 25 }, { disp: "0.4", v: 40 }, { disp: "1/2", v: 50 },
          { disp: "3/5", v: 60 }, { disp: "0.7", v: 70 }, { disp: "3/4", v: 75 },
          { disp: "4/5", v: 80 }, { disp: "0.85", v: 85 }, { disp: "9/10", v: 90 },
          { disp: "0.15", v: 15 }, { disp: "1/5", v: 20 }, { disp: "0.35", v: 35 }
        ]).slice(0, 4);
        // Ensure at least 2 fractions and 2 decimals
        const frCnt = pool.filter(x => x.disp.includes("/")).length;
        if (frCnt < 2 || frCnt > 2) return null;
        const sorted = [...pool].sort((a, b) => a.v - b.v).map(x => x.disp);
        const fam = rng.pick([
          { f: [3, 4], good: ["0.75", "75/100"], bad: ["0.34", "3.4"] },
          { f: [2, 5], good: ["0.4", "40/100"], bad: ["0.25", "2.5"] },
          { f: [4, 5], good: ["0.8", "80/100"], bad: ["0.45", "0.08"] },
          { f: [1, 4], good: ["0.25", "25/100"], bad: ["0.4", "0.14"] }
        ]);
        const mOpts = rng.shuffle([...fam.good.map(t => ({ t, ok: true })), ...fam.bad.map(t => ({ t, ok: false }))]);
        const mIdxs = mOpts.map((o, i) => o.ok ? i : -1).filter(i => i >= 0);
        const wMix = genNS5Pair(rng, false, 4);
        const [name] = pickNames(rng, 1);
        const cmpB = rng.pick(NS5_BENCH);
        const cmpD = Math.max(10, Math.min(95, cmpB.pct + rng.pick([-10, 0, 10])));
        const cmpDStr = `0.${String(cmpD).padStart(2, "0").replace(/0$/, "")}`;
        return {
          id: `5_l3_${sorted.join("_")}_${fam.f.join("_")}_${wMix.w}_${wMix.pct}`,
          oItems: ensureShuffled(rng, sorted), sorted,
          fam, mOpts, mIdxs, wMix, name, cmpB, cmpDStr, sym: cmpSym(cmpB.pct, cmpD)
        };
      })[0];

      ctx.rec(1, 1, `Write ${l1.b1.n}/${l1.b1.d} as a decimal`, l1.b1.dec);
      ctx.rec(1, 2, `Write ${l1.p2.n}/${l1.p2.d} as a decimal`, l1.p2.dec);
      ctx.rec(1, 3, `Fraction & decimal for bar (${l1.b3.n}/${l1.b3.d})`, `${l1.b3.n}/${l1.b3.d} ; ${l1.b3.dec}`);
      ctx.rec(1, 4, `Shade ${l1.b4.n}/${l1.b4.d} on hundredths grid`, l1.b4.dec);
      ctx.rec(1, 5, `Select the decimal equal to ${l1.b5.n}/${l1.b5.d}`, l1.b5.dec);

      ctx.rec(2, 1, `Write ${l2.m1.w} ${l2.m1.n}/${l2.m1.d} as a decimal`, l2.m1.dec);
      ctx.rec(2, 2, `Write ${l2.m2.w} ${l2.m2.n}/${l2.m2.d} as a decimal`, l2.m2.dec);
      ctx.rec(2, 3, `Fraction & decimal for circle (${l2.b3.n}/${l2.b3.d})`, `${l2.b3.n}/${l2.b3.d} ; ${l2.b3.dec}`);
      ctx.rec(2, 4, `${l2.w4} ${l2.cmpPair.n}/${l2.cmpPair.d} ___ ${l2.dStr4}`, l2.sym4);
      ctx.rec(2, 5, `Match fractions & mixed numbers to decimals`, l2.m.ansSummary);

      ctx.rec(3, 1, `Order fractions & decimals Least→Greatest: ${l3.oItems.join(", ")}`, l3.sorted.join(", "));
      ctx.rec(3, 2, `Select ALL equivalent to ${l3.fam.f[0]}/${l3.fam.f[1]}`, l3.mOpts.filter(o => o.ok).map(o => o.t).join(", "));
      ctx.rec(3, 3, `Compare ${l3.cmpB.n}/${l3.cmpB.d} ___ ${l3.cmpDStr}`, l3.sym);
      ctx.rec(3, 4, `${l3.name} biked ${l3.wMix.w} ${l3.wMix.n}/${l3.wMix.d} miles — write as a decimal`, l3.wMix.dec);

      const s1 = sh(ctx, 1, "Equivalent Fractions & Decimals", "Review: Halves, Fourths, Fifths, Tenths & Hundredths",
        "Convert fractions to decimals, read and shade models, and identify equivalent decimals.",
        k => grid([
          qcell(1, "Convert to a decimal:", `<div class="qrow" style="font-size:14pt;font-weight:700">${frac(l1.b1.n, l1.b1.d)} = ${inp(k, `${l1.b1.dec}||${l1.b1.dec2}`, { disp: l1.b1.dec, w: "78px" })}</div>`, true),
          qcell(2, "Convert to a decimal:", `<div class="qrow" style="font-size:14pt;font-weight:700">${frac(l1.p2.n, l1.p2.d)} = ${inp(k, `${l1.p2.dec}||${l1.p2.dec2}`, { disp: l1.p2.dec, w: "78px" })}</div>`, true),
          qcell(3, "Write fraction AND decimal:", `<div style="display:flex;flex-direction:column;align-items:center;gap:4px">${fractionBarSvg(l1.b3.n, l1.b3.d, { w: 175, h: 20 })}<div class="qrow">Frac: ${inp(k, `${l1.b3.n}/${l1.b3.d}`, { w: "60px" })} Dec: ${inp(k, `${l1.b3.dec}||${l1.b3.dec2}`, { disp: l1.b3.dec, w: "60px" })}</div></div>`, true),
          qcell(4, `Shade <b>${frac(l1.b4.n, l1.b4.d)}</b> on the grid:`, hundredGridSvg(l1.b4.pct, { size: 78, interactive: true, key: k }), true),
          qcell(5, `Which decimal equals <b>${frac(l1.b5.n, l1.b5.d)}</b>?`, choice(k, l1.opts6, l1.ansIdx6), true),
          qcell(6, "Write the decimal for the grid:", `<div style="display:flex;flex-direction:column;align-items:center;gap:4px">${hundredGridSvg(l1.p2.pct, { size: 74 })} ${inp(k, l1.p2.dec, { w: "74px" })}</div>`, true)
        ], 2),
        `${frac(1, 2)} = 0.5 &nbsp;|&nbsp; ${frac(1, 4)} = 0.25 &nbsp;|&nbsp; ${frac(3, 4)} = 0.75 &nbsp;|&nbsp; ${frac(1, 5)} = 0.2`
      );
      ctx.rec(1, 6, `Decimal for ${l1.p2.pct}/100 grid`, l1.p2.dec);

      const s2 = sh(ctx, 2, "Equivalent Fractions & Decimals Mastery", "Mixed Numbers, Models & Matching",
        "Complete 1–4 in Part A, then click dots to match equivalent values in Part B.",
        k => `<div class="box">` +
          grid([
            qcell(1, "Write as a decimal:", `<div class="qrow" style="font-size:13.5pt;font-weight:700">${mixed(l2.m1.w, l2.m1.n, l2.m1.d)} = ${inp(k, `${l2.m1.dec}||${l2.m1.dec2}`, { disp: l2.m1.dec, w: "80px" })}</div>`, true),
            qcell(2, "Write as a decimal:", `<div class="qrow" style="font-size:13.5pt;font-weight:700">${mixed(l2.m2.w, l2.m2.n, l2.m2.d)} = ${inp(k, `${l2.m2.dec}||${l2.m2.dec2}`, { disp: l2.m2.dec, w: "80px" })}</div>`, true),
            qcell(3, "Fraction & decimal:", `<div class="qrow">${fractionCircleSvg(l2.b3.n, l2.b3.d, { r: 22 })} Frac: ${inp(k, `${l2.b3.n}/${l2.b3.d}`, { w: "54px" })} Dec: ${inp(k, `${l2.b3.dec}||${l2.b3.dec2}`, { disp: l2.b3.dec, w: "54px" })}</div>`, true),
            qcell(4, "Compare:", `<div class="qrow" style="font-size:13.5pt;font-weight:700">${mixed(l2.w4, l2.cmpPair.n, l2.cmpPair.d)} ${cmp(k, l2.sym4)} ${l2.dStr4}</div>`, true)
          ], 2) +
          `<div class="part">Part B <span class="pd">Connect each fraction or mixed number to its equivalent decimal</span></div>` +
          match(k, l2.m.leftHtml, l2.m.rightHtml, l2.m.perm) + `</div>`,
        `Convert fifths to tenths (×2) and fourths to hundredths (×25) to find exact decimals.`
      );
      const s3 = sh(ctx, 3, "Fractions & Decimals Challenge", "Ordering, Comparing & Multi-Form Equivalence",
        "Convert seamlessly between fractions and decimals to order, compare, and solve.",
        k => vlist([
          `<div class="qhead"><span class="qn">1)</span><span>Order these fractions and decimals from <b>Least → Greatest</b>:</span></div>` +
            ord(k, l3.oItems, l3.sorted, "Least → Greatest"),
          `<div class="qhead"><span class="qn">2)</span><span>Select <b>ALL</b> values equivalent to <b>${frac(l3.fam.f[0], l3.fam.f[1])}</b>:</span></div>` +
            choice(k, l3.mOpts.map(o => o.t), l3.mIdxs, true),
          `<div class="qhead"><span class="qn">3)</span><span>Compare: &nbsp; <b style="font-size:13.5pt">${frac(l3.cmpB.n, l3.cmpB.d)}</b> ${cmp(k, l3.sym)} <b style="font-size:13.5pt">${l3.cmpDStr}</b></span></div>`,
          `<div class="qhead"><span class="qn">4)</span><span>${l3.name} biked <b>${mixed(l3.wMix.w, l3.wMix.n, l3.wMix.d)}</b> miles along the Virginia Creeper Trail. Write this distance as a decimal: ${inp(k, `${l3.wMix.dec}||${l3.wMix.dec2}`, { disp: l3.wMix.dec, w: "86px" })} mi</span></div>`
        ]),
        `Rewrite every fraction as a decimal (e.g., 3/4 = 0.75) to order mixed sets easily.`
      );
      return { 1: s1, 2: s2, 3: s3 };
    }
  });
})();
