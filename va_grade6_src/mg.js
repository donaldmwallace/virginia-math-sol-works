// ============================================================================================
// 6.MG — MEASUREMENT AND GEOMETRY (21 codes: 6.MG.1-4 and all sub-standards)
// ============================================================================================
"use strict";

const PI = 3.14;
const circD = d => fmtDec(PI * d, 2);
const circR = r => fmtDec(2 * PI * r, 2);
const areaR = r => fmtDec(PI * r * r, 2);

const UNITS_LIN = ["cm", "in", "ft", "m", "mm"];
const UNITS_POLY = ["cm", "in", "ft", "m", "yd"];
const SQ_U = { cm: "sq cm", in: "sq in", ft: "sq ft", m: "sq m", mm: "sq mm", yd: "sq yd" };
const ptStr = (x, y) => `(${fmtInt(x)}, ${fmtInt(y)})`;

const CIRC_OBJS = [
  { nm: "bicycle wheel", u: "in", rMin: 10, rMax: 16 },
  { nm: "pizza", u: "in", rMin: 5, rMax: 12 },
  { nm: "wall clock", u: "cm", rMin: 10, rMax: 24 },
  { nm: "coin", u: "mm", rMin: 9, rMax: 22 },
  { nm: "Frisbee", u: "cm", rMin: 11, rMax: 16 },
  { nm: "trampoline", u: "ft", rMin: 4, rMax: 9 },
  { nm: "hula hoop", u: "cm", rMin: 28, rMax: 45 },
  { nm: "jar lid", u: "cm", rMin: 3, rMax: 9 },
  { nm: "garden pond", u: "ft", rMin: 4, rMax: 15 },
  { nm: "flower garden", u: "ft", rMin: 3, rMax: 14 },
  { nm: "wagon wheel", u: "in", rMin: 8, rMax: 20 },
  { nm: "giant cookie", u: "cm", rMin: 4, rMax: 12 },
  { nm: "round mirror", u: "in", rMin: 6, rMax: 18 },
  { nm: "manhole cover", u: "in", rMin: 10, rMax: 16 },
  { nm: "archery target", u: "cm", rMin: 15, rMax: 30 },
  { nm: "drumhead", u: "in", rMin: 6, rMax: 14 },
  { nm: "steering wheel", u: "cm", rMin: 16, rMax: 22 },
  { nm: "pocket compass", u: "mm", rMin: 16, rMax: 28 },
  { nm: "serving platter", u: "in", rMin: 6, rMax: 13 },
  { nm: "pie pan", u: "in", rMin: 4, rMax: 8 },
  { nm: "dinner plate", u: "cm", rMin: 10, rMax: 16 },
  { nm: "round rug", u: "ft", rMin: 3, rMax: 9 },
  { nm: "coaster", u: "cm", rMin: 4, rMax: 8 },
  { nm: "round pool", u: "ft", rMin: 6, rMax: 18 }
];

// Geometrically exact triangles [b, h, s1, s2, isRight] where h is exact perpendicular height
const EXACT_TRIS = [
  // Right triangles (b^2 + h^2 = hyp^2; s1 = h, s2 = hyp)
  [3, 4, 4, 5, true], [4, 3, 3, 5, true],
  [6, 8, 8, 10, true], [8, 6, 6, 10, true],
  [9, 12, 12, 15, true], [12, 9, 9, 15, true],
  [12, 16, 16, 20, true], [16, 12, 12, 20, true],
  [15, 20, 20, 25, true], [20, 15, 15, 25, true],
  [18, 24, 24, 30, true], [24, 18, 18, 30, true],
  [5, 12, 12, 13, true], [12, 5, 5, 13, true],
  [10, 24, 24, 26, true], [24, 10, 10, 26, true],
  [8, 15, 15, 17, true], [15, 8, 8, 17, true],
  [7, 24, 24, 25, true], [24, 7, 7, 25, true],
  [20, 21, 21, 29, true], [21, 20, 20, 29, true],
  [4.5, 6, 6, 7.5, true], [6, 4.5, 4.5, 7.5, true],
  [7.5, 10, 10, 12.5, true], [10, 7.5, 7.5, 12.5, true],
  [10.5, 14, 14, 17.5, true], [14, 10.5, 10.5, 17.5, true],
  [2.5, 6, 6, 6.5, true], [6, 2.5, 2.5, 6.5, true],
  [4, 7.5, 7.5, 8.5, true], [7.5, 4, 4, 8.5, true],
  // Isosceles acute triangles ((b/2)^2 + h^2 = s^2)
  [6, 4, 5, 5, false], [8, 3, 5, 5, false],
  [12, 8, 10, 10, false], [16, 6, 10, 10, false],
  [18, 12, 15, 15, false], [24, 9, 15, 15, false],
  [24, 16, 20, 20, false], [10, 12, 13, 13, false],
  [24, 5, 13, 13, false], [16, 15, 17, 17, false],
  [14, 24, 25, 25, false], [9, 6, 7.5, 7.5, false],
  [12, 4.5, 7.5, 7.5, false], [15, 10, 12.5, 12.5, false],
  [20, 7.5, 12.5, 12.5, false], [5, 6, 6.5, 6.5, false],
  [12, 2.5, 6.5, 6.5, false], [8, 7.5, 8.5, 8.5, false],
  // Scalene acute triangles (altitude splits base into two Pythagorean legs p + q = b)
  [14, 12, 13, 15, false], [14, 12, 15, 13, false],
  [21, 12, 13, 20, false], [21, 12, 20, 13, false],
  [25, 12, 15, 20, false], [25, 12, 20, 15, false],
  [7, 6, 6.5, 7.5, false], [7, 6, 7.5, 6.5, false],
  [10.5, 6, 6.5, 10, false], [10.5, 6, 10, 6.5, false],
  [12.5, 6, 7.5, 10, false], [12.5, 6, 10, 7.5, false],
  [21, 8, 10, 17, false], [21, 8, 17, 10, false],
  [10.5, 4, 5, 8.5, false], [10.5, 4, 8.5, 5, false],
  [28, 15, 17, 25, false], [28, 15, 25, 17, false],
  [17, 24, 25, 26, false], [17, 24, 26, 25, false],
  [25, 24, 25, 30, false], [25, 24, 30, 25, false],
  [28, 24, 26, 30, false], [28, 24, 30, 26, false]
];

const ACUTE_EXACT_TRIS = EXACT_TRIS.filter(t => !t[4]);

const POLY_NAMES = {
  3: "triangle", 4: "quadrilateral (square)", 5: "pentagon", 6: "hexagon",
  7: "heptagon", 8: "octagon", 9: "nonagon", 10: "decagon",
  11: "hendecagon", 12: "dodecagon"
};

const TRI_LETTER_PAIRS = [
  ["ABC", "DEF"], ["PQR", "XYZ"], ["LMN", "RST"], ["GHJ", "KMP"],
  ["FGH", "JKL"], ["MNP", "QRS"], ["UVW", "BCD"], ["ACE", "BDF"],
  ["HJK", "NPR"], ["TVW", "DFG"], ["KLM", "WXY"], ["CDE", "MNP"]
];

const QUAD_LETTER_PAIRS = [
  ["ABCD", "WXYZ"], ["ABCD", "JKLM"], ["EFGH", "PQRS"], ["JKLM", "RSTU"],
  ["MNOP", "WXYZ"], ["PQRS", "TUVW"], ["BCDE", "FGHJ"], ["GHJK", "LMNP"],
  ["DEFG", "RSTU"], ["HJKL", "MNPR"]
];

const MAP_PLACES = [
  "Park", "Pool", "School", "Library", "Bank", "Cafe", "Gym", "Zoo",
  "Mall", "Clinic", "Depot", "Bakery", "Museum", "Diner", "Cinema",
  "Pier", "Plaza", "Rink", "Arena", "Post", "Market", "Tower", "Bridge",
  "Garden", "Dock", "Camp", "Lodge", "Hall", "Station", "Barn", "Mill",
  "Court", "Field", "Track", "Lab", "Studio", "Shop", "Pond", "Grove", "Cove"
];

const MAP_TOWNS = [
  "Oakville", "Pinecrest", "Riverbend", "Harborview", "Mapleton", "Cedar Falls",
  "Brookside", "Sunnyvale", "Hillcrest", "Lakewood", "Meadowbrook", "Fairview",
  "Clearwater", "Westfield", "Eastport", "Greenwood", "Ridgeway", "Stonebridge",
  "Silverton", "Bayshore", "Glenwood", "Springdale", "Foxboro", "Northgate",
  "Southport", "Crestview", "Willow Creek", "Briarwood", "Ashland", "Midtown"
];

const UNITS_ALL = ["cm", "in", "ft", "m", "mm", "yd"];
const PT_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ".split("");

// ---------------------------------------------------------------- 6.MG.1.a  Parts of a circle
function buildMG1a(ctx) {
  const t = "Parts of a Circle";
  const nextName = namer(ctx);

  // L1: Parametrized circle part identification with varied objects, measurements, units, angles
  const partDefs = [
    { m: "radius", a: "radius", desc: "from the center to the circle", phrase: (o, v, u) => `A ${o} has a ${v} ${u} segment from its center to the edge.` },
    { m: "diameter", a: "diameter", desc: "through the center across the circle", phrase: (o, v, u) => `A ${o} has a ${v} ${u} segment across through its center.` },
    { m: "chord", a: "chord", desc: "connects two points on the circle", phrase: (o, v, u) => `A ${o} has a ${v} ${u} segment joining two points on the rim.` },
    { m: "circumference", a: "circumference", desc: "the distance around the circle", phrase: (o, v, u) => `The outer rim of a ${o} measures about ${v} ${u} around.` },
    { m: "area", a: "area", desc: "the space inside the circle", phrase: (o, v, u) => `The flat surface inside a ${o} covers ${v} ${SQ_U[u]}.` }
  ];
  const baseOrder = ctx.rng.shuffle([0, 1, 2, 3, 4]);
  baseOrder.push(ctx.rng.int(0, 2)); // 6th item is radius, diameter, or chord
  const it1 = ctx.gen(6, (rng, idx) => {
    const def = partDefs[baseOrder[idx]];
    const obj = rng.pick(CIRC_OBJS);
    const u = rng.pick(UNITS_LIN);
    const r = rng.int(2, 28);
    const val = def.m === "diameter" ? 2 * r
      : def.m === "radius" ? r
      : def.m === "chord" ? rng.int(Math.max(2, r), 2 * r - 1)
      : def.m === "circumference" ? fmtDec(PI * 2 * r, 1)
      : fmtDec(PI * r * r, 1);
    const ang = def.m === "radius" ? rng.pick([-1.1, -0.7, -0.35, 0, 0.45, 0.9, 2.3]) : 0;
    const svgLab = (def.m === "radius" || def.m === "diameter" || def.m === "chord") ? `${val} ${u}` : "";
    const txt = def.phrase(obj.nm, val, u);
    return {
      id: `mg1a1:${def.m}:${obj.nm}:${val}:${u}`,
      q: `${txt} Name the highlighted part.`,
      a: def.a,
      note: def.desc,
      html: k => `<div class="hpair"><div class="svgwrap">${circleSVG({ size: 84, mode: def.m, label: svgLab, angle: ang })}</div><div class="stack"><div class="small">${txt}</div><div class="row"><span>Part:</span>${blank(k, def.a, "m")}</div>${kstep(k, def.desc)}</div></div>`
    };
  });
  recItems(ctx, 1, it1);
  const s1 = sheet(ctx, 1, t, "Identify parts of a circle", "Use the word bank (chord, diameter, radius, circumference, area) to name the part shown in each circle.",
    k => wpCells(numbered(it1.map(it => it.html(k))), ROWS3),
    [`<span><b>Radius</b>: center to edge. <b>Diameter</b>: across through center. <b>Chord</b>: any two points on circle.</span>`, "Radius, diameter, chord, circumference, area."], PB);

  // L2: Labeled circle diagram (O center, AB diameter, OC radius, DE chord) with parametric questions
  const qs2 = ctx.gen(6, (rng, idx) => {
    const u = rng.pick(UNITS_LIN);
    const r = rng.int(3, 30);
    const d = 2 * r;
    const ch = rng.int(Math.max(2, Math.floor(r * 1.1)), d - 1);
    if (idx === 0) {
      const askName = rng.next() < 0.4;
      if (askName) {
        return {
          id: `mg1a2:0n:${d}:${u}`,
          q: `Which labeled segment is a diameter of circle O (length ${d} ${u})?`,
          a: "segment AB", yn: false,
          note: "Passes through center O with endpoints on the circle"
        };
      }
      return {
        id: `mg1a2:0v:${r}:${u}`,
        q: `If radius OC = ${r} ${u}, how long is diameter AB?`,
        a: `${d} ${u}`, yn: false,
        note: `AB = 2 × OC = 2 × ${r} = ${d} ${u}`
      };
    }
    if (idx === 1) {
      const mode = rng.int(0, 2);
      if (mode === 0) return { id: `mg1a2:1a:${d}:${u}`, q: `If diameter AB = ${d} ${u}, how long is radius OC?`, a: `${r} ${u}`, yn: false, note: `OC = ${d} ÷ 2 = ${r} ${u}` };
      if (mode === 1) return { id: `mg1a2:1b:${r}:${u}`, q: `If radius OA = ${r} ${u}, how long is radius OB?`, a: `${r} ${u}`, yn: false, note: `All radii of circle O are equal (${r} ${u})` };
      return { id: `mg1a2:1c:${r}:${u}`, q: `Name a radius of circle O (each radius is ${r} ${u}).`, a: "segment OC (or OA, OB)", yn: false, note: "Connects center O to the circle" };
    }
    if (idx === 2) {
      const mode = rng.int(0, 1);
      if (mode === 0) return { id: `mg1a2:2a:${ch}:${u}`, q: `Segment DE measures ${ch} ${u} and avoids center O. What part is DE?`, a: "chord", yn: false, note: "Connects two points on the circle without passing through O" };
      return { id: `mg1a2:2b:${ch}:${d}:${u}`, q: `Name the chord of circle O (${ch} ${u}) that is NOT a diameter (${d} ${u}).`, a: "segment DE", yn: false, note: "DE does not pass through center O" };
    }
    if (idx === 3) {
      const variant = rng.int(0, 2);
      if (variant === 0) return { id: `mg1a2:3a:${d}:${u}`, q: `Diameter AB is ${d} ${u}. Is diameter AB also a chord?`, a: "Yes", yn: true, note: "Every diameter connects two points on the circle, so it is a chord." };
      if (variant === 1) return { id: `mg1a2:3b:${ch}:${u}`, q: `Chord DE is ${ch} ${u}. Is every chord of circle O a diameter?`, a: "No", yn: true, note: "Only chords passing through center O are diameters." };
      return { id: `mg1a2:3c:${d}:${u}`, q: `Diameter AB is ${d} ${u}. Can chord DE be ${d + rng.int(1, 6)} ${u}?`, a: "No", yn: true, note: "The diameter is the longest possible chord of a circle." };
    }
    if (idx === 4) {
      const variant = rng.int(0, 2);
      if (variant === 0) return { id: `mg1a2:4a:${r}:${u}`, q: `If OA = ${r} ${u} and OB = ${r} ${u}, what is the total length of AB?`, a: `${d} ${u}`, yn: false, note: `AB = OA + OB = ${r} + ${r} = ${d} ${u}` };
      if (variant === 1) return { id: `mg1a2:4b:${r}:${u}`, q: `Point O is ${r} ${u} from A, B, and C. What is point O called?`, a: "center", yn: false, note: "All points on the circle are equidistant from the center." };
      return { id: `mg1a2:4c:${d}:${u}`, q: `Could chord DE measure ${ch} ${u} when diameter AB is ${d} ${u}?`, a: "Yes", yn: true, note: `A chord not through O is shorter than diameter ${d} ${u}.` };
    }
    const v5 = rng.int(0, 1);
    if (v5 === 0) return { id: `mg1a2:5a:${d}:${u}`, q: `What term names the distance all the way around circle O (d = ${d} ${u})?`, a: "circumference", yn: false, note: "Circumference is the distance around a circle." };
    return { id: `mg1a2:5b:${r}:${u}`, q: `What term names the flat space enclosed inside circle O (r = ${r} ${u})?`, a: "area", yn: false, note: "Area measures the region inside a circle." };
  });
  recItems(ctx, 2, qs2);
  const s2 = sheet(ctx, 2, t, "Read labeled circle diagrams", "Use circle O at the top to answer each question.",
    k => `<div class="svgcenter" style="margin-bottom:4pt">${circleSVG({ size: 136, mode: "parts" })}</div>` +
      `<div class="qrows">${qs2.map((x, i) => `<div class="mrow"><span class="qn">${i + 1})</span><span class="mt">${x.q}</span>${x.yn ? words(k, ["Yes", "No"], x.a === "Yes" ? 0 : 1) : blank(k, x.a, "m")}</div>`).join("")}</div>`,
    [`<span>A <b>diameter</b> is a special <b>chord</b> that passes through the center of the circle.</span>`, "Every diameter is a chord; not every chord is a diameter."]);

  // L3: Parametric contextual identification (Circumference vs Area vs Radius vs Diameter)
  const sitTemplates = [
    { a: "Circumference", i: 0, make: (nm, o, r) => `${nm} puts decorative trim around the outside edge of a ${o.nm} (d = ${2 * r} ${o.u}).` },
    { a: "Circumference", i: 0, make: (nm, o, r) => `${nm} wraps a ${fmtDec(PI * 2 * r, 1)} ${o.u} tape around the rim of a ${o.nm}.` },
    { a: "Circumference", i: 0, make: (nm, o, r) => `${nm} places edging all the way around a circular ${o.nm} (r = ${r} ${o.u}).` },
    { a: "Area", i: 1, make: (nm, o, r) => `${nm} paints the entire flat top surface of a ${o.nm} (r = ${r} ${o.u}).` },
    { a: "Area", i: 1, make: (nm, o, r) => `${nm} buys a cover to completely cover the inside of a ${o.nm} (d = ${2 * r} ${o.u}).` },
    { a: "Area", i: 1, make: (nm, o, r) => `${nm} finds how many ${SQ_U[o.u]} of space a ${o.nm} takes up.` },
    { a: "Radius", i: 2, make: (nm, o, r) => `${nm} measures ${r} ${o.u} from the center of a ${o.nm} straight to its edge.` },
    { a: "Radius", i: 2, make: (nm, o, r) => `${nm} checks the distance from the middle pin to the outer rim of a ${o.nm} (${r} ${o.u}).` },
    { a: "Radius", i: 2, make: (nm, o, r) => `${nm} draws a ${r} ${o.u} line halfway across a ${o.nm}, starting at the center.` },
    { a: "Diameter", i: 3, make: (nm, o, r) => `${nm} measures ${2 * r} ${o.u} straight across a ${o.nm} through its center.` },
    { a: "Diameter", i: 3, make: (nm, o, r) => `${nm} cuts a ${o.nm} into two equal halves with a ${2 * r} ${o.u} cut through the middle.` },
    { a: "Diameter", i: 3, make: (nm, o, r) => `${nm} finds the widest distance (${2 * r} ${o.u}) across a ${o.nm} passing through the center.` }
  ];
  const catOrder = ctx.rng.shuffle([0, 1, 2, 3, ctx.rng.int(0, 1), ctx.rng.int(2, 3)]);
  const usedObjs3 = new Set();
  const it3 = ctx.gen(6, (rng, idx) => {
    const cat = catOrder[idx];
    const tpl = rng.pick(sitTemplates.filter(x => x.i === cat));
    const obj = rng.pick(CIRC_OBJS);
    if (usedObjs3.has(obj.nm)) return null;
    const r = rng.int(obj.rMin, obj.rMax);
    const nm = nextName();
    const s = tpl.make(nm, obj, r);
    usedObjs3.add(obj.nm);
    return {
      id: `mg1a3:${cat}:${obj.nm}:${r}`,
      q: `${s} Which circle measure does this describe?`,
      a: tpl.a,
      note: "",
      html: k => cellbox(k, s, `<div class="row">${words(k, ["Circumference", "Area", "Radius", "Diameter"], tpl.i)}</div>`)
    };
  });
  recItems(ctx, 3, it3, true);
  const s3 = sheet(ctx, 3, t, "Circles in real life", "Circle the term that best describes each real-world measurement.",
    k => wpCells(lettered(it3.map(it => it.html(k))), ROWS3),
    [`<span>Fence around a round garden → <b>Circumference</b>. Grass covering it → <b>Area</b>.</span>`, "Around = circumference; covering = area."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "6.MG.1.a", strand: "MG", title: "Parts of a Circle", levels: ["Identify parts of a circle", "Read labeled circle diagrams", "Circles in real life"], build: buildMG1a });

