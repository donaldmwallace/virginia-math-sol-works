/* Grade 1 Virginia 2023 SOL — Measurement and Geometry (MG)
 * Implements all 20 codes:
 *   1.MG.1, 1.MG.1.a, 1.MG.1.b
 *   1.MG.2, 1.MG.2.a, 1.MG.2.b, 1.MG.2.c, 1.MG.2.d, 1.MG.2.e, 1.MG.2.f
 *   1.MG.3, 1.MG.3.a, 1.MG.3.b, 1.MG.3.c, 1.MG.3.d, 1.MG.3.e, 1.MG.3.f,
 *   1.MG.3.g, 1.MG.3.h, 1.MG.3.i
 */
(() => {
  "use strict";

  const G = 1;

  // ================================================================ Shared Data & Helpers
  const MEAS_OBJECTS = [
    { name: "crayon", color: "#fca5a5", stroke: "#991b1b" },
    { name: "pencil", color: "#fde68a", stroke: "#92400e" },
    { name: "marker", color: "#93c5fd", stroke: "#1e40af" },
    { name: "paintbrush", color: "#c4b5fd", stroke: "#5b21b6" },
    { name: "ribbon", color: "#f9a8d4", stroke: "#9d174d" },
    { name: "straw", color: "#86efac", stroke: "#166534" },
    { name: "bookmark", color: "#fdba74", stroke: "#9a3412" },
    { name: "chalk", color: "#e2e8f0", stroke: "#475569" },
    { name: "twig", color: "#d6b88c", stroke: "#713f12" },
    { name: "spoon", color: "#cbd5e1", stroke: "#334155" },
    { name: "comb", color: "#a5f3fc", stroke: "#155e75" },
    { name: "toothbrush", color: "#bbf7d0", stroke: "#15803d" },
    { name: "glue stick", color: "#ddd6fe", stroke: "#5b21b6" },
    { name: "craft stick", color: "#fed7aa", stroke: "#9a3412" },
    { name: "key", color: "#fef08a", stroke: "#854d0e" },
    { name: "leaf", color: "#86efac", stroke: "#14532d" }
  ];

  const HEAVY_LIGHT_PAIRS = [
    ["bowling ball", "feather"], ["brick", "pencil"], ["watermelon", "grape"],
    ["backpack", "eraser"], ["pumpkin", "apple"], ["rock", "leaf"],
    ["boot", "sock"], ["dictionary", "sticky note"], ["melon", "strawberry"],
    ["chair", "crayon"], ["kettle", "spoon"], ["soccer ball", "ping-pong ball"],
    ["jug of milk", "paper cup"], ["textbook", "sheet of paper"],
    ["pineapple", "cherry"], ["lunchbox", "paperclip"], ["hammer", "cotton ball"],
    ["jar of jam", "cracker"], ["bag of flour", "marshmallow"], ["coconut", "peanut"]
  ];

  const BALANCE_ITEMS = [
    "apple", "toy car", "orange", "wooden block", "banana", "rubber duck",
    "glue bottle", "small book", "pear", "pinecone", "lemon", "mug",
    "tennis ball", "stapler", "mango", "beanbag", "tape roll", "pear"
  ].filter((v, i, a) => a.indexOf(v) === i);

  const CONTAINERS = [
    { name: "pitcher", color: "#dbeafe", stroke: "#1d4ed8" },
    { name: "bucket", color: "#fef3c7", stroke: "#b45309" },
    { name: "bowl", color: "#fce7f3", stroke: "#be185d" },
    { name: "jar", color: "#dcfce7", stroke: "#15803d" },
    { name: "vase", color: "#ede9fe", stroke: "#6d28d9" },
    { name: "mug", color: "#ffedd5", stroke: "#c2410c" },
    { name: "bottle", color: "#e0f2fe", stroke: "#0369a1" },
    { name: "pot", color: "#f1f5f9", stroke: "#334155" },
    { name: "teapot", color: "#fee2e2", stroke: "#b91c1c" },
    { name: "pail", color: "#ccfbf1", stroke: "#0f766e" }
  ];

  const TWO_UNIT_PAIRS = [
    { small: "cubes", smallSg: "cube", sKind: "cube", big: "paperclips", bigSg: "paperclip", bKind: "paperclip", ratio: 2 },
    { small: "buttons", smallSg: "button", sKind: "button", big: "blocks", bigSg: "block", bKind: "block", ratio: 2 },
    { small: "cubes", smallSg: "cube", sKind: "cube", big: "erasers", bigSg: "eraser", bKind: "block", ratio: 2 },
    { small: "paperclips", smallSg: "paperclip", sKind: "paperclip", big: "craft sticks", bigSg: "craft stick", bKind: "block", ratio: 3 },
    { small: "buttons", smallSg: "button", sKind: "button", big: "paperclips", bigSg: "paperclip", bKind: "paperclip", ratio: 2 },
    { small: "cubes", smallSg: "cube", sKind: "cube", big: "markers", bigSg: "marker", bKind: "block", ratio: 3 }
  ];

  const SHAPE_COLORS = ["#eff6ff", "#fef3c7", "#dcfce7", "#fce7f3", "#ede9fe", "#ffedd5", "#e0f2fe"];

  const MONTHS_CAL = [
    { name: "January", days: 31 },
    { name: "February", days: 28 },
    { name: "March", days: 31 },
    { name: "April", days: 30 },
    { name: "May", days: 31 },
    { name: "June", days: 30 },
    { name: "July", days: 31 },
    { name: "August", days: 31 },
    { name: "September", days: 30 },
    { name: "October", days: 31 },
    { name: "November", days: 30 },
    { name: "December", days: 31 }
  ];

  const DAYS_WEEK = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const DAYS_SHORT = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const ORDINALS = ["1st", "2nd", "3rd", "4th", "5th", "6th", "7th", "8th", "9th", "10th"];
  const ORD_WORDS = ["first", "second", "third", "fourth", "fifth", "sixth", "seventh", "eighth", "ninth", "tenth"];

  const CAL_EVENTS = [
    "Art Show", "Library Day", "Field Trip", "Music Concert", "Bake Sale",
    "Science Fair", "Book Fair", "Sports Day", "Picnic Day", "Pajama Day",
    "Class Party", "Pet Day", "Plant Day", "Reading Night", "Game Day"
  ];

  function dayOfWeek(startDay, date) {
    return DAYS_WEEK[(startDay + date - 1) % 7];
  }

  function dayAlts(dayName) {
    const idx = DAYS_WEEK.indexOf(dayName);
    if (idx < 0) return dayName;
    return `${dayName}||${DAYS_SHORT[idx]}`;
  }

  function ordAlts(k) {
    return `${ORDINALS[k - 1]}||${ORD_WORDS[k - 1]}`;
  }

  function fmtTime(h, m) {
    return `${h}:${String(m).padStart(2, "0")}`;
  }

  function timeAlts(h, m) {
    const f = fmtTime(h, m);
    const pad = `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
    if (m === 0) return `${f}||${pad}||${h} o'clock||${h} oclock||${h}`;
    return `${f}||${pad}||half past ${h}||half-past ${h}`;
  }

  function wordTime(h, m) {
    return m === 0 ? `${h} o'clock` : `half past ${h}`;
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

  function shuffleChoices(rng, correctStr, distractors) {
    const uniq = [correctStr];
    for (const d of distractors) {
      if (d !== correctStr && !uniq.includes(d)) uniq.push(d);
    }
    const opts = rng.shuffle(uniq);
    return { opts, idx: opts.indexOf(correctStr) };
  }

  function digitalClockHtml(h, m) {
    return `<span style="display:inline-block;padding:3px 10px;border:1.8px solid #1e293b;border-radius:6px;background:#f8fafc;font-family:monospace;font-size:13.5pt;font-weight:700;letter-spacing:0.05em;color:#0f172a">${fmtTime(h, m)}</span>`;
  }

  function compactCalendarHtml(cfg) {
    return `<div style="display:flex;justify-content:center;font-size:9.5pt">${calendarHtml(cfg)}</div>`;
  }

  // ================================================================ Custom SVG Builders
  function drawUnitRow(x0, y0, count, unitW, unitKind) {
    const parts = [];
    for (let i = 0; i < count; i++) {
      const x = x0 + i * unitW;
      if (unitKind === "paperclip") {
        const pw = unitW - 2;
        parts.push(`<rect x="${(x + 1).toFixed(1)}" y="${y0 + 2}" width="${pw.toFixed(1)}" height="11" rx="5.5" fill="none" stroke="#475569" stroke-width="1.6"/>`);
        parts.push(`<rect x="${(x + 4).toFixed(1)}" y="${y0 + 4.5}" width="${Math.max(4, pw - 7).toFixed(1)}" height="6" rx="3" fill="none" stroke="#64748b" stroke-width="1.1"/>`);
      } else if (unitKind === "button") {
        const r = Math.min(6.5, (unitW - 2) / 2);
        const cx = x + unitW / 2, cy = y0 + 7.5;
        parts.push(`<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r.toFixed(1)}" fill="#fed7aa" stroke="#9a3412" stroke-width="1.2"/>`);
        parts.push(`<circle cx="${(cx - 2).toFixed(1)}" cy="${cy.toFixed(1)}" r="1" fill="#9a3412"/><circle cx="${(cx + 2).toFixed(1)}" cy="${cy.toFixed(1)}" r="1" fill="#9a3412"/>`);
      } else if (unitKind === "block") {
        parts.push(`<rect x="${(x + 0.8).toFixed(1)}" y="${y0 + 1}" width="${(unitW - 1.6).toFixed(1)}" height="13" rx="2" fill="#bbf7d0" stroke="#166534" stroke-width="1.2"/>`);
      } else {
        // cube
        const fills = ["#bfdbfe", "#93c5fd"];
        parts.push(`<rect x="${(x + 0.6).toFixed(1)}" y="${y0 + 1}" width="${(unitW - 1.2).toFixed(1)}" height="13" rx="1.5" fill="${fills[i % 2]}" stroke="#1e3a8a" stroke-width="1.2"/>`);
      }
    }
    return parts.join("");
  }

  function nonstdLengthSvg({ obj, units, unitKind = "cube", w = 250 }) {
    const L = 12, maxSpan = w - 24;
    const unitW = Math.min(26, Math.max(15, maxSpan / Math.max(units, 6)));
    const barW = units * unitW;
    const parts = [
      `<line x1="${L}" y1="4" x2="${L}" y2="42" stroke="#94a3b8" stroke-width="1" stroke-dasharray="2,2"/>`,
      `<line x1="${(L + barW).toFixed(1)}" y1="4" x2="${(L + barW).toFixed(1)}" y2="42" stroke="#94a3b8" stroke-width="1" stroke-dasharray="2,2"/>`,
      `<rect x="${L}" y="6" width="${barW.toFixed(1)}" height="16" rx="4" fill="${obj.color}" stroke="${obj.stroke}" stroke-width="1.3"/>`,
      `<text x="${(L + barW / 2).toFixed(1)}" y="17.5" text-anchor="middle" font-size="9.5" font-weight="700" fill="#111">${obj.name}</text>`,
      drawUnitRow(L, 25, units, unitW, unitKind)
    ];
    return `<span class="svgwrap"><svg width="${w}" height="45" viewBox="0 0 ${w} 45" xmlns="http://www.w3.org/2000/svg" font-family="AH,Arial">${parts.join("")}</svg></span>`;
  }

  function compareLengthSvg({ objA, unitsA, objB, unitsB, unitKind = "cube", w = 250 }) {
    const L = 12, maxU = Math.max(unitsA, unitsB, 6);
    const unitW = Math.min(23, Math.max(14, (w - 24) / maxU));
    const wA = unitsA * unitW, wB = unitsB * unitW;
    const parts = [
      `<line x1="${L}" y1="2" x2="${L}" y2="62" stroke="#64748b" stroke-width="1.2"/>`,
      `<rect x="${L}" y="5" width="${wA.toFixed(1)}" height="14" rx="3.5" fill="${objA.color}" stroke="${objA.stroke}" stroke-width="1.2"/>`,
      `<text x="${(L + wA / 2).toFixed(1)}" y="15" text-anchor="middle" font-size="9" font-weight="700" fill="#111">${objA.name}</text>`,
      `<rect x="${L}" y="23" width="${wB.toFixed(1)}" height="14" rx="3.5" fill="${objB.color}" stroke="${objB.stroke}" stroke-width="1.2"/>`,
      `<text x="${(L + wB / 2).toFixed(1)}" y="33" text-anchor="middle" font-size="9" font-weight="700" fill="#111">${objB.name}</text>`,
      drawUnitRow(L, 42, maxU, unitW, unitKind)
    ];
    return `<span class="svgwrap"><svg width="${w}" height="64" viewBox="0 0 ${w} 64" xmlns="http://www.w3.org/2000/svg" font-family="AH,Arial">${parts.join("")}</svg></span>`;
  }

  function twoUnitsLengthSvg({ obj, smallCount, sKind, smallLabel, bigCount, bKind, bigLabel, w = 260 }) {
    const L = 10, barW = Math.min(220, Math.max(144, smallCount * 19));
    const sW = barW / smallCount, bW = barW / bigCount;
    const parts = [
      `<line x1="${L}" y1="4" x2="${L}" y2="62" stroke="#94a3b8" stroke-width="1" stroke-dasharray="2,2"/>`,
      `<line x1="${(L + barW).toFixed(1)}" y1="4" x2="${(L + barW).toFixed(1)}" y2="62" stroke="#94a3b8" stroke-width="1" stroke-dasharray="2,2"/>`,
      `<rect x="${L}" y="5" width="${barW.toFixed(1)}" height="15" rx="4" fill="${obj.color}" stroke="${obj.stroke}" stroke-width="1.3"/>`,
      `<text x="${(L + barW / 2).toFixed(1)}" y="15.8" text-anchor="middle" font-size="9.5" font-weight="700" fill="#111">${obj.name}</text>`,
      drawUnitRow(L, 24, smallCount, sW, sKind),
      drawUnitRow(L, 43, bigCount, bW, bKind),
      `<text x="${(L + barW + 4).toFixed(1)}" y="35" font-size="8" fill="#475569">${smallLabel}</text>`,
      `<text x="${(L + barW + 4).toFixed(1)}" y="54" font-size="8" fill="#475569">${bigLabel}</text>`
    ];
    const W = Math.max(w, Math.ceil(L + barW + 64));
    return `<span class="svgwrap"><svg width="${W}" height="64" viewBox="0 0 ${W} 64" xmlns="http://www.w3.org/2000/svg" font-family="AH,Arial">${parts.join("")}</svg></span>`;
  }

  function panBalanceTiltSvg(leftTxt, rightTxt, tilt = "left") {
    // tilt: "left" => left is lower (heavier), "right" => right is lower (heavier), "equal" => level
    const yL = tilt === "left" ? 42 : (tilt === "right" ? 22 : 32);
    const yR = tilt === "right" ? 42 : (tilt === "left" ? 22 : 32);
    const svg = `<svg width="200" height="66" viewBox="0 0 200 66" xmlns="http://www.w3.org/2000/svg" font-family="AH,Arial">` +
      `<polygon points="100,32 88,60 112,60" fill="#cbd5e1" stroke="${INK}" stroke-width="1.3"/>` +
      `<line x1="28" y1="${yL}" x2="172" y2="${yR}" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>` +
      `<circle cx="100" cy="32" r="3.2" fill="${INK}"/>` +
      `<rect x="4" y="${yL - 20}" width="78" height="20" rx="4" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.2"/>` +
      `<text x="43" y="${yL - 6.5}" text-anchor="middle" font-size="9.5" font-weight="700" fill="${INK}">${leftTxt}</text>` +
      `<rect x="118" y="${yR - 20}" width="78" height="20" rx="4" fill="#fef3c7" stroke="#b45309" stroke-width="1.2"/>` +
      `<text x="157" y="${yR - 6.5}" text-anchor="middle" font-size="9.5" font-weight="700" fill="${INK}">${rightTxt}</text>` +
      `</svg>`;
    return `<span class="svgwrap">${svg}</span>`;
  }

  function panBalanceCubesSvg(objLabel, cubes) {
    const cols = Math.min(5, cubes);
    const rows = Math.ceil(cubes / 5);
    const cubeParts = [];
    for (let i = 0; i < cubes; i++) {
      const c = i % 5, r = Math.floor(i / 5);
      const x = 122 + c * 11, y = 26 - r * 11;
      cubeParts.push(`<rect x="${x}" y="${y}" width="9.5" height="9.5" rx="1.2" fill="#93c5fd" stroke="#1e3a8a" stroke-width="1"/>`);
    }
    const svg = `<svg width="200" height="62" viewBox="0 0 200 62" xmlns="http://www.w3.org/2000/svg" font-family="AH,Arial">` +
      `<polygon points="100,38 89,58 111,58" fill="#cbd5e1" stroke="${INK}" stroke-width="1.3"/>` +
      `<line x1="22" y1="38" x2="178" y2="38" stroke="${INK}" stroke-width="2.2"/>` +
      `<rect x="8" y="16" width="76" height="20" rx="4" fill="#fef3c7" stroke="#b45309" stroke-width="1.2"/>` +
      `<text x="46" y="29.5" text-anchor="middle" font-size="9.5" font-weight="700" fill="${INK}">${objLabel}</text>` +
      `<rect x="116" y="${36 - rows * 12}" width="${Math.max(58, cols * 11 + 10)}" height="${rows * 12 + 1}" rx="3" fill="#f8fafc" stroke="#94a3b8" stroke-width="0.9"/>` +
      cubeParts.join("") +
      `</svg>`;
    return `<span class="svgwrap">${svg}</span>`;
  }

  function volumeCupsSvg(cont, cups) {
    const cupParts = [];
    const perRow = Math.min(6, Math.max(4, cups));
    for (let i = 0; i < cups; i++) {
      const c = i % perRow, r = Math.floor(i / perRow);
      const x = 74 + c * 22, y = 8 + r * 24;
      cupParts.push(`<polygon points="${x},${y} ${x + 16},${y} ${x + 14},${y + 18} ${x + 2},${y + 18}" fill="#e0f2fe" stroke="#0369a1" stroke-width="1.2"/>`);
      cupParts.push(`<polygon points="${x + 1.2},${y + 6} ${x + 14.8},${y + 6} ${x + 13.8},${y + 17.5} ${x + 2.2},${y + 17.5}" fill="#60a5fa"/>`);
    }
    const rows = Math.ceil(cups / perRow);
    const W = Math.max(185, 78 + perRow * 22);
    const Hh = Math.max(48, rows * 24 + 10);
    const svg = `<svg width="${W}" height="${Hh}" viewBox="0 0 ${W} ${Hh}" xmlns="http://www.w3.org/2000/svg" font-family="AH,Arial">` +
      `<rect x="6" y="8" width="54" height="32" rx="6" fill="${cont.color}" stroke="${cont.stroke}" stroke-width="1.4"/>` +
      `<text x="33" y="27.5" text-anchor="middle" font-size="9.5" font-weight="700" fill="${INK}">${cont.name}</text>` +
      `<text x="66" y="27.5" text-anchor="middle" font-size="11" font-weight="700" fill="#475569">=</text>` +
      cupParts.join("") +
      `</svg>`;
    return `<span class="svgwrap">${svg}</span>`;
  }

  function rotShapeSvg(kind, opts = {}) {
    const sz = opts.size || 68;
    const fill = opts.fill || "#eff6ff";
    const angle = opts.angle || 0;
    const cx = sz / 2, cy = sz / 2, r = sz * 0.36;
    const markRA = !!opts.markRightAngles;
    const hlCorner = opts.hlCorner || false;
    let inner = "";
    const sqBox = (x, y, dx, dy, col = "#b3261e") =>
      `<path d="M${(x + dx).toFixed(1)} ${y.toFixed(1)} L${(x + dx).toFixed(1)} ${(y + dy).toFixed(1)} L${x.toFixed(1)} ${(y + dy).toFixed(1)}" fill="none" stroke="${col}" stroke-width="1.6"/>`;

    if (kind === "circle") {
      inner = `<circle cx="${cx}" cy="${cy}" r="${r.toFixed(1)}" fill="${fill}" stroke="${INK}" stroke-width="1.6"/>`;
    } else if (kind === "triangle") {
      const pts = [];
      for (let i = 0; i < 3; i++) {
        const a = -Math.PI / 2 + (2 * Math.PI * i) / 3;
        pts.push(`${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`);
      }
      inner = `<polygon points="${pts.join(" ")}" fill="${fill}" stroke="${INK}" stroke-width="1.6"/>`;
      if (hlCorner) {
        const ax = cx, ay = cy - r;
        inner += `<circle cx="${ax.toFixed(1)}" cy="${(ay + 5).toFixed(1)}" r="4.5" fill="none" stroke="#b3261e" stroke-width="1.8"/>`;
      }
    } else if (kind === "right_triangle") {
      const x0 = cx - r * 0.85, y0 = cy + r * 0.78;
      const x1 = cx + r * 0.85, y1 = y0;
      const x2 = x0, y2 = cy - r * 0.82;
      inner = `<polygon points="${x0.toFixed(1)},${y0.toFixed(1)} ${x1.toFixed(1)},${y1.toFixed(1)} ${x2.toFixed(1)},${y2.toFixed(1)}" fill="${fill}" stroke="${INK}" stroke-width="1.6"/>`;
      if (markRA || hlCorner) inner += sqBox(x0, y0, 8, -8, hlCorner ? "#b3261e" : "#1d4ed8");
    } else if (kind === "square") {
      const side = r * 1.48;
      const x0 = cx - side / 2, y0 = cy - side / 2;
      inner = `<rect x="${x0.toFixed(1)}" y="${y0.toFixed(1)}" width="${side.toFixed(1)}" height="${side.toFixed(1)}" fill="${fill}" stroke="${INK}" stroke-width="1.6"/>`;
      if (markRA) {
        inner += sqBox(x0, y0, 7, 7) + sqBox(x0 + side, y0, -7, 7) +
          sqBox(x0, y0 + side, 7, -7) + sqBox(x0 + side, y0 + side, -7, -7);
      } else if (hlCorner) {
        inner += sqBox(x0, y0, 8, 8, "#b3261e");
      }
    } else if (kind === "rectangle") {
      const rw = r * 1.95, rh = r * 1.12;
      const x0 = cx - rw / 2, y0 = cy - rh / 2;
      inner = `<rect x="${x0.toFixed(1)}" y="${y0.toFixed(1)}" width="${rw.toFixed(1)}" height="${rh.toFixed(1)}" fill="${fill}" stroke="${INK}" stroke-width="1.6"/>`;
      if (markRA) {
        inner += sqBox(x0, y0, 7, 7) + sqBox(x0 + rw, y0, -7, 7) +
          sqBox(x0, y0 + rh, 7, -7) + sqBox(x0 + rw, y0 + rh, -7, -7);
      } else if (hlCorner) {
        inner += sqBox(x0, y0, 8, 8, "#b3261e");
      }
    } else if (kind === "rhombus") {
      inner = `<polygon points="${cx},${(cy - r * 0.88).toFixed(1)} ${(cx + r * 0.62).toFixed(1)},${cy} ${cx},${(cy + r * 0.88).toFixed(1)} ${(cx - r * 0.62).toFixed(1)},${cy}" fill="${fill}" stroke="${INK}" stroke-width="1.6"/>`;
      if (hlCorner) inner += `<circle cx="${cx}" cy="${(cy - r * 0.7).toFixed(1)}" r="4.5" fill="none" stroke="#b3261e" stroke-width="1.8"/>`;
    } else if (kind === "trapezoid") {
      inner = `<polygon points="${(cx - r * 0.55).toFixed(1)},${(cy - r * 0.6).toFixed(1)} ${(cx + r * 0.55).toFixed(1)},${(cy - r * 0.6).toFixed(1)} ${(cx + r).toFixed(1)},${(cy + r * 0.6).toFixed(1)} ${(cx - r).toFixed(1)},${(cy + r * 0.6).toFixed(1)}" fill="${fill}" stroke="${INK}" stroke-width="1.6"/>`;
      if (hlCorner) inner += `<circle cx="${(cx - r * 0.72).toFixed(1)}" cy="${(cy + r * 0.45).toFixed(1)}" r="4.5" fill="none" stroke="#b3261e" stroke-width="1.8"/>`;
    }
    const grp = angle ? `<g transform="rotate(${angle} ${cx} ${cy})">${inner}</g>` : inner;
    return `<span class="svgwrap"><svg width="${sz}" height="${sz}" viewBox="0 0 ${sz} ${sz}" xmlns="http://www.w3.org/2000/svg">${grp}</svg></span>`;
  }

  const REAL_WORLD_SHAPES = [
    { key: "pizza", label: "pizza slice", shape: "Triangle", draw: () => `<polygon points="34,8 12,56 56,56" fill="#fde68a" stroke="#92400e" stroke-width="1.6"/><path d="M12,56 Q34,62 56,56" fill="none" stroke="#b45309" stroke-width="4" stroke-linecap="round"/><circle cx="34" cy="34" r="3.5" fill="#dc2626"/><circle cx="26" cy="46" r="3" fill="#dc2626"/><circle cx="42" cy="45" r="3" fill="#dc2626"/>` },
    { key: "yield", label: "yield sign", shape: "Triangle", draw: () => `<polygon points="10,12 58,12 34,56" fill="#fecaca" stroke="#dc2626" stroke-width="3"/><polygon points="18,17 50,17 34,46" fill="#fff" stroke="#dc2626" stroke-width="1.2"/>` },
    { key: "sail", label: "sailboat sail", shape: "Triangle", draw: () => `<polygon points="20,8 20,54 54,54" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.8"/><line x1="20" y1="6" x2="20" y2="58" stroke="#78350f" stroke-width="2.2"/>` },
    { key: "pennant", label: "team pennant", shape: "Triangle", draw: () => `<polygon points="14,14 58,34 14,54" fill="#bbf7d0" stroke="#15803d" stroke-width="1.8"/><line x1="14" y1="10" x2="14" y2="60" stroke="#78350f" stroke-width="2.2"/>` },
    { key: "hanger", label: "coat hanger", shape: "Triangle", draw: () => `<polygon points="34,18 8,52 60,52" fill="#f1f5f9" stroke="#334155" stroke-width="2"/><path d="M34,18 C34,10 40,10 40,14" fill="none" stroke="#334155" stroke-width="1.8"/>` },
    { key: "wheel", label: "bicycle wheel", shape: "Circle", draw: () => `<circle cx="34" cy="34" r="24" fill="#f8fafc" stroke="#1e293b" stroke-width="2.6"/><circle cx="34" cy="34" r="4" fill="#475569"/><line x1="34" y1="10" x2="34" y2="58" stroke="#64748b" stroke-width="1.1"/><line x1="10" y1="34" x2="58" y2="34" stroke="#64748b" stroke-width="1.1"/><line x1="17" y1="17" x2="51" y2="51" stroke="#64748b" stroke-width="1.1"/><line x1="51" y1="17" x2="17" y2="51" stroke="#64748b" stroke-width="1.1"/>` },
    { key: "cookie", label: "cookie", shape: "Circle", draw: () => `<circle cx="34" cy="34" r="23" fill="#fed7aa" stroke="#9a3412" stroke-width="1.8"/><circle cx="25" cy="26" r="2.6" fill="#78350f"/><circle cx="42" cy="24" r="2.6" fill="#78350f"/><circle cx="33" cy="37" r="2.6" fill="#78350f"/><circle cx="24" cy="43" r="2.6" fill="#78350f"/><circle cx="44" cy="42" r="2.6" fill="#78350f"/>` },
    { key: "plate", label: "dinner plate", shape: "Circle", draw: () => `<circle cx="34" cy="34" r="24" fill="#f8fafc" stroke="#334155" stroke-width="1.8"/><circle cx="34" cy="34" r="16" fill="#fff" stroke="#94a3b8" stroke-width="1.2"/>` },
    { key: "button", label: "coat button", shape: "Circle", draw: () => `<circle cx="34" cy="34" r="22" fill="#e9d5ff" stroke="#6b21a8" stroke-width="1.8"/><circle cx="28" cy="29" r="2.5" fill="#6b21a8"/><circle cx="40" cy="29" r="2.5" fill="#6b21a8"/><circle cx="28" cy="39" r="2.5" fill="#6b21a8"/><circle cx="40" cy="39" r="2.5" fill="#6b21a8"/>` },
    { key: "coin", label: "gold coin", shape: "Circle", draw: () => `<circle cx="34" cy="34" r="22" fill="#fef08a" stroke="#a16207" stroke-width="2"/><circle cx="34" cy="34" r="16" fill="none" stroke="#ca8a04" stroke-width="1.1" stroke-dasharray="3,2"/><text x="34" y="39" text-anchor="middle" font-size="14" font-weight="700" fill="#854d0e">¢</text>` },
    { key: "cracker", label: "saltine cracker", shape: "Square", draw: () => `<rect x="12" y="12" width="44" height="44" fill="#fde68a" stroke="#92400e" stroke-width="1.8"/><circle cx="24" cy="24" r="1.8" fill="#92400e"/><circle cx="44" cy="24" r="1.8" fill="#92400e"/><circle cx="34" cy="34" r="1.8" fill="#92400e"/><circle cx="24" cy="44" r="1.8" fill="#92400e"/><circle cx="44" cy="44" r="1.8" fill="#92400e"/>` },
    { key: "window", label: "square window", shape: "Square", draw: () => `<rect x="12" y="12" width="44" height="44" fill="#e0f2fe" stroke="#1e3a8a" stroke-width="2"/><line x1="34" y1="12" x2="34" y2="56" stroke="#1e3a8a" stroke-width="1.8"/><line x1="12" y1="34" x2="56" y2="34" stroke="#1e3a8a" stroke-width="1.8"/>` },
    { key: "sticky", label: "sticky note", shape: "Square", draw: () => `<rect x="12" y="12" width="44" height="44" fill="#fef08a" stroke="#a16207" stroke-width="1.6"/><line x1="18" y1="26" x2="48" y2="26" stroke="#a16207" stroke-width="1.1"/><line x1="18" y1="35" x2="44" y2="35" stroke="#a16207" stroke-width="1.1"/><line x1="18" y1="44" x2="38" y2="44" stroke="#a16207" stroke-width="1.1"/>` },
    { key: "board", label: "chessboard", shape: "Square", draw: () => `<rect x="12" y="12" width="44" height="44" fill="#fff" stroke="#111" stroke-width="1.8"/><rect x="12" y="12" width="22" height="22" fill="#94a3b8"/><rect x="34" y="34" width="22" height="22" fill="#94a3b8"/><rect x="12" y="12" width="44" height="44" fill="none" stroke="#111" stroke-width="1.8"/>` },
    { key: "tile", label: "floor tile", shape: "Square", draw: () => `<rect x="12" y="12" width="44" height="44" fill="#dcfce7" stroke="#166534" stroke-width="1.8"/><rect x="18" y="18" width="32" height="32" fill="none" stroke="#4ade80" stroke-width="1.3"/>` },
    { key: "door", label: "classroom door", shape: "Rectangle", draw: () => `<rect x="18" y="6" width="32" height="56" fill="#fed7aa" stroke="#7c2d12" stroke-width="1.8"/><rect x="23" y="12" width="22" height="16" fill="#ffedd5" stroke="#9a3412" stroke-width="1.1"/><circle cx="44" cy="36" r="2.6" fill="#7c2d12"/>` },
    { key: "envelope", label: "mail envelope", shape: "Rectangle", draw: () => `<rect x="6" y="16" width="56" height="36" fill="#f8fafc" stroke="#334155" stroke-width="1.8"/><polyline points="6,16 34,37 62,16" fill="none" stroke="#475569" stroke-width="1.5"/>` },
    { key: "dollar", label: "dollar bill", shape: "Rectangle", draw: () => `<rect x="6" y="18" width="56" height="32" fill="#bbf7d0" stroke="#15803d" stroke-width="1.8"/><circle cx="34" cy="34" r="9" fill="#dcfce7" stroke="#15803d" stroke-width="1.2"/><text x="34" y="38.5" text-anchor="middle" font-size="12" font-weight="700" fill="#14532d">$</text>` },
    { key: "chalkboard", label: "chalkboard", shape: "Rectangle", draw: () => `<rect x="6" y="16" width="56" height="36" fill="#14532d" stroke="#78350f" stroke-width="3"/><text x="34" y="38" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">1+2=3</text>` },
    { key: "flag", label: "rectangle flag", shape: "Rectangle", draw: () => `<rect x="10" y="14" width="50" height="32" fill="#eff6ff" stroke="#1e3a8a" stroke-width="1.8"/><rect x="10" y="14" width="20" height="16" fill="#1d4ed8"/><line x1="30" y1="22" x2="60" y2="22" stroke="#dc2626" stroke-width="3"/><line x1="10" y1="38" x2="60" y2="38" stroke="#dc2626" stroke-width="3"/>` }
  ];

  function realWorldShapeSvg(item, sz = 68) {
    return `<span class="svgwrap"><svg width="${sz}" height="${sz}" viewBox="0 0 68 68" xmlns="http://www.w3.org/2000/svg" font-family="AH,Arial">${item.draw()}</svg></span>`;
  }

  const COMPOSED_FIGURES = [
    {
      id: "2sq_rect", count: 2, piece: "squares", pieceSg: "square", result: "Rectangle", sides: 4,
      clue: "2 equal squares placed side by side",
      draw: (c1, c2) =>
        `<rect x="14" y="18" width="36" height="36" fill="${c1}" stroke="${INK}" stroke-width="1.6"/>` +
        `<rect x="50" y="18" width="36" height="36" fill="${c2}" stroke="${INK}" stroke-width="1.6"/>`
    },
    {
      id: "2rt_sq", count: 2, piece: "triangles", pieceSg: "triangle", result: "Square", sides: 4,
      clue: "2 right triangles joined along their long side",
      draw: (c1, c2) =>
        `<polygon points="28,12 72,12 28,56" fill="${c1}" stroke="${INK}" stroke-width="1.6"/>` +
        `<polygon points="72,12 72,56 28,56" fill="${c2}" stroke="${INK}" stroke-width="1.6"/>`
    },
    {
      id: "2rt_rect", count: 2, piece: "triangles", pieceSg: "triangle", result: "Rectangle", sides: 4,
      clue: "2 long right triangles joined along their long side",
      draw: (c1, c2) =>
        `<polygon points="14,16 86,16 14,54" fill="${c1}" stroke="${INK}" stroke-width="1.6"/>` +
        `<polygon points="86,16 86,54 14,54" fill="${c2}" stroke="${INK}" stroke-width="1.6"/>`
    },
    {
      id: "2tri_bigtri", count: 2, piece: "triangles", pieceSg: "triangle", result: "Larger Triangle", sides: 3,
      clue: "2 right triangles placed back to back",
      draw: (c1, c2) =>
        `<polygon points="50,10 14,56 50,56" fill="${c1}" stroke="${INK}" stroke-width="1.6"/>` +
        `<polygon points="50,10 50,56 86,56" fill="${c2}" stroke="${INK}" stroke-width="1.6"/>`
    },
    {
      id: "2rect_sq", count: 2, piece: "rectangles", pieceSg: "rectangle", result: "Square", sides: 4,
      clue: "2 matching rectangles stacked top to bottom",
      draw: (c1, c2) =>
        `<rect x="28" y="12" width="44" height="22" fill="${c1}" stroke="${INK}" stroke-width="1.6"/>` +
        `<rect x="28" y="34" width="44" height="22" fill="${c2}" stroke="${INK}" stroke-width="1.6"/>`
    },
    {
      id: "3sq_rect", count: 3, piece: "squares", pieceSg: "square", result: "Rectangle", sides: 4,
      clue: "3 equal squares lined up in a row",
      draw: (c1, c2, c3) =>
        `<rect x="11" y="21" width="26" height="26" fill="${c1}" stroke="${INK}" stroke-width="1.5"/>` +
        `<rect x="37" y="21" width="26" height="26" fill="${c2}" stroke="${INK}" stroke-width="1.5"/>` +
        `<rect x="63" y="21" width="26" height="26" fill="${c3}" stroke="${INK}" stroke-width="1.5"/>`
    },
    {
      id: "3tri_trap", count: 3, piece: "triangles", pieceSg: "triangle", result: "Trapezoid", sides: 4,
      clue: "3 matching triangles fitted together",
      draw: (c1, c2, c3) =>
        `<polygon points="14,54 32,16 50,54" fill="${c1}" stroke="${INK}" stroke-width="1.5"/>` +
        `<polygon points="32,16 68,16 50,54" fill="${c2}" stroke="${INK}" stroke-width="1.5"/>` +
        `<polygon points="50,54 68,16 86,54" fill="${c3}" stroke="${INK}" stroke-width="1.5"/>`
    },
    {
      id: "sq_2tri_trap", count: 3, piece: "1 square and 2 triangles", pieceSg: "shape", result: "Trapezoid", sides: 4,
      clue: "1 square in the middle with 1 triangle on each side",
      draw: (c1, c2, c3) =>
        `<polygon points="12,52 34,20 34,52" fill="${c1}" stroke="${INK}" stroke-width="1.5"/>` +
        `<rect x="34" y="20" width="32" height="32" fill="${c2}" stroke="${INK}" stroke-width="1.5"/>` +
        `<polygon points="66,20 88,52 66,52" fill="${c3}" stroke="${INK}" stroke-width="1.5"/>`
    },
    {
      id: "sq_tri_house", count: 2, piece: "1 square and 1 triangle", pieceSg: "shape", result: "Pentagon (5-sided shape)", sides: 5,
      clue: "1 triangle sitting on top of 1 square",
      draw: (c1, c2) =>
        `<polygon points="50,8 28,30 72,30" fill="${c1}" stroke="${INK}" stroke-width="1.6"/>` +
        `<rect x="28" y="30" width="44" height="30" fill="${c2}" stroke="${INK}" stroke-width="1.6"/>`
    }
  ];

  function composedShapeSvg(fig, c1 = "#bfdbfe", c2 = "#fde68a", c3 = "#bbf7d0") {
    return `<span class="svgwrap"><svg width="104" height="68" viewBox="0 0 100 68" xmlns="http://www.w3.org/2000/svg">${fig.draw(c1, c2, c3)}</svg></span>`;
  }

  function ordinalLineSvg(items) {
    const step = 30, W = items.length * step + 28, Hh = 40;
    const parts = [
      `<text x="12" y="24" text-anchor="middle" font-size="9" font-weight="700" fill="#475569">1st</text>`,
      `<line x1="20" y1="21" x2="26" y2="21" stroke="#475569" stroke-width="1.4"/>`
    ];
    items.forEach((it, i) => {
      const cx = 38 + i * step, cy = 20;
      parts.push(`<rect x="${cx - 12}" y="5" width="24" height="30" rx="4" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>`);
      parts.push(`<text x="${cx}" y="25" text-anchor="middle" font-size="14" fill="${it.col}">${it.sym}</text>`);
    });
    return `<span class="svgwrap"><svg width="${W}" height="${Hh}" viewBox="0 0 ${W} ${Hh}" xmlns="http://www.w3.org/2000/svg" font-family="AH,Arial">${parts.join("")}</svg></span>`;
  }

  const ORD_ICONS = [
    { name: "star", sym: "★", col: "#ca8a04" },
    { name: "heart", sym: "♥", col: "#dc2626" },
    { name: "circle", sym: "●", col: "#2563eb" },
    { name: "square", sym: "■", col: "#16a34a" },
    { name: "triangle", sym: "▲", col: "#9333ea" },
    { name: "diamond", sym: "♦", col: "#ea580c" },
    { name: "flower", sym: "✿", col: "#db2777" },
    { name: "sun", sym: "☀", col: "#d97706" },
    { name: "moon", sym: "☾", col: "#4f46e5" },
    { name: "clover", sym: "♣", col: "#059669" }
  ];

  // ================================================================ 1.MG.1.a
  // Measure and compare length, weight, and volume with nonstandard units
  register({
    code: "1.MG.1.a",
    strand: "MG",
    title: "Nonstandard Measurement & Comparison",
    levels: ["Measure Length with Units", "Compare Weight & Volume", "Measure & Compare All Attributes"],
    build(ctx) {
      // L1: 6 items measuring length in paperclips or cubes
      const l1 = ctx.gen(6, (rng, i) => {
        const obj = rng.pick(MEAS_OBJECTS);
        const unitKind = i % 2 === 0 ? "cube" : "paperclip";
        const unitLabel = unitKind === "cube" ? "cubes" : "paperclips";
        const units = rng.int(3, 10);
        return { id: `mg1a_1_${obj.name}_${unitKind}_${units}`, obj, unitKind, unitLabel, units };
      });
      l1.forEach((it, idx) => {
        ctx.rec(1, idx + 1, `Measure the ${it.obj.name} using ${it.unitLabel}.`,
          `${it.units} ${it.unitLabel}`, `Count each ${it.unitKind} end-to-end`);
      });
      const s1 = sheet(G, ctx, 1, "Nonstandard Measurement", "Measure Length with Units",
        "Count the nonstandard units lined up end-to-end to measure each object.",
        key => grid(l1.map((it, idx) => qcell(idx + 1,
          `How many <b>${it.unitLabel}</b> long is the ${it.obj.name}?`,
          `${nonstdLengthSvg({ obj: it.obj, units: it.units, unitKind: it.unitKind })}` +
          `<div class="qrow">About ${inp(key, it.units, { sm: true, size: 3 })} ${it.unitLabel}</div>`,
          true)), 2),
        `Line up units with no gaps or overlaps → <b>5 cubes</b> long`
      );

      // L2: 3 pan-balance weight comparisons + 3 volume (cups) comparisons
      const l2W = ctx.gen(3, (rng, i) => {
        const pair = rng.pick(HEAVY_LIGHT_PAIRS);
        const swap = rng.int(0, 1) === 1;
        const left = swap ? pair[1] : pair[0];
        const right = swap ? pair[0] : pair[1];
        const tilt = swap ? "right" : "left";
        const askHeavy = i % 2 === 0;
        const ans = askHeavy ? pair[0] : pair[1];
        return { id: `mg1a_2w_${pair[0]}_${swap}_${askHeavy}`, left, right, tilt, askHeavy, ans };
      });
      const l2V = ctx.gen(3, (rng, i) => {
        const c1 = rng.pick(CONTAINERS);
        const c2 = rng.pick(CONTAINERS.filter(c => c.name !== c1.name));
        const u1 = rng.int(2, 9), u2 = rng.int(2, 9);
        if (u1 === u2) return null;
        const askMore = i % 2 === 0;
        const ans = askMore ? (u1 > u2 ? c1.name : c2.name) : (u1 < u2 ? c1.name : c2.name);
        return { id: `mg1a_2v_${c1.name}_${u1}_${c2.name}_${u2}_${askMore}`, c1, c2, u1, u2, askMore, ans };
      });
      l2W.forEach((it, idx) => {
        ctx.rec(2, idx + 1, `Pan balance shows ${it.left} and ${it.right} (${it.tilt} pan is lower). Which is ${it.askHeavy ? "heavier" : "lighter"}?`,
          it.ans, "The lower pan holds the heavier object");
      });
      l2V.forEach((it, idx) => {
        ctx.rec(2, idx + 4, `The ${it.c1.name} holds ${it.u1} cups and the ${it.c2.name} holds ${it.u2} cups. Which holds ${it.askMore ? "more" : "less"}?`,
          it.ans, `${Math.max(it.u1, it.u2)} > ${Math.min(it.u1, it.u2)}`);
      });
      const s2 = sheet(G, ctx, 2, "Nonstandard Measurement", "Compare Weight & Volume",
        "Use each pan balance or measuring cups to compare which object is heavier/lighter or holds more/less.",
        key => grid([
          ...l2W.map((it, idx) => qcell(idx + 1,
            `Which object is <b>${it.askHeavy ? "heavier" : "lighter"}</b>?`,
            `${panBalanceTiltSvg(it.left, it.right, it.tilt)}` +
            choice(key, [it.left, it.right], it.ans === it.left ? 0 : 1), true)),
          ...l2V.map((it, idx) => qcell(idx + 4,
            `Which container holds <b>${it.askMore ? "more" : "less"}</b>?`,
            `<div class="small" style="color:#111"><b>${it.c1.name}</b>: ${it.u1} cups &nbsp;|&nbsp; <b>${it.c2.name}</b>: ${it.u2} cups</div>` +
            `${volumeCupsSvg(it.c1, it.u1)}` +
            choice(key, [it.c1.name, it.c2.name], it.ans === it.c1.name ? 0 : 1), true))
        ], 2),
        `Lower pan = <b>heavier</b> &nbsp;|&nbsp; More cups = <b>holds more</b>`
      );

      // L3: 2 length comparisons + 2 cube-balance weights + 2 cup-volume comparisons (with differences)
      const l3L = ctx.gen(2, (rng, i) => {
        const objA = rng.pick(MEAS_OBJECTS);
        const objB = rng.pick(MEAS_OBJECTS.filter(o => o.name !== objA.name));
        const uA = rng.int(4, 10), uB = rng.int(3, 9);
        if (Math.abs(uA - uB) < 2) return null;
        const unitKind = i === 0 ? "cube" : "paperclip";
        const unitLabel = unitKind === "cube" ? "cubes" : "paperclips";
        const longer = uA > uB ? objA.name : objB.name;
        const diff = Math.abs(uA - uB);
        return { id: `mg1a_3l_${objA.name}_${uA}_${objB.name}_${uB}_${unitKind}`, objA, objB, uA, uB, unitKind, unitLabel, longer, diff };
      });
      const l3W = ctx.gen(2, rng => {
        const obj = rng.pick(BALANCE_ITEMS);
        const cubes = rng.int(3, 10);
        const other = rng.pick(BALANCE_ITEMS.filter(x => x !== obj));
        const otherCubes = rng.int(3, 10);
        if (cubes === otherCubes) return null;
        const heavier = cubes > otherCubes ? obj : other;
        return { id: `mg1a_3w_${obj}_${cubes}_${other}_${otherCubes}`, obj, cubes, other, otherCubes, heavier };
      });
      const l3V = ctx.gen(2, rng => {
        const c1 = rng.pick(CONTAINERS);
        const c2 = rng.pick(CONTAINERS.filter(c => c.name !== c1.name));
        const u1 = rng.int(3, 10), u2 = rng.int(2, 9);
        if (u1 <= u2) return null;
        return { id: `mg1a_3v_${c1.name}_${u1}_${c2.name}_${u2}`, c1, c2, u1, u2, diff: u1 - u2 };
      });
      l3L.forEach((it, idx) => {
        ctx.rec(3, idx + 1, `Compare ${it.objA.name} (${it.uA} ${it.unitLabel}) and ${it.objB.name} (${it.uB} ${it.unitLabel}). Which is longer and by how many?`,
          `${it.longer}, by ${it.diff} ${it.unitLabel}`, `${Math.max(it.uA, it.uB)} − ${Math.min(it.uA, it.uB)} = ${it.diff}`);
      });
      l3W.forEach((it, idx) => {
        ctx.rec(3, idx + 3, `The ${it.obj} balances ${it.cubes} cubes. The ${it.other} balances ${it.otherCubes} cubes. Count cubes and find the heavier object.`,
          `${it.cubes} cubes; heavier: ${it.heavier}`, `${it.obj}=${it.cubes}, ${it.other}=${it.otherCubes}`);
      });
      l3V.forEach((it, idx) => {
        ctx.rec(3, idx + 5, `The ${it.c1.name} holds ${it.u1} cups. The ${it.c2.name} holds ${it.u2} cups. How many more cups does the ${it.c1.name} hold?`,
          `${it.diff} cups`, `${it.u1} − ${it.u2} = ${it.diff}`);
      });
      const s3 = sheet(G, ctx, 3, "Nonstandard Measurement", "Compare Length, Weight & Volume",
        "Measure with nonstandard units and compare how much longer, heavier, or more each object holds.",
        key => grid([
          ...l3L.map((it, idx) => qcell(idx + 1,
            `Which is <b>longer</b>, and by how many ${it.unitLabel}?`,
            `${compareLengthSvg({ objA: it.objA, unitsA: it.uA, objB: it.objB, unitsB: it.uB, unitKind: it.unitKind })}` +
            choice(key, [it.objA.name, it.objB.name], it.longer === it.objA.name ? 0 : 1) +
            `<div class="qrow">Longer by ${inp(key, it.diff, { sm: true, size: 2 })} ${it.unitLabel}</div>`, true)),
          ...l3W.map((it, idx) => qcell(idx + 3,
            `The <b>${it.other}</b> weighs <b>${it.otherCubes} cubes</b>. Count the ${it.obj}'s cubes:`,
            `${panBalanceCubesSvg(it.obj, it.cubes)}` +
            `<div class="qrow">${it.obj} = ${inp(key, it.cubes, { sm: true, size: 2 })} cubes</div>` +
            choice(key, [`${it.obj} is heavier`, `${it.other} is heavier`], it.heavier === it.obj ? 0 : 1), true)),
          ...l3V.map((it, idx) => qcell(idx + 5,
            `Count the cups for the <b>${it.c1.name}</b>. The ${it.c2.name} holds <b>${it.u2} cups</b>.`,
            `${volumeCupsSvg(it.c1, it.u1)}` +
            `<div class="qrow">The ${it.c1.name} holds ${inp(key, it.diff, { sm: true, size: 2 })} more cups.</div>`, true))
        ], 2),
        `8 cubes − 5 cubes = <b>3 cubes longer</b>`
      );

      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // ================================================================ 1.MG.1.b
  // Measure the same object with two different units and compare
  register({
    code: "1.MG.1.b",
    strand: "MG",
    title: "Measuring with Two Different Units",
    levels: ["Count Both Units", "More Units or Fewer Units?", "Smaller Units Take More"],
    build(ctx) {
      // L1: 4 items showing same object with 2 different-sized units
      const l1 = ctx.gen(4, rng => {
        const obj = rng.pick(MEAS_OBJECTS);
        const up = rng.pick(TWO_UNIT_PAIRS);
        const bigCount = rng.int(2, up.ratio === 3 ? 3 : 5);
        const smallCount = bigCount * up.ratio;
        return { id: `mg1b_1_${obj.name}_${up.small}_${up.big}_${bigCount}`, obj, up, smallCount, bigCount };
      });
      l1.forEach((it, idx) => {
        ctx.rec(1, idx + 1, `The ${it.obj.name} measures ${it.smallCount} ${it.up.small} and ${it.bigCount} ${it.up.big}. Which unit took MORE?`,
          `${it.smallCount} ${it.up.small}, ${it.bigCount} ${it.up.big}; More: ${it.up.small}`, "Smaller units take more to cover the same length");
      });
      const s1 = sheet(G, ctx, 1, "Two Different Units", "Count Both Units",
        "Measure the same object with two different-sized units. Count each unit and choose which took MORE.",
        key => grid(l1.map((it, idx) => qcell(idx + 1,
          `Measure the <b>${it.obj.name}</b> with both units:`,
          `${twoUnitsLengthSvg({
            obj: it.obj, smallCount: it.smallCount, sKind: it.up.sKind, smallLabel: it.up.small,
            bigCount: it.bigCount, bKind: it.up.bKind, bigLabel: it.up.big
          })}` +
          `<div class="qrow">${inp(key, it.smallCount, { sm: true, size: 2 })} ${it.up.small} &nbsp;|&nbsp; ${inp(key, it.bigCount, { sm: true, size: 2 })} ${it.up.big}</div>` +
          `<div class="qrow"><span class="small">Which took MORE?</span> ${choice(key, [it.up.small, it.up.big], 0)}</div>`,
          true)), 2),
        `Same crayon: <b>6 cubes</b> or <b>3 paperclips</b> → cubes are smaller, so it takes <b>more cubes</b>`
      );

      // L2: 6 items comparing unit sizes in context (more vs. fewer)
      const UNIT_SCENARIOS = [
        { small: "paperclips", big: "new pencils" },
        { small: "pennies", big: "crayons" },
        { small: "connecting cubes", big: "craft sticks" },
        { small: "buttons", big: "markers" },
        { small: "beans", big: "spoons" },
        { small: "erasers", big: "paintbrushes" },
        { small: "cubes", big: "straws" },
        { small: "paperclips", big: "shoes" }
      ];
      const ROOM_THINGS = ["desk", "book", "table", "mat", "poster", "shelf", "lunchbox", "folder", "clipboard", "whiteboard"];
      const l2 = ctx.gen(6, (rng, i) => {
        const name = rng.pick(NAMES);
        const thing = rng.pick(ROOM_THINGS);
        const sc = rng.pick(UNIT_SCENARIOS);
        const askMore = i % 2 === 0;
        const swapOpts = rng.int(0, 1) === 1;
        const opts = swapOpts ? [sc.big, sc.small] : [sc.small, sc.big];
        const ans = askMore ? sc.small : sc.big;
        return { id: `mg1b_2_${name}_${thing}_${sc.small}_${askMore}`, name, thing, sc, askMore, opts, ans, ansIdx: opts.indexOf(ans) };
      });
      l2.forEach((it, idx) => {
        ctx.rec(2, idx + 1, `${it.name} measures a ${it.thing} with ${it.sc.small} and with ${it.sc.big}. Which takes ${it.askMore ? "MORE" : "FEWER"} units?`,
          it.ans, it.askMore ? "Smaller units take MORE" : "Larger units take FEWER");
      });
      const s2 = sheet(G, ctx, 2, "Two Different Units", "More Units or Fewer Units?",
        "Think about the size of each unit. Choose which unit takes MORE or FEWER to measure the same object.",
        key => grid(l2.map((it, idx) => qcell(idx + 1,
          `${it.name} measures a <b>${it.thing}</b> with ${it.sc.small} and with ${it.sc.big}.`,
          `<div class="small" style="color:#111">Which unit will take <b>${it.askMore ? "MORE" : "FEWER"}</b> to measure the ${it.thing}?</div>` +
          choice(key, it.opts, it.ansIdx), false)), 2),
        `<b>Smaller</b> unit → <b>MORE</b> units &nbsp;|&nbsp; <b>Larger</b> unit → <b>FEWER</b> units`
      );

      // L3: 4 items combining visual measurement, difference, and reasoning rule
      const l3 = ctx.gen(4, (rng, i) => {
        const obj = rng.pick(MEAS_OBJECTS);
        const up = rng.pick(TWO_UNIT_PAIRS);
        const bigCount = rng.int(2, up.ratio === 3 ? 3 : 5);
        const smallCount = bigCount * up.ratio;
        const diff = smallCount - bigCount;
        const askWhy = i % 2 === 0;
        return { id: `mg1b_3_${obj.name}_${up.small}_${bigCount}_${askWhy}`, obj, up, smallCount, bigCount, diff, askWhy };
      });
      l3.forEach((it, idx) => {
        ctx.rec(3, idx + 1, `The ${it.obj.name} is ${it.smallCount} ${it.up.small} or ${it.bigCount} ${it.up.big}. How many more ${it.up.small} than ${it.up.big}? Why?`,
          `${it.diff} more; ${it.up.small} are smaller`, `${it.smallCount} − ${it.bigCount} = ${it.diff}`);
      });
      const s3 = sheet(G, ctx, 3, "Two Different Units", "Explain Unit Size & Count",
        "Compare the two measurements of each object. Find how many more small units it took and choose why.",
        key => grid(l3.map((it, idx) => qcell(idx + 1,
          `The <b>${it.obj.name}</b> is measured two ways:`,
          `${twoUnitsLengthSvg({
            obj: it.obj, smallCount: it.smallCount, sKind: it.up.sKind, smallLabel: it.up.small,
            bigCount: it.bigCount, bKind: it.up.bKind, bigLabel: it.up.big
          })}` +
          `<div class="qrow">It took ${inp(key, it.diff, { sm: true, size: 2 })} more ${it.up.small} than ${it.up.big}.</div>` +
          choice(key, [
            `${it.up.small} are smaller`,
            `${it.up.small} are larger`
          ], 0), true)), 2),
        `8 cubes − 4 paperclips = <b>4 more</b> because <b>cubes are smaller</b>`
      );

      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // ================================================================ 1.MG.1 (Parent)
  register({
    code: "1.MG.1",
    strand: "MG",
    title: "Nonstandard Measurement Review",
    parent: ["1.MG.1.a", "1.MG.1.b"],
    levels: ["Measure & Compare Lengths", "Weight & Volume Review", "Two Units & Measurement Challenge"],
    build(ctx) {
      // L1: 4 single-object lengths + 2 compare two lengths
      const l1a = ctx.gen(4, (rng, i) => {
        const obj = rng.pick(MEAS_OBJECTS);
        const unitKind = i % 2 === 0 ? "cube" : "paperclip";
        const unitLabel = unitKind === "cube" ? "cubes" : "paperclips";
        const units = rng.int(3, 9);
        return { id: `mg1_1a_${obj.name}_${unitKind}_${units}`, obj, unitKind, unitLabel, units };
      });
      const l1b = ctx.gen(2, (rng, i) => {
        const objA = rng.pick(MEAS_OBJECTS);
        const objB = rng.pick(MEAS_OBJECTS.filter(o => o.name !== objA.name));
        const uA = rng.int(3, 9), uB = rng.int(3, 9);
        if (uA === uB) return null;
        const askShort = i === 1;
        const ans = askShort ? (uA < uB ? objA.name : objB.name) : (uA > uB ? objA.name : objB.name);
        return { id: `mg1_1b_${objA.name}_${uA}_${objB.name}_${uB}_${askShort}`, objA, objB, uA, uB, askShort, ans };
      });
      l1a.forEach((it, idx) => ctx.rec(1, idx + 1, `Length of ${it.obj.name} in ${it.unitLabel}`, `${it.units} ${it.unitLabel}`, "1.MG.1.a"));
      l1b.forEach((it, idx) => ctx.rec(1, idx + 5, `Which is ${it.askShort ? "shorter" : "longer"}: ${it.objA.name} (${it.uA}) or ${it.objB.name} (${it.uB})?`, it.ans, "1.MG.1.a"));
      const s1 = sheet(G, ctx, 1, "Nonstandard Measurement Review", "Measure & Compare Lengths",
        "Count the nonstandard units to measure and compare lengths.",
        key => grid([
          ...l1a.map((it, idx) => qcell(idx + 1,
            `How many <b>${it.unitLabel}</b> long is the ${it.obj.name}?`,
            `${nonstdLengthSvg({ obj: it.obj, units: it.units, unitKind: it.unitKind })}` +
            `<div class="qrow">${inp(key, it.units, { sm: true, size: 3 })} ${it.unitLabel}</div>`, true)),
          ...l1b.map((it, idx) => qcell(idx + 5,
            `Which object is <b>${it.askShort ? "shorter" : "longer"}</b>?`,
            `${compareLengthSvg({ objA: it.objA, unitsA: it.uA, objB: it.objB, unitsB: it.uB, unitKind: "cube" })}` +
            choice(key, [it.objA.name, it.objB.name], it.ans === it.objA.name ? 0 : 1), true))
        ], 2),
        `Count units end-to-end with no gaps`
      );

      // L2: 3 weight + 3 volume
      const l2W = ctx.gen(3, (rng, i) => {
        if (i < 2) {
          const pair = rng.pick(HEAVY_LIGHT_PAIRS);
          const swap = rng.int(0, 1) === 1;
          const left = swap ? pair[1] : pair[0], right = swap ? pair[0] : pair[1];
          const tilt = swap ? "right" : "left";
          const askHeavy = i === 0;
          const ans = askHeavy ? pair[0] : pair[1];
          return { id: `mg1_2w_t_${pair[0]}_${swap}_${askHeavy}`, kind: "tilt", left, right, tilt, askHeavy, ans };
        }
        const obj = rng.pick(BALANCE_ITEMS);
        const cubes = rng.int(4, 10);
        return { id: `mg1_2w_c_${obj}_${cubes}`, kind: "cubes", obj, cubes };
      });
      const l2V = ctx.gen(3, (rng, i) => {
        const c1 = rng.pick(CONTAINERS);
        const c2 = rng.pick(CONTAINERS.filter(c => c.name !== c1.name));
        const u1 = rng.int(2, 9), u2 = rng.int(2, 9);
        if (u1 === u2) return null;
        const askMore = i !== 1;
        const ans = askMore ? (u1 > u2 ? c1.name : c2.name) : (u1 < u2 ? c1.name : c2.name);
        return { id: `mg1_2v_${c1.name}_${u1}_${c2.name}_${u2}_${askMore}`, c1, c2, u1, u2, askMore, ans };
      });
      l2W.forEach((it, idx) => {
        if (it.kind === "tilt") ctx.rec(2, idx + 1, `Pan balance: ${it.left} vs ${it.right}. Which is ${it.askHeavy ? "heavier" : "lighter"}?`, it.ans, "1.MG.1.a");
        else ctx.rec(2, idx + 1, `How many cubes balance the ${it.obj}?`, `${it.cubes} cubes`, "1.MG.1.a");
      });
      l2V.forEach((it, idx) => ctx.rec(2, idx + 4, `${it.c1.name} (${it.u1} cups) vs ${it.c2.name} (${it.u2} cups). Which holds ${it.askMore ? "more" : "less"}?`, it.ans, "1.MG.1.a"));
      const s2 = sheet(G, ctx, 2, "Nonstandard Measurement Review", "Weight & Volume Comparisons",
        "Use pan balances and measuring cups to measure and compare weight and volume.",
        key => grid([
          ...l2W.map((it, idx) => it.kind === "tilt"
            ? qcell(idx + 1, `Which is <b>${it.askHeavy ? "heavier" : "lighter"}</b>?`,
                `${panBalanceTiltSvg(it.left, it.right, it.tilt)}` +
                choice(key, [it.left, it.right], it.ans === it.left ? 0 : 1), true)
            : qcell(idx + 1, `How many <b>cubes</b> balance the ${it.obj}?`,
                `${panBalanceCubesSvg(it.obj, it.cubes)}` +
                `<div class="qrow">${inp(key, it.cubes, { sm: true, size: 3 })} cubes</div>`, true)),
          ...l2V.map((it, idx) => qcell(idx + 4,
            `Which holds <b>${it.askMore ? "more" : "less"}</b>?`,
            `<div class="small" style="color:#111"><b>${it.c1.name}</b>: ${it.u1} cups &nbsp;|&nbsp; <b>${it.c2.name}</b>: ${it.u2} cups</div>` +
            `${volumeCupsSvg(it.c1, it.u1)}` +
            choice(key, [it.c1.name, it.c2.name], it.ans === it.c1.name ? 0 : 1), true))
        ], 2),
        `Lower pan = heavier &nbsp;|&nbsp; More cups = holds more`
      );

      // L3: 2 two-unit comparisons (1.MG.1.b) + 1 length diff + 1 volume diff (1.MG.1.a)
      const l3Two = ctx.gen(2, rng => {
        const obj = rng.pick(MEAS_OBJECTS);
        const up = rng.pick(TWO_UNIT_PAIRS);
        const bigCount = rng.int(2, up.ratio === 3 ? 3 : 5);
        const smallCount = bigCount * up.ratio;
        return { id: `mg1_3t_${obj.name}_${up.small}_${bigCount}`, obj, up, smallCount, bigCount };
      });
      const l3Len = ctx.gen(1, rng => {
        const objA = rng.pick(MEAS_OBJECTS);
        const objB = rng.pick(MEAS_OBJECTS.filter(o => o.name !== objA.name));
        const uA = rng.int(6, 10), uB = rng.int(2, uA - 2);
        return { id: `mg1_3l_${objA.name}_${uA}_${objB.name}_${uB}`, objA, objB, uA, uB, diff: uA - uB };
      })[0];
      const l3Vol = ctx.gen(1, rng => {
        const c1 = rng.pick(CONTAINERS);
        const c2 = rng.pick(CONTAINERS.filter(c => c.name !== c1.name));
        const u1 = rng.int(5, 10), u2 = rng.int(2, u1 - 2);
        return { id: `mg1_3v_${c1.name}_${u1}_${c2.name}_${u2}`, c1, c2, u1, u2, diff: u1 - u2 };
      })[0];

      l3Two.forEach((it, idx) => ctx.rec(3, idx + 1, `${it.obj.name}: ${it.smallCount} ${it.up.small} vs ${it.bigCount} ${it.up.big}. Count both & pick smaller unit.`, `${it.smallCount} ${it.up.small}, ${it.bigCount} ${it.up.big}; smaller: ${it.up.small}`, "1.MG.1.b"));
      ctx.rec(3, 3, `How many more cubes long is the ${l3Len.objA.name} (${l3Len.uA}) than the ${l3Len.objB.name} (${l3Len.uB})?`, `${l3Len.diff} cubes`, "1.MG.1.a");
      ctx.rec(3, 4, `How many more cups does the ${l3Vol.c1.name} (${l3Vol.u1}) hold than the ${l3Vol.c2.name} (${l3Vol.u2})?`, `${l3Vol.diff} cups`, "1.MG.1.a");
      const s3 = sheet(G, ctx, 3, "Nonstandard Measurement Review", "Two Units & Measurement Challenge",
        "Measure with two different-sized units and find how much longer or how many more cups.",
        key => grid([
          ...l3Two.map((it, idx) => qcell(idx + 1,
            `Measure the <b>${it.obj.name}</b> two ways. Which unit is <b>smaller</b>?`,
            `${twoUnitsLengthSvg({ obj: it.obj, smallCount: it.smallCount, sKind: it.up.sKind, smallLabel: it.up.small, bigCount: it.bigCount, bKind: it.up.bKind, bigLabel: it.up.big })}` +
            `<div class="qrow">${inp(key, it.smallCount, { sm: true, size: 2 })} ${it.up.small} &nbsp;|&nbsp; ${inp(key, it.bigCount, { sm: true, size: 2 })} ${it.up.big}</div>` +
            choice(key, [it.up.small, it.up.big], 0), true)),
          qcell(3, `How many <b>more cubes</b> long is the ${l3Len.objA.name} than the ${l3Len.objB.name}?`,
            `${compareLengthSvg({ objA: l3Len.objA, unitsA: l3Len.uA, objB: l3Len.objB, unitsB: l3Len.uB, unitKind: "cube" })}` +
            `<div class="qrow">${inp(key, l3Len.diff, { sm: true, size: 3 })} more cubes</div>`, true),
          qcell(4, `The ${l3Vol.c2.name} holds <b>${l3Vol.u2} cups</b>. How many more cups does the ${l3Vol.c1.name} hold?`,
            `${volumeCupsSvg(l3Vol.c1, l3Vol.u1)}` +
            `<div class="qrow">${inp(key, l3Vol.diff, { sm: true, size: 3 })} more cups</div>`, true)
        ], 2),
        `Smaller units take <b>more</b> to measure the same length`
      );

      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // ================================================================ 1.MG.2.a
  // Describe triangles, squares, rectangles (sides, vertices) and circles (round)
  const G1_SHAPES = [
    { kind: "circle", name: "Circle", sides: 0, verts: 0, edge: "curved (round)", desc: "round with 0 straight sides and 0 vertices" },
    { kind: "triangle", name: "Triangle", sides: 3, verts: 3, edge: "straight", desc: "3 straight sides and 3 vertices" },
    { kind: "square", name: "Square", sides: 4, verts: 4, edge: "straight", desc: "4 equal straight sides and 4 vertices" },
    { kind: "rectangle", name: "Rectangle", sides: 4, verts: 4, edge: "straight", desc: "4 straight sides (opposite sides equal) and 4 vertices" }
  ];

  register({
    code: "1.MG.2.a",
    strand: "MG",
    title: "Describing 2D Shapes",
    levels: ["Count Sides & Vertices", "Straight Sides or Round?", "Describe & Compare Attributes"],
    build(ctx) {
      // L1: 6 shapes (count sides and vertices)
      const l1 = ctx.gen(6, (rng, i) => {
        const sp = i < 4 ? G1_SHAPES[i] : rng.pick(G1_SHAPES);
        const fill = rng.pick(SHAPE_COLORS);
        const angle = sp.kind === "circle" ? 0 : rng.pick([0, 90, 180, 270]);
        const variant = sp.kind === "triangle" ? rng.pick(["triangle", "right_triangle"]) : sp.kind;
        return { id: `mg2a_1_${i}_${sp.kind}_${variant}_${angle}_${fill}`, sp, fill, angle, variant };
      });
      l1.forEach((it, idx) => {
        ctx.rec(1, idx + 1, `Count sides and vertices of the ${it.sp.name}.`,
          `${it.sp.sides} sides, ${it.sp.verts} vertices`, it.sp.desc);
      });
      const s1 = sheet(G, ctx, 1, "Describing 2D Shapes", "Count Sides & Vertices",
        "Look at each plane figure. Write how many straight sides and how many vertices (corners) it has.",
        key => grid(l1.map((it, idx) => qcell(idx + 1,
          `Describe this <b>${it.sp.name}</b>:`,
          `${it.angle === 0 && it.variant === it.sp.kind ? shapeSvg(it.sp.kind, { size: 68, fill: it.fill }) : rotShapeSvg(it.variant, { size: 68, fill: it.fill, angle: it.angle })}` +
          `<div class="qrow">Sides: ${inp(key, it.sp.sides, { sm: true, size: 2 })} &nbsp; Vertices: ${inp(key, it.sp.verts, { sm: true, size: 2 })}</div>`,
          true)), 2),
        `Triangle: <b>3</b> sides, <b>3</b> vertices &nbsp;|&nbsp; Circle: <b>0</b> sides, <b>0</b> vertices`
      );

      // L2: 6 attribute choices (curved/round vs. straight, equal sides, etc.)
      const L2_PROMPTS = [
        { sp: G1_SHAPES[0], q: "How would you describe the edge of this circle?", ok: "Round and curved", bad: ["3 straight sides", "4 straight sides"] },
        { sp: G1_SHAPES[1], q: "Which sentence is TRUE about this triangle?", ok: "3 straight sides and 3 vertices", bad: ["4 straight sides and 4 vertices", "Round with 0 vertices"] },
        { sp: G1_SHAPES[2], q: "Which sentence is TRUE about this square?", ok: "4 equal sides and 4 vertices", bad: ["3 equal sides and 3 vertices", "2 curved edges"] },
        { sp: G1_SHAPES[3], q: "Which sentence is TRUE about this rectangle?", ok: "4 straight sides and 4 vertices", bad: ["3 straight sides and 3 vertices", "0 sides and 0 vertices"] },
        { sp: G1_SHAPES[0], q: "Does a circle have any vertices (corners)?", ok: "No, 0 vertices", bad: ["Yes, 1 vertex", "Yes, 4 vertices"] },
        { sp: G1_SHAPES[2], q: "What makes a square special among 4-sided shapes?", ok: "All 4 sides are equal", bad: ["It has curved sides", "It has only 3 corners"] },
        { sp: G1_SHAPES[1], q: "How many vertices (corners) does every triangle have?", ok: "3 vertices", bad: ["4 vertices", "0 vertices"] },
        { sp: G1_SHAPES[3], q: "What kind of sides does a rectangle have?", ok: "4 straight sides", bad: ["4 curved sides", "3 straight sides"] }
      ];
      const l2 = ctx.gen(6, rng => {
        const p = rng.pick(L2_PROMPTS);
        const fill = rng.pick(SHAPE_COLORS);
        const ch = shuffleChoices(rng, p.ok, p.bad);
        return { id: `mg2a_2_${p.q}_${fill}`, p, fill, ch };
      });
      l2.forEach((it, idx) => {
        ctx.rec(2, idx + 1, `${it.p.q} (${it.p.sp.name})`, it.p.ok, it.p.sp.desc);
      });
      const s2 = sheet(G, ctx, 2, "Describing 2D Shapes", "Straight Sides or Round?",
        "Look at each shape and choose the description that matches its sides and vertices.",
        key => grid(l2.map((it, idx) => qcell(idx + 1,
          it.p.q,
          `${shapeSvg(it.p.sp.kind, { size: 60, fill: it.fill })}` +
          choice(key, it.ch.opts, it.ch.idx), true)), 2),
        `A <b>circle</b> is round (curved); triangles, squares, and rectangles have <b>straight sides</b>.`
      );

      // L3: 6 compare-two-shapes / full description items
      const l3 = ctx.gen(6, (rng, i) => {
        const pair = rng.shuffle(G1_SHAPES).slice(0, 2);
        const [a, b] = pair;
        const fillA = rng.pick(SHAPE_COLORS);
        const fillB = rng.pick(SHAPE_COLORS.filter(c => c !== fillA));
        const mode = i % 3; // 0: total sides, 1: which has more vertices, 2: how many more sides
        if (mode === 0) {
          return { id: `mg2a_3_tot_${a.kind}_${b.kind}_${fillA}`, mode, a, b, fillA, fillB, ans: a.sides + b.sides };
        }
        if (a.verts === b.verts) return null;
        if (mode === 1) {
          const more = a.verts > b.verts ? a.name : b.name;
          return { id: `mg2a_3_more_${a.kind}_${b.kind}_${fillA}`, mode, a, b, fillA, fillB, ans: more };
        }
        const diff = Math.abs(a.sides - b.sides);
        const big = a.sides > b.sides ? a : b;
        const sm = a.sides > b.sides ? b : a;
        return { id: `mg2a_3_diff_${big.kind}_${sm.kind}_${fillA}`, mode, a: big, b: sm, fillA, fillB, ans: diff };
      });
      l3.forEach((it, idx) => {
        if (it.mode === 0) ctx.rec(3, idx + 1, `Total sides of a ${it.a.name} and a ${it.b.name}`, String(it.ans), `${it.a.sides} + ${it.b.sides} = ${it.ans}`);
        else if (it.mode === 1) ctx.rec(3, idx + 1, `Which has MORE vertices: ${it.a.name} or ${it.b.name}?`, it.ans, `${it.a.verts} vs ${it.b.verts}`);
        else ctx.rec(3, idx + 1, `How many more sides does a ${it.a.name} have than a ${it.b.name}?`, String(it.ans), `${it.a.sides} − ${it.b.sides} = ${it.ans}`);
      });
      const s3 = sheet(G, ctx, 3, "Describing 2D Shapes", "Compare Shape Attributes",
        "Compare the sides and vertices of each pair of plane figures.",
        key => grid(l3.map((it, idx) => {
          const figs = `<div class="qrow">${shapeSvg(it.a.kind, { size: 58, fill: it.fillA })}${shapeSvg(it.b.kind, { size: 58, fill: it.fillB })}</div>`;
          if (it.mode === 0) {
            return qcell(idx + 1, `How many <b>total sides</b> do both shapes have together?`,
              `${figs}<div class="qrow">Total sides: ${inp(key, it.ans, { sm: true, size: 3 })}</div>`, true);
          }
          if (it.mode === 1) {
            return qcell(idx + 1, `Which shape has <b>more vertices</b>?`,
              `${figs}` + choice(key, [it.a.name, it.b.name], it.ans === it.a.name ? 0 : 1), true);
          }
          return qcell(idx + 1, `How many <b>more sides</b> does the ${it.a.name} have than the ${it.b.name}?`,
            `${figs}<div class="qrow">${inp(key, it.ans, { sm: true, size: 3 })} more sides</div>`, true);
        }), 2),
        `Rectangle (4) + Triangle (3) = <b>7 sides altogether</b>`
      );

      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // ================================================================ 1.MG.2.b
  // Sort plane figures by sides, vertices, and curved/straight edges
  register({
    code: "1.MG.2.b",
    strand: "MG",
    title: "Sorting Plane Figures",
    levels: ["Which Does Not Belong?", "Sort into Attribute Bins", "Find the Sorting Rule"],
    build(ctx) {
      // L1: 6 "Which shape does NOT belong?" items (3 match rule, 1 odd one out)
      const ODD_RULES = [
        { rule: "3 have straight sides; 1 is round (curved)", good: ["triangle", "square", "rectangle"], odd: "circle" },
        { rule: "3 have 4 sides; 1 has 3 sides", good: ["square", "rectangle", "square"], odd: "triangle" },
        { rule: "3 have 4 vertices; 1 has 0 vertices", good: ["square", "rectangle", "rectangle"], odd: "circle" },
        { rule: "3 have 3 sides; 1 has 4 sides", good: ["triangle", "right_triangle", "triangle"], odd: "square" },
        { rule: "3 have 3 vertices; 1 is round", good: ["triangle", "right_triangle", "triangle"], odd: "circle" },
        { rule: "3 are round (0 sides); 1 has straight sides", good: ["circle", "circle", "circle"], odd: "rectangle" },
        { rule: "3 have 3 sides; 1 has 4 sides", good: ["triangle", "right_triangle", "triangle"], odd: "rectangle" },
        { rule: "3 are round (curved); 1 has 3 sides", good: ["circle", "circle", "circle"], odd: "triangle" }
      ];
      const l1 = ctx.gen(6, rng => {
        const r = rng.pick(ODD_RULES);
        const oddPos = rng.int(0, 3);
        const list = [];
        let gi = 0;
        for (let i = 0; i < 4; i++) {
          const kind = i === oddPos ? r.odd : r.good[gi++];
          const ang = kind === "circle" ? 0 : rng.pick([0, 90, 180]);
          const fill = rng.pick(SHAPE_COLORS);
          list.push({ kind, ang, fill, letter: "ABCD"[i] });
        }
        return { id: `mg2b_1_${r.rule}_${oddPos}_${list[0].fill}_${list[1].ang}`, r, oddPos, list, ansLetter: "ABCD"[oddPos] };
      });
      l1.forEach((it, idx) => {
        ctx.rec(1, idx + 1, `Shapes A–D: which shape does NOT belong?`, it.ansLetter, it.r.rule);
      });
      const s1 = sheet(G, ctx, 1, "Sorting Plane Figures", "Which Shape Does Not Belong?",
        "Look at the sides and vertices of the four shapes. Choose the letter of the shape that does NOT belong.",
        key => grid(l1.map((it, idx) => qcell(idx + 1,
          `Which shape does <b>NOT</b> belong?`,
          `<div class="qrow">${it.list.map(x => `<div style="text-align:center">${rotShapeSvg(x.kind, { size: 48, angle: x.ang, fill: x.fill })}<div class="small"><b>${x.letter}</b></div></div>`).join("")}</div>` +
          choice(key, ["A", "B", "C", "D"], it.oddPos), true)), 2),
        `Three shapes have straight sides, one is round → the <b>circle</b> does not belong.`
      );

      // L2: 6 "Sort this shape into the correct bin" items
      const l2 = ctx.gen(6, (rng, i) => {
        const sp = i < 4 ? G1_SHAPES[i] : rng.pick(G1_SHAPES);
        const variant = sp.kind === "triangle" ? rng.pick(["triangle", "right_triangle"]) : sp.kind;
        const ang = sp.kind === "circle" ? 0 : rng.pick([0, 30, 45, 90]);
        const fill = rng.pick(SHAPE_COLORS);
        const mode = i % 2; // 0: sides/vertices bins, 1: straight vs curved bins
        const bins = mode === 0
          ? ["0 sides (round)", "3 sides & 3 vertices", "4 sides & 4 vertices"]
          : ["Curved edge (round)", "Straight sides"];
        const ansIdx = mode === 0
          ? (sp.sides === 0 ? 0 : (sp.sides === 3 ? 1 : 2))
          : (sp.sides === 0 ? 0 : 1);
        return { id: `mg2b_2_${sp.kind}_${variant}_${ang}_${mode}_${fill}`, sp, variant, ang, fill, bins, ansIdx };
      });
      l2.forEach((it, idx) => {
        ctx.rec(2, idx + 1, `Sort the ${it.sp.name} into the right bin.`, it.bins[it.ansIdx], it.sp.desc);
      });
      const s2 = sheet(G, ctx, 2, "Sorting Plane Figures", "Sort into Attribute Bins",
        "Look at each plane figure and choose the sorting bin where it belongs.",
        key => grid(l2.map((it, idx) => qcell(idx + 1,
          `Which sorting bin does this shape belong in?`,
          `${rotShapeSvg(it.variant, { size: 62, angle: it.ang, fill: it.fill })}` +
          choice(key, it.bins, it.ansIdx), true)), 2),
        `A square has 4 sides and 4 corners → <b>4 sides & 4 vertices</b>`
      );

      // L3: 4 items showing 2 sorted groups (Group A & Group B) -> identify the sorting rule
      const SORT_RULES = [
        { a: ["circle", "circle", "circle"], b: ["triangle", "square", "rectangle"], ok: "Curved edge vs. straight sides", bad: ["3 sides vs. 4 sides", "Big shapes vs. small shapes"] },
        { a: ["triangle", "right_triangle", "triangle"], b: ["square", "rectangle", "square"], ok: "3 vertices vs. 4 vertices", bad: ["Curved vs. straight edges", "All squares vs. all circles"] },
        { a: ["square", "square", "square"], b: ["triangle", "circle", "rectangle"], ok: "4 equal sides vs. not 4 equal sides", bad: ["3 sides vs. 4 sides", "All curved vs. all straight"] },
        { a: ["rectangle", "square", "rectangle"], b: ["triangle", "circle", "right_triangle"], ok: "4 sides vs. fewer than 4 sides", bad: ["Curved vs. straight edges", "All triangles vs. all circles"] },
        { a: ["triangle", "right_triangle"], b: ["circle", "circle", "circle"], ok: "3 straight sides vs. round (0 sides)", bad: ["4 sides vs. 3 sides", "All rectangles vs. all squares"] },
        { a: ["square", "rectangle", "square"], b: ["triangle", "right_triangle"], ok: "4 sides vs. 3 sides", bad: ["Round vs. straight", "0 vertices vs. 4 vertices"] }
      ];
      const l3 = ctx.gen(4, rng => {
        const sr = rng.pick(SORT_RULES);
        const fillA = rng.pick(SHAPE_COLORS);
        const fillB = rng.pick(SHAPE_COLORS.filter(c => c !== fillA));
        const ch = shuffleChoices(rng, sr.ok, sr.bad);
        return { id: `mg2b_3_${sr.ok}_${fillA}_${fillB}`, sr, fillA, fillB, ch };
      });
      l3.forEach((it, idx) => {
        ctx.rec(3, idx + 1, `Find the sorting rule for Group A (${it.sr.a.length} shapes) and Group B (${it.sr.b.length} shapes).`,
          `${it.sr.ok}; Group A has ${it.sr.a.length}`, "Compare sides, vertices, and curved/straight edges");
      });
      const s3 = sheet(G, ctx, 3, "Sorting Plane Figures", "Find the Sorting Rule",
        "Look at how the shapes were sorted into Group A and Group B. Choose the sorting rule and count Group A.",
        key => grid(l3.map((it, idx) => qcell(idx + 1,
          `How were these shapes sorted?`,
          `<div class="qrow" style="width:100%;justify-content:space-around">` +
          `<div style="border:1.2px solid #94a3b8;border-radius:6px;padding:4px 6px;text-align:center"><div class="small"><b>Group A</b></div><div class="qrow">${it.sr.a.map(k => rotShapeSvg(k, { size: 38, fill: it.fillA })).join("")}</div></div>` +
          `<div style="border:1.2px solid #94a3b8;border-radius:6px;padding:4px 6px;text-align:center"><div class="small"><b>Group B</b></div><div class="qrow">${it.sr.b.map(k => rotShapeSvg(k, { size: 38, fill: it.fillB })).join("")}</div></div>` +
          `</div>` +
          choice(key, it.ch.opts, it.ch.idx) +
          `<div class="qrow"><span class="small">Shapes in Group A:</span> ${inp(key, it.sr.a.length, { sm: true, size: 2 })}</div>`,
          true)), 2),
        `Check how all shapes in Group A are alike and different from Group B.`
      );

      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // ================================================================ 1.MG.2.c
  // Name a shape given its number of sides, vertices, and angles
  register({
    code: "1.MG.2.c",
    strand: "MG",
    title: "Shape Riddles & Clues",
    levels: ["Solve Shape Clues", "Match Clues to Shapes", "Who Am I? Write the Shape Name"],
    build(ctx) {
      const RIDDLES = [
        { shape: "Circle", kind: "circle", alts: "circle", clues: [
          "I am round with 0 straight sides and 0 vertices.",
          "I have 1 curved edge and no corners at all.",
          "I can roll easily. I have 0 sides and 0 angles.",
          "I have no straight sides and 0 square corners."
        ] },
        { shape: "Triangle", kind: "triangle", alts: "triangle", clues: [
          "I have 3 straight sides and 3 vertices.",
          "I have 3 angles and 3 straight sides.",
          "Count my corners: 1, 2, 3! I have 3 straight edges.",
          "I have 1 fewer side than a square and 3 vertices."
        ] },
        { shape: "Square", kind: "square", alts: "square", clues: [
          "I have 4 equal straight sides and 4 square corners.",
          "All 4 of my sides are the exact same length, and I have 4 right angles.",
          "I have 4 vertices and 4 sides that are all equal.",
          "I am a special rectangle with 4 equal sides."
        ] },
        { shape: "Rectangle", kind: "rectangle", alts: "rectangle", clues: [
          "I have 4 straight sides (2 long and 2 short) and 4 square corners.",
          "I have 4 vertices, 4 right angles, and opposite sides are equal (2 long, 2 short).",
          "I look like a classroom door: 2 long sides, 2 short sides, and 4 square corners.",
          "I have 4 straight sides and 4 right angles, with 2 longer sides."
        ] }
      ];

      // L1: 6 choice riddles
      const l1 = ctx.gen(6, (rng, i) => {
        const r = i < 4 ? RIDDLES[i] : rng.pick(RIDDLES);
        const clue = rng.pick(r.clues);
        const ch = shuffleChoices(rng, r.shape, ["Circle", "Triangle", "Square", "Rectangle"]);
        return { id: `mg2c_1_${r.shape}_${clue}`, r, clue, ch };
      });
      l1.forEach((it, idx) => {
        ctx.rec(1, idx + 1, `Riddle: "${it.clue}"`, it.r.shape, `Shape clues → ${it.r.shape}`);
      });
      const s1 = sheet(G, ctx, 1, "Shape Riddles & Clues", "Solve Shape Clues",
        "Read each shape riddle carefully. Choose the name of the plane figure that matches all the clues.",
        key => grid(l1.map((it, idx) => qcell(idx + 1,
          `Who am I?`,
          `<div class="small" style="color:#111">"${it.clue}"</div>` +
          choice(key, it.ch.opts, it.ch.idx), false)), 2),
        `"3 sides and 3 vertices" → <b>Triangle</b>`
      );

      // L2: 4-pair match() connecting clues to shapeSvg (with varied phrasings & colors)
      const l2Items = ctx.gen(4, (rng, i) => {
        const r = RIDDLES[i];
        const clue = rng.pick(r.clues);
        const fill = rng.pick(SHAPE_COLORS);
        return { id: `mg2c_2_${r.shape}_${clue}_${fill}`, r, clue, fill };
      });
      const l2Match = buildMatchData(ctx.rng, l2Items.map(it => ({
        l: `<span style="font-size:10.5pt">${it.clue}</span>`,
        r: `${shapeSvg(it.r.kind, { size: 52, fill: it.fill })} <b>${it.r.shape}</b>`,
        plain: it.r.shape
      })));
      l2Items.forEach((it, idx) => {
        ctx.rec(2, idx + 1, `Match clue "${it.clue}"`, l2Match.keyLines[idx], it.r.shape);
      });
      const s2 = sheet(G, ctx, 2, "Shape Riddles & Clues", "Match Clues to Shapes",
        "Click a shape clue on the left, then click the matching plane figure on the right.",
        key => match(key, l2Match.leftHtml, l2Match.rightHtml, l2Match.perm),
        `"0 sides and 0 vertices" → <b>Circle</b>`
      );

      // L3: 6 fill-in-the-blank riddles with Word Bank
      const l3 = ctx.gen(6, (rng, i) => {
        const r = i < 4 ? RIDDLES[i] : rng.pick(RIDDLES);
        const clue = rng.pick(r.clues);
        const name = rng.pick(NAMES);
        return { id: `mg2c_3_${name}_${r.shape}_${clue}`, r, clue, name };
      });
      l3.forEach((it, idx) => {
        ctx.rec(3, idx + 1, `${it.name}'s shape riddle: "${it.clue}"`, it.r.shape, "Word bank: Circle, Triangle, Square, Rectangle");
      });
      const s3 = sheet(G, ctx, 3, "Shape Riddles & Clues", "Who Am I? Write the Shape",
        "Read each riddle and write the shape name. <b>Word Bank:</b> Circle · Triangle · Square · Rectangle",
        key => grid(l3.map((it, idx) => qcell(idx + 1,
          `${it.name} is thinking of a shape:`,
          `<div class="small" style="color:#111">"${it.clue}"</div>` +
          `<div class="qrow">Shape: ${inp(key, it.r.alts, { disp: it.r.shape, size: 11, ph: "Shape name" })}</div>`,
          false)), 2),
        `4 equal sides & 4 square corners → <b>Square</b>`
      );

      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // ================================================================ 1.MG.2.d
  // Identify circles, triangles, squares, and rectangles in any orientation
  register({
    code: "1.MG.2.d",
    strand: "MG",
    title: "Shapes in Any Orientation",
    levels: ["Rotated & Tilted Shapes", "Real-World Shapes", "Shapes Turned & All Around"],
    build(ctx) {
      // L1: 6 rotated shapes (emphasize 45° square, upside-down triangle, vertical/tilted rectangle)
      const ROT_POOL = [
        { kind: "square", name: "Square", angles: [45, 30, 60, 15, 75] },
        { kind: "triangle", name: "Triangle", angles: [180, 90, 270, 45, 135] },
        { kind: "right_triangle", name: "Triangle", angles: [0, 90, 180, 270, 45] },
        { kind: "rectangle", name: "Rectangle", angles: [90, 35, 125, 150, 60] },
        { kind: "circle", name: "Circle", angles: [0] }
      ];
      const l1 = ctx.gen(6, (rng, i) => {
        const spec = i < 4 ? ROT_POOL[i] : rng.pick(ROT_POOL);
        const angle = rng.pick(spec.angles);
        const fill = rng.pick(SHAPE_COLORS);
        const sz = spec.kind === "circle" ? rng.pick([54, 62, 70]) : 66;
        return { id: `mg2d_1_${spec.kind}_${angle}_${fill}_${sz}`, spec, angle, fill, sz };
      });
      l1.forEach((it, idx) => {
        ctx.rec(1, idx + 1, `Identify the rotated ${it.spec.name} (turned ${it.angle}°).`,
          it.spec.name, "Turning a shape does not change what shape it is");
      });
      const s1 = sheet(G, ctx, 1, "Shapes in Any Orientation", "Rotated & Tilted Shapes",
        "Turning or tilting a shape does NOT change its name. Choose the correct name for each shape.",
        key => grid(l1.map((it, idx) => qcell(idx + 1,
          `What shape is this?`,
          `${rotShapeSvg(it.spec.kind, { size: it.sz, angle: it.angle, fill: it.fill })}` +
          choice(key, ["Circle", "Triangle", "Square", "Rectangle"], ["Circle", "Triangle", "Square", "Rectangle"].indexOf(it.spec.name)),
          true)), 2),
        `A square turned on its corner is still a <b>Square</b> (4 equal sides & 4 square corners)!`
      );

      // L2: 6 real-world everyday shapes
      const l2 = ctx.gen(6, rng => {
        const item = rng.pick(REAL_WORLD_SHAPES);
        return { id: `mg2d_2_${item.key}`, item };
      });
      l2.forEach((it, idx) => {
        ctx.rec(2, idx + 1, `What 2D shape is the ${it.item.label}?`, it.item.shape, `Real-world ${it.item.shape}`);
      });
      const s2 = sheet(G, ctx, 2, "Shapes in Any Orientation", "Real-World Shapes",
        "Look at each everyday object. Choose the 2D shape that matches its outline.",
        key => grid(l2.map((it, idx) => qcell(idx + 1,
          `What 2D shape is this <b>${it.item.label}</b>?`,
          `${realWorldShapeSvg(it.item, 66)}` +
          choice(key, ["Circle", "Triangle", "Square", "Rectangle"], ["Circle", "Triangle", "Square", "Rectangle"].indexOf(it.item.shape)),
          true)), 2),
        `A classroom door is a <b>Rectangle</b> &nbsp;|&nbsp; A pizza slice is a <b>Triangle</b>`
      );

      // L3: 4 count-the-shapes in a mixed rotated group + 2 tricky tilted true/false checks
      const l3Count = ctx.gen(4, (rng, i) => {
        const targets = ["Triangle", "Rectangle", "Circle", "Square"];
        const target = targets[i];
        const kindMap = { Circle: "circle", Triangle: "triangle", Square: "square", Rectangle: "rectangle" };
        const tCount = rng.int(2, 4);
        const shapes = [];
        for (let k = 0; k < tCount; k++) {
          const kd = target === "Triangle" ? rng.pick(["triangle", "right_triangle"]) : kindMap[target];
          shapes.push({ kind: kd, ang: kd === "circle" ? 0 : rng.pick([0, 30, 45, 90, 135, 180]), fill: rng.pick(SHAPE_COLORS) });
        }
        const others = targets.filter(t => t !== target);
        const extra = 6 - tCount;
        for (let k = 0; k < extra; k++) {
          const ot = rng.pick(others);
          const kd = kindMap[ot];
          shapes.push({ kind: kd, ang: kd === "circle" ? 0 : rng.pick([0, 45, 90, 180]), fill: rng.pick(SHAPE_COLORS) });
        }
        const sh = rng.shuffle(shapes);
        return { id: `mg2d_3c_${target}_${tCount}_${sh[0].kind}_${sh[1].ang}_${sh[2].fill}`, target, tCount, sh };
      });
      const l3Check = ctx.gen(2, (rng, i) => {
        const name = rng.pick(NAMES);
        if (i === 0) {
          const ang = rng.pick([45, 30, 60]);
          return {
            id: `mg2d_3k_sq_${name}_${ang}`, kind: "square", ang,
            q: `${name} turned a square on its corner. Is it still a square?`,
            opts: ["Yes — it still has 4 equal sides & 4 square corners", "No — turning it makes it a different shape"],
            ansIdx: 0, ansTxt: "Yes — still a square"
          };
        }
        const ang = rng.pick([90, 180, 135]);
        const isRect = rng.int(0, 1) === 0;
        return {
          id: `mg2d_3k_tr_${name}_${ang}_${isRect}`, kind: isRect ? "rectangle" : "triangle", ang,
          q: `${name} turned a ${isRect ? "rectangle straight up and down" : "triangle upside down"}. What shape is it now?`,
          opts: isRect ? ["Still a Rectangle", "Now a Triangle"] : ["Still a Triangle", "Now a Square"],
          ansIdx: 0, ansTxt: isRect ? "Still a Rectangle" : "Still a Triangle"
        };
      });
      l3Count.forEach((it, idx) => ctx.rec(3, idx + 1, `Count all ${it.target}s in the group of 6 rotated shapes.`, String(it.tCount), "Count shapes in any orientation"));
      l3Check.forEach((it, idx) => ctx.rec(3, idx + 5, it.q, it.ansTxt, "Orientation does not change a shape"));
      const s3 = sheet(G, ctx, 3, "Shapes in Any Orientation", "Spot & Count Rotated Shapes",
        "Count the matching shapes even when they are turned or tilted, then answer the shape questions.",
        key => grid([
          ...l3Count.map((it, idx) => qcell(idx + 1,
            `How many <b>${it.target}s</b> are in this box?`,
            `<div class="qrow">${it.sh.map(x => rotShapeSvg(x.kind, { size: 42, angle: x.ang, fill: x.fill })).join("")}</div>` +
            `<div class="qrow">Count: ${inp(key, it.tCount, { sm: true, size: 2 })} ${it.target.toLowerCase()}s</div>`, true)),
          ...l3Check.map((it, idx) => qcell(idx + 5,
            it.q,
            `${rotShapeSvg(it.kind, { size: 54, angle: it.ang, fill: "#fef3c7" })}` +
            choice(key, it.opts, it.ansIdx), true))
        ], 2),
        `Count shapes even if they are upside down, sideways, or tilted!`
      );

      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // ================================================================ 1.MG.2.e
  // Recognize right angles (square corners) in rectangles and squares
  register({
    code: "1.MG.2.e",
    strand: "MG",
    title: "Right Angles (Square Corners)",
    levels: ["Spot Square Corners", "Count Right Angles", "Squares, Rectangles & Right Angles"],
    build(ctx) {
      // L1: 6 yes/no right-angle checks on shapes (with highlighted corner or whole shape)
      const RA_ITEMS = [
        { kind: "square", name: "square", hasRA: true, count: 4, ang: 0 },
        { kind: "rectangle", name: "rectangle", hasRA: true, count: 4, ang: 0 },
        { kind: "square", name: "tilted square", hasRA: true, count: 4, ang: 45 },
        { kind: "rectangle", name: "tall rectangle", hasRA: true, count: 4, ang: 90 },
        { kind: "right_triangle", name: "right triangle", hasRA: true, count: 1, ang: 0 },
        { kind: "triangle", name: "triangle", hasRA: false, count: 0, ang: 0 },
        { kind: "circle", name: "circle", hasRA: false, count: 0, ang: 0 },
        { kind: "rhombus", name: "rhombus", hasRA: false, count: 0, ang: 0 },
        { kind: "trapezoid", name: "trapezoid", hasRA: false, count: 0, ang: 0 }
      ];
      const l1 = ctx.gen(6, (rng, i) => {
        const pool = i % 2 === 0 ? RA_ITEMS.filter(x => x.hasRA) : RA_ITEMS.filter(x => !x.hasRA);
        const it = rng.pick(pool);
        const fill = rng.pick(SHAPE_COLORS);
        return { id: `mg2e_1_${it.kind}_${it.ang}_${fill}_${i % 2}`, it, fill };
      });
      l1.forEach((x, idx) => {
        ctx.rec(1, idx + 1, `Does this ${x.it.name} have a right angle (square corner)?`,
          x.it.hasRA ? "Yes" : "No", x.it.hasRA ? `${x.it.count} square corner(s)` : "0 square corners");
      });
      const s1 = sheet(G, ctx, 1, "Right Angles (Square Corners)", "Spot Square Corners",
        "A <b>right angle</b> looks like the square corner of a book or index card. Does each shape have any square corners?",
        key => grid(l1.map((x, idx) => qcell(idx + 1,
          `Does this shape have a <b>square corner (right angle)</b>?`,
          `${rotShapeSvg(x.it.kind, { size: 64, angle: x.it.ang, fill: x.fill, markRightAngles: key && x.it.hasRA })}` +
          choice(key, ["Yes", "No"], x.it.hasRA ? 0 : 1), true)), 2),
        `Squares and rectangles have <b>4 square corners (right angles)</b>.`
      );

      // L2: 6 count right angles (4, 1, or 0)
      const l2 = ctx.gen(6, (rng, i) => {
        const picks = [
          RA_ITEMS[0], RA_ITEMS[1], RA_ITEMS[2], RA_ITEMS[3],
          RA_ITEMS[4], RA_ITEMS[5], RA_ITEMS[6], RA_ITEMS[7]
        ];
        const it = i < 4 ? picks[i + 1] : rng.pick(picks);
        const ang = it.kind === "circle" ? 0 : (it.kind === "right_triangle" ? rng.pick([0, 90, 180, 270]) : it.ang);
        const fill = rng.pick(SHAPE_COLORS);
        return { id: `mg2e_2_${it.kind}_${ang}_${fill}`, it, ang, fill };
      });
      l2.forEach((x, idx) => {
        ctx.rec(2, idx + 1, `How many right angles (square corners) does this ${x.it.name} have?`,
          String(x.it.count), `${x.it.count} right angle(s)`);
      });
      const s2 = sheet(G, ctx, 2, "Right Angles (Square Corners)", "Count Right Angles",
        "Count how many right angles (square corners) each shape has.",
        key => grid(l2.map((x, idx) => qcell(idx + 1,
          `How many <b>right angles</b> (square corners) are in this shape?`,
          `${rotShapeSvg(x.it.kind, { size: 66, angle: x.ang, fill: x.fill, markRightAngles: key })}` +
          `<div class="qrow">${inp(key, x.it.count, { sm: true, size: 3 })} right angles</div>`, true)), 2),
        `Rectangle: <b>4</b> &nbsp;|&nbsp; Right triangle: <b>1</b> &nbsp;|&nbsp; Circle: <b>0</b>`
      );

      // L3: 3 "Which shape has 4 right angles?" + 3 total right angles across 2 shapes
      const l3Pick = ctx.gen(3, rng => {
        const good = rng.pick([
          { kind: "square", ang: 0 }, { kind: "square", ang: 45 },
          { kind: "rectangle", ang: 0 }, { kind: "rectangle", ang: 90 }
        ]);
        const bads = rng.shuffle([
          { kind: "triangle", ang: 0 }, { kind: "circle", ang: 0 },
          { kind: "rhombus", ang: 0 }, { kind: "trapezoid", ang: 0 }
        ]).slice(0, 2);
        const arr = rng.shuffle([{ ...good, ok: true }, ...bads.map(b => ({ ...b, ok: false }))]);
        const fill = rng.pick(SHAPE_COLORS);
        const ansIdx = arr.findIndex(x => x.ok);
        return { id: `mg2e_3p_${good.kind}_${good.ang}_${bads[0].kind}_${ansIdx}_${fill}`, arr, fill, ansIdx };
      });
      const l3Sum = ctx.gen(3, rng => {
        const a = rng.pick(RA_ITEMS.slice(0, 6));
        const b = rng.pick(RA_ITEMS.slice(0, 7));
        const sum = a.count + b.count;
        const fillA = rng.pick(SHAPE_COLORS);
        const fillB = rng.pick(SHAPE_COLORS.filter(c => c !== fillA));
        return { id: `mg2e_3s_${a.kind}_${a.ang}_${b.kind}_${b.ang}_${fillA}`, a, b, sum, fillA, fillB };
      });
      l3Pick.forEach((x, idx) => ctx.rec(3, idx + 1, `Which shape (A, B, or C) has 4 right angles?`, "ABC"[x.ansIdx], "Squares and rectangles have 4 right angles"));
      l3Sum.forEach((x, idx) => ctx.rec(3, idx + 4, `Total right angles in ${x.a.name} (${x.a.count}) + ${x.b.name} (${x.b.count})`, String(x.sum), `${x.a.count} + ${x.b.count} = ${x.sum}`));
      const s3 = sheet(G, ctx, 3, "Right Angles (Square Corners)", "Find & Add Right Angles",
        "Choose the shape with 4 right angles, then count the total right angles in each pair of shapes.",
        key => grid([
          ...l3Pick.map((x, idx) => qcell(idx + 1,
            `Which shape has <b>4 right angles</b>?`,
            `<div class="qrow">${x.arr.map((s, j) => `<div style="text-align:center">${rotShapeSvg(s.kind, { size: 50, angle: s.ang, fill: x.fill, markRightAngles: key && s.ok })}<div class="small"><b>${"ABC"[j]}</b></div></div>`).join("")}</div>` +
            choice(key, ["A", "B", "C"], x.ansIdx), true)),
          ...l3Sum.map((x, idx) => qcell(idx + 4,
            `How many <b>right angles altogether</b>?`,
            `<div class="qrow">${rotShapeSvg(x.a.kind, { size: 54, angle: x.a.ang, fill: x.fillA, markRightAngles: key })}${rotShapeSvg(x.b.kind, { size: 54, angle: x.b.ang, fill: x.fillB, markRightAngles: key })}</div>` +
            `<div class="qrow">Total: ${inp(key, x.sum, { sm: true, size: 3 })} right angles</div>`, true))
        ], 2),
        `Square (4) + Right triangle (1) = <b>5 right angles</b>`
      );

      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // ================================================================ 1.MG.2.f
  // Compose larger plane figures from 2 or 3 simple shapes
  register({
    code: "1.MG.2.f",
    strand: "MG",
    title: "Composing 2D Shapes",
    levels: ["What New Shape Do They Make?", "Count & Identify the Pieces", "Shape Composition Puzzles"],
    build(ctx) {
      const TWO_FIGS = COMPOSED_FIGURES.filter(f => f.count === 2);
      const ALL_RESULTS = ["Square", "Rectangle", "Larger Triangle", "Trapezoid", "Pentagon (5-sided shape)"];

      // L1: 6 items (2-piece compositions -> name the larger composed shape)
      const l1 = ctx.gen(6, (rng, i) => {
        const fig = i < TWO_FIGS.length ? TWO_FIGS[i] : rng.pick(TWO_FIGS);
        const c1 = rng.pick(SHAPE_COLORS);
        const c2 = rng.pick(SHAPE_COLORS.filter(c => c !== c1));
        const ch = shuffleChoices(rng, fig.result, rng.shuffle(ALL_RESULTS.filter(r => r !== fig.result)).slice(0, 3));
        return { id: `mg2f_1_${fig.id}_${c1}_${c2}`, fig, c1, c2, ch };
      });
      l1.forEach((it, idx) => {
        ctx.rec(1, idx + 1, `Combine ${it.fig.clue}. What larger shape do they make?`, it.fig.result, `${it.fig.count} pieces → ${it.fig.result}`);
      });
      const s1 = sheet(G, ctx, 1, "Composing 2D Shapes", "Combine 2 Simple Shapes",
        "Look at the two simple shapes put together. Choose the larger shape they form.",
        key => grid(l1.map((it, idx) => qcell(idx + 1,
          `What larger shape do these <b>2 shapes</b> make?`,
          `${composedShapeSvg(it.fig, it.c1, it.c2)}` +
          choice(key, it.ch.opts, it.ch.idx), true)), 2),
        `2 equal squares side by side make a <b>Rectangle</b>.`
      );

      // L2: 6 items (2 or 3 shapes -> count pieces and identify what shapes were used)
      const PIECE_CHOICES = [
        "2 squares", "2 triangles", "2 rectangles", "3 squares", "3 triangles",
        "1 square and 2 triangles", "1 square and 1 triangle"
      ];
      const l2 = ctx.gen(6, (rng, i) => {
        const fig = i < 6 ? COMPOSED_FIGURES[i + 2] : rng.pick(COMPOSED_FIGURES);
        const c1 = rng.pick(SHAPE_COLORS);
        const c2 = rng.pick(SHAPE_COLORS.filter(c => c !== c1));
        const c3 = rng.pick(SHAPE_COLORS.filter(c => c !== c1 && c !== c2));
        const label = fig.piece.includes("and") ? fig.piece : `${fig.count} ${fig.piece}`;
        const ch = shuffleChoices(rng, label, rng.shuffle(PIECE_CHOICES.filter(p => p !== label)).slice(0, 2));
        return { id: `mg2f_2_${fig.id}_${c1}_${c2}`, fig, c1, c2, c3, label, ch };
      });
      l2.forEach((it, idx) => {
        ctx.rec(2, idx + 1, `Which shapes were combined to make this ${it.fig.result}? (${it.fig.count} pieces)`,
          `${it.fig.count} pieces: ${it.label}`, it.fig.clue);
      });
      const s2 = sheet(G, ctx, 2, "Composing 2D Shapes", "Identify the Building Pieces",
        "Count how many simple shapes were put together, then choose which pieces made each figure.",
        key => grid(l2.map((it, idx) => qcell(idx + 1,
          `This <b>${it.fig.result}</b> is built from simple shapes:`,
          `${composedShapeSvg(it.fig, it.c1, it.c2, it.c3)}` +
          `<div class="qrow">Number of pieces: ${inp(key, it.fig.count, { sm: true, size: 2 })}</div>` +
          choice(key, it.ch.opts, it.ch.idx), true)), 2),
        `3 triangles fitted together make a <b>Trapezoid</b>.`
      );

      // L3: 4 items (describe composed outer shape + count outer sides)
      const l3 = ctx.gen(4, rng => {
        const fig = rng.pick(COMPOSED_FIGURES);
        const name = rng.pick(NAMES);
        const c1 = rng.pick(SHAPE_COLORS);
        const c2 = rng.pick(SHAPE_COLORS.filter(c => c !== c1));
        const c3 = rng.pick(SHAPE_COLORS.filter(c => c !== c1 && c !== c2));
        const ch = shuffleChoices(rng, fig.result, rng.shuffle(ALL_RESULTS.filter(r => r !== fig.result)).slice(0, 2));
        return { id: `mg2f_3_${name}_${fig.id}_${c1}`, fig, name, c1, c2, c3, ch };
      });
      l3.forEach((it, idx) => {
        ctx.rec(3, idx + 1, `${it.name} puts together ${it.fig.clue}. Name the new shape and count its outer sides.`,
          `${it.fig.result}, ${it.fig.sides} outer sides`, `${it.fig.count} shapes → ${it.fig.result}`);
      });
      const s3 = sheet(G, ctx, 3, "Composing 2D Shapes", "Shape Puzzle Builder",
        "Look at each composed figure. Choose the name of the new shape and count its outside sides.",
        key => grid(l3.map((it, idx) => qcell(idx + 1,
          `${it.name} puts together <b>${it.fig.clue}</b>:`,
          `${composedShapeSvg(it.fig, it.c1, it.c2, it.c3)}` +
          choice(key, it.ch.opts, it.ch.idx) +
          `<div class="qrow">Outside sides of new shape: ${inp(key, it.fig.sides, { sm: true, size: 2 })}</div>`, true)), 2),
        `1 square + 1 triangle on top → <b>5 outside sides</b>`
      );

      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // ================================================================ 1.MG.2 (Parent)
  register({
    code: "1.MG.2",
    strand: "MG",
    title: "Plane Figures Review",
    parent: ["1.MG.2.a", "1.MG.2.b", "1.MG.2.c", "1.MG.2.d", "1.MG.2.e", "1.MG.2.f"],
    levels: ["Sides, Vertices & Riddles", "Rotated Shapes & Square Corners", "Sorting & Composing Shapes"],
    build(ctx) {
      // L1: 2 sides/vertices (2.a) + 2 riddles (2.c) + 2 real-world (2.d)
      const q1a = ctx.gen(2, rng => {
        const sp = rng.pick(G1_SHAPES);
        return { id: `mg2_1a_${sp.kind}_${rng.pick(SHAPE_COLORS)}`, sp, fill: rng.pick(SHAPE_COLORS) };
      });
      const q1c = ctx.gen(2, rng => {
        const pool = [
          { clue: "I have 3 straight sides and 3 vertices.", shape: "Triangle" },
          { clue: "I am round with 0 sides and 0 vertices.", shape: "Circle" },
          { clue: "I have 4 equal sides and 4 square corners.", shape: "Square" },
          { clue: "I have 2 long sides, 2 short sides, and 4 square corners.", shape: "Rectangle" }
        ];
        const p = rng.pick(pool);
        return { id: `mg2_1c_${p.shape}`, p };
      });
      const q1d = ctx.gen(2, rng => {
        const item = rng.pick(REAL_WORLD_SHAPES);
        return { id: `mg2_1d_${item.key}`, item };
      });
      q1a.forEach((x, i) => ctx.rec(1, i + 1, `Sides & vertices of ${x.sp.name}`, `${x.sp.sides} sides, ${x.sp.verts} vertices`, "1.MG.2.a"));
      q1c.forEach((x, i) => ctx.rec(1, i + 3, `Riddle: "${x.p.clue}"`, x.p.shape, "1.MG.2.c"));
      q1d.forEach((x, i) => ctx.rec(1, i + 5, `Real-world shape: ${x.item.label}`, x.item.shape, "1.MG.2.d"));
      const s1 = sheet(G, ctx, 1, "Plane Figures Review", "Attributes, Riddles & Everyday Shapes",
        "Count sides and vertices, solve shape riddles, and identify everyday shapes.",
        key => grid([
          ...q1a.map((x, i) => qcell(i + 1, `Count sides and vertices:`,
            `${shapeSvg(x.sp.kind, { size: 60, fill: x.fill })}` +
            `<div class="qrow">Sides: ${inp(key, x.sp.sides, { sm: true, size: 2 })} &nbsp; Vertices: ${inp(key, x.sp.verts, { sm: true, size: 2 })}</div>`, true)),
          ...q1c.map((x, i) => qcell(i + 3, `Solve the riddle:`,
            `<div class="small" style="color:#111">"${x.p.clue}"</div>` +
            choice(key, ["Circle", "Triangle", "Square", "Rectangle"], ["Circle", "Triangle", "Square", "Rectangle"].indexOf(x.p.shape)), false)),
          ...q1d.map((x, i) => qcell(i + 5, `What shape is this <b>${x.item.label}</b>?`,
            `${realWorldShapeSvg(x.item, 60)}` +
            choice(key, ["Circle", "Triangle", "Square", "Rectangle"], ["Circle", "Triangle", "Square", "Rectangle"].indexOf(x.item.shape)), true))
        ], 2),
        `Circle (0) · Triangle (3) · Square & Rectangle (4 sides)`
      );

      // L2: 3 rotated shapes (2.d) + 3 right angles (2.e)
      const q2d = ctx.gen(3, (rng, i) => {
        const specs = [
          { kind: "square", name: "Square", ang: rng.pick([45, 30, 60]) },
          { kind: "triangle", name: "Triangle", ang: rng.pick([90, 180, 270]) },
          { kind: "rectangle", name: "Rectangle", ang: rng.pick([90, 40, 130]) }
        ];
        const sp = specs[i];
        const fill = rng.pick(SHAPE_COLORS);
        return { id: `mg2_2d_${sp.kind}_${sp.ang}_${fill}`, sp, fill };
      });
      const q2e = ctx.gen(3, (rng, i) => {
        const pool = [
          { kind: "rectangle", ang: 0, count: 4 }, { kind: "square", ang: 45, count: 4 },
          { kind: "right_triangle", ang: rng.pick([0, 90, 180]), count: 1 },
          { kind: "triangle", ang: 0, count: 0 }, { kind: "circle", ang: 0, count: 0 }
        ];
        const sp = i === 0 ? pool[rng.int(0, 1)] : rng.pick(pool.slice(2));
        const fill = rng.pick(SHAPE_COLORS);
        return { id: `mg2_2e_${sp.kind}_${sp.ang}_${fill}_${i}`, sp, fill };
      });
      q2d.forEach((x, i) => ctx.rec(2, i + 1, `Name rotated ${x.sp.name} (${x.sp.ang}°)`, x.sp.name, "1.MG.2.d"));
      q2e.forEach((x, i) => ctx.rec(2, i + 4, `Count right angles in ${x.sp.kind}`, String(x.sp.count), "1.MG.2.e"));
      const s2 = sheet(G, ctx, 2, "Plane Figures Review", "Rotated Shapes & Square Corners",
        "Name each rotated shape and count how many right angles (square corners) each shape has.",
        key => grid([
          ...q2d.map((x, i) => qcell(i + 1, `Name this rotated shape:`,
            `${rotShapeSvg(x.sp.kind, { size: 60, angle: x.sp.ang, fill: x.fill })}` +
            choice(key, ["Circle", "Triangle", "Square", "Rectangle"], ["Circle", "Triangle", "Square", "Rectangle"].indexOf(x.sp.name)), true)),
          ...q2e.map((x, i) => qcell(i + 4, `How many <b>right angles</b> (square corners)?`,
            `${rotShapeSvg(x.sp.kind, { size: 60, angle: x.sp.ang, fill: x.fill, markRightAngles: key })}` +
            `<div class="qrow">${inp(key, x.sp.count, { sm: true, size: 3 })} right angles</div>`, true))
        ], 2),
        `A square turned on its corner still has <b>4 right angles</b>.`
      );

      // L3: 3 sorting (2.b) + 3 composing (2.f)
      const q3b = ctx.gen(3, rng => {
        const sp = rng.pick(G1_SHAPES);
        const fill = rng.pick(SHAPE_COLORS);
        const bins = ["0 sides (round)", "3 sides & 3 vertices", "4 sides & 4 vertices"];
        const ansIdx = sp.sides === 0 ? 0 : (sp.sides === 3 ? 1 : 2);
        return { id: `mg2_3b_${sp.kind}_${fill}`, sp, fill, bins, ansIdx };
      });
      const q3f = ctx.gen(3, rng => {
        const fig = rng.pick(COMPOSED_FIGURES);
        const c1 = rng.pick(SHAPE_COLORS), c2 = rng.pick(SHAPE_COLORS.filter(c => c !== c1)), c3 = rng.pick(SHAPE_COLORS);
        const opts = ["Square", "Rectangle", "Larger Triangle", "Trapezoid", "Pentagon (5-sided shape)"];
        const ch = shuffleChoices(rng, fig.result, rng.shuffle(opts.filter(o => o !== fig.result)).slice(0, 2));
        return { id: `mg2_3f_${fig.id}_${c1}`, fig, c1, c2, c3, ch };
      });
      q3b.forEach((x, i) => ctx.rec(3, i + 1, `Sort ${x.sp.name} into bin`, x.bins[x.ansIdx], "1.MG.2.b"));
      q3f.forEach((x, i) => ctx.rec(3, i + 4, `Composed shape from ${x.fig.clue}`, x.fig.result, "1.MG.2.f"));
      const s3 = sheet(G, ctx, 3, "Plane Figures Review", "Sorting & Composing Shapes",
        "Sort each plane figure by its attributes, then name each larger shape composed from 2 or 3 pieces.",
        key => grid([
          ...q3b.map((x, i) => qcell(i + 1, `Choose the sorting bin:`,
            `${shapeSvg(x.sp.kind, { size: 58, fill: x.fill })}` +
            choice(key, x.bins, x.ansIdx), true)),
          ...q3f.map((x, i) => qcell(i + 4, `What larger shape do these pieces make?`,
            `${composedShapeSvg(x.fig, x.c1, x.c2, x.c3)}` +
            choice(key, x.ch.opts, x.ch.idx), true))
        ], 2),
        `Sort by sides & corners · Combine 2–3 shapes to build larger figures`
      );

      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // ================================================================ 1.MG.3.a
  // Identify tools that measure time (analog clock, digital clock, calendar)
  register({
    code: "1.MG.3.a",
    strand: "MG",
    title: "Tools That Measure Time",
    levels: ["Name the Time Tool", "Clock or Calendar?", "Pick the Right Tool & Unit"],
    build(ctx) {
      // L1: 6 visual identifications (analog clock, digital clock, calendar)
      const l1 = ctx.gen(6, (rng, i) => {
        const tool = ["Analog clock", "Digital clock", "Calendar"][i % 3];
        const h = rng.int(1, 12), m = rng.pick([0, 30]);
        const mo = rng.pick(MONTHS_CAL), sd = rng.int(0, 6);
        return { id: `mg3a_1_${tool}_${h}_${m}_${mo.name}_${sd}`, tool, h, m, mo, sd };
      });
      l1.forEach((it, idx) => {
        ctx.rec(1, idx + 1, `Identify the time tool shown.`, it.tool, "Analog clock has hands; digital clock shows numbers; calendar shows days & dates");
      });
      const s1 = sheet(G, ctx, 1, "Tools That Measure Time", "Name the Time Tool",
        "Look at each picture. Choose whether it is an <b>Analog clock</b>, a <b>Digital clock</b>, or a <b>Calendar</b>.",
        key => grid(l1.map((it, idx) => {
          const vis = it.tool === "Analog clock"
            ? clockSvg({ h: it.h, m: it.m, r: 36 })
            : (it.tool === "Digital clock"
              ? digitalClockHtml(it.h, it.m)
              : miniCalendarSvg(it.mo.name, rngPickDay(it.h)));
          return qcell(idx + 1, `What time tool is shown?`,
            vis + choice(key, ["Analog clock", "Digital clock", "Calendar"], ["Analog clock", "Digital clock", "Calendar"].indexOf(it.tool)), true);
        }), 2),
        `<b>Clock</b> measures hours & minutes &nbsp;|&nbsp; <b>Calendar</b> measures days, weeks & months`
      );

      // L2: 6 real-world scenarios choosing Clock vs. Calendar
      const TOOL_SCENARIOS = [
        { act: "check what time school starts at 8:00", tool: "Clock", unit: "hours & minutes" },
        { act: "find what day of the week their birthday is on", tool: "Calendar", unit: "days & months" },
        { act: "see if it is 12:30 for lunch", tool: "Clock", unit: "hours & minutes" },
        { act: "count how many days until Saturday", tool: "Calendar", unit: "days & months" },
        { act: "know when soccer practice ends at 4:30", tool: "Clock", unit: "hours & minutes" },
        { act: "find the date of the next Field Trip", tool: "Calendar", unit: "days & months" },
        { act: "check if bedtime at 8:00 has arrived", tool: "Clock", unit: "hours & minutes" },
        { act: "see how many Mondays are in October", tool: "Calendar", unit: "days & months" },
        { act: "tell when recess starts at 1:30", tool: "Clock", unit: "hours & minutes" },
        { act: "check what month comes after April", tool: "Calendar", unit: "days & months" },
        { act: "know when the bus arrives at 7:30", tool: "Clock", unit: "hours & minutes" },
        { act: "mark a dentist visit two weeks from today", tool: "Calendar", unit: "days & months" },
        { act: "see if piano lesson starts at 5:00", tool: "Clock", unit: "hours & minutes" },
        { act: "find what day of the week the 15th is on", tool: "Calendar", unit: "days & months" }
      ];
      const l2 = ctx.gen(6, (rng, i) => {
        const pool = i % 2 === 0 ? TOOL_SCENARIOS.filter(s => s.tool === "Clock") : TOOL_SCENARIOS.filter(s => s.tool === "Calendar");
        const sc = rng.pick(pool);
        const name = rng.pick(NAMES);
        return { id: `mg3a_2_${name}_${sc.act}`, name, sc };
      });
      l2.forEach((it, idx) => {
        ctx.rec(2, idx + 1, `${it.name} wants to ${it.sc.act}. Clock or Calendar?`, it.sc.tool, it.sc.unit);
      });
      const s2 = sheet(G, ctx, 2, "Tools That Measure Time", "Clock or Calendar?",
        "Read each story and choose whether a <b>Clock</b> or a <b>Calendar</b> is the best tool to use.",
        key => grid(l2.map((it, idx) => qcell(idx + 1,
          `${it.name} wants to ${it.sc.act}.`,
          `<div class="small" style="color:#111">Which tool should ${it.name} use?</div>` +
          choice(key, ["Clock", "Calendar"], it.sc.tool === "Clock" ? 0 : 1), false)), 2),
        `Time of day → <b>Clock</b> &nbsp;|&nbsp; Day, date, week, or month → <b>Calendar</b>`
      );

      // L3: 6 items choosing tool AND what it measures (hours/minutes vs. days/weeks/months)
      const l3 = ctx.gen(6, (rng, i) => {
        const pool = i % 2 === 0 ? TOOL_SCENARIOS.filter(s => s.tool === "Clock") : TOOL_SCENARIOS.filter(s => s.tool === "Calendar");
        const sc = rng.pick(pool);
        const name = rng.pick(NAMES);
        return { id: `mg3a_3_${name}_${sc.act}`, name, sc };
      });
      l3.forEach((it, idx) => {
        ctx.rec(3, idx + 1, `${it.name} needs to ${it.sc.act}. Pick the tool and what it measures.`,
          `${it.sc.tool} (${it.sc.unit})`, "Match tool to time unit");
      });
      const s3 = sheet(G, ctx, 3, "Tools That Measure Time", "Choose Tool & Time Unit",
        "For each situation, choose the best time tool AND what units that tool measures.",
        key => grid(l3.map((it, idx) => qcell(idx + 1,
          `${it.name} needs to ${it.sc.act}.`,
          `<div class="qrow"><span class="small">Tool:</span> ${choice(key, ["Clock", "Calendar"], it.sc.tool === "Clock" ? 0 : 1)}</div>` +
          `<div class="qrow"><span class="small">Measures:</span> ${choice(key, ["hours & minutes", "days & months"], it.sc.tool === "Clock" ? 0 : 1)}</div>`,
          false)), 2),
        `Clocks measure <b>hours & minutes</b> · Calendars measure <b>days & months</b>`
      );

      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  function rngPickDay(h) { return ((h * 2) % 25) + 1; }

  function miniCalendarSvg(monthName, hlDay) {
    const parts = [
      `<rect x="4" y="8" width="82" height="66" rx="5" fill="#fff" stroke="${INK}" stroke-width="1.5"/>`,
      `<rect x="4" y="8" width="82" height="17" rx="4" fill="#ef4444" stroke="${INK}" stroke-width="1.3"/>`,
      `<rect x="18" y="3" width="5" height="9" rx="2" fill="#475569"/>`,
      `<rect x="67" y="3" width="5" height="9" rx="2" fill="#475569"/>`,
      `<text x="45" y="20" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">${monthName.slice(0, 3).toUpperCase()}</text>`
    ];
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 7; c++) {
        const d = r * 7 + c + 1;
        const x = 8 + c * 10.6, y = 29 + r * 10.5;
        if (d === hlDay) {
          parts.push(`<rect x="${(x - 1).toFixed(1)}" y="${(y - 1).toFixed(1)}" width="9.8" height="9.2" rx="2" fill="#fde68a" stroke="#b45309" stroke-width="0.8"/>`);
        }
        parts.push(`<text x="${(x + 3.9).toFixed(1)}" y="${(y + 6.5).toFixed(1)}" text-anchor="middle" font-size="6.8" font-weight="${d === hlDay ? "700" : "400"}" fill="${INK}">${d}</text>`);
      }
    }
    return `<span class="svgwrap"><svg width="90" height="78" viewBox="0 0 90 78" xmlns="http://www.w3.org/2000/svg" font-family="AH,Arial">${parts.join("")}</svg></span>`;
  }

  // ================================================================ 1.MG.3.b
  // Describe units of time on a clock (minutes and hours)
  register({
    code: "1.MG.3.b",
    strand: "MG",
    title: "Minutes & Hours on a Clock",
    levels: ["Clock Hands & Units", "Minutes or Hours?", "Hours, Half-Hours & Minutes"],
    build(ctx) {
      // L1: 6 clock-unit & hand-role questions
      const L1_QS = [
        { q: "Which hand on an analog clock is <b>shorter</b> and shows the <b>hour</b>?", opts: ["Hour hand", "Minute hand"], ans: 0 },
        { q: "Which hand on an analog clock is <b>longer</b> and shows the <b>minutes</b>?", opts: ["Hour hand", "Minute hand"], ans: 1 },
        { q: "Which unit of time is <b>longer</b>: 1 minute or 1 hour?", opts: ["1 minute", "1 hour"], ans: 1 },
        { q: "Which unit of time is <b>shorter</b>: 1 minute or 1 hour?", opts: ["1 minute", "1 hour"], ans: 0 },
        { q: "What do the numbers 1 to 12 around a clock help us read?", opts: ["Hours & minutes", "Days of the week"], ans: 0 },
        { q: "How many minutes are in <b>1 whole hour</b>?", opts: ["60 minutes", "12 minutes", "30 minutes"], ans: 0 },
        { q: "How many minutes are in <b>half an hour</b>?", opts: ["30 minutes", "60 minutes", "15 minutes"], ans: 0 },
        { q: "How many hours does it take the hour hand to move from 3 to 4?", opts: ["1 hour", "1 minute", "30 minutes"], ans: 0 }
      ];
      const l1 = ctx.gen(6, (rng, i) => {
        const item = i < 6 ? L1_QS[i] : rng.pick(L1_QS);
        const h = rng.int(1, 12), m = rng.pick([0, 30]);
        return { id: `mg3b_1_${i}_${item.q}_${h}_${m}`, item, h, m };
      });
      l1.forEach((x, idx) => ctx.rec(1, idx + 1, x.item.q.replace(/<[^>]+>/g, ""), x.item.opts[x.item.ans], "1 hour = 60 minutes; half-hour = 30 minutes"));
      const s1 = sheet(G, ctx, 1, "Minutes & Hours on a Clock", "Clock Hands & Time Units",
        "Answer each question about the hour hand, the minute hand, minutes, and hours.",
        key => grid(l1.map((x, idx) => qcell(idx + 1,
          x.item.q,
          `${clockSvg({ h: x.h, m: x.m, r: 32 })}` +
          choice(key, x.item.opts, x.item.ans), true)), 2),
        `Short hand = <b>Hours</b> &nbsp;|&nbsp; Long hand = <b>Minutes</b> &nbsp;|&nbsp; 1 hour = <b>60 minutes</b>`
      );

      // L2: 6 everyday activity duration estimates (minutes vs. hours)
      const DURATIONS = [
        { act: "brush their teeth", unit: "Minutes", n: 2 },
        { act: "sleep at night", unit: "Hours", n: 10 },
        { act: "wash their hands", unit: "Minutes", n: 1 },
        { act: "spend a full day at school", unit: "Hours", n: 6 },
        { act: "tie their shoes", unit: "Minutes", n: 1 },
        { act: "watch a full movie", unit: "Hours", n: 2 },
        { act: "eat an apple snack", unit: "Minutes", n: 5 },
        { act: "drive to the beach", unit: "Hours", n: 3 },
        { act: "sing the Happy Birthday song", unit: "Minutes", n: 1 },
        { act: "spend an afternoon at the zoo", unit: "Hours", n: 4 },
        { act: "walk from class to the gym", unit: "Minutes", n: 3 },
        { act: "take a long airplane flight", unit: "Hours", n: 5 },
        { act: "put on a jacket and backpack", unit: "Minutes", n: 2 },
        { act: "play at a day camp", unit: "Hours", n: 6 },
        { act: "drink a glass of water", unit: "Minutes", n: 1 },
        { act: "bake a big turkey in the oven", unit: "Hours", n: 3 }
      ];
      const l2 = ctx.gen(6, (rng, i) => {
        const pool = i % 2 === 0 ? DURATIONS.filter(d => d.unit === "Minutes") : DURATIONS.filter(d => d.unit === "Hours");
        const d = rng.pick(pool);
        const name = rng.pick(NAMES);
        return { id: `mg3b_2_${name}_${d.act}`, name, d };
      });
      l2.forEach((x, idx) => ctx.rec(2, idx + 1, `About ${x.d.n} ____ to ${x.d.act}. Minutes or Hours?`, x.d.unit, `~${x.d.n} ${x.d.unit.toLowerCase()}`));
      const s2 = sheet(G, ctx, 2, "Minutes & Hours on a Clock", "Minutes or Hours?",
        "Decide whether each activity takes <b>Minutes</b> or <b>Hours</b>.",
        key => grid(l2.map((x, idx) => qcell(idx + 1,
          `It takes ${x.name} about <b>${x.d.n} _____</b> to ${x.d.act}.`,
          choice(key, ["Minutes", "Hours"], x.d.unit === "Minutes" ? 0 : 1), false)), 2),
        `Quick tasks take <b>minutes</b> &nbsp;|&nbsp; Long activities take <b>hours</b>`
      );

      // L3: 6 numeric time-unit problems (60 min = 1 hr, 30 min = half-hour, 1 hour later, 30 min later)
      const l3 = ctx.gen(6, (rng, i) => {
        const h = rng.int(1, 11);
        const nextH = h === 12 ? 1 : h + 1;
        if (i === 0) return { id: `mg3b_3_0_${h}`, q: `Reading starts at <b>${fmtTime(h, 0)}</b> and lasts <b>1 hour</b>. What time does it end?`, ans: fmtTime(nextH, 0), alts: timeAlts(nextH, 0), note: "1 hour later" };
        if (i === 1) return { id: `mg3b_3_1_${h}`, q: `Art class starts at <b>${fmtTime(h, 0)}</b> and lasts <b>30 minutes</b> (half an hour). What time does it end?`, ans: fmtTime(h, 30), alts: timeAlts(h, 30), note: "30 minutes later" };
        if (i === 2) return { id: `mg3b_3_2_${h}`, q: `Music starts at <b>${fmtTime(h, 30)}</b> and lasts <b>30 minutes</b>. What time does it end?`, ans: fmtTime(nextH, 0), alts: timeAlts(nextH, 0), note: "Half-hour to next hour" };
        if (i === 3) return { id: `mg3b_3_3_${h}`, q: `Recess starts at <b>${fmtTime(h, 30)}</b> and lasts <b>1 hour</b>. What time does it end?`, ans: fmtTime(nextH, 30), alts: timeAlts(nextH, 30), note: "1 hour after :30" };
        if (i === 4) return { id: `mg3b_3_4_${h}`, q: `The minute hand moves from <b>12</b> to <b>6</b>. How many <b>minutes</b> passed?`, ans: "30", alts: "30||30 minutes", note: "Half an hour = 30 min" };
        return { id: `mg3b_3_5_${h}`, q: `The minute hand goes all the way from <b>12</b> back to <b>12</b>. How many <b>minutes</b> passed?`, ans: "60", alts: "60||60 minutes", note: "1 whole hour = 60 min" };
      });
      l3.forEach((x, idx) => ctx.rec(3, idx + 1, x.q.replace(/<[^>]+>/g, ""), x.ans, x.note));
      const s3 = sheet(G, ctx, 3, "Minutes & Hours on a Clock", "Hours, Half-Hours & Minutes",
        "Use what you know about minutes (30 min = half-hour, 60 min = 1 hour) to solve each problem.",
        key => grid(l3.map((x, idx) => qcell(idx + 1,
          x.q,
          `<div class="qrow">Answer: ${inp(key, x.alts, { disp: x.ans, size: 7, ph: x.ans.includes(":") ? "H:MM" : "number" })}</div>`, false)), 2),
        `3:00 + 30 minutes = <b>3:30</b> &nbsp;|&nbsp; 3:00 + 1 hour = <b>4:00</b>`
      );

      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // ================================================================ 1.MG.3.c
  // Tell and write time to the hour and half-hour
  register({
    code: "1.MG.3.c",
    strand: "MG",
    title: "Tell & Set Time (Hour & Half-Hour)",
    levels: ["Tell Time to the Hour", "Tell Time to the Half-Hour", "Set the Clock (Hour & Half-Hour)"],
    build(ctx) {
      // L1: 6 clocks to the hour (:00)
      const l1 = ctx.gen(6, rng => {
        const h = rng.int(1, 12);
        return { id: `mg3c_1_${h}`, h, m: 0 };
      });
      l1.forEach((it, idx) => ctx.rec(1, idx + 1, `Read the analog clock showing ${fmtTime(it.h, 0)}.`, fmtTime(it.h, 0), wordTime(it.h, 0)));
      const s1 = sheet(G, ctx, 1, "Tell & Write Time", "Time to the Hour",
        "Look at each analog clock. Write the digital time (for example, <b>4:00</b>).",
        key => grid(l1.map((it, idx) => qcell(idx + 1,
          `What time is shown?`,
          `${clockSvg({ h: it.h, m: 0, r: 42 })}` +
          `<div class="qrow">Time: ${inp(key, timeAlts(it.h, 0), { disp: fmtTime(it.h, 0), size: 6, ph: "H:00" })}</div>`, true)), 2),
        `Hour hand on 5, minute hand on 12 → <b>5:00</b> (5 o'clock)`
      );

      // L2: 6 clocks (4 half-hours :30 + 2 hours :00)
      const l2 = ctx.gen(6, (rng, i) => {
        const h = rng.int(1, 12);
        const m = i < 4 ? 30 : 0;
        return { id: `mg3c_2_${h}_${m}`, h, m };
      });
      l2.forEach((it, idx) => ctx.rec(2, idx + 1, `Read the analog clock showing ${fmtTime(it.h, it.m)}.`, fmtTime(it.h, it.m), wordTime(it.h, it.m)));
      const s2 = sheet(G, ctx, 2, "Tell & Write Time", "Time to the Hour & Half-Hour",
        "Look at both hands on each clock. Write the digital time using <b>:00</b> or <b>:30</b>.",
        key => grid(l2.map((it, idx) => qcell(idx + 1,
          `What time is shown?`,
          `${clockSvg({ h: it.h, m: it.m, r: 42 })}` +
          `<div class="qrow">Time: ${inp(key, timeAlts(it.h, it.m), { disp: fmtTime(it.h, it.m), size: 6, ph: "H:MM" })}</div>`, true)), 2),
        `Minute hand on 6, hour hand between 2 and 3 → <b>2:30</b> (half past 2)`
      );

      // L3: 6 interactive clocks (step: 30) to set to hour & half-hour
      const l3 = ctx.gen(6, (rng, i) => {
        const h = rng.int(1, 12);
        const m = i % 2 === 0 ? 30 : 0;
        const useWords = i >= 3;
        return { id: `mg3c_3_${h}_${m}_${useWords ? "w" : "d"}`, h, m, useWords };
      });
      l3.forEach((it, idx) => ctx.rec(3, idx + 1, `Set the analog clock to ${it.useWords ? wordTime(it.h, it.m) : fmtTime(it.h, it.m)}.`,
        fmtTime(it.h, it.m), `Interactive clock (step 30m)`));
      const s3 = sheet(G, ctx, 3, "Tell & Set Time", "Set the Analog Clock",
        "Click the <b>−1h / +1h</b> and <b>−30m / +30m</b> buttons to set each clock to the given time.",
        key => grid(l3.map((it, idx) => qcell(idx + 1,
          it.useWords ? `Set the clock to <b>${wordTime(it.h, it.m)}</b>:` : `Set the clock to ${digitalClockHtml(it.h, it.m)}:`,
          clockSvg({ h: it.h, m: it.m, r: 38, interactive: true, key, step: 30 }), true)), 2),
        `For <b>7:30</b>, minute hand points to <b>6</b> and hour hand is halfway between <b>7</b> and <b>8</b>.`
      );

      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // ================================================================ 1.MG.3.d
  // Describe the hour hand position at the hour and half-hour
  register({
    code: "1.MG.3.d",
    strand: "MG",
    title: "Hour Hand Position",
    levels: ["Hour Hand at O'Clock", "Hour Hand at Half-Past", "Hour Hand Detective"],
    build(ctx) {
      // L1: 6 clocks at :00 -> identify where the short hour hand points
      const l1 = ctx.gen(6, rng => {
        const h = rng.int(1, 12);
        const next = h === 12 ? 1 : h + 1;
        const ch = shuffleChoices(rng, `Right on ${h}`, [`Halfway between ${h} and ${next}`, `Right on ${next}`]);
        return { id: `mg3d_1_${h}`, h, next, ch };
      });
      l1.forEach((it, idx) => ctx.rec(1, idx + 1, `Clock shows ${fmtTime(it.h, 0)}. Where does the short hour hand point?`,
        `Right on ${it.h}`, `At :00, the hour hand points directly at the hour`));
      const s1 = sheet(G, ctx, 1, "Hour Hand Position", "Hour Hand at O'Clock (:00)",
        "Look at the <b>short hour hand</b> on each clock. Choose where it is pointing.",
        key => grid(l1.map((it, idx) => qcell(idx + 1,
          `At <b>${fmtTime(it.h, 0)}</b>, where does the short hour hand point?`,
          `${clockSvg({ h: it.h, m: 0, r: 38 })}` +
          choice(key, it.ch.opts, it.ch.idx), true)), 2),
        `At <b>4:00</b>, the short hour hand points <b>right on 4</b>.`
      );

      // L2: 6 clocks at :30 -> identify which two numbers the hour hand is halfway between
      const l2 = ctx.gen(6, rng => {
        const h = rng.int(1, 12);
        const next = h === 12 ? 1 : h + 1;
        const prev = h === 1 ? 12 : h - 1;
        const ok = `Between ${h} and ${next}`;
        const ch = shuffleChoices(rng, ok, [`Between ${prev} and ${h}`, `Right on ${h}`, `Right on ${next}`]);
        return { id: `mg3d_2_${h}`, h, next, ok, ch };
      });
      l2.forEach((it, idx) => ctx.rec(2, idx + 1, `Clock shows ${fmtTime(it.h, 30)}. Where is the short hour hand?`,
        it.ok, `At :30, the hour hand is halfway between ${it.h} and ${it.next}`));
      const s2 = sheet(G, ctx, 2, "Hour Hand Position", "Hour Hand at Half-Past (:30)",
        "At half-past (:30), the short hour hand is halfway past the hour. Choose where it points.",
        key => grid(l2.map((it, idx) => qcell(idx + 1,
          `At <b>${fmtTime(it.h, 30)}</b>, where is the short hour hand?`,
          `${clockSvg({ h: it.h, m: 30, r: 38 })}` +
          choice(key, it.ch.opts, it.ch.idx), true)), 2),
        `At <b>8:30</b>, the short hour hand is halfway <b>between 8 and 9</b>.`
      );

      // L3: 4 digital -> describe hour hand + 2 hour-hand clue -> write time
      const l3a = ctx.gen(4, (rng, i) => {
        const h = rng.int(1, 12);
        const m = i % 2 === 0 ? 30 : 0;
        const next = h === 12 ? 1 : h + 1;
        const prev = h === 1 ? 12 : h - 1;
        const ok = m === 0 ? `Right on ${h}` : `Between ${h} and ${next}`;
        const bad = m === 0
          ? [`Between ${h} and ${next}`, `Right on ${next}`]
          : [`Right on ${h}`, `Between ${prev} and ${h}`];
        const ch = shuffleChoices(rng, ok, bad);
        return { id: `mg3d_3a_${h}_${m}`, h, m, ok, ch };
      });
      const l3b = ctx.gen(2, rng => {
        const h = rng.int(1, 12);
        const next = h === 12 ? 1 : h + 1;
        return { id: `mg3d_3b_${h}`, h, next };
      });
      l3a.forEach((it, idx) => ctx.rec(3, idx + 1, `Digital time ${fmtTime(it.h, it.m)}: where does the hour hand point?`, it.ok, "Hour hand position"));
      l3b.forEach((it, idx) => ctx.rec(3, idx + 5, `Short hour hand is halfway between ${it.h} and ${it.next}. Write the time.`, fmtTime(it.h, 30), wordTime(it.h, 30)));
      const s3 = sheet(G, ctx, 3, "Hour Hand Position", "Hour Hand Detective",
        "Tell where the short hour hand points for each digital time, then solve the hour-hand clues.",
        key => grid([
          ...l3a.map((it, idx) => qcell(idx + 1,
            `For ${digitalClockHtml(it.h, it.m)}, where does the <b>hour hand</b> point?`,
            choice(key, it.ch.opts, it.ch.idx), true)),
          ...l3b.map((it, idx) => qcell(idx + 5,
            `The short hour hand is halfway between <b>${it.h}</b> and <b>${it.next}</b>. What time is it?`,
            `<div class="qrow">Time: ${inp(key, timeAlts(it.h, 30), { disp: fmtTime(it.h, 30), size: 6, ph: "H:30" })}</div>`, true))
        ], 2),
        `Halfway between 6 and 7 → <b>6:30</b>`
      );

      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // ================================================================ 1.MG.3.e
  // Describe the minute hand position at the hour (12) and half-hour (6)
  register({
    code: "1.MG.3.e",
    strand: "MG",
    title: "Minute Hand Position",
    levels: ["Minute Hand: 12 or 6?", "Digital Time to Minute Hand", "Use Both Hands to Tell & Set Time"],
    build(ctx) {
      // L1: 6 analog clocks -> where does the long minute hand point? (12 or 6)
      const l1 = ctx.gen(6, (rng, i) => {
        const h = rng.int(1, 12);
        const m = i % 2 === 0 ? 0 : 30;
        return { id: `mg3e_1_${h}_${m}`, h, m, ans: m === 0 ? "12 (o'clock)" : "6 (half-past)" };
      });
      l1.forEach((it, idx) => ctx.rec(1, idx + 1, `Clock shows ${fmtTime(it.h, it.m)}. Where does the long minute hand point?`,
        it.ans, "12 = :00, 6 = :30"));
      const s1 = sheet(G, ctx, 1, "Minute Hand Position", "Minute Hand: 12 or 6?",
        "Look at the <b>long minute hand</b> on each clock. Choose whether it points to <b>12 (o'clock)</b> or <b>6 (half-past)</b>.",
        key => grid(l1.map((it, idx) => qcell(idx + 1,
          `Where does the long <b>minute hand</b> point?`,
          `${clockSvg({ h: it.h, m: it.m, r: 40 })}` +
          choice(key, ["12 (o'clock)", "6 (half-past)"], it.m === 0 ? 0 : 1), true)), 2),
        `Long minute hand on <b>12</b> = :00 &nbsp;|&nbsp; Long minute hand on <b>6</b> = :30`
      );

      // L2: 6 digital/word times -> where does the minute hand point (12 or 6) & how many minutes (:00 or :30)?
      const l2 = ctx.gen(6, (rng, i) => {
        const h = rng.int(1, 12);
        const m = i % 2 === 0 ? 30 : 0;
        const asWord = i >= 3;
        return { id: `mg3e_2_${h}_${m}_${asWord ? "w" : "d"}`, h, m, asWord, numTarget: m === 0 ? 12 : 6 };
      });
      l2.forEach((it, idx) => ctx.rec(2, idx + 1, `Time ${it.asWord ? wordTime(it.h, it.m) : fmtTime(it.h, it.m)}: minute hand points to?`,
        `${it.numTarget} (${it.m} minutes)`, `:${String(it.m).padStart(2, "0")}`));
      const s2 = sheet(G, ctx, 2, "Minute Hand Position", "Find the Minute Hand Number",
        "For each time, choose which number the <b>long minute hand</b> points to and write the minutes (0 or 30).",
        key => grid(l2.map((it, idx) => qcell(idx + 1,
          it.asWord ? `Time: <b>${wordTime(it.h, it.m)}</b>` : `Time: ${digitalClockHtml(it.h, it.m)}`,
          `<div class="qrow"><span class="small">Minute hand points to:</span> ${choice(key, ["12", "6", "3", "9"], it.m === 0 ? 0 : 1)}</div>` +
          `<div class="qrow"><span class="small">Minutes past the hour:</span> ${inp(key, it.m, { sm: true, size: 3 })} min</div>`, true)), 2),
        `Half past 4 (4:30) → minute hand points to <b>6</b> (<b>30</b> minutes)`
      );

      // L3: 3 hand-clue write-time items + 3 interactive clock-setting items from hand clues
      const l3a = ctx.gen(3, (rng, i) => {
        const h = rng.int(1, 12), m = i === 1 ? 0 : 30;
        const next = h === 12 ? 1 : h + 1;
        const clue = m === 0
          ? `Minute hand points to <b>12</b>. Hour hand points to <b>${h}</b>.`
          : `Minute hand points to <b>6</b>. Hour hand is between <b>${h}</b> and <b>${next}</b>.`;
        return { id: `mg3e_3a_${h}_${m}`, h, m, clue };
      });
      const l3b = ctx.gen(3, (rng, i) => {
        const h = rng.int(1, 12), m = i === 0 ? 0 : 30;
        const next = h === 12 ? 1 : h + 1;
        const clue = m === 0
          ? `Minute hand on <b>12</b>, hour hand on <b>${h}</b>`
          : `Minute hand on <b>6</b>, hour hand between <b>${h}</b> & <b>${next}</b>`;
        return { id: `mg3e_3b_${h}_${m}`, h, m, clue };
      });
      l3a.forEach((it, idx) => ctx.rec(3, idx + 1, `Hand clue: ${it.clue.replace(/<[^>]+>/g, "")}`, fmtTime(it.h, it.m), wordTime(it.h, it.m)));
      l3b.forEach((it, idx) => ctx.rec(3, idx + 4, `Set clock from clue: ${it.clue.replace(/<[^>]+>/g, "")}`, fmtTime(it.h, it.m), "Interactive clock (step 30m)"));
      const s3 = sheet(G, ctx, 3, "Minute Hand Position", "Read & Set from Hand Clues",
        "Use the minute-hand and hour-hand clues to write the digital time or set the analog clock.",
        key => grid([
          ...l3a.map((it, idx) => qcell(idx + 1, `Write the time:`,
            `<div class="small" style="color:#111">${it.clue}</div>` +
            `<div class="qrow">Time: ${inp(key, timeAlts(it.h, it.m), { disp: fmtTime(it.h, it.m), size: 6, ph: "H:MM" })}</div>`, false)),
          ...l3b.map((it, idx) => qcell(idx + 4, `Set the clock: ${it.clue}`,
            clockSvg({ h: it.h, m: it.m, r: 35, interactive: true, key, step: 30 }), true))
        ], 2),
        `Minute hand on 6 + hour hand between 9 & 10 → <b>9:30</b>`
      );

      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // ================================================================ 1.MG.3.f
  // Match digital times to analog clocks (hour and half-hour)
  register({
    code: "1.MG.3.f",
    strand: "MG",
    title: "Match Analog & Digital Clocks",
    levels: ["Match to the Hour", "Match to the Half-Hour", "Match Mixed Times & Schedule"],
    build(ctx) {
      // L1: 5-pair match() for :00 times
      const l1 = ctx.gen(5, rng => {
        const h = rng.int(1, 12);
        return { id: `mg3f_1_${h}`, h, m: 0 };
      });
      const m1 = buildMatchData(ctx.rng, l1.map(it => ({
        l: clockSvg({ h: it.h, m: 0, r: 27 }),
        r: digitalClockHtml(it.h, 0),
        plain: fmtTime(it.h, 0)
      })));
      l1.forEach((it, idx) => ctx.rec(1, idx + 1, `Match analog clock ${fmtTime(it.h, 0)}`, m1.keyLines[idx], wordTime(it.h, 0)));
      const s1 = sheet(G, ctx, 1, "Match Analog & Digital Clocks", "Match to the Hour (:00)",
        "Click an analog clock on the left, then click the matching digital clock on the right.",
        key => match(key, m1.leftHtml, m1.rightHtml, m1.perm),
        `Hour hand on 3, minute hand on 12 → <b>3:00</b>`
      );

      // L2: 5-pair match() for :30 times
      const l2 = ctx.gen(5, rng => {
        const h = rng.int(1, 12);
        return { id: `mg3f_2_${h}`, h, m: 30 };
      });
      const m2 = buildMatchData(ctx.rng, l2.map(it => ({
        l: clockSvg({ h: it.h, m: 30, r: 27 }),
        r: digitalClockHtml(it.h, 30),
        plain: fmtTime(it.h, 30)
      })));
      l2.forEach((it, idx) => ctx.rec(2, idx + 1, `Match analog clock ${fmtTime(it.h, 30)}`, m2.keyLines[idx], wordTime(it.h, 30)));
      const s2 = sheet(G, ctx, 2, "Match Analog & Digital Clocks", "Match to the Half-Hour (:30)",
        "Click each analog clock on the left, then click the matching half-hour digital clock on the right.",
        key => match(key, m2.leftHtml, m2.rightHtml, m2.perm),
        `Hour hand halfway between 5 and 6, minute hand on 6 → <b>5:30</b>`
      );

      // L3: 5-pair match() mixing :00 & :30 with daily schedule labels
      const SCHED = ["Wake Up", "Reading", "Art Class", "Lunch", "Recess", "Music", "Soccer", "Dinner", "Story Time", "Bedtime"];
      const schedPick = ctx.rng.shuffle(SCHED).slice(0, 5);
      const l3 = ctx.gen(5, (rng, i) => {
        const h = rng.int(1, 12);
        const m = i % 2 === 0 ? 30 : 0;
        return { id: `mg3f_3_${h}_${m}_${schedPick[i]}`, h, m, ev: schedPick[i] };
      });
      const m3 = buildMatchData(ctx.rng, l3.map(it => ({
        l: clockSvg({ h: it.h, m: it.m, r: 27 }),
        r: `${digitalClockHtml(it.h, it.m)} <span class="small">(${it.ev})</span>`,
        plain: `${fmtTime(it.h, it.m)} ${it.ev}`
      })));
      l3.forEach((it, idx) => ctx.rec(3, idx + 1, `Match analog clock ${fmtTime(it.h, it.m)} (${it.ev})`, m3.keyLines[idx], wordTime(it.h, it.m)));
      const s3 = sheet(G, ctx, 3, "Match Analog & Digital Clocks", "Match Mixed Times & Daily Schedule",
        "Connect each analog clock on the left to the matching digital schedule time on the right.",
        key => match(key, m3.leftHtml, m3.rightHtml, m3.perm),
        `Check the minute hand first: <b>12 = :00</b> and <b>6 = :30</b>.`
      );

      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // ================================================================ 1.MG.3.g
  // Identify specific days and dates on a calendar
  register({
    code: "1.MG.3.g",
    strand: "MG",
    title: "Reading a Calendar",
    levels: ["Days & Dates on a Calendar", "Calendar Events & Weekdays", "Monthly Calendar Analysis"],
    build(ctx) {
      function makeCalScenario(prefix) {
        return ctx.gen(1, rng => {
          const mo = rng.pick(MONTHS_CAL);
          const startDay = rng.int(0, 6);
          const evs = rng.shuffle(CAL_EVENTS).slice(0, 2);
          const d1 = rng.int(4, 13);
          const d2 = rng.int(16, mo.days - 3);
          const qDate = rng.int(2, mo.days - 1);
          if (qDate === d1 || qDate === d2) return null;
          const targetWdIdx = rng.int(0, 6);
          const wdDates = [];
          for (let d = 1; d <= mo.days; d++) {
            if ((startDay + d - 1) % 7 === targetWdIdx) wdDates.push(d);
          }
          return {
            id: `${prefix}_${mo.name}_${startDay}_${d1}_${d2}_${qDate}_${targetWdIdx}`,
            mo, startDay, ev1: evs[0], ev2: evs[1], d1, d2, qDate,
            targetWd: DAYS_WEEK[targetWdIdx], wdDates
          };
        })[0];
      }

      // L1: 1 calendar + 6 foundational calendar questions
      const c1 = makeCalScenario("mg3g_1");
      const firstDay = dayOfWeek(c1.startDay, 1);
      const d1Day = dayOfWeek(c1.startDay, c1.d1);
      const qDay = dayOfWeek(c1.startDay, c1.qDate);
      const chFirst = shuffleChoices(ctx.rng, firstDay, ctx.rng.shuffle(DAYS_WEEK.filter(d => d !== firstDay)).slice(0, 2));
      const chD1 = shuffleChoices(ctx.rng, d1Day, ctx.rng.shuffle(DAYS_WEEK.filter(d => d !== d1Day)).slice(0, 2));
      const chQ = shuffleChoices(ctx.rng, qDay, ctx.rng.shuffle(DAYS_WEEK.filter(d => d !== qDay)).slice(0, 2));

      ctx.rec(1, 1, `What month is shown?`, c1.mo.name, "Read calendar title");
      ctx.rec(1, 2, `How many days are in ${c1.mo.name}?`, String(c1.mo.days), "Last date on calendar");
      ctx.rec(1, 3, `What day of the week is ${c1.mo.name} 1?`, firstDay, "Find 1 and look up to column header");
      ctx.rec(1, 4, `${c1.ev1} is highlighted on ${c1.mo.name} ${c1.d1}. What day of the week is it?`, d1Day, `${c1.mo.name} ${c1.d1}`);
      ctx.rec(1, 5, `What day of the week is ${c1.mo.name} ${c1.qDate}?`, qDay, `${c1.mo.name} ${c1.qDate}`);
      ctx.rec(1, 6, `How many ${c1.targetWd}s are in this month?`, String(c1.wdDates.length), c1.wdDates.join(", "));

      const s1 = sheet(G, ctx, 1, "Reading a Calendar", "Days & Dates on a Calendar",
        `Use the <b>${c1.mo.name}</b> calendar below to answer each question. Highlighted dates: <b>${c1.ev1} (${c1.d1})</b> and <b>${c1.ev2} (${c1.d2})</b>.`,
        key => compactCalendarHtml({ month: c1.mo.name, startDay: c1.startDay, days: c1.mo.days, highlight: [c1.d1, c1.d2] }) +
          grid([
            qcell(1, `What <b>month</b> is shown?`, `<div class="qrow">${inp(key, c1.mo.name, { size: 11, ph: "Month" })}</div>`, false),
            qcell(2, `How many <b>days</b> are in ${c1.mo.name}?`, `<div class="qrow">${inp(key, c1.mo.days, { sm: true, size: 3 })} days</div>`, false),
            qcell(3, `What day of the week is <b>${c1.mo.name} 1</b>?`, choice(key, chFirst.opts, chFirst.idx), false),
            qcell(4, `What day of the week is <b>${c1.ev1}</b> (${c1.mo.name} ${c1.d1})?`, choice(key, chD1.opts, chD1.idx), false),
            qcell(5, `What day of the week is <b>${c1.mo.name} ${c1.qDate}</b>?`, choice(key, chQ.opts, chQ.idx), false),
            qcell(6, `How many <b>${c1.targetWd}s</b> are in ${c1.mo.name}?`, `<div class="qrow">${inp(key, c1.wdDates.length, { sm: true, size: 3 })} ${c1.targetWd}s</div>`, false)
          ], 2),
        `Find a date on the calendar and look straight UP to see the day of the week.`
      );

      // L2: 1 calendar + 6 date/weekday questions
      const c2 = makeCalScenario("mg3g_2");
      const lastDay = dayOfWeek(c2.startDay, c2.mo.days);
      const d2Day = dayOfWeek(c2.startDay, c2.d2);
      const chLast = shuffleChoices(ctx.rng, lastDay, ctx.rng.shuffle(DAYS_WEEK.filter(d => d !== lastDay)).slice(0, 2));
      const chEv2 = shuffleChoices(ctx.rng, d2Day, ctx.rng.shuffle(DAYS_WEEK.filter(d => d !== d2Day)).slice(0, 2));
      const firstWdDate = c2.wdDates[0];
      const secondWdDate = c2.wdDates[1];
      const lastWdDate = c2.wdDates[c2.wdDates.length - 1];

      ctx.rec(2, 1, `What is the date of the first ${c2.targetWd} in ${c2.mo.name}?`, String(firstWdDate), `${c2.mo.name} ${firstWdDate}`);
      ctx.rec(2, 2, `What is the date of the second ${c2.targetWd} in ${c2.mo.name}?`, String(secondWdDate), `${c2.mo.name} ${secondWdDate}`);
      ctx.rec(2, 3, `What day of the week is ${c2.ev2} (${c2.mo.name} ${c2.d2})?`, d2Day, `${c2.mo.name} ${c2.d2}`);
      ctx.rec(2, 4, `What day of the week is the last day of ${c2.mo.name} (${c2.mo.days})?`, lastDay, `${c2.mo.name} ${c2.mo.days}`);
      ctx.rec(2, 5, `What is the date of the LAST ${c2.targetWd} in ${c2.mo.name}?`, String(lastWdDate), `${c2.mo.name} ${lastWdDate}`);
      ctx.rec(2, 6, `How many days are in 1 full week?`, "7", "Sun through Sat = 7 days");

      const s2 = sheet(G, ctx, 2, "Reading a Calendar", "Calendar Events & Weekdays",
        `Use the <b>${c2.mo.name}</b> calendar below. Highlighted: <b>${c2.ev1} (${c2.d1})</b> and <b>${c2.ev2} (${c2.d2})</b>.`,
        key => compactCalendarHtml({ month: c2.mo.name, startDay: c2.startDay, days: c2.mo.days, highlight: [c2.d1, c2.d2] }) +
          grid([
            qcell(1, `What date is the <b>first ${c2.targetWd}</b>?`, `<div class="qrow">${c2.mo.name} ${inp(key, firstWdDate, { sm: true, size: 3 })}</div>`, false),
            qcell(2, `What date is the <b>second ${c2.targetWd}</b>?`, `<div class="qrow">${c2.mo.name} ${inp(key, secondWdDate, { sm: true, size: 3 })}</div>`, false),
            qcell(3, `What day of the week is <b>${c2.ev2}</b> (${c2.d2})?`, choice(key, chEv2.opts, chEv2.idx), false),
            qcell(4, `What day of the week is the <b>last day</b> (${c2.mo.days})?`, choice(key, chLast.opts, chLast.idx), false),
            qcell(5, `What date is the <b>last ${c2.targetWd}</b>?`, `<div class="qrow">${c2.mo.name} ${inp(key, lastWdDate, { sm: true, size: 3 })}</div>`, false),
            qcell(6, `How many days are in <b>1 full week</b>?`, `<div class="qrow">${inp(key, 7, { sm: true, size: 3 })} days</div>`, false)
          ], 2),
        `Every column shows all the dates for one day of the week.`
      );

      // L3: 1 calendar + 6 open-response weekday & date questions
      const c3 = makeCalScenario("mg3g_3");
      const q3Day = dayOfWeek(c3.startDay, c3.qDate);
      const d1Day3 = dayOfWeek(c3.startDay, c3.d1);
      const satDates = [], sunDates = [];
      for (let d = 1; d <= c3.mo.days; d++) {
        const w = (c3.startDay + d - 1) % 7;
        if (w === 6) satDates.push(d);
        if (w === 0) sunDates.push(d);
      }
      const thirdWd = c3.wdDates[2];
      const nextMonthIdx = (MONTHS_CAL.findIndex(m => m.name === c3.mo.name) + 1) % 12;
      const nextMonth = MONTHS_CAL[nextMonthIdx].name;

      ctx.rec(3, 1, `Write the day of the week for ${c3.mo.name} ${c3.qDate}.`, q3Day, "Full or 3-letter day name");
      ctx.rec(3, 2, `Write the day of the week for ${c3.ev1} (${c3.mo.name} ${c3.d1}).`, d1Day3, `${c3.mo.name} ${c3.d1}`);
      ctx.rec(3, 3, `What date is the third ${c3.targetWd} in ${c3.mo.name}?`, String(thirdWd), c3.wdDates.join(", "));
      ctx.rec(3, 4, `How many Saturdays are in ${c3.mo.name}?`, String(satDates.length), satDates.join(", "));
      ctx.rec(3, 5, `How many Sundays are in ${c3.mo.name}?`, String(sunDates.length), sunDates.join(", "));
      ctx.rec(3, 6, `What month comes right AFTER ${c3.mo.name}?`, nextMonth, "12 months in a year");

      const s3 = sheet(G, ctx, 3, "Reading a Calendar", "Monthly Calendar Analysis",
        `Use the <b>${c3.mo.name}</b> calendar below. Write each day of the week, date, or count.`,
        key => compactCalendarHtml({ month: c3.mo.name, startDay: c3.startDay, days: c3.mo.days, highlight: [c3.d1, c3.d2] }) +
          grid([
            qcell(1, `Write the day of the week for <b>${c3.mo.name} ${c3.qDate}</b>:`, `<div class="qrow">${inp(key, dayAlts(q3Day), { disp: q3Day, size: 10, ph: "Day" })}</div>`, false),
            qcell(2, `Write the day of the week for <b>${c3.ev1}</b> (${c3.d1}):`, `<div class="qrow">${inp(key, dayAlts(d1Day3), { disp: d1Day3, size: 10, ph: "Day" })}</div>`, false),
            qcell(3, `What date is the <b>third ${c3.targetWd}</b>?`, `<div class="qrow">${c3.mo.name} ${inp(key, thirdWd, { sm: true, size: 3 })}</div>`, false),
            qcell(4, `How many <b>Saturdays</b> are in ${c3.mo.name}?`, `<div class="qrow">${inp(key, satDates.length, { sm: true, size: 3 })} Saturdays</div>`, false),
            qcell(5, `How many <b>Sundays</b> are in ${c3.mo.name}?`, `<div class="qrow">${inp(key, sunDates.length, { sm: true, size: 3 })} Sundays</div>`, false),
            qcell(6, `What month comes right <b>after</b> ${c3.mo.name}?`, `<div class="qrow">${inp(key, nextMonth, { size: 11, ph: "Month" })}</div>`, false)
          ], 2),
        `Count down a column to find the 1st, 2nd, and 3rd time a day appears.`
      );

      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // ================================================================ 1.MG.3.h
  // Use ordinal numbers 1st through 10th with calendar dates and lists
  register({
    code: "1.MG.3.h",
    strand: "MG",
    title: "Ordinal Numbers (1st–10th)",
    levels: ["Ordinals in a Line", "Calendar Dates as Ordinals", "Ordinal Words & Puzzles"],
    build(ctx) {
      // L1: 6 items using a row of 7–10 distinct icons
      const l1 = ctx.gen(6, (rng, i) => {
        const len = rng.int(7, 10);
        const icons = rng.shuffle(ORD_ICONS).slice(0, len);
        const pos = rng.int(1, len); // 1-indexed
        const target = icons[pos - 1];
        const askWhich = i % 2 === 0;
        const distIcons = rng.shuffle(icons.filter(x => x.name !== target.name)).slice(0, 2).map(x => x.name);
        const ch = shuffleChoices(rng, target.name, distIcons);
        return { id: `mg3h_1_${len}_${pos}_${target.name}_${askWhich}`, icons, pos, target, askWhich, ch };
      });
      l1.forEach((it, idx) => {
        if (it.askWhich) ctx.rec(1, idx + 1, `In the line of ${it.icons.length} symbols, which is ${ORDINALS[it.pos - 1]}?`, it.target.name, `${ORDINALS[it.pos - 1]} (${ORD_WORDS[it.pos - 1]})`);
        else ctx.rec(1, idx + 1, `What ordinal position (1st–10th) is the ${it.target.name}?`, ORDINALS[it.pos - 1], ORD_WORDS[it.pos - 1]);
      });
      const s1 = sheet(G, ctx, 1, "Ordinal Numbers (1st–10th)", "Ordinals in a Line",
        "Start counting from the left (<b>1st</b>). Find the object or write its ordinal position (1st–10th).",
        key => grid(l1.map((it, idx) => it.askWhich
          ? qcell(idx + 1, `Which symbol is <b>${ORDINALS[it.pos - 1]}</b> (${ORD_WORDS[it.pos - 1]}) in line?`,
              `${ordinalLineSvg(it.icons)}` + choice(key, it.ch.opts, it.ch.idx), true)
          : qcell(idx + 1, `What place is the <b>${it.target.name}</b> (${it.target.sym}) in?`,
              `${ordinalLineSvg(it.icons)}` +
              `<div class="qrow">Place: ${inp(key, ordAlts(it.pos), { disp: ORDINALS[it.pos - 1], size: 6, ph: "e.g. 4th" })}</div>`, true)), 2),
        `1st, 2nd, 3rd, 4th, 5th, 6th, 7th, 8th, 9th, 10th`
      );

      // L2: 1 calendar + 6 ordinal-date questions (1st through 10th)
      const c2 = ctx.gen(1, rng => {
        const mo = rng.pick(MONTHS_CAL);
        const startDay = rng.int(0, 6);
        const picks = rng.shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]).slice(0, 6);
        const ev = rng.pick(CAL_EVENTS);
        return { id: `mg3h_2_${mo.name}_${startDay}_${picks.join("_")}_${ev}`, mo, startDay, picks, ev };
      })[0];
      const [p1, p2, p3, p4, p5, p6] = c2.picks;
      const d1Day = dayOfWeek(c2.startDay, p1);
      const d2Day = dayOfWeek(c2.startDay, p2);
      const chD1 = shuffleChoices(ctx.rng, d1Day, ctx.rng.shuffle(DAYS_WEEK.filter(d => d !== d1Day)).slice(0, 2));
      const chD2 = shuffleChoices(ctx.rng, d2Day, ctx.rng.shuffle(DAYS_WEEK.filter(d => d !== d2Day)).slice(0, 2));
      const firstSat = ((6 - c2.startDay + 7) % 7) + 1;

      ctx.rec(2, 1, `What day of the week is the ${ORDINALS[p1 - 1]} of ${c2.mo.name}?`, d1Day, `${c2.mo.name} ${p1}`);
      ctx.rec(2, 2, `Write ${c2.mo.name} ${p3} using an ordinal number (1st–10th).`, ORDINALS[p3 - 1], ORD_WORDS[p3 - 1]);
      ctx.rec(2, 3, `${c2.ev} is on the ${ORD_WORDS[p2 - 1]} (${ORDINALS[p2 - 1]}). What day of the week is it?`, d2Day, `${c2.mo.name} ${p2}`);
      ctx.rec(2, 4, `Write ${c2.mo.name} ${p4} using an ordinal number (1st–10th).`, ORDINALS[p4 - 1], ORD_WORDS[p4 - 1]);
      ctx.rec(2, 5, `Which ordinal date (1st–7th) is the first Saturday of ${c2.mo.name}?`, ORDINALS[firstSat - 1], `${c2.mo.name} ${firstSat}`);
      ctx.rec(2, 6, `What ordinal date comes right AFTER the ${ORDINALS[Math.min(p5, 9) - 1]}?`, ORDINALS[Math.min(p5, 9)], `${Math.min(p5, 9) + 1}`);

      const p5Clamp = Math.min(p5, 9);
      const s2 = sheet(G, ctx, 2, "Ordinal Numbers (1st–10th)", "Calendar Dates as Ordinals",
        `Use the <b>${c2.mo.name}</b> calendar below to read and write ordinal dates from <b>1st</b> through <b>10th</b>.`,
        key => compactCalendarHtml({ month: c2.mo.name, startDay: c2.startDay, days: c2.mo.days, highlight: [p1, p2] }) +
          grid([
            qcell(1, `What day of the week is the <b>${ORDINALS[p1 - 1]}</b> of ${c2.mo.name}?`, choice(key, chD1.opts, chD1.idx), false),
            qcell(2, `Write <b>${c2.mo.name} ${p3}</b> as an ordinal number:`, `<div class="qrow">The ${inp(key, ordAlts(p3), { disp: ORDINALS[p3 - 1], size: 6, ph: "e.g. 5th" })}</div>`, false),
            qcell(3, `<b>${c2.ev}</b> is on the <b>${ORD_WORDS[p2 - 1]}</b>. What day is it?`, choice(key, chD2.opts, chD2.idx), false),
            qcell(4, `Write <b>${c2.mo.name} ${p4}</b> as an ordinal number:`, `<div class="qrow">The ${inp(key, ordAlts(p4), { disp: ORDINALS[p4 - 1], size: 6, ph: "e.g. 3rd" })}</div>`, false),
            qcell(5, `The first Saturday is on what <b>ordinal date</b>?`, `<div class="qrow">The ${inp(key, ordAlts(firstSat), { disp: ORDINALS[firstSat - 1], size: 6, ph: "e.g. 4th" })}</div>`, false),
            qcell(6, `What ordinal date comes right <b>after</b> the <b>${ORDINALS[p5Clamp - 1]}</b>?`, `<div class="qrow">The ${inp(key, ordAlts(p5Clamp + 1), { disp: ORDINALS[p5Clamp], size: 6, ph: "e.g. 7th" })}</div>`, false)
          ], 2),
        `May 2 → the <b>2nd</b> (second) &nbsp;|&nbsp; May 3 → the <b>3rd</b> (third)`
      );

      // L3: 6 ordinal word & line-story puzzles (1st–10th)
      const l3 = ctx.gen(6, (rng, i) => {
        const [n1, n2] = pickNames(rng, 2);
        if (i < 2) {
          const k = rng.int(1, 10);
          return { id: `mg3h_3w_${k}_${i}`, kind: "word", k, q: `Write the ordinal number for <b>${ORD_WORDS[k - 1]}</b>:`, ans: ORDINALS[k - 1], alts: ordAlts(k), note: `${ORD_WORDS[k - 1]} = ${ORDINALS[k - 1]}` };
        }
        if (i < 4) {
          const k = rng.int(2, 9);
          const behind = i === 2;
          const ansK = behind ? k + 1 : k - 1;
          return {
            id: `mg3h_3s_${n1}_${n2}_${k}_${behind}`, kind: "story", k, ansK,
            q: `${n1} is <b>${ORDINALS[k - 1]}</b> in line. ${n2} is right <b>${behind ? "behind" : "in front of"}</b> ${n1}. What place is ${n2}?`,
            ans: ORDINALS[ansK - 1], alts: ordAlts(ansK), note: `${ORDINALS[k - 1]} ${behind ? "+ 1" : "− 1"} = ${ORDINALS[ansK - 1]}`
          };
        }
        const k = rng.int(2, 7);
        const step = rng.int(2, Math.min(3, 10 - k));
        const ansK = k + step;
        return {
          id: `mg3h_3j_${n1}_${k}_${step}`, kind: "jump", k, step, ansK,
          q: `${n1} finished <b>${ORDINALS[k - 1]}</b> in a race. ${n2} finished <b>${step} places later</b>. What place did ${n2} finish?`,
          ans: ORDINALS[ansK - 1], alts: ordAlts(ansK), note: `${k} + ${step} = ${ansK} (${ORDINALS[ansK - 1]})`
        };
      });
      l3.forEach((it, idx) => ctx.rec(3, idx + 1, it.q.replace(/<[^>]+>/g, ""), it.ans, it.note));
      const s3 = sheet(G, ctx, 3, "Ordinal Numbers (1st–10th)", "Ordinal Words & Line Puzzles",
        "Write each answer as an ordinal number from <b>1st</b> through <b>10th</b> (like 1st, 2nd, 3rd, 4th).",
        key => grid(l3.map((it, idx) => qcell(idx + 1,
          it.q,
          `<div class="qrow">Answer: ${inp(key, it.alts, { disp: it.ans, size: 7, ph: "e.g. 6th" })}</div>`, false)), 2),
        `Right behind 5th is <b>6th</b> &nbsp;|&nbsp; Right in front of 5th is <b>4th</b>`
      );

      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // ================================================================ 1.MG.3.i
  // Find the day/date before, after, or days/weeks in the past or future
  register({
    code: "1.MG.3.i",
    strand: "MG",
    title: "Calendar: Before, After & Weeks",
    levels: ["Day & Date Before / After", "Days Forward & Backward", "Weeks in the Past & Future"],
    build(ctx) {
      // L1: 1 calendar + 6 day/date before & after questions
      const c1 = ctx.gen(1, rng => {
        const mo = rng.pick(MONTHS_CAL);
        const startDay = rng.int(0, 6);
        const wd1 = rng.int(0, 6);
        const wd2 = rng.int(0, 6);
        if (wd1 === wd2) return null;
        const dA = rng.int(3, mo.days - 2);
        const dB = rng.int(3, mo.days - 2);
        const dC = rng.int(3, mo.days - 2);
        if (dA === dB || dA === dC || dB === dC) return null;
        return { id: `mg3i_1_${mo.name}_${startDay}_${wd1}_${wd2}_${dA}_${dB}_${dC}`, mo, startDay, wd1, wd2, dA, dB, dC };
      })[0];
      const dayAfter1 = DAYS_WEEK[(c1.wd1 + 1) % 7];
      const dayBefore2 = DAYS_WEEK[(c1.wd2 + 6) % 7];
      const chAfter1 = shuffleChoices(ctx.rng, dayAfter1, ctx.rng.shuffle(DAYS_WEEK.filter(d => d !== dayAfter1)).slice(0, 2));
      const chBefore2 = shuffleChoices(ctx.rng, dayBefore2, ctx.rng.shuffle(DAYS_WEEK.filter(d => d !== dayBefore2)).slice(0, 2));
      const dayAfterC = dayOfWeek(c1.startDay, c1.dC + 1);
      const chAfterC = shuffleChoices(ctx.rng, dayAfterC, ctx.rng.shuffle(DAYS_WEEK.filter(d => d !== dayAfterC)).slice(0, 2));

      ctx.rec(1, 1, `What day comes right AFTER ${DAYS_WEEK[c1.wd1]}?`, dayAfter1, "Next day of the week");
      ctx.rec(1, 2, `What day comes right BEFORE ${DAYS_WEEK[c1.wd2]}?`, dayBefore2, "Previous day of the week");
      ctx.rec(1, 3, `Today is ${c1.mo.name} ${c1.dA}. What date will TOMORROW be?`, String(c1.dA + 1), `${c1.dA} + 1 = ${c1.dA + 1}`);
      ctx.rec(1, 4, `Today is ${c1.mo.name} ${c1.dB}. What date was YESTERDAY?`, String(c1.dB - 1), `${c1.dB} − 1 = ${c1.dB - 1}`);
      ctx.rec(1, 5, `What day of the week is the day AFTER ${c1.mo.name} ${c1.dC}?`, dayAfterC, `${c1.mo.name} ${c1.dC + 1}`);
      ctx.rec(1, 6, `Yesterday was ${DAYS_WEEK[c1.wd1]}. What day is TODAY?`, dayAfter1, "Today is 1 day after yesterday");

      const s1 = sheet(G, ctx, 1, "Calendar: Before & After", "Day & Date Before / After",
        `Use the <b>${c1.mo.name}</b> calendar below to find the day or date right before and right after.`,
        key => compactCalendarHtml({ month: c1.mo.name, startDay: c1.startDay, days: c1.mo.days, highlight: [c1.dA, c1.dB] }) +
          grid([
            qcell(1, `What day comes right <b>after</b> ${DAYS_WEEK[c1.wd1]}?`, choice(key, chAfter1.opts, chAfter1.idx), false),
            qcell(2, `What day comes right <b>before</b> ${DAYS_WEEK[c1.wd2]}?`, choice(key, chBefore2.opts, chBefore2.idx), false),
            qcell(3, `Today is <b>${c1.mo.name} ${c1.dA}</b>. What date is <b>tomorrow</b>?`, `<div class="qrow">${c1.mo.name} ${inp(key, c1.dA + 1, { sm: true, size: 3 })}</div>`, false),
            qcell(4, `Today is <b>${c1.mo.name} ${c1.dB}</b>. What date was <b>yesterday</b>?`, `<div class="qrow">${c1.mo.name} ${inp(key, c1.dB - 1, { sm: true, size: 3 })}</div>`, false),
            qcell(5, `What day of the week is the day <b>after ${c1.mo.name} ${c1.dC}</b>?`, choice(key, chAfterC.opts, chAfterC.idx), false),
            qcell(6, `Yesterday was <b>${DAYS_WEEK[c1.wd1]}</b>. What day is <b>today</b>?`, `<div class="qrow">${inp(key, dayAlts(dayAfter1), { disp: dayAfter1, size: 10, ph: "Day" })}</div>`, false)
          ], 2),
        `Yesterday = <b>1 day before</b> &nbsp;|&nbsp; Tomorrow = <b>1 day after</b>`
      );

      // L2: 1 calendar + 6 counting 2–6 days forward or backward
      const c2 = ctx.gen(1, rng => {
        const mo = rng.pick(MONTHS_CAL);
        const startDay = rng.int(0, 6);
        const d1 = rng.int(3, 14), k1 = rng.int(2, 6);
        const d2 = rng.int(10, mo.days - 2), k2 = rng.int(2, 6);
        const d3 = rng.int(4, 15), k3 = rng.int(2, 5);
        const d4 = rng.int(12, mo.days - 1), k4 = rng.int(2, 5);
        const d5 = rng.int(5, 16), k5 = rng.int(3, 6);
        const d6 = rng.int(12, mo.days - 2), k6 = rng.int(3, 6);
        const ev = rng.pick(CAL_EVENTS);
        return { id: `mg3i_2_${mo.name}_${startDay}_${d1}_${k1}_${d2}_${k2}_${d3}_${k3}_${ev}`, mo, startDay, d1, k1, d2, k2, d3, k3, d4, k4, d5, k5, d6, k6, ev };
      })[0];
      const ans3Day = dayOfWeek(c2.startDay, c2.d3 + c2.k3);
      const ans4Day = dayOfWeek(c2.startDay, c2.d4 - c2.k4);
      const ch3 = shuffleChoices(ctx.rng, ans3Day, ctx.rng.shuffle(DAYS_WEEK.filter(d => d !== ans3Day)).slice(0, 2));
      const ch4 = shuffleChoices(ctx.rng, ans4Day, ctx.rng.shuffle(DAYS_WEEK.filter(d => d !== ans4Day)).slice(0, 2));

      ctx.rec(2, 1, `What date is ${c2.k1} days AFTER ${c2.mo.name} ${c2.d1}?`, String(c2.d1 + c2.k1), `${c2.d1} + ${c2.k1} = ${c2.d1 + c2.k1}`);
      ctx.rec(2, 2, `What date was ${c2.k2} days BEFORE ${c2.mo.name} ${c2.d2}?`, String(c2.d2 - c2.k2), `${c2.d2} − ${c2.k2} = ${c2.d2 - c2.k2}`);
      ctx.rec(2, 3, `What day of the week is ${c2.k3} days AFTER ${c2.mo.name} ${c2.d3}?`, ans3Day, `${c2.mo.name} ${c2.d3 + c2.k3}`);
      ctx.rec(2, 4, `What day of the week was ${c2.k4} days BEFORE ${c2.mo.name} ${c2.d4}?`, ans4Day, `${c2.mo.name} ${c2.d4 - c2.k4}`);
      ctx.rec(2, 5, `${c2.ev} is ${c2.k5} days after ${c2.mo.name} ${c2.d5}. What date is ${c2.ev}?`, String(c2.d5 + c2.k5), `${c2.d5} + ${c2.k5} = ${c2.d5 + c2.k5}`);
      ctx.rec(2, 6, `Today is ${c2.mo.name} ${c2.d6}. What date was ${c2.k6} days ago?`, String(c2.d6 - c2.k6), `${c2.d6} − ${c2.k6} = ${c2.d6 - c2.k6}`);

      const s2 = sheet(G, ctx, 2, "Calendar: Forward & Backward", "Count Days Forward & Backward",
        `Use the <b>${c2.mo.name}</b> calendar below to count days forward (in the future) and backward (in the past).`,
        key => compactCalendarHtml({ month: c2.mo.name, startDay: c2.startDay, days: c2.mo.days, highlight: [c2.d1, c2.d2] }) +
          grid([
            qcell(1, `What date is <b>${c2.k1} days after</b> ${c2.mo.name} ${c2.d1}?`, `<div class="qrow">${c2.mo.name} ${inp(key, c2.d1 + c2.k1, { sm: true, size: 3 })}</div>`, false),
            qcell(2, `What date was <b>${c2.k2} days before</b> ${c2.mo.name} ${c2.d2}?`, `<div class="qrow">${c2.mo.name} ${inp(key, c2.d2 - c2.k2, { sm: true, size: 3 })}</div>`, false),
            qcell(3, `What day is <b>${c2.k3} days after</b> ${c2.mo.name} ${c2.d3}?`, choice(key, ch3.opts, ch3.idx), false),
            qcell(4, `What day was <b>${c2.k4} days before</b> ${c2.mo.name} ${c2.d4}?`, choice(key, ch4.opts, ch4.idx), false),
            qcell(5, `<b>${c2.ev}</b> is <b>${c2.k5} days after</b> ${c2.mo.name} ${c2.d5}. What date?`, `<div class="qrow">${c2.mo.name} ${inp(key, c2.d5 + c2.k5, { sm: true, size: 3 })}</div>`, false),
            qcell(6, `Today is <b>${c2.mo.name} ${c2.d6}</b>. What date was <b>${c2.k6} days ago</b>?`, `<div class="qrow">${c2.mo.name} ${inp(key, c2.d6 - c2.k6, { sm: true, size: 3 })}</div>`, false)
          ], 2),
        `Count forward to move into the future; count backward to move into the past.`
      );

      // L3: 1 calendar + 6 weeks (1 week = 7 days, 2 weeks = 14 days) forward & backward
      const c3 = ctx.gen(1, rng => {
        const mo = rng.pick(MONTHS_CAL);
        const startDay = rng.int(0, 6);
        const d1 = rng.int(2, 16); // +1 week (+7)
        const d2 = rng.int(10, mo.days - 1); // -1 week (-7)
        const d3 = rng.int(2, mo.days - 14); // +2 weeks (+14)
        const d4 = rng.int(16, mo.days); // -2 weeks (-14)
        const d5 = rng.int(3, 14); // 1 week later same day of week
        const d6 = rng.int(8, mo.days - 8); // date 1 week + 1 day or 1 week before
        const name = rng.pick(NAMES);
        return { id: `mg3i_3_${mo.name}_${startDay}_${d1}_${d2}_${d3}_${d4}_${name}`, mo, startDay, d1, d2, d3, d4, d5, d6, name };
      })[0];
      const wd5 = dayOfWeek(c3.startDay, c3.d5);
      const ch5 = shuffleChoices(ctx.rng, wd5, ctx.rng.shuffle(DAYS_WEEK.filter(d => d !== wd5)).slice(0, 2));

      ctx.rec(3, 1, `What date is 1 week (7 days) AFTER ${c3.mo.name} ${c3.d1}?`, String(c3.d1 + 7), `${c3.d1} + 7 = ${c3.d1 + 7}`);
      ctx.rec(3, 2, `What date was 1 week (7 days) BEFORE ${c3.mo.name} ${c3.d2}?`, String(c3.d2 - 7), `${c3.d2} − 7 = ${c3.d2 - 7}`);
      ctx.rec(3, 3, `What date is 2 weeks (14 days) AFTER ${c3.mo.name} ${c3.d3}?`, String(c3.d3 + 14), `${c3.d3} + 14 = ${c3.d3 + 14}`);
      ctx.rec(3, 4, `What date was 2 weeks (14 days) BEFORE ${c3.mo.name} ${c3.d4}?`, String(c3.d4 - 14), `${c3.d4} − 14 = ${c3.d4 - 14}`);
      ctx.rec(3, 5, `${c3.mo.name} ${c3.d5} is a ${wd5}. What day of the week is 1 week later?`, wd5, "1 week later is always the same day of the week");
      ctx.rec(3, 6, `${c3.name}'s library book is due 1 week after ${c3.mo.name} ${c3.d6}. What date is it due?`, String(c3.d6 + 7), `${c3.d6} + 7 = ${c3.d6 + 7}`);

      const s3 = sheet(G, ctx, 3, "Calendar: Weeks Past & Future", "Count Weeks Forward & Backward",
        `Use the <b>${c3.mo.name}</b> calendar below. Remember: <b>1 week = 7 days</b> (jump 1 row down or up)!`,
        key => compactCalendarHtml({ month: c3.mo.name, startDay: c3.startDay, days: c3.mo.days, highlight: [c3.d1, c3.d2] }) +
          grid([
            qcell(1, `What date is <b>1 week after</b> ${c3.mo.name} ${c3.d1}?`, `<div class="qrow">${c3.mo.name} ${inp(key, c3.d1 + 7, { sm: true, size: 3 })}</div>`, false),
            qcell(2, `What date was <b>1 week before</b> ${c3.mo.name} ${c3.d2}?`, `<div class="qrow">${c3.mo.name} ${inp(key, c3.d2 - 7, { sm: true, size: 3 })}</div>`, false),
            qcell(3, `What date is <b>2 weeks after</b> ${c3.mo.name} ${c3.d3}?`, `<div class="qrow">${c3.mo.name} ${inp(key, c3.d3 + 14, { sm: true, size: 3 })}</div>`, false),
            qcell(4, `What date was <b>2 weeks before</b> ${c3.mo.name} ${c3.d4}?`, `<div class="qrow">${c3.mo.name} ${inp(key, c3.d4 - 14, { sm: true, size: 3 })}</div>`, false),
            qcell(5, `${c3.mo.name} ${c3.d5} is a <b>${wd5}</b>. What day is <b>1 week later</b>?`, choice(key, ch5.opts, ch5.idx), false),
            qcell(6, `${c3.name}'s book is due <b>1 week after ${c3.mo.name} ${c3.d6}</b>. What date?`, `<div class="qrow">${c3.mo.name} ${inp(key, c3.d6 + 7, { sm: true, size: 3 })}</div>`, false)
          ], 2),
        `1 week down on a calendar = <b>+7 days</b> &nbsp;|&nbsp; 1 week up = <b>−7 days</b>`
      );

      return { 1: s1, 2: s2, 3: s3 };
    }
  });

  // ================================================================ 1.MG.3 (Parent)
  register({
    code: "1.MG.3",
    strand: "MG",
    title: "Time & Calendar Review",
    parent: ["1.MG.3.a", "1.MG.3.b", "1.MG.3.c", "1.MG.3.d", "1.MG.3.e", "1.MG.3.f", "1.MG.3.g", "1.MG.3.h", "1.MG.3.i"],
    levels: ["Time Tools, Units & Clocks", "Hands, Matching & Setting Time", "Calendar, Ordinals & Weeks"],
    build(ctx) {
      // L1: 1 tool (3.a), 1 units (3.b), 2 tell time (3.c), 1 hour hand (3.d), 1 minute hand (3.e)
      const q1a = ctx.gen(1, rng => {
        const isClock = rng.int(0, 1) === 0;
        const name = rng.pick(NAMES);
        const text = isClock ? `${name} checks when lunch starts at 12:00.` : `${name} checks what day of the week May 12 is on.`;
        return { id: `mg3_1a_${name}_${isClock}`, text, ans: isClock ? "Clock" : "Calendar" };
      })[0];
      const q1b = ctx.gen(1, rng => {
        const isMin = rng.int(0, 1) === 0;
        const text = isMin ? "Washing your hands takes about 1 ____." : "A full night of sleep takes about 10 ____.";
        return { id: `mg3_1b_${isMin}`, text, ans: isMin ? "Minutes" : "Hours" };
      })[0];
      const q1c = ctx.gen(2, (rng, i) => {
        const h = rng.int(1, 12), m = i === 0 ? 0 : 30;
        return { id: `mg3_1c_${h}_${m}`, h, m };
      });
      const q1d = ctx.gen(1, rng => {
        const h = rng.int(1, 12), next = h === 12 ? 1 : h + 1;
        const ch = shuffleChoices(rng, `Between ${h} and ${next}`, [`Right on ${h}`, `Right on ${next}`]);
        return { id: `mg3_1d_${h}`, h, next, ok: `Between ${h} and ${next}`, ch };
      })[0];
      const q1e = ctx.gen(1, rng => {
        const h = rng.int(1, 12), m = rng.pick([0, 30]);
        return { id: `mg3_1e_${h}_${m}`, h, m, ans: m === 0 ? "12 (o'clock)" : "6 (half-past)" };
      })[0];

      ctx.rec(1, 1, `${q1a.text} Clock or Calendar?`, q1a.ans, "1.MG.3.a");
      ctx.rec(1, 2, `${q1b.text} Minutes or Hours?`, q1b.ans, "1.MG.3.b");
      ctx.rec(1, 3, `Tell time on clock (${fmtTime(q1c[0].h, q1c[0].m)})`, fmtTime(q1c[0].h, q1c[0].m), "1.MG.3.c");
      ctx.rec(1, 4, `Tell time on clock (${fmtTime(q1c[1].h, q1c[1].m)})`, fmtTime(q1c[1].h, q1c[1].m), "1.MG.3.c");
      ctx.rec(1, 5, `At ${fmtTime(q1d.h, 30)}, where is the short hour hand?`, q1d.ok, "1.MG.3.d");
      ctx.rec(1, 6, `At ${fmtTime(q1e.h, q1e.m)}, where does the long minute hand point?`, q1e.ans, "1.MG.3.e");

      const s1 = sheet(G, ctx, 1, "Time & Calendar Review", "Tools, Units & Telling Time",
        "Choose the best time tool and unit, read each clock, and describe the clock hands.",
        key => grid([
          qcell(1, `${q1a.text} Which tool?`, choice(key, ["Clock", "Calendar"], q1a.ans === "Clock" ? 0 : 1), false),
          qcell(2, `${q1b.text}`, choice(key, ["Minutes", "Hours"], q1b.ans === "Minutes" ? 0 : 1), false),
          qcell(3, `Write the time:`, `${clockSvg({ h: q1c[0].h, m: q1c[0].m, r: 38 })}<div class="qrow">${inp(key, timeAlts(q1c[0].h, q1c[0].m), { disp: fmtTime(q1c[0].h, q1c[0].m), size: 6, ph: "H:00" })}</div>`, true),
          qcell(4, `Write the time:`, `${clockSvg({ h: q1c[1].h, m: q1c[1].m, r: 38 })}<div class="qrow">${inp(key, timeAlts(q1c[1].h, q1c[1].m), { disp: fmtTime(q1c[1].h, q1c[1].m), size: 6, ph: "H:30" })}</div>`, true),
          qcell(5, `At <b>${fmtTime(q1d.h, 30)}</b>, where is the short <b>hour hand</b>?`, `${clockSvg({ h: q1d.h, m: 30, r: 34 })}` + choice(key, q1d.ch.opts, q1d.ch.idx), true),
          qcell(6, `Where does the long <b>minute hand</b> point?`, `${clockSvg({ h: q1e.h, m: q1e.m, r: 34 })}` + choice(key, ["12 (o'clock)", "6 (half-past)"], q1e.m === 0 ? 0 : 1), true)
        ], 2),
        `Short hand = hour &nbsp;|&nbsp; Long hand on 12 = :00, on 6 = :30`
      );

      // L2: 2 interactive clock setters (3.c) + 2 analog-digital choices (3.f) + 2 hand-clue items (3.d/3.e)
      const q2Set = ctx.gen(2, (rng, i) => {
        const h = rng.int(1, 12), m = i === 0 ? 0 : 30;
        return { id: `mg3_2s_${h}_${m}`, h, m };
      });
      const q2Pick = ctx.gen(2, (rng, i) => {
        const h = rng.int(1, 12), m = i === 0 ? 30 : 0;
        const ok = fmtTime(h, m);
        const h2 = h === 12 ? 1 : h + 1;
        const bad = [fmtTime(h, m === 0 ? 30 : 0), fmtTime(h2, m)];
        const ch = shuffleChoices(rng, ok, bad);
        return { id: `mg3_2p_${h}_${m}`, h, m, ok, ch };
      });
      const q2Clue = ctx.gen(2, (rng, i) => {
        const h = rng.int(1, 12), m = i === 0 ? 30 : 0;
        const next = h === 12 ? 1 : h + 1;
        const clue = m === 0
          ? `Minute hand on <b>12</b>, hour hand on <b>${h}</b>.`
          : `Minute hand on <b>6</b>, hour hand halfway between <b>${h}</b> and <b>${next}</b>.`;
        return { id: `mg3_2c_${h}_${m}`, h, m, clue };
      });
      q2Set.forEach((it, i) => ctx.rec(2, i + 1, `Set analog clock to ${fmtTime(it.h, it.m)}`, fmtTime(it.h, it.m), "1.MG.3.c (step 30m)"));
      q2Pick.forEach((it, i) => ctx.rec(2, i + 3, `Match analog clock to digital time (${it.ok})`, it.ok, "1.MG.3.f"));
      q2Clue.forEach((it, i) => ctx.rec(2, i + 5, `Write time from hand clue: ${it.clue.replace(/<[^>]+>/g, "")}`, fmtTime(it.h, it.m), "1.MG.3.d / 1.MG.3.e"));

      const s2 = sheet(G, ctx, 2, "Time & Calendar Review", "Set & Match Clocks",
        "Set the interactive analog clocks, match analog clocks to digital times, and solve hand clues.",
        key => grid([
          ...q2Set.map((it, i) => qcell(i + 1, `Set the clock to ${digitalClockHtml(it.h, it.m)}:`,
            clockSvg({ h: it.h, m: it.m, r: 36, interactive: true, key, step: 30 }), true)),
          ...q2Pick.map((it, i) => qcell(i + 3, `Choose the matching digital time:`,
            `${clockSvg({ h: it.h, m: it.m, r: 36 })}` + choice(key, it.ch.opts, it.ch.idx), true)),
          ...q2Clue.map((it, i) => qcell(i + 5, `Write the time from the clue:`,
            `<div class="small" style="color:#111">${it.clue}</div>` +
            `<div class="qrow">Time: ${inp(key, timeAlts(it.h, it.m), { disp: fmtTime(it.h, it.m), size: 6, ph: "H:MM" })}</div>`, false))
        ], 2),
        `Use <b>−1h / +1h</b> and <b>−30m / +30m</b> to set each clock.`
      );

      // L3: 1 calendar + 6 items (2 read day/date 3.g, 2 ordinals 3.h, 2 before/after/weeks 3.i)
      const c3 = ctx.gen(1, rng => {
        const mo = rng.pick(MONTHS_CAL);
        const startDay = rng.int(0, 6);
        const dRead = rng.int(4, mo.days - 4);
        const ordK = rng.int(1, 10);
        const ordRead = rng.int(1, 10);
        if (ordRead === ordK) return null;
        const dPlus = rng.int(3, 14), kDays = rng.int(2, 5);
        const dWeek = rng.int(3, mo.days - 7);
        const targetWd = rng.int(0, 6);
        let wdCnt = 0;
        for (let d = 1; d <= mo.days; d++) if ((startDay + d - 1) % 7 === targetWd) wdCnt++;
        return { id: `mg3_3_${mo.name}_${startDay}_${dRead}_${ordK}_${ordRead}_${dPlus}_${kDays}_${dWeek}`, mo, startDay, dRead, ordK, ordRead, dPlus, kDays, dWeek, targetWdName: DAYS_WEEK[targetWd], wdCnt };
      })[0];
      const readDay = dayOfWeek(c3.startDay, c3.dRead);
      const ordDay = dayOfWeek(c3.startDay, c3.ordK);
      const chRead = shuffleChoices(ctx.rng, readDay, ctx.rng.shuffle(DAYS_WEEK.filter(d => d !== readDay)).slice(0, 2));
      const chOrd = shuffleChoices(ctx.rng, ordDay, ctx.rng.shuffle(DAYS_WEEK.filter(d => d !== ordDay)).slice(0, 2));

      ctx.rec(3, 1, `What day of the week is ${c3.mo.name} ${c3.dRead}?`, readDay, "1.MG.3.g");
      ctx.rec(3, 2, `How many ${c3.targetWdName}s are in ${c3.mo.name}?`, String(c3.wdCnt), "1.MG.3.g");
      ctx.rec(3, 3, `What day of the week is the ${ORDINALS[c3.ordK - 1]} of ${c3.mo.name}?`, ordDay, "1.MG.3.h");
      ctx.rec(3, 4, `Write ${c3.mo.name} ${c3.ordRead} as an ordinal number (1st–10th).`, ORDINALS[c3.ordRead - 1], "1.MG.3.h");
      ctx.rec(3, 5, `What date is ${c3.kDays} days AFTER ${c3.mo.name} ${c3.dPlus}?`, String(c3.dPlus + c3.kDays), "1.MG.3.i");
      ctx.rec(3, 6, `What date is 1 week (7 days) AFTER ${c3.mo.name} ${c3.dWeek}?`, String(c3.dWeek + 7), "1.MG.3.i");

      const s3 = sheet(G, ctx, 3, "Time & Calendar Review", "Calendar, Ordinals & Weeks",
        `Use the <b>${c3.mo.name}</b> calendar below to answer each calendar, ordinal, and week question.`,
        key => compactCalendarHtml({ month: c3.mo.name, startDay: c3.startDay, days: c3.mo.days, highlight: [c3.dRead, c3.ordK] }) +
          grid([
            qcell(1, `What day of the week is <b>${c3.mo.name} ${c3.dRead}</b>?`, choice(key, chRead.opts, chRead.idx), false),
            qcell(2, `How many <b>${c3.targetWdName}s</b> are in ${c3.mo.name}?`, `<div class="qrow">${inp(key, c3.wdCnt, { sm: true, size: 3 })}</div>`, false),
            qcell(3, `What day is the <b>${ORDINALS[c3.ordK - 1]}</b> (${ORD_WORDS[c3.ordK - 1]}) of ${c3.mo.name}?`, choice(key, chOrd.opts, chOrd.idx), false),
            qcell(4, `Write <b>${c3.mo.name} ${c3.ordRead}</b> as an ordinal number:`, `<div class="qrow">The ${inp(key, ordAlts(c3.ordRead), { disp: ORDINALS[c3.ordRead - 1], size: 6, ph: "e.g. 4th" })}</div>`, false),
            qcell(5, `What date is <b>${c3.kDays} days after</b> ${c3.mo.name} ${c3.dPlus}?`, `<div class="qrow">${c3.mo.name} ${inp(key, c3.dPlus + c3.kDays, { sm: true, size: 3 })}</div>`, false),
            qcell(6, `What date is <b>1 week after</b> ${c3.mo.name} ${c3.dWeek}?`, `<div class="qrow">${c3.mo.name} ${inp(key, c3.dWeek + 7, { sm: true, size: 3 })}</div>`, false)
          ], 2),
        `1 week = <b>7 days</b> &nbsp;|&nbsp; Ordinals: <b>1st, 2nd, 3rd, … 10th</b>`
      );

      return { 1: s1, 2: s2, 3: s3 };
    }
  });
})();
