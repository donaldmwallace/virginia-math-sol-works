#!/usr/bin/env node
// Builds and verifies Virginia 2023 Math SOL Interactive Worksheet Generators (Grades 1–6).
// Usage:
//   node build_all.js           # build all 6 grades
//   node build_all.js 4 6       # build selected grades only
"use strict";
const { execFileSync } = require("child_process");
const fs = require("fs");
const path = require("path");

const repoRoot = __dirname;
const ALL_GRADES = [1, 2, 3, 4, 5, 6];

const rawArgs = process.argv.slice(2);
let grades = ALL_GRADES;
if (rawArgs.length > 0) {
  grades = rawArgs.map(arg => {
    const n = Number(arg);
    if (!Number.isInteger(n) || n < 1 || n > 6) {
      console.error(`Invalid grade argument "${arg}". Expected integers 1..6.`);
      process.exit(1);
    }
    return n;
  });
}

const startedAll = Date.now();
const summary = [];

for (const g of grades) {
  const script = path.join(repoRoot, `va_grade${g}_src`, "build.js");
  const outFile = path.join(repoRoot, `Grade_${g}_Worksheet_Generator.html`);
  const t0 = Date.now();
  console.log(`\n=== Building Grade ${g} ===`);
  execFileSync(process.execPath, [script], { stdio: "inherit" });
  const elapsedMs = Date.now() - t0;
  const sizeKB = (fs.statSync(outFile).size / 1024).toFixed(1);
  summary.push({ grade: g, file: path.basename(outFile), sizeKB, elapsedMs });
}

if (grades.length === ALL_GRADES.length) {
  console.log("\n=== Building Math Forest Games Hub (All 456 SOLs) ===");
  execFileSync(process.execPath, [path.join(repoRoot, "build_games.js")], { stdio: "inherit" });
  console.log("\n=== Syncing 456 SOL Descriptions into Skill Trees ===");
  execFileSync(process.execPath, [path.join(repoRoot, "sync_tree_meta.js")], { stdio: "inherit" });
}

const totalSec = ((Date.now() - startedAll) / 1000).toFixed(2);
console.log("\n=== Build Summary ===");
for (const row of summary) {
  console.log(`  Grade ${row.grade}: ${row.file} (${row.sizeKB} KB) in ${(row.elapsedMs / 1000).toFixed(2)}s`);
}
console.log(`All ${summary.length} grade build(s) passed in ${totalSec}s.`);
