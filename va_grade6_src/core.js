// Grade 6 Virginia 2023 SOL Worksheet Engine — Core Math, Layout, and SVG Visuals
"use strict";

// ---------------------------------------------------------------- exact fractions (supports negative rationals)
function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { [a, b] = [b, a % b]; } return a; }
function lcm(a, b) { return Math.abs(a / gcd(a, b) * b); }

class Q {
  constructor(n, d = 1) {
    if (!Number.isInteger(n) || !Number.isInteger(d) || d === 0) throw new Error(`bad fraction ${n}/${d}`);
    if (d < 0) { n = -n; d = -d; }
    const g = gcd(n, d) || 1;
    this.n = n / g;
    this.d = d / g;
  }
  static of(w, n = 0, d = 1) { return w < 0 ? new Q(w * d - n, d) : new Q(w * d + n, d); }
  static from(x) { return x instanceof Q ? x : Array.isArray(x) ? Q.of(...x) : new Q(x, 1); }
  add(o) { o = Q.from(o); return new Q(this.n * o.d + o.n * this.d, this.d * o.d); }
  sub(o) { o = Q.from(o); return new Q(this.n * o.d - o.n * this.d, this.d * o.d); }
  mul(o) { o = Q.from(o); return new Q(this.n * o.n, this.d * o.d); }
  div(o) { o = Q.from(o); return new Q(this.n * o.d, this.d * o.n); }
  neg() { return new Q(-this.n, this.d); }
  abs() { return new Q(Math.abs(this.n), this.d); }
  inv() { return new Q(this.d, this.n); }
  pow(k) { return new Q(this.n ** k, this.d ** k); }
  cmp(o) { o = Q.from(o); const x = this.n * o.d - o.n * this.d; return x < 0 ? -1 : x > 0 ? 1 : 0; }
  eq(o) { return this.cmp(o) === 0; }
  lt(o) { return this.cmp(o) < 0; }
  gt(o) { return this.cmp(o) > 0; }
  num() { return this.n / this.d; }
  floor() { return Math.floor(this.n / this.d); }
  trunc() { return Math.trunc(this.n / this.d); }
  toString() { return this.d === 1 ? `${this.n}` : `${this.n}/${this.d}`; }
}

const isPrime = n => n > 1 && [...Array(Math.max(0, Math.floor(Math.sqrt(n)) - 1)).keys()].every(i => n % (i + 2) !== 0);
const factorsOf = n => [...Array(n).keys()].map(i => i + 1).filter(k => n % k === 0);
function primeFactors(n) { const out = []; let p = 2; while (n > 1) { while (n % p === 0) { out.push(p); n /= p; } p++; } return out; }
const factorPairs = n => factorsOf(n).filter(a => a * a <= n).map(a => [a, n / a]);
const range = (a, b) => { const o = []; for (let i = a; i <= b; i++) o.push(i); return o; };
const sum = arr => arr.reduce((a, b) => a + b, 0);

function simplest(v) {
  v = Q.from(v);
  if (v.n < 0) { const [w, n, d] = simplest(v.neg()); return [-w, n, d]; }
  const w = v.floor(); const r = v.sub(w);
  return r.n ? [w, r.n, r.d] : [w, 0, 1];
}
function terminates(v) { let d = Q.from(v).d; while (d % 2 === 0) d /= 2; while (d % 5 === 0) d /= 5; return d === 1; }
function decStr(v, places) {
  v = Q.from(v); if (!terminates(v)) throw new Error(`${v} does not terminate`);
  let p = 0; while (v.mul(10 ** p).d !== 1) p++;
  if (places !== undefined) p = Math.max(p, places);
  const q = v.mul(10 ** p); let s = String(Math.abs(q.n));
  if (p) { s = s.padStart(p + 1, "0"); s = s.slice(0, -p) + "." + s.slice(-p); }
  return (q.n < 0 ? "−" : "") + s;
}
function repDec(v) {
  v = Q.from(v); if (terminates(v)) return decStr(v);
  const neg = v.n < 0; if (neg) v = v.neg();
  const w = v.floor(); let r = v.n - w * v.d; const q = v.d; const digits = [], seen = new Map();
  while (!seen.has(r)) { seen.set(r, digits.length); r *= 10; digits.push(String(Math.floor(r / q))); r %= q; }
  const st = seen.get(r), pre = digits.slice(0, st).join(""), block = digits.slice(st).join("");
  const reps = block.length === 1 ? 3 : block.length === 2 ? 2 : 1;
  return `${neg ? "−" : ""}${w}.${pre}${block.repeat(reps)}…`;
}
function pctStr(v) {
  const p = Q.from(v).mul(100);
  if (terminates(p)) return `${decStr(p)}%`;
  const r = Math.round(p.num() * 10) / 10;
  return `${r}%`;
}
function decValue(s) {
  s = s.replace(/−/g, "-");
  if (!s.endsWith("…")) { const neg = s.startsWith("-"); const b0 = neg ? s.slice(1) : s; const [a, b = ""] = b0.split("."); const q = new Q(parseInt(a + b, 10), 10 ** b.length); return neg ? q.neg() : q; }
  const body = s.slice(0, -1); const [a, b] = body.split(".");
  for (let tot = 1; tot <= b.length; tot++) for (let pre = 0; pre < tot; pre++) {
    const L = tot - pre, blk = b.slice(pre, pre + L), rest = b.slice(pre), reps = L === 1 ? 3 : L === 2 ? 2 : 1;
    if (rest === blk.repeat(reps)) {
      const P = 10 ** pre, B = 10 ** L - 1;
      return new Q(parseInt(a + b.slice(0, pre), 10), P).add(new Q(parseInt(blk, 10), P * B));
    }
  }
  throw new Error(`cannot read ${s}`);
}
function fmt(n) { return (n < 0 ? "−" : "") + Math.abs(n).toLocaleString("en-US"); }
function fmtInt(n) { return n < 0 ? `−${Math.abs(n)}` : String(n); }
function fmtDec(x, dp = 2) {
  const r = Math.round(x * (10 ** dp)) / (10 ** dp);
  const s = r.toFixed(dp).replace(/\.?0+$/, "");
  return r < 0 ? "−" + s.slice(1) : s;
}
function fmtMoney(cents) {
  const neg = cents < 0; const a = Math.abs(Math.round(cents));
  const d = Math.floor(a / 100), c = String(a % 100).padStart(2, "0");
  return `${neg ? "−" : ""}$${d}.${c}`;
}

// ---------------------------------------------------------------- seeded randomness & versions
function hashStr(s) { let h = 2166136261; for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }
class Rng {
  constructor(seed) { this.s = seed >>> 0; }
  next() { let t = (this.s += 0x6D2B79F5); t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }
  int(a, b) { return a + Math.floor(this.next() * (b - a + 1)); }
  pick(arr) { return arr[Math.floor(this.next() * arr.length)]; }
  shuffle(arr) { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(this.next() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
}
const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
/** Unlimited spreadsheet-style version label: 0->A..25->Z, 26->AA..51->AZ, 52->BA... */
function versionLabel(vi) {
  let n = Math.max(0, Math.floor(vi)), out = "";
  do { out = LETTERS[n % 26] + out; n = Math.floor(n / 26) - 1; } while (n >= 0);
  return out;
}
function parseVersionSpec(v) {
  if (typeof v === "number" && Number.isFinite(v) && v >= 0) return Math.floor(v);
  const s = String(v == null ? "A" : v).trim().toUpperCase();
  if (/^\d+$/.test(s)) return Math.max(0, parseInt(s, 10) - 1);
  if (/^[A-Z]+$/.test(s)) {
    let idx = 0;
    for (const ch of s) idx = idx * 26 + (ch.charCodeAt(0) - 64);
    return idx - 1;
  }
  throw new Error(`Invalid version "${v}"`);
}

class Ctx {
  constructor(code, vIndex, last, soft) {
    this.code = code; this.v = vIndex; this.version = versionLabel(vIndex);
    this.rng = new Rng(hashStr(code) ^ Math.imul(vIndex + 1, 2654435761));
    this.used = new Set(); this.last = last; this.soft = soft || new Set();
    this.plain = { 1: [], 2: [], 3: [] }; this.examples = {};
  }
  fresh(pool, k = 1, idf = String, spread = null) {
    const tier = p => { const id = idf(p); const l = this.last.get(id); return (l === undefined ? -1e9 : l) + (this.soft.has(id) ? 0.5 : 0); };
    const cand = this.rng.shuffle(pool.filter(p => !this.used.has(idf(p)))).sort((a, b) => tier(a) - tier(b));
    const out = [];
    for (const p of cand) {
      if (spread && out.some(q => spread(q) === spread(p))) continue;
      out.push(p); if (out.length === k) break;
    }
    if (out.length < k) {
      for (const p of cand) {
        if (!out.includes(p)) { out.push(p); if (out.length === k) break; }
      }
    }
    if (out.length < k) throw new Error(`${this.code}: only ${out.length} of ${k} items available`);
    out.forEach(p => this.used.add(idf(p)));
    return out;
  }
  /** Generate k novel items from a parametric factory fn(rng) -> item|null, avoiding repeats across versions. */
  gen(k, fn, idf = x => x.id || x.q || String(x), maxTries = 400) {
    const out = [], localSeen = new Set();
    // Phase 1: strictly avoid anything seen in prior versions or this version
    for (let t = 0; t < maxTries && out.length < k; t++) {
      const item = fn(this.rng, out.length);
      if (!item) continue;
      const id = String(idf(item));
      if (localSeen.has(id) || this.used.has(id) || this.last.has(id) || this.soft.has(id)) continue;
      localSeen.add(id); this.used.add(id); out.push(item);
    }
    // Phase 2: relax cross-version anti-repeat if pool is small, still keeping distinct within this sheet
    for (let t = 0; t < maxTries && out.length < k; t++) {
      const item = fn(this.rng, out.length);
      if (!item) continue;
      const id = String(idf(item));
      if (localSeen.has(id) || this.used.has(id)) continue;
      localSeen.add(id); this.used.add(id); out.push(item);
    }
    if (out.length < k) throw new CheckError(`${this.code}: gen produced ${out.length}/${k}`);
    return out;
  }
  one(pool, idf = String, spread = null) { return this.fresh(pool, 1, idf, spread)[0]; }
  rec(level, n, q, a, note = "", chk = null) { this.plain[level].push(chk ? { n: String(n), q, a, note, chk } : { n: String(n), q, a, note }); }
}
class CheckError extends Error {}
function need(cond, msg) { if (!cond) throw new CheckError(msg); }

const NAMES = ["Maya", "Devon", "Keisha", "Lucas", "Amina", "Mateo", "Priya", "Owen", "Nadia", "Caleb", "Sofia", "Eli", "Zoe", "Tariq", "Hannah", "Leo", "Tessa", "Noah", "Chloe", "Sam", "Ava", "Jordan", "Elena", "Marcus", "Liam", "Aria", "Isaac", "Nora", "Darius", "Mei", "Camila", "Ethan", "Yara", "Gavin", "Layla", "Julian", "Kendra", "Omar", "Clara", "Miles"];
function namer(ctx) {
  let pool = ctx.rng.shuffle(NAMES), idx = 0;
  return () => { if (idx >= pool.length) { pool = ctx.rng.shuffle(NAMES); idx = 0; } return pool[idx++]; };
}

// ---------------------------------------------------------------- numbers & HTML helpers
const V = t => Q.of(t[0], t[1], t[2]);
const T = t => (t[1] ? (t[0] ? `${fmtInt(t[0])} ${t[1]}/${t[2]}` : `${t[1]}/${t[2]}`) : fmtInt(t[0]));
const P = (n, d) => [0, n, d];
const properOf = d => range(1, d - 1).filter(n => gcd(n, d) === 1).map(n => P(n, d));
const frac = (n, d, cls = "") => `<span class="fr ${cls}"><span class="nu">${n}</span><span class="de">${d}</span></span>`;
function numHtml(w, n, d, cls = "") {
  const parts = [];
  if (w) parts.push(`<span class="wh ${cls}">${fmtInt(w)}</span>`);
  if (n) parts.push(frac(n, d, cls));
  if (!parts.length) parts.push(`<span class="wh ${cls}">0</span>`);
  return parts.length > 1 ? `<span class="mn">${parts.join("")}</span>` : parts[0];
}
const H = (t, cls = "") => numHtml(t[0], t[1], t[2], cls);
const htmlText = h => String(h).replace(/<span class="nu">([^<]*)<\/span><span class="de">([^<]*)<\/span>/g, "$1/$2")
  .replace(/<span class="wh[^"]*">([^<]*)<\/span>(?=<span class="fr)/g, "$1 ")
  .replace(/<sup>([^<]*)<\/sup>/g, "^$1")
  .replace(/<[^>]+>/g, "")
  .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
