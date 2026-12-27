/* Shared Elementary Worksheet Engine Core — Virginia 2023 Math SOL (Grades 1–4)
 * Provides exact arithmetic, seeded RNG, unlimited versions (A-Z, AA-ZZ+),
 * interactive HTML controls (inputs, choices, comparisons, drag-and-drop ordering,
 * click-to-connect matching), and rich SVG illustrations (base-10 blocks, ten-frames,
 * fraction bars/circles/sets, hundred grids, number lines, coins/bills, analog clocks,
 * rulers, scales, beakers, polygons, 3D solids, lines/rays/angles, bar/pictographs/line graphs,
 * spinners, bags, patterns, calendars, balance scales, arrays).
 */
"use strict";

// ---------------------------------------------------------------- Exact math & utilities
function gcd(a, b) { a = Math.abs(Math.round(a)); b = Math.abs(Math.round(b)); while (b) { [a, b] = [b, a % b]; } return a || 1; }
function lcm(a, b) { return Math.abs(a * b) / gcd(a, b); }
function range(a, b) { const o = []; for (let i = a; i <= b; i++) o.push(i); return o; }
function fmtNum(n) { return Number(n).toLocaleString("en-US"); }
function fmtMoney(cents) {
  const c = Math.round(cents);
  if (c < 100) return `${c}¢`;
  return `$${(c / 100).toFixed(2)}`;
}
function fmtDollar(cents) { return `$${(Math.round(cents) / 100).toFixed(2)}`; }

class Q {
  constructor(n, d = 1) {
    if (d === 0) throw new Error("Division by zero");
    if (d < 0) { n = -n; d = -d; }
    const g = gcd(n, d);
    this.n = n / g; this.d = d / g;
  }
  static from(x) { return x instanceof Q ? x : new Q(x, 1); }
  add(o) { o = Q.from(o); return new Q(this.n * o.d + o.n * this.d, this.d * o.d); }
  sub(o) { o = Q.from(o); return new Q(this.n * o.d - o.n * this.d, this.d * o.d); }
  mul(o) { o = Q.from(o); return new Q(this.n * o.n, this.d * o.d); }
  div(o) { o = Q.from(o); return new Q(this.n * o.d, this.d * o.n); }
  cmp(o) { o = Q.from(o); return Math.sign(this.n * o.d - o.n * this.d); }
  eq(o) { return this.cmp(o) === 0; }
  val() { return this.n / this.d; }
  toStr() { return this.d === 1 ? String(this.n) : `${this.n}/${this.d}`; }
  toMixed() {
    if (this.d === 1) return String(this.n);
    const w = Math.floor(Math.abs(this.n) / this.d), r = Math.abs(this.n) % this.d;
    const s = this.n < 0 ? "-" : "";
    return w ? `${s}${w} ${r}/${this.d}` : `${s}${r}/${this.d}`;
  }
}

const ONES_W = ["zero","one","two","three","four","five","six","seven","eight","nine","ten","eleven","twelve","thirteen","fourteen","fifteen","sixteen","seventeen","eighteen","nineteen"];
const TENS_W = ["","","twenty","thirty","forty","fifty","sixty","seventy","eighty","ninety"];
function wordUnder1000(n) {
  n = Math.floor(n);
  if (n < 20) return ONES_W[n];
  if (n < 100) return TENS_W[Math.floor(n / 10)] + (n % 10 ? "-" + ONES_W[n % 10] : "");
  const h = Math.floor(n / 100), r = n % 100;
  return ONES_W[h] + " hundred" + (r ? " " + wordUnder1000(r) : "");
}
function wordNum(n) {
  n = Math.floor(n);
  if (n === 0) return "zero";
  const parts = [];
  const mil = Math.floor(n / 1e6), thou = Math.floor((n % 1e6) / 1e3), rem = n % 1e3;
  if (mil) parts.push(wordUnder1000(mil) + " million");
  if (thou) parts.push(wordUnder1000(thou) + " thousand");
  if (rem) parts.push(wordUnder1000(rem));
  return parts.join(" ");
}
function decWord(str) {
  const [wStr, fStr = ""] = String(str).split(".");
  const w = parseInt(wStr || "0", 10);
  if (!fStr) return wordNum(w);
  const f = parseInt(fStr, 10);
  const place = fStr.length === 1 ? (f === 1 ? "tenth" : "tenths")
    : fStr.length === 2 ? (f === 1 ? "hundredth" : "hundredths")
    : (f === 1 ? "thousandth" : "thousandths");
  if (w === 0) return `${wordNum(f)} ${place}`;
  return `${wordNum(w)} and ${wordNum(f)} ${place}`;
}
function expandedForm(n) {
  const s = String(Math.floor(n));
  const out = [];
  for (let i = 0; i < s.length; i++) {
    const d = +s[i];
    if (d) out.push(fmtNum(d * Math.pow(10, s.length - 1 - i)));
  }
  return out.length ? out.join(" + ") : "0";
}

