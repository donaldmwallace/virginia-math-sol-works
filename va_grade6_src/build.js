// Assembles the standalone Grade_6_Worksheet_Generator.html and verifies all 85 Virginia 2023 Grade 6 SOL codes.
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const DEFAULT_TEACHER_EMAIL = ""; // <-- Leave blank in public repo; teachers configure privately via Ctrl+Shift+E or ?t= class link
const DEFAULT_SUBMIT_URL = ""; // <-- Optional: paste Google Apps Script Web App URL for 1-click automatic emailing

const dir = __dirname;
const repoRoot = path.resolve(dir, "..");
const fontsCss = fs.readFileSync(path.join(dir, "fonts.css"), "utf8");
const sheetBaseCss = fs.readFileSync(path.join(dir, "sheet_base.css"), "utf8");
const sheetG6Css = fs.readFileSync(path.join(dir, "sheet_g6.css"), "utf8");
const SHEET_CSS = sheetBaseCss + "\n" + sheetG6Css;

const engineParts = ["core.js", "ns.js", "ce.js", "mg.js", "ps.js", "pfa12.js", "pfa34.js"]
  .map(f => fs.readFileSync(path.join(dir, f), "utf8"));
const indexDataJs = fs.readFileSync(path.join(dir, "index_data.js"), "utf8");
const interactiveJs = fs.readFileSync(path.join(dir, "interactive.js"), "utf8");
const keypadJs = fs.readFileSync(path.join(repoRoot, "va_shared", "keypad.js"), "utf8");
const gameModeJs = fs.readFileSync(path.join(repoRoot, "va_shared", "game_mode.js"), "utf8");
const appsScriptCode = fs.readFileSync(path.join(repoRoot, "teacher_email_script.gs"), "utf8");

const engineBundle = `/* Grade 6 Virginia 2023 SOL worksheet engine. */
(function (root) {
"use strict";
const SHEET_CSS = ${JSON.stringify(SHEET_CSS)};
${engineParts.join("\n\n")}
const API = { CODES, makeVersion, versionLabel, parseVersionSpec, SHEET_CSS, LETTERS, Q, repDec, decStr, decValue, isPrime, primeFactors, factorPairs, factorsOf, simplest, textVal, V, T };
if (typeof module !== "undefined" && module.exports) module.exports = API;
root.G6 = API;
})(typeof window !== "undefined" ? window : globalThis);`;

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Level 6 Interactive Worksheet Generator — Virginia 2023 Math SOL</title>
<!-- =========================================================================
     TEACHER CONFIGURATION — Edit below and save this file.
     Students never see these settings on screen.
     • window.TEACHER_EMAIL: recipient address when students email work.
     • window.TEACHER_SUBMIT_URL (optional): Google Apps Script Web App URL
       for 1-click automatic background PDF emailing (no email app needed).
     (Teachers can also press Ctrl+Shift+E / Cmd+Shift+E in the browser.)
     ========================================================================= -->
<script>
  window.TEACHER_EMAIL = ${JSON.stringify(DEFAULT_TEACHER_EMAIL)};
  window.TEACHER_SUBMIT_URL = ${JSON.stringify(DEFAULT_SUBMIT_URL)};
</script>
<style>
/* Layout: a code list on the left, the chosen code's controls and a live interactive preview on the right. */
:root {
  --bg: #eef0ee; --panel: #ffffff; --ink: #1c2124; --muted: #5b6569; --line: #d3d8d6;
  --accent: #b3261e; --accent-ink: #ffffff; --blue: #1a56db; --green: #15803d; --sel: #e6ece9; --chip: #f4f6f5; --shadow: 0 1px 2px rgba(20,30,25,.08), 0 6px 18px rgba(20,30,25,.08);
  --ui: AH, "Atkinson Hyperlegible", Arial, sans-serif;
  color-scheme: light;
}
@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) {
  --bg: #151918; --panel: #1d2221; --ink: #e7ebe9; --muted: #9aa5a1; --line: #343c3a; --accent: #e3685e; --accent-ink: #1b0f0e; --blue: #60a5fa; --green: #4ade80; --sel: #26302d; --chip: #222826;
  --shadow: 0 1px 2px rgba(0,0,0,.4), 0 6px 18px rgba(0,0,0,.35); color-scheme: dark; } }
:root[data-theme="dark"] { --bg: #151918; --panel: #1d2221; --ink: #e7ebe9; --muted: #9aa5a1; --line: #343c3a; --accent: #e3685e; --accent-ink: #1b0f0e; --blue: #60a5fa; --green: #4ade80; --sel: #26302d; --chip: #222826;
  --shadow: 0 1px 2px rgba(0,0,0,.4), 0 6px 18px rgba(0,0,0,.35); color-scheme: dark; }