const valHtml = (v, cls = "") => {
  v = Q.from(v);
  if (v.n < 0) return `<span class="mn"><span class="wh ${cls}">−</span>${valHtml(v.neg(), cls)}</span>`;
  return H(simplest(v), cls);
};
const textVal = v => {
  v = Q.from(v);
  if (v.n < 0) return `−${textVal(v.neg())}`;
  return T(simplest(v));
};
const impHtml = (v, cls = "") => { v = Q.from(v); return v.d === 1 ? `<span class="wh ${cls}">${fmtInt(v.n)}</span>` : frac(fmtInt(v.n), v.d, cls); };
const D = (s, cls = "") => `<span class="dec ${cls}">${s}</span>`;
const op = s => `<span class="op">${s}</span>`;
const EQ = op("=");
const expHtml = (b, e, cls = "") => `<span class="expn ${cls}">${b}<sup>${e}</sup></span>`;
const absHtml = (inner, cls = "") => `<span class="absbar ${cls}">${inner}</span>`;
const escAttr = s => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// ---------------------------------------------------------------- page shell & layout
function header(title, sub, code, level, key) {
  const tag = `${code} · LEVEL ${level}`;
  const rowHtml = key ? `<div class="top"><div class="keybanner">ANSWER KEY</div><div class="tagr">${tag}</div></div>`
                      : `<div class="top"><div>Name: <input class="fi-hdr" type="text" data-fi-hdr="name" autocomplete="off" aria-label="Student name"></div><div class="date">Date: <input class="fi-hdr fi-date" type="text" data-fi-hdr="date" autocomplete="off" aria-label="Date"></div></div>`;
  return `${rowHtml}<div class="titlebar"><div class="title">${title}<small>${sub} · ${tag}</small></div></div>`;
}
function page(code, level, title, sub, directions, body, key, example = null, boxStyle = "", version = "", cls = "v2") {
  const ex = example ? `<div class="example"><span class="lbl">Example</span><span class="eq">${example}</span></div>` : "";
  const ver = version && version !== "A" ? ` · Version ${version}` : "";
  return `<div class="paper" data-sheet-role="${key ? "key" : "student"}" data-code="${escAttr(code)}" data-level="${level}" data-ver="${escAttr(version || "A")}"><div class="page ${cls}">${header(title, sub, code, level, key)}<div class="box" style="${boxStyle}">` +
    `<p class="dir"><b>Directions:</b> ${directions}</p>${ex}${body}</div>` +
    `<div class="foot">6th Grade Math · Virginia SOL ${code}${ver}</div></div></div>`;
}
function sheet(ctx, level, title, sub, dirs, bodyf, ex = null, boxStyle = "") {
  need(ex, `${ctx.code} Level ${level}: every sheet needs a worked example`);
  const exHtml = Array.isArray(ex) ? ex[0] : ex;
  if (Array.isArray(ex)) ctx.examples[level] = ex[1];
  return [false, true].map(k => page(ctx.code, level, title, sub, dirs, bodyf(k), k, exHtml, boxStyle, ctx.version));
}
const exParts = list => list.map(([lab, h]) => `<span class="exp">${lab ? `<b class="exl">${lab}</b>` : ""}<span class="${/class=/.test(h) ? "exm" : "exc"}">${h}</span></span>`).join("");
const part = (label, style = "", dir = "") => `<div class="part" style="${style}">${label}${dir ? `<span class="pd">${dir}</span>` : ""}</div>`;
function blank(key, html = "", size = "") {
  if (key) return `<span class="line ${size}"><span class="key">${html}</span></span>`;
  const ans = htmlText(html);
  const open = (!ans || /^example:/i.test(ans) || /^answers vary/i.test(ans) || /^any /i.test(ans)) ? ' data-open="1"' : "";
  return `<span class="line ${size} fi-wrap"><input class="fi-txt" type="text" size="1" data-fi="blank" data-ans="${escAttr(ans)}"${open} autocomplete="off" spellcheck="false" aria-label="Answer"></span>`;
}
function ansbox(key, html = "", w = "0.95in", h = "0.52in") {
  if (key) return `<span class="ansbox k" style="width:${w};height:${h};display:inline-flex;align-items:center;justify-content:center"><span class="key">${html}</span></span>`;
  const ans = htmlText(html);
  return `<span class="ansbox fi-box" style="width:${w};height:${h};display:inline-flex;align-items:center;justify-content:center"><input class="fi-txt fi-boxin" type="text" size="1" data-fi="blank" data-ans="${escAttr(ans)}" autocomplete="off" spellcheck="false" aria-label="Answer"></span>`;
}
const row = (qn, ...parts) => `<div class="row"><span class="qn">${qn}</span>${parts.join("")}</div>`;
const kstep = (key, html) => key ? `<div class="ks">${html}</div>` : `<div class="ks ksp"></div>`;
const qs = qn => (qn === null || qn === undefined || qn === "" ? "" : `<span class="qn">${qn})</span>`);
const eqrow = (qn, inner, key = false, step = "") => `<div class="er"><div class="row">${qs(qn)}${inner}</div>${kstep(key, step)}</div>`;
const eqrowIn = (qn, inner, key = false, step = "") => `<div class="er"><div class="row">${qs(qn)}${inner}${key && step ? `<span class="ks ksi">${step}</span>` : ""}</div></div>`;
const gcols = (n, items, gap = "0.28in") => `<div style="display:grid;grid-template-columns:repeat(${n},minmax(0,1fr));column-gap:${gap}">${items.join("")}</div>`;
const g2 = (items, gap) => gcols(2, items, gap);
const g3 = (items, gap = "0.18in") => gcols(3, items, gap);
const wline = key => key ? "" : `<div class="fi-wline-wrap"><input class="fi-wline" type="text" data-fi="wline" data-open="1" placeholder="Type your response here…" autocomplete="off" aria-label="Written response"></div>`;
const cellbox = (key, text, model = "", eq = "", step = "") => `<div class="stack"><div>${text}</div>${model}<div class="eqk">${eq}${key && step ? kstep(key, step) : ""}</div></div>`;

function cells(items, rows = null, cols = 2) {
  const n = items.length, lastRow = Math.floor((n - 1) / cols);
  const rc = Math.ceil(n / cols);
  const rowTpl = rows ? rows.join(" ") : `repeat(${rc}, minmax(0, 1fr))`;
  const body = items.map(([l, b], i) => {
    const span = i === n - 1 && n % cols !== 0, col = i % cols, rw = Math.floor(i / cols);
    const st = `${span ? "grid-column:1/-1;" : ""}border-right:${span || col === cols - 1 ? "none" : "1.3px solid #111"};border-bottom:${rw === lastRow ? "none" : "1.3px solid #111"}`;
    return `<div class="cell" style="${st}"><div class="q"><b>${l}.</b><div style="flex:1;min-width:0">${b}</div></div></div>`;
  }).join("");
  return `<div class="cells" style="grid-template-columns:repeat(${cols},minmax(0,1fr));grid-template-rows:${rowTpl}">${body}</div>`;
}
const wpCells = (items, rows = null, cols = 2) => `<div class="wpc" style="flex:1;display:flex;flex-direction:column;min-height:0">${cells(items, rows, cols)}</div>`;
const ROWS3 = ["1fr", "1fr", "1fr"];
const ROWS4 = ["1fr", "1fr", "1fr", "1fr"];
const ROWS2 = ["1fr", "1fr"];
const PB = "padding-bottom:0";
const numbered = arr => arr.map((b, i) => [String(i + 1), b]);
const lettered = arr => arr.map((b, i) => ["abcdefgh"[i], b]);

