/* Floating Numeric / Alphanumeric Answer Keypad — Virginia 2023 Math SOL (Grades 1–6)
 * Clicking any worksheet answer input opens the Numeric Math Keypad (and sets inputmode="decimal").
 * Clicking "ABC ⌨" switches to the full Alphanumeric Keyboard (and sets inputmode="text").
 */
(function () {
  "use strict";
  if (typeof document === "undefined" || window.__VA_KEYPAD_INIT) return;
  window.__VA_KEYPAD_INIT = true;

  const style = document.createElement("style");
  style.textContent = `
#va-keypad {
  position: fixed; left: 50%; bottom: 10px; transform: translateX(-50%);
  z-index: 9999; width: min(460px, calc(100vw - 16px));
  background: var(--panel, #ffffff); color: var(--ink, #1c2124);
  border: 1.5px solid var(--line, #cbd5e1); border-radius: 14px;
  box-shadow: 0 12px 36px rgba(0,0,0,.26);
  padding: 8px 10px 10px; display: none; flex-direction: column; gap: 7px;
  user-select: none; -webkit-user-select: none; touch-action: manipulation;
  font-family: var(--ui, system-ui, sans-serif);
}
#va-keypad.show { display: flex; }
#va-keypad.abc { width: min(560px, calc(100vw - 14px)); }
.vak-bar { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
.vak-title { font-size: 11.5px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; color: var(--muted, #5b6569); margin-right: auto; }
.vak-btn {
  border: 1px solid var(--line, #cbd5e1); background: var(--chip, #f4f6f5); color: var(--ink, #1c2124);
  border-radius: 8px; padding: 7px 4px; font: inherit; font-size: 15px; font-weight: 700;
  cursor: pointer; display: inline-flex; align-items: center; justify-content: center;
  min-height: 38px; transition: background 0.08s, transform 0.06s;
}
.vak-btn:hover { border-color: var(--ink, #1c2124); }
.vak-btn:active { transform: scale(0.96); background: var(--sel, #e2e8f0); }
.vak-btn.mode {
  padding: 4px 10px; min-height: 30px; font-size: 12.5px;
  background: var(--blue, #1a56db); border-color: var(--blue, #1a56db); color: #fff;
}
.vak-btn.mode.num { background: var(--green, #15803d); border-color: var(--green, #15803d); }
.vak-btn.util { padding: 4px 9px; min-height: 30px; font-size: 12.5px; font-weight: 600; }
.vak-btn.fn { background: var(--sel, #e6ece9); font-size: 13px; }
.vak-btn.on { background: var(--ink, #1c2124); color: var(--panel, #fff); }
.vak-grid-num { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 5px; }
.vak-grid-num .span2 { grid-column: span 2; }
.vak-rows-abc { display: flex; flex-direction: column; gap: 5px; }
.vak-row { display: flex; gap: 4px; justify-content: center; }
.vak-row .vak-btn { flex: 1 1 0; min-width: 0; font-size: 14px; min-height: 35px; padding: 5px 2px; }
.vak-row .vak-btn.wide { flex: 2.2 1 0; }
.vak-row .vak-btn.space { flex: 3.4 1 0; }
body.va-kp-open { padding-bottom: 260px; }
@media print { #va-keypad { display: none !important; } body.va-kp-open { padding-bottom: 0 !important; } }
`;
  document.head.appendChild(style);

  const pad = document.createElement("div");
  pad.id = "va-keypad";
  pad.setAttribute("role", "region");
  pad.setAttribute("aria-label", "Answer keypad");
  document.body.appendChild(pad);

  const ANSWER_INPUT_SEL = "input.fi-in, textarea.fi-area, input.fi-txt, input.fi-wline";
  let activeInput = null;
  let mode = "num"; // "num" | "abc"
  let shifted = false;
  let lastPadDown = 0;

  function isAnswerInput(el) {
    if (!el || el.disabled || el.readOnly) return false;
    if (el.id === "vag-ans-in") return true;
    if (!(el.matches && el.matches(ANSWER_INPUT_SEL))) return false;
    const paper = el.closest && el.closest(".paper");
    return !!(paper && paper.dataset.sheetRole === "student");
  }

  function applyInputMode(el, m) {
    if (!el) return;
    el.setAttribute("inputmode", m === "abc" ? "text" : "decimal");
  }

  function emitInput(el) {
    el.dispatchEvent(new Event("input", { bubbles: true }));
  }

  function insertText(txt) {
    if (!activeInput) return;
    const el = activeInput;
    const start = typeof el.selectionStart === "number" ? el.selectionStart : el.value.length;
    const end = typeof el.selectionEnd === "number" ? el.selectionEnd : el.value.length;
    el.value = el.value.slice(0, start) + txt + el.value.slice(end);
    const pos = start + txt.length;
    try { el.setSelectionRange(pos, pos); } catch (e) {}
    emitInput(el);
    if (shifted && /^[A-Z]$/.test(txt)) { shifted = false; renderPad(); }
  }

  function backspace() {
    if (!activeInput) return;
    const el = activeInput;
    const start = typeof el.selectionStart === "number" ? el.selectionStart : el.value.length;
    const end = typeof el.selectionEnd === "number" ? el.selectionEnd : el.value.length;
    if (start !== end) {
      el.value = el.value.slice(0, start) + el.value.slice(end);
      try { el.setSelectionRange(start, start); } catch (e) {}
    } else if (start > 0) {
      el.value = el.value.slice(0, start - 1) + el.value.slice(start);
      try { el.setSelectionRange(start - 1, start - 1); } catch (e) {}
    }
    emitInput(el);
  }

  function clearInput() {
    if (!activeInput) return;
    activeInput.value = "";
    emitInput(activeInput);
  }

  function focusNext() {
    if (!activeInput) return;
    const paper = activeInput.closest(".paper");
    if (!paper) return;
    const list = [...paper.querySelectorAll(ANSWER_INPUT_SEL)].filter(e => !e.disabled && e.offsetParent !== null);
    const idx = list.indexOf(activeInput);
    if (idx >= 0 && idx + 1 < list.length) {
      list[idx + 1].focus();
    } else {
      hidePad();
    }
  }

  function hidePad() {
    pad.classList.remove("show");
    document.body.classList.remove("va-kp-open");
  }

  function ensureVisible(el) {
    setTimeout(() => {
      if (!el || !pad.classList.contains("show")) return;
      const r = el.getBoundingClientRect();
      const pr = pad.getBoundingClientRect();
      if (r.bottom > pr.top - 12) {
        window.scrollBy({ top: r.bottom - pr.top + 36, behavior: "smooth" });
      }
    }, 30);
  }

  function showPad(el, forceMode) {
    activeInput = el;
    if (forceMode) mode = forceMode;
    applyInputMode(el, mode);
    renderPad();
    pad.classList.add("show");
    document.body.classList.add("va-kp-open");
    ensureVisible(el);
  }

  function switchMode(nextMode) {
    mode = nextMode;
    applyInputMode(activeInput, nextMode);
    renderPad();
    // Re-focus so touch OS keyboards switch immediately while preserving cursor
    if (activeInput) {
      const el = activeInput;
      const s = typeof el.selectionStart === "number" ? el.selectionStart : el.value.length;
      const en = typeof el.selectionEnd === "number" ? el.selectionEnd : el.value.length;
      el.blur();
      setTimeout(() => {
        el.focus();
        try { el.setSelectionRange(s, en); } catch (e) {}
      }, 10);
    }
  }

  function renderPad() {
    pad.classList.toggle("abc", mode === "abc");
    if (mode === "num") {
      pad.innerHTML =
        `<div class="vak-bar">` +
          `<span class="vak-title">Numeric Keypad</span>` +
          `<button type="button" class="vak-btn mode" data-act="mode-abc" title="Switch to letters &amp; symbols">ABC ⌨</button>` +
          `<button type="button" class="vak-btn util" data-act="next">Next ⇥</button>` +
          `<button type="button" class="vak-btn util" data-act="hide" aria-label="Hide keypad">×</button>` +
        `</div>` +
        `<div class="vak-grid-num">` +
          `<button type="button" class="vak-btn" data-val="7">7</button>` +
          `<button type="button" class="vak-btn" data-val="8">8</button>` +
          `<button type="button" class="vak-btn" data-val="9">9</button>` +
          `<button type="button" class="vak-btn fn" data-act="bs" aria-label="Backspace">⌫</button>` +
          `<button type="button" class="vak-btn fn" data-val="/" title="Fraction slash">/</button>` +
          `<button type="button" class="vak-btn" data-val="4">4</button>` +
          `<button type="button" class="vak-btn" data-val="5">5</button>` +
          `<button type="button" class="vak-btn" data-val="6">6</button>` +
          `<button type="button" class="vak-btn fn" data-val="-" title="Negative / minus">−</button>` +
          `<button type="button" class="vak-btn fn" data-val=":" title="Time or ratio colon">:</button>` +
          `<button type="button" class="vak-btn" data-val="1">1</button>` +
          `<button type="button" class="vak-btn" data-val="2">2</button>` +
          `<button type="button" class="vak-btn" data-val="3">3</button>` +
          `<button type="button" class="vak-btn fn" data-val="." title="Decimal point">.</button>` +
          `<button type="button" class="vak-btn fn" data-val="%" title="Percent">%</button>` +
          `<button type="button" class="vak-btn span2" data-val="0">0</button>` +
          `<button type="button" class="vak-btn fn" data-val=",">,</button>` +
          `<button type="button" class="vak-btn fn" data-val=" " title="Space (for mixed numbers like 2 1/2)">Space</button>` +
          `<button type="button" class="vak-btn fn" data-act="clear">Clear</button>` +
        `</div>`;
    } else {
      const ch = c => shifted ? c.toUpperCase() : c;
      const rowBtns = arr => arr.map(c => `<button type="button" class="vak-btn" data-val="${c === '"' ? '&quot;' : c}">${c}</button>`).join("");
      pad.innerHTML =
        `<div class="vak-bar">` +
          `<span class="vak-title">Alphanumeric Keyboard</span>` +
          `<button type="button" class="vak-btn mode num" data-act="mode-num" title="Switch back to numeric keypad">123</button>` +
          `<button type="button" class="vak-btn util" data-act="next">Next ⇥</button>` +
          `<button type="button" class="vak-btn util" data-act="hide" aria-label="Hide keyboard">×</button>` +
        `</div>` +
        `<div class="vak-rows-abc">` +
          `<div class="vak-row">${rowBtns(["1","2","3","4","5","6","7","8","9","0","-","="])}</div>` +
          `<div class="vak-row">${rowBtns(["q","w","e","r","t","y","u","i","o","p"].map(ch))}</div>` +
          `<div class="vak-row">${rowBtns(["a","s","d","f","g","h","j","k","l"].map(ch))}<button type="button" class="vak-btn fn" data-val="/">/</button></div>` +
          `<div class="vak-row">` +
            `<button type="button" class="vak-btn fn wide${shifted ? " on" : ""}" data-act="shift" aria-label="Shift">⇧</button>` +
            `${rowBtns(["z","x","c","v","b","n","m"].map(ch))}` +
            `<button type="button" class="vak-btn fn" data-val=".">.</button>` +
            `<button type="button" class="vak-btn fn wide" data-act="bs" aria-label="Backspace">⌫</button>` +
          `</div>` +
          `<div class="vak-row">` +
            `<button type="button" class="vak-btn fn" data-val="+">+</button>` +
            `<button type="button" class="vak-btn fn" data-val="×">×</button>` +
            `<button type="button" class="vak-btn fn" data-val="÷">÷</button>` +
            `<button type="button" class="vak-btn fn space" data-val=" ">Space</button>` +
            `<button type="button" class="vak-btn fn" data-val=",">,</button>` +
            `<button type="button" class="vak-btn fn" data-val=":">:</button>` +
            `<button type="button" class="vak-btn fn" data-val="$">$</button>` +
            `<button type="button" class="vak-btn fn wide" data-act="clear">Clear</button>` +
          `</div>` +
        `</div>`;
    }
  }

  // Prevent keypad clicks from stealing focus away from the active input
  pad.addEventListener("pointerdown", e => {
    lastPadDown = Date.now();
    const btn = e.target.closest && e.target.closest("button");
    if (!btn) return;
    e.preventDefault();
    const act = btn.dataset.act;
    const val = btn.dataset.val;
    if (val !== undefined) {
      insertText(val);
    } else if (act === "bs") {
      backspace();
    } else if (act === "clear") {
      clearInput();
    } else if (act === "next") {
      focusNext();
    } else if (act === "hide") {
      hidePad();
    } else if (act === "shift") {
      shifted = !shifted;
      renderPad();
    } else if (act === "mode-abc") {
      switchMode("abc");
    } else if (act === "mode-num") {
      switchMode("num");
    }
  });

  // Always start on Numeric keyboard when clicking/focusing a new answer input
  document.addEventListener("focusin", e => {
    const t = e.target;
    if (isAnswerInput(t)) {
      const switchedInput = (t !== activeInput);
      showPad(t, switchedInput ? "num" : mode);
    } else if (!pad.contains(t)) {
      hidePad();
    }
  });

  // Re-open on tapping an already-focused answer input; dismiss on tapping outside the keypad & answer inputs.
  // Using capture-phase pointerdown prevents a keypad that pops up beneath the cursor from self-dismissing on mouseup.
  document.addEventListener("pointerdown", e => {
    const t = e.target;
    if (t === pad || pad.contains(t)) return;
    if (isAnswerInput(t)) {
      if (!pad.classList.contains("show")) showPad(t, "num");
    } else {
      hidePad();
    }
  }, true);

  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && pad.classList.contains("show")) hidePad();
  });
})();
