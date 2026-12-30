// Builds standalone games.html (Math Forest Games — Virginia 2023 Math SOL, Grades 1–6)
// Embeds all 456 official VA 2023 SOL standards × 3 levels (exact-arithmetic problem bank),
// all 3 standard-locked game modes (Grow-Your-Tree Quest, 60s Sprint, 3-Heart Boss Battle),
// all 5 tactile visual strand mini-games, floating Numeric/ABC keypad, Skill Tree sync, and Teacher Email.
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const repoRoot = __dirname;
const keypadJs = fs.readFileSync(path.join(repoRoot, "va_shared", "keypad.js"), "utf8");

// Extract all 456 Virginia 2023 SOL standards × 3 levels directly from the built Grade 1–6 engines
const bank = {};
let totalCodes = 0;
let totalProblems = 0;

for (const g of [1, 2, 3, 4, 5, 6]) {
  const htmlPath = path.join(repoRoot, `Grade_${g}_Worksheet_Generator.html`);
  if (!fs.existsSync(htmlPath)) {
    throw new Error(`Missing ${htmlPath} — run grade builders first (node build_all.js).`);
  }
  const src = fs.readFileSync(htmlPath, "utf8");
  const scripts = [...src.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
  const sb = { window: {}, globalThis: {}, console };
  sb.window = sb;
  sb.globalThis = sb;
  vm.runInNewContext(scripts[1] + "\n" + scripts[2] + "\nthis.SOL_INDEX = SOL_INDEX;", sb);
  const eng = sb["G" + g];
  const idx = sb.SOL_INDEX.codes;

  bank[g] = idx.map(c => {
    totalCodes++;
    const def = eng.CODES[c.code];
    const lvls = [1, 2, 3].map(lv => {
      const seen = new Set();
      const items = [];
      for (const v of [0, 1, 2, 3]) {
        let res;
        try { res = eng.makeVersion(c.code, v); } catch (e) { break; }
        for (const it of (res.plain[lv] || [])) {
          const q = String(it.q || "").trim();
          const a = String(it.a || "").trim();
          if (!q || !a) continue;
          const k = q + "|" + a;
          if (seen.has(k)) continue;
          seen.add(k);
          items.push(it.note ? [q, a, String(it.note).trim()] : [q, a]);
          totalProblems++;
          if (items.length >= 10) break;
        }
        if (items.length >= 10) break;
      }
      return items;
    });
    return { c: c.code, s: c.strand, t: def.title, d: c.desc, l: def.levels, q: lvls };
  });
}

if (totalCodes !== 456) {
  throw new Error(`Expected 456 SOL codes across Grades 1–6, got ${totalCodes}`);
}

const bankJson = JSON.stringify(bank).replace(/<\/script>/gi, "<\\/script>");
const safeKeypadJs = keypadJs.replace(/<\/script>/gi, "<\\/script>");

const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Math Forest Games — All 456 Virginia 2023 Math SOL Standards (Levels 1–6)</title>
<meta name="description" content="Play Grow-Your-Tree Quests, 60-Second Sprints, 3-Heart Boss Battles, and 5 visual Strand Mini-Games across all 456 Virginia 2023 Math SOL standards (Levels 1–6).">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Gabarito:wght@600;700&family=Figtree:wght@400;600;700&display=swap">
<style>
:root {
  --bg: #faf8f2; --panel: #ffffff; --ink: #14261a; --soft: #4b5f51; --line: #d5dfd3;
  --deep: #0f3d2a; --deep2: #19563c; --bud: #ff7a4d; --grow: #e3ec86; --full: #2f9e44; --leaf: #6fd04a; --wood: #a47548;
  --blue: #1a56db; --green: #15803d; --sel: #e6ece9; --chip: #f4f6f5; --muted: #4b5f51;
  --ui: Figtree, system-ui, -apple-system, sans-serif;
  --shadow: 0 2px 6px rgba(15,61,42,.06), 0 10px 26px rgba(15,61,42,.07);
}
* { box-sizing: border-box; min-width: 0; }
body { margin: 0; background: var(--bg); color: var(--ink); font: 16px/1.5 var(--ui); }
h1, h2, h3 { font-family: Gabarito, Figtree, system-ui, sans-serif; line-height: 1.12; margin: 0; }
button, input, select { font: inherit; color: inherit; }
button { cursor: pointer; }
button:focus-visible, a:focus-visible, select:focus-visible, input:focus-visible { outline: 3px solid var(--bud); outline-offset: 2px; }
.w { max-width: 1120px; margin: auto; padding-inline: 18px; }

/* Header */
header { background: linear-gradient(180deg, #0b2e20 0%, #0f3d2a 100%); color: #fff; padding: 20px 0 18px; }
.hd-top { display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 12px 18px; }
header h1 { font-size: clamp(26px, 4.5vw, 38px); letter-spacing: -0.01em; }
header p { margin: 5px 0 0; color: #cce4d2; max-width: 62ch; font-size: 14.5px; }
.profile-strip {
  display: flex; flex-wrap: wrap; gap: 8px; align-items: center;
  background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.18);
  padding: 7px 12px; border-radius: 12px; font-size: 13.5px; font-weight: 600;
}
.profile-strip .rank { color: var(--grow); font-weight: 700; }
.iconbtn {
  border: 1px solid rgba(255,255,255,0.28); background: rgba(255,255,255,0.08); color: #fff;
  border-radius: 8px; padding: 5px 10px; font-size: 13px; font-weight: 600;
}
.iconbtn:hover { background: rgba(255,255,255,0.18); }

/* Grade bar */
.grade-bar { display: flex; flex-wrap: wrap; gap: 7px; margin-top: 14px; align-items: center; }
.grade-bar .lbl { font-size: 11.5px; text-transform: uppercase; letter-spacing: 0.08em; color: #b7d7c0; font-weight: 700; margin-right: 4px; }
.gbtn {
  border: 1.5px solid rgba(255,255,255,0.25); background: rgba(255,255,255,0.08); color: #fff;
  border-radius: 999px; padding: 6px 13px; font-size: 13.5px; font-weight: 700; transition: all 0.12s;
}
.gbtn:hover { background: rgba(255,255,255,0.18); }
.gbtn[aria-pressed="true"] { background: var(--grow); color: #0f3d2a; border-color: var(--grow); }
.gbtn .cnt { font-size: 11px; opacity: 0.78; margin-left: 3px; }

/* Standard Selector Panel */
.sol-bar {
  background: var(--panel); border: 1.5px solid var(--line); border-radius: 16px;
  padding: 15px 18px; box-shadow: var(--shadow); display: flex; flex-direction: column; gap: 11px;
}
.sol-row { display: flex; flex-wrap: wrap; gap: 8px 10px; align-items: center; }
.sol-row .lbl { font-size: 11.5px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.07em; color: var(--soft); }
.strand-pills { display: flex; flex-wrap: wrap; gap: 5px; }
.spill {
  border: 1px solid var(--line); background: #f4f7f3; color: var(--ink);
  border-radius: 8px; padding: 5px 10px; font-size: 12.5px; font-weight: 700;
}
.spill:hover { border-color: var(--deep); }
.spill[aria-pressed="true"] { background: var(--deep); color: #fff; border-color: var(--deep); }
.sol-search {
  padding: 7px 11px; border: 1.5px solid var(--line); border-radius: 9px; background: #faf8f2;
  font-size: 13.5px; min-width: 190px; flex: 1 1 200px;
}
.sol-select {
  padding: 8px 11px; border: 1.5px solid #9eb5a3; border-radius: 9px; background: #fff;
  font-size: 14px; font-weight: 700; flex: 2 1 320px; max-width: 100%;
}
.lvl-seg { display: inline-flex; border: 1.5px solid var(--line); border-radius: 9px; overflow: hidden; background: #f4f7f3; }
.lvl-seg button { border: 0; background: none; padding: 6px 12px; font-size: 13px; font-weight: 700; }
.lvl-seg button + button { border-left: 1px solid var(--line); }
.lvl-seg button[aria-pressed="true"] { background: var(--deep); color: #fff; }
.sol-active-info {
  display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px 12px;
  background: #f2f7f2; border-radius: 10px; padding: 9px 12px; font-size: 13.5px;
}
.sol-active-info b { color: var(--deep); }
.leaf-pill { font-size: 12px; font-weight: 700; padding: 3px 9px; border-radius: 999px; background: #fff; border: 1px solid var(--line); }

/* Main layout */
main { padding: 18px 0 42px; display: flex; flex-direction: column; gap: 18px; }
.sec-lbl { font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: var(--soft); margin: 2px 0 -8px; }
.picker-sol { display: grid; grid-template-columns: repeat(auto-fit, minmax(230px, 1fr)); gap: 11px; }
.picker-strand { display: grid; grid-template-columns: repeat(auto-fit, minmax(185px, 1fr)); gap: 10px; }
.gcard {
  text-align: left; border: 2px solid var(--line); background: var(--panel); border-radius: 14px;
  padding: 13px 14px; display: flex; flex-direction: column; gap: 4px; box-shadow: var(--shadow);
  transition: transform 0.12s, border-color 0.12s;
}
.gcard:hover { transform: translateY(-2px); border-color: var(--deep); }
.gcard[aria-pressed="true"] { border-color: var(--deep); background: #eaf4ec; }
.gcard.featured { border-color: #a9c7b1; }
.gcard .strand { font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.07em; color: var(--wood); }
.gcard b { font-size: 15.5px; display: flex; align-items: center; gap: 6px; }
.gcard p { margin: 0; font-size: 12.5px; color: var(--soft); line-height: 1.34; }

/* Stage */
.stage {
  background: var(--panel); border: 1.5px solid var(--line); border-radius: 18px;
  box-shadow: var(--shadow); overflow: hidden;
}
.stage-hd {
  background: #f2f6f1; border-bottom: 1.5px solid var(--line); padding: 13px 18px;
  display: flex; flex-wrap: wrap; align-items: center; gap: 8px 12px;
}
.stage-hd h2 { font-size: 20px; margin-right: auto; }
.hud-pill {
  background: #fff; border: 1px solid var(--line); border-radius: 999px;
  padding: 4px 11px; font-size: 13px; font-weight: 700; font-variant-numeric: tabular-nums;
}
.hud-pill.streak { background: #fff3cd; border-color: #f3d27a; color: #7c4a00; }
.stage-bd { padding: 18px 20px 22px; display: flex; flex-direction: column; gap: 14px; }
.btn {
  border: 1.5px solid var(--line); background: #fff; color: var(--ink);
  border-radius: 10px; padding: 8px 14px; font-size: 13.5px; font-weight: 700;
  display: inline-flex; align-items: center; justify-content: center; gap: 6px; text-decoration: none;
}
.btn:hover:not(:disabled) { border-color: var(--deep); }
.btn.pri { background: var(--deep); border-color: var(--deep); color: #fff; }
.btn.pri:hover:not(:disabled) { background: var(--deep2); }
.btn.send { background: #15803d; border-color: #15803d; color: #fff; }
.btn.sm { padding: 5px 10px; font-size: 12.5px; }
.btn:disabled { opacity: 0.55; cursor: default; }

/* SOL Quest / Sprint / Boss widgets */
.prog { height: 8px; background: #e3e9e2; border-radius: 999px; overflow: hidden; width: 100%; }
.prog > div { height: 100%; background: linear-gradient(90deg, #ff7a4d, #e3ec86, #2f9e44); transition: width 0.25s ease; }
.boss-box { display: flex; align-items: center; gap: 12px; background: #faf8f2; border: 1.5px solid var(--line); border-radius: 12px; padding: 10px 14px; }
.boss-ico { font-size: 32px; line-height: 1; }
.boss-bar { height: 10px; background: #f3d7d2; border-radius: 999px; overflow: hidden; margin-top: 5px; }
.boss-bar > div { height: 100%; background: #c53030; transition: width 0.25s ease; }
.qtext { font-size: 20px; line-height: 1.38; font-weight: 700; color: var(--ink); }
.type-row { display: flex; gap: 8px; flex-wrap: wrap; align-items: center; }
.ans-in {
  flex: 1; min-width: 180px; padding: 11px 14px; font-size: 17px; font-weight: 700;
  border: 2px solid #9eb5a3; border-radius: 11px; background: #fff; color: var(--ink);
}
.sum-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(110px, 1fr)); gap: 10px; }
.sum-tile { background: #f4f7f3; border-radius: 10px; padding: 10px; text-align: center; }
.sum-tile small { display: block; font-size: 11px; text-transform: uppercase; letter-spacing: 0.05em; color: var(--soft); font-weight: 700; }
.sum-tile strong { font-size: 20px; color: var(--deep); }
.leaf-note { display: flex; align-items: center; gap: 10px; background: var(--deep); color: #fff; padding: 11px 14px; border-radius: 12px; font-size: 14px; }

/* Feedback */
.fb { border-radius: 11px; padding: 11px 14px; font-size: 14px; font-weight: 600; display: none; }
.fb.show { display: block; }
.fb.ok { background: #d3f9d8; color: #0f3d2a; border: 1px solid #8ce99a; }
.fb.bad { background: #ffe3e3; color: #7f1d1d; border: 1px solid #ffa8a8; }

/* Strand Mini-Game Styles */
.mem-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 10px; }
@media (max-width: 620px) { .mem-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
.mcard {
  min-height: 90px; border: 2px solid #c9d8c7; border-radius: 13px;
  background: linear-gradient(135deg, #0f3d2a, #1d6445); color: #fff;
  font-size: 15px; font-weight: 700; padding: 10px; display: grid; place-items: center; text-align: center;
  transition: transform 0.14s, background 0.16s;
}
.mcard:hover:not(:disabled) { transform: translateY(-2px); }
.mcard.open { background: #faf8f2; color: var(--ink); border-color: var(--deep); }
.mcard.matched { background: #d3f9d8; color: #0f3d2a; border-color: #2f9e44; opacity: 0.92; }
.target-banner {
  background: var(--deep); color: #fff; border-radius: 14px; padding: 14px 18px;
  display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px;
}
.target-num { font-family: Gabarito, sans-serif; font-size: 34px; color: var(--grow); line-height: 1; }
.stones { display: grid; grid-template-columns: repeat(auto-fit, minmax(94px, 1fr)); gap: 10px; }
.stone {
  min-height: 66px; border: 2px solid #c9d8c7; background: #faf8f2; border-radius: 14px;
  font-size: 20px; font-weight: 700; color: var(--ink); transition: all 0.12s;
}
.stone:hover { border-color: var(--deep); transform: translateY(-2px); }
.stone.picked { background: var(--deep); color: var(--grow); border-color: var(--deep); transform: scale(1.03); }
.geo-wrap { display: grid; grid-template-columns: minmax(250px, 380px) minmax(0, 1fr); gap: 20px; align-items: center; }
@media (max-width: 760px) { .geo-wrap { grid-template-columns: 1fr; } }
.svg-box { background: #faf8f2; border: 1.5px solid var(--line); border-radius: 14px; padding: 12px; display: flex; justify-content: center; }
.svg-box svg { width: 100%; max-width: 340px; height: auto; display: block; }
.choices { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
@media (max-width: 520px) { .choices { grid-template-columns: 1fr; } }
.chbtn {
  border: 2px solid #cfd9ce; background: #faf8f2; border-radius: 12px; padding: 13px 14px;
  font-size: 15.5px; font-weight: 700; text-align: left; transition: all 0.1s;
}
.chbtn:hover:not(:disabled) { border-color: var(--deep); background: #eef5ef; }
.chbtn.ok { background: #d3f9d8; border-color: #2f9e44; color: #0f3d2a; }
.chbtn.bad { background: #ffe3e3; border-color: #c92a2a; color: #7f1d1d; }
.spinner-g { transition: transform 1.2s cubic-bezier(.15,.85,.25,1); transform-origin: 150px 150px; }
.beam-g { transition: transform 0.45s cubic-bezier(.22,1.25,.36,1); transform-origin: 200px 92px; }

/* Bottom panels */
.bottom-grid { display: grid; grid-template-columns: 1.3fr 1fr; gap: 16px; }
@media (max-width: 820px) { .bottom-grid { grid-template-columns: 1fr; } }
.panel { background: var(--panel); border: 1.5px solid var(--line); border-radius: 16px; padding: 16px 18px; box-shadow: var(--shadow); display: flex; flex-direction: column; gap: 10px; }
.badges { display: flex; flex-wrap: wrap; gap: 7px; }
.bchip { background: #eef6f0; border: 1px solid #c3dcc8; color: var(--deep); border-radius: 999px; padding: 4px 11px; font-size: 12.5px; font-weight: 700; }
.bchip.dim { background: #f3f4f3; border-color: #dde2de; color: #7c8980; }
.email-row { display: flex; flex-wrap: wrap; gap: 8px; }
.email-row input { flex: 1; min-width: 165px; padding: 7px 10px; border: 1.5px solid var(--line); border-radius: 8px; background: #fff; font-size: 14px; }
.confetti-cv { position: fixed; inset: 0; pointer-events: none; z-index: 9999; }
@media (prefers-reduced-motion: reduce) { *, *::before, *::after { transition: none !important; animation: none !important; } }
</style>
</head>
<body>
<header>
  <div class="w">
    <div class="hd-top">
      <div>
        <h1>Math Forest Games</h1>
        <p>Switch between all <b>456 Virginia 2023 Math SOL standards</b> (Levels 1–6) to play Quests, 60-Second Sprints, 3-Heart Boss Battles, or 5 visual Strand Mini-Games.</p>
      </div>
      <div class="profile-strip">
        <span class="rank" id="p-rank">🌰 Seedling</span>
        <span id="p-xp">0 XP</span>
        <span id="p-streak">🔥 Best: 0</span>
        <button type="button" class="iconbtn" id="btn-mute">🔊 Sound</button>
      </div>
    </div>
    <div class="grade-bar" role="group" aria-label="Choose Level">
      <span class="lbl">Level</span>
      <button type="button" class="gbtn" data-g="1" aria-pressed="false">Level 1 <span class="cnt">65</span></button>
      <button type="button" class="gbtn" data-g="2" aria-pressed="false">Level 2 <span class="cnt">71</span></button>
      <button type="button" class="gbtn" data-g="3" aria-pressed="false">Level 3 <span class="cnt">66</span></button>
      <button type="button" class="gbtn" data-g="4" aria-pressed="false">Level 4 <span class="cnt">97</span></button>
      <button type="button" class="gbtn" data-g="5" aria-pressed="true">Level 5 <span class="cnt">72</span></button>
      <button type="button" class="gbtn" data-g="6" aria-pressed="false">Level 6 <span class="cnt">85</span></button>
    </div>
  </div>
</header>

<main class="w">
  <!-- Prominent Virginia 2023 SOL Standard Picker -->
  <section class="sol-bar" aria-label="Pick Virginia 2023 SOL Standard">
    <div class="sol-row">
      <span class="lbl">Strand</span>
      <div class="strand-pills" id="strand-pills" role="group" aria-label="Filter by Strand">
        <button type="button" class="spill" data-s="ALL" aria-pressed="true">All</button>
        <button type="button" class="spill" data-s="NS" aria-pressed="false">NS · Number Sense</button>
        <button type="button" class="spill" data-s="CE" aria-pressed="false">CE · Computation</button>
        <button type="button" class="spill" data-s="MG" aria-pressed="false">MG · Geometry</button>
        <button type="button" class="spill" data-s="PS" aria-pressed="false">PS · Data &amp; Prob</button>
        <button type="button" class="spill" data-s="PFA" aria-pressed="false">PFA · Patterns/Alg</button>
      </div>
      <div class="lvl-seg" id="lvl-seg" role="group" aria-label="Difficulty Step" style="margin-left:auto">
        <button type="button" data-lv="1" aria-pressed="true">Step 1</button>
        <button type="button" data-lv="2" aria-pressed="false">Step 2</button>
        <button type="button" data-lv="3" aria-pressed="false">Step 3</button>
      </div>
    </div>
    <div class="sol-row">
      <input type="search" id="sol-search" class="sol-search" placeholder="Search SOL code or topic (e.g., fractions, 6.PFA.3, time)…" aria-label="Search SOL standards">
      <select id="sol-select" class="sol-select" aria-label="Choose Virginia 2023 Math SOL standard"></select>
      <button type="button" class="btn sm" id="btn-rand-sol" title="Pick a random SOL standard">🎲 Random SOL</button>
    </div>
    <div class="sol-active-info">
      <div><b id="sol-cur-code">5.NS.1.a</b> — <span id="sol-cur-title"></span> · <span id="sol-cur-lvl" style="color:var(--soft)"></span></div>
      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
        <span class="leaf-pill" id="sol-leaf-status">🔴 Bud</span>
        <a class="btn sm" id="open-sheet-link" href="Grade_5_Worksheet_Generator.html#5.NS.1.a" target="_blank" rel="noopener">📄 Open Worksheet ↗</a>
        <a class="btn sm" id="open-tree-link" href="skill-trees.html#level-5" target="_blank" rel="noopener">🌳 Tree ↗</a>
      </div>
    </div>
  </section>

  <!-- 3 Standard-Specific SOL Game Modes -->
  <div class="sec-lbl">Standard-Locked Modes — Playing Your Selected SOL Standard Above</div>
  <section class="picker-sol" role="group" aria-label="Standard-Specific Game Modes">
    <button type="button" class="gcard featured" data-game="quest" aria-pressed="true">
      <span class="strand">Skill Tree Mastery</span>
      <b>🌱 Grow-Your-Tree Quest</b>
      <p>6 live questions for the selected SOL with 3 hearts. Score 80%+ to bloom this leaf!</p>
    </button>
    <button type="button" class="gcard featured" data-game="sprint" aria-pressed="false">
      <span class="strand">Timed Arcade</span>
      <b>⚡ 60-Second Sprint</b>
      <p>Race the clock on your selected SOL with ×2, ×3, and ×4 combo streak multipliers.</p>
    </button>
    <button type="button" class="gcard featured" data-game="boss" aria-pressed="false">
      <span class="strand">Boss Challenge</span>
      <b>🦊 3-Heart Boss Battle</b>
      <p>Defeat the strand's Math Forest Guardian across 8 questions with streak-boosted hits!</p>
    </button>
  </section>

  <!-- 5 Visual Strand Mini-Games -->
  <div class="sec-lbl">5 Visual Strand Mini-Games — Adapted for Level <span id="strand-grade-lbl">5</span></div>
  <section class="picker-strand" role="group" aria-label="Visual Strand Mini-Games">
    <button type="button" class="gcard" data-game="memory" aria-pressed="false">
      <span class="strand">NS · Number Sense</span>
      <b>🍂 Leaf Memory Match</b>
      <p>Flip 12 leaf pairs of equivalent numbers, coins, fractions, decimals, and percents.</p>
    </button>
    <button type="button" class="gcard" data-game="target" aria-pressed="false">
      <span class="strand">CE · Computation</span>
      <b>🪨 Stone Target Builder</b>
      <p>Combine glowing stones to hit exact sum, product, decimal, or integer targets.</p>
    </button>
    <button type="button" class="gcard" data-game="coord" aria-pressed="false">
      <span class="strand">MG · Geometry &amp; Grids</span>
      <b>🧭 Treasure Grid &amp; Shapes</b>
      <p>Plot coordinates to dig up golden acorns (L4–L6) or solve shapes &amp; clocks (L1–L3).</p>
    </button>
    <button type="button" class="gcard" data-game="data" aria-pressed="false">
      <span class="strand">PS · Data &amp; Chance</span>
      <b>🎡 Data &amp; Spinner Lab</b>
      <p>Spin live probability wheels and inspect bar charts to master data &amp; statistics.</p>
    </button>
    <button type="button" class="gcard" data-game="balance" aria-pressed="false">
      <span class="strand">PFA · Patterns &amp; Algebra</span>
      <b>⚖️ Balance Scale &amp; Patterns</b>
      <p>Drop the exact stone weight onto the animated scale to balance equations and rules.</p>
    </button>
  </section>

  <!-- Live Game Stage -->
  <section class="stage" aria-live="polite">
    <div class="stage-hd">
      <h2 id="stage-title">🌱 Grow-Your-Tree Quest</h2>
      <span class="hud-pill" id="hud-extra" style="display:none"></span>
      <span class="hud-pill" id="hud-score">Score: 0</span>
      <span class="hud-pill streak" id="hud-streak">🔥 Streak: 0</span>
      <button type="button" class="btn sm" id="btn-new-round">↻ New Round</button>
    </div>
    <div class="stage-bd" id="stage-body"></div>
  </section>

  <!-- Teacher Email Report + Forest Badges -->
  <section class="bottom-grid">
    <div class="panel">
      <h3>✉ Send Game Result to Teacher (AI Skill Tree Report)</h3>
      <p style="margin:0;font-size:13.5px;color:var(--soft)">Sends your score, selected SOL standard, and machine-readable <code>SOL_RESULT_JSON</code> block to your teacher inbox (auto-coded if you opened a teacher link, or enter an address below).</p>
      <div class="email-row">
        <input type="text" id="g-stu" placeholder="Student Name">
        <input type="email" id="g-tea" placeholder="Teacher email (e.g. teacher@school.edu)">
      </div>
      <div class="email-row">
        <button type="button" class="btn send" id="g-send-gmail">✉ Open in Gmail</button>
        <button type="button" class="btn" id="g-send-outlook">Outlook Web</button>
        <button type="button" class="btn" id="g-send-mailto">Mail App</button>
      </div>
      <div id="g-mail-msg" style="font-size:12.5px;color:var(--soft)"></div>
    </div>

    <div class="panel">
      <h3>🏅 Forest Badges &amp; Progress</h3>
      <p style="margin:0;font-size:13.5px;color:var(--soft)">Shared across all 8 game modes, all 456 SOL standards, and your Skill Trees in this browser.</p>
      <div class="badges" id="badge-list"></div>
      <div style="font-size:13px;color:var(--soft);margin-top:auto" id="stats-line"></div>
    </div>
  </section>
</main>

<script>
window.__VA_SOL_BANK = ${bankJson};
</script>
<script>
${safeKeypadJs}
</script>
<script>
(function () {
  "use strict";
  const BANK = window.__VA_SOL_BANK;
  const TREE_KEY = "skill-trees-v1";
  const PROFILE_KEY = "va_math_game_profile_v1";
  const MUTE_KEY = "va_math_game_muted";
  const TEACHER_KEY = "va_math_teacher_email_override";
  const LOCKED_KEY = "va_math_teacher_locked";
  const SUBMIT_KEY = "va_math_teacher_submit_url_override";

  const MULTI_STEMS = {
    "1.MG.1a": 3, "1.PS.1g": 2,
    "2.NS.3e": 3, "2.MG.1a": 3, "2.MG.1b": 3, "2.PS.1e": 2,
    "3.NS.3a": 3, "3.MG.1b": 3, "3.MG.2a": 2, "3.MG.2b": 3, "3.MG.3c": 3, "3.PS.1e": 5,
    "4.CE.2g": 3, "4.MG.1a": 3, "4.MG.1b": 3, "4.MG.1d": 3, "4.MG.2a": 3, "4.MG.5d": 4, "4.PS.1d": 5,
    "5.CE.3b": 3, "5.MG.1a": 3, "5.MG.1b": 3, "5.MG.1c": 3, "5.PS.1e": 5,
    "6.MG.1b": 3
  };
  const BOSSES = {
    NS:  { name: "Acorn Owl",    title: "Keeper of Numbers",   emoji: "🦉" },
    CE:  { name: "Timber Fox",   title: "Master of Operations", emoji: "🦊" },
    MG:  { name: "Compass Bear", title: "Warden of Shapes",     emoji: "🐻" },
    PS:  { name: "Spinner Stag", title: "Oracle of Data",       emoji: "🦌" },
    PFA: { name: "Balance Lynx", title: "Guardian of Patterns", emoji: "🐱" }
  };

  function b64uDecode(tok) {
    const pad = tok.length % 4 ? "=".repeat(4 - (tok.length % 4)) : "";
    return atob(tok.replace(/-/g, "+").replace(/_/g, "/") + pad);
  }
  (function syncIncomingTeacher() {
    try {
      const sp = new URLSearchParams(location.search);
      const rt = (sp.get("t") || "").trim(), ru = (sp.get("u") || "").trim();
      const em = rt ? (rt.includes("@") ? rt : b64uDecode(rt).trim()) : "";
      const su = ru ? (/^https?:\\/\\//i.test(ru) ? ru : b64uDecode(ru).trim()) : "";
      if (em && em.includes("@")) { localStorage.setItem(TEACHER_KEY, em); localStorage.setItem(LOCKED_KEY, "1"); if (!su) localStorage.removeItem(SUBMIT_KEY); }
      if (su && /^https?:\\/\\//i.test(su)) { localStorage.setItem(SUBMIT_KEY, su); localStorage.setItem(LOCKED_KEY, "1"); }
    } catch (e) {}
  })();
  function teacherQueryStr() {
    try {
      const sp = new URLSearchParams(location.search);
      const out = new URLSearchParams();
      if (sp.get("t")) out.set("t", sp.get("t"));
      if (sp.get("u")) out.set("u", sp.get("u"));
      const s = out.toString();
      return s ? "?" + s : "";
    } catch (e) { return ""; }
  }

  // ---- Audio + Confetti
  let audioCtx = null, muted = false;
  try { muted = localStorage.getItem(MUTE_KEY) === "1"; } catch (e) {}
  function beep(freq, dur, type = "triangle", gain = 0.12, delay = 0) {
    if (muted) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === "suspended") audioCtx.resume().catch(() => {});
      const t0 = audioCtx.currentTime + delay, osc = audioCtx.createOscillator(), g = audioCtx.createGain();
      osc.type = type; osc.frequency.setValueAtTime(freq, t0);
      g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(gain, t0 + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      osc.connect(g); g.connect(audioCtx.destination); osc.start(t0); osc.stop(t0 + dur + 0.02);
    } catch (e) {}
  }
  const sfxOk = st => { const f = 523.25 * Math.pow(1.06, Math.min(st, 8)); beep(f, 0.13); beep(f * 1.25, 0.17, "triangle", 0.1, 0.06); };
  const sfxBad = () => { beep(210, 0.14, "sawtooth", 0.07); beep(175, 0.18, "sawtooth", 0.05, 0.08); };
  const sfxWin = () => [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => beep(f, 0.22, "triangle", 0.12, i * 0.08));

  function confetti() {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const c = document.createElement("canvas");
    c.className = "confetti-cv"; c.width = innerWidth; c.height = innerHeight;
    document.body.appendChild(c);
    const ctx = c.getContext("2d"), cols = ["#6fd04a", "#e3ec86", "#ff7a4d", "#0f3d2a", "#ffd43b", "#38bdf8"];
    const pts = Array.from({ length: 64 }, () => ({
      x: c.width * (0.2 + Math.random() * 0.6), y: c.height * 0.32,
      vx: (Math.random() - 0.5) * 11, vy: -5 - Math.random() * 8,
      sz: 6 + Math.random() * 6, r: Math.random() * 6, vr: (Math.random() - 0.5) * 0.24,
      col: cols[Math.floor(Math.random() * cols.length)]
    }));
    let f = 0;
    (function loop() {
      f++; ctx.clearRect(0, 0, c.width, c.height);
      for (const p of pts) {
        p.x += p.vx; p.y += p.vy; p.vy += 0.3; p.r += p.vr;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r);
        ctx.fillStyle = p.col; ctx.fillRect(-p.sz / 2, -p.sz / 3, p.sz, p.sz * 0.66); ctx.restore();
      }
      if (f < 88) requestAnimationFrame(loop); else c.remove();
    })();
  }

  // ---- Skill Tree & Profile Helpers
  const ALL_BADGES = ["First Sprout", "Guardian Challenger", "Memory Master", "Target Striker", "Acorn Explorer", "Data Detective", "Scale Balancer", "5x Streak", "Grove Keeper"];
  function codeToStem(code) {
    return String(code || "").replace(/^(\\d+\\.[A-Z]+\\.\\d+)\\.([a-z])(?:\\.(\\d+))?$/i, (_, base, ch, sub) => base + ch.toLowerCase() + (sub || ""));
  }
  function loadTreeObj() {
    try {
      const raw = JSON.parse(localStorage.getItem(TREE_KEY) || "null");
      if (!raw || typeof raw !== "object") return { _v: 4 };
      if (raw._v === 4) return { ...raw };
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
  function getTreeState(code) {
    try {
      const raw = loadTreeObj();
      const stem = codeToStem(code);
      if (MULTI_STEMS[stem]) return Number(raw[stem + "1"]) || 0;
      return Number(raw[stem]) || 0;
    } catch (e) { return 0; }
  }
  function setTreeState(code, val) {
    try {
      const stem = codeToStem(code);
      const st = loadTreeObj();
      const multi = MULTI_STEMS[stem];
      const ids = multi ? Array.from({ length: multi }, (_, i) => stem + (i + 1)) : [stem];
      if (val > 0) {
        ids.forEach(id => { st[id] = Math.max(Number(st[id]) || 0, val); });
        st._v = 4;
        localStorage.setItem(TREE_KEY, JSON.stringify(st));
      }
      return Number(st[ids[0]]) || 0;
    } catch (e) { return val; }
  }
  function loadProfile() {
    try {
      const p = JSON.parse(localStorage.getItem(PROFILE_KEY) || "null");
      if (p && typeof p === "object") return { xp: 0, gamesPlayed: 0, bestStreak: 0, bossesDefeated: 0, sprints: {}, badges: [], ...p };
    } catch (e) {}
    return { xp: 0, gamesPlayed: 0, bestStreak: 0, bossesDefeated: 0, sprints: {}, badges: [] };
  }
  function rankFor(xp) {
    if (xp >= 1500) return "🌳 Forest Guardian";
    if (xp >= 700) return "🌲 Grove Keeper";
    if (xp >= 300) return "🌿 Sapling";
    if (xp >= 100) return "🌱 Sprout";
    return "🌰 Seedling";
  }

  let grade = 5, strandFilter = "ALL", level = 1, activeCode = "", activeGame = "quest";
  let score = 0, streak = 0, sessionCorrect = 0, sessionTotal = 0;
  let sprintTimer = null;

  function stopTimer() { if (sprintTimer) { clearInterval(sprintTimer); sprintTimer = null; } }
  function award(pts, badge, extra = {}) {
    const p = loadProfile();
    p.xp += pts; p.gamesPlayed += 1; p.bestStreak = Math.max(p.bestStreak, streak);
    if (extra.wonBoss) p.bossesDefeated = (p.bossesDefeated || 0) + 1;
    if (extra.sprintCode && extra.sprintScore > (p.sprints[extra.sprintCode] || 0)) p.sprints[extra.sprintCode] = extra.sprintScore;
    const addB = b => { if (b && !p.badges.includes(b)) p.badges.push(b); };
    addB("First Sprout");
    if (streak >= 5) addB("5x Streak");
    if (extra.wonBoss) addB("Guardian Challenger");
    if (p.xp >= 500) addB("Grove Keeper");
    if (badge) addB(badge);
    try { localStorage.setItem(PROFILE_KEY, JSON.stringify(p)); } catch (e) {}
    renderProfile();
  }
  function renderProfile() {
    const p = loadProfile();
    document.getElementById("p-rank").textContent = rankFor(p.xp);
    document.getElementById("p-xp").textContent = \`\${p.xp} XP\`;
    document.getElementById("p-streak").textContent = \`🔥 Best: \${p.bestStreak}\`;
    document.getElementById("hud-score").textContent = \`Score: \${score}\`;
    document.getElementById("hud-streak").textContent = \`🔥 Streak: \${streak}\`;
    document.getElementById("badge-list").innerHTML = ALL_BADGES.map(b =>
      \`<span class="bchip\${p.badges.includes(b) ? "" : " dim"}">\${p.badges.includes(b) ? "✓ " : ""}\${b}</span>\`
    ).join("");
    document.getElementById("stats-line").textContent = \`Rounds: \${p.gamesPlayed} · Bosses defeated: \${p.bossesDefeated || 0} · Session: \${sessionCorrect}/\${sessionTotal} correct\`;
  }

  const rand = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;
  const pick = arr => arr[Math.floor(Math.random() * arr.length)];
  const shuf = arr => arr.slice().sort(() => Math.random() - 0.5);
  const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));

  // ---- Standard Selector Logic (All 456 Standards)
  const solSearch = document.getElementById("sol-search");
  const solSelect = document.getElementById("sol-select");
  function currentSolObj() {
    const list = BANK[grade] || [];
    return list.find(x => x.c === activeCode) || list[0];
  }
  function populateStandards(preserveCode) {
    const list = BANK[grade] || [];
    const q = solSearch.value.trim().toLowerCase();
    const filtered = list.filter(item => {
      if (strandFilter !== "ALL" && item.s !== strandFilter) return false;
      if (!q) return true;
      return item.c.toLowerCase().includes(q) || item.t.toLowerCase().includes(q) || item.d.toLowerCase().includes(q);
    });
    const shown = filtered.length ? filtered : list;
    solSelect.innerHTML = shown.map(item => {
      const ts = getTreeState(item.c);
      const ico = ["🔴", "🟢", "💛", "🌿"][ts] || "🔴";
      return \`<option value="\${esc(item.c)}">\${ico} \${esc(item.c)} · \${esc(item.d)}</option>\`;
    }).join("");
    if (preserveCode && shown.some(x => x.c === activeCode)) solSelect.value = activeCode;
    else activeCode = shown[0].c;
    solSelect.value = activeCode;
    syncSolMeta();
  }
  function syncSolMeta() {
    const obj = currentSolObj();
    if (!obj) return;
    activeCode = obj.c;
    document.getElementById("sol-cur-code").textContent = obj.c;
    document.getElementById("sol-cur-title").textContent = obj.t;
    document.getElementById("sol-cur-lvl").textContent = \`Step \${level}: \${(obj.l && obj.l[level - 1]) || ""}\`;
    const ts = getTreeState(obj.c);
    document.getElementById("sol-leaf-status").textContent = ["🔴 Pale red bud", "🟢 Green bud (Step 1)", "💛 Growing (Step 2)", "🌿 Full leaf (Step 3)"][ts] || "🔴 Pale red bud";
    const tq = teacherQueryStr();
    const treeQ = tq ? \`\${tq}&skill=\${encodeURIComponent(obj.c)}\` : \`?skill=\${encodeURIComponent(obj.c)}\`;
    document.getElementById("open-sheet-link").href = \`Grade_\${grade}_Worksheet_Generator.html\${tq}#\${obj.c}\`;
    document.getElementById("open-tree-link").href = \`skill-trees.html\${treeQ}#level-\${grade}\`;
    document.getElementById("strand-grade-lbl").textContent = String(grade);
  }

  // ---- Exact Math Comparison & Smart Distractors for All 456 SOL Standards
  function parseNumVal(str) {
    const s = String(str || "").trim().replace(/,/g, "").replace(/^\\$/, "").replace(/−/g, "-");
    if (/^-?\\d+(\\.\\d+)?%$/.test(s)) return parseFloat(s) / 100;
    const mix = s.match(/^(-?\\d+)\\s+(\\d+)\\s*\\/\\s*(\\d+)$/);
    if (mix && +mix[3]) return (mix[1].startsWith("-") ? -1 : 1) * (Math.abs(+mix[1]) + (+mix[2] / +mix[3]));
    const frac = s.match(/^(-?\\d+)\\s*\\/\\s*(\\d+)$/);
    if (frac && +frac[2]) return +frac[1] / +frac[2];
    if (/^-?\\d+(\\.\\d+)?$/.test(s)) return parseFloat(s);
    return null;
  }
  function normAns(str) {
    return String(str || "").trim().toLowerCase().replace(/[−–—]/g, "-").replace(/\\s+/g, " ").replace(/,/g, "").replace(/\\.0+$/, "");
  }
  function answersMatch(user, expected) {
    const u = normAns(user), e = normAns(expected);
    if (!u) return false;
    if (u === e) return true;
    const nu = parseNumVal(user), ne = parseNumVal(expected);
    return nu !== null && ne !== null && Math.abs(nu - ne) < 1e-6;
  }
  function isOpenEnded(a) {
    const s = String(a || "").trim();
    return !s || s.length > 52 || /answers? vary|sample|student|model|explain|draw|sketch|depends/i.test(s);
  }
  function buildDistractors(targetAns, sibPool) {
    const out = [targetAns], seen = new Set([normAns(targetAns)]);
    const add = cand => {
      const s = String(cand || "").trim(), k = normAns(s);
      if (!s || s.length > 56 || seen.has(k)) return false;
      seen.add(k); out.push(s); return true;
    };
    for (const s of shuf(sibPool)) { if (out.length >= 4) break; add(s); }
    const clean = String(targetAns).trim();
    const frac = clean.match(/^(-?\\d+)\\s*\\/\\s*(\\d+)$/);
    if (frac && out.length < 4) {
      const n = +frac[1], d = +frac[2];
      [\`\${n + 1}/\${d}\`, \`\${Math.max(1, n - 1)}/\${d}\`, \`\${n}/\${d + 1}\`, \`\${d}/\${Math.max(1, Math.abs(n))}\`].forEach(c => { if (out.length < 4) add(c); });
    }
    const pct = clean.match(/^(-?\\d+(?:\\.\\d+)?)%$/);
    if (pct && out.length < 4) {
      const v = parseFloat(pct[1]);
      [v + 10, Math.max(1, v - 10), v + 5, Math.max(1, 100 - v)].forEach(x => { if (out.length < 4) add(\`\${Number.isInteger(x) ? x : x.toFixed(1)}%\`); });
    }
    const numM = clean.match(/^(\\$?)(-?\\d+(?:,\\d{3})*(?:\\.\\d+)?)(.*)$/);
    if (numM && out.length < 4) {
      const pre = numM[1], raw = numM[2].replace(/,/g, ""), suf = numM[3], v = parseFloat(raw);
      const decs = (raw.split(".")[1] || "").length;
      const step = decs > 0 ? Math.pow(10, -decs) : (Math.abs(v) >= 100 ? 10 : 1);
      for (const dl of [step, -step, step * 2, step * 5, -step * 2, step * 10]) {
        if (out.length >= 4) break;
        const nv = v + dl; if (v >= 0 && nv < 0) continue;
        add(pre + (decs > 0 ? nv.toFixed(decs) : String(Math.round(nv))) + suf);
      }
    }
    if (/^[<>=≠]$/.test(clean) && out.length < 4) ["<", "=", ">", "≠"].forEach(s => { if (out.length < 4) add(s); });
    return shuf(out);
  }

  // =========================================================================
  // STANDARD-LOCKED MODES: QUEST / 60s SPRINT / 3-HEART BOSS BATTLE (All 456 SOLs)
  // =========================================================================
  let solRun = null;
  function startSolGame(mode) {
    stopTimer();
    const obj = currentSolObj();
    if (!obj) return;
    const rawItems = (obj.q[level - 1] || obj.q[0] || []).map(arr => ({ q: arr[0], a: arr[1], note: arr[2] || "", open: isOpenEnded(arr[1]) }));
    const gradable = rawItems.filter(x => !x.open);
    const deck = shuf(gradable.length ? gradable : rawItems);
    const sibPool = obj.q.flat().map(arr => arr[1]).filter(a => !isOpenEnded(a));
    const target = mode === "quest" ? Math.min(6, Math.max(4, deck.length)) : (mode === "boss" ? 8 : 999);
    solRun = {
      mode, obj, deck, sibPool, idx: 0, target,
      hearts: 3, maxHearts: 3, bossHp: 8, maxBossHp: 8,
      boss: BOSSES[obj.s] || BOSSES.NS,
      correct: 0, attempted: 0, roundScore: 0, roundStreak: 0, bestRoundStreak: 0,
      timeLeft: 60, inputMode: "choice", locked: false, choices: null
    };
    if (mode === "sprint") {
      sprintTimer = setInterval(() => {
        if (!solRun || activeGame !== "sprint") return stopTimer();
        solRun.timeLeft--;
        const ex = document.getElementById("hud-extra");
        if (ex) ex.textContent = \`⏱ \${solRun.timeLeft}s\`;
        if (solRun.timeLeft <= 0) { stopTimer(); finishSolRun("⚡ Time's Up!"); }
      }, 1000);
    }
    renderSolRun();
  }

  function renderSolRun() {
    const r = solRun; if (!r) return;
    const item = r.deck[r.idx % r.deck.length];
    r.locked = false;
    const canChoice = !item.open;
    const useChoice = canChoice && r.inputMode === "choice";
    r.choices = useChoice ? buildDistractors(item.a, r.sibPool) : null;

    const modeLabel = r.mode === "quest" ? "🌱 Grow-Your-Tree Quest" : (r.mode === "sprint" ? "⚡ 60-Second Sprint" : \`\${r.boss.emoji} Boss Battle\`);
    document.getElementById("stage-title").textContent = \`\${modeLabel} · \${r.obj.c} (Step \${level})\`;
    const ex = document.getElementById("hud-extra");
    ex.style.display = "";
    ex.textContent = r.mode === "sprint" ? \`⏱ \${r.timeLeft}s\` : ("❤️".repeat(r.hearts) + "🤍".repeat(r.maxHearts - r.hearts));

    const progPct = r.mode === "sprint" ? Math.round((r.timeLeft / 60) * 100) : Math.min(100, Math.round((r.idx / r.target) * 100));
    const bossHtml = r.mode === "boss"
      ? \`<div class="boss-box"><div class="boss-ico">\${r.boss.emoji}</div><div style="flex:1"><b>\${esc(r.boss.name)} — \${esc(r.boss.title)}</b><div style="font-size:12px;color:var(--soft)">Boss HP: \${r.bossHp} / \${r.maxBossHp}</div><div class="boss-bar"><div style="width:\${Math.round((r.bossHp / r.maxBossHp) * 100)}%"></div></div></div></div>\`
      : "";

    let ansHtml = "";
    if (item.open) {
      ansHtml = \`<div style="font-size:13.5px;color:var(--soft)">Open-response Bonus Star: solve on paper or mentally, then reveal to self-check.</div>\` +
        \`<div class="type-row"><button type="button" class="btn pri" id="sr-reveal">Reveal Sample Answer</button></div>\` +
        \`<div id="sr-self" style="display:none;flex-direction:column;gap:8px"><div style="background:#f4f7f3;padding:10px 12px;border-radius:10px;font-size:14px"><b>Sample answer:</b> \${esc(item.a)}\${item.note ? \`<br><small>\${esc(item.note)}</small>\` : ""}</div><div class="type-row"><button type="button" class="btn send" id="sr-ok">✓ I got it!</button><button type="button" class="btn" id="sr-no">Still practicing</button></div></div>\`;
    } else if (useChoice) {
      ansHtml = \`<div class="choices">\${r.choices.map((c, i) => \`<button type="button" class="chbtn" data-ci="\${i}">\${esc(c)}</button>\`).join("")}</div>\`;
    } else {
      ansHtml = \`<div class="type-row"><input type="text" id="vag-ans-in" class="ans-in" placeholder="Type your answer (tap for numeric/ABC keypad)…" autocomplete="off" spellcheck="false"><button type="button" class="btn pri" id="sr-sub">Check</button></div>\`;
    }

    const bd = document.getElementById("stage-body");
    bd.innerHTML =
      \`<div class="prog"><div style="width:\${progPct}%"></div></div>\` +
      bossHtml +
      \`<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;font-size:13px;color:var(--soft);font-weight:600">\` +
        \`<span>\${r.mode === "sprint" ? \`Question #\${r.idx + 1}\` : \`Question \${r.idx + 1} of \${r.target}\`} · \${esc(r.obj.t)}</span>\` +
        (!item.open ? \`<button type="button" class="btn sm" id="sr-tog">\${useChoice ? "⌨ Type Answer (Keypad)" : "⊞ Quick Choices"}</button>\` : "") +
      \`</div>\` +
      \`<div class="qtext">\${esc(item.q)}</div>\` +
      ansHtml +
      \`<div class="fb" id="sr-fb"></div>\` +
      \`<div id="sr-next-row" style="display:none;justify-content:flex-end"><button type="button" class="btn pri" id="sr-next">Next Question →</button></div>\`;

    const tog = document.getElementById("sr-tog");
    if (tog) tog.addEventListener("click", () => { r.inputMode = r.inputMode === "choice" ? "type" : "choice"; renderSolRun(); });

    if (item.open) {
      document.getElementById("sr-reveal").addEventListener("click", e => { e.target.style.display = "none"; document.getElementById("sr-self").style.display = "flex"; });
      document.getElementById("sr-ok").addEventListener("click", () => handleSolOutcome(true, item));
      document.getElementById("sr-no").addEventListener("click", () => handleSolOutcome(false, item));
    } else if (useChoice) {
      bd.querySelectorAll(".chbtn").forEach(btn => {
        btn.addEventListener("click", () => {
          if (r.locked) return;
          const picked = r.choices[+btn.dataset.ci], ok = answersMatch(picked, item.a);
          bd.querySelectorAll(".chbtn").forEach(b => {
            b.disabled = true;
            if (answersMatch(r.choices[+b.dataset.ci], item.a)) b.classList.add("ok");
            else if (b === btn && !ok) b.classList.add("bad");
          });
          handleSolOutcome(ok, item);
        });
      });
    } else {
      const inp = document.getElementById("vag-ans-in"), sub = document.getElementById("sr-sub");
      const go = () => {
        if (r.locked) return;
        const v = inp.value.trim(); if (!v) { inp.focus(); return; }
        inp.disabled = true; sub.disabled = true;
        handleSolOutcome(answersMatch(v, item.a), item);
      };
      sub.addEventListener("click", go);
      inp.addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); go(); } });
    }
  }

  function handleSolOutcome(ok, item) {
    const r = solRun; if (!r || r.locked) return;
    r.locked = true; r.attempted++; sessionTotal++;
    const fb = document.getElementById("sr-fb");
    if (ok) {
      r.correct++; sessionCorrect++; r.roundStreak++; streak++;
      r.bestRoundStreak = Math.max(r.bestRoundStreak, r.roundStreak);
      const mult = r.roundStreak >= 6 ? 4 : (r.roundStreak >= 4 ? 3 : (r.roundStreak >= 2 ? 2 : 1));
      const pts = 100 * mult; r.roundScore += pts; score += pts;
      if (r.mode === "boss") r.bossHp = Math.max(0, r.bossHp - (r.roundStreak >= 4 ? 2 : 1));
      sfxOk(r.roundStreak); renderProfile();
      fb.className = "fb show ok";
      fb.innerHTML = \`✓ Correct! +\${pts} pts\${mult > 1 ? \` (×\${mult} streak!)\` : ""}\${item.note ? \`<div style="font-weight:400;margin-top:3px">\${esc(item.note)}</div>\` : ""}\`;
    } else {
      r.roundStreak = 0; streak = 0;
      if (r.mode !== "sprint") r.hearts = Math.max(0, r.hearts - 1);
      sfxBad(); renderProfile();
      fb.className = "fb show bad";
      fb.innerHTML = \`✗ Answer: <b>\${esc(item.a)}</b>\${item.note ? \`<div style="font-weight:400;margin-top:3px">\${esc(item.note)}</div>\` : ""}\`;
    }
    const advance = () => {
      if (!solRun) return;
      r.idx++;
      if (r.mode === "boss" && r.bossHp <= 0) { finishSolRun(\`🏆 Victory! You defeated \${r.boss.name}!\`); return; }
      if (r.mode !== "sprint" && r.hearts <= 0) { finishSolRun("Out of Hearts — Great Effort!"); return; }
      if (r.mode !== "sprint" && r.idx >= r.target) { finishSolRun(r.mode === "quest" ? "🌿 Quest Complete!" : "⚔️ Battle Complete!"); return; }
      renderSolRun();
    };
    if (r.mode === "sprint" && ok) setTimeout(advance, 400);
    else {
      const nr = document.getElementById("sr-next-row"), nb = document.getElementById("sr-next");
      nr.style.display = "flex"; nb.addEventListener("click", advance); nb.focus();
    }
  }

  function finishSolRun(headline) {
    stopTimer();
    const r = solRun; if (!r) return;
    const pct = r.attempted ? Math.round((r.correct / r.attempted) * 100) : 0;
    const treeState = pct >= 80 && r.correct >= 3 ? Math.min(3, Math.max(1, level)) : 0;
    const wonBoss = r.mode === "boss" && r.bossHp <= 0;
    const xpGain = Math.max(25, Math.round(r.roundScore / 5) + (wonBoss ? 120 : 0) + (treeState >= 3 ? 60 : (treeState > 0 ? 35 : 15)));
    const finalLeaf = setTreeState(r.obj.c, treeState);
    award(xpGain, null, { wonBoss, sprintCode: r.mode === "sprint" ? r.obj.c : null, sprintScore: r.roundScore });
    populateStandards(true);
    if (pct >= 80 || wonBoss) { sfxWin(); confetti(); }
    const leafWords = ["Pale red bud (Score 80%+ on Step 1)", "Green bud (Step 1 · 80%+)", "Growing 💛 (Step 2 · 80%+)", "Full leaf 🌿 (Step 3 · 80%+)"];
    const leafEmoji = ["🔴", "🟢", "💛", "🌿"][finalLeaf] || "🔴";
    document.getElementById("stage-title").textContent = \`\${headline} — \${r.obj.c}\`;
    document.getElementById("stage-body").innerHTML =
      \`<div class="sum-grid">\` +
        \`<div class="sum-tile"><small>Accuracy</small><strong>\${pct}%</strong></div>\` +
        \`<div class="sum-tile"><small>Correct</small><strong>\${r.correct}/\${r.attempted}</strong></div>\` +
        \`<div class="sum-tile"><small>Score</small><strong>\${r.roundScore}</strong></div>\` +
        \`<div class="sum-tile"><small>Best Streak</small><strong>🔥 \${r.bestRoundStreak}</strong></div>\` +
        \`<div class="sum-tile"><small>XP Earned</small><strong>+\${xpGain}</strong></div>\` +
      \`</div>\` +
      \`<div class="leaf-note"><span style="font-size:24px">\${leafEmoji}</span><div><b>Skill Tree:</b> <code>\${esc(r.obj.c)}</code> is now <b>\${leafWords[finalLeaf]}</b>.</div></div>\` +
      \`<div style="display:flex;flex-wrap:wrap;gap:8px">\` +
        \`<button type="button" class="btn pri" id="sr-again">↻ Play \${esc(r.obj.c)} Again</button>\` +
        \`<button type="button" class="btn" id="sr-next-sol">Next Standard →</button>\` +
      \`</div>\`;
    document.getElementById("sr-again").addEventListener("click", () => startSolGame(r.mode));
    document.getElementById("sr-next-sol").addEventListener("click", () => {
      const opts = [...solSelect.options];
      const ci = opts.findIndex(o => o.value === activeCode);
      const next = opts[(ci + 1) % opts.length];
      if (next) { activeCode = next.value; solSelect.value = activeCode; syncSolMeta(); launch(); }
    });
  }

  // =========================================================================
  // 5 VISUAL STRAND MINI-GAMES (NS, CE, MG, PS, PFA — Adapted for Grades 1–6)
  // =========================================================================
  function makeMemoryPairs(g) {
    const pools = {
      1: [["2 tens 4 ones", "24"], ["5 tens 1 one", "51"], ["3 tens 7 ones", "37"], ["8 tens 0 ones", "80"], ["1 dime + 3 pennies", "13¢"], ["2 dimes + 1 nickel", "25¢"], ["4 tens 6 ones", "46"], ["1 half", "1/2"]],
      2: [["200 + 40 + 5", "245"], ["300 + 8", "308"], ["600 + 70 + 2", "672"], ["2 quarters", "50¢"], ["3 quarters", "75¢"], ["4 dimes + 1 nickel", "45¢"], ["500 + 20 + 9", "529"], ["100 + 90 + 4", "194"]],
      3: [["3/4", "3 × 1/4"], ["2/3", "4/6"], ["1/2", "3/6"], ["5,000 + 400 + 2", "5,402"], ["8,000 + 60 + 9", "8,069"], ["1 whole", "4/4"], ["3/6", "2/4"], ["1 1/2", "3/2"]],
      4: [["0.5", "1/2"], ["0.25", "1/4"], ["0.75", "3/4"], ["0.3", "3/10"], ["0.07", "7/100"], ["2/5", "4/10"], ["3/5", "0.6"], ["0.8", "4/5"]],
      5: [["3/4", "0.75"], ["1/8", "0.125"], ["3/5", "0.6"], ["7/20", "0.35"], ["2² × 3", "12"], ["2 × 3²", "18"], ["2³ × 5", "40"], ["5²", "25"]],
      6: [["3/4", "75%"], ["2/5", "40%"], ["1/8", "12.5%"], ["|-14|", "14"], ["12²", "144"], ["15²", "225"], ["10³", "1,000"], ["0.05", "5%"]]
    };
    return shuf(pools[g] || pools[5]).slice(0, 6);
  }
  function renderMemory() {
    document.getElementById("hud-extra").style.display = "none";
    document.getElementById("stage-title").textContent = \`🍂 Leaf Memory Match (Level \${grade} · NS)\`;
    const pairs = makeMemoryPairs(grade);
    const deck = shuf(pairs.flatMap(([a, b], pid) => [{ pid, txt: a }, { pid, txt: b }]));
    let flipped = [], matched = new Set(), moves = 0, busy = false;
    const bd = document.getElementById("stage-body");
    bd.innerHTML = \`<div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;font-size:14px;color:var(--soft)"><span>Match all 6 equivalent Level \${grade} Number Sense leaf pairs!</span><b id="mem-moves" style="color:var(--deep)">Moves: 0 · Pairs: 0 / 6</b></div><div class="mem-grid" id="mem-grid"></div><div class="fb" id="mem-fb"></div>\`;
    const grid = document.getElementById("mem-grid");
    const draw = () => {
      grid.innerHTML = deck.map((c, idx) => {
        const isM = matched.has(c.pid), isO = isM || flipped.includes(idx);
        return \`<button type="button" class="mcard\${isO ? " open" : ""}\${isM ? " matched" : ""}" data-i="\${idx}" \${isM ? "disabled" : ""}>\${isO ? esc(c.txt) : \`<span style="font-size:24px">🍃</span>\`}</button>\`;
      }).join("");
      document.getElementById("mem-moves").textContent = \`Moves: \${moves} · Pairs: \${matched.size} / 6\`;
      grid.querySelectorAll(".mcard").forEach(btn => btn.addEventListener("click", () => {
        const i = +btn.dataset.i;
        if (busy || flipped.includes(i) || matched.has(deck[i].pid)) return;
        flipped.push(i); draw();
        if (flipped.length === 2) {
          moves++; sessionTotal++;
          const [i1, i2] = flipped;
          if (deck[i1].pid === deck[i2].pid) {
            matched.add(deck[i1].pid); flipped = []; sessionCorrect++; streak++; score += 100 + streak * 20;
            sfxOk(streak); renderProfile(); draw();
            if (matched.size === 6) { sfxWin(); confetti(); award(120, "Memory Master"); const fb = document.getElementById("mem-fb"); fb.className = "fb show ok"; fb.textContent = \`🌿 All 6 pairs matched in \${moves} moves! +120 Forest XP!\`; }
          } else { busy = true; streak = 0; sfxBad(); renderProfile(); setTimeout(() => { flipped = []; busy = false; draw(); }, 700); }
        }
      }));
    };
    draw();
  }

  function makeTargetPuzzle(g) {
    let op = "+", target = 10, vals = [], hint = "";
    if (g === 1) { target = pick([10, 12, 15, 18, 20]); const a = rand(2, target - 2); vals = [a, target - a]; while (vals.length < 8) vals.push(rand(1, target - 1)); hint = "Pick 2 stones that ADD up to the target!"; }
    else if (g === 2) { target = pick([25, 40, 50, 75, 100]); const a = rand(6, target - 6); vals = [a, target - a]; while (vals.length < 8) vals.push(rand(4, target - 4)); hint = "Pick 2 stones that ADD up to the target!"; }
    else if (g === 3) { op = "×"; const a = rand(3, 9), b = rand(3, 9); target = a * b; vals = [a, b]; while (vals.length < 8) vals.push(rand(2, 12)); hint = "Pick 2 stones whose PRODUCT equals the target!"; }
    else if (g === 4) { op = "×"; const a = rand(4, 12), b = rand(4, 12); target = a * b; vals = [a, b]; while (vals.length < 8) vals.push(rand(2, 14)); hint = "Pick 2 factor stones whose PRODUCT equals the target!"; }
    else if (g === 5) { op = "+dec"; const tT = rand(25, 95), aT = rand(5, tT - 5); target = +(tT / 10).toFixed(1); vals = [+(aT / 10).toFixed(1), +((tT - aT) / 10).toFixed(1)]; while (vals.length < 8) vals.push(+(rand(4, tT - 4) / 10).toFixed(1)); hint = "Pick 2 decimal stones whose SUM equals the target!"; }
    else { op = "+int"; const a = rand(-12, 12) || 4, b = rand(-12, 12) || -5; target = a + b; vals = [a, b]; while (vals.length < 8) vals.push(rand(-14, 14)); hint = "Pick 2 integer stones whose SUM equals the target (watch signs)!"; }
    return { op, target, stones: shuf(vals), hint };
  }
  function renderTarget() {
    document.getElementById("hud-extra").style.display = "none";
    document.getElementById("stage-title").textContent = \`🪨 Stone Target Builder (Level \${grade} · CE)\`;
    const puz = makeTargetPuzzle(grade); let picked = [], done = false;
    const bd = document.getElementById("stage-body");
    bd.innerHTML = \`<div class="target-banner"><div><div style="font-size:12px;text-transform:uppercase;letter-spacing:.07em;color:#b7d7c0;font-weight:700">Target Value</div><div class="target-num">\${puz.target}</div></div><div style="font-size:14px;color:#d5e8d9;max-width:44ch">\${esc(puz.hint)}</div></div><div class="stones" id="stone-grid"></div><div class="fb" id="t-fb"></div><div id="t-next" style="display:none"><button type="button" class="btn pri" id="t-next-btn">Next Target →</button></div>\`;
    const grid = document.getElementById("stone-grid");
    const draw = () => {
      grid.innerHTML = puz.stones.map((v, i) => \`<button type="button" class="stone\${picked.includes(i) ? " picked" : ""}" data-i="\${i}">\${v}</button>\`).join("");
      grid.querySelectorAll(".stone").forEach(btn => btn.addEventListener("click", () => {
        if (done) return;
        const i = +btn.dataset.i;
        if (picked.includes(i)) { picked = picked.filter(x => x !== i); draw(); return; }
        picked.push(i); draw();
        if (picked.length === 2) {
          done = true; sessionTotal++;
          const v1 = puz.stones[picked[0]], v2 = puz.stones[picked[1]], got = puz.op === "×" ? v1 * v2 : +(v1 + v2).toFixed(4);
          const ok = Math.abs(got - puz.target) < 1e-6, sym = puz.op === "×" ? "×" : "+", fb = document.getElementById("t-fb");
          if (ok) { sessionCorrect++; streak++; score += 120 + streak * 25; sfxOk(streak); award(40, streak >= 3 ? "Target Striker" : null); fb.className = "fb show ok"; fb.textContent = \`✓ Bullseye! \${v1} \${sym} \${v2} = \${puz.target}!\`; }
          else { streak = 0; sfxBad(); renderProfile(); fb.className = "fb show bad"; fb.textContent = \`✗ \${v1} \${sym} \${v2} = \${got} (Target was \${puz.target}).\`; }
          document.getElementById("t-next").style.display = "block"; document.getElementById("t-next-btn").onclick = renderTarget;
        }
      }));
    };
    draw();
  }

  function renderCoordOrGeo() {
    document.getElementById("hud-extra").style.display = "none";
    if (grade <= 3) { renderGeoLower(); return; }
    document.getElementById("stage-title").textContent = \`🧭 Coordinate Acorn Hunt (Level \${grade} · MG)\`;
    const fullQuad = grade === 6, minV = fullQuad ? -5 : 0, maxV = fullQuad ? 5 : 8;
    const tx = rand(minV, maxV), ty = rand(minV, maxV);
    let found = false, tries = 0;
    const size = 320, pad = 30, step = (size - 2 * pad) / (maxV - minV);
    const sx = x => pad + (x - minV) * step, sy = y => size - pad - (y - minV) * step;
    let gridSvg = \`<rect x="0" y="0" width="\${size}" height="\${size}" rx="10" fill="#fff"/>\`;
    for (let v = minV; v <= maxV; v++) {
      const x = sx(v), y = sy(v), ax = v === 0;
      gridSvg += \`<line x1="\${x}" y1="\${pad}" x2="\${x}" y2="\${size - pad}" stroke="\${ax ? "#0f3d2a" : "#dbe4da"}" stroke-width="\${ax ? 2.4 : 1}"/><line x1="\${pad}" y1="\${y}" x2="\${size - pad}" y2="\${y}" stroke="\${ax ? "#0f3d2a" : "#dbe4da"}" stroke-width="\${ax ? 2.4 : 1}"/><text x="\${x}" y="\${size - pad + 16}" text-anchor="middle" font-size="11" fill="#4b5f51">\${v}</text><text x="\${pad - 12}" y="\${y + 4}" text-anchor="end" font-size="11" fill="#4b5f51">\${v}</text>\`;
    }
    let dots = "";
    for (let x = minV; x <= maxV; x++) for (let y = minV; y <= maxV; y++) dots += \`<circle class="pt-hit" data-x="\${x}" data-y="\${y}" cx="\${sx(x)}" cy="\${sy(y)}" r="10" fill="transparent" style="cursor:pointer"/>\`;
    document.getElementById("stage-body").innerHTML = \`<div class="geo-wrap"><div class="svg-box"><svg id="coord-svg" viewBox="0 0 \${size} \${size}">\${gridSvg}<g id="coord-marks"></g>\${dots}</svg></div><div style="display:flex;flex-direction:column;gap:12px"><div style="font-size:13px;font-weight:700;text-transform:uppercase;letter-spacing:.06em;color:var(--wood)">Buried Golden Acorn</div><div style="font-size:24px;font-weight:700;color:var(--deep)">Click point <span style="background:#e3ec86;padding:2px 10px;border-radius:8px">(\${tx}, \${ty})</span> on the grid!</div><p style="margin:0;font-size:14px;color:var(--soft)">Move horizontally along x (\${tx}) first, then vertically along y (\${ty}).</p><div class="fb" id="c-fb"></div><div id="c-next" style="display:none"><button type="button" class="btn pri" id="c-next-btn">Dig Next Acorn →</button></div></div></div>\`;
    const marks = document.getElementById("coord-marks");
    document.querySelectorAll("#coord-svg .pt-hit").forEach(dot => dot.addEventListener("click", () => {
      if (found) return;
      const x = +dot.dataset.x, y = +dot.dataset.y; tries++; const fb = document.getElementById("c-fb");
      if (x === tx && y === ty) {
        found = true; sessionTotal++; sessionCorrect++; streak++; score += tries === 1 ? 150 + streak * 25 : 80;
        marks.innerHTML += \`<circle cx="\${sx(x)}" cy="\${sy(y)}" r="8" fill="#6fd04a" stroke="#0f3d2a" stroke-width="2"/><text x="\${sx(x)}" y="\${sy(y) - 12}" text-anchor="middle" font-size="18">🌰</text>\`;
        sfxOk(streak); award(50, "Acorn Explorer"); if (tries === 1) confetti();
        fb.className = "fb show ok"; fb.textContent = \`🌰 You found the golden acorn at (\${tx}, \${ty})!\`;
        document.getElementById("c-next").style.display = "block"; document.getElementById("c-next-btn").onclick = renderCoordOrGeo;
      } else {
        streak = 0; sfxBad(); renderProfile();
        marks.innerHTML += \`<circle cx="\${sx(x)}" cy="\${sy(y)}" r="5" fill="#ff7a4d" opacity="0.8"/>\`;
        fb.className = "fb show bad"; fb.textContent = \`That spot is (\${x}, \${y}). Try moving \${tx > x ? "right" : tx < x ? "left" : "same x"}, \${ty > y ? "up" : ty < y ? "down" : "same y"}!\`;
      }
    }));
  }

  function renderGeoLower() {
    document.getElementById("stage-title").textContent = \`🧭 Shape & Clock Explorer (Level \${grade} · MG)\`;
    const shapes = [
      { name: "Triangle", sides: 3, svg: \`<polygon points="150,35 260,230 40,230" fill="#e3ec86" stroke="#0f3d2a" stroke-width="5"/>\` },
      { name: "Square", sides: 4, svg: \`<rect x="65" y="55" width="170" height="170" fill="#a9e696" stroke="#0f3d2a" stroke-width="5"/>\` },
      { name: "Pentagon", sides: 5, svg: \`<polygon points="150,35 255,112 215,235 85,235 45,112" fill="#ffd8a8" stroke="#0f3d2a" stroke-width="5"/>\` },
      { name: "Hexagon", sides: 6, svg: \`<polygon points="150,35 245,90 245,190 150,245 55,190 55,90" fill="#b2f2bb" stroke="#0f3d2a" stroke-width="5"/>\` },
      { name: "Octagon", sides: 8, svg: \`<polygon points="110,40 190,40 250,100 250,180 190,240 110,240 50,180 50,100" fill="#d0ebff" stroke="#0f3d2a" stroke-width="5"/>\` }
    ];
    let svgHtml = "", prompt = "", ans = "", choices = [];
    if (Math.random() < 0.5) {
      const hr = rand(1, 12), mins = grade === 1 ? pick([0, 30]) : (grade === 2 ? pick([0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55]) : rand(1, 59));
      const fmt = (h, m) => \`\${h}:\${String(m).padStart(2, "0")}\`; ans = fmt(hr, mins);
      const mAng = mins * 6 - 90, hAng = ((hr % 12) + mins / 60) * 30 - 90;
      let nums = ""; for (let k = 1; k <= 12; k++) { const a = (k * 30 - 90) * Math.PI / 180; nums += \`<text x="\${(150 + 108 * Math.cos(a)).toFixed(1)}" y="\${(150 + 108 * Math.sin(a) + 5).toFixed(1)}" text-anchor="middle" font-size="16" font-weight="700" fill="#14261a">\${k}</text>\`; }
      svgHtml = \`<svg viewBox="0 0 300 300"><circle cx="150" cy="150" r="130" fill="#fff" stroke="#0f3d2a" stroke-width="6"/>\${nums}<line x1="150" y1="150" x2="\${(150 + 62 * Math.cos(hAng * Math.PI / 180)).toFixed(1)}" y2="\${(150 + 62 * Math.sin(hAng * Math.PI / 180)).toFixed(1)}" stroke="#0f3d2a" stroke-width="7" stroke-linecap="round"/><line x1="150" y1="150" x2="\${(150 + 96 * Math.cos(mAng * Math.PI / 180)).toFixed(1)}" y2="\${(150 + 96 * Math.sin(mAng * Math.PI / 180)).toFixed(1)}" stroke="#ff7a4d" stroke-width="4.5" stroke-linecap="round"/><circle cx="150" cy="150" r="6" fill="#0f3d2a"/></svg>\`;
      prompt = "What time is shown on the forest clock?";
      const set = new Set([ans]); while (set.size < 4) set.add(fmt(rand(1, 12), grade === 1 ? pick([0, 30]) : ((mins + pick([5, 10, 15, 25, 30])) % 60)));
      choices = shuf([...set]);
    } else {
      const sh = pick(shapes); svgHtml = \`<svg viewBox="0 0 300 280">\${sh.svg}</svg>\`;
      prompt = \`Name this polygon (\${sh.sides} sides, \${sh.sides} vertices):\`; ans = sh.name;
      choices = shuf([sh.name, ...shuf(shapes.filter(x => x.name !== sh.name)).slice(0, 3).map(x => x.name)]);
    }
    let locked = false;
    const bd = document.getElementById("stage-body");
    bd.innerHTML = \`<div class="geo-wrap"><div class="svg-box">\${svgHtml}</div><div style="display:flex;flex-direction:column;gap:12px"><div style="font-size:21px;font-weight:700">\${esc(prompt)}</div><div class="choices">\${choices.map(c => \`<button type="button" class="chbtn" data-v="\${esc(c)}">\${esc(c)}</button>\`).join("")}</div><div class="fb" id="g-fb"></div><div id="g-next" style="display:none"><button type="button" class="btn pri" id="g-next-btn">Next Explorer →</button></div></div></div>\`;
    bd.querySelectorAll(".chbtn").forEach(btn => btn.addEventListener("click", () => {
      if (locked) return; locked = true; sessionTotal++;
      const ok = btn.dataset.v === ans;
      bd.querySelectorAll(".chbtn").forEach(b => { b.disabled = true; if (b.dataset.v === ans) b.classList.add("ok"); else if (b === btn) b.classList.add("bad"); });
      const fb = document.getElementById("g-fb");
      if (ok) { sessionCorrect++; streak++; score += 110 + streak * 20; sfxOk(streak); award(35, "Acorn Explorer"); fb.className = "fb show ok"; fb.textContent = \`✓ Spot on! \${ans}!\`; }
      else { streak = 0; sfxBad(); renderProfile(); fb.className = "fb show bad"; fb.textContent = \`✗ The right answer is \${ans}.\`; }
      document.getElementById("g-next").style.display = "block"; document.getElementById("g-next-btn").onclick = renderCoordOrGeo;
    }));
  }

  function renderDataSpinner() {
    document.getElementById("hud-extra").style.display = "none";
    document.getElementById("stage-title").textContent = \`🎡 Data & Spinner Lab (Level \${grade} · PS)\`;
    let locked = false, ans = "", choices = [], prompt = "", visual = "", rot = 0;
    if (grade >= 4) {
      const slices = pick([4, 5, 8, 10]), green = rand(1, slices - 1);
      const cols = Array.from({ length: slices }, (_, i) => i < green ? "#6fd04a" : (i % 2 ? "#ff7a4d" : "#e3ec86"));
      let wedges = "";
      for (let i = 0; i < slices; i++) {
        const a1 = (i * 360 / slices - 90) * Math.PI / 180, a2 = ((i + 1) * 360 / slices - 90) * Math.PI / 180;
        wedges += \`<path d="M150,150 L\${(150 + 118 * Math.cos(a1)).toFixed(1)},\${(150 + 118 * Math.sin(a1)).toFixed(1)} A118,118 0 0,1 \${(150 + 118 * Math.cos(a2)).toFixed(1)},\${(150 + 118 * Math.sin(a2)).toFixed(1)} Z" fill="\${cols[i]}" stroke="#0f3d2a" stroke-width="2.5"/>\`;
      }
      visual = \`<div style="display:flex;flex-direction:column;align-items:center;gap:10px"><svg viewBox="0 0 300 300" style="max-width:280px"><g class="spinner-g" id="spin-wheel">\${wedges}<circle cx="150" cy="150" r="14" fill="#0f3d2a"/></g><polygon points="150,12 138,38 162,38" fill="#14261a"/></svg><button type="button" class="btn sm" id="spin-btn">🎡 Test Spin!</button></div>\`;
      const gdiv = gcd(green, slices);
      if (grade === 6) {
        const pct = Math.round((green / slices) * 1000) / 10; prompt = \`Spinner has \${slices} equal sections (\${green} green). What is P(green) as a percent?\`; ans = \`\${pct}%\`;
        const pool = new Set([ans]); [100 - pct, Math.min(100, pct + 10), Math.max(5, pct - 10), Math.round(100 / slices)].forEach(x => pool.add(\`\${x}%\`));
        choices = shuf([...pool].slice(0, 4));
      } else {
        prompt = \`Spinner has \${slices} equal sections (\${green} green). What is P(green) in simplest form?\`; ans = \`\${green / gdiv}/\${slices / gdiv}\`;
        const pool = new Set([ans]); [\`\${(slices - green) / gcd(slices - green, slices)}/\${slices / gcd(slices - green, slices)}\`, \`1/\${slices}\`, \`\${Math.min(slices - 1, green + 1)}/\${slices}\`, \`\${Math.max(1, green - 1)}/\${slices}\`].forEach(x => { if (pool.size < 4) pool.add(x); });
        choices = shuf([...pool]);
      }
    } else {
      const cats = ["Owls", "Foxes", "Bears", "Deer"], vals = cats.map(() => rand(2, 10));
      const maxV = Math.max(...vals), minV = Math.min(...vals), tot = vals.reduce((a, b) => a + b, 0);
      const bars = cats.map((c, i) => { const h = vals[i] * 18, x = 35 + i * 65, y = 215 - h; return \`<rect x="\${x}" y="\${y}" width="42" height="\${h}" rx="6" fill="\${i % 2 ? "#6fd04a" : "#0f3d2a"}"/><text x="\${x + 21}" y="\${y - 6}" text-anchor="middle" font-size="14" font-weight="700" fill="#14261a">\${vals[i]}</text><text x="\${x + 21}" y="236" text-anchor="middle" font-size="13" font-weight="600" fill="#4b5f51">\${c}</text>\`; }).join("");
      visual = \`<svg viewBox="0 0 310 255"><line x1="20" y1="215" x2="295" y2="215" stroke="#0f3d2a" stroke-width="2.5"/>\${bars}</svg>\`;
      if (Math.random() < 0.5) { prompt = "How many MORE animals are in the tallest bar than the shortest bar?"; ans = String(maxV - minV); const pool = new Set([ans]); [maxV + minV, maxV, maxV - minV + 1, Math.max(0, maxV - minV - 1), minV].forEach(x => { if (pool.size < 4) pool.add(String(x)); }); choices = shuf([...pool]); }
      else { prompt = "How many forest animals were counted in ALL?"; ans = String(tot); const pool = new Set([ans]); [tot + 2, tot - 2, tot + 4, Math.max(1, tot - 3)].forEach(x => { if (pool.size < 4) pool.add(String(x)); }); choices = shuf([...pool]); }
    }
    const bd = document.getElementById("stage-body");
    bd.innerHTML = \`<div class="geo-wrap"><div class="svg-box">\${visual}</div><div style="display:flex;flex-direction:column;gap:12px"><div style="font-size:20px;font-weight:700">\${esc(prompt)}</div><div class="choices">\${choices.map(c => \`<button type="button" class="chbtn" data-v="\${esc(c)}">\${esc(c)}</button>\`).join("")}</div><div class="fb" id="d-fb"></div><div id="d-next" style="display:none"><button type="button" class="btn pri" id="d-next-btn">Next Data Lab →</button></div></div></div>\`;
    const sb = document.getElementById("spin-btn");
    if (sb) sb.addEventListener("click", () => { rot += 720 + rand(40, 340); document.getElementById("spin-wheel").style.transform = \`rotate(\${rot}deg)\`; beep(660, 0.08); });
    bd.querySelectorAll(".chbtn").forEach(btn => btn.addEventListener("click", () => {
      if (locked) return; locked = true; sessionTotal++;
      const ok = btn.dataset.v === ans;
      bd.querySelectorAll(".chbtn").forEach(b => { b.disabled = true; if (b.dataset.v === ans) b.classList.add("ok"); else if (b === btn) b.classList.add("bad"); });
      const fb = document.getElementById("d-fb");
      if (ok) { sessionCorrect++; streak++; score += 120 + streak * 20; sfxOk(streak); award(40, "Data Detective"); fb.className = "fb show ok"; fb.textContent = \`✓ Correct! The answer is \${ans}.\`; }
      else { streak = 0; sfxBad(); renderProfile(); fb.className = "fb show bad"; fb.textContent = \`✗ The right answer is \${ans}.\`; }
      document.getElementById("d-next").style.display = "block"; document.getElementById("d-next-btn").onclick = renderDataSpinner;
    }));
  }

  function renderBalance() {
    document.getElementById("hud-extra").style.display = "none";
    document.getElementById("stage-title").textContent = \`⚖️ Balance Scale & Patterns (Level \${grade} · PFA)\`;
    let leftTxt = "", rightTxt = "", xVal = 0, prompt = "";
    if (grade === 1) { const a = rand(2, 9); xVal = rand(2, 10); leftTxt = \`? + \${a}\`; rightTxt = \`\${a + xVal}\`; prompt = "Find the missing number (?) to balance the scale!"; }
    else if (grade === 2) { const a = rand(10, 35); xVal = rand(5, 25); leftTxt = \`? + \${a}\`; rightTxt = \`\${a + xVal}\`; prompt = "Which weight (?) makes both pans equal?"; }
    else if (grade === 3) { const k = rand(3, 9); xVal = rand(2, 10); leftTxt = \`\${k} × ?\`; rightTxt = \`\${k * xVal}\`; prompt = "Find the missing factor (?) to balance the scale!"; }
    else if (grade === 4) { const d = rand(3, 9), s = rand(4, 20); xVal = s + 3 * d; leftTxt = \`\${s}, \${s + d}, \${s + 2 * d}, ?\`; rightTxt = \`Rule: +\${d}\`; prompt = "Drop the next number (?) in this growing pattern!"; }
    else if (grade === 5) { const a = rand(6, 24); xVal = rand(4, 18); leftTxt = \`n + \${a}\`; rightTxt = \`\${a + xVal}\`; prompt = \`Solve for n: n + \${a} = \${a + xVal}\`; }
    else { const t = pick(["mul", "sub", "add"]); if (t === "mul") { const k = rand(3, 9); xVal = rand(3, 12); leftTxt = \`\${k}x\`; rightTxt = \`\${k * xVal}\`; prompt = \`Solve for x: \${k}x = \${k * xVal}\`; } else if (t === "sub") { const a = rand(5, 19); xVal = rand(a + 2, a + 20); leftTxt = \`x − \${a}\`; rightTxt = \`\${xVal - a}\`; prompt = \`Solve for x: x − \${a} = \${xVal - a}\`; } else { const a = rand(7, 25); xVal = rand(4, 24); leftTxt = \`x + \${a}\`; rightTxt = \`\${xVal + a}\`; prompt = \`Solve for x: x + \${a} = \${xVal + a}\`; } }
    const pool = new Set([xVal]); [xVal + 1, xVal - 1, xVal + 2, xVal + 3, Math.max(1, xVal - 2), xVal + 5].forEach(v => { if (pool.size < 4 && v > 0) pool.add(v); });
    const choices = shuf([...pool]);
    let locked = false;
    const bd = document.getElementById("stage-body");
    bd.innerHTML = \`<div class="geo-wrap"><div class="svg-box"><svg viewBox="0 0 400 240"><polygon points="175,220 225,220 200,96" fill="#a47548" stroke="#0f3d2a" stroke-width="3"/><rect x="120" y="218" width="160" height="14" rx="6" fill="#0f3d2a"/><g class="beam-g" id="bal-beam" style="transform:rotate(-8deg)"><line x1="65" y1="92" x2="335" y2="92" stroke="#0f3d2a" stroke-width="8" stroke-linecap="round"/><line x1="85" y1="92" x2="85" y2="145" stroke="#a47548" stroke-width="3"/><line x1="315" y1="92" x2="315" y2="145" stroke="#a47548" stroke-width="3"/><rect x="28" y="142" width="114" height="36" rx="10" fill="#e3ec86" stroke="#0f3d2a" stroke-width="3"/><text x="85" y="166" text-anchor="middle" font-size="16" font-weight="700" fill="#14261a">\${esc(leftTxt)}</text><rect x="258" y="142" width="114" height="36" rx="10" fill="#a9e696" stroke="#0f3d2a" stroke-width="3"/><text x="315" y="166" text-anchor="middle" font-size="16" font-weight="700" fill="#14261a">\${esc(rightTxt)}</text></g><circle cx="200" cy="92" r="9" fill="#ff7a4d" stroke="#0f3d2a" stroke-width="3"/></svg></div><div style="display:flex;flex-direction:column;gap:12px"><div style="font-size:20px;font-weight:700">\${esc(prompt)}</div><div class="choices">\${choices.map(c => \`<button type="button" class="chbtn" data-v="\${c}">Weight: \${c}</button>\`).join("")}</div><div class="fb" id="b-fb"></div><div id="b-next" style="display:none"><button type="button" class="btn pri" id="b-next-btn">Next Scale →</button></div></div></div>\`;
    bd.querySelectorAll(".chbtn").forEach(btn => btn.addEventListener("click", () => {
      if (locked) return; locked = true; sessionTotal++;
      const picked = +btn.dataset.v, ok = picked === xVal;
      bd.querySelectorAll(".chbtn").forEach(b => { b.disabled = true; if (+b.dataset.v === xVal) b.classList.add("ok"); else if (b === btn) b.classList.add("bad"); });
      const beam = document.getElementById("bal-beam"), fb = document.getElementById("b-fb");
      if (ok) { beam.style.transform = "rotate(0deg)"; sessionCorrect++; streak++; score += 130 + streak * 25; sfxOk(streak); award(45, "Scale Balancer"); fb.className = "fb show ok"; fb.textContent = \`⚖️ Balanced! \${xVal} levels both pans!\`; }
      else { beam.style.transform = picked > xVal ? "rotate(-13deg)" : "rotate(11deg)"; streak = 0; sfxBad(); renderProfile(); fb.className = "fb show bad"; fb.textContent = \`✗ \${picked} tipped the scale! Balancing value: \${xVal}.\`; }
      document.getElementById("b-next").style.display = "block"; document.getElementById("b-next-btn").onclick = renderBalance;
    }));
  }

  // ---- Main Launch & Controls
  function launch() {
    stopTimer();
    syncSolMeta();
    renderProfile();
    if (["quest", "sprint", "boss"].includes(activeGame)) startSolGame(activeGame);
    else if (activeGame === "memory") renderMemory();
    else if (activeGame === "target") renderTarget();
    else if (activeGame === "coord") renderCoordOrGeo();
    else if (activeGame === "data") renderDataSpinner();
    else if (activeGame === "balance") renderBalance();
  }

  document.querySelectorAll(".gbtn").forEach(b => b.addEventListener("click", () => {
    grade = +b.dataset.g;
    document.querySelectorAll(".gbtn").forEach(x => x.setAttribute("aria-pressed", String(+x.dataset.g === grade)));
    solSearch.value = "";
    populateStandards(false);
    launch();
  }));
  document.querySelectorAll(".spill").forEach(b => b.addEventListener("click", () => {
    strandFilter = b.dataset.s;
    document.querySelectorAll(".spill").forEach(x => x.setAttribute("aria-pressed", String(x.dataset.s === strandFilter)));
    populateStandards(true);
    launch();
  }));
  document.querySelectorAll("#lvl-seg button").forEach(b => b.addEventListener("click", () => {
    level = +b.dataset.lv;
    document.querySelectorAll("#lvl-seg button").forEach(x => x.setAttribute("aria-pressed", String(+x.dataset.lv === level)));
    launch();
  }));
  solSearch.addEventListener("input", () => populateStandards(true));
  solSelect.addEventListener("change", () => { activeCode = solSelect.value; launch(); });
  document.getElementById("btn-rand-sol").addEventListener("click", () => {
    const opts = [...solSelect.options];
    if (!opts.length) return;
    activeCode = pick(opts).value;
    solSelect.value = activeCode;
    launch();
  });
  document.querySelectorAll(".gcard").forEach(b => b.addEventListener("click", () => {
    activeGame = b.dataset.game;
    document.querySelectorAll(".gcard").forEach(x => x.setAttribute("aria-pressed", String(x.dataset.game === activeGame)));
    launch();
  }));
  document.getElementById("btn-new-round").addEventListener("click", launch);
  document.getElementById("btn-mute").addEventListener("click", e => {
    muted = !muted; try { localStorage.setItem(MUTE_KEY, muted ? "1" : "0"); } catch (_) {}
    e.target.textContent = muted ? "🔇 Muted" : "🔊 Sound";
  });
  document.getElementById("btn-mute").textContent = muted ? "🔇 Muted" : "🔊 Sound";

  // Teacher email report
  function getSavedTeacher() { try { return (localStorage.getItem(TEACHER_KEY) || "").trim(); } catch (e) { return ""; } }
  function isSoftCoded() { try { return localStorage.getItem(LOCKED_KEY) === "1" && !!getSavedTeacher(); } catch (e) { return false; } }
  const teaIn = document.getElementById("g-tea");
  if (isSoftCoded()) teaIn.style.display = "none"; else teaIn.value = getSavedTeacher();
  function sendReport(kind) {
    const msg = document.getElementById("g-mail-msg"), stu = (document.getElementById("g-stu").value || "").trim() || "Student";
    let to = getSavedTeacher();
    if (!isSoftCoded()) {
      to = teaIn.value.trim();
      if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(to)) { msg.textContent = "Please enter a valid teacher email address first."; teaIn.focus(); return; }
      try { localStorage.setItem(TEACHER_KEY, to); } catch (e) {}
    }
    const pct = sessionTotal ? Math.round((sessionCorrect / sessionTotal) * 100) : 100;
    const p = loadProfile(), obj = currentSolObj();
    const resultJson = JSON.stringify({
      source: "games-hub", gameMode: activeGame, student: stu, grade, solCode: obj ? obj.c : "", treeLeafId: obj ? codeToStem(obj.c) : "",
      level, step: level, score, correct: sessionCorrect, total: sessionTotal, percent: pct, bestStreak: p.bestStreak, totalXp: p.xp,
      suggestedTreeState: pct >= 80 ? Math.min(3, Math.max(1, level)) : 0, submittedAt: new Date().toISOString()
    });
    const subj = \`[VA Math SOL] [\${stu}] Level \${grade} · \${obj ? obj.c : activeGame} (Game: \${activeGame}, Step \${level}) — \${score} pts (\${pct}%)\`;
    const body = ["Hi,", "", \`Student: \${stu}\`, \`Activity: Math Forest Games — Level \${grade} · \${obj ? obj.c + " (" + obj.t + ")" : activeGame} (\${activeGame})\`, \`Step: \${level} | Score: \${score} pts | Accuracy: \${sessionCorrect}/\${sessionTotal} (\${pct}%)\`, \`Forest XP: \${p.xp} (\${rankFor(p.xp)})\`, "", "--- SOL_RESULT_JSON ---", resultJson, "--- END_SOL_RESULT_JSON ---"].join("\\n");
    const urls = {
      gmail: \`https://mail.google.com/mail/?view=cm&fs=1&to=\${encodeURIComponent(to)}&su=\${encodeURIComponent(subj)}&body=\${encodeURIComponent(body)}\`,
      outlook: \`https://outlook.office.com/mail/deeplink/compose?to=\${encodeURIComponent(to)}&su=\${encodeURIComponent(subj)}&body=\${encodeURIComponent(body)}\`,
      mailto: \`mailto:\${encodeURIComponent(to)}?subject=\${encodeURIComponent(subj)}&body=\${encodeURIComponent(body)}\`
    };
    if (kind === "mailto") location.href = urls.mailto; else window.open(urls[kind], "_blank", "noopener");
    msg.textContent = "Opened pre-filled game report email with SOL_RESULT_JSON!";
  }
  document.getElementById("g-send-gmail").addEventListener("click", () => sendReport("gmail"));
  document.getElementById("g-send-outlook").addEventListener("click", () => sendReport("outlook"));
  document.getElementById("g-send-mailto").addEventListener("click", () => sendReport("mailto"));

  const hm = (location.hash || "").match(/(?:level|grade)-([1-6])/);
  if (hm) { grade = +hm[1]; document.querySelectorAll(".gbtn").forEach(x => x.setAttribute("aria-pressed", String(+x.dataset.g === grade))); }
  populateStandards(false);
  launch();
})();
</script>
</body>
</html>`;

const outPath = path.join(repoRoot, "games.html");
fs.writeFileSync(outPath, html, "utf8");
console.log(`Wrote ${outPath} (${(html.length / 1024).toFixed(1)} KB) — ${totalCodes} SOL standards, ${totalProblems} exact problems embedded!`);