function wpBody(key, { text, unit = "", ans = "", steps = "", eq = "", model = "", lineSize = "s" }) {
  return `<div class="wp"><div class="wpt">${text}</div>${model}${eq ? `<div class="wpe"><span>Equation:</span>${blank(key, eq, "wpl")}</div>` : ""}<div class="wpw">${key && steps ? `<div class="wks">${steps}</div>` : ""}</div><div class="wpa"><span>Answer:</span>${blank(key, ans, `wpal ${lineSize}`)}${unit ? `<span class="wpu">${unit}</span>` : ""}</div></div>`;
}
function choices(key, opts, correct, letters = "abcdefgh") {
  const cs = new Set([].concat(correct));
  if (key) {
    return `<div class="mc${letters ? "" : " nl"}">${opts.map((o, i) => `<span class="${cs.has(i) ? "on" : ""}">${letters ? `<span class="lt">${letters[i]}.</span> ` : ""}${o}</span>`).join("")}</div>`;
  }
  const multi = cs.size > 1 || letters === "";
  return `<div class="mc${letters ? "" : " nl"}" data-fi="choice" data-multi="${multi ? "1" : "0"}">${opts.map((o, i) => `<span class="fi-opt" role="button" tabindex="0" data-idx="${i}" data-ok="${cs.has(i) ? "1" : "0"}">${letters ? `<span class="lt">${letters[i]}.</span> ` : ""}${o}</span>`).join("")}</div>`;
}
function words(key, opts, correct) {
  const cs = new Set([].concat(correct));
  if (key) {
    return `<span class="words">${opts.map((o, i) => `<span class="${cs.has(i) ? "on" : ""}">${o}</span>`).join("")}</span>`;
  }
  return `<span class="words" data-fi="words" data-multi="${cs.size > 1 ? "1" : "0"}">${opts.map((o, i) => `<span class="fi-opt" role="button" tabindex="0" data-idx="${i}" data-ok="${cs.has(i) ? "1" : "0"}">${o}</span>`).join("")}</span>`;
}
function cmpbox(key, sym = "") {
  if (key) return `<span class="cmp"><span class="key">${sym}</span></span>`;
  return `<button type="button" class="cmp fi-cmp" data-fi="cmp" data-ans="${escAttr(htmlText(sym))}" title="Click to choose <, >, or =" aria-label="Comparison symbol"></button>`;
}
function matchWidget(key, leftList, rightList, ansMap) {
  const rows = leftList.map((lt, i) => {
    const keyTag = key ? `<span class="key" style="margin-left:auto;margin-right:4pt;font-size:10.5pt">→ ${"ABCDEFGH"[ansMap[i]]}</span>` : "";
    const leftCell = `<div class="fi-mitem fi-ml${key ? " fi-linked" : ""}" data-side="L" data-i="${i}" tabindex="${key ? -1 : 0}" role="button"><span>${i + 1}) ${lt}</span>${keyTag}<span class="fi-mdot"></span></div>`;
    const rightCell = `<div class="fi-mitem fi-mr${key ? " fi-linked" : ""}" data-side="R" data-i="${i}" tabindex="${key ? -1 : 0}" role="button"><span class="fi-mdot"></span><span><b>${"ABCDEFGH"[i]}.</b> ${rightList[i]}</span></div>`;
    return `${leftCell}<div></div>${rightCell}`;
  }).join("");
  const hint = key ? "" : `<div class="fi-hint" style="margin-top:2pt">Click a term on the left, then click its matching definition on the right to draw a connecting line (click again to unlink).</div>`;
  return `<div class="fi-match-outer"><div class="fi-match" data-fi="match" data-ans="${escAttr(JSON.stringify(ansMap))}" data-key="${key ? "1" : "0"}"><svg class="fi-mlines" xmlns="http://www.w3.org/2000/svg"></svg>${rows}</div>${hint}</div>`;
}
function fblank(key, v = null, den = null, w = null) {
  const wh = w ? `<span class="wh${key ? " key" : ""}">${w}</span>` : "";
  if (key && v) { const [n, d] = v instanceof Q ? [v.n, v.d] : v; return `${wh}<span class="fb">${frac(n, d, "key")}</span>`; }
  const bot = den ? `<span class="fbd">${den}</span>` : `<span class="fbx"></span>`;
  return `${wh}<span class="fb"><span class="fr"><span class="nu"><span class="fbx"></span></span><span class="de">${bot}</span></span></span>`;
}
function recItems(ctx, level, items, useLetters = false) {
  items.forEach((it, i) => ctx.rec(level, useLetters ? "abcdefghij"[i] : i + 1, it.q, it.a, it.note || ""));
}

// ---------------------------------------------------------------- SVG visual library (monochrome-friendly, print-crisp)
const INK = "#111", SHADE = "#bdbdbd", SHADE2 = "#888", LIGHT = "#e5e5e5", KEYC = "#b3261e";

/** Hundred grid supporting <1% (fractional 1 square), 1-100%, and >100% (2 grids). */
function hundredGrid(pct, size = 100) {
  if (pct > 100) {
    const g1 = hundredGrid(100, size), g2 = hundredGrid(pct - 100, size);
    return `<span style="display:inline-flex;gap:8px;align-items:center">${g1}${g2}</span>`;
  }
  const c = size / 10;
  const o = [`<svg width="${size + 2}" height="${size + 2}" viewBox="-1 -1 ${size + 2} ${size + 2}" xmlns="http://www.w3.org/2000/svg">`];
  const full = Math.floor(pct), partPct = pct - full;
  for (let k = 0; k < 100; k++) {
    const i = Math.floor(k / 10), j = k % 10;
    const x = i * c, y = j * c;
    if (k < full) {
      o.push(`<rect x="${x.toFixed(2)}" y="${y.toFixed(2)}" width="${c.toFixed(2)}" height="${c.toFixed(2)}" fill="${SHADE}" stroke="#555" stroke-width="0.5"/>`);
    } else if (k === full && partPct > 0.001) {
      o.push(`<rect x="${x.toFixed(2)}" y="${y.toFixed(2)}" width="${c.toFixed(2)}" height="${c.toFixed(2)}" fill="#fff" stroke="#555" stroke-width="0.5"/>`);
      o.push(`<rect x="${x.toFixed(2)}" y="${y.toFixed(2)}" width="${(c * partPct).toFixed(2)}" height="${c.toFixed(2)}" fill="${INK}"/>`);
    } else {
      o.push(`<rect x="${x.toFixed(2)}" y="${y.toFixed(2)}" width="${c.toFixed(2)}" height="${c.toFixed(2)}" fill="#fff" stroke="#555" stroke-width="0.5"/>`);
    }
  }
  o.push(`<rect x="0" y="0" width="${size}" height="${size}" fill="none" stroke="${INK}" stroke-width="1.5"/>`);
  return o.join("") + "</svg>";
}

function barModel(n, d, width = 180, height = 22, wholes = 1, color = SHADE, g = 6) {
  const o = [`<svg width="${width}" height="${wholes * (height + g) - g + 2}" xmlns="http://www.w3.org/2000/svg">`];
  for (let b = 0; b < wholes; b++) {
    const y = b * (height + g);
    for (let k = 0; k < d; k++) {
      const idx = b * d + k;
      o.push(`<rect x="${(1 + k * (width - 2) / d).toFixed(2)}" y="${y + 1}" width="${((width - 2) / d).toFixed(2)}" height="${height - 2}" fill="${idx < n ? color : "#fff"}" stroke="${INK}" stroke-width="1.1"/>`);
    }
  }
  return o.join("") + "</svg>";
}

function svgLabel(x, y, lab, color = INK, weight = 400, size = 12) {
  if (typeof lab === "string" || typeof lab === "number") {
    return `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="middle" fill="${color}" font-weight="${weight}" font-size="${size}">${lab}</text>`;
  }
  const [w, n, d] = lab.length === 2 ? [null, ...lab] : lab;
  const fx = x + (w !== null ? 6 : 0); const o = [];
  if (w !== null) o.push(`<text x="${(x - 6).toFixed(1)}" y="${(y - 2).toFixed(1)}" text-anchor="end" fill="${color}" font-weight="${weight}" font-size="${size + 1}">${w}</text>`);
  const bw = 7 + 4 * Math.max(String(n).length, String(d).length);
  o.push(`<text x="${fx.toFixed(1)}" y="${(y - 8).toFixed(1)}" text-anchor="middle" fill="${color}" font-weight="${weight}" font-size="${size - 1}">${n}</text>`);
  o.push(`<line x1="${(fx - bw / 2).toFixed(1)}" y1="${(y - 5).toFixed(1)}" x2="${(fx + bw / 2).toFixed(1)}" y2="${(y - 5).toFixed(1)}" stroke="${color}" stroke-width="1"/>`);
  o.push(`<text x="${fx.toFixed(1)}" y="${(y + 5).toFixed(1)}" text-anchor="middle" fill="${color}" font-weight="${weight}" font-size="${size - 1}">${d}</text>`);
  return o.join("");
}

