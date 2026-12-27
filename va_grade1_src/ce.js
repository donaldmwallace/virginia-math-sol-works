/* Grade 1 Virginia 2023 SOL — Computation and Estimation (CE)
 * Implements all 13 codes:
 *   1.CE.1, 1.CE.1.a, 1.CE.1.b, 1.CE.1.c, 1.CE.1.d, 1.CE.1.e, 1.CE.1.f,
 *   1.CE.1.g, 1.CE.1.h, 1.CE.1.i, 1.CE.1.j, 1.CE.1.k, 1.CE.1.l
 */
(() => {
  "use strict";

  const G = 1;

  // ---------------------------------------------------------------- Local helpers & SVG builders
  const CE_OBJECTS = [
    "stickers", "marbles", "pencils", "books", "apples", "shells", "blocks",
    "cards", "beads", "buttons", "crayons", "markers", "stars", "acorns",
    "pebbles", "berries", "leaves", "ribbons", "stamps", "shells", "flowers",
    "cars", "cookies", "grapes", "erasers", "shells", "coins", "clips"
  ].filter((v, i, a) => a.indexOf(v) === i);

  const COLOR_PAIRS = [
    ["red", "blue"], ["yellow", "green"], ["red", "yellow"],
    ["blue", "green"], ["orange", "purple"], ["pink", "blue"]
  ];

  function numberBondSvg(whole, p1, p2, opts = {}) {
    const hl = opts.hl || "";
    const r = opts.r || 14;
    const w = 108, h = 72;
    const cxW = 54, cyW = 17, cx1 = 23, cy1 = 55, cx2 = 85, cy2 = 55;
    const drawNode = (cx, cy, val, role) => {
      const isQ = val === "?";
      const isKey = hl === role;
      const fill = isQ ? "#fef3c7" : (role === "whole" ? "#eff6ff" : "#fff");
      const stroke = isKey ? KEYC : (role === "whole" ? "#1d4ed8" : "#334155");
      const dash = isQ ? ' stroke-dasharray="3,2"' : "";
      const txtCol = isKey ? KEYC : (isQ ? "#b45309" : INK);
      return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="1.6"${dash}/>` +
        `<text x="${cx}" y="${cy + 4.5}" text-anchor="middle" font-size="12.5" font-weight="700" fill="${txtCol}">${val}</text>`;
    };
    const svg = `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" font-family="AH,Arial">` +
      `<line x1="${cxW}" y1="${cyW}" x2="${cx1}" y2="${cy1}" stroke="#475569" stroke-width="1.8"/>` +
      `<line x1="${cxW}" y1="${cyW}" x2="${cx2}" y2="${cy2}" stroke="#475569" stroke-width="1.8"/>` +
      drawNode(cxW, cyW, whole, "whole") +
      drawNode(cx1, cy1, p1, "p1") +
      drawNode(cx2, cy2, p2, "p2") +
      `</svg>`;
    return `<span class="svgwrap">${svg}</span>`;
  }

  function twoColorTenFrameSvg(a, b, opts = {}) {
    const total = a + b;
    const frames = opts.frames || (total > 10 ? 2 : 1);
    const cs = opts.cell || (frames === 2 ? 17 : 21);
    const gap = 8;
    const W = frames * (5 * cs) + (frames - 1) * gap + 6;
    const Hh = 2 * cs + 6;
    const parts = [];
    let idx = 0;
    for (let f = 0; f < frames; f++) {
      const ox = 3 + f * (5 * cs + gap);
      for (let r = 0; r < 2; r++) {
        for (let c = 0; c < 5; c++) {
          const x = ox + c * cs, y = 3 + r * cs;
          parts.push(`<rect x="${x}" y="${y}" width="${cs}" height="${cs}" fill="#fff" stroke="${INK}" stroke-width="1.2"/>`);
          if (idx < a) {
            parts.push(`<circle cx="${x + cs / 2}" cy="${y + cs / 2}" r="${(cs * 0.34).toFixed(1)}" fill="#2563eb"/>`);
          } else if (idx < total) {
            parts.push(`<circle cx="${x + cs / 2}" cy="${y + cs / 2}" r="${(cs * 0.34).toFixed(1)}" fill="#facc15" stroke="#854d0e" stroke-width="1.3"/>`);
          }
          idx++;
        }
      }
    }
    return `<span class="svgwrap"><svg width="${W}" height="${Hh}" viewBox="0 0 ${W} ${Hh}" xmlns="http://www.w3.org/2000/svg">${parts.join("")}</svg></span>`;
  }

  function picGroupSvg(a, b, mode = "join") {
    const r = 7.5, dx = 19, dy = 19;
    const parts = [];
    if (mode === "join") {
      const colsA = Math.min(5, Math.max(1, a));
      const rowsA = Math.ceil(a / 5);
      const colsB = Math.min(5, Math.max(1, b));
      const rowsB = Math.ceil(b / 5);
      const rows = Math.max(rowsA, rowsB);
      const wA = colsA * dx + 8;
      const wB = colsB * dx + 8;
      const W = wA + 22 + wB;
      const Hh = rows * dy + 10;
      parts.push(`<rect x="2" y="2" width="${wA}" height="${Hh - 4}" rx="6" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.2"/>`);
      for (let i = 0; i < a; i++) {
        const cx = 6 + (i % 5) * dx + dx / 2;
        const cy = 5 + Math.floor(i / 5) * dy + dy / 2;
        parts.push(`<circle cx="${cx}" cy="${cy}" r="${r}" fill="#2563eb"/>`);
      }
      const bx0 = wA + 20;
      parts.push(`<rect x="${bx0}" y="2" width="${wB}" height="${Hh - 4}" rx="6" fill="#fefce8" stroke="#facc15" stroke-width="1.2"/>`);
      for (let i = 0; i < b; i++) {
        const cx = bx0 + 4 + (i % 5) * dx + dx / 2;
        const cy = 5 + Math.floor(i / 5) * dy + dy / 2;
        parts.push(`<rect x="${(cx - r * 0.85).toFixed(1)}" y="${(cy - r * 0.85).toFixed(1)}" width="${(r * 1.7).toFixed(1)}" height="${(r * 1.7).toFixed(1)}" rx="2.5" fill="#f59e0b" stroke="#92400e" stroke-width="1.1"/>`);
      }
      return `<span class="svgwrap"><svg width="${W}" height="${Hh}" viewBox="0 0 ${W} ${Hh}" xmlns="http://www.w3.org/2000/svg">${parts.join("")}</svg></span>`;
    }
    // mode === "separate": total a items, last b crossed out
    const perRow = a > 10 ? 6 : 5;
    const cols = Math.min(perRow, a);
    const rows = Math.ceil(a / perRow);
    const W = cols * dx + 14;
    const Hh = rows * dy + 12;
    parts.push(`<rect x="2" y="2" width="${W - 4}" height="${Hh - 4}" rx="6" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>`);
    for (let i = 0; i < a; i++) {
      const cx = 7 + (i % perRow) * dx + dx / 2;
      const cy = 6 + Math.floor(i / perRow) * dy + dy / 2;
      const crossed = i >= (a - b);
      parts.push(`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${crossed ? "#e2e8f0" : "#16a34a"}" stroke="${crossed ? "#64748b" : "#14532d"}" stroke-width="1.1"/>`);
      if (crossed) {
        parts.push(`<line x1="${cx - 7}" y1="${cy - 7}" x2="${cx + 7}" y2="${cy + 7}" stroke="#b3261e" stroke-width="2.2" stroke-linecap="round"/>`);
        parts.push(`<line x1="${cx + 7}" y1="${cy - 7}" x2="${cx - 7}" y2="${cy + 7}" stroke="#b3261e" stroke-width="2.2" stroke-linecap="round"/>`);
      }
    }
    return `<span class="svgwrap"><svg width="${W}" height="${Hh}" viewBox="0 0 ${W} ${Hh}" xmlns="http://www.w3.org/2000/svg">${parts.join("")}</svg></span>`;
  }

  function makeNumChoices(rng, ans, min = 0, max = 20, k = 4) {
    const set = new Set([ans]);
    const deltas = rng.shuffle([-3, -2, -1, 1, 2, 3, -4, 4, -5, 5]);
    for (const d of deltas) {
      if (set.size >= k) break;
      const cand = ans + d;
      if (cand >= min && cand <= max) set.add(cand);
    }
    let guard = 0;
    while (set.size < k && guard++ < 150) {
      const cand = rng.int(min, max);
      set.add(cand);
    }
    const opts = rng.shuffle([...set]).map(String);
    return { opts, idx: opts.indexOf(String(ans)) };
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

  function makeExprVal(rng, val, maxWhole = 20, allowSub = true) {
    const canAdd = val >= 2;
    const canSub = allowSub && val < maxWhole - 1;
    const op = (canAdd && canSub) ? rng.pick(["+", "−"]) : (canAdd ? "+" : "−");
    if (op === "+") {
      const lo = Math.max(1, val - Math.min(10, val - 1));
      const hi = Math.min(10, val - 1);
      const a = rng.int(lo, Math.max(lo, hi));
      const b = val - a;
      return { text: `${a} + ${b}`, val, a, b, op: "+" };
    }
    const maxB = Math.min(10, maxWhole - val);
    const b = rng.int(1, Math.max(1, maxB));
    const a = val + b;
    return { text: `${a} − ${b}`, val, a, b, op: "−" };
  }

  function addEqAlts(a, b, sum) {
    return `${a} + ${b} = ${sum}||${b} + ${a} = ${sum}||${sum} = ${a} + ${b}||${sum} = ${b} + ${a}`;
  }

  function subEqAlts(total, b, rem) {
    return `${total} - ${b} = ${rem}||${total} − ${b} = ${rem}||${rem} = ${total} - ${b}||${rem} = ${total} − ${b}`;
  }

  // ================================================================ 1.CE.1.a
  // Part-part-whole relationships for numbers up to 10
  register({
    code: "1.CE.1.a",
    strand: "CE",
    title: "Part-Part-Whole to 10",
    levels: ["Ten-Frame Parts to 10", "Number Bonds to 10", "Build & Shade Parts to 10"],
    build(ctx) {
      // L1: 6 items with two-color ten-frames (wholes 4..10)
      const l1 = ctx.gen(6, (rng, i) => {
        const whole = rng.int(4, 10);
        const a = rng.int(1, whole - 1);
        const b = whole - a;
        return { id: `1a_1_${whole}_${a}_${b}_${i % 2}`, whole, a, b };
      });
      l1.forEach((it, idx) => {
        ctx.rec(1, idx + 1, `Ten-frame shows ${it.a} blue dots and ${it.b} yellow dots. Write parts and whole.`,
          `${it.a} + ${it.b} = ${it.whole}`, `Whole = ${it.whole}`);
      });
      const s1 = sheet(G, ctx, 1, "Part-Part-Whole to 10", "Ten-Frame Parts",
        "Count the blue dots and yellow dots in each ten-frame. Write the two parts and the whole.",
        key => grid(l1.map((it, idx) => qcell(idx + 1,
          `Count both parts to make the whole:`,
          `${twoColorTenFrameSvg(it.a, it.b, { frames: 1, cell: 21 })}` +
          `<div class="qrow">${inp(key, it.a, { sm: true, size: 2 })} + ${inp(key, it.b, { sm: true, size: 2 })} = ${inp(key, it.whole, { sm: true, size: 2 })}</div>`,
          true)), 2),
        `3 blue + 4 yellow → <b>3 + 4 = 7</b>`
      );

      // L2: 6 items with number bonds up to 10 (2 missing whole, 4 missing part)
      const l2 = ctx.gen(6, (rng, i) => {
        const whole = rng.int(5, 10);
        const p1 = rng.int(1, whole - 1);
        const p2 = whole - p1;
        const miss = i < 2 ? "whole" : (i % 2 === 0 ? "p2" : "p1");
        return { id: `1a_2_${miss}_${whole}_${p1}_${p2}`, whole, p1, p2, miss };
      });
      l2.forEach((it, idx) => {
        const ans = it.miss === "whole" ? it.whole : (it.miss === "p1" ? it.p1 : it.p2);
        ctx.rec(2, idx + 1,
          it.miss === "whole"
            ? `Number bond with parts ${it.p1} and ${it.p2}. Find the whole.`
            : `Number bond with whole ${it.whole} and one part ${it.miss === "p1" ? it.p2 : it.p1}. Find the missing part.`,
          String(ans), `${it.p1} + ${it.p2} = ${it.whole}`);
      });
      const s2 = sheet(G, ctx, 2, "Part-Part-Whole to 10", "Number Bonds Within 10",
        "Find the missing number in each number bond, then complete the number sentence.",
        key => grid(l2.map((it, idx) => {
          const wVal = it.miss === "whole" ? (key ? it.whole : "?") : it.whole;
          const p1Val = it.miss === "p1" ? (key ? it.p1 : "?") : it.p1;
          const p2Val = it.miss === "p2" ? (key ? it.p2 : "?") : it.p2;
          const ans = it.miss === "whole" ? it.whole : (it.miss === "p1" ? it.p1 : it.p2);
          const bond = numberBondSvg(wVal, p1Val, p2Val, { hl: key ? it.miss : "" });
          const eqHtml = it.miss === "whole"
            ? `${it.p1} + ${it.p2} = ${inp(key, ans, { sm: true, size: 2 })}`
            : (it.miss === "p2"
              ? `${it.p1} + ${inp(key, ans, { sm: true, size: 2 })} = ${it.whole}`
              : `${inp(key, ans, { sm: true, size: 2 })} + ${it.p2} = ${it.whole}`);
          return qcell(idx + 1, `Complete the number bond:`,
            `<div class="qrow">${bond}<span class="big-eq">${eqHtml}</span></div>`, true);
        }), 2),
        `Whole 8, part 5 → missing part is <b>3</b> (5 + 3 = 8)`
      );

      // L3: 4 items with interactive tenFrameSvg + number bond (shade the missing part or whole)
      const l3 = ctx.gen(4, (rng, i) => {
        const whole = rng.int(6, 10);
        const p1 = rng.int(1, whole - 1);
        const p2 = whole - p1;
        const askWhole = i < 2;
        return { id: `1a_3_${askWhole ? "w" : "p"}_${whole}_${p1}_${p2}`, whole, p1, p2, askWhole };
      });
      l3.forEach((it, idx) => {
        const target = it.askWhole ? it.whole : it.p2;
        ctx.rec(3, idx + 1,
          it.askWhole
            ? `Parts are ${it.p1} and ${it.p2}. Shade the whole on the ten-frame and write it.`
            : `Whole is ${it.whole} and one part is ${it.p1}. Shade the missing part on the ten-frame and write it.`,
          String(target), `${it.p1} + ${it.p2} = ${it.whole}`);
      });
      const s3 = sheet(G, ctx, 3, "Part-Part-Whole to 10", "Interactive Ten-Frames & Bonds",
        "Click the circles in each ten-frame to shade the missing number, then fill in the equation.",
        key => grid(l3.map((it, idx) => {
          const target = it.askWhole ? it.whole : it.p2;
          const bond = numberBondSvg(
            it.askWhole ? (key ? it.whole : "?") : it.whole,
            it.p1,
            it.askWhole ? it.p2 : (key ? it.p2 : "?"),
            { hl: key ? (it.askWhole ? "whole" : "p2") : "" }
          );
          const prompt = it.askWhole
            ? `Shade the <b>whole</b> for parts ${it.p1} and ${it.p2}:`
            : `Whole is <b>${it.whole}</b>. One part is <b>${it.p1}</b>. Shade the other part:`;
          return qcell(idx + 1, prompt,
            `<div class="qrow">${bond}${tenFrameSvg(target, { frames: 1, cell: 21, interactive: true, key })}</div>` +
            `<div class="qrow">${it.askWhole
              ? `${it.p1} + ${it.p2} = ${inp(key, target, { sm: true, size: 2 })}`
              : `${it.p1} + ${inp(key, target, { sm: true, size: 2 })} = ${it.whole}`}</div>`,
            true);
        }), 2),
        `Whole 9, part 4 → shade <b>5</b> dots because 4 + 5 = 9`
      );

      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // ================================================================ 1.CE.1.b
  // Fluency strategies for addition and subtraction within 10
  register({
    code: "1.CE.1.b",
    strand: "CE",
    title: "Fluency Strategies Within 10",
    levels: ["Count On & Count Back", "Doubles & Near Doubles", "Make Ten & Related Facts"],
    build(ctx) {
      // L1: 6 items using numberLineSvg (3 count on +1/+2/+3, 3 count back -1/-2/-3)
      const l1 = ctx.gen(6, (rng, i) => {
        const isAdd = i < 3;
        const jump = rng.int(1, 3);
        if (isAdd) {
          const a = rng.int(2, 10 - jump);
          return { id: `1b_1_+_${a}_${jump}`, op: "+", a, b: jump, ans: a + jump };
        }
        const a = rng.int(jump + 1, 10);
        return { id: `1b_1_-_${a}_${jump}`, op: "−", a, b: jump, ans: a - jump };
      });
      l1.forEach((it, idx) => {
        ctx.rec(1, idx + 1, `Use the number line to ${it.op === "+" ? "count on" : "count back"}: ${it.a} ${it.op} ${it.b}`,
          String(it.ans), `Start at ${it.a}, jump ${it.op === "+" ? "right" : "left"} ${it.b}`);
      });
      const s1 = sheet(G, ctx, 1, "Fluency Strategies Within 10", "Count On & Count Back",
        "Start at the blue dot. Click the number line to plot the answer, then write the sum or difference.",
        key => grid(l1.map((it, idx) => {
          const nl = numberLineSvg({
            min: 0, max: 10, step: 1, labelStep: 1, w: 265, h: 46,
            marks: [{ v: it.a, label: String(it.a), color: "#1d4ed8" }],
            interactive: true, key, ans: [it.ans], showVal: true
          });
          return qcell(idx + 1,
            `${it.op === "+" ? "Count on" : "Count back"}: <span class="big-eq">${it.a} ${it.op} ${it.b} =</span> ${inp(key, it.ans, { sm: true, size: 2 })}`,
            nl, true);
        }), 2),
        `6 + 2 → Start at 6, count on 2 (7, 8) → <b>8</b>`
      );

      // L2: 6 items — doubles (2), near doubles (2), subtraction halves (2)
      const l2 = ctx.gen(6, (rng, i) => {
        if (i < 2) {
          const a = rng.int(1, 5);
          return { id: `1b_2_dbl_${a}`, kind: "dbl", a, b: a, ans: 2 * a };
        }
        if (i < 4) {
          const a = rng.int(1, 4);
          const swap = rng.int(0, 1) === 1;
          const x = swap ? a + 1 : a, y = swap ? a : a + 1;
          return { id: `1b_2_near_${x}_${y}`, kind: "near", a, x, y, dbl: 2 * a, ans: x + y };
        }
        const a = rng.int(2, 5);
        return { id: `1b_2_half_${a}`, kind: "half", a, total: 2 * a, ans: a };
      });
      l2.forEach((it, idx) => {
        if (it.kind === "dbl") ctx.rec(2, idx + 1, `Double: ${it.a} + ${it.a}`, String(it.ans), `Doubles fact`);
        else if (it.kind === "near") ctx.rec(2, idx + 1, `Near double: ${it.x} + ${it.y} (use ${it.a} + ${it.a} = ${it.dbl})`, String(it.ans), `${it.dbl} + 1 = ${it.ans}`);
        else ctx.rec(2, idx + 1, `Think doubles to subtract: ${it.total} − ${it.a}`, String(it.ans), `${it.a} + ${it.a} = ${it.total}`);
      });
      const s2 = sheet(G, ctx, 2, "Fluency Strategies Within 10", "Doubles & Near Doubles",
        "Use doubles facts to solve each addition or subtraction problem.",
        key => grid(l2.map((it, idx) => {
          if (it.kind === "dbl") {
            return qcell(idx + 1, `Solve the <b>double</b>:`,
              `${twoColorTenFrameSvg(it.a, it.a, { frames: 1, cell: 19 })}` +
              `<div class="big-eq">${it.a} + ${it.a} = ${inp(key, it.ans, { sm: true, size: 2 })}</div>`, true);
          }
          if (it.kind === "near") {
            return qcell(idx + 1, `Use a double to solve the <b>near double</b>:`,
              `<div class="small">Helper double: ${it.a} + ${it.a} = ${inp(key, it.dbl, { sm: true, size: 2 })}</div>` +
              `<div class="big-eq">So ${it.x} + ${it.y} = ${inp(key, it.ans, { sm: true, size: 2 })}</div>`, true);
          }
          return qcell(idx + 1, `Think of a <b>double</b> to subtract:`,
            `<div class="small">Think: ${it.a} + ${inp(key, it.ans, { sm: true, size: 2 })} = ${it.total}</div>` +
            `<div class="big-eq">${it.total} − ${it.a} = ${inp(key, it.ans, { sm: true, size: 2 })}</div>`, true);
        }), 2),
        `3 + 4 → Helper double 3 + 3 = 6, so 3 + 4 = <b>7</b>`
      );

      // L3: 6 items — 3 Make-10 ten-frames + 3 Related Fact Families within 10
      const l3 = ctx.gen(6, (rng, i) => {
        if (i < 3) {
          const a = rng.int(1, 9);
          return { id: `1b_3_m10_${a}`, kind: "m10", a, b: 10 - a };
        }
        const whole = rng.int(5, 10);
        const a = rng.int(1, whole - 1);
        const b = whole - a;
        if (a === b) return null;
        return { id: `1b_3_fam_${whole}_${a}_${b}`, kind: "fam", a, b, whole };
      });
      l3.forEach((it, idx) => {
        if (it.kind === "m10") {
          ctx.rec(3, idx + 1, `Make 10: ${it.a} + ? = 10`, String(it.b), `10 − ${it.a} = ${it.b}`);
        } else {
          ctx.rec(3, idx + 1, `Related facts for ${it.a} + ${it.b} = ${it.whole}`,
            `${it.b} + ${it.a} = ${it.whole}; ${it.whole} − ${it.a} = ${it.b}`, `Fact family (${it.a}, ${it.b}, ${it.whole})`);
        }
      });
      const s3 = sheet(G, ctx, 3, "Fluency Strategies Within 10", "Make 10 & Related Facts",
        "Use ten-frames to make 10, and use related addition facts to solve subtraction facts.",
        key => grid(l3.map((it, idx) => {
          if (it.kind === "m10") {
            return qcell(idx + 1, `How many more dots to <b>make 10</b>?`,
              `${tenFrameSvg(it.a, { frames: 1, cell: 19 })}` +
              `<div class="big-eq">${it.a} + ${inp(key, it.b, { sm: true, size: 2 })} = 10</div>`, true);
          }
          return qcell(idx + 1, `Use <b>${it.a} + ${it.b} = ${it.whole}</b> to finish the related facts:`,
            `<div class="qrow"><span class="big-eq">${it.b} + ${it.a} =</span> ${inp(key, it.whole, { sm: true, size: 2 })}</div>` +
            `<div class="qrow"><span class="big-eq">${it.whole} − ${it.a} =</span> ${inp(key, it.b, { sm: true, size: 2 })}</div>`, true);
        }), 2),
        `Make 10: 7 + <b>3</b> = 10 &nbsp;|&nbsp; Related: 4 + 5 = 9 → 9 − 4 = <b>5</b>`
      );

      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // ================================================================ 1.CE.1.c
  // Recall addition and subtraction facts within 10 with automaticity
  register({
    code: "1.CE.1.c",
    strand: "CE",
    title: "Addition & Subtraction Facts Within 10",
    levels: ["Addition Facts Within 10", "Subtraction Facts Within 10", "Mixed Facts Matching"],
    build(ctx) {
      // L1: 8 addition facts within 10
      const l1 = ctx.gen(8, (rng, i) => {
        const sum = i === 0 ? rng.int(2, 6) : rng.int(3, 10);
        const a = i === 7 ? 0 : rng.int(1, sum);
        const b = sum - a;
        const swap = rng.int(0, 1) === 1;
        const x = swap ? b : a, y = swap ? a : b;
        return { id: `1c_1_${x}_${y}`, a: x, b: y, ans: x + y };
      });
      l1.forEach((it, idx) => ctx.rec(1, idx + 1, `${it.a} + ${it.b} = ?`, String(it.ans), `Addition fact within 10`));
      const s1 = sheet(G, ctx, 1, "Addition Facts Within 10", "Fact Automaticity",
        "Write the sum for each addition fact as quickly and accurately as you can.",
        key => grid(l1.map((it, idx) => qcell(idx + 1, `Find the sum:`,
          `<div class="big-eq">${it.a} + ${it.b} = ${inp(key, it.ans, { sm: true, size: 3 })}</div>`, true)), 2),
        `6 + 3 = <b>9</b>`
      );

      // L2: 8 subtraction facts within 10
      const l2 = ctx.gen(8, (rng, i) => {
        const a = rng.int(3, 10);
        const b = i === 7 ? rng.pick([0, a]) : rng.int(1, a - 1);
        return { id: `1c_2_${a}_${b}`, a, b, ans: a - b };
      });
      l2.forEach((it, idx) => ctx.rec(2, idx + 1, `${it.a} − ${it.b} = ?`, String(it.ans), `Subtraction fact within 10`));
      const s2 = sheet(G, ctx, 2, "Subtraction Facts Within 10", "Fact Automaticity",
        "Write the difference for each subtraction fact.",
        key => grid(l2.map((it, idx) => qcell(idx + 1, `Find the difference:`,
          `<div class="big-eq">${it.a} − ${it.b} = ${inp(key, it.ans, { sm: true, size: 3 })}</div>`, true)), 2),
        `9 − 4 = <b>5</b>`
      );

      // L3: Match 6 mixed facts within 10 to 6 unique answers
      const targets = ctx.rng.shuffle(range(1, 10)).slice(0, 6);
      const pairs = targets.map((val, i) => {
        const useAdd = (i % 2 === 0 && val >= 2) || val === 10;
        if (useAdd) {
          const a = ctx.rng.int(1, val - 1);
          const b = val - a;
          return { l: `<span class="big-eq">${a} + ${b}</span>`, r: `<span class="big-eq">${val}</span>`, plain: `${a} + ${b} = ${val}`, id: `1c_3_+_${a}_${b}` };
        }
        const b = ctx.rng.int(1, 10 - val);
        const a = val + b;
        return { l: `<span class="big-eq">${a} − ${b}</span>`, r: `<span class="big-eq">${val}</span>`, plain: `${a} − ${b} = ${val}`, id: `1c_3_-_${a}_${b}` };
      });
      pairs.forEach(p => ctx.used.add(p.id));
      const mData = buildMatchData(ctx.rng, pairs);
      mData.keyLines.forEach((line, idx) => ctx.rec(3, idx + 1, pairs[idx].plain.split(" = ")[0], line, "Mixed facts within 10"));

      const s3 = sheet(G, ctx, 3, "Mixed Facts Within 10", "Match Facts to Answers",
        "Click a fact on the left, then click its matching answer on the right to connect them.",
        key => match(key, mData.leftHtml, mData.rightHtml, mData.perm),
        `7 − 2 connects to <b>5</b> &nbsp;|&nbsp; 4 + 5 connects to <b>9</b>`
      );

      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // ================================================================ 1.CE.1.d
  // Part-part-whole relationships for numbers up to 20
  register({
    code: "1.CE.1.d",
    strand: "CE",
    title: "Part-Part-Whole to 20",
    levels: ["Build Teen Numbers (10 + Ones)", "Number Bonds to 20", "Shade & Decompose to 20"],
    build(ctx) {
      // L1: 6 teen numbers (11..19) shown on double ten-frames
      const l1 = ctx.gen(6, (rng) => {
        const n = rng.int(11, 19);
        return { id: `1d_1_${n}`, n, ones: n - 10 };
      });
      l1.forEach((it, idx) => {
        ctx.rec(1, idx + 1, `Double ten-frame shows ${it.n}. Complete 10 + ? = ?`,
          `10 + ${it.ones} = ${it.n}`, `1 ten and ${it.ones} ones`);
      });
      const s1 = sheet(G, ctx, 1, "Part-Part-Whole to 20", "Ten and Some More",
        "Look at the double ten-frame. Write the parts (10 and extra ones) and the teen number.",
        key => grid(l1.map((it, idx) => qcell(idx + 1, `Break the teen number into <b>10</b> and ones:`,
          `${tenFrameSvg(it.n, { frames: 2, cell: 17 })}` +
          `<div class="qrow"><span class="big-eq">10 +</span> ${inp(key, it.ones, { sm: true, size: 2 })} <span class="big-eq">=</span> ${inp(key, it.n, { sm: true, size: 2 })}</div>`,
          true)), 2),
        `Full ten-frame + 4 dots → <b>10 + 4 = 14</b>`
      );

      // L2: 6 number bonds to 20 (wholes 11..20, 3 missing whole, 3 missing part)
      const l2 = ctx.gen(6, (rng, i) => {
        const whole = rng.int(11, 20);
        const p1 = rng.int(2, Math.min(10, whole - 2));
        const p2 = whole - p1;
        if (p2 > 12 || p2 < 2) return null;
        const miss = i < 3 ? "whole" : (i % 2 === 0 ? "p2" : "p1");
        return { id: `1d_2_${miss}_${whole}_${p1}_${p2}`, whole, p1, p2, miss };
      });
      l2.forEach((it, idx) => {
        const ans = it.miss === "whole" ? it.whole : (it.miss === "p1" ? it.p1 : it.p2);
        ctx.rec(2, idx + 1,
          it.miss === "whole"
            ? `Number bond parts ${it.p1} and ${it.p2}. Find the whole.`
            : `Number bond whole ${it.whole}, part ${it.miss === "p1" ? it.p2 : it.p1}. Find missing part.`,
          String(ans), `${it.p1} + ${it.p2} = ${it.whole}`);
      });
      const s2 = sheet(G, ctx, 2, "Part-Part-Whole to 20", "Number Bonds Up to 20",
        "Find the missing part or whole in each number bond and complete the equation.",
        key => grid(l2.map((it, idx) => {
          const wVal = it.miss === "whole" ? (key ? it.whole : "?") : it.whole;
          const p1Val = it.miss === "p1" ? (key ? it.p1 : "?") : it.p1;
          const p2Val = it.miss === "p2" ? (key ? it.p2 : "?") : it.p2;
          const ans = it.miss === "whole" ? it.whole : (it.miss === "p1" ? it.p1 : it.p2);
          const bond = numberBondSvg(wVal, p1Val, p2Val, { hl: key ? it.miss : "" });
          const eqHtml = it.miss === "whole"
            ? `${it.p1} + ${it.p2} = ${inp(key, ans, { sm: true, size: 2 })}`
            : `${it.whole} − ${it.miss === "p1" ? it.p2 : it.p1} = ${inp(key, ans, { sm: true, size: 2 })}`;
          return qcell(idx + 1, `Find the missing number:`,
            `<div class="qrow">${bond}<span class="big-eq">${eqHtml}</span></div>`, true);
        }), 2),
        `Whole 15, part 8 → missing part is <b>7</b> (15 − 8 = 7)`
      );

      // L3: 4 items — interactive double ten-frame + number bond + related subtraction
      const l3 = ctx.gen(4, (rng) => {
        const whole = rng.int(11, 20);
        const p1 = rng.int(3, Math.min(10, whole - 2));
        const p2 = whole - p1;
        return { id: `1d_3_${whole}_${p1}_${p2}`, whole, p1, p2 };
      });
      l3.forEach((it, idx) => {
        ctx.rec(3, idx + 1, `Shade ${it.whole} dots on the double ten-frame for parts ${it.p1} and ${it.p2}. Write whole and ${it.whole} − ${it.p1}.`,
          `Whole = ${it.whole}; ${it.whole} − ${it.p1} = ${it.p2}`, `${it.p1} + ${it.p2} = ${it.whole}`);
      });
      const s3 = sheet(G, ctx, 3, "Part-Part-Whole to 20", "Build & Relate to 20",
        "Click circles in the double ten-frame to shade the whole, then complete the number bond and both facts.",
        key => grid(l3.map((it, idx) => {
          const bond = numberBondSvg(key ? it.whole : "?", it.p1, it.p2, { hl: key ? "whole" : "" });
          return qcell(idx + 1, `Parts are <b>${it.p1}</b> and <b>${it.p2}</b>. Shade the whole:`,
            `${tenFrameSvg(it.whole, { frames: 2, cell: 16, interactive: true, key })}` +
            `<div class="qrow">${bond}<div>` +
            `<div>${it.p1} + ${it.p2} = ${inp(key, it.whole, { sm: true, size: 2 })}</div>` +
            `<div style="margin-top:4px">${it.whole} − ${it.p1} = ${inp(key, it.p2, { sm: true, size: 2 })}</div>` +
            `</div></div>`, true);
        }), 2),
        `Parts 9 and 5 → shade <b>14</b> dots; 9 + 5 = 14 and 14 − 9 = 5`
      );

      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // ================================================================ 1.CE.1.e
  // Solve addition and subtraction problems within 20
  register({
    code: "1.CE.1.e",
    strand: "CE",
    title: "Add & Subtract Within 20",
    levels: ["Make-Ten Strategy (Ten-Frames)", "Number Line Strategies to 20", "Doubles & Mixed Within 20"],
    build(ctx) {
      // L1: 4 items — Make-10 addition bridging 10 with two-color double ten-frames
      const l1 = ctx.gen(4, (rng) => {
        const a = rng.int(7, 9);
        const b = rng.int(11 - a, 9);
        const need10 = 10 - a;
        const rem = b - need10;
        return { id: `1e_1_${a}_${b}`, a, b, need10, rem, sum: a + b };
      });
      l1.forEach((it, idx) => {
        ctx.rec(1, idx + 1, `Make 10 to add ${it.a} + ${it.b}`,
          `${it.a} + ${it.need10} = 10; 10 + ${it.rem} = ${it.sum}`, `Sum = ${it.sum}`);
      });
      const s1 = sheet(G, ctx, 1, "Add & Subtract Within 20", "Make-Ten Strategy",
        "Use the double ten-frame to make 10 first, then add the extra ones to find the sum.",
        key => grid(l1.map((it, idx) => qcell(idx + 1,
          `Find <span class="big-eq">${it.a} + ${it.b}</span> by making 10:`,
          `${twoColorTenFrameSvg(it.a, it.b, { frames: 2, cell: 17 })}` +
          `<div class="qrow">Make 10: ${it.a} + ${inp(key, it.need10, { sm: true, size: 2 })} = 10</div>` +
          `<div class="qrow">Add rest: 10 + ${inp(key, it.rem, { sm: true, size: 2 })} = ${inp(key, it.sum, { sm: true, size: 2 })}</div>`,
          true)), 2),
        `8 + 5 → Make 10: 8 + <b>2</b> = 10, then 10 + <b>3</b> = <b>13</b>`
      );

      // L2: 5 items in vlist using interactive numberLineSvg (0..20)
      const l2 = ctx.gen(5, (rng, i) => {
        const isAdd = i < 3;
        if (isAdd) {
          const a = rng.int(6, 14);
          const b = rng.int(3, 20 - a);
          return { id: `1e_2_+_${a}_${b}`, op: "+", a, b, ans: a + b };
        }
        const a = rng.int(12, 20);
        const b = rng.int(3, Math.min(9, a - 2));
        return { id: `1e_2_-_${a}_${b}`, op: "−", a, b, ans: a - b };
      });
      l2.forEach((it, idx) => {
        ctx.rec(2, idx + 1, `Use the number line to solve ${it.a} ${it.op} ${it.b}`,
          String(it.ans), `Start at ${it.a}, move ${it.op === "+" ? "right" : "left"} ${it.b}`);
      });
      const s2 = sheet(G, ctx, 2, "Add & Subtract Within 20", "Number Line Strategies",
        "Start at the blue dot. Click the number line to mark your answer, then write the sum or difference.",
        key => vlist(l2.map((it, idx) => {
          const nl = numberLineSvg({
            min: 0, max: 20, step: 1, labelStep: 2, w: 390, h: 46,
            marks: [{ v: it.a, label: String(it.a), color: "#1d4ed8" }],
            interactive: true, key, ans: [it.ans], showVal: true
          });
          return `<div class="qrow" style="justify-content:space-between;width:100%">` +
            `<span><b>${idx + 1})</b> <span class="big-eq">${it.a} ${it.op} ${it.b} =</span> ${inp(key, it.ans, { sm: true, size: 3 })}</span>` +
            `${nl}</div>`;
        })),
        `14 − 6 → Start at 14, jump back 6 → <b>8</b>`
      );

      // L3: 6 items — doubles (6..10), near doubles (5+6..9+10), bridging subtraction within 20
      const l3 = ctx.gen(6, (rng, i) => {
        if (i < 2) {
          const a = rng.int(6, 10);
          return { id: `1e_3_dbl_${a}`, kind: "dbl", a, b: a, op: "+", ans: 2 * a, hint: "Double" };
        }
        if (i < 4) {
          const a = rng.int(5, 9);
          const swap = rng.int(0, 1) === 1;
          const x = swap ? a + 1 : a, y = swap ? a : a + 1;
          return { id: `1e_3_nd_${x}_${y}`, kind: "nd", a: x, b: y, base: a, op: "+", ans: x + y, hint: `Use ${a} + ${a} = ${2 * a}` };
        }
        const total = rng.int(11, 20);
        const sub = rng.int(total - 9, Math.min(9, total - 2));
        return { id: `1e_3_sub_${total}_${sub}`, kind: "sub", a: total, b: sub, op: "−", ans: total - sub, hint: "Bridge through 10" };
      });
      l3.forEach((it, idx) => {
        ctx.rec(3, idx + 1, `Solve ${it.a} ${it.op} ${it.b}`, String(it.ans), it.hint);
      });
      const s3 = sheet(G, ctx, 3, "Add & Subtract Within 20", "Doubles, Near Doubles & Subtraction",
        "Use mental strategies (doubles, near doubles, or bridging 10) to solve each problem.",
        key => grid(l3.map((it, idx) => {
          const ch = makeNumChoices(ctx.rng, it.ans, 2, 20, 4);
          return qcell(idx + 1, `<span class="small">${it.hint}</span>`,
            `<div class="big-eq">${it.a} ${it.op} ${it.b} = ${inp(key, it.ans, { sm: true, size: 3 })}</div>` +
            `<div class="small">Circle your answer to check:</div>` +
            choice(key, ch.opts, ch.idx), true);
        }), 2),
        `7 + 8 → Double 7 + 7 = 14, plus 1 = <b>15</b>`
      );

      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // ================================================================ 1.CE.1.f
  // Single-step join, separate, and part-part-whole stories within 20
  register({
    code: "1.CE.1.f",
    strand: "CE",
    title: "Word Problems Within 20",
    levels: ["Join & Separate Stories", "Part-Part-Whole Stories", "Mixed Single-Step Stories"],
    build(ctx) {
      // L1: 4 items in vlist (2 Join Result Unknown, 2 Separate Result Unknown)
      const l1 = ctx.gen(4, (rng, i) => {
        const [n1, n2] = pickNames(rng, 2);
        const obj = rng.pick(CE_OBJECTS);
        const isJoin = i % 2 === 0;
        if (isJoin) {
          const a = rng.int(5, 12);
          const b = rng.int(3, 20 - a);
          const sum = a + b;
          const text = `${n1} has ${a} ${obj}. ${n2} gives ${n1} ${b} more ${obj}. How many ${obj} does ${n1} have now?`;
          return { id: `1f_1_j_${a}_${b}_${obj}`, isJoin, a, b, ans: sum, obj, text };
        }
        const a = rng.int(10, 20);
        const b = rng.int(3, a - 2);
        const rem = a - b;
        const text = `${n1} had ${a} ${obj}. ${n1} gave ${b} ${obj} to ${n2}. How many ${obj} does ${n1} have left?`;
        return { id: `1f_1_s_${a}_${b}_${obj}`, isJoin, a, b, ans: rem, obj, text };
      });
      l1.forEach((it, idx) => {
        const sym = it.isJoin ? "+" : "−";
        ctx.rec(1, idx + 1, it.text, `${it.ans} ${it.obj}`, `${it.a} ${sym} ${it.b} = ${it.ans}`);
      });
      const s1 = sheet(G, ctx, 1, "Word Problems Within 20", "Join & Separate Stories",
        "Read each story. Choose whether to add or subtract, then write the answer.",
        key => vlist(l1.map((it, idx) =>
          `<div><b>${idx + 1})</b> ${it.text}</div>` +
          `<div class="qrow" style="justify-content:space-between">` +
          `${choice(key, ["Add (+)", "Subtract (−)"], it.isJoin ? 0 : 1)}` +
          `<span>Answer: ${inp(key, it.ans, { sm: true, size: 3 })} ${it.obj}</span>` +
          `</div>`)),
        `Mia has 8 shells and finds 5 more → Add (+) → 8 + 5 = <b>13 shells</b>`
      );

      // L2: 4 items in vlist (2 Part-Part-Whole Whole Unknown, 2 Part Unknown)
      const l2 = ctx.gen(4, (rng, i) => {
        const [n1] = pickNames(rng, 1);
        const obj = rng.pick(CE_OBJECTS);
        const [c1, c2] = rng.pick(COLOR_PAIRS);
        const askWhole = i < 2;
        if (askWhole) {
          const p1 = rng.int(4, 11);
          const p2 = rng.int(3, 20 - p1);
          const whole = p1 + p2;
          const text = `${n1} has ${p1} ${c1} ${obj} and ${p2} ${c2} ${obj} in a box. How many ${obj} are in the box in all?`;
          return { id: `1f_2_w_${p1}_${p2}_${obj}`, askWhole, p1, p2, whole, ans: whole, obj, text };
        }
        const whole = rng.int(11, 20);
        const p1 = rng.int(3, whole - 3);
        const p2 = whole - p1;
        const text = `There are ${whole} ${obj} in a basket. ${p1} are ${c1} and the rest are ${c2}. How many ${obj} are ${c2}?`;
        return { id: `1f_2_p_${whole}_${p1}_${obj}`, askWhole, p1, p2, whole, ans: p2, obj, text };
      });
      l2.forEach((it, idx) => {
        ctx.rec(2, idx + 1, it.text, `${it.ans} ${it.obj}`,
          it.askWhole ? `${it.p1} + ${it.p2} = ${it.whole}` : `${it.whole} − ${it.p1} = ${it.p2}`);
      });
      const s2 = sheet(G, ctx, 2, "Word Problems Within 20", "Part-Part-Whole Stories",
        "Use the number bond to help solve each part-part-whole story problem.",
        key => vlist(l2.map((it, idx) => {
          const bond = numberBondSvg(
            it.askWhole ? (key ? it.whole : "?") : it.whole,
            it.p1,
            it.askWhole ? it.p2 : (key ? it.p2 : "?"),
            { hl: key ? (it.askWhole ? "whole" : "p2") : "", r: 13 }
          );
          return `<div class="qrow" style="justify-content:space-between;flex-wrap:nowrap">` +
            `<div style="flex:1"><div><b>${idx + 1})</b> ${it.text}</div>` +
            `<div class="qrow" style="margin-top:6px">Answer: ${inp(key, it.ans, { sm: true, size: 3 })} ${it.obj}</div></div>` +
            `${bond}</div>`;
        })),
        `14 marbles in all, 6 red → 14 − 6 = <b>8 blue marbles</b>`
      );

      // L3: 4 items in vlist (Join Change Unknown, Separate Change Unknown, Part Unknown, Result Unknown)
      const l3 = ctx.gen(4, (rng, i) => {
        const [n1, n2] = pickNames(rng, 2);
        const obj = rng.pick(CE_OBJECTS);
        if (i === 0) {
          const a = rng.int(5, 11);
          const b = rng.int(3, 20 - a);
          const tot = a + b;
          const text = `${n1} had ${a} ${obj}. ${n2} gave ${n1} some more ${obj}. Now ${n1} has ${tot} ${obj}. How many ${obj} did ${n2} give ${n1}?`;
          return { id: `1f_3_jcu_${a}_${tot}_${obj}`, kind: "jcu", a, b, tot, ans: b, obj, text, eqPre: `${a} + `, eqPost: ` = ${tot}` };
        }
        if (i === 1) {
          const tot = rng.int(12, 20);
          const rem = rng.int(3, tot - 3);
          const b = tot - rem;
          const text = `${n1} had ${tot} ${obj}. ${n1} shared some with ${n2} and has ${rem} ${obj} left. How many ${obj} did ${n1} share?`;
          return { id: `1f_3_scu_${tot}_${rem}_${obj}`, kind: "scu", a: tot, b, rem, ans: b, obj, text, eqPre: `${tot} − `, eqPost: ` = ${rem}` };
        }
        if (i === 2) {
          const tot = rng.int(12, 20);
          const p1 = rng.int(4, tot - 4);
          const p2 = tot - p1;
          const [c1, c2] = rng.pick(COLOR_PAIRS);
          const text = `A jar holds ${tot} ${obj}. ${p1} are ${c1} and the rest are ${c2}. How many ${obj} are ${c2}?`;
          return { id: `1f_3_ppw_${tot}_${p1}_${obj}`, kind: "ppw", a: tot, b: p1, ans: p2, obj, text, eqPre: `${p1} + `, eqPost: ` = ${tot}` };
        }
        const a = rng.int(6, 12);
        const b = rng.int(4, 20 - a);
        const tot = a + b;
        const text = `${n1} collected ${a} ${obj} on Monday and ${b} ${obj} on Tuesday. How many ${obj} did ${n1} collect in all?`;
        return { id: `1f_3_sum_${a}_${b}_${obj}`, kind: "sum", a, b, ans: tot, obj, text, eqPre: `${a} + ${b} = `, eqPost: `` };
      });
      l3.forEach((it, idx) => {
        ctx.rec(3, idx + 1, it.text, `${it.ans} ${it.obj}`, `${it.eqPre}${it.ans}${it.eqPost}`);
      });
      const s3 = sheet(G, ctx, 3, "Word Problems Within 20", "Mixed Single-Step Stories",
        "Read each story carefully. Complete the number sentence and write the final answer.",
        key => vlist(l3.map((it, idx) =>
          `<div><b>${idx + 1})</b> ${it.text}</div>` +
          `<div class="qrow" style="justify-content:space-between">` +
          `<span>Equation: <b>${it.eqPre}</b>${inp(key, it.ans, { sm: true, size: 3 })}<b>${it.eqPost}</b></span>` +
          `<span>Answer: ${inp(key, it.ans, { sm: true, size: 3 })} ${it.obj}</span>` +
          `</div>`)),
        `Leo had 9 cards, got some more, now has 16 → 9 + <b>7</b> = 16 → <b>7 cards</b>`
      );

      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // ================================================================ 1.CE.1.g
  // Find the unknown whole number for a sum or difference of 10 or 20
  register({
    code: "1.CE.1.g",
    strand: "CE",
    title: "Unknown Number Making 10 or 20",
    levels: ["Find the Unknown to Make 10", "Find the Unknown to Make 20", "Sums & Differences of 10 or 20"],
    build(ctx) {
      // L1: 6 items making 10 with tenFrameSvg support
      const l1 = ctx.gen(6, (rng, i) => {
        const a = rng.int(1, 9);
        const b = 10 - a;
        const fmt = i % 3; // 0: a + ? = 10, 1: ? + a = 10, 2: 10 = a + ?
        return { id: `1g_1_${fmt}_${a}`, a, b, fmt };
      });
      l1.forEach((it, idx) => {
        const q = it.fmt === 0 ? `${it.a} + ? = 10` : (it.fmt === 1 ? `? + ${it.a} = 10` : `10 = ${it.a} + ?`);
        ctx.rec(1, idx + 1, `Find the unknown number: ${q}`, String(it.b), `${it.a} + ${it.b} = 10`);
      });
      const s1 = sheet(G, ctx, 1, "Unknown Number Making 10 or 20", "Make 10",
        "Use the ten-frame to find the missing number that makes 10.",
        key => grid(l1.map((it, idx) => {
          const box = inp(key, it.b, { sm: true, size: 2 });
          const eq = it.fmt === 0 ? `${it.a} + ${box} = 10`
            : (it.fmt === 1 ? `${box} + ${it.a} = 10` : `10 = ${it.a} + ${box}`);
          return qcell(idx + 1, `Find the missing number:`,
            `${tenFrameSvg(it.a, { frames: 1, cell: 19 })}<div class="big-eq">${eq}</div>`, true);
        }), 2),
        `6 + <b>4</b> = 10`
      );

      // L2: 6 items making 20 with double tenFrameSvg support
      const l2 = ctx.gen(6, (rng, i) => {
        const a = rng.int(2, 18);
        const b = 20 - a;
        const fmt = i % 3;
        return { id: `1g_2_${fmt}_${a}`, a, b, fmt };
      });
      l2.forEach((it, idx) => {
        const q = it.fmt === 0 ? `${it.a} + ? = 20` : (it.fmt === 1 ? `? + ${it.a} = 20` : `20 = ${it.a} + ?`);
        ctx.rec(2, idx + 1, `Find the unknown number: ${q}`, String(it.b), `${it.a} + ${it.b} = 20`);
      });
      const s2 = sheet(G, ctx, 2, "Unknown Number Making 10 or 20", "Make 20",
        "Use the double ten-frame to find the missing number that makes 20.",
        key => grid(l2.map((it, idx) => {
          const box = inp(key, it.b, { sm: true, size: 2 });
          const eq = it.fmt === 0 ? `${it.a} + ${box} = 20`
            : (it.fmt === 1 ? `${box} + ${it.a} = 20` : `20 = ${it.a} + ${box}`);
          return qcell(idx + 1, `Find the missing number:`,
            `${tenFrameSvg(it.a, { frames: 2, cell: 16 })}<div class="big-eq">${eq}</div>`, true);
        }), 2),
        `13 + <b>7</b> = 20`
      );

      // L3: 6 items mixing sums AND differences equal to 10 or 20 (all numbers 1..20)
      const l3 = ctx.gen(6, (rng, i) => {
        const kind = i % 6;
        if (kind === 0) {
          const a = rng.int(1, 9);
          return { id: `1g_3_s10_${a}`, pre: `${a} + `, post: ` = 10`, ans: 10 - a, note: `Sum of 10` };
        }
        if (kind === 1) {
          const a = rng.int(11, 20);
          return { id: `1g_3_d10a_${a}`, pre: `${a} − `, post: ` = 10`, ans: a - 10, note: `Difference of 10` };
        }
        if (kind === 2) {
          const b = rng.int(1, 10);
          return { id: `1g_3_d10b_${b}`, pre: ``, post: ` − ${b} = 10`, ans: 10 + b, note: `Difference of 10` };
        }
        if (kind === 3) {
          const a = rng.int(3, 17);
          return { id: `1g_3_s20a_${a}`, pre: `${a} + `, post: ` = 20`, ans: 20 - a, note: `Sum of 20` };
        }
        if (kind === 4) {
          const b = rng.int(3, 17);
          return { id: `1g_3_s20b_${b}`, pre: `20 = `, post: ` + ${b}`, ans: 20 - b, note: `Sum of 20` };
        }
        const a = rng.int(12, 20);
        return { id: `1g_3_d10c_${a}`, pre: `10 = ${a} − `, post: ``, ans: a - 10, note: `Difference of 10` };
      });
      l3.forEach((it, idx) => {
        ctx.rec(3, idx + 1, `Find the unknown number: ${it.pre}?${it.post}`, String(it.ans), it.note);
      });
      const s3 = sheet(G, ctx, 3, "Unknown Number Making 10 or 20", "Sums & Differences of 10 or 20",
        "Find the missing number that makes each equation true.",
        key => grid(l3.map((it, idx) => qcell(idx + 1, `Solve for the missing number:`,
          `<div class="big-eq">${it.pre}${inp(key, it.ans, { sm: true, size: 3 })}${it.post}</div>`, true)), 2),
        `17 − <b>7</b> = 10 &nbsp;|&nbsp; 20 = <b>12</b> + 8`
      );

      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // ================================================================ 1.CE.1.h
  // Identify and use + for addition and − for subtraction
  register({
    code: "1.CE.1.h",
    strand: "CE",
    title: "Use + and − Symbols",
    levels: ["Choose + or − With Models", "Make Equations True (+ or −)", "Story Problems: Choose + or −"],
    build(ctx) {
      // L1: 6 items with picGroupSvg + cmp(key, sym, "+,−")
      const l1 = ctx.gen(6, (rng, i) => {
        const isAdd = i % 2 === 0;
        if (isAdd) {
          const a = rng.int(2, 7);
          const b = rng.int(1, Math.min(6, 12 - a));
          return { id: `1h_1_+_${a}_${b}`, sym: "+", a, b, c: a + b };
        }
        const a = rng.int(5, 12);
        const b = rng.int(1, a - 1);
        return { id: `1h_1_-_${a}_${b}`, sym: "−", a, b, c: a - b };
      });
      l1.forEach((it, idx) => {
        ctx.rec(1, idx + 1, `Choose + or −: ${it.a} __ ${it.b} = ${it.c}`, it.sym, `${it.a} ${it.sym} ${it.b} = ${it.c}`);
      });
      const s1 = sheet(G, ctx, 1, "Use + and − Symbols", "Models for Addition & Subtraction",
        "Look at each picture. Click the circle to choose + (add) or − (subtract) to make the equation true.",
        key => grid(l1.map((it, idx) => qcell(idx + 1, `Choose <b>+</b> or <b>−</b>:`,
          `${picGroupSvg(it.a, it.b, it.sym === "+" ? "join" : "separate")}` +
          `<div class="qrow"><span class="big-eq">${it.a}</span> ${cmp(key, it.sym, "+,−")} <span class="big-eq">${it.b} = ${it.c}</span></div>`,
          true)), 2),
        `5 + 3 = 8 (putting together) &nbsp;|&nbsp; 7 − 2 = 5 (taking away)`
      );

      // L2: 8 items within 20 using cmp(key, sym, "+,−") (includes result on left for items 6–7)
      const l2 = ctx.gen(8, (rng, i) => {
        const isAdd = i % 2 === 0;
        const rev = i >= 6;
        if (isAdd) {
          const a = rng.int(3, 13);
          const b = rng.int(1, 20 - a);
          return { id: `1h_2_+_${a}_${b}_${rev}`, sym: "+", a, b, c: a + b, rev };
        }
        const a = rng.int(6, 20);
        const b = rng.int(1, a - 1);
        return { id: `1h_2_-_${a}_${b}_${rev}`, sym: "−", a, b, c: a - b, rev };
      });
      l2.forEach((it, idx) => {
        const q = it.rev ? `${it.c} = ${it.a} __ ${it.b}` : `${it.a} __ ${it.b} = ${it.c}`;
        ctx.rec(2, idx + 1, `Choose + or −: ${q}`, it.sym,
          it.rev ? `${it.c} = ${it.a} ${it.sym} ${it.b}` : `${it.a} ${it.sym} ${it.b} = ${it.c}`);
      });
      const s2 = sheet(G, ctx, 2, "Use + and − Symbols", "Make Number Sentences True",
        "Click each circle to choose + or − so the number sentence is true.",
        key => grid(l2.map((it, idx) => {
          const row = it.rev
            ? `<span class="big-eq">${it.c} = ${it.a}</span> ${cmp(key, it.sym, "+,−")} <span class="big-eq">${it.b}</span>`
            : `<span class="big-eq">${it.a}</span> ${cmp(key, it.sym, "+,−")} <span class="big-eq">${it.b} = ${it.c}</span>`;
          return qcell(idx + 1, `Click to choose <b>+</b> or <b>−</b>:`, `<div class="qrow">${row}</div>`, true);
        }), 2),
        `12 <b>−</b> 4 = 8 &nbsp;|&nbsp; 15 = 9 <b>+</b> 6`
      );

      // L3: 5 short stories in vlist — pick + or − with cmp AND compute answer with inp
      const l3 = ctx.gen(5, (rng, i) => {
        const [n1, n2] = pickNames(rng, 2);
        const obj = rng.pick(CE_OBJECTS);
        const isAdd = i % 2 === 0;
        if (isAdd) {
          const a = rng.int(4, 12);
          const b = rng.int(2, 20 - a);
          const text = `${n1} has ${a} ${obj} and gets ${b} more from ${n2}. How many ${obj} in all?`;
          return { id: `1h_3_+_${a}_${b}_${obj}`, sym: "+", a, b, ans: a + b, obj, text };
        }
        const a = rng.int(9, 20);
        const b = rng.int(2, a - 2);
        const text = `${n1} had ${a} ${obj} and gave ${b} of them to ${n2}. How many ${obj} are left?`;
        return { id: `1h_3_-_${a}_${b}_${obj}`, sym: "−", a, b, ans: a - b, obj, text };
      });
      l3.forEach((it, idx) => {
        ctx.rec(3, idx + 1, it.text, `${it.a} ${it.sym} ${it.b} = ${it.ans}`, `Symbol: ${it.sym}`);
      });
      const s3 = sheet(G, ctx, 3, "Use + and − Symbols", "Stories With + and −",
        "Read each story. Click the circle to choose + or −, then write the answer.",
        key => vlist(l3.map((it, idx) =>
          `<div><b>${idx + 1})</b> ${it.text}</div>` +
          `<div class="qrow"><span class="big-eq">${it.a}</span> ${cmp(key, it.sym, "+,−")} <span class="big-eq">${it.b} =</span> ${inp(key, it.ans, { sm: true, size: 3 })} ${it.obj}</div>`)),
        `Noah had 11 marbles and gave 4 away → 11 <b>−</b> 4 = <b>7</b> marbles`
      );

      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // ================================================================ 1.CE.1.i
  // Understand = as a balance between equivalent expressions
  register({
    code: "1.CE.1.i",
    strand: "CE",
    title: "The Equal Sign (=) as Balance",
    levels: ["Check Balance Scales", "True or False Equations", "Match Balanced Expressions"],
    build(ctx) {
      // L1: 6 items using balanceScaleSvg — find both values and tell if balanced
      const l1 = ctx.gen(6, (rng, i) => {
        const balanced = i % 2 === 0;
        const lv = rng.int(5, 14);
        const rv = balanced ? lv : (lv + rng.pick([-2, -1, 1, 2]));
        if (rv < 3 || rv > 18) return null;
        const left = makeExprVal(rng, lv, 18, true);
        let right = makeExprVal(rng, rv, 18, true);
        if (left.text === right.text) right = { text: String(rv), val: rv };
        return { id: `1i_1_${left.text}_${right.text}`, left, right, lv, rv, balanced };
      });
      l1.forEach((it, idx) => {
        ctx.rec(1, idx + 1, `Does ${it.left.text} balance ${it.right.text}?`,
          `${it.balanced ? "Balanced (=)" : "Not Balanced (≠)"} (${it.lv} and ${it.rv})`,
          it.balanced ? `${it.lv} = ${it.rv}` : `${it.lv} ≠ ${it.rv}`);
      });
      const s1 = sheet(G, ctx, 1, "The Equal Sign (=) as Balance", "Check Balance Scales",
        "Find the value of each pan on the balance scale, then choose whether the two sides balance.",
        key => grid(l1.map((it, idx) => qcell(idx + 1, `Do both sides have the same value?`,
          `${balanceScaleSvg(it.left.text, it.right.text)}` +
          `<div class="qrow small">Left = ${inp(key, it.lv, { sm: true, size: 2 })} &nbsp; Right = ${inp(key, it.rv, { sm: true, size: 2 })}</div>` +
          choice(key, ["Balanced (=)", "Not Balanced (≠)"], it.balanced ? 0 : 1), true)), 2),
        `4 + 3 = 7 and 5 + 2 = 7 → <b>Balanced (=)</b>`
      );

      // L2: 6 items — True or False equations in varied forms (a+b=c, c=a+b, a+b=c+d, a-b=c+d)
      const l2 = ctx.gen(6, (rng, i) => {
        const isTrue = i % 2 === 0;
        const lv = rng.int(5, 16);
        const rv = isTrue ? lv : lv + rng.pick([-2, -1, 1, 2]);
        if (rv < 3 || rv > 19) return null;
        let lTxt, rTxt;
        if (i < 2) {
          lTxt = String(lv);
          rTxt = makeExprVal(rng, rv, 20, true).text;
        } else {
          const eL = makeExprVal(rng, lv, 20, true);
          let eR = makeExprVal(rng, rv, 20, true);
          let tries = 0;
          while (eR.text === eL.text && tries++ < 10) eR = makeExprVal(rng, rv, 20, true);
          if (eR.text === eL.text) return null;
          lTxt = eL.text;
          rTxt = eR.text;
        }
        return { id: `1i_2_${lTxt}_${rTxt}`, lTxt, rTxt, lv, rv, isTrue };
      });
      l2.forEach((it, idx) => {
        ctx.rec(2, idx + 1, `True or False: ${it.lTxt} = ${it.rTxt}`,
          it.isTrue ? "True" : "False", `Left = ${it.lv}, Right = ${it.rv}`);
      });
      const s2 = sheet(G, ctx, 2, "The Equal Sign (=) as Balance", "True or False Equations",
        "Check if both sides of the equal sign have the same value. Select True or False.",
        key => grid(l2.map((it, idx) => qcell(idx + 1, `Is this equation balanced?`,
          `<div class="big-eq">${it.lTxt} = ${it.rTxt}</div>` +
          choice(key, ["True", "False"], it.isTrue ? 0 : 1) +
          `<div class="small">Values: ${inp(key, it.lv, { sm: true, size: 2 })} and ${inp(key, it.rv, { sm: true, size: 2 })}</div>`,
          true)), 2),
        `9 = 4 + 5 → Both sides equal 9 → <b>True</b>`
      );

      // L3: Match 5 equivalent expressions within 20 (all 5 unique values)
      const vals = ctx.rng.shuffle(range(5, 17)).slice(0, 5);
      const pairs = vals.map(v => {
        const e1 = makeExprVal(ctx.rng, v, 20, true);
        let e2 = makeExprVal(ctx.rng, v, 20, true);
        let tries = 0;
        while ((e2.text === e1.text || (e1.op === "+" && e2.op === "+" && e1.a === e2.b && e1.b === e2.a)) && tries++ < 25) {
          e2 = makeExprVal(ctx.rng, v, 20, true);
        }
        return {
          l: `<span class="big-eq">${e1.text}</span>`,
          r: `<span class="big-eq">${e2.text}</span>`,
          plain: `${e1.text} = ${e2.text} (both ${v})`,
          id: `1i_3_${e1.text}_${e2.text}`
        };
      });
      pairs.forEach(p => ctx.used.add(p.id));
      const mData = buildMatchData(ctx.rng, pairs);
      mData.keyLines.forEach((line, idx) => ctx.rec(3, idx + 1, `Match equivalent expression for ${pairs[idx].plain.split(" = ")[0]}`, line, "Balanced expressions"));

      const s3 = sheet(G, ctx, 3, "The Equal Sign (=) as Balance", "Match Equivalent Expressions",
        "Connect each expression on the left to an expression on the right that has the exact same value.",
        key => match(key, mData.leftHtml, mData.rightHtml, mData.perm),
        `6 + 5 connects to <b>14 − 3</b> (both equal 11)`
      );

      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // ================================================================ 1.CE.1.j
  // Identify when two expressions are equal vs. not equal
  register({
    code: "1.CE.1.j",
    strand: "CE",
    title: "Equal (=) or Not Equal (≠)",
    levels: ["Compare Models (= or ≠)", "Compare Expressions (= or ≠)", "Balance Scales (= or ≠)"],
    build(ctx) {
      // L1: 6 items comparing two two-color ten-frame models (within 10) using cmp("=,≠")
      const l1 = ctx.gen(6, (rng, i) => {
        const isEq = i % 2 === 0;
        const a1 = rng.int(1, 7), b1 = rng.int(1, 10 - a1);
        const s1 = a1 + b1;
        const s2 = isEq ? s1 : (s1 + rng.pick([-2, -1, 1, 2]));
        if (s2 < 3 || s2 > 10) return null;
        const a2 = rng.int(1, s2 - 1), b2 = s2 - a2;
        if (isEq && a1 === a2 && b1 === b2) return null;
        return { id: `1j_1_${a1}_${b1}_${a2}_${b2}`, a1, b1, s1, a2, b2, s2, sym: isEq ? "=" : "≠" };
      });
      l1.forEach((it, idx) => {
        ctx.rec(1, idx + 1, `Compare models: ${it.a1} + ${it.b1} __ ${it.a2} + ${it.b2}`,
          it.sym, `${it.s1} ${it.sym} ${it.s2}`);
      });
      const s1 = sheet(G, ctx, 1, "Equal (=) or Not Equal (≠)", "Compare Ten-Frame Models",
        "Count each ten-frame model. Click the circle to choose = (equal) or ≠ (not equal).",
        key => grid(l1.map((it, idx) => qcell(idx + 1,
          `Are the two models equal?`,
          `<div class="qrow" style="flex-wrap:nowrap;gap:4px">${twoColorTenFrameSvg(it.a1, it.b1, { frames: 1, cell: 17 })}${cmp(key, it.sym, "=,≠")}${twoColorTenFrameSvg(it.a2, it.b2, { frames: 1, cell: 17 })}</div>` +
          `<div class="small">${it.a1} + ${it.b1} &nbsp;and&nbsp; ${it.a2} + ${it.b2}</div>`, true)), 2),
        `4 + 3 = 5 + 2 (both 7) &nbsp;|&nbsp; 3 + 5 ≠ 4 + 3 (8 and 7)`
      );

      // L2: 8 items comparing expressions within 20 using cmp("=,≠")
      const l2 = ctx.gen(8, (rng, i) => {
        const isEq = i % 2 === 0;
        const lv = rng.int(5, 17);
        const rv = isEq ? lv : (lv + rng.pick([-3, -2, -1, 1, 2, 3]));
        if (rv < 3 || rv > 19) return null;
        const e1 = makeExprVal(rng, lv, 20, true);
        const e2 = makeExprVal(rng, rv, 20, true);
        if (e1.text === e2.text) return null;
        return { id: `1j_2_${e1.text}_${e2.text}`, e1, e2, sym: isEq ? "=" : "≠" };
      });
      l2.forEach((it, idx) => {
        ctx.rec(2, idx + 1, `${it.e1.text} __ ${it.e2.text}`, it.sym, `${it.e1.val} ${it.sym} ${it.e2.val}`);
      });
      const s2 = sheet(G, ctx, 2, "Equal (=) or Not Equal (≠)", "Compare Expressions Within 20",
        "Click each circle to choose = if both sides have the same value, or ≠ if they are not equal.",
        key => grid(l2.map((it, idx) => qcell(idx + 1, `Choose <b>=</b> or <b>≠</b>:`,
          `<div class="qrow"><span class="big-eq">${it.e1.text}</span> ${cmp(key, it.sym, "=,≠")} <span class="big-eq">${it.e2.text}</span></div>`,
          true)), 2),
        `8 + 4 <b>=</b> 15 − 3 &nbsp;|&nbsp; 9 + 5 <b>≠</b> 8 + 7`
      );

      // L3: 6 items using balanceScaleSvg + cmp("=,≠") + prove by writing both values
      const l3 = ctx.gen(6, (rng, i) => {
        const isEq = i % 2 === 0;
        const lv = rng.int(6, 17);
        const rv = isEq ? lv : (lv + rng.pick([-2, -1, 1, 2]));
        if (rv < 4 || rv > 19) return null;
        const e1 = makeExprVal(rng, lv, 20, true);
        const e2 = makeExprVal(rng, rv, 20, true);
        if (e1.text === e2.text) return null;
        return { id: `1j_3_${e1.text}_${e2.text}`, e1, e2, sym: isEq ? "=" : "≠" };
      });
      l3.forEach((it, idx) => {
        ctx.rec(3, idx + 1, `Compare and justify: ${it.e1.text} __ ${it.e2.text}`,
          `${it.e1.val} ${it.sym} ${it.e2.val}`, `${it.e1.text} = ${it.e1.val}, ${it.e2.text} = ${it.e2.val}`);
      });
      const s3 = sheet(G, ctx, 3, "Equal (=) or Not Equal (≠)", "Prove Equal or Not Equal",
        "Find the value of each side, then click the circle to choose = or ≠.",
        key => grid(l3.map((it, idx) => qcell(idx + 1, `Show both values and choose <b>=</b> or <b>≠</b>:`,
          `${balanceScaleSvg(it.e1.text, it.e2.text)}` +
          `<div class="qrow">${inp(key, it.e1.val, { sm: true, size: 2 })} ${cmp(key, it.sym, "=,≠")} ${inp(key, it.e2.val, { sm: true, size: 2 })}</div>`,
          true)), 2),
        `7 + 6 and 16 − 3 → <b>13 = 13</b>`
      );

      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // ================================================================ 1.CE.1.k
  // Complete balanced equations with equal expressions on both sides
  register({
    code: "1.CE.1.k",
    strand: "CE",
    title: "Complete Balanced Equations",
    levels: ["Balance Scales Within 10", "Balance Sums Within 20", "Balance Mixed + and − Equations"],
    build(ctx) {
      // L1: 6 items within 10 with balanceScaleSvg
      const l1 = ctx.gen(6, (rng, i) => {
        const val = rng.int(5, 10);
        const a = rng.int(1, val - 1), b = val - a;
        const c = rng.int(1, val - 1), d = val - c;
        if (c === a || c === b) return null;
        const rightMiss = i % 2 === 0;
        return { id: `1k_1_${a}_${b}_${c}_${d}_${rightMiss}`, val, a, b, c, d, rightMiss };
      });
      l1.forEach((it, idx) => {
        const q = it.rightMiss ? `${it.a} + ${it.b} = ${it.c} + ?` : `${it.c} + ? = ${it.a} + ${it.b}`;
        ctx.rec(1, idx + 1, `Balance the equation: ${q}`, String(it.d), `Both sides equal ${it.val}`);
      });
      const s1 = sheet(G, ctx, 1, "Complete Balanced Equations", "Balance Within 10",
        "Find the missing number that makes both sides of the balance scale equal.",
        key => grid(l1.map((it, idx) => {
          const lPan = it.rightMiss ? `${it.a} + ${it.b}` : `${it.c} + ?`;
          const rPan = it.rightMiss ? `${it.c} + ?` : `${it.a} + ${it.b}`;
          const eq = it.rightMiss
            ? `${it.a} + ${it.b} = ${it.c} + ${inp(key, it.d, { sm: true, size: 2 })}`
            : `${it.c} + ${inp(key, it.d, { sm: true, size: 2 })} = ${it.a} + ${it.b}`;
          return qcell(idx + 1, `Balance the scale:`,
            `${balanceScaleSvg(lPan, rPan)}<div class="big-eq">${eq}</div>`, true);
        }), 2),
        `5 + 3 = 4 + <b>4</b> (both sides equal 8)`
      );

      // L2: 6 items — balanced addition equations within 20 with varied unknown positions
      const l2 = ctx.gen(6, (rng, i) => {
        const val = rng.int(10, 19);
        const a = rng.int(Math.max(2, val - 10), Math.min(10, val - 2));
        const b = val - a;
        const c = rng.int(Math.max(2, val - 10), Math.min(10, val - 2));
        const d = val - c;
        if (c === a || c === b) return null;
        const pos = i % 3; // 0: a+b = c+?, 1: a+b = ?+d, 2: ?+c = a+b
        return { id: `1k_2_${pos}_${a}_${b}_${c}_${d}`, val, a, b, c, d, pos };
      });
      l2.forEach((it, idx) => {
        const ans = it.pos === 1 ? it.c : it.d;
        const q = it.pos === 0 ? `${it.a} + ${it.b} = ${it.c} + ?`
          : (it.pos === 1 ? `${it.a} + ${it.b} = ? + ${it.d}` : `? + ${it.c} = ${it.a} + ${it.b}`);
        ctx.rec(2, idx + 1, `Balance: ${q}`, String(ans), `Both sides equal ${it.val}`);
      });
      const s2 = sheet(G, ctx, 2, "Complete Balanced Equations", "Balance Addition Within 20",
        "Write the missing number to make both sides of each equation equal.",
        key => grid(l2.map((it, idx) => {
          const ans = it.pos === 1 ? it.c : it.d;
          const box = inp(key, ans, { sm: true, size: 2 });
          const lPan = it.pos === 2 ? `? + ${it.c}` : `${it.a} + ${it.b}`;
          const rPan = it.pos === 0 ? `${it.c} + ?` : (it.pos === 1 ? `? + ${it.d}` : `${it.a} + ${it.b}`);
          const eq = it.pos === 0 ? `${it.a} + ${it.b} = ${it.c} + ${box}`
            : (it.pos === 1 ? `${it.a} + ${it.b} = ${box} + ${it.d}` : `${box} + ${it.c} = ${it.a} + ${it.b}`);
          return qcell(idx + 1, `Find the missing number:`,
            `${balanceScaleSvg(lPan, rPan)}<div class="big-eq">${eq}</div>`, true);
        }), 2),
        `8 + 6 = 9 + <b>5</b> (both equal 14)`
      );

      // L3: 6 items — mixed + and − balanced equations within 20
      const l3 = ctx.gen(6, (rng, i) => {
        const val = rng.int(6, 14);
        const mode = i % 3;
        if (mode === 0) {
          // a + b = m − ?
          const a = rng.int(1, val - 1), b = val - a;
          const m = rng.int(val + 1, Math.min(20, val + 9));
          const ans = m - val;
          return { id: `1k_3_m0_${a}_${b}_${m}`, val, pre: `${a} + ${b} = ${m} − `, post: ``, lPan: `${a} + ${b}`, rPan: `${m} − ?`, ans };
        }
        if (mode === 1) {
          // m − n = c + ?
          const n = rng.int(2, Math.min(9, 20 - val));
          const m = val + n;
          const c = rng.int(1, val - 1);
          const ans = val - c;
          return { id: `1k_3_m1_${m}_${n}_${c}`, val, pre: `${m} − ${n} = ${c} + `, post: ``, lPan: `${m} − ${n}`, rPan: `${c} + ?`, ans };
        }
        // ? − n = a + b
        const n = rng.int(2, Math.min(8, 20 - val));
        const ans = val + n;
        const a = rng.int(1, val - 1), b = val - a;
        return { id: `1k_3_m2_${ans}_${n}_${a}_${b}`, val, pre: ``, post: ` − ${n} = ${a} + ${b}`, lPan: `? − ${n}`, rPan: `${a} + ${b}`, ans };
      });
      l3.forEach((it, idx) => {
        ctx.rec(3, idx + 1, `Balance: ${it.pre}?${it.post}`, String(it.ans), `Both sides equal ${it.val}`);
      });
      const s3 = sheet(G, ctx, 3, "Complete Balanced Equations", "Mixed + and − Balance",
        "Find the missing number so both sides of each addition and subtraction equation balance.",
        key => grid(l3.map((it, idx) => qcell(idx + 1, `Make both sides equal:`,
          `${balanceScaleSvg(it.lPan, it.rPan)}` +
          `<div class="big-eq">${it.pre}${inp(key, it.ans, { sm: true, size: 2 })}${it.post}</div>`, true)), 2),
        `15 − 6 = 4 + <b>5</b> (both equal 9)`
      );

      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // ================================================================ 1.CE.1.l
  // Write an equation to match a picture or story problem
  register({
    code: "1.CE.1.l",
    strand: "CE",
    title: "Equations for Pictures & Stories",
    levels: ["Match Pictures to Equations", "Write Equations From Pictures", "Write Equations From Stories"],
    build(ctx) {
      // L1: 6 items — picGroupSvg + multiple choice of 4 equations
      const l1 = ctx.gen(6, (rng, i) => {
        const isAdd = i % 2 === 0;
        if (isAdd) {
          const a = rng.int(2, 7);
          const b = rng.int(2, Math.min(7, 13 - a));
          const sum = a + b;
          const correct = `${a} + ${b} = ${sum}`;
          const d1 = `${sum} − ${a} = ${b}`;
          const d2 = `${a} + ${b} = ${sum + 1}`;
          const d3 = a > b ? `${a} − ${b} = ${a - b}` : `${b} − ${a} = ${b - a}`;
          const opts = rng.shuffle([correct, d1, d2, d3]);
          return { id: `1l_1_+_${a}_${b}`, isAdd, a, b, ans: sum, correct, opts, idx: opts.indexOf(correct) };
        }
        const a = rng.int(6, 13);
        const b = rng.int(2, a - 2);
        const rem = a - b;
        const correct = `${a} − ${b} = ${rem}`;
        const d1 = `${a} + ${b} = ${a + b}`;
        const d2 = `${a} − ${b} = ${rem + 1}`;
        const d3 = `${rem} + ${a} = ${rem + a}`;
        const opts = rng.shuffle([correct, d1, d2, d3]);
        return { id: `1l_1_-_${a}_${b}`, isAdd, a, b, ans: rem, correct, opts, idx: opts.indexOf(correct) };
      });
      l1.forEach((it, idx) => {
        ctx.rec(1, idx + 1,
          it.isAdd ? `Picture joins ${it.a} blue dots and ${it.b} orange squares.` : `Picture starts with ${it.a} circles and crosses out ${it.b}.`,
          it.correct, it.isAdd ? "Joining → addition" : "Crossing out → subtraction");
      });
      const s1 = sheet(G, ctx, 1, "Equations for Pictures & Stories", "Match Pictures to Equations",
        "Look at each picture. Select the equation that matches the picture.",
        key => grid(l1.map((it, idx) => qcell(idx + 1,
          it.isAdd ? `Which equation joins the two groups?` : `Which equation shows taking away?`,
          `${picGroupSvg(it.a, it.b, it.isAdd ? "join" : "separate")}` +
          choice(key, it.opts, it.idx), true)), 2),
        `4 blue + 3 orange → <b>4 + 3 = 7</b> &nbsp;|&nbsp; 8 with 3 crossed out → <b>8 − 3 = 5</b>`
      );

      // L2: 6 items — write full equation from twoColorTenFrameSvg (3 add) & picGroupSvg (3 subtract)
      const l2 = ctx.gen(6, (rng, i) => {
        const isAdd = i % 2 === 0;
        if (isAdd) {
          const a = rng.int(4, 10);
          const b = rng.int(2, Math.min(9, 18 - a));
          const sum = a + b;
          return {
            id: `1l_2_+_${a}_${b}`, isAdd, a, b, sum,
            disp: `${a} + ${b} = ${sum}`,
            alts: addEqAlts(a, b, sum)
          };
        }
        const a = rng.int(7, 15);
        const b = rng.int(2, a - 2);
        const rem = a - b;
        return {
          id: `1l_2_-_${a}_${b}`, isAdd, a, b, rem,
          disp: `${a} − ${b} = ${rem}`,
          alts: subEqAlts(a, b, rem)
        };
      });
      l2.forEach((it, idx) => {
        ctx.rec(2, idx + 1,
          it.isAdd ? `Write an addition equation for ${it.a} blue and ${it.b} yellow dots.` : `Write a subtraction equation for ${it.a} dots with ${it.b} crossed out.`,
          it.disp, it.isAdd ? `Also accepts ${it.b} + ${it.a} = ${it.sum}` : `Subtraction equation`);
      });
      const s2 = sheet(G, ctx, 2, "Equations for Pictures & Stories", "Write Equations From Pictures",
        "Write an addition or subtraction equation to match each picture (for example, 6 + 5 = 11 or 12 - 4 = 8).",
        key => grid(l2.map((it, idx) => qcell(idx + 1,
          it.isAdd ? `Write an <b>addition</b> equation:` : `Write a <b>subtraction</b> equation:`,
          `${it.isAdd ? twoColorTenFrameSvg(it.a, it.b, { frames: it.sum > 10 ? 2 : 1, cell: 17 }) : picGroupSvg(it.a, it.b, "separate")}` +
          `<div class="qrow">Equation: ${inp(key, it.alts, { disp: it.disp, size: 12, ph: it.isAdd ? "a + b = c" : "a - b = c" })}</div>`,
          true)), 2),
        `7 blue + 5 yellow → <b>7 + 5 = 12</b>`
      );

      // L3: 4 story problems in vlist — write the matching equation AND final answer
      const l3 = ctx.gen(4, (rng, i) => {
        const [n1, n2] = pickNames(rng, 2);
        const obj = rng.pick(CE_OBJECTS);
        const isAdd = i % 2 === 0;
        if (isAdd) {
          const a = rng.int(5, 11);
          const b = rng.int(3, 20 - a);
          const sum = a + b;
          const text = i === 0
            ? `${n1} picked ${a} ${obj} and ${n2} picked ${b} ${obj}. How many ${obj} did they pick altogether?`
            : `${n1} has ${a} ${obj} in a bag and puts ${b} more ${obj} inside. How many ${obj} are in the bag now?`;
          return { id: `1l_3_+_${a}_${b}_${obj}`, isAdd, a, b, ans: sum, obj, text, disp: `${a} + ${b} = ${sum}`, alts: addEqAlts(a, b, sum) };
        }
        const a = rng.int(10, 20);
        const b = rng.int(3, a - 2);
        const rem = a - b;
        const text = i === 1
          ? `${n1} had ${a} ${obj}. ${n1} gave ${b} ${obj} to ${n2}. How many ${obj} does ${n1} have left?`
          : `There were ${a} ${obj} on a table. ${b} ${obj} were taken away. How many ${obj} are still on the table?`;
        return { id: `1l_3_-_${a}_${b}_${obj}`, isAdd, a, b, ans: rem, obj, text, disp: `${a} − ${b} = ${rem}`, alts: subEqAlts(a, b, rem) };
      });
      l3.forEach((it, idx) => {
        ctx.rec(3, idx + 1, it.text, `${it.disp} (${it.ans} ${it.obj})`, it.isAdd ? "Addition story" : "Subtraction story");
      });
      const s3 = sheet(G, ctx, 3, "Equations for Pictures & Stories", "Write Equations From Stories",
        "Read each story problem. Write an equation that matches the story, then write the answer.",
        key => vlist(l3.map((it, idx) =>
          `<div><b>${idx + 1})</b> ${it.text}</div>` +
          `<div class="qrow" style="justify-content:space-between">` +
          `<span>Equation: ${inp(key, it.alts, { disp: it.disp, size: 12, ph: "e.g. 9 + 4 = 13" })}</span>` +
          `<span>Answer: ${inp(key, it.ans, { sm: true, size: 3 })} ${it.obj}</span>` +
          `</div>`)),
        `13 apples, 5 eaten → Equation: <b>13 − 5 = 8</b> &nbsp;|&nbsp; Answer: <b>8 apples</b>`
      );

      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // ================================================================ 1.CE.1 (Parent Review)
  // Comprehensive review of all 12 Grade 1 CE sub-standards
  register({
    code: "1.CE.1",
    strand: "CE",
    title: "Addition & Subtraction Review",
    parent: [
      "1.CE.1.a", "1.CE.1.b", "1.CE.1.c", "1.CE.1.d", "1.CE.1.e", "1.CE.1.f",
      "1.CE.1.g", "1.CE.1.h", "1.CE.1.i", "1.CE.1.j", "1.CE.1.k", "1.CE.1.l"
    ],
    levels: ["Facts & Models Within 10", "Strategies & Stories Within 20", "Symbols, Balance & Equations"],
    build(ctx) {
      // -------- Level 1: 6 items reviewing 1.CE.1.a, 1.CE.1.b, 1.CE.1.c, 1.CE.1.g (within 10)
      const q1a = ctx.gen(1, rng => {
        const w = rng.int(5, 10), a = rng.int(1, w - 1), b = w - a;
        return { id: `1ce_1a_${w}_${a}`, w, a, b };
      })[0];
      const q1b = ctx.gen(1, rng => {
        const w = rng.int(6, 10), p1 = rng.int(2, w - 2), p2 = w - p1;
        return { id: `1ce_1b_${w}_${p1}`, w, p1, p2 };
      })[0];
      const q1c = ctx.gen(1, rng => {
        const isAdd = rng.int(0, 1) === 0;
        const j = rng.int(1, 3);
        const start = isAdd ? rng.int(2, 10 - j) : rng.int(j + 2, 10);
        const ans = isAdd ? start + j : start - j;
        return { id: `1ce_1c_${isAdd ? "+" : "-"}_${start}_${j}`, op: isAdd ? "+" : "−", start, j, ans };
      })[0];
      const q1d = ctx.gen(1, rng => {
        const a = rng.int(2, 8);
        return { id: `1ce_1d_${a}`, a, b: 10 - a };
      })[0];
      const q1e = ctx.gen(1, rng => {
        const sum = rng.int(5, 10), a = rng.int(1, sum - 1), b = sum - a;
        return { id: `1ce_1e_${a}_${b}`, a, b, sum };
      })[0];
      const q1f = ctx.gen(1, rng => {
        const a = rng.int(5, 10), b = rng.int(1, a - 1);
        return { id: `1ce_1f_${a}_${b}`, a, b, diff: a - b };
      })[0];

      ctx.rec(1, 1, `Ten-frame parts: ${q1a.a} blue + ${q1a.b} yellow`, `${q1a.a} + ${q1a.b} = ${q1a.w}`, "1.CE.1.a");
      ctx.rec(1, 2, `Number bond: whole ${q1b.w}, part ${q1b.p1}, missing part?`, String(q1b.p2), "1.CE.1.a");
      ctx.rec(1, 3, `Number line: ${q1c.start} ${q1c.op} ${q1c.j}`, String(q1c.ans), "1.CE.1.b");
      ctx.rec(1, 4, `Make 10: ${q1d.a} + ? = 10`, String(q1d.b), "1.CE.1.g");
      ctx.rec(1, 5, `Addition fact: ${q1e.a} + ${q1e.b}`, String(q1e.sum), "1.CE.1.c");
      ctx.rec(1, 6, `Subtraction fact: ${q1f.a} − ${q1f.b}`, String(q1f.diff), "1.CE.1.c");

      const s1 = sheet(G, ctx, 1, "Addition & Subtraction Review", "Models & Facts Within 10",
        "Use ten-frames, number bonds, number lines, and mental math to solve each problem.",
        key => grid([
          qcell(1, `Write the parts and whole:`,
            `${twoColorTenFrameSvg(q1a.a, q1a.b, { frames: 1, cell: 19 })}` +
            `<div class="qrow">${inp(key, q1a.a, { sm: true, size: 2 })} + ${inp(key, q1a.b, { sm: true, size: 2 })} = ${inp(key, q1a.w, { sm: true, size: 2 })}</div>`, true),
          qcell(2, `Find the missing part:`,
            `<div class="qrow">${numberBondSvg(q1b.w, q1b.p1, key ? q1b.p2 : "?", { hl: key ? "p2" : "" })}<span class="big-eq">${q1b.p1} + ${inp(key, q1b.p2, { sm: true, size: 2 })} = ${q1b.w}</span></div>`, true),
          qcell(3, `Plot & solve <span class="big-eq">${q1c.start} ${q1c.op} ${q1c.j} =</span> ${inp(key, q1c.ans, { sm: true, size: 2 })}`,
            numberLineSvg({ min: 0, max: 10, step: 1, labelStep: 1, w: 260, h: 46, marks: [{ v: q1c.start, label: String(q1c.start), color: "#1d4ed8" }], interactive: true, key, ans: [q1c.ans], showVal: true }), true),
          qcell(4, `Make 10:`,
            `${tenFrameSvg(q1d.a, { frames: 1, cell: 19 })}<div class="big-eq">${q1d.a} + ${inp(key, q1d.b, { sm: true, size: 2 })} = 10</div>`, true),
          qcell(5, `Addition fact within 10:`,
            `<div class="big-eq">${q1e.a} + ${q1e.b} = ${inp(key, q1e.sum, { sm: true, size: 3 })}</div>`, true),
          qcell(6, `Subtraction fact within 10:`,
            `<div class="big-eq">${q1f.a} − ${q1f.b} = ${inp(key, q1f.diff, { sm: true, size: 3 })}</div>`, true)
        ], 2),
        `3 + 7 = <b>10</b> &nbsp;|&nbsp; 9 − 4 = <b>5</b>`
      );

      // -------- Level 2: 6 items reviewing 1.CE.1.d, 1.CE.1.e, 1.CE.1.f, 1.CE.1.g (within 20)
      const q2a = ctx.gen(1, rng => {
        const n = rng.int(11, 19);
        return { id: `1ce_2a_${n}`, n, ones: n - 10 };
      })[0];
      const q2b = ctx.gen(1, rng => {
        const w = rng.int(12, 19), p1 = rng.int(4, 9), p2 = w - p1;
        return { id: `1ce_2b_${w}_${p1}`, w, p1, p2 };
      })[0];
      const q2c = ctx.gen(1, rng => {
        const a = rng.int(7, 9), b = rng.int(11 - a, 9);
        return { id: `1ce_2c_${a}_${b}`, a, b, sum: a + b };
      })[0];
      const q2d = ctx.gen(1, rng => {
        const a = rng.int(12, 20), b = rng.int(4, Math.min(9, a - 2));
        return { id: `1ce_2d_${a}_${b}`, a, b, diff: a - b };
      })[0];
      const q2e = ctx.gen(1, rng => {
        const a = rng.int(4, 16);
        return { id: `1ce_2e_${a}`, a, b: 20 - a };
      })[0];
      const q2f = ctx.gen(1, rng => {
        const [n1, n2] = pickNames(rng, 2);
        const obj = rng.pick(CE_OBJECTS);
        const isAdd = rng.int(0, 1) === 0;
        if (isAdd) {
          const a = rng.int(6, 11), b = rng.int(4, 20 - a);
          return { id: `1ce_2f_+_${a}_${b}_${obj}`, text: `${n1} has ${a} ${obj} and ${n2} gives ${n1} ${b} more. How many ${obj} now?`, ans: a + b, obj, note: `${a} + ${b} = ${a + b}` };
        }
        const a = rng.int(12, 19), b = rng.int(4, a - 3);
        return { id: `1ce_2f_-_${a}_${b}_${obj}`, text: `${n1} had ${a} ${obj} and gave ${b} to ${n2}. How many ${obj} are left?`, ans: a - b, obj, note: `${a} − ${b} = ${a - b}` };
      })[0];

      ctx.rec(2, 1, `Teen number ten-frame: 10 + ? = ${q2a.n}`, `10 + ${q2a.ones} = ${q2a.n}`, "1.CE.1.d");
      ctx.rec(2, 2, `Number bond to 20: whole ${q2b.w}, part ${q2b.p1}, missing part?`, String(q2b.p2), "1.CE.1.d");
      ctx.rec(2, 3, `Add within 20: ${q2c.a} + ${q2c.b}`, String(q2c.sum), "1.CE.1.e");
      ctx.rec(2, 4, `Subtract within 20: ${q2d.a} − ${q2d.b}`, String(q2d.diff), "1.CE.1.e");
      ctx.rec(2, 5, `Make 20: ${q2e.a} + ? = 20`, String(q2e.b), "1.CE.1.g");
      ctx.rec(2, 6, q2f.text, `${q2f.ans} ${q2f.obj}`, `1.CE.1.f (${q2f.note})`);

      const s2 = sheet(G, ctx, 2, "Addition & Subtraction Review", "Strategies & Stories Within 20",
        "Solve each addition, subtraction, missing-number, and story problem within 20.",
        key => grid([
          qcell(1, `Complete the teen number:`,
            `${tenFrameSvg(q2a.n, { frames: 2, cell: 16 })}<div class="big-eq">10 + ${inp(key, q2a.ones, { sm: true, size: 2 })} = ${inp(key, q2a.n, { sm: true, size: 2 })}</div>`, true),
          qcell(2, `Find the missing part:`,
            `<div class="qrow">${numberBondSvg(q2b.w, q2b.p1, key ? q2b.p2 : "?", { hl: key ? "p2" : "" })}<span class="big-eq">${q2b.w} − ${q2b.p1} = ${inp(key, q2b.p2, { sm: true, size: 2 })}</span></div>`, true),
          qcell(3, `Add by making 10:`,
            `${twoColorTenFrameSvg(q2c.a, q2c.b, { frames: 2, cell: 16 })}<div class="big-eq">${q2c.a} + ${q2c.b} = ${inp(key, q2c.sum, { sm: true, size: 3 })}</div>`, true),
          qcell(4, `Subtract <span class="big-eq">${q2d.a} − ${q2d.b} =</span> ${inp(key, q2d.diff, { sm: true, size: 2 })}`,
            numberLineSvg({ min: 0, max: 20, step: 1, labelStep: 2, w: 265, h: 46, marks: [{ v: q2d.a, label: String(q2d.a), color: "#1d4ed8" }], interactive: true, key, ans: [q2d.diff], showVal: true }), true),
          qcell(5, `Find the unknown to make 20:`,
            `<div class="big-eq">${q2e.a} + ${inp(key, q2e.b, { sm: true, size: 3 })} = 20</div>`, true),
          qcell(6, `Story problem:`,
            `<div class="small" style="color:#111">${q2f.text}</div><div class="qrow">Answer: ${inp(key, q2f.ans, { sm: true, size: 3 })} ${q2f.obj}</div>`, false)
        ], 2),
        `8 + 6 = <b>14</b> &nbsp;|&nbsp; 13 + <b>7</b> = 20`
      );

      // -------- Level 3: 6 items reviewing 1.CE.1.h, 1.CE.1.i, 1.CE.1.j, 1.CE.1.k, 1.CE.1.l
      const q3a = ctx.gen(1, rng => {
        const isAdd = rng.int(0, 1) === 0;
        if (isAdd) {
          const a = rng.int(4, 12), b = rng.int(2, 20 - a);
          return { id: `1ce_3a_+_${a}_${b}`, sym: "+", a, b, c: a + b };
        }
        const a = rng.int(9, 19), b = rng.int(2, a - 2);
        return { id: `1ce_3a_-_${a}_${b}`, sym: "−", a, b, c: a - b };
      })[0];
      const q3b = ctx.gen(1, rng => {
        const isEq = rng.int(0, 1) === 0;
        const lv = rng.int(6, 15);
        const rv = isEq ? lv : lv + rng.pick([-2, -1, 1, 2]);
        const e1 = makeExprVal(rng, lv, 20, true);
        const e2 = makeExprVal(rng, rv, 20, true);
        if (e1.text === e2.text) return null;
        return { id: `1ce_3b_${e1.text}_${e2.text}`, e1, e2, isEq };
      })[0];
      const q3c = ctx.gen(1, rng => {
        const isEq = rng.int(0, 1) === 0;
        const lv = rng.int(6, 16);
        const rv = isEq ? lv : lv + rng.pick([-2, -1, 1, 2]);
        const e1 = makeExprVal(rng, lv, 20, true);
        const e2 = makeExprVal(rng, rv, 20, true);
        if (e1.text === e2.text) return null;
        return { id: `1ce_3c_${e1.text}_${e2.text}`, e1, e2, sym: isEq ? "=" : "≠" };
      })[0];
      const q3d = ctx.gen(1, rng => {
        const val = rng.int(8, 16);
        const a = rng.int(2, val - 2), b = val - a;
        const c = rng.int(2, val - 2), d = val - c;
        if (c === a || c === b) return null;
        return { id: `1ce_3d_${a}_${b}_${c}_${d}`, val, a, b, c, d };
      })[0];
      const q3e = ctx.gen(1, rng => {
        const val = rng.int(6, 12);
        const a = rng.int(2, val - 2), b = val - a;
        const m = rng.int(val + 2, Math.min(20, val + 8));
        const ans = m - val;
        return { id: `1ce_3e_${a}_${b}_${m}`, val, a, b, m, ans };
      })[0];
      const q3f = ctx.gen(1, rng => {
        const isAdd = rng.int(0, 1) === 0;
        if (isAdd) {
          const a = rng.int(3, 7), b = rng.int(2, 6);
          const sum = a + b;
          return { id: `1ce_3f_+_${a}_${b}`, isAdd, a, b, disp: `${a} + ${b} = ${sum}`, alts: addEqAlts(a, b, sum) };
        }
        const a = rng.int(7, 13), b = rng.int(2, a - 2);
        const rem = a - b;
        return { id: `1ce_3f_-_${a}_${b}`, isAdd, a, b, disp: `${a} − ${b} = ${rem}`, alts: subEqAlts(a, b, rem) };
      })[0];

      ctx.rec(3, 1, `Choose + or −: ${q3a.a} __ ${q3a.b} = ${q3a.c}`, q3a.sym, "1.CE.1.h");
      ctx.rec(3, 2, `Balance check: ${q3b.e1.text} and ${q3b.e2.text}`, q3b.isEq ? "Balanced (=)" : "Not Balanced (≠)", "1.CE.1.i");
      ctx.rec(3, 3, `Equal or not equal: ${q3c.e1.text} __ ${q3c.e2.text}`, q3c.sym, "1.CE.1.j");
      ctx.rec(3, 4, `Balance equation: ${q3d.a} + ${q3d.b} = ${q3d.c} + ?`, String(q3d.d), "1.CE.1.k");
      ctx.rec(3, 5, `Balance mixed equation: ${q3e.a} + ${q3e.b} = ${q3e.m} − ?`, String(q3e.ans), "1.CE.1.k");
      ctx.rec(3, 6, `Write equation for picture (${q3f.isAdd ? `${q3f.a} and ${q3f.b}` : `${q3f.a} cross out ${q3f.b}`})`, q3f.disp, "1.CE.1.l");

      const s3 = sheet(G, ctx, 3, "Addition & Subtraction Review", "Symbols, Balance & Equations",
        "Use +, −, =, and ≠ to check, balance, and write equations.",
        key => grid([
          qcell(1, `Choose <b>+</b> or <b>−</b>:`,
            `<div class="qrow"><span class="big-eq">${q3a.a}</span> ${cmp(key, q3a.sym, "+,−")} <span class="big-eq">${q3a.b} = ${q3a.c}</span></div>`, true),
          qcell(2, `Do both pans balance?`,
            `${balanceScaleSvg(q3b.e1.text, q3b.e2.text)}` +
            choice(key, ["Balanced (=)", "Not Balanced (≠)"], q3b.isEq ? 0 : 1), true),
          qcell(3, `Choose <b>=</b> or <b>≠</b>:`,
            `<div class="qrow"><span class="big-eq">${q3c.e1.text}</span> ${cmp(key, q3c.sym, "=,≠")} <span class="big-eq">${q3c.e2.text}</span></div>`, true),
          qcell(4, `Balance the equation:`,
            `${balanceScaleSvg(`${q3d.a} + ${q3d.b}`, `${q3d.c} + ?`)}<div class="big-eq">${q3d.a} + ${q3d.b} = ${q3d.c} + ${inp(key, q3d.d, { sm: true, size: 2 })}</div>`, true),
          qcell(5, `Balance with subtraction:`,
            `<div class="big-eq">${q3e.a} + ${q3e.b} = ${q3e.m} − ${inp(key, q3e.ans, { sm: true, size: 2 })}</div>`, true),
          qcell(6, `Write an equation for the picture:`,
            `${picGroupSvg(q3f.a, q3f.b, q3f.isAdd ? "join" : "separate")}` +
            `<div class="qrow">${inp(key, q3f.alts, { disp: q3f.disp, size: 12, ph: "e.g. 5 + 3 = 8" })}</div>`, true)
        ], 2),
        `6 + 5 = 15 − <b>4</b> &nbsp;|&nbsp; 8 + 4 <b>≠</b> 7 + 4`
      );

      return { 1: s1, 2: s2, 3: s3 };
    }
  });
})();
