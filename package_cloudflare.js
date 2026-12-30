#!/usr/bin/env node
// Stages only the public static site files into dist/ for clean Cloudflare Pages deployment.
const fs = require("fs");
const path = require("path");

const root = __dirname;
const outDir = path.join(root, "dist");

const PUBLIC_FILES = [
  "index.html",
  "invite.html",
  "skill-trees.html",
  "games.html",
  "Grade_1_Worksheet_Generator.html",
  "Grade_2_Worksheet_Generator.html",
  "Grade_3_Worksheet_Generator.html",
  "Grade_4_Worksheet_Generator.html",
  "Grade_5_Worksheet_Generator.html",
  "Grade_6_Worksheet_Generator.html",
  "teacher_email_script.gs",
  "_headers"
];

fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(outDir, { recursive: true });

let totalBytes = 0;
for (const file of PUBLIC_FILES) {
  const src = path.join(root, file);
  if (!fs.existsSync(src)) {
    throw new Error(`Missing required site file: ${file}`);
  }
  const dest = path.join(outDir, file);
  fs.copyFileSync(src, dest);
  totalBytes += fs.statSync(dest).size;
}

console.log(`Staged ${PUBLIC_FILES.length} files into dist/ (${(totalBytes / 1024 / 1024).toFixed(2)} MB) for Cloudflare Pages.`);