// ---------------------------------------------------------------- 6.MG.1.b  Relationships: d & r, r/d & C
function buildMG1b(ctx) {
  const t = "Diameter, Radius, and Circumference";
  const nextName = namer(ctx);

  // L1: Parametric r in 1..50 (integers & .5 half-units) and d in 2..99, varied units
  const it1A = ctx.gen(5, (rng, idx) => {
    const half = idx >= 3 && rng.next() < 0.7;
    const r = half ? rng.int(1, 30) + 0.5 : rng.int(2, 50);
    const u = rng.pick(UNITS_LIN);
    const d = fmtDec(r * 2);
    return {
      id: `mg1b1r:${r}:${u}`,
      q: `Radius r = ${r} ${u}. Find diameter d.`,
      a: `${d} ${u}`,
      note: `d = 2 × ${r} = ${d}`,
      r, d: r * 2, u, askD: true
    };
  });
  const it1B = ctx.gen(5, (rng, idx) => {
    const odd = idx >= 3;
    let d = rng.int(2, 98);
    if (odd && d % 2 === 0) d += 1;
    if (!odd && d % 2 === 1) d += 1;
    const u = rng.pick(UNITS_LIN);
    const r = fmtDec(d / 2);
    return {
      id: `mg1b1d:${d}:${u}`,
      q: `Diameter d = ${d} ${u}. Find radius r.`,
      a: `${r} ${u}`,
      note: `r = ${d} ÷ 2 = ${r}`,
      r: d / 2, d, u, askD: false
    };
  });
  const it1 = [...it1A, ...it1B];
  recItems(ctx, 1, it1);
  const s1 = sheet(ctx, 1, t, "Radius and diameter", "Use d = 2r and r = d ÷ 2 to find each missing measure.",
    k => part("Part A", "", "Find the diameter (d = 2r).") +
      g2(it1A.map((it, i) => eqrow(i + 1, `<span>r = <b>${it.r} ${it.u}</b> → d =</span>${blank(k, it.a, "s")}`, k, it.note))) +
      part("Part B", "margin-top:10pt", "Find the radius (r = d ÷ 2).") +
      g2(it1B.map((it, i) => eqrow(i + 6, `<span>d = <b>${it.d} ${it.u}</b> → r =</span>${blank(k, it.a, "s")}`, k, it.note))),
    [`<span>The diameter is <b>twice</b> the radius: if r = 6 cm, d = <b>12 cm</b>. If d = 15 in, r = <b>7.5 in</b>.</span>`, "d = 2r; r = d ÷ 2."]);

  // L2: Estimate circumference from d (~3d) and r (~6r), parametric dimensions & units
  const kindOrder = ctx.rng.shuffle(["d", "d", "d", "r", "r", "r"]);
  const it2 = ctx.gen(6, (rng, idx) => {
    const kd = kindOrder[idx];
    const u = rng.pick(UNITS_LIN);
    const v = kd === "d" ? rng.int(3, 45) : rng.int(2, 25);
    const est = kd === "d" ? 3 * v : 6 * v;
    const ang = kd === "r" ? rng.pick([-0.9, -0.4, 0, 0.5, 1.0]) : 0;
    return {
      id: `mg1b2:${kd}:${v}:${u}`,
      q: `Circle with ${kd === "d" ? `diameter ${v}` : `radius ${v}`} ${u}. Estimate the circumference (use π ≈ 3).`,
      a: `about ${est} ${u}`,
      note: kd === "d" ? `C ≈ 3 × ${v} = ${est}` : `d = ${2 * v}; C ≈ 3 × ${2 * v} = ${est}`,
      html: k => `<div class="hpair"><div class="svgwrap">${circleSVG({ size: 80, mode: kd === "d" ? "diameter" : "radius", label: `${v} ${u}`, angle: ang })}</div><div class="stack"><div class="small">Estimate C (π ≈ 3):</div><div class="row"><span>C ≈</span>${blank(k, `${est} ${u}`, "s")}</div>${kstep(k, kd === "d" ? `3 × ${v} = ${est}` : `6 × ${v} = ${est}`)}</div></div>`
    };
  });
  recItems(ctx, 2, it2);
  const s2 = sheet(ctx, 2, t, "Estimate circumference (C ≈ 3d ≈ 6r)", "Circumference is a little more than 3 times the diameter (and about 6 times the radius). Estimate each circumference.",
    k => wpCells(numbered(it2.map(it => it.html(k))), ROWS3),
    [`<span>C is about <b>3 times d</b> (or <b>6 times r</b>). If d = 5 cm, C ≈ 3 × 5 = <b>15 cm</b>.</span>`, "C ≈ 3d ≈ 6r."], PB);

  // L3: 16 parametric relationship & reasoning templates
  const l3Templates = [
    rng => {
      const obj = rng.pick(CIRC_OBJS), r = rng.int(obj.rMin, obj.rMax), d = 2 * r, c = 3 * d;
      const nm = nextName();
      return {
        id: `mg1b3:t0:${obj.nm}:${r}`,
        q: `${nm}'s ${obj.nm} has radius ${r} ${obj.u}. Find its diameter and estimate C (π ≈ 3).`,
        a: `d = ${d} ${obj.u}; C ≈ ${c} ${obj.u}`, note: `d = 2×${r} = ${d}; C ≈ 3×${d} = ${c}`,
        html: k => wpBody(k, { text: `${nm}'s ${obj.nm} has radius <b>${r} ${obj.u}</b>. Find its <b>diameter</b> and estimate <b>C</b> (π ≈ 3).`, ans: `d=${d} ${obj.u}; C≈${c} ${obj.u}`, steps: `d = ${d}; C ≈ 3 × ${d} = ${c}`, lineSize: "l" })
      };
    },
    rng => {
      const rA = rng.int(3, 24), diff = rng.pick([-4, -3, -2, -1, 1, 2, 3, 4]);
      const dB = 2 * (rA + diff), u = rng.pick(UNITS_LIN);
      if (dB < 4) return null;
      const bigger = diff > 0 ? "Circle B" : "Circle A";
      return {
        id: `mg1b3:t1:${rA}:${dB}:${u}`,
        q: `Circle A has radius ${rA} ${u} and Circle B has diameter ${dB} ${u}. Which circle is larger?`,
        a: `${bigger} (d = ${Math.max(2 * rA, dB)} ${u})`, note: `Compare diameters: ${2 * rA} ${u} vs ${dB} ${u}`,
        html: k => wpBody(k, { text: `Circle A has radius <b>${rA} ${u}</b>. Circle B has diameter <b>${dB} ${u}</b>. <b>Which circle is larger?</b>`, ans: bigger, steps: `A: d=${2 * rA} ${u}; B: d=${dB} ${u}` })
      };
    },
    rng => {
      const obj = rng.pick(CIRC_OBJS), r = rng.int(Math.max(3, obj.rMin), obj.rMax);
      const cEst = 6 * r;
      return {
        id: `mg1b3:t2:${obj.nm}:${r}`,
        q: `A ${obj.nm} has circumference about ${cEst} ${obj.u}. Estimate its diameter and radius (π ≈ 3).`,
        a: `d ≈ ${2 * r} ${obj.u}, r ≈ ${r} ${obj.u}`, note: `${cEst} ÷ 3 = ${2 * r}; ${2 * r} ÷ 2 = ${r}`,
        html: k => wpBody(k, { text: `A ${obj.nm} has circumference about <b>${cEst} ${obj.u}</b>. <b>Estimate its diameter and radius</b> (π ≈ 3).`, ans: `d≈${2 * r} ${obj.u}, r≈${r} ${obj.u}`, steps: `d ≈ ${cEst} ÷ 3 = ${2 * r}; r ≈ ${r}`, lineSize: "l" })
      };
    },
    rng => {
      const r = rng.int(4, 28), u = rng.pick(UNITS_LIN);
      const dBad = 2 * r + rng.pick([-5, -4, -3, -2, 2, 3, 4, 5]);
      if (dBad < 2) return null;
      return {
        id: `mg1b3:t3:${r}:${dBad}:${u}`,
        q: `Can a circle have radius ${r} ${u} and diameter ${dBad} ${u}? Explain.`,
        a: `No (d must be ${2 * r} ${u})`, note: `d = 2 × ${r} = ${2 * r} ${u}`,
        html: k => cellbox(k, `Can a circle have radius <b>${r} ${u}</b> and diameter <b>${dBad} ${u}</b>? Explain.`, `<div class="row">${words(k, ["Yes", "No"], 1)}</div>`, wline(k), `d must equal 2 × ${r} = ${2 * r} ${u}.`)
      };
    },
    rng => {
      const r = rng.int(3, 18), mult = rng.pick([2, 3, 4]), u = rng.pick(UNITS_LIN);
      const word = mult === 2 ? "doubles" : mult === 3 ? "triples" : "quadruples";
      return {
        id: `mg1b3:t4:${r}:${mult}:${u}`,
        q: `A circle has radius ${r} ${u}. If its radius ${word}, what is the new diameter?`,
        a: `${2 * r * mult} ${u}`, note: `New r = ${r * mult}; new d = ${2 * r * mult}`,
        html: k => wpBody(k, { text: `A circle has radius <b>${r} ${u}</b>. If its radius <b>${word}</b>, what is its <b>new diameter</b>?`, unit: u, ans: String(2 * r * mult), steps: `New r = ${r} × ${mult} = ${r * mult}; d = ${2 * r * mult}` })
      };
    },
    rng => {
      const obj = rng.pick(CIRC_OBJS), d = rng.int(4, 24), laps = rng.pick([2, 3, 4]), nm = nextName();
      const est = 3 * d * laps;
      return {
        id: `mg1b3:t5:${obj.nm}:${d}:${laps}`,
        q: `${nm} wraps ribbon ${laps} times around a ${obj.nm} (d = ${d} ${obj.u}). Estimate total ribbon (π ≈ 3).`,
        a: `about ${est} ${obj.u}`, note: `1 wrap ≈ 3×${d} = ${3 * d}; ×${laps} = ${est}`,
        html: k => wpBody(k, { text: `${nm} wraps ribbon <b>${laps} times</b> around a ${obj.nm} with diameter <b>${d} ${obj.u}</b>. <b>Estimate total ribbon</b> (π ≈ 3).`, unit: obj.u, ans: String(est), steps: `C ≈ 3×${d} = ${3 * d}; ${3 * d}×${laps} = ${est}` })
      };
    },
    rng => {
      const r = rng.int(3, 20), n = rng.pick([2, 3, 4]), u = rng.pick(UNITS_LIN);
      const obj = rng.pick(["coasters", "plates", "coins", "tiles", "hoops"]);
      return {
        id: `mg1b3:t6:${obj}:${r}:${n}:${u}`,
        q: `${n} identical round ${obj} (radius ${r} ${u} each) touch in a straight line. Total length?`,
        a: `${2 * r * n} ${u}`, note: `Each d = ${2 * r}; ${n} × ${2 * r} = ${2 * r * n}`,
        html: k => wpBody(k, { text: `<b>${n} identical round ${obj}</b> (radius <b>${r} ${u}</b> each) sit touching in a row. <b>What is the total length?</b>`, unit: u, ans: String(2 * r * n), steps: `d = ${2 * r}; ${n} × ${2 * r} = ${2 * r * n}` })
      };
    },
    rng => {
      const obj = rng.pick(CIRC_OBJS), d = rng.int(5, 25);
      const enough = rng.next() < 0.5;
      const tape = enough ? Math.ceil(3.3 * d) + rng.int(1, 6) : Math.floor(2.7 * d) - rng.int(1, 5);
      if (tape < 4) return null;
      const nm = nextName();
      return {
        id: `mg1b3:t7:${obj.nm}:${d}:${tape}`,
        q: `A ${obj.nm} has diameter ${d} ${obj.u}. Is a ${tape} ${obj.u} string long enough to go around it once?`,
        a: enough ? "Yes" : "No", note: `C ≈ 3.14 × ${d} = ${circD(d)} ${obj.u}`,
        html: k => cellbox(k, `A ${obj.nm} has diameter <b>${d} ${obj.u}</b>. Is ${nm}'s <b>${tape} ${obj.u}</b> string long enough to go around it?`, `<div class="row">${words(k, ["Yes", "No"], enough ? 0 : 1)}</div>`, "", `C ≈ 3 × ${d} = ${3 * d} (exact ${circD(d)} ${obj.u})`)
      };
    },
    rng => {
      const r = rng.int(2, 20) + 0.5, u = rng.pick(UNITS_LIN), nm = nextName();
      const obj = rng.pick(CIRC_OBJS), d = 2 * r, c = 3 * d;
      return {
        id: `mg1b3:t8:${obj.nm}:${r}:${u}`,
        q: `${nm} measures a ${obj.nm} with radius ${r} ${u}. Find its diameter and estimate C (π ≈ 3).`,
        a: `d = ${d} ${u}; C ≈ ${c} ${u}`, note: `d = 2×${r} = ${d}; C ≈ 3×${d} = ${c}`,
        html: k => wpBody(k, { text: `${nm}'s ${obj.nm} has radius <b>${r} ${u}</b>. Find its <b>diameter</b> and estimate <b>C</b> (π ≈ 3).`, ans: `d=${d} ${u}; C≈${c} ${u}`, steps: `d = ${d}; C ≈ 3 × ${d} = ${c}`, lineSize: "l" })
      };
    },
    rng => {
      const d = rng.int(6, 30), u = rng.pick(UNITS_LIN);
      const r2 = rng.int(3, 15);
      const fit = 2 * r2 === d;
      const nm = nextName();
      return {
        id: `mg1b3:t9:${d}:${r2}:${u}`,
        q: `${nm} has a lid with diameter ${d} ${u} and a jar with radius ${r2} ${u}. Do they match?`,
        a: fit ? "Yes" : "No", note: `Jar diameter = 2 × ${r2} = ${2 * r2} ${u}`,
        html: k => cellbox(k, `${nm} has a lid with diameter <b>${d} ${u}</b> and a jar with radius <b>${r2} ${u}</b>. Do they have the same size?`, `<div class="row">${words(k, ["Yes", "No"], fit ? 0 : 1)}</div>`, "", `Jar d = 2 × ${r2} = ${2 * r2} ${u}`)
      };
    },
    rng => {
      const r1 = rng.int(4, 20), d2 = rng.int(6, 36), u = rng.pick(UNITS_LIN);
      if (2 * r1 === d2) return null;
      const diff = Math.abs(2 * r1 - d2);
      return {
        id: `mg1b3:t10:${r1}:${d2}:${u}`,
        q: `Circle X has radius ${r1} ${u} and Circle Y has diameter ${d2} ${u}. How much longer is the larger diameter?`,
        a: `${diff} ${u}`, note: `d_X = ${2 * r1}; |${2 * r1} − ${d2}| = ${diff}`,
        html: k => wpBody(k, { text: `Circle X has radius <b>${r1} ${u}</b> and Circle Y has diameter <b>${d2} ${u}</b>. <b>How much longer is the larger diameter?</b>`, unit: u, ans: String(diff), steps: `d(X) = ${2 * r1}; |${2 * r1} − ${d2}| = ${diff}` })
      };
    },
    rng => {
      const r = rng.int(12, 48), nm = nextName();
      const d = 2 * r, c = 3 * d;
      return {
        id: `mg1b3:t11:${r}`,
        q: `A Ferris wheel's seats are ${r} ft from the center. Find its diameter and estimate 1 full ride (π ≈ 3).`,
        a: `d = ${d} ft; C ≈ ${c} ft`, note: `d = ${d}; C ≈ 3 × ${d} = ${c}`,
        html: k => wpBody(k, { text: `${nm} rides a Ferris wheel with seats <b>${r} ft</b> from the center. Find <b>d</b> and estimate 1 full turn (π ≈ 3).`, ans: `d=${d} ft; C≈${c} ft`, steps: `d = ${d}; C ≈ 3 × ${d} = ${c}`, lineSize: "l" })
      };
    },
    rng => {
      const d = rng.int(4, 28) * 2, u = rng.pick(UNITS_LIN), obj = rng.pick(CIRC_OBJS);
      return {
        id: `mg1b3:t12:${obj.nm}:${d}:${u}`,
        q: `A ${obj.nm} has diameter ${d} ${u}. If a smaller ${obj.nm} has half that diameter, what is the smaller one's radius?`,
        a: `${d / 4} ${u}`, note: `Small d = ${d / 2}; small r = ${fmtDec(d / 4)}`,
        html: k => wpBody(k, { text: `A ${obj.nm} has diameter <b>${d} ${u}</b>. A smaller one has <b>half</b> that diameter. <b>What is the smaller radius?</b>`, unit: u, ans: fmtDec(d / 4), steps: `Small d = ${d / 2}; r = ${fmtDec(d / 4)}` })
      };
    },
    rng => {
      const cEst = rng.int(4, 25) * 6, u = rng.pick(["ft", "m", "cm"]);
      const dEst = cEst / 3, rEst = dEst / 2;
      return {
        id: `mg1b3:t13:${cEst}:${u}`,
        q: `A circular track is about ${cEst} ${u} around. Estimate the distance straight across its center.`,
        a: `about ${dEst} ${u}`, note: `d ≈ ${cEst} ÷ 3 = ${dEst} (r ≈ ${rEst})`,
        html: k => wpBody(k, { text: `A circular track is about <b>${cEst} ${u}</b> around. <b>Estimate the distance straight across its center</b> (π ≈ 3).`, unit: u, ans: String(dEst), steps: `d ≈ ${cEst} ÷ 3 = ${dEst}` })
      };
    },
    rng => {
      const r = rng.int(3, 22), u = rng.pick(UNITS_LIN);
      return {
        id: `mg1b3:t14:${r}:${u}`,
        q: `For a circle with radius ${r} ${u}, circumference is a little more than 3 times ___ and 6 times ___.`,
        a: `${2 * r} ${u} and ${r} ${u}`, note: `C > 3d = ${6 * r} and C > 6r = ${6 * r}`,
        html: k => cellbox(k, `For a circle with radius <b>${r} ${u}</b>, C is a little more than 3 × ${blank(k, String(2 * r), "xs")} and 6 × ${blank(k, String(r), "xs")} (about <b>${6 * r} ${u}</b>).`, "", "", `d = ${2 * r}, r = ${r}`)
      };
    }
  ];
  const tplIdx3 = ctx.rng.shuffle(range(0, l3Templates.length - 1));
  const it3 = ctx.gen(6, (rng, idx) => l3Templates[tplIdx3[idx % tplIdx3.length]](rng));
  recItems(ctx, 3, it3, true);
  const s3 = sheet(ctx, 3, t, "Circle relationships and reasoning", "Use the relationships between radius, diameter, and circumference to answer each question.",
    k => wpCells(lettered(it3.map(it => it.html(k))), ROWS3),
    [`<span>d = 2r, r = d/2, C ≈ 3d, C ≈ 6r.</span>`, "d=2r; C≈3d≈6r."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "6.MG.1.b", strand: "MG", title: "Diameter, Radius, and Circumference", levels: ["Radius and diameter", "Estimate circumference (C ≈ 3d ≈ 6r)", "Circle relationships and reasoning"], build: buildMG1b });

// ---------------------------------------------------------------- 6.MG.1.c  Develop pi ≈ 3.14 from C ÷ d data
function buildMG1c(ctx) {
  const t = "Discovering Pi (π)";
  const nextName = namer(ctx);

  // L1: Parametric table of 5 circular objects with varied d in 2..45 & exact C = 3.14d
  const usedObj1 = new Set();
  const it1 = ctx.gen(5, rng => {
    const obj = rng.pick(CIRC_OBJS);
    if (usedObj1.has(obj.nm)) return null;
    const d = rng.int(Math.max(2, obj.rMin), Math.min(45, obj.rMax * 2));
    const c = circD(d);
    usedObj1.add(obj.nm);
    return {
      id: `mg1c1:${obj.nm}:${d}`,
      q: `${obj.nm}: C = ${c} ${obj.u}, d = ${d} ${obj.u}. Find C ÷ d.`,
      a: "3.14", note: `${c} ÷ ${d} = 3.14`,
      nm: obj.nm[0].toUpperCase() + obj.nm.slice(1), d, c, u: obj.u
    };
  });
  recItems(ctx, 1, it1);
  const s1 = sheet(ctx, 1, t, "Measure and divide C ÷ d", "Divide each object's circumference (C) by its diameter (d). Notice what stays the same for every circle!",
    k => `<table class="tbl" style="width:100%;margin-top:6pt"><tr><th>Circular Object</th><th>Diameter (d)</th><th>Circumference (C)</th><th>Ratio C ÷ d</th></tr>` +
      it1.map(it => `<tr><td>${it.nm}</td><td>${it.d} ${it.u}</td><td>${it.c} ${it.u}</td><td>${blank(k, "3.14", "s")}</td></tr>`).join("") +
      `</table><div class="row" style="margin-top:12pt"><span>What constant value do you get for C ÷ d on every circle?</span>${blank(k, "π ≈ 3.14", "m")}</div>`,
    [`<span>For a circle with d = 10 cm and C = 31.4 cm: C ÷ d = 31.4 ÷ 10 = <b>3.14 (π)</b>.</span>`, "C ÷ d = π ≈ 3.14."]);

  // L2: Parametric C/d ratios across d in 2..45 + varied 22/7 check
  const it2 = ctx.gen(6, (rng, idx) => {
    const half = idx === 5 && rng.next() < 0.6;
    const d = half ? rng.int(3, 25) + 0.5 : rng.int(2, 45);
    const u = rng.pick(UNITS_LIN);
    const c = circD(d);
    return {
      id: `mg1c2:${d}:${u}`,
      q: `A circle has d = ${d} ${u} and C ≈ ${c} ${u}. Write the ratio C/d as a decimal.`,
      a: "3.14", note: `${c} ÷ ${d} = 3.14`, d, c, u
    };
  });
  const mult7 = ctx.rng.int(1, 9), d7 = 7 * mult7, c7 = 22 * mult7, u7 = ctx.rng.pick(UNITS_LIN);
  recItems(ctx, 2, it2);
  const s2 = sheet(ctx, 2, t, "The ratio C/d and 22/7", "Write each C ÷ d ratio and check that it approximates π (3.14 or 22/7).",
    k => g2(it2.map((it, i) => eqrow(i + 1, `<span>d = ${it.d} ${it.u}, C = ${it.c} ${it.u} → C ÷ d =</span>${blank(k, "3.14", "xs")}`, k, `${it.c} ÷ ${it.d} = 3.14`))) +
      `<div style="margin-top:10pt" class="g6card"><div class="ct">Using ${frac(22, 7)} as an approximation for π:</div><div class="row"><span>If d = <b>${d7} ${u7}</b>, then C ≈ ${frac(22, 7)} × ${d7} =</span>${blank(k, `${c7} ${u7}`, "s")}</div></div>`,
    [`<span>Both <b>3.14</b> and <b>${frac(22, 7)}</b> (≈ 3.1428…) are common approximations for <b>π</b>.</span>`, "π ≈ 3.14 or 22/7."]);

  // L3: Parametric conceptual reasoning & estimation about pi
  const l3Tpls = [
    rng => {
      const small = rng.pick(["coin", "coaster", "jar lid", "cookie", "cup rim"]);
      const big = rng.pick(["Ferris wheel", "round pool", "garden pond", "trampoline", "bicycle wheel"]);
      const d1 = rng.int(3, 10), d2 = rng.int(30, 80);
      return {
        id: `mg1c3:const:${small}:${big}:${d1}:${d2}`,
        q: `Does π get bigger for a ${big} (d=${d2}) than for a ${small} (d=${d1})? Explain.`,
        a: "No (π is always ~3.14)", note: "C ÷ d stays constant for all circles.",
        html: k => cellbox(k, `Does <b>π</b> get bigger for a ${big} (d=${d2}) than for a ${small} (d=${d1})? Explain.`, `<div class="row">${words(k, ["Yes", "No"], 1)}</div>`, wline(k), "C ÷ d is always π ≈ 3.14 for every circle.")
      };
    },
    rng => {
      const obj = rng.pick(CIRC_OBJS), d = rng.pick([4, 5, 8, 10, 20, 25]);
      const ratio = rng.pick([3.12, 3.13, 3.15, 3.16]);
      const c = fmtDec(d * ratio, 2), nm = nextName();
      return {
        id: `mg1c3:good:${obj.nm}:${d}:${ratio}`,
        q: `${nm} measures a ${obj.nm}: d = ${d} ${obj.u}, C = ${c} ${obj.u}. Find C ÷ d. Is it close to π?`,
        a: `${ratio} (Yes)`, note: `${c} ÷ ${d} = ${ratio} ≈ 3.14`,
        html: k => wpBody(k, { text: `${nm} measures a ${obj.nm}: <b>d = ${d} ${obj.u}</b>, <b>C = ${c} ${obj.u}</b>. Find <b>C ÷ d</b>. Is it close to π?`, ans: `${ratio} (Yes)`, steps: `${c} ÷ ${d} = ${ratio} ≈ 3.14` })
      };
    },
    rng => {
      const obj = rng.pick(CIRC_OBJS), d = rng.pick([4, 5, 8, 10, 12, 15, 20]);
      const badR = rng.pick([2.1, 2.2, 2.4, 2.5, 4.2, 4.5]);
      const c = fmtDec(d * badR, 2), nm = nextName();
      return {
        id: `mg1c3:bad:${obj.nm}:${d}:${badR}`,
        q: `${nm} recorded a ${obj.nm} as d = ${d} ${obj.u} and C = ${c} ${obj.u}. Could this be accurate?`,
        a: `No (${c} ÷ ${d} = ${badR} ≠ 3.14)`, note: `C should be about ${circD(d)} ${obj.u}`,
        html: k => cellbox(k, `${nm} recorded a ${obj.nm} as <b>d = ${d} ${obj.u}</b> and <b>C = ${c} ${obj.u}</b>. Could this be accurate?`, `<div class="row">${words(k, ["Yes", "No"], 1)}</div>`, wline(k), `${c} ÷ ${d} = ${badR}, far from 3.14 (C ≈ ${circD(d)}).`)
      };
    },
    rng => {
      const k7 = rng.int(1, 10), d = 7 * k7, ans = 22 * k7, obj = rng.pick(CIRC_OBJS);
      return {
        id: `mg1c3:227d:${obj.nm}:${d}`,
        q: `Use π ≈ 22/7 to find C of a ${obj.nm} with diameter ${d} ${obj.u}.`,
        a: `${ans} ${obj.u}`, note: `(22/7) × ${d} = ${ans}`,
        html: k => wpBody(k, { text: `Use <b>π ≈ ${frac(22, 7)}</b> to find the circumference of a ${obj.nm} with diameter <b>${d} ${obj.u}</b>.`, unit: obj.u, ans: String(ans), steps: `22/7 × ${d} = ${ans}` })
      };
    },
    rng => {
      const k7 = rng.int(1, 6), r = 7 * k7, ans = 44 * k7, obj = rng.pick(CIRC_OBJS);
      return {
        id: `mg1c3:227r:${obj.nm}:${r}`,
        q: `Use π ≈ 22/7 to find C of a ${obj.nm} with radius ${r} ${obj.u}.`,
        a: `${ans} ${obj.u}`, note: `d = ${2 * r}; (22/7) × ${2 * r} = ${ans}`,
        html: k => wpBody(k, { text: `Use <b>π ≈ ${frac(22, 7)}</b> to find C of a ${obj.nm} with radius <b>${r} ${obj.u}</b>.`, unit: obj.u, ans: String(ans), steps: `d = ${2 * r}; 22/7 × ${2 * r} = ${ans}` })
      };
    },
    rng => {
      const d = rng.int(3, 35), u = rng.pick(UNITS_LIN), c = circD(d);
      return {
        id: `mg1c3:rev:${d}:${u}`,
        q: `A circle has C = ${c} ${u}. Using C ÷ d ≈ 3.14, what is its diameter?`,
        a: `${d} ${u}`, note: `${c} ÷ 3.14 = ${d}`,
        html: k => wpBody(k, { text: `A circle has circumference <b>${c} ${u}</b>. Using <b>C ÷ d ≈ 3.14</b>, find its diameter.`, unit: u, ans: String(d), steps: `${c} ÷ 3.14 = ${d}` })
      };
    },
    rng => {
      const r = rng.int(3, 20), u = rng.pick(UNITS_LIN), c = circR(r);
      return {
        id: `mg1c3:cr:${r}:${u}`,
        q: `A circle has r = ${r} ${u} and C = ${c} ${u}. Compute C ÷ r (about 2π).`,
        a: "6.28 (2π)", note: `${c} ÷ ${r} = 6.28 = 2 × 3.14`,
        html: k => cellbox(k, `A circle has <b>r = ${r} ${u}</b> and <b>C = ${c} ${u}</b>. Find <b>C ÷ r</b> (which equals 2π).`, "", `<div class="row">${blank(k, "6.28 (2π)", "s")}</div>`, `${c} ÷ ${r} = 6.28`)
      };
    },
    rng => {
      const opts = rng.shuffle([
        { h: frac("C", "d"), ok: true },
        { h: frac("d", "C"), ok: false },
        { h: frac("r", "C"), ok: false },
        { h: frac("C", "r"), ok: false }
      ]);
      const ci = opts.findIndex(o => o.ok);
      const obj = rng.pick(CIRC_OBJS);
      return {
        id: `mg1c3:ratio:${obj.nm}:${ci}`,
        q: `For any ${obj.nm}, circle the ratio that defines π.`,
        a: "C/d", note: "Circumference divided by diameter",
        html: k => cellbox(k, `For any ${obj.nm}, circle the ratio that defines <b>π</b>.`, `<div class="mc1">${choices(k, opts.map(o => o.h), ci, "")}</div>`)
      };
    },
    rng => {
      const k7 = rng.int(2, 10), c = 22 * k7, d = 7 * k7, u = rng.pick(UNITS_LIN);
      return {
        id: `mg1c3:227rev:${d}:${u}`,
        q: `Using π ≈ 22/7, a circle has C = ${c} ${u}. What is its diameter?`,
        a: `${d} ${u}`, note: `${c} ÷ (22/7) = ${d}`,
        html: k => wpBody(k, { text: `Using <b>π ≈ ${frac(22, 7)}</b>, a circle has circumference <b>${c} ${u}</b>. <b>Find its diameter.</b>`, unit: u, ans: String(d), steps: `${c} × 7 ÷ 22 = ${d}` })
      };
    }
  ];
  const ord3 = ctx.rng.shuffle(range(0, l3Tpls.length - 1));
  const it3 = ctx.gen(6, (rng, idx) => l3Tpls[ord3[idx % ord3.length]](rng));
  recItems(ctx, 3, it3, true);
  const s3 = sheet(ctx, 3, t, "Reasoning about π", "Use the definition π = C ÷ d ≈ 3.14 to answer each question.",
    k => wpCells(lettered(it3.map(it => it.html(k))), ROWS3),
    [`<span>π = <b>C ÷ d</b> is the same for every circle, no matter its size!</span>`, "π = C ÷ d for all circles."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "6.MG.1.c", strand: "MG", title: "Discovering Pi (π)", levels: ["Measure and divide C ÷ d", "The ratio C/d and 22/7", "Reasoning about π"], build: buildMG1c });

// ---------------------------------------------------------------- 6.MG.1.d  Develop circumference formulas C = πd and C = 2πr
function buildMG1d(ctx) {
  const t = "Circumference Formulas";
  const nextName = namer(ctx);

  // L1: C = πd across d in 2..55 (integers & .5), varied units
  const it1 = ctx.gen(6, (rng, idx) => {
    const half = idx === 5 && rng.next() < 0.6;
    const d = half ? rng.int(2, 25) + 0.5 : rng.int(2, 55);
    const u = rng.pick(UNITS_LIN);
    const ans = circD(d);
    return {
      id: `mg1d1:${d}:${u}`,
      q: `Use C = πd (π ≈ 3.14) to find C when d = ${d} ${u}.`,
      a: `${ans} ${u}`, note: `3.14 × ${d} = ${ans}`,
      html: k => `<div class="hpair"><div class="svgwrap">${circleSVG({ size: 78, mode: "diameter", label: `${d} ${u}` })}</div><div class="stack"><div class="small">C = π · d</div><div class="row"><span>C = 3.14 × ${d} =</span>${blank(k, `${ans} ${u}`, "s")}</div></div></div>`
    };
  });
  recItems(ctx, 1, it1);
  const s1 = sheet(ctx, 1, t, "Use C = πd", "Since C ÷ d = π, multiplying both sides by d gives C = πd. Use π ≈ 3.14 to find each circumference.",
    k => wpCells(numbered(it1.map(it => it.html(k))), ROWS3),
    [`<span>d = 6 cm: C = πd ≈ 3.14 × 6 = <b>18.84 cm</b>.</span>`, "C = 3.14 × 6 = 18.84 cm."], PB);

  // L2: C = 2πr across r in 1..30 (integers & .5), varied units
  const it2 = ctx.gen(6, (rng, idx) => {
    const half = idx === 5 && rng.next() < 0.6;
    const r = half ? rng.int(1, 18) + 0.5 : rng.int(2, 30);
    const u = rng.pick(UNITS_LIN);
    const ans = circR(r);
    const ang = rng.pick([-0.8, -0.35, 0, 0.45, 0.9]);
    return {
      id: `mg1d2:${r}:${u}`,
      q: `Use C = 2πr (π ≈ 3.14) to find C when r = ${r} ${u}.`,
      a: `${ans} ${u}`, note: `2 × 3.14 × ${r} = ${ans}`,
      html: k => `<div class="hpair"><div class="svgwrap">${circleSVG({ size: 78, mode: "radius", label: `${r} ${u}`, angle: ang })}</div><div class="stack"><div class="small">C = 2 · π · r</div><div class="row"><span>C = 2 × 3.14 × ${r} =</span>${blank(k, `${ans} ${u}`, "s")}</div></div></div>`
    };
  });
  recItems(ctx, 2, it2);
  const s2 = sheet(ctx, 2, t, "Use C = 2πr", "Since d = 2r, substituting into C = πd gives C = 2πr. Use π ≈ 3.14 to find each circumference.",
    k => wpCells(numbered(it2.map(it => it.html(k))), ROWS3),
    [`<span>r = 5 in: C = 2πr ≈ 2 × 3.14 × 5 = <b>31.4 in</b>.</span>`, "C = 2 × 3.14 × 5 = 31.4 in."], PB);

  // L3: Parametric mix — choose formula (3), reverse C -> d, r (2), equivalence/multi-turn (1)
  const it3 = ctx.gen(6, (rng, idx) => {
    const obj = rng.pick(CIRC_OBJS);
    const nm = nextName();
    if (idx < 3) {
      const kd = idx % 2 === 0 ? "d" : "r";
      const r = rng.int(obj.rMin, obj.rMax);
      const v = kd === "d" ? 2 * r : r;
      const c = kd === "d" ? circD(v) : circR(v);
      return {
        id: `mg1d3:f:${kd}:${obj.nm}:${v}`,
        q: `${nm}'s ${obj.nm} has ${kd === "d" ? `d = ${v}` : `r = ${v}`} ${obj.u}. Choose a formula and find C.`,
        a: `${c} ${obj.u}`, note: kd === "d" ? `C = 3.14 × ${v}` : `C = 2 × 3.14 × ${v}`,
        html: k => wpBody(k, { text: `${nm}'s ${obj.nm} has <b>${kd === "d" ? `diameter ${v} ${obj.u}` : `radius ${v} ${obj.u}`}</b>. Choose a formula and find <b>C</b> (π ≈ 3.14).`, unit: obj.u, ans: c, steps: kd === "d" ? `C = πd = 3.14 × ${v} = ${c}` : `C = 2πr = 2 × 3.14 × ${v} = ${c}` })
      };
    }
    if (idx < 5) {
      const r = rng.int(2, 24), d = 2 * r, u = rng.pick(UNITS_LIN), c = circD(d);
      return {
        id: `mg1d3:rev:${d}:${u}`,
        q: `A ${obj.nm} has C = ${c} ${u}. Find its diameter and radius (π ≈ 3.14).`,
        a: `d = ${d} ${u}, r = ${r} ${u}`, note: `d = ${c} ÷ 3.14 = ${d}; r = ${r}`,
        html: k => wpBody(k, { text: `A ${obj.nm} has circumference <b>${c} ${u}</b>. Use π ≈ 3.14 to find its <b>diameter</b> and <b>radius</b>.`, ans: `d=${d} ${u}, r=${r} ${u}`, steps: `d = ${c} ÷ 3.14 = ${d}; r = ${r}`, lineSize: "l" })
      };
    }
    const mode = rng.int(0, 1);
    if (mode === 0) {
      const r = rng.int(3, 18), u = rng.pick(UNITS_LIN), c = circR(r);
      return {
        id: `mg1d3:eq:${r}:${u}`,
        q: `Show that C = πd and C = 2πr both give the same C for a circle with r = ${r} ${u} (d = ${2 * r} ${u}).`,
        a: `${c} ${u} (since d = 2r)`, note: `3.14×${2 * r} = 2×3.14×${r} = ${c}`,
        html: k => cellbox(k, `Show that <b>C = πd</b> and <b>C = 2πr</b> give the same result when <b>r = ${r} ${u}</b> (d = ${2 * r} ${u}).`, "", `<div class="row"><span>Both give C =</span>${blank(k, `${c} ${u}`, "s")}</div>`, `3.14 × ${2 * r} = 2 × 3.14 × ${r} = ${c}`)
      };
    }
    const d = rng.int(10, 30), turns = rng.pick([2, 3, 4, 5]), total = fmtDec(PI * d * turns, 2);
    return {
      id: `mg1d3:roll:${d}:${turns}`,
      q: `A bicycle wheel (d = ${d} in) rolls ${turns} full turns. How far does it travel?`,
      a: `${total} in`, note: `C = ${circD(d)}; × ${turns} = ${total}`,
      html: k => wpBody(k, { text: `${nm}'s wheel has diameter <b>${d} in</b> and rolls <b>${turns} full turns</b>. <b>How far does it travel?</b>`, unit: "in", ans: total, steps: `C = ${circD(d)}; ${circD(d)} × ${turns} = ${total}` })
    };
  });
  recItems(ctx, 3, it3, true);
  const s3 = sheet(ctx, 3, t, "Choose and apply circumference formulas", "Choose C = πd or C = 2πr and use π ≈ 3.14.",
    k => wpCells(lettered(it3.map(it => it.html(k))), ROWS3),
    [`<span>Given d → use <b>C = πd</b>. Given r → use <b>C = 2πr</b>.</span>`, "C = πd or C = 2πr."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "6.MG.1.d", strand: "MG", title: "Circumference Formulas", levels: ["Use C = πd", "Use C = 2πr", "Choose and apply circumference formulas"], build: buildMG1d });

// ---------------------------------------------------------------- 6.MG.1.e  Solve circumference & area of circles
function buildMG1e(ctx) {
  const t = "Circumference and Area of Circles";
  const nextName = namer(ctx);

  // L1: Area given radius r in 1..35, varied units
  const it1 = ctx.gen(6, rng => {
    const r = rng.int(1, 35);
    const u = rng.pick(UNITS_ALL);
    const ans = areaR(r);
    const ang = rng.pick([-0.85, -0.35, 0, 0.45, 0.9]);
    return {
      id: `mg1e1:${r}:${u}`,
      q: `Circle with radius ${r} ${u}. Find area (A = πr², π ≈ 3.14).`,
      a: `${ans} ${SQ_U[u]}`, note: `3.14 × ${r}² = 3.14 × ${r * r} = ${ans}`,
      html: k => `<div class="hpair"><div class="svgwrap">${circleSVG({ size: 80, mode: "radius", label: `${r} ${u}`, angle: ang })}</div><div class="stack"><div class="small">A = π · r²</div><div class="row"><span>A =</span>${blank(k, `${ans} ${SQ_U[u]}`, "m")}</div>${kstep(k, `3.14 × ${r * r} = ${ans}`)}</div></div>`
    };
  });
  recItems(ctx, 1, it1);
  const s1 = sheet(ctx, 1, t, "Area of a circle given radius", "Use A = πr² with π ≈ 3.14. Square the radius first, then multiply by 3.14.",
    k => wpCells(numbered(it1.map(it => it.html(k))), ROWS3),
    [`<span>r = 4 cm: A = πr² ≈ 3.14 × ${expHtml(4, 2)} = 3.14 × 16 = <b>50.24 sq cm</b>.</span>`, "A = 3.14 × 16 = 50.24 sq cm."], PB);

  // L2: Given even diameter d in 2..70 -> find r, C, A, varied units
  const it2 = ctx.gen(6, rng => {
    const r = rng.int(1, 35), d = 2 * r;
    const u = rng.pick(UNITS_ALL);
    const C = circD(d), A = areaR(r);
    return {
      id: `mg1e2:${d}:${u}`,
      q: `Circle with diameter ${d} ${u}. Find r, C, and A (π ≈ 3.14).`,
      a: `r = ${r} ${u}; C = ${C} ${u}; A = ${A} ${SQ_U[u]}`,
      note: `r = ${r}; C = 3.14×${d}; A = 3.14×${r * r}`,
      html: k => `<div class="hpair"><div class="svgwrap">${circleSVG({ size: 78, mode: "diameter", label: `${d} ${u}` })}</div><div class="stack"><div class="row"><span>r =</span>${blank(k, `${r} ${u}`, "xs")}</div><div class="row"><span>C =</span>${blank(k, `${C} ${u}`, "s")}</div><div class="row"><span>A =</span>${blank(k, `${A} ${SQ_U[u]}`, "s")}</div></div></div>`
    };
  });
  recItems(ctx, 2, it2);
  const s2 = sheet(ctx, 2, t, "Find both circumference and area", "First find the radius (r = d ÷ 2). Then find both the circumference (C = πd) and area (A = πr²). Use π ≈ 3.14.",
    k => wpCells(numbered(it2.map(it => it.html(k))), ROWS3),
    [`<span>d = 10 ft → r = 5 ft. C = 3.14 × 10 = <b>31.4 ft</b>. A = 3.14 × 25 = <b>78.5 sq ft</b>.</span>`, "d=10 → r=5, C=31.4, A=78.5."], PB);

  // L3: 20+ parametric real-world circumference & area story templates
  const storyTpls = [
    { kind: "A", mk: (nm, r) => ({ s: `${nm} orders a round pizza with diameter <b>${2 * r} in</b>. What is the <b>area</b> of the pizza?`, u: "sq in", a: areaR(r), st: `r=${r}; A=3.14×${r * r}=${areaR(r)}` }), rMin: 4, rMax: 12 },
    { kind: "C", mk: (nm, r) => ({ s: `${nm} builds a circular flower garden with radius <b>${r} ft</b>. How much edging goes <b>around</b> it?`, u: "ft", a: circR(r), st: `C=2×3.14×${r}=${circR(r)}` }), rMin: 3, rMax: 16 },
    { kind: "A", mk: (nm, r) => ({ s: `A lawn sprinkler waters a circle of radius <b>${r} ft</b>. What <b>area</b> of grass does it water?`, u: "sq ft", a: areaR(r), st: `A=3.14×${r * r}=${areaR(r)}` }), rMin: 4, rMax: 18 },
    { kind: "C", mk: (nm, r) => ({ s: `${nm}'s bicycle tire has diameter <b>${2 * r} in</b>. How far does it roll in <b>1 full turn</b>?`, u: "in", a: circD(2 * r), st: `C=3.14×${2 * r}=${circD(2 * r)}` }), rMin: 8, rMax: 16 },
    { kind: "A", mk: (nm, r) => ({ s: `A circular rug has diameter <b>${2 * r} ft</b>. How many square feet of floor does it <b>cover</b>?`, u: "sq ft", a: areaR(r), st: `r=${r}; A=3.14×${r * r}=${areaR(r)}` }), rMin: 3, rMax: 10 },
    { kind: "C", mk: (nm, r) => ({ s: `${nm} jogs one lap around a circular track with diameter <b>${2 * r} m</b>. How far is <b>1 lap</b>?`, u: "m", a: circD(2 * r), st: `C=3.14×${2 * r}=${circD(2 * r)}` }), rMin: 12, rMax: 30 },
    { kind: "C", mk: (nm, r) => ({ s: `${nm} glues ribbon around the edge of a round mirror with radius <b>${r} in</b>. How much ribbon is needed?`, u: "in", a: circR(r), st: `C=2×3.14×${r}=${circR(r)}` }), rMin: 5, rMax: 18 },
    { kind: "A", mk: (nm, r) => ({ s: `A round trampoline has diameter <b>${2 * r} ft</b>. What is the <b>area</b> of its jumping mat?`, u: "sq ft", a: areaR(r), st: `r=${r}; A=3.14×${r * r}=${areaR(r)}` }), rMin: 4, rMax: 10 },
    { kind: "A", mk: (nm, r) => ({ s: `${nm} buys a cover for a round swimming pool with radius <b>${r} ft</b>. What <b>area</b> does the cover need?`, u: "sq ft", a: areaR(r), st: `A=3.14×${r * r}=${areaR(r)}` }), rMin: 5, rMax: 16 },
    { kind: "C", mk: (nm, r) => ({ s: `A circular garden pond has radius <b>${r} m</b>. How many meters of stone border go <b>around</b> it?`, u: "m", a: circR(r), st: `C=2×3.14×${r}=${circR(r)}` }), rMin: 2, rMax: 14 },
    { kind: "A", mk: (nm, r) => ({ s: `${nm} frosts the top of a round cake with diameter <b>${2 * r} cm</b>. What <b>area</b> is frosted?`, u: "sq cm", a: areaR(r), st: `r=${r}; A=3.14×${r * r}=${areaR(r)}` }), rMin: 6, rMax: 18 },
    { kind: "C", mk: (nm, r) => ({ s: `A circular tablecloth has diameter <b>${2 * r} in</b>. How much lace trim goes <b>around</b> the edge?`, u: "in", a: circD(2 * r), st: `C=3.14×${2 * r}=${circD(2 * r)}` }), rMin: 12, rMax: 30 },
    { kind: "A", mk: (nm, r) => ({ s: `A circular archery target has radius <b>${r} cm</b>. What is the total <b>area</b> of the target?`, u: "sq cm", a: areaR(r), st: `A=3.14×${r * r}=${areaR(r)}` }), rMin: 8, rMax: 25 },
    { kind: "C", mk: (nm, r) => ({ s: `A wooden wagon wheel has radius <b>${r} in</b>. How long is the iron rim <b>around</b> the wheel?`, u: "in", a: circR(r), st: `C=2×3.14×${r}=${circR(r)}` }), rMin: 8, rMax: 22 },
    { kind: "A", mk: (nm, r) => ({ s: `A circular glass tabletop has diameter <b>${2 * r} in</b>. What is the <b>area</b> of the glass?`, u: "sq in", a: areaR(r), st: `r=${r}; A=3.14×${r * r}=${areaR(r)}` }), rMin: 10, rMax: 24 },
    { kind: "C", mk: (nm, r) => ({ s: `A hula hoop has diameter <b>${2 * r} cm</b>. How long is the plastic tubing around the hoop?`, u: "cm", a: circD(2 * r), st: `C=3.14×${2 * r}=${circD(2 * r)}` }), rMin: 20, rMax: 40 },
    { kind: "A", mk: (nm, r) => ({ s: `${nm} paints a round wooden sign with radius <b>${r} cm</b>. What <b>area</b> gets painted?`, u: "sq cm", a: areaR(r), st: `A=3.14×${r * r}=${areaR(r)}` }), rMin: 6, rMax: 22 },
    { kind: "C", mk: (nm, r) => ({ s: `${nm} hangs string lights around a round patio with radius <b>${r} ft</b>. How much light cord is needed?`, u: "ft", a: circR(r), st: `C=2×3.14×${r}=${circR(r)}` }), rMin: 4, rMax: 16 },
    { kind: "A", mk: (nm, r) => ({ s: `A circular manhole cover has diameter <b>${2 * r} in</b>. What <b>area</b> of the street does it cover?`, u: "sq in", a: areaR(r), st: `r=${r}; A=3.14×${r * r}=${areaR(r)}` }), rMin: 8, rMax: 18 },
    { kind: "C", mk: (nm, r) => ({ s: `A drumhead has diameter <b>${2 * r} in</b>. What is the distance <b>around</b> the outer rim?`, u: "in", a: circD(2 * r), st: `C=3.14×${2 * r}=${circD(2 * r)}` }), rMin: 5, rMax: 15 },
    { kind: "A", mk: (nm, r) => ({ s: `A circular coaster has radius <b>${r} cm</b>. How much cork surface area does it have?`, u: "sq cm", a: areaR(r), st: `A=3.14×${r * r}=${areaR(r)}` }), rMin: 3, rMax: 10 },
    { kind: "C", mk: (nm, r) => ({ s: `A round pie pan has radius <b>${r} in</b>. How long is the crust edge <b>around</b> the rim?`, u: "in", a: circR(r), st: `C=2×3.14×${r}=${circR(r)}` }), rMin: 4, rMax: 10 }
  ];
  const cTpls = ctx.rng.shuffle(storyTpls.filter(x => x.kind === "C"));
  const aTpls = ctx.rng.shuffle(storyTpls.filter(x => x.kind === "A"));
  const chosenTpls = ctx.rng.shuffle([cTpls[0], cTpls[1], cTpls[2], aTpls[0], aTpls[1], aTpls[2]]);
  const it3 = ctx.gen(6, (rng, idx) => {
    const tpl = chosenTpls[idx];
    const r = rng.int(tpl.rMin, tpl.rMax);
    const nm = nextName();
    const w = tpl.mk(nm, r);
    return {
      id: `mg1e3:${storyTpls.indexOf(tpl)}:${r}`,
      q: htmlText(w.s), a: `${w.a} ${w.u}`, note: w.st,
      html: k => wpBody(k, { text: w.s, unit: w.u, ans: w.a, steps: w.st })
    };
  });
  recItems(ctx, 3, it3, true);
  const s3 = sheet(ctx, 3, t, "Circle word problems", "Decide whether each problem asks for circumference (around) or area (covering). Use π ≈ 3.14.",
    k => wpCells(lettered(it3.map(it => it.html(k))), ROWS3),
    [`<span>Around the edge → <b>C = πd</b> or <b>2πr</b>. Covering the surface → <b>A = πr²</b>.</span>`, "Around = C; covering = A."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "6.MG.1.e", strand: "MG", title: "Circumference and Area of Circles", levels: ["Area of a circle given radius", "Find both circumference and area", "Circle word problems"], build: buildMG1e });

// ---------------------------------------------------------------- 6.MG.1  Parent Review
function buildMG1(ctx) {
  const nextName = namer(ctx);
  const mk = (lvl) => ctx.gen(6, (rng, idx) => {
    if (idx === 0) {
      const md = rng.pick(["chord", "diameter", "radius", "circumference", "area"]);
      const obj = rng.pick(CIRC_OBJS);
      const v = rng.int(4, 36);
      const lab = (md === "chord" || md === "diameter" || md === "radius") ? `${v} ${obj.u}` : "";
      const ang = md === "radius" ? rng.pick([-0.7, 0, 0.6]) : 0;
      return {
        id: `mg1r${lvl}:0:${md}:${obj.nm}:${v}`,
        q: `Identify the highlighted part of this ${obj.nm} (${md}${lab ? `, ${lab}` : ""}).`,
        a: md, note: "",
        html: k => `<div class="hpair"><div class="svgwrap">${circleSVG({ size: 78, mode: md, label: lab, angle: ang })}</div><div class="stack"><div class="small">Part of ${obj.nm}:</div><div class="row">${blank(k, md, "s")}</div></div></div>`
      };
    }
    if (idx === 1) {
      const askR = rng.next() < 0.5, u = rng.pick(UNITS_LIN);
      if (askR) {
        const d = rng.int(5, 60);
        const r = fmtDec(d / 2);
        return { id: `mg1r${lvl}:1d:${d}:${u}`, q: `If diameter is ${d} ${u}, what is the radius?`, a: `${r} ${u}`, note: `${d} ÷ 2 = ${r}`,
          html: k => cellbox(k, `A circle has diameter <b>${d} ${u}</b>. Find its radius.`, "", `<div class="row"><span>r =</span>${blank(k, `${r} ${u}`, "s")}</div>`) };
      }
      const r = rng.int(3, 35) + (rng.next() < 0.35 ? 0.5 : 0);
      const d = fmtDec(r * 2);
      return { id: `mg1r${lvl}:1r:${r}:${u}`, q: `If radius is ${r} ${u}, what is the diameter?`, a: `${d} ${u}`, note: `2 × ${r} = ${d}`,
        html: k => cellbox(k, `A circle has radius <b>${r} ${u}</b>. Find its diameter.`, "", `<div class="row"><span>d =</span>${blank(k, `${d} ${u}`, "s")}</div>`) };
    }
    if (idx === 2) {
      const u = rng.pick(UNITS_LIN), mode = rng.int(0, 1);
      if (mode === 0) {
        const d = rng.int(4, 42), c = circD(d);
        return { id: `mg1r${lvl}:2a:${d}:${u}`, q: `A circle has d = ${d} ${u} and C = ${c} ${u}. Find C ÷ d.`, a: "3.14 (π)", note: `${c} ÷ ${d} = 3.14`,
          html: k => cellbox(k, `A circle has d = <b>${d} ${u}</b> and C = <b>${c} ${u}</b>. Find <b>C ÷ d</b>.`, "", `<div class="row">${blank(k, "3.14 (π)", "s")}</div>`) };
      }
      const k7 = rng.int(2, 10), d = 7 * k7, ans = 22 * k7;
      return { id: `mg1r${lvl}:2b:${d}:${u}`, q: `Use π ≈ 22/7 to estimate C when d = ${d} ${u}.`, a: `${ans} ${u}`, note: `(22/7)×${d}=${ans}`,
        html: k => cellbox(k, `Use <b>π ≈ ${frac(22, 7)}</b> to estimate C when <b>d = ${d} ${u}</b>.`, "", `<div class="row"><span>C ≈</span>${blank(k, `${ans} ${u}`, "s")}</div>`) };
    }
    if (idx === 3) {
      const giveR = rng.next() < 0.5, u = rng.pick(UNITS_LIN);
      if (giveR) {
        const r = rng.int(2, 24), c = circR(r);
        return { id: `mg1r${lvl}:3r:${r}:${u}`, q: `Find circumference when r = ${r} ${u} (π ≈ 3.14).`, a: `${c} ${u}`, note: `2×3.14×${r}`,
          html: k => wpBody(k, { text: `Find the <b>circumference</b> of a circle with radius <b>${r} ${u}</b> (π ≈ 3.14).`, unit: u, ans: c }) };
      }
      const d = rng.int(4, 48), c = circD(d);
      return { id: `mg1r${lvl}:3d:${d}:${u}`, q: `Find circumference when d = ${d} ${u} (π ≈ 3.14).`, a: `${c} ${u}`, note: `3.14×${d}`,
        html: k => wpBody(k, { text: `Find the <b>circumference</b> of a circle with diameter <b>${d} ${u}</b> (π ≈ 3.14).`, unit: u, ans: c }) };
    }
    if (idx === 4) {
      const r = rng.int(2, 22), u = rng.pick(UNITS_LIN), a = areaR(r);
      return { id: `mg1r${lvl}:4:${r}:${u}`, q: `Find area when r = ${r} ${u} (π ≈ 3.14).`, a: `${a} ${SQ_U[u]}`, note: `3.14×${r * r}`,
        html: k => wpBody(k, { text: `Find the <b>area</b> of a circle with radius <b>${r} ${u}</b> (π ≈ 3.14).`, unit: SQ_U[u], ans: a }) };
    }
    const obj = rng.pick(CIRC_OBJS), r = rng.int(obj.rMin, Math.min(20, obj.rMax)), nm = nextName();
    const askArea = rng.next() < 0.55;
    if (askArea) {
      const a = areaR(r);
      return { id: `mg1r${lvl}:5a:${obj.nm}:${r}`, q: `${nm}'s ${obj.nm} has diameter ${2 * r} ${obj.u}. Find its area (π ≈ 3.14).`, a: `${a} ${SQ_U[obj.u]}`, note: `r = ${r}`,
        html: k => wpBody(k, { text: `${nm}'s ${obj.nm} has diameter <b>${2 * r} ${obj.u}</b>. What is its <b>area</b>? (π ≈ 3.14)`, unit: SQ_U[obj.u], ans: a, steps: `r=${r}; 3.14×${r * r}=${a}` }) };
    }
    const c = circD(2 * r);
    return { id: `mg1r${lvl}:5c:${obj.nm}:${r}`, q: `${nm} puts trim around a ${obj.nm} with diameter ${2 * r} ${obj.u}. How much trim?`, a: `${c} ${obj.u}`, note: `3.14×${2 * r}`,
      html: k => wpBody(k, { text: `${nm} puts trim around a ${obj.nm} with diameter <b>${2 * r} ${obj.u}</b>. <b>How much trim?</b> (π ≈ 3.14)`, unit: obj.u, ans: c, steps: `3.14×${2 * r}=${c}` }) };
  });
  return buildReview(ctx, "Circles Review", ["Mixed review", "Mixed review", "Mixed review"],
    ["Mixed review of SOL 6.MG.1 (parts of a circle, π, circumference, and area). Use π ≈ 3.14.", "Mixed review of SOL 6.MG.1. Show your work.", "Mixed review of SOL 6.MG.1. Solve and justify."],
    [[`<span>d = 2r &nbsp;|&nbsp; C = πd = 2πr &nbsp;|&nbsp; A = πr² &nbsp;|&nbsp; π ≈ 3.14.</span>`, "d=2r; C=πd; A=πr^2."],
     [`<span>Remember: area uses radius squared (r × r), not diameter!</span>`, "Use radius squared for area."],
     [`<span>Circumference measures around the circle; area measures the surface inside.</span>`, "C = around; A = inside."]],
    () => mk(1), () => mk(2), () => mk(3));
}
register({ code: "6.MG.1", strand: "MG", title: "Circles Review", levels: ["Mixed review", "Mixed review", "Mixed review"], parent: ["6.MG.1.a", "6.MG.1.b", "6.MG.1.c", "6.MG.1.d", "6.MG.1.e"], build: buildMG1 });

// ---------------------------------------------------------------- 6.MG.2.a  Develop area formulas (parallelograms & triangles)
function buildMG2a(ctx) {
  const t = "Area Formulas: Parallelograms & Triangles";
  const nextName = namer(ctx);

  // L1: Cut-and-move parallelogram -> rectangle (PRESERVE showCut: true, interactive: !k)
  const it1 = ctx.gen(6, rng => {
    const b = rng.int(3, 25), h = rng.int(2, 18), u = rng.pick(UNITS_POLY);
    if (b === h) return null;
    const A = b * h;
    return {
      id: `mg2a1:${b}:${h}:${u}`,
      q: `Parallelogram with base ${b} ${u} and height ${h} ${u}. Cut and slide the shaded triangle to form a rectangle. Area?`,
      a: `${A} ${SQ_U[u]}`, note: `A = b × h = ${b} × ${h} = ${A}`,
      html: k => `<div class="stack"><div class="svgwrap">${paraSVG({ bLab: `${b} ${u}`, hLab: `${h} ${u}`, showCut: true, interactive: !k, w: 165, h: 82 })}</div><div class="row"><span>A = ${b} × ${h} =</span>${blank(k, `${A} ${SQ_U[u]}`, "s")}</div></div>`
    };
  });
  recItems(ctx, 1, it1);
  const s1 = sheet(ctx, 1, t, "Parallelogram → rectangle", "Drag or click each shaded triangle onto the opposite end to form a rectangle with the same base and height. Use A = b × h.",
    k => wpCells(numbered(it1.map(it => it.html(k))), ROWS3),
    [`<span class="svgwrap">${paraSVG({ bLab: "8", hLab: "3", showCut: true, w: 115, h: 60 })}</span><span>Slide the triangle → 8 by 3 rectangle → A = 8 × 3 = <b>24 sq units</b>.</span>`, "A = b × h = 8 × 3 = 24."], PB);

  // L2: Triangle as half of a rectangle/parallelogram (A = ½bh)
  const it2 = ctx.gen(6, (rng, idx) => {
    const b = rng.int(4, 26), h = rng.int(2, 18), u = rng.pick(UNITS_POLY);
    const rectA = b * h, triA = fmtDec(rectA / 2);
    const isRight = idx % 2 === 0;
    return {
      id: `mg2a2:${b}:${h}:${u}:${isRight ? 1 : 0}`,
      q: `Triangle inside a ${b} ${u} by ${h} ${u} rectangle. Rectangle area and triangle area?`,
      a: `Rect = ${rectA}; Triangle = ${triA} ${SQ_U[u]}`, note: `½ × ${b} × ${h} = ${triA}`,
      html: k => `<div class="stack"><div class="svgwrap">${triAreaSVG({ bLab: `${b} ${u}`, hLab: `${h} ${u}`, right: isRight, showRect: true, w: 160, h: 82 })}</div><div class="row"><span>Rect:</span>${blank(k, String(rectA), "xs")}<span>Triangle (½):</span>${blank(k, `${triA} ${SQ_U[u]}`, "s")}</div></div>`
    };
  });
  recItems(ctx, 2, it2);
  const s2 = sheet(ctx, 2, t, "Triangle = half of a rectangle", "Each triangle covers exactly half of the dashed rectangle. Find the rectangle's area, then take half (A = ½bh).",
    k => wpCells(numbered(it2.map(it => it.html(k))), ROWS3),
    [`<span class="svgwrap">${triAreaSVG({ bLab: "6", hLab: "4", showRect: true, w: 110, h: 60 })}</span><span>Rectangle = 6 × 4 = 24; Triangle = ½ × 24 = <b>12 sq units</b>.</span>`, "A = 1/2 × 6 × 4 = 12."], PB);

  // L3: Parametric slant distractors & formula reasoning
  const it3 = ctx.gen(6, (rng, idx) => {
    const u = rng.pick(UNITS_POLY);
    if (idx < 2) {
      const b = rng.int(4, 25), h = rng.int(2, 16), sl = h + rng.int(1, 6);
      return {
        id: `mg2a3:p:${b}:${h}:${sl}:${u}`,
        q: `Parallelogram with base ${b} ${u}, height ${h} ${u}, and slanted side ${sl} ${u}. Find area.`,
        a: `${b * h} ${SQ_U[u]}`, note: `Use height (${h}), not slant (${sl}): ${b} × ${h} = ${b * h}`,
        html: k => `<div class="stack"><div class="svgwrap">${paraSVG({ bLab: `${b} ${u}`, hLab: `${h} ${u}`, sLab: `${sl} ${u}`, w: 168, h: 80 })}</div><div class="row"><span>Area =</span>${blank(k, `${b * h} ${SQ_U[u]}`, "s")}</div>${kstep(k, `Use height ${h}, not slant ${sl}`)}</div>`
      };
    }
    if (idx === 2) {
      const [b, h, s1v, s2v] = rng.pick(ACUTE_EXACT_TRIS);
      const A = fmtDec((b * h) / 2);
      return {
        id: `mg2a3:t:${b}:${h}:${s1v}:${s2v}:${u}`,
        q: `Triangle with base ${b} ${u}, height ${h} ${u}, and slanted sides ${s1v} ${u} and ${s2v} ${u}. Find area.`,
        a: `${A} ${SQ_U[u]}`, note: `Ignore slant sides: ½ × ${b} × ${h} = ${A}`,
        html: k => `<div class="stack"><div class="svgwrap">${triAreaSVG({ bLab: `${b} ${u}`, hLab: `${h} ${u}`, s1Lab: `${s1v} ${u}`, s2Lab: `${s2v} ${u}`, right: false, w: 162, h: 78 })}</div><div class="row"><span>Area =</span>${blank(k, `${A} ${SQ_U[u]}`, "s")}</div>${kstep(k, `½ × ${b} × ${h} = ${A}`)}</div>`
      };
    }
    if (idx === 3) {
      const b = rng.int(4, 24), h = rng.int(3, 18), A = fmtDec((b * h) / 2);
      return {
        id: `mg2a3:two:${b}:${h}:${u}`,
        q: `Two identical triangles put together form a parallelogram with base ${b} ${u} and height ${h} ${u}. Area of one triangle?`,
        a: `${A} ${SQ_U[u]}`, note: `½ × ${b} × ${h} = ${A}`,
        html: k => wpBody(k, { text: `Two identical triangles form a parallelogram with base <b>${b} ${u}</b> and height <b>${h} ${u}</b>. <b>Area of one triangle?</b>`, unit: SQ_U[u], ans: A, steps: `½ × (${b} × ${h}) = ${A}` })
      };
    }
    if (idx === 4) {
      const b = rng.int(4, 22), h = rng.int(3, 16);
      const pA = b * h, tA = fmtDec(pA / 2);
      return {
        id: `mg2a3:cmp:${b}:${h}:${u}`,
        q: `A parallelogram and a triangle both have base ${b} ${u} and height ${h} ${u}. Find both areas.`,
        a: `${pA} and ${tA} ${SQ_U[u]}`, note: `Parallelogram = ${pA}; Triangle = ½ × ${pA} = ${tA}`,
        html: k => wpBody(k, { text: `A parallelogram and a triangle both have base <b>${b} ${u}</b> and height <b>${h} ${u}</b>. <b>Find both areas.</b>`, ans: `${pA} and ${tA} ${SQ_U[u]}`, steps: `P = ${pA}; T = ½ × ${pA} = ${tA}`, lineSize: "m" })
      };
    }
    const nm = nextName(), b = rng.int(5, 22), h = rng.int(3, 14), sl = h + rng.int(2, 6);
    const wrong = b * sl, right = b * h;
    return {
      id: `mg2a3:err:${b}:${h}:${sl}:${u}`,
      q: `${nm} multiplied base ${b} ${u} by slant side ${sl} ${u} to get ${wrong} ${SQ_U[u]} for a parallelogram of height ${h} ${u}. Find the true area.`,
      a: `${right} ${SQ_U[u]}`, note: `Use perpendicular height ${h}, not slant ${sl}: ${b} × ${h} = ${right}`,
      html: k => wpBody(k, { text: `${nm} multiplied base <b>${b} ${u}</b> by slant side <b>${sl} ${u}</b> (getting ${wrong}) instead of height <b>${h} ${u}</b>. <b>Find the true area.</b>`, unit: SQ_U[u], ans: String(right), steps: `A = b × h = ${b} × ${h} = ${right}` })
    };
  });
  recItems(ctx, 3, it3, true);
  const s3 = sheet(ctx, 3, t, "Height vs. slant side and reasoning", "Remember: height is always perpendicular (90°) to the base!",
    k => wpCells(lettered(it3.map(it => it.html(k))), ROWS3),
    [`<span>Ignore the slanted side for area—always multiply <b>base × perpendicular height</b> (and take ½ for a triangle).</span>`, "Use perpendicular height, not slant side."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "6.MG.2.a", strand: "MG", title: "Area Formulas: Parallelograms & Triangles", levels: ["Parallelogram → rectangle", "Triangle = half of a rectangle", "Height vs. slant side and reasoning"], build: buildMG2a });

// ---------------------------------------------------------------- 6.MG.2.b  Perimeter & area of triangles & parallelograms
function buildMG2b(ctx) {
  const t = "Perimeter & Area of Triangles & Parallelograms";
  const nextName = namer(ctx);

  // L1: Parametric parallelograms (b in 3..25, h in 2..18, valid slant s = h + 1..6), varied units
  const it1 = ctx.gen(6, rng => {
    const b = rng.int(3, 25), h = rng.int(2, 18), sl = h + rng.int(1, 6), u = rng.pick(UNITS_POLY);
    const P = 2 * (b + sl), A = b * h;
    return {
      id: `mg2b1:${b}:${h}:${sl}:${u}`,
      q: `Parallelogram: base ${b} ${u}, slant side ${sl} ${u}, height ${h} ${u}. Perimeter and area?`,
      a: `P = ${P} ${u}; A = ${A} ${SQ_U[u]}`, note: `P = 2(${b}+${sl}) = ${P}; A = ${b}×${h} = ${A}`,
      html: k => `<div class="stack"><div class="svgwrap">${paraSVG({ bLab: `${b} ${u}`, hLab: `${h} ${u}`, sLab: `${sl} ${u}`, w: 168, h: 78 })}</div><div class="row"><span>P =</span>${blank(k, `${P} ${u}`, "xs")}<span>A =</span>${blank(k, `${A} ${SQ_U[u]}`, "s")}</div></div>`
    };
  });
  recItems(ctx, 1, it1);
  const s1 = sheet(ctx, 1, t, "Parallelograms: perimeter and area", "For perimeter, add all 4 outer sides. For area, multiply base × height (do not use the slanted side for area).",
    k => wpCells(numbered(it1.map(it => it.html(k))), ROWS3),
    [`<span>Base 10, side 6, height 5: P = 10+6+10+6 = <b>32 cm</b>; A = 10 × 5 = <b>50 sq cm</b>.</span>`, "P = 32 cm; A = 50 sq cm."], PB);

  // L2: Geometrically exact right, isosceles, & scalene triangles with varied units
  const it2 = ctx.gen(6, (rng, idx) => {
    const wantRt = idx % 2 === 0;
    const pool = EXACT_TRIS.filter(tr => tr[4] === wantRt);
    const [b, h, s1v, s2v, isRt] = rng.pick(pool);
    const u = rng.pick(UNITS_POLY);
    const P = fmtDec(b + s1v + s2v), A = fmtDec((b * h) / 2);
    return {
      id: `mg2b2:${b}:${h}:${s1v}:${s2v}:${u}`,
      q: `Triangle: base ${b} ${u}, height ${h} ${u}, other sides ${s1v} ${u} and ${s2v} ${u}. Perimeter and area?`,
      a: `P = ${P} ${u}; A = ${A} ${SQ_U[u]}`, note: `P = ${b}+${s1v}+${s2v} = ${P}; A = ½×${b}×${h} = ${A}`,
      html: k => `<div class="stack"><div class="svgwrap">${triAreaSVG({ bLab: `${b} ${u}`, hLab: `${h} ${u}`, s1Lab: isRt ? "" : `${s1v} ${u}`, s2Lab: `${s2v} ${u}`, right: isRt, w: 162, h: 78 })}</div><div class="row"><span>P =</span>${blank(k, `${P} ${u}`, "xs")}<span>A =</span>${blank(k, `${A} ${SQ_U[u]}`, "s")}</div></div>`
    };
  });
  recItems(ctx, 2, it2);
  const s2 = sheet(ctx, 2, t, "Triangles: perimeter and area", "Add the three outer sides for perimeter. Multiply ½ × base × height for area.",
    k => wpCells(numbered(it2.map(it => it.html(k))), ROWS3),
    [`<span>Base 8, sides 5 & 5, height 3: P = 8+5+5 = <b>18 in</b>; A = ½×8×3 = <b>12 sq in</b>.</span>`, "P = 18 in; A = 12 sq in."], PB);

  // L3: 16+ parametric real-world & missing-dimension templates
  const wpTpls = [
    rng => {
      const b = rng.int(6, 22), h = rng.int(4, 18), nm = nextName();
      const obj = rng.pick(["triangular sail", "triangular banner", "triangular flag", "triangular roof gable"]);
      const A = fmtDec((b * h) / 2);
      return { id: `mg2b3:ta:${obj}:${b}:${h}`, s: `${nm} sews a ${obj} with base <b>${b} ft</b> and height <b>${h} ft</b>. What is its <b>area</b>?`, u: "sq ft", a: A, st: `½ × ${b} × ${h} = ${A}` };
    },
    rng => {
      const b = rng.int(6, 24), h = rng.int(4, 16), u = rng.pick(["cm", "in", "ft", "m"]);
      const obj = rng.pick(["parallelogram tile", "parallelogram rug patch", "parallelogram skylight", "parallelogram sign"]);
      const A = b * h;
      return { id: `mg2b3:pa:${obj}:${b}:${h}:${u}`, s: `A ${obj} has base <b>${b} ${u}</b> and height <b>${h} ${u}</b>. What is its <b>area</b>?`, u: SQ_U[u], a: String(A), st: `${b} × ${h} = ${A}` };
    },
    rng => {
      const [b, , s1v, s2v] = rng.pick(EXACT_TRIS), u = rng.pick(["in", "cm", "ft"]), nm = nextName();
      const obj = rng.pick(["triangular pennant", "triangular kite", "triangular garden bed", "triangular traffic sign"]);
      const P = fmtDec(b + s1v + s2v);
      return { id: `mg2b3:tp:${obj}:${b}:${s1v}:${s2v}:${u}`, s: `${nm} puts border trim around a ${obj} with sides <b>${b}, ${s1v}, and ${s2v} ${u}</b>. How much trim?`, u, a: P, st: `${b} + ${s1v} + ${s2v} = ${P}` };
    },
    rng => {
      const b = rng.int(8, 28), s = rng.int(5, 20), u = rng.pick(["ft", "m", "yd"]), nm = nextName();
      if (b === s) return null;
      const obj = rng.pick(["parallelogram garden", "parallelogram patio", "parallelogram dog pen", "parallelogram flower bed"]);
      const P = 2 * (b + s);
      return { id: `mg2b3:pp:${obj}:${b}:${s}:${u}`, s: `${nm} builds a fence around a ${obj} with sides <b>${b} ${u}</b> and <b>${s} ${u}</b>. How much fencing?`, u, a: String(P), st: `2 × (${b} + ${s}) = ${P}` };
    },
    rng => {
      const b = rng.int(4, 18), h = rng.int(3, 15), A = b * h, u = rng.pick(UNITS_POLY);
      return { id: `mg2b3:pmh:${b}:${h}:${u}`, s: `A parallelogram has area <b>${A} ${SQ_U[u]}</b> and base <b>${b} ${u}</b>. What is its <b>height</b>?`, u, a: String(h), st: `${A} ÷ ${b} = ${h}` };
    },
    rng => {
      const b = rng.int(4, 18), h = rng.int(3, 15), A = b * h, u = rng.pick(UNITS_POLY);
      return { id: `mg2b3:pmb:${b}:${h}:${u}`, s: `A parallelogram has area <b>${A} ${SQ_U[u]}</b> and height <b>${h} ${u}</b>. What is its <b>base</b>?`, u, a: String(b), st: `${A} ÷ ${h} = ${b}` };
    },
    rng => {
      const b = rng.int(2, 12) * 2, h = rng.int(3, 16), A = (b * h) / 2, u = rng.pick(UNITS_POLY);
      return { id: `mg2b3:tmh:${b}:${h}:${u}`, s: `A triangle has area <b>${A} ${SQ_U[u]}</b> and base <b>${b} ${u}</b>. What is its <b>height</b>?`, u, a: String(h), st: `½ × ${b} × h = ${A} → ${b / 2}h = ${A} → h = ${h}` };
    },
    rng => {
      const b = rng.int(3, 18), h = rng.int(2, 10) * 2, A = (b * h) / 2, u = rng.pick(UNITS_POLY);
      return { id: `mg2b3:tmb:${b}:${h}:${u}`, s: `A triangle has area <b>${A} ${SQ_U[u]}</b> and height <b>${h} ${u}</b>. What is its <b>base</b>?`, u, a: String(b), st: `½ × b × ${h} = ${A} → ${h / 2}b = ${A} → b = ${b}` };
    },
    rng => {
      const b = rng.int(3, 16) + 0.5, h = rng.int(2, 8) * 2, u = rng.pick(["ft", "m", "in"]);
      const A = fmtDec((b * h) / 2), obj = rng.pick(["triangular banner", "triangular sail", "triangular quilt patch"]);
      return { id: `mg2b3:tdec:${obj}:${b}:${h}:${u}`, s: `A ${obj} has base <b>${b} ${u}</b> and height <b>${h} ${u}</b>. What is its <b>area</b>?`, u: SQ_U[u], a: A, st: `½ × ${b} × ${h} = ${A}` };
    },
    rng => {
      const b = rng.int(8, 14), h = rng.int(14, 24), nm = nextName();
      const A = b * h;
      return { id: `mg2b3:park:${b}:${h}`, s: `An angled parking space is a parallelogram with base <b>${b} ft</b> and height <b>${h} ft</b>. What is its <b>area</b>?`, u: "sq ft", a: String(A), st: `${b} × ${h} = ${A}` };
    },
    rng => {
      const b = rng.int(4, 15) + 0.5, h = rng.int(2, 10) * 2, u = rng.pick(["cm", "in", "ft"]);
      const A = fmtDec(b * h);
      return { id: `mg2b3:pdec:${b}:${h}:${u}`, s: `A parallelogram stained-glass panel has base <b>${b} ${u}</b> and height <b>${h} ${u}</b>. Find its <b>area</b>.`, u: SQ_U[u], a: A, st: `${b} × ${h} = ${A}` };
    },
    rng => {
      const b = rng.int(5, 18), h = rng.int(4, 14), sl = h + rng.int(1, 5), u = rng.pick(["cm", "in", "ft"]);
      const A = b * h;
      return { id: `mg2b3:psl:${b}:${h}:${sl}:${u}`, s: `A parallelogram wall tile has base <b>${b} ${u}</b>, slanted side <b>${sl} ${u}</b>, and height <b>${h} ${u}</b>. Find its <b>area</b>.`, u: SQ_U[u], a: String(A), st: `Use height ${h}: ${b} × ${h} = ${A}` };
    }
  ];
  const ord3 = ctx.rng.shuffle(range(0, wpTpls.length - 1));
  const it3 = ctx.gen(6, (rng, idx) => {
    const w = wpTpls[ord3[idx % ord3.length]](rng);
    if (!w) return null;
    return { id: w.id, q: htmlText(w.s), a: `${w.a} ${w.u}`, note: w.st, html: k => wpBody(k, { text: w.s, unit: w.u, ans: w.a, steps: w.st }) };
  });
  recItems(ctx, 3, it3, true);
  const s3 = sheet(ctx, 3, t, "Word problems and missing dimensions", "Solve each problem in context. Write the correct unit (linear for perimeter/height, square units for area).",
    k => wpCells(lettered(it3.map(it => it.html(k))), ROWS3),
    [`<span>Triangle with A = 24 and b = 8: ½ × 8 × h = 24 → 4h = 24 → <b>h = 6</b>.</span>`, "A=24, b=8 → h=6."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "6.MG.2.b", strand: "MG", title: "Perimeter & Area of Triangles & Parallelograms", levels: ["Parallelograms: perimeter and area", "Triangles: perimeter and area", "Word problems and missing dimensions"], build: buildMG2b });

// ---------------------------------------------------------------- 6.MG.2  Parent Review
function buildMG2(ctx) {
  const nextName = namer(ctx);
  const mk = (lvl) => ctx.gen(6, (rng, idx) => {
    const u = rng.pick(UNITS_POLY);
    if (idx === 0) {
      const pb = rng.int(4, 24), ph = rng.int(2, 16), ps = ph + rng.int(1, 6);
      return {
        id: `mg2r${lvl}:0:${pb}:${ph}:${ps}:${u}`,
        q: `Parallelogram: base ${pb} ${u}, height ${ph} ${u}, slant ${ps} ${u}. Area?`,
        a: `${pb * ph} ${SQ_U[u]}`, note: `${pb} × ${ph}`,
        html: k => `<div class="stack"><div class="svgwrap">${paraSVG({ bLab: `${pb} ${u}`, hLab: `${ph} ${u}`, sLab: `${ps} ${u}`, w: 155, h: 74 })}</div><div class="row"><span>Area =</span>${blank(k, `${pb * ph} ${SQ_U[u]}`, "s")}</div></div>`
      };
    }
    if (idx === 1) {
      const pb = rng.int(5, 25), ps = rng.int(3, 18);
      if (pb === ps) return null;
      return {
        id: `mg2r${lvl}:1:${pb}:${ps}:${u}`,
        q: `Parallelogram has adjacent sides ${pb} ${u} and ${ps} ${u}. Perimeter?`,
        a: `${2 * (pb + ps)} ${u}`, note: `2(${pb} + ${ps})`,
        html: k => cellbox(k, `A parallelogram has sides <b>${pb} ${u}</b> and <b>${ps} ${u}</b>. Find its <b>perimeter</b>.`, "", `<div class="row"><span>P =</span>${blank(k, `${2 * (pb + ps)} ${u}`, "s")}</div>`)
      };
    }
    if (idx === 2) {
      const tb = rng.int(4, 24), th = rng.int(3, 16), rt = rng.next() < 0.5;
      const A = fmtDec((tb * th) / 2);
      return {
        id: `mg2r${lvl}:2:${tb}:${th}:${rt ? 1 : 0}:${u}`,
        q: `Triangle: base ${tb} ${u}, height ${th} ${u}. Area?`,
        a: `${A} ${SQ_U[u]}`, note: `½ × ${tb} × ${th}`,
        html: k => `<div class="stack"><div class="svgwrap">${triAreaSVG({ bLab: `${tb} ${u}`, hLab: `${th} ${u}`, right: rt, w: 150, h: 74 })}</div><div class="row"><span>Area =</span>${blank(k, `${A} ${SQ_U[u]}`, "s")}</div></div>`
      };
    }
    if (idx === 3) {
      const [b, , s1v, s2v] = rng.pick(EXACT_TRIS);
      const P = fmtDec(b + s1v + s2v);
      return {
        id: `mg2r${lvl}:3:${b}:${s1v}:${s2v}:${u}`,
        q: `Triangle with sides ${b} ${u}, ${s1v} ${u}, and ${s2v} ${u}. Perimeter?`,
        a: `${P} ${u}`, note: `${b} + ${s1v} + ${s2v}`,
        html: k => cellbox(k, `A triangle has sides <b>${b} ${u}, ${s1v} ${u}, and ${s2v} ${u}</b>. Find its <b>perimeter</b>.`, "", `<div class="row"><span>P =</span>${blank(k, `${P} ${u}`, "s")}</div>`)
      };
    }
    if (idx === 4) {
      const isTri = rng.next() < 0.5;
      if (isTri) {
        const b = rng.int(2, 12) * 2, h = rng.int(3, 15), A = (b * h) / 2;
        return {
          id: `mg2r${lvl}:4t:${b}:${h}:${u}`,
          q: `A triangle has area ${A} ${SQ_U[u]} and base ${b} ${u}. Height?`,
          a: `${h} ${u}`, note: `½×${b}×h=${A}`,
          html: k => wpBody(k, { text: `A triangle has area <b>${A} ${SQ_U[u]}</b> and base <b>${b} ${u}</b>. <b>What is its height?</b>`, unit: u, ans: String(h) })
        };
      }
      const b = rng.int(4, 18), h = rng.int(3, 15), A = b * h;
      return {
        id: `mg2r${lvl}:4p:${b}:${h}:${u}`,
        q: `A parallelogram has area ${A} ${SQ_U[u]} and base ${b} ${u}. Height?`,
        a: `${h} ${u}`, note: `${A} ÷ ${b}`,
        html: k => wpBody(k, { text: `A parallelogram has area <b>${A} ${SQ_U[u]}</b> and base <b>${b} ${u}</b>. <b>What is its height?</b>`, unit: u, ans: String(h) })
      };
    }
    const nm = nextName(), b = rng.int(5, 22), h = rng.int(4, 16);
    const obj = rng.pick(["triangular flag", "triangular banner", "triangular sail", "triangular kite panel"]);
    const A = fmtDec((b * h) / 2);
    return {
      id: `mg2r${lvl}:5:${obj}:${b}:${h}:${u}`,
      q: `${nm}'s ${obj} has base ${b} ${u} and height ${h} ${u}. Area?`,
      a: `${A} ${SQ_U[u]}`, note: `½ × ${b} × ${h} = ${A}`,
      html: k => wpBody(k, { text: `${nm}'s ${obj} has base <b>${b} ${u}</b> and height <b>${h} ${u}</b>. <b>What is its area?</b>`, unit: SQ_U[u], ans: A, steps: `½ × ${b} × ${h} = ${A}` })
    };
  });
  return buildReview(ctx, "Area and Perimeter Review", ["Mixed review", "Mixed review", "Mixed review"],
    ["Mixed review of SOL 6.MG.2 (triangles and parallelograms).", "Mixed review of SOL 6.MG.2. Show your work.", "Mixed review of SOL 6.MG.2. Solve and justify."],
    [[`<span>Parallelogram: A = bh. Triangle: A = ½bh. Perimeter = sum of outer sides.</span>`, "P=sum of sides; A=bh or 1/2 bh."],
     [`<span>Height is always perpendicular (90°) to the base.</span>`, "Height ⊥ base."],
     [`<span>Use square units for area and linear units for perimeter.</span>`, "Square units for area."]],
    () => mk(1), () => mk(2), () => mk(3));
}
register({ code: "6.MG.2", strand: "MG", title: "Area and Perimeter Review", levels: ["Mixed review", "Mixed review", "Mixed review"], parent: ["6.MG.2.a", "6.MG.2.b"], build: buildMG2 });

// ---------------------------------------------------------------- 6.MG.3.a  Coordinate plane parts (axes, origin, quadrants)
function quadOf(x, y) {
  if (x === 0 && y === 0) return "Origin";
  if (y === 0) return "x-axis";
  if (x === 0) return "y-axis";
  if (x > 0 && y > 0) return "Quadrant I";
  if (x < 0 && y > 0) return "Quadrant II";
  if (x < 0 && y < 0) return "Quadrant III";
  return "Quadrant IV";
}
function nonZero(rng, lo, hi) {
  let v = 0;
  while (v === 0) v = rng.int(lo, hi);
  return v;
}
function buildMG3a(ctx) {
  const t = "Parts of the Coordinate Plane";

  // L1: Interactive quadrant plane (PRESERVE interactive: !k, mode: "quads") + 8 varied/parametric questions
  const qs1 = ctx.gen(8, (rng, idx) => {
    if (idx === 0) {
      const x = nonZero(rng, -25, 25);
      return { id: `mg3a1:0:${x}`, q: `The point ${ptStr(x, 0)} lies on which horizontal number line?`, a: "x-axis" };
    }
    if (idx === 1) {
      const y = nonZero(rng, -25, 25);
      return { id: `mg3a1:1:${y}`, q: `The point ${ptStr(0, y)} lies on which vertical number line?`, a: "y-axis" };
    }
    if (idx === 2) {
      const d = rng.int(2, 25), ax = rng.pick([ptStr(d, 0), ptStr(-d, 0), ptStr(0, d), ptStr(0, -d)]);
      return { id: `mg3a1:2:${ax}`, q: `The axes cross at (0, 0), ${d} units from ${ax}. What is (0, 0) called?`, a: "origin" };
    }
    if (idx >= 3 && idx <= 6) {
      const qTarget = idx - 2; // 1, 2, 3, 4
      const sx = (qTarget === 1 || qTarget === 4) ? 1 : -1;
      const sy = (qTarget === 1 || qTarget === 2) ? 1 : -1;
      const x = sx * rng.int(1, 20), y = sy * rng.int(1, 20);
      const posNames = { 1: "upper right", 2: "upper left", 3: "lower left", 4: "lower right" };
      const qAns = quadOf(x, y);
      const usePos = rng.next() < 0.35;
      return {
        id: `mg3a1:q${qTarget}:${x}:${y}:${usePos ? 1 : 0}`,
        q: usePos ? `Which quadrant is in the ${posNames[qTarget]} (example: ${ptStr(x, y)})?`
                  : `Which quadrant contains the point ${ptStr(x, y)}?`,
        a: qAns
      };
    }
    const dx = rng.int(1, 20), dy = rng.int(1, 20);
    const lr = rng.pick(["right", "left"]), ud = rng.pick(["up", "down"]);
    const x = lr === "right" ? dx : -dx, y = ud === "up" ? dy : -dy;
    return {
      id: `mg3a1:7:${x}:${y}`,
      q: `Move ${dx} units ${lr} and ${dy} units ${ud} from (0, 0). Which quadrant?`,
      a: quadOf(x, y)
    };
  });
  recItems(ctx, 1, qs1);
  const s1 = sheet(ctx, 1, t, "Axes, origin, and quadrants", "Click each quadrant on the plane to label I, II, III, IV, then answer each question below.",
    k => `<div class="svgcenter" style="margin-bottom:2pt">${coordPlane({ min: -4, max: 4, showQuads: k, interactive: !k, mode: "quads", points: [{ x: 0, y: 0, lab: "(0,0)", dx: 4, dy: -4 }], size: 170 })}</div>` +
      (k ? "" : `<div class="fi-hint" style="margin-bottom:2pt">Click each quadrant to cycle I, II, III, IV</div>`) +
      `<div class="qrows">${qs1.map((x, i) => `<div class="mrow"><span class="qn">${i + 1})</span><span class="mt">${x.q}</span>${blank(k, x.a, "m")}</div>`).join("")}</div>`,
    [`<span>Start at upper right for <b>Quadrant I</b> and go <b>counterclockwise</b> (II, III, IV). The center (0, 0) is the <b>origin</b>.</span>`, "I, II, III, IV counterclockwise; (0,0) is origin."]);

  // L2: Parametric sign-pattern table (4 shuffled quadrant points in -20..20) + 4 axis/sign questions
  const qSigns = ctx.rng.shuffle([
    { qName: "Quadrant I", sx: 1, sy: 1, xs: "+", ys: "+", pat: "(+, +)" },
    { qName: "Quadrant II", sx: -1, sy: 1, xs: "−", ys: "+", pat: "(−, +)" },
    { qName: "Quadrant III", sx: -1, sy: -1, xs: "−", ys: "−", pat: "(−, −)" },
    { qName: "Quadrant IV", sx: 1, sy: -1, xs: "+", ys: "−", pat: "(+, −)" }
  ]);
  const rows2 = ctx.gen(4, (rng, idx) => {
    const d = qSigns[idx];
    const x = d.sx * rng.int(1, 20), y = d.sy * rng.int(1, 20);
    return {
      ...d,
      id: `mg3a2:tbl:${x}:${y}`,
      q: `Point ${ptStr(x, y)}: x-sign, y-sign, sign pattern, and quadrant`,
      a: `${d.pat}, ${d.qName}`, note: `${d.xs}, ${d.ys}`,
      x, y
    };
  });
  const extras2 = ctx.gen(4, (rng, idx) => {
    if (idx === 0) {
      const x = nonZero(rng, -25, 25);
      return { id: `mg3a2:e0:${x}`, q: `Point ${ptStr(x, 0)} is on the x-axis. What is its y-coordinate?`, a: "0", note: "(x, 0)", sz: "xs" };
    }
    if (idx === 1) {
      const y = nonZero(rng, -25, 25);
      return { id: `mg3a2:e1:${y}`, q: `Point ${ptStr(0, y)} is on the y-axis. What is its x-coordinate?`, a: "0", note: "(0, y)", sz: "xs" };
    }
    if (idx === 2) {
      const d = rng.pick(qSigns);
      const x = d.sx * rng.int(2, 20), y = d.sy * rng.int(2, 20);
      return { id: `mg3a2:e2:${x}:${y}`, q: `Point ${ptStr(x, y)} follows sign pattern ${d.pat}. Which quadrant is it in?`, a: d.qName, note: d.pat, sz: "m" };
    }
    const onX = rng.next() < 0.5;
    const v = nonZero(rng, -25, 25);
    const pt = onX ? ptStr(v, 0) : ptStr(0, v);
    return { id: `mg3a2:e3:${pt}`, q: `Does ${pt} lie on the x-axis or the y-axis?`, a: onX ? "x-axis" : "y-axis", note: "", sz: "s" };
  });
  recItems(ctx, 2, [...rows2, ...extras2]);
  const s2 = sheet(ctx, 2, t, "Sign patterns of quadrants and axes", "Complete the sign table for each point and answer the questions about points on the axes.",
    k => `<table class="tbl" style="width:100%;margin:4pt 0 10pt"><tr><th>Point (x, y)</th><th>x-sign</th><th>y-sign</th><th>Sign Pattern</th><th>Quadrant</th></tr>` +
      rows2.map(r => `<tr><td><b>${ptStr(r.x, r.y)}</b></td><td>${blank(k, r.xs, "xs")}</td><td>${blank(k, r.ys, "xs")}</td><td>${blank(k, r.pat, "s")}</td><td>${blank(k, r.qName, "m")}</td></tr>`).join("") +
      `</table>` +
      `<div class="qrows">${extras2.map((x, i) => `<div class="mrow"><span class="qn">${i + 5})</span><span class="mt">${x.q}</span>${blank(k, x.a, x.sz)}</div>`).join("")}</div>`,
    [`<span>Quadrant I is <b>(+, +)</b>; Quadrant II is <b>(−, +)</b>; Quadrant III is <b>(−, −)</b>; Quadrant IV is <b>(+, −)</b>.</span>`, "I(+,+), II(−,+), III(−,−), IV(+,−)."]);

  // L3: Parametric reasoning about axes, quadrants, and directions in -15..15
  const it3 = ctx.gen(6, (rng, idx) => {
    if (idx === 0) {
      const dx = rng.int(1, 15), dy = rng.int(1, 15);
      const lr = rng.pick(["left", "right"]), ud = rng.pick(["up", "down"]);
      const x = lr === "right" ? dx : -dx, y = ud === "up" ? dy : -dy;
      return {
        id: `mg3a3:0:${x}:${y}`,
        q: `A point is ${dx} units ${lr} of the y-axis and ${dy} units ${ud} from the x-axis. Write its ordered pair and quadrant.`,
        a: `${ptStr(x, y)}, ${quadOf(x, y)}`, note: "",
        html: k => cellbox(k, `A point is <b>${dx} units ${lr}</b> of the y-axis and <b>${dy} units ${ud}</b> from the x-axis. Write its coordinates and quadrant.`, "", `<div class="row">${blank(k, ptStr(x, y), "s")}${blank(k, quadOf(x, y), "m")}</div>`)
      };
    }
    if (idx === 1) {
      const onY = rng.next() < 0.5, v = nonZero(rng, -15, 15);
      const pt = onY ? ptStr(0, v) : ptStr(v, 0);
      const ax = onY ? "y-axis" : "x-axis";
      return {
        id: `mg3a3:1:${pt}`,
        q: `Does the point ${pt} lie in a quadrant? Explain.`,
        a: `No (it lies on the ${ax})`, note: "Points on an axis are not in any quadrant.",
        html: k => cellbox(k, `Does the point <b>${pt}</b> lie in a quadrant? Explain.`, `<div class="row">${words(k, ["Yes", "No"], 1)}</div>`, wline(k), `No—it lies on the ${ax} (axes separate quadrants).`)
      };
    }
    if (idx === 2) {
      const cases = [
        { txt: "y-coordinate negative", a: "Quadrants III and IV", x: rng.int(1, 12), y: -rng.int(1, 12) },
        { txt: "y-coordinate positive", a: "Quadrants I and II", x: -rng.int(1, 12), y: rng.int(1, 12) },
        { txt: "x-coordinate negative", a: "Quadrants II and III", x: -rng.int(1, 12), y: -rng.int(1, 12) },
        { txt: "x-coordinate positive", a: "Quadrants I and IV", x: rng.int(1, 12), y: rng.int(1, 12) }
      ];
      const c = rng.pick(cases);
      return {
        id: `mg3a3:2:${c.txt}:${c.x}:${c.y}`,
        q: `In which two quadrants is the ${c.txt} (for example, ${ptStr(c.x, c.y)})?`,
        a: c.a, note: "",
        html: k => cellbox(k, `In which <b>two quadrants</b> is the <b>${c.txt}</b> (such as ${ptStr(c.x, c.y)})?`, "", `<div class="row">${blank(k, c.a, "m")}</div>`)
      };
    }
    if (idx === 3) {
      const dx = rng.int(1, 15), dy = rng.int(1, 15);
      const lr = rng.pick(["right", "left"]), ud = rng.pick(["down", "up"]);
      const x = lr === "right" ? dx : -dx, y = ud === "up" ? dy : -dy;
      return {
        id: `mg3a3:3:${x}:${y}`,
        q: `Start at the origin. Move ${dx} units ${lr} and ${dy} units ${ud}. Name the point and quadrant.`,
        a: `${ptStr(x, y)}, ${quadOf(x, y)}`, note: "",
        html: k => cellbox(k, `Start at the origin. Move <b>${dx} units ${lr}</b> and <b>${dy} units ${ud}</b>. Name the point and quadrant.`, "", `<div class="row">${blank(k, ptStr(x, y), "s")}${blank(k, quadOf(x, y), "m")}</div>`)
      };
    }
    if (idx === 4) {
      const x = nonZero(rng, -15, 15), y = nonZero(rng, -15, 15);
      const flipX = rng.next() < 0.5;
      const nx = flipX ? -x : x, ny = flipX ? y : -y;
      return {
        id: `mg3a3:4:${x}:${y}:${flipX ? "x" : "y"}`,
        q: `Point ${ptStr(x, y)} has its ${flipX ? "x" : "y"}-coordinate changed to its opposite. New point and quadrant?`,
        a: `${ptStr(nx, ny)}, ${quadOf(nx, ny)}`, note: "",
        html: k => cellbox(k, `Change the <b>${flipX ? "x" : "y"}-coordinate</b> of <b>${ptStr(x, y)}</b> to its opposite. Name the new point and quadrant.`, "", `<div class="row">${blank(k, ptStr(nx, ny), "s")}${blank(k, quadOf(nx, ny), "m")}</div>`)
      };
    }
    const x = nonZero(rng, -15, 15), y = nonZero(rng, -15, 15);
    const tfPool = [
      { q: `The point ${ptStr(x, 0)} lies on the x-axis.`, ok: true, n: "y = 0 means on the x-axis." },
      { q: `The point ${ptStr(0, y)} lies on the x-axis.`, ok: false, n: "x = 0 means on the y-axis." },
      { q: `The point ${ptStr(x, y)} lies in ${quadOf(x, y)}.`, ok: true, n: `Matches ${quadOf(x, y)}.` },
      { q: `The point ${ptStr(x, y)} lies in ${quadOf(-x, y)}.`, ok: false, n: `It actually lies in ${quadOf(x, y)}.` },
      { q: `The origin (0, 0) lies on both the x-axis and the y-axis.`, ok: true, n: "Both axes cross at (0, 0)." }
    ];
    const tf = rng.pick(tfPool);
    return {
      id: `mg3a3:5:${tf.q}`,
      q: `True or False: ${tf.q}`, a: tf.ok ? "True" : "False", note: tf.n,
      html: k => cellbox(k, `<b>True or False:</b> ${tf.q}`, `<div class="row">${words(k, ["True", "False"], tf.ok ? 0 : 1)}</div>`, "", tf.n)
    };
  });
  recItems(ctx, 3, it3, true);
  const s3 = sheet(ctx, 3, t, "Coordinate plane reasoning", "Answer each question about quadrants, axes, and directions from the origin.",
    k => wpCells(lettered(it3.map(it => it.html(k))), ROWS3),
    [`<span>Points with a 0 coordinate like (4, 0) or (0, −3) lie on an <b>axis</b>, not inside a quadrant.</span>`, "0 coordinate → on an axis."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "6.MG.3.a", strand: "MG", title: "Parts of the Coordinate Plane", levels: ["Axes, origin, and quadrants", "Sign patterns of quadrants and axes", "Coordinate plane reasoning"], build: buildMG3a });

// ---------------------------------------------------------------- 6.MG.3.b  Identify quadrant or axis of an ordered pair
function buildMG3b(ctx) {
  const t = "Identify Quadrant or Axis";

  // L1: 10 non-axis points in -20..20 covering all 4 quadrants
  const qCycle1 = ctx.rng.shuffle([1, 2, 3, 4, 1, 2, 3, 4, ctx.rng.int(1, 2), ctx.rng.int(3, 4)]);
  const it1 = ctx.gen(10, (rng, idx) => {
    const qt = qCycle1[idx];
    const sx = (qt === 1 || qt === 4) ? 1 : -1;
    const sy = (qt === 1 || qt === 2) ? 1 : -1;
    const x = sx * rng.int(1, 20), y = sy * rng.int(1, 20);
    return {
      id: `mg3b1:${x},${y}`,
      q: `Which quadrant contains ${ptStr(x, y)}?`,
      a: quadOf(x, y), note: `(${x > 0 ? "+" : "−"}, ${y > 0 ? "+" : "−"})`, x, y
    };
  });
  recItems(ctx, 1, it1);
  const s1 = sheet(ctx, 1, t, "Quadrants I–IV", "Name the quadrant (I, II, III, or IV) in which each point lies.",
    k => g2(it1.map((it, i) => eqrow(i + 1, `<span class="eqbig">${ptStr(it.x, it.y)} →</span>${blank(k, it.a, "m")}`, k, it.note))),
    [`<span>(−4, 5) has (−, +) → <b>Quadrant II</b>. &nbsp; (3, −2) has (+, −) → <b>Quadrant IV</b>.</span>`, "(−,+)→II; (+,−)→IV."]);

  // L2: 10 points in -40..40 (6 quadrant points + 4 axis points)
  const slots2 = ctx.rng.shuffle(["q1", "q2", "q3", "q4", "q1", "q3", "ax", "ax", "ay", "ay"]);
  const it2 = ctx.gen(10, (rng, idx) => {
    const sl = slots2[idx];
    let x, y;
    if (sl === "ax") { x = nonZero(rng, -40, 40); y = 0; }
    else if (sl === "ay") { x = 0; y = nonZero(rng, -40, 40); }
    else {
      const qt = parseInt(sl[1], 10);
      x = ((qt === 1 || qt === 4) ? 1 : -1) * rng.int(1, 30);
      y = ((qt === 1 || qt === 2) ? 1 : -1) * rng.int(1, 30);
    }
    return {
      id: `mg3b2:${x},${y}`,
      q: `Where does ${ptStr(x, y)} lie (quadrant, axis, or origin)?`,
      a: quadOf(x, y), note: "", x, y
    };
  });
  recItems(ctx, 2, it2);
  const s2 = sheet(ctx, 2, t, "Quadrants and axes", "Identify whether each ordered pair lies in Quadrant I, II, III, IV, on the x-axis, on the y-axis, or at the origin.",
    k => g2(it2.map((it, i) => eqrow(i + 1, `<span class="eqbig">${ptStr(it.x, it.y)} →</span>${blank(k, it.a, "m")}`, k, ""))),
    [`<span>(0, 7) → <b>y-axis</b> (x = 0). &nbsp; (−6, 0) → <b>x-axis</b> (y = 0).</span>`, "(0,7) on y-axis; (−6,0) on x-axis."]);

  // L3: Parametric reasoning about locations in -20..20
  const it3 = ctx.gen(6, (rng, idx) => {
    if (idx === 0) {
      const qt = rng.int(1, 4);
      const sx = (qt === 1 || qt === 4) ? 1 : -1, sy = (qt === 1 || qt === 2) ? 1 : -1;
      const x = sx * rng.int(2, 18), y = sy * rng.int(2, 18);
      const qn = quadOf(x, y);
      return {
        id: `mg3b3:0:${qt}:${x}`,
        q: `Write any ordered pair in ${qn} whose x-coordinate is ${fmtInt(x)}.`,
        a: `Example: ${ptStr(x, y)}`, note: `y must be ${sy > 0 ? "positive" : "negative"}`,
        html: k => cellbox(k, `Write any ordered pair in <b>${qn}</b> with x-coordinate <b>${fmtInt(x)}</b>.`, "", `<div class="row">${blank(k, `Example: ${ptStr(x, y)}`, "l")}</div>`, `Any y ${sy > 0 ? "> 0" : "< 0"} works.`)
      };
    }
    if (idx === 1) {
      const onX = rng.next() < 0.5, d = rng.int(2, 20), dir = onX ? rng.pick(["left", "right"]) : rng.pick(["above", "below"]);
      const val = (dir === "right" || dir === "above") ? d : -d;
      const ans = onX ? ptStr(val, 0) : ptStr(0, val);
      return {
        id: `mg3b3:1:${ans}`,
        q: `Write the ordered pair on the ${onX ? "x-axis" : "y-axis"} that is ${d} units ${dir} of the origin.`,
        a: ans, note: onX ? "y = 0 on the x-axis" : "x = 0 on the y-axis",
        html: k => cellbox(k, `Name the point on the <b>${onX ? "x-axis" : "y-axis"}</b> that is <b>${d} units ${dir}</b> of the origin.`, "", `<div class="row">${blank(k, ans, "s")}</div>`)
      };
    }
    if (idx === 2) {
      const x = nonZero(rng, -18, 18), y = nonZero(rng, -18, 18);
      return {
        id: `mg3b3:2:${x}:${y}`,
        q: `If you change the sign of the x-coordinate of ${ptStr(x, y)} to ${ptStr(-x, y)}, which quadrant does it move to?`,
        a: quadOf(-x, y), note: `Reflects across y-axis from ${quadOf(x, y)} to ${quadOf(-x, y)}`,
        html: k => cellbox(k, `If you change the x-sign of <b>${ptStr(x, y)}</b> to <b>${ptStr(-x, y)}</b>, which quadrant is it in now?`, "", `<div class="row">${blank(k, quadOf(-x, y), "m")}</div>`, "Flipping x reflects across the y-axis.")
      };
    }
    if (idx === 3) {
      const x = nonZero(rng, -18, 18), y = nonZero(rng, -18, 18);
      return {
        id: `mg3b3:3:${x}:${y}`,
        q: `If you change the sign of the y-coordinate of ${ptStr(x, y)} to ${ptStr(x, -y)}, which quadrant does it move to?`,
        a: quadOf(x, -y), note: `Reflects across x-axis from ${quadOf(x, y)} to ${quadOf(x, -y)}`,
        html: k => cellbox(k, `If you change the y-sign of <b>${ptStr(x, y)}</b> to <b>${ptStr(x, -y)}</b>, which quadrant is it in now?`, "", `<div class="row">${blank(k, quadOf(x, -y), "m")}</div>`, "Flipping y reflects across the x-axis.")
      };
    }
    if (idx === 4) {
      const askY = rng.next() < 0.5;
      const target = askY ? [0, nonZero(rng, -18, 18)] : [nonZero(rng, -18, 18), 0];
      const otherAx = askY ? [nonZero(rng, -18, 18), 0] : [0, nonZero(rng, -18, 18)];
      const qA = [nonZero(rng, -15, 15), nonZero(rng, -15, 15)];
      const qB = [-qA[0], nonZero(rng, -15, 15)];
      const list = rng.shuffle([target, otherAx, qA, qB]);
      const ci = list.indexOf(target);
      const axName = askY ? "y-axis" : "x-axis";
      return {
        id: `mg3b3:4:${axName}:${target[0]},${target[1]}:${qA[0]},${qA[1]}`,
        q: `Which point lies on the ${axName}: ${list.map(p => ptStr(p[0], p[1])).join(", ")}?`,
        a: ptStr(target[0], target[1]), note: askY ? "x-coordinate is 0" : "y-coordinate is 0",
        html: k => cellbox(k, `Which point lies on the <b>${axName}</b>?`, `<div class="row">${words(k, list.map(p => ptStr(p[0], p[1])), ci)}</div>`)
      };
    }
    const qt = rng.int(1, 4);
    const sx = (qt === 1 || qt === 4) ? 1 : -1, sy = (qt === 1 || qt === 2) ? 1 : -1;
    const x = sx * rng.int(2, 15), y = sy * rng.int(2, 15);
    const flipBoth = rng.next() < 0.5;
    const ans = flipBoth ? quadOf(-x, -y) : (sx > 0 ? "positive" : "negative") + ", " + (sy > 0 ? "positive" : "negative");
    if (flipBoth) {
      return {
        id: `mg3b3:5b:${x}:${y}`,
        q: `Point (a, b) is in ${quadOf(x, y)} (like ${ptStr(x, y)}). Which quadrant contains (−a, −b)?`,
        a: quadOf(-x, -y), note: `Both signs flip: ${ptStr(-x, -y)}`,
        html: k => cellbox(k, `Point (a, b) lies in <b>${quadOf(x, y)}</b> (like ${ptStr(x, y)}). Which quadrant contains <b>(−a, −b)</b>?`, "", `<div class="row">${blank(k, quadOf(-x, -y), "m")}</div>`)
      };
    }
    return {
      id: `mg3b3:5s:${qt}:${x}`,
      q: `Point (a, b) lies in ${quadOf(x, y)}. Are a and b positive or negative?`,
      a: `a is ${sx > 0 ? "positive" : "negative"}, b is ${sy > 0 ? "positive" : "negative"}`, note: `(${sx > 0 ? "+" : "−"}, ${sy > 0 ? "+" : "−"})`,
      html: k => cellbox(k, `Point (a, b) is in <b>${quadOf(x, y)}</b>. Write the signs of <b>a</b> and <b>b</b>.`, "", `<div class="row">${blank(k, ans, "l")}</div>`)
    };
  });
  recItems(ctx, 3, it3, true);
  const s3 = sheet(ctx, 3, t, "Reasoning about locations", "Use coordinate signs to describe or create points without needing a grid.",
    k => wpCells(lettered(it3.map(it => it.html(k))), ROWS3),
    [`<span>Changing the x-sign flips left/right (across y-axis); changing the y-sign flips up/down (across x-axis).</span>`, "x-sign flips horizontally; y-sign vertically."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "6.MG.3.b", strand: "MG", title: "Identify Quadrant or Axis", levels: ["Quadrants I–IV", "Quadrants and axes", "Reasoning about locations"], build: buildMG3b });

// ---------------------------------------------------------------- 6.MG.3.c  Graph integer ordered pairs
function buildMG3c(ctx) {
  const t = "Graph Ordered Pairs";
  const nextName = namer(ctx);

  const pickLetters = (rng, n) => rng.shuffle(PT_ALPHABET).slice(0, n).sort();
  const makeQuadSet = (rng, tag) => {
    const letters = pickLetters(rng, 4);
    const quads = rng.shuffle([[1, 1], [-1, 1], [-1, -1], [1, -1]]);
    const out = quads.map(([sx, sy], i) => ({ x: sx * rng.int(1, 5), y: sy * rng.int(1, 5), lab: letters[i] }));
    if (out.some(p => ctx.last.has(`${tag}p:${p.lab}:${p.x},${p.y}`) || ctx.used.has(`${tag}p:${p.lab}:${p.x},${p.y}`))) return null;
    return { id: `${tag}:${letters.join("")}:${out.map(p => `${p.x},${p.y}`).join(";")}`, pts: out };
  };
  const [set1a, set1b] = ctx.gen(2, (rng, idx) => makeQuadSet(rng, `mg3c1${idx}`));
  const g1a = set1a.pts, g1b = set1b.pts;
  [...g1a, ...g1b].forEach(p => ctx.used.add(`mg3c10p:${p.lab}:${p.x},${p.y}`));
  const it1 = [...g1a, ...g1b].map(p => ({ q: `Plot ${p.lab}${ptStr(p.x, p.y)}`, a: `${p.lab}${ptStr(p.x, p.y)} in ${quadOf(p.x, p.y)}`, note: "" }));
  recItems(ctx, 1, it1);
  const s1 = sheet(ctx, 1, t, "Plot points in four quadrants", "Click the grid to plot and label each point on the coordinate plane. Remember: move right/left (x) first, then up/down (y).",
    k => g2([
      `<div class="stack"><div class="small">Plot: ${g1a.map(p => `<b>${p.lab}${ptStr(p.x, p.y)}</b>`).join(", ")}</div><div class="svgcenter">${coordPlane({ min: -5, max: 5, keyPoints: k ? g1a : [], interactive: !k, mode: "points", targetPts: g1a.map(p => [p.x, p.y]), labels: g1a.map(p => p.lab), size: 220 })}</div></div>`,
      `<div class="stack"><div class="small">Plot: ${g1b.map(p => `<b>${p.lab}${ptStr(p.x, p.y)}</b>`).join(", ")}</div><div class="svgcenter">${coordPlane({ min: -5, max: 5, keyPoints: k ? g1b : [], interactive: !k, mode: "points", targetPts: g1b.map(p => [p.x, p.y]), labels: g1b.map(p => p.lab), size: 220 })}</div></div>`
    ]),
    [`<span>To plot <b>(−3, 2)</b>: start at (0,0), go <b>3 left</b>, then <b>2 up</b>.</span>`, "x = left/right, y = up/down."]);

  const makeAxisSet = (rng, tag) => {
    const letters = pickLetters(rng, 5);
    const out = [
      { x: 0, y: nonZero(rng, -5, 5), lab: letters[0] },
      { x: nonZero(rng, -5, 5), y: 0, lab: letters[1] }
    ];
    const qs = rng.shuffle([[1, 1], [-1, 1], [-1, -1], [1, -1]]).slice(0, 3);
    qs.forEach(([sx, sy], i) => out.push({ x: sx * rng.int(1, 5), y: sy * rng.int(1, 5), lab: letters[i + 2] }));
    if (out.some(p => ctx.last.has(`mg3c2p:${p.lab}:${p.x},${p.y}`) || ctx.used.has(`mg3c2p:${p.lab}:${p.x},${p.y}`))) return null;
    return { id: `${tag}:${letters.join("")}:${out.map(p => `${p.x},${p.y}`).join(";")}`, pts: out };
  };
  const [set2a, set2b] = ctx.gen(2, (rng, idx) => makeAxisSet(rng, `mg3c2${idx}`));
  const g2a = set2a.pts, g2b = set2b.pts;
  [...g2a, ...g2b].forEach(p => ctx.used.add(`mg3c2p:${p.lab}:${p.x},${p.y}`));
  const it2 = [...g2a, ...g2b].map(p => ({ q: `Plot ${p.lab}${ptStr(p.x, p.y)}`, a: `${p.lab} (${quadOf(p.x, p.y)})`, note: "" }));
  recItems(ctx, 2, it2);
  const s2 = sheet(ctx, 2, t, "Plot in quadrants and on axes", "Click the grid to plot every point, including points that lie directly on the x-axis or y-axis.",
    k => g2([
      `<div class="stack"><div class="small">Plot: ${g2a.map(p => `<b>${p.lab}${ptStr(p.x, p.y)}</b>`).join(", ")}</div><div class="svgcenter">${coordPlane({ min: -5, max: 5, keyPoints: k ? g2a : [], interactive: !k, mode: "points", targetPts: g2a.map(p => [p.x, p.y]), labels: g2a.map(p => p.lab), size: 220 })}</div></div>`,
      `<div class="stack"><div class="small">Plot: ${g2b.map(p => `<b>${p.lab}${ptStr(p.x, p.y)}</b>`).join(", ")}</div><div class="svgcenter">${coordPlane({ min: -5, max: 5, keyPoints: k ? g2b : [], interactive: !k, mode: "points", targetPts: g2b.map(p => [p.x, p.y]), labels: g2b.map(p => p.lab), size: 220 })}</div></div>`
    ]),
    [`<span><b>(0, −4)</b>: stay at x = 0, go 4 down on the y-axis. &nbsp; <b>(3, 0)</b>: go 3 right on the x-axis.</span>`, "(0,−4) on y-axis; (3,0) on x-axis."]);

  // L3: Parametric reflections (interactive points!) + parametric coordinate-move problems
  const refPairs = [["P", "Q"], ["R", "S"], ["A", "B"], ["M", "N"], ["J", "K"], ["T", "U"]];
  const it3 = ctx.gen(4, (rng, idx) => {
    if (idx === 0 || idx === 1) {
      const acrossY = idx === 0;
      const x = nonZero(rng, -4, 4), y = nonZero(rng, -4, 4);
      const [l1, l2] = rng.pick(refPairs);
      const rx = acrossY ? -x : x, ry = acrossY ? y : -y;
      const axName = acrossY ? "y-axis" : "x-axis";
      return {
        id: `mg3c3:ref:${axName}:${l1}${l2}:${x},${y}`,
        q: `Plot ${l1}${ptStr(x, y)} and its reflection across the ${axName} ${l2}${ptStr(rx, ry)}.`,
        a: `${l2}${ptStr(rx, ry)}`, note: acrossY ? "Opposite x, same y" : "Same x, opposite y",
        html: k => `<div class="hpair"><div class="svgwrap">${coordPlane({ min: -5, max: 5, points: [{ x, y, lab: l1 }], keyPoints: k ? [{ x: rx, y: ry, lab: l2 }] : [], interactive: !k, mode: "points", targetPts: [[rx, ry]], labels: [l2], size: 138 })}</div><div class="stack"><div>Plot <b>${l2}</b>, the reflection of ${l1}${ptStr(x, y)} across the <b>${axName}</b>.</div><div class="row"><span>${l2} =</span>${blank(k, ptStr(rx, ry), "s")}</div></div></div>`
      };
    }
    const nm = nextName();
    const x0 = rng.int(-12, 12), y0 = rng.int(-12, 12);
    const dx = rng.int(2, 12), dy = rng.int(2, 12);
    const lr = idx === 2 ? "right" : "left", ud = idx === 2 ? "down" : "up";
    const x1 = lr === "right" ? x0 + dx : x0 - dx;
    const y1 = ud === "up" ? y0 + dy : y0 - dy;
    return {
      id: `mg3c3:mv:${x0},${y0}:${lr}${dx}:${ud}${dy}`,
      q: `${nm} starts at ${ptStr(x0, y0)}, moves ${dx} ${lr} and ${dy} ${ud}. Where does ${nm} land?`,
      a: ptStr(x1, y1), note: `${fmtInt(x0)} ${lr === "right" ? "+" : "−"} ${dx} = ${fmtInt(x1)}; ${fmtInt(y0)} ${ud === "up" ? "+" : "−"} ${dy} = ${fmtInt(y1)}`,
      html: k => wpBody(k, { text: `${nm} starts at <b>${ptStr(x0, y0)}</b> and moves <b>${dx} units ${lr}</b> and <b>${dy} units ${ud}</b>. <b>What is the new ordered pair?</b>`, ans: ptStr(x1, y1), steps: `${fmtInt(x0)}${lr === "right" ? "+" : "−"}${dx}=${fmtInt(x1)}; ${fmtInt(y0)}${ud === "up" ? "+" : "−"}${dy}=${fmtInt(y1)}` })
    };
  });
  recItems(ctx, 3, it3, true);
  const s3 = sheet(ctx, 3, t, "Reflections and coordinate moves", "Graph reflections across the axes and track horizontal and vertical movements.",
    k => wpCells(lettered(it3.map(it => it.html(k))), ROWS2),
    [`<span>Move right → add to x; left → subtract from x; up → add to y; down → subtract from y.</span>`, "Right +x, left −x, up +y, down −y."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "6.MG.3.c", strand: "MG", title: "Graph Ordered Pairs", levels: ["Plot points in four quadrants", "Plot in quadrants and on axes", "Reflections and coordinate moves"], build: buildMG3c });

// ---------------------------------------------------------------- 6.MG.3.d  Read ordered pairs from coordinate plane
function buildMG3d(ctx) {
  const t = "Read Ordered Pairs";

  const makeGridSet = (rng, axes, tag) => {
    const letters = rng.shuffle(PT_ALPHABET).slice(0, 6).sort();
    const out = [];
    if (axes) {
      out.push({ x: 0, y: nonZero(rng, -4, 4), lab: letters[0] });
      out.push({ x: nonZero(rng, -4, 4), y: 0, lab: letters[1] });
    }
    for (let k = 0; k < 300 && out.length < 6; k++) {
      const x = rng.int(-4, 4), y = rng.int(-4, 4);
      if (!axes && (x === 0 || y === 0)) continue;
      if (out.some(p => Math.abs(p.x - x) + Math.abs(p.y - y) < 2)) continue;
      out.push({ x, y, lab: letters[out.length] });
    }
    if (out.length < 6) return null;
    if (out.some(p => ctx.last.has(`${tag}p:${p.lab}:${p.x},${p.y}`))) return null;
    return { id: `${tag}:${letters.join("")}:${out.map(p => `${p.x},${p.y}`).join(";")}`, pts: out };
  };

  const g1 = ctx.gen(1, rng => makeGridSet(rng, false, "mg3d1"))[0].pts;
  g1.forEach(p => ctx.used.add(`mg3d1p:${p.lab}:${p.x},${p.y}`));
  const it1 = g1.map(p => ({ q: `Write ordered pair for point ${p.lab} (${p.x},${p.y})`, a: ptStr(p.x, p.y), note: quadOf(p.x, p.y) }));
  recItems(ctx, 1, it1);
  const s1 = sheet(ctx, 1, t, "Read points in four quadrants", "Write the ordered pair (x, y) for each lettered point on the coordinate plane.",
    k => `<div class="svgcenter" style="margin-bottom:8pt">${coordPlane({ min: -5, max: 5, points: g1, size: 250 })}</div>` +
      g2(g1.map((p, i) => eqrow(i + 1, `<span>Point <b>${p.lab}</b> =</span>${blank(k, ptStr(p.x, p.y), "s")}`, k, quadOf(p.x, p.y)))),
    [`<span>Read the <b>x-coordinate</b> (horizontal) first, then the <b>y-coordinate</b> (vertical): (x, y).</span>`, "Always write (x, y) — horizontal first, then vertical."]);

  const pts2 = ctx.gen(1, rng => makeGridSet(rng, true, "mg3d2"))[0].pts;
  pts2.forEach(p => ctx.used.add(`mg3d2p:${p.lab}:${p.x},${p.y}`));
  const it2 = pts2.map(p => ({ q: `Write ordered pair and location for ${p.lab} (${p.x},${p.y})`, a: `${ptStr(p.x, p.y)}, ${quadOf(p.x, p.y)}`, note: "" }));
  recItems(ctx, 2, it2);
  const s2 = sheet(ctx, 2, t, "Read points and name locations", "Write each point's ordered pair AND name its quadrant or axis.",
    k => `<div class="svgcenter" style="margin-bottom:8pt">${coordPlane({ min: -5, max: 5, points: pts2, size: 245 })}</div>` +
      pts2.map((p, i) => eqrow(i + 1, `<span><b>${p.lab}</b> =</span>${blank(k, ptStr(p.x, p.y), "s")}<span class="small">Location:</span>${blank(k, quadOf(p.x, p.y), "m")}`, k, "")).join(""),
    [`<span>Check the x-axis first, then the y-axis. Points with 0 lie on an axis.</span>`, "Read x first, then y."]);

  // L3: Parametric coordinate town map (unique town + 4 distinct landmarks across all 4 quadrants)
  const mapObj = ctx.gen(1, rng => {
    const town = rng.pick(MAP_TOWNS);
    const names = rng.shuffle(MAP_PLACES).slice(0, 4);
    const quads = [[1, 1], [-1, 1], [-1, -1], [1, -1]];
    const pts = quads.map(([sx, sy], i) => {
      const x = sx * rng.int(1, 4), y = sy * rng.int(1, 4);
      const lab = names[i];
      const dx = x >= 2 ? -(lab.length * 6 + 6) : 6;
      const dy = y >= 4 ? 12 : -5;
      return { x, y, lab, dx, dy };
    });
    return { id: `mg3d3town:${town}`, town, pts };
  })[0];
  const g3 = mapObj.pts, town = mapObj.town;
  const qTarget = ctx.rng.pick(g3);
  const signRule = ctx.rng.pick([
    { q: `In ${town}, which two places have positive x-coordinates?`, filt: p => p.x > 0, note: "Right of the y-axis" },
    { q: `In ${town}, which two places have negative x-coordinates?`, filt: p => p.x < 0, note: "Left of the y-axis" },
    { q: `In ${town}, which two places have positive y-coordinates?`, filt: p => p.y > 0, note: "Above the x-axis" },
    { q: `In ${town}, which two places have negative y-coordinates?`, filt: p => p.y < 0, note: "Below the x-axis" }
  ]);
  const pairMatch = g3.filter(signRule.filt).map(p => p.lab).join(" and ");
  const it3 = g3.map(p => ({ q: `${town} map — coordinates & quadrant of ${p.lab}`, shortQ: `Coordinates & quadrant of ${p.lab}`, a: `${ptStr(p.x, p.y)}, ${quadOf(p.x, p.y)}`, note: "" }));
  it3.push({ q: `${town} map — which place is in ${quadOf(qTarget.x, qTarget.y)}?`, shortQ: `Which place is in ${quadOf(qTarget.x, qTarget.y)}?`, a: `${qTarget.lab} ${ptStr(qTarget.x, qTarget.y)}`, note: "" });
  it3.push({ q: signRule.q, shortQ: signRule.q, a: pairMatch, note: signRule.note });
  recItems(ctx, 3, it3, true);
  const s3 = sheet(ctx, 3, t, "Read a coordinate map", `Use the ${town} map on the coordinate plane to answer each question.`,
    k => `<div class="svgcenter" style="margin-bottom:6pt">${coordPlane({ min: -5, max: 5, points: g3, size: 245 })}</div>` +
      g2(it3.map((it, i) => eqrow("abcdef"[i], `<span class="small">${it.shortQ}</span>${blank(k, it.a, "m")}`, k, "")), "0.2in"),
    [`<span>Maps on coordinate planes work just like regular graphs: read x (east/west), then y (north/south).</span>`, "x = east/west, y = north/south."]);
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "6.MG.3.d", strand: "MG", title: "Read Ordered Pairs", levels: ["Read points in four quadrants", "Read points and name locations", "Read a coordinate map"], build: buildMG3d });

// ---------------------------------------------------------------- 6.MG.3.e  Distance from axes & between points on horizontal/vertical line
function buildMG3e(ctx) {
  const t = "Distances on the Coordinate Plane";
  const nextName = namer(ctx);

  // L1: Distance from x-axis and y-axis across -25..25
  const it1 = ctx.gen(8, rng => {
    const x = nonZero(rng, -25, 25), y = nonZero(rng, -25, 25);
    if (Math.abs(x) === Math.abs(y)) return null;
    return {
      id: `mg3e1:${x},${y}`,
      q: `Point ${ptStr(x, y)}: distance from y-axis and from x-axis`,
      a: `${Math.abs(x)} from y-axis, ${Math.abs(y)} from x-axis`,
      note: `|x|=${Math.abs(x)}, |y|=${Math.abs(y)}`, x, y
    };
  });
  recItems(ctx, 1, it1);
  const s1 = sheet(ctx, 1, t, "Distance from each axis", "The distance from the y-axis is |x|; the distance from the x-axis is |y|. Find both distances.",
    k => `<table class="tbl" style="width:100%;margin-top:6pt"><tr><th>Point (x, y)</th><th>Distance from y-axis (|x|)</th><th>Distance from x-axis (|y|)</th></tr>` +
      it1.map(it => `<tr><td><b>${ptStr(it.x, it.y)}</b></td><td>${blank(k, `${Math.abs(it.x)} units`, "s")}</td><td>${blank(k, `${Math.abs(it.y)} units`, "s")}</td></tr>`).join("") +
      `</table>`,
    [`<span>For <b>(−5, 3)</b>: it is <b>5 units</b> from the y-axis (|−5|) and <b>3 units</b> from the x-axis (|3|).</span>`, "|x| = distance to y-axis; |y| = distance to x-axis."]);

  // L2: Parametric horizontal & vertical segments in -25..25 (both same-quadrant and crossing-axis)
  const segSpecs = ctx.rng.shuffle([
    { horiz: true, cross: true }, { horiz: true, cross: true },
    { horiz: true, cross: false }, { horiz: true, cross: false },
    { horiz: false, cross: true }, { horiz: false, cross: true },
    { horiz: false, cross: false }, { horiz: false, cross: false }
  ]);
  const it2 = ctx.gen(8, (rng, idx) => {
    const { horiz, cross } = segSpecs[idx];
    let a, b;
    if (cross) {
      a = -rng.int(1, 22);
      b = rng.int(1, 22);
      if (rng.next() < 0.5) [a, b] = [b, a];
    } else {
      const sgn = rng.pick([-1, 1]);
      const p1 = rng.int(1, 24), p2 = rng.int(1, 24);
      if (Math.abs(p1 - p2) < 2) return null;
      a = sgn * p1; b = sgn * p2;
    }
    const fixed = rng.int(-20, 20);
    const [x1, y1, x2, y2] = horiz ? [a, fixed, b, fixed] : [fixed, a, fixed, b];
    const dist = Math.abs(b - a);
    const hi = Math.abs(a) >= Math.abs(b) ? a : b;
    const lo = Math.abs(a) >= Math.abs(b) ? b : a;
    const note = cross ? `|${fmtInt(a)}| + |${fmtInt(b)}| = ${dist}` : `|${fmtInt(hi)}| − |${fmtInt(lo)}| = ${dist}`;
    return {
      id: `mg3e2:${x1},${y1}:${x2},${y2}`,
      q: `Distance between ${ptStr(x1, y1)} and ${ptStr(x2, y2)}`,
      a: `${dist} units`, note: `${horiz ? "Horizontal" : "Vertical"}; ${note}`,
      x1, y1, x2, y2, horiz, dist
    };
  });
  recItems(ctx, 2, it2);
  const s2 = sheet(ctx, 2, t, "Distance on horizontal & vertical lines", "Find the distance between each pair of points. Across an axis: add absolute values; same side: subtract.",
    k => g2(it2.map((it, i) => eqrow(i + 1, `<span><b>${ptStr(it.x1, it.y1)}</b> to <b>${ptStr(it.x2, it.y2)}</b>:</span>${blank(k, it.a, "s")}`, k, it.note))),
    [`<span>(−4, 2) to (3, 2): opposite sides of y-axis → |−4| + |3| = <b>7 units</b>.</span>`, "|−4| + |3| = 7 units."]);

  // L3: Parametric grid/map/path/two-points/explanation problems
  const it3 = ctx.gen(6, (rng, idx) => {
    const nm = nextName();
    if (idx === 0) {
      const [pA, pB] = rng.shuffle(MAP_PLACES).slice(0, 2);
      const y = rng.int(-15, 15), x1 = -rng.int(2, 16), x2 = rng.int(2, 16);
      const dist = x2 - x1;
      const unit = rng.pick(["blocks", "miles", "meters"]);
      return {
        id: `mg3e3:0:${pA}:${pB}:${x1}:${x2}:${y}`,
        q: `On a map (1 unit = 1 ${unit.slice(0, -1)}), ${pA} is at ${ptStr(x1, y)} and ${pB} is at ${ptStr(x2, y)}. How far apart?`,
        a: `${dist} ${unit}`, note: `|${fmtInt(x1)}| + |${x2}| = ${dist}`,
        html: k => wpBody(k, { text: `On a grid map (1 unit = 1 ${unit.slice(0, -1)}), the ${pA} is at <b>${ptStr(x1, y)}</b> and the ${pB} is at <b>${ptStr(x2, y)}</b>. <b>How far apart are they?</b>`, unit, ans: String(dist), steps: `Same y=${fmtInt(y)}; |${fmtInt(x1)}| + |${x2}| = ${dist}` })
      };
    }
    if (idx === 1) {
      const x = rng.int(-15, 15), y1 = -rng.int(2, 16), y2 = rng.int(2, 16);
      const dist = y2 - y1;
      const subj = rng.pick(["A drone flies", "A hiker walks", "A boat sails", "A robot rolls"]);
      return {
        id: `mg3e3:1:${x}:${y1}:${y2}`,
        q: `${subj} straight from ${ptStr(x, y1)} to ${ptStr(x, y2)}. How many units did it travel?`,
        a: `${dist} units`, note: `|${fmtInt(y1)}| + |${y2}| = ${dist}`,
        html: k => wpBody(k, { text: `${subj} straight from <b>${ptStr(x, y1)}</b> to <b>${ptStr(x, y2)}</b>. <b>How far did it travel?</b>`, unit: "units", ans: String(dist), steps: `Same x=${fmtInt(x)}; |${fmtInt(y1)}| + |${y2}| = ${dist}` })
      };
    }
    if (idx === 2) {
      const x = rng.int(-12, 12), y = rng.int(-12, 12), d = rng.int(3, 12);
      const lab = rng.pick(["A", "C", "M", "P"]);
      const p1 = ptStr(x + d, y), p2 = ptStr(x - d, y);
      return {
        id: `mg3e3:2:${lab}:${x},${y}:${d}`,
        q: `Point ${lab} is at ${ptStr(x, y)}. Name TWO points on the same horizontal line that are ${d} units from ${lab}.`,
        a: `${p1} and ${p2}`, note: `${fmtInt(x)} ± ${d} = ${fmtInt(x + d)} or ${fmtInt(x - d)}`,
        html: k => cellbox(k, `Point ${lab} is at <b>${ptStr(x, y)}</b>. Name <b>two points</b> on the same horizontal line that are <b>${d} units</b> from ${lab}.`, "", `<div class="row">${blank(k, `${p1} and ${p2}`, "l")}</div>`, `${fmtInt(x)} ± ${d}`)
      };
    }
    if (idx === 3) {
      const x = rng.int(-12, 12), y = rng.int(-12, 12), d = rng.int(3, 12);
      const lab = rng.pick(["B", "D", "N", "Q"]);
      const p1 = ptStr(x, y + d), p2 = ptStr(x, y - d);
      return {
        id: `mg3e3:3:${lab}:${x},${y}:${d}`,
        q: `Point ${lab} is at ${ptStr(x, y)}. Name TWO points on the same vertical line that are ${d} units from ${lab}.`,
        a: `${p1} and ${p2}`, note: `${fmtInt(y)} ± ${d} = ${fmtInt(y + d)} or ${fmtInt(y - d)}`,
        html: k => cellbox(k, `Point ${lab} is at <b>${ptStr(x, y)}</b>. Name <b>two points</b> on the same vertical line that are <b>${d} units</b> from ${lab}.`, "", `<div class="row">${blank(k, `${p1} and ${p2}`, "l")}</div>`, `${fmtInt(y)} ± ${d}`)
      };
    }
    if (idx === 4) {
      const vert = rng.next() < 0.5;
      const fix = nonZero(rng, -15, 15), a = -rng.int(2, 14), b = rng.int(2, 14);
      const p1 = vert ? ptStr(fix, a) : ptStr(a, fix);
      const p2 = vert ? ptStr(fix, b) : ptStr(b, fix);
      const dir = vert ? "vertical" : "horizontal";
      const coord = vert ? "x" : "y";
      return {
        id: `mg3e3:4:${dir}:${fix}:${a}:${b}`,
        q: `How do you know ${p1} and ${p2} lie on the same ${dir} line without graphing?`,
        a: `Same ${coord}-coordinate (${fmtInt(fix)})`, note: `Distance = ${b - a} units`,
        html: k => cellbox(k, `How can you tell that <b>${p1}</b> and <b>${p2}</b> lie on the same <b>${dir}</b> line without graphing?`, "", wline(k), `Both points share ${coord} = ${fmtInt(fix)} (distance ${b - a}).`)
      };
    }
    const x1 = -rng.int(2, 12), x2 = rng.int(2, 12), y1 = -rng.int(2, 12), y2 = rng.int(2, 12);
    const hDist = x2 - x1, vDist = y2 - y1, tot = hDist + vDist;
    return {
      id: `mg3e3:5:${x1},${y1}:${x2},${y2}`,
      q: `${nm}'s path goes from ${ptStr(x1, y1)} to ${ptStr(x2, y1)}, then to ${ptStr(x2, y2)}. Find the total length.`,
      a: `${tot} units`, note: `Horizontal: ${hDist}; Vertical: ${vDist}; Total: ${tot}`,
      html: k => wpBody(k, { text: `${nm}'s path goes from <b>${ptStr(x1, y1)}</b> to <b>${ptStr(x2, y1)}</b>, then to <b>${ptStr(x2, y2)}</b>. <b>Find the total length.</b>`, unit: "units", ans: String(tot), steps: `${hDist} + ${vDist} = ${tot}` })
    };
  });
  recItems(ctx, 3, it3, true);
  const s3 = sheet(ctx, 3, t, "Maps, paths, and reasoning", "Use coordinates and absolute value to solve each distance problem.",
    k => wpCells(lettered(it3.map(it => it.html(k))), ROWS3),
    [`<span>Same x → vertical line (distance = |y₂ − y₁|). Same y → horizontal line (distance = |x₂ − x₁|).</span>`, "Same x → vertical; same y → horizontal."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "6.MG.3.e", strand: "MG", title: "Distances on the Coordinate Plane", levels: ["Distance from each axis", "Distance on horizontal & vertical lines", "Maps, paths, and reasoning"], build: buildMG3e });

// ---------------------------------------------------------------- 6.MG.3.f  Polygons in the coordinate plane
function buildMG3f(ctx) {
  const t = "Polygons in the Coordinate Plane";
  const RLABS = ["ABCD", "EFGH", "JKLM", "PQRS", "WXYZ", "MNOP"];
  const TLABS = ["PQR", "ABC", "DEF", "JKL", "LMN", "RST", "XYZ", "GHK"];

  // L1: Parametric rectangles inside -5..5 (PRESERVE interactive: !k, mode: "poly", targetPts, labels)
  const it1 = ctx.gen(2, rng => {
    const x1 = rng.int(-5, 1), x2 = rng.int(x1 + 2, 5);
    const y1 = rng.int(-5, 1), y2 = rng.int(y1 + 2, 5);
    const w = x2 - x1, h = y2 - y1, P = 2 * (w + h), A = w * h;
    const labs = rng.pick(RLABS).split("");
    const verts = [[x1, y1], [x2, y1], [x2, y2], [x1, y2]];
    return {
      id: `mg3f1:${x1}:${x2}:${y1}:${y2}`,
      q: `Rectangle vertices ${verts.map((v, j) => `${labs[j]}${ptStr(v[0], v[1])}`).join(", ")}. Width, height, P, A?`,
      a: `w=${w}, h=${h}, P=${P}, A=${A}`, note: "", verts, labs, w, h, P, A
    };
  });
  recItems(ctx, 1, it1);
  const s1 = sheet(ctx, 1, t, "Graph rectangles: perimeter and area", "Click the four vertices on the grid (edges connect automatically to form the rectangle), then find its base, height, perimeter, and area.",
    k => g2(it1.map((it, i) => `<div class="stack"><div><b>${i + 1})</b> Vertices: ${it.verts.map((v, j) => `${it.labs[j]}(${fmtInt(v[0])},${fmtInt(v[1])})`).join(", ")}</div><div class="svgcenter">${coordPlane({ min: -5, max: 5, keyPoly: k ? it.verts : null, keyPoints: k ? it.verts.map(([x, y], j) => ({ x, y, lab: it.labs[j] })) : [], interactive: !k, mode: "poly", targetPts: it.verts, labels: it.labs, size: 210 })}</div><div class="row"><span>Base:</span>${blank(k, String(it.w), "xs")}<span>Height:</span>${blank(k, String(it.h), "xs")}</div><div class="row"><span>P =</span>${blank(k, `${it.P} u`, "xs")}<span>A =</span>${blank(k, `${it.A} sq u`, "s")}</div></div>`)),
    [`<span>Connect vertices in order. Subtract coordinates along horizontal/vertical edges to get base and height.</span>`, "Find side lengths from coordinates."]);

  // L2: Parametric right triangles in all 4 corner orientations inside -5..5 (PRESERVE interactive: !k, mode: "poly")
  const it2 = ctx.gen(2, rng => {
    const x1 = rng.int(-5, 2), x2 = rng.int(x1 + 2, 5);
    const y1 = rng.int(-5, 2), y2 = rng.int(y1 + 2, 5);
    const b = x2 - x1, h = y2 - y1;
    if (b > 8 || h > 8) return null;
    const corner = rng.int(0, 3);
    const verts = corner === 0 ? [[x1, y1], [x2, y1], [x1, y2]]
                : corner === 1 ? [[x1, y1], [x2, y1], [x2, y2]]
                : corner === 2 ? [[x1, y2], [x2, y2], [x1, y1]]
                : [[x1, y2], [x2, y2], [x2, y1]];
    const A = fmtDec((b * h) / 2);
    const labs = rng.pick(TLABS).split("");
    return {
      id: `mg3f2:${x1}:${x2}:${y1}:${y2}:${corner}`,
      q: `Triangle vertices ${verts.map((v, j) => `${labs[j]}${ptStr(v[0], v[1])}`).join(", ")}. Base, height, Area?`,
      a: `b=${b}, h=${h}, A=${A} sq units`, note: `½ × ${b} × ${h} = ${A}`, verts, labs, b, h, A
    };
  });
  recItems(ctx, 2, it2);
  const s2 = sheet(ctx, 2, t, "Graph triangles and find area", "Click the three vertices (edges connect automatically to form the triangle), find its base and height, and compute A = ½bh.",
    k => g2(it2.map((it, i) => `<div class="stack"><div><b>${i + 1})</b> Vertices: ${it.verts.map((v, j) => `${it.labs[j]}(${fmtInt(v[0])},${fmtInt(v[1])})`).join(", ")}</div><div class="svgcenter">${coordPlane({ min: -5, max: 5, keyPoly: k ? it.verts : null, keyPoints: k ? it.verts.map(([x, y], j) => ({ x, y, lab: it.labs[j] })) : [], interactive: !k, mode: "poly", targetPts: it.verts, labels: it.labs, size: 215 })}</div><div class="row"><span>b =</span>${blank(k, String(it.b), "xs")}<span>h =</span>${blank(k, String(it.h), "xs")}<span>A =</span>${blank(k, `${it.A} sq u`, "s")}</div></div>`)),
    [`<span>Base along horizontal edge = |x₂ − x₁|; height along vertical edge = |y₂ − y₁|; Area = <b>½bh</b>.</span>`, "A = 1/2 × b × h."]);

  // L3: Parametric missing 4th vertex of a rectangle across -12..12
  const it3 = ctx.gen(4, rng => {
    const x1 = rng.int(-12, 5), w = rng.int(3, Math.min(14, 12 - x1)), x2 = x1 + w;
    const y1 = rng.int(-12, 5), h = rng.int(3, Math.min(14, 12 - y1)), y2 = y1 + h;
    const all4 = [[x1, y1], [x2, y1], [x2, y2], [x1, y2]];
    const dropIdx = rng.int(0, 3);
    const m = all4[dropIdx];
    const v = rng.shuffle(all4.filter((_, i) => i !== dropIdx));
    const P = 2 * (w + h), A = w * h;
    return {
      id: `mg3f3:${x1}:${x2}:${y1}:${y2}:${dropIdx}`,
      q: `Three vertices of a rectangle are ${v.map(p => ptStr(p[0], p[1])).join(", ")}. Find the 4th vertex, perimeter, and area.`,
      a: `${ptStr(m[0], m[1])}; P=${P}, A=${A}`, note: `w=${w}, h=${h}`,
      html: k => wpBody(k, { text: `Three vertices of a rectangle are <b>${v.map(p => ptStr(p[0], p[1])).join(", ")}</b>. Find the <b>4th vertex</b>, <b>perimeter</b>, and <b>area</b>.`, ans: `(${fmtInt(m[0])},${fmtInt(m[1])}); P=${P}, A=${A}`, steps: `base=${w}, height=${h}`, lineSize: "l" })
    };
  });
  recItems(ctx, 3, it3, true);
  const s3 = sheet(ctx, 3, t, "Find the missing vertex", "Use the matching x- and y-coordinates of opposite corners to find the 4th vertex, perimeter, and area.",
    k => wpCells(lettered(it3.map(it => it.html(k))), ROWS2),
    [`<span>In a rectangle with horizontal/vertical sides, each x-value and y-value appears <b>twice</b>!</span>`, "Each x and y repeats twice."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "6.MG.3.f", strand: "MG", title: "Polygons in the Coordinate Plane", levels: ["Graph rectangles: perimeter and area", "Graph triangles and find area", "Find the missing vertex"], build: buildMG3f });

// ---------------------------------------------------------------- 6.MG.3  Parent Review
function buildMG3(ctx) {
  const mk = (lvl) => ctx.gen(6, (rng, idx) => {
    if (idx === 0) {
      const onAx = rng.next() < 0.3;
      const x = onAx && rng.next() < 0.5 ? 0 : nonZero(rng, -18, 18);
      const y = onAx && x !== 0 ? 0 : nonZero(rng, -18, 18);
      return {
        id: `mg3r${lvl}:0:${x},${y}`,
        q: `Where does ${ptStr(x, y)} lie?`, a: quadOf(x, y), note: "",
        html: k => cellbox(k, `Name the quadrant or axis for <b>${ptStr(x, y)}</b>.`, "", `<div class="row">${blank(k, quadOf(x, y), "m")}</div>`)
      };
    }
    if (idx === 1) {
      const x = nonZero(rng, -4, 4), y = nonZero(rng, -4, 4), lab = rng.pick(["P", "Q", "R", "M", "K", "T"]);
      return {
        id: `mg3r${lvl}:1:${lab}:${x},${y}`,
        q: `Read point ${lab} (${x},${y}) from the coordinate plane.`, a: ptStr(x, y), note: "",
        html: k => `<div class="hpair"><div class="svgwrap">${coordPlane({ min: -5, max: 5, points: [{ x, y, lab }], size: 118 })}</div><div class="stack"><div class="small">Write ${lab}'s coordinates:</div><div class="row">${blank(k, ptStr(x, y), "s")}</div></div></div>`
      };
    }
    if (idx === 2) {
      const x = nonZero(rng, -18, 18), y = nonZero(rng, -18, 18);
      if (Math.abs(x) === Math.abs(y)) return null;
      return {
        id: `mg3r${lvl}:2:${x},${y}`,
        q: `Distance of ${ptStr(x, y)} from the x-axis and y-axis?`,
        a: `${Math.abs(y)} from x-axis; ${Math.abs(x)} from y-axis`, note: "",
        html: k => cellbox(k, `How far is <b>${ptStr(x, y)}</b> from each axis?`, "", `<div class="row"><span>x-axis:</span>${blank(k, String(Math.abs(y)), "xs")}<span>y-axis:</span>${blank(k, String(Math.abs(x)), "xs")}</div>`)
      };
    }
    if (idx === 3) {
      const horiz = rng.next() < 0.5;
      const a = -rng.int(2, 16), b = rng.int(2, 16), fix = rng.int(-15, 15);
      const [x1, y1, x2, y2] = horiz ? [a, fix, b, fix] : [fix, a, fix, b];
      const dist = b - a;
      return {
        id: `mg3r${lvl}:3:${x1},${y1}:${x2},${y2}`,
        q: `Distance between ${ptStr(x1, y1)} and ${ptStr(x2, y2)}?`,
        a: `${dist} units`, note: `|${fmtInt(a)}| + |${b}| = ${dist}`,
        html: k => cellbox(k, `Find the distance between <b>${ptStr(x1, y1)}</b> and <b>${ptStr(x2, y2)}</b>.`, "", `<div class="row">${blank(k, `${dist} units`, "s")}</div>`)
      };
    }
    if (idx === 4) {
      const x1 = rng.int(-9, 1), w = rng.int(3, 10), x2 = x1 + w;
      const y1 = rng.int(-9, 1), h = rng.int(3, 10), y2 = y1 + h;
      if (x2 > 10 || y2 > 10) return null;
      const P = 2 * (w + h), A = w * h;
      const v = [[x1, y2], [x2, y2], [x2, y1], [x1, y1]];
      return {
        id: `mg3r${lvl}:4:${x1}:${x2}:${y1}:${y2}`,
        q: `Rectangle corners ${v.map(p => ptStr(p[0], p[1])).join(", ")}. Perimeter and area?`,
        a: `P = ${P}, A = ${A}`, note: `w=${w}, h=${h}`,
        html: k => wpBody(k, { text: `A rectangle has vertices <b>${v.map(p => ptStr(p[0], p[1])).join(", ")}</b>. Find <b>P</b> and <b>A</b>.`, ans: `P=${P}, A=${A}`, steps: `w=${w}, h=${h}` })
      };
    }
    const x1 = rng.int(-10, 2), w = rng.int(3, 10), x2 = x1 + w;
    const y1 = rng.int(-10, 2), h = rng.int(3, 10), y2 = y1 + h;
    if (x2 > 10 || y2 > 10) return null;
    const all4 = [[x1, y2], [x2, y2], [x2, y1], [x1, y1]];
    const drop = rng.int(0, 3);
    const m = all4[drop], given = all4.filter((_, i) => i !== drop);
    return {
      id: `mg3r${lvl}:5:${x1}:${x2}:${y1}:${y2}:${drop}`,
      q: `Three corners of a rectangle are ${given.map(p => ptStr(p[0], p[1])).join(", ")}. Find the 4th corner.`,
      a: ptStr(m[0], m[1]), note: "",
      html: k => cellbox(k, `Three vertices of a rectangle are <b>${given.map(p => ptStr(p[0], p[1])).join(", ")}</b>. Find the <b>4th vertex</b>.`, "", `<div class="row">${blank(k, ptStr(m[0], m[1]), "s")}</div>`)
    };
  });
  return buildReview(ctx, "Coordinate Plane Review", ["Mixed review", "Mixed review", "Mixed review"],
    ["Mixed review of SOL 6.MG.3 (quadrants, plotting, reading points, distances, and polygons).", "Mixed review of SOL 6.MG.3. Show your work.", "Mixed review of SOL 6.MG.3. Solve and justify."],
    [[`<span>Ordered pairs are (x, y). Quadrants go I, II, III, IV counterclockwise.</span>`, "(x,y); quadrants I–IV counterclockwise."],
     [`<span>Distance along a horizontal/vertical line uses absolute value of the changing coordinate.</span>`, "Use absolute value for distances."],
     [`<span>Opposite corners of axis-aligned rectangles share x- and y-coordinates.</span>`, "Match x and y for rectangle corners."]],
    () => mk(1), () => mk(2), () => mk(3));
}
register({ code: "6.MG.3", strand: "MG", title: "Coordinate Plane Review", levels: ["Mixed review", "Mixed review", "Mixed review"], parent: ["6.MG.3.a", "6.MG.3.b", "6.MG.3.c", "6.MG.3.d", "6.MG.3.e", "6.MG.3.f"], build: buildMG3 });

// ---------------------------------------------------------------- 6.MG.4.a  Regular polygons
function buildMG4a(ctx) {
  const t = "Regular Polygons";

  // L1: Regular vs Not Regular with varied side counts (3..12) and randomized dimensions
  const flags1 = ctx.rng.shuffle([false, false, false, true, true, ctx.rng.next() < 0.5]);
  const usedS1 = new Set();
  const it1 = ctx.gen(6, (rng, idx) => {
    const irr = flags1[idx];
    const s = irr ? rng.int(4, 10) : rng.int(3, 12);
    const keyS = `${s}:${irr}`;
    if (usedS1.has(keyS)) return null;
    const u = rng.pick(["cm", "in", "ft", "m"]);
    const len1 = rng.int(2, 24);
    const len2 = len1 + rng.int(2, 8);
    usedS1.add(keyS);
    const desc = irr ? `${s} sides (${len1} ${u} & ${len2} ${u})` : `${s} equal sides (${len1} ${u} each)`;
    return {
      id: `mg4a1:${s}:${irr ? 1 : 0}:${len1}:${len2}:${u}`,
      q: `Is this ${s}-sided polygon (${desc}) regular or not regular?`,
      a: irr ? "Not regular" : "Regular",
      note: irr ? "Sides/angles are not all equal" : "All sides and angles are congruent",
      html: k => `<div class="hpair"><div class="svgwrap">${regPolySVG(s, { size: 78, tickMarks: !irr, irregular: irr })}</div><div class="stack"><div class="small">${desc}</div><div class="row">${words(k, ["Regular", "Not regular"], irr ? 1 : 0)}</div></div></div>`
    };
  });
  recItems(ctx, 1, it1);
  const s1 = sheet(ctx, 1, t, "Regular or not regular?", "A regular polygon has all sides congruent AND all angles congruent. Circle Regular or Not regular.",
    k => wpCells(numbered(it1.map(it => it.html(k))), ROWS3),
    [`<span>A <b>regular polygon</b> has all sides equal in length and all interior angles equal in measure.</span>`, "Regular = all sides and angles congruent."], PB);

  // L2: Name regular polygons (3–12 sides) and perimeter with varied side lengths (2..30) & units
  const sides2 = ctx.rng.shuffle([3, 4, 5, 6, 7, 8, 9, 10, 11, 12]).slice(0, 6);
  const it2 = ctx.gen(6, (rng, idx) => {
    const s = sides2[idx];
    const side = rng.int(2, 30), u = rng.pick(["cm", "in", "ft", "m"]);
    return {
      id: `mg4a2:${s}:${side}:${u}`,
      q: `Regular ${POLY_NAMES[s]} (${s} sides) with side ${side} ${u}. Name and perimeter?`,
      a: `regular ${POLY_NAMES[s]}; P = ${s * side} ${u}`, note: `${s} × ${side} = ${s * side}`, s, side, u
    };
  });
  recItems(ctx, 2, it2);
  const s2 = sheet(ctx, 2, t, "Names and perimeters (3–12 sides)", "Name each regular polygon by its number of sides, then find its perimeter.",
    k => `<table class="tbl" style="width:100%;margin-top:6pt"><tr><th>Sides</th><th>Name of Regular Polygon</th><th>One Side</th><th>Perimeter</th></tr>` +
      it2.map(it => `<tr><td><b>${it.s}</b></td><td>${blank(k, `regular ${POLY_NAMES[it.s]}`, "m")}</td><td>${it.side} ${it.u}</td><td>${blank(k, `${it.s * it.side} ${it.u}`, "s")}</td></tr>`).join("") +
      `</table>`,
    [`<span>A regular <b>hexagon</b> has 6 equal sides. If each side is 5 cm, P = 6 × 5 = <b>30 cm</b>.</span>`, "P = sides × side length."]);

  // L3: Parametric justification, missing side, and polygon-identification problems
  const it3 = ctx.gen(6, (rng, idx) => {
    const u = rng.pick(["cm", "in", "ft", "m"]);
    if (idx === 0) {
      const w = rng.int(3, 16), l = w + rng.int(2, 12);
      return {
        id: `mg4a3:rect:${w}:${l}:${u}`,
        q: `Is a ${w} ${u} by ${l} ${u} rectangle a regular polygon? Explain.`,
        a: "No (sides are not all equal)", note: `Angles are 90°, but sides are ${w}, ${l}, ${w}, ${l}.`,
        html: k => cellbox(k, `Is a <b>${w} ${u} by ${l} ${u} rectangle</b> a regular polygon? Explain.`, `<div class="row">${words(k, ["Yes", "No"], 1)}</div>`, wline(k), "Angles are equal, but sides are not all congruent.")
      };
    }
    if (idx === 1) {
      const s = rng.int(3, 20), ang = rng.pick([40, 45, 50, 55, 60, 65, 70, 75, 80]);
      const obt = 180 - ang;
      return {
        id: `mg4a3:rhom:${s}:${ang}:${u}`,
        q: `Is a rhombus with ${s} ${u} sides and angles ${ang}°, ${obt}°, ${ang}°, ${obt}° a regular polygon? Explain.`,
        a: "No (angles are not all equal)", note: `Sides are equal (${s} ${u}), but ${ang}° ≠ ${obt}°.`,
        html: k => cellbox(k, `Is a <b>rhombus</b> with ${s} ${u} sides and <b>${ang}° and ${obt}°</b> angles regular? Explain.`, `<div class="row">${words(k, ["Yes", "No"], 1)}</div>`, wline(k), "Sides are congruent, but angles are not all equal.")
      };
    }
    if (idx === 2) {
      const n = rng.int(3, 12), side = rng.int(3, 25), P = n * side;
      return {
        id: `mg4a3:ms:${n}:${side}:${u}`,
        q: `A regular ${POLY_NAMES[n]} has perimeter ${P} ${u}. How long is each side?`,
        a: `${side} ${u}`, note: `${P} ÷ ${n} = ${side}`,
        html: k => wpBody(k, { text: `A regular <b>${POLY_NAMES[n]}</b> has a perimeter of <b>${P} ${u}</b>. <b>How long is each side?</b>`, unit: u, ans: String(side), steps: `${P} ÷ ${n} = ${side}` })
      };
    }
    if (idx === 3) {
      const n = rng.int(3, 12), side = rng.int(3, 20), P = n * side;
      return {
        id: `mg4a3:id:${n}:${side}:${u}`,
        q: `A regular polygon has sides of ${side} ${u} and perimeter ${P} ${u}. How many sides does it have, and what is it called?`,
        a: `${n} sides (regular ${POLY_NAMES[n]})`, note: `${P} ÷ ${side} = ${n}`,
        html: k => wpBody(k, { text: `A regular polygon has sides of <b>${side} ${u}</b> and perimeter <b>${P} ${u}</b>. <b>Name the polygon.</b>`, ans: `regular ${POLY_NAMES[n]} (${n} sides)`, steps: `${P} ÷ ${side} = ${n} sides`, lineSize: "l" })
      };
    }
    if (idx === 4) {
      const isReg = rng.next() < 0.5;
      const a = rng.int(4, 22), b = a + rng.int(2, 7);
      if (isReg) {
        const useSq = rng.next() < 0.5;
        if (useSq) {
          return {
            id: `mg4a3:sq:${a}:${u}`,
            q: `A quadrilateral has four ${a} ${u} sides and four 90° angles. Is it regular? Name it.`,
            a: "Yes (square)", note: "4 congruent sides and 4 congruent 90° angles",
            html: k => cellbox(k, `A quadrilateral has four <b>${a} ${u}</b> sides and four <b>90°</b> angles. Is it regular? Name it.`, `<div class="row">${words(k, ["Yes", "No"], 0)}${blank(k, "Square", "s")}</div>`)
          };
        }
        return {
          id: `mg4a3:eqt:${a}:${u}`,
          q: `A triangle has three ${a} ${u} sides and three 60° angles. Is it regular? Name it.`,
          a: "Yes (equilateral triangle)", note: "3 congruent sides and 3 congruent 60° angles",
          html: k => cellbox(k, `A triangle has three <b>${a} ${u}</b> sides and three <b>60°</b> angles. Is it regular? Name it.`, `<div class="row">${words(k, ["Yes", "No"], 0)}${blank(k, "Equilateral triangle", "m")}</div>`)
        };
      }
      return {
        id: `mg4a3:iso:${a}:${b}:${u}`,
        q: `A triangle has sides ${a} ${u}, ${a} ${u}, and ${b} ${u}. Is it a regular polygon? Explain.`,
        a: "No (not all sides equal)", note: `${a} ${u} ≠ ${b} ${u}`,
        html: k => cellbox(k, `A triangle has sides <b>${a} ${u}, ${a} ${u}, and ${b} ${u}</b>. Is it a regular polygon? Explain.`, `<div class="row">${words(k, ["Yes", "No"], 1)}</div>`, wline(k), "Only 2 sides are equal; regular requires all 3 equal.")
      };
    }
    const real = rng.pick([
      { nm: "stop sign", n: 8, u: "in" }, { nm: "honeycomb cell", n: 6, u: "mm" },
      { nm: "pentagon tile", n: 5, u: "cm" }, { nm: "triangular road sign", n: 3, u: "in" },
      { nm: "square stepping stone", n: 4, u: "ft" }, { nm: "decagon garden border", n: 10, u: "ft" },
      { nm: "heptagon badge", n: 7, u: "cm" }, { nm: "dodecagon coin", n: 12, u: "mm" }
    ]);
    const side = rng.int(3, 24), P = real.n * side;
    return {
      id: `mg4a3:rw:${real.nm}:${side}`,
      q: `A regular ${real.nm} (${real.n} sides) has side length ${side} ${real.u}. Find its perimeter.`,
      a: `${P} ${real.u}`, note: `${real.n} × ${side} = ${P}`,
      html: k => wpBody(k, { text: `A regular ${real.nm} (<b>${real.n} sides</b>) has side length <b>${side} ${real.u}</b>. <b>Find its perimeter.</b>`, unit: real.u, ans: String(P), steps: `${real.n} × ${side} = ${P}` })
    };
  });
  recItems(ctx, 3, it3, true);
  const s3 = sheet(ctx, 3, t, "Justify regular polygons", "Remember: BOTH all sides AND all angles must be congruent for a polygon to be regular!",
    k => wpCells(lettered(it3.map(it => it.html(k))), ROWS3),
    [`<span>A square is regular (equal sides + equal angles). A non-square rectangle or rhombus is NOT regular.</span>`, "Need both equal sides AND equal angles."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "6.MG.4.a", strand: "MG", title: "Regular Polygons", levels: ["Regular or not regular?", "Names and perimeters (3–12 sides)", "Justify regular polygons"], build: buildMG4a });

// ---------------------------------------------------------------- 6.MG.4.b  Lines of symmetry of regular polygons
function buildMG4b(ctx) {
  const t = "Lines of Symmetry";

  // L1: Interactive symmetry drawing (PRESERVE interactive: !k, targetSym: n)
  const s1List = ctx.rng.shuffle([3, 4, 5, 6, 7, 8, 9, 10]).slice(0, 6);
  const it1 = ctx.gen(6, (rng, idx) => {
    const n = s1List[idx];
    const side = rng.int(2, 25), u = rng.pick(["cm", "in", "ft", "m"]);
    return {
      id: `mg4b1:${n}:${side}:${u}`,
      q: `Draw all lines of symmetry on a regular ${POLY_NAMES[n]} (side ${side} ${u}). How many?`,
      a: String(n), note: `A regular ${n}-gon has ${n} lines of symmetry`,
      html: k => `<div class="hpair"><div class="svgwrap">${regPolySVG(n, { size: 84, symLines: k ? n : 0, keySym: true, interactive: !k, targetSym: n })}</div><div class="stack"><div class="small">Regular ${n}-gon (${side} ${u} sides)</div><div class="row"><span>Lines of symmetry:</span>${blank(k, String(n), "xs")}</div></div></div>`
    };
  });
  recItems(ctx, 1, it1);
  const s1 = sheet(ctx, 1, t, "Draw lines of symmetry", "Click the dots around each regular polygon to draw every line of symmetry, then write the total number of lines.",
    k => wpCells(numbered(it1.map(it => it.html(k))), ROWS3),
    [`<span class="svgwrap">${regPolySVG(4, { size: 54, symLines: 4, keySym: true })}</span><span>A square (4 sides) has <b>4</b> lines of symmetry; each splits it into 2 congruent halves.</span>`, "Regular n-gon has n lines of symmetry."], PB);

  // L2: Parametric symmetry & perimeter table (8 distinct regular polygons from 3..12)
  const s2List = ctx.rng.shuffle([3, 4, 5, 6, 7, 8, 9, 10, 11, 12]).slice(0, 8);
  const it2 = ctx.gen(8, (rng, idx) => {
    const n = s2List[idx], side = rng.int(2, 28), u = rng.pick(["cm", "in", "ft", "m"]);
    return {
      id: `mg4b2:${n}:${side}:${u}`,
      q: `Regular ${POLY_NAMES[n]} (side ${side} ${u}): lines of symmetry and perimeter?`,
      a: `${n} lines; P = ${n * side} ${u}`, note: `${n} sides → ${n} lines of symmetry`, n, side, u
    };
  });
  recItems(ctx, 2, it2);
  const s2 = sheet(ctx, 2, t, "Regular polygon symmetry rule", "Use the pattern for regular polygons (3 to 12 sides) to complete each row.",
    k => `<table class="tbl" style="width:100%;margin-top:6pt"><tr><th>Regular Polygon</th><th>Sides</th><th>One Side</th><th>Lines of Symmetry</th><th>Perimeter</th></tr>` +
      it2.map(it => `<tr><td>Regular ${POLY_NAMES[it.n]}</td><td>${it.n}</td><td>${it.side} ${it.u}</td><td>${blank(k, String(it.n), "xs")}</td><td>${blank(k, `${it.n * it.side} ${it.u}`, "s")}</td></tr>`).join("") +
      `</table>`,
    [`<span>Every regular polygon with <b>n</b> sides has exactly <b>n</b> lines of symmetry.</span>`, "Regular n-gon → n lines of symmetry."]);

  // L3: Parametric symmetry & congruent halves reasoning
  const it3 = ctx.gen(6, (rng, idx) => {
    const u = rng.pick(["cm", "in", "ft", "m"]);
    if (idx === 0) {
      const n = rng.int(3, 12), halfA = rng.int(8, 60), totA = 2 * halfA;
      return {
        id: `mg4b3:fold:${n}:${totA}:${u}`,
        q: `A regular ${POLY_NAMES[n]} with area ${totA} ${SQ_U[u]} is folded along a line of symmetry. How do the halves compare, and what is each half's area?`,
        a: `Congruent; ${halfA} ${SQ_U[u]}`, note: `${totA} ÷ 2 = ${halfA}`,
        html: k => cellbox(k, `A regular <b>${POLY_NAMES[n]}</b> (area <b>${totA} ${SQ_U[u]}</b>) is folded along a line of symmetry. Find each congruent half's area.`, "", `<div class="row"><span>Each half =</span>${blank(k, `${halfA} ${SQ_U[u]}`, "s")}</div>`, "A line of symmetry splits a shape into two congruent halves.")
      };
    }
    if (idx === 1) {
      const w = rng.int(3, 14), l = w + rng.int(3, 12);
      return {
        id: `mg4b3:rect:${w}:${l}:${u}`,
        q: `A ${w} ${u} by ${l} ${u} rectangle has 2 lines of symmetry, not 4. Why is a diagonal NOT a line of symmetry?`,
        a: "2 (diagonals do not fold corners onto each other)", note: "Vertical and horizontal midlines only.",
        html: k => cellbox(k, `A <b>${w} ${u} by ${l} ${u}</b> rectangle has only <b>2</b> lines of symmetry. Explain why a diagonal is NOT one.`, "", wline(k), "Folding along a diagonal misaligns corners when sides differ.")
      };
    }
    if (idx === 2) {
      const n = rng.int(3, 12);
      return {
        id: `mg4b3:sym2n:${n}`,
        q: `A regular polygon has ${n} lines of symmetry. How many sides does it have, and what is it called?`,
        a: `${n} sides (regular ${POLY_NAMES[n]})`, note: "",
        html: k => cellbox(k, `A regular polygon has <b>${n} lines of symmetry</b>. How many sides does it have, and what is it called?`, "", `<div class="row">${blank(k, `${n} sides (regular ${POLY_NAMES[n]})`, "l")}</div>`)
      };
    }
    if (idx === 3) {
      const n = rng.int(3, 12), side = rng.int(3, 25), P = n * side;
      return {
        id: `mg4b3:sp:${n}:${side}:${u}`,
        q: `A regular polygon has ${n} lines of symmetry and side length ${side} ${u}. What is its perimeter?`,
        a: `${P} ${u}`, note: `${n} sides × ${side} = ${P}`,
        html: k => wpBody(k, { text: `A regular polygon has <b>${n} lines of symmetry</b> and side length <b>${side} ${u}</b>. <b>What is its perimeter?</b>`, unit: u, ans: String(P), steps: `${n} × ${side} = ${P}` })
      };
    }
    if (idx === 4) {
      const n = rng.int(3, 12);
      const isTrue = rng.next() < 0.5;
      const shown = isTrue ? n : n + rng.pick([-2, -1, 1, 2]);
      if (shown < 1) return null;
      return {
        id: `mg4b3:tf:${n}:${shown}`,
        q: `True or False: A regular ${POLY_NAMES[n]} has ${shown} lines of symmetry.`,
        a: isTrue ? "True" : "False", note: `A regular ${n}-gon has exactly ${n} lines of symmetry.`,
        html: k => cellbox(k, `<b>True or False:</b> A regular <b>${POLY_NAMES[n]}</b> has <b>${shown}</b> lines of symmetry.`, `<div class="row">${words(k, ["True", "False"], isTrue ? 0 : 1)}</div>`, "", `A regular ${n}-gon has ${n} lines of symmetry.`)
      };
    }
    const shapes = [
      ["Equilateral triangle", 3], ["Isosceles (non-equilateral) triangle", 1],
      ["Scalene triangle", 0], ["Square", 4], ["Non-square rectangle", 2],
      ["Regular pentagon", 5], ["Regular hexagon", 6], ["Regular octagon", 8],
      ["Regular decagon", 10], ["Regular dodecagon", 12]
    ];
    const [sh1, sh2] = rng.shuffle(shapes).slice(0, 2);
    return {
      id: `mg4b3:cmp:${sh1[0]}:${sh2[0]}`,
      q: `Compare lines of symmetry: ${sh1[0]} vs. ${sh2[0]}.`,
      a: `${sh1[1]} vs. ${sh2[1]}`, note: "",
      html: k => cellbox(k, `Write the number of lines of symmetry for each:`, `<div class="row"><span>${sh1[0]}:</span>${blank(k, String(sh1[1]), "xs")}<span>${sh2[0]}:</span>${blank(k, String(sh2[1]), "xs")}</div>`)
    };
  });
  recItems(ctx, 3, it3, true);
  const s3 = sheet(ctx, 3, t, "Symmetry and congruent halves", "Explain how lines of symmetry divide figures into congruent parts.",
    k => wpCells(lettered(it3.map(it => it.html(k))), ROWS3),
    [`<span>A line of symmetry divides a shape into <b>two congruent parts</b> that fold onto each other exactly.</span>`, "Symmetry → two congruent parts."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "6.MG.4.b", strand: "MG", title: "Lines of Symmetry", levels: ["Draw lines of symmetry", "Regular polygon symmetry rule", "Symmetry and congruent halves"], build: buildMG4b });

// ---------------------------------------------------------------- 6.MG.4.c  Congruence of segments, angles, polygons
function buildMG4c(ctx) {
  const t = "Congruent Segments, Angles, and Polygons";
  const segNames = ["AB", "CD", "EF", "GH", "JK", "LM", "MN", "PQ", "RS", "TV", "WX", "YZ"];
  const angLetters = "ABCDEFGHJKLMNPQRSTUVWXYZ".split("");

  // L1: 8 parametric Yes/No segment & angle congruence checks
  const l1Spec = ctx.rng.shuffle([
    { k: "seg", y: true }, { k: "seg", y: false }, { k: "seg", y: true }, { k: "seg", y: false },
    { k: "ang", y: true }, { k: "ang", y: false }, { k: "ang", y: true }, { k: "ang", y: false }
  ]);
  const it1 = ctx.gen(8, (rng, idx) => {
    const { k, y } = l1Spec[idx];
    if (k === "seg") {
      const [s1, s2] = rng.shuffle(segNames).slice(0, 2);
      if (y && rng.next() < 0.25) {
        const conv = rng.pick([
          ["12 in", "1 ft"], ["24 in", "2 ft"], ["36 in", "3 ft"],
          ["100 cm", "1 m"], ["200 cm", "2 m"], ["10 mm", "1 cm"],
          ["3 ft", "1 yd"], ["6 ft", "2 yd"], ["30 mm", "3 cm"]
        ]);
        return {
          id: `mg4c1:sc:${s1}:${s2}:${conv[0]}`,
          q: `Segment ${s1} is ${conv[0]}. Segment ${s2} is ${conv[1]}. Are they congruent?`,
          a: "Yes", note: `${conv[0]} = ${conv[1]}`
        };
      }
      const u = rng.pick(UNITS_LIN);
      const a = rng.int(2, 30) + (rng.next() < 0.25 ? 0.5 : 0);
      const b = y ? a : a + rng.pick([0.5, 1, 2, 3, 4]);
      return {
        id: `mg4c1:s:${s1}:${s2}:${a}:${b}:${u}`,
        q: `Segment ${s1} is ${a} ${u} long. Segment ${s2} is ${b} ${u} long. Are they congruent?`,
        a: y ? "Yes" : "No", note: y ? `Same length (${a} ${u})` : `${a} ${u} ≠ ${b} ${u}`
      };
    }
    const [a1, a2] = rng.shuffle(angLetters).slice(0, 2);
    if (y && rng.next() < 0.2) {
      return {
        id: `mg4c1:rt:${a1}:${a2}`,
        q: `Angle ${a1} is a right angle. Angle ${a2} measures 90°. Are they congruent?`,
        a: "Yes", note: "Both measure 90°"
      };
    }
    const d1 = rng.int(20, 155);
    const d2 = y ? d1 : Math.min(175, d1 + rng.pick([5, 10, 15, 20, 25]));
    return {
      id: `mg4c1:a:${a1}:${a2}:${d1}:${d2}`,
      q: `Angle ${a1} measures ${d1}°. Angle ${a2} measures ${d2}°. Are they congruent?`,
      a: y ? "Yes" : "No", note: y ? `Same measure (${d1}°)` : `${d1}° ≠ ${d2}°`
    };
  });
  recItems(ctx, 1, it1);
  const s1 = sheet(ctx, 1, t, "Segments and angles", "Congruent figures have the exact same size and shape (symbol: ≅). Circle Yes or No for each pair.",
    k => `<div class="qrows">${it1.map((it, i) => `<div class="mrow"><span class="qn">${i + 1})</span><span class="mt">${it.q}</span>${words(k, ["Yes", "No"], it.a === "Yes" ? 0 : 1)}</div>`).join("")}</div>`,
    [`<span>Segments are congruent (≅) if they have the same <b>length</b>. Angles are congruent if they have the same <b>degree measure</b>.</span>`, "Congruent = exact same measure."]);

  // L2: Parametric congruence notation & corresponding parts (12+ letter sets, varied sides/angles)
  const qs2 = ctx.gen(6, (rng, idx) => {
    const [t1, t2] = rng.pick(TRI_LETTER_PAIRS);
    const [q1, q2] = rng.pick(QUAD_LETTER_PAIRS);
    const u = rng.pick(["cm", "in", "m", "ft"]);
    if (idx === 0) {
      const si = rng.int(0, 2);
      const sA = t1[si] + t1[(si + 1) % 3], sB = t2[si] + t2[(si + 1) % 3];
      return {
        id: `mg4c2:0:${t1}:${t2}:${si}`,
        q: `If △${t1} ≅ △${t2}, which side corresponds to side ${sA}?`,
        a: `side ${sB}`, note: `Match vertex order: ${t1[si]}→${t2[si]}, ${t1[(si + 1) % 3]}→${t2[(si + 1) % 3]}`
      };
    }
    if (idx === 1) {
      const ai = rng.int(0, 2);
      return {
        id: `mg4c2:1:${t1}:${t2}:${ai}`,
        q: `If △${t1} ≅ △${t2}, which angle corresponds to ∠${t1[ai]}?`,
        a: `∠${t2[ai]}`, note: `Vertex ${ai + 1} matches vertex ${ai + 1}`
      };
    }
    if (idx === 2) {
      const si = rng.int(0, 2), len = rng.int(3, 28);
      const sA = t1[si] + t1[(si + 1) % 3], sB = t2[si] + t2[(si + 1) % 3];
      return {
        id: `mg4c2:2:${t1}:${t2}:${si}:${len}:${u}`,
        q: `If △${t1} ≅ △${t2} and ${sA} = ${len} ${u}, what is ${sB}?`,
        a: `${len} ${u}`, note: "Corresponding sides of congruent polygons are equal"
      };
    }
    if (idx === 3) {
      const ai = rng.int(0, 2), deg = rng.int(25, 135);
      return {
        id: `mg4c2:3:${t1}:${t2}:${ai}:${deg}`,
        q: `If △${t1} ≅ △${t2} and m∠${t1[ai]} = ${deg}°, what is m∠${t2[ai]}?`,
        a: `${deg}°`, note: "Corresponding angles are congruent"
      };
    }
    if (idx === 4) {
      const si = rng.int(0, 3), len = rng.int(4, 28);
      const sA = q1[si] + q1[(si + 1) % 4], sB = q2[si] + q2[(si + 1) % 4];
      return {
        id: `mg4c2:4:${q1}:${q2}:${si}:${len}:${u}`,
        q: `If ${q1} ≅ ${q2} and ${sA} = ${len} ${u}, what is ${sB}?`,
        a: `${len} ${u}`, note: `${sA} corresponds to ${sB}`
      };
    }
    const ai = rng.int(0, 3), deg = rng.int(30, 145);
    return {
      id: `mg4c2:5:${q1}:${q2}:${ai}:${deg}`,
      q: `If ${q1} ≅ ${q2} and m∠${q1[ai]} = ${deg}°, what is m∠${q2[ai]}?`,
      a: `${deg}°`, note: `∠${q1[ai]} corresponds to ∠${q2[ai]}`
    };
  });
  recItems(ctx, 2, qs2);
  const s2 = sheet(ctx, 2, t, "Congruence notation and markings", "Use the congruence symbol (≅) and corresponding parts to answer each question.",
    k => `<div class="qrows">${qs2.map((x, i) => `<div class="mrow"><span class="qn">${i + 1})</span><span class="mt">${x.q}</span>${blank(k, x.a, "m")}</div>`).join("")}</div>`,
    [`<span>In <b>△ABC ≅ △DEF</b>, order matters: A matches D, B matches E, and C matches F.</span>`, "Match corresponding vertices in order."]);

  // L3: Parametric corresponding parts, statements, tick/arc markings, and rigid motion reasoning
  const it3 = ctx.gen(6, (rng, idx) => {
    const u = rng.pick(["cm", "in", "m", "ft"]);
    if (idx === 0) {
      const [q1, q2] = rng.pick(QUAD_LETTER_PAIRS);
      const si = rng.int(0, 3), ai = rng.int(0, 3);
      const len = rng.int(4, 28), deg = rng.int(35, 140);
      const sA = q1[si] + q1[(si + 1) % 4], sB = q2[si] + q2[(si + 1) % 4];
      return {
        id: `mg4c3:0:${q1}:${q2}:${si}:${ai}:${len}:${deg}:${u}`,
        q: `${q1} ≅ ${q2}. If ${sA} = ${len} ${u} and m∠${q1[ai]} = ${deg}°, find ${sB} and m∠${q2[ai]}.`,
        a: `${sB} = ${len} ${u}; m∠${q2[ai]} = ${deg}°`, note: "Match vertex positions",
        html: k => cellbox(k, `<b>${q1} ≅ ${q2}</b>. If <b>${sA} = ${len} ${u}</b> and <b>m∠${q1[ai]} = ${deg}°</b>, find <b>${sB}</b> and <b>m∠${q2[ai]}</b>.`, "", `<div class="row"><span>${sB} =</span>${blank(k, `${len} ${u}`, "xs")}<span>m∠${q2[ai]} =</span>${blank(k, `${deg}°`, "xs")}</div>`)
      };
    }
    if (idx === 1) {
      const [t1, t2] = rng.pick(TRI_LETTER_PAIRS);
      const [a, , b, c] = rng.pick(EXACT_TRIS);
      const P = fmtDec(a + b + c);
      return {
        id: `mg4c3:1:${t1}:${t2}:${P}:${u}`,
        q: `△${t1} ≅ △${t2}. The perimeter of △${t1} is ${P} ${u}. What is the perimeter of △${t2}?`,
        a: `${P} ${u}`, note: "Congruent polygons have identical side lengths and perimeters.",
        html: k => wpBody(k, { text: `<b>△${t1} ≅ △${t2}</b>. The perimeter of △${t1} is <b>${P} ${u}</b>. <b>What is the perimeter of △${t2}?</b>`, unit: u, ans: P, steps: "Congruent polygons have equal perimeters." })
      };
    }
    if (idx === 2) {
      const useQuad = rng.next() < 0.5;
      if (useQuad) {
        const [q1, q2] = rng.pick(QUAD_LETTER_PAIRS);
        return {
          id: `mg4c3:2q:${q1}:${q2}`,
          q: `Quadrilaterals ${q1} and ${q2} match ${q1[0]}→${q2[0]}, ${q1[1]}→${q2[1]}, ${q1[2]}→${q2[2]}, ${q1[3]}→${q2[3]}. Write the congruence statement.`,
          a: `${q1} ≅ ${q2}`, note: "",
          html: k => cellbox(k, `Quadrilaterals ${q1} and ${q2} match ${q1[0]}→${q2[0]}, ${q1[1]}→${q2[1]}, ${q1[2]}→${q2[2]}, ${q1[3]}→${q2[3]}. Write the congruence statement.`, "", `<div class="row">${blank(k, `${q1} ≅ ${q2}`, "m")}</div>`)
        };
      }
      const [t1, t2] = rng.pick(TRI_LETTER_PAIRS);
      return {
        id: `mg4c3:2t:${t1}:${t2}`,
        q: `Triangles ${t1} and ${t2} match ${t1[0]}→${t2[0]}, ${t1[1]}→${t2[1]}, ${t1[2]}→${t2[2]}. Write the congruence statement.`,
        a: `△${t1} ≅ △${t2}`, note: "",
        html: k => cellbox(k, `Triangles ${t1} and ${t2} match ${t1[0]}→${t2[0]}, ${t1[1]}→${t2[1]}, ${t1[2]}→${t2[2]}. Write the congruence statement.`, "", `<div class="row">${blank(k, `△${t1} ≅ △${t2}`, "m")}</div>`)
      };
    }
    if (idx === 3) {
      const isAng = rng.next() < 0.5;
      if (isAng) {
        const deg = rng.int(22, 152), mkCnt = rng.pick(["single", "double"]);
        return {
          id: `mg4c3:3a:${mkCnt}:${deg}`,
          q: `Two angles both have a ${mkCnt} arc mark. One measures ${deg}°. What does the other measure?`,
          a: `${deg}°`, note: "Matching arc marks show congruent angles",
          html: k => cellbox(k, `Two angles in a polygon both have a <b>${mkCnt} arc mark</b>. One measures <b>${deg}°</b>. Find the other angle.`, "", `<div class="row">${blank(k, `${deg}°`, "xs")}</div>`)
        };
      }
      const len = rng.int(3, 28), mkCnt = rng.pick(["single", "double"]);
      return {
        id: `mg4c3:3s:${mkCnt}:${len}:${u}`,
        q: `Two sides both have a ${mkCnt} tick mark. One is ${len} ${u} long. How long is the other side?`,
        a: `${len} ${u}`, note: "Matching tick marks show congruent sides",
        html: k => cellbox(k, `Two sides of a polygon both have a <b>${mkCnt} tick mark</b>. One is <b>${len} ${u}</b>. Find the other side.`, "", `<div class="row">${blank(k, `${len} ${u}`, "xs")}</div>`)
      };
    }
    if (idx === 4) {
      const [a, , b, c] = rng.pick(EXACT_TRIS);
      const move = rng.pick(["rotated 90° and flipped", "reflected and slid", "turned upside down"]);
      return {
        id: `mg4c3:4:${a}:${b}:${c}:${move}:${u}`,
        q: `A triangle with sides ${a}, ${b}, ${c} ${u} is ${move}. Is the new triangle still congruent? Explain.`,
        a: "Yes", note: "Sliding, turning, or flipping preserves side lengths and angles.",
        html: k => cellbox(k, `A triangle (sides <b>${a}, ${b}, ${c} ${u}</b>) is <b>${move}</b>. Is it still congruent? Explain.`, `<div class="row">${words(k, ["Yes", "No"], 0)}</div>`, wline(k), "Turning or flipping keeps all side lengths and angles equal.")
      };
    }
    const s = rng.int(3, 14), kMult = rng.pick([2, 3]);
    const shape = rng.pick(["square", "regular pentagon", "regular hexagon", "equilateral triangle"]);
    return {
      id: `mg4c3:5:${shape}:${s}:${kMult}:${u}`,
      q: `A ${shape}'s side length grows from ${s} ${u} to ${s * kMult} ${u}. Are the two ${shape}s congruent? Explain.`,
      a: "No", note: "Same shape, different size → not congruent.",
      html: k => cellbox(k, `A ${shape}'s side length grows from <b>${s} ${u}</b> to <b>${s * kMult} ${u}</b>. Are the two figures congruent? Explain.`, `<div class="row">${words(k, ["Yes", "No"], 1)}</div>`, wline(k), "Congruent shapes must have the same size AND shape.")
    };
  });
  recItems(ctx, 3, it3, true);
  const s3 = sheet(ctx, 3, t, "Corresponding parts and properties", "Use congruence properties to find missing measures and justify answers.",
    k => wpCells(lettered(it3.map(it => it.html(k))), ROWS3),
    [`<span>Congruent polygons have congruent corresponding sides, congruent corresponding angles, and equal perimeters.</span>`, "Matching sides, angles, and perimeters are equal."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "6.MG.4.c", strand: "MG", title: "Congruent Segments, Angles, and Polygons", levels: ["Segments and angles", "Congruence notation and markings", "Corresponding parts and properties"], build: buildMG4c });

// ---------------------------------------------------------------- 6.MG.4.d  Congruent vs noncongruent polygons from side/angle measures
function buildMG4d(ctx) {
  const t = "Congruent or Noncongruent Polygons?";

  // L1: 6 parametric Yes/No polygon comparisons
  const l1Spec = ctx.rng.shuffle([
    { t: "tri", y: true }, { t: "tri", y: false }, { t: "rect", y: true },
    { t: "reg", y: true }, { t: "reg", y: false }, { t: "sqrect", y: false }
  ]);
  const it1 = ctx.gen(6, (rng, idx) => {
    const { t: kind, y } = l1Spec[idx];
    const u = rng.pick(["cm", "in", "ft", "m"]);
    if (kind === "tri") {
      const [a, , b, c] = rng.pick(EXACT_TRIS);
      const s2 = y ? rng.shuffle([a, b, c]) : [a, b, c + rng.pick([1, 2])];
      if (!y && s2[0] + s2[1] <= s2[2]) return null;
      const s = `Triangle A has sides ${a}, ${b}, ${c} ${u}. Triangle B has sides ${s2.join(", ")} ${u}.`;
      return { id: `mg4d1:tri:${a}:${b}:${c}:${s2.join(",")}:${u}`, q: `${s} Congruent?`, s, a: y ? "Yes" : "No", note: y ? "Same three side lengths" : "Side lengths do not match" };
    }
    if (kind === "rect") {
      const w = rng.int(3, 18), l = w + rng.int(2, 12);
      const s = `Rectangle P is ${w} ${u} by ${l} ${u}. Rectangle Q is ${l} ${u} by ${w} ${u}.`;
      return { id: `mg4d1:rect:${w}:${l}:${u}`, q: `${s} Congruent?`, s, a: "Yes", note: `Rotated rectangle: sides ${w}, ${l}, ${w}, ${l}` };
    }
    if (kind === "reg") {
      const n = rng.int(3, 12), side1 = rng.int(3, 25);
      const side2 = y ? side1 : side1 + rng.int(1, 6);
      const s = y ? `Two regular ${POLY_NAMES[n]}s each have side length ${side1} ${u}.`
                  : `Regular ${POLY_NAMES[n]} A has side ${side1} ${u}. Regular ${POLY_NAMES[n]} B has side ${side2} ${u}.`;
      return { id: `mg4d1:reg:${n}:${side1}:${side2}:${u}`, q: `${s} Congruent?`, s, a: y ? "Yes" : "No", note: y ? `Same side (${side1} ${u}) & equal angles` : `Different sizes (${side1} ≠ ${side2})` };
    }
    const side = rng.int(3, 18), l = side + rng.int(2, 10);
    const s = `Square A has side ${side} ${u}. Rectangle B is ${side} ${u} by ${l} ${u}.`;
    return { id: `mg4d1:sqr:${side}:${l}:${u}`, q: `${s} Congruent?`, s, a: "No", note: `${side}×${side} vs ${side}×${l}` };
  });
  recItems(ctx, 1, it1);
  const s1 = sheet(ctx, 1, t, "Check side measures", "Determine whether each pair of polygons is congruent (Yes) or noncongruent (No).",
    k => `<div class="qrows">${it1.map((it, i) => `<div class="mrow"><span class="qn">${i + 1})</span><span class="mt">${it.s}</span>${words(k, ["Yes", "No"], it.a === "Yes" ? 0 : 1)}</div>`).join("")}</div>`,
    [`<span>Turning or flipping a polygon keeps it <b>congruent</b>: a 4 × 7 rectangle is congruent to a 7 × 4 rectangle.</span>`, "Same side lengths & angles → congruent."]);

  // L2: Parametric sides-AND-angles checks (Congruent / Noncongruent / Cannot tell)
  const sameAreaRects = [
    [2, 6, 3, 4], [2, 9, 3, 6], [2, 12, 3, 8], [3, 8, 4, 6], [2, 12, 4, 6],
    [3, 10, 5, 6], [2, 18, 4, 9], [3, 12, 4, 9], [4, 10, 5, 8], [4, 12, 6, 8],
    [3, 16, 6, 8], [2, 15, 5, 6], [4, 15, 6, 10], [5, 12, 6, 10], [3, 14, 6, 7],
    [4, 14, 7, 8], [2, 20, 4, 10], [3, 20, 5, 12], [4, 18, 6, 12], [6, 12, 8, 9]
  ];
  const l2Ord = ctx.rng.shuffle([0, 1, 2, 3, 4, 5]);
  const it2 = ctx.gen(6, (rng, idx) => {
    const tp = l2Ord[idx];
    const u = rng.pick(["cm", "in", "ft", "m"]);
    let s, a, n, id;
    if (tp === 0) {
      const side = rng.int(3, 20), ang = rng.pick([45, 50, 55, 60, 65, 70, 75]);
      s = `Square A has sides ${side} ${u} (90° angles). Rhombus B has sides ${side} ${u} (${ang}°, ${180 - ang}° angles).`;
      a = "Noncongruent"; n = "Same side lengths, but different angles"; id = `mg4d2:0:${side}:${ang}:${u}`;
    } else if (tp === 1) {
      const a1 = rng.int(4, 16), b1 = a1 + rng.int(2, 10), ang = rng.pick([50, 55, 60, 65, 70, 75, 80]);
      const match = rng.next() < 0.7;
      const ang2 = match ? ang : ang + 10;
      s = `Parallelogram A has sides ${a1} & ${b1} ${u} (${ang}°, ${180 - ang}°). Parallelogram B has sides ${a1} & ${b1} ${u} (${ang2}°, ${180 - ang2}°).`;
      a = match ? "Congruent" : "Noncongruent"; n = match ? "Matching sides and matching angles" : "Different angle measures";
      id = `mg4d2:1:${a1}:${b1}:${ang}:${ang2}:${u}`;
    } else if (tp === 2) {
      const sides = rng.pick([3, 5, 6, 8, 10]), side = rng.int(3, 18);
      const match = rng.next() < 0.7;
      const side2 = match ? side : side + rng.pick([1, 2]);
      s = `Regular ${POLY_NAMES[sides]} A has perimeter ${sides * side} ${u}. Regular ${POLY_NAMES[sides]} B has side ${side2} ${u}.`;
      a = match ? "Congruent" : "Noncongruent"; n = `${sides * side} ÷ ${sides} = ${side} ${u}`;
      id = `mg4d2:2:${sides}:${side}:${side2}:${u}`;
    } else if (tp === 3) {
      const side = rng.int(3, 14), match = rng.next() < 0.7;
      const pSide = match ? side : side + rng.pick([1, 2]);
      s = `Square P has area ${side * side} ${SQ_U[u]}. Square Q has perimeter ${4 * pSide} ${u}.`;
      a = match ? "Congruent" : "Noncongruent"; n = `Sides are ${side} ${u} vs ${pSide} ${u}`;
      id = `mg4d2:3:${side}:${pSide}:${u}`;
    } else if (tp === 4) {
      const [w1, l1, w2, l2] = rng.pick(sameAreaRects);
      s = `Rectangle R is ${w1} ${u} by ${l1} ${u} (area ${w1 * l1}). Rectangle S is ${w2} ${u} by ${l2} ${u} (area ${w2 * l2}).`;
      a = "Noncongruent"; n = "Same area, but different side lengths!";
      id = `mg4d2:4:${w1}:${l1}:${w2}:${l2}:${u}`;
    } else {
      const a1 = rng.int(35, 70), a2 = rng.int(40, 80), a3 = 180 - a1 - a2;
      if (a3 < 25) return null;
      s = `Two triangles both have angles ${a1}°, ${a2}°, and ${a3}° (no side lengths given).`;
      a = "Cannot tell"; n = "Same angles alone could be different sizes";
      id = `mg4d2:5:${a1}:${a2}:${a3}`;
    }
    return {
      id, q: `${s} Congruent, Noncongruent, or Cannot tell?`, a, note: n,
      html: k => cellbox(k, s, `<div class="row">${words(k, ["Congruent", "Noncongruent", "Cannot tell"], ["Congruent", "Noncongruent", "Cannot tell"].indexOf(a))}</div>`, "", n)
    };
  });
  recItems(ctx, 2, it2);
  const s2 = sheet(ctx, 2, t, "Sides AND angles matter", "Check BOTH side lengths and angle measures. Circle Congruent, Noncongruent, or Cannot tell.",
    k => wpCells(numbered(it2.map(it => it.html(k))), ROWS3),
    [`<span>Same area (3×8 vs 4×6) or same angles alone does <b>NOT</b> guarantee congruence!</span>`, "Must match both sides AND angles."], PB);

  // L3: Parametric congruence justifications
  const it3 = ctx.gen(6, (rng, idx) => {
    const u = rng.pick(["cm", "in", "ft", "m"]);
    if (idx === 0) {
      const halfP = rng.int(7, 22), P = 2 * halfP;
      const w1 = 2, l1 = halfP - w1, w2 = 3, l2 = halfP - w2;
      return {
        id: `mg4d3:0:${P}:${u}`,
        q: `Give side lengths for two noncongruent rectangles that both have perimeter ${P} ${u}.`,
        a: `Example: ${w1}×${l1} and ${w2}×${l2} ${u}`, note: `Both have P = ${P} ${u}`,
        html: k => cellbox(k, `Give side lengths for <b>two noncongruent rectangles</b> that both have perimeter <b>${P} ${u}</b>.`, "", `<div class="row">${blank(k, `Example: ${w1}×${l1} and ${w2}×${l2} ${u}`, "l")}</div>`)
      };
    }
    if (idx === 1) {
      const n = rng.pick([3, 5, 6, 8, 10]), s1 = rng.int(3, 18), same = rng.next() < 0.65;
      const s2 = same ? s1 : s1 + rng.pick([1, 2]);
      return {
        id: `mg4d3:1:${n}:${s1}:${s2}:${u}`,
        q: `Regular ${POLY_NAMES[n]} A has perimeter ${n * s1} ${u}. Regular ${POLY_NAMES[n]} B has side ${s2} ${u}. Congruent?`,
        a: same ? `Yes (both have ${s1} ${u} sides)` : `No (${s1} ${u} ≠ ${s2} ${u})`, note: `${n * s1} ÷ ${n} = ${s1} ${u}`,
        html: k => wpBody(k, { text: `Regular ${POLY_NAMES[n]} A has perimeter <b>${n * s1} ${u}</b>. Regular ${POLY_NAMES[n]} B has side <b>${s2} ${u}</b>. <b>Congruent?</b>`, ans: same ? "Yes" : "No", steps: `${n * s1} ÷ ${n} = ${s1} ${u} ${same ? "=" : "≠"} ${s2} ${u}` })
      };
    }
    if (idx === 2) {
      const s = rng.int(3, 14), same = rng.next() < 0.65;
      const s2 = same ? s : s + rng.pick([1, 2]);
      return {
        id: `mg4d3:2:${s}:${s2}:${u}`,
        q: `Square A has area ${s * s} ${SQ_U[u]}. Square B has perimeter ${4 * s2} ${u}. Congruent?`,
        a: same ? `Yes (both have ${s} ${u} sides)` : `No (${s} ${u} ≠ ${s2} ${u})`, note: `A: side ${s}; B: ${4 * s2}÷4 = ${s2}`,
        html: k => wpBody(k, { text: `Square A has area <b>${s * s} ${SQ_U[u]}</b>. Square B has perimeter <b>${4 * s2} ${u}</b>. <b>Are they congruent?</b>`, ans: same ? "Yes" : "No", steps: `Side A = ${s} ${u}; Side B = ${s2} ${u}` })
      };
    }
    if (idx === 3) {
      const a = rng.int(4, 15), b = a + rng.int(2, Math.min(8, a - 1));
      return {
        id: `mg4d3:3:${a}:${b}:${u}`,
        q: `Triangle 1 has sides ${a}, ${a}, ${b} ${u}. Triangle 2 has sides ${a}, ${b}, ${b} ${u}. Congruent?`,
        a: "No", note: `One has two ${a}s; the other has two ${b}s.`,
        html: k => cellbox(k, `Triangle 1 has sides <b>${a}, ${a}, ${b} ${u}</b>. Triangle 2 has sides <b>${a}, ${b}, ${b} ${u}</b>. Are they congruent?`, `<div class="row">${words(k, ["Yes", "No"], 1)}</div>`, "", "Side lengths do not match.")
      };
    }
    if (idx === 4) {
      const a1 = rng.int(35, 70), a2 = rng.int(40, 75), a3 = 180 - a1 - a2;
      if (a3 < 25) return null;
      return {
        id: `mg4d3:4:${a1}:${a2}:${a3}`,
        q: `Two triangles both have angles ${a1}°, ${a2}°, ${a3}°. Explain why they might be noncongruent.`,
        a: "Their side lengths could be different.", note: "Same angles alone can be different sizes.",
        html: k => cellbox(k, `Two triangles both have angles <b>${a1}°, ${a2}°, ${a3}°</b>. Explain why they might be <b>noncongruent</b>.`, "", wline(k), "One could be scaled larger than the other (different side lengths).")
      };
    }
    const [n1, n2] = rng.shuffle([3, 4, 5, 6, 7, 8, 9, 10]).slice(0, 2);
    return {
      id: `mg4d3:5:${n1}:${n2}`,
      q: `Can a ${POLY_NAMES[n1]} (${n1} sides) ever be congruent to a ${POLY_NAMES[n2]} (${n2} sides)? Explain.`,
      a: "No (different number of sides)", note: "",
      html: k => cellbox(k, `Can a <b>${POLY_NAMES[n1]}</b> (${n1} sides) ever be congruent to a <b>${POLY_NAMES[n2]}</b> (${n2} sides)? Explain.`, `<div class="row">${words(k, ["Yes", "No"], 1)}</div>`, wline(k), "Congruent polygons must have the same number of sides.")
    };
  });
  recItems(ctx, 3, it3, true);
  const s3 = sheet(ctx, 3, t, "Justify congruence", "Explain your reasoning using side lengths, angle measures, perimeters, and areas.",
    k => wpCells(lettered(it3.map(it => it.html(k))), ROWS3),
    [`<span>To be congruent, two polygons must match in every corresponding side length AND every corresponding angle.</span>`, "All corresponding sides & angles must match."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "6.MG.4.d", strand: "MG", title: "Congruent or Noncongruent Polygons?", levels: ["Check side measures", "Sides AND angles matter", "Justify congruence"], build: buildMG4d });

// ---------------------------------------------------------------- 6.MG.4  Parent Review
function buildMG4(ctx) {
  const segNames = ["AB", "CD", "EF", "GH", "JK", "LM", "PQ", "RS", "WX", "YZ"];
  const mk = (lvl) => ctx.gen(6, (rng, idx) => {
    const u = rng.pick(["cm", "in", "ft", "m"]);
    if (idx === 0) {
      const n = rng.int(3, 10), side = rng.int(3, 22);
      return {
        id: `mg4r${lvl}:0:${n}:${side}:${u}`,
        q: `Name this regular ${n}-sided polygon (each side ${side} ${u}).`,
        a: `regular ${POLY_NAMES[n]}`, note: "",
        html: k => `<div class="hpair"><div class="svgwrap">${regPolySVG(n, { size: 74, tickMarks: true })}</div><div class="stack"><div class="small">Name (${side} ${u} sides):</div><div class="row">${blank(k, `regular ${POLY_NAMES[n]}`, "m")}</div></div></div>`
      };
    }
    if (idx === 1) {
      const n = rng.int(3, 12);
      const askSides = rng.next() < 0.4;
      if (askSides) {
        return {
          id: `mg4r${lvl}:1b:${n}`,
          q: `A regular polygon has ${n} lines of symmetry. What is it called?`,
          a: `regular ${POLY_NAMES[n]}`, note: `${n} lines → ${n} sides`,
          html: k => cellbox(k, `A regular polygon has <b>${n} lines of symmetry</b>. Name the polygon.`, "", `<div class="row">${blank(k, `regular ${POLY_NAMES[n]}`, "m")}</div>`)
        };
      }
      return {
        id: `mg4r${lvl}:1a:${n}`,
        q: `How many lines of symmetry does a regular ${POLY_NAMES[n]} have?`,
        a: String(n), note: "",
        html: k => cellbox(k, `How many <b>lines of symmetry</b> does a regular <b>${POLY_NAMES[n]}</b> have?`, "", `<div class="row">${blank(k, String(n), "xs")}</div>`)
      };
    }
    if (idx === 2) {
      const [s1, s2] = rng.shuffle(segNames).slice(0, 2);
      const same = rng.next() < 0.55;
      const a = rng.int(3, 26), b = same ? a : a + rng.int(1, 5);
      return {
        id: `mg4r${lvl}:2:${s1}:${s2}:${a}:${b}:${u}`,
        q: `Segment ${s1} = ${a} ${u} and Segment ${s2} = ${b} ${u}. Congruent?`,
        a: same ? "Yes" : "No", note: "",
        html: k => cellbox(k, `Segment ${s1} = <b>${a} ${u}</b> and Segment ${s2} = <b>${b} ${u}</b>. Are they congruent?`, `<div class="row">${words(k, ["Yes", "No"], same ? 0 : 1)}</div>`)
      };
    }
    if (idx === 3) {
      const [t1, t2] = rng.pick(TRI_LETTER_PAIRS);
      const askAng = rng.next() < 0.55;
      if (askAng) {
        const ai = rng.int(0, 2), deg = rng.int(28, 138);
        return {
          id: `mg4r${lvl}:3a:${t1}:${t2}:${ai}:${deg}`,
          q: `If △${t1} ≅ △${t2} and m∠${t1[ai]} = ${deg}°, what is m∠${t2[ai]}?`,
          a: `${deg}°`, note: "",
          html: k => cellbox(k, `If <b>△${t1} ≅ △${t2}</b> and <b>m∠${t1[ai]} = ${deg}°</b>, what is <b>m∠${t2[ai]}</b>?`, "", `<div class="row">${blank(k, `${deg}°`, "xs")}</div>`)
        };
      }
      const si = rng.int(0, 2), len = rng.int(4, 26);
      const sA = t1[si] + t1[(si + 1) % 3], sB = t2[si] + t2[(si + 1) % 3];
      return {
        id: `mg4r${lvl}:3s:${t1}:${t2}:${si}:${len}:${u}`,
        q: `If △${t1} ≅ △${t2} and ${sA} = ${len} ${u}, what is ${sB}?`,
        a: `${len} ${u}`, note: "",
        html: k => cellbox(k, `If <b>△${t1} ≅ △${t2}</b> and <b>${sA} = ${len} ${u}</b>, what is <b>${sB}</b>?`, "", `<div class="row">${blank(k, `${len} ${u}`, "xs")}</div>`)
      };
    }
    if (idx === 4) {
      const same = rng.next() < 0.55;
      const w = rng.int(3, 16), l = w + rng.int(2, 10);
      const l2 = same ? l : l + rng.int(1, 4);
      return {
        id: `mg4r${lvl}:4:${w}:${l}:${l2}:${u}`,
        q: `Rectangle A is ${w}×${l} ${u}; Rectangle B is ${l2}×${w} ${u}. Congruent?`,
        a: same ? "Yes" : "No", note: "",
        html: k => cellbox(k, `Rectangle A is <b>${w} ${u} by ${l} ${u}</b>. Rectangle B is <b>${l2} ${u} by ${w} ${u}</b>. Are they congruent?`, `<div class="row">${words(k, ["Yes", "No"], same ? 0 : 1)}</div>`)
      };
    }
    const n = rng.int(3, 12), s = rng.int(3, 24);
    const askP = rng.next() < 0.4;
    if (askP) {
      return {
        id: `mg4r${lvl}:5p:${n}:${s}:${u}`,
        q: `Regular ${POLY_NAMES[n]} has side length ${s} ${u}. Perimeter?`,
        a: `${n * s} ${u}`, note: `${n} × ${s} = ${n * s}`,
        html: k => wpBody(k, { text: `A regular <b>${POLY_NAMES[n]}</b> has side length <b>${s} ${u}</b>. <b>What is its perimeter?</b>`, unit: u, ans: String(n * s) })
      };
    }
    return {
      id: `mg4r${lvl}:5s:${n}:${s}:${u}`,
      q: `Regular ${POLY_NAMES[n]} has perimeter ${n * s} ${u}. Length of each side?`,
      a: `${s} ${u}`, note: `${n * s} ÷ ${n} = ${s}`,
      html: k => wpBody(k, { text: `A regular <b>${POLY_NAMES[n]}</b> has perimeter <b>${n * s} ${u}</b>. <b>How long is each side?</b>`, unit: u, ans: String(s) })
    };
  });
  return buildReview(ctx, "Congruence and Symmetry Review", ["Mixed review", "Mixed review", "Mixed review"],
    ["Mixed review of SOL 6.MG.4 (regular polygons, symmetry, and congruence).", "Mixed review of SOL 6.MG.4. Show your work.", "Mixed review of SOL 6.MG.4. Solve and justify."],
    [[`<span>A regular n-gon has n equal sides, n equal angles, and n lines of symmetry.</span>`, "Regular n-gon → n lines of symmetry."],
     [`<span>Congruent (≅) means exact same size and exact same shape.</span>`, "Congruent = same size & shape."],
     [`<span>Equal angles alone do not prove polygons are congruent.</span>`, "Need both sides and angles."]],
    () => mk(1), () => mk(2), () => mk(3));
}
register({ code: "6.MG.4", strand: "MG", title: "Congruence and Symmetry Review", levels: ["Mixed review", "Mixed review", "Mixed review"], parent: ["6.MG.4.a", "6.MG.4.b", "6.MG.4.c", "6.MG.4.d"], build: buildMG4 });
