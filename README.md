# Virginia 2023 Math SOL — Interactive Worksheet Generators (Grades 1–6)

Browser-fillable, self-contained interactive math worksheet generators aligned to the **Virginia 2023 Mathematics Standards of Learning (SOL)** for **Grades 1 through 6**.

- **Live GitHub Pages Site**: https://donaldmwallace.github.io/virginia-math-sol-works/
- **Math Forest Games Hub (Grades 1–6)**: [Math Forest Games](https://donaldmwallace.github.io/virginia-math-sol-works/games.html)
- **Interactive Skill Trees (Grades 1–6)**: [Math Skill Trees](https://donaldmwallace.github.io/virginia-math-sol-works/skill-trees.html)
- **Direct Grade Links**:
  - [Grade 1 Worksheet Generator](https://donaldmwallace.github.io/virginia-math-sol-works/Grade_1_Worksheet_Generator.html)
  - [Grade 2 Worksheet Generator](https://donaldmwallace.github.io/virginia-math-sol-works/Grade_2_Worksheet_Generator.html)
  - [Grade 3 Worksheet Generator](https://donaldmwallace.github.io/virginia-math-sol-works/Grade_3_Worksheet_Generator.html)
  - [Grade 4 Worksheet Generator](https://donaldmwallace.github.io/virginia-math-sol-works/Grade_4_Worksheet_Generator.html)
  - [Grade 5 Worksheet Generator](https://donaldmwallace.github.io/virginia-math-sol-works/Grade_5_Worksheet_Generator.html)
  - [Grade 6 Worksheet Generator](https://donaldmwallace.github.io/virginia-math-sol-works/Grade_6_Worksheet_Generator.html)

---

## Coverage Summary

**456 Virginia 2023 SOL codes × 3 difficulty levels = 1,368 interactive worksheet types**, each supporting unlimited novel versions (`A–Z`, `AA–ZZ`, and beyond).

| Grade | SOL Codes | NS | CE | MG | PS | PFA | Interactive Sheets (×3 Levels) | Standalone File |
|-------|----------:|---:|---:|---:|---:|----:|-------------------------------:|-----------------|
| Grade 1 | 65 | 19 | 13 | 20 | 8 | 5 | 195 | `Grade_1_Worksheet_Generator.html` |
| Grade 2 | 71 | 32 | 11 | 17 | 6 | 5 | 213 | `Grade_2_Worksheet_Generator.html` |
| Grade 3 | 66 | 21 | 14 | 19 | 6 | 6 | 198 | `Grade_3_Worksheet_Generator.html` |
| Grade 4 | 97 | 25 | 25 | 31 | 11 | 5 | 291 | `Grade_4_Worksheet_Generator.html` |
| Grade 5 | 72 | 9 | 18 | 21 | 15 | 9 | 216 | `Grade_5_Worksheet_Generator.html` |
| Grade 6 | 85 | 16 | 11 | 21 | 11 | 26 | 255 | `Grade_6_Worksheet_Generator.html` |
| **Total** | **456** | **122** | **92** | **129** | **57** | **56** | **1,368** | — |

---

## Key Features

- **🎮 Full Math Game Suite (All 4 Modes, Grades 1–6)**:
  - **Grow-Your-Tree Quests** — click **🎮 Play** on any leaf in `skill-trees.html` (or **🎮 Play as Game** on any worksheet) to beat a mastery quest and bloom that leaf live from Bud → Growing → Full Leaf.
  - **Arcade Modes** — 60-Second Lightning Sprints (endless novel versions + streak multipliers) and 3-Heart Math Guardian Boss Battles across all 456 SOL standards.
  - **5 Visual Strand Mini-Games (`games.html`)** — *Leaf Memory Match* (NS), *Stone Target Builder* (CE), *Coordinate Acorn Hunt & Shape/Clock Explorer* (MG), *Data & Spinner Lab* (PS), and *Equation Balance Scale & Patterns* (PFA), all dynamically adapted for Grades 1–6.
  - **Play-as-Game Toggle on Every Worksheet** — built directly into every Grade 1–6 generator with sound effects, confetti, XP/Badges, automatic Skill Tree updates, and optional `SOL_RESULT_JSON` teacher email reporting.
- **100% Browser-Fillable Worksheets**: Students type answers, click models/circles/number lines/graphs, connect matching items, or drag shapes and chips directly on the sheet.
- **Floating Numeric ↔ Alphanumeric Keypad**: Tap any answer field (on worksheets or in Game Mode) to use the built-in math keypad (`123` numeric/fractions/symbols ↔ `ABC ⌨` full alphanumeric keyboard).
- **Endless Novel Versions**: Deterministically generated versions (`A–Z`, `AA–ZZ`, and beyond) with a rolling 26-version anti-repeat window, exact rational arithmetic, and automatic browser `localStorage` autosave.
- **Locked Answer Key**: Student sheets keep the Answer Key hidden until the student checks and emails their completed graded PDF to their teacher.
- **Zero-Dependency Static Hosting**: Each grade compiles into a single self-contained HTML file with embedded Atkinson Hyperlegible fonts, ready for GitHub Pages or offline download. PDF export lazily loads `html2canvas` and `jsPDF` from cdnjs only when requested.

---

## Private Teacher Email Setup (Zero Public Email)

No teacher email address is hardcoded in this public repository (`window.TEACHER_EMAIL = ""` and `window.TEACHER_SUBMIT_URL = ""`).

- **No email preset on the page?** Anyone opening the public site directly can enter a teacher email right inside the **Check Work & Email PDF to Teacher** dialog (remembered in their browser).
- **Opened from a teacher's shared link (`?t=...`)?** The page **automatically codes and remembers** the sender's address (and optional Apps Script URL) across all 6 grades and future visits, while keeping the teacher's address hidden from students.

### Option A — Hidden Teacher Settings & Class Link (Recommended)
1. Open the [live site](https://donaldmwallace.github.io/virginia-math-sol-works/) (or any Grade 1–6 page).
2. Press **`Ctrl+Shift+E`** (Windows / Chromebook / Linux) or **`Cmd+Shift+E`** (Mac) to open the hidden **Teacher Email Settings** modal. *(If using the landing page `index.html`, click once inside the worksheet area first so focus is in the grade view.)*
3. Enter your email address (e.g., `teacher@school.edu`) and optional Google Apps Script Web App URL:
   - Click **Save for This Browser** to store it privately in `localStorage` across all 6 grades (`va_math_teacher_email_override`).
   - Click **Copy Hidden Class Link** to generate a shareable URL containing obfuscated parameters (`?t=<base64>&u=<base64>`) so your address is not shown in plain text.
4. When a student opens your link once (on `index.html`, `skill-trees.html`, or any `Grade_N_Worksheet_Generator.html`), their browser automatically saves and locks in your address across all 6 grades and future visits.

### Option B — Optional 60-Second 1-Click Automatic PDF Emailer (`teacher_email_script.gs`)
For zero-friction 1-click PDF submission (no desktop mail app or manual attachment required):
1. Open [script.google.com](https://script.google.com) → **New project**.
2. Paste the contents of [`teacher_email_script.gs`](teacher_email_script.gs) (or click **Copy Apps Script Code** inside `Ctrl+Shift+E`).
3. Click **Deploy → New deployment → Web app**:
   - **Execute as**: `Me`
   - **Who has access**: `Anyone`
4. Authorize email permissions once and copy the resulting `https://script.google.com/macros/s/.../exec` URL.
5. Paste that URL into the `Ctrl+Shift+E` settings modal and click **Copy Hidden Class Link** to share with your class.

`teacher_email_script.gs` resolves the recipient from `data.to` or automatically falls back to the deploying account via `Session.getEffectiveUser().getEmail() || Session.getActiveUser().getEmail()` — no personal email is stored in code.

---

## Local Development & Rebuilding

Requires **Node.js >= 18** with **zero npm dependencies** (no `npm install` needed).

```bash
# Rebuild and verify all 6 grades (456 SOL codes × 7 versions × 3 levels = 9,576 sheet pairs)
npm run build
# or directly:
node build_all.js

# Rebuild selected grades only
node build_all.js 4 6

# Or run a single grade builder
npm run build:g6
node va_grade6_src/build.js
```

Every build script uses portable `__dirname`-relative paths, outputs `Grade_N_Worksheet_Generator.html` at the repository root regardless of current working directory, and runs an automated Node `vm` check across all SOL codes × 7 versions (`A, B, C, Z, AA, AZ, ZZ`) × 3 levels (0 errors, 0 `NaN`/`undefined`).

---

## AI Mailbox Sorting & Skill Tree Pipeline (`skill-trees.html`)

Every student worksheet email is designed for automatic sorting into per-student mailboxes and machine-readable AI progress tracking:

1. **Deterministic Email Subject**:
   ```text
   [VA Math SOL] [<Student Name>] Grade <N> · <SOL Code> (L<Level> <Ver>) — Score: <X> / <Y>
   ```
   - Easily filtered by student name in Gmail/Outlook, or sorted automatically into `VA Math SOL/<Student Name>` Gmail labels using `sortStudentMailboxes()` in [`teacher_email_script.gs`](teacher_email_script.gs).
2. **Structured Result Block in Email Body**:
   ```text
   --- SOL_RESULT_JSON ---
   {"student":"Maya Smith","grade":5,"solCode":"5.NS.1.a","treeLeafId":"5.NS.1a","level":1,"version":"A","correct":9,"total":10,"percent":90,"suggestedTreeState":2,"submittedAt":"2026-12-27T12:45:00.000Z"}
   --- END_SOL_RESULT_JSON ---
   ```
   - `suggestedTreeState`: `0` = Bud (not started), `1` = Growing (in progress), `2` = Full leaf (mastered).
3. **Populate a Student's Grade-Level Skill Tree (`skill-trees.html`)**:
   - **Import/Export JSON**: Open [`skill-trees.html`](https://donaldmwallace.github.io/virginia-math-sol-works/skill-trees.html) → **Import / Export AI JSON** and paste `{"student":"Maya Smith","grade":5,"skills":{"5.NS.1.a":2,"5.NS.1.b":1}}` (accepts either SOL codes like `"5.NS.1.a"` or tree leaf IDs like `"5.NS.1a"`).
   - **Direct AI-Generated Link**: Open `skill-trees.html?student=Maya+Smith&grade=5&data=<base64url-json>` (or `index.html?student=...&grade=...&data=...`) to render that student's populated tree immediately.
   - **Practice Links**: Every skill leaf row includes a **Practice ↗** button linking directly to `Grade_<N>_Worksheet_Generator.html#<SOL Code>`.

---

## Repository Layout

```text
.
├── index.html                           # Skill Trees + Grade 1–6 landing page with ?t=&u= query forwarding
├── skill-trees.html                     # Interactive Grades 1–6 Virginia SOL skill trees + AI JSON/URL import
├── teacher_email_script.gs              # Optional Google Apps Script 1-click PDF emailer & Gmail mailbox sorter
├── build_all.js                         # Root build & verification runner (Node stdlib only)
├── package.json                         # npm run build / build:g1..build:g6 (0 dependencies)
├── Grade_1_Worksheet_Generator.html     # Built standalone Grade 1 generator (GitHub Pages)
├── Grade_2_Worksheet_Generator.html     # Built standalone Grade 2 generator (GitHub Pages)
├── Grade_3_Worksheet_Generator.html     # Built standalone Grade 3 generator (GitHub Pages)
├── Grade_4_Worksheet_Generator.html     # Built standalone Grade 4 generator (GitHub Pages)
├── Grade_5_Worksheet_Generator.html     # Built standalone Grade 5 generator (GitHub Pages)
├── Grade_6_Worksheet_Generator.html     # Built standalone Grade 6 generator (GitHub Pages)
├── va_shared/                           # Shared shell, elementary core, interactive runtime & keypad
├── va_grade1_src/ .. va_grade4_src/     # Grades 1–4 modular strand generators & builders
├── va_grade5_src/                       # Grade 5 engine & build-time patcher
├── va_grade6_src/                       # Grade 6 self-contained builder, engines & embedded fonts
├── CLAUDE.md                            # AI collaborator rules & architecture checklist
└── HANDOFF.md                           # Living Antigravity ↔ Claude collaboration log
```
