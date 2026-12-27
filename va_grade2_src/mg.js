// Virginia 2023 Grade 2 Math SOL — Measurement & Geometry (2.MG.1 – 2.MG.4, 17 codes)
(() => {
  "use strict";

  // ---------------------------------------------------------------- Shared MG helpers & custom SVGs
  function fmtTime(h, m) {
    return `${h}:${String(m).padStart(2, "0")}`;
  }

  function timeWords(h, m, rng) {
    const nextH = (h % 12) + 1;
    const hw = wordNum(h);
    const nhw = wordNum(nextH);
    if (m === 0) return rng.pick([`${h} o'clock`, `${hw} o'clock`]);
    if (m === 15) return rng.pick([`quarter past ${h}`, `fifteen minutes after ${h}`, `15 minutes past ${h}`]);
    if (m === 30) return rng.pick([`half past ${h}`, `thirty minutes after ${h}`, `30 minutes past ${h}`]);
    if (m === 45) return rng.pick([`quarter to ${nextH}`, `forty-five minutes after ${h}`, `15 minutes before ${nextH}`]);
    if (m >= 50) {
      const rem = 60 - m;
      return rng.pick([`${wordNum(m)} minutes after ${h}`, `${rem} minutes before ${nextH}`, `${m} minutes past ${h}`]);
    }
    return rng.pick([`${wordNum(m)} minutes after ${h}`, `${m} minutes after ${h}`, `${m} minutes past ${h}`]);
  }

  function digitalClockHtml(h, m) {
    return `<span style="display:inline-block;padding:3px 10px;border:1.7px solid #111;border-radius:6px;background:#f8fafc;font-family:monospace;font-size:13.5pt;font-weight:700;letter-spacing:0.04em">${fmtTime(h, m)}</span>`;
  }

  // Dial scale SVG showing weight in pounds (lb)
  function scaleSvg({ weight, actual, max = 10, objLabel = "apples", w = 132, h = 92 }) {
    const val = actual !== undefined ? actual : weight;
    const cx = w / 2, cy = 58, r = 30;
    const parts = [
      // Top platform & object badge
      `<rect x="${cx - 38}" y="3" width="76" height="17" rx="6" fill="#fef3c7" stroke="#92400e" stroke-width="1.2"/>`,
      `<text x="${cx}" y="14.5" text-anchor="middle" font-size="9" font-weight="700" fill="#78350f">${objLabel}</text>`,
      `<line x1="${cx - 28}" y1="22" x2="${cx + 28}" y2="22" stroke="${INK}" stroke-width="2.2"/>`,
      `<rect x="${cx - 4}" y="22" width="8" height="6" fill="#94a3b8" stroke="${INK}" stroke-width="1"/>`,
      // Dial body
      `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="${INK}" stroke-width="1.6"/>`,
      `<circle cx="${cx}" cy="${cy}" r="${r - 2.5}" fill="none" stroke="#e2e8f0" stroke-width="1"/>`
    ];
    const angOf = v => (-225 + (270 * v) / max) * Math.PI / 180;
    const labelStep = max <= 10 ? 1 : 2;
    for (let i = 0; i <= max * 2; i++) {
      const v = i / 2;
      const a = angOf(v);
      const major = i % 2 === 0;
      const r0 = r - (major ? 6.5 : 3.5), r1 = r - 1.5;
      parts.push(`<line x1="${(cx + r0 * Math.cos(a)).toFixed(1)}" y1="${(cy + r0 * Math.sin(a)).toFixed(1)}" x2="${(cx + r1 * Math.cos(a)).toFixed(1)}" y2="${(cy + r1 * Math.sin(a)).toFixed(1)}" stroke="${INK}" stroke-width="${major ? 1.2 : 0.7}"/>`);
      if (major && (v % labelStep === 0)) {
        const tx = cx + (r - 12.5) * Math.cos(a);
        const ty = cy + (r - 12.5) * Math.sin(a) + 2.8;
        parts.push(`<text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" text-anchor="middle" font-size="7.5" font-weight="700" fill="${INK}">${v}</text>`);
      }
    }
    const pa = angOf(Math.max(0, Math.min(max, val)));
    parts.push(`<line x1="${cx}" y1="${cy}" x2="${(cx + (r - 10) * Math.cos(pa)).toFixed(1)}" y2="${(cy + (r - 10) * Math.sin(pa)).toFixed(1)}" stroke="${KEYC}" stroke-width="2.2" stroke-linecap="round"/>`);
    parts.push(`<circle cx="${cx}" cy="${cy}" r="2.8" fill="${INK}"/>`);
    parts.push(`<text x="${cx}" y="${cy + 16}" text-anchor="middle" font-size="8.5" font-weight="700" fill="#475569">lb</text>`);
    return `<span class="svgwrap"><svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" font-family="AH,Arial">${parts.join("")}</svg></span>`;
  }

  // Measuring cup SVG showing liquid volume in cups (c)
  function cupSvg({ cups, actual, max = 4, liquidLabel = "water", fill = "#93c5fd", w = 114, h = 84 }) {
    const val = Math.max(0, Math.min(max, actual !== undefined ? actual : cups));
    const xL = 22, xR = 76, yTop = 10, yBot = 68, yMax = 16;
    const plotH = yBot - yMax;
    const liqH = (val / max) * plotH;
    const yLiq = yBot - liqH;
    const parts = [
      // Handle
      `<path d="M${xR} 18 C94 18 94 54 ${xR} 54" fill="none" stroke="${INK}" stroke-width="2.2"/>`,
      // Liquid fill
      `<rect x="${xL + 1}" y="${yLiq.toFixed(1)}" width="${xR - xL - 2}" height="${liqH.toFixed(1)}" fill="${fill}" opacity="0.88"/>`,
      `<line x1="${xL + 1}" y1="${yLiq.toFixed(1)}" x2="${xR - 1}" y2="${yLiq.toFixed(1)}" stroke="#1d4ed8" stroke-width="1.2"/>`,
      // Cup outline with spout
      `<path d="M${xL - 5} ${yTop} L${xL} ${yTop + 6} L${xL} ${yBot} L${xR} ${yBot} L${xR} ${yTop} Z" fill="none" stroke="${INK}" stroke-width="1.6"/>`
    ];
    for (let i = 1; i <= max * 2; i++) {
      const v = i / 2;
      const y = yBot - (v / max) * plotH;
      const major = i % 2 === 0;
      parts.push(`<line x1="${xL}" y1="${y.toFixed(1)}" x2="${xL + (major ? 14 : 8)}" y2="${y.toFixed(1)}" stroke="${INK}" stroke-width="${major ? 1.2 : 0.7}"/>`);
      if (major) {
        parts.push(`<text x="${xL + 17}" y="${(y + 3).toFixed(1)}" font-size="8.5" font-weight="700" fill="${INK}">${v} c</text>`);
      }
    }
    parts.push(`<text x="${(xL + xR) / 2}" y="${h - 3}" text-anchor="middle" font-size="9" fill="#334155">${liquidLabel}</text>`);
    return `<span class="svgwrap"><svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" font-family="AH,Arial">${parts.join("")}</svg></span>`;
  }

  // Plane figure with optional dashed fold line (for 2.MG.3.a/b/c)
  function foldSvg(kind, foldMode = "none", opts = {}) {
    const sz = opts.size || 70, fill = opts.fill || "#eff6ff";
    const cx = sz / 2, cy = sz / 2, r = sz * 0.37;
    let body = "";
    if (kind === "circle") {
      body = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" stroke="${INK}" stroke-width="1.6"/>`;
    } else if (kind === "square") {
      body = `<rect x="${cx - r * 0.8}" y="${cy - r * 0.8}" width="${r * 1.6}" height="${r * 1.6}" fill="${fill}" stroke="${INK}" stroke-width="1.6"/>`;
    } else if (kind === "rectangle") {
      body = `<rect x="${cx - r * 1.05}" y="${cy - r * 0.6}" width="${r * 2.1}" height="${r * 1.2}" fill="${fill}" stroke="${INK}" stroke-width="1.6"/>`;
    } else if (kind === "triangle") {
      body = `<polygon points="${cx},${cy - r * 0.92} ${cx + r * 0.92},${cy + r * 0.75} ${cx - r * 0.92},${cy + r * 0.75}" fill="${fill}" stroke="${INK}" stroke-width="1.6"/>`;
    } else if (kind === "trapezoid") {
      body = `<polygon points="${cx - r * 0.55},${cy - r * 0.62} ${cx + r * 0.55},${cy - r * 0.62} ${cx + r},${cy + r * 0.62} ${cx - r},${cy + r * 0.62}" fill="${fill}" stroke="${INK}" stroke-width="1.6"/>`;
    } else if (kind === "rhombus") {
      body = `<polygon points="${cx},${cy - r * 0.88} ${cx + r * 0.72},${cy} ${cx},${cy + r * 0.88} ${cx - r * 0.72},${cy}" fill="${fill}" stroke="${INK}" stroke-width="1.6"/>`;
    } else if (kind === "heart") {
      body = `<path d="M${cx} ${cy + r * 0.85} C${cx - r * 1.25} ${cy + r * 0.15} ${cx - r * 0.95} ${cy - r * 0.95} ${cx} ${cy - r * 0.25} C${cx + r * 0.95} ${cy - r * 0.95} ${cx + r * 1.25} ${cy + r * 0.15} ${cx} ${cy + r * 0.85} Z" fill="${fill}" stroke="${INK}" stroke-width="1.6"/>`;
    } else if (kind === "arrow") {
      body = `<polygon points="${cx - r},${cy - r * 0.35} ${cx + r * 0.1},${cy - r * 0.35} ${cx + r * 0.1},${cy - r * 0.75} ${cx + r},${cy} ${cx + r * 0.1},${cy + r * 0.75} ${cx + r * 0.1},${cy + r * 0.35} ${cx - r},${cy + r * 0.35}" fill="${fill}" stroke="${INK}" stroke-width="1.6"/>`;
    } else if (kind === "parallelogram") {
      body = `<polygon points="${cx - r * 0.55},${cy - r * 0.6} ${cx + r * 1.05},${cy - r * 0.6} ${cx + r * 0.55},${cy + r * 0.6} ${cx - r * 1.05},${cy + r * 0.6}" fill="${fill}" stroke="${INK}" stroke-width="1.6"/>`;
    } else if (kind === "Lshape") {
      body = `<polygon points="${cx - r * 0.85},${cy - r * 0.85} ${cx - r * 0.15},${cy - r * 0.85} ${cx - r * 0.15},${cy + r * 0.2} ${cx + r * 0.85},${cy + r * 0.2} ${cx + r * 0.85},${cy + r * 0.85} ${cx - r * 0.85},${cy + r * 0.85}" fill="${fill}" stroke="${INK}" stroke-width="1.6"/>`;
    } else if (kind === "scalene") {
      body = `<polygon points="${cx - r * 0.85},${cy + r * 0.72} ${cx - r * 0.25},${cy - r * 0.85} ${cx + r * 0.95},${cy + r * 0.55}" fill="${fill}" stroke="${INK}" stroke-width="1.6"/>`;
    } else if (kind === "flag") {
      body = `<polygon points="${cx - r * 0.75},${cy - r * 0.85} ${cx + r * 0.85},${cy - r * 0.85} ${cx + r * 0.45},${cy - r * 0.1} ${cx - r * 0.45},${cy - r * 0.1} ${cx - r * 0.45},${cy + r * 0.85} ${cx - r * 0.75},${cy + r * 0.85}" fill="${fill}" stroke="${INK}" stroke-width="1.6"/>`;
    } else if (kind === "star4") {
      body = `<polygon points="${cx},${cy - r} ${cx + r * 0.3},${cy - r * 0.3} ${cx + r},${cy} ${cx + r * 0.3},${cy + r * 0.3} ${cx},${cy + r} ${cx - r * 0.3},${cy + r * 0.3} ${cx - r},${cy} ${cx - r * 0.3},${cy - r * 0.3}" fill="${fill}" stroke="${INK}" stroke-width="1.6"/>`;
    } else if (kind === "house") {
      body = `<polygon points="${cx},${cy - r * 0.95} ${cx + r * 0.85},${cy - r * 0.15} ${cx + r * 0.85},${cy + r * 0.85} ${cx - r * 0.85},${cy + r * 0.85} ${cx - r * 0.85},${cy - r * 0.15}" fill="${fill}" stroke="${INK}" stroke-width="1.6"/>`;
    } else {
      body = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" stroke="${INK}" stroke-width="1.6"/>`;
    }

    let line = "";
    const col = opts.lineCol || KEYC;
    if (foldMode === "vert") line = `<line x1="${cx}" y1="3" x2="${cx}" y2="${sz - 3}" stroke="${col}" stroke-width="2" stroke-dasharray="4,2.5"/>`;
    else if (foldMode === "horiz") line = `<line x1="3" y1="${cy}" x2="${sz - 3}" y2="${cy}" stroke="${col}" stroke-width="2" stroke-dasharray="4,2.5"/>`;
    else if (foldMode === "diag1") line = `<line x1="6" y1="6" x2="${sz - 6}" y2="${sz - 6}" stroke="${col}" stroke-width="2" stroke-dasharray="4,2.5"/>`;
    else if (foldMode === "diagRect") line = `<line x1="${(cx - r * 1.05).toFixed(1)}" y1="${(cy - r * 0.6).toFixed(1)}" x2="${(cx + r * 1.05).toFixed(1)}" y2="${(cy + r * 0.6).toFixed(1)}" stroke="${col}" stroke-width="2" stroke-dasharray="4,2.5"/>`;
    else if (foldMode === "offVert") line = `<line x1="${(cx - r * 0.45).toFixed(1)}" y1="3" x2="${(cx - r * 0.45).toFixed(1)}" y2="${sz - 3}" stroke="${col}" stroke-width="2" stroke-dasharray="4,2.5"/>`;
    else if (foldMode === "offHoriz") line = `<line x1="3" y1="${(cy - r * 0.45).toFixed(1)}" x2="${sz - 3}" y2="${(cy - r * 0.45).toFixed(1)}" stroke="${col}" stroke-width="2" stroke-dasharray="4,2.5"/>`;

    return `<span class="svgwrap"><svg width="${sz}" height="${sz}" viewBox="0 0 ${sz} ${sz}" xmlns="http://www.w3.org/2000/svg">${body}${line}</svg></span>`;
  }

  // Interactive mirror-grid SVG for creating symmetric figures (2.MG.3.b / 2.MG.3)
  function symGridSvg(rows, halfCols, leftSet, key, opts = {}) {
    const cs = opts.cs || 17;
    const cols = halfCols * 2;
    const W = cols * cs + 8, H = rows * cs + 8;
    const parts = [];
    const ansIdxs = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < halfCols; c++) {
        const on = leftSet.has(r * halfCols + c);
        parts.push(`<rect x="${4 + c * cs}" y="${4 + r * cs}" width="${cs}" height="${cs}" fill="${on ? "#93c5fd" : "#fff"}" stroke="#64748b" stroke-width="0.9"/>`);
      }
      for (let rc = 0; rc < halfCols; rc++) {
        const mirrorLeftC = halfCols - 1 - rc;
        const shouldShade = leftSet.has(r * halfCols + mirrorLeftC);
        const idx = r * halfCols + rc;
        if (shouldShade) ansIdxs.push(idx);
        const x = 4 + (halfCols + rc) * cs, y = 4 + r * cs;
        if (key) {
          parts.push(`<rect x="${x}" y="${y}" width="${cs}" height="${cs}" fill="${shouldShade ? "#fca5a5" : "#fff"}" stroke="#64748b" stroke-width="0.9"/>`);
        } else {
          parts.push(`<rect class="fi-part" data-idx="${idx}" data-base-fill="#fff" x="${x}" y="${y}" width="${cs}" height="${cs}" fill="#fff" stroke="#64748b" stroke-width="0.9" style="cursor:pointer"/>`);
        }
      }
    }
    ansIdxs.sort((a, b) => a - b);
    const midX = 4 + halfCols * cs;
    parts.push(`<rect x="4" y="4" width="${cols * cs}" height="${rows * cs}" fill="none" stroke="${INK}" stroke-width="1.3" pointer-events="none"/>`);
    parts.push(`<line x1="${midX}" y1="1" x2="${midX}" y2="${H - 1}" stroke="${KEYC}" stroke-width="2.2" stroke-dasharray="4,2.5" pointer-events="none"/>`);
    const attrs = key ? "" : ` data-fi-svg="shade" data-ans-idxs="${escAttr(JSON.stringify(ansIdxs))}" data-fill="#93c5fd" class="fi-svg-interactive"`;
    return `<span class="svgwrap"><svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg"${attrs}>${parts.join("")}</svg></span>`;
  }

  // 2D Nets SVG for cubes, rectangular prisms, and invalid decoy nets (2.MG.4.b)
  function netSvg(kind, variant = 0, fill = "#dbeafe") {
    const parts = [];
    let W = 92, H = 68;
    if (kind === "cube") {
      const s = 16;
      const layouts = [
        [[1, 0], [0, 1], [1, 1], [2, 1], [3, 1], [1, 2]],
        [[0, 0], [0, 1], [1, 1], [2, 1], [3, 1], [2, 2]],
        [[0, 0], [0, 1], [1, 1], [2, 1], [3, 1], [3, 2]],
        [[0, 0], [1, 0], [1, 1], [2, 1], [3, 1], [2, 2]]
      ];
      const cells = layouts[variant % layouts.length];
      const ox = 14, oy = 10;
      for (const [cx, cy] of cells) {
        parts.push(`<rect x="${ox + cx * s}" y="${oy + cy * s}" width="${s}" height="${s}" fill="${fill}" stroke="${INK}" stroke-width="1.3"/>`);
      }
    } else if (kind === "prism") {
      // Geometrically exact rectangular prism nets (6 faces)
      if (variant % 3 === 0) {
        // Vertical tube of 4 long faces (28x12) with 12x12 end flaps
        const ox = 20, oy = 10, lw = 28, sh = 12;
        for (let i = 0; i < 4; i++) {
          parts.push(`<rect x="${ox + sh}" y="${oy + i * sh}" width="${lw}" height="${sh}" fill="${fill}" stroke="${INK}" stroke-width="1.3"/>`);
        }
        parts.push(`<rect x="${ox}" y="${oy + sh}" width="${sh}" height="${sh}" fill="#bfdbfe" stroke="${INK}" stroke-width="1.3"/>`);
        parts.push(`<rect x="${ox + sh + lw}" y="${oy + sh}" width="${sh}" height="${sh}" fill="#bfdbfe" stroke="${INK}" stroke-width="1.3"/>`);
      } else if (variant % 3 === 1) {
        // Non-square rectangular prism: cross-section 14x9, length 28
        const ox = 20, oy = 11, lw = 28, a = 14, b = 9;
        const ys = [oy, oy + a, oy + a + b, oy + 2 * a + b];
        const hs = [a, b, a, b];
        for (let i = 0; i < 4; i++) {
          parts.push(`<rect x="${ox + b}" y="${ys[i]}" width="${lw}" height="${hs[i]}" fill="${fill}" stroke="${INK}" stroke-width="1.3"/>`);
        }
        parts.push(`<rect x="${ox}" y="${ys[0]}" width="${b}" height="${a}" fill="#bfdbfe" stroke="${INK}" stroke-width="1.3"/>`);
        parts.push(`<rect x="${ox + b + lw}" y="${ys[2]}" width="${b}" height="${a}" fill="#bfdbfe" stroke="${INK}" stroke-width="1.3"/>`);
      } else {
        // Horizontal strip of 4 vertical faces (13x26) with 13x13 top/bottom flaps
        const ox = 18, oy = 6, sw = 13, lh = 26;
        for (let i = 0; i < 4; i++) {
          parts.push(`<rect x="${ox + i * sw}" y="${oy + sw}" width="${sw}" height="${lh}" fill="${fill}" stroke="${INK}" stroke-width="1.3"/>`);
        }
        parts.push(`<rect x="${ox + sw}" y="${oy}" width="${sw}" height="${sw}" fill="#bfdbfe" stroke="${INK}" stroke-width="1.3"/>`);
        parts.push(`<rect x="${ox + 2 * sw}" y="${oy + sw + lh}" width="${sw}" height="${sw}" fill="#bfdbfe" stroke="${INK}" stroke-width="1.3"/>`);
      }
    } else if (kind === "bad5") {
      // Only 5 squares — missing a face!
      const s = 16, ox = 18, oy = 10;
      const cells = [[1, 0], [0, 1], [1, 1], [2, 1], [1, 2]];
      for (const [cx, cy] of cells) {
        parts.push(`<rect x="${ox + cx * s}" y="${oy + cy * s}" width="${s}" height="${s}" fill="#fee2e2" stroke="${INK}" stroke-width="1.3"/>`);
      }
    } else {
      // badOverlap: both flaps on same side
      const s = 16, ox = 14, oy = 16;
      const cells = [[0, 0], [2, 0], [0, 1], [1, 1], [2, 1], [3, 1]];
      for (const [cx, cy] of cells) {
        parts.push(`<rect x="${ox + cx * s}" y="${oy + cy * s}" width="${s}" height="${s}" fill="#fee2e2" stroke="${INK}" stroke-width="1.3"/>`);
      }
    }
    return `<span class="svgwrap"><svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">${parts.join("")}</svg></span>`;
  }

  // ============================================================================
  // SHARED POOLS FOR 2.MG.1 (Measurement tools, inches, pounds, cups)
  // ============================================================================
  const TOOL_TASKS = [
    { task: "the length of a crayon", tool: "Ruler", unit: "inches", attr: "length" },
    { task: "how long a pencil is", tool: "Ruler", unit: "inches", attr: "length" },
    { task: "the width of a notebook", tool: "Ruler", unit: "inches", attr: "length" },
    { task: "how long a piece of ribbon is", tool: "Ruler", unit: "inches", attr: "length" },
    { task: "the height of a juice box", tool: "Ruler", unit: "inches", attr: "length" },
    { task: "the length of a paintbrush", tool: "Ruler", unit: "inches", attr: "length" },
    { task: "the length of a shoelace", tool: "Ruler", unit: "inches", attr: "length" },
    { task: "how wide a picture frame is", tool: "Ruler", unit: "inches", attr: "length" },
    { task: "the length of a bookmark", tool: "Ruler", unit: "inches", attr: "length" },
    { task: "the length of a toy train car", tool: "Ruler", unit: "inches", attr: "length" },
    { task: "how heavy a bag of apples is", tool: "Scale", unit: "pounds", attr: "weight" },
    { task: "the weight of a pumpkin", tool: "Scale", unit: "pounds", attr: "weight" },
    { task: "how heavy a backpack is", tool: "Scale", unit: "pounds", attr: "weight" },
    { task: "the weight of a watermelon", tool: "Scale", unit: "pounds", attr: "weight" },
    { task: "how much a puppy weighs", tool: "Scale", unit: "pounds", attr: "weight" },
    { task: "the weight of a bag of flour", tool: "Scale", unit: "pounds", attr: "weight" },
    { task: "how heavy a bowling ball is", tool: "Scale", unit: "pounds", attr: "weight" },
    { task: "the weight of a stack of books", tool: "Scale", unit: "pounds", attr: "weight" },
    { task: "how much a bag of oranges weighs", tool: "Scale", unit: "pounds", attr: "weight" },
    { task: "the weight of a cat", tool: "Scale", unit: "pounds", attr: "weight" },
    { task: "how much milk is needed for pancakes", tool: "Measuring Cup", unit: "cups", attr: "liquid volume" },
    { task: "the amount of water in a pitcher", tool: "Measuring Cup", unit: "cups", attr: "liquid volume" },
    { task: "how much orange juice fills a bowl", tool: "Measuring Cup", unit: "cups", attr: "liquid volume" },
    { task: "the amount of broth for a soup recipe", tool: "Measuring Cup", unit: "cups", attr: "liquid volume" },
    { task: "how much lemonade is in a small jug", tool: "Measuring Cup", unit: "cups", attr: "liquid volume" },
    { task: "the amount of water to water a houseplant", tool: "Measuring Cup", unit: "cups", attr: "liquid volume" },
    { task: "how much apple cider is in a mug", tool: "Measuring Cup", unit: "cups", attr: "liquid volume" },
    { task: "the amount of milk for oatmeal", tool: "Measuring Cup", unit: "cups", attr: "liquid volume" },
    { task: "how much oil is needed for muffin batter", tool: "Measuring Cup", unit: "cups", attr: "liquid volume" },
    { task: "the amount of punch in a pitcher", tool: "Measuring Cup", unit: "cups", attr: "liquid volume" }
  ];
  const TOOLS_LIST = ["Ruler", "Scale", "Measuring Cup"];
  const RULER_OBJS = ["crayon", "pencil", "ribbon", "brush", "marker", "straw", "spoon", "twig", "chalk", "eraser", "key", "clip"];
  const SCALE_OBJS = ["apples", "pumpkin", "melon", "oranges", "potatoes", "flour", "books", "puppy", "cat", "backpack", "squash", "pears"];
  const CUP_LIQS = [
    { name: "water", col: "#93c5fd" },
    { name: "orange juice", col: "#fdba74" },
    { name: "milk", col: "#e2e8f0" },
    { name: "lemonade", col: "#fde047" },
    { name: "apple juice", col: "#fcd34d" },
    { name: "grape juice", col: "#d8b4fe" },
    { name: "punch", col: "#fda4af" },
    { name: "broth", col: "#fed7aa" }
  ];
  const EST_ITEMS = [
    { q: "About how long is a new crayon?", opts: ["3 inches", "30 inches", "3 cups"], ans: 0 },
    { q: "About how long is a new pencil?", opts: ["1 inch", "7 inches", "40 inches"], ans: 1 },
    { q: "About how long is a glue stick?", opts: ["4 inches", "4 pounds", "40 inches"], ans: 0 },
    { q: "About how long is a paperback book?", opts: ["8 inches", "80 inches", "8 cups"], ans: 0 },
    { q: "About how much does a bowling ball weigh?", opts: ["1 pound", "10 pounds", "10 inches"], ans: 1 },
    { q: "About how much does a small bag of apples weigh?", opts: ["5 pounds", "50 pounds", "5 inches"], ans: 0 },
    { q: "About how much does a medium pumpkin weigh?", opts: ["8 pounds", "80 pounds", "8 cups"], ans: 0 },
    { q: "About how much does a loaf of bread weigh?", opts: ["1 pound", "25 pounds", "1 cup"], ans: 0 },
    { q: "About how much milk fills one small drinking glass?", opts: ["1 cup", "15 cups", "1 pound"], ans: 0 },
    { q: "About how much soup fills a small bowl?", opts: ["2 cups", "30 cups", "2 inches"], ans: 0 },
    { q: "About how much juice is in a small pitcher?", opts: ["4 cups", "40 cups", "4 inches"], ans: 0 },
    { q: "About how long is a toothbrush?", opts: ["7 inches", "70 inches", "7 pounds"], ans: 0 },
    { q: "About how much does a house cat weigh?", opts: ["10 pounds", "100 pounds", "10 cups"], ans: 0 },
    { q: "About how much water fills a small watering can?", opts: ["6 cups", "60 cups", "6 inches"], ans: 0 }
  ];

  // ---------------------------------------------------------------- 2.MG.1.a
  register({
    code: "2.MG.1.a",
    strand: "MG",
    title: "Measurement Tools",
    levels: ["Choose the Right Tool", "Match Tasks, Tools, and Units", "Tool & Unit Reasoning"],
    build(ctx) {
      // L1: 6 problems choosing Ruler / Scale / Measuring Cup
      const l1 = ctx.gen(6, (rng, idx) => {
        const wantTool = TOOLS_LIST[idx % 3];
        const pool = TOOL_TASKS.filter(t => t.tool === wantTool);
        const item = rng.pick(pool);
        const name = rng.pick(NAMES);
        const ansIdx = TOOLS_LIST.indexOf(item.tool);
        return { id: `1a_l1_${item.task}_${name}`, name, item, ansIdx };
      });
      l1.forEach((p, i) => ctx.rec(1, i + 1, `${p.name} wants to measure ${p.item.task}. Which tool?`, p.item.tool, `Measures ${p.item.attr}`));

      // L2: 4-pair match + 2 unit-tool choices
      const l2Match = ctx.gen(4, (rng, idx) => {
        const wantTool = TOOLS_LIST[idx % 3];
        const pool = TOOL_TASKS.filter(t => t.tool === wantTool);
        const item = rng.pick(pool);
        return { id: `1a_l2m_${item.task}`, item };
      });
      // Build 3 unique tools + 1 extra distinct attribute pair for 4-pair match
      const l2Pairs = [
        { left: `Measure ${l2Match[0].item.task}`, right: `Ruler — inches`, tool: "Ruler" },
        { left: `Measure ${l2Match[1].item.task}`, right: `Scale — pounds`, tool: "Scale" },
        { left: `Measure ${l2Match[2].item.task}`, right: `Measuring Cup — cups`, tool: "Measuring Cup" },
        {
          left: `Find the ${l2Match[3].item.attr} of ${l2Match[3].item.task.replace(/^(the |how |the length of |the width of |the height of |the weight of |the amount of |how long |how wide |how heavy |how much )/, "")}`,
          right: `${l2Match[3].item.tool} — ${l2Match[3].item.unit}`,
          tool: l2Match[3].item.tool
        }
      ];
      // Make sure all 4 right-side labels are unique by differentiating the 4th
      const rightUnique = [
        "Length → Ruler (inches)",
        "Weight → Scale (pounds)",
        "Liquid volume → Measuring Cup (cups)",
        l2Match[3].item.tool === "Ruler" ? "Short length → Ruler (in)" : l2Match[3].item.tool === "Scale" ? "Heavy weight → Scale (lb)" : "Recipe liquid → Measuring Cup (c)"
      ];
      const permOrder = ctx.rng.shuffle([0, 1, 2, 3]);
      const rightShuf = permOrder.map(i => rightUnique[i]);
      const perm = [0, 1, 2, 3].map(i => permOrder.indexOf(i));
      l2Pairs.forEach((p, i) => ctx.rec(2, i + 1, p.left, rightUnique[i], "Match task to tool & unit"));

      const l2Extra = ctx.gen(2, rng => {
        const item = rng.pick(TOOL_TASKS);
        const name = rng.pick(NAMES);
        const opts = ["Ruler (inches)", "Scale (pounds)", "Measuring Cup (cups)"];
        const ansIdx = item.tool === "Ruler" ? 0 : item.tool === "Scale" ? 1 : 2;
        return { id: `1a_l2e_${item.task}_${name}`, name, item, opts, ansIdx };
      });
      l2Extra.forEach((p, i) => ctx.rec(2, 5 + i, `${p.name} needs to measure ${p.item.task}. Best tool and unit?`, p.opts[p.ansIdx], ""));

      // L3: 5 tool & unit error-analysis / reasoning items
      const l3 = ctx.gen(5, (rng, idx) => {
        const name = rng.pick(NAMES);
        const item = rng.pick(TOOL_TASKS);
        const wrongTool = rng.pick(TOOLS_LIST.filter(t => t !== item.tool));
        if (idx % 2 === 0) {
          const opts = ["Ruler", "Scale", "Measuring Cup"];
          return {
            id: `1a_l3_err_${item.task}_${wrongTool}_${name}`,
            type: "err",
            q: `${name} used a <b>${wrongTool.toLowerCase()}</b> to measure ${item.task}. Which tool should ${name} use instead?`,
            opts,
            ansIdx: opts.indexOf(item.tool),
            ansText: item.tool,
            note: `Use a ${item.tool.toLowerCase()} for ${item.attr}.`
          };
        } else {
          const unitOpts = ["inches", "pounds", "cups"];
          return {
            id: `1a_l3_unit_${item.task}_${name}`,
            type: "unit",
            q: `${name} picked a <b>${item.tool.toLowerCase()}</b> to measure ${item.task}. Which U.S. Customary unit will ${name} read?`,
            opts: unitOpts,
            ansIdx: unitOpts.indexOf(item.unit),
            ansText: item.unit,
            note: `${item.tool} measures in ${item.unit}.`
          };
        }
      });
      l3.forEach((p, i) => ctx.rec(3, i + 1, p.q.replace(/<[^>]+>/g, ""), p.ansText, p.note));

      return {
        1: sheet(GRADE, ctx, 1, "Measurement Tools", "Choose Ruler, Scale, or Measuring Cup",
          "Read each task. Click the best measurement tool to use.",
          key => grid(l1.map((p, i) => qcell(i + 1, `${p.name} wants to measure ${p.item.task}.`,
            `<div class="small">Which tool should ${p.name} use?</div>${choice(key, TOOLS_LIST, p.ansIdx)}`)), 2),
          `Length → <b>Ruler</b> (inches) · Weight → <b>Scale</b> (pounds) · Liquid volume → <b>Measuring Cup</b> (cups)`),
        2: sheet(GRADE, ctx, 2, "Match Tasks, Tools, and Units", "Connect Attributes to Tools",
          "Connect each task (1–4) to its matching tool and unit, then answer questions 5–6.",
          key => `${match(key, l2Pairs.map(p => p.left), rightShuf, perm)}` +
            `<div class="part">Part B <span class="pd">Choose the best tool and unit</span></div>` +
            grid(l2Extra.map((p, i) => qcell(5 + i, `${p.name} wants to measure ${p.item.task}.`, choice(key, p.opts, p.ansIdx))), 2),
          `Ruler measures <b>inches</b> · Scale measures <b>pounds</b> · Measuring Cup measures <b>cups</b>`),
        3: sheet(GRADE, ctx, 3, "Measurement Tool Reasoning", "Fix Tool Mistakes & Match Units",
          "Read each problem carefully and select the best tool or U.S. Customary unit.",
          key => vlist(l3.map((p, i) => `<div><span class="qn">${i + 1})</span> ${p.q}</div>${choice(key, p.opts, p.ansIdx)}`)),
          `Match the attribute: <b>length</b> → ruler (in), <b>weight</b> → scale (lb), <b>liquid volume</b> → measuring cup (c)`)
      };
    }
  });

  // ---------------------------------------------------------------- 2.MG.1.b
  register({
    code: "2.MG.1.b",
    strand: "MG",
    title: "Measure: Inches, Pounds, and Cups",
    levels: ["Measure Whole Units", "Measure to the Nearest Unit", "Estimate & Solve Measurement Problems"],
    build(ctx) {
      // L1: 2 rulers (whole inches), 2 scales (whole lb), 2 measuring cups (whole cups)
      const l1Rulers = ctx.gen(2, rng => {
        const max = rng.pick([6, 8]);
        const len = rng.int(1, max - 1);
        const obj = rng.pick(RULER_OBJS);
        return { id: `1b_l1_r_${obj}_${len}_${max}`, kind: "ruler", len, max, obj };
      });
      const l1Scales = ctx.gen(2, rng => {
        const max = rng.pick([8, 10]);
        const wt = rng.int(1, max - 1);
        const obj = rng.pick(SCALE_OBJS);
        return { id: `1b_l1_s_${obj}_${wt}_${max}`, kind: "scale", wt, max, obj };
      });
      const l1Cups = ctx.gen(2, rng => {
        const max = rng.pick([4, 6]);
        const cups = rng.int(1, max);
        const liq = rng.pick(CUP_LIQS);
        return { id: `1b_l1_c_${liq.name}_${cups}_${max}`, kind: "cup", cups, max, liq };
      });
      const l1All = [l1Rulers[0], l1Scales[0], l1Cups[0], l1Rulers[1], l1Scales[1], l1Cups[1]];
      l1All.forEach((p, i) => {
        if (p.kind === "ruler") ctx.rec(1, i + 1, `Measure the ${p.obj} on the ruler.`, `${p.len} inches`, "Exact whole inch");
        else if (p.kind === "scale") ctx.rec(1, i + 1, `Read the weight of the ${p.obj} on the scale.`, `${p.wt} pounds`, "Exact whole pound");
        else ctx.rec(1, i + 1, `Read the volume of ${p.liq.name} in the measuring cup.`, `${p.cups} cups`, "Exact whole cup");
      });

      // L2: Nearest inch, nearest pound, nearest cup (with realistic off-tick values, never .5)
      const l2Rulers = ctx.gen(2, rng => {
        const max = rng.pick([6, 8]);
        const ans = rng.int(1, max - 1);
        const off = rng.pick([-0.25, 0.25]);
        const obj = rng.pick(RULER_OBJS);
        return { id: `1b_l2_r_${obj}_${ans}_${off}`, kind: "ruler", ans, actual: ans + off, max, obj };
      });
      const l2Scales = ctx.gen(2, rng => {
        const max = rng.pick([8, 10]);
        const ans = rng.int(1, max - 1);
        const off = rng.pick([-0.2, 0.2]);
        const obj = rng.pick(SCALE_OBJS);
        return { id: `1b_l2_s_${obj}_${ans}_${off}`, kind: "scale", ans, actual: ans + off, max, obj };
      });
      const l2Cups = ctx.gen(2, rng => {
        const max = rng.pick([4, 6]);
        const ans = rng.int(1, max - 1);
        const off = rng.pick([-0.15, 0.15]);
        const liq = rng.pick(CUP_LIQS);
        return { id: `1b_l2_c_${liq.name}_${ans}_${off}`, kind: "cup", ans, actual: ans + off, max, liq };
      });
      const l2All = [l2Rulers[0], l2Scales[0], l2Cups[0], l2Rulers[1], l2Scales[1], l2Cups[1]];
      l2All.forEach((p, i) => {
        if (p.kind === "ruler") ctx.rec(2, i + 1, `Measure the ${p.obj} to the nearest inch.`, `${p.ans} inches`, `Actual ${p.actual} in`);
        else if (p.kind === "scale") ctx.rec(2, i + 1, `Read the ${p.obj} to the nearest pound.`, `${p.ans} pounds`, `Actual ${p.actual} lb`);
        else ctx.rec(2, i + 1, `Measure the ${p.liq.name} to the nearest cup.`, `${p.ans} cups`, `Actual ${p.actual} c`);
      });

      // L3: 3 measurement word problems (with SVGs) + 3 reasonable estimate choices
      const l3Stories = ctx.gen(3, (rng, idx) => {
        const name = rng.pick(NAMES);
        if (idx === 0) {
          const max = 8, len = rng.int(2, 5), extra = rng.int(1, 3);
          const total = len + extra;
          const obj = rng.pick(RULER_OBJS);
          return {
            id: `1b_l3_r_${name}_${obj}_${len}_${extra}`,
            kind: "ruler",
            prompt: `${name} needs a ${total}-inch ${obj}. How many <b>more inches</b> are needed?`,
            svg: rulerSvg({ max, subdiv: 4, objLen: len, unit: "in", w: 230, objLabel: obj }),
            ans: total - len,
            unit: "inches",
            note: `${total} − ${len} = ${total - len}`
          };
        } else if (idx === 1) {
          const max = 10, wt = rng.int(2, 6), add = rng.int(1, 4);
          const obj = rng.pick(SCALE_OBJS);
          return {
            id: `1b_l3_s_${name}_${obj}_${wt}_${add}`,
            kind: "scale",
            prompt: `${name} adds ${add} more pounds of ${obj} to this scale. What will the <b>total weight</b> be?`,
            svg: scaleSvg({ weight: wt, max, objLabel: obj, w: 122, h: 84 }),
            ans: wt + add,
            unit: "pounds",
            note: `${wt} + ${add} = ${wt + add}`
          };
        } else {
          const max = 6, cups = rng.int(2, 4), needC = cups + rng.int(1, 3);
          const liq = rng.pick(CUP_LIQS);
          return {
            id: `1b_l3_c_${name}_${liq.name}_${cups}_${needC}`,
            kind: "cup",
            prompt: `A recipe needs ${needC} cups of ${liq.name}. How many <b>more cups</b> does ${name} need?`,
            svg: cupSvg({ cups, max, liquidLabel: liq.name, fill: liq.col, w: 108, h: 80 }),
            ans: needC - cups,
            unit: "cups",
            note: `${needC} − ${cups} = ${needC - cups}`
          };
        }
      });
      const l3Est = ctx.fresh(EST_ITEMS, 3, x => `1b_l3_est_${x.q}`);
      l3Stories.forEach((p, i) => ctx.rec(3, i + 1, p.prompt.replace(/<[^>]+>/g, ""), `${p.ans} ${p.unit}`, p.note));
      l3Est.forEach((p, i) => ctx.rec(3, 4 + i, p.q, p.opts[p.ans], "Reasonable estimate"));

      return {
        1: sheet(GRADE, ctx, 1, "Measure Whole Units", "Inches, Pounds, and Cups",
          "Read each ruler, scale, or measuring cup. Write the measurement.",
          key => grid(l1All.map((p, i) => {
            if (p.kind === "ruler") {
              return qcell(i + 1, `How long is the ${p.obj}?`,
                `${rulerSvg({ max: p.max, subdiv: 2, objLen: p.len, unit: "in", w: 235, objLabel: p.obj })}<div class="qrow">${inp(key, p.len)} inches</div>`, true);
            }
            if (p.kind === "scale") {
              return qcell(i + 1, `How heavy are the ${p.obj}?`,
                `${scaleSvg({ weight: p.wt, max: p.max, objLabel: p.obj })}<div class="qrow">${inp(key, p.wt)} pounds</div>`, true);
            }
            return qcell(i + 1, `How much ${p.liq.name} is in the cup?`,
              `${cupSvg({ cups: p.cups, max: p.max, liquidLabel: p.liq.name, fill: p.liq.col })}<div class="qrow">${inp(key, p.cups)} cups</div>`, true);
          }), 2),
          `Line up the object at <b>0</b> on the ruler. Read the mark where the pointer or liquid stops.`),
        2: sheet(GRADE, ctx, 2, "Measure to the Nearest Unit", "Nearest Inch, Pound, and Cup",
          "Look closely at each tool and round to the nearest whole inch, pound, or cup.",
          key => grid(l2All.map((p, i) => {
            if (p.kind === "ruler") {
              return qcell(i + 1, `Measure to the nearest inch.`,
                `${rulerSvg({ max: p.max, subdiv: 4, objLen: p.actual, unit: "in", w: 235, objLabel: p.obj })}<div class="qrow">About ${inp(key, p.ans)} inches</div>`, true);
            }
            if (p.kind === "scale") {
              return qcell(i + 1, `Read to the nearest pound.`,
                `${scaleSvg({ weight: p.ans, actual: p.actual, max: p.max, objLabel: p.obj })}<div class="qrow">About ${inp(key, p.ans)} pounds</div>`, true);
            }
            return qcell(i + 1, `Measure to the nearest cup.`,
              `${cupSvg({ cups: p.ans, actual: p.actual, max: p.max, liquidLabel: p.liq.name, fill: p.liq.col })}<div class="qrow">About ${inp(key, p.ans)} cups</div>`, true);
          }), 2),
          `If a pencil ends just past 4 inches (at 4¼ in), the <b>nearest inch</b> is <b>4 inches</b>.`),
        3: sheet(GRADE, ctx, 3, "Estimate & Solve Measurement Problems", "Apply Inches, Pounds, and Cups",
          "Use each measurement picture to solve 1–3, then pick the best estimate for 4–6.",
          key => grid([
            ...l3Stories.map((p, i) => qcell(i + 1, p.prompt, `${p.svg}<div class="qrow">${inp(key, p.ans)} ${p.unit}</div>`, true)),
            ...l3Est.map((p, i) => qcell(4 + i, p.q, choice(key, p.opts, p.ans)))
          ], 2),
          `First read the current measurement on the tool, then add or subtract to answer the question.`)
      };
    }
  });

  // ---------------------------------------------------------------- 2.MG.1 (Parent)
  register({
    code: "2.MG.1",
    strand: "MG",
    title: "Customary Measurement Review",
    parent: ["2.MG.1.a", "2.MG.1.b"],
    levels: ["Tools & Whole Units", "Nearest Unit & Tool Choice", "Measurement Word Problems"],
    build(ctx) {
      // L1: 3 tool choices + 3 whole-unit reads (ruler, scale, cup)
      const t1 = ctx.gen(3, (rng, idx) => {
        const tool = TOOLS_LIST[idx];
        const item = rng.pick(TOOL_TASKS.filter(t => t.tool === tool));
        const name = rng.pick(NAMES);
        return { id: `1_l1_t_${item.task}_${name}`, name, item, ansIdx: idx };
      });
      const r1 = ctx.gen(1, rng => {
        const max = 6, len = rng.int(2, 5), obj = rng.pick(RULER_OBJS);
        return { id: `1_l1_r_${obj}_${len}`, max, len, obj };
      })[0];
      const s1 = ctx.gen(1, rng => {
        const max = 8, wt = rng.int(2, 7), obj = rng.pick(SCALE_OBJS);
        return { id: `1_l1_s_${obj}_${wt}`, max, wt, obj };
      })[0];
      const c1 = ctx.gen(1, rng => {
        const max = 4, cups = rng.int(1, 4), liq = rng.pick(CUP_LIQS);
        return { id: `1_l1_c_${liq.name}_${cups}`, max, cups, liq };
      })[0];
      t1.forEach((p, i) => ctx.rec(1, i + 1, `Best tool for ${p.item.task}?`, p.item.tool, ""));
      ctx.rec(1, 4, `Length of the ${r1.obj}`, `${r1.len} inches`, "");
      ctx.rec(1, 5, `Weight of the ${s1.obj}`, `${s1.wt} pounds`, "");
      ctx.rec(1, 6, `Volume of ${c1.liq.name}`, `${c1.cups} cups`, "");

      // L2: 3 nearest-unit reads + 3 tool/estimate choices
      const r2 = ctx.gen(1, rng => {
        const max = 8, ans = rng.int(2, 6), off = rng.pick([-0.25, 0.25]), obj = rng.pick(RULER_OBJS);
        return { id: `1_l2_r_${obj}_${ans}_${off}`, max, ans, actual: ans + off, obj };
      })[0];
      const s2 = ctx.gen(1, rng => {
        const max = 10, ans = rng.int(2, 8), off = rng.pick([-0.2, 0.2]), obj = rng.pick(SCALE_OBJS);
        return { id: `1_l2_s_${obj}_${ans}_${off}`, max, ans, actual: ans + off, obj };
      })[0];
      const c2 = ctx.gen(1, rng => {
        const max = 6, ans = rng.int(1, 5), off = rng.pick([-0.15, 0.15]), liq = rng.pick(CUP_LIQS);
        return { id: `1_l2_c_${liq.name}_${ans}_${off}`, max, ans, actual: ans + off, liq };
      })[0];
      const est2 = ctx.fresh(EST_ITEMS, 3, x => `1_l2_est_${x.q}`);
      ctx.rec(2, 1, `Nearest inch for ${r2.obj}`, `${r2.ans} inches`, "");
      ctx.rec(2, 2, `Nearest pound for ${s2.obj}`, `${s2.ans} pounds`, "");
      ctx.rec(2, 3, `Nearest cup for ${c2.liq.name}`, `${c2.ans} cups`, "");
      est2.forEach((p, i) => ctx.rec(2, 4 + i, p.q, p.opts[p.ans], ""));

      // L3: 4 applied problems (2 visual stories + 2 tool/unit reasoning)
      const [nA, nB, nC, nD] = pickNames(ctx.rng, 4);
      const lenA = ctx.rng.int(2, 4), lenB = lenA + ctx.rng.int(1, 3), objA = ctx.rng.pick(RULER_OBJS);
      const wtA = ctx.rng.int(3, 7), wtB = ctx.rng.int(2, 5), objS = ctx.rng.pick(SCALE_OBJS);
      const cupA = ctx.rng.int(2, 4), cupNeed = cupA + ctx.rng.int(2, 4), liqA = ctx.rng.pick(CUP_LIQS);
      const taskD = ctx.rng.pick(TOOL_TASKS);
      const wrongD = ctx.rng.pick(TOOLS_LIST.filter(t => t !== taskD.tool));
      ctx.rec(3, 1, `${nA} has a ${lenA}-in ${objA} and needs ${lenB} in. How many more inches?`, `${lenB - lenA} inches`, `${lenB} − ${lenA}`);
      ctx.rec(3, 2, `${nB} weighs ${wtA} lb of ${objS} and adds ${wtB} lb. Total weight?`, `${wtA + wtB} pounds`, `${wtA} + ${wtB}`);
      ctx.rec(3, 3, `${nC} pours ${cupA} cups of ${liqA.name} and needs ${cupNeed} cups. How many more cups?`, `${cupNeed - cupA} cups`, `${cupNeed} − ${cupA}`);
      ctx.rec(3, 4, `${nD} used a ${wrongD.toLowerCase()} to measure ${taskD.task}. Correct tool?`, taskD.tool, "");

      return {
        1: sheet(GRADE, ctx, 1, "Measurement Review", "Tools, Inches, Pounds, and Cups",
          "Pick the right tool for 1–3. Read each measurement for 4–6.",
          key => grid([
            ...t1.map((p, i) => qcell(i + 1, `${p.name} measures ${p.item.task}.`, choice(key, TOOLS_LIST, p.ansIdx))),
            qcell(4, `Length of the ${r1.obj}:`, `${rulerSvg({ max: r1.max, subdiv: 2, objLen: r1.len, unit: "in", w: 230, objLabel: r1.obj })}<div class="qrow">${inp(key, r1.len)} in</div>`, true),
            qcell(5, `Weight of the ${s1.obj}:`, `${scaleSvg({ weight: s1.wt, max: s1.max, objLabel: s1.obj })}<div class="qrow">${inp(key, s1.wt)} lb</div>`, true),
            qcell(6, `Amount of ${c1.liq.name}:`, `${cupSvg({ cups: c1.cups, max: c1.max, liquidLabel: c1.liq.name, fill: c1.liq.col })}<div class="qrow">${inp(key, c1.cups)} cups</div>`, true)
          ], 2),
          `Ruler → <b>inches</b> · Scale → <b>pounds</b> · Measuring Cup → <b>cups</b>`),
        2: sheet(GRADE, ctx, 2, "Nearest Unit & Estimates", "Measure & Estimate Customary Units",
          "Measure to the nearest whole unit (1–3), then choose the best estimate (4–6).",
          key => grid([
            qcell(1, `Nearest inch:`, `${rulerSvg({ max: r2.max, subdiv: 4, objLen: r2.actual, unit: "in", w: 230, objLabel: r2.obj })}<div class="qrow">About ${inp(key, r2.ans)} inches</div>`, true),
            qcell(2, `Nearest pound:`, `${scaleSvg({ weight: s2.ans, actual: s2.actual, max: s2.max, objLabel: s2.obj })}<div class="qrow">About ${inp(key, s2.ans)} pounds</div>`, true),
            qcell(3, `Nearest cup:`, `${cupSvg({ cups: c2.ans, actual: c2.actual, max: c2.max, liquidLabel: c2.liq.name, fill: c2.liq.col })}<div class="qrow">About ${inp(key, c2.ans)} cups</div>`, true),
            ...est2.map((p, i) => qcell(4 + i, p.q, choice(key, p.opts, p.ans)))
          ], 2),
          `Round to the closest whole mark on the ruler, scale, or measuring cup.`),
        3: sheet(GRADE, ctx, 3, "Measurement Problem Solving", "Apply Tools & Units in Context",
          "Read each picture or story problem carefully and find the answer.",
          key => grid([
            qcell(1, `${nA} needs a ${lenB}-inch ${objA}. How many more inches are needed?`,
              `${rulerSvg({ max: 8, subdiv: 2, objLen: lenA, unit: "in", w: 230, objLabel: objA })}<div class="qrow">${inp(key, lenB - lenA)} inches</div>`, true),
            qcell(2, `${nB} adds ${wtB} more lb of ${objS}. What is the total weight?`,
              `${scaleSvg({ weight: wtA, max: 10, objLabel: objS })}<div class="qrow">${inp(key, wtA + wtB)} pounds</div>`, true),
            qcell(3, `${nC} needs ${cupNeed} cups of ${liqA.name}. How many more cups are needed?`,
              `${cupSvg({ cups: cupA, max: 6, liquidLabel: liqA.name, fill: liqA.col })}<div class="qrow">${inp(key, cupNeed - cupA)} cups</div>`, true),
            qcell(4, `${nD} tried to use a <b>${wrongD.toLowerCase()}</b> to measure ${taskD.task}. Which tool should ${nD} use?`,
              choice(key, TOOLS_LIST, TOOLS_LIST.indexOf(taskD.tool)))
          ], 2),
          `Read the starting amount on the tool before adding or subtracting.`)
      };
    }
  });

  // ============================================================================
  // SHARED POOLS FOR 2.MG.2 (Time: 60 min/hr, 24 hr/day, units, 5-min clocks)
  // ============================================================================
  const TIME_ACTIVITIES = [
    { act: "brush your teeth", unit: "minutes", sample: "2 minutes" },
    { act: "eat a bowl of cereal", unit: "minutes", sample: "10 minutes" },
    { act: "tie your shoes", unit: "minutes", sample: "1 minute" },
    { act: "play at recess", unit: "minutes", sample: "25 minutes" },
    { act: "walk to the school library", unit: "minutes", sample: "5 minutes" },
    { act: "read a short picture book", unit: "minutes", sample: "15 minutes" },
    { act: "bake a tray of cookies", unit: "minutes", sample: "12 minutes" },
    { act: "wash your hands before lunch", unit: "minutes", sample: "1 minute" },
    { act: "draw a quick sketch", unit: "minutes", sample: "10 minutes" },
    { act: "drink a glass of milk", unit: "minutes", sample: "2 minutes" },
    { act: "sleep overnight", unit: "hours", sample: "9 hours" },
    { act: "spend a full day at school", unit: "hours", sample: "6 hours" },
    { act: "watch a full-length movie", unit: "hours", sample: "2 hours" },
    { act: "drive to another city", unit: "hours", sample: "3 hours" },
    { act: "visit a zoo with your family", unit: "hours", sample: "4 hours" },
    { act: "roast a turkey for dinner", unit: "hours", sample: "3 hours" },
    { act: "take an airplane flight across the country", unit: "hours", sample: "5 hours" },
    { act: "spend an afternoon at the beach", unit: "hours", sample: "4 hours" },
    { act: "go to a Saturday birthday party", unit: "hours", sample: "2 hours" },
    { act: "camp over a long weekend", unit: "days", sample: "3 days" },
    { act: "go on a short family beach trip", unit: "days", sample: "4 days" },
    { act: "attend one full school week (Mon–Fri)", unit: "days", sample: "5 days" },
    { act: "wait for a mailed letter to arrive", unit: "days", sample: "3 days" },
    { act: "watch a bean seed sprout in a cup", unit: "days", sample: "5 days" },
    { act: "recover from a mild cold", unit: "days", sample: "4 days" },
    { act: "take a short spring break trip", unit: "days", sample: "5 days" },
    { act: "finish a chapter book a little each night", unit: "days", sample: "6 days" },
    { act: "enjoy summer vacation from school", unit: "weeks", sample: "10 weeks" },
    { act: "play a whole spring soccer season", unit: "weeks", sample: "8 weeks" },
    { act: "watch a tomato plant grow ripe tomatoes", unit: "weeks", sample: "9 weeks" },
    { act: "take weekly swimming lessons all summer", unit: "weeks", sample: "6 weeks" },
    { act: "wait from Thanksgiving to Winter Break", unit: "weeks", sample: "4 weeks" },
    { act: "watch a puppy grow from newborn to ready to adopt", unit: "weeks", sample: "8 weeks" },
    { act: "finish one grading quarter at school", unit: "weeks", sample: "9 weeks" },
    { act: "learn to play a new instrument in beginner class", unit: "weeks", sample: "12 weeks" }
  ];
  const TIME_UNITS = ["minutes", "hours", "days", "weeks"];

  // ---------------------------------------------------------------- 2.MG.2.a
  register({
    code: "2.MG.2.a",
    strand: "MG",
    title: "Minutes in an Hour & Hours in a Day",
    levels: ["Key Time Relationships", "Compare & Convert Times", "Time Relationship Word Problems"],
    build(ctx) {
      // L1: 6 core facts with parametric variety
      const l1 = ctx.gen(6, (rng, idx) => {
        const name = rng.pick(NAMES);
        if (idx === 0) return { id: `2a_l1_60_${name}`, q: `How many minutes are in <b>1 hour</b>?`, ans: "60", unit: "minutes", kind: "inp" };
        if (idx === 1) return { id: `2a_l1_24_${name}`, q: `How many hours are in <b>1 day</b>?`, ans: "24", unit: "hours", kind: "inp" };
        if (idx === 2) {
          const half = rng.pick([true, false]);
          return half
            ? { id: `2a_l1_halfhr_${name}`, q: `${name} read for <b>half an hour</b>. How many minutes is half of 60 minutes?`, ans: "30", unit: "minutes", kind: "inp" }
            : { id: `2a_l1_qtrhr_${name}`, q: `One quarter of an hour is 15 minutes. How many minutes are in a <b>full hour</b>?`, ans: "60", unit: "minutes", kind: "inp" };
        }
        if (idx === 3) {
          const mins = rng.pick([45, 50, 55, 60, 70, 75]);
          const sym = mins < 60 ? "<" : mins === 60 ? "=" : ">";
          return { id: `2a_l1_cmpM_${mins}`, q: `Compare:`, left: `${mins} minutes`, right: `1 hour`, sym, kind: "cmp" };
        }
        if (idx === 4) {
          const hrs = rng.pick([18, 20, 24, 28, 30]);
          const sym = hrs < 24 ? "<" : hrs === 24 ? "=" : ">";
          return { id: `2a_l1_cmpH_${hrs}`, q: `Compare:`, left: `${hrs} hours`, right: `1 day`, sym, kind: "cmp" };
        }
        const optChoice = rng.pick([
          { q: `The minute hand goes all the way around the clock once. How much time passed?`, opts: ["1 hour (60 min)", "1 day (24 hr)", "5 minutes"], ansIdx: 0 },
          { q: `Earth spins around once from morning to the next morning. How much time passed?`, opts: ["60 minutes", "1 day (24 hours)", "12 hours"], ansIdx: 1 },
          { q: `How many minutes pass when the minute hand moves from 12 all the way back to 12?`, opts: ["24 minutes", "30 minutes", "60 minutes"], ansIdx: 2 }
        ]);
        return { id: `2a_l1_ch_${optChoice.q.slice(0, 18)}`, ...optChoice, kind: "choice" };
      });
      l1.forEach((p, i) => {
        if (p.kind === "inp") ctx.rec(1, i + 1, p.q.replace(/<[^>]+>/g, ""), `${p.ans} ${p.unit}`, "");
        else if (p.kind === "cmp") ctx.rec(1, i + 1, `Compare ${p.left} and ${p.right}`, p.sym, "60 min = 1 hr; 24 hr = 1 day");
        else ctx.rec(1, i + 1, p.q, p.opts[p.ansIdx], "");
      });

      // L2: 3 comparisons (<, =, >) + 3 conversions (1 hr + extra min, 2 hr, 1 day + extra hr, 2 days)
      const l2Cmp = ctx.gen(3, (rng, idx) => {
        if (idx === 0) {
          const m = rng.pick([40, 55, 60, 65, 80, 90]);
          return { id: `2a_l2_c1_${m}`, left: `1 hour`, right: `${m} minutes`, sym: 60 < m ? "<" : 60 === m ? "=" : ">" };
        }
        if (idx === 1) {
          const h = rng.pick([12, 20, 24, 26, 36]);
          return { id: `2a_l2_c2_${h}`, left: `1 day`, right: `${h} hours`, sym: 24 < h ? "<" : 24 === h ? "=" : ">" };
        }
        const pair = rng.pick([
          { left: `2 hours`, right: `120 minutes`, sym: "=" },
          { left: `2 hours`, right: `100 minutes`, sym: ">" },
          { left: `2 days`, right: `48 hours`, sym: "=" },
          { left: `2 days`, right: `40 hours`, sym: ">" },
          { left: `half an hour`, right: `30 minutes`, sym: "=" },
          { left: `half a day`, right: `12 hours`, sym: "=" }
        ]);
        return { id: `2a_l2_c3_${pair.left}_${pair.right}`, ...pair };
      });
      const l2Conv = ctx.gen(3, (rng, idx) => {
        if (idx === 0) {
          const ex = rng.pick([5, 10, 15, 20, 25, 30]);
          return { id: `2a_l2_v1_${ex}`, q: `1 hour and ${ex} minutes =`, ans: String(60 + ex), unit: "minutes" };
        }
        if (idx === 1) {
          const ex = rng.pick([2, 3, 4, 5, 6, 8, 10]);
          return { id: `2a_l2_v2_${ex}`, q: `1 day and ${ex} hours =`, ans: String(24 + ex), unit: "hours" };
        }
        const pick = rng.pick([
          { q: `2 hours =`, ans: "120", unit: "minutes" },
          { q: `2 days =`, ans: "48", unit: "hours" },
          { q: `60 minutes + 30 minutes =`, ans: "90", unit: "minutes" },
          { q: `24 hours − 4 hours =`, ans: "20", unit: "hours" }
        ]);
        return { id: `2a_l2_v3_${pick.q}`, ...pick };
      });
      l2Cmp.forEach((p, i) => ctx.rec(2, i + 1, `Compare ${p.left} and ${p.right}`, p.sym, ""));
      l2Conv.forEach((p, i) => ctx.rec(2, 4 + i, `${p.q} ___ ${p.unit}`, `${p.ans} ${p.unit}`, ""));

      // L3: 5 applied word problems
      const l3 = ctx.gen(5, (rng, idx) => {
        const name = rng.pick(NAMES);
        if (idx === 0) {
          const done = rng.pick([15, 20, 25, 35, 40, 45]);
          const act = rng.pick(["practiced piano", "read a book", "played soccer", "painted a picture"]);
          return {
            id: `2a_l3_0_${name}_${done}`,
            q: `${name} ${act} for ${done} minutes. How many <b>more minutes</b> until ${name} reaches 1 full hour?`,
            ans: String(60 - done), unit: "minutes", kind: "inp", note: `60 − ${done} = ${60 - done}`
          };
        }
        if (idx === 1) {
          const slept = rng.pick([8, 9, 10, 11]);
          return {
            id: `2a_l3_1_${name}_${slept}`,
            q: `${name} slept for ${slept} hours during a full day. How many hours of the <b>24-hour day</b> was ${name} awake?`,
            ans: String(24 - slept), unit: "hours", kind: "inp", note: `24 − ${slept} = ${24 - slept}`
          };
        }
        if (idx === 2) {
          const ex = rng.pick([10, 15, 20, 25, 30, 35]);
          return {
            id: `2a_l3_2_${name}_${ex}`,
            q: `A movie is 1 hour and ${ex} minutes long. How many <b>total minutes</b> long is the movie?`,
            ans: String(60 + ex), unit: "minutes", kind: "inp", note: `60 + ${ex} = ${60 + ex}`
          };
        }
        if (idx === 3) {
          const ex = rng.pick([3, 4, 5, 6, 7, 8]);
          return {
            id: `2a_l3_3_${name}_${ex}`,
            q: `${name}'s family drove for 1 full day and ${ex} more hours. How many <b>hours</b> did the trip take in all?`,
            ans: String(24 + ex), unit: "hours", kind: "inp", note: `24 + ${ex} = ${24 + ex}`
          };
        }
        const a = rng.pick([20, 25, 30, 35]);
        const b = rng.pick([25, 30, 35, 40]);
        const tot = a + b;
        const ansIdx = tot < 60 ? 0 : tot === 60 ? 1 : 2;
        const opts = ["Less than 1 hour", "Equal to 1 hour", "More than 1 hour"];
        return {
          id: `2a_l3_4_${name}_${a}_${b}`,
          q: `${name} watched two shows that lasted ${a} minutes and ${b} minutes. Together, did they last less than, equal to, or more than 1 hour?`,
          opts, ansIdx, ans: opts[ansIdx], kind: "choice", note: `${a} + ${b} = ${tot} min vs 60 min`
        };
      });
      l3.forEach((p, i) => ctx.rec(3, i + 1, p.q.replace(/<[^>]+>/g, ""), p.kind === "inp" ? `${p.ans} ${p.unit}` : p.ans, p.note));

      return {
        1: sheet(GRADE, ctx, 1, "Minutes in an Hour & Hours in a Day", "Key Time Facts",
          "Answer each question using 1 hour = 60 minutes and 1 day = 24 hours.",
          key => grid(l1.map((p, i) => {
            if (p.kind === "inp") return qcell(i + 1, p.q, `<div class="qrow">${inp(key, p.ans)} ${p.unit}</div>`);
            if (p.kind === "cmp") return qcell(i + 1, `Compare using <, =, or >.`, `<div class="qrow" style="font-size:13pt"><b>${p.left}</b> ${cmp(key, p.sym)} <b>${p.right}</b></div>`, true);
            return qcell(i + 1, p.q, choice(key, p.opts, p.ansIdx));
          }), 2),
          `<b>1 hour = 60 minutes</b> &nbsp;·&nbsp; <b>1 day = 24 hours</b>`),
        2: sheet(GRADE, ctx, 2, "Compare & Convert Time", "Hours, Minutes, and Days",
          "Click the circle to choose <, =, or > for 1–3. Fill in each equivalent time for 4–6.",
          key => grid([
            ...l2Cmp.map((p, i) => qcell(i + 1, `Compare the two times.`, `<div class="qrow" style="font-size:13pt"><b>${p.left}</b> ${cmp(key, p.sym)} <b>${p.right}</b></div>`, true)),
            ...l2Conv.map((p, i) => qcell(4 + i, `Find the total:`, `<div class="qrow">${p.q} ${inp(key, p.ans)} ${p.unit}</div>`))
          ], 2),
          `1 hour and 15 minutes = 60 + 15 = <b>75 minutes</b> &nbsp;·&nbsp; 1 day and 4 hours = 24 + 4 = <b>28 hours</b>`),
        3: sheet(GRADE, ctx, 3, "Time Relationship Word Problems", "Apply 60 Min = 1 Hr & 24 Hr = 1 Day",
          "Solve each real-world time problem.",
          key => vlist(l3.map((p, i) =>
            p.kind === "inp"
              ? `<div><span class="qn">${i + 1})</span> ${p.q}</div><div class="qrow">Answer: ${inp(key, p.ans)} ${p.unit}</div>`
              : `<div><span class="qn">${i + 1})</span> ${p.q}</div>${choice(key, p.opts, p.ansIdx)}`
          )),
          `Use <b>60 minutes = 1 hour</b> and <b>24 hours = 1 day</b> to add or subtract.`)
      };
    }
  });

  // ---------------------------------------------------------------- 2.MG.2.b
  register({
    code: "2.MG.2.b",
    strand: "MG",
    title: "Choose Units of Time",
    levels: ["Best Unit for an Activity", "Match Activities & Units", "Reason About Time Units"],
    build(ctx) {
      // L1: 6 activities choosing minutes / hours / days / weeks
      const l1 = ctx.gen(6, (rng, idx) => {
        const unit = TIME_UNITS[idx % 4];
        const item = rng.pick(TIME_ACTIVITIES.filter(a => a.unit === unit));
        const name = rng.pick(NAMES);
        return { id: `2b_l1_${item.act}_${name}`, name, item, ansIdx: TIME_UNITS.indexOf(unit) };
      });
      l1.forEach((p, i) => ctx.rec(1, i + 1, `Best unit of time to ${p.item.act}?`, p.item.unit, `About ${p.item.sample}`));

      // L2: 4-pair match (1 of each unit) + 2 reasonable-duration choices
      const l2Items = TIME_UNITS.map(u => ctx.one(TIME_ACTIVITIES.filter(a => a.unit === u), x => `2b_l2m_${x.act}`));
      const permOrder = ctx.rng.shuffle([0, 1, 2, 3]);
      const rightShuf = permOrder.map(i => TIME_UNITS[i]);
      const perm = [0, 1, 2, 3].map(i => permOrder.indexOf(i));
      l2Items.forEach((it, i) => ctx.rec(2, i + 1, `Time to ${it.act}`, TIME_UNITS[i], ""));

      const l2Est = ctx.gen(2, rng => {
        const item = rng.pick(TIME_ACTIVITIES);
        const num = parseInt(item.sample, 10) || 3;
        const decoys = TIME_UNITS.filter(u => u !== item.unit);
        const d1 = rng.pick(decoys);
        const d2 = rng.pick(decoys.filter(u => u !== d1));
        const raw = [`${num} ${item.unit}`, `${num} ${d1}`, `${num} ${d2}`];
        const sh = rng.shuffle([0, 1, 2]);
        return {
          id: `2b_l2e_${item.act}_${d1}`,
          q: `Which is the most reasonable time to <b>${item.act}</b>?`,
          opts: sh.map(i => raw[i]),
          ansIdx: sh.indexOf(0),
          ansText: raw[0]
        };
      });
      l2Est.forEach((p, i) => ctx.rec(2, 5 + i, p.q.replace(/<[^>]+>/g, ""), p.ansText, ""));

      // L3: 5 error-correction / ordering / unit reasoning items
      const l3 = ctx.gen(5, (rng, idx) => {
        const name = rng.pick(NAMES);
        if (idx < 3) {
          const item = rng.pick(TIME_ACTIVITIES);
          const bad = rng.pick(TIME_UNITS.filter(u => u !== item.unit));
          return {
            id: `2b_l3_err_${item.act}_${bad}_${name}`,
            q: `${name} said it takes about 3 <b>${bad}</b> to ${item.act}. Which unit of time makes the most sense instead?`,
            opts: TIME_UNITS,
            ansIdx: TIME_UNITS.indexOf(item.unit),
            ansText: item.unit,
            kind: "choice"
          };
        }
        if (idx === 3) {
          return {
            id: `2b_l3_ord_${name}`,
            q: `Put these units of time in order from <b>shortest to longest</b>:`,
            items: rng.shuffle(TIME_UNITS),
            sorted: TIME_UNITS.slice(),
            kind: "ord"
          };
        }
        const pair = rng.pick([
          { q: `Which takes <b>longer</b>: 1 hour or 1 day?`, opts: ["1 hour", "1 day"], ansIdx: 1 },
          { q: `Which takes <b>longer</b>: 5 days or 2 weeks?`, opts: ["5 days", "2 weeks"], ansIdx: 1 },
          { q: `Which is <b>shorter</b>: 20 minutes or 2 hours?`, opts: ["20 minutes", "2 hours"], ansIdx: 0 },
          { q: `Which is <b>shorter</b>: 10 hours or 2 days?`, opts: ["10 hours", "2 days"], ansIdx: 0 }
        ]);
        return { id: `2b_l3_cmp_${pair.q.slice(0, 26)}`, ...pair, ansText: pair.opts[pair.ansIdx], kind: "choice" };
      });
      l3.forEach((p, i) => ctx.rec(3, i + 1, p.q.replace(/<[^>]+>/g, ""), p.kind === "ord" ? p.sorted.join(", ") : p.ansText, ""));

      return {
        1: sheet(GRADE, ctx, 1, "Choose Units of Time", "Minutes, Hours, Days, or Weeks",
          "Choose the best unit of time to measure each everyday activity.",
          key => grid(l1.map((p, i) => qcell(i + 1, `Best unit of time for ${p.name} to <b>${p.item.act}</b>:`, choice(key, TIME_UNITS, p.ansIdx))), 2),
          `Short task → <b>minutes</b> · Part of a day → <b>hours</b> · Several days → <b>days</b> · Long stretch → <b>weeks</b>`),
        2: sheet(GRADE, ctx, 2, "Match Activities to Time Units", "Connect Everyday Events to Units",
          "Connect each activity (1–4) to its best unit of time, then answer 5–6.",
          key => `${match(key, l2Items.map(it => `Time to ${it.act}`), rightShuf, perm)}` +
            `<div class="part">Part B <span class="pd">Choose the most reasonable time</span></div>` +
            grid(l2Est.map((p, i) => qcell(5 + i, p.q, choice(key, p.opts, p.ansIdx))), 2),
          `Think about whether the activity takes minutes, hours, days, or weeks.`),
        3: sheet(GRADE, ctx, 3, "Reasoning with Units of Time", "Fix Mistakes & Order Time Units",
          "Choose the unit that makes the most sense, or drag units into order.",
          key => vlist(l3.map((p, i) =>
            p.kind === "ord"
              ? `<div><span class="qn">${i + 1})</span> ${p.q}</div>${ord(key, p.items, p.sorted, "Shortest → Longest")}`
              : `<div><span class="qn">${i + 1})</span> ${p.q}</div>${choice(key, p.opts, p.ansIdx)}`
          )),
          `Shortest to longest: <b>minutes → hours → days → weeks</b>`)
      };
    }
  });

  // ---------------------------------------------------------------- 2.MG.2.c
  register({
    code: "2.MG.2.c",
    strand: "MG",
    title: "Tell & Set Time (Nearest 5 Minutes)",
    levels: ["Read Analog Clocks", "Set Interactive Clocks", "Clocks & Time Clues"],
    build(ctx) {
      // L1: 6 clocks to read (nearest 5 minutes)
      const l1 = ctx.gen(6, (rng, idx) => {
        const h = rng.int(1, 12);
        const mPool = idx < 2 ? [5, 10, 15, 20, 25, 30] : [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55];
        const m = rng.pick(mPool);
        return { id: `2c_l1_${h}_${m}`, h, m, ans: fmtTime(h, m) };
      });
      l1.forEach((p, i) => ctx.rec(1, i + 1, `Read the analog clock showing ${p.ans}.`, p.ans, "Nearest 5 minutes"));

      // L2: 4 interactive clock-setting problems (2×2 grid for comfortable button layout)
      const l2 = ctx.gen(4, (rng, idx) => {
        const h = rng.int(1, 12);
        const m = rng.pick([5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55]);
        // Avoid 12:00 because default untouched state is 12:00
        const ans = fmtTime(h, m);
        const prompt = idx < 2
          ? `Set the clock to <b>${ans}</b>.`
          : `Set the clock to <b>${timeWords(h, m, rng)}</b>.`;
        return { id: `2c_l2_${h}_${m}`, h, m, ans, prompt };
      });
      l2.forEach((p, i) => ctx.rec(2, i + 1, p.prompt.replace(/<[^>]+>/g, ""), p.ans, "Interactive clock"));

      // L3: 2 interactive clock-setting from simple 5-min clues + 2 read & write word-form
      const l3Set = ctx.gen(2, rng => {
        const name = rng.pick(NAMES);
        const h = rng.int(1, 11);
        const startM = rng.pick([0, 10, 15, 20, 30]);
        const addM = rng.pick([5, 10, 15, 20, 25]);
        const endM = startM + addM;
        const ev = rng.pick(["Music class", "Soccer practice", "Library time", "Art club", "Lunch", "Recess"]);
        const ans = fmtTime(h, endM);
        return {
          id: `2c_l3_s_${h}_${startM}_${addM}`,
          h, m: endM, ans,
          prompt: `${ev} starts ${addM} minutes after <b>${fmtTime(h, startM)}</b>. Set the clock for ${name}.`
        };
      });
      const l3Read = ctx.gen(2, rng => {
        const h = rng.int(1, 12);
        const m = rng.pick([5, 15, 25, 35, 45, 50, 55]);
        const ans = fmtTime(h, m);
        const wOk = timeWords(h, m, rng);
        const bad1 = timeWords((h % 12) + 1, m, rng);
        const bad2 = timeWords(h, (m + 15) % 60 || 5, rng);
        const optsRaw = [wOk, bad1, bad2];
        const sh = rng.shuffle([0, 1, 2]);
        return {
          id: `2c_l3_r_${h}_${m}`,
          h, m, ans,
          opts: sh.map(i => optsRaw[i]),
          ansIdx: sh.indexOf(0),
          wOk
        };
      });
      l3Set.forEach((p, i) => ctx.rec(3, i + 1, p.prompt.replace(/<[^>]+>/g, ""), p.ans, "Interactive clock"));
      l3Read.forEach((p, i) => ctx.rec(3, 3 + i, `Read the clock (${p.ans}) and choose the matching words.`, `${p.ans} (${p.wOk})`, ""));

      return {
        1: sheet(GRADE, ctx, 1, "Tell Time to the Nearest 5 Minutes", "Read Analog Clocks",
          "Count by 5s for the minute hand. Write the time shown on each clock (example: 4:25).",
          key => grid(l1.map((p, i) => qcell(i + 1, `What time is shown?`,
            `${clockSvg({ h: p.h, m: p.m, r: 34 })}<div class="qrow">Time: ${inp(key, p.ans, { ph: "h:mm" })}</div>`, true)), 2),
          `Short hand = <b>hour</b> · Long hand = <b>minutes</b> (skip-count by 5s around the clock).`),
        2: sheet(GRADE, ctx, 2, "Set Time to the Nearest 5 Minutes", "Interactive Analog Clocks",
          "Use the hour (−1h / +1h) and minute (−5m / +5m) buttons to set each clock.",
          key => grid(l2.map((p, i) => qcell(i + 1, p.prompt,
            clockSvg({ h: p.h, m: p.m, r: 38, interactive: true, key, step: 5 }), true)), 2),
          `Set the hour first, then click <b>+5m</b> or <b>−5m</b> to place the minute hand.`),
        3: sheet(GRADE, ctx, 3, "Time Clues & Clock Reading", "Set Clocks and Write Times",
          "Use the clues to set clocks 1–2. For 3–4, write the digital time and select the matching words.",
          key => grid([
            ...l3Set.map((p, i) => qcell(i + 1, p.prompt, clockSvg({ h: p.h, m: p.m, r: 36, interactive: true, key, step: 5 }), true)),
            ...l3Read.map((p, i) => qcell(3 + i, `Write the time and choose the matching words.`,
              `${clockSvg({ h: p.h, m: p.m, r: 32 })}<div class="qrow">Digital: ${inp(key, p.ans, { ph: "h:mm" })}</div>${choice(key, p.opts, p.ansIdx)}`, true))
          ], 2),
          `Watch the hour hand carefully when the minutes are :45, :50, or :55 — it is almost to the next hour!`)
      };
    }
  });

  // ---------------------------------------------------------------- 2.MG.2.d
  register({
    code: "2.MG.2.d",
    strand: "MG",
    title: "Match Analog, Digital & Written Time",
    levels: ["Match Analog to Digital", "Match Written to Analog", "Three-Way Time Match"],
    build(ctx) {
      // L1: 4-pair match (analog clock -> digital clock) + 2 written-to-digital choices
      const l1Pairs = ctx.gen(4, rng => {
        const h = rng.int(1, 12), m = rng.pick([0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55]);
        return { id: `2d_l1_${h}_${m}`, h, m, dig: fmtTime(h, m) };
      });
      const p1Order = ctx.rng.shuffle([0, 1, 2, 3]);
      const p1Right = p1Order.map(i => digitalClockHtml(l1Pairs[i].h, l1Pairs[i].m));
      const p1Perm = [0, 1, 2, 3].map(i => p1Order.indexOf(i));
      l1Pairs.forEach((p, i) => ctx.rec(1, i + 1, `Match analog clock ${p.dig}`, p.dig, ""));

      const l1Extra = ctx.gen(2, rng => {
        const h = rng.int(1, 12), m = rng.pick([5, 15, 20, 25, 30, 35, 45, 50]);
        const w = timeWords(h, m, rng);
        const ok = fmtTime(h, m);
        const b1 = fmtTime((h % 12) + 1, m);
        const b2 = fmtTime(h, (m + 10) % 60);
        const raw = [ok, b1, b2];
        const sh = rng.shuffle([0, 1, 2]);
        return { id: `2d_l1e_${h}_${m}`, w, opts: sh.map(i => raw[i]), ansIdx: sh.indexOf(0), ok };
      });
      l1Extra.forEach((p, i) => ctx.rec(1, 5 + i, `Digital time for "${p.w}"`, p.ok, ""));

      // L2: 4-pair match (written words -> analog clock) + 2 digital-to-written choices
      const l2Pairs = ctx.gen(4, rng => {
        const h = rng.int(1, 12), m = rng.pick([5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55]);
        return { id: `2d_l2_${h}_${m}`, h, m, w: timeWords(h, m, rng), dig: fmtTime(h, m) };
      });
      const p2Order = ctx.rng.shuffle([0, 1, 2, 3]);
      const p2Right = p2Order.map(i => clockSvg({ h: l2Pairs[i].h, m: l2Pairs[i].m, r: 24 }));
      const p2Perm = [0, 1, 2, 3].map(i => p2Order.indexOf(i));
      l2Pairs.forEach((p, i) => ctx.rec(2, i + 1, `Match "${p.w}"`, p.dig, ""));

      const l2Extra = ctx.gen(2, rng => {
        const h = rng.int(1, 12), m = rng.pick([15, 25, 30, 40, 45, 55]);
        const ok = timeWords(h, m, rng);
        const b1 = timeWords((h % 12) + 1, m, rng);
        const b2 = timeWords(h, (m + 20) % 60 || 5, rng);
        const raw = [ok, b1, b2];
        const sh = rng.shuffle([0, 1, 2]);
        return { id: `2d_l2e_${h}_${m}`, h, m, dig: fmtTime(h, m), opts: sh.map(i => raw[i]), ansIdx: sh.indexOf(0), ok };
      });
      l2Extra.forEach((p, i) => ctx.rec(2, 5 + i, `Written time for ${p.dig}`, p.ok, ""));

      // L3: 4 three-way connection problems (2×2 grid: digital + written + set/read analog)
      const l3 = ctx.gen(4, (rng, idx) => {
        const h = rng.int(1, 12), m = rng.pick([5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55]);
        const dig = fmtTime(h, m);
        const w = timeWords(h, m, rng);
        if (idx < 2) {
          return { id: `2d_l3_set_${h}_${m}`, mode: "set", h, m, dig, w };
        }
        const b1 = timeWords((h % 12) + 1, m, rng);
        const b2 = timeWords(h, (m + 15) % 60 || 5, rng);
        const raw = [w, b1, b2];
        const sh = rng.shuffle([0, 1, 2]);
        return { id: `2d_l3_read_${h}_${m}`, mode: "read", h, m, dig, w, opts: sh.map(i => raw[i]), ansIdx: sh.indexOf(0) };
      });
      l3.forEach((p, i) => {
        if (p.mode === "set") ctx.rec(3, i + 1, `Write digital time & set clock for "${p.w}"`, p.dig, "");
        else ctx.rec(3, i + 1, `Read clock (${p.dig}) and pick matching written time`, `${p.dig} / ${p.w}`, "");
      });

      return {
        1: sheet(GRADE, ctx, 1, "Match Analog & Digital Clocks", "Connect Matching Times",
          "Connect each analog clock (1–4) to its matching digital clock, then answer 5–6.",
          key => `${match(key, l1Pairs.map(p => clockSvg({ h: p.h, m: p.m, r: 24 })), p1Right, p1Perm)}` +
            `<div class="part">Part B <span class="pd">Choose the matching digital time</span></div>` +
            grid(l1Extra.map((p, i) => qcell(5 + i, `Which digital time matches <b>${p.w}</b>?`, choice(key, p.opts, p.ansIdx))), 2),
          `Count by 5s on the analog clock to match the minutes on the digital clock.`),
        2: sheet(GRADE, ctx, 2, "Match Written & Analog Times", "Connect Words to Clocks",
          "Connect each written time (1–4) to its matching analog clock, then answer 5–6.",
          key => `${match(key, l2Pairs.map(p => `<b>${p.w}</b>`), p2Right, p2Perm)}` +
            `<div class="part">Part B <span class="pd">Choose the written time that matches the digital clock</span></div>` +
            grid(l2Extra.map((p, i) => qcell(5 + i, `${digitalClockHtml(p.h, p.m)}`, choice(key, p.opts, p.ansIdx))), 2),
          `<b>Quarter past</b> = :15 &nbsp;·&nbsp; <b>Half past</b> = :30 &nbsp;·&nbsp; <b>Quarter to</b> = :45`),
        3: sheet(GRADE, ctx, 3, "Three-Way Time Connections", "Analog, Digital, and Written Forms",
          "For 1–2, write the digital time and set the analog clock. For 3–4, write the digital time and select the written form.",
          key => grid(l3.map((p, i) => {
            if (p.mode === "set") {
              return qcell(i + 1, `Time: <b>${p.w}</b>`,
                `<div class="qrow">Digital: ${inp(key, p.dig, { ph: "h:mm" })}</div>${clockSvg({ h: p.h, m: p.m, r: 34, interactive: true, key, step: 5 })}`, true);
            }
            return qcell(i + 1, `Read the clock, write the digital time, and pick the words.`,
              `${clockSvg({ h: p.h, m: p.m, r: 30 })}<div class="qrow">Digital: ${inp(key, p.dig, { ph: "h:mm" })}</div>${choice(key, p.opts, p.ansIdx)}`, true);
          }), 2),
          `Every time can be shown three ways: <b>analog clock</b>, <b>digital clock (4:15)</b>, and <b>words (quarter past 4)</b>.`)
      };
    }
  });

  // ---------------------------------------------------------------- 2.MG.2 (Parent)
  register({
    code: "2.MG.2",
    strand: "MG",
    title: "Time & Clocks Review",
    parent: ["2.MG.2.a", "2.MG.2.b", "2.MG.2.c", "2.MG.2.d"],
    levels: ["Units & Reading Clocks", "Interactive Clocks & Conversions", "Applied Time Review"],
    build(ctx) {
      // L1: 6-cell mixed review
      const act1 = ctx.one(TIME_ACTIVITIES, x => `2_l1_act_${x.act}`);
      const c1a = ctx.gen(1, rng => ({ id: `2_l1_ca_${rng.int(1, 12)}_${rng.pick([5, 15, 25, 35, 45])}`, h: rng.int(1, 12), m: rng.pick([5, 15, 25, 35, 45]) }))[0];
      const c1b = ctx.gen(1, rng => ({ id: `2_l1_cb_${rng.int(1, 12)}_${rng.pick([10, 20, 30, 40, 50, 55])}`, h: rng.int(1, 12), m: rng.pick([10, 20, 30, 40, 50, 55]) }))[0];
      const m1 = ctx.rng.pick([45, 55, 60, 75]);
      const w1h = ctx.rng.int(1, 12), w1m = ctx.rng.pick([15, 30, 45]);
      const w1Txt = timeWords(w1h, w1m, ctx.rng);
      const w1Opts = ctx.rng.shuffle([fmtTime(w1h, w1m), fmtTime((w1h % 12) + 1, w1m), fmtTime(w1h, (w1m + 15) % 60)]);
      ctx.rec(1, 1, "Minutes in 1 hour & hours in 1 day", "60 minutes; 24 hours", "");
      ctx.rec(1, 2, `Best unit of time to ${act1.act}`, act1.unit, "");
      ctx.rec(1, 3, `Compare ${m1} minutes and 1 hour`, m1 < 60 ? "<" : m1 === 60 ? "=" : ">", "");
      ctx.rec(1, 4, `Digital time for "${w1Txt}"`, fmtTime(w1h, w1m), "");
      ctx.rec(1, 5, `Read clock (${fmtTime(c1a.h, c1a.m)})`, fmtTime(c1a.h, c1a.m), "");
      ctx.rec(1, 6, `Read clock (${fmtTime(c1b.h, c1b.m)})`, fmtTime(c1b.h, c1b.m), "");

      // L2: 4-cell interactive review (2 interactive clocks + 1 unit comparison + 1 time conversion)
      const l2Clks = ctx.gen(2, rng => {
        const h = rng.int(1, 12), m = rng.pick([5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55]);
        return { id: `2_l2_clk_${h}_${m}`, h, m, dig: fmtTime(h, m), w: timeWords(h, m, rng) };
      });
      const exMin = ctx.rng.pick([10, 15, 20, 25, 30]);
      const act2 = ctx.one(TIME_ACTIVITIES, x => `2_l2_act_${x.act}`);
      ctx.rec(2, 1, `Set clock to ${l2Clks[0].dig}`, l2Clks[0].dig, "");
      ctx.rec(2, 2, `Set clock to "${l2Clks[1].w}"`, l2Clks[1].dig, "");
      ctx.rec(2, 3, `1 hour and ${exMin} minutes = ___ minutes`, `${60 + exMin} minutes`, "");
      ctx.rec(2, 4, `Best unit of time to ${act2.act}`, act2.unit, "");

      // L3: 5 applied mixed problems
      const [n1, n2, n3] = pickNames(ctx.rng, 3);
      const readM = ctx.rng.pick([20, 25, 35, 40, 45]);
      const sleepH = ctx.rng.pick([8, 9, 10]);
      const act3 = ctx.one(TIME_ACTIVITIES, x => `2_l3_act_${x.act}`);
      const badU3 = ctx.rng.pick(TIME_UNITS.filter(u => u !== act3.unit));
      const h3 = ctx.rng.int(1, 11), m3s = ctx.rng.pick([10, 15, 20, 30]), m3a = ctx.rng.pick([10, 15, 20]);
      const h3b = ctx.rng.int(1, 12), m3b = ctx.rng.pick([5, 25, 45, 55]);
      ctx.rec(3, 1, `${n1} practiced ${readM} min. How many more min to make 1 hour?`, `${60 - readM} minutes`, "");
      ctx.rec(3, 2, `${n2} slept ${sleepH} hr. How many hours left in 1 day?`, `${24 - sleepH} hours`, "");
      ctx.rec(3, 3, `${n3} said it takes 4 ${badU3} to ${act3.act}. Better unit?`, act3.unit, "");
      ctx.rec(3, 4, `Time ${m3a} minutes after ${fmtTime(h3, m3s)}`, fmtTime(h3, m3s + m3a), "");
      ctx.rec(3, 5, `Read analog clock (${fmtTime(h3b, m3b)})`, fmtTime(h3b, m3b), "");

      return {
        1: sheet(GRADE, ctx, 1, "Time Review", "Units, Comparisons & 5-Minute Clocks",
          "Answer each time question and read the analog clocks.",
          key => grid([
            qcell(1, `Fill in the key time facts:`, `<div class="qrow">1 hour = ${inp(key, "60", { sm: true })} min</div><div class="qrow">1 day = ${inp(key, "24", { sm: true })} hr</div>`),
            qcell(2, `Best unit of time to <b>${act1.act}</b>:`, choice(key, TIME_UNITS, TIME_UNITS.indexOf(act1.unit))),
            qcell(3, `Compare using <, =, or >.`, `<div class="qrow" style="font-size:13pt"><b>${m1} minutes</b> ${cmp(key, m1 < 60 ? "<" : m1 === 60 ? "=" : ">")} <b>1 hour</b></div>`, true),
            qcell(4, `Which digital time matches <b>${w1Txt}</b>?`, choice(key, w1Opts, w1Opts.indexOf(fmtTime(w1h, w1m)))),
            qcell(5, `Write the time shown:`, `${clockSvg({ h: c1a.h, m: c1a.m, r: 32 })}<div class="qrow">${inp(key, fmtTime(c1a.h, c1a.m), { ph: "h:mm" })}</div>`, true),
            qcell(6, `Write the time shown:`, `${clockSvg({ h: c1b.h, m: c1b.m, r: 32 })}<div class="qrow">${inp(key, fmtTime(c1b.h, c1b.m), { ph: "h:mm" })}</div>`, true)
          ], 2),
          `1 hour = 60 minutes · 1 day = 24 hours · Count by 5s for the minute hand.`),
        2: sheet(GRADE, ctx, 2, "Interactive Clocks & Time Units", "Show Time and Convert Units",
          "Set the clocks in 1–2, then solve 3–4.",
          key => grid([
            qcell(1, `Set the clock to <b>${l2Clks[0].dig}</b>.`, clockSvg({ h: l2Clks[0].h, m: l2Clks[0].m, r: 36, interactive: true, key, step: 5 }), true),
            qcell(2, `Set the clock to <b>${l2Clks[1].w}</b>.`, clockSvg({ h: l2Clks[1].h, m: l2Clks[1].m, r: 36, interactive: true, key, step: 5 }), true),
            qcell(3, `Convert to minutes:`, `<div class="qrow">1 hour and ${exMin} minutes = ${inp(key, String(60 + exMin))} minutes</div>`),
            qcell(4, `Best unit of time to <b>${act2.act}</b>:`, choice(key, TIME_UNITS, TIME_UNITS.indexOf(act2.unit)))
          ], 2),
          `Use +1h / −1h and +5m / −5m to set the analog clocks.`),
        3: sheet(GRADE, ctx, 3, "Applied Time Review", "Solve Real-World Time Problems",
          "Solve each time story problem using 60 min = 1 hr, 24 hr = 1 day, and 5-minute clocks.",
          key => vlist([
            `<div><span class="qn">1)</span> ${n1} practiced reading for ${readM} minutes. How many more minutes until ${n1} has read for 1 full hour?</div><div class="qrow">${inp(key, String(60 - readM))} minutes</div>`,
            `<div><span class="qn">2)</span> ${n2} slept for ${sleepH} hours. How many hours are left in the 24-hour day?</div><div class="qrow">${inp(key, String(24 - sleepH))} hours</div>`,
            `<div><span class="qn">3)</span> ${n3} guessed it takes 4 <b>${badU3}</b> to ${act3.act}. Which unit of time makes more sense?</div>${choice(key, TIME_UNITS, TIME_UNITS.indexOf(act3.unit))}`,
            `<div><span class="qn">4)</span> Art class starts ${m3a} minutes after ${fmtTime(h3, m3s)}. What time does art class start?</div><div class="qrow">${inp(key, fmtTime(h3, m3s + m3a), { ph: "h:mm" })}</div>`,
            `<div class="qrow"><span class="qn">5)</span> Read the clock: ${clockSvg({ h: h3b, m: m3b, r: 28 })} &nbsp; Time: ${inp(key, fmtTime(h3b, m3b), { ph: "h:mm" })}</div>`
          ]),
          `Count forward by 5s on the clock or add/subtract using 60 minutes = 1 hour and 24 hours = 1 day.`)
      };
    }
  });

  // ============================================================================
  // SHARED POOLS FOR 2.MG.3 (Symmetry & Congruent Halves)
  // ============================================================================
  const SYM_INTERACTIVE_SHAPES = [
    { kind: "square", name: "square", symAns: [0, 1, 2, 3], totalText: "4 lines" },
    { kind: "rectangle", name: "rectangle", symAns: [0, 1], totalText: "2 lines (vertical & horizontal)" },
    { kind: "rhombus", name: "rhombus", symAns: [0, 1], totalText: "2 lines (vertical & horizontal)" },
    { kind: "trapezoid", name: "isosceles trapezoid", symAns: [0], totalText: "1 line (vertical)" },
    { kind: "triangle", name: "triangle", symAns: [0], totalText: "vertical guide" },
    { kind: "circle", name: "circle", symAns: [0, 1, 2, 3], totalText: "all 4 shown guides" },
    { kind: "pentagon", name: "pentagon", symAns: [0], totalText: "vertical guide" },
    { kind: "hexagon", name: "hexagon", symAns: [0, 1], totalText: "vertical & horizontal guides" },
    { kind: "octagon", name: "octagon", symAns: [0, 1, 2, 3], totalText: "all 4 shown guides" }
  ];
  const SHAPE_TINTS = ["#eff6ff", "#fef3c7", "#dcfce7", "#fce7f3", "#ede9fe", "#ffedd5"];

  const FOLD_CASES = [
    { kind: "square", mode: "vert", ok: true, desc: "square folded down the middle" },
    { kind: "square", mode: "horiz", ok: true, desc: "square folded across the middle" },
    { kind: "square", mode: "diag1", ok: true, desc: "square folded corner to corner" },
    { kind: "square", mode: "offVert", ok: false, desc: "square folded off-center" },
    { kind: "rectangle", mode: "vert", ok: true, desc: "rectangle folded vertically in half" },
    { kind: "rectangle", mode: "horiz", ok: true, desc: "rectangle folded horizontally in half" },
    { kind: "rectangle", mode: "diagRect", ok: false, desc: "non-square rectangle folded diagonally" },
    { kind: "rectangle", mode: "offVert", ok: false, desc: "rectangle folded off-center" },
    { kind: "circle", mode: "vert", ok: true, desc: "circle folded through the center" },
    { kind: "circle", mode: "horiz", ok: true, desc: "circle folded across the center" },
    { kind: "circle", mode: "diag1", ok: true, desc: "circle folded diagonally through center" },
    { kind: "circle", mode: "offVert", ok: false, desc: "circle folded off-center" },
    { kind: "circle", mode: "offHoriz", ok: false, desc: "circle folded near the top" },
    { kind: "triangle", mode: "vert", ok: true, desc: "triangle folded down the middle" },
    { kind: "triangle", mode: "horiz", ok: false, desc: "triangle folded horizontally" },
    { kind: "triangle", mode: "offVert", ok: false, desc: "triangle folded off-center" },
    { kind: "trapezoid", mode: "vert", ok: true, desc: "trapezoid folded vertically" },
    { kind: "trapezoid", mode: "horiz", ok: false, desc: "trapezoid folded horizontally" },
    { kind: "rhombus", mode: "vert", ok: true, desc: "rhombus folded vertically" },
    { kind: "rhombus", mode: "horiz", ok: true, desc: "rhombus folded horizontally" },
    { kind: "heart", mode: "vert", ok: true, desc: "heart folded vertically" },
    { kind: "heart", mode: "horiz", ok: false, desc: "heart folded horizontally" },
    { kind: "arrow", mode: "horiz", ok: true, desc: "arrow folded horizontally" },
    { kind: "arrow", mode: "vert", ok: false, desc: "arrow folded vertically" },
    { kind: "parallelogram", mode: "vert", ok: false, desc: "parallelogram folded vertically" },
    { kind: "parallelogram", mode: "horiz", ok: false, desc: "parallelogram folded horizontally" }
  ];

  const SYM_FIGURES_POOL = [
    { kind: "circle", label: "Circle", sym: true },
    { kind: "square", label: "Square", sym: true },
    { kind: "rectangle", label: "Rectangle", sym: true },
    { kind: "triangle", label: "Isosceles Triangle", sym: true },
    { kind: "trapezoid", label: "Isosceles Trapezoid", sym: true },
    { kind: "rhombus", label: "Rhombus", sym: true },
    { kind: "heart", label: "Heart", sym: true },
    { kind: "arrow", label: "Arrow", sym: true },
    { kind: "star4", label: "4-Point Star", sym: true },
    { kind: "house", label: "House Shape", sym: true },
    { kind: "parallelogram", label: "Slanted Parallelogram", sym: false },
    { kind: "Lshape", label: "L-Shape", sym: false },
    { kind: "scalene", label: "Scalene Triangle", sym: false },
    { kind: "flag", label: "Flag Shape", sym: false }
  ];

  function makeMirrorPattern(rng, rows = 4, halfCols = 3) {
    // Pick 4 to 6 squares on left half, ensuring at least one square touches the center mirror line
    const total = rows * halfCols;
    const target = rng.int(4, 6);
    const chosen = new Set();
    // Touch mirror line (c = halfCols - 1) at 1 or 2 rows
    chosen.add(rng.int(0, rows - 1) * halfCols + (halfCols - 1));
    chosen.add(rng.int(0, rows - 1) * halfCols + (halfCols - 1));
    while (chosen.size < target) {
      chosen.add(rng.int(0, total - 1));
    }
    return chosen;
  }

  // ---------------------------------------------------------------- 2.MG.3.a
  register({
    code: "2.MG.3.a",
    strand: "MG",
    title: "Identify & Draw Lines of Symmetry",
    levels: ["Draw Lines of Symmetry", "Test Fold Lines & Draw", "Count & Reason About Symmetry"],
    build(ctx) {
      // L1: 6 interactive symmetry-drawing shapes
      const l1 = ctx.fresh(SYM_INTERACTIVE_SHAPES, 6, s => `3a_l1_${s.kind}`).map((s, i) => ({
        ...s, fill: ctx.rng.pick(SHAPE_TINTS)
      }));
      l1.forEach((p, i) => ctx.rec(1, i + 1, `Draw symmetry lines on the ${p.name}.`, p.totalText, `Indices: [${p.symAns.join(",")}]`));

      // L2: 3 interactive shapeSvg + 3 fold-line Yes/No checks
      const l2Sym = ctx.fresh(SYM_INTERACTIVE_SHAPES, 3, s => `3a_l2s_${s.kind}`).map(s => ({
        ...s, fill: ctx.rng.pick(SHAPE_TINTS)
      }));
      const l2Fold = ctx.gen(3, (rng, idx) => {
        const wantOk = idx === 0 ? true : idx === 1 ? false : rng.pick([true, false]);
        const c = rng.pick(FOLD_CASES.filter(f => f.ok === wantOk));
        return { id: `3a_l2f_${c.kind}_${c.mode}`, ...c, fill: rng.pick(SHAPE_TINTS) };
      });
      l2Sym.forEach((p, i) => ctx.rec(2, i + 1, `Click all shown lines of symmetry on the ${p.name}.`, p.totalText, ""));
      l2Fold.forEach((p, i) => ctx.rec(2, 4 + i, `Is the dashed line on the ${p.desc} a line of symmetry?`, p.ok ? "Yes" : "No", ""));

      // L3: 2 interactive shapeSvg + 3 symmetry counting/reasoning questions
      const l3Sym = ctx.fresh(SYM_INTERACTIVE_SHAPES.filter(s => ["square", "rectangle", "rhombus", "trapezoid"].includes(s.kind)), 2, s => `3a_l3s_${s.kind}`);
      const l3ReasonPool = [
        { q: "How many lines of symmetry does a <b>square</b> have?", ans: "4", kind: "inp", unit: "lines" },
        { q: "How many lines of symmetry does a <b>non-square rectangle</b> have?", ans: "2", kind: "inp", unit: "lines" },
        { q: "How many lines of symmetry does an <b>isosceles trapezoid</b> have?", ans: "1", kind: "inp", unit: "line" },
        { q: "Which plane figure has <b>more</b> lines of symmetry: a square or a non-square rectangle?", opts: ["Square (4 lines)", "Rectangle (2 lines)", "They have the same"], ansIdx: 0, kind: "choice" },
        { q: "Why is a diagonal line <b>NOT</b> a line of symmetry for a non-square rectangle?", opts: ["The corners do not match when folded", "It has 4 sides", "Rectangles have no symmetry"], ansIdx: 0, kind: "choice" },
        { q: "Which plane figure has <b>countless (many)</b> lines of symmetry through its center?", opts: ["Circle", "Trapezoid", "Rectangle"], ansIdx: 0, kind: "choice" }
      ];
      const l3R = ctx.fresh(l3ReasonPool, 4, x => `3a_l3r_${x.q.slice(0, 24)}`);
      l3Sym.forEach((p, i) => ctx.rec(3, i + 1, `Draw lines of symmetry on the ${p.name}.`, p.totalText, ""));
      l3R.forEach((p, i) => ctx.rec(3, 3 + i, p.q.replace(/<[^>]+>/g, ""), p.kind === "inp" ? `${p.ans} ${p.unit}` : p.opts[p.ansIdx], ""));

      return {
        1: sheet(GRADE, ctx, 1, "Draw Lines of Symmetry", "Interactive Symmetry Lines",
          "Click the gray dots around each shape to draw every shown line of symmetry.",
          key => grid(l1.map((p, i) => qcell(i + 1, `Draw all shown lines of symmetry on the <b>${p.name}</b>.`,
            shapeSvg(p.kind, { size: 78, fill: p.fill, symInteractive: true, symAns: p.symAns, key }), true)), 2),
          `A <b>line of symmetry</b> folds a shape into two matching halves. Click a gray dot to toggle a line!`),
        2: sheet(GRADE, ctx, 2, "Test & Draw Lines of Symmetry", "Verify Fold Lines",
          "Click the dots to draw symmetry lines (1–3). Decide if each dashed line is a line of symmetry (4–6).",
          key => grid([
            ...l2Sym.map((p, i) => qcell(i + 1, `Click every shown line of symmetry (${p.name}).`,
              shapeSvg(p.kind, { size: 74, fill: p.fill, symInteractive: true, symAns: p.symAns, key }), true)),
            ...l2Fold.map((p, i) => qcell(4 + i, `Is the dashed line a line of symmetry?`,
              `${foldSvg(p.kind, p.mode, { size: 68, fill: p.fill })}${choice(key, ["Yes", "No"], p.ok ? 0 : 1)}`, true))
          ], 2),
          `Test a fold line in your mind: do both sides match edge-to-edge with no overhang?`),
        3: sheet(GRADE, ctx, 3, "Symmetry Counting & Reasoning", "Explore Lines of Symmetry",
          "Draw the lines of symmetry for 1–2, then answer the reasoning questions in 3–6.",
          key => grid([
            ...l3Sym.map((p, i) => qcell(i + 1, `Draw every line of symmetry on this <b>${p.name}</b>.`,
              shapeSvg(p.kind, { size: 74, fill: "#eff6ff", symInteractive: true, symAns: p.symAns, key }), true)),
            ...l3R.map((p, i) => qcell(3 + i, p.q,
              p.kind === "inp" ? `<div class="qrow">${inp(key, p.ans)} ${p.unit}</div>` : choice(key, p.opts, p.ansIdx)))
          ], 2),
          `Square = <b>4</b> lines · Non-square rectangle = <b>2</b> lines · Circle = <b>many</b> lines through the center.`)
      };
    }
  });

  // ---------------------------------------------------------------- 2.MG.3.b
  register({
    code: "2.MG.3.b",
    strand: "MG",
    title: "Identify & Create Symmetric Figures",
    levels: ["Symmetric or Not?", "Create Symmetric Designs", "Find & Build Symmetric Figures"],
    build(ctx) {
      // L1: 6 distinct figures — 3 symmetric, 3 non-symmetric
      const symPics = ctx.fresh(SYM_FIGURES_POOL.filter(f => f.sym), 3, f => `3b_l1s_${f.kind}`);
      const nonPics = ctx.fresh(SYM_FIGURES_POOL.filter(f => !f.sym), 3, f => `3b_l1n_${f.kind}`);
      const l1Final = ctx.rng.shuffle([...symPics, ...nonPics]).map(f => ({ ...f, fill: ctx.rng.pick(SHAPE_TINTS) }));
      l1Final.forEach((p, i) => ctx.rec(1, i + 1, `Does the ${p.label} have at least one line of symmetry?`, p.sym ? "Yes, symmetric" : "No, not symmetric", ""));

      // L2: 4 interactive mirror-grid puzzles (2×2 grid)
      const l2 = ctx.gen(4, rng => {
        const set = makeMirrorPattern(rng, 4, 3);
        const keyStr = [...set].sort((a, b) => a - b).join("-");
        return { id: `3b_l2_grid_${keyStr}`, leftSet: set, count: set.size };
      });
      l2.forEach((p, i) => ctx.rec(2, i + 1, `Complete the symmetric figure across the dashed line (${p.count} squares).`, `Mirror ${p.count} squares`, "Interactive shade grid"));

      // L3: 2 multi-select symmetric figure identification (letters / shapes) + 2 mirror grids
      const SYM_LETTERS = ["A", "H", "M", "T", "V", "W", "X", "O", "U", "Y"];
      const ASYM_LETTERS = ["F", "G", "J", "L", "N", "P", "R", "S", "Z"];
      const l3Multi = ctx.gen(2, (rng, idx) => {
        if (idx === 0) {
          const good = rng.shuffle(SYM_LETTERS).slice(0, 2);
          const bad = rng.shuffle(ASYM_LETTERS).slice(0, 2);
          const all = rng.shuffle([...good.map(x => ({ t: x, ok: true })), ...bad.map(x => ({ t: x, ok: false }))]);
          const ansIdxs = all.map((x, i) => x.ok ? i : -1).filter(i => i >= 0);
          return {
            id: `3b_l3_let_${good.join("")}_${bad.join("")}`,
            q: `Select <b>ALL</b> block letters that have at least one line of symmetry:`,
            opts: all.map(x => `<span style="font-family:Arial,sans-serif;font-weight:700;font-size:14pt">${x.t}</span>`),
            ansIdxs,
            ansText: all.filter(x => x.ok).map(x => x.t).join(", ")
          };
        }
        const good = rng.shuffle(SYM_FIGURES_POOL.filter(f => f.sym)).slice(0, 2);
        const bad = rng.shuffle(SYM_FIGURES_POOL.filter(f => !f.sym)).slice(0, 2);
        const all = rng.shuffle([...good, ...bad]);
        const ansIdxs = all.map((x, i) => x.sym ? i : -1).filter(i => i >= 0);
        return {
          id: `3b_l3_sh_${good.map(x => x.kind).join("")}_${bad.map(x => x.kind).join("")}`,
          q: `Select <b>ALL</b> shapes that have at least one line of symmetry:`,
          opts: all.map(x => x.label),
          ansIdxs,
          ansText: all.filter(x => x.sym).map(x => x.label).join(", ")
        };
      });
      const l3Grids = ctx.gen(2, rng => {
        const set = makeMirrorPattern(rng, 4, 3);
        const keyStr = [...set].sort((a, b) => a - b).join("-");
        return { id: `3b_l3_g_${keyStr}`, leftSet: set, count: set.size };
      });
      l3Multi.forEach((p, i) => ctx.rec(3, i + 1, p.q.replace(/<[^>]+>/g, ""), p.ansText, "Select all"));
      l3Grids.forEach((p, i) => ctx.rec(3, 3 + i, `Mirror the ${p.count}-square design across the line of symmetry.`, `Mirror ${p.count} squares`, "Interactive shade grid"));

      return {
        1: sheet(GRADE, ctx, 1, "Symmetric Figures", "Identify Figures with Symmetry",
          "Decide whether each figure has at least one line of symmetry.",
          key => grid(l1Final.map((p, i) => qcell(i + 1, `Does this figure have a line of symmetry?`,
            `${foldSvg(p.kind, "none", { size: 68, fill: p.fill })}${choice(key, ["Yes, symmetric", "No, not symmetric"], p.sym ? 0 : 1)}`, true)), 2),
          `A figure is <b>symmetric</b> if you can fold it so both halves match exactly.`),
        2: sheet(GRADE, ctx, 2, "Create Symmetric Figures", "Interactive Mirror Grids",
          "Click squares on the right side of the red dashed line to make each design symmetric!",
          key => grid(l2.map((p, i) => qcell(i + 1, `Shade the mirror image on the right side.`,
            symGridSvg(4, 3, p.leftSet, key, { cs: 21 }), true)), 2),
          `Count how far each blue square is from the red line, then click the matching square on the opposite side.`),
        3: sheet(GRADE, ctx, 3, "Find & Build Symmetric Figures", "Select All & Mirror Designs",
          "Select ALL symmetric figures in 1–2, then click squares to complete the symmetric designs in 3–4.",
          key => grid([
            ...l3Multi.map((p, i) => qcell(i + 1, p.q, choice(key, p.opts, p.ansIdxs, true))),
            ...l3Grids.map((p, i) => qcell(3 + i, `Complete the symmetric design across the red line.`,
              symGridSvg(4, 3, p.leftSet, key, { cs: 19 }), true))
          ], 2),
          `Both sides of a symmetric figure are exact mirror images of each other.`)
      };
    }
  });

  // ---------------------------------------------------------------- 2.MG.3.c
  register({
    code: "2.MG.3.c",
    strand: "MG",
    title: "Congruent Symmetric Halves",
    levels: ["Are the Halves Congruent?", "Vocabulary & Fold Verification", "Congruence & Symmetry Reasoning"],
    build(ctx) {
      // L1: 6 fold pictures asking if the two halves are congruent
      const yesFolds = ctx.fresh(FOLD_CASES.filter(f => f.ok), 3, f => `3c_l1y_${f.kind}_${f.mode}`);
      const noFolds = ctx.fresh(FOLD_CASES.filter(f => !f.ok), 3, f => `3c_l1n_${f.kind}_${f.mode}`);
      const l1 = ctx.rng.shuffle([...yesFolds, ...noFolds]).map(f => ({ ...f, fill: ctx.rng.pick(SHAPE_TINTS) }));
      l1.forEach((p, i) => ctx.rec(1, i + 1, `Are the two parts of the ${p.desc} congruent symmetric halves?`, p.ok ? "Yes, congruent" : "No, not congruent", ""));

      // L2: 4 fold verification items + 2 congruent vocabulary questions
      const l2Folds = ctx.rng.shuffle([
        ...ctx.fresh(FOLD_CASES.filter(f => f.ok), 2, f => `3c_l2y_${f.kind}_${f.mode}`),
        ...ctx.fresh(FOLD_CASES.filter(f => !f.ok), 2, f => `3c_l2n_${f.kind}_${f.mode}`)
      ]).map(f => ({ ...f, fill: ctx.rng.pick(SHAPE_TINTS) }));
      const l2Vocab = ctx.gen(2, (rng, idx) => {
        if (idx === 0) {
          return {
            id: `3c_l2v_0_${rng.int(1, 99)}`,
            q: `Two parts that have the <b>same shape and the same size</b> are called:`,
            opts: ["congruent", "curved", "solid"], ansIdx: 0, ansText: "congruent"
          };
        }
        const sh = rng.pick([
          { q: `When you fold a square along a line of symmetry, the two halves are:`, opts: ["congruent", "different sizes", "not equal"], ansIdx: 0 },
          { q: `If one side of a fold is smaller than the other side, the two parts are:`, opts: ["congruent", "NOT congruent"], ansIdx: 1 },
          { q: `A line of symmetry divides a shape into two ___ halves.`, opts: ["congruent", "unequal", "round"], ansIdx: 0 }
        ]);
        return { id: `3c_l2v_1_${sh.q.slice(0, 20)}`, ...sh, ansText: sh.opts[sh.ansIdx] };
      });
      l2Folds.forEach((p, i) => ctx.rec(2, i + 1, `Do the two halves of the ${p.desc} have the same shape and size (congruent)?`, p.ok ? "Yes, same shape & size" : "No, they do not match", ""));
      l2Vocab.forEach((p, i) => ctx.rec(2, 5 + i, p.q.replace(/<[^>]+>/g, ""), p.ansText, ""));

      // L3: 5 reasoning stories about folding shapes into congruent halves
      const l3Pool = [
        { q: `folded a paper square straight down the middle vertically. What two congruent shapes did they make?`, opts: ["Two congruent rectangles", "Two circles", "Two different-sized squares"], ansIdx: 0 },
        { q: `folded a square corner-to-corner along a diagonal. What two congruent shapes did they make?`, opts: ["Two congruent triangles", "Two rectangles", "Two circles"], ansIdx: 0 },
        { q: `folded a circle straight through the center. Are the two half-circles congruent?`, opts: ["Yes — same shape and same size", "No — one is bigger"], ansIdx: 0 },
        { q: `cut a rectangle off-center so one piece is wide and one piece is thin. Are the two pieces congruent?`, opts: ["Yes, congruent", "No — they are not the same size"], ansIdx: 1 },
        { q: `folded an isosceles trapezoid horizontally from top to bottom. Why is that NOT a line of symmetry?`, opts: ["The top and bottom halves are not congruent", "It has 4 corners", "Trapezoids are 3D"], ansIdx: 0 },
        { q: `folded a heart down the vertical center line. Why are the two halves congruent?`, opts: ["They have the exact same shape and size when folded", "One side is taller", "Hearts have 4 sides"], ansIdx: 0 },
        { q: `folded a non-square rectangle from corner to corner diagonally. Do the corners line up?`, opts: ["Yes, always", "No — the edges hang over, so it is not a line of symmetry"], ansIdx: 1 }
      ];
      const l3 = ctx.fresh(l3Pool, 5, x => `3c_l3_${x.q.slice(0, 22)}`).map(p => ({ ...p, name: ctx.rng.pick(NAMES) }));
      l3.forEach((p, i) => ctx.rec(3, i + 1, `${p.name} ${p.q}`, p.opts[p.ansIdx], ""));

      return {
        1: sheet(GRADE, ctx, 1, "Congruent Symmetric Halves", "Same Shape and Same Size",
          "Look at each dashed fold line. Decide if the two halves are congruent (same shape and same size).",
          key => grid(l1.map((p, i) => qcell(i + 1, `Are the two halves congruent?`,
            `${foldSvg(p.kind, p.mode, { size: 68, fill: p.fill })}${choice(key, ["Yes, congruent", "No, not congruent"], p.ok ? 0 : 1)}`, true)), 2),
          `<b>Congruent</b> means two parts have the <b>same shape and the same size</b>.`),
        2: sheet(GRADE, ctx, 2, "Verify Congruent Halves", "Check Symmetry & Vocabulary",
          "Check whether each fold creates matching congruent halves (1–4), then answer 5–6.",
          key => grid([
            ...l2Folds.map((p, i) => qcell(i + 1, `Do both halves match when folded?`,
              `${foldSvg(p.kind, p.mode, { size: 64, fill: p.fill })}${choice(key, ["Yes, same shape & size", "No, they do not match"], p.ok ? 0 : 1)}`, true)),
            ...l2Vocab.map((p, i) => qcell(5 + i, p.q, choice(key, p.opts, p.ansIdx)))
          ], 2),
          `Every line of symmetry splits a figure into two <b>congruent</b> halves.`),
        3: sheet(GRADE, ctx, 3, "Symmetry & Congruence Reasoning", "Explain Congruent Halves",
          "Read each paper-folding story and choose the best explanation.",
          key => vlist(l3.map((p, i) => `<div><span class="qn">${i + 1})</span> ${p.name} ${p.q}</div>${choice(key, p.opts, p.ansIdx)}`)),
          `Congruent halves fit directly on top of each other when folded along a line of symmetry.`)
      };
    }
  });

  // ---------------------------------------------------------------- 2.MG.3 (Parent)
  register({
    code: "2.MG.3",
    strand: "MG",
    title: "Symmetry & Congruent Halves Review",
    parent: ["2.MG.3.a", "2.MG.3.b", "2.MG.3.c"],
    levels: ["Draw, Identify & Check Halves", "Interactive Symmetry Lab", "Symmetry Reasoning"],
    build(ctx) {
      // L1: 2 symInteractive + 2 symmetric Yes/No + 2 congruent halves Yes/No
      const s1 = ctx.fresh(SYM_INTERACTIVE_SHAPES, 2, s => `3_l1s_${s.kind}`);
      const fig1 = [
        ctx.one(SYM_FIGURES_POOL.filter(f => f.sym), f => `3_l1fy_${f.kind}`),
        ctx.one(SYM_FIGURES_POOL.filter(f => !f.sym), f => `3_l1fn_${f.kind}`)
      ];
      const fld1 = [
        ctx.one(FOLD_CASES.filter(f => f.ok), f => `3_l1cy_${f.kind}_${f.mode}`),
        ctx.one(FOLD_CASES.filter(f => !f.ok), f => `3_l1cn_${f.kind}_${f.mode}`)
      ];
      ctx.rec(1, 1, `Draw lines of symmetry on the ${s1[0].name}`, s1[0].totalText, "");
      ctx.rec(1, 2, `Draw lines of symmetry on the ${s1[1].name}`, s1[1].totalText, "");
      ctx.rec(1, 3, `Is the ${fig1[0].label} symmetric?`, "Yes", "");
      ctx.rec(1, 4, `Is the ${fig1[1].label} symmetric?`, "No", "");
      ctx.rec(1, 5, `Are the halves of the ${fld1[0].desc} congruent?`, "Yes, congruent", "");
      ctx.rec(1, 6, `Are the halves of the ${fld1[1].desc} congruent?`, "No, not congruent", "");

      // L2: 2 symInteractive + 2 symGridSvg mirror grids
      const s2 = ctx.fresh(SYM_INTERACTIVE_SHAPES, 2, s => `3_l2s_${s.kind}`);
      const g2 = ctx.gen(2, rng => {
        const set = makeMirrorPattern(rng, 4, 3);
        return { id: `3_l2g_${[...set].sort((a, b) => a - b).join("-")}`, leftSet: set, count: set.size };
      });
      ctx.rec(2, 1, `Draw lines of symmetry on the ${s2[0].name}`, s2[0].totalText, "");
      ctx.rec(2, 2, `Draw lines of symmetry on the ${s2[1].name}`, s2[1].totalText, "");
      ctx.rec(2, 3, `Complete symmetric mirror grid (${g2[0].count} squares)`, `Mirror ${g2[0].count} squares`, "");
      ctx.rec(2, 4, `Complete symmetric mirror grid (${g2[1].count} squares)`, `Mirror ${g2[1].count} squares`, "");

      // L3: 4 mixed applied questions (2×2 grid)
      const [nA, nB] = pickNames(ctx.rng, 2);
      const s3 = ctx.one(SYM_INTERACTIVE_SHAPES.filter(s => ["square", "rectangle", "rhombus"].includes(s.kind)), s => `3_l3s_${s.kind}`);
      const f3 = ctx.one(FOLD_CASES.filter(f => !f.ok), f => `3_l3f_${f.kind}_${f.mode}`);
      const g3 = makeMirrorPattern(ctx.rng, 4, 3);
      ctx.rec(3, 1, `Draw all shown lines of symmetry on the ${s3.name}`, s3.totalText, "");
      ctx.rec(3, 2, `Complete the symmetric design (${g3.size} squares)`, `Mirror ${g3.size} squares`, "");
      ctx.rec(3, 3, `Are the two halves of the ${f3.desc} congruent symmetric halves?`, "No", "");
      ctx.rec(3, 4, `${nA} says congruent means same shape and same size. True or False?`, "True", "");

      return {
        1: sheet(GRADE, ctx, 1, "Symmetry & Congruence Review", "Draw, Identify & Check Halves",
          "Draw symmetry lines (1–2), identify symmetric shapes (3–4), and check congruent halves (5–6).",
          key => grid([
            qcell(1, `Draw symmetry lines (${s1[0].name}).`, shapeSvg(s1[0].kind, { size: 70, symInteractive: true, symAns: s1[0].symAns, key }), true),
            qcell(2, `Draw symmetry lines (${s1[1].name}).`, shapeSvg(s1[1].kind, { size: 70, symInteractive: true, symAns: s1[1].symAns, key }), true),
            qcell(3, `Is this shape symmetric?`, `${foldSvg(fig1[0].kind, "none", { size: 62 })}${choice(key, ["Yes", "No"], 0)}`, true),
            qcell(4, `Is this shape symmetric?`, `${foldSvg(fig1[1].kind, "none", { size: 62 })}${choice(key, ["Yes", "No"], 1)}`, true),
            qcell(5, `Are the two halves congruent?`, `${foldSvg(fld1[0].kind, fld1[0].mode, { size: 62 })}${choice(key, ["Yes, congruent", "No, not congruent"], 0)}`, true),
            qcell(6, `Are the two halves congruent?`, `${foldSvg(fld1[1].kind, fld1[1].mode, { size: 62 })}${choice(key, ["Yes, congruent", "No, not congruent"], 1)}`, true)
          ], 2),
          `A line of symmetry creates two <b>congruent</b> (same shape and same size) halves.`),
        2: sheet(GRADE, ctx, 2, "Interactive Symmetry Lab", "Draw Lines & Build Mirror Designs",
          "Click the gray dots to draw symmetry lines (1–2), then click grid squares to mirror each design (3–4).",
          key => grid([
            qcell(1, `Draw all shown lines of symmetry (${s2[0].name}).`, shapeSvg(s2[0].kind, { size: 78, symInteractive: true, symAns: s2[0].symAns, key }), true),
            qcell(2, `Draw all shown lines of symmetry (${s2[1].name}).`, shapeSvg(s2[1].kind, { size: 78, symInteractive: true, symAns: s2[1].symAns, key }), true),
            qcell(3, `Shade the mirror half on the right.`, symGridSvg(4, 3, g2[0].leftSet, key, { cs: 20 }), true),
            qcell(4, `Shade the mirror half on the right.`, symGridSvg(4, 3, g2[1].leftSet, key, { cs: 20 }), true)
          ], 2),
          `Both halves across a line of symmetry match square-for-square!`),
        3: sheet(GRADE, ctx, 3, "Symmetry Challenge", "Combine All Symmetry Skills",
          "Complete each symmetry and congruence challenge.",
          key => grid([
            qcell(1, `Draw every line of symmetry (${s3.name}).`, shapeSvg(s3.kind, { size: 74, symInteractive: true, symAns: s3.symAns, key }), true),
            qcell(2, `Mirror the shaded squares across the red line.`, symGridSvg(4, 3, g3, key, { cs: 19 }), true),
            qcell(3, `Does this fold make two congruent symmetric halves?`, `${foldSvg(f3.kind, f3.mode, { size: 64 })}${choice(key, ["Yes", "No"], 1)}`, true),
            qcell(4, `${nA} says two symmetric halves are always <b>congruent</b> (same shape and same size). Is ${nA} right?`, choice(key, ["True", "False"], 0))
          ], 2),
          `Symmetric halves are always congruent — they match completely when folded.`)
      };
    }
  });

  // ============================================================================
  // SHARED POOLS FOR 2.MG.4 (Plane vs Solid Figures: Circle/Sphere, Square/Cube, Rect/Prism)
  // ============================================================================
  const REAL_SOLIDS = [
    { obj: "a basketball", solid: "Sphere", kind: "sphere", face: "No flat face" },
    { obj: "a globe", solid: "Sphere", kind: "sphere", face: "No flat face" },
    { obj: "a marble", solid: "Sphere", kind: "sphere", face: "No flat face" },
    { obj: "a tennis ball", solid: "Sphere", kind: "sphere", face: "No flat face" },
    { obj: "an orange", solid: "Sphere", kind: "sphere", face: "No flat face" },
    { obj: "a soccer ball", solid: "Sphere", kind: "sphere", face: "No flat face" },
    { obj: "a bowling ball", solid: "Sphere", kind: "sphere", face: "No flat face" },
    { obj: "a number cube (die)", solid: "Cube", kind: "cube", face: "Square" },
    { obj: "an alphabet block", solid: "Cube", kind: "cube", face: "Square" },
    { obj: "a Rubik's cube", solid: "Cube", kind: "cube", face: "Square" },
    { obj: "an ice cube", solid: "Cube", kind: "cube", face: "Square" },
    { obj: "a square tissue box", solid: "Cube", kind: "cube", face: "Square" },
    { obj: "a square gift box", solid: "Cube", kind: "cube", face: "Square" },
    { obj: "a cereal box", solid: "Rectangular prism", kind: "prism", face: "Rectangle" },
    { obj: "a shoebox", solid: "Rectangular prism", kind: "prism", face: "Rectangle" },
    { obj: "a brick", solid: "Rectangular prism", kind: "prism", face: "Rectangle" },
    { obj: "a hardcover book", solid: "Rectangular prism", kind: "prism", face: "Rectangle" },
    { obj: "a rectangular fish tank", solid: "Rectangular prism", kind: "prism", face: "Rectangle" },
    { obj: "a stick of butter", solid: "Rectangular prism", kind: "prism", face: "Rectangle" },
    { obj: "a long tissue box", solid: "Rectangular prism", kind: "prism", face: "Rectangle" }
  ];
  const SOLIDS_LIST = ["Sphere", "Cube", "Rectangular prism"];
  const FACE_OPTS = ["Square", "Rectangle", "Circle", "No flat face"];

  // ---------------------------------------------------------------- 2.MG.4.a
  register({
    code: "2.MG.4.a",
    strand: "MG",
    title: "Traced Faces of 3D Solids",
    levels: ["Identify Traced 2D Faces", "Match Objects to Traced Faces", "Traced Face Puzzles"],
    build(ctx) {
      // L1: 6 traced-face problems (3 shapeSvg solids + 3 real-world solids)
      const l1Visual = [
        { q: `Trace one flat face of this <b>cube</b>. What 2D shape do you draw?`, svg: shapeSvg("cube", { size: 64 }), ans: "Square" },
        { q: `Trace the long front face of this <b>rectangular prism</b>. What 2D shape do you draw?`, svg: shapeSvg("prism", { size: 64 }), ans: "Rectangle" },
        { q: `Try to trace a flat face of this <b>sphere</b>. What happens?`, svg: shapeSvg("sphere", { size: 64 }), ans: "No flat face" }
      ];
      const l1Real = [
        ctx.one(REAL_SOLIDS.filter(x => x.solid === "Cube"), x => `4a_l1c_${x.obj}`),
        ctx.one(REAL_SOLIDS.filter(x => x.solid === "Rectangular prism"), x => `4a_l1p_${x.obj}`),
        ctx.one(REAL_SOLIDS.filter(x => x.solid === "Sphere"), x => `4a_l1s_${x.obj}`)
      ].map(x => ({
        q: `${ctx.rng.pick(NAMES)} sets <b>${x.obj}</b> on paper and tries to trace a flat face. What 2D shape is traced?`,
        svg: "",
        ans: x.face
      }));
      const l1All = ctx.rng.shuffle([...l1Visual, ...l1Real]);
      l1All.forEach((p, i) => ctx.rec(1, i + 1, p.q.replace(/<[^>]+>/g, ""), p.ans, ""));

      // L2: 4-pair match + 2 face-counting questions
      const mCube = ctx.one(REAL_SOLIDS.filter(x => x.solid === "Cube"), x => `4a_l2c_${x.obj}`);
      const mPrism = ctx.one(REAL_SOLIDS.filter(x => x.solid === "Rectangular prism"), x => `4a_l2p_${x.obj}`);
      const mSphere = ctx.one(REAL_SOLIDS.filter(x => x.solid === "Sphere"), x => `4a_l2s_${x.obj}`);
      const l2Left = [
        `${shapeSvg("cube", { size: 46 })} Cube`,
        `${shapeSvg("prism", { size: 46 })} Rectangular prism`,
        `Flat face of ${mCube.obj}`,
        `${mSphere.obj[0].toUpperCase() + mSphere.obj.slice(1)}`
      ];
      const l2RightRaw = [
        `${shapeSvg("square", { size: 42 })} Square face`,
        `${shapeSvg("rectangle", { size: 42 })} Rectangle face`,
        `6 congruent square faces`,
        `Curved surface (no flat face)`
      ];
      const p2Ord = ctx.rng.shuffle([0, 1, 2, 3]);
      const l2Right = p2Ord.map(i => l2RightRaw[i]);
      const l2Perm = [0, 1, 2, 3].map(i => p2Ord.indexOf(i));
      ctx.rec(2, 1, "Cube traced face", "Square face", "");
      ctx.rec(2, 2, "Rectangular prism traced face", "Rectangle face", "");
      ctx.rec(2, 3, `Flat faces of ${mCube.obj}`, "6 congruent square faces", "");
      ctx.rec(2, 4, `${mSphere.obj}`, "Curved surface (no flat face)", "");

      const l2Extra = [
        { q: `If you trace every face of a <b>cube</b>, how many squares will you draw?`, ans: "6", unit: "squares" },
        { q: `If you trace every face of a <b>${mPrism.obj.replace(/^a |^an /, "")}</b>, how many flat faces will you trace in all?`, ans: "6", unit: "faces" }
      ];
      l2Extra.forEach((p, i) => ctx.rec(2, 5 + i, p.q.replace(/<[^>]+>/g, ""), `${p.ans} ${p.unit}`, ""));

      // L3: 5 traced-face riddle/reasoning items
      const l3Pool = [
        { q: `traced all 6 faces of a wooden solid and got 6 identical squares. Which solid did they trace?`, opts: SOLIDS_LIST, ansIdx: 1 },
        { q: `traced the faces of a box and drew long rectangles. Which solid did they trace?`, opts: SOLIDS_LIST, ansIdx: 2 },
        { q: `tried to trace a flat face of a soccer ball on paper, but it rolled away. Why couldn't they trace a flat face?`, opts: ["A sphere has only a curved surface and 0 flat faces", "A sphere has 6 square faces", "A sphere has 12 edges"], ansIdx: 0 },
        { q: `traced one end of a stick of butter and got a square, then traced a long side and got a rectangle. Which solid is it?`, opts: SOLIDS_LIST, ansIdx: 2 },
        { q: `Can you trace a <b>circle</b> by tracing a flat face of a cube?`, opts: ["Yes", "No — every face of a cube is a square"], ansIdx: 1 },
        { q: `How are the traced faces of a cube and a rectangular prism alike?`, opts: ["Both solids have 6 flat faces", "Both solids have circular faces", "Neither solid has flat faces"], ansIdx: 0 }
      ];
      const l3 = ctx.fresh(l3Pool, 5, x => `4a_l3_${x.q.slice(0, 24)}`).map(p => ({ ...p, name: ctx.rng.pick(NAMES) }));
      l3.forEach((p, i) => {
        const txt = p.q.startsWith("Can ") || p.q.startsWith("How ") ? p.q : `${p.name} ${p.q}`;
        ctx.rec(3, i + 1, txt.replace(/<[^>]+>/g, ""), p.opts[p.ansIdx], "");
      });

      return {
        1: sheet(GRADE, ctx, 1, "Traced Faces of Solids", "Relate 3D Faces to 2D Shapes",
          "Imagine placing each 3D solid flat on paper and tracing around its bottom face.",
          key => grid(l1All.map((p, i) => qcell(i + 1, p.q, `${p.svg}${choice(key, FACE_OPTS, FACE_OPTS.indexOf(p.ans))}`, !!p.svg)), 2),
          `Cube faces trace <b>squares</b> · Rectangular prism faces trace <b>rectangles</b> · Spheres have <b>no flat faces</b>.`),
        2: sheet(GRADE, ctx, 2, "Match Solids to Traced Faces", "Faces of Cubes, Prisms, and Spheres",
          "Connect each solid or object (1–4) to its matching face description, then answer 5–6.",
          key => `${match(key, l2Left, l2Right, l2Perm)}` +
            `<div class="part">Part B <span class="pd">Count traced faces</span></div>` +
            grid(l2Extra.map((p, i) => qcell(5 + i, p.q, `<div class="qrow">${inp(key, p.ans)} ${p.unit}</div>`)), 2),
          `Every cube and rectangular prism has <b>6 flat faces</b>.`),
        3: sheet(GRADE, ctx, 3, "Traced Face Puzzles", "Deduce the 3D Solid from Its Faces",
          "Use the traced-face clues to answer each question.",
          key => vlist(l3.map((p, i) => {
            const txt = p.q.startsWith("Can ") || p.q.startsWith("How ") ? p.q : `${p.name} ${p.q}`;
            return `<div><span class="qn">${i + 1})</span> ${txt}</div>${choice(key, p.opts, p.ansIdx)}`;
          })),
          `All 6 faces of a <b>cube</b> are congruent squares. A <b>rectangular prism</b> has 6 rectangular faces.`)
      };
    }
  });

  // ---------------------------------------------------------------- 2.MG.4.b
  register({
    code: "2.MG.4.b",
    strand: "MG",
    title: "Models & Nets of Cubes and Prisms",
    levels: ["Identify Solids from Nets", "Valid Nets & Attributes", "Compare Nets and Models"],
    build(ctx) {
      // L1: 6 nets — identify Cube vs Rectangular prism (plus count faces = 6)
      const l1 = [
        { kind: "cube", v: ctx.rng.int(0, 3), ans: "Cube", q: "Which 3D solid folds from this net?" },
        { kind: "prism", v: ctx.rng.int(0, 2), ans: "Rectangular prism", q: "Which 3D solid folds from this net?" },
        { kind: "cube", v: (ctx.rng.int(0, 3) + 1) % 4, ans: "Cube", q: "Which 3D solid folds from this net?" },
        { kind: "prism", v: (ctx.rng.int(0, 2) + 1) % 3, ans: "Rectangular prism", q: "Which 3D solid folds from this net?" },
        { kind: "cube", v: (ctx.rng.int(0, 3) + 2) % 4, mode: "count", ans: "6", q: "How many square faces are in this cube net?" },
        { kind: "prism", v: (ctx.rng.int(0, 2) + 2) % 3, mode: "count", ans: "6", q: "How many rectangular faces are in this prism net?" }
      ];
      l1.forEach((p, i) => ctx.rec(1, i + 1, p.q, p.mode === "count" ? `${p.ans} faces` : p.ans, ""));

      // L2: 4 nets (cube, prism, bad5, badOverlap) + 2 model attribute counts (faces/edges/vertices)
      const l2Nets = ctx.rng.shuffle([
        { kind: "cube", v: ctx.rng.int(0, 3), ans: "Cube", note: "6 equal squares" },
        { kind: "prism", v: ctx.rng.int(0, 2), ans: "Rectangular prism", note: "6 rectangular faces" },
        { kind: "bad5", v: 0, ans: "Neither (cannot close)", note: "Only 5 faces" },
        { kind: "badOverlap", v: 0, ans: "Neither (cannot close)", note: "Flaps overlap" }
      ]);
      const netOpts = ["Cube", "Rectangular prism", "Neither (cannot close)"];
      const l2Attrs = [
        { kind: "cube", name: "cube", faces: "6", edges: "12", verts: "8" },
        { kind: "prism", name: "rectangular prism", faces: "6", edges: "12", verts: "8" }
      ];
      l2Nets.forEach((p, i) => ctx.rec(2, i + 1, `What solid folds from net #${i + 1}?`, p.ans, p.note));
      ctx.rec(2, 5, "Count faces, edges, and vertices of a cube", "6 faces, 12 edges, 8 vertices", "");
      ctx.rec(2, 6, "Count faces, edges, and vertices of a rectangular prism", "6 faces, 12 edges, 8 vertices", "");

      // L3: 5 reasoning questions comparing nets & 3D models
      const l3Pool = [
        { q: `unfolded a cube into a flat net. How many congruent squares are in the net?`, kind: "inp", ans: "6", unit: "squares" },
        { q: `drew a cube net with only 5 squares. How many <b>more squares</b> are needed to finish the cube?`, kind: "inp", ans: "1", unit: "square" },
        { q: `How is a <b>cube net</b> different from a <b>rectangular prism net</b>?`, kind: "choice", opts: ["All 6 faces of a cube net are equal squares", "A cube net has 8 faces", "A prism net has circles"], ansIdx: 0 },
        { q: `How are a <b>cube</b> and a <b>rectangular prism</b> alike?`, kind: "choice", opts: ["Both have 6 faces, 12 edges, and 8 vertices", "Both can roll smoothly", "Both have curved surfaces"], ansIdx: 0 },
        { q: `Can you fold a flat net of 6 rectangles into a <b>sphere</b>?`, kind: "choice", opts: ["Yes", "No — a sphere has no flat faces"], ansIdx: 1 },
        { q: `unfolded a cereal box flat on the table. How many flat rectangular faces does the net have?`, kind: "inp", ans: "6", unit: "faces" }
      ];
      const l3 = ctx.fresh(l3Pool, 5, x => `4b_l3_${x.q.slice(0, 22)}`).map(p => ({ ...p, name: ctx.rng.pick(NAMES) }));
      l3.forEach((p, i) => {
        const txt = p.q.startsWith("How ") || p.q.startsWith("Can ") ? p.q : `${p.name} ${p.q}`;
        ctx.rec(3, i + 1, txt.replace(/<[^>]+>/g, ""), p.kind === "inp" ? `${p.ans} ${p.unit}` : p.opts[p.ansIdx], "");
      });

      return {
        1: sheet(GRADE, ctx, 1, "Nets of Cubes & Rectangular Prisms", "Fold Flat Nets into 3D Solids",
          "Look at each unfolded net. Identify the 3D solid (1–4) or count its faces (5–6).",
          key => grid(l1.map((p, i) => qcell(i + 1, p.q,
            p.mode === "count"
              ? `${netSvg(p.kind, p.v)}<div class="qrow">${inp(key, p.ans)} faces</div>`
              : `${netSvg(p.kind, p.v)}${choice(key, SOLIDS_LIST, SOLIDS_LIST.indexOf(p.ans))}`, true)), 2),
          `A <b>net</b> is a flat 2D pattern that folds along its edges to make a 3D solid.`),
        2: sheet(GRADE, ctx, 2, "Test Nets & Count Attributes", "Models and Nets of Solids",
          "Decide which solid each net folds into (1–4). Count faces, edges, and vertices (5–6).",
          key => grid([
            ...l2Nets.map((p, i) => qcell(i + 1, `What folds from this net?`, `${netSvg(p.kind, p.v)}${choice(key, netOpts, netOpts.indexOf(p.ans))}`, true)),
            ...l2Attrs.map((a, i) => qcell(5 + i, `Count the parts of a <b>${a.name}</b>:`,
              `<div class="qrow">${shapeSvg(a.kind, { size: 54 })}<div><div>Faces: ${inp(key, a.faces, { sm: true })}</div><div>Edges: ${inp(key, a.edges, { sm: true })} &nbsp; Vertices: ${inp(key, a.verts, { sm: true })}</div></div></div>`))
          ], 2),
          `A valid cube or prism net needs <b>6 faces</b> positioned so opposite flaps do not overlap!`),
        3: sheet(GRADE, ctx, 3, "Compare Nets & Models", "Reason About Cubes and Prisms",
          "Use what you know about 3D models and flat nets to answer each question.",
          key => vlist(l3.map((p, i) => {
            const txt = p.q.startsWith("How ") || p.q.startsWith("Can ") ? p.q : `${p.name} ${p.q}`;
            return p.kind === "inp"
              ? `<div><span class="qn">${i + 1})</span> ${txt}</div><div class="qrow">Answer: ${inp(key, p.ans)} ${p.unit}</div>`
              : `<div><span class="qn">${i + 1})</span> ${txt}</div>${choice(key, p.opts, p.ansIdx)}`;
          })),
          `Both cubes and rectangular prisms have <b>6 faces, 12 edges, and 8 vertices</b>.`)
      };
    }
  });

  // ---------------------------------------------------------------- 2.MG.4.c
  register({
    code: "2.MG.4.c",
    strand: "MG",
    title: "Name & Describe 3D Solids",
    levels: ["Identify Spheres, Cubes & Prisms", "Describe Faces, Edges & Vertices", "3D Solid Riddles"],
    build(ctx) {
      // L1: 3 SVG solids + 3 real-world solids
      const svgs1 = [
        { kind: "sphere", solid: "Sphere", q: "Name this 3D solid figure:" },
        { kind: "cube", solid: "Cube", q: "Name this 3D solid figure:" },
        { kind: "prism", solid: "Rectangular prism", q: "Name this 3D solid figure:" }
      ];
      const real1 = [
        ctx.one(REAL_SOLIDS.filter(x => x.solid === "Sphere"), x => `4c_l1s_${x.obj}`),
        ctx.one(REAL_SOLIDS.filter(x => x.solid === "Cube"), x => `4c_l1c_${x.obj}`),
        ctx.one(REAL_SOLIDS.filter(x => x.solid === "Rectangular prism"), x => `4c_l1p_${x.obj}`)
      ].map(x => ({ kind: null, solid: x.solid, q: `Which 3D solid is shaped like <b>${x.obj}</b>?` }));
      const l1 = ctx.rng.shuffle([...svgs1, ...real1]);
      l1.forEach((p, i) => ctx.rec(1, i + 1, p.q.replace(/<[^>]+>/g, ""), p.solid, ""));

      // L2: 6 attribute questions (faces, edges, vertices, curved surface, rolls/stacks)
      const l2 = [
        { kind: "cube", q: `How many <b>flat faces</b> does a cube have?`, ans: "6", kindInp: "inp", unit: "faces" },
        { kind: "prism", q: `How many <b>vertices (corners)</b> does a rectangular prism have?`, ans: "8", kindInp: "inp", unit: "vertices" },
        { kind: "sphere", q: `How many <b>flat faces</b> does a sphere have?`, ans: "0", kindInp: "inp", unit: "faces" },
        { kind: "cube", q: `How many <b>edges</b> does a cube have?`, ans: "12", kindInp: "inp", unit: "edges" },
        { kind: "sphere", q: `Does a sphere have a <b>curved surface</b>?`, opts: ["Yes, curved surface", "No, only flat faces"], ansIdx: 0, kindInp: "choice" },
        { kind: "prism", q: `How many <b>edges</b> does a rectangular prism have?`, ans: "12", kindInp: "inp", unit: "edges" }
      ];
      // Shuffle order slightly per version
      const l2Shuf = ctx.rng.shuffle(l2);
      l2Shuf.forEach((p, i) => ctx.rec(2, i + 1, p.q.replace(/<[^>]+>/g, ""), p.kindInp === "inp" ? `${p.ans} ${p.unit}` : p.opts[p.ansIdx], ""));

      // L3: 5 "Who Am I?" 3D solid riddles
      const sObj = ctx.one(REAL_SOLIDS.filter(x => x.solid === "Sphere"), x => `4c_l3s_${x.obj}`);
      const cObj = ctx.one(REAL_SOLIDS.filter(x => x.solid === "Cube"), x => `4c_l3c_${x.obj}`);
      const pObj = ctx.one(REAL_SOLIDS.filter(x => x.solid === "Rectangular prism"), x => `4c_l3p_${x.obj}`);
      const l3 = ctx.rng.shuffle([
        { q: `I have <b>0 flat faces, 0 edges, and 0 vertices</b>. I have a curved surface and can roll in any direction. What solid am I?`, ans: "Sphere" },
        { q: `I have <b>6 flat faces</b> that are ALL equal squares, 12 edges, and 8 vertices. I look like ${cObj.obj}. What solid am I?`, ans: "Cube" },
        { q: `I have <b>6 rectangular faces</b>, 12 edges, and 8 vertices. I look like ${pObj.obj}. What solid am I?`, ans: "Rectangular prism" },
        { q: `I am completely round like ${sObj.obj}. I can roll, but I cannot stack flat on top of another one like me. What solid am I?`, ans: "Sphere" },
        { q: `I can stack flat without rolling. All of my faces are flat, and my opposite faces are congruent rectangles of different lengths. What solid am I?`, ans: "Rectangular prism" }
      ]);
      l3.forEach((p, i) => ctx.rec(3, i + 1, p.q.replace(/<[^>]+>/g, ""), p.ans, ""));

      return {
        1: sheet(GRADE, ctx, 1, "Name 3D Solid Figures", "Spheres, Cubes, and Rectangular Prisms",
          "Identify each 3D solid figure from its picture or real-world example.",
          key => grid(l1.map((p, i) => qcell(i + 1, p.q,
            `${p.kind ? shapeSvg(p.kind, { size: 66 }) : ""}${choice(key, SOLIDS_LIST, SOLIDS_LIST.indexOf(p.solid))}`, !!p.kind)), 2),
          `${shapeSvg("sphere", { size: 36 })} <b>Sphere</b> &nbsp;·&nbsp; ${shapeSvg("cube", { size: 36 })} <b>Cube</b> &nbsp;·&nbsp; ${shapeSvg("prism", { size: 36 })} <b>Rectangular prism</b>`),
        2: sheet(GRADE, ctx, 2, "Describe 3D Solid Attributes", "Faces, Edges, Vertices & Curved Surfaces",
          "Use each 3D solid picture to count its attributes or describe its surface.",
          key => grid(l2Shuf.map((p, i) => qcell(i + 1, p.q,
            `${shapeSvg(p.kind, { size: 60 })}${p.kindInp === "inp" ? `<div class="qrow">${inp(key, p.ans)} ${p.unit}</div>` : choice(key, p.opts, p.ansIdx)}`, true)), 2),
          `<b>Face</b> = flat side · <b>Edge</b> = where 2 faces meet · <b>Vertex</b> = corner point.`),
        3: sheet(GRADE, ctx, 3, "3D Solid Riddles", "Who Am I?",
          "Read each set of clues and select the matching 3D solid figure.",
          key => vlist(l3.map((p, i) => `<div><span class="qn">${i + 1})</span> ${p.q}</div>${choice(key, SOLIDS_LIST, SOLIDS_LIST.indexOf(p.ans))}`)),
          `Sphere: 0 faces, curved · Cube: 6 square faces · Rectangular prism: 6 rectangular faces.`)
      };
    }
  });

  // ---------------------------------------------------------------- 2.MG.4.d
  register({
    code: "2.MG.4.d",
    strand: "MG",
    title: "Compare Plane (2D) & Solid (3D) Figures",
    levels: ["Plane (2D) vs. Solid (3D)", "Match 2D & 3D Partners", "Compare & Contrast 2D and 3D"],
    build(ctx) {
      // L1: 6 shapes — Plane (2D) vs Solid (3D)
      const fig2d = [
        { kind: "circle", name: "Circle", dim: "Plane (2D)" },
        { kind: "square", name: "Square", dim: "Plane (2D)" },
        { kind: "rectangle", name: "Rectangle", dim: "Plane (2D)" }
      ];
      const fig3d = [
        { kind: "sphere", name: "Sphere", dim: "Solid (3D)" },
        { kind: "cube", name: "Cube", dim: "Solid (3D)" },
        { kind: "prism", name: "Rectangular prism", dim: "Solid (3D)" }
      ];
      const l1 = ctx.rng.shuffle([...fig2d, ...fig3d]);
      const dimOpts = ["Plane (2D)", "Solid (3D)"];
      l1.forEach((p, i) => ctx.rec(1, i + 1, `Is a ${p.name} a Plane (2D) or Solid (3D) figure?`, p.dim, ""));

      // L2: 4-pair match connecting 2D shapes/traits to 3D partners + 2 comparison choices
      const l2Left = [
        `${shapeSvg("circle", { size: 44 })} Circle (2D)`,
        `${shapeSvg("square", { size: 44 })} Square (2D)`,
        `${shapeSvg("rectangle", { size: 44 })} Rectangle (2D)`,
        `Flat shape with length & width only`
      ];
      const l2RightRaw = [
        `${shapeSvg("sphere", { size: 44 })} Sphere (3D)`,
        `${shapeSvg("cube", { size: 44 })} Cube (3D)`,
        `${shapeSvg("prism", { size: 44 })} Rectangular prism (3D)`,
        `Plane (2D) figure`
      ];
      const p2Ord = ctx.rng.shuffle([0, 1, 2, 3]);
      const l2Right = p2Ord.map(i => l2RightRaw[i]);
      const l2Perm = [0, 1, 2, 3].map(i => p2Ord.indexOf(i));
      ctx.rec(2, 1, "Circle (2D) relates to", "Sphere (3D)", "");
      ctx.rec(2, 2, "Square (2D) relates to", "Cube (3D)", "");
      ctx.rec(2, 3, "Rectangle (2D) relates to", "Rectangular prism (3D)", "");
      ctx.rec(2, 4, "Flat shape with length & width only", "Plane (2D) figure", "");

      const l2CompPool = [
        { q: `How are a <b>circle</b> and a <b>sphere</b> DIFFERENT?`, opts: ["A circle is flat (2D); a sphere is solid (3D)", "A circle has 4 sides", "A sphere has 6 flat faces"], ansIdx: 0 },
        { q: `How are a <b>square</b> and a <b>cube</b> ALIKE?`, opts: ["Both have square shapes with equal side lengths", "Both are flat 2D drawings", "Both can roll"], ansIdx: 0 },
        { q: `How are a <b>rectangle</b> and a <b>rectangular prism</b> DIFFERENT?`, opts: ["A rectangle is flat (2D); a rectangular prism is solid (3D)", "A rectangle has 6 faces", "A rectangular prism is flat"], ansIdx: 0 },
        { q: `How are a <b>circle</b> and a <b>sphere</b> ALIKE?`, opts: ["Both are round with 0 straight sides or vertices", "Both have 4 corners", "Both have flat faces"], ansIdx: 0 }
      ];
      const l2Extra = ctx.fresh(l2CompPool, 2, x => `4d_l2e_${x.q.slice(0, 26)}`);
      l2Extra.forEach((p, i) => ctx.rec(2, 5 + i, p.q.replace(/<[^>]+>/g, ""), p.opts[p.ansIdx], ""));

      // L3: 5 deeper compare/contrast items
      const l3Pool = [
        { q: `A <b>square</b> is a flat 2D figure with 4 vertices. How many vertices does a 3D <b>cube</b> have?`, kind: "inp", ans: "8", unit: "vertices" },
        { q: `A <b>rectangle</b> has 1 flat surface. How many flat faces does a <b>rectangular prism</b> have?`, kind: "inp", ans: "6", unit: "faces" },
        { q: `Which real-world pair matches a <b>plane (2D)</b> shape with a <b>solid (3D)</b> shape?`, kind: "choice", opts: ["A flat sticker (circle) and a basketball (sphere)", "A basketball and a marble", "A cereal box and a shoebox"], ansIdx: 0 },
        { q: `Which statement is <b>TRUE</b> about all plane (2D) figures?`, kind: "choice", opts: ["They are flat and do not take up 3D space", "They always have 6 faces", "They can always roll"], ansIdx: 0 },
        { q: `Why can you hold a <b>cube</b> in your hand and fill it with water, but you cannot fill a flat <b>square</b>?`, kind: "choice", opts: ["A cube is a 3D solid with space inside; a square is flat (2D)", "A square is bigger than a cube", "A cube has 0 faces"], ansIdx: 0 },
        { q: `Which solid figure has faces shaped like <b>squares</b>?`, kind: "choice", opts: ["Cube", "Sphere", "Circle"], ansIdx: 0 }
      ];
      const l3 = ctx.fresh(l3Pool, 5, x => `4d_l3_${x.q.slice(0, 24)}`);
      l3.forEach((p, i) => ctx.rec(3, i + 1, p.q.replace(/<[^>]+>/g, ""), p.kind === "inp" ? `${p.ans} ${p.unit}` : p.opts[p.ansIdx], ""));

      return {
        1: sheet(GRADE, ctx, 1, "Plane (2D) vs. Solid (3D)", "Classify Flat and Solid Figures",
          "Look at each figure. Choose whether it is a flat Plane (2D) figure or a Solid (3D) figure.",
          key => grid(l1.map((p, i) => qcell(i + 1, `<b>${p.name}</b> — Plane (2D) or Solid (3D)?`,
            `${shapeSvg(p.kind, { size: 64 })}${choice(key, dimOpts, dimOpts.indexOf(p.dim))}`, true)), 2),
          `<b>Plane (2D)</b> figures are flat · <b>Solid (3D)</b> figures take up space (you can hold them).`),
        2: sheet(GRADE, ctx, 2, "Match 2D & 3D Partners", "Connect Related Figures",
          "Connect each 2D figure or clue (1–4) to its matching partner, then answer 5–6.",
          key => `${match(key, l2Left, l2Right, l2Perm)}` +
            `<div class="part">Part B <span class="pd">Compare 2D and 3D figures</span></div>` +
            grid(l2Extra.map((p, i) => qcell(5 + i, p.q, choice(key, p.opts, p.ansIdx))), 2),
          `Circle ↔ Sphere &nbsp;·&nbsp; Square ↔ Cube &nbsp;·&nbsp; Rectangle ↔ Rectangular prism`),
        3: sheet(GRADE, ctx, 3, "Compare & Contrast 2D and 3D", "Deepen Geometric Reasoning",
          "Answer each question comparing plane (2D) and solid (3D) figures.",
          key => vlist(l3.map((p, i) =>
            p.kind === "inp"
              ? `<div><span class="qn">${i + 1})</span> ${p.q}</div><div class="qrow">Answer: ${inp(key, p.ans)} ${p.unit}</div>`
              : `<div><span class="qn">${i + 1})</span> ${p.q}</div>${choice(key, p.opts, p.ansIdx)}`
          )),
          `Compare dimensions (flat 2D vs. solid 3D) and attributes (sides/vertices vs. faces/edges/vertices).`)
      };
    }
  });

  // ---------------------------------------------------------------- 2.MG.4 (Parent)
  register({
    code: "2.MG.4",
    strand: "MG",
    title: "Plane & Solid Figures Review",
    parent: ["2.MG.4.a", "2.MG.4.b", "2.MG.4.c", "2.MG.4.d"],
    levels: ["Identify 2D & 3D Figures", "Faces, Nets & Attributes", "Compare & Solve Solid Puzzles"],
    build(ctx) {
      // L1: 6-cell review across 4.a, 4.b, 4.c, 4.d
      const obj1 = ctx.one(REAL_SOLIDS, x => `4_l1o_${x.obj}`);
      const net1 = ctx.rng.pick([{ kind: "cube", ans: "Cube" }, { kind: "prism", ans: "Rectangular prism" }]);
      const f2d1 = ctx.rng.pick([{ kind: "circle", name: "Circle" }, { kind: "square", name: "Square" }, { kind: "rectangle", name: "Rectangle" }]);
      const f3d1 = ctx.rng.pick([{ kind: "sphere", name: "Sphere" }, { kind: "cube", name: "Cube" }, { kind: "prism", name: "Rectangular prism" }]);
      ctx.rec(1, 1, `Name the 3D solid shaped like ${obj1.obj}`, obj1.solid, "");
      ctx.rec(1, 2, `Which solid folds from the net?`, net1.ans, "");
      ctx.rec(1, 3, `Is a ${f2d1.name} Plane (2D) or Solid (3D)?`, "Plane (2D)", "");
      ctx.rec(1, 4, `Is a ${f3d1.name} Plane (2D) or Solid (3D)?`, "Solid (3D)", "");
      ctx.rec(1, 5, "Traced face of a cube", "Square", "");
      ctx.rec(1, 6, "Traced long face of a rectangular prism", "Rectangle", "");

      // L2: 6-cell review (counts, nets, comparisons)
      const net2 = ctx.rng.pick([
        { kind: "cube", ans: "Cube" },
        { kind: "prism", ans: "Rectangular prism" },
        { kind: "bad5", ans: "Neither (cannot close)" }
      ]);
      const obj2 = ctx.one(REAL_SOLIDS.filter(x => x.solid !== "Sphere"), x => `4_l2o_${x.obj}`);
      ctx.rec(2, 1, "Faces on a cube", "6 faces", "");
      ctx.rec(2, 2, "Edges on a rectangular prism", "12 edges", "");
      ctx.rec(2, 3, "Vertices on a sphere", "0 vertices", "");
      ctx.rec(2, 4, "Solid folded from net", net2.ans, "");
      ctx.rec(2, 5, `Traced face of ${obj2.obj}`, obj2.face, "");
      ctx.rec(2, 6, "How are a circle and a sphere different?", "Circle is 2D (flat); sphere is 3D (solid)", "");

      // L3: 5 mixed riddles & comparisons
      const [nA, nB] = pickNames(ctx.rng, 2);
      const prismBox = ctx.one(REAL_SOLIDS.filter(x => x.solid === "Rectangular prism"), x => `4_l3p_${x.obj}`);
      const pairOpt = ctx.rng.pick([
        { ok: "Rectangle and Rectangular prism", bad1: "Square and Sphere", bad2: "Circle and Cube" },
        { ok: "Square and Cube", bad1: "Circle and Rectangular prism", bad2: "Rectangle and Sphere" },
        { ok: "Circle and Sphere", bad1: "Square and Rectangular prism", bad2: "Triangle and Cube" }
      ]);
      const pairShuf = ctx.rng.shuffle([pairOpt.ok, pairOpt.bad1, pairOpt.bad2]);
      const l3Items = ctx.rng.shuffle([
        { q: `I have 6 flat faces that are all squares, 12 edges, and 8 vertices. What solid am I?`, opts: SOLIDS_LIST, ansIdx: 1, kind: "choice" },
        { q: `I have 0 flat faces and 0 vertices, and I roll in any direction. What solid am I?`, opts: SOLIDS_LIST, ansIdx: 0, kind: "choice" },
        { q: `${nA} traced all the faces of ${prismBox.obj}. How many flat faces did ${nA} trace?`, ans: "6", unit: "faces", kind: "inp" },
        { q: `${nB} unfolded a cube into a flat net. Which 2D shape makes up every face of the net?`, opts: ["Square", "Circle", "Triangle"], ansIdx: 0, kind: "choice" },
        { q: `Which pair correctly matches a 2D plane figure with its related 3D solid figure?`, opts: pairShuf, ansIdx: pairShuf.indexOf(pairOpt.ok), kind: "choice" }
      ]);
      l3Items.forEach((p, i) => ctx.rec(3, i + 1, p.q, p.kind === "inp" ? `${p.ans} ${p.unit}` : p.opts[p.ansIdx], ""));

      return {
        1: sheet(GRADE, ctx, 1, "Plane & Solid Figures Review", "Name Solids, Faces, Nets & 2D/3D",
          "Answer each question about plane (2D) and solid (3D) figures.",
          key => grid([
            qcell(1, `Which 3D solid is shaped like <b>${obj1.obj}</b>?`, choice(key, SOLIDS_LIST, SOLIDS_LIST.indexOf(obj1.solid))),
            qcell(2, `Which solid folds from this net?`, `${netSvg(net1.kind, ctx.v % 3)}${choice(key, SOLIDS_LIST, SOLIDS_LIST.indexOf(net1.ans))}`, true),
            qcell(3, `<b>${f2d1.name}</b> — 2D or 3D?`, `${shapeSvg(f2d1.kind, { size: 58 })}${choice(key, ["Plane (2D)", "Solid (3D)"], 0)}`, true),
            qcell(4, `<b>${f3d1.name}</b> — 2D or 3D?`, `${shapeSvg(f3d1.kind, { size: 58 })}${choice(key, ["Plane (2D)", "Solid (3D)"], 1)}`, true),
            qcell(5, `Trace one face of a <b>cube</b>:`, `${shapeSvg("cube", { size: 54 })}${choice(key, ["Square", "Circle", "Triangle"], 0)}`, true),
            qcell(6, `Trace a long face of a <b>rectangular prism</b>:`, `${shapeSvg("prism", { size: 54 })}${choice(key, ["Square", "Rectangle", "Circle"], 1)}`, true)
          ], 2),
          `Compare 2D and 3D: <b>Circle ↔ Sphere</b>, <b>Square ↔ Cube</b>, <b>Rectangle ↔ Rectangular prism</b>.`),
        2: sheet(GRADE, ctx, 2, "Attributes, Nets & Comparisons", "Describe & Compare Solids",
          "Count attributes (1–3), check the net (4), and compare shapes (5–6).",
          key => grid([
            qcell(1, `How many flat faces on a <b>cube</b>?`, `${shapeSvg("cube", { size: 54 })}<div class="qrow">${inp(key, "6")} faces</div>`, true),
            qcell(2, `How many edges on a <b>rectangular prism</b>?`, `${shapeSvg("prism", { size: 54 })}<div class="qrow">${inp(key, "12")} edges</div>`, true),
            qcell(3, `How many vertices on a <b>sphere</b>?`, `${shapeSvg("sphere", { size: 54 })}<div class="qrow">${inp(key, "0")} vertices</div>`, true),
            qcell(4, `What folds from this net?`, `${netSvg(net2.kind, ctx.v % 3)}${choice(key, ["Cube", "Rectangular prism", "Neither (cannot close)"], ["Cube", "Rectangular prism", "Neither (cannot close)"].indexOf(net2.ans))}`, true),
            qcell(5, `Trace a flat face of <b>${obj2.obj}</b>:`, choice(key, ["Square", "Rectangle", "Circle"], ["Square", "Rectangle", "Circle"].indexOf(obj2.face))),
            qcell(6, `How are a circle and a sphere different?`, choice(key, ["Circle is 2D (flat); sphere is 3D (solid)", "Sphere is flat; circle is solid"], 0))
          ], 2),
          `Cubes & prisms: <b>6 faces, 12 edges, 8 vertices</b> · Spheres: <b>0 faces, 0 edges, 0 vertices</b>.`),
        3: sheet(GRADE, ctx, 3, "Plane & Solid Challenge", "Riddles, Nets, and Comparisons",
          "Use attributes of 2D and 3D figures to solve each puzzle.",
          key => vlist(l3Items.map((p, i) =>
            p.kind === "inp"
              ? `<div><span class="qn">${i + 1})</span> ${p.q}</div><div class="qrow">Answer: ${inp(key, p.ans)} ${p.unit}</div>`
              : `<div><span class="qn">${i + 1})</span> ${p.q}</div>${choice(key, p.opts, p.ansIdx)}`
          )),
          `Think about faces, edges, vertices, curved surfaces, and 2D vs. 3D shapes.`)
      };
    }
  });
})();
