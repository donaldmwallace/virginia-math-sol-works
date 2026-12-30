/* Play-as-Game Overlay — Grow-Your-Tree Quest, 60s Lightning Sprint & 3-Heart Boss Battle
 * Powers all 456 Virginia 2023 Math SOL standards across Grades 1–6.
 * Connects directly to Skill Trees (localStorage['skill-trees-v1']), Shared XP Profile, and Private Teacher Email.
 */
(function () {
  "use strict";
  if (typeof document === "undefined" || window.__VA_GAME_MODE_INIT) return;
  window.__VA_GAME_MODE_INIT = true;

  const TREE_KEY = "skill-trees-v1";
  const PROFILE_KEY = "va_math_game_profile_v1";
  const MUTE_KEY = "va_math_game_muted";

  // Multi-leaf stem counts from skill-trees.html so SOL codes like 6.MG.1.b update all matching sub-leaves
  const MULTI_STEMS = {
    "1.MG.1a": 3, "1.PS.1g": 2,
    "2.NS.3e": 3, "2.MG.1a": 3, "2.MG.1b": 3, "2.PS.1e": 2,
    "3.NS.3a": 3, "3.MG.1b": 3, "3.MG.2a": 2, "3.MG.2b": 3, "3.MG.3c": 3, "3.PS.1e": 5,
    "4.CE.2g": 3, "4.MG.1a": 3, "4.MG.1b": 3, "4.MG.1d": 3, "4.MG.2a": 3, "4.MG.5d": 4, "4.PS.1d": 5,
    "5.CE.3b": 3, "5.MG.1a": 3, "5.MG.1b": 3, "5.MG.1c": 3, "5.PS.1e": 5,
    "6.MG.1b": 3
  };

  const BOSSES = {
    NS:  { name: "Acorn Owl",    title: "Keeper of Numbers",   emoji: "🦉", accent: "#2b6cb0" },
    CE:  { name: "Timber Fox",   title: "Master of Operations", emoji: "🦊", accent: "#c05621" },
    MG:  { name: "Compass Bear", title: "Warden of Shapes",     emoji: "🐻", accent: "#2f855a" },
    PS:  { name: "Spinner Stag", title: "Oracle of Data",       emoji: "🦌", accent: "#975a16" },
    PFA: { name: "Balance Lynx", title: "Guardian of Patterns", emoji: "🐱", accent: "#b83280" }
  };

  const style = document.createElement("style");
  style.textContent = `
.btn.game-btn {
  background: linear-gradient(135deg, #0f3d2a 0%, #1b6343 100%);
  border-color: #0f3d2a; color: #fff; font-weight: 700;
  display: inline-flex; align-items: center; gap: 6px;
}
.btn.game-btn:hover:not(:disabled) { filter: brightness(1.08); border-color: #0f3d2a; }
#vag-overlay {
  position: fixed; inset: 0; z-index: 9500; display: none;
  background: rgba(11, 29, 20, 0.72); backdrop-filter: blur(4px);
  align-items: center; justify-content: center; padding: 14px;
  font-family: var(--ui, system-ui, sans-serif);
}
#vag-overlay.open { display: flex; }
.vag-card {
  width: min(760px, 100%); max-height: calc(100vh - 28px); overflow-y: auto;
  background: #faf8f2; color: #14261a; border-radius: 18px;
  box-shadow: 0 24px 64px rgba(0, 0, 0, 0.42); border: 2px solid #d5dfd3;
  display: flex; flex-direction: column; position: relative;
}
.vag-top {
  background: #0f3d2a; color: #fff; padding: 14px 18px;
  display: flex; align-items: center; gap: 10px; flex-wrap: wrap;
  border-radius: 16px 16px 0 0;
}
.vag-badge {
  background: rgba(255,255,255,0.14); color: #e3ec86; font-size: 12px; font-weight: 700;
  padding: 4px 10px; border-radius: 999px; letter-spacing: 0.04em;
}
.vag-top h2 { margin: 0; font-size: 18px; line-height: 1.2; flex: 1; min-width: 180px; }
.vag-iconbtn {
  border: 1px solid rgba(255,255,255,0.28); background: rgba(255,255,255,0.08); color: #fff;
  border-radius: 9px; padding: 5px 10px; font: inherit; font-size: 13px; font-weight: 600; cursor: pointer;
}
.vag-iconbtn:hover { background: rgba(255,255,255,0.18); }
.vag-body { padding: 18px 20px 22px; display: flex; flex-direction: column; gap: 14px; }
.vag-modes { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 12px; }
.vag-mode {
  text-align: left; border: 2px solid #d5dfd3; background: #fff; color: #14261a;
  border-radius: 14px; padding: 14px; cursor: pointer; display: flex; flex-direction: column; gap: 6px;
  transition: transform 0.12s, border-color 0.12s, box-shadow 0.12s;
}
.vag-mode:hover { transform: translateY(-2px); border-color: #0f3d2a; box-shadow: 0 8px 20px rgba(15,61,42,0.12); }
.vag-mode b { font-size: 16px; display: flex; align-items: center; gap: 7px; }
.vag-mode span { font-size: 13px; color: #4b5f51; line-height: 1.38; }
.vag-mode .vag-tag { font-size: 11.5px; font-weight: 700; color: #0f3d2a; background: #e6f4ea; padding: 2px 8px; border-radius: 999px; align-self: flex-start; margin-top: 2px; }
.vag-hud {
  display: flex; flex-wrap: wrap; align-items: center; gap: 10px 14px;
  background: #fff; border: 1.5px solid #d5dfd3; border-radius: 12px; padding: 10px 14px;
}
.vag-stat { display: flex; flex-direction: column; gap: 1px; }
.vag-stat small { font-size: 10.5px; text-transform: uppercase; letter-spacing: 0.06em; color: #5b6e60; font-weight: 700; }
.vag-stat strong { font-size: 16px; font-variant-numeric: tabular-nums; color: #14261a; }
.vag-hearts { font-size: 18px; letter-spacing: 2px; }
.vag-streak { background: #fff3cd; color: #8a5300; font-weight: 700; font-size: 13px; padding: 4px 10px; border-radius: 999px; }
.vag-prog { height: 8px; background: #e3e9e2; border-radius: 999px; overflow: hidden; width: 100%; }
.vag-prog > div { height: 100%; background: linear-gradient(90deg, #ff7a4d, #e3ec86, #2f9e44); transition: width 0.25s ease; }
.vag-boss {
  display: flex; align-items: center; gap: 12px; background: #fff;
  border: 1.5px solid #d5dfd3; border-radius: 12px; padding: 10px 14px;
}
.vag-boss-ico { font-size: 32px; line-height: 1; }
.vag-boss-info { flex: 1; min-width: 0; }
.vag-boss-info b { font-size: 15px; display: block; }
.vag-boss-info small { color: #5b6e60; font-size: 12px; }
.vag-boss-bar { height: 10px; background: #f3d7d2; border-radius: 999px; overflow: hidden; margin-top: 5px; }
.vag-boss-bar > div { height: 100%; background: #c53030; transition: width 0.25s ease; }
.vag-qbox {
  background: #fff; border: 1.5px solid #d5dfd3; border-radius: 14px; padding: 18px 20px;
  display: flex; flex-direction: column; gap: 12px;
}
.vag-qmeta { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; font-size: 12.5px; color: #5b6e60; font-weight: 600; }
.vag-qtext { font-size: 20px; line-height: 1.4; font-weight: 700; color: #14261a; }
.vag-choices { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
@media (max-width: 560px) { .vag-choices { grid-template-columns: 1fr; } }
.vag-ch {
  border: 2px solid #cfd9ce; background: #faf8f2; color: #14261a;
  border-radius: 12px; padding: 13px 14px; font: inherit; font-size: 16px; font-weight: 700;
  text-align: left; cursor: pointer; transition: transform 0.08s, border-color 0.1s, background 0.1s;
}
.vag-ch:hover:not(:disabled) { border-color: #0f3d2a; background: #eef5ef; transform: translateY(-1px); }
.vag-ch.ok { background: #d3f9d8; border-color: #2f9e44; color: #0f3d2a; }
.vag-ch.bad { background: #ffe3e3; border-color: #c92a2a; color: #7f1d1d; }
.vag-ch:disabled { cursor: default; }
.vag-type-row { display: flex; gap: 8px; flex-wrap: wrap; align-items: center; }
.vag-input {
  flex: 1; min-width: 180px; padding: 11px 14px; font: inherit; font-size: 17px; font-weight: 700;
  border: 2px solid #b9c8b8; border-radius: 11px; background: #fff; color: #14261a;
}
.vag-input:focus { outline: none; border-color: #0f3d2a; }
.vag-btn {
  border: 1.5px solid #cfd9ce; background: #fff; color: #14261a;
  border-radius: 10px; padding: 9px 15px; font: inherit; font-size: 14px; font-weight: 700; cursor: pointer;
  display: inline-flex; align-items: center; justify-content: center; gap: 6px; text-decoration: none;
}
.vag-btn:hover:not(:disabled) { border-color: #0f3d2a; }
.vag-btn.pri { background: #0f3d2a; border-color: #0f3d2a; color: #fff; }
.vag-btn.pri:hover:not(:disabled) { background: #19563c; }
.vag-btn.send { background: #15803d; border-color: #15803d; color: #fff; }
.vag-btn.sm { padding: 5px 10px; font-size: 12.5px; }
.vag-fb {
  border-radius: 10px; padding: 10px 13px; font-size: 14px; font-weight: 600; display: none;
}
.vag-fb.show { display: block; }
.vag-fb.ok { background: #d3f9d8; color: #0f3d2a; border: 1px solid #8ce99a; }
.vag-fb.bad { background: #ffe3e3; color: #7f1d1d; border: 1px solid #ffa8a8; }
.vag-summary {
  background: #fff; border: 1.5px solid #d5dfd3; border-radius: 14px; padding: 18px 20px;
  display: flex; flex-direction: column; gap: 12px;
}
.vag-sum-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); gap: 10px; }
.vag-sum-tile { background: #f4f7f3; border-radius: 10px; padding: 10px; text-align: center; }
.vag-sum-tile small { display: block; font-size: 11px; text-transform: uppercase; letter-spacing: 0.05em; color: #5b6e60; font-weight: 700; }
.vag-sum-tile strong { font-size: 21px; color: #0f3d2a; }
.vag-leaf-note {
  display: flex; align-items: center; gap: 10px; background: #0f3d2a; color: #fff;
  padding: 11px 14px; border-radius: 12px; font-size: 14px;
}
.vag-email-box {
  background: #f4f7f3; border: 1px solid #d5dfd3; border-radius: 12px; padding: 12px 14px;
  display: flex; flex-direction: column; gap: 8px;
}
.vag-email-row { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
.vag-confetti { position: fixed; inset: 0; pointer-events: none; z-index: 9600; }
@media print { #vag-overlay, .vag-confetti { display: none !important; } }
`;
  document.head.appendChild(style);

  // ---- Audio synth (offline chimes)
  let audioCtx = null;
  let muted = false;
  try { muted = localStorage.getItem(MUTE_KEY) === "1"; } catch (e) {}
  function beep(freq, dur, type = "triangle", gain = 0.12, delay = 0) {
    if (muted) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === "suspended") audioCtx.resume().catch(() => {});
      const t0 = audioCtx.currentTime + delay;
      const osc = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, t0);
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(gain, t0 + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      osc.connect(g); g.connect(audioCtx.destination);
      osc.start(t0); osc.stop(t0 + dur + 0.02);
    } catch (e) {}
  }
  function playOk(streak) {
    const base = 523.25 * Math.pow(1.06, Math.min(streak, 8));
    beep(base, 0.14, "triangle", 0.13, 0);
    beep(base * 1.25, 0.18, "triangle", 0.11, 0.07);
  }
  function playBad() {
    beep(210, 0.15, "sawtooth", 0.07, 0);
    beep(175, 0.2, "sawtooth", 0.06, 0.09);
  }
  function playWin() {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => beep(f, 0.24, "triangle", 0.13, i * 0.09));
  }

  // ---- Confetti burst
  function launchConfetti() {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const c = document.createElement("canvas");
    c.className = "vag-confetti";
    c.width = window.innerWidth;
    c.height = window.innerHeight;
    document.body.appendChild(c);
    const ctx = c.getContext("2d");
    const colors = ["#6fd04a", "#e3ec86", "#ff7a4d", "#0f3d2a", "#ffd43b", "#38bdf8"];
    const parts = Array.from({ length: 72 }, () => ({
      x: c.width * (0.2 + Math.random() * 0.6),
      y: c.height * 0.35,
      vx: (Math.random() - 0.5) * 12,
      vy: -5 - Math.random() * 9,
      sz: 6 + Math.random() * 6,
      rot: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 0.25,
      col: colors[Math.floor(Math.random() * colors.length)]
    }));
    let frames = 0;
    function tick() {
      frames++;
      ctx.clearRect(0, 0, c.width, c.height);
      for (const p of parts) {
        p.x += p.vx; p.y += p.vy; p.vy += 0.32; p.rot += p.vr;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot);
        ctx.fillStyle = p.col;
        ctx.fillRect(-p.sz / 2, -p.sz / 3, p.sz, p.sz * 0.66);
        ctx.restore();
      }
      if (frames < 95) requestAnimationFrame(tick);
      else c.remove();
    }
    requestAnimationFrame(tick);
  }

  // ---- Skill Tree + XP Profile helpers
  function codeToTreeStem(code) {
    return String(code || "").replace(/^(\d+\.[A-Z]+\.\d+)\.([a-z])(?:\.(\d+))?$/i, (_, base, ch, sub) => base + ch.toLowerCase() + (sub || ""));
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
  function updateSkillTree(code, stateVal) {
    try {
      const stem = codeToTreeStem(code);
      if (!stem) return 0;
      const st = loadTreeObj();
      const multi = MULTI_STEMS[stem];
      const ids = multi ? Array.from({ length: multi }, (_, i) => stem + (i + 1)) : [stem];
      if (stateVal > 0) {
        for (const id of ids) {
          st[id] = Math.max(Number(st[id]) || 0, stateVal);
        }
        st._v = 4;
        localStorage.setItem(TREE_KEY, JSON.stringify(st));
        try {
          if (window.parent && window.parent !== window) {
            window.parent.postMessage({ type: "va-tree-updated", code, treeState: st[ids[0]] }, "*");
          }
        } catch (e2) {}
      }
      return Number(st[ids[0]]) || 0;
    } catch (e) { return stateVal; }
  }
  function loadProfile() {
    try {
      const p = JSON.parse(localStorage.getItem(PROFILE_KEY) || "null");
      if (p && typeof p === "object") return { xp: 0, gamesPlayed: 0, bestStreak: 0, bossesDefeated: 0, sprints: {}, badges: [], ...p };
    } catch (e) {}
    return { xp: 0, gamesPlayed: 0, bestStreak: 0, bossesDefeated: 0, sprints: {}, badges: [] };
  }
  function recordGameProfile({ code, mode, xpGain, bestStreak, wonBoss, sprintScore }) {
    const p = loadProfile();
    p.xp += xpGain;
    p.gamesPlayed += 1;
    p.bestStreak = Math.max(p.bestStreak, bestStreak);
    if (wonBoss) p.bossesDefeated += 1;
    if (mode === "sprint" && sprintScore > (p.sprints[code] || 0)) p.sprints[code] = sprintScore;
    const addBadge = b => { if (!p.badges.includes(b)) p.badges.push(b); };
    if (p.gamesPlayed >= 1) addBadge("First Sprout");
    if (bestStreak >= 5) addBadge("5x Streak");
    if (wonBoss) addBadge("Guardian Challenger");
    if (p.xp >= 500) addBadge("Grove Keeper");
    try { localStorage.setItem(PROFILE_KEY, JSON.stringify(p)); } catch (e) {}
    return p;
  }

  // ---- Math equivalence & smart distractors
  function escHtml(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
  }
  function parseNumVal(str) {
    const s = String(str || "").trim().replace(/,/g, "").replace(/^\$/, "").replace(/−/g, "-");
    if (/^-?\d+(\.\d+)?%$/.test(s)) return parseFloat(s) / 100;
    const mix = s.match(/^(-?\d+)\s+(\d+)\s*\/\s*(\d+)$/);
    if (mix && +mix[3]) {
      const sign = mix[1].startsWith("-") ? -1 : 1;
      return sign * (Math.abs(+mix[1]) + (+mix[2] / +mix[3]));
    }
    const frac = s.match(/^(-?\d+)\s*\/\s*(\d+)$/);
    if (frac && +frac[2]) return +frac[1] / +frac[2];
    if (/^-?\d+(\.\d+)?$/.test(s)) return parseFloat(s);
    return null;
  }
  function normAns(str) {
    return String(str || "").trim().toLowerCase()
      .replace(/[−–—]/g, "-")
      .replace(/\s+/g, " ")
      .replace(/,/g, "")
      .replace(/\.0+$/, "");
  }
  function answersMatch(user, expected) {
    const u = normAns(user), e = normAns(expected);
    if (!u) return false;
    if (u === e) return true;
    const nu = parseNumVal(user), ne = parseNumVal(expected);
    if (nu !== null && ne !== null && Math.abs(nu - ne) < 1e-6) return true;
    // Strip trailing unit words if exact number matches expected with unit? Only if expected starts with number and user matches exact text
    return false;
  }
  function isOpenEnded(item) {
    const a = String((item && item.a) || "").trim();
    if (!a || a.length > 52) return true;
    if (/answers? vary|sample|student|model|explain|draw|sketch|depends/i.test(a)) return true;
    return false;
  }
  function buildDistractors(targetAns, siblingPool) {
    const out = [targetAns];
    const seen = new Set([normAns(targetAns)]);
    const tryAdd = cand => {
      const s = String(cand || "").trim();
      const k = normAns(s);
      if (!s || s.length > 56 || seen.has(k)) return false;
      seen.add(k);
      out.push(s);
      return true;
    };
    // 1. Pull real sibling answers from other versions of the exact same SOL standard first!
    const shuffledSibs = siblingPool.slice().sort(() => Math.random() - 0.5);
    for (const s of shuffledSibs) {
      if (out.length >= 4) break;
      tryAdd(s);
    }
    // 2. Numeric / fraction / percent perturbations if still < 4
    const clean = String(targetAns).trim();
    const frac = clean.match(/^(-?\d+)\s*\/\s*(\d+)$/);
    if (frac && out.length < 4) {
      const n = +frac[1], d = +frac[2];
      [
        `${n + 1}/${d}`, `${Math.max(1, n - 1)}/${d}`, `${n}/${d + 1}`,
        `${d}/${Math.max(1, Math.abs(n))}`, `${n + 2}/${d}`
      ].forEach(c => { if (out.length < 4) tryAdd(c); });
    }
    const pct = clean.match(/^(-?\d+(?:\.\d+)?)%$/);
    if (pct && out.length < 4) {
      const v = parseFloat(pct[1]);
      [v + 10, Math.max(1, v - 10), v + 5, Math.max(1, 100 - v)].forEach(x => {
        if (out.length < 4) tryAdd(`${Number.isInteger(x) ? x : x.toFixed(1)}%`);
      });
    }
    const numMatch = clean.match(/^(\$?)(-?\d+(?:,\d{3})*(?:\.\d+)?)(.*)$/);
    if (numMatch && out.length < 4) {
      const pre = numMatch[1], rawNum = numMatch[2].replace(/,/g, ""), suf = numMatch[3];
      const v = parseFloat(rawNum);
      const decs = (rawNum.split(".")[1] || "").length;
      const step = decs > 0 ? Math.pow(10, -decs) : (Math.abs(v) >= 100 ? 10 : 1);
      const deltas = [step, -step, step * 2, step * 5, -step * 2, step * 10];
      for (const dl of deltas) {
        if (out.length >= 4) break;
        const nv = v + dl;
        if (v >= 0 && nv < 0) continue;
        const fmt = decs > 0 ? nv.toFixed(decs) : String(Math.round(nv));
        tryAdd(pre + fmt + suf);
      }
    }
    // Comparison symbols fallback
    if (/^[<>=≠]$/.test(clean) && out.length < 4) {
      ["<", "=", ">", "≠"].forEach(s => { if (out.length < 4) tryAdd(s); });
    }
    return out.sort(() => Math.random() - 0.5);
  }

  // ---- Build problem deck directly from live G1..G6 engine
  function fetchDeck(bridge, code, level, startVer, countNeeded) {
    const eng = bridge.getEngine();
    const gradable = [];
    const openCards = [];
    const sibAnswers = [];
    const seenQ = new Set();
    let v = startVer;
    for (let batch = 0; batch < 10 && (gradable.length < countNeeded || sibAnswers.length < 12); batch++) {
      let res;
      try { res = eng.makeVersion(code, v++); } catch (e) { break; }
      const list = (res && res.plain && res.plain[level]) || [];
      for (const it of list) {
        const q = String(it.q || "").trim();
        const a = String(it.a || "").trim();
        if (!q || !a) continue;
        if (!isOpenEnded(it)) sibAnswers.push(a);
        const key = q + "|" + a;
        if (seenQ.has(key)) continue;
        seenQ.add(key);
        if (isOpenEnded(it)) openCards.push({ q, a, note: it.note || "", open: true });
        else gradable.push({ q, a, note: it.note || "", open: false });
      }
    }
    const items = gradable.length ? gradable : openCards;
    return { items, sibAnswers, nextVer: v };
  }

  // ---- DOM Overlay
  const overlay = document.createElement("div");
  overlay.id = "vag-overlay";
  overlay.setAttribute("role", "dialog");
  overlay.setAttribute("aria-modal", "true");
  overlay.setAttribute("aria-label", "Math Game Mode");
  overlay.innerHTML = `<div class="vag-card" id="vag-card"></div>`;
  document.body.appendChild(overlay);

  let session = null;
  let timerId = null;

  function stopTimer() {
    if (timerId) { clearInterval(timerId); timerId = null; }
  }
  function closeGame() {
    stopTimer();
    overlay.classList.remove("open");
    session = null;
  }
  overlay.addEventListener("click", e => { if (e.target === overlay) closeGame(); });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && overlay.classList.contains("open")) closeGame();
  });

  function renderTopBar(title, badge) {
    return `<div class="vag-top">` +
      `<span class="vag-badge">${escHtml(badge)}</span>` +
      `<h2>${escHtml(title)}</h2>` +
      `<button type="button" class="vag-iconbtn" id="vag-mute" title="Toggle sound">${muted ? "🔇 Muted" : "🔊 Sound"}</button>` +
      `<button type="button" class="vag-iconbtn" id="vag-close" aria-label="Close game">✕ Exit</button>` +
    `</div>`;
  }
  function bindTopBar() {
    const m = document.getElementById("vag-mute");
    if (m) m.addEventListener("click", () => {
      muted = !muted;
      try { localStorage.setItem(MUTE_KEY, muted ? "1" : "0"); } catch (e) {}
      m.textContent = muted ? "🔇 Muted" : "🔊 Sound";
    });
    const c = document.getElementById("vag-close");
    if (c) c.addEventListener("click", closeGame);
  }

  function openLauncher(autoMode) {
    const bridge = window.__VA_GAME_BRIDGE;
    if (!bridge) return;
    const st = bridge.getState();
    const eng = bridge.getEngine();
    const def = eng && eng.CODES && eng.CODES[st.code];
    if (!def) return;
    overlay.classList.add("open");
    if (autoMode && ["quest", "sprint", "boss"].includes(autoMode)) {
      startSession(autoMode);
      return;
    }
    const strand = (st.code.split(".")[1] || "NS");
    const boss = BOSSES[strand] || BOSSES.NS;
    const prof = loadProfile();
    const bestSprint = prof.sprints[st.code] || 0;
    const card = document.getElementById("vag-card");
    card.innerHTML =
      renderTopBar(`${st.code} — ${def.title}`, `Level ${bridge.grade} · Step ${st.level}`) +
      `<div class="vag-body">` +
        `<div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px">` +
          `<div style="font-size:14px;color:#4b5f51">Pick a game mode powered by live <b>${escHtml(st.code)}</b> problems. Winning grows your leaf on the Skill Tree!</div>` +
          `<span style="font-size:13px;font-weight:700;color:#0f3d2a;background:#e6f4ea;padding:4px 10px;border-radius:999px">⭐ ${prof.xp} XP · Best Streak: ${prof.bestStreak}</span>` +
        `</div>` +
        `<div class="vag-modes">` +
          `<button type="button" class="vag-mode" data-start="quest">` +
            `<b>🌱 Grow-Your-Tree Quest</b>` +
            `<span>Answer 6 live ${escHtml(st.code)} questions with 3 hearts. Score 80%+ to bloom this leaf to Full Leaf on your Skill Tree!</span>` +
            `<span class="vag-tag">Mastery · Blooms Skill Tree</span>` +
          `</button>` +
          `<button type="button" class="vag-mode" data-start="sprint">` +
            `<b>⚡ 60-Second Sprint</b>` +
            `<span>Race the clock through endless novel versions! Build ×2, ×3, and ×4 combo streaks for high scores.</span>` +
            `<span class="vag-tag">${bestSprint ? "Personal Best: " + bestSprint + " pts" : "Timed Arcade"}</span>` +
          `</button>` +
          `<button type="button" class="vag-mode" data-start="boss">` +
            `<b>${boss.emoji} Boss Battle: ${escHtml(boss.name)}</b>` +
            `<span>Challenge the ${escHtml(boss.title)}! Deal streak-boosted hits across 8 questions before losing your 3 hearts.</span>` +
            `<span class="vag-tag">3 Hearts · Boss HP Bar</span>` +
          `</button>` +
        `</div>` +
        `<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;padding-top:4px">` +
          `<a class="vag-btn sm" href="games.html#level-${bridge.grade}" target="_blank" rel="noopener">🎮 Open Full Strand Mini-Games Hub ↗</a>` +
          `<a class="vag-btn sm" href="skill-trees.html#level-${bridge.grade}" target="_blank" rel="noopener">🌳 View Level ${bridge.grade} Skill Tree ↗</a>` +
        `</div>` +
      `</div>`;
    bindTopBar();
    card.querySelectorAll("[data-start]").forEach(btn => {
      btn.addEventListener("click", () => startSession(btn.dataset.start));
    });
  }

  function startSession(mode) {
    stopTimer();
    const bridge = window.__VA_GAME_BRIDGE;
    const st = bridge.getState();
    const eng = bridge.getEngine();
    const def = eng.CODES[st.code];
    const strand = (st.code.split(".")[1] || "NS");
    const targetCount = mode === "quest" ? 6 : (mode === "boss" ? 8 : 30);
    const startV = Math.max(0, st.v + Math.floor(Math.random() * 7));
    const deck = fetchDeck(bridge, st.code, st.level, startV, Math.max(targetCount, 12));
    session = {
      mode,
      grade: bridge.grade,
      code: st.code,
      title: def.title,
      level: st.level,
      strand,
      boss: BOSSES[strand] || BOSSES.NS,
      items: deck.items,
      sibAnswers: deck.sibAnswers,
      nextVer: deck.nextVer,
      idx: 0,
      target: targetCount,
      hearts: 3,
      maxHearts: 3,
      bossHp: 8,
      maxBossHp: 8,
      correct: 0,
      attempted: 0,
      streak: 0,
      bestStreak: 0,
      score: 0,
      timeLeft: 60,
      inputMode: "choice", // "choice" | "type"
      locked: false,
      currentChoices: null
    };
    if (mode === "sprint") {
      timerId = setInterval(() => {
        if (!session) return stopTimer();
        session.timeLeft--;
        const tEl = document.getElementById("vag-timer");
        if (tEl) tEl.textContent = session.timeLeft + "s";
        if (session.timeLeft <= 0) {
          stopTimer();
          finishSession("Time's Up!");
        }
      }, 1000);
    }
    renderPlay();
  }

  function ensureDeckItem() {
    if (!session) return null;
    if (session.idx >= session.items.length) {
      const bridge = window.__VA_GAME_BRIDGE;
      const more = fetchDeck(bridge, session.code, session.level, session.nextVer, 12);
      session.items.push(...more.items);
      session.sibAnswers.push(...more.sibAnswers);
      session.nextVer = more.nextVer;
    }
    return session.items[session.idx] || session.items[session.idx % Math.max(1, session.items.length)];
  }

  function renderPlay() {
    if (!session) return;
    const item = ensureDeckItem();
    if (!item) { finishSession("Round Complete!"); return; }
    session.locked = false;
    const canChoice = !item.open;
    const useChoice = canChoice && session.inputMode === "choice";
    session.currentChoices = useChoice ? buildDistractors(item.a, session.sibAnswers) : null;

    const modeTitle = session.mode === "quest" ? "🌱 Grow-Your-Tree Quest"
      : session.mode === "sprint" ? "⚡ 60-Second Sprint"
      : `${session.boss.emoji} Boss Battle`;
    const heartsStr = "❤️".repeat(Math.max(0, session.hearts)) + "🤍".repeat(Math.max(0, session.maxHearts - session.hearts));
    const mult = session.streak >= 6 ? 4 : (session.streak >= 4 ? 3 : (session.streak >= 2 ? 2 : 1));
    const progPct = session.mode === "sprint"
      ? Math.round((session.timeLeft / 60) * 100)
      : Math.min(100, Math.round((session.idx / session.target) * 100));

    let bossHtml = "";
    if (session.mode === "boss") {
      const hpPct = Math.max(0, Math.round((session.bossHp / session.maxBossHp) * 100));
      bossHtml =
        `<div class="vag-boss">` +
          `<div class="vag-boss-ico">${session.boss.emoji}</div>` +
          `<div class="vag-boss-info">` +
            `<b>${escHtml(session.boss.name)} — ${escHtml(session.boss.title)}</b>` +
            `<small>Boss HP: ${session.bossHp} / ${session.maxBossHp}</small>` +
            `<div class="vag-boss-bar"><div style="width:${hpPct}%"></div></div>` +
          `</div>` +
        `</div>`;
    }

    let answerHtml = "";
    if (item.open) {
      answerHtml =
        `<div style="font-size:13.5px;color:#4b5f51">Open-response Bonus Star: solve mentally or on scratch paper, then reveal the sample answer to self-check!</div>` +
        `<div class="vag-type-row">` +
          `<button type="button" class="vag-btn pri" id="vag-reveal">Reveal Sample Answer</button>` +
        `</div>` +
        `<div id="vag-self-wrap" style="display:none;flex-direction:column;gap:8px">` +
          `<div style="background:#f4f7f3;padding:10px 12px;border-radius:10px;font-size:14px"><b>Sample answer:</b> ${escHtml(item.a)}${item.note ? `<br><small>${escHtml(item.note)}</small>` : ""}</div>` +
          `<div class="vag-type-row">` +
            `<button type="button" class="vag-btn send" id="vag-self-ok">✓ I got it!</button>` +
            `<button type="button" class="vag-btn" id="vag-self-try">Still practicing</button>` +
          `</div>` +
        `</div>`;
    } else if (useChoice) {
      answerHtml =
        `<div class="vag-choices">` +
          session.currentChoices.map((ch, i) =>
            `<button type="button" class="vag-ch" data-ci="${i}">${escHtml(ch)}</button>`
          ).join("") +
        `</div>`;
    } else {
      answerHtml =
        `<div class="vag-type-row">` +
          `<input type="text" id="vag-ans-in" class="vag-input" placeholder="Type your answer…" autocomplete="off" spellcheck="false">` +
          `<button type="button" class="vag-btn pri" id="vag-submit">Check</button>` +
        `</div>`;
    }

    const card = document.getElementById("vag-card");
    card.innerHTML =
      renderTopBar(`${modeTitle} · ${session.code}`, `Level ${session.grade} · Step ${session.level}`) +
      `<div class="vag-body">` +
        `<div class="vag-hud">` +
          (session.mode === "sprint"
            ? `<div class="vag-stat"><small>Time</small><strong id="vag-timer">${session.timeLeft}s</strong></div>`
            : `<div class="vag-stat"><small>Hearts</small><span class="vag-hearts">${heartsStr}</span></div>`) +
          `<div class="vag-stat"><small>Score</small><strong>${session.score}</strong></div>` +
          `<div class="vag-stat"><small>Correct</small><strong>${session.correct} / ${session.attempted}</strong></div>` +
          (session.streak >= 2 ? `<span class="vag-streak">🔥 ${session.streak} Streak (×${mult})</span>` : "") +
          (!item.open ? `<button type="button" class="vag-btn sm" id="vag-toggle-mode" style="margin-left:auto">${useChoice ? "⌨ Type Answer" : "⊞ Quick Choices"}</button>` : "") +
        `</div>` +
        `<div class="vag-prog"><div style="width:${progPct}%"></div></div>` +
        bossHtml +
        `<div class="vag-qbox">` +
          `<div class="vag-qmeta">` +
            `<span>${session.mode === "sprint" ? `Question #${session.idx + 1}` : `Question ${session.idx + 1} of ${session.target}`}</span>` +
            `<span>${escHtml(session.title)}</span>` +
          `</div>` +
          `<div class="vag-qtext">${escHtml(item.q)}</div>` +
          answerHtml +
          `<div class="vag-fb" id="vag-fb"></div>` +
          `<div id="vag-next-row" style="display:none;justify-content:flex-end"><button type="button" class="vag-btn pri" id="vag-next-btn">Next Question →</button></div>` +
        `</div>` +
      `</div>`;

    bindTopBar();
    const tog = document.getElementById("vag-toggle-mode");
    if (tog) tog.addEventListener("click", () => {
      session.inputMode = session.inputMode === "choice" ? "type" : "choice";
      renderPlay();
    });

    if (item.open) {
      document.getElementById("vag-reveal").addEventListener("click", e => {
        e.target.style.display = "none";
        document.getElementById("vag-self-wrap").style.display = "flex";
      });
      document.getElementById("vag-self-ok").addEventListener("click", () => handleOutcome(true, item));
      document.getElementById("vag-self-try").addEventListener("click", () => handleOutcome(false, item));
    } else if (useChoice) {
      card.querySelectorAll(".vag-ch").forEach(btn => {
        btn.addEventListener("click", () => {
          if (session.locked) return;
          const picked = session.currentChoices[+btn.dataset.ci];
          const ok = answersMatch(picked, item.a);
          card.querySelectorAll(".vag-ch").forEach(b => {
            b.disabled = true;
            const v = session.currentChoices[+b.dataset.ci];
            if (answersMatch(v, item.a)) b.classList.add("ok");
            else if (b === btn && !ok) b.classList.add("bad");
          });
          handleOutcome(ok, item);
        });
      });
    } else {
      const inp = document.getElementById("vag-ans-in");
      const sub = document.getElementById("vag-submit");
      const go = () => {
        if (session.locked) return;
        const val = inp.value.trim();
        if (!val) { inp.focus(); return; }
        inp.disabled = true; sub.disabled = true;
        handleOutcome(answersMatch(val, item.a), item);
      };
      sub.addEventListener("click", go);
      inp.addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); go(); } });
      setTimeout(() => inp.focus(), 30);
    }
  }

  function handleOutcome(ok, item) {
    if (!session || session.locked) return;
    session.locked = true;
    session.attempted += 1;
    const fb = document.getElementById("vag-fb");
    if (ok) {
      session.correct += 1;
      session.streak += 1;
      session.bestStreak = Math.max(session.bestStreak, session.streak);
      const mult = session.streak >= 6 ? 4 : (session.streak >= 4 ? 3 : (session.streak >= 2 ? 2 : 1));
      const pts = 100 * mult;
      session.score += pts;
      if (session.mode === "boss") {
        const dmg = session.streak >= 4 ? 2 : 1;
        session.bossHp = Math.max(0, session.bossHp - dmg);
      }
      playOk(session.streak);
      fb.className = "vag-fb show ok";
      fb.innerHTML = `✓ Correct! +${pts} pts${mult > 1 ? ` (×${mult} streak bonus!)` : ""}${item.note ? `<div style="font-weight:400;margin-top:3px">${escHtml(item.note)}</div>` : ""}`;
    } else {
      session.streak = 0;
      if (session.mode !== "sprint") session.hearts = Math.max(0, session.hearts - 1);
      playBad();
      fb.className = "vag-fb show bad";
      fb.innerHTML = `✗ Answer: <b>${escHtml(item.a)}</b>${item.note ? `<div style="font-weight:400;margin-top:3px">${escHtml(item.note)}</div>` : ""}`;
    }

    const advance = () => {
      if (!session) return;
      session.idx += 1;
      if (session.mode === "boss" && session.bossHp <= 0) { finishSession(`Victory! You defeated ${session.boss.name}!`); return; }
      if (session.mode !== "sprint" && session.hearts <= 0) { finishSession("Out of Hearts — Great Effort!"); return; }
      if (session.mode !== "sprint" && session.idx >= session.target) { finishSession(session.mode === "quest" ? "Quest Complete!" : "Battle Complete!"); return; }
      renderPlay();
    };

    if (session.mode === "sprint" && ok) {
      setTimeout(advance, 420);
    } else {
      const nr = document.getElementById("vag-next-row");
      const nb = document.getElementById("vag-next-btn");
      nr.style.display = "flex";
      nb.addEventListener("click", advance);
      nb.focus();
    }
  }

  function finishSession(headline) {
    stopTimer();
    if (!session) return;
    const bridge = window.__VA_GAME_BRIDGE;
    const pct = session.attempted ? Math.round((session.correct / session.attempted) * 100) : 0;
    const treeState = pct >= 80 && session.correct >= 3 ? Math.min(3, Math.max(1, session.level)) : 0;
    const wonBoss = session.mode === "boss" && session.bossHp <= 0;
    const xpGain = Math.max(20, Math.round(session.score / 5) + (wonBoss ? 120 : 0) + (treeState >= 3 ? 60 : (treeState > 0 ? 35 : 15)));
    const finalLeafState = updateSkillTree(session.code, treeState);
    const prof = recordGameProfile({
      code: session.code,
      mode: session.mode,
      xpGain,
      bestStreak: session.bestStreak,
      wonBoss,
      sprintScore: session.score
    });

    if (pct >= 80 || wonBoss) {
      playWin();
      launchConfetti();
    }

    const leafWords = ["Pale red bud (Score 80%+ on Step 1)", "Green bud (Step 1 · 80%+)", "Growing 💛 (Step 2 · 80%+)", "Full leaf 🌿 (Step 3 · 80%+)"];
    const leafEmoji = ["🔴", "🟢", "💛", "🌿"][finalLeafState] || "🔴";
    const softCoded = bridge.isTeacherSoftCoded();
    const hasAuto = !!bridge.getSubmitUrl();
    const savedStudent = bridge.getStudentName();
    const savedTeacher = bridge.getTeacherEmail();

    const card = document.getElementById("vag-card");
    card.innerHTML =
      renderTopBar(headline, `${session.code} · Step ${session.level}`) +
      `<div class="vag-body">` +
        `<div class="vag-summary">` +
          `<div class="vag-sum-grid">` +
            `<div class="vag-sum-tile"><small>Accuracy</small><strong>${pct}%</strong></div>` +
            `<div class="vag-sum-tile"><small>Correct</small><strong>${session.correct}/${session.attempted}</strong></div>` +
            `<div class="vag-sum-tile"><small>Score</small><strong>${session.score}</strong></div>` +
            `<div class="vag-sum-tile"><small>Best Streak</small><strong>🔥 ${session.bestStreak}</strong></div>` +
            `<div class="vag-sum-tile"><small>XP Earned</small><strong>+${xpGain}</strong></div>` +
          `</div>` +
          `<div class="vag-leaf-note">` +
            `<span style="font-size:24px">${leafEmoji}</span>` +
            `<div><b>Skill Tree:</b> Your <code>${escHtml(session.code)}</code> status is <b>${leafWords[finalLeafState]}</b>. (Total Forest XP: ${prof.xp})</div>` +
          `</div>` +
          `<div class="vag-email-box">` +
            `<div style="font-size:13px;font-weight:700;color:#14261a">✉ Send Game Result to Teacher (AI Skill Tree Report)</div>` +
            `<div class="vag-email-row">` +
              `<input type="text" id="vag-stu-name" class="vag-input" style="font-size:14px;padding:7px 10px" placeholder="Student Name" value="${escHtml(savedStudent)}">` +
              (!hasAuto && !softCoded
                ? `<input type="email" id="vag-tea-email" class="vag-input" style="font-size:14px;padding:7px 10px" placeholder="Teacher email (e.g. teacher@school.edu)" value="${escHtml(savedTeacher)}">`
                : "") +
            `</div>` +
            `<div class="vag-email-row">` +
              (hasAuto
                ? `<button type="button" class="vag-btn send" id="vag-send-auto">✉ Email Result to Teacher</button>`
                : `<button type="button" class="vag-btn send" id="vag-send-gmail">✉ Open in Gmail</button>` +
                  `<button type="button" class="vag-btn" id="vag-send-outlook">Outlook Web</button>` +
                  `<button type="button" class="vag-btn" id="vag-send-mailto">Mail App</button>`) +
            `</div>` +
            `<div id="vag-email-stat" style="font-size:12.5px;color:#4b5f51"></div>` +
          `</div>` +
          `<div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:space-between">` +
            `<div style="display:flex;gap:8px;flex-wrap:wrap">` +
              `<button type="button" class="vag-btn pri" id="vag-again">↻ Play Again</button>` +
              `<button type="button" class="vag-btn" id="vag-pick-mode">Switch Mode</button>` +
            `</div>` +
            `<a class="vag-btn" href="skill-trees.html#level-${session.grade}" target="_blank" rel="noopener">🌳 Open Skill Tree ↗</a>` +
          `</div>` +
        `</div>` +
      `</div>`;

    bindTopBar();
    document.getElementById("vag-again").addEventListener("click", () => startSession(session.mode));
    document.getElementById("vag-pick-mode").addEventListener("click", () => openLauncher(null));

    const buildGameEmailPayload = () => {
      const stu = (document.getElementById("vag-stu-name").value || "").trim() || "Student";
      let to = bridge.getTeacherEmail();
      if (!hasAuto && !softCoded) {
        const ti = document.getElementById("vag-tea-email");
        const typed = ti ? ti.value.trim() : "";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(typed)) {
          document.getElementById("vag-email-stat").textContent = "Please enter a valid teacher email address first.";
          if (ti) ti.focus();
          return null;
        }
        bridge.saveManualTeacherEmail(typed);
        to = typed;
      }
      const treeLeafId = codeToTreeStem(session.code);
      const resultJson = JSON.stringify({
        source: "game",
        gameMode: session.mode,
        student: stu,
        grade: session.grade,
        solCode: session.code,
        treeLeafId,
        level: session.level,
        step: session.level,
        correct: session.correct,
        total: session.attempted,
        percent: pct,
        score: session.score,
        bestStreak: session.bestStreak,
        xpEarned: xpGain,
        suggestedTreeState: treeState,
        submittedAt: new Date().toISOString()
      });
      const subject = `[VA Math SOL] [${stu}] Level ${session.grade} · ${session.code} (Game: ${session.mode}, Step ${session.level}) — ${pct}% (${session.correct}/${session.attempted})`;
      const body = [
        "Hi,",
        "",
        `Student: ${stu}`,
        `Activity: Level ${session.grade} Math Game (${session.mode}) — ${session.code} (${session.title})`,
        `Step: ${session.level} | Score: ${session.score} pts | Best Streak: ${session.bestStreak}`,
        `Accuracy: ${session.correct} / ${session.attempted} (${pct}%)`,
        `Skill Tree Leaf: ${leafWords[finalLeafState]}`,
        "",
        "--- SOL_RESULT_JSON ---",
        resultJson,
        "--- END_SOL_RESULT_JSON ---"
      ].join("\n");
      return { to, subject, body, stu };
    };

    const statEl = document.getElementById("vag-email-stat");
    const autoBtn = document.getElementById("vag-send-auto");
    if (autoBtn) {
      autoBtn.addEventListener("click", async () => {
        const em = buildGameEmailPayload();
        if (!em) return;
        autoBtn.disabled = true;
        statEl.textContent = "Sending game result to your teacher…";
        try {
          const resp = await fetch(bridge.getSubmitUrl(), {
            method: "POST",
            headers: { "Content-Type": "text/plain;charset=utf-8" },
            body: JSON.stringify({ to: em.to, subject: em.subject, body: em.body, studentName: em.stu, code: session.code, level: session.level }),
            redirect: "follow"
          });
          let resData = null;
          try { resData = await resp.json(); } catch (e2) {}
          if (!resp.ok || !resData || resData.ok !== true) {
            throw new Error((resData && resData.error) || (!resp.ok ? "HTTP " + resp.status : "Apps Script did not confirm delivery (set 'Who has access' to 'Anyone' and redeploy as a New version)."));
          }
          statEl.textContent = "Sent! Your game result was emailed to your teacher.";
        } catch (err) {
          statEl.textContent = "Could not auto-send: " + (err && err.message ? err.message : err);
        } finally { autoBtn.disabled = false; }
      });
    }
    const openLink = kind => {
      const em = buildGameEmailPayload();
      if (!em) return;
      const urls = {
        gmail: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(em.to)}&su=${encodeURIComponent(em.subject)}&body=${encodeURIComponent(em.body)}`,
        outlook: `https://outlook.office.com/mail/deeplink/compose?to=${encodeURIComponent(em.to)}&subject=${encodeURIComponent(em.subject)}&body=${encodeURIComponent(em.body)}`,
        mailto: `mailto:${encodeURIComponent(em.to)}?subject=${encodeURIComponent(em.subject)}&body=${encodeURIComponent(em.body)}`
      };
      if (kind === "mailto") location.href = urls.mailto;
      else window.open(urls[kind], "_blank", "noopener");
      statEl.textContent = "Opened pre-filled email with your game result & SOL_RESULT_JSON!";
    };
    const bg = document.getElementById("vag-send-gmail");
    const bo = document.getElementById("vag-send-outlook");
    const bm = document.getElementById("vag-send-mailto");
    if (bg) bg.addEventListener("click", () => openLink("gmail"));
    if (bo) bo.addEventListener("click", () => openLink("outlook"));
    if (bm) bm.addEventListener("click", () => openLink("mailto"));
  }

  // ---- Mount button into .workbar and check ?play= deep link
  function mount() {
    const bar = document.querySelector(".workbar");
    const sendBtn = document.getElementById("send-teacher-top");
    if (bar && !document.getElementById("play-game-btn")) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.id = "play-game-btn";
      btn.className = "btn game-btn";
      btn.textContent = "🎮 Play as Game";
      btn.addEventListener("click", () => openLauncher(null));
      if (sendBtn && sendBtn.parentNode === bar) bar.insertBefore(btn, sendBtn);
      else bar.appendChild(btn);
    }
    window.VAGameMode = { open: openLauncher, close: closeGame };
    try {
      const playParam = (new URLSearchParams(location.search).get("play") || "").toLowerCase();
      if (!document.body.classList.contains("classic-view") && playParam && ["1", "true", "open", "quest", "sprint", "boss"].includes(playParam)) {
        setTimeout(() => openLauncher(["quest", "sprint", "boss"].includes(playParam) ? playParam : null), 120);
      }
    } catch (e) {}
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount);
  else setTimeout(mount, 20);
})();
