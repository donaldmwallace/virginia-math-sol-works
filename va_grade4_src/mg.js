/* Virginia 2023 Grade 4 Mathematics SOL — Measurement and Geometry (MG)
 * Implements all 31 MG codes:
 *   4.MG.1, 4.MG.1.a–d  (Units, measurement to 1/8 in & cm/mm, estimates vs actuals, Customary conversions)
 *   4.MG.2, 4.MG.2.a    (Elapsed time in hours & minutes within 12-hour period)
 *   4.MG.3, 4.MG.3.a–f  (Area & perimeter of rectangles & squares, formulas, missing sides, same A/P, word problems)
 *   4.MG.4, 4.MG.4.a–e  (Points, lines, segments, rays, angles, endpoints/vertices, ∥/⊥/intersecting, symbolic notation)
 *   4.MG.5, 4.MG.5.a–f  (Quadrilaterals: definitions, parts, side relations, multi-select classification, markings, notation)
 *   4.MG.6, 4.MG.6.a–c  (Solid figures: cube, rect prism, square pyramid, sphere, cone, cylinder; F/E/V; 2D vs 3D)
 */
(() => {
  "use strict";

  const G = typeof GRADE !== "undefined" ? GRADE : 4;

  // ================================================================ Local Helpers

  function makeMatch(rng, pairs) {
    // pairs: [{ lHtml, rHtml, lTxt, rTxt }]
    const n = pairs.length;
    let rOrder = rng.shuffle(range(0, n - 1));
    if (n > 2 && rOrder.every((v, i) => v === i)) {
      [rOrder[0], rOrder[1]] = [rOrder[1], rOrder[0]];
    }
    const leftHtml = pairs.map(p => p.lHtml);
    const rightHtml = rOrder.map(idx => pairs[idx].rHtml);
    const perm = pairs.map((_, i) => rOrder.indexOf(i));
    const keyMap = perm.map((rIdx, lIdx) => `${lIdx + 1}-${"ABCDEFGH"[rIdx]}`).join(", ");
    return { leftHtml, rightHtml, perm, keyMap, rOrder };
  }

  function shuffleOpts(rng, opts, correctIdxs) {
    const cSet = new Set(Array.isArray(correctIdxs) ? correctIdxs : [correctIdxs]);
    const order = rng.shuffle(range(0, opts.length - 1));
    const newOpts = order.map(i => opts[i]);
    const newCorrect = [];
    order.forEach((origIdx, newIdx) => { if (cSet.has(origIdx)) newCorrect.push(newIdx); });
    return { opts: newOpts, correct: Array.isArray(correctIdxs) ? newCorrect : newCorrect[0] };
  }

  function mixedStr(whole, num, den) {
    if (num === 0) return String(whole);
    const g = gcd(num, den);
    const n = num / g, d = den / g;
    return whole ? `${whole} ${n}/${d}` : `${n}/${d}`;
  }

  function mixedHtml(whole, num, den) {
    if (num === 0) return String(whole);
    const g = gcd(num, den);
    const n = num / g, d = den / g;
    return whole ? `${whole} ${frac(n, d)}` : frac(n, d);
  }

  // ---- Custom Scale & Beaker SVGs (4.MG.1) ----
  function scaleSvg({ val, max = 16, step = 2, unit = "oz", label = "apple", w = 112, h = 88 }) {
    const cx = w / 2, cy = 54, r = 30;
    const parts = [
      `<rect x="${cx - 26}" y="8" width="52" height="14" rx="4" fill="#fde68a" stroke="#92400e" stroke-width="1.1"/>`,
      `<text x="${cx}" y="18" text-anchor="middle" font-size="8.5" font-weight="700" fill="#78350f">${label}</text>`,
      `<line x1="${cx}" y1="22" x2="${cx}" y2="${cy - r}" stroke="${INK}" stroke-width="2"/>`,
      `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="${INK}" stroke-width="1.6"/>`
    ];
    const ticks = Math.round(max / step);
    for (let i = 0; i < ticks; i++) {
      const v = i * step;
      const a = (i / ticks) * 2 * Math.PI - Math.PI / 2;
      const major = (ticks <= 8) || (i % 2 === 0);
      const r0 = r - (major ? 6 : 3.5), r1 = r - 1;
      parts.push(`<line x1="${(cx + r0 * Math.cos(a)).toFixed(1)}" y1="${(cy + r0 * Math.sin(a)).toFixed(1)}" x2="${(cx + r1 * Math.cos(a)).toFixed(1)}" y2="${(cy + r1 * Math.sin(a)).toFixed(1)}" stroke="${INK}" stroke-width="${major ? 1.2 : 0.7}"/>`);
      if (major) {
        const tx = cx + (r - 12) * Math.cos(a), ty = cy + (r - 12) * Math.sin(a) + 3;
        parts.push(`<text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" text-anchor="middle" font-size="7.8" font-weight="700" fill="${INK}">${v}</text>`);
      }
    }
    const ang = (val / max) * 2 * Math.PI - Math.PI / 2;
    parts.push(`<line x1="${cx}" y1="${cy}" x2="${(cx + (r - 7) * Math.cos(ang)).toFixed(1)}" y2="${(cy + (r - 7) * Math.sin(ang)).toFixed(1)}" stroke="${KEYC}" stroke-width="2.2" stroke-linecap="round"/>`);
    parts.push(`<circle cx="${cx}" cy="${cy}" r="2.6" fill="${INK}"/>`);
    parts.push(`<text x="${cx}" y="${cy + 14}" text-anchor="middle" font-size="7.5" fill="#555">${unit}</text>`);
    return `<span class="svgwrap"><svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" font-family="AH,Arial">${parts.join("")}</svg></span>`;
  }

  function beakerSvg({ val, max = 500, step = 100, minorStep = 50, unit = "mL", w = 106, h = 86 }) {
    const bx = 22, by = 10, bw = 46, bh = 66;
    const fracFill = Math.max(0, Math.min(1, val / max));
    const fh = fracFill * (bh - 6);
    const fy = by + bh - fh;
    const parts = [
      `<rect x="${bx}" y="${fy.toFixed(1)}" width="${bw}" height="${fh.toFixed(1)}" fill="#93c5fd" opacity="0.85"/>`,
      `<path d="M${bx - 4} ${by} L${bx} ${by + 4} L${bx} ${by + bh} L${bx + bw} ${by + bh} L${bx + bw} ${by} " fill="none" stroke="${INK}" stroke-width="1.6"/>`
    ];
    for (let v = minorStep; v <= max; v += minorStep) {
      const y = by + bh - (v / max) * (bh - 6);
      const major = (v % step === 0);
      parts.push(`<line x1="${bx + bw - (major ? 11 : 6)}" y1="${y.toFixed(1)}" x2="${bx + bw}" y2="${y.toFixed(1)}" stroke="${INK}" stroke-width="${major ? 1.2 : 0.7}"/>`);
      if (major) {
        parts.push(`<text x="${bx + bw + 4}" y="${(y + 3).toFixed(1)}" font-size="8.2" font-weight="700" fill="${INK}">${v}</text>`);
      }
    }
    parts.push(`<line x1="${bx}" y1="${fy.toFixed(1)}" x2="${bx + bw}" y2="${fy.toFixed(1)}" stroke="#1d4ed8" stroke-width="1.4"/>`);
    parts.push(`<text x="${bx + bw / 2}" y="${by + bh + 10}" text-anchor="middle" font-size="8.5" fill="#444">${unit}</text>`);
    return `<span class="svgwrap"><svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" font-family="AH,Arial">${parts.join("")}</svg></span>`;
  }

  // ---- Time helpers (4.MG.2) ----
  function fmtTime(totalMins) {
    // totalMins: 0 = 12:00 a.m., 720 = 12:00 p.m., 1439 = 11:59 p.m.
    const m = ((totalMins % 1440) + 1440) % 1440;
    const h24 = Math.floor(m / 60);
    const min = m % 60;
    const ap = h24 < 12 ? "a.m." : "p.m.";
    const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
    return `${h12}:${String(min).padStart(2, "0")} ${ap}`;
  }
  function timeParts(totalMins) {
    const m = ((totalMins % 1440) + 1440) % 1440;
    const h24 = Math.floor(m / 60);
    const min = m % 60;
    const ap = h24 < 12 ? "a.m." : "p.m.";
    const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
    return { h: h12, m: min, ap, str: `${h12}:${String(min).padStart(2, "0")} ${ap}`, hm: `${h12}:${String(min).padStart(2, "0")}` };
  }
  function fmtDur(mins) {
    const h = Math.floor(mins / 60), m = mins % 60;
    if (h && m) return `${h} hr ${m} min`;
    if (h) return `${h} hr`;
    return `${m} min`;
  }

  // ---- Geometry Symbolic Notation HTML (4.MG.4 & 4.MG.5) ----
  function symHtml(kind, txt) {
    if (kind === "line") {
      return `<span style="display:inline-flex;flex-direction:column;align-items:center;line-height:0.88;vertical-align:middle;font-weight:700"><span style="font-size:0.82em;margin-bottom:-1px">↔</span><span>${txt}</span></span>`;
    }
    if (kind === "segment") {
      return `<span style="display:inline-block;border-top:1.7px solid currentColor;padding-top:1px;line-height:1.05;font-weight:700">${txt}</span>`;
    }
    if (kind === "ray") {
      return `<span style="display:inline-flex;flex-direction:column;align-items:center;line-height:0.88;vertical-align:middle;font-weight:700"><span style="font-size:0.82em;margin-bottom:-1px">→</span><span>${txt}</span></span>`;
    }
    if (kind === "angle") return `<b>∠${txt}</b>`;
    return `<b>${txt}</b>`;
  }

  // ---- Crisp Geometry Figure SVGs (4.MG.4) ----
  function arrowHead(x1, y1, x2, y2, sz = 7, col = INK) {
    const a = Math.atan2(y2 - y1, x2 - x1);
    const p1x = x2 - sz * Math.cos(a - 0.45), p1y = y2 - sz * Math.sin(a - 0.45);
    const p2x = x2 - sz * Math.cos(a + 0.45), p2y = y2 - sz * Math.sin(a + 0.45);
    return `<polygon points="${x2.toFixed(1)},${y2.toFixed(1)} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${col}"/>`;
  }

  function geoFigSvg(kind, pts = ["A", "B", "C"], opts = {}) {
    const w = opts.w || 132, h = opts.h || 72;
    const tilt = opts.tilt || 0; // -1, 0, 1
    const parts = [];
    const col = opts.color || "#1d4ed8";
    const pt = (x, y, lab, dx = 0, dy = -8) =>
      `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.4" fill="${INK}"/>` +
      (lab ? `<text x="${(x + dx).toFixed(1)}" y="${(y + dy).toFixed(1)}" text-anchor="middle" font-size="10.5" font-weight="700" fill="${INK}">${lab}</text>` : "");

    if (kind === "point") {
      parts.push(pt(w / 2, h / 2 + 4, pts[0], 0, -10));
    } else if (kind === "line") {
      const y1 = h / 2 + tilt * 14, y2 = h / 2 - tilt * 14;
      const x1 = 16, x2 = w - 16;
      parts.push(`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col}" stroke-width="2.1"/>`);
      parts.push(arrowHead(x2, y2, x1 - 4, y1 + (y1 - y2) * 0.04, 7.5, col));
      parts.push(arrowHead(x1, y1, x2 + 4, y2 + (y2 - y1) * 0.04, 7.5, col));
      const ax = x1 + (x2 - x1) * 0.28, ay = y1 + (y2 - y1) * 0.28;
      const bx = x1 + (x2 - x1) * 0.72, by = y1 + (y2 - y1) * 0.72;
      parts.push(pt(ax, ay, pts[0], 0, -9));
      parts.push(pt(bx, by, pts[1], 0, -9));
    } else if (kind === "segment") {
      const y1 = h / 2 + tilt * 14, y2 = h / 2 - tilt * 14;
      const x1 = 26, x2 = w - 26;
      parts.push(`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col}" stroke-width="2.2"/>`);
      parts.push(pt(x1, y1, pts[0], 0, -9));
      parts.push(pt(x2, y2, pts[1], 0, -9));
    } else if (kind === "ray") {
      const rev = !!opts.reverse;
      const y1 = h / 2 + tilt * 13, y2 = h / 2 - tilt * 13;
      const xStart = rev ? w - 24 : 24;
      const xEnd = rev ? 16 : w - 16;
      const yStart = rev ? y2 : y1;
      const yEnd = rev ? y1 : y2;
      parts.push(`<line x1="${xStart}" y1="${yStart}" x2="${xEnd}" y2="${yEnd}" stroke="${col}" stroke-width="2.2"/>`);
      parts.push(arrowHead(xStart, yStart, xEnd + (rev ? -4 : 4), yEnd, 7.5, col));
      const mx = xStart + (xEnd - xStart) * 0.65, my = yStart + (yEnd - yStart) * 0.65;
      parts.push(pt(xStart, yStart, pts[0], 0, -9));
      parts.push(pt(mx, my, pts[1], 0, -9));
    } else if (kind === "angle") {
      const angType = opts.angType || "acute"; // acute, right, obtuse
      const vx = angType === "obtuse" ? 56 : 36, vy = h - 16;
      const x1 = w - 18, y1 = vy;
      const deg = angType === "right" ? 90 : angType === "obtuse" ? 130 : 48;
      const rad = deg * Math.PI / 180;
      const len = angType === "right" ? 44 : 50;
      const x2 = vx + len * Math.cos(rad), y2 = vy - len * Math.sin(rad);
      parts.push(`<line x1="${vx}" y1="${vy}" x2="${x1}" y2="${y1}" stroke="${col}" stroke-width="2.1"/>`);
      parts.push(arrowHead(vx, vy, x1 + 4, y1, 7, col));
      parts.push(`<line x1="${vx}" y1="${vy}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${col}" stroke-width="2.1"/>`);
      parts.push(arrowHead(vx, vy, x2 + 3 * Math.cos(rad), y2 - 3 * Math.sin(rad), 7, col));
      if (angType === "right") {
        parts.push(`<polyline points="${vx},${vy - 10} ${vx + 10},${vy - 10} ${vx + 10},${vy}" fill="none" stroke="${INK}" stroke-width="1.3"/>`);
      } else {
        const ar = 15;
        const ax = vx + ar * Math.cos(rad), ay = vy - ar * Math.sin(rad);
        parts.push(`<path d="M${vx + ar} ${vy} A${ar} ${ar} 0 0 0 ${ax.toFixed(1)} ${ay.toFixed(1)}" fill="none" stroke="#64748b" stroke-width="1.2"/>`);
      }
      parts.push(pt(vx + (x2 - vx) * 0.65, vy + (y2 - vy) * 0.65, pts[0], -10, -2));
      parts.push(pt(vx, vy, pts[1], -10, 10));
      parts.push(pt(vx + (x1 - vx) * 0.65, vy, pts[2], 0, 12));
    } else if (kind === "parallel") {
      const vert = !!opts.vertical;
      if (vert) {
        const xA = w / 2 - 18, xB = w / 2 + 18;
        parts.push(`<line x1="${xA}" y1="10" x2="${xA}" y2="${h - 10}" stroke="${col}" stroke-width="2"/>`);
        parts.push(arrowHead(xA, 20, xA, 6, 6.5, col), arrowHead(xA, h - 20, xA, h - 6, 6.5, col));
        parts.push(`<line x1="${xB}" y1="10" x2="${xB}" y2="${h - 10}" stroke="${col}" stroke-width="2"/>`);
        parts.push(arrowHead(xB, 20, xB, 6, 6.5, col), arrowHead(xB, h - 20, xB, h - 6, 6.5, col));
        if (pts.length >= 4) {
          parts.push(pt(xA, 24, pts[0], -11, 3), pt(xA, h - 22, pts[1], -11, 3));
          parts.push(pt(xB, 24, pts[2], 11, 3), pt(xB, h - 22, pts[3], 11, 3));
        }
      } else {
        const dy = tilt * 10;
        const yA1 = 22 + dy, yA2 = 22 - dy, yB1 = h - 20 + dy, yB2 = h - 20 - dy;
        parts.push(`<line x1="16" y1="${yA1}" x2="${w - 16}" y2="${yA2}" stroke="${col}" stroke-width="2"/>`);
        parts.push(arrowHead(w - 16, yA2, 12, yA1 + dy * 0.05, 6.5, col), arrowHead(16, yA1, w - 12, yA2 - dy * 0.05, 6.5, col));
        parts.push(`<line x1="16" y1="${yB1}" x2="${w - 16}" y2="${yB2}" stroke="${col}" stroke-width="2"/>`);
        parts.push(arrowHead(w - 16, yB2, 12, yB1 + dy * 0.05, 6.5, col), arrowHead(16, yB1, w - 12, yB2 - dy * 0.05, 6.5, col));
        if (pts.length >= 4) {
          parts.push(pt(40, yA1 + (yA2 - yA1) * 0.24, pts[0], 0, -8), pt(w - 40, yA1 + (yA2 - yA1) * 0.76, pts[1], 0, -8));
          parts.push(pt(40, yB1 + (yB2 - yB1) * 0.24, pts[2], 0, 13), pt(w - 40, yB1 + (yB2 - yB1) * 0.76, pts[3], 0, 13));
        }
      }
    } else if (kind === "perpendicular") {
      const cx = w / 2, cy = h / 2;
      parts.push(`<line x1="18" y1="${cy}" x2="${w - 18}" y2="${cy}" stroke="${col}" stroke-width="2"/>`);
      parts.push(arrowHead(w - 18, cy, 14, cy, 6.5, col), arrowHead(18, cy, w - 14, cy, 6.5, col));
      parts.push(`<line x1="${cx}" y1="10" x2="${cx}" y2="${h - 10}" stroke="${col}" stroke-width="2"/>`);
      parts.push(arrowHead(cx, h - 10, cx, 6, 6.5, col), arrowHead(cx, 10, cx, h - 6, 6.5, col));
      parts.push(`<polyline points="${cx},${cy - 9} ${cx + 9},${cy - 9} ${cx + 9},${cy}" fill="none" stroke="${INK}" stroke-width="1.3"/>`);
      if (pts.length >= 4) {
        parts.push(pt(34, cy, pts[0], 0, -8), pt(w - 34, cy, pts[1], 0, 13));
        parts.push(pt(cx, 20, pts[2], -11, 3), pt(cx, h - 18, pts[3], 11, 3));
      }
    } else if (kind === "intersecting") {
      const cx = w / 2, cy = h / 2;
      parts.push(`<line x1="20" y1="${h - 16}" x2="${w - 20}" y2="16" stroke="${col}" stroke-width="2"/>`);
      parts.push(arrowHead(w - 20, 16, 16, h - 14, 6.5, col), arrowHead(20, h - 16, w - 16, 14, 6.5, col));
      parts.push(`<line x1="20" y1="22" x2="${w - 20}" y2="${h - 22}" stroke="${col}" stroke-width="2"/>`);
      parts.push(arrowHead(w - 20, h - 22, 16, 20, 6.5, col), arrowHead(20, 22, w - 16, h - 20, 6.5, col));
      if (pts.length >= 4) {
        parts.push(pt(36, h - 22, pts[0], -10, 4), pt(w - 36, 22, pts[1], 10, 4));
        parts.push(pt(36, 26, pts[2], -10, -2), pt(w - 36, h - 26, pts[3], 10, 8));
      }
    }
    return `<span class="svgwrap"><svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" font-family="AH,Arial">${parts.join("")}</svg></span>`;
  }

  // ---- Crisp Labeled Quadrilateral SVG with Geometric Markings (4.MG.5) ----
  function quadSvg(kind, pts = ["A", "B", "C", "D"], opts = {}) {
    // pts order: top-left, top-right, bottom-right, bottom-left (clockwise)
    const w = opts.w || 142, h = opts.h || 88;
    let V;
    if (kind === "square") V = [[42, 16], [98, 16], [98, 72], [42, 72]];
    else if (kind === "square_tilted") V = [[71, 12], [107, 44], [71, 76], [35, 44]];
    else if (kind === "rectangle") V = [[26, 20], [116, 20], [116, 68], [26, 68]];
    else if (kind === "rectangle_tall") V = [[48, 12], [94, 12], [94, 76], [48, 76]];
    else if (kind === "rhombus") V = [[71, 13], [115, 44], [71, 75], [27, 44]];
    else if (kind === "rhombus_flat") V = [[44, 20], [112, 20], [96, 68], [28, 68]];
    else if (kind === "parallelogram") V = [[40, 20], [118, 20], [102, 68], [24, 68]];
    else if (kind === "trapezoid") V = [[46, 20], [96, 20], [118, 68], [24, 68]];
    else if (kind === "right_trapezoid") V = [[32, 18], [90, 18], [114, 68], [32, 68]];
    else V = [[36, 24], [106, 16], [116, 68], [26, 62]]; // general quad

    const baseKind = kind.replace("_tilted", "").replace("_tall", "").replace("_flat", "");
    const parts = [];
    const fill = opts.fill || "#eff6ff";
    parts.push(`<polygon points="${V.map(p => `${p[0]},${p[1]}`).join(" ")}" fill="${fill}" stroke="${INK}" stroke-width="1.8"/>`);

    // Helper: draw right-angle square at vertex i
    const drawRA = (i) => {
      const prev = V[(i + 3) % 4], curr = V[i], next = V[(i + 1) % 4];
      const u1x = prev[0] - curr[0], u1y = prev[1] - curr[1];
      const l1 = Math.hypot(u1x, u1y) || 1;
      const u2x = next[0] - curr[0], u2y = next[1] - curr[1];
      const l2 = Math.hypot(u2x, u2y) || 1;
      const s = 9;
      const a = [curr[0] + s * u1x / l1, curr[1] + s * u1y / l1];
      const b = [curr[0] + s * u2x / l2, curr[1] + s * u2y / l2];
      const c = [a[0] + s * u2x / l2, a[1] + s * u2y / l2];
      parts.push(`<polyline points="${a[0].toFixed(1)},${a[1].toFixed(1)} ${c[0].toFixed(1)},${c[1].toFixed(1)} ${b[0].toFixed(1)},${b[1].toFixed(1)}" fill="none" stroke="#1d4ed8" stroke-width="1.3"/>`);
    };

    // Helper: draw n tick marks on edge i -> (i+1)%4
    const drawTicks = (i, n, offset = 0) => {
      const p1 = V[i], p2 = V[(i + 1) % 4];
      const dx = p2[0] - p1[0], dy = p2[1] - p1[1];
      const len = Math.hypot(dx, dy) || 1;
      const ux = dx / len, uy = dy / len;
      const nx = -uy, ny = ux;
      const mx = (p1[0] + p2[0]) / 2 + ux * offset;
      const my = (p1[1] + p2[1]) / 2 + uy * offset;
      for (let k = 0; k < n; k++) {
        const sh = (k - (n - 1) / 2) * 4.2;
        const cx = mx + ux * sh, cy = my + uy * sh;
        parts.push(`<line x1="${(cx - nx * 4.5).toFixed(1)}" y1="${(cy - ny * 4.5).toFixed(1)}" x2="${(cx + nx * 4.5).toFixed(1)}" y2="${(cy + ny * 4.5).toFixed(1)}" stroke="#b3261e" stroke-width="1.5"/>`);
      }
    };

    // Helper: draw n parallel chevrons on edge i -> (i+1)%4
    const drawArrows = (i, n, offset = 0, reverseDir = false) => {
      const p1 = reverseDir ? V[(i + 1) % 4] : V[i];
      const p2 = reverseDir ? V[i] : V[(i + 1) % 4];
      const dx = p2[0] - p1[0], dy = p2[1] - p1[1];
      const len = Math.hypot(dx, dy) || 1;
      const ux = dx / len, uy = dy / len;
      const nx = -uy, ny = ux;
      const mx = (p1[0] + p2[0]) / 2 + ux * offset;
      const my = (p1[1] + p2[1]) / 2 + uy * offset;
      for (let k = 0; k < n; k++) {
        const sh = (k - (n - 1) / 2) * 5;
        const tx = mx + ux * sh, ty = my + uy * sh;
        const b1x = tx - ux * 5 + nx * 4.2, b1y = ty - uy * 5 + ny * 4.2;
        const b2x = tx - ux * 5 - nx * 4.2, b2y = ty - uy * 5 - ny * 4.2;
        parts.push(`<polyline points="${b1x.toFixed(1)},${b1y.toFixed(1)} ${tx.toFixed(1)},${ty.toFixed(1)} ${b2x.toFixed(1)},${b2y.toFixed(1)}" fill="none" stroke="#15803d" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>`);
      }
    };

    if (opts.marks !== false) {
      if (baseKind === "square") {
        [0, 1, 2, 3].forEach(i => { drawRA(i); drawTicks(i, 1, 0); });
        if (opts.showArrows) { drawArrows(0, 1, 10, false); drawArrows(2, 1, -10, true); }
      } else if (baseKind === "rectangle") {
        [0, 1, 2, 3].forEach(drawRA);
        drawTicks(0, 2, -8); drawTicks(2, 2, 8);
        drawTicks(1, 1, 0); drawTicks(3, 1, 0);
        if (opts.showArrows) { drawArrows(0, 1, 12, false); drawArrows(2, 1, -12, true); }
      } else if (baseKind === "rhombus") {
        [0, 1, 2, 3].forEach(i => drawTicks(i, 1, -6));
        drawArrows(0, 1, 7, false); drawArrows(2, 1, -7, true);
        drawArrows(1, 2, 7, false); drawArrows(3, 2, -7, true);
      } else if (baseKind === "parallelogram") {
        drawTicks(0, 2, -12); drawTicks(2, 2, 12);
        drawTicks(1, 1, -8); drawTicks(3, 1, 8);
        drawArrows(0, 1, 12, false); drawArrows(2, 1, -12, true);
        drawArrows(1, 2, 8, false); drawArrows(3, 2, -8, true);
      } else if (baseKind === "trapezoid") {
        drawArrows(0, 1, 0, false); drawArrows(2, 1, 0, true);
      } else if (baseKind === "right_trapezoid") {
        drawRA(0); drawRA(3);
        drawArrows(0, 1, 0, false); drawArrows(2, 1, 0, true);
      }
    }

    // Optional side length labels [top, right, bottom, left]
    if (opts.sideLabels) {
      const cx = (V[0][0] + V[1][0] + V[2][0] + V[3][0]) / 4;
      const cy = (V[0][1] + V[1][1] + V[2][1] + V[3][1]) / 4;
      opts.sideLabels.forEach((lab, i) => {
        if (!lab) return;
        const p1 = V[i], p2 = V[(i + 1) % 4];
        const mx = (p1[0] + p2[0]) / 2, my = (p1[1] + p2[1]) / 2;
        const ox = mx - cx, oy = my - cy, ol = Math.hypot(ox, oy) || 1;
        const lx = mx + (ox / ol) * 14, ly = my + (oy / ol) * 12 + 3;
        parts.push(`<text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1d4ed8">${lab}</text>`);
      });
    }

    // Optional vertex labels
    if (pts && pts.length === 4 && opts.showVerts !== false) {
      const cx = (V[0][0] + V[1][0] + V[2][0] + V[3][0]) / 4;
      const cy = (V[0][1] + V[1][1] + V[2][1] + V[3][1]) / 4;
      V.forEach((p, i) => {
        const ox = p[0] - cx, oy = p[1] - cy, ol = Math.hypot(ox, oy) || 1;
        const lx = p[0] + (ox / ol) * 12, ly = p[1] + (oy / ol) * 11 + 3.5;
        parts.push(`<circle cx="${p[0]}" cy="${p[1]}" r="2.6" fill="${INK}"/>`);
        parts.push(`<text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="middle" font-size="10" font-weight="700" fill="${INK}">${pts[i]}</text>`);
      });
    }

    return `<span class="svgwrap"><svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" font-family="AH,Arial">${parts.join("")}</svg></span>`;
  }

  const LETTER_SETS = [
    ["A","B","C","D","E"], ["E","F","G","H","J"], ["J","K","L","M","N"],
    ["M","N","P","Q","R"], ["P","Q","R","S","T"], ["R","S","T","U","V"],
    ["W","X","Y","Z","A"], ["C","D","E","F","G"], ["H","J","K","L","M"],
    ["B","C","D","F","G"], ["D","E","F","G","H"], ["K","L","M","N","P"],
    ["N","P","Q","R","S"], ["S","T","U","V","W"], ["F","G","H","J","K"]
  ];

  // ================================================================ 4.MG.1.a
  const UNIT_POOL_CUST = [
    { item: "length of a paperclip", opts: ["inches", "feet", "yards", "miles"], ans: 0, cat: "length" },
    { item: "length of a crayon", opts: ["inches", "feet", "yards", "miles"], ans: 0, cat: "length" },
    { item: "width of a notebook", opts: ["inches", "feet", "yards", "miles"], ans: 0, cat: "length" },
    { item: "length of a toothbrush", opts: ["inches", "feet", "yards", "miles"], ans: 0, cat: "length" },
    { item: "height of a classroom door", opts: ["inches", "feet", "miles", "ounces"], ans: 1, cat: "length" },
    { item: "height of a fourth grader", opts: ["inches", "feet", "miles", "yards"], ans: 1, cat: "length" },
    { item: "length of a school hallway", opts: ["inches", "yards", "miles", "ounces"], ans: 1, cat: "length" },
    { item: "length of a football field", opts: ["inches", "feet", "yards", "miles"], ans: 2, cat: "length" },
    { item: "distance between two cities", opts: ["inches", "feet", "yards", "miles"], ans: 3, cat: "length" },
    { item: "length of a highway trip", opts: ["inches", "feet", "yards", "miles"], ans: 3, cat: "length" },
    { item: "weight of a slice of bread", opts: ["ounces", "pounds", "cups", "inches"], ans: 0, cat: "weight" },
    { item: "weight of a strawberry", opts: ["ounces", "pounds", "gallons", "feet"], ans: 0, cat: "weight" },
    { item: "weight of a pencil", opts: ["ounces", "pounds", "quarts", "yards"], ans: 0, cat: "weight" },
    { item: "weight of a large dog", opts: ["ounces", "pounds", "pints", "inches"], ans: 1, cat: "weight" },
    { item: "weight of a backpack full of books", opts: ["ounces", "pounds", "cups", "feet"], ans: 1, cat: "weight" },
    { item: "weight of a bowling ball", opts: ["ounces", "pounds", "gallons", "yards"], ans: 1, cat: "weight" },
    { item: "milk in a small glass", opts: ["cups", "quarts", "gallons", "pounds"], ans: 0, cat: "volume" },
    { item: "juice in a cereal bowl", opts: ["cups", "gallons", "yards", "pounds"], ans: 0, cat: "volume" },
    { item: "cream in a small carton", opts: ["pints", "gallons", "miles", "pounds"], ans: 0, cat: "volume" },
    { item: "water in a large pitcher", opts: ["ounces", "quarts", "miles", "inches"], ans: 1, cat: "volume" },
    { item: "water in a full bathtub", opts: ["cups", "pints", "quarts", "gallons"], ans: 3, cat: "volume" },
    { item: "gasoline in a car's tank", opts: ["cups", "pints", "quarts", "gallons"], ans: 3, cat: "volume" },
    { item: "water in a fish aquarium", opts: ["cups", "pints", "gallons", "ounces"], ans: 2, cat: "volume" },
    { item: "soup in a single mug", opts: ["cups", "quarts", "gallons", "pounds"], ans: 0, cat: "volume" }
  ];

  const UNIT_POOL_METRIC = [
    { item: "thickness of a dime", opts: ["millimeters", "centimeters", "meters", "kilograms"], ans: 0, cat: "length" },
    { item: "length of an ant", opts: ["millimeters", "centimeters", "meters", "liters"], ans: 0, cat: "length" },
    { item: "width of a fingernail", opts: ["millimeters", "centimeters", "meters", "grams"], ans: 0, cat: "length" },
    { item: "length of a marker", opts: ["millimeters", "centimeters", "meters", "liters"], ans: 1, cat: "length" },
    { item: "width of a chapter book", opts: ["millimeters", "centimeters", "meters", "kilograms"], ans: 1, cat: "length" },
    { item: "length of a pencil box", opts: ["millimeters", "centimeters", "meters", "milliliters"], ans: 1, cat: "length" },
    { item: "length of a school bus", opts: ["millimeters", "centimeters", "meters", "grams"], ans: 2, cat: "length" },
    { item: "height of a flagpole", opts: ["millimeters", "centimeters", "meters", "liters"], ans: 2, cat: "length" },
    { item: "width of a soccer field", opts: ["millimeters", "centimeters", "meters", "kilograms"], ans: 2, cat: "length" },
    { item: "mass of a paperclip", opts: ["grams", "kilograms", "milliliters", "meters"], ans: 0, cat: "mass" },
    { item: "mass of a grape", opts: ["grams", "kilograms", "liters", "centimeters"], ans: 0, cat: "mass" },
    { item: "mass of a nickel", opts: ["grams", "kilograms", "milliliters", "meters"], ans: 0, cat: "mass" },
    { item: "mass of a bicycle", opts: ["grams", "kilograms", "liters", "centimeters"], ans: 1, cat: "mass" },
    { item: "mass of a watermelon", opts: ["grams", "kilograms", "milliliters", "meters"], ans: 1, cat: "mass" },
    { item: "mass of a desk", opts: ["grams", "kilograms", "liters", "millimeters"], ans: 1, cat: "mass" },
    { item: "medicine in a spoon", opts: ["milliliters", "liters", "grams", "centimeters"], ans: 0, cat: "volume" },
    { item: "juice in a small juice box", opts: ["milliliters", "liters", "kilograms", "meters"], ans: 0, cat: "volume" },
    { item: "drops in an eyedropper", opts: ["milliliters", "liters", "grams", "millimeters"], ans: 0, cat: "volume" },
    { item: "water in a large mop bucket", opts: ["milliliters", "liters", "grams", "centimeters"], ans: 1, cat: "volume" },
    { item: "soda in a big family bottle", opts: ["milliliters", "liters", "kilograms", "meters"], ans: 1, cat: "volume" },
    { item: "water in a kitchen sink", opts: ["milliliters", "liters", "grams", "millimeters"], ans: 1, cat: "volume" }
  ];

  register({
    code: "4.MG.1.a",
    strand: "MG",
    title: "Choosing Measurement Units",
    levels: ["U.S. Customary Units", "Metric Units", "Customary & Metric Mastery"],
    build(ctx) {
      const p1 = ctx.fresh(UNIT_POOL_CUST, 6, x => "c_" + x.item);
      p1.forEach((it, i) => ctx.rec(1, i + 1, `Best U.S. Customary unit for: ${it.item}`, it.opts[it.ans]));
      const s1 = sheet(G, ctx, 1, "Choosing U.S. Customary Units", "Length, Weight, and Liquid Volume",
        "Circle the best U.S. Customary unit to measure each object.",
        k => grid(p1.map((it, i) => qcell(i + 1, `Best unit for the <b>${it.item}</b>:`, choice(k, it.opts, it.ans))), 2),
        `Length of a pencil → <b>inches</b> &nbsp;|&nbsp; Weight of a dog → <b>pounds</b> &nbsp;|&nbsp; Water in a tub → <b>gallons</b>`
      );

      const p2 = ctx.fresh(UNIT_POOL_METRIC, 6, x => "m_" + x.item);
      p2.forEach((it, i) => ctx.rec(2, i + 1, `Best metric unit for: ${it.item}`, it.opts[it.ans]));
      const s2 = sheet(G, ctx, 2, "Choosing Metric Units", "Length, Mass, and Liquid Volume",
        "Circle the best metric unit to measure each object.",
        k => grid(p2.map((it, i) => qcell(i + 1, `Best metric unit for the <b>${it.item}</b>:`, choice(k, it.opts, it.ans))), 2),
        `Width of a coin → <b>millimeters</b> &nbsp;|&nbsp; Mass of a grape → <b>grams</b> &nbsp;|&nbsp; Bucket of water → <b>liters</b>`
      );

      const L3_POOL = [
        { q: "Which unit measures <b>liquid volume</b>?", opts: ["grams", "milliliters", "meters", "ounces (length)"], ans: 1, why: "mL measures liquid" },
        { q: "Which unit measures <b>mass</b> in the metric system?", opts: ["liters", "centimeters", "kilograms", "quarts"], ans: 2, why: "kg measures mass" },
        { q: "Which U.S. Customary unit is <b>closest to 1 meter</b>?", opts: ["1 inch", "1 foot", "1 yard", "1 mile"], ans: 2, why: "1 yd ≈ 0.91 m" },
        { q: "Which U.S. Customary unit is <b>closest to 1 liter</b>?", opts: ["1 cup", "1 pint", "1 quart", "1 gallon"], ans: 2, why: "1 qt ≈ 0.95 L" },
        { q: "Which metric unit is best for a <b>student's desk height</b>?", opts: ["millimeters", "centimeters", "kilograms", "liters"], ans: 1, why: "about 75 cm" },
        { q: "Which unit is <b>smallest</b> for measuring length?", opts: ["1 centimeter", "1 millimeter", "1 inch", "1 foot"], ans: 1, why: "1 mm is smallest" },
        { q: "Which unit is <b>largest</b> for measuring liquid volume?", opts: ["1 cup", "1 pint", "1 quart", "1 gallon"], ans: 3, why: "1 gal = 16 cups" },
        { q: "Which pair measures the <b>same attribute</b> (weight/mass)?", opts: ["ounces & grams", "pints & meters", "inches & liters", "yards & kilograms"], ans: 0, why: "both measure weight/mass" },
        { q: "Which pair measures <b>liquid volume</b>?", opts: ["feet & meters", "quarts & liters", "pounds & grams", "miles & centimeters"], ans: 1, why: "both measure liquid volume" },
        { q: "A teacher wants the length of a hallway in metric units. Best choice?", opts: ["millimeters", "centimeters", "meters", "grams"], ans: 2, why: "hallways are many meters" },
        { q: "A recipe asks for a small splash of vanilla. Best metric unit?", opts: ["milliliters", "liters", "kilograms", "meters"], ans: 0, why: "small amount of liquid" },
        { q: "A baker weighs a heavy sack of flour in Customary units. Best choice?", opts: ["ounces", "pounds", "cups", "inches"], ans: 1, why: "heavy sack → pounds" }
      ];
      const p3 = ctx.fresh(L3_POOL, 6, x => "l3_" + x.q);
      p3.forEach((it, i) => ctx.rec(3, i + 1, it.q.replace(/<[^>]+>/g, ""), it.opts[it.ans], it.why));
      const s3 = sheet(G, ctx, 3, "Comparing & Selecting Units", "U.S. Customary and Metric Systems",
        "Read each question carefully and choose the best measurement unit or comparison.",
        k => grid(p3.map((it, i) => qcell(i + 1, it.q, choice(k, it.opts, it.ans))), 2),
        `Benchmarks: <b>1 yard ≈ 1 meter</b> &nbsp;|&nbsp; <b>1 quart ≈ 1 liter</b> &nbsp;|&nbsp; <b>1 inch ≈ 2.5 cm</b>`
      );
      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // ================================================================ 4.MG.1.b
  const RULER_OBJS = ["crayon", "ribbon", "chalk", "pencil", "marker", "twig", "straw", "ribbon", "clip", "stick", "bar", "brush"];

  register({
    code: "4.MG.1.b",
    strand: "MG",
    title: "Estimating & Measuring Length, Weight, and Volume",
    levels: ["Nearest 1/4 Inch & cm", "Nearest 1/8 Inch & mm", "Rulers, Scales & Measuring Cups"],
    build(ctx) {
      // L1: 4 items to nearest 1/4 in, 2 items to nearest cm
      const l1In = ctx.gen(4, (rng, idx) => {
        const w = rng.int(1, 4), q = rng.int(1, 3);
        const obj = rng.pick(RULER_OBJS);
        return { id: `l1in_${w}_${q}_${idx}`, max: 5, subdiv: 4, len: w + q / 4, w, n: q, d: 4, unit: "in", obj };
      });
      const l1Cm = ctx.gen(2, (rng, idx) => {
        const cm = rng.int(3, 11);
        const obj = rng.pick(RULER_OBJS);
        return { id: `l1cm_${cm}_${idx}`, max: 12, subdiv: 2, len: cm, w: cm, n: 0, d: 1, unit: "cm", obj };
      });
      const l1 = [...l1In, ...l1Cm];
      l1.forEach((it, i) => {
        const ans = it.unit === "in" ? `${mixedStr(it.w, it.n, it.d)} in` : `${it.w} cm`;
        ctx.rec(1, i + 1, `Measure ${it.obj} (${it.unit})`, ans);
      });
      const s1 = sheet(G, ctx, 1, "Measuring Length", "Nearest 1/4 Inch and Nearest Centimeter",
        "Read each ruler carefully. Write the length of each object as a whole or mixed number.",
        k => grid(l1.map((it, i) => {
          const disp = it.unit === "in" ? mixedHtml(it.w, it.n, it.d) : String(it.w);
          const ans = it.unit === "in" ? `${mixedStr(it.w, it.n, it.d)}||${it.w} ${it.n}/${it.d}` : String(it.w);
          return qcell(i + 1, `Length of the ${it.obj}:`,
            `${rulerSvg({ max: it.max, subdiv: it.subdiv, objLen: it.len, unit: it.unit, w: 238, objLabel: it.obj })}` +
            `<div class="qrow">Length = ${inp(k, ans, { disp, w: "78px" })} ${it.unit}</div>`, true);
        }), 2),
        `Count the whole inches, then count the fourths: <b>2 ${frac(3, 4)} in</b>.`
      );

      // L2: 4 items to nearest 1/8 inch + 2 items to nearest mm
      const l2In = ctx.gen(4, (rng, idx) => {
        const w = rng.int(0, 3);
        const e = rng.pick([1, 2, 3, 5, 6, 7]); // emphasize eighths & reduced fourths
        if (w === 0 && e < 3) return null;
        const obj = rng.pick(RULER_OBJS);
        return { id: `l2e_${w}_${e}_${idx}`, max: 4, subdiv: 8, len: w + e / 8, w, n: e, d: 8, unit: "in", obj };
      });
      const l2Mm = ctx.gen(2, (rng, idx) => {
        const mm = rng.int(22, 68);
        const obj = rng.pick(RULER_OBJS);
        return { id: `l2mm_${mm}_${idx}`, max: 8, subdiv: 10, len: mm / 10, mm, unit: "mm", obj };
      });
      const l2 = [...l2In, ...l2Mm];
      l2.forEach((it, i) => {
        const ans = it.unit === "in" ? `${mixedStr(it.w, it.n, it.d)} in` : `${it.mm} mm`;
        ctx.rec(2, i + 1, `Measure ${it.obj} to nearest ${it.unit === "in" ? "1/8 in" : "mm"}`, ans);
      });
      const s2 = sheet(G, ctx, 2, "Precision Length Measurement", "Nearest 1/8 Inch and Nearest Millimeter",
        "Read each ruler to the nearest 1/8 inch (simplify if needed) or nearest millimeter (1 cm = 10 mm).",
        k => grid(l2.map((it, i) => {
          if (it.unit === "in") {
            const disp = mixedHtml(it.w, it.n, it.d);
            const ans = `${mixedStr(it.w, it.n, it.d)}||${it.w ? it.w + " " : ""}${it.n}/8`;
            return qcell(i + 1, `Measure to nearest ${frac(1, 8)} in:`,
              `${rulerSvg({ max: it.max, subdiv: 8, objLen: it.len, unit: "in", w: 238, objLabel: it.obj })}` +
              `<div class="qrow">Length = ${inp(k, ans, { disp, w: "78px" })} in</div>`, true);
          }
          return qcell(i + 1, `Measure in <b>millimeters</b> (cm ruler):`,
            `${rulerSvg({ max: it.max, subdiv: 10, objLen: it.len, unit: "cm", w: 238, objLabel: it.obj })}` +
            `<div class="qrow">Length = ${inp(k, String(it.mm), { w: "64px" })} mm</div>`, true);
        }), 2),
        `Each inch is split into 8 equal parts (${frac(1, 8)} in). Each cm is 10 mm, so 3.4 cm = <b>34 mm</b>.`
      );

      // L3: 2 scales (oz / g), 2 beakers (mL / cups), 2 rulers (1/8 in)
      const sc1 = ctx.gen(1, rng => {
        const v = rng.pick([4, 6, 8, 10, 12, 14]);
        return { id: `sc_oz_${v}`, val: v, max: 16, step: 2, unit: "oz", label: rng.pick(["apple", "pear", "book", "bag"]) };
      })[0];
      const sc2 = ctx.gen(1, rng => {
        const v = rng.pick([200, 300, 400, 500, 600, 700, 800, 900]);
        return { id: `sc_g_${v}`, val: v, max: 1000, step: 100, unit: "g", label: rng.pick(["flour", "rice", "rock", "clay"]) };
      })[0];
      const bk1 = ctx.gen(1, rng => {
        const v = rng.pick([150, 200, 250, 300, 350, 400, 450]);
        return { id: `bk_ml_${v}`, val: v, max: 500, step: 100, minorStep: 50, unit: "mL" };
      })[0];
      const bk2 = ctx.gen(1, rng => {
        const v = rng.pick([2, 3, 4, 5, 6, 7]);
        return { id: `bk_c_${v}`, val: v, max: 8, step: 2, minorStep: 1, unit: "cups" };
      })[0];
      const rl3 = ctx.gen(2, (rng, idx) => {
        const w = rng.int(1, 3), e = rng.pick([1, 3, 5, 7]);
        return { id: `rl3_${w}_${e}_${idx}`, max: 4, subdiv: 8, len: w + e / 8, w, n: e, d: 8, obj: rng.pick(RULER_OBJS) };
      });
      ctx.rec(3, 1, `Read scale (${sc1.label}, oz)`, `${sc1.val} oz`);
      ctx.rec(3, 2, `Read scale (${sc2.label}, g)`, `${sc2.val} g`);
      ctx.rec(3, 3, `Read beaker (mL)`, `${bk1.val} mL`);
      ctx.rec(3, 4, `Read measuring cup (cups)`, `${bk2.val} cups`);
      rl3.forEach((it, idx) => ctx.rec(3, 5 + idx, `Measure ${it.obj} to nearest 1/8 in`, `${mixedStr(it.w, it.n, 8)} in`));

      const s3 = sheet(G, ctx, 3, "Measuring Weight, Mass, Volume & Length", "Reading Scales, Beakers, and Rulers",
        "Read each measuring tool carefully and write the measurement with its unit.",
        k => grid([
          qcell(1, `Weight of the ${sc1.label}:`, `${scaleSvg(sc1)}<div class="qrow">Weight = ${inp(k, String(sc1.val), { w: "58px" })} ${sc1.unit}</div>`, true),
          qcell(2, `Mass of the ${sc2.label}:`, `${scaleSvg(sc2)}<div class="qrow">Mass = ${inp(k, String(sc2.val), { w: "64px" })} ${sc2.unit}</div>`, true),
          qcell(3, `Liquid volume in beaker:`, `${beakerSvg(bk1)}<div class="qrow">Volume = ${inp(k, String(bk1.val), { w: "64px" })} mL</div>`, true),
          qcell(4, `Liquid volume in pitcher:`, `${beakerSvg(bk2)}<div class="qrow">Volume = ${inp(k, String(bk2.val), { w: "58px" })} cups</div>`, true),
          ...rl3.map((it, idx) => qcell(5 + idx, `Length to nearest ${frac(1, 8)} in:`,
            `${rulerSvg({ max: 4, subdiv: 8, objLen: it.len, unit: "in", w: 238, objLabel: it.obj })}` +
            `<div class="qrow">Length = ${inp(k, `${mixedStr(it.w, it.n, 8)}||${it.w} ${it.n}/8`, { disp: mixedHtml(it.w, it.n, 8), w: "74px" })} in</div>`, true))
        ], 2),
        `Check the scale interval first! On a 500 mL beaker marked every 100 mL, the halfway tick is <b>50 mL</b>.`
      );
      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // ================================================================ 4.MG.1.c
  register({
    code: "4.MG.1.c",
    strand: "MG",
    title: "Comparing Estimates with Actual Measurements",
    levels: ["Estimate vs. Actual on Tools", "Which Estimate Is Closer?", "Evaluating Real-World Estimates"],
    build(ctx) {
      // L1: 4 items — read actual from ruler/beaker/scale, compare with student's estimate
      const l1 = ctx.gen(4, (rng, idx) => {
        const name = rng.pick(NAMES);
        if (idx < 2) {
          const actual = rng.int(3, 10);
          const diff = rng.pick([-3, -2, -1, 1, 2, 3]);
          const est = Math.max(1, actual + diff);
          const obj = rng.pick(RULER_OBJS);
          const rel = est > actual ? 0 : est < actual ? 1 : 2; // Overestimate, Underestimate, Exact
          return { id: `c1r_${actual}_${est}_${idx}`, kind: "ruler", name, obj, actual, est, diff: Math.abs(est - actual), rel, unit: "cm" };
        }
        const actual = rng.pick([150, 200, 250, 300, 350, 400]);
        const diff = rng.pick([-100, -50, 50, 100]);
        const est = Math.max(50, actual + diff);
        const rel = est > actual ? 0 : 1;
        return { id: `c1b_${actual}_${est}_${idx}`, kind: "beaker", name, actual, est, diff: Math.abs(est - actual), rel, unit: "mL" };
      });
      const relLabels = ["Overestimate (too high)", "Underestimate (too low)"];
      l1.forEach((it, i) => ctx.rec(1, i + 1, `${it.name} estimated ${it.est} ${it.unit}; actual = ${it.actual} ${it.unit}`, `Actual ${it.actual} ${it.unit}, ${relLabels[it.rel]}, off by ${it.diff} ${it.unit}`));
      const s1 = sheet(G, ctx, 1, "Comparing Estimates to Actual Measures", "Reading Tools & Checking Estimates",
        "Find the actual measurement, choose whether the estimate was too high or too low, and find the difference.",
        k => grid(l1.map((it, i) => {
          const viz = it.kind === "ruler"
            ? rulerSvg({ max: 12, subdiv: 2, objLen: it.actual, unit: "cm", w: 236, objLabel: it.obj })
            : beakerSvg({ val: it.actual, max: 500, step: 100, minorStep: 50, unit: "mL" });
          return qcell(i + 1, `${it.name} estimated <b>${it.est} ${it.unit}</b>.`,
            `${viz}<div class="qrow">Actual: ${inp(k, String(it.actual), { w: "54px" })} ${it.unit} &nbsp; Off by: ${inp(k, String(it.diff), { w: "50px" })} ${it.unit}</div>` +
            choice(k, relLabels, it.rel), true);
        }), 2),
        `Estimate <b>8 cm</b>, Actual <b>6 cm</b> → <b>Overestimate</b>, off by 8 − 6 = <b>2 cm</b>.`
      );

      // L2: Two students estimate — who is closer and by how much?
      const l2 = ctx.gen(4, (rng, idx) => {
        const [n1, n2] = pickNames(rng, 2);
        const specs = [
          { what: "length of a desk", unit: "in", act: rng.int(24, 42), d1: rng.int(2, 6), d2: rng.int(3, 9) },
          { what: "mass of a science kit", unit: "g", act: rng.int(35, 85) * 10, d1: rng.int(2, 7) * 10, d2: rng.int(3, 9) * 10 },
          { what: "water in a cooler", unit: "L", act: rng.int(12, 30), d1: rng.int(1, 5), d2: rng.int(2, 7) },
          { what: "weight of a pumpkin", unit: "oz", act: rng.int(40, 96), d1: rng.int(3, 10), d2: rng.int(4, 14) }
        ];
        const sp = specs[idx % specs.length];
        if (sp.d1 === sp.d2) return null;
        const e1 = sp.act + (rng.int(0, 1) ? sp.d1 : -sp.d1);
        const e2 = sp.act + (rng.int(0, 1) ? sp.d2 : -sp.d2);
        if (e1 <= 0 || e2 <= 0 || e1 === e2) return null;
        const closerIdx = sp.d1 < sp.d2 ? 0 : 1;
        const closerDiff = Math.min(sp.d1, sp.d2);
        return { id: `c2_${idx}_${sp.act}_${e1}_${e2}`, n1, n2, ...sp, e1, e2, closerIdx, closerName: closerIdx === 0 ? n1 : n2, closerDiff };
      });
      l2.forEach((it, i) => ctx.rec(2, i + 1, `${it.what}: actual ${it.act} ${it.unit}; ${it.n1} (${it.e1}) vs ${it.n2} (${it.e2})`, `${it.closerName}, within ${it.closerDiff} ${it.unit}`));
      const s2 = sheet(G, ctx, 2, "Which Estimate Is Closer?", "Comparing Two Estimates to an Actual Measure",
        "Compare both students' estimates to the actual measurement. Choose who was closer and find how close they were.",
        k => vlist(l2.map((it, i) =>
          `<div class="qhead"><span class="qn">${i + 1})</span><span>The actual <b>${it.what}</b> is <b>${it.act} ${it.unit}</b>. ${it.n1} estimated <b>${it.e1} ${it.unit}</b>, and ${it.n2} estimated <b>${it.e2} ${it.unit}</b>.</span></div>` +
          `<div class="qrow">Closer estimate: ${choice(k, [it.n1, it.n2], it.closerIdx)} &nbsp;|&nbsp; How far from actual? ${inp(k, String(it.closerDiff), { w: "58px" })} ${it.unit}</div>`
        )),
        `Actual = 30 in. Mia guessed 27 in (3 away). Leo guessed 35 in (5 away). <b>Mia</b> is closer by <b>3 in</b>.`
      );

      // L3: Fractional / multi-measure estimate vs actual + cmp
      const l3 = ctx.gen(4, (rng, idx) => {
        const name = rng.pick(NAMES);
        if (idx < 2) {
          const w = rng.int(2, 5), e = rng.pick([1, 3, 5, 7]);
          const actE = w * 8 + e;
          const estW = rng.int(Math.max(1, w - 1), w + 1);
          const estE = estW * 8;
          const diffE = Math.abs(actE - estE);
          const cmpSym = estE > actE ? ">" : estE < actE ? "<" : "=";
          return {
            id: `c3f_${actE}_${estW}_${idx}`,
            kind: "frac", name, w, e, estW, diffE, cmpSym,
            obj: rng.pick(["ribbon", "bookmark", "pencil", "chalk"])
          };
        }
        const act = rng.int(40, 120);
        const est = act + rng.pick([-15, -12, -8, 8, 12, 15]);
        const unit = idx === 2 ? "g" : "mL";
        const item = idx === 2 ? "rock" : "beaker of water";
        const cmpSym = est > act ? ">" : "<";
        return { id: `c3w_${act}_${est}_${idx}`, kind: "whole", name, item, act, est, diff: Math.abs(act - est), unit, cmpSym };
      });
      l3.forEach((it, i) => {
        if (it.kind === "frac") {
          const dStr = mixedStr(Math.floor(it.diffE / 8), it.diffE % 8, 8);
          ctx.rec(3, i + 1, `${it.name} estimated ${it.estW} in vs actual ${it.w} ${it.e}/8 in`, `Estimate ${it.cmpSym} Actual; difference = ${dStr} in`);
        } else {
          ctx.rec(3, i + 1, `${it.name} estimated ${it.est} ${it.unit} vs actual ${it.act} ${it.unit}`, `Estimate ${it.cmpSym} Actual; difference = ${it.diff} ${it.unit}`);
        }
      });
      const s3 = sheet(G, ctx, 3, "Analyzing Measurement Estimates", "Fractional & Multi-Unit Comparisons",
        "Compare each estimate to the actual measurement using &lt;, =, or &gt;, then calculate the exact difference.",
        k => vlist(l3.map((it, i) => {
          if (it.kind === "frac") {
            const dw = Math.floor(it.diffE / 8), dn = it.diffE % 8;
            const dStr = mixedStr(dw, dn, 8), dHtml = mixedHtml(dw, dn, 8);
            return `<div class="qhead"><span class="qn">${i + 1})</span><span>${it.name} estimated a ${it.obj} was <b>${it.estW} in</b> long. Its actual length is <b>${mixedHtml(it.w, it.e, 8)} in</b>.</span></div>` +
              `<div class="qrow">Estimate (${it.estW} in) ${cmp(k, it.cmpSym)} Actual (${mixedHtml(it.w, it.e, 8)} in) &nbsp;|&nbsp; Difference = ${inp(k, `${dStr}||${dw ? dw + " " : ""}${dn}/8`, { disp: dHtml, w: "74px" })} in</div>`;
          }
          return `<div class="qhead"><span class="qn">${i + 1})</span><span>${it.name} estimated the ${it.item} at <b>${it.est} ${it.unit}</b>. The actual measure is <b>${it.act} ${it.unit}</b>.</span></div>` +
            `<div class="qrow">Estimate (${it.est} ${it.unit}) ${cmp(k, it.cmpSym)} Actual (${it.act} ${it.unit}) &nbsp;|&nbsp; Difference = ${inp(k, String(it.diff), { w: "62px" })} ${it.unit}</div>`;
        })),
        `Estimate <b>4 in</b> vs Actual <b>3 ${frac(5, 8)} in</b> → 4 &gt; 3 ${frac(5, 8)}; Difference = <b>${frac(3, 8)} in</b>.`
      );
      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // ================================================================ 4.MG.1.d
  const CONV_RULES = [
    { from: "ft", to: "in", factor: 12, min: 2, max: 12 },
    { from: "yd", to: "ft", factor: 3, min: 2, max: 15 },
    { from: "yd", to: "in", factor: 36, min: 2, max: 6 },
    { from: "lb", to: "oz", factor: 16, min: 2, max: 9 },
    { from: "pt", to: "c", factor: 2, min: 3, max: 16 },
    { from: "qt", to: "pt", factor: 2, min: 3, max: 14 },
    { from: "qt", to: "c", factor: 4, min: 2, max: 12 },
    { from: "gal", to: "qt", factor: 4, min: 2, max: 12 },
    { from: "gal", to: "pt", factor: 8, min: 2, max: 9 },
    { from: "gal", to: "c", factor: 16, min: 2, max: 6 }
  ];

  register({
    code: "4.MG.1.d",
    strand: "MG",
    title: "Converting U.S. Customary Units",
    levels: ["Larger to Smaller Units", "Two-Way Conversions & Comparisons", "Mixed Units & Word Problems"],
    build(ctx) {
      // L1: Larger → smaller
      const l1 = ctx.gen(6, (rng, idx) => {
        const rule = CONV_RULES[(idx * 2 + rng.int(0, 1)) % CONV_RULES.length];
        const v = rng.int(rule.min, rule.max);
        return { id: `cv1_${rule.from}_${rule.to}_${v}`, ...rule, v, ans: v * rule.factor };
      });
      l1.forEach((it, i) => ctx.rec(1, i + 1, `${it.v} ${it.from} = ___ ${it.to}`, `${it.ans} ${it.to}`, `${it.v} × ${it.factor}`));
      const s1 = sheet(G, ctx, 1, "U.S. Customary Conversions", "Converting Larger Units to Smaller Units",
        "Convert each U.S. Customary measurement to the smaller unit.",
        k => grid(l1.map((it, i) => qcell(i + 1, `Convert <b>${it.from}</b> to <b>${it.to}</b>:`,
          `<div class="big-eq">${it.v} ${it.from} = ${inp(k, String(it.ans), { w: "68px" })} ${it.to}</div>`, true)), 2),
        `1 ft = 12 in &nbsp;|&nbsp; 1 yd = 3 ft = 36 in &nbsp;|&nbsp; 1 lb = 16 oz &nbsp;|&nbsp; 1 gal = 4 qt = 8 pt = 16 c`
      );

      // L2: 4 smaller→larger exact conversions + 2 comparisons (<,=,>)
      const l2Conv = ctx.gen(4, (rng, idx) => {
        const rule = rng.pick(CONV_RULES);
        const big = rng.int(rule.min, Math.min(rule.max, 10));
        const small = big * rule.factor;
        return { id: `cv2_${rule.from}_${rule.to}_${big}`, ...rule, small, big };
      });
      const l2Cmp = ctx.gen(2, (rng, idx) => {
        const rule = rng.pick(CONV_RULES);
        const big = rng.int(rule.min, Math.min(rule.max, 8));
        const exact = big * rule.factor;
        const delta = rng.pick([-rule.factor, -2, 0, 2, rule.factor]);
        const other = Math.max(1, exact + delta);
        const sym = exact < other ? "<" : exact > other ? ">" : "=";
        return { id: `cv2c_${rule.from}_${rule.to}_${big}_${other}`, ...rule, big, other, sym };
      });
      l2Conv.forEach((it, i) => ctx.rec(2, i + 1, `${it.small} ${it.to} = ___ ${it.from}`, `${it.big} ${it.from}`, `${it.small} ÷ ${it.factor}`));
      l2Cmp.forEach((it, i) => ctx.rec(2, 5 + i, `Compare ${it.big} ${it.from} ___ ${it.other} ${it.to}`, it.sym));

      const s2 = sheet(G, ctx, 2, "Two-Way Conversions & Comparisons", "Inches/Feet/Yards, Ounces/Pounds, Cups/Pints/Quarts/Gallons",
        "Convert each measurement to the larger unit, then compare measurements using &lt;, =, or &gt;.",
        k => grid([
          ...l2Conv.map((it, i) => qcell(i + 1, `Convert <b>${it.to}</b> to <b>${it.from}</b>:`,
            `<div class="big-eq">${it.small} ${it.to} = ${inp(k, String(it.big), { w: "64px" })} ${it.from}</div>`, true)),
          ...l2Cmp.map((it, i) => qcell(5 + i, `Compare the measurements:`,
            `<div class="qrow" style="font-size:14pt;font-weight:700">${it.big} ${it.from} ${cmp(k, it.sym)} ${it.other} ${it.to}</div>`, true))
        ], 2),
        `Smaller → Larger: divide! <b>48 oz ÷ 16 = 3 lb</b> &nbsp;|&nbsp; Compare: 3 qt = 12 c, so 3 qt <b>&gt;</b> 10 c.`
      );

      // L3: 2 mixed-unit conversions + 2 word problems
      const l3Mix = ctx.gen(2, (rng, idx) => {
        const specs = [
          { from: "ft", to: "in", f: 12, a: rng.int(2, 7), b: rng.int(2, 11) },
          { from: "lb", to: "oz", f: 16, a: rng.int(2, 6), b: rng.int(2, 14) },
          { from: "gal", to: "qt", f: 4, a: rng.int(2, 8), b: rng.int(1, 3) },
          { from: "yd", to: "ft", f: 3, a: rng.int(3, 10), b: rng.int(1, 2) }
        ];
        const sp = specs[(idx + rng.int(0, 1) * 2) % specs.length];
        return { id: `cv3m_${sp.from}_${sp.a}_${sp.b}`, ...sp, ans: sp.a * sp.f + sp.b };
      });
      const l3Word = ctx.gen(2, (rng, idx) => {
        const name = rng.pick(NAMES);
        if (idx === 0) {
          const gal = rng.int(2, 5), cupsPer = rng.pick([1, 2]);
          const totalCups = gal * 16;
          const servings = totalCups / cupsPer;
          return {
            id: `cv3w1_${gal}_${cupsPer}`,
            q: `${name} makes <b>${gal} gallons</b> of lemonade for a class picnic. Each cup holds <b>${cupsPer} ${cupsPer === 1 ? "cup" : "cups"}</b>. How many full servings can ${name} pour?`,
            ans: String(servings), unit: "servings", note: `${gal} gal = ${totalCups} c`
          };
        }
        const yds = rng.int(3, 8), extraFt = rng.int(1, 2), needIn = rng.int(6, 11);
        const totalFt = yds * 3 + extraFt;
        return {
          id: `cv3w2_${yds}_${extraFt}`,
          q: `${name} has a banner that is <b>${yds} yards ${extraFt} ${extraFt === 1 ? "foot" : "feet"}</b> long. How many <b>feet</b> long is the banner in all? (Bonus: how many <b>inches</b> is 1 foot of the banner? 12 in)`,
          qClean: `${name} has a ribbon that is <b>${yds} yards ${extraFt} ${extraFt === 1 ? "foot" : "feet"}</b> long. What is the total length of the ribbon in <b>feet</b>?`,
          ans: String(totalFt), unit: "ft", note: `${yds}×3 + ${extraFt}`
        };
      });
      l3Mix.forEach((it, i) => ctx.rec(3, i + 1, `${it.a} ${it.from} ${it.b} ${it.to} = ___ ${it.to}`, `${it.ans} ${it.to}`));
      l3Word.forEach((it, i) => ctx.rec(3, 3 + i, (it.qClean || it.q).replace(/<[^>]+>/g, ""), `${it.ans} ${it.unit}`, it.note));

      const s3 = sheet(G, ctx, 3, "Mixed-Unit Conversions & Word Problems", "Applying U.S. Customary Equivalences",
        "Convert mixed-unit measurements and solve each real-world conversion problem.",
        k => vlist([
          ...l3Mix.map((it, i) =>
            `<div class="qhead"><span class="qn">${i + 1})</span><span>Convert the mixed measurement to <b>${it.to}</b>:</span></div>` +
            `<div class="qrow" style="font-size:14pt;font-weight:700">${it.a} ${it.from} ${it.b} ${it.to} = ${inp(k, String(it.ans), { w: "72px" })} ${it.to}</div>`
          ),
          ...l3Word.map((it, i) =>
            `<div class="qhead"><span class="qn">${3 + i})</span><span>${it.qClean || it.q}</span></div>` +
            `<div class="qrow">Answer: ${inp(k, it.ans, { w: "72px" })} ${it.unit}</div>`
          )
        ]),
        `<b>2 lb 5 oz</b> = (2 × 16) + 5 = 32 + 5 = <b>37 oz</b>.`
      );
      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // ================================================================ 4.MG.1 (Parent)
  register({
    code: "4.MG.1",
    strand: "MG",
    title: "Measurement: Units, Tools & Conversions",
    parent: ["4.MG.1.a", "4.MG.1.b", "4.MG.1.c", "4.MG.1.d"],
    levels: ["Measurement Foundations", "Precision & Conversions", "Measurement Mastery"],
    build(ctx) {
      // L1: 2 unit choices + 2 rulers (1/4 in, cm) + 2 conversions
      const u1 = ctx.fresh(UNIT_POOL_CUST, 1, x => "p1u1_" + x.item)[0];
      const u2 = ctx.fresh(UNIT_POOL_METRIC, 1, x => "p1u2_" + x.item)[0];
      const r1 = ctx.gen(1, rng => { const w = rng.int(1, 3), q = rng.pick([1, 2, 3]); return { id: `p1r1_${w}_${q}`, w, q, obj: rng.pick(RULER_OBJS) }; })[0];
      const r2 = ctx.gen(1, rng => { const cm = rng.int(4, 10); return { id: `p1r2_${cm}`, cm, obj: rng.pick(RULER_OBJS) }; })[0];
      const c1 = ctx.gen(2, (rng, idx) => {
        const rule = CONV_RULES[(idx * 3 + rng.int(0, 2)) % CONV_RULES.length];
        const v = rng.int(rule.min, Math.min(rule.max, 8));
        return { id: `p1c_${rule.from}_${rule.to}_${v}`, ...rule, v, ans: v * rule.factor };
      });
      ctx.rec(1, 1, `Best Customary unit: ${u1.item}`, u1.opts[u1.ans]);
      ctx.rec(1, 2, `Best metric unit: ${u2.item}`, u2.opts[u2.ans]);
      ctx.rec(1, 3, `Measure ${r1.obj} (in)`, `${mixedStr(r1.w, r1.q, 4)} in`);
      ctx.rec(1, 4, `Measure ${r2.obj} (cm)`, `${r2.cm} cm`);
      c1.forEach((it, i) => ctx.rec(1, 5 + i, `${it.v} ${it.from} = ___ ${it.to}`, `${it.ans} ${it.to}`));

      const s1 = sheet(G, ctx, 1, "Measurement Mixed Review", "Units, Rulers, and Customary Conversions",
        "Choose the best units, measure with rulers, and convert U.S. Customary measurements.",
        k => grid([
          qcell(1, `Best Customary unit for <b>${u1.item}</b>:`, choice(k, u1.opts, u1.ans)),
          qcell(2, `Best metric unit for <b>${u2.item}</b>:`, choice(k, u2.opts, u2.ans)),
          qcell(3, `Measure the ${r1.obj}:`, `${rulerSvg({ max: 5, subdiv: 4, objLen: r1.w + r1.q / 4, unit: "in", w: 232, objLabel: r1.obj })}<div class="qrow">${inp(k, `${mixedStr(r1.w, r1.q, 4)}||${r1.w} ${r1.q}/4`, { disp: mixedHtml(r1.w, r1.q, 4), w: "72px" })} in</div>`, true),
          qcell(4, `Measure the ${r2.obj}:`, `${rulerSvg({ max: 12, subdiv: 2, objLen: r2.cm, unit: "cm", w: 232, objLabel: r2.obj })}<div class="qrow">${inp(k, String(r2.cm), { w: "58px" })} cm</div>`, true),
          ...c1.map((it, i) => qcell(5 + i, `Convert <b>${it.from}</b> to <b>${it.to}</b>:`, `<div class="big-eq">${it.v} ${it.from} = ${inp(k, String(it.ans), { w: "66px" })} ${it.to}</div>`, true))
        ], 2),
        `1 ft = 12 in &nbsp;|&nbsp; 1 yd = 3 ft &nbsp;|&nbsp; 1 lb = 16 oz &nbsp;|&nbsp; 1 gal = 4 qt = 8 pt = 16 c`
      );

      // L2: 1/8-in ruler, beaker, estimate vs actual, 2 conversions, 1 comparison
      const r8 = ctx.gen(1, rng => { const w = rng.int(1, 3), e = rng.pick([1, 3, 5, 7]); return { id: `p2r8_${w}_${e}`, w, e, obj: rng.pick(RULER_OBJS) }; })[0];
      const bk = ctx.gen(1, rng => { const v = rng.pick([150, 250, 300, 350, 450]); return { id: `p2bk_${v}`, v }; })[0];
      const est = ctx.gen(1, rng => {
        const act = rng.int(15, 40), diff = rng.pick([3, 4, 5, 6]), hi = rng.int(0, 1);
        return { id: `p2est_${act}_${diff}_${hi}`, act, est: hi ? act + diff : act - diff, diff, hi, name: rng.pick(NAMES) };
      })[0];
      const c2 = ctx.gen(2, (rng, idx) => {
        const rule = rng.pick(CONV_RULES);
        const big = rng.int(rule.min, Math.min(rule.max, 9));
        return { id: `p2c_${rule.from}_${rule.to}_${big}_${idx}`, ...rule, big, small: big * rule.factor };
      });
      const cm2 = ctx.gen(1, rng => {
        const rule = rng.pick(CONV_RULES);
        const big = rng.int(2, 6), exact = big * rule.factor;
        const other = Math.max(1, exact + rng.pick([-3, -2, 0, 2, 4]));
        return { id: `p2cm_${rule.from}_${big}_${other}`, ...rule, big, other, sym: exact < other ? "<" : exact > other ? ">" : "=" };
      })[0];
      ctx.rec(2, 1, `Measure ${r8.obj} to nearest 1/8 in`, `${mixedStr(r8.w, r8.e, 8)} in`);
      ctx.rec(2, 2, `Read beaker (mL)`, `${bk.v} mL`);
      ctx.rec(2, 3, `Estimate ${est.est} cm vs actual ${est.act} cm`, `${est.hi ? "Too high" : "Too low"}, off by ${est.diff} cm`);
      ctx.rec(2, 4, `${c2[0].small} ${c2[0].to} = ___ ${c2[0].from}`, `${c2[0].big} ${c2[0].from}`);
      ctx.rec(2, 5, `${c2[1].big} ${c2[1].from} = ___ ${c2[1].to}`, `${c2[1].small} ${c2[1].to}`);
      ctx.rec(2, 6, `Compare ${cm2.big} ${cm2.from} ___ ${cm2.other} ${cm2.to}`, cm2.sym);

      const s2 = sheet(G, ctx, 2, "Precision Measurement & Conversions", "Eighths, Liquid Volume, Estimates, and Equivalences",
        "Measure accurately, compare estimates to actuals, and convert U.S. Customary units.",
        k => grid([
          qcell(1, `Measure to nearest ${frac(1, 8)} in:`, `${rulerSvg({ max: 4, subdiv: 8, objLen: r8.w + r8.e / 8, unit: "in", w: 232, objLabel: r8.obj })}<div class="qrow">${inp(k, `${mixedStr(r8.w, r8.e, 8)}||${r8.w} ${r8.e}/8`, { disp: mixedHtml(r8.w, r8.e, 8), w: "72px" })} in</div>`, true),
          qcell(2, `Read liquid volume:`, `${beakerSvg({ val: bk.v, max: 500, step: 100, minorStep: 50, unit: "mL" })}<div class="qrow">${inp(k, String(bk.v), { w: "62px" })} mL</div>`, true),
          qcell(3, `${est.name} estimated <b>${est.est} cm</b>; actual is <b>${est.act} cm</b>.`, `${choice(k, ["Too high", "Too low"], est.hi ? 0 : 1)}<div class="qrow">Off by: ${inp(k, String(est.diff), { w: "52px" })} cm</div>`),
          qcell(4, `Convert to larger unit:`, `<div class="big-eq">${c2[0].small} ${c2[0].to} = ${inp(k, String(c2[0].big), { w: "60px" })} ${c2[0].from}</div>`, true),
          qcell(5, `Convert to smaller unit:`, `<div class="big-eq">${c2[1].big} ${c2[1].from} = ${inp(k, String(c2[1].small), { w: "64px" })} ${c2[1].to}</div>`, true),
          qcell(6, `Compare using &lt;, =, or &gt;:`, `<div class="qrow" style="font-size:14pt;font-weight:700">${cm2.big} ${cm2.from} ${cmp(k, cm2.sym)} ${cm2.other} ${cm2.to}</div>`, true)
        ], 2),
        `Convert both sides to the same unit before comparing with &lt;, =, or &gt;.`
      );

      // L3: 4 rich contextual / multi-step measurement problems
      const l3 = ctx.gen(4, (rng, idx) => {
        const name = rng.pick(NAMES);
        if (idx === 0) {
          const lb = rng.int(2, 6), oz = rng.int(3, 13);
          return { id: `p3_0_${lb}_${oz}`, q: `${name}'s backpack weighs <b>${lb} lb ${oz} oz</b>. What is its total weight in <b>ounces</b>?`, ans: String(lb * 16 + oz), unit: "oz" };
        }
        if (idx === 1) {
          const qt = rng.int(3, 7), extraC = rng.int(1, 3);
          return { id: `p3_1_${qt}_${extraC}`, q: `A soup pot holds <b>${qt} quarts and ${extraC} ${extraC === 1 ? "cup" : "cups"}</b> of broth. How many <b>cups</b> of broth are in the pot?`, ans: String(qt * 4 + extraC), unit: "cups" };
        }
        if (idx === 2) {
          const mm = rng.int(34, 86), estMm = mm + rng.pick([-8, -6, 6, 8]);
          return { id: `p3_2_${mm}_${estMm}`, q: `${name} estimated a caterpillar was <b>${estMm} mm</b> long. Measured on a ruler, it was <b>${(mm / 10).toFixed(1)} cm</b> (${mm} mm) long. By how many <b>millimeters</b> was the estimate off?`, ans: String(Math.abs(mm - estMm)), unit: "mm" };
        }
        const yd = rng.int(3, 9), needFt = yd * 3;
        const haveFt = rng.int(4, needFt - 2);
        return { id: `p3_3_${yd}_${haveFt}`, q: `${name} needs <b>${yd} yards</b> of trim for a bulletin board. ${name} already has <b>${haveFt} feet</b>. How many more <b>feet</b> of trim are needed?`, ans: String(needFt - haveFt), unit: "ft" };
      });
      l3.forEach((it, i) => ctx.rec(3, i + 1, it.q.replace(/<[^>]+>/g, ""), `${it.ans} ${it.unit}`));
      const s3 = sheet(G, ctx, 3, "Measurement Problem Solving", "Conversions, Estimates, and Multi-Unit Word Problems",
        "Solve each real-world measurement problem. Convert units carefully before adding or subtracting.",
        k => vlist(l3.map((it, i) =>
          `<div class="qhead"><span class="qn">${i + 1})</span><span>${it.q}</span></div>` +
          `<div class="qrow">Answer: ${inp(k, it.ans, { w: "72px" })} ${it.unit}</div>`
        )),
        `Remember: <b>1 lb = 16 oz</b>, <b>1 qt = 4 cups</b>, <b>1 yd = 3 ft</b>, <b>1 cm = 10 mm</b>.`
      );
      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // ================================================================ 4.MG.2.a & 4.MG.2
  const TIME_ACTIVITIES = [
    "soccer practice", "art class", "a movie", "piano lesson", "reading club",
    "a museum visit", "swim practice", "baking cookies", "a bike ride", "science lab",
    "a train trip", "robotics club", "band rehearsal", "a nature hike"
  ];

  function genElapsedItem(rng, mode, idx) {
    // mode: "elapsed" | "end" | "start" | "multi"
    const act = rng.pick(TIME_ACTIVITIES);
    const name = rng.pick(NAMES);
    if (mode === "elapsed") {
      // start between 7:05 a.m. (425) and 2:55 p.m. (895), step 5 min
      const start = rng.int(85, 179) * 5;
      const durH = rng.int(1, 5), durM = rng.pick([5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55]);
      const dur = durH * 60 + durM;
      const end = start + dur;
      return { id: `el_${start}_${dur}_${idx}`, mode, name, act, start, end, dur, durH, durM, st: timeParts(start), en: timeParts(end) };
    }
    if (mode === "end") {
      const start = rng.int(90, 175) * 5;
      const durH = rng.int(1, 4), durM = rng.pick([10, 15, 20, 25, 30, 35, 40, 45, 50]);
      const dur = durH * 60 + durM;
      const end = start + dur;
      return { id: `en_${start}_${dur}_${idx}`, mode, name, act, start, end, dur, durH, durM, st: timeParts(start), en: timeParts(end) };
    }
    if (mode === "start") {
      const end = rng.int(120, 210) * 5; // 10:00 a.m. to 5:30 p.m.
      const durH = rng.int(1, 4), durM = rng.pick([10, 15, 20, 25, 30, 35, 40, 45, 50]);
      const dur = durH * 60 + durM;
      const start = end - dur;
      return { id: `st_${start}_${dur}_${idx}`, mode, name, act, start, end, dur, durH, durM, st: timeParts(start), en: timeParts(end) };
    }
    // multi-step: two durations within 12-hour period (often crossing noon!)
    const start = rng.int(108, 150) * 5; // 9:00 a.m. – 12:30 p.m.
    const d1 = rng.int(25, 85);
    const d1r = Math.round(d1 / 5) * 5;
    const d2 = rng.int(20, 75);
    const d2r = Math.round(d2 / 5) * 5;
    const tot = d1r + d2r;
    const end = start + tot;
    const ask = rng.pick(["end", "start", "total"]);
    return {
      id: `mu_${ask}_${start}_${d1r}_${d2r}_${idx}`,
      mode: "multi", ask, name, act, start, end, d1: d1r, d2: d2r, tot,
      totH: Math.floor(tot / 60), totM: tot % 60,
      st: timeParts(start), en: timeParts(end)
    };
  }

  register({
    code: "4.MG.2.a",
    strand: "MG",
    title: "Solving Elapsed Time Problems",
    levels: ["Finding Elapsed Time", "Finding Start & End Times", "Multistep Elapsed Time"],
    build(ctx) {
      // L1: 4 items with start & end clockSvg → find hours & minutes
      const l1 = ctx.gen(4, (rng, i) => genElapsedItem(rng, "elapsed", i));
      l1.forEach((it, i) => ctx.rec(1, i + 1, `Elapsed time from ${it.st.str} to ${it.en.str}`, fmtDur(it.dur)));
      const s1 = sheet(G, ctx, 1, "Finding Elapsed Time", "Hours and Minutes Within a 12-Hour Period",
        "Read the start and end clocks. Find the elapsed time in hours and minutes.",
        k => grid(l1.map((it, i) => qcell(i + 1, `${it.act[0].toUpperCase() + it.act.slice(1)} (${it.st.ap} → ${it.en.ap}):`,
          `<div class="qrow" style="justify-content:center;gap:10px">` +
          `<div style="text-align:center">${clockSvg({ h: it.st.h, m: it.st.m, r: 34 })}<div class="small"><b>Start</b> (${it.st.ap})</div></div>` +
          `<span style="font-size:15pt;font-weight:700">→</span>` +
          `<div style="text-align:center">${clockSvg({ h: it.en.h, m: it.en.m, r: 34 })}<div class="small"><b>End</b> (${it.en.ap})</div></div>` +
          `</div>` +
          `<div class="qrow">Elapsed: ${inp(k, String(it.durH), { w: "42px" })} hr ${inp(k, String(it.durM), { w: "42px" })} min</div>`, true)), 2),
        `From <b>10:40 a.m.</b> to <b>1:15 p.m.</b>: 10:40 → 12:40 is 2 hr; 12:40 → 1:15 is 35 min → <b>2 hr 35 min</b>.`
      );

      // L2: 2 find end time (with start clock) + 2 find start time (with end clock)
      const l2 = [
        ...ctx.gen(2, (rng, i) => genElapsedItem(rng, "end", i)),
        ...ctx.gen(2, (rng, i) => genElapsedItem(rng, "start", i + 2))
      ];
      l2.forEach((it, i) => {
        if (it.mode === "end") ctx.rec(2, i + 1, `Start ${it.st.str} + ${fmtDur(it.dur)} = end time`, it.en.str);
        else ctx.rec(2, i + 1, `End ${it.en.str} − ${fmtDur(it.dur)} = start time`, it.st.str);
      });
      const s2 = sheet(G, ctx, 2, "Finding Start & End Times", "Counting Forward and Backward Across the Hour",
        "Use each clock and elapsed time to find the missing ending time or starting time. Choose a.m. or p.m.",
        k => grid(l2.map((it, i) => {
          if (it.mode === "end") {
            return qcell(i + 1, `Starts at <b>${it.st.str}</b>. Lasts <b>${fmtDur(it.dur)}</b>. End time?`,
              `${clockSvg({ h: it.st.h, m: it.st.m, r: 34 })}` +
              `<div class="qrow">End: ${inp(k, `${it.en.hm}||${it.en.str}`, { disp: it.en.hm, w: "62px", ph: "h:mm" })} ${choice(k, ["a.m.", "p.m."], it.en.ap === "a.m." ? 0 : 1)}</div>`, true);
          }
          return qcell(i + 1, `Ends at <b>${it.en.str}</b>. Lasted <b>${fmtDur(it.dur)}</b>. Start time?`,
            `${clockSvg({ h: it.en.h, m: it.en.m, r: 34 })}` +
            `<div class="qrow">Start: ${inp(k, `${it.st.hm}||${it.st.str}`, { disp: it.st.hm, w: "62px", ph: "h:mm" })} ${choice(k, ["a.m.", "p.m."], it.st.ap === "a.m." ? 0 : 1)}</div>`, true);
        }), 2),
        `Count whole hours first, then minutes! <b>11:25 a.m.</b> + 2 hr 45 min → 1:25 p.m. + 45 min = <b>2:10 p.m.</b>`
      );

      // L3: 4 multistep word problems
      const l3 = ctx.gen(4, (rng, i) => genElapsedItem(rng, "multi", i));
      l3.forEach((it, i) => {
        if (it.ask === "end") ctx.rec(3, i + 1, `Start ${it.st.str}, +${fmtDur(it.d1)}, +${fmtDur(it.d2)} → end time`, it.en.str);
        else if (it.ask === "start") ctx.rec(3, i + 1, `End ${it.en.str}, after ${fmtDur(it.d1)} and ${fmtDur(it.d2)} → start time`, it.st.str);
        else ctx.rec(3, i + 1, `Total elapsed time: ${fmtDur(it.d1)} + ${fmtDur(it.d2)}`, fmtDur(it.tot));
      });
      const s3 = sheet(G, ctx, 3, "Multistep Elapsed Time Problems", "Schedules, Breaks, and Crossing Noon",
        "Solve each multistep elapsed-time problem carefully.",
        k => vlist(l3.map((it, i) => {
          if (it.ask === "end") {
            return `<div class="qhead"><span class="qn">${i + 1})</span><span>${it.name} starts ${it.act} at <b>${it.st.str}</b>. It takes <b>${fmtDur(it.d1)}</b>, followed by a <b>${fmtDur(it.d2)}</b> cool-down and cleanup. What time does ${it.name} finish?</span></div>` +
              `<div class="qrow">Finish time: ${inp(k, `${it.en.hm}||${it.en.str}`, { disp: it.en.hm, w: "66px", ph: "h:mm" })} ${choice(k, ["a.m.", "p.m."], it.en.ap === "a.m." ? 0 : 1)}</div>`;
          }
          if (it.ask === "start") {
            return `<div class="qhead"><span class="qn">${i + 1})</span><span>${it.name} finished ${it.act} at <b>${it.en.str}</b>. Before finishing, ${it.name} spent <b>${fmtDur(it.d1)}</b> practicing and <b>${fmtDur(it.d2)}</b> on a project. What time did ${it.name} start?</span></div>` +
              `<div class="qrow">Start time: ${inp(k, `${it.st.hm}||${it.st.str}`, { disp: it.st.hm, w: "66px", ph: "h:mm" })} ${choice(k, ["a.m.", "p.m."], it.st.ap === "a.m." ? 0 : 1)}</div>`;
          }
          return `<div class="qhead"><span class="qn">${i + 1})</span><span>${it.name} began ${it.act} at <b>${it.st.str}</b>, spent <b>${fmtDur(it.d1)}</b> on part 1, and <b>${fmtDur(it.d2)}</b> on part 2 (ending at <b>${it.en.str}</b>). What was the total elapsed time?</span></div>` +
            `<div class="qrow">Total elapsed: ${inp(k, String(it.totH), { w: "44px" })} hr ${inp(k, String(it.totM), { w: "44px" })} min</div>`;
        })),
        `Add the two durations first (remember 60 min = 1 hr), then count forward or backward from the given time.`
      );
      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  register({
    code: "4.MG.2",
    strand: "MG",
    title: "Elapsed Time (12-Hour Period)",
    parent: ["4.MG.2.a"],
    levels: ["Clock Elapsed Time", "Elapsed, Start & End Mix", "Multistep Schedule Problems"],
    build(ctx) {
      const l1 = ctx.gen(4, (rng, i) => genElapsedItem(rng, "elapsed", i + 10));
      l1.forEach((it, i) => ctx.rec(1, i + 1, `From ${it.st.str} to ${it.en.str}`, fmtDur(it.dur)));
      const s1 = sheet(G, ctx, 1, "Elapsed Time on Clocks", "Hours and Minutes",
        "Find the elapsed time between the starting clock and ending clock.",
        k => grid(l1.map((it, i) => qcell(i + 1, `<b>${it.st.str}</b> to <b>${it.en.str}</b>:`,
          `<div class="qrow" style="justify-content:center;gap:8px">${clockSvg({ h: it.st.h, m: it.st.m, r: 33 })}<b>→</b>${clockSvg({ h: it.en.h, m: it.en.m, r: 33 })}</div>` +
          `<div class="qrow">${inp(k, String(it.durH), { w: "42px" })} hr ${inp(k, String(it.durM), { w: "42px" })} min</div>`, true)), 2),
        `Jump by whole hours first, then count the remaining minutes.`
      );

      // L2: 1 elapsed, 2 end (one with interactive clock!), 1 start
      const e2a = ctx.gen(1, rng => genElapsedItem(rng, "elapsed", 20))[0];
      const e2b = ctx.gen(1, rng => genElapsedItem(rng, "end", 21))[0];
      const e2c = ctx.gen(1, rng => genElapsedItem(rng, "end", 22))[0];
      const e2d = ctx.gen(1, rng => genElapsedItem(rng, "start", 23))[0];
      ctx.rec(2, 1, `Elapsed from ${e2a.st.str} to ${e2a.en.str}`, fmtDur(e2a.dur));
      ctx.rec(2, 2, `Set clock to ${e2b.st.str} + ${fmtDur(e2b.dur)}`, e2b.en.str);
      ctx.rec(2, 3, `End time: ${e2c.st.str} + ${fmtDur(e2c.dur)}`, e2c.en.str);
      ctx.rec(2, 4, `Start time: ${e2d.en.str} − ${fmtDur(e2d.dur)}`, e2d.st.str);

      const s2 = sheet(G, ctx, 2, "Elapsed, Starting & Ending Time", "Interactive Clock & Time Calculations",
        "Find the elapsed time, set the clock hands for #2, and find the missing start or end time.",
        k => grid([
          qcell(1, `Start: <b>${e2a.st.str}</b> &nbsp; End: <b>${e2a.en.str}</b>`,
            `<div class="qrow">Elapsed: ${inp(k, String(e2a.durH), { w: "44px" })} hr ${inp(k, String(e2a.durM), { w: "44px" })} min</div>`, true),
          qcell(2, `Set the clock to <b>${fmtDur(e2b.dur)}</b> after <b>${e2b.st.str}</b>:`,
            clockSvg({ h: e2b.en.h, m: e2b.en.m, r: 34, interactive: true, key: k, step: 5 }), true),
          qcell(3, `${e2c.name} starts ${e2c.act} at <b>${e2c.st.str}</b> for <b>${fmtDur(e2c.dur)}</b>. End time?`,
            `<div class="qrow">${inp(k, `${e2c.en.hm}||${e2c.en.str}`, { disp: e2c.en.hm, w: "62px", ph: "h:mm" })} ${choice(k, ["a.m.", "p.m."], e2c.en.ap === "a.m." ? 0 : 1)}</div>`, true),
          qcell(4, `${e2d.name} finishes ${e2d.act} at <b>${e2d.en.str}</b> after <b>${fmtDur(e2d.dur)}</b>. Start time?`,
            `<div class="qrow">${inp(k, `${e2d.st.hm}||${e2d.st.str}`, { disp: e2d.st.hm, w: "62px", ph: "h:mm" })} ${choice(k, ["a.m.", "p.m."], e2d.st.ap === "a.m." ? 0 : 1)}</div>`, true)
        ], 2),
        `Crossing 12:00 switches <b>a.m. ↔ p.m.</b>! Use −1h/+1h and −5m/+5m buttons to set the interactive clock.`
      );

      const l3 = ctx.gen(4, (rng, i) => genElapsedItem(rng, "multi", i + 30));
      l3.forEach((it, i) => {
        const ans = it.ask === "end" ? it.en.str : it.ask === "start" ? it.st.str : fmtDur(it.tot);
        ctx.rec(3, i + 1, `Multistep (${it.ask}): ${it.st.str} / ${fmtDur(it.d1)} + ${fmtDur(it.d2)}`, ans);
      });
      const s3 = sheet(G, ctx, 3, "Elapsed Time Mastery", "Multistep Real-World Schedules",
        "Read each schedule carefully and compute the exact start time, end time, or total elapsed time.",
        k => vlist(l3.map((it, i) => {
          if (it.ask === "end") {
            return `<div class="qhead"><span class="qn">${i + 1})</span><span>A field trip begins at <b>${it.st.str}</b>. The bus ride is <b>${fmtDur(it.d1)}</b>, and the tour lasts <b>${fmtDur(it.d2)}</b>. What time does the tour end?</span></div>` +
              `<div class="qrow">End time: ${inp(k, `${it.en.hm}||${it.en.str}`, { disp: it.en.hm, w: "64px", ph: "h:mm" })} ${choice(k, ["a.m.", "p.m."], it.en.ap === "a.m." ? 0 : 1)}</div>`;
          }
          if (it.ask === "start") {
            return `<div class="qhead"><span class="qn">${i + 1})</span><span>${it.name} arrived home at <b>${it.en.str}</b> after spending <b>${fmtDur(it.d1)}</b> at the library and <b>${fmtDur(it.d2)}</b> walking home. What time did ${it.name} arrive at the library?</span></div>` +
              `<div class="qrow">Start time: ${inp(k, `${it.st.hm}||${it.st.str}`, { disp: it.st.hm, w: "64px", ph: "h:mm" })} ${choice(k, ["a.m.", "p.m."], it.st.ap === "a.m." ? 0 : 1)}</div>`;
          }
          return `<div class="qhead"><span class="qn">${i + 1})</span><span>${it.name} practiced for <b>${fmtDur(it.d1)}</b> in the morning and <b>${fmtDur(it.d2)}</b> in the afternoon. How much total time did ${it.name} practice?</span></div>` +
            `<div class="qrow">Total time: ${inp(k, String(it.totH), { w: "44px" })} hr ${inp(k, String(it.totM), { w: "44px" })} min</div>`;
        })),
        `Remember: 60 minutes = 1 hour. Regroup minutes whenever the total reaches 60 or more.`
      );
      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // ================================================================ 4.MG.3.a–f & 4.MG.3
  const UNITS_AP = ["cm", "in", "ft", "m", "yd"];
  function fittedRectSvg(wU, hU, opts = {}) {
    const cs = Math.max(8, Math.min(opts.cs || 15, Math.floor(132 / Math.max(wU, 1)), Math.floor(78 / Math.max(hU, 1))));
    return rectGridSvg(wU, hU, { ...opts, cs });
  }

  // 4.MG.3.a — Develop area & perimeter formulas using models
  register({
    code: "4.MG.3.a",
    strand: "MG",
    title: "Developing Area & Perimeter Formulas",
    levels: ["Counting Grids to Formulas", "Matching Models to Formulas", "Writing & Applying Formulas"],
    build(ctx) {
      const l1 = ctx.gen(4, (rng, i) => {
        const l = rng.int(3, 9), w = rng.int(2, 6);
        if (l === w) return null;
        return { id: `m3a1_${l}_${w}`, l, w, A: l * w, P: 2 * (l + w), u: rng.pick(UNITS_AP) };
      });
      l1.forEach((it, i) => ctx.rec(1, i + 1, `${it.l}×${it.w} gridded rectangle`, `A = ${it.A} sq ${it.u}, P = ${it.P} ${it.u}`));
      const s1 = sheet(G, ctx, 1, "Developing Area & Perimeter Formulas", "Connecting Unit-Square Models to Formulas",
        "Use each gridded rectangle to fill in the length, width, area (A = l × w), and perimeter (P = l + w + l + w).",
        k => grid(l1.map((it, i) => qcell(i + 1, `Each square = 1 sq ${it.u}:`,
          `${fittedRectSvg(it.l, it.w, { labelW: `${it.l} ${it.u}`, labelH: `${it.w} ${it.u}` })}` +
          `<div class="qrow">A = ${it.l} × ${it.w} = ${inp(k, String(it.A), { w: "50px" })} sq ${it.u}</div>` +
          `<div class="qrow">P = ${it.l}+${it.w}+${it.l}+${it.w} = ${inp(k, String(it.P), { w: "50px" })} ${it.u}</div>`, true)), 2),
        `<b>Area</b> counts square units inside: <b>A = l × w</b> &nbsp;|&nbsp; <b>Perimeter</b> adds all 4 sides: <b>P = 2l + 2w</b>.`
      );

      const l2 = ctx.gen(4, (rng, i) => {
        const l = rng.int(4, 10), w = rng.int(2, 6);
        if (l === w) return null;
        const askArea = i % 2 === 0;
        const correctEq = askArea ? `${l} × ${w} = ${l * w}` : `2 × ${l} + 2 × ${w} = ${2 * (l + w)}`;
        const optsRaw = askArea
          ? [`${l} × ${w} = ${l * w}`, `${l} + ${w} = ${l + w}`, `2 × ${l} + 2 × ${w} = ${2 * (l + w)}`, `${l} × ${l} = ${l * l}`]
          : [`2 × ${l} + 2 × ${w} = ${2 * (l + w)}`, `${l} × ${w} = ${l * w}`, `${l} + ${w} = ${l + w}`, `4 × ${l} = ${4 * l}`];
        const sh = shuffleOpts(rng, optsRaw, 0);
        return { id: `m3a2_${askArea ? "A" : "P"}_${l}_${w}`, l, w, askArea, opts: sh.opts, ans: sh.correct, ansTxt: correctEq, u: rng.pick(UNITS_AP) };
      });
      l2.forEach((it, i) => ctx.rec(2, i + 1, `Equation for ${it.askArea ? "Area" : "Perimeter"} of ${it.l}×${it.w} rectangle`, it.ansTxt));
      const s2 = sheet(G, ctx, 2, "Choosing Area & Perimeter Formulas", "Connecting Models to Equations",
        "Circle the equation that correctly finds the requested measure for each rectangle.",
        k => grid(l2.map((it, i) => qcell(i + 1, `Which equation finds the <b>${it.askArea ? "AREA" : "PERIMETER"}</b>?`,
          `${fittedRectSvg(it.l, it.w, { labelW: `${it.l} ${it.u}`, labelH: `${it.w} ${it.u}` })}${choice(k, it.opts, it.ans)}`, true)), 2),
        `Perimeter uses addition around all 4 sides (<b>2l + 2w</b>); Area multiplies length × width (<b>l × w</b>).`
      );

      const l3 = ctx.gen(4, (rng, i) => {
        const isSq = i % 2 === 1;
        const l = rng.int(4, 12), w = isSq ? l : rng.int(3, 9);
        if (!isSq && l === w) return null;
        return { id: `m3a3_${isSq ? "sq" : "rc"}_${l}_${w}`, isSq, l, w, A: l * w, P: 2 * (l + w), u: rng.pick(UNITS_AP) };
      });
      l3.forEach((it, i) => ctx.rec(3, i + 1, `Formula & values for ${it.isSq ? `square s=${it.l}` : `rectangle ${it.l}×${it.w}`}`, `A = ${it.A} sq ${it.u}, P = ${it.P} ${it.u}`));
      const s3 = sheet(G, ctx, 3, "Formulas for Rectangles & Squares", "Applying A = l × w, P = 2l + 2w, A = s × s, P = 4 × s",
        "Complete the formula blanks and compute both the area and perimeter of each figure.",
        k => grid(l3.map((it, i) => {
          const viz = fittedRectSvg(Math.min(it.l, 10), Math.min(it.w, 6), { noGrid: true, labelW: `${it.l} ${it.u}`, labelH: it.isSq ? "" : `${it.w} ${it.u}` });
          if (it.isSq) {
            return qcell(i + 1, `Square with side <b>s = ${it.l} ${it.u}</b>:`,
              `${viz}<div class="qrow">A = s × s = ${inp(k, String(it.A), { w: "56px" })} sq ${it.u}</div>` +
              `<div class="qrow">P = 4 × s = ${inp(k, String(it.P), { w: "56px" })} ${it.u}</div>`, true);
          }
          return qcell(i + 1, `Rectangle: <b>l = ${it.l} ${it.u}</b>, <b>w = ${it.w} ${it.u}</b>:`,
            `${viz}<div class="qrow">A = l × w = ${inp(k, String(it.A), { w: "56px" })} sq ${it.u}</div>` +
            `<div class="qrow">P = 2l + 2w = ${inp(k, String(it.P), { w: "56px" })} ${it.u}</div>`, true);
        }), 2),
        `Square with side 7 m: <b>A = 7 × 7 = 49 sq m</b>, <b>P = 4 × 7 = 28 m</b>.`
      );
      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // 4.MG.3.b — Area and perimeter of a rectangle given two adjacent sides
  register({
    code: "4.MG.3.b",
    strand: "MG",
    title: "Area & Perimeter of Rectangles",
    levels: ["Gridded Rectangles", "Labeled Rectangles", "Larger Dimensions & Comparisons"],
    build(ctx) {
      const l1 = ctx.gen(4, (rng) => {
        const l = rng.int(4, 10), w = rng.int(2, 6);
        if (l === w) return null;
        return { id: `m3b1_${l}_${w}`, l, w, A: l * w, P: 2 * (l + w), u: rng.pick(UNITS_AP) };
      });
      l1.forEach((it, i) => ctx.rec(1, i + 1, `Rectangle ${it.l} ${it.u} × ${it.w} ${it.u}`, `A = ${it.A} sq ${it.u}, P = ${it.P} ${it.u}`));
      const s1 = sheet(G, ctx, 1, "Area & Perimeter of Rectangles", "Using Gridded Models",
        "Find the area and perimeter of each rectangle.",
        k => grid(l1.map((it, i) => qcell(i + 1, `Rectangle (${it.l} ${it.u} by ${it.w} ${it.u}):`,
          `${fittedRectSvg(it.l, it.w, { labelW: `${it.l} ${it.u}`, labelH: `${it.w} ${it.u}` })}` +
          `<div class="qrow">Area = ${inp(k, String(it.A), { w: "54px" })} sq ${it.u} &nbsp; Perim = ${inp(k, String(it.P), { w: "54px" })} ${it.u}</div>`, true)), 2),
        `For a 6 in by 4 in rectangle: Area = 6 × 4 = <b>24 sq in</b>, Perimeter = 6 + 4 + 6 + 4 = <b>20 in</b>.`
      );

      const l2 = ctx.gen(6, (rng) => {
        const l = rng.int(6, 18), w = rng.int(3, 12);
        if (l <= w) return null;
        return { id: `m3b2_${l}_${w}`, l, w, A: l * w, P: 2 * (l + w), u: rng.pick(UNITS_AP) };
      });
      l2.forEach((it, i) => ctx.rec(2, i + 1, `Rectangle ${it.l} ${it.u} × ${it.w} ${it.u}`, `A = ${it.A} sq ${it.u}, P = ${it.P} ${it.u}`));
      const s2 = sheet(G, ctx, 2, "Area & Perimeter of Rectangles", "Given Two Adjacent Side Lengths",
        "Use A = l × w and P = 2l + 2w to find the area and perimeter of each rectangle.",
        k => grid(l2.map((it, i) => qcell(i + 1, `Adjacent sides: <b>${it.l} ${it.u}</b> and <b>${it.w} ${it.u}</b>`,
          `${rectGridSvg(6, 3, { cs: 12, noGrid: true, labelW: `${it.l} ${it.u}`, labelH: `${it.w} ${it.u}` })}` +
          `<div class="qrow">A = ${inp(k, String(it.A), { w: "54px" })} sq ${it.u} &nbsp; P = ${inp(k, String(it.P), { w: "54px" })} ${it.u}</div>`, true)), 2),
        `Opposite sides of a rectangle are equal! 14 ft by 5 ft → A = <b>70 sq ft</b>, P = 14+5+14+5 = <b>38 ft</b>.`
      );

      const l3 = ctx.gen(4, (rng, idx) => {
        const l1 = rng.int(11, 24), w1 = rng.int(4, 12);
        const l2 = rng.int(10, 22), w2 = rng.int(5, 13);
        if (l1 === w1 || l2 === w2 || (l1 === l2 && w1 === w2)) return null;
        const A1 = l1 * w1, A2 = l2 * w2, P1 = 2 * (l1 + w1), P2 = 2 * (l2 + w2);
        const cmpA = A1 < A2 ? "<" : A1 > A2 ? ">" : "=";
        const cmpP = P1 < P2 ? "<" : P1 > P2 ? ">" : "=";
        return { id: `m3b3_${l1}_${w1}_${l2}_${w2}`, l1, w1, l2, w2, A1, A2, P1, P2, cmpA, cmpP, u: rng.pick(UNITS_AP), askA: idx % 2 === 0 };
      });
      l3.forEach((it, i) => ctx.rec(3, i + 1, `Compare Rect 1 (${it.l1}×${it.w1}) vs Rect 2 (${it.l2}×${it.w2})`,
        it.askA ? `A1=${it.A1} ${it.cmpA} A2=${it.A2}` : `P1=${it.P1} ${it.cmpP} P2=${it.P2}`));
      const s3 = sheet(G, ctx, 3, "Comparing Rectangles", "Larger Dimensions — Area & Perimeter",
        "Compute the requested measure for both rectangles, then compare them using &lt;, =, or &gt;.",
        k => grid(l3.map((it, i) => {
          const v1 = it.askA ? it.A1 : it.P1, v2 = it.askA ? it.A2 : it.P2;
          const sym = it.askA ? it.cmpA : it.cmpP;
          const lbl = it.askA ? "Area" : "Perimeter";
          const unit = it.askA ? `sq ${it.u}` : it.u;
          return qcell(i + 1, `Compare the <b>${lbl}</b>:`,
            `<div class="small">Rect A: <b>${it.l1} ${it.u} × ${it.w1} ${it.u}</b> &nbsp;|&nbsp; Rect B: <b>${it.l2} ${it.u} × ${it.w2} ${it.u}</b></div>` +
            `<div class="qrow">A: ${inp(k, String(v1), { w: "54px" })} ${unit} ${cmp(k, sym)} B: ${inp(k, String(v2), { w: "54px" })} ${unit}</div>`, true);
        }), 2),
        `Compute each rectangle's area or perimeter separately before comparing.`
      );
      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // 4.MG.3.c — Area and perimeter of a square given one side length
  register({
    code: "4.MG.3.c",
    strand: "MG",
    title: "Area & Perimeter of Squares",
    levels: ["Gridded Squares", "Squares Given One Side", "Reverse Square Problems"],
    build(ctx) {
      const l1 = ctx.gen(4, rng => {
        const s = rng.int(2, 8);
        return { id: `m3c1_${s}`, s, A: s * s, P: 4 * s, u: rng.pick(UNITS_AP) };
      });
      l1.forEach((it, i) => ctx.rec(1, i + 1, `Square s = ${it.s} ${it.u}`, `A = ${it.A} sq ${it.u}, P = ${it.P} ${it.u}`));
      const s1 = sheet(G, ctx, 1, "Area & Perimeter of Squares", "Using Square Grid Models",
        "All 4 sides of a square are congruent. Find the area and perimeter of each square.",
        k => grid(l1.map((it, i) => qcell(i + 1, `Square with side <b>${it.s} ${it.u}</b>:`,
          `${fittedRectSvg(it.s, it.s, { labelW: `${it.s} ${it.u}` })}` +
          `<div class="qrow">A = ${inp(k, String(it.A), { w: "50px" })} sq ${it.u} &nbsp; P = ${inp(k, String(it.P), { w: "50px" })} ${it.u}</div>`, true)), 2),
        `Square with side 5 cm: <b>A = 5 × 5 = 25 sq cm</b> &nbsp;|&nbsp; <b>P = 4 × 5 = 20 cm</b>.`
      );

      const l2 = ctx.gen(6, rng => {
        const s = rng.int(4, 20);
        return { id: `m3c2_${s}`, s, A: s * s, P: 4 * s, u: rng.pick(UNITS_AP) };
      });
      l2.forEach((it, i) => ctx.rec(2, i + 1, `Square s = ${it.s} ${it.u}`, `A = ${it.A} sq ${it.u}, P = ${it.P} ${it.u}`));
      const s2 = sheet(G, ctx, 2, "Squares Given One Side Length", "Using A = s × s and P = 4 × s",
        "One side length of each square is given. Find its area and perimeter.",
        k => grid(l2.map((it, i) => qcell(i + 1, `Square: <b>s = ${it.s} ${it.u}</b>`,
          `${rectGridSvg(4, 4, { cs: 11, noGrid: true, labelW: `${it.s} ${it.u}` })}` +
          `<div class="qrow">A = ${inp(k, String(it.A), { w: "54px" })} sq ${it.u} &nbsp; P = ${inp(k, String(it.P), { w: "54px" })} ${it.u}</div>`, true)), 2),
        `Multiply the side by itself for Area (s × s), and by 4 for Perimeter (4 × s).`
      );

      const l3 = ctx.gen(4, (rng, idx) => {
        const s = rng.int(3, 12);
        const givenP = idx % 2 === 0;
        return { id: `m3c3_${givenP ? "P" : "A"}_${s}`, givenP, s, A: s * s, P: 4 * s, u: rng.pick(UNITS_AP) };
      });
      l3.forEach((it, i) => {
        if (it.givenP) ctx.rec(3, i + 1, `Square P = ${it.P} ${it.u} → side & area`, `s = ${it.s} ${it.u}, A = ${it.A} sq ${it.u}`);
        else ctx.rec(3, i + 1, `Square A = ${it.A} sq ${it.u} → side & perimeter`, `s = ${it.s} ${it.u}, P = ${it.P} ${it.u}`);
      });
      const s3 = sheet(G, ctx, 3, "Reverse Square Problems", "Finding Side Length, Area, or Perimeter",
        "Use the given perimeter or area of each square to find its side length and the other measure.",
        k => grid(l3.map((it, i) => {
          if (it.givenP) {
            return qcell(i + 1, `A square has <b>Perimeter = ${it.P} ${it.u}</b>.`,
              `${rectGridSvg(4, 4, { cs: 12, noGrid: true, labelW: "?" })}` +
              `<div class="qrow">Side = ${inp(k, String(it.s), { w: "50px" })} ${it.u} &nbsp; Area = ${inp(k, String(it.A), { w: "54px" })} sq ${it.u}</div>`, true);
          }
          return qcell(i + 1, `A square has <b>Area = ${it.A} sq ${it.u}</b>.`,
            `${rectGridSvg(4, 4, { cs: 12, noGrid: true, labelW: "?" })}` +
            `<div class="qrow">Side = ${inp(k, String(it.s), { w: "50px" })} ${it.u} &nbsp; Perim = ${inp(k, String(it.P), { w: "54px" })} ${it.u}</div>`, true);
        }), 2),
        `Given P = 36 ft → s = 36 ÷ 4 = <b>9 ft</b>, Area = 9 × 9 = <b>81 sq ft</b>. Given A = 49 sq m → s = <b>7 m</b>, P = <b>28 m</b>.`
      );
      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // 4.MG.3.d — Relationship between area & perimeter (missing side)
  register({
    code: "4.MG.3.d",
    strand: "MG",
    title: "Missing Sides: Area & Perimeter",
    levels: ["Missing Side from Area", "Missing Side from Perimeter", "Two-Step Missing Side Problems"],
    build(ctx) {
      const l1 = ctx.gen(4, rng => {
        const l = rng.int(5, 14), w = rng.int(3, 9);
        if (l === w) return null;
        return { id: `m3d1_${l}_${w}`, l, w, A: l * w, P: 2 * (l + w), u: rng.pick(UNITS_AP) };
      });
      l1.forEach((it, i) => ctx.rec(1, i + 1, `Area = ${it.A} sq ${it.u}, length = ${it.l} ${it.u} → width`, `${it.w} ${it.u}`));
      const s1 = sheet(G, ctx, 1, "Finding a Missing Side from Area", "Using Division with A = l × w",
        "Use the given area and one side length to find the missing side length.",
        k => grid(l1.map((it, i) => qcell(i + 1, `Area = <b>${it.A} sq ${it.u}</b>`,
          `${rectGridSvg(6, 3, { cs: 13, noGrid: true, labelW: `${it.l} ${it.u}`, labelH: `? ${it.u}` })}` +
          `<div class="qrow">Missing width = ${inp(k, String(it.w), { w: "54px" })} ${it.u}</div>`, true)), 2),
        `Area = 48 sq cm, length = 8 cm → width = 48 ÷ 8 = <b>6 cm</b>.`
      );

      const l2 = ctx.gen(4, rng => {
        const l = rng.int(6, 16), w = rng.int(3, 10);
        if (l <= w) return null;
        return { id: `m3d2_${l}_${w}`, l, w, A: l * w, P: 2 * (l + w), u: rng.pick(UNITS_AP) };
      });
      l2.forEach((it, i) => ctx.rec(2, i + 1, `Perimeter = ${it.P} ${it.u}, length = ${it.l} ${it.u} → width`, `${it.w} ${it.u}`));
      const s2 = sheet(G, ctx, 2, "Finding a Missing Side from Perimeter", "Using P = 2l + 2w",
        "Use the given perimeter and one side length to find the missing side length.",
        k => grid(l2.map((it, i) => qcell(i + 1, `Perimeter = <b>${it.P} ${it.u}</b>`,
          `${rectGridSvg(6, 3, { cs: 13, noGrid: true, labelW: `${it.l} ${it.u}`, labelH: `? ${it.u}` })}` +
          `<div class="qrow">Missing width = ${inp(k, String(it.w), { w: "54px" })} ${it.u}</div>`, true)), 2),
        `Half the perimeter is l + w! P = 30 ft, l = 10 ft → l + w = 15 → w = 15 − 10 = <b>5 ft</b>.`
      );

      const l3 = ctx.gen(4, (rng, idx) => {
        const l = rng.int(6, 15), w = rng.int(3, 10);
        if (l <= w) return null;
        const givenA = idx % 2 === 0;
        return { id: `m3d3_${givenA ? "A" : "P"}_${l}_${w}`, givenA, l, w, A: l * w, P: 2 * (l + w), u: rng.pick(UNITS_AP) };
      });
      l3.forEach((it, i) => {
        if (it.givenA) ctx.rec(3, i + 1, `A=${it.A}, l=${it.l} → w & P`, `w = ${it.w} ${it.u}, P = ${it.P} ${it.u}`);
        else ctx.rec(3, i + 1, `P=${it.P}, l=${it.l} → w & A`, `w = ${it.w} ${it.u}, A = ${it.A} sq ${it.u}`);
      });
      const s3 = sheet(G, ctx, 3, "Relating Area and Perimeter", "Find the Missing Side, Then the Other Measure",
        "First find the missing side length, then use it to compute the perimeter or area.",
        k => grid(l3.map((it, i) => {
          if (it.givenA) {
            return qcell(i + 1, `Area = <b>${it.A} sq ${it.u}</b>, length = <b>${it.l} ${it.u}</b>:`,
              `${rectGridSvg(6, 3, { cs: 12, noGrid: true, labelW: `${it.l} ${it.u}`, labelH: "?" })}` +
              `<div class="qrow">Width = ${inp(k, String(it.w), { w: "48px" })} ${it.u} &nbsp; Perim = ${inp(k, String(it.P), { w: "52px" })} ${it.u}</div>`, true);
          }
          return qcell(i + 1, `Perimeter = <b>${it.P} ${it.u}</b>, length = <b>${it.l} ${it.u}</b>:`,
            `${rectGridSvg(6, 3, { cs: 12, noGrid: true, labelW: `${it.l} ${it.u}`, labelH: "?" })}` +
            `<div class="qrow">Width = ${inp(k, String(it.w), { w: "48px" })} ${it.u} &nbsp; Area = ${inp(k, String(it.A), { w: "54px" })} sq ${it.u}</div>`, true);
        }), 2),
        `Step 1: Find missing side. Step 2: Plug both sides into the other formula!`
      );
      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // 4.MG.3.e — Same perimeter/different area & same area/different perimeter
  const SAME_P_PAIRS = [
    [[5, 1], [4, 2]], [[6, 1], [5, 2]], [[6, 1], [4, 3]], [[5, 2], [4, 3]],
    [[7, 1], [5, 3]], [[7, 1], [4, 4]], [[6, 2], [5, 3]], [[6, 2], [4, 4]],
    [[8, 1], [6, 3]], [[8, 1], [5, 4]], [[7, 2], [5, 4]], [[8, 2], [6, 4]],
    [[8, 2], [5, 5]], [[7, 3], [6, 4]], [[9, 1], [6, 4]], [[9, 2], [7, 4]]
  ];
  const SAME_A_PAIRS = [
    [[12, 1], [6, 2]], [[12, 1], [4, 3]], [[6, 2], [4, 3]],
    [[16, 1], [8, 2]], [[8, 2], [4, 4]], [[18, 1], [9, 2]], [[9, 2], [6, 3]],
    [[20, 1], [10, 2]], [[10, 2], [5, 4]], [[24, 1], [12, 2]], [[8, 3], [6, 4]],
    [[12, 2], [6, 4]], [[12, 2], [8, 3]], [[15, 2], [6, 5]], [[10, 3], [6, 5]], [[9, 4], [6, 6]]
  ];

  register({
    code: "4.MG.3.e",
    strand: "MG",
    title: "Same Area or Same Perimeter",
    levels: ["Compare Pairs of Rectangles", "Find the Matching Rectangle", "Maximize & Minimize Area/Perimeter"],
    build(ctx) {
      const l1 = ctx.gen(4, (rng, idx) => {
        const sameP = idx % 2 === 0;
        const pair = rng.pick(sameP ? SAME_P_PAIRS : SAME_A_PAIRS);
        const [[l1, w1], [l2, w2]] = pair;
        if (l1 > 10 || l2 > 10) return null;
        return {
          id: `m3e1_${sameP ? "P" : "A"}_${l1}_${w1}_${l2}_${w2}`,
          sameP, l1, w1, l2, w2,
          A1: l1 * w1, P1: 2 * (l1 + w1), A2: l2 * w2, P2: 2 * (l2 + w2)
        };
      });
      const relOpts = ["Same Perimeter, Different Area", "Same Area, Different Perimeter"];
      l1.forEach((it, i) => ctx.rec(1, i + 1, `(${it.l1}×${it.w1}) vs (${it.l2}×${it.w2})`, relOpts[it.sameP ? 0 : 1]));
      const s1 = sheet(G, ctx, 1, "Same Perimeter or Same Area?", "Comparing Pairs of Rectangles",
        "Find the area and perimeter of both rectangles, then choose how they are related.",
        k => grid(l1.map((it, i) => qcell(i + 1, `Compare Rectangle 1 and Rectangle 2:`,
          `<div class="qrow" style="justify-content:center;gap:10px">` +
          `${fittedRectSvg(it.l1, it.w1, { cs: 11, labelW: `${it.l1}`, labelH: `${it.w1}` })}` +
          `${fittedRectSvg(it.l2, it.w2, { cs: 11, labelW: `${it.l2}`, labelH: `${it.w2}` })}` +
          `</div>` +
          `<div class="qrow" style="font-size:10.5pt">R1: A=${inp(k, String(it.A1), { sm: true, w: "38px" })} P=${inp(k, String(it.P1), { sm: true, w: "38px" })} &nbsp;|&nbsp; R2: A=${inp(k, String(it.A2), { sm: true, w: "38px" })} P=${inp(k, String(it.P2), { sm: true, w: "38px" })}</div>` +
          choice(k, relOpts, it.sameP ? 0 : 1), true)), 2),
        `Rectangles can share the <b>same perimeter</b> with different areas, OR the <b>same area</b> with different perimeters!`
      );

      const l2 = ctx.gen(4, (rng, idx) => {
        const sameP = idx % 2 === 0;
        const pair = rng.pick(sameP ? SAME_P_PAIRS : SAME_A_PAIRS);
        const [[l1, w1], [l2, w2]] = pair;
        const P = 2 * (l1 + w1), A = l1 * w1;
        // Generate 3 clean distractors
        const dists = [];
        const candD = [[l2 + 1, w2], [l2, w2 + 1], [l2 + 2, w2], [Math.max(1, l2 - 1), w2 + 2], [l2 + 1, w2 + 1]];
        for (const [dl, dw] of candD) {
          if (dists.length >= 3) break;
          if (sameP && 2 * (dl + dw) === P) continue;
          if (!sameP && dl * dw === A) continue;
          if ((dl === l1 && dw === w1) || (dl === l2 && dw === w2)) continue;
          const lbl = `${dl} × ${dw}`;
          if (!dists.includes(lbl)) dists.push(lbl);
        }
        if (dists.length < 3) return null;
        const sh = shuffleOpts(rng, [`${l2} × ${w2}`, ...dists], 0);
        return { id: `m3e2_${sameP ? "P" : "A"}_${l1}_${w1}_${l2}_${w2}`, sameP, l1, w1, l2, w2, P, A, opts: sh.opts, ans: sh.correct };
      });
      l2.forEach((it, i) => ctx.rec(2, i + 1, `Rect ${it.l1}×${it.w1}: match ${it.sameP ? `same P=${it.P}` : `same A=${it.A}`}`, `${it.l2} × ${it.w2}`));
      const s2 = sheet(G, ctx, 2, "Matching Same Area or Same Perimeter", "Selecting Equivalent Rectangles",
        "Choose the rectangle that matches the given perimeter or area with different dimensions.",
        k => grid(l2.map((it, i) => qcell(i + 1,
          `A rectangle is <b>${it.l1} × ${it.w1}</b> (${it.sameP ? `P = ${it.P}` : `A = ${it.A}`}). Which different rectangle has the <b>${it.sameP ? "same perimeter" : "same area"}</b>?`,
          choice(k, it.opts, it.ans))), 2),
        `Check every option! Same perimeter → same <b>l + w</b>. Same area → same <b>l × w</b>.`
      );

      // L3: Find the greatest/least area for a fixed perimeter, or least/greatest perimeter for a fixed area
      const l3 = ctx.gen(4, (rng, idx) => {
        if (idx % 2 === 0) {
          const halfP = rng.int(6, 12);
          const P = halfP * 2;
          const maxL = Math.ceil(halfP / 2), maxW = Math.floor(halfP / 2);
          const minL = halfP - 1, minW = 1;
          const wantMax = idx === 0;
          return {
            id: `m3e3p_${P}_${wantMax}`, kind: "fixP", P, wantMax,
            ansA: wantMax ? maxL * maxW : minL * minW,
            dims: wantMax ? `${maxL} × ${maxW}` : `${minL} × ${minW}`
          };
        }
        const A = rng.pick([12, 16, 18, 20, 24, 30, 36]);
        let bestP = 999, bestDims = "";
        for (let w = 1; w * w <= A; w++) {
          if (A % w === 0) {
            const l = A / w, p = 2 * (l + w);
            if (p < bestP) { bestP = p; bestDims = `${l} × ${w}`; }
          }
        }
        const maxP = 2 * (A + 1);
        const wantMin = idx === 1;
        return {
          id: `m3e3a_${A}_${wantMin}`, kind: "fixA", A, wantMin,
          ansP: wantMin ? bestP : maxP,
          dims: wantMin ? bestDims : `${A} × 1`
        };
      });
      l3.forEach((it, i) => {
        if (it.kind === "fixP") ctx.rec(3, i + 1, `Fixed P=${it.P}: ${it.wantMax ? "greatest" : "least"} whole-number area`, `${it.ansA} sq units (${it.dims})`);
        else ctx.rec(3, i + 1, `Fixed A=${it.A}: ${it.wantMin ? "least" : "greatest"} whole-number perimeter`, `${it.ansP} units (${it.dims})`);
      });
      const s3 = sheet(G, ctx, 3, "Exploring Area & Perimeter Limits", "Greatest & Least Possible Measures",
        "Use whole-number side lengths to find the greatest or least possible area or perimeter.",
        k => vlist(l3.map((it, i) => {
          if (it.kind === "fixP") {
            return `<div class="qhead"><span class="qn">${i + 1})</span><span>A rectangle has a <b>perimeter of ${it.P} ft</b> and whole-number side lengths. What is the <b>${it.wantMax ? "GREATEST" : "LEAST"}</b> possible area it can have?</span></div>` +
              `<div class="qrow">${it.wantMax ? "Greatest" : "Least"} Area = ${inp(k, String(it.ansA), { w: "60px" })} sq ft <span class="small">(Dimensions: ${it.wantMax ? "closest to a square" : "width = 1 ft"})</span></div>`;
          }
          return `<div class="qhead"><span class="qn">${i + 1})</span><span>A rectangle has an <b>area of ${it.A} sq m</b> and whole-number side lengths. What is the <b>${it.wantMin ? "LEAST" : "GREATEST"}</b> possible perimeter it can have?</span></div>` +
            `<div class="qrow">${it.wantMin ? "Least" : "Greatest"} Perimeter = ${inp(k, String(it.ansP), { w: "60px" })} m <span class="small">(Hint: test factor pairs of ${it.A})</span></div>`;
        })),
        `For a fixed perimeter, a shape closest to a <b>square</b> gives the greatest area; width = 1 gives the least area!`
      );
      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // 4.MG.3.f — Contextual word problems involving area & perimeter
  register({
    code: "4.MG.3.f",
    strand: "MG",
    title: "Area & Perimeter Word Problems",
    levels: ["Area or Perimeter?", "Real-World Rectangles & Squares", "Multistep Contextual Problems"],
    build(ctx) {
      const l1 = ctx.gen(4, (rng, idx) => {
        const name = rng.pick(NAMES);
        const l = rng.int(6, 15), w = rng.int(4, 11);
        if (l <= w) return null;
        const isArea = idx % 2 === 0;
        const q = isArea
          ? rng.pick([
            `${name} is covering a rectangular floor that is <b>${l} ft long and ${w} ft wide</b> with square carpet tiles. How many square feet of carpet are needed?`,
            `${name} is planting grass seed across a rectangular lawn measuring <b>${l} m by ${w} m</b>. How many square meters of lawn will be covered?`
          ])
          : rng.pick([
            `${name} is putting a wooden border all the way around a rectangular bulletin board that is <b>${l} ft by ${w} ft</b>. How many feet of border are needed?`,
            `${name} is building a fence around a rectangular garden that is <b>${l} m long and ${w} m wide</b>. How many meters of fencing are needed?`
          ]);
        const ans = isArea ? l * w : 2 * (l + w);
        const u = q.includes(" m ") ? "m" : "ft";
        return { id: `m3f1_${isArea ? "A" : "P"}_${l}_${w}`, q, isArea, ans, unit: isArea ? `sq ${u}` : u };
      });
      l1.forEach((it, i) => ctx.rec(1, i + 1, it.q.replace(/<[^>]+>/g, ""), `${it.isArea ? "Area" : "Perimeter"}: ${it.ans} ${it.unit}`));
      const s1 = sheet(G, ctx, 1, "Area or Perimeter Word Problems", "Deciding Which Measure Fits the Context",
        "Decide whether each story asks for Area or Perimeter, then solve.",
        k => vlist(l1.map((it, i) =>
          `<div class="qhead"><span class="qn">${i + 1})</span><span>${it.q}</span></div>` +
          `<div class="qrow">Need: ${choice(k, ["Area", "Perimeter"], it.isArea ? 0 : 1)} &nbsp;|&nbsp; Answer: ${inp(k, String(it.ans), { w: "62px" })} ${it.unit}</div>`
        )),
        `<b>Inside/cover/tile/paint</b> → Area (l × w). &nbsp; <b>Around/fence/border/frame</b> → Perimeter (2l + 2w).`
      );

      const l2 = ctx.gen(4, (rng, idx) => {
        const name = rng.pick(NAMES);
        if (idx === 0) {
          const s = rng.int(7, 16);
          return { id: `m3f2_sq_${s}`, q: `${name} has a <b>square</b> sandbox with each side measuring <b>${s} ft</b>. What are the <b>area</b> and <b>perimeter</b> of the sandbox?`, a1: s * s, a2: 4 * s, u: "ft", both: true };
        }
        if (idx === 1) {
          const l = rng.int(8, 16), w = rng.int(4, 10);
          return { id: `m3f2_missA_${l}_${w}`, q: `A rectangular rug has an area of <b>${l * w} sq ft</b> and a length of <b>${l} ft</b>. How wide is the rug?`, ans: w, u: "ft" };
        }
        if (idx === 2) {
          const l = rng.int(9, 18), w = rng.int(4, 11);
          return { id: `m3f2_missP_${l}_${w}`, q: `${name} uses <b>${2 * (l + w)} in</b> of ribbon to frame a rectangular poster that is <b>${l} in</b> tall. How wide is the poster?`, ans: w, u: "in" };
        }
        const l = rng.int(10, 20), w = rng.int(5, 12);
        return { id: `m3f2_both_${l}_${w}`, q: `A rectangular soccer practice zone is <b>${l} yd long and ${w} yd wide</b>. Find its <b>area</b> and <b>perimeter</b>.`, a1: l * w, a2: 2 * (l + w), u: "yd", both: true };
      });
      l2.forEach((it, i) => ctx.rec(2, i + 1, it.q.replace(/<[^>]+>/g, ""), it.both ? `A=${it.a1} sq ${it.u}, P=${it.a2} ${it.u}` : `${it.ans} ${it.u}`));
      const s2 = sheet(G, ctx, 2, "Real-World Area & Perimeter", "Rectangles, Squares, and Missing Dimensions",
        "Solve each real-world problem carefully. Watch for squares and missing sides.",
        k => vlist(l2.map((it, i) =>
          `<div class="qhead"><span class="qn">${i + 1})</span><span>${it.q}</span></div>` +
          (it.both
            ? `<div class="qrow">Area = ${inp(k, String(it.a1), { w: "60px" })} sq ${it.u} &nbsp;|&nbsp; Perimeter = ${inp(k, String(it.a2), { w: "60px" })} ${it.u}</div>`
            : `<div class="qrow">Answer: ${inp(k, String(it.ans), { w: "64px" })} ${it.u}</div>`)
        )),
        `Draw a quick sketch of the rectangle or square and label every side before solving.`
      );

      const l3 = ctx.gen(4, (rng, idx) => {
        const name = rng.pick(NAMES);
        if (idx === 0) {
          const l = rng.int(8, 15), w = rng.int(5, 10), cost = rng.int(3, 8);
          const p = 2 * (l + w), total = p * cost;
          return { id: `m3f3_cost_${l}_${w}_${cost}`, q: `${name} is fencing a rectangular dog run that is <b>${l} ft by ${w} ft</b>. Fencing costs <b>$${cost} per foot</b>. What is the total cost of the fence?`, ans: `$${total}||${total}`, disp: `$${total}`, unit: "" };
        }
        if (idx === 1) {
          const s = rng.int(6, 12), l = rng.int(7, 14), w = rng.int(4, 10);
          if (s * s === l * w) return null;
          const diff = Math.abs(s * s - l * w);
          return { id: `m3f3_cmp_${s}_${l}_${w}`, q: `Garden A is a <b>${s} m square</b>. Garden B is a <b>${l} m by ${w} m</b> rectangle. How many square meters larger is the bigger garden?`, ans: String(diff), unit: "sq m" };
        }
        if (idx === 2) {
          const l = rng.int(8, 14), w = rng.int(4, 9), P = 2 * (l + w);
          return { id: `m3f3_2s_${l}_${w}`, q: `A rectangular patio has a perimeter of <b>${P} ft</b> and a length of <b>${l} ft</b>. What is the <b>area</b> of the patio?`, ans: String(l * w), unit: "sq ft" };
        }
        const l = rng.int(9, 15), w = rng.int(4, 8), A = l * w;
        return { id: `m3f3_2sA_${l}_${w}`, q: `A rectangular vegetable bed has an area of <b>${A} sq ft</b> and a width of <b>${w} ft</b>. How many feet of edging are needed to go all the way around it?`, ans: String(2 * (l + w)), unit: "ft" };
      });
      l3.forEach((it, i) => ctx.rec(3, i + 1, it.q.replace(/<[^>]+>/g, ""), `${it.disp || it.ans}${it.unit ? " " + it.unit : ""}`));
      const s3 = sheet(G, ctx, 3, "Multistep Area & Perimeter Problems", "Costs, Comparisons, and Two-Step Designs",
        "Solve each multistep problem. Show your two steps clearly on scratch paper.",
        k => vlist(l3.map((it, i) =>
          `<div class="qhead"><span class="qn">${i + 1})</span><span>${it.q}</span></div>` +
          `<div class="qrow">Answer: ${inp(k, it.ans, { disp: it.disp, w: "74px" })} ${it.unit}</div>`
        )),
        `Check what the final question asks for — cost, difference in area, or perimeter after finding a missing side!`
      );
      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // 4.MG.3 (Parent)
  register({
    code: "4.MG.3",
    strand: "MG",
    title: "Area & Perimeter of Rectangles and Squares",
    parent: ["4.MG.3.a", "4.MG.3.b", "4.MG.3.c", "4.MG.3.d", "4.MG.3.e", "4.MG.3.f"],
    levels: ["Models & Formulas", "Rectangles, Squares & Missing Sides", "Same Area/Perimeter & Word Problems"],
    build(ctx) {
      const l1 = ctx.gen(4, (rng, idx) => {
        const sq = idx >= 2;
        const l = rng.int(3, 8), w = sq ? l : rng.int(2, 6);
        if (!sq && l === w) return null;
        return { id: `m3p1_${sq ? "s" : "r"}_${l}_${w}`, sq, l, w, A: l * w, P: 2 * (l + w), u: rng.pick(UNITS_AP) };
      });
      l1.forEach((it, i) => ctx.rec(1, i + 1, `${it.sq ? "Square" : "Rect"} ${it.l}×${it.w}`, `A=${it.A} sq ${it.u}, P=${it.P} ${it.u}`));
      const s1 = sheet(G, ctx, 1, "Area & Perimeter Foundations", "Gridded Rectangles and Squares",
        "Use the grid models and formulas to find the area and perimeter of each shape.",
        k => grid(l1.map((it, i) => qcell(i + 1, `${it.sq ? `Square (${it.l} ${it.u})` : `Rectangle (${it.l} ${it.u} × ${it.w} ${it.u})`}:`,
          `${fittedRectSvg(it.l, it.w, { labelW: `${it.l} ${it.u}`, labelH: it.sq ? "" : `${it.w} ${it.u}` })}` +
          `<div class="qrow">A = ${inp(k, String(it.A), { w: "50px" })} sq ${it.u} &nbsp; P = ${inp(k, String(it.P), { w: "50px" })} ${it.u}</div>`, true)), 2),
        `<b>A = l × w</b> &nbsp;|&nbsp; <b>P = 2l + 2w</b> &nbsp;|&nbsp; Square: <b>A = s × s</b>, <b>P = 4 × s</b>`
      );

      const m2a = ctx.gen(1, rng => { const l = rng.int(9, 17), w = rng.int(4, 8); return { id: `m3p2a_${l}_${w}`, l, w, u: rng.pick(UNITS_AP) }; })[0];
      const m2b = ctx.gen(1, rng => { const s = rng.int(6, 15); return { id: `m3p2b_${s}`, s, u: rng.pick(UNITS_AP) }; })[0];
      const m2c = ctx.gen(1, rng => { const l = rng.int(6, 13), w = rng.int(3, 8); return { id: `m3p2c_${l}_${w}`, l, w, A: l * w, u: rng.pick(UNITS_AP) }; })[0];
      const m2d = ctx.gen(1, rng => { const l = rng.int(7, 14), w = rng.int(3, 8); return { id: `m3p2d_${l}_${w}`, l, w, P: 2 * (l + w), u: rng.pick(UNITS_AP) }; })[0];
      ctx.rec(2, 1, `Rect ${m2a.l}×${m2a.w}`, `A=${m2a.l * m2a.w}, P=${2 * (m2a.l + m2a.w)}`);
      ctx.rec(2, 2, `Square s=${m2b.s}`, `A=${m2b.s * m2b.s}, P=${4 * m2b.s}`);
      ctx.rec(2, 3, `A=${m2c.A}, l=${m2c.l} → w`, `${m2c.w} ${m2c.u}`);
      ctx.rec(2, 4, `P=${m2d.P}, l=${m2d.l} → w`, `${m2d.w} ${m2d.u}`);
      const s2 = sheet(G, ctx, 2, "Area, Perimeter & Missing Sides", "Applying Formulas Without Grids",
        "Compute area, perimeter, or the missing side length for each rectangle or square.",
        k => grid([
          qcell(1, `Rectangle: <b>${m2a.l} ${m2a.u} × ${m2a.w} ${m2a.u}</b>`,
            `${rectGridSvg(6, 3, { cs: 12, noGrid: true, labelW: `${m2a.l} ${m2a.u}`, labelH: `${m2a.w} ${m2a.u}` })}<div class="qrow">A=${inp(k, String(m2a.l * m2a.w), { w: "52px" })} sq ${m2a.u} &nbsp; P=${inp(k, String(2 * (m2a.l + m2a.w)), { w: "52px" })} ${m2a.u}</div>`, true),
          qcell(2, `Square: side = <b>${m2b.s} ${m2b.u}</b>`,
            `${rectGridSvg(4, 4, { cs: 11, noGrid: true, labelW: `${m2b.s} ${m2b.u}` })}<div class="qrow">A=${inp(k, String(m2b.s * m2b.s), { w: "52px" })} sq ${m2b.u} &nbsp; P=${inp(k, String(4 * m2b.s), { w: "52px" })} ${m2b.u}</div>`, true),
          qcell(3, `Area = <b>${m2c.A} sq ${m2c.u}</b>, length = <b>${m2c.l} ${m2c.u}</b>`,
            `${rectGridSvg(6, 3, { cs: 12, noGrid: true, labelW: `${m2c.l} ${m2c.u}`, labelH: "?" })}<div class="qrow">Width = ${inp(k, String(m2c.w), { w: "54px" })} ${m2c.u}</div>`, true),
          qcell(4, `Perimeter = <b>${m2d.P} ${m2d.u}</b>, length = <b>${m2d.l} ${m2d.u}</b>`,
            `${rectGridSvg(6, 3, { cs: 12, noGrid: true, labelW: `${m2d.l} ${m2d.u}`, labelH: "?" })}<div class="qrow">Width = ${inp(k, String(m2d.w), { w: "54px" })} ${m2d.u}</div>`, true)
        ], 2),
        `Find a missing side from Area by dividing (A ÷ l), or from Perimeter by taking (P ÷ 2) − l.`
      );

      const p3 = ctx.gen(4, (rng, idx) => {
        const name = rng.pick(NAMES);
        if (idx === 0) {
          const pair = rng.pick(SAME_P_PAIRS);
          const [[l1, w1], [l2, w2]] = pair;
          return { id: `m3p3_sp_${l1}_${w1}_${l2}_${w2}`, q: `Rectangle 1 is <b>${l1} ft × ${w1} ft</b>. Rectangle 2 has the <b>same perimeter</b> (${2 * (l1 + w1)} ft) and a length of <b>${l2} ft</b>. What is Rectangle 2's <b>area</b>?`, ans: String(l2 * w2), unit: "sq ft" };
        }
        if (idx === 1) {
          const s = rng.int(5, 11);
          return { id: `m3p3_sq_${s}`, q: `A square flower bed has a <b>perimeter of ${4 * s} m</b>. What is the <b>area</b> of the flower bed?`, ans: String(s * s), unit: "sq m" };
        }
        if (idx === 2) {
          const l = rng.int(8, 16), w = rng.int(4, 9), cost = rng.int(2, 6);
          return { id: `m3p3_fn_${l}_${w}_${cost}`, q: `${name} puts fencing around a <b>${l} ft by ${w} ft</b> garden. At <b>$${cost} per foot</b>, how much does the fence cost?`, ans: `$${2 * (l + w) * cost}||${2 * (l + w) * cost}`, disp: `$${2 * (l + w) * cost}`, unit: "" };
        }
        const l = rng.int(9, 14), w = rng.int(4, 8);
        return { id: `m3p3_tl_${l}_${w}`, q: `A rectangular kitchen floor has an area of <b>${l * w} sq ft</b> and width <b>${w} ft</b>. How many feet of baseboard trim are needed around its perimeter?`, ans: String(2 * (l + w)), unit: "ft" };
      });
      p3.forEach((it, i) => ctx.rec(3, i + 1, it.q.replace(/<[^>]+>/g, ""), `${it.disp || it.ans}${it.unit ? " " + it.unit : ""}`));
      const s3 = sheet(G, ctx, 3, "Area & Perimeter Mastery", "Same Perimeter, Reverse Squares, and Word Problems",
        "Solve each two-step area and perimeter problem carefully.",
        k => vlist(p3.map((it, i) =>
          `<div class="qhead"><span class="qn">${i + 1})</span><span>${it.q}</span></div>` +
          `<div class="qrow">Answer: ${inp(k, it.ans, { disp: it.disp, w: "74px" })} ${it.unit}</div>`
        )),
        `Read carefully: decide if you need the missing side first before finding area, perimeter, or cost.`
      );
      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // ================================================================ 4.MG.4.a–e & 4.MG.4
  const GEO_BASICS = [
    { kind: "point", name: "Point", desc: "An exact location in space with no size or endpoints", ep: 0 },
    { kind: "line", name: "Line", desc: "A straight path that extends forever in both directions (0 endpoints)", ep: 0 },
    { kind: "segment", name: "Line Segment", desc: "Part of a line with 2 endpoints and a measurable length", ep: 2 },
    { kind: "ray", name: "Ray", desc: "Starts at 1 endpoint and extends forever in one direction", ep: 1 },
    { kind: "angle", name: "Angle", desc: "Formed by two rays that share a common endpoint (vertex)", ep: 1 }
  ];

  // 4.MG.4.a — Identify & describe points, lines, segments, rays, angles
  register({
    code: "4.MG.4.a",
    strand: "MG",
    title: "Points, Lines, Segments, Rays & Angles",
    levels: ["Identify Basic Figures", "Match Figures to Descriptions", "Analyzing Geometric Features"],
    build(ctx) {
      const l1 = ctx.gen(6, (rng, idx) => {
        const g = GEO_BASICS[idx % 5 === 0 && idx === 5 ? rng.int(1, 4) : idx % 5];
        const pts = rng.pick(LETTER_SETS);
        const tilt = rng.pick([-1, 0, 1]);
        const rev = rng.int(0, 1) === 1;
        const angType = rng.pick(["acute", "right", "obtuse"]);
        return { id: `g4a1_${g.kind}_${pts[0]}${pts[1]}_${tilt}_${idx}`, g, pts, tilt, rev, angType };
      });
      const names = GEO_BASICS.map(x => x.name);
      l1.forEach((it, i) => ctx.rec(1, i + 1, `Identify figure (${it.g.kind})`, it.g.name));
      const s1 = sheet(G, ctx, 1, "Identifying Geometric Figures", "Points, Lines, Line Segments, Rays, and Angles",
        "Look at the arrows and endpoints on each diagram, then circle the correct name.",
        k => grid(l1.map((it, i) => qcell(i + 1, `What figure is shown?`,
          `${geoFigSvg(it.g.kind, it.pts, { tilt: it.tilt, reverse: it.rev, angType: it.angType })}` +
          choice(k, names, names.indexOf(it.g.name)), true)), 2),
        `Arrows mean it goes on forever! 0 arrows = <b>segment</b>, 1 arrow = <b>ray</b>, 2 arrows = <b>line</b>.`
      );

      // L2: 5-pair match() connecting diagrams to descriptions
      const l2Pts = ctx.gen(5, (rng, idx) => {
        const pts = rng.pick(LETTER_SETS);
        return { id: `g4a2_${idx}_${pts[0]}${pts[1]}`, g: GEO_BASICS[idx], pts, tilt: rng.pick([-1, 0, 1]), angType: rng.pick(["acute", "right", "obtuse"]) };
      });
      const m2 = makeMatch(ctx.rng, l2Pts.map(it => ({
        lHtml: geoFigSvg(it.g.kind, it.pts, { w: 112, h: 52, tilt: it.tilt, angType: it.angType }),
        rHtml: `<span style="font-size:10.5pt">${it.g.desc}</span>`,
        lTxt: it.g.name, rTxt: it.g.desc
      })));
      l2Pts.forEach((it, i) => ctx.rec(2, i + 1, `Match ${it.g.name}`, `${"ABCDEFGH"[m2.perm[i]]} (${it.g.desc})`));
      const s2 = sheet(G, ctx, 2, "Describing Geometric Figures", "Matching Figures to Definitions",
        "Connect each geometric figure on the left to its matching description on the right.",
        k => match(k, m2.leftHtml, m2.rightHtml, m2.perm),
        `Check how many endpoints and arrows each figure has before drawing a match line.`
      );

      // L3: True/False & attribute distinctions
      const L3_Q = [
        { q: "Which figure has <b>exact endpoints on both ends</b> so you can measure its length?", opts: ["Line", "Ray", "Line Segment", "Point"], ans: 2 },
        { q: "How is a <b>ray</b> different from a <b>line</b>?", opts: ["A ray has 1 endpoint; a line has 0", "A ray has 2 endpoints; a line has 1", "A ray is curved; a line is straight", "They are identical"], ans: 0 },
        { q: "Two rays that share the same endpoint form an:", opts: ["Edge", "Angle", "Parallel line", "Line segment"], ans: 1 },
        { q: "A beam of light from a flashlight is the best real-world model of a:", opts: ["Point", "Line", "Line Segment", "Ray"], ans: 3 },
        { q: "A taut violin string stretched between two pegs best models a:", opts: ["Line", "Line Segment", "Ray", "Angle"], ans: 1 },
        { q: "Which geometric figure extends forever in <b>two opposite directions</b>?", opts: ["Line", "Ray", "Line Segment", "Angle"], ans: 0 },
        { q: "The tip of a sharpened pencil best represents a:", opts: ["Point", "Line", "Ray", "Segment"], ans: 0 },
        { q: "The corner where two walls meet on a floor plan forms a(n):", opts: ["Line", "Angle", "Ray", "Parallel line"], ans: 1 }
      ];
      const l3 = ctx.fresh(L3_Q, 6, x => "g4a3_" + x.q);
      l3.forEach((it, i) => ctx.rec(3, i + 1, it.q.replace(/<[^>]+>/g, ""), it.opts[it.ans]));
      const s3 = sheet(G, ctx, 3, "Describing & Comparing Figures", "Real-World Models & Geometric Properties",
        "Choose the best answer for each question about points, lines, segments, rays, and angles.",
        k => grid(l3.map((it, i) => qcell(i + 1, it.q, choice(k, it.opts, it.ans))), 2),
        `Think: Does it stop at both ends (segment), start at one point and go on (ray), or go forever both ways (line)?`
      );
      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // 4.MG.4.b — Endpoints and vertices
  register({
    code: "4.MG.4.b",
    strand: "MG",
    title: "Endpoints and Vertices",
    levels: ["Counting Endpoints", "Naming Endpoints & Vertices", "Endpoints & Vertices in Figures"],
    build(ctx) {
      const l1 = ctx.gen(6, (rng, idx) => {
        const kinds = ["line", "segment", "ray", "segment", "ray", "line"];
        const kind = kinds[idx];
        const pts = rng.pick(LETTER_SETS);
        const ep = kind === "line" ? 0 : kind === "ray" ? 1 : 2;
        return { id: `g4b1_${kind}_${pts[0]}${pts[1]}_${idx}`, kind, pts, ep, tilt: rng.pick([-1, 0, 1]), rev: rng.int(0, 1) === 1 };
      });
      l1.forEach((it, i) => ctx.rec(1, i + 1, `How many endpoints in ${it.kind} ${it.pts[0]}${it.pts[1]}?`, String(it.ep)));
      const s1 = sheet(G, ctx, 1, "Counting Endpoints", "Lines, Line Segments, and Rays",
        "Look at each diagram and choose how many endpoints it has.",
        k => grid(l1.map((it, i) => qcell(i + 1, `How many <b>endpoints</b> does this figure have?`,
          `${geoFigSvg(it.kind, it.pts, { tilt: it.tilt, reverse: it.rev })}` +
          choice(k, ["0 endpoints", "1 endpoint", "2 endpoints"], it.ep), true)), 2),
        `Line = <b>0 endpoints</b> &nbsp;|&nbsp; Ray = <b>1 endpoint</b> &nbsp;|&nbsp; Line Segment = <b>2 endpoints</b>.`
      );

      // L2: Name the specific endpoint of a ray or vertex of an angle
      const l2 = ctx.gen(6, (rng, idx) => {
        const pts = rng.pick(LETTER_SETS);
        const isAngle = idx % 2 === 1;
        if (isAngle) {
          const angType = rng.pick(["acute", "right", "obtuse"]);
          return { id: `g4b2_a_${pts[0]}${pts[1]}${pts[2]}_${angType}`, kind: "angle", pts, ans: pts[1], opts: [pts[0], pts[1], pts[2]], angType };
        }
        const rev = rng.int(0, 1) === 1;
        return { id: `g4b2_r_${pts[0]}${pts[1]}_${rev}`, kind: "ray", pts, ans: pts[0], opts: [pts[0], pts[1], "None"], rev, tilt: rng.pick([-1, 0, 1]) };
      });
      l2.forEach((it, i) => ctx.rec(2, i + 1, it.kind === "angle" ? `Vertex of ∠${it.pts[0]}${it.pts[1]}${it.pts[2]}` : `Endpoint of ray ${it.pts[0]}${it.pts[1]}`, `Point ${it.ans}`));
      const s2 = sheet(G, ctx, 2, "Identifying Endpoints & Vertices", "Naming the Exact Point",
        "Name the endpoint of each ray or the vertex of each angle.",
        k => grid(l2.map((it, i) => {
          if (it.kind === "angle") {
            return qcell(i + 1, `Which point is the <b>vertex</b> of this angle?`,
              `${geoFigSvg("angle", it.pts, { angType: it.angType })}` +
              choice(k, it.opts.map(x => `Point ${x}`), 1), true);
          }
          return qcell(i + 1, `Which point is the <b>endpoint</b> of this ray?`,
            `${geoFigSvg("ray", it.pts, { reverse: it.rev, tilt: it.tilt })}` +
            choice(k, [`Point ${it.pts[0]}`, `Point ${it.pts[1]}`, "Both points"], 0), true);
        }), 2),
        `A ray's <b>endpoint</b> is the end WITHOUT an arrow. An angle's <b>vertex</b> is the corner where the two rays meet.`
      );

      // L3: Endpoints & vertices in polygons and angles (typed answers + counts)
      const l3 = ctx.gen(4, (rng, idx) => {
        const pts = rng.pick(LETTER_SETS);
        if (idx === 0) {
          return { id: `g4b3_seg_${pts[0]}${pts[1]}`, kind: "segment", pts, q: `Name <b>both endpoints</b> of this line segment (e.g., A and B):`, ans: `${pts[0]} and ${pts[1]}||${pts[1]} and ${pts[0]}||${pts[0]}, ${pts[1]}||${pts[1]}, ${pts[0]}||${pts[0]}${pts[1]}||${pts[1]}${pts[0]}`, disp: `${pts[0]} and ${pts[1]}` };
        }
        if (idx === 1) {
          const r1 = `${pts[1]}${pts[0]}`, r2 = `${pts[1]}${pts[2]}`;
          const sh = shuffleOpts(rng, [
            `${symHtml("ray", r1)} & ${symHtml("ray", r2)}`,
            `${symHtml("ray", pts[0] + pts[1])} & ${symHtml("ray", pts[2] + pts[1])}`,
            `${symHtml("segment", pts[0] + pts[2])}`
          ], 0);
          return { id: `g4b3_ang_${pts[0]}${pts[1]}${pts[2]}`, kind: "angle", pts, angType: rng.pick(["acute", "right", "obtuse"]), q: `Name the <b>vertex</b> of this angle AND the two rays that form it:`, vAns: pts[1], r1, r2, rayOpts: sh.opts, rayAns: sh.correct };
        }
        const poly = rng.pick([
          { name: "triangle", kind: "triangle", v: 3, s: 3 },
          { name: "pentagon", kind: "pentagon", v: 5, s: 5 },
          { name: "hexagon", kind: "hexagon", v: 6, s: 6 },
          { name: "octagon", kind: "octagon", v: 8, s: 8 }
        ]);
        return { id: `g4b3_p_${poly.name}_${idx}`, kind: "poly", poly };
      });
      l3.forEach((it, i) => {
        if (it.kind === "segment") ctx.rec(3, i + 1, `Endpoints of segment ${it.pts[0]}${it.pts[1]}`, it.disp);
        else if (it.kind === "angle") ctx.rec(3, i + 1, `Vertex & rays of ∠${it.pts[0]}${it.pts[1]}${it.pts[2]}`, `Vertex ${it.vAns}; rays ${it.r1} and ${it.r2}`);
        else ctx.rec(3, i + 1, `Vertices & line-segment sides of ${it.poly.name}`, `${it.poly.v} vertices, ${it.poly.s} segments`);
      });
      const s3 = sheet(G, ctx, 3, "Endpoints & Vertices Mastery", "Segments, Angles, and Polygons",
        "Identify endpoints, vertices, and sides in each geometric figure.",
        k => grid(l3.map((it, i) => {
          if (it.kind === "segment") {
            return qcell(i + 1, it.q, `${geoFigSvg("segment", it.pts, { tilt: 1 })}<div class="qrow">Endpoints: ${inp(k, it.ans, { disp: it.disp, w: "96px" })}</div>`, true);
          }
          if (it.kind === "angle") {
            return qcell(i + 1, it.q, `${geoFigSvg("angle", it.pts, { angType: it.angType })}` +
              `<div class="qrow">Vertex: ${inp(k, it.vAns, { w: "42px" })} &nbsp; Rays: ${choice(k, it.rayOpts, it.rayAns)}</div>`, true);
          }
          return qcell(i + 1, `Count the <b>vertices</b> and <b>line-segment sides</b> of this ${it.poly.name}:`,
            `${shapeSvg(it.poly.kind, { size: 58 })}<div class="qrow">Vertices: ${inp(k, String(it.poly.v), { w: "44px" })} &nbsp; Sides: ${inp(k, String(it.poly.s), { w: "44px" })}</div>`, true);
        }), 2),
        `Rays forming ∠ABC always start at the vertex B: <b>${symHtml("ray", "BA")}</b> and <b>${symHtml("ray", "BC")}</b>.`
      );
      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // 4.MG.4.c — Represent and match points, segments, rays, angles, lines
  register({
    code: "4.MG.4.c",
    strand: "MG",
    title: "Representing Geometric Figures",
    levels: ["Match Names to Diagrams", "Choose the Correct Diagram", "Naming Parts of a Diagram"],
    build(ctx) {
      // L1: 5-pair match()
      const l1 = ctx.gen(5, (rng, idx) => {
        const pts = rng.pick(LETTER_SETS);
        const kinds = ["point", "segment", "ray", "line", "angle"];
        const kind = kinds[idx];
        const label = kind === "point" ? `Point ${pts[0]}`
          : kind === "segment" ? `Line segment ${pts[0]}${pts[1]}`
            : kind === "ray" ? `Ray ${pts[0]}${pts[1]} (endpoint ${pts[0]})`
              : kind === "line" ? `Line ${pts[0]}${pts[1]}`
                : `Angle ${pts[0]}${pts[1]}${pts[2]} (vertex ${pts[1]})`;
        return { id: `g4c1_${kind}_${pts[0]}${pts[1]}_${idx}`, kind, pts, label, tilt: rng.pick([-1, 0, 1]), angType: rng.pick(["acute", "right", "obtuse"]) };
      });
      const m1 = makeMatch(ctx.rng, l1.map(it => ({
        lHtml: `<b>${it.label}</b>`,
        rHtml: geoFigSvg(it.kind, it.pts, { w: 118, h: 54, tilt: it.tilt, angType: it.angType }),
        lTxt: it.label, rTxt: it.kind
      })));
      l1.forEach((it, i) => ctx.rec(1, i + 1, `Match ${it.label}`, "ABCDEFGH"[m1.perm[i]]));
      const s1 = sheet(G, ctx, 1, "Matching Names to Diagrams", "Points, Segments, Rays, Lines, and Angles",
        "Connect each named geometric figure on the left to its diagram on the right.",
        k => match(k, m1.leftHtml, m1.rightHtml, m1.perm),
        `For a ray, the FIRST letter is always its endpoint. For an angle, the MIDDLE letter is always its vertex!`
      );

      // L2: Choose the exact diagram (testing ray direction & angle vertex!)
      const l2 = ctx.gen(4, (rng, idx) => {
        const pts = rng.pick(LETTER_SETS);
        if (idx < 2) {
          // Ray AB vs Ray BA vs Segment AB
          const askA = idx === 0;
          const target = askA ? `Ray ${pts[0]}${pts[1]}` : `Ray ${pts[1]}${pts[0]}`;
          const optsRaw = [
            geoFigSvg("ray", [pts[0], pts[1]], { w: 92, h: 48, reverse: false }),
            geoFigSvg("ray", [pts[1], pts[0]], { w: 92, h: 48, reverse: true }),
            geoFigSvg("segment", [pts[0], pts[1]], { w: 92, h: 48 })
          ];
          const corrOrig = askA ? 0 : 1;
          const sh = shuffleOpts(rng, optsRaw, corrOrig);
          return { id: `g4c2_r_${pts[0]}${pts[1]}_${idx}`, q: `Choose the diagram for <b>${target}</b>:`, opts: sh.opts, ans: sh.correct, ansTxt: target };
        }
        // Angle vertex or line vs segment
        const askLine = idx === 2;
        if (askLine) {
          const target = `Line ${pts[0]}${pts[1]}`;
          const optsRaw = [
            geoFigSvg("line", [pts[0], pts[1]], { w: 92, h: 48 }),
            geoFigSvg("segment", [pts[0], pts[1]], { w: 92, h: 48 }),
            geoFigSvg("ray", [pts[0], pts[1]], { w: 92, h: 48 })
          ];
          const sh = shuffleOpts(rng, optsRaw, 0);
          return { id: `g4c2_l_${pts[0]}${pts[1]}`, q: `Choose the diagram for <b>${target}</b>:`, opts: sh.opts, ans: sh.correct, ansTxt: target };
        }
        const target = `Angle ∠${pts[0]}${pts[1]}${pts[2]} (vertex ${pts[1]})`;
        const optsRaw = [
          geoFigSvg("angle", [pts[0], pts[1], pts[2]], { w: 96, h: 52, angType: "acute" }),
          geoFigSvg("angle", [pts[1], pts[0], pts[2]], { w: 96, h: 52, angType: "acute" }),
          geoFigSvg("angle", [pts[0], pts[2], pts[1]], { w: 96, h: 52, angType: "acute" })
        ];
        const sh = shuffleOpts(rng, optsRaw, 0);
        return { id: `g4c2_a_${pts[0]}${pts[1]}${pts[2]}`, q: `Choose the diagram for <b>${target}</b>:`, opts: sh.opts, ans: sh.correct, ansTxt: target };
      });
      l2.forEach((it, i) => ctx.rec(2, i + 1, it.q.replace(/<[^>]+>/g, ""), `Option ${it.ans + 1} (${it.ansTxt})`));
      const s2 = sheet(G, ctx, 2, "Choosing the Exact Diagram", "Ray Direction, Angle Vertex, and Arrows",
        "Check endpoints, arrows, and vertex letters carefully. Circle the matching diagram.",
        k => grid(l2.map((it, i) => qcell(i + 1, it.q, choice(k, it.opts, it.ans), true)), 2),
        `<b>Ray AB</b> starts at A and passes through B. <b>Ray BA</b> starts at B and passes through A!`
      );

      // L3: Multi-select valid names for a shown figure!
      const l3 = ctx.gen(4, (rng, idx) => {
        const pts = rng.pick(LETTER_SETS);
        const [a, b, c] = pts;
        if (idx === 0) {
          const opts = [`Line ${a}${b}`, `Line ${b}${a}`, `Segment ${a}${b}`, `Ray ${a}${b}`];
          return { id: `g4c3_l_${a}${b}`, kind: "line", pts, q: `Select <b>ALL</b> correct names for this figure:`, opts, ans: [0, 1], ansTxt: `Line ${a}${b}, Line ${b}${a}` };
        }
        if (idx === 1) {
          const opts = [`Segment ${a}${b}`, `Segment ${b}${a}`, `Line ${a}${b}`, `Ray ${b}${a}`];
          return { id: `g4c3_s_${a}${b}`, kind: "segment", pts, q: `Select <b>ALL</b> correct names for this figure:`, opts, ans: [0, 1], ansTxt: `Segment ${a}${b}, Segment ${b}${a}` };
        }
        if (idx === 2) {
          const opts = [`Ray ${a}${b}`, `Ray ${b}${a}`, `Line ${a}${b}`, `Segment ${a}${b}`];
          return { id: `g4c3_r_${a}${b}`, kind: "ray", pts, q: `Select <b>ALL</b> correct names for this figure:`, opts, ans: [0], ansTxt: `Ray ${a}${b} only` };
        }
        const opts = [`∠${a}${b}${c}`, `∠${c}${b}${a}`, `∠${b}`, `∠${b}${a}${c}`];
        return { id: `g4c3_a_${a}${b}${c}`, kind: "angle", pts, q: `Select <b>ALL</b> valid names for this angle:`, opts, ans: [0, 1, 2], ansTxt: `∠${a}${b}${c}, ∠${c}${b}${a}, ∠${b}` };
      });
      l3.forEach((it, i) => ctx.rec(3, i + 1, `${it.kind}: select all valid names`, it.ansTxt));
      const s3 = sheet(G, ctx, 3, "Multiple Ways to Name Figures", "Select ALL Valid Names",
        "Select EVERY valid name for each geometric figure shown.",
        k => grid(l3.map((it, i) => qcell(i + 1, it.q,
          `${geoFigSvg(it.kind, it.pts, { angType: "acute" })}${choice(k, it.opts, it.ans, true)}`, true)), 2),
        `Lines & segments can be named in either order (AB or BA). Rays MUST start with the endpoint! Angles put the vertex in the middle.`
      );
      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // 4.MG.4.d — Parallel, perpendicular, and intersecting lines/segments
  register({
    code: "4.MG.4.d",
    strand: "MG",
    title: "Parallel, Perpendicular & Intersecting Lines",
    levels: ["Classify Line Pairs", "Line Relationships in Shapes", "Real-World & Reasoning"],
    build(ctx) {
      const relOpts = ["Parallel", "Perpendicular", "Intersecting (not ⊥)"];
      const l1 = ctx.gen(6, (rng, idx) => {
        const kinds = ["parallel", "perpendicular", "intersecting", "parallel", "perpendicular", "intersecting"];
        const kind = kinds[idx];
        const pts = rng.pick(LETTER_SETS);
        const ans = kind === "parallel" ? 0 : kind === "perpendicular" ? 1 : 2;
        return { id: `g4d1_${kind}_${pts[0]}${pts[1]}_${idx}`, kind, pts, ans, tilt: rng.pick([-1, 0, 1]), vertical: idx === 3 && rng.int(0, 1) === 1 };
      });
      l1.forEach((it, i) => ctx.rec(1, i + 1, `Classify line pair (${it.kind})`, relOpts[it.ans]));
      const s1 = sheet(G, ctx, 1, "Parallel, Perpendicular & Intersecting Lines", "Classifying Pairs of Lines",
        "Look at how each pair of lines meets (or never meets). Circle the best description.",
        k => grid(l1.map((it, i) => qcell(i + 1, `How are these lines related?`,
          `${geoFigSvg(it.kind, it.pts, { tilt: it.tilt, vertical: it.vertical })}${choice(k, relOpts, it.ans)}`, true)), 2),
        `<b>Parallel (∥)</b>: never cross. &nbsp; <b>Perpendicular (⊥)</b>: cross at a 90° right angle. &nbsp; <b>Intersecting</b>: cross at a point.`
      );

      // L2: Line relationships inside labeled polygons (quadSvg)
      const l2 = ctx.gen(4, (rng, idx) => {
        const pts = rng.pick(LETTER_SETS).slice(0, 4);
        const [A, B, C, D] = pts;
        const specs = [
          { kind: "rectangle", q: `How are sides <b>${A}${B}</b> and <b>${D}${C}</b> related?`, ans: 0 },
          { kind: "rectangle", q: `How are sides <b>${A}${B}</b> and <b>${B}${C}</b> related?`, ans: 1 },
          { kind: "trapezoid", q: `How are sides <b>${A}${B}</b> and <b>${D}${C}</b> related?`, ans: 0 },
          { kind: "trapezoid", q: `How are sides <b>${A}${D}</b> and <b>${D}${C}</b> related?`, ans: 2 },
          { kind: "square", q: `How are sides <b>${B}${C}</b> and <b>${C}${D}</b> related?`, ans: 1 },
          { kind: "parallelogram", q: `How are sides <b>${A}${D}</b> and <b>${B}${C}</b> related?`, ans: 0 },
          { kind: "right_trapezoid", q: `How are sides <b>${A}${D}</b> and <b>${D}${C}</b> related?`, ans: 1 }
        ];
        const sp = specs[(idx * 2 + rng.int(0, 1)) % specs.length];
        return { id: `g4d2_${sp.kind}_${A}${B}_${idx}`, pts, ...sp };
      });
      l2.forEach((it, i) => ctx.rec(2, i + 1, `${it.kind}: ${it.q.replace(/<[^>]+>/g, "")}`, relOpts[it.ans]));
      const s2 = sheet(G, ctx, 2, "Line Segments Inside Polygons", "Parallel, Perpendicular, and Intersecting Sides",
        "Inspect the labeled sides of each polygon and choose how the named sides are related.",
        k => grid(l2.map((it, i) => qcell(i + 1, it.q,
          `${quadSvg(it.kind, it.pts, { showArrows: true })}${choice(k, relOpts, it.ans)}`, true)), 2),
        `Matching green arrows show <b>parallel</b> sides. A blue corner square shows <b>perpendicular</b> sides.`
      );

      // L3: Real-world & conceptual reasoning
      const L3_D = [
        { q: "Two straight railroad tracks running side by side model:", opts: ["Parallel lines", "Perpendicular lines", "Intersecting rays", "A right angle"], ans: 0 },
        { q: "The corner of a rectangular picture frame models:", opts: ["Parallel segments", "Perpendicular segments", "Non-intersecting lines", "An obtuse angle"], ans: 1 },
        { q: "The letter <b>X</b> best models:", opts: ["Parallel segments", "Intersecting segments", "A single ray", "Zero endpoints"], ans: 1 },
        { q: "The letter <b>T</b> best models:", opts: ["Parallel segments", "Perpendicular segments", "No intersection", "An obtuse angle"], ans: 1 },
        { q: "The letter <b>H</b> has vertical sides that are:", opts: ["Parallel", "Perpendicular", "Intersecting", "Curved"], ans: 0 },
        { q: "Is the statement true? <b>“Every pair of perpendicular lines is also intersecting.”</b>", opts: ["True — they cross at 90°", "False — they never cross"], ans: 0 },
        { q: "Is the statement true? <b>“Two parallel lines in the same plane will eventually meet.”</b>", opts: ["True", "False — they stay the same distance apart"], ans: 1 },
        { q: "The opposite edges of a ruler are best described as:", opts: ["Parallel segments", "Perpendicular segments", "Intersecting rays", "Vertices"], ans: 0 }
      ];
      const l3 = ctx.fresh(L3_D, 6, x => "g4d3_" + x.q);
      l3.forEach((it, i) => ctx.rec(3, i + 1, it.q.replace(/<[^>]+>/g, ""), it.opts[it.ans]));
      const s3 = sheet(G, ctx, 3, "Line Relationships in the Real World", "Reasoning About Parallel, Perpendicular & Intersecting",
        "Read each real-world example or geometry statement and select the best answer.",
        k => grid(l3.map((it, i) => qcell(i + 1, it.q, choice(k, it.opts, it.ans))), 2),
        `Remember: <b>Perpendicular</b> is a special kind of <b>intersecting</b> where the lines form a 90° right angle.`
      );
      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // 4.MG.4.e — Symbolic notation
  register({
    code: "4.MG.4.e",
    strand: "MG",
    title: "Geometric Symbolic Notation",
    levels: ["Match Symbols to Diagrams", "Choose the Symbolic Notation", "Complete ∥ and ⊥ Statements"],
    build(ctx) {
      // L1: 5-pair match()
      const l1 = ctx.gen(5, (rng, idx) => {
        const pts = rng.pick(LETTER_SETS);
        const kinds = ["line", "segment", "ray", "parallel", "perpendicular"];
        const kind = kinds[idx];
        const sym = kind === "line" ? symHtml("line", pts[0] + pts[1])
          : kind === "segment" ? symHtml("segment", pts[0] + pts[1])
            : kind === "ray" ? symHtml("ray", pts[0] + pts[1])
              : kind === "parallel" ? `${symHtml("line", pts[0] + pts[1])} <b>∥</b> ${symHtml("line", pts[2] + pts[3])}`
                : `${symHtml("line", pts[0] + pts[1])} <b>⊥</b> ${symHtml("line", pts[2] + pts[3])}`;
        const plain = kind === "line" ? `line ${pts[0]}${pts[1]}`
          : kind === "segment" ? `seg ${pts[0]}${pts[1]}`
            : kind === "ray" ? `ray ${pts[0]}${pts[1]}`
              : kind === "parallel" ? `${pts[0]}${pts[1]} ∥ ${pts[2]}${pts[3]}` : `${pts[0]}${pts[1]} ⊥ ${pts[2]}${pts[3]}`;
        return { id: `g4e1_${kind}_${pts[0]}${pts[1]}_${idx}`, kind, pts, sym, plain };
      });
      const m1 = makeMatch(ctx.rng, l1.map(it => ({
        lHtml: `<span style="font-size:13pt">${it.sym}</span>`,
        rHtml: geoFigSvg(it.kind, it.pts, { w: 120, h: 54 }),
        lTxt: it.plain, rTxt: it.kind
      })));
      l1.forEach((it, i) => ctx.rec(1, i + 1, `Match ${it.plain}`, "ABCDEFGH"[m1.perm[i]]));
      const s1 = sheet(G, ctx, 1, "Matching Symbolic Notation", "Lines, Segments, Rays, ∥, and ⊥",
        "Match each symbolic notation on the left to its geometric diagram on the right.",
        k => match(k, m1.leftHtml, m1.rightHtml, m1.perm),
        `${symHtml("line", "AB")} = line &nbsp;|&nbsp; ${symHtml("segment", "AB")} = segment &nbsp;|&nbsp; ${symHtml("ray", "AB")} = ray &nbsp;|&nbsp; <b>∥</b> = parallel &nbsp;|&nbsp; <b>⊥</b> = perpendicular`
      );

      // L2: Choose correct symbolic notation
      const l2 = ctx.gen(6, (rng, idx) => {
        const pts = rng.pick(LETTER_SETS);
        const [a, b, c, d] = pts;
        const kinds = ["segment", "ray", "line", "angle", "parallel", "perpendicular"];
        const kind = kinds[idx];
        let optsRaw, ansTxt;
        if (kind === "segment") {
          optsRaw = [symHtml("segment", a + b), symHtml("line", a + b), symHtml("ray", a + b)];
          ansTxt = `segment ${a}${b}`;
        } else if (kind === "ray") {
          optsRaw = [symHtml("ray", a + b), symHtml("ray", b + a), symHtml("segment", a + b)];
          ansTxt = `ray ${a}${b}`;
        } else if (kind === "line") {
          optsRaw = [symHtml("line", a + b), symHtml("segment", a + b), symHtml("ray", a + b)];
          ansTxt = `line ${a}${b}`;
        } else if (kind === "angle") {
          optsRaw = [symHtml("angle", a + b + c), symHtml("angle", b + a + c), symHtml("angle", a + c + b)];
          ansTxt = `∠${a}${b}${c}`;
        } else if (kind === "parallel") {
          optsRaw = [
            `${symHtml("line", a + b)} ∥ ${symHtml("line", c + d)}`,
            `${symHtml("line", a + b)} ⊥ ${symHtml("line", c + d)}`
          ];
          ansTxt = `${a}${b} ∥ ${c}${d}`;
        } else {
          optsRaw = [
            `${symHtml("line", a + b)} ⊥ ${symHtml("line", c + d)}`,
            `${symHtml("line", a + b)} ∥ ${symHtml("line", c + d)}`
          ];
          ansTxt = `${a}${b} ⊥ ${c}${d}`;
        }
        const sh = shuffleOpts(rng, optsRaw, 0);
        return { id: `g4e2_${kind}_${a}${b}_${idx}`, kind, pts, opts: sh.opts, ans: sh.correct, ansTxt };
      });
      l2.forEach((it, i) => ctx.rec(2, i + 1, `Symbolic notation for ${it.kind}`, it.ansTxt));
      const s2 = sheet(G, ctx, 2, "Writing Symbolic Notation", "Choosing Exact Symbols for Diagrams",
        "Circle the correct symbolic notation for each geometric diagram.",
        k => grid(l2.map((it, i) => qcell(i + 1, `Select the correct symbolic notation:`,
          `${geoFigSvg(it.kind, it.pts, { angType: "acute" })}${choice(k, it.opts, it.ans)}`, true)), 2),
        `Check the symbol on top of the letters AND the order of letters for rays and angles!`
      );

      // L3: Complete ∥ or ⊥ with cmp() inside labeled polygons & multi-select valid notation
      const l3 = ctx.gen(4, (rng, idx) => {
        const pts = rng.pick(LETTER_SETS).slice(0, 4);
        const [A, B, C, D] = pts;
        const specs = [
          { kind: "rectangle", s1: A + B, s2: D + C, sym: "∥" },
          { kind: "rectangle", s1: A + B, s2: B + C, sym: "⊥" },
          { kind: "square", s1: A + D, s2: D + C, sym: "⊥" },
          { kind: "right_trapezoid", s1: A + B, s2: D + C, sym: "∥" },
          { kind: "right_trapezoid", s1: A + D, s2: D + C, sym: "⊥" },
          { kind: "parallelogram", s1: A + D, s2: B + C, sym: "∥" }
        ];
        const sp = specs[(idx + rng.int(0, 2)) % specs.length];
        return { id: `g4e3_${sp.kind}_${sp.s1}_${sp.s2}_${idx}`, pts, ...sp };
      });
      l3.forEach((it, i) => ctx.rec(3, i + 1, `${it.kind}: seg ${it.s1} ___ seg ${it.s2}`, it.sym));
      const s3 = sheet(G, ctx, 3, "Using ∥ and ⊥ Symbols", "Symbolic Relationships in Polygons",
        "Click the circle to choose <b>∥</b> (parallel) or <b>⊥</b> (perpendicular) to make each symbolic statement true.",
        k => grid(l3.map((it, i) => qcell(i + 1, `Complete the symbolic statement:`,
          `${quadSvg(it.kind, it.pts, { showArrows: true })}` +
          `<div class="qrow" style="font-size:14pt">${symHtml("segment", it.s1)} ${cmp(k, it.sym, "∥,⊥")} ${symHtml("segment", it.s2)}</div>`, true)), 2),
        `<b>∥</b> means parallel (never cross). &nbsp; <b>⊥</b> means perpendicular (meet at a 90° right angle).`
      );
      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // 4.MG.4 (Parent)
  register({
    code: "4.MG.4",
    strand: "MG",
    title: "Lines, Rays, Angles, ∥ and ⊥",
    parent: ["4.MG.4.a", "4.MG.4.b", "4.MG.4.c", "4.MG.4.d", "4.MG.4.e"],
    levels: ["Identify Figures & Lines", "Endpoints, Vertices & Symbols", "Mixed Geometry Mastery"],
    build(ctx) {
      const l1 = ctx.gen(6, (rng, idx) => {
        const pts = rng.pick(LETTER_SETS);
        const kinds = ["point", "segment", "ray", "line", "parallel", "perpendicular"];
        const kind = kinds[idx];
        const isRel = idx >= 4;
        const opts = isRel ? ["Parallel", "Perpendicular", "Intersecting"] : ["Point", "Line", "Line Segment", "Ray"];
        const ans = isRel ? (kind === "parallel" ? 0 : 1) : (kind === "point" ? 0 : kind === "line" ? 1 : kind === "segment" ? 2 : 3);
        return { id: `g4p1_${kind}_${pts[0]}${pts[1]}`, kind, pts, opts, ans, tilt: rng.pick([-1, 0, 1]) };
      });
      l1.forEach((it, i) => ctx.rec(1, i + 1, `Identify ${it.kind}`, it.opts[it.ans]));
      const s1 = sheet(G, ctx, 1, "Geometry Foundations", "Points, Lines, Segments, Rays, ∥ & ⊥",
        "Identify each geometric figure or line relationship.",
        k => grid(l1.map((it, i) => qcell(i + 1, `Identify the diagram:`,
          `${geoFigSvg(it.kind, it.pts, { tilt: it.tilt })}${choice(k, it.opts, it.ans)}`, true)), 2),
        `Watch for arrows, endpoints, and right-angle squares!`
      );

      const l2 = ctx.gen(4, (rng, idx) => {
        const pts = rng.pick(LETTER_SETS);
        const [a, b, c, d] = pts;
        if (idx === 0) return { id: `g4p2_0_${a}${b}`, kind: "ray", pts, q: `Which point is the <b>endpoint</b> of this ray?`, opts: [`Point ${a}`, `Point ${b}`, "None"], ans: 0 };
        if (idx === 1) return { id: `g4p2_1_${a}${b}${c}`, kind: "angle", pts, q: `Select the correct name for this angle:`, opts: [symHtml("angle", a + b + c), symHtml("angle", b + a + c), symHtml("angle", a + c + b)], ans: 0 };
        if (idx === 2) return { id: `g4p2_2_${a}${b}`, kind: "segment", pts, q: `Select the correct symbolic notation:`, opts: [symHtml("segment", a + b), symHtml("line", a + b), symHtml("ray", a + b)], ans: 0 };
        return { id: `g4p2_3_${a}${b}${c}${d}`, kind: "perpendicular", pts, q: `Select the true symbolic statement:`, opts: [`${symHtml("line", a + b)} ⊥ ${symHtml("line", c + d)}`, `${symHtml("line", a + b)} ∥ ${symHtml("line", c + d)}`], ans: 0 };
      }).map(it => {
        const sh = shuffleOpts(ctx.rng, it.opts, it.ans);
        return { ...it, opts: sh.opts, ans: sh.correct };
      });
      l2.forEach((it, i) => ctx.rec(2, i + 1, it.q.replace(/<[^>]+>/g, ""), it.opts[it.ans].replace(/<[^>]+>/g, "")));
      const s2 = sheet(G, ctx, 2, "Endpoints, Vertices & Symbolic Notation", "Reading and Writing Geometric Symbols",
        "Answer each question using the labeled geometric diagrams.",
        k => grid(l2.map((it, i) => qcell(i + 1, it.q,
          `${geoFigSvg(it.kind, it.pts, { angType: "right" })}${choice(k, it.opts, it.ans)}`, true)), 2),
        `Angle vertex goes in the middle (∠ABC → vertex B). Ray starts at its endpoint first.`
      );

      const l3 = ctx.gen(4, (rng, idx) => {
        const pts = rng.pick(LETTER_SETS).slice(0, 4);
        const [A, B, C, D] = pts;
        if (idx < 2) {
          const isPar = idx === 0;
          const kind = isPar ? "parallelogram" : "rectangle";
          const s1 = isPar ? A + B : A + B, s2 = isPar ? D + C : B + C;
          return { id: `g4p3_c_${kind}_${A}${B}`, type: "cmp", kind, pts, s1, s2, sym: isPar ? "∥" : "⊥" };
        }
        if (idx === 2) {
          return { id: `g4p3_m_${A}${B}`, type: "multi", kind: "line", pts, q: `Select <b>ALL</b> valid notations for this line:`, opts: [symHtml("line", A + B), symHtml("line", B + A), symHtml("segment", A + B), symHtml("ray", A + B)], ans: [0, 1], ansTxt: `line ${A}${B}, line ${B}${A}` };
        }
        return { id: `g4p3_m2_${A}${B}${C}`, type: "multi", kind: "angle", pts, q: `Select <b>ALL</b> valid names for this angle:`, opts: [`∠${A}${B}${C}`, `∠${C}${B}${A}`, `∠${B}`, `∠${A}${C}${B}`], ans: [0, 1, 2], ansTxt: `∠${A}${B}${C}, ∠${C}${B}${A}, ∠${B}` };
      });
      l3.forEach((it, i) => ctx.rec(3, i + 1, it.type === "cmp" ? `${it.s1} ___ ${it.s2}` : it.q.replace(/<[^>]+>/g, ""), it.type === "cmp" ? it.sym : it.ansTxt));
      const s3 = sheet(G, ctx, 3, "Lines, Angles & Notation Mastery", "Applying ∥, ⊥, and Multi-Select Naming",
        "Complete the ∥ or ⊥ statements and select ALL valid symbolic notations.",
        k => grid(l3.map((it, i) => {
          if (it.type === "cmp") {
            return qcell(i + 1, `Choose <b>∥</b> or <b>⊥</b>:`,
              `${quadSvg(it.kind, it.pts, { showArrows: true })}<div class="qrow" style="font-size:14pt">${symHtml("segment", it.s1)} ${cmp(k, it.sym, "∥,⊥")} ${symHtml("segment", it.s2)}</div>`, true);
          }
          return qcell(i + 1, it.q, `${geoFigSvg(it.kind, it.pts, { angType: "obtuse" })}${choice(k, it.opts, it.ans, true)}`, true);
        }), 2),
        `Both ${symHtml("line", "AB")} and ${symHtml("line", "BA")} name the same line; ∠ABC, ∠CBA, and ∠B name the same angle.`
      );
      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // ================================================================ 4.MG.5.a–f & 4.MG.5
  // Virginia 2023 SOL Grade 4 Quadrilateral Definitions (exclusive trapezoid: EXACTLY 1 pair of parallel sides)
  const QUAD_DEFS = [
    { kind: "parallelogram", name: "Parallelogram", def: "A quadrilateral with two pairs of opposite parallel sides" },
    { kind: "rectangle", name: "Rectangle", def: "A parallelogram with four right angles" },
    { kind: "square", name: "Square", def: "A parallelogram with four right angles AND four congruent sides" },
    { kind: "rhombus", name: "Rhombus", def: "A parallelogram with four congruent sides" },
    { kind: "trapezoid", name: "Trapezoid", def: "A quadrilateral with exactly one pair of parallel sides" }
  ];

  // 4.MG.5.a — Definitions of quadrilaterals
  register({
    code: "4.MG.5.a",
    strand: "MG",
    title: "Defining Quadrilaterals",
    levels: ["Match Shapes to Definitions", "Identify from Attributes", "Always, Sometimes, or Never"],
    build(ctx) {
      // L1: 5-pair match()
      const m1 = makeMatch(ctx.rng, QUAD_DEFS.map(q => ({
        lHtml: `<div style="display:flex;align-items:center;gap:6px">${quadSvg(q.kind, ["", "", "", ""], { w: 78, h: 48, showVerts: false, showArrows: true })}<b>${q.name}</b></div>`,
        rHtml: `<span style="font-size:10.5pt">${q.def}</span>`,
        lTxt: q.name, rTxt: q.def
      })));
      QUAD_DEFS.forEach((q, i) => ctx.rec(1, i + 1, `Definition of ${q.name}`, `${"ABCDEFGH"[m1.perm[i]]} (${q.def})`));
      const s1 = sheet(G, ctx, 1, "Quadrilateral Definitions", "Parallelogram, Rectangle, Square, Rhombus, Trapezoid",
        "Match each special quadrilateral on the left to its Virginia SOL definition on the right.",
        k => match(k, m1.leftHtml, m1.rightHtml, m1.perm),
        `In Virginia SOL, a <b>trapezoid</b> has <b>exactly one</b> pair of parallel sides, while a <b>parallelogram</b> has <b>two</b> pairs.`
      );

      // L2: Clue → choose quadrilateral
      const CLUES = [
        { q: "I have 4 congruent sides and 2 pairs of parallel sides, with NO right angles. Best name?", ans: 3 },
        { q: "I have 4 right angles, 2 pairs of parallel sides, and opposite sides equal (not all 4 equal). Best name?", ans: 1 },
        { q: "I have 4 right angles AND 4 congruent sides. Most specific name?", ans: 2 },
        { q: "I am a quadrilateral with EXACTLY ONE pair of parallel sides. What am I?", ans: 4 },
        { q: "I have 2 pairs of parallel sides, no right angles, and adjacent sides are NOT equal. Best name?", ans: 0 },
        { q: "I am BOTH a rectangle AND a rhombus. What am I?", ans: 2 },
        { q: "My top and bottom sides are parallel, and my left and right sides are NOT parallel. What am I?", ans: 4 },
        { q: "All 4 of my sides measure 6 cm, and my angles are 60° and 120°. What am I?", ans: 3 },
        { q: "My opposite sides are parallel and equal (9 in and 4 in), and every corner is 90°. What am I?", ans: 1 }
      ];
      const qNames = QUAD_DEFS.map(x => x.name);
      const l2 = ctx.fresh(CLUES, 6, x => "q5a2_" + x.q);
      l2.forEach((it, i) => ctx.rec(2, i + 1, it.q, qNames[it.ans]));
      const s2 = sheet(G, ctx, 2, "Naming Quadrilaterals from Clues", "Identifying Special Quadrilaterals",
        "Read each set of properties carefully and circle the most specific quadrilateral name.",
        k => grid(l2.map((it, i) => qcell(i + 1, it.q, choice(k, qNames, it.ans))), 2),
        `Check 3 clues: (1) How many pairs of parallel sides? (2) Four right angles? (3) Four congruent sides?`
      );

      // L3: Always / Sometimes / Never
      const ASN = [
        { q: "A <b>square</b> is _______ a <b>rectangle</b>.", ans: 0, why: "4 right angles & parallel sides" },
        { q: "A <b>square</b> is _______ a <b>rhombus</b>.", ans: 0, why: "4 congruent sides" },
        { q: "A <b>rectangle</b> is _______ a <b>square</b>.", ans: 1, why: "only if all 4 sides are equal" },
        { q: "A <b>rhombus</b> is _______ a <b>square</b>.", ans: 1, why: "only if it has 4 right angles" },
        { q: "A <b>parallelogram</b> is _______ a <b>rectangle</b>.", ans: 1, why: "only if it has 4 right angles" },
        { q: "A <b>rectangle</b> is _______ a <b>parallelogram</b>.", ans: 0, why: "opposite sides are parallel" },
        { q: "A <b>rhombus</b> is _______ a <b>parallelogram</b>.", ans: 0, why: "opposite sides are parallel" },
        { q: "A <b>trapezoid</b> is _______ a <b>parallelogram</b>.", ans: 2, why: "trapezoid has exactly 1 pair ∥" },
        { q: "A <b>square</b> is _______ a <b>trapezoid</b>.", ans: 2, why: "square has 2 pairs ∥, not 1" },
        { q: "A <b>quadrilateral</b> is _______ a <b>square</b>.", ans: 1, why: "only special quads are squares" }
      ];
      const asnOpts = ["Always", "Sometimes", "Never"];
      const l3 = ctx.fresh(ASN, 6, x => "q5a3_" + x.q);
      l3.forEach((it, i) => ctx.rec(3, i + 1, it.q.replace(/<[^>]+>/g, ""), asnOpts[it.ans], it.why));
      const s3 = sheet(G, ctx, 3, "Quadrilateral Hierarchy", "Always, Sometimes, or Never True?",
        "Use the properties of quadrilaterals to decide whether each statement is Always, Sometimes, or Never true.",
        k => grid(l3.map((it, i) => qcell(i + 1, it.q, choice(k, asnOpts, it.ans))), 2),
        `Every <b>Square</b> is a Rectangle, a Rhombus, and a Parallelogram — but NOT every Rectangle is a Square!`
      );
      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // 4.MG.5.b — Points, line segments, angles, and vertices in quadrilaterals
  register({
    code: "4.MG.5.b",
    strand: "MG",
    title: "Parts of Quadrilaterals",
    levels: ["Vertices, Sides & Angles", "Opposite & Adjacent Parts", "Naming All Parts"],
    build(ctx) {
      const kinds = ["rectangle", "square", "parallelogram", "trapezoid", "rhombus"];
      const l1 = ctx.gen(4, (rng, idx) => {
        const pts = rng.pick(LETTER_SETS).slice(0, 4);
        const kind = kinds[(idx + rng.int(0, 2)) % kinds.length];
        return { id: `q5b1_${kind}_${pts.join("")}`, kind, pts };
      });
      l1.forEach((it, i) => ctx.rec(1, i + 1, `Quad ${it.pts.join("")}: count vertices, sides, angles`, `4 vertices, 4 sides, 4 angles`));
      const s1 = sheet(G, ctx, 1, "Points, Segments, Angles & Vertices", "Counting and Naming Parts of Quadrilaterals",
        "Inspect each labeled quadrilateral and identify its vertices, sides, and angles.",
        k => grid(l1.map((it, i) => {
          const [A, B, C, D] = it.pts;
          return qcell(i + 1, `Quadrilateral <b>${A}${B}${C}${D}</b>:`,
            `${quadSvg(it.kind, it.pts, { marks: false })}` +
            `<div class="qrow">Vertices: ${inp(k, "4", { w: "36px" })} &nbsp; Sides: ${inp(k, "4", { w: "36px" })} &nbsp; Angles: ${inp(k, "4", { w: "36px" })}</div>` +
            `<div class="qrow">Which is a side? ${choice(k, [symHtml("segment", A + B), symHtml("segment", A + C), symHtml("segment", B + D)], 0)}</div>`, true);
        }), 2),
        `Sides connect <b>adjacent</b> vertices around the outside (AB, BC, CD, DA). AC and BD are diagonals, not sides!`
      );

      // L2: Identify opposite side, adjacent side, or angle vertex
      const l2 = ctx.gen(4, (rng, idx) => {
        const pts = rng.pick(LETTER_SETS).slice(0, 4);
        const [A, B, C, D] = pts;
        const kind = kinds[(idx + rng.int(0, 2)) % kinds.length];
        let q, optsRaw, ansTxt;
        if (idx === 0) {
          q = `Which side is <b>opposite</b> ${symHtml("segment", A + B)}?`;
          optsRaw = [symHtml("segment", D + C), symHtml("segment", B + C), symHtml("segment", A + D)];
          ansTxt = `segment ${D}${C}`;
        } else if (idx === 1) {
          q = `Which side is <b>opposite</b> ${symHtml("segment", A + D)}?`;
          optsRaw = [symHtml("segment", B + C), symHtml("segment", A + B), symHtml("segment", D + C)];
          ansTxt = `segment ${B}${C}`;
        } else if (idx === 2) {
          q = `Which vertex is <b>opposite</b> vertex <b>${A}</b>?`;
          optsRaw = [`Vertex ${C}`, `Vertex ${B}`, `Vertex ${D}`];
          ansTxt = `Vertex ${C}`;
        } else {
          q = `Which angle has vertex <b>${B}</b>?`;
          optsRaw = [`∠${A}${B}${C}`, `∠${B}${A}${D}`, `∠${B}${C}${D}`];
          ansTxt = `∠${A}${B}${C}`;
        }
        const sh = shuffleOpts(rng, optsRaw, 0);
        return { id: `q5b2_${idx}_${kind}_${pts.join("")}`, kind, pts, q, opts: sh.opts, ans: sh.correct, ansTxt };
      });
      l2.forEach((it, i) => ctx.rec(2, i + 1, `${it.pts.join("")}: ${it.q.replace(/<[^>]+>/g, "")}`, it.ansTxt));
      const s2 = sheet(G, ctx, 2, "Opposite & Adjacent Parts", "Sides, Angles, and Vertices in Quadrilaterals",
        "Use each labeled quadrilateral to identify opposite sides, opposite vertices, or named angles.",
        k => grid(l2.map((it, i) => qcell(i + 1, it.q,
          `${quadSvg(it.kind, it.pts, { marks: false })}${choice(k, it.opts, it.ans)}`, true)), 2),
        `<b>Opposite sides</b> sit across from each other and do not share a vertex.`
      );

      // L3: Multi-select all 4 sides or adjacent sides
      const l3 = ctx.gen(4, (rng, idx) => {
        const pts = rng.pick(LETTER_SETS).slice(0, 4);
        const [A, B, C, D] = pts;
        const kind = kinds[(idx + rng.int(0, 3)) % kinds.length];
        if (idx % 2 === 0) {
          const optsRaw = [symHtml("segment", A + B), symHtml("segment", A + D), symHtml("segment", B + C), symHtml("segment", D + C)];
          return { id: `q5b3_adj_${pts.join("")}_${idx}`, kind, pts, q: `Select BOTH sides that meet at vertex <b>${A}</b>:`, opts: optsRaw, ans: [0, 1], ansTxt: `${A}${B} and ${A}${D}` };
        }
        const optsRaw = [`∠${A}${B}${C}`, `∠${C}${B}${A}`, `∠${B}${C}${D}`, `∠${A}${D}${C}`];
        return { id: `q5b3_ang_${pts.join("")}_${idx}`, kind, pts, q: `Select BOTH valid 3-letter names for the angle at vertex <b>${B}</b>:`, opts: optsRaw, ans: [0, 1], ansTxt: `∠${A}${B}${C} and ∠${C}${B}${A}` };
      });
      l3.forEach((it, i) => ctx.rec(3, i + 1, `${it.pts.join("")}: ${it.q.replace(/<[^>]+>/g, "")}`, it.ansTxt));
      const s3 = sheet(G, ctx, 3, "Naming Segments & Angles in Quadrilaterals", "Multi-Select Geometric Identification",
        "Select ALL correct answers for each labeled quadrilateral.",
        k => grid(l3.map((it, i) => qcell(i + 1, it.q,
          `${quadSvg(it.kind, it.pts, { marks: false })}${choice(k, it.opts, it.ans, true)}`, true)), 2),
        `Two sides share a vertex if both segment names contain that vertex letter!`
      );
      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // 4.MG.5.c — Parallel, intersecting, perpendicular, congruent sides in quadrilaterals
  const QUAD_ATTRS = {
    square: { name: "Square", par: 2, perp: 4, congAll: true, oppCong: true },
    rectangle: { name: "Rectangle", par: 2, perp: 4, congAll: false, oppCong: true },
    rhombus: { name: "Rhombus", par: 2, perp: 0, congAll: true, oppCong: true },
    parallelogram: { name: "Parallelogram", par: 2, perp: 0, congAll: false, oppCong: true },
    trapezoid: { name: "Trapezoid", par: 1, perp: 0, congAll: false, oppCong: false },
    right_trapezoid: { name: "Right Trapezoid", par: 1, perp: 2, congAll: false, oppCong: false }
  };

  register({
    code: "4.MG.5.c",
    strand: "MG",
    title: "Side Relationships in Quadrilaterals",
    levels: ["Parallel & Congruent Sides", "Counting ∥ and ⊥ Pairs", "Multi-Select Side Properties"],
    build(ctx) {
      const l1 = ctx.gen(4, (rng, idx) => {
        const pts = rng.pick(LETTER_SETS).slice(0, 4);
        const [A, B, C, D] = pts;
        const specs = [
          { kind: "rectangle", q: `Which side is <b>parallel and congruent</b> to ${symHtml("segment", A + B)}?`, opts: [symHtml("segment", D + C), symHtml("segment", B + C), symHtml("segment", A + D)], ans: 0, ansTxt: D + C },
          { kind: "parallelogram", q: `Which side is <b>parallel</b> to ${symHtml("segment", A + D)}?`, opts: [symHtml("segment", B + C), symHtml("segment", A + B), symHtml("segment", D + C)], ans: 0, ansTxt: B + C },
          { kind: "square", q: `Which side is <b>perpendicular</b> to ${symHtml("segment", A + B)}?`, opts: [symHtml("segment", B + C), symHtml("segment", D + C)], ans: 0, ansTxt: B + C },
          { kind: "trapezoid", q: `Which side is <b>parallel</b> to ${symHtml("segment", A + B)}?`, opts: [symHtml("segment", D + C), symHtml("segment", A + D), symHtml("segment", B + C)], ans: 0, ansTxt: D + C },
          { kind: "rhombus", q: `Which sides are <b>congruent</b> to ${symHtml("segment", A + B)}?`, opts: ["All 3 other sides", "Only the opposite side", "No other sides"], ans: 0, ansTxt: "All 3 other sides" }
        ];
        const sp = specs[(idx + rng.int(0, 1)) % specs.length];
        const sh = shuffleOpts(rng, sp.opts, sp.ans);
        return { id: `q5c1_${sp.kind}_${pts.join("")}_${idx}`, kind: sp.kind, pts, q: sp.q, opts: sh.opts, ans: sh.correct, ansTxt: sp.ansTxt };
      });
      l1.forEach((it, i) => ctx.rec(1, i + 1, `${it.kind}: ${it.q.replace(/<[^>]+>/g, "")}`, it.ansTxt));
      const s1 = sheet(G, ctx, 1, "Parallel, Perpendicular & Congruent Sides", "Identifying Side Relationships in Quadrilaterals",
        "Use the geometric markings on each quadrilateral to identify the requested side relationship.",
        k => grid(l1.map((it, i) => qcell(i + 1, it.q,
          `${quadSvg(it.kind, it.pts, { showArrows: true })}${choice(k, it.opts, it.ans)}`, true)), 2),
        `Green arrows = <b>parallel</b> &nbsp;|&nbsp; Red tick marks = <b>congruent (equal length)</b> &nbsp;|&nbsp; Blue square = <b>perpendicular (90°)</b>.`
      );

      // L2: Count pairs of parallel sides & right angles (perpendicular corners)
      const kindList = ["square", "rectangle", "rhombus", "parallelogram", "trapezoid", "right_trapezoid"];
      const l2 = ctx.fresh(kindList, 4).map(kind => {
        const pts = ctx.rng.pick(LETTER_SETS).slice(0, 4);
        return { kind, pts, attr: QUAD_ATTRS[kind] };
      });
      l2.forEach((it, i) => ctx.rec(2, i + 1, `${it.attr.name}: pairs of ∥ sides & ⊥ corners`, `${it.attr.par} pairs ∥, ${it.attr.perp} right angles`));
      const s2 = sheet(G, ctx, 2, "Counting Parallel & Perpendicular Pairs", "Comparing Quadrilateral Attributes",
        "For each quadrilateral, count the pairs of parallel sides and the number of right angles (perpendicular corners).",
        k => grid(l2.map((it, i) => qcell(i + 1, `<b>${it.attr.name}</b> ${it.pts.join("")}:`,
          `${quadSvg(it.kind, it.pts, { showArrows: true })}` +
          `<div class="qrow">Pairs of ∥ sides: ${inp(k, String(it.attr.par), { w: "44px" })} &nbsp; Right angles: ${inp(k, String(it.attr.perp), { w: "44px" })}</div>`, true)), 2),
        `A rectangle has <b>2 pairs</b> of parallel sides and <b>4 right angles</b>. A trapezoid has <b>1 pair</b> of parallel sides.`
      );

      // L3: Multi-select ALL true statements about the shown quadrilateral
      const l3 = ctx.fresh(["square", "rectangle", "rhombus", "trapezoid"], 4).map(kind => {
        const pts = ctx.rng.pick(LETTER_SETS).slice(0, 4);
        const attr = QUAD_ATTRS[kind];
        const stmts = [
          "Has 2 pairs of parallel sides",
          "Has 4 congruent sides",
          "Has 4 right angles (⊥ sides)",
          "Has exactly 1 pair of parallel sides"
        ];
        const ans = [];
        if (attr.par === 2) ans.push(0);
        if (attr.congAll) ans.push(1);
        if (attr.perp === 4) ans.push(2);
        if (attr.par === 1) ans.push(3);
        return { kind, pts, attr, stmts, ans };
      });
      l3.forEach((it, i) => ctx.rec(3, i + 1, `${it.attr.name}: select all true side properties`, it.ans.map(a => it.stmts[a]).join("; ")));
      const s3 = sheet(G, ctx, 3, "Analyzing Quadrilateral Properties", "Select ALL True Side Relationships",
        "Look carefully at each quadrilateral's markings and select EVERY true statement.",
        k => grid(l3.map((it, i) => qcell(i + 1, `Select <b>ALL</b> true statements:`,
          `${quadSvg(it.kind, it.pts, { showArrows: true })}${choice(k, it.stmts, it.ans, true)}`, true)), 2),
        `Check parallel pairs, congruent ticks, and right-angle squares one by one!`
      );
      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // 4.MG.5.d — Classify quadrilaterals by ALL valid names
  const CLASS_OPTS = ["Parallelogram", "Rectangle", "Rhombus", "Square", "Trapezoid"];
  const CLASS_MAP = {
    square: [0, 1, 2, 3],
    square_tilted: [0, 1, 2, 3],
    rectangle: [0, 1],
    rectangle_tall: [0, 1],
    rhombus: [0, 2],
    rhombus_flat: [0, 2],
    parallelogram: [0],
    trapezoid: [4],
    right_trapezoid: [4]
  };
  const BEST_NAME = {
    square: 3, square_tilted: 3,
    rectangle: 1, rectangle_tall: 1,
    rhombus: 2, rhombus_flat: 2,
    parallelogram: 0,
    trapezoid: 4, right_trapezoid: 4
  };

  register({
    code: "4.MG.5.d",
    strand: "MG",
    title: "Classifying Quadrilaterals",
    levels: ["Most Specific Name", "Select ALL Valid Names", "Comparing Two Quadrilaterals"],
    build(ctx) {
      const variants = ["square", "square_tilted", "rectangle", "rectangle_tall", "rhombus", "rhombus_flat", "parallelogram", "trapezoid", "right_trapezoid"];
      const l1 = ctx.fresh(variants, 4).map(kind => ({ kind, pts: ctx.rng.pick(LETTER_SETS).slice(0, 4), ans: BEST_NAME[kind] }));
      l1.forEach((it, i) => ctx.rec(1, i + 1, `Most specific name (${it.kind})`, CLASS_OPTS[it.ans]));
      const s1 = sheet(G, ctx, 1, "Classifying Quadrilaterals", "Choosing the Most Specific Name",
        "Use the geometric markings (even if a shape is tilted!) to choose the MOST specific name.",
        k => grid(l1.map((it, i) => qcell(i + 1, `Most specific name for this quadrilateral:`,
          `${quadSvg(it.kind, it.pts, { showArrows: true })}${choice(k, CLASS_OPTS, it.ans)}`, true)), 2),
        `A tilted square is STILL a <b>Square</b> because it has 4 congruent sides and 4 right angles!`
      );

      // L2: Multi-select ALL valid names!
      const l2Kinds = ctx.fresh(["square", "square_tilted", "rectangle", "rhombus", "parallelogram", "trapezoid"], 4);
      const l2 = l2Kinds.map(kind => ({ kind, pts: ctx.rng.pick(LETTER_SETS).slice(0, 4), ans: CLASS_MAP[kind] }));
      l2.forEach((it, i) => ctx.rec(2, i + 1, `All valid names for ${it.kind}`, it.ans.map(a => CLASS_OPTS[a]).join(", ")));
      const s2 = sheet(G, ctx, 2, "Classifying by ALL Valid Names", "Multi-Select Quadrilateral Hierarchy",
        "Select <b>EVERY</b> category name that correctly describes each quadrilateral.",
        k => grid(l2.map((it, i) => qcell(i + 1, `Select <b>ALL</b> names that apply:`,
          `${quadSvg(it.kind, it.pts, { showArrows: true })}${choice(k, CLASS_OPTS, it.ans, true)}`, true)), 2),
        `Example: A <b>Square</b> belongs to 4 categories: <b>Parallelogram, Rectangle, Rhombus, and Square</b>!`
      );

      // L3: Compare and contrast two quadrilaterals side-by-side
      const COMP_PAIRS = [
        { k1: "rectangle", k2: "rhombus", n1: "Rectangle", n2: "Rhombus", q: "Select ALL properties shared by BOTH a Rectangle and a Rhombus:", opts: ["2 pairs of parallel sides", "Opposite sides congruent", "4 right angles", "4 congruent sides"], ans: [0, 1] },
        { k1: "square", k2: "rectangle", n1: "Square", n2: "Rectangle", q: "Select ALL properties shared by BOTH a Square and a Rectangle:", opts: ["4 right angles", "2 pairs of parallel sides", "Always 4 congruent sides", "Exactly 1 pair of parallel sides"], ans: [0, 1] },
        { k1: "square", k2: "rhombus", n1: "Square", n2: "Rhombus", q: "Select ALL properties shared by BOTH a Square and a Rhombus:", opts: ["4 congruent sides", "2 pairs of parallel sides", "Always 4 right angles", "Exactly 1 pair of parallel sides"], ans: [0, 1] },
        { k1: "parallelogram", k2: "trapezoid", n1: "Parallelogram", n2: "Trapezoid", q: "Select ALL properties shared by BOTH a Parallelogram and a Trapezoid:", opts: ["4 sides & 4 vertices", "At least 1 pair of parallel sides", "2 pairs of parallel sides", "4 right angles"], ans: [0, 1] },
        { k1: "square", k2: "parallelogram", n1: "Square", n2: "Parallelogram", q: "Select ALL properties shared by BOTH a Square and a Parallelogram:", opts: ["2 pairs of parallel sides", "Opposite sides congruent", "Always 4 right angles", "Always 4 congruent sides"], ans: [0, 1] }
      ];
      const l3 = ctx.fresh(COMP_PAIRS, 4, x => "q5d3_" + x.n1 + "_" + x.n2);
      l3.forEach((it, i) => ctx.rec(3, i + 1, `Shared properties: ${it.n1} vs ${it.n2}`, it.ans.map(a => it.opts[a]).join("; ")));
      const s3 = sheet(G, ctx, 3, "Comparing & Contrasting Quadrilaterals", "Shared vs. Distinguishing Properties",
        "Compare the two quadrilaterals shown in each box and select ALL properties they share.",
        k => grid(l3.map((it, i) => qcell(i + 1, it.q,
          `<div class="qrow" style="justify-content:center;gap:6px">${quadSvg(it.k1, ["", "", "", ""], { w: 90, h: 56, showVerts: false, showArrows: true })}${quadSvg(it.k2, ["", "", "", ""], { w: 90, h: 56, showVerts: false, showArrows: true })}</div>` +
          choice(k, it.opts, it.ans, true), true)), 2),
        `To be shared, a property must be true for <b>BOTH</b> shapes — not just one of them!`
      );
      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // 4.MG.5.e — Geometric markings
  register({
    code: "4.MG.5.e",
    strand: "MG",
    title: "Geometric Markings on Quadrilaterals",
    levels: ["Reading Markings", "Using Markings to Find Lengths", "Matching Markings to Shapes"],
    build(ctx) {
      const MARK_Q = [
        { q: "Matching <b>tick marks</b> ( | and | ) on two sides show that the sides are:", opts: ["Congruent (equal length)", "Parallel", "Perpendicular", "Different lengths"], ans: 0 },
        { q: "Matching <b>arrows</b> ( > and > ) on two sides show that the sides are:", opts: ["Congruent", "Parallel", "Perpendicular", "Curved"], ans: 1 },
        { q: "A small <b>square corner symbol</b> ( ∟ ) inside an angle shows a:", opts: ["Acute angle", "Obtuse angle", "Right angle (90°)", "Parallel line"], ans: 2 },
        { q: "Why does a rectangle use <b>one tick</b> on two sides and <b>two ticks</b> on the other two sides?", opts: ["Opposite sides are equal, not all 4", "All 4 sides are equal", "The sides are parallel", "There are 2 angles"], ans: 0 },
        { q: "A quadrilateral has <b>one tick</b> on ALL 4 sides and <b>4 right-angle squares</b>. It MUST be a:", opts: ["Trapezoid", "Square", "Parallelogram only", "Triangle"], ans: 1 },
        { q: "A quadrilateral has <b>matching arrows</b> on only ONE pair of sides and no other markings. It is a:", opts: ["Square", "Rhombus", "Trapezoid", "Rectangle"], ans: 2 },
        { q: "A quadrilateral has <b>one tick</b> on all 4 sides and <b>no right-angle squares</b>. Best name?", opts: ["Rhombus", "Rectangle", "Trapezoid", "Right triangle"], ans: 0 },
        { q: "Why does a parallelogram use <b>single arrows (>)</b> on one pair and <b>double arrows (>>)</b> on the other?", opts: ["To show two separate pairs of parallel sides", "To show 4 right angles", "To show side lengths", "To show vertices"], ans: 0 }
      ];
      const l1 = ctx.fresh(MARK_Q, 6, x => "q5e1_" + x.q);
      l1.forEach((it, i) => ctx.rec(1, i + 1, it.q.replace(/<[^>]+>/g, ""), it.opts[it.ans]));
      const s1 = sheet(G, ctx, 1, "Reading Geometric Markings", "Tick Marks, Parallel Arrows & Right-Angle Squares",
        "Answer each question about geometric markings on quadrilaterals.",
        k => grid(l1.map((it, i) => qcell(i + 1, it.q, choice(k, it.opts, it.ans))), 2),
        `<b>Ticks ( | )</b> = congruent sides &nbsp;|&nbsp; <b>Arrows ( > )</b> = parallel sides &nbsp;|&nbsp; <b>Corner box ( ∟ )</b> = 90° right angle.`
      );

      // L2: Use tick marks to find missing side length & classify
      const l2 = ctx.gen(4, (rng, idx) => {
        const pts = rng.pick(LETTER_SETS).slice(0, 4);
        const [A, B, C, D] = pts;
        const u = rng.pick(["cm", "in", "m"]);
        if (idx === 0) {
          const s = rng.int(5, 16);
          return { id: `q5e2_sq_${s}`, kind: "square", pts, u, sideLabels: [`${s} ${u}`, "?", "", ""], ask: `Length of ${symHtml("segment", B + C)}`, ans: s, shapeAns: 3 };
        }
        if (idx === 1) {
          const a = rng.int(9, 18), b = rng.int(4, 8);
          return { id: `q5e2_rc_${a}_${b}`, kind: "rectangle", pts, u, sideLabels: [`${a} ${u}`, `${b} ${u}`, "?", ""], ask: `Length of ${symHtml("segment", C + D)}`, ans: a, shapeAns: 1 };
        }
        if (idx === 2) {
          const s = rng.int(6, 15);
          return { id: `q5e2_rh_${s}`, kind: "rhombus", pts, u, sideLabels: [`${s} ${u}`, "", "?", ""], ask: `Length of ${symHtml("segment", C + D)}`, ans: s, shapeAns: 2 };
        }
        const a = rng.int(10, 18), b = rng.int(5, 9);
        return { id: `q5e2_pa_${a}_${b}`, kind: "parallelogram", pts, u, sideLabels: [`${a} ${u}`, `${b} ${u}`, "", "?"], ask: `Length of ${symHtml("segment", D + A)}`, ans: b, shapeAns: 0 };
      });
      l2.forEach((it, i) => ctx.rec(2, i + 1, `${it.kind}: find marked side & classify`, `${it.ans} ${it.u}, ${CLASS_OPTS[it.shapeAns]}`));
      const s2 = sheet(G, ctx, 2, "Using Markings to Solve", "Finding Unknown Side Lengths from Tick Marks",
        "Use the congruent tick marks to find the unknown side length (?), then circle the best name.",
        k => grid(l2.map((it, i) => qcell(i + 1, `Find ${it.ask} and classify:`,
          `${quadSvg(it.kind, it.pts, { sideLabels: it.sideLabels, showArrows: true })}` +
          `<div class="qrow">? = ${inp(k, String(it.ans), { w: "52px" })} ${it.u}</div>` +
          choice(k, ["Parallelogram", "Rectangle", "Rhombus", "Square"], it.shapeAns), true)), 2),
        `Sides with the <b>same number of tick marks</b> have the exact same length!`
      );

      // L3: Match shape name to its marked diagram
      const m3 = makeMatch(ctx.rng, QUAD_DEFS.map(q => ({
        lHtml: `<b>${q.name}</b>`,
        rHtml: quadSvg(q.kind, ["", "", "", ""], { w: 112, h: 56, showVerts: false, showArrows: true }),
        lTxt: q.name, rTxt: q.kind
      })));
      QUAD_DEFS.forEach((q, i) => ctx.rec(3, i + 1, `Match ${q.name} to marked diagram`, "ABCDEFGH"[m3.perm[i]]));
      const s3 = sheet(G, ctx, 3, "Matching Quadrilaterals to Markings", "Connecting Names & Geometric Symbols",
        "Connect each quadrilateral name on the left to the diagram whose geometric markings define it.",
        k => match(k, m3.leftHtml, m3.rightHtml, m3.perm),
        `Look closely at ticks, arrows, and right-angle squares — every marking gives a clue!`
      );
      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // 4.MG.5.f — Symbolic notation in quadrilaterals
  register({
    code: "4.MG.5.f",
    strand: "MG",
    title: "Symbolic Notation in Quadrilaterals",
    levels: ["Reading ∥, ⊥, and ≅", "Choosing True Notation", "Completing & Multi-Selecting Notation"],
    build(ctx) {
      const l1 = ctx.gen(4, (rng, idx) => {
        const pts = rng.pick(LETTER_SETS).slice(0, 4);
        const [A, B, C, D] = pts;
        const specs = [
          { kind: "rectangle", sym: `${symHtml("segment", A + B)} ∥ ${symHtml("segment", D + C)}`, meaning: 0 },
          { kind: "square", sym: `${symHtml("segment", A + B)} ⊥ ${symHtml("segment", B + C)}`, meaning: 1 },
          { kind: "rhombus", sym: `${symHtml("segment", A + B)} ≅ ${symHtml("segment", B + C)}`, meaning: 2 },
          { kind: "parallelogram", sym: `${symHtml("segment", A + D)} ∥ ${symHtml("segment", B + C)}`, meaning: 0 },
          { kind: "right_trapezoid", sym: `${symHtml("segment", A + D)} ⊥ ${symHtml("segment", D + C)}`, meaning: 1 },
          { kind: "rectangle", sym: `${symHtml("segment", A + D)} ≅ ${symHtml("segment", B + C)}`, meaning: 2 }
        ];
        const sp = specs[(idx + rng.int(0, 1) * 2) % specs.length];
        return { id: `q5f1_${idx}_${sp.kind}_${pts.join("")}`, pts, ...sp };
      });
      const meanOpts = ["The two segments are parallel", "The two segments are perpendicular (90°)", "The two segments are congruent (equal length)"];
      l1.forEach((it, i) => ctx.rec(1, i + 1, `Meaning of ${it.sym.replace(/<[^>]+>/g, "")}`, meanOpts[it.meaning]));
      const s1 = sheet(G, ctx, 1, "Reading Quadrilateral Symbolic Notation", "Understanding ∥, ⊥, and ≅",
        "Read each symbolic statement about the quadrilateral and choose what it means.",
        k => grid(l1.map((it, i) => qcell(i + 1, `What does &nbsp; ${it.sym} &nbsp; mean?`,
          `${quadSvg(it.kind, it.pts, { showArrows: true })}${choice(k, meanOpts, it.meaning)}`, true)), 2),
        `<b>∥</b> means parallel &nbsp;|&nbsp; <b>⊥</b> means perpendicular &nbsp;|&nbsp; <b>≅</b> means congruent (same length).`
      );

      // L2: Choose the TRUE symbolic statement for the shown labeled quadrilateral
      const l2 = ctx.gen(4, (rng, idx) => {
        const pts = rng.pick(LETTER_SETS).slice(0, 4);
        const [A, B, C, D] = pts;
        const specs = [
          {
            kind: "trapezoid",
            opts: [
              `${symHtml("segment", A + B)} ∥ ${symHtml("segment", D + C)}`,
              `${symHtml("segment", A + D)} ∥ ${symHtml("segment", B + C)}`,
              `${symHtml("segment", A + B)} ⊥ ${symHtml("segment", B + C)}`
            ], ans: 0, ansTxt: `${A}${B} ∥ ${D}${C}`
          },
          {
            kind: "rectangle",
            opts: [
              `${symHtml("segment", A + B)} ⊥ ${symHtml("segment", B + C)}`,
              `${symHtml("segment", A + B)} ∥ ${symHtml("segment", B + C)}`,
              `${symHtml("segment", A + B)} ⊥ ${symHtml("segment", D + C)}`
            ], ans: 0, ansTxt: `${A}${B} ⊥ ${B}${C}`
          },
          {
            kind: "rhombus",
            opts: [
              `${symHtml("segment", A + B)} ≅ ${symHtml("segment", B + C)}`,
              `${symHtml("segment", A + B)} ⊥ ${symHtml("segment", B + C)}`,
              `${symHtml("segment", A + B)} ∥ ${symHtml("segment", B + C)}`
            ], ans: 0, ansTxt: `${A}${B} ≅ ${B}${C}`
          },
          {
            kind: "parallelogram",
            opts: [
              `${symHtml("segment", A + D)} ∥ ${symHtml("segment", B + C)}`,
              `${symHtml("segment", A + D)} ⊥ ${symHtml("segment", D + C)}`,
              `${symHtml("segment", A + B)} ≅ ${symHtml("segment", B + C)}`
            ], ans: 0, ansTxt: `${A}${D} ∥ ${B}${C}`
          }
        ];
        const sp = specs[idx];
        const sh = shuffleOpts(rng, sp.opts, sp.ans);
        return { id: `q5f2_${sp.kind}_${pts.join("")}`, kind: sp.kind, pts, opts: sh.opts, ans: sh.correct, ansTxt: sp.ansTxt };
      });
      l2.forEach((it, i) => ctx.rec(2, i + 1, `${it.kind} ${it.pts.join("")}: true statement`, it.ansTxt));
      const s2 = sheet(G, ctx, 2, "Choosing True Symbolic Statements", "Matching Notation to Marked Quadrilaterals",
        "Look at the vertex letters and markings on each quadrilateral, then circle the TRUE statement.",
        k => grid(l2.map((it, i) => qcell(i + 1, `Which symbolic statement is <b>TRUE</b>?`,
          `${quadSvg(it.kind, it.pts, { showArrows: true })}${choice(k, it.opts, it.ans)}`, true)), 2),
        `Trace the vertex letters carefully around the shape before choosing ∥, ⊥, or ≅!`
      );

      // L3: 2 cmp(∥,⊥) + 2 multi-select true statements
      const l3 = ctx.gen(4, (rng, idx) => {
        const pts = rng.pick(LETTER_SETS).slice(0, 4);
        const [A, B, C, D] = pts;
        if (idx === 0) return { id: `q5f3_0_${pts.join("")}`, mode: "cmp", kind: "square", pts, s1: A + B, s2: B + C, sym: "⊥" };
        if (idx === 1) return { id: `q5f3_1_${pts.join("")}`, mode: "cmp", kind: "trapezoid", pts, s1: A + B, s2: D + C, sym: "∥" };
        if (idx === 2) {
          return {
            id: `q5f3_2_${pts.join("")}`, mode: "multi", kind: "rectangle", pts,
            opts: [
              `${symHtml("segment", A + B)} ∥ ${symHtml("segment", D + C)}`,
              `${symHtml("segment", A + D)} ⊥ ${symHtml("segment", D + C)}`,
              `${symHtml("segment", A + B)} ≅ ${symHtml("segment", D + C)}`,
              `${symHtml("segment", A + B)} ≅ ${symHtml("segment", B + C)}`
            ],
            ans: [0, 1, 2], ansTxt: `${A}${B}∥${D}${C}, ${A}${D}⊥${D}${C}, ${A}${B}≅${D}${C}`
          };
        }
        return {
          id: `q5f3_3_${pts.join("")}`, mode: "multi", kind: "square", pts,
          opts: [
            `${symHtml("segment", A + B)} ≅ ${symHtml("segment", B + C)}`,
            `${symHtml("segment", B + C)} ⊥ ${symHtml("segment", C + D)}`,
            `${symHtml("segment", A + D)} ∥ ${symHtml("segment", B + C)}`,
            `∠${A}${B}${C} is obtuse`
          ],
          ans: [0, 1, 2], ansTxt: `${A}${B}≅${B}${C}, ${B}${C}⊥${C}${D}, ${A}${D}∥${B}${C}`
        };
      });
      l3.forEach((it, i) => ctx.rec(3, i + 1, it.mode === "cmp" ? `${it.s1} ___ ${it.s2}` : `All true statements (${it.kind})`, it.mode === "cmp" ? it.sym : it.ansTxt));
      const s3 = sheet(G, ctx, 3, "Quadrilateral Symbolic Notation Mastery", "Completing & Verifying ∥, ⊥, and ≅",
        "Choose ∥ or ⊥ in #1–2, and select ALL true symbolic statements in #3–4.",
        k => grid(l3.map((it, i) => {
          if (it.mode === "cmp") {
            return qcell(i + 1, `Choose <b>∥</b> or <b>⊥</b>:`,
              `${quadSvg(it.kind, it.pts, { showArrows: true })}<div class="qrow" style="font-size:14pt">${symHtml("segment", it.s1)} ${cmp(k, it.sym, "∥,⊥")} ${symHtml("segment", it.s2)}</div>`, true);
          }
          return qcell(i + 1, `Select <b>ALL</b> true statements:`,
            `${quadSvg(it.kind, it.pts, { showArrows: true })}${choice(k, it.opts, it.ans, true)}`, true);
        }), 2),
        `In a rectangle, opposite sides are ∥ and ≅, and adjacent sides are ⊥!`
      );
      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // 4.MG.5 (Parent)
  register({
    code: "4.MG.5",
    strand: "MG",
    title: "Quadrilaterals: Properties, Markings & Notation",
    parent: ["4.MG.5.a", "4.MG.5.b", "4.MG.5.c", "4.MG.5.d", "4.MG.5.e", "4.MG.5.f"],
    levels: ["Identify & Define", "Multi-Select Classification & Markings", "Notation & Hierarchy Mastery"],
    build(ctx) {
      const l1 = ctx.fresh(["square_tilted", "rectangle", "rhombus", "trapezoid"], 4).map(kind => ({
        kind, pts: ctx.rng.pick(LETTER_SETS).slice(0, 4), ans: BEST_NAME[kind]
      }));
      l1.forEach((it, i) => ctx.rec(1, i + 1, `Classify ${it.kind}`, CLASS_OPTS[it.ans]));
      const s1 = sheet(G, ctx, 1, "Quadrilateral Foundations", "Identifying Special Quadrilaterals by Markings",
        "Use the geometric markings on each figure to select its most specific quadrilateral name.",
        k => grid(l1.map((it, i) => qcell(i + 1, `Most specific name for ${it.pts.join("")}:`,
          `${quadSvg(it.kind, it.pts, { showArrows: true })}${choice(k, CLASS_OPTS, it.ans)}`, true)), 2),
        `Check parallel arrows, congruent ticks, and right-angle squares!`
      );

      const l2 = ctx.fresh(["square", "rectangle", "rhombus", "parallelogram"], 4).map(kind => ({
        kind, pts: ctx.rng.pick(LETTER_SETS).slice(0, 4), ans: CLASS_MAP[kind]
      }));
      l2.forEach((it, i) => ctx.rec(2, i + 1, `All valid names (${it.kind})`, it.ans.map(a => CLASS_OPTS[a]).join(", ")));
      const s2 = sheet(G, ctx, 2, "Classifying Quadrilaterals All Ways", "Multi-Select Hierarchy Practice",
        "Select <b>ALL</b> quadrilateral categories that describe each figure.",
        k => grid(l2.map((it, i) => qcell(i + 1, `Select <b>ALL</b> valid names:`,
          `${quadSvg(it.kind, it.pts, { showArrows: true })}${choice(k, CLASS_OPTS, it.ans, true)}`, true)), 2),
        `Remember: Square → Rectangle, Rhombus, Parallelogram. Trapezoid has ONLY 1 pair of parallel sides.`
      );

      // L3: Mixed side length from markings, ∥/⊥ cmp, Always/Sometimes/Never, multi-select notation
      const ptsA = ctx.rng.pick(LETTER_SETS).slice(0, 4);
      const ptsB = ctx.rng.pick(LETTER_SETS).slice(0, 4);
      const ptsC = ctx.rng.pick(LETTER_SETS).slice(0, 4);
      const sideS = ctx.rng.int(6, 17);
      const asnPick = ctx.rng.pick([
        { q: "A <b>rhombus</b> is _______ a <b>parallelogram</b>.", ans: 0 },
        { q: "A <b>rectangle</b> is _______ a <b>square</b>.", ans: 1 },
        { q: "A <b>trapezoid</b> is _______ a <b>rectangle</b>.", ans: 2 }
      ]);
      ctx.rec(3, 1, `Rhombus side from tick marks (s=${sideS} cm)`, `${sideS} cm`);
      ctx.rec(3, 2, `Rectangle ${ptsB[0]}${ptsB[1]} ___ ${ptsB[1]}${ptsB[2]}`, "⊥");
      ctx.rec(3, 3, asnPick.q.replace(/<[^>]+>/g, ""), ["Always", "Sometimes", "Never"][asnPick.ans]);
      ctx.rec(3, 4, `All true statements for Parallelogram ${ptsC.join("")}`, `${ptsC[0]}${ptsC[1]}∥${ptsC[3]}${ptsC[2]}, ${ptsC[0]}${ptsC[3]}≅${ptsC[1]}${ptsC[2]}`);

      const s3 = sheet(G, ctx, 3, "Quadrilateral Mastery", "Markings, Symbolic Notation & Hierarchy",
        "Apply markings, symbolic notation (∥, ⊥, ≅), and quadrilateral relationships to solve each problem.",
        k => grid([
          qcell(1, `Use the tick marks to find side <b>${ptsA[2]}${ptsA[3]}</b>:`,
            `${quadSvg("rhombus", ptsA, { sideLabels: [`${sideS} cm`, "", "?", ""], showArrows: true })}<div class="qrow">? = ${inp(k, String(sideS), { w: "54px" })} cm</div>`, true),
          qcell(2, `Choose <b>∥</b> or <b>⊥</b>:`,
            `${quadSvg("rectangle", ptsB, { showArrows: true })}<div class="qrow" style="font-size:14pt">${symHtml("segment", ptsB[0] + ptsB[1])} ${cmp(k, "⊥", "∥,⊥")} ${symHtml("segment", ptsB[1] + ptsB[2])}</div>`, true),
          qcell(3, asnPick.q, choice(k, ["Always", "Sometimes", "Never"], asnPick.ans), true),
          qcell(4, `Select <b>ALL</b> true statements for parallelogram ${ptsC.join("")}:`,
            `${quadSvg("parallelogram", ptsC, { showArrows: true })}` +
            choice(k, [
              `${symHtml("segment", ptsC[0] + ptsC[1])} ∥ ${symHtml("segment", ptsC[3] + ptsC[2])}`,
              `${symHtml("segment", ptsC[0] + ptsC[3])} ≅ ${symHtml("segment", ptsC[1] + ptsC[2])}`,
              `${symHtml("segment", ptsC[0] + ptsC[1])} ⊥ ${symHtml("segment", ptsC[1] + ptsC[2])}`
            ], [0, 1], true), true)
        ], 2),
        `Use every clue together: tick marks give lengths, corner squares give ⊥, and arrows give ∥.`
      );
      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // ================================================================ 4.MG.6.a–c & 4.MG.6
  const SOLIDS = [
    { kind: "cube", name: "Cube", faces: 6, edges: 12, verts: 8, faceShape: "6 congruent squares", real: ["number cube (die)", "Rubik's cube", "ice cube", "wooden alphabet block"] },
    { kind: "prism", name: "Rectangular Prism", faces: 6, edges: 12, verts: 8, faceShape: "6 rectangles", real: ["tissue box", "cereal box", "brick", "shoebox"] },
    { kind: "pyramid", name: "Square Pyramid", faces: 5, edges: 8, verts: 5, faceShape: "1 square base & 4 triangles", real: ["Great Pyramid of Giza", "square-base tent", "pyramid paperweight", "rooftop spire"] },
    { kind: "sphere", name: "Sphere", faces: 0, edges: 0, verts: 0, faceShape: "0 flat faces (1 curved surface)", real: ["basketball", "globe", "marble", "orange"] },
    { kind: "cylinder", name: "Cylinder", faces: 2, edges: 0, verts: 0, faceShape: "2 circular bases & 1 curved surface", real: ["soup can", "paper towel roll", "battery", "drum"] },
    { kind: "cone", name: "Cone", faces: 1, edges: 0, verts: 1, faceShape: "1 circular base & 1 curved surface", real: ["traffic cone", "party hat", "ice cream cone", "funnel"] }
  ];
  const SOLID_NAMES = SOLIDS.map(s => s.name);

  // 4.MG.6.a — Identify solid figures
  register({
    code: "4.MG.6.a",
    strand: "MG",
    title: "Identifying Solid (3D) Figures",
    levels: ["Identify 3D Diagrams", "Match Real-World Objects", "Identify from Descriptions"],
    build(ctx) {
      const l1 = ctx.rng.shuffle(SOLIDS);
      l1.forEach((s, i) => ctx.rec(1, i + 1, `Identify 3D solid (${s.kind})`, s.name));
      const s1 = sheet(G, ctx, 1, "Identifying Solid Figures", "Cube, Rectangular Prism, Square Pyramid, Sphere, Cylinder, Cone",
        "Look at each three-dimensional solid figure and circle its name.",
        k => grid(l1.map((s, i) => qcell(i + 1, `Name this solid figure:`,
          `${shapeSvg(s.kind, { size: 60 })}${choice(k, SOLID_NAMES, SOLID_NAMES.indexOf(s.name))}`, true)), 2),
        `Solid (3D) figures have length, width, and height — they take up space!`
      );

      // L2: Match 5 real-world objects to shapeSvg
      const pick5 = ctx.fresh(SOLIDS, 5, s => "s6a2_" + s.kind);
      const m2 = makeMatch(ctx.rng, pick5.map(s => {
        const ex = ctx.rng.pick(s.real);
        return { lHtml: `<b>${ex[0].toUpperCase() + ex.slice(1)}</b>`, rHtml: shapeSvg(s.kind, { size: 54 }), lTxt: ex, rTxt: s.name };
      }));
      pick5.forEach((s, i) => ctx.rec(2, i + 1, `Real-world object → ${s.name}`, "ABCDEFGH"[m2.perm[i]]));
      const s2 = sheet(G, ctx, 2, "Real-World Solid Figures", "Matching Everyday Objects to 3D Solids",
        "Connect each real-world object on the left to the solid figure that best matches its shape.",
        k => match(k, m2.leftHtml, m2.rightHtml, m2.perm),
        `Look for flat circular bases (cylinder/cone), square faces (cube), or rectangular faces (prism).`
      );

      // L3: Identify from attribute riddles
      const RIDDLES = [
        { q: "I have <b>6 congruent square faces</b>, 12 edges, and 8 vertices. What am I?", ans: 0 },
        { q: "I have <b>6 rectangular faces</b> (not all squares), 12 edges, and 8 vertices. What am I?", ans: 1 },
        { q: "I have <b>5 faces</b> (1 square base and 4 triangular faces), 8 edges, and 5 vertices. What am I?", ans: 2 },
        { q: "I have <b>0 flat faces</b>, 0 edges, and 0 vertices — only one curved surface. What am I?", ans: 3 },
        { q: "I have <b>2 congruent circular bases</b> and a curved surface. I can roll AND stack. What am I?", ans: 4 },
        { q: "I have <b>1 circular base</b>, a curved surface, and come to a single point (apex). What am I?", ans: 5 }
      ];
      const l3 = ctx.rng.shuffle(RIDDLES);
      l3.forEach((it, i) => ctx.rec(3, i + 1, it.q.replace(/<[^>]+>/g, ""), SOLID_NAMES[it.ans]));
      const s3 = sheet(G, ctx, 3, "Solid Figure Riddles", "Identifying 3D Solids from Attributes",
        "Read each description of faces, edges, vertices, and surfaces, then circle the matching solid.",
        k => grid(l3.map((it, i) => qcell(i + 1, it.q, choice(k, SOLID_NAMES, it.ans))), 2),
        `Pay attention to the <b>shape of the bases/faces</b> and whether the figure has a curved surface!`
      );
      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // 4.MG.6.b — Faces, edges, vertices, angles of solids
  register({
    code: "4.MG.6.b",
    strand: "MG",
    title: "Faces, Edges & Vertices of Solids",
    levels: ["Count Faces, Edges & Vertices", "Face Shapes & Comparisons", "Comparing Solid Attributes"],
    build(ctx) {
      // L1: The 4 polyhedra/sphere with clear unambiguous F/E/V in VA SOL: cube, prism, pyramid, sphere
      const l1 = ctx.rng.shuffle(SOLIDS.slice(0, 4));
      l1.forEach((s, i) => ctx.rec(1, i + 1, `${s.name}: faces, edges, vertices`, `F=${s.faces}, E=${s.edges}, V=${s.verts}`));
      const s1 = sheet(G, ctx, 1, "Counting Faces, Edges & Vertices", "Cube, Rectangular Prism, Square Pyramid, and Sphere",
        "Write the number of flat faces, edges, and vertices for each solid figure.",
        k => grid(l1.map((s, i) => qcell(i + 1, `<b>${s.name}</b>:`,
          `${shapeSvg(s.kind, { size: 64 })}` +
          `<div class="qrow">Faces: ${inp(k, String(s.faces), { w: "42px" })} &nbsp; Edges: ${inp(k, String(s.edges), { w: "42px" })} &nbsp; Vertices: ${inp(k, String(s.verts), { w: "42px" })}</div>`, true)), 2),
        `<b>Face</b> = flat surface &nbsp;|&nbsp; <b>Edge</b> = segment where 2 faces meet &nbsp;|&nbsp; <b>Vertex</b> = corner where edges meet.`
      );

      // L2: Face shapes & attribute arithmetic
      const L2_Q = [
        { s: SOLIDS[2], q: "What 2D shapes make up the faces of a <b>square pyramid</b>?", opts: ["1 square & 4 triangles", "4 squares & 1 triangle", "6 triangles", "2 circles & 1 rectangle"], ans: 0 },
        { s: SOLIDS[0], q: "What 2D shapes make up the faces of a <b>cube</b>?", opts: ["6 congruent squares", "4 squares & 2 triangles", "6 circles", "5 squares"], ans: 0 },
        { s: SOLIDS[4], q: "How many <b>flat circular bases</b> does a <b>cylinder</b> have?", opts: ["0", "1", "2", "4"], ans: 2 },
        { s: SOLIDS[5], q: "What is the shape of the flat base of a <b>cone</b>?", opts: ["Triangle", "Square", "Circle", "Rectangle"], ans: 2 },
        { s: SOLIDS[1], q: "How many <b>more edges</b> does a rectangular prism (12) have than a square pyramid (8)?", inp: "4", unit: "edges" },
        { s: SOLIDS[2], q: "How many <b>more vertices</b> does a cube (8) have than a square pyramid (5)?", inp: "3", unit: "vertices" }
      ];
      const l2 = ctx.rng.shuffle(L2_Q);
      l2.forEach((it, i) => ctx.rec(2, i + 1, it.q.replace(/<[^>]+>/g, ""), it.inp ? `${it.inp} ${it.unit}` : it.opts[it.ans]));
      const s2 = sheet(G, ctx, 2, "Describing Solid Faces & Attributes", "2D Face Shapes and Edge/Vertex Counts",
        "Answer each question about the faces, bases, edges, and vertices of 3D solids.",
        k => grid(l2.map((it, i) => {
          if (it.inp) {
            return qcell(i + 1, it.q, `${shapeSvg(it.s.kind, { size: 52 })}<div class="qrow">Answer: ${inp(k, it.inp, { w: "50px" })} ${it.unit}</div>`, true);
          }
          const sh = shuffleOpts(ctx.rng, it.opts, it.ans);
          return qcell(i + 1, it.q, `${shapeSvg(it.s.kind, { size: 52 })}${choice(k, sh.opts, sh.correct)}`, true);
        }), 2),
        `Cube & Rectangular Prism both have <b>6 faces, 12 edges, 8 vertices</b>. Square Pyramid has <b>5 faces, 8 edges, 5 vertices</b>.`
      );

      // L3: Compare two solids with cmp() + multi-select solids sharing an attribute
      const l3Pairs = ctx.gen(2, (rng, idx) => {
        const pool = [
          { a: SOLIDS[0], b: SOLIDS[2], attr: "edges", va: 12, vb: 8, sym: ">" },
          { a: SOLIDS[2], b: SOLIDS[1], attr: "faces", va: 5, vb: 6, sym: "<" },
          { a: SOLIDS[0], b: SOLIDS[1], attr: "vertices", va: 8, vb: 8, sym: "=" },
          { a: SOLIDS[3], b: SOLIDS[2], attr: "flat faces", va: 0, vb: 5, sym: "<" },
          { a: SOLIDS[0], b: SOLIDS[1], attr: "edges", va: 12, vb: 12, sym: "=" }
        ];
        const p = pool[(idx * 2 + rng.int(0, 2)) % pool.length];
        return { id: `s6b3_${p.a.kind}_${p.b.kind}_${p.attr}`, ...p };
      });
      const multiPool = [
        { q: "Select <b>ALL</b> solids that have <b>exactly 8 vertices</b>:", opts: ["Cube", "Rectangular Prism", "Square Pyramid", "Sphere"], ans: [0, 1] },
        { q: "Select <b>ALL</b> solids that have <b>at least one circular base</b>:", opts: ["Cylinder", "Cone", "Sphere", "Cube"], ans: [0, 1] },
        { q: "Select <b>ALL</b> solids that have <b>square faces</b>:", opts: ["Cube", "Square Pyramid", "Cylinder", "Cone"], ans: [0, 1] },
        { q: "Select <b>ALL</b> solids that have <b>curved surfaces</b>:", opts: ["Sphere", "Cylinder", "Cone", "Square Pyramid"], ans: [0, 1, 2] }
      ];
      const l3Multi = ctx.fresh(multiPool, 2, x => "s6b3m_" + x.q);
      l3Pairs.forEach((p, i) => ctx.rec(3, i + 1, `Compare ${p.attr}: ${p.a.name} (${p.va}) ___ ${p.b.name} (${p.vb})`, p.sym));
      l3Multi.forEach((m, i) => ctx.rec(3, 3 + i, m.q.replace(/<[^>]+>/g, ""), m.ans.map(a => m.opts[a]).join(", ")));

      const s3 = sheet(G, ctx, 3, "Comparing Solid Figure Attributes", "Using <, =, > and Multi-Select Classification",
        "Compare the attributes of each pair of solids in #1–2, then select ALL matching solids in #3–4.",
        k => grid([
          ...l3Pairs.map((p, i) => qcell(i + 1, `Compare the number of <b>${p.attr}</b>:`,
            `<div class="qrow" style="justify-content:center;gap:8px">${shapeSvg(p.a.kind, { size: 52 })}${cmp(k, p.sym)}${shapeSvg(p.b.kind, { size: 52 })}</div>` +
            `<div class="small">${p.a.name} (${p.va}) &nbsp; vs &nbsp; ${p.b.name} (${p.vb})</div>`, true)),
          ...l3Multi.map((m, i) => qcell(3 + i, m.q, choice(k, m.opts, m.ans, true), true))
        ], 2),
        `Use the F/E/V counts and check whether faces are flat polygons or curved/circular surfaces!`
      );
      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // 4.MG.6.c — Compare & contrast plane (2D) and solid (3D) figures
  register({
    code: "4.MG.6.c",
    strand: "MG",
    title: "Comparing Plane (2D) & Solid (3D) Figures",
    levels: ["Plane (2D) vs. Solid (3D)", "Match 3D Solids to 2D Faces", "Compare & Contrast 2D and 3D"],
    build(ctx) {
      const MIX_2D_3D = [
        { kind: "square", name: "Square", is3d: false },
        { kind: "cube", name: "Cube", is3d: true },
        { kind: "circle", name: "Circle", is3d: false },
        { kind: "sphere", name: "Sphere", is3d: true },
        { kind: "rectangle", name: "Rectangle", is3d: false },
        { kind: "prism", name: "Rectangular Prism", is3d: true },
        { kind: "triangle", name: "Triangle", is3d: false },
        { kind: "pyramid", name: "Square Pyramid", is3d: true },
        { kind: "hexagon", name: "Hexagon", is3d: false },
        { kind: "cylinder", name: "Cylinder", is3d: true },
        { kind: "cone", name: "Cone", is3d: true }
      ];
      const l1 = ctx.fresh(MIX_2D_3D, 6, x => "s6c1_" + x.kind);
      l1.forEach((it, i) => ctx.rec(1, i + 1, `${it.name}: Plane (2D) or Solid (3D)?`, it.is3d ? "Solid (3D)" : "Plane (2D)"));
      const s1 = sheet(G, ctx, 1, "Plane (2D) vs. Solid (3D) Figures", "Classifying Flat and Three-Dimensional Figures",
        "Classify each figure as a Plane (2D) figure or a Solid (3D) figure.",
        k => grid(l1.map((it, i) => qcell(i + 1, `<b>${it.name}</b>:`,
          `${shapeSvg(it.kind, { size: 58 })}${choice(k, ["Plane (2D — flat)", "Solid (3D — takes up space)"], it.is3d ? 1 : 0)}`, true)), 2),
        `<b>Plane (2D)</b> figures are flat (length & width). &nbsp; <b>Solid (3D)</b> figures have depth/height and take up space!`
      );

      // L2: Match 5 3D solids to the 2D plane shape(s) on their faces/bases
      const FACE_MATCH = [
        { kind: "cube", name: "Cube", fHtml: `${shapeSvg("square", { size: 42 })} <b>All Squares</b>`, fTxt: "All Squares" },
        { kind: "prism", name: "Rect. Prism", fHtml: `${shapeSvg("rectangle", { size: 42 })} <b>Rectangles</b>`, fTxt: "Rectangles" },
        { kind: "pyramid", name: "Sq. Pyramid", fHtml: `${shapeSvg("triangle", { size: 42 })} <b>Square & Triangles</b>`, fTxt: "Square & Triangles" },
        { kind: "cylinder", name: "Cylinder", fHtml: `${shapeSvg("circle", { size: 42 })} <b>2 Circular Bases</b>`, fTxt: "2 Circular Bases" },
        { kind: "cone", name: "Cone", fHtml: `${shapeSvg("circle", { size: 42 })} <b>1 Circular Base</b>`, fTxt: "1 Circular Base" }
      ];
      const m2 = makeMatch(ctx.rng, FACE_MATCH.map(f => ({
        lHtml: `<div style="display:flex;align-items:center;gap:6px">${shapeSvg(f.kind, { size: 48 })}<b>${f.name}</b></div>`,
        rHtml: `<div style="display:flex;align-items:center;gap:6px">${f.fHtml}</div>`,
        lTxt: f.name, rTxt: f.fTxt
      })));
      FACE_MATCH.forEach((f, i) => ctx.rec(2, i + 1, `2D face/base of ${f.name}`, `${"ABCDEFGH"[m2.perm[i]]} (${f.fTxt})`));
      const s2 = sheet(G, ctx, 2, "Connecting 3D Solids to 2D Faces", "Matching Solids to Their Plane Faces",
        "Connect each solid figure on the left to the 2D plane shape(s) that form its flat faces or bases.",
        k => match(k, m2.leftHtml, m2.rightHtml, m2.perm),
        `Imagine stamping a flat face of the 3D solid onto paper — what 2D footprint would it leave?`
      );

      // L3: Compare & contrast pairs (2D vs 3D) with multi-select
      const CMP_23 = [
        { k2: "square", k3: "cube", n2: "Square", n3: "Cube", q: "Compare a <b>Square (2D)</b> and a <b>Cube (3D)</b>. Select ALL true statements:", opts: ["A square is flat; a cube is 3D", "Every face of a cube is a square", "A cube has 8 vertices; a square has 4", "Both have 6 faces"], ans: [0, 1, 2] },
        { k2: "circle", k3: "sphere", n2: "Circle", n3: "Sphere", q: "Compare a <b>Circle (2D)</b> and a <b>Sphere (3D)</b>. Select ALL true statements:", opts: ["Both are round with 0 vertices", "A circle is flat (2D); a sphere is solid (3D)", "A sphere can roll in any direction", "A circle has 6 edges"], ans: [0, 1, 2] },
        { k2: "rectangle", k3: "prism", n2: "Rectangle", n3: "Rect. Prism", q: "Compare a <b>Rectangle (2D)</b> and a <b>Rectangular Prism (3D)</b>. Select ALL true statements:", opts: ["A prism's faces are rectangles", "A rectangle has 4 sides; a prism has 12 edges", "Both are 3D solids", "A prism takes up space; a rectangle is flat"], ans: [0, 1, 3] },
        { k2: "triangle", k3: "pyramid", n2: "Triangle", n3: "Sq. Pyramid", q: "Compare a <b>Triangle (2D)</b> and a <b>Square Pyramid (3D)</b>. Select ALL true statements:", opts: ["A square pyramid has 4 triangular faces", "A triangle is 2D; a pyramid is 3D", "A pyramid has 5 vertices; a triangle has 3", "Both have a square base"], ans: [0, 1, 2] }
      ];
      const l3 = ctx.rng.shuffle(CMP_23);
      l3.forEach((it, i) => ctx.rec(3, i + 1, `Compare ${it.n2} vs ${it.n3}`, it.ans.map(a => it.opts[a]).join("; ")));
      const s3 = sheet(G, ctx, 3, "Comparing & Contrasting 2D and 3D", "Deep Geometric Connections",
        "Compare each plane figure (2D) with its related solid figure (3D) and select ALL true statements.",
        k => grid(l3.map((it, i) => qcell(i + 1, it.q,
          `<div class="qrow" style="justify-content:center;gap:12px">${shapeSvg(it.k2, { size: 50 })}<b>vs</b>${shapeSvg(it.k3, { size: 54 })}</div>` +
          choice(k, it.opts, it.ans, true), true)), 2),
        `2D plane figures have <b>sides & vertices</b>; 3D solid figures have <b>faces, edges & vertices</b>!`
      );
      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // 4.MG.6 (Parent)
  register({
    code: "4.MG.6",
    strand: "MG",
    title: "Plane (2D) and Solid (3D) Figures",
    parent: ["4.MG.6.a", "4.MG.6.b", "4.MG.6.c"],
    levels: ["Identify Solids & 2D/3D", "Faces, Edges & Vertices", "Compare 2D & 3D Mastery"],
    build(ctx) {
      const l1 = ctx.fresh(SOLIDS, 4, s => "s6p1_" + s.kind);
      const l1Ext = [
        ...l1.map(s => ({ type: "id", s })),
        { type: "dim", kind: "hexagon", name: "Hexagon", is3d: false },
        { type: "dim", kind: "cylinder", name: "Cylinder", is3d: true }
      ];
      l1Ext.forEach((it, i) => ctx.rec(1, i + 1, it.type === "id" ? `Name solid (${it.s.kind})` : `2D or 3D: ${it.name}`, it.type === "id" ? it.s.name : (it.is3d ? "Solid (3D)" : "Plane (2D)")));
      const s1 = sheet(G, ctx, 1, "Solid & Plane Figures Foundations", "Identifying 3D Solids and 2D vs. 3D",
        "Name the solid figures in #1–4, then classify #5–6 as Plane (2D) or Solid (3D).",
        k => grid(l1Ext.map((it, i) => {
          if (it.type === "id") {
            return qcell(i + 1, `Name this solid figure:`, `${shapeSvg(it.s.kind, { size: 56 })}${choice(k, SOLID_NAMES, SOLID_NAMES.indexOf(it.s.name))}`, true);
          }
          return qcell(i + 1, `Is a <b>${it.name}</b> 2D or 3D?`, `${shapeSvg(it.kind, { size: 56 })}${choice(k, ["Plane (2D)", "Solid (3D)"], it.is3d ? 1 : 0)}`, true);
        }), 2),
        `Plane (2D) figures are flat; Solid (3D) figures have depth and occupy 3D space.`
      );

      const l2 = ctx.rng.shuffle(SOLIDS.slice(0, 4));
      l2.forEach((s, i) => ctx.rec(2, i + 1, `${s.name}: F, E, V`, `F=${s.faces}, E=${s.edges}, V=${s.verts}`));
      const s2 = sheet(G, ctx, 2, "Describing Solid Figures", "Faces, Edges, Vertices & Face Shapes",
        "Count the flat faces, edges, and vertices of each solid figure.",
        k => grid(l2.map((s, i) => qcell(i + 1, `<b>${s.name}</b> (${s.faceShape}):`,
          `${shapeSvg(s.kind, { size: 62 })}` +
          `<div class="qrow">Faces: ${inp(k, String(s.faces), { w: "42px" })} &nbsp; Edges: ${inp(k, String(s.edges), { w: "42px" })} &nbsp; Vertices: ${inp(k, String(s.verts), { w: "42px" })}</div>`, true)), 2),
        `Remember: a sphere has 0 flat faces, 0 edges, and 0 vertices.`
      );

      // L3: Mixed riddle, 2D-vs-3D compare, attribute cmp, multi-select
      const rid = ctx.rng.pick([
        { q: "Mystery solid: <b>5 faces</b> (1 square, 4 triangles), <b>8 edges</b>, <b>5 vertices</b>.", ans: 2 },
        { q: "Mystery solid: <b>2 circular bases</b> and <b>1 curved surface</b> (like a soup can).", ans: 4 },
        { q: "Mystery solid: <b>1 circular base</b>, <b>1 curved surface</b>, and 1 apex.", ans: 5 }
      ]);
      ctx.rec(3, 1, rid.q.replace(/<[^>]+>/g, ""), SOLID_NAMES[rid.ans]);
      ctx.rec(3, 2, "Compare edges: Cube (12) vs Square Pyramid (8)", ">");
      ctx.rec(3, 3, "Select all solids with 6 flat faces", "Cube, Rectangular Prism");
      ctx.rec(3, 4, "Square (2D) vs Cube (3D): true statements", "Square is 2D & Cube is 3D; Every face of a cube is a square");

      const s3 = sheet(G, ctx, 3, "Plane & Solid Figures Mastery", "Riddles, Comparisons & 2D/3D Relationships",
        "Solve each solid-figure riddle, comparison, and 2D-vs-3D reasoning question.",
        k => grid([
          qcell(1, rid.q, choice(k, SOLID_NAMES, rid.ans), true),
          qcell(2, `Compare the number of <b>edges</b>:`,
            `<div class="qrow" style="justify-content:center;gap:8px">${shapeSvg("cube", { size: 52 })}${cmp(k, ">")}${shapeSvg("pyramid", { size: 52 })}</div><div class="small">Cube vs. Square Pyramid</div>`, true),
          qcell(3, `Select <b>ALL</b> solids with <b>6 flat faces</b>:`,
            choice(k, ["Cube", "Rectangular Prism", "Square Pyramid", "Cylinder"], [0, 1], true), true),
          qcell(4, `Select <b>ALL</b> true statements comparing a <b>Square</b> and a <b>Cube</b>:`,
            `<div class="qrow" style="justify-content:center;gap:10px">${shapeSvg("square", { size: 46 })}<b>vs</b>${shapeSvg("cube", { size: 50 })}</div>` +
            choice(k, ["Square is 2D; Cube is 3D", "Every face of a cube is a square", "Both have 12 edges"], [0, 1], true), true)
        ], 2),
        `Relate each 3D solid back to the 2D shapes that form its flat faces or bases!`
      );
      return { 1: s1, 2: s2, 3: s3 };
    }
  });

})();
