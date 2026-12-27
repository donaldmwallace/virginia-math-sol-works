/* Interactive Worksheet Runtime — Virginia 2023 Grade 6 Math SOL
 * Handles fillable inputs, clickable choices/ovals/comparisons, drag-and-drop ordering,
 * click-to-connect matching lines, cut-and-slide parallelograms, interactive number lines,
 * inequality graphs, coordinate planes (points, auto-polygons, proportional lines, quadrants),
 * symmetry line drawing, balance-point dot plots, math-aware auto-grading, and localStorage persistence.
 */
(function (root) {
  "use strict";

  const SVG_NS = "http://www.w3.org/2000/svg";
  const BLUE = "#1a56db";
  const GREEN = "#15803d";
  const RED = "#b3261e";
  const KEY_RED = "#b3261e";
  const HDR_KEY = "va_g6_hdr";
  const WORK_PREFIX = "va_g6_work:";

  let scoreCallback = null;
  let activeChip = null;      // { groupEl, chipEl } for click-to-place ordering
  let activeMatch = null;     // { matchEl, side, idx, el } for click-to-connect matching
  let dragChipInfo = null;    // { groupEl, chipIdx, val, html } for HTML5 drag-and-drop
  let dragPara = null;        // active parallelogram triangle drag state

  function svgEl(tag, attrs = {}) {
    const el = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, String(v));
    return el;
  }

  function fmtInt(n) { return n < 0 ? `−${Math.abs(n)}` : String(n); }

  function sheetKey(paper) {
    if (!paper) return null;
    const c = paper.dataset.code, l = paper.dataset.level, v = paper.dataset.ver;
    return (c && l && v) ? `${WORK_PREFIX}${c}:${l}:${v}` : null;
  }

  function isStudent(el) {
    const p = el && el.closest ? el.closest(".paper") : null;
    return p && p.dataset.sheetRole === "student" ? p : null;
  }

  function readStorage(k) {
    try { const raw = localStorage.getItem(k); return raw ? JSON.parse(raw) : null; } catch (e) { return null; }
  }
  function writeStorage(k, obj) {
    try { localStorage.setItem(k, JSON.stringify(obj)); } catch (e) {}
  }
  function removeStorage(k) {
    try { localStorage.removeItem(k); } catch (e) {}
  }

  // ---------------------------------------------------------------- SVG state helpers & renderers
  function getSvgState(el) {
    if (!el._fiState) {
      const kind = el.dataset.fiSvg;
      if (kind === "intline") el._fiState = { pts: [] };
      else if (kind === "ineq") el._fiState = { c: null, closed: true, right: true };
      else if (kind === "paracut") el._fiState = { slid: false };
      else if (kind === "coord") el._fiState = { pts: [], quads: { Q1: "", Q2: "", Q3: "", Q4: "" } };
      else if (kind === "sym") el._fiState = { lines: [] };
      else if (kind === "balance") el._fiState = { val: null };
      else el._fiState = {};
    }
    return el._fiState;
  }

  function renderIntLine(svg) {
    const st = getSvgState(svg);
    const layer = svg.querySelector(".fi-layer");
    if (!layer) return;
    layer.innerHTML = "";
    const min = +svg.dataset.min, max = +svg.dataset.max;
    const L = +svg.dataset.l, Rr = +svg.dataset.r, y = +svg.dataset.y, sz = +(svg.dataset.size || 10.5);
    const sx = v => L + (Rr - L) * (v - min) / (max - min);
    const sorted = [...st.pts].sort((a, b) => a - b);
    for (const v of sorted) {
      const x = sx(v);
      layer.appendChild(svgEl("circle", { cx: x.toFixed(1), cy: y, r: 4.8, fill: BLUE, stroke: "#fff", "stroke-width": 1.2, "pointer-events": "none" }));
      const t = svgEl("text", { x: x.toFixed(1), y: y - 10, "text-anchor": "middle", "font-weight": 700, fill: BLUE, "font-size": sz + 0.5, "pointer-events": "none" });
      t.textContent = fmtInt(v);
      layer.appendChild(t);
    }
  }

  function renderIneq(wrap) {
    const st = getSvgState(wrap);
    const svg = wrap.querySelector("svg");
    const layer = svg && svg.querySelector(".fi-layer");
    if (!layer) return;
    layer.innerHTML = "";
    // Sync button highlight states
    wrap.querySelectorAll(".fi-ineq-ctl button").forEach(btn => {
      const act = btn.dataset.act;
      const on = (act === "closed" && st.closed) || (act === "open" && !st.closed) ||
                 (act === "right" && st.right) || (act === "left" && !st.right);
      btn.classList.toggle("on", on);
    });
    if (st.c === null || st.c === undefined) return;
    const min = +wrap.dataset.min, max = +wrap.dataset.max;
    const L = +wrap.dataset.l, Rr = +wrap.dataset.r, y = +wrap.dataset.y;
    const sx = v => L + (Rr - L) * (v - min) / (max - min);
    const cx = sx(st.c);
    const tx = st.right ? Rr + 9 : L - 9;
    layer.appendChild(svgEl("line", { x1: cx.toFixed(1), y1: y, x2: tx.toFixed(1), y2: y, stroke: BLUE, "stroke-width": 3.8, "pointer-events": "none" }));
    const arrow = st.right
      ? `M${Rr + 14} ${y} l-8 -5 v10 z`
      : `M${L - 14} ${y} l8 -5 v10 z`;
    layer.appendChild(svgEl("path", { d: arrow, fill: BLUE, "pointer-events": "none" }));
    layer.appendChild(svgEl("circle", { cx: cx.toFixed(1), cy: y, r: 5.2, fill: st.closed ? BLUE : "#fff", stroke: BLUE, "stroke-width": 2.2, "pointer-events": "none" }));
  }

  function renderParaCut(svg) {
    const st = getSvgState(svg);
    const dx = +svg.dataset.dx || 104;
    const tri = svg.querySelector(".fi-slide-tri");
    if (tri) {
      tri.style.transition = "transform 0.25s ease";
      tri.style.transform = st.slid ? `translateX(${dx}px)` : "translateX(0px)";
      tri.setAttribute("data-tx", st.slid ? String(dx) : "0");
      tri.dataset.slid = st.slid ? "1" : "0";
      const arrow = tri.querySelector("text");
      if (arrow) arrow.textContent = st.slid ? "✓" : "→";
    }
    const hint = svg.parentElement && svg.parentElement.querySelector(".fi-hint");
    if (hint) hint.textContent = st.slid ? "✓ Rectangle formed! (click to slide back)" : "Drag or click shaded triangle →";
  }

  function renderCoord(svg) {
    const st = getSvgState(svg);
    const layer = svg.querySelector(".fi-layer");
    if (!layer) return;
    layer.innerHTML = "";
    const mode = svg.dataset.mode || "points";
    const xmin = +svg.dataset.xmin, xmax = +svg.dataset.xmax;
    const ymin = +svg.dataset.ymin, ymax = +svg.dataset.ymax;
    const pad = +svg.dataset.pad, W = +svg.dataset.size, Hh = W;
    const sx = x => pad + (W - 2 * pad) * (x - xmin) / (xmax - xmin);
    const sy = y => Hh - pad - (Hh - 2 * pad) * (y - ymin) / (ymax - ymin);

    if (mode === "quads") {
      const pos = {
        Q1: [sx(xmax * 0.55), sy(ymax * 0.55)],
        Q2: [sx(xmin * 0.55), sy(ymax * 0.55)],
        Q3: [sx(xmin * 0.55), sy(ymin * 0.55)],
        Q4: [sx(xmax * 0.55), sy(ymin * 0.55)]
      };
      for (const qk of ["Q1", "Q2", "Q3", "Q4"]) {
        const val = st.quads[qk];
        if (!val) continue;
        const [tx, ty] = pos[qk];
        const t = svgEl("text", { x: tx.toFixed(1), y: (ty + 5).toFixed(1), "text-anchor": "middle", "font-size": 14, "font-weight": 700, fill: BLUE, "pointer-events": "none" });
        t.textContent = val;
        layer.appendChild(t);
      }
      return;
    }

    const pts = st.pts || [];
    let labels = [];
    try { labels = JSON.parse(svg.dataset.labels || "[]"); } catch (e) {}

    if (mode === "poly" && pts.length >= 2) {
      // Order polygon vertices around centroid when >= 3 so clicks in any order draw a clean non-crossing polygon
      let ordered = pts.slice();
      if (ordered.length >= 3) {
        const cx = ordered.reduce((a, p) => a + p[0], 0) / ordered.length;
        const cy = ordered.reduce((a, p) => a + p[1], 0) / ordered.length;
        ordered.sort((a, b) => Math.atan2(a[1] - cy, a[0] - cx) - Math.atan2(b[1] - cy, b[0] - cx));
      }
      const ptsStr = ordered.map(([x, y]) => `${sx(x).toFixed(1)},${sy(y).toFixed(1)}`).join(" ");
      if (ordered.length >= 3) {
        layer.appendChild(svgEl("polygon", { points: ptsStr, fill: "rgba(26,86,219,0.14)", stroke: BLUE, "stroke-width": 2, "pointer-events": "none" }));
      } else {
        layer.appendChild(svgEl("polyline", { points: ptsStr, fill: "none", stroke: BLUE, "stroke-width": 2, "pointer-events": "none" }));
      }
    } else if (mode === "line" && pts.length >= 2) {
      const sorted = pts.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]);
      const ptsStr = sorted.map(([x, y]) => `${sx(x).toFixed(1)},${sy(y).toFixed(1)}`).join(" ");
      layer.appendChild(svgEl("polyline", { points: ptsStr, fill: "none", stroke: BLUE, "stroke-width": 2.2, "pointer-events": "none" }));
    }

    pts.forEach(([x, y], idx) => {
      const px = sx(x), py = sy(y);
      layer.appendChild(svgEl("circle", { cx: px.toFixed(1), cy: py.toFixed(1), r: 4.3, fill: BLUE, stroke: "#fff", "stroke-width": 1.1, "pointer-events": "none" }));
      const lab = labels[idx] || "";
      if (lab) {
        const t = svgEl("text", { x: (px + 6).toFixed(1), y: (py - 5).toFixed(1), "font-weight": 700, "font-size": 10.5, fill: BLUE, "pointer-events": "none" });
        t.textContent = lab;
        layer.appendChild(t);
      }
    });
  }

  function renderSym(svg) {
    const st = getSvgState(svg);
    const layer = svg.querySelector(".fi-layer");
    if (!layer) return;
    layer.innerHTML = "";
    const sides = +svg.dataset.sides, size = +svg.dataset.size;
    const cx = size / 2, cy = size / 2, r = size * 0.38, ext = r * 1.18;
    for (const i of st.lines) {
      const a = -Math.PI / 2 + (Math.PI * i) / sides + (sides === 4 ? Math.PI / 4 : 0);
      layer.appendChild(svgEl("line", {
        x1: (cx - ext * Math.cos(a)).toFixed(1), y1: (cy - ext * Math.sin(a)).toFixed(1),
        x2: (cx + ext * Math.cos(a)).toFixed(1), y2: (cy + ext * Math.sin(a)).toFixed(1),
        stroke: BLUE, "stroke-width": 1.7, "stroke-dasharray": "3,2", "pointer-events": "none"
      }));
    }
  }

  function renderBalance(svg) {
    const st = getSvgState(svg);
    const layer = svg.querySelector(".fi-layer");
    if (!layer) return;
    layer.innerHTML = "";
    if (st.val === null || st.val === undefined) return;
    const lo = +svg.dataset.lo, hi = +svg.dataset.hi;
    const L = +svg.dataset.l, Rr = +svg.dataset.r, y = +svg.dataset.y;
    const sx = v => L + (Rr - L) * (v - lo) / (hi - lo);
    const fx = sx(st.val);
    if (svg.dataset.mode === "addDot") {
      let counts = {};
      try { counts = JSON.parse(svg.dataset.counts || "{}"); } catch (e) {}
      const k = counts[st.val] || 0;
      layer.appendChild(svgEl("circle", { cx: fx.toFixed(1), cy: (y - 10 - k * 10).toFixed(1), r: 4.5, fill: BLUE, stroke: "#fff", "stroke-width": 1.2, "pointer-events": "none" }));
    } else {
      layer.appendChild(svgEl("polygon", { points: `${fx.toFixed(1)},${y + 1} ${(fx - 6.5).toFixed(1)},${y + 13} ${(fx + 6.5).toFixed(1)},${y + 13}`, fill: BLUE, "pointer-events": "none" }));
    }
  }

  // ---------------------------------------------------------------- Match widget line drawing
  function getMatchMap(matchEl) {
    if (!matchEl._fiMap) matchEl._fiMap = {};
    return matchEl._fiMap;
  }

  function drawMatchLines(matchEl, gradeMode = false) {
    if (matchEl.dataset.frozenLines === "1") return;
    const svg = matchEl.querySelector("svg.fi-mlines");
    if (!svg) return;
    const br = matchEl.getBoundingClientRect();
    if (!br.width || !matchEl.offsetWidth) return;
    const scale = br.width / matchEl.offsetWidth;
    svg.innerHTML = "";

    const isKey = matchEl.dataset.key === "1";
    let ansMap = [];
    try { ansMap = JSON.parse(matchEl.dataset.ans || "[]"); } catch (e) {}

    const map = isKey
      ? Object.fromEntries(ansMap.map((r, l) => [l, r]))
      : getMatchMap(matchEl);

    // Update linked dot visual state for student widgets
    if (!isKey) {
      const usedR = new Set(Object.values(map).map(Number));
      matchEl.querySelectorAll(".fi-mitem").forEach(item => {
        const side = item.dataset.side, idx = +item.dataset.i;
        const linked = side === "L" ? (idx in map) : usedR.has(idx);
        item.classList.toggle("fi-linked", linked);
      });
    }

    for (const [lStr, rVal] of Object.entries(map)) {
      const lIdx = +lStr, rIdx = +rVal;
      const lDot = matchEl.querySelector(`.fi-mitem[data-side="L"][data-i="${lIdx}"] .fi-mdot`);
      const rDot = matchEl.querySelector(`.fi-mitem[data-side="R"][data-i="${rIdx}"] .fi-mdot`);
      if (!lDot || !rDot) continue;
      const lr = lDot.getBoundingClientRect(), rr = rDot.getBoundingClientRect();
      const x1 = (lr.left + lr.width / 2 - br.left) / scale;
      const y1 = (lr.top + lr.height / 2 - br.top) / scale;
      const x2 = (rr.left + rr.width / 2 - br.left) / scale;
      const y2 = (rr.top + rr.height / 2 - br.top) / scale;
      let stroke = isKey ? KEY_RED : BLUE;
      if (gradeMode && !isKey) stroke = (ansMap[lIdx] === rIdx) ? GREEN : RED;
      // Smooth slight Bezier curve so crossing lines are easy to follow
      const mx = (x1 + x2) / 2;
      const path = svgEl("path", {
        d: `M${x1.toFixed(1)} ${y1.toFixed(1)} C${mx.toFixed(1)} ${y1.toFixed(1)} ${mx.toFixed(1)} ${y2.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`,
        fill: "none", stroke, "stroke-width": isKey ? 2 : 2.4, "stroke-linecap": "round"
      });
      svg.appendChild(path);
    }
  }

  function drawAllMatchLines(rootEl) {
    if (!rootEl) return;
    rootEl.querySelectorAll(".fi-match").forEach(m => drawMatchLines(m, m.dataset.graded === "1"));
  }

  // ---------------------------------------------------------------- Ordering chips helper (6.NS.1.e L2)
  function placeChipInSlot(groupEl, chipEl, slotEl) {
    if (!groupEl || !chipEl || !slotEl) return;
    const chipIdx = chipEl.dataset.chipIdx;
    // If this chip was already in another slot, clear that slot first
    groupEl.querySelectorAll(".fi-drop").forEach(s => {
      if (s.dataset.chipIdx === chipIdx) {
        s.dataset.chipIdx = "";
        s.dataset.val = "";
        const v = s.querySelector(".fi-val");
        if (v) v.innerHTML = "";
      }
    });
    // If target slot already had a different chip, free that old chip
    if (slotEl.dataset.chipIdx && slotEl.dataset.chipIdx !== chipIdx) {
      const old = groupEl.querySelector(`.fi-chip[data-chip-idx="${slotEl.dataset.chipIdx}"]`);
      if (old) old.classList.remove("fi-used");
    }
    slotEl.dataset.chipIdx = chipIdx;
    slotEl.dataset.val = chipEl.dataset.val || "";
    const v = slotEl.querySelector(".fi-val");
    if (v) v.innerHTML = chipEl.innerHTML;
    chipEl.classList.add("fi-used");
    chipEl.classList.remove("fi-active");
    if (activeChip && activeChip.chipEl === chipEl) activeChip = null;
  }

  function clearOrderSlot(groupEl, slotEl) {
    const oldIdx = slotEl.dataset.chipIdx;
    if (oldIdx) {
      const old = groupEl.querySelector(`.fi-chip[data-chip-idx="${oldIdx}"]`);
      if (old) old.classList.remove("fi-used");
    }
    slotEl.dataset.chipIdx = "";
    slotEl.dataset.val = "";
    const v = slotEl.querySelector(".fi-val");
    if (v) v.innerHTML = "";
  }

  // ---------------------------------------------------------------- Persistence (Save & Restore)
  function saveHeader(paper) {
    const n = paper.querySelector('input[data-fi-hdr="name"]');
    const d = paper.querySelector('input[data-fi-hdr="date"]');
    writeStorage(HDR_KEY, { name: n ? n.value : "", date: d ? d.value : "" });
  }

  function saveSheet(paper) {
    const key = sheetKey(paper);
    if (!key) return;
    const data = {
      blanks: [...paper.querySelectorAll('[data-fi="blank"], [data-fi="wline"]')].map(el => el.value),
      choices: [...paper.querySelectorAll('[data-fi="choice"], [data-fi="words"]')].map(g =>
        [...g.querySelectorAll(".fi-opt.fi-sel")].map(x => +x.dataset.idx)
      ),
      cmps: [...paper.querySelectorAll('[data-fi="cmp"]')].map(b => b.dataset.val || ""),
      orders: [...paper.querySelectorAll('[data-fi="order"]')].map(g =>
        [...g.querySelectorAll(".fi-drop")].map(s => s.dataset.chipIdx || "")
      ),
      matches: [...paper.querySelectorAll('[data-fi="match"]')].map(m => ({ ...getMatchMap(m) })),
      svgs: [...paper.querySelectorAll('[data-fi-svg]')].map(el => JSON.parse(JSON.stringify(getSvgState(el))))
    };
    writeStorage(key, data);
  }

  function hydrate(container) {
    if (!container) return;
    // Render static answer key match lines too
    container.querySelectorAll('.paper[data-sheet-role="key"] .fi-match').forEach(m => drawMatchLines(m, false));

    const paper = container.querySelector('.paper[data-sheet-role="student"]');
    if (!paper) return;

    // Restore global Name / Date
    const hdr = readStorage(HDR_KEY);
    if (hdr) {
      const n = paper.querySelector('input[data-fi-hdr="name"]');
      const d = paper.querySelector('input[data-fi-hdr="date"]');
      if (n && hdr.name) n.value = hdr.name;
      if (d && hdr.date) d.value = hdr.date;
    }

    const key = sheetKey(paper);
    const saved = key ? readStorage(key) : null;
    if (saved) {
      const blanks = [...paper.querySelectorAll('[data-fi="blank"], [data-fi="wline"]')];
      (saved.blanks || []).forEach((v, i) => { if (blanks[i] && v != null) blanks[i].value = v; });

      const groups = [...paper.querySelectorAll('[data-fi="choice"], [data-fi="words"]')];
      (saved.choices || []).forEach((arr, i) => {
        if (!groups[i]) return;
        const set = new Set(arr);
        groups[i].querySelectorAll(".fi-opt").forEach(o => o.classList.toggle("fi-sel", set.has(+o.dataset.idx)));
      });

      const cmps = [...paper.querySelectorAll('[data-fi="cmp"]')];
      (saved.cmps || []).forEach((v, i) => {
        if (!cmps[i]) return;
        cmps[i].dataset.val = v || "";
        cmps[i].textContent = v || "";
        cmps[i].classList.toggle("fi-filled", !!v);
      });

      const orders = [...paper.querySelectorAll('[data-fi="order"]')];
      (saved.orders || []).forEach((slotChips, i) => {
        const g = orders[i];
        if (!g) return;
        const slots = [...g.querySelectorAll(".fi-drop")];
        slotChips.forEach((cIdx, j) => {
          if (cIdx !== "" && slots[j]) {
            const chip = g.querySelector(`.fi-chip[data-chip-idx="${cIdx}"]`);
            if (chip) placeChipInSlot(g, chip, slots[j]);
          }
        });
      });

      const matches = [...paper.querySelectorAll('[data-fi="match"]')];
      (saved.matches || []).forEach((mObj, i) => {
        if (!matches[i] || !mObj) return;
        matches[i]._fiMap = { ...mObj };
      });

      const svgs = [...paper.querySelectorAll('[data-fi-svg]')];
      (saved.svgs || []).forEach((st, i) => {
        if (!svgs[i] || !st) return;
        svgs[i]._fiState = JSON.parse(JSON.stringify(st));
        const kind = svgs[i].dataset.fiSvg;
        if (kind === "intline") renderIntLine(svgs[i]);
        else if (kind === "ineq") renderIneq(svgs[i]);
        else if (kind === "paracut") renderParaCut(svgs[i]);
        else if (kind === "coord") renderCoord(svgs[i]);
        else if (kind === "sym") renderSym(svgs[i]);
        else if (kind === "balance") renderBalance(svgs[i]);
      });
    } else {
      // Ensure initial render of default states
      paper.querySelectorAll('[data-fi-svg="ineq"]').forEach(renderIneq);
    }

    requestAnimationFrame(() => drawAllMatchLines(container));
  }

  // ---------------------------------------------------------------- Math-aware answer normalization & grading
  const SUP_MAP = { "⁰": "0", "¹": "1", "²": "2", "³": "3", "⁴": "4", "⁵": "5", "⁶": "6", "⁷": "7", "⁸": "8", "⁹": "9" };
  const FRAC_UNI = { "½": "1/2", "⅓": "1/3", "⅔": "2/3", "¼": "1/4", "¾": "3/4", "⅕": "1/5", "⅖": "2/5", "⅗": "3/5", "⅘": "4/5", "⅙": "1/6", "⅚": "5/6", "⅛": "1/8", "⅜": "3/8", "⅝": "5/8", "⅞": "7/8" };

  function normText(s) {
    s = String(s || "").trim();
    s = s.replace(/[−–—]/g, "-");
    s = s.replace(/[×·]/g, "*").replace(/÷/g, "/");
    s = s.replace(/≤/g, "<=").replace(/≥/g, ">=").replace(/≠/g, "!=");
    s = s.replace(/≅/g, "=");
    s = s.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, m => "^" + [...m].map(c => SUP_MAP[c] || c).join(""));
    s = s.replace(/[½⅓⅔¼¾⅕⅖⅗⅘⅙⅚⅛⅜⅝⅞]/g, c => " " + (FRAC_UNI[c] || c));
    s = s.replace(/\s+/g, " ").trim();
    return s;
  }

  function stripUnits(s) {
    return s.replace(/[$°]/g, "")
      .replace(/,/g, "")
      .replace(/\b(sq\.?\s*(cm|m|ft|in|yd|mi|km|mm|u|units?)|square\s*(cm|m|ft|in|yd|mi|km|mm|units?)|cm\^2|m\^2|ft\^2|in\^2|cm|mm|km|m|ft|feet|in|inches|yd|yards|mi|miles|u|units?|dollars?|cents?|hrs?|hours?|mins?|minutes?|secs?|seconds?|lbs?|pounds?|oz|kg|g|grams?|cups?|gallons?|gal|liters?|pts?|points?|people|students?|books?|shirts?|tickets?|muffins?|pages?|pans?|pieces?|bags?|boxes?|groups?|sides?|lines?|per\s*1|each|deg|degrees?)\b/gi, "")
      .replace(/\s+/g, " ").trim();
  }

  function parseNumeric(raw) {
    let s = stripUnits(normText(raw)).replace(/%$/, "").trim();
    if (!s) return null;
    // Mixed number: -2 3/4 or 1 1/2
    let m = s.match(/^(-?\d+)\s+(\d+)\s*\/\s*(\d+)$/);
    if (m) {
      const w = parseInt(m[1], 10), n = parseInt(m[2], 10), d = parseInt(m[3], 10);
      if (d === 0) return null;
      return w < 0 ? w - n / d : w + n / d;
    }
    // Fraction: -3/4
    m = s.match(/^(-?\d+)\s*\/\s*(-?\d+)$/);
    if (m) {
      const n = parseInt(m[1], 10), d = parseInt(m[2], 10);
      return d === 0 ? null : n / d;
    }
    // Power: 4^2
    m = s.match(/^(-?\d+)\s*\^\s*(\d+)$/);
    if (m) return Math.pow(parseInt(m[1], 10), parseInt(m[2], 10));
    // Plain number
    if (/^[+-]?\d*\.?\d+$/.test(s)) return parseFloat(s);
    return null;
  }

  function flipIneqStr(s) {
    const m = s.match(/^([a-z])\s*(<=|>=|<|>)\s*(-?\d+(?:\.\d+)?)$/);
    if (m) {
      const flip = { "<": ">", ">": "<", "<=": ">=", ">=": "<=" };
      return `${m[3]} ${flip[m[2]]} ${m[1]}`;
    }
    const m2 = s.match(/^(-?\d+(?:\.\d+)?)\s*(<=|>=|<|>)\s*([a-z])$/);
    if (m2) {
      const flip = { "<": ">", ">": "<", "<=": ">=", ">=": "<=" };
      return `${m2[3]} ${flip[m2[2]]} ${m2[1]}`;
    }
    return null;
  }

  function compareAnswer(userRaw, expRaw) {
    const u0 = normText(userRaw), e0 = normText(expRaw);
    if (!u0) return false;
    const ul = u0.toLowerCase(), el = e0.toLowerCase();
    if (ul === el) return true;

    // Compact space-insensitive match (e.g. "(-3, 2)" vs "(-3,2)", "x >= 4" vs "x>=4")
    const uc = ul.replace(/\s+/g, ""), ec = el.replace(/\s+/g, "");
    if (uc === ec) return true;

    // Quadrant / axis shorthand
    const qMap = {
      "quadrant i": ["i", "q1", "1", "quad 1", "quad i", "quadrant 1"],
      "quadrant ii": ["ii", "q2", "2", "quad 2", "quad ii", "quadrant 2"],
      "quadrant iii": ["iii", "q3", "3", "quad 3", "quad iii", "quadrant 3"],
      "quadrant iv": ["iv", "q4", "4", "quad 4", "quad iv", "quadrant 4"],
      "x-axis": ["x axis", "xaxis", "x"],
      "y-axis": ["y axis", "yaxis", "y"],
      "origin": ["(0,0)", "(0, 0)", "0,0"]
    };
    if (qMap[el] && qMap[el].includes(ul)) return true;

    // Regular polygon shorthand ("regular hexagon" <-> "hexagon")
    if (el.startsWith("regular ") && ul === el.slice(8)) return true;

    // Yes/No, True/False shorthand
    if ((el === "yes" && ul === "y") || (el === "no" && ul === "n") ||
        (el === "true" && ul === "t") || (el === "false" && ul === "f")) return true;

    // Inequality reversal (e.g. "2 <= x" <-> "x >= 2")
    const uClean = ul.replace(/\s*(<=|>=|<|>)\s*/g, " $1 ");
    const eClean = el.replace(/\s*(<=|>=|<|>)\s*/g, " $1 ");
    if (uClean === eClean) return true;
    const flipped = flipIneqStr(eClean);
    if (flipped && uClean === flipped) return true;

    // Variable equation prefix ("x = 5" <-> "5")
    const eEq = e0.match(/^[a-zA-Z]\s*=\s*(.+)$/);
    if (eEq && compareAnswer(userRaw, eEq[1])) return true;
    const uEq = u0.match(/^[a-zA-Z]\s*=\s*(.+)$/);
    if (uEq && compareAnswer(uEq[1], expRaw)) return true;

    // Ratio forms ("3:5" <-> "3 to 5" <-> "3/5")
    const rExp = el.match(/^(\d+)\s*(?::|to)\s*(\d+)$/);
    if (rExp) {
      const rUsr = ul.match(/^(\d+)\s*(?::|to|\/)\s*(\d+)$/);
      if (rUsr && +rUsr[1] === +rExp[1] && +rUsr[2] === +rExp[2]) return true;
    }

    // Comma-separated list of numbers or ordered pairs (e.g. "-6, -2, 0, 4" or "(-3, 2)")
    if (e0.includes(",")) {
      const uParts = u0.replace(/[()]/g, "").split(",").map(x => x.trim()).filter(Boolean);
      const eParts = e0.replace(/[()]/g, "").split(",").map(x => x.trim()).filter(Boolean);
      if (uParts.length === eParts.length && uParts.length >= 2) {
        if (uParts.every((up, i) => compareAnswer(up, eParts[i]))) return true;
      }
    }

    // Strip units & compare text
    const us = stripUnits(ul), es = stripUnits(el);
    if (us && es && us === es) return true;

    // Numeric / exact rational / rounded decimal equivalence (tolerance 0.02 for pi ≈ 3.14 problems)
    const un = parseNumeric(u0), en = parseNumeric(e0);
    if (un !== null && en !== null) {
      // Avoid matching "4^2" with "16" ONLY when prompt specifically expects exponential form (contains ^ in expected AND user didn't use ^)
      const expIsPower = /\^/.test(e0);
      const usrIsPower = /\^/.test(u0);
      if (expIsPower && !usrIsPower) return false;
      const tol = Math.abs(en) > 10 ? 0.05 : 0.015;
      if (Math.abs(un - en) <= tol) return true;
      // Percent vs decimal tolerance (e.g. expected "25%", user typed "25")
      if (e0.includes("%") && !u0.includes("%") && Math.abs(un - en) <= tol) return true;
    }

    return false;
  }

  function clearChecks(paper) {
    if (!paper) return;
    paper.querySelectorAll(".fi-ok, .fi-bad, .fi-open-ok").forEach(el => {
      el.classList.remove("fi-ok", "fi-bad", "fi-open-ok");
    });
    paper.querySelectorAll(".fi-match").forEach(m => {
      m.dataset.graded = "0";
      drawMatchLines(m, false);
    });
  }

  function checkWork(paper) {
    if (!paper) return { ok: 0, total: 0, openCount: 0 };
    clearChecks(paper);
    let ok = 0, total = 0, openCount = 0;

    // 1. Text blanks & writing lines
    paper.querySelectorAll('[data-fi="blank"], [data-fi="wline"]').forEach(inp => {
      const wrap = inp.closest(".fi-wrap, .fi-box, .fi-wline-wrap") || inp;
      if (inp.dataset.open === "1") {
        if (inp.value.trim()) { wrap.classList.add("fi-open-ok"); openCount++; }
        return;
      }
      total++;
      if (compareAnswer(inp.value, inp.dataset.ans || "")) {
        wrap.classList.add("fi-ok");
        ok++;
      } else {
        wrap.classList.add("fi-bad");
      }
    });

    // 2. Choice groups & word pills
    paper.querySelectorAll('[data-fi="choice"], [data-fi="words"]').forEach(grp => {
      total++;
      const opts = [...grp.querySelectorAll(".fi-opt")];
      const expected = opts.filter(o => o.dataset.ok === "1").map(o => o.dataset.idx).sort().join(",");
      const chosen = opts.filter(o => o.classList.contains("fi-sel")).map(o => o.dataset.idx).sort().join(",");
      const right = chosen.length > 0 && chosen === expected;
      if (right) {
        ok++;
        opts.filter(o => o.classList.contains("fi-sel")).forEach(o => o.classList.add("fi-ok"));
      } else {
        const sels = opts.filter(o => o.classList.contains("fi-sel"));
        if (sels.length) sels.forEach(o => o.classList.add(o.dataset.ok === "1" ? "fi-ok" : "fi-bad"));
        else grp.classList.add("fi-bad");
      }
    });

    // 3. Comparison circles
    paper.querySelectorAll('[data-fi="cmp"]').forEach(btn => {
      total++;
      const val = (btn.dataset.val || "").trim();
      const ans = (btn.dataset.ans || "").trim();
      if (val && val === ans) { btn.classList.add("fi-ok"); ok++; }
      else btn.classList.add("fi-bad");
    });

    // 4. Drag-and-drop ordering slots (6.NS.1.e L2)
    paper.querySelectorAll('[data-fi="order"] .fi-drop').forEach(slot => {
      total++;
      const val = slot.dataset.val || "";
      const ans = slot.dataset.ans || "";
      if (val && compareAnswer(val, ans)) { slot.classList.add("fi-ok"); ok++; }
      else slot.classList.add("fi-bad");
    });

    // 5. Click-to-connect matching widgets (6.PFA.3.a L1)
    paper.querySelectorAll('[data-fi="match"]').forEach(matchEl => {
      if (matchEl.dataset.key === "1") return;
      let ansMap = [];
      try { ansMap = JSON.parse(matchEl.dataset.ans || "[]"); } catch (e) {}
      const userMap = getMatchMap(matchEl);
      matchEl.dataset.graded = "1";
      ansMap.forEach((expR, lIdx) => {
        total++;
        const lItem = matchEl.querySelector(`.fi-mitem[data-side="L"][data-i="${lIdx}"]`);
        const right = (lIdx in userMap) && (+userMap[lIdx] === +expR);
        if (right) { ok++; if (lItem) lItem.classList.add("fi-ok"); }
        else { if (lItem) lItem.classList.add("fi-bad"); }
      });
      drawMatchLines(matchEl, true);
    });

    // 6. Interactive SVGs
    paper.querySelectorAll("[data-fi-svg]").forEach(el => {
      const kind = el.dataset.fiSvg;
      const st = getSvgState(el);
      const targetEl = el.tagName.toLowerCase() === "svg" ? el : (el.querySelector("svg") || el);

      if (kind === "intline") {
        let tgt = [];
        try { tgt = JSON.parse(el.dataset.targets || "[]"); } catch (e) {}
        if (!tgt.length) return;
        total++;
        const a = [...new Set(st.pts.map(Number))].sort((x, y) => x - y).join(",");
        const b = [...new Set(tgt.map(Number))].sort((x, y) => x - y).join(",");
        if (a === b) { targetEl.classList.add("fi-ok"); ok++; }
        else targetEl.classList.add("fi-bad");
      } else if (kind === "ineq") {
        total++;
        const tc = +el.dataset.targetC;
        const top = el.dataset.targetOp;
        const userOp = st.closed ? (st.right ? "≥" : "≤") : (st.right ? ">" : "<");
        if (st.c !== null && +st.c === tc && userOp === top) { targetEl.classList.add("fi-ok"); ok++; }
        else targetEl.classList.add("fi-bad");
      } else if (kind === "paracut") {
        total++;
        if (st.slid) { targetEl.classList.add("fi-ok"); ok++; }
        else targetEl.classList.add("fi-bad");
      } else if (kind === "coord") {
        const mode = el.dataset.mode || "points";
        total++;
        if (mode === "quads") {
          const q = st.quads || {};
          if (q.Q1 === "I" && q.Q2 === "II" && q.Q3 === "III" && q.Q4 === "IV") { targetEl.classList.add("fi-ok"); ok++; }
          else targetEl.classList.add("fi-bad");
        } else {
          let tgt = [];
          try { tgt = JSON.parse(el.dataset.targets || "[]"); } catch (e) {}
          const uSet = new Set((st.pts || []).map(p => `${p[0]},${p[1]}`));
          const tSet = new Set(tgt.map(p => `${p[0]},${p[1]}`));
          let right = uSet.size === tSet.size && [...tSet].every(k => uSet.has(k));
          // In proportional line mode, also accept plotting the 4 positive points without (0,0)
          if (!right && mode === "line" && tSet.has("0,0")) {
            const posT = new Set([...tSet].filter(k => k !== "0,0"));
            if (uSet.size === posT.size && [...posT].every(k => uSet.has(k))) right = true;
          }
          if (right) { targetEl.classList.add("fi-ok"); ok++; }
          else targetEl.classList.add("fi-bad");
        }
      } else if (kind === "sym") {
        total++;
        const needN = +el.dataset.targetSym;
        if ((st.lines || []).length === needN) { targetEl.classList.add("fi-ok"); ok++; }
        else targetEl.classList.add("fi-bad");
      } else if (kind === "balance") {
        total++;
        const tgt = +el.dataset.target;
        if (st.val !== null && +st.val === tgt) { targetEl.classList.add("fi-ok"); ok++; }
        else targetEl.classList.add("fi-bad");
      }
    });

    if (scoreCallback) scoreCallback({ ok, total, openCount });
    return { ok, total, openCount };
  }

  function resetSheet(paper) {
    if (!paper) return;
    const key = sheetKey(paper);
    if (key) removeStorage(key);
    clearChecks(paper);
    paper.querySelectorAll('[data-fi="blank"], [data-fi="wline"]').forEach(i => { i.value = ""; });
    paper.querySelectorAll(".fi-opt.fi-sel").forEach(o => o.classList.remove("fi-sel"));
    paper.querySelectorAll('[data-fi="cmp"]').forEach(b => { b.dataset.val = ""; b.textContent = ""; b.classList.remove("fi-filled"); });
    paper.querySelectorAll('[data-fi="order"]').forEach(g => {
      g.querySelectorAll(".fi-drop").forEach(s => clearOrderSlot(g, s));
      g.querySelectorAll(".fi-chip").forEach(c => c.classList.remove("fi-used", "fi-active"));
    });
    paper.querySelectorAll('[data-fi="match"]').forEach(m => {
      m._fiMap = {};
      m.querySelectorAll(".fi-mitem").forEach(x => x.classList.remove("fi-active", "fi-linked"));
      drawMatchLines(m, false);
    });
    paper.querySelectorAll("[data-fi-svg]").forEach(el => {
      el._fiState = null;
      const kind = el.dataset.fiSvg;
      if (kind === "intline") renderIntLine(el);
      else if (kind === "ineq") renderIneq(el);
      else if (kind === "paracut") renderParaCut(el);
      else if (kind === "coord") renderCoord(el);
      else if (kind === "sym") renderSym(el);
      else if (kind === "balance") renderBalance(el);
    });
    activeChip = null;
    activeMatch = null;
    if (scoreCallback) scoreCallback(null);
  }

  /** Read or update student header Name & Date on the live sheet (synced with localStorage). */
  function getStudentMeta(paper) {
    const hdr = readStorage(HDR_KEY) || {};
    const nEl = paper && paper.querySelector('input[data-fi-hdr="name"]');
    const dEl = paper && paper.querySelector('input[data-fi-hdr="date"]');
    return {
      name: (nEl ? nEl.value : hdr.name || "").trim(),
      date: (dEl ? dEl.value : hdr.date || "").trim()
    };
  }
  function setStudentMeta(paper, { name, date } = {}) {
    const cur = getStudentMeta(paper);
    const next = {
      name: name !== undefined ? String(name) : cur.name,
      date: date !== undefined ? String(date) : cur.date
    };
    if (paper) {
      const nEl = paper.querySelector('input[data-fi-hdr="name"]');
      const dEl = paper.querySelector('input[data-fi-hdr="date"]');
      if (nEl && name !== undefined) nEl.value = next.name;
      if (dEl && date !== undefined) dEl.value = next.date;
    }
    writeStorage(HDR_KEY, next);
  }

  /** Produce print/PDF-ready HTML of the live student sheet preserving typed text, circles, & SVG drawings cleanly for html2canvas. */
  function snapshotStudentHTML(paper, { keepChecks = false, scoreText = "" } = {}) {
    if (!paper) return null;
    saveSheet(paper);
    // Ensure live match lines are freshly drawn before freezing
    paper.querySelectorAll(".fi-match").forEach(m => drawMatchLines(m, keepChecks && m.dataset.graded === "1"));
    const clone = paper.cloneNode(true);
    clone.style.transform = "";
    // Freeze already-drawn student match lines so drawAllMatchLines on export host won't clear them
    clone.querySelectorAll('.fi-match[data-key="0"]').forEach(m => { m.dataset.frozenLines = "1"; });
    // Convert CSS transform on paracut triangle into SVG attribute so html2canvas renders it reliably
    clone.querySelectorAll(".fi-slide-tri").forEach(tri => {
      const tx = tri.getAttribute("data-tx") || (tri.dataset.slid === "1" ? "104" : "0");
      tri.style.transition = "none";
      tri.style.transform = "";
      tri.setAttribute("transform", `translate(${tx}, 0)`);
    });
    // Strip screen-only micro-controls, hints, and symmetry guide dots
    clone.querySelectorAll(".fi-ineq-ctl, .fi-hint, .fi-sym-dot").forEach(el => el.remove());
    if (!keepChecks) {
      clone.querySelectorAll(".fi-ok, .fi-bad, .fi-open-ok").forEach(el => el.classList.remove("fi-ok", "fi-bad", "fi-open-ok"));
    } else if (scoreText) {
      const topBar = clone.querySelector(".top");
      if (topBar) {
        const pill = document.createElement("div");
        pill.style.cssText = "font-size:11pt;font-weight:700;color:#15803d;border:1.4px solid #15803d;background:#eefaf2;border-radius:999px;padding:1pt 9pt;white-space:nowrap;align-self:center;";
        pill.textContent = scoreText;
        topBar.appendChild(pill);
      }
    }
    // Replace <input> elements with crisp styled <span> elements so html2canvas renders text without clipping
    const liveInputs = [...paper.querySelectorAll("input")];
    const cloneInputs = [...clone.querySelectorAll("input")];
    cloneInputs.forEach((cinp, idx) => {
      const val = liveInputs[idx] ? liveInputs[idx].value : (cinp.getAttribute("value") || "");
      const sp = document.createElement("span");
      sp.className = cinp.className + " fi-snap-txt";
      sp.textContent = val || "\u00a0";
      if (cinp.classList.contains("fi-hdr")) {
        sp.style.display = "inline-block";
        sp.style.minHeight = "1.1em";
        sp.style.verticalAlign = "bottom";
      } else if (cinp.classList.contains("fi-wline")) {
        sp.style.display = "block";
        sp.style.minHeight = "1.35em";
      } else {
        sp.style.display = "inline-flex";
        sp.style.alignItems = "center";
        sp.style.justifyContent = "center";
        sp.style.width = "100%";
      }
      cinp.replaceWith(sp);
    });
    return clone.outerHTML;
  }

  // ---------------------------------------------------------------- Event Delegation
  let boundRoot = null;
  function init(previewEl, onScore) {
    scoreCallback = onScore || null;
    if (boundRoot === previewEl) return;
    boundRoot = previewEl;

    // Input typing (auto-save + clear single field check)
    previewEl.addEventListener("input", e => {
      const t = e.target;
      const paper = isStudent(t);
      if (!paper) return;
      if (t.matches("[data-fi-hdr]")) { saveHeader(paper); return; }
      if (t.matches('[data-fi="blank"], [data-fi="wline"]')) {
        const wrap = t.closest(".fi-wrap, .fi-box, .fi-wline-wrap") || t;
        wrap.classList.remove("fi-ok", "fi-bad", "fi-open-ok");
        saveSheet(paper);
      }
    });

    // Keyboard support for comparison circles & clickable options
    previewEl.addEventListener("keydown", e => {
      const t = e.target;
      const paper = isStudent(t);
      if (!paper) return;
      if (t.matches('[data-fi="cmp"]')) {
        if (["<", ">", "="].includes(e.key)) {
          e.preventDefault();
          t.dataset.val = e.key;
          t.textContent = e.key;
          t.classList.add("fi-filled");
          t.classList.remove("fi-ok", "fi-bad");
          saveSheet(paper);
        } else if (e.key === "Backspace" || e.key === "Delete") {
          e.preventDefault();
          t.dataset.val = "";
          t.textContent = "";
          t.classList.remove("fi-filled", "fi-ok", "fi-bad");
          saveSheet(paper);
        }
      } else if ((e.key === "Enter" || e.key === " ") && t.matches(".fi-opt, .fi-chip, .fi-drop, .fi-mitem")) {
        e.preventDefault();
        t.click();
      }
    });

    // Main click handler
    previewEl.addEventListener("click", e => {
      const t = e.target;
      const paper = isStudent(t);
      if (!paper) return;

      // 1. Word pill / MC choice
      const opt = t.closest(".fi-opt");
      if (opt) {
        const grp = opt.closest('[data-fi="choice"], [data-fi="words"]');
        if (!grp) return;
        const multi = grp.dataset.multi === "1";
        grp.classList.remove("fi-ok", "fi-bad");
        grp.querySelectorAll(".fi-opt").forEach(x => x.classList.remove("fi-ok", "fi-bad"));
        if (multi) {
          opt.classList.toggle("fi-sel");
        } else {
          const was = opt.classList.contains("fi-sel");
          grp.querySelectorAll(".fi-opt").forEach(x => x.classList.remove("fi-sel"));
          if (!was) opt.classList.add("fi-sel");
        }
        saveSheet(paper);
        return;
      }

      // 2. Comparison circle (<, >, =)
      const cmp = t.closest('[data-fi="cmp"]');
      if (cmp) {
        const cycle = ["", "<", ">", "="];
        const cur = cmp.dataset.val || "";
        const next = cycle[(cycle.indexOf(cur) + 1) % cycle.length];
        cmp.dataset.val = next;
        cmp.textContent = next;
        cmp.classList.toggle("fi-filled", !!next);
        cmp.classList.remove("fi-ok", "fi-bad");
        saveSheet(paper);
        return;
      }

      // 3. Ordering chips (click-to-place & click-slot-to-clear/place)
      const chip = t.closest(".fi-chip");
      if (chip) {
        const grp = chip.closest('[data-fi="order"]');
        if (!grp) return;
        grp.querySelectorAll(".fi-drop").forEach(s => s.classList.remove("fi-ok", "fi-bad"));
        if (chip.classList.contains("fi-used")) {
          // Clicking an already-placed chip returns it to the bank
          const slot = grp.querySelector(`.fi-drop[data-chip-idx="${chip.dataset.chipIdx}"]`);
          if (slot) clearOrderSlot(grp, slot);
          saveSheet(paper);
          return;
        }
        // Auto-place into the first empty slot for effortless 1-click sorting!
        const emptySlot = [...grp.querySelectorAll(".fi-drop")].find(s => !s.dataset.chipIdx);
        if (emptySlot) {
          placeChipInSlot(grp, chip, emptySlot);
          saveSheet(paper);
        } else {
          // All full: highlight chip so user can click a slot to swap
          if (activeChip && activeChip.chipEl) activeChip.chipEl.classList.remove("fi-active");
          chip.classList.add("fi-active");
          activeChip = { groupEl: grp, chipEl: chip };
        }
        return;
      }

      const drop = t.closest(".fi-drop");
      if (drop) {
        const grp = drop.closest('[data-fi="order"]');
        if (!grp) return;
        drop.classList.remove("fi-ok", "fi-bad");
        if (activeChip && activeChip.groupEl === grp) {
          placeChipInSlot(grp, activeChip.chipEl, drop);
          saveSheet(paper);
        } else if (drop.dataset.chipIdx) {
          clearOrderSlot(grp, drop);
          saveSheet(paper);
        }
        return;
      }

      // 4. Match widget (click left -> click right to draw connecting line)
      const mItem = t.closest(".fi-mitem");
      if (mItem) {
        const matchEl = mItem.closest('[data-fi="match"]');
        if (!matchEl || matchEl.dataset.key === "1") return;
        const side = mItem.dataset.side, idx = +mItem.dataset.i;
        const map = getMatchMap(matchEl);
        matchEl.dataset.graded = "0";
        matchEl.querySelectorAll(".fi-mitem").forEach(x => x.classList.remove("fi-ok", "fi-bad"));

        if (!activeMatch || activeMatch.matchEl !== matchEl) {
          // If clicking an already-linked left item when nothing is active, select it (or unlink on second click)
          if (activeMatch && activeMatch.el) activeMatch.el.classList.remove("fi-active");
          mItem.classList.add("fi-active");
          activeMatch = { matchEl, side, idx, el: mItem };
          return;
        }
        if (activeMatch.side === side && activeMatch.idx === idx) {
          // Clicked same item again -> unlink if linked, and deselect
          if (side === "L" && (idx in map)) delete map[idx];
          if (side === "R") {
            for (const [k, v] of Object.entries(map)) if (+v === idx) delete map[k];
          }
          mItem.classList.remove("fi-active");
          activeMatch = null;
          drawMatchLines(matchEl, false);
          saveSheet(paper);
          return;
        }
        if (activeMatch.side === side) {
          // Switch active selection on same side
          activeMatch.el.classList.remove("fi-active");
          mItem.classList.add("fi-active");
          activeMatch = { matchEl, side, idx, el: mItem };
          return;
        }
        // Opposite sides -> create connection!
        const lIdx = side === "L" ? idx : activeMatch.idx;
        const rIdx = side === "R" ? idx : activeMatch.idx;
        // Enforce 1-to-1 matching: clear any previous left item pointing to rIdx
        for (const [k, v] of Object.entries(map)) if (+v === rIdx) delete map[k];
        map[lIdx] = rIdx;
        activeMatch.el.classList.remove("fi-active");
        activeMatch = null;
        drawMatchLines(matchEl, false);
        saveSheet(paper);
        return;
      }

      // 5. Inequality micro-control buttons
      const ineqBtn = t.closest(".fi-ineq-ctl button");
      if (ineqBtn) {
        const wrap = ineqBtn.closest('[data-fi-svg="ineq"]');
        if (!wrap) return;
        const st = getSvgState(wrap);
        const act = ineqBtn.dataset.act;
        if (act === "open") st.closed = false;
        else if (act === "closed") st.closed = true;
        else if (act === "left") st.right = false;
        else if (act === "right") st.right = true;
        const svg = wrap.querySelector("svg");
        if (svg) svg.classList.remove("fi-ok", "fi-bad");
        renderIneq(wrap);
        saveSheet(paper);
        return;
      }

      // 6. Interactive SVG hit elements
      const hit = t.closest(".fi-hit");
      if (hit) {
        const host = hit.closest("[data-fi-svg]");
        if (!host) return;
        const kind = host.dataset.fiSvg;
        const st = getSvgState(host);
        const svg = host.tagName.toLowerCase() === "svg" ? host : host.querySelector("svg");
        if (svg) svg.classList.remove("fi-ok", "fi-bad");

        if (kind === "intline") {
          const v = +hit.dataset.v;
          const pos = st.pts.indexOf(v);
          if (pos >= 0) st.pts.splice(pos, 1);
          else {
            // If only 1 target point expected, replace previous point cleanly
            let tgt = [];
            try { tgt = JSON.parse(host.dataset.targets || "[]"); } catch (err) {}
            if (tgt.length === 1) st.pts = [v];
            else st.pts.push(v);
          }
          renderIntLine(host);
        } else if (kind === "ineq") {
          const v = +hit.dataset.v;
          st.c = (st.c === v) ? null : v;
          renderIneq(host);
        } else if (kind === "coord") {
          const mode = host.dataset.mode || "points";
          if (mode === "quads") {
            const qk = hit.dataset.quad;
            const cyc = ["", "I", "II", "III", "IV"];
            st.quads[qk] = cyc[(cyc.indexOf(st.quads[qk] || "") + 1) % cyc.length];
          } else {
            const x = +hit.dataset.x, y = +hit.dataset.y;
            const idx = st.pts.findIndex(p => p[0] === x && p[1] === y);
            if (idx >= 0) st.pts.splice(idx, 1);
            else {
              let tgt = [];
              try { tgt = JSON.parse(host.dataset.targets || "[]"); } catch (err) {}
              if (tgt.length === 1) st.pts = [[x, y]];
              else st.pts.push([x, y]);
            }
          }
          renderCoord(host);
        } else if (kind === "sym") {
          const idx = +hit.dataset.sym;
          const pos = st.lines.indexOf(idx);
          if (pos >= 0) st.lines.splice(pos, 1);
          else st.lines.push(idx);
          renderSym(host);
        } else if (kind === "balance") {
          const v = +hit.dataset.v;
          st.val = (st.val === v) ? null : v;
          renderBalance(host);
        }
        saveSheet(paper);
        return;
      }
    });

    // HTML5 Drag & Drop for ordering chips (6.NS.1.e L2)
    previewEl.addEventListener("dragstart", e => {
      const chip = e.target.closest ? e.target.closest(".fi-chip") : null;
      if (!chip || !isStudent(chip)) return;
      const grp = chip.closest('[data-fi="order"]');
      dragChipInfo = { groupEl: grp, chipEl: chip };
      e.dataTransfer.effectAllowed = "move";
      try { e.dataTransfer.setData("text/plain", chip.dataset.val || ""); } catch (err) {}
    });
    previewEl.addEventListener("dragover", e => {
      const drop = e.target.closest ? e.target.closest(".fi-drop") : null;
      if (!drop || !dragChipInfo) return;
      if (drop.closest('[data-fi="order"]') !== dragChipInfo.groupEl) return;
      e.preventDefault();
      drop.classList.add("fi-over");
    });
    previewEl.addEventListener("dragleave", e => {
      const drop = e.target.closest ? e.target.closest(".fi-drop") : null;
      if (drop) drop.classList.remove("fi-over");
    });
    previewEl.addEventListener("drop", e => {
      const drop = e.target.closest ? e.target.closest(".fi-drop") : null;
      if (!drop || !dragChipInfo) return;
      drop.classList.remove("fi-over");
      const grp = drop.closest('[data-fi="order"]');
      if (grp !== dragChipInfo.groupEl) return;
      e.preventDefault();
      placeChipInSlot(grp, dragChipInfo.chipEl, drop);
      const paper = isStudent(drop);
      if (paper) saveSheet(paper);
      dragChipInfo = null;
    });
    previewEl.addEventListener("dragend", () => {
      dragChipInfo = null;
      previewEl.querySelectorAll(".fi-drop.fi-over").forEach(d => d.classList.remove("fi-over"));
    });

    // Pointer drag & click for Parallelogram cut-and-slide triangle (6.MG.2.a L1)
    previewEl.addEventListener("pointerdown", e => {
      const tri = e.target.closest ? e.target.closest(".fi-slide-tri") : null;
      if (!tri) return;
      const svg = tri.closest('[data-fi-svg="paracut"]');
      const paper = isStudent(svg);
      if (!svg || !paper) return;
      e.preventDefault();
      const dxMax = +svg.dataset.dx || 104;
      const st = getSvgState(svg);
      const rect = svg.getBoundingClientRect();
      const wAttr = +svg.getAttribute("width") || 165;
      const scale = rect.width / wAttr || 1;
      tri.style.transition = "none";
      tri.style.cursor = "grabbing";
      dragPara = {
        svg, tri, paper, dxMax, scale,
        startX: e.clientX,
        baseOffset: st.slid ? dxMax : 0,
        moved: false,
        curOffset: st.slid ? dxMax : 0
      };
      try { tri.setPointerCapture(e.pointerId); } catch (err) {}
    });
    window.addEventListener("pointermove", e => {
      if (!dragPara) return;
      const delta = (e.clientX - dragPara.startX) / dragPara.scale;
      if (Math.abs(delta) > 4) dragPara.moved = true;
      const clamped = Math.max(0, Math.min(dragPara.dxMax, dragPara.baseOffset + delta));
      dragPara.curOffset = clamped;
      dragPara.tri.style.transform = `translateX(${clamped.toFixed(1)}px)`;
    });
    window.addEventListener("pointerup", () => {
      if (!dragPara) return;
      const { svg, tri, paper, dxMax, moved, curOffset } = dragPara;
      dragPara = null;
      tri.style.cursor = "grab";
      const st = getSvgState(svg);
      if (!moved) {
        st.slid = !st.slid;
      } else {
        st.slid = curOffset >= dxMax * 0.35;
      }
      svg.classList.remove("fi-ok", "fi-bad");
      renderParaCut(svg);
      saveSheet(paper);
    });
  }

  root.G6Interactive = {
    init, hydrate, drawAllMatchLines, checkWork, clearChecks, resetSheet, snapshotStudentHTML, getStudentMeta, setStudentMeta, compareAnswer
  };
})(typeof window !== "undefined" ? window : globalThis);