${fontsCss}
* { box-sizing: border-box; }
html, body { height: 100%; }
body { margin: 0; background: var(--bg); color: var(--ink); font-family: var(--ui); font-size: 15px; line-height: 1.4; }
button, select { font: inherit; color: inherit; }
button { cursor: pointer; }
:focus-visible { outline: 2.5px solid var(--accent); outline-offset: 2px; }
.app { display: grid; grid-template-columns: 310px minmax(0, 1fr); min-height: 100%; }
/* ---- sidebar */
.side { border-right: 1px solid var(--line); background: var(--panel); padding-block: 18px; padding-inline: 16px; overflow-y: auto; max-height: 100vh; position: sticky; top: 0; }
.brand { display: flex; flex-direction: column; gap: 2px; margin-bottom: 14px; }
.brand b { font-size: 19px; letter-spacing: -0.01em; }
.brand span { color: var(--muted); font-size: 13px; }
.count { font-size: 12.5px; color: var(--muted); margin: 0 0 12px; font-variant-numeric: tabular-nums; }
.strand { margin: 14px 0 4px; font-size: 11.5px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: var(--muted); }
.codes { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 1px; }
.codes button { width: 100%; text-align: left; border: 0; background: none; border-radius: 7px; padding: 6px 8px; display: grid; grid-template-columns: 78px minmax(0, 1fr); gap: 6px; align-items: baseline; }
.codes button:hover:not(:disabled) { background: var(--sel); }
.codes button[aria-current="true"] { background: var(--sel); box-shadow: inset 3px 0 0 var(--accent); }
.codes button:disabled { cursor: default; opacity: 0.5; }
.codes .c { font-weight: 700; font-variant-numeric: tabular-nums; font-size: 13.5px; }
.codes .d { font-size: 13px; color: var(--muted); min-width: 0; overflow-wrap: anywhere; }
.codes .sub .c { padding-left: 10px; font-weight: 400; }
.mobile-pick { display: none; }
/* ---- main */
.main { padding-block: 22px 40px; padding-inline: 28px; min-width: 0; display: flex; flex-direction: column; gap: 14px; }
.head h1 { margin: 0; font-size: 26px; line-height: 1.15; text-wrap: balance; }
.head .code { display: inline-block; font-size: 13px; font-weight: 700; color: var(--accent); letter-spacing: 0.04em; margin-bottom: 4px; }
.head p { margin: 6px 0 0; color: var(--muted); max-width: 72ch; }
.controls { display: flex; flex-wrap: wrap; gap: 12px 18px; align-items: flex-end; background: var(--panel); border: 1px solid var(--line); border-radius: 12px; padding: 14px 16px; box-shadow: var(--shadow); }
.group { display: flex; flex-direction: column; gap: 6px; }
.group > label, .group > .lab { font-size: 11.5px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: var(--muted); }
.seg { display: inline-flex; border: 1px solid var(--line); border-radius: 9px; overflow: hidden; background: var(--chip); }
.seg button { border: 0; background: none; padding: 7px 12px; min-width: 44px; }
.seg button + button { border-left: 1px solid var(--line); }
.seg button[aria-pressed="true"] { background: var(--ink); color: var(--panel); font-weight: 700; }
.ver { display: inline-flex; align-items: center; gap: 6px; }
.ver output { min-width: 108px; text-align: center; font-weight: 700; font-size: 16px; font-variant-numeric: tabular-nums; border: 1px solid var(--line); border-radius: 9px; padding: 6px 10px; background: var(--chip); }
.btn { border: 1px solid var(--line); background: var(--chip); border-radius: 9px; padding: 7px 13px; }
.btn:hover:not(:disabled) { border-color: var(--ink); }
.btn.primary { background: var(--accent); border-color: var(--accent); color: var(--accent-ink); font-weight: 700; }
.btn.check { background: var(--blue); border-color: var(--blue); color: #fff; font-weight: 700; }
.btn.send-btn { background: var(--green); border-color: var(--green); color: #fff; font-weight: 700; }
.btn.send-btn:hover:not(:disabled) { filter: brightness(0.94); border-color: var(--green); }
.btn.tree-btn { background: #e9f5ec; border-color: #9ac5a6; color: #0f3d2a; font-weight: 700; }
.btn.tree-btn:hover:not(:disabled) { background: #0f3d2a; border-color: #0f3d2a; color: #fff; }
dialog.tree-modal { width: min(1080px, calc(100vw - 24px)); height: min(860px, calc(100vh - 28px)); max-width: none; max-height: none; display: none; flex-direction: column; }
dialog.tree-modal[open] { display: flex; }
.tree-frame { flex: 1; width: 100%; border: 0; background: #faf8f2; border-radius: 0 0 13px 13px; }
body.classic-view #play-game-btn, body.classic-view #open-tree-btn, body.classic-view #locate-tree-btn { display: none !important; }
.btn.classic-on { background: var(--ink); border-color: var(--ink); color: var(--panel); font-weight: 700; }
.btn:disabled { opacity: 0.5; cursor: default; }
.actions { display: flex; flex-wrap: wrap; gap: 8px; margin-left: auto; align-items: center; }
.workbar { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 12px; background: var(--panel); border: 1px solid var(--line); border-radius: 12px; padding: 10px 14px; }
.workbar .wb-tip { font-size: 13px; color: var(--muted); margin-right: auto; }
.score { font-size: 13.5px; font-weight: 700; padding: 4px 10px; border-radius: 999px; background: var(--sel); color: var(--ink); display: none; font-variant-numeric: tabular-nums; }
.score.show { display: inline-block; }
.score.perfect { background: rgba(21, 128, 61, 0.16); color: var(--green); }
.status { font-size: 13.5px; color: var(--muted); min-height: 1.3em; }
.status.err { color: var(--accent); font-weight: 700; }
.levelname { font-size: 13.5px; color: var(--muted); }
/* ---- preview */
.preview { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 360px), 1fr)); gap: 18px; align-items: start; }
.preview.single { grid-template-columns: minmax(0, 820px); }
.sheetwrap { display: flex; flex-direction: column; gap: 6px; min-width: 0; }
.sheetcap { display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap; }
.sheetwrap .cap { font-size: 12.5px; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; color: var(--muted); }
.sheetcap .btn.send-btn { padding: 5px 11px; font-size: 13px; }
.sheetframe { width: 100%; aspect-ratio: 8.5 / 11; max-width: 100%; position: relative; overflow: hidden; border-radius: 4px; box-shadow: var(--shadow); background: #fff; }
.sheetframe > .paper { position: absolute; top: 0; left: 0; transform-origin: 0 0; }
/* ---- teacher send modal */
dialog.tmodal { width: min(520px, calc(100vw - 24px)); border: 1px solid var(--line); border-radius: 14px; padding: 0; background: var(--panel); color: var(--ink); box-shadow: 0 18px 48px rgba(0,0,0,.28); }
dialog.tmodal::backdrop { background: rgba(15, 20, 18, 0.55); backdrop-filter: blur(2px); }
.tm-head { display: flex; align-items: center; justify-content: space-between; padding: 14px 18px; border-bottom: 1px solid var(--line); }
.tm-head h2 { margin: 0; font-size: 18px; }
.tm-close { border: 0; background: none; font-size: 20px; line-height: 1; padding: 4px 8px; border-radius: 6px; color: var(--muted); }
.tm-close:hover { background: var(--sel); color: var(--ink); }
.tm-body { padding: 16px 18px; display: flex; flex-direction: column; gap: 12px; }
.tm-field { display: flex; flex-direction: column; gap: 4px; }
.tm-field label { font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; color: var(--muted); }
.tm-field input[type="email"], .tm-field input[type="text"], .tm-field input[type="url"] { width: 100%; padding: 8px 10px; border: 1px solid var(--line); border-radius: 8px; background: var(--chip); color: var(--ink); font: inherit; }
.tm-chk { display: flex; align-items: center; gap: 8px; font-size: 13.5px; cursor: pointer; }
.tm-meta { font-size: 12.5px; color: var(--muted); background: var(--chip); border: 1px solid var(--line); border-radius: 8px; padding: 8px 10px; }
.tm-meta code { font-family: monospace; font-size: 12px; color: var(--ink); }
.tm-btns { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 2px; }
a.btn { text-decoration: none; display: inline-flex; align-items: center; justify-content: center; }
.tm-fallbacks { display: flex; flex-direction: column; gap: 8px; background: var(--chip); border: 1px solid var(--line); border-radius: 9px; padding: 10px 12px; font-size: 13px; }
.tm-fallbacks .tm-fb-note { color: var(--muted); }
.tm-status { font-size: 13px; color: var(--muted); min-height: 1.3em; }
.tm-status.ok { color: var(--green); font-weight: 700; }
.tm-status.err { color: var(--accent); font-weight: 700; }
.tm-adv { border-top: 1px solid var(--line); padding-top: 10px; font-size: 13px; }
.tm-adv summary { cursor: pointer; color: var(--muted); font-weight: 700; }
.tm-adv-inner { display: flex; flex-direction: column; gap: 8px; margin-top: 8px; }
.tm-adv ol { margin: 0; padding-left: 18px; display: flex; flex-direction: column; gap: 4px; color: var(--muted); }
details.plain { background: var(--panel); border: 1px solid var(--line); border-radius: 12px; padding: 10px 16px; }
details.plain summary { cursor: pointer; font-weight: 700; }
details.plain table { border-collapse: collapse; width: 100%; font-size: 13.5px; margin-top: 8px; }
details.plain td, details.plain th { border-top: 1px solid var(--line); padding: 5px 6px; text-align: left; vertical-align: top; }
details.plain th { font-size: 11.5px; letter-spacing: 0.06em; text-transform: uppercase; color: var(--muted); }
.tablewrap { overflow-x: auto; }
.note { font-size: 13px; color: var(--muted); max-width: 78ch; }
#render-host { position: fixed; left: -12000px; top: 0; width: 8.5in; background: #fff; }
#print-host { display: none; }
.side-search { width: 100%; padding: 7px 10px; margin: 0 0 10px; border: 1px solid var(--line); border-radius: 8px; background: var(--chip); color: var(--ink); font: inherit; font-size: 13.5px; }
@media (max-width: 960px) {
  .app { grid-template-columns: minmax(0, 1fr); }
  .side { display: none; }
  .mobile-pick { display: flex; flex-direction: column; gap: 6px; background: var(--panel); border: 1px solid var(--line); border-radius: 10px; padding: 10px 12px; }
  .mobile-pick select { width: 100%; padding: 8px 10px; border-radius: 8px; border: 1px solid var(--line); background: var(--chip); font-weight: 600; }
  .main { padding-inline: 16px; }
  .actions { margin-left: 0; }
}
@media print {
  @page { size: Letter; margin: 0; }
  html, body { background: #fff; height: auto; }
  .app, dialog.tmodal { display: none !important; }
  #print-host { display: block; }
  #print-host .paper { break-after: page; }
  #print-host .paper:last-child { break-after: auto; }
}
@media (prefers-reduced-motion: reduce) { * { transition: none !important; } }
</style>
<style id="sheet-css"></style>
</head><body>
<div class="app">
  <nav class="side" aria-label="SOL codes">
    <div class="brand"><b>Level 6 Interactive Worksheets</b><span>Virginia 2023 Math SOL · browser-fillable sheets + answer keys</span></div>
    <p class="count" id="count"></p>
    <input type="search" id="code-search" class="side-search" placeholder="Search SOL code or topic…" aria-label="Search SOL standards">
    <div id="code-list"></div>
  </nav>
  <main class="main">
    <div class="mobile-pick"><label for="code-select" class="strand" style="margin:0">Switch Virginia 2023 SOL Standard</label><select id="code-select"></select></div>
    <div class="head"><div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-bottom:4px"><span class="code" id="h-code" style="margin:0"></span><button type="button" class="btn tree-btn" id="locate-tree-btn" style="padding:3px 10px;font-size:12.5px" title="Jump straight to this skill inside its branch and bough on the Skills Tree">🌳 Show on Tree</button></div><h1 id="h-title"></h1><p id="h-plain"></p></div>
    <div class="controls">
      <div class="group"><span class="lab">Step</span><div class="seg" id="levels" role="group" aria-label="Step"></div></div>
      <div class="group"><span class="lab">Version</span>
        <div class="ver"><button class="btn" id="prev" aria-label="Previous version">◀</button><output id="ver-out" aria-live="polite">Version A</output><button class="btn" id="next" aria-label="Next version">▶</button><button class="btn" id="newv">New version</button><button class="btn" id="randv" title="Jump to a fresh random version">Random</button></div></div>
      <div class="group" id="show-group" style="display:none"><span class="lab">Show</span><div class="seg" id="show" role="group" aria-label="Show">
        <button data-show="0" aria-pressed="true">Student</button><button data-show="both" aria-pressed="false">Both</button><button data-show="1" aria-pressed="false">Key</button></div></div>
      <div class="actions">
        <button class="btn primary" id="dl-one">Download PDF</button>
        <button class="btn" id="dl-all">PDF of all 3 steps</button>
        <button class="btn" id="print">Print</button>
        <button class="btn" id="classic-toggle" type="button" aria-pressed="false" title="Switch to the original worksheet view (before games)">📄 Classic View</button>
      </div>
    </div>
    <div class="workbar">
      <span class="wb-tip">Complete right on the sheet below: type answers, click circles/graphs/symmetry lines, connect matching terms, or drag shapes &amp; chips. When done, email your sheet to your teacher to check your work and see the answers.</span>
      <span class="score" id="score-badge" aria-live="polite"></span>
      <button class="btn" id="reset-sheet" type="button">Reset Sheet</button>
      <button class="btn tree-btn" id="open-tree-btn" type="button" title="Show the interactive Skills Tree">🌳 Tree</button>
      <button class="btn send-btn" id="send-teacher-top" type="button">✉ Check &amp; Email to Teacher</button>
    </div>
    <div class="levelname" id="levelname"></div>
    <div class="status" id="status" role="status"></div>
    <div class="preview single" id="preview"></div>
    <details class="plain" id="plain-box" style="display:none"><summary>Problems and answers (text)</summary><div class="tablewrap"><table id="plain"><thead><tr><th>#</th><th>Problem</th><th>Answer</th><th>Key note</th></tr></thead><tbody></tbody></table></div></details>
    <p class="note">Every answer is computed with exact arithmetic, and every sheet is aligned to the Virginia 2023 Level 6 Mathematics Standards of Learning (SOL). All 85 SOL codes (× 3 steps) support unlimited novel versions (A–Z, AA–ZZ, and beyond) and auto-save in your browser. Email your completed worksheet PDF to your teacher to check your answers and unlock the Answer Key.</p>
  </main>
</div>
<dialog class="tmodal" id="teacher-modal" aria-labelledby="tm-title">
  <div class="tm-head"><h2 id="tm-title">Check Work &amp; Email PDF to Teacher</h2><button type="button" class="tm-close" id="tm-close" aria-label="Close">×</button></div>
  <div class="tm-body">
    <div class="tm-meta" id="tm-summary"></div>
    <div class="tm-field"><label for="t-name">Student Name (synced with worksheet)</label><input type="text" id="t-name" placeholder="Your full name" autocomplete="name"></div>
    <div class="tm-field"><label for="t-note">Optional Note to Teacher</label><input type="text" id="t-note" placeholder="e.g., Finished Step 1! Had a question on #4."></div>
    <div class="tm-field" id="tm-enter-email-wrap" style="display:none">
      <label for="t-teacher-email">Teacher's Email Address</label>
      <input type="email" id="t-teacher-email" placeholder="teacher@school.edu" autocomplete="email">
      <div style="font-size:12px;color:var(--muted)">No teacher email is preset on this page. Enter your teacher's email to send &amp; check your work (remembered in this browser). Teachers can also press <b>Ctrl+Shift+E</b> / <b>Cmd+Shift+E</b> to create a hidden class link.</div>
    </div>
    <div id="tm-desc" style="font-size:12.5px;color:var(--muted)">Emailing your completed PDF automatically checks your work, includes your score on the PDF sent to your teacher, and unlocks the Answer Key for you to review.</div>
    <div class="tm-btns" id="tm-auto-wrap" style="display:none">
      <button type="button" class="btn send-btn" id="t-auto">✉ Email Completed PDF to Teacher</button>
    </div>
    <div class="tm-btns" id="tm-manual-btns">
      <button type="button" class="btn send-btn" id="t-gmail">✉ Save PDF &amp; Open in Gmail</button>
      <button type="button" class="btn check" id="t-outlook">✉ Save PDF &amp; Outlook Web</button>
      <button type="button" class="btn" id="t-mailto">✉ Save PDF &amp; Mail App</button>
      <button type="button" class="btn primary" id="t-share" style="display:none">✉ Share PDF Directly…</button>
    </div>
    <div class="tm-status" id="tm-status" role="status"></div>
    <div class="tm-fallbacks" id="tm-fallbacks" style="display:none"></div>
  </div>
</dialog>
<dialog class="tmodal" id="teacher-cfg-modal" aria-labelledby="tcfg-title">
  <div class="tm-head"><h2 id="tcfg-title">Teacher Email Settings (Hidden)</h2><button type="button" class="tm-close" id="tcfg-close" aria-label="Close">×</button></div>
  <div class="tm-body">
    <div class="tm-field"><label for="tcfg-email">Teacher Email Address</label><input type="email" id="tcfg-email" placeholder="teacher@school.edu" autocomplete="email"></div>
    <div class="tm-field"><label for="tcfg-url">Automatic 1-Click PDF Emailer URL (Optional — Google Apps Script)</label><input type="url" id="tcfg-url" placeholder="https://script.google.com/macros/s/.../exec"></div>
    <div style="font-size:12.5px;color:var(--muted)">Shortcut: <b>Ctrl+Shift+E</b> (Windows/Chromebook) or <b>Cmd+Shift+E</b> (Mac). Students never see these settings. To change permanently for everyone, edit <code>window.TEACHER_EMAIL</code> and <code>window.TEACHER_SUBMIT_URL</code> at the top of this HTML file.</div>
    <div class="tm-btns">
      <button type="button" class="btn send-btn" id="tcfg-save">Save for This Browser</button>
      <button type="button" class="btn check" id="tcfg-link">Copy Hidden Class Link</button>
      <button type="button" class="btn" id="tcfg-reset">Reset to File Default</button>
    </div>
    <div class="tm-status" id="tcfg-status" role="status"></div>
    <details class="tm-adv">
      <summary>Enable 1-click automatic emailing with PDF attached (free, 60 sec)</summary>
      <div class="tm-adv-inner">
        <ol>
          <li>Click <b>Copy Apps Script Code</b> below, then open <b>script.google.com</b> → <b>New project</b> and paste it in.</li>
          <li>Click <b>Deploy</b> → <b>New deployment</b> → gear icon → <b>Web app</b>.</li>
          <li>Set <b>Execute as: Me</b> and <b>Who has access: Anyone</b>, then click <b>Deploy</b> and authorize Gmail once.</li>
          <li>Paste the <code>https://script.google.com/macros/s/.../exec</code> URL above (or into <code>window.TEACHER_SUBMIT_URL</code> at the top of this HTML file).</li>
        </ol>
        <div class="tm-btns"><button type="button" class="btn" id="tcfg-copy-gs">Copy Apps Script Code</button></div>
      </div>
    </details>
  </div>
</dialog>
<dialog class="tmodal tree-modal" id="tree-modal" aria-labelledby="tree-modal-title">
  <div class="tm-head">
    <h2 id="tree-modal-title">🌳 Level 6 Skills Tree</h2>
    <div style="display:flex;align-items:center;gap:8px">
      <a class="btn" id="tree-open-tab" href="skill-trees.html#level-6" target="_blank" rel="noopener" style="padding:4px 10px;font-size:13px">↗ Open Full Tab</a>
      <button type="button" class="tm-close" id="tree-close" aria-label="Close">×</button>
    </div>
  </div>
  <iframe class="tree-frame" id="tree-frame" src="about:blank" title="Level 6 Interactive Skills Tree"></iframe>
</dialog>
<div id="render-host" aria-hidden="true"></div>
<div id="print-host" aria-hidden="true"></div>

<script>
${engineBundle}
</script>
<script>
${indexDataJs}
</script>
<script>
${interactiveJs}
</script>
<script>
${keypadJs}
</script>
<script>
(function () {
  "use strict";
  const G6 = window.G6;
  const FI = window.G6Interactive;
  document.getElementById("sheet-css").textContent = G6.SHEET_CSS;
  const $ = id => document.getElementById(id);
  const ready = new Set(Object.keys(G6.CODES));
  const state = { code: null, level: 1, v: 0, show: "0" };
  const vLab = i => G6.versionLabel(i);

  function setScore(res) {
    const b = $("score-badge");
    if (!res || !res.total) { b.textContent = ""; b.className = "score"; return; }
    const openNote = res.openCount ? \` · +\${res.openCount} written\` : "";
    b.textContent = \`Score: \${res.ok} / \${res.total}\${openNote}\`;
    b.className = "score show" + (res.ok === res.total ? " perfect" : "");
  }
  FI.init($("preview"), setScore);

  // ---- code list
  const codes = SOL_INDEX.codes;
  $("count").textContent = \`\${ready.size} of \${codes.length} codes ready (all interactive)\`;
  const list = $("code-list"), sel = $("code-select");
  let lastStrand = "";
  let ul = null;
  for (const c of codes) {
    if (c.strand !== lastStrand) {
      lastStrand = c.strand;
      const h = document.createElement("div"); h.className = "strand"; h.textContent = SOL_INDEX.domains[c.strand]; list.appendChild(h);
      ul = document.createElement("ul"); ul.className = "codes"; list.appendChild(ul);
      const og = document.createElement("optgroup"); og.label = SOL_INDEX.domains[c.strand]; sel.appendChild(og);
    }
    const li = document.createElement("li"); if (c.code.split(".").length > 3) li.className = "sub";
    const b = document.createElement("button"); b.type = "button"; b.dataset.code = c.code; b.disabled = !ready.has(c.code);
    b.innerHTML = \`<span class="c">\${c.code}</span><span class="d">\${c.desc}\${ready.has(c.code) ? "" : " · not built yet"}</span>\`;
    b.addEventListener("click", () => choose(c.code));
    li.appendChild(b); ul.appendChild(li);
    const o = document.createElement("option"); o.value = c.code; o.textContent = \`\${c.code} · \${c.desc}\`; o.disabled = !ready.has(c.code);
    sel.lastChild.appendChild(o);
  }
  sel.addEventListener("change", () => choose(sel.value));
  const searchBox = $("code-search");
  if (searchBox) {
    searchBox.addEventListener("input", () => {
      const q = searchBox.value.trim().toLowerCase();
      list.querySelectorAll("ul.codes").forEach(u => {
        let any = false;
        u.querySelectorAll("li").forEach(li => {
          const hit = !q || li.textContent.toLowerCase().includes(q);
          li.style.display = hit ? "" : "none";
          if (hit) any = true;
        });
        u.style.display = any ? "" : "none";
        if (u.previousElementSibling && u.previousElementSibling.classList.contains("strand")) {
          u.previousElementSibling.style.display = any ? "" : "none";
        }
      });
    });
  }

  // ---- controls
  function renderLevels() {
    const def = G6.CODES[state.code]; const box = $("levels"); box.innerHTML = "";
    [1, 2, 3].forEach(n => {
      const b = document.createElement("button"); b.type = "button"; b.textContent = n; b.title = def.levels[n - 1];
      b.setAttribute("aria-pressed", String(n === state.level)); b.addEventListener("click", () => { state.level = n; update(); }); box.appendChild(b);
    });
  }
  const TEACHER_STORE_KEY = "va_math_teacher_email_override";
  const TEACHER_SUBMIT_STORE_KEY = "va_math_teacher_submit_url_override";
  const TEACHER_LOCKED_KEY = "va_math_teacher_locked";
  const LEGACY_TEACHER_STORE_KEY = "va_g6_teacher_email_override";
  const LEGACY_TEACHER_SUBMIT_STORE_KEY = "va_g6_teacher_submit_url_override";
  const APPS_SCRIPT_CODE = ${JSON.stringify(appsScriptCode).replace(/<\/script>/gi, "<\\/script>")};
  function b64uEncode(str) {
    return btoa(str).replace(/\\+/g, "-").replace(/\\//g, "_").replace(/=+$/, "");
  }
  function b64uDecode(tok) {
    const pad = tok.length % 4 ? "=".repeat(4 - (tok.length % 4)) : "";
    return atob(tok.replace(/-/g, "+").replace(/_/g, "/") + pad);
  }
  function decodeEmailParam(tok) {
    if (!tok) return "";
    const raw = tok.trim();
    if (raw.includes("@")) return raw;
    try { const d = b64uDecode(raw).trim(); return d.includes("@") ? d : ""; } catch (e) { return ""; }
  }
  function decodeUrlParam(tok) {
    if (!tok) return "";
    const raw = tok.trim();
    if (/^https?:\\/\\//i.test(raw)) return raw;
    try { const d = b64uDecode(raw).trim(); return /^https?:\\/\\//i.test(d) ? d : ""; } catch (e) { return ""; }
  }
  function getFileDefaultTeacherEmail() {
    return String(window.TEACHER_EMAIL || "").trim();
  }
  function getFileDefaultSubmitUrl() {
    return String(window.TEACHER_SUBMIT_URL || "").trim();
  }
  // Automatically code & remember the sender's email/submit URL when opened from a shared class link (?t=...&u=...)
  (function syncIncomingTeacherParams() {
    try {
      const sp = new URLSearchParams(location.search);
      const em = decodeEmailParam(sp.get("t"));
      const su = decodeUrlParam(sp.get("u"));
      if (em) {
        localStorage.setItem(TEACHER_STORE_KEY, em);
        localStorage.removeItem(LEGACY_TEACHER_STORE_KEY);
        localStorage.setItem(TEACHER_LOCKED_KEY, "1");
        if (!su) {
          localStorage.removeItem(TEACHER_SUBMIT_STORE_KEY);
          localStorage.removeItem(LEGACY_TEACHER_SUBMIT_STORE_KEY);
        }
      }
      if (su) {
        localStorage.setItem(TEACHER_SUBMIT_STORE_KEY, su);
        localStorage.removeItem(LEGACY_TEACHER_SUBMIT_STORE_KEY);
        localStorage.setItem(TEACHER_LOCKED_KEY, "1");
      }
    } catch (e) {}
  })();
  function isTeacherSoftCoded() {
    if (getFileDefaultTeacherEmail() || getFileDefaultSubmitUrl()) return true;
    try {
      const sp = new URLSearchParams(location.search);
      if (decodeEmailParam(sp.get("t")) || decodeUrlParam(sp.get("u"))) return true;
    } catch (e) {}
    try {
      const hasStored = localStorage.getItem(TEACHER_STORE_KEY) || localStorage.getItem(LEGACY_TEACHER_STORE_KEY) || localStorage.getItem(TEACHER_SUBMIT_STORE_KEY) || localStorage.getItem(LEGACY_TEACHER_SUBMIT_STORE_KEY);
      if (localStorage.getItem(TEACHER_LOCKED_KEY) === "1" && hasStored) return true;
    } catch (e) {}
    return false;
  }
  function isValidEmail(s) {
    return /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(String(s || "").trim());
  }
  function getTeacherEmail() {
    // 1. Obfuscated ?t=<base64> class link (never shows email in plain text in URL)
    try {
      const em = decodeEmailParam(new URLSearchParams(location.search).get("t"));
      if (em) return em;
    } catch (e) {}
    // 2. Per-browser saved address (shared across Grades 1–6, with legacy g6 fallback)
    try {
      const ov = (localStorage.getItem(TEACHER_STORE_KEY) || localStorage.getItem(LEGACY_TEACHER_STORE_KEY) || "").trim();
      if (ov) return ov;
    } catch (e) {}
    // 3. Hardcoded default at the top of this HTML file
    return getFileDefaultTeacherEmail();
  }
  function getSubmitUrl() {
    // 1. Obfuscated ?u=<base64> class link
    try {
      const su = decodeUrlParam(new URLSearchParams(location.search).get("u"));
      if (su) return su;
    } catch (e) {}
    // 2. Per-browser override (shared across Grades 1–6, with legacy g6 fallback)
    try {
      const ov = localStorage.getItem(TEACHER_SUBMIT_STORE_KEY);
      if (ov !== null) return ov.trim();
      const legacyOv = localStorage.getItem(LEGACY_TEACHER_SUBMIT_STORE_KEY);
      if (legacyOv !== null) return legacyOv.trim();
    } catch (e) {}
    // 3. Hardcoded default at the top of this HTML file
    return getFileDefaultSubmitUrl();
  }
  const submittedSheets = new Set();
  const curSheetId = () => \`\${state.code}|\${state.level}|\${state.v}\`;
  const isUnlocked = () => submittedSheets.has(curSheetId());
  function syncLockUI() {
    const unlocked = isUnlocked();
    $("show-group").style.display = unlocked ? "" : "none";
    $("plain-box").style.display = unlocked ? "" : "none";
    if (!unlocked) {
      state.show = "0";
      $("plain-box").open = false;
      document.querySelectorAll("#show button").forEach(x => x.setAttribute("aria-pressed", String(x.dataset.show === "0")));
    }
  }

  $("prev").addEventListener("click", () => { if (state.v > 0) { state.v--; update(); } });
  $("next").addEventListener("click", () => { state.v++; update(); });
  $("newv").addEventListener("click", () => { state.v++; update(); });
  $("randv").addEventListener("click", () => { state.v = Math.max(1, Math.floor(Math.random() * 18000) + 1); update(); });
  document.querySelectorAll("#show button").forEach(b => b.addEventListener("click", () => {
    if (!isUnlocked()) return;
    state.show = b.dataset.show; document.querySelectorAll("#show button").forEach(x => x.setAttribute("aria-pressed", String(x === b))); layout();
  }));

  function activeStudentPaper() {
    return $("preview").querySelector('.paper[data-sheet-role="student"]');
  }
  $("reset-sheet").addEventListener("click", () => {
    submittedSheets.delete(curSheetId());
    syncLockUI();
    const p = activeStudentPaper();
    if (p) FI.resetSheet(p);
    layout();
  });

  let initializedCode = false;
  function choose(code) {
    state.code = code; state.level = 1; state.v = 0;
    document.querySelectorAll(".codes button").forEach(b => b.setAttribute("aria-current", String(b.dataset.code === code)));
    sel.value = code;
    const info = codes.find(c => c.code === code);
    $("h-code").textContent = code; $("h-title").textContent = G6.CODES[code].title; $("h-plain").textContent = info ? info.plain : "";
    try { if (location.hash.slice(1) !== code) history.replaceState(null, "", "#" + code); } catch (e) {}
    if (initializedCode) {
      try {
        if (window.parent && window.parent !== window && window.parent.__VA_TREE_HOST) {
          window.parent.postMessage({ type: "va-sync-skill", code }, "*");
        }
      } catch (e) {}
    }
    initializedCode = true;
    renderLevels(); update();
  }
  let current = null;
  function update() {
    setScore(null);
    syncLockUI();
    const label = vLab(state.v);
    $("ver-out").textContent = "Version " + label;
    $("prev").disabled = state.v === 0;
    document.querySelectorAll("#levels button").forEach((b, i) => b.setAttribute("aria-pressed", String(i + 1 === state.level)));
    const def = G6.CODES[state.code];
    $("levelname").textContent = \`Step \${state.level}: \${def.levels[state.level - 1]}\`;
    $("status").className = "status"; $("status").textContent = state.v > 0 ? "Making the version…" : "";
    setTimeout(() => {
      try {
        current = G6.makeVersion(state.code, state.v);
        const rep = current.repeats.length;
        $("status").textContent = state.v === 0 ? "Version A ready." : rep ? \`Version \${label}: \${rep} of \${current.ids.length} items also appeared in a recent version.\` : \`Version \${label}: all new problems.\`;
      } catch (e) {
        current = null; $("status").className = "status err"; $("status").textContent = "This version could not be made: " + e.message;
      }
      layout(); plain();
    }, 10);
  }
  function layout() {
    const pv = $("preview"); pv.innerHTML = "";
    setScore(null);
    if (!current) return;
    const pages = current.sheets[state.level];
    const unlocked = isUnlocked();
    const which = !unlocked ? [0] : (state.show === "both" ? [0, 1] : [+state.show]);
    pv.classList.toggle("single", which.length === 1);
    for (const i of which) {
      const w = document.createElement("div"); w.className = "sheetwrap";
      const capHtml = i
        ? \`<div class="sheetcap"><span class="cap">Answer key</span></div>\`
        : \`<div class="sheetcap"><span class="cap">Student page (interactive)</span><button type="button" class="btn send-btn" data-action="send-teacher">✉ Check &amp; Email to Teacher</button></div>\`;
      w.innerHTML = \`\${capHtml}<div class="sheetframe">\${pages[i]}</div>\`;
      pv.appendChild(w);
    }
    fit();
    FI.hydrate(pv);
    if (unlocked) {
      const p = activeStudentPaper();
      if (p) FI.checkWork(p);
    }
  }
  $("preview").addEventListener("click", e => {
    if (e.target && e.target.closest && e.target.closest('[data-action="send-teacher"]')) openTeacherModal();
  });
  function fit() {
    document.querySelectorAll(".sheetframe").forEach(f => { const p = f.firstElementChild; if (p) p.style.transform = \`scale(\${f.clientWidth / p.offsetWidth})\`; });
    FI.drawAllMatchLines($("preview"));
  }
  window.addEventListener("resize", fit);
  function plain() {
    const tb = document.querySelector("#plain tbody"); tb.innerHTML = "";
    if (!current || !isUnlocked()) return;
    for (const r of current.plain[state.level]) {
      const tr = document.createElement("tr");
      for (const x of [r.n, r.q, r.a, r.note || ""]) { const td = document.createElement("td"); td.textContent = x; tr.appendChild(td); }
      tb.appendChild(tr);
    }
  }

  // ---- PDF and print (preserves live filled-in student work; never leaks Answer Key before emailing!)
  const libs = [["html2canvas", "https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js"], ["jspdf", "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js"]];
  function loadLibs() {
    return Promise.all(libs.map(([g, src]) => window[g] ? null : new Promise((res, rej) => { const s = document.createElement("script"); s.src = src; s.onload = res; s.onerror = () => rej(new Error("The PDF tools did not load. Check your internet connection.")); document.head.appendChild(s); })));
  }
  function fileName(all) { const lab = vLab(state.v); return \`\${state.code.toLowerCase()}-\${all ? "all-levels" : "level" + state.level}\${lab === "A" ? "" : "-" + lab}.pdf\`; }
  function studentPdfName(studentName) {
    const lab = vLab(state.v);
    const slug = String(studentName || "").trim().replace(/[^a-zA-Z0-9_-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 32);
    const prefix = slug ? slug + "-" : "";
    return \`\${prefix}\${state.code.toLowerCase()}-level\${state.level}-\${lab}-completed.pdf\`;
  }
  function ensureLiveStudentPaper() {
    let p = activeStudentPaper();
    if (!p && current) {
      state.show = "0";
      document.querySelectorAll("#show button").forEach(x => x.setAttribute("aria-pressed", String(x.dataset.show === "0")));
      layout();
      p = activeStudentPaper();
    }
    return p;
  }
  function currentPagesForExport(all) {
    const unlocked = isUnlocked();
    if (all) return [1, 2, 3].flatMap(n => unlocked ? current.sheets[n] : [current.sheets[n][0]]);
    const live = activeStudentPaper();
    const stuHtml = live ? FI.snapshotStudentHTML(live, { keepChecks: unlocked }) : current.sheets[state.level][0];
    return unlocked ? [stuHtml, current.sheets[state.level][1]] : [stuHtml];
  }
  function formatScoreText(res) {
    if (!res || !res.total) return "";
    return \`Score: \${res.ok} / \${res.total}\${res.openCount ? \` (+\${res.openCount} written)\` : ""}\`;
  }
  const TREE_KEY = "skill-trees-v1";
  const TREE_MULTI_STEMS = {
    "1.MG.1a": 3, "1.PS.1g": 2,
    "2.NS.3e": 3, "2.MG.1a": 3, "2.MG.1b": 3, "2.PS.1e": 2,
    "3.NS.3a": 3, "3.MG.1b": 3, "3.MG.2a": 2, "3.MG.2b": 3, "3.MG.3c": 3, "3.PS.1e": 5,
    "4.CE.2g": 3, "4.MG.1a": 3, "4.MG.1b": 3, "4.MG.1d": 3, "4.MG.2a": 3, "4.MG.5d": 4, "4.PS.1d": 5,
    "5.CE.3b": 3, "5.MG.1a": 3, "5.MG.1b": 3, "5.MG.1c": 3, "5.PS.1e": 5,
    "6.MG.1b": 3
  };
  function toTreeLeafId(code) {
    return String(code || "").replace(/^(\\d+\\.[A-Z]+\\.\\d+)\\.([a-z])(?:\\.(\\d+))?$/i, (_, base, ch, sub) => base + ch.toLowerCase() + (sub || ""));
  }
  function loadTreeState() {
    try {
      const raw = JSON.parse(localStorage.getItem(TREE_KEY) || "null");
      if (!raw || typeof raw !== "object") return { _v: 4 };
      if (raw._v === 4) return raw;
      const out = { _v: 4 };
      for (const [k, v] of Object.entries(raw)) {
        if (k.startsWith("_")) continue;
        const n = Number(v);
        if (n >= 2) out[k] = 3;
        else if (n === 1) out[k] = 2;
      }
      return out;
    } catch (e) { return { _v: 4 }; }
  }
  function recordSkillTreeProgress(code, stepLevel, scoreRes) {
    if (!scoreRes || !scoreRes.total) return null;
    const pct = Math.round((scoreRes.ok / scoreRes.total) * 100);
    if (pct < 80) return { pct, earned: 0, upgraded: false, treeState: 0 };
    const earned = Math.min(3, Math.max(1, Number(stepLevel) || 1));
    const stem = toTreeLeafId(code);
    if (!stem) return null;
    let upgraded = false;
    let finalState = earned;
    try {
      const obj = loadTreeState();
      const nSub = TREE_MULTI_STEMS[stem] || 0;
      const ids = nSub ? Array.from({ length: nSub }, (_, i) => stem + (i + 1)) : [stem];
      for (const id of ids) {
        const prev = Number(obj[id]) || 0;
        const next = Math.max(prev, earned);
        if (next > prev) upgraded = true;
        obj[id] = next;
        finalState = next;
      }
      obj._v = 4;
      localStorage.setItem(TREE_KEY, JSON.stringify(obj));
    } catch (e) {}
    try {
      if (window.parent && window.parent !== window) {
        window.parent.postMessage({ type: "va-tree-updated", code, step: stepLevel, percent: pct, treeState: finalState }, "*");
      }
    } catch (e) {}
    return { pct, earned, upgraded, treeState: finalState };
  }
  function unlockAnswersAfterEmail(scoreResOpt) {
    submittedSheets.add(curSheetId());
    state.show = "both";
    syncLockUI();
    document.querySelectorAll("#show button").forEach(x => x.setAttribute("aria-pressed", String(x.dataset.show === "both")));
    layout();
    plain();
    const p = activeStudentPaper();
    const scoreRes = (scoreResOpt && scoreResOpt.total) ? scoreResOpt : (p ? FI.checkWork(p) : null);
    const treeRes = recordSkillTreeProgress(state.code, state.level, scoreRes);
    if (treeRes && treeRes.earned > 0) {
      const labels = ["", "🟢 Green bud (Step 1 mastered)", "💛 Yellow Growing leaf (Step 2 mastered)", "🌿 Full leaf (Step 3 mastered)"];
      const stEl = $("status");
      if (stEl) {
        stEl.className = "status";
        stEl.textContent = \`Skill Tree updated for \${state.code} (\${treeRes.pct}%): \${labels[treeRes.treeState] || labels[treeRes.earned]}!\`;
      }
    }
  }
  async function buildCheckedStudentPdf() {
    const live = ensureLiveStudentPaper();
    const scoreRes = live ? FI.checkWork(live) : null;
    const scoreText = formatScoreText(scoreRes);
    const meta = FI.getStudentMeta(live);
    const name = studentPdfName(meta.name);
    let doc = null, blob = null, file = null, pdfBase64 = "", pdfSkipped = false;
    try {
      await loadLibs(); await document.fonts.ready;
      const stuHtml = live ? FI.snapshotStudentHTML(live, { keepChecks: true, scoreText }) : current.sheets[state.level][0];
      doc = new window.jspdf.jsPDF({ unit: "in", format: "letter", compress: true });
      const host = $("render-host");
      host.innerHTML = stuHtml;
      FI.drawAllMatchLines(host);
      const canvas = await window.html2canvas(host.firstElementChild, { scale: 3, backgroundColor: "#ffffff", logging: false });
      doc.addImage(canvas.toDataURL("image/jpeg", 0.92), "JPEG", 0, 0, 8.5, 11);
      host.innerHTML = "";
      blob = doc.output("blob");
      const dataUri = doc.output("datauristring");
      pdfBase64 = dataUri.slice(dataUri.indexOf(",") + 1);
      try { file = new File([blob], name, { type: "application/pdf" }); } catch (e) {}
    } catch (e) {
      pdfSkipped = true;
    }
    return { doc, blob, file, pdfBase64, name, scoreRes, scoreText, pdfSkipped };
  }
  async function makePdf(all) {
    if (!current) return;
    const btns = [$("dl-one"), $("dl-all")]; btns.forEach(b => b.disabled = true);
    $("status").className = "status"; $("status").textContent = "Making the PDF…";
    try {
      await loadLibs(); await document.fonts.ready;
      const pages = currentPagesForExport(all);
      const doc = new window.jspdf.jsPDF({ unit: "in", format: "letter", compress: true });
      const host = $("render-host");
      for (let i = 0; i < pages.length; i++) {
        host.innerHTML = pages[i];
        FI.drawAllMatchLines(host);
        const canvas = await window.html2canvas(host.firstElementChild, { scale: 3, backgroundColor: "#ffffff", logging: false });
        if (i) doc.addPage("letter", "portrait");
        doc.addImage(canvas.toDataURL("image/jpeg", 0.92), "JPEG", 0, 0, 8.5, 11);
      }
      host.innerHTML = "";
      const name = fileName(all);
      doc.save(name);
      $("status").textContent = \`Saved \${name}.\`;
    } catch (e) {
      $("status").className = "status err";
      $("status").textContent = "The PDF was not made: " + (e && e.message ? e.message : e);
    } finally { btns.forEach(b => b.disabled = false); }
  }
  $("dl-one").addEventListener("click", () => makePdf(false));
  $("dl-all").addEventListener("click", () => makePdf(true));
  $("print").addEventListener("click", () => {
    if (!current) return;
    const host = $("print-host");
    host.innerHTML = currentPagesForExport(false).join("");
    FI.drawAllMatchLines(host);
    setTimeout(() => window.print(), 50);
  });
  window.addEventListener("afterprint", () => { $("print-host").innerHTML = ""; });
  window.renderForPrint = (code, letter, level) => {
    const r = G6.makeVersion(code, letter);
    const host = $("print-host");
    host.innerHTML = r.sheets[level].join("");
    FI.drawAllMatchLines(host);
    return r.sheets[level].length;
  };

  // ---- Check Work & Email PDF to Teacher modal (recipient hardcoded, never displayed)
  const tModal = $("teacher-modal");
  const tName = $("t-name"), tNote = $("t-note"), tStat = $("tm-status"), tFallbacks = $("tm-fallbacks");

  function refreshTeacherSummary() {
    const lab = vLab(state.v);
    const title = G6.CODES[state.code] ? G6.CODES[state.code].title : "";
    const fname = studentPdfName(tName.value);
    $("tm-summary").innerHTML = \`<b>Worksheet:</b> \${state.code} — \${title} · Step \${state.level} · Version \${lab}<br><b>PDF file:</b> <code>\${fname}</code>\`;
  }
  function emailPayload(pdfName, scoreText = "", autoAttached = false) {
    const lab = vLab(state.v);
    const title = G6.CODES[state.code] ? G6.CODES[state.code].title : "";
    const student = tName.value.trim() || "Student";
    const note = tNote.value.trim();
    const mScore = String(scoreText || "").match(/(\\d+)\\s*\\/\\s*(\\d+)/);
    const correct = mScore ? +mScore[1] : null;
    const total = mScore ? +mScore[2] : null;
    const percent = (total && total > 0) ? Math.round((correct / total) * 100) : null;
    const suggestedTreeState = (percent !== null && percent >= 80) ? Math.min(3, Math.max(1, Number(state.level) || 1)) : 0;
    const treeLeafId = toTreeLeafId(state.code);
    const resultJson = JSON.stringify({
      student,
      grade: 6,
      solCode: state.code,
      treeLeafId,
      level: state.level,
      step: state.level,
      version: lab,
      correct,
      total,
      percent,
      suggestedTreeState,
      submittedAt: new Date().toISOString()
    });
    const subject = \`[VA Math SOL] [\${student}] Level 6 · \${state.code} (Step \${state.level} \${lab})\${scoreText ? " — " + scoreText : ""}\`;
    const lines = [
      \`Hi,\`,
      \`\`,
      \`Student: \${student}\`,
      \`Worksheet: Level 6 Math — \${state.code} (\${title})\`,
      \`Step: \${state.level}  |  Version: \${lab}\`,
      ...(scoreText ? [\`Auto-Checked \${scoreText}\`] : []),
      ...(note ? [\`Student note: \${note}\`] : []),
      \`\`,
      autoAttached ? \`The completed PDF (\${pdfName}) is attached to this email.\` : \`(Attach the downloaded PDF file: \${pdfName})\`,
      \`\`,
      \`--- SOL_RESULT_JSON ---\`,
      resultJson,
      \`--- END_SOL_RESULT_JSON ---\`
    ];
    return { to: getTeacherEmail(), subject, body: lines.join("\\n") };
  }
  function buildEmailLinks(em) {
    return {
      gmailUrl: \`https://mail.google.com/mail/?view=cm&fs=1&to=\${encodeURIComponent(em.to)}&su=\${encodeURIComponent(em.subject)}&body=\${encodeURIComponent(em.body)}\`,
      outlookUrl: \`https://outlook.office.com/mail/deeplink/compose?to=\${encodeURIComponent(em.to)}&subject=\${encodeURIComponent(em.subject)}&body=\${encodeURIComponent(em.body)}\`,
      mailtoHref: \`mailto:\${encodeURIComponent(em.to)}?subject=\${encodeURIComponent(em.subject)}&body=\${encodeURIComponent(em.body)}\`
    };
  }
  function openPendingComposeWindow(serviceName) {
    // Must be called synchronously inside the click handler (before any await) so popup blockers allow it.
    let win = null;
    try {
      win = window.open("about:blank", "_blank");
      if (win && win.document) {
        win.document.open();
        win.document.write(\`<!doctype html><title>Opening \${serviceName}…</title><body style="font-family:system-ui,sans-serif;padding:40px;color:#1c2124;background:#f4f6f5"><h2 style="margin:0 0 10px">Checking your worksheet &amp; saving PDF…</h2><p style="margin:0;color:#5b6569">Opening \${serviceName} to email your teacher in a moment…</p></body>\`);
        win.document.close();
      }
    } catch (e) { win = null; }
    return win;
  }
  function clearFallbacks() {
    tFallbacks.innerHTML = "";
    tFallbacks.style.display = "none";
  }
  function showFallbackLinks(links, noteText, opts = {}) {
    tFallbacks.innerHTML = "";
    const note = document.createElement("div");
    note.className = "tm-fb-note";
    note.textContent = noteText;
    const row = document.createElement("div");
    row.className = "tm-btns";
    if (opts.onRetryShare) {
      const sb = document.createElement("button");
      sb.type = "button"; sb.className = "btn primary"; sb.textContent = "✉ Tap Now to Share PDF";
      sb.addEventListener("click", opts.onRetryShare);
      row.appendChild(sb);
    }
    const items = [
      { label: "Open Gmail to Teacher", href: links.gmailUrl, cls: "btn send-btn", blank: true },
      { label: "Open Outlook Web", href: links.outlookUrl, cls: "btn check", blank: true },
      { label: "Open Default Mail App", href: links.mailtoHref, cls: "btn", blank: false }
    ];
    for (const it of items) {
      const a = document.createElement("a");
      a.className = it.cls;
      a.href = it.href;
      a.textContent = it.label;
      if (it.blank) { a.target = "_blank"; a.rel = "noopener"; }
      if (opts.onLinkClick) a.addEventListener("click", opts.onLinkClick);
      row.appendChild(a);
    }
    tFallbacks.appendChild(note);
    tFallbacks.appendChild(row);
    tFallbacks.style.display = "flex";
  }
  function showAutoCopyOption(doc, name) {
    tFallbacks.innerHTML = "";
    const row = document.createElement("div");
    row.className = "tm-btns";
    const dl = document.createElement("button");
    dl.type = "button"; dl.className = "btn"; dl.textContent = "Download a Copy of Your Graded PDF";
    dl.addEventListener("click", () => doc.save(name));
    row.appendChild(dl);
    tFallbacks.appendChild(row);
    tFallbacks.style.display = "flex";
  }
  function triggerMailtoLink(href) {
    const a = document.createElement("a");
    a.href = href;
    a.style.display = "none";
    document.body.appendChild(a);
    a.click();
    setTimeout(() => a.remove(), 200);
  }
  function setModalBusy(busy) {
    [$("t-auto"), $("t-gmail"), $("t-outlook"), $("t-mailto"), $("t-share")].forEach(b => { if (b) b.disabled = busy; });
  }
  function setModalStatus(msg, cls = "") {
    tStat.className = "tm-status" + (cls ? " " + cls : "");
    tStat.textContent = msg;
  }
  function ensureTeacherEmailForSend() {
    if (isTeacherSoftCoded()) {
      const em = getTeacherEmail();
      if (isValidEmail(em)) return em;
    }
    const inp = $("t-teacher-email");
    const typed = inp ? inp.value.trim() : getTeacherEmail();
    if (!isValidEmail(typed)) {
      setModalStatus("Please enter a valid teacher email address above first.", "err");
      if (inp) { inp.focus(); inp.select(); }
      return "";
    }
    try {
      localStorage.setItem(TEACHER_STORE_KEY, typed);
      localStorage.removeItem(LEGACY_TEACHER_STORE_KEY);
    } catch (e) {}
    return typed;
  }
  function syncTeacherModalMode() {
    const hasAuto = !!getSubmitUrl();
    const softCoded = isTeacherSoftCoded();
    const enterWrap = $("tm-enter-email-wrap");
    const enterInput = $("t-teacher-email");
    if (enterWrap) enterWrap.style.display = (!hasAuto && !softCoded) ? "flex" : "none";
    if (enterInput && !hasAuto && !softCoded) enterInput.value = getTeacherEmail();
    $("tm-auto-wrap").style.display = hasAuto ? "" : "none";
    $("tm-manual-btns").style.display = hasAuto ? "none" : "";
    $("tm-desc").style.display = "";
    $("tm-desc").textContent = hasAuto
      ? "Clicking the button below automatically checks your work, emails your graded PDF directly to your teacher, and unlocks the Answer Key below."
      : "Choose your email option below to automatically check your work, save your graded PDF, open a pre-filled email to your teacher (attach the saved PDF & click Send), and unlock the Answer Key.";
    let canShareFiles = false;
    if (!hasAuto) {
      try {
        if (navigator.canShare && typeof File !== "undefined") {
          canShareFiles = navigator.canShare({ files: [new File(["x"], "test.pdf", { type: "application/pdf" })] });
        }
      } catch (e) {}
    }
    $("t-share").style.display = canShareFiles ? "" : "none";
  }
  function openTeacherModal() {
    if (!current) return;
    // Start loading PDF libraries immediately while the student reviews the dialog
    loadLibs().catch(() => {});
    const live = ensureLiveStudentPaper();
    const meta = FI.getStudentMeta(live);
    tName.value = meta.name || "";
    setModalStatus("");
    clearFallbacks();
    refreshTeacherSummary();
    syncTeacherModalMode();
    if (!tModal.open) {
      if (typeof tModal.showModal === "function") tModal.showModal();
      else tModal.setAttribute("open", "");
    }
  }
  $("send-teacher-top").addEventListener("click", openTeacherModal);
  $("tm-close").addEventListener("click", () => { if (tModal.close) tModal.close(); else tModal.removeAttribute("open"); });
  tModal.addEventListener("click", e => { if (e.target === tModal) { if (tModal.close) tModal.close(); else tModal.removeAttribute("open"); } });
  tName.addEventListener("input", () => {
    FI.setStudentMeta(activeStudentPaper(), { name: tName.value });
    refreshTeacherSummary();
  });
  if ($("t-teacher-email")) {
    $("t-teacher-email").addEventListener("input", () => {
      const v = $("t-teacher-email").value.trim();
      if (isValidEmail(v)) {
        try {
          localStorage.setItem(TEACHER_STORE_KEY, v);
          localStorage.removeItem(LEGACY_TEACHER_STORE_KEY);
        } catch (e) {}
      }
    });
  }

  $("t-auto").addEventListener("click", async () => {
    const submitUrl = getSubmitUrl();
    if (!submitUrl) return;
    setModalBusy(true);
    clearFallbacks();
    setModalStatus("Checking your answers, building PDF, and emailing your teacher…");
    let built = null;
    try {
      built = await buildCheckedStudentPdf();
      const em = emailPayload(built.name, built.scoreText, true);
      const payload = {
        to: em.to,
        subject: em.subject,
        body: em.body,
        filename: built.name,
        pdfBase64: built.pdfBase64,
        studentName: tName.value.trim() || "Student",
        code: state.code,
        level: state.level,
        version: vLab(state.v),
        score: built.scoreText,
        note: tNote.value.trim()
      };
      const resp = await fetch(submitUrl, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(payload),
        redirect: "follow"
      });
      let resData = null;
      try { resData = await resp.json(); } catch (e2) {}
      if (!resp.ok || !resData || resData.ok !== true) {
        throw new Error((resData && resData.error) || (!resp.ok ? "HTTP " + resp.status : "Apps Script did not confirm delivery (check that 'Who has access' is set to 'Anyone' and redeploy as a New version)."));
      }
      unlockAnswersAfterEmail();
      const attachMsg = (built.pdfSkipped || !built.pdfBase64)
        ? \`Emailed your score (\${built.scoreText || "checked"}) to your teacher, but the PDF could not be generated in this browser — your checked work and Answer Key are now unlocked below.\`
        : \`Emailed! Your graded PDF ("\${built.name}", \${built.scoreText || "checked"}) was sent directly to your teacher. Your checked work and Answer Key are now unlocked below.\`;
      setModalStatus(attachMsg, "ok");
      if (built.doc) showAutoCopyOption(built.doc, built.name);
    } catch (e) {
      const p = activeStudentPaper();
      if (p) FI.clearChecks(p);
      setScore(null);
      if (built) {
        if (built.doc) built.doc.save(built.name);
        if (getTeacherEmail()) {
          const em = emailPayload(built.name, built.scoreText, false);
          const links = buildEmailLinks(em);
          $("tm-manual-btns").style.display = "";
          showFallbackLinks(links, \`Automatic email could not connect (\${e && e.message ? e.message : e}). Your PDF "\${built.name}" was saved — click below to email it to your teacher and unlock answers:\`, {
            onLinkClick: () => {
              unlockAnswersAfterEmail();
              setModalStatus(\`Checked (\${built.scoreText || "done"}) & opened email to your teacher — attach "\${built.name}" and click Send! Your Answer Key is now unlocked below.\`, "ok");
            }
          });
        }
      }
      setModalStatus("Automatic email could not connect: " + (e && e.message ? e.message : e), "err");
    } finally { setModalBusy(false); }
  });

  async function handleWebmailSend(serviceName, linkKey) {
    if (!ensureTeacherEmailForSend()) return;
    // Open tab synchronously BEFORE await so Chrome/Safari/Edge popup blockers never block it!
    const win = openPendingComposeWindow(serviceName);
    setModalBusy(true);
    clearFallbacks();
    setModalStatus("Checking your answers & building completed PDF…");
    try {
      const { doc, name, scoreText, pdfSkipped } = await buildCheckedStudentPdf();
      if (doc) doc.save(name);
      const em = emailPayload(name, scoreText, false);
      const links = buildEmailLinks(em);
      unlockAnswersAfterEmail();
      const opened = !!(win && !win.closed);
      if (opened) {
        try { win.location.href = links[linkKey]; } catch (e2) {}
      }
      const pdfNote = pdfSkipped ? " (PDF download is unavailable in offline/preview mode — download the HTML file to save PDFs.)" : \` & saved "\${name}"\`;
      setModalStatus(
        opened
          ? \`Checked (\${scoreText || "done"})\${pdfNote}. Opened \${serviceName} to your teacher! Your checked work and Answer Key are now unlocked below.\`
          : \`Checked (\${scoreText || "done"})\${pdfNote}. Click "Open \${serviceName}" below to launch your pre-filled email. Your Answer Key is unlocked below.\`,
        "ok"
      );
      showFallbackLinks(links, pdfSkipped ? "Click below to open a pre-filled email with your score summary:" : \`Need to open your email again or use a different email app? Attach "\${name}" and click Send:\`);
    } catch (e) {
      try { if (win && !win.closed) win.close(); } catch (e2) {}
      setModalStatus("Could not check work: " + (e && e.message ? e.message : e), "err");
    } finally { setModalBusy(false); }
  }

  $("t-gmail").addEventListener("click", () => handleWebmailSend("Gmail", "gmailUrl"));
  $("t-outlook").addEventListener("click", () => handleWebmailSend("Outlook Web", "outlookUrl"));

  $("t-mailto").addEventListener("click", async () => {
    if (!ensureTeacherEmailForSend()) return;
    setModalBusy(true);
    clearFallbacks();
    setModalStatus("Checking your answers & building completed PDF…");
    try {
      const { doc, name, scoreText, pdfSkipped } = await buildCheckedStudentPdf();
      if (doc) doc.save(name);
      const em = emailPayload(name, scoreText, false);
      const links = buildEmailLinks(em);
      unlockAnswersAfterEmail();
      const pdfNote = pdfSkipped ? " (PDF download unavailable in offline/preview mode)" : \` & saved "\${name}"\`;
      setModalStatus(\`Checked (\${scoreText || "done"})\${pdfNote}. Opening your default Mail app! Your checked work and Answer Key are now unlocked below.\`, "ok");
      showFallbackLinks(links, pdfSkipped ? "No Mail app opened? Use Gmail or Outlook Web below:" : \`If no desktop Mail app opened, click Gmail or Outlook Web below and attach "\${name}":\`);
      // Wait briefly so Chrome finishes triggering the PDF download before navigating to mailto:
      setTimeout(() => triggerMailtoLink(links.mailtoHref), 450);
    } catch (e) {
      setModalStatus("Could not check work: " + (e && e.message ? e.message : e), "err");
    } finally { setModalBusy(false); }
  });

  $("t-share").addEventListener("click", async () => {
    if (!ensureTeacherEmailForSend()) return;
    setModalBusy(true);
    clearFallbacks();
    setModalStatus("Checking your answers & building completed PDF…");
    let built = null;
    try {
      built = await buildCheckedStudentPdf();
      const em = emailPayload(built.name, built.scoreText, true);
      await navigator.share({ title: em.subject, text: em.body, files: [built.file] });
      unlockAnswersAfterEmail();
      setModalStatus(\`Checked (\${built.scoreText || "done"}) & shared PDF to your teacher! Your Answer Key is now unlocked below.\`, "ok");
    } catch (e) {
      const p = activeStudentPaper();
      if (p) FI.clearChecks(p);
      setScore(null);
      if (e && e.name === "AbortError") {
        setModalStatus("Email share canceled — complete emailing to your teacher to check your work and unlock the Answer Key.");
      } else if (built && e && e.name === "NotAllowedError") {
        const emManual = emailPayload(built.name, built.scoreText, false);
        const links = buildEmailLinks(emManual);
        setModalStatus("Your PDF is ready! Tap 'Tap Now to Share PDF' below to send it (or choose Gmail / Outlook / Mail App).");
        showFallbackLinks(links, "Ready to share with a fresh tap:", {
          onRetryShare: async () => {
            try {
              const emShare = emailPayload(built.name, built.scoreText, true);
              await navigator.share({ title: emShare.subject, text: emShare.body, files: [built.file] });
              unlockAnswersAfterEmail();
              clearFallbacks();
              setModalStatus(\`Checked (\${built.scoreText || "done"}) & shared PDF to your teacher! Your Answer Key is now unlocked below.\`, "ok");
            } catch (e2) {
              setModalStatus("Share canceled or unavailable. Use Gmail, Outlook, or Mail App below.", "err");
            }
          },
          onLinkClick: () => {
            if (built.doc) built.doc.save(built.name);
            unlockAnswersAfterEmail();
            setModalStatus(\`Checked (\${built.scoreText || "done"}) & saved "\${built.name}". Attach it in your email and click Send! Your Answer Key is now unlocked below.\`, "ok");
          }
        });
      } else {
        setModalStatus("Share failed: " + (e && e.message ? e.message : e), "err");
      }
    } finally { setModalBusy(false); }
  });

  // ---- Hidden Teacher Email Settings shortcut (Ctrl+Shift+E or Cmd+Shift+E)
  const cfgModal = $("teacher-cfg-modal"), cfgInput = $("tcfg-email"), cfgUrl = $("tcfg-url"), cfgStat = $("tcfg-status");
  function openTeacherCfg() {
    cfgInput.value = getTeacherEmail();
    cfgUrl.value = getSubmitUrl();
    cfgStat.className = "tm-status"; cfgStat.textContent = "";
    if (typeof cfgModal.showModal === "function") cfgModal.showModal();
    else cfgModal.setAttribute("open", "");
    cfgInput.focus(); cfgInput.select();
  }
  window.addEventListener("keydown", e => {
    if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === "e") {
      e.preventDefault();
      openTeacherCfg();
    }
  });
  $("tcfg-close").addEventListener("click", () => { if (cfgModal.close) cfgModal.close(); else cfgModal.removeAttribute("open"); });
  cfgModal.addEventListener("click", e => { if (e.target === cfgModal) { if (cfgModal.close) cfgModal.close(); else cfgModal.removeAttribute("open"); } });
  $("tcfg-save").addEventListener("click", () => {
    const em = cfgInput.value.trim();
    const url = cfgUrl.value.trim();
    if (!isValidEmail(em)) { cfgStat.className = "tm-status err"; cfgStat.textContent = "Enter a valid email address."; return; }
    if (url && !/^https?:\\/\\//i.test(url)) { cfgStat.className = "tm-status err"; cfgStat.textContent = "Web App URL must start with https://"; return; }
    try {
      localStorage.setItem(TEACHER_STORE_KEY, em);
      localStorage.setItem(TEACHER_LOCKED_KEY, "1");
      localStorage.removeItem(LEGACY_TEACHER_STORE_KEY);
      if (url) {
        localStorage.setItem(TEACHER_SUBMIT_STORE_KEY, url);
        localStorage.removeItem(LEGACY_TEACHER_SUBMIT_STORE_KEY);
      } else if (getFileDefaultSubmitUrl()) {
        localStorage.setItem(TEACHER_SUBMIT_STORE_KEY, "");
        localStorage.removeItem(LEGACY_TEACHER_SUBMIT_STORE_KEY);
      } else {
        localStorage.removeItem(TEACHER_SUBMIT_STORE_KEY);
        localStorage.removeItem(LEGACY_TEACHER_SUBMIT_STORE_KEY);
      }
    } catch (e) {}
    if (tModal.open) { setModalStatus(""); clearFallbacks(); syncTeacherModalMode(); }
    cfgStat.className = "tm-status ok";
    cfgStat.textContent = url
      ? "Saved email & 1-click automatic PDF emailer URL for this browser! (Students still never see them.)"
      : "Saved teacher email for this browser! (Students still never see it.)";
  });
  $("tcfg-reset").addEventListener("click", () => {
    try {
      localStorage.removeItem(TEACHER_STORE_KEY);
      localStorage.removeItem(TEACHER_SUBMIT_STORE_KEY);
      localStorage.removeItem(TEACHER_LOCKED_KEY);
      localStorage.removeItem(LEGACY_TEACHER_STORE_KEY);
      localStorage.removeItem(LEGACY_TEACHER_SUBMIT_STORE_KEY);
    } catch (e) {}
    cfgInput.value = getFileDefaultTeacherEmail();
    cfgUrl.value = getFileDefaultSubmitUrl();
    if (tModal.open) { setModalStatus(""); clearFallbacks(); syncTeacherModalMode(); }
    cfgStat.className = "tm-status ok"; cfgStat.textContent = "Reset to the default settings in this file.";
  });
  $("tcfg-link").addEventListener("click", async () => {
    const em = cfgInput.value.trim();
    const url = cfgUrl.value.trim();
    if (!em || !em.includes("@")) { cfgStat.className = "tm-status err"; cfgStat.textContent = "Enter a valid email address first."; return; }
    if (url && !/^https?:\\/\\//i.test(url)) { cfgStat.className = "tm-status err"; cfgStat.textContent = "Web App URL must start with https://"; return; }
    const u = new URL(location.href);
    u.searchParams.set("t", b64uEncode(em));
    if (url) u.searchParams.set("u", b64uEncode(url));
    else u.searchParams.delete("u");
    const link = u.toString();
    try {
      await navigator.clipboard.writeText(link);
      cfgStat.className = "tm-status ok"; cfgStat.textContent = "Copied hidden class link to clipboard!";
    } catch (e) {
      cfgStat.className = "tm-status ok"; cfgStat.textContent = "Class link: " + link;
    }
  });
  $("tcfg-copy-gs").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(APPS_SCRIPT_CODE);
      cfgStat.className = "tm-status ok"; cfgStat.textContent = "Copied Google Apps Script code to clipboard! Paste it at script.google.com.";
    } catch (e) {
      const ta = document.createElement("textarea");
      ta.value = APPS_SCRIPT_CODE;
      ta.style.cssText = "position:fixed;left:-9999px";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); cfgStat.className = "tm-status ok"; cfgStat.textContent = "Copied Google Apps Script code to clipboard!"; }
      catch (e2) { cfgStat.className = "tm-status err"; cfgStat.textContent = "Could not access clipboard — open teacher_email_script.gs instead."; }
      ta.remove();
    }
  });

  const start = (location.hash || "").slice(1);
  choose(ready.has(start) ? start : [...ready].find(c => c.startsWith("6.NS")) || [...ready][0]);

  const treeBtn = $("open-tree-btn");
  const locateTreeBtn = $("locate-tree-btn");
  const treeModal = $("tree-modal");
  const treeFrame = $("tree-frame");
  const treeOpenTab = $("tree-open-tab");
  function buildTreeUrl(forModal) {
    const sp = new URLSearchParams(location.search || "");
    if (state.code) sp.set("skill", state.code);
    if (forModal) sp.set("inmodal", "1");
    else sp.delete("inmodal");
    const q = sp.toString() ? ("?" + sp.toString()) : "";
    const base = /^https?:$/i.test(location.protocol)
      ? "skill-trees.html"
      : "https://donaldmwallace.github.io/virginia-math-sol-works/skill-trees.html";
    return \`\${base}\${q}#level-6\`;
  }
  function openCurrentSkillOnTree() {
    try {
      if (window.parent && window.parent !== window && window.parent.__VA_TREE_HOST) {
        window.parent.postMessage({ type: "va-locate-skill", code: state.code }, "*");
        return;
      }
      if (window.parent && window.parent !== window && window.parent.__VA_HUB) {
        window.parent.postMessage({ type: "va-open-tree", level: 6, skill: state.code }, "*");
        return;
      }
    } catch (e) {}
    const tabUrl = buildTreeUrl(false);
    const modalUrl = buildTreeUrl(true);
    if (treeOpenTab) treeOpenTab.href = tabUrl;
    if (treeFrame) treeFrame.src = modalUrl;
    if (treeModal) {
      if (typeof treeModal.showModal === "function") treeModal.showModal();
      else treeModal.setAttribute("open", "");
    }
  }
  if (treeBtn) treeBtn.addEventListener("click", openCurrentSkillOnTree);
  if (locateTreeBtn) locateTreeBtn.addEventListener("click", openCurrentSkillOnTree);
  if ($("tree-close") && treeModal) {
    $("tree-close").addEventListener("click", () => { if (treeModal.close) treeModal.close(); else treeModal.removeAttribute("open"); });
    treeModal.addEventListener("click", e => { if (e.target === treeModal) { if (treeModal.close) treeModal.close(); else treeModal.removeAttribute("open"); } });
  }
  const CLASSIC_KEY = "va_math_classic_view";
  function applyClassicView(on, persist) {
    const isOn = !!on;
    document.body.classList.toggle("classic-view", isOn);
    if (isOn && window.VAGameMode && typeof window.VAGameMode.close === "function") {
      try { window.VAGameMode.close(); } catch (e) {}
    }
    const ct = $("classic-toggle");
    if (ct) {
      ct.textContent = isOn ? "🎮 Full View" : "📄 Classic View";
      ct.title = isOn
        ? "Return to Full View (show Math Games and Skills Tree buttons)"
        : "Switch to the original worksheet view (before games)";
      ct.setAttribute("aria-pressed", String(isOn));
      ct.classList.toggle("classic-on", isOn);
    }
    if (persist) {
      try { localStorage.setItem(CLASSIC_KEY, isOn ? "1" : "0"); } catch (e) {}
    }
  }
  (function initClassicView() {
    let isOn = false;
    let isEmbedded = false;
    try {
      isEmbedded = !!(window.parent && window.parent !== window && (window.parent.__VA_HUB || window.parent.__VA_TREE_HOST));
    } catch (e) {}
    try {
      const sp = new URLSearchParams(location.search);
      if (sp.get("classic") === "1") { isOn = true; localStorage.setItem(CLASSIC_KEY, "1"); }
      else if (sp.get("classic") === "0") { isOn = false; localStorage.setItem(CLASSIC_KEY, "0"); }
      else isOn = localStorage.getItem(CLASSIC_KEY) === "1";
    } catch (e) {}
    const ct = $("classic-toggle");
    if (ct) {
      if (isEmbedded) ct.style.display = "none";
      ct.addEventListener("click", () => applyClassicView(!document.body.classList.contains("classic-view"), true));
    }
    applyClassicView(isOn, false);
  })();
  window.addEventListener("message", e => {
    if (e.data && e.data.type === "va-set-classic") {
      applyClassicView(!!e.data.classic, false);
      return;
    }
    if (e.data && e.data.type === "va-select-sol" && e.data.code) {
      const c = String(e.data.code);
      if (ready.has(c)) {
        choose(c);
        if (treeModal) { if (treeModal.close) treeModal.close(); else treeModal.removeAttribute("open"); }
      } else if (/^[1-6]\\./.test(c)) {
        location.href = \`Grade_\${c.charAt(0)}_Worksheet_Generator.html\${location.search || ""}#\${c}\`;
      }
    }
  });
  window.addEventListener("hashchange", () => {
    const h = (location.hash || "").slice(1);
    if (ready.has(h) && h !== state.code) {
      initializedCode = false;
      choose(h);
    }
  });

  window.__VA_GAME_BRIDGE = {
    grade: 6,
    getEngine: () => G6,
    getState: () => ({ code: state.code, level: state.level, v: state.v }),
    getTeacherEmail,
    getSubmitUrl,
    isTeacherSoftCoded,
    saveManualTeacherEmail: em => { try { localStorage.setItem(TEACHER_STORE_KEY, em); localStorage.removeItem(LEGACY_TEACHER_STORE_KEY); } catch (e) {} },
    getStudentName: () => {
      try {
        const p = activeStudentPaper();
        const meta = p ? FI.getStudentMeta(p) : null;
        return (meta && meta.name) || tName.value || "";
      } catch (e) { return ""; }
    }
  };
})();
</script>
<script>
${gameModeJs}
</script>
</body></html>`;

const outWorkspace = path.join(repoRoot, "Grade_6_Worksheet_Generator.html");
fs.writeFileSync(outWorkspace, html, "utf8");
console.log("Wrote", outWorkspace, `(${(html.length / 1024).toFixed(1)} KB)`);

// ---- Automated verification in Node VM
const sandbox = { console };
vm.createContext(sandbox);
vm.runInContext(engineBundle + "\n" + indexDataJs + "\nthis.SOL_INDEX = SOL_INDEX;", sandbox);
const G6 = sandbox.G6;
const SOL_INDEX = sandbox.SOL_INDEX;

const regCodes = Object.keys(G6.CODES);
const idxCodes = SOL_INDEX.codes.map(c => c.code);
console.log(`Registered: ${regCodes.length}, Indexed: ${idxCodes.length}`);
const missing = idxCodes.filter(c => !G6.CODES[c]);
const extra = regCodes.filter(c => !idxCodes.includes(c));
if (missing.length || extra.length) {
  console.error("MISMATCH!", { missing, extra });
  process.exit(1);
}

let totalSheets = 0;
let errors = [];
for (const code of idxCodes) {
  for (const ver of ["A", "B", "C", "Z", "AA", "AZ", "ZZ"]) {
    try {
      const res = G6.makeVersion(code, ver);
      for (const lvl of [1, 2, 3]) {
        if (!res.sheets[lvl] || res.sheets[lvl].length !== 2) {
          errors.push(`${code} ${ver} L${lvl}: missing student/key pair`);
        }
        if (!res.plain[lvl] || res.plain[lvl].length === 0) {
          errors.push(`${code} ${ver} L${lvl}: empty plain-text table`);
        }
        for (const htmlPage of res.sheets[lvl]) {
          if (htmlPage.includes("NaN") || htmlPage.includes("undefined")) {
            errors.push(`${code} ${ver} L${lvl}: contains NaN or undefined!`);
          }
        }
        totalSheets++;
      }
    } catch (e) {
      errors.push(`${code} ${ver}: ${e.message}`);
    }
  }
}
if (errors.length) {
  console.error("ERRORS FOUND:", errors.slice(0, 25));
  process.exit(1);
}
console.log(`PASS! Verified all ${idxCodes.length} codes × 7 versions (A,B,C,Z,AA,AZ,ZZ) × 3 levels = ${totalSheets} sheet pairs (${totalSheets * 2} pages), zero errors, zero NaN/undefined!`);