function numberLine({ ticks, below = {}, above = {}, keyBelow = {}, points = {}, keyPoints = {}, width = 320, height = 56, size = 11 }) {
  const L = 18, Rr = width - 18, y = Math.round(height * 0.52);
  const o = [`<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg" font-family="AH, Arial" font-size="${size}">`,
    `<line x1="${L - 10}" y1="${y}" x2="${Rr + 10}" y2="${y}" stroke="${INK}" stroke-width="1.4"/>`,
    `<path d="M${L - 14} ${y} l6 -4 v8 z M${Rr + 14} ${y} l-6 -4 v8 z" fill="${INK}"/>`];
  for (let i = 0; i <= ticks; i++) {
    const x = L + (Rr - L) * i / ticks, big = i === 0 || i === ticks;
    o.push(`<line x1="${x.toFixed(1)}" y1="${y - (big ? 8 : 5)}" x2="${x.toFixed(1)}" y2="${y + (big ? 8 : 5)}" stroke="${INK}" stroke-width="${big ? 1.5 : 1}"/>`);
    if (i in below) o.push(svgLabel(x, y + 21, below[i], INK, 400, size));
    if (i in keyBelow) o.push(svgLabel(x, y + 21, keyBelow[i], KEYC, 700, size));
    if (i in above) o.push(svgLabel(x, y - 12, above[i], INK, 400, size));
    if (i in points) o.push(`<circle cx="${x.toFixed(1)}" cy="${y}" r="4.2" fill="${INK}"/><text x="${x.toFixed(1)}" y="${y - 11}" text-anchor="middle" font-weight="700" fill="${INK}" font-size="${size + 1}">${points[i]}</text>`);
    if (i in keyPoints) o.push(`<circle cx="${x.toFixed(1)}" cy="${y}" r="4.5" fill="${KEYC}"/><text x="${x.toFixed(1)}" y="${y - 11}" text-anchor="middle" font-weight="700" fill="${KEYC}" font-size="${size + 1}">${keyPoints[i]}</text>`);
  }
  return o.join("") + "</svg>";
}

/** Integer number line (horizontal or vertical), optional curved jumps for integer operations. */
function intLine({ min = -10, max = 10, step = 1, labelStep = 2, points = [], keyPoints = [], jumps = [], vertical = false, interactive = false, targetPts = null, width = 330, height = 56, size = 10.5 } = {}) {
  const o = [];
  if (!vertical) {
    const L = 18, Rr = width - 18, y = jumps.length ? Math.round(height * 0.66) : Math.round(height * 0.54);
    const sx = v => L + (Rr - L) * (v - min) / (max - min);
    const iAttr = interactive
      ? ` class="fi-svg" data-fi-svg="intline" data-min="${min}" data-max="${max}" data-step="${step}" data-l="${L}" data-r="${Rr}" data-y="${y}" data-size="${size}" data-targets="${escAttr(JSON.stringify(targetPts || []))}"`
      : "";
    o.push(`<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg" font-family="AH, Arial" font-size="${size}"${iAttr}>`);
    o.push(`<line x1="${L - 10}" y1="${y}" x2="${Rr + 10}" y2="${y}" stroke="${INK}" stroke-width="1.4"/>`);
    o.push(`<path d="M${L - 14} ${y} l6 -4 v8 z M${Rr + 14} ${y} l-6 -4 v8 z" fill="${INK}"/>`);
    for (let v = min; v <= max; v += step) {
      const x = sx(v), isZero = v === 0, showLab = isZero || ((v - min) % labelStep === 0);
      o.push(`<line x1="${x.toFixed(1)}" y1="${y - (isZero ? 8 : 5)}" x2="${x.toFixed(1)}" y2="${y + (isZero ? 8 : 5)}" stroke="${INK}" stroke-width="${isZero ? 1.8 : 1}"/>`);
      if (showLab) o.push(`<text x="${x.toFixed(1)}" y="${y + 18}" text-anchor="middle" font-weight="${isZero ? 700 : 400}" fill="${INK}">${fmtInt(v)}</text>`);
    }
    jumps.forEach((j, idx) => {
      const x1 = sx(j.from), x2 = sx(j.to), mx = (x1 + x2) / 2, h = 14 + idx * 10;
      const col = j.key ? KEYC : INK;
      o.push(`<path d="M${x1.toFixed(1)} ${y - 5} Q${mx.toFixed(1)} ${(y - 5 - h).toFixed(1)} ${x2.toFixed(1)} ${y - 6}" fill="none" stroke="${col}" stroke-width="1.5"/>`);
      const dir = x2 >= x1 ? 1 : -1;
      o.push(`<path d="M${x2.toFixed(1)} ${y - 6} l${-5 * dir} -4 l1 6 z" fill="${col}"/>`);
      if (j.label) o.push(`<text x="${mx.toFixed(1)}" y="${(y - 8 - h * 0.55).toFixed(1)}" text-anchor="middle" font-size="10" font-weight="700" fill="${col}">${j.label}</text>`);
    });
    for (const p of points) {
      const x = sx(p.v);
      o.push(`<circle cx="${x.toFixed(1)}" cy="${y}" r="4.2" fill="${INK}"/>`);
      if (p.lab) o.push(`<text x="${x.toFixed(1)}" y="${y - 10}" text-anchor="middle" font-weight="700" fill="${INK}" font-size="${size + 1}">${p.lab}</text>`);
    }
    for (const p of keyPoints) {
      const x = sx(p.v);
      o.push(`<circle cx="${x.toFixed(1)}" cy="${y}" r="4.5" fill="${KEYC}"/>`);
      if (p.lab) o.push(`<text x="${x.toFixed(1)}" y="${y - 10}" text-anchor="middle" font-weight="700" fill="${KEYC}" font-size="${size + 1}">${p.lab}</text>`);
    }
    if (interactive) {
      o.push(`<g class="fi-layer"></g>`);
      for (let v = min; v <= max; v += step) {
        const x = sx(v);
        o.push(`<circle class="fi-hit" cx="${x.toFixed(1)}" cy="${y}" r="7.5" fill="transparent" data-v="${v}"><title>Click to plot ${fmtInt(v)}</title></circle>`);
      }
    }
    return o.join("") + "</svg>";
  } else {
    const T = 16, B = height - 16, x = Math.round(width * 0.5);
    const sy = v => B - (B - T) * (v - min) / (max - min);
    o.push(`<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg" font-family="AH, Arial" font-size="${size}">`);
    o.push(`<line x1="${x}" y1="${T - 8}" x2="${x}" y2="${B + 8}" stroke="${INK}" stroke-width="1.4"/>`);
    o.push(`<path d="M${x} ${T - 12} l-4 6 h8 z M${x} ${B + 12} l-4 -6 h8 z" fill="${INK}"/>`);
    for (let v = min; v <= max; v += step) {
      const y = sy(v), isZero = v === 0, showLab = isZero || ((v - min) % labelStep === 0);
      o.push(`<line x1="${x - (isZero ? 7 : 4)}" y1="${y.toFixed(1)}" x2="${x + (isZero ? 7 : 4)}" y2="${y.toFixed(1)}" stroke="${INK}" stroke-width="${isZero ? 1.8 : 1}"/>`);
      if (showLab) o.push(`<text x="${x - 10}" y="${(y + 3.5).toFixed(1)}" text-anchor="end" font-weight="${isZero ? 700 : 400}" fill="${INK}">${fmtInt(v)}</text>`);
    }
    for (const p of points) {
      const y = sy(p.v);
      o.push(`<circle cx="${x}" cy="${y.toFixed(1)}" r="4.2" fill="${INK}"/>`);
      if (p.lab) o.push(`<text x="${x + 12}" y="${(y + 4).toFixed(1)}" text-anchor="start" font-weight="700" fill="${INK}" font-size="${size + 1}">${p.lab}</text>`);
    }
    for (const p of keyPoints) {
      const y = sy(p.v);
      o.push(`<circle cx="${x}" cy="${y.toFixed(1)}" r="4.5" fill="${KEYC}"/>`);
      if (p.lab) o.push(`<text x="${x + 12}" y="${(y + 4).toFixed(1)}" text-anchor="start" font-weight="700" fill="${KEYC}" font-size="${size + 1}">${p.lab}</text>`);
    }
    return o.join("") + "</svg>";
  }
}

/** Inequality graph on a number line (open/closed dot + thick ray). */
function ineqLine({ min = -6, max = 6, c = 2, op = ">", showGraph = true, isKey = false, interactive = false, width = 270, height = 46, size = 10 } = {}) {
  const L = 18, Rr = width - 18, y = 20;
  const sx = v => L + (Rr - L) * (v - min) / (max - min);
  const o = [`<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg" font-family="AH, Arial" font-size="${size}"${interactive ? ` class="fi-svg"` : ""}>`,
    `<line x1="${L - 10}" y1="${y}" x2="${Rr + 10}" y2="${y}" stroke="${INK}" stroke-width="1.3"/>`,
    `<path d="M${L - 14} ${y} l6 -3.5 v7 z M${Rr + 14} ${y} l-6 -3.5 v7 z" fill="${INK}"/>`];
  const lstep = (max - min) > 12 ? 2 : 1;
  for (let v = min; v <= max; v++) {
    const x = sx(v);
    o.push(`<line x1="${x.toFixed(1)}" y1="${y - (v === 0 ? 7 : 4)}" x2="${x.toFixed(1)}" y2="${y + (v === 0 ? 7 : 4)}" stroke="${INK}" stroke-width="${v === 0 ? 1.6 : 0.9}"/>`);
    if ((v - min) % lstep === 0 || v === 0) o.push(`<text x="${x.toFixed(1)}" y="${y + 18}" text-anchor="middle" fill="${INK}" font-weight="${v === 0 ? 700 : 400}">${fmtInt(v)}</text>`);
  }
  if (showGraph) {
    const col = isKey ? KEYC : INK;
    const cx = sx(c), right = (op === ">" || op === "≥"), closed = (op === "≥" || op === "≤");
    const tx = right ? Rr + 9 : L - 9;
    o.push(`<line x1="${cx.toFixed(1)}" y1="${y}" x2="${tx.toFixed(1)}" y2="${y}" stroke="${col}" stroke-width="3.6"/>`);
    o.push(right ? `<path d="M${Rr + 14} ${y} l-8 -5 v10 z" fill="${col}"/>` : `<path d="M${L - 14} ${y} l8 -5 v10 z" fill="${col}"/>`);
    o.push(`<circle cx="${cx.toFixed(1)}" cy="${y}" r="5" fill="${closed ? col : "#fff"}" stroke="${col}" stroke-width="2"/>`);
  }
  if (interactive) {
    o.push(`<g class="fi-layer"></g>`);
    for (let v = min; v <= max; v++) {
      const x = sx(v);
      o.push(`<circle class="fi-hit" cx="${x.toFixed(1)}" cy="${y}" r="8" fill="transparent" data-v="${v}"><title>Click to set endpoint at ${fmtInt(v)}</title></circle>`);
    }
  }
  const svg = o.join("") + "</svg>";
  if (!interactive) return svg;
  return `<div class="fi-ineq-wrap" data-fi-svg="ineq" data-min="${min}" data-max="${max}" data-l="${L}" data-r="${Rr}" data-y="${y}" data-target-c="${c}" data-target-op="${escAttr(op)}">${svg}` +
    `<div class="fi-ineq-ctl">` +
    `<button type="button" data-act="open" title="Open circle (< or >)">○ Open</button>` +
    `<button type="button" data-act="closed" class="on" title="Closed circle (≤ or ≥)">● Closed</button>` +
    `<button type="button" data-act="left" title="Shade left">← Left</button>` +
    `<button type="button" data-act="right" class="on" title="Shade right">Right →</button>` +
    `</div></div>`;
}

