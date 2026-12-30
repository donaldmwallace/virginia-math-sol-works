// Builds the upgraded Grade_5_Worksheet_Generator.html (Virginia 2023 Math SOL)
// Upgrades: unlimited novel versions (A-Z, AA-ZZ+), 100% browser-fillable interactivity,
// locked Answer Key behind email-to-teacher, hidden TEACHER_EMAIL + 1-click Apps Script emailer.
"use strict";
const fs = require("fs");
const path = require("path");
const dir = __dirname;
const repoRoot = path.resolve(dir, "..");
const sharedDir = path.join(repoRoot, "va_shared");
const { buildGradeHtml } = require(path.join(sharedDir, "shell.js"));

let eng = fs.readFileSync(path.join(dir, "engine_orig.js"), "utf8");
const indexDataJs = fs.readFileSync(path.join(dir, "index_data.js"), "utf8");
const interactiveJs = fs.readFileSync(path.join(sharedDir, "interactive.js"), "utf8");
const interactiveCss = fs.readFileSync(path.join(sharedDir, "interactive.css"), "utf8");

// 1. Append interactive CSS to SHEET_CSS inside Grade 5 engine
const cssAnchor = 'const SHEET_CSS = "';
const cssIdx = eng.indexOf(cssAnchor);
if (cssIdx < 0) throw new Error("Could not find SHEET_CSS in Grade 5 engine");
const cssEnd = eng.indexOf('";\n', cssIdx);
if (cssEnd < 0) throw new Error("Could not find end of SHEET_CSS");
eng = eng.slice(0, cssEnd) + "\\n" + JSON.stringify(interactiveCss).slice(1, -1) + eng.slice(cssEnd);

// 2. Add unlimited versionLabel(i) & parseVersionSpec(spec) right after LETTERS
const lettersLine = 'const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";';
const versionHelpers = `const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
function versionLabel(idx) {
  let n = Math.max(0, Math.floor(Number(idx) || 0));
  let s = "";
  do { s = LETTERS[n % 26] + s; n = Math.floor(n / 26) - 1; } while (n >= 0);
  return s;
}
function parseVersionSpec(spec) {
  if (typeof spec === "number" && Number.isFinite(spec) && spec >= 0) return Math.floor(spec);
  const str = String(spec || "A").trim().toUpperCase();
  if (/^#?\\d+$/.test(str)) return Math.max(0, parseInt(str.replace("#", ""), 10));
  if (/^[A-Z]+$/.test(str)) {
    let val = 0;
    for (let i = 0; i < str.length; i++) val = val * 26 + (str.charCodeAt(i) - 64);
    return val - 1;
  }
  throw new Error("Invalid version spec: " + spec);
}`;
if (!eng.includes(lettersLine)) throw new Error("Could not find LETTERS line");
eng = eng.replace(lettersLine, versionHelpers);

// 3. Use versionLabel(vIndex) in Ctx constructor
const ctxVerLine = "this.code = code; this.v = vIndex; this.version = LETTERS[vIndex];";
if (!eng.includes(ctxVerLine)) throw new Error("Could not find Ctx version line");
eng = eng.replace(ctxVerLine, "this.code = code; this.v = vIndex; this.version = versionLabel(vIndex);");

// 4. Upgrade header() and page() to include fillable Name/Date inputs and interactive sheet metadata
const oldTop = `: \`<div class="top"><div>Name: <span></span></div><div class="date">Date: <span></span></div></div>\`;`;
const newTop = `: \`<div class="top"><div>Name: <input type="text" class="fi-hdr-in fi-name" placeholder="Student Name" aria-label="Student Name"></div><div class="date">Date: <input type="text" class="fi-hdr-in fi-date" placeholder="Date" aria-label="Date"></div></div>\`;`;
if (!eng.includes(oldTop)) throw new Error("Could not find header top line");
eng = eng.replace(oldTop, newTop);

const oldPaper = 'return `<div class="paper"><div class="page ${cls}">';
const newPaper = 'return `<div class="paper" data-sheet-role="${key ? "key" : "student"}" data-auto-hydrate="${key ? "0" : "1"}" data-code="${code}" data-level="${level}" data-ver="${version || "A"}"><div class="page ${cls}">';
if (!eng.includes(oldPaper)) throw new Error("Could not find page paper line");
eng = eng.replace(oldPaper, newPaper);
eng = eng.replace('const tag = `${code} · LEVEL ${level}`;', 'const tag = `${code} · STEP ${level}`;');
eng = eng.replace('<div class="foot">5th Grade Math · Virginia SOL ${code}${ver}</div>', '<div class="foot">Level 5 Math · Virginia SOL ${code}${ver}</div>');

// 5. Upgrade makeVersion() to unlimited versions with rolling 26-version anti-repeat window
const mvStart = eng.indexOf("function makeVersion(code, letter = \"A\") {");
const mvEnd = eng.indexOf("// ============================================================================================\n// 5.CE.2.b", mvStart);
if (mvStart < 0 || mvEnd < 0) throw new Error("Could not locate makeVersion block");
const newMakeVersion = `function makeVersion(code, spec = "A") {
  const def = CODES[code]; if (!def) throw new Error(\`No generator for \${code} yet\`);
  const vi = parseVersionSpec(spec);
  const WINDOW = 26;
  const start = Math.max(0, vi - WINDOW);
  const last = new Map(); let out;
  for (let i = start; i <= vi; i++) {
    const k = \`\${code}|\${i}\`;
    if (!CACHE.has(k)) {
      const soft = new Set();
      for (const sub of def.parent || []) for (const id of makeVersion(sub, i).ids) soft.add(id);
      let ctx, sheets, tries = 0;
      for (;;) {
        ctx = new Ctx(code, i, new Map(last), soft);
        ctx.rng = new Rng(hashStr(code) ^ Math.imul(i + 1, 2654435761) ^ Math.imul(tries, 40503));
        try { sheets = def.build(ctx); break; }
        catch (e) { if (!(e instanceof CheckError) || ++tries > 80) throw e; }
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

`;
eng = eng.slice(0, mvStart) + newMakeVersion + eng.slice(mvEnd);

// 6. Export versionLabel & parseVersionSpec in API and always set root.G5
const oldApi = "const API = { CODES, makeVersion, SHEET_CSS, LETTERS,";
const newApi = "const API = { CODES, makeVersion, versionLabel, parseVersionSpec, SHEET_CSS, LETTERS,";
if (!eng.includes(oldApi)) throw new Error("Could not find API line");
eng = eng.replace(oldApi, newApi);
eng = eng.replace("if (typeof module !== \"undefined\" && module.exports) module.exports = API; else root.G5 = API;",
  "if (typeof module !== \"undefined\" && module.exports) module.exports = API;\nroot.G5 = API;");

buildGradeHtml({
  grade: 5,
  globalName: "G5",
  interactiveVar: "VAInteractive",
  engineBundle: eng,
  indexDataJs,
  interactiveJs,
  outPath: path.join(repoRoot, "Grade_5_Worksheet_Generator.html")
});
