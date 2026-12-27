/* Grade 1 Virginia 2023 SOL — Number and Number Sense (NS)
 * Implements all 19 NS codes:
 *   1.NS.1, 1.NS.1.a, 1.NS.1.b, 1.NS.1.c, 1.NS.1.d, 1.NS.1.e, 1.NS.1.f, 1.NS.1.g
 *   1.NS.2, 1.NS.2.a, 1.NS.2.b, 1.NS.2.c, 1.NS.2.d, 1.NS.2.e, 1.NS.2.f
 *   1.NS.3, 1.NS.3.a, 1.NS.3.b, 1.NS.3.c
 */
(() => {
  "use strict";

  const G = typeof GRADE !== "undefined" ? GRADE : 1;

  // ---------------------------------------------------------------- Local constants & helpers
  const SHARE_FOODS = [
    { name: "pizza", kind: "circle" },
    { name: "pie", kind: "circle" },
    { name: "cookie", kind: "circle" },
    { name: "pancake", kind: "circle" },
    { name: "waffle", kind: "circle" },
    { name: "brownie", kind: "bar" },
    { name: "granola bar", kind: "bar" },
    { name: "sandwich", kind: "bar" },
    { name: "chocolate bar", kind: "bar" },
    { name: "fruit strip", kind: "bar" }
  ];

  const PAIR_ITEMS = [
    "socks", "mittens", "shoes", "cherries", "boots", "gloves", "earrings", "wheels", "wings", "eyes"
  ];

  const COUNT_OBJECTS = [
    "stickers", "marbles", "pencils", "beads", "buttons", "crayons", "blocks",
    "shells", "acorns", "stars", "cards", "pebbles", "markers", "ribbons", "clips"
  ];

  const COIN_INFO = {
    P: { code: "P", name: "penny", plural: "pennies", cap: "Penny", val: 1 },
    N: { code: "N", name: "nickel", plural: "nickels", cap: "Nickel", val: 5 },
    D: { code: "D", name: "dime", plural: "dimes", cap: "Dime", val: 10 }
  };

  function cap(s) {
    return s ? s[0].toUpperCase() + s.slice(1) : "";
  }

  function makeNumChoices(rng, ans, min = 0, max = 120, k = 3, step = 1) {
    const set = new Set([ans]);
    const rawDeltas = step > 1
      ? [-3 * step, -2 * step, -step, step, 2 * step, 3 * step, -4 * step, 4 * step]
      : [-10, -5, -3, -2, -1, 1, 2, 3, 5, 10];
    for (const d of rng.shuffle(rawDeltas)) {
      if (set.size >= k) break;
      const cand = ans + d;
      if (cand >= min && cand <= max) set.add(cand);
    }
    let guard = 0;
    while (set.size < k && guard++ < 200) {
      const nSteps = Math.floor((max - min) / step);
      const cand = min + rng.int(0, Math.max(1, nSteps)) * step;
      if (cand >= min && cand <= max) set.add(cand);
    }
    const opts = rng.shuffle([...set]).map(String);
    return { opts, idx: opts.indexOf(String(ans)) };
  }

  function ensureUnsorted(rng, vals) {
    const strSorted = vals.map(String);
    let cand = rng.shuffle(strSorted);
    let tries = 0;
    while (cand.every((v, i) => v === strSorted[i]) && tries++ < 20) {
      cand = rng.shuffle(strSorted);
    }
    if (cand.every((v, i) => v === strSorted[i]) && cand.length >= 2) {
      cand = [cand[1], cand[0], ...cand.slice(2)];
    }
    return cand;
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

  // Sequence box chain: e.g. [14] → [15] → [ __ ] → [ __ ] → [ __ ]
  function seqChainHtml(nums, blankSet, key, opts = {}) {
    const arrow = opts.arrow || "→";
    const boxStyle = "display:inline-flex;align-items:center;justify-content:center;min-width:34px;height:30px;padding:0 5px;border:1.3px solid #334155;border-radius:6px;background:#f8fafc;font-weight:700;font-size:12.5pt;";
    const blankBoxStyle = "display:inline-flex;align-items:center;justify-content:center;min-width:40px;height:30px;padding:0 4px;border:1.3px dashed #1d4ed8;border-radius:6px;background:#fff;";
    return `<div class="qrow" style="gap:4px">${nums.map((v, i) => {
      const box = blankSet.has(i)
        ? `<span style="${blankBoxStyle}">${inp(key, v, { sm: true, size: 3 })}</span>`
        : `<span style="${boxStyle}">${v}</span>`;
      return i < nums.length - 1 ? `${box}<span class="small">${arrow}</span>` : box;
    }).join("")}</div>`;
  }

  // Like coins wrapped into 1 or 2 tidy rows so they never overflow a cell
  function likeCoinsSvg(coin, count) {
    const maxPerRow = coin === "N" ? 8 : (coin === "P" ? 9 : 10);
    if (count <= maxPerRow) {
      return coinsSvg(Array(count).fill(coin));
    }
    const r1 = Math.ceil(count / 2);
    const r2 = count - r1;
    return `<div style="display:flex;flex-direction:column;align-items:center;gap:2px">` +
      `${coinsSvg(Array(r1).fill(coin))}${coinsSvg(Array(r2).fill(coin))}</div>`;
  }

  // Pairs of dots in rounded groups of 2 for skip-counting by 2s (up to 15 pairs = 30)
  function pairsSvg(pairCount, opts = {}) {
    const fill = opts.fill || "#2563eb";
    const perRow = Math.min(5, Math.max(1, pairCount));
    const rows = Math.ceil(pairCount / perRow);
    const gw = 38, gh = 22, gx = 6, gy = 6;
    const W = perRow * gw + (perRow - 1) * gx + 6;
    const Hh = rows * gh + (rows - 1) * gy + 6;
    const parts = [];
    for (let i = 0; i < pairCount; i++) {
      const r = Math.floor(i / perRow), c = i % perRow;
      const x = 3 + c * (gw + gx), y = 3 + r * (gh + gy);
      parts.push(`<rect x="${x}" y="${y}" width="${gw}" height="${gh}" rx="6" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.2"/>`);
      parts.push(`<circle cx="${x + 12}" cy="${y + gh / 2}" r="5.2" fill="${fill}"/>`);
      parts.push(`<circle cx="${x + 26}" cy="${y + gh / 2}" r="5.2" fill="${fill}"/>`);
    }
    return `<span class="svgwrap"><svg width="${W}" height="${Hh}" viewBox="0 0 ${W} ${Hh}" xmlns="http://www.w3.org/2000/svg">${parts.join("")}</svg></span>`;
  }

  // Mini 120-chart excerpt (2 or 3 rows × 4 or 5 cols)
  function miniChartHtml(startRowBase, startCol, rows, cols, blankVals, key) {
    const bSet = new Set(blankVals);
    let trs = "";
    for (let r = 0; r < rows; r++) {
      let tds = "";
      for (let c = 0; c < cols; c++) {
        const val = startRowBase + r * 10 + startCol + c;
        if (bSet.has(val)) {
          tds += `<td style="background:#eff6ff;min-width:40px">${inp(key, val, { sm: true, size: 3 })}</td>`;
        } else {
          tds += `<td style="min-width:34px;font-weight:700">${val}</td>`;
        }
      }
      trs += `<tr>${tds}</tr>`;
    }
    return `<table class="dtab">${trs}</table>`;
  }

  // Visual estimation benchmark + collection box (up to 120 dots)
  function estimateDotsSvg(actualCount, benchCount = 10, seed = 1) {
    const rng = new Rng(hashStr(`est_${actualCount}_${benchCount}_${seed}`));
    const W = 250, Hh = 74;
    const parts = [];
    // Left box: benchmark
    parts.push(`<rect x="2" y="14" width="66" height="56" rx="6" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.3"/>`);
    parts.push(`<text x="35" y="10" text-anchor="middle" font-size="9.5" font-weight="700" fill="#15803d">Group of ${benchCount}</text>`);
    const bCols = benchCount <= 10 ? 5 : 5;
    const bRows = Math.ceil(benchCount / bCols);
    for (let i = 0; i < benchCount; i++) {
      const r = Math.floor(i / bCols), c = i % bCols;
      const cx = 11 + c * 11.5;
      const cy = 24 + r * (bRows > 2 ? 12 : 18);
      parts.push(`<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="3.4" fill="#16a34a"/>`);
    }
    // Right box: collection to estimate
    parts.push(`<rect x="78" y="14" width="170" height="56" rx="6" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.3"/>`);
    parts.push(`<text x="163" y="10" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1d4ed8">Collection (Estimate)</text>`);
    // Place dots cleanly in a jittered grid so density accurately reflects count
    const cols = actualCount <= 25 ? 8 : (actualCount <= 60 ? 13 : 20);
    const rows = Math.ceil(actualCount / cols);
    const cellW = 158 / cols;
    const cellH = 46 / Math.max(1, rows);
    const rad = actualCount <= 35 ? 3.2 : (actualCount <= 75 ? 2.6 : 2.1);
    const order = rng.shuffle(range(0, rows * cols - 1)).slice(0, actualCount);
    for (const idx of order) {
      const r = Math.floor(idx / cols), c = idx % cols;
      const jx = (rng.next() - 0.5) * cellW * 0.35;
      const jy = (rng.next() - 0.5) * cellH * 0.35;
      const cx = 84 + (c + 0.5) * cellW + jx;
      const cy = 19 + (r + 0.5) * cellH + jy;
      parts.push(`<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${rad}" fill="#2563eb"/>`);
    }
    return `<span class="svgwrap"><svg width="${W}" height="${Hh}" viewBox="0 0 ${W} ${Hh}" xmlns="http://www.w3.org/2000/svg" font-family="AH,Arial">${parts.join("")}</svg></span>`;
  }

  // Partitioned shape SVG (equal or unequal halves/fourths) for 1.NS.3.c & 1.NS.3
  function partShapeSvg(shape, d, equal, opts = {}) {
    const variant = opts.variant || 0;
    const shade = opts.shade || 0;
    const fill = opts.fill || "#bfdbfe";
    const small = !!opts.small;

    if (shape === "circle") {
      const r = small ? 22 : 28;
      const cx = r + 3, cy = r + 3, sz = 2 * r + 6;
      const parts = [];
      if (equal) {
        if (shade > 0) return fractionCircleSvg(shade, d, { r, wholes: 1, fill });
        parts.push(`<circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="${INK}" stroke-width="1.4"/>`);
        if (d === 2) {
          const ang = (variant % 3) * (Math.PI / 4); // 0=horiz, 45=diag, 90=vert
          const dx = r * Math.cos(ang), dy = r * Math.sin(ang);
          parts.push(`<line x1="${(cx - dx).toFixed(1)}" y1="${(cy - dy).toFixed(1)}" x2="${(cx + dx).toFixed(1)}" y2="${(cy + dy).toFixed(1)}" stroke="${INK}" stroke-width="1.4"/>`);
        } else {
          const base = (variant % 2) * (Math.PI / 4);
          for (let k = 0; k < 2; k++) {
            const ang = base + k * (Math.PI / 2);
            const dx = r * Math.cos(ang), dy = r * Math.sin(ang);
            parts.push(`<line x1="${(cx - dx).toFixed(1)}" y1="${(cy - dy).toFixed(1)}" x2="${(cx + dx).toFixed(1)}" y2="${(cy + dy).toFixed(1)}" stroke="${INK}" stroke-width="1.4"/>`);
          }
        }
      } else {
        parts.push(`<circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="${INK}" stroke-width="1.4"/>`);
        if (d === 2) {
          const off = r * 0.44;
          const chord = Math.sqrt(r * r - off * off);
          if (variant % 2 === 0) {
            parts.push(`<line x1="${(cx - off).toFixed(1)}" y1="${(cy - chord).toFixed(1)}" x2="${(cx - off).toFixed(1)}" y2="${(cy + chord).toFixed(1)}" stroke="${INK}" stroke-width="1.4"/>`);
          } else {
            parts.push(`<line x1="${(cx - chord).toFixed(1)}" y1="${(cy - off).toFixed(1)}" x2="${(cx + chord).toFixed(1)}" y2="${(cy - off).toFixed(1)}" stroke="${INK}" stroke-width="1.4"/>`);
          }
        } else {
          // 4 unequal parts in a circle
          if (variant % 2 === 0) {
            // 3 vertical chords making 4 unequal strips
            for (const f of [-0.55, -0.05, 0.45]) {
              const off = r * f;
              const chord = Math.sqrt(r * r - off * off);
              parts.push(`<line x1="${(cx + off).toFixed(1)}" y1="${(cy - chord).toFixed(1)}" x2="${(cx + off).toFixed(1)}" y2="${(cy + chord).toFixed(1)}" stroke="${INK}" stroke-width="1.3"/>`);
            }
          } else {
            // Off-center cross
            const ox = r * 0.38, oy = r * 0.34;
            const chV = Math.sqrt(r * r - ox * ox);
            const chH = Math.sqrt(r * r - oy * oy);
            parts.push(`<line x1="${(cx - ox).toFixed(1)}" y1="${(cy - chV).toFixed(1)}" x2="${(cx - ox).toFixed(1)}" y2="${(cy + chV).toFixed(1)}" stroke="${INK}" stroke-width="1.3"/>`);
            parts.push(`<line x1="${(cx - chH).toFixed(1)}" y1="${(cy + oy).toFixed(1)}" x2="${(cx + chH).toFixed(1)}" y2="${(cy + oy).toFixed(1)}" stroke="${INK}" stroke-width="1.3"/>`);
          }
        }
      }
      return `<span class="svgwrap"><svg width="${sz}" height="${sz}" viewBox="0 0 ${sz} ${sz}" xmlns="http://www.w3.org/2000/svg">${parts.join("")}</svg></span>`;
    }

    if (shape === "square") {
      const s = small ? 42 : 52;
      const sz = s + 6;
      const parts = [`<rect x="3" y="3" width="${s}" height="${s}" fill="#fff" stroke="${INK}" stroke-width="1.4"/>`];
      if (equal) {
        if (d === 2) {
          if (variant % 3 === 0) {
            if (shade >= 1) parts.push(`<rect x="3" y="3" width="${s / 2}" height="${s}" fill="${fill}" stroke="${INK}" stroke-width="1.3"/>`);
            parts.push(`<line x1="${3 + s / 2}" y1="3" x2="${3 + s / 2}" y2="${3 + s}" stroke="${INK}" stroke-width="1.4"/>`);
          } else if (variant % 3 === 1) {
            if (shade >= 1) parts.push(`<rect x="3" y="3" width="${s}" height="${s / 2}" fill="${fill}" stroke="${INK}" stroke-width="1.3"/>`);
            parts.push(`<line x1="3" y1="${3 + s / 2}" x2="${3 + s}" y2="${3 + s / 2}" stroke="${INK}" stroke-width="1.4"/>`);
          } else {
            if (shade >= 1) parts.push(`<polygon points="3,3 ${3 + s},3 3,${3 + s}" fill="${fill}" stroke="${INK}" stroke-width="1.3"/>`);
            parts.push(`<line x1="3" y1="${3 + s}" x2="${3 + s}" y2="3" stroke="${INK}" stroke-width="1.4"/>`);
          }
        } else {
          if (variant % 2 === 0) {
            // 2x2 equal grid
            if (shade >= 1) parts.push(`<rect x="3" y="3" width="${s / 2}" height="${s / 2}" fill="${fill}" stroke="${INK}" stroke-width="1.2"/>`);
            if (shade >= 2) parts.push(`<rect x="${3 + s / 2}" y="3" width="${s / 2}" height="${s / 2}" fill="${fill}" stroke="${INK}" stroke-width="1.2"/>`);
            if (shade >= 3) parts.push(`<rect x="3" y="${3 + s / 2}" width="${s / 2}" height="${s / 2}" fill="${fill}" stroke="${INK}" stroke-width="1.2"/>`);
            parts.push(`<line x1="${3 + s / 2}" y1="3" x2="${3 + s / 2}" y2="${3 + s}" stroke="${INK}" stroke-width="1.4"/>`);
            parts.push(`<line x1="3" y1="${3 + s / 2}" x2="${3 + s}" y2="${3 + s / 2}" stroke="${INK}" stroke-width="1.4"/>`);
          } else {
            // 2 diagonals
            if (shade >= 1) parts.push(`<polygon points="3,3 ${3 + s},3 ${3 + s / 2},${3 + s / 2}" fill="${fill}" stroke="${INK}" stroke-width="1.2"/>`);
            parts.push(`<line x1="3" y1="3" x2="${3 + s}" y2="${3 + s}" stroke="${INK}" stroke-width="1.4"/>`);
            parts.push(`<line x1="${3 + s}" y1="3" x2="3" y2="${3 + s}" stroke="${INK}" stroke-width="1.4"/>`);
          }
        }
      } else {
        if (d === 2) {
          if (variant % 2 === 0) {
            parts.push(`<line x1="${(3 + s * 0.28).toFixed(1)}" y1="3" x2="${(3 + s * 0.28).toFixed(1)}" y2="${3 + s}" stroke="${INK}" stroke-width="1.4"/>`);
          } else {
            parts.push(`<line x1="3" y1="${(3 + s * 0.72).toFixed(1)}" x2="${3 + s}" y2="${(3 + s * 0.72).toFixed(1)}" stroke="${INK}" stroke-width="1.4"/>`);
          }
        } else {
          if (variant % 2 === 0) {
            parts.push(`<line x1="${(3 + s * 0.28).toFixed(1)}" y1="3" x2="${(3 + s * 0.28).toFixed(1)}" y2="${3 + s}" stroke="${INK}" stroke-width="1.4"/>`);
            parts.push(`<line x1="3" y1="${(3 + s * 0.7).toFixed(1)}" x2="${3 + s}" y2="${(3 + s * 0.7).toFixed(1)}" stroke="${INK}" stroke-width="1.4"/>`);
          } else {
            for (const f of [0.16, 0.42, 0.84]) {
              parts.push(`<line x1="${(3 + s * f).toFixed(1)}" y1="3" x2="${(3 + s * f).toFixed(1)}" y2="${3 + s}" stroke="${INK}" stroke-width="1.3"/>`);
            }
          }
        }
      }
      return `<span class="svgwrap"><svg width="${sz}" height="${sz}" viewBox="0 0 ${sz} ${sz}" xmlns="http://www.w3.org/2000/svg">${parts.join("")}</svg></span>`;
    }

    // Default: rectangle / bar
    const w = small ? 68 : 132, h = small ? 28 : 34;
    const parts = [];
    const weights = equal
      ? Array(d).fill(1 / d)
      : (d === 2
        ? (variant % 2 === 0 ? [0.27, 0.73] : [0.74, 0.26])
        : (variant % 2 === 0 ? [0.14, 0.42, 0.16, 0.28] : [0.36, 0.14, 0.34, 0.16]));
    let x = 2;
    weights.forEach((wt, i) => {
      const pw = (w - 4) * wt;
      const sh = i < shade ? fill : "#fff";
      parts.push(`<rect x="${x.toFixed(1)}" y="2" width="${pw.toFixed(1)}" height="${h}" fill="${sh}" stroke="${INK}" stroke-width="1.3"/>`);
      x += pw;
    });
    return `<span class="svgwrap"><svg width="${w}" height="${h + 4}" viewBox="0 0 ${w} ${h + 4}" xmlns="http://www.w3.org/2000/svg">${parts.join("")}</svg></span>`;
  }

  // ================================================================ 1.NS.1.a
  // Count forward by 1s from 0 to 120 starting at any number
  register({
    code: "1.NS.1.a",
    strand: "NS",
    title: "Count Forward to 120",
    levels: ["Count Forward Within 40", "Count Across Tens (40–100)", "Count Across 100 to 120"],
    build(ctx) {
      // L1: 6 items, start in 0..35, fill next 3 numbers
      const l1 = ctx.gen(6, (rng, i) => {
        const start = i === 0 ? rng.int(0, 12) : rng.int(6, 35);
        const seq = [start, start + 1, start + 2, start + 3, start + 4];
        return { id: `1a_1_${start}`, start, seq };
      });
      l1.forEach((it, idx) => {
        ctx.rec(1, idx + 1, `Count forward by 1s starting at ${it.start}: ${it.seq[0]}, ${it.seq[1]}, __, __, __`,
          `${it.seq[2]}, ${it.seq[3]}, ${it.seq[4]}`, "Add 1 each time");
      });
      const s1 = sheet(G, ctx, 1, "Count Forward to 120", "Counting On Within 40",
        "Count forward by 1s from the starting number. Write the next three numbers.",
        key => grid(l1.map((it, idx) => qcell(idx + 1,
          `Start at <b>${it.start}</b> and count forward:`,
          seqChainHtml(it.seq, new Set([2, 3, 4]), key),
          true)), 2),
        `14 → 15 → <b>16</b> → <b>17</b> → <b>18</b>`
      );

      // L2: 6 items crossing a decade (38..95), missing 3 numbers (some middle blanks)
      const l2 = ctx.gen(6, (rng, i) => {
        const dec = rng.int(4, 9) * 10; // 40..90
        const start = dec - rng.int(2, 3); // e.g., 47 or 48 so seq crosses 50
        const seq = [start, start + 1, start + 2, start + 3, start + 4];
        const blanks = i % 2 === 0 ? [2, 3, 4] : [1, 2, 4];
        return { id: `1a_2_${start}_${blanks.join("_")}`, start, seq, blanks };
      });
      l2.forEach((it, idx) => {
        const shown = it.seq.map((v, j) => it.blanks.includes(j) ? "__" : v).join(", ");
        const ans = it.blanks.map(j => it.seq[j]).join(", ");
        ctx.rec(2, idx + 1, `Fill in the missing numbers counting forward by 1s: ${shown}`, ans, "Cross the ten carefully");
      });
      const s2 = sheet(G, ctx, 2, "Count Forward to 120", "Counting Across Tens (40–100)",
        "Count forward by 1s to fill in each missing number.",
        key => grid(l2.map((it, idx) => qcell(idx + 1,
          `Count forward by 1s:`,
          seqChainHtml(it.seq, new Set(it.blanks), key),
          true)), 2),
        `58 → 59 → <b>60</b> → <b>61</b> → <b>62</b>`
      );

      // L3: 5 items crossing 100 and up to 120 (sequences + word contexts)
      const l3 = ctx.gen(5, (rng, i) => {
        const name = rng.pick(NAMES);
        const obj = rng.pick(COUNT_OBJECTS);
        const start = i < 2 ? rng.int(96, 99) : rng.int(100, 115);
        const seq = [start, start + 1, start + 2, start + 3, start + 4];
        const blanks = i === 4 ? [1, 2, 3, 4] : [2, 3, 4];
        return { id: `1a_3_${start}_${name}_${i}`, name, obj, start, seq, blanks, isStory: i >= 2 };
      });
      l3.forEach((it, idx) => {
        const ans = it.blanks.map(j => it.seq[j]).join(", ");
        ctx.rec(3, idx + 1,
          it.isStory
            ? `${it.name} has ${it.start} ${it.obj} and counts forward by 1s. Write the missing numbers.`
            : `Count forward by 1s across 100 starting at ${it.start}.`,
          ans, `Sequence: ${it.seq.join(", ")}`);
      });
      const s3 = sheet(G, ctx, 3, "Count Forward to 120", "Counting Across 100 to 120",
        "Count forward by 1s through 100 and up to 120. Fill in every blank.",
        key => vlist(l3.map((it, idx) => qcell(idx + 1,
          it.isStory
            ? `${it.name} starts counting ${it.obj} at <b>${it.start}</b>. Write the missing numbers:`
            : `Count forward by 1s starting at <b>${it.start}</b>:`,
          seqChainHtml(it.seq, new Set(it.blanks), key),
          true))),
        `98 → 99 → <b>100</b> → <b>101</b> → <b>102</b>`
      );

      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // ================================================================ 1.NS.1.b
  // Count backward by 1s from any number 1 to 30
  register({
    code: "1.NS.1.b",
    strand: "NS",
    title: "Count Backward Within 30",
    levels: ["Count Back Within 15", "Count Back From 16 to 30", "Countdown Stories & Puzzles"],
    build(ctx) {
      // L1: 6 items, start 5..15, count back 3 numbers
      const l1 = ctx.gen(6, (rng, i) => {
        const start = i === 0 ? rng.int(5, 10) : rng.int(6, 15);
        const seq = [start, start - 1, start - 2, start - 3, start - 4];
        return { id: `1b_1_${start}`, start, seq };
      });
      l1.forEach((it, idx) => {
        ctx.rec(1, idx + 1, `Count backward by 1s from ${it.start}: ${it.seq[0]}, ${it.seq[1]}, __, __, __`,
          `${it.seq[2]}, ${it.seq[3]}, ${it.seq[4]}`, "Subtract 1 each time");
      });
      const s1 = sheet(G, ctx, 1, "Count Backward Within 30", "Counting Back Within 15",
        "Count backward by 1s from each starting number. Fill in the next three numbers.",
        key => grid(l1.map((it, idx) => qcell(idx + 1,
          `Count backward from <b>${it.start}</b>:`,
          seqChainHtml(it.seq, new Set([2, 3, 4]), key),
          true)), 2),
        `12 → 11 → <b>10</b> → <b>9</b> → <b>8</b>`
      );

      // L2: 6 items, start 16..30 (some crossing 20 or 10)
      const l2 = ctx.gen(6, (rng, i) => {
        const start = i < 2 ? rng.int(21, 23) : rng.int(16, 30);
        const seq = [start, start - 1, start - 2, start - 3, start - 4];
        const blanks = i % 2 === 0 ? [2, 3, 4] : [1, 2, 4];
        return { id: `1b_2_${start}_${blanks.join("_")}`, start, seq, blanks };
      });
      l2.forEach((it, idx) => {
        const shown = it.seq.map((v, j) => it.blanks.includes(j) ? "__" : v).join(", ");
        const ans = it.blanks.map(j => it.seq[j]).join(", ");
        ctx.rec(2, idx + 1, `Count backward by 1s: ${shown}`, ans, `Full countdown: ${it.seq.join(", ")}`);
      });
      const s2 = sheet(G, ctx, 2, "Count Backward Within 30", "Counting Back From 16 to 30",
        "Count backward by 1s to fill in the missing numbers.",
        key => grid(l2.map((it, idx) => qcell(idx + 1,
          `Count backward by 1s:`,
          seqChainHtml(it.seq, new Set(it.blanks), key),
          true)), 2),
        `22 → 21 → <b>20</b> → <b>19</b> → <b>18</b>`
      );

      // L3: 5 items: countdown stories & "count back 3" with number lines
      const l3 = ctx.gen(5, (rng, i) => {
        const name = rng.pick(NAMES);
        if (i < 3) {
          const start = rng.int(12, 30);
          const steps = rng.int(3, 4);
          const seq = range(0, steps).map(k => start - k);
          const kind = rng.pick(["rocket", "stairs", "hops"]);
          return { id: `1b_3_st_${start}_${steps}_${name}_${kind}`, type: "story", name, start, steps, seq, kind };
        }
        const start = rng.int(14, 30);
        const back = rng.int(2, 4);
        const ans = start - back;
        const maxL = Math.min(30, start + 2);
        const minL = Math.max(0, maxL - 10);
        return { id: `1b_3_nl_${start}_${back}`, type: "nl", start, back, ans, minL, maxL };
      });
      l3.forEach((it, idx) => {
        if (it.type === "story") {
          ctx.rec(3, idx + 1,
            `${it.name} counts backward by 1s from ${it.start}. Write the next ${it.steps} numbers.`,
            it.seq.slice(1).join(", "), `Starts at ${it.start}`);
        } else {
          ctx.rec(3, idx + 1,
            `Start at ${it.start} on the number line and count backward ${it.back}. Where do you land?`,
            String(it.ans), `${it.start} − ${it.back} = ${it.ans}`);
        }
      });
      const s3 = sheet(G, ctx, 3, "Count Backward Within 30", "Countdown Stories & Number Lines",
        "Use counting backward by 1s to solve each story and number line problem.",
        key => vlist(l3.map((it, idx) => {
          if (it.type === "story") {
            const stem = it.kind === "rocket"
              ? `${it.name} starts a rocket countdown at <b>${it.start}</b>. Write the next ${it.steps} numbers:`
              : it.kind === "stairs"
                ? `${it.name} walks down stairs starting at step <b>${it.start}</b>. Count backward:`
                : `${it.name} hops backward from square <b>${it.start}</b>. Fill in the squares:`;
            return qcell(idx + 1, stem, seqChainHtml(it.seq, new Set(range(1, it.steps)), key), true);
          }
          const nl = numberLineSvg({
            min: it.minL, max: it.maxL, step: 1, labelStep: 1, w: 320, h: 48,
            marks: [{ v: it.start, label: "Start", color: "#1d4ed8" }],
            interactive: true, key, ans: [it.ans], showVal: true
          });
          return qcell(idx + 1,
            `Start at <b>${it.start}</b> and count backward <b>${it.back}</b>. Click the number you land on and write it:`,
            `<div class="qrow">${nl}<span>Landing number: ${inp(key, it.ans, { sm: true, size: 3 })}</span></div>`,
            true);
        })),
        `Start at 21, count back 3: 20, 19, <b>18</b>`
      );

      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // ================================================================ 1.NS.1.c
  // Skip-count forward by 5s and 10s up to 120
  register({
    code: "1.NS.1.c",
    strand: "NS",
    title: "Skip-Count by 5s and 10s to 120",
    levels: ["Skip-Count by 10s to 120", "Skip-Count by 5s to 120", "Mixed 5s & 10s Stories"],
    build(ctx) {
      // L1: 6 items skip-counting by 10s up to 120
      const l1 = ctx.gen(6, (rng, i) => {
        const startTen = i === 0 ? rng.int(1, 3) : rng.int(1, 8);
        const start = startTen * 10;
        const seq = [0, 1, 2, 3, 4].map(k => start + k * 10);
        const blanks = i % 2 === 0 ? [2, 3, 4] : [1, 3, 4];
        return { id: `1c_1_${start}_${blanks.join("_")}`, start, seq, blanks };
      });
      l1.forEach((it, idx) => {
        const ans = it.blanks.map(j => it.seq[j]).join(", ");
        ctx.rec(1, idx + 1, `Skip-count forward by 10s starting at ${it.start}: ${it.seq.map((v, j) => it.blanks.includes(j) ? "__" : v).join(", ")}`,
          ans, "+10 each step");
      });
      const s1 = sheet(G, ctx, 1, "Skip-Count by 5s and 10s", "Skip-Counting by 10s to 120",
        "Skip-count forward by 10s. Fill in each missing number.",
        key => grid(l1.map((it, idx) => qcell(idx + 1,
          `Skip-count by <b>10s</b>:`,
          seqChainHtml(it.seq, new Set(it.blanks), key),
          true)), 2),
        `70 → 80 → <b>90</b> → <b>100</b> → <b>110</b>`
      );

      // L2: 6 items skip-counting by 5s up to 120
      const l2 = ctx.gen(6, (rng, i) => {
        const startStep = i === 0 ? rng.int(1, 5) : rng.int(2, 20);
        const start = startStep * 5;
        const seq = [0, 1, 2, 3, 4].map(k => start + k * 5);
        const blanks = i % 2 === 0 ? [2, 3, 4] : [1, 2, 4];
        return { id: `1c_2_${start}_${blanks.join("_")}`, start, seq, blanks };
      });
      l2.forEach((it, idx) => {
        const ans = it.blanks.map(j => it.seq[j]).join(", ");
        ctx.rec(2, idx + 1, `Skip-count forward by 5s starting at ${it.start}: ${it.seq.map((v, j) => it.blanks.includes(j) ? "__" : v).join(", ")}`,
          ans, "+5 each step");
      });
      const s2 = sheet(G, ctx, 2, "Skip-Count by 5s and 10s", "Skip-Counting by 5s to 120",
        "Skip-count forward by 5s. Fill in each missing number.",
        key => grid(l2.map((it, idx) => qcell(idx + 1,
          `Skip-count by <b>5s</b>:`,
          seqChainHtml(it.seq, new Set(it.blanks), key),
          true)), 2),
        `35 → 40 → <b>45</b> → <b>50</b> → <b>55</b>`
      );

      // L3: 5 items: identify skip-count rule (5s vs 10s) + complete + story packs of 5 or 10
      const l3 = ctx.gen(5, (rng, i) => {
        const name = rng.pick(NAMES);
        const obj = rng.pick(COUNT_OBJECTS);
        if (i < 3) {
          const step = i % 2 === 0 ? 5 : 10;
          const maxStart = 120 - 4 * step;
          const start = rng.int(1, Math.floor(maxStart / step)) * step;
          const seq = [0, 1, 2, 3, 4].map(k => start + k * step);
          return { id: `1c_3_pat_${step}_${start}`, type: "pat", step, seq };
        }
        const pack = i === 3 ? 5 : 10;
        const packs = pack === 5 ? rng.int(4, 12) : rng.int(4, 12);
        const total = pack * packs;
        return { id: `1c_3_st_${pack}_${packs}_${name}`, type: "story", name, obj, pack, packs, total };
      });
      l3.forEach((it, idx) => {
        if (it.type === "pat") {
          ctx.rec(3, idx + 1,
            `Pattern ${it.seq[0]}, ${it.seq[1]}, ${it.seq[2]}, __, __. Counting by 5s or 10s? Write the next 2 numbers.`,
            `By ${it.step}s; ${it.seq[3]}, ${it.seq[4]}`, `+${it.step}`);
        } else {
          ctx.rec(3, idx + 1,
            `${it.name} has ${it.packs} packs of ${it.pack} ${it.obj}. Skip-count by ${it.pack}s to find the total.`,
            String(it.total), `${it.packs} groups of ${it.pack} = ${it.total}`);
        }
      });
      const s3 = sheet(G, ctx, 3, "Skip-Count by 5s and 10s", "Mixed Patterns & Real-World Groups",
        "Find each skip-counting rule (by 5s or by 10s) and solve the counting stories.",
        key => vlist(l3.map((it, idx) => {
          if (it.type === "pat") {
            const ruleChoice = choice(key, ["By 5s", "By 10s"], it.step === 5 ? 0 : 1);
            return qcell(idx + 1,
              `Tell whether the pattern counts by 5s or 10s, then write the next two numbers:`,
              `<div class="qrow">${seqChainHtml(it.seq, new Set([3, 4]), key)} ${ruleChoice}</div>`,
              true);
          }
          const nl = numberLineSvg({
            min: 0, max: Math.min(120, Math.max(50, it.total + it.pack)), step: it.pack,
            labelStep: it.pack === 5 && it.total > 50 ? 10 : it.pack, w: 320, h: 46,
            marks: [{ v: 0, color: "#64748b" }]
          });
          return qcell(idx + 1,
            `${it.name} has <b>${it.packs}</b> bags with <b>${it.pack}</b> ${it.obj} in each bag. Skip-count by ${it.pack}s to find how many ${it.obj} in all.`,
            `<div class="qrow">${nl}<span>Total: ${inp(key, it.total, { sm: true, size: 3 })} ${it.obj}</span></div>`,
            true);
        })),
        `6 packs of 5 stickers: 5, 10, 15, 20, 25, <b>30</b>`
      );

      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // ================================================================ 1.NS.1.d
  // Skip-count forward by 2s up to 30
  register({
    code: "1.NS.1.d",
    strand: "NS",
    title: "Skip-Count by 2s to 30",
    levels: ["Count Pairs by 2s (to 20)", "Skip-Count by 2s to 30", "Twos Patterns & Stories"],
    build(ctx) {
      // L1: 6 items with pairsSvg (3..10 pairs = 6..20)
      const l1 = ctx.gen(6, (rng, i) => {
        const pairs = rng.int(3, 10);
        const total = pairs * 2;
        const col = rng.pick(["#2563eb", "#16a34a", "#9333ea", "#ea580c", "#0284c7"]);
        return { id: `1d_1_${pairs}_${col}_${i}`, pairs, total, col };
      });
      l1.forEach((it, idx) => {
        ctx.rec(1, idx + 1, `Skip-count by 2s to count ${it.pairs} pairs of dots.`,
          String(it.total), range(1, it.pairs).map(k => k * 2).join(", "));
      });
      const s1 = sheet(G, ctx, 1, "Skip-Count by 2s to 30", "Counting Pairs by 2s",
        "Skip-count the pairs by 2s. Write the total number of dots.",
        key => grid(l1.map((it, idx) => qcell(idx + 1,
          `Skip-count by <b>2s</b> to find the total:`,
          `${pairsSvg(it.pairs, { fill: it.col })}<div class="qrow">Total: ${inp(key, it.total, { sm: true, size: 3 })} dots</div>`,
          true)), 2),
        `4 pairs → 2, 4, 6, <b>8</b> dots`
      );

      // L2: 6 items skip-counting chains by 2s up to 30
      const l2 = ctx.gen(6, (rng, i) => {
        const startEven = i === 0 ? rng.int(1, 4) * 2 : rng.int(2, 11) * 2; // 2..22
        const seq = [0, 1, 2, 3, 4].map(k => startEven + k * 2);
        const blanks = i % 2 === 0 ? [2, 3, 4] : [1, 2, 4];
        return { id: `1d_2_${startEven}_${blanks.join("_")}`, start: startEven, seq, blanks };
      });
      l2.forEach((it, idx) => {
        const ans = it.blanks.map(j => it.seq[j]).join(", ");
        ctx.rec(2, idx + 1, `Skip-count by 2s: ${it.seq.map((v, j) => it.blanks.includes(j) ? "__" : v).join(", ")}`,
          ans, "+2 each step");
      });
      const s2 = sheet(G, ctx, 2, "Skip-Count by 2s to 30", "Skip-Counting Forward by 2s",
        "Skip-count forward by 2s to fill in each missing number up to 30.",
        key => grid(l2.map((it, idx) => qcell(idx + 1,
          `Skip-count by <b>2s</b>:`,
          seqChainHtml(it.seq, new Set(it.blanks), key),
          true)), 2),
        `12 → 14 → <b>16</b> → <b>18</b> → <b>20</b>`
      );

      // L3: 5 items: pairs stories up to 30 + number line skip-counting by 2s
      const l3 = ctx.gen(5, (rng, i) => {
        const name = rng.pick(NAMES);
        const item = rng.pick(PAIR_ITEMS);
        if (i < 3) {
          const pairs = rng.int(6, 15);
          const total = pairs * 2;
          return { id: `1d_3_st_${pairs}_${name}_${item}`, type: "story", name, item, pairs, total };
        }
        const start = rng.int(4, 20) & ~1;
        const jumps = rng.int(3, 5);
        const ans = Math.min(30, start + jumps * 2);
        const realJumps = (ans - start) / 2;
        return { id: `1d_3_nl_${start}_${realJumps}`, type: "nl", start, jumps: realJumps, ans };
      });
      l3.forEach((it, idx) => {
        if (it.type === "story") {
          ctx.rec(3, idx + 1,
            `${it.name} lines up ${it.pairs} pairs of ${it.item}. Skip-count by 2s to find how many ${it.item} in all.`,
            String(it.total), `${it.pairs} × 2 = ${it.total}`);
        } else {
          ctx.rec(3, idx + 1,
            `Start at ${it.start} and skip-count forward by 2s (${it.jumps} jumps). Where do you land?`,
            String(it.ans), `${it.start} + ${it.jumps * 2} = ${it.ans}`);
        }
      });
      const s3 = sheet(G, ctx, 3, "Skip-Count by 2s to 30", "Twos Stories & Number Lines",
        "Use skip-counting by 2s to solve each story and number line problem.",
        key => vlist(l3.map((it, idx) => {
          if (it.type === "story") {
            return qcell(idx + 1,
              `${it.name} has <b>${it.pairs} pairs</b> of ${it.item} (2 in each pair). How many ${it.item} are there in all?`,
              `<div class="qrow">${pairsSvg(it.pairs)} <span>Total: ${inp(key, it.total, { sm: true, size: 3 })} ${it.item}</span></div>`,
              true);
          }
          const nl = numberLineSvg({
            min: 0, max: 30, step: 2, labelStep: 2, w: 360, h: 46,
            marks: [{ v: it.start, label: "Start", color: "#1d4ed8" }],
            interactive: true, key, ans: [it.ans], showVal: true
          });
          return qcell(idx + 1,
            `Start at <b>${it.start}</b> and make <b>${it.jumps}</b> jumps of 2. Click where you land and write the number:`,
            `<div class="qrow">${nl}<span>Land on: ${inp(key, it.ans, { sm: true, size: 3 })}</span></div>`,
            true);
        })),
        `7 pairs of mittens → 2, 4, 6, 8, 10, 12, <b>14</b> mittens`
      );

      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // ================================================================ 1.NS.1.e
  // Group objects up to 120 into tens and ones and count total
  register({
    code: "1.NS.1.e",
    strand: "NS",
    title: "Group Objects Into Tens & Ones",
    levels: ["Count Tens & Ones (11–59)", "Group & Count Up to 120", "Bundling Stories to 120"],
    build(ctx) {
      // L1: 6 items, n in 11..59 with baseTenSvg
      const l1 = ctx.gen(6, rng => {
        const t = rng.int(1, 5), o = rng.int(1, 9);
        const n = t * 10 + o;
        return { id: `1e_1_${n}`, n, t, o };
      });
      l1.forEach((it, idx) => {
        ctx.rec(1, idx + 1, `Base-10 blocks show ${it.t} tens and ${it.o} ones. Write tens, ones, and total.`,
          `${it.t} tens, ${it.o} ones = ${it.n}`, `${it.t * 10} + ${it.o} = ${it.n}`);
      });
      const s1 = sheet(G, ctx, 1, "Group Into Tens & Ones", "Count Tens and Ones (11–59)",
        "Count the groups of ten (rods) and extra ones (cubes). Write the total.",
        key => grid(l1.map((it, idx) => qcell(idx + 1,
          `Count the tens and ones:`,
          `${baseTenSvg(it.n, { scale: 0.92 })}` +
          `<div class="qrow">${inp(key, it.t, { sm: true, size: 2 })} tens and ${inp(key, it.o, { sm: true, size: 2 })} ones = ${inp(key, it.n, { sm: true, size: 3 })}</div>`,
          true)), 2),
        `${baseTenSvg(24, { scale: 0.72 })} → <b>2</b> tens and <b>4</b> ones = <b>24</b>`
      );

      // L2: 6 items, n in 42..120 (including at least 2 items >= 100!)
      const l2 = ctx.gen(6, (rng, i) => {
        const n = i < 2 ? rng.int(101, 120) : rng.int(42, 99);
        const tensTotal = Math.floor(n / 10);
        const o = n % 10;
        return { id: `1e_2_${n}`, n, tensTotal, o };
      });
      l2.forEach((it, idx) => {
        ctx.rec(2, idx + 1, `Base-10 blocks represent ${it.n} (${it.tensTotal} tens and ${it.o} ones). Write tens, ones, and total.`,
          `${it.tensTotal} tens, ${it.o} ones = ${it.n}`, "1 large square = 10 tens = 100");
      });
      const s2 = sheet(G, ctx, 2, "Group Into Tens & Ones", "Tens & Ones Up to 120",
        "Count the total groups of ten (remember: 1 large square = 10 tens) and the extra ones, then write the number.",
        key => grid(l2.map((it, idx) => qcell(idx + 1,
          `Count all tens and ones:`,
          `${baseTenSvg(it.n, { scale: 0.85 })}` +
          `<div class="qrow">${inp(key, it.tensTotal, { sm: true, size: 2 })} tens, ${inp(key, it.o, { sm: true, size: 2 })} ones → Total: ${inp(key, it.n, { sm: true, size: 3 })}</div>`,
          true)), 2),
        `${baseTenSvg(112, { scale: 0.68 })} → <b>11</b> tens, <b>2</b> ones = <b>112</b>`
      );

      // L3: 5 bundling word problems up to 120 (including >100)
      const l3 = ctx.gen(5, (rng, i) => {
        const name = rng.pick(NAMES);
        const obj = rng.pick(COUNT_OBJECTS);
        const tens = i < 2 ? rng.int(10, 11) : rng.int(4, 9);
        const ones = rng.int(1, 9);
        const total = tens * 10 + ones;
        const container = rng.pick(["bundles", "cups", "bags", "stacks", "boxes"]);
        return { id: `1e_3_${total}_${name}_${container}`, name, obj, tens, ones, total, container };
      });
      l3.forEach((it, idx) => {
        ctx.rec(3, idx + 1,
          `${it.name} groups ${it.obj} into ${it.tens} ${it.container} of 10 with ${it.ones} left over. How many ${it.obj} in all?`,
          String(it.total), `${it.tens} tens + ${it.ones} ones = ${it.total}`);
      });
      const s3 = sheet(G, ctx, 3, "Group Into Tens & Ones", "Bundling Stories to 120",
        "Read each story about grouping objects into tens and ones. Find the total.",
        key => vlist(l3.map((it, idx) => qcell(idx + 1,
          `${it.name} puts <b>10</b> ${it.obj} in each group and makes <b>${it.tens} ${it.container}</b> with <b>${it.ones}</b> extra ${it.obj}. How many ${it.obj} does ${it.name} have in all?`,
          `<div class="qrow">${baseTenSvg(it.total, { scale: 0.78 })}<span>${it.tens * 10} + ${it.ones} = ${inp(key, it.total, { sm: true, size: 3 })} ${it.obj}</span></div>`,
          true))),
        `10 bags of 10 + 6 extra = 100 + 6 = <b>106</b>`
      );

      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // ================================================================ 1.NS.1.f
  // Identify penny, nickel, and dime and their penny values
  register({
    code: "1.NS.1.f",
    strand: "NS",
    title: "Pennies, Nickels & Dimes",
    levels: ["Identify Coin Names", "Coin Values & Penny Equivalents", "Coin Trades & Riddles"],
    build(ctx) {
      // L1: 6 items identifying penny, nickel, dime using coinsSvg
      const l1 = ctx.gen(6, (rng, i) => {
        const order = ["P", "N", "D"];
        const c = order[i % 3];
        const info = COIN_INFO[c];
        const askType = i < 3 ? "name" : "pennies";
        const name = rng.pick(NAMES);
        return { id: `1f_1_${c}_${askType}_${name}_${i}`, c, info, askType, name };
      });
      l1.forEach((it, idx) => {
        if (it.askType === "name") {
          ctx.rec(1, idx + 1, `Identify the coin worth ${it.info.val}¢.`, it.info.cap, `${it.info.cap} = ${it.info.val}¢`);
        } else {
          ctx.rec(1, idx + 1, `How many pennies have the same value as 1 ${it.info.name}?`,
            String(it.info.val), `1 ${it.info.name} = ${it.info.val} ${it.info.val === 1 ? "penny" : "pennies"}`);
        }
      });
      const s1 = sheet(G, ctx, 1, "Pennies, Nickels & Dimes", "Identify Each Coin",
        "Look at each coin. Choose the coin's name or tell how many pennies equal its value.",
        key => grid(l1.map((it, idx) => {
          if (it.askType === "name") {
            const opts = ["Penny", "Nickel", "Dime"];
            return qcell(idx + 1,
              `${it.name} found this coin. What is its name?`,
              `${coinsSvg([it.c])}${choice(key, opts, opts.indexOf(it.info.cap))}`,
              true);
          }
          return qcell(idx + 1,
            `How many pennies equal <b>1 ${it.info.name}</b>?`,
            `<div class="qrow">${coinsSvg([it.c])}<span>=</span>${inp(key, it.info.val, { sm: true, size: 2 })}<span>${it.info.val === 1 ? "penny" : "pennies"}</span></div>`,
            true);
        }), 2),
        `${coinsSvg(["P"])} Penny (1¢) · ${coinsSvg(["N"])} Nickel (5¢) · ${coinsSvg(["D"])} Dime (10¢)`
      );

      // L2: 6 items: penny equivalents & coin-to-value identification
      const l2Templates = [
        { q: "1 nickel is worth the same as how many pennies?", coins: ["N"], ans: 5, kind: "inp", unit: "pennies" },
        { q: "1 dime is worth the same as how many pennies?", coins: ["D"], ans: 10, kind: "inp", unit: "pennies" },
        { q: "Which coin has the same value as these pennies?", coins: ["P", "P", "P", "P", "P"], ans: "Nickel", kind: "choice" },
        { q: "Which coin has the same value as these pennies?", coins: ["P", "P", "P", "P", "P", "P", "P", "P", "P", "P"], ans: "Dime", kind: "choice" },
        { q: "2 nickels have the same value as how many pennies?", coins: ["N", "N"], ans: 10, kind: "inp", unit: "pennies" },
        { q: "2 dimes have the same value as how many pennies?", coins: ["D", "D"], ans: 20, kind: "inp", unit: "pennies" },
        { q: "3 nickels have the same value as how many pennies?", coins: ["N", "N", "N"], ans: 15, kind: "inp", unit: "pennies" },
        { q: "1 dime has the same value as how many nickels?", coins: ["D"], ans: 2, kind: "inp", unit: "nickels" },
        { q: "Which coin is worth 1 cent?", coins: [], ans: "Penny", kind: "choice" },
        { q: "Which coin is worth 5 cents?", coins: [], ans: "Nickel", kind: "choice" },
        { q: "Which coin is worth 10 cents?", coins: [], ans: "Dime", kind: "choice" },
        { q: "4 nickels have the same value as how many pennies?", coins: ["N", "N", "N", "N"], ans: 20, kind: "inp", unit: "pennies" }
      ];
      const l2 = ctx.fresh(l2Templates, 6, t => `1f_2_${t.q}_${t.ans}`);
      l2.forEach((it, idx) => {
        ctx.rec(2, idx + 1, it.q, String(it.ans), it.unit ? `${it.ans} ${it.unit}` : `Coin: ${it.ans}`);
      });
      const s2 = sheet(G, ctx, 2, "Pennies, Nickels & Dimes", "Penny Equivalents & Coin Values",
        "Use what you know about pennies (1¢), nickels (5¢), and dimes (10¢) to answer each question.",
        key => grid(l2.map((it, idx) => {
          const vis = it.coins.length ? likeCoinsSvg(it.coins[0], it.coins.length) : "";
          if (it.kind === "choice") {
            const opts = ["Penny", "Nickel", "Dime"];
            return qcell(idx + 1, it.q, `${vis}${choice(key, opts, opts.indexOf(it.ans))}`, true);
          }
          return qcell(idx + 1, it.q,
            `${vis}<div class="qrow">Answer: ${inp(key, it.ans, { sm: true, size: 3 })} ${it.unit}</div>`,
            true);
        }), 2),
        `${coinsSvg(["P", "P", "P", "P", "P"])} = <b>1 Nickel</b> (5¢)`
      );

      // L3: 5 items: coin trade stories & riddles
      const l3 = ctx.gen(5, (rng, i) => {
        const [n1, n2] = pickNames(rng, 2);
        if (i === 0) {
          const k = rng.int(1, 3);
          return { id: `1f_3_d2p_${k}_${n1}`, type: "trade", text: `${n1} trades <b>${k} ${k === 1 ? "dime" : "dimes"}</b> for pennies. How many pennies does ${n1} get?`, vis: coinsSvg(Array(k).fill("D")), ans: k * 10, unit: "pennies" };
        }
        if (i === 1) {
          const k = rng.int(1, 4);
          return { id: `1f_3_n2p_${k}_${n1}`, type: "trade", text: `${n1} trades <b>${k} ${k === 1 ? "nickel" : "nickels"}</b> for pennies. How many pennies does ${n1} get?`, vis: coinsSvg(Array(k).fill("N")), ans: k * 5, unit: "pennies" };
        }
        if (i === 2) {
          const isDime = rng.int(0, 1) === 1;
          const cnt = isDime ? 10 : 5;
          const ans = isDime ? "Dime" : "Nickel";
          return { id: `1f_3_p2c_${cnt}_${n1}`, type: "which", text: `${n1} has <b>${cnt} pennies</b> and wants to trade them for 1 coin of equal value. Which coin should ${n1} get?`, vis: likeCoinsSvg("P", cnt), ans };
        }
        if (i === 3) {
          const dCnt = rng.int(1, 3);
          return { id: `1f_3_d2n_${dCnt}_${n1}_${n2}`, type: "trade", text: `${n1} has <b>${dCnt} ${dCnt === 1 ? "dime" : "dimes"}</b>. ${n2} wants to trade nickels for the same amount. How many nickels does ${n2} need?`, vis: coinsSvg(Array(dCnt).fill("D")), ans: dCnt * 2, unit: "nickels" };
        }
        const c1 = rng.pick(["P", "N", "D"]);
        const c2 = rng.pick(["P", "N", "D"].filter(x => x !== c1));
        const bigger = COIN_INFO[c1].val > COIN_INFO[c2].val ? COIN_INFO[c1].cap : COIN_INFO[c2].cap;
        return {
          id: `1f_3_cmp_${c1}_${c2}_${n1}`,
          type: "which",
          text: `${n1} holds 1 ${COIN_INFO[c1].name} and ${n2} holds 1 ${COIN_INFO[c2].name}. Which coin is worth <b>more</b>?`,
          vis: coinsSvg([c1, c2]),
          ans: bigger,
          opts: [COIN_INFO[c1].cap, COIN_INFO[c2].cap]
        };
      });
      l3.forEach((it, idx) => {
        ctx.rec(3, idx + 1, it.text.replace(/<[^>]+>/g, ""), String(it.ans), it.unit || "Coin value reasoning");
      });
      const s3 = sheet(G, ctx, 3, "Pennies, Nickels & Dimes", "Coin Trades & Riddles",
        "Solve each coin trade and comparison problem.",
        key => vlist(l3.map((it, idx) => {
          if (it.type === "which") {
            const opts = it.opts || ["Penny", "Nickel", "Dime"];
            return qcell(idx + 1, it.text, `<div class="qrow">${it.vis} ${choice(key, opts, opts.indexOf(it.ans))}</div>`, true);
          }
          return qcell(idx + 1, it.text, `<div class="qrow">${it.vis}<span>Answer: ${inp(key, it.ans, { sm: true, size: 3 })} ${it.unit}</span></div>`, true);
        })),
        `1 dime = 10 pennies = <b>2 nickels</b>`
      );

      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // ================================================================ 1.NS.1.g
  // Count collections of like coins (pennies, nickels, or dimes ≤ 100¢)
  register({
    code: "1.NS.1.g",
    strand: "NS",
    title: "Count Collections of Like Coins",
    levels: ["Count Like Coins (Up to 50¢)", "Count Like Coins (Up to 100¢)", "Like-Coin Shopping Stories"],
    build(ctx) {
      // L1: 6 items, like coins ≤ 50¢ (2 pennies, 2 nickels, 2 dimes)
      const l1 = ctx.gen(6, (rng, i) => {
        const coin = ["P", "N", "D"][i % 3];
        const count = coin === "P" ? rng.int(4, 12) : (coin === "N" ? rng.int(2, 8) : rng.int(2, 5));
        const total = count * COIN_INFO[coin].val;
        return { id: `1g_1_${coin}_${count}`, coin, count, total };
      });
      l1.forEach((it, idx) => {
        ctx.rec(1, idx + 1, `Count ${it.count} ${COIN_INFO[it.coin].plural}.`, `${it.total}¢`,
          `Skip-count by ${COIN_INFO[it.coin].val}s`);
      });
      const s1 = sheet(G, ctx, 1, "Count Like Coins", "Like Coins Up to 50¢",
        "Skip-count each group of matching coins. Write the total value in cents.",
        key => grid(l1.map((it, idx) => qcell(idx + 1,
          `Count the <b>${COIN_INFO[it.coin].plural}</b>:`,
          `${likeCoinsSvg(it.coin, it.count)}<div class="qrow">Total: ${inp(key, it.total, { sm: true, size: 3 })}¢</div>`,
          true)), 2),
        `${coinsSvg(["N", "N", "N"])} → 5¢, 10¢, <b>15¢</b>`
      );

      // L2: 6 items, like coins up to 100¢
      const l2 = ctx.gen(6, (rng, i) => {
        const coin = i < 2 ? "D" : (i < 4 ? "N" : "P");
        const count = coin === "D" ? rng.int(5, 10) : (coin === "N" ? rng.int(9, 18) : rng.int(11, 18));
        const total = count * COIN_INFO[coin].val;
        return { id: `1g_2_${coin}_${count}`, coin, count, total };
      });
      l2.forEach((it, idx) => {
        ctx.rec(2, idx + 1, `Count ${it.count} ${COIN_INFO[it.coin].plural} (total ≤ 100¢).`, `${it.total}¢`,
          `${it.count} × ${COIN_INFO[it.coin].val}¢ = ${it.total}¢`);
      });
      const s2 = sheet(G, ctx, 2, "Count Like Coins", "Like Coins Up to 100¢",
        "Count each collection of like coins by 1s, 5s, or 10s. Write the total in cents.",
        key => grid(l2.map((it, idx) => qcell(idx + 1,
          `Find the total value:`,
          `${likeCoinsSvg(it.coin, it.count)}<div class="qrow">Value: ${inp(key, it.total, { sm: true, size: 3 })}¢</div>`,
          true)), 2),
        `${coinsSvg(["D", "D", "D", "D", "D", "D"])} → 10, 20, 30, 40, 50, <b>60¢</b>`
      );

      // L3: 5 like-coin word problems ≤ 100¢
      const l3 = ctx.gen(5, (rng, i) => {
        const name = rng.pick(NAMES);
        const toy = rng.pick(["eraser", "sticker pack", "bouncy ball", "pencil", "whistle", "bookmark", "stamp", "top"]);
        if (i < 2) {
          const coin = i === 0 ? "D" : "N";
          const count = coin === "D" ? rng.int(4, 10) : rng.int(6, 16);
          const total = count * COIN_INFO[coin].val;
          return { id: `1g_3_tot_${coin}_${count}_${name}`, type: "total", name, coin, count, total };
        }
        if (i < 4) {
          const coin = i === 2 ? "N" : "D";
          const needed = coin === "N" ? rng.int(4, 14) : rng.int(3, 10);
          const price = needed * COIN_INFO[coin].val;
          return { id: `1g_3_need_${coin}_${needed}_${name}_${toy}`, type: "need", name, toy, coin, needed, price };
        }
        // Enough money?
        const coin = rng.pick(["N", "D"]);
        const count = coin === "D" ? rng.int(4, 9) : rng.int(6, 14);
        const total = count * COIN_INFO[coin].val;
        const enough = rng.int(0, 1) === 1;
        const delta = rng.pick([5, 10, 15]);
        const price = enough ? Math.max(10, total - delta) : Math.min(100, total + delta);
        return { id: `1g_3_en_${coin}_${count}_${price}_${name}`, type: "enough", name, toy, coin, count, total, price, enough: total >= price };
      });
      l3.forEach((it, idx) => {
        if (it.type === "total") {
          ctx.rec(3, idx + 1, `${it.name} has ${it.count} ${COIN_INFO[it.coin].plural}. How many cents?`, `${it.total}¢`, `${it.count} × ${COIN_INFO[it.coin].val}¢`);
        } else if (it.type === "need") {
          ctx.rec(3, idx + 1, `A ${it.toy} costs ${it.price}¢. How many ${COIN_INFO[it.coin].plural} does ${it.name} need?`,
            `${it.needed} ${COIN_INFO[it.coin].plural}`, `${it.needed} × ${COIN_INFO[it.coin].val}¢ = ${it.price}¢`);
        } else {
          ctx.rec(3, idx + 1, `${it.name} has ${it.count} ${COIN_INFO[it.coin].plural} (${it.total}¢). Is that enough for a ${it.price}¢ ${it.toy}?`,
            it.enough ? "Yes" : "No", `${it.total}¢ vs ${it.price}¢`);
        }
      });
      const s3 = sheet(G, ctx, 3, "Count Like Coins", "Like-Coin Shopping Stories",
        "Skip-count like coins to solve each money story (all totals ≤ 100¢).",
        key => vlist(l3.map((it, idx) => {
          if (it.type === "total") {
            return qcell(idx + 1,
              `${it.name} has <b>${it.count} ${COIN_INFO[it.coin].plural}</b> in a jar. How much money does ${it.name} have?`,
              `<div class="qrow">${likeCoinsSvg(it.coin, it.count)}<span>Total: ${inp(key, it.total, { sm: true, size: 3 })}¢</span></div>`,
              true);
          }
          if (it.type === "need") {
            return qcell(idx + 1,
              `A ${it.toy} costs <b>${it.price}¢</b>. ${it.name} pays using only <b>${COIN_INFO[it.coin].plural}</b>. How many ${COIN_INFO[it.coin].plural} does ${it.name} need?`,
              `<div class="qrow">${coinsSvg([it.coin])}<span>Needs: ${inp(key, it.needed, { sm: true, size: 3 })} ${COIN_INFO[it.coin].plural}</span></div>`,
              true);
          }
          return qcell(idx + 1,
            `${it.name} has <b>${it.count} ${COIN_INFO[it.coin].plural}</b>. Does ${it.name} have enough to buy a <b>${it.price}¢</b> ${it.toy}?`,
            `<div class="qrow">${likeCoinsSvg(it.coin, it.count)}<span>Total: ${inp(key, it.total, { sm: true, size: 3 })}¢</span> ${choice(key, ["Yes", "No"], it.enough ? 0 : 1)}</div>`,
            true);
        })),
        `A 35¢ eraser with nickels → 5, 10, 15, 20, 25, 30, 35 → <b>7 nickels</b>`
      );

      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // ================================================================ 1.NS.1 (Parent)
  // Flexible counting up to 120, tens/ones, and like coins
  register({
    code: "1.NS.1",
    strand: "NS",
    title: "Counting, Tens/Ones & Like Coins",
    levels: ["Foundations Review", "On-Grade Mixed Practice", "Counting & Coin Challenge"],
    parent: ["1.NS.1.a", "1.NS.1.b", "1.NS.1.c", "1.NS.1.d", "1.NS.1.e", "1.NS.1.f", "1.NS.1.g"],
    build(ctx) {
      // L1: 6 mixed items covering a, b, c, d, e, f
      const p1a = ctx.gen(1, rng => { const s = rng.int(12, 35); return { id: `1p_1a_${s}`, seq: [s, s + 1, s + 2, s + 3, s + 4] }; })[0];
      const p1b = ctx.gen(1, rng => { const s = rng.int(9, 18); return { id: `1p_1b_${s}`, seq: [s, s - 1, s - 2, s - 3, s - 4] }; })[0];
      const p1c = ctx.gen(1, rng => { const s = rng.int(1, 7) * 10; return { id: `1p_1c_${s}`, seq: [0, 1, 2, 3, 4].map(k => s + k * 10) }; })[0];
      const p1d = ctx.gen(1, rng => { const pairs = rng.int(4, 9); return { id: `1p_1d_${pairs}`, pairs, total: pairs * 2 }; })[0];
      const p1e = ctx.gen(1, rng => { const t = rng.int(2, 5), o = rng.int(1, 9); return { id: `1p_1e_${t * 10 + o}`, t, o, n: t * 10 + o }; })[0];
      const p1f = ctx.gen(1, rng => { const c = rng.pick(["P", "N", "D"]); return { id: `1p_1f_${c}`, c, info: COIN_INFO[c] }; })[0];

      ctx.rec(1, 1, `Count forward by 1s from ${p1a.seq[0]}.`, p1a.seq.slice(2).join(", "), "1.NS.1.a");
      ctx.rec(1, 2, `Count backward by 1s from ${p1b.seq[0]}.`, p1b.seq.slice(2).join(", "), "1.NS.1.b");
      ctx.rec(1, 3, `Skip-count by 10s from ${p1c.seq[0]}.`, p1c.seq.slice(2).join(", "), "1.NS.1.c");
      ctx.rec(1, 4, `Skip-count ${p1d.pairs} pairs by 2s.`, String(p1d.total), "1.NS.1.d");
      ctx.rec(1, 5, `Count ${p1e.t} tens and ${p1e.o} ones.`, String(p1e.n), "1.NS.1.e");
      ctx.rec(1, 6, `Identify coin worth ${p1f.info.val}¢.`, p1f.info.cap, "1.NS.1.f");

      const s1 = sheet(G, ctx, 1, "Counting, Tens/Ones & Coins", "Foundations Mixed Review",
        "Complete each counting, base-ten, and coin question.",
        key => grid([
          qcell(1, `Count forward by <b>1s</b>:`, seqChainHtml(p1a.seq, new Set([2, 3, 4]), key), true),
          qcell(2, `Count backward by <b>1s</b>:`, seqChainHtml(p1b.seq, new Set([2, 3, 4]), key), true),
          qcell(3, `Skip-count by <b>10s</b>:`, seqChainHtml(p1c.seq, new Set([2, 3, 4]), key), true),
          qcell(4, `Skip-count pairs by <b>2s</b>:`, `${pairsSvg(p1d.pairs)}<div class="qrow">Total: ${inp(key, p1d.total, { sm: true, size: 3 })}</div>`, true),
          qcell(5, `Count the tens and ones:`, `${baseTenSvg(p1e.n, { scale: 0.9 })}<div class="qrow">${inp(key, p1e.t, { sm: true, size: 2 })} tens, ${inp(key, p1e.o, { sm: true, size: 2 })} ones = ${inp(key, p1e.n, { sm: true, size: 3 })}</div>`, true),
          qcell(6, `Name this coin:`, `${coinsSvg([p1f.c])}${choice(key, ["Penny", "Nickel", "Dime"], ["Penny", "Nickel", "Dime"].indexOf(p1f.info.cap))}`, true)
        ], 2),
        `Count by 1s, 2s, 5s, 10s, group tens/ones, and name coins!`
      );

      // L2: 6 mixed items up to 120 and 100¢
      const p2a = ctx.gen(1, rng => { const s = rng.int(87, 115); return { id: `1p_2a_${s}`, seq: [s, s + 1, s + 2, s + 3, s + 4] }; })[0];
      const p2b = ctx.gen(1, rng => { const s = rng.int(19, 30); return { id: `1p_2b_${s}`, seq: [s, s - 1, s - 2, s - 3, s - 4] }; })[0];
      const p2c = ctx.gen(1, rng => { const s = rng.int(6, 18) * 5; return { id: `1p_2c_${s}`, seq: [0, 1, 2, 3, 4].map(k => s + k * 5) }; })[0];
      const p2d = ctx.gen(1, rng => { const s = rng.int(5, 11) * 2; return { id: `1p_2d_${s}`, seq: [0, 1, 2, 3, 4].map(k => s + k * 2) }; })[0];
      const p2e = ctx.gen(1, rng => { const n = rng.int(65, 119); return { id: `1p_2e_${n}`, n, tens: Math.floor(n / 10), ones: n % 10 }; })[0];
      const p2g = ctx.gen(1, rng => {
        const coin = rng.pick(["N", "D"]);
        const cnt = coin === "D" ? rng.int(4, 10) : rng.int(5, 14);
        return { id: `1p_2g_${coin}_${cnt}`, coin, cnt, total: cnt * COIN_INFO[coin].val };
      })[0];

      ctx.rec(2, 1, `Count forward by 1s from ${p2a.seq[0]}.`, p2a.seq.slice(2).join(", "), "1.NS.1.a");
      ctx.rec(2, 2, `Count backward by 1s from ${p2b.seq[0]}.`, p2b.seq.slice(2).join(", "), "1.NS.1.b");
      ctx.rec(2, 3, `Skip-count by 5s from ${p2c.seq[0]}.`, p2c.seq.slice(2).join(", "), "1.NS.1.c");
      ctx.rec(2, 4, `Skip-count by 2s from ${p2d.seq[0]}.`, p2d.seq.slice(2).join(", "), "1.NS.1.d");
      ctx.rec(2, 5, `Count ${p2e.tens} tens and ${p2e.ones} ones.`, String(p2e.n), "1.NS.1.e");
      ctx.rec(2, 6, `Count ${p2g.cnt} ${COIN_INFO[p2g.coin].plural}.`, `${p2g.total}¢`, "1.NS.1.g");

      const s2 = sheet(G, ctx, 2, "Counting, Tens/Ones & Coins", "On-Grade Mixed Practice",
        "Solve each counting, base-ten, and coin problem.",
        key => grid([
          qcell(1, `Count forward by <b>1s</b>:`, seqChainHtml(p2a.seq, new Set([2, 3, 4]), key), true),
          qcell(2, `Count backward by <b>1s</b>:`, seqChainHtml(p2b.seq, new Set([2, 3, 4]), key), true),
          qcell(3, `Skip-count by <b>5s</b>:`, seqChainHtml(p2c.seq, new Set([2, 3, 4]), key), true),
          qcell(4, `Skip-count by <b>2s</b>:`, seqChainHtml(p2d.seq, new Set([2, 3, 4]), key), true),
          qcell(5, `Write the total shown:`, `${baseTenSvg(p2e.n, { scale: 0.82 })}<div class="qrow">Total: ${inp(key, p2e.n, { sm: true, size: 3 })}</div>`, true),
          qcell(6, `Count the <b>${COIN_INFO[p2g.coin].plural}</b>:`, `${likeCoinsSvg(p2g.coin, p2g.cnt)}<div class="qrow">Total: ${inp(key, p2g.total, { sm: true, size: 3 })}¢</div>`, true)
        ], 2),
        `Skip-count by 5s for nickels and by 10s for dimes!`
      );

      // L3: 5 applied word problems across 1.NS.1
      const p3 = ctx.gen(5, (rng, i) => {
        const name = rng.pick(NAMES);
        const obj = rng.pick(COUNT_OBJECTS);
        if (i === 0) {
          const s = rng.int(97, 114);
          return { id: `1p_3_0_${s}_${name}`, kind: "fwd", name, seq: [s, s + 1, s + 2, s + 3, s + 4] };
        }
        if (i === 1) {
          const s = rng.int(18, 30);
          return { id: `1p_3_1_${s}_${name}`, kind: "back", name, seq: [s, s - 1, s - 2, s - 3] };
        }
        if (i === 2) {
          const step = rng.pick([2, 5, 10]);
          const groups = step === 2 ? rng.int(7, 14) : rng.int(5, 11);
          return { id: `1p_3_2_${step}_${groups}_${name}`, kind: "skip", name, obj, step, groups, total: step * groups };
        }
        if (i === 3) {
          const tens = rng.int(8, 11), ones = rng.int(1, 9);
          return { id: `1p_3_3_${tens}_${ones}_${name}`, kind: "bundle", name, obj, tens, ones, total: tens * 10 + ones };
        }
        const coin = rng.pick(["N", "D"]);
        const cnt = coin === "D" ? rng.int(4, 9) : rng.int(6, 15);
        return { id: `1p_3_4_${coin}_${cnt}_${name}`, kind: "coin", name, coin, cnt, total: cnt * COIN_INFO[coin].val };
      });
      p3.forEach((it, idx) => {
        if (it.kind === "fwd") ctx.rec(3, idx + 1, `${it.name} counts forward from ${it.seq[0]}. Next 3 numbers?`, it.seq.slice(2).join(", "), "1.NS.1.a");
        else if (it.kind === "back") ctx.rec(3, idx + 1, `${it.name} counts backward from ${it.seq[0]}. Next 3 numbers?`, it.seq.slice(1).join(", "), "1.NS.1.b");
        else if (it.kind === "skip") ctx.rec(3, idx + 1, `${it.name} has ${it.groups} groups of ${it.step} ${it.obj}. Total?`, String(it.total), "1.NS.1.c/d");
        else if (it.kind === "bundle") ctx.rec(3, idx + 1, `${it.name} makes ${it.tens} bundles of 10 ${it.obj} and ${it.ones} extra. Total?`, String(it.total), "1.NS.1.e");
        else ctx.rec(3, idx + 1, `${it.name} has ${it.cnt} ${COIN_INFO[it.coin].plural}. Total cents?`, `${it.total}¢`, "1.NS.1.g");
      });
      const s3 = sheet(G, ctx, 3, "Counting, Tens/Ones & Coins", "Counting & Coin Challenge",
        "Use flexible counting strategies to solve each Grade 1 story problem.",
        key => vlist(p3.map((it, idx) => {
          if (it.kind === "fwd") {
            return qcell(idx + 1, `${it.name} is numbering pages starting at <b>${it.seq[0]}</b>. Write the next three page numbers:`,
              seqChainHtml(it.seq, new Set([2, 3, 4]), key), true);
          }
          if (it.kind === "back") {
            return qcell(idx + 1, `${it.name} counts backward by 1s from <b>${it.seq[0]}</b>. Write the next three numbers:`,
              seqChainHtml(it.seq, new Set([1, 2, 3]), key), true);
          }
          if (it.kind === "skip") {
            return qcell(idx + 1, `${it.name} has <b>${it.groups}</b> groups with <b>${it.step}</b> ${it.obj} in each group. Skip-count by ${it.step}s to find the total:`,
              `<div class="qrow">Total: ${inp(key, it.total, { sm: true, size: 3 })} ${it.obj}</div>`, true);
          }
          if (it.kind === "bundle") {
            return qcell(idx + 1, `${it.name} groups ${it.obj} into <b>${it.tens}</b> bundles of 10 and <b>${it.ones}</b> extra ones. How many ${it.obj} in all?`,
              `<div class="qrow">${baseTenSvg(it.total, { scale: 0.72 })}<span>Total: ${inp(key, it.total, { sm: true, size: 3 })} ${it.obj}</span></div>`, true);
          }
          return qcell(idx + 1, `${it.name} saves <b>${it.cnt} ${COIN_INFO[it.coin].plural}</b>. How many cents does ${it.name} have?`,
            `<div class="qrow">${likeCoinsSvg(it.coin, it.cnt)}<span>Total: ${inp(key, it.total, { sm: true, size: 3 })}¢</span></div>`, true);
        })),
        `9 bundles of 10 + 4 extra = <b>94</b>`
      );

      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // ================================================================ 1.NS.2.a
  // Read and write numerals 0–120 in and out of sequence
  register({
    code: "1.NS.2.a",
    strand: "NS",
    title: "Read & Write Numerals 0–120",
    levels: ["Ten-Frames & Words (0–40)", "120-Chart & Models (0–120)", "Number Lines & Words to 120"],
    build(ctx) {
      // L1: 6 items: 3 tenFrameSvg (5..20) + 3 word-to-numeral (0..40)
      const l1 = ctx.gen(6, (rng, i) => {
        if (i < 3) {
          const n = i === 0 ? rng.int(4, 10) : rng.int(11, 20);
          return { id: `2a_1_tf_${n}`, kind: "tf", n };
        }
        const n = rng.int(12, 40);
        return { id: `2a_1_w_${n}`, kind: "word", n, word: wordNum(n) };
      });
      l1.forEach((it, idx) => {
        ctx.rec(1, idx + 1,
          it.kind === "tf" ? `Count dots in the ten-frame (${it.n}). Write the numeral.` : `Write the numeral for "${it.word}".`,
          String(it.n), `Word: ${wordNum(it.n)}`);
      });
      const s1 = sheet(G, ctx, 1, "Read & Write Numerals", "Ten-Frames & Number Words (0–40)",
        "Count each ten-frame or read each number word, then write the matching numeral.",
        key => grid(l1.map((it, idx) => {
          if (it.kind === "tf") {
            return qcell(idx + 1, `Count the dots and write the numeral:`,
              `${tenFrameSvg(it.n, { frames: it.n > 10 ? 2 : 1, cell: it.n > 10 ? 17 : 21 })}` +
              `<div class="qrow">Numeral: ${inp(key, it.n, { sm: true, size: 3 })}</div>`, true);
          }
          return qcell(idx + 1, `Read the number word and write the numeral:`,
            `<div class="big-eq" style="color:#1d4ed8">${cap(it.word)}</div>` +
            `<div class="qrow">Numeral: ${inp(key, it.n, { sm: true, size: 3 })}</div>`, true);
        }), 2),
        `twenty-four → <b>24</b>`
      );

      // L2: 6 items: 3 mini 120-chart cutouts + 3 baseTenSvg / word-to-numeral up to 120
      const l2 = ctx.gen(6, (rng, i) => {
        if (i < 3) {
          const rowBase = i === 2 ? 90 : rng.int(2, 8) * 10; // rowBase=90 gives 91..120!
          const startCol = rng.int(1, 7);
          const b1 = rowBase + startCol + 1;
          const b2 = rowBase + 10 + startCol + 2;
          return { id: `2a_2_ch_${rowBase}_${startCol}`, kind: "chart", rowBase, startCol, blanks: [b1, b2] };
        }
        const n = i === 3 ? rng.int(100, 120) : rng.int(41, 119);
        return { id: `2a_2_w_${n}`, kind: "word", n, word: wordNum(n) };
      });
      l2.forEach((it, idx) => {
        if (it.kind === "chart") {
          ctx.rec(2, idx + 1, `Fill in the missing numbers on the 120-chart piece.`, it.blanks.join(", "), "Rows increase by 10");
        } else {
          ctx.rec(2, idx + 1, `Write the numeral for "${it.word}".`, String(it.n), `Numeral: ${it.n}`);
        }
      });
      const s2 = sheet(G, ctx, 2, "Read & Write Numerals", "120-Chart & Numerals to 120",
        "Write the missing numerals in each 120-chart piece and match each number word to its numeral.",
        key => grid(l2.map((it, idx) => {
          if (it.kind === "chart") {
            return qcell(idx + 1, `Fill in the missing numbers:`,
              miniChartHtml(it.rowBase, it.startCol, 2, 4, it.blanks, key), true);
          }
          return qcell(idx + 1, `Write the numeral for this number:`,
            `<div style="font-size:13pt;font-weight:700;color:#1d4ed8;text-align:center">${cap(it.word)}</div>` +
            `<div class="qrow">Numeral: ${inp(key, it.n, { sm: true, size: 4 })}</div>`, true);
        }), 2),
        `one hundred twelve → <b>112</b>`
      );

      // L3: 5 items: number lines up to 120 (read dot & click-to-plot) + word choices
      const l3 = ctx.gen(5, (rng, i) => {
        if (i < 2) {
          const min = i === 0 ? rng.int(2, 8) * 10 : 100;
          const max = min + 10;
          const v = rng.int(min + 1, max - 1);
          return { id: `2a_3_read_${v}`, kind: "readnl", min, max, v };
        }
        if (i < 4) {
          const min = i === 2 ? rng.int(4, 9) * 10 : 105;
          const max = min + 10;
          const v = rng.int(min + 1, max - 1);
          return { id: `2a_3_plot_${v}`, kind: "plotnl", min, max, v };
        }
        const n = rng.int(101, 120);
        const ch = makeNumChoices(rng, n, 95, 120, 4, 1);
        return { id: `2a_3_ch_${n}`, kind: "choice", n, word: wordNum(n), opts: ch.opts, idx: ch.idx };
      });
      l3.forEach((it, idx) => {
        if (it.kind === "readnl") ctx.rec(3, idx + 1, `Read the marked number on the number line (${it.min} to ${it.max}).`, String(it.v), wordNum(it.v));
        else if (it.kind === "plotnl") ctx.rec(3, idx + 1, `Plot ${it.v} (${wordNum(it.v)}) on the number line.`, String(it.v), `Between ${it.min} and ${it.max}`);
        else ctx.rec(3, idx + 1, `Choose the numeral for "${it.word}".`, String(it.n), `Choices: ${it.opts.join(", ")}`);
      });
      const s3 = sheet(G, ctx, 3, "Read & Write Numerals", "Number Lines & Numerals to 120",
        "Read and plot numbers on the number line, and match number words to numerals up to 120.",
        key => vlist(l3.map((it, idx) => {
          if (it.kind === "readnl") {
            const nl = numberLineSvg({
              min: it.min, max: it.max, step: 1, labelStep: 2, w: 340, h: 46,
              marks: [{ v: it.v, label: "?", color: "#1d4ed8" }]
            });
            return qcell(idx + 1, `What number is shown by the dot?`,
              `<div class="qrow">${nl}<span>Numeral: ${inp(key, it.v, { sm: true, size: 4 })}</span></div>`, true);
          }
          if (it.kind === "plotnl") {
            const nl = numberLineSvg({
              min: it.min, max: it.max, step: 1, labelStep: 2, w: 340, h: 46,
              interactive: true, key, ans: [it.v], showVal: true
            });
            return qcell(idx + 1, `Click to plot <b>${wordNum(it.v)}</b> on the number line and write the numeral:`,
              `<div class="qrow">${nl}<span>Numeral: ${inp(key, it.v, { sm: true, size: 4 })}</span></div>`, true);
          }
          return qcell(idx + 1, `Which numeral matches <b>"${it.word}"</b>?`,
            choice(key, it.opts, it.idx), true);
        })),
        `one hundred seven → <b>107</b>`
      );

      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // ================================================================ 1.NS.2.b
  // Estimate the number of objects (up to 120) in a collection
  register({
    code: "1.NS.2.b",
    strand: "NS",
    title: "Estimate Quantities Up to 120",
    levels: ["Estimate With a Group of 10", "Reasonable Estimates to 100", "Benchmark Estimation Stories"],
    build(ctx) {
      // L1: 6 items using estimateDotsSvg with benchmark 10 and widely spaced choices
      const l1Presets = [
        { actual: 20, opts: ["About 10", "About 20", "About 60"], ans: 1 },
        { actual: 30, opts: ["About 10", "About 30", "About 80"], ans: 1 },
        { actual: 40, opts: ["About 10", "About 40", "About 90"], ans: 1 },
        { actual: 50, opts: ["About 15", "About 50", "About 110"], ans: 1 },
        { actual: 22, opts: ["About 5", "About 20", "About 70"], ans: 1 },
        { actual: 38, opts: ["About 10", "About 40", "About 100"], ans: 1 },
        { actual: 60, opts: ["About 15", "About 60", "About 120"], ans: 1 },
        { actual: 18, opts: ["About 5", "About 20", "About 50"], ans: 1 },
        { actual: 48, opts: ["About 10", "About 50", "About 100"], ans: 1 },
        { actual: 32, opts: ["About 10", "About 30", "About 90"], ans: 1 },
        { actual: 28, opts: ["About 10", "About 30", "About 75"], ans: 1 },
        { actual: 42, opts: ["About 15", "About 40", "About 95"], ans: 1 }
      ];
      const l1 = ctx.gen(6, (rng, i) => {
        const p = rng.pick(l1Presets);
        const seed = rng.int(1, 500);
        const shufIdx = rng.shuffle([0, 1, 2]);
        const opts = shufIdx.map(k => p.opts[k]);
        const ansIdx = shufIdx.indexOf(p.ans);
        return { id: `2b_1_${p.actual}_${i}_${seed % 17}`, actual: p.actual, opts, ansIdx, seed };
      });
      l1.forEach((it, idx) => {
        ctx.rec(1, idx + 1, `Use the group of 10 to estimate the collection (${it.actual} dots). Choices: ${it.opts.join(", ")}`,
          it.opts[it.ansIdx], `Actual count = ${it.actual}`);
      });
      const s1 = sheet(G, ctx, 1, "Estimate Quantities", "Using a Benchmark of 10",
        "Look at the group of 10 dots, then choose the best estimate for the larger collection.",
        key => grid(l1.map((it, idx) => qcell(idx + 1,
          `About how many dots are in the collection?`,
          `${estimateDotsSvg(it.actual, 10, it.seed)}${choice(key, it.opts, it.ansIdx)}`,
          true)), 2),
        `3 groups of about 10 → <b>About 30</b>`
      );

      // L2: 6 items up to 110 using benchmark 10 or 20
      const l2Presets = [
        { actual: 58, bench: 10, opts: ["20", "60", "110"], ans: 1 },
        { actual: 78, bench: 20, opts: ["25", "80", "120"], ans: 1 },
        { actual: 95, bench: 20, opts: ["30", "55", "100"], ans: 2 },
        { actual: 42, bench: 10, opts: ["15", "40", "90"], ans: 1 },
        { actual: 68, bench: 20, opts: ["20", "70", "120"], ans: 1 },
        { actual: 88, bench: 20, opts: ["30", "90", "120"], ans: 1 },
        { actual: 108, bench: 20, opts: ["35", "65", "110"], ans: 2 },
        { actual: 52, bench: 10, opts: ["15", "50", "105"], ans: 1 },
        { actual: 34, bench: 10, opts: ["10", "35", "85"], ans: 1 },
        { actual: 72, bench: 20, opts: ["25", "70", "115"], ans: 1 },
        { actual: 102, bench: 20, opts: ["30", "60", "100"], ans: 2 },
        { actual: 62, bench: 10, opts: ["20", "60", "115"], ans: 1 }
      ];
      const l2 = ctx.gen(6, (rng, i) => {
        const p = rng.pick(l2Presets);
        const seed = rng.int(1, 500);
        const shufIdx = rng.shuffle([0, 1, 2]);
        const opts = shufIdx.map(k => p.opts[k]);
        const ansIdx = shufIdx.indexOf(p.ans);
        return { id: `2b_2_${p.actual}_${p.bench}_${seed % 19}`, actual: p.actual, bench: p.bench, opts, ansIdx, seed };
      });
      l2.forEach((it, idx) => {
        ctx.rec(2, idx + 1, `Benchmark is ${it.bench}. Estimate the collection (${it.actual}). Choices: ${it.opts.join(", ")}`,
          it.opts[it.ansIdx], `Actual = ${it.actual}`);
      });
      const s2 = sheet(G, ctx, 2, "Estimate Quantities", "Reasonable Estimates Up to 120",
        "Compare the benchmark group to the collection. Circle the most reasonable estimate.",
        key => grid(l2.map((it, idx) => qcell(idx + 1,
          `Which is the best estimate?`,
          `${estimateDotsSvg(it.actual, it.bench, it.seed)}${choice(key, it.opts, it.ansIdx)}`,
          true)), 2),
        `A box with about 4 groups of 20 → <b>80</b>`
      );

      // L3: 5 estimation reasoning stories up to 120
      const l3 = ctx.gen(5, (rng, i) => {
        const name = rng.pick(NAMES);
        const obj = rng.pick(COUNT_OBJECTS);
        const bench = rng.pick([10, 20]);
        const mult = bench === 10 ? rng.int(3, 11) : rng.int(2, 6);
        const target = bench * mult;
        const low = Math.max(5, target - rng.pick([30, 40]));
        const high = Math.min(120, target + rng.pick([30, 40]));
        let candSet = [target];
        if (low !== target && Math.abs(low - target) >= 20) candSet.push(low);
        if (high !== target && Math.abs(high - target) >= 20) candSet.push(high);
        if (candSet.length < 3) candSet.push(target >= 60 ? 20 : 110);
        const opts = rng.shuffle(candSet).map(v => `About ${v}`);
        const ansIdx = opts.indexOf(`About ${target}`);
        const mode = i % 2 === 0 ? "jar" : "half";
        if (mode === "half" && target >= 40) {
          const full = rng.pick([40, 60, 80, 100, 120]);
          const half = full / 2;
          const hOpts = rng.shuffle([10, half, full]).map(v => `About ${v}`);
          return {
            id: `2b_3_half_${full}_${name}_${obj}`,
            text: `A full jar holds <b>${full}</b> ${obj}. ${name}'s jar is about <b>half full</b>. What is the best estimate for ${name}'s jar?`,
            opts: hOpts, ansIdx: hOpts.indexOf(`About ${half}`), note: `Half of ${full} is ${half}`
          };
        }
        return {
          id: `2b_3_jar_${bench}_${mult}_${name}_${obj}`,
          text: `One small scoop holds <b>${bench}</b> ${obj}. ${name} fills a bowl with about <b>${mult} scoops</b>. What is the best estimate for the bowl?`,
          opts, ansIdx, note: `${mult} groups of ${bench} = ${target}`
        };
      });
      l3.forEach((it, idx) => {
        ctx.rec(3, idx + 1, it.text.replace(/<[^>]+>/g, ""), it.opts[it.ansIdx], it.note);
      });
      const s3 = sheet(G, ctx, 3, "Estimate Quantities", "Benchmark Estimation Stories",
        "Use the benchmark clue in each story to choose the most reasonable estimate.",
        key => vlist(l3.map((it, idx) => qcell(idx + 1, it.text, choice(key, it.opts, it.ansIdx), true))),
        `Full jar = 80 marbles → half-full jar is <b>About 40</b>`
      );

      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // ================================================================ 1.NS.2.c
  // Represent numbers up to 120 with tens and ones models
  register({
    code: "1.NS.2.c",
    strand: "NS",
    title: "Tens & Ones Models to 120",
    levels: ["Model Numbers (11–50)", "Base-Ten Models to 120", "Match Models to Numbers"],
    build(ctx) {
      // L1: 4 baseTenSvg (20..50) + 2 interactive tenFrameSvg (11..19)
      const l1 = ctx.gen(6, (rng, i) => {
        if (i < 2) {
          const n = rng.int(11, 19);
          return { id: `2c_1_tf_${n}`, kind: "tf", n };
        }
        const n = rng.int(21, 50);
        return { id: `2c_1_bt_${n}`, kind: "bt", n, t: Math.floor(n / 10), o: n % 10 };
      });
      l1.forEach((it, idx) => {
        if (it.kind === "tf") {
          ctx.rec(1, idx + 1, `Shade ${it.n} dots on the double ten-frame (1 ten and ${it.n - 10} ones).`, String(it.n), `10 + ${it.n - 10} = ${it.n}`);
        } else {
          ctx.rec(1, idx + 1, `Write the number shown by ${it.t} tens and ${it.o} ones.`, String(it.n), `${it.t * 10} + ${it.o}`);
        }
      });
      const s1 = sheet(G, ctx, 1, "Tens & Ones Models", "Modeling Numbers (11–50)",
        "Shade the double ten-frame to show each teen number, or write the number shown by each base-ten model.",
        key => grid(l1.map((it, idx) => {
          if (it.kind === "tf") {
            return qcell(idx + 1, `Click to shade <b>${it.n}</b> dots:`,
              tenFrameSvg(it.n, { frames: 2, cell: 17, interactive: true, key }), true);
          }
          return qcell(idx + 1, `What number does this model show?`,
            `${baseTenSvg(it.n, { scale: 0.92 })}<div class="qrow">Number: ${inp(key, it.n, { sm: true, size: 3 })}</div>`, true);
        }), 2),
        `${baseTenSvg(34, { scale: 0.72 })} shows <b>34</b> (3 tens and 4 ones)`
      );

      // L2: 6 items up to 120: 4 write number from baseTenSvg + 2 choose matching baseTenSvg
      const l2 = ctx.gen(6, (rng, i) => {
        if (i < 4) {
          const n = i < 2 ? rng.int(100, 120) : rng.int(51, 99);
          return { id: `2c_2_rd_${n}`, kind: "read", n };
        }
        const n = i === 4 ? rng.int(24, 68) : rng.int(101, 118);
        const swap = (n < 100 && Math.floor(n / 10) !== n % 10) ? (n % 10) * 10 + Math.floor(n / 10) : Math.max(12, n - 10);
        const d3 = n >= 110 ? n - 9 : n + 10;
        const vals = rng.shuffle([...new Set([n, swap, d3])]).slice(0, 3);
        if (vals.length < 3) vals.push(n - 1);
        return { id: `2c_2_pick_${n}`, kind: "pick", n, vals, ansIdx: vals.indexOf(n) };
      });
      l2.forEach((it, idx) => {
        if (it.kind === "read") ctx.rec(2, idx + 1, `Write the number represented by the base-ten blocks (${it.n}).`, String(it.n), `${Math.floor(it.n / 10)} tens, ${it.n % 10} ones`);
        else ctx.rec(2, idx + 1, `Choose the base-ten model that shows ${it.n}.`, `Model for ${it.n}`, `Options: ${it.vals.join(", ")}`);
      });
      const s2 = sheet(G, ctx, 2, "Tens & Ones Models", "Base-Ten Models to 120",
        "Write the number shown by each model, or select the model that matches the given number.",
        key => grid(l2.map((it, idx) => {
          if (it.kind === "read") {
            return qcell(idx + 1, `Write the number shown:`,
              `${baseTenSvg(it.n, { scale: 0.85 })}<div class="qrow">Number: ${inp(key, it.n, { sm: true, size: 3 })}</div>`, true);
          }
          const opts = it.vals.map(v => baseTenSvg(v, { scale: 0.6 }));
          return qcell(idx + 1, `Which model shows <b>${it.n}</b>?`, choice(key, opts, it.ansIdx), true);
        }), 2),
        `${baseTenSvg(105, { scale: 0.68 })} shows <b>105</b> (10 tens and 5 ones)`
      );

      // L3: 5-pair interactive match (numbers up to 120 ↔ baseTenSvg / tens & ones)
      const l3Nums = ctx.gen(5, (rng, i) => {
        const n = i < 2 ? rng.int(101, 120) : rng.int(23, 98);
        return { id: `2c_3_${n}`, n, tens: Math.floor(n / 10), ones: n % 10 };
      });
      const mData = buildMatchData(ctx.rng, l3Nums.map(it => ({
        l: `<b>${it.n}</b> <span class="small">(${it.tens} tens, ${it.ones} ones)</span>`,
        r: baseTenSvg(it.n, { scale: 0.72 }),
        plain: `${it.n} = ${it.tens} tens, ${it.ones} ones`
      })));
      mData.keyLines.forEach((ln, idx) => {
        ctx.rec(3, idx + 1, `Match number ${l3Nums[idx].n} to its base-ten model.`, ln, "1.NS.2.c");
      });
      const s3 = sheet(G, ctx, 3, "Tens & Ones Models", "Match Numbers & Models to 120",
        "Click a number on the left and its matching base-ten model on the right to connect them.",
        key => match(key, mData.leftHtml, mData.rightHtml, mData.perm),
        `113 connects to 1 hundred-flat (10 tens), 1 ten-rod, and 3 ones`
      );

      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // ================================================================ 1.NS.2.d
  // Describe the tens and ones in a two-digit number
  register({
    code: "1.NS.2.d",
    strand: "NS",
    title: "Tens & Ones in 2-Digit Numbers",
    levels: ["Tens & Ones Chart (10–59)", "Expanded Form & Place Value", "Two-Digit Number Riddles"],
    build(ctx) {
      // L1: 6 two-digit numbers (12..59) with baseTenSvg → tens, ones, and expanded sum
      const l1 = ctx.gen(6, rng => {
        const t = rng.int(1, 5), o = rng.int(1, 9);
        const n = t * 10 + o;
        return { id: `2d_1_${n}`, n, t, o };
      });
      l1.forEach((it, idx) => {
        ctx.rec(1, idx + 1, `Describe the tens and ones in ${it.n}.`,
          `${it.t} tens and ${it.o} ones (${it.t * 10} + ${it.o})`, `Two-digit number ${it.n}`);
      });
      const s1 = sheet(G, ctx, 1, "Tens & Ones in 2-Digit Numbers", "Place Value Basics (10–59)",
        "Look at each two-digit number and model. Write how many tens and how many ones it has.",
        key => grid(l1.map((it, idx) => qcell(idx + 1,
          `Describe the number <b>${it.n}</b>:`,
          `<div class="qrow">${baseTenSvg(it.n, { scale: 0.82 })}</div>` +
          `<div class="qrow"><b>${it.n}</b> = ${inp(key, it.t, { sm: true, size: 2 })} tens and ${inp(key, it.o, { sm: true, size: 2 })} ones</div>`,
          true)), 2),
        `<b>43</b> = <b>4</b> tens and <b>3</b> ones`
      );

      // L2: 6 two-digit numbers (20..99): expanded form + tens/ones + reverse
      const l2 = ctx.gen(6, (rng, i) => {
        const t = rng.int(2, 9), o = i === 5 ? 0 : rng.int(1, 9);
        const n = t * 10 + o;
        const mode = i < 2 ? "split" : (i < 4 ? "expand" : "build");
        return { id: `2d_2_${mode}_${n}`, n, t, o, mode };
      });
      l2.forEach((it, idx) => {
        if (it.mode === "split") ctx.rec(2, idx + 1, `${it.n} has how many tens and ones?`, `${it.t} tens, ${it.o} ones`, `${it.t * 10} + ${it.o}`);
        else if (it.mode === "expand") ctx.rec(2, idx + 1, `Write ${it.n} as tens value + ones value.`, `${it.t * 10} + ${it.o}`, `${it.t} tens = ${it.t * 10}`);
        else ctx.rec(2, idx + 1, `What two-digit number has ${it.t} tens and ${it.o} ones?`, String(it.n), `${it.t * 10} + ${it.o} = ${it.n}`);
      });
      const s2 = sheet(G, ctx, 2, "Tens & Ones in 2-Digit Numbers", "Break Apart & Build 2-Digit Numbers",
        "Break each two-digit number into tens and ones, or combine tens and ones to write the number.",
        key => grid(l2.map((it, idx) => {
          if (it.mode === "split") {
            return qcell(idx + 1, `Break apart <b>${it.n}</b>:`,
              `<div class="qrow">${inp(key, it.t, { sm: true, size: 2 })} tens and ${inp(key, it.o, { sm: true, size: 2 })} ones</div>`, true);
          }
          if (it.mode === "expand") {
            return qcell(idx + 1, `Write the value of the tens and ones in <b>${it.n}</b>:`,
              `<div class="qrow"><b>${it.n}</b> = ${inp(key, it.t * 10, { sm: true, size: 3 })} + ${inp(key, it.o, { sm: true, size: 2 })}</div>`, true);
          }
          return qcell(idx + 1, `Write the two-digit number:`,
            `<div class="qrow"><b>${it.t} tens</b> and <b>${it.o} ones</b> = ${inp(key, it.n, { sm: true, size: 3 })}</div>`, true);
        }), 2),
        `76 = <b>7</b> tens + <b>6</b> ones = <b>70 + 6</b>`
      );

      // L3: 5 two-digit place-value riddles (including swapped digits & digit value)
      const l3 = ctx.gen(5, (rng, i) => {
        const t = rng.int(2, 9);
        let o = rng.int(1, 9);
        if (o === t) o = (o % 9) + 1;
        const n = t * 10 + o;
        if (i === 0) {
          return { id: `2d_3_rid_${n}`, kind: "riddle", t, o, n, text: `I am a 2-digit number with <b>${o} ones</b> and <b>${t} tens</b>. What number am I?` };
        }
        if (i === 1) {
          return { id: `2d_3_val_${n}`, kind: "val", t, o, n, text: `In the number <b>${n}</b>, what is the value of the digit <b>${t}</b>?`, ans: t * 10, opts: rng.shuffle([t, t * 10, o * 10, n]).map(String) };
        }
        if (i === 2) {
          const swapped = o * 10 + t;
          return { id: `2d_3_sw_${n}`, kind: "swap", t, o, n, swapped, text: `Swap the tens and ones digits of <b>${n}</b>. What new number do you get?` };
        }
        if (i === 3) {
          const targetT = rng.int(3, 8);
          const ansN = targetT * 10 + rng.int(1, 9);
          const otherTens = rng.shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9].filter(x => x !== targetT));
          const d1 = otherTens[0] * 10 + targetT;
          const d2 = otherTens[1] * 10 + rng.int(1, 9);
          const opts = rng.shuffle([ansN, d1, d2]).map(String);
          return { id: `2d_3_which_${ansN}_${d1}`, kind: "which", targetT, ansN, opts, text: `Which number has <b>${targetT}</b> in the <b>tens</b> place?` };
        }
        // Equivalent tens/ones description
        const altT = t - 1, altO = o + 10;
        return { id: `2d_3_eq_${n}`, kind: "riddle", t, o, n, text: `A number has <b>${altT} tens</b> and <b>${altO} ones</b>. What two-digit number is it?` };
      });
      l3.forEach((it, idx) => {
        const ans = it.kind === "val" ? String(it.ans) : (it.kind === "swap" ? String(it.swapped) : (it.kind === "which" ? String(it.ansN) : String(it.n)));
        ctx.rec(3, idx + 1, it.text.replace(/<[^>]+>/g, ""), ans, "Place value of 2-digit numbers");
      });
      const s3 = sheet(G, ctx, 3, "Tens & Ones in 2-Digit Numbers", "Two-Digit Place Value Riddles",
        "Use tens and ones place value to solve each riddle.",
        key => vlist(l3.map((it, idx) => {
          if (it.kind === "val") {
            return qcell(idx + 1, it.text, choice(key, it.opts, it.opts.indexOf(String(it.ans))), true);
          }
          if (it.kind === "which") {
            return qcell(idx + 1, it.text, choice(key, it.opts, it.opts.indexOf(String(it.ansN))), true);
          }
          const ans = it.kind === "swap" ? it.swapped : it.n;
          return qcell(idx + 1, it.text, `<div class="qrow">Answer: ${inp(key, ans, { sm: true, size: 3 })}</div>`, true);
        })),
        `3 ones and 7 tens → <b>73</b> (watch the order!)`
      );

      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // ================================================================ 1.NS.2.e
  // Compare two numbers (0–120) using greater than, less than, equal to
  register({
    code: "1.NS.2.e",
    strand: "NS",
    title: "Compare Numbers 0–120",
    levels: ["Compare Models With Words", "Compare Numbers With <, =, >", "Compare Stories & Place Value"],
    build(ctx) {
      // L1: 6 items comparing baseTenSvg models (10..55) using words: greater than / less than / equal to
      const l1 = ctx.gen(6, (rng, i) => {
        let a = rng.int(12, 52), b;
        if (i === 5) b = a; // guarantee 1 equal
        else {
          b = rng.int(12, 52);
          if (b === a) b = a < 50 ? a + 3 : a - 3;
        }
        const word = a > b ? "is greater than" : (a < b ? "is less than" : "is equal to");
        return { id: `2e_1_${a}_${b}`, a, b, word };
      });
      l1.forEach((it, idx) => {
        ctx.rec(1, idx + 1, `Compare ${it.a} and ${it.b}.`, `${it.a} ${it.word} ${it.b}`, "Compare tens first, then ones");
      });
      const wordOpts = ["is less than", "is equal to", "is greater than"];
      const s1 = sheet(G, ctx, 1, "Compare Numbers 0–120", "Comparing Models With Words",
        "Count each base-ten model, then choose the words that correctly compare the first number to the second.",
        key => grid(l1.map((it, idx) => qcell(idx + 1,
          `Compare <b>${it.a}</b> and <b>${it.b}</b>:`,
          `<div class="qrow" style="gap:10px">${baseTenSvg(it.a, { scale: 0.74 })} <span class="small">vs.</span> ${baseTenSvg(it.b, { scale: 0.74 })}</div>` +
          choice(key, wordOpts, wordOpts.indexOf(it.word)),
          true)), 2),
        `34 <b>is greater than</b> 28 · 19 <b>is less than</b> 25`
      );

      // L2: 6 items comparing numbers 0..120 using cmp(key, sym)
      const l2 = ctx.gen(6, (rng, i) => {
        let a, b;
        if (i === 0) {
          // Swapped digits (e.g., 47 vs 74)
          const d1 = rng.int(2, 8), d2 = rng.int(1, 9);
          a = d1 * 10 + d2;
          b = d2 * 10 + d1;
          if (a === b) b = Math.min(99, a + 10);
        } else if (i === 1) {
          // Same tens, different ones
          const t = rng.int(3, 9);
          a = t * 10 + rng.int(1, 9);
          b = t * 10 + rng.int(1, 9);
          if (a === b) b = t * 10 + ((a % 10) % 9) + 1;
        } else if (i === 2 || i === 3) {
          // Crossing 100 (85..120)
          a = rng.int(88, 120);
          b = rng.int(88, 120);
          if (a === b) b = a < 118 ? a + 2 : a - 2;
        } else if (i === 4) {
          // Equal!
          a = rng.int(25, 118);
          b = a;
        } else {
          a = rng.int(0, 120);
          b = rng.int(0, 120);
        }
        const sym = a < b ? "<" : (a > b ? ">" : "=");
        return { id: `2e_2_${a}_${b}`, a, b, sym };
      });
      l2.forEach((it, idx) => {
        ctx.rec(2, idx + 1, `Compare ${it.a} and ${it.b} using <, =, or >.`, `${it.a} ${it.sym} ${it.b}`,
          it.sym === "<" ? "less than" : (it.sym === ">" ? "greater than" : "equal to"));
      });
      const s2 = sheet(G, ctx, 2, "Compare Numbers 0–120", "Comparing With <, =, and >",
        "Click each circle to choose < (less than), = (equal to), or > (greater than).",
        key => grid(l2.map((it, idx) => qcell(idx + 1,
          `Compare the two numbers:`,
          `<div class="qrow big-eq"><span>${it.a}</span> ${cmp(key, it.sym)} <span>${it.b}</span></div>`,
          true)), 2),
        `89 <b>&lt;</b> 102 · 74 <b>&gt;</b> 47 · 60 <b>=</b> 60`
      );

      // L3: 5 items: word-problem comparisons + tens/ones vs numeral + "which number makes it true?"
      const l3 = ctx.gen(5, (rng, i) => {
        const [n1, n2] = pickNames(rng, 2);
        const obj = rng.pick(COUNT_OBJECTS);
        if (i < 2) {
          const a = rng.int(45, 118);
          let b = rng.int(45, 118);
          if (b === a) b = a < 115 ? a + 5 : a - 5;
          const sym = a < b ? "<" : ">";
          const winner = a > b ? n1 : n2;
          return { id: `2e_3_st_${a}_${b}_${n1}`, kind: "story", n1, n2, obj, a, b, sym, winner };
        }
        if (i < 4) {
          const t = rng.int(4, 11), o = rng.int(1, 9);
          const a = t * 10 + o;
          const b = i === 2 ? a : rng.int(40, 120);
          const sym = a < b ? "<" : (a > b ? ">" : "=");
          return { id: `2e_3_pv_${a}_${b}`, kind: "pv", t, o, a, b, sym };
        }
        // Choose a number that makes `n < ___` or `___ < n` true
        const ref = rng.int(35, 105);
        const askGreater = rng.int(0, 1) === 1;
        const ans = askGreater ? ref + rng.int(3, 14) : ref - rng.int(3, 14);
        const d1 = askGreater ? ref - rng.int(2, 12) : ref + rng.int(2, 12);
        const d2 = askGreater ? ref : ref + rng.int(13, 15);
        const opts = rng.shuffle([ans, d1, d2]).map(String);
        return { id: `2e_3_tr_${ref}_${ans}_${askGreater}`, kind: "true", ref, askGreater, ans, opts };
      });
      l3.forEach((it, idx) => {
        if (it.kind === "story") ctx.rec(3, idx + 1, `${it.n1} has ${it.a} ${it.obj}, ${it.n2} has ${it.b}. Compare and tell who has more.`, `${it.a} ${it.sym} ${it.b}; ${it.winner}`, "Compare quantities");
        else if (it.kind === "pv") ctx.rec(3, idx + 1, `Compare ${it.t} tens ${it.o} ones (${it.a}) and ${it.b}.`, `${it.a} ${it.sym} ${it.b}`, `${it.t} tens ${it.o} ones = ${it.a}`);
        else ctx.rec(3, idx + 1, `Which number is ${it.askGreater ? "greater than" : "less than"} ${it.ref}? (${it.opts.join(", ")})`, String(it.ans), "Make comparison true");
      });
      const s3 = sheet(G, ctx, 3, "Compare Numbers 0–120", "Comparison Stories & Place Value",
        "Compare each pair of quantities using <, =, or >, and answer the comparison questions.",
        key => vlist(l3.map((it, idx) => {
          if (it.kind === "story") {
            return qcell(idx + 1,
              `${it.n1} has <b>${it.a}</b> ${it.obj}. ${it.n2} has <b>${it.b}</b> ${it.obj}. Compare the numbers and choose who has <b>more</b>:`,
              `<div class="qrow"><span class="big-eq">${it.a} ${cmp(key, it.sym)} ${it.b}</span> ${choice(key, [it.n1, it.n2], it.winner === it.n1 ? 0 : 1)}</div>`,
              true);
          }
          if (it.kind === "pv") {
            return qcell(idx + 1, `Compare the tens-and-ones value to the numeral:`,
              `<div class="qrow"><b>${it.t} tens and ${it.o} ones</b> ${cmp(key, it.sym)} <span class="big-eq">${it.b}</span></div>`,
              true);
          }
          return qcell(idx + 1,
            `Which number makes this sentence true? <b>${it.askGreater ? `${it.ref} < ___` : `___ < ${it.ref}`}</b>`,
            choice(key, it.opts, it.opts.indexOf(String(it.ans))), true);
        })),
        `8 tens 4 ones (84) <b>&lt;</b> 104`
      );

      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // ================================================================ 1.NS.2.f
  // Order three sets/numbers (up to 120) least to greatest or greatest to least
  register({
    code: "1.NS.2.f",
    strand: "NS",
    title: "Order Three Numbers to 120",
    levels: ["Least to Greatest (0–40)", "Order Numbers Up to 120", "Order 3 Sets & Stories"],
    build(ctx) {
      // L1: 5 items, 3 numbers in 0..40, Least → Greatest via ord()
      const l1 = ctx.gen(5, rng => {
        const set = new Set();
        while (set.size < 3) set.add(rng.int(1, 40));
        const sorted = [...set].sort((a, b) => a - b).map(String);
        const items = ensureUnsorted(rng, sorted);
        return { id: `2f_1_${sorted.join("_")}`, items, sorted };
      });
      l1.forEach((it, idx) => {
        ctx.rec(1, idx + 1, `Order ${it.items.join(", ")} from least to greatest.`, it.sorted.join(", "), "Smallest first");
      });
      const s1 = sheet(G, ctx, 1, "Order Three Numbers", "Least to Greatest (0–40)",
        "Drag or click the three numbers to put them in order from least to greatest.",
        key => vlist(l1.map((it, idx) => qcell(idx + 1,
          `Order these numbers from <b>least to greatest</b>:`,
          ord(key, it.items, it.sorted, "Least → Greatest"), true))),
        `29, 14, 35 → <b>14 , 29 , 35</b>`
      );

      // L2: 5 items, 3 numbers up to 120, mix of Least → Greatest and Greatest → Least
      const l2 = ctx.gen(5, (rng, i) => {
        const set = new Set();
        if (i < 2) {
          // Include >100
          set.add(rng.int(100, 120));
          set.add(rng.int(75, 119));
          set.add(rng.int(40, 115));
        } else {
          // Include swapped-digit or same-decade trick
          const t = rng.int(2, 9), o = rng.int(1, 9);
          set.add(t * 10 + o);
          if (t !== o) set.add(o * 10 + t);
          while (set.size < 3) set.add(rng.int(15, 120));
        }
        while (set.size < 3) set.add(rng.int(10, 120));
        const desc = i % 2 === 1;
        const sorted = [...set].sort((a, b) => desc ? b - a : a - b).map(String);
        const items = ensureUnsorted(rng, sorted);
        return { id: `2f_2_${desc ? "d" : "a"}_${sorted.join("_")}`, items, sorted, desc };
      });
      l2.forEach((it, idx) => {
        ctx.rec(2, idx + 1,
          `Order ${it.items.join(", ")} from ${it.desc ? "greatest to least" : "least to greatest"}.`,
          it.sorted.join(", "), it.desc ? "Biggest first" : "Smallest first");
      });
      const s2 = sheet(G, ctx, 2, "Order Three Numbers", "Ordering Up to 120",
        "Check the direction carefully! Order each set of three numbers.",
        key => vlist(l2.map((it, idx) => qcell(idx + 1,
          `Order from <b>${it.desc ? "greatest to least" : "least to greatest"}</b>:`,
          ord(key, it.items, it.sorted, it.desc ? "Greatest → Least" : "Least → Greatest"), true))),
        `Greatest → Least: 84, 108, 96 → <b>108 , 96 , 84</b>`
      );

      // L3: 5 items: order 3 collections from stories / models (up to 120)
      const l3 = ctx.gen(5, (rng, i) => {
        const [n1, n2, n3] = pickNames(rng, 3);
        const obj = rng.pick(COUNT_OBJECTS);
        const set = new Set();
        while (set.size < 3) set.add(i < 2 ? rng.int(55, 120) : rng.int(20, 118));
        const vals = [...set];
        const desc = i % 2 === 1;
        const sorted = [...vals].sort((a, b) => desc ? b - a : a - b).map(String);
        const items = ensureUnsorted(rng, sorted);
        return { id: `2f_3_${sorted.join("_")}_${n1}`, n1, n2, n3, obj, vals, items, sorted, desc };
      });
      l3.forEach((it, idx) => {
        ctx.rec(3, idx + 1,
          `${it.n1} has ${it.vals[0]}, ${it.n2} has ${it.vals[1]}, ${it.n3} has ${it.vals[2]} ${it.obj}. Order ${it.desc ? "greatest to least" : "least to greatest"}.`,
          it.sorted.join(", "), "Compare hundreds, tens, then ones");
      });
      const s3 = sheet(G, ctx, 3, "Order Three Numbers", "Ordering Collections in Stories",
        "Read each story, then drag or click the three counts into the requested order.",
        key => vlist(l3.map((it, idx) => qcell(idx + 1,
          `${it.n1} collected <b>${it.vals[0]}</b> ${it.obj}, ${it.n2} collected <b>${it.vals[1]}</b>, and ${it.n3} collected <b>${it.vals[2]}</b>. Order the numbers from <b>${it.desc ? "greatest to least" : "least to greatest"}</b>:`,
          ord(key, it.items, it.sorted, it.desc ? "Greatest → Least" : "Least → Greatest"), true))),
        `Compare 78, 102, 95 → Least → Greatest: <b>78 , 95 , 102</b>`
      );

      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // ================================================================ 1.NS.2 (Parent)
  // Represent, compare, and order quantities up to 120
  register({
    code: "1.NS.2",
    strand: "NS",
    title: "Represent, Compare & Order to 120",
    levels: ["Numbers to 50 Mixed Review", "Numbers to 120 Mixed Practice", "Place Value & Ordering Challenge"],
    parent: ["1.NS.2.a", "1.NS.2.b", "1.NS.2.c", "1.NS.2.d", "1.NS.2.e", "1.NS.2.f"],
    build(ctx) {
      // L1: 5 mixed items in vlist (a, b, c/d, e, f) within 50
      const p1a = ctx.gen(1, rng => { const n = rng.int(12, 20); return { id: `2p_1a_${n}`, n }; })[0];
      const p1b = ctx.gen(1, rng => {
        const actual = rng.pick([20, 30, 40]);
        const opts = rng.shuffle(["About 10", `About ${actual}`, "About 90"]);
        return { id: `2p_1b_${actual}`, actual, opts, idx: opts.indexOf(`About ${actual}`), seed: rng.int(1, 500) };
      })[0];
      const p1d = ctx.gen(1, rng => { const t = rng.int(2, 4), o = rng.int(1, 9); return { id: `2p_1d_${t * 10 + o}`, t, o, n: t * 10 + o }; })[0];
      const p1e = ctx.gen(1, rng => {
        const a = rng.int(14, 48);
        let b = rng.int(14, 48);
        if (b === a) b = a + 2;
        return { id: `2p_1e_${a}_${b}`, a, b, sym: a < b ? "<" : ">" };
      })[0];
      const p1f = ctx.gen(1, rng => {
        const set = new Set();
        while (set.size < 3) set.add(rng.int(8, 45));
        const sorted = [...set].sort((a, b) => a - b).map(String);
        return { id: `2p_1f_${sorted.join("_")}`, items: ensureUnsorted(rng, sorted), sorted };
      })[0];

      ctx.rec(1, 1, `Count the ten-frame (${p1a.n}) and write the numeral.`, String(p1a.n), "1.NS.2.a");
      ctx.rec(1, 2, `Estimate the collection (${p1b.actual} dots).`, p1b.opts[p1b.idx], "1.NS.2.b");
      ctx.rec(1, 3, `Describe tens and ones in ${p1d.n}.`, `${p1d.t} tens, ${p1d.o} ones`, "1.NS.2.c/d");
      ctx.rec(1, 4, `Compare ${p1e.a} and ${p1e.b}.`, `${p1e.a} ${p1e.sym} ${p1e.b}`, "1.NS.2.e");
      ctx.rec(1, 5, `Order ${p1f.items.join(", ")} least to greatest.`, p1f.sorted.join(", "), "1.NS.2.f");

      const s1 = sheet(G, ctx, 1, "Represent, Compare & Order", "Numbers to 50 Mixed Review",
        "Read models, estimate, break apart tens and ones, compare, and order numbers.",
        key => vlist([
          qcell(1, `Count the dots and write the numeral:`, `<div class="qrow">${tenFrameSvg(p1a.n, { frames: 2, cell: 17 })}<span>Numeral: ${inp(key, p1a.n, { sm: true, size: 3 })}</span></div>`, true),
          qcell(2, `Use the group of 10 to choose the best estimate:`, `<div class="qrow">${estimateDotsSvg(p1b.actual, 10, p1b.seed)} ${choice(key, p1b.opts, p1b.idx)}</div>`, true),
          qcell(3, `Write the tens and ones shown for <b>${p1d.n}</b>:`, `<div class="qrow">${baseTenSvg(p1d.n, { scale: 0.78 })}<span>${inp(key, p1d.t, { sm: true, size: 2 })} tens and ${inp(key, p1d.o, { sm: true, size: 2 })} ones</span></div>`, true),
          qcell(4, `Compare the two numbers using <, =, or >:`, `<div class="qrow big-eq">${p1e.a} ${cmp(key, p1e.sym)} ${p1e.b}</div>`, true),
          qcell(5, `Order from <b>least to greatest</b>:`, ord(key, p1f.items, p1f.sorted, "Least → Greatest"), true)
        ]),
        `Compare tens first, then ones!`
      );

      // L2: 5 mixed items up to 120
      const p2a = ctx.gen(1, rng => { const n = rng.int(101, 120); return { id: `2p_2a_${n}`, n, word: wordNum(n) }; })[0];
      const p2c = ctx.gen(1, rng => { const n = rng.int(62, 118); return { id: `2p_2c_${n}`, n }; })[0];
      const p2d = ctx.gen(1, rng => { const t = rng.int(3, 9), o = rng.int(1, 9); return { id: `2p_2d_${t * 10 + o}`, t, o, n: t * 10 + o }; })[0];
      const p2e = ctx.gen(1, rng => {
        const a = rng.int(75, 120), b = rng.int(75, 120);
        return { id: `2p_2e_${a}_${b}`, a, b, sym: a < b ? "<" : (a > b ? ">" : "=") };
      })[0];
      const p2f = ctx.gen(1, rng => {
        const set = new Set();
        while (set.size < 3) set.add(rng.int(45, 120));
        const desc = rng.int(0, 1) === 1;
        const sorted = [...set].sort((a, b) => desc ? b - a : a - b).map(String);
        return { id: `2p_2f_${desc}_${sorted.join("_")}`, items: ensureUnsorted(rng, sorted), sorted, desc };
      })[0];

      ctx.rec(2, 1, `Write the numeral for "${p2a.word}".`, String(p2a.n), "1.NS.2.a");
      ctx.rec(2, 2, `Write the number shown by the base-ten blocks (${p2c.n}).`, String(p2c.n), "1.NS.2.c");
      ctx.rec(2, 3, `Break ${p2d.n} into tens and ones value.`, `${p2d.t * 10} + ${p2d.o}`, "1.NS.2.d");
      ctx.rec(2, 4, `Compare ${p2e.a} and ${p2e.b}.`, `${p2e.a} ${p2e.sym} ${p2e.b}`, "1.NS.2.e");
      ctx.rec(2, 5, `Order ${p2f.items.join(", ")} (${p2f.desc ? "greatest to least" : "least to greatest"}).`, p2f.sorted.join(", "), "1.NS.2.f");

      const s2 = sheet(G, ctx, 2, "Represent, Compare & Order", "Numbers to 120 Mixed Practice",
        "Read, model, decompose, compare, and order numbers up to 120.",
        key => vlist([
          qcell(1, `Write the numeral for <b>"${p2a.word}"</b>:`, `<div class="qrow">Numeral: ${inp(key, p2a.n, { sm: true, size: 4 })}</div>`, true),
          qcell(2, `Write the number shown by the base-ten model:`, `<div class="qrow">${baseTenSvg(p2c.n, { scale: 0.78 })}<span>Number: ${inp(key, p2c.n, { sm: true, size: 4 })}</span></div>`, true),
          qcell(3, `Write the tens and ones values for <b>${p2d.n}</b>:`, `<div class="qrow"><b>${p2d.n}</b> = ${inp(key, p2d.t * 10, { sm: true, size: 3 })} + ${inp(key, p2d.o, { sm: true, size: 2 })}</div>`, true),
          qcell(4, `Compare the two numbers:`, `<div class="qrow big-eq">${p2e.a} ${cmp(key, p2e.sym)} ${p2e.b}</div>`, true),
          qcell(5, `Order from <b>${p2f.desc ? "greatest to least" : "least to greatest"}</b>:`, ord(key, p2f.items, p2f.sorted, p2f.desc ? "Greatest → Least" : "Least → Greatest"), true)
        ]),
        `one hundred fourteen = <b>114</b>`
      );

      // L3: 5 applied reasoning items across 1.NS.2
      const p3 = ctx.gen(5, (rng, i) => {
        const [n1, n2, n3] = pickNames(rng, 3);
        const obj = rng.pick(COUNT_OBJECTS);
        if (i === 0) {
          const min = 100, max = 110, v = rng.int(101, 109);
          return { id: `2p_3_0_${v}`, kind: "nl", min, max, v };
        }
        if (i === 1) {
          const full = rng.pick([60, 80, 100, 120]);
          const half = full / 2;
          const opts = rng.shuffle([10, half, full]).map(v => `About ${v}`);
          return { id: `2p_3_1_${full}_${n1}`, kind: "est", n1, obj, full, half, opts, idx: opts.indexOf(`About ${half}`) };
        }
        if (i === 2) {
          const t = rng.int(3, 9), o = rng.int(1, 9);
          return { id: `2p_3_2_${t}_${o}`, kind: "rid", t, o, n: t * 10 + o };
        }
        if (i === 3) {
          const t = rng.int(5, 11), o = rng.int(1, 9);
          const a = t * 10 + o;
          const b = rng.int(50, 120);
          return { id: `2p_3_3_${a}_${b}`, kind: "cmp", t, o, a, b, sym: a < b ? "<" : (a > b ? ">" : "=") };
        }
        const set = new Set();
        while (set.size < 3) set.add(rng.int(65, 120));
        const vals = [...set];
        const sorted = [...vals].sort((a, b) => b - a).map(String);
        return { id: `2p_3_4_${sorted.join("_")}_${n1}`, kind: "ord", n1, n2, n3, obj, vals, items: ensureUnsorted(rng, sorted), sorted };
      });
      p3.forEach((it, idx) => {
        if (it.kind === "nl") ctx.rec(3, idx + 1, `Plot ${it.v} on the number line.`, String(it.v), "1.NS.2.a");
        else if (it.kind === "est") ctx.rec(3, idx + 1, `Full jar holds ${it.full} ${it.obj}. Estimate half-full jar.`, `About ${it.half}`, "1.NS.2.b");
        else if (it.kind === "rid") ctx.rec(3, idx + 1, `Number with ${it.o} ones and ${it.t} tens.`, String(it.n), "1.NS.2.d");
        else if (it.kind === "cmp") ctx.rec(3, idx + 1, `Compare ${it.t} tens ${it.o} ones (${it.a}) and ${it.b}.`, `${it.a} ${it.sym} ${it.b}`, "1.NS.2.e");
        else ctx.rec(3, idx + 1, `Order ${it.vals.join(", ")} greatest to least.`, it.sorted.join(", "), "1.NS.2.f");
      });
      const s3 = sheet(G, ctx, 3, "Represent, Compare & Order", "Place Value & Ordering Challenge",
        "Solve each Grade 1 place value, estimation, comparison, and ordering challenge.",
        key => vlist(p3.map((it, idx) => {
          if (it.kind === "nl") {
            const nl = numberLineSvg({ min: it.min, max: it.max, step: 1, labelStep: 2, w: 340, h: 46, interactive: true, key, ans: [it.v], showVal: true });
            return qcell(idx + 1, `Click to plot <b>${wordNum(it.v)} (${it.v})</b> on the number line:`, nl, true);
          }
          if (it.kind === "est") {
            return qcell(idx + 1, `A full box holds <b>${it.full}</b> ${it.obj}. ${it.n1}'s box is about <b>half full</b>. Choose the best estimate:`,
              choice(key, it.opts, it.idx), true);
          }
          if (it.kind === "rid") {
            return qcell(idx + 1, `I have <b>${it.o} ones</b> and <b>${it.t} tens</b>. What two-digit number am I?`,
              `<div class="qrow">Number: ${inp(key, it.n, { sm: true, size: 3 })}</div>`, true);
          }
          if (it.kind === "cmp") {
            return qcell(idx + 1, `Compare using <, =, or >:`,
              `<div class="qrow"><b>${it.t} tens and ${it.o} ones</b> ${cmp(key, it.sym)} <span class="big-eq">${it.b}</span></div>`, true);
          }
          return qcell(idx + 1,
            `${it.n1} has <b>${it.vals[0]}</b> ${it.obj}, ${it.n2} has <b>${it.vals[1]}</b>, and ${it.n3} has <b>${it.vals[2]}</b>. Order from <b>greatest to least</b>:`,
            ord(key, it.items, it.sorted, "Greatest → Least"), true);
        })),
        `10 tens + 7 ones = <b>107</b>`
      );

      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // ================================================================ 1.NS.3.a
  // Represent equal shares with 2 or 4 sharers in context
  register({
    code: "1.NS.3.a",
    strand: "NS",
    title: "Equal Shares for 2 or 4 Sharers",
    levels: ["Name Equal Shares", "Click to Shade One Fair Share", "Fair Share Stories & Comparing"],
    build(ctx) {
      // L1: 6 fair-share stories (3 with 2 sharers, 3 with 4 sharers)
      const l1 = ctx.gen(6, (rng, i) => {
        const sharers = i % 2 === 0 ? 2 : 4;
        const food = rng.pick(SHARE_FOODS);
        const name = rng.pick(NAMES);
        const shareWord = sharers === 2 ? "one half" : "one fourth";
        return { id: `3a_1_${sharers}_${food.name}_${name}`, sharers, food, name, shareWord };
      });
      l1.forEach((it, idx) => {
        ctx.rec(1, idx + 1,
          `${it.sharers} friends share 1 ${it.food.name} equally. How many equal shares and what is 1 share called?`,
          `${it.sharers} equal shares; ${it.shareWord}`, "Fair shares");
      });
      const s1 = sheet(G, ctx, 1, "Equal Shares (2 or 4 Sharers)", "Naming Fair Shares",
        "Each whole is shared equally. Write how many equal shares there are and choose the name of 1 share.",
        key => grid(l1.map((it, idx) => {
          const svg = it.food.kind === "circle"
            ? fractionCircleSvg(1, it.sharers, { r: 26 })
            : fractionBarSvg(1, it.sharers, { w: 145, h: 24 });
          return qcell(idx + 1,
            `${it.name} and friends (<b>${it.sharers} sharers</b> total) share 1 ${it.food.name} equally.`,
            `${svg}<div class="qrow">Equal shares: ${inp(key, it.sharers, { sm: true, size: 2 })}</div>` +
            choice(key, ["one half", "one fourth"], it.sharers === 2 ? 0 : 1),
            true);
        }), 2),
        `2 equal sharers → <b>one half</b> · 4 equal sharers → <b>one fourth</b>`
      );

      // L2: 6 interactive click-to-shade fair share problems
      const l2 = ctx.gen(6, (rng, i) => {
        const sharers = i % 2 === 0 ? 2 : 4;
        const food = rng.pick(SHARE_FOODS);
        const name = rng.pick(NAMES);
        const shareWord = sharers === 2 ? "one half" : "one fourth";
        return { id: `3a_2_${sharers}_${food.name}_${name}_${i}`, sharers, food, name, shareWord };
      });
      l2.forEach((it, idx) => {
        ctx.rec(2, idx + 1,
          `${it.sharers} friends share 1 ${it.food.name} fairly. Shade ${it.name}'s 1 fair share and name it.`,
          `Shade 1 of ${it.sharers} (${it.shareWord})`, "Interactive click-to-shade");
      });
      const s2 = sheet(G, ctx, 2, "Equal Shares (2 or 4 Sharers)", "Shade One Fair Share",
        "Click to shade ONE person's fair share of each whole, then select its fraction name.",
        key => grid(l2.map((it, idx) => {
          const svg = it.food.kind === "circle"
            ? fractionCircleSvg(1, it.sharers, { r: 28, interactive: true, key })
            : fractionBarSvg(1, it.sharers, { w: 155, h: 26, interactive: true, key });
          return qcell(idx + 1,
            `<b>${it.sharers} friends</b> share 1 ${it.food.name} equally. Shade <b>${it.name}'s</b> share:`,
            `${svg}${choice(key, ["one half", "one fourth"], it.sharers === 2 ? 0 : 1)}`,
            true);
        }), 2),
        `Shade 1 of 4 equal pieces for 1 of 4 sharers → <b>one fourth</b>`
      );

      // L3: 5 reasoning stories about 2 vs 4 sharers
      const l3 = ctx.gen(5, (rng, i) => {
        const [n1, n2] = pickNames(rng, 2);
        const food = rng.pick(SHARE_FOODS);
        if (i < 2) {
          const askBigger = i === 0;
          return {
            id: `3a_3_cmp_${askBigger}_${food.name}_${n1}`,
            kind: "cmp", n1, n2, food, askBigger,
            ans: askBigger ? n1 : n2
          };
        }
        if (i < 4) {
          const sharers = i === 2 ? 4 : 2;
          const ate = sharers === 4 ? rng.pick([1, 2, 3]) : 1;
          const left = sharers - ate;
          return { id: `3a_3_left_${sharers}_${ate}_${food.name}_${n1}`, kind: "left", n1, food, sharers, ate, left };
        }
        // Shade 2 shares (two of 4 friends)
        return { id: `3a_3_two_${food.name}_${n1}_${n2}`, kind: "two", n1, n2, food };
      });
      l3.forEach((it, idx) => {
        if (it.kind === "cmp") {
          ctx.rec(3, idx + 1,
            `${it.n1} shares a ${it.food.name} with 1 friend (2 sharers). ${it.n2} shares an identical ${it.food.name} with 3 friends (4 sharers). Who gets a ${it.askBigger ? "bigger" : "smaller"} piece?`,
            it.ans, "Fewer sharers = bigger equal shares");
        } else if (it.kind === "left") {
          ctx.rec(3, idx + 1,
            `A ${it.food.name} is cut into ${it.sharers} equal shares. ${it.ate} share(s) are eaten. How many equal shares are left?`,
            String(it.left), `${it.sharers} − ${it.ate} = ${it.left}`);
        } else {
          ctx.rec(3, idx + 1,
            `4 friends share 1 ${it.food.name} equally. Shade the shares for both ${it.n1} and ${it.n2} (2 fourths).`,
            "2 fourths (shade 2 parts)", "2 of 4 equal parts");
        }
      });
      const s3 = sheet(G, ctx, 3, "Equal Shares (2 or 4 Sharers)", "Fair Share Reasoning",
        "Think carefully about fair shares with 2 or 4 sharers to solve each story.",
        key => vlist(l3.map((it, idx) => {
          if (it.kind === "cmp") {
            const sA = it.food.kind === "circle" ? fractionCircleSvg(1, 2, { r: 22 }) : fractionBarSvg(1, 2, { w: 100, h: 20 });
            const sB = it.food.kind === "circle" ? fractionCircleSvg(1, 4, { r: 22 }) : fractionBarSvg(1, 4, { w: 100, h: 20 });
            return qcell(idx + 1,
              `${it.n1} shares a ${it.food.name} equally between <b>2</b> people. ${it.n2} shares the same-size ${it.food.name} equally among <b>4</b> people. Who gets a <b>${it.askBigger ? "bigger" : "smaller"}</b> piece?`,
              `<div class="qrow"><span>${it.n1}:</span>${sA}<span>${it.n2}:</span>${sB} ${choice(key, [it.n1, it.n2], it.ans === it.n1 ? 0 : 1)}</div>`,
              true);
          }
          if (it.kind === "left") {
            const svg = it.food.kind === "circle"
              ? fractionCircleSvg(it.ate, it.sharers, { r: 23 })
              : fractionBarSvg(it.ate, it.sharers, { w: 120, h: 22 });
            return qcell(idx + 1,
              `${it.n1} cuts 1 ${it.food.name} into <b>${it.sharers}</b> equal shares. <b>${it.ate}</b> ${it.ate === 1 ? "share is" : "shares are"} shaded (eaten). How many equal shares are left?`,
              `<div class="qrow">${svg}<span>Shares left: ${inp(key, it.left, { sm: true, size: 2 })}</span></div>`,
              true);
          }
          const svg = it.food.kind === "circle"
            ? fractionCircleSvg(2, 4, { r: 25, interactive: true, key })
            : fractionBarSvg(2, 4, { w: 145, h: 24, interactive: true, key });
          return qcell(idx + 1,
            `4 friends share 1 ${it.food.name} equally. Click to shade the shares for <b>${it.n1} and ${it.n2} together</b> (2 fourths):`,
            `<div class="qrow">${svg}<span>Total shaded: ${inp(key, 2, { sm: true, size: 2 })} fourths</span></div>`,
            true);
        })),
        `Fewer sharers = bigger shares! One half is bigger than one fourth of the same whole.`
      );

      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // ================================================================ 1.NS.3.b
  // Represent and name halves and fourths using area models
  register({
    code: "1.NS.3.b",
    strand: "NS",
    title: "Halves & Fourths Area Models",
    levels: ["Name Halves & Fourths", "Click to Shade Models", "Match & Compare Area Models"],
    build(ctx) {
      const FRAC_LABELS = {
        "1/2": "one half",
        "2/2": "two halves",
        "1/4": "one fourth",
        "2/4": "two fourths",
        "3/4": "three fourths",
        "4/4": "four fourths"
      };
      const ALL_LABELS = ["one half", "one fourth", "two fourths", "three fourths", "two halves", "four fourths"];

      // L1: 6 items: static circle/bar models, choose the matching fraction word
      const l1Pool = [
        { n: 1, d: 2, shape: "circle" },
        { n: 1, d: 2, shape: "bar" },
        { n: 1, d: 4, shape: "circle" },
        { n: 1, d: 4, shape: "bar" },
        { n: 2, d: 4, shape: "bar" },
        { n: 3, d: 4, shape: "circle" },
        { n: 3, d: 4, shape: "bar" },
        { n: 2, d: 4, shape: "circle" },
        { n: 2, d: 2, shape: "circle" },
        { n: 4, d: 4, shape: "bar" }
      ];
      const l1 = ctx.gen(6, (rng, i) => {
        const pick = i < 4 ? l1Pool[i] : rng.pick(l1Pool);
        const ans = FRAC_LABELS[`${pick.n}/${pick.d}`];
        const dists = rng.shuffle(ALL_LABELS.filter(x => x !== ans)).slice(0, 2);
        const opts = rng.shuffle([ans, ...dists]);
        const col = rng.pick(["#93c5fd", "#86efac", "#fde68a", "#ddd6fe"]);
        return { id: `3b_1_${pick.n}_${pick.d}_${pick.shape}_${col}_${i}`, ...pick, ans, opts, col };
      });
      l1.forEach((it, idx) => {
        ctx.rec(1, idx + 1, `Name the shaded part of the ${it.shape} (${it.n} of ${it.d} equal parts).`,
          it.ans, `${it.n}/${it.d}`);
      });
      const s1 = sheet(G, ctx, 1, "Halves & Fourths Area Models", "Naming Shaded Parts",
        "Look at each shape. Choose the words that name the shaded part.",
        key => grid(l1.map((it, idx) => {
          const svg = it.shape === "circle"
            ? fractionCircleSvg(it.n, it.d, { r: 27, fill: it.col })
            : fractionBarSvg(it.n, it.d, { w: 155, h: 26, fill: it.col });
          return qcell(idx + 1, `What part of the whole is shaded?`,
            `${svg}${choice(key, it.opts, it.opts.indexOf(it.ans))}`, true);
        }), 2),
        `${fractionCircleSvg(1, 4, { r: 18 })} → <b>one fourth</b> · ${fractionBarSvg(1, 2, { w: 72, h: 16 })} → <b>one half</b>`
      );

      // L2: 6 interactive click-to-shade models (circles and bars)
      const l2Specs = [
        { n: 1, d: 2, shape: "circle" },
        { n: 1, d: 4, shape: "bar" },
        { n: 3, d: 4, shape: "circle" },
        { n: 2, d: 4, shape: "bar" },
        { n: 1, d: 2, shape: "bar" },
        { n: 1, d: 4, shape: "circle" },
        { n: 2, d: 2, shape: "bar" },
        { n: 4, d: 4, shape: "circle" },
        { n: 3, d: 4, shape: "bar" },
        { n: 2, d: 4, shape: "circle" }
      ];
      const l2 = ctx.gen(6, (rng, i) => {
        const sp = rng.pick(l2Specs);
        const label = FRAC_LABELS[`${sp.n}/${sp.d}`];
        return { id: `3b_2_${sp.n}_${sp.d}_${sp.shape}_${i}`, ...sp, label };
      });
      l2.forEach((it, idx) => {
        ctx.rec(2, idx + 1, `Click to shade ${it.label} of the ${it.shape}.`,
          `Shade ${it.n} of ${it.d} equal parts`, `${it.label} (${it.n}/${it.d})`);
      });
      const s2 = sheet(G, ctx, 2, "Halves & Fourths Area Models", "Click to Shade Halves & Fourths",
        "Click the equal parts of each shape to shade the fraction shown.",
        key => grid(l2.map((it, idx) => {
          const svg = it.shape === "circle"
            ? fractionCircleSvg(it.n, it.d, { r: 30, interactive: true, key })
            : fractionBarSvg(it.n, it.d, { w: 165, h: 28, interactive: true, key });
          return qcell(idx + 1, `Shade <b>${it.label}</b>:`, svg, true);
        }), 2),
        `To shade <b>three fourths</b>, click <b>3</b> of the 4 equal parts.`
      );

      // L3: 5 items: count parts & name + interactive shade + visual equivalence (2 fourths = 1 half, 4 fourths = 1 whole)
      const l3 = ctx.gen(5, (rng, i) => {
        if (i < 2) {
          const d = i === 0 ? 4 : 2;
          const n = d === 4 ? rng.pick([1, 2, 3]) : 1;
          const shape = rng.pick(["circle", "bar"]);
          const label = FRAC_LABELS[`${n}/${d}`];
          return { id: `3b_3_cnt_${n}_${d}_${shape}_${i}`, kind: "count", n, d, shape, label };
        }
        if (i < 4) {
          const isWhole = i === 3;
          const d = isWhole ? rng.pick([2, 4]) : 4;
          const n = isWhole ? d : rng.pick([2, 3]);
          const shape = rng.pick(["circle", "bar"]);
          const prompt = isWhole ? "one whole" : FRAC_LABELS[`${n}/${d}`];
          return { id: `3b_3_sh_${n}_${d}_${shape}_${isWhole}`, kind: "shade", n, d, shape, prompt };
        }
        const eqPair = rng.pick([
          { q: "How many <b>fourths</b> cover the exact same area as <b>one half</b>?", ans: 2, v1: fractionBarSvg(1, 2, { w: 120, h: 20 }), v2: fractionBarSvg(2, 4, { w: 120, h: 20 }), unit: "fourths" },
          { q: "How many <b>halves</b> make <b>one whole</b>?", ans: 2, v1: fractionCircleSvg(2, 2, { r: 22 }), v2: "", unit: "halves" },
          { q: "How many <b>fourths</b> make <b>one whole</b>?", ans: 4, v1: fractionCircleSvg(4, 4, { r: 22 }), v2: "", unit: "fourths" }
        ]);
        return { id: `3b_3_eq_${eqPair.unit}_${eqPair.ans}`, kind: "equiv", ...eqPair };
      });
      l3.forEach((it, idx) => {
        if (it.kind === "count") ctx.rec(3, idx + 1, `Write shaded parts, total equal parts, and name (${it.label}).`, `${it.n} of ${it.d}; ${it.label}`, "Area model");
        else if (it.kind === "shade") ctx.rec(3, idx + 1, `Shade ${it.prompt} on the ${it.shape} (${it.n} of ${it.d} parts).`, `Shade ${it.n} parts`, it.prompt);
        else ctx.rec(3, idx + 1, it.q.replace(/<[^>]+>/g, ""), `${it.ans} ${it.unit}`, "Fraction equivalence");
      });
      const s3 = sheet(G, ctx, 3, "Halves & Fourths Area Models", "Build & Connect Area Models",
        "Count equal parts, shade models interactively, and connect halves, fourths, and wholes.",
        key => vlist(l3.map((it, idx) => {
          if (it.kind === "count") {
            const svg = it.shape === "circle" ? fractionCircleSvg(it.n, it.d, { r: 24 }) : fractionBarSvg(it.n, it.d, { w: 135, h: 22 });
            return qcell(idx + 1, `Describe the shaded part of the model:`,
              `<div class="qrow">${svg}<span>${inp(key, it.n, { sm: true, size: 2 })} out of ${inp(key, it.d, { sm: true, size: 2 })} equal parts = ${inp(key, `${it.label}||${it.n}/${it.d}`, { disp: it.label, size: 11 })}</span></div>`,
              true);
          }
          if (it.kind === "shade") {
            const svg = it.shape === "circle"
              ? fractionCircleSvg(it.n, it.d, { r: 26, interactive: true, key })
              : fractionBarSvg(it.n, it.d, { w: 155, h: 24, interactive: true, key });
            return qcell(idx + 1, `Click to shade <b>${it.prompt}</b>:`, svg, true);
          }
          return qcell(idx + 1, it.q,
            `<div class="qrow">${it.v1} ${it.v2}<span>Answer: ${inp(key, it.ans, { sm: true, size: 2 })} ${it.unit}</span></div>`,
            true);
        })),
        `2 fourths = <b>one half</b> · 4 fourths = <b>one whole</b>`
      );

      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // ================================================================ 1.NS.3.c
  // Identify and justify equal parts vs. unequal parts (halves & fourths)
  register({
    code: "1.NS.3.c",
    strand: "NS",
    title: "Equal vs. Unequal Parts",
    levels: ["Equal or Unequal Parts?", "Spot True Halves & Fourths", "Justify Equal Shares"],
    build(ctx) {
      // L1: 6 partitioned shapes (3 equal, 3 unequal) → Equal parts vs Unequal parts
      const l1 = ctx.gen(6, (rng, i) => {
        const equal = i % 2 === 0;
        const shape = ["circle", "rect", "square"][i % 3];
        const d = rng.pick([2, 4]);
        const variant = rng.int(0, 5);
        return { id: `3c_1_${shape}_${d}_${equal}_${variant}_${i}`, shape, d, equal, variant };
      });
      l1.forEach((it, idx) => {
        ctx.rec(1, idx + 1, `${cap(it.shape)} split into ${it.d} ${it.equal ? "equal" : "unequal"} parts. Equal or unequal?`,
          it.equal ? "Equal parts" : "Unequal parts", `${it.d} parts`);
      });
      const s1 = sheet(G, ctx, 1, "Equal vs. Unequal Parts", "Sort Equal & Unequal Shapes",
        "Look closely at the size of each piece. Decide whether the shape has equal parts or unequal parts.",
        key => grid(l1.map((it, idx) => qcell(idx + 1,
          `Are these <b>${it.d} parts</b> equal or unequal?`,
          `${partShapeSvg(it.shape, it.d, it.equal, { variant: it.variant })}` +
          choice(key, ["Equal parts", "Unequal parts"], it.equal ? 0 : 1),
          true)), 2),
        `Equal parts must be the <b>exact same size</b>!`
      );

      // L2: 6 items: pick which of 3 partitioned shapes shows true halves or fourths
      const l2 = ctx.gen(6, (rng, i) => {
        const d = i % 2 === 0 ? 2 : 4;
        const shape = ["circle", "square", "rect"][i % 3];
        const vEq = rng.int(0, 5);
        const vU1 = rng.int(0, 1);
        const vU2 = 1 - vU1;
        const cards = [
          { svg: partShapeSvg(shape, d, true, { variant: vEq, small: true }), ok: true },
          { svg: partShapeSvg(shape, d, false, { variant: vU1, small: true }), ok: false },
          { svg: partShapeSvg(shape, d === 2 ? 4 : 2, false, { variant: vU2, small: true }), ok: false }
        ];
        const shuf = rng.shuffle(cards);
        const ansIdx = shuf.findIndex(c => c.ok);
        return { id: `3c_2_${shape}_${d}_${vEq}_${ansIdx}_${i}`, shape, d, shuf, ansIdx };
      });
      l2.forEach((it, idx) => {
        ctx.rec(2, idx + 1, `Choose the shape correctly split into ${it.d === 2 ? "halves (2 equal parts)" : "fourths (4 equal parts)"}.`,
          `Option ${it.ansIdx + 1}`, it.d === 2 ? "2 equal parts" : "4 equal parts");
      });
      const s2 = sheet(G, ctx, 2, "Equal vs. Unequal Parts", "Find True Halves & Fourths",
        "Click the shape that is split into true equal halves or equal fourths.",
        key => grid(l2.map((it, idx) => qcell(idx + 1,
          `Which shape shows <b>${it.d === 2 ? "halves" : "fourths"}</b>?`,
          choice(key, it.shuf.map(c => c.svg), it.ansIdx),
          true)), 2),
        `Halves = <b>2 equal parts</b> · Fourths = <b>4 equal parts</b>`
      );

      // L3: 5 justification items: evaluate a classmate's claim and pick the right mathematical reason
      const l3 = ctx.gen(5, (rng, i) => {
        const name = rng.pick(NAMES);
        const shape = rng.pick(["circle", "square", "rect"]);
        const d = i % 2 === 0 ? 4 : 2;
        const equal = i === 1 || i === 3;
        const word = d === 2 ? "halves" : "fourths";
        const variant = rng.int(0, 5);
        const reasons = equal
          ? [
              `Yes, it has ${d} parts that are all the same size.`,
              `No, the ${d} parts are different sizes.`,
              `No, ${word} must have ${d === 2 ? 4 : 2} parts.`
            ]
          : [
              `No, the ${d} parts are not the same size.`,
              `Yes, any shape with ${d} parts shows ${word}.`,
              `Yes, all ${d} parts are equal.`
            ];
        const shufR = rng.shuffle(reasons);
        const ansIdx = shufR.indexOf(reasons[0]);
        return { id: `3c_3_${name}_${shape}_${d}_${equal}_${variant}`, name, shape, d, equal, word, variant, shufR, ansIdx };
      });
      l3.forEach((it, idx) => {
        ctx.rec(3, idx + 1,
          `${it.name} says this ${it.shape} shows ${it.word}. Is ${it.name} right? Why?`,
          it.shufR[it.ansIdx], it.equal ? "Equal parts" : "Unequal parts");
      });
      const s3 = sheet(G, ctx, 3, "Equal vs. Unequal Parts", "Justify Equal Shares",
        "Read each student's claim about halves or fourths. Choose the answer that tells whether they are right and why.",
        key => vlist(l3.map((it, idx) => qcell(idx + 1,
          `${it.name} says this shape shows <b>${it.word}</b> because it has ${it.d} parts. Is ${it.name} right?`,
          `<div class="qrow">${partShapeSvg(it.shape, it.d, it.equal, { variant: it.variant, small: true })} ${choice(key, it.shufR, it.ansIdx)}</div>`,
          true))),
        `Having 4 parts is not enough for fourths — the 4 parts must be <b>equal in size</b>!`
      );

      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // ================================================================ 1.NS.3 (Parent)
  // Partition models into halves and fourths (2 or 4 equal shares)
  register({
    code: "1.NS.3",
    strand: "NS",
    title: "Halves & Fourths (Fair Shares)",
    levels: ["Halves & Fourths Basics", "Shade & Identify Shares", "Halves & Fourths Challenge"],
    parent: ["1.NS.3.a", "1.NS.3.b", "1.NS.3.c"],
    build(ctx) {
      // L1: 6 mixed items across 3.a, 3.b, 3.c
      const f1 = ctx.gen(2, (rng, i) => {
        const sharers = i === 0 ? 2 : 4;
        const food = rng.pick(SHARE_FOODS);
        const name = rng.pick(NAMES);
        return { id: `3p_1a_${sharers}_${food.name}_${name}`, sharers, food, name };
      });
      const f2 = ctx.gen(2, (rng, i) => {
        const d = i === 0 ? 2 : 4;
        const n = i === 0 ? 1 : rng.pick([1, 3]);
        const shape = i === 0 ? "circle" : "bar";
        const label = n === 1 ? (d === 2 ? "one half" : "one fourth") : "three fourths";
        return { id: `3p_1b_${n}_${d}_${shape}`, n, d, shape, label };
      });
      const f3 = ctx.gen(2, (rng, i) => {
        const equal = i === 0;
        const d = rng.pick([2, 4]);
        const shape = rng.pick(["circle", "square", "rect"]);
        return { id: `3p_1c_${shape}_${d}_${equal}`, shape, d, equal, variant: rng.int(0, 4) };
      });

      ctx.rec(1, 1, `${f1[0].sharers} friends share 1 ${f1[0].food.name}. Name 1 share.`, "one half", "1.NS.3.a");
      ctx.rec(1, 2, `${f1[1].sharers} friends share 1 ${f1[1].food.name}. Name 1 share.`, "one fourth", "1.NS.3.a");
      ctx.rec(1, 3, `Name shaded part (${f2[0].n}/${f2[0].d}).`, f2[0].label, "1.NS.3.b");
      ctx.rec(1, 4, `Name shaded part (${f2[1].n}/${f2[1].d}).`, f2[1].label, "1.NS.3.b");
      ctx.rec(1, 5, `Equal or unequal parts?`, "Equal parts", "1.NS.3.c");
      ctx.rec(1, 6, `Equal or unequal parts?`, "Unequal parts", "1.NS.3.c");

      const s1 = sheet(G, ctx, 1, "Halves & Fourths", "Fair Shares & Equal Parts Basics",
        "Answer each question about fair shares, area models, and equal parts.",
        key => grid([
          qcell(1, `2 friends share 1 ${f1[0].food.name} equally. What is 1 share?`,
            `${f1[0].food.kind === "circle" ? fractionCircleSvg(1, 2, { r: 24 }) : fractionBarSvg(1, 2, { w: 135, h: 22 })}${choice(key, ["one half", "one fourth"], 0)}`, true),
          qcell(2, `4 friends share 1 ${f1[1].food.name} equally. What is 1 share?`,
            `${f1[1].food.kind === "circle" ? fractionCircleSvg(1, 4, { r: 24 }) : fractionBarSvg(1, 4, { w: 135, h: 22 })}${choice(key, ["one half", "one fourth"], 1)}`, true),
          qcell(3, `Name the shaded part:`,
            `${fractionCircleSvg(f2[0].n, f2[0].d, { r: 25 })}${choice(key, ["one half", "one fourth", "three fourths"], ["one half", "one fourth", "three fourths"].indexOf(f2[0].label))}`, true),
          qcell(4, `Name the shaded part:`,
            `${fractionBarSvg(f2[1].n, f2[1].d, { w: 145, h: 24 })}${choice(key, ["one half", "one fourth", "three fourths"], ["one half", "one fourth", "three fourths"].indexOf(f2[1].label))}`, true),
          qcell(5, `Are the parts equal or unequal?`,
            `${partShapeSvg(f3[0].shape, f3[0].d, true, { variant: f3[0].variant })}${choice(key, ["Equal parts", "Unequal parts"], 0)}`, true),
          qcell(6, `Are the parts equal or unequal?`,
            `${partShapeSvg(f3[1].shape, f3[1].d, false, { variant: f3[1].variant })}${choice(key, ["Equal parts", "Unequal parts"], 1)}`, true)
        ], 2),
        `Halves = 2 equal parts · Fourths = 4 equal parts`
      );

      // L2: 6 mixed items with interactive click-to-shade circles & bars
      const g2 = ctx.gen(6, (rng, i) => {
        if (i === 0) return { id: `3p_2_sh1_${rng.int(1, 99)}`, kind: "sh", shape: "circle", n: 1, d: 2, label: "one half" };
        if (i === 1) return { id: `3p_2_sh2_${rng.int(1, 99)}`, kind: "sh", shape: "bar", n: 1, d: 4, label: "one fourth" };
        if (i === 2) {
          const n = rng.pick([2, 3]);
          return { id: `3p_2_sh3_${n}`, kind: "sh", shape: "circle", n, d: 4, label: n === 2 ? "two fourths" : "three fourths" };
        }
        if (i === 3) {
          const sharers = rng.pick([2, 4]);
          const food = rng.pick(SHARE_FOODS);
          const name = rng.pick(NAMES);
          return { id: `3p_2_fair_${sharers}_${food.name}_${name}`, kind: "fair", sharers, food, name };
        }
        const d = i === 4 ? 2 : 4;
        const shape = rng.pick(["circle", "square", "rect"]);
        const cards = rng.shuffle([
          { svg: partShapeSvg(shape, d, true, { variant: rng.int(0, 4), small: true }), ok: true },
          { svg: partShapeSvg(shape, d, false, { variant: 0, small: true }), ok: false },
          { svg: partShapeSvg(shape, d, false, { variant: 1, small: true }), ok: false }
        ]);
        return { id: `3p_2_eq_${shape}_${d}_${cards.findIndex(c => c.ok)}`, kind: "pick", d, cards, ansIdx: cards.findIndex(c => c.ok) };
      });
      g2.forEach((it, idx) => {
        if (it.kind === "sh") ctx.rec(2, idx + 1, `Shade ${it.label} of the ${it.shape}.`, `Shade ${it.n} of ${it.d}`, "1.NS.3.b");
        else if (it.kind === "fair") ctx.rec(2, idx + 1, `${it.sharers} friends share 1 ${it.food.name}. Shade 1 share.`, `Shade 1 of ${it.sharers}`, "1.NS.3.a");
        else ctx.rec(2, idx + 1, `Choose the shape split into equal ${it.d === 2 ? "halves" : "fourths"}.`, `Option ${it.ansIdx + 1}`, "1.NS.3.c");
      });
      const s2 = sheet(G, ctx, 2, "Halves & Fourths", "Shade & Identify Equal Shares",
        "Click to shade halves and fourths, and choose the shapes with equal parts.",
        key => grid(g2.map((it, idx) => {
          if (it.kind === "sh") {
            const svg = it.shape === "circle"
              ? fractionCircleSvg(it.n, it.d, { r: 28, interactive: true, key })
              : fractionBarSvg(it.n, it.d, { w: 155, h: 26, interactive: true, key });
            return qcell(idx + 1, `Click to shade <b>${it.label}</b>:`, svg, true);
          }
          if (it.kind === "fair") {
            const svg = it.food.kind === "circle"
              ? fractionCircleSvg(1, it.sharers, { r: 27, interactive: true, key })
              : fractionBarSvg(1, it.sharers, { w: 150, h: 25, interactive: true, key });
            return qcell(idx + 1, `<b>${it.sharers} friends</b> share 1 ${it.food.name}. Shade ${it.name}'s share:`, svg, true);
          }
          return qcell(idx + 1, `Which shape shows equal <b>${it.d === 2 ? "halves" : "fourths"}</b>?`,
            choice(key, it.cards.map(c => c.svg), it.ansIdx), true);
        }), 2),
        `Click parts to shade! Always check that all parts are equal in size.`
      );

      // L3: 5 rich problem-solving items across 1.NS.3
      const g3 = ctx.gen(5, (rng, i) => {
        const [n1, n2] = pickNames(rng, 2);
        const food = rng.pick(SHARE_FOODS);
        if (i === 0) {
          return { id: `3p_3_0_${n1}_${food.name}`, kind: "cmp", n1, n2, food };
        }
        if (i === 1) {
          const n = rng.pick([2, 3]);
          return { id: `3p_3_1_${n}`, kind: "shbar", n, d: 4, label: n === 2 ? "two fourths" : "three fourths" };
        }
        if (i === 2) {
          const d = rng.pick([2, 4]);
          return { id: `3p_3_2_${d}`, kind: "shcirc", n: d, d, label: d === 2 ? "two halves (one whole)" : "four fourths (one whole)" };
        }
        if (i === 3) {
          const shape = rng.pick(["circle", "square", "rect"]);
          const d = rng.pick([2, 4]);
          const word = d === 2 ? "halves" : "fourths";
          const opts = rng.shuffle([
            `No, the ${d} parts are not equal in size.`,
            `Yes, it has ${d} parts so it shows ${word}.`,
            `Yes, all ${d} parts are equal.`
          ]);
          return { id: `3p_3_3_${n1}_${shape}_${d}`, kind: "just", n1, shape, d, word, opts, ansIdx: opts.indexOf(`No, the ${d} parts are not equal in size.`) };
        }
        const n = rng.pick([1, 3]);
        return { id: `3p_3_4_${n}_${food.name}`, kind: "left", n1, food, n, left: 4 - n };
      });
      g3.forEach((it, idx) => {
        if (it.kind === "cmp") ctx.rec(3, idx + 1, `${it.n1} shares a ${it.food.name} with 1 friend (halves); ${it.n2} shares an identical one with 3 friends (fourths). Who gets a bigger share?`, it.n1, "1.NS.3.a");
        else if (it.kind === "shbar") ctx.rec(3, idx + 1, `Shade ${it.label} of the bar.`, `Shade ${it.n} of 4`, "1.NS.3.b");
        else if (it.kind === "shcirc") ctx.rec(3, idx + 1, `Shade ${it.label} of the circle.`, `Shade ${it.n} of ${it.d}`, "1.NS.3.b");
        else if (it.kind === "just") ctx.rec(3, idx + 1, `${it.n1} claims an unevenly split ${it.shape} shows ${it.word}. Explain why not.`, it.opts[it.ansIdx], "1.NS.3.c");
        else ctx.rec(3, idx + 1, `A ${it.food.name} has 4 equal shares and ${it.n} is/are eaten. How many fourths are left?`, `${it.left} fourths`, "1.NS.3.a/b");
      });
      const s3 = sheet(G, ctx, 3, "Halves & Fourths", "Halves & Fourths Challenge",
        "Solve each fair-share, interactive shading, and equal-parts reasoning problem.",
        key => vlist(g3.map((it, idx) => {
          if (it.kind === "cmp") {
            return qcell(idx + 1,
              `${it.n1} shares a ${it.food.name} fairly with 1 friend (<b>2 sharers</b>). ${it.n2} shares the same-size ${it.food.name} fairly with 3 friends (<b>4 sharers</b>). Who gets a <b>bigger</b> piece?`,
              `<div class="qrow">${fractionCircleSvg(1, 2, { r: 20 })} vs ${fractionCircleSvg(1, 4, { r: 20 })} ${choice(key, [it.n1, it.n2], 0)}</div>`,
              true);
          }
          if (it.kind === "shbar") {
            return qcell(idx + 1, `Click to shade <b>${it.label}</b> of the bar:`,
              fractionBarSvg(it.n, it.d, { w: 180, h: 26, interactive: true, key }), true);
          }
          if (it.kind === "shcirc") {
            return qcell(idx + 1, `Click to shade <b>${it.label}</b> of the circle:`,
              fractionCircleSvg(it.n, it.d, { r: 26, interactive: true, key }), true);
          }
          if (it.kind === "just") {
            return qcell(idx + 1,
              `${it.n1} says this ${it.shape} shows <b>${it.word}</b> because it has ${it.d} parts. Is ${it.n1} right?`,
              `<div class="qrow">${partShapeSvg(it.shape, it.d, false, { variant: 0, small: true })} ${choice(key, it.opts, it.ansIdx)}</div>`,
              true);
          }
          return qcell(idx + 1,
            `${it.n1} cuts a ${it.food.name} into <b>4 equal fourths</b> and eats <b>${it.n}</b> ${it.n === 1 ? "fourth" : "fourths"} (shaded). How many fourths are left?`,
            `<div class="qrow">${fractionBarSvg(it.n, 4, { w: 140, h: 22 })}<span>Left: ${inp(key, it.left, { sm: true, size: 2 })} fourths</span></div>`,
            true);
        })),
        `Equal shares must always be the same size!`
      );

      return { 1: s1, 2: s2, 3: s3 };
    }
  });
})();
