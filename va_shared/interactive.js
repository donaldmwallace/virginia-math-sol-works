/* Universal Interactive Worksheet Runtime — Virginia 2023 Math SOL (Grades 1–5)
 * Supports:
 *  - Explicit data-fi-* widgets (fillable inputs, textareas, choices/ovals, comparison circles,
 *    drag-and-drop ordering chips, click-to-connect SVG matching lines, sorting/Venn bins,
 *    interactive SVGs: number lines, click-to-shade grids/bars/pies/ten-frames/arrays,
 *    click-to-stack line plots/dot plots, interactive bar graphs & pictographs,
 *    analog clock hand setters, symmetry lines, cut-and-slide shapes, geometric markings,
 *    angle/protractor ray drawing, dot-paper array drawing).
 *  - Automatic Key-Paired Hydration for static sheet engines (e.g. Grade 5), converting every
 *    blank, choice, comparison, match block, factor tree, dot paper, line plot, shading bar,
 *    and stem-and-leaf cell into live interactive auto-graded controls.
 *  - Math-aware auto-grading, localStorage persistence, and crisp graded PDF snapshots.
 */
(function (root) {
  "use strict";

  const SVG_NS = "http://www.w3.org/2000/svg";
  const BLUE = "#1a56db";
  const GREEN = "#15803d";
  const RED = "#b3261e";
  const PREFIX = (typeof window !== "undefined" && window.__VA_STORE_PREFIX) ? window.__VA_STORE_PREFIX : "va_math_";
  const HDR_KEY = PREFIX + "hdr";
  const WORK_PREFIX = PREFIX + "work:";

  let scoreCallback = null;
  let activeChip = null;
  let activeMatch = null;
  let dragChipInfo = null;

  function svgEl(tag, attrs = {}) {
    const el = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, String(v));
    return el;
  }

  function readStorage(k) { try { const r = localStorage.getItem(k); return r ? JSON.parse(r) : null; } catch (e) { return null; } }
  function writeStorage(k, obj) { try { localStorage.setItem(k, JSON.stringify(obj)); } catch (e) {} }
  function removeStorage(k) { try { localStorage.removeItem(k); } catch (e) {} }

  function isStudent(el) {
    const p = el && el.closest ? el.closest(".paper") : null;
    return p && p.dataset.sheetRole === "student" ? p : null;
  }

  function sheetKey(paper) {
    if (!paper) return null;
    const c = paper.dataset.code, l = paper.dataset.level, v = paper.dataset.ver;
    return (c && l && v) ? `${WORK_PREFIX}${c}:${l}:${v}` : null;
  }

  // ---------------------------------------------------------------- Math-aware answer comparison
  function extractKeyText(el) {
    if (!el) return "";
    // Handle stacked fraction spans <span class="fr"><span class="nu">a</span><span class="de">b</span></span>
    const clone = el.cloneNode(true);
    clone.querySelectorAll(".fr").forEach(fr => {
      const nu = fr.querySelector(".nu, .num, sup");
      const de = fr.querySelector(".de, .den, sub");
      if (nu && de) fr.replaceWith(document.createTextNode(`${nu.textContent.trim()}/${de.textContent.trim()}`));
    });
    // Handle mixed number: <span class="wh">2</span><span class="fr">...</span>
    let txt = (clone.textContent || "").replace(/\u00a0/g, " ").replace(/\s+/g, " ").trim();
    txt = txt.replace(/(\d+)\s+(\d+\/\d+)/g, "$1 $2");
    return txt;
  }

  function normStr(s) {
    return String(s || "")
      .trim()
      .toLowerCase()
      .replace(/\u2212|\u2013|\u2014/g, "-")
      .replace(/\u00d7/g, "x")
      .replace(/\u00f7/g, "/")
      .replace(/\u2026/g, "...")
      .replace(/[$,]/g, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  function stripUnits(s) {
    return normStr(s)
      .replace(/\u00b0/g, "")
      .replace(/\b(degrees?|deg|centimeters?|cm|meters?|m|kilometers?|km|millimeters?|mm|grams?|g|kilograms?|kg|milligrams?|mg|milliliters?|ml|liters?|l|inches?|in\.?|feet|foot|ft\.?|yards?|yd\.?|miles?|mi\.?|ounces?|oz\.?|pounds?|lbs?\.?|cups?|c\.?|pints?|pt\.?|quarts?|qt\.?|gallons?|gal\.?|square\s+units?|sq\.?\s*\w+|cubic\s+units?|cu\.?\s*\w+|units?|cents?|¢|dollars?|hours?|hrs?|minutes?|mins?|seconds?|secs?|cubes?|items?|objects?|blocks?|tiles?|students?|people|pencils?|books?|apples?|marbles?|stickers?|coins?|bills?)\b/gi, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  function parseMathVal(s) {
    let t = stripUnits(s).replace(/¢/g, "").trim();
    if (!t) return null;
    // Repeating decimal like 0.333... or 0.66...
    if (/^\d*\.\d+\.{2,}$/.test(t)) {
      const base = t.replace(/\.+$/, "");
      const v = parseFloat(base);
      return Number.isFinite(v) ? v : null;
    }
    // Mixed number: "2 3/4" or "-2 3/4"
    let m = t.match(/^(-?\d+)\s+(\d+)\s*\/\s*(\d+)$/);
    if (m && +m[3] !== 0) {
      const sign = m[1].startsWith("-") ? -1 : 1;
      return sign * (Math.abs(+m[1]) + (+m[2]) / (+m[3]));
    }
    // Simple fraction: "3/4"
    m = t.match(/^(-?\d+)\s*\/\s*(\d+)$/);
    if (m && +m[2] !== 0) return (+m[1]) / (+m[2]);
    // Percent
    m = t.match(/^(-?\d+(?:\.\d+)?)\s*%$/);
    if (m) return parseFloat(m[1]) / 100;
    // Plain number
    if (/^-?(?:\d+\.?\d*|\.\d+)$/.test(t)) {
      const v = parseFloat(t);
      return Number.isFinite(v) ? v : null;
    }
    return null;
  }

  function eqSingle(user, exp) {
    const nu = normStr(user), ne = normStr(exp);
    if (!nu && !ne) return true;
    if (!nu || !ne) return false;
    if (nu === ne) return true;
    // Ignore spaces around operators (=, +, -, x, /, :, ,)
    const compact = s => s.replace(/\s*([=+\-x/:,<>≠])\s*/g, "$1").replace(/\.+$/, "");
    if (compact(nu) === compact(ne)) return true;
    // Strip units and compare
    const su = stripUnits(user), se = stripUnits(exp);
    if (su && se && (su === se || compact(su) === compact(se))) return true;
    // Remainder format: "14 R 2" / "14 r2" / "14 remainder 2"
    const remNorm = s => normStr(s).replace(/\bremainder\b/g, "r").replace(/\s*r\s*/g, " r ");
    if (remNorm(user) === remNorm(exp)) return true;
    // Time format: "3:05" vs "3:05 pm" or "03:05"
    const tmU = nu.replace(/\s*(a\.?m\.?|p\.?m\.?)$/i, "").replace(/^0(\d:)/, "$1");
    const tmE = ne.replace(/\s*(a\.?m\.?|p\.?m\.?)$/i, "").replace(/^0(\d:)/, "$1");
    if (/^\d{1,2}:\d{2}$/.test(tmU) && tmU === tmE) return true;
    // Numeric equivalence (handles 0.5 vs .5 vs 0.50 vs 1/2, repeating decimals within 0.002)
    const vu = parseMathVal(user), ve = parseMathVal(exp);
    if (vu !== null && ve !== null) {
      const tol = (ne.includes("...") || nu.includes("...")) ? 0.005 : 1e-5;
      if (Math.abs(vu - ve) <= tol) return true;
    }
    // Space/comma-separated number lists (e.g. stem-and-leaf leaves "1 3 5" vs "1, 3, 5")
    const listU = su.split(/[\s,;]+/).filter(Boolean);
    const listE = se.split(/[\s,;]+/).filter(Boolean);
    if (listU.length > 1 && listU.length === listE.length && listU.every((x, i) => x === listE[i])) return true;
    // Word-form / punctuation lenient match
    const wordNorm = s => normStr(s).replace(/[-.,!?;:'"()]/g, " ").replace(/\band\b/g, " ").replace(/\s+/g, " ").trim();
    if (wordNorm(user) && wordNorm(user) === wordNorm(exp)) return true;
    return false;
  }

  function eqAnswer(user, expectedRaw) {
    if (!expectedRaw) return false;
    const alts = String(expectedRaw).split("||").map(s => s.trim()).filter(Boolean);
    return alts.some(alt => eqSingle(user, alt));
  }

  // ---------------------------------------------------------------- SVG Widget State & Renderers
  function getSvgState(el) {
    if (!el._fiState) {
      const k = el.dataset.fiSvg;
      if (k === "intline") el._fiState = { pts: [] };
      else if (k === "shade") el._fiState = { idxs: [] };
      else if (k === "dotplot") el._fiState = { counts: {} };
      else if (k === "bargraph") el._fiState = { vals: {} };
      else if (k === "sym") el._fiState = { lines: [] };
      else if (k === "array") el._fiState = { r: 0, c: 0 };
      else if (k === "tricut") el._fiState = { slid: false };
      else if (k === "clock") el._fiState = { h: 12, m: 0, touched: false };
      else if (k === "angle") el._fiState = { deg: null };
      else if (k === "marks") el._fiState = { sides: [], corners: [] };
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
    const L = +svg.dataset.l, Rr = +svg.dataset.r, y = +svg.dataset.y;
    const sx = v => L + (Rr - L) * (v - min) / (max - min);
    for (const v of [...st.pts].sort((a, b) => a - b)) {
      const x = sx(v);
      layer.appendChild(svgEl("circle", { cx: x.toFixed(1), cy: y, r: 5.2, fill: BLUE, stroke: "#fff", "stroke-width": 1.3, "pointer-events": "none" }));
      const lab = svg.dataset.showVal === "1" ? String(v) : "";
      if (lab) {
        const t = svgEl("text", { x: x.toFixed(1), y: y - 10, "text-anchor": "middle", "font-weight": 700, fill: BLUE, "font-size": 11, "pointer-events": "none" });
        t.textContent = lab;
        layer.appendChild(t);
      }
    }
  }

  function renderShade(svg) {
    const st = getSvgState(svg);
    const set = new Set(st.idxs);
    const fillCol = svg.dataset.fill || "#93c5fd";
    svg.querySelectorAll(".fi-part").forEach(part => {
      const idx = +part.dataset.idx;
      const on = set.has(idx);
      part.setAttribute("fill", on ? fillCol : (part.dataset.baseFill || "#fff"));
      part.classList.toggle("fi-shaded", on);
    });
  }

  function renderDotPlot(svg) {
    const st = getSvgState(svg);
    const layer = svg.querySelector(".fi-layer");
    if (!layer) return;
    layer.innerHTML = "";
    let cols = [];
    try { cols = JSON.parse(svg.dataset.cols || "[]"); } catch (e) {}
    const y0 = +svg.dataset.y0;
    const step = +(svg.dataset.step || 13);
    const sym = svg.dataset.sym || "X";
    for (const col of cols) {
      const cnt = st.counts[String(col.v)] || 0;
      for (let k = 0; k < cnt; k++) {
        const cy = y0 - 11 - k * step;
        if (sym === "dot") {
          layer.appendChild(svgEl("circle", { cx: col.x, cy: cy.toFixed(1), r: 4.2, fill: BLUE, "pointer-events": "none" }));
        } else {
          const t = svgEl("text", { x: col.x, y: (cy + 4).toFixed(1), "text-anchor": "middle", fill: BLUE, "font-weight": 700, "font-size": 12, "pointer-events": "none" });
          t.textContent = "X";
          layer.appendChild(t);
        }
      }
    }
  }

  function renderBarGraph(svg) {
    const st = getSvgState(svg);
    const layer = svg.querySelector(".fi-layer");
    if (!layer) return;
    layer.innerHTML = "";
    let bars = [];
    try { bars = JSON.parse(svg.dataset.bars || "[]"); } catch (e) {}
    const yBase = +svg.dataset.ybase;
    const maxVal = +svg.dataset.maxval;
    const plotH = +svg.dataset.ploth;
    for (const b of bars) {
      const val = st.vals[b.cat] || 0;
      if (val <= 0) continue;
      const h = (val / maxVal) * plotH;
      layer.appendChild(svgEl("rect", {
        x: b.x, y: (yBase - h).toFixed(1), width: b.w, height: h.toFixed(1),
        fill: "rgba(26,86,219,0.55)", stroke: BLUE, "stroke-width": 1.4, "pointer-events": "none"
      }));
    }
  }

  function renderSym(svg) {
    const st = getSvgState(svg);
    const layer = svg.querySelector(".fi-layer");
    if (!layer) return;
    layer.innerHTML = "";
    let cand = [];
    try { cand = JSON.parse(svg.dataset.cand || "[]"); } catch (e) {}
    for (const idx of st.lines) {
      const ln = cand[idx];
      if (!ln) continue;
      layer.appendChild(svgEl("line", {
        x1: ln[0], y1: ln[1], x2: ln[2], y2: ln[3],
        stroke: BLUE, "stroke-width": 2, "stroke-dasharray": "4,2.5", "pointer-events": "none"
      }));
    }
  }

  function renderArray(svg) {
    const st = getSvgState(svg);
    const layer = svg.querySelector(".fi-layer");
    if (!layer) return;
    layer.innerHTML = "";
    const step = +(svg.dataset.step || 14);
    if (st.r > 0 && st.c > 0) {
      layer.appendChild(svgEl("rect", {
        x: 2, y: 2, width: st.c * step - 4, height: st.r * step - 4, rx: 3,
        fill: "rgba(26,86,219,0.14)", stroke: BLUE, "stroke-width": 1.8, "pointer-events": "none"
      }));
      for (let i = 0; i < st.r; i++) {
        for (let j = 0; j < st.c; j++) {
          layer.appendChild(svgEl("circle", { cx: j * step + step / 2, cy: i * step + step / 2, r: 3.1, fill: BLUE, "pointer-events": "none" }));
        }
      }
      const t = svgEl("text", { x: st.c * step + 5, y: Math.max(13, st.r * step / 2 + 4), fill: BLUE, "font-size": 11, "font-weight": 700, "pointer-events": "none" });
      t.textContent = `${st.r}×${st.c}`;
      layer.appendChild(t);
    }
  }

  function renderClock(wrap) {
    const st = getSvgState(wrap);
    const svg = wrap.querySelector("svg");
    const layer = svg && svg.querySelector(".fi-layer");
    if (!layer) return;
    layer.innerHTML = "";
    const cx = +svg.dataset.cx, cy = +svg.dataset.cy, r = +svg.dataset.r;
    if (!st.touched) return;
    const minAng = ((st.m / 60) * 360 - 90) * Math.PI / 180;
    const hrAng = ((((st.h % 12) + st.m / 60) / 12) * 360 - 90) * Math.PI / 180;
    layer.appendChild(svgEl("line", { x1: cx, y1: cy, x2: (cx + r * 0.54 * Math.cos(hrAng)).toFixed(1), y2: (cy + r * 0.54 * Math.sin(hrAng)).toFixed(1), stroke: BLUE, "stroke-width": 3.4, "stroke-linecap": "round" }));
    layer.appendChild(svgEl("line", { x1: cx, y1: cy, x2: (cx + r * 0.78 * Math.cos(minAng)).toFixed(1), y2: (cy + r * 0.78 * Math.sin(minAng)).toFixed(1), stroke: BLUE, "stroke-width": 2.1, "stroke-linecap": "round" }));
    layer.appendChild(svgEl("circle", { cx, cy, r: 3.2, fill: BLUE }));
    const disp = wrap.querySelector(".fi-clk-read");
    if (disp) disp.textContent = `${st.h}:${String(st.m).padStart(2, "0")}`;
  }

  function renderAngle(svg) {
    const st = getSvgState(svg);
    const layer = svg.querySelector(".fi-layer");
    if (!layer) return;
    layer.innerHTML = "";
    if (st.deg === null) return;
    const r = +(svg.dataset.r || 84);
    const rad = st.deg * Math.PI / 180;
    const dir = svg.dataset.open === "left" ? -1 : 1;
    const x2 = dir * r * Math.cos(rad);
    const y2 = -r * Math.sin(rad);
    layer.appendChild(svgEl("line", { x1: 0, y1: 0, x2: x2.toFixed(1), y2: y2.toFixed(1), stroke: BLUE, "stroke-width": 2.4, "stroke-linecap": "round", "pointer-events": "none" }));
    const t = svgEl("text", { x: (x2 * 0.55).toFixed(1), y: (y2 * 0.55 - 6).toFixed(1), "text-anchor": "middle", fill: BLUE, "font-size": 11, "font-weight": 700, "pointer-events": "none" });
    t.textContent = `${st.deg}°`;
    layer.appendChild(t);
  }

  function renderMarks(svg) {
    const st = getSvgState(svg);
    svg.querySelectorAll("[data-mark-side]").forEach(el => {
      const on = st.sides.includes(+el.dataset.markSide);
      el.setAttribute("opacity", on ? "1" : "0.08");
      el.setAttribute("stroke", on ? BLUE : "#999");
    });
    svg.querySelectorAll("[data-mark-corner]").forEach(el => {
      const on = st.corners.includes(+el.dataset.markCorner);
      el.setAttribute("opacity", on ? "1" : "0.08");
      el.setAttribute("stroke", on ? BLUE : "#999");
    });
  }

  function renderTriCut(svg) {
    const st = getSvgState(svg);
    const piece = svg.querySelector(".fi-slide-piece");
    const dx = +(svg.dataset.dx || 60), dy = +(svg.dataset.dy || 0);
    if (piece) {
      piece.style.transition = "transform 0.25s ease";
      piece.style.transform = st.slid ? `translate(${dx}px, ${dy}px)` : "translate(0px, 0px)";
      piece.setAttribute("data-tx", st.slid ? String(dx) : "0");
    }
  }

  // ---------------------------------------------------------------- Match lines
  function getMatchMap(matchEl) { if (!matchEl._fiMap) matchEl._fiMap = {}; return matchEl._fiMap; }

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
    const pairs = isKey
      ? ansMap.map((r, l) => [l, r])
      : Object.entries(getMatchMap(matchEl)).map(([l, r]) => [+l, +r]);
    const sbr = svg.getBoundingClientRect();
    for (const [lIdx, rIdx] of pairs) {
      const lEl = matchEl.querySelector(`[data-side="L"][data-idx="${lIdx}"]`);
      const rEl = matchEl.querySelector(`[data-side="R"][data-idx="${rIdx}"]`);
      if (!lEl || !rEl) continue;
      const ld = lEl.querySelector(".dotb") || lEl;
      const rd = rEl.querySelector(".dotb") || rEl;
      const lb = ld.getBoundingClientRect(), rb = rd.getBoundingClientRect();
      const x1 = (lb.left + lb.width / 2 - sbr.left) / scale;
      const y1 = (lb.top + lb.height / 2 - sbr.top) / scale;
      const x2 = (rb.left + rb.width / 2 - sbr.left) / scale;
      const y2 = (rb.top + rb.height / 2 - sbr.top) / scale;
      let col = isKey ? RED : BLUE;
      if (gradeMode && !isKey) col = (ansMap[lIdx] === rIdx) ? GREEN : RED;
      svg.appendChild(svgEl("line", { x1: x1.toFixed(1), y1: y1.toFixed(1), x2: x2.toFixed(1), y2: y2.toFixed(1), stroke: col, "stroke-width": 2.4, "stroke-linecap": "round" }));
    }
  }

  function drawAllMatchLines(rootEl) {
    if (!rootEl) return;
    rootEl.querySelectorAll("[data-fi-match]").forEach(m => drawMatchLines(m, m.dataset.graded === "1"));
  }

  // ---------------------------------------------------------------- Ordering chips
  function syncOrdGroup(grp) {
    const used = new Set();
    grp.querySelectorAll(".fi-slot").forEach(sl => {
      if (sl.dataset.chipIdx !== undefined && sl.dataset.chipIdx !== "") used.add(sl.dataset.chipIdx);
    });
    grp.querySelectorAll(".fi-chip").forEach(ch => {
      ch.classList.toggle("used", used.has(ch.dataset.cidx));
      if (used.has(ch.dataset.cidx)) ch.classList.remove("active");
    });
  }

  function placeChipInSlot(grp, chipIdx, slotEl) {
    const chip = grp.querySelector(`.fi-chip[data-cidx="${chipIdx}"]`);
    if (!chip) return;
    grp.querySelectorAll(".fi-slot").forEach(sl => {
      if (sl !== slotEl && sl.dataset.chipIdx === String(chipIdx)) {
        sl.dataset.chipIdx = ""; sl.dataset.val = ""; sl.innerHTML = ""; sl.classList.remove("filled");
      }
    });
    slotEl.dataset.chipIdx = String(chipIdx);
    slotEl.dataset.val = chip.dataset.val || chip.textContent.trim();
    slotEl.innerHTML = chip.innerHTML;
    slotEl.classList.add("filled");
    syncOrdGroup(grp);
  }

  // ---------------------------------------------------------------- Automatic Key-Paired Hydration (Grade 5)
  function autoHydrateFromKey(paper, keyHtml) {
    if (!paper || !keyHtml || paper.dataset.autoHydrated === "1") return;
    paper.dataset.autoHydrated = "1";

    // 1. Header Name / Date lines -> fillable inputs
    const hd = paper.querySelector(".hd");
    if (hd) {
      hd.querySelectorAll(".line").forEach((ln, idx) => {
        const inp = document.createElement("input");
        inp.type = "text";
        inp.className = "fi-hdr-in " + (idx === 0 ? "fi-name" : "fi-date");
        inp.placeholder = idx === 0 ? "Student Name" : "Date";
        inp.setAttribute("aria-label", idx === 0 ? "Student Name" : "Date");
        ln.replaceWith(inp);
      });
    }

    const tmp = document.createElement("div");
    tmp.innerHTML = keyHtml;
    const keyPaper = tmp.querySelector(".paper") || tmp;
    const stuPage = paper.querySelector(".page") || paper;
    const keyPage = keyPaper.querySelector(".page") || keyPaper;

    // Helper: create a properly sized fillable input
    function makeInput(ans, cls, wide = false, open = false) {
      if (open || (wide && ans.length > 42)) {
        const ta = document.createElement("textarea");
        ta.className = "fi-area" + (cls ? " " + cls : "");
        ta.rows = ans.length > 75 ? 2 : 1;
        ta.placeholder = "Type your answer…";
        ta.dataset.ans = ans;
        if (open || ans.length > 36 || /answers?\s+vary|sample/i.test(ans)) ta.dataset.open = "1";
        return ta;
      }
      const inp = document.createElement("input");
      inp.type = "text";
      inp.className = "fi-in" + (cls ? " " + cls : "");
      inp.dataset.ans = ans;
      if (open || /answers?\s+vary|sample/i.test(ans)) inp.dataset.open = "1";
      const len = Math.max(3, Math.min(26, ans.length + 2));
      inp.size = len;
      return inp;
    }

    // 2. Convert .mt (matchBlock) into interactive data-fi-match!
    const stuMts = [...stuPage.querySelectorAll(".mt")];
    const keyMts = [...keyPage.querySelectorAll(".mt")];
    stuMts.forEach((mt, mi) => {
      const kmt = keyMts[mi];
      if (!kmt) return;
      const svg = mt.querySelector("svg");
      const ksvg = kmt.querySelector("svg");
      if (!svg || !ksvg) return;
      const lefts = [...mt.querySelectorAll(".ml")];
      const rights = [...mt.querySelectorAll(".mr")];
      // Extract answer permutation from key SVG lines (y1 -> left idx, y2 -> right idx)
      const kLines = [...ksvg.querySelectorAll("line")];
      const perm = lefts.map((_, i) => i);
      if (kLines.length === lefts.length) {
        const rowPx = parseFloat(lefts[0]?.style.height) || (parseFloat(ksvg.getAttribute("height")) / lefts.length) || 58;
        kLines.forEach(ln => {
          const li = Math.round(parseFloat(ln.getAttribute("y1")) / rowPx - 0.5);
          const ri = Math.round(parseFloat(ln.getAttribute("y2")) / rowPx - 0.5);
          if (li >= 0 && li < lefts.length && ri >= 0 && ri < rights.length) perm[li] = ri;
        });
      }
      mt.setAttribute("data-fi-match", "1");
      mt.dataset.ans = JSON.stringify(perm);
      mt.style.position = "relative";
      svg.classList.add("fi-mlines");
      svg.innerHTML = "";
      lefts.forEach((el, i) => { el.dataset.side = "L"; el.dataset.idx = String(i); el.classList.add("fi-mitem"); });
      rights.forEach((el, j) => { el.dataset.side = "R"; el.dataset.idx = String(j); el.classList.add("fi-mitem"); });
    });

    // 3. Convert choice / word-circle / yes-no groups where key marks .on / .key
    const choiceSel = ".choices, .mc, .words, .yn, .o4ch, .m3c, .m3o2, .psmc, .mcall, .m3sort, .psqo, .m3pics";
    const stuCh = [...stuPage.querySelectorAll(choiceSel)];
    const keyCh = [...keyPage.querySelectorAll(choiceSel)];
    if (stuCh.length === keyCh.length) {
      stuCh.forEach((grp, gi) => {
        if (grp.closest(".example")) return;
        const kgrp = keyCh[gi];
        const sKids = [...grp.children];
        const kKids = [...kgrp.children];
        if (sKids.length < 2 || sKids.length !== kKids.length) return;
        const ansIdxs = [];
        kKids.forEach((kk, ki) => {
          const sk = sKids[ki];
          if ((kk.classList.contains("on") && !sk.classList.contains("on")) ||
              (kk.classList.contains("key") && !sk.classList.contains("key")) ||
              (kk.querySelector(".on, .key") && !sk.querySelector(".on, .key"))) {
            ansIdxs.push(ki);
          }
        });
        if (!ansIdxs.length) return;
        grp.setAttribute("data-fi-choice", "1");
        if (ansIdxs.length > 1) grp.dataset.multi = "1";
        grp.dataset.ans = JSON.stringify(ansIdxs);
        sKids.forEach((sk, ki) => {
          sk.classList.add("fi-opt");
          sk.dataset.oidx = String(ki);
        });
      });
    }

    // 4. Convert comparison circles (.cmp, .cmpi)
    const stuCmp = [...stuPage.querySelectorAll(".cmp, .cmpi")];
    const keyCmp = [...keyPage.querySelectorAll(".cmp, .cmpi")];
    if (stuCmp.length === keyCmp.length) {
      stuCmp.forEach((el, i) => {
        if (el.closest(".example")) return;
        const ans = extractKeyText(keyCmp[i]).trim();
        if (/^[<>=≠]$/.test(ans)) {
          el.setAttribute("data-fi-cmp", "1");
          el.dataset.ans = ans;
          el.dataset.ops = ans === "≠" ? "=,≠" : "<,=,>";
          el.textContent = "";
        }
      });
    }

    // 5. Convert SVG widgets (line plots, factor trees, dot paper arrays, shading bars)
    const stuSvgs = [...stuPage.querySelectorAll("svg")];
    const keySvgs = [...keyPage.querySelectorAll("svg")];
    if (stuSvgs.length === keySvgs.length) {
      stuSvgs.forEach((svg, si) => {
        if (svg.closest(".example") || svg.classList.contains("fi-mlines") || svg.dataset.fiSvg) return;
        const ksvg = keySvgs[si];

        // 5a. Line plots (key has red X's above ticks)
        const redXs = [...ksvg.querySelectorAll('text[fill="#b3261e"], text[fill="#B3261E"]')].filter(t => t.textContent.trim().toUpperCase() === "X");
        if (redXs.length > 0 && !svg.querySelector('text[fill="#b3261e"]')) {
          // Find tick labels along the baseline
          const ticks = [...svg.querySelectorAll("text")].map(t => ({
            v: t.textContent.trim(),
            x: parseFloat(t.getAttribute("x")),
            y: parseFloat(t.getAttribute("y"))
          })).filter(t => !Number.isNaN(t.x) && t.v !== "" && t.y > 0);
          // Find main horizontal axis line
          const axis = [...svg.querySelectorAll("line")].find(l => Math.abs(parseFloat(l.getAttribute("y1")) - parseFloat(l.getAttribute("y2"))) < 1 && Math.abs(parseFloat(l.getAttribute("x2")) - parseFloat(l.getAttribute("x1"))) > 60);
          if (ticks.length >= 3 && axis) {
            const y0 = parseFloat(axis.getAttribute("y1"));
            const ansCounts = {};
            const cols = ticks.map(t => ({ v: t.v, x: t.x }));
            for (const col of cols) {
              ansCounts[String(col.v)] = redXs.filter(rx => Math.abs(parseFloat(rx.getAttribute("x")) - col.x) < 10).length;
            }
            svg.dataset.fiSvg = "dotplot";
            svg.dataset.cols = JSON.stringify(cols);
            svg.dataset.y0 = String(y0);
            svg.dataset.step = "13";
            svg.dataset.ans = JSON.stringify(ansCounts);
            svg.classList.add("fi-svg-interactive");
            const layer = svgEl("g", { class: "fi-layer" });
            svg.appendChild(layer);
            // Add invisible click hit rects for each column
            const colW = cols.length > 1 ? Math.min(36, Math.abs(cols[1].x - cols[0].x) * 0.9) : 24;
            const vb = (svg.getAttribute("viewBox") || `0 -80 300 120`).split(/\s+/).map(Number);
            const topY = vb[1] || -80;
            for (const col of cols) {
              const hit = svgEl("rect", {
                x: (col.x - colW / 2).toFixed(1), y: topY, width: colW.toFixed(1), height: (y0 - topY + 18).toFixed(1),
                fill: "transparent", class: "fi-dp-hit", "data-val": col.v, style: "cursor:pointer"
              });
              svg.appendChild(hit);
            }
            return;
          }
        }

        // 5b. Factor trees (key has extra red text numbers inside circles/rects)
        const redNums = [...ksvg.querySelectorAll('text[fill="#b3261e"], text[fill="#B3261E"]')].filter(t => /^\d+$/.test(t.textContent.trim()));
        const stuTextCount = svg.querySelectorAll("text").length;
        if (redNums.length > 0 && ksvg.querySelectorAll("circle, rect").length >= 3 && ksvg.querySelectorAll("line").length >= 2) {
          // If student has matching circles/rects (partial tree), place mini inputs over hidden nodes
          const stuShapes = [...svg.querySelectorAll("circle, rect")];
          const keyShapes = [...ksvg.querySelectorAll("circle, rect")];
          if (stuShapes.length === keyShapes.length && stuShapes.length > 1) {
            const wrap = document.createElement("div");
            wrap.className = "fi-tree-wrap";
            wrap.style.position = "relative";
            wrap.style.display = "inline-block";
            svg.parentNode.insertBefore(wrap, svg);
            wrap.appendChild(svg);
            redNums.forEach(rn => {
              const tx = parseFloat(rn.getAttribute("x"));
              const ty = parseFloat(rn.getAttribute("y"));
              const inp = makeInput(rn.textContent.trim(), "fi-tree-in");
              inp.style.left = `${tx}px`;
              inp.style.top = `${ty - 5}px`;
              wrap.appendChild(inp);
            });
            return;
          } else if (stuShapes.length <= 1 && stuTextCount <= 1) {
            // blankAll tree: add a clean prime-factorization input right below the root
            const wrap = document.createElement("div");
            wrap.className = "fi-tree-wrap";
            wrap.style.display = "inline-flex";
            wrap.style.flexDirection = "column";
            wrap.style.alignItems = "center";
            wrap.style.gap = "4px";
            svg.parentNode.insertBefore(wrap, svg);
            wrap.appendChild(svg);
            const primes = [...ksvg.querySelectorAll("circle")].map(c => {
              const cx = parseFloat(c.getAttribute("cx")), cy = parseFloat(c.getAttribute("cy"));
              const t = [...ksvg.querySelectorAll("text")].find(tx => Math.abs(parseFloat(tx.getAttribute("x")) - cx) < 6 && Math.abs(parseFloat(tx.getAttribute("y")) - cy) < 12);
              return t ? t.textContent.trim() : "";
            }).filter(Boolean).sort((a, b) => (+a) - (+b));
            if (primes.length) {
              const inp = makeInput(primes.join(" x "), "fi-sm");
              inp.placeholder = "e.g. 2 x 2 x 3";
              wrap.appendChild(inp);
            }
            return;
          }
        }

        // 5c. Fraction bar shading (rects that are white in student and shaded in key)
        const sRects = [...svg.querySelectorAll("rect")];
        const kRects = [...ksvg.querySelectorAll("rect")];
        if (sRects.length >= 2 && sRects.length === kRects.length) {
          const keyShaded = [];
          sRects.forEach((sr, ri) => {
            const sf = (sr.getAttribute("fill") || "").toLowerCase();
            const kf = (kRects[ri].getAttribute("fill") || "").toLowerCase();
            if ((sf === "#fff" || sf === "#ffffff" || sf === "white" || sf === "none") && kf && kf !== "#fff" && kf !== "#ffffff" && kf !== "white" && kf !== "none") {
              keyShaded.push(ri);
            }
          });
          if (keyShaded.length > 0 && sRects.length <= 105) {
            svg.dataset.fiSvg = "shade";
            svg.dataset.ansCount = String(keyShaded.length);
            svg.dataset.fill = "#93c5fd";
            svg.classList.add("fi-svg-interactive");
            sRects.forEach((sr, ri) => {
              if ((sr.getAttribute("fill") || "").toLowerCase() === "none") return;
              sr.classList.add("fi-part");
              sr.dataset.idx = String(ri);
              sr.dataset.baseFill = sr.getAttribute("fill") || "#fff";
              sr.style.cursor = "pointer";
            });
            return;
          }
        }

        // 5d. Dot paper arrays (5.NS.2.a L2: many small gray #777 dots)
        const dots = [...svg.querySelectorAll('circle[fill="#777"]')];
        if (dots.length >= 24) {
          const xs = [...new Set(dots.map(d => parseFloat(d.getAttribute("cx"))))].sort((a, b) => a - b);
          const ys = [...new Set(dots.map(d => parseFloat(d.getAttribute("cy"))))].sort((a, b) => a - b);
          const step = xs.length > 1 ? Math.round(xs[1] - xs[0]) : 14;
          // Target number from surrounding question text if present
          const cell = svg.closest(".cell, .item, .mrow, .q, div");
          const mNum = cell ? (cell.textContent || "").match(/\b(\d{1,2})\b/) : null;
          svg.dataset.fiSvg = "array";
          svg.dataset.step = String(step);
          svg.dataset.rows = String(ys.length);
          svg.dataset.cols = String(xs.length);
          if (mNum) svg.dataset.ansArea = mNum[1];
          svg.classList.add("fi-svg-interactive");
          svg.style.cursor = "crosshair";
          svg.appendChild(svgEl("g", { class: "fi-layer" }));
          return;
        }
      });
    }

    // 6. Lockstep DOM walk for all remaining blanks (key has .key content where student is empty)
    const SKIP_TAGS = new Set(["SVG", "STYLE", "SCRIPT", "INPUT", "TEXTAREA"]);
    function walkPair(sNode, kNode) {
      if (!sNode || !kNode || sNode.nodeType !== 1 || kNode.nodeType !== 1) return;
      if (SKIP_TAGS.has(sNode.tagName)) return;
      if (sNode.closest(".example") || sNode.hasAttribute("data-fi-choice") || sNode.hasAttribute("data-fi-cmp") || sNode.hasAttribute("data-fi-match")) return;

      const sText = extractKeyText(sNode);
      const kText = extractKeyText(kNode);
      const hasKeyChild = !!(kNode.querySelector(".key") || kNode.classList.contains("key"));

      // Case A: student element is blank (empty or just punctuation/whitespace) and key element has answer text!
      const sBlank = !sText || /^[?_—–\s]+$/.test(sText);
      const isBlankContainer = sNode.matches(".line, .ansbox, .nbox, .slot, .m3fill, .m3deg, .m3num, .m3est, .pfans, .pfaans, .vans, .psqi, .psq2i, .ldq, .o4r, .slstep, .vstep, .sll, .sls, .mcell, .wpw, .box, .sbox, .pbox, .pcbox, td, span");
      if (sBlank && hasKeyChild && kText && isBlankContainer && !sNode.querySelector("svg, table, input, textarea, [data-fi-choice]")) {
        const wide = sNode.classList.contains("w") || sNode.classList.contains("wl") || sNode.classList.contains("wpw") || sNode.offsetWidth > 220;
        const inp = makeInput(kText, "", wide, false);
        sNode.innerHTML = "";
        sNode.classList.add("fi-host");
        sNode.appendChild(inp);
        return;
      }

      // Case B: key added a direct child <span class="key"> or <span class="... key"> inside a non-empty container
      const sKids = [...sNode.children];
      const kKids = [...kNode.children];
      if (sKids.length === kKids.length) {
        for (let i = 0; i < sKids.length; i++) walkPair(sKids[i], kKids[i]);
      } else if (kKids.length > sKids.length) {
        // Check if key simply appended/inserted .key span(s) next to existing student nodes
        const extraKeys = kKids.filter((kk, idx) => kk.classList.contains("key") && (!sKids[idx] || !sKids[idx].classList.contains("key")));
        if (extraKeys.length && !sNode.querySelector("input, textarea, [data-fi-choice], [data-fi-cmp], [data-fi-match]")) {
          const ans = extraKeys.map(extractKeyText).filter(Boolean).join(" ");
          if (ans) {
            const inp = makeInput(ans, "fi-inline");
            sNode.appendChild(document.createTextNode(" "));
            sNode.appendChild(inp);
            return;
          }
        }
        // Still recurse on matching tag pairs where possible
        let si = 0;
        for (let ki = 0; ki < kKids.length && si < sKids.length; ki++) {
          if (sKids[si].tagName === kKids[ki].tagName) {
            walkPair(sKids[si], kKids[ki]);
            si++;
          }
        }
      }
    }
    walkPair(stuPage, keyPage);

    // 7. Writing-line blocks (.eqk containing .wl lines) -> clean multi-line textarea
    stuPage.querySelectorAll(".eqk").forEach(eqk => {
      if (eqk.closest(".example") || eqk.querySelector("input, textarea")) return;
      const wls = eqk.querySelectorAll(".wl");
      if (!wls.length) return;
      const chk = eqk.querySelector(".pfck");
      const ta = makeInput("Sample response", "", true, true);
      ta.rows = Math.max(2, Math.min(4, wls.length));
      eqk.innerHTML = "";
      eqk.appendChild(ta);
      if (chk) eqk.appendChild(chk);
    });

    // 8. Safety net: any remaining empty .line/.ansbox/.slot/.nbox/.m3fill/.m3deg/.wpw/.wl without an input yet
    stuPage.querySelectorAll(".line, .ansbox, .nbox, .slot, .m3fill, .m3deg, .wpw, .wl").forEach(el => {
      if (el.closest(".example") || el.closest(".hd") || el.closest(".top") || el.querySelector("input, textarea, svg, [data-fi-choice]")) return;
      if (el.textContent.trim() === "") {
        const inp = makeInput("", "", el.classList.contains("wpw") || el.classList.contains("w") || el.classList.contains("wl"), true);
        el.classList.add("fi-host");
        el.appendChild(inp);
      }
    });
  }

  // ---------------------------------------------------------------- Persistence (Save & Restore)
  function saveHeader(paper) {
    if (!paper) return;
    const n = paper.querySelector(".fi-name"), d = paper.querySelector(".fi-date");
    if (n || d) writeStorage(HDR_KEY, { name: n ? n.value : "", date: d ? d.value : "" });
  }

  function restoreHeader(paper) {
    if (!paper) return;
    const h = readStorage(HDR_KEY);
    if (!h) return;
    const n = paper.querySelector(".fi-name"), d = paper.querySelector(".fi-date");
    if (n && h.name) n.value = h.name;
    if (d && h.date) d.value = h.date;
  }

  function saveSheet(paper) {
    const k = sheetKey(paper);
    if (!k) return;
    const data = {
      ins: [...paper.querySelectorAll("input.fi-in, textarea.fi-area")].map(el => el.value),
      ch: [...paper.querySelectorAll("[data-fi-choice]")].map(g => [...g.querySelectorAll(".fi-opt.sel")].map(o => +o.dataset.oidx)),
      cmp: [...paper.querySelectorAll("[data-fi-cmp]")].map(el => el.textContent.trim()),
      ord: [...paper.querySelectorAll("[data-fi-ord]")].map(g => [...g.querySelectorAll(".fi-slot")].map(sl => sl.dataset.chipIdx || "")),
      match: [...paper.querySelectorAll("[data-fi-match]")].map(m => getMatchMap(m)),
      svg: [...paper.querySelectorAll("[data-fi-svg]")].map(s => getSvgState(s))
    };
    writeStorage(k, data);
  }

  function restoreSheet(paper) {
    const k = sheetKey(paper);
    if (!k) return;
    const d = readStorage(k);
    if (!d) return;
    const ins = [...paper.querySelectorAll("input.fi-in, textarea.fi-area")];
    (d.ins || []).forEach((v, i) => { if (ins[i]) ins[i].value = v; });
    const chs = [...paper.querySelectorAll("[data-fi-choice]")];
    (d.ch || []).forEach((arr, i) => {
      if (!chs[i]) return;
      const set = new Set(arr);
      chs[i].querySelectorAll(".fi-opt").forEach(o => o.classList.toggle("sel", set.has(+o.dataset.oidx)));
    });
    const cmps = [...paper.querySelectorAll("[data-fi-cmp]")];
    (d.cmp || []).forEach((v, i) => { if (cmps[i]) cmps[i].textContent = v; });
    const ords = [...paper.querySelectorAll("[data-fi-ord]")];
    (d.ord || []).forEach((arr, i) => {
      if (!ords[i]) return;
      const slots = [...ords[i].querySelectorAll(".fi-slot")];
      arr.forEach((cidx, si) => { if (cidx !== "" && slots[si]) placeChipInSlot(ords[i], cidx, slots[si]); });
    });
    const matches = [...paper.querySelectorAll("[data-fi-match]")];
    (d.match || []).forEach((map, i) => {
      if (!matches[i]) return;
      matches[i]._fiMap = map || {};
      drawMatchLines(matches[i], false);
    });
    const svgs = [...paper.querySelectorAll("[data-fi-svg]")];
    (d.svg || []).forEach((st, i) => {
      if (!svgs[i] || !st) return;
      svgs[i]._fiState = st;
      renderSvgWidget(svgs[i]);
    });
  }

  function renderSvgWidget(el) {
    const kind = el.dataset.fiSvg;
    if (kind === "intline") renderIntLine(el);
    else if (kind === "shade") renderShade(el);
    else if (kind === "dotplot") renderDotPlot(el);
    else if (kind === "bargraph") renderBarGraph(el);
    else if (kind === "sym") renderSym(el);
    else if (kind === "array") renderArray(el);
    else if (kind === "clock") renderClock(el);
    else if (kind === "angle") renderAngle(el);
    else if (kind === "marks") renderMarks(el);
    else if (kind === "tricut") renderTriCut(el);
  }

  // ---------------------------------------------------------------- Grading & Checks
  function clearChecks(paper) {
    if (!paper) return;
    paper.querySelectorAll(".fi-ok, .fi-bad").forEach(el => el.classList.remove("fi-ok", "fi-bad"));
    paper.querySelectorAll("[data-fi-match]").forEach(m => { m.dataset.graded = "0"; drawMatchLines(m, false); });
    if (scoreCallback) scoreCallback(null);
  }

  function checkWork(paper) {
    if (!paper) return null;
    clearChecks(paper);
    let ok = 0, total = 0, openCount = 0;

    // 1. Inputs & textareas
    paper.querySelectorAll("input.fi-in, textarea.fi-area").forEach(el => {
      if (el.dataset.open === "1" || !el.dataset.ans) {
        openCount++;
        if (el.value.trim()) el.classList.add("fi-ok");
        return;
      }
      total++;
      const good = eqAnswer(el.value, el.dataset.ans);
      el.classList.add(good ? "fi-ok" : "fi-bad");
      if (good) ok++;
    });

    // 2. Choices
    paper.querySelectorAll("[data-fi-choice]").forEach(grp => {
      let ans = [];
      try { ans = JSON.parse(grp.dataset.ans || "[]"); } catch (e) {}
      if (!ans.length) return;
      total++;
      const sel = [...grp.querySelectorAll(".fi-opt.sel")].map(o => +o.dataset.oidx).sort((a, b) => a - b);
      const exp = [...ans].sort((a, b) => a - b);
      const good = sel.length === exp.length && sel.every((v, i) => v === exp[i]);
      grp.classList.add(good ? "fi-ok" : "fi-bad");
      if (good) ok++;
    });

    // 3. Comparisons
    paper.querySelectorAll("[data-fi-cmp]").forEach(el => {
      if (!el.dataset.ans) return;
      total++;
      const good = el.textContent.trim() === el.dataset.ans.trim();
      el.classList.add(good ? "fi-ok" : "fi-bad");
      if (good) ok++;
    });

    // 4. Ordering groups
    paper.querySelectorAll("[data-fi-ord]").forEach(grp => {
      let ans = [];
      try { ans = JSON.parse(grp.dataset.ans || "[]"); } catch (e) {}
      if (!ans.length) return;
      total++;
      const vals = [...grp.querySelectorAll(".fi-slot")].map(s => s.dataset.val || "");
      const good = vals.length === ans.length && vals.every((v, i) => eqSingle(v, ans[i]));
      grp.classList.add(good ? "fi-ok" : "fi-bad");
      if (good) ok++;
    });

    // 5. Match blocks
    paper.querySelectorAll("[data-fi-match]").forEach(m => {
      let ans = [];
      try { ans = JSON.parse(m.dataset.ans || "[]"); } catch (e) {}
      const map = getMatchMap(m);
      m.dataset.graded = "1";
      drawMatchLines(m, true);
      ans.forEach((rExp, lIdx) => {
        total++;
        if (map[lIdx] === rExp) ok++;
      });
    });

    // 6. Interactive SVGs
    paper.querySelectorAll("[data-fi-svg]").forEach(el => {
      const k = el.dataset.fiSvg;
      const st = getSvgState(el);
      if (k === "intline") {
        let ans = []; try { ans = JSON.parse(el.dataset.ans || "[]"); } catch (e) {}
        if (!ans.length) return;
        total++;
        const got = [...st.pts].sort((a, b) => a - b);
        const exp = [...ans].sort((a, b) => a - b);
        const good = got.length === exp.length && got.every((v, i) => Math.abs(v - exp[i]) < 1e-4);
        el.classList.add(good ? "fi-ok" : "fi-bad");
        if (good) ok++;
      } else if (k === "shade") {
        if (el.dataset.ansIdxs) {
          let exp = []; try { exp = JSON.parse(el.dataset.ansIdxs); } catch (e) {}
          total++;
          const got = [...st.idxs].sort((a, b) => a - b);
          const good = got.length === exp.length && got.every((v, i) => v === exp[i]);
          el.classList.add(good ? "fi-ok" : "fi-bad");
          if (good) ok++;
        } else if (el.dataset.ansCount !== undefined) {
          total++;
          const good = st.idxs.length === +el.dataset.ansCount;
          el.classList.add(good ? "fi-ok" : "fi-bad");
          if (good) ok++;
        }
      } else if (k === "dotplot") {
        let exp = {}; try { exp = JSON.parse(el.dataset.ans || "{}"); } catch (e) {}
        const keys = Object.keys(exp);
        if (!keys.length) return;
        total++;
        const good = keys.every(v => (st.counts[v] || 0) === exp[v]);
        el.classList.add(good ? "fi-ok" : "fi-bad");
        if (good) ok++;
      } else if (k === "bargraph") {
        let exp = {}; try { exp = JSON.parse(el.dataset.ans || "{}"); } catch (e) {}
        const keys = Object.keys(exp);
        if (!keys.length) return;
        total++;
        const good = keys.every(c => (st.vals[c] || 0) === exp[c]);
        el.classList.add(good ? "fi-ok" : "fi-bad");
        if (good) ok++;
      } else if (k === "sym") {
        let exp = []; try { exp = JSON.parse(el.dataset.ans || "[]"); } catch (e) {}
        total++;
        const got = [...st.lines].sort((a, b) => a - b);
        const good = got.length === exp.length && got.every((v, i) => v === exp[i]);
        el.classList.add(good ? "fi-ok" : "fi-bad");
        if (good) ok++;
      } else if (k === "array") {
        if (el.dataset.ansArea) {
          total++;
          const good = st.r * st.c === +el.dataset.ansArea && st.r > 0 && st.c > 0;
          el.classList.add(good ? "fi-ok" : "fi-bad");
          if (good) ok++;
        }
      } else if (k === "clock") {
        if (el.dataset.ans) {
          total++;
          const got = st.touched ? `${st.h}:${String(st.m).padStart(2, "0")}` : "";
          const good = eqSingle(got, el.dataset.ans);
          el.classList.add(good ? "fi-ok" : "fi-bad");
          if (good) ok++;
        }
      } else if (k === "angle") {
        if (el.dataset.ans) {
          total++;
          const good = st.deg !== null && Math.abs(st.deg - (+el.dataset.ans)) <= 5;
          el.classList.add(good ? "fi-ok" : "fi-bad");
          if (good) ok++;
        }
      } else if (k === "marks") {
        let expS = [], expC = [];
        try { expS = JSON.parse(el.dataset.ansSides || "[]"); expC = JSON.parse(el.dataset.ansCorners || "[]"); } catch (e) {}
        total++;
        const gs = [...st.sides].sort((a, b) => a - b);
        const gc = [...st.corners].sort((a, b) => a - b);
        const good = gs.length === expS.length && gs.every((v, i) => v === expS[i]) && gc.length === expC.length && gc.every((v, i) => v === expC[i]);
        el.classList.add(good ? "fi-ok" : "fi-bad");
        if (good) ok++;
      }
    });

    const res = { ok, total, openCount };
    if (scoreCallback) scoreCallback(res);
    return res;
  }

  function resetSheet(paper) {
    if (!paper) return;
    const k = sheetKey(paper);
    if (k) removeStorage(k);
    clearChecks(paper);
    paper.querySelectorAll("input.fi-in, textarea.fi-area").forEach(el => { el.value = ""; });
    paper.querySelectorAll(".fi-opt.sel").forEach(el => el.classList.remove("sel"));
    paper.querySelectorAll("[data-fi-cmp]").forEach(el => { el.textContent = ""; });
    paper.querySelectorAll("[data-fi-ord]").forEach(grp => {
      grp.querySelectorAll(".fi-slot").forEach(sl => { sl.dataset.chipIdx = ""; sl.dataset.val = ""; sl.innerHTML = ""; sl.classList.remove("filled"); });
      syncOrdGroup(grp);
    });
    paper.querySelectorAll("[data-fi-match]").forEach(m => { m._fiMap = {}; drawMatchLines(m, false); });
    paper.querySelectorAll("[data-fi-svg]").forEach(el => { el._fiState = null; renderSvgWidget(el); });
  }

  // ---------------------------------------------------------------- Student Meta & PDF Snapshot
  function getStudentMeta(paper) {
    const n = paper && paper.querySelector(".fi-name");
    const d = paper && paper.querySelector(".fi-date");
    const stored = readStorage(HDR_KEY) || {};
    return { name: (n ? n.value : stored.name || "").trim(), date: (d ? d.value : stored.date || "").trim() };
  }

  function setStudentMeta(paper, meta) {
    if (!meta) return;
    if (paper) {
      const n = paper.querySelector(".fi-name"), d = paper.querySelector(".fi-date");
      if (n && meta.name !== undefined) n.value = meta.name;
      if (d && meta.date !== undefined) d.value = meta.date;
      saveHeader(paper);
    } else {
      const cur = readStorage(HDR_KEY) || {};
      writeStorage(HDR_KEY, { name: meta.name !== undefined ? meta.name : cur.name || "", date: meta.date !== undefined ? meta.date : cur.date || "" });
    }
  }

  function snapshotStudentHTML(paper, opts = {}) {
    if (!paper) return "";
    const keepChecks = !!opts.keepChecks;
    const scoreText = opts.scoreText || "";
    // Freeze live match lines before cloning
    paper.querySelectorAll("[data-fi-match]").forEach(m => drawMatchLines(m, keepChecks));
    const clone = paper.cloneNode(true);
    clone.style.transform = "";
    clone.querySelectorAll("[data-fi-match]").forEach(m => { m.dataset.frozenLines = "1"; });
    // Replace inputs/textareas with crisp text spans for html2canvas
    clone.querySelectorAll("input, textarea").forEach(inp => {
      const sp = document.createElement("span");
      sp.className = "fi-snap-val" + (inp.classList.contains("fi-hdr-in") ? " fi-snap-hdr" : "")
        + (inp.classList.contains("fi-tree-in") ? " fi-tree-in" : "")
        + (keepChecks && inp.classList.contains("fi-ok") ? " fi-ok" : "")
        + (keepChecks && inp.classList.contains("fi-bad") ? " fi-bad" : "");
      sp.textContent = inp.value || "\u00a0";
      if (inp.style.left) sp.style.left = inp.style.left;
      if (inp.style.top) sp.style.top = inp.style.top;
      inp.replaceWith(sp);
    });
    if (!keepChecks) clone.querySelectorAll(".fi-ok, .fi-bad").forEach(e => e.classList.remove("fi-ok", "fi-bad"));
    clone.querySelectorAll(".fi-hint, .fi-clk-ctl").forEach(e => e.remove());
    // Convert CSS transform on tricut to SVG transform
    clone.querySelectorAll(".fi-slide-piece[data-tx]").forEach(p => {
      p.setAttribute("transform", `translate(${p.getAttribute("data-tx")},0)`);
      p.style.transform = "";
    });
    if (scoreText) {
      const badge = document.createElement("div");
      badge.className = "fi-pdf-score";
      badge.textContent = scoreText;
      clone.appendChild(badge);
    }
    return clone.outerHTML;
  }

  // ---------------------------------------------------------------- Event Delegation
  function init(container, onScore) {
    scoreCallback = onScore || null;
    if (!container || container._fiInit) return;
    container._fiInit = true;

    container.addEventListener("input", e => {
      const t = e.target;
      const paper = isStudent(t);
      if (!paper) return;
      if (t.classList.contains("fi-hdr-in")) { saveHeader(paper); return; }
      if (t.classList.contains("fi-in") || t.classList.contains("fi-area")) {
        t.classList.remove("fi-ok", "fi-bad");
        saveSheet(paper);
      }
    });

    container.addEventListener("click", e => {
      const t = e.target;
      const paper = isStudent(t);
      if (!paper) return;

      // 1. Choice option
      const opt = t.closest && t.closest(".fi-opt");
      if (opt) {
        const grp = opt.closest("[data-fi-choice]");
        if (grp) {
          if (grp.dataset.multi === "1") opt.classList.toggle("sel");
          else {
            const was = opt.classList.contains("sel");
            grp.querySelectorAll(".fi-opt").forEach(o => o.classList.remove("sel"));
            if (!was) opt.classList.add("sel");
          }
          grp.classList.remove("fi-ok", "fi-bad");
          saveSheet(paper);
          return;
        }
      }

      // 2. Comparison circle
      const cmp = t.closest && t.closest("[data-fi-cmp]");
      if (cmp) {
        const ops = (cmp.dataset.ops || "<,=,>").split(",");
        const cur = cmp.textContent.trim();
        const idx = ops.indexOf(cur);
        cmp.textContent = ops[(idx + 1) % ops.length];
        cmp.classList.remove("fi-ok", "fi-bad");
        saveSheet(paper);
        return;
      }

      // 3. Ordering chips & slots
      const chip = t.closest && t.closest(".fi-chip");
      if (chip) {
        const grp = chip.closest("[data-fi-ord]");
        if (grp) {
          if (chip.classList.contains("active")) { chip.classList.remove("active"); activeChip = null; return; }
          grp.querySelectorAll(".fi-chip.active").forEach(c => c.classList.remove("active"));
          // Auto-place into first empty slot if user just clicks a chip!
          const emptySlot = [...grp.querySelectorAll(".fi-slot")].find(s => !s.dataset.chipIdx);
          if (emptySlot) {
            placeChipInSlot(grp, chip.dataset.cidx, emptySlot);
            grp.classList.remove("fi-ok", "fi-bad");
            saveSheet(paper);
            activeChip = null;
          } else {
            chip.classList.add("active");
            activeChip = { groupEl: grp, chipEl: chip };
          }
          return;
        }
      }
      const slot = t.closest && t.closest(".fi-slot");
      if (slot) {
        const grp = slot.closest("[data-fi-ord]");
        if (grp) {
          if (activeChip && activeChip.groupEl === grp) {
            placeChipInSlot(grp, activeChip.chipEl.dataset.cidx, slot);
            activeChip.chipEl.classList.remove("active");
            activeChip = null;
          } else if (slot.dataset.chipIdx) {
            slot.dataset.chipIdx = ""; slot.dataset.val = ""; slot.innerHTML = ""; slot.classList.remove("filled");
            syncOrdGroup(grp);
          }
          grp.classList.remove("fi-ok", "fi-bad");
          saveSheet(paper);
          return;
        }
      }

      // 4. Click-to-connect matching
      const mitem = t.closest && t.closest(".fi-mitem");
      if (mitem) {
        const matchEl = mitem.closest("[data-fi-match]");
        if (matchEl) {
          const side = mitem.dataset.side, idx = +mitem.dataset.idx;
          if (!activeMatch || activeMatch.matchEl !== matchEl) {
            if (activeMatch) activeMatch.el.classList.remove("fi-mactive");
            mitem.classList.add("fi-mactive");
            activeMatch = { matchEl, side, idx, el: mitem };
          } else if (activeMatch.side === side) {
            activeMatch.el.classList.remove("fi-mactive");
            if (activeMatch.idx === idx) { activeMatch = null; }
            else { mitem.classList.add("fi-mactive"); activeMatch = { matchEl, side, idx, el: mitem }; }
          } else {
            const lIdx = side === "L" ? idx : activeMatch.idx;
            const rIdx = side === "R" ? idx : activeMatch.idx;
            const map = getMatchMap(matchEl);
            if (map[lIdx] === rIdx) delete map[lIdx];
            else {
              for (const [k, v] of Object.entries(map)) if (v === rIdx) delete map[k];
              map[lIdx] = rIdx;
            }
            activeMatch.el.classList.remove("fi-mactive");
            activeMatch = null;
            matchEl.dataset.graded = "0";
            drawMatchLines(matchEl, false);
            saveSheet(paper);
          }
          return;
        }
      }

      // 5. Clock buttons
      const clkBtn = t.closest && t.closest(".fi-clk-ctl button");
      if (clkBtn) {
        const wrap = clkBtn.closest('[data-fi-svg="clock"]');
        if (wrap) {
          const st = getSvgState(wrap);
          st.touched = true;
          const act = clkBtn.dataset.act;
          if (act === "h+") st.h = (st.h % 12) + 1;
          else if (act === "h-") st.h = st.h === 1 ? 12 : st.h - 1;
          else if (act === "m+") { st.m += +(clkBtn.dataset.step || 5); if (st.m >= 60) { st.m -= 60; st.h = (st.h % 12) + 1; } }
          else if (act === "m-") { st.m -= +(clkBtn.dataset.step || 5); if (st.m < 0) { st.m += 60; st.h = st.h === 1 ? 12 : st.h - 1; } }
          renderClock(wrap);
          wrap.classList.remove("fi-ok", "fi-bad");
          saveSheet(paper);
          return;
        }
      }

      // 6. Interactive SVGs
      const svgHost = t.closest && t.closest("[data-fi-svg]");
      if (svgHost) {
        const kind = svgHost.dataset.fiSvg;
        const st = getSvgState(svgHost);
        if (kind === "shade") {
          const part = t.closest(".fi-part");
          if (part) {
            const idx = +part.dataset.idx;
            const pos = st.idxs.indexOf(idx);
            if (pos >= 0) st.idxs.splice(pos, 1); else st.idxs.push(idx);
            renderShade(svgHost);
            svgHost.classList.remove("fi-ok", "fi-bad");
            saveSheet(paper);
          }
        } else if (kind === "dotplot") {
          const hit = t.closest(".fi-dp-hit");
          if (hit) {
            const val = hit.dataset.val;
            const maxH = +(svgHost.dataset.maxh || 7);
            const cur = st.counts[val] || 0;
            st.counts[val] = cur >= maxH ? 0 : cur + 1;
            renderDotPlot(svgHost);
            svgHost.classList.remove("fi-ok", "fi-bad");
            saveSheet(paper);
          }
        } else if (kind === "bargraph") {
          const hit = t.closest(".fi-bg-hit");
          if (hit) {
            const cat = hit.dataset.cat, val = +hit.dataset.val;
            st.vals[cat] = (st.vals[cat] === val) ? 0 : val;
            renderBarGraph(svgHost);
            svgHost.classList.remove("fi-ok", "fi-bad");
            saveSheet(paper);
          }
        } else if (kind === "intline") {
          const rect = svgHost.getBoundingClientRect();
          const vb = svgHost.viewBox && svgHost.viewBox.baseVal && svgHost.viewBox.baseVal.width ? svgHost.viewBox.baseVal : { x: 0, width: +svgHost.getAttribute("width") || rect.width };
          const xSvg = vb.x + (e.clientX - rect.left) / rect.width * vb.width;
          const min = +svgHost.dataset.min, max = +svgHost.dataset.max, L = +svgHost.dataset.l, Rr = +svgHost.dataset.r;
          const step = +(svgHost.dataset.step || 1);
          const raw = min + (xSvg - L) / (Rr - L) * (max - min);
          const snapped = Math.max(min, Math.min(max, Math.round(raw / step) * step));
          const rounded = Math.round(snapped * 1000) / 1000;
          const pos = st.pts.findIndex(v => Math.abs(v - rounded) < 1e-4);
          if (pos >= 0) st.pts.splice(pos, 1);
          else {
            const maxPts = +(svgHost.dataset.maxpts || 8);
            if (maxPts === 1) st.pts = [rounded];
            else if (st.pts.length < maxPts) st.pts.push(rounded);
          }
          renderIntLine(svgHost);
          svgHost.classList.remove("fi-ok", "fi-bad");
          saveSheet(paper);
        } else if (kind === "sym") {
          const hit = t.closest(".fi-sym-hit");
          if (hit) {
            const idx = +hit.dataset.idx;
            const pos = st.lines.indexOf(idx);
            if (pos >= 0) st.lines.splice(pos, 1); else st.lines.push(idx);
            renderSym(svgHost);
            svgHost.classList.remove("fi-ok", "fi-bad");
            saveSheet(paper);
          }
        } else if (kind === "array") {
          const rect = svgHost.getBoundingClientRect();
          const w = +svgHost.getAttribute("width") || rect.width;
          const h = +svgHost.getAttribute("height") || rect.height;
          const x = (e.clientX - rect.left) / rect.width * w;
          const y = (e.clientY - rect.top) / rect.height * h;
          const step = +(svgHost.dataset.step || 14);
          const c = Math.max(1, Math.min(+svgHost.dataset.cols || 20, Math.ceil(x / step)));
          const r = Math.max(1, Math.min(+svgHost.dataset.rows || 10, Math.ceil(y / step)));
          if (st.r === r && st.c === c) { st.r = 0; st.c = 0; } else { st.r = r; st.c = c; }
          renderArray(svgHost);
          svgHost.classList.remove("fi-ok", "fi-bad");
          saveSheet(paper);
        } else if (kind === "tricut") {
          st.slid = !st.slid;
          renderTriCut(svgHost);
          saveSheet(paper);
        } else if (kind === "angle") {
          const hit = t.closest(".fi-ang-hit");
          if (hit) {
            st.deg = +hit.dataset.deg;
            renderAngle(svgHost);
            svgHost.classList.remove("fi-ok", "fi-bad");
            saveSheet(paper);
          }
        } else if (kind === "marks") {
          const ms = t.closest("[data-mark-side]");
          if (ms) {
            const idx = +ms.dataset.markSide;
            const pos = st.sides.indexOf(idx);
            if (pos >= 0) st.sides.splice(pos, 1); else st.sides.push(idx);
            renderMarks(svgHost);
            svgHost.classList.remove("fi-ok", "fi-bad");
            saveSheet(paper);
          }
          const mc = t.closest("[data-mark-corner]");
          if (mc) {
            const idx = +mc.dataset.markCorner;
            const pos = st.corners.indexOf(idx);
            if (pos >= 0) st.corners.splice(pos, 1); else st.corners.push(idx);
            renderMarks(svgHost);
            svgHost.classList.remove("fi-ok", "fi-bad");
            saveSheet(paper);
          }
        }
      }
    });

    // Right-click on dotplot decrements count by 1
    container.addEventListener("contextmenu", e => {
      const hit = e.target.closest && e.target.closest(".fi-dp-hit");
      if (!hit) return;
      const svgHost = hit.closest('[data-fi-svg="dotplot"]');
      const paper = isStudent(svgHost);
      if (!svgHost || !paper) return;
      e.preventDefault();
      const st = getSvgState(svgHost);
      const val = hit.dataset.val;
      if ((st.counts[val] || 0) > 0) st.counts[val]--;
      renderDotPlot(svgHost);
      saveSheet(paper);
    });

    // HTML5 drag-and-drop for ordering chips
    container.addEventListener("dragstart", e => {
      const chip = e.target.closest && e.target.closest(".fi-chip");
      if (!chip || !isStudent(chip)) return;
      const grp = chip.closest("[data-fi-ord]");
      dragChipInfo = { groupEl: grp, chipIdx: chip.dataset.cidx };
      e.dataTransfer.effectAllowed = "move";
      try { e.dataTransfer.setData("text/plain", chip.dataset.cidx); } catch (err) {}
    });
    container.addEventListener("dragover", e => {
      if (dragChipInfo && e.target.closest && e.target.closest(".fi-slot")) e.preventDefault();
    });
    container.addEventListener("drop", e => {
      const slot = e.target.closest && e.target.closest(".fi-slot");
      if (!slot || !dragChipInfo) return;
      const grp = slot.closest("[data-fi-ord]");
      const paper = isStudent(slot);
      if (grp === dragChipInfo.groupEl && paper) {
        e.preventDefault();
        placeChipInSlot(grp, dragChipInfo.chipIdx, slot);
        grp.classList.remove("fi-ok", "fi-bad");
        saveSheet(paper);
      }
      dragChipInfo = null;
    });
  }

  function hydrate(rootEl, opts = {}) {
    if (!rootEl) return;
    const keyHtml = opts.keyHtml || "";
    rootEl.querySelectorAll(".paper").forEach(paper => {
      if (paper.dataset.sheetRole === "student") {
        if (paper.dataset.autoHydrate === "1" && keyHtml) {
          autoHydrateFromKey(paper, keyHtml);
        }
        restoreHeader(paper);
        restoreSheet(paper);
        paper.querySelectorAll("[data-fi-svg]").forEach(renderSvgWidget);
      }
    });
    drawAllMatchLines(rootEl);
  }

  root.VAInteractive = {
    init, hydrate, checkWork, clearChecks, resetSheet,
    getStudentMeta, setStudentMeta, snapshotStudentHTML, drawAllMatchLines
  };
})(typeof window !== "undefined" ? window : globalThis);
