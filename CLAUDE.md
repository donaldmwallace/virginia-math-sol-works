# CLAUDE.md — AI Collaborator Rules & Architecture Guide

This repository (`donaldmwallace/virginia-math-sol-works`) is maintained collaboratively by **Antigravity** and **Claude**. Read this file and [`HANDOFF.md`](HANDOFF.md) before making changes.

---

## 1. Hard Privacy Rule (ZERO TOLERANCE)

- **NEVER** hardcode, commit, or push any personal email address in source files, built `Grade_*_Worksheet_Generator.html` files, documentation, or git author/committer metadata.
- Keep `DEFAULT_TEACHER_EMAIL = ""` and `DEFAULT_SUBMIT_URL = ""` in **both** `va_shared/shell.js` and `va_grade6_src/build.js`.
- Keep `teacher_email_script.gs` resolving recipients dynamically via `data.to || Session.getEffectiveUser().getEmail() || Session.getActiveUser().getEmail()`.
- Use `teacher@school.edu` for all placeholder/example emails in code and docs.
- Ensure repo-local git config uses the GitHub noreply address:
  ```bash
  git config user.name "donaldmwallace"
  git config user.email "218305928+donaldmwallace@users.noreply.github.com"
  ```
- **Pre-commit privacy check** (run before every commit/push — expect only `teacher@school.edu` placeholders and GitHub noreply metadata):
  ```bash
  grep -rnEi '[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}' --exclude-dir=.git . \
    | grep -vE 'teacher@school\.edu|users\.noreply\.github\.com'
  git log --format='%H %an <%ae> | %cn <%ce>' -n 20
  ```
  *(Note: `va_grade3_src/ps_pfa.js` contains a benign fictional word-problem character name `"Mrs. Wallace"` — not an email address or PII.)*

---

## 2. Three-Tier Architecture Map

All builders use **pure Node.js stdlib (`fs`, `path`, `vm`, `child_process`)** with **0 npm dependencies** and portable `__dirname`-relative paths.

| Tier | Grades | Builder & Shell | Engine / Interactive Runtime | Key Cross-File Dependencies |
|------|--------|-----------------|------------------------------|-----------------------------|
| **Tier 1: Modular Elementary** | Grades 1–4 | `va_grade{1..4}_src/build.js` → `va_shared/shell.js` | `va_shared/elem_core.js` + `ns.js`, `ce.js`, `mg.js`, `ps_pfa.js`, `index_data.js`; `va_shared/interactive.{js,css}` (`window.VAInteractive`) | Reads `va_shared/elem_sheet.css`, `va_shared/keypad.js`, `va_grade6_src/fonts.css`, `teacher_email_script.gs` |
| **Tier 2: Patched Monolith** | Grade 5 | `va_grade5_src/build.js` → `va_shared/shell.js` | `va_grade5_src/engine_orig.js` patched at build time + `index_data.js`; `va_shared/interactive.{js,css}` (`window.VAInteractive`) | **6 fragile string anchors** in `engine_orig.js` (see below); shares `va_shared/shell.js` |
| **Tier 3: Standalone Shell** | Grade 6 | `va_grade6_src/build.js` (embeds its own full HTML/CSS/JS shell) | `va_grade6_src/{core.js,ns.js,ce.js,mg.js,ps.js,pfa12.js,pfa34.js,index_data.js}` + `va_grade6_src/interactive.js` (`window.G6Interactive`) | Shares `va_shared/keypad.js` and `teacher_email_script.gs`; **provides `va_grade6_src/fonts.css` to Grades 1–5!** |

### Critical Dependency: `va_grade6_src/fonts.css`
`va_shared/shell.js` reads `va_grade6_src/fonts.css` to inline Atkinson Hyperlegible fonts into Grades 1–5. Do not move or rename `va_grade6_src/fonts.css` without updating `va_shared/shell.js`.

### Fragile Anchors in Grade 5 (`va_grade5_src/build.js` → `engine_orig.js`)
`va_grade5_src/build.js` mutates `engine_orig.js` using 6 exact substring anchors. Preserve all 6 if editing `va_grade5_src/engine_orig.js`:
1. `const SHEET_CSS = "` (closed by `";\n`)
2. `const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";`
3. `this.code = code; this.v = vIndex; this.version = LETTERS[vIndex];`
4. `: \`<div class="top"><div>Name: <span></span></div><div class="date">Date: <span></span></div></div>\`;` and `return \`<div class="paper"><div class="page ${cls}">`
5. `function makeVersion(code, letter = "A") {` through `// ============================================================================================\n// 5.CE.2.b`
6. `const API = { CODES, makeVersion, SHEET_CSS, LETTERS,` and `if (typeof module !== "undefined" && module.exports) module.exports = API; else root.G5 = API;`

