/* Virginia 2023 Grade 3 Math SOL — Measurement and Geometry (MG)
 * Covers all 19 MG standards:
 *  - 3.MG.1, 3.MG.1.a, 3.MG.1.b, 3.MG.1.c (measurement units, estimate vs. exact, length/weight/volume, compare estimates)
 *  - 3.MG.2, 3.MG.2.a, 3.MG.2.b (area by square units, perimeter of polygons up to 6 sides)
 *  - 3.MG.3, 3.MG.3.a, 3.MG.3.b, 3.MG.3.c (time to the nearest minute, matching written/analog/digital, 1-hour elapsed time)
 *  - 3.MG.4, 3.MG.4.a–3.MG.4.g (polygons: definition, classify, name, real-world, compare, combine, subdivide)
 */
(() => {
  "use strict";

  // ---------------------------------------------------------------- Shared Helpers & Custom SVGs
  const fmtHalf = v => {
    const w = Math.floor(v);
    const hasHalf = Math.abs(v - w - 0.5) < 1e-6;
    if (!hasHalf) return String(w);
    return w ? `${w} 1/2` : "1/2";
  };
  const fmtHalfHtml = v => {
    const w = Math.floor(v);
    const hasHalf = Math.abs(v - w - 0.5) < 1e-6;
    if (!hasHalf) return String(w);
    return mixed(w, 1, 2);
  };
  const halfAns = (v, unit = "") => {
    const txt = fmtHalf(v);
    const dec = Number.isInteger(v) ? String(v) : v.toFixed(1);
    const u = unit ? ` ${unit}` : "";
    const parts = [txt + u];
    if (dec !== txt) parts.push(dec + u);
    if (u) {
      parts.push(txt);
      if (dec !== txt) parts.push(dec);
    }
    return [...new Set(parts)].join("||");
  };

  function fmtTime(h, m) {
    return `${h}:${String(m).padStart(2, "0")}`;
  }

  function timeToWords(h, m, rng) {
    const nextH = (h % 12) + 1;
    if (m === 0) return `${h} o'clock`;
    if (m === 15) return rng && rng.next() < 0.5 ? `quarter past ${h}` : `fifteen minutes after ${h}`;
    if (m === 30) return rng && rng.next() < 0.5 ? `half past ${h}` : `thirty minutes after ${h}`;
    if (m === 45) return rng && rng.next() < 0.5 ? `quarter to ${nextH}` : `forty-five minutes after ${h}`;
    if (m >= 48 && rng && rng.next() < 0.55) {
      const rem = 60 - m;
      return `${wordUnder1000(rem)} ${rem === 1 ? "minute" : "minutes"} before ${nextH}`;
    }
    const prep = rng && rng.next() < 0.5 ? "after" : "past";
    return `${wordUnder1000(m)} ${m === 1 ? "minute" : "minutes"} ${prep} ${h}`;
  }

  function digitalBadge(h, m, ap = "") {
    return `<span style="display:inline-block;padding:3px 9px;border:1.6px solid #1e293b;border-radius:6px;background:#f1f5f9;font-family:monospace;font-size:13pt;font-weight:700;letter-spacing:0.04em">${fmtTime(h, m)}${ap ? ` <span style="font-size:9.5pt;font-family:inherit">${ap}</span>` : ""}</span>`;
  }

  function shuffleOpts(rng, correct, distractors) {
    const arr = [{ txt: correct, ok: true }, ...distractors.map(d => ({ txt: d, ok: false }))];
    const sh = rng.shuffle(arr);
    return { opts: sh.map(x => x.txt), idx: sh.findIndex(x => x.ok) };
  }

  // Dial weight scale SVG (lb or kg)
  function scaleSvg({ max = 10, val = 4, unit = "lb", label = "bag", w = 132, h = 98 }) {
    const cx = w / 2, cy = 62, r = 30;
    const parts = [
      // Platform + object
      `<rect x="${cx - 34}" y="18" width="68" height="6" rx="2" fill="#cbd5e1" stroke="${INK}" stroke-width="1.2"/>`,
      `<line x1="${cx}" y1="24" x2="${cx}" y2="${cy - r}" stroke="${INK}" stroke-width="2.4"/>`,
      `<rect x="${cx - 26}" y="3" width="52" height="15" rx="4" fill="#fde68a" stroke="#92400e" stroke-width="1.1"/>`,
      `<text x="${cx}" y="13.5" text-anchor="middle" font-size="8.5" font-weight="700" fill="#78350f">${label}</text>`,
      // Scale body
      `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="${INK}" stroke-width="1.6"/>`
    ];
    for (let i = 0; i < max; i++) {
      const a = (-90 + (360 * i) / max) * Math.PI / 180;
      const major = (max <= 10) || (i % 2 === 0);
      const r0 = r - (major ? 6 : 3.5), r1 = r - 1;
      parts.push(`<line x1="${(cx + r0 * Math.cos(a)).toFixed(1)}" y1="${(cy + r0 * Math.sin(a)).toFixed(1)}" x2="${(cx + r1 * Math.cos(a)).toFixed(1)}" y2="${(cy + r1 * Math.sin(a)).toFixed(1)}" stroke="${INK}" stroke-width="${major ? 1.2 : 0.8}"/>`);
      if (major) {
        const tx = cx + (r - 11.5) * Math.cos(a), ty = cy + (r - 11.5) * Math.sin(a) + 3;
        parts.push(`<text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" text-anchor="middle" font-size="7.8" font-weight="700" fill="${INK}">${i}</text>`);
      }
    }
    const pa = (-90 + (360 * (val % max)) / max) * Math.PI / 180;
    parts.push(`<line x1="${cx}" y1="${cy}" x2="${(cx + (r - 7) * Math.cos(pa)).toFixed(1)}" y2="${(cy + (r - 7) * Math.sin(pa)).toFixed(1)}" stroke="#b3261e" stroke-width="2.1" stroke-linecap="round"/>`);
    parts.push(`<circle cx="${cx}" cy="${cy}" r="2.6" fill="${INK}"/>`);
    parts.push(`<text x="${cx}" y="${cy + 14}" text-anchor="middle" font-size="8" font-weight="700" fill="#475569">${unit}</text>`);
    return `<span class="svgwrap"><svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" font-family="AH,Arial">${parts.join("")}</svg></span>`;
  }

  // Liquid volume beaker / measuring pitcher SVG
  function beakerSvg({ max = 8, val = 5, step = 1, unit = "cups", w = 112, h = 94 }) {
    const L = 24, Rr = 76, T = 10, B = 84;
    const bw = Rr - L, bh = B - T;
    const fillH = Math.max(0, Math.min(1, val / max)) * bh;
    const parts = [
      // Liquid fill
      `<rect x="${L + 1}" y="${(B - fillH).toFixed(1)}" width="${bw - 2}" height="${fillH.toFixed(1)}" fill="#93c5fd" opacity="0.85"/>`,
      `<line x1="${L + 1}" y1="${(B - fillH).toFixed(1)}" x2="${Rr - 1}" y2="${(B - fillH).toFixed(1)}" stroke="#1d4ed8" stroke-width="1.5"/>`,
      // Beaker outline & spout
      `<path d="M${L - 4} ${T} L${L} ${T + 4} L${L} ${B} L${Rr} ${B} L${Rr} ${T} " fill="none" stroke="${INK}" stroke-width="1.6"/>`
    ];
    for (let v = step; v <= max; v += step) {
      const y = B - (v / max) * bh;
      const major = (max <= 8) || (v % (step * 2) === 0) || v === max;
      parts.push(`<line x1="${Rr - (major ? 10 : 6)}" y1="${y.toFixed(1)}" x2="${Rr}" y2="${y.toFixed(1)}" stroke="${INK}" stroke-width="${major ? 1.2 : 0.8}"/>`);
      if (major) {
        parts.push(`<text x="${Rr + 4}" y="${(y + 3).toFixed(1)}" text-anchor="start" font-size="8.5" font-weight="700" fill="${INK}">${v}</text>`);
      }
    }
    parts.push(`<text x="${(L + Rr) / 2}" y="${h - 1}" text-anchor="middle" font-size="8.5" font-weight="700" fill="#334155">${unit}</text>`);
    return `<span class="svgwrap"><svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" font-family="AH,Arial">${parts.join("")}</svg></span>`;
  }

  // Irregular / composite gridded polygon SVG for area (and optional perimeter)
  function polyGridSvg(cells, opts = {}) {
    // cells: array of [r, c]
    const cs = opts.cs || 15;
    const maxR = Math.max(...cells.map(p => p[0])) + 1;
    const maxC = Math.max(...cells.map(p => p[1])) + 1;
    const set = new Set(cells.map(p => `${p[0]},${p[1]}`));
    const W = maxC * cs + 14, Hh = maxR * cs + 14;
    const fill = opts.fill || "#dbeafe";
    const parts = [];
    for (const [r, c] of cells) {
      const x = 7 + c * cs, y = 7 + r * cs;
      parts.push(`<rect x="${x}" y="${y}" width="${cs}" height="${cs}" fill="${fill}" stroke="#94a3b8" stroke-width="0.7"/>`);
      // Outer bold boundary segments where neighbor is absent
      if (!set.has(`${r - 1},${c}`)) parts.push(`<line x1="${x}" y1="${y}" x2="${x + cs}" y2="${y}" stroke="${INK}" stroke-width="1.8" stroke-linecap="square"/>`);
      if (!set.has(`${r + 1},${c}`)) parts.push(`<line x1="${x}" y1="${y + cs}" x2="${x + cs}" y2="${y + cs}" stroke="${INK}" stroke-width="1.8" stroke-linecap="square"/>`);
      if (!set.has(`${r},${c - 1}`)) parts.push(`<line x1="${x}" y1="${y}" x2="${x}" y2="${y + cs}" stroke="${INK}" stroke-width="1.8" stroke-linecap="square"/>`);
      if (!set.has(`${r},${c + 1}`)) parts.push(`<line x1="${x + cs}" y1="${y}" x2="${x + cs}" y2="${y + cs}" stroke="${INK}" stroke-width="1.8" stroke-linecap="square"/>`);
    }
    return `<span class="svgwrap"><svg width="${W}" height="${Hh}" viewBox="0 0 ${W} ${Hh}" xmlns="http://www.w3.org/2000/svg">${parts.join("")}</svg></span>`;
  }

  function polyGridPerimeter(cells) {
    const set = new Set(cells.map(p => `${p[0]},${p[1]}`));
    let p = 0;
    for (const [r, c] of cells) {
      if (!set.has(`${r - 1},${c}`)) p++;
      if (!set.has(`${r + 1},${c}`)) p++;
      if (!set.has(`${r},${c - 1}`)) p++;
      if (!set.has(`${r},${c + 1}`)) p++;
    }
    return p;
  }

  // Labeled polygon SVG (3 to 6 sides) for perimeter
  function labeledPolySvg(pts, labels, opts = {}) {
    // pts: [[x,y], ...] clockwise in 0..140 x 0..86 space
    const w = opts.w || 168, h = opts.h || 98;
    const fill = opts.fill || "#eff6ff";
    const cx = pts.reduce((s, p) => s + p[0], 0) / pts.length;
    const cy = pts.reduce((s, p) => s + p[1], 0) / pts.length;
    const parts = [
      `<polygon points="${pts.map(p => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ")}" fill="${fill}" stroke="${INK}" stroke-width="1.6"/>`
    ];
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i], b = pts[(i + 1) % pts.length];
      const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
      // Outward normal from centroid
      let dx = mx - cx, dy = my - cy;
      // Better: perpendicular to edge pointing away from centroid
      let nx = b[1] - a[1], ny = -(b[0] - a[0]);
      if (nx * dx + ny * dy < 0) { nx = -nx; ny = -ny; }
      const len = Math.hypot(nx, ny) || 1;
      const dist = opts.labelDist || 12;
      const lx = mx + (nx / len) * dist;
      const ly = my + (ny / len) * dist + 3.5;
      const lab = labels[i];
      const isMissing = lab === "?";
      parts.push(`<text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="middle" font-size="9.8" font-weight="700" fill="${isMissing ? "#b3261e" : INK}">${lab}</text>`);
    }
    return `<span class="svgwrap"><svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" font-family="AH,Arial">${parts.join("")}</svg></span>`;
  }

  function polyShapePts(n, w = 168, h = 98, variant = 0) {
    const cx = w / 2, cy = h / 2;
    if (n === 3) {
      if (variant % 3 === 0) return [[cx, 16], [cx + 46, 78], [cx - 46, 78]];
      if (variant % 3 === 1) return [[cx - 40, 18], [cx + 46, 76], [cx - 40, 76]];
      return [[cx - 18, 16], [cx + 48, 52], [cx - 44, 78]];
    }
    if (n === 4) {
      if (variant % 3 === 0) return [[cx - 44, 22], [cx + 44, 22], [cx + 44, 74], [cx - 44, 74]];
      if (variant % 3 === 1) return [[cx - 28, 20], [cx + 28, 20], [cx + 48, 76], [cx - 48, 76]];
      return [[cx - 32, 20], [cx + 32, 20], [cx + 32, 76], [cx - 32, 76]];
    }
    if (n === 5) {
      if (variant % 2 === 0) {
        const r = 33, pts = [];
        for (let i = 0; i < 5; i++) {
          const a = -Math.PI / 2 + (2 * Math.PI * i) / 5;
          pts.push([cx + r * Math.cos(a), cy + 3 + r * Math.sin(a)]);
        }
        return pts;
      }
      // House pentagon
      return [[cx, 15], [cx + 38, 40], [cx + 38, 78], [cx - 38, 78], [cx - 38, 40]];
    }
    // n === 6
    const rx = variant % 2 === 0 ? 35 : 44, ry = 31;
    const pts = [];
    for (let i = 0; i < 6; i++) {
      const a = (Math.PI / 3) * i;
      pts.push([cx + rx * Math.cos(a), cy + ry * Math.sin(a)]);
    }
    return pts;
  }

  // Polygon variants (regular + irregular + rotated) for 3.MG.4
  const POLY_NAMES = { 3: "triangle", 4: "quadrilateral", 5: "pentagon", 6: "hexagon", 8: "octagon" };
  const POLY_LABELS = ["Triangle", "Quadrilateral", "Pentagon", "Hexagon", "Octagon"];
  const POLY_SIDES_LIST = [3, 4, 5, 6, 8];

  function polyVariantSvg(sides, variant = 0, rotDeg = 0, opts = {}) {
    const sz = opts.size || 72;
    const cx = sz / 2, cy = sz / 2, r = sz * 0.36;
    const fill = opts.fill || "#eff6ff";
    let pts = [];
    if (variant === 0) {
      for (let i = 0; i < sides; i++) {
        const a = -Math.PI / 2 + (2 * Math.PI * i) / sides + (rotDeg * Math.PI / 180);
        pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
      }
    } else {
      const templates = {
        3: [
          [[-0.85, 0.72], [0.85, 0.72], [-0.45, -0.82]],
          [[-0.9, 0.55], [0.95, 0.2], [-0.35, -0.82]]
        ],
        4: [
          [[-0.65, -0.62], [0.65, -0.62], [0.95, 0.62], [-0.95, 0.62]], // trapezoid
          [[-0.55, -0.65], [0.95, -0.65], [0.55, 0.65], [-0.95, 0.65]], // parallelogram
          [[0, -0.88], [0.72, -0.15], [0, 0.88], [-0.72, -0.15]]         // kite
        ],
        5: [
          [[0, -0.86], [0.82, -0.18], [0.82, 0.78], [-0.82, 0.78], [-0.82, -0.18]], // house
          [[-0.82, -0.58], [0.35, -0.58], [0.92, 0], [0.35, 0.58], [-0.82, 0.58]]   // tag
        ],
        6: [
          [[-0.82, -0.82], [-0.08, -0.82], [-0.08, 0.08], [0.82, 0.08], [0.82, 0.82], [-0.82, 0.82]], // L-hexagon
          [[-0.52, -0.72], [0.52, -0.72], [0.96, 0], [0.52, 0.72], [-0.52, 0.72], [-0.96, 0]]          // stretched hex
        ],
        8: [
          [[-0.86, -0.78], [0.86, -0.78], [0.86, -0.1], [0.32, -0.1], [0.32, 0.78], [-0.32, 0.78], [-0.32, -0.1], [-0.86, -0.1]], // T-octagon
          [[-0.42, -0.84], [0.42, -0.84], [0.88, -0.35], [0.88, 0.35], [0.42, 0.84], [-0.42, 0.84], [-0.88, 0.35], [-0.88, -0.35]]
        ]
      };
      const arr = templates[sides];
      const tpl = arr[(variant - 1) % arr.length];
      const rad = (rotDeg * Math.PI) / 180;
      const co = Math.cos(rad), si = Math.sin(rad);
      pts = tpl.map(([x, y]) => [cx + r * (x * co - y * si), cy + r * (x * si + y * co)]);
    }
    const pStr = pts.map(p => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");
    return `<span class="svgwrap"><svg width="${sz}" height="${sz}" viewBox="0 0 ${sz} ${sz}" xmlns="http://www.w3.org/2000/svg"><polygon points="${pStr}" fill="${fill}" stroke="${INK}" stroke-width="1.6"/></svg></span>`;
  }

  // Non-polygon SVGs (curves, open shapes, crossing lines, 3D solids)
  function nonPolySvg(kind, sz = 68) {
    const cx = sz / 2, cy = sz / 2, r = sz * 0.36;
    const fill = "#fef3c7";
    let body = "";
    if (kind === "circle") {
      body = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" stroke="${INK}" stroke-width="1.6"/>`;
    } else if (kind === "oval") {
      body = `<ellipse cx="${cx}" cy="${cy}" rx="${r * 1.15}" ry="${r * 0.72}" fill="${fill}" stroke="${INK}" stroke-width="1.6"/>`;
    } else if (kind === "semicircle") {
      body = `<path d="M${cx - r} ${cy + 8} A${r} ${r} 0 0 1 ${cx + r} ${cy + 8} Z" fill="${fill}" stroke="${INK}" stroke-width="1.6"/>`;
    } else if (kind === "open_rect") {
      body = `<polyline points="${cx - 22},${cy - 18} ${cx + 22},${cy - 18} ${cx + 22},${cy + 18} ${cx - 22},${cy + 18} ${cx - 22},${cy + 2}" fill="none" stroke="${INK}" stroke-width="1.9" stroke-linecap="round"/>`;
    } else if (kind === "open_tri") {
      body = `<polyline points="${cx - 22},${cy + 18} ${cx},${cy - 20} ${cx + 22},${cy + 18} ${cx + 4},${cy + 18}" fill="none" stroke="${INK}" stroke-width="1.9" stroke-linecap="round"/>`;
    } else if (kind === "open_u") {
      body = `<polyline points="${cx - 22},${cy - 18} ${cx - 22},${cy + 18} ${cx + 22},${cy + 18} ${cx + 22},${cy - 18}" fill="none" stroke="${INK}" stroke-width="1.9" stroke-linecap="round"/>`;
    } else if (kind === "bowtie") {
      body = `<polygon points="${cx - 24},${cy - 18} ${cx - 24},${cy + 18} ${cx + 24},${cy - 18} ${cx + 24},${cy + 18}" fill="${fill}" stroke="${INK}" stroke-width="1.6"/>`;
    } else if (kind === "hourglass") {
      body = `<polygon points="${cx - 20},${cy - 22} ${cx + 20},${cy - 22} ${cx - 20},${cy + 22} ${cx + 20},${cy + 22}" fill="${fill}" stroke="${INK}" stroke-width="1.6"/>`;
    } else if (kind === "arch") {
      body = `<path d="M${cx - 20} ${cy + 20} L${cx - 20} ${cy - 2} A20 20 0 0 1 ${cx + 20} ${cy - 2} L${cx + 20} ${cy + 20} Z" fill="${fill}" stroke="${INK}" stroke-width="1.6"/>`;
    } else if (kind === "crescent") {
      body = `<path d="M${cx + 12} ${cy - 20} A22 22 0 1 0 ${cx + 12} ${cy + 20} A15 17 0 1 1 ${cx + 12} ${cy - 20} Z" fill="${fill}" stroke="${INK}" stroke-width="1.6"/>`;
    } else if (kind === "wave_box") {
      body = `<path d="M${cx - 22} ${cy - 16} Q${cx} ${cy - 28} ${cx + 22} ${cy - 16} L${cx + 22} ${cy + 18} L${cx - 22} ${cy + 18} Z" fill="${fill}" stroke="${INK}" stroke-width="1.6"/>`;
    } else if (kind === "angle_v") {
      body = `<polyline points="${cx - 22},${cy - 16} ${cx},${cy + 20} ${cx + 22},${cy - 16}" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>`;
    } else if (kind === "cube") {
      return shapeSvg("cube", { size: sz });
    } else {
      return shapeSvg("cylinder", { size: sz });
    }
    return `<span class="svgwrap"><svg width="${sz}" height="${sz}" viewBox="0 0 ${sz} ${sz}" xmlns="http://www.w3.org/2000/svg">${body}</svg></span>`;
  }

  // ================================================================ 3.MG.1.a
  // Choose appropriate units & decide estimate vs. exact measurement
  const UNIT_ITEMS = [
    // Length
    { obj: "length of a crayon", attr: "length", ans: "inches", dist: ["yards", "pounds", "liters"], cat: "length" },
    { obj: "length of a paper clip", attr: "length", ans: "centimeters", dist: ["meters", "kilograms", "gallons"], cat: "length" },
    { obj: "height of a classroom door", attr: "length", ans: "feet", dist: ["inches", "cups", "pounds"], cat: "length" },
    { obj: "length of a soccer field", attr: "length", ans: "yards", dist: ["inches", "centimeters", "pints"], cat: "length" },
    { obj: "width of a school hallway", attr: "length", ans: "meters", dist: ["centimeters", "liters", "pounds"], cat: "length" },
    { obj: "length of a pencil", attr: "length", ans: "inches", dist: ["yards", "meters", "quarts"], cat: "length" },
    { obj: "width of a fingernail", attr: "length", ans: "centimeters", dist: ["meters", "yards", "gallons"], cat: "length" },
    { obj: "length of a school bus", attr: "length", ans: "feet", dist: ["inches", "centimeters", "cups"], cat: "length" },
    { obj: "height of a flagpole", attr: "length", ans: "meters", dist: ["centimeters", "kilograms", "pints"], cat: "length" },
    { obj: "length of a playground slide", attr: "length", ans: "yards", dist: ["inches", "cups", "pounds"], cat: "length" },
    { obj: "width of a math notebook", attr: "length", ans: "inches", dist: ["yards", "feet", "gallons"], cat: "length" },
    { obj: "length of a ladybug", attr: "length", ans: "centimeters", dist: ["meters", "feet", "liters"], cat: "length" },
    // Weight / Mass
    { obj: "weight of a watermelon", attr: "weight", ans: "pounds", dist: ["inches", "cups", "yards"], cat: "weight" },
    { obj: "mass of a filled backpack", attr: "mass", ans: "kilograms", dist: ["meters", "liters", "centimeters"], cat: "weight" },
    { obj: "weight of a pet dog", attr: "weight", ans: "pounds", dist: ["feet", "quarts", "centimeters"], cat: "weight" },
    { obj: "mass of a bicycle", attr: "mass", ans: "kilograms", dist: ["centimeters", "liters", "cups"], cat: "weight" },
    { obj: "weight of a bag of apples", attr: "weight", ans: "pounds", dist: ["yards", "pints", "meters"], cat: "weight" },
    { obj: "mass of a large pumpkin", attr: "mass", ans: "kilograms", dist: ["meters", "gallons", "inches"], cat: "weight" },
    { obj: "weight of a bowling ball", attr: "weight", ans: "pounds", dist: ["liters", "feet", "cups"], cat: "weight" },
    { obj: "mass of a stack of textbooks", attr: "mass", ans: "kilograms", dist: ["yards", "quarts", "centimeters"], cat: "weight" },
    // Liquid volume
    { obj: "milk in a small glass", attr: "liquid volume", ans: "cups", dist: ["gallons", "yards", "pounds"], cat: "volume" },
    { obj: "water in a large fish tank", attr: "liquid volume", ans: "gallons", dist: ["cups", "inches", "pounds"], cat: "volume" },
    { obj: "juice in a large bottle", attr: "liquid volume", ans: "liters", dist: ["meters", "kilograms", "yards"], cat: "volume" },
    { obj: "cream in a small carton", attr: "liquid volume", ans: "pints", dist: ["gallons", "feet", "pounds"], cat: "volume" },
    { obj: "soup in a medium pot", attr: "liquid volume", ans: "quarts", dist: ["inches", "pounds", "meters"], cat: "volume" },
    { obj: "water in a bathtub", attr: "liquid volume", ans: "gallons", dist: ["cups", "centimeters", "kilograms"], cat: "volume" },
    { obj: "water in a sports bottle", attr: "liquid volume", ans: "liters", dist: ["kilograms", "meters", "yards"], cat: "volume" },
    { obj: "batter for one batch of muffins", attr: "liquid volume", ans: "cups", dist: ["gallons", "feet", "pounds"], cat: "volume" },
    { obj: "ice cream in a small tub", attr: "liquid volume", ans: "pints", dist: ["yards", "kilograms", "centimeters"], cat: "volume" },
    { obj: "lemonade in a picnic pitcher", attr: "liquid volume", ans: "quarts", dist: ["inches", "kilograms", "yards"], cat: "volume" }
  ];

  const EST_EXACT_SCENARIOS = [
    { text: (nm) => `${nm} is cutting glass to fit tightly inside a wooden picture frame.`, ans: "Exact", why: "The glass must fit the frame precisely." },
    { text: (nm) => `${nm} wants to know about how much water a backyard kiddie pool holds.`, ans: "Estimate", why: "An approximate amount is enough." },
    { text: (nm) => `${nm} is measuring medicine to give to a sick puppy.`, ans: "Exact", why: "Medicine requires an exact dose." },
    { text: (nm) => `${nm} wants to know about how far it is from the classroom to the gym.`, ans: "Estimate", why: "Only a rough distance is needed." },
    { text: (nm) => `${nm} is sewing a hem on curtains to match the exact window height.`, ans: "Exact", why: "Curtains need an exact length to fit." },
    { text: (nm) => `${nm} wants to guess about how heavy a pumpkin is for a fall contest.`, ans: "Estimate", why: "Guessing uses an estimate." },
    { text: (nm) => `${nm} is following a cake recipe that calls for 2 cups of milk.`, ans: "Exact", why: "Baking requires exact measurements." },
    { text: (nm) => `${nm} wants to know roughly how many feet long a playground fence is.`, ans: "Estimate", why: "'Roughly' signals an estimate." },
    { text: (nm) => `${nm} is cutting a wooden board to replace a broken bookshelf.`, ans: "Exact", why: "The board must fit the shelf brackets." },
    { text: (nm) => `${nm} wants to know about how many liters of punch to buy for a picnic.`, ans: "Estimate", why: "Planning party drinks uses an estimate." },
    { text: (nm) => `${nm} is shipping a box where the post office charges by exact pound.`, ans: "Exact", why: "Postage requires an exact weight." },
    { text: (nm) => `${nm} wants to know about how tall a pine tree in the park is.`, ans: "Estimate", why: "An approximate height is enough." },
    { text: (nm) => `${nm} is measuring ribbon to wrap tightly around a photo border.`, ans: "Exact", why: "The border needs an exact cut." },
    { text: (nm) => `${nm} wonders about how many cups of water fit in a sand bucket.`, ans: "Estimate", why: "'About how many' signals an estimate." },
    { text: (nm) => `${nm} is mixing science chemicals that must be measured to the exact milliliter.`, ans: "Exact", why: "Experiments need exact amounts." },
    { text: (nm) => `${nm} wants to tell a friend about how heavy a new bicycle feels.`, ans: "Estimate", why: "A rough weight works for describing it." },
    { text: (nm) => `${nm} is installing a new door that must fit snugly in the doorway.`, ans: "Exact", why: "A door needs exact width and height." },
    { text: (nm) => `${nm} wants to know about how long a hallway banner looks.`, ans: "Estimate", why: "'About how long' calls for an estimate." }
  ];

  const BENCHMARK_ITEMS = [
    { q: "About how long is an unsharpened pencil?", ans: "7 inches", dist: ["7 feet", "7 yards", "7 meters"] },
    { q: "About how tall is a classroom door?", ans: "7 feet", dist: ["7 inches", "7 yards", "7 centimeters"] },
    { q: "About how much does a standard loaf of bread weigh?", ans: "1 pound", dist: ["15 pounds", "50 pounds", "100 pounds"] },
    { q: "About how much water fits in a large kitchen pitcher?", ans: "2 quarts", dist: ["20 gallons", "100 cups", "50 liters"] },
    { q: "About how wide is a student's desk?", ans: "60 centimeters", dist: ["6 centimeters", "60 meters", "60 yards"] },
    { q: "About how much does a textbook weigh?", ans: "1 kilogram", dist: ["20 kilograms", "50 kilograms", "100 kilograms"] },
    { q: "About how much milk is in a large grocery jug?", ans: "1 gallon", dist: ["1 cup", "20 gallons", "50 liters"] },
    { q: "About how long is a classroom whiteboard?", ans: "3 yards", dist: ["3 inches", "3 centimeters", "30 yards"] },
    { q: "About how much liquid is in a school milk carton?", ans: "1 cup", dist: ["1 gallon", "5 quarts", "10 liters"] },
    { q: "About how heavy is a third-grade student's loaded backpack?", ans: "4 kilograms", dist: ["40 kilograms", "100 kilograms", "400 kilograms"] },
    { q: "About how long is a new crayon?", ans: "9 centimeters", dist: ["9 meters", "9 feet", "9 yards"] },
    { q: "About how much water does a large reusable bottle hold?", ans: "1 liter", dist: ["10 liters", "25 liters", "100 liters"] },
    { q: "About how heavy is a medium watermelon?", ans: "10 pounds", dist: ["1 pound", "100 pounds", "500 pounds"] },
    { q: "About how long is a baseball bat?", ans: "1 yard", dist: ["1 inch", "10 yards", "1 centimeter"] },
    { q: "About how much juice fits in a small travel thermos?", ans: "1 pint", dist: ["10 gallons", "15 quarts", "20 liters"] }
  ];

  register({
    code: "3.MG.1.a",
    strand: "MG",
    title: "Choose Measurement Units & Estimate vs. Exact",
    levels: ["Best Unit for an Object", "Estimate vs. Exact Measurement", "Benchmarks & Unit Reasoning"],
    build(ctx) {
      // Level 1: 6 best-unit problems
      const l1 = ctx.gen(6, rng => {
        const it = rng.pick(UNIT_ITEMS);
        const sh = shuffleOpts(rng, it.ans, it.dist);
        return { id: `u:${it.obj}`, it, sh };
      });
      l1.forEach((p, i) => ctx.rec(1, i + 1, `Best unit for the ${p.it.obj}`, p.it.ans, p.it.attr));

      // Level 2: 6 estimate vs. exact scenarios
      const l2 = ctx.gen(6, rng => {
        const idx = rng.int(0, EST_EXACT_SCENARIOS.length - 1);
        const nm = rng.pick(NAMES);
        const sc = EST_EXACT_SCENARIOS[idx];
        return { id: `ee:${idx}:${nm}`, idx, nm, text: sc.text(nm), ans: sc.ans, why: sc.why };
      });
      l2.forEach((p, i) => ctx.rec(2, i + 1, p.text, p.ans, p.why));

      // Level 3: 5 benchmark & reasoning problems (3 benchmarks + 2 estimate/exact + unit)
      const l3a = ctx.gen(3, rng => {
        const it = rng.pick(BENCHMARK_ITEMS);
        const sh = shuffleOpts(rng, it.ans, it.dist);
        return { id: `bm:${it.q}`, q: it.q, ans: it.ans, sh };
      });
      const l3b = ctx.gen(2, rng => {
        const scIdx = rng.int(0, EST_EXACT_SCENARIOS.length - 1);
        const uIt = rng.pick(UNIT_ITEMS);
        const nm = rng.pick(NAMES);
        const sc = EST_EXACT_SCENARIOS[scIdx];
        const shU = shuffleOpts(rng, uIt.ans, uIt.dist.slice(0, 2));
        return { id: `mix:${scIdx}:${uIt.obj}:${nm}`, text: sc.text(nm), ansEE: sc.ans, uObj: uIt.obj, ansU: uIt.ans, shU };
      });
      l3a.forEach((p, i) => ctx.rec(3, i + 1, p.q, p.ans, "Benchmark"));
      l3b.forEach((p, i) => ctx.rec(3, i + 4, `${p.text} + unit for ${p.uObj}`, `${p.ansEE}; ${p.ansU}`, "Combined"));

      return {
        1: sheet(GRADE, ctx, 1, "Choose the Best Unit", "Length, weight/mass, and liquid volume",
          "Circle the best unit to measure each object.",
          key => grid(l1.map((p, i) => qcell(i + 1, `Which unit is best to measure the <b>${p.it.obj}</b>?`,
            choice(key, p.sh.opts, p.sh.idx))), 2),
          `Length of a crayon → <b>inches</b> (a yard is much too large).`),
        2: sheet(GRADE, ctx, 2, "Estimate or Exact Measurement?", "Decide when an estimate or exact measurement is needed",
          "Read each situation and circle whether an <b>Estimate</b> or an <b>Exact</b> measurement is needed.",
          key => vlist(l2.map((p, i) => `<div class="qhead"><span class="qn">${i + 1})</span><span>${p.text}</span></div>` +
            `<div class="qrow">${choice(key, ["Estimate", "Exact"], p.ans === "Estimate" ? 0 : 1)}${key ? `<span class="small">(${p.why})</span>` : ""}</div>`)),
          `"Cutting glass for a frame" → <b>Exact</b> &nbsp;|&nbsp; "About how tall is a tree?" → <b>Estimate</b>`),
        3: sheet(GRADE, ctx, 3, "Measurement Benchmarks & Reasoning", "Reason with customary and metric units",
          "Choose the most reasonable measurement or answer both parts of each question.",
          key => vlist([
            ...l3a.map((p, i) => `<div class="qhead"><span class="qn">${i + 1})</span><span>${p.q}</span></div>` +
              `<div class="qrow">${choice(key, p.sh.opts, p.sh.idx)}</div>`),
            ...l3b.map((p, i) => `<div class="qhead"><span class="qn">${i + 4})</span><span>${p.text}</span></div>` +
              `<div class="qrow"><span class="small">Need:</span> ${choice(key, ["Estimate", "Exact"], p.ansEE === "Estimate" ? 0 : 1)} &nbsp;<span class="small">Best unit for ${p.uObj}:</span> ${choice(key, p.shU.opts, p.shU.idx)}</div>`)
          ]),
          `A standard classroom door is about <b>7 feet</b> tall.`)
      };
    }
  });

  // ================================================================ 3.MG.1.b
  // Measure length (nearest 1/2 in, cm), weight (lb, kg), liquid volume
  const RULER_OBJS = ["crayon", "marker", "ribbon", "pencil", "chalk", "eraser", "key", "straw", "twig", "brush", "feather", "nail", "clip", "ribbon"];
  const WEIGHT_OBJS = ["apples", "flour", "books", "melon", "oranges", "pasta", "pears", "rice", "potatoes", "blocks", "clay", "beads"];

  register({
    code: "3.MG.1.b",
    strand: "MG",
    title: "Measure Length, Weight/Mass & Liquid Volume",
    levels: ["Measure Length (1/2 in & cm)", "Measure Weight & Liquid Volume", "Mixed Measurement Practice"],
    build(ctx) {
      // Level 1: 6 ruler problems (3 nearest 1/2 in, 3 cm)
      const l1 = ctx.gen(6, (rng, idx) => {
        const isIn = idx < 3;
        const obj = rng.pick(RULER_OBJS);
        if (isIn) {
          const halfSteps = rng.int(2, 11); // 1.0 to 5.5
          const len = halfSteps / 2;
          return { id: `in:${len}:${obj}`, unit: "in", max: 6, subdiv: 2, len, obj };
        }
        const len = rng.int(2, 11);
        return { id: `cm:${len}:${obj}`, unit: "cm", max: 12, subdiv: 1, len, obj };
      });
      l1.forEach((p, i) => ctx.rec(1, i + 1, `Measure ${p.obj} (${p.unit})`, `${fmtHalf(p.len)} ${p.unit}`, p.unit === "in" ? "Nearest 1/2 in" : "Nearest cm"));

      // Level 2: 3 scaleSvg (lb/kg) + 3 beakerSvg (cups/pints/quarts/gallons/liters)
      const l2 = ctx.gen(6, (rng, idx) => {
        if (idx < 3) {
          const unit = idx % 2 === 0 ? "lb" : "kg";
          const max = rng.pick([8, 10, 12]);
          const val = rng.int(1, max - 1);
          const obj = rng.pick(WEIGHT_OBJS);
          return { id: `wt:${unit}:${max}:${val}:${obj}`, kind: "scale", max, val, unit, obj };
        }
        const unit = rng.pick(["cups", "pints", "quarts", "gallons", "liters"]);
        const max = rng.pick([6, 8, 10]);
        const step = max === 10 ? 2 : 1;
        const val = step === 2 ? rng.int(1, 4) * 2 : rng.int(1, max - 1);
        return { id: `vol:${unit}:${max}:${val}`, kind: "beaker", max, val, step, unit };
      });
      l2.forEach((p, i) => ctx.rec(2, i + 1,
        p.kind === "scale" ? `Read weight of ${p.obj} (${p.unit})` : `Read liquid volume (${p.unit})`,
        `${p.val} ${p.unit}`, p.kind === "scale" ? "Scale" : "Beaker"));

      // Level 3: 2 rulers + 2 scales + 2 beakers with contextual comparison/operation
      const l3 = ctx.gen(6, (rng, idx) => {
        const nm = rng.pick(NAMES);
        if (idx < 2) {
          const isIn = idx === 0;
          const obj = rng.pick(RULER_OBJS);
          const len = isIn ? rng.int(3, 10) / 2 : rng.int(3, 10);
          const extra = isIn ? rng.pick([1, 2]) : rng.int(2, 5);
          const total = len + extra;
          return { id: `l3r:${isIn}:${len}:${extra}:${obj}:${nm}`, kind: "ruler", nm, unit: isIn ? "in" : "cm", max: isIn ? 6 : 12, subdiv: isIn ? 2 : 1, len, extra, total, obj };
        }
        if (idx < 4) {
          const unit = idx === 2 ? "lb" : "kg";
          const max = rng.pick([10, 12]);
          const val = rng.int(2, max - 2);
          const obj = rng.pick(WEIGHT_OBJS);
          const add = rng.int(2, 6);
          return { id: `l3w:${unit}:${val}:${add}:${obj}:${nm}`, kind: "scale", nm, max, val, unit, obj, add, total: val + add };
        }
        const unit = rng.pick(["cups", "pints", "quarts", "liters"]);
        const max = 8;
        const val = rng.int(3, 7);
        const pour = rng.int(1, val - 1);
        return { id: `l3v:${unit}:${val}:${pour}:${nm}`, kind: "beaker", nm, max, val, step: 1, unit, pour, rem: val - pour };
      });
      l3.forEach((p, i) => {
        if (p.kind === "ruler") ctx.rec(3, i + 1, `${p.nm}'s ${p.obj} (${fmtHalf(p.len)} ${p.unit}) + ${p.extra} ${p.unit}`, `${fmtHalf(p.total)} ${p.unit}`, "Ruler + add");
        else if (p.kind === "scale") ctx.rec(3, i + 1, `${p.obj} (${p.val} ${p.unit}) + ${p.add} ${p.unit}`, `${p.total} ${p.unit}`, "Scale + add");
        else ctx.rec(3, i + 1, `Beaker (${p.val} ${p.unit}) minus ${p.pour} ${p.unit}`, `${p.rem} ${p.unit}`, "Beaker − pour");
      });

      return {
        1: sheet(GRADE, ctx, 1, "Measure Length with a Ruler", "Nearest half-inch and nearest centimeter",
          "Measure each object to the nearest <b>½ inch</b> or <b>centimeter</b>.",
          key => grid(l1.map((p, i) => qcell(i + 1, `Measure the <b>${p.obj}</b> (${p.unit === "in" ? "nearest ½ in" : "nearest cm"}):`,
            `${rulerSvg({ max: p.max, subdiv: p.subdiv, objLen: p.len, unit: p.unit, w: 242, objLabel: p.obj })}` +
            `<div class="qrow">Length: ${inp(key, halfAns(p.len, p.unit), { disp: `${fmtHalfHtml(p.len)}`, size: 6 })} <b>${p.unit}</b></div>`, true)), 2),
          `An object ending halfway between 3 and 4 inches is <b>${mixed(3, 1, 2)} in</b>.`),
        2: sheet(GRADE, ctx, 2, "Measure Weight & Liquid Volume", "Pounds, kilograms, cups, pints, quarts, gallons, and liters",
          "Read each scale or measuring container and write the measurement.",
          key => grid(l2.map((p, i) => {
            if (p.kind === "scale") {
              return qcell(i + 1, `What is the weight/mass of the <b>${p.obj}</b>?`,
                `${scaleSvg({ max: p.max, val: p.val, unit: p.unit, label: p.obj })}` +
                `<div class="qrow">Weight: ${inp(key, `${p.val} ${p.unit}||${p.val}`, { disp: String(p.val), size: 5 })} <b>${p.unit}</b></div>`, true);
            }
            return qcell(i + 1, `How much liquid is in the container?`,
              `${beakerSvg({ max: p.max, val: p.val, step: p.step, unit: p.unit })}` +
              `<div class="qrow">Volume: ${inp(key, `${p.val} ${p.unit}||${p.val}`, { disp: String(p.val), size: 5 })} <b>${p.unit}</b></div>`, true);
          }), 2),
          `Read the number at the red pointer on a scale or the top water line on a beaker.`),
        3: sheet(GRADE, ctx, 3, "Measurement Problem Solving", "Read tools and solve one-step measurement problems",
          "Read each measurement tool, then answer the question.",
          key => grid(l3.map((p, i) => {
            if (p.kind === "ruler") {
              return qcell(i + 1, `${p.nm}'s second ${p.obj} is <b>${p.extra} ${p.unit}</b> longer than the one shown. How long is it?`,
                `${rulerSvg({ max: p.max, subdiv: p.subdiv, objLen: p.len, unit: p.unit, w: 238, objLabel: p.obj })}` +
                `<div class="qrow">Answer: ${inp(key, halfAns(p.total, p.unit), { disp: `${fmtHalfHtml(p.total)}`, size: 6 })} <b>${p.unit}</b></div>`, true);
            }
            if (p.kind === "scale") {
              return qcell(i + 1, `${p.nm} adds <b>${p.add} ${p.unit}</b> more ${p.obj}. What is the new weight?`,
                `${scaleSvg({ max: p.max, val: p.val, unit: p.unit, label: p.obj, h: 88 })}` +
                `<div class="qrow">Total: ${inp(key, `${p.total} ${p.unit}||${p.total}`, { disp: String(p.total), size: 5 })} <b>${p.unit}</b></div>`, true);
            }
            return qcell(i + 1, `${p.nm} pours out <b>${p.pour} ${p.unit}</b>. How much liquid is left?`,
              `${beakerSvg({ max: p.max, val: p.val, step: p.step, unit: p.unit, h: 86 })}` +
              `<div class="qrow">Left: ${inp(key, `${p.rem} ${p.unit}||${p.rem}`, { disp: String(p.rem), size: 5 })} <b>${p.unit}</b></div>`, true);
          }), 2),
          `First read the tool carefully, then add or subtract the given amount.`)
      };
    }
  });

  // ================================================================ 3.MG.1.c
  // Compare measurement estimates with actual measurements
  register({
    code: "3.MG.1.c",
    strand: "MG",
    title: "Compare Estimates with Actual Measurements",
    levels: ["Compare Length Estimates", "Compare Weight & Volume Estimates", "Who Estimated Closest?"],
    build(ctx) {
      // Level 1: 4 ruler estimate-vs-actual cards (2x2)
      const l1 = ctx.gen(4, (rng, idx) => {
        const isIn = idx % 2 === 0;
        const nm = rng.pick(NAMES);
        const obj = rng.pick(RULER_OBJS);
        if (isIn) {
          const actual = rng.int(3, 10) / 2;
          const delta = rng.pick([-1.5, -1, -0.5, 0.5, 1, 1.5]);
          const est = Math.max(0.5, Math.min(6, actual + delta));
          if (est === actual) return null;
          const rel = est < actual ? "Too low" : "Too high";
          const diff = Math.abs(est - actual);
          return { id: `c1in:${actual}:${est}:${obj}:${nm}`, nm, obj, unit: "in", max: 6, subdiv: 2, actual, est, rel, diff };
        }
        const actual = rng.int(3, 10);
        const delta = rng.pick([-3, -2, -1, 1, 2, 3]);
        const est = Math.max(1, Math.min(12, actual + delta));
        if (est === actual) return null;
        const rel = est < actual ? "Too low" : "Too high";
        const diff = Math.abs(est - actual);
        return { id: `c1cm:${actual}:${est}:${obj}:${nm}`, nm, obj, unit: "cm", max: 12, subdiv: 1, actual, est, rel, diff };
      });
      l1.forEach((p, i) => ctx.rec(1, i + 1, `${p.nm} estimated ${fmtHalf(p.est)} ${p.unit}; actual ${fmtHalf(p.actual)} ${p.unit}`,
        `Actual: ${fmtHalf(p.actual)} ${p.unit}; ${p.rel} by ${fmtHalf(p.diff)} ${p.unit}`, "Compare estimate"));

      // Level 2: 2 scales + 2 beakers compare estimates (2x2)
      const l2 = ctx.gen(4, (rng, idx) => {
        const nm = rng.pick(NAMES);
        if (idx < 2) {
          const unit = idx === 0 ? "lb" : "kg";
          const max = 10;
          const actual = rng.int(2, 8);
          const delta = rng.pick([-3, -2, -1, 0, 1, 2, 3]);
          const est = Math.max(1, Math.min(10, actual + delta));
          const rel = est < actual ? "Too low" : est > actual ? "Too high" : "Exact";
          const diff = Math.abs(est - actual);
          const obj = rng.pick(WEIGHT_OBJS);
          return { id: `c2w:${unit}:${actual}:${est}:${obj}:${nm}`, kind: "scale", nm, obj, unit, max, actual, est, rel, diff };
        }
        const unit = rng.pick(["cups", "quarts", "liters", "pints"]);
        const max = 8;
        const actual = rng.int(2, 7);
        const delta = rng.pick([-2, -1, 1, 2]);
        const est = Math.max(1, Math.min(8, actual + delta));
        const rel = est < actual ? "Too low" : "Too high";
        const diff = Math.abs(est - actual);
        return { id: `c2v:${unit}:${actual}:${est}:${nm}`, kind: "beaker", nm, unit, max, actual, est, rel, diff };
      });
      l2.forEach((p, i) => ctx.rec(2, i + 1, `${p.nm} estimated ${p.est} ${p.unit}; actual ${p.actual} ${p.unit}`,
        `Actual: ${p.actual} ${p.unit}; ${p.rel}, off by ${p.diff} ${p.unit}`, p.kind));

      // Level 3: 5 "Who estimated closest?" word problems
      const l3 = ctx.gen(5, rng => {
        const [n1, n2, n3] = pickNames(rng, 3);
        const specs = [
          { item: "a jump rope", unit: "feet", actual: rng.int(6, 12) },
          { item: "a backpack", unit: "pounds", actual: rng.int(5, 14) },
          { item: "a water cooler", unit: "liters", actual: rng.int(6, 18) },
          { item: "a poster board", unit: "inches", actual: rng.int(14, 28) },
          { item: "a bag of oranges", unit: "kilograms", actual: rng.int(3, 10) },
          { item: "a pitcher of punch", unit: "cups", actual: rng.int(8, 16) },
          { item: "a classroom table", unit: "meters", actual: rng.int(2, 6) }
        ];
        const sp = rng.pick(specs);
        const d1 = rng.int(1, 2);
        const d2 = d1 + rng.int(1, 3);
        const d3 = d2 + rng.int(1, 3);
        const signs = [rng.pick([-1, 1]), rng.pick([-1, 1]), rng.pick([-1, 1])];
        const e1 = sp.actual + signs[0] * d1;
        const e2 = sp.actual + signs[1] * d2;
        const e3 = sp.actual + signs[2] * d3;
        if (e1 <= 0 || e2 <= 0 || e3 <= 0 || e1 === e2 || e2 === e3 || e1 === e3) return null;
        const students = rng.shuffle([
          { nm: n1, est: e1, diff: d1 },
          { nm: n2, est: e2, diff: d2 },
          { nm: n3, est: e3, diff: d3 }
        ]);
        const bestIdx = students.findIndex(s => s.diff === d1);
        return { id: `cl:${sp.item}:${sp.actual}:${e1}:${e2}:${e3}`, sp, students, bestIdx, bestNm: students[bestIdx].nm, bestDiff: d1 };
      });
      l3.forEach((p, i) => ctx.rec(3, i + 1,
        `Actual ${p.sp.item}: ${p.sp.actual} ${p.sp.unit}. Estimates: ${p.students.map(s => `${s.nm}=${s.est}`).join(", ")}`,
        `${p.bestNm} (off by ${p.bestDiff} ${p.sp.unit})`, "Closest estimate"));

      const relOpts = ["Too low", "Exact", "Too high"];
      return {
        1: sheet(GRADE, ctx, 1, "Compare Length Estimates", "Measure and check how close an estimate is",
          "Read each ruler, then compare the student's estimate to the actual length.",
          key => grid(l1.map((p, i) => qcell(i + 1,
            `${p.nm} estimated the ${p.obj} is <b>${fmtHalfHtml(p.est)} ${p.unit}</b> long.`,
            `${rulerSvg({ max: p.max, subdiv: p.subdiv, objLen: p.actual, unit: p.unit, w: 238, objLabel: p.obj })}` +
            `<div class="qrow">Actual: ${inp(key, halfAns(p.actual, p.unit), { disp: `${fmtHalfHtml(p.actual)}`, size: 5 })} ${p.unit} &nbsp; Off by: ${inp(key, halfAns(p.diff, p.unit), { disp: `${fmtHalfHtml(p.diff)}`, size: 4 })} ${p.unit}</div>` +
            `<div class="qrow"><span class="small">Estimate was:</span> ${choice(key, relOpts, relOpts.indexOf(p.rel))}</div>`, true)), 2),
          `Estimate 4 in, actual ${mixed(3, 1, 2)} in → Estimate was <b>Too high</b>, off by <b>${frac(1, 2)} in</b>.`),
        2: sheet(GRADE, ctx, 2, "Compare Weight & Volume Estimates", "Check estimates against scales and containers",
          "Read the actual measurement, then compare the estimate to the actual value.",
          key => grid(l2.map((p, i) => {
            const svg = p.kind === "scale"
              ? scaleSvg({ max: p.max, val: p.actual, unit: p.unit, label: p.obj, h: 90 })
              : beakerSvg({ max: p.max, val: p.actual, step: 1, unit: p.unit, h: 88 });
            return qcell(i + 1,
              `${p.nm} estimated <b>${p.est} ${p.unit}</b>.`,
              `${svg}<div class="qrow">Actual: ${inp(key, `${p.actual} ${p.unit}||${p.actual}`, { disp: String(p.actual), size: 4 })} ${p.unit} &nbsp; Difference: ${inp(key, `${p.diff} ${p.unit}||${p.diff}`, { disp: String(p.diff), size: 4 })} ${p.unit}</div>` +
              `<div class="qrow"><span class="small">Estimate was:</span> ${choice(key, relOpts, relOpts.indexOf(p.rel))}</div>`, true);
          }), 2),
          `Difference = |Actual − Estimate|. If Estimate &lt; Actual, the estimate is <b>Too low</b>.`),
        3: sheet(GRADE, ctx, 3, "Who Estimated Closest?", "Compare multiple measurement estimates to actual values",
          "Find which student's estimate is closest to the actual measurement and how far off it is.",
          key => vlist(l3.map((p, i) =>
            `<div class="qhead"><span class="qn">${i + 1})</span><span>The actual measurement of ${p.sp.item} is <b>${p.sp.actual} ${p.sp.unit}</b>. Estimates: ${p.students.map(s => `<b>${s.nm}</b>: ${s.est} ${p.sp.unit}`).join(", ")}.</span></div>` +
            `<div class="qrow"><span class="small">Closest:</span> ${choice(key, p.students.map(s => s.nm), p.bestIdx)} &nbsp; <span class="small">Off by:</span> ${inp(key, `${p.bestDiff} ${p.sp.unit}||${p.bestDiff}`, { disp: String(p.bestDiff), size: 4 })} ${p.sp.unit}</div>`)),
          `Subtract to find each student's distance from the actual value; the smallest difference is closest!`)
      };
    }
  });

  // ================================================================ 3.MG.1 (Parent)
  register({
    code: "3.MG.1",
    strand: "MG",
    title: "Estimate & Measure Length, Weight & Volume",
    levels: ["Units & Reading Tools", "Measure & Compare Estimates", "Measurement Review Challenge"],
    parent: ["3.MG.1.a", "3.MG.1.b", "3.MG.1.c"],
    build(ctx) {
      // Level 1: 2 unit choices, 2 rulers, 1 scale, 1 beaker
      const l1u = ctx.gen(2, rng => {
        const it = rng.pick(UNIT_ITEMS);
        const sh = shuffleOpts(rng, it.ans, it.dist);
        return { id: `p1u:${it.obj}`, kind: "unit", it, sh };
      });
      const l1r = ctx.gen(2, (rng, idx) => {
        const isIn = idx === 0;
        const obj = rng.pick(RULER_OBJS);
        const len = isIn ? rng.int(3, 11) / 2 : rng.int(3, 11);
        return { id: `p1r:${isIn}:${len}:${obj}`, kind: "ruler", unit: isIn ? "in" : "cm", max: isIn ? 6 : 12, subdiv: isIn ? 2 : 1, len, obj };
      });
      const l1w = ctx.gen(1, rng => {
        const unit = rng.pick(["lb", "kg"]);
        const val = rng.int(2, 9);
        const obj = rng.pick(WEIGHT_OBJS);
        return { id: `p1w:${unit}:${val}:${obj}`, kind: "scale", max: 10, val, unit, obj };
      });
      const l1v = ctx.gen(1, rng => {
        const unit = rng.pick(["cups", "pints", "quarts", "liters"]);
        const val = rng.int(2, 7);
        return { id: `p1v:${unit}:${val}`, kind: "beaker", max: 8, val, step: 1, unit };
      });
      const l1 = [...l1u, ...l1r, ...l1w, ...l1v];
      l1.forEach((p, i) => {
        if (p.kind === "unit") ctx.rec(1, i + 1, `Best unit for ${p.it.obj}`, p.it.ans, "3.MG.1.a");
        else if (p.kind === "ruler") ctx.rec(1, i + 1, `Measure ${p.obj} (${p.unit})`, `${fmtHalf(p.len)} ${p.unit}`, "3.MG.1.b");
        else if (p.kind === "scale") ctx.rec(1, i + 1, `Weight of ${p.obj}`, `${p.val} ${p.unit}`, "3.MG.1.b");
        else ctx.rec(1, i + 1, `Liquid volume (${p.unit})`, `${p.val} ${p.unit}`, "3.MG.1.b");
      });

      // Level 2: 4 cards (2x2): 1 estimate vs exact, 1 ruler compare, 1 scale compare, 1 beaker compare
      const l2ee = ctx.gen(1, rng => {
        const idx = rng.int(0, EST_EXACT_SCENARIOS.length - 1);
        const nm = rng.pick(NAMES);
        const sc = EST_EXACT_SCENARIOS[idx];
        return { id: `p2ee:${idx}:${nm}`, kind: "ee", text: sc.text(nm), ans: sc.ans };
      })[0];
      const l2r = ctx.gen(1, rng => {
        const nm = rng.pick(NAMES), obj = rng.pick(RULER_OBJS);
        const actual = rng.int(3, 10) / 2;
        const delta = rng.pick([-1, -0.5, 0.5, 1]);
        const est = Math.max(0.5, Math.min(6, actual + delta));
        if (est === actual) return null;
        return { id: `p2r:${actual}:${est}:${obj}:${nm}`, kind: "ruler", nm, obj, unit: "in", actual, est, diff: Math.abs(est - actual), rel: est < actual ? "Too low" : "Too high" };
      })[0];
      const l2w = ctx.gen(1, rng => {
        const nm = rng.pick(NAMES), obj = rng.pick(WEIGHT_OBJS), unit = rng.pick(["lb", "kg"]);
        const actual = rng.int(2, 8);
        const est = Math.max(1, Math.min(10, actual + rng.pick([-2, -1, 1, 2])));
        return { id: `p2w:${unit}:${actual}:${est}:${obj}:${nm}`, kind: "scale", nm, obj, unit, actual, est, diff: Math.abs(est - actual), rel: est < actual ? "Too low" : "Too high" };
      })[0];
      const l2v = ctx.gen(1, rng => {
        const nm = rng.pick(NAMES), unit = rng.pick(["cups", "quarts", "liters"]);
        const actual = rng.int(2, 7);
        const est = Math.max(1, Math.min(8, actual + rng.pick([-2, -1, 1, 2])));
        return { id: `p2v:${unit}:${actual}:${est}:${nm}`, kind: "beaker", nm, unit, actual, est, diff: Math.abs(est - actual), rel: est < actual ? "Too low" : "Too high" };
      })[0];
      const l2 = [l2ee, l2r, l2w, l2v];
      ctx.rec(2, 1, l2ee.text, l2ee.ans, "3.MG.1.a");
      ctx.rec(2, 2, `${l2r.nm} est ${fmtHalf(l2r.est)} in vs ${fmtHalf(l2r.actual)} in`, `Actual ${fmtHalf(l2r.actual)} in; ${l2r.rel} by ${fmtHalf(l2r.diff)} in`, "3.MG.1.c");
      ctx.rec(2, 3, `${l2w.nm} est ${l2w.est} ${l2w.unit} vs ${l2w.actual} ${l2w.unit}`, `Actual ${l2w.actual} ${l2w.unit}; ${l2w.rel} by ${l2w.diff} ${l2w.unit}`, "3.MG.1.c");
      ctx.rec(2, 4, `${l2v.nm} est ${l2v.est} ${l2v.unit} vs ${l2v.actual} ${l2v.unit}`, `Actual ${l2v.actual} ${l2v.unit}; ${l2v.rel} by ${l2v.diff} ${l2v.unit}`, "3.MG.1.c");

      // Level 3: 5 mixed contextual problems
      const l3bm = ctx.gen(2, rng => {
        const it = rng.pick(BENCHMARK_ITEMS);
        const sh = shuffleOpts(rng, it.ans, it.dist);
        return { id: `p3bm:${it.q}`, kind: "bm", q: it.q, ans: it.ans, sh };
      });
      const l3cl = ctx.gen(2, rng => {
        const [n1, n2] = pickNames(rng, 2);
        const unit = rng.pick(["cm", "in", "lb", "liters", "cups"]);
        const actual = rng.int(6, 18);
        const d1 = rng.int(1, 2), d2 = d1 + rng.int(1, 4);
        const e1 = actual + rng.pick([-1, 1]) * d1;
        const e2 = actual + rng.pick([-1, 1]) * d2;
        if (e1 <= 0 || e2 <= 0 || e1 === e2) return null;
        const arr = rng.shuffle([{ nm: n1, est: e1, d: d1 }, { nm: n2, est: e2, d: d2 }]);
        const bestIdx = arr.findIndex(x => x.d === d1);
        return { id: `p3cl:${unit}:${actual}:${e1}:${e2}`, kind: "closest", unit, actual, arr, bestIdx, bestNm: arr[bestIdx].nm, bestDiff: d1 };
      });
      const l3ee = ctx.gen(1, rng => {
        const idx = rng.int(0, EST_EXACT_SCENARIOS.length - 1);
        const nm = rng.pick(NAMES);
        const sc = EST_EXACT_SCENARIOS[idx];
        return { id: `p3ee:${idx}:${nm}`, kind: "ee", text: sc.text(nm), ans: sc.ans };
      });
      const l3 = [...l3bm, ...l3cl, ...l3ee];
      l3.forEach((p, i) => {
        if (p.kind === "bm") ctx.rec(3, i + 1, p.q, p.ans, "Benchmark");
        else if (p.kind === "closest") ctx.rec(3, i + 1, `Actual ${p.actual} ${p.unit}; ${p.arr.map(x => `${x.nm}=${x.est}`).join(", ")}`, `${p.bestNm} (off by ${p.bestDiff} ${p.unit})`, "Closest");
        else ctx.rec(3, i + 1, p.text, p.ans, "Estimate vs exact");
      });

      const relOpts = ["Too low", "Too high"];
      return {
        1: sheet(GRADE, ctx, 1, "Measurement Foundations", "Units, rulers, scales, and beakers",
          "Choose the best unit or read each measurement tool.",
          key => grid(l1.map((p, i) => {
            if (p.kind === "unit") return qcell(i + 1, `Best unit for the <b>${p.it.obj}</b>:`, choice(key, p.sh.opts, p.sh.idx));
            if (p.kind === "ruler") return qcell(i + 1, `Measure the <b>${p.obj}</b> (${p.unit}):`,
              `${rulerSvg({ max: p.max, subdiv: p.subdiv, objLen: p.len, unit: p.unit, w: 238, objLabel: p.obj })}<div class="qrow">${inp(key, halfAns(p.len, p.unit), { disp: fmtHalfHtml(p.len), size: 5 })} <b>${p.unit}</b></div>`, true);
            if (p.kind === "scale") return qcell(i + 1, `Read the weight of the <b>${p.obj}</b>:`,
              `${scaleSvg({ max: p.max, val: p.val, unit: p.unit, label: p.obj, h: 88 })}<div class="qrow">${inp(key, `${p.val} ${p.unit}||${p.val}`, { disp: String(p.val), size: 5 })} <b>${p.unit}</b></div>`, true);
            return qcell(i + 1, `Read the liquid volume:`,
              `${beakerSvg({ max: p.max, val: p.val, step: 1, unit: p.unit, h: 86 })}<div class="qrow">${inp(key, `${p.val} ${p.unit}||${p.val}`, { disp: String(p.val), size: 5 })} <b>${p.unit}</b></div>`, true);
          }), 2),
          `Match the tool to what you are measuring: ruler (length), scale (weight), beaker (volume).`),
        2: sheet(GRADE, ctx, 2, "Measure & Compare Estimates", "Estimate vs. exact and checking measurement estimates",
          "Answer each measurement question and compare estimates to actual values.",
          key => grid([
            qcell(1, l2ee.text, `<div class="qrow">Needs an: ${choice(key, ["Estimate", "Exact"], l2ee.ans === "Estimate" ? 0 : 1)}</div>`),
            qcell(2, `${l2r.nm} estimated <b>${fmtHalfHtml(l2r.est)} in</b> for the ${l2r.obj}.`,
              `${rulerSvg({ max: 6, subdiv: 2, objLen: l2r.actual, unit: "in", w: 236, objLabel: l2r.obj })}` +
              `<div class="qrow">Actual: ${inp(key, halfAns(l2r.actual, "in"), { disp: fmtHalfHtml(l2r.actual), size: 5 })} in &nbsp; ${choice(key, relOpts, relOpts.indexOf(l2r.rel))}</div>`, true),
            qcell(3, `${l2w.nm} estimated <b>${l2w.est} ${l2w.unit}</b> for the ${l2w.obj}.`,
              `${scaleSvg({ max: 10, val: l2w.actual, unit: l2w.unit, label: l2w.obj, h: 88 })}` +
              `<div class="qrow">Actual: ${inp(key, `${l2w.actual} ${l2w.unit}||${l2w.actual}`, { disp: String(l2w.actual), size: 4 })} ${l2w.unit} &nbsp; ${choice(key, relOpts, relOpts.indexOf(l2w.rel))}</div>`, true),
            qcell(4, `${l2v.nm} estimated <b>${l2v.est} ${l2v.unit}</b> of liquid.`,
              `${beakerSvg({ max: 8, val: l2v.actual, step: 1, unit: l2v.unit, h: 86 })}` +
              `<div class="qrow">Actual: ${inp(key, `${l2v.actual} ${l2v.unit}||${l2v.actual}`, { disp: String(l2v.actual), size: 4 })} ${l2v.unit} &nbsp; ${choice(key, relOpts, relOpts.indexOf(l2v.rel))}</div>`, true)
          ], 2),
          `Check whether the estimate is less than (<b>Too low</b>) or greater than (<b>Too high</b>) the actual measurement.`),
        3: sheet(GRADE, ctx, 3, "Measurement Mixed Review", "Benchmarks, closest estimates, and unit reasoning",
          "Solve each real-world measurement question.",
          key => vlist(l3.map((p, i) => {
            if (p.kind === "bm") return `<div class="qhead"><span class="qn">${i + 1})</span><span>${p.q}</span></div><div class="qrow">${choice(key, p.sh.opts, p.sh.idx)}</div>`;
            if (p.kind === "closest") return `<div class="qhead"><span class="qn">${i + 1})</span><span>The actual measurement is <b>${p.actual} ${p.unit}</b>. ${p.arr[0].nm} estimated <b>${p.arr[0].est} ${p.unit}</b> and ${p.arr[1].nm} estimated <b>${p.arr[1].est} ${p.unit}</b>. Who was closer?</span></div>` +
              `<div class="qrow">${choice(key, p.arr.map(x => x.nm), p.bestIdx)} &nbsp; <span class="small">Off by:</span> ${inp(key, `${p.bestDiff} ${p.unit}||${p.bestDiff}`, { disp: String(p.bestDiff), size: 4 })} ${p.unit}</div>`;
            return `<div class="qhead"><span class="qn">${i + 1})</span><span>${p.text}</span></div><div class="qrow">${choice(key, ["Estimate", "Exact"], p.ans === "Estimate" ? 0 : 1)}</div>`;
          })),
          `Use familiar benchmarks and subtract to check how close an estimate is.`)
      };
    }
  });

  // ================================================================ 3.MG.2.a
  // Describe and find area by counting square units
  function makeIrregCells(rng) {
    const type = rng.int(0, 3);
    const cells = [];
    if (type === 0) {
      // L-shape
      const w1 = rng.int(4, 6), h1 = rng.int(3, 5);
      const cutW = rng.int(2, w1 - 2), cutH = rng.int(1, h1 - 2);
      const flipX = rng.next() < 0.5, flipY = rng.next() < 0.5;
      for (let r = 0; r < h1; r++) {
        for (let c = 0; c < w1; c++) {
          const rr = flipY ? h1 - 1 - r : r;
          const cc = flipX ? w1 - 1 - c : c;
          if (rr < cutH && cc >= w1 - cutW) continue;
          cells.push([r, c]);
        }
      }
      return { id: `L:${w1}x${h1}:${cutW}x${cutH}:${flipX?1:0}${flipY?1:0}`, cells };
    }
    if (type === 1) {
      // T-shape
      const topW = rng.pick([4, 5, 6]), stemW = topW % 2 === 0 ? 2 : 1;
      const topH = rng.int(1, 2), stemH = rng.int(2, 3);
      const off = Math.floor((topW - stemW) / 2);
      for (let r = 0; r < topH; r++) for (let c = 0; c < topW; c++) cells.push([r, c]);
      for (let r = topH; r < topH + stemH; r++) for (let c = off; c < off + stemW; c++) cells.push([r, c]);
      return { id: `T:${topW}:${stemW}:${topH}:${stemH}`, cells };
    }
    if (type === 2) {
      // Staircase (3 rows)
      const b = rng.int(4, 6), m = rng.int(2, b - 1), t = rng.int(1, m - 1);
      for (let c = 0; c < t; c++) cells.push([0, c]);
      for (let c = 0; c < m; c++) cells.push([1, c]);
      for (let c = 0; c < b; c++) cells.push([2, c]);
      return { id: `S:${t}:${m}:${b}`, cells };
    }
    // U-shape or notched top
    const w = rng.int(4, 6), h = rng.int(3, 4);
    const notchC = rng.int(1, w - 2), notchW = rng.int(1, Math.min(2, w - 1 - notchC));
    for (let r = 0; r < h; r++) {
      for (let c = 0; c < w; c++) {
        if (r === 0 && c >= notchC && c < notchC + notchW) continue;
        cells.push([r, c]);
      }
    }
    return { id: `U:${w}x${h}:${notchC}:${notchW}`, cells };
  }

  register({
    code: "3.MG.2.a",
    strand: "MG",
    title: "Find Area by Counting Square Units",
    levels: ["Count Square Units (Rectangles)", "Area of Irregular Grid Shapes", "Compare & Apply Area"],
    build(ctx) {
      // Level 1: 6 rectangles on grid
      const l1 = ctx.gen(6, rng => {
        const w = rng.int(2, 7), h = rng.int(2, 5);
        return { id: `ar:${w}x${h}`, w, h, area: w * h };
      });
      l1.forEach((p, i) => ctx.rec(1, i + 1, `Area of ${p.w} × ${p.h} rectangle`, `${p.area} square units`, `${p.w} × ${p.h} = ${p.area}`));

      // Level 2: 6 irregular grid shapes
      const l2 = ctx.gen(6, rng => {
        const sh = makeIrregCells(rng);
        return { id: `ir:${sh.id}`, cells: sh.cells, area: sh.cells.length };
      });
      l2.forEach((p, i) => ctx.rec(2, i + 1, `Area of gridded shape (${p.area} tiles)`, `${p.area} square units`, "Count unit squares"));

      // Level 3: 4 cards (2x2): 2 compare areas of two shapes, 2 contextual tiling problems
      const l3cmp = ctx.gen(2, rng => {
        const w1 = rng.int(2, 5), h1 = rng.int(2, 4);
        const w2 = rng.int(2, 5), h2 = rng.int(2, 4);
        const a1 = w1 * h1, a2 = w2 * h2;
        if (a1 === a2) return null;
        const bigger = a1 > a2 ? "Shape A" : "Shape B";
        const diff = Math.abs(a1 - a2);
        return { id: `acmp:${w1}x${h1}:${w2}x${h2}`, kind: "cmp", w1, h1, a1, w2, h2, a2, bigger, diff };
      });
      const l3ctx = ctx.gen(2, rng => {
        const nm = rng.pick(NAMES);
        const surf = rng.pick(["rug", "garden bed", "tabletop", "bulletin board", "quilt", "patio"]);
        const w = rng.int(3, 7), h = rng.int(2, 5);
        return { id: `actx:${surf}:${w}x${h}:${nm}`, kind: "ctx", nm, surf, w, h, area: w * h };
      });
      const l3 = [l3cmp[0], l3ctx[0], l3cmp[1], l3ctx[1]];
      l3.forEach((p, i) => {
        if (p.kind === "cmp") ctx.rec(3, i + 1, `Compare A (${p.a1}) and B (${p.a2})`, `${p.bigger} by ${p.diff} sq units`, "Compare area");
        else ctx.rec(3, i + 1, `${p.nm}'s ${p.surf} (${p.w} × ${p.h})`, `${p.area} square units`, "Contextual area");
      });

      return {
        1: sheet(GRADE, ctx, 1, "Find Area with Square Units", "Count unit squares covering each rectangle",
          "Count the square units to find the <b>area</b> of each figure.",
          key => grid(l1.map((p, i) => qcell(i + 1, `Find the area:`,
            `${rectGridSvg(p.w, p.h, { cs: 15 })}` +
            `<div class="qrow">Area = ${inp(key, `${p.area} square units||${p.area}`, { disp: String(p.area), size: 5 })} square units</div>`, true)), 2),
          `<b>Area</b> is the number of square units needed to cover a flat surface.`),
        2: sheet(GRADE, ctx, 2, "Area of Irregular Figures", "Count square units in composite grid shapes",
          "Count all the shaded unit squares to find the <b>area</b> of each shape.",
          key => grid(l2.map((p, i) => qcell(i + 1, `What is the area?`,
            `${polyGridSvg(p.cells, { cs: 15 })}` +
            `<div class="qrow">Area = ${inp(key, `${p.area} square units||${p.area}`, { disp: String(p.area), size: 5 })} square units</div>`, true)), 2),
          `Count row by row or split the shape into smaller rectangles and add!`),
        3: sheet(GRADE, ctx, 3, "Compare & Apply Area", "Compare surfaces and solve tiling problems",
          "Use the grids to compare areas or find how many square tiles cover each surface.",
          key => grid(l3.map((p, i) => {
            if (p.kind === "cmp") {
              return qcell(i + 1, `Which shape has the <b>greater area</b>, and by how much?`,
                `<div class="qrow" style="justify-content:center;gap:12px">` +
                `<div style="text-align:center"><div class="small"><b>Shape A</b></div>${rectGridSvg(p.w1, p.h1, { cs: 11 })}</div>` +
                `<div style="text-align:center"><div class="small"><b>Shape B</b></div>${rectGridSvg(p.w2, p.h2, { cs: 11 })}</div></div>` +
                `<div class="qrow">${choice(key, ["Shape A", "Shape B"], p.bigger === "Shape A" ? 0 : 1)} by ${inp(key, `${p.diff}`, { size: 4 })} sq units</div>`, true);
            }
            return qcell(i + 1, `${p.nm} covers a <b>${p.surf}</b> with 1-unit square tiles as shown. What is its area?`,
              `${rectGridSvg(p.w, p.h, { cs: 14, labelW: `${p.w} units`, labelH: `${p.h}` })}` +
              `<div class="qrow">Area = ${inp(key, `${p.area} square units||${p.area}`, { disp: String(p.area), size: 5 })} square units</div>`, true);
          }), 2),
          `Area tells how many 1-by-1 square tiles cover a surface with no gaps or overlaps.`)
      };
    }
  });

  // ================================================================ 3.MG.2.b
  // Describe and find perimeter of polygons (up to 6 sides)
  register({
    code: "3.MG.2.b",
    strand: "MG",
    title: "Find Perimeter of Polygons",
    levels: ["Triangles & Quadrilaterals", "Pentagons & Hexagons", "Perimeter Word Problems & Missing Sides"],
    build(ctx) {
      // Level 1: 6 polygons with 3 or 4 sides
      const l1 = ctx.gen(6, (rng, idx) => {
        const n = idx % 2 === 0 ? 3 : 4;
        const unit = rng.pick(["cm", "in", "ft", "m"]);
        const variant = rng.int(0, 2);
        let sides;
        if (n === 3) {
          const a = rng.int(3, 12), b = rng.int(3, 12), c = rng.int(Math.abs(a - b) + 1, Math.min(14, a + b - 1));
          sides = [a, b, c];
        } else if (variant === 0) {
          const w = rng.int(4, 14), h = rng.int(2, 9);
          sides = [w, h, w, h];
        } else if (variant === 1) {
          const top = rng.int(3, 8), bot = top + rng.int(2, 6), sl = rng.int(3, 9);
          sides = [top, sl, bot, sl];
        } else {
          const s = rng.int(3, 12);
          sides = [s, s, s, s];
        }
        const per = sides.reduce((x, y) => x + y, 0);
        return { id: `p1:${n}:${variant}:${sides.join("-")}:${unit}`, n, variant, sides, unit, per };
      });
      l1.forEach((p, i) => ctx.rec(1, i + 1, `Perimeter (${p.sides.join(", ")} ${p.unit})`, `${p.per} ${p.unit}`, `${p.sides.join(" + ")} = ${p.per}`));

      // Level 2: 6 polygons with 5 or 6 sides
      const l2 = ctx.gen(6, (rng, idx) => {
        const n = idx % 2 === 0 ? 5 : 6;
        const unit = rng.pick(["cm", "in", "ft", "m"]);
        const variant = rng.int(0, 1);
        const regular = rng.next() < 0.35;
        let sides;
        if (regular) {
          const s = rng.int(3, 9);
          sides = Array(n).fill(s);
        } else {
          sides = Array.from({ length: n }, () => rng.int(2, 9));
        }
        const per = sides.reduce((x, y) => x + y, 0);
        return { id: `p2:${n}:${variant}:${sides.join("-")}:${unit}`, n, variant, sides, unit, per };
      });
      l2.forEach((p, i) => ctx.rec(2, i + 1, `Perimeter of ${p.n}-gon (${p.sides.join(", ")} ${p.unit})`, `${p.per} ${p.unit}`, `${p.sides.join(" + ")} = ${p.per}`));

      // Level 3: 5 word problems (3 find perimeter in context + 2 find missing side given perimeter)
      const l3 = ctx.gen(5, (rng, idx) => {
        const nm = rng.pick(NAMES);
        const unit = rng.pick(["feet", "inches", "centimeters", "meters"]);
        const shortU = { feet: "ft", inches: "in", centimeters: "cm", meters: "m" }[unit];
        if (idx === 0) {
          const w = rng.int(5, 14), h = rng.int(3, 9);
          const per = 2 * (w + h);
          const place = rng.pick(["rectangular garden", "rectangular sandbox", "rectangular poster", "rectangular dog pen"]);
          return { id: `wrect:${w}x${h}:${place}:${nm}`, kind: "rect", nm, place, w, h, unit, shortU, per };
        }
        if (idx === 1) {
          const n = rng.pick([5, 6]);
          const s = rng.int(4, 11);
          const per = n * s;
          const shape = n === 5 ? "pentagon" : "hexagon";
          const obj = rng.pick(["wooden sign", "flower bed", "tile border", "banner"]);
          return { id: `wreg:${n}:${s}:${obj}:${nm}`, kind: "reg", nm, n, s, shape, obj, unit, shortU, per };
        }
        if (idx === 2) {
          const a = rng.int(5, 12), b = rng.int(5, 12), c = rng.int(4, 10);
          const per = a + b + c;
          const obj = rng.pick(["triangular pennant", "triangular garden", "triangular sail"]);
          return { id: `wtri:${a}:${b}:${c}:${obj}:${nm}`, kind: "tri", nm, a, b, c, obj, unit, shortU, per };
        }
        // Missing side given total perimeter (3 or 4 or 5 sides)
        const n = idx === 3 ? 3 : rng.pick([4, 5]);
        const sides = Array.from({ length: n }, () => rng.int(3, 10));
        const per = sides.reduce((x, y) => x + y, 0);
        const missIdx = rng.int(0, n - 1);
        const ans = sides[missIdx];
        const known = sides.filter((_, k) => k !== missIdx);
        return { id: `wmiss:${n}:${sides.join("-")}:${missIdx}:${nm}`, kind: "miss", nm, n, sides, missIdx, ans, known, per, unit, shortU };
      });
      l3.forEach((p, i) => {
        if (p.kind === "rect") ctx.rec(3, i + 1, `Perimeter of ${p.place} (${p.w} ${p.shortU} by ${p.h} ${p.shortU})`, `${p.per} ${p.shortU}`, `2×(${p.w}+${p.h})`);
        else if (p.kind === "reg") ctx.rec(3, i + 1, `Regular ${p.shape} side ${p.s} ${p.shortU}`, `${p.per} ${p.shortU}`, `${p.n} × ${p.s}`);
        else if (p.kind === "tri") ctx.rec(3, i + 1, `Triangle sides ${p.a}, ${p.b}, ${p.c} ${p.shortU}`, `${p.per} ${p.shortU}`, `${p.a}+${p.b}+${p.c}`);
        else ctx.rec(3, i + 1, `Perimeter ${p.per} ${p.shortU}; known sides ${p.known.join(", ")}`, `${p.ans} ${p.shortU}`, `${p.per} − ${p.per - p.ans}`);
      });

      return {
        1: sheet(GRADE, ctx, 1, "Perimeter of Triangles & Quadrilaterals", "Add all side lengths to find distance around",
          "Add all the side lengths to find the <b>perimeter</b> of each polygon.",
          key => grid(l1.map((p, i) => {
            const pts = polyShapePts(p.n, 168, 94, p.variant);
            const labs = p.sides.map(s => `${s} ${p.unit}`);
            return qcell(i + 1, `Find the perimeter:`,
              `${labeledPolySvg(pts, labs, { w: 168, h: 94 })}` +
              `<div class="qrow">Perimeter = ${inp(key, `${p.per} ${p.unit}||${p.per}`, { disp: String(p.per), size: 5 })} <b>${p.unit}</b></div>`, true);
          }), 2),
          `<b>Perimeter</b> is the total distance around the outside of a polygon. Add every side!`),
        2: sheet(GRADE, ctx, 2, "Perimeter of 5- and 6-Sided Polygons", "Find the distance around pentagons and hexagons",
          "Add all 5 or 6 side lengths to find the <b>perimeter</b> of each polygon.",
          key => grid(l2.map((p, i) => {
            const pts = polyShapePts(p.n, 168, 96, p.variant);
            const labs = p.sides.map(s => `${s} ${p.unit}`);
            return qcell(i + 1, `Find the perimeter (${p.n} sides):`,
              `${labeledPolySvg(pts, labs, { w: 168, h: 96 })}` +
              `<div class="qrow">Perimeter = ${inp(key, `${p.per} ${p.unit}||${p.per}`, { disp: String(p.per), size: 5 })} <b>${p.unit}</b></div>`, true);
          }), 2),
          `Check off each side as you add so you don't skip or double-count a side.`),
        3: sheet(GRADE, ctx, 3, "Perimeter Word Problems & Missing Sides", "Apply perimeter to real-world polygons",
          "Solve each perimeter word problem. Remember to include all sides!",
          key => vlist(l3.map((p, i) => {
            if (p.kind === "rect") {
              return `<div class="qhead"><span class="qn">${i + 1})</span><span>${p.nm} puts a border around a <b>${p.place}</b> that is <b>${p.w} ${p.unit}</b> long and <b>${p.h} ${p.unit}</b> wide. What is the perimeter?</span></div>` +
                `<div class="qrow">Perimeter = ${inp(key, `${p.per} ${p.shortU}||${p.per} ${p.unit}||${p.per}`, { disp: String(p.per), size: 5 })} <b>${p.unit}</b></div>`;
            }
            if (p.kind === "reg") {
              return `<div class="qhead"><span class="qn">${i + 1})</span><span>${p.nm} builds a ${p.obj} shaped like a <b>${p.shape}</b>. All ${p.n} sides are <b>${p.s} ${p.unit}</b> long. What is the perimeter?</span></div>` +
                `<div class="qrow">Perimeter = ${inp(key, `${p.per} ${p.shortU}||${p.per} ${p.unit}||${p.per}`, { disp: String(p.per), size: 5 })} <b>${p.unit}</b></div>`;
            }
            if (p.kind === "tri") {
              return `<div class="qhead"><span class="qn">${i + 1})</span><span>${p.nm} sews ribbon along all 3 edges of a ${p.obj} with sides <b>${p.a} ${p.unit}</b>, <b>${p.b} ${p.unit}</b>, and <b>${p.c} ${p.unit}</b>. How much ribbon is needed?</span></div>` +
                `<div class="qrow">Ribbon = ${inp(key, `${p.per} ${p.shortU}||${p.per} ${p.unit}||${p.per}`, { disp: String(p.per), size: 5 })} <b>${p.unit}</b></div>`;
            }
            return `<div class="qhead"><span class="qn">${i + 1})</span><span>A ${p.n}-sided polygon has a perimeter of <b>${p.per} ${p.unit}</b>. The known sides are <b>${p.known.join(" " + p.shortU + ", ")} ${p.shortU}</b>. What is the length of the missing side?</span></div>` +
              `<div class="qrow">Missing side = ${inp(key, `${p.ans} ${p.shortU}||${p.ans} ${p.unit}||${p.ans}`, { disp: String(p.ans), size: 5 })} <b>${p.unit}</b></div>`;
          })),
          `A rectangle has 4 sides (2 lengths + 2 widths). For a missing side, subtract the known sides from the perimeter.`)
      };
    }
  });

  // ================================================================ 3.MG.2 (Parent)
  register({
    code: "3.MG.2",
    strand: "MG",
    title: "Area and Perimeter of Polygons",
    levels: ["Area & Perimeter Basics", "Find Both Area and Perimeter", "Area vs. Perimeter Reasoning"],
    parent: ["3.MG.2.a", "3.MG.2.b"],
    build(ctx) {
      // Level 1: 3 area (rectGridSvg) + 3 perimeter (labeledPolySvg)
      const l1a = ctx.gen(3, rng => {
        const w = rng.int(2, 6), h = rng.int(2, 5);
        return { id: `m2l1a:${w}x${h}`, kind: "area", w, h, area: w * h };
      });
      const l1p = ctx.gen(3, (rng, idx) => {
        const n = [3, 4, 5][idx];
        const unit = rng.pick(["cm", "in", "ft"]);
        const sides = n === 3 ? [rng.int(4, 9), rng.int(4, 9), rng.int(4, 9)]
          : n === 4 ? (() => { const a = rng.int(4, 10), b = rng.int(3, 8); return [a, b, a, b]; })()
          : Array.from({ length: 5 }, () => rng.int(3, 7));
        if (n === 3 && sides[0] + sides[1] <= sides[2]) sides[2] = Math.max(3, sides[0] + sides[1] - 2);
        const per = sides.reduce((x, y) => x + y, 0);
        return { id: `m2l1p:${n}:${sides.join("-")}:${unit}`, kind: "per", n, sides, unit, per };
      });
      const l1 = [l1a[0], l1p[0], l1a[1], l1p[1], l1a[2], l1p[2]];
      l1.forEach((p, i) => {
        if (p.kind === "area") ctx.rec(1, i + 1, `Area of ${p.w}×${p.h} grid`, `${p.area} square units`, "3.MG.2.a");
        else ctx.rec(1, i + 1, `Perimeter (${p.sides.join(", ")} ${p.unit})`, `${p.per} ${p.unit}`, "3.MG.2.b");
      });

      // Level 2: 4 cards (2x2): find BOTH area and perimeter (3 rects + 1 irregular grid shape)
      const l2r = ctx.gen(3, rng => {
        const w = rng.int(3, 6), h = rng.int(2, 5);
        return { id: `m2l2r:${w}x${h}`, kind: "rect", w, h, area: w * h, per: 2 * (w + h) };
      });
      const l2i = ctx.gen(1, rng => {
        const sh = makeIrregCells(rng);
        return { id: `m2l2i:${sh.id}`, kind: "irreg", cells: sh.cells, area: sh.cells.length, per: polyGridPerimeter(sh.cells) };
      });
      const l2 = [...l2r, ...l2i];
      l2.forEach((p, i) => ctx.rec(2, i + 1, `Find area & perimeter`, `Area = ${p.area} sq units; Perimeter = ${p.per} units`, "Both"));

      // Level 3: 5 problems: 2 Area vs Perimeter choice, 2 contextual calc, 1 same-area / diff-perimeter compare
      const AP_SCENARIOS = [
        { q: "putting a wooden fence around a backyard", ans: "Perimeter" },
        { q: "buying carpet to cover a bedroom floor", ans: "Area" },
        { q: "placing ribbon around the outside edge of a poster", ans: "Perimeter" },
        { q: "covering a bulletin board with colored paper", ans: "Area" },
        { q: "painting the flat surface of a rectangular wall", ans: "Area" },
        { q: "walking all the way around a rectangular soccer field", ans: "Perimeter" },
        { q: "laying square patio tiles across a porch floor", ans: "Area" },
        { q: "putting lights around the border of a window frame", ans: "Perimeter" }
      ];
      const l3s = ctx.gen(2, rng => {
        const it = rng.pick(AP_SCENARIOS);
        return { id: `aps:${it.q}`, kind: "ap", q: it.q, ans: it.ans };
      });
      const l3w = ctx.gen(2, (rng, idx) => {
        const nm = rng.pick(NAMES);
        const w = rng.int(4, 9), h = rng.int(3, 7);
        const ask = idx === 0 ? "Area" : "Perimeter";
        const ans = ask === "Area" ? w * h : 2 * (w + h);
        const unit = rng.pick(["ft", "m", "in"]);
        return { id: `apw:${ask}:${w}x${h}:${nm}`, kind: "word", nm, w, h, ask, ans, unit };
      });
      const l3same = ctx.gen(1, rng => {
        const pairs = [
          { w1: 3, h1: 4, w2: 2, h2: 6 }, // area 12, P=14 vs 16
          { w1: 4, h1: 4, w2: 2, h2: 8 }, // area 16, P=16 vs 20
          { w1: 3, h1: 6, w2: 2, h2: 9 }, // area 18, P=18 vs 22
          { w1: 4, h1: 6, w2: 3, h2: 8 }, // area 24, P=20 vs 22
          { w1: 4, h1: 5, w2: 2, h2: 10 } // area 20, P=18 vs 24
        ];
        const pr = rng.pick(pairs);
        const p1 = 2 * (pr.w1 + pr.h1), p2 = 2 * (pr.w2 + pr.h2);
        return { id: `same:${pr.w1}x${pr.h1}`, kind: "same", ...pr, area: pr.w1 * pr.h1, p1, p2, biggerP: p1 > p2 ? "Rectangle A" : "Rectangle B" };
      });
      const l3 = [...l3s, ...l3w, ...l3same];
      l3.forEach((p, i) => {
        if (p.kind === "ap") ctx.rec(3, i + 1, `Area or Perimeter: ${p.q}`, p.ans, "Concept");
        else if (p.kind === "word") ctx.rec(3, i + 1, `${p.ask} of ${p.w}×${p.h} ${p.unit}`, `${p.ans} ${p.ask === "Area" ? "sq " : ""}${p.unit}`, "Word problem");
        else ctx.rec(3, i + 1, `Compare perimeters of ${p.w1}×${p.h1} and ${p.w2}×${p.h2}`, `${p.biggerP} (${p.p2} vs ${p.p1})`, "Same area, different perimeter");
      });

      return {
        1: sheet(GRADE, ctx, 1, "Area & Perimeter Basics", "Count square units for area; add sides for perimeter",
          "Find the <b>area</b> of the gridded rectangles and the <b>perimeter</b> of the polygons.",
          key => grid(l1.map((p, i) => {
            if (p.kind === "area") {
              return qcell(i + 1, `Find the <b>area</b>:`,
                `${rectGridSvg(p.w, p.h, { cs: 14 })}<div class="qrow">Area = ${inp(key, `${p.area}`, { size: 4 })} sq units</div>`, true);
            }
            const pts = polyShapePts(p.n, 162, 90, 0);
            return qcell(i + 1, `Find the <b>perimeter</b>:`,
              `${labeledPolySvg(pts, p.sides.map(s => `${s} ${p.unit}`), { w: 162, h: 90 })}<div class="qrow">Perimeter = ${inp(key, `${p.per} ${p.unit}||${p.per}`, { disp: String(p.per), size: 4 })} ${p.unit}</div>`, true);
          }), 2),
          `<b>Area</b> = square units inside &nbsp;|&nbsp; <b>Perimeter</b> = distance around the outside.`),
        2: sheet(GRADE, ctx, 2, "Find Both Area and Perimeter", "Measure both inside space and outside distance",
          "For each grid figure, find BOTH the <b>area</b> (square units) and the <b>perimeter</b> (units around).",
          key => grid(l2.map((p, i) => {
            const svg = p.kind === "rect" ? rectGridSvg(p.w, p.h, { cs: 15 }) : polyGridSvg(p.cells, { cs: 15 });
            return qcell(i + 1, `Find area and perimeter:`,
              `${svg}<div class="qrow">Area = ${inp(key, `${p.area}`, { size: 4 })} sq units &nbsp; Perimeter = ${inp(key, `${p.per}`, { size: 4 })} units</div>`, true);
          }), 2),
          `Count the squares inside for <b>area</b>; trace the outside edges for <b>perimeter</b>.`),
        3: sheet(GRADE, ctx, 3, "Area vs. Perimeter Problem Solving", "Choose the right measure and compare rectangles",
          "Answer each real-world area and perimeter question.",
          key => vlist(l3.map((p, i) => {
            if (p.kind === "ap") {
              return `<div class="qhead"><span class="qn">${i + 1})</span><span>Would you find <b>Area</b> or <b>Perimeter</b> for ${p.q}?</span></div>` +
                `<div class="qrow">${choice(key, ["Area", "Perimeter"], p.ans === "Area" ? 0 : 1)}</div>`;
            }
            if (p.kind === "word") {
              const phrase = p.ask === "Area"
                ? `${p.nm} tiles a rectangular floor that is <b>${p.w} ${p.unit}</b> long and <b>${p.h} ${p.unit}</b> wide. What is its <b>area</b>?`
                : `${p.nm} puts trim all around a rectangular mirror that is <b>${p.w} ${p.unit}</b> long and <b>${p.h} ${p.unit}</b> wide. What is its <b>perimeter</b>?`;
              const uLab = p.ask === "Area" ? `sq ${p.unit}` : p.unit;
              return `<div class="qhead"><span class="qn">${i + 1})</span><span>${phrase}</span></div>` +
                `<div class="qrow">${p.ask} = ${inp(key, `${p.ans} ${uLab}||${p.ans}`, { disp: String(p.ans), size: 5 })} <b>${uLab}</b></div>`;
            }
            return `<div class="qhead"><span class="qn">${i + 1})</span><span><b>Rectangle A</b> is ${p.w1} × ${p.h1} units and <b>Rectangle B</b> is ${p.w2} × ${p.h2} units. Both have an area of ${p.area} sq units. Which has the <b>greater perimeter</b>?</span></div>` +
              `<div class="qrow">${choice(key, ["Rectangle A", "Rectangle B"], p.biggerP === "Rectangle A" ? 0 : 1)} &nbsp; <span class="small">Greater perimeter =</span> ${inp(key, `${Math.max(p.p1, p.p2)}`, { size: 4 })} units</div>`;
          })),
          `Covering a surface uses <b>Area</b>; going around the border uses <b>Perimeter</b>.`)
      };
    }
  });

  // ================================================================ 3.MG.3.a
  // Tell and write time to the nearest minute (analog & digital)
  register({
    code: "3.MG.3.a",
    strand: "MG",
    title: "Tell & Write Time to the Nearest Minute",
    levels: ["Read Analog Clocks to the Minute", "Set Clock Hands to the Minute", "Near-the-Hour & Worded Times"],
    build(ctx) {
      // Level 1: 6 analog clocks to read (exact minutes, non-multiples of 5)
      const l1 = ctx.gen(6, rng => {
        const h = rng.int(1, 12);
        let m = rng.int(1, 58);
        if (m % 5 === 0) m = (m + rng.int(1, 4)) % 60;
        return { id: `clk1:${h}:${m}`, h, m, ans: fmtTime(h, m) };
      });
      l1.forEach((p, i) => ctx.rec(1, i + 1, `Read analog clock`, p.ans, "Nearest minute"));

      // Level 2: 6 interactive clocks to set (step: 1, minutes in 1..14 or 46..59 for quick clicking!)
      const ERG_MINS = [1, 2, 3, 4, 6, 7, 8, 9, 11, 12, 13, 14, 46, 47, 48, 49, 51, 52, 53, 54, 56, 57, 58, 59];
      const l2 = ctx.gen(6, rng => {
        const h = rng.int(1, 12);
        const m = rng.pick(ERG_MINS);
        return { id: `clk2:${h}:${m}`, h, m, ans: fmtTime(h, m) };
      });
      l2.forEach((p, i) => ctx.rec(2, i + 1, `Set analog clock to ${p.ans}`, p.ans, "Interactive clock"));

      // Level 3: 3 tricky near-the-hour clocks (:52..:59 or :01..:06) + 3 worded-to-digital
      const l3a = ctx.gen(3, rng => {
        const h = rng.int(1, 12);
        const m = rng.pick([52, 53, 54, 56, 57, 58, 59, 1, 2, 3, 4]);
        return { id: `clk3a:${h}:${m}`, kind: "read", h, m, ans: fmtTime(h, m) };
      });
      const l3b = ctx.gen(3, rng => {
        const h = rng.int(1, 12);
        const m = rng.pick([7, 13, 18, 22, 26, 34, 39, 44, 49, 53, 56]);
        const phrase = timeToWords(h, m, rng);
        return { id: `clk3b:${h}:${m}:${phrase}`, kind: "word", h, m, phrase, ans: fmtTime(h, m) };
      });
      const l3 = [...l3a, ...l3b];
      l3.forEach((p, i) => ctx.rec(3, i + 1,
        p.kind === "read" ? `Read tricky analog clock` : `Write "${p.phrase}" as digital time`,
        p.ans, p.kind === "read" ? "Watch the hour hand" : "Digital format"));

      return {
        1: sheet(GRADE, ctx, 1, "Tell Time to the Nearest Minute", "Read analog clocks and write digital times",
          "Look at each analog clock and write the exact time to the nearest minute (like <b>4:17</b>).",
          key => grid(l1.map((p, i) => qcell(i + 1, `What time is shown?`,
            `${clockSvg({ h: p.h, m: p.m, r: 42 })}` +
            `<div class="qrow">Time: ${inp(key, p.ans, { size: 7, ph: "H:MM" })}</div>`, true)), 2),
          `Count by 5s to the nearest number, then count on by 1s for the small minute marks.`),
        2: sheet(GRADE, ctx, 2, "Set the Clock to the Minute", "Show digital times on analog clocks",
          "Use the <b>−1h / +1h</b> and <b>−1m / +1m</b> buttons (or draw the hands) to set each clock to the given time.",
          key => grid(l2.map((p, i) => qcell(i + 1, `Set the clock to ${digitalBadge(p.h, p.m)}:`,
            clockSvg({ h: p.h, m: p.m, r: 36, interactive: true, key, step: 1 }), true)), 2),
          `Short hand = <b>hour</b>, long hand = <b>minutes</b>. Tip: use <b>−1m</b> for times like :57!`),
        3: sheet(GRADE, ctx, 3, "Tricky Clocks & Written Times", "Near-the-hour analog clocks and time phrases",
          "Write the exact digital time for each analog clock or time phrase.",
          key => grid(l3.map((p, i) => {
            if (p.kind === "read") {
              return qcell(i + 1, `Check the hour hand carefully! What time is shown?`,
                `${clockSvg({ h: p.h, m: p.m, r: 40 })}<div class="qrow">Time: ${inp(key, p.ans, { size: 7, ph: "H:MM" })}</div>`, true);
            }
            return qcell(i + 1, `Write this time in digital form:`,
              `<div style="font-size:13pt;font-weight:700;padding:8px 10px;background:#f8fafc;border:1.2px solid #cbd5e1;border-radius:6px">${p.phrase}</div>` +
              `<div class="qrow">Digital time: ${inp(key, p.ans, { size: 7, ph: "H:MM" })}</div>`, true);
          }), 2),
          `At <b>6:57</b>, the hour hand is very close to 7, but it is still in the 6 o'clock hour!`)
      };
    }
  });

  // ================================================================ 3.MG.3.b
  // Match written times to analog and digital clocks
  register({
    code: "3.MG.3.b",
    strand: "MG",
    title: "Match Written, Analog & Digital Times",
    levels: ["Match Analog to Digital Clocks", "Match Written Words to Analog Clocks", "Pick the Matching Clock"],
    build(ctx) {
      // Level 1: match 5 analog clocks to 5 digital badges
      const l1 = ctx.gen(5, rng => {
        const h = rng.int(1, 12);
        let m = rng.int(1, 58);
        if (m % 5 === 0) m = (m + rng.int(1, 4)) % 60;
        return { id: `m1:${h}:${m}`, h, m, txt: fmtTime(h, m) };
      });
      const r1Idx = ctx.rng.shuffle([0, 1, 2, 3, 4]);
      const perm1 = l1.map((_, i) => r1Idx.indexOf(i));
      l1.forEach((p, i) => ctx.rec(1, i + 1, `Clock #${i + 1} (${p.txt})`, `${"ABCDE"[perm1[i]]}. ${p.txt}`, "Analog ↔ Digital"));

      // Level 2: match 5 written times to 5 analog clocks
      const l2 = ctx.gen(5, rng => {
        const h = rng.int(1, 12);
        const m = rng.pick([4, 9, 12, 15, 19, 23, 28, 30, 36, 41, 45, 48, 52, 56]);
        const phrase = timeToWords(h, m, rng);
        return { id: `m2:${h}:${m}`, h, m, txt: fmtTime(h, m), phrase };
      });
      const r2Idx = ctx.rng.shuffle([0, 1, 2, 3, 4]);
      const perm2 = l2.map((_, i) => r2Idx.indexOf(i));
      l2.forEach((p, i) => ctx.rec(2, i + 1, `"${p.phrase}"`, `${"ABCDE"[perm2[i]]}. ${p.txt}`, "Words ↔ Analog"));

      // Level 3: 4 problems (2x2): given written time, pick which of 3 labeled analog clocks (A, B, C) matches
      const l3 = ctx.gen(4, rng => {
        const h = rng.int(1, 12);
        const m = rng.pick([6, 11, 14, 17, 24, 29, 37, 42, 47, 51, 54, 58]);
        const phrase = timeToWords(h, m, rng);
        // Plausible distractors: hour off by 1, minute off by 5 or swapped
        const d1 = { h: (h % 12) + 1, m };
        const d2 = { h, m: (m + rng.pick([10, 15, 25])) % 60 };
        const clocks = rng.shuffle([
          { h, m, ok: true },
          { h: d1.h, m: d1.m, ok: false },
          { h: d2.h, m: d2.m, ok: false }
        ]);
        const okIdx = clocks.findIndex(c => c.ok);
        return { id: `m3:${h}:${m}:${phrase}`, h, m, txt: fmtTime(h, m), phrase, clocks, okIdx };
      });
      l3.forEach((p, i) => ctx.rec(3, i + 1, `Match "${p.phrase}" (${p.txt})`, `Clock ${"ABC"[p.okIdx]} (${p.txt})`, "Choose clock"));

      return {
        1: sheet(GRADE, ctx, 1, "Match Analog & Digital Clocks", "Connect each analog clock to its matching digital time",
          "Draw a line (or click a left item and then its matching right item) to match each analog clock to its digital time.",
          key => match(key,
            l1.map(p => clockSvg({ h: p.h, m: p.m, r: 28 })),
            r1Idx.map(j => digitalBadge(l1[j].h, l1[j].m)),
            perm1),
          `Check the hour hand first, then count the minute marks carefully.`),
        2: sheet(GRADE, ctx, 2, "Match Written Times to Clocks", "Connect written time phrases to analog clocks",
          "Match each written time on the left to the analog clock on the right that shows the exact same time.",
          key => match(key,
            l2.map(p => `<span style="font-size:11pt;font-weight:700">${p.phrase}</span>`),
            r2Idx.map(j => clockSvg({ h: l2[j].h, m: l2[j].m, r: 28 })),
            perm2),
          `"Six minutes before 10" means <b>9:54</b>; "twelve minutes after 3" means <b>3:12</b>.`),
        3: sheet(GRADE, ctx, 3, "Find the Matching Clock", "Compare closely related analog clocks to the minute",
          "Read the written time, then choose the analog clock (<b>Clock A</b>, <b>Clock B</b>, or <b>Clock C</b>) that matches.",
          key => grid(l3.map((p, i) => qcell(i + 1, `Which clock shows <b>${p.phrase}</b>?`,
            `<div class="qrow" style="justify-content:center;gap:8px">${p.clocks.map((c, k) =>
              `<div style="text-align:center"><div class="small"><b>${"ABC"[k]}</b></div>${clockSvg({ h: c.h, m: c.m, r: 30 })}</div>`).join("")}</div>` +
            `<div class="qrow">${choice(key, ["Clock A", "Clock B", "Clock C"], p.okIdx)}</div>`, true)), 2),
          `Check BOTH the hour hand and the exact minute mark to rule out look-alike clocks.`)
      };
    }
  });

  // ================================================================ 3.MG.3.c
  // Single-step elapsed time word problems in 1-hour increments (within a.m. or p.m.)
  const TIME_EVENTS = [
    { act: "soccer practice", ap: "p.m.", minH: 1, maxH: 5 },
    { act: "art class", ap: "a.m.", minH: 7, maxH: 10 },
    { act: "baking lesson", ap: "p.m.", minH: 1, maxH: 6 },
    { act: "museum trip", ap: "a.m.", minH: 7, maxH: 9 },
    { act: "piano practice", ap: "p.m.", minH: 2, maxH: 6 },
    { act: "movie night", ap: "p.m.", minH: 1, maxH: 6 },
    { act: "nature hike", ap: "a.m.", minH: 7, maxH: 9 },
    { act: "swimming lesson", ap: "p.m.", minH: 1, maxH: 5 },
    { act: "science fair", ap: "a.m.", minH: 8, maxH: 10 },
    { act: "road trip", ap: "p.m.", minH: 1, maxH: 5 },
    { act: "reading club", ap: "p.m.", minH: 2, maxH: 6 },
    { act: "school parade", ap: "a.m.", minH: 7, maxH: 9 }
  ];

  register({
    code: "3.MG.3.c",
    strand: "MG",
    title: "Elapsed Time in 1-Hour Increments",
    levels: ["Find the Ending Time", "Find the Elapsed Hours", "Find Starting, Ending & Elapsed Time"],
    build(ctx) {
      // Level 1: 4 cards (2x2) with start clockSvg -> find ending time
      const l1 = ctx.gen(4, rng => {
        const ev = rng.pick(TIME_EVENTS);
        const nm = rng.pick(NAMES);
        const sh = rng.int(ev.minH, ev.maxH);
        const maxDur = (ev.ap === "a.m." ? 11 : 10) - sh;
        if (maxDur < 1) return null;
        const dur = rng.int(1, Math.min(4, maxDur));
        const m = rng.pick([0, 10, 15, 20, 25, 30, 35, 40, 45, 50, 12, 18, 27, 42]);
        const eh = sh + dur;
        return { id: `el1:${ev.act}:${sh}:${m}:${dur}:${nm}`, nm, ev, sh, m, dur, eh, startStr: `${fmtTime(sh, m)} ${ev.ap}`, endStr: `${fmtTime(eh, m)} ${ev.ap}`, endShort: fmtTime(eh, m) };
      });
      l1.forEach((p, i) => ctx.rec(1, i + 1, `${p.nm}'s ${p.ev.act} starts at ${p.startStr} and lasts ${p.dur} hr`, p.endStr, `+${p.dur} hour(s)`));

      // Level 2: 4 cards (2x2) with start & end clockSvg -> find elapsed hours
      const l2 = ctx.gen(4, rng => {
        const ev = rng.pick(TIME_EVENTS);
        const nm = rng.pick(NAMES);
        const sh = rng.int(ev.minH, ev.maxH);
        const maxDur = (ev.ap === "a.m." ? 11 : 10) - sh;
        if (maxDur < 1) return null;
        const dur = rng.int(1, Math.min(5, maxDur));
        const m = rng.pick([0, 15, 20, 30, 45, 10, 25, 35, 40]);
        const eh = sh + dur;
        return { id: `el2:${ev.act}:${sh}:${m}:${dur}:${nm}`, nm, ev, sh, m, dur, eh, startStr: `${fmtTime(sh, m)} ${ev.ap}`, endStr: `${fmtTime(eh, m)} ${ev.ap}` };
      });
      l2.forEach((p, i) => ctx.rec(2, i + 1, `${p.ev.act}: ${p.startStr} to ${p.endStr}`, `${p.dur} ${p.dur === 1 ? "hour" : "hours"}`, `${p.eh} − ${p.sh} = ${p.dur}`));

      // Level 3: 5 word problems (2 find start, 2 find end, 1 find elapsed)
      const l3 = ctx.gen(5, (rng, idx) => {
        const ev = rng.pick(TIME_EVENTS);
        const nm = rng.pick(NAMES);
        const sh = rng.int(ev.minH, ev.maxH);
        const maxDur = (ev.ap === "a.m." ? 11 : 10) - sh;
        if (maxDur < 1) return null;
        const dur = rng.int(1, Math.min(5, maxDur));
        const m = rng.pick([5, 12, 15, 23, 30, 38, 45, 52]);
        const eh = sh + dur;
        const mode = idx < 2 ? "start" : idx < 4 ? "end" : "dur";
        return { id: `el3:${mode}:${ev.act}:${sh}:${m}:${dur}:${nm}`, mode, nm, ev, sh, m, dur, eh, startStr: `${fmtTime(sh, m)} ${ev.ap}`, endStr: `${fmtTime(eh, m)} ${ev.ap}` };
      });
      l3.forEach((p, i) => {
        if (p.mode === "start") ctx.rec(3, i + 1, `${p.ev.act} ends ${p.endStr} after ${p.dur} hr — start time?`, p.startStr, `−${p.dur} hr`);
        else if (p.mode === "end") ctx.rec(3, i + 1, `${p.ev.act} starts ${p.startStr}, lasts ${p.dur} hr — end time?`, p.endStr, `+${p.dur} hr`);
        else ctx.rec(3, i + 1, `${p.ev.act}: ${p.startStr} to ${p.endStr} — elapsed?`, `${p.dur} ${p.dur === 1 ? "hour" : "hours"}`, "Elapsed hours");
      });

      return {
        1: sheet(GRADE, ctx, 1, "Find the Ending Time", "Count forward in 1-hour increments",
          "Read each starting clock, then add the elapsed hours to find the <b>ending time</b>.",
          key => grid(l1.map((p, i) => qcell(i + 1,
            `${p.nm}'s ${p.ev.act} starts at the time shown (<b>${p.ev.ap}</b>) and lasts <b>${p.dur} ${p.dur === 1 ? "hour" : "hours"}</b>.`,
            `${clockSvg({ h: p.sh, m: p.m, r: 38 })}` +
            `<div class="qrow">Ends at: ${inp(key, `${p.endStr}||${p.endShort}`, { disp: p.endShort, size: 7, ph: "H:MM" })} <b>${p.ev.ap}</b></div>`, true)), 2),
          `Adding <b>3 hours</b> to <b>2:15 p.m.</b> gives <b>5:15 p.m.</b> (the minutes stay the same!).`),
        2: sheet(GRADE, ctx, 2, "Find the Elapsed Time", "Determine how many hours passed between start and end",
          "Look at the starting and ending clocks (both in the same a.m. or p.m. period) and find how many <b>hours</b> passed.",
          key => grid(l2.map((p, i) => qcell(i + 1,
            `How long did ${p.nm}'s ${p.ev.act} last? (${p.ev.ap})`,
            `<div class="qrow" style="justify-content:center;gap:10px">` +
            `<div style="text-align:center"><div class="small">Start</div>${clockSvg({ h: p.sh, m: p.m, r: 32 })}</div>` +
            `<span style="font-weight:700">→</span>` +
            `<div style="text-align:center"><div class="small">End</div>${clockSvg({ h: p.eh, m: p.m, r: 32 })}</div></div>` +
            `<div class="qrow">Elapsed time: ${inp(key, `${p.dur} hours||${p.dur} hour||${p.dur}`, { disp: String(p.dur), size: 4 })} <b>${p.dur === 1 ? "hour" : "hours"}</b></div>`, true)), 2),
          `Count on by 1-hour jumps from the starting hour to the ending hour.`),
        3: sheet(GRADE, ctx, 3, "Elapsed Time Word Problems", "Find starting time, ending time, or elapsed hours",
          "Read each story carefully and solve for the missing time.",
          key => vlist(l3.map((p, i) => {
            const hWord = p.dur === 1 ? "hour" : "hours";
            if (p.mode === "start") {
              return `<div class="qhead"><span class="qn">${i + 1})</span><span>${p.nm}'s ${p.ev.act} lasted <b>${p.dur} ${hWord}</b> and ended at <b>${p.endStr}</b>. What time did it start?</span></div>` +
                `<div class="qrow">Start time: ${inp(key, `${p.startStr}||${fmtTime(p.sh, p.m)}`, { disp: fmtTime(p.sh, p.m), size: 7, ph: "H:MM" })} <b>${p.ev.ap}</b></div>`;
            }
            if (p.mode === "end") {
              return `<div class="qhead"><span class="qn">${i + 1})</span><span>${p.nm} started ${p.ev.act} at <b>${p.startStr}</b>. It lasted <b>${p.dur} ${hWord}</b>. What time did it end?</span></div>` +
                `<div class="qrow">End time: ${inp(key, `${p.endStr}||${fmtTime(p.eh, p.m)}`, { disp: fmtTime(p.eh, p.m), size: 7, ph: "H:MM" })} <b>${p.ev.ap}</b></div>`;
            }
            return `<div class="qhead"><span class="qn">${i + 1})</span><span>${p.nm}'s ${p.ev.act} started at <b>${p.startStr}</b> and ended at <b>${p.endStr}</b>. How many hours did it last?</span></div>` +
              `<div class="qrow">Elapsed time: ${inp(key, `${p.dur} hours||${p.dur} hour||${p.dur}`, { disp: String(p.dur), size: 4 })} <b>hours</b></div>`;
          })),
          `To find a <b>start time</b>, count backward by whole hours from the ending time.`)
      };
    }
  });

  // ================================================================ 3.MG.3 (Parent)
  register({
    code: "3.MG.3",
    strand: "MG",
    title: "Time to the Minute & 1-Hour Elapsed Time",
    levels: ["Read & Set Clocks", "Match & Elapsed Time", "Time Mastery Review"],
    parent: ["3.MG.3.a", "3.MG.3.b", "3.MG.3.c"],
    build(ctx) {
      // Level 1: 3 read clocks + 3 interactive set clocks
      const l1r = ctx.gen(3, rng => {
        const h = rng.int(1, 12);
        let m = rng.int(1, 58);
        if (m % 5 === 0) m = (m + 2) % 60;
        return { id: `m3l1r:${h}:${m}`, kind: "read", h, m, ans: fmtTime(h, m) };
      });
      const ERG_MINS = [2, 3, 4, 6, 7, 8, 9, 11, 13, 47, 48, 51, 53, 56, 58];
      const l1s = ctx.gen(3, rng => {
        const h = rng.int(1, 12);
        const m = rng.pick(ERG_MINS);
        return { id: `m3l1s:${h}:${m}`, kind: "set", h, m, ans: fmtTime(h, m) };
      });
      const l1 = [l1r[0], l1s[0], l1r[1], l1s[1], l1r[2], l1s[2]];
      l1.forEach((p, i) => ctx.rec(1, i + 1, p.kind === "read" ? "Read analog clock" : `Set clock to ${p.ans}`, p.ans, "3.MG.3.a"));

      // Level 2: 4 cards (2x2): 2 pick matching clock for written time + 2 elapsed time with clock
      const l2m = ctx.gen(2, rng => {
        const h = rng.int(1, 12), m = rng.pick([8, 13, 19, 27, 34, 43, 52, 57]);
        const phrase = timeToWords(h, m, rng);
        const d1 = { h: (h % 12) + 1, m };
        const d2 = { h, m: (m + 15) % 60 };
        const clocks = rng.shuffle([{ h, m, ok: true }, { ...d1, ok: false }, { ...d2, ok: false }]);
        const okIdx = clocks.findIndex(c => c.ok);
        return { id: `m3l2m:${h}:${m}`, kind: "match", h, m, txt: fmtTime(h, m), phrase, clocks, okIdx };
      });
      const l2e = ctx.gen(2, (rng, idx) => {
        const ev = rng.pick(TIME_EVENTS), nm = rng.pick(NAMES);
        const sh = rng.int(ev.minH, ev.maxH);
        const maxDur = (ev.ap === "a.m." ? 11 : 10) - sh;
        if (maxDur < 1) return null;
        const dur = rng.int(1, Math.min(4, maxDur));
        const m = rng.pick([10, 15, 22, 30, 45, 50]);
        const eh = sh + dur;
        return { id: `m3l2e:${idx}:${ev.act}:${sh}:${m}:${dur}:${nm}`, kind: idx === 0 ? "end" : "dur", nm, ev, sh, m, dur, eh };
      });
      const l2 = [l2m[0], l2e[0], l2m[1], l2e[1]];
      l2.forEach((p, i) => {
        if (p.kind === "match") ctx.rec(2, i + 1, `Match "${p.phrase}"`, `Clock ${"ABC"[p.okIdx]} (${p.txt})`, "3.MG.3.b");
        else if (p.kind === "end") ctx.rec(2, i + 1, `Start ${fmtTime(p.sh, p.m)} ${p.ev.ap} + ${p.dur} hr`, `${fmtTime(p.eh, p.m)} ${p.ev.ap}`, "3.MG.3.c");
        else ctx.rec(2, i + 1, `${fmtTime(p.sh, p.m)} to ${fmtTime(p.eh, p.m)} ${p.ev.ap}`, `${p.dur} hr`, "3.MG.3.c");
      });

      // Level 3: 5 items in vlist (1 tricky clock read, 1 written-to-digital, 3 mixed elapsed time)
      const l3r = ctx.gen(1, rng => {
        const h = rng.int(1, 12), m = rng.pick([53, 54, 56, 57, 58, 59]);
        return { id: `m3l3r:${h}:${m}`, kind: "read", h, m, ans: fmtTime(h, m) };
      })[0];
      const l3w = ctx.gen(1, rng => {
        const h = rng.int(1, 12), m = rng.pick([9, 14, 21, 38, 49, 54]);
        return { id: `m3l3w:${h}:${m}`, kind: "word", h, m, phrase: timeToWords(h, m, rng), ans: fmtTime(h, m) };
      })[0];
      const l3e = ctx.gen(3, (rng, idx) => {
        const ev = rng.pick(TIME_EVENTS), nm = rng.pick(NAMES);
        const sh = rng.int(ev.minH, ev.maxH);
        const maxDur = (ev.ap === "a.m." ? 11 : 10) - sh;
        if (maxDur < 1) return null;
        const dur = rng.int(1, Math.min(4, maxDur));
        const m = rng.pick([7, 15, 24, 30, 42, 55]);
        const eh = sh + dur;
        const mode = ["start", "end", "dur"][idx];
        return { id: `m3l3e:${mode}:${ev.act}:${sh}:${m}:${dur}:${nm}`, kind: mode, nm, ev, sh, m, dur, eh };
      });
      const l3 = [l3r, l3w, ...l3e];
      l3.forEach((p, i) => {
        if (p.kind === "read") ctx.rec(3, i + 1, "Read near-the-hour clock", p.ans, "3.MG.3.a");
        else if (p.kind === "word") ctx.rec(3, i + 1, `Digital time for "${p.phrase}"`, p.ans, "3.MG.3.b");
        else if (p.kind === "start") ctx.rec(3, i + 1, `Ended ${fmtTime(p.eh, p.m)} ${p.ev.ap} after ${p.dur} hr`, `${fmtTime(p.sh, p.m)} ${p.ev.ap}`, "3.MG.3.c");
        else if (p.kind === "end") ctx.rec(3, i + 1, `Started ${fmtTime(p.sh, p.m)} ${p.ev.ap}, lasted ${p.dur} hr`, `${fmtTime(p.eh, p.m)} ${p.ev.ap}`, "3.MG.3.c");
        else ctx.rec(3, i + 1, `${fmtTime(p.sh, p.m)} to ${fmtTime(p.eh, p.m)} ${p.ev.ap}`, `${p.dur} hr`, "3.MG.3.c");
      });

      return {
        1: sheet(GRADE, ctx, 1, "Read & Set Clocks to the Minute", "Analog and digital time review",
          "Write the time for each completed clock, and set the hands for each blank clock.",
          key => grid(l1.map((p, i) => {
            if (p.kind === "read") {
              return qcell(i + 1, `Read the clock:`,
                `${clockSvg({ h: p.h, m: p.m, r: 40 })}<div class="qrow">Time: ${inp(key, p.ans, { size: 7, ph: "H:MM" })}</div>`, true);
            }
            return qcell(i + 1, `Set to ${digitalBadge(p.h, p.m)}:`,
              clockSvg({ h: p.h, m: p.m, r: 35, interactive: true, key, step: 1 }), true);
          }), 2),
          `Short hand = hour; long hand = exact minute mark (0–59).`),
        2: sheet(GRADE, ctx, 2, "Match Clocks & Elapsed Hours", "Connect written times and solve 1-hour elapsed time",
          "Match written times to analog clocks and solve the elapsed-time problems.",
          key => grid(l2.map((p, i) => {
            if (p.kind === "match") {
              return qcell(i + 1, `Which clock shows <b>${p.phrase}</b>?`,
                `<div class="qrow" style="justify-content:center;gap:6px">${p.clocks.map((c, k) =>
                  `<div style="text-align:center"><div class="small"><b>${"ABC"[k]}</b></div>${clockSvg({ h: c.h, m: c.m, r: 28 })}</div>`).join("")}</div>` +
                `<div class="qrow">${choice(key, ["Clock A", "Clock B", "Clock C"], p.okIdx)}</div>`, true);
            }
            if (p.kind === "end") {
              return qcell(i + 1, `${p.nm}'s ${p.ev.act} starts at the time shown (<b>${p.ev.ap}</b>) and lasts <b>${p.dur} ${p.dur === 1 ? "hour" : "hours"}</b>.`,
                `${clockSvg({ h: p.sh, m: p.m, r: 36 })}<div class="qrow">Ends: ${inp(key, `${fmtTime(p.eh, p.m)} ${p.ev.ap}||${fmtTime(p.eh, p.m)}`, { disp: fmtTime(p.eh, p.m), size: 6 })} <b>${p.ev.ap}</b></div>`, true);
            }
            return qcell(i + 1, `${p.nm}'s ${p.ev.act} goes from <b>${fmtTime(p.sh, p.m)} ${p.ev.ap}</b> to <b>${fmtTime(p.eh, p.m)} ${p.ev.ap}</b>.`,
              `<div class="qrow" style="justify-content:center;gap:8px">${clockSvg({ h: p.sh, m: p.m, r: 30 })}<span>→</span>${clockSvg({ h: p.eh, m: p.m, r: 30 })}</div>` +
              `<div class="qrow">Elapsed: ${inp(key, `${p.dur} hours||${p.dur} hour||${p.dur}`, { disp: String(p.dur), size: 4 })} <b>hours</b></div>`, true);
          }), 2),
          `In 1-hour elapsed time problems, add or subtract whole hours while keeping the minutes the same.`),
        3: sheet(GRADE, ctx, 3, "Time & Elapsed Time Review", "Nearest-minute clocks and single-step elapsed time",
          "Read each clock or story carefully and write the exact answer.",
          key => vlist(l3.map((p, i) => {
            if (p.kind === "read") {
              return `<div class="qrow" style="justify-content:space-between"><div><span class="qn">${i + 1})</span> Write the exact time shown on this clock: ${inp(key, p.ans, { size: 7, ph: "H:MM" })}</div>${clockSvg({ h: p.h, m: p.m, r: 34 })}</div>`;
            }
            if (p.kind === "word") {
              return `<div class="qhead"><span class="qn">${i + 1})</span><span>Write <b>"${p.phrase}"</b> as a digital time:</span></div><div class="qrow">Digital time: ${inp(key, p.ans, { size: 7, ph: "H:MM" })}</div>`;
            }
            const hw = p.dur === 1 ? "hour" : "hours";
            if (p.kind === "start") {
              return `<div class="qhead"><span class="qn">${i + 1})</span><span>${p.nm}'s ${p.ev.act} lasted <b>${p.dur} ${hw}</b> and ended at <b>${fmtTime(p.eh, p.m)} ${p.ev.ap}</b>. When did it start?</span></div>` +
                `<div class="qrow">Start: ${inp(key, `${fmtTime(p.sh, p.m)} ${p.ev.ap}||${fmtTime(p.sh, p.m)}`, { disp: fmtTime(p.sh, p.m), size: 7 })} <b>${p.ev.ap}</b></div>`;
            }
            if (p.kind === "end") {
              return `<div class="qhead"><span class="qn">${i + 1})</span><span>${p.nm}'s ${p.ev.act} started at <b>${fmtTime(p.sh, p.m)} ${p.ev.ap}</b> and lasted <b>${p.dur} ${hw}</b>. When did it end?</span></div>` +
                `<div class="qrow">End: ${inp(key, `${fmtTime(p.eh, p.m)} ${p.ev.ap}||${fmtTime(p.eh, p.m)}`, { disp: fmtTime(p.eh, p.m), size: 7 })} <b>${p.ev.ap}</b></div>`;
            }
            return `<div class="qhead"><span class="qn">${i + 1})</span><span>${p.nm}'s ${p.ev.act} ran from <b>${fmtTime(p.sh, p.m)} ${p.ev.ap}</b> to <b>${fmtTime(p.eh, p.m)} ${p.ev.ap}</b>. How many hours elapsed?</span></div>` +
              `<div class="qrow">Elapsed: ${inp(key, `${p.dur} hours||${p.dur} hour||${p.dur}`, { disp: String(p.dur), size: 4 })} <b>hours</b></div>`;
          })),
          `Check whether you need to count <b>forward</b> (ending time), <b>backward</b> (starting time), or <b>between</b> (elapsed hours).`)
      };
    }
  });

  // ================================================================ 3.MG.4.a
  // Describe a polygon (closed plane figure with >= 3 straight sides that do not cross)
  const POLY_DEF_QS = [
    { q: "What is the <b>fewest</b> number of straight sides a polygon can have?", opts: ["2", "3", "4", "5"], ok: 1 },
    { q: "All sides of a polygon must be made of...", opts: ["curved arcs", "straight line segments", "dotted lines", "open rays"], ok: 1 },
    { q: "A polygon must be a <b>closed</b> figure, which means...", opts: ["it has a gap", "its sides have no openings", "it is a 3D solid", "its sides cross in the middle"], ok: 1 },
    { q: "A polygon is a <b>plane</b> figure. What does 'plane figure' mean?", opts: ["flat 2D shape", "solid 3D object", "shape with curves", "shape with 10 sides"], ok: 0 },
    { q: "In a polygon, where are two sides allowed to meet?", opts: ["anywhere they cross", "only at their endpoints (vertices)", "never at all", "along a curve"], ok: 1 },
    { q: "What do we call a corner where two sides of a polygon meet?", opts: ["a curve", "a vertex", "a gap", "a face"], ok: 1 },
    { q: "Which phrase BEST describes every polygon?", opts: ["Any round shape", "Closed flat shape with 3+ straight sides that don't cross", "Any open shape with straight lines", "A solid 3D shape with flat faces"], ok: 1 },
    { q: "If a polygon has 6 straight sides, how many vertices (corners) does it have?", opts: ["4", "5", "6", "8"], ok: 2 },
    { q: "Why is a circle NOT a polygon?", opts: ["It is too small", "It has no straight line segments", "It is a closed shape", "It is flat"], ok: 1 },
    { q: "Why is a 3D cube NOT a polygon?", opts: ["It has straight edges", "A polygon is a flat (2D) plane figure", "It has no corners", "It is open"], ok: 1 }
  ];

  const POLY_TF_ITEMS = [
    { stmt: "A polygon can have a curved side.", ans: "False", svg: () => nonPolySvg("arch", 52) },
    { stmt: "Every polygon is a closed figure with no gaps.", ans: "True", svg: () => shapeSvg("pentagon", { size: 52 }) },
    { stmt: "A polygon can be made of only 2 straight sides.", ans: "False", svg: () => nonPolySvg("angle_v", 52) },
    { stmt: "The sides of a polygon cannot cross over each other.", ans: "True", svg: () => nonPolySvg("bowtie", 52) },
    { stmt: "A triangle is a polygon with 3 straight sides.", ans: "True", svg: () => shapeSvg("triangle", { size: 52 }) },
    { stmt: "An open shape with 4 straight sides is still a polygon.", ans: "False", svg: () => nonPolySvg("open_rect", 52) },
    { stmt: "A polygon is a flat (2D) plane figure.", ans: "True", svg: () => shapeSvg("hexagon", { size: 52 }) },
    { stmt: "A cylinder is an example of a polygon.", ans: "False", svg: () => shapeSvg("cylinder", { size: 52 }) },
    { stmt: "A polygon always has at least 3 vertices.", ans: "True", svg: () => shapeSvg("quadrilateral", { size: 52 }) },
    { stmt: "A semicircle is a polygon because it has one straight side.", ans: "False", svg: () => nonPolySvg("semicircle", 52) },
    { stmt: "Every polygon has the same number of sides and vertices.", ans: "True", svg: () => shapeSvg("octagon", { size: 52 }) },
    { stmt: "A figure-8 shape with crossing straight lines is a polygon.", ans: "False", svg: () => nonPolySvg("hourglass", 52) }
  ];

  const POLY_RULE_CASES = [
    { isPoly: true, rule: "Closed, flat, 3+ straight non-crossing sides", svg: () => polyVariantSvg(5, 1, 0, { size: 64 }) },
    { isPoly: true, rule: "Closed, flat, 3+ straight non-crossing sides", svg: () => polyVariantSvg(6, 1, 0, { size: 64 }) },
    { isPoly: true, rule: "Closed, flat, 3+ straight non-crossing sides", svg: () => polyVariantSvg(4, 1, 15, { size: 64 }) },
    { isPoly: false, rule: "It has a curved side", svg: () => nonPolySvg("arch", 64) },
    { isPoly: false, rule: "It has a curved side", svg: () => nonPolySvg("semicircle", 64) },
    { isPoly: false, rule: "It has a curved side", svg: () => nonPolySvg("wave_box", 64) },
    { isPoly: false, rule: "It is an open figure (has a gap)", svg: () => nonPolySvg("open_rect", 64) },
    { isPoly: false, rule: "It is an open figure (has a gap)", svg: () => nonPolySvg("open_tri", 64) },
    { isPoly: false, rule: "Its sides cross each other", svg: () => nonPolySvg("bowtie", 64) },
    { isPoly: false, rule: "Its sides cross each other", svg: () => nonPolySvg("hourglass", 64) },
    { isPoly: false, rule: "It is a 3D solid, not a flat plane figure", svg: () => shapeSvg("cube", { size: 64 }) }
  ];

  register({
    code: "3.MG.4.a",
    strand: "MG",
    title: "Describe a Polygon",
    levels: ["Defining Features of Polygons", "True or False Polygon Rules", "Justify Using Polygon Rules"],
    build(ctx) {
      const l1 = ctx.gen(5, rng => {
        const idx = rng.int(0, POLY_DEF_QS.length - 1);
        const it = POLY_DEF_QS[idx];
        const correct = it.opts[it.ok];
        const dist = it.opts.filter((_, k) => k !== it.ok);
        const sh = shuffleOpts(rng, correct, dist);
        return { id: `def:${idx}:${sh.idx}`, q: it.q, ans: correct, sh };
      });
      l1.forEach((p, i) => ctx.rec(1, i + 1, p.q.replace(/<[^>]+>/g, ""), p.ans, "Polygon definition"));

      const l2 = ctx.gen(6, rng => {
        const idx = rng.int(0, POLY_TF_ITEMS.length - 1);
        const it = POLY_TF_ITEMS[idx];
        return { id: `tf:${idx}`, ...it };
      });
      l2.forEach((p, i) => ctx.rec(2, i + 1, p.stmt, p.ans, "Rule check"));

      const l3 = ctx.gen(4, (rng, k) => {
        const pool = k === 0 ? POLY_RULE_CASES.filter(x => x.isPoly) : POLY_RULE_CASES.filter(x => !x.isPoly);
        const idx = rng.int(0, pool.length - 1);
        const it = pool[idx];
        const allRules = [
          "Closed, flat, 3+ straight non-crossing sides",
          "It has a curved side",
          "It is an open figure (has a gap)",
          "Its sides cross each other",
          "It is a 3D solid, not a flat plane figure"
        ];
        const dist = rng.shuffle(allRules.filter(r => r !== it.rule)).slice(0, 2);
        const sh = shuffleOpts(rng, it.rule, dist);
        return { id: `rl:${k}:${it.isPoly}:${idx}:${sh.idx}`, it, sh };
      });
      l3.forEach((p, i) => ctx.rec(3, i + 1, `Polygon rule justification #${i + 1}`, `${p.it.isPoly ? "Yes" : "No"} — ${p.it.rule}`, "Justify"));

      return {
        1: sheet(GRADE, ctx, 1, "What Makes a Polygon?", "Closed, flat shapes with 3 or more straight sides",
          "Choose the best answer to describe the defining features of a <b>polygon</b>.",
          key => vlist(l1.map((p, i) => `<div class="qhead"><span class="qn">${i + 1})</span><span>${p.q}</span></div>` +
            `<div class="qrow">${choice(key, p.sh.opts, p.sh.idx)}</div>`)),
          `A <b>polygon</b> is a closed, flat (2D) figure made of <b>3 or more straight line segments</b> that do not cross.`),
        2: sheet(GRADE, ctx, 2, "Polygon Rules: True or False", "Test statements about polygons",
          "Read each statement and circle <b>True</b> or <b>False</b>.",
          key => grid(l2.map((p, i) => qcell(i + 1, p.stmt,
            `${p.svg()}<div class="qrow">${choice(key, ["True", "False"], p.ans === "True" ? 0 : 1)}</div>`, true)), 2),
          `A polygon has <b>no curves</b>, <b>no gaps</b>, <b>no crossing sides</b>, and is <b>flat (2D)</b>.`),
        3: sheet(GRADE, ctx, 3, "Explain Why: Polygon or Not?", "Justify using the defining attributes of a polygon",
          "For each figure, choose whether it is a polygon and select the rule that explains why.",
          key => grid(l3.map((p, i) => qcell(i + 1, `Is this figure a polygon? Why?`,
            `${p.it.svg()}` +
            `<div class="qrow">${choice(key, ["Polygon", "Not a polygon"], p.it.isPoly ? 0 : 1)}</div>` +
            `<div class="qrow">${choice(key, p.sh.opts, p.sh.idx)}</div>`, true)), 2),
          `Always check all 4 rules: flat (2D), closed, ≥3 straight sides, sides do not cross.`)
      };
    }
  });

  // ================================================================ 3.MG.4.b
  // Classify figures as polygons or not polygons
  const NON_POLY_SPECS = [
    { kind: "circle", reason: "Has curves" },
    { kind: "oval", reason: "Has curves" },
    { kind: "semicircle", reason: "Has curves" },
    { kind: "arch", reason: "Has curves" },
    { kind: "crescent", reason: "Has curves" },
    { kind: "wave_box", reason: "Has curves" },
    { kind: "open_rect", reason: "Open shape" },
    { kind: "open_tri", reason: "Open shape" },
    { kind: "open_u", reason: "Open shape" },
    { kind: "angle_v", reason: "Open shape" },
    { kind: "bowtie", reason: "Sides cross" },
    { kind: "hourglass", reason: "Sides cross" },
    { kind: "cube", reason: "3D solid" },
    { kind: "cylinder", reason: "3D solid" }
  ];

  register({
    code: "3.MG.4.b",
    strand: "MG",
    title: "Classify Figures: Polygon or Not?",
    levels: ["Polygon or Not a Polygon", "Classify & Identify the Reason", "Find All Polygons in a Set"],
    build(ctx) {
      // Level 1: 6 figures (3 polygons, 3 non-polygons, shuffled)
      const l1Raw = ctx.gen(6, (rng, idx) => {
        const isPoly = idx < 3;
        if (isPoly) {
          const sides = rng.pick(POLY_SIDES_LIST);
          const v = rng.int(0, 2);
          const rot = rng.pick([0, 15, 30, 45, 90]);
          return { id: `b1p:${sides}:${v}:${rot}`, isPoly: true, svg: polyVariantSvg(sides, v, rot, { size: 68 }), label: POLY_NAMES[sides] };
        }
        const np = rng.pick(NON_POLY_SPECS);
        return { id: `b1n:${np.kind}`, isPoly: false, svg: nonPolySvg(np.kind, 68), label: np.kind, reason: np.reason };
      });
      const l1 = ctx.rng.shuffle(l1Raw);
      l1.forEach((p, i) => ctx.rec(1, i + 1, `Classify figure (${p.label})`, p.isPoly ? "Polygon" : "Not a polygon", p.isPoly ? "Closed straight sides" : p.reason));

      // Level 2: 6 figures (2 polygons, 4 non-polygons) with reason choice
      const l2Raw = ctx.gen(6, (rng, idx) => {
        const isPoly = idx < 2;
        const reasons = ["Polygon", "Not — has curves", "Not — open shape", "Not — sides cross", "Not — 3D solid"];
        if (isPoly) {
          const sides = rng.pick(POLY_SIDES_LIST);
          const v = rng.int(0, 2);
          const rot = rng.pick([0, 20, 45, 75]);
          const dist = rng.shuffle(reasons.slice(1)).slice(0, 2);
          const sh = shuffleOpts(rng, "Polygon", dist);
          return { id: `b2p:${sides}:${v}:${rot}`, ans: "Polygon", svg: polyVariantSvg(sides, v, rot, { size: 64 }), sh };
        }
        const np = rng.pick(NON_POLY_SPECS);
        const ansMap = { "Has curves": "Not — has curves", "Open shape": "Not — open shape", "Sides cross": "Not — sides cross", "3D solid": "Not — 3D solid" };
        const ans = ansMap[np.reason];
        const dist = ["Polygon", rng.pick(reasons.filter(r => r !== "Polygon" && r !== ans))];
        const sh = shuffleOpts(rng, ans, dist);
        return { id: `b2n:${np.kind}:${sh.idx}`, ans, svg: nonPolySvg(np.kind, 64), sh };
      });
      const l2 = ctx.rng.shuffle(l2Raw);
      l2.forEach((p, i) => ctx.rec(2, i + 1, `Classify figure #${i + 1}`, p.ans, "Reason"));

      // Level 3: 4 cards (2x2), each with 4 labeled shapes A–D; multi-select ALL polygons (2 of 4 are polygons)
      const l3 = ctx.gen(4, rng => {
        const pSides = rng.shuffle(POLY_SIDES_LIST).slice(0, 2);
        const nps = rng.shuffle(NON_POLY_SPECS).slice(0, 2);
        const items = rng.shuffle([
          { isPoly: true, svg: polyVariantSvg(pSides[0], rng.int(0, 2), rng.pick([0, 25, 45]), { size: 52 }), tag: POLY_NAMES[pSides[0]] },
          { isPoly: true, svg: polyVariantSvg(pSides[1], rng.int(0, 2), rng.pick([0, 15, 60]), { size: 52 }), tag: POLY_NAMES[pSides[1]] },
          { isPoly: false, svg: nonPolySvg(nps[0].kind, 52), tag: nps[0].kind },
          { isPoly: false, svg: nonPolySvg(nps[1].kind, 52), tag: nps[1].kind }
        ]);
        const okIdxs = items.map((x, k) => x.isPoly ? k : -1).filter(k => k >= 0);
        return { id: `b3:${pSides.join(",")}:${nps.map(x => x.kind).join(",")}:${okIdxs.join("")}`, items, okIdxs };
      });
      l3.forEach((p, i) => ctx.rec(3, i + 1, `Select all polygons from A–D`, p.okIdxs.map(k => "ABCD"[k]).join(", "), "Multi-select"));

      return {
        1: sheet(GRADE, ctx, 1, "Polygon or Not a Polygon?", "Sort figures using polygon rules",
          "Look at each figure and circle <b>Polygon</b> or <b>Not a polygon</b>.",
          key => grid(l1.map((p, i) => qcell(i + 1, `Classify this figure:`,
            `${p.svg}<div class="qrow">${choice(key, ["Polygon", "Not a polygon"], p.isPoly ? 0 : 1)}</div>`, true)), 2),
          `Polygons are closed, flat shapes with 3 or more straight sides that do not cross.`),
        2: sheet(GRADE, ctx, 2, "Classify Figures & Explain", "Identify polygons and why non-polygons fail",
          "Circle whether each figure is a <b>Polygon</b> or select the reason it is <b>Not</b> a polygon.",
          key => grid(l2.map((p, i) => qcell(i + 1, `Classify this figure:`,
            `${p.svg}<div class="qrow">${choice(key, p.sh.opts, p.sh.idx)}</div>`, true)), 2),
          `Watch for curves, open gaps, crossing sides, or 3D solids — none of those are polygons.`),
        3: sheet(GRADE, ctx, 3, "Find All Polygons", "Select every polygon in each group",
          "In each box, click or circle <b>ALL</b> letters (A, B, C, D) that show a <b>polygon</b>. (There are 2 in each box!)",
          key => grid(l3.map((p, i) => qcell(i + 1, `Select ALL polygons:`,
            `<div class="qrow" style="justify-content:center;gap:6px">${p.items.map((it, k) =>
              `<div style="text-align:center"><div class="small"><b>${"ABCD"[k]}</b></div>${it.svg}</div>`).join("")}</div>` +
            `<div class="qrow">${choice(key, ["A", "B", "C", "D"], p.okIdxs, true)}</div>`, true)), 2),
          `Check every shape in the box carefully — select ALL letters that are closed with straight, non-crossing sides.`)
      };
    }
  });

  // ================================================================ 3.MG.4.c
  // Identify triangles, quadrilaterals, pentagons, hexagons, octagons
  register({
    code: "3.MG.4.c",
    strand: "MG",
    title: "Identify Triangles, Quadrilaterals, Pentagons, Hexagons & Octagons",
    levels: ["Name Standard Polygons", "Count Sides in Any Orientation", "Write the Polygon Name"],
    build(ctx) {
      // Level 1: 6 standard polygons using shapeSvg
      const STD_SHAPES = [
        { kind: "triangle", name: "Triangle", sides: 3 },
        { kind: "square", name: "Quadrilateral", sides: 4 },
        { kind: "rectangle", name: "Quadrilateral", sides: 4 },
        { kind: "trapezoid", name: "Quadrilateral", sides: 4 },
        { kind: "rhombus", name: "Quadrilateral", sides: 4 },
        { kind: "parallelogram", name: "Quadrilateral", sides: 4 },
        { kind: "pentagon", name: "Pentagon", sides: 5 },
        { kind: "hexagon", name: "Hexagon", sides: 6 },
        { kind: "octagon", name: "Octagon", sides: 8 }
      ];
      const l1 = ctx.gen(6, (rng, idx) => {
        const mustSides = idx < 5 ? POLY_SIDES_LIST[idx] : rng.pick(POLY_SIDES_LIST);
        const pool = STD_SHAPES.filter(s => s.sides === mustSides);
        const sp = rng.pick(pool);
        const dist = rng.shuffle(POLY_LABELS.filter(x => x !== sp.name)).slice(0, 3);
        const sh = shuffleOpts(rng, sp.name, dist);
        return { id: `c1:${sp.kind}:${idx}:${sh.idx}`, sp, sh };
      });
      l1.forEach((p, i) => ctx.rec(1, i + 1, `Name ${p.sp.kind} (${p.sp.sides} sides)`, p.sp.name, `${p.sp.sides} sides`));

      // Level 2: 6 irregular / rotated polygons -> count sides + choose name
      const l2 = ctx.gen(6, (rng, idx) => {
        const sides = idx < 5 ? POLY_SIDES_LIST[idx] : rng.pick(POLY_SIDES_LIST);
        const v = rng.int(1, 2);
        const rot = rng.pick([0, 20, 35, 50, 75, 110, 145]);
        const name = POLY_NAMES[sides][0].toUpperCase() + POLY_NAMES[sides].slice(1);
        const dist = rng.shuffle(POLY_LABELS.filter(x => x !== name)).slice(0, 2);
        const sh = shuffleOpts(rng, name, dist);
        return { id: `c2:${sides}:${v}:${rot}`, sides, v, rot, name, sh };
      });
      l2.forEach((p, i) => ctx.rec(2, i + 1, `Count sides & name rotated ${p.sides}-gon`, `${p.sides} sides, ${p.name}`, "Any orientation"));

      // Level 3: 6 varied polygons -> type/write the polygon name (with Word Bank)
      const l3 = ctx.gen(6, (rng, idx) => {
        const sides = idx < 5 ? POLY_SIDES_LIST[idx] : rng.pick(POLY_SIDES_LIST);
        const v = rng.int(0, 2);
        const rot = rng.pick([0, 18, 40, 65, 90, 130]);
        const name = POLY_NAMES[sides];
        return { id: `c3:${sides}:${v}:${rot}`, sides, v, rot, name };
      });
      l3.forEach((p, i) => ctx.rec(3, i + 1, `Write name of ${p.sides}-sided polygon`, p.name, `${p.sides} sides`));

      return {
        1: sheet(GRADE, ctx, 1, "Identify Polygons", "Triangles, quadrilaterals, pentagons, hexagons, and octagons",
          "Count the sides and circle the name of each polygon.",
          key => grid(l1.map((p, i) => qcell(i + 1, `Name this polygon:`,
            `${shapeSvg(p.sp.kind, { size: 68 })}<div class="qrow">${choice(key, p.sh.opts, p.sh.idx)}</div>`, true)), 2),
          `3 = <b>Triangle</b> · 4 = <b>Quadrilateral</b> · 5 = <b>Pentagon</b> · 6 = <b>Hexagon</b> · 8 = <b>Octagon</b>`),
        2: sheet(GRADE, ctx, 2, "Polygons in Any Orientation", "Count sides of irregular and tilted polygons",
          "Count the sides of each polygon, write the number, and circle its name.",
          key => grid(l2.map((p, i) => qcell(i + 1, `Count the sides and name the polygon:`,
            `${polyVariantSvg(p.sides, p.v, p.rot, { size: 66 })}` +
            `<div class="qrow">Sides: ${inp(key, String(p.sides), { size: 3 })} &nbsp; ${choice(key, p.sh.opts, p.sh.idx)}</div>`, true)), 2),
          `Rotating or stretching a polygon does NOT change its name — always count the straight sides!`),
        3: sheet(GRADE, ctx, 3, "Write the Polygon Name", "Recall polygon names by counting sides",
          "Count the sides and write the name of each polygon. <b>Word Bank:</b> <i>triangle, quadrilateral, pentagon, hexagon, octagon</i>.",
          key => grid(l3.map((p, i) => qcell(i + 1, `Write the polygon name:`,
            `${polyVariantSvg(p.sides, p.v, p.rot, { size: 68 })}` +
            `<div class="qrow">Name: ${inp(key, p.name, { size: 13 })}</div>`, true)), 2),
          `Squares, rectangles, trapezoids, and parallelograms are all <b>quadrilaterals</b> (4 sides).`)
      };
    }
  });

  // ================================================================ 3.MG.4.d
  // Identify real-world examples of polygons
  const REAL_WORLD_POLYS = [
    { obj: "Yield traffic sign", sides: 3, name: "Triangle", kind: "triangle", fill: "#fef08a" },
    { obj: "Sports team pennant", sides: 3, name: "Triangle", kind: "triangle", fill: "#bfdbfe" },
    { obj: "Slice of pizza", sides: 3, name: "Triangle", kind: "triangle", fill: "#fed7aa" },
    { obj: "Sailboat sail", sides: 3, name: "Triangle", kind: "triangle", fill: "#e0f2fe" },
    { obj: "Musical triangle instrument", sides: 3, name: "Triangle", kind: "triangle", fill: "#e2e8f0" },
    { obj: "Classroom door", sides: 4, name: "Quadrilateral", kind: "rectangle", fill: "#fde68a" },
    { obj: "Square floor tile", sides: 4, name: "Quadrilateral", kind: "square", fill: "#e0e7ff" },
    { obj: "Sticky note", sides: 4, name: "Quadrilateral", kind: "square", fill: "#fef08a" },
    { obj: "Diamond kite", sides: 4, name: "Quadrilateral", kind: "rhombus", fill: "#fecaca" },
    { obj: "Rectangular notebook", sides: 4, name: "Quadrilateral", kind: "rectangle", fill: "#bbf7d0" },
    { obj: "Picture frame", sides: 4, name: "Quadrilateral", kind: "rectangle", fill: "#fed7aa" },
    { obj: "Baseball home plate", sides: 5, name: "Pentagon", kind: "pentagon", fill: "#f1f5f9" },
    { obj: "School crossing sign", sides: 5, name: "Pentagon", kind: "pentagon", fill: "#fef08a" },
    { obj: "Front of a doghouse", sides: 5, name: "Pentagon", kind: "pentagon", fill: "#fed7aa" },
    { obj: "Black patch on a soccer ball", sides: 5, name: "Pentagon", kind: "pentagon", fill: "#cbd5e1" },
    { obj: "The Pentagon building", sides: 5, name: "Pentagon", kind: "pentagon", fill: "#e2e8f0" },
    { obj: "Bee honeycomb cell", sides: 6, name: "Hexagon", kind: "hexagon", fill: "#fde68a" },
    { obj: "Metal hex nut", sides: 6, name: "Hexagon", kind: "hexagon", fill: "#cbd5e1" },
    { obj: "Cross-section of a yellow pencil", sides: 6, name: "Hexagon", kind: "hexagon", fill: "#fef08a" },
    { obj: "Six-sided stepping stone", sides: 6, name: "Hexagon", kind: "hexagon", fill: "#e2e8f0" },
    { obj: "White patch on a soccer ball", sides: 6, name: "Hexagon", kind: "hexagon", fill: "#f8fafc" },
    { obj: "Red STOP sign", sides: 8, name: "Octagon", kind: "octagon", fill: "#fca5a5" },
    { obj: "Eight-sided patio umbrella", sides: 8, name: "Octagon", kind: "octagon", fill: "#bfdbfe" },
    { obj: "Eight-sided gazebo roof", sides: 8, name: "Octagon", kind: "octagon", fill: "#bbf7d0" },
    { obj: "Eight-sided wall mirror", sides: 8, name: "Octagon", kind: "octagon", fill: "#e0f2fe" }
  ];

  register({
    code: "3.MG.4.d",
    strand: "MG",
    title: "Real-World Examples of Polygons",
    levels: ["Identify Everyday Polygons", "Match Objects to Polygon Names", "Polygon Hunt Word Problems"],
    build(ctx) {
      // Level 1: 6 real-world objects -> choose polygon name
      const l1 = ctx.gen(6, (rng, idx) => {
        const sides = idx < 5 ? POLY_SIDES_LIST[idx] : rng.pick(POLY_SIDES_LIST);
        const it = rng.pick(REAL_WORLD_POLYS.filter(x => x.sides === sides));
        const dist = rng.shuffle(POLY_LABELS.filter(x => x !== it.name)).slice(0, 3);
        const sh = shuffleOpts(rng, it.name, dist);
        return { id: `rw1:${it.obj}`, it, sh };
      });
      l1.forEach((p, i) => ctx.rec(1, i + 1, `Polygon shape of ${p.it.obj}`, p.it.name, `${p.it.sides} sides`));

      // Level 2: match 5 real-world items (1 per polygon type) to the 5 polygon names
      const l2 = POLY_SIDES_LIST.map(s => ctx.one(REAL_WORLD_POLYS.filter(x => x.sides === s), x => `rw2:${x.obj}`));
      const r2Idx = ctx.rng.shuffle([0, 1, 2, 3, 4]);
      const perm2 = l2.map((_, i) => r2Idx.indexOf(i));
      l2.forEach((p, i) => ctx.rec(2, i + 1, p.obj, `${"ABCDE"[perm2[i]]}. ${p.name}`, `${p.sides} sides`));

      // Level 3: 5 contextual real-world polygon problems (3 side-sum/compare + 2 pick real-world object for given polygon)
      const l3 = ctx.gen(5, (rng, idx) => {
        const nm = rng.pick(NAMES);
        if (idx < 3) {
          const a = rng.pick(REAL_WORLD_POLYS);
          const b = rng.pick(REAL_WORLD_POLYS.filter(x => x.sides !== a.sides));
          const sum = a.sides + b.sides;
          return { id: `rw3sum:${a.obj}:${b.obj}:${nm}`, kind: "sum", nm, a, b, sum };
        }
        const targetS = rng.pick(POLY_SIDES_LIST);
        const good = rng.pick(REAL_WORLD_POLYS.filter(x => x.sides === targetS));
        const bads = rng.shuffle(REAL_WORLD_POLYS.filter(x => x.sides !== targetS)).slice(0, 3);
        const sh = shuffleOpts(rng, good.obj, bads.map(x => x.obj));
        return { id: `rw3pick:${targetS}:${good.obj}:${nm}`, kind: "pick", nm, targetName: good.name, good, sh };
      });
      l3.forEach((p, i) => {
        if (p.kind === "sum") ctx.rec(3, i + 1, `Total sides of ${p.a.obj} + ${p.b.obj}`, `${p.sum} sides`, `${p.a.sides} + ${p.b.sides}`);
        else ctx.rec(3, i + 1, `Real-world example of a ${p.targetName}`, p.good.obj, `${p.good.sides} sides`);
      });

      return {
        1: sheet(GRADE, ctx, 1, "Polygons Around Us", "Identify polygon shapes in everyday objects",
          "Name the polygon shape of each real-world object.",
          key => grid(l1.map((p, i) => qcell(i + 1, `<b>${p.it.obj}</b>`,
            `${shapeSvg(p.it.kind, { size: 60, fill: p.it.fill })}<div class="qrow">${choice(key, p.sh.opts, p.sh.idx)}</div>`, true)), 2),
          `A red <b>STOP sign</b> has 8 straight sides, so it is an <b>Octagon</b>!`),
        2: sheet(GRADE, ctx, 2, "Match Real-World Polygons", "Connect everyday objects to their polygon names",
          "Match each real-world object on the left to its polygon name on the right.",
          key => match(key,
            l2.map(p => `<span style="display:inline-flex;align-items:center;gap:6px">${shapeSvg(p.kind, { size: 42, fill: p.fill })}<span>${p.obj}</span></span>`),
            r2Idx.map(j => `<b>${l2[j].name}</b> <span class="small">(${l2[j].sides} sides)</span>`),
            perm2),
          `Count the straight edges on each object to match it to the right polygon name.`),
        3: sheet(GRADE, ctx, 3, "Real-World Polygon Hunt", "Reason with everyday polygon objects",
          "Use what you know about real-world polygons to answer each question.",
          key => vlist(l3.map((p, i) => {
            if (p.kind === "sum") {
              return `<div class="qhead"><span class="qn">${i + 1})</span><span>${p.nm} sees a <b>${p.a.obj}</b> and a <b>${p.b.obj}</b>. How many straight sides do both polygon shapes have <b>altogether</b>?</span></div>` +
                `<div class="qrow">Total sides = ${inp(key, `${p.sum} sides||${p.sum}`, { disp: String(p.sum), size: 5 })} sides</div>`;
            }
            return `<div class="qhead"><span class="qn">${i + 1})</span><span>${p.nm} is looking for a real-world example of a <b>${p.targetName}</b>. Which object should ${p.nm} pick?</span></div>` +
              `<div class="qrow">${choice(key, p.sh.opts, p.sh.idx)}</div>`;
          })),
          `Think about how many sides each familiar object has (STOP sign = 8, honeycomb = 6, home plate = 5).`)
      };
    }
  });

  // ================================================================ 3.MG.4.e
  // Classify and compare polygons by sides and vertices
  register({
    code: "3.MG.4.e",
    strand: "MG",
    title: "Classify & Compare Polygons by Sides and Vertices",
    levels: ["Count Sides & Vertices", "Compare Two Polygons", "Polygon Attribute Riddles"],
    build(ctx) {
      // Level 1: 6 polygons -> count sides & vertices
      const l1 = ctx.gen(6, (rng, idx) => {
        const sides = idx < 5 ? POLY_SIDES_LIST[idx] : rng.pick(POLY_SIDES_LIST);
        const v = rng.int(0, 2);
        const rot = rng.pick([0, 20, 45, 70]);
        return { id: `e1:${sides}:${v}:${rot}`, sides, v, rot, name: POLY_NAMES[sides] };
      });
      l1.forEach((p, i) => ctx.rec(1, i + 1, `Sides & vertices of ${p.name}`, `${p.sides} sides, ${p.sides} vertices`, "Sides = vertices"));

      // Level 2: 4 cards (2x2) comparing two polygons side by side (which has more sides, how many more, and cmp symbol)
      const l2 = ctx.gen(4, rng => {
        const s1 = rng.pick(POLY_SIDES_LIST);
        const s2 = rng.pick(POLY_SIDES_LIST.filter(x => x !== s1));
        const v1 = rng.int(0, 1), v2 = rng.int(0, 1);
        const more = s1 > s2 ? "Shape A" : "Shape B";
        const diff = Math.abs(s1 - s2);
        const sym = s1 > s2 ? ">" : "<";
        return { id: `e2:${s1}:${s2}:${v1}:${v2}`, s1, s2, v1, v2, more, diff, sym };
      });
      l2.forEach((p, i) => ctx.rec(2, i + 1, `Compare ${POLY_NAMES[p.s1]} (${p.s1}) vs ${POLY_NAMES[p.s2]} (${p.s2})`,
        `${p.s1} ${p.sym} ${p.s2}; ${p.more} has ${p.diff} more`, "Compare attributes"));

      // Level 3: 5 polygon attribute riddles
      const l3 = ctx.gen(5, (rng, idx) => {
        const mode = idx % 3;
        if (mode === 0) {
          // "X more/fewer sides than a Y"
          const target = rng.pick(POLY_SIDES_LIST);
          const ref = rng.pick(POLY_SIDES_LIST.filter(x => x !== target));
          const diff = Math.abs(target - ref);
          const dir = target > ref ? "more" : "fewer";
          const q = `I am a polygon with <b>${diff} ${dir}</b> ${rng.pick(["sides", "vertices"])} than a <b>${POLY_NAMES[ref]}</b>. What polygon am I?`;
          const ans = POLY_NAMES[target][0].toUpperCase() + POLY_NAMES[target].slice(1);
          const sh = shuffleOpts(rng, ans, rng.shuffle(POLY_LABELS.filter(x => x !== ans)).slice(0, 3));
          return { id: `e3m:${target}:${ref}:${dir}`, kind: "choice", q, ans, sh };
        }
        if (mode === 1) {
          // "Between a and b vertices"
          const cases = [
            { q: "Which polygon has <b>more than 4</b> sides and <b>fewer than 6</b> sides?", ans: "Pentagon" },
            { q: "Which polygon has <b>more than 5</b> vertices and <b>fewer than 8</b> vertices?", ans: "Hexagon" },
            { q: "Which polygon has <b>double</b> the number of sides as a triangle?", ans: "Hexagon" },
            { q: "Which polygon has <b>double</b> the number of vertices as a quadrilateral?", ans: "Octagon" },
            { q: "Which polygon has <b>half</b> as many sides as an octagon?", ans: "Quadrilateral" },
            { q: "Which polygon has <b>half</b> as many vertices as a hexagon?", ans: "Triangle" }
          ];
          const it = rng.pick(cases);
          const sh = shuffleOpts(rng, it.ans, rng.shuffle(POLY_LABELS.filter(x => x !== it.ans)).slice(0, 3));
          return { id: `e3b:${it.q}`, kind: "choice", q: it.q, ans: it.ans, sh };
        }
        // Combined vertices of k copies of a polygon
        const s = rng.pick(POLY_SIDES_LIST);
        const k = rng.int(2, 4);
        const total = s * k;
        const attr = rng.pick(["sides", "vertices"]);
        const q = `How many total <b>${attr}</b> do <b>${k} ${POLY_NAMES[s]}s</b> have altogether?`;
        return { id: `e3t:${s}:${k}:${attr}`, kind: "inp", q, ans: `${total}`, attr };
      });
      l3.forEach((p, i) => ctx.rec(3, i + 1, p.q.replace(/<[^>]+>/g, ""), p.kind === "inp" ? `${p.ans} ${p.attr}` : p.ans, "Riddle"));

      return {
        1: sheet(GRADE, ctx, 1, "Sides & Vertices of Polygons", "Count straight sides and corners (vertices)",
          "Count the number of <b>sides</b> and <b>vertices</b> for each polygon.",
          key => grid(l1.map((p, i) => qcell(i + 1, `Count sides and vertices:`,
            `${polyVariantSvg(p.sides, p.v, p.rot, { size: 68 })}` +
            `<div class="qrow">Sides: ${inp(key, String(p.sides), { size: 3 })} &nbsp; Vertices: ${inp(key, String(p.sides), { size: 3 })}</div>`, true)), 2),
          `In every polygon, the number of <b>sides</b> is always equal to the number of <b>vertices</b>!`),
        2: sheet(GRADE, ctx, 2, "Compare Polygons", "Compare shapes by their number of sides and vertices",
          "Compare Shape A and Shape B in each box. Fill the comparison circle (<b>&lt;, =, &gt;</b>) and answer.",
          key => grid(l2.map((p, i) => qcell(i + 1, `Compare the number of sides:`,
            `<div class="qrow" style="justify-content:center;gap:10px">` +
            `<div style="text-align:center"><div class="small"><b>Shape A</b></div>${polyVariantSvg(p.s1, p.v1, 0, { size: 58 })}</div>` +
            `${cmp(key, p.sym)}` +
            `<div style="text-align:center"><div class="small"><b>Shape B</b></div>${polyVariantSvg(p.s2, p.v2, 0, { size: 58 })}</div></div>` +
            `<div class="qrow">${choice(key, ["Shape A", "Shape B"], p.more === "Shape A" ? 0 : 1)} has ${inp(key, String(p.diff), { size: 3 })} more sides.</div>`, true)), 2),
          `Count the sides of Shape A and Shape B, then compare with <b>&lt;</b> or <b>&gt;</b> and subtract to find the difference.`),
        3: sheet(GRADE, ctx, 3, "Polygon Attribute Riddles", "Use sides and vertices clues to identify polygons",
          "Read each clue carefully and solve the polygon riddle.",
          key => vlist(l3.map((p, i) => {
            if (p.kind === "choice") {
              return `<div class="qhead"><span class="qn">${i + 1})</span><span>${p.q}</span></div><div class="qrow">${choice(key, p.sh.opts, p.sh.idx)}</div>`;
            }
            return `<div class="qhead"><span class="qn">${i + 1})</span><span>${p.q}</span></div><div class="qrow">Answer: ${inp(key, `${p.ans} ${p.attr}||${p.ans}`, { disp: p.ans, size: 5 })} <b>${p.attr}</b></div>`;
          })),
          `Triangle = 3, Quadrilateral = 4, Pentagon = 5, Hexagon = 6, Octagon = 8.`)
      };
    }
  });

  // ================================================================ 3.MG.4.f
  // Combine up to three 3- or 4-sided polygons and name the new polygon
  const COMBINE_CASES = [
    // 2 polygons
    {
      id: "2tri_rect", count: 2, desc: "2 right triangles", sides: 4, ans: "Quadrilateral",
      pieces: [
        { pts: [[20, 14], [100, 14], [20, 68]], fill: "#dbeafe" },
        { pts: [[100, 14], [100, 68], [20, 68]], fill: "#fde68a" }
      ],
      outer: [[20, 14], [100, 14], [100, 68], [20, 68]]
    },
    {
      id: "2tri_bigtri", count: 2, desc: "2 right triangles", sides: 3, ans: "Triangle",
      pieces: [
        { pts: [[60, 12], [60, 68], [16, 68]], fill: "#dbeafe" },
        { pts: [[60, 12], [104, 68], [60, 68]], fill: "#bbf7d0" }
      ],
      outer: [[60, 12], [104, 68], [16, 68]]
    },
    {
      id: "2tri_rhom", count: 2, desc: "2 triangles", sides: 4, ans: "Quadrilateral",
      pieces: [
        { pts: [[60, 10], [98, 40], [22, 40]], fill: "#fde68a" },
        { pts: [[22, 40], [98, 40], [60, 70]], fill: "#fed7aa" }
      ],
      outer: [[60, 10], [98, 40], [60, 70], [22, 40]]
    },
    {
      id: "sq_tri_house", count: 2, desc: "1 square and 1 triangle", sides: 5, ans: "Pentagon",
      pieces: [
        { pts: [[34, 34], [86, 34], [86, 70], [34, 70]], fill: "#dbeafe" },
        { pts: [[60, 10], [86, 34], [34, 34]], fill: "#fecaca" }
      ],
      outer: [[60, 10], [86, 34], [86, 70], [34, 70], [34, 34]]
    },
    {
      id: "rect_tri_tag", count: 2, desc: "1 rectangle and 1 triangle", sides: 5, ans: "Pentagon",
      pieces: [
        { pts: [[18, 18], [76, 18], [76, 64], [18, 64]], fill: "#bbf7d0" },
        { pts: [[76, 18], [106, 41], [76, 64]], fill: "#fde68a" }
      ],
      outer: [[18, 18], [76, 18], [106, 41], [76, 64], [18, 64]]
    },
    {
      id: "2trap_hex", count: 2, desc: "2 trapezoids", sides: 6, ans: "Hexagon",
      pieces: [
        { pts: [[38, 12], [82, 12], [104, 41], [16, 41]], fill: "#dbeafe" },
        { pts: [[16, 41], [104, 41], [82, 70], [38, 70]], fill: "#e9d5ff" }
      ],
      outer: [[38, 12], [82, 12], [104, 41], [82, 70], [38, 70], [16, 41]]
    },
    {
      id: "2rect_L_hex", count: 2, desc: "2 rectangles", sides: 6, ans: "Hexagon",
      pieces: [
        { pts: [[24, 12], [54, 12], [54, 70], [24, 70]], fill: "#dbeafe" },
        { pts: [[54, 44], [98, 44], [98, 70], [54, 70]], fill: "#fde68a" }
      ],
      outer: [[24, 12], [54, 12], [54, 44], [98, 44], [98, 70], [24, 70]]
    },
    {
      id: "2rect_T_oct", count: 2, desc: "2 rectangles", sides: 8, ans: "Octagon",
      pieces: [
        { pts: [[16, 14], [104, 14], [104, 36], [16, 36]], fill: "#bbf7d0" },
        { pts: [[46, 36], [74, 36], [74, 70], [46, 70]], fill: "#fed7aa" }
      ],
      outer: [[16, 14], [104, 14], [104, 36], [74, 36], [74, 70], [46, 70], [46, 36], [16, 36]]
    },
    {
      id: "sq_tri_trap", count: 2, desc: "1 square and 1 right triangle", sides: 4, ans: "Quadrilateral",
      pieces: [
        { pts: [[20, 18], [68, 18], [68, 66], [20, 66]], fill: "#dbeafe" },
        { pts: [[68, 18], [102, 66], [68, 66]], fill: "#fde68a" }
      ],
      outer: [[20, 18], [68, 18], [102, 66], [20, 66]]
    },
    {
      id: "2sq_rect", count: 2, desc: "2 squares", sides: 4, ans: "Quadrilateral",
      pieces: [
        { pts: [[20, 20], [60, 20], [60, 60], [20, 60]], fill: "#e9d5ff" },
        { pts: [[60, 20], [100, 20], [100, 60], [60, 60]], fill: "#bbf7d0" }
      ],
      outer: [[20, 20], [100, 20], [100, 60], [20, 60]]
    },
    // 3 polygons
    {
      id: "rect_2tri_hex", count: 3, desc: "1 rectangle and 2 triangles", sides: 6, ans: "Hexagon",
      pieces: [
        { pts: [[36, 16], [84, 16], [84, 64], [36, 64]], fill: "#dbeafe" },
        { pts: [[14, 40], [36, 16], [36, 64]], fill: "#fde68a" },
        { pts: [[84, 16], [106, 40], [84, 64]], fill: "#bbf7d0" }
      ],
      outer: [[36, 16], [84, 16], [106, 40], [84, 64], [36, 64], [14, 40]]
    },
    {
      id: "3tri_trap", count: 3, desc: "3 triangles", sides: 4, ans: "Quadrilateral",
      pieces: [
        { pts: [[16, 64], [40, 18], [60, 64]], fill: "#dbeafe" },
        { pts: [[40, 18], [80, 18], [60, 64]], fill: "#fde68a" },
        { pts: [[80, 18], [104, 64], [60, 64]], fill: "#fecaca" }
      ],
      outer: [[40, 18], [80, 18], [104, 64], [16, 64]]
    },
    {
      id: "3sq_L_hex", count: 3, desc: "3 squares", sides: 6, ans: "Hexagon",
      pieces: [
        { pts: [[30, 12], [60, 12], [60, 42], [30, 42]], fill: "#dbeafe" },
        { pts: [[30, 42], [60, 42], [60, 72], [30, 72]], fill: "#bbf7d0" },
        { pts: [[60, 42], [90, 42], [90, 72], [60, 72]], fill: "#fde68a" }
      ],
      outer: [[30, 12], [60, 12], [60, 42], [90, 42], [90, 72], [30, 72]]
    },
    {
      id: "3rect_U_oct", count: 3, desc: "3 rectangles", sides: 8, ans: "Octagon",
      pieces: [
        { pts: [[20, 46], [100, 46], [100, 68], [20, 68]], fill: "#dbeafe" },
        { pts: [[20, 16], [42, 16], [42, 46], [20, 46]], fill: "#fde68a" },
        { pts: [[78, 16], [100, 16], [100, 46], [78, 46]], fill: "#bbf7d0" }
      ],
      outer: [[20, 16], [42, 16], [42, 46], [78, 46], [78, 16], [100, 16], [100, 68], [20, 68]]
    },
    {
      id: "3tri_pent", count: 3, desc: "3 triangles", sides: 5, ans: "Pentagon",
      pieces: [
        { pts: [[32, 68], [22, 32], [60, 12]], fill: "#dbeafe" },
        { pts: [[32, 68], [60, 12], [98, 32]], fill: "#fde68a" },
        { pts: [[32, 68], [98, 32], [88, 68]], fill: "#bbf7d0" }
      ],
      outer: [[60, 12], [98, 32], [88, 68], [32, 68], [22, 32]]
    },
    {
      id: "trap_2tri_rect", count: 3, desc: "1 trapezoid and 2 right triangles", sides: 4, ans: "Quadrilateral",
      pieces: [
        { pts: [[38, 16], [82, 16], [102, 66], [18, 66]], fill: "#dbeafe" },
        { pts: [[18, 16], [38, 16], [18, 66]], fill: "#fde68a" },
        { pts: [[82, 16], [102, 16], [102, 66]], fill: "#fecaca" }
      ],
      outer: [[18, 16], [102, 16], [102, 66], [18, 66]]
    },
    {
      id: "sq_2tri_vhex", count: 3, desc: "1 square and 2 triangles", sides: 6, ans: "Hexagon",
      pieces: [
        { pts: [[38, 24], [82, 24], [82, 56], [38, 56]], fill: "#e9d5ff" },
        { pts: [[60, 6], [82, 24], [38, 24]], fill: "#fde68a" },
        { pts: [[38, 56], [82, 56], [60, 74]], fill: "#bbf7d0" }
      ],
      outer: [[60, 6], [82, 24], [82, 56], [60, 74], [38, 56], [38, 24]]
    }
  ];

  function combinePolySvg(sc, flipX = false) {
    const w = 120, h = 80;
    const tx = x => flipX ? w - x : x;
    const pStr = pts => pts.map(p => `${tx(p[0]).toFixed(1)},${p[1].toFixed(1)}`).join(" ");
    const parts = [
      ...sc.pieces.map(pc => `<polygon points="${pStr(pc.pts)}" fill="${pc.fill}" stroke="#64748b" stroke-width="1" stroke-dasharray="3,2"/>`),
      `<polygon points="${pStr(sc.outer)}" fill="none" stroke="${INK}" stroke-width="2.1"/>`
    ];
    return `<span class="svgwrap"><svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg">${parts.join("")}</svg></span>`;
  }

  register({
    code: "3.MG.4.f",
    strand: "MG",
    title: "Combine Polygons",
    levels: ["Combine Two Polygons", "Combine Two or Three Polygons", "Write the Combined Polygon Name"],
    build(ctx) {
      const twoPool = COMBINE_CASES.filter(c => c.count === 2);
      const threePool = COMBINE_CASES.filter(c => c.count === 3);

      // Level 1: 4 two-polygon combinations (2x2)
      const l1 = ctx.gen(4, rng => {
        const sc = rng.pick(twoPool);
        const flip = rng.next() < 0.5;
        const dist = rng.shuffle(POLY_LABELS.filter(x => x !== sc.ans)).slice(0, 3);
        const sh = shuffleOpts(rng, sc.ans, dist);
        return { id: `f1:${sc.id}:${flip ? 1 : 0}`, sc, flip, sh };
      });
      l1.forEach((p, i) => ctx.rec(1, i + 1, `Combine ${p.sc.desc}`, `${p.sc.ans} (${p.sc.sides} sides)`, "2 pieces"));

      // Level 2: 4 combinations (3 with 3 pieces + 1 with 2 pieces)
      const l2 = ctx.gen(4, (rng, idx) => {
        const sc = rng.pick(idx < 3 ? threePool : twoPool);
        const flip = rng.next() < 0.5;
        const dist = rng.shuffle(POLY_LABELS.filter(x => x !== sc.ans)).slice(0, 3);
        const sh = shuffleOpts(rng, sc.ans, dist);
        return { id: `f2:${sc.id}:${flip ? 1 : 0}`, sc, flip, sh };
      });
      l2.forEach((p, i) => ctx.rec(2, i + 1, `Combine ${p.sc.desc}`, `${p.sc.ans} (${p.sc.sides} sides)`, `${p.sc.count} pieces`));

      // Level 3: 4 combinations -> write outer side count AND polygon name (with Word Bank)
      const l3 = ctx.gen(4, rng => {
        const sc = rng.pick(COMBINE_CASES);
        const flip = rng.next() < 0.5;
        return { id: `f3:${sc.id}:${flip ? 1 : 0}`, sc, flip, lower: sc.ans.toLowerCase() };
      });
      l3.forEach((p, i) => ctx.rec(3, i + 1, `Combine ${p.sc.desc} and name`, `${p.sc.sides} sides, ${p.lower}`, "Write name"));

      return {
        1: sheet(GRADE, ctx, 1, "Combine Two Polygons", "Join two 3- or 4-sided polygons into a new polygon",
          "Look at the bold outer border of each combined figure. Count its outer sides and circle the new polygon name.",
          key => grid(l1.map((p, i) => qcell(i + 1, `Combined <b>${p.sc.desc}</b>:`,
            `${combinePolySvg(p.sc, p.flip)}` +
            `<div class="qrow">Outer sides: ${inp(key, String(p.sc.sides), { size: 3 })}</div>` +
            `<div class="qrow">${choice(key, p.sh.opts, p.sh.idx)}</div>`, true)), 2),
          `Only count the straight sides along the <b>bold outer border</b> — do not count dashed lines inside!`),
        2: sheet(GRADE, ctx, 2, "Combine Up to Three Polygons", "Compose triangles and quadrilaterals into larger polygons",
          "Count the outer sides of the combined shape and choose the name of the resulting polygon.",
          key => grid(l2.map((p, i) => qcell(i + 1, `Combined <b>${p.sc.desc}</b>:`,
            `${combinePolySvg(p.sc, p.flip)}` +
            `<div class="qrow">Outer sides: ${inp(key, String(p.sc.sides), { size: 3 })}</div>` +
            `<div class="qrow">${choice(key, p.sh.opts, p.sh.idx)}</div>`, true)), 2),
          `Trace all the way around the outside edge and count every straight side.`),
        3: sheet(GRADE, ctx, 3, "Combine & Name the New Polygon", "Write the exact polygon name after combining pieces",
          "Count the outer sides and write the name of each new polygon. <b>Word Bank:</b> <i>triangle, quadrilateral, pentagon, hexagon, octagon</i>.",
          key => grid(l3.map((p, i) => qcell(i + 1, `Combined <b>${p.sc.desc}</b>:`,
            `${combinePolySvg(p.sc, p.flip)}` +
            `<div class="qrow">Outer sides: ${inp(key, String(p.sc.sides), { size: 3 })} &nbsp; New polygon: ${inp(key, p.lower, { size: 12 })}</div>`, true)), 2),
          `Combining 3- and 4-sided shapes can make a triangle, quadrilateral, pentagon, hexagon, or octagon!`)
      };
    }
  });

  // ================================================================ 3.MG.4.g
  // Subdivide a 3- or 4-sided polygon into up to 3 parts and name them
  const SUBDIV_CASES = [
    // 2 parts
    {
      id: "sq_diag", parts: 2, start: "square", summary: "2 triangles",
      pieceNames: ["triangle", "triangle"],
      pieces: [
        { pts: [[24, 14], [96, 14], [24, 68]], fill: "#dbeafe", lx: 44, ly: 36 },
        { pts: [[96, 14], [96, 68], [24, 68]], fill: "#fde68a", lx: 76, ly: 52 }
      ],
      cuts: [[96, 14, 24, 68]],
      outer: [[24, 14], [96, 14], [96, 68], [24, 68]]
    },
    {
      id: "rect_horiz", parts: 2, start: "rectangle", summary: "2 quadrilaterals",
      pieceNames: ["quadrilateral", "quadrilateral"],
      pieces: [
        { pts: [[16, 14], [104, 14], [104, 41], [16, 41]], fill: "#dbeafe", lx: 60, ly: 31 },
        { pts: [[16, 41], [104, 41], [104, 68], [16, 68]], fill: "#bbf7d0", lx: 60, ly: 58 }
      ],
      cuts: [[16, 41, 104, 41]],
      outer: [[16, 14], [104, 14], [104, 68], [16, 68]]
    },
    {
      id: "tri_vert", parts: 2, start: "triangle", summary: "2 triangles",
      pieceNames: ["triangle", "triangle"],
      pieces: [
        { pts: [[60, 12], [60, 70], [16, 70]], fill: "#dbeafe", lx: 46, ly: 54 },
        { pts: [[60, 12], [104, 70], [60, 70]], fill: "#fde68a", lx: 74, ly: 54 }
      ],
      cuts: [[60, 12, 60, 70]],
      outer: [[60, 12], [104, 70], [16, 70]]
    },
    {
      id: "tri_horiz", parts: 2, start: "triangle", summary: "1 triangle and 1 quadrilateral",
      pieceNames: ["triangle", "quadrilateral"],
      pieces: [
        { pts: [[60, 10], [82, 42], [38, 42]], fill: "#fde68a", lx: 60, ly: 34 },
        { pts: [[38, 42], [82, 42], [102, 70], [18, 70]], fill: "#dbeafe", lx: 60, ly: 60 }
      ],
      cuts: [[38, 42, 82, 42]],
      outer: [[60, 10], [102, 70], [18, 70]]
    },
    {
      id: "trap_cut1", parts: 2, start: "trapezoid", summary: "1 triangle and 1 quadrilateral",
      pieceNames: ["triangle", "quadrilateral"],
      pieces: [
        { pts: [[36, 16], [36, 68], [16, 68]], fill: "#fecaca", lx: 29, ly: 56 },
        { pts: [[36, 16], [84, 16], [104, 68], [36, 68]], fill: "#dbeafe", lx: 66, ly: 48 }
      ],
      cuts: [[36, 16, 36, 68]],
      outer: [[36, 16], [84, 16], [104, 68], [16, 68]]
    },
    {
      id: "para_diag", parts: 2, start: "parallelogram", summary: "2 triangles",
      pieceNames: ["triangle", "triangle"],
      pieces: [
        { pts: [[30, 16], [104, 16], [16, 66]], fill: "#e9d5ff", lx: 46, ly: 34 },
        { pts: [[104, 16], [90, 66], [16, 66]], fill: "#bbf7d0", lx: 74, ly: 52 }
      ],
      cuts: [[104, 16, 16, 66]],
      outer: [[30, 16], [104, 16], [90, 66], [16, 66]]
    },
    {
      id: "sq_corner", parts: 2, start: "square", summary: "1 triangle and 1 pentagon",
      pieceNames: ["triangle", "pentagon"],
      pieces: [
        { pts: [[64, 12], [96, 12], [96, 40]], fill: "#fecaca", lx: 85, ly: 24 },
        { pts: [[24, 12], [64, 12], [96, 40], [96, 68], [24, 68]], fill: "#dbeafe", lx: 52, ly: 48 }
      ],
      cuts: [[64, 12, 96, 40]],
      outer: [[24, 12], [96, 12], [96, 68], [24, 68]]
    },
    {
      id: "rect_corner", parts: 2, start: "rectangle", summary: "1 triangle and 1 pentagon",
      pieceNames: ["triangle", "pentagon"],
      pieces: [
        { pts: [[16, 14], [48, 14], [16, 44]], fill: "#fde68a", lx: 27, ly: 27 },
        { pts: [[48, 14], [104, 14], [104, 68], [16, 68], [16, 44]], fill: "#bbf7d0", lx: 66, ly: 48 }
      ],
      cuts: [[48, 14, 16, 44]],
      outer: [[16, 14], [104, 14], [104, 68], [16, 68]]
    },
    {
      id: "rhom_diag", parts: 2, start: "rhombus", summary: "2 triangles",
      pieceNames: ["triangle", "triangle"],
      pieces: [
        { pts: [[60, 10], [102, 40], [18, 40]], fill: "#dbeafe", lx: 60, ly: 32 },
        { pts: [[18, 40], [102, 40], [60, 70]], fill: "#fde68a", lx: 60, ly: 55 }
      ],
      cuts: [[18, 40, 102, 40]],
      outer: [[60, 10], [102, 40], [60, 70], [18, 40]]
    },
    // 3 parts
    {
      id: "rect_3tri", parts: 3, start: "rectangle", summary: "3 triangles",
      pieceNames: ["triangle", "triangle", "triangle"],
      pieces: [
        { pts: [[16, 14], [60, 14], [16, 68]], fill: "#dbeafe", lx: 30, ly: 34 },
        { pts: [[60, 14], [104, 68], [16, 68]], fill: "#fde68a", lx: 60, ly: 54 },
        { pts: [[60, 14], [104, 14], [104, 68]], fill: "#bbf7d0", lx: 90, ly: 34 }
      ],
      cuts: [[60, 14, 16, 68], [60, 14, 104, 68]],
      outer: [[16, 14], [104, 14], [104, 68], [16, 68]]
    },
    {
      id: "trap_2tri_1quad", parts: 3, start: "trapezoid", summary: "2 triangles and 1 quadrilateral",
      pieceNames: ["triangle", "quadrilateral", "triangle"],
      pieces: [
        { pts: [[38, 16], [38, 66], [14, 66]], fill: "#fde68a", lx: 30, ly: 55 },
        { pts: [[38, 16], [82, 16], [82, 66], [38, 66]], fill: "#dbeafe", lx: 60, ly: 45 },
        { pts: [[82, 16], [106, 66], [82, 66]], fill: "#fecaca", lx: 90, ly: 55 }
      ],
      cuts: [[38, 16, 38, 66], [82, 16, 82, 66]],
      outer: [[38, 16], [82, 16], [106, 66], [14, 66]]
    },
    {
      id: "rect_3quad", parts: 3, start: "rectangle", summary: "3 quadrilaterals",
      pieceNames: ["quadrilateral", "quadrilateral", "quadrilateral"],
      pieces: [
        { pts: [[16, 14], [45, 14], [45, 68], [16, 68]], fill: "#dbeafe", lx: 30, ly: 44 },
        { pts: [[45, 14], [75, 14], [75, 68], [45, 68]], fill: "#fde68a", lx: 60, ly: 44 },
        { pts: [[75, 14], [104, 14], [104, 68], [75, 68]], fill: "#bbf7d0", lx: 90, ly: 44 }
      ],
      cuts: [[45, 14, 45, 68], [75, 14, 75, 68]],
      outer: [[16, 14], [104, 14], [104, 68], [16, 68]]
    },
    {
      id: "sq_3quad_t", parts: 3, start: "square", summary: "3 quadrilaterals",
      pieceNames: ["quadrilateral", "quadrilateral", "quadrilateral"],
      pieces: [
        { pts: [[24, 12], [60, 12], [60, 40], [24, 40]], fill: "#dbeafe", lx: 42, ly: 29 },
        { pts: [[60, 12], [96, 12], [96, 40], [60, 40]], fill: "#fde68a", lx: 78, ly: 29 },
        { pts: [[24, 40], [96, 40], [96, 68], [24, 68]], fill: "#bbf7d0", lx: 60, ly: 57 }
      ],
      cuts: [[24, 40, 96, 40], [60, 12, 60, 40]],
      outer: [[24, 12], [96, 12], [96, 68], [24, 68]]
    },
    {
      id: "tri_3tri", parts: 3, start: "triangle", summary: "3 triangles",
      pieceNames: ["triangle", "triangle", "triangle"],
      pieces: [
        { pts: [[60, 10], [44, 70], [14, 70]], fill: "#dbeafe", lx: 38, ly: 58 },
        { pts: [[60, 10], [76, 70], [44, 70]], fill: "#fde68a", lx: 60, ly: 58 },
        { pts: [[60, 10], [106, 70], [76, 70]], fill: "#bbf7d0", lx: 82, ly: 58 }
      ],
      cuts: [[60, 10, 44, 70], [60, 10, 76, 70]],
      outer: [[60, 10], [106, 70], [14, 70]]
    },
    {
      id: "tri_1tri_2quad", parts: 3, start: "triangle", summary: "1 triangle and 2 quadrilaterals",
      pieceNames: ["triangle", "quadrilateral", "quadrilateral"],
      pieces: [
        { pts: [[60, 8], [76, 30], [44, 30]], fill: "#fecaca", lx: 60, ly: 25 },
        { pts: [[44, 30], [76, 30], [90, 50], [30, 50]], fill: "#fde68a", lx: 60, ly: 43 },
        { pts: [[30, 50], [90, 50], [104, 70], [16, 70]], fill: "#dbeafe", lx: 60, ly: 63 }
      ],
      cuts: [[44, 30, 76, 30], [30, 50, 90, 50]],
      outer: [[60, 8], [104, 70], [16, 70]]
    },
    {
      id: "rect_2tri_1quad", parts: 3, start: "rectangle", summary: "2 triangles and 1 quadrilateral",
      pieceNames: ["triangle", "quadrilateral", "triangle"],
      pieces: [
        { pts: [[16, 14], [46, 14], [16, 68]], fill: "#fde68a", lx: 27, ly: 32 },
        { pts: [[46, 14], [104, 14], [74, 68], [16, 68]], fill: "#dbeafe", lx: 60, ly: 44 },
        { pts: [[104, 14], [104, 68], [74, 68]], fill: "#bbf7d0", lx: 93, ly: 55 }
      ],
      cuts: [[46, 14, 16, 68], [104, 14, 74, 68]],
      outer: [[16, 14], [104, 14], [104, 68], [16, 68]]
    }
  ];

  function subdivPolySvg(sc, opts = {}) {
    const w = 120, h = 78;
    const flipX = !!opts.flipX;
    const showLabels = !!opts.labels;
    const tx = x => flipX ? w - x : x;
    const pStr = pts => pts.map(p => `${tx(p[0]).toFixed(1)},${p[1].toFixed(1)}`).join(" ");
    const parts = [
      ...sc.pieces.map(pc => `<polygon points="${pStr(pc.pts)}" fill="${pc.fill}" stroke="none"/>`),
      `<polygon points="${pStr(sc.outer)}" fill="none" stroke="${INK}" stroke-width="1.9"/>`,
      ...sc.cuts.map(([x1, y1, x2, y2]) => `<line x1="${tx(x1)}" y1="${y1}" x2="${tx(x2)}" y2="${y2}" stroke="#b3261e" stroke-width="1.8" stroke-dasharray="4,2.5"/>`)
    ];
    if (showLabels) {
      sc.pieces.forEach((pc, idx) => {
        parts.push(`<text x="${tx(pc.lx).toFixed(1)}" y="${pc.ly}" text-anchor="middle" font-size="10.5" font-weight="700" fill="${INK}">${"ABC"[idx]}</text>`);
      });
    }
    return `<span class="svgwrap"><svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" font-family="AH,Arial">${parts.join("")}</svg></span>`;
  }

  register({
    code: "3.MG.4.g",
    strand: "MG",
    title: "Subdivide Polygons",
    levels: ["Subdivide into 2 Parts", "Subdivide into 2 or 3 Parts", "Name Every Subdivided Piece"],
    build(ctx) {
      const twoPool = SUBDIV_CASES.filter(c => c.parts === 2);
      const threePool = SUBDIV_CASES.filter(c => c.parts === 3);
      const ALL_SUMMARIES_2 = ["2 triangles", "2 quadrilaterals", "1 triangle and 1 quadrilateral", "1 triangle and 1 pentagon", "2 pentagons"];
      const ALL_SUMMARIES_3 = ["3 triangles", "3 quadrilaterals", "2 triangles and 1 quadrilateral", "1 triangle and 2 quadrilaterals", "1 triangle and 1 pentagon", "2 triangles"];

      // Level 1: 4 two-part subdivisions (2x2)
      const l1 = ctx.gen(4, rng => {
        const sc = rng.pick(twoPool);
        const flip = rng.next() < 0.5;
        const dist = rng.shuffle(ALL_SUMMARIES_2.filter(x => x !== sc.summary)).slice(0, 2);
        const sh = shuffleOpts(rng, sc.summary, dist);
        return { id: `g1:${sc.id}:${flip ? 1 : 0}`, sc, flip, sh };
      });
      l1.forEach((p, i) => ctx.rec(1, i + 1, `Subdivide ${p.sc.start} (2 parts)`, p.sc.summary, "1 cut"));

      // Level 2: 4 subdivisions (3 with 3 parts + 1 with 2 parts)
      const l2 = ctx.gen(4, (rng, idx) => {
        const sc = rng.pick(idx < 3 ? threePool : twoPool);
        const flip = rng.next() < 0.5;
        const dist = rng.shuffle(ALL_SUMMARIES_3.filter(x => x !== sc.summary)).slice(0, 2);
        const sh = shuffleOpts(rng, sc.summary, dist);
        return { id: `g2:${sc.id}:${flip ? 1 : 0}`, sc, flip, sh };
      });
      l2.forEach((p, i) => ctx.rec(2, i + 1, `Subdivide ${p.sc.start} (${p.sc.parts} parts)`, `${p.sc.parts} parts: ${p.sc.summary}`, "Up to 3 parts"));

      // Level 3: 4 labeled subdivisions (2 with 2 parts + 2 with 3 parts) -> write name of piece A, B (and C)
      const l3 = ctx.gen(4, (rng, idx) => {
        const sc = rng.pick(idx < 2 ? twoPool : threePool);
        const flip = rng.next() < 0.5;
        return { id: `g3:${sc.id}:${flip ? 1 : 0}`, sc, flip };
      });
      l3.forEach((p, i) => ctx.rec(3, i + 1, `Name pieces of subdivided ${p.sc.start}`,
        p.sc.pieceNames.map((nm, k) => `${"ABC"[k]}=${nm}`).join(", "), "Label pieces"));

      return {
        1: sheet(GRADE, ctx, 1, "Subdivide Polygons into 2 Parts", "Cut 3- and 4-sided polygons along one line",
          "Each polygon is cut along the dashed red line. Circle the names of the 2 new polygons formed.",
          key => grid(l1.map((p, i) => qcell(i + 1, `This <b>${p.sc.start}</b> is subdivided into:`,
            `${subdivPolySvg(p.sc, { flipX: p.flip })}` +
            `<div class="qrow">${choice(key, p.sh.opts, p.sh.idx)}</div>`, true)), 2),
          `Count the sides of EACH smaller piece separately (including the dashed cut edge!).`),
        2: sheet(GRADE, ctx, 2, "Subdivide Polygons (Up to 3 Parts)", "Identify the resulting polygons after 1 or 2 cuts",
          "Count how many pieces are formed by the dashed cut lines, then choose the shapes made.",
          key => grid(l2.map((p, i) => qcell(i + 1, `This <b>${p.sc.start}</b> is cut along the dashed lines:`,
            `${subdivPolySvg(p.sc, { flipX: p.flip })}` +
            `<div class="qrow">Parts: ${inp(key, String(p.sc.parts), { size: 3 })}</div>` +
            `<div class="qrow">${choice(key, p.sh.opts, p.sh.idx)}</div>`, true)), 2),
          `Cutting one corner off a square makes <b>1 triangle</b> (3 sides) and <b>1 pentagon</b> (5 sides)!`),
        3: sheet(GRADE, ctx, 3, "Name Every Subdivided Piece", "Write the polygon name for each lettered region",
          "Write the polygon name for each lettered piece. <b>Word Bank:</b> <i>triangle, quadrilateral, pentagon</i>.",
          key => grid(l3.map((p, i) => qcell(i + 1, `Name each piece of the <b>${p.sc.start}</b>:`,
            `${subdivPolySvg(p.sc, { flipX: p.flip, labels: true })}` +
            `<div class="qrow" style="justify-content:center">${p.sc.pieceNames.map((nm, k) =>
              `<span><b>${"ABC"[k]}:</b> ${inp(key, nm, { size: 10 })}</span>`).join(" &nbsp; ")}</div>`, true)), 2),
          `Count all straight borders around each lettered region, including the red dashed cut line.`)
      };
    }
  });

  // ================================================================ 3.MG.4 (Parent)
  register({
    code: "3.MG.4",
    strand: "MG",
    title: "Identify, Classify, Compare, Combine & Subdivide Polygons",
    levels: ["Classify & Name Polygons", "Compare, Combine & Subdivide", "Polygon Mastery Review"],
    parent: ["3.MG.4.a", "3.MG.4.b", "3.MG.4.c", "3.MG.4.d", "3.MG.4.e", "3.MG.4.f", "3.MG.4.g"],
    build(ctx) {
      // Level 1: 6 cards (2x3): 2 poly/not-poly, 2 name poly, 1 real-world, 1 sides & vertices
      const l1pn = ctx.gen(2, (rng, idx) => {
        if (idx === 0) {
          const s = rng.pick(POLY_SIDES_LIST);
          return { id: `m4l1p:${s}`, kind: "pn", isPoly: true, svg: polyVariantSvg(s, 1, 20, { size: 60 }), label: POLY_NAMES[s] };
        }
        const np = rng.pick(NON_POLY_SPECS);
        return { id: `m4l1n:${np.kind}`, kind: "pn", isPoly: false, svg: nonPolySvg(np.kind, 60), label: np.kind };
      });
      const l1nm = ctx.gen(2, rng => {
        const s = rng.pick(POLY_SIDES_LIST);
        const name = POLY_NAMES[s][0].toUpperCase() + POLY_NAMES[s].slice(1);
        const sh = shuffleOpts(rng, name, rng.shuffle(POLY_LABELS.filter(x => x !== name)).slice(0, 2));
        return { id: `m4l1nm:${s}:${sh.idx}`, kind: "name", s, name, v: rng.int(0, 2), rot: rng.pick([0, 25, 45]), sh };
      });
      const l1rw = ctx.gen(1, rng => {
        const it = rng.pick(REAL_WORLD_POLYS);
        const sh = shuffleOpts(rng, it.name, rng.shuffle(POLY_LABELS.filter(x => x !== it.name)).slice(0, 2));
        return { id: `m4l1rw:${it.obj}`, kind: "rw", it, sh };
      })[0];
      const l1sv = ctx.gen(1, rng => {
        const s = rng.pick(POLY_SIDES_LIST);
        return { id: `m4l1sv:${s}`, kind: "sv", s, v: rng.int(0, 1) };
      })[0];
      const l1 = [l1pn[0], l1pn[1], l1nm[0], l1nm[1], l1rw, l1sv];
      l1.forEach((p, i) => {
        if (p.kind === "pn") ctx.rec(1, i + 1, `Polygon or not (${p.label})`, p.isPoly ? "Polygon" : "Not a polygon", "3.MG.4.b");
        else if (p.kind === "name") ctx.rec(1, i + 1, `Name ${p.s}-gon`, p.name, "3.MG.4.c");
        else if (p.kind === "rw") ctx.rec(1, i + 1, `Real-world: ${p.it.obj}`, p.it.name, "3.MG.4.d");
        else ctx.rec(1, i + 1, `Sides & vertices of ${POLY_NAMES[p.s]}`, `${p.s} sides, ${p.s} vertices`, "3.MG.4.e");
      });

      // Level 2: 4 cards (2x2): 1 rule T/F, 1 compare two polygons, 1 combine, 1 subdivide
      const l2tf = ctx.gen(1, rng => {
        const idx = rng.int(0, POLY_TF_ITEMS.length - 1);
        return { id: `m4l2tf:${idx}`, kind: "tf", ...POLY_TF_ITEMS[idx] };
      })[0];
      const l2cmp = ctx.gen(1, rng => {
        const s1 = rng.pick(POLY_SIDES_LIST);
        const s2 = rng.pick(POLY_SIDES_LIST.filter(x => x !== s1));
        return { id: `m4l2cmp:${s1}:${s2}`, kind: "cmp", s1, s2, sym: s1 > s2 ? ">" : "<", diff: Math.abs(s1 - s2) };
      })[0];
      const l2comb = ctx.gen(1, rng => {
        const sc = rng.pick(COMBINE_CASES);
        const sh = shuffleOpts(rng, sc.ans, rng.shuffle(POLY_LABELS.filter(x => x !== sc.ans)).slice(0, 2));
        return { id: `m4l2comb:${sc.id}`, kind: "comb", sc, sh };
      })[0];
      const l2sub = ctx.gen(1, rng => {
        const sc = rng.pick(SUBDIV_CASES);
        const pool = ["2 triangles", "2 quadrilaterals", "1 triangle and 1 quadrilateral", "1 triangle and 1 pentagon", "3 triangles", "3 quadrilaterals", "2 triangles and 1 quadrilateral", "1 triangle and 2 quadrilaterals"];
        const sh = shuffleOpts(rng, sc.summary, rng.shuffle(pool.filter(x => x !== sc.summary)).slice(0, 2));
        return { id: `m4l2sub:${sc.id}`, kind: "sub", sc, sh };
      })[0];
      ctx.rec(2, 1, l2tf.stmt, l2tf.ans, "3.MG.4.a");
      ctx.rec(2, 2, `Compare ${POLY_NAMES[l2cmp.s1]} vs ${POLY_NAMES[l2cmp.s2]}`, `${l2cmp.s1} ${l2cmp.sym} ${l2cmp.s2} (diff ${l2cmp.diff})`, "3.MG.4.e");
      ctx.rec(2, 3, `Combine ${l2comb.sc.desc}`, l2comb.sc.ans, "3.MG.4.f");
      ctx.rec(2, 4, `Subdivide ${l2sub.sc.start}`, l2sub.sc.summary, "3.MG.4.g");

      // Level 3: 5 mixed mastery items in vlist
      const l3a = ctx.gen(1, rng => {
        const it = rng.pick(POLY_DEF_QS);
        const correct = it.opts[it.ok];
        const sh = shuffleOpts(rng, correct, it.opts.filter((_, k) => k !== it.ok));
        return { id: `m4l3a:${it.q}`, kind: "def", q: it.q, ans: correct, sh };
      })[0];
      const l3b = ctx.gen(1, rng => {
        const nm = rng.pick(NAMES);
        const a = rng.pick(REAL_WORLD_POLYS);
        const b = rng.pick(REAL_WORLD_POLYS.filter(x => x.sides !== a.sides));
        return { id: `m4l3b:${a.obj}:${b.obj}:${nm}`, kind: "rwsum", nm, a, b, sum: a.sides + b.sides };
      })[0];
      const l3c = ctx.gen(1, rng => {
        const target = rng.pick(POLY_SIDES_LIST);
        const ref = rng.pick(POLY_SIDES_LIST.filter(x => x !== target));
        const diff = Math.abs(target - ref), dir = target > ref ? "more" : "fewer";
        const ans = POLY_NAMES[target];
        return { id: `m4l3c:${target}:${ref}`, kind: "riddle", ref: POLY_NAMES[ref], diff, dir, ans };
      })[0];
      const l3d = ctx.gen(1, rng => {
        const sc = rng.pick(COMBINE_CASES.filter(c => c.count === 3));
        return { id: `m4l3d:${sc.id}`, kind: "comb3", sc, ans: sc.ans.toLowerCase() };
      })[0];
      const l3e = ctx.gen(1, rng => {
        const sc = rng.pick(SUBDIV_CASES.filter(c => c.parts === 3));
        return { id: `m4l3e:${sc.id}`, kind: "sub3", sc };
      })[0];
      ctx.rec(3, 1, l3a.q.replace(/<[^>]+>/g, ""), l3a.ans, "3.MG.4.a");
      ctx.rec(3, 2, `Total sides: ${l3b.a.obj} + ${l3b.b.obj}`, `${l3b.sum} sides`, "3.MG.4.d");
      ctx.rec(3, 3, `Polygon with ${l3c.diff} ${l3c.dir} sides than ${l3c.ref}`, l3c.ans, "3.MG.4.e");
      ctx.rec(3, 4, `Combine ${l3d.sc.desc}`, l3d.ans, "3.MG.4.f");
      ctx.rec(3, 5, `Name pieces A, B, C of ${l3e.sc.start}`, l3e.sc.pieceNames.map((nm, k) => `${"ABC"[k]}=${nm}`).join(", "), "3.MG.4.g");

      return {
        1: sheet(GRADE, ctx, 1, "Polygon Classification & Names", "Identify polygons, real-world shapes, sides, and vertices",
          "Classify, name, and count sides/vertices for each figure.",
          key => grid(l1.map((p, i) => {
            if (p.kind === "pn") return qcell(i + 1, `Polygon or not?`, `${p.svg}<div class="qrow">${choice(key, ["Polygon", "Not a polygon"], p.isPoly ? 0 : 1)}</div>`, true);
            if (p.kind === "name") return qcell(i + 1, `Name this polygon:`, `${polyVariantSvg(p.s, p.v, p.rot, { size: 60 })}<div class="qrow">${choice(key, p.sh.opts, p.sh.idx)}</div>`, true);
            if (p.kind === "rw") return qcell(i + 1, `<b>${p.it.obj}</b> is a:`, `${shapeSvg(p.it.kind, { size: 56, fill: p.it.fill })}<div class="qrow">${choice(key, p.sh.opts, p.sh.idx)}</div>`, true);
            return qcell(i + 1, `Count sides and vertices:`, `${polyVariantSvg(p.s, p.v, 0, { size: 60 })}<div class="qrow">Sides: ${inp(key, String(p.s), { size: 3 })} &nbsp; Vertices: ${inp(key, String(p.s), { size: 3 })}</div>`, true);
          }), 2),
          `Polygons are closed flat shapes with 3+ straight non-crossing sides.`),
        2: sheet(GRADE, ctx, 2, "Compare, Combine & Subdivide Polygons", "Apply polygon attributes, composing, and decomposing",
          "Answer each polygon reasoning, combining, and subdividing problem.",
          key => grid([
            qcell(1, l2tf.stmt, `${l2tf.svg()}<div class="qrow">${choice(key, ["True", "False"], l2tf.ans === "True" ? 0 : 1)}</div>`, true),
            qcell(2, `Compare the number of sides:`,
              `<div class="qrow" style="justify-content:center;gap:8px">${polyVariantSvg(l2cmp.s1, 0, 0, { size: 54 })}${cmp(key, l2cmp.sym)}${polyVariantSvg(l2cmp.s2, 0, 0, { size: 54 })}</div>` +
              `<div class="qrow">Difference: ${inp(key, String(l2cmp.diff), { size: 3 })} sides</div>`, true),
            qcell(3, `Combine <b>${l2comb.sc.desc}</b>. What new polygon is formed?`,
              `${combinePolySvg(l2comb.sc, false)}<div class="qrow">${choice(key, l2comb.sh.opts, l2comb.sh.idx)}</div>`, true),
            qcell(4, `This <b>${l2sub.sc.start}</b> is subdivided into:`,
              `${subdivPolySvg(l2sub.sc)}<div class="qrow">${choice(key, l2sub.sh.opts, l2sub.sh.idx)}</div>`, true)
          ], 2),
          `When combining, count the outer border; when subdividing, count each piece's sides separately.`),
        3: sheet(GRADE, ctx, 3, "Polygon Mastery Review", "Definition, real-world shapes, riddles, combining, and subdividing",
          "Solve each polygon challenge. <b>Word Bank:</b> <i>triangle, quadrilateral, pentagon, hexagon, octagon</i>.",
          key => vlist([
            `<div class="qhead"><span class="qn">1)</span><span>${l3a.q}</span></div><div class="qrow">${choice(key, l3a.sh.opts, l3a.sh.idx)}</div>`,
            `<div class="qhead"><span class="qn">2)</span><span>${l3b.nm} spots a <b>${l3b.a.obj}</b> and a <b>${l3b.b.obj}</b>. How many straight sides do both shapes have altogether?</span></div><div class="qrow">Total: ${inp(key, `${l3b.sum} sides||${l3b.sum}`, { disp: String(l3b.sum), size: 4 })} sides</div>`,
            `<div class="qhead"><span class="qn">3)</span><span>I am a polygon with <b>${l3c.diff} ${l3c.dir}</b> sides than a <b>${l3c.ref}</b>. Write my name:</span></div><div class="qrow">Name: ${inp(key, l3c.ans, { size: 13 })}</div>`,
            `<div class="qrow" style="justify-content:space-between"><div><span class="qn">4)</span> Combine <b>${l3d.sc.desc}</b>. Name the new polygon: ${inp(key, l3d.ans, { size: 12 })}</div>${combinePolySvg(l3d.sc, false)}</div>`,
            `<div class="qrow" style="justify-content:space-between"><div><span class="qn">5)</span> Name pieces of the <b>${l3e.sc.start}</b>:<br>${l3e.sc.pieceNames.map((nm, k) => `<b>${"ABC"[k]}:</b> ${inp(key, nm, { size: 9 })}`).join(" &nbsp; ")}</div>${subdivPolySvg(l3e.sc, { labels: true })}</div>`
          ]),
          `Count sides carefully: Triangle (3), Quadrilateral (4), Pentagon (5), Hexagon (6), Octagon (8).`)
      };
    }
  });
})();
