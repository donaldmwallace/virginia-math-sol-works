/* Grade 4 Virginia 2023 Math SOL — Probability & Statistics (4.PS) and Patterns, Functions & Algebra (4.PFA)
 * Covers all 16 SOL codes:
 *   PS  (11): 4.PS.1, 4.PS.1.a, 4.PS.1.b, 4.PS.1.c, 4.PS.1.d,
 *             4.PS.2, 4.PS.2.a, 4.PS.2.b, 4.PS.2.c, 4.PS.2.d, 4.PS.2.e
 *   PFA  (5): 4.PFA.1, 4.PFA.1.a, 4.PFA.1.b, 4.PFA.1.c, 4.PFA.1.d
 */
(() => {
  "use strict";

  const G = 4;
  const S = (ctx, lvl, title, sub, dirs, bodyf, exHtml) => sheet(G, ctx, lvl, title, sub, dirs, bodyf, exHtml);

  // =========================================================================
  // Shared Utilities: Probability, Matching, Ordering, Rules, Time Series
  // =========================================================================

  const LIKELIHOODS = ["Impossible", "Unlikely", "Equally likely", "Likely", "Certain"];

  function likelihoodWord(fav, tot) {
    if (fav <= 0) return "Impossible";
    if (fav >= tot) return "Certain";
    if (fav * 2 === tot) return "Equally likely";
    if (fav * 2 < tot) return "Unlikely";
    return "Likely";
  }

  function likelihoodIdx(fav, tot) {
    return LIKELIHOODS.indexOf(likelihoodWord(fav, tot));
  }

  function probInfo(fav, tot) {
    if (fav === 0) {
      return {
        fav, tot,
        accept: `0 || 0/${tot}`,
        disp: `0 <span class="small">(or ${frac(0, tot)})</span>`,
        shortDisp: `0/${tot} (= 0)`,
        plain: `0 (or 0/${tot})`,
        val: 0
      };
    }
    if (fav === tot) {
      return {
        fav, tot,
        accept: `1 || ${tot}/${tot}`,
        disp: `1 <span class="small">(or ${frac(tot, tot)})</span>`,
        shortDisp: `${tot}/${tot} (= 1)`,
        plain: `1 (or ${tot}/${tot})`,
        val: 1
      };
    }
    const q = new Q(fav, tot);
    const same = (q.n === fav && q.d === tot);
    return {
      fav, tot,
      accept: same ? `${fav}/${tot}` : `${fav}/${tot} || ${q.n}/${q.d}`,
      disp: same ? frac(fav, tot) : `${frac(fav, tot)} <span class="small">(= ${frac(q.n, q.d)})</span>`,
      shortDisp: same ? `${fav}/${tot}` : `${fav}/${tot} (= ${q.n}/${q.d})`,
      plain: same ? `${fav}/${tot}` : `${fav}/${tot} (or ${q.n}/${q.d})`,
      val: fav / tot
    };
  }

  function shuffleNonIdentity(rng, arr) {
    const a = rng.shuffle(arr);
    if (a.length >= 2 && a.every((v, i) => v === arr[i])) {
      [a[0], a[1]] = [a[1], a[0]];
    }
    return a;
  }

  function buildMatch(rng, pairs) {
    const n = pairs.length;
    const idxs = range(0, n - 1);
    const order = shuffleNonIdentity(rng, idxs);
    const leftHtml = pairs.map(p => p.l);
    const rightHtml = order.map(idx => pairs[idx].r);
    const perm = idxs.map(lIdx => order.indexOf(lIdx));
    const plainAns = perm.map((rIdx, lIdx) => `${lIdx + 1}→${"ABCDEFGH"[rIdx]}`).join(", ");
    return { leftHtml, rightHtml, perm, plainAns };
  }

  function ruleObj(op, k) {
    if (op === "+") {
      return {
        op, k,
        sym: `+ ${k}`,
        desc: `Add ${k}`,
        disp: `+ ${k} (Add ${k})`,
        shortDisp: `+ ${k}`,
        accept: `+ ${k} || +${k} || add ${k} || plus ${k}`,
        apply: x => x + k,
        inv: y => y - k
      };
    }
    if (op === "-") {
      return {
        op, k,
        sym: `− ${k}`,
        desc: `Subtract ${k}`,
        disp: `− ${k} (Subtract ${k})`,
        shortDisp: `− ${k}`,
        accept: `- ${k} || -${k} || subtract ${k} || minus ${k} || take away ${k}`,
        apply: x => x - k,
        inv: y => y + k
      };
    }
    return {
      op: "*", k,
      sym: `× ${k}`,
      desc: `Multiply by ${k}`,
      disp: `× ${k} (Multiply by ${k})`,
      shortDisp: `× ${k}`,
      accept: `x ${k} || x${k} || * ${k} || *${k} || multiply by ${k} || times ${k}`,
      apply: x => x * k,
      inv: y => Math.round(y / k)
    };
  }

  // =========================================================================
  // Local SVG & HTML Helpers (Crisp, Print-Safe, Grayscale-Friendly)
  // =========================================================================

  const COLORS = {
    Red:    { code: "R", fill: "#fecaca", stroke: "#b91c1c", text: "#7f1d1d" },
    Blue:   { code: "B", fill: "#bfdbfe", stroke: "#1d4ed8", text: "#1e3a8a" },
    Green:  { code: "G", fill: "#bbf7d0", stroke: "#15803d", text: "#14532d" },
    Yellow: { code: "Y", fill: "#fde68a", stroke: "#b45309", text: "#78350f" },
    Purple: { code: "P", fill: "#e9d5ff", stroke: "#7e22ce", text: "#581c87" },
    Orange: { code: "O", fill: "#fed7aa", stroke: "#c2410c", text: "#7c2d12" }
  };
  const COLOR_LIST = Object.keys(COLORS);

  function coloredSpinnerSvg(colorNames, r = 38) {
    const cx = r + 4, cy = r + 4, sz = 2 * r + 8;
    const n = colorNames.length;
    const parts = [];
    for (let i = 0; i < n; i++) {
      const a0 = -Math.PI / 2 + (2 * Math.PI * i) / n;
      const a1 = -Math.PI / 2 + (2 * Math.PI * (i + 1)) / n;
      const mid = (a0 + a1) / 2;
      const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
      const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
      const col = COLORS[colorNames[i]] || COLORS.Blue;
      parts.push(`<path d="M${cx} ${cy} L${x0.toFixed(1)} ${y0.toFixed(1)} A${r} ${r} 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)} Z" fill="${col.fill}" stroke="${INK}" stroke-width="1.2"/>`);
      const fs = n >= 10 ? 8.5 : 10;
      parts.push(`<text x="${(cx + r * 0.65 * Math.cos(mid)).toFixed(1)}" y="${(cy + r * 0.65 * Math.sin(mid) + 3.2).toFixed(1)}" text-anchor="middle" font-size="${fs}" font-weight="700" fill="${col.text}">${col.code}</text>`);
    }
    parts.push(`<line x1="${cx}" y1="${cy}" x2="${(cx + r * 0.44).toFixed(1)}" y2="${(cy - r * 0.34).toFixed(1)}" stroke="${INK}" stroke-width="2.1" stroke-linecap="round"/>`);
    parts.push(`<circle cx="${cx}" cy="${cy}" r="3" fill="${INK}"/>`);
    return `<span class="svgwrap"><svg width="${sz}" height="${sz}" viewBox="0 0 ${sz} ${sz}" xmlns="http://www.w3.org/2000/svg" font-family="AH,Arial">${parts.join("")}</svg></span>`;
  }

  function bagSvg(colorNames, opts = {}) {
    const n = colorNames.length;
    const cols = opts.cols || (n <= 8 ? 4 : n <= 12 ? 6 : n <= 18 ? 6 : 8);
    const rows = Math.ceil(n / cols);
    const mr = opts.mr || (n <= 12 ? 9.5 : 8);
    const dx = mr * 2 + 4, dy = mr * 2 + 4;
    const innerW = cols * dx + 12;
    const innerH = rows * dy + 10;
    const W = Math.max(108, innerW + 16), H = innerH + 24;
    const parts = [];
    // Drawstring pouch neck & body
    const bx = (W - innerW) / 2, by = 18;
    parts.push(`<path d="M${(W / 2 - 22).toFixed(1)} 4 L${(W / 2 + 22).toFixed(1)} 4 L${(W / 2 + 16).toFixed(1)} 16 L${(W / 2 - 16).toFixed(1)} 16 Z" fill="#f1f5f9" stroke="${INK}" stroke-width="1.2"/>`);
    parts.push(`<rect x="${bx.toFixed(1)}" y="${by}" width="${innerW.toFixed(1)}" height="${innerH.toFixed(1)}" rx="10" fill="#f8fafc" stroke="${INK}" stroke-width="1.4"/>`);
    parts.push(`<line x1="${(W / 2 - 17).toFixed(1)}" y1="14" x2="${(W / 2 + 17).toFixed(1)}" y2="14" stroke="#64748b" stroke-width="1.4"/>`);
    colorNames.forEach((cn, i) => {
      const r = Math.floor(i / cols), c = i % cols;
      const cx = bx + 6 + mr + 2 + c * dx;
      const cy = by + 5 + mr + 2 + r * dy;
      const col = COLORS[cn] || COLORS.Blue;
      parts.push(`<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${mr}" fill="${col.fill}" stroke="${col.stroke}" stroke-width="1.1"/>`);
      parts.push(`<text x="${cx.toFixed(1)}" y="${(cy + 3.2).toFixed(1)}" text-anchor="middle" font-size="${mr >= 9 ? 9 : 7.8}" font-weight="700" fill="${col.text}">${col.code}</text>`);
    });
    return `<span class="svgwrap"><svg width="${W.toFixed(0)}" height="${H.toFixed(0)}" viewBox="0 0 ${W.toFixed(0)} ${H.toFixed(0)}" xmlns="http://www.w3.org/2000/svg" font-family="AH,Arial">${parts.join("")}</svg></span>`;
  }

  function cardsSvg(labels, opts = {}) {
    const n = labels.length;
    const perRow = opts.perRow || (n <= 8 ? n : Math.ceil(n / 2));
    const rows = Math.ceil(n / perRow);
    const cw = opts.cw || (perRow > 8 ? 22 : 25);
    const ch = opts.ch || (perRow > 8 ? 26 : 30);
    const gap = 4;
    const W = perRow * (cw + gap) + 4;
    const H = rows * (ch + gap) + 4;
    const parts = [];
    labels.forEach((lab, i) => {
      const r = Math.floor(i / perRow), c = i % perRow;
      const x = 4 + c * (cw + gap), y = 4 + r * (ch + gap);
      parts.push(`<rect x="${x}" y="${y}" width="${cw}" height="${ch}" rx="3.5" fill="#fff" stroke="#1d4ed8" stroke-width="1.2"/>`);
      parts.push(`<text x="${(x + cw / 2).toFixed(1)}" y="${(y + ch / 2 + 4).toFixed(1)}" text-anchor="middle" font-size="${cw < 24 ? 9.5 : 10.5}" font-weight="700" fill="${INK}">${lab}</text>`);
    });
    return `<span class="svgwrap"><svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="AH,Arial">${parts.join("")}</svg></span>`;
  }

  function probLineSvg(opts = {}) {
    const w = opts.w || 420, h = 58;
    const L = 34, R = w - 34, y = 26;
    const sx = v => L + (R - L) * v;
    const parts = [
      `<line x1="${L}" y1="${y}" x2="${R}" y2="${y}" stroke="${INK}" stroke-width="2"/>`,
      `<circle cx="${sx(0)}" cy="${y}" r="4" fill="${INK}"/>`,
      `<circle cx="${sx(0.5)}" cy="${y}" r="4" fill="${INK}"/>`,
      `<circle cx="${sx(1)}" cy="${y}" r="4" fill="${INK}"/>`,
      `<text x="${sx(0)}" y="${y - 9}" text-anchor="middle" font-size="10.5" font-weight="700" fill="${INK}">0</text>`,
      `<text x="${sx(0.5)}" y="${y - 9}" text-anchor="middle" font-size="10.5" font-weight="700" fill="${INK}">1/2</text>`,
      `<text x="${sx(1)}" y="${y - 9}" text-anchor="middle" font-size="10.5" font-weight="700" fill="${INK}">1</text>`,
      `<text x="${sx(0)}" y="${y + 18}" text-anchor="middle" font-size="9.5" font-weight="700" fill="#b91c1c">Impossible</text>`,
      `<text x="${sx(0.25)}" y="${y + 18}" text-anchor="middle" font-size="9.5" fill="#475569">Unlikely</text>`,
      `<text x="${sx(0.5)}" y="${y + 18}" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1d4ed8">Equally likely</text>`,
      `<text x="${sx(0.75)}" y="${y + 18}" text-anchor="middle" font-size="9.5" fill="#475569">Likely</text>`,
      `<text x="${sx(1)}" y="${y + 18}" text-anchor="middle" font-size="9.5" font-weight="700" fill="#15803d">Certain</text>`
    ];
    for (const m of (opts.marks || [])) {
      const x = sx(m.v);
      parts.push(`<circle cx="${x.toFixed(1)}" cy="${y}" r="5" fill="${m.color || KEYC}" stroke="#fff" stroke-width="1.2"/>`);
      if (m.label) parts.push(`<text x="${x.toFixed(1)}" y="${y - 11}" text-anchor="middle" font-size="10" font-weight="700" fill="${m.color || KEYC}">${m.label}</text>`);
    }
    return `<span class="svgwrap"><svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" font-family="AH,Arial">${parts.join("")}</svg></span>`;
  }

  function lineGraphMissingSvg({ title = "", labels = [], vals = [], maxVal = 50, step = 10, missingIdx = -1, key = false, w = 270, h = 136 }) {
    const L = 34, Rr = w - 14, T = 20, B = h - 22;
    const plotW = Rr - L, plotH = B - T;
    const parts = [];
    if (title) parts.push(`<text x="${w / 2}" y="12" text-anchor="middle" font-size="10.5" font-weight="700" fill="${INK}">${title}</text>`);
    for (let v = 0; v <= maxVal; v += step) {
      const y = B - (v / maxVal) * plotH;
      parts.push(`<line x1="${L}" y1="${y.toFixed(1)}" x2="${Rr}" y2="${y.toFixed(1)}" stroke="${v === 0 ? INK : "#cbd5e1"}" stroke-width="${v === 0 ? 1.4 : 0.8}"/>`);
      parts.push(`<text x="${L - 5}" y="${(y + 3.2).toFixed(1)}" text-anchor="end" font-size="9" fill="${INK}">${v}</text>`);
    }
    parts.push(`<line x1="${L}" y1="${T}" x2="${L}" y2="${B}" stroke="${INK}" stroke-width="1.4"/>`);
    const pts = labels.map((lab, i) => {
      const x = L + (labels.length > 1 ? (i / (labels.length - 1)) * (plotW - 16) + 8 : plotW / 2);
      const y = B - (vals[i] / maxVal) * plotH;
      parts.push(`<text x="${x.toFixed(1)}" y="${B + 13}" text-anchor="middle" font-size="8.8" fill="${INK}">${lab}</text>`);
      return [x, y];
    });
    for (let i = 0; i < pts.length - 1; i++) {
      const involvesMissing = (i === missingIdx || i + 1 === missingIdx);
      if (involvesMissing && !key) continue;
      const col = involvesMissing ? KEYC : "#1d4ed8";
      const dash = involvesMissing ? ` stroke-dasharray="4,2"` : "";
      parts.push(`<line x1="${pts[i][0].toFixed(1)}" y1="${pts[i][1].toFixed(1)}" x2="${pts[i + 1][0].toFixed(1)}" y2="${pts[i + 1][1].toFixed(1)}" stroke="${col}" stroke-width="2"${dash}/>`);
    }
    pts.forEach((p, i) => {
      if (i === missingIdx) {
        if (key) {
          parts.push(`<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="4.5" fill="${KEYC}" stroke="#fff" stroke-width="1.1"/>`);
          parts.push(`<text x="${p[0].toFixed(1)}" y="${(p[1] - 7).toFixed(1)}" text-anchor="middle" font-size="9.5" font-weight="700" fill="${KEYC}">${vals[i]}</text>`);
        } else {
          parts.push(`<line x1="${p[0].toFixed(1)}" y1="${T}" x2="${p[0].toFixed(1)}" y2="${B}" stroke="#b91c1c" stroke-width="1" stroke-dasharray="3,2"/>`);
          parts.push(`<text x="${p[0].toFixed(1)}" y="${(T + plotH / 2).toFixed(1)}" text-anchor="middle" font-size="13" font-weight="700" fill="#b91c1c">?</text>`);
        }
      } else {
        parts.push(`<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="3.6" fill="#1d4ed8" stroke="#fff" stroke-width="1"/>`);
      }
    });
    return `<span class="svgwrap"><svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" font-family="AH,Arial">${parts.join("")}</svg></span>`;
  }

  function ioTableHtml(inLbl, outLbl, rows, key, opts = {}) {
    if (opts.horiz) {
      const top = rows.map(r => `<td>${r.inBlank ? inp(key, r.inAns, { sm: true, size: 4, disp: r.inDisp }) : r.inVal}</td>`).join("");
      const bot = rows.map(r => `<td>${r.outBlank ? inp(key, r.outAns, { sm: true, size: 4, disp: r.outDisp }) : r.outVal}</td>`).join("");
      return `<table class="dtab"><tr><th>${inLbl}</th>${top}</tr><tr><th>${outLbl}</th>${bot}</tr></table>`;
    }
    const body = rows.map(r => `<tr><td>${r.inBlank ? inp(key, r.inAns, { sm: true, size: 4, disp: r.inDisp }) : r.inVal}</td><td>${r.outBlank ? inp(key, r.outAns, { sm: true, size: 4, disp: r.outDisp }) : r.outVal}</td></tr>`).join("");
    return `<table class="dtab"><tr><th>${inLbl}</th><th>${outLbl}</th></tr>${body}</table>`;
  }

  function funcMachineSvg(inVal, ruleTxt, outVal) {
    const W = 216, H = 56;
    const parts = [
      `<rect x="4" y="14" width="46" height="28" rx="5" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.3"/>`,
      `<text x="27" y="32" text-anchor="middle" font-size="11.5" font-weight="700" fill="${INK}">${inVal}</text>`,
      `<line x1="50" y1="28" x2="68" y2="28" stroke="${INK}" stroke-width="1.6"/>`,
      `<polygon points="68,24 75,28 68,32" fill="${INK}"/>`,
      `<rect x="75" y="8" width="66" height="40" rx="7" fill="#fef3c7" stroke="#b45309" stroke-width="1.5"/>`,
      `<text x="108" y="22" text-anchor="middle" font-size="8.5" font-weight="700" fill="#78350f">RULE</text>`,
      `<text x="108" y="38" text-anchor="middle" font-size="11.5" font-weight="700" fill="${INK}">${ruleTxt}</text>`,
      `<line x1="141" y1="28" x2="159" y2="28" stroke="${INK}" stroke-width="1.6"/>`,
      `<polygon points="159,24 166,28 159,32" fill="${INK}"/>`,
      `<rect x="166" y="14" width="46" height="28" rx="5" fill="#dcfce7" stroke="#15803d" stroke-width="1.3"/>`,
      `<text x="189" y="32" text-anchor="middle" font-size="11.5" font-weight="700" fill="${INK}">${outVal}</text>`
    ];
    return `<span class="svgwrap"><svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="AH,Arial">${parts.join("")}</svg></span>`;
  }

  function dotPatternSvg(counts, opts = {}) {
    const shape = opts.shape || "circle";
    const colsPerFig = opts.cols || 4;
    const sz = 9.5, pad = 10;
    let x = 6;
    const maxRows = Math.max(...counts.map(c => Math.ceil(c / colsPerFig)));
    const figH = maxRows * (sz + 2) + 6;
    const H = figH + 22;
    const parts = [];
    counts.forEach((cnt, idx) => {
      const cUsed = Math.min(cnt, colsPerFig);
      const rUsed = Math.ceil(cnt / colsPerFig);
      const fw = Math.max(32, cUsed * (sz + 2) + 8);
      parts.push(`<rect x="${x}" y="2" width="${fw}" height="${figH}" rx="4" fill="#f8fafc" stroke="#94a3b8" stroke-width="1"/>`);
      for (let k = 0; k < cnt; k++) {
        const rr = Math.floor(k / colsPerFig), cc = k % colsPerFig;
        const bx = x + 4 + cc * (sz + 2);
        const by = 2 + figH - 4 - (rr + 1) * (sz + 2) + 2;
        if (shape === "square") {
          parts.push(`<rect x="${bx}" y="${by}" width="${sz}" height="${sz}" rx="1.5" fill="#93c5fd" stroke="#1d4ed8" stroke-width="0.9"/>`);
        } else {
          parts.push(`<circle cx="${(bx + sz / 2).toFixed(1)}" cy="${(by + sz / 2).toFixed(1)}" r="${(sz * 0.42).toFixed(1)}" fill="#2563eb"/>`);
        }
      }
      parts.push(`<text x="${(x + fw / 2).toFixed(1)}" y="${figH + 15}" text-anchor="middle" font-size="9" font-weight="700" fill="${INK}">Fig. ${idx + 1} (${cnt})</text>`);
      x += fw + pad;
    });
    const W = Math.max(120, x - pad + 6);
    return `<span class="svgwrap"><svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="AH,Arial">${parts.join("")}</svg></span>`;
  }

  // =========================================================================
  // Rich Parametric Time-Series Generator for 4.PS.1*
  // =========================================================================

  const TS_SCENARIOS = [
    { title: "Plant Height (cm)", xAxis: "Week", yAxis: "Height (cm)", unit: "cm", steps: [2, 5], labels: ["Wk 1","Wk 2","Wk 3","Wk 4","Wk 5","Wk 6","Wk 7","Wk 8","Wk 9","Wk 10"], multRange: [1, 8] },
    { title: "Daily High Temp (°F)", xAxis: "Day", yAxis: "Temp (°F)", unit: "°F", steps: [5, 10], labels: ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"], multRange: [4, 9] },
    { title: "Books Read Each Month", xAxis: "Month", yAxis: "Books", unit: "books", steps: [2, 5, 10], labels: ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct"], multRange: [1, 8] },
    { title: "Lemonade Cups Sold", xAxis: "Day", yAxis: "Cups Sold", unit: "cups", steps: [5, 10], labels: ["Day 1","Day 2","Day 3","Day 4","Day 5","Day 6","Day 7","Day 8"], multRange: [1, 8] },
    { title: "Library Visitors", xAxis: "Hour", yAxis: "Visitors", unit: "visitors", steps: [10, 20], labels: ["9 AM","10 AM","11 AM","12 PM","1 PM","2 PM","3 PM","4 PM"], multRange: [1, 8] },
    { title: "Weekly Miles Biked", xAxis: "Week", yAxis: "Miles", unit: "miles", steps: [2, 5], labels: ["Wk 1","Wk 2","Wk 3","Wk 4","Wk 5","Wk 6","Wk 7","Wk 8"], multRange: [1, 8] },
    { title: "Monthly Rainfall (cm)", xAxis: "Month", yAxis: "Rainfall (cm)", unit: "cm", steps: [2, 5], labels: ["Mar","Apr","May","Jun","Jul","Aug","Sep","Oct"], multRange: [1, 7] },
    { title: "Recycling Collected (lb)", xAxis: "Week", yAxis: "Pounds", unit: "lb", steps: [5, 10], labels: ["Wk 1","Wk 2","Wk 3","Wk 4","Wk 5","Wk 6","Wk 7","Wk 8"], multRange: [1, 8] },
    { title: "Museum Tickets Sold", xAxis: "Day", yAxis: "Tickets", unit: "tickets", steps: [10, 25], labels: ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"], multRange: [1, 7] },
    { title: "Puppy Weight (lb)", xAxis: "Month", yAxis: "Weight (lb)", unit: "lb", steps: [2, 5], labels: ["Mo 1","Mo 2","Mo 3","Mo 4","Mo 5","Mo 6","Mo 7","Mo 8"], multRange: [1, 8] },
    { title: "Minutes Practiced", xAxis: "Day", yAxis: "Minutes", unit: "min", steps: [5, 10], labels: ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"], multRange: [2, 8] },
    { title: "Garden Tomatoes Picked", xAxis: "Week", yAxis: "Tomatoes", unit: "tomatoes", steps: [2, 5, 10], labels: ["Wk 1","Wk 2","Wk 3","Wk 4","Wk 5","Wk 6","Wk 7","Wk 8"], multRange: [1, 8] }
  ];

  function makeTimeSeries(rng, opts = {}) {
    const sc = rng.pick(TS_SCENARIOS);
    const n = Math.min(sc.labels.length, opts.n || rng.int(5, 6));
    const labels = sc.labels.slice(0, n);
    const step = opts.step || rng.pick(sc.steps);
    const [mMin, mMax] = sc.multRange;
    const trend = opts.trend || "any";

    for (let attempt = 0; attempt < 100; attempt++) {
      let mults = [];
      if (trend === "inc") {
        let cur = rng.int(mMin, Math.min(mMin + 2, mMax - 3));
        mults.push(cur);
        for (let i = 1; i < n; i++) {
          const jump = rng.pick([0, 1, 1, 2]);
          cur = Math.min(mMax, cur + jump);
          mults.push(cur);
        }
        if (mults[n - 1] - mults[0] < 3) continue;
      } else if (trend === "dec") {
        let cur = rng.int(Math.max(mMax - 1, mMin + 4), mMax);
        mults.push(cur);
        for (let i = 1; i < n; i++) {
          const drop = rng.pick([0, 1, 1, 2]);
          cur = Math.max(mMin, cur - drop);
          mults.push(cur);
        }
        if (mults[0] - mults[n - 1] < 3) continue;
      } else if (trend === "peak") {
        const pk = rng.int(2, n - 2);
        let cur = rng.int(mMin, mMin + 2);
        for (let i = 0; i < n; i++) {
          mults.push(cur);
          if (i < pk) cur = Math.min(mMax, cur + rng.int(1, 2));
          else cur = Math.max(mMin, cur - rng.int(1, 2));
        }
      } else {
        for (let i = 0; i < n; i++) mults.push(rng.int(mMin, mMax));
      }

      const vals = mults.map(m => m * step);
      const maxV = Math.max(...vals), minV = Math.min(...vals);
      if (maxV === minV) continue;
      const maxCount = vals.filter(v => v === maxV).length;
      const minCount = vals.filter(v => v === minV).length;
      if (opts.uniqueExtremes && (maxCount !== 1 || minCount !== 1)) continue;
      if (opts.allDistinct && new Set(vals).size < Math.min(n, 4)) continue;

      const diffs = [];
      for (let i = 1; i < n; i++) diffs.push(vals[i] - vals[i - 1]);
      if (opts.uniqueJump) {
        const absMax = Math.max(...diffs.map(Math.abs));
        if (absMax === 0 || diffs.filter(d => Math.abs(d) === absMax).length !== 1) continue;
      }

      const maxVal = (Math.max(...mults) + 1) * step;
      return {
        id: `${sc.title}|${step}|${vals.join(",")}`,
        title: sc.title, xAxis: sc.xAxis, yAxis: sc.yAxis, unit: sc.unit,
        labels, vals, step, maxVal,
        maxV, minV,
        maxIdx: vals.indexOf(maxV),
        minIdx: vals.indexOf(minV),
        diffs
      };
    }
    // Safe fallback
    const vals = labels.map((_, i) => (mMin + i) * step);
    return {
      id: `${sc.title}|fb|${vals.join(",")}`,
      title: sc.title, xAxis: sc.xAxis, yAxis: sc.yAxis, unit: sc.unit,
      labels, vals, step, maxVal: (mMin + n) * step,
      maxV: vals[n - 1], minV: vals[0], maxIdx: n - 1, minIdx: 0,
      diffs: labels.slice(1).map(() => step)
    };
  }

  // =========================================================================
  // 1. 4.PS.1.a — Formulate questions that require collecting data over time
  // =========================================================================

  const TIME_Q_TEMPLATES = [
    (nm, n) => `How does the height of ${nm}'s sunflower change over ${n} weeks?`,
    (nm, n) => `How does the outdoor temperature change from 8 AM to ${n} PM?`,
    (nm, n) => `How do ${nm}'s weekly library book checkouts change over ${n} weeks?`,
    (nm, n) => `How does the amount of rainfall in our town change across ${n} months?`,
    (nm, n) => `How does the weight of ${nm}'s puppy change over its first ${n} months?`,
    (nm, n) => `How many cups of lemonade does ${nm} sell each day for ${n} days?`,
    (nm, n) => `How does the water level in a rain barrel change over ${n} days?`,
    (nm, n) => `How does the number of miles ${nm} bikes change each week for ${n} weeks?`,
    (nm, n) => `How does the classroom plant's number of leaves change over ${n} weeks?`,
    (nm, n) => `How does the number of visitors at the park change each hour for ${n} hours?`,
    (nm, n) => `How does the cafeteria's milk carton count change each day for ${n} school days?`,
    (nm, n) => `How does the snow depth in ${nm}'s yard change over ${n} hours?`
  ];

  const CAT_Q_TEMPLATES = [
    (nm) => `What is the favorite pizza topping of students in ${nm}'s class?`,
    (nm) => `Which type of pet do most fourth graders at ${nm}'s school own?`,
    (nm) => `What is the most popular recess game among ${nm}'s classmates?`,
    (nm) => `Which color backpack is most common in ${nm}'s homeroom?`,
    (nm) => `What kind of fruit do students in ${nm}'s grade prefer for lunch?`,
    (nm) => `Which after-school club has the most members at ${nm}'s school?`,
    (nm) => `What is the favorite season of the year for students in ${nm}'s class?`,
    (nm) => `Which sport do fourth graders in ${nm}'s school like watching best?`,
    (nm) => `What type of book genre do students in ${nm}'s class borrow most often?`,
    (nm) => `How do students in ${nm}'s grade travel to school (bus, car, walk, bike)?`,
    (nm) => `Which ice cream flavor is the favorite in ${nm}'s cafeteria survey?`,
    (nm) => `What musical instrument would students in ${nm}'s class most like to learn?`
  ];

  const INVEST_SCENARIOS = [
    {
      goal: (nm, n) => `${nm} wants to track how fast a bean sprout grows over ${n} weeks.`,
      good: (nm, n) => `How does the bean sprout's height (in cm) change each week for ${n} weeks?`,
      bad1: (nm) => `What is the favorite vegetable of students in ${nm}'s class?`,
      bad2: () => `Does a bean sprout need sunlight to grow?`
    },
    {
      goal: (nm, n) => `${nm} wants to study how daytime temperatures shift across ${n} hours.`,
      good: (nm, n) => `How does the temperature (in °F) change every hour over ${n} hours?`,
      bad1: (nm) => `Which season do ${nm}'s classmates like best?`,
      bad2: () => `Is it warm outside today?`
    },
    {
      goal: (nm, n) => `${nm} wants to see if daily reading minutes increase over ${n} days.`,
      good: (nm, n) => `How many minutes does ${nm} read each day over ${n} days?`,
      bad1: (nm) => `What is ${nm}'s favorite adventure book?`,
      bad2: (nm) => `Did ${nm} read a chapter yesterday?`
    },
    {
      goal: (nm, n) => `${nm} wants to record how a school recycling drive grows over ${n} weeks.`,
      good: (nm, n) => `How many pounds of paper are recycled each week for ${n} weeks?`,
      bad1: () => `Which color recycling bin looks brightest?`,
      bad2: () => `Should fourth graders recycle paper?`
    },
    {
      goal: (nm, n) => `${nm} wants to track museum attendance across ${n} consecutive days.`,
      good: (nm, n) => `How does the number of museum visitors change each day for ${n} days?`,
      bad1: () => `Which museum exhibit is the class favorite?`,
      bad2: () => `Is the science museum open on Monday?`
    },
    {
      goal: (nm, n) => `${nm} wants to observe how rainwater evaporates from a cup over ${n} days.`,
      good: (nm, n) => `How does the water height (in mm) in the cup change each day for ${n} days?`,
      bad1: () => `Which cup color holds the most water?`,
      bad2: () => `Will the water evaporate in the sun?`
    },
    {
      goal: (nm, n) => `${nm} wants to see how monthly rainfall changes during ${n} months.`,
      good: (nm, n) => `How many centimeters of rain fall each month across ${n} months?`,
      bad1: () => `Do students prefer rainy days or sunny days?`,
      bad2: () => `Did it rain on Tuesday morning?`
    },
    {
      goal: (nm, n) => `${nm} wants to monitor how many laps the running club completes over ${n} weeks.`,
      good: (nm, n) => `How does the club's total laps run change each week over ${n} weeks?`,
      bad1: () => `What brand of running shoe is most popular?`,
      bad2: () => `Can the running club meet after school?`
    }
  ];

  register({
    code: "4.PS.1.a",
    strand: "PS",
    title: "Formulate Questions for Data Over Time",
    levels: [
      "Line Graph vs. Bar Graph Questions",
      "Choose Good Change-Over-Time Questions",
      "Match & Revise Time-Series Questions"
    ],
    build(ctx) {
      // L1: 6 items — Line Graph (over time) vs Bar Graph (categories)
      const q1 = ctx.gen(6, (rng, idx) => {
        const isTime = idx % 2 === 0 ? rng.next() < 0.7 : rng.next() < 0.3;
        const nm = rng.pick(NAMES);
        const n = rng.int(4, 9);
        const ti = rng.int(0, TIME_Q_TEMPLATES.length - 1);
        const ci = rng.int(0, CAT_Q_TEMPLATES.length - 1);
        const text = isTime ? TIME_Q_TEMPLATES[ti](nm, n) : CAT_Q_TEMPLATES[ci](nm);
        return {
          id: `ps1a-l1-${isTime ? "T" + ti : "C" + ci}-${nm}-${n}`,
          text, isTime
        };
      });
      // Ensure at least 2 of each
      q1.forEach((it, i) => {
        ctx.rec(1, i + 1, it.text, it.isTime ? "Line Graph (change over time)" : "Bar Graph (categories)", "4.PS.1.a");
      });
      const L1 = S(ctx, 1, "Questions for Line Graphs", "Change Over Time vs. Categories",
        "Decide whether each question is best answered with a <b>Line Graph</b> (data changing over time) or a <b>Bar Graph</b> (comparing categories).",
        k => grid(q1.map((it, i) => qcell(i + 1, it.text,
          choice(k, ["Line Graph (over time)", "Bar Graph (categories)"], it.isTime ? 0 : 1)
        )), 2),
        `<em>"How does temperature change from 9 AM to 3 PM?"</em> → <b>Line Graph</b> (tracks change over time).`
      );

      // L2: 5 items — Choose the best statistical question for collecting data over time
      const q2 = ctx.gen(5, rng => {
        const scIdx = rng.int(0, INVEST_SCENARIOS.length - 1);
        const sc = INVEST_SCENARIOS[scIdx];
        const nm = rng.pick(NAMES);
        const n = rng.int(5, 9);
        const raw = [
          { txt: sc.good(nm, n), ok: true },
          { txt: sc.bad1(nm), ok: false },
          { txt: sc.bad2(nm), ok: false }
        ];
        const opts = rng.shuffle(raw);
        const ansIdx = opts.findIndex(o => o.ok);
        return { id: `ps1a-l2-${scIdx}-${nm}-${n}`, goal: sc.goal(nm, n), opts, ansIdx };
      });
      q2.forEach((it, i) => {
        ctx.rec(2, i + 1, it.goal, it.opts[it.ansIdx].txt, "Well-formulated question tracking change over time");
      });
      const L2 = S(ctx, 2, "Formulate Time-Series Questions", "Selecting Statistical Questions Over Time",
        "Read each goal and choose the best statistical question that requires collecting numerical data over time.",
        k => vlist(q2.map((it, i) =>
          `<div class="qhead"><span class="qn">${i + 1})</span><span>${it.goal}</span></div>` +
          choice(k, it.opts.map(o => o.txt), it.ansIdx)
        )),
        `A good line-graph question specifies <b>what is measured</b> and <b>the time interval</b> (days, weeks, months, or hours).`
      );

      // L3: Match 4 goals to questions + 2 fix-the-flawed-question items
      const mPairs = ctx.gen(4, rng => {
        const scIdx = rng.int(0, INVEST_SCENARIOS.length - 1);
        const sc = INVEST_SCENARIOS[scIdx];
        const nm = rng.pick(NAMES);
        const n = rng.int(5, 8);
        return { id: `ps1a-l3m-${scIdx}`, l: sc.goal(nm, n), r: sc.good(nm, n) };
      });
      const mObj = buildMatch(ctx.rng, mPairs);
      ctx.rec(3, 1, "Match each goal to its change-over-time statistical question", mObj.plainAns, "4.PS.1.a");

      const revItems = ctx.gen(2, rng => {
        const scIdx = rng.int(0, INVEST_SCENARIOS.length - 1);
        const sc = INVEST_SCENARIOS[scIdx];
        const nm = rng.pick(NAMES);
        const n = rng.int(5, 8);
        const bad = sc.bad2(nm);
        const opts = rng.shuffle([
          { txt: sc.good(nm, n), ok: true },
          { txt: sc.bad1(nm), ok: false },
          { txt: `How many students like ${nm}'s science project?`, ok: false }
        ]);
        const ansIdx = opts.findIndex(o => o.ok);
        return { id: `ps1a-l3r-${scIdx}-${nm}`, nm, bad, opts, ansIdx };
      });
      revItems.forEach((it, idx) => {
        ctx.rec(3, idx + 2, `Revise "${it.bad}" into a line-graph question`, it.opts[it.ansIdx].txt, "Must measure change over time");
      });

      const L3 = S(ctx, 3, "Refine Data-Over-Time Questions", "Matching & Revising Statistical Questions",
        "In #1, click to connect each investigation goal to the best time-series question. In #2–#3, revise each weak question for a line graph.",
        k => `<div class="part"><span>1) Match Goals to Questions</span><span class="pd">Connect each numbered goal to a lettered question.</span></div>` +
          match(k, mObj.leftHtml, mObj.rightHtml, mObj.perm) +
          `<div class="part"><span>Revise Weak Questions</span><span class="pd">Choose the revision that tracks numerical data over time.</span></div>` +
          vlist(revItems.map((it, idx) =>
            `<div class="qhead"><span class="qn">${idx + 2})</span><span>${it.nm} wrote: <em>"${it.bad}"</em> — Which revision works best for a line graph?</span></div>` +
            choice(k, it.opts.map(o => o.txt), it.ansIdx)
          )),
        `Avoid yes/no questions; ask <b>"How does [measurement] change over [time]?"</b>`
      );

      return { 1: L1, 2: L2, 3: L3 };
    }
  });

  // =========================================================================
  // 2. 4.PS.1.b — Determine and organize data (≤ 10 points) for a line graph
  // =========================================================================

  register({
    code: "4.PS.1.b",
    strand: "PS",
    title: "Organize Data (≤ 10 Points) for a Line Graph",
    levels: [
      "Order & Complete Data Tables",
      "Choose Axes, Intervals & Scales",
      "Organize Raw Logs & Verify Data Sets"
    ],
    build(ctx) {
      // L1: 4 cells — Unordered time notes -> fill 2 missing cells in ordered table + count points
      const q1 = ctx.gen(4, rng => {
        const ts = makeTimeSeries(rng, { n: rng.int(5, 6) });
        const orderIdxs = shuffleNonIdentity(rng, range(0, ts.labels.length - 1));
        const rawNotes = orderIdxs.map(i => `${ts.labels[i]}: ${ts.vals[i]}`).join(", ");
        const b1 = rng.int(1, ts.labels.length - 2);
        const b2 = (b1 + 2) % ts.labels.length;
        return { id: `ps1b-l1-${ts.id}`, ts, rawNotes, blanks: new Set([b1, b2]), b1, b2 };
      });
      q1.forEach((it, i) => {
        const bList = [...it.blanks].sort((a, b) => a - b);
        ctx.rec(1, i + 1, `Organize ${it.ts.title} (${it.rawNotes})`,
          `${bList.map(idx => `${it.ts.labels[idx]}=${it.ts.vals[idx]}`).join(", ")}; ${it.ts.labels.length} data points`, "4.PS.1.b");
      });
      const L1 = S(ctx, 1, "Organize Time-Series Data", "Ordering Data into Tables (≤ 10 Points)",
        "Use the scrambled measurement notes to complete each ordered data table and count the total number of data points.",
        k => grid(q1.map((it, i) => {
          const rows = it.ts.labels.map((lab, idx) => ({
            inVal: lab,
            outVal: it.ts.vals[idx],
            outBlank: it.blanks.has(idx),
            outAns: String(it.ts.vals[idx])
          }));
          return qcell(i + 1, `<b>${it.ts.title}</b>`,
            `<div class="small">Notes: ${it.rawNotes}</div>` +
            ioTableHtml(it.ts.xAxis, it.ts.yAxis, rows, k, { horiz: true }) +
            `<div class="qrow"><span>Total data points:</span> ${inp(k, String(it.ts.labels.length), { sm: true, size: 3 })}</div>`
          );
        }), 2),
        `Always order a line-graph table chronologically from earliest time to latest time (at most 10 points).`
      );

      // L2: 4 cells — Given table of 6–9 points, choose best y-axis scale, x-axis label, and point count
      const q2 = ctx.gen(4, rng => {
        const n = rng.int(6, 8);
        const ts = makeTimeSeries(rng, { n });
        const goodScale = `Count by ${ts.step}s (0 to ${ts.maxVal})`;
        const badScales = [
          `Count by 1s (0 to 10)`,
          `Count by ${ts.step * 10}s (0 to ${ts.maxVal * 5})`,
          `Count by 100s (0 to 500)`
        ];
        const scaleOpts = rng.shuffle([goodScale, badScales[0], badScales[1]]);
        const scaleAns = scaleOpts.indexOf(goodScale);
        const xOpts = rng.shuffle([ts.xAxis, ts.yAxis]);
        const xAns = xOpts.indexOf(ts.xAxis);
        return { id: `ps1b-l2-${ts.id}`, ts, scaleOpts, scaleAns, xOpts, xAns };
      });
      q2.forEach((it, i) => {
        ctx.rec(2, i + 1, `${it.ts.title} (${it.ts.labels.length} points)`,
          `Points: ${it.ts.labels.length}; x-axis: ${it.ts.xAxis}; Scale: ${it.scaleOpts[it.scaleAns]}`, "4.PS.1.b");
      });
      const L2 = S(ctx, 2, "Plan Axes & Scales", "Determining Data & Scales for Line Graphs",
        "Inspect each data table. State the number of points, choose the horizontal (x-axis) label, and pick the best vertical (y-axis) scale.",
        k => grid(q2.map((it, i) => {
          const rows = it.ts.labels.map((lab, idx) => ({ inVal: lab, outVal: it.ts.vals[idx] }));
          return qcell(i + 1, `<b>${it.ts.title}</b>`,
            ioTableHtml(it.ts.xAxis, it.ts.yAxis, rows, k, { horiz: true }) +
            `<div class="qrow"><span>Data points:</span> ${inp(k, String(it.ts.labels.length), { sm: true, size: 3 })} <span>Horizontal axis:</span> ${choice(k, it.xOpts, it.xAns)}</div>` +
            `<div class="small">Best vertical scale:</div>` +
            choice(k, it.scaleOpts, it.scaleAns)
          );
        }), 2),
        `Time always goes on the <b>horizontal (x) axis</b>; choose a y-axis scale that fits all values neatly.`
      );

      // L3: 4 vlist items — Fill derived missing log entries (up to 10 points) & compute range (max − min)
      const q3 = ctx.gen(4, rng => {
        const n = rng.int(6, 9);
        const ts = makeTimeSeries(rng, { n, uniqueExtremes: true });
        const missIdx = rng.int(2, n - 2);
        const diff = ts.vals[missIdx] - ts.vals[missIdx - 1];
        const clue = diff >= 0
          ? `${ts.labels[missIdx]} was ${diff} ${ts.unit} more than ${ts.labels[missIdx - 1]}.`
          : `${ts.labels[missIdx]} was ${Math.abs(diff)} ${ts.unit} less than ${ts.labels[missIdx - 1]}.`;
        const spread = ts.maxV - ts.minV;
        return { id: `ps1b-l3-${ts.id}-${missIdx}`, ts, missIdx, clue, spread };
      });
      q3.forEach((it, i) => {
        ctx.rec(3, i + 1, `${it.ts.title}: ${it.clue}`,
          `${it.ts.labels[it.missIdx]} = ${it.ts.vals[it.missIdx]}; Spread = ${it.spread}; Count = ${it.ts.labels.length}`, "4.PS.1.b");
      });
      const L3 = S(ctx, 3, "Collect & Verify Time Data", "Organizing Clues into Tables (Up to 10 Points)",
        "Use the clue to fill the missing table entry, count the data points, and find the difference between the greatest and least values.",
        k => vlist(q3.map((it, i) => {
          const rows = it.ts.labels.map((lab, idx) => ({
            inVal: lab,
            outVal: it.ts.vals[idx],
            outBlank: idx === it.missIdx,
            outAns: String(it.ts.vals[idx])
          }));
          return `<div class="qhead"><span class="qn">${i + 1})</span><span><b>${it.ts.title}</b> — <em>Clue:</em> ${it.clue}</span></div>` +
            ioTableHtml(it.ts.xAxis, it.ts.yAxis, rows, k, { horiz: true }) +
            `<div class="qrow"><span>Data points (≤ 10):</span> ${inp(k, String(it.ts.labels.length), { sm: true, size: 3 })} ` +
            `<span>Greatest − Least:</span> ${inp(k, String(it.spread), { sm: true, size: 4 })} ${it.ts.unit}</div>`;
        })),
        `Fill the missing entry using the clue first, then check the greatest and least numbers in the table.`
      );

      return { 1: L1, 2: L2, 3: L3 };
    }
  });

  // =========================================================================
  // 3. 4.PS.1.c — Organize and represent data in line graphs with title & axes
  // =========================================================================

  register({
    code: "4.PS.1.c",
    strand: "PS",
    title: "Represent & Complete Line Graphs",
    levels: [
      "Read Points, Labels & Scales",
      "Complete Missing Graph Points from Tables",
      "Spot & Fix Line Graph Errors"
    ],
    build(ctx) {
      // L1: 4 cells — lineGraphSvg + read specific point, reverse-lookup label, state y-axis scale
      const q1 = ctx.gen(4, rng => {
        const ts = makeTimeSeries(rng, { n: rng.int(5, 6), allDistinct: true });
        const askIdx = rng.int(0, ts.labels.length - 1);
        // Find a value that appears uniquely for reverse lookup
        let revIdx = ts.maxIdx;
        for (let i = 0; i < ts.vals.length; i++) {
          if (i !== askIdx && ts.vals.filter(v => v === ts.vals[i]).length === 1) { revIdx = i; break; }
        }
        return { id: `ps1c-l1-${ts.id}-${askIdx}-${revIdx}`, ts, askIdx, revIdx };
      });
      q1.forEach((it, i) => {
        ctx.rec(1, i + 1, `${it.ts.title}: value at ${it.ts.labels[it.askIdx]}, time for ${it.ts.vals[it.revIdx]}, scale`,
          `${it.ts.vals[it.askIdx]} ${it.ts.unit}; ${it.ts.labels[it.revIdx]}; scale by ${it.ts.step}`, "4.PS.1.c");
      });
      const L1 = S(ctx, 1, "Read Line Graph Components", "Points, Axes & Scales",
        "Use each line graph to read data points and identify the vertical scale interval.",
        k => grid(q1.map((it, i) => qcell(i + 1, `<b>${it.ts.title}</b>`,
          lineGraphSvg({ title: it.ts.title, labels: it.ts.labels, vals: it.ts.vals, maxVal: it.ts.maxVal, step: it.ts.step, w: 265, h: 126 }) +
          `<div class="qrow"><span>a) Value at <b>${it.ts.labels[it.askIdx]}</b>:</span> ${inp(k, String(it.ts.vals[it.askIdx]), { sm: true, size: 4 })} ${it.ts.unit}</div>` +
          `<div class="qrow"><span>b) Which ${it.ts.xAxis.toLowerCase()} had <b>${it.ts.vals[it.revIdx]}</b>?</span> ${inp(k, it.ts.labels[it.revIdx], { sm: true, size: 6 })}</div>` +
          `<div class="qrow"><span>c) Scale counts by:</span> ${inp(k, String(it.ts.step), { sm: true, size: 3 })}</div>`
        )), 2),
        `Find the time on the bottom axis, move straight up to the dot, and read straight across to the left scale.`
      );

      // L2: 4 cells — Table + lineGraphMissingSvg with 1 missing point (?) + choose best title
      const q2 = ctx.gen(4, rng => {
        const ts = makeTimeSeries(rng, { n: 5 });
        const missIdx = rng.int(1, 3);
        const decoyTitles = rng.shuffle(TS_SCENARIOS.filter(s => s.title !== ts.title)).slice(0, 2).map(s => s.title);
        const titleOpts = rng.shuffle([ts.title, decoyTitles[0], decoyTitles[1]]);
        const titleAns = titleOpts.indexOf(ts.title);
        return { id: `ps1c-l2-${ts.id}-${missIdx}`, ts, missIdx, titleOpts, titleAns };
      });
      q2.forEach((it, i) => {
        ctx.rec(2, i + 1, `Complete missing point at ${it.ts.labels[it.missIdx]} for ${it.ts.title}`,
          `Plot (${it.ts.labels[it.missIdx]}, ${it.ts.vals[it.missIdx]}); Title: ${it.ts.title}`, "4.PS.1.c");
      });
      const L2 = S(ctx, 2, "Complete a Line Graph", "Matching Tables to Plotted Points",
        "Compare the data table to the line graph. Find the missing point value at <b>?</b> and choose the best title for the graph.",
        k => grid(q2.map((it, i) => {
          const rows = it.ts.labels.map((lab, idx) => ({ inVal: lab, outVal: it.ts.vals[idx] }));
          return qcell(i + 1, `Table → Line Graph`,
            ioTableHtml(it.ts.xAxis, it.ts.yAxis, rows, k, { horiz: true }) +
            lineGraphMissingSvg({ title: "(Needs Title)", labels: it.ts.labels, vals: it.ts.vals, maxVal: it.ts.maxVal, step: it.ts.step, missingIdx: it.missIdx, key: k, w: 262, h: 112 }) +
            `<div class="qrow"><span>Missing point at <b>${it.ts.labels[it.missIdx]}</b>:</span> ${inp(k, String(it.ts.vals[it.missIdx]), { sm: true, size: 4 })}</div>` +
            choice(k, it.titleOpts, it.titleAns)
          );
        }), 2),
        `Match each time label in the table to its vertical line on the graph to locate the missing point.`
      );

      // L3: 4 vlist items — Spot the ONE misplotted point in a lineGraphSvg compared to its table
      const q3 = ctx.gen(4, rng => {
        const ts = makeTimeSeries(rng, { n: 5 });
        const errIdx = rng.int(1, 3);
        const plotted = ts.vals.slice();
        const delta = (ts.vals[errIdx] + ts.step * 2 <= ts.maxVal) ? ts.step * 2 : -ts.step * 2;
        plotted[errIdx] = Math.max(0, ts.vals[errIdx] + delta);
        if (plotted[errIdx] === ts.vals[errIdx]) plotted[errIdx] = ts.vals[errIdx] + ts.step;
        return { id: `ps1c-l3-${ts.id}-${errIdx}`, ts, errIdx, plotted };
      });
      q3.forEach((it, i) => {
        ctx.rec(3, i + 1, `Spot the error in ${it.ts.title}`,
          `${it.ts.labels[it.errIdx]} is plotted at ${it.plotted[it.errIdx]} instead of ${it.ts.vals[it.errIdx]}`, "4.PS.1.c");
      });
      const L3 = S(ctx, 3, "Verify & Fix Line Graphs", "Spotting Plotting Errors",
        "One point on each line graph does NOT match its data table. Identify which time label has the error and write the plotted vs. correct value.",
        k => vlist(q3.map((it, i) => {
          const rows = it.ts.labels.map((lab, idx) => ({ inVal: lab, outVal: it.ts.vals[idx] }));
          return `<div class="qhead"><span class="qn">${i + 1})</span><span><b>${it.ts.title}</b> — Compare the table and graph.</span></div>` +
            `<div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap">` +
            lineGraphSvg({ title: it.ts.title, labels: it.ts.labels, vals: it.plotted, maxVal: it.ts.maxVal, step: it.ts.step, w: 255, h: 118 }) +
            `<div style="flex:1;min-width:210px;display:flex;flex-direction:column;gap:5px">` +
            ioTableHtml(it.ts.xAxis, it.ts.yAxis, rows, k, { horiz: true }) +
            `<div class="qrow"><span>Wrong point:</span> ${choice(k, it.ts.labels, it.errIdx)}</div>` +
            `<div class="qrow"><span>Plotted at:</span> ${inp(k, String(it.plotted[it.errIdx]), { sm: true, size: 4 })} ` +
            `<span>Should be:</span> ${inp(k, String(it.ts.vals[it.errIdx]), { sm: true, size: 4 })}</div>` +
            `</div></div>`;
        })),
        `Check every dot one by one from left to right against the table until you find the mismatch.`
      );

      return { 1: L1, 2: L2, 3: L3 };
    }
  });

  // =========================================================================
  // 4. 4.PS.1.d — Analyze line graphs: trends, greatest/least, predictions, +/- word problems
  // =========================================================================

  register({
    code: "4.PS.1.d",
    strand: "PS",
    title: "Analyze & Interpret Line Graphs",
    levels: [
      "Greatest, Least & Simple Differences",
      "Trends, Biggest Changes & Predictions",
      "Multistep Word Problems & Inferences"
    ],
    build(ctx) {
      // L1: 4 cells — greatest, least, difference
      const q1 = ctx.gen(4, rng => {
        const ts = makeTimeSeries(rng, { n: rng.int(5, 6), uniqueExtremes: true });
        return { id: `ps1d-l1-${ts.id}`, ts, diff: ts.maxV - ts.minV };
      });
      q1.forEach((it, i) => {
        ctx.rec(1, i + 1, `${it.ts.title}: greatest, least, difference`,
          `Greatest: ${it.ts.maxV} (${it.ts.labels[it.ts.maxIdx]}); Least: ${it.ts.minV} (${it.ts.labels[it.ts.minIdx]}); Diff: ${it.diff}`, "4.PS.1.d");
      });
      const L1 = S(ctx, 1, "Analyze Line Graphs: Extremes", "Greatest, Least & Differences",
        "Use each line graph to find the greatest value, the least value, and the difference between them.",
        k => grid(q1.map((it, i) => qcell(i + 1, `<b>${it.ts.title}</b>`,
          lineGraphSvg({ title: it.ts.title, labels: it.ts.labels, vals: it.ts.vals, maxVal: it.ts.maxVal, step: it.ts.step, w: 265, h: 126 }) +
          `<div class="qrow"><span>a) Greatest:</span> ${inp(k, String(it.ts.maxV), { sm: true, size: 4 })} on ${inp(k, it.ts.labels[it.ts.maxIdx], { sm: true, size: 5 })}</div>` +
          `<div class="qrow"><span>b) Least:</span> ${inp(k, String(it.ts.minV), { sm: true, size: 4 })} on ${inp(k, it.ts.labels[it.ts.minIdx], { sm: true, size: 5 })}</div>` +
          `<div class="qrow"><span>c) Difference (Greatest − Least):</span> ${inp(k, String(it.diff), { sm: true, size: 4 })} ${it.ts.unit}</div>`
        )), 2),
        `The highest dot is the <b>greatest</b> value; the lowest dot is the <b>least</b> value. Subtract to find the difference.`
      );

      // L2: 4 cells — Trend (increasing / decreasing / rises then falls), biggest consecutive change, prediction
      const q2 = ctx.gen(4, (rng, idx) => {
        const trendKind = idx % 3 === 0 ? "inc" : idx % 3 === 1 ? "dec" : "peak";
        const ts = makeTimeSeries(rng, { n: 5, trend: trendKind, uniqueJump: true });
        const absDiffs = ts.diffs.map(Math.abs);
        const bigJumpIdx = absDiffs.indexOf(Math.max(...absDiffs));
        const bigJumpAmt = absDiffs[bigJumpIdx];
        const trendOpts = ["Mostly increasing", "Mostly decreasing", "Increases then decreases"];
        const trendAns = trendKind === "inc" ? 0 : trendKind === "dec" ? 1 : 2;
        const lastV = ts.vals[ts.vals.length - 1];
        let predGood, predBad1, predBad2;
        if (trendKind === "inc") {
          predGood = `${lastV + ts.step} ${ts.unit}`;
          predBad1 = `${ts.minV} ${ts.unit}`;
          predBad2 = `0 ${ts.unit}`;
        } else {
          predGood = `${Math.max(0, lastV - ts.step)} ${ts.unit}`;
          predBad1 = `${ts.maxV + ts.step * 2} ${ts.unit}`;
          predBad2 = `${ts.maxV + ts.step * 5} ${ts.unit}`;
        }
        const predOpts = rng.shuffle([predGood, predBad1, predBad2]);
        const predAns = predOpts.indexOf(predGood);
        return {
          id: `ps1d-l2-${ts.id}-${trendKind}`,
          ts, trendOpts, trendAns, bigJumpIdx, bigJumpAmt, predOpts, predAns
        };
      });
      q2.forEach((it, i) => {
        ctx.rec(2, i + 1, `${it.ts.title}: trend, biggest change, prediction`,
          `${it.trendOpts[it.trendAns]}; Biggest change: ${it.bigJumpAmt} (${it.ts.labels[it.bigJumpIdx]}→${it.ts.labels[it.bigJumpIdx + 1]}); Next: ${it.predOpts[it.predAns]}`, "4.PS.1.d");
      });
      const L2 = S(ctx, 2, "Trends & Predictions", "Analyzing Change Over Time",
        "Describe the trend in each line graph, find the greatest change between two consecutive points, and make a reasonable prediction.",
        k => grid(q2.map((it, i) => qcell(i + 1, `<b>${it.ts.title}</b>`,
          lineGraphSvg({ title: it.ts.title, labels: it.ts.labels, vals: it.ts.vals, maxVal: it.ts.maxVal, step: it.ts.step, w: 262, h: 118 }) +
          `<div class="qrow"><span>a) Trend:</span> ${choice(k, it.trendOpts, it.trendAns)}</div>` +
          `<div class="qrow"><span>b) Biggest 1-step change:</span> ${inp(k, String(it.bigJumpAmt), { sm: true, size: 4 })} ${it.ts.unit}</div>` +
          `<div class="qrow"><span>c) Reasonable next value:</span> ${choice(k, it.predOpts, it.predAns)}</div>`
        )), 2),
        `Steeper line segments show a <b>bigger change</b> between consecutive times. Follow the trend to predict the next value.`
      );

      // L3: 4 vlist items — Multistep +/- word problems from line graphs
      const q3 = ctx.gen(4, rng => {
        const ts = makeTimeSeries(rng, { n: 6, uniqueExtremes: true });
        const first3 = ts.vals[0] + ts.vals[1] + ts.vals[2];
        const last3 = ts.vals[3] + ts.vals[4] + ts.vals[5];
        const diffHalves = Math.abs(last3 - first3);
        const whichMore = last3 >= first3 ? `last 3 (${ts.labels[3]}–${ts.labels[5]})` : `first 3 (${ts.labels[0]}–${ts.labels[2]})`;
        const totalAll = first3 + last3;
        const goal = totalAll + rng.int(2, 6) * ts.step;
        const needed = goal - totalAll;
        return { id: `ps1d-l3-${ts.id}-${goal}`, ts, first3, last3, diffHalves, whichMore, totalAll, goal, needed };
      });
      q3.forEach((it, i) => {
        ctx.rec(3, i + 1, `${it.ts.title} multistep problems`,
          `First 3 = ${it.first3}, Last 3 = ${it.last3}, Diff = ${it.diffHalves}; Total = ${it.totalAll}, Needed for ${it.goal} = ${it.needed}`, "4.PS.1.d");
      });
      const L3 = S(ctx, 3, "Line Graph Word Problems", "Multistep Addition & Subtraction",
        "Use each line graph to solve the multistep addition and subtraction questions.",
        k => vlist(q3.map((it, i) =>
          `<div class="qhead"><span class="qn">${i + 1})</span><span><b>${it.ts.title}</b></span></div>` +
          `<div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap">` +
          lineGraphSvg({ title: it.ts.title, labels: it.ts.labels, vals: it.ts.vals, maxVal: it.ts.maxVal, step: it.ts.step, w: 265, h: 122 }) +
          `<div style="flex:1;min-width:240px;display:flex;flex-direction:column;gap:6px">` +
          `<div><b>a)</b> Find the difference between the total of the first 3 periods (${it.ts.labels[0]}–${it.ts.labels[2]}) and the last 3 periods (${it.ts.labels[3]}–${it.ts.labels[5]}): ${inp(k, String(it.diffHalves), { sm: true, size: 5 })} ${it.ts.unit}</div>` +
          `<div><b>b)</b> Find the combined total of all 6 periods: ${inp(k, String(it.totalAll), { sm: true, size: 5 })} ${it.ts.unit}</div>` +
          `<div><b>c)</b> If the target total was <b>${it.goal} ${it.ts.unit}</b>, how many more are still needed? ${inp(k, String(it.needed), { sm: true, size: 5 })} ${it.ts.unit}</div>` +
          `</div></div>`
        )),
        `Read each point carefully, add the values in each group first, then subtract to compare or find how much more is needed.`
      );

      return { 1: L1, 2: L2, 3: L3 };
    }
  });

  // =========================================================================
  // 5. 4.PS.1 (Parent) — Data Cycle with a Focus on Line Graphs
  // =========================================================================

  register({
    code: "4.PS.1",
    strand: "PS",
    title: "Data Cycle with Line Graphs",
    parent: ["4.PS.1.a", "4.PS.1.b", "4.PS.1.c", "4.PS.1.d"],
    levels: [
      "Formulate, Organize & Read Line Graphs",
      "Complete, Verify & Interpret Trends",
      "Full Data Cycle & Multistep Problems"
    ],
    build(ctx) {
      // L1: 4 cells covering a, b, c, d
      const l1Item = ctx.gen(1, rng => {
        const nm = rng.pick(NAMES), n = rng.int(5, 8);
        const ti = rng.int(0, TIME_Q_TEMPLATES.length - 1);
        const ci = rng.int(0, CAT_Q_TEMPLATES.length - 1);
        const qOpts = rng.shuffle([{ t: TIME_Q_TEMPLATES[ti](nm, n), ok: true }, { t: CAT_Q_TEMPLATES[ci](nm), ok: false }]);
        const ts1 = makeTimeSeries(rng, { n: 5, uniqueExtremes: true });
        const raw = shuffleNonIdentity(rng, range(0, 4)).map(i => `${ts1.labels[i]}: ${ts1.vals[i]}`).join(", ");
        const ts2 = makeTimeSeries(rng, { n: 5, uniqueExtremes: true });
        const askI = rng.int(1, 3);
        const ts3 = makeTimeSeries(rng, { n: 5, uniqueExtremes: true });
        return {
          id: `ps1-l1-${ti}-${ts1.id}-${ts2.id}-${ts3.id}`,
          qOpts, qAns: qOpts.findIndex(o => o.ok),
          ts1, raw, miss1: 2,
          ts2, askI,
          ts3, diff3: ts3.maxV - ts3.minV
        };
      })[0];
      ctx.rec(1, 1, "Choose the question suited to a line graph", l1Item.qOpts[l1Item.qAns].t, "4.PS.1.a");
      ctx.rec(1, 2, `Organize table (${l1Item.raw})`, `${l1Item.ts1.labels[l1Item.miss1]}=${l1Item.ts1.vals[l1Item.miss1]}; 5 points`, "4.PS.1.b");
      ctx.rec(1, 3, `Read ${l1Item.ts2.title} at ${l1Item.ts2.labels[l1Item.askI]} & scale`, `${l1Item.ts2.vals[l1Item.askI]}; scale ${l1Item.ts2.step}`, "4.PS.1.c");
      ctx.rec(1, 4, `${l1Item.ts3.title}: greatest − least`, `${l1Item.ts3.maxV} − ${l1Item.ts3.minV} = ${l1Item.diff3}`, "4.PS.1.d");

      const L1 = S(ctx, 1, "Data Cycle: Line Graphs", "Formulate, Organize, Graph & Analyze",
        "Complete all four stages of the data cycle: choose a question, organize data, read a line graph, and find extremes.",
        k => grid([
          qcell(1, "<b>Formulate:</b> Which question is best for a line graph?",
            choice(k, l1Item.qOpts.map(o => o.t), l1Item.qAns)
          ),
          qcell(2, `<b>Organize:</b> Fill the missing entry for <b>${l1Item.ts1.title}</b>.`,
            `<div class="small">Notes: ${l1Item.raw}</div>` +
            ioTableHtml(l1Item.ts1.xAxis, l1Item.ts1.yAxis, l1Item.ts1.labels.map((lab, idx) => ({
              inVal: lab, outVal: l1Item.ts1.vals[idx], outBlank: idx === l1Item.miss1, outAns: String(l1Item.ts1.vals[idx])
            })), k, { horiz: true }) +
            `<div class="qrow"><span>Total data points:</span> ${inp(k, "5", { sm: true, size: 3 })}</div>`
          ),
          qcell(3, `<b>Represent:</b> Read <b>${l1Item.ts2.title}</b>.`,
            lineGraphSvg({ title: l1Item.ts2.title, labels: l1Item.ts2.labels, vals: l1Item.ts2.vals, maxVal: l1Item.ts2.maxVal, step: l1Item.ts2.step, w: 260, h: 122 }) +
            `<div class="qrow"><span>At ${l1Item.ts2.labels[l1Item.askI]}:</span> ${inp(k, String(l1Item.ts2.vals[l1Item.askI]), { sm: true, size: 4 })} ` +
            `<span>Scale:</span> ${inp(k, String(l1Item.ts2.step), { sm: true, size: 3 })}</div>`
          ),
          qcell(4, `<b>Analyze:</b> Find greatest, least, and difference.`,
            lineGraphSvg({ title: l1Item.ts3.title, labels: l1Item.ts3.labels, vals: l1Item.ts3.vals, maxVal: l1Item.ts3.maxVal, step: l1Item.ts3.step, w: 260, h: 122 }) +
            `<div class="qrow"><span>Max:</span> ${inp(k, String(l1Item.ts3.maxV), { sm: true, size: 3 })} <span>Min:</span> ${inp(k, String(l1Item.ts3.minV), { sm: true, size: 3 })} <span>Diff:</span> ${inp(k, String(l1Item.diff3), { sm: true, size: 3 })}</div>`
          )
        ], 2),
        `Data Cycle: <b>1. Formulate</b> → <b>2. Collect & Organize</b> → <b>3. Represent</b> → <b>4. Analyze</b>.`
      );

      // L2: 4 vlist items — Complete graph, spot error, trend+prediction, word problem
      const l2 = ctx.gen(1, rng => {
        const tsA = makeTimeSeries(rng, { n: 5 });
        const missA = rng.int(1, 3);
        const tsB = makeTimeSeries(rng, { n: 5, trend: rng.pick(["inc", "dec"]), uniqueJump: true });
        const trendB = tsB.vals[4] > tsB.vals[0] ? 0 : 1;
        const predGood = trendB === 0 ? `${tsB.vals[4] + tsB.step} ${tsB.unit}` : `${Math.max(0, tsB.vals[4] - tsB.step)} ${tsB.unit}`;
        const predBad = trendB === 0 ? `${Math.max(0, tsB.vals[0] - tsB.step)} ${tsB.unit}` : `${tsB.maxV + tsB.step * 2} ${tsB.unit}`;
        const predOpts = rng.shuffle([predGood, predBad]);
        const tsC = makeTimeSeries(rng, { n: 5, uniqueExtremes: true });
        const sumFirstTwo = tsC.vals[0] + tsC.vals[1];
        const sumLastTwo = tsC.vals[3] + tsC.vals[4];
        const diffPair = Math.abs(sumLastTwo - sumFirstTwo);
        return {
          id: `ps1-l2-${tsA.id}-${tsB.id}-${tsC.id}`,
          tsA, missA,
          tsB, trendB, predOpts, predAns: predOpts.indexOf(predGood),
          tsC, sumFirstTwo, sumLastTwo, diffPair
        };
      })[0];
      ctx.rec(2, 1, `Complete missing point at ${l2.tsA.labels[l2.missA]}`, String(l2.tsA.vals[l2.missA]), "4.PS.1.c");
      ctx.rec(2, 2, `Trend & prediction for ${l2.tsB.title}`, `${l2.trendB === 0 ? "Increasing" : "Decreasing"}; ${l2.predOpts[l2.predAns]}`, "4.PS.1.d");
      ctx.rec(2, 3, `${l2.tsC.title}: sum of first 2 vs last 2`, `${l2.sumFirstTwo} and ${l2.sumLastTwo}; diff = ${l2.diffPair}`, "4.PS.1.d");

      const L2 = S(ctx, 2, "Line Graphs: Build & Interpret", "Completing Points, Trends & Comparisons",
        "Complete the missing graph point, analyze trends to make a prediction, and solve the comparison problem.",
        k => vlist([
          `<div class="qhead"><span class="qn">1)</span><span><b>Complete the Graph:</b> Match the table for <b>${l2.tsA.title}</b>.</span></div>` +
          `<div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap">` +
          lineGraphMissingSvg({ title: l2.tsA.title, labels: l2.tsA.labels, vals: l2.tsA.vals, maxVal: l2.tsA.maxVal, step: l2.tsA.step, missingIdx: l2.missA, key: k, w: 260, h: 118 }) +
          `<div style="flex:1;min-width:210px;display:flex;flex-direction:column;gap:6px">` +
          ioTableHtml(l2.tsA.xAxis, l2.tsA.yAxis, l2.tsA.labels.map((lab, idx) => ({ inVal: lab, outVal: l2.tsA.vals[idx] })), k, { horiz: true }) +
          `<div class="qrow"><span>Missing value at <b>${l2.tsA.labels[l2.missA]}</b>:</span> ${inp(k, String(l2.tsA.vals[l2.missA]), { sm: true, size: 4 })} ${l2.tsA.unit}</div></div></div>`,

          `<div class="qhead"><span class="qn">2)</span><span><b>Trend & Prediction:</b> Study <b>${l2.tsB.title}</b>.</span></div>` +
          `<div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap">` +
          lineGraphSvg({ title: l2.tsB.title, labels: l2.tsB.labels, vals: l2.tsB.vals, maxVal: l2.tsB.maxVal, step: l2.tsB.step, w: 260, h: 118 }) +
          `<div style="flex:1;min-width:210px;display:flex;flex-direction:column;gap:6px">` +
          `<div class="qrow"><span>Overall trend:</span> ${choice(k, ["Increasing", "Decreasing"], l2.trendB)}</div>` +
          `<div class="qrow"><span>Best prediction for next period:</span> ${choice(k, l2.predOpts, l2.predAns)}</div></div></div>`,

          `<div class="qhead"><span class="qn">3)</span><span><b>Compare Totals:</b> Use <b>${l2.tsC.title}</b>.</span></div>` +
          `<div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap">` +
          lineGraphSvg({ title: l2.tsC.title, labels: l2.tsC.labels, vals: l2.tsC.vals, maxVal: l2.tsC.maxVal, step: l2.tsC.step, w: 260, h: 118 }) +
          `<div style="flex:1;min-width:220px;display:flex;flex-direction:column;gap:6px">` +
          `<div class="qrow"><span>First 2 periods total:</span> ${inp(k, String(l2.sumFirstTwo), { sm: true, size: 4 })} <span>Last 2 total:</span> ${inp(k, String(l2.sumLastTwo), { sm: true, size: 4 })}</div>` +
          `<div class="qrow"><span>Difference between the two totals:</span> ${inp(k, String(l2.diffPair), { sm: true, size: 4 })} ${l2.tsC.unit}</div></div></div>`
        ]),
        `Check the scale on the vertical axis before adding or subtracting values from a line graph.`
      );

      // L3: Complete multi-part investigation around ONE rich 6-point line graph + error spotting
      const l3 = ctx.gen(1, rng => {
        const scIdx = rng.int(0, INVEST_SCENARIOS.length - 1);
        const sc = INVEST_SCENARIOS[scIdx];
        const nm = rng.pick(NAMES);
        const ts = makeTimeSeries(rng, { n: 6, uniqueExtremes: true, uniqueJump: true });
        const qOpts = rng.shuffle([{ t: sc.good(nm, 6), ok: true }, { t: sc.bad1(nm), ok: false }, { t: sc.bad2(nm), ok: false }]);
        const total = ts.vals.reduce((a, b) => a + b, 0);
        const halfA = ts.vals[0] + ts.vals[1] + ts.vals[2];
        const halfB = ts.vals[3] + ts.vals[4] + ts.vals[5];
        const jumpIdx = ts.diffs.map(Math.abs).indexOf(Math.max(...ts.diffs.map(Math.abs)));
        const jumpAmt = Math.abs(ts.diffs[jumpIdx]);
        const target = total + rng.int(3, 7) * ts.step;
        return {
          id: `ps1-l3-${scIdx}-${ts.id}-${target}`,
          nm, sc, qOpts, qAns: qOpts.findIndex(o => o.ok),
          ts, total, halfA, halfB, diffH: Math.abs(halfB - halfA),
          jumpIdx, jumpAmt, target, needMore: target - total
        };
      })[0];
      ctx.rec(3, 1, "Choose the time-series statistical question", l3.qOpts[l3.qAns].t, "4.PS.1.a");
      ctx.rec(3, 2, `Greatest 1-step change in ${l3.ts.title}`, `${l3.jumpAmt} ${l3.ts.unit} (${l3.ts.labels[l3.jumpIdx]} to ${l3.ts.labels[l3.jumpIdx + 1]})`, "4.PS.1.d");
      ctx.rec(3, 3, `Difference between first 3 and last 3 periods`, `${l3.diffH} ${l3.ts.unit}`, "4.PS.1.d");
      ctx.rec(3, 4, `Total of all 6 periods and amount needed to reach ${l3.target}`, `Total = ${l3.total}; Needed = ${l3.needMore}`, "4.PS.1.d");

      const L3 = S(ctx, 3, "Full Data Cycle Investigation", "Line Graph Inquiry & Multistep Analysis",
        "Work through the full data cycle: pick the best question, then analyze the 6-point line graph to answer #2–#4.",
        k => vlist([
          `<div class="qhead"><span class="qn">1)</span><span><b>Formulate:</b> ${l3.sc.goal(l3.nm, 6)} Which question fits best?</span></div>` +
          choice(k, l3.qOpts.map(o => o.t), l3.qAns),

          `<div style="display:flex;justify-content:center">` +
          lineGraphSvg({ title: l3.ts.title, labels: l3.ts.labels, vals: l3.ts.vals, maxVal: l3.ts.maxVal, step: l3.ts.step, w: 420, h: 155 }) +
          `</div>`,

          `<div class="qhead"><span class="qn">2)</span><span>Find the <b>greatest change</b> between any two consecutive ${l3.ts.xAxis.toLowerCase()}s: ${inp(k, String(l3.jumpAmt), { sm: true, size: 4 })} ${l3.ts.unit} ` +
          `(between ${inp(k, l3.ts.labels[l3.jumpIdx], { sm: true, size: 5 })} and ${inp(k, l3.ts.labels[l3.jumpIdx + 1], { sm: true, size: 5 })}).</span></div>`,

          `<div class="qhead"><span class="qn">3)</span><span>How much greater is the larger 3-period total (${l3.ts.labels[0]}–${l3.ts.labels[2]} vs. ${l3.ts.labels[3]}–${l3.ts.labels[5]})? ${inp(k, String(l3.diffH), { sm: true, size: 5 })} ${l3.ts.unit}</span></div>`,

          `<div class="qhead"><span class="qn">4)</span><span>Find the <b>total</b> of all 6 periods: ${inp(k, String(l3.total), { sm: true, size: 5 })} ${l3.ts.unit}. ` +
          `How many more are needed to reach a goal of <b>${l3.target} ${l3.ts.unit}</b>? ${inp(k, String(l3.needMore), { sm: true, size: 5 })} ${l3.ts.unit}</span></div>`
        ]),
        `Double-check each point's height against the y-axis before combining totals.`
      );

      return { 1: L1, 2: L2, 3: L3 };
    }
  });

  // =========================================================================
  // 6. 4.PS.2.a — Describe likelihood: impossible, unlikely, equally likely, likely, certain
  // =========================================================================

  function makeBagOrSpinnerEvent(rng, targetKind) {
    const useSpinner = rng.next() < 0.5;
    const tot = useSpinner ? rng.pick([4, 6, 8, 10, 12]) : rng.pick([6, 8, 10, 12, 16, 20]);
    let fav;
    if (targetKind === "Impossible") fav = 0;
    else if (targetKind === "Certain") fav = tot;
    else if (targetKind === "Equally likely") fav = tot / 2;
    else if (targetKind === "Unlikely") fav = rng.int(1, Math.max(1, tot / 2 - 1));
    else fav = rng.int(tot / 2 + 1, tot - 1);

    const cols = rng.shuffle(COLOR_LIST);
    const targetCol = cols[0], otherCol1 = cols[1], otherCol2 = cols[2];
    const items = [];
    for (let i = 0; i < fav; i++) items.push(targetCol);
    const rem = tot - fav;
    const rem1 = rem > 2 ? rng.int(1, rem - 1) : rem;
    for (let i = 0; i < rem1; i++) items.push(otherCol1);
    for (let i = 0; i < rem - rem1; i++) items.push(otherCol2);
    const visualItems = useSpinner ? items : rng.shuffle(items);
    const svg = useSpinner ? coloredSpinnerSvg(visualItems, 35) : bagSvg(visualItems);
    const prompt = useSpinner
      ? `Spinning <b>${targetCol} (${COLORS[targetCol].code})</b>`
      : `Picking a <b>${targetCol} (${COLORS[targetCol].code})</b> marble`;
    return {
      id: `${useSpinner ? "sp" : "bg"}-${tot}-${fav}-${targetCol}-${otherCol1}`,
      useSpinner, tot, fav, targetCol, svg, prompt,
      word: likelihoodWord(fav, tot),
      idx: likelihoodIdx(fav, tot)
    };
  }

  register({
    code: "4.PS.2.a",
    strand: "PS",
    title: "Describe Likelihood of Simple Events",
    levels: [
      "Classify Events with the 5 Likelihood Terms",
      "Number Cubes, Cards & Ordering Likelihood",
      "Changing Models to Shift Likelihood"
    ],
    build(ctx) {
      // L1: 6 cells covering all 5 likelihood words
      const targets = ctx.rng.shuffle(["Impossible", "Unlikely", "Equally likely", "Likely", "Certain", ctx.rng.pick(["Unlikely", "Likely"])]);
      const q1 = ctx.gen(6, (rng, i) => makeBagOrSpinnerEvent(rng, targets[i]));
      q1.forEach((it, i) => {
        ctx.rec(1, i + 1, `${it.prompt} (${it.fav}/${it.tot})`, it.word, "4.PS.2.a");
      });
      const L1 = S(ctx, 1, "Likelihood Words", "Impossible, Unlikely, Equally Likely, Likely, Certain",
        "Look at each spinner or marble bag. Choose the word that best describes the likelihood of the event.",
        k => grid(q1.map((it, i) => qcell(i + 1, it.prompt,
          `<div style="display:flex;align-items:center;gap:10px;width:100%">${it.svg}<div style="flex:1">${choice(k, LIKELIHOODS, it.idx)}</div></div>`
        )), 2),
        `<b>Impossible</b> = 0 chances · <b>Equally likely</b> = half the chances · <b>Certain</b> = every chance.`
      );

      // L2: 3 vlist items with numbered spinner/cards/cube + 1 ord() item ordering 4 events
      const q2 = ctx.gen(3, (rng, idx) => {
        if (idx === 0) {
          const n = rng.pick([6, 8, 10, 12]);
          const slices = range(1, n).map(String);
          const evKind = rng.pick(["even", "gt", "zero", "all"]);
          let desc, fav;
          if (evKind === "even") { desc = `spinning an <b>even</b> number`; fav = n / 2; }
          else if (evKind === "gt") { const cut = rng.int(2, n - 2); desc = `spinning a number <b>greater than ${cut}</b>`; fav = n - cut; }
          else if (evKind === "zero") { desc = `spinning the number <b>${n + 3}</b>`; fav = 0; }
          else { desc = `spinning a number <b>less than ${n + 1}</b>`; fav = n; }
          return { id: `ps2a-l2-sp-${n}-${evKind}-${fav}`, svg: spinnerSvg(slices, 36), prompt: `On this ${n}-section spinner: ${desc}`, fav, tot: n, idx: likelihoodIdx(fav, n), word: likelihoodWord(fav, n) };
        }
        const n = rng.pick([8, 10, 12, 16]);
        const labels = range(1, n).map(String);
        const cut = rng.int(2, n - 2);
        const isLess = rng.next() < 0.5;
        const fav = isLess ? cut - 1 : n - cut;
        const desc = isLess ? `drawing a card <b>less than ${cut}</b>` : `drawing a card <b>greater than ${cut}</b>`;
        return { id: `ps2a-l2-cd-${n}-${cut}-${isLess}`, svg: cardsSvg(labels, { perRow: n > 10 ? 8 : n }), prompt: `From cards 1–${n}: ${desc}`, fav, tot: n, idx: likelihoodIdx(fav, n), word: likelihoodWord(fav, n) };
      });
      q2.forEach((it, i) => ctx.rec(2, i + 1, it.prompt.replace(/<[^>]+>/g, ""), `${it.word} (${it.fav}/${it.tot})`, "4.PS.2.a"));

      const ordItem = ctx.gen(1, rng => {
        const cols = rng.shuffle(COLOR_LIST).slice(0, 4);
        const c1 = rng.int(1, 2), c2 = rng.int(4, 5), c3 = rng.int(7, 9);
        const bag = [...Array(c1).fill(cols[0]), ...Array(c2).fill(cols[1]), ...Array(c3).fill(cols[2])];
        const sorted = [
          `Pick ${cols[3]} (0)`,
          `Pick ${cols[0]} (${c1})`,
          `Pick ${cols[1]} (${c2})`,
          `Pick ${cols[2]} (${c3})`
        ];
        const shuffled = shuffleNonIdentity(rng, sorted);
        return { id: `ps2a-l2-ord-${cols.join("")}-${c1}-${c2}-${c3}`, bag: rng.shuffle(bag), sorted, shuffled };
      })[0];
      ctx.rec(2, 4, "Order the 4 marble events from least likely to most likely", ordItem.sorted.join(" → "), "4.PS.2.a");

      const L2 = S(ctx, 2, "Likelihood with Numbers & Ordering", "Spinners, Cards & Ordering Events",
        "Classify the likelihood of each event in #1–#3. In #4, drag the chips to order the events from least likely to most likely.",
        k => vlist([
          ...q2.map((it, i) =>
            `<div class="qhead"><span class="qn">${i + 1})</span><span>${it.prompt}</span></div>` +
            `<div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap">${it.svg}<div style="flex:1">${choice(k, LIKELIHOODS, it.idx)}</div></div>`
          ),
          `<div class="qhead"><span class="qn">4)</span><span>Look at the bag (${ordItem.bag.length} marbles). Order these events from <b>Least Likely → Most Likely</b>.</span></div>` +
          `<div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap">${bagSvg(ordItem.bag)}<div style="flex:1">${ord(k, ordItem.shuffled, ordItem.sorted, "Least Likely → Most Likely")}</div></div>`
        ]),
        `Compare favorable outcomes to half the total outcomes to decide between <b>Unlikely</b>, <b>Equally likely</b>, and <b>Likely</b>.`
      );

      // L3: 4 vlist items — Current likelihood + how many marbles to ADD to make Equally likely / Likely
      const q3 = ctx.gen(4, rng => {
        const cols = rng.shuffle(COLOR_LIST).slice(0, 2);
        const cA = rng.int(1, 4);
        const cB = rng.int(cA + 2, Math.min(12, cA + 7));
        const addForEqual = cB - cA;
        const bag = rng.shuffle([...Array(cA).fill(cols[0]), ...Array(cB).fill(cols[1])]);
        return {
          id: `ps2a-l3-${cols[0]}-${cols[1]}-${cA}-${cB}`,
          colA: cols[0], colB: cols[1], cA, cB, tot: cA + cB,
          addForEqual, bag,
          curWord: likelihoodWord(cA, cA + cB),
          curIdx: likelihoodIdx(cA, cA + cB)
        };
      });
      q3.forEach((it, i) => {
        ctx.rec(3, i + 1, `Bag (${it.cA} ${it.colA}, ${it.cB} ${it.colB}): likelihood & add to make equally likely`,
          `${it.curWord}; Add ${it.addForEqual} ${it.colA} marbles`, "4.PS.2.a");
      });
      const L3 = S(ctx, 3, "Changing Likelihood", "Reasoning About Outcomes in a Bag",
        "State the current likelihood of picking the given color, then find how many marbles to add so both colors are <b>equally likely</b>.",
        k => vlist(q3.map((it, i) =>
          `<div class="qhead"><span class="qn">${i + 1})</span><span>Bag has ${it.cA} ${it.colA} (${COLORS[it.colA].code}) and ${it.cB} ${it.colB} (${COLORS[it.colB].code}) marbles.</span></div>` +
          `<div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap">${bagSvg(it.bag)}` +
          `<div style="flex:1;min-width:240px;display:flex;flex-direction:column;gap:5px">` +
          `<div class="qrow"><span>a) Picking <b>${it.colA}</b> is currently:</span> ${choice(k, LIKELIHOODS, it.curIdx)}</div>` +
          `<div class="qrow"><span>b) Add how many <b>${it.colA}</b> marbles to make picking ${it.colA} <b>equally likely</b>?</span> ${inp(k, String(it.addForEqual), { sm: true, size: 4 })}</div>` +
          `</div></div>`
        )),
        `Events are <b>equally likely</b> when both outcomes have the exact same number of marbles.`
      );

      return { 1: L1, 2: L2, 3: L3 };
    }
  });

  // =========================================================================
  // 7. 4.PS.2.b — Model and list all possible outcomes (up to 24 outcomes)
  // =========================================================================

  register({
    code: "4.PS.2.b",
    strand: "PS",
    title: "Model & List Possible Outcomes (≤ 24)",
    levels: [
      "Count & List Simple Sample Spaces",
      "Outcomes up to 24 (Spinners, Cards & Bags)",
      "Match Models & Count Favorable Outcomes"
    ],
    build(ctx) {
      // L1: 6 cells — simple models up to 12 outcomes
      const q1 = ctx.gen(6, (rng, idx) => {
        if (idx % 3 === 0) {
          const n = rng.pick([4, 5, 6, 8]);
          const useLetters = rng.next() < 0.5;
          const slices = useLetters ? "ABCDEFGH".slice(0, n).split("") : range(1, n).map(String);
          const goodList = slices.join(", ");
          const badList = slices.slice(0, n - 1).join(", ");
          const badList2 = [...slices, useLetters ? "Z" : String(n + 1)].join(", ");
          const opts = rng.shuffle([goodList, badList, badList2]);
          return { id: `ps2b-l1-sp-${n}-${useLetters}`, svg: spinnerSvg(slices, 36), prompt: `Spin this spinner once.`, tot: n, opts, ans: opts.indexOf(goodList), listStr: goodList };
        } else if (idx % 3 === 1) {
          const n = rng.pick([5, 6, 7, 8]);
          const start = rng.int(1, 5);
          const cards = range(start, start + n - 1).map(String);
          const goodList = cards.join(", ");
          const badList = range(1, n).map(String).join(", ");
          const badList2 = cards.slice(1).join(", ");
          const opts = rng.shuffle(goodList === badList ? [goodList, badList2, [...cards, String(start + n)].join(", ")] : [goodList, badList, badList2]);
          return { id: `ps2b-l1-cd-${n}-${start}`, svg: cardsSvg(cards), prompt: `Pick one card without looking.`, tot: n, opts, ans: opts.indexOf(goodList), listStr: goodList };
        } else {
          const cols = rng.shuffle(COLOR_LIST).slice(0, 3);
          const c1 = rng.int(2, 4), c2 = rng.int(2, 4), c3 = rng.int(1, 3);
          const tot = c1 + c2 + c3;
          const bag = rng.shuffle([...Array(c1).fill(cols[0]), ...Array(c2).fill(cols[1]), ...Array(c3).fill(cols[2])]);
          const goodList = cols.join(", ");
          const badList = cols.slice(0, 2).join(", ");
          const extra = COLOR_LIST.find(c => !cols.includes(c));
          const badList2 = [...cols, extra].join(", ");
          const opts = rng.shuffle([goodList, badList, badList2]);
          return { id: `ps2b-l1-bg-${cols.join("")}-${tot}`, svg: bagSvg(bag), prompt: `Pick one marble from the bag.`, tot, opts, ans: opts.indexOf(goodList), listStr: goodList, isBag: true };
        }
      });
      q1.forEach((it, i) => {
        ctx.rec(1, i + 1, `${it.prompt} (${it.tot} total)`, `Total: ${it.tot}; Possible outcomes: ${it.listStr}`, "4.PS.2.b");
      });
      const L1 = S(ctx, 1, "List All Possible Outcomes", "Sample Spaces for Spinners, Cards & Bags",
        "Write the total number of outcomes (items/sections) and choose the complete list of possible outcomes.",
        k => grid(q1.map((it, i) => qcell(i + 1, it.prompt,
          `<div style="display:flex;align-items:center;gap:10px;width:100%">${it.svg}<div style="flex:1;display:flex;flex-direction:column;gap:4px">` +
          `<div class="qrow"><span>Total ${it.isBag ? "marbles" : "outcomes"}:</span> ${inp(k, String(it.tot), { sm: true, size: 3 })}</div>` +
          `<div class="small">Possible ${it.isBag ? "colors" : "outcomes"}:</div>${choice(k, it.opts, it.ans)}</div></div>`
        )), 2),
        `Count every equal section, card, or marble for the total; list every distinct result for the possible outcomes.`
      );

      // L2: 4 cells — Up to 24 outcomes: total outcomes + favorable count for a described event
      const q2 = ctx.gen(4, (rng, idx) => {
        if (idx % 2 === 0) {
          const n = rng.pick([12, 15, 16, 18, 20, 24]);
          const cards = range(1, n).map(String);
          const ev = rng.pick(["even", "mult3", "gt", "lt"]);
          let evDesc, fav;
          if (ev === "even") { evDesc = "an even number"; fav = Math.floor(n / 2); }
          else if (ev === "mult3") { evDesc = "a multiple of 3"; fav = Math.floor(n / 3); }
          else if (ev === "gt") { const c = rng.int(Math.floor(n / 2), n - 3); evDesc = `greater than ${c}`; fav = n - c; }
          else { const c = rng.int(4, Math.floor(n / 2) + 2); evDesc = `less than ${c}`; fav = c - 1; }
          return {
            id: `ps2b-l2-cd-${n}-${ev}-${fav}`,
            svg: cardsSvg(cards, { perRow: n > 16 ? 8 : Math.ceil(n / 2), cw: 21, ch: 22 }),
            title: `Number Cards 1 to ${n}`,
            tot: n, evDesc, fav
          };
        } else {
          const cols = rng.shuffle(COLOR_LIST).slice(0, 3);
          const c1 = rng.int(3, 8), c2 = rng.int(3, 8), c3 = rng.int(2, 6);
          const tot = Math.min(24, c1 + c2 + c3);
          const adj3 = tot - c1 - c2;
          const bag = rng.shuffle([...Array(c1).fill(cols[0]), ...Array(c2).fill(cols[1]), ...Array(adj3).fill(cols[2])]);
          const askNot = rng.next() < 0.45;
          const evDesc = askNot ? `NOT ${cols[0]} (${COLORS[cols[0]].code})` : `${cols[0]} (${COLORS[cols[0]].code})`;
          const fav = askNot ? (tot - c1) : c1;
          return {
            id: `ps2b-l2-bg-${cols.join("")}-${c1}-${c2}-${adj3}-${askNot}`,
            svg: bagSvg(bag, { cols: 6, mr: 7.5 }),
            title: `Marble Bag (${tot} marbles)`,
            tot, evDesc, fav
          };
        }
      });
      q2.forEach((it, i) => {
        ctx.rec(2, i + 1, `${it.title}: total & favorable for ${it.evDesc}`, `Total = ${it.tot}; Favorable = ${it.fav}`, "4.PS.2.b");
      });
      const L2 = S(ctx, 2, "Count Outcomes up to 24", "Total Outcomes & Favorable Outcomes",
        "Find the total number of equally likely outcomes (up to 24) and count how many outcomes match the given event.",
        k => grid(q2.map((it, i) => qcell(i + 1, `<b>${it.title}</b>`,
          it.svg +
          `<div class="qrow"><span>a) Total possible outcomes:</span> ${inp(k, String(it.tot), { sm: true, size: 4 })}</div>` +
          `<div class="qrow"><span>b) Favorable outcomes for <b>${it.evDesc}</b>:</span> ${inp(k, String(it.fav), { sm: true, size: 4 })}</div>`
        )), 2),
        `Total outcomes = all equally likely items (≤ 24). Favorable outcomes = only the ones that match the event.`
      );

      // L3: Match 4 experiments (≤ 24 outcomes) to sample-space sizes + 2 counting items
      const expPool = [
        { l: "Rolling a standard 6-sided number cube", r: "6 outcomes (1, 2, 3, 4, 5, 6)", tot: 6 },
        { l: "Spinning a spinner with 8 equal sections", r: "8 outcomes", tot: 8 },
        { l: "Drawing a card from a deck numbered 1 to 12", r: "12 outcomes (1 through 12)", tot: 12 },
        { l: "Picking a tile from the letters A through T", r: "20 outcomes (20 letters)", tot: 20 },
        { l: "Choosing a marble from 9 red, 8 blue, and 7 green", r: "24 outcomes (9 + 8 + 7)", tot: 24 },
        { l: "Spinning a 10-section wheel numbered 1 to 10", r: "10 outcomes (1 through 10)", tot: 10 },
        { l: "Picking a cube from 5 red, 6 yellow, and 4 blue", r: "15 outcomes (5 + 6 + 4)", tot: 15 },
        { l: "Drawing from cards numbered 1 to 18", r: "18 outcomes (1 through 18)", tot: 18 }
      ];
      const chosenExp = ctx.fresh(expPool, 4, x => x.l);
      const mObj = buildMatch(ctx.rng, chosenExp);
      ctx.rec(3, 1, "Match each probability model to its total number of outcomes", mObj.plainAns, "4.PS.2.b");

      const wordCnt = ctx.gen(2, rng => {
        const n = rng.pick([16, 18, 20, 24]);
        const d = rng.pick([2, 3, 4, 5]);
        const mults = range(1, n).filter(x => x % d === 0);
        const cut = rng.int(Math.floor(n / 2), n - 4);
        const gt = n - cut;
        return { id: `ps2b-l3-w-${n}-${d}-${cut}`, n, d, multCnt: mults.length, cut, gt };
      });
      wordCnt.forEach((it, i) => {
        ctx.rec(3, i + 2, `Cards 1–${it.n}: multiples of ${it.d} & greater than ${it.cut}`,
          `${it.multCnt} multiples of ${it.d}; ${it.gt} greater than ${it.cut}`, "4.PS.2.b");
      });

      const L3 = S(ctx, 3, "Organize Sample Spaces (≤ 24)", "Matching Models & Counting Outcomes",
        "Connect each experiment to its sample space size in #1. Then count favorable outcomes for the card sets in #2–#3.",
        k => `<div class="part"><span>1) Match Models to Total Outcomes</span><span class="pd">Click a model on the left, then its matching outcome count on the right.</span></div>` +
          match(k, mObj.leftHtml, mObj.rightHtml, mObj.perm) +
          `<div class="part"><span>Count Favorable Outcomes</span><span class="pd">List carefully in your head or on scratch paper.</span></div>` +
          vlist(wordCnt.map((it, idx) =>
            `<div class="qhead"><span class="qn">${idx + 2})</span><span>A bag holds <b>${it.n} cards</b> numbered 1 through ${it.n}.</span></div>` +
            `<div class="qrow"><span>a) How many outcomes are <b>multiples of ${it.d}</b>?</span> ${inp(k, String(it.multCnt), { sm: true, size: 4 })} ` +
            `<span>b) How many outcomes are <b>greater than ${it.cut}</b>?</span> ${inp(k, String(it.gt), { sm: true, size: 4 })}</div>`
          )),
        `Every Grade 4 probability model has at most <b>24 equally likely outcomes</b>.`
      );

      return { 1: L1, 2: L2, 3: L3 };
    }
  });

  // =========================================================================
  // 8. 4.PS.2.c — Write probability of a simple event as a fraction between 0 and 1
  // =========================================================================

  register({
    code: "4.PS.2.c",
    strand: "PS",
    title: "Write Probability as a Fraction",
    levels: [
      "Fractional Probability from Spinners & Bags",
      "Cards, Number Cubes & 'Not' Events (≤ 24)",
      "Compare Probabilities & Find Missing Counts"
    ],
    build(ctx) {
      // L1: 6 cells — spinner / bag -> write P(event) as a fraction
      const q1 = ctx.gen(6, (rng, idx) => {
        if (idx % 2 === 0) {
          const tot = rng.pick([4, 5, 6, 8, 10]);
          const fav = rng.int(1, tot - 1);
          const cols = rng.shuffle(COLOR_LIST).slice(0, 3);
          const rem = tot - fav;
          const r1 = rem > 1 ? rng.int(1, rem - 1) : rem;
          const slices = [...Array(fav).fill(cols[0]), ...Array(r1).fill(cols[1]), ...Array(rem - r1).fill(cols[2])];
          const p = probInfo(fav, tot);
          return { id: `ps2c-l1-sp-${tot}-${fav}-${cols[0]}`, svg: coloredSpinnerSvg(slices, 36), prompt: `Find <b>P(${cols[0]})</b>`, p };
        } else {
          const tot = rng.pick([5, 6, 8, 10, 12]);
          const fav = rng.int(0, tot);
          const cols = rng.shuffle(COLOR_LIST).slice(0, 3);
          const rem = tot - fav;
          const r1 = rem > 1 ? rng.int(1, rem - 1) : rem;
          const bag = rng.shuffle([...Array(fav).fill(cols[0]), ...Array(r1).fill(cols[1]), ...Array(rem - r1).fill(cols[2])]);
          const p = probInfo(fav, tot);
          return { id: `ps2c-l1-bg-${tot}-${fav}-${cols[0]}`, svg: bagSvg(bag), prompt: `Find <b>P(${cols[0]})</b>`, p };
        }
      });
      q1.forEach((it, i) => ctx.rec(1, i + 1, `${it.prompt.replace(/<[^>]+>/g, "")} (${it.p.fav}/${it.p.tot})`, it.p.plain, "4.PS.2.c"));
      const L1 = S(ctx, 1, "Probability as a Fraction", "Favorable Outcomes Over Total Outcomes",
        "Write the probability of each event as a fraction between 0 and 1 (for example, 3/8).",
        k => grid(q1.map((it, i) => qcell(i + 1, it.prompt,
          `<div style="display:flex;align-items:center;gap:12px;width:100%">${it.svg}<div class="qrow"><span>Probability =</span> ${inp(k, it.p.accept, { disp: it.p.disp, size: 7 })}</div></div>`
        )), 2),
        `Probability = ${frac("favorable outcomes", "total outcomes")}. Example: 3 blue out of 8 equal parts → ${frac(3, 8)}.`
      );

      // L2: 6 cells — Up to 24 outcomes: numbered spinner, cards, "not" events
      const q2 = ctx.gen(6, (rng, idx) => {
        if (idx % 3 === 0) {
          const n = rng.pick([6, 8, 10, 12]);
          const slices = range(1, n).map(String);
          const mode = rng.pick(["even", "lt", "gt"]);
          let desc, fav;
          if (mode === "even") { desc = "P(even)"; fav = n / 2; }
          else if (mode === "lt") { const c = rng.int(3, n - 1); desc = `P(less than ${c})`; fav = c - 1; }
          else { const c = rng.int(2, n - 2); desc = `P(greater than ${c})`; fav = n - c; }
          const p = probInfo(fav, n);
          return { id: `ps2c-l2-sp-${n}-${mode}-${fav}`, svg: spinnerSvg(slices, 35), prompt: `Spinner 1–${n}: Find <b>${desc}</b>`, p };
        } else if (idx % 3 === 1) {
          const n = rng.pick([10, 12, 15, 16, 20, 24]);
          const d = rng.pick([2, 3, 4, 5]);
          const fav = Math.floor(n / d);
          const p = probInfo(fav, n);
          return { id: `ps2c-l2-cd-${n}-${d}`, svg: null, prompt: `Cards numbered <b>1 to ${n}</b>. Find <b>P(multiple of ${d})</b>.`, p };
        } else {
          const cols = rng.shuffle(COLOR_LIST).slice(0, 3);
          const c1 = rng.int(2, 7), c2 = rng.int(2, 7), c3 = rng.int(2, 7);
          const tot = Math.min(24, c1 + c2 + c3);
          const adj3 = tot - c1 - c2;
          const fav = tot - c1;
          const p = probInfo(fav, tot);
          return { id: `ps2c-l2-not-${cols[0]}-${c1}-${c2}-${adj3}`, svg: null, prompt: `A bag has <b>${c1} ${cols[0]}</b>, <b>${c2} ${cols[1]}</b>, and <b>${adj3} ${cols[2]}</b> cubes. Find <b>P(NOT ${cols[0]})</b>.`, p };
        }
      });
      q2.forEach((it, i) => ctx.rec(2, i + 1, it.prompt.replace(/<[^>]+>/g, ""), it.p.plain, "4.PS.2.c"));
      const L2 = S(ctx, 2, "Fractional Probability (≤ 24 Outcomes)", "Numbers, Multiples & Complementary Events",
        "Write the probability of each event as a fraction between 0 and 1.",
        k => grid(q2.map((it, i) => qcell(i + 1, it.prompt,
          (it.svg ? `<div style="display:flex;align-items:center;gap:10px">${it.svg}<div>${inp(k, it.p.accept, { disp: it.p.disp, size: 7 })}</div></div>`
            : `<div class="qrow"><span>Probability =</span> ${inp(k, it.p.accept, { disp: it.p.disp, size: 7 })}</div>`)
        )), 2),
        `For <b>P(NOT Red)</b>, count all outcomes that are <i>not</i> Red and divide by the total outcomes.`
      );

      // L3: 2 compare-two-bags items + 2 reverse-count items
      const cmpItems = ctx.gen(2, rng => {
        const col = rng.pick(COLOR_LIST);
        const other = COLOR_LIST.find(c => c !== col);
        const tA = rng.pick([6, 8, 10, 12]), fA = rng.int(1, tA - 1);
        const tB = rng.pick([6, 8, 10, 12]), fB = rng.int(1, tB - 1);
        if (fA * tB === fB * tA) return null;
        const pA = probInfo(fA, tA), pB = probInfo(fB, tB);
        const better = fA * tB > fB * tA ? 0 : 1;
        return { id: `ps2c-l3-cmp-${col}-${fA}/${tA}-${fB}/${tB}`, col, other, tA, fA, tB, fB, pA, pB, better };
      });
      const revItems = ctx.gen(2, rng => {
        const col = rng.pick(COLOR_LIST);
        const den = rng.pick([3, 4, 5, 6, 8]);
        const mult = rng.int(2, Math.floor(24 / den));
        const tot = den * mult;
        const num = rng.int(1, den - 1);
        if (gcd(num, den) !== 1) return null;
        const fav = num * mult;
        const notFav = tot - fav;
        return { id: `ps2c-l3-rev-${col}-${num}/${den}-${tot}`, col, num, den, tot, fav, notFav };
      });
      cmpItems.forEach((it, i) => ctx.rec(3, i + 1, `Compare Bag A (${it.fA}/${it.tA}) vs Bag B (${it.fB}/${it.tB})`, `Bag A: ${it.pA.plain}; Bag B: ${it.pB.plain}; Better: ${it.better === 0 ? "Bag A" : "Bag B"}`, "4.PS.2.c"));
      revItems.forEach((it, i) => ctx.rec(3, i + 3, `${it.tot} marbles, P(${it.col}) = ${it.num}/${it.den}`, `${it.fav} ${it.col}; ${it.notFav} not ${it.col}`, "4.PS.2.c"));

      const L3 = S(ctx, 3, "Compare & Apply Probabilities", "Comparing Fractions & Finding Counts",
        "In #1–#2, find both probabilities and choose the bag with the greater chance. In #3–#4, use equivalent fractions to find exact counts.",
        k => vlist([
          ...cmpItems.map((it, i) =>
            `<div class="qhead"><span class="qn">${i + 1})</span><span><b>Bag A</b> has ${it.fA} ${it.col} and ${it.tA - it.fA} ${it.other} marbles. <b>Bag B</b> has ${it.fB} ${it.col} and ${it.tB - it.fB} ${it.other} marbles.</span></div>` +
            `<div class="qrow"><span>P(${it.col}) in Bag A:</span> ${inp(k, it.pA.accept, { disp: it.pA.disp, sm: true, size: 6 })} ` +
            `<span>Bag B:</span> ${inp(k, it.pB.accept, { disp: it.pB.disp, sm: true, size: 6 })} ` +
            `<span>Greater chance:</span> ${choice(k, ["Bag A", "Bag B"], it.better)}</div>`
          ),
          ...revItems.map((it, i) =>
            `<div class="qhead"><span class="qn">${i + 3})</span><span>A jar has <b>${it.tot} marbles</b>. The probability of picking a <b>${it.col}</b> marble is ${frac(it.num, it.den)}.</span></div>` +
            `<div class="qrow"><span>How many ${it.col} marbles?</span> ${inp(k, String(it.fav), { sm: true, size: 4 })} ` +
            `<span>How many are NOT ${it.col}?</span> ${inp(k, String(it.notFav), { sm: true, size: 4 })}</div>`
          )
        ]),
        `To find the count from ${frac(3, 4)} of 20 marbles: ${frac(3, 4)} = ${frac(15, 20)}, so <b>15 marbles</b>.`
      );

      return { 1: L1, 2: L2, 3: L3 };
    }
  });

  // =========================================================================
  // 9. 4.PS.2.d — Relate fractional probability (0 to 1) to likelihood terms
  // =========================================================================

  register({
    code: "4.PS.2.d",
    strand: "PS",
    title: "Connect Probability Fractions & Likelihood Words",
    levels: [
      "Match Fractions to Likelihood Words",
      "Benchmarks (0, 1/2, 1) & Ordering Probabilities",
      "Build Fractions & Stories for Likelihoods"
    ],
    build(ctx) {
      // L1: Probability line banner + match() 5 fractions to 5 likelihood words + 1 quick benchmark question
      const l1Data = ctx.gen(1, rng => {
        const d0 = rng.pick([6, 8, 10, 12]);
        const dU = rng.pick([8, 10, 12, 16, 20]), nU = rng.int(1, Math.floor(dU / 2) - 1);
        const dE = rng.pick([4, 6, 8, 10, 12, 16, 20, 24]), nE = dE / 2;
        const dL = rng.pick([8, 10, 12, 16, 20]), nL = rng.int(Math.floor(dL / 2) + 1, dL - 1);
        const d1 = rng.pick([6, 8, 10, 12]);
        const pairs = [
          { l: `${frac(0, d0)} <span class="small">(= 0)</span>`, r: "Impossible" },
          { l: frac(nU, dU), r: "Unlikely" },
          { l: frac(nE, dE), r: "Equally likely" },
          { l: frac(nL, dL), r: "Likely" },
          { l: `${frac(d1, d1)} <span class="small">(= 1)</span>`, r: "Certain" }
        ];
        const mObj = buildMatch(rng, pairs);
        const bDen = rng.pick([10, 12, 16, 20]);
        const bNum = rng.pick([1, bDen / 2, bDen - 1]);
        const bAns = bNum === 1 ? 0 : bNum === bDen / 2 ? 1 : 2;
        return {
          id: `ps2d-l1-${d0}-${nU}/${dU}-${nE}/${dE}-${nL}/${dL}-${bNum}/${bDen}`,
          mObj, bNum, bDen, bAns
        };
      })[0];
      ctx.rec(1, 1, "Match each probability fraction to its likelihood word", l1Data.mObj.plainAns, "4.PS.2.d");
      ctx.rec(1, 2, `Which benchmark (0, 1/2, 1) is ${l1Data.bNum}/${l1Data.bDen} closest to?`, ["0 (Impossible)", "1/2 (Equally likely)", "1 (Certain)"][l1Data.bAns], "4.PS.2.d");

      const L1 = S(ctx, 1, "Fractions & Likelihood Words", "Connecting 0, 1/2, and 1 to Likelihood",
        "Use the probability number line to match each fraction to its likelihood term, then answer #2.",
        k => `<div style="display:flex;justify-content:center">${probLineSvg({ w: 460 })}</div>` +
          `<div class="part"><span>1) Match Fractions to Likelihood Terms</span><span class="pd">Click a fraction on the left, then its matching word on the right.</span></div>` +
          match(k, l1Data.mObj.leftHtml, l1Data.mObj.rightHtml, l1Data.mObj.perm) +
          `<div class="vitem"><div class="qhead"><span class="qn">2)</span><span>Which benchmark is ${frac(l1Data.bNum, l1Data.bDen)} closest to?</span></div>` +
          choice(k, ["0 (Impossible)", "1/2 (Equally likely)", "1 (Certain)"], l1Data.bAns) + `</div>`,
        `Between <b>0 and 1/2</b> is <b>Unlikely</b>; equal to <b>1/2</b> is <b>Equally likely</b>; between <b>1/2 and 1</b> is <b>Likely</b>.`
      );

      // L2: 3 classification items + 2 ord() ordering items
      const clsItems = ctx.gen(3, (rng, idx) => {
        const d = rng.pick([8, 10, 12, 16, 18, 20, 24]);
        const kind = idx === 0 ? rng.pick(["Unlikely", "Likely"]) : idx === 1 ? "Equally likely" : rng.pick(["Impossible", "Certain", "Unlikely", "Likely"]);
        let n;
        if (kind === "Impossible") n = 0;
        else if (kind === "Certain") n = d;
        else if (kind === "Equally likely") n = d / 2;
        else if (kind === "Unlikely") n = rng.int(1, d / 2 - 1);
        else n = rng.int(d / 2 + 1, d - 1);
        const cmpAns = n * 2 < d ? 0 : n * 2 === d ? 1 : 2;
        return { id: `ps2d-l2-c-${n}/${d}`, n, d, word: likelihoodWord(n, d), wIdx: likelihoodIdx(n, d), cmpAns };
      });
      const ordItems = ctx.gen(2, rng => {
        const d = rng.pick([8, 10, 12, 16, 20, 24]);
        const n1 = rng.int(1, Math.floor(d / 2) - 1);
        const n2 = d / 2;
        const n3 = rng.int(Math.floor(d / 2) + 1, d - 1);
        const vals = [
          { str: `0`, v: 0 },
          { str: `${n1}/${d}`, v: n1 / d },
          { str: `${n2}/${d}`, v: 0.5 },
          { str: `${n3}/${d}`, v: n3 / d },
          { str: `1`, v: 1 }
        ];
        const pick4 = rng.shuffle(vals).slice(0, 4).sort((a, b) => a.v - b.v);
        const sorted = pick4.map(x => x.str);
        const shuffled = shuffleNonIdentity(rng, sorted);
        return { id: `ps2d-l2-o-${d}-${sorted.join(",")}`, sorted, shuffled };
      });
      clsItems.forEach((it, i) => ctx.rec(2, i + 1, `Classify ${it.n}/${it.d}`, `${it.word} (${["< 1/2", "= 1/2", "> 1/2"][it.cmpAns]})`, "4.PS.2.d"));
      ordItems.forEach((it, i) => ctx.rec(2, i + 4, `Order probabilities: ${it.shuffled.join(", ")}`, it.sorted.join(" → "), "4.PS.2.d"));

      const L2 = S(ctx, 2, "Benchmarks & Ordering Probabilities", "Comparing Fractions to 0, 1/2, and 1",
        "In #1–#3, compare each probability to 1/2 and select its likelihood word. In #4–#5, order the probabilities from least likely to most likely.",
        k => vlist([
          ...clsItems.map((it, i) =>
            `<div class="qhead"><span class="qn">${i + 1})</span><span>Probability = ${frac(it.n, it.d)}</span></div>` +
            `<div class="qrow"><span>Compare to 1/2:</span> ${choice(k, ["Less than 1/2", "Equal to 1/2", "Greater than 1/2"], it.cmpAns)} ` +
            `<span>Likelihood:</span> ${choice(k, LIKELIHOODS, it.wIdx)}</div>`
          ),
          ...ordItems.map((it, i) =>
            `<div class="qhead"><span class="qn">${i + 4})</span><span>Order these probabilities from <b>Least Likely → Most Likely</b>:</span></div>` +
            ord(k, it.shuffled, it.sorted, "Least Likely → Most Likely")
          )
        ]),
        `Compare the numerator to half of the denominator: for ${frac(5, 12)}, half of 12 is 6, and 5 &lt; 6, so ${frac(5, 12)} is <b>Unlikely</b>.`
      );

      // L3: 4 vlist items — Build numerators for target likelihoods & connect stories
      const q3a = ctx.gen(2, rng => {
        const d = rng.pick([6, 8, 10, 12, 16, 20, 24]);
        const half = d / 2;
        const askLikely = rng.next() < 0.5;
        const goodN = askLikely ? rng.int(half + 1, d - 1) : rng.int(1, half - 1);
        const bad1 = askLikely ? rng.int(1, half - 1) : rng.int(half + 1, d - 1);
        const bad2 = half;
        const opts = rng.shuffle([`${goodN}/${d}`, `${bad1}/${d}`, `${bad2}/${d}`, `0/${d}`]);
        return { id: `ps2d-l3-a-${d}-${askLikely}-${goodN}`, d, half, askLikely, goodN, opts, ans: opts.indexOf(`${goodN}/${d}`) };
      });
      const q3b = ctx.gen(2, rng => {
        const tot = rng.pick([8, 10, 12, 16, 20, 24]);
        const fav = rng.int(1, tot - 1);
        const col = rng.pick(COLOR_LIST);
        const other = COLOR_LIST.find(c => c !== col);
        const p = probInfo(fav, tot);
        return { id: `ps2d-l3-b-${tot}-${fav}-${col}`, tot, fav, col, other, p, word: likelihoodWord(fav, tot), wIdx: likelihoodIdx(fav, tot) };
      });
      q3a.forEach((it, i) => ctx.rec(3, i + 1, `Denominator ${it.d}: Impossible/Equally likely/Certain & ${it.askLikely ? "Likely" : "Unlikely"}`, `0, ${it.half}, ${it.d}; ${it.goodN}/${it.d}`, "4.PS.2.d"));
      q3b.forEach((it, i) => ctx.rec(3, i + 3, `Bag (${it.fav} ${it.col}, ${it.tot - it.fav} ${it.other})`, `${it.p.plain}; ${it.word}`, "4.PS.2.d"));

      const L3 = S(ctx, 3, "Reason with Probability Benchmarks", "Constructing Fractions for Target Likelihoods",
        "Complete each probability numerator using benchmarks 0, 1/2, and 1, then connect stories to fractions and likelihood words.",
        k => vlist([
          ...q3a.map((it, i) =>
            `<div class="qhead"><span class="qn">${i + 1})</span><span>An experiment has <b>${it.d} equally likely outcomes</b>.</span></div>` +
            `<div class="qrow"><span>Numerator for <b>Impossible</b>:</span> ${inp(k, "0", { sm: true, size: 3 })} ` +
            `<span><b>Equally likely</b>:</span> ${inp(k, String(it.half), { sm: true, size: 3 })} ` +
            `<span><b>Certain</b>:</span> ${inp(k, String(it.d), { sm: true, size: 3 })}</div>` +
            `<div class="qrow"><span>Which fraction is <b>${it.askLikely ? "Likely" : "Unlikely"}</b>?</span> ${choice(k, it.opts, it.ans)}</div>`
          ),
          ...q3b.map((it, i) =>
            `<div class="qhead"><span class="qn">${i + 3})</span><span>A bag contains <b>${it.fav} ${it.col}</b> and <b>${it.tot - it.fav} ${it.other}</b> cubes.</span></div>` +
            `<div class="qrow"><span>P(${it.col}) =</span> ${inp(k, it.p.accept, { disp: it.p.disp, sm: true, size: 6 })} ` +
            `<span>Likelihood:</span> ${choice(k, LIKELIHOODS, it.wIdx)}</div>`
          )
        ]),
        `For <b>d</b> total outcomes, <b>Equally likely</b> always has numerator <b>d ÷ 2</b>.`
      );

      return { 1: L1, 2: L2, 3: L3 };
    }
  });

  // =========================================================================
  // 10. 4.PS.2.e — Create or match a model/story to a given probability
  // =========================================================================

  register({
    code: "4.PS.2.e",
    strand: "PS",
    title: "Create or Match Models to a Probability",
    levels: [
      "Choose a Model Matching a Target Probability",
      "Build a Spinner or Bag for a Given Probability",
      "Modify Models & Match Stories to Probabilities"
    ],
    build(ctx) {
      // L1: 4 cells — Given target probability, choose the matching spinner/bag out of 3 options
      const q1 = ctx.gen(4, rng => {
        const col = rng.pick(COLOR_LIST);
        const oth = COLOR_LIST.find(c => c !== col);
        const spec = rng.pick([
          { num: 1, den: 2, tot: 6, fav: 3 },
          { num: 1, den: 2, tot: 8, fav: 4 },
          { num: 1, den: 4, tot: 8, fav: 2 },
          { num: 3, den: 4, tot: 8, fav: 6 },
          { num: 1, den: 3, tot: 6, fav: 2 },
          { num: 2, den: 3, tot: 6, fav: 4 },
          { num: 3, den: 8, tot: 8, fav: 3 },
          { num: 5, den: 8, tot: 8, fav: 5 },
          { num: 0, den: 6, tot: 6, fav: 0 },
          { num: 1, den: 1, tot: 6, fav: 6 }
        ]);
        const d1 = (spec.fav + 1) % (spec.tot + 1);
        const d2 = (spec.fav + 2) % (spec.tot + 1);
        if (d1 === spec.fav || d2 === spec.fav || d1 === d2) return null;
        const useSpinner = rng.next() < 0.5;
        const makeDesc = (f) => useSpinner
          ? `${spec.tot}-section spinner: ${f} ${col}, ${spec.tot - f} ${oth}`
          : `Bag of ${spec.tot}: ${f} ${col}, ${spec.tot - f} ${oth}`;
        const opts = rng.shuffle([
          { txt: makeDesc(spec.fav), ok: true },
          { txt: makeDesc(d1), ok: false },
          { txt: makeDesc(d2), ok: false }
        ]);
        const targetDisp = spec.num === 0 ? "0 (Impossible)" : spec.num === spec.den ? "1 (Certain)" : frac(spec.num, spec.den);
        const targetPlain = spec.num === 0 ? "0" : spec.num === spec.den ? "1" : `${spec.num}/${spec.den}`;
        return {
          id: `ps2e-l1-${col}-${spec.num}/${spec.den}-${spec.tot}-${useSpinner}`,
          col, targetDisp, targetPlain, opts, ans: opts.findIndex(o => o.ok)
        };
      });
      q1.forEach((it, i) => ctx.rec(1, i + 1, `Model for P(${it.col}) = ${it.targetPlain}`, it.opts[it.ans].txt, "4.PS.2.e"));
      const L1 = S(ctx, 1, "Match Models to Probabilities", "Choosing a Spinner or Bag",
        "Choose the spinner or marble bag that matches the given probability.",
        k => grid(q1.map((it, i) => qcell(i + 1, `Target: <b>P(${it.col}) = ${it.targetDisp}</b>`,
          choice(k, it.opts.map(o => o.txt), it.ans)
        )), 2),
        `Check equivalent fractions: a bag with 2 Red out of 8 total has P(Red) = ${frac(2, 8)} = ${frac(1, 4)}.`
      );

      // L2: 6 cells — Given total ≤ 24 and target probability, compute exact count to color/put in bag
      const q2 = ctx.gen(6, rng => {
        const col = rng.pick(COLOR_LIST);
        const oth = COLOR_LIST.find(c => c !== col);
        const den = rng.pick([2, 3, 4, 5, 6, 8]);
        const mult = rng.int(1, Math.floor(24 / den));
        const tot = den * mult;
        if (tot < 4) return null;
        const num = rng.int(0, den);
        if (num > 0 && num < den && gcd(num, den) !== 1) return null;
        const fav = num * mult;
        const rem = tot - fav;
        const kind = rng.pick(["spinner", "bag"]);
        const targetDisp = num === 0 ? "0" : num === den ? "1" : frac(num, den);
        const targetPlain = num === 0 ? "0" : num === den ? "1" : `${num}/${den}`;
        return { id: `ps2e-l2-${kind}-${col}-${num}/${den}-${tot}`, col, oth, tot, fav, rem, kind, targetDisp, targetPlain };
      });
      q2.forEach((it, i) => ctx.rec(2, i + 1, `Design ${it.kind} (${it.tot} total) with P(${it.col}) = ${it.targetPlain}`, `${it.fav} ${it.col}, ${it.rem} ${it.oth}`, "4.PS.2.e"));
      const L2 = S(ctx, 2, "Design a Probability Model", "Building Spinners & Bags (≤ 24 Outcomes)",
        "Find how many sections or marbles of each color are needed to match each target probability.",
        k => grid(q2.map((it, i) => qcell(i + 1,
          `Build a <b>${it.kind === "spinner" ? `${it.tot}-section spinner` : `bag of ${it.tot} marbles`}</b> so <b>P(${it.col}) = ${it.targetDisp}</b>.`,
          `<div class="qrow"><span>${it.col}:</span> ${inp(k, String(it.fav), { sm: true, size: 4 })} ` +
          `<span>${it.oth}:</span> ${inp(k, String(it.rem), { sm: true, size: 4 })}</div>`
        )), 2),
        `Find an equivalent fraction with the given total as the denominator: ${frac(1, 3)} of 12 = ${frac(4, 12)} → <b>4</b> and <b>8</b>.`
      );

      // L3: Match 4 probabilities to 4 story models + 2 modify-a-bag problems
      const mPairs = ctx.gen(4, (rng, idx) => {
        const specs = [
          { num: 0, den: 1, disp: "0", mult: 8 },
          { num: 1, den: 4, disp: frac(1, 4), mult: rng.pick([2, 3, 4, 5]) },
          { num: 1, den: 2, disp: frac(1, 2), mult: rng.pick([3, 4, 5, 6, 8]) },
          { num: 3, den: 4, disp: frac(3, 4), mult: rng.pick([2, 3, 4, 5]) },
          { num: 1, den: 3, disp: frac(1, 3), mult: rng.pick([2, 3, 4, 6]) },
          { num: 2, den: 3, disp: frac(2, 3), mult: rng.pick([2, 3, 4, 6]) },
          { num: 1, den: 1, disp: "1", mult: rng.pick([6, 8, 10, 12]) }
        ];
        const sp = specs[idx === 0 ? 0 : idx === 1 ? rng.pick([1, 4]) : idx === 2 ? 2 : rng.pick([3, 5, 6])];
        const col = rng.pick(COLOR_LIST), oth = COLOR_LIST.find(c => c !== col);
        const tot = sp.den * sp.mult, fav = sp.num * sp.mult;
        const story = `Bag of ${tot}: ${fav} ${col}, ${tot - fav} ${oth}`;
        return { id: `ps2e-l3m-${idx}-${sp.num}/${sp.den}-${tot}`, l: `P(${col}) = ${sp.disp}`, r: story };
      });
      const mObj = buildMatch(ctx.rng, mPairs);
      ctx.rec(3, 1, "Match each target probability to the model that produces it", mObj.plainAns, "4.PS.2.e");

      const modItems = ctx.gen(2, rng => {
        const col = rng.pick(COLOR_LIST), oth = COLOR_LIST.find(c => c !== col);
        const targetKind = rng.pick(["half", "twoThirds", "threeFourths"]);
        let startA, startB, addA, targetDisp, targetPlain;
        if (targetKind === "half") {
          startB = rng.int(5, 11);
          startA = rng.int(1, startB - 2);
          addA = startB - startA;
          targetDisp = frac(1, 2); targetPlain = "1/2";
        } else if (targetKind === "twoThirds") {
          startB = rng.int(3, 7);
          const goalA = 2 * startB;
          startA = rng.int(1, goalA - 2);
          addA = goalA - startA;
          targetDisp = frac(2, 3); targetPlain = "2/3";
        } else {
          startB = rng.int(2, 5);
          const goalA = 3 * startB;
          startA = rng.int(1, goalA - 2);
          addA = goalA - startA;
          targetDisp = frac(3, 4); targetPlain = "3/4";
        }
        if (startA + addA + startB > 24) return null;
        return { id: `ps2e-l3mod-${col}-${targetKind}-${startA}-${startB}`, col, oth, startA, startB, addA, targetDisp, targetPlain, newTot: startA + addA + startB };
      });
      modItems.forEach((it, i) => ctx.rec(3, i + 2, `Start: ${it.startA} ${it.col}, ${it.startB} ${it.oth} → make P(${it.col}) = ${it.targetPlain}`, `Add ${it.addA} ${it.col} (new total = ${it.newTot})`, "4.PS.2.e"));

      const L3 = S(ctx, 3, "Modify & Match Probability Models", "Adjusting Outcomes to Hit a Target Probability",
        "In #1, match each target probability to the model that creates it. In #2–#3, find how many marbles to add to reach the target probability.",
        k => `<div class="part"><span>1) Match Probabilities to Models</span><span class="pd">Connect each probability to the matching marble bag.</span></div>` +
          match(k, mObj.leftHtml, mObj.rightHtml, mObj.perm) +
          `<div class="part"><span>Modify a Bag to Reach a Target Probability</span><span class="pd">Keep total marbles ≤ 24.</span></div>` +
          vlist(modItems.map((it, idx) =>
            `<div class="qhead"><span class="qn">${idx + 2})</span><span>A bag has <b>${it.startA} ${it.col}</b> and <b>${it.startB} ${it.oth}</b> marbles. How many <b>${it.col}</b> marbles must you ADD so <b>P(${it.col}) = ${it.targetDisp}</b>?</span></div>` +
            `<div class="qrow"><span>Add:</span> ${inp(k, String(it.addA), { sm: true, size: 4 })} ${it.col} marbles ` +
            `<span>(New total marbles:</span> ${inp(k, String(it.newTot), { sm: true, size: 4 })}<span>)</span></div>`
          )),
        `Check your answer: divide the new number of target marbles by the new total to verify it simplifies to the target fraction.`
      );

      return { 1: L1, 2: L2, 3: L3 };
    }
  });

  // =========================================================================
  // 11. 4.PS.2 (Parent) — Model and determine probability of simple events (≤ 24)
  // =========================================================================

  register({
    code: "4.PS.2",
    strand: "PS",
    title: "Probability of Simple Events (≤ 24 Outcomes)",
    parent: ["4.PS.2.a", "4.PS.2.b", "4.PS.2.c", "4.PS.2.d", "4.PS.2.e"],
    levels: [
      "Likelihood Words, Outcomes & Fractions",
      "Sample Spaces, Benchmarks & Designing Models",
      "Comparing, Reversing & Modifying Probability Models"
    ],
    build(ctx) {
      // L1: 6 cells (2 likelihood, 2 outcomes, 2 fractions)
      const l1 = ctx.gen(6, (rng, idx) => {
        if (idx < 2) {
          const ev = makeBagOrSpinnerEvent(rng, idx === 0 ? rng.pick(["Unlikely", "Impossible"]) : rng.pick(["Likely", "Equally likely", "Certain"]));
          return { id: `ps2-l1-a-${ev.id}`, kind: "like", ev };
        }
        if (idx < 4) {
          const n = rng.pick([5, 6, 8, 10, 12]);
          const slices = range(1, n).map(String);
          return { id: `ps2-l1-b-${n}-${idx}`, kind: "out", svg: spinnerSvg(slices, 35), n };
        }
        const tot = rng.pick([6, 8, 10, 12]), fav = rng.int(1, tot - 1);
        const cols = rng.shuffle(COLOR_LIST).slice(0, 2);
        const bag = rng.shuffle([...Array(fav).fill(cols[0]), ...Array(tot - fav).fill(cols[1])]);
        return { id: `ps2-l1-c-${tot}-${fav}-${cols[0]}`, kind: "frac", svg: bagSvg(bag), col: cols[0], p: probInfo(fav, tot) };
      });
      l1.forEach((it, i) => {
        if (it.kind === "like") ctx.rec(1, i + 1, it.ev.prompt.replace(/<[^>]+>/g, ""), it.ev.word, "4.PS.2.a");
        else if (it.kind === "out") ctx.rec(1, i + 1, `Total outcomes on ${it.n}-section spinner`, String(it.n), "4.PS.2.b");
        else ctx.rec(1, i + 1, `P(${it.col}) from bag`, it.p.plain, "4.PS.2.c");
      });
      const L1 = S(ctx, 1, "Probability Foundations", "Likelihood, Outcomes & Fractions",
        "Classify the likelihood in #1–#2, count total outcomes in #3–#4, and write fractional probabilities in #5–#6.",
        k => grid(l1.map((it, i) => {
          if (it.kind === "like") return qcell(i + 1, it.ev.prompt, `<div style="display:flex;align-items:center;gap:8px">${it.ev.svg}<div style="flex:1">${choice(k, LIKELIHOODS, it.ev.idx)}</div></div>`);
          if (it.kind === "out") return qcell(i + 1, `How many equally likely outcomes?`, `<div style="display:flex;align-items:center;gap:12px">${it.svg}<div class="qrow"><span>Total =</span> ${inp(k, String(it.n), { sm: true, size: 4 })}</div></div>`);
          return qcell(i + 1, `Find <b>P(${it.col})</b> as a fraction.`, `<div style="display:flex;align-items:center;gap:12px">${it.svg}<div class="qrow"><span>P(${it.col}) =</span> ${inp(k, it.p.accept, { disp: it.p.disp, sm: true, size: 6 })}</div></div>`);
        }), 2),
        `Probability = ${frac("favorable outcomes", "total outcomes")} and ranges from <b>0 (Impossible)</b> to <b>1 (Certain)</b>.`
      );

      // L2: 4 vlist items covering a/b/c/d/e
      const l2 = ctx.gen(1, rng => {
        const n1 = rng.pick([8, 10, 12]), slices1 = range(1, n1).map(String);
        const cut1 = rng.int(2, n1 - 2), fav1 = n1 - cut1;
        const p1 = probInfo(fav1, n1);
        const n2 = rng.pick([15, 18, 20, 24]), d2 = rng.pick([3, 4, 5]), fav2 = Math.floor(n2 / d2);
        const p2 = probInfo(fav2, n2);
        const d3 = rng.pick([10, 12, 16, 20]);
        const sorted3 = ["0", `${rng.int(1, d3 / 2 - 1)}/${d3}`, `${d3 / 2}/${d3}`, `${rng.int(d3 / 2 + 1, d3 - 1)}/${d3}`];
        const shuf3 = shuffleNonIdentity(rng, sorted3);
        const den4 = rng.pick([3, 4, 6]), mult4 = rng.int(2, Math.floor(24 / den4));
        const tot4 = den4 * mult4, num4 = rng.int(1, den4 - 1);
        const col4 = rng.pick(COLOR_LIST), oth4 = COLOR_LIST.find(c => c !== col4);
        return {
          id: `ps2-l2-${n1}-${cut1}-${n2}-${d2}-${d3}-${tot4}-${num4}`,
          n1, slices1, cut1, p1, w1: likelihoodIdx(fav1, n1), w1Str: likelihoodWord(fav1, n1),
          n2, d2, p2,
          sorted3, shuf3,
          tot4, num4, den4, fav4: num4 * mult4, rem4: tot4 - num4 * mult4, col4, oth4
        };
      })[0];
      ctx.rec(2, 1, `Spinner 1–${l2.n1}, P(> ${l2.cut1}) & likelihood`, `${l2.p1.plain}; ${l2.w1Str}`, "4.PS.2.c/d");
      ctx.rec(2, 2, `Cards 1–${l2.n2}, P(multiple of ${l2.d2})`, l2.p2.plain, "4.PS.2.b/c");
      ctx.rec(2, 3, `Order probabilities: ${l2.shuf3.join(", ")}`, l2.sorted3.join(" → "), "4.PS.2.d");
      ctx.rec(2, 4, `Design bag of ${l2.tot4} with P(${l2.col4}) = ${l2.num4}/${l2.den4}`, `${l2.fav4} ${l2.col4}, ${l2.rem4} ${l2.oth4}`, "4.PS.2.e");

      const L2 = S(ctx, 2, "Probability Practice", "Fractions, Likelihood, Ordering & Models",
        "Solve each probability problem using spinners, cards, benchmark ordering, and bag design.",
        k => vlist([
          `<div class="qhead"><span class="qn">1)</span><span>Spinner 1–${l2.n1}: Find <b>P(greater than ${l2.cut1})</b> and its likelihood.</span></div>` +
          `<div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap">${spinnerSvg(l2.slices1, 34)}` +
          `<div class="qrow"><span>Fraction:</span> ${inp(k, l2.p1.accept, { disp: l2.p1.disp, sm: true, size: 6 })} ${choice(k, LIKELIHOODS, l2.w1)}</div></div>`,

          `<div class="qhead"><span class="qn">2)</span><span>A deck has <b>${l2.n2} cards</b> numbered 1 to ${l2.n2}. Write <b>P(multiple of ${l2.d2})</b> as a fraction: ${inp(k, l2.p2.accept, { disp: l2.p2.disp, sm: true, size: 6 })}</span></div>`,

          `<div class="qhead"><span class="qn">3)</span><span>Order these probabilities from <b>Least Likely → Most Likely</b>:</span></div>` +
          ord(k, l2.shuf3, l2.sorted3, "Least Likely → Most Likely"),

          `<div class="qhead"><span class="qn">4)</span><span>Design a bag of <b>${l2.tot4} marbles</b> so <b>P(${l2.col4}) = ${frac(l2.num4, l2.den4)}</b>.</span></div>` +
          `<div class="qrow"><span>${l2.col4} marbles:</span> ${inp(k, String(l2.fav4), { sm: true, size: 4 })} ` +
          `<span>${l2.oth4} marbles:</span> ${inp(k, String(l2.rem4), { sm: true, size: 4 })}</div>`
        ]),
        `Use equivalent fractions to scale probabilities up to the total number of outcomes.`
      );

      // L3: 4 vlist items — Compare, reverse, modify, classify
      const l3 = ctx.gen(1, rng => {
        const col = rng.pick(COLOR_LIST), oth = COLOR_LIST.find(c => c !== col);
        const fA = rng.int(1, 5), tA = 6, fB = rng.int(1, 9), tB = 10;
        if (fA * tB === fB * tA) return null;
        const pA = probInfo(fA, tA), pB = probInfo(fB, tB);
        const den = rng.pick([4, 5, 6, 8]), mult = rng.int(2, Math.floor(24 / den));
        const tot = den * mult, num = rng.int(1, den - 1);
        const stB = rng.int(4, 9), stA = rng.int(1, stB - 2), addEq = stB - stA;
        const d4 = rng.pick([12, 16, 20, 24]), n4 = rng.int(d4 / 2 + 1, d4 - 1);
        return {
          id: `ps2-l3-${col}-${fA}-${fB}-${tot}-${num}-${stA}-${stB}-${n4}/${d4}`,
          col, oth, fA, tA, fB, tB, pA, pB, better: fA * tB > fB * tA ? 0 : 1,
          tot, num, den, fav: num * mult,
          stA, stB, addEq,
          n4, d4, w4: likelihoodIdx(n4, d4), w4Str: likelihoodWord(n4, d4)
        };
      })[0];
      ctx.rec(3, 1, `Compare Spinner A (${l3.fA}/${l3.tA}) vs B (${l3.fB}/${l3.tB})`, `A=${l3.pA.plain}, B=${l3.pB.plain}; Greater: ${l3.better === 0 ? "Spinner A" : "Spinner B"}`, "4.PS.2.c");
      ctx.rec(3, 2, `${l3.tot} tiles, P(${l3.col}) = ${l3.num}/${l3.den}`, `${l3.fav} ${l3.col} tiles`, "4.PS.2.e");
      ctx.rec(3, 3, `Bag (${l3.stA} ${l3.col}, ${l3.stB} ${l3.oth}): add to make P = 1/2`, `Add ${l3.addEq} ${l3.col}`, "4.PS.2.e");
      ctx.rec(3, 4, `Likelihood of ${l3.n4}/${l3.d4}`, l3.w4Str, "4.PS.2.d");

      const L3 = S(ctx, 3, "Probability Problem Solving", "Comparing, Reversing & Adjusting Models",
        "Apply all probability skills to compare models, find hidden counts, and adjust outcomes.",
        k => vlist([
          `<div class="qhead"><span class="qn">1)</span><span><b>Spinner A</b> has ${l3.fA} ${l3.col} out of ${l3.tA} equal sections. <b>Spinner B</b> has ${l3.fB} ${l3.col} out of ${l3.tB}.</span></div>` +
          `<div class="qrow"><span>P(A) =</span> ${inp(k, l3.pA.accept, { disp: l3.pA.disp, sm: true, size: 6 })} ` +
          `<span>P(B) =</span> ${inp(k, l3.pB.accept, { disp: l3.pB.disp, sm: true, size: 6 })} ` +
          `<span>Better chance:</span> ${choice(k, ["Spinner A", "Spinner B"], l3.better)}</div>`,

          `<div class="qhead"><span class="qn">2)</span><span>A box has <b>${l3.tot} tiles</b>. If <b>P(${l3.col}) = ${frac(l3.num, l3.den)}</b>, how many ${l3.col} tiles are in the box? ${inp(k, String(l3.fav), { sm: true, size: 4 })}</span></div>`,

          `<div class="qhead"><span class="qn">3)</span><span>A bag holds <b>${l3.stA} ${l3.col}</b> and <b>${l3.stB} ${l3.oth}</b> marbles. How many ${l3.col} marbles should be added so <b>P(${l3.col}) = ${frac(1, 2)}</b>? ${inp(k, String(l3.addEq), { sm: true, size: 4 })}</span></div>`,

          `<div class="qhead"><span class="qn">4)</span><span>An event has probability ${frac(l3.n4, l3.d4)}. Describe its likelihood and explain by comparing to ${frac(1, 2)}.</span></div>` +
          `<div class="qrow">${choice(k, LIKELIHOODS, l3.w4)} <span>(Half of ${l3.d4} is</span> ${inp(k, String(l3.d4 / 2), { sm: true, size: 3 })}<span>)</span></div>`
        ]),
        `Cross-check fractions against benchmarks <b>0</b>, <b>1/2</b>, and <b>1</b>.`
      );

      return { 1: L1, 2: L2, 3: L3 };
    }
  });

  // =========================================================================
  // 12. 4.PFA.1.a — Identify, describe, and extend increasing and decreasing patterns (+, −, ×)
  // =========================================================================

  function makeSequence(rng, op, opts = {}) {
    const len = opts.len || 6;
    if (op === "+") {
      const k = rng.int(opts.minK || 3, opts.maxK || 18);
      const start = rng.int(opts.minS || 2, opts.maxS || 35);
      const terms = range(0, len - 1).map(i => start + i * k);
      return { id: `seq+${start}+${k}`, rule: ruleObj("+", k), terms, inc: true };
    }
    if (op === "-") {
      const k = rng.int(opts.minK || 3, opts.maxK || 15);
      const start = rng.int((len - 1) * k + 2, (len - 1) * k + 45);
      const terms = range(0, len - 1).map(i => start - i * k);
      return { id: `seq-${start}-${k}`, rule: ruleObj("-", k), terms, inc: false };
    }
    const k = rng.pick(opts.multKs || [2, 3]);
    const start = rng.int(1, k === 2 ? 7 : 4);
    const terms = [start];
    for (let i = 1; i < len; i++) terms.push(terms[i - 1] * k);
    return { id: `seq*${start}*${k}`, rule: ruleObj("*", k), terms, inc: true };
  }

  register({
    code: "4.PFA.1.a",
    strand: "PFA",
    title: "Identify & Extend Increasing/Decreasing Patterns",
    levels: [
      "Extend Arithmetic & Doubling Patterns",
      "Visual Patterns & Missing Middle Terms",
      "Match Rules & Predict Later Terms"
    ],
    build(ctx) {
      // L1: 6 cells — extend next 2 terms + choose Increasing or Decreasing
      const q1 = ctx.gen(6, (rng, idx) => {
        const op = idx % 3 === 0 ? "+" : idx % 3 === 1 ? "-" : rng.pick(["+", "-", "*"]);
        return makeSequence(rng, op, { len: 6, maxK: 12, multKs: [2] });
      });
      q1.forEach((it, i) => {
        ctx.rec(1, i + 1, `${it.terms.slice(0, 4).join(", ")}, __, __`,
          `${it.terms[4]}, ${it.terms[5]} (${it.inc ? "Increasing" : "Decreasing"}, ${it.rule.desc})`, "4.PFA.1.a");
      });
      const L1 = S(ctx, 1, "Extend Number Patterns", "Increasing & Decreasing Patterns (+, −, ×)",
        "Find the next two terms in each pattern and circle whether the pattern is <b>Increasing</b> or <b>Decreasing</b>.",
        k => grid(q1.map((it, i) => qcell(i + 1,
          `<span class="big-eq" style="font-size:13pt">${it.terms.slice(0, 4).join(", ")}, ${inp(k, String(it.terms[4]), { sm: true, size: 4 })}, ${inp(k, String(it.terms[5]), { sm: true, size: 4 })}</span>`,
          `<div class="qrow"><span>Type:</span> ${choice(k, ["Increasing", "Decreasing"], it.inc ? 0 : 1)} ` +
          `<span>Rule:</span> ${inp(k, it.rule.accept, { disp: it.rule.shortDisp, sm: true, size: 6 })}</div>`
        )), 2),
        `<b>4, 9, 14, 19, <u>24</u>, <u>29</u></b> → Increasing, Rule: <b>+ 5</b>.`
      );

      // L2: 2 visual dot/square patterns + 2 missing-middle-term number patterns
      const vis = ctx.gen(2, (rng, idx) => {
        const isAdd = idx === 0;
        if (isAdd) {
          const s = rng.int(2, 5), d = rng.int(2, 4);
          const counts = [s, s + d, s + 2 * d, s + 3 * d, s + 4 * d];
          return { id: `pfa1a-l2-v+${s}+${d}`, counts, rule: ruleObj("+", d), shape: "square" };
        }
        const s = rng.int(1, 2);
        const counts = [s, s * 2, s * 4, s * 8, s * 16];
        return { id: `pfa1a-l2-v*${s}*2`, counts, rule: ruleObj("*", 2), shape: "circle" };
      });
      const mid = ctx.gen(2, (rng, idx) => {
        const op = idx === 0 ? "-" : "*";
        const seq = makeSequence(rng, op, { len: 5, minK: 6, maxK: 19, multKs: [2, 3, 4] });
        return { ...seq, id: `pfa1a-l2-m-${seq.id}` };
      });
      vis.forEach((it, i) => ctx.rec(2, i + 1, `Visual pattern (${it.counts.slice(0, 3).join(", ")}) → Fig. 4 & Fig. 5`, `Fig. 4 = ${it.counts[3]}, Fig. 5 = ${it.counts[4]} (${it.rule.desc})`, "4.PFA.1.a"));
      mid.forEach((it, i) => ctx.rec(2, i + 3, `${it.terms[0]}, ${it.terms[1]}, __, ${it.terms[3]}, __`, `${it.terms[2]} and ${it.terms[4]} (${it.rule.desc})`, "4.PFA.1.a"));

      const L2 = S(ctx, 2, "Visual & Missing-Term Patterns", "Growing/Shrinking Figures & Sequences",
        "In #1–#2, use the visual figures to predict Figure 4 and Figure 5. In #3–#4, find the missing terms and state the rule.",
        k => grid([
          ...vis.map((it, i) => qcell(i + 1, `Predict Figure 4 and Figure 5.`,
            dotPatternSvg(it.counts.slice(0, 3), { shape: it.shape }) +
            `<div class="qrow"><span>Fig. 4:</span> ${inp(k, String(it.counts[3]), { sm: true, size: 4 })} ` +
            `<span>Fig. 5:</span> ${inp(k, String(it.counts[4]), { sm: true, size: 4 })} ` +
            `<span>Rule:</span> ${inp(k, it.rule.accept, { disp: it.rule.shortDisp, sm: true, size: 6 })}</div>`
          )),
          ...mid.map((it, i) => qcell(i + 3, `Fill the missing terms and rule.`,
            `<div class="big-eq" style="font-size:13pt">${it.terms[0]}, ${it.terms[1]}, ${inp(k, String(it.terms[2]), { sm: true, size: 4 })}, ${it.terms[3]}, ${inp(k, String(it.terms[4]), { sm: true, size: 4 })}</div>` +
            `<div class="qrow"><span>Rule:</span> ${inp(k, it.rule.accept, { disp: it.rule.shortDisp, sm: true, size: 7 })}</div>`
          ))
        ], 2),
        `Count the dots or tiles in each figure to turn a visual pattern into a number pattern.`
      );

      // L3: Match 4 sequences to rule descriptions + 2 predict-the-7th-term items
      const ops4 = ["+", "-", "*", "+"];
      const mPairs = ctx.gen(4, (rng, idx) => {
        const seq = makeSequence(rng, ops4[idx], { len: 4, minK: 4, maxK: 16, multKs: [2, 3, 4] });
        return { id: `pfa1a-l3m-${idx}-${seq.rule.op}-${seq.rule.k}`, l: `${seq.terms.join(", ")}, …`, r: `${seq.rule.desc} (${seq.inc ? "Increasing" : "Decreasing"})` };
      });
      const mObj = buildMatch(ctx.rng, mPairs);
      ctx.rec(3, 1, "Match each pattern to its rule", mObj.plainAns, "4.PFA.1.a");

      const far = ctx.gen(2, (rng, idx) => {
        const op = idx === 0 ? "+" : "-";
        const seq = makeSequence(rng, op, { len: 7, minK: 7, maxK: 22 });
        return { id: `pfa1a-l3f-${seq.id}`, seq };
      });
      far.forEach((it, i) => ctx.rec(3, i + 2, `Find 7th term of ${it.seq.terms.slice(0, 4).join(", ")}, …`, `${it.seq.terms[6]} (Rule: ${it.seq.rule.desc})`, "4.PFA.1.a"));

      const L3 = S(ctx, 3, "Describe & Extend Further Terms", "Matching Rules & Predicting Beyond",
        "Connect each sequence to its rule in #1. Then find the rule and the <b>7th term</b> of each pattern in #2–#3.",
        k => `<div class="part"><span>1) Match Patterns to Rules</span><span class="pd">Click a sequence on the left, then its matching rule on the right.</span></div>` +
          match(k, mObj.leftHtml, mObj.rightHtml, mObj.perm) +
          `<div class="part"><span>Predict the 7th Term</span><span class="pd">Identify the rule first, then extend to term 7.</span></div>` +
          vlist(far.map((it, idx) =>
            `<div class="qhead"><span class="qn">${idx + 2})</span><span>Pattern: <b>${it.seq.terms.slice(0, 4).join(", ")}, …</b></span></div>` +
            `<div class="qrow"><span>Rule:</span> ${inp(k, it.seq.rule.accept, { disp: it.seq.rule.shortDisp, sm: true, size: 7 })} ` +
            `<span>5th term:</span> ${inp(k, String(it.seq.terms[4]), { sm: true, size: 4 })} ` +
            `<span>7th term:</span> ${inp(k, String(it.seq.terms[6]), { sm: true, size: 4 })}</div>`
          )),
        `Check that your rule works between <b>every</b> consecutive pair of numbers, not just the first two.`
      );

      return { 1: L1, 2: L2, 3: L3 };
    }
  });

  // =========================================================================
  // 13. 4.PFA.1.b — Find the rule and missing terms in lists & input/output tables
  // =========================================================================

  function makeIOTable(rng, op, opts = {}) {
    let k, inputs;
    if (op === "+") {
      k = rng.int(opts.minK || 4, opts.maxK || 25);
      const base = rng.int(2, 18);
      inputs = [base, base + rng.int(2, 4), base + rng.int(6, 9), base + rng.int(11, 15), base + rng.int(17, 22)];
    } else if (op === "-") {
      k = rng.int(opts.minK || 3, opts.maxK || 18);
      const base = k + rng.int(2, 10);
      inputs = [base, base + rng.int(3, 6), base + rng.int(8, 12), base + rng.int(14, 19), base + rng.int(21, 27)];
    } else {
      k = rng.int(opts.minK || 2, opts.maxK || 9);
      const base = rng.int(2, 6);
      inputs = [base, base + 1, base + 3, base + 5, base + 7];
    }
    const r = ruleObj(op, k);
    const nRows = opts.rows || 4;
    const ins = inputs.slice(0, nRows);
    const outs = ins.map(x => r.apply(x));
    return { id: `io${op}${k}-${ins.join(",")}`, rule: r, ins, outs };
  }

  register({
    code: "4.PFA.1.b",
    strand: "PFA",
    title: "Find Rules & Missing Terms in Input/Output Tables",
    levels: [
      "Function Machines & Table Rules (+, −, ×)",
      "Find Missing Outputs & Missing Inputs",
      "Match Tables to Rules & Spot Errors"
    ],
    build(ctx) {
      // L1: 2 function machine cells + 4 compact 4-row input/output tables (find rule + 1 missing output)
      const q1 = ctx.gen(6, (rng, idx) => {
        const op = idx % 3 === 0 ? "+" : idx % 3 === 1 ? "-" : "*";
        const tbl = makeIOTable(rng, op, { rows: 4 });
        return { ...tbl, isMach: idx < 2 };
      });
      q1.forEach((it, i) => {
        ctx.rec(1, i + 1, `${it.isMach ? "Function machine" : "I/O table"} (${it.ins.slice(0, 3).map((x, j) => `${x}→${it.outs[j]}`).join(", ")})`,
          `Rule: ${it.rule.desc}; Input ${it.ins[3]} → ${it.outs[3]}`, "4.PFA.1.b");
      });
      const L1 = S(ctx, 1, "Input/Output Rules", "Function Machines & Tables (+, −, ×)",
        "Find the single-operation rule (Input → Output) for each machine or table, then find the missing output.",
        k => grid(q1.map((it, i) => {
          if (it.isMach) {
            return qcell(i + 1, `<b>Function Machine</b>`,
              `<div class="small">Examples: ${it.ins[0]} → ${it.outs[0]}, &nbsp; ${it.ins[1]} → ${it.outs[1]}, &nbsp; ${it.ins[2]} → ${it.outs[2]}</div>` +
              funcMachineSvg(it.ins[3], k ? it.rule.shortDisp : "?", k ? it.outs[3] : "?") +
              `<div class="qrow"><span>Rule:</span> ${inp(k, it.rule.accept, { disp: it.rule.shortDisp, sm: true, size: 6 })} ` +
              `<span>Output:</span> ${inp(k, String(it.outs[3]), { sm: true, size: 4 })}</div>`
            );
          }
          const rows = it.ins.map((x, j) => ({
            inVal: x, outVal: it.outs[j], outBlank: j === 3, outAns: String(it.outs[3])
          }));
          return qcell(i + 1, `Find the rule and missing output.`,
            ioTableHtml("Input", "Output", rows, k, { horiz: true }) +
            `<div class="qrow"><span>Rule (Input → Output):</span> ${inp(k, it.rule.accept, { disp: it.rule.shortDisp, sm: true, size: 7 })}</div>`
          );
        }), 2),
        `Test your rule on <b>every</b> row! Example: 3→12, 5→20, 7→28 has rule <b>× 4</b>.`
      );

      // L2: 4 cells — 5-row tables with 1 missing output AND 1 missing input
      const q2 = ctx.gen(4, (rng, idx) => {
        const op = idx === 0 ? "+" : idx === 1 ? "-" : idx === 2 ? "*" : rng.pick(["+", "*"]);
        return makeIOTable(rng, op, { rows: 5 });
      });
      q2.forEach((it, i) => {
        ctx.rec(2, i + 1, `I/O table (${it.ins.slice(0, 3).map((x, j) => `${x}→${it.outs[j]}`).join(", ")})`,
          `Rule: ${it.rule.desc}; Missing output = ${it.outs[3]}; Missing input = ${it.ins[4]}`, "4.PFA.1.b");
      });
      const L2 = S(ctx, 2, "Missing Outputs & Missing Inputs", "Working Forward and Backward in Tables",
        "Determine the rule for each Input/Output table, then find both the missing <b>Output</b> and the missing <b>Input</b>.",
        k => grid(q2.map((it, i) => {
          const rows = it.ins.map((x, j) => ({
            inVal: x, outVal: it.outs[j],
            outBlank: j === 3, outAns: String(it.outs[3]),
            inBlank: j === 4, inAns: String(it.ins[4])
          }));
          return qcell(i + 1, `Find the rule and complete the table.`,
            ioTableHtml("Input", "Output", rows, k) +
            `<div class="qrow"><span>Rule:</span> ${inp(k, it.rule.accept, { disp: it.rule.shortDisp, sm: true, size: 7 })}</div>`
          );
        }), 2),
        `To find a missing <b>Input</b>, use the inverse operation! If Output = Input × 6 and Output is 42, then Input = 42 ÷ 6 = <b>7</b>.`
      );

      // L3: Match 4 tables to rules + 2 spot-the-broken-output items
      const ops4 = ["+", "-", "*", "*"];
      const mPairs = ctx.gen(4, (rng, idx) => {
        const tbl = makeIOTable(rng, ops4[idx], { rows: 3, minK: 3, maxK: 12 });
        const mini = tbl.ins.map((x, j) => `${x}→${tbl.outs[j]}`).join(", &nbsp;");
        return { id: `pfa1b-l3m-${idx}-${tbl.rule.op}-${tbl.rule.k}`, l: mini, r: tbl.rule.desc };
      });
      const mObj = buildMatch(ctx.rng, mPairs);
      ctx.rec(3, 1, "Match each Input/Output set to its rule", mObj.plainAns, "4.PFA.1.b");

      const errItems = ctx.gen(2, (rng, idx) => {
        const tbl = makeIOTable(rng, idx === 0 ? "*" : "+", { rows: 5, minK: 4, maxK: 14 });
        const badIdx = rng.int(2, 4);
        const shownOuts = tbl.outs.slice();
        shownOuts[badIdx] = tbl.outs[badIdx] + rng.pick([2, 3, 4]);
        return { id: `pfa1b-l3e-${tbl.id}-${badIdx}`, tbl, badIdx, shownOuts };
      });
      errItems.forEach((it, i) => {
        ctx.rec(3, i + 2, `Spot error in table (rule ${it.tbl.rule.desc})`,
          `Input ${it.tbl.ins[it.badIdx]}: wrong ${it.shownOuts[it.badIdx]}, should be ${it.tbl.outs[it.badIdx]}`, "4.PFA.1.b");
      });

      const L3 = S(ctx, 3, "Analyze & Debug Input/Output Tables", "Matching Rules & Fixing Errors",
        "Match each table to its rule in #1. In #2–#3, find the ONE output that breaks the rule and correct it.",
        k => `<div class="part"><span>1) Match Input/Output Pairs to Rules</span><span class="pd">Click a set of pairs, then its matching rule.</span></div>` +
          match(k, mObj.leftHtml, mObj.rightHtml, mObj.perm) +
          `<div class="part"><span>Spot & Fix the Broken Output</span><span class="pd">Four rows follow the rule; one row has a mistake.</span></div>` +
          vlist(errItems.map((it, idx) => {
            const rows = it.tbl.ins.map((x, j) => ({ inVal: x, outVal: it.shownOuts[j] }));
            return `<div class="qhead"><span class="qn">${idx + 2})</span><span>Find the rule and fix the incorrect output.</span></div>` +
              `<div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap">` +
              ioTableHtml("Input", "Output", rows, k, { horiz: true }) +
              `<div style="flex:1;min-width:220px;display:flex;flex-direction:column;gap:4px">` +
              `<div class="qrow"><span>Rule:</span> ${inp(k, it.tbl.rule.accept, { disp: it.tbl.rule.shortDisp, sm: true, size: 6 })} ` +
              `<span>Wrong Input:</span> ${choice(k, it.tbl.ins.map(String), it.badIdx)}</div>` +
              `<div class="qrow"><span>Correct Output should be:</span> ${inp(k, String(it.tbl.outs[it.badIdx]), { sm: true, size: 4 })}</div>` +
              `</div></div>`;
          })),
        `Test the rule that works for 4 of the 5 rows to spot the single error.`
      );

      return { 1: L1, 2: L2, 3: L3 };
    }
  });

  // =========================================================================
  // 14. 4.PFA.1.c — Create patterns and input/output tables from a given rule
  // =========================================================================

  register({
    code: "4.PFA.1.c",
    strand: "PFA",
    title: "Create Patterns & Tables from a Rule",
    levels: [
      "Build Number Patterns from a Rule",
      "Build Input/Output Tables from a Rule",
      "Compare Two Patterns Built from Rules"
    ],
    build(ctx) {
      // L1: 6 cells — Start at s, apply rule (+, −, ×) to generate next 4 terms
      const q1 = ctx.gen(6, (rng, idx) => {
        const op = idx % 3 === 0 ? "+" : idx % 3 === 1 ? "-" : "*";
        return makeSequence(rng, op, { len: 5, minK: 4, maxK: 17, multKs: [2, 3] });
      });
      q1.forEach((it, i) => {
        ctx.rec(1, i + 1, `Start at ${it.terms[0]}, rule: ${it.rule.desc}`, it.terms.join(", "), "4.PFA.1.c");
      });
      const L1 = S(ctx, 1, "Create Number Patterns", "Generating Terms from a Rule",
        "Start at the given first number and apply the rule repeatedly to write the next four terms.",
        k => grid(q1.map((it, i) => qcell(i + 1,
          `Start at <b>${it.terms[0]}</b>. Rule: <b>${it.rule.desc}</b>`,
          `<div class="qrow"><b>${it.terms[0]}</b>, ${inp(k, String(it.terms[1]), { sm: true, size: 4 })}, ${inp(k, String(it.terms[2]), { sm: true, size: 4 })}, ${inp(k, String(it.terms[3]), { sm: true, size: 4 })}, ${inp(k, String(it.terms[4]), { sm: true, size: 4 })}</div>`
        )), 2),
        `Start at <b>5</b>, Rule: <b>Multiply by 2</b> → 5, <u>10</u>, <u>20</u>, <u>40</u>, <u>80</u>.`
      );

      // L2: 4 cells — Given rule and 4 inputs, complete all 4 outputs in an input/output table
      const q2 = ctx.gen(4, (rng, idx) => {
        const op = idx === 0 ? "+" : idx === 1 ? "-" : idx === 2 ? "*" : rng.pick(["*", "+"]);
        return makeIOTable(rng, op, { rows: 4, minK: 4, maxK: 19 });
      });
      q2.forEach((it, i) => {
        ctx.rec(2, i + 1, `Rule: Output = Input ${it.rule.sym} for inputs ${it.ins.join(", ")}`, `Outputs: ${it.outs.join(", ")}`, "4.PFA.1.c");
      });
      const L2 = S(ctx, 2, "Create Input/Output Tables", "Applying a Given Rule to Inputs",
        "Use the given rule to compute every Output in each Input/Output table.",
        k => grid(q2.map((it, i) => {
          const rows = it.ins.map((x, j) => ({
            inVal: x, outVal: it.outs[j], outBlank: true, outAns: String(it.outs[j])
          }));
          return qcell(i + 1, `Rule: <b>Output = Input ${it.rule.sym}</b>`,
            ioTableHtml("Input", "Output", rows, k)
          );
        }), 2),
        `Apply the rule to each Input independently — do not add to the previous Output!`
      );

      // L3: 2 mixed forward/backward tables + 2 compare-two-patterns items
      const mix = ctx.gen(2, (rng, idx) => {
        const op = idx === 0 ? "*" : "-";
        return makeIOTable(rng, op, { rows: 4, minK: 5, maxK: 15 });
      });
      const comp = ctx.gen(2, rng => {
        const sA = rng.int(3, 12), dA = rng.int(4, 9);
        const sB = rng.int(3, 12), dB = rng.int(4, 9);
        if (dA === dB) return null;
        const tA = range(0, 3).map(i => sA + i * dA);
        const tB = range(0, 3).map(i => sB + i * dB);
        if (tA[3] === tB[3]) return null;
        return { id: `pfa1c-l3c-${sA}+${dA}-${sB}+${dB}`, sA, dA, sB, dB, tA, tB, diff4: Math.abs(tA[3] - tB[3]) };
      });
      mix.forEach((it, i) => ctx.rec(3, i + 1, `Complete table for Output = Input ${it.rule.sym}`,
        `Out[1]=${it.outs[0]}, Out[2]=${it.outs[1]}, In[3]=${it.ins[2]}, Out[4]=${it.outs[3]}`, "4.PFA.1.c"));
      comp.forEach((it, i) => ctx.rec(3, i + 3, `Compare Pattern A (${it.sA}, +${it.dA}) vs Pattern B (${it.sB}, +${it.dB})`,
        `A: ${it.tA.join(", ")}; B: ${it.tB.join(", ")}; 4th-term diff = ${it.diff4}`, "4.PFA.1.c"));

      const L3 = S(ctx, 3, "Build & Compare Patterns", "Creating Tables & Comparing Two Rules",
        "In #1–#2, complete each Input/Output table using the given rule. In #3–#4, build both patterns and compare their 4th terms.",
        k => vlist([
          ...mix.map((it, i) => {
            const rows = it.ins.map((x, j) => ({
              inVal: x, outVal: it.outs[j],
              outBlank: j !== 2, outAns: String(it.outs[j]),
              inBlank: j === 2, inAns: String(it.ins[2])
            }));
            return `<div class="qhead"><span class="qn">${i + 1})</span><span>Rule: <b>Output = Input ${it.rule.sym}</b> — Complete all missing cells.</span></div>` +
              ioTableHtml("Input", "Output", rows, k, { horiz: true });
          }),
          ...comp.map((it, i) =>
            `<div class="qhead"><span class="qn">${i + 3})</span><span><b>Pattern A:</b> Start at ${it.sA}, Add ${it.dA}. &nbsp; <b>Pattern B:</b> Start at ${it.sB}, Add ${it.dB}.</span></div>` +
            `<div class="qrow"><span>A: <b>${it.tA[0]}</b>,</span> ${inp(k, String(it.tA[1]), { sm: true, size: 3 })}, ${inp(k, String(it.tA[2]), { sm: true, size: 3 })}, ${inp(k, String(it.tA[3]), { sm: true, size: 3 })} ` +
            `<span>&nbsp; B: <b>${it.tB[0]}</b>,</span> ${inp(k, String(it.tB[1]), { sm: true, size: 3 })}, ${inp(k, String(it.tB[2]), { sm: true, size: 3 })}, ${inp(k, String(it.tB[3]), { sm: true, size: 3 })}</div>` +
            `<div class="qrow"><span>Difference between their 4th terms:</span> ${inp(k, String(it.diff4), { sm: true, size: 4 })}</div>`
          )
        ]),
        `Check whether a missing cell is an <b>Input</b> or an <b>Output</b> before applying the rule.`
      );

      return { 1: L1, 2: L2, 3: L3 };
    }
  });

  // =========================================================================
  // 15. 4.PFA.1.d — Solve contextual word problems using input/output pattern rules
  // =========================================================================

  const CTX_PATTERNS = [
    { op: "*", inL: "Packs", outL: "Markers", story: (nm, k) => `${nm} buys packs of markers with ${k} markers in each pack.`, minK: 4, maxK: 12 },
    { op: "*", inL: "Wagons", outL: "Wheels", story: (nm, k) => `${nm} counts wheels on toy trucks with ${k} wheels on each truck.`, minK: 4, maxK: 8 },
    { op: "*", inL: "Tables", outL: "Chairs", story: (nm, k) => `${nm} sets up lunch tables with ${k} chairs at each table.`, minK: 4, maxK: 10 },
    { op: "*", inL: "Boxes", outL: "Muffins", story: (nm, k) => `${nm}'s bakery packs ${k} muffins into every box.`, minK: 4, maxK: 12 },
    { op: "*", inL: "Weeks", outL: "Dollars", story: (nm, k) => `${nm} earns $${k} every week doing chores.`, minK: 5, maxK: 12 },
    { op: "*", inL: "Pages", outL: "Stickers", story: (nm, k) => `${nm} puts ${k} stickers on each page of an album.`, minK: 4, maxK: 11 },
    { op: "+", inL: "Age of Mia", outL: "Age of Leo", story: (nm, k) => `${nm}'s older cousin is always ${k} years older than ${nm}.`, minK: 4, maxK: 15 },
    { op: "+", inL: "Score", outL: "Final Score", story: (nm, k) => `In a math game, ${nm} earns a ${k}-point bonus added to every round score.`, minK: 5, maxK: 20 },
    { op: "+", inL: "Plant (cm)", outL: "Total (cm)", story: (nm, k) => `${nm}'s potted plant sits in a ${k}-cm tall pot, adding ${k} cm to the plant's height.`, minK: 8, maxK: 22 },
    { op: "-", inL: "Price ($)", outL: "Sale ($)", story: (nm, k) => `${nm} uses a $${k}-off coupon on every board game price.`, minK: 4, maxK: 14 },
    { op: "-", inL: "Stickers", outL: "Left", story: (nm, k) => `${nm} always gives away ${k} stickers from each new pack.`, minK: 3, maxK: 12 }
  ];

  function makeContextPattern(rng, opFilter = null) {
    const pool = opFilter ? CTX_PATTERNS.filter(p => p.op === opFilter) : CTX_PATTERNS;
    const sc = rng.pick(pool);
    const nm = rng.pick(NAMES);
    const k = rng.int(sc.minK, sc.maxK);
    const r = ruleObj(sc.op, k);
    let ins;
    if (sc.op === "*") {
      const b = rng.int(2, 5);
      ins = [b, b + 2, b + 4, b + 6, b + 9];
    } else if (sc.op === "+") {
      const b = rng.int(5, 16);
      ins = [b, b + 3, b + 7, b + 11, b + 15];
    } else {
      const b = k + rng.int(4, 12);
      ins = [b, b + 4, b + 9, b + 14, b + 20];
    }
    const outs = ins.map(x => r.apply(x));
    return {
      id: `ctxp-${sc.inL}-${sc.op}${k}-${nm}-${ins[0]}`,
      nm, inL: sc.inL, outL: sc.outL, story: sc.story(nm, k),
      rule: r, ins, outs
    };
  }

  register({
    code: "4.PFA.1.d",
    strand: "PFA",
    title: "Contextual Pattern Word Problems",
    levels: [
      "Complete Real-World Input/Output Tables",
      "Extend Patterns & Work Backward in Context",
      "Multistep Real-World Pattern Problems"
    ],
    build(ctx) {
      // L1: 4 cells — Real-world story + 4-row table (2 given, 2 blank) + state rule
      const q1 = ctx.gen(4, (rng, idx) => makeContextPattern(rng, idx === 0 ? "*" : idx === 1 ? "+" : idx === 2 ? "-" : "*"));
      q1.forEach((it, i) => {
        ctx.rec(1, i + 1, `${it.story} (Inputs ${it.ins.slice(0, 4).join(", ")})`,
          `Rule: ${it.rule.desc}; Missing outputs: ${it.outs[2]}, ${it.outs[3]}`, "4.PFA.1.d");
      });
      const L1 = S(ctx, 1, "Real-World Pattern Tables", "Using Single-Operation Rules in Context",
        "Read each story, complete the missing outputs in the table, and write the pattern rule.",
        k => grid(q1.map((it, i) => {
          const rows = it.ins.slice(0, 4).map((x, j) => ({
            inVal: x, outVal: it.outs[j], outBlank: j >= 2, outAns: String(it.outs[j])
          }));
          return qcell(i + 1, it.story,
            ioTableHtml(it.inL, it.outL, rows, k, { horiz: true }) +
            `<div class="qrow"><span>Rule:</span> ${inp(k, it.rule.accept, { disp: it.rule.shortDisp, sm: true, size: 7 })}</div>`
          );
        }), 2),
        `Find how each <b>Input</b> changes to become the <b>Output</b> using +, −, or ×.`
      );

      // L2: 4 vlist items — Story + 3-row starter table; find rule, larger output, and inverse input
      const q2 = ctx.gen(4, (rng, idx) => makeContextPattern(rng, idx % 3 === 0 ? "*" : idx % 3 === 1 ? "+" : "-"));
      q2.forEach((it, i) => {
        ctx.rec(2, i + 1, `${it.story}: rule, output for ${it.ins[3]}, input for ${it.outs[4]}`,
          `Rule: ${it.rule.desc}; Output=${it.outs[3]}; Input=${it.ins[4]}`, "4.PFA.1.d");
      });
      const L2 = S(ctx, 2, "Extend & Reverse Contextual Patterns", "Finding Further Outputs & Missing Inputs",
        "Use the story and starter table to find the rule, predict a larger output, and work backward to find an input.",
        k => vlist(q2.map((it, i) => {
          const rows = it.ins.slice(0, 3).map((x, j) => ({ inVal: x, outVal: it.outs[j] }));
          return `<div class="qhead"><span class="qn">${i + 1})</span><span>${it.story}</span></div>` +
            `<div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap">` +
            ioTableHtml(it.inL, it.outL, rows, k, { horiz: true }) +
            `<div style="flex:1;min-width:250px;display:flex;flex-direction:column;gap:4px">` +
            `<div class="qrow"><span>a) Rule:</span> ${inp(k, it.rule.accept, { disp: it.rule.shortDisp, sm: true, size: 6 })}</div>` +
            `<div class="qrow"><span>b) If ${it.inL} = <b>${it.ins[3]}</b>, then ${it.outL} =</span> ${inp(k, String(it.outs[3]), { sm: true, size: 4 })}</div>` +
            `<div class="qrow"><span>c) If ${it.outL} = <b>${it.outs[4]}</b>, then ${it.inL} =</span> ${inp(k, String(it.ins[4]), { sm: true, size: 4 })}</div>` +
            `</div></div>`;
        })),
        `Work backward with the opposite operation to find an Input from a known Output.`
      );

      // L3: 4 vlist items — Multistep contextual pattern word problems
      const q3 = ctx.gen(4, (rng, idx) => {
        const [n1, n2] = pickNames(rng, 2);
        if (idx % 2 === 0) {
          // Two friends growing patterns: compare after N weeks
          const s1 = rng.int(10, 25), d1 = rng.int(5, 11);
          const s2 = rng.int(10, 25), d2 = rng.int(5, 11);
          if (d1 === d2) return null;
          const wks = rng.int(4, 6);
          const end1 = s1 + (wks - 1) * d1;
          const end2 = s2 + (wks - 1) * d2;
          if (end1 === end2) return null;
          const diff = Math.abs(end1 - end2);
          const item = rng.pick(["dollars", "stickers", "trading cards", "points"]);
          return {
            id: `pfa1d-l3-cmp-${n1}-${s1}+${d1}-${s2}+${d2}-${wks}`,
            kind: "cmp", n1, n2, s1, d1, s2, d2, wks, end1, end2, diff, item,
            winner: end1 > end2 ? 0 : 1
          };
        } else {
          // Multiplicative packs + extra / leftover comparison
          const per = rng.int(4, 9);
          const packs1 = rng.int(3, 7), packs2 = rng.int(packs1 + 2, packs1 + 6);
          const tot1 = packs1 * per, tot2 = packs2 * per;
          const combined = tot1 + tot2;
          const thing = rng.pick(["pencils", "crayons", "muffins", "granola bars", "buttons"]);
          return {
            id: `pfa1d-l3-mul-${n1}-${per}-${packs1}-${packs2}`,
            kind: "mul", n1, n2, per, packs1, packs2, tot1, tot2, combined, diff: tot2 - tot1, thing
          };
        }
      });
      q3.forEach((it, i) => {
        if (it.kind === "cmp") {
          ctx.rec(3, i + 1, `${it.n1} (${it.s1}, +${it.d1}) vs ${it.n2} (${it.s2}, +${it.d2}) at Week ${it.wks}`,
            `${it.n1}=${it.end1}, ${it.n2}=${it.end2}; Diff=${it.diff} (${it.winner === 0 ? it.n1 : it.n2} has more)`, "4.PFA.1.d");
        } else {
          ctx.rec(3, i + 1, `${it.per} ${it.thing}/box: ${it.packs1} boxes vs ${it.packs2} boxes`,
            `${it.tot1} and ${it.tot2}; Combined=${it.combined}; Difference=${it.diff}`, "4.PFA.1.d");
        }
      });

      const L3 = S(ctx, 3, "Multistep Pattern Word Problems", "Comparing & Combining Real-World Patterns",
        "Use single-operation pattern rules to solve each multistep word problem.",
        k => vlist(q3.map((it, i) => {
          if (it.kind === "cmp") {
            return `<div class="qhead"><span class="qn">${i + 1})</span><span><b>${it.n1}</b> starts Week 1 with ${it.s1} ${it.item} and adds <b>${it.d1}</b> each week. <b>${it.n2}</b> starts Week 1 with ${it.s2} ${it.item} and adds <b>${it.d2}</b> each week.</span></div>` +
              `<div class="qrow"><span>In Week ${it.wks}: ${it.n1} has</span> ${inp(k, String(it.end1), { sm: true, size: 4 })} ` +
              `<span>${it.n2} has</span> ${inp(k, String(it.end2), { sm: true, size: 4 })} ` +
              `<span>Who has more?</span> ${choice(k, [it.n1, it.n2], it.winner)} ` +
              `<span>By how many?</span> ${inp(k, String(it.diff), { sm: true, size: 4 })}</div>`;
          }
          return `<div class="qhead"><span class="qn">${i + 1})</span><span>Every box holds <b>${it.per} ${it.thing}</b> (Rule: Output = Boxes × ${it.per}). <b>${it.n1}</b> buys ${it.packs1} boxes and <b>${it.n2}</b> buys ${it.packs2} boxes.</span></div>` +
            `<div class="qrow"><span>${it.n1}'s ${it.thing}:</span> ${inp(k, String(it.tot1), { sm: true, size: 4 })} ` +
            `<span>${it.n2}'s ${it.thing}:</span> ${inp(k, String(it.tot2), { sm: true, size: 4 })} ` +
            `<span>Combined total:</span> ${inp(k, String(it.combined), { sm: true, size: 4 })} ` +
            `<span>Difference:</span> ${inp(k, String(it.diff), { sm: true, size: 4 })}</div>`;
        })),
        `Make a quick mini-table for Week 1, Week 2, Week 3… to avoid off-by-one mistakes!`
      );

      return { 1: L1, 2: L2, 3: L3 };
    }
  });

  // =========================================================================
  // 16. 4.PFA.1 (Parent) — Increasing & decreasing patterns (+, −, ×) & I/O tables
  // =========================================================================

  register({
    code: "4.PFA.1",
    strand: "PFA",
    title: "Patterns & Input/Output Tables (+, −, ×)",
    parent: ["4.PFA.1.a", "4.PFA.1.b", "4.PFA.1.c", "4.PFA.1.d"],
    levels: [
      "Extend Sequences & Simple Pattern Tables",
      "Function Machines, Missing Inputs & Creation",
      "Debugging Tables & Contextual Word Problems"
    ],
    build(ctx) {
      // L1: 6 cells (2 extend seq, 1 dotPatternSvg, 2 I/O table, 1 create from rule)
      const l1 = ctx.gen(1, rng => {
        const s1 = makeSequence(rng, "+", { len: 6, maxK: 14 });
        const s2 = makeSequence(rng, "-", { len: 6, maxK: 12 });
        const vs = rng.int(2, 4), vd = rng.int(2, 4);
        const vCounts = [vs, vs + vd, vs + 2 * vd, vs + 3 * vd];
        const t1 = makeIOTable(rng, "*", { rows: 4, minK: 3, maxK: 8 });
        const t2 = makeIOTable(rng, "+", { rows: 4, minK: 5, maxK: 16 });
        const c1 = makeSequence(rng, "*", { len: 4, multKs: [2, 3] });
        return { id: `pfa1-l1-${s1.id}-${s2.id}-${t1.id}-${t2.id}-${c1.id}`, s1, s2, vCounts, vd, t1, t2, c1 };
      })[0];
      ctx.rec(1, 1, `Extend ${l1.s1.terms.slice(0, 4).join(", ")}`, `${l1.s1.terms[4]}, ${l1.s1.terms[5]} (${l1.s1.rule.desc})`, "4.PFA.1.a");
      ctx.rec(1, 2, `Extend ${l1.s2.terms.slice(0, 4).join(", ")}`, `${l1.s2.terms[4]}, ${l1.s2.terms[5]} (${l1.s2.rule.desc})`, "4.PFA.1.a");
      ctx.rec(1, 3, `Visual pattern (${l1.vCounts.slice(0, 3).join(", ")}) → Fig. 4`, `${l1.vCounts[3]} (+ ${l1.vd})`, "4.PFA.1.a");
      ctx.rec(1, 4, `I/O table (${l1.t1.rule.desc})`, `Rule: ${l1.t1.rule.desc}; Out = ${l1.t1.outs[3]}`, "4.PFA.1.b");
      ctx.rec(1, 5, `I/O table (${l1.t2.rule.desc})`, `Rule: ${l1.t2.rule.desc}; Out = ${l1.t2.outs[3]}`, "4.PFA.1.b");
      ctx.rec(1, 6, `Create from ${l1.c1.terms[0]}, ${l1.c1.rule.desc}`, l1.c1.terms.join(", "), "4.PFA.1.c");

      const L1 = S(ctx, 1, "Patterns & Rules Review", "Sequences, Visual Patterns & Tables",
        "Extend each number or visual pattern, find rules for the Input/Output tables, and build a pattern from a rule.",
        k => grid([
          qcell(1, `Extend and write the rule.`,
            `<div class="qrow"><b>${l1.s1.terms.slice(0, 4).join(", ")}</b>, ${inp(k, String(l1.s1.terms[4]), { sm: true, size: 3 })}, ${inp(k, String(l1.s1.terms[5]), { sm: true, size: 3 })}</div>` +
            `<div class="qrow"><span>Rule:</span> ${inp(k, l1.s1.rule.accept, { disp: l1.s1.rule.shortDisp, sm: true, size: 6 })}</div>`
          ),
          qcell(2, `Extend and write the rule.`,
            `<div class="qrow"><b>${l1.s2.terms.slice(0, 4).join(", ")}</b>, ${inp(k, String(l1.s2.terms[4]), { sm: true, size: 3 })}, ${inp(k, String(l1.s2.terms[5]), { sm: true, size: 3 })}</div>` +
            `<div class="qrow"><span>Rule:</span> ${inp(k, l1.s2.rule.accept, { disp: l1.s2.rule.shortDisp, sm: true, size: 6 })}</div>`
          ),
          qcell(3, `How many dots are in <b>Figure 4</b>?`,
            dotPatternSvg(l1.vCounts.slice(0, 3)) +
            `<div class="qrow"><span>Figure 4:</span> ${inp(k, String(l1.vCounts[3]), { sm: true, size: 4 })}</div>`
          ),
          qcell(4, `Find the rule and missing output.`,
            ioTableHtml("In", "Out", l1.t1.ins.map((x, j) => ({ inVal: x, outVal: l1.t1.outs[j], outBlank: j === 3, outAns: String(l1.t1.outs[3]) })), k, { horiz: true }) +
            `<div class="qrow"><span>Rule:</span> ${inp(k, l1.t1.rule.accept, { disp: l1.t1.rule.shortDisp, sm: true, size: 6 })}</div>`
          ),
          qcell(5, `Find the rule and missing output.`,
            ioTableHtml("In", "Out", l1.t2.ins.map((x, j) => ({ inVal: x, outVal: l1.t2.outs[j], outBlank: j === 3, outAns: String(l1.t2.outs[3]) })), k, { horiz: true }) +
            `<div class="qrow"><span>Rule:</span> ${inp(k, l1.t2.rule.accept, { disp: l1.t2.rule.shortDisp, sm: true, size: 6 })}</div>`
          ),
          qcell(6, `Start at <b>${l1.c1.terms[0]}</b>. Rule: <b>${l1.c1.rule.desc}</b>`,
            `<div class="qrow"><b>${l1.c1.terms[0]}</b>, ${inp(k, String(l1.c1.terms[1]), { sm: true, size: 3 })}, ${inp(k, String(l1.c1.terms[2]), { sm: true, size: 3 })}, ${inp(k, String(l1.c1.terms[3]), { sm: true, size: 3 })}</div>`
          )
        ], 2),
        `Patterns in Grade 4 use one operation at a time: <b>+</b>, <b>−</b>, or <b>×</b> on whole numbers.`
      );

      // L2: 4 cells — Function machine, table with missing in+out, create table from rule, contextual table
      const l2 = ctx.gen(1, rng => {
        const m = makeIOTable(rng, rng.pick(["*", "+"]), { rows: 4, minK: 4, maxK: 11 });
        const t = makeIOTable(rng, "-", { rows: 5, minK: 4, maxK: 15 });
        const c = makeIOTable(rng, "*", { rows: 4, minK: 3, maxK: 9 });
        const w = makeContextPattern(rng, "*");
        return { id: `pfa1-l2-${m.id}-${t.id}-${c.id}-${w.id}`, m, t, c, w };
      })[0];
      ctx.rec(2, 1, `Function machine (${l2.m.rule.desc})`, `Rule: ${l2.m.rule.desc}; Out=${l2.m.outs[3]}`, "4.PFA.1.b");
      ctx.rec(2, 2, `I/O table (${l2.t.rule.desc})`, `Rule: ${l2.t.rule.desc}; Out=${l2.t.outs[3]}; In=${l2.t.ins[4]}`, "4.PFA.1.b");
      ctx.rec(2, 3, `Build table for Output = Input ${l2.c.rule.sym}`, l2.c.outs.join(", "), "4.PFA.1.c");
      ctx.rec(2, 4, `${l2.w.story}`, `Missing outputs: ${l2.w.outs[2]}, ${l2.w.outs[3]}`, "4.PFA.1.d");

      const L2 = S(ctx, 2, "Input/Output Tables & Context", "Function Machines, Creation & Stories",
        "Complete each function machine, input/output table, and real-world pattern table.",
        k => grid([
          qcell(1, `<b>Function Machine</b>`,
            `<div class="small">Examples: ${l2.m.ins[0]}→${l2.m.outs[0]}, ${l2.m.ins[1]}→${l2.m.outs[1]}, ${l2.m.ins[2]}→${l2.m.outs[2]}</div>` +
            funcMachineSvg(l2.m.ins[3], k ? l2.m.rule.shortDisp : "?", k ? l2.m.outs[3] : "?") +
            `<div class="qrow"><span>Rule:</span> ${inp(k, l2.m.rule.accept, { disp: l2.m.rule.shortDisp, sm: true, size: 6 })} <span>Out:</span> ${inp(k, String(l2.m.outs[3]), { sm: true, size: 4 })}</div>`
          ),
          qcell(2, `Find rule, missing Output & missing Input.`,
            ioTableHtml("Input", "Output", l2.t.ins.map((x, j) => ({
              inVal: x, outVal: l2.t.outs[j], outBlank: j === 3, outAns: String(l2.t.outs[3]), inBlank: j === 4, inAns: String(l2.t.ins[4])
            })), k) +
            `<div class="qrow"><span>Rule:</span> ${inp(k, l2.t.rule.accept, { disp: l2.t.rule.shortDisp, sm: true, size: 6 })}</div>`
          ),
          qcell(3, `Build table: <b>Output = Input ${l2.c.rule.sym}</b>`,
            ioTableHtml("Input", "Output", l2.c.ins.map((x, j) => ({ inVal: x, outVal: l2.c.outs[j], outBlank: true, outAns: String(l2.c.outs[j]) })), k)
          ),
          qcell(4, l2.w.story,
            ioTableHtml(l2.w.inL, l2.w.outL, l2.w.ins.slice(0, 4).map((x, j) => ({ inVal: x, outVal: l2.w.outs[j], outBlank: j >= 2, outAns: String(l2.w.outs[j]) })), k, { horiz: true }) +
            `<div class="qrow"><span>Rule:</span> ${inp(k, l2.w.rule.accept, { disp: l2.w.rule.shortDisp, sm: true, size: 6 })}</div>`
          )
        ], 2),
        `Always verify your rule works on every given row before filling the blanks.`
      );

      // L3: 4 vlist items — Visual pattern to Fig. 6, spot table error, compare 2 created patterns, multistep contextual story
      const l3 = ctx.gen(1, rng => {
        const vs = rng.int(2, 5), vd = rng.int(3, 5);
        const vCounts = range(0, 5).map(i => vs + i * vd);
        const errT = makeIOTable(rng, "*", { rows: 5, minK: 4, maxK: 9 });
        const badIdx = rng.int(2, 4);
        const shown = errT.outs.slice(); shown[badIdx] += rng.pick([2, 3, 5]);
        const sA = rng.int(4, 10), dA = rng.int(4, 8);
        const sB = rng.int(4, 10), dB = rng.int(4, 8);
        if (dA === dB) return null;
        const tA = range(0, 3).map(i => sA + i * dA), tB = range(0, 3).map(i => sB + i * dB);
        const w = makeContextPattern(rng, "*");
        const [n1, n2] = pickNames(rng, 2);
        const p1 = rng.int(3, 6), p2 = rng.int(p1 + 2, p1 + 5);
        const kW = w.rule.k;
        return {
          id: `pfa1-l3-${vs}+${vd}-${errT.id}-${sA}+${dA}-${sB}+${dB}-${kW}-${p1}-${p2}`,
          vCounts, vd, errT, badIdx, shown,
          sA, dA, sB, dB, tA, tB, diffAB: Math.abs(tA[3] - tB[3]),
          n1, n2, kW, p1, p2, totW: (p1 + p2) * kW, diffW: (p2 - p1) * kW,
          inL: w.inL, outL: w.outL
        };
      })[0];
      ctx.rec(3, 1, `Visual tile pattern (${l3.vCounts.slice(0, 3).join(", ")}) → Fig. 6`, `Rule: + ${l3.vd}; Fig. 6 = ${l3.vCounts[5]}`, "4.PFA.1.a");
      ctx.rec(3, 2, `Spot wrong output in table (${l3.errT.rule.desc})`, `Input ${l3.errT.ins[l3.badIdx]}: should be ${l3.errT.outs[l3.badIdx]}`, "4.PFA.1.b");
      ctx.rec(3, 3, `Compare A (${l3.sA}, +${l3.dA}) vs B (${l3.sB}, +${l3.dB}) at 4th term`, `A4=${l3.tA[3]}, B4=${l3.tB[3]}; Diff=${l3.diffAB}`, "4.PFA.1.c");
      ctx.rec(3, 4, `${l3.kW} ${l3.outL.toLowerCase()} per ${l3.inL.toLowerCase()}: ${l3.p1} and ${l3.p2}`, `Total = ${l3.totW}; Diff = ${l3.diffW}`, "4.PFA.1.d");

      const L3 = S(ctx, 3, "Patterns & Algebra Challenge", "Visual Rules, Debugging & Multistep Stories",
        "Solve each multi-part pattern problem using +, −, and × rules on whole numbers.",
        k => vlist([
          `<div class="qhead"><span class="qn">1)</span><span>Predict the <b>6th figure</b> in this growing square pattern.</span></div>` +
          `<div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap">${dotPatternSvg(l3.vCounts.slice(0, 3), { shape: "square" })}` +
          `<div class="qrow"><span>Rule:</span> ${inp(k, ruleObj("+", l3.vd).accept, { disp: `+ ${l3.vd}`, sm: true, size: 6 })} <span>Figure 6:</span> ${inp(k, String(l3.vCounts[5]), { sm: true, size: 4 })}</div></div>`,

          `<div class="qhead"><span class="qn">2)</span><span>Find the ONE incorrect output in this table and fix it.</span></div>` +
          `<div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap">` +
          ioTableHtml("In", "Out", l3.errT.ins.map((x, j) => ({ inVal: x, outVal: l3.shown[j] })), k, { horiz: true }) +
          `<div class="qrow"><span>Wrong Input:</span> ${choice(k, l3.errT.ins.map(String), l3.badIdx)} <span>Correct Out:</span> ${inp(k, String(l3.errT.outs[l3.badIdx]), { sm: true, size: 4 })}</div></div>`,

          `<div class="qhead"><span class="qn">3)</span><span><b>Pattern A:</b> Start at ${l3.sA}, Add ${l3.dA}. &nbsp; <b>Pattern B:</b> Start at ${l3.sB}, Add ${l3.dB}.</span></div>` +
          `<div class="qrow"><span>4th term of A:</span> ${inp(k, String(l3.tA[3]), { sm: true, size: 4 })} ` +
          `<span>4th term of B:</span> ${inp(k, String(l3.tB[3]), { sm: true, size: 4 })} ` +
          `<span>Difference:</span> ${inp(k, String(l3.diffAB), { sm: true, size: 4 })}</div>`,

          `<div class="qhead"><span class="qn">4)</span><span>Use the rule <b>${l3.outL} = ${l3.inL} × ${l3.kW}</b>. ${l3.n1} has ${l3.p1} ${l3.inL.toLowerCase()} and ${l3.n2} has ${l3.p2} ${l3.inL.toLowerCase()}.</span></div>` +
          `<div class="qrow"><span>Combined ${l3.outL.toLowerCase()}:</span> ${inp(k, String(l3.totW), { sm: true, size: 4 })} ` +
          `<span>How many more does ${l3.n2} have?</span> ${inp(k, String(l3.diffW), { sm: true, size: 4 })}</div>`
        ]),
        `Write out the intermediate steps for each pattern before adding or subtracting.`
      );

      return { 1: L1, 2: L2, 3: L3 };
    }
  });
})();
