// Assembles and verifies Grade_3_Worksheet_Generator.html (Virginia 2023 Math SOL)
"use strict";
const fs = require("fs");
const path = require("path");
const dir = __dirname;
const repoRoot = path.resolve(dir, "..");
const sharedDir = path.join(repoRoot, "va_shared");
const { buildGradeHtml } = require(path.join(sharedDir, "shell.js"));

const elemCss = fs.readFileSync(path.join(sharedDir, "elem_sheet.css"), "utf8");
const interactiveCss = fs.readFileSync(path.join(sharedDir, "interactive.css"), "utf8");
const SHEET_CSS = elemCss + "\n" + interactiveCss;

const coreJs = fs.readFileSync(path.join(sharedDir, "elem_core.js"), "utf8");
const strandParts = ["ns.js", "ce.js", "mg.js", "ps_pfa.js"].map(f => fs.readFileSync(path.join(dir, f), "utf8"));
const indexDataJs = fs.readFileSync(path.join(dir, "index_data.js"), "utf8");
const interactiveJs = fs.readFileSync(path.join(sharedDir, "interactive.js"), "utf8");

const engineBundle = `/* Grade 3 Virginia 2023 SOL Interactive Worksheet Engine */
(function (root) {
"use strict";
const SHEET_CSS = ${JSON.stringify(SHEET_CSS)};
const GRADE = 3;
${coreJs}
${strandParts.join("\n\n")}
const API = { CODES, makeVersion, versionLabel, parseVersionSpec, SHEET_CSS, LETTERS, Q };
if (typeof module !== "undefined" && module.exports) module.exports = API;
root.G3 = API;
})(typeof window !== "undefined" ? window : globalThis);`;

buildGradeHtml({
  grade: 3,
  globalName: "G3",
  interactiveVar: "VAInteractive",
  engineBundle,
  indexDataJs,
  interactiveJs,
  outPath: path.join(repoRoot, "Grade_3_Worksheet_Generator.html")
});