/** Two-color integer counters: positive = white circle with +, negative = dark circle with − */
function countersSVG(pos, neg, { showPairs = false, r = 9 } = {}) {
  const cols = Math.max(pos, neg, 1), pad = 4, dx = r * 2 + 5, dy = r * 2 + 6;
  const rows = (pos > 0 && neg > 0) ? 2 : 1;
  const w = Math.max(cols * dx + pad * 2, 44), h = rows * dy + pad * 2;
  const o = [`<svg width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg" font-family="AH, Arial" font-size="12">`];
  const pairs = Math.min(pos, neg);
  if (showPairs && pairs > 0) {
    for (let i = 0; i < pairs; i++) {
      const x = pad + i * dx;
      o.push(`<rect x="${x}" y="${pad - 1}" width="${r * 2 + 2}" height="${dy * 2 - 2}" rx="8" fill="none" stroke="${KEYC}" stroke-width="1.3" stroke-dasharray="3,2"/>`);
    }
  }
  const yPos = pad + r + 1, yNeg = pos > 0 ? pad + dy + r + 1 : pad + r + 1;
  for (let i = 0; i < pos; i++) {
    const cx = pad + r + 1 + i * dx;
    o.push(`<circle cx="${cx}" cy="${yPos}" r="${r}" fill="#fff" stroke="${INK}" stroke-width="1.4"/><text x="${cx}" y="${yPos + 4.5}" text-anchor="middle" font-weight="700" fill="${INK}">+</text>`);
  }
  for (let i = 0; i < neg; i++) {
    const cx = pad + r + 1 + i * dx;
    o.push(`<circle cx="${cx}" cy="${yNeg}" r="${r}" fill="#333" stroke="${INK}" stroke-width="1.4"/><text x="${cx}" y="${yNeg + 4.5}" text-anchor="middle" font-weight="700" fill="#fff">−</text>`);
  }
  return o.join("") + "</svg>";
}

/** Perfect-square grid (n x n) or rectangular grid (r x c). */
function squareGrid(r, c = r, maxDim = 76) {
  const s = Math.min(Math.floor(maxDim / Math.max(r, c)), 14);
  const w = c * s, h = r * s;
  const o = [`<svg width="${w + 2}" height="${h + 2}" viewBox="-1 -1 ${w + 2} ${h + 2}" xmlns="http://www.w3.org/2000/svg">`];
  for (let i = 0; i < r; i++) for (let j = 0; j < c; j++) {
    o.push(`<rect x="${j * s}" y="${i * s}" width="${s}" height="${s}" fill="${LIGHT}" stroke="${INK}" stroke-width="0.9"/>`);
  }
  o.push(`<rect x="0" y="0" width="${w}" height="${h}" fill="none" stroke="${INK}" stroke-width="1.5"/>`);
  return o.join("") + "</svg>";
}

/** Area model for fraction multiplication (a/b × c/d): cols=b (shade a), rows=d (shade c). */
function fracAreaSVG(a, b, c, d, { w = 120, h = 84 } = {}) {
  const cw = w / b, ch = h / d;
  const o = [`<svg width="${w + 4}" height="${h + 4}" viewBox="-2 -2 ${w + 4} ${h + 4}" xmlns="http://www.w3.org/2000/svg">`];
  for (let r = 0; r < d; r++) for (let col = 0; col < b; col++) {
    const inA = col < a, inC = r < c;
    const fill = (inA && inC) ? "#666" : (inA || inC) ? "#dedede" : "#fff";
    o.push(`<rect x="${(col * cw).toFixed(2)}" y="${(r * ch).toFixed(2)}" width="${cw.toFixed(2)}" height="${ch.toFixed(2)}" fill="${fill}" stroke="${INK}" stroke-width="0.9"/>`);
  }
  o.push(`<rect x="0" y="0" width="${w}" height="${h}" fill="none" stroke="${INK}" stroke-width="1.8"/>`);
  return o.join("") + "</svg>";
}

/** Circle SVG for 6.MG.1: shows center, optional radius, diameter, chord, shaded interior, labels. */
function circleSVG({ size = 108, mode = "radius", label = "", showCenter = true, angle = 0 } = {}) {
  const cx = size / 2, cy = size / 2, r = size * 0.39;
  const o = [`<svg width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg" font-family="AH, Arial" font-size="11.5">`];
  const fill = mode === "area" ? LIGHT : "#fff";
  const sw = mode === "circumference" ? 3 : 1.6;
  o.push(`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" stroke="${INK}" stroke-width="${sw}"/>`);
  if (mode === "radius") {
    const x2 = cx + r * Math.cos(angle), y2 = cy + r * Math.sin(angle);
    o.push(`<line x1="${cx}" y1="${cy}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${INK}" stroke-width="1.8"/>`);
    if (label) o.push(`<text x="${((cx + x2) / 2).toFixed(1)}" y="${((cy + y2) / 2 - 6).toFixed(1)}" text-anchor="middle" font-weight="700" fill="${INK}">${label}</text>`);
  } else if (mode === "diameter") {
    o.push(`<line x1="${(cx - r).toFixed(1)}" y1="${cy}" x2="${(cx + r).toFixed(1)}" y2="${cy}" stroke="${INK}" stroke-width="1.8"/>`);
    if (label) o.push(`<text x="${cx}" y="${cy - 7}" text-anchor="middle" font-weight="700" fill="${INK}">${label}</text>`);
  } else if (mode === "chord") {
    const a1 = -2.35, a2 = -0.78;
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    const x2 = cx + r * Math.cos(a2), y2 = cy + r * Math.sin(a2);
    o.push(`<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${INK}" stroke-width="2"/>`);
    o.push(`<circle cx="${x1.toFixed(1)}" cy="${y1.toFixed(1)}" r="2.6" fill="${INK}"/><circle cx="${x2.toFixed(1)}" cy="${y2.toFixed(1)}" r="2.6" fill="${INK}"/>`);
    if (label) o.push(`<text x="${cx}" y="${y1 - 6}" text-anchor="middle" font-weight="700" fill="${INK}">${label}</text>`);
  } else if (mode === "parts") {
    // Labeled A-B diameter, O-C radius, D-E chord
    o.push(`<line x1="${(cx - r).toFixed(1)}" y1="${cy}" x2="${(cx + r).toFixed(1)}" y2="${cy}" stroke="${INK}" stroke-width="1.6"/>`);
    o.push(`<text x="${(cx - r - 8).toFixed(1)}" y="${cy + 4}" font-weight="700">A</text><text x="${(cx + r + 3).toFixed(1)}" y="${cy + 4}" font-weight="700">B</text>`);
    const rx = cx + r * Math.cos(-0.9), ry = cy + r * Math.sin(-0.9);
    o.push(`<line x1="${cx}" y1="${cy}" x2="${rx.toFixed(1)}" y2="${ry.toFixed(1)}" stroke="${INK}" stroke-width="1.6"/>`);
    o.push(`<text x="${(rx + 3).toFixed(1)}" y="${(ry - 2).toFixed(1)}" font-weight="700">C</text>`);
    const x1 = cx + r * Math.cos(2.4), y1 = cy + r * Math.sin(2.4);
    const x2 = cx + r * Math.cos(0.75), y2 = cy + r * Math.sin(0.75);
    o.push(`<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${INK}" stroke-width="1.6"/>`);
    o.push(`<text x="${(x1 - 9).toFixed(1)}" y="${(y1 + 9).toFixed(1)}" font-weight="700">D</text><text x="${(x2 + 2).toFixed(1)}" y="${(y2 + 9).toFixed(1)}" font-weight="700">E</text>`);
    o.push(`<text x="${cx - 10}" y="${cy - 5}" font-weight="700">O</text>`);
  }
  if (showCenter) o.push(`<circle cx="${cx}" cy="${cy}" r="2.8" fill="${INK}"/>`);
  return o.join("") + "</svg>";
}