---

## 3. Dual-Edit Checklist (Shell / UX / Modal / Email Changes)

Because Grades 1–5 use `va_shared/shell.js` while Grade 6 uses `va_grade6_src/build.js`, **any change to the following MUST be applied symmetrically to BOTH files**:
- Teacher email / Apps Script defaults (`DEFAULT_TEACHER_EMAIL`, `DEFAULT_SUBMIT_URL`)
- `localStorage` keys (`va_math_teacher_email_override`, `va_math_teacher_submit_url_override`, `va_math_teacher_locked` — Grade 6 also supports legacy `va_g6_*` read fallback) and `syncIncomingTeacherParams()` auto-coding from `?t=`/`?u=`
- `#teacher-modal`, `#tm-enter-email-wrap` / `#t-teacher-email` manual entry when not soft-coded, `isTeacherSoftCoded()`, `ensureTeacherEmailForSend()`, `syncTeacherModalMode()`, `openTeacherModal()`
- Send handlers (`#t-auto`, `handleWebmailSend`, `#t-mailto`, `#t-share`) and email validation guards
- Answer Key lock (`submittedSheets`, `syncLockUI`, `unlockAnswersAfterEmail`)
- Hidden `Ctrl+Shift+E` / `Cmd+Shift+E` Teacher Settings modal (`#teacher-cfg-modal`, `#tcfg-save`, `#tcfg-reset`, `#tcfg-link`, `#tcfg-copy-gs`)
- PDF export (`buildCheckedStudentPdf`, `loadLibs`), sidebar search, or top toolbar layout

---

## 4. Build, Verify & GitHub Pages Rules

1. **Always rebuild and commit generated HTMLs**: GitHub Pages serves static files directly from `main` `/` root. Whenever you modify anything under `va_shared/`, `va_grade*_src/`, or `teacher_email_script.gs`, you **must** rebuild and commit the affected `Grade_N_Worksheet_Generator.html` file(s):
   ```bash
   npm run build
   ```
   This verifies all **456 SOL codes × 7 versions (`A, B, C, Z, AA, AZ, ZZ`) × 3 levels = 9,576 sheet pairs (19,152 pages)** in Node `vm` with 0 errors and 0 `NaN`/`undefined`.
2. **Keep paths portable**: Never introduce `/home/...`, `/Users/...`, or `/tmp/...` paths into build scripts. Verify with:
   ```bash
   grep -rnE '(/home/|/Users/|/tmp/)' va_shared va_grade*_src index.html teacher_email_script.gs build_all.js
   ```
3. **Preserve `index.html` query forwarding**: Any edits to `index.html` must continue forwarding `location.search` (`?t=...&u=...`) into `iframe#viewer` and `#open-full` on initial load and tab switch, preserving `${qs}#grade-${g}` / `${qs}#skill-trees` in `history.replaceState`, and keeping `#dl-grade` clean (`Grade_N_Worksheet_Generator.html` or `skill-trees.html`).
4. **Update `HANDOFF.md`** at the end of each collaboration session with date, agent, changes made, verification results, and recommended next tasks.

---

## 5. Skill Trees & AI Mailbox Result Contract

- Every worksheet submission email uses subject `[VA Math SOL] [<Student Name>] Grade <N> · <SOL Code> (L<Level> <Ver>) — Score: <X> / <Y>` and appends a machine-readable JSON block delimited by `--- SOL_RESULT_JSON ---` / `--- END_SOL_RESULT_JSON ---` containing `{student, grade, solCode, treeLeafId, level, version, correct, total, percent, suggestedTreeState, submittedAt}`.
- `skill-trees.html` renders all 6 grades of Virginia 2023 Math SOL skill trees (`0`=Bud, `1`=Growing, `2`=Full leaf) and accepts URL parameters `?student=...&grade=<1-6>&data=<base64url-json>` (or `?json=...`) as well as manual paste via the **Import / Export AI JSON** modal. Both worksheet SOL codes (`"5.NS.1.a"`) and tree leaf IDs (`"5.NS.1a"`) are normalized automatically.
- `teacher_email_script.gs` includes an optional `sortStudentMailboxes()` function for Gmail time-triggers to auto-label incoming submissions under `VA Math SOL/<Student Name>`.

