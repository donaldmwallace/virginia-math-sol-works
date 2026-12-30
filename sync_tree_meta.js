#!/usr/bin/env node
// Syncs all 456 official Virginia 2023 SOL names & plain-English descriptions from
// va_grade{1..6}_src/index_data.js into skill-trees.html's SOL_META map.
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = __dirname;
const meta = {};
for (let g = 1; g <= 6; g++) {
  const src = fs.readFileSync(path.join(root, `va_grade${g}_src`, "index_data.js"), "utf8");
  const sb = {};
  vm.runInNewContext(src + "\nthis.SOL_INDEX = SOL_INDEX;", sb);
  for (const c of sb.SOL_INDEX.codes) {
    meta[c.code] = [c.desc || "", c.plain || ""];
  }
}

const treePath = path.join(root, "skill-trees.html");
const html = fs.readFileSync(treePath, "utf8");
const json = JSON.stringify(meta).replace(/<\/script>/gi, "<\\/script>");
const markerRe = /\/\*__SOL_META__\*\/[\s\S]*?(?:\/\*__SOL_META_END__\*\/|\{\})/;
if (!markerRe.test(html)) {
  throw new Error("Could not find /*__SOL_META__*/ marker in skill-trees.html");
}
const updated = html.replace(markerRe, `/*__SOL_META__*/${json}/*__SOL_META_END__*/`);
fs.writeFileSync(treePath, updated, "utf8");
console.log(`Synced ${Object.keys(meta).length} SOL descriptions into skill-trees.html (${(updated.length / 1024).toFixed(1)} KB).`);