/** Parallelogram SVG with dashed height, right-angle mark, and optional side label. */
function paraSVG({ bLab = "", hLab = "", sLab = "", showCut = false, interactive = false, w = 170, h = 88 } = {}) {
  const padX = 16, padY = 14, bw = 104, sh = 50, slant = 28;
  const x0 = padX, y0 = padY + sh;
  const x1 = x0 + bw, y1 = y0;
  const x2 = x1 + slant, y2 = padY;
  const x3 = x0 + slant, y3 = padY;
  const iAttr = (showCut && interactive) ? ` class="fi-svg" data-fi-svg="paracut" data-dx="${bw}"` : "";
  const o = [`<svg width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg" font-family="AH, Arial" font-size="11.5"${iAttr}>`];
  if (showCut && interactive) {
    // Ghost cut-off slot on left and target rectangle slot on right
    o.push(`<polygon points="${x0},${y0} ${x3},${y0} ${x3},${y3}" fill="none" stroke="#bbb" stroke-width="1" stroke-dasharray="3,2"/>`);
    o.push(`<polygon points="${x1},${y0} ${x2},${y0} ${x2},${y2}" fill="rgba(26,86,219,0.06)" stroke="#7fa7ee" stroke-width="1.2" stroke-dasharray="3,2"/>`);
    // Fixed main trapezoid body
    o.push(`<polygon points="${x3},${y0} ${x1},${y1} ${x2},${y2} ${x3},${y3}" fill="#f5f5f5" stroke="${INK}" stroke-width="1.6"/>`);
    // Draggable / clickable cut triangle
    o.push(`<g class="fi-slide-tri" data-slid="0" style="cursor:grab;transition:transform 0.25s ease">`);
    o.push(`<polygon points="${x0},${y0} ${x3},${y0} ${x3},${y3}" fill="#bfd4fa" stroke="#1a56db" stroke-width="1.5"/>`);
    o.push(`<text x="${(x0 + x3 * 2) / 3}" y="${(y0 * 2 + y3) / 3 + 4}" text-anchor="middle" font-size="11" font-weight="700" fill="#1a56db">→</text>`);
    o.push(`</g>`);
  } else {
    o.push(`<polygon points="${x0},${y0} ${x1},${y1} ${x2},${y2} ${x3},${y3}" fill="${showCut ? "#f5f5f5" : "#fff"}" stroke="${INK}" stroke-width="1.6"/>`);
    if (showCut) {
      o.push(`<polygon points="${x0},${y0} ${x3},${y0} ${x3},${y3}" fill="${SHADE}" stroke="${INK}" stroke-width="1.2" stroke-dasharray="3,2"/>`);
    }
  }
  // Dashed altitude from (x3, y3) down to (x3, y0)
  o.push(`<line x1="${x3}" y1="${y3}" x2="${x3}" y2="${y0}" stroke="${INK}" stroke-width="1.3" stroke-dasharray="4,3"/>`);
  o.push(`<polyline points="${x3},${y0 - 7} ${x3 + 7},${y0 - 7} ${x3 + 7},${y0}" fill="none" stroke="${INK}" stroke-width="1.1"/>`);
  if (bLab) o.push(`<text x="${(x0 + x1) / 2}" y="${y0 + 16}" text-anchor="middle" font-weight="700">${bLab}</text>`);
  if (hLab) o.push(`<text x="${x3 + 5}" y="${(y3 + y0) / 2 + 4}" text-anchor="start" font-weight="700">${hLab}</text>`);
  if (sLab) o.push(`<text x="${(x1 + x2) / 2 + 8}" y="${(y1 + y2) / 2 + 4}" text-anchor="start">${sLab}</text>`);
  const svg = o.join("") + "</svg>";
  if (showCut && interactive) {
    return `<div class="fi-para-wrap">${svg}<div class="fi-hint">Drag or click shaded triangle →</div></div>`;
  }
  return svg;
}

/** Triangle SVG (acute or right) with dashed height, base, optional side lengths. */
function triAreaSVG({ bLab = "", hLab = "", s1Lab = "", s2Lab = "", right = false, showRect = false, w = 165, h = 88 } = {}) {
  const x0 = 24, y0 = 66, bw = 110, th = 50;
  const x1 = x0 + bw, y1 = y0;
  const ax = right ? x0 : x0 + 38, ay = y0 - th;
  const o = [`<svg width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg" font-family="AH, Arial" font-size="11.5">`];
  if (showRect) {
    o.push(`<rect x="${x0}" y="${ay}" width="${bw}" height="${th}" fill="none" stroke="#888" stroke-width="1.2" stroke-dasharray="4,3"/>`);
  }
  o.push(`<polygon points="${x0},${y0} ${x1},${y1} ${ax},${ay}" fill="${showRect ? LIGHT : "#fff"}" stroke="${INK}" stroke-width="1.6"/>`);
  if (!right) {
    o.push(`<line x1="${ax}" y1="${ay}" x2="${ax}" y2="${y0}" stroke="${INK}" stroke-width="1.3" stroke-dasharray="4,3"/>`);
    o.push(`<polyline points="${ax},${y0 - 7} ${ax + 7},${y0 - 7} ${ax + 7},${y0}" fill="none" stroke="${INK}" stroke-width="1.1"/>`);
    if (hLab) o.push(`<text x="${ax + 5}" y="${(ay + y0) / 2 + 4}" text-anchor="start" font-weight="700">${hLab}</text>`);
  } else {
    o.push(`<polyline points="${x0},${y0 - 8} ${x0 + 8},${y0 - 8} ${x0 + 8},${y0}" fill="none" stroke="${INK}" stroke-width="1.2"/>`);
    if (hLab) o.push(`<text x="${x0 - 5}" y="${(ay + y0) / 2 + 4}" text-anchor="end" font-weight="700">${hLab}</text>`);
  }
  if (bLab) o.push(`<text x="${(x0 + x1) / 2}" y="${y0 + 16}" text-anchor="middle" font-weight="700">${bLab}</text>`);
  if (s1Lab) o.push(`<text x="${(x0 + ax) / 2 - 7}" y="${(y0 + ay) / 2}" text-anchor="end">${s1Lab}</text>`);
  if (s2Lab) o.push(`<text x="${(x1 + ax) / 2 + 7}" y="${(y1 + ay) / 2}" text-anchor="start">${s2Lab}</text>`);
  return o.join("") + "</svg>";
}

/** 4-quadrant (or Quadrant I) coordinate plane. */
function coordPlane({ min = -5, max = 5, points = [], keyPoints = [], poly = null, keyPoly = null, showQuads = false, q1Only = false, xMax = 6, yMax = 6, xLabel = "x", yLabel = "y", yStep = 1, xStep = 1, linePts = null, interactive = false, mode = "points", targetPts = null, labels = null, size = 156 } = {}) {
  const pad = 18;
  const xmin = q1Only ? 0 : min, xmax = q1Only ? xMax : max;
  const ymin = q1Only ? 0 : min, ymax = q1Only ? yMax : max;
  const W = size, Hh = size;
  const sx = x => pad + (W - 2 * pad) * (x - xmin) / (xmax - xmin);
  const sy = y => Hh - pad - (Hh - 2 * pad) * (y - ymin) / (ymax - ymin);
  const iAttr = interactive
    ? ` class="fi-svg" data-fi-svg="coord" data-mode="${mode}" data-xmin="${xmin}" data-xmax="${xmax}" data-ymin="${ymin}" data-ymax="${ymax}" data-xstep="${xStep}" data-ystep="${yStep}" data-pad="${pad}" data-size="${size}" data-targets="${escAttr(JSON.stringify(targetPts || []))}" data-labels="${escAttr(JSON.stringify(labels || []))}"`
    : "";
  const o = [`<svg width="${W}" height="${Hh}" xmlns="http://www.w3.org/2000/svg" font-family="AH, Arial" font-size="9"${iAttr}>`];
  // Grid lines
  for (let x = xmin; x <= xmax; x += xStep) {
    const px = sx(x);
    o.push(`<line x1="${px.toFixed(1)}" y1="${pad}" x2="${px.toFixed(1)}" y2="${Hh - pad}" stroke="#d8d8d8" stroke-width="0.8"/>`);
  }
  for (let y = ymin; y <= ymax; y += yStep) {
    const py = sy(y);
    o.push(`<line x1="${pad}" y1="${py.toFixed(1)}" x2="${W - pad}" y2="${py.toFixed(1)}" stroke="#d8d8d8" stroke-width="0.8"/>`);
  }
  // Axes
  const x0 = sx(0), y0 = sy(0);
  o.push(`<line x1="${pad - 5}" y1="${y0.toFixed(1)}" x2="${W - pad + 7}" y2="${y0.toFixed(1)}" stroke="${INK}" stroke-width="1.5"/>`);
  o.push(`<line x1="${x0.toFixed(1)}" y1="${Hh - pad + 5}" x2="${x0.toFixed(1)}" y2="${pad - 7}" stroke="${INK}" stroke-width="1.5"/>`);
  o.push(`<path d="M${W - pad + 10} ${y0.toFixed(1)} l-5 -3 v6 z M${x0.toFixed(1)} ${pad - 10} l-3 5 h6 z" fill="${INK}"/>`);
  if (!q1Only) {
    o.push(`<path d="M${pad - 8} ${y0.toFixed(1)} l5 -3 v6 z M${x0.toFixed(1)} ${Hh - pad + 8} l-3 -5 h6 z" fill="${INK}"/>`);
  }
  o.push(`<text x="${W - pad + 8}" y="${(y0 - 4).toFixed(1)}" font-weight="700" font-size="10">${xLabel}</text>`);
  o.push(`<text x="${(x0 + 5).toFixed(1)}" y="${pad - 4}" font-weight="700" font-size="10">${yLabel}</text>`);
  // Tick labels
  const xLabStep = (xmax - xmin) > 8 ? xStep * 2 : xStep;
  const yLabStep = (ymax - ymin) > 8 ? yStep * 2 : yStep;
  for (let x = xmin; x <= xmax; x += xLabStep) {
    if (x === 0 && !q1Only) continue;
    o.push(`<text x="${sx(x).toFixed(1)}" y="${(y0 + 11).toFixed(1)}" text-anchor="middle" fill="#444">${fmtInt(x)}</text>`);
  }
  for (let y = ymin; y <= ymax; y += yLabStep) {
    if (y === 0) continue;
    o.push(`<text x="${(x0 - 4).toFixed(1)}" y="${(sy(y) + 3).toFixed(1)}" text-anchor="end" fill="#444">${fmtInt(y)}</text>`);
  }
  if (showQuads && !q1Only) {
    const qStyle = `font-size="13" font-weight="700" fill="#888" text-anchor="middle"`;
    o.push(`<text x="${sx(xmax * 0.55)}" y="${sy(ymax * 0.55)}" ${qStyle}>I</text>`);
    o.push(`<text x="${sx(xmin * 0.55)}" y="${sy(ymax * 0.55)}" ${qStyle}>II</text>`);
    o.push(`<text x="${sx(xmin * 0.55)}" y="${sy(ymin * 0.55)}" ${qStyle}>III</text>`);
    o.push(`<text x="${sx(xmax * 0.55)}" y="${sy(ymin * 0.55)}" ${qStyle}>IV</text>`);
  }
  if (linePts && linePts.length >= 2) {
    const ptsStr = linePts.map(([x, y]) => `${sx(x).toFixed(1)},${sy(y).toFixed(1)}`).join(" ");
    o.push(`<polyline points="${ptsStr}" fill="none" stroke="${INK}" stroke-width="1.6"/>`);
  }
  if (poly && poly.length >= 3) {
    const ptsStr = poly.map(([x, y]) => `${sx(x).toFixed(1)},${sy(y).toFixed(1)}`).join(" ");
    o.push(`<polygon points="${ptsStr}" fill="rgba(180,180,180,0.28)" stroke="${INK}" stroke-width="1.7"/>`);
  }
  if (keyPoly && keyPoly.length >= 3) {
    const ptsStr = keyPoly.map(([x, y]) => `${sx(x).toFixed(1)},${sy(y).toFixed(1)}`).join(" ");
    o.push(`<polygon points="${ptsStr}" fill="rgba(179,38,30,0.12)" stroke="${KEYC}" stroke-width="1.8"/>`);
  }
  for (const p of points) {
    const px = sx(p.x), py = sy(p.y);
    o.push(`<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="3.6" fill="${INK}"/>`);
    if (p.lab) o.push(`<text x="${(px + (p.dx || 6)).toFixed(1)}" y="${(py + (p.dy || -5)).toFixed(1)}" font-weight="700" font-size="10.5" fill="${INK}">${p.lab}</text>`);
  }
  for (const p of keyPoints) {
    const px = sx(p.x), py = sy(p.y);
    o.push(`<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="4" fill="${KEYC}"/>`);
    if (p.lab) o.push(`<text x="${(px + (p.dx || 6)).toFixed(1)}" y="${(py + (p.dy || -5)).toFixed(1)}" font-weight="700" font-size="10.5" fill="${KEYC}">${p.lab}</text>`);
  }
  if (interactive) {
    o.push(`<g class="fi-layer"></g>`);
    if (mode === "quads" && !q1Only) {
      const qw = (W - 2 * pad) / 2, qh = (Hh - 2 * pad) / 2;
      o.push(`<rect class="fi-hit" x="${x0.toFixed(1)}" y="${pad}" width="${qw.toFixed(1)}" height="${qh.toFixed(1)}" fill="transparent" data-quad="Q1"><title>Click to label top-right quadrant</title></rect>`);
      o.push(`<rect class="fi-hit" x="${pad}" y="${pad}" width="${qw.toFixed(1)}" height="${qh.toFixed(1)}" fill="transparent" data-quad="Q2"><title>Click to label top-left quadrant</title></rect>`);
      o.push(`<rect class="fi-hit" x="${pad}" y="${y0.toFixed(1)}" width="${qw.toFixed(1)}" height="${qh.toFixed(1)}" fill="transparent" data-quad="Q3"><title>Click to label bottom-left quadrant</title></rect>`);
      o.push(`<rect class="fi-hit" x="${x0.toFixed(1)}" y="${y0.toFixed(1)}" width="${qw.toFixed(1)}" height="${qh.toFixed(1)}" fill="transparent" data-quad="Q4"><title>Click to label bottom-right quadrant</title></rect>`);
    } else {
      const hr = size < 150 ? 5.2 : 6.2;
      for (let x = xmin; x <= xmax; x += xStep) {
        for (let y = ymin; y <= ymax; y += yStep) {
          o.push(`<circle class="fi-hit" cx="${sx(x).toFixed(1)}" cy="${sy(y).toFixed(1)}" r="${hr}" fill="transparent" data-x="${x}" data-y="${y}"><title>(${fmtInt(x)}, ${fmtInt(y)})</title></circle>`);
        }
      }
    }
  }
  return o.join("") + "</svg>";
}