// ---------------------------------------------------------------- RNG & Unlimited Versions
function hashStr(s) {
  let h = 2166136261;
  for (const c of String(s)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); }
  return h >>> 0;
}
class Rng {
  constructor(seed) { this.s = (seed >>> 0) || 1; }
  next() {
    let t = (this.s += 0x6D2B79F5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }
  int(a, b) { return a + Math.floor(this.next() * (b - a + 1)); }
  pick(arr) { return arr[Math.floor(this.next() * arr.length)]; }
  shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(this.next() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }
}

const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
function versionLabel(idx) {
  let n = Math.max(0, Math.floor(Number(idx) || 0));
  let s = "";
  do { s = LETTERS[n % 26] + s; n = Math.floor(n / 26) - 1; } while (n >= 0);
  return s;
}
function parseVersionSpec(spec) {
  if (typeof spec === "number" && Number.isFinite(spec) && spec >= 0) return Math.floor(spec);
  const str = String(spec || "A").trim().toUpperCase();
  if (/^#?\d+$/.test(str)) return Math.max(0, parseInt(str.replace("#", ""), 10));
  if (/^[A-Z]+$/.test(str)) {
    let val = 0;
    for (let i = 0; i < str.length; i++) val = val * 26 + (str.charCodeAt(i) - 64);
    return val - 1;
  }
  throw new Error("Invalid version spec: " + spec);
}

class CheckError extends Error {}
function need(cond, msg) { if (!cond) throw new CheckError(msg); }

class Ctx {
  constructor(code, vIndex, last, soft) {
    this.code = code; this.v = vIndex; this.version = versionLabel(vIndex);
    this.last = last; this.soft = soft;
    this.used = new Set();
    this.plain = { 1: [], 2: [], 3: [] };
    this.examples = {};
    this.rng = new Rng(hashStr(code) ^ Math.imul(vIndex + 1, 2654435761));
  }
  /** Generate n unique parametric items using factory(rng) -> { id, ... }, avoiding recent versions. */
  gen(n, factory, maxTries = 600) {
    const out = [], local = new Set();
    for (let pass = 0; pass < 3 && out.length < n; pass++) {
      for (let t = 0; t < maxTries && out.length < n; t++) {
        const item = factory(this.rng, out.length);
        if (!item) continue;
        const id = String(item.id);
        if (local.has(id) || this.used.has(id)) continue;
        if (pass === 0 && (this.last.has(id) || this.soft.has(id))) continue;
        if (pass === 1 && this.last.has(id)) continue;
        local.add(id); this.used.add(id); out.push(item);
      }
    }
    if (out.length < n) {
      for (let t = 0; t < maxTries && out.length < n; t++) {
        const item = factory(this.rng, out.length);
        if (!item) continue;
        const id = String(item.id);
        if (local.has(id)) continue;
        local.add(id); this.used.add(id); out.push(item);
      }
    }
    return out;
  }
  fresh(pool, n, idFn = x => String(x)) {
    const sh = this.rng.shuffle(pool);
    const out = [], local = new Set();
    for (const pass of [0, 1, 2]) {
      for (const item of sh) {
        if (out.length >= n) break;
        const id = String(idFn(item));
        if (local.has(id) || this.used.has(id)) continue;
        if (pass === 0 && (this.last.has(id) || this.soft.has(id))) continue;
        if (pass === 1 && this.last.has(id)) continue;
        local.add(id); this.used.add(id); out.push(item);
      }
    }
    for (const item of sh) {
      if (out.length >= n) break;
      const id = String(idFn(item));
      if (local.has(id)) continue;
      local.add(id); this.used.add(id); out.push(item);
    }
    return out;
  }
  one(pool, idFn = x => String(x)) { return this.fresh(pool, 1, idFn)[0]; }
  rec(level, n, q, a, note = "") { this.plain[level].push({ n: String(n), q: String(q), a: String(a), note: String(note || "") }); }
}

const CODES = {};
const CACHE = new Map();
function register(def) { CODES[def.code] = def; }
function makeVersion(code, spec = "A") {
  const def = CODES[code]; if (!def) throw new Error(`No generator for ${code}`);
  const vi = parseVersionSpec(spec);
  const WINDOW = 26;
  const start = Math.max(0, vi - WINDOW);
  const last = new Map(); let out;
  for (let i = start; i <= vi; i++) {
    const k = `${code}|${i}`;
    if (!CACHE.has(k)) {
      const soft = new Set();
      for (const sub of def.parent || []) for (const id of makeVersion(sub, i).ids) soft.add(id);
      let ctx, sheets, tries = 0;
      for (;;) {
        ctx = new Ctx(code, i, new Map(last), soft);
        ctx.rng = new Rng(hashStr(code) ^ Math.imul(i + 1, 2654435761) ^ Math.imul(tries, 40503));
        try { sheets = def.build(ctx); break; }
        catch (e) { if (!(e instanceof CheckError) || ++tries > 60) throw e; }
      }
      const repeats = [...ctx.used].filter(id => last.has(id));
      CACHE.set(k, { sheets, plain: ctx.plain, ids: [...ctx.used], examples: ctx.examples, repeats, version: versionLabel(i) });
      if (CACHE.size > 600) CACHE.delete(CACHE.keys().next().value);
    }
    out = CACHE.get(k);
    for (const id of out.ids) last.set(id, i);
  }
  return out;
}

// ---------------------------------------------------------------- Names & contexts for word problems
const NAMES = ["Maya","Noah","Liam","Zoe","Ava","Eli","Nora","Owen","Mia","Leo","Ruby","Caleb","Aria","Lucas","Chloe","Mateo","Ella","Isaac","Sofia","Henry","Amara","Jayden","Lila","Miles","Elena","Gavin","Tessa","Kai","Clara","Sam"];
const ITEMS = ["stickers","marbles","pencils","books","apples","shells","blocks","cards","beads","buttons","crayons","apples","markers","stars","acorns","pebbles","tickets","ribbons"];
function pickNames(rng, k = 2) { return rng.shuffle(NAMES).slice(0, k); }

// ---------------------------------------------------------------- Page & interactive HTML builders
function escAttr(s) { return String(s || "").replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
function frac(n, d) { return `<span class="fr"><span class="nu">${n}</span><span class="de">${d}</span></span>`; }
function mixed(w, n, d) { return w ? `${w} ${frac(n, d)}` : frac(n, d); }

function makePage(grade, code, level, title, sub, dirs, body, key, exHtml, version) {
  const tag = `SOL ${code} · Level ${level}`;
  const top = key
    ? `<div class="top"><span class="ktag">Answer Key</span><span>${tag}${version && version !== "A" ? " · Version " + version : ""}</span></div>`
    : `<div class="top"><div>Name: <input type="text" class="fi-hdr-in fi-name" placeholder="Student Name" aria-label="Student Name"></div><div>Date: <input type="text" class="fi-hdr-in fi-date" placeholder="Date" aria-label="Date"></div></div>`;
  const ex = exHtml ? `<div class="example"><span class="lbl">Example</span><span class="eq">${exHtml}</span></div>` : "";
  const ver = version && version !== "A" ? ` · Version ${version}` : "";
  return `<div class="paper" data-sheet-role="${key ? "key" : "student"}" data-code="${code}" data-level="${level}" data-ver="${version || "A"}">` +
    `<div class="page">${top}<div class="titlebar"><div class="title">${title}<small>${sub} · ${tag}</small></div></div>` +
    `<div class="box"><p class="dir"><b>Directions:</b> ${dirs}</p>${ex}${body}</div>` +
    `<div class="foot">Grade ${grade} Math · Virginia 2023 SOL ${code}${ver}</div></div></div>`;
}

function sheet(grade, ctx, level, title, sub, dirs, bodyf, exHtml) {
  return [false, true].map(k => makePage(grade, ctx.code, level, title, sub, dirs, bodyf(k), k, exHtml, ctx.version));
}

function grid(cellsHtml, cols = 2) {
  const rows = Math.ceil(cellsHtml.length / cols);
  const style = `grid-template-columns:repeat(${cols},minmax(0,1fr));grid-template-rows:repeat(${rows},minmax(0,1fr))`;
  return `<div class="cells" style="${style}">${cellsHtml.map((c, i) => {
    const r = Math.floor(i / cols), col = i % cols;
    const st = (col === cols - 1 ? "border-right:none;" : "") + (r === rows - 1 ? "border-bottom:none;" : "");
    return `<div class="cell" style="${st}">${c}</div>`;
  }).join("")}</div>`;
}

function qcell(n, prompt, content, center = false) {
  return `<div class="qhead"><span class="qn">${n})</span><span>${prompt}</span></div><div class="qbody${center ? " center" : ""}">${content}</div>`;
}

function vlist(itemsHtml) {
  return `<div class="vlist">${itemsHtml.map(h => `<div class="vitem">${h}</div>`).join("")}</div>`;
}

function inp(key, ans, opts = {}) {
  const disp = opts.disp !== undefined ? opts.disp : String(ans);
  if (key) return `<span class="key">${disp}</span>`;
  const w = opts.w ? ` style="width:${opts.w}"` : "";
  const sz = opts.size || Math.max(4, Math.min(22, String(ans).split("||")[0].length + 2));
  const ph = opts.ph ? ` placeholder="${escAttr(opts.ph)}"` : "";
  const open = opts.open ? ` data-open="1"` : "";
  return `<input type="text" class="fi-in${opts.sm ? " fi-sm" : ""}" size="${sz}" data-ans="${escAttr(ans)}"${open}${ph}${w}>`;
}

function area(key, sample, opts = {}) {
  if (key) return `<span class="key">${sample}</span>`;
  const rows = opts.rows || 2;
  const ph = escAttr(opts.ph || "Explain your thinking…");
  return `<textarea class="fi-area" rows="${rows}" data-open="1" data-ans="${escAttr(sample)}" placeholder="${ph}"></textarea>`;
}

function choice(key, opts, correctIdxs, multi = false) {
  const cArr = Array.isArray(correctIdxs) ? correctIdxs : [correctIdxs];
  const cSet = new Set(cArr);
  if (key) {
    return `<div class="choices">${opts.map((o, i) => `<span class="opt${cSet.has(i) ? " on" : ""}">${o}</span>`).join("")}</div>`;
  }
  return `<div class="choices" data-fi-choice="1"${multi ? ' data-multi="1"' : ""} data-ans="${escAttr(JSON.stringify(cArr))}">${opts.map((o, i) => `<span class="opt fi-opt" data-oidx="${i}">${o}</span>`).join("")}</div>`;
}

function cmp(key, sym, ops = "<,=,>") {
  if (key) return `<span class="cmp-circ key">${sym}</span>`;
  return `<span class="cmp-circ" data-fi-cmp="1" data-ans="${escAttr(sym)}" data-ops="${escAttr(ops)}" title="Click to choose ${escAttr(ops)}"></span>`;
}

function ord(key, items, sortedItems, label = "Least → Greatest") {
  if (key) {
    return `<div class="qrow"><span class="small">${label}:</span> <span class="key">${sortedItems.join(" ,  ")}</span></div>`;
  }
  const chips = items.map((it, i) => `<span class="fi-chip" draggable="true" data-cidx="${i}" data-val="${escAttr(it)}">${it}</span>`).join("");
  const slots = sortedItems.map(() => `<span class="fi-slot"></span>`).join(`<span class="small">→</span>`);
  return `<div data-fi-ord="1" data-ans="${escAttr(JSON.stringify(sortedItems))}"><div class="fi-ord-chips">${chips}</div><div class="fi-ord-slots"><span class="small">${label}:</span> ${slots}</div></div>`;
}

function match(key, leftHtml, rightHtml, perm) {
  const n = leftHtml.length;
  const rowH = Math.max(46, Math.min(72, Math.floor(420 / n)));
  const svgH = n * rowH;
  const L = leftHtml.map((h, i) => `<div class="match-l fi-mitem" data-side="L" data-idx="${i}" style="height:${rowH}px;grid-row:${i + 1};grid-column:1"><span><b>${i + 1}.</b> ${h}</span><span class="dotb"></span></div>`).join("");
  const R = rightHtml.map((h, j) => `<div class="match-r fi-mitem" data-side="R" data-idx="${j}" style="height:${rowH}px;grid-row:${j + 1};grid-column:3"><span class="dotb"></span><span><b>${"ABCDEFGH"[j]}.</b> ${h}</span></div>`).join("");
  const kLines = key ? perm.map((rIdx, lIdx) => `<line x1="6" y1="${(lIdx + 0.5) * rowH}" x2="104" y2="${(rIdx + 0.5) * rowH}" stroke="#b3261e" stroke-width="2.4" stroke-linecap="round"/>`).join("") : "";
  return `<div class="match-grid" data-fi-match="1" data-key="${key ? "1" : "0"}" data-ans="${escAttr(JSON.stringify(perm))}">${L}<svg class="fi-mlines" style="grid-row:1/span ${n};grid-column:2;width:110px;height:${svgH}px" width="110" height="${svgH}" xmlns="http://www.w3.org/2000/svg">${kLines}</svg>${R}</div>`;
}

// ---------------------------------------------------------------- Elementary SVG Builders
const INK = "#111", SHADE = "#93c5fd", KEYC = "#b3261e", FILL_GRAY = "#cbd5e1";

function baseTenSvg(n, opts = {}) {
  const h = Math.floor(n / 100), t = Math.floor((n % 100) / 10), o = n % 10;
  const s = opts.scale || 1;
  let x = 4;
  const parts = [];
  const flatSz = 36 * s, rodW = 7 * s, rodH = 36 * s, cubeSz = 7 * s;
  for (let i = 0; i < h; i++) {
    parts.push(`<rect x="${x}" y="4" width="${flatSz}" height="${flatSz}" fill="#dbeafe" stroke="${INK}" stroke-width="1.1"/>`);
    for (let g = 1; g < 5; g++) {
      parts.push(`<line x1="${x + g * flatSz / 5}" y1="4" x2="${x + g * flatSz / 5}" y2="${4 + flatSz}" stroke="#64748b" stroke-width="0.5"/>`);
      parts.push(`<line x1="${x}" y1="${4 + g * flatSz / 5}" x2="${x + flatSz}" y2="${4 + g * flatSz / 5}" stroke="#64748b" stroke-width="0.5"/>`);
    }
    x += flatSz + 5;
  }
  if (h && (t || o)) x += 4;
  for (let i = 0; i < t; i++) {
    parts.push(`<rect x="${x}" y="4" width="${rodW}" height="${rodH}" fill="#bbf7d0" stroke="${INK}" stroke-width="1"/>`);
    x += rodW + 3;
  }
  if (t && o) x += 5;
  for (let i = 0; i < o; i++) {
    const col = Math.floor(i / 5), row = i % 5;
    parts.push(`<rect x="${x + col * (cubeSz + 3)}" y="${4 + row * (cubeSz + 1.5)}" width="${cubeSz}" height="${cubeSz}" fill="#fde68a" stroke="${INK}" stroke-width="1"/>`);
  }
  const W = Math.max(40, x + (o > 5 ? 2 : o > 0 ? 1 : 0) * (cubeSz + 3) + 6);
  const Hh = Math.max(46 * s, 44);
  return `<span class="svgwrap"><svg width="${W.toFixed(0)}" height="${Hh.toFixed(0)}" viewBox="0 0 ${W.toFixed(0)} ${Hh.toFixed(0)}" xmlns="http://www.w3.org/2000/svg">${parts.join("")}</svg></span>`;
}

function tenFrameSvg(n, opts = {}) {
  const frames = opts.frames || (n > 10 ? 2 : 1);
  const key = !!opts.key, inter = !!opts.interactive && !key;
  const cs = opts.cell || 22, gap = 10;
  const W = frames * (5 * cs) + (frames - 1) * gap + 6, Hh = 2 * cs + 6;
  const parts = [];
  let idx = 0;
  for (let f = 0; f < frames; f++) {
    const ox = 3 + f * (5 * cs + gap);
    for (let r = 0; r < 2; r++) {
      for (let c = 0; c < 5; c++) {
        const x = ox + c * cs, y = 3 + r * cs;
        const filled = (!inter && idx < n);
        parts.push(`<rect x="${x}" y="${y}" width="${cs}" height="${cs}" fill="#fff" stroke="${INK}" stroke-width="1.2"/>`);
        if (inter) {
          parts.push(`<circle class="fi-part" data-idx="${idx}" data-base-fill="#fff" cx="${x + cs / 2}" cy="${y + cs / 2}" r="${cs * 0.34}" fill="#fff" stroke="#94a3b8" stroke-width="1" style="cursor:pointer"/>`);
        } else if (filled) {
          parts.push(`<circle cx="${x + cs / 2}" cy="${y + cs / 2}" r="${cs * 0.34}" fill="${key && opts.interactive ? KEYC : "#2563eb"}"/>`);
        }
        idx++;
      }
    }
  }
  const attrs = inter ? ` data-fi-svg="shade" data-ans-count="${n}" data-fill="#2563eb" class="fi-svg-interactive"` : "";
  return `<span class="svgwrap"><svg width="${W}" height="${Hh}" viewBox="0 0 ${W} ${Hh}" xmlns="http://www.w3.org/2000/svg"${attrs}>${parts.join("")}</svg></span>`;
}

function fractionBarSvg(n, d, opts = {}) {
  const wholes = opts.wholes || Math.max(1, Math.ceil(n / d));
  const w = opts.w || 180, h = opts.h || 24, gap = 6;
  const key = !!opts.key, inter = !!opts.interactive && !key;
  const Hh = wholes * (h + gap) - gap + 4;
  const fill = key && opts.interactive ? "#fca5a5" : (opts.fill || SHADE);
  const parts = [];
  for (let b = 0; b < wholes; b++) {
    const y = 2 + b * (h + gap);
    for (let k = 0; k < d; k++) {
      const idx = b * d + k;
      const pw = (w - 4) / d;
      const sh = (!inter && idx < n);
      const cls = inter ? ` class="fi-part" data-idx="${idx}" data-base-fill="#fff" style="cursor:pointer"` : "";
      parts.push(`<rect x="${(2 + k * pw).toFixed(1)}" y="${y}" width="${pw.toFixed(1)}" height="${h}" fill="${sh ? fill : "#fff"}" stroke="${INK}" stroke-width="1.2"${cls}/>`);
    }
  }
  const attrs = inter ? ` data-fi-svg="shade" data-ans-count="${n}" data-fill="${SHADE}" class="fi-svg-interactive"` : "";
  return `<span class="svgwrap"><svg width="${w}" height="${Hh}" viewBox="0 0 ${w} ${Hh}" xmlns="http://www.w3.org/2000/svg"${attrs}>${parts.join("")}</svg></span>`;
}

function fractionCircleSvg(n, d, opts = {}) {
  const r = opts.r || 28, wholes = opts.wholes || Math.max(1, Math.ceil(n / d));
  const key = !!opts.key, inter = !!opts.interactive && !key;
  const fill = key && opts.interactive ? "#fca5a5" : (opts.fill || SHADE);
  const gap = 10, W = wholes * (2 * r + 4) + (wholes - 1) * gap, Hh = 2 * r + 4;
  const parts = [];
  for (let w = 0; w < wholes; w++) {
    const cx = r + 2 + w * (2 * r + 4 + gap), cy = r + 2;
    for (let k = 0; k < d; k++) {
      const idx = w * d + k;
      const a0 = -Math.PI / 2 + (2 * Math.PI * k) / d;
      const a1 = -Math.PI / 2 + (2 * Math.PI * (k + 1)) / d;
      const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
      const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
      const large = (a1 - a0) > Math.PI ? 1 : 0;
      const dPath = `M${cx} ${cy} L${x0.toFixed(1)} ${y0.toFixed(1)} A${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} Z`;
      const sh = (!inter && idx < n);
      const cls = inter ? ` class="fi-part" data-idx="${idx}" data-base-fill="#fff" style="cursor:pointer"` : "";
      parts.push(`<path d="${dPath}" fill="${sh ? fill : "#fff"}" stroke="${INK}" stroke-width="1.2"${cls}/>`);
    }
  }
  const attrs = inter ? ` data-fi-svg="shade" data-ans-count="${n}" data-fill="${SHADE}" class="fi-svg-interactive"` : "";
  return `<span class="svgwrap"><svg width="${W}" height="${Hh}" viewBox="0 0 ${W} ${Hh}" xmlns="http://www.w3.org/2000/svg"${attrs}>${parts.join("")}</svg></span>`;
}

function hundredGridSvg(shaded, opts = {}) {
  const sz = opts.size || 100, c = sz / 10;
  const key = !!opts.key, inter = !!opts.interactive && !key;
  const fill = key && opts.interactive ? "#fca5a5" : SHADE;
  const parts = [];
  for (let k = 0; k < 100; k++) {
    const i = Math.floor(k / 10), j = k % 10;
    const sh = (!inter && k < shaded);
    const cls = inter ? ` class="fi-part" data-idx="${k}" data-base-fill="#fff" style="cursor:pointer"` : "";
    parts.push(`<rect x="${(i * c).toFixed(1)}" y="${(j * c).toFixed(1)}" width="${c.toFixed(1)}" height="${c.toFixed(1)}" fill="${sh ? fill : "#fff"}" stroke="#64748b" stroke-width="0.5"${cls}/>`);
  }
  parts.push(`<rect x="0" y="0" width="${sz}" height="${sz}" fill="none" stroke="${INK}" stroke-width="1.5" pointer-events="none"/>`);
  const attrs = inter ? ` data-fi-svg="shade" data-ans-count="${shaded}" data-fill="${SHADE}" class="fi-svg-interactive"` : "";
  return `<span class="svgwrap"><svg width="${sz + 2}" height="${sz + 2}" viewBox="-1 -1 ${sz + 2} ${sz + 2}" xmlns="http://www.w3.org/2000/svg"${attrs}>${parts.join("")}</svg></span>`;
}

function numberLineSvg(cfg) {
  const { min = 0, max = 10, step = 1, labelStep = 1, w = 280, h = 48, marks = [], interactive = false, key = false, ans = [], labels = null } = cfg;
  const L = 18, Rr = w - 18, y = 24;
  const sx = v => L + (Rr - L) * (v - min) / (max - min);
  const parts = [
    `<line x1="${L - 8}" y1="${y}" x2="${Rr + 8}" y2="${y}" stroke="${INK}" stroke-width="1.6"/>`,
    `<path d="M${L - 12} ${y} l6 -4 v8 z M${Rr + 12} ${y} l-6 -4 v8 z" fill="${INK}"/>`
  ];
  const count = Math.round((max - min) / step);
  for (let i = 0; i <= count; i++) {
    const v = Math.round((min + i * step) * 1000) / 1000;
    const x = sx(v);
    const major = (i % Math.max(1, Math.round(labelStep / step)) === 0);
    parts.push(`<line x1="${x.toFixed(1)}" y1="${y - (major ? 6 : 3.5)}" x2="${x.toFixed(1)}" y2="${y + (major ? 6 : 3.5)}" stroke="${INK}" stroke-width="${major ? 1.4 : 1}"/>`);
    if (major) {
      const txt = labels && labels[i] !== undefined ? labels[i] : String(v);
      parts.push(`<text x="${x.toFixed(1)}" y="${y + 18}" text-anchor="middle" font-size="10.5" fill="${INK}">${txt}</text>`);
    }
  }
  for (const m of marks) {
    const x = sx(m.v);
    parts.push(`<circle cx="${x.toFixed(1)}" cy="${y}" r="4.5" fill="${m.color || INK}"/>`);
    if (m.label) parts.push(`<text x="${x.toFixed(1)}" y="${y - 9}" text-anchor="middle" font-size="10.5" font-weight="700" fill="${m.color || INK}">${m.label}</text>`);
  }
  if (interactive && key) {
    for (const v of ans) {
      const x = sx(v);
      parts.push(`<circle cx="${x.toFixed(1)}" cy="${y}" r="5" fill="${KEYC}" stroke="#fff" stroke-width="1.2"/>`);
      parts.push(`<text x="${x.toFixed(1)}" y="${y - 9}" text-anchor="middle" font-size="10.5" font-weight="700" fill="${KEYC}">${v}</text>`);
    }
  }
  const attrs = (interactive && !key)
    ? ` data-fi-svg="intline" data-min="${min}" data-max="${max}" data-step="${step}" data-l="${L}" data-r="${Rr}" data-y="${y}" data-maxpts="${ans.length || 1}" data-show-val="${cfg.showVal ? 1 : 0}" data-ans="${escAttr(JSON.stringify(ans))}" class="fi-svg-interactive"`
    : "";
  parts.push(`<g class="fi-layer"></g>`);
  return `<span class="svgwrap"><svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" font-family="AH,Arial"${attrs}>${parts.join("")}</svg></span>`;
}

function coinsSvg(items) {
  // items: array of "5$" | "1$" | "Q" | "D" | "N" | "P"
  const specs = {
    "5$": { bill: true, lab: "$5", w: 46, h: 24, fill: "#bbf7d0" },
    "1$": { bill: true, lab: "$1", w: 46, h: 24, fill: "#dcfce7" },
    Q: { r: 15, lab: "25¢", fill: "#e2e8f0" },
    D: { r: 10.5, lab: "10¢", fill: "#f1f5f9" },
    N: { r: 13, lab: "5¢", fill: "#e5e7eb" },
    P: { r: 11.5, lab: "1¢", fill: "#fed7aa" }
  };
  let x = 4, maxH = 36;
  const parts = [];
  for (const it of items) {
    const sp = specs[it]; if (!sp) continue;
    if (sp.bill) {
      parts.push(`<rect x="${x}" y="6" width="${sp.w}" height="${sp.h}" rx="3" fill="${sp.fill}" stroke="#15803d" stroke-width="1.3"/>`);
      parts.push(`<text x="${x + sp.w / 2}" y="22" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">${sp.lab}</text>`);
      x += sp.w + 5;
    } else {
      const cx = x + sp.r, cy = 18;
      parts.push(`<circle cx="${cx}" cy="${cy}" r="${sp.r}" fill="${sp.fill}" stroke="#475569" stroke-width="1.2"/>`);
      parts.push(`<text x="${cx}" y="${cy + 3.5}" text-anchor="middle" font-size="${sp.r < 12 ? 8.5 : 9.5}" font-weight="700" fill="#1e293b">${sp.lab}</text>`);
      x += sp.r * 2 + 4;
    }
  }
  return `<span class="svgwrap"><svg width="${Math.max(40, x)}" height="${maxH}" viewBox="0 0 ${Math.max(40, x)} ${maxH}" xmlns="http://www.w3.org/2000/svg" font-family="AH,Arial">${parts.join("")}</svg></span>`;
}

function clockSvg({ h = 3, m = 0, r = 42, interactive = false, key = false, step = 5 }) {
  const cx = r + 4, cy = r + 4, sz = 2 * r + 8;
  const parts = [`<circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="${INK}" stroke-width="1.8"/>`];
  for (let i = 0; i < 60; i++) {
    const a = (i * 6 - 90) * Math.PI / 180;
    const major = i % 5 === 0;
    const r0 = r - (major ? 6 : 3), r1 = r - 1;
    parts.push(`<line x1="${(cx + r0 * Math.cos(a)).toFixed(1)}" y1="${(cy + r0 * Math.sin(a)).toFixed(1)}" x2="${(cx + r1 * Math.cos(a)).toFixed(1)}" y2="${(cy + r1 * Math.sin(a)).toFixed(1)}" stroke="${INK}" stroke-width="${major ? 1.4 : 0.7}"/>`);
  }
  for (let n = 1; n <= 12; n++) {
    const a = (n * 30 - 90) * Math.PI / 180;
    const tx = cx + (r - 13) * Math.cos(a), ty = cy + (r - 13) * Math.sin(a) + 3.5;
    parts.push(`<text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" text-anchor="middle" font-size="9.5" font-weight="700" fill="${INK}">${n}</text>`);
  }
  const showHands = (!interactive || key);
  if (showHands) {
    const col = (interactive && key) ? KEYC : INK;
    const minA = (m * 6 - 90) * Math.PI / 180;
    const hrA = (((h % 12) + m / 60) * 30 - 90) * Math.PI / 180;
    parts.push(`<line x1="${cx}" y1="${cy}" x2="${(cx + r * 0.52 * Math.cos(hrA)).toFixed(1)}" y2="${(cy + r * 0.52 * Math.sin(hrA)).toFixed(1)}" stroke="${col}" stroke-width="3.2" stroke-linecap="round"/>`);
    parts.push(`<line x1="${cx}" y1="${cy}" x2="${(cx + r * 0.78 * Math.cos(minA)).toFixed(1)}" y2="${(cy + r * 0.78 * Math.sin(minA)).toFixed(1)}" stroke="${col}" stroke-width="2" stroke-linecap="round"/>`);
  }
  parts.push(`<circle cx="${cx}" cy="${cy}" r="2.8" fill="${INK}"/>`);
  parts.push(`<g class="fi-layer"></g>`);
  const svg = `<svg width="${sz}" height="${sz}" viewBox="0 0 ${sz} ${sz}" data-cx="${cx}" data-cy="${cy}" data-r="${r}" xmlns="http://www.w3.org/2000/svg" font-family="AH,Arial">${parts.join("")}</svg>`;
  if (interactive && !key) {
    const ans = `${h}:${String(m).padStart(2, "0")}`;
    return `<div data-fi-svg="clock" data-ans="${ans}" style="display:inline-flex;flex-direction:column;align-items:center">${svg}<div class="fi-clk-ctl"><button type="button" data-act="h-">−1h</button><button type="button" data-act="h+">+1h</button><span class="fi-clk-read">--:--</span><button type="button" data-act="m-" data-step="${step}">−${step}m</button><button type="button" data-act="m+" data-step="${step}">+${step}m</button></div></div>`;
  }
  return `<span class="svgwrap">${svg}</span>`;
}

function rulerSvg({ max = 6, subdiv = 4, objLen = 3.5, unit = "in", w = 260, objLabel = "pencil" }) {
  const L = 12, Rr = w - 12, yR = 32;
  const sx = v => L + (Rr - L) * (v / max);
  const parts = [
    // Object bar above ruler
    `<rect x="${L}" y="8" width="${(sx(objLen) - L).toFixed(1)}" height="16" rx="4" fill="#fde68a" stroke="#92400e" stroke-width="1.2"/>`,
    `<text x="${((L + sx(objLen)) / 2).toFixed(1)}" y="19.5" text-anchor="middle" font-size="9.5" font-weight="700" fill="#78350f">${objLabel}</text>`,
    // Dashed guide at end
    `<line x1="${sx(objLen).toFixed(1)}" y1="24" x2="${sx(objLen).toFixed(1)}" y2="${yR + 4}" stroke="#b3261e" stroke-width="1" stroke-dasharray="2,2"/>`,
    // Ruler body
    `<rect x="${L - 4}" y="${yR}" width="${Rr - L + 8}" height="28" fill="#f8fafc" stroke="${INK}" stroke-width="1.3"/>`
  ];
  const total = max * subdiv;
  for (let i = 0; i <= total; i++) {
    const v = i / subdiv, x = sx(v);
    const whole = i % subdiv === 0, half = subdiv >= 2 && i % (subdiv / 2) === 0;
    const th = whole ? 12 : half ? 8.5 : 5.5;
    parts.push(`<line x1="${x.toFixed(1)}" y1="${yR}" x2="${x.toFixed(1)}" y2="${yR + th}" stroke="${INK}" stroke-width="${whole ? 1.3 : 0.8}"/>`);
    if (whole) parts.push(`<text x="${x.toFixed(1)}" y="${yR + 23}" text-anchor="middle" font-size="9.5" fill="${INK}">${v}</text>`);
  }
  parts.push(`<text x="${Rr + 2}" y="${yR + 23}" text-anchor="end" font-size="8.5" fill="#555">${unit}</text>`);
  return `<span class="svgwrap"><svg width="${w}" height="64" viewBox="0 0 ${w} 64" xmlns="http://www.w3.org/2000/svg" font-family="AH,Arial">${parts.join("")}</svg></span>`;
}

function barGraphSvg({ title = "", cats = [], vals = [], scale = 1, maxVal = 10, w = 280, h = 148, interactive = false, key = false }) {
  const L = 34, Rr = w - 12, T = 22, B = h - 24;
  const plotW = Rr - L, plotH = B - T;
  const parts = [];
  if (title) parts.push(`<text x="${w / 2}" y="13" text-anchor="middle" font-size="11" font-weight="700" fill="${INK}">${title}</text>`);
  // Grid lines & y labels
  for (let v = 0; v <= maxVal; v += scale) {
    const y = B - (v / maxVal) * plotH;
    parts.push(`<line x1="${L}" y1="${y.toFixed(1)}" x2="${Rr}" y2="${y.toFixed(1)}" stroke="${v === 0 ? INK : "#cbd5e1"}" stroke-width="${v === 0 ? 1.5 : 0.8}"/>`);
    parts.push(`<text x="${L - 5}" y="${(y + 3.5).toFixed(1)}" text-anchor="end" font-size="9.5" fill="${INK}">${v}</text>`);
  }
  parts.push(`<line x1="${L}" y1="${T}" x2="${L}" y2="${B}" stroke="${INK}" stroke-width="1.5"/>`);
  const bw = Math.min(34, (plotW / cats.length) * 0.62);
  const barsMeta = [];
  const ansObj = {};
  cats.forEach((cat, i) => {
    const cx = L + (i + 0.5) * (plotW / cats.length);
    const bx = cx - bw / 2;
    barsMeta.push({ cat, x: +bx.toFixed(1), w: +bw.toFixed(1) });
    ansObj[cat] = vals[i];
    parts.push(`<text x="${cx.toFixed(1)}" y="${B + 14}" text-anchor="middle" font-size="9.5" fill="${INK}">${cat}</text>`);
    if (!interactive || key) {
      const bh = (vals[i] / maxVal) * plotH;
      parts.push(`<rect x="${bx.toFixed(1)}" y="${(B - bh).toFixed(1)}" width="${bw.toFixed(1)}" height="${bh.toFixed(1)}" fill="${interactive && key ? "#fca5a5" : "#93c5fd"}" stroke="${interactive && key ? KEYC : "#1d4ed8"}" stroke-width="1.2"/>`);
    } else {
      // Clickable step cells per bar
      for (let v = scale; v <= maxVal; v += scale) {
        const yTop = B - (v / maxVal) * plotH;
        const cellH = (scale / maxVal) * plotH;
        parts.push(`<rect class="fi-bg-hit" data-cat="${escAttr(cat)}" data-val="${v}" x="${bx.toFixed(1)}" y="${yTop.toFixed(1)}" width="${bw.toFixed(1)}" height="${cellH.toFixed(1)}" fill="transparent" stroke="#e2e8f0" stroke-width="0.6" style="cursor:pointer"/>`);
      }
    }
  });
  parts.push(`<g class="fi-layer"></g>`);
  const attrs = (interactive && !key)
    ? ` data-fi-svg="bargraph" data-bars="${escAttr(JSON.stringify(barsMeta))}" data-ybase="${B}" data-maxval="${maxVal}" data-ploth="${plotH}" data-ans="${escAttr(JSON.stringify(ansObj))}" class="fi-svg-interactive"`
    : "";
  return `<span class="svgwrap"><svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" font-family="AH,Arial"${attrs}>${parts.join("")}</svg></span>`;
}

function lineGraphSvg({ title = "", labels = [], vals = [], maxVal = 50, step = 10, w = 290, h = 148 }) {
  const L = 36, Rr = w - 16, T = 22, B = h - 24;
  const plotW = Rr - L, plotH = B - T;
  const parts = [];
  if (title) parts.push(`<text x="${w / 2}" y="13" text-anchor="middle" font-size="11" font-weight="700" fill="${INK}">${title}</text>`);
  for (let v = 0; v <= maxVal; v += step) {
    const y = B - (v / maxVal) * plotH;
    parts.push(`<line x1="${L}" y1="${y.toFixed(1)}" x2="${Rr}" y2="${y.toFixed(1)}" stroke="${v === 0 ? INK : "#cbd5e1"}" stroke-width="${v === 0 ? 1.5 : 0.8}"/>`);
    parts.push(`<text x="${L - 5}" y="${(y + 3.5).toFixed(1)}" text-anchor="end" font-size="9.5" fill="${INK}">${v}</text>`);
  }
  parts.push(`<line x1="${L}" y1="${T}" x2="${L}" y2="${B}" stroke="${INK}" stroke-width="1.5"/>`);
  const pts = labels.map((lab, i) => {
    const x = L + (labels.length > 1 ? (i / (labels.length - 1)) * (plotW - 16) + 8 : plotW / 2);
    const y = B - (vals[i] / maxVal) * plotH;
    parts.push(`<text x="${x.toFixed(1)}" y="${B + 14}" text-anchor="middle" font-size="9" fill="${INK}">${lab}</text>`);
    return [x, y];
  });
  parts.push(`<polyline points="${pts.map(p => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ")}" fill="none" stroke="#1d4ed8" stroke-width="2.2"/>`);
  pts.forEach(p => parts.push(`<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="3.8" fill="#1d4ed8" stroke="#fff" stroke-width="1"/>`));
  return `<span class="svgwrap"><svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" font-family="AH,Arial">${parts.join("")}</svg></span>`;
}

function pictographHtml({ title = "", cats = [], vals = [], keyVal = 2, sym = "★" }) {
  const rows = cats.map((c, i) => {
    const cnt = vals[i] / keyVal;
    const full = Math.floor(cnt), half = (cnt - full) >= 0.4;
    const icons = sym.repeat(full) + (half ? `<span style="opacity:0.55">½${sym}</span>` : "");
    return `<tr><td style="text-align:left;font-weight:700">${c}</td><td style="text-align:left;font-size:13pt;letter-spacing:2px;color:#1d4ed8">${icons}</td></tr>`;
  }).join("");
  return `<div>${title ? `<div style="font-weight:700;font-size:11pt;margin-bottom:2px">${title}</div>` : ""}<table class="dtab"><tr><th>Category</th><th>Count</th></tr>${rows}</table><div class="small" style="margin-top:2px">Key: Each ${sym} = ${keyVal}</div></div>`;
}

function spinnerSvg(slices, r = 40) {
  const cx = r + 4, cy = r + 4, sz = 2 * r + 8;
  const n = slices.length;
  const cols = ["#bfdbfe","#bbf7d0","#fde68a","#fecaca","#e9d5ff","#fed7aa","#cbd5e1","#a7f3d0"];
  const parts = [];
  for (let i = 0; i < n; i++) {
    const a0 = -Math.PI / 2 + (2 * Math.PI * i) / n, a1 = -Math.PI / 2 + (2 * Math.PI * (i + 1)) / n;
    const mid = (a0 + a1) / 2;
    const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    parts.push(`<path d="M${cx} ${cy} L${x0.toFixed(1)} ${y0.toFixed(1)} A${r} ${r} 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)} Z" fill="${cols[i % cols.length]}" stroke="${INK}" stroke-width="1.2"/>`);
    parts.push(`<text x="${(cx + r * 0.62 * Math.cos(mid)).toFixed(1)}" y="${(cy + r * 0.62 * Math.sin(mid) + 3.5).toFixed(1)}" text-anchor="middle" font-size="10" font-weight="700" fill="${INK}">${slices[i]}</text>`);
  }
  parts.push(`<line x1="${cx}" y1="${cy}" x2="${cx + r * 0.45}" y2="${cy - r * 0.35}" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>`);
  parts.push(`<circle cx="${cx}" cy="${cy}" r="3.2" fill="${INK}"/>`);
  return `<span class="svgwrap"><svg width="${sz}" height="${sz}" viewBox="0 0 ${sz} ${sz}" xmlns="http://www.w3.org/2000/svg" font-family="AH,Arial">${parts.join("")}</svg></span>`;
}

function arraySvg(r, c, opts = {}) {
  const s = opts.s || 13, fill = opts.fill || "#2563eb", shape = opts.shape || "circle";
  const W = c * s + 6, Hh = r * s + 6;
  const parts = [];
  for (let i = 0; i < r; i++) {
    for (let j = 0; j < c; j++) {
      const cx = 3 + j * s + s / 2, cy = 3 + i * s + s / 2;
      if (shape === "square") parts.push(`<rect x="${3 + j * s + 1}" y="${3 + i * s + 1}" width="${s - 2}" height="${s - 2}" fill="${fill}" stroke="${INK}" stroke-width="0.9"/>`);
      else parts.push(`<circle cx="${cx}" cy="${cy}" r="${(s * 0.33).toFixed(1)}" fill="${fill}"/>`);
    }
  }
  return `<span class="svgwrap"><svg width="${W}" height="${Hh}" viewBox="0 0 ${W} ${Hh}" xmlns="http://www.w3.org/2000/svg">${parts.join("")}</svg></span>`;
}

function rectGridSvg(wUnits, hUnits, opts = {}) {
  const cs = opts.cs || 14;
  const W = wUnits * cs + 36, Hh = hUnits * cs + 26;
  const parts = [];
  for (let r = 0; r < hUnits; r++) {
    for (let c = 0; c < wUnits; c++) {
      parts.push(`<rect x="${12 + c * cs}" y="${8 + r * cs}" width="${cs}" height="${cs}" fill="#eff6ff" stroke="${opts.noGrid ? "none" : "#94a3b8"}" stroke-width="0.7"/>`);
    }
  }
  parts.push(`<rect x="12" y="8" width="${wUnits * cs}" height="${hUnits * cs}" fill="none" stroke="${INK}" stroke-width="1.6"/>`);
  if (opts.labelW) parts.push(`<text x="${12 + wUnits * cs / 2}" y="${8 + hUnits * cs + 14}" text-anchor="middle" font-size="10.5" font-weight="700" fill="${INK}">${opts.labelW}</text>`);
  if (opts.labelH) parts.push(`<text x="${16 + wUnits * cs}" y="${8 + hUnits * cs / 2 + 4}" text-anchor="start" font-size="10.5" font-weight="700" fill="${INK}">${opts.labelH}</text>`);
  return `<span class="svgwrap"><svg width="${W}" height="${Hh}" viewBox="0 0 ${W} ${Hh}" xmlns="http://www.w3.org/2000/svg" font-family="AH,Arial">${parts.join("")}</svg></span>`;
}

function shapeSvg(kind, opts = {}) {
  const sz = opts.size || 68, fill = opts.fill || "#eff6ff";
  const cx = sz / 2, cy = sz / 2, r = sz * 0.38;
  let body = "";
  const regPoly = n => {
    const pts = [];
    for (let i = 0; i < n; i++) {
      const a = -Math.PI / 2 + (2 * Math.PI * i) / n + (n === 4 ? Math.PI / 4 : 0);
      pts.push(`${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`);
    }
    return `<polygon points="${pts.join(" ")}" fill="${fill}" stroke="${INK}" stroke-width="1.6"/>`;
  };
  if (kind === "circle") body = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" stroke="${INK}" stroke-width="1.6"/>`;
  else if (kind === "triangle") body = regPoly(3);
  else if (kind === "square") body = `<rect x="${cx - r * 0.8}" y="${cy - r * 0.8}" width="${r * 1.6}" height="${r * 1.6}" fill="${fill}" stroke="${INK}" stroke-width="1.6"/>`;
  else if (kind === "rectangle") body = `<rect x="${cx - r * 1.05}" y="${cy - r * 0.62}" width="${r * 2.1}" height="${r * 1.24}" fill="${fill}" stroke="${INK}" stroke-width="1.6"/>`;
  else if (kind === "parallelogram") body = `<polygon points="${cx - r * 0.7},${cy - r * 0.6} ${cx + r * 1.05},${cy - r * 0.6} ${cx + r * 0.7},${cy + r * 0.6} ${cx - r * 1.05},${cy + r * 0.6}" fill="${fill}" stroke="${INK}" stroke-width="1.6"/>`;
  else if (kind === "rhombus") body = `<polygon points="${cx},${cy - r * 0.85} ${cx + r * 0.72},${cy} ${cx},${cy + r * 0.85} ${cx - r * 0.72},${cy}" fill="${fill}" stroke="${INK}" stroke-width="1.6"/>`;
  else if (kind === "trapezoid") body = `<polygon points="${cx - r * 0.55},${cy - r * 0.6} ${cx + r * 0.55},${cy - r * 0.6} ${cx + r},${cy + r * 0.6} ${cx - r},${cy + r * 0.6}" fill="${fill}" stroke="${INK}" stroke-width="1.6"/>`;
  else if (kind === "pentagon") body = regPoly(5);
  else if (kind === "hexagon") body = regPoly(6);
  else if (kind === "octagon") body = regPoly(8);
  else if (kind === "cube") body = `<rect x="14" y="22" width="30" height="30" fill="#dbeafe" stroke="${INK}" stroke-width="1.4"/><polygon points="14,22 26,12 56,12 44,22" fill="#eff6ff" stroke="${INK}" stroke-width="1.4"/><polygon points="44,22 56,12 56,42 44,52" fill="#bfdbfe" stroke="${INK}" stroke-width="1.4"/>`;
  else if (kind === "prism") body = `<rect x="8" y="24" width="38" height="24" fill="#dbeafe" stroke="${INK}" stroke-width="1.4"/><polygon points="8,24 20,14 58,14 46,24" fill="#eff6ff" stroke="${INK}" stroke-width="1.4"/><polygon points="46,24 58,14 58,38 46,48" fill="#bfdbfe" stroke="${INK}" stroke-width="1.4"/>`;
  else if (kind === "pyramid") body = `<polygon points="34,10 12,48 42,54" fill="#dbeafe" stroke="${INK}" stroke-width="1.4"/><polygon points="34,10 42,54 56,44" fill="#bfdbfe" stroke="${INK}" stroke-width="1.4"/><line x1="12" y1="48" x2="56" y2="44" stroke="#64748b" stroke-dasharray="3,2"/>`;
  else if (kind === "sphere") body = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#dbeafe" stroke="${INK}" stroke-width="1.5"/><ellipse cx="${cx}" cy="${cy}" rx="${r}" ry="${r * 0.34}" fill="none" stroke="#475569" stroke-width="1" stroke-dasharray="3,2"/>`;
  else if (kind === "cylinder") body = `<path d="M16 18 v30 a18 6 0 0 0 36 0 v-30" fill="#dbeafe" stroke="${INK}" stroke-width="1.4"/><ellipse cx="34" cy="18" rx="18" ry="6" fill="#eff6ff" stroke="${INK}" stroke-width="1.4"/>`;
  else if (kind === "cone") body = `<polygon points="34,10 15,48 53,48" fill="#dbeafe" stroke="${INK}" stroke-width="1.4"/><ellipse cx="34" cy="48" rx="19" ry="5.5" fill="#bfdbfe" stroke="${INK}" stroke-width="1.4"/>`;
  else body = regPoly(4);
  if (opts.symInteractive) {
    // Interactive symmetry lines (vertical, horizontal, diag1, diag2)
    const cand = [
      [cx, 4, cx, sz - 4],
      [4, cy, sz - 4, cy],
      [8, 8, sz - 8, sz - 8],
      [sz - 8, 8, 8, sz - 8]
    ];
    const ans = opts.symAns || [];
    const hits = (!opts.key) ? cand.map((ln, idx) =>
      `<line class="fi-sym-hit" data-idx="${idx}" x1="${ln[0]}" y1="${ln[1]}" x2="${ln[2]}" y2="${ln[3]}" stroke="transparent" stroke-width="10" style="cursor:pointer"/>` +
      `<circle class="fi-sym-hit" data-idx="${idx}" cx="${(ln[0] + ln[2]) * 0.15 + ln[0] * 0.7}" cy="${(ln[1] + ln[3]) * 0.15 + ln[1] * 0.7}" r="3" fill="#94a3b8" style="cursor:pointer"/>`
    ).join("") : ans.map(idx => `<line x1="${cand[idx][0]}" y1="${cand[idx][1]}" x2="${cand[idx][2]}" y2="${cand[idx][3]}" stroke="${KEYC}" stroke-width="2" stroke-dasharray="4,2"/>`).join("");
    const attrs = (!opts.key) ? ` data-fi-svg="sym" data-cand="${escAttr(JSON.stringify(cand))}" data-ans="${escAttr(JSON.stringify(ans))}" class="fi-svg-interactive"` : "";
    return `<span class="svgwrap"><svg width="${sz}" height="${sz}" viewBox="0 0 ${sz} ${sz}" xmlns="http://www.w3.org/2000/svg"${attrs}>${body}<g class="fi-layer"></g>${hits}</svg></span>`;
  }
  return `<span class="svgwrap"><svg width="${sz}" height="${sz}" viewBox="0 0 ${sz} ${sz}" xmlns="http://www.w3.org/2000/svg">${body}</svg></span>`;
}

function balanceScaleSvg(leftTxt, rightTxt) {
  return `<span class="svgwrap"><svg width="170" height="58" viewBox="0 0 170 58" xmlns="http://www.w3.org/2000/svg" font-family="AH,Arial">` +
    `<polygon points="85,34 73,54 97,54" fill="#cbd5e1" stroke="${INK}" stroke-width="1.3"/>` +
    `<line x1="20" y1="34" x2="150" y2="34" stroke="${INK}" stroke-width="2.2"/>` +
    `<rect x="10" y="10" width="62" height="22" rx="4" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.2"/>` +
    `<text x="41" y="25" text-anchor="middle" font-size="11.5" font-weight="700" fill="${INK}">${leftTxt}</text>` +
    `<rect x="98" y="10" width="62" height="22" rx="4" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.2"/>` +
    `<text x="129" y="25" text-anchor="middle" font-size="11.5" font-weight="700" fill="${INK}">${rightTxt}</text>` +
    `</svg></span>`;
}

function calendarHtml({ month = "October", startDay = 2, days = 31, highlight = [] }) {
  const hl = new Set(highlight);
  const hdrs = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
  let cells = [];
  for (let i = 0; i < startDay; i++) cells.push("");
  for (let d = 1; d <= days; d++) cells.push(d);
  while (cells.length % 7) cells.push("");
  let rows = "";
  for (let r = 0; r < cells.length; r += 7) {
    rows += "<tr>" + cells.slice(r, r + 7).map(v => `<td${hl.has(v) ? ' style="background:#fde68a;font-weight:700"' : ""}>${v}</td>`).join("") + "</tr>";
  }
  return `<div><div style="font-weight:700;font-size:11pt;text-align:center;margin-bottom:2px">${month}</div><table class="dtab"><tr>${hdrs.map(h => `<th>${h}</th>`).join("")}</tr>${rows}</table></div>`;
}