/** Regular polygon (or irregular polygon) with optional symmetry lines and tick marks. */
function regPolySVG(sides, { size = 86, symLines = 0, keySym = false, tickMarks = false, irregular = false, interactive = false, targetSym = 0 } = {}) {
  const cx = size / 2, cy = size / 2, r = size * 0.38;
  const pts = [];
  for (let i = 0; i < sides; i++) {
    const a = -Math.PI / 2 + (2 * Math.PI * i) / sides + (sides === 4 ? Math.PI / 4 : 0);
    const rx = irregular ? r * (i % 2 === 0 ? 1.12 : 0.78) : r;
    const ry = irregular ? r * (i % 2 === 0 ? 0.85 : 1.05) : r;
    pts.push([cx + rx * Math.cos(a), cy + ry * Math.sin(a)]);
  }
  const iAttr = interactive
    ? ` class="fi-svg" data-fi-svg="sym" data-sides="${sides}" data-size="${size}" data-target-sym="${targetSym || sides}"`
    : "";
  const o = [`<svg width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg"${iAttr}>`];
  o.push(`<polygon points="${pts.map(p => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ")}" fill="#fff" stroke="${INK}" stroke-width="1.6"/>`);
  if (tickMarks && !irregular) {
    for (let i = 0; i < sides; i++) {
      const a = pts[i], b = pts[(i + 1) % sides];
      const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
      const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1;
      const nx = -dy / L * 4, ny = dx / L * 4;
      o.push(`<line x1="${(mx - nx).toFixed(1)}" y1="${(my - ny).toFixed(1)}" x2="${(mx + nx).toFixed(1)}" y2="${(my + ny).toFixed(1)}" stroke="${INK}" stroke-width="1.2"/>`);
    }
  }
  if (symLines > 0) {
    const col = keySym ? KEYC : INK;
    const count = Math.min(symLines, sides);
    for (let i = 0; i < count; i++) {
      const a = -Math.PI / 2 + (Math.PI * i) / sides + (sides === 4 ? Math.PI / 4 : 0);
      const ext = r * 1.18;
      o.push(`<line x1="${(cx - ext * Math.cos(a)).toFixed(1)}" y1="${(cy - ext * Math.sin(a)).toFixed(1)}" x2="${(cx + ext * Math.cos(a)).toFixed(1)}" y2="${(cy + ext * Math.sin(a)).toFixed(1)}" stroke="${col}" stroke-width="1.2" stroke-dasharray="3,2"/>`);
    }
  }
  if (interactive) {
    o.push(`<g class="fi-layer"></g>`);
    const hr = r * 1.06;
    for (let i = 0; i < sides; i++) {
      const a = -Math.PI / 2 + (Math.PI * i) / sides + (sides === 4 ? Math.PI / 4 : 0);
      for (const sgn of [-1, 1]) {
        const hx = cx + sgn * hr * Math.cos(a), hy = cy + sgn * hr * Math.sin(a);
        o.push(`<circle class="fi-sym-dot" cx="${hx.toFixed(1)}" cy="${hy.toFixed(1)}" r="2" fill="#93b4f5" pointer-events="none"/>`);
        o.push(`<circle class="fi-hit" cx="${hx.toFixed(1)}" cy="${hy.toFixed(1)}" r="6" fill="transparent" data-sym="${i}"><title>Click to draw/remove symmetry line</title></circle>`);
      }
    }
  }
  return o.join("") + "</svg>";
}

/** Circle graph (pie chart) with high-contrast monochrome fills/patterns so it prints cleanly. */
const PIE_FILLS = ["#ffffff", "#d9d9d9", "#9e9e9e", "#595959", "#efefef", "#bdbdbd"];
function pieSVG(slices, { size = 114, showPct = true, showLabels = false, legend = true } = {}) {
  const cx = size / 2, cy = size / 2, r = size * 0.44;
  const total = sum(slices.map(s => s.v));
  const o = [`<svg width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg" font-family="AH, Arial" font-size="10">`];
  let ang = -Math.PI / 2;
  slices.forEach((s, i) => {
    const fracA = s.v / total, da = fracA * Math.PI * 2;
    const x1 = cx + r * Math.cos(ang), y1 = cy + r * Math.sin(ang);
    const x2 = cx + r * Math.cos(ang + da), y2 = cy + r * Math.sin(ang + da);
    const large = da > Math.PI ? 1 : 0;
    const fill = PIE_FILLS[i % PIE_FILLS.length];
    o.push(`<path d="M${cx} ${cy} L${x1.toFixed(1)} ${y1.toFixed(1)} A${r} ${r} 0 ${large} 1 ${x2.toFixed(1)} ${y2.toFixed(1)} Z" fill="${fill}" stroke="${INK}" stroke-width="1.3"/>`);
    const mid = ang + da / 2;
    const lx = cx + r * 0.62 * Math.cos(mid), ly = cy + r * 0.62 * Math.sin(mid);
    const txtCol = (fill === "#595959") ? "#fff" : INK;
    if (fracA >= 0.08) {
      const txt = showPct ? `${Math.round(fracA * 100)}%` : (showLabels ? s.lab : "");
      if (txt) o.push(`<text x="${lx.toFixed(1)}" y="${(ly + 3.5).toFixed(1)}" text-anchor="middle" font-weight="700" fill="${txtCol}">${txt}</text>`);
    }
    ang += da;
  });
  o.push(`<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${INK}" stroke-width="1.5"/>`);
  const svg = o.join("") + "</svg>";
  if (!legend) return svg;
  const leg = slices.map((s, i) => `<div class="li"><span class="sw" style="background:${PIE_FILLS[i % PIE_FILLS.length]}"></span><span>${s.lab}${showPct ? ` (${Math.round(s.v * 100 / total)}%)` : ""}</span></div>`).join("");
  return `<div class="pieWrap">${svg}<div class="pieLeg">${leg}</div></div>`;
}

/** Bar graph SVG for 6.PS.1.f comparisons. */
function barGraphSVG(bars, { width = 165, height = 96, yMax = null } = {}) {
  const mx = yMax || Math.max(...bars.map(b => b.v));
  const L = 24, Rr = width - 8, T = 10, B = height - 20;
  const o = [`<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg" font-family="AH, Arial" font-size="9.5">`];
  o.push(`<line x1="${L}" y1="${T}" x2="${L}" y2="${B}" stroke="${INK}" stroke-width="1.3"/>`);
  o.push(`<line x1="${L}" y1="${B}" x2="${Rr}" y2="${B}" stroke="${INK}" stroke-width="1.3"/>`);
  const bw = (Rr - L) / bars.length;
  bars.forEach((b, i) => {
    const bh = (B - T) * b.v / mx;
    const x = L + i * bw + bw * 0.16, w = bw * 0.68, y = B - bh;
    o.push(`<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${bh.toFixed(1)}" fill="${SHADE}" stroke="${INK}" stroke-width="1.1"/>`);
    o.push(`<text x="${(x + w / 2).toFixed(1)}" y="${B + 12}" text-anchor="middle" fill="${INK}">${b.lab}</text>`);
    o.push(`<text x="${(x + w / 2).toFixed(1)}" y="${(y - 2).toFixed(1)}" text-anchor="middle" font-size="8.5" fill="${INK}">${b.v}</text>`);
  });
  return o.join("") + "</svg>";
}

/** Dot plot with optional balance-point fulcrum triangle underneath (6.PS.2.a). */
function balanceDotPlotSVG(vals, { min = null, max = null, mean = null, showFulcrum = false, keyFulcrum = false, interactive = false, mode = "fulcrum", targetVal = null, width = 260, height = 74 } = {}) {
  const lo = min !== null ? min : Math.min(...vals) - 1;
  const hi = max !== null ? max : Math.max(...vals) + 1;
  const L = 18, Rr = width - 18, y = height - 24;
  const sx = v => L + (Rr - L) * (v - lo) / (hi - lo);
  const counts = {};
  vals.forEach(v => { counts[v] = (counts[v] || 0) + 1; });
  const tgt = targetVal !== null ? targetVal : (mean !== null ? mean : "");
  const iAttr = interactive
    ? ` class="fi-svg" data-fi-svg="balance" data-mode="${mode}" data-lo="${lo}" data-hi="${hi}" data-l="${L}" data-r="${Rr}" data-y="${y}" data-target="${tgt}" data-counts="${escAttr(JSON.stringify(counts))}"`
    : "";
  const o = [`<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg" font-family="AH, Arial" font-size="10"${iAttr}>`];
  o.push(`<line x1="${L - 8}" y1="${y}" x2="${Rr + 8}" y2="${y}" stroke="${INK}" stroke-width="1.4"/>`);
  for (let v = lo; v <= hi; v++) {
    const x = sx(v);
    o.push(`<line x1="${x.toFixed(1)}" y1="${y - 4}" x2="${x.toFixed(1)}" y2="${y + 4}" stroke="${INK}" stroke-width="1"/>`);
    o.push(`<text x="${x.toFixed(1)}" y="${y + 15}" text-anchor="middle" fill="${INK}">${v}</text>`);
    const cnt = counts[v] || 0;
    for (let k = 0; k < cnt; k++) {
      o.push(`<circle cx="${x.toFixed(1)}" cy="${(y - 10 - k * 10).toFixed(1)}" r="3.8" fill="${INK}"/>`);
    }
  }
  if ((showFulcrum || keyFulcrum) && mean !== null) {
    const fx = sx(mean), col = keyFulcrum ? KEYC : INK;
    o.push(`<polygon points="${fx.toFixed(1)},${y + 1} ${(fx - 6).toFixed(1)},${y + 12} ${(fx + 6).toFixed(1)},${y + 12}" fill="${col}"/>`);
  }
  if (interactive) {
    o.push(`<g class="fi-layer"></g>`);
    const colW = (Rr - L) / Math.max(1, hi - lo);
    for (let v = lo; v <= hi; v++) {
      const x = sx(v);
      const tip = mode === "addDot" ? `Click to place dot at ${v}` : `Click to place balance triangle at ${v}`;
      o.push(`<rect class="fi-hit" x="${(x - colW / 2).toFixed(1)}" y="2" width="${colW.toFixed(1)}" height="${height - 4}" fill="transparent" data-v="${v}"><title>${tip}</title></rect>`);
    }
  }
  return o.join("") + "</svg>";
}

/** Ratio visual model: shapes A (circles) and shapes B (squares) in a neat row. */
function ratioModelSVG(a, b, { s = 14 } = {}) {
  const gap = 5, total = a + b, w = total * (s + gap) + 8, h = s + 8;
  const o = [`<svg width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg">`];
  for (let i = 0; i < a; i++) {
    const cx = 4 + i * (s + gap) + s / 2;
    o.push(`<circle cx="${cx}" cy="${h / 2}" r="${s / 2 - 1}" fill="${SHADE}" stroke="${INK}" stroke-width="1.3"/>`);
  }
  for (let i = 0; i < b; i++) {
    const x = 4 + (a + i) * (s + gap);
    o.push(`<rect x="${x}" y="4" width="${s}" height="${s}" fill="#fff" stroke="${INK}" stroke-width="1.3"/>`);
  }
  return o.join("") + "</svg>";
}

/** Algebra-tile equation mat for 6.PFA.3.b: a*x + b = c (a >= 1, b >= 0, c >= 0). */
function tilesEqSVG(a, b, c) {
  const w = 225, h = 56, mid = w / 2;
  const o = [`<svg width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg" font-family="AH, Arial" font-size="10">`];
  o.push(`<rect x="1" y="1" width="${w - 2}" height="${h - 2}" rx="6" fill="#fff" stroke="${INK}" stroke-width="1.3"/>`);
  o.push(`<line x1="${mid}" y1="2" x2="${mid}" y2="${h - 2}" stroke="${INK}" stroke-width="1.5" stroke-dasharray="3,2"/>`);
  o.push(`<text x="${mid}" y="${h / 2 + 4}" text-anchor="middle" font-weight="700" font-size="14" fill="${INK}">=</text>`);
  // Left side: a x-bars + b unit squares
  let lx = 8;
  for (let i = 0; i < a; i++) {
    o.push(`<rect x="${lx}" y="${10 + (a > 2 ? (i % 2) * 19 : 8)}" width="${a > 2 ? 26 : 30}" height="15" fill="${SHADE}" stroke="${INK}" stroke-width="1.1"/><text x="${lx + (a > 2 ? 13 : 15)}" y="${10 + (a > 2 ? (i % 2) * 19 : 8) + 11}" text-anchor="middle" font-weight="700">x</text>`);
    if (a <= 2 || i % 2 === 1) lx += (a > 2 ? 30 : 34);
  }
  if (a > 2 && a % 2 === 1) lx += 30;
  for (let i = 0; i < b; i++) {
    const col = Math.floor(i / 3), rw = i % 3;
    const x = lx + 4 + col * 14, y = 7 + rw * 14;
    o.push(`<rect x="${x}" y="${y}" width="11" height="11" fill="#fff" stroke="${INK}" stroke-width="1"/><text x="${x + 5.5}" y="${y + 8.5}" text-anchor="middle" font-size="8">1</text>`);
  }
  // Right side: c unit squares (arranged in rows of 3)
  const rx0 = mid + 12;
  for (let i = 0; i < c; i++) {
    const col = Math.floor(i / 3), rw = i % 3;
    const x = rx0 + col * 14, y = 7 + rw * 14;
    o.push(`<rect x="${x}" y="${y}" width="11" height="11" fill="#fff" stroke="${INK}" stroke-width="1"/><text x="${x + 5.5}" y="${y + 8.5}" text-anchor="middle" font-size="8">1</text>`);
  }
  return o.join("") + "</svg>";
}

// ---------------------------------------------------------------- registry & versions
const CODES = {};
const CACHE = new Map();
function register(def) { CODES[def.code] = def; }

function makeVersion(code, vSpec = "A") {
  const def = CODES[code]; if (!def) throw new Error(`No generator for ${code} yet`);
  const vi = parseVersionSpec(vSpec);
  const targetKey = `${code}|${vi}`;
  if (CACHE.has(targetKey)) return CACHE.get(targetKey);

  // Use a rolling anti-repeat window of up to 26 prior versions (instant even at version #10000)
  const winStart = vi <= 30 ? 0 : Math.max(0, vi - 12);
  const last = new Map();
  let out;
  for (let i = winStart; i <= vi; i++) {
    const k = `${code}|${i}`;
    if (!CACHE.has(k)) {
      const soft = new Set();
      if (i <= 30) {
        for (const sub of def.parent || []) {
          if (CODES[sub]) for (const id of makeVersion(sub, i).ids) soft.add(id);
        }
      }
      let ctx, sheets, tries = 0;
      for (;;) {
        ctx = new Ctx(code, i, new Map(last), soft);
        ctx.rng = new Rng(hashStr(code) ^ Math.imul(i + 1, 2654435761) ^ Math.imul(tries, 40503));
        try { sheets = def.build(ctx); break; }
        catch (e) { if (!(e instanceof CheckError) || ++tries > 60) throw e; }
      }
      const repeats = [...ctx.used].filter(id => last.has(id));
      if (CACHE.size > 600) {
        // Evict oldest cache entries so endless generation never leaks memory
        const firstKey = CACHE.keys().next().value;
        CACHE.delete(firstKey);
      }
      CACHE.set(k, { sheets, plain: ctx.plain, ids: [...ctx.used], examples: ctx.examples, repeats, version: versionLabel(i), vIndex: i });
    }
    out = CACHE.get(k);
    for (const id of out.ids) last.set(id, i);
  }
  return out;
}

/** Helper to build a 3-level parent mixed review sheet from a list of item-factory functions per level. */
function buildReview(ctx, title, sub, dirs, examples, genL1, genL2, genL3) {
  const it1 = genL1(ctx); recItems(ctx, 1, it1);
  const s1 = sheet(ctx, 1, title, sub[0], dirs[0], k => wpCells(numbered(it1.map(it => it.html(k))), ROWS3), examples[0], PB);
  const it2 = genL2(ctx); recItems(ctx, 2, it2);
  const s2 = sheet(ctx, 2, title, sub[1], dirs[1], k => wpCells(numbered(it2.map(it => it.html(k))), ROWS3), examples[1], PB);
  const it3 = genL3(ctx); recItems(ctx, 3, it3, true);
  const s3 = sheet(ctx, 3, title, sub[2], dirs[2], k => wpCells(lettered(it3.map(it => it.html(k))), ROWS3), examples[2], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
