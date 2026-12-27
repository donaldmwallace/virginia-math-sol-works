/* Grade 5 Virginia SOL worksheet engine. Built from tools/src by tools/build.js. Edit the src files, not this one. */
(function (root) {
"use strict";
const SHEET_CSS = "/* Worksheet page styles. Every rule is scoped to .paper so the app's own styles never collide. */\n.paper { width: 8.5in; height: 11in; padding: 0.55in 0.6in; box-sizing: border-box; background: #fff; color: #111;\n  font-family: AH, Arial, sans-serif; font-size: 15pt; overflow: hidden; position: relative; text-align: left; line-height: normal; }\n.paper * { box-sizing: border-box; }\n.paper .page { height: 9.7in; display: flex; flex-direction: column; position: relative; }\n.paper .top { display: flex; justify-content: space-between; font-size: 13pt; }\n.paper .top span { border-bottom: 1.2px solid #111; display: inline-block; width: 2.6in; height: 1.1em; vertical-align: bottom; }\n.paper .top .date span { width: 1.4in; }\n.paper .titlebar { position: relative; margin-top: 0.5in; border-top: 1.6px solid #111; height: 0; }\n.paper .title { position: absolute; left: 50%; transform: translate(-50%, -55%); background: #fff; border: 1.6px solid #111; border-radius: 999px;\n  padding: 4pt 18pt; font-size: 21pt; font-weight: 700; white-space: nowrap; text-align: center; line-height: 1.1; }\n.paper .title small { display: block; font-size: 10.5pt; font-weight: 400; }\n.paper .tag { position: absolute; right: 0; top: -16pt; font-size: 9.5pt; letter-spacing: 0.04em; }\n.paper .box { min-height: 0; border: 1.6px solid #111; border-top: none; border-radius: 0 0 14px 14px; padding: 0.38in 0.3in 0.2in; flex: 1; display: flex; flex-direction: column; }\n.paper .dir { font-size: 13.5pt; margin: 0 0 12pt; line-height: 1.35; }\n.paper .dir b { font-weight: 700; }\n.paper .example { border: 1.3px dashed #555; border-radius: 10px; padding: 8pt 12pt; margin-bottom: 14pt; font-size: 13pt; display: flex; align-items: center; gap: 14pt; flex-wrap: wrap; }\n.paper .example .lbl { font-weight: 700; font-size: 11pt; letter-spacing: 0.06em; text-transform: uppercase; }\n.paper .example .eq { display: flex; align-items: center; gap: 6pt; }\n.paper .part { font-size: 12pt; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; margin: 4pt 0 2pt; border-bottom: 1px solid #999; padding-bottom: 2pt; }\n.paper .grid2 { display: grid; grid-template-columns: 1fr 1fr; column-gap: 0.4in; }\n.paper .grid4 { display: grid; grid-template-columns: repeat(4, 1fr); column-gap: 0.2in; }\n.paper .grid3 { display: grid; grid-template-columns: 1fr 1fr 1fr; column-gap: 0.3in; }\n.paper .item { display: flex; align-items: center; gap: 7pt; padding: 9pt 0; }\n.paper .qn { font-size: 12.5pt; width: 22pt; text-align: right; flex: none; }\n.paper .op { font-size: 16pt; padding: 0 1pt; }\n.paper .fr { display: inline-flex; flex-direction: column; align-items: center; vertical-align: middle; font-size: 15pt; line-height: 1.12; margin: 0 1pt; }\n.paper .fr .nu { border-bottom: 1.3px solid currentColor; padding: 0 3pt; }\n.paper .fr .de { padding: 0 3pt; }\n.paper .wh { font-size: 19pt; vertical-align: middle; margin-right: 1pt; }\n.paper .expr { display: inline-flex; align-items: center; gap: 7pt; width: 1.45in; justify-content: flex-start; }\n.paper .expr .eqs { margin-left: auto; }\n.paper .ansbox { width: 0.95in; height: 0.6in; border: 1.3px solid #111; border-radius: 9px; flex: none; }\n.paper .lcd { font-size: 10.5pt; color: #333; margin-left: 29pt; margin-top: -6pt; }\n.paper .lcd i { display: inline-block; border-bottom: 1px solid #333; width: 0.45in; font-style: normal; }\n.paper .v { display: grid; grid-template-columns: 22pt 1.05in; align-items: start; padding: 14pt 0 8pt; }\n.paper .vs { display: flex; flex-direction: column; }\n.paper .vr { display: flex; justify-content: flex-end; align-items: center; gap: 6pt; }\n.paper .vans { border-top: 1.4px solid #111; height: 0.95in; display: flex; justify-content: flex-end; align-items: center; margin-top: 2pt; }\n.paper .lcdv { font-size: 10pt; color: #333; }\n.paper .vans { flex-direction: column !important; align-items: flex-end !important; justify-content: flex-start !important; gap: 4pt; padding-top: 4pt; }\n.paper .vrow { display: inline-flex; align-items: center; }\n.paper .vstep { display: flex; align-items: center; gap: 2pt; font-size: 9pt; }\n.paper .vstep .fr { font-size: 9pt; }\n.paper .vstep .op { font-size: 9.5pt; }\n.paper .lcdv i { display: inline-block; border-bottom: 1px solid #333; width: 0.35in; font-style: normal; }\n.paper .vstack { display: grid; grid-template-columns: 16pt auto; align-items: center; row-gap: 2pt; justify-items: end; }\n.paper .vstack .rule { grid-column: 1 / 3; border-top: 1.4px solid #111; width: 100%; height: 0.62in; }\n.paper .vstack .lcdv { grid-column: 1 / 3; font-size: 10pt; color: #333; justify-self: start; }\n.paper .vstack .lcdv i { display: inline-block; border-bottom: 1px solid #333; width: 0.35in; font-style: normal; }\n.paper .cells { display: grid; grid-template-columns: 1fr 1fr; flex: 1; border-top: 1.3px solid #111; margin: 0 -0.3in -0.2in; }\n.paper .cells .kstep { gap: 2pt; }\n.paper .cells .kstep, .paper .cells .kstep .fr { font-size: 9.5pt; }\n.paper .cells .kstep .wh { font-size: 11pt; }\n.paper .cells .kstep .op { font-size: 10pt; }\n.paper .cells { grid-template-rows: 2.0in 1.76in 1.72in minmax(1.42in, 1fr); min-height: 0; }\n.paper .cell { gap: 3pt !important; overflow: hidden; border-right: 1.3px solid #111; border-bottom: 1.3px solid #111; padding: 8pt 12pt; font-size: 13.5pt; line-height: 1.35; display: flex; flex-direction: column; gap: 6pt; }\n.paper .cell:nth-child(2n) { border-right: none; }\n.paper .cell:nth-last-child(-n+2) { border-bottom: none; }\n.paper .cell .q { display: flex; gap: 6pt; }\n.paper .cell .q b { flex: none; }\n.paper .cell .eq { display: flex; align-items: center; gap: 6pt; flex-wrap: wrap; }\n.paper .line { display: inline-block; border-bottom: 1.2px solid #111; width: 1.1in; height: 1.3em; }\n.paper .line.s { width: 0.7in; }\n.paper .small { font-size: 11pt; color: #333; }\n.paper .ee { display: flex; align-items: center; gap: 8pt; }\n.paper .ansbox.sm { width: 0.95in; height: 0.46in; display: inline-flex; align-items: center; justify-content: center; }\n.paper .choices { display: flex; gap: 22pt; margin-left: 20pt; font-size: 17pt; }\n.paper .choices span { border: 1.2px solid #111; border-radius: 999px; width: 0.45in; height: 0.45in; display: inline-flex; align-items: center; justify-content: center; }\n.paper .choices span.circ { border: 3px solid #b3261e; color: #b3261e; font-weight: 700; }\n.paper table.ppw { border-collapse: collapse; margin-top: 4pt; }\n.paper table.ppw td { border: 1.3px solid #111; width: 1.05in; height: 0.42in; text-align: center; padding: 0; }\n.paper table.ppw .hd { border: none; height: auto; font-size: 10.5pt; font-weight: 700; }\n.paper .foot { font-size: 9pt; color: #555; text-align: center; padding-top: 6pt; }\n.paper .key, .paper .keytxt { color: #b3261e; }\n.paper .tagr { font-size: 11pt; }\n.paper .keybanner { font-size: 14pt; font-weight: 700; color: #b3261e; letter-spacing: 0.1em; }\n.paper .kstep { font-size: 12pt; color: #b3261e; display: flex; flex-wrap: wrap; align-items: center; gap: 4pt; margin-left: 29pt; margin-top: -4pt; }\n.paper .kstep .fr { font-size: 12pt; }\n.paper .kstep .wh { font-size: 14pt; }\n.paper .kstep .op { font-size: 13pt; }\n.paper .ansbox.k { border-color: #b3261e; display: inline-flex; align-items: center; justify-content: center; }\n.paper .line { display: inline-block; border-bottom: 1.2px solid #111; min-width: 1.1in; height: 1.3em; text-align: center; vertical-align: bottom; }\n.paper .line.s { min-width: 0.7in; }\n.paper .line.l { min-width: 2.2in; }\n.paper .line.xl { min-width: 4.6in; }\n.paper .line .key { font-weight: 700; }\n.paper .row { display: flex; align-items: center; gap: 8pt; flex-wrap: wrap; padding: 7pt 0; }\n.paper .row .qn { flex: none; }\n.paper .stack { display: flex; flex-direction: column; gap: 4pt; }\n.paper .svgwrap svg { display: block; }\n.paper .mc { display: flex; gap: 14pt; flex-wrap: wrap; margin-left: 30pt; }\n.paper .mc span { display: inline-flex; align-items: center; gap: 4pt; }\n.paper .mc .lt { font-weight: 700; }\n.paper .mc .on { border: 2.4px solid #b3261e; border-radius: 999px; padding: 0 5pt; color: #b3261e; }\n.paper .tbl { border-collapse: collapse; margin: 4pt 0; }\n.paper .tbl td, .paper .tbl th { border: 1.3px solid #111; padding: 4pt 8pt; text-align: center; min-width: 0.7in; height: 0.42in; }\n.paper .tbl th { font-size: 11pt; background: #f2f2f2; }\n.paper .match { display: grid; grid-template-columns: 1fr 1.4in 1fr; row-gap: 14pt; align-items: center; margin: 4pt 30pt; }\n.paper .match .dot { width: 9pt; height: 9pt; border-radius: 50%; background: #111; display: inline-block; }\n.paper .match .l { display: flex; justify-content: space-between; align-items: center; }\n.paper .match .r { display: flex; gap: 10pt; align-items: center; }\n.paper .hint { font-size: 11pt; color: #333; }\n.paper .grid3 .row, .paper .grid2 .row { padding: 6pt 0; }\n.paper .fb { display: inline-flex; vertical-align: middle; }\n.paper .fbx { display: inline-block; width: 0.42in; height: 0.36in; border: 1.2px solid #111; border-radius: 4px; margin: 2pt 0; }\n.paper .fbd { display: inline-block; min-width: 0.42in; text-align: center; padding-top: 1pt; }\n.paper .fb .fr .nu { padding: 0 2pt 2pt; }\n.paper .fb .fr .de { padding: 0 2pt; }\n.paper .cmp { display: inline-flex; width: 0.46in; height: 0.46in; border: 1.3px solid #111; border-radius: 50%; align-items: center; justify-content: center; font-size: 20pt; font-weight: 700; flex: none; }\n.paper .words { display: inline-flex; gap: 10pt; }\n.paper .words span { border: 1.2px solid #111; border-radius: 999px; padding: 1pt 10pt; font-size: 13pt; }\n.paper .words span.on { border: 2.6px solid #b3261e; color: #b3261e; font-weight: 700; }\n.paper .dec { font-size: 17pt; }\n.paper .gi { display: flex; flex-direction: column; align-items: center; gap: 6pt; padding: 6pt 0 4pt; }\n.paper .gq { display: flex; align-items: flex-start; gap: 4pt; }\n.paper .gl { display: flex; align-items: center; gap: 5pt; flex-wrap: nowrap; }\n.paper .ks { color: #b3261e; font-size: 11pt; margin-left: 30pt; margin-top: -3pt; display: flex; align-items: center; gap: 3pt; flex-wrap: wrap; }\n.paper .ks .fr { font-size: 11pt; }\n.paper .ks .wh { font-size: 12pt; }\n.paper .ks .dec { font-size: 11.5pt; }\n.paper .gi .ks { margin-left: 0; }\n.paper .er { padding: 3pt 0; }\n.paper .pat { border: 1.2px solid #777; border-radius: 8px; padding: 3pt 10pt; display: flex; width: fit-content; max-width: 100%; flex-wrap: wrap; gap: 3pt 16pt; align-items: center; font-size: 13pt; margin: 3pt 0 3pt; }\n.paper .pe { display: inline-flex; align-items: center; gap: 3pt; }\n.paper .pe .op { font-size: 13pt; }\n.paper .pat .dec { font-size: 14pt; }\n.paper .pat .fr { font-size: 13pt; }\n.paper .tight .row { padding: 3pt 0; }\n.paper .cline { display: flex; align-items: center; gap: 22pt; flex-wrap: wrap; }\n.paper .v2 .cell .q > div { min-width: 0; }\n.paper .pdir { font-size: 12.5pt; margin: 2pt 0 4pt; }\n.paper .v2 .cell .ks { margin-left: 0; margin-top: 2pt; }\n.paper .v2 .cell .row { padding: 3pt 0; }\n.paper .v2 .cell .small { font-size: 11.5pt; }\n.paper .v2 .cell .svgwrap { margin: 2pt 0; }\n.paper .v2 .cells .cell { font-size: 13pt; }\n.paper .lbl2 { font-size: 11pt; color: #333; }\n.paper .mt { display: grid; align-items: center; }\n.paper .mt .ml, .paper .mt .mr { display: flex; align-items: center; gap: 8pt; }\n.paper .mt .ml { justify-content: flex-end; }\n.paper .mt .mr { justify-content: flex-start; }\n.paper .dotb { width: 9pt; height: 9pt; border-radius: 50%; background: #111; display: inline-block; flex: none; }\n.paper .lt2 { font-weight: 700; font-size: 13pt; }\n.paper .yn { display: flex; align-items: center; gap: 8pt; }\n.paper .pair { display: inline-flex; align-items: center; gap: 6pt; min-width: 1.55in; }\n.paper .cmpi { display: flex; align-items: center; gap: 10pt; }\n.paper .ordl { display: flex; align-items: flex-end; gap: 6pt; margin: 4pt 0 0 30pt; }\n.paper .ordl .slot { display: flex; flex-direction: column; align-items: center; }\n.paper .ordl .slot .line { min-width: 0.95in; height: 0.5in; display: inline-flex; align-items: center; justify-content: center; }\n.paper .ordl .slot small { font-size: 9.5pt; color: #444; height: 12pt; }\n.paper .set { font-size: 15pt; display: flex; gap: 22pt; align-items: center; margin-left: 30pt; }\n.paper .airy .row { padding: 11pt 0; }\n.paper .wl { border-bottom: 1.2px solid #111; height: 0.36in; margin-left: 30pt; }\n.paper .v2 .mc { margin-left: 30pt; margin-top: 2pt; }\n.paper .v2 .mc .dec { font-size: 15pt; }\n.paper .ks .key { color: #b3261e; }\n.paper .v2 .cells .cell { padding: 6pt 10pt; font-size: 12.5pt; line-height: 1.25; }\n.paper .v2 .cell .pat { padding: 2pt 8pt; margin: 3pt 0 2pt; gap: 2pt 12pt; }\n.paper .v2 .cell .pat .fr { font-size: 12pt; } .paper .v2 .cell .pat .dec { font-size: 13pt; }\n.paper .v2 .cell .ks { font-size: 10.5pt; }\n.paper .yn { flex-wrap: nowrap; }\n.paper .pair { min-width: 1.3in; }\n.paper .eqk { display: flex; align-items: center; flex-wrap: wrap; gap: 0 12pt; }\n.paper .eqk .ks { margin: 0; }\n.paper .v2 .cell .ansbox { height: 0.5in !important; }\n.paper .mcl { display: flex; align-items: center; gap: 8pt; padding: 5pt 0; }\n.paper .mcl .mc { margin: 0 0 0 12pt; }\n.paper .ks { min-height: 14pt; line-height: 14pt; }\n.paper .ksp { height: 14pt; }\n.paper .v2 .cells .cell { contain: strict; }\n.paper .v2 .fbx { width: 0.4in; height: 0.31in; }\n.paper .ks { min-height: 0.27in; line-height: 1.1; }\n.paper .ksp { height: 0.27in; }\n.paper .ks .fr { font-size: 9.5pt; line-height: 1.05; }\n.paper .v2 .cells .cell { padding: 5pt 10pt; line-height: 1.2; }\n.paper .v2 .cell .row { padding: 1pt 0; }\n.paper .v2 .cell .pat { margin: 2pt 0 1pt; }\n.paper .v2 .cell .ansbox { height: 0.46in !important; }\n.paper .v2 .cell .ks { min-height: 0.24in; }\n.paper .mcall { display: flex; align-items: center; gap: 6pt; padding: 6pt 0; }\n.paper .mcall .mc { margin: 0 0 0 6pt; gap: 12pt; }\n.paper .ordl .slot .line { height: 0.36in; }\n.paper .ksi { margin: 0 0 0 10pt; min-height: 0; }\n.paper .cline .pdir { margin: 0; }\n.paper .tight .row { padding: 1pt 0; }\n.paper .fb .fr .nu, .paper .fb .fr .de { display: flex; justify-content: center; line-height: 1; }\n.paper .fb .fbx { margin: 2pt 0; display: block; }\n.paper .v2 .box { padding-top: 0.34in; padding-bottom: 0.1in; }\n.paper .v2 .example { margin-bottom: 10pt; }\n.paper .fr.sm { font-size: 12pt; line-height: 1.05; }\n.paper .arrs { display: flex; flex-wrap: wrap; align-items: flex-end; gap: 4pt 10pt; margin: 2pt 0 2pt 24pt; }\n.paper .arr { display: inline-flex; flex-direction: column; align-items: flex-start; gap: 1pt; }\n.paper .arr small { font-size: 9.5pt; color: #444; }\n.paper .example .arrs { margin: 0; }\n.paper .pcbox { padding: 4pt 0 8pt; }\n.paper .line.xs { width: auto; min-width: 0.45in; }\n.paper .pairs { display: flex; flex-wrap: wrap; gap: 4pt 18pt; font-size: 14pt; }\n.paper .bank { display: flex; flex-wrap: wrap; justify-content: center; gap: 10pt 26pt; border: 1.3px dashed #555; border-radius: 10px; padding: 10pt 14pt; font-size: 18pt; margin: 4pt 0 10pt; }\n.paper .sorts { display: flex; gap: 10pt; }\n.paper .sbox { border: 1.4px solid #111; border-radius: 8px; min-height: 1.5in; display: flex; flex-direction: column; }\n.paper .sh { font-weight: 700; text-align: center; border-bottom: 1.2px solid #111; padding: 3pt; font-size: 14pt; }\n.paper .sb { padding: 8pt; font-size: 17pt; display: flex; flex-wrap: wrap; gap: 6pt 14pt; align-content: flex-start; }\n.paper table.chart { border-collapse: collapse; margin: 6pt auto; }\n.paper table.chart td { border: 1.3px solid #111; width: 0.6in; height: 0.6in; text-align: center; font-size: 17pt; }\n.paper table.chart td span { display: inline-flex; width: 0.46in; height: 0.46in; align-items: center; justify-content: center; border-radius: 50%; }\n.paper table.chart td span.pc { border: 2.6px solid #b3261e; color: #b3261e; font-weight: 700; }\n.paper table.tchart { border-collapse: collapse; margin-top: 3pt; }\n.paper table.tchart th, .paper table.tchart td { border: 1.2px solid #111; padding: 2pt 8pt; height: 0.36in; min-width: 0.9in; text-align: center; font-size: 12pt; }\n.paper table.tchart td { font-size: 15pt; }\n.paper .defs { display: flex; flex-direction: column; gap: 3pt; font-size: 12pt; line-height: 1.3; }\n.paper .tree { display: flex; flex-direction: column; align-items: center; padding: 4pt 0 10pt; }\n.paper .tree > .row { align-self: flex-start; padding: 0; }\n.paper .tw { min-height: 1.5in; display: flex; align-items: flex-start; justify-content: center; }\n.paper .prod { font-size: 15pt; display: flex; align-items: center; gap: 4pt; margin-top: 4pt; }\n.paper .pbox { display: inline-flex; width: 0.42in; height: 0.42in; border: 1.3px solid #111; border-radius: 50%; align-items: center; justify-content: center; vertical-align: middle; }\n.paper .mc1 .mc { margin-left: 0; flex-direction: column; gap: 4pt; }\n.paper .v2 .cell .mc { margin-left: 0; gap: 6pt 14pt; }\n.paper .line.m { min-width: 1.7in; }\n.paper .prod { white-space: nowrap; gap: 2pt; font-size: 14pt; }\n.paper .prod .pbox { width: 0.36in; height: 0.36in; }\n.paper .tree { padding: 2pt 0 8pt; }\n.paper .pcbox { padding: 2pt 0 6pt; }\n.paper .pcbox .row { padding: 4pt 0; }\n.paper .sbox { min-height: 1.25in; }\n.paper .row.nw { flex-wrap: nowrap; }\n.paper .line.m { min-width: 1.5in; }\n.paper .line.m .key, .paper .line.l .key { font-size: 12.5pt; }\n.paper .line.m .key { font-size: 11.5pt; }\n.paper .pcbox .row, .paper .er .row { column-gap: 7pt; }\n.paper .example .exp { display: inline-flex; align-items: center; gap: 5pt; margin-right: 14pt; }\n.paper .example .exp b.exl { font-size: 11pt; color: #555; }\n.paper .example .eq { flex-wrap: wrap; row-gap: 4pt; }\n.paper .example .mc { margin-left: 8pt; }\n.paper .pcx { display: inline-flex; width: 0.38in; height: 0.38in; border: 2.4px solid #b3261e; border-radius: 50%; align-items: center; justify-content: center; color: #b3261e; font-weight: 700; }\n.paper .part .pd { text-transform: none; letter-spacing: 0; font-weight: 400; font-size: 12.5pt; margin-left: 10pt; }\n.paper .orow { display: flex; align-items: flex-end; gap: 10pt; padding: 6pt 0 0; }\n.paper .orow .set { margin-left: 0; gap: 14pt; min-width: 2.1in; padding-bottom: 14pt; }\n.paper .orow .ordl { margin: 0; }\n.paper .orow .ordl .slot .line { min-width: 0.85in; }\n.paper .orow .arrow { padding-bottom: 16pt; font-size: 16pt; color: #555; }\n.paper .orow .qn { padding-bottom: 16pt; }\n.paper .v1 .example { padding: 5pt 12pt; margin-bottom: 8pt; }\n.paper table.ppw td { height: 0.38in; }\n.paper .example { display: grid; grid-template-columns: auto minmax(0, 1fr); align-items: center; column-gap: 12pt; }\n.paper .example .eq { display: flex; flex-wrap: wrap; align-items: center; gap: 4pt 6pt; min-width: 0; }\n.paper .example .exp { margin-right: 10pt; }\n.paper .cell .pairs { display: grid; grid-template-columns: auto auto; justify-content: start; gap: 14pt 16pt; font-size: 14pt; margin-top: 6pt; }\n.paper .cell .pairs .line.xs { min-width: 0.55in; height: 1.4em; }\n.paper .cell table.tchart th, .paper .cell table.tchart td { height: 0.3in; padding: 1pt 6pt; }\n.paper .bank.sm { padding: 5pt 10pt; font-size: 16pt; margin: 2pt 0 6pt; }\n.paper .sorts.sm .sbox { min-height: 0.95in; }\n.paper .v1 .example { font-size: 12pt; }\n.paper .v1 .example .fr { font-size: 13pt; }\n.paper .v1 .example .wh { font-size: 16pt; }\n.paper .v1 table.ppw td { height: 0.35in; }\n.paper .mn { display: inline-flex; align-items: center; vertical-align: middle; }\n.paper .nw { display: inline-flex; align-items: center; gap: 4pt; white-space: nowrap; }\n.paper .v1 .cells .cell { padding: 6pt 11pt; line-height: 1.27; }\n.paper .v1 .example { font-size: 11.5pt; padding: 4pt 10pt; }\n.paper .v1 .example .fr { font-size: 12pt; }\n.paper .v1 .example .wh { font-size: 15pt; }\n.paper .v1 .example .op { font-size: 14pt; }\n.paper .v1 .box { padding-top: 0.3in; }\n.paper .v1 .dir { margin-bottom: 8pt; }\n.paper .v1 .example { margin-bottom: 6pt; row-gap: 0; }\n.paper .v1 .example .eq { row-gap: 0; }\n.paper .v1 table.ppw td { height: 0.33in; }\n.paper .v1 table.ppw { margin-top: 2pt; }\n.paper .orow { gap: 6pt; }\n.paper .orow .set { min-width: 1.7in; gap: 10pt; }\n.paper .orow .ordl { gap: 3pt; }\n.paper .orow .ordl .slot .line { min-width: 0.72in; }\n.paper .orow { flex-wrap: wrap; row-gap: 0; }\n.paper .orow .set { min-width: 1.5in; }\n.paper .orow .ordl .slot .line { min-width: 0.7in; }\n.paper .orow { flex-wrap: wrap; padding-top: 4pt; }\n.paper .orow .arrow { display: none; }\n.paper .orow .set { padding-bottom: 0; min-width: 0; }\n.paper .orow .qn { padding-bottom: 2pt; }\n.paper .orow .ordl { flex-basis: 100%; margin: 2pt 0 0 30pt; }\n.paper .orow .ordl .slot .line { min-width: 0.95in; height: 0.36in; }\n.paper .mcall { padding: 4pt 0; }\n\n/* choices with no letters (inside lettered boxes): each choice is its own target */\n.paper .mc.nl > span { border: 2.4px solid transparent; border-radius: 999px; padding: 0 5pt; }\n.paper .mc.nl > span.on { border-color: #b3261e; }\n.paper .v2 .cell .mc.nl { gap: 4pt 16pt; }\n.paper .mc1 .mc.nl { align-items: flex-start; gap: 0; }\n.paper .example .exstack { display: inline-flex; flex-direction: column; gap: 4pt; }\n/* a fraction written on an order line sits above the line, not on it */\n.paper .ordl .slot .line { align-items: flex-end; padding-bottom: 3pt; box-sizing: border-box; overflow: visible; }\n.paper .ordl .slot .line .key .fr { font-size: 12pt; line-height: 1.05; }\n.paper .ordl .slot .line .key .mn { align-items: flex-end; }\n.paper .example .exc { display: inline; }\n.paper .example .exm { display: inline-flex; align-items: center; gap: 5pt; flex-wrap: wrap; }\n\n/* ---------------------------------------------------------------- Computation and Estimation */\n/* word problems in cells: the story, an equation line, room to work, the answer line at the bottom */\n.paper .wpc .cell .q { flex: 1; min-height: 0; }\n.paper .wpc .cell .q > div { display: flex; flex-direction: column; min-height: 0; }\n.paper .wp { flex: 1; display: flex; flex-direction: column; min-height: 0; gap: 4pt; }\n.paper .wpt { font-size: 13pt; line-height: 1.32; }\n.paper .wpe, .paper .wpa { display: flex; align-items: flex-end; gap: 6pt; font-size: 12.5pt; }\n.paper .wpe .line.wpl { min-width: 0; flex: 1; }\n.paper .wpa .line.wpal { min-width: 1.15in; }\n.paper .wpe .line .key, .paper .wpa .line .key { font-size: 13pt; }\n.paper .wpw { flex: 1; min-height: 0.45in; }\n.paper .wks { color: #b3261e; font-size: 12pt; line-height: 1.4; padding-top: 4pt; }\n.paper .wpu { font-size: 12.5pt; }\n.paper .wpx { font-size: 12pt; line-height: 1.3; max-width: 4.9in; }\n.paper .nbox { display: inline-flex; height: 0.42in; border: 1.3px solid #111; border-radius: 6px; align-items: center; justify-content: center; font-size: 15pt; vertical-align: middle; flex: none; }\n.paper .nbox .key { font-weight: 700; }\n.paper .abt { font-size: 12.5pt; color: #333; }\n.paper .erc .row { padding: 2pt 0; }\n.paper .erc { padding: 1pt 0; }\n.paper .wpw.nowork { flex: 0 0 auto; min-height: 0; }\n.paper .cell .nbox { height: 0.36in; font-size: 13pt; }\n.paper .wp .row { padding: 2pt 0; }\n.paper .wp .words span { font-size: 12pt; padding: 0 8pt; }\n.paper .wp .words { gap: 7pt; }\n.paper .wpx.small { font-size: 10.5pt; color: #333; }\n.paper table.tqa { border-collapse: collapse; font-size: 12pt; margin-top: 2pt; }\n.paper table.tqa td { padding: 3pt 6pt 3pt 0; vertical-align: bottom; }\n.paper table.tqa .line.s { min-width: 0.6in; }\n/* list the multiples (5.CE.2.a) */\n.paper .litem { display: grid; grid-template-columns: 1.3in 1.25in auto 1fr; align-items: end; row-gap: 3pt; padding: 4pt 0 14pt; }\n.paper .litem .lq { display: flex; align-items: center; gap: 4pt; font-size: 15pt; white-space: nowrap; }\n.paper .litem .line { height: 0.3in; }\n.paper .mlab { font-size: 12.5pt; padding-bottom: 2pt; }\n.paper .mcells { display: inline-flex; gap: 5pt; }\n.paper .lcmans { justify-self: end; font-size: 14pt; }\n.paper .mcell { width: 0.44in; height: 0.3in; border-bottom: 1.2px solid #111; display: inline-flex; align-items: flex-end; justify-content: center; font-size: 13.5pt; padding-bottom: 1pt; }\n.paper .mcell.mc2 { color: #b3261e; font-weight: 700; border: 2.2px solid #b3261e; border-radius: 999px; }\n/* fractions inside stories and fraction answer lines */\n.paper .fr.sf { font-size: 12.5pt; line-height: 1.02; margin: 0 1pt; }\n.paper .wh.sf { font-size: 14pt; }\n.paper .wpt .mn { vertical-align: middle; }\n.paper .line.wplf { height: 0.5in; display: inline-flex; align-items: flex-end; justify-content: center; padding-bottom: 2pt; }\n.paper .line.wplf .key { display: inline-flex; align-items: center; gap: 3pt; }\n.paper .line.wplf .key .fr { font-size: 12pt; line-height: 1.02; }\n.paper .line.wplf .key .wh { font-size: 14pt; }\n.paper .line.wplf .key .op { font-size: 13pt; }\n.paper .kfs { display: flex; align-items: center; gap: 3pt; flex-wrap: wrap; color: #b3261e; font-size: 11pt; margin-bottom: 2pt; }\n.paper .kfs .fr { font-size: 10.5pt; line-height: 1.02; }\n.paper .kfs .wh { font-size: 12pt; }\n.paper .kfs .op { font-size: 11pt; }\n.paper .wfg { padding: 8pt 0 6pt; }\n.paper .wfg .gl { margin-top: 2pt; }\n.paper .cell table.tqa td { padding: 1pt 6pt 1pt 0; font-size: 12pt; }\n.paper .cell table.tqa td:last-child { white-space: nowrap; }\n.paper .cell table.tqa .words span { font-size: 12pt; padding: 0 8pt; }\n/* vertical multiplication and long division (5.CE.3) */\n.paper .vm { display: flex; align-items: flex-start; gap: 4pt; padding: 8pt 0 4pt; flex-wrap: wrap; }\n.paper .vmb { display: flex; flex-direction: column; align-items: flex-end; min-width: 1.05in; font-size: 18pt; font-variant-numeric: tabular-nums; letter-spacing: 0.04em; }\n.paper .vmr { display: flex; justify-content: flex-end; align-items: center; gap: 10pt; width: 100%; }\n.paper .vx { font-size: 16pt; margin-right: auto; padding-left: 4pt; }\n.paper .vmrule { border-top: 1.6px solid #111; width: 100%; margin-top: 2pt; }\n.paper .vmw { width: 100%; display: flex; justify-content: flex-end; align-items: flex-start; padding-top: 3pt; }\n.paper .vmw .key { font-weight: 700; font-size: 18pt; }\n.paper .vme { flex-basis: 100%; display: flex; align-items: center; gap: 5pt; margin: 0 0 4pt 26pt; font-size: 12pt; }\n.paper .ld { display: flex; align-items: flex-start; gap: 4pt; padding: 8pt 0 4pt; flex-wrap: wrap; }\n.paper .ldb { display: inline-flex; flex-direction: column; font-size: 18pt; font-variant-numeric: tabular-nums; letter-spacing: 0.04em; }\n.paper .ldq { height: 0.38in; display: flex; justify-content: flex-end; align-items: flex-end; padding-right: 4pt; }\n.paper .ldq .key { font-weight: 700; }\n.paper .ldl { display: flex; align-items: stretch; }\n.paper .ldd { padding: 2pt 6pt 0 0; }\n.paper .ldv { border-top: 1.6px solid #111; border-left: 1.6px solid #111; border-top-left-radius: 0 0; padding: 2pt 8pt 0 8pt; min-width: 0.9in; text-align: right; position: relative; }\n.paper .ldw { width: 100%; }\n.paper .ldn { flex-basis: 100%; margin-left: 26pt; }\n/* order of operations (5.CE.4) */\n.paper .xe { display: inline-flex; align-items: baseline; gap: 5pt; font-size: 17pt; white-space: nowrap; font-weight: 400; }\n.paper .xe .op { font-size: 17pt; padding: 0; }\n.paper .xe .xo { margin-right: -3pt; }\n.paper .xe .xc { margin-left: -3pt; }\n.paper .xe .nx { display: inline-flex; align-items: baseline; gap: 5pt; border-bottom: 2px solid #111; padding-bottom: 1pt; }\n.paper .key .xe .nx, .paper .xe.k .nx { border-bottom-color: #b3261e; }\n.paper b.xe { font-weight: 700; }\n.paper .xe.sm { font-size: 14pt; gap: 4pt; }\n.paper .xe.sm .op { font-size: 14pt; }\n.paper .xe.sm .nx { gap: 4pt; }\n.paper .xe.wide { gap: 9pt; font-size: 15.5pt; }\n.paper .xe.wide .op { font-size: 15.5pt; }\n.paper .xe.wide .xo { margin-right: -6pt; }\n.paper .xe.wide .xc { margin-left: -6pt; }\n.paper .xe .xp.key { font-weight: 700; }\n.paper .o4c { display: flex; flex-direction: column; gap: 1pt; }\n.paper .osl { display: flex; align-items: flex-end; gap: 6pt; height: 0.44in; }\n.paper .osl.t { height: 0.39in; }\n.paper .ose { font-size: 16pt; padding-bottom: 2pt; }\n.paper .osln { flex: 1; border-bottom: 1.2px solid #111; height: 100%; display: flex; align-items: flex-end; padding: 0 0 3pt 4pt; min-width: 0; }\n.paper .osln .key .xe { font-size: 15pt; gap: 4pt; }\n.paper .osln .key .xe .op { font-size: 15pt; }\n.paper .o4r { display: flex; align-items: center; gap: 4pt 16pt; flex-wrap: wrap; font-size: 12pt; border: 1.2px solid #777; border-radius: 8px; padding: 3pt 10pt; margin: 0 0 8pt; width: fit-content; }\n.paper .o4r b { display: inline-flex; width: 15pt; height: 15pt; border-radius: 50%; background: #111; color: #fff; align-items: center; justify-content: center; font-size: 9.5pt; margin-right: 4pt; vertical-align: middle; }\n.paper .o4r .o4rt { font-weight: 700; }\n.paper .xe.oe { align-items: flex-end; gap: 3pt; }\n.paper .oo { display: inline-flex; flex-direction: column; align-items: center; gap: 2pt; }\n.paper .oc { width: 0.32in; height: 0.32in; border: 1.3px solid #111; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; font-size: 13pt; font-weight: 700; }\n.paper .oc.k { border: 2px solid #b3261e; color: #b3261e; }\n.paper .example .xe.oe { font-size: 15pt; }\n.paper .example .xe.oe .op { font-size: 15pt; }\n.paper .example .oc { width: 0.27in; height: 0.27in; font-size: 11pt; }\n.paper .words span.exon { border: 2.4px solid #111; font-weight: 700; }\n.paper .o4rows { flex: 1; display: flex; flex-direction: column; justify-content: space-around; }\n.paper .o4rows.sm { flex: none; }\n.paper .o4row { display: flex; align-items: flex-end; gap: 10pt; padding: 4pt 0; }\n.paper .o4row .qn { padding-bottom: 4pt; }\n.paper .o4row .xe { min-width: 1.9in; }\n.paper .o4f { font-size: 12.5pt; padding-bottom: 5pt; }\n.paper .o4row .words { padding-bottom: 3pt; gap: 7pt; }\n.paper .o4row .words span { font-size: 12pt; padding: 0 8pt; }\n.paper .example .o4f { padding: 0 0 0 8pt; }\n.paper table.o4t { border-collapse: collapse; font-size: 12.5pt; margin-top: 4pt; }\n.paper table.o4t td { padding: 3pt 8pt 1pt 0; vertical-align: bottom; }\n.paper table.o4t .line { min-width: 1.35in; }\n.paper table.o4w { border-collapse: collapse; margin: 0; }\n.paper table.o4w td { padding: 1pt 4pt 1pt 0; vertical-align: middle; }\n.paper table.o4w .words span { font-size: 11.5pt; padding: 0 7pt; }\n.paper .o4cmp { display: flex; align-items: flex-start; gap: 8pt; margin-top: 6pt; }\n.paper .o4cmp .col { display: flex; flex-direction: column; align-items: center; gap: 6pt; }\n.paper .o4cmp .cmp { margin-top: -6pt; }\n.paper .o4wk { flex: 1; }\n.paper .wpc .o4c, .paper .wpc .stack { flex: 1; min-height: 0; }\n.paper .o4lab { font-size: 12pt; color: #333; }\n.paper .o4pr { padding: 8pt 0 !important; }\n.paper .o4so { display: grid; grid-template-columns: auto auto; gap: 5pt 10pt; align-items: center; justify-content: start; margin-top: 2pt; font-size: 14pt; }\n.paper .o4ch .mc { display: grid; grid-template-columns: auto auto; gap: 6pt 18pt; justify-content: start; margin-top: 4pt; }\n/* measurement (5.MG.1) */\n.paper .mrow { display: flex; align-items: center; gap: 10pt; padding: 5pt 0; font-size: 13.5pt; }\n.paper .mrow .mt { flex: 1; }\n.paper .mrow .words span { font-size: 12.5pt; }\n.paper .mrow2 { padding: 3pt 0 4pt; font-size: 13.5pt; }\n.paper .mrt { display: flex; align-items: center; gap: 8pt; }\n.paper .mro { margin: 3pt 0 0 30pt; }\n.paper .mro .words span, .paper .mgcell .words span, .paper .cell .words span { font-size: 12pt; padding: 0 8pt; }\n.paper .mq { font-size: 13.5pt; margin: 4pt 0; }\n.paper .mleg { font-size: 11pt; }\n.paper .mrul { display: flex; align-items: flex-end; gap: 10pt; padding: 4pt 0 6pt; }\n.paper .mrul .qn { padding-bottom: 14pt; }\n.paper .mra { display: inline-flex; align-items: flex-end; gap: 6pt; padding-bottom: 10pt; font-size: 13pt; }\n.paper .mgcell { display: flex; flex-direction: column; align-items: flex-start; gap: 4pt; height: 100%; }\n.paper .mgcell .mcs { flex: 1; display: flex; align-items: center; }\n.paper .mgcell .mra { padding-bottom: 0; }\n.paper .mpair { display: flex; align-items: flex-end; gap: 10pt; margin: 2pt 0; }\n.paper .mpair .small { padding-bottom: 30pt; }\n.paper .mcv { display: flex; align-items: flex-end; gap: 7pt; padding: 7pt 0; font-size: 14pt; }\n.paper .mcv .mcq { min-width: 1.95in; text-align: right; white-space: nowrap; }\n.paper .mcv, .paper .mcv .mrule, .paper .mcv .ksi { white-space: nowrap; }\n.paper .mcv .mcu2 { min-width: 1.05in; }\n.paper .mrule { font-size: 11pt; color: #444; border: 1px solid #999; border-radius: 6px; padding: 1pt 6pt; white-space: nowrap; display: inline-block; }\n.paper .mcv .ksi { margin-left: 4pt; padding-bottom: 2pt; }\n.paper .mtabs { display: flex; gap: 0.16in; justify-content: space-between; flex-wrap: nowrap; margin: 4pt 0 0 0; }\n.paper .mtabs:has(> .mtab:nth-child(2):last-child) { justify-content: flex-start; gap: 0.5in; }\n.paper .mtab { display: flex; flex-direction: column; align-items: center; gap: 4pt; }\n.paper .mtr { font-size: 11pt; font-weight: 700; white-space: nowrap; }\n.paper .tbl.mt2 td { height: 0.4in; min-width: 0.95in; font-size: 14pt; }\n.paper .tbl.mt2 th { font-size: 11pt; }\n.paper .mrule2 { font-size: 11.5pt; color: #333; border: 1px solid #999; border-radius: 6px; padding: 1pt 7pt; width: fit-content; margin: 2pt 0; }\n.paper .mcq2 { font-size: 13.5pt; }\n.paper .ordl.mord { margin: 2pt 0 0 0; gap: 8pt; }\n.paper .ordl.mord .slot .line { min-width: 0.58in; width: auto; }\n.paper .mc1.mcsm .mc { font-size: 12pt; }\n.paper .mc1.mcsm .mc.nl > span { padding: 0 4pt; }\n/* perimeter, area, volume (5.MG.2) */\n.paper .mg2c { display: flex; flex-direction: column; gap: 3pt; height: 100%; }\n.paper .mg2c > .svgwrap { flex: 1; display: flex; align-items: center; min-height: 0; }\n.paper .mg2c .row { padding: 1pt 0; }\n.paper table.mg2t td { padding: 2pt 6pt 2pt 0; font-size: 12pt; }\n.paper .mvrows { flex: 1; display: flex; flex-direction: column; justify-content: space-around; }\n.paper .mro2 { display: flex; align-items: center; gap: 10pt; flex-wrap: wrap; }\n.paper .msep { width: 1px; height: 18pt; background: #999; }\n.paper .mlab { font-weight: 700; font-size: 12pt; }\n.paper .mpair .mlab { padding-bottom: 20pt; }\n.paper .wp .svgwrap.mgm { display: flex; justify-content: center; margin: 2pt 0; }\n.paper .mg2s { display: flex; align-items: center; gap: 12pt; height: 100%; }\n.paper .mg2s .svgwrap { flex: none; }\n.paper table.mg2tt td { padding: 0 6pt 0 0; font-size: 11.5pt; }\n.paper .wpa .line.wpal .key { white-space: nowrap; }\n/* angles and triangles (5.MG.3) */\n.paper .m3c { display: flex; flex-direction: column; gap: 2pt; height: 100%; }\n.paper .m3c > .svgwrap { flex: 1; display: flex; align-items: center; justify-content: center; min-height: 0; margin: 0; }\n.paper .m3c .row, .paper .m3w { padding: 1pt 0; }\n.paper .m3w { display: flex; align-items: center; gap: 6pt; flex-wrap: nowrap; white-space: nowrap; }\n.paper .m3w .words { gap: 6pt; }\n.paper .cell .m3w .words span { font-size: 11.5pt; padding: 0 7pt; }\n.paper .m3l { font-size: 11.5pt; color: #333; min-width: 0.55in; }\n.paper .m3leg { display: inline-flex; gap: 16pt; align-items: flex-end; flex-wrap: nowrap; }\n.paper .m3li { display: flex; flex-direction: column; align-items: center; font-size: 10.5pt; line-height: 1.15; text-align: center; }\n.paper .m3li b { font-size: 12pt; margin-top: 2pt; }\n.paper .m3rows .mrow { padding: 4pt 0; }\n.paper .m3deg { font-size: 16pt; font-weight: 700; flex: none !important; min-width: 0.9in; }\n.paper .m3rows .mrow .mt.m3deg + .words { margin-left: 0.2in; }\n.paper .svgwrap.m3mid { display: flex; justify-content: center; margin: 2pt 0; }\n.paper .m3all .mc { grid-template-columns: auto auto auto; gap: 8pt 22pt; }\n.paper .m3dr { height: 100%; }\n.paper .m3pad { flex: 1; border: 1.2px dashed #999; border-radius: 8px; margin-top: 4pt; display: flex; flex-direction: column; align-items: center; justify-content: center; min-height: 0.9in; }\n.paper .m3list { font-size: 14pt; font-weight: 700; margin: 2pt 0 4pt; }\n.paper .tbl.m3sort { width: 100%; table-layout: fixed; }\n.paper .tbl.m3sort td { height: 0.62in; font-size: 12pt; min-width: 0; padding: 2pt; }\n.paper .tbl.m3sort th { font-size: 10.5pt; padding: 3pt 2pt; min-width: 0; }\n.paper .m3tl { font-size: 10.5pt; margin-bottom: 3pt; }\n.paper .m3tl b { font-weight: 700; }\n.paper .m3two { display: flex; justify-content: space-around; align-items: center; gap: 8pt; margin: 2pt 0; }\n.paper .m3four { display: flex; justify-content: space-between; align-items: center; gap: 4pt; margin: 4pt 0; }\n.paper .m3pk { display: flex; align-items: center; gap: 4pt; }\n.paper .m3let { font-weight: 700; font-size: 13pt; width: 0.26in; height: 0.26in; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; border: 1.2px solid #111; flex: none; }\n.paper .m3let.on { border: 2.6px solid #b3261e; color: #b3261e; }\n.paper .m3num { font-weight: 700; font-size: 13pt; flex: none; }\n.paper .m3pics { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 4pt 8pt; align-items: center; justify-items: center; margin: 4pt 0 2pt; }\n.paper .m3pics.m3p6 { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 6pt 10pt; }\n.paper .m3note { font-size: 10.5pt; color: #444; text-align: center; margin: 2pt 0; }\n.paper .m3venn { display: flex; justify-content: center; margin: 2pt 0 4pt; }\n.paper .ks.m3ks { margin: 0 0 2pt 0.3in; min-height: 0.2in; }\n.paper .tbl.m3pt { width: 100%; table-layout: fixed; margin: 2pt 0; }\n.paper .tbl.m3pt td, .paper .tbl.m3pt th { height: 0.32in; min-width: 0; padding: 1pt 4pt; }\n.paper .tbl.m3pt th:first-child, .paper .tbl.m3pt td.m3pl { width: 46%; text-align: left; font-size: 12pt; }\n.paper .m3ck { font-size: 16pt; font-weight: 700; }\n.paper .m3alike { font-size: 12.5pt; gap: 6pt; display: flex; align-items: flex-end; }\n.paper .m3o2 .words { display: grid; grid-template-columns: auto auto; gap: 4pt 8pt; justify-content: center; }\n.paper .m3o2 { display: flex; justify-content: center; }\n.paper .m3fill { flex: 1; }\n.paper .m3c .mq { margin: 2pt 0; }\n.paper table.m3st { border-collapse: collapse; font-size: 11.5pt; line-height: 1.2; margin-top: 2pt; }\n.paper table.m3st td { padding: 2pt 4pt 2pt 0; vertical-align: middle; }\n.paper table.m3st .nbox { height: 0.3in; }\n.paper .m3ar { display: flex; align-items: flex-end; gap: 5pt; justify-content: center; }\n.paper .m3est { display: flex; align-items: center; gap: 10pt; justify-content: space-around; }\n.paper .m3estc .mc { flex-direction: column; gap: 4pt; margin-left: 0; }\n.paper .m3hint { color: #333; text-align: center; }\n.paper .m3c > .row:last-child { justify-content: center; }\n.paper .m3ref { border: 1.2px solid #888; border-radius: 8px; padding: 3pt 8pt; margin: 0 0 6pt; font-size: 11pt; display: flex; flex-direction: column; gap: 2pt; }\n.paper .m3rr { display: grid; grid-template-columns: 0.62in 1.9in 1.65in auto; gap: 2pt 10pt; align-items: baseline; justify-content: start; white-space: nowrap; }\n.paper .m3rr:not(:has(.m3rh)) { grid-template-columns: 2.9in auto; }\n.paper .m3rh { font-weight: 700; min-width: 0.6in; }\n.paper .m3h { display: flex; align-items: center; gap: 14pt; height: 100%; }\n.paper .m3h > .svgwrap { flex: 1; display: flex; justify-content: center; margin: 0; }\n.paper .m3hr { display: flex; flex-direction: column; gap: 6pt; flex: none; }\n.paper .m3hr .m3w .words span { font-size: 12pt; padding: 0 8pt; }\n.paper .m3pics.m3p2 { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 2pt 6pt; margin: 2pt 0; }\n.paper .m3rows.m3sp { flex: 1; display: flex; flex-direction: column; justify-content: space-around; }\n.paper .cell .m3w .words span { font-size: 11pt; padding: 0 6pt; }\n.paper .m3w .words { gap: 5pt; }\n.paper .m3l { min-width: 0; font-size: 11pt; }\n.paper .m3tx { display: flex; gap: 8pt; align-items: flex-start; }\n.paper .m3tx > div:first-child { flex: 1; min-width: 0; }\n.paper .m3tx > .svgwrap { flex: none; margin: 4pt 0 0 0; }\n.paper table.mg2nw td { white-space: nowrap; }\n/* An answer line for a stacked fraction (5.MG.1.b cups and inches): taller on both pages, the fraction sits on the line. */\n.paper .line.frl { height: 2.9em; display: inline-flex; align-items: flex-end; justify-content: center; padding-bottom: 2pt; box-sizing: border-box; vertical-align: bottom; }\n.paper .line.frl .key { line-height: 1.1; }\n/* ---------- 5.PS: data questions, line plots, stem-and-leaf plots */\n.paper .psq { display: flex; align-items: flex-start; gap: 8pt; font-size: 13pt; }\n.paper .psqo { display: flex; flex-direction: column; gap: 5pt; flex: 1; }\n.paper .psqi { display: flex; align-items: center; gap: 8pt; }\n.paper .slw { display: inline-flex; flex-direction: column; align-items: center; gap: 2pt; }\n.paper .slt { font-weight: 700; font-size: 12pt; }\n.paper table.sl { border-collapse: collapse; font-size: 14pt; }\n.paper table.sl th { font-size: 11pt; font-weight: 700; padding: 1pt 8pt; border-bottom: 1.6px solid #111; }\n.paper table.sl th:first-child, .paper table.sl td.sls { border-right: 1.6px solid #111; text-align: center; width: 0.55in; }\n.paper table.sl td { height: 0.3in; padding: 0 8pt; }\n.paper table.sl td.sll { text-align: left; min-width: 2.1in; letter-spacing: 0.06em; word-spacing: 0.22em; }\n.paper .slk { font-size: 11pt; align-self: flex-start; }\n.paper .psdata { font-size: 13pt; letter-spacing: 0.01em; word-spacing: 0.12em; border: 1.2px solid #888; border-radius: 6px; padding: 3pt 8pt; margin: 2pt 0 4pt; line-height: 1.5; }\n.paper .psdata b { font-weight: 700; }\n.paper .pslbl { display: flex; align-items: flex-end; gap: 6pt; font-size: 12pt; margin: 2pt 0; }\n.paper .pslbl .line { flex: 1; min-width: 1.5in; }\n.paper .pspic { display: flex; justify-content: center; margin: 2pt 0; }\n.paper .psrow { display: flex; align-items: flex-end; gap: 6pt; font-size: 12.5pt; margin: 3pt 0; flex-wrap: wrap; }\n.paper .psft { border-collapse: collapse; font-size: 12.5pt; margin: 2pt auto; }\n.paper .psft th, .paper .psft td { border: 1.2px solid #111; padding: 1pt 8pt; height: 0.3in; text-align: center; min-width: 0.6in; }\n.paper .psft th { background: #f2f2f2; font-size: 11pt; }\n.paper .psleg { flex-direction: row; flex-wrap: wrap; gap: 2pt 14pt; font-size: 11pt; }\n.paper .psm { display: flex; flex-direction: column; gap: 3pt; padding: 3pt 0 4pt; }\n.paper .psmq { font-size: 13pt; }\n.paper .psmw { margin-left: 22pt; }\n.paper .psmw .words span, .paper .ps4w .words span { font-size: 12pt; padding: 0 7pt; }\n.paper .ps4w .words { gap: 5pt; flex-wrap: wrap; }\n.paper .cell .ps4w .words span { font-size: 10.5pt; padding: 0 5pt; }\n.paper .pstp { margin-bottom: 10pt; }\n.paper .pstw { display: flex; align-items: flex-start; gap: 18pt; }\n.paper .pstq { display: flex; flex-direction: column; gap: 14pt; padding-top: 10pt; }\n.paper .tbl.pstt td, .paper .tbl.pstt th { height: 0.36in; padding: 2pt 8pt; }\n.paper .tbl.pstt td.pstl { min-width: 1.5in; text-align: left; }\n.paper .pslp { margin-bottom: 8pt; }\n.paper .pskey { font-size: 12pt; }\n.paper .pslab { display: inline-flex; align-items: flex-end; gap: 4pt; margin-right: 18pt; }\n.paper .pssl { margin-bottom: 8pt; }\n.paper .psab { display: flex; align-items: flex-start; gap: 18pt; }\n.paper .pssid { flex: 1; display: flex; flex-direction: column; gap: 12pt; padding-top: 8pt; }\n.paper .slex { display: inline-flex; vertical-align: middle; }\n.paper .slex table.sl { font-size: 11pt; }\n.paper .slex table.sl td { height: 0.2in; }\n.paper .slex table.sl td.sll { min-width: 0.6in; }\n.paper .slex table.sl th { font-size: 9pt; padding: 0 4pt; }\n.paper .psft.pssm td { min-width: 0.3in; height: 0.22in; padding: 0 4pt; font-size: 11pt; }\n.paper .cell table.sl { font-size: 12pt; }\n.paper .cell table.sl td { height: 0.22in; }\n.paper .cell table.sl td.sll { min-width: 1.3in; }\n.paper .cell .slt { font-size: 10.5pt; }\n.paper .cell .slk { font-size: 10pt; }\n.paper .cell .psdata { font-size: 11.5pt; padding: 1pt 6pt; margin: 1pt 0 2pt; }\n.paper .psin { margin-left: 0; display: inline-flex; gap: 6pt; }\n.paper .mc1.mcsm.psmc .mc .on { border-radius: 9px; }\n.paper .psex { display: flex; flex-direction: column; gap: 3pt; }\n.paper .pslab .line { white-space: nowrap; }\n.paper .psqs { display: flex; flex-direction: column; gap: 0; }\n.paper .psqs .mrow { padding: 6pt 0; }\n.paper table.sl.sltall td { height: 0.38in; font-size: 15pt; }\n.paper .ps2t { display: flex; justify-content: space-around; align-items: flex-start; gap: 12pt; }\n.paper .slstep { display: flex; flex-direction: column; align-items: center; gap: 2pt; }\n.paper .ps2t table.sl td.sll { min-width: 1.9in; }\n.paper table.sl.slblank td { border-bottom: 1px dotted #999; }\n.paper .cell .mc1.mcsm.psmc .mc { gap: 2pt; }\n.paper .cell .mc1.mcsm.psmc .mc span { font-size: 11pt; }\n.paper .cell table.sl td { height: 0.19in; font-size: 11.5pt; }\n.paper .cell table.sl th { font-size: 9.5pt; padding: 0 6pt; }\n.paper .cell .psab { gap: 10pt; }\n.paper .cell .pssid { gap: 4pt; padding-top: 14pt; }\n.paper .cell .pssid .ks { margin-left: 0; }\n.paper table.psqt { border-collapse: collapse; width: 100%; font-size: 12pt; }\n.paper table.psqt td { padding: 2pt 0; vertical-align: bottom; }\n.paper table.psqt td.psqb { width: 0.6in; padding-left: 6pt; }\n.paper .cell table.psqt { font-size: 11.5pt; }\n/* ---------- 5.PS.2 */\n.paper .pstow { display: flex; flex-direction: column; align-items: center; gap: 6pt; height: 100%; justify-content: space-between; }\n.paper .pss { display: inline-flex; align-items: center; gap: 5pt; font-size: 15pt; }\n.paper .cell .pss { font-size: 13pt; gap: 4pt; }\n.paper .psset { font-size: 14pt; letter-spacing: 0.01em; word-spacing: 0.15em; }\n.paper .psmr .psset { min-width: 2.6in; }\n.paper .pshd { display: flex; justify-content: flex-end; font-size: 10.5pt; color: #444; margin: 0 0.1in -4pt 0; }\n.paper .psmd { display: flex; flex-direction: column; gap: 2pt; }\n.paper .psind { margin-left: 22pt; }\n.paper .line.psol { min-width: 3.4in; }\n.paper .ps3w .words span { font-size: 11pt; padding: 0 6pt; }\n.paper .ps3w .words { gap: 5pt; }\n.paper .psft.psw th, .paper .psft.psw td { font-size: 11pt; padding: 0 5pt; min-width: 0.4in; }\n.paper .pshd2 { font-size: 10pt; color: #444; margin-top: 2pt; }\n.paper .psu { font-size: 12pt; }\n.paper table.psqt.psqn { width: auto; }\n.paper table.psqt.psqn td.psqb { width: 0.7in; }\n/* ---------- 5.PS.3 */\n.paper .line.psoc { min-width: 2.4in; white-space: nowrap; font-size: 11pt; }\n.paper .psprow { align-items: center; margin-top: 4pt; }\n.paper .pstr { margin-bottom: 6pt; }\n.paper table.psch { border-collapse: collapse; margin: 2pt 0; }\n.paper table.psch th, .paper table.psch td { border: 1.2px solid #111; text-align: center; height: 0.34in; min-width: 0.62in; font-size: 13pt; }\n.paper table.psch th { background: #f2f2f2; font-size: 11pt; padding: 0 6pt; }\n.paper .pslist { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8pt 14pt; font-size: 12.5pt; margin: 4pt 0 0 22pt; }\n.paper .pslist .line.s { min-width: 1.5in; }\n.paper .psmt { flex: 1; }\n.paper .psq2 { display: grid; grid-template-columns: 1fr 1fr; gap: 6pt 18pt; margin: 6pt 0; }\n.paper .psq2i { display: flex; align-items: center; gap: 6pt; font-size: 12.5pt; }\n.paper table.psch td { height: 0.3in; }\n.paper .ps3a { align-items: center; }\n.paper .ps3a .pssid { padding-top: 0; }\n.paper .ps3a .wl { width: 100%; height: 0.32in; }\n/* ---------- 5.PFA.1 */\n.paper .pfat { font-size: 14pt; letter-spacing: 0.01em; word-spacing: 0.1em; display: inline-flex; align-items: center; gap: 4pt; flex-wrap: wrap; }\n.paper .pfar { gap: 8pt; }\n.paper .pfaru { display: inline-flex; align-items: center; gap: 6pt; margin-left: auto; }\n.paper .pfaru .words span { font-size: 11.5pt; padding: 0 6pt; }\n.paper .pfaru .words { gap: 4pt; }\n.paper .pfm { display: inline-flex; align-items: center; gap: 2pt; }\n.paper .pfab { display: inline-flex; align-items: center; gap: 2pt; min-width: 0.7in; justify-content: center; }\n.paper .pfwb { display: inline-block; width: 0.3in; height: 0.36in; border: 1.2px solid #777; border-radius: 4px; }\n.paper .psft.pfat2 td, .paper .psft.pfat2 th { min-width: 0.42in; height: 0.3in; font-size: 12pt; }\n.paper .pfio { font-size: 13pt; justify-content: center; }\n.paper .pfafig { display: flex; flex-direction: column; gap: 10pt; }\n.paper .pfafr { display: flex; align-items: flex-end; gap: 16pt; }\n.paper .pfaf { display: flex; flex-direction: column; align-items: center; gap: 3pt; }\n.paper .pfaq { display: flex; flex-direction: column; gap: 8pt; margin-left: auto; }\n.paper .pfar .pfat { flex-wrap: nowrap; white-space: nowrap; font-size: 13pt; }\n.paper .pfwb { border: 1.2px solid #111; width: 0.26in; height: 0.34in; }\n.paper .cell .psft.pfat2 td, .paper .cell .psft.pfat2 th { min-width: 0.34in; padding: 0 3pt; }\n.paper .pfrow { font-size: 14pt; gap: 4pt; align-items: center; flex-wrap: wrap; }\n/* ---------- 5.PFA.2 */\n.paper .pfeq { font-size: 15pt; letter-spacing: 0.02em; word-spacing: 0.12em; white-space: nowrap; }\n.paper .pfeq i { font-family: \"Times New Roman\", serif; font-size: 1.12em; }\n.paper .pfsym { font-size: 1.05em; }\n.paper .pfans { display: inline-flex; align-items: flex-end; gap: 5pt; font-size: 14pt; margin-left: auto; }\n.paper .pfeqr { gap: 14pt; margin: 6pt 0; }\n.paper .mc1.pfeqc .mc span .pfeq { font-size: 13pt; }\n.paper .pfer { display: flex; flex-direction: column; gap: 4pt; font-size: 13pt; }\n.paper .pfeo { margin-left: 24pt; }\n.paper .pfeo .words span { padding: 0 10pt; }\n.paper .pfeo .words { gap: 14pt; }\n.paper .mc1.pfst .mc span { font-size: 11pt; line-height: 1.25; }\n.paper .pffr { font-size: 13pt; line-height: 2.1; margin-top: 6pt; }\n.paper .pffr .nbox { height: 0.32in; vertical-align: middle; }\n.paper .pfck { font-size: 10.5pt; color: #333; margin-top: 8pt; }\n.paper .pfck .pfeq { font-size: 11pt; }\n.paper .pfq2 { gap: 12pt; align-items: baseline; margin: 2pt 0; }\n.paper .pfeo .words i, .paper .words i { font-family: \"Times New Roman\", serif; font-size: 1.12em; }\n.paper .pfm.pfin { vertical-align: middle; margin: 0 1pt; }\n.paper .pfm.pfin .fr { font-size: 0.85em; }\n.paper .pfm.pfin .wh { font-size: 1em; }\n.paper .line:has(.pfm) { height: 2.7em; display: inline-flex; align-items: flex-end; justify-content: center; padding-bottom: 2pt; box-sizing: border-box; vertical-align: bottom; }\n.paper .line:has(.pfm) .key { line-height: 1.1; }\n";
// ============================================================================================
// core.js — the shared engine: exact fractions, seeded versions, page shell, models.
// Pure JavaScript with no page access, so the same code runs in the browser app and in Node
// (for the folder's PDFs, the .md tables, and the checks).
// ============================================================================================

// ---------------------------------------------------------------- exact fractions
function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { [a, b] = [b, a % b]; } return a; }
function lcm(a, b) { return a / gcd(a, b) * b; }
class Q {
  constructor(n, d = 1) {
    if (!Number.isInteger(n) || !Number.isInteger(d) || d === 0) throw new Error(`bad fraction ${n}/${d}`);
    if (d < 0) { n = -n; d = -d; }
    const g = gcd(n, d) || 1; this.n = n / g; this.d = d / g;
  }
  static of(w, n = 0, d = 1) { return new Q(w * d + n, d); }
  static from(x) { return x instanceof Q ? x : Array.isArray(x) ? Q.of(...x) : new Q(x, 1); }
  add(o) { o = Q.from(o); return new Q(this.n * o.d + o.n * this.d, this.d * o.d); }
  sub(o) { o = Q.from(o); return new Q(this.n * o.d - o.n * this.d, this.d * o.d); }
  mul(o) { o = Q.from(o); return new Q(this.n * o.n, this.d * o.d); }
  div(o) { o = Q.from(o); return new Q(this.n * o.d, this.d * o.n); }
  cmp(o) { o = Q.from(o); const x = this.n * o.d - o.n * this.d; return x < 0 ? -1 : x > 0 ? 1 : 0; }
  eq(o) { return this.cmp(o) === 0; }
  lt(o) { return this.cmp(o) < 0; }
  gt(o) { return this.cmp(o) > 0; }
  num() { return this.n / this.d; }
  floor() { return Math.floor(this.n / this.d); }
  toString() { return this.d === 1 ? `${this.n}` : `${this.n}/${this.d}`; }
}
const isPrime = n => n > 1 && [...Array(Math.max(0, Math.floor(Math.sqrt(n)) - 1)).keys()].every(i => n % (i + 2) !== 0);
const factorsOf = n => [...Array(n).keys()].map(i => i + 1).filter(k => n % k === 0);
function primeFactors(n) { const out = []; let p = 2; while (n > 1) { while (n % p === 0) { out.push(p); n /= p; } p++; } return out; }
const factorPairs = n => factorsOf(n).filter(a => a * a <= n).map(a => [a, n / a]);
const range = (a, b) => { const o = []; for (let i = a; i <= b; i++) o.push(i); return o; };

/** Simplest form [w, n, d]: mixed number if over 1, proper fraction otherwise, whole number when exact. */
function simplest(v) { v = Q.from(v); const w = v.floor(); const r = v.sub(w); return r.n ? [w, r.n, r.d] : [w, 0, 1]; }
function terminates(v) { let d = Q.from(v).d; while (d % 2 === 0) d /= 2; while (d % 5 === 0) d /= 5; return d === 1; }
/** Exact decimal string for a terminating fraction; `places` pads with zeros. */
function decStr(v, places) {
  v = Q.from(v); if (!terminates(v)) throw new Error(`${v} does not terminate`);
  let p = 0; while (v.mul(10 ** p).d !== 1) p++;
  if (places !== undefined) p = Math.max(p, places);
  const q = v.mul(10 ** p); let s = String(Math.abs(q.n));
  if (p) { s = s.padStart(p + 1, "0"); s = s.slice(0, -p) + "." + s.slice(-p); }
  return (q.n < 0 ? "-" : "") + s;
}
/** Decimal text for any fraction. Repeating decimals show the repeating block 3 times (1 digit),
 *  2 times (2 digits) or once (longer), then "…":  0.333…  0.2727…  0.142857…  0.8333… */
function repDec(v) {
  v = Q.from(v); if (terminates(v)) return decStr(v);
  const w = v.floor(); let r = v.n - w * v.d; const q = v.d; const digits = [], seen = new Map();
  while (!seen.has(r)) { seen.set(r, digits.length); r *= 10; digits.push(String(Math.floor(r / q))); r %= q; }
  const st = seen.get(r), pre = digits.slice(0, st).join(""), block = digits.slice(st).join("");
  const reps = block.length === 1 ? 3 : block.length === 2 ? 2 : 1;
  return `${w}.${pre}${block.repeat(reps)}…`;
}
/** The value a decimal string stands for (terminating, or repeating written with "…"). Used by the checks. */
function decValue(s) {
  if (!s.endsWith("…")) { const [a, b = ""] = s.split("."); return new Q(parseInt(a + b, 10), 10 ** b.length); }
  const body = s.slice(0, -1); const [a, b] = body.split(".");
  // the shortest reading wins (fewest digits before and inside the block), so 0.142857… is 1/7, 0.8333… is 5/6
  for (let tot = 1; tot <= b.length; tot++) for (let pre = 0; pre < tot; pre++) {
    const L = tot - pre, blk = b.slice(pre, pre + L), rest = b.slice(pre), reps = L === 1 ? 3 : L === 2 ? 2 : 1;
    if (rest === blk.repeat(reps)) {
      const P = 10 ** pre, B = 10 ** L - 1;
      return new Q(parseInt(a + b.slice(0, pre), 10), P).add(new Q(parseInt(blk, 10), P * B));
    }
  }
  throw new Error(`cannot read ${s}`);
}
// ---------------------------------------------------------------- seeded randomness and versions
function hashStr(s) { let h = 2166136261; for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }
class Rng {
  constructor(seed) { this.s = seed >>> 0; }
  next() { let t = (this.s += 0x6D2B79F5); t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }
  int(a, b) { return a + Math.floor(this.next() * (b - a + 1)); }
  pick(arr) { return arr[Math.floor(this.next() * arr.length)]; }
  shuffle(arr) { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(this.next() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
}
const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

/** One version of one code being built. `last` maps item id -> the latest earlier version that used it. */
class Ctx {
  constructor(code, vIndex, last, soft) {
    this.code = code; this.v = vIndex; this.version = LETTERS[vIndex];
    this.rng = new Rng(hashStr(code) ^ Math.imul(vIndex + 1, 2654435761));
    this.used = new Set(); this.last = last; this.soft = soft || new Set();
    this.plain = { 1: [], 2: [], 3: [] }; this.examples = {};
  }
  /** Pick k items. Never repeats inside a version. Prefers items no earlier version used; when a small
   *  pool runs out, takes the ones used longest ago. spread(item) -> group; no two picks share a group. */
  fresh(pool, k = 1, idf = String, spread = null) {
    const tier = p => { const id = idf(p); const l = this.last.get(id); return (l === undefined ? -1e9 : l) + (this.soft.has(id) ? 0.5 : 0); };
    const cand = this.rng.shuffle(pool.filter(p => !this.used.has(idf(p)))).sort((a, b) => tier(a) - tier(b));
    const out = [];
    for (const p of cand) {
      if (spread && out.some(q => spread(q) === spread(p))) continue;
      out.push(p); if (out.length === k) break;
    }
    if (out.length < k) throw new Error(`${this.code}: only ${out.length} of ${k} items available`);
    out.forEach(p => this.used.add(idf(p)));
    return out;
  }
  one(pool, idf, spread) { return this.fresh(pool, 1, idf, spread)[0]; }
  /** Record a problem as printed. chk (optional): a plain description of the math ({t: "calc", expr: "412 + 389"} and so on)
   *  that verify.js recomputes with its own arithmetic. */
  rec(level, n, q, a, note = "", chk = null) { this.plain[level].push(chk ? { n: String(n), q, a, note, chk } : { n: String(n), q, a, note }); }
}
class CheckError extends Error {}
/** A rule check. A failed check inside a build makes the engine try again with new picks. */
function need(cond, msg) { if (!cond) throw new CheckError(msg); }

// ---------------------------------------------------------------- numbers on the page
// A written number is a triple [w, n, d] so 25/100 stays 25/100 until the student simplifies it.
const V = t => Q.of(t[0], t[1], t[2]);
const T = t => (t[1] ? (t[0] ? `${t[0]} ${t[1]}/${t[2]}` : `${t[1]}/${t[2]}`) : String(t[0]));
const P = (n, d) => [0, n, d];
const properOf = d => range(1, d - 1).filter(n => gcd(n, d) === 1).map(n => P(n, d));
const frac = (n, d, cls = "") => `<span class="fr ${cls}"><span class="nu">${n}</span><span class="de">${d}</span></span>`;
function numHtml(w, n, d, cls = "") {
  const parts = [];
  if (w) parts.push(`<span class="wh ${cls}">${w}</span>`);
  if (n) parts.push(frac(n, d, cls));
  if (!parts.length) parts.push(`<span class="wh ${cls}">0</span>`);
  return parts.length > 1 ? `<span class="mn">${parts.join("")}</span>` : parts[0];   // a mixed number never splits across lines
}
const H = (t, cls = "") => numHtml(t[0], t[1], t[2], cls);
/** Plain text of a piece of page HTML (for the .md tables): stacked fractions become 3/4, mixed numbers 2 3/4. */
const htmlText = h => h.replace(/<span class="nu">([^<]*)<\/span><span class="de">([^<]*)<\/span>/g, "$1/$2")
  .replace(/<span class="wh[^"]*">([^<]*)<\/span>(?=<span class="fr)/g, "$1 ").replace(/<[^>]+>/g, "")
  .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
const valHtml = (v, cls = "") => H(simplest(v), cls);
const textVal = v => T(simplest(v));
const impHtml = (v, cls = "") => { v = Q.from(v); return v.d === 1 ? `<span class="wh ${cls}">${v.n}</span>` : frac(v.n, v.d, cls); };
const D = (s, cls = "") => `<span class="dec ${cls}">${s}</span>`;
const op = s => `<span class="op">${s}</span>`;
const EQ = op("=");
const UNIT = { 10: "tenths", 100: "hundredths", 1000: "thousandths" };
const PIECE = { 2: "halves", 3: "thirds", 4: "fourths", 5: "fifths", 6: "sixths", 7: "sevenths", 8: "eighths", 9: "ninths", 10: "tenths",
  11: "elevenths", 12: "twelfths", 14: "fourteenths", 15: "fifteenths", 18: "eighteenths", 20: "twentieths", 21: "twenty-firsts",
  22: "twenty-seconds", 24: "twenty-fourths", 25: "twenty-fifths", 50: "fiftieths", 100: "hundredths" };

// ---------------------------------------------------------------- page shell
function header(title, sub, code, level, key) {
  const tag = `${code} · LEVEL ${level}`;
  const row = key ? `<div class="top"><div class="keybanner">ANSWER KEY</div><div class="tagr">${tag}</div></div>`
                  : `<div class="top"><div>Name: <span></span></div><div class="date">Date: <span></span></div></div>`;
  return `${row}<div class="titlebar"><div class="title">${title}<small>${sub} · ${tag}</small></div></div>`;
}
function page(code, level, title, sub, directions, body, key, example = null, boxStyle = "", version = "", cls = "v2") {
  const ex = example ? `<div class="example"><span class="lbl">Example</span><span class="eq">${example}</span></div>` : "";
  const ver = version && version !== "A" ? ` · Version ${version}` : "";
  return `<div class="paper"><div class="page ${cls}">${header(title, sub, code, level, key)}<div class="box" style="${boxStyle}">` +
    `<p class="dir"><b>Directions:</b> ${directions}</p>${ex}${body}</div>` +
    `<div class="foot">5th Grade Math · Virginia SOL ${code}${ver}</div></div></div>`;
}
/** Student page and key page for one sheet. bodyf(key) -> body html. */
function sheet(ctx, level, title, sub, dirs, bodyf, ex = null, boxStyle = "") {
  need(ex, `${ctx.code} Level ${level}: every sheet needs a worked example`);
  const exHtml = Array.isArray(ex) ? ex[0] : ex;
  if (Array.isArray(ex)) ctx.examples[level] = ex[1];
  return [false, true].map(k => page(ctx.code, level, title, sub, dirs, bodyf(k), k, exHtml, boxStyle, ctx.version));
}
/** Several short worked examples in one example box (for sheets with parts). */
// the content sits in one span so its words keep normal spacing (inline-flex would put a gap between every piece)
// Plain words (no drawn pieces) sit in one inline span so they keep normal word spacing.
// Math pieces (fractions, circles, ovals) sit in a flex row so they line up in the middle.
const exParts = list => list.map(([lab, h]) => `<span class="exp">${lab ? `<b class="exl">${lab}</b>` : ""}<span class="${/class=/.test(h) ? "exm" : "exc"}">${h}</span></span>`).join("");
/** Part header. dir: the part's one-line direction, shown on the same line in normal type. */
const part = (label, style = "", dir = "") => `<div class="part" style="${style}">${label}${dir ? `<span class="pd">${dir}</span>` : ""}</div>`;
const blank = (key, html = "", size = "") => `<span class="line ${size}">${key ? `<span class="key">${html}</span>` : ""}</span>`;
const ansbox = (key, html = "", w = "0.95in", h = "0.6in") =>
  `<span class="ansbox${key ? " k" : ""}" style="width:${w};height:${h};display:inline-flex;align-items:center;justify-content:center">${key ? html : ""}</span>`;
const row = (qn, ...parts) => `<div class="row"><span class="qn">${qn}</span>${parts.join("")}</div>`;
/** Key step line. The student page gets an empty line of the same height, so both pages lay out the same. */
const kstep = (key, html) => key ? `<div class="ks">${html}</div>` : `<div class="ks ksp"></div>`;
const qs = qn => (qn === null || qn === undefined || qn === "" ? "" : `<span class="qn">${qn})</span>`);
const eqrow = (qn, inner, key = false, step = "") => `<div class="er"><div class="row">${qs(qn)}${inner}</div>${kstep(key, step)}</div>`;
/** Row with the key step to the right of the answer (for short steps); no reserved line. */
const eqrowIn = (qn, inner, key = false, step = "") => `<div class="er"><div class="row">${qs(qn)}${inner}${key && step ? `<span class="ks ksi">${step}</span>` : ""}</div></div>`;
const gcols = (n, items, gap = "0.35in") => `<div style="display:grid;grid-template-columns:repeat(${n},minmax(0,1fr));column-gap:${gap}">${items.join("")}</div>`;
const g2 = (items, gap) => gcols(2, items, gap);
const pat = (...eqs) => `<div class="pat">${eqs.map(e => `<span class="pe">${e}</span>`).join("")}</div>`;
const gi = (qn, svg, line, step = "") =>
  `<div class="gi"><div class="gq"><span class="qn">${qn})</span><span class="svgwrap">${svg}</span></div><div class="gl">${line}</div>${step}</div>`;
/** One writing line for the student copy (the key shows the reason instead). */
const wline = key => key ? "" : `<div style="width:100%;margin-top:12pt"><div class="wl" style="margin-left:0"></div></div>`;
const cellbox = (key, text, model = "", eq = "", step = "") => `<div class="stack"><div>${text}</div>${model}<div class="eqk">${eq}${key && step ? kstep(key, step) : ""}</div></div>`;
function cells(items, rows, cols = 2) {
  // borders are set per cell so an odd last cell can span the row
  const n = items.length, lastRow = Math.floor((n - 1) / cols);
  const body = items.map(([l, b], i) => {
    const span = i === n - 1 && n % cols !== 0, col = i % cols, rw = Math.floor(i / cols);
    const st = `${span ? "grid-column:1/-1;" : ""}border-right:${span || col === cols - 1 ? "none" : "1.3px solid #111"};border-bottom:${rw === lastRow ? "none" : "1.3px solid #111"}`;
    return `<div class="cell" style="${st}"><div class="q"><b>${l}.</b><div style="flex:1;min-width:0">${b}</div></div></div>`;
  }).join("");
  return `<div class="cells" style="grid-template-columns:repeat(${cols},minmax(0,1fr));grid-template-rows:${rows.join(" ")}">${body}</div>`;
}
/** Multiple choice (lettered unless letters = ""); on the key the correct letter(s) are circled in red. */
function choices(key, opts, correct, letters = "abcdefgh") {
  // letters = "" prints the choices with no letters (used inside lettered boxes, so "c." never means two things)
  const cs = new Set([].concat(correct));
  return `<div class="mc${letters ? "" : " nl"}">${opts.map((o, i) => `<span class="${key && cs.has(i) ? "on" : ""}">${letters ? `<span class="lt">${letters[i]}.</span> ` : ""}${o}</span>`).join("")}</div>`;
}
/** Word choices in ovals (Yes / No, Prime / Composite). */
function words(key, opts, correct) {
  const cs = new Set([].concat(correct));
  return `<span class="words">${opts.map((o, i) => `<span class="${key && cs.has(i) ? "on" : ""}">${o}</span>`).join("")}</span>`;
}
const cmpbox = (key, sym = "") => `<span class="cmp">${key ? `<span class="key">${sym}</span>` : ""}</span>`;
/** Stacked fraction to fill in. den: print this denominator. Key: v ([n, d] or Q) in red. */
function fblank(key, v = null, den = null, w = null) {
  const wh = w ? `<span class="wh${key ? " key" : ""}">${w}</span>` : "";
  if (key && v) { const [n, d] = v instanceof Q ? [v.n, v.d] : v; return `${wh}<span class="fb">${frac(n, d, "key")}</span>`; }
  const bot = den ? `<span class="fbd">${den}</span>` : `<span class="fbx"></span>`;
  return `${wh}<span class="fb"><span class="fr"><span class="nu"><span class="fbx"></span></span><span class="de">${bot}</span></span></span>`;
}

// ---------------------------------------------------------------- models (SVG)
const INK = "#111", SHADE = "#bdbdbd", KEYC = "#b3261e";
function hundredGrid(shaded = 0, size = 150) {
  const c = size / 10; const o = [`<svg width="${size + 2}" height="${size + 2}" viewBox="-1 -1 ${size + 2} ${size + 2}" xmlns="http://www.w3.org/2000/svg">`];
  for (let k = 0; k < 100; k++) {
    const i = Math.floor(k / 10), j = k % 10;   // column by column
    o.push(`<rect x="${(i * c).toFixed(2)}" y="${(j * c).toFixed(2)}" width="${c.toFixed(2)}" height="${c.toFixed(2)}" fill="${k < shaded ? SHADE : "#fff"}" stroke="#555" stroke-width="0.6"/>`);
  }
  o.push(`<rect x="0" y="0" width="${size}" height="${size}" fill="none" stroke="${INK}" stroke-width="1.6"/>`);
  return o.join("") + "</svg>";
}
/** `wholes` bars, each cut into d parts; n parts shaded in all. */
function barModel(n, d, width = 200, height = 26, wholes = 1, color = SHADE, g = 8) { const o = [`<svg width="${width}" height="${wholes * (height + g) - g + 2}" xmlns="http://www.w3.org/2000/svg">`];
  for (let b = 0; b < wholes; b++) {
    const y = b * (height + g);
    for (let k = 0; k < d; k++) {
      const idx = b * d + k;
      o.push(`<rect x="${(1 + k * (width - 2) / d).toFixed(2)}" y="${y + 1}" width="${((width - 2) / d).toFixed(2)}" height="${height - 2}" fill="${idx < n ? color : "#fff"}" stroke="${INK}" stroke-width="1.2"/>`);
    }
  }
  return o.join("") + "</svg>";
}
/** Text at (x, y). lab: a string, [n, d] or [w, n, d] — fractions are stacked with a bar. */
function svgLabel(x, y, lab, color = INK, weight = 400, size = 13) {
  if (typeof lab === "string") return `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="middle" fill="${color}" font-weight="${weight}" font-size="${size}">${lab}</text>`;
  const [w, n, d] = lab.length === 2 ? [null, ...lab] : lab;
  const fx = x + (w !== null ? 6 : 0); const o = [];
  if (w !== null) o.push(`<text x="${(x - 6).toFixed(1)}" y="${(y - 2).toFixed(1)}" text-anchor="end" fill="${color}" font-weight="${weight}" font-size="${size + 2}">${w}</text>`);
  const bw = 7 + 4 * Math.max(String(n).length, String(d).length);
  o.push(`<text x="${fx.toFixed(1)}" y="${(y - 9).toFixed(1)}" text-anchor="middle" fill="${color}" font-weight="${weight}" font-size="${size - 1}">${n}</text>`);
  o.push(`<line x1="${(fx - bw / 2).toFixed(1)}" y1="${(y - 5.5).toFixed(1)}" x2="${(fx + bw / 2).toFixed(1)}" y2="${(y - 5.5).toFixed(1)}" stroke="${color}" stroke-width="1"/>`);
  o.push(`<text x="${fx.toFixed(1)}" y="${(y + 6).toFixed(1)}" text-anchor="middle" fill="${color}" font-weight="${weight}" font-size="${size - 1}">${d}</text>`);
  return o.join("");
}
/** Number line with `ticks` equal spaces. below/above: {i: label}; keyBelow: red labels (key only);
 *  points: {i: letter} marked with a dot and the letter above. */
function numberLine({ ticks, below = {}, above = {}, keyBelow = {}, points = {}, width = 560, height = 70, size = 12 }) {
  const L = 18, Rr = width - 18, y = Math.round(height * 0.55);
  const o = [`<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg" font-family="AH, Arial" font-size="13">`,
    `<line x1="${L - 10}" y1="${y}" x2="${Rr + 10}" y2="${y}" stroke="${INK}" stroke-width="1.5"/>`,
    `<path d="M${L - 14} ${y} l7 -5 v10 z M${Rr + 14} ${y} l-7 -5 v10 z" fill="${INK}"/>`];
  for (let i = 0; i <= ticks; i++) {
    const x = L + (Rr - L) * i / ticks, big = i === 0 || i === ticks;
    o.push(`<line x1="${x.toFixed(1)}" y1="${y - (big ? 9 : 6)}" x2="${x.toFixed(1)}" y2="${y + (big ? 9 : 6)}" stroke="${INK}" stroke-width="${big ? 1.6 : 1.1}"/>`);
    if (i in below) o.push(svgLabel(x, y + 26, below[i], INK, 400, size));
    if (i in keyBelow) o.push(svgLabel(x, y + 26, keyBelow[i], KEYC, 700, size));
    if (i in above) o.push(svgLabel(x, y - 16, above[i], INK, 400, size));
    if (i in points) o.push(`<circle cx="${x.toFixed(1)}" cy="${y}" r="4.5" fill="${INK}"/><text x="${x.toFixed(1)}" y="${y - 14}" text-anchor="middle" font-weight="700" fill="${INK}" font-size="14">${points[i]}</text>`);
  }
  return o.join("") + "</svg>";
}
function arrayDots(r, c, s = 12, color = INK) {
  const o = [`<svg width="${c * s + 4}" height="${r * s + 4}" xmlns="http://www.w3.org/2000/svg">`];
  for (let i = 0; i < r; i++) for (let j = 0; j < c; j++) o.push(`<circle cx="${2 + j * s + s / 2}" cy="${2 + i * s + s / 2}" r="${(s * 0.32).toFixed(1)}" fill="${color}"/>`);
  return o.join("") + "</svg>";
}
function dotPaper(cols, rows, s = 14) {
  const o = [`<svg width="${cols * s}" height="${rows * s}" xmlns="http://www.w3.org/2000/svg">`];
  for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) o.push(`<circle cx="${j * s + s / 2}" cy="${i * s + s / 2}" r="1.7" fill="#777"/>`);
  return o.join("") + "</svg>";
}
/** Factor tree: composites in boxes, primes in circles. split(m) -> [a, b] picks each branch
 *  (default: smallest prime first). hide: node paths ('L', 'R', 'RL', ...) left blank for students
 *  and shown in red on the key. blankAll: students get only the root; the key shows the whole tree. */
function factorTree(n, { split = null, hide = [], key = false, blankAll = false, scale = 1, node = null } = {}) {
  // scale sets the spacing; node sets the size of the circles, boxes, and numbers (defaults to scale)
  split = split || (m => { const p = primeFactors(m)[0]; return [p, m / p]; });
  const build = (m, path) => isPrime(m) ? { v: m, p: path, kids: [] } : (() => { const [a, b] = split(m); return { v: m, p: path, kids: [build(a, path + "L"), build(b, path + "R")] }; })();
  const Tr = build(n, "");
  const leaves = t => t.kids.length ? leaves(t.kids[0]) + leaves(t.kids[1]) : 1;
  const depth = t => t.kids.length ? 1 + Math.max(depth(t.kids[0]), depth(t.kids[1])) : 1;
  node = node ?? scale;
  const fs = Math.max(13, 15 * node), r = Math.max(11, 13 * node), bw = Math.max(40 * node, 30);   // numbers never get smaller than 13px
  const unit = Math.max(58 * scale, 2 * r + 8, (r + bw / 2 + 8) / 1.5), lev = Math.max(52 * scale, 2 * r + 9), top = r + 3;
  const W = Math.max(leaves(Tr), 2) * unit, Hh = top + (depth(Tr) - 1) * lev + r + 3;
  const nodes = [], edges = [];
  const place = (t, x0, x1, lvl) => {
    t.x = (x0 + x1) / 2; t.y = top + lvl * lev; nodes.push(t);
    if (t.kids.length) { const [a, b] = t.kids; const mid = x0 + (x1 - x0) * leaves(a) / leaves(t); place(a, x0, mid, lvl + 1); place(b, mid, x1, lvl + 1); edges.push([t, a], [t, b]); }
  };
  place(Tr, 0, W, 0);
  const hid = new Set(hide);
  const shown = t => t.p === "" || (!blankAll && !hid.has(t.p));
  const o = [`<svg width="${W.toFixed(0)}" height="${Hh.toFixed(0)}" xmlns="http://www.w3.org/2000/svg" font-family="AH, Arial" font-size="${fs.toFixed(0)}">`];
  for (const [a, b] of edges) {
    if (blankAll && !key) continue;
    o.push(`<line x1="${a.x.toFixed(1)}" y1="${(a.y + r).toFixed(1)}" x2="${b.x.toFixed(1)}" y2="${(b.y - r).toFixed(1)}" stroke="${blankAll ? KEYC : INK}" stroke-width="1.3"/>`);
  }
  for (const t of nodes) {
    if (blankAll && !key && t.p !== "") continue;
    const prime = !t.kids.length, red = key && !shown(t), stroke = red ? KEYC : INK;
    o.push(prime ? `<circle cx="${t.x.toFixed(1)}" cy="${t.y.toFixed(1)}" r="${r.toFixed(1)}" fill="#fff" stroke="${stroke}" stroke-width="1.4"/>`
                 : `<rect x="${(t.x - bw / 2).toFixed(1)}" y="${(t.y - r).toFixed(1)}" width="${bw.toFixed(1)}" height="${(2 * r).toFixed(1)}" rx="3" fill="#fff" stroke="${stroke}" stroke-width="1.4"/>`);
    if (shown(t) || key) o.push(`<text x="${t.x.toFixed(1)}" y="${(t.y + fs * 0.35).toFixed(1)}" text-anchor="middle" fill="${red ? KEYC : INK}" font-weight="${red ? 700 : 400}">${t.v}</text>`);
  }
  return o.join("") + "</svg>";
}
/** Paths of a factor tree's nodes, for choosing what to hide. */
function treePaths(n, split) {
  split = split || (m => { const p = primeFactors(m)[0]; return [p, m / p]; });
  const out = [];
  const walk = (m, path) => { out.push({ path, v: m, prime: isPrime(m) }); if (!isPrime(m)) { const [a, b] = split(m); walk(a, path + "L"); walk(b, path + "R"); } };
  walk(n, ""); return out;
}

// ---------------------------------------------------------------- registry and versions
const CODES = {};       // code -> {code, title, levels: [names], build(ctx) -> {1: [stu, key], 2: ..., 3: ...}, fixed?: n, parent?: [subs]}
const CACHE = new Map();
function register(def) { CODES[def.code] = def; }
/** Build version `letter` of a code. Versions are built in order from A so each one knows what the
 *  earlier ones used. Returns {sheets, plain, ids, examples, repeats}. */
function makeVersion(code, letter = "A") {
  const def = CODES[code]; if (!def) throw new Error(`No generator for ${code} yet`);
  const vi = LETTERS.indexOf(letter.toUpperCase()); if (vi < 0) throw new Error(`Version must be a letter A-Z`);
  const last = new Map(); let out;
  for (let i = 0; i <= vi; i++) {
    const k = `${code}|${i}`;
    if (!CACHE.has(k)) {
      const soft = new Set();
      for (const sub of def.parent || []) for (const id of makeVersion(sub, LETTERS[i]).ids) soft.add(id);
      let ctx, sheets, tries = 0;
      for (;;) {                           // a version that fails a rule check is picked again
        ctx = new Ctx(code, i, new Map(last), soft); ctx.rng = new Rng(hashStr(code) ^ Math.imul(i + 1, 2654435761) ^ Math.imul(tries, 40503));
        try { sheets = def.build(ctx); break; }
        catch (e) { if (!(e instanceof CheckError) || ++tries > 60) throw e; }
      }
      const repeats = [...ctx.used].filter(id => last.has(id));
      CACHE.set(k, { sheets, plain: ctx.plain, ids: [...ctx.used], examples: ctx.examples, repeats, version: LETTERS[i] });
    }
    out = CACHE.get(k);
    for (const id of out.ids) last.set(id, i);
  }
  return out;
}

// ============================================================================================
// 5.CE.2.b — add and subtract fractions and mixed numbers (the approved pilot, ported as-is).
// Versions A-D are the problem sets already printed and reviewed; E and later are picked fresh.
// ============================================================================================
const CE2B_SOL = [2, 3, 4, 5, 6, 8, 10, 12];
const CE2B_X = [7, 9, 11];                       // outside the SOL list; included at the teacher's request
const CE2B_FIXED = {
  A: { L1_ADD: ["1/2 + 1/4", "1/5 + 3/10", "3/8 + 1/4", "1/2 + 3/8", "1/6 + 5/12", "2/5 + 3/10"], L1_SUB: ["3/4 - 1/2", "5/6 - 1/3", "7/10 - 1/5", "11/12 - 1/4"],
       L2_ADD: ["1/2 + 1/3", "3/4 + 1/6", "2/3 + 3/4", "5/6 + 3/8"], L2_SUB: ["2/3 - 1/2", "3/4 - 2/3", "9/10 - 1/4", "7/4 - 2/3"],
       L3: { a: "2 3/4 + 1 1/3", b: "1 1/2 + 3/4", c: "3 2/5 + 2 3/10", d: "4 5/6 + 1 2/3", e: "5 3/4 - 2 1/3", f: "4 1/4 - 1 5/8", g: ["6 1/2", "2 2/3"] },
       L1_EX: "1/3 + 1/6", L2_EX: "2/3 + 1/4", extra: false },
  B: { L1_ADD: ["1/3 + 4/9", "1/2 + 3/10", "3/10 + 3/5", "1/12 + 1/3", "1/12 + 1/2", "7/12 + 1/6"], L1_SUB: ["1/3 - 1/9", "1/5 - 1/10", "1/2 - 1/12", "11/12 - 2/3"],
       L2_ADD: ["5/6 + 1/4", "7/9 + 1/6", "8/9 + 1/2", "5/3 + 3/4"], L2_SUB: ["4/5 - 1/3", "1/6 - 1/9", "5/6 - 5/8", "5/4 - 2/3"],
       L3: { a: "4 5/9 + 1 1/6", b: "2 1/4 + 5/8", c: "4 2/3 + 1 1/12", d: "3 5/9 + 2 2/3", e: "4 5/6 - 1 1/9", f: "6 1/3 - 1 5/7", g: ["7 1/11", "4 1/2"] },
       L1_EX: "1/12 + 3/4", L2_EX: "2/3 + 3/5", extra: true },
  C: { L1_ADD: ["1/3 + 5/9", "1/10 + 1/2", "1/10 + 3/5", "1/6 + 1/12", "1/12 + 2/3", "1/4 + 5/12"], L1_SUB: ["5/8 - 1/2", "2/3 - 1/9", "2/5 - 3/10", "2/3 - 1/12"],
       L2_ADD: ["3/4 + 1/3", "1/6 + 8/9", "1/2 + 5/11", "5/4 + 5/6"], L2_SUB: ["2/3 - 3/5", "2/3 - 4/7", "11/12 - 5/8", "5/3 - 3/4"],
       L3: { a: "5 1/3 + 3 5/9", b: "1 1/4 + 3/8", c: "6 1/4 + 2 1/6", d: "5 1/6 + 4 8/9", e: "6 8/9 - 3 5/6", f: "4 2/3 - 2 8/9", g: ["6 1/2", "2 6/11"] },
       L1_EX: "7/10 + 1/5", L2_EX: "1/3 + 3/5", extra: true },
  D: { L1_ADD: ["1/2 + 1/8", "3/4 + 1/8", "1/2 + 1/6", "1/5 + 1/10", "1/9 + 1/3", "1/4 + 7/12"], L1_SUB: ["1/2 - 1/4", "7/8 - 1/2", "9/10 - 2/5", "7/9 - 2/3"],
       L2_ADD: ["1/3 + 1/4", "1/2 + 2/7", "3/4 + 5/6", "4/3 + 1/2"], L2_SUB: ["2/3 - 1/4", "4/9 - 1/6", "9/11 - 1/2", "7/6 - 3/8"],
       L3: { a: "3 1/4 + 2 5/6", b: "1 3/4 + 5/8", c: "2 1/3 + 4 2/9", d: "4 6/7 + 2 2/3", e: "5 6/7 - 1 2/3", f: "6 2/9 - 2 2/3", g: ["5 1/2", "1 8/11"] },
       L1_EX: "1/4 + 1/12", L2_EX: "1/2 + 2/5", extra: true },
};
function ceParse(s) { s = s.trim(); if (s.includes(" ")) { const [w, f] = s.split(" "); const [n, d] = f.split("/"); return [+w, +n, +d]; } const [n, d] = s.split("/"); return [0, +n, +d]; }
function ceSplit(e) { if (e.includes(" + ")) { const [a, b] = e.split(" + "); return [ceParse(a), "+", ceParse(b)]; } const [a, b] = e.split(" - "); return [ceParse(a), "-", ceParse(b)]; }
function ceKey(e) { const [a, o, b] = ceSplit(e); if (o === "+") return "+" + [V(a), V(b)].sort((x, y) => x.cmp(y)).join("|"); return "-" + V(a) + "|" + V(b); }
const ceDens = e => { const [a, , b] = ceSplit(e); return [a[2], b[2]]; };
const ceLcd = e => lcm(...ceDens(e));

/** Key steps with the least common denominator: [html steps, text steps, result]. */
function ceSteps(a, o, b) {
  const L = lcm(a[2], b[2]), ka = L / a[2], kb = L / b[2], an = a[1] * ka, bn = b[1] * kb;
  const res = o === "+" ? V(a).add(V(b)) : V(a).sub(V(b));
  const h = [], t = [], sym = o === "+" ? "+" : "−";
  const both = (...items) => { h.push(items.map(it => typeof it === "string" ? op(it) : H(it)).join(" ")); t.push(items.map(it => typeof it === "string" ? it : T(it)).join(" ")); };
  if (ka !== 1 || kb !== 1) both([a[0], an, L], sym, [b[0], bn, L]);
  let rw, rn;
  if (o === "-" && an < bn && a[0] > 0) { both("=", [a[0] - 1, an + L, L], sym, [b[0], bn, L]); rw = a[0] - 1 - b[0]; rn = an + L - bn; }
  else if (o === "+") { rw = a[0] + b[0]; rn = an + bn; }
  else { rw = a[0] - b[0]; rn = an - bn; }
  const raw = [rw, rn, L], fin = simplest(res);
  if (raw.join() !== fin.join()) both("=", raw);
  both("=", fin);
  need(Q.of(rw, rn, L).eq(res), `5.CE.2.b: key steps do not reproduce the answer for ${T(a)} ${o} ${T(b)}`);
  return [h, t, res];
}
function ceRow(e, allowed, level, regroup = null) {
  const [a, o, b] = ceSplit(e);
  need(allowed.has(a[2]) && allowed.has(b[2]), `5.CE.2.b: denominator outside the limits in ${e}`);
  need(a[2] !== b[2], `5.CE.2.b: ${e} needs unlike denominators`);
  for (const x of [a, b]) need(gcd(x[1], x[2]) === 1, `5.CE.2.b: ${T(x)} should be in simplest form`);
  if (o === "-") need(V(a).gt(V(b)), `5.CE.2.b: negative difference ${e}`);
  const res = o === "+" ? V(a).add(V(b)) : V(a).sub(V(b));
  if (level === 1) {
    need(Math.max(a[2], b[2]) % Math.min(a[2], b[2]) === 0, `Level 1 needs related denominators: ${e}`);
    need(a[1] < a[2] && b[1] < b[2] && res.lt(1), `Level 1 answers stay under 1: ${e}`);
  }
  if (level === 2) need(Math.max(a[2], b[2]) % Math.min(a[2], b[2]) !== 0, `Level 2 needs unrelated denominators: ${e}`);
  if (regroup !== null) { const L = lcm(a[2], b[2]); need((a[1] * L / a[2] < b[1] * L / b[2]) === regroup, `regroup flag wrong for ${e}`); }
  const [sh, st] = ceSteps(a, o, b);
  return { e, a, o, b, res, sh, st, lcd: lcm(a[2], b[2]) };
}

/** Fresh problem set for Version E and later (the Python picker, ported). */
function cePick(ctx) {
  const DA = CE2B_SOL.concat(CE2B_X), X = new Set(CE2B_X), rng = ctx.rng;
  const proper = d => range(1, d - 1).filter(n => gcd(n, d) === 1);
  const fs = (n, d) => `${n}/${d}`, ms = (w, n, d) => `${w} ${n}/${d}`;
  const hasX = e => ceDens(e).some(d => X.has(d));
  const pairs = []; for (let i = 0; i < DA.length; i++) for (let j = i + 1; j < DA.length; j++) pairs.push([Math.min(DA[i], DA[j]), Math.max(DA[i], DA[j])]);
  const related = pairs.filter(([a, b]) => b % a === 0), unrelated = pairs.filter(([a, b]) => b % a && lcm(a, b) <= 24);
  const l1a = [], l1s = [], l2a = [], l2s = [];
  for (const [ps, adds, subs, under] of [[related, l1a, l1s, true], [unrelated, l2a, l2s, false]])
    for (const [a, b] of ps) for (const x of proper(a)) for (const y of proper(b))
      for (const [[n1, d1], [n2, d2]] of [[[x, a], [y, b]], [[y, b], [x, a]]]) {
        if (!under || new Q(n1, d1).add(new Q(n2, d2)).lt(1)) adds.push(`${fs(n1, d1)} + ${fs(n2, d2)}`);
        if (new Q(n1, d1).gt(new Q(n2, d2))) subs.push(`${fs(n1, d1)} - ${fs(n2, d2)}`);
      }
  const imp = sym => { const o = []; for (const d of [2, 3, 4]) for (let n = d + 1; n < 2 * d; n++) if (gcd(n, d) === 1) for (const b of [3, 4, 6]) if (b % d && d % b) for (const y of proper(b)) o.push(`${n}/${d} ${sym} ${fs(y, b)}`); return o; };
  const base = p => p.filter(e => !hasX(e)), extra = p => p.filter(e => hasX(e)), easy = p => p.filter(e => ceLcd(e) <= 15);
  const sumOf = e => e.split(" + ").map(s => V(ceParse(s))).reduce((x, y) => x.add(y));
  const over1 = l2a.filter(e => sumOf(e).gt(1)), under1 = l2a.filter(e => sumOf(e).lt(1));
  const diff = e => [ceLcd(e), e.replace(" - ", " + ").split(" + ").reduce((s, p) => s + +p.split("/")[0].split(" ").pop(), 0)];
  const byDiff = arr => arr.sort((x, y) => { const [a1, a2] = diff(x), [b1, b2] = diff(y); return a1 - b1 || a2 - b2; });
  const pick = (pool, k) => ctx.fresh(pool, k, ceKey, e => ceDens(e).slice().sort((x, y) => x - y).join("&"));
  const c = { extra: true };
  c.L1_ADD = byDiff(pick(base(l1a), 5).concat(pick(extra(l1a), 1)));
  c.L1_SUB = byDiff(pick(base(l1s), 3).concat(pick(extra(l1s), 1)));
  c.L2_ADD = pick(easy(base(l2a)), 1).concat(byDiff(pick(extra(under1), 1).concat(pick(extra(over1), 1))), pick(imp("+"), 1));
  c.L2_SUB = pick(easy(base(l2s)), 1).concat(byDiff(pick(base(l2s), 1).concat(pick(extra(l2s), 1))), pick(imp("-"), 1));
  const mixed = (lo, hi, ds) => { const d = rng.pick(ds); return [rng.int(lo, hi), rng.pick(proper(d)), d]; };
  const fa = x => new Q(x[1], x[2]), noHalf = x => !fa(x).eq(new Q(1, 2));
  const pairsUsed = new Set(), lcdCount = {};
  const gen = (cond, { needX = false, noX = false, maxL = 24 } = {}) => {
    for (let t = 0; t < 40000; t++) {
      const a = mixed(2, 7, DA), b = mixed(1, 4, DA), L = lcm(a[2], b[2]);
      if (a[2] === b[2] || L > maxL) continue;
      const ex = X.has(a[2]) || X.has(b[2]);
      if ((needX && !ex) || (noX && ex)) continue;
      const fp = [fa(a), fa(b)].map(String).sort().join("&");
      if (pairsUsed.has(fp) || (lcdCount[L] || 0) >= 2) continue;
      const e = cond(a, b);
      if (e && !ctx.used.has(ceKey(e)) && (t > 30000 || !ctx.last.has(ceKey(e)))) { pairsUsed.add(fp); lcdCount[L] = (lcdCount[L] || 0) + 1; ctx.used.add(ceKey(e)); return e; }
    }
    throw new Error("5.CE.2.b: could not find a fresh mixed-number problem");
  };
  const L3 = {};
  L3.a = gen((a, b) => noHalf(a) && noHalf(b) && fa(a).add(fa(b)).lt(new Q(3, 2)) ? `${ms(...a)} + ${ms(...b)}` : null);
  for (let t = 0; t < 5000; t++) {
    const e = `${rng.pick([1, 2])} ${rng.pick(["1/3", "2/3", "1/4", "3/4"])} + ${rng.pick(["1/8", "3/8", "5/8", "1/6", "5/6", "1/2"])}`;
    const [da, db] = ceDens(e);
    if (da !== db && Math.max(da, db) % Math.min(da, db) === 0 && Math.max(da, db) <= 8 && !ctx.used.has(ceKey(e)) && (t > 4000 || !ctx.last.has(ceKey(e)))) { ctx.used.add(ceKey(e)); L3.b = e; break; }
  }
  need(L3.b, "5.CE.2.b: no fresh fraction-bar problem left");
  L3.c = gen((a, b) => fa(a).add(fa(b)).lt(1) && noHalf(a) && noHalf(b) ? `${ms(...a)} + ${ms(...b)}` : null, { noX: true, maxL: 12 });
  L3.d = gen((a, b) => fa(a).add(fa(b)).gt(1) && noHalf(a) && noHalf(b) ? `${ms(...a)} + ${ms(...b)}` : null, { needX: true });
  L3.e = gen((a, b) => fa(a).gt(fa(b)) && a[0] > b[0] && noHalf(a) && noHalf(b) ? `${ms(...a)} - ${ms(...b)}` : null, { needX: true });
  L3.f = gen((a, b) => fa(a).lt(fa(b)) && a[0] > b[0] + 1 && noHalf(a) && noHalf(b) ? `${ms(...a)} - ${ms(...b)}` : null, { needX: true });
  L3.g = gen((a, b) => fa(a).lt(fa(b)) && a[0] > b[0] + 1 ? `${ms(...a)} - ${ms(...b)}` : null, { needX: true }).split(" - ");
  c.L3 = L3;
  c.L1_EX = pick(base(l1a), 1)[0];
  const ex2 = easy(base(l2a)).filter(e => !ctx.used.has(ceKey(e)));
  c.L2_EX = pick(ex2.length ? ex2 : base(under1), 1)[0];
  return c;
}

function buildCE2b(ctx) {
  const sheet = (ctx, lv, title, sub, dirs, bodyf, ex) => [false, true].map(k => page(ctx.code, lv, title, sub, dirs, bodyf(k), k, ex, "", ctx.version, "v1"));
  const c = CE2B_FIXED[ctx.version] || cePick(ctx);
  const allowed = new Set(CE2B_SOL.concat(c.extra ? CE2B_X : []));
  const all = [...c.L1_ADD, ...c.L1_SUB, ...c.L2_ADD, ...c.L2_SUB, c.L1_EX, c.L2_EX, ...Object.values(c.L3).map(v => Array.isArray(v) ? v.join(" - ") : v)];
  all.forEach(e => ctx.used.add(ceKey(e)));
  const L1 = c.L1_ADD.map(e => ceRow(e, allowed, 1)).concat(c.L1_SUB.map(e => ceRow(e, allowed, 1)));
  const L2 = c.L2_ADD.map(e => ceRow(e, allowed, 2)).concat(c.L2_SUB.map(e => ceRow(e, allowed, 2)));
  const near = v => v.add(new Q(1, 2)).floor();
  const rnd = x => near(V(x));
  const S = c.L3, L3 = {};
  L3.a = ceRow(S.a, allowed, 3);
  need(L3.a.a[0] && L3.a.b[0] && L3.a.o === "+", "box a: two mixed numbers, added");
  L3.a.parts = [rnd(L3.a.a), rnd(L3.a.b)]; L3.a.estimate = L3.a.parts[0] + L3.a.parts[1];
  L3.a.choices = [L3.a.estimate - 1, L3.a.estimate, L3.a.estimate + 1];
  L3.b = ceRow(S.b, allowed, 3); need(L3.b.o === "+" && [1, 2].includes(L3.b.a[0]) && !L3.b.b[0], "box b: small mixed number + proper fraction");
  const over1 = r => r.a[1] * (r.lcd / r.a[2]) + r.b[1] * (r.lcd / r.b[2]) >= r.lcd;
  L3.c = ceRow(S.c, allowed, 3); need(L3.c.o === "+" && !over1(L3.c), "box c: add, no renaming");
  L3.d = ceRow(S.d, allowed, 3); need(L3.d.o === "+" && over1(L3.d), "box d: fraction parts must sum past 1");
  L3.e = ceRow(S.e, allowed, 3, false); need(L3.e.o === "-", "box e: subtract");
  L3.f = ceRow(S.f, allowed, 3, true); need(L3.f.o === "-", "box f: subtract with regrouping");
  const whole = ceParse(S.g[0]), prt = ceParse(S.g[1]);
  L3.g = ceRow(`${S.g[0]} - ${S.g[1]}`, allowed, 3, true);
  for (const k of "abcdefg") for (const x of [L3[k].a, L3[k].b]) need(x[1] < x[2], `box ${k}: fraction parts must be proper`);
  for (const k of "cdef") { const r = L3[k]; r.estimate = rnd(r.a) + (r.o === "+" ? rnd(r.b) : -rnd(r.b)); need(Math.abs(r.res.num() - r.estimate) < 1, `estimate too far from exact in box ${k}`); }
  const BEST = [..."cdef"].sort((x, y) => Math.abs(L3[x].estimate - L3[x].res.num()) - Math.abs(L3[y].estimate - L3[y].res.num()))[0];
  // whole-version rules
  const rows = L1.concat(L2, [..."abcdefg"].map(k => L3[k]));
  need(new Set(rows.map(r => ceKey(r.e))).size === rows.length, "a problem repeats inside this version");
  need(rows.every(r => r.lcd <= 24), "an LCD is over 24");
  if (c.extra) {
    const X = new Set(CE2B_X), hx = r => X.has(r.a[2]) || X.has(r.b[2]);
    need(L1.slice(0, 6).filter(hx).length === 1 && L1.slice(6).filter(hx).length === 1, "Level 1: one 7/9/11 problem per part");
    need(L2.filter(hx).length === 3, "Level 2: exactly three 7/9/11 problems");
    need([..."cdefg"].filter(k => hx(L3[k])).length >= 4, "Level 3: at least four 7/9/11 boxes in c-g");
    const ux = new Set(L2.concat([..."abcdefg"].map(k => L3[k])).flatMap(r => [r.a[2], r.b[2]]).filter(d => X.has(d)));
    need(ux.size === 3, "Levels 2 and 3 must use all of 7, 9, and 11");
    need([L2[0], L2[4]].every(r => r.lcd <= 15), "each Level 2 part opens with an LCD of 15 or less");
  }
  // ---- pages
  const sym = r => r.o === "+" ? "+" : "−";
  const ansH = v => valHtml(v, "key");
  const exHtml = e => { const [a, o, b] = ceSplit(e); const [h] = ceSteps(a, o, b); return `${H(a)} ${op(o === "+" ? "+" : "−")} ${H(b)} ${EQ} ${h.join(" ")}`; };
  const horiz = (i, r, key) => `<div><div class="item"><span class="qn">${i})</span><span class="expr">${H(r.a)}${op(sym(r))}${H(r.b)}<span class="op eqs">=</span></span>` +
    (key ? `<span class="ansbox k">${ansH(r.res)}</span>` : `<span class="ansbox"></span>`) + `</div>` +
    (key ? `<div class="kstep">${r.sh.join(" ")}</div>` : `<div class="lcd">Common denominator: <i></i></div>`) + `</div>`;
  const vert = (i, r, key) => `<div class="v"><span class="qn">${i})</span><div class="vs"><div class="vr">${H(r.a)}</div><div class="vr">${op(sym(r))}${H(r.b)}</div>` +
    `<div class="vans">${key ? `<span class="vrow">${ansH(r.res)}</span><span class="vstep keytxt">${r.sh[0]}</span>` : ""}</div>` +
    (key ? `<div class="lcdv keytxt">LCD: ${r.lcd}</div>` : `<div class="lcdv">LCD: <i></i></div>`) + `</div></div>`;
  const s1 = sheet(ctx, 1, "Adding &amp; Subtracting Fractions", "One denominator fits into the other",
    "Rename one fraction so both have the same denominator. Then add or subtract. Write your answer in simplest form.",
    k => `${part("Part A · Add")}<div class="grid2">${L1.slice(0, 6).map((r, i) => horiz(i + 1, r, k)).join("")}</div>` +
         `${part("Part B · Subtract")}<div class="grid2">${L1.slice(6).map((r, i) => horiz(i + 7, r, k)).join("")}</div>`, exHtml(c.L1_EX));
  const s2 = sheet(ctx, 2, "Adding &amp; Subtracting Fractions", "Find the least common denominator",
    "Write the least common denominator (LCD) on each line. Rename both fractions, then add or subtract. If your answer is more than 1, write it as a mixed number.",
    k => `${part("Part A · Add")}<div class="grid4">${L2.slice(0, 4).map((r, i) => vert(i + 1, r, k)).join("")}</div>` +
         `${part("Part B · Subtract", "margin-top:14pt")}<div class="grid4">${L2.slice(4).map((r, i) => vert(i + 5, r, k)).join("")}</div>`, exHtml(c.L2_EX));
  const bars = () => {
    const r = L3.b, A = r.a, B = r.b, g = 6, W = 300 / (A[0] + 1) - g, Hh = 22;
    const bar = (x, y, parts, shaded, w) => range(0, parts - 1).map(k => `<rect x="${(x + k * w / parts).toFixed(1)}" y="${y}" width="${(w / parts).toFixed(1)}" height="${Hh}" fill="${k < shaded ? SHADE : "#fff"}" stroke="#111" stroke-width="1.2"/>`).join("");
    let s = '<svg width="296" height="83" viewBox="0 0 330 92" xmlns="http://www.w3.org/2000/svg" font-family="AH, Arial" font-size="13">';
    for (let k = 0; k < A[0]; k++) s += bar(k * (W + g), 4, 1, 1, W);
    s += bar(A[0] * (W + g), 4, A[2], A[1], W);
    s += bar(0, 50, B[2], B[1], W);
    s += `<text x="0" y="44" font-size="12" fill="#333">${A[0]} and ${A[1]}/${A[2]}</text><text x="0" y="90" font-size="12" fill="#333">${B[1]}/${B[2]}</text></svg>`;
    return s;
  };
  const cell = (l, b) => `<div class="cell"><div class="q"><b>${l}.</b><div>${b}</div></div></div>`;
  const eq3 = r => `${H(r.a)}${op(sym(r))}${H(r.b)}${EQ}`;
  const estExact = (r, key) => key
    ? `<div class="eq">${eq3(r)}</div><div class="ee"><span class="small">Estimate: <b class="keytxt">${r.estimate}</b></span><span class="small">Exact:</span><span class="ansbox sm k">${ansH(r.res)}</span></div><div class="kstep" style="margin-left:0">${r.sh.join(" ")}</div>`
    : `<div class="eq">${eq3(r)}</div><div class="ee"><span class="small">Estimate: <span class="line s"></span></span><span class="small">Exact:</span><span class="ansbox sm"></span></div>`;
  // Level 3 worked example: two mixed numbers, SOL denominators, no renaming, no halves (so rounding is never a tie)
  let X3 = null;
  for (let tr = 0; tr < 20000 && !X3; tr++) {
    const ds = [3, 4, 5, 6, 8, 10, 12], d1 = ctx.rng.pick(ds), d2 = ctx.rng.pick(ds);
    if (d1 === d2 || lcm(d1, d2) > 12) continue;
    const pr = d => range(1, d - 1).filter(n => gcd(n, d) === 1);
    const a = [ctx.rng.int(1, 4), ctx.rng.pick(pr(d1)), d1], b = [ctx.rng.int(1, 3), ctx.rng.pick(pr(d2)), d2];
    const fa = new Q(a[1], a[2]), fb = new Q(b[1], b[2]);
    if (fa.eq(new Q(1, 2)) || fb.eq(new Q(1, 2)) || !fa.add(fb).lt(1)) continue;
    const e = `${T(a)} + ${T(b)}`; if (ctx.used.has(ceKey(e))) continue;
    const r = ceRow(e, allowed, 3); if (r.sh.length > 2) continue;      // keep the example to one line: rename, then add
    ctx.used.add(ceKey(e)); X3 = r; X3.estimate = rnd(a) + rnd(b);
    need(Math.abs(X3.res.num() - X3.estimate) < 1, "example estimate");
  }
  need(X3, "5.CE.2.b: no Level 3 example");
  const ex3 = `<span class="nw">${eq3(X3)}</span><span class="nw"><span class="small">Estimate:</span><b>${rnd(X3.a)} + ${rnd(X3.b)} = ${X3.estimate}</b></span><span class="nw"><span class="small">Exact:</span>${X3.sh.join(" ")}</span>`;
  ctx.examples[3] = `${T(X3.a)} + ${T(X3.b)}: estimate ${rnd(X3.a)} + ${rnd(X3.b)} = ${X3.estimate}; exact ${X3.st.join(" ")}`;
  const s3 = [false, true].map(key => {
    const a = L3.a;
    const ch = a.choices.map(x => `<span class="${key && x === a.estimate ? "circ" : ""}">${x}</span>`).join("");
    const ca = cell("a", `Round to the nearest whole. Circle the best estimate.<div class="eq" style="margin-top:6pt">${eq3(a)}<span class="op">about</span></div><div class="choices">${ch}</div>` +
      (key ? `<div class="small keytxt">${a.parts[0]} + ${a.parts[1]} = ${a.estimate}. Exact sum: ${textVal(a.res)}</div>` : ""));
    const b = L3.b;
    const cb = cell("b", `Use the fraction bars to add.<div>${bars()}</div><div class="eq">${eq3(b)}` + (key ? `<span class="key">${ansH(b.res)}</span>` : `<span class="line"></span>`) + `</div>` +
      (key ? `<div class="kstep" style="margin-left:0">${b.sh.join(" ")}</div>` : ""));
    const cc = cell("c", "Estimate first. Then add." + estExact(L3.c, key));
    const cd = cell("d", "Estimate first. Then add. Rename if the fraction part is more than 1." + estExact(L3.d, key));
    const ce = cell("e", "Estimate first. Then subtract." + estExact(L3.e, key));
    const hint = L3.f.lcd <= 12 ? `Not enough ${PIECE[L3.f.lcd]}? Rename one whole.` : "Can't take away? Rename one whole.";
    const cf = cell("f", `Estimate first. Then subtract.<div class="small">Hint: ${hint}</div>` + estExact(L3.f, key));
    const missing = key ? `<span class="key">${ansH(L3.g.res)}</span>` : "";
    const cg = cell("g", `Fill in the missing part.<table class="ppw"><tr><td class="hd">part</td><td class="hd">part</td></tr><tr><td>${H(prt)}</td><td>${missing}</td></tr><tr><td colspan="2">${H(whole)} <span class="small">(whole)</span></td></tr></table>`);
    const ch_ = cell("h", "Check one problem. Pick c, d, e, or f. Explain how your estimate shows your exact answer makes sense." +
      (key ? `<div class="small keytxt">Answers vary. Example: in ${BEST}, my estimate was ${L3[BEST].estimate}. The exact answer, ${textVal(L3[BEST].res)}, is less than 1 away from ${L3[BEST].estimate}, so it makes sense.</div>`
           : `<div style="flex:1;border-bottom:1.2px solid #111;min-height:0.3in"></div><div style="border-bottom:1.2px solid #111;height:0.3in"></div>`));
    return page(ctx.code, 3, "Adding &amp; Subtracting Mixed Numbers", "Estimate, then solve", "Read each box. Estimate first when asked. Use simplest form.",
      `<div class="cells">${ca}${cb}${cc}${cd}${ce}${cf}${cg}${ch_}</div>`, key, ex3, "padding-bottom:0.2in", ctx.version, "v1");
  });
  // ---- plain records for the prompt file
  const pr = (lv, rows) => rows.forEach((r, i) => ctx.rec(lv, i + 1, `${T(r.a)} ${sym(r)} ${T(r.b)} =`, textVal(r.res), `${r.st.join("  ")}  (LCD ${r.lcd})`));
  pr(1, L1); pr(2, L2);
  ctx.rec(3, "a", `Circle the best estimate: ${T(L3.a.a)} + ${T(L3.a.b)} = about ${L3.a.choices.join(" / ")}`, String(L3.a.estimate), `exact ${textVal(L3.a.res)}`);
  ctx.rec(3, "b", `Fraction bars: ${T(L3.b.a)} + ${T(L3.b.b)}`, textVal(L3.b.res), L3.b.st.join("  "));
  for (const k of "cdef") ctx.rec(3, k, `Estimate, then ${L3[k].o === "+" ? "add" : "subtract"}: ${T(L3[k].a)} ${sym(L3[k])} ${T(L3[k].b)}`, textVal(L3[k].res), `estimate ${L3[k].estimate}; ${L3[k].st.join("  ")}`);
  ctx.rec(3, "g", `Missing part: whole ${S.g[0]}, part ${S.g[1]}`, textVal(L3.g.res), L3.g.st.join("  "));
  ctx.rec(3, "h", "Explain how an estimate shows an exact answer makes sense", "Answers vary", `e.g. box ${BEST}`);
  Object.assign(ctx.examples, { 1: `${c.L1_EX} = ${ceSteps(...ceSplit(c.L1_EX))[1].join(" ")}`, 2: `${c.L2_EX} = ${ceSteps(...ceSplit(c.L2_EX))[1].join(" ")}` });
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "5.CE.2.b", strand: "CE", title: "Adding & Subtracting Fractions",
  levels: ["One denominator fits into the other", "Find the least common denominator", "Mixed numbers: estimate, then solve"], build: buildCE2b });

// ============================================================================================
// 5.NS.1 — fractions, mixed numbers, and decimals: represent, identify equivalents, compare, order.
// Limits (VDOE 2023): a-c use thirds, eighths, and factors of 100 (halves, fourths, fifths, tenths,
// twentieths, twenty-fifths, fiftieths, hundredths). d: denominators 12 or less, decimals through
// thousandths, no more than four numbers in a set. Repeating decimals are written with "…" (0.333…).
// 7, 9, and 11 are added at the teacher's request (sevenths, ninths, elevenths).
// ============================================================================================
const FD_SOL = new Set([2, 3, 4, 5, 8, 10, 20, 25, 50, 100]);
const XD = new Set([7, 9, 11]);
const fdCheck = (ctx, t) => need(FD_SOL.has(t[2]) || XD.has(t[2]), `${ctx.code}: denominator ${t[2]} is outside the limits`);
const isX = t => XD.has(t[2]);
const TEN = range(1, 9).map(n => P(n, 10));
const HUN2 = range(11, 99).filter(n => n % 10).map(n => P(n, 100));
const HUN1 = range(1, 9).map(n => P(n, 100));
const dpl = t => (t[2] === 100 ? 2 : 1);
const word = t => `${t[1]} ${t[1] === 1 ? UNIT[t[2]].slice(0, -1) : UNIT[t[2]]}`;
/** n/d with d a factor of 100, renamed as tenths when it can be, else hundredths: [numerator, base, multiplier]. */
const toBase = t => { const base = 10 % t[2] === 0 ? 10 : 100; return [t[1] * base / t[2], base, base / t[2]]; };
const ID = kind => t => `${kind}:${T(t)}`;
const decOf = t => repDec(V(t));
function decCheck(ctx, s, v) {
  need(s.endsWith("…") || !s.includes(".") || s.split(".")[1].length <= 3, `${ctx.code}: ${s} goes past thousandths`);
  need(s.endsWith("…") ? repDec(v) === s && decValue(s).eq(v) : decValue(s).eq(v), `${ctx.code}: ${s} does not equal ${v}`);
}
const rowC = (first, items) => `<div style="display:grid;grid-template-columns:auto 1fr 1fr;column-gap:0.3in;align-items:start"><div style="padding-top:6pt">${first}</div>${items.join("")}</div>`;
const airy = html => `<div class="airy">${html}</div>`;
const tight = html => `<div class="tight">${html}</div>`;
const pdir = s => `<div class="pdir">${s}</div>`;

// a number in a compare/order item: {kind: "f", t} or {kind: "d", s}
const NF = t => ({ kind: "f", t, v: V(t), h: c => H(t, c), txt: T(t) });
const ND = s => ({ kind: "d", s, v: decValue(s), h: c => D(s, c), txt: s });

// ---------------------------------------------------------------- item kinds shared by the sheets and the mixed review
// Each kind returns {html(key, qn), q, a, note} so a sheet can number items and record them.
const K = {};
// fraction (tenths/hundredths) -> decimal, with a shaded hundred grid
K.f2dGrid = (ctx, t, size = 112) => { fdCheck(ctx, t); const s = decStr(V(t), dpl(t)); decCheck(ctx, s, V(t));
  return { html: (key, qn) => gi(qn, hundredGrid(V(t).mul(100).floor(), size), `${H(t)}${EQ}${blank(key, D(s), "s")}`, kstep(key, word(t))),
           q: `${T(t)} = (grid)`, a: s, note: word(t) }; };
K.f2d = (ctx, t) => { fdCheck(ctx, t); const s = decStr(V(t), dpl(t)); decCheck(ctx, s, V(t));
  return { html: (key, qn) => eqrowIn(qn, `${H(t)}${EQ}${blank(key, D(s))}`, key, word(t)), q: `${T(t)} =`, a: s, note: word(t) }; };
// decimal -> fraction (tenths/hundredths); den: print the denominator for students
K.d2fGrid = (ctx, t, size = 112) => { fdCheck(ctx, t); const s = decStr(V(t), dpl(t)); decCheck(ctx, s, V(t));
  return { html: (key, qn) => gi(qn, hundredGrid(V(t).mul(100).floor(), size), `${D(s)}${EQ}${fblank(key, [t[1], t[2]], t[2])}`, kstep(key, word(t))),
           q: `${s} = __/${t[2]} (grid)`, a: `${t[1]}/${t[2]}`, note: word(t) }; };
K.d2f = (ctx, t) => { fdCheck(ctx, t); const s = decStr(V(t), dpl(t)); decCheck(ctx, s, V(t));
  return { html: (key, qn) => eqrowIn(qn, `${D(s)}${EQ}${fblank(key, [t[1], t[2]])}`, key, word(t)), q: `${s} =`, a: `${t[1]}/${t[2]}`, note: word(t) }; };
// rename n/d as tenths or hundredths, then decimal (grid version always uses hundredths)
K.rename = (ctx, t, grid = false) => { fdCheck(ctx, t);
  let [num, b, m] = toBase(t); if (grid && b === 10) { num *= 10; b = 100; m *= 10; }
  const s = decStr(V(t), b === 10 ? 1 : 2); decCheck(ctx, s, V(t)); need(new Q(num, b).eq(V(t)), "rename step");
  const line = key => `${H(t)}${EQ}${fblank(key, [num, b], b)}${EQ}${blank(key, D(s), grid ? "s" : "")}`;
  const step = `${H(t)}${EQ}${frac(`${t[1]} × ${m}`, `${t[2]} × ${m}`, "key")}${EQ}${frac(num, b, "key")}`;
  return { html: (key, qn) => grid ? gi(qn, hundredGrid(V(t).mul(100).floor(), 74), line(key), kstep(key, step)) : eqrow(qn, line(key), key, step),
           q: `${T(t)} = __/${b} =` + (grid ? " (grid)" : ""), a: `${num}/${b} = ${s}`, note: `× ${m}` }; };
// decimal -> fraction -> simplest form (factors of 100)
K.simplify = (ctx, t, grid = false) => { fdCheck(ctx, t);
  let [num, b] = toBase(t); if (grid) { num = num * 100 / b; b = 100; }
  const s = decStr(V(t), b === 10 ? 1 : 2); decCheck(ctx, s, V(t)); const g = gcd(num, b);
  need(new Q(num / g, b / g).eq(V(t)) && g > 1, `${ctx.code}: ${s} must need simplifying`);
  const line = key => `${D(s)}${EQ}${fblank(key, [num, b], grid ? b : null)}${EQ}${fblank(key, [t[1], t[2]])}`;
  const step = `${frac(num, b, "key")}${EQ}${frac(`${num} ÷ ${g}`, `${b} ÷ ${g}`, "key")}${EQ}${frac(t[1], t[2], "key")}`;
  return { html: (key, qn) => grid ? gi(qn, hundredGrid(V(t).mul(100).floor(), 74), line(key), kstep(key, step)) : eqrow(qn, line(key), key, step),
           q: `${s} = __ = __ (simplest)` + (grid ? " (grid)" : ""), a: `${num}/${b} = ${t[1]}/${t[2]}`, note: `÷ ${g}` }; };
// repeating decimal from a pattern (fraction -> decimal)
K.repF2d = (ctx, t) => { fdCheck(ctx, t); const s = decOf(t); decCheck(ctx, s, V(t));
  const step = t[0] ? `${t[0]} + ${D(repDec(new Q(t[1], t[2])))}` : `${t[1]} repeats`;
  return { html: (key, qn) => eqrowIn(qn, `${H(t)}${EQ}${blank(key, D(s))}`, key, step), q: `${T(t)} =`, a: s, note: "7/9/11 item" }; };
// repeating decimal -> fraction
K.repD2f = (ctx, t, show) => { fdCheck(ctx, t); const s = decOf(t); decCheck(ctx, s, V(t)); const bw = t[0] ? "0.95in" : "0.8in";
  const via = show ? `${frac(show[0], show[1], "key")}${EQ}` : "";
  return { html: (key, qn) => eqrow(qn, `${D(s)}${EQ}${ansbox(key, H(t, "key"), bw, "0.56in")}`, key, `${D(s)}${EQ}${via}${H(t, "key")}`),
           q: `${s} =`, a: T(t), note: show ? `= ${show[0]}/${show[1]}` : (isX(t) ? "7/9/11 item" : "") }; };

/** Matching block: left items (html) to right items, with fixed row heights so the key can draw lines. */
function matchBlock(key, left, right, perm, rowPx = 58, q0 = 1) {
  // left[i] matches right[perm[i]]
  const n = left.length, W = 130, Hh = n * rowPx;
  const lines = key ? left.map((_, i) => `<line x1="6" y1="${(i + 0.5) * rowPx}" x2="${W - 6}" y2="${(perm[i] + 0.5) * rowPx}" stroke="${KEYC}" stroke-width="2.2"/>`).join("") : "";
  const L = left.map((h, i) => `<div class="ml" style="height:${rowPx}px;grid-row:${i + 1};grid-column:1"><span class="qn">${q0 + i})</span>${h}<span class="dotb"></span></div>`).join("");
  const Rt = right.map((h, j) => `<div class="mr" style="height:${rowPx}px;grid-row:${j + 1};grid-column:3"><span class="dotb"></span><span class="lt2">${"ABCDEFGH"[j]}.</span>${h}</div>`).join("");
  return `<div class="mt" style="grid-template-columns:auto ${W}px auto;justify-content:center">${L}<svg style="grid-row:1/span ${n};grid-column:2" width="${W}" height="${Hh}" xmlns="http://www.w3.org/2000/svg">${lines}</svg>${Rt}</div>`;
}

// misconception decimals for "is it equal?" and multiple choice
function wrongDecs(t) {
  const [w, n, d] = t, v = V(t), out = new Set();
  const ok = s => /^\d+\.\d{1,3}$/.test(s) && !decValue(s).eq(v);
  const add = s => { if (ok(s)) out.add(s); };
  add(`${w}.${n}`); add(`${w}.${d}`); add(`${w}.${n}${d}`);
  if (!terminates(v)) { const r = repDec(v).replace("…", ""); const frac = r.split(".")[1]; add(`${w}.${frac.slice(0, 1)}`); add(`${w}.${frac.slice(0, 2)}`); }
  if ([20, 25, 50].includes(d)) add(decStr(new Q(w * 100 + n, 100)));
  if (d === 8) { add(decStr(v.add(new Q(1, 8)))); add(decStr(new Q(w * 100 + n * 10 + 5, 100)).slice(0, 4)); }
  if (d === 4 || d === 5) add(decStr(v.add(new Q(1, 10))));
  if (terminates(v)) for (const k of [1, -1]) { const u = v.add(new Q(k, 10)); if (u.gt(0)) add(decStr(u)); }
  return [...out];
}

// ================================================================ 5.NS.1.a  fractions -> decimals
function ns1a_L1(ctx, nA = 4, nB = 6) {
  const I = ID("f2d"); const ex = ctx.one(TEN, I);
  const A = [ctx.one(TEN, I), ...ctx.fresh(HUN2, 2, I, t => Math.floor(t[1] / 10)), ctx.one(HUN1, I)].slice(0, nA).map(t => K.f2dGrid(ctx, t));   // one tenth, three hundredths: there are only nine tenths
  let B = [ctx.one(TEN, I)].concat(ctx.fresh(HUN2, 4, I, t => Math.floor(t[1] / 10)), [ctx.one(HUN1, I)]);
  if (nB < 6) B = [B[0], B[2], B[5]].slice(0, nB);
  return { A, B: B.map(t => K.f2d(ctx, t)), ex,
    exh: `${H(ex)}${EQ}<span>${ex[1]} tenths</span>${EQ}${D(decStr(V(ex), 1))}<span class="svgwrap">${hundredGrid(V(ex).mul(100).floor(), 54)}</span>`,
    ext: `${T(ex)} = ${ex[1]} tenths = ${decStr(V(ex), 1)}` };
}
function ns1a_L2(ctx, nA = 3, nB = 6, nC = 2) {
  const I = ID("f2d"), halves = properOf(2), fifths = properOf(5), fourths = properOf(4), d20 = properOf(20), d25 = properOf(25), d50 = properOf(50);
  const ex = ctx.one(fourths, I);
  const A = [ctx.one(halves.concat(fourths), I), ctx.one(fifths, I), ctx.one(d20.concat(d25), I)].slice(0, nA).map(t => K.rename(ctx, t, true));
  let B = [ctx.one(fifths.concat(halves), I), ctx.one(fourths.concat(d20), I), ctx.one(d25, I), ctx.one(d50, I)];
  if (nB < 4) B = [B[0], B[1]].slice(0, nB);
  const C = [ctx.one([4, 5, 7, 8].map(n => P(n, 9)), I), ctx.one(range(1, 3).flatMap(w => [1, 2, 4, 5, 7, 8].map(n => [w, n, 9])), I)].slice(0, nC).map(t => K.repF2d(ctx, t));
  const [en, eb, em] = toBase(ex);
  return { A, B: B.map(t => K.rename(ctx, t)), C, ex,
    exh: `${H(ex)}${EQ}${frac(`${ex[1]} × ${em}`, `${ex[2]} × ${em}`)}${EQ}${frac(en, eb)}${EQ}${D(decStr(V(ex), 2))}`,
    ext: `${T(ex)} = ${en}/${eb} = ${decStr(V(ex), 2)}`,
    pattern: pat(`${H(P(1, 9))}${EQ}${D("0.111…")}`, `${H(P(2, 9))}${EQ}${D("0.222…")}`) };
}
function eighthsLine(key, n1, n2, mode) {
  if (mode === "f2d") {
    const above = { 0: "0", 8: "1", 1: [1, 8], 4: [4, 8], [n1]: [n1, 8], [n2]: [n2, 8] };
    const below = { 1: "0.125", 4: "0.5" }; if (!key) { below[n1] = "?"; below[n2] = "?"; }
    const kb = key ? { [n1]: decStr(new Q(n1, 8)), [n2]: decStr(new Q(n2, 8)) } : {};
    return numberLine({ ticks: 8, above, below, keyBelow: kb, width: 300, height: 64 });
  }
  return numberLine({ ticks: 8, above: { 0: "0", 8: "1", 1: [1, 8] }, below: { 1: "0.125", [n1]: decStr(new Q(n1, 8)), [n2]: decStr(new Q(n2, 8)) },
                      points: { [n1]: "A", [n2]: "B" }, width: 300, height: 64 });
}
/** Level 3 boxes for 5.NS.1.a. Returns {letter: {html(key), q, a, note}}. */
function ns1a_L3(ctx) {
  const I = ID("f2d"), out = {};
  const [n1, n2] = ctx.one([2, 3].flatMap(a => [5, 6, 7].map(b => [a, b])), p => `f2d:nl${p}`);
  const d1 = decStr(new Q(n1, 8)), d2 = decStr(new Q(n2, 8));
  out.a = { q: `Number line in eighths (1/8 = 0.125 and 4/8 = 0.5 labeled): ${n1}/8 = ?, ${n2}/8 = ?`, a: `${d1}, ${d2}`, note: "count by 0.125",
    html: key => cellbox(key, "Write each fraction as a decimal.", `<div class="svgwrap">${eighthsLine(key, n1, n2, "f2d")}</div>`,
      `<div class="row">${H(P(n1, 8))}${EQ}${blank(key, D(d1), "s")}<span style="width:14pt"></span>${H(P(n2, 8))}${EQ}${blank(key, D(d2), "s")}</div>`,
      "") };
  const thirds = [[0, 2, 3], [1, 1, 3], [1, 2, 3]];
  const b = ctx.version === "A" ? (ctx.used.add(I([0, 2, 3])), [0, 2, 3]) : ctx.one(thirds, I);
  const bn = b[0] * 3 + b[1];
  out.b = { q: `Thirds bars (1/3 = 0.333… given): ${T(b)} = ?`, a: decOf(b), note: "SOL thirds; repeating decimal",
    html: key => cellbox(key, "Use the bars. Write the decimal." + pat(`${H(P(1, 3))}${EQ}${D("0.333…")}`),
      `<div class="svgwrap">${barModel(bn, 3, 200, 10, b[0] + 1, SHADE, 4)}</div>`,
      `<div class="row">${H(b)}${EQ}${blank(key, D(decOf(b)))}</div>`,
      b[0] ? `${b[0]} + ${D(repDec(new Q(b[1], 3)))}` : `2 × 0.333…`) };
  const c = ctx.one([2, 4, 5].flatMap(d => range(d + 1, 3 * d - 1).filter(n => gcd(n, d) === 1).map(n => P(n, d))), I);
  const cw = Math.ceil(V(c).num());
  out.c = { q: `${T(c)} = ? (bars)`, a: decStr(V(c)), note: `${T(c)} = ${textVal(V(c))}`,
    html: key => cellbox(key, "Use the bars. Write the decimal.", `<div class="svgwrap">${barModel(c[1], c[2], 200, 12, cw, SHADE, 4)}</div>`,
      `<div class="row">${H(c)}${EQ}${blank(key, D(decStr(V(c))))}</div>`, `${H(c, "key")}${EQ}${valHtml(V(c), "key")}${EQ}${D(decStr(V(c)))}`) };
  const dd = ctx.one([5, 20, 25, 50].flatMap(d => range(1, d - 1).filter(n => gcd(n, d) === 1).flatMap(n => range(2, 9).map(w => [w, n, d]))), I);
  out.d = { q: `${T(dd)} = ?`, a: decStr(V(dd)), note: "whole number, then the fraction part",
    html: key => cellbox(key, "Write the mixed number as a decimal.", `<div class="small">Write the whole number. Then rename the fraction part.</div>`,
      `<div class="row">${H(dd)}${EQ}${blank(key, D(decStr(V(dd))))}</div>`, `${dd[0]} + ${H(P(dd[1], dd[2]), "key")}${EQ}${dd[0]} + ${D(decStr(new Q(dd[1], dd[2])))}${EQ}${D(decStr(V(dd)))}`) };
  const e = ctx.one([1, 3, 5, 7].filter(n => n !== n1 && n !== n2).flatMap(n => range(1, 5).map(w => [w, n, 8])), I);
  out.e = { q: `${T(e)} = ? (hint: 1/8 = 0.125)`, a: decStr(V(e)), note: `${e[1]} × 0.125 = ${decStr(new Q(e[1], 8))}`,
    html: key => cellbox(key, `Write the mixed number as a decimal.<div class="small">Hint: ${H(P(1, 8))}${EQ}${D("0.125")}</div>`, "",
      `<div class="row">${H(e)}${EQ}${blank(key, D(decStr(V(e))))}</div>`, `${e[1]} × 0.125 = ${decStr(new Q(e[1], 8))}, so ${H(e, "key")}${EQ}${D(decStr(V(e)))}`) };
  const f = ctx.one([2, 4, 5, 7, 8].flatMap(n => range(1, 4).map(w => [w, n, 9])), I);
  out.f = { q: `1/9 = 0.111… given; ${T(f)} = ?`, a: decOf(f), note: "7/9/11 item",
    html: key => cellbox(key, "Use the pattern. Write the decimal." + pat(`${H(P(1, 9))}${EQ}${D("0.111…")}`), "",
      `<div class="row">${H(f)}${EQ}${blank(key, D(decOf(f)), "l")}</div>`, `${f[0]} + ${D(repDec(new Q(f[1], 9)))}`) };
  const g = ctx.one(range(3, 10).map(n => P(n, 11)), I);
  const pairs = range(1, g[1]).map(k => String(9 * k).padStart(2, "0")).join(", ");
  out.g = { q: `1/11 = 0.0909…, 2/11 = 0.1818… given; ${T(g)} = ?`, a: decOf(g), note: "7/9/11 item; the pair grows by 09",
    html: key => cellbox(key, "Find the pattern. Write the decimal." + pat(`${H(P(1, 11))}${EQ}${D("0.0909…")}`, `${H(P(2, 11))}${EQ}${D("0.1818…")}`), "",
      `<div class="row">${H(g)}${EQ}${blank(key, D(decOf(g)), "l")}</div>`, `Pairs: ${pairs}`) };
  const h = ctx.one(range(1, 9).map(w => [w, 1, 7]), I);
  out.h = { q: `1/7 = 0.142857… given; ${T(h)} = ?`, a: decOf(h), note: "7/9/11 item",
    html: key => cellbox(key, "Write the mixed number as a decimal." + pat(`${H(P(1, 7))}${EQ}${D("0.142857…")}`), "",
      `<div class="row">${H(h)}${EQ}${blank(key, D(decOf(h)), "l")}</div>`, `${h[0]} + ${D("0.142857…")}${EQ}${D(decOf(h))}`) };
  [c, dd, e, f, g, h].forEach(t => fdCheck(ctx, t));
  for (const [k, t] of [["b", b], ["c", c], ["d", dd], ["e", e], ["f", f], ["g", g], ["h", h]]) decCheck(ctx, out[k].a, V(t));
  return out;
}
const recAll = (ctx, lv, items, q0 = 1) => items.forEach((it, i) => ctx.rec(lv, q0 + i, it.q, it.a, it.note));
const recBoxes = (ctx, lv, boxes, letters = "abcdefgh") => [...letters].forEach(l => ctx.rec(lv, l, boxes[l].q, boxes[l].a, boxes[l].note));
const boxPage = (boxes, letters = "abcdefgh") => k => cells([...letters].map(l => [l, boxes[l].html(k)]), Array(Math.ceil(letters.length / 2)).fill("minmax(0,1fr)"));

function buildNS1a(ctx) {
  const t = "Fractions as Decimals";
  const L1 = ns1a_L1(ctx);
  recAll(ctx, 1, L1.A.concat(L1.B));
  const s1 = sheet(ctx, 1, t, "Tenths and hundredths", "Write each fraction as a decimal. In Part A, use the grid to help.",
    k => part("Part A · Use the grid") + gcols(4, L1.A.map((it, i) => it.html(k, i + 1)), "0.1in") + part("Part B · No grid", "margin-top:12pt") +
         airy(g2(L1.B.map((it, i) => it.html(k, i + 5)))), L1.exh);
  const L2 = ns1a_L2(ctx);
  recAll(ctx, 2, L2.A.concat(L2.B, L2.C));
  const s2 = sheet(ctx, 2, t, "Rename as tenths or hundredths", "Rename each fraction as tenths or hundredths. Then write it as a decimal.",
    k => part("Part A · Use the grid") + gcols(3, L2.A.map((it, i) => it.html(k, i + 1)), "0.1in") + part("Part B · No grid", "margin-top:8pt") +
         tight(g2(L2.B.map((it, i) => it.html(k, i + 4)))) + part("Part C · Repeating decimals", "margin-top:8pt") +
         `<div class="cline">${pdir("These decimals never end. One digit repeats. Use the pattern.")}${L2.pattern}</div>` + g2(L2.C.map((it, i) => it.html(k, i + 8))), L2.exh);
  const L3 = ns1a_L3(ctx); recBoxes(ctx, 3, L3);
  const e3 = ctx.one([5, 20, 25].flatMap(d => properOf(d).flatMap(x => range(1, 4).map(w => [w, x[1], d]))), ID("f2d"));
  const [e3n, e3b] = toBase(P(e3[1], e3[2]));
  const ex3 = [`${H(e3)}${EQ}${e3[0]} + ${frac(e3n, e3b)}${EQ}${D(decStr(V(e3)))}<span class="small">Whole number, then the fraction part.</span>`, `${T(e3)} = ${e3[0]} + ${e3n}/${e3b} = ${decStr(V(e3))}`];
  const s3 = sheet(ctx, 3, t, "Eighths, thirds, and mixed numbers", "Read each box. Write each answer as a decimal.", boxPage(L3), ex3, "padding-bottom:0.2in");
  need(L2.C.length === 2 && [..."fgh"].every(l => L3[l].note.includes("7/9/11")), "5.NS.1.a: 7/9/11 items missing");
  Object.assign(ctx.examples, { 1: L1.ext, 2: L2.ext });
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "5.NS.1.a", strand: "NS", title: "Fractions as Decimals", levels: ["Tenths and hundredths", "Rename as tenths or hundredths", "Eighths, thirds, and mixed numbers"], build: buildNS1a });

// ================================================================ 5.NS.1.b  decimals -> fractions
function ns1b_L1(ctx, nA = 4, nB = 6) {
  const I = ID("d2f"); const ex = ctx.one(TEN, I);
  const A = [ctx.one(TEN, I), ...ctx.fresh(HUN2, 2, I, t => Math.floor(t[1] / 10)), ctx.one(HUN1, I)].slice(0, nA).map(t => K.d2fGrid(ctx, t));   // one tenth, three hundredths: there are only nine tenths
  let B = [ctx.one(TEN, I)].concat(ctx.fresh(HUN2, 4, I, t => Math.floor(t[1] / 10)), [ctx.one(HUN1, I)]);
  if (nB < 6) B = [B[0], B[2], B[5]].slice(0, nB);
  return { A, B: B.map(t => K.d2f(ctx, t)), ex,
    exh: `${D(decStr(V(ex), 1))}${EQ}<span>${ex[1]} tenths</span>${EQ}${frac(ex[1], 10)}<span class="svgwrap">${hundredGrid(V(ex).mul(100).floor(), 54)}</span>`,
    ext: `${decStr(V(ex), 1)} = ${ex[1]} tenths = ${T(ex)}` };
}
function ns1b_L2(ctx, nA = 3, nB = 6, nC = 2) {
  const I = ID("d2f"), halves = properOf(2), fifths = properOf(5), fourths = properOf(4), d20 = properOf(20), d25 = properOf(25), d50 = properOf(50);
  const ex = ctx.one(fourths, I);
  const A = [ctx.one(halves.concat(fourths), I), ctx.one(fifths, I), ctx.one(d20.concat(d25), I)].slice(0, nA).map(t => K.simplify(ctx, t, true));
  let B = [ctx.one(fifths.concat(halves), I), ctx.one(fourths.concat(d20), I), ctx.one(d25, I), ctx.one(d50, I)];
  if (nB < 4) B = [B[0], B[1]].slice(0, nB);
  const th = ctx.one([P(1, 3), P(2, 3)], I);
  const ni = ctx.one([0, 1, 2].flatMap(w => [4, 5, 7, 8].map(n => [w, n, 9])), I);
  const C = [K.repD2f(ctx, th, [th[1] * 3, 9]), K.repD2f(ctx, ni)].slice(0, nC);
  const [en, eb] = toBase(ex); const g = gcd(en, eb);
  return { A, B: B.map(t => K.simplify(ctx, t)), C, ex,
    exh: `${D(decStr(V(ex), 2))}${EQ}${frac(en, eb)}${EQ}${frac(`${en} ÷ ${g}`, `${eb} ÷ ${g}`)}${EQ}${frac(ex[1], ex[2])}`,
    ext: `${decStr(V(ex), 2)} = ${en}/${eb} = ${T(ex)}`, pattern: pat(`${D("0.111…")}${EQ}${H(P(1, 9))}`) };
}
function ns1b_L3(ctx) {
  const I = ID("d2f"), out = {}, box = (key, w = "1.05in") => v => ansbox(key, H(v, "key"), w, "0.62in");
  const [n1, n2] = ctx.one([2, 3].flatMap(a => [5, 6, 7].map(b => [a, b])), p => `d2f:nl${p}`);
  const f1 = simplest(new Q(n1, 8)), f2 = simplest(new Q(n2, 8));
  out.a = { q: `Number line in eighths, points A = ${decStr(new Q(n1, 8))} and B = ${decStr(new Q(n2, 8))}: write each as a fraction in simplest form`, a: `A = ${T(f1)}, B = ${T(f2)}`, note: "1/8 = 0.125 labeled",
    html: key => cellbox(key, "Write each point as a fraction.", `<div class="svgwrap">${eighthsLine(key, n1, n2, "d2f")}</div>`,
      `<div class="row"><b>A</b>${EQ}${ansbox(key, H(f1, "key"), "0.8in", "0.62in")}<span style="width:16pt"></span><b>B</b>${EQ}${ansbox(key, H(f2, "key"), "0.8in", "0.62in")}</div>`,
      "") };
  const b = ctx.one([[0, 2, 3], [1, 1, 3], [1, 2, 3], [2, 1, 3], [2, 2, 3], [3, 1, 3], [3, 2, 3]], I);
  out.b = { q: `${decOf(b)} = ? (0.333… = 1/3 given)`, a: T(b), note: "SOL thirds",
    html: key => cellbox(key, "Use the pattern. Write the fraction." + pat(`${D("0.333…")}${EQ}${H(P(1, 3))}`), "",
      `<div class="row">${D(decOf(b))}${EQ}${box(key)(b)}</div>`, b[1] === 2 ? `${D("0.666…")} is 2 × ${D("0.333…")}, so ${H(b, "key")}` : `${b[0]} + ${D("0.333…")}${EQ}${H(b, "key")}`) };
  const c = ctx.one([2, 4].flatMap(d => properOf(d).flatMap(t => range(1, 9).map(w => [w, t[1], d]))), I);
  const cn = toBase(P(c[1], c[2]));
  out.c = { q: `${decStr(V(c))} = ? mixed number, simplest form`, a: T(c), note: `${c[0]} ${cn[0]}/${cn[1]}`,
    html: key => cellbox(key, "Write the decimal as a mixed number in simplest form.", "", `<div class="row">${D(decStr(V(c)))}${EQ}${box(key, "1.15in")(c)}</div>`,
      `${D(decStr(V(c)))}${EQ}${H([c[0], cn[0], cn[1]], "key")}${EQ}${H(c, "key")}`) };
  const dd = ctx.one([5, 20, 25, 50].flatMap(d => properOf(d).flatMap(t => range(2, 9).map(w => [w, t[1], d]))), I);
  const dn = toBase(P(dd[1], dd[2]));
  out.d = { q: `${decStr(V(dd))} = ? mixed number, simplest form`, a: T(dd), note: `${dd[0]} ${dn[0]}/${dn[1]}`,
    html: key => cellbox(key, "Write the decimal as a mixed number in simplest form.", "", `<div class="row">${D(decStr(V(dd)))}${EQ}${box(key, "1.15in")(dd)}</div>`,
      `${D(decStr(V(dd)))}${EQ}${H([dd[0], dn[0], dn[1]], "key")}${EQ}${H(dd, "key")}`) };
  const e = ctx.one([2, 4, 5].flatMap(d => range(d + 1, 3 * d - 1).filter(n => n % d && gcd(n, d) === 1).map(n => P(n, d))), I);
  out.e = { q: `${decStr(V(e))} = ? improper fraction`, a: T(e), note: `= ${textVal(V(e))}`,
    html: key => cellbox(key, "Write as an improper fraction.", `<div class="small">The numerator is bigger than the denominator.</div>`,
      `<div class="row">${D(decStr(V(e)))}${EQ}${box(key, "0.9in")(e)}</div>`, `${D(decStr(V(e)))}${EQ}${valHtml(V(e), "key")}${EQ}${H(e, "key")}`) };
  const f = ctx.one([1, 2, 4, 5, 7, 8].flatMap(n => range(1, 4).map(w => [w, n, 9])), I);
  out.f = { q: `${decOf(f)} = ? (0.111… = 1/9 given)`, a: T(f), note: "7/9/11 item",
    html: key => cellbox(key, "Use the pattern. Write the mixed number." + pat(`${D("0.111…")}${EQ}${H(P(1, 9))}`), "",
      `<div class="row">${D(decOf(f))}${EQ}${box(key, "1.15in")(f)}</div>`, `${D(repDec(new Q(f[1], 9)))}${EQ}${H(P(f[1], 9), "key")}, so ${D(decOf(f))}${EQ}${H(f, "key")}`) };
  const g = ctx.one(range(3, 10).map(n => P(n, 11)), I);
  out.g = { q: `${decOf(g)} = ? (0.0909… = 1/11 and 0.1818… = 2/11 given)`, a: T(g), note: "7/9/11 item",
    html: key => cellbox(key, "Find the pattern. Write the fraction." + pat(`${D("0.0909…")}${EQ}${H(P(1, 11))}`, `${D("0.1818…")}${EQ}${H(P(2, 11))}`), "",
      `<div class="row">${D(decOf(g))}${EQ}${box(key, "0.9in")(g)}</div>`, `${String(9 * g[1]).padStart(2, "0")} = ${g[1]} × 9, so ${D(decOf(g))}${EQ}${H(g, "key")}`) };
  const h = ctx.one(range(1, 9).map(w => [w, 1, 7]), I);
  out.h = { q: `${decOf(h)} = ? (0.142857… = 1/7 given)`, a: T(h), note: "7/9/11 item",
    html: key => cellbox(key, "Write the mixed number." + pat(`${D("0.142857…")}${EQ}${H(P(1, 7))}`), "",
      `<div class="row">${D(decOf(h))}${EQ}${box(key, "1.15in")(h)}</div>`, `${h[0]} + ${H(P(1, 7), "key")}${EQ}${H(h, "key")}`) };
  [b, c, dd, e, f, g, h].forEach(t => fdCheck(ctx, t));
  return out;
}
function buildNS1b(ctx) {
  const t = "Decimals as Fractions";
  const L1 = ns1b_L1(ctx); recAll(ctx, 1, L1.A.concat(L1.B));
  const s1 = sheet(ctx, 1, t, "Tenths and hundredths", "Write each decimal as a fraction. In Part A, use the grid to help.",
    k => part("Part A · Use the grid") + gcols(4, L1.A.map((it, i) => it.html(k, i + 1)), "0.1in") + part("Part B · No grid", "margin-top:12pt") +
         g2(L1.B.map((it, i) => it.html(k, i + 5))), L1.exh);
  const L2 = ns1b_L2(ctx); recAll(ctx, 2, L2.A.concat(L2.B, L2.C));
  const s2 = sheet(ctx, 2, t, "Simplest form", "Write each decimal as a fraction. Then write it in simplest form.",
    k => part("Part A · Use the grid") + gcols(3, L2.A.map((it, i) => it.html(k, i + 1)), "0.1in") + part("Part B · No grid", "margin-top:8pt") +
         tight(g2(L2.B.map((it, i) => it.html(k, i + 4)))) + part("Part C · Repeating decimals", "margin-top:8pt") +
         `<div class="cline">${pdir("These decimals never end. Use the pattern.")}${L2.pattern}</div>` + g2(L2.C.map((it, i) => it.html(k, i + 8))), L2.exh);
  const L3 = ns1b_L3(ctx); recBoxes(ctx, 3, L3);
  const e3 = ctx.one([2, 4, 5].flatMap(d => properOf(d).flatMap(x => range(1, 4).map(w => [w, x[1], d]))), ID("d2f"));
  const [e3n, e3b] = toBase(P(e3[1], e3[2]));
  const ex3 = [`${D(decStr(V(e3)))}${EQ}${H([e3[0], e3n, e3b])}${EQ}${H(e3)}<span class="small">Whole number, then simplify the fraction.</span>`, `${decStr(V(e3))} = ${e3[0]} ${e3n}/${e3b} = ${T(e3)}`];
  const s3 = sheet(ctx, 3, t, "Eighths, thirds, and mixed numbers", "Read each box. Write each fraction in simplest form.", boxPage(L3), ex3, "padding-bottom:0.2in");
  Object.assign(ctx.examples, { 1: L1.ext, 2: L2.ext });
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "5.NS.1.b", strand: "NS", title: "Decimals as Fractions", levels: ["Tenths and hundredths", "Simplest form", "Eighths, thirds, and mixed numbers"], build: buildNS1b });

// ================================================================ 5.NS.1.c  equivalent fractions and decimals
function ns1c_match(ctx, withModels, n, pools) {
  const I = ID("eq");
  const picks = [];
  for (const pool of pools.slice(0, n)) picks.push(ctx.one(pool.filter(t => !picks.some(p => V(p).eq(V(t)))), I));
  picks.forEach(t => fdCheck(ctx, t));
  const decs = picks.map(t => decOf(t));
  need(new Set(decs).size === decs.length, "matching decimals must differ");
  let order; do { order = ctx.rng.shuffle(range(0, n - 1)); } while (order.some((v, i) => v === i));   // right column order: no item stays in its own row
  const perm = picks.map((_, i) => order.indexOf(i));
  const left = picks.map(t => (withModels ? `<span class="svgwrap">${barModel(t[1], t[2], 120, 18)}</span>` : "") + H(t));
  const right = order.map(i => D(decs[i]));
  return { picks, decs, perm, html: (key, q0) => matchBlock(key, left, right, perm, withModels ? 60 : 56, q0),
           items: picks.map((t, i) => ({ q: `${T(t)} matches ?`, a: `${"ABCDEFGH"[perm[i]]}. ${decs[i]}`, note: isX(t) ? "7/9/11 item" : "" })) };
}
function ns1c_yesno(ctx, t, truth) {
  const I = ID("yn"); fdCheck(ctx, t);
  const shown = truth ? decOf(t) : ctx.rng.pick(wrongDecs(t));
  need(decValue(shown).eq(V(t)) === truth, "yes/no truth check");
  return { q: `${T(t)} and ${shown}: equal?`, a: truth ? "Yes" : "No", note: truth ? "" : `${T(t)} = ${decOf(t)}`,
    html: (key, qn) => `<div class="er"><div class="row yn">${qs(qn)}<span class="pair">${H(t)}<span class="small">and</span>${D(shown)}</span>${words(key, ["Yes", "No"], truth ? 0 : 1)}</div>${kstep(key && !truth, `${H(t, "key")}${EQ}${D(decOf(t))}`)}</div>` };
}
function ns1c_L2(ctx, n = 10) {
  const I = ID("yn"), rng = ctx.rng;
  const easy = [properOf(2), properOf(5), properOf(10), properOf(4)].flat();
  const mid = [properOf(20), properOf(25), properOf(50), properOf(8)].flat();
  const hard = [properOf(3), properOf(9), properOf(11), properOf(7)].flat();
  const tf = rng.shuffle([true, true, false, false]).concat(rng.shuffle([true, false, rng.next() < 0.5]), rng.shuffle([true, false, false]));
  const pools = [easy, easy, easy, easy, mid, mid, mid, properOf(3), properOf(9).concat(properOf(11)), properOf(7).concat(properOf(9), properOf(11))];
  const items = []; const usedVals = [];
  for (let i = 0; i < 10; i++) {
    const pool = pools[i].filter(t => !usedVals.some(v => v.eq(V(t))) && (tf[i] || wrongDecs(t).length));
    const t = ctx.one(pool, I, null); usedVals.push(V(t)); items.push(ns1c_yesno(ctx, t, tf[i]));
  }
  need(items.filter(it => it.a === "Yes").length >= 4 && items.filter(it => it.a === "No").length >= 4, "balance Yes and No");
  return n === 10 ? items : [items[0], items[4], items[8]].slice(0, n);
}
function ns1c_mc(ctx, t) {
  fdCheck(ctx, t); const right = decOf(t); const wrong = ctx.rng.shuffle(wrongDecs(t)).slice(0, 3);
  need(wrong.length === 3, `not enough distractors for ${T(t)}`);
  const opts = ctx.rng.shuffle([right].concat(wrong)); const ci = opts.indexOf(right);
  return { q: `Which decimal equals ${T(t)}? ${opts.map((o, i) => "abcd"[i] + ") " + o).join("  ")}`, a: `${"abcd"[ci]}) ${right}`, note: isX(t) ? "7/9/11 item" : "",
    // inside a lettered box (qn = null) the choices carry no letters, so "c." only ever names a box
    qBox: `Which decimal equals ${T(t)}? ${opts.join(" | ")}`, aBox: right,
    html: (key, qn) => `<div class="mcl">${qs(qn)}<span style="display:inline-flex;align-items:center;gap:4pt;min-width:0.95in">${H(t)}${EQ}<b>?</b></span>${choices(key, opts.map(o => D(o)), ci, qn == null ? "" : "abcd")}</div>` };
}
function ns1c_all(ctx, kind) {
  const rng = ctx.rng, I = ID("all");
  let target, opts;
  if (kind === "dec") {          // a tenths decimal: simplest fraction, tenths, hundredths, and one trap
    const t = ctx.one(properOf(2).concat(properOf(5)), I); const [n10] = toBase(t);
    target = ND(decStr(V(t), 1));
    const traps = [NF(P(n10, 100)), NF(P(t[1], 10)), ND(`0.0${n10}`)].filter(x => !x.v.eq(V(t)) && x.txt !== T(t));
    opts = [NF(t), NF(P(n10, 10)), NF(P(n10 * 10, 100)), rng.pick(traps)];
  } else if (kind === "frac") {  // a fraction with a factor-of-100 denominator
    const t = ctx.one(properOf(4).concat(properOf(20), properOf(25)), I); const [nh] = toBase(t);
    target = NF(t);
    opts = [ND(decStr(V(t), 2)), ND(decStr(V(t), 3)), NF(P(nh, 100)), ND(rng.pick(wrongDecs(t)))];
  } else {                        // repeating: thirds
    const t = ctx.one(properOf(3), I);
    target = ND(decOf(t));
    opts = [NF(t), NF(P(t[1] * 3, 9)), ND(decOf(t).slice(0, 3)), NF(P(t[1], 10))];
  }
  const o2 = rng.shuffle(opts); const cs = o2.map((o, i) => (o.v.eq(target.v) ? i : -1)).filter(i => i >= 0);
  need(cs.length >= 2 && cs.length <= 3 && new Set(o2.map(o => o.txt)).size === 4, `circle-all options for ${target.txt}`);
  return { q: `Circle all equal to ${target.txt}: ${o2.map((o, i) => "abcd"[i] + ") " + o.txt).join("  ")}`, a: cs.map(i => `${"abcd"[i]}) ${o2[i].txt}`).join(", "), note: "",
    html: (key, qn) => `<div class="mcall">${qs(qn)}<span style="min-width:2.3in;display:inline-flex;align-items:center;gap:5pt">Circle <b>all</b> equal to ${target.h()}</span>${choices(key, o2.map(o => o.h()), cs)}</div>` };
}
function T2t(s) { s = s.trim(); if (s.includes(" ")) { const [w, f] = s.split(" "); const [n, d] = f.split("/"); return [+w, +n, +d]; } if (s.includes("/")) { const [n, d] = s.split("/"); return [0, +n, +d]; } return [+s, 0, 1]; }
function ns1c_two(ctx) {
  const t = ctx.one(properOf(2).concat(properOf(5), properOf(4)), ID("two"));
  const s = decStr(V(t)); const [nb, b] = toBase(t);
  const eqs = [...new Set([T(t), `${nb}/${b}`, `${nb * 100 / b}/100`, `${t[1] * 2}/${t[2] * 2}`])];
  eqs.forEach(x => need(V(T2t(x)).eq(V(t)), "equivalent fraction check"));
  return { q: `Write two different fractions equal to ${s}.`, a: `Answers vary: ${eqs.slice(0, 3).join(", ")}`, note: "",
    html: (key, qn) => `<div class="er"><div class="row">${qs(qn)}Write two different fractions that equal ${D(s)}.</div>` +
      `<div class="row" style="margin-left:30pt;gap:24pt">${fblank(false)}${fblank(false)}${key ? `<span class="ks" style="margin:0">Answers vary. Examples: ${eqs.slice(0, 3).map(x => H(T2t(x), "key")).join(", ")}</span>` : ""}</div></div>` };
}
function buildNS1c(ctx) {
  const t = "Equal Fractions and Decimals";
  const A = ns1c_match(ctx, true, 4, [properOf(2), properOf(5), properOf(10), properOf(4)].map(p => p));
  const B = ns1c_match(ctx, false, 4, [properOf(4).concat(properOf(5)), properOf(20), properOf(25).concat(properOf(50)), properOf(9)]);
  A.items.concat(B.items).forEach((it, i) => ctx.rec(1, i + 1, it.q, it.a, it.note));
  const s1 = sheet(ctx, 1, t, "Match them up", "Draw a line from each fraction to the decimal that has the same value.",
    k => part("Part A · Use the bars") + A.html(k, 1) + part("Part B · No bars", "margin-top:10pt") + B.html(k, 5),
    `${H(P(1, 2))}<span class="dotb"></span><svg width="70" height="10"><line x1="2" y1="5" x2="68" y2="5" stroke="#111" stroke-width="1.6"/></svg><span class="dotb"></span><span class="lt2">C.</span>${D("0.5")}`);
  const L2 = ns1c_L2(ctx); recAll(ctx, 2, L2);
  const s2 = sheet(ctx, 2, t, "Equal or not equal?", "Is the fraction equal to the decimal? Circle Yes or No.",
    k => airy(g2(L2.map((it, i) => it.html(k, i + 1)), "0.3in")),
    `${H(P(1, 4))}<span class="small">and</span>${D("0.25")}${words(true, ["Yes", "No"], 0)}<span style="width:24pt"></span>${H(P(1, 4))}<span class="small">and</span>${D("0.4")}${words(true, ["Yes", "No"], 1)}`);
  const mcT = [ctx.one(properOf(8), ID("mc")), ctx.one(properOf(3), ID("mc")), ctx.one(properOf(9).concat(properOf(11), properOf(7)), ID("mc"))];
  const MC = mcT.map(t2 => ns1c_mc(ctx, t2));
  const ALL = [ns1c_all(ctx, "dec"), ns1c_all(ctx, "frac"), ns1c_all(ctx, "rep")];
  const TWO = ns1c_two(ctx);
  recAll(ctx, 3, MC.concat(ALL, [TWO]));
  const et = ctx.one(properOf(2).concat(properOf(4), properOf(5)), ID("mc"));
  const ew = ctx.rng.shuffle(wrongDecs(et)).slice(0, 3), eo = ctx.rng.shuffle([decOf(et)].concat(ew)), ei = eo.indexOf(decOf(et));
  need(ew.length === 3, "example choices");
  const ex3 = [`${H(et)}${EQ}<b>?</b>${choices(true, eo.map(o => D(o)), ei)}<span class="small">${frac(et[1], et[2])} = ${decOf(et)}</span>`, `${T(et)} = ? ${eo.map((o, i) => "abcd"[i] + ") " + o).join("  ")} → ${"abcd"[ei]}) ${decOf(et)}`];
  const s3 = sheet(ctx, 3, t, "Choose and explain", "Read each part. Circle your answers.",
    k => part("Part A · Circle the decimal that is equal") + MC.map((it, i) => it.html(k, i + 1)).join("") +
         part("Part B · Circle all that are equal", "margin-top:6pt") + ALL.map((it, i) => it.html(k, i + 4)).join("") +
         part("Part C · Write your own", "margin-top:6pt") + TWO.html(k, 7), ex3);
  need(MC.filter(m => m.note).length === 1, "Level 3: one 7/9/11 multiple-choice item");
  Object.assign(ctx.examples, { 1: "1/2 ●——● C. 0.5", 2: "1/4 and 0.25 → Yes; 1/4 and 0.4 → No" });
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "5.NS.1.c", strand: "NS", title: "Equal Fractions and Decimals", levels: ["Match them up", "Equal or not equal?", "Choose and explain"], build: buildNS1c });

// ================================================================ 5.NS.1.d  compare and order
const SYM = c => (c < 0 ? "&lt;" : c > 0 ? "&gt;" : "=");
const SYMT = c => (c < 0 ? "<" : c > 0 ? ">" : "=");
const dLim = (ctx, t) => need(t[2] <= 12 && t[2] >= 2, `${ctx.code}: denominator ${t[2]} is over 12`);
const decLim = (ctx, s) => need(!s.includes(".") || s.split(".")[1].length <= 3, `${ctx.code}: ${s} goes past thousandths`);
const dex = x => (x.kind === "d" ? x.s : repDec(x.v));      // a number shown as a decimal (for key steps)
function cmpItem(ctx, a, b, why) {
  [a, b].forEach(x => x.kind === "f" ? dLim(ctx, x.t) : decLim(ctx, x.s));
  const c = a.v.cmp(b.v);
  return { q: `${a.txt} ○ ${b.txt}`, a: SYMT(c), note: why ? htmlText(why) : "", c,
    html: (key, qn) => `<div class="er"><div class="row cmpi">${qs(qn)}${a.h()}${cmpbox(key, SYM(c))}${b.h()}</div>${why ? kstep(key, why) : ""}</div>` };
}
function barCmp(ctx, a, b) {   // two fractions with bars of equal length, stacked
  dLim(ctx, a); dLim(ctx, b); const c = V(a).cmp(V(b));
  const bar = t => `<div style="display:flex;align-items:center;gap:8pt;padding:2pt 0"><span style="width:0.4in;display:inline-flex;justify-content:flex-end">${H(t, "sm")}</span><span class="svgwrap">${barModel(t[1], t[2], 230, 14)}</span></div>`;
  return { q: `${T(a)} ○ ${T(b)} (bars)`, a: SYMT(c), note: "", c,
    html: (key, qn) => `<div class="er" style="display:flex;align-items:center;gap:14pt;padding:4pt 0">${qs(qn)}<div>${bar(a)}${bar(b)}</div><div class="row cmpi" style="padding:0;margin-left:0.3in">${H(a)}${cmpbox(key, SYM(c))}${H(b)}</div></div>` };
}
function rndDec(rng, places, lo = 0, hi = 1) { for (;;) { const m = 10 ** places, n = rng.int(Math.ceil(lo * m), Math.floor(hi * m)); const v = new Q(n, m); if (v.gt(0) && (n % 10 || places === 1)) return decStr(v); } }
function ns1d_decPairs(ctx, n = 6) {
  const rng = ctx.rng, I = p => `cmpd:${p[0]}|${p[1]}`, out = [];
  const tries = [
    () => { const a = rng.int(1, 9), b = rng.int(1, 9); return a === b ? null : [`0.${a}`, `0.${b}`]; },
    () => { const a = rng.int(1, 8), b = rng.int(1, 9); return a === b ? null : [`0.${a}${b}`, `0.${b}${a}`]; },
    () => { const a = rng.int(1, 9); return [`0.${a}`, `0.${a}0`]; },
    () => { const a = rng.int(2, 9), b = rng.int(10 * (a - 1) + 1, 10 * a - 1); return b % 10 ? [`0.${a}`, decStr(new Q(b, 100))] : null; },
    () => { const a = rng.int(10, 98), b = rng.int(1, 9); if (!(a % 10)) return null; const s = decStr(new Q(a * 10 + b, 1000)); const t2 = decStr(new Q(a + 1, 100)); return a + 1 < 100 && (a + 1) % 10 ? [s, t2] : null; },
    () => { const w = rng.int(1, 3), x = rng.int(1, 9), y = rng.int(1, 9); return [`${w}.0${x}`, `${w - 1}.${x}${y}`]; },
  ];
  for (const f of tries.slice(0, n)) {
    let p = null; for (let k = 0; k < 200 && !p; k++) { const c = f(); if (c && !ctx.used.has(I(c)) && !ctx.last.has(I(c))) p = c; }
    if (!p) for (let k = 0; k < 200 && !p; k++) p = f();
    if (rng.next() < 0.5) p = [p[1], p[0]];
    ctx.used.add(I(p)); out.push(cmpItem(ctx, ND(p[0]), ND(p[1])));
  }
  return out;
}
function ns1d_L1(ctx, nA = 4, nB = 6) {
  const rng = ctx.rng, I = p => `cmpf:${T(p[0])}|${T(p[1])}`;
  const sameDen = d => range(1, d - 1).flatMap(a => range(1, d - 1).filter(b => b !== a).map(b => [P(a, d), P(b, d)]));
  const A = [
    ctx.one([3, 4, 5, 6, 8, 10, 12].flatMap(sameDen), I),
    ctx.one([7, 9, 11].flatMap(sameDen), I),
    ctx.one(range(2, 12).flatMap(a => range(2, 12).filter(b => b !== a).map(b => [P(1, a), P(1, b)])), I),
    ctx.one([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [1, 5], [2, 5], [1, 6], [5, 6]].flatMap(([n, d]) => range(2, 6).filter(k => k * d <= 12).map(k => (rng.next() < 0.5 ? [P(n, d), P(n * k, d * k)] : [P(n * k, d * k), P(n, d)]))), I),
  ].slice(0, nA).map(([a, b]) => barCmp(ctx, a, b));
  return { A, B: ns1d_decPairs(ctx, nB) };
}
function ns1d_L2(ctx, nA = 6, nB = 4) {
  const rng = ctx.rng, I = p => `cmpx:${p}`, half = new Q(1, 2);
  const pickFD = (fracs, mk) => { for (let k = 0; k < 400; k++) { const t = rng.pick(fracs); const s = mk(t); if (!s) continue; const id = I(`${T(t)}|${s}`); if (ctx.used.has(id) || (ctx.last.has(id) && k < 300)) continue; ctx.used.add(id); return [NF(t), ND(s)]; } throw new Error("5.NS.1.d: no fraction-decimal pair"); };
  const near = (t, step) => { const v = V(t); const d = rng.pick([-1, 1]) * step; const s = decStr(v.add(new Q(d * 1000, 1000))); return s; };
  const fracs = d => properOf(d);
  const benchWhy = (f, x) => { const fs = f.v.cmp(half), xs = x.v.cmp(half); return fs !== xs && fs && xs ? `${f.h("key")} ${SYM(fs)} ${frac(1, 2, "key")}, and ${x.h("key")} ${SYM(xs)} ${frac(1, 2, "key")}` : null; };
  const convWhy = (f, x) => `${f.h("key")}${EQ}${D(dex(f), "key")}`;
  const pairsA = [
    pickFD(fracs(5).concat(fracs(2), fracs(10)), t => { const v = V(t).add(new Q(rng.pick([-5, 5]), 100)); return v.gt(0) && v.lt(1) ? decStr(v) : null; }),
    pickFD(fracs(4), t => { const v = V(t).add(new Q(rng.pick([-1, 1]) * rng.int(1, 2), 20)); return v.gt(0) && v.lt(1) ? decStr(v) : null; }),
    pickFD(fracs(8).concat(fracs(5)), t => decStr(V(t))),
    pickFD(fracs(8).concat(fracs(5)), t => { const v = V(t).add(new Q(rng.pick([-1, 1]) * rng.int(1, 4), 40)); return v.gt(0) && v.lt(1) && !v.eq(V(t)) ? decStr(v) : null; }),
    pickFD(fracs(3), t => { const c = rng.pick([`0.${t[1] * 3}`, `0.${t[1] * 3 + 1}`, `0.${t[1] * 3}${t[1] * 3}`]); return c; }),
    pickFD(fracs(7).concat(fracs(9), fracs(11)), t => { const v = V(t); for (let k = 0; k < 50; k++) { const s = rndDec(rng, 1, 0.1, 0.9); const x = decValue(s); if (x.cmp(half) !== v.cmp(half) && x.cmp(half) && v.cmp(half)) return s; } return null; }),
  ];
  const A = pairsA.slice(0, nA).map(([f, x], i) => { const flip = rng.next() < 0.4; const why = (i === 5 ? benchWhy(f, x) : convWhy(f, x)); return flip ? cmpItem(ctx, x, f, why) : cmpItem(ctx, f, x, why); });
  // two fractions
  const Ib = p => `cmpff:${T(p[0])}|${T(p[1])}`;
  const all12 = range(2, 12).flatMap(d => properOf(d));
  const bench = all12.flatMap(a => all12.map(b => [a, b])).filter(([a, b]) => V(a).lt(half) && V(b).gt(half) && (isX(a) || isX(b)) && a[2] !== b[2]);
  const sameD = range(3, 12).flatMap(d => [2, 3, 4, 6].filter(k => d % k === 0 && d / k >= 2).flatMap(k => properOf(d / k).flatMap(a => properOf(d).filter(b => !V(b).eq(V(a))).map(b => [a, b]))));
  const equiv = [[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [3, 5], [5, 6], [1, 6]].flatMap(([n, d]) => range(2, 6).filter(k => k * d <= 12).map(k => [P(n, d), P(n * k, d * k)]));
  const mixed = range(2, 6).flatMap(d => range(d + 1, 2 * d - 1).filter(n => gcd(n, d) === 1).flatMap(n => range(2, 12).flatMap(e => properOf(e).filter(f => !V(f).add(1).eq(new Q(n, d)) && e !== d).map(f => [P(n, d), [1, f[1], f[2]]]))));
  const ffWhy = ([a, b], kind) => {
    const c = V(a).cmp(V(b)), L = lcm(a[2], b[2]);
    if (kind === "bench") return `${H(a, "key")} ${SYM(V(a).cmp(half))} ${frac(1, 2, "key")} ${SYM(half.cmp(V(b)))} ${H(b, "key")}`;
    if (kind === "mixed") { const m = simplest(V(a)); return `${H(a, "key")}${EQ}${H(m, "key")}, and ${H(P(m[1], m[2]), "key")} ${SYM(new Q(m[1], m[2]).cmp(new Q(b[1], b[2])))} ${H(P(b[1], b[2]), "key")}`; }
    const ren = x => (x[2] === L ? "" : `${H(x, "key")}${EQ}${frac(x[1] * L / x[2], L, "key")}`);
    const ra = ren(a), rb = ren(b);
    return kind === "equiv" ? (ra || rb) : `${ra || rb}, so ${frac(a[1] * L / a[2], L, "key")} ${SYM(c)} ${frac(b[1] * L / b[2], L, "key")}`;
  };
  const B = [["bench", bench], ["same", sameD], ["equiv", equiv], ["mixed", mixed]].slice(0, nB).map(([kind, pool]) => {
    let p = ctx.one(pool, Ib); if (rng.next() < 0.5 && kind !== "mixed") p = [p[1], p[0]];
    return cmpItem(ctx, NF(p[0]), NF(p[1]), ffWhy(p, kind));
  });
  need(nB < 3 || B[2].c === 0, "an = item");
  return { A, B };
}
function orderSet(ctx, nums, dir, qn) {
  nums.forEach(x => x.kind === "f" ? dLim(ctx, x.t) : decLim(ctx, x.s));
  need(nums.length <= 4, "no more than four numbers in a set");
  for (let i = 0; i < nums.length; i++) for (let j = i + 1; j < nums.length; j++) need(!nums[i].v.eq(nums[j].v), "values in a set must differ");
  const sorted = nums.slice().sort((a, b) => a.v.cmp(b.v) * (dir === "up" ? 1 : -1));
  const ends = dir === "up" ? ["least", "greatest"] : ["greatest", "least"];
  return { q: `Order ${dir === "up" ? "least to greatest" : "greatest to least"}: ${nums.map(x => x.txt).join(", ")}`, a: sorted.map(x => x.txt).join(", "),
    note: "as decimals: " + nums.map(x => `${x.txt} = ${dex(x)}`).filter(s => !/^(\S+) = \1$/.test(s)).join("; "),
    html: (key) => `<div class="er"><div class="orow">${qn === null ? "" : `<span class="qn">${qn})</span>`}<div class="set">${nums.map(x => x.h()).join("")}</div><span class="arrow">→</span>` +
      `<div class="ordl">${sorted.map((x, i) => `<span class="slot">${blank(key, x.h("key"))}<small>${i === 0 ? ends[0] : i === sorted.length - 1 ? ends[1] : ""}</small></span>${i < sorted.length - 1 ? '<span style="padding-bottom:14pt">,</span>' : ""}`).join("")}</div></div>` +
      kstep(key, nums.some(x => x.kind === "f") ? "As decimals: " + nums.filter(x => x.kind === "f").map(x => `${x.h("key")} = ${D(dex(x), "key")}`).join("; ") : "Compare place by place: tenths, then hundredths, then thousandths.") + `</div>` };
}
function ns1d_L3(ctx, sets = 4) {
  const rng = ctx.rng, I = s => `ord:${s}`;
  const make = (gen) => { for (let k = 0; k < 500; k++) { const ns = gen(); if (!ns) continue; const vals = ns.map(x => x.v); let ok = true;
      for (let i = 0; i < vals.length && ok; i++) for (let j = i + 1; j < vals.length; j++) if (Math.abs(vals[i].num() - vals[j].num()) < 0.009) ok = false;
      const id = I(ns.map(x => x.txt).sort().join("|")); if (!ok || ctx.used.has(id) || (ctx.last.has(id) && k < 400)) continue; ctx.used.add(id); return rng.shuffle(ns); }
    throw new CheckError("5.NS.1.d: no order set"); };
  const out = [];
  // 1. three decimals: tenths, hundredths, thousandths near each other
  out.push(make(() => { const a = rng.int(3, 7); const b = 10 * a - rng.int(1, 9); const c = 100 * a + rng.int(1, 9); return b % 10 ? [ND(`0.${a}`), ND(decStr(new Q(b, 100))), ND(decStr(new Q(c, 1000)))] : null; }));
  // 2. two fractions and two decimals between 0 and 1
  out.push(make(() => { const t1 = rng.pick(properOf(4).concat(properOf(5))), t2 = rng.pick(properOf(8)); const s1 = decStr(V(t1).add(new Q(rng.pick([-3, -2, 2, 3]), 100))), s2 = rndDec(rng, 3, 0.05, 0.95);
    return t1[2] !== t2[2] && decValue(s1).gt(0) && decValue(s1).lt(1) ? [NF(t1), NF(t2), ND(s1), ND(s2)] : null; }));
  // 3. thirds and 7/9/11 with decimals (greatest to least)
  out.push(make(() => { const a = rng.pick(properOf(3)), b = rng.pick(properOf(9).concat(properOf(7), properOf(11))); const s1 = rndDec(rng, 1, 0.1, 0.9), s2 = rndDec(rng, 2, 0.1, 0.9); return [NF(a), NF(b), ND(s1), ND(s2)]; }));
  // 4. mixed number (7/9/11/12), improper fraction, two decimals, all between the same two whole numbers (greatest to least)
  out.push(make(() => { const w = rng.int(1, 2); const m = [w, ...rng.pick(range(2, 12).flatMap(d => properOf(d)).filter(t => isX(t) || t[2] === 12)).slice(1)];
    const d = rng.pick([2, 4, 5]); const n = rng.int(w * d + 1, (w + 1) * d - 1); if (gcd(n, d) !== 1) return null;
    return [NF(m), NF(P(n, d)), ND(rndDec(rng, 2, w, w + 1)), ND(rndDec(rng, 3, w, w + 1))]; }));
  return out.slice(0, sets);
}
function buildNS1d(ctx) {
  const t = "Compare and Order";
  const L1 = ns1d_L1(ctx); recAll(ctx, 1, L1.A.concat(L1.B));
  const s1 = sheet(ctx, 1, t, "Use bars and place value", "Write &lt;, &gt;, or = in each circle. In Part A, use the bars.",
    k => part("Part A · Fractions with bars") + L1.A.map((it, i) => it.html(k, i + 1)).join("") + part("Part B · Decimals", "margin-top:10pt") +
         g2(L1.B.map((it, i) => it.html(k, i + 5))),
    `${H(P(2, 6))}${cmpbox(true, "&lt;")}${H(P(4, 6))}<span class="small">2 sixths is less than 4 sixths.</span>`);
  const L2 = ns1d_L2(ctx); recAll(ctx, 2, L2.A.concat(L2.B));
  const s2 = sheet(ctx, 2, t, "Fractions and decimals", "Write &lt;, &gt;, or = in each circle. Change the fraction to a decimal, or compare each number to one half.",
    k => part("Part A · A fraction and a decimal") + airy(g2(L2.A.map((it, i) => it.html(k, i + 1)))) +
         part("Part B · Two fractions", "margin-top:8pt") + pdir("Compare each fraction to one half, or rename them with the same denominator.") + airy(g2(L2.B.map((it, i) => it.html(k, i + 7)))),
    `<span class="svgwrap">${numberLine({ ticks: 2, above: { 0: "0", 1: [1, 2], 2: "1" }, below: { 1: "0.5" }, width: 200, height: 66 })}</span><span class="small">One half is 0.5.</span>`);
  const sets = ns1d_L3(ctx).slice(1);          // two fractions and two decimals; thirds or 7/9/11; mixed and improper
  const O = sets.map((ns, i) => orderSet(ctx, ns, i < 2 ? "up" : "down", i + 1));
  const ex = (() => { for (let k = 0; k < 200; k++) { const f = ctx.rng.pick(properOf(8)); const s = decStr(V(f).add(new Q(ctx.rng.pick([-25, -15, 15, 25]), 1000))); const id = `why:${T(f)}|${s}`; if (decValue(s).gt(0) && decValue(s).lt(1) && !ctx.used.has(id) && s.split(".")[1].length <= 2) { ctx.used.add(id); return [f, s]; } } return [P(5, 8), "0.6"]; })();
  const W = cmpItem(ctx, NF(ex[0]), ND(ex[1]));
  recAll(ctx, 3, O.concat([{ q: `Which is greater, ${T(ex[0])} or ${ex[1]}? Explain.`, a: W.c > 0 ? T(ex[0]) : ex[1], note: `${T(ex[0])} = ${decStr(V(ex[0]))}` }]));
  const exO = (() => { for (let k = 0; k < 300; k++) { const f = ctx.rng.pick(properOf(2).concat(properOf(4), properOf(5))); const ds = ctx.rng.shuffle([-10, -5, 5, 10]).slice(0, 2).map(x => V(f).add(new Q(x, 100)));
      if (ds.every(x => x.gt(0) && x.lt(1))) { const id = `ord:ex${T(f)}`; if (ctx.used.has(id)) continue; ctx.used.add(id); return ctx.rng.shuffle([NF(f), ...ds.map(x => ND(decStr(x)))]); } } throw new CheckError("order example"); })();
  const exS = exO.slice().sort((a, b) => a.v.cmp(b.v)), exF = exO.find(x => x.kind === "f");
  const ex3 = [`${exO.map(x => x.h()).join("&nbsp;&nbsp;")}<span class="small">→ ${exF.h()} = ${dex(exF)} →</span><b>${exS.map(x => x.h()).join(", ")}</b><span class="small">(least to greatest)</span>`,
    `Order ${exO.map(x => x.txt).join(", ")} least to greatest: ${exF.txt} = ${dex(exF)}, so ${exS.map(x => x.txt).join(", ")}`];
  const s3 = sheet(ctx, 3, t, "Order up to four numbers", "Write the numbers in order. Change fractions to decimals to help.",
    k => part("Part A · Least to greatest") + O.slice(0, 2).map(o => o.html(k)).join("") + part("Part B · Greatest to least", "margin-top:6pt") + O.slice(2).map(o => o.html(k)).join("") +
         part("Part C · Explain", "margin-top:6pt") + `<div class="er"><div class="row"><span class="qn">4)</span>Which is greater, ${H(ex[0])} or ${D(ex[1])}? Explain how you know.</div>` +
         (k ? `<div class="ks">${H(ex[0], "key")}${EQ}${D(decStr(V(ex[0])), "key")}, and ${D(decStr(V(ex[0])), "key")} ${SYM(W.c)} ${D(ex[1], "key")}, so ${W.c > 0 ? H(ex[0], "key") : D(ex[1], "key")} is greater.</div>` : `<div class="wl"></div><div class="wl"></div>`) + `</div>`, ex3);
  Object.assign(ctx.examples, { 1: "2/6 < 4/6 (2 sixths is less than 4 sixths)", 2: "One half is 0.5 (number line)" });
  need(O.every(o => o.q.split(":")[1].split(",").length <= 4), "5.NS.1.d: four numbers at most");
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "5.NS.1.d", strand: "NS", title: "Compare and Order", levels: ["Use bars and place value", "Fractions and decimals", "Order up to four numbers"], build: buildNS1d });

// ================================================================ 5.NS.1  mixed review of a-d
function buildNS1(ctx) {
  const t = "Fractions and Decimals Review";
  // Level 1
  const a1 = ns1a_L1(ctx, 2, 0), b1 = ns1b_L1(ctx, 2, 0);
  const m1 = ns1c_match(ctx, false, 3, [properOf(2), properOf(5), properOf(4)]);
  const c1 = ns1d_decPairs(ctx, 4).slice(0, 3);
  [...a1.A, ...b1.A].forEach((it, i) => ctx.rec(1, i + 1, it.q, it.a, it.note)); m1.items.forEach((it, i) => ctx.rec(1, i + 5, it.q, it.a, it.note)); c1.forEach((it, i) => ctx.rec(1, i + 8, it.q, it.a, it.note));
  const xa = ctx.one(TEN, ID("f2d")), xb = ctx.one(TEN.filter(x => x[1] !== xa[1]), ID("d2f")), xm = ctx.one(properOf(5).concat(properOf(4), properOf(20)), ID("eq"));
  const xc = ctx.one(range(2, 9).map(a => [`0.${a}`, decStr(new Q(10 * a - 5, 100))]), p => `cmpd:${p[0]}|${p[1]}`);
  const ex1 = [exParts([["A", `${H(xa)}${EQ}${D(decStr(V(xa), 1))}&nbsp;&nbsp;${D(decStr(V(xb), 1))}${EQ}${H(xb)}`], ["B", `${H(xm)}<span class="dotb"></span><svg width="44" height="8"><line x1="1" y1="4" x2="43" y2="4" stroke="#111" stroke-width="1.5"/></svg><span class="dotb"></span>${D(decOf(xm))}`],
    ["C", `${D(xc[0])}${cmpbox(true, "&gt;")}${D(xc[1])}`]]), `A: ${T(xa)} = ${decStr(V(xa), 1)}, ${decStr(V(xb), 1)} = ${T(xb)}. B: ${T(xm)} matches ${decOf(xm)}. C: ${xc[0]} > ${xc[1]}`];
  const s1 = sheet(ctx, 1, t, "Mixed review", "Read the directions for each part.",
    k => part("Part A", "", "Problems 1–2: write the decimal. Problems 3–4: write the fraction.") +
      gcols(4, a1.A.map((it, i) => it.html(k, i + 1)).concat(b1.A.map((it, i) => it.html(k, i + 3))), "0.1in") +
      part("Part B", "margin-top:6pt", "Draw a line from each fraction to the decimal with the same value.") + m1.html(k, 5) +
      part("Part C", "margin-top:6pt", "Write &lt;, &gt;, or = in each circle.") + gcols(3, c1.map((it, i) => it.html(k, i + 8)), "0.2in"), ex1);
  // Level 2
  const a2 = ns1a_L2(ctx, 0, 2, 0), b2 = ns1b_L2(ctx, 0, 2, 0);
  const y2 = ns1c_L2(ctx, 3); const d2 = ns1d_L2(ctx, 3, 0).A;
  [...a2.B, ...b2.B, ...y2, ...d2].forEach((it, i) => ctx.rec(2, i + 1, it.q, it.a, it.note));
  const ya = ctx.one(properOf(5).concat(properOf(2)), ID("f2d")), [yan, yab, yam] = toBase(ya), yb = ctx.one(properOf(4).concat(properOf(20), properOf(25)), ID("d2f")), [ybn, ybb] = toBase(yb);
  const yy = ctx.one(properOf(4).concat(properOf(5)).filter(x => wrongDecs(x).length), ID("yn")), yyw = wrongDecs(yy)[0];
  const yc = ctx.one(properOf(4), ID("cmpx")), ycd = decStr(V(yc).add(new Q(-5, 100))), ycs = V(yc).cmp(decValue(ycd));
  const ex2 = [exParts([["A", `${H(ya)}${EQ}${frac(yan, yab)}${EQ}${D(decStr(V(ya), 1))}&nbsp;&nbsp;${D(decStr(V(yb), 2))}${EQ}${frac(ybn, ybb)}${EQ}${H(yb)}`],
    ["B", `${H(yy)}<span class="small">and</span>${D(yyw)}${words(true, ["Yes", "No"], 1)}`], ["C", `${H(yc)}${cmpbox(true, SYM(ycs))}${D(ycd)}<span class="small">(${frac(yc[1], yc[2])} = ${decStr(V(yc))})</span>`]]),
    `A: ${T(ya)} = ${yan}/${yab} = ${decStr(V(ya), 1)}; ${decStr(V(yb), 2)} = ${ybn}/${ybb} = ${T(yb)}. B: ${T(yy)} and ${yyw} → No. C: ${T(yc)} ${SYMT(ycs)} ${ycd}`];
  const s2 = sheet(ctx, 2, t, "Mixed review", "Read the directions for each part.",
    k => part("Part A", "", "1–2: rename, then write the decimal. 3–4: write the fraction, then simplest form.") +
      tight(g2(a2.B.map((it, i) => it.html(k, i + 1)).concat(b2.B.map((it, i) => it.html(k, i + 3))))) +
      part("Part B", "margin-top:6pt", "Is the fraction equal to the decimal? Circle Yes or No.") + g2(y2.map((it, i) => it.html(k, i + 5)), "0.3in") +
      part("Part C", "margin-top:6pt", "Write &lt;, &gt;, or = in each circle. Change the fraction to a decimal first.") + gcols(3, d2.map((it, i) => it.html(k, i + 8)), "0.2in"), ex2);
  // Level 3
  const A3 = ns1a_L3(ctx), B3 = ns1b_L3(ctx);
  const mc = [ns1c_mc(ctx, ctx.one(properOf(8), ID("mc"))), ns1c_mc(ctx, ctx.one(properOf(9).concat(properOf(11)), ID("mc")))];
  const o3 = orderSet(ctx, ns1d_L3(ctx, 3)[2], "up", null);
  const boxes = { a: A3.e, b: A3.g, c: B3.c, d: B3.h,
    e: { q: mc[0].qBox, a: mc[0].aBox, note: "", html: k => `Circle the decimal that is equal.${mc[0].html(k, null)}` },
    f: { q: mc[1].qBox, a: mc[1].aBox, note: "7/9/11 item", html: k => `Circle the decimal that is equal.${mc[1].html(k, null)}` },
    g: { q: o3.q, a: o3.a, note: o3.note, html: k => `<div>Write the numbers from least to greatest.</div>${o3.html(k)}` } };
  recBoxes(ctx, 3, boxes, "abcdefg");
  const z8 = ctx.one([1, 3, 5, 7].flatMap(n => range(1, 4).map(w => [w, n, 8])), ID("f2d")), z3 = ctx.one([P(1, 3), P(2, 3)], ID("d2f"));
  const ex3 = [exParts([["", `${H(z8)}${EQ}${z8[0]} + ${D(decStr(new Q(z8[1], 8)))}${EQ}${D(decStr(V(z8)))}`], ["", `${D(decOf(z3))}${EQ}${H(z3)}`]]), `${T(z8)} = ${z8[0]} + ${decStr(new Q(z8[1], 8))} = ${decStr(V(z8))}; ${decOf(z3)} = ${T(z3)}`];
  const s3 = sheet(ctx, 3, t, "Mixed review", "Read each box.",
    k => cells([..."abcdefg"].map(l => [l, boxes[l].html(k)]), ["minmax(0,1fr)", "minmax(0,1fr)", "minmax(0,0.95fr)", "minmax(0,1.25fr)"]), ex3, "padding-bottom:0.2in");
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "5.NS.1", strand: "NS", title: "Fractions and Decimals Review", parent: ["5.NS.1.a", "5.NS.1.b", "5.NS.1.c", "5.NS.1.d"],
  levels: ["Mixed review: models", "Mixed review: rename and compare", "Mixed review: eighths, repeating decimals, order"], build: buildNS1 });

// ============================================================================================
// 5.NS.2 — prime and composite numbers; prime factorization of whole numbers up to 100.
// Limits (VDOE 2023): whole numbers up to 100. 1 is neither prime nor composite. Prime factorization
// is written as a product of primes (18 = 2 × 3 × 3); no exponents at this level.
// ============================================================================================
const N100 = n => need(Number.isInteger(n) && n >= 1 && n <= 100, `5.NS.2: ${n} is outside 1-100`);
const kindOf = n => (n === 1 ? "neither" : isPrime(n) ? "prime" : "composite");
const PC = ["Prime", "Composite"];
const pcIdx = n => (isPrime(n) ? 0 : 1);
const pairsText = n => factorPairs(n).map(([a, b]) => `${a} × ${b}`).join(", ");
const factorsText = n => factorsOf(n).join(", ");
const prodText = n => primeFactors(n).join(" × ");
const PRIMES = range(2, 100).filter(isPrime), COMPS = range(4, 100).filter(n => !isPrime(n));

/** Every array for n, one per factor pair (a rows of b dots, a <= b). */
function arraysOf(n, s = 11, color = INK) {
  return `<div class="arrs">${factorPairs(n).map(([a, b]) => `<span class="arr"><span class="svgwrap">${arrayDots(a, b, s, color)}</span><small>${a} × ${b}</small></span>`).join("")}</div>`;
}
const pcWords = (key, n) => words(key, PC, pcIdx(n));

// ---------------------------------------------------------------- 5.NS.2.a  arrays
function ns2a_seeArrays(ctx, n) {
  N100(n);
  return { q: `${n} dots (all arrays shown): factor pairs? prime or composite?`, a: `${pairsText(n)}; ${kindOf(n)}`, note: `${factorPairs(n).length} array${factorPairs(n).length > 1 ? "s" : ""}`,
    html: (key, qn) => `<div class="er pcbox"><div class="row">${qs(qn)}<b>${n}</b>&nbsp;dots<span style="margin-left:auto">${pcWords(key, n)}</span></div>${arraysOf(n, n >= 14 ? 8 : 9)}` +
      `<div class="row" style="margin-left:24pt">Factor pairs: ${blank(key, pairsText(n).replace(/ × /g, "\u00a0×\u00a0"), "m")}</div></div>` };
}
function ns2a_draw(ctx, n, cols = 26, rows = 6) {
  N100(n);
  return { q: `Draw every array for ${n} dots. Factor pairs? Prime or composite?`, a: `${pairsText(n)}; ${kindOf(n)}`, note: "",
    html: (key, qn) => `<div class="er"><div class="row nw">${qs(qn)}<span>Draw every array you can make with <b>${n}</b> dots.</span><span style="margin-left:auto">${pcWords(key, n)}</span></div>` +
      `<div style="margin-left:30pt;height:${rows * 13 + 4}px;display:flex;align-items:center">${key ? arraysOf(n, 9, KEYC) : `<span class="svgwrap">${dotPaper(cols, rows, 13)}</span>`}</div>` +
      `<div class="row" style="margin-left:30pt">Factor pairs: ${blank(key, pairsText(n).replace(/ × /g, "\u00a0×\u00a0"), "l")}</div></div>` };
}
function ns2a_pairs(ctx, n) {
  N100(n);
  return { q: `${n}: list the factor pairs; prime or composite?`, a: `${pairsText(n)}; ${kindOf(n)}`, note: "",
    html: (key, qn) => `<div class="er"><div class="row">${qs(qn)}<b>${n}</b><span style="margin-left:auto">${pcWords(key, n)}</span></div><div class="row" style="margin-left:24pt">Factor pairs: ${blank(key, pairsText(n).replace(/ × /g, "\u00a0×\u00a0"), "m")}</div></div>` };
}
function ns2a_L3(ctx) {
  const rng = ctx.rng, out = {};
  const p = ctx.one(PRIMES.filter(n => n > 30), n => `p3a:${n}`);
  out.a = { q: `${p} tiles make only one array, 1 × ${p}. Prime or composite?`, a: "Prime", note: `factors 1 and ${p}`,
    html: k => cellbox(k, `Tiles for <b>${p}</b> make only one array: 1 × ${p}.<br>Is ${p} prime or composite?`, "", `<div class="row">${pcWords(k, p)}</div>`, `Only one array, so ${p} has only two factors.`) };
  const oddC = COMPS.filter(n => n % 2 && n % 5 && n > 30);
  const b = ctx.one(oddC, n => `p3b:${n}`);
  const bp = factorPairs(b).filter(([x]) => x > 1);
  out.b = { q: `Show that ${b} is composite: an array that is not one row`, a: bp.map(([x, y]) => `${x} × ${y}`).join(" or "), note: "",
    html: k => cellbox(k, `Show that <b>${b}</b> is composite. Write an array that is not 1 row.`, "", `<div class="row">${b} = ${blank(k, `${bp[0][0]} × ${bp[0][1]}`)}</div>`, bp.length > 1 ? `Also: ${bp.slice(1).map(([x, y]) => `${x} × ${y}`).join(", ")}` : `${bp[0][0]} rows of ${bp[0][1]}`) };
  const sq = ctx.one([16, 25, 36, 49, 64, 81, 100, 18, 24, 32, 45, 50, 60, 72], n => `p3c:${n}`);
  const s = Math.round(Math.sqrt(sq)), isSq = s * s === sq;
  out.c = { q: `${sq} tiles: can they make a square array?`, a: isSq ? `Yes, ${s} × ${s}` : "No", note: `${sq} is composite`,
    html: k => cellbox(k, `Can <b>${sq}</b> tiles make a square array (same number of rows and columns)?`, "",
      `<div class="row">${words(k, ["Yes", "No"], isSq ? 0 : 1)}<span class="small">Size:</span>${blank(k, isSq ? `${s} × ${s}` : "none", "s")}</div>`, isSq ? `${s} × ${s} = ${sq}` : `No whole number times itself is ${sq}.`) };
  const one = ctx.version === "A" ? 1 : ctx.one([1, 2], n => `p3d:${n}`);
  if (ctx.version === "A") ctx.used.add("p3d:1");
  out.d = { q: `Is ${one} prime, composite, or neither? Explain with arrays.`, a: one === 1 ? "Neither" : "Prime", note: "",
    html: k => cellbox(k, `Is <b>${one}</b> prime, composite, or neither? Use arrays to explain.`, "", `<div class="row">${words(k, ["Prime", "Composite", "Neither"], one === 1 ? 2 : 0)}</div>`,
      one === 1 ? "1 makes only a 1 × 1 array and has only one factor." : "2 makes only a 1 × 2 array. Its factors are 1 and 2.") };
  const e = ctx.one(range(20, 100).filter(n => factorPairs(n).length === 4), n => `p3e:${n}`);
  const ep = factorPairs(e);
  out.e = { q: `Write every array (factor pair) for ${e}.`, a: pairsText(e), note: `${ep.length} arrays`,
    html: k => cellbox(k, `Write every array you can make with <b>${e}</b> tiles.`, "",
      `<div class="pairs">${ep.map(([x, y]) => `<span>${blank(k, String(x), "xs")} × ${blank(k, String(y), "xs")}</span>`).join("")}</div>`, "") };
  const f = ctx.one(range(20, 49).map(x => 2 * x), n => `p3f:${n}`);
  out.f = { q: `Lena made a 2 × ${f / 2} array with ${f} tiles. Prime or composite?`, a: "Composite", note: "2 rows means 2 is a factor",
    html: k => cellbox(k, `Lena made a 2 × ${f / 2} array with <b>${f}</b> tiles. Is ${f} prime or composite?`, "", `<div class="row">${pcWords(k, f)}</div>`, `${f} = 2 × ${f / 2}, so it has more than two factors.`) };
  let g = null;
  for (let t = 0; t < 500 && !g; t++) {
    const pr = rng.pick(PRIMES.filter(n => n > 50)); const cs = rng.shuffle(oddC.filter(n => n > 50 && Math.abs(n - pr) < 25)).slice(0, 3);
    if (cs.length === 3) { const opts = rng.shuffle([pr, ...cs]); const id = `p3g:${opts.slice().sort().join(",")}`; if (!ctx.used.has(id) && (!ctx.last.has(id) || t > 400)) { ctx.used.add(id); g = opts; } }
  }
  need(g, "5.NS.2.a: no choice set");
  const gi_ = g.findIndex(isPrime);
  out.g = { q: `Circle the number that makes only one array: ${g.join(", ")}`, a: String(g[gi_]), note: g.filter(n => !isPrime(n)).map(n => `${n} = ${factorPairs(n)[1][0]} × ${factorPairs(n)[1][1]}`).join("; "),
    html: k => cellbox(k, "Circle the number that makes only one array.", "", choices(k, g.map(String), gi_, ""), g.filter(n => !isPrime(n)).map(n => `${n} = ${factorPairs(n)[1][0]} × ${factorPairs(n)[1][1]}`).join(", ")) };
  { const [hp, hc] = ctx.one(range(11, 97).filter(isPrime).flatMap(p => [p - 1, p + 1].filter(c => c <= 100 && !isPrime(c)).map(c => [p, c])), x => `why:${x[0]}:${x[1]}`), cp = factorPairs(hc).map(([a, b]) => `${a} × ${b}`).join(", ");
    out.h = { q: `Why does ${hp} make only one array, but ${hc} makes more than one?`, a: `Answers vary: ${hp} has only the factors 1 and ${hp}; ${hc} has the factor pairs ${cp}`, note: "a prime has only two factors, 1 and itself",
      html: k => cellbox(k, `Explain: Why does <b>${hp}</b> make only one array, but <b>${hc}</b> makes more than one?`, "", k ? "" : `<div style="width:100%"><div class="wl" style="margin-left:0"></div><div class="wl" style="margin-left:0"></div></div>`,
        `Answers vary. ${hp} is prime: its only factors are 1 and ${hp}, so its only array is 1 row of ${hp}. ${hc} has the factor pairs ${cp}.`) }; }
  [p, b, sq, e, f, ...g].forEach(N100);
  return out;
}
function buildNS2a(ctx) {
  const t = "Prime or Composite? Use Arrays";
  const pr = ctx.fresh([5, 7, 11, 13, 17, 19, 23], 3, n => `see:${n}`), co = ctx.fresh([6, 8, 9, 10, 12, 14, 15, 16, 18, 20, 21, 22, 24], 3, n => `see:${n}`);   // up to 24 (teacher decision, November 2026)
  const L1 = pr.concat(co).sort((a, b) => a - b).map(n => ns2a_seeArrays(ctx, n));
  recAll(ctx, 1, L1);
  const s1 = sheet(ctx, 1, t, "Look at the arrays", "Look at the arrays. Write the factor pairs. Circle prime or composite.",
    k => g2(L1.map((it, i) => it.html(k, i + 1)), "0.3in"),
    `<span class="small"><b>6</b> makes 2 arrays (1 × 6 and 2 × 3), so 6 is composite. <b>5</b> makes only 1 array (1 × 5), so 5 is prime.</span>`);
  const dA = [ctx.one(PRIMES.filter(n => n >= 11 && n <= 23), n => `draw:${n}`), ctx.one([8, 10, 12, 14, 15, 16, 18, 20], n => `draw:${n}`)];
  const pB = ctx.fresh(PRIMES.filter(n => n >= 17 && n <= 30), 2, n => `pairs:${n}`).concat(ctx.fresh(COMPS.filter(n => n >= 17 && n <= 30 && factorPairs(n).length <= 3), 2, n => `pairs:${n}`)).sort((a, b) => a - b);
  const A2 = dA.map(n => ns2a_draw(ctx, n)), B2 = pB.map(n => ns2a_pairs(ctx, n));
  need(B2.some((_, i) => isPrime(pB[i])) && B2.some((_, i) => !isPrime(pB[i])), "Level 2 Part B: mix of prime and composite");
  recAll(ctx, 2, A2.concat(B2));
  const s2 = sheet(ctx, 2, t, "Draw the arrays", "Find every array. Write the factor pairs. Circle prime or composite.",
    k => part("Part A · Draw on the dot paper") + A2.map((it, i) => it.html(k, i + 1)).join("") + part("Part B · No drawing", "margin-top:8pt") + g2(B2.map((it, i) => it.html(k, i + 3)), "0.3in"),
    `<b>6</b>${arraysOf(6, 8)}<span class="small">Factor pairs: 1 × 6, 2 × 3</span>`);
  const L3 = ns2a_L3(ctx); recBoxes(ctx, 3, L3);
  const xa = ctx.one(COMPS.filter(n => n % 2 && n < 50 && n > 9), n => `p3b:${n}`);
  const ex3 = [`<span><b>${xa}</b> tiles make ${pairsText(xa).replace(/, ([^,]*)$/, " and $1")}. More than one array, so ${xa} is <b>composite</b>.</span>`, `${xa} tiles make ${pairsText(xa)}; more than one array, so composite`];
  const s3 = sheet(ctx, 3, t, "Numbers up to 100", "Read each box. Think about the arrays each number can make.", boxPage(L3), ex3, "padding-bottom:0.2in");
  Object.assign(ctx.examples, { 1: "6 makes 2 arrays (1 × 6, 2 × 3): composite. 5 makes 1 array (1 × 5): prime.", 2: "6: arrays 1 × 6 and 2 × 3 drawn; factor pairs 1 × 6, 2 × 3" });
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "5.NS.2.a", strand: "NS", title: "Prime or Composite? Use Arrays", levels: ["Look at the arrays", "Draw the arrays", "Numbers up to 100"], build: buildNS2a });

// ---------------------------------------------------------------- 5.NS.2.b  classify, compare, contrast
function ns2b_list(ctx, n) {
  N100(n);
  return { q: `${n}: list the factors; prime or composite?`, a: `${factorsText(n)}; ${kindOf(n)}`, note: `${factorsOf(n).length} factors`,
    html: (key, qn) => `<div class="er"><div class="row">${qs(qn)}<b>${n}</b><span style="margin-left:auto">${pcWords(key, n)}</span></div><div class="row" style="margin-left:30pt">Factors: ${blank(key, factorsText(n), "m")}</div></div>` };
}
function sortBank(ctx, nums) {
  nums.forEach(N100);
  const groups = { prime: nums.filter(n => kindOf(n) === "prime"), composite: nums.filter(n => kindOf(n) === "composite"), neither: nums.filter(n => n === 1) };
  const box = (title, list, key, w) => `<div class="sbox" style="width:${w}"><div class="sh">${title}</div><div class="sb">${key ? list.map(n => `<span class="key">${n}</span>`).join(" ") : ""}</div></div>`;
  return { groups, q: `Sort: ${nums.join(", ")}`, a: `Prime: ${groups.prime.join(", ")}. Composite: ${groups.composite.join(", ")}. Neither: ${groups.neither.join(", ") || "none"}`,
    html: (key, small = false) => `<div class="bank${small ? " sm" : ""}">${nums.map(n => `<span>${n}</span>`).join("")}</div><div class="sorts${small ? " sm" : ""}">${box("Prime", groups.prime, key, "38%")}${box("Composite", groups.composite, key, "44%")}${box("Neither", groups.neither, key, "18%")}</div>` };
}
function chartRow(ctx, start, len = 20) {
  const nums = range(start, start + len - 1); nums.forEach(N100);
  const pr = nums.filter(isPrime);
  return { q: `Circle every prime number from ${start} to ${start + len - 1}`, a: pr.join(", "), note: `${pr.length} primes`,
    html: key => `<table class="chart">${[0, 1].map(r => `<tr>${nums.slice(r * 10, r * 10 + 10).map(n => `<td><span class="${key && isPrime(n) ? "pc" : ""}">${n}</span></td>`).join("")}</tr>`).join("")}</table>` };
}
const ASN = [
  ["A prime number is odd.", "Sometimes", "2 is prime and even. 3, 5, and 7 are prime and odd."],
  ["An even number greater than 2 is prime.", "Never", "It has 2 as a factor, so it has more than two factors."],
  ["A composite number has more than two factors.", "Always", "That is what composite means."],
  ["A number greater than 5 that ends in 5 is composite.", "Always", "5 is a factor of it."],
  ["An odd number is prime.", "Sometimes", "7 is prime, but 9 = 3 × 3 is composite."],
  ["A prime number has exactly two factors.", "Always", "Its factors are 1 and itself."],
  ["The number 1 is prime.", "Never", "1 has only one factor. It is neither prime nor composite."],
  ["A number with 3 as a factor is composite.", "Sometimes", "3 itself is prime. 6, 9, and 12 are composite."],
];
function ns2b_L3(ctx) {
  const rng = ctx.rng, out = {};
  const [s1, s2] = ctx.fresh(ASN, 2, s => `asn:${s[0]}`, s => s[1]);
  const asn = (s, k) => cellbox(k, `Circle <b>always</b>, <b>sometimes</b>, or <b>never</b>.<div style="margin:3pt 0">"${s[0]}"</div>`, "", `<div class="row">${words(k, ["Always", "Sometimes", "Never"], ["Always", "Sometimes", "Never"].indexOf(s[1]))}</div>`, s[2]);
  out.a = { q: `Always, sometimes, or never: ${s1[0]}`, a: s1[1], note: s1[2], html: k => asn(s1, k) };
  out.b = { q: `Always, sometimes, or never: ${s2[0]}`, a: s2[1], note: s2[2], html: k => asn(s2, k) };
  let c = null;
  for (let t = 0; t < 500 && !c; t++) {
    const odd = rng.next() < 0.5; let set;
    if (odd) { const ps = rng.shuffle(PRIMES.filter(n => n > 20 && n < 80)).slice(0, 3); const lo = Math.min(...ps), hi = Math.max(...ps); const cc = rng.pick(COMPS.filter(n => n % 2 && n > lo - 5 && n < hi + 5)); set = cc ? [...ps, cc] : null; }
    else { const cs = rng.shuffle(COMPS.filter(n => n > 20 && n < 80 && n % 2)).slice(0, 3); const lo = Math.min(...cs), hi = Math.max(...cs); const pp = rng.pick(PRIMES.filter(n => n > lo - 5 && n < hi + 5)); set = pp ? [...cs, pp] : null; }
    if (!set || new Set(set).size !== 4) continue;
    const id = `odd:${set.slice().sort().join(",")}`; if (ctx.used.has(id) || (ctx.last.has(id) && t < 400)) continue; ctx.used.add(id); c = rng.shuffle(set);
  }
  need(c, "5.NS.2.b: no odd-one-out set");
  const nPrime = c.filter(isPrime).length, outlier = c.find(n => (nPrime === 1 ? isPrime(n) : !isPrime(n)));
  const ci = c.indexOf(outlier);
  const why = nPrime === 1 ? `${outlier} is prime. The others are composite.` : `${outlier} = ${factorPairs(outlier)[1].join(" × ")} is composite. The others are prime.`;
  out.c = { q: `Which number does not belong? ${c.join(", ")}`, a: String(outlier), note: why,
    html: k => cellbox(k, "Which number does not belong? Circle it. Explain why.", "", choices(k, c.map(String), ci, "") + wline(k), why) };
  const [dp, dc] = ctx.one(PRIMES.filter(n => n > 10 && n < 90).flatMap(p => [p - 2, p + 2].filter(m => m % 2 && !isPrime(m)).map(m => [p, m])), x => `alike:${x}`);
  out.d = { q: `How are ${dp} and ${dc} alike? How are they different?`, a: `Both odd. ${dp} is prime; ${dc} is composite (${factorPairs(dc)[1].join(" × ")}).`, note: "",
    html: k => cellbox(k, `How are <b>${dp}</b> and <b>${dc}</b> alike? How are they different?`, "",
      k ? "" : `<div style="width:100%"><div class="wl" style="margin-left:0"></div><div class="wl" style="margin-left:0"></div></div>`,
      `Alike: both are odd. Different: ${dp} is prime (factors 1, ${dp}); ${dc} is composite (${dc} = ${factorPairs(dc)[1].join(" × ")}).`) };
  let e = null;
  for (let t = 0; t < 500 && !e; t++) {
    const lo = rng.int(50, 90); const pool = range(lo, Math.min(100, lo + 12)).filter(n => n % 2 && n % 5);
    if (pool.length < 5) continue; const pick = rng.shuffle(pool).slice(0, 5).sort((a, b) => a - b);
    const nc = pick.filter(n => !isPrime(n)).length; if (nc < 2 || nc > 3) continue;
    const id = `circ:${pick.join(",")}`; if (ctx.used.has(id) || (ctx.last.has(id) && t < 400)) continue; ctx.used.add(id); e = pick;
  }
  need(e, "5.NS.2.b: no composite set");
  const ec = e.map((n, i) => (isPrime(n) ? -1 : i)).filter(i => i >= 0);
  out.e = { q: `Circle the composite numbers: ${e.join(", ")}`, a: ec.map(i => e[i]).join(", "), note: ec.map(i => `${e[i]} = ${factorPairs(e[i])[1].join(" × ")}`).join("; "),
    html: k => cellbox(k, "Circle <b>all</b> the composite numbers.", "", choices(k, e.map(String), ec, ""), ec.map(i => `${e[i]} = ${factorPairs(e[i])[1].join(" × ")}`).join(", ")) };
  const fA = ctx.one([20, 30, 40, 50, 60, 70, 80], n => `between:${n}`);
  const fp = PRIMES.filter(n => n > fA && n < fA + 10); need(fp.length, "a prime in range");
  out.f = { q: `Find a prime number between ${fA} and ${fA + 10}.`, a: `Answers vary: ${fp.join(", ")}`, note: "",
    html: k => cellbox(k, `Find a prime number between <b>${fA}</b> and <b>${fA + 10}</b>.`, "", `<div class="row">${blank(k, fp[0])}</div>`, `Any of: ${fp.join(", ")}`) };
  { const [gp, ge, go] = ctx.one(range(3, 97).filter(isPrime).flatMap(p => [p + 1, p + 3].filter(e => e % 2 === 0 && e <= 100).map(e => [p, e, [e + 5, e + 7, e + 9].find(o => o <= 99 && !isPrime(o) && o % 2)]).filter(x => x[2])), x => `box4:${x.join(",")}`);
    const list = ctx.rng.shuffle([2, gp, ge, go]);
    out.g = { q: `Write each number in its box (prime or composite, even or odd): ${list.join(", ")}`, a: `prime and even: 2; prime and odd: ${gp}; composite and even: ${ge}; composite and odd: ${go}`, note: "2 is the only even prime.",
      html: k => cellbox(k, `Write each number in the box where it belongs: <b>${list.join(", ")}</b>`, "",
        `<table class="tchart"><tr><th></th><th>Prime</th><th>Composite</th></tr><tr><th>Even</th><td>${k ? '<span class="key">2</span>' : ""}</td><td>${k ? `<span class="key">${ge}</span>` : ""}</td></tr><tr><th>Odd</th><td>${k ? `<span class="key">${gp}</span>` : ""}</td><td>${k ? `<span class="key">${go}</span>` : ""}</td></tr></table>`, "") }; }
  const h = ctx.one([49, 51, 57, 63, 69, 77, 81, 87, 91, 93, 39, 33], n => `show:${n}`);
  out.h = { q: `Is ${h} prime or composite? Show how you know.`, a: `Composite: ${h} = ${factorPairs(h)[1].join(" × ")}`, note: "",
    html: k => cellbox(k, `Is <b>${h}</b> prime or composite? Show how you know.`, "", `<div class="row">${pcWords(k, h)}</div>${wline(k)}`, `${h} = ${factorPairs(h)[1].join(" × ")}`) };
  [...c, dp, dc, ...e, h].forEach(N100);
  return out;
}
function buildNS2b(ctx) {
  const t = "Sort Prime and Composite Numbers";
  const pr = ctx.fresh(PRIMES.filter(n => n <= 30), 4, n => `list:${n}`);
  const co = ctx.fresh(COMPS.filter(n => n <= 30 && n % 2 === 0), 2, n => `list:${n}`).concat(ctx.fresh(COMPS.filter(n => n <= 30 && n % 2), 2, n => `list:${n}`));
  const L1 = pr.concat(co).sort((a, b) => a - b).map(n => ns2b_list(ctx, n));
  recAll(ctx, 1, L1);
  const s1 = sheet(ctx, 1, t, "List the factors", "List all the factors of each number. Circle prime or composite.",
    k => airy(g2(L1.map((it, i) => it.html(k, i + 1)), "0.3in")),
    `<div class="defs"><div><b>Factors</b> are numbers you multiply to make a number. 2 × 4 = 8, so 2 and 4 are factors of 8.</div>` +
    `<div><b>Prime:</b> exactly two factors. 7 → 1, 7</div><div><b>Composite:</b> more than two factors. 8 → 1, 2, 4, 8</div></div>`);
  const bank = ctx.rng.shuffle([1].concat(ctx.fresh(PRIMES.filter(n => n <= 60), 4, n => `sort:${n}`), ctx.fresh(COMPS.filter(n => n <= 60), 5, n => `sort:${n}`)));
  const S = sortBank(ctx, bank);
  const start = ctx.one([21, 31, 41, 51, 61, 71, 81], n => `chart:${n}`);
  const C = chartRow(ctx, start);
  ctx.rec(2, "A", S.q, S.a); ctx.rec(2, "B", C.q, C.a, C.note);
  const xc = ctx.one(COMPS.filter(n => n <= 30 && !bank.includes(n)), n => `sort:${n}`), xp = ctx.one(PRIMES.filter(n => n <= 30 && !bank.includes(n) && (n < start || n >= start + 20)), n => `sort:${n}`);
  const ex2 = [exParts([["A", `<span><b>${xc}</b> (factors ${factorsText(xc)}) goes in <b>Composite</b>. <b>${xp}</b> (factors ${factorsText(xp)}) goes in <b>Prime</b>. <b>1</b> goes in <b>Neither</b>.</span>`],
    ["B", `<span>Circle <span class="pcx">${xp}</span> because it is prime.</span>`]]), `A: ${xc} → Composite, ${xp} → Prime, 1 → Neither. B: circle ${xp} (prime)`];
  const s2 = sheet(ctx, 2, t, "Sort and find", "Read the directions for each part.",
    k => part("Part A · Sort", "", "Write each number in the correct box. Cross it out when you use it.") + S.html(k) +
         part("Part B · Find the primes", "margin-top:14pt", "Circle every prime number in the chart.") + C.html(k), ex2);
  const L3 = ns2b_L3(ctx); recBoxes(ctx, 3, L3);
  const xs = ctx.one(ASN, s => `asn:${s[0]}`);
  const ex3 = [`<span>"${xs[0]}"</span>${words(true, ["Always", "Sometimes", "Never"], ["Always", "Sometimes", "Never"].indexOf(xs[1]))}<span class="small">${xs[2]}</span>`, `"${xs[0]}" → ${xs[1]}. ${xs[2]}`];
  const s3 = sheet(ctx, 3, t, "Compare and explain", "Read each box. Use what you know about factors.", boxPage(L3), ex3, "padding-bottom:0.2in");
  Object.assign(ctx.examples, { 1: "Factors, prime (7 → 1, 7), and composite (8 → 1, 2, 4, 8) defined in a box" });
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "5.NS.2.b", strand: "NS", title: "Sort Prime and Composite Numbers", levels: ["List the factors", "Sort and find", "Compare and explain"], build: buildNS2b });

// ---------------------------------------------------------------- 5.NS.2.c  prime factorization
/** A split rule: the root splits into the chosen pair; below that, the smallest prime comes off first. */
const splitRoot = (n, pair) => m => (m === n && pair ? pair : [primeFactors(m)[0], m / primeFactors(m)[0]]);
function prodBoxes(key, n) { const pf = primeFactors(n); return `${n} = ${pf.map(p => `<span class="pbox">${key ? `<span class="key">${p}</span>` : ""}</span>`).join(" × ")}`; }
function checkTree(n, split) {
  const paths = treePaths(n, split); const leaves = paths.filter(p => p.prime).map(p => p.v);
  need(leaves.reduce((a, b) => a * b, 1) === n && leaves.every(isPrime), `5.NS.2.c: the tree for ${n} does not end in primes that multiply to ${n}`);
  need(leaves.slice().sort((a, b) => a - b).join() === primeFactors(n).join(), "tree leaves match the prime factorization");
  return paths;
}
const svgH = svg => +svg.match(/height="(\d+)"/)[1];
/** Lay out tree items in 3 columns; every tree box on the sheet gets the height of the tallest tree, so the product rows line up. */
const treeH = items => Math.max(...items.map(it => svgH(it.svg(false))));
function treeCols(items, k, first = 1, cols = 3, gap = "0.15in", pad = 0) {
  const h = treeH(items);
  return gcols(cols, items.map((it, i) => it.html(k, i + first, h)).concat(Array(pad).fill("")), gap);
}
function ns2c_complete(ctx, n, scale = 1.1, node = 1.35) {
  N100(n);
  const pairs = factorPairs(n).filter(([a]) => a > 1);
  const pair = ctx.rng.pick(pairs); const split = splitRoot(n, pair);
  const paths = checkTree(n, split).filter(p => p.path !== "");
  const leaves = paths.filter(p => p.prime), mids = paths.filter(p => !p.prime);
  const hide = new Set([ctx.rng.pick(leaves).path]);
  const rest = ctx.rng.shuffle(paths.filter(p => !hide.has(p.path))); hide.add((mids.length ? ctx.rng.pick(mids) : rest[0]).path);
  return { q: `Factor tree for ${n} (root split ${pair[0]} × ${pair[1]}; ${hide.size} numbers missing); write ${n} as a product of primes`, a: prodText(n), note: `missing: ${[...hide].map(h => paths.find(p => p.path === h).v).join(", ")}`,
    svg: key => factorTree(n, { split, hide: [...hide], key, scale, node }),
    html(key, qn, h) { return `<div class="er tree"><div class="row">${qs(qn)}</div><div class="svgwrap tw" style="height:${h}px">${this.svg(key)}</div><div class="prod">${prodBoxes(key, n)}</div></div>`; } };
}
function ns2c_finish(ctx, n, scale = null, node = 1.15) {
  scale = scale || (primeFactors(n).length >= 5 ? 0.68 : 0.85);
  N100(n);
  const pairs = factorPairs(n).filter(([a, b]) => a > 1 && !(isPrime(a) && isPrime(b)));
  const pair = ctx.rng.pick(pairs.length ? pairs : factorPairs(n).filter(([a]) => a > 1)); const split = splitRoot(n, pair);
  const paths = checkTree(n, split);
  const hide = paths.filter(p => p.path.length >= 2).map(p => p.path);
  return { q: `Finish the factor tree for ${n} (first split ${pair[0]} × ${pair[1]} given); write the product of primes`, a: prodText(n), note: "",
    svg: key => factorTree(n, { split, hide, key, scale, node }),
    html(key, qn, h) { return `<div class="er tree"><div class="row">${qs(qn)}</div><div class="svgwrap tw" style="height:${h}px">${this.svg(key)}</div><div class="prod">${n} = ${blank(key, prodText(n), "m")}</div></div>`; } };
}
const THREE = range(8, 70).filter(n => primeFactors(n).length === 3);
const FOUR = range(36, 100).filter(n => primeFactors(n).length === 4 || [48, 72, 80].includes(n));
const FOURPLUS = range(48, 100).filter(n => primeFactors(n).length >= 4);
function ns2c_L3(ctx) {
  const rng = ctx.rng, out = {};
  const [a, b] = ctx.fresh(FOUR, 2, n => `draw:${n}`);
  const mid = n => { const ps = factorPairs(n).filter(([x]) => x > 1); return ps[ps.length - 1]; };   // the pair closest to a square
  const drawBox = n => k => cellbox(k, `Draw a factor tree for <b>${n}</b>. Write ${n} as a product of primes.`,
    `<div class="svgwrap" style="height:1.36in;display:flex;align-items:flex-start;justify-content:center">${factorTree(n, { blankAll: true, key: k, scale: 0.6, split: splitRoot(n, mid(n)) })}</div>`, `<div class="row">${n} = ${blank(k, prodText(n), "l")}</div>`, "");
  out.a = { q: `Draw a factor tree for ${a}; product of primes`, a: prodText(a), note: "", html: drawBox(a) };
  out.b = { q: `Draw a factor tree for ${b}; product of primes`, a: prodText(b), note: "", html: drawBox(b) };
  const c = ctx.one(range(30, 100).filter(n => primeFactors(n).length >= 3), n => `find:${n}`);
  out.c = { q: `What number has the prime factorization ${prodText(c)}?`, a: String(c), note: "",
    html: k => cellbox(k, "What number has this prime factorization?", "", `<div class="row">${prodText(c)} = ${blank(k, String(c), "s")}</div>`, prodText(c).split(" × ").reduce((acc, p, i) => (i ? `${acc} × ${p}` : p)) + ` = ${c}`) };
  const d = ctx.one(range(24, 100).filter(n => primeFactors(n).length >= 3 && primeFactors(n).some(p => primeFactors(n).filter(q => q === p).length >= 2)), n => `mc:${n}`);
  const pf = primeFactors(d);
  const comp = (() => { const x = pf.slice(); const i = x.findIndex((p, j) => x.indexOf(p) !== j); const p2 = x[i]; x.splice(i, 1); const k2 = x.indexOf(p2); x[k2] = p2 * p2; return x.sort((u, v) => u - v); })();
  const miss = pf.slice(1);
  const wrong = (() => { const x = pf.slice(); x[x.length - 1] = PRIMES[PRIMES.indexOf(x[x.length - 1]) + 1]; return x; })();
  const opts = rng.shuffle([pf, comp, miss, wrong].map(x => x.join(" × ")));
  const di = opts.indexOf(pf.join(" × "));
  need(new Set(opts).size === 4 && opts.filter(o => o === pf.join(" × ")).length === 1, "prime factorization choices differ");
  out.d = { q: `Circle the prime factorization of ${d}: ${opts.join(" | ")}`, a: pf.join(" × "), note: "",
    html: k => cellbox(k, `Circle the prime factorization of <b>${d}</b>.`, "", `<div class="mc1">${choices(k, opts, di, "")}</div>`, "") };
  const e = ctx.one(range(16, 100).flatMap(n => factorPairs(n).filter(([x, y]) => x > 1 && !isPrime(x) && !isPrime(y)).map(([x, y]) => [n, x, y])), x => `fix:${x[0]}`);
  out.e = { q: `Jay wrote ${e[0]} = ${e[1]} × ${e[2]}. Is that the prime factorization? Fix it.`, a: `No. ${e[0]} = ${prodText(e[0])}`, note: `${e[1]} and ${e[2]} are composite`,
    html: k => cellbox(k, `Jay wrote <b>${e[0]} = ${e[1]} × ${e[2]}</b>. Is that the prime factorization? Fix it.`, "", `<div class="row">${words(k, ["Yes", "No"], 1)}<span>${e[0]} =</span>${blank(k, prodText(e[0]), "l")}</div>`, `${e[1]} and ${e[2]} are not prime.`) };
  const f = ctx.one(range(24, 100).filter(n => factorPairs(n).filter(([x]) => x > 1).length >= 2), n => `two:${n}`);
  const [fp1, fp2] = rng.shuffle(factorPairs(f).filter(([x]) => x > 1)).slice(0, 2);
  out.f = { q: `Mia starts ${f} with ${fp1.join(" × ")}. Leo starts with ${fp2.join(" × ")}. Same primes?`, a: `Yes: ${prodText(f)}`, note: "",
    html: k => cellbox(k, `Mia starts <b>${f}</b> with ${fp1.join(" × ")}. Leo starts with ${fp2.join(" × ")}. Will they get the same primes?`, "", `<div class="row">${words(k, ["Yes", "No"], 0)}<span>${f} =</span>${blank(k, prodText(f), "m")}</div>`, "") };
  const g = ctx.one(PRIMES.filter(n => n > 30), n => `tree:${n}`);
  out.g = { q: `Why can't you make a factor tree for ${g}?`, a: `${g} is prime`, note: `factors 1 and ${g}`,
    html: k => cellbox(k, `Why can't you break <b>${g}</b> into a factor tree?`, "", k ? "" : `<div style="width:100%"><div class="wl" style="margin-left:0"></div></div>`, `${g} is prime. Its only factors are 1 and ${g}.`) };
  const h = ctx.one(range(30, 100).filter(n => primeFactors(n).length >= 3), n => `missing:${n}`);
  const hp = primeFactors(h); const hi = rng.int(0, hp.length - 1);
  out.h = { q: `Fill in the missing prime: ${h} = ${hp.map((p, i) => (i === hi ? "□" : p)).join(" × ")}`, a: String(hp[hi]), note: "",
    html: k => cellbox(k, "Fill in the missing prime.", "", `<div class="row">${h} = ${hp.map((p, i) => (i === hi ? `<span class="pbox">${k ? `<span class="key">${p}</span>` : ""}</span>` : p)).join(" × ")}</div>`, `${hp.filter((_, i) => i !== hi).reduce((x, y) => x * y, 1)} × ${hp[hi]} = ${h}`) };
  [a, b, c, d, e[0], f, g, h].forEach(N100);
  return out;
}
function buildNS2c(ctx) {
  const t = "Prime Factorization";
  const exN = ctx.one(THREE.filter(n => n <= 20), n => `tree:${n}`);
  const ns = ctx.fresh(THREE.filter(n => n !== exN), 6, n => `tree:${n}`).sort((a, b) => a - b);
  const L1 = ns.map(n => ns2c_complete(ctx, n)); recAll(ctx, 1, L1);
  const exTree = `<span class="svgwrap">${factorTree(exN, { scale: 0.62 })}</span><span class="exstack"><span>${exN} = ${prodText(exN)}</span><span class="small">Boxes hold composite numbers. Circles hold primes.</span></span>`;
  const s1 = sheet(ctx, 1, t, "Finish the factor trees", "Fill in the missing numbers in each factor tree. Then write the number as a product of primes.",
    k => treeCols(L1, k), exTree);
  const ns2 = ctx.fresh(FOUR, 6, n => `tree:${n}`).sort((a, b) => a - b);
  const L2 = ns2.map(n => ns2c_finish(ctx, n)); recAll(ctx, 2, L2);
  const s2 = sheet(ctx, 2, t, "Keep breaking it down", "Finish each factor tree. Keep going until every branch ends in a prime. Then write the product of primes.",
    k => treeCols(L2, k), exTree);
  const L3 = ns2c_L3(ctx); recBoxes(ctx, 3, L3);
  const x3 = ctx.one(THREE.filter(n => n >= 18 && n !== exN), n => `tree:${n}`);
  const ex3 = [`<span class="svgwrap">${factorTree(x3, { scale: 0.62 })}</span><span class="exstack"><span>${x3} = ${prodText(x3)}</span><span class="small">Stop when every branch is prime.</span></span>`, `${x3} = ${prodText(x3)} (factor tree)`];
  const s3 = sheet(ctx, 3, t, "Numbers up to 100", "Read each box. Write each prime factorization with × signs.",
    k => cells([..."abcdefgh"].map(l => [l, L3[l].html(k)]), ["minmax(0,1.5fr)", "minmax(0,1.05fr)", "minmax(0,1fr)", "minmax(0,0.8fr)"]), ex3, "padding-bottom:0.2in");
  Object.assign(ctx.examples, { 1: `${exN} = ${prodText(exN)} (factor tree)`, 2: `${exN} = ${prodText(exN)} (factor tree)` });
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "5.NS.2.c", strand: "NS", title: "Prime Factorization", levels: ["Finish the factor trees", "Keep breaking it down", "Numbers up to 100"], build: buildNS2c });

// ---------------------------------------------------------------- 5.NS.2  mixed review
function buildNS2(ctx) {
  const t = "Prime and Composite Review";
  const see = [ctx.one([5, 7, 11, 13], n => `see:${n}`), ctx.one([8, 9, 10, 12, 14, 15], n => `see:${n}`)].map(n => ns2a_seeArrays(ctx, n));
  const lst = [ctx.one(PRIMES.filter(n => n <= 30), n => `list:${n}`), ctx.one(COMPS.filter(n => n <= 30), n => `list:${n}`)].map(n => ns2b_list(ctx, n));
  const trees = ctx.fresh(THREE, 2, n => `tree:${n}`).sort((a, b) => a - b).map(n => ns2c_complete(ctx, n));
  recAll(ctx, 1, see.concat(lst, trees));
  const ya = ctx.one([6, 8, 10, 9].filter(n => !see.some(s => s.q.startsWith(n + " "))), n => `see:${n}`), yb = ctx.one(COMPS.filter(n => n <= 20), n => `list:${n}`), yt = ctx.one(THREE.filter(n => n <= 30), n => `tree:${n}`);
  const ex1 = [exParts([["A", `<b>${ya}</b>: ${pairsText(ya)}, so <b>composite</b>`], ["B", `<b>${yb}</b>: ${factorsText(yb)}, so <b>composite</b>`], ["C", `${yt} = ${prodText(yt)}`]]),
    `A: ${ya}: ${pairsText(ya)} → composite. B: ${yb}: ${factorsText(yb)} → composite. C: ${yt} = ${prodText(yt)}`];
  const s1 = sheet(ctx, 1, t, "Mixed review", "Read the directions for each part.",
    k => part("Part A", "", "Look at the arrays. Write the factor pairs. Circle prime or composite.") + g2(see.map((it, i) => it.html(k, i + 1)), "0.3in") +
         part("Part B", "margin-top:4pt", "List all the factors. Circle prime or composite.") + g2(lst.map((it, i) => it.html(k, i + 3)), "0.3in") +
         part("Part C", "margin-top:4pt", "Fill in the missing numbers. Then write the product of primes.") + treeCols(trees, k, 5, 3, "0.15in", 1), ex1);
  const pr2 = [ctx.one(PRIMES.filter(n => n >= 17 && n <= 40), n => `pairs:${n}`), ctx.one(COMPS.filter(n => n >= 17 && n <= 40), n => `pairs:${n}`)].map(n => ns2a_pairs(ctx, n));
  const bank = ctx.rng.shuffle([1].concat(ctx.fresh(PRIMES.filter(n => n <= 60), 3, n => `sort:${n}`), ctx.fresh(COMPS.filter(n => n <= 60), 4, n => `sort:${n}`)));
  const S = sortBank(ctx, bank);
  const fin = ctx.fresh(FOUR, 2, n => `tree:${n}`).sort((a, b) => a - b).map(n => ns2c_finish(ctx, n, primeFactors(n).length >= 5 ? 0.8 : 0.9));   // two wide columns: more room between levels
  recAll(ctx, 2, pr2); ctx.rec(2, "Sort", S.q, S.a); recAll(ctx, 2, fin, 4);
  const za = ctx.one(COMPS.filter(n => n % 2 && n >= 15 && n <= 45), n => `pairs:${n}`), zt = ctx.one(FOUR.filter(n => primeFactors(n).length === 4), n => `tree:${n}`);
  const ex2 = [exParts([["A", `<b>${za}</b>: ${pairsText(za)}, so <b>composite</b>`], ["B", `<b>1</b> goes in <b>Neither</b>`], ["C", `${zt} = ${prodText(zt)}`]]),
    `A: ${za}: ${pairsText(za)} → composite. B: 1 → Neither. C: ${zt} = ${prodText(zt)}`];
  const s2 = sheet(ctx, 2, t, "Mixed review", "Read the directions for each part.",
    k => part("Part A", "", "List the factor pairs. Circle prime or composite.") + g2(pr2.map((it, i) => it.html(k, i + 1)), "0.3in") +
         part("Part B", "margin-top:4pt", "Write each number in the correct box.") + S.html(k, true) +
         part("Part C", "margin-top:8pt", "Finish each tree. Then write the product of primes.") + treeCols(fin, k, 4, 2, "0.3in"), ex2);
  const A3 = ns2a_L3(ctx), B3 = ns2b_L3(ctx), C3 = ns2c_L3(ctx);
  const boxes = { a: A3.b, b: A3.g, c: B3.a, d: B3.h, e: C3.c, f: C3.h, g: C3.a };
  recBoxes(ctx, 3, boxes, "abcdefg");
  const w1 = ctx.one(COMPS.filter(n => n % 2 && n > 20 && n < 60), n => `p3b:${n}`), w2 = ctx.one(range(12, 60).filter(n => primeFactors(n).length === 3), n => `find:${n}`);
  const wp = factorPairs(w1).filter(([x]) => x > 1)[0];
  const ex3 = [exParts([["", `<b>${w1}</b> = ${wp[0]} × ${wp[1]}, so ${w1} is <b>composite</b>.`], ["", `${prodText(w2)} = <b>${w2}</b>`]]), `${w1} = ${wp[0]} × ${wp[1]}, so composite; ${prodText(w2)} = ${w2}`];
  const s3 = sheet(ctx, 3, t, "Mixed review", "Read each box.",
    k => cells([..."abcdefg"].map(l => [l, boxes[l].html(k)]), ["minmax(0,0.9fr)", "minmax(0,0.9fr)", "minmax(0,0.8fr)", "minmax(0,1.4fr)"]), ex3, "padding-bottom:0.2in");
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "5.NS.2", strand: "NS", title: "Prime and Composite Review", parent: ["5.NS.2.a", "5.NS.2.b", "5.NS.2.c"],
  levels: ["Mixed review: arrays, factors, trees", "Mixed review: pairs, sorting, trees", "Mixed review: up to 100"], build: buildNS2 });

// ============================================================================================
// ce_common.js — shared tools for the Computation and Estimation strand (5.CE.1 – 5.CE.4):
// number formatting, rounding, names for word problems, the word-problem cell, and record helpers.
// Every problem records a `chk` (the math in plain form) so verify.js can recompute it on its own.
// ============================================================================================

/** Whole number with commas from 1,000 up: 4512 -> "4,512". */
const fmt = n => { const s = String(Math.abs(n)); return (n < 0 ? "−" : "") + (s.length > 3 ? s.replace(/\B(?=(\d{3})+(?!\d))/g, ",") : s); };
const ndig = n => String(Math.abs(n)).length;
/** Round to a place (10, 100, 1000, ...). Halves round up. */
const roundTo = (n, place) => Math.floor((n + place / 2) / place) * place;
/** The greatest place of a whole number: 487 -> 100, 62 -> 10. */
const leadPlace = n => 10 ** (ndig(n) - 1);
const PLACE = { 10: "ten", 100: "hundred", 1000: "thousand", 10000: "ten thousand" };
/** Money from a Q or number of cents: "$12.50". */
const money = v => "$" + decStr(Q.from(v), 2);
/** Decimal text from a Q (no padding). */
const dtxt = v => decStr(Q.from(v));
/** A decimal Q from text "3.25". */
const dq = s => decValue(s);
/** Number of decimal places of a terminating Q. */
const dplaces = v => { v = Q.from(v); let p = 0; while (v.mul(10 ** p).d !== 1) p++; return p; };
/** Digits of a decimal not counting leading zeros or the point: 0.08 -> 1, 3.28 -> 3, 0.156 -> 3, 14 -> 2. */
const sigDigits = v => { const s = dtxt(v).replace(".", "").replace(/^0+/, ""); return Math.max(1, s.length); };
/** Digits written, counting a leading 0 before the point: 0.125 -> 4, 2.1 -> 2, 1932 -> 4. */
const writtenDigits = v => dtxt(v).replace(".", "").length;

// ---------------------------------------------------------------- names for word problems
// Short, easy-to-read first names. A sheet never uses the same name twice.
const NAMES = ["Ava", "Ben", "Carlos", "Dana", "Eli", "Fatima", "Grace", "Hugo", "Imani", "Jack", "Kai", "Lena", "Mateo", "Nia",
  "Omar", "Priya", "Quinn", "Rosa", "Sam", "Tia", "Uma", "Victor", "Wes", "Yara", "Zane", "Aiden", "Bella", "Chen", "Diego", "Emma",
  "Finn", "Gia", "Hana", "Ivan", "Jada", "Leo", "Maya", "Noah", "Olivia", "Ravi", "Sofia", "Theo", "Zoe"];
/** A name picker for one sheet. */
function namer(ctx) { const bag = ctx.rng.shuffle(NAMES); let i = 0; return () => bag[i++ % bag.length]; }

// ---------------------------------------------------------------- word-problem cells
/** The body of one word problem: the story, an optional model, an optional "Equation:" line, room to work,
 *  and an answer line with the unit printed after it. On the key the equation and steps show in red. */
function wpBody(key, { text, model = "", eqLine = false, eq = "", unit = "", ans = "", steps = "", answer = true, extra = "", work = true }) {
  return `<div class="wp"><div class="wpt">${text}</div>${model}` +
    (eqLine ? `<div class="wpe"><span>Equation:</span>${blank(key, eq, "wpl")}</div>` : "") +
    `<div class="wpw${work ? "" : " nowork"}">${key && steps ? `<div class="wks">${steps}</div>` : ""}</div>${extra}` +
    (answer ? `<div class="wpa"><span>Answer:</span>${blank(key, ans, "wpal")}<span class="wpu">${unit}</span></div>` : "") + `</div>`;
}
/** Cells for word problems: each cell stretches so the answer line sits at the bottom. */
const wpCells = (items, rows, cols = 2) => cells(items, rows, cols).replace('class="cells"', 'class="cells wpc"');
/** Number the cells 1, 2, 3 … instead of a, b, c … (Levels 1 and 2). */
const numbered = (bodies, q0 = 1) => bodies.map((b, i) => [String(q0 + i), b]);

/** Record items that carry {q, a, note, chk}. */
// Each recorded problem also marks its math as used, so the repeat count in the .md files means something.
const markUsed = (ctx, it) => { if (it.chk) ctx.used.add(`${it.chk.t}:${it.chk.expr}:${it.chk.mode || ""}`); };
const recC = (ctx, lv, items, q0 = 1) => items.forEach((it, i) => { markUsed(ctx, it); ctx.rec(lv, it.n || q0 + i, it.q, it.a, it.note || "", it.chk || null); });
const recL = (ctx, lv, boxes, letters) => [...letters].forEach(l => { markUsed(ctx, boxes[l]); ctx.rec(lv, l, boxes[l].q, boxes[l].a, boxes[l].note || "", boxes[l].chk || null); });

// ---------------------------------------------------------------- checks shared by the CE codes
/** 5.CE.1.b limits on one operation a op b = c (whole numbers). */
function ce1Limits(code, a, o, b, c) {
  need([a, b, c].every(x => Number.isInteger(x) && x >= 0), `${code}: whole numbers only`);
  if (o === "+" || o === "−") need(c <= 99999 && a <= 99999 && b <= 99999, `${code}: sums and differences stay within five digits`);
  if (o === "×") need(c <= 99999 && Math.min(ndig(a), ndig(b)) <= 2 && Math.max(ndig(a), ndig(b)) <= 3, `${code}: factors are at most 2 digits by 3 digits, products at most 5 digits`);
  if (o === "÷") need(ndig(b) <= 2 && ndig(a) <= 4, `${code}: divisors at most 2 digits, dividends at most 4 digits`);
}
const OPS = { "+": (a, b) => a + b, "−": (a, b) => a - b, "×": (a, b) => a * b, "÷": (a, b) => a / b };
/** Apply and check one whole-number step. */
function step(code, a, o, b) { const c = OPS[o](a, b); need(Number.isInteger(c) && c >= 0, `${code}: ${a} ${o} ${b} is not a whole number`); ce1Limits(code, a, o, b, c); return c; }

// ---------------------------------------------------------------- small page pieces
/** A fill-in box for one number (estimates, rounded numbers). */
const nbox = (key, v = "", w = "0.8in") => `<span class="nbox" style="width:${w}">${key ? `<span class="key">${v}</span>` : ""}</span>`;
/** "about" scaffold: 487 + 312 is about [500] + [300] = [800] */
const aboutRow = (key, a, o, b, ra, rb, est, w = "0.8in") =>
  `<span class="nw">${fmt(a)} ${op(o)} ${fmt(b)}</span><span class="abt">is about</span>${nbox(key, fmt(ra), w)}${op(o)}${nbox(key, fmt(rb), w)}${EQ}${nbox(key, fmt(est), w)}`;
/** A row of fill-in boxes joined by operation signs: vals [a, b, c], ops ["+", "="]. Plain strings print as given. */
const boxRow = (key, vals, ops, w = "0.66in") => vals.map((v, i) => (typeof v === "object" ? `<span>${v.t}</span>` : nbox(key, v, w)) + (i < ops.length ? op(ops[i]) : "")).join("");

// ============================================================================================
// 5.CE.1 — whole numbers: estimate, solve, and justify single-step and multistep word problems
// with addition, subtraction, multiplication, and division.
// Limits (VDOE 2023, 5.CE.1.b): sums, differences, and products have at most five digits; factors are
// at most two digits by three digits; divisors have at most two digits; dividends at most four digits.
// 5.CE.1.c: interpret the quotient and remainder (round up, drop it, or the remainder is the answer).
// ============================================================================================

// ---------------------------------------------------------------- story templates
// s: the story (a, b already written with commas), ask: the question, unit: printed after the answer line.
const WP_ADD = [
  { id: "stk", max: 999, unit: "stickers", s: (n, a, b) => `${n[0]} has ${a} stickers. ${n[1]} has ${b} stickers.`, ask: () => "How many stickers do they have in all?" },
  { id: "lib", max: 9999, unit: "books", s: (n, a, b) => `A school library has ${a} books. It gets ${b} new books.`, ask: () => "How many books does the library have now?" },
  { id: "zoo", max: 99999, unit: "people", s: (n, a, b) => `On Saturday, ${a} people visited the zoo. On Sunday, ${b} people visited.`, ask: () => "How many people visited in the two days?" },
  { id: "tix", max: 99999, unit: "tickets", s: (n, a, b) => `A stadium sold ${a} tickets on Friday. It sold ${b} tickets on Saturday.`, ask: () => "How many tickets did it sell in all?" },
  { id: "stp", max: 9999, unit: "steps", s: (n, a, b) => `${n[0]} walked ${a} steps before lunch and ${b} steps after lunch.`, ask: n => `How many steps did ${n[0]} walk in all?` },
  { id: "apl", max: 9999, unit: "apples", s: (n, a, b) => `A farm picked ${a} apples in June. It picked ${b} apples in July.`, ask: () => "How many apples did the farm pick in the two months?" },
  { id: "car", max: 99999, unit: "cars", s: (n, a, b) => `A town has ${a} cars. Next year it will have ${b} more cars.`, ask: () => "How many cars will the town have then?" },
  { id: "snd", max: 9999, unit: "pounds", s: (n, a, b) => `A truck carried ${a} pounds of sand in the morning. It carried ${b} pounds in the afternoon.`, ask: () => "How many pounds of sand did it carry in all?" },
];
const WP_SUB = [
  { id: "pcl", max: 9999, unit: "pencils", s: (n, a, b) => `A school had ${a} pencils. Students used ${b} of them.`, ask: () => "How many pencils are left?" },
  { id: "muf", max: 9999, unit: "muffins", s: (n, a, b) => `A bakery made ${a} muffins. It sold ${b} of them.`, ask: () => "How many muffins were not sold?" },
  { id: "pgs", max: 9999, unit: "pages", s: (n, a, b) => `${n[0]} read ${a} pages this year. ${n[1]} read ${b} pages.`, ask: n => `How many more pages did ${n[0]} read than ${n[1]}?` },
  { id: "sea", max: 99999, unit: "seats", s: (n, a, b) => `A stadium has ${a} seats. ${b} of the seats are full.`, ask: () => "How many seats are empty?" },
  { id: "mil", max: 99999, unit: "miles", s: (n, a, b) => `A plane flew ${a} miles in March. It flew ${b} miles in April.`, ask: () => "How many more miles did it fly in March?" },
  { id: "tre", max: 99999, unit: "trees", s: (n, a, b) => `A city wants to plant ${a} trees. So far it has planted ${b} trees.`, ask: () => "How many more trees does it need to plant?" },
  { id: "pts", max: 9999, unit: "points", s: (n, a, b) => `${n[0]} needs ${a} points to win a game. ${n[0]} has ${b} points.`, ask: n => `How many more points does ${n[0]} need?` },
  { id: "can", max: 99999, unit: "cans", s: (n, a, b) => `A food bank had ${a} cans of soup. It gave away ${b} cans.`, ask: () => "How many cans are left?" },
];
// a = how many in each group, b = how many groups
const WP_MUL = [
  { id: "cry", aMax: 99, bMax: 99, unit: "crayons", s: (n, a, b) => `Each box holds ${a} crayons. A teacher buys ${b} boxes.`, ask: () => "How many crayons is that?" },
  { id: "row", aMax: 40, bMax: 40, unit: "seats", s: (n, a, b) => `A movie theater has ${b} rows. Each row has ${a} seats.`, ask: () => "How many seats are there in all?" },
  { id: "crn", aMax: 999, bMax: 99, unit: "plants", s: (n, a, b) => `A farmer plants ${b} rows of corn. Each row has ${a} plants.`, ask: () => "How many corn plants are there?" },
  { id: "trn", aMax: 999, bMax: 31, unit: "miles", s: (n, a, b) => `A train travels ${a} miles each day.`, ask: (n, a, b) => `How many miles does it travel in ${b} days?` },
  { id: "prn", aMax: 999, bMax: 24, unit: "pages", s: (n, a, b) => `A printer prints ${a} pages each hour.`, ask: (n, a, b) => `How many pages does it print in ${b} hours?` },
  { id: "ern", aMax: 60, bMax: 52, unit: "dollars", s: (n, a, b) => `${n[0]} earns ${a} dollars each week.`, ask: (n, a, b) => `How many dollars does ${n[0]} earn in ${b} weeks?` },
  { id: "ppr", aMax: 500, bMax: 99, unit: "sheets", s: (n, a, b) => `A school orders ${b} packs of paper. Each pack has ${a} sheets.`, ask: () => "How many sheets of paper is that?" },
  { id: "bus", aMax: 72, bMax: 40, unit: "students", s: (n, a, b) => `A bus can hold ${a} students.`, ask: (n, a, b) => `How many students can ${b} buses hold?` },
];
// a = the total, b = the divisor. kind "g": b is the group size (answer = groups); "s": b is the number of groups.
const WP_DIV = [
  { id: "ck", kind: "g", bs: range(2, 24), max: 9999, unit: "bags", s: (n, a, b) => `A baker puts ${a} cookies into bags. Each bag holds ${b} cookies.`, ask: () => "How many bags does the baker fill?" },
  { id: "egg", kind: "g", bs: [6, 12, 18, 24, 30], max: 9999, unit: "cartons", s: (n, a, b) => `A farm packs ${a} eggs into cartons. Each carton holds ${b} eggs.`, ask: () => "How many cartons does the farm fill?" },
  { id: "org", kind: "g", bs: range(10, 60), max: 9999, unit: "crates", s: (n, a, b) => `A store packs ${a} oranges into crates. Each crate holds ${b} oranges.`, ask: () => "How many crates does the store fill?" },
  { id: "tm", kind: "g", bs: range(9, 15), max: 999, unit: "teams", s: (n, a, b) => `${a} players sign up for soccer. Each team has ${b} players.`, ask: () => "How many teams are there?" },
  { id: "stk", kind: "s", bs: range(2, 30), max: 9999, unit: "stickers", s: (n, a, b) => `${a} stickers are shared equally by ${b} students.`, ask: () => "How many stickers does each student get?" },
  { id: "pcl", kind: "s", bs: range(2, 40), max: 9999, unit: "pencils", s: (n, a, b) => `A school buys ${a} pencils for ${b} classes. Each class gets the same number.`, ask: () => "How many pencils does each class get?" },
  { id: "chr", kind: "s", bs: range(2, 40), max: 2000, unit: "chairs", s: (n, a, b) => `${a} chairs are set up in ${b} equal rows.`, ask: () => "How many chairs are in each row?" },
  { id: "bks", kind: "s", bs: range(2, 60), max: 9999, unit: "books", s: (n, a, b) => `A library puts ${a} books on ${b} shelves. Each shelf holds the same number of books.`, ask: () => "How many books are on each shelf?" },
];
// remainders: what the story needs
const WP_UP = [
  { id: "van", unit: "vans", s: (n, a, b) => `${a} students are going on a field trip. Each van holds ${b} students.`, ask: () => "How many vans are needed?" },
  { id: "tbl", unit: "tables", s: (n, a, b) => `${a} people are coming to a party. Each table seats ${b} people.`, ask: () => "How many tables are needed?" },
  { id: "box", unit: "boxes", s: (n, a, b) => `A teacher needs ${a} cupcakes. Cupcakes come in boxes of ${b}.`, ask: () => "How many boxes must the teacher buy?" },
  { id: "tnt", unit: "tents", s: (n, a, b) => `${a} campers will sleep in tents. Each tent holds ${b} campers.`, ask: () => "How many tents do they need?" },
  { id: "day", unit: "days", s: (n, a, b) => `A class has ${a} pages to read. It reads ${b} pages each day.`, ask: () => "How many days will it take?" },
];
const WP_DROP = [
  { id: "brc", unit: "bracelets", s: (n, a, b) => `${n[0]} has ${a} beads. Each bracelet uses ${b} beads.`, ask: n => `How many bracelets can ${n[0]} make?` },
  { id: "cak", unit: "cakes", s: (n, a, b) => `A baker has ${a} eggs. Each cake needs ${b} eggs.`, ask: () => "How many cakes can the baker make?" },
  { id: "bk", unit: "books", s: (n, a, b) => `${n[0]} has ${a} dollars. Each book costs ${b} dollars.`, ask: n => `How many books can ${n[0]} buy?` },
  { id: "bun", unit: "bunches", s: (n, a, b) => `A farmer has ${a} flowers. Each bunch has ${b} flowers.`, ask: () => "How many full bunches can the farmer make?" },
  { id: "tea", unit: "teams", s: (n, a, b) => `${a} players sign up for a game. Each team needs ${b} players.`, ask: () => "How many full teams can they make?" },
];
const WP_REM = [
  { id: "mrb", unit: "marbles", s: (n, a, b) => `${n[0]} shares ${a} marbles equally among ${b} friends.`, ask: () => "How many marbles are left over?" },
  { id: "crd", unit: "cards", s: (n, a, b) => `${a} cards are dealt equally to ${b} players.`, ask: () => "How many cards are left over?" },
  { id: "pck", unit: "pencils", s: (n, a, b) => `A teacher puts ${a} pencils into packs of ${b}.`, ask: () => "How many pencils are left over?" },
  { id: "apb", unit: "apples", s: (n, a, b) => `A farmer puts ${a} apples into bags of ${b}.`, ask: () => "How many apples are left over?" },
];
// quotient and remainder both asked (5.CE.1.c Level 1)
const WP_QR = [
  { id: "cr", s: (n, a, b) => `${a} crayons are shared equally by ${b} students.`, ask: () => "How many crayons does each student get? How many are left over?", u: "crayons", each: "Each student gets" },
  { id: "bl", s: (n, a, b) => `${n[0]} puts ${a} blocks into ${b} equal stacks.`, ask: () => "How many blocks are in each stack? How many are left over?", u: "blocks", each: "Each stack has" },
  { id: "sd", s: (n, a, b) => `A gardener plants ${a} seeds in ${b} equal rows.`, ask: () => "How many seeds are in each row? How many are left over?", u: "seeds", each: "Each row has" },
  { id: "bk", s: (n, a, b) => `${a} books are put on ${b} shelves. Each shelf gets the same number.`, ask: () => "How many books are on each shelf? How many are left over?", u: "books", each: "Each shelf has" },
  { id: "gm", s: (n, a, b) => `${a} game pieces are shared equally by ${b} players.`, ask: () => "How many pieces does each player get? How many are left over?", u: "pieces", each: "Each player gets" },
  { id: "pz", s: (n, a, b) => `${n[0]} has ${a} puzzle pieces to sort into ${b} equal piles.`, ask: () => "How many pieces are in each pile? How many are left over?", u: "pieces", each: "Each pile has" },
];

/** Pick a template that fits the numbers and was not used on this sheet. */
function pickT(ctx, list, fits, usedSet) {
  const ok = list.filter(t => fits(t) && !usedSet.has(t.id));
  need(ok.length, `${ctx.code}: no story fits`); const t = ctx.rng.pick(ok); usedSet.add(t.id); return t;
}
const qtext = (s, ask) => `${s} ${ask}`;
const aboutQ = ask => "About " + ask.charAt(0).toLowerCase() + ask.slice(1);
const PB = "padding-bottom:0.2in";   // cells run to the bottom of the page box
const ROWS3 = ["minmax(0,1fr)", "minmax(0,1fr)", "minmax(0,1fr)"], ROWS2 = ["minmax(0,1fr)", "minmax(0,1fr)"];

// ---------------------------------------------------------------- one-step word problems (5.CE.1.b)
/** A one-step word problem item. o: "+", "−", "×", "÷". */
function wp1(ctx, names, t, a, o, b, eqLine = true) {
  const c = step(ctx.code, a, o, b);
  const story = t.s(names, fmt(a), fmt(b)), ask = t.ask(names, fmt(a), fmt(b));
  const eq = `${fmt(a)} ${o} ${fmt(b)} = ${fmt(c)}`;
  return { q: qtext(story, ask), a: `${fmt(c)} ${t.unit}`, note: eq, chk: { t: "calc", expr: `${a} ${o} ${b}` }, ans: c,
    html: key => wpBody(key, { text: qtext(story, `<b>${ask}</b>`), eqLine, eq, unit: t.unit, ans: fmt(c), steps: eqLine ? "" : eq }) };
}
const rnd = (ctx, lo, hi) => ctx.rng.int(lo, hi);
/** a + b with at least one regrouping, a has da digits and b has db digits (sum ≤ 99,999). */
function addPair(ctx, da, db) {
  for (let t = 0; t < 400; t++) {
    const a = rnd(ctx, 10 ** (da - 1), 10 ** da - 1), b = rnd(ctx, 10 ** (db - 1), 10 ** db - 1);
    if (a + b > 99999 || a % 10 === 0 || b % 10 === 0) continue;
    if ((a % 10) + (b % 10) < 10 && (Math.floor(a / 10) % 10) + (Math.floor(b / 10) % 10) < 10) continue;   // regroup at least once
    return [a, b];
  }
  need(false, "addPair");
}
/** a − b with regrouping; zeros: a has a zero in the tens and ones (like 6,005 or 4,030). */
function subPair(ctx, da, db, zeros = false) {
  for (let t = 0; t < 400; t++) {
    let a = rnd(ctx, 10 ** (da - 1), 10 ** da - 1);
    if (zeros) { const lead = Math.floor(a / 100) * 100; a = lead + ctx.rng.pick([0, 0, 5, 3, 7]); if (a % 100 === 0) a += 0; }
    const b = rnd(ctx, 10 ** (db - 1), 10 ** db - 1);
    if (b >= a || b % 10 === 0) continue;
    if (!zeros && (a % 10) >= (b % 10)) continue;   // regroup in the ones
    if (zeros && Math.floor(a / 10) % 10 !== 0) continue;
    return [a, b];
  }
  need(false, "subPair");
}
function ce1b_L1(ctx) {
  const N = namer(ctx), used = new Set(), items = [];
  const plan = [["+", 3, 3], ["−", 3, 3], ["+", 4, 3], ["−", 4, 4], ["+", 5, 4], ["−", 4, 3, true]];
  for (const [o, da, db, z] of plan) {
    const [a, b] = o === "+" ? addPair(ctx, da, db) : subPair(ctx, da, db, z);
    const t = pickT(ctx, o === "+" ? WP_ADD : WP_SUB, t => t.max >= Math.max(a, b), used);
    items.push(wp1(ctx, [N(), N()], t, a, o, b));
  }
  return items;
}
/** product a × b: a has da digits (each group), b has db digits (groups). */
function mulPair(ctx, da, db, t) {
  for (let k = 0; k < 400; k++) {
    const a = rnd(ctx, Math.max(10 ** (da - 1), da === 1 ? 3 : 0), Math.min(10 ** da - 1, t.aMax)), b = rnd(ctx, Math.max(10 ** (db - 1), db === 1 ? 3 : 0), Math.min(10 ** db - 1, t.bMax));
    if (a % 10 === 0 || b % 10 === 0 || a * b > 99999 || b < 3) continue;
    return [a, b];
  }
  need(false, "mulPair");
}
/** dividend = divisor × quotient; dd: digits in the dividend, dv: digits in the divisor. */
function divPair(ctx, dd, dv, t) {
  for (let k = 0; k < 600; k++) {
    const bs = t.bs.filter(b => ndig(b) === dv && b > 2); if (!bs.length) return null;
    const b = ctx.rng.pick(bs), lo = Math.ceil(10 ** (dd - 1) / b), hi = Math.floor(Math.min(10 ** dd - 1, t.max) / b);
    if (hi < lo) continue;
    const q = rnd(ctx, lo, hi); if (q % 10 === 0 || q < 11) continue;
    return [b * q, b];
  }
  return null;
}
function ce1b_L2(ctx) {
  const N = namer(ctx), used = new Set(), items = [];
  for (const [da, db] of [[2, 1], [2, 2], [3, 2]]) {
    const t = pickT(ctx, WP_MUL, t => t.aMax >= 10 ** (da - 1) * 2 && t.bMax >= (db === 1 ? 5 : 15), used);
    const [a, b] = mulPair(ctx, da, db, t); items.push(wp1(ctx, [N()], t, a, "×", b));
  }
  for (const [dd, dv] of [[3, 1], [4, 1], [4, 2]]) {
    let pair = null, t = null;
    for (let k = 0; k < 40 && !pair; k++) { t = ctx.rng.pick(WP_DIV.filter(x => !used.has(x.id))); pair = divPair(ctx, dd, dv, t); }
    need(pair, "5.CE.1.b: no division story fits"); used.add(t.id);
    items.push(wp1(ctx, [N()], t, pair[0], "÷", pair[1]));
  }
  return items;
}

// ---------------------------------------------------------------- multistep (5.CE.1.b Level 3)
// Each returns {story, ask, unit, expr (for the checker), steps [[a, op, b], ...] applied in order, ans}.
const WP_MULTI = [
  { id: "packs", gen(ctx, n) { const p = rnd(ctx, 4, 24), c = rnd(ctx, 12, 48), tot = p * c, g = rnd(ctx, 11, Math.floor(tot / 2));
      return { story: `${n[0]} buys ${p} packs of cards. Each pack has ${c} cards. ${n[0]} gives away ${fmt(g)} cards.`, ask: `How many cards does ${n[0]} have now?`, unit: "cards",
        expr: `${p} × ${c} − ${g}`, steps: [[p, "×", c], ["#", "−", g]] }; } },
  { id: "buses", gen(ctx, n) { const b = ctx.rng.pick([24, 30, 36, 40, 44, 48]), k = rnd(ctx, 6, 14), tot = b * k, x = rnd(ctx, Math.floor(tot * 0.35), Math.floor(tot * 0.6));
      return { story: `There are ${fmt(x)} fourth graders and ${fmt(tot - x)} fifth graders. They ride buses that hold ${b} students each. Every bus is full.`, ask: "How many buses do they use?", unit: "buses",
        expr: `(${x} + ${tot - x}) ÷ ${b}`, steps: [[x, "+", tot - x], ["#", "÷", b]] }; } },
  { id: "shirts", gen(ctx, n) { const k = rnd(ctx, 3, 9), c = rnd(ctx, 12, 39), m = k * c + rnd(ctx, 15, 160);
      return { story: `${n[0]} has ${fmt(m)} dollars. ${n[0]} buys ${k} shirts. Each shirt costs ${c} dollars.`, ask: `How many dollars does ${n[0]} have left?`, unit: "dollars",
        expr: `${m} − ${k} × ${c}`, steps: [[k, "×", c], [m, "−", "#"]] }; } },
  { id: "rows", gen(ctx, n) { const r1 = rnd(ctx, 12, 36), a = rnd(ctx, 14, 48), r2 = rnd(ctx, 12, 36), b = rnd(ctx, 14, 48);
      return { story: `A farm has ${r1} rows of corn with ${a} plants in each row. It also has ${r2} rows of beans with ${b} plants in each row.`, ask: "How many plants are there in all?", unit: "plants",
        expr: `${r1} × ${a} + ${r2} × ${b}`, steps: [[r1, "×", a], [r2, "×", b], ["#1", "+", "#2"]] }; } },
  { id: "cans", gen(ctx, n) { const a = rnd(ctx, 1200, 4800), b = rnd(ctx, 1200, 4800), g = roundTo(a + b, 1000) + rnd(ctx, 2, 6) * 1000;
      return { story: `A school wants to collect ${fmt(g)} cans of food. Grade 4 collects ${fmt(a)} cans. Grade 5 collects ${fmt(b)} cans.`, ask: "How many more cans does the school need?", unit: "cans",
        expr: `${g} − (${a} + ${b})`, steps: [[a, "+", b], [g, "−", "#"]] }; } },
  { id: "groups", gen(ctx, n) { const c = rnd(ctx, 4, 12), per = rnd(ctx, 11, 28), tot = c * per, a = rnd(ctx, Math.floor(tot * 0.5), tot - 10);
      return { story: `${fmt(a)} students are at the science museum. ${tot - a} more students join them. Then they split into ${c} equal groups.`, ask: "How many students are in each group?", unit: "students",
        expr: `(${a} + ${tot - a}) ÷ ${c}`, steps: [[a, "+", tot - a], ["#", "÷", c]] }; } },
  { id: "rolls", gen(ctx, n) { const a = rnd(ctx, 125, 480), d = rnd(ctx, 5, 14), s = rnd(ctx, Math.floor(a * d * 0.5), a * d - 40);
      return { story: `A bakery makes ${a} rolls each day for ${d} days. It sells ${fmt(s)} of the rolls.`, ask: "How many rolls are left?", unit: "rolls",
        expr: `${a} × ${d} − ${s}`, steps: [[a, "×", d], ["#", "−", s]] }; } },
  { id: "pens", gen(ctx, n) { const b = ctx.rng.pick([12, 15, 16, 18, 20, 24, 25]), k = rnd(ctx, 21, 160), rest = b * k, s = rnd(ctx, 112, 2400), a = rest + s;
      return { story: `A store has ${fmt(a)} pens. It sells ${fmt(s)} pens. It packs the rest into boxes of ${b}.`, ask: "How many boxes does it fill?", unit: "boxes",
        expr: `(${a} − ${s}) ÷ ${b}`, steps: [[a, "−", s], ["#", "÷", b]] }; } },
];
/** Run a multistep plan with checks. "#" is the last result; "#1", "#2" are earlier results. */
function runSteps(ctx, steps) {
  const res = [], lines = [];
  const val = x => (x === "#" ? res[res.length - 1] : typeof x === "string" && x[0] === "#" ? res[+x.slice(1) - 1] : x);
  for (const [a, o, b] of steps) { const A = val(a), B = val(b), C = step(ctx.code, A, o, B); res.push(C); lines.push(`${fmt(A)} ${o} ${fmt(B)} = ${fmt(C)}`); }
  return { ans: res[res.length - 1], lines };
}
function wpMulti(ctx, names, t) {
  const g = t.gen(ctx, names), r = runSteps(ctx, g.steps);
  return { q: `${g.story} ${g.ask}`, a: `${fmt(r.ans)} ${g.unit}`, note: r.lines.join("; "), chk: { t: "calc", expr: g.expr }, id: t.id,
    html: key => wpBody(key, { text: `${g.story} <b>${g.ask}</b>`, unit: g.unit, ans: fmt(r.ans), steps: r.lines.map(l => `<div>${l}</div>`).join("") }) };
}
function ce1b_L3(ctx) {
  const N = namer(ctx), ts = ctx.rng.shuffle(WP_MULTI).slice(0, 6);
  // easier plans first: add-then-something, then multiply-then-subtract, then two products
  const order = ["packs", "cans", "groups", "shirts", "rolls", "buses", "pens", "rows"];
  ts.sort((x, y) => order.indexOf(x.id) - order.indexOf(y.id));
  return ts.map(t => wpMulti(ctx, [N()], t));
}
function exWord(story, eq, ans) {
  return [`<span class="wpx">${story}</span><span class="nw"><span class="small">Equation:</span>${eq}</span><span class="nw"><span class="small">Answer:</span><b>${ans}</b></span>`, `${story} Equation: ${eq}. Answer: ${ans}`];
}
function buildCE1b(ctx) {
  const t = "Whole Number Word Problems";
  const L1 = ce1b_L1(ctx); recC(ctx, 1, L1);
  const [ea, eb] = addPair(ctx, 4, 3);
  const s1 = sheet(ctx, 1, t, "Add and subtract", "Read each problem. Write an equation. Solve it. Write the answer with the label.",
    k => wpCells(numbered(L1.map(it => it.html(k))), ROWS3),
    exWord(`A shop sold ${fmt(ea)} hats in May and ${fmt(eb)} hats in June. How many hats did it sell?`, `${fmt(ea)} + ${fmt(eb)} = ${fmt(ea + eb)}`, `${fmt(ea + eb)} hats`), PB);
  const L2 = ce1b_L2(ctx); recC(ctx, 2, L2);
  const em = rnd(ctx, 13, 48), en = rnd(ctx, 13, 29);
  const s2 = sheet(ctx, 2, t, "Multiply and divide", "Read each problem. Write an equation. Solve it. Write the answer with the label.",
    k => wpCells(numbered(L2.map(it => it.html(k))), ROWS3),
    exWord(`A box has ${em} markers. How many markers are in ${en} boxes?`, `${em} × ${en} = ${fmt(em * en)}`, `${fmt(em * en)} markers`), PB);
  ce1Limits(ctx.code, em, "×", en, em * en);
  const L3 = ce1b_L3(ctx); recC(ctx, 3, L3.map((it, i) => Object.assign(it, { n: "abcdef"[i] })));
  const xp = rnd(ctx, 3, 8), xc = rnd(ctx, 14, 36), xg = rnd(ctx, 11, xp * xc - 20);
  const ex3 = [`<span class="wpx">${xp} boxes of ${xc} pens. ${xg} pens are given away. How many are left?</span><span class="nw">${xp} × ${xc} = ${xp * xc}</span><span class="nw">${xp * xc} − ${xg} = <b>${xp * xc - xg}</b></span>`,
    `${xp} boxes of ${xc} pens, ${xg} given away: ${xp} × ${xc} = ${xp * xc}; ${xp * xc} − ${xg} = ${xp * xc - xg}`];
  const s3 = sheet(ctx, 3, t, "Two steps", "Each problem takes two steps. Show both steps. Write the answer with the label.",
    k => wpCells(L3.map((it, i) => ["abcdef"[i], it.html(k)]), ROWS3), ex3, PB);
  Object.assign(ctx.examples, { 1: `${fmt(ea)} + ${fmt(eb)} = ${fmt(ea + eb)} hats`, 2: `${em} × ${en} = ${fmt(em * en)} markers` });
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "5.CE.1.b", strand: "CE", title: "Whole Number Word Problems", levels: ["Add and subtract", "Multiply and divide", "Two steps"], build: buildCE1b });

// ================================================================ 5.CE.1.a  estimate in context
/** A number with `d` digits that does not sit exactly on, or halfway to, the rounding place. */
function estNum(ctx, d, place) {
  for (let k = 0; k < 400; k++) {
    const n = rnd(ctx, 10 ** (d - 1) + 1, 10 ** d - 1), r = n % place;
    if (r === 0 || r === place / 2 || roundTo(n, place) === 0 || n % 10 === 0) continue;
    if (roundTo(n, place) >= 10 ** d || roundTo(n, leadPlace(n)) >= 10 ** d) continue;   // rounding keeps the same number of digits
    return n;
  }
  need(false, "estNum");
}
/** Round-then-compute estimate for a op b; ra/rb: the place each number rounds to ("lead" = greatest place). */
function estPair(ctx, a, o, b, pa, pb) {
  const place = (n, p) => (p === "lead" ? leadPlace(n) : p), ra = roundTo(a, place(a, pa)), rb = roundTo(b, place(b, pb));
  need(ra > 0 && rb > 0, "estimate: a number rounds to 0");
  const e = OPS[o](ra, rb); need(Number.isInteger(e) && e > 0, `${ctx.code}: estimate ${ra} ${o} ${rb}`);
  ce1Limits(ctx.code, a, o, b, Math.round(OPS[o](a, b)));
  return { ra, rb, e, chk: { t: "est", expr: `${a} ${o} ${b}`, use: `${ra} ${o} ${rb}`, round: [pa, pb] } };
}
/** Compatible numbers for a ÷ b: the nearest "basic fact × 10, 100, or 1,000" (the divisor is rounded to a ten when it has 2 digits). */
function compat(a, b) {
  const db = b < 10 ? b : roundTo(b, 10), cands = [];
  for (let f = 1; f <= 9; f++) for (const p of [10, 100, 1000]) cands.push(db * f * p);
  const dist = c => Math.abs(c - a), best = cands.slice().sort((x, y) => dist(x) - dist(y));
  return { da: best[0], db, unique: dist(best[0]) < dist(best[1]), q: best[0] / db };
}
function compatPick(ctx, dd, b) {
  for (let k = 0; k < 600; k++) {
    const a = rnd(ctx, 10 ** (dd - 1), 10 ** dd - 1), c = compat(a, b);
    if (!c.unique || c.da === a || a % b === 0 || a % 10 === 0 || Math.abs(c.da - a) > 0.12 * a || c.q < 10 || ndig(c.da) !== ndig(a)) continue;
    if (Math.abs(c.da - a) < 3) continue;                   // the change should be visible
    return { a, ...c };
  }
  need(false, "compatPick");
}
/** Rounding to the greatest place moves the number by 20% or less (so the estimate stays useful). */
const leadOK = n => Math.abs(roundTo(n, leadPlace(n)) - n) <= 0.2 * n;
const placeWord = p => (p === "lead" ? "its greatest place" : `the nearest ${PLACE[p]}`);
function estRowItem(ctx, a, o, b, pa, pb) {
  const E = estPair(ctx, a, o, b, pa, pb);
  return { q: `Estimate ${fmt(a)} ${o} ${fmt(b)} (round to ${pa === pb ? placeWord(pa) : `${placeWord(pa)} and ${placeWord(pb)}`})`, a: fmt(E.e), note: `${fmt(E.ra)} ${o} ${fmt(E.rb)} = ${fmt(E.e)}`, chk: E.chk,
    html: (key, qn) => `<div class="er erc"><div class="row">${qs(qn)}${aboutRow(key, a, o, b, E.ra, E.rb, E.e)}</div></div>` };
}
function compatRowItem(ctx, dd, b) {
  const c = compatPick(ctx, dd, b), two = b >= 10;
  const right = key => `${nbox(key, fmt(c.da))}${op("÷")}${two ? nbox(key, fmt(c.db), "0.6in") : `<span>${b}</span>`}${EQ}${nbox(key, fmt(c.q))}`;
  return { q: `Estimate ${fmt(c.a)} ÷ ${b} with compatible numbers`, a: fmt(c.q), note: `${fmt(c.da)} ÷ ${c.db} = ${fmt(c.q)}`,
    chk: { t: "est", expr: `${c.a} ÷ ${b}`, use: `${c.da} ÷ ${c.db}`, round: ["compat", two ? 10 : "same"] },
    html: (key, qn) => `<div class="er erc"><div class="row">${qs(qn)}<span class="nw">${fmt(c.a)} ${op("÷")} ${b}</span><span class="abt">is about</span>${right(key)}</div></div>`, c };
}
/** An estimate word problem in a full-width cell. */
function estWP(ctx, names, t, a, o, b, pa, pb, roundLine, wide = false) {
  const E = estPair(ctx, a, o, b, pa, pb), story = t.s(names, fmt(a), fmt(b)), ask = aboutQ(t.ask(names, fmt(a), fmt(b)));
  return { q: `${story} ${ask} (${roundLine})`, a: `about ${fmt(E.e)} ${t.unit}`, note: `${fmt(E.ra)} ${o} ${fmt(E.rb)} = ${fmt(E.e)}`, chk: E.chk,
    html: key => wpBody(key, { text: `${story} <b>${ask}</b>`, unit: t.unit, ans: fmt(E.e), work: false,
      extra: wide ? `<div class="row"><span class="small">${roundLine}:</span>${boxRow(key, [fmt(E.ra), fmt(E.rb), fmt(E.e)], [o, "="], "0.8in")}</div>`
                  : `<div class="small">${roundLine}:</div><div class="row">${boxRow(key, [fmt(E.ra), fmt(E.rb), fmt(E.e)], [o, "="], "0.72in")}</div>` }).replace('<span>Answer:</span>', '<span>Answer: about</span>') };
}
function estWPdiv(ctx, names, t, dd, b, wide = false) {
  const c = compatPick(ctx, dd, b), story = t.s(names, fmt(c.a), fmt(b)), ask = aboutQ(t.ask(names, fmt(c.a), fmt(b)));
  return { q: `${story} ${ask} (compatible numbers)`, a: `about ${fmt(c.q)} ${t.unit}`, note: `${fmt(c.da)} ÷ ${c.db} = ${fmt(c.q)}`,
    chk: { t: "est", expr: `${c.a} ÷ ${b}`, use: `${c.da} ÷ ${c.db}`, round: ["compat", b >= 10 ? 10 : "same"] },
    html: key => wpBody(key, { text: `${story} <b>${ask}</b>`, unit: t.unit, ans: fmt(c.q), work: false,
      extra: wide ? `<div class="row"><span class="small">Use compatible numbers:</span>${boxRow(key, [fmt(c.da), b >= 10 ? fmt(c.db) : { t: b }, fmt(c.q)], ["÷", "="], "0.8in")}</div>`
                  : `<div class="small">Use compatible numbers:</div><div class="row">${boxRow(key, [fmt(c.da), b >= 10 ? fmt(c.db) : { t: b }, fmt(c.q)], ["÷", "="], "0.72in")}</div>` }).replace('<span>Answer:</span>', '<span>Answer: about</span>') };
}
function ce1a_L1(ctx) {
  const A = [];
  for (const o of ["+", "+", "−", "−"]) {
    for (let k = 0; k < 200; k++) {
      const a = estNum(ctx, 3, 100), b = estNum(ctx, 3, 100);
      if (o === "−" && roundTo(a, 100) <= roundTo(b, 100)) continue;
      if (o === "+" && a + b > 999 * 2) continue;
      A.push(estRowItem(ctx, a, o, b, 100, 100)); break;
    }
  }
  const N = namer(ctx), used = new Set();
  const plan = [["+", 4, 3, 100], ["−", 4, 4, 100], ["+", 4, 4, 1000]];
  const B = plan.map(([o, da, db, p]) => {
    for (let k = 0; k < 200; k++) {
      const a = estNum(ctx, da, p), b = estNum(ctx, db, p);
      if (o === "−" && roundTo(a, p) <= roundTo(b, p)) continue;
      const t = pickT(ctx, o === "+" ? WP_ADD : WP_SUB, t => t.max >= Math.max(a, b), used);
      return estWP(ctx, [N(), N()], t, a, o, b, p, p, `Round to the nearest ${PLACE[p]}`, true);
    }
    need(false, "ce1a_L1");
  });
  need(A.length === 4, "ce1a_L1 part A");
  return { A, B };
}
function ce1a_L2(ctx) {
  const A = [[2, 1], [3, 1], [2, 2]].map(([da, db]) => {
    for (let k = 0; k < 200; k++) {
      const a = estNum(ctx, da, leadPlace(10 ** (da - 1))), b = db === 1 ? rnd(ctx, 3, 9) : estNum(ctx, 2, 10);
      if (!leadOK(a) || !leadOK(b)) continue;
      return estRowItem(ctx, a, "×", b, "lead", "lead");
    }
  });
  const B = [[3, rnd(ctx, 3, 9)], [4, rnd(ctx, 3, 9)], [4, rnd(ctx, 21, 89)]].map(([dd, b]) => compatRowItem(ctx, dd, b % 10 === 0 ? b + 1 : b));
  const N = namer(ctx), used = new Set();
  const tm = pickT(ctx, WP_MUL, t => t.aMax >= 100 && t.bMax >= 12, used);
  let m = null;
  for (let k = 0; k < 200 && !m; k++) { const a = estNum(ctx, 3, 100), b = estNum(ctx, 2, 10); if (a <= tm.aMax && b <= tm.bMax && b >= 12 && leadOK(a) && leadOK(b)) m = estWP(ctx, [N()], tm, a, "×", b, "lead", "lead", "Round each number to its greatest place", true); }
  need(m, "ce1a_L2 product story");
  const td = pickT(ctx, WP_DIV, t => t.max >= 9999 && t.bs.some(b => b >= 3 && b <= 9), used);
  const d = estWPdiv(ctx, [N()], td, 4, ctx.rng.pick(td.bs.filter(b => b >= 3 && b <= 9)), true);
  return { A, B, C: [m, d] };
}
function ce1a_L3(ctx) {
  const out = {}, N = namer(ctx);
  // a: best estimate (nearest thousand)
  let a1, b1; for (let k = 0; k < 300; k++) { a1 = estNum(ctx, 4, 1000); b1 = estNum(ctx, 4, 1000); const e = roundTo(a1, 1000) + roundTo(b1, 1000); if (e < 10000 && Math.abs(e - (a1 + b1)) < 400) break; }
  const ea = roundTo(a1, 1000) + roundTo(b1, 1000), chA = [ea - 1000, ea, ea + 1000];
  out.a = { q: `Circle the best estimate: ${fmt(a1)} + ${fmt(b1)} is about ${chA.map(fmt).join(" / ")}`, a: fmt(ea), note: `${fmt(roundTo(a1, 1000))} + ${fmt(roundTo(b1, 1000))} = ${fmt(ea)}`,
    chk: { t: "best", expr: `${a1} + ${b1}`, choices: chA },
    html: k => cellbox(k, `Circle the best estimate.`, "", `<div class="row"><span class="nw">${fmt(a1)} ${op("+")} ${fmt(b1)}</span><span class="abt">is about</span></div>${choices(k, chA.map(fmt), 1, "")}`, `Round to thousands: ${fmt(roundTo(a1, 1000))} + ${fmt(roundTo(b1, 1000))} = ${fmt(ea)}`) };
  // b: front-end estimation
  let fa, fb; for (let k = 0; k < 300; k++) { fa = rnd(ctx, 1100, 6899); fb = rnd(ctx, 1100, 2999); if (fa % 1000 > 100 && fb % 1000 > 100 && Math.floor(fa / 1000) + Math.floor(fb / 1000) < 10) break; }
  const ffa = Math.floor(fa / 1000) * 1000, ffb = Math.floor(fb / 1000) * 1000;
  out.b = { q: `Front-end estimate: ${fmt(fa)} + ${fmt(fb)}`, a: fmt(ffa + ffb), note: `${fmt(ffa)} + ${fmt(ffb)} = ${fmt(ffa + ffb)}`,
    chk: { t: "est", expr: `${fa} + ${fb}`, use: `${ffa} + ${ffb}`, round: ["front", "front"] },
    html: k => cellbox(k, `Use front-end estimation. Keep the first digit of each number. Make the other digits zeros.`, "",
      `<div class="row"><span class="nw">${fmt(fa)} ${op("+")} ${fmt(fb)}</span></div><div class="row">${boxRow(k, [fmt(ffa), fmt(ffb), fmt(ffa + ffb)], ["+", "="])}</div>`, "") };
  // c: product story; d: quotient story
  const used = new Set();
  const tm = pickT(ctx, WP_MUL, t => t.aMax >= 100 && t.bMax >= 12, used);
  let pm, pn; for (let k = 0; k < 300; k++) { pm = estNum(ctx, 3, 100); pn = estNum(ctx, 2, 10); if (pm <= tm.aMax && pn <= tm.bMax && pn >= 12 && leadOK(pm) && leadOK(pn)) break; }
  const C = estPair(ctx, pm, "×", pn, "lead", "lead"), cs = tm.s([N()], fmt(pm), fmt(pn)), cq = aboutQ(tm.ask([N()], fmt(pm), fmt(pn)));
  out.c = { q: `${cs} ${cq}`, a: `about ${fmt(C.e)} ${tm.unit}`, note: `${fmt(C.ra)} × ${fmt(C.rb)} = ${fmt(C.e)}`, chk: C.chk,
    html: k => cellbox(k, `${cs} <b>${cq}</b>`, "", `<div class="row">${boxRow(k, [fmt(C.ra), fmt(C.rb), fmt(C.e)], ["×", "="])}</div>`, "") };
  const td = pickT(ctx, WP_DIV, t => t.max >= 9999 && t.bs.some(b => b >= 3 && b <= 9), used);
  const db_ = ctx.rng.pick(td.bs.filter(b => b >= 3 && b <= 9)), D = compatPick(ctx, 4, db_), ds = td.s([N()], fmt(D.a), fmt(db_)), dq_ = aboutQ(td.ask([N()], fmt(D.a), fmt(db_)));
  out.d = { q: `${ds} ${dq_}`, a: `about ${fmt(D.q)} ${td.unit}`, note: `${fmt(D.da)} ÷ ${db_} = ${fmt(D.q)}`, chk: { t: "est", expr: `${D.a} ÷ ${db_}`, use: `${D.da} ÷ ${db_}`, round: ["compat", "same"] },
    html: k => cellbox(k, `${ds} <b>${dq_}</b>`, "", `<div class="row">${boxRow(k, [fmt(D.da), { t: db_ }, fmt(D.q)], ["÷", "="])}</div>`, "") };
  // e: is it reasonable?
  let ra, rb; for (let k = 0; k < 300; k++) { ra = estNum(ctx, 3, 100); rb = estNum(ctx, 2, 10); if (rb > 11 && leadOK(ra) && leadOK(rb) && ra * rb <= 99999) break; }
  const exact = ra * rb, wrongC = ra * (rb % 10) + ra * Math.floor(rb / 10), right = ctx.rng.next() < 0.35, claim = right ? exact : wrongC;
  const RE = estPair(ctx, ra, "×", rb, "lead", "lead"), who = N();
  need(right || wrongC < 0.6 * RE.e, "the wrong answer must be far from the estimate");
  out.e = { q: `${who} says ${fmt(ra)} × ${fmt(rb)} = ${fmt(claim)}. Estimate to check. Is it reasonable?`, a: right ? "Yes" : "No", note: `${fmt(RE.ra)} × ${fmt(RE.rb)} = ${fmt(RE.e)}`,
    chk: { t: "reason", expr: `${ra} × ${rb}`, claim, use: `${RE.ra} × ${RE.rb}`, round: ["lead", "lead"] },
    html: k => cellbox(k, `${who} says <b>${fmt(ra)} × ${fmt(rb)} = ${fmt(claim)}</b>. Estimate to check. Is the answer reasonable?`, "",
      `<div class="row">${boxRow(k, [fmt(RE.ra), fmt(RE.rb), fmt(RE.e)], ["×", "="])}</div><div class="row">${words(k, ["Yes", "No"], right ? 0 : 1)}</div>`,
      right ? `${fmt(claim)} is close to ${fmt(RE.e)}.` : `${fmt(claim)} is far from ${fmt(RE.e)}.`) };
  // f: difference story, nearest thousand, five digits
  const tsub = pickT(ctx, WP_SUB, t => t.max >= 99999, used);
  let sa, sb; for (let k = 0; k < 300; k++) { sa = estNum(ctx, 5, 1000); sb = estNum(ctx, 5, 1000); if (roundTo(sa, 1000) - roundTo(sb, 1000) >= 2000) break; }
  const F = estPair(ctx, sa, "−", sb, 1000, 1000), fs_ = tsub.s([N(), N()], fmt(sa), fmt(sb)), fq = aboutQ(tsub.ask([N(), N()], fmt(sa), fmt(sb)));
  out.f = { q: `${fs_} ${fq} (nearest thousand)`, a: `about ${fmt(F.e)} ${tsub.unit}`, note: `${fmt(F.ra)} − ${fmt(F.rb)} = ${fmt(F.e)}`, chk: F.chk,
    html: k => cellbox(k, `${fs_} <b>${fq}</b> Round to the nearest thousand.`, "", `<div class="row">${boxRow(k, [fmt(F.ra), fmt(F.rb), fmt(F.e)], ["−", "="])}</div>`, "") };
  // g: will the exact sum be more or less than the estimate?
  let ga, gb, dir; for (let k = 0; k < 300; k++) { ga = estNum(ctx, 3, 100); gb = estNum(ctx, 3, 100); const up = x => roundTo(x, 100) > x; if (up(ga) === up(gb) && ga + gb < 1000) { dir = up(ga) ? "less" : "more"; break; } }
  const G = estPair(ctx, ga, "+", gb, 100, 100);
  out.g = { q: `Estimate ${fmt(ga)} + ${fmt(gb)} (nearest hundred). Is the exact sum more or less than the estimate?`, a: dir, note: `${fmt(G.ra)} + ${fmt(G.rb)} = ${fmt(G.e)}; exact ${fmt(ga + gb)}`,
    chk: { t: "moreless", expr: `${ga} + ${gb}`, use: `${G.ra} + ${G.rb}`, round: [100, 100] },
    html: k => cellbox(k, `Round to the nearest hundred. Circle: is the exact sum <b>more</b> or <b>less</b> than the estimate?`, "",
      `<div class="row"><span class="nw">${fmt(ga)} ${op("+")} ${fmt(gb)}</span></div><div class="row">${boxRow(k, [fmt(G.ra), fmt(G.rb), fmt(G.e)], ["+", "="])}</div><div class="row">${words(k, ["more", "less"], dir === "more" ? 0 : 1)}${k ? `<span class="ks ksi">${dir === "less" ? "Both rounded up." : "Both rounded down."}</span>` : ""}</div>`, "") };
  // h: two steps
  let hp, hh, hn; for (let k = 0; k < 300; k++) { hp = estNum(ctx, 3, 100); hh = estNum(ctx, 2, 10); hn = rnd(ctx, 2, 5); if (hp < 400 && leadOK(hp) && leadOK(hh)) break; }
  const rp = roundTo(hp, 100), rh = roundTo(hh, 10), he = hn * rp + rh;
  out.h = { q: `A bike costs ${hp} dollars. A helmet costs ${hh} dollars. About how much do ${hn} bikes and 1 helmet cost?`, a: `about ${fmt(he)} dollars`, note: `${hn} × ${rp} + ${rh} = ${fmt(he)}`,
    chk: { t: "est", expr: `${hn} × ${hp} + ${hh}`, use: `${hn} × ${rp} + ${rh}`, round: ["same", "lead", "lead"] },
    html: k => cellbox(k, `A bike costs ${hp} dollars. A helmet costs ${hh} dollars. <b>About how much do ${hn} bikes and 1 helmet cost?</b>`, "",
      `<div class="row"><span class="small">Answer: about</span>${blank(k, fmt(he), "s")}<span class="small">dollars</span></div>`, `${hn} × ${rp} + ${rh} = ${fmt(he)}`) };
  return out;
}
function buildCE1a(ctx) {
  const t = "Estimate to Solve";
  const L1 = ce1a_L1(ctx); recC(ctx, 1, L1.A.concat(L1.B));
  let x1a, x1b; do { x1a = estNum(ctx, 3, 100); x1b = estNum(ctx, 3, 100); } while (x1a < 150 || x1a > 849 || x1b < 150 || x1b > 849);
  const X1 = estPair(ctx, x1a, "+", x1b, 100, 100);
  const s1 = sheet(ctx, 1, t, "Round, then add or subtract", "Round each number. Then add or subtract the rounded numbers.",
    k => part("Part A", "", "Round each number to the nearest hundred.") + L1.A.map((it, i) => it.html(k, i + 1)).join("") +
         part("Part B", "margin-top:8pt", "Word problems. Round, then estimate.") +
         wpCells(numbered(L1.B.map(it => it.html(k)), 5), ["minmax(0,1fr)", "minmax(0,1fr)", "minmax(0,1fr)"], 1),
    [`<span class="nw">${fmt(x1a)} ${op("+")} ${fmt(x1b)}</span><span class="abt">is about</span><span class="nw">${fmt(X1.ra)} ${op("+")} ${fmt(X1.rb)} ${EQ} <b>${fmt(X1.e)}</b></span><span class="small">(nearest hundred)</span>`, `${fmt(x1a)} + ${fmt(x1b)} is about ${fmt(X1.ra)} + ${fmt(X1.rb)} = ${fmt(X1.e)}`], PB);
  const L2 = ce1a_L2(ctx); recC(ctx, 2, L2.A.concat(L2.B, L2.C));
  let x2a; do { x2a = estNum(ctx, 2, 10); } while (!leadOK(x2a));
  const x2b = rnd(ctx, 3, 9), X2 = estPair(ctx, x2a, "×", x2b, "lead", "lead"), x2c = compatPick(ctx, 3, rnd(ctx, 3, 9));
  const s2 = sheet(ctx, 2, t, "Estimate products and quotients", "Round or use compatible numbers. Then multiply or divide.",
    k => part("Part A", "", "Round each number to its greatest place. Then multiply.") + L2.A.map((it, i) => it.html(k, i + 1)).join("") +
         part("Part B", "margin-top:6pt", "Use compatible numbers: change the numbers to a basic fact.") + L2.B.map((it, i) => it.html(k, i + 4)).join("") +
         part("Part C", "margin-top:6pt", "Word problems.") + wpCells(numbered(L2.C.map(it => it.html(k)), 7), ["minmax(0,1fr)", "minmax(0,1fr)"], 1),
    [exParts([["A", `${fmt(x2a)} × ${x2b} is about ${fmt(X2.ra)} × ${x2b} = <b>${fmt(X2.e)}</b>`], ["B", `${fmt(x2c.a)} ÷ ${x2c.db} is about ${fmt(x2c.da)} ÷ ${x2c.db} = <b>${fmt(x2c.q)}</b>`]]),
     `A: ${fmt(x2a)} × ${x2b} is about ${fmt(X2.ra)} × ${x2b} = ${fmt(X2.e)}. B: ${fmt(x2c.a)} ÷ ${x2c.db} is about ${fmt(x2c.da)} ÷ ${x2c.db} = ${fmt(x2c.q)}`], PB);
  const L3 = ce1a_L3(ctx); recL(ctx, 3, L3, "abcdefgh");
  let x3a, x3b; do { x3a = estNum(ctx, 3, 100); x3b = estNum(ctx, 2, 10); } while (!leadOK(x3a) || !leadOK(x3b));
  const X3 = estPair(ctx, x3a, "×", x3b, "lead", "lead");
  const s3 = sheet(ctx, 3, t, "Check and choose", "Read each box. Estimate. Show the numbers you used.",
    k => cells([..."abcdefgh"].map(l => [l, L3[l].html(k)]), ["minmax(0,1fr)", "minmax(0,1fr)", "minmax(0,1fr)", "minmax(0,1fr)"]),
    [`<span class="nw">${fmt(x3a)} ${op("×")} ${fmt(x3b)}</span><span class="abt">is about</span><span class="nw">${fmt(X3.ra)} ${op("×")} ${fmt(X3.rb)} ${EQ} <b>${fmt(X3.e)}</b></span><span class="small">Round each number to its greatest place.</span>`,
     `${fmt(x3a)} × ${fmt(x3b)} is about ${fmt(X3.ra)} × ${fmt(X3.rb)} = ${fmt(X3.e)}`], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "5.CE.1.a", strand: "CE", title: "Estimate to Solve", levels: ["Round, then add or subtract", "Estimate products and quotients", "Check and choose"], build: buildCE1a });

// ================================================================ 5.CE.1.c  interpret the quotient and remainder
// divisor ranges that make sense in each story: b1 for one-digit divisors, b2 for two-digit divisors (null = not used)
const RB = { van: [[6, 9], [12, 15]], tbl: [[4, 8], [10, 12]], box: [[6, 6], [12, 24]], tnt: [[3, 6], null], day: [[6, 9], [12, 40]],
  brc: [[6, 9], [12, 30]], cak: [[2, 6], null], bk: [[5, 9], [12, 25]], bun: [[5, 9], [10, 20]], tea: [[5, 9], [11, 15]],
  mrb: [[3, 9], [11, 15]], crd: [[3, 8], null], pck: [[6, 9], [10, 24]], apb: [[5, 9], [10, 20]],
  cr: [[3, 9], null], bl: [[3, 9], null], sd: [[3, 9], null], bk2: [[3, 9], null], gm: [[3, 9], null], pz: [[3, 9], null] };
const MODE = { up: "Add 1", drop: "Drop it", rem: "Use it" };
const MODE_LEGEND = "<b>Add 1</b>: one more group is needed. <b>Drop it</b>: only full groups count. <b>Use it</b>: the remainder is the answer.";
const remOf = (a, b) => ({ q: Math.floor(a / b), r: a % b });
const remAns = (a, b, mode) => { const { q, r } = remOf(a, b); return mode === "up" ? q + 1 : mode === "drop" ? q : r; };
/** a ÷ b with a remainder; dd: digits in the dividend; [lo, hi]: divisor range. */
function remPair(ctx, dd, [lo, hi], minQ = 2) {
  for (let k = 0; k < 600; k++) {
    const b = rnd(ctx, lo, hi), a = rnd(ctx, Math.max(10 ** (dd - 1), b * minQ + 1), 10 ** dd - 1);
    const { q, r } = remOf(a, b); if (r === 0 || q < minQ) continue;
    ce1Limits(ctx.code, a, "÷", b, q); return [a, b];
  }
  need(false, "remPair");
}
const divRow = (key, a, b) => { const { q, r } = remOf(a, b);
  return `<div class="row"><span class="nw">${fmt(a)} ${op("÷")} ${fmt(b)} ${EQ}</span>${nbox(key, fmt(q), "0.62in")}<span class="abt">R</span>${nbox(key, String(r), "0.48in")}</div>`; };
function qrItem(ctx, names, t, a, b) {
  const { q, r } = remOf(a, b), story = t.s(names, fmt(a), fmt(b)), ask = t.ask(names);
  return { q: `${story} ${ask}`, a: `${q} ${t.u} each, ${r} left over`, note: `${fmt(a)} ÷ ${b} = ${q} R ${r}`, chk: { t: "rem", expr: `${a} ÷ ${b}`, mode: "qr" },
    html: key => wpBody(key, { text: `${story} <b>${ask}</b>`, answer: false, work: false,
      extra: divRow(key, a, b) + `<div class="wpa"><span>${t.each}</span>${blank(key, String(q), "s")}<span class="wpu">${t.u}.</span></div>` +
             `<div class="wpa"><span>Left over:</span>${blank(key, String(r), "s")}<span class="wpu">${t.u}</span></div>` }) };
}
function remItem(ctx, names, t, a, b, mode, opts = {}) {
  const { q, r } = remOf(a, b), ans = remAns(a, b, mode), story = t.s(names, fmt(a), fmt(b)), ask = t.ask(names);
  const why = mode === "up" ? `${r} still need a place, so add 1.` : mode === "drop" ? `${r} is not enough for one more.` : `The remainder is what is left over.`;
  const pick = opts.pick !== false;
  return { q: `${story} ${ask}`, a: `${fmt(ans)} ${t.unit}`, note: `${fmt(a)} ÷ ${b} = ${q} R ${r}; ${MODE[mode].toLowerCase()}`, chk: { t: "rem", expr: `${a} ÷ ${b}`, mode },
    html: key => wpBody(key, { text: `${story} <b>${ask}</b>`, unit: t.unit, ans: fmt(ans), work: false,
      extra: divRow(key, a, b) + (pick ? `<div class="row">${words(key, Object.values(MODE), Object.keys(MODE).indexOf(mode))}</div>`
                                      : (key ? `<div class="ks">${why}</div>` : `<div class="ks ksp"></div>`)) + `<div class="wpw" style="min-height:0"></div>` }) };
}
const RT = { up: WP_UP, drop: WP_DROP, rem: WP_REM };
function remStory(ctx, mode, two, used) {
  const ok = RT[mode].filter(t => !used.has(t.id) && RB[t.id][two ? 1 : 0]); need(ok.length, "remStory");
  const t = ctx.rng.pick(ok); used.add(t.id); return t;
}
function ce1c_L1(ctx) {
  const N = namer(ctx), ts = ctx.rng.shuffle(WP_QR);
  return ts.map((t, i) => { const [a, b] = remPair(ctx, i < 2 ? 2 : 3, RB[t.id === "bk" ? "bk2" : t.id][0], i < 2 ? 3 : 10); return qrItem(ctx, [N()], t, a, b); });
}
function ce1c_L2(ctx) {
  const N = namer(ctx), used = new Set();
  const modes = ctx.rng.shuffle(["up", "drop", "rem"]).concat(ctx.rng.shuffle(["up", "drop", "rem"]));
  return modes.map((m, i) => { const t = remStory(ctx, m, false, used); const [a, b] = remPair(ctx, i < 3 ? 2 : 3, RB[t.id][0], 3); return remItem(ctx, [N()], t, a, b, m); });
}
function ce1c_L3(ctx) {
  const N = namer(ctx), used = new Set(), out = {};
  for (const [l, m] of [["a", "up"], ["b", "drop"], ["c", "rem"]]) {
    const t = remStory(ctx, m, true, used), [a, b] = remPair(ctx, l === "a" ? 3 : 4, RB[t.id][1], 5);
    out[l] = remItem(ctx, [N()], t, a, b, m, { pick: false });
  }
  // d: one division, three questions
  const bus = rnd(ctx, 36, 52), [da, db] = remPair(ctx, 3, [bus, bus], 5), D = remOf(da, db);
  out.d = { q: `${da} students go to a game. Each bus holds ${db} students. How many buses are full? How many buses are needed? How many students ride in the bus that is not full?`,
    a: `${D.q} full, ${D.q + 1} needed, ${D.r} in the last bus`, note: `${da} ÷ ${db} = ${D.q} R ${D.r}`, chk: { t: "rem", expr: `${da} ÷ ${db}`, mode: "three" },
    html: k => cellbox(k, `${da} students go to a game. Each bus holds ${db} students.`, divRow(k, da, db),
      `<table class="tqa"><tr><td>How many buses are full?</td><td>${blank(k, String(D.q), "s")}</td></tr>` +
      `<tr><td>How many buses are needed?</td><td>${blank(k, String(D.q + 1), "s")}</td></tr>` +
      `<tr><td>Students on the last bus?</td><td>${blank(k, String(D.r), "s")}</td></tr></table>`, "") };
  // e: fix the answer "7 R 3 vans"
  const te = remStory(ctx, "up", true, used), [ea, eb] = remPair(ctx, 3, RB[te.id][1], 4), E = remOf(ea, eb), who = N();
  out.e = { q: `${te.s([who], fmt(ea), fmt(eb))} ${te.ask([who])} ${who} answers "${E.q} R ${E.r} ${te.unit}". Fix the answer.`, a: `${E.q + 1} ${te.unit}`, note: `${E.r} still need a place`,
    chk: { t: "rem", expr: `${ea} ÷ ${eb}`, mode: "up" },
    html: k => cellbox(k, `${te.s([who], fmt(ea), fmt(eb))} ${te.ask([who])} ${who} answers "<b>${E.q} R ${E.r} ${te.unit}</b>." What should the answer be? Why?`, "",
      `<div class="row"><span>Answer:</span>${blank(k, String(E.q + 1), "s")}<span>${te.unit}</span></div>${wline(k)}`, `${E.r} more still need a place, so add 1.`) };
  // f: which question has this answer?
  const tf = ctx.rng.pick([["box", "boxes of", "cupcakes"], ["pck", "packs of", "pencils"], ["apb", "bags of", "apples"]]);
  const [fa, fb] = remPair(ctx, 3, [12, 24], 6), F = remOf(fa, fb), target = ctx.rng.pick(["up", "drop", "rem"]), tv = remAns(fa, fb, target);
  const qs3 = { drop: `How many full ${tf[1].split(" ")[0]} are there?`, up: `How many ${tf[1].split(" ")[0]} are needed for all of them?`, rem: `How many ${tf[2]} are left over?` };
  const order = ["drop", "up", "rem"], opts = order.map(m => qs3[m]);
  need(new Set(order.map(m => remAns(fa, fb, m))).size === 3, "three different answers");
  out.f = { q: `${fa} ${tf[2]} are put into ${tf[1]} ${fb}. ${fa} ÷ ${fb} = ${F.q} R ${F.r}. Which question has the answer ${tv}? ${opts.join(" | ")}`, a: qs3[target], note: "",
    chk: { t: "rem", expr: `${fa} ÷ ${fb}`, mode: "pick", target: tv, modes: order, opts },
    html: k => cellbox(k, `${fa} ${tf[2]} are put into ${tf[1]} ${fb}. <b>${fa} ÷ ${fb} = ${F.q} R ${F.r}</b>. Circle the question that has the answer <b>${tv}</b>.`, "",
      `<div class="mc1">${choices(k, opts, order.indexOf(target), "")}</div>`, "") };
  return out;
}
function buildCE1c(ctx) {
  const t = "Remainders in Word Problems";
  const L1 = ce1c_L1(ctx); recC(ctx, 1, L1);
  const [xa, xb] = remPair(ctx, 2, [3, 6], 3), X = remOf(xa, xb);
  const s1 = sheet(ctx, 1, t, "Quotient and remainder", "Divide. Write how many are in each group and how many are left over.",
    k => wpCells(numbered(L1.map(it => it.html(k))), ROWS3),
    [`<span class="wpx">${xa} crayons are shared by ${xb} students. ${xa} ÷ ${xb} = <b>${X.q} R ${X.r}</b>. Each student gets <b>${X.q}</b> crayons. <b>${X.r}</b> is left over.</span>`,
     `${xa} crayons shared by ${xb} students: ${xa} ÷ ${xb} = ${X.q} R ${X.r}. Each gets ${X.q}, ${X.r} left over.`], PB);
  const L2 = ce1c_L2(ctx); recC(ctx, 2, L2);
  const [ya, yb] = remPair(ctx, 2, [6, 8], 4), Y = remOf(ya, yb);
  const s2 = sheet(ctx, 2, t, "What does the remainder mean?", "Divide. Circle what to do with the remainder. Then write the answer.",
    k => wpCells(numbered(L2.map(it => it.html(k))), ROWS3),
    [`<span class="wpx">${ya} students, ${yb} in each van. How many vans? ${ya} ÷ ${yb} = ${Y.q} R ${Y.r}. ${Y.r} still need a ride, so <b>Add 1</b>: <b>${Y.q + 1} vans</b>.</span><span class="wpx small">${MODE_LEGEND}</span>`,
     `${ya} students, vans of ${yb}: ${ya} ÷ ${yb} = ${Y.q} R ${Y.r}; add 1 more: ${Y.q + 1} vans`], PB);
  const L3 = ce1c_L3(ctx); recL(ctx, 3, L3, "abcdef");
  const [za, zb] = remPair(ctx, 3, [12, 15], 8), Z = remOf(za, zb);
  const s3 = sheet(ctx, 3, t, "Two-digit divisors", "Read each box. Divide. Decide what the remainder means.",
    k => wpCells([..."abcdef"].map(l => [l, L3[l].html(k)]), ROWS3),
    [`<span class="wpx">${za} beads. Each bracelet uses ${zb}. How many bracelets?</span><span class="nw">${za} ÷ ${zb} = ${Z.q} R ${Z.r}</span><span class="nw">Drop the ${Z.r}: <b>${Z.q} bracelets</b></span>`,
     `${za} beads, ${zb} per bracelet: ${za} ÷ ${zb} = ${Z.q} R ${Z.r}; drop it: ${Z.q} bracelets`], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "5.CE.1.c", strand: "CE", title: "Remainders in Word Problems", levels: ["Quotient and remainder", "What does the remainder mean?", "Two-digit divisors"], build: buildCE1c });

// ================================================================ 5.CE.1  mixed review (a, b, c)
function buildCE1(ctx) {
  const t = "Whole Number Review";
  const N = namer(ctx), used = new Set();
  // Level 1
  let ea, eb; for (let k = 0; k < 200; k++) { ea = estNum(ctx, 3, 100); eb = estNum(ctx, 3, 100); if (ea + eb < 1000) break; }
  const tE = pickT(ctx, WP_ADD, x => x.max >= 999, used);
  const L1 = [estWP(ctx, [N(), N()], tE, ea, "+", eb, 100, 100, "Round to the nearest hundred")];
  { const [a, b] = addPair(ctx, 4, 3); L1.push(wp1(ctx, [N(), N()], pickT(ctx, WP_ADD, x => x.max >= a, used), a, "+", b)); }
  { const [a, b] = subPair(ctx, 4, 3); L1.push(wp1(ctx, [N(), N()], pickT(ctx, WP_SUB, x => x.max >= a, used), a, "−", b)); }
  { const tm = pickT(ctx, WP_MUL, x => x.aMax >= 20, used); const [a, b] = mulPair(ctx, 2, 1, tm); L1.push(wp1(ctx, [N()], tm, a, "×", b)); }
  { let pr = null, td; for (let k = 0; k < 40 && !pr; k++) { td = ctx.rng.pick(WP_DIV.filter(x => !used.has(x.id))); pr = divPair(ctx, 3, 1, td); } need(pr, "review division"); used.add(td.id); L1.push(wp1(ctx, [N()], td, pr[0], "÷", pr[1])); }
  { const tq = ctx.rng.pick(WP_QR); const [a, b] = remPair(ctx, 3, RB[tq.id === "bk" ? "bk2" : tq.id][0], 10); L1.push(qrItem(ctx, [N()], tq, a, b)); }
  recC(ctx, 1, L1);
  const [xa, xb] = addPair(ctx, 3, 3), Xr = estPair(ctx, 418, "+", 365, 100, 100);
  const s1 = sheet(ctx, 1, t, "Mixed review", "Read each problem. Estimate when it asks. Solve. Write the answer with the label.",
    k => wpCells(numbered(L1.map(it => it.html(k))), ROWS3),
    [exParts([["Estimate", `418 + 365 is about 400 + 400 = <b>800</b>`], ["Solve", `${fmt(xa)} + ${fmt(xb)} = <b>${fmt(xa + xb)}</b>`]]), `Estimate: 418 + 365 is about 400 + 400 = 800. Solve: ${fmt(xa)} + ${fmt(xb)} = ${fmt(xa + xb)}`], PB);
  need(Xr.e === 800, "review example");
  // Level 2
  const N2 = namer(ctx), u2 = new Set(), L2 = [];
  { const tm = pickT(ctx, WP_MUL, x => x.aMax >= 100 && x.bMax >= 12, u2); let m = null;
    for (let k = 0; k < 200 && !m; k++) { const a = estNum(ctx, 3, 100), b = estNum(ctx, 2, 10); if (a <= tm.aMax && b <= tm.bMax && b >= 12 && leadOK(a) && leadOK(b)) m = estWP(ctx, [N2()], tm, a, "×", b, "lead", "lead", "Round each number to its greatest place"); }
    need(m, "review estimate"); L2.push(m); }
  { const tm = pickT(ctx, WP_MUL, x => x.aMax >= 100, u2); const [a, b] = mulPair(ctx, 3, 2, tm); L2.push(wp1(ctx, [N2()], tm, a, "×", b)); }
  { let pr = null, td; for (let k = 0; k < 40 && !pr; k++) { td = ctx.rng.pick(WP_DIV.filter(x => !u2.has(x.id))); pr = divPair(ctx, 4, 2, td); } need(pr, "review 4÷2"); u2.add(td.id); L2.push(wp1(ctx, [N2()], td, pr[0], "÷", pr[1])); }
  const ru = new Set();
  for (const m of ["up", "drop"]) { const tt = remStory(ctx, m, false, ru); const [a, b] = remPair(ctx, 3, RB[tt.id][0], 10); L2.push(remItem(ctx, [N2()], tt, a, b, m)); }
  { const td = pickT(ctx, WP_DIV, x => x.max >= 9999 && x.bs.some(b => b >= 3 && b <= 9), u2); L2.push(estWPdiv(ctx, [N2()], td, 4, ctx.rng.pick(td.bs.filter(b => b >= 3 && b <= 9)))); }
  recC(ctx, 2, L2);
  const s2 = sheet(ctx, 2, t, "Mixed review", "Read each problem. Estimate, solve, or decide what the remainder means.",
    k => wpCells(numbered(L2.map(it => it.html(k))), ROWS3),
    [exParts([["Estimate", `612 × 28 is about 600 × 30 = <b>18,000</b>`], ["Remainder", `50 ÷ 8 = 6 R 2. Vans needed: <b>Add 1</b> = <b>7</b>`]]), `Estimate: 612 × 28 is about 600 × 30 = 18,000. Remainder: 50 ÷ 8 = 6 R 2; vans needed: add 1 = 7`], PB);
  // Level 3
  const A3 = ce1a_L3(ctx), C3 = ce1c_L3(ctx), N3 = namer(ctx), ms = ctx.rng.shuffle(WP_MULTI).slice(0, 2).map(x => wpMulti(ctx, [N3()], x));
  const L3 = { a: ms[0], b: ms[1], c: A3.e, d: C3.d, e: A3.h, f: C3.f };
  recL(ctx, 3, L3, "abcdef");
  const s3 = sheet(ctx, 3, t, "Mixed review", "Read each box. Estimate to check. Show your steps.",
    k => wpCells([..."abcdef"].map(l => [l, L3[l].html(k)]), ROWS3),
    [exParts([["Two steps", `4 × 25 = 100; 100 − 36 = <b>64</b>`], ["Check", `198 × 21 is about 200 × 20 = <b>4,000</b>`]]), `Two steps: 4 × 25 = 100; 100 − 36 = 64. Check: 198 × 21 is about 200 × 20 = 4,000`], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "5.CE.1", strand: "CE", title: "Whole Number Review", levels: ["Mixed review", "Mixed review", "Mixed review"], parent: ["5.CE.1.a", "5.CE.1.b", "5.CE.1.c"], build: buildCE1 });

// ============================================================================================
// 5.CE.2 — fractions: least common multiple and least common denominator (a), add and subtract (b, in
// ce2b.js), word problems (c), and a whole number times a proper fraction with models (d).
// Limits (VDOE 2023): denominators 2, 3, 4, 5, 6, 8, 10, 12; simplest-form answers. d: the whole number is
// 12 or less, the fraction is proper, and its denominator is a factor of the whole number.
// 7, 9, and 11 are added at the teacher's request. Least common denominators stay at 24 or less.
// ============================================================================================
const DEN_SOL = [2, 3, 4, 5, 6, 8, 10, 12], DEN_X = [7, 9, 11], DEN_ALL = DEN_SOL.concat(DEN_X);
const isXd = d => DEN_X.includes(d);
const multiples = (n, k) => range(1, k).map(i => n * i);

// ================================================================ 5.CE.2.a  least common multiple -> least common denominator
/** Pairs a < b from the denominators with lcm(a, b) <= maxL. */
function lcmPairs(maxL, ok = () => true) {
  const out = [];
  for (const a of DEN_ALL) for (const b of DEN_ALL) if (a < b && lcm(a, b) <= maxL && ok(a, b)) out.push([a, b]);
  return out;
}
const related = (a, b) => b % a === 0;
const pairId = p => `lcm:${p[0]},${p[1]}`;
/** One "list the multiples" item (Level 1): two rows of 8 blanks; on the key the numbers in both rows are circled. */
function listItem(ctx, [a, b]) {
  const L = lcm(a, b), K = 8, ma = multiples(a, K), mb = multiples(b, K), both = new Set(ma.filter(m => mb.includes(m)));
  need(L / a <= K && L / b <= K, `${ctx.code}: the LCM of ${a} and ${b} must show up in ${K} multiples`);
  const cellsH = (key, ms) => ms.map(m => `<span class="mcell${key && both.has(m) ? " mc2" : ""}">${key ? m : ""}</span>`).join("");
  return { q: `List multiples of ${a} and ${b}; LCM = ?`, a: String(L), note: `${a}: ${multiples(a, L / a).join(", ")}; ${b}: ${multiples(b, L / b).join(", ")}`,
    chk: { t: "lcm", nums: [a, b] },
    html: (key, qn) => `<div class="litem"><div class="lq">${qs(qn)}<b>${a} and ${b}</b></div>` +
      `<span class="mlab">Multiples of ${a}:</span><span class="mcells">${cellsH(key, ma)}</span><span></span>` +
      `<span></span><span class="mlab">Multiples of ${b}:</span><span class="mcells">${cellsH(key, mb)}</span><span></span>` +
      `<span></span><span class="mlab">LCM ${EQ}</span><span>${blank(key, String(L), "s")}</span><span></span></div>` };
}
/** "Find the LCM" with room to list (Level 2 Part A). */
function lcmItem(ctx, [a, b]) {
  const L = lcm(a, b);
  return { q: `LCM of ${a} and ${b}`, a: String(L), note: `${a}: ${multiples(a, L / a).join(", ")}; ${b}: ${multiples(b, L / b).join(", ")}`, chk: { t: "lcm", nums: [a, b] },
    html: (key, qn) => `<div class="er"><div class="row">${qs(qn)}<span>LCM of <b>${a}</b> and <b>${b}</b></span>${EQ}${blank(key, String(L), "s")}</div>${kstep(key, `${a}: ${multiples(a, L / a).join(", ")}  ·  ${b}: ${multiples(b, L / b).join(", ")}`)}</div>` };
}
/** Find the LCD of two fractions, then rename both (Level 2 Part B). */
function lcdItem(ctx, f1, f2, cap = 24) {
  const L = lcm(f1[2], f2[2]), n1 = f1[1] * L / f1[2], n2 = f2[1] * L / f2[2];
  need(L <= cap, `${ctx.code}: LCD over ${cap}`); need(f1[2] !== f2[2], "unlike denominators");
  const ren = (key, f, n) => `<span class="nw">${H(f)}${EQ}${fblank(key, [n, L], key ? null : null)}</span>`;
  return { q: `LCD of ${T(f1)} and ${T(f2)}; rename both`, a: `LCD ${L}: ${n1}/${L}, ${n2}/${L}`, note: `${T(f1)} = ${n1}/${L}, ${T(f2)} = ${n2}/${L}`,
    chk: { t: "lcd", f: [T(f1), T(f2)] },
    html: (key, qn) => `<div class="er"><div class="row">${qs(qn)}${H(f1)}<span class="abt">and</span>${H(f2)}<span style="width:10pt"></span><span>LCD</span>${EQ}${nbox(key, String(L), "0.55in")}<span style="width:10pt"></span>${ren(key, f1, n1)}<span style="width:6pt"></span>${ren(key, f2, n2)}</div></div>` };
}
// 5.CE.2.a only: least common multiples up to 60 (teacher decision, November 2026), so new versions have new pairs.
const LCM_A = 60;
function ce2a_L1(ctx) {
  const P = lcmPairs(LCM_A, (a, b) => lcm(a, b) / a <= 8 && !(a === 2 && b === 3));   // 2 and 3 is the worked example
  const un = P.filter(([a, b]) => !related(a, b) && !isXd(a) && !isXd(b)), rel = P.filter(([a, b]) => related(a, b) && !isXd(b) && a > 2), xp = P.filter(([a, b]) => isXd(a) || isXd(b));
  const items = [ctx.one(un.filter(([a, b]) => lcm(a, b) <= 20), pairId), ctx.one(rel, pairId), ctx.one(un.filter(([a, b]) => lcm(a, b) <= 30), pairId), ctx.one(xp, pairId), ctx.one(un.filter(([a, b]) => lcm(a, b) >= 24), pairId)];
  return items.map(p => listItem(ctx, p));
}
const fracOf = (ctx, d, used) => { const ns = range(1, d - 1).filter(n => gcd(n, d) === 1); return [0, ctx.rng.pick(ns), d]; };
function ce2a_L2(ctx) {
  const P = lcmPairs(LCM_A);
  const A = [ctx.one(P.filter(([a, b]) => !related(a, b) && !isXd(a) && !isXd(b) && lcm(a, b) <= 24), pairId), ctx.one(P.filter(([a, b]) => related(a, b) && !isXd(b)), pairId),
             ctx.one(P.filter(([a, b]) => isXd(a) || isXd(b)), pairId), ctx.one(P.filter(([a, b]) => !related(a, b) && lcm(a, b) >= 20 && !isXd(a) && !isXd(b)), pairId)].map(p => lcmItem(ctx, p));
  const Bp = [ctx.one(P.filter(([a, b]) => related(a, b) && !isXd(b)), p => `lcd:${p}`), ctx.one(P.filter(([a, b]) => !related(a, b) && !isXd(a) && !isXd(b) && lcm(a, b) <= 20), p => `lcd:${p}`),
              ctx.one(P.filter(([a, b]) => isXd(a) || isXd(b)), p => `lcd:${p}`), ctx.one(P.filter(([a, b]) => !related(a, b) && lcm(a, b) >= 18 && !isXd(a) && !isXd(b)), p => `lcd:${p}`)];
  const B = Bp.map(([a, b]) => lcdItem(ctx, fracOf(ctx, a), fracOf(ctx, b), LCM_A));
  return { A, B };
}
function ce2a_L3(ctx) {
  const out = {}, N = namer(ctx);
  // a: is the product the LCM?
  const [pa, pb] = ctx.one(lcmPairs(LCM_A, (a, b) => !related(a, b) && gcd(a, b) > 1 && !isXd(a) && !isXd(b)), p => `prod:${p}`), L = lcm(pa, pb);
  out.a = { q: `Find the LCM of ${pa} and ${pb}. Is it ${pa} × ${pb}?`, a: `No: LCM ${L}, product ${pa * pb}`, note: "", chk: { t: "lcmprod", nums: [pa, pb] },
    html: k => cellbox(k, `Find the LCM of <b>${pa}</b> and <b>${pb}</b>. Is the LCM equal to ${pa} × ${pb}?`, "",
      `<div class="row"><span>LCM</span>${EQ}${blank(k, String(L), "s")}<span style="width:8pt"></span>${words(k, ["Yes", "No"], 1)}</div>`, `${pa} × ${pb} = ${pa * pb}, but ${L} is a smaller common multiple.`) };
  // b: which numbers work?
  const tb = ctx.rng.pick([12, 18, 20, 24, 30, 36, 40]), base = ctx.rng.pick(DEN_SOL.filter(x => tb % x === 0 && x < tb && x > 2));
  const cand = range(2, 12).filter(x => x !== base), good = cand.filter(x => lcm(base, x) === tb), bad = cand.filter(x => lcm(base, x) !== tb && lcm(base, x) <= 60);
  need(good.length >= 1 && bad.length >= 2, "box b choices");
  const gs = ctx.rng.shuffle(good).slice(0, Math.min(2, good.length)), bs = ctx.rng.shuffle(bad).slice(0, 4 - gs.length), opts = ctx.rng.shuffle(gs.concat(bs)), okIdx = opts.map((x, i) => (gs.includes(x) ? i : -1)).filter(i => i >= 0);
  out.b = { q: `The LCM of ${base} and the missing number is ${tb}. Circle all the numbers that work: ${opts.join(", ")}`, a: gs.slice().sort((x, y) => opts.indexOf(x) - opts.indexOf(y)).join(", "), note: gs.map(x => `LCM(${base}, ${x}) = ${tb}`).join("; "),
    chk: { t: "lcmok", base, target: tb, opts },
    html: k => cellbox(k, `The LCM of <b>${base}</b> and a number is <b>${tb}</b>. Circle <b>all</b> the numbers that work.`, "", choices(k, opts.map(String), okIdx, ""), gs.map(x => `LCM of ${base} and ${x} is ${tb}`).join("; ")) };
  // c: LCD with 7, 9, or 11
  const [ca, cb] = ctx.one(lcmPairs(LCM_A, (a, b) => isXd(a) || isXd(b)), p => `lcd:${p}`), C = lcdItem(ctx, fracOf(ctx, ca), fracOf(ctx, cb), LCM_A);
  out.c = { ...C, html: k => cellbox(k, "Find the LCD. Rename both fractions.", "", C.html(k, null).replace('<div class="er"><div class="row">', '<div class="er"><div class="row nw" style="flex-wrap:wrap">'), "") };
  // d: a common denominator that is not the least
  const [da, db] = ctx.one(lcmPairs(LCM_A, (a, b) => !related(a, b) && gcd(a, b) > 1 && !isXd(a) && !isXd(b) && a * b <= 72), p => `claim:${p}`), DL = lcm(da, db), who = N();
  out.d = { q: `${who} says the LCD of 1/${da} and 1/${db} is ${da * db}. Is ${da * db} a common denominator? Is it the least?`, a: `Yes; No: LCD ${DL}`, note: "", chk: { t: "lcdclaim", nums: [da, db], claim: da * db },
    html: k => cellbox(k, `${who} says the LCD of ${H(P(1, da))} and ${H(P(1, db))} is <b>${da * db}</b>.`, "",
      `<table class="tqa"><tr><td>Is ${da * db} a common denominator?</td><td>${words(k, ["Yes", "No"], 0)}</td></tr><tr><td>Is it the <b>least</b> one?</td><td>${words(k, ["Yes", "No"], 1)}</td></tr><tr><td>The LCD is</td><td>${blank(k, String(DL), "s")}</td></tr></table>`, "") };
  // e: two buses
  const [ea, eb] = ctx.one(lcmPairs(LCM_A, (a, b) => !related(a, b) && a >= 4), p => `bus:${p}`);
  out.e = { q: `Bus A stops every ${ea} minutes. Bus B stops every ${eb} minutes. Both stop at 8:00. In how many minutes will they stop together again?`, a: `${lcm(ea, eb)} minutes`, note: `LCM of ${ea} and ${eb}`, chk: { t: "lcm", nums: [ea, eb] },
    html: k => cellbox(k, `Bus A stops every ${ea} minutes. Bus B stops every ${eb} minutes. Both stop here at 8:00. <b>In how many minutes will they stop together again?</b>`, "",
      `<div class="row"><span>Answer:</span>${blank(k, String(lcm(ea, eb)), "s")}<span>minutes</span></div>`, `LCM of ${ea} and ${eb} = ${lcm(ea, eb)}`) };
  // f: packs
  const [fa, fb] = ctx.one(lcmPairs(LCM_A, (a, b) => !related(a, b) && a >= 4 && !isXd(a) && !isXd(b)), p => `pack:${p}`), FL = lcm(fa, fb);
  out.f = { q: `Cups come in packs of ${fa}. Plates come in packs of ${fb}. What is the least number of each so there are the same number of cups and plates?`, a: `${FL}`, note: `${FL / fa} packs of cups, ${FL / fb} packs of plates`, chk: { t: "lcm", nums: [fa, fb] },
    html: k => cellbox(k, `Cups come in packs of ${fa}. Plates come in packs of ${fb}. <b>What is the least number of cups and plates you can buy so the numbers are the same?</b>`, "",
      `<div class="row"><span>Answer:</span>${blank(k, String(FL), "s")}<span>of each</span></div>`, `${FL / fa} packs of cups and ${FL / fb} packs of plates`) };
  // g: which is the LCD? (multiple choice)
  const [ga, gb] = ctx.one(lcmPairs(LCM_A, (a, b) => !related(a, b) && gcd(a, b) > 1 && !isXd(a) && !isXd(b)), p => `lcd:${p}`), GL = lcm(ga, gb);
  const gf1 = fracOf(ctx, ga), gf2 = fracOf(ctx, gb), gopts = [...new Set([Math.max(ga, gb), GL, ga * gb, GL * 2])].filter(x => x !== Math.max(ga, gb) || Math.max(ga, gb) !== GL).slice(0, 4).sort((x, y) => x - y);
  need(gopts.includes(GL) && gopts.length >= 3, "box g choices");
  out.g = { q: `Which is the LCD of ${T(gf1)} and ${T(gf2)}? ${gopts.join(" | ")}`, a: String(GL), note: "", chk: { t: "lcdpick", f: [T(gf1), T(gf2)], opts: gopts },
    html: k => cellbox(k, `Circle the least common denominator of ${H(gf1)} and ${H(gf2)}.`, "", choices(k, gopts.map(String), gopts.indexOf(GL), ""), `${GL} is the least common multiple of ${ga} and ${gb}.`) };
  // h: the first three common multiples
  const [ha, hb] = ctx.one(lcmPairs(30, (a, b) => !related(a, b)), p => `common:${p}`), HL = lcm(ha, hb);
  out.h = { q: `Write the first three common multiples of ${ha} and ${hb}. Circle the least.`, a: `${HL}, ${2 * HL}, ${3 * HL}`, note: `the least is ${HL}`, chk: { t: "common", nums: [ha, hb], k: 3 },
    html: k => cellbox(k, `Write the first three common multiples of <b>${ha}</b> and <b>${hb}</b>. Circle the least one.`, "",
      `<div class="row">${blank(k, `<span class="pcx" style="width:auto;padding:0 4pt;height:auto">${HL}</span>`, "s")}<span>,</span>${blank(k, String(2 * HL), "s")}<span>,</span>${blank(k, String(3 * HL), "s")}</div>`, "") };
  return out;
}
function buildCE2a(ctx) {
  const t = "Least Common Multiple";
  const L1 = ce2a_L1(ctx); recC(ctx, 1, L1);
  const s1 = sheet(ctx, 1, t, "List the multiples", "List the multiples of each number. Circle the multiples they share. The smallest one is the least common multiple (LCM).",
    k => L1.map((it, i) => it.html(k, i + 1)).join(""),
    [`<span class="exstack"><span>Multiples of 2: 2, 4, <b>6</b>, 8, 10, <b>12</b> …</span><span>Multiples of 3: 3, <b>6</b>, 9, <b>12</b>, 15 …</span></span><span class="nw">Common: 6, 12 … &nbsp; LCM ${EQ} <b>6</b></span>`, "Multiples of 2: 2, 4, 6, 8, 10, 12; multiples of 3: 3, 6, 9, 12; common 6, 12; LCM = 6"]);
  const L2 = ce2a_L2(ctx); recC(ctx, 2, L2.A.concat(L2.B));
  const s2 = sheet(ctx, 2, t, "Find the least common denominator", "Find the LCM. Use it as the least common denominator (LCD).",
    k => part("Part A", "", "Find the LCM. List multiples in the space if it helps.") + tight(g2(L2.A.map((it, i) => it.html(k, i + 1)), "0.3in")) +
         part("Part B", "margin-top:10pt", "Find the LCD. Rename both fractions with the LCD.") + L2.B.map((it, i) => it.html(k, i + 5)).join(""),
    [`<span class="nw">${H(P(3, 4))}<span class="abt">and</span>${H(P(1, 6))}</span><span class="exstack"><span>The LCM of 4 and 6 is 12, so the LCD is <b>12</b>.</span><span class="nw">${H(P(3, 4))}${EQ}${H(P(9, 12))}<span style="width:16pt"></span>${H(P(1, 6))}${EQ}${H(P(2, 12))}</span></span>`, "3/4 and 1/6: LCM of 4 and 6 is 12, so LCD = 12; 3/4 = 9/12, 1/6 = 2/12"]);
  need(!L2.B.some(it => it.q === "LCD of 3/4 and 1/6; rename both"), "example not repeated");
  const L3 = ce2a_L3(ctx); recL(ctx, 3, L3, "abcdefgh");
  const s3 = sheet(ctx, 3, t, "Use the LCM", "Read each box. Find the LCM or the LCD.",
    k => cells([..."abcdefgh"].map(l => [l, L3[l].html(k)]), ["minmax(0,1fr)", "minmax(0,1.05fr)", "minmax(0,1fr)", "minmax(0,0.95fr)"]),
    [`<span class="nw">LCM of 6 and 9: 6, 12, <b>18</b> · 9, <b>18</b></span><span class="nw">LCM ${EQ} <b>18</b></span><span class="small">The LCM is not always the product (6 × 9 = 54).</span>`, "LCM of 6 and 9: 6, 12, 18 and 9, 18; LCM = 18, not 54"], "padding-bottom:0.2in");
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "5.CE.2.a", strand: "CE", title: "Least Common Multiple", levels: ["List the multiples", "Find the least common denominator", "Use the LCM"], build: buildCE2a });

// ================================================================ 5.CE.2.c  word problems: add and subtract fractions and mixed numbers
// A fraction in a story is [w, n, d]. u: [singular, plural]; the unit is singular when the amount is 1 or less.
const unitOf = (u, v) => (Q.from(v).gt(1) ? u[1] : u[0]);
const fx = (t, u) => `${H(t, "sf")}${u ? ` ${unitOf(u, V(t))}` : ""}`;            // a fraction in the story, with its unit
const fxT = (t, u) => `${T(t)}${u ? ` ${unitOf(u, V(t))}` : ""}`;
const FWP_ADD = [
  { id: "run", u: ["mile", "miles"], s: (n, x, y, u) => `${n[0]} ran ${x(u)} in the morning. ${n[0]} ran ${y(u)} in the afternoon.`, ask: n => `How far did ${n[0]} run in all?` },
  { id: "rec", u: ["cup", "cups"], s: (n, x, y, u) => `A recipe uses ${x(u)} of flour and ${y(u)} of sugar.`, ask: () => "How many cups is that in all?" },
  { id: "rd", u: ["hour", "hours"], s: (n, x, y, u) => `${n[0]} read for ${x(u)} on Monday and ${y(u)} on Tuesday.`, ask: n => `How long did ${n[0]} read in all?` },
  { id: "pl", u: ["inch", "inches"], s: (n, x, y, u) => `A plant grew ${x(u)} in May. It grew ${y(u)} in June.`, ask: () => "How much did the plant grow in the two months?" },
  { id: "hk", u: ["mile", "miles"], s: (n, x, y, u) => `${n[0]} hiked ${x(u)} to a lake. Then ${n[0]} hiked ${y(u)} to a cabin.`, ask: n => `How far did ${n[0]} hike in all?` },
  { id: "pt", u: null, whole: true, s: (n, x, y) => `${n[0]} painted ${x()} of a fence. ${n[1]} painted ${y()} of the fence.`, ask: () => "How much of the fence did they paint in all?", unit: "of the fence" },
];
const FWP_SUB = [
  { id: "rib", u: ["yard", "yards"], s: (n, x, y, u) => `${n[0]} had ${x(u)} of ribbon. ${n[0]} used ${y(u)} for a bow.`, ask: () => "How much ribbon is left?" },
  { id: "jug", u: ["gallon", "gallons"], s: (n, x, y, u) => `A jug had ${x(u)} of juice. The class drank ${y(u)}.`, ask: () => "How much juice is left?" },
  { id: "far", u: ["mile", "miles"], s: (n, x, y, u) => `${n[0]} walked ${x(u)}. ${n[1]} walked ${y(u)}.`, ask: n => `How much farther did ${n[0]} walk than ${n[1]}?` },
  { id: "brd", u: ["foot", "feet"], s: (n, x, y, u) => `A board is ${x(u)} long. ${n[0]} cuts off ${y(u)}.`, ask: () => "How long is the board now?" },
  { id: "cly", u: ["pound", "pounds"], s: (n, x, y, u) => `${n[0]} has ${x(u)} of clay. ${n[0]} uses ${y(u)} to make a bowl.`, ask: () => "How much clay is left?" },
  { id: "pz", u: null, whole: true, s: (n, x, y) => `${x()} of a pizza is left. ${n[0]} eats ${y()} of the pizza.`, ask: () => "How much of the pizza is left now?", unit: "of the pizza" },
];
/** Steps on the key for x o y (o "+" or "-"), from the 5.CE.2.b engine. */
const fsteps = (x, o, y) => ceSteps(x, o, y);
/** A one-step fraction word problem. */
function fwp1(ctx, names, t, x, o, y) {
  const r = o === "+" ? V(x).add(V(y)) : V(x).sub(V(y)); need(r.gt(0), "positive answer");
  if (t.whole) need(V(x).lt(1) && V(y).lt(1) && r.lt(1) || (o === "-" && !V(x).gt(1)), `${ctx.code}: a part of one whole stays at 1 or less`);
  const unit = t.unit || unitOf(t.u, r), sym = o === "+" ? "+" : "−";
  const [sh] = fsteps(x, o, y), ans = simplest(r);
  const sH = (k, u) => (fn => fn)(uu => (k === "x" ? fx(x, uu) : fx(y, uu)));
  const story = t.s(names, uu => fx(x, uu), uu => fx(y, uu), t.u), storyT = t.s(names, uu => fxT(x, uu), uu => fxT(y, uu), t.u);
  const ask = t.ask(names);
  return { q: `${storyT} ${ask}`, a: `${T(ans)} ${unit}`, note: `${T(x)} ${sym} ${T(y)} = ${T(ans)}`, chk: { t: "calc", expr: `${fxE(x)} ${sym} ${fxE(y)}` },
    html: key => wpBody(key, { text: `${story} <b>${ask}</b>`, eqLine: true, eq: `${H(x)} ${op(sym)} ${H(y)} ${EQ} ${H(ans)}`, unit, ans: H(ans), steps: sh.length > 1 ? `<div class="kfs">${sh.join(" ")}</div>` : "" }).replace(/class="line wpl"/, 'class="line wpl wplf"').replace(/class="line wpal"/, 'class="line wpal wplf"') };
}
/** Expression token for the checker: 2 3/4 -> "2_3/4". */
const fxE = t => (t[1] ? (t[0] ? `${t[0]}_${t[1]}/${t[2]}` : `${t[1]}/${t[2]}`) : String(t[0]));
const fr = (n, d) => [0, n, d], mx = (w, n, d) => [w, n, d];
const properN = d => range(1, d - 1).filter(n => gcd(n, d) === 1);
/** A random proper fraction or mixed number with denominator d (simplest form). */
const rfrac = (ctx, d, w = 0) => [w, ctx.rng.pick(properN(d)), d];
/** Pick a pair of denominators: kind "like", "rel" (one divides the other), "unrel"; x: include 7, 9, or 11. */
function denPair(ctx, kind, x = false) {
  const pool = [];
  for (const a of DEN_ALL) for (const b of DEN_ALL) {
    if (x !== (isXd(a) || isXd(b))) continue;
    const L = lcm(a, b); if (L > 24) continue;
    if (kind === "like" && a === b) pool.push([a, b]);
    if (kind === "rel" && a !== b && (a % b === 0 || b % a === 0)) pool.push([a, b]);
    if (kind === "unrel" && a % b !== 0 && b % a !== 0) pool.push([a, b]);
  }
  need(pool.length, `denPair ${kind} ${x}`); return ctx.rng.pick(pool);
}
function fPick(ctx, kind, o, opts = {}) {
  for (let k = 0; k < 400; k++) {
    const [da, db] = denPair(ctx, kind, !!opts.x);
    if (opts.maxL && lcm(da, db) > opts.maxL) continue;
    const x = rfrac(ctx, da, opts.wx ? rnd(ctx, opts.wx[0], opts.wx[1]) : 0), y = rfrac(ctx, db, opts.wy ? rnd(ctx, opts.wy[0], opts.wy[1]) : 0);
    const r = o === "+" ? V(x).add(V(y)) : V(x).sub(V(y));
    if (!r.gt(0)) continue;
    if (opts.under1 && !r.lt(1)) continue;
    if (opts.over1 && !r.gt(1)) continue;
    if (opts.regroup !== undefined && o === "-") { const L = lcm(da, db); if ((x[1] * L / da < y[1] * L / db) !== opts.regroup) continue; }
    if (simplest(r)[1] === 0 && !opts.wholeOK) continue;
    return [x, y];
  }
  need(false, "fPick");
}
function ce2c_L1(ctx) {
  const N = namer(ctx), used = new Set(), items = [];
  const plan = [["like", "+"], ["like", "-"], ["rel", "+", true], ["rel", "-"]];
  for (const [kind, o, x] of plan) {
    const t = pickT(ctx, o === "+" ? FWP_ADD : FWP_SUB, () => true, used);
    const [a, b] = fPick(ctx, kind, o, { under1: true, x, wholeOK: false });
    items.push(fwp1(ctx, [N(), N()], t, a, o, b));
  }
  return items;
}
function ce2c_L2(ctx) {
  const N = namer(ctx), used = new Set(), items = [];
  const plan = [["unrel", "+", { over1: true, maxL: 12 }], ["rel", "+", { wx: [1, 3], wy: [1, 2], x: true }],
                ["rel", "-", { wx: [2, 5], regroup: true }], ["unrel", "-", { wx: [3, 6], wy: [1, 2], regroup: true }]];
  for (const [kind, o, opts] of plan) {
    const mixed = opts.wx || opts.wy;
    const t = pickT(ctx, o === "+" ? FWP_ADD : FWP_SUB, tt => !(mixed && tt.whole) && !(opts.over1 && tt.whole), used);
    const [a, b] = fPick(ctx, kind, o, opts);
    items.push(fwp1(ctx, [N(), N()], t, a, o, b));
  }
  return items;
}
// two-step stories: x, y, z are [w, n, d]
const FWP_TWO = [
  { id: "flr", plan: "x-y-z", u: ["cup", "cups"], s: (n, x, y, z) => `${n[0]} had ${x} of flour. ${n[0]} used ${y} for bread and ${z} for muffins.`, ask: () => "How much flour is left?" },
  { id: "trl", plan: "z-(x+y)", u: ["mile", "miles"], s: (n, x, y, z) => `${n[0]} hiked ${x} on Monday and ${y} on Tuesday. The whole trail is ${z} long.`, ask: n => `How much farther does ${n[0]} need to hike?` },
  { id: "tnk", plan: "x-y+z", u: ["gallon", "gallons"], s: (n, x, y, z) => `A fish tank had ${x} of water. ${y} leaked out. Then ${z} were added.`, ask: () => "How much water is in the tank now?" },
  { id: "prc", plan: "z-(x+y)", u: ["hour", "hours"], s: (n, x, y, z) => `${n[0]} practiced piano for ${x} on Monday and ${y} on Tuesday. ${n[1]} practiced for ${z} in all.`, ask: n => `How much longer did ${n[1]} practice than ${n[0]}?` },
  { id: "gdn", plan: "z-(x+y)", u: ["yard", "yards"], s: (n, x, y, z) => `A garden row is ${z} long. ${n[0]} plants beans in ${x} and corn in ${y}.`, ask: () => "How much of the row is left for flowers?" },
  { id: "rbn", plan: "(x+y)-z", u: ["yard", "yards"], s: (n, x, y, z) => `${n[0]} has ${x} of red ribbon and ${y} of blue ribbon. ${n[0]} uses ${z} to wrap a gift.`, ask: () => "How much ribbon is left?" },
];
/** Evaluate a two-step plan exactly; returns {r, steps: [[a, o, b], ...]}. */
function planEval(plan, x, y, z) {
  const add = (a, b) => V(a).add(V(b)), sub = (a, b) => V(a).sub(V(b)), tri = v => simplest(v);
  if (plan === "x-y-z") { const s1 = sub(x, y); return { r: s1.sub(V(z)), steps: [[x, "-", y], [tri(s1), "-", z]], expr: e => `${e(x)} − ${e(y)} − ${e(z)}` }; }
  if (plan === "z-(x+y)") { const s1 = add(x, y); return { r: V(z).sub(s1), steps: [[x, "+", y], [z, "-", tri(s1)]], expr: e => `${e(z)} − (${e(x)} + ${e(y)})` }; }
  if (plan === "x-y+z") { const s1 = sub(x, y); return { r: s1.add(V(z)), steps: [[x, "-", y], [tri(s1), "+", z]], expr: e => `${e(x)} − ${e(y)} + ${e(z)}` }; }
  if (plan === "(x+y)-z") { const s1 = add(x, y); return { r: s1.sub(V(z)), steps: [[x, "+", y], [tri(s1), "-", z]], expr: e => `(${e(x)} + ${e(y)}) − ${e(z)}` }; }
  throw new Error(plan);
}
function fwp2(ctx, names, t) {
  for (let k = 0; k < 600; k++) {
    const ds = ctx.rng.shuffle(DEN_ALL.filter(d => d <= 12)).slice(0, 3), [dx, dy, dz] = ds;
    if (lcm(dx, dy) > 12 || lcm(dx, dz) > 24 || lcm(dy, dz) > 24 || lcm(lcm(dx, dy), dz) > 24) continue;
    const big = t.plan === "z-(x+y)" ? "z" : "x";
    const x = rfrac(ctx, dx, big === "x" ? rnd(ctx, 2, 5) : rnd(ctx, 0, 2)), y = rfrac(ctx, dy, rnd(ctx, 0, 1)), z = rfrac(ctx, dz, big === "z" ? rnd(ctx, 3, 6) : rnd(ctx, 0, 2));
    const P2 = planEval(t.plan, x, y, z);
    if (!P2.r.gt(0)) continue;
    const okSteps = P2.steps.every(([a, o, b]) => (o === "+" || V(a).gt(V(b))) && lcm(a[2], b[2]) <= 24 && a[2] !== b[2]);
    if (!okSteps) continue;
    const ans = simplest(P2.r); if (!ans[1]) continue;
    const stepH = P2.steps.map(([a, o, b]) => { const [sh, st] = fsteps(a, o, b); return `<div class="kfs">${H(a)} ${op(o === "+" ? "+" : "−")} ${H(b)} ${st[0].startsWith("=") ? "" : EQ} ${sh.join(" ")}</div>`; }).join("");
    const unit = unitOf(t.u, P2.r);
    const S = f => t.s(names, f(x), f(y), f(z));
    const story = S(v => fx(v, t.u)), storyT = S(v => fxT(v, t.u)), ask = t.ask(names);
    return { q: `${storyT} ${ask}`, a: `${T(ans)} ${unit}`, note: P2.steps.map(([a, o, b]) => `${T(a)} ${o === "+" ? "+" : "−"} ${T(b)}`).join("; "), chk: { t: "calc", expr: P2.expr(fxE) },
      html: key => wpBody(key, { text: `${story} <b>${ask}</b>`, unit, ans: H(ans), steps: stepH }).replace(/class="line wpal"/, 'class="line wpal wplf"') };
  }
  need(false, "fwp2");
}
/** Estimate first (round each mixed number to the nearest whole), then solve. */
function fwpEst(ctx, names, t) {
  for (let k = 0; k < 400; k++) {
    const [a, b] = fPick(ctx, "unrel", "+", { wx: [1, 4], wy: [1, 4] });
    const near = x => { const v = V(x); return Math.floor(v.num() + 0.5); }, half = x => x[1] * 2 === x[2];
    if (half(a) || half(b)) continue;
    const est = near(a) + near(b), r = V(a).add(V(b)), ans = simplest(r);
    const story = t.s(names, uu => fx(a, uu), uu => fx(b, uu), t.u), storyT = t.s(names, uu => fxT(a, uu), uu => fxT(b, uu), t.u), ask = t.ask(names);
    const [sh] = fsteps(a, "+", b), unit = t.unit || unitOf(t.u, r);
    return { q: `${storyT} ${ask} (estimate first)`, a: `${T(ans)} ${unit}`, note: `estimate ${near(a)} + ${near(b)} = ${est}`, chk: { t: "calc", expr: `${fxE(a)} + ${fxE(b)}` }, est,
      html: key => wpBody(key, { text: `${story} <b>${ask}</b>`, unit, ans: H(ans), steps: `<div class="kfs">${sh.join(" ")}</div>`,
        extra: "" }).replace('<div class="wpt">', `<div class="wpt">`).replace('<div class="wpw">', `<div class="row"><span class="small">Estimate first. Round to whole numbers:</span>${boxRow(key, [String(near(a)), String(near(b)), String(est)], ["+", "="], "0.5in")}</div><div class="wpw">`).replace(/class="line wpal"/, 'class="line wpal wplf"') };
  }
  need(false, "fwpEst");
}
function ce2c_L3(ctx) {
  const N = namer(ctx), ts = ctx.rng.shuffle(FWP_TWO), out = {};
  const used = new Set(["pt", "pz"]);
  out.a = fwpEst(ctx, [N(), N()], pickT(ctx, FWP_ADD, () => true, used));
  ["b", "c", "d"].forEach((l, i) => { out[l] = fwp2(ctx, [N(), N()], ts[i]); });
  need(Object.values(out).some(it => /\/(7|9|11)\b/.test(it.q)), "5.CE.2.c Level 3: a 7, 9, or 11 problem");
  return out;
}
function buildCE2c(ctx) {
  const t = "Fraction Word Problems";
  const L1 = ce2c_L1(ctx); recC(ctx, 1, L1);
  const s1 = sheet(ctx, 1, t, "Like and related denominators", "Read each problem. Write an equation. Solve it. Write the answer in simplest form with the label.",
    k => wpCells(numbered(L1.map(it => it.html(k))), ROWS2),
    [`<span class="wpx">${H(P(1, 4), "sf")} of a cake is on a plate. ${H(P(3, 8), "sf")} of the cake is in a box. How much cake is there?</span><span class="nw">${H(P(2, 8))} ${op("+")} ${H(P(3, 8))} ${EQ} <b>${H(P(5, 8))}</b></span>`, "1/4 of a cake and 3/8 of a cake: 2/8 + 3/8 = 5/8"], PB);
  const L2 = ce2c_L2(ctx); recC(ctx, 2, L2);
  const s2 = sheet(ctx, 2, t, "Unlike denominators and mixed numbers", "Read each problem. Write an equation. Rename with the LCD. Solve. Write the answer in simplest form with the label.",
    k => wpCells(numbered(L2.map(it => it.html(k))), ROWS2),
    [`<span class="wpx">A path is ${H(mx(2, 1, 3), "sf")} miles. ${H(P(3, 4), "sf")} mile is paved. How much is not paved?</span><span class="nw">${H(mx(2, 4, 12))} ${op("−")} ${H(P(9, 12))} ${EQ} ${H(mx(1, 16, 12))} ${op("−")} ${H(P(9, 12))} ${EQ} <b>${H(mx(1, 7, 12))}</b></span>`, "2 1/3 − 3/4 = 2 4/12 − 9/12 = 1 16/12 − 9/12 = 1 7/12 miles"], PB);
  const L3 = ce2c_L3(ctx); recL(ctx, 3, L3, "abcd");
  const s3 = sheet(ctx, 3, t, "Two steps", "Read each box. Show each step. Write the answer in simplest form with the label.",
    k => wpCells([..."abcd"].map(l => [l, L3[l].html(k)]), ROWS2),
    [`<span class="wpx">${H(mx(3, 1, 2), "sf")} cups of milk. ${H(P(3, 4), "sf")} cup for soup, ${H(P(1, 4), "sf")} cup for bread. How much is left?</span><span class="nw">${H(mx(3, 1, 2))} ${op("−")} ${H(P(3, 4))} ${EQ} ${H(mx(2, 3, 4))}</span><span class="nw">${H(mx(2, 3, 4))} ${op("−")} ${H(P(1, 4))} ${EQ} <b>${H(mx(2, 1, 2))}</b></span>`, "3 1/2 − 3/4 = 2 3/4; 2 3/4 − 1/4 = 2 1/2 cups"], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "5.CE.2.c", strand: "CE", title: "Fraction Word Problems", levels: ["Like and related denominators", "Unlike denominators and mixed numbers", "Two steps"], build: buildCE2c });

// ================================================================ 5.CE.2.d  a whole number (12 or less) times a proper fraction, with models
/** Proper fractions n/d with d a factor of N (N <= 12). unit: only n = 1. */
function wfPairs(unit = false, x = null) {
  const out = [];
  for (let N = 2; N <= 12; N++) for (let d = 2; d <= N; d++) {
    if (N % d) continue;
    if (x !== null && x !== isXd(d)) continue;
    if (N === d && !isXd(d) && unit) continue;     // unit fractions: at least 2 in each group (7, 9, and 11 can only be groups of 1); other fractions may use groups of 1 (3/4 × 4)
    for (let n = 1; n < d; n++) { if (gcd(n, d) !== 1 || (unit && n !== 1) || (!unit && n === 1)) continue; out.push([N, n, d]); }
  }
  return out;
}
const wfCheck = (ctx, N, n, d) => need(N <= 12 && n < d && N % d === 0, `${ctx.code}: ${n}/${d} × ${N} breaks the limits`);
/** Equal-groups model: N dots in d groups; shade n groups (shade = true on the key, or always when `show`). */
function groupsSVG(N, d, n, shade, size = 13) {
  if (d >= 5) size = Math.min(size, 12);
  const k = N / d, per = Math.min(k, 3), rows = Math.ceil(k / per), gw = per * size + 10, gh = rows * size + 10, gap = d >= 5 ? 6 : 8;
  const W = d * gw + (d - 1) * gap + 2, Hh = gh + 2, o = [`<svg width="${W}" height="${Hh}" xmlns="http://www.w3.org/2000/svg">`];
  for (let g = 0; g < d; g++) {
    const x0 = 1 + g * (gw + gap), on = shade && g < n;
    o.push(`<rect x="${x0}" y="1" width="${gw}" height="${gh}" rx="7" fill="${on ? "#f4c9c5" : "#fff"}" stroke="${on ? KEYC : INK}" stroke-width="${on ? 2 : 1.3}"/>`);
    for (let i = 0; i < k; i++) { const cx = x0 + 5 + (i % per) * size + size / 2, cy = 6 + Math.floor(i / per) * size + size / 2; o.push(`<circle cx="${cx}" cy="${cy}" r="${(size * 0.3).toFixed(1)}" fill="${INK}"/>`); }
  }
  return o.join("") + "</svg>";
}
/** Loose dots (students circle the groups themselves). */
function dotsSVG(N, size = 16) { const per = 6, rows = Math.ceil(N / per), o = [`<svg width="${per * size + 4}" height="${rows * size + 4}" xmlns="http://www.w3.org/2000/svg">`];
  for (let i = 0; i < N; i++) o.push(`<circle cx="${2 + (i % per) * size + size / 2}" cy="${2 + Math.floor(i / per) * size + size / 2}" r="${(size * 0.28).toFixed(1)}" fill="${INK}"/>`);
  return o.join("") + "</svg>"; }
/** Number line from 0 to the product, ticks every 1/d, N jumps of n/d drawn as arcs. */
function jumpsSVG(N, n, d, key, width = 264) {
  const tot = N * n, L = 14, Rr = width - 14, y = 52, step = (Rr - L) / tot, o = [`<svg width="${width}" height="76" xmlns="http://www.w3.org/2000/svg" font-family="AH, Arial" font-size="13">`];
  o.push(`<line x1="${L - 6}" y1="${y}" x2="${Rr + 6}" y2="${y}" stroke="${INK}" stroke-width="1.5"/>`);
  for (let i = 0; i <= tot; i++) { const x = L + i * step, big = i % d === 0; o.push(`<line x1="${x.toFixed(1)}" y1="${y - (big ? 8 : 5)}" x2="${x.toFixed(1)}" y2="${y + (big ? 8 : 5)}" stroke="${INK}" stroke-width="${big ? 1.6 : 1}"/>`);
    if (big) o.push(`<text x="${x.toFixed(1)}" y="${y + 22}" text-anchor="middle" fill="${INK}">${i / d}</text>`); }
  for (let j = 0; j < N; j++) { const x1 = L + j * n * step, x2 = L + (j + 1) * n * step, mid = (x1 + x2) / 2, h = Math.min(26, 10 + n * step * 0.35);
    o.push(`<path d="M${x1.toFixed(1)} ${y - 3} Q ${mid.toFixed(1)} ${(y - h * 1.8).toFixed(1)} ${x2.toFixed(1)} ${y - 3}" fill="none" stroke="${INK}" stroke-width="1.4"/>`); }
  if (key) o.push(`<circle cx="${Rr.toFixed(1)}" cy="${y}" r="6" fill="none" stroke="${KEYC}" stroke-width="2.4"/>`);
  return o.join("") + "</svg>";
}
function wfGroupItem(ctx, [N, n, d], inline = false) {
  wfCheck(ctx, N, n, d); const r = n * N / d;
  if (inline) return { q: `${n}/${d} × ${N} = ? (${N} dots in ${d} equal groups)`, a: String(r), note: `${N} ÷ ${d} = ${N / d} in each group`, chk: { t: "calc", expr: `${n}/${d} × ${N}` },
    html: (key, qn) => `<div class="er"><div class="row">${qs(qn)}<span class="svgwrap">${groupsSVG(N, d, n, key, d <= 4 ? 15 : 12)}</span><span style="width:14pt"></span>${H(P(n, d))}${op("×")}<span class="wh">${N}</span>${EQ}${nbox(key, String(r), "0.55in")}${key ? `<span class="ks ksi">${N} ÷ ${d} = ${N / d} in each group</span>` : ""}</div></div>` };
  return { q: `${n}/${d} × ${N} = ? (${N} dots in ${d} equal groups)`, a: String(r), note: `${N} ÷ ${d} = ${N / d} in each group; ${n} group${n > 1 ? "s" : ""} = ${r}`, chk: { t: "calc", expr: `${n}/${d} × ${N}` },
    html: (key, qn) => `<div class="gi wfg"><div class="gq">${qs(qn)}<span class="svgwrap">${groupsSVG(N, d, n, key, d <= 4 ? 17 : 13)}</span></div><div class="gl">${H(P(n, d))}${op("×")}<span class="wh">${N}</span>${EQ}${nbox(key, String(r), "0.55in")}</div>${kstep(key, `${N} ÷ ${d} = ${N / d} in each group`)}</div>` };
}
function wfLineItem(ctx, [N, n, d]) {
  wfCheck(ctx, N, n, d); const r = n * N / d;
  return { q: `${N} × ${n}/${d} = ? (number line: ${N} jumps of ${n}/${d})`, a: String(r), note: `${N * n}/${d} = ${r}`, chk: { t: "calc", expr: `${N} × ${n}/${d}` },
    html: (key, qn) => `<div class="er"><div class="row">${qs(qn)}<span class="small">${N} jumps of ${H(P(n, d), "sf")} each</span></div><div class="row" style="margin-left:30pt"><span class="svgwrap">${jumpsSVG(N, n, d, key)}</span></div><div class="row" style="margin-left:30pt"><span class="wh">${N}</span>${op("×")}${H(P(n, d))}${EQ}${nbox(key, String(r), "0.55in")}${key ? `<span class="ks ksi">${N} × ${n} = ${N * n} ${UNIT[d] || PIECE[d] || "parts"} = ${r}</span>` : ""}</div></div>` };
}
function ce2d_L1(ctx) {
  const pool = wfPairs(true, false).filter(t => t.join() !== "8,1,4"), by = d => pool.filter(t => t[2] === d);   // 1/4 × 8 is the example
  const picks = [ctx.one(by(2), t => `wf:${t}`), ctx.one(by(3), t => `wf:${t}`), ctx.one(by(4), t => `wf:${t}`), ctx.one(pool.filter(t => t[2] >= 5 && t[2] <= 6), t => `wf:${t}`),
                 ctx.one(pool.filter(t => t[0] >= 10), t => `wf:${t}`), ctx.one(wfPairs(true, true), t => `wf:${t}`)];
  return picks.map(t => wfGroupItem(ctx, t));
}
function ce2d_L2(ctx) {
  const pool = wfPairs(false, false).filter(t => t.join() !== "8,3,4");   // 3/4 × 8 is the example
  const A = [ctx.one(pool.filter(t => t[2] <= 4 && t[0] <= 8), t => `wf:${t}`), ctx.one(pool.filter(t => t[2] <= 4 && t[0] > 8), t => `wf:${t}`), ctx.one(pool.filter(t => t[2] >= 5), t => `wf:${t}`), ctx.one(wfPairs(false, true), t => `wf:${t}`)].map(t => wfGroupItem(ctx, t));
  const lp = pool.filter(([N, n, d]) => N * n <= 20 && N * n / d <= 6 && N * n / d >= 2);
  const B = ctx.fresh(lp, 2, t => `wfl:${t}`, t => t[2]).map(t => wfLineItem(ctx, t));
  return { A, B };
}
// word problems: N and n/d with d a factor of N
const WF_WP = [
  { id: "bus", s: (nm, N, f) => `There are ${N} students in a club. ${f} of them ride the bus.`, ask: () => "How many students ride the bus?", unit: "students", expr: (N, f) => `${f} × ${N}` },
  { id: "stk", s: (nm, N, f) => `${nm[0]} has ${N} stickers. ${nm[0]} gives ${f} of them to a friend.`, ask: () => "How many stickers does the friend get?", unit: "stickers", expr: (N, f) => `${f} × ${N}` },
  { id: "cry", s: (nm, N, f) => `A box has ${N} crayons. ${f} of the crayons are red.`, ask: () => "How many crayons are red?", unit: "crayons", expr: (N, f) => `${f} × ${N}` },
  { id: "win", s: (nm, N, f) => `A team played ${N} games. The team won ${f} of the games.`, ask: () => "How many games did the team win?", unit: "games", expr: (N, f) => `${f} × ${N}` },
  { id: "mlk", s: (nm, N, f, fu) => `One batch of muffins needs ${fu} of milk.`, ask: (nm, N) => `How many cups of milk are needed for ${N} batches?`, unit: "cups", u: ["cup", "cups"], expr: (N, f) => `${N} × ${f}` },
  { id: "lap", s: (nm, N, f, fu) => `One lap around the track is ${fu}. ${nm[0]} runs ${N} laps.`, ask: nm => `How far does ${nm[0]} run?`, unit: "miles", u: ["mile", "miles"], expr: (N, f) => `${N} × ${f}` },
  { id: "rib", s: (nm, N, f, fu) => `Each bow uses ${fu} of ribbon. ${nm[0]} makes ${N} bows.`, ask: () => "How much ribbon is used?", unit: "yards", u: ["yard", "yards"], expr: (N, f) => `${N} × ${f}` },
];
function wfWP(ctx, names, t, [N, n, d], model = true) {
  wfCheck(ctx, N, n, d); const r = n * N / d, f = P(n, d);
  const fu = t.u ? `${H(f, "sf")} ${t.u[0]}` : "", fuT = t.u ? `${n}/${d} ${t.u[0]}` : "";
  const story = t.s(names, N, H(f, "sf"), fu), storyT = t.s(names, N, `${n}/${d}`, fuT), ask = t.ask(names, N);
  const unit = t.u ? (r === 1 ? t.u[0] : t.u[1]) : t.unit;
  const expr = t.expr(N, `${n}/${d}`);
  const mdl = model && !t.u && N !== d ? `<div class="svgwrap" style="margin:2pt 0">${dotsSVG(N)}</div><div class="small">Circle ${d} equal groups. Then count ${n} group${n > 1 ? "s" : ""}.</div>` : "";
  return { q: `${storyT} ${ask}`, a: `${r} ${unit}`, note: `${expr} = ${r}`, chk: { t: "calc", expr },
    html: key => wpBody(key, { text: `${story} <b>${ask}</b>`, model: mdl, eqLine: true, eq: `${expr.replace(`${n}/${d}`, H(f))} ${EQ} ${r}`, unit, ans: String(r),
      steps: `<div class="kfs">${t.u ? `${N} × ${n} = ${N * n} ${PIECE[d]} = ${r}` : `${N} ÷ ${d} = ${N / d} in each group; ${n} × ${N / d} = ${r}`}</div>` }).replace(/class="line wpl"/, 'class="line wpl wplf"') };
}
function ce2d_L3(ctx) {
  const N = namer(ctx), out = {}, pool = wfPairs(false, false), ts = ctx.rng.shuffle(WF_WP.filter(t => !t.u)), tu = ctx.rng.shuffle(WF_WP.filter(t => t.u));
  out.a = wfWP(ctx, [N()], ts[0], ctx.one(pool.filter(t => t[0] >= 6 && t[2] <= 4), t => `wfw:${t}`));
  out.b = wfWP(ctx, [N()], tu[0], ctx.one(pool.filter(t => t[0] >= 4 && t[1] * t[0] / t[2] <= 9), t => `wfw:${t}`));
  out.c = wfWP(ctx, [N()], ts[1], ctx.one(wfPairs(false, true), t => `wfw:${t}`));
  // d: write the multiplication for a model
  const [fN, fn, fd] = ctx.one(pool.filter(t => t[2] <= 6 && t[0] >= 6), t => `wfm:${t}`), fr_ = fn * fN / fd;
  out.d = { q: `Write the multiplication the model shows: ${fN} dots in ${fd} groups, ${fn} groups shaded`, a: `${fn}/${fd} × ${fN} = ${fr_}`, note: "", chk: { t: "model", N: fN, n: fn, d: fd },
    html: k => cellbox(k, `The model shows ${fN} dots in ${fd} equal groups. ${fn} groups are shaded. <b>Write the multiplication and the answer.</b>`,
      `<div class="svgwrap" style="margin:4pt 0">${groupsSVG(fN, fd, fn, true).replace(/#f4c9c5/g, "#d9d9d9").replace(new RegExp(KEYC, "g"), INK)}</div>`,
      `<div class="row">${fblank(k, [fn, fd])}${op("×")}${nbox(k, String(fN), "0.5in")}${EQ}${nbox(k, String(fr_), "0.5in")}</div>`, "") };
  return out;
}
function buildCE2d(ctx) {
  const t = "Multiply a Whole Number by a Fraction";
  const L1 = ce2d_L1(ctx); recC(ctx, 1, L1);
  const s1 = sheet(ctx, 1, t, "Unit fractions with groups", "Each model shows equal groups. Color 1 group. Count the dots in 1 group. Write the answer.",
    k => g2(L1.map((it, i) => it.html(k, i + 1)), "0.3in"),
    [`<span class="svgwrap">${groupsSVG(8, 4, 1, true)}</span><span class="exstack"><span>${H(P(1, 4))} × 8: 8 dots in 4 equal groups.</span><span>1 group has 2 dots. ${H(P(1, 4))} × 8 = <b>2</b></span></span>`, "1/4 × 8: 8 dots in 4 equal groups; 1 group has 2 dots; 1/4 × 8 = 2"]);
  const L2 = ce2d_L2(ctx); recC(ctx, 2, L2.A.concat(L2.B));
  const s2 = sheet(ctx, 2, t, "Fractions with groups and number lines", "Use the model. Write the answer as a whole number.",
    k => part("Part A", "", "Color the groups the fraction tells you. Count the dots.") + g2(L2.A.map((it, i) => it.html(k, i + 1)), "0.3in") +
         part("Part B", "margin-top:6pt", "Count the jumps. Where does the last jump land?") + g2(L2.B.map((it, i) => it.html(k, i + 5)), "0.3in"),
    [`<span class="svgwrap">${groupsSVG(8, 4, 3, true)}</span><span class="exstack"><span>${H(P(3, 4))} × 8: 4 groups of 2. Color 3 groups.</span><span>3 groups have 6 dots. ${H(P(3, 4))} × 8 = <b>6</b></span></span>`, "3/4 × 8: 4 groups of 2; 3 groups = 6"]);
  const L3 = ce2d_L3(ctx); recL(ctx, 3, L3, "abcd");
  const s3 = sheet(ctx, 3, t, "Word problems", "Read each box. Write a multiplication. Use a model if it helps. Write the answer with the label.",
    k => wpCells([..."abcd"].map(l => [l, L3[l].html(k)]), ROWS2),
    [`<span class="wpx">There are 10 apples. ${H(P(2, 5), "sf")} of them are green. How many are green?</span><span class="nw">${H(P(2, 5))} × 10: 10 ÷ 5 = 2 in each group, 2 groups = <b>4 apples</b></span>`, "10 apples, 2/5 green: 2/5 × 10; 10 ÷ 5 = 2 in each group; 2 groups = 4"], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "5.CE.2.d", strand: "CE", title: "Multiply a Whole Number by a Fraction", levels: ["Unit fractions with groups", "Fractions with groups and number lines", "Word problems"], build: buildCE2d });

// ================================================================ 5.CE.2  mixed review (a, b, c, d)
function buildCE2(ctx) {
  const t = "Fraction Review";
  const N = namer(ctx);
  // Level 1: LCM, like/related add and subtract, unit fraction of a set, one story
  const P1 = lcmPairs(24, (a, b) => !related(a, b) && lcm(a, b) <= 15);
  const A = ctx.fresh(P1, 2, pairId).map(p => lcmItem(ctx, p));
  const bare = (x, o, y) => { const r = o === "+" ? V(x).add(V(y)) : V(x).sub(V(y)), [sh] = ceSteps(x, o, y), sym = o === "+" ? "+" : "−", ans = simplest(r);
    return { q: `${T(x)} ${sym} ${T(y)} =`, a: T(ans), note: "", chk: { t: "calc", expr: `${fxE(x)} ${sym} ${fxE(y)}` },
      html: (key, qn) => `<div class="er"><div class="row">${qs(qn)}${H(x)}${op(sym)}${H(y)}${EQ}${ansbox(key, H(ans, "key"), "0.9in", "0.56in")}</div>${kstep(key, sh.join(" "))}</div>` }; };
  const B = [bare(...(() => { const [x, y] = fPick(ctx, "rel", "+", { under1: true }); return [x, "+", y]; })()), bare(...(() => { const [x, y] = fPick(ctx, "rel", "-", { x: true }); return [x, "-", y]; })())];
  const C = [wfGroupItem(ctx, ctx.one(wfPairs(true, false), t2 => `wf:${t2}`), true)];
  const D = [fwp1(ctx, [N(), N()], ctx.rng.pick(FWP_ADD.filter(x => !x.whole)), ...(() => { const [x, y] = fPick(ctx, "rel", "+", { under1: true }); return [x, "+", y]; })())];
  recC(ctx, 1, A.concat(B, C, D));
  const s1 = sheet(ctx, 1, t, "Mixed review", "Read the directions for each part.",
    k => part("Part A", "", "Find the LCM.") + tight(g2(A.map((it, i) => it.html(k, i + 1)), "0.3in")) +
         part("Part B", "margin-top:6pt", "Add or subtract. Write the answer in simplest form.") + tight(g2(B.map((it, i) => it.html(k, i + 3)), "0.3in")) +
         part("Part C", "margin-top:6pt", "Color 1 group. Count the dots.") + C.map((it, i) => it.html(k, 5)).join("") +
         part("Part D", "margin-top:6pt", "Word problem.") + wpCells(numbered(D.map(it => it.html(k)), 6), ["minmax(0,1fr)"], 1),
    [exParts([["A", `LCM of 4 and 6 = <b>12</b>`], ["B", `${H(P(1, 3))} ${op("+")} ${H(P(1, 6))} ${EQ} ${H(P(2, 6))} ${op("+")} ${H(P(1, 6))} ${EQ} <b>${H(P(1, 2))}</b>`], ["C", `${H(P(1, 3))} × 6 = <b>2</b>`]]), "A: LCM of 4 and 6 = 12. B: 1/3 + 1/6 = 2/6 + 1/6 = 1/2. C: 1/3 × 6 = 2"], PB);
  // Level 2: LCD and rename, unlike/mixed add and subtract, non-unit fraction × whole, a mixed-number story
  const P2 = lcmPairs(24, (a, b) => !related(a, b));
  const A2 = [lcdItem(ctx, ...(() => { const [a, b] = ctx.one(P2.filter(([a, b]) => !isXd(a) && !isXd(b)), p => `lcd:${p}`); return [fracOf(ctx, a), fracOf(ctx, b)]; })())];
  const B2 = [bare(...(() => { const [x, y] = fPick(ctx, "unrel", "+", { over1: true, maxL: 12 }); return [x, "+", y]; })()), bare(...(() => { const [x, y] = fPick(ctx, "unrel", "-", { wx: [2, 5], regroup: true, x: true }); return [x, "-", y]; })())];
  const C2 = [wfGroupItem(ctx, ctx.one(wfPairs(false, false).filter(t2 => t2[0] / t2[2] >= 2), t2 => `wf:${t2}`), true)];
  const D2 = [fwp1(ctx, [N(), N()], ctx.rng.pick(FWP_SUB.filter(x => !x.whole)), ...(() => { const [x, y] = fPick(ctx, "unrel", "-", { wx: [2, 5], wy: [1, 2], regroup: true }); return [x, "-", y]; })())];
  recC(ctx, 2, A2.concat(B2, C2, D2));
  const s2 = sheet(ctx, 2, t, "Mixed review", "Read the directions for each part.",
    k => part("Part A", "", "Find the LCD. Rename both fractions.") + A2.map(it => it.html(k, 1)).join("") +
         part("Part B", "margin-top:6pt", "Add or subtract. Write the answer in simplest form.") + tight(g2(B2.map((it, i) => it.html(k, i + 2)), "0.3in")) +
         part("Part C", "margin-top:6pt", "Color the groups. Count the dots.") + C2.map(it => it.html(k, 4)).join("") +
         part("Part D", "margin-top:6pt", "Word problem.") + wpCells(numbered(D2.map(it => it.html(k)), 5), ["minmax(0,1fr)"], 1),
    [exParts([["A", `${H(P(1, 4))} and ${H(P(5, 6))}: LCD <b>12</b>`], ["B", `${H(mx(2, 1, 4))} ${op("−")} ${H(P(2, 3))} ${EQ} ${H(mx(1, 15, 12))} ${op("−")} ${H(P(8, 12))} ${EQ} <b>${H(mx(1, 7, 12))}</b>`], ["C", `${H(P(2, 3))} × 9 = <b>6</b>`]]), "A: 1/4 and 5/6: LCD 12. B: 2 1/4 − 2/3 = 1 15/12 − 8/12 = 1 7/12. C: 2/3 × 9 = 6"], PB);
  // Level 3: four stories: two steps, estimate first, whole × fraction, LCM
  const N3 = namer(ctx), ts = ctx.rng.shuffle(FWP_TWO), u3 = new Set(["pt", "pz"]);
  const L3 = { a: fwpEst(ctx, [N3(), N3()], pickT(ctx, FWP_ADD, () => true, u3)), b: fwp2(ctx, [N3(), N3()], ts[0]),
               c: wfWP(ctx, [N3()], ctx.rng.pick(WF_WP.filter(x => !x.u)), ctx.one(wfPairs(false, false).filter(t2 => t2[0] >= 6), t2 => `wfw:${t2}`)),
               d: ce2a_L3(ctx).e };
  recL(ctx, 3, L3, "abcd");
  const s3 = sheet(ctx, 3, t, "Mixed review", "Read each box. Show your steps. Write answers in simplest form with the label.",
    k => wpCells([..."abcd"].map(l => [l, L3[l].html(k)]), ROWS2),
    [exParts([["Two steps", `${H(mx(3, 1, 2))} ${op("−")} ${H(P(3, 4))} ${EQ} ${H(mx(2, 3, 4))}; ${H(mx(2, 3, 4))} ${op("−")} ${H(P(1, 4))} ${EQ} <b>${H(mx(2, 1, 2))}</b>`], ["Of a set", `${H(P(3, 4))} of 8 = <b>6</b>`]]), "Two steps: 3 1/2 − 3/4 = 2 3/4; 2 3/4 − 1/4 = 2 1/2. Of a set: 3/4 of 8 = 6"], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "5.CE.2", strand: "CE", title: "Fraction Review", levels: ["Mixed review", "Mixed review", "Mixed review"], parent: ["5.CE.2.a", "5.CE.2.b", "5.CE.2.c", "5.CE.2.d"], build: buildCE2 });

// ============================================================================================
// 5.CE.3 — decimals: estimate (a), multiply (b), divide (c), word problems with +, −, × (d) and ÷ (e).
// Limits (VDOE 2023):
//   b: factors are 2-digit × 1-digit, 3-digit × 1-digit, or 2-digit × 2-digit (leading zeros are not counted);
//      products go no further than the thousandths place.
//   c: quotients have at most four digits (whole, tenths, hundredths, or thousandths); the divisor is a
//      one-digit whole number or a decimal in tenths; no more than one zero is annexed to the dividend.
//   a: round to the nearest whole number, tenth, or hundredth.
// Here a "decimal in tenths" divisor is 0.2 to 0.9, and a dividend divided by tenths always has a decimal point,
// so moving the point never annexes a zero. A quotient's digit count includes a leading 0 (0.125 has 4 digits).
// ============================================================================================
const dd = (n, p) => new Q(n, 10 ** p);                 // n / 10^p as an exact decimal
const ds = v => decStr(Q.from(v));                       // "3.25"
const dsP = (v, p) => decStr(Q.from(v), p);              // padded: "2.50"
/** 3.b limits: digit sizes of the factors, product to thousandths. */
function mulLimits(code, a, b) {
  const da = sigDigits(a), db = sigDigits(b), lo = Math.min(da, db), hi = Math.max(da, db);
  need((lo === 1 && hi <= 3) || (lo === 2 && hi === 2), `${code}: factors ${ds(a)} × ${ds(b)} are ${da}-digit by ${db}-digit`);
  need(dplaces(a) + dplaces(b) <= 3, `${code}: ${ds(a)} × ${ds(b)} goes past thousandths`);
  return Q.from(a).mul(Q.from(b));
}
/** 3.c limits: divisor, quotient size, annexed zeros. */
function divLimits(code, a, b) {
  a = Q.from(a); b = Q.from(b); const q = a.div(b);
  need(terminates(q), `${code}: ${ds(a)} ÷ ${ds(b)} does not end`);
  const tenths = b.d === 10 && b.n >= 2 && b.n <= 9, whole = b.d === 1 && b.n >= 2 && b.n <= 9;
  need(whole || tenths, `${code}: the divisor ${ds(b)} must be a one-digit whole number or tenths`);
  need(writtenDigits(q) <= 4, `${code}: the quotient ${ds(q)} has more than four digits`);
  const dpA = dplaces(a) - (tenths ? 1 : 0); need(dpA >= 0, `${code}: dividing by tenths needs a decimal dividend`);
  need(dplaces(q) - dpA <= 1, `${code}: ${ds(a)} ÷ ${ds(b)} needs more than one annexed zero`);
  need(dplaces(q) <= 3, `${code}: the quotient goes past thousandths`);
  return q;
}
/** Zeros annexed to the dividend (after moving the point for a tenths divisor). */
const annexed = (a, b) => { a = Q.from(a); b = Q.from(b); const t = b.d === 10 ? 1 : 0; return Math.max(0, dplaces(a.div(b)) - (dplaces(a) - t)); };

// ---------------------------------------------------------------- page pieces
/** Vertical multiplication: factors right-aligned, a rule, work room; the key shows the product. */
function vmul(key, qn, a, b, work = "0.75in", est = null) {
  const p = Q.from(a).mul(Q.from(b));
  return `<div class="vm">${est !== null ? `<div class="vme"><span class="small">Estimate:</span>${blank(key, est, "s")}</div>` : ""}<span class="qn">${qn})</span><div class="vmb"><div class="vmr">${ds(a)}</div><div class="vmr"><span class="vx">×</span>${ds(b)}</div><div class="vmrule"></div>` +
    `<div class="vmw" style="height:${work}">${key ? `<span class="key">${ds(p)}</span>` : ""}</div></div></div>`;
}
/** Long division bracket: divisor ) dividend, quotient written above (key). */
function ldiv(key, qn, a, b, work = "0.9in", note = "") {
  const q = Q.from(a).div(Q.from(b));
  const shown = key && dplaces(q) > dplaces(a) ? `${ds(a)}<span class="key">${"0".repeat(dplaces(q) - dplaces(a))}</span>` : ds(a);
  return `<div class="ld"><span class="qn">${qn})</span><div class="ldb"><div class="ldq">${key ? `<span class="key">${ds(q)}</span>` : ""}</div><div class="ldl"><span class="ldd">${ds(b)}</span><span class="ldv">${shown}</span></div>` +
    `<div class="ldw" style="height:${work}"></div></div>${key && note ? `<div class="ks ldn">${note}</div>` : ""}</div>`;
}

// ================================================================ 5.CE.3.b  multiply decimals
/** Random decimal with `sig` significant digits and `p` decimal places (no trailing zero). */
function rdec(ctx, sig, p, lead0 = false) {
  for (let k = 0; k < 400; k++) {
    const n = rnd(ctx, 10 ** (sig - 1), 10 ** sig - 1); if (n % 10 === 0) continue;
    const v = dd(n, p); if (!lead0 && v.lt(1) && p >= sig) continue; if (lead0 && !v.lt(1)) continue;
    return v;
  }
  need(false, "rdec");
}
const recD = (ctx, lv, items, q0 = 1) => recC(ctx, lv, items, q0);
/** Round for an estimate: to the nearest whole number, or to the nearest tenth when that would give 0. */
const estRound = x => { x = Q.from(x); const w = Math.floor(x.num() + 0.5); return w > 0 ? new Q(w) : new Q(Math.floor(x.num() * 10 + 0.5), 10); };
function mulItem(ctx, a, b, opts = {}) {
  const p = mulLimits(ctx.code, a, b), ea = estRound(a), eb = estRound(b), ep = ea.mul(eb);
  return { q: `${ds(a)} × ${ds(b)} =`, a: ds(p), note: opts.est ? `estimate ${ds(ea)} × ${ds(eb)} = ${ds(ep)}` : `${dplaces(a) + dplaces(b)} decimal places`, chk: { t: "calc", expr: `${ds(a)} × ${ds(b)}` },
    html: (key, qn) => vmul(key, qn, a, b, opts.work || "0.75in", opts.est ? ds(ep) : null) };
}
/** Tenths × tenths on a hundred grid: shade a columns and b rows; the overlap is the product. */
function gridMul(ctx, a, b) {
  const p = mulLimits(ctx.code, a, b), A = Q.from(a).mul(10).n, B = Q.from(b).mul(10).n;
  const svg = key => { const c = 11, o = [`<svg width="${10 * c + 2}" height="${10 * c + 2}" viewBox="-1 -1 ${10 * c + 2} ${10 * c + 2}" xmlns="http://www.w3.org/2000/svg">`];
    for (let i = 0; i < 10; i++) for (let j = 0; j < 10; j++) {
      const inA = i < A, inB = j < B, fill = inA && inB ? (key ? "#e8a19a" : "#9e9e9e") : inA || inB ? "#dedede" : "#fff";
      o.push(`<rect x="${i * c}" y="${j * c}" width="${c}" height="${c}" fill="${fill}" stroke="#666" stroke-width="0.5"/>`); }
    o.push(`<rect x="0" y="0" width="${10 * c}" height="${10 * c}" fill="none" stroke="${INK}" stroke-width="1.5"/>`); return o.join("") + "</svg>"; };
  return { q: `${ds(a)} × ${ds(b)} = ? (grid: ${A} columns, ${B} rows; overlap ${A * B} hundredths)`, a: ds(p), note: `${A * B} hundredths`, chk: { t: "calc", expr: `${ds(a)} × ${ds(b)}` },
    html: (key, qn) => `<div class="gi"><div class="gq"><span class="qn">${qn})</span><span class="svgwrap">${svg(key)}</span></div><div class="gl">${D(ds(a))}${op("×")}${D(ds(b))}${EQ}${blank(key, D(ds(p)), "s")}</div>${kstep(key, `${A * B} squares are in both = ${A * B} hundredths`)}</div>` };
}
function ce3b_L1(ctx) {
  const tn = () => dd(rnd(ctx, 2, 9), 1);
  const g1 = [tn(), tn()]; let g2 = [tn(), tn()]; while (g2[0].eq(g1[0]) && g2[1].eq(g1[1])) g2 = [tn(), tn()];
  const A = [gridMul(ctx, ...g1), gridMul(ctx, ...g2)];
  const B = [[rdec(ctx, 2, 1), rnd(ctx, 3, 9)], [rdec(ctx, 2, 1), rnd(ctx, 3, 9)], [rdec(ctx, 2, 2, true), rnd(ctx, 3, 9)], [rnd(ctx, 12, 48), dd(rnd(ctx, 2, 9), 1)]].map(([a, b]) => mulItem(ctx, a, b, { work: "1.5in" }));
  return { A, B };
}
function ce3b_L2(ctx) {
  const pairs = [[rdec(ctx, 3, 2), rnd(ctx, 3, 9)], [rdec(ctx, 3, 3, true), rnd(ctx, 2, 9)], [rdec(ctx, 3, 2), dd(rnd(ctx, 2, 9), 1)],
                 [rdec(ctx, 2, 1), rdec(ctx, 2, 1)], [rdec(ctx, 2, 2, true), rdec(ctx, 2, 1)], [rnd(ctx, 12, 39), rdec(ctx, 2, 1)]];
  return pairs.map(([a, b]) => mulItem(ctx, a, b, { est: true, work: "1.45in" }));
}
function ce3b_L3(ctx) {
  const out = {}, N = namer(ctx);
  // a: same digits, three decimal points (VDOE: 0.21 × 7.3, 21 × 0.73, 2.1 × 73)
  let x, y; for (let k = 0; k < 200; k++) { x = rnd(ctx, 12, 49); y = rnd(ctx, 12, 49); if (x % 10 && y % 10) break; }
  const trip = [[dd(x, 2), dd(y, 1)], [x, dd(y, 2)], [dd(x, 1), y]], prods = trip.map(([p1, p2]) => mulLimits(ctx.code, p1, p2));
  out.a = { q: `${x} × ${y} = ${x * y}. Use it to find ${trip.map(([p1, p2]) => `${ds(p1)} × ${ds(p2)}`).join(", ")}`, a: prods.map(ds).join(", "), note: "count the decimal places", chk: { t: "calcs", exprs: trip.map(([p1, p2]) => `${ds(p1)} × ${ds(p2)}`) },
    html: k => cellbox(k, `${x} × ${y} = <b>${fmt(x * y)}</b>. Use it to find each product.`, "",
      `<div class="stack">${trip.map(([p1, p2], i) => `<div class="row">${D(ds(p1))}${op("×")}${D(ds(p2))}${EQ}${blank(k, D(ds(prods[i])), "s")}</div>`).join("")}</div>`, "") };
  // b: the zero at the end (0.5 × 0.6 = 0.30 = 0.3)
  const bz = ctx.rng.pick([[5, 4], [5, 6], [5, 8], [2, 5], [4, 5], [6, 5], [8, 5]]), ba = dd(bz[0], 1), bb = dd(bz[1], 1), bp = mulLimits(ctx.code, ba, bb);
  out.b = { q: `${ds(ba)} × ${ds(bb)} = ? (the product ends in a zero)`, a: ds(bp), note: `${bz[0] * bz[1]} hundredths = ${dsP(bp, 2)} = ${ds(bp)}`, chk: { t: "calc", expr: `${ds(ba)} × ${ds(bb)}` },
    html: k => cellbox(k, `Multiply. Then write the product with no zero at the end.`, "", `<div class="row">${D(ds(ba))}${op("×")}${D(ds(bb))}${EQ}${blank(k, D(dsP(bp, 2)), "s")}${EQ}${blank(k, D(ds(bp)), "s")}</div>`, "") };
  // c: a leading zero (0.08 × 0.9 = 0.072)
  const ca = dd(rnd(ctx, 2, 9), 2), cb = dd(rnd(ctx, 2, 9), 1), cp = mulLimits(ctx.code, ca, cb);
  out.c = { q: `${ds(ca)} × ${ds(cb)} =`, a: ds(cp), note: `${ca.mul(100).n * cb.mul(10).n} thousandths`, chk: { t: "calc", expr: `${ds(ca)} × ${ds(cb)}` },
    html: k => cellbox(k, `Multiply. You may need a zero after the decimal point.`, "", `<div class="row">${D(ds(ca))}${op("×")}${D(ds(cb))}${EQ}${blank(k, D(ds(cp)), "s")}</div>`, `${ca.mul(100).n} × ${cb.mul(10).n} = ${ca.mul(100).n * cb.mul(10).n} thousandths`) };
  // d: find the error (decimal point in the wrong place)
  const da = rdec(ctx, 2, 1), db = rnd(ctx, 3, 9), dp = mulLimits(ctx.code, da, db), wrong = dp.mul(10), who = N();
  out.d = { q: `${who} says ${ds(da)} × ${db} = ${ds(wrong)}. Is that right? Fix it.`, a: `No: ${ds(dp)}`, note: `estimate ${Math.round(da.num())} × ${db} = ${Math.round(da.num()) * db}`,
    chk: { t: "fix", expr: `${ds(da)} × ${db}`, claim: ds(wrong) },
    html: k => cellbox(k, `${who} says <b>${ds(da)} × ${db} = ${ds(wrong)}</b>. Use an estimate. Is ${who} right?`, "",
      `<div class="row">${words(k, ["Yes", "No"], 1)}<span>Correct product:</span>${blank(k, D(ds(dp)), "s")}</div>`, `Estimate: ${Math.round(da.num())} × ${db} = ${Math.round(da.num()) * db}`) };
  // e: money, 3-digit by 1-digit
  const price = dd(rnd(ctx, 105, 899), 2), qty = rnd(ctx, 3, 9), cost = mulLimits(ctx.code, price, qty);
  need(price.mul(100).n % 10 !== 0, "price ends in a nonzero digit");
  out.e = { q: `One notebook costs ${money(price)}. How much do ${qty} notebooks cost?`, a: money(cost), note: `${dsP(price, 2)} × ${qty} = ${dsP(cost, 2)}`, chk: { t: "calc", expr: `${ds(price)} × ${qty}` },
    html: k => cellbox(k, `One notebook costs ${money(price)}. <b>How much do ${qty} notebooks cost?</b>`, "", `<div class="row"><span>Answer:</span>${blank(k, money(cost), "s")}</div>`, `${dsP(price, 2)} × ${qty} = ${dsP(cost, 2)}`) };
  // f: which product is greater? (a factor less than 1 makes it smaller)
  const fb = rdec(ctx, 2, 1), fa = dd(rnd(ctx, 2, 9), 1), fp1 = mulLimits(ctx.code, fa, fb);
  out.f = { q: `Without multiplying: is ${ds(fa)} × ${ds(fb)} more or less than ${ds(fb)}?`, a: "less", note: `${ds(fa)} is less than 1; the product is ${ds(fp1)}`, chk: { t: "cmp1", expr: `${ds(fa)} × ${ds(fb)}`, than: ds(fb) },
    html: k => cellbox(k, `Do not multiply. Is <b>${ds(fa)} × ${ds(fb)}</b> more or less than <b>${ds(fb)}</b>? Circle.`, "", `<div class="row">${words(k, ["more", "less"], 1)}</div>`, `${ds(fa)} is less than 1, so the product is less.`) };
  // g: two-digit by two-digit with an estimate
  const ga = rdec(ctx, 2, 1), gb = rdec(ctx, 2, 1), gp = mulLimits(ctx.code, ga, gb), ge = Math.round(ga.num()) * Math.round(gb.num());
  out.g = { q: `Estimate, then multiply: ${ds(ga)} × ${ds(gb)}`, a: ds(gp), note: `estimate ${Math.round(ga.num())} × ${Math.round(gb.num())} = ${ge}`, chk: { t: "calc", expr: `${ds(ga)} × ${ds(gb)}` },
    html: k => cellbox(k, `Estimate first. Then multiply.`, "", `<div class="row">${D(ds(ga))}${op("×")}${D(ds(gb))}</div><div class="row"><span class="small">Estimate:</span>${blank(k, String(ge), "s")}<span class="small">Product:</span>${blank(k, D(ds(gp)), "s")}</div>`, "") };
  // h: metric length
  const len = rdec(ctx, 2, 2, true), cnt = rnd(ctx, 3, 9), tot = mulLimits(ctx.code, len, cnt);
  out.h = { q: `A ribbon piece is ${ds(len)} meter long. How long are ${cnt} pieces?`, a: `${ds(tot)} meters`, note: `${ds(len)} × ${cnt} = ${ds(tot)}`, chk: { t: "calc", expr: `${ds(len)} × ${cnt}` },
    html: k => cellbox(k, `A piece of ribbon is ${ds(len)} meter long. <b>How long are ${cnt} pieces?</b>`, "", `<div class="row"><span>Answer:</span>${blank(k, ds(tot), "s")}<span>meters</span></div>`, `${ds(len)} × ${cnt} = ${ds(tot)}`) };
  return out;
}
function buildCE3b(ctx) {
  const t = "Multiply Decimals";
  const L1 = ce3b_L1(ctx); recC(ctx, 1, L1.A.concat(L1.B));
  const s1 = sheet(ctx, 1, t, "Models and one-digit factors", "Multiply. Count the decimal places in the factors. The product has the same number of decimal places.",
    k => part("Part A", "", "Use the grid. The squares shaded in both directions are the product.") + g2(L1.A.map((it, i) => it.html(k, i + 1)), "0.3in") +
         part("Part B", "margin-top:8pt", "Multiply. Line up the digits on the right.") + gcols(4, L1.B.map((it, i) => it.html(k, i + 3)), "0.2in"),
    [`<span class="nw">${D("2.3")} ${op("×")} 4</span><span class="small">23 × 4 = 92. One decimal place in 2.3, so one in the product:</span><span class="nw"><b>${D("9.2")}</b></span>`, "2.3 × 4: 23 × 4 = 92; one decimal place, so 9.2"]);
  const L2 = ce3b_L2(ctx); recC(ctx, 2, L2);
  const s2 = sheet(ctx, 2, t, "Three-digit and two-digit factors", "Estimate first. Then multiply. Use your estimate to check where the decimal point goes.",
    k => gcols(3, L2.map((it, i) => it.html(k, i + 1)), "0.3in"),
    [`<span class="nw">${D("3.28")} ${op("×")} 7</span><span class="small">Estimate: 3 × 7 = 21.</span><span class="small">328 × 7 = 2,296. Two decimal places:</span><span class="nw"><b>${D("22.96")}</b></span>`, "3.28 × 7: estimate 3 × 7 = 21; 328 × 7 = 2,296; two decimal places: 22.96"]);
  const L3 = ce3b_L3(ctx); recL(ctx, 3, L3, "abcdefgh");
  const s3 = sheet(ctx, 3, t, "Place the decimal point", "Read each box. Multiply. Check with an estimate.",
    k => cells([..."abcdefgh"].map(l => [l, L3[l].html(k)]), ["minmax(0,1.15fr)", "minmax(0,1fr)", "minmax(0,1fr)", "minmax(0,0.9fr)"]),
    [`<span class="nw">${D("0.4")} ${op("×")} ${D("0.6")} ${EQ} <b>${D("0.24")}</b></span><span class="small">4 × 6 = 24. One place + one place = two places.</span>`, "0.4 × 0.6 = 0.24: 4 × 6 = 24, two decimal places"], "padding-bottom:0.2in");
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "5.CE.3.b", strand: "CE", title: "Multiply Decimals", levels: ["Models and one-digit factors", "Three-digit and two-digit factors", "Place the decimal point"], build: buildCE3b });

// ================================================================ 5.CE.3.c  divide decimals
/** Pick a ÷ b = q with b a one-digit whole number; f(q, a, b) filters. q has `qp` decimal places. */
function divPickW(ctx, qp, qlo, qhi, f = () => true) {
  for (let k = 0; k < 800; k++) {
    const b = rnd(ctx, 2, 9), qn = rnd(ctx, Math.ceil(qlo * 10 ** qp), Math.floor(qhi * 10 ** qp)), q = dd(qn, qp);
    if (dplaces(q) !== qp) continue;
    const a = q.mul(b);
    if (!f(q, a, b)) continue;
    try { divLimits(ctx.code, a, b); } catch (e) { if (e instanceof CheckError) continue; throw e; }
    return [a, new Q(b), q];
  }
  need(false, "divPickW");
}
function divPickT(ctx, qp, qlo, qhi, f = () => true) {
  for (let k = 0; k < 800; k++) {
    const b = dd(rnd(ctx, 2, 9), 1), qn = rnd(ctx, Math.ceil(qlo * 10 ** qp), Math.floor(qhi * 10 ** qp)), q = dd(qn, qp);
    if (dplaces(q) !== qp) continue;
    const a = q.mul(b); if (dplaces(a) < 1) continue;
    if (!f(q, a, b)) continue;
    try { divLimits(ctx.code, a, b); } catch (e) { if (e instanceof CheckError) continue; throw e; }
    return [a, b, q];
  }
  need(false, "divPickT");
}
function divItem(ctx, a, b, work = "1.1in") {
  const q = divLimits(ctx.code, a, b), z = annexed(a, b);
  const note = z ? `annex one zero: ${dsP(a, dplaces(a) + 1)} ÷ ${ds(b)}` : (q.lt(1) ? "the quotient starts with 0." : "");
  // the key writes an annexed zero in red inside the dividend, so no extra note is printed
  return { q: `${ds(a)} ÷ ${ds(b)} =`, a: ds(q), note, chk: { t: "calc", expr: `${ds(a)} ÷ ${ds(b)}` }, html: (key, qn) => ldiv(key, qn, a, b, work) };
}
/** Place value: 2.4 ÷ 4 -> 24 tenths ÷ 4 = 6 tenths = 0.6 */
function pvDivItem(ctx, a, b) {
  const q = divLimits(ctx.code, a, b), p = dplaces(a), u = UNIT[10 ** p], A = Q.from(a).mul(10 ** p).n, Qn = Q.from(q).mul(10 ** p).n;
  need(Number.isInteger(Qn), "place-value division stays in the same unit");
  return { q: `${ds(a)} ÷ ${ds(b)} = (${A} ${u} ÷ ${ds(b)})`, a: ds(q), note: `${A} ${u} ÷ ${ds(b)} = ${Qn} ${u}`, chk: { t: "calc", expr: `${ds(a)} ÷ ${ds(b)}` },
    html: (key, qn) => `<div class="er"><div class="row">${qs(qn)}${D(ds(a))}${op("÷")}${ds(b)}<span class="abt">→</span><span>${A} ${u} ÷ ${ds(b)}</span>${EQ}${nbox(key, String(Qn), "0.55in")}<span>${u}</span>${EQ}${blank(key, D(ds(q)), "s")}</div></div>` };
}
function ce3c_L1(ctx) {
  const same = (q, a) => dplaces(a) === dplaces(q);
  const A = [divPickW(ctx, 1, 0.2, 0.9, same), divPickW(ctx, 1, 0.2, 0.9, same), divPickW(ctx, 2, 0.02, 0.09, same)].map(([a, b]) => pvDivItem(ctx, a, b));
  const noZero = (q, a) => dplaces(a) === dplaces(q) && q.gt(1);
  const B = [divPickW(ctx, 1, 1.1, 9.9, noZero), divPickW(ctx, 1, 1.1, 9.9, noZero), divPickW(ctx, 2, 1.01, 3.99, noZero), divPickW(ctx, 2, 1.01, 3.99, noZero)].map(([a, b]) => divItem(ctx, a, b, "1.1in"));
  return { A, B };
}
function ce3c_L2(ctx) {
  const lead = (q, a) => q.lt(1) && dplaces(a) === dplaces(q), ann = (q, a) => dplaces(q) === dplaces(a) + 1 && dplaces(a) >= 1;
  const picks = [divPickW(ctx, 1, 0.2, 0.9, lead), divPickW(ctx, 2, 0.11, 0.99, lead), divPickW(ctx, 2, 0.15, 0.95, ann), divPickW(ctx, 2, 1.05, 4.95, ann),
                 divPickW(ctx, 2, 1.01, 3.09, (q, a) => Math.floor(q.mul(10).num()) % 10 === 0 && dplaces(a) === 2), divPickW(ctx, 3, 1.001, 2.999, (q, a) => dplaces(a) === 3)];
  return picks.map(([a, b]) => divItem(ctx, a, b, "1.35in"));
}
/** Divide by tenths: move the decimal point one place in both numbers. */
function tenthsItem(ctx, a, b) {
  const q = divLimits(ctx.code, a, b), A = Q.from(a).mul(10), B = Q.from(b).mul(10);
  return { q: `${ds(a)} ÷ ${ds(b)} =`, a: ds(q), note: `${ds(A)} ÷ ${ds(B)} = ${ds(q)}`, chk: { t: "calc", expr: `${ds(a)} ÷ ${ds(b)}` },
    html: k => cellbox(k, `Move the decimal point one place to the right in both numbers. Then divide.`, "",
      `<div class="row">${D(ds(a))}${op("÷")}${D(ds(b))}</div><div class="row">${nbox(k, ds(A), "0.7in")}${op("÷")}${nbox(k, ds(B), "0.5in")}${EQ}${nbox(k, ds(q), "0.7in")}</div>`, "") };
}
function ce3c_L3(ctx) {
  const out = {}, N = namer(ctx);
  out.a = tenthsItem(ctx, ...divPickT(ctx, 0, 2, 9).slice(0, 2));
  out.b = tenthsItem(ctx, ...divPickT(ctx, 0, 11, 30, (q, a) => dplaces(a) === 1).slice(0, 2));
  out.c = tenthsItem(ctx, ...divPickT(ctx, 1, 1.1, 9.9, (q, a) => dplaces(a) === 2).slice(0, 2));
  // d: more or less than the dividend?
  const [da, db] = divPickT(ctx, 0, 3, 40, (q, a) => dplaces(a) === 1);
  out.d = { q: `Without dividing: is ${ds(da)} ÷ ${ds(db)} more or less than ${ds(da)}?`, a: "more", note: `${ds(db)} is less than 1; the quotient is ${ds(Q.from(da).div(db))}`, chk: { t: "cmp1", expr: `${ds(da)} ÷ ${ds(db)}`, than: ds(da) },
    html: k => cellbox(k, `Do not divide. Is <b>${ds(da)} ÷ ${ds(db)}</b> more or less than <b>${ds(da)}</b>? Circle.`, "", `<div class="row">${words(k, ["more", "less"], 0)}</div>`, `Dividing by a number less than 1 gives more.`) };
  // e: share money equally
  const [ea, eb, eq_] = divPickW(ctx, 2, 1.05, 9.95, (q, a) => dplaces(a) === 2 && Q.from(q).mul(100).n % 5 === 0);
  out.e = { q: `${eb} friends share a ${money(ea)} bill equally. How much does each friend pay?`, a: money(eq_), note: `${dsP(ea, 2)} ÷ ${eb} = ${dsP(eq_, 2)}`, chk: { t: "calc", expr: `${ds(ea)} ÷ ${eb}` },
    html: k => cellbox(k, `${eb} friends share a ${money(ea)} bill equally. <b>How much does each friend pay?</b>`, "", `<div class="row"><span>Answer:</span>${blank(k, money(eq_), "s")}</div>`, `${dsP(ea, 2)} ÷ ${eb} = ${dsP(eq_, 2)}`) };
  // f: how many glasses?
  const [fa, fb, fq] = divPickT(ctx, 0, 3, 9, (q, a) => dplaces(a) === 1 && Q.from(a).lt(10));
  out.f = { q: `A jug holds ${ds(fa)} liters. Each glass holds ${ds(fb)} liter. How many glasses can be filled?`, a: `${ds(fq)} glasses`, note: `${ds(fa)} ÷ ${ds(fb)} = ${ds(fq)}`, chk: { t: "calc", expr: `${ds(fa)} ÷ ${ds(fb)}` },
    html: k => cellbox(k, `A jug holds ${ds(fa)} liters of water. Each glass holds ${ds(fb)} liter. <b>How many glasses can be filled?</b>`, "", `<div class="row"><span>Answer:</span>${blank(k, ds(fq), "s")}<span>glasses</span></div>`, `${ds(fa)} ÷ ${ds(fb)} = ${ds(Q.from(fa).mul(10))} ÷ ${ds(Q.from(fb).mul(10))} = ${ds(fq)}`) };
  // g: annex one zero
  const [ga, gb] = divPickW(ctx, 2, 1.05, 4.95, (q, a) => dplaces(q) === dplaces(a) + 1 && dplaces(a) === 1);
  out.g = { ...divItem(ctx, ga, gb, "0.55in"), html: k => cellbox(k, `Divide. Write a zero at the end of the dividend if you need one.`, "", ldiv(k, "", ga, gb, "0.4in").replace('<span class="qn">)</span>', ""), "") };
  // h: find the error (moved the point the wrong way)
  const [ha, hb, hq] = divPickT(ctx, 0, 3, 9, (q, a) => dplaces(a) === 1), who = N(), wrong = Q.from(hq).div(10);
  out.h = { q: `${who} says ${ds(ha)} ÷ ${ds(hb)} = ${ds(wrong)}. Is that right? Fix it.`, a: `No: ${ds(hq)}`, note: `${ds(Q.from(ha).mul(10))} ÷ ${ds(Q.from(hb).mul(10))} = ${ds(hq)}`, chk: { t: "fix", expr: `${ds(ha)} ÷ ${ds(hb)}`, claim: ds(wrong) },
    html: k => cellbox(k, `${who} says <b>${ds(ha)} ÷ ${ds(hb)} = ${ds(wrong)}</b>. Is ${who} right?`, "", `<div class="row">${words(k, ["Yes", "No"], 1)}<span>Correct quotient:</span>${blank(k, D(ds(hq)), "s")}</div>`, `${ds(Q.from(ha).mul(10))} ÷ ${ds(Q.from(hb).mul(10))} = ${ds(hq)}`) };
  return out;
}
function buildCE3c(ctx) {
  const t = "Divide Decimals";
  const L1 = ce3c_L1(ctx); recC(ctx, 1, L1.A.concat(L1.B));
  const s1 = sheet(ctx, 1, t, "Divide by a one-digit number", "Divide. Put the decimal point in the quotient right above the decimal point in the dividend.",
    k => part("Part A", "", "Think in tenths or hundredths.") + L1.A.map((it, i) => it.html(k, i + 1)).join("") +
         part("Part B", "margin-top:8pt", "Divide. Line up the decimal points.") + g2(L1.B.map((it, i) => it.html(k, i + 4)), "0.3in"),
    [`<span class="nw">${D("2.4")} ${op("÷")} 4</span><span class="abt">→</span><span>24 tenths ÷ 4 = 6 tenths</span>${EQ}<b>${D("0.6")}</b>`, "2.4 ÷ 4: 24 tenths ÷ 4 = 6 tenths = 0.6"]);
  const L2 = ce3c_L2(ctx); recC(ctx, 2, L2);
  const s2 = sheet(ctx, 2, t, "Zeros in the quotient", "Divide. Write 0 in the quotient when the divisor does not fit. Add one zero to the end of the dividend if you need it.",
    k => gcols(3, L2.map((it, i) => it.html(k, i + 1)), "0.25in"),
    [`<span class="nw">${D("3.4")} ${op("÷")} 4</span><span class="small">4 does not fit into 3, so write 0. Then add a zero: 3.40.</span><span class="nw">${D("3.40")} ${op("÷")} 4 ${EQ} <b>${D("0.85")}</b></span>`, "3.4 ÷ 4: write 0 first, add a zero (3.40): 0.85"]);
  const L3 = ce3c_L3(ctx); recL(ctx, 3, L3, "abcdefgh");
  const s3 = sheet(ctx, 3, t, "Divide by tenths", "Read each box. Divide. Check that your answer makes sense.",
    k => cells([..."abcdefgh"].map(l => [l, L3[l].html(k)]), ["minmax(0,1fr)", "minmax(0,1fr)", "minmax(0,1fr)", "minmax(0,1.1fr)"]),
    [`<span class="nw">${D("2.4")} ${op("÷")} ${D("0.6")}</span><span class="abt">→</span><span class="nw">24 ${op("÷")} 6 ${EQ} <b>4</b></span><span class="small">Move the point one place in both numbers.</span>`, "2.4 ÷ 0.6 → 24 ÷ 6 = 4"], "padding-bottom:0.2in");
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "5.CE.3.c", strand: "CE", title: "Divide Decimals", levels: ["Divide by a one-digit number", "Zeros in the quotient", "Divide by tenths"], build: buildCE3c });

// ================================================================ 5.CE.3.a  estimate with decimals
const rWhole = v => new Q(Math.floor(Q.from(v).num() + 0.5));
const rTenth = v => new Q(Math.floor(Q.from(v).mul(10).num() + 0.5), 10);
const rHund = v => new Q(Math.floor(Q.from(v).mul(100).num() + 0.5), 100);
const RULE = { whole: rWhole, tenth: rTenth, hundredth: rHund };
/** A decimal with p places between lo and hi that does not round on a tie and does not land on a whole. */
function edec(ctx, p, lo, hi, rule = "whole") {
  for (let k = 0; k < 400; k++) {
    const v = dd(rnd(ctx, Math.ceil(lo * 10 ** p), Math.floor(hi * 10 ** p)), p);
    if (dplaces(v) !== p) continue;
    const f = Q.from(v).mul(rule === "whole" ? 1 : rule === "tenth" ? 10 : 100); const fr2 = f.sub(f.floor());
    if (fr2.eq(new Q(1, 2)) || fr2.eq(0)) continue;
    if (RULE[rule](v).eq(0)) continue;
    return v;
  }
  need(false, "edec");
}
function dEst(ctx, a, o, b, ra, rb) {
  const A = RULE[ra] ? RULE[ra](a) : Q.from(a), B = RULE[rb] ? RULE[rb](b) : Q.from(b);
  const e = o === "+" ? A.add(B) : o === "−" ? A.sub(B) : o === "×" ? A.mul(B) : A.div(B);
  need(e.gt(0), "estimate is positive");
  return { A, B, e, chk: { t: "est", expr: `${ds(a)} ${o} ${ds(b)}`, use: `${ds(A)} ${o} ${ds(B)}`, round: [ra, rb] } };
}
/** A rounded number written to the place it was rounded to: 4.97 to the nearest tenth is 5.0, not 5. */
const rpad = (v, rule) => (rule === "tenth" ? dsP(v, 1) : rule === "hundredth" ? dsP(v, 2) : ds(v));
function dEstRow(ctx, a, o, b, ra, rb) {
  const E = dEst(ctx, a, o, b, ra, rb), pe = ra === rb ? ra : "whole", fA = rpad(E.A, ra), fB = rpad(E.B, rb), fE = rpad(E.e, pe);
  return { q: `Estimate ${ds(a)} ${o} ${ds(b)} (round to the nearest ${ra === rb ? ra : `${ra} and ${rb}`})`, a: fE, note: `${fA} ${o} ${fB} = ${fE}`, chk: E.chk,
    html: (key, qn) => `<div class="er erc"><div class="row">${qs(qn)}<span class="nw">${D(ds(a))} ${op(o)} ${D(ds(b))}</span><span class="abt">is about</span>${boxRow(key, [fA, rb === "same" ? { t: ds(b) } : fB, fE], [o, "="], "0.75in")}</div></div>` };
}
/** Compatible numbers for a decimal divided by a whole number: change the dividend to the nearest whole-number multiple of the divisor. */
function dCompat(ctx, b, lo, hi) {
  for (let k = 0; k < 400; k++) {
    const p = rnd(ctx, 1, 2), a = dd(rnd(ctx, Math.ceil(lo * 10 ** p), Math.floor(hi * 10 ** p)), p); if (dplaces(a) !== p) continue;
    const m = Math.floor(Q.from(a).num() / b + 0.5) * b, dist = Math.abs(Q.from(a).num() - m);
    if (m === 0 || dist >= b / 2 - 0.01 || dist < 0.05) continue;
    return { a, A: new Q(m), q: new Q(m / b) };
  }
  need(false, "dCompat");
}
function dCompatRow(ctx, b) {
  const c = dCompat(ctx, b, 2 * b, 9 * b);
  return { q: `Estimate ${ds(c.a)} ÷ ${b} with compatible numbers`, a: ds(c.q), note: `${ds(c.A)} ÷ ${b} = ${ds(c.q)}`, chk: { t: "est", expr: `${ds(c.a)} ÷ ${b}`, use: `${ds(c.A)} ÷ ${b}`, round: ["cwhole", "same"] },
    html: (key, qn) => `<div class="er erc"><div class="row">${qs(qn)}<span class="nw">${D(ds(c.a))} ${op("÷")} ${b}</span><span class="abt">is about</span>${boxRow(key, [ds(c.A), { t: b }, ds(c.q)], ["÷", "="], "0.75in")}</div></div>`, c };
}
const DWP_ADD = [
  { id: "bk", s: (n, x, y) => `A book costs ${x}. A pen costs ${y}.`, ask: () => "About how much do they cost together?", m: true },
  { id: "lun", s: (n, x, y) => `${n[0]} spends ${x} on lunch and ${y} on a snack.`, ask: n => `About how much does ${n[0]} spend in all?`, m: true },
  { id: "run", s: (n, x, y) => `${n[0]} ran ${x} kilometers on Monday and ${y} kilometers on Tuesday.`, ask: () => "About how many kilometers is that in all?", unit: "kilometers" },
];
const DWP_SUB = [
  { id: "chg", s: (n, x, y) => `${n[0]} has ${x}. ${n[0]} buys a toy for ${y}.`, ask: n => `About how much money does ${n[0]} have left?`, m: true },
  { id: "jmp", s: (n, x, y) => `${n[0]} jumped ${x} meters. ${n[1]} jumped ${y} meters.`, ask: n => `About how much farther did ${n[0]} jump?`, unit: "meters" },
];
function dEstWP(ctx, names, t, a, o, b, ra, rb, line) {
  const E = dEst(ctx, a, o, b, ra, rb), fx_ = v => (t.m ? money(v) : ds(v)), story = t.s(names, fx_(a), fx_(b)), ask = t.ask(names);
  const shown = v => (t.m ? `$${ds(v)}` : ds(v));
  return { q: `${story} ${ask}`, a: `about ${t.m ? "$" + ds(E.e) : ds(E.e) + " " + t.unit}`, note: `${ds(E.A)} ${o} ${ds(E.B)} = ${ds(E.e)}`, chk: E.chk,
    html: key => wpBody(key, { text: `${story} <b>${ask}</b>`, unit: t.m ? "" : t.unit, ans: shown(E.e), work: false,
      extra: `<div class="row"><span class="small">${line}:</span>${boxRow(key, [shown(E.A), shown(E.B), shown(E.e)], [o, "="], "0.8in")}</div>` }).replace('<span>Answer:</span>', '<span>Answer: about</span>') };
}
function ce3a_L1(ctx) {
  const A = [["+"], ["+"], ["−"]].map(([o]) => { for (let k = 0; k < 200; k++) { const a = edec(ctx, 1, 2, 19), b = edec(ctx, 1, 1, 9); if (o === "−" && !rWhole(a).gt(rWhole(b))) continue; return dEstRow(ctx, a, o, b, "whole", "whole"); } });
  const B = [["+"], ["−"]].map(([o]) => { for (let k = 0; k < 200; k++) { const a = edec(ctx, 2, 2, 9, "tenth"), b = edec(ctx, 2, 1, 5, "tenth"); if (o === "−" && !rTenth(a).gt(rTenth(b))) continue; return dEstRow(ctx, a, o, b, "tenth", "tenth"); } });
  const N = namer(ctx);
  const C = [dEstWP(ctx, [N(), N()], ctx.rng.pick(DWP_ADD.filter(t => t.m)), edec(ctx, 2, 2, 9), "+", edec(ctx, 2, 1, 5), "whole", "whole", "Round to the nearest dollar"),
             (() => { for (let k = 0; k < 200; k++) { const a = edec(ctx, 2, 10, 20), b = edec(ctx, 2, 2, 9); if (rWhole(a).gt(rWhole(b))) return dEstWP(ctx, [N(), N()], DWP_SUB[0], a, "−", b, "whole", "whole", "Round to the nearest dollar"); } })()];
  return { A, B, C };
}
function ce3a_L2(ctx) {
  const A = [[edec(ctx, 1, 1.1, 9.4), rnd(ctx, 3, 9)], [edec(ctx, 1, 1.1, 9.4), edec(ctx, 1, 1.6, 9.4)], [edec(ctx, 2, 1.1, 9.4), rnd(ctx, 3, 9)]].map(([a, b]) => dEstRow(ctx, a, "×", b, "whole", typeof b === "number" ? "same" : "whole"));
  const B = [dCompatRow(ctx, rnd(ctx, 3, 9)), dCompatRow(ctx, rnd(ctx, 3, 9))];
  const N = namer(ctx);
  const gp = edec(ctx, 2, 1.1, 4.4), gq = rnd(ctx, 3, 6), G = dEst(ctx, gp, "×", gq, "whole", "same");
  const pr = { q: `Grapes cost ${money(gp)} a pound. About how much do ${gq} pounds cost?`, a: `about $${ds(G.e)}`, note: `${ds(G.A)} × ${gq} = ${ds(G.e)}`, chk: G.chk,
    html: key => wpBody(key, { text: `Grapes cost ${money(gp)} a pound. <b>About how much do ${gq} pounds cost?</b>`, ans: `$${ds(G.e)}`, work: false,
      extra: `<div class="row"><span class="small">Round to the nearest dollar:</span>${boxRow(key, [`$${ds(G.A)}`, { t: gq }, `$${ds(G.e)}`], ["×", "="], "0.8in")}</div>` }).replace('<span>Answer:</span>', '<span>Answer: about</span>') };
  const sb = rnd(ctx, 3, 6), sc = dCompat(ctx, sb, 3 * sb, 9 * sb), who = N();
  const sh = { q: `${sb} friends share ${money(sc.a)} equally. About how much does each friend get?`, a: `about $${ds(sc.q)}`, note: `${ds(sc.A)} ÷ ${sb} = ${ds(sc.q)}`, chk: { t: "est", expr: `${ds(sc.a)} ÷ ${sb}`, use: `${ds(sc.A)} ÷ ${sb}`, round: ["cwhole", "same"] },
    html: key => wpBody(key, { text: `${sb} friends share ${money(sc.a)} equally. <b>About how much does each friend get?</b>`, ans: `$${ds(sc.q)}`, work: false,
      extra: `<div class="row"><span class="small">Use compatible numbers:</span>${boxRow(key, [`$${ds(sc.A)}`, { t: sb }, `$${ds(sc.q)}`], ["÷", "="], "0.8in")}</div>` }).replace('<span>Answer:</span>', '<span>Answer: about</span>') };
  return { A, B, C: [pr, sh] };
}
function ce3a_L3(ctx) {
  const out = {}, N = namer(ctx);
  // a: place the decimal point with an estimate
  const pa = edec(ctx, 1, 2.1, 9.4), pb = edec(ctx, 1, 1.1, 5.4), pp = mulLimits(ctx.code, pa, pb), digits = String(pp.mul(100).n);
  out.a = { q: `${ds(pa)} × ${ds(pb)}: the digits are ${digits}. Use an estimate to place the decimal point.`, a: ds(pp), note: `estimate ${ds(rWhole(pa))} × ${ds(rWhole(pb))} = ${ds(rWhole(pa).mul(rWhole(pb)))}`, chk: { t: "place", expr: `${ds(pa)} × ${ds(pb)}`, digits },
    html: k => cellbox(k, `The digits of <b>${ds(pa)} × ${ds(pb)}</b> are <b>${digits}</b>. Estimate. Then place the decimal point.`, "",
      `<div class="row"><span class="small">Estimate:</span>${blank(k, ds(rWhole(pa).mul(rWhole(pb))), "s")}<span class="small">Product:</span>${blank(k, D(ds(pp)), "s")}</div>`, "") };
  // b: is it reasonable?
  const ra = edec(ctx, 1, 2.1, 6.4), rb = edec(ctx, 1, 2.1, 6.4), rp = ra.mul(rb), claim = rp.mul(10), who = N(), RE = dEst(ctx, ra, "×", rb, "whole", "whole");
  out.b = { q: `${who} says ${ds(ra)} × ${ds(rb)} = ${ds(claim)}. Estimate to check. Is it reasonable?`, a: "No", note: `${ds(RE.A)} × ${ds(RE.B)} = ${ds(RE.e)}`,
    chk: { t: "reason", expr: `${ds(ra)} × ${ds(rb)}`, claim: ds(claim), use: `${ds(RE.A)} × ${ds(RE.B)}`, round: ["whole", "whole"] },
    html: k => cellbox(k, `${who} says <b>${ds(ra)} × ${ds(rb)} = ${ds(claim)}</b>. Estimate to check. Is it reasonable?`, "",
      `<div class="row">${boxRow(k, [ds(RE.A), ds(RE.B), ds(RE.e)], ["×", "="], "0.55in")}<span style="width:6pt"></span>${words(k, ["Yes", "No"], 1)}</div>`, `${ds(claim)} is far from ${ds(RE.e)}.`) };
  // c: best estimate
  let ca, cb; for (let k = 0; k < 300; k++) { ca = edec(ctx, 2, 2.1, 7.4); cb = edec(ctx, 2, 1.1, 4.4); if (Math.abs(Q.from(ca).add(cb).sub(rWhole(ca).add(rWhole(cb))).num()) < 0.45) break; }
  const ce = rWhole(ca).add(rWhole(cb)), cch = [ce.sub(1), ce, ce.add(1)].map(ds);
  out.c = { q: `Circle the best estimate: ${ds(ca)} + ${ds(cb)} is about ${cch.join(" / ")}`, a: ds(ce), note: `${ds(rWhole(ca))} + ${ds(rWhole(cb))} = ${ds(ce)}`, chk: { t: "best", expr: `${ds(ca)} + ${ds(cb)}`, choices: cch.map(Number) },
    html: k => cellbox(k, `Circle the best estimate.`, "", `<div class="row"><span class="nw">${D(ds(ca))} ${op("+")} ${D(ds(cb))}</span><span class="abt">is about</span></div>${choices(k, cch, 1, "")}`, `${ds(rWhole(ca))} + ${ds(rWhole(cb))} = ${ds(ce)}`) };
  // d: nearest hundredth
  let da, db; for (let k = 0; k < 200; k++) { da = edec(ctx, 3, 3.1, 8.9, "hundredth"); db = edec(ctx, 3, 1.1, 2.9, "hundredth"); if (rHund(da).gt(rHund(db))) break; }
  const D_ = dEst(ctx, da, "−", db, "hundredth", "hundredth");
  const [hA, hB, hE] = [D_.A, D_.B, D_.e].map(v => rpad(v, "hundredth"));
  out.d = { q: `Round to the nearest hundredth, then subtract: ${ds(da)} − ${ds(db)}`, a: hE, note: `${hA} − ${hB} = ${hE}`, chk: D_.chk,
    html: k => cellbox(k, `Round each number to the nearest <b>hundredth</b>. Then subtract.`, "", `<div class="row"><span class="nw">${D(ds(da))} ${op("−")} ${D(ds(db))}</span></div><div class="row">${boxRow(k, [hA, hB, hE], ["−", "="], "0.7in")}</div>`, "") };
  // e: quotient story with compatible numbers
  const eb = rnd(ctx, 3, 8), ec = dCompat(ctx, eb, 3 * eb, 9 * eb);
  out.e = { q: `A ${ds(ec.a)}-meter rope is cut into ${eb} equal pieces. About how long is each piece?`, a: `about ${ds(ec.q)} meters`, note: `${ds(ec.A)} ÷ ${eb} = ${ds(ec.q)}`, chk: { t: "est", expr: `${ds(ec.a)} ÷ ${eb}`, use: `${ds(ec.A)} ÷ ${eb}`, round: ["cwhole", "same"] },
    html: k => cellbox(k, `A rope ${ds(ec.a)} meters long is cut into ${eb} equal pieces. <b>About how long is each piece?</b>`, "", `<div class="row">${boxRow(k, [ds(ec.A), { t: eb }, ds(ec.q)], ["÷", "="], "0.6in")}<span>meters</span></div>`, "") };
  // f: more or less than the estimate
  let fa, fb, dir; for (let k = 0; k < 300; k++) { fa = edec(ctx, 1, 2.1, 8.9); fb = edec(ctx, 1, 1.1, 8.9); const up = x => rWhole(x).gt(x); if (up(fa) === up(fb)) { dir = up(fa) ? "less" : "more"; break; } }
  const F = dEst(ctx, fa, "+", fb, "whole", "whole");
  out.f = { q: `Estimate ${ds(fa)} + ${ds(fb)} (nearest whole). Is the exact sum more or less than the estimate?`, a: dir, note: `${ds(F.A)} + ${ds(F.B)} = ${ds(F.e)}; exact ${ds(Q.from(fa).add(fb))}`,
    chk: { t: "moreless", expr: `${ds(fa)} + ${ds(fb)}`, use: `${ds(F.A)} + ${ds(F.B)}`, round: ["whole", "whole"] },
    html: k => cellbox(k, `Round to whole numbers. Is the exact sum <b>more</b> or <b>less</b> than the estimate?`, "",
      `<div class="row"><span class="nw">${D(ds(fa))} ${op("+")} ${D(ds(fb))}</span></div><div class="row">${boxRow(k, [ds(F.A), ds(F.B), ds(F.e)], ["+", "="], "0.5in")}<span style="width:6pt"></span>${words(k, ["more", "less"], dir === "more" ? 0 : 1)}</div>`, "") };
  // g: best estimate for 0.49 × 8 (one factor near a half)
  const gx = ctx.rng.pick([0.48, 0.49, 0.51, 0.52, 0.47]), gn = ctx.rng.pick([4, 6, 8, 10, 12].filter(x => x <= 9 || x === 10)), gv = dd(Math.round(gx * 100), 2), gchoice = [gn / 20, gn / 2, gn * 5];
  out.g = { q: `Which is the best estimate for ${ds(gv)} × ${gn}? ${gchoice.join(" | ")}`, a: String(gn / 2), note: `${ds(gv)} is about one half; half of ${gn} is ${gn / 2}`, chk: { t: "best", expr: `${ds(gv)} × ${gn}`, choices: gchoice },
    html: k => cellbox(k, `${D(ds(gv))} is close to one half. Circle the best estimate for <b>${ds(gv)} × ${gn}</b>.`, "", choices(k, gchoice.map(x => ds(new Q(Math.round(x * 100), 100))), 1, ""), `Half of ${gn} is ${gn / 2}.`) };
  // h: two-step money estimate
  const hp = edec(ctx, 2, 2.1, 6.4), hq = rnd(ctx, 2, 4), hs = edec(ctx, 2, 1.1, 3.4), he = rWhole(hp).mul(hq).add(rWhole(hs));
  out.h = { q: `Markers cost ${money(hp)} a box. Glue costs ${money(hs)}. About how much do ${hq} boxes of markers and 1 glue cost?`, a: `about $${ds(he)}`, note: `${hq} × ${ds(rWhole(hp))} + ${ds(rWhole(hs))} = ${ds(he)}`,
    chk: { t: "est", expr: `${hq} × ${ds(hp)} + ${ds(hs)}`, use: `${hq} × ${ds(rWhole(hp))} + ${ds(rWhole(hs))}`, round: ["same", "whole", "whole"] },
    html: k => cellbox(k, `Markers cost ${money(hp)} a box. Glue costs ${money(hs)}. <b>About how much do ${hq} boxes of markers and 1 glue cost?</b>`, "", `<div class="row"><span>Answer: about</span>${blank(k, `$${ds(he)}`, "s")}</div>`, `${hq} × $${ds(rWhole(hp))} + $${ds(rWhole(hs))} = $${ds(he)}`) };
  return out;
}
function buildCE3a(ctx) {
  const t = "Estimate with Decimals";
  const L1 = ce3a_L1(ctx); recC(ctx, 1, L1.A.concat(L1.B, L1.C));
  const s1 = sheet(ctx, 1, t, "Round, then add or subtract", "Round each decimal. Then add or subtract the rounded numbers.",
    k => part("Part A", "", "Round to the nearest whole number.") + L1.A.map((it, i) => it.html(k, i + 1)).join("") +
         part("Part B", "margin-top:6pt", "Round to the nearest tenth.") + L1.B.map((it, i) => it.html(k, i + 4)).join("") +
         part("Part C", "margin-top:6pt", "Money. Round to the nearest dollar.") + wpCells(numbered(L1.C.map(it => it.html(k)), 6), ["minmax(0,1fr)", "minmax(0,1fr)"], 1),
    [exParts([["Whole", `${D("4.7")} ${op("+")} ${D("2.3")} is about 5 + 2 = <b>7</b>`], ["Tenth", `${D("3.47")} ${op("+")} ${D("2.82")} is about 3.5 + 2.8 = <b>6.3</b>`]]), "Whole: 4.7 + 2.3 is about 5 + 2 = 7. Tenth: 3.47 + 2.82 is about 3.5 + 2.8 = 6.3"], PB);
  const L2 = ce3a_L2(ctx); recC(ctx, 2, L2.A.concat(L2.B, L2.C));
  const s2 = sheet(ctx, 2, t, "Estimate products and quotients", "Round or use compatible numbers. Then multiply or divide.",
    k => part("Part A", "", "Round each decimal to the nearest whole number. Then multiply.") + L2.A.map((it, i) => it.html(k, i + 1)).join("") +
         part("Part B", "margin-top:6pt", "Use compatible numbers: change the decimal to a whole number that divides easily.") + L2.B.map((it, i) => it.html(k, i + 4)).join("") +
         part("Part C", "margin-top:6pt", "Word problems.") + wpCells(numbered(L2.C.map(it => it.html(k)), 6), ["minmax(0,1fr)", "minmax(0,1fr)"], 1),
    [exParts([["Round", `${D("1.8")} ${op("×")} 5 is about 2 × 5 = <b>10</b>`], ["Compatible", `${D("23.6")} ${op("÷")} 4 is about 24 ÷ 4 = <b>6</b>`]]), "Round: 1.8 × 5 is about 2 × 5 = 10. Compatible: 23.6 ÷ 4 is about 24 ÷ 4 = 6"], PB);
  const L3 = ce3a_L3(ctx); recL(ctx, 3, L3, "abcdefgh");
  const s3 = sheet(ctx, 3, t, "Check and choose", "Read each box. Estimate. Show the numbers you used.",
    k => cells([..."abcdefgh"].map(l => [l, L3[l].html(k)]), ["minmax(0,1fr)", "minmax(0,1fr)", "minmax(0,1fr)", "minmax(0,1fr)"]),
    [`<span class="nw">${D("2.5")} ${op("×")} ${D("3.8")}</span><span class="abt">is about</span><span class="nw">3 ${op("×")} 4 ${EQ} <b>12</b></span><span class="small">So 2.5 × 3.8 = 9.5 makes sense, and 95 does not.</span>`, "2.5 × 3.8 is about 3 × 4 = 12, so 9.5 makes sense and 95 does not"], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "5.CE.3.a", strand: "CE", title: "Estimate with Decimals", levels: ["Round, then add or subtract", "Estimate products and quotients", "Check and choose"], build: buildCE3a });

// ================================================================ 5.CE.3.d  word problems: add, subtract, multiply decimals
/** "1 liter", "0.8 liter", "2.5 liters" */
const uu = (v, w) => `${w}${Q.from(v).gt(1) ? "s" : ""}`;
// x and y ranges: [lo, hi, decimal places]; money templates use cents
const DW_ADD = [
  { id: "snd", m: true, x: [2, 9], y: [1, 3], s: (n, x, y) => `A sandwich costs ${x}. A drink costs ${y}.`, ask: () => "How much do they cost together?" },
  { id: "nb", m: true, x: [1, 6], y: [2, 9], s: (n, x, y) => `${n[0]} buys a notebook for ${x} and markers for ${y}.`, ask: n => `How much does ${n[0]} spend?` },
  { id: "run", unit: "kilometers", x: [1.1, 9.9, 1], y: [1.1, 9.9, 2], s: (n, x, y) => `${n[0]} ran ${x} kilometers on Monday and ${y} kilometers on Tuesday.`, ask: n => `How far did ${n[0]} run in all?` },
  { id: "pup", unit: "kilograms", x: [2.1, 9.9, 1], y: [0.15, 2.95, 2], s: (n, x, y, yv) => `A puppy weighed ${x} kilograms. It gained ${y} ${uu(yv, "kilogram")}.`, ask: () => "How much does the puppy weigh now?" },
  { id: "trk", unit: "kilometers", x: [10.1, 39.9, 1], y: [5.05, 19.95, 2], s: (n, x, y) => `A bike trail is ${x} kilometers long. A new part adds ${y} kilometers.`, ask: () => "How long is the trail now?" },
];
const DW_SUB = [
  { id: "chg", m: true, x: [10, 20], y: [3, 9], s: (n, x, y) => `${n[0]} has ${x}. ${n[0]} buys a game for ${y}.`, ask: n => `How much money does ${n[0]} have left?` },
  { id: "sale", m: true, x: [20, 45], y: [12, 19], s: (n, x, y) => `A jacket costs ${x}. On sale it costs ${y}.`, ask: () => "How much money is saved?" },
  { id: "btl", unit: "liters", x: [1.5, 3.9, 1], y: [0.25, 1.4, 2], s: (n, x, y, yv) => `A bottle holds ${x} liters of water. ${n[0]} pours out ${y} ${uu(yv, "liter")}.`, ask: () => "How much water is left in the bottle?" },
  { id: "jmp", unit: "meters", x: [2.5, 4.9, 2], y: [1.5, 2.4, 1], s: (n, x, y) => `${n[0]} jumped ${x} meters. ${n[1]} jumped ${y} meters.`, ask: n => `How much farther did ${n[0]} jump than ${n[1]}?` },
  { id: "rib", unit: "meters", x: [3.1, 9.9, 1], y: [0.15, 2.95, 2], s: (n, x, y, yv) => `${n[0]} has ${x} meters of ribbon. ${n[0]} uses ${y} ${uu(yv, "meter")} for a gift.`, ask: () => "How much ribbon is left?" },
];
// multiply: x = the decimal, k = the other factor
const DW_MUL = [
  { id: "pen", m: true, s: (n, x, k) => `One box of pens costs ${x}.`, ask: (n, x, k) => `How much do ${k} boxes cost?` },
  { id: "tix", m: true, s: (n, x, k) => `A bus ticket costs ${x}. ${n[0]} buys ${k} tickets.`, ask: () => "How much do the tickets cost?" },
  { id: "rib", unit: "meters", s: (n, x, k) => `Each piece of ribbon is ${x} meters long. ${n[0]} has ${k} pieces.`, ask: () => "How many meters of ribbon is that?" },
  { id: "cup", unit: "liters", s: (n, x, k) => `Each cup holds ${x} liter of juice.`, ask: (n, x, k) => `How many liters do ${k} cups hold?` },
  { id: "apl", m: true, s: (n, x, k) => `Apples cost ${x} for each kilogram. ${n[0]} buys ${k} kilograms.`, ask: () => "How much do the apples cost?", kdec: true },
  { id: "fab", m: true, s: (n, x, k) => `Cloth costs ${x} for each meter. ${n[0]} buys ${k} meters.`, ask: () => "How much does the cloth cost?", kdec: true },
];
const mtxt = (v, m) => (m ? money(v) : ds(v));
function dwp(ctx, names, t, x, o, y, eqLine = true) {
  const r = o === "+" ? Q.from(x).add(y) : o === "−" ? Q.from(x).sub(y) : mulLimits(ctx.code, x, y);
  need(r.gt(0), "positive answer"); if (t.m) need(dplaces(r) <= 2, "money stays in cents");
  const X = mtxt(x, t.m), Y = o === "×" ? ds(y) : mtxt(y, t.m), story = t.s(names, X, Y, y), ask = t.ask(names, X, Y);
  const R = t.m ? money(r) : ds(r), eq = `${t.m ? dsP(x, 2) : ds(x)} ${o} ${o === "×" ? ds(y) : t.m ? dsP(y, 2) : ds(y)} = ${t.m ? dsP(r, 2) : ds(r)}`;
  return { q: `${story} ${ask}`, a: `${R}${t.m ? "" : " " + t.unit}`, note: eq, chk: { t: "calc", expr: `${ds(x)} ${o} ${ds(y)}` },
    html: key => wpBody(key, { text: `${story} <b>${ask}</b>`, eqLine, eq, unit: t.m ? "" : t.unit, ans: R, steps: eqLine ? "" : eq }) };
}
function ce3d_L1(ctx) {
  const N = namer(ctx), ad = ctx.rng.shuffle(DW_ADD), sb = ctx.rng.shuffle(DW_SUB), items = [];
  const amt = (r, m) => (m ? dd(rnd(ctx, r[0] * 100, r[1] * 100), 2) : edec(ctx, r[2], r[0], r[1]));
  const one = (t, o) => { for (let k = 0; k < 200; k++) {
      const x = t.id === "chg" ? new Q(ctx.rng.pick([10, 20])) : amt(t.x, t.m), y = amt(t.y, t.m);
      if (o === "−" && !Q.from(x).gt(Q.from(y).add(new Q(1, 2)))) continue;
      if (t.m && Q.from(y).mul(100).n % 10 === 0 && Q.from(x).mul(100).n % 10 === 0) continue;
      return dwp(ctx, [N(), N()], t, x, o, y); } need(false, "ce3d_L1"); };
  [[ad[0], "+"], [sb[0], "−"], [ad[1], "+"], [sb[1], "−"], [ad[2], "+"], [sb[2], "−"]].forEach(([t, o]) => items.push(one(t, o)));
  return items;
}
function ce3d_L2(ctx) {
  const N = namer(ctx), items = [];
  const byId = id => DW_MUL.find(t => t.id === id);
  items.push(dwp(ctx, [N()], byId("rib"), rdec(ctx, 2, 1), "×", rnd(ctx, 3, 9)));
  items.push(dwp(ctx, [N()], byId(ctx.rng.pick(["pen", "tix"])), (() => { for (;;) { const v = dd(rnd(ctx, 105, 899), 2); if (v.mul(100).n % 10) return v; } })(), "×", rnd(ctx, 3, 9)));
  items.push(dwp(ctx, [N()], byId("cup"), dd(ctx.rng.pick([15, 25, 35, 45, 75]), 2), "×", rnd(ctx, 12, 24)));
  items.push(dwp(ctx, [N()], byId(items[1].q.includes("ticket") ? "pen" : "tix"), (() => { for (;;) { const v = rnd(ctx, 11, 95); if (v % 10) return dd(v, 2); } })(), "×", rnd(ctx, 4, 9)));
  items.push(dwp(ctx, [N()], byId("apl"), dd(rnd(ctx, 12, 49), 1), "×", dd(ctx.rng.pick([15, 25, 35]), 1)));
  items.push(dwp(ctx, [N()], byId("fab"), dd(rnd(ctx, 12, 95), 1), "×", dd(rnd(ctx, 12, 39), 1)));
  return items;
}
// two steps with decimals: {story, ask, unit|m, expr, steps}
const DW_TWO = [
  { id: "buy", gen(ctx, n) { const k = rnd(ctx, 2, 5), p = dd(rnd(ctx, 105, 495), 2), s = dd(rnd(ctx, 50, 299), 2);
      return { story: `${n[0]} buys ${k} notebooks for ${money(p)} each and a pen for ${money(s)}.`, ask: `How much does ${n[0]} spend in all?`, m: true, expr: `${k} × ${ds(p)} + ${ds(s)}`, steps: [[k, "×", p], ["#", "+", s]] }; } },
  { id: "chg", gen(ctx, n) { const k = rnd(ctx, 2, 3), p = dd(rnd(ctx, 250, 599), 2), pay = ctx.rng.pick([20, 20, 30]);
      return { story: `${n[0]} pays with ${money(new Q(pay))}. ${n[0]} buys ${k} shirts for ${money(p)} each.`, ask: "How much change should " + n[0] + " get?", m: true, expr: `${pay} − ${k} × ${ds(p)}`, steps: [[k, "×", p], [new Q(pay), "−", "#"]] }; } },
  { id: "run", gen(ctx, n) { const d = rdec(ctx, 2, 1), k = rnd(ctx, 3, 6), x = rdec(ctx, 2, 1);
      return { story: `${n[0]} runs ${ds(d)} kilometers each day for ${k} days. Then ${n[0]} runs ${ds(x)} kilometers on Saturday.`, ask: `How far does ${n[0]} run in all?`, unit: "kilometers", expr: `${ds(d)} × ${k} + ${ds(x)}`, steps: [[d, "×", k], ["#", "+", x]] }; } },
  { id: "jug", gen(ctx, n) { const tot = dd(rnd(ctx, 35, 60), 1), k = rnd(ctx, 3, 6), c = dd(ctx.rng.pick([25, 35, 45]), 2);
      return { story: `A jug has ${ds(tot)} liters of juice. ${n[0]} fills ${k} cups. Each cup holds ${ds(c)} liter.`, ask: "How much juice is left in the jug?", unit: "liters", expr: `${ds(tot)} − ${k} × ${ds(c)}`, steps: [[k, "×", c], [tot, "−", "#"]] }; } },
  { id: "brd", gen(ctx, n) { const a = rdec(ctx, 3, 2), b = rdec(ctx, 3, 2), c = dd(rnd(ctx, 2, 9), 1);
      return { story: `${n[0]} has two boards. One is ${ds(a)} meters long and the other is ${ds(b)} meters long. ${n[0]} cuts ${ds(c)} meter off the longer board.`, ask: "How many meters of board are left in all?", unit: "meters", expr: `${ds(a)} + ${ds(b)} − ${ds(c)}`, steps: [[a, "+", b], ["#", "−", c]] }; } },
  { id: "save", gen(ctx, n) { const w = dd(rnd(ctx, 150, 650), 2), k = rnd(ctx, 4, 8), g = dd(rnd(ctx, 100, 1200), 2);
      return { story: `${n[0]} saves ${money(w)} each week for ${k} weeks. Then ${n[0]} spends ${money(g)} on a book.`, ask: `How much money does ${n[0]} have left?`, m: true, expr: `${ds(w)} × ${k} − ${ds(g)}`, steps: [[w, "×", k], ["#", "−", g]] }; } },
];
function runDSteps(ctx, steps, m = false) {
  const res = [], lines = [];
  for (const [a, o, b] of steps) {
    const A = a === "#" ? res[res.length - 1] : Q.from(a), B = b === "#" ? res[res.length - 1] : Q.from(b);
    const C = o === "+" ? A.add(B) : o === "−" ? A.sub(B) : mulLimits(ctx.code, A, B);
    need(C.gt(0), "two-step answer stays positive"); res.push(C);
    const f = v => (m && v.d !== 1 ? dsP(v, 2) : ds(v)); lines.push(`${f(A)} ${o} ${f(B)} = ${f(C)}`);
  }
  return { r: res[res.length - 1], lines };
}
function dwp2(ctx, names, t) {
  for (let k = 0; k < 50; k++) {
    const g = t.gen(ctx, names); let R;
    try { R = runDSteps(ctx, g.steps, g.m); } catch (e) { if (e instanceof CheckError) continue; throw e; }
    if (g.m && dplaces(R.r) > 2) continue;
    const ans = g.m ? money(R.r) : ds(R.r);
    return { q: `${g.story} ${g.ask}`, a: g.m ? ans : `${ans} ${g.unit}`, note: R.lines.join("; "), chk: { t: "calc", expr: g.expr },
      html: key => wpBody(key, { text: `${g.story} <b>${g.ask}</b>`, unit: g.m ? "" : g.unit, ans, steps: R.lines.map(l => `<div>${l}</div>`).join("") }) };
  }
  need(false, "dwp2");
}
function ce3d_L3(ctx) { const N = namer(ctx); return ctx.rng.shuffle(DW_TWO).map(t => dwp2(ctx, [N()], t)); }
function buildCE3d(ctx) {
  const t = "Decimal Word Problems";
  const L1 = ce3d_L1(ctx); recC(ctx, 1, L1);
  const s1 = sheet(ctx, 1, t, "Add and subtract", "Read each problem. Write an equation. Line up the decimal points. Solve. Write the answer with the label.",
    k => wpCells(numbered(L1.map(it => it.html(k))), ROWS3),
    exWord("A book costs $6.45. A pen costs $1.80. How much do they cost together?", "6.45 + 1.80 = 8.25", "$8.25"), PB);
  const L2 = ce3d_L2(ctx); recC(ctx, 2, L2);
  const s2 = sheet(ctx, 2, t, "Multiply", "Read each problem. Write an equation. Estimate, then multiply. Write the answer with the label.",
    k => wpCells(numbered(L2.map(it => it.html(k))), ROWS3),
    exWord("One pack of cards costs $2.35. How much do 4 packs cost?", "2.35 × 4 = 9.40", "$9.40"), PB);
  const L3 = ce3d_L3(ctx); recC(ctx, 3, L3.map((it, i) => Object.assign(it, { n: "abcdef"[i] })));
  const s3 = sheet(ctx, 3, t, "Two steps", "Each problem takes two steps. Show both steps. Write the answer with the label.",
    k => wpCells(L3.map((it, i) => ["abcdef"[i], it.html(k)]), ROWS3),
    [`<span class="wpx">3 juice boxes cost $1.25 each. A bag of chips costs $2.10. What is the total cost?</span><span class="nw">3 × 1.25 = 3.75</span><span class="nw">3.75 + 2.10 = <b>$5.85</b></span>`, "3 × 1.25 = 3.75; 3.75 + 2.10 = 5.85"], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "5.CE.3.d", strand: "CE", title: "Decimal Word Problems", levels: ["Add and subtract", "Multiply", "Two steps"], build: buildCE3d });

// ================================================================ 5.CE.3.e  word problems: divide decimals (single-step)
const DV_W = [   // divisor is a one-digit whole number
  { id: "bill", m: true, s: (n, x, b) => `${b} friends share a ${x} bill equally.`, ask: () => "How much does each friend pay?" },
  { id: "rope", unit: "meters", s: (n, x, b) => `A rope ${x} meters long is cut into ${b} equal pieces.`, ask: () => "How long is each piece?" },
  { id: "jc", unit: "liters", s: (n, x, b) => `${n[0]} pours ${x} liters of juice equally into ${b} bottles.`, ask: () => "How much juice is in each bottle?" },
  { id: "km", unit: "kilometers", s: (n, x, b) => `${n[0]} ran ${x} kilometers in ${b} days. ${n[0]} ran the same distance each day.`, ask: () => "How far did " + "${n0}" + " run each day?" },
  { id: "flr", unit: "kilograms", s: (n, x, b) => `A baker puts ${x} kilograms of flour into ${b} equal bags.`, ask: () => "How much flour is in each bag?" },
];
DV_W[3].ask = n => `How far did ${n[0]} run each day?`;
const DV_T = [   // divisor is tenths
  { id: "gls", unit: "glasses", s: (n, x, b) => `A jug holds ${x} liters. Each glass holds ${b} liter.`, ask: () => "How many glasses can be filled?" },
  { id: "bow", unit: "bows", s: (n, x, b) => `A ribbon is ${x} meters long. Each bow uses ${b} meter.`, ask: () => "How many bows can be made?" },
  { id: "lap", unit: "laps", s: (n, x, b) => `A trail is ${x} kilometers long. One lap of the park is ${b} kilometer.`, ask: () => "How many laps is the trail?" },
  { id: "stk", unit: "stickers", money: true, s: (n, x, b) => `${n[0]} has ${x}. Stickers cost ${b} each.`, ask: n => `How many stickers can ${n[0]} buy?` },
];
function dvwp(ctx, names, t, a, b) {
  const q = divLimits(ctx.code, a, b), m = t.m || t.money;
  if (t.m) need(dplaces(q) <= 2, "money stays in cents");
  const A = m ? money(a) : ds(a), B = t.money ? money(b) : ds(b), story = t.s(names, A, B), ask = t.ask(names);
  const ansT = t.m ? money(q) : ds(q), eq = `${m ? dsP(a, 2) : ds(a)} ÷ ${t.money ? dsP(b, 2) : ds(b)} = ${t.m ? dsP(q, 2) : ds(q)}`;
  const shift = Q.from(b).d === 10 ? ` (${ds(Q.from(a).mul(10))} ÷ ${ds(Q.from(b).mul(10))})` : "";
  return { q: `${story} ${ask}`, a: t.m ? ansT : `${ansT} ${t.unit}`, note: eq + shift, chk: { t: "calc", expr: `${ds(a)} ÷ ${ds(b)}` },
    html: key => wpBody(key, { text: `${story} <b>${ask}</b>`, eqLine: true, eq, unit: t.m ? "" : t.unit, ans: ansT, steps: shift ? `<div>${shift.slice(2, -1)} = ${ds(q)}</div>` : "" }) };
}
function ce3e_L1(ctx) {
  const N = namer(ctx), ts = ctx.rng.shuffle(DV_W), same = (q, a) => dplaces(a) === dplaces(q) && q.gt(1);
  return ts.concat(ctx.rng.shuffle(DV_W)).slice(0, 6).map((t, i) => {
    for (let k = 0; k < 200; k++) { const [a, b] = divPickW(ctx, i < 3 ? 1 : 2, 1.1, 9.9, same); if (t.m && dplaces(a) !== 2) continue; return dvwp(ctx, [N()], t, a, b); }
    need(false, "ce3e_L1");
  });
}
function ce3e_L2(ctx) {
  const N = namer(ctx), ts = ctx.rng.shuffle(DV_W).concat(ctx.rng.shuffle(DV_W)), lead = (q, a) => q.lt(1) && dplaces(a) === dplaces(q), ann = (q, a) => dplaces(q) === dplaces(a) + 1;
  const kinds = [[1, 0.2, 0.9, lead], [2, 0.11, 0.99, lead], [2, 1.05, 4.95, ann], [2, 0.15, 0.95, ann], [2, 1.01, 3.09, (q, a) => Math.floor(q.mul(10).num()) % 10 === 0 && dplaces(a) === 2], [3, 1.001, 2.999, (q, a) => dplaces(a) === 3]];
  return kinds.map(([qp, lo, hi, f], i) => {
    for (let k = 0; k < 400; k++) { const t = ts[(i + k) % ts.length]; if (t.m && qp > 2) continue; const [a, b] = divPickW(ctx, qp, lo, hi, f); return dvwp(ctx, [N()], t, a, b); }
    need(false, "ce3e_L2");
  });
}
function ce3e_L3(ctx) {
  const N = namer(ctx), out = [], ts = ctx.rng.shuffle(DV_T);
  for (const t of ts) {
    const pick = t.money ? divPickT(ctx, 0, 3, 12, (q, a, b) => dplaces(a) <= 2 && dplaces(a) >= 1) : divPickT(ctx, 0, 3, 25, (q, a) => dplaces(a) === 1);
    out.push(dvwp(ctx, [N()], t, pick[0], pick[1]));
  }
  out.push(dvwp(ctx, [N()], ctx.rng.pick(DV_W.filter(t => !t.m)), ...divPickW(ctx, 2, 1.05, 4.95, (q, a) => dplaces(q) === dplaces(a) + 1).slice(0, 2)));
  out.push(dvwp(ctx, [N()], DV_W[0], ...divPickW(ctx, 2, 2.05, 9.95, (q, a) => dplaces(a) === 2 && dplaces(q) === 2).slice(0, 2)));
  return out;
}
function buildCE3e(ctx) {
  const t = "Decimal Division Word Problems";
  const L1 = ce3e_L1(ctx); recC(ctx, 1, L1);
  const s1 = sheet(ctx, 1, t, "Share equally", "Read each problem. Write a division equation. Solve. Write the answer with the label.",
    k => wpCells(numbered(L1.map(it => it.html(k))), ROWS3),
    exWord("A rope 8.4 meters long is cut into 4 equal pieces. How long is each piece?", "8.4 ÷ 4 = 2.1", "2.1 meters"), PB);
  const L2 = ce3e_L2(ctx); recC(ctx, 2, L2);
  const s2 = sheet(ctx, 2, t, "Zeros in the quotient", "Read each problem. Write a division equation. Solve. You may need a 0 in the quotient or one more 0 in the dividend.",
    k => wpCells(numbered(L2.map(it => it.html(k))), ROWS3),
    exWord("4 friends share a $3.40 snack equally. How much does each pay?", "3.40 ÷ 4 = 0.85", "$0.85"), PB);
  const L3 = ce3e_L3(ctx); recC(ctx, 3, L3.map((it, i) => Object.assign(it, { n: "abcdef"[i] })));
  const s3 = sheet(ctx, 3, t, "Divide by tenths", "Read each problem. Write a division equation. To divide by tenths, move the decimal point one place in both numbers.",
    k => wpCells(L3.map((it, i) => ["abcdef"[i], it.html(k)]), ROWS3),
    exWord("A jug holds 2.4 liters. Each glass holds 0.3 liter. How many glasses?", "2.4 ÷ 0.3 = 24 ÷ 3 = 8", "8 glasses"), PB);
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "5.CE.3.e", strand: "CE", title: "Decimal Division Word Problems", levels: ["Share equally", "Zeros in the quotient", "Divide by tenths"], build: buildCE3e });

// ================================================================ 5.CE.3  mixed review (a–e)
function buildCE3(ctx) {
  const t = "Decimal Review";
  const N = namer(ctx);
  // Level 1: estimate a sum, add/subtract story, multiply 2-digit by 1-digit, divide by a one-digit number, a division story
  const e1 = (() => { for (let k = 0; k < 100; k++) { const a = edec(ctx, 1, 2, 19), b = edec(ctx, 1, 1, 9); return dEstRow(ctx, a, "+", b, "whole", "whole"); } })();
  const m1 = mulItem(ctx, rdec(ctx, 2, 1), rnd(ctx, 3, 9), { work: "1.0in" });
  const d1 = divItem(ctx, ...divPickW(ctx, 1, 1.1, 9.9, (q, a) => dplaces(a) === dplaces(q) && q.gt(1)).slice(0, 2), "1.0in");
  const A1 = [e1], B1 = [m1, d1];
  const ws1 = ce3d_L1(ctx).slice(0, 1).concat(ce3e_L1(ctx).slice(0, 1));
  recC(ctx, 1, A1.concat(B1, ws1));
  const s1 = sheet(ctx, 1, t, "Mixed review", "Read the directions for each part.",
    k => part("Part A", "", "Round to the nearest whole number. Then add.") + A1.map(it => it.html(k, 1)).join("") +
         part("Part B", "margin-top:6pt", "Multiply or divide.") + g2(B1.map((it, i) => it.html(k, i + 2)), "0.4in") +
         part("Part C", "margin-top:6pt", "Word problems.") + wpCells(numbered(ws1.map(it => it.html(k)), 4), ["minmax(0,1fr)"], 2),
    [exParts([["Estimate", `${D("4.7")} ${op("+")} ${D("2.3")} is about 5 + 2 = <b>7</b>`], ["Multiply", `${D("2.3")} × 4 = <b>${D("9.2")}</b>`], ["Divide", `${D("8.4")} ÷ 4 = <b>${D("2.1")}</b>`]]), "Estimate: 4.7 + 2.3 is about 5 + 2 = 7. Multiply: 2.3 × 4 = 9.2. Divide: 8.4 ÷ 4 = 2.1"], PB);
  // Level 2: estimate a product, 3-digit × 1-digit and 2-digit × 2-digit, a division with a zero, multiply and divide stories
  const e2 = dEstRow(ctx, edec(ctx, 1, 1.1, 9.4), "×", rnd(ctx, 3, 9), "whole", "same");
  const B2 = [mulItem(ctx, rdec(ctx, 3, 2), rnd(ctx, 3, 9), { work: "1.0in" }), mulItem(ctx, rdec(ctx, 2, 1), rdec(ctx, 2, 1), { work: "1.0in" }),
              divItem(ctx, ...divPickW(ctx, 2, 0.15, 0.95, (q, a) => dplaces(q) === dplaces(a) + 1).slice(0, 2), "1.0in")];
  const ws2 = ce3d_L2(ctx).slice(1, 2).concat(ce3e_L2(ctx).slice(2, 3));
  recC(ctx, 2, [e2].concat(B2, ws2));
  const s2 = sheet(ctx, 2, t, "Mixed review", "Read the directions for each part.",
    k => part("Part A", "", "Round to the nearest whole number. Then multiply.") + e2.html(k, 1) +
         part("Part B", "margin-top:6pt", "Multiply or divide.") + gcols(3, B2.map((it, i) => it.html(k, i + 2)), "0.3in") +
         part("Part C", "margin-top:6pt", "Word problems.") + wpCells(numbered(ws2.map(it => it.html(k)), 5), ["minmax(0,1fr)"], 2),
    [exParts([["Estimate", `${D("3.8")} × 6 is about 4 × 6 = <b>24</b>`], ["Divide", `${D("3.4")} ÷ 4 = ${D("3.40")} ÷ 4 = <b>${D("0.85")}</b>`]]), "Estimate: 3.8 × 6 is about 4 × 6 = 24. Divide: 3.4 ÷ 4 = 3.40 ÷ 4 = 0.85"], PB);
  // Level 3: place the decimal point, divide by tenths, a two-step story, a tenths-divisor story, reasonable?, more or less
  const A3 = ce3a_L3(ctx), C3 = ce3c_L3(ctx), N3 = namer(ctx);
  const L3 = { a: A3.a, b: C3.a, c: dwp2(ctx, [N3()], ctx.rng.pick(DW_TWO)), d: ce3e_L3(ctx)[0], e: A3.b, f: C3.d };
  recL(ctx, 3, L3, "abcdef");
  const s3 = sheet(ctx, 3, t, "Mixed review", "Read each box. Estimate to check every answer.",
    k => wpCells([..."abcdef"].map(l => [l, L3[l].html(k)]), ROWS3),
    [exParts([["Place the point", `${D("4.6")} × ${D("3.2")}: estimate 5 × 3 = 15, so <b>${D("14.72")}</b>`], ["Tenths", `${D("2.4")} ÷ ${D("0.6")} = 24 ÷ 6 = <b>4</b>`]]), "Place the point: 4.6 × 3.2, estimate 5 × 3 = 15, so 14.72. Tenths: 2.4 ÷ 0.6 = 24 ÷ 6 = 4"], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "5.CE.3", strand: "CE", title: "Decimal Review", levels: ["Mixed review", "Mixed review", "Mixed review"], parent: ["5.CE.3.a", "5.CE.3.b", "5.CE.3.c", "5.CE.3.d", "5.CE.3.e"], build: buildCE3 });

// ============================================================================================
// 5.CE.4 — simplify whole-number expressions with the order of operations.
// Limits (VDOE 2023, 5.CE.4.a): at most one set of parentheses; at most five whole numbers and four
// operations, in any mix of +, −, ×, ÷; whole numbers of two digits or less; no braces, brackets, or
// fraction bars. 5.CE.4.b: describe which operation is done first, second, and third.
// The order used everywhere (engine, key, checker): work inside the parentheses first; then multiply and
// divide from left to right; then add and subtract from left to right.
// Our own limits, so the work is about the order and not the arithmetic: every step is a whole number of 1
// or more (no negatives, no remainders); × steps are basic facts (factors 2 to 12, or a factor up to 20 times
// 5 or less) with products of 144 or less; ÷ steps divide by 2 to 12 with a quotient of 2 to 12; sums stay
// at 200 or less. Every number printed is 2 to 99.
// ============================================================================================
const O4F = { "+": (a, b) => a + b, "−": (a, b) => a - b, "×": (a, b) => a * b, "÷": (a, b) => a / b };
const O4W = { "+": "add", "−": "subtract", "×": "multiply", "÷": "divide" };
const O4N = { "+": "addition", "−": "subtraction", "×": "multiplication", "÷": "division" };
const O4WORDS = ["add", "subtract", "multiply", "divide"];
const isOp4 = x => x === "+" || x === "−" || x === "×" || x === "÷";
/** "(8 + 4) × 3" -> ["(", 8, "+", 4, ")", "×", 3] */
const o4tok = s => s.replace(/\(/g, "( ").replace(/\)/g, " )").trim().split(/\s+/).map(t => (/^\d+$/.test(t) ? +t : t));
const o4fill = (p, v) => p.replace(/[A-E]/g, L => String(v[L]));
const o4txt = t => t.map(x => (x instanceof Q ? x.toString() : String(x))).join(" ").replace(/\( /g, "(").replace(/ \)/g, ")");
const o4bare = s => s.replace(/[()]/g, "");

/** The sign to do next: inside the parentheses if there are any; there (or in the whole expression)
 *  the leftmost × or ÷, otherwise the leftmost + or −. lr = true: the leftmost sign (a student's mistake). */
function o4next(t, lr = false) {
  let lo = 0, hi = t.length - 1;
  const L = t.indexOf("(");
  if (L >= 0) { lo = L + 1; hi = t.indexOf(")") - 1; }
  if (!lr) for (let i = lo; i <= hi; i++) if (t[i] === "×" || t[i] === "÷") return i;
  for (let i = lo; i <= hi; i++) if (isOp4(t[i])) return i;
  return -1;
}
/** Do the step at sign k with value c; parentheses around a single number drop away. */
function o4do(t, k, c) {
  const u = t.slice(0, k - 1).concat([c], t.slice(k + 2));
  const L = u.indexOf("(");
  if (L >= 0 && u[L + 2] === ")") u.splice(L, 3, u[L + 1]);
  return u;
}
/** Run the whole expression. steps: [{t (the expression before the step), k, a, o, b, c, id}], id = which sign
 *  it is counting from the left (0 = first). bad = a step is not a whole number of 1 or more. */
function o4run(t, lr = false) {
  const steps = []; let alive = t.filter(isOp4).map((_, i) => i);
  for (;;) {
    const k = o4next(t, lr); if (k < 0) break;
    const j = t.slice(0, k).filter(isOp4).length, id = alive[j];
    alive = alive.filter((_, i) => i !== j);
    const a = t[k - 1], o = t[k], b = t[k + 1], c = O4F[o](a, b);
    steps.push({ t, k, a, o, b, c, id });
    if (!Number.isInteger(c) || c < 1) return { steps, value: NaN, bad: true, lines: [] };
    t = o4do(t, k, c);
  }
  const lines = steps.map((s, i) => (i + 1 < steps.length ? steps[i + 1].t : [t[0]]));
  return { steps, value: t[0], bad: false, lines };
}
/** Exact value (Q) of an expression in a given way of working, or null (a division by zero). */
function o4val(t, lr = false) {
  t = t.map(x => (typeof x === "number" ? new Q(x) : x));
  for (;;) {
    const k = o4next(t, lr); if (k < 0) break;
    const a = t[k - 1], o = t[k], b = t[k + 1];
    if (o === "÷" && b.n === 0) return null;
    const c = o === "+" ? a.add(b) : o === "−" ? a.sub(b) : o === "×" ? a.mul(b) : a.div(b);
    t = o4do(t, k, c);
  }
  return t[0];
}
const o4same = (x, y) => x !== null && y !== null && x.eq(y);
/** Our step limits (see the top of the file). */
function o4stepOK(a, o, b, c) {
  if (!Number.isInteger(c) || c < 1) return false;
  if (o === "+") return c <= 200;
  if (o === "−") return true;
  if (o === "×") { const lo = Math.min(a, b), hi = Math.max(a, b); return lo >= 2 && (hi <= 12 || (lo <= 5 && hi <= 20)) && c <= 144; }
  return b >= 2 && b <= 12 && c >= 2 && c <= 12;
}
/** SOL limits on a printed expression. */
function o4limits(code, s) {
  const t = o4tok(s), nums = t.filter(x => typeof x === "number"), ops = t.filter(isOp4);
  need(t.filter(x => x === "(").length <= 1, `${code}: one set of parentheses at most (${s})`);
  need(!/[[\]{}]/.test(s), `${code}: no brackets or braces`);
  need(nums.length <= 5 && ops.length <= 4, `${code}: five numbers and four operations at most (${s})`);
  need(nums.every(n => n >= 2 && n <= 99), `${code}: numbers are 2 to 99 (${s})`);
}
/** Make one expression from a template {p, g}. cond(t, run) adds rules. Never repeats inside a version. */
function o4make(ctx, tpl, cond = null, lr = false) {
  ctx.o4 = ctx.o4 || new Set();
  // expressions used by earlier versions (and, on the review, by this version's sub-standard sheets): avoided while possible
  if (!ctx.o4old) { ctx.o4old = new Set(); for (const id of [...ctx.last.keys(), ...ctx.soft]) ctx.o4old.add(String(id).split(":")[1]); }
  const r = (lo, hi) => (lo > hi ? NaN : ctx.rng.int(lo, hi));
  for (let k = 0; k < 800; k++) {
    const v = tpl.g(r);
    if (Object.values(v).some(x => !Number.isInteger(x) || x < 2 || x > 99)) continue;
    const s = o4fill(tpl.p, v), t = o4tok(s), run = o4run(t);
    if (run.bad || !run.steps.every(st => o4stepOK(st.a, st.o, st.b, st.c)) || run.value < 2) continue;
    const f0 = run.steps.length > 1 ? `${run.steps[0].a} ${run.steps[0].o} ${run.steps[0].b}` : "";   // no two problems in a version start with the same step
    if (ctx.o4.has(s) || (k < 600 && (ctx.o4old.has(s) || (f0 && ctx.o4f && ctx.o4f.has(f0)))) || (cond && !cond(t, run, v))) continue;
    o4limits(ctx.code, s); ctx.o4.add(s); (ctx.o4f = ctx.o4f || new Set()).add(f0);
    return { s, t, run, v };
  }
  need(false, `${ctx.code}: no expression fits ${tpl.p}`);
}
/** Rules that make the order matter. */
const o4bracketsDiffer = t => { const [A, o1, B, o2, C] = t; return !o4same(o4val(["(", A, o1, B, ")", o2, C]), o4val([A, o1, "(", B, o2, C, ")"])); };
const o4parensMatter = t => !o4same(o4val(t), o4val(t.filter(x => x !== "(" && x !== ")")));
const o4rankMatters = t => !o4same(o4val(t), o4val(t, true));

// ---------------------------------------------------------------- templates
// L1: three numbers, two operations, no parentheses
const O4_1 = {
  mulAdd: { p: "A × B + C", g: r => ({ A: r(2, 9), B: r(2, 9), C: r(2, 30) }) },
  mulSub: { p: "A × B − C", g: r => { const A = r(3, 9), B = r(3, 9); return { A, B, C: r(2, A * B - 2) }; } },
  divAdd: { p: "A ÷ B + C", g: r => { const B = r(2, 9), q = r(2, 9); return { A: B * q, B, C: r(2, 30) }; } },
  divSub: { p: "A ÷ B − C", g: r => { const B = r(2, 9), q = r(4, 9); return { A: B * q, B, C: r(2, q - 2) }; } },
  addMul: { p: "A + B × C", g: r => ({ A: r(2, 30), B: r(2, 9), C: r(2, 9) }) },
  subMul: { p: "A − B × C", g: r => { const B = r(2, 9), C = r(2, 9); return { A: r(B * C + 2, Math.min(99, B * C + 30)), B, C }; } },
  addDiv: { p: "A + B ÷ C", g: r => { const C = r(2, 9), q = r(2, 9); return { A: r(2, 30), B: C * q, C }; } },
  subDiv: { p: "A − B ÷ C", g: r => { const C = r(2, 9), q = r(2, 9); return { A: r(q + 2, 40), B: C * q, C }; } },
  subAdd: { p: "A − B + C", g: r => { const A = r(12, 50); return { A, B: r(2, A - 4), C: r(2, 20) }; } },
  subSub: { p: "A − B − C", g: r => { const A = r(20, 60), B = r(2, A - 12); return { A, B, C: r(2, Math.min(20, A - B - 2)) }; } },
  divMul: { p: "A ÷ B × C", g: r => { const B = r(2, 9), q = r(2, 9), C = r(2, 9); return { A: B * q, B, C: C === B ? NaN : C }; } },
};
// L2: four numbers, three operations. P: one set of parentheses (S: at the start, M: in the middle or end). N: none.
const O4_2S = {
  P1: { p: "(A + B) × C − D", g: r => { const A = r(2, 8), B = r(2, 12 - A), C = r(2, 9); return { A, B, C, D: r(2, Math.min(40, (A + B) * C - 2)) }; } },
  P2: { p: "(A − B) ÷ C + D", g: r => { const C = r(2, 9), q = r(2, 9), B = r(2, 30); return { A: B + C * q, B, C, D: r(2, 30) }; } },
  P6: { p: "(A + B) ÷ C × D", g: r => { const C = r(2, 6), q = r(2, 5), s = C * q, A = r(2, s - 2), D = r(2, 9); return { A, B: s - A, C, D: D === C ? NaN : D }; } },
  P8: { p: "(A − B) × C + D", g: r => { const d = r(2, 9), B = r(2, 40); return { A: B + d, B, C: r(2, 9), D: r(2, 30) }; } },
};
const O4_2M = {
  P3: { p: "A + (B − C) × D", g: r => { const d = r(2, 9), C = r(2, 30); return { A: r(2, 30), B: C + d, C, D: r(2, 9) }; } },
  P4: { p: "A × (B + C) − D", g: r => { const B = r(2, 8), C = r(2, 12 - B), A = r(2, 9); return { A, B, C, D: r(2, Math.min(50, A * (B + C) - 2)) }; } },
  P5: { p: "A − (B + C) ÷ D", g: r => { const D = r(2, 9), q = r(2, 9), s = D * q, B = r(2, s - 2); return { A: r(q + 2, 60), B, C: s - B, D }; } },
  P7: { p: "A ÷ (B − C) + D", g: r => { const d = r(2, 9), C = r(2, 30), q = r(2, 9); return { A: d * q, B: C + d, C, D: r(2, 30) }; } },
  P9: { p: "A + B × (C − D)", g: r => { const d = r(2, 9), D = r(2, 30); return { A: r(2, 30), B: r(2, 9), C: D + d, D }; } },
};
const O4_2N = {
  N1: { p: "A × B + C × D", g: r => ({ A: r(2, 9), B: r(2, 9), C: r(2, 9), D: r(2, 9) }) },
  N2: { p: "A + B × C − D", g: r => { const A = r(2, 30), B = r(2, 9), C = r(2, 9); return { A, B, C, D: r(2, Math.min(60, A + B * C - 2)) }; } },
  N3: { p: "A − B ÷ C + D", g: r => { const C = r(2, 9), q = r(2, 9); return { A: r(q + 2, 50), B: C * q, C, D: r(2, 30) }; } },
  N4: { p: "A × B − C ÷ D", g: r => { const A = r(3, 9), B = r(3, 9), D = r(2, 9), q = r(2, Math.min(9, A * B - 2)); return { A, B, C: D * q, D }; } },
  N6: { p: "A ÷ B + C × D", g: r => { const B = r(2, 9), q = r(2, 9); return { A: B * q, B, C: r(2, 9), D: r(2, 9) }; } },
  N7: { p: "A + B ÷ C × D", g: r => { const C = r(2, 9), q = r(2, 9), D = r(2, 9); return { A: r(2, 30), B: C * q, C, D: D === C ? NaN : D }; } },
};
// L3: five numbers, four operations
const O4_3P = {
  Q1: { p: "(A + B) × C − D ÷ E", g: r => { const A = r(2, 8), B = r(2, 12 - A), E = r(2, 9), q = r(2, 9); return { A, B, C: r(2, 9), D: E * q, E }; } },
  Q2: { p: "A × (B − C) + D ÷ E", g: r => { const d = r(2, 9), C = r(2, 40), E = r(2, 9), q = r(2, 9); return { A: r(2, 9), B: C + d, C, D: E * q, E }; } },
  Q3: { p: "(A − B) ÷ C + D × E", g: r => { const C = r(2, 9), q = r(2, 9), B = r(2, 40); return { A: B + C * q, B, C, D: r(2, 9), E: r(2, 9) }; } },
  Q4: { p: "A + B × (C − D) − E", g: r => { const d = r(2, 9), D = r(2, 40), A = r(2, 40), B = r(2, 9); return { A, B, C: D + d, D, E: r(2, Math.min(60, A + B * d - 2)) }; } },
  Q5: { p: "A × B − (C + D) ÷ E", g: r => { const A = r(3, 9), B = r(3, 9), E = r(2, 9), q = r(2, Math.min(9, A * B - 2)), s = E * q, C = r(2, s - 2); return { A, B, C, D: s - C, E }; } },
  Q6: { p: "A − (B + C) × D + E", g: r => { const B = r(2, 8), C = r(2, 12 - B), D = r(2, 6), m = (B + C) * D; return { A: r(m + 2, 99), B, C, D, E: r(2, 30) }; } },
};
const O4_3N = {
  R1: { p: "A + B × C − D ÷ E", g: r => { const E = r(2, 9), q = r(2, 9); return { A: r(2, 40), B: r(2, 9), C: r(2, 9), D: E * q, E }; } },
  R2: { p: "A × B − C × D + E", g: r => { const A = r(4, 9), B = r(4, 9), C = r(2, 6), D = r(2, 6); return { A, B, C, D, E: r(2, 30) }; } },
  R3: { p: "A ÷ B + C × D − E", g: r => { const B = r(2, 9), q = r(2, 9), C = r(2, 9), D = r(2, 9); return { A: B * q, B, C, D, E: r(2, Math.min(60, q + C * D - 2)) }; } },
  R4: { p: "A − B ÷ C + D × E", g: r => { const C = r(2, 9), q = r(2, 9); return { A: r(q + 2, 60), B: C * q, C, D: r(2, 9), E: r(2, 9) }; } },
  R5: { p: "A × B + C − D ÷ E", g: r => { const E = r(2, 9), q = r(2, 9); return { A: r(2, 9), B: r(2, 9), C: r(2, 40), D: E * q, E }; } },
};
// three numbers with parentheses, and the same numbers without (compare)
const O4_S = {
  S1: { p: "(A + B) × C", g: r => { const A = r(2, 8); return { A, B: r(2, 12 - A), C: r(2, 9) }; } },
  S2: { p: "A × (B + C)", g: r => { const B = r(2, 8); return { A: r(2, 9), B, C: r(2, 12 - B) }; } },
  S3: { p: "(A − B) × C", g: r => { const d = r(2, 9), B = r(2, 30); return { A: B + d, B, C: r(2, 9) }; } },
  S4: { p: "A − (B + C)", g: r => { const B = r(2, 20), C = r(2, 20); return { A: r(B + C + 2, 60), B, C }; } },
  S5: { p: "(A + B) ÷ C", g: r => { const C = r(2, 9), q = r(2, 9), s = C * q, A = r(2, s - 2); return { A, B: s - A, C }; } },
  S7: { p: "(A × B) + C", same: true, g: r => ({ A: r(2, 9), B: r(2, 9), C: r(2, 30) }) },
  S8: { p: "A − (B × C)", same: true, g: r => { const B = r(2, 9), C = r(2, 9); return { A: r(B * C + 2, Math.min(99, B * C + 30)), B, C }; } },
};
const pickTpl = (ctx, obj, keys = Object.keys(obj)) => obj[ctx.rng.pick(keys)];
const o4seq = (ctx, obj, n) => ctx.rng.shuffle(Object.keys(obj)).slice(0, n).map(k => obj[k]);

// ---------------------------------------------------------------- page pieces
/** An expression in large type. under: the sign index of the step to underline (example and key). */
function o4html(t, under = -1, cls = "", parenCls = "") {
  const piece = x => (typeof x === "number" ? `<span class="xn">${x}</span>` : isOp4(x) ? op(x) : `<span class="xp ${x === "(" ? "xo" : "xc"} ${parenCls}">${x}</span>`);
  const ps = t.map(piece);
  if (under > 0) ps.splice(under - 1, 3, `<span class="nx">${ps.slice(under - 1, under + 2).join("")}</span>`);
  return `<span class="xe ${cls}">${ps.join("")}</span>`;
}
/** An expression with an empty circle over each operation sign (the key writes the order in red). */
function o4circ(t, key, order, show = false) {
  let j = -1;
  return `<span class="xe oe">${t.map(x => {
    if (typeof x === "number") return `<span class="xn">${x}</span>`;
    if (!isOp4(x)) return `<span class="xp ${x === "(" ? "xo" : "xc"}">${x}</span>`;
    j++; return `<span class="oo"><span class="oc${key ? " k" : ""}">${key || show ? order[j] : ""}</span>${op(x)}</span>`;
  }).join("")}</span>`;
}
/** Order of each sign, left to right: [2, 1] means the first sign is done second. */
const o4order = run => { const o = []; run.steps.forEach((s, i) => { o[s.id] = i + 1; }); return o; };
/** The rewrite lines: "= ______" once per step. The key writes each new expression and underlines the next step. */
function o4lines(key, run, tight = false) {
  return run.steps.map((s, i) => {
    const after = run.lines[i], nk = i + 1 < run.steps.length ? run.steps[i + 1].k : -1;
    const inner = after.length === 1 ? `<b class="xe">${after[0]}</b>` : o4html(after, nk);
    return `<div class="osl${tight ? " t" : ""}"><span class="ose">=</span><span class="osln">${key ? `<span class="key">${inner}</span>` : ""}</span></div>`;
  }).join("");
}
const O4RULE = `<div class="o4r"><span class="o4rt">Order:</span><span><b>1</b>Parentheses ( )</span><span><b>2</b>× and ÷, left to right</span><span><b>3</b>+ and −, left to right</span></div>`;
const O4BANK = `<div class="o4r"><span class="o4rt">Words:</span><span>add</span><span>subtract</span><span>multiply</span><span>divide</span></div>`;
const ROWS4 = ["minmax(0,1fr)", "minmax(0,1fr)", "minmax(0,1fr)", "minmax(0,1fr)"];
/** One-line worked example: 6 + 4 × 3 = 6 + 12 = 18, each step underlined. */
function o4ex(e, tail = "") {
  const parts = [`<span class="nw">${o4html(e.t, e.run.steps[0].k, "sm")}</span>`];
  e.run.lines.forEach((ln, i) => parts.push(`<span class="nw">${op("=")}${ln.length === 1 ? `<b class="xe sm">${ln[0]}</b>` : o4html(ln, e.run.steps[i + 1].k, "sm")}</span>`));
  return [parts.join("") + (tail ? `<span class="small">${tail}</span>` : ""), `${e.s} = ${e.run.lines.map(o4txt).join(" = ")}${tail ? ` (${tail})` : ""}`];
}

// ---------------------------------------------------------------- items
/** Simplify, rewriting after each step. */
function o4simp(e, tight = false, lab = "") {
  const lines = e.run.lines.map(o4txt);
  return { q: `Simplify: ${e.s}`, a: String(e.run.value), note: lines.join("; "), chk: { t: "ooo", expr: e.s, lines },
    html: key => `<div class="o4c">${lab ? `<div class="o4lab">${lab}</div>` : ""}${o4html(e.t, key ? e.run.steps[0].k : -1, key ? "k" : "")}${o4lines(key, e.run, tight)}</div>` };
}
/** Number the operations (and circle the first word, or write the words, or find the value). */
function o4num(e, mode, lab = "") {
  const ord = o4order(e.run), steps = e.run.steps, first = O4W[steps[0].o];
  const tail = mode === "first" ? `; first: ${first}` : mode === "words" ? `; ${steps.map(s => O4W[s.o]).join(", ")}` : mode === "value" ? `; value ${e.run.value}` : "";
  const q = mode === "first" ? `Number the operations; circle the first: ${e.s}` : mode === "words" ? `Number the operations and write them in order: ${e.s}` : `Number the operations, then simplify: ${e.s}`;
  return { q, a: ord.join(", ") + tail, note: steps.map(s => `${s.a} ${s.o} ${s.b}`).join(", then "),
    chk: { t: "order", expr: e.s, mode },
    html: key => mode === "first" ? "" :
      mode === "words" ? `<div class="o4c">${lab ? `<div class="o4lab">${lab}</div>` : ""}${o4circ(e.t, key, ord)}<table class="o4t">${["First", "Second", "Third", "Fourth"].slice(0, steps.length).map((w, i) => `<tr><td>${w}:</td><td>${blank(key, O4W[steps[i].o], "m")}</td></tr>`).join("")}</table></div>`
        : `<div class="o4c"><div>Write ${ord.map((_, i) => i + 1).join(", ")} in the circles. Then find the value.</div>${o4circ(e.t, key, ord)}<div class="o4wk"></div><div class="row"><span>Value:</span>${blank(key, String(e.run.value), "s")}</div></div>`,
    row: (key, qn) => `<div class="o4row"><span class="qn">${qn})</span>${o4circ(e.t, key, ord)}<span class="o4f">First:</span>${words(key, O4WORDS, O4WORDS.indexOf(first))}</div>` };
}

// ================================================================ 5.CE.4.a  simplify
function o4L1(ctx) {
  const T = O4_1, pick2 = (a, b) => (ctx.rng.next() < 0.5 ? T[a] : T[b]);
  const mid = ctx.rng.shuffle([T.addMul, T.addDiv]).concat(ctx.rng.shuffle([T.subMul, T.subDiv]));
  const plan = [pick2("mulAdd", "mulSub"), pick2("divAdd", "divSub"), ...mid, ...ctx.rng.shuffle([pick2("subAdd", "subSub"), T.divMul])];
  return plan.map(tp => o4make(ctx, tp, o4bracketsDiffer));
}
function o4L2(ctx) {
  const S = o4seq(ctx, O4_2S, 2), M = o4seq(ctx, O4_2M, 2), N = o4seq(ctx, O4_2N, 2);
  return S.concat(M).map(tp => o4make(ctx, tp, o4parensMatter)).concat(N.map(tp => o4make(ctx, tp, o4rankMatters)));
}
// ---- Level 3 boxes (5.CE.4.a)
/** Compare: the same numbers with and without parentheses. */
function o4cmpItem(ctx, same = null) {
  same = same === null ? ctx.rng.next() < 0.25 : same;
  const keys = Object.keys(O4_S).filter(k => !!O4_S[k].same === same);
  const e = o4make(ctx, O4_S[ctx.rng.pick(keys)], (t, run) => { const b = o4run(t.filter(x => x !== "(" && x !== ")")); return !b.bad && b.steps.every(s => o4stepOK(s.a, s.o, s.b, s.c)) && (same ? b.value === run.value : b.value !== run.value); });
  const bare = o4bare(e.s), bt = o4tok(bare), bv = o4run(bt).value;
  const flip = ctx.rng.next() < 0.5, L = flip ? [bare, bt, bv] : [e.s, e.t, e.run.value], Rr = flip ? [e.s, e.t, e.run.value] : [bare, bt, bv];
  const sym = L[2] > Rr[2] ? ">" : L[2] < Rr[2] ? "<" : "=";
  return { q: `Compare: ${L[0]} ○ ${Rr[0]}`, a: `${sym} (${L[2]} ${sym} ${Rr[2]})`, note: same ? "The parentheses do not change the order." : "", chk: { t: "cmpx", expr: `${L[0]} ○ ${Rr[0]}`, left: L[0], right: Rr[0] },
    html: k => `<div class="stack"><div>Find each value. Write <b>&lt;</b>, <b>&gt;</b>, or <b>=</b> in the circle.</div><div class="o4cmp"><div class="col">${o4html(L[1], -1, "sm")}<div class="row"><span>=</span>${blank(k, String(L[2]), "s")}</div></div>${cmpbox(k, sym)}<div class="col">${o4html(Rr[1], -1, "sm")}<div class="row"><span>=</span>${blank(k, String(Rr[2]), "s")}</div></div></div></div>` };
}
/** True or false: the claim is the left-to-right value (false) or the right value (true). */
function o4tfItem(ctx) {
  const truth = ctx.rng.next() < 0.3;
  const e = o4make(ctx, pickTpl(ctx, O4_2N), (t, run) => { const w = o4run(t, true); return !w.bad && w.value !== run.value && w.value <= 200; });
  const claim = truth ? e.run.value : o4run(e.t, true).value;
  return { q: `True or false: ${e.s} = ${claim}`, a: `${truth ? "True" : "False"}: ${e.run.value}`, note: e.run.lines.map(o4txt).join("; "), chk: { t: "tf", expr: e.s, claim },
    html: k => `<div class="stack"><div>Is the equation true? Circle <b>True</b> or <b>False</b>.</div><div class="row">${o4html(e.t)}${op("=")}<span class="xe"><span class="xn">${claim}</span></span></div>` +
      `<div class="row">${words(k, ["True", "False"], truth ? 0 : 1)}</div><div class="row"><span>The value is</span>${blank(k, String(e.run.value), "s")}</div></div>` };
}
/** Find the mistake: a student worked from left to right. */
function o4errItem(ctx, who) {
  const e = o4make(ctx, pickTpl(ctx, O4_2N), (t, run) => { const w = o4run(t, true); return !w.bad && w.value !== run.value && w.steps.every(s => o4stepOK(s.a, s.o, s.b, s.c)); });
  const wrong = o4run(e.t, true), work = wrong.lines.map(o4txt), right = e.run.lines.map(o4txt), bad = work.findIndex((w, i) => w !== right[i]);
  const fix = e.run.steps[bad];
  return { q: `${who} simplified ${e.s}: ${work.map((w, i) => `Step ${i + 1}: = ${w}`).join("; ")}. Which step has the mistake? What is the value?`,
    a: `Step ${bad + 1}; ${e.run.value}`, note: `${fix.a} ${fix.o} ${fix.b} comes first`, chk: { t: "err", expr: e.s, work },
    html: k => `<div class="stack"><div>${who} made a mistake. <b>Circle the step with the mistake.</b></div><div class="row">${o4html(e.t, -1, "sm")}</div>` +
      `<table class="o4w">${wrong.lines.map((ln, i) => `<tr><td>${words(k, [`Step ${i + 1}`], i === bad ? 0 : -1)}</td><td>${op("=")}</td><td>${ln.length === 1 ? `<b class="xe sm">${ln[0]}</b>` : o4html(ln, -1, "sm")}</td></tr>`).join("")}</table>` +
      `<div class="row"><span>The value is</span>${blank(k, String(e.run.value), "s")}${k ? `<span class="ks ksi">Do ${fix.a} ${fix.o} ${fix.b} first.</span>` : ""}</div></div>` };
}
/** Every way to put one set of parentheses around two or more numbers (not all of them). */
function o4placements(t) {
  const out = [], ni = t.map((x, i) => (typeof x === "number" ? i : -1)).filter(i => i >= 0);
  for (let a = 0; a < ni.length; a++) for (let b = a + 1; b < ni.length; b++) {
    if (a === 0 && b === ni.length - 1) continue;
    out.push(t.slice(0, ni[a]).concat(["("], t.slice(ni[a], ni[b] + 1), [")"], t.slice(ni[b] + 1)));
  }
  return out;
}
/** Put in parentheses to make the equation true (exactly one place works). */
function o4parenItem(ctx, tpls = Object.assign({}, O4_2S, O4_2M)) {
  const e = o4make(ctx, pickTpl(ctx, tpls), (t, run) => {
    const bare = t.filter(x => x !== "(" && x !== ")"), target = new Q(run.value), br = o4run(bare);
    if (br.bad || !br.steps.every(st => o4stepOK(st.a, st.o, st.b, st.c)) || br.value === run.value) return false;   // the printed expression works out too
    return o4placements(bare).filter(p => o4same(o4val(p), target)).length === 1;
  });
  const bare = o4tok(o4bare(e.s));
  return { q: `Put in one set of parentheses to make it true: ${o4txt(bare)} = ${e.run.value}`, a: `${e.s} = ${e.run.value}`, note: e.run.lines.map(o4txt).join("; "), chk: { t: "paren", expr: o4txt(bare), target: e.run.value },
    html: k => `<div class="stack"><div><b>Put in one set of parentheses</b> to make the equation true.</div><div class="row o4pr">${k ? o4html(e.t, -1, "wide", "key") : o4html(bare, -1, "wide")}${op("=")}<span class="xe"><span class="xn">${e.run.value}</span></span></div>` +
      `<div class="o4wk"></div>${k ? `<div class="ks">${e.run.lines.map(o4txt).map(x => `= ${x}`).join(" ")}</div>` : ""}</div>` };
}
function o4L3a(ctx) {
  const N = namer(ctx);
  return { a: o4simp(o4make(ctx, pickTpl(ctx, O4_3P), o4parensMatter), true), b: o4simp(o4make(ctx, pickTpl(ctx, O4_3N), o4rankMatters), true),
    c: o4cmpItem(ctx), d: o4tfItem(ctx), e: o4errItem(ctx, N()), f: o4parenItem(ctx) };
}
const O4_DIR1 = "Simplify. Do one step at a time. Rewrite the expression after each step.";
function buildCE4a(ctx) {
  const t = "Order of Operations";
  const L1 = o4L1(ctx).map(e => o4simp(e)); recC(ctx, 1, L1);
  const x1 = o4make(ctx, O4_1.addMul);
  const s1 = sheet(ctx, 1, t, "Two operations", O4_DIR1,
    k => O4RULE + cells(numbered(L1.map(it => it.html(k))), ROWS4), o4ex(x1, "Multiply first. Then add."), PB);
  const L2 = o4L2(ctx).map(e => o4simp(e)); recC(ctx, 2, L2);
  const x2 = o4make(ctx, O4_2S.P8, o4parensMatter);
  const s2 = sheet(ctx, 2, t, "Parentheses and three operations", O4_DIR1 + " Work inside the parentheses first.",
    k => O4RULE + cells(numbered(L2.map(it => it.html(k))), ROWS3), o4ex(x2, "Parentheses, then multiply, then add."), PB);
  const L3 = o4L3a(ctx); recL(ctx, 3, L3, "abcdef");
  const x3 = o4make(ctx, O4_3N.R1, o4rankMatters);
  const s3 = sheet(ctx, 3, t, "Five numbers and challenges", "Read each box. Use the order of operations. Show each step.",
    k => O4RULE + wpCells([..."abcdef"].map(l => [l, L3[l].html(k)]), ["minmax(0,1.18fr)", "minmax(0,0.92fr)", "minmax(0,1.1fr)"]), o4ex(x3), PB);
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "5.CE.4.a", strand: "CE", title: "Order of Operations", levels: ["Two operations", "Parentheses and three operations", "Five numbers and challenges"], build: buildCE4a });

// ================================================================ 5.CE.4.b  which operation is first, second, third
/** Someone names the first step; is it right? */
function o4claimItem(ctx, who) {
  const right = ctx.rng.next() < 0.3;
  const e = o4make(ctx, pickTpl(ctx, O4_2N, ["N2", "N3", "N7"]), (t, run) => o4next(t, true) !== run.steps[0].k);
  const k0 = e.run.steps[0], lr = o4next(e.t, true), said = right ? `${k0.a} ${k0.o} ${k0.b}` : `${e.t[lr - 1]} ${e.t[lr]} ${e.t[lr + 1]}`;
  return { q: `${who} says the first step in ${e.s} is ${said}. Is ${who} right? What is the first step?`, a: `${right ? "Yes" : "No"}; first ${k0.a} ${k0.o} ${k0.b}`,
    note: right ? `${O4W[k0.o]} first` : `${O4N[k0.o]} comes before ${O4N[e.t[lr]]}`, chk: { t: "claim", expr: e.s, step: said },
    html: k => `<div class="stack"><div>${who} says the first step in this expression is <b>${said}</b>.</div><div class="row">${o4html(e.t, -1, "sm")}</div>` +
      `<div class="row"><span>Is ${who} right?</span>${words(k, ["Yes", "No"], right ? 0 : 1)}</div><div class="row"><span>The first step is</span>${blank(k, `${k0.a} ${k0.o} ${k0.b}`, "m")}</div>${k ? `<div class="ks">${right ? `${O4N[k0.o][0].toUpperCase() + O4N[k0.o].slice(1)} comes first here.` : `${O4N[k0.o][0].toUpperCase() + O4N[k0.o].slice(1)} comes before ${O4N[e.t[lr]]}.`}</div>` : ""}</div>` };
}
/** Circle the expression where one operation is done first. Four arrangements of the same two operations;
 *  only the one with the parentheses around the + or − does it first. */
function o4firstItem(ctx) {
  const T = ctx.rng.pick(["+", "−"]), o2 = ctx.rng.pick(["×", "÷"]), plus = T === "+";
  const tpl = (p, g) => ({ p, g });
  const right = o2 === "×"
    ? tpl(`(A ${T} B) × C`, r => { if (plus) { const A = r(2, 8); return { A, B: r(2, 12 - A), C: r(2, 9) }; } const d = r(2, 9), B = r(2, 30); return { A: B + d, B, C: r(2, 9) }; })
    : tpl(`(A ${T} B) ÷ C`, r => { const C = r(2, 9), q = r(2, 9), s = C * q; if (plus) { const A = r(2, s - 2); return { A, B: s - A, C }; } const B = r(2, 30); return { A: B + s, B, C }; });
  const w1 = o2 === "×"
    ? tpl(`A ${T} B × C`, r => { const B = r(2, 9), C = r(2, 9); return { A: plus ? r(2, 30) : r(B * C + 2, Math.min(99, B * C + 30)), B, C }; })
    : tpl(`A ${T} B ÷ C`, r => { const C = r(2, 9), q = r(2, 9); return { A: plus ? r(2, 30) : r(q + 2, 50), B: C * q, C }; });
  const g2 = o2 === "×" ? r => { const A = r(2, 9), B = r(2, 9); return { A, B, C: plus ? r(2, 30) : r(2, A * B - 2) }; }
                        : r => { const B = r(2, 9), q = r(plus ? 2 : 4, 9); return { A: B * q, B, C: plus ? r(2, 30) : r(2, q - 2) }; };
  const w2 = tpl(`A ${o2} B ${T} C`, g2), w3 = tpl(`(A ${o2} B) ${T} C`, g2);
  const all = ctx.rng.shuffle([right, w1, w2, w3].map(x => o4make(ctx, x).s)), firstOp = s => o4run(o4tok(s)).steps[0].o;
  need(all.filter(s => firstOp(s) === T).length === 1, `${ctx.code}: one choice does ${O4N[T]} first`);
  const ans = all.find(s => firstOp(s) === T);
  return { q: `Circle the expression where ${O4N[T]} is done first: ${all.join(" | ")}`, a: ans, note: "", chk: { t: "firstop", expr: all.join(" | "), opts: all, op: T },
    html: k => `<div class="stack"><div>Circle the expression where <b>${O4N[T]}</b> is done first.</div><div class="o4ch">${choices(k, all.map(s => o4html(o4tok(s), -1, "sm")), all.indexOf(ans), "")}</div></div>` };
}
/** Put the steps in order: write 1, 2, 3. */
function o4stepsItem(ctx, tpls = Object.assign({}, O4_2S, O4_2M, O4_2N)) {
  const e = o4make(ctx, pickTpl(ctx, tpls), (t, run) => new Set(run.steps.map(s => `${s.a} ${s.o} ${s.b}`)).size === run.steps.length);
  const st = e.run.steps.map(s => `${s.a} ${s.o} ${s.b} = ${s.c}`);
  let sh; do { sh = ctx.rng.shuffle(st); } while (sh.every((x, i) => x === st[i]));
  const nums = sh.map(x => st.indexOf(x) + 1);
  return { q: `Number the steps for ${e.s} in order: ${sh.join(" | ")}`, a: nums.join(", "), note: st.join("; "), chk: { t: "steps", expr: e.s, shown: sh },
    html: k => `<div class="stack"><div>Write 1, 2, 3 to show the order of the steps.</div><div class="row">${o4html(e.t, -1, "sm")}</div>` +
      `<div class="o4so">${sh.map((x, i) => `${nbox(k, String(nums[i]), "0.42in")}<span>${x}</span>`).join("")}</div></div>` };
}
/** Put parentheses around two numbers so the named operation is done first, then find the value. */
function o4makeFirst(ctx, tpls = { P1: O4_2S.P1, P8: O4_2S.P8, P4: O4_2M.P4, P3: O4_2M.P3 }) {
  const e = o4make(ctx, pickTpl(ctx, tpls), (t, run) => { const br = o4run(t.filter(x => x !== "(" && x !== ")"));
    return !br.bad && br.steps.every(st => o4stepOK(st.a, st.o, st.b, st.c)) && br.steps[0].o !== run.steps[0].o; });
  const bare = o4tok(o4bare(e.s)), o = e.run.steps[0].o;
  return { q: `Put parentheses around two numbers so the ${O4N[o]} is done first: ${o4txt(bare)}. Then find the value.`, a: `${e.s} = ${e.run.value}`, note: e.run.lines.map(o4txt).join("; "),
    chk: { t: "makefirst", expr: o4txt(bare), op: o },
    html: k => `<div class="stack"><div>Put parentheses around two numbers so the <b>${O4N[o]}</b> is done first. Then find the value.</div><div class="row o4pr">${k ? o4html(e.t, -1, "wide", "key") : o4html(bare, -1, "wide")}</div>` +
      `<div class="o4wk"></div><div class="row"><span>Value:</span>${blank(k, String(e.run.value), "s")}</div></div>` };
}
function o4L3b(ctx) {
  const N = namer(ctx);
  return { a: o4num(o4make(ctx, pickTpl(ctx, O4_3P), o4parensMatter), "value"), b: o4num(o4make(ctx, pickTpl(ctx, O4_3N), o4rankMatters), "value"),
    c: o4claimItem(ctx, N()), d: o4firstItem(ctx), e: o4stepsItem(ctx), f: o4makeFirst(ctx) };
}
function buildCE4b(ctx) {
  const t = "Which Operation Is First?";
  const L1 = o4L1(ctx).map(e => o4num(e, "first")); recC(ctx, 1, L1);
  const x1 = o4make(ctx, O4_1.addDiv), o1 = o4order(x1.run);
  const s1 = sheet(ctx, 1, t, "Two operations", "Write <b>1</b> in the circle over the operation you do first and <b>2</b> over the one you do second. Then circle the word for the first step.",
    k => O4RULE + `<div class="o4rows">${L1.map((it, i) => it.row(k, i + 1)).join("")}</div>`,
    [`${o4circ(x1.t, false, o1, true)}<span class="o4f">First:</span><span class="words"><span class="exon">divide</span></span>`, `${x1.s}: divide first (${x1.run.steps[0].a} ÷ ${x1.run.steps[0].b}), then add`], PB);
  const L2 = o4L2(ctx).map(e => o4num(e, "words")); recC(ctx, 2, L2);
  const x2 = o4make(ctx, O4_2S.P8, o4parensMatter), o2 = o4order(x2.run);
  const s2 = sheet(ctx, 2, t, "Three operations", "Write 1, 2, 3 in the circles to show the order. Then write the operations in order.",
    k => O4RULE + O4BANK + wpCells(numbered(L2.map(it => it.html(k))), ROWS3),
    [`${o4circ(x2.t, false, o2, true)}<span class="small">First: <b>subtract</b>. Second: <b>multiply</b>. Third: <b>add</b>.</span>`, `${x2.s}: subtract, then multiply, then add`], PB);
  const L3 = o4L3b(ctx); recL(ctx, 3, L3, "abcdef");
  const x3 = o4make(ctx, O4_3P.Q1, o4parensMatter), o3 = o4order(x3.run);
  const s3 = sheet(ctx, 3, t, "Explain the order", "Read each box. Decide which operation comes first, second, third, and fourth.",
    k => O4RULE + wpCells([..."abcdef"].map(l => [l, L3[l].html(k)]), ["minmax(0,0.95fr)", "minmax(0,1fr)", "minmax(0,1.1fr)"]),
    [`${o4circ(x3.t, false, o3, true)}<span class="small">( ) first, then × and ÷, then −.</span>`, `${x3.s}: order ${o3.join(", ")}`], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "5.CE.4.b", strand: "CE", title: "Which Operation Is First?", levels: ["Two operations", "Three operations", "Explain the order"], build: buildCE4b });

// ================================================================ 5.CE.4  review (a, b)
function buildCE4(ctx) {
  const t = "Order of Operations Review";
  // Level 1: Part A number the operations (2), Part B simplify (2 operations)
  const L1 = o4L1(ctx), A1 = [L1[0], L1[2], L1[6]].map(e => o4num(e, "first")), B1 = [L1[1], L1[3], L1[4], L1[7]].map(e => o4simp(e));
  recC(ctx, 1, A1.concat(B1));
  const x1 = o4make(ctx, O4_1.subMul);
  const s1 = sheet(ctx, 1, t, "Mixed review", "Read the directions for each part.",
    k => O4RULE + part("Part A", "", "Number the operations. Circle the first step.") + `<div class="o4rows sm">${A1.map((it, i) => it.row(k, i + 1)).join("")}</div>` +
      part("Part B", "margin-top:4pt", "Simplify. Rewrite after each step.") + cells(numbered(B1.map(it => it.html(k)), 4), ["minmax(0,1fr)", "minmax(0,1fr)"]),
    o4ex(x1, "Multiply first. Then subtract."), PB);
  // Level 2: six boxes: two number-and-write, four simplify (three operations)
  const L2 = o4L2(ctx), W2 = [L2[0], L2[4]].map(e => o4num(e, "words", "Number the operations. Write them in order.")), S2 = [L2[1], L2[2], L2[3], L2[5]].map(e => o4simp(e, false, "Simplify."));
  const items2 = [S2[0], W2[0], S2[1], S2[2], W2[1], S2[3]];
  recC(ctx, 2, items2);
  const x2 = o4make(ctx, O4_2M.P4, o4parensMatter);
  const s2 = sheet(ctx, 2, t, "Mixed review", "Read each box. Simplify, or number the operations and write them in order.",
    k => O4RULE + O4BANK + wpCells(numbered(items2.map(it => it.html(k))), ROWS3), o4ex(x2), PB);
  // Level 3
  const N = namer(ctx);
  const L3 = { a: o4simp(o4make(ctx, pickTpl(ctx, O4_3P), o4parensMatter), true), b: o4num(o4make(ctx, pickTpl(ctx, O4_3N), o4rankMatters), "value"),
    c: o4cmpItem(ctx, false), d: o4claimItem(ctx, N()), e: o4errItem(ctx, N()), f: o4parenItem(ctx) };
  recL(ctx, 3, L3, "abcdef");
  const x3 = o4make(ctx, O4_3P.Q3, o4parensMatter);
  const s3 = sheet(ctx, 3, t, "Mixed review", "Read each box. Use the order of operations. Show each step.",
    k => O4RULE + wpCells([..."abcdef"].map(l => [l, L3[l].html(k)]), ["minmax(0,1.18fr)", "minmax(0,0.92fr)", "minmax(0,1.1fr)"]), o4ex(x3), PB);
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "5.CE.4", strand: "CE", title: "Order of Operations Review", levels: ["Mixed review", "Mixed review", "Mixed review"], parent: ["5.CE.4.a", "5.CE.4.b"], build: buildCE4 });

// ============================================================================================
// mg_draw.js — line drawings for the Measurement and Geometry strand (5.MG.1 – 5.MG.3):
// rulers, scales, cylinders, grids, right triangles, prisms, polygons, angles, a protractor,
// general triangles with markings, angles on a line, and simple tool pictures.
// Every drawing is plain black line art (gray fills only), sized in screen pixels (96 per inch).
// ============================================================================================

/** A drawing that grows its own frame: add pieces with absolute coordinates, call ext(x, y) for every
 *  point it covers, then svg() fits the view box around them. */
class Pic {
  constructor() { this.o = []; this.x0 = Infinity; this.y0 = Infinity; this.x1 = -Infinity; this.y1 = -Infinity; }
  ext(x, y, r = 0) { this.x0 = Math.min(this.x0, x - r); this.y0 = Math.min(this.y0, y - r); this.x1 = Math.max(this.x1, x + r); this.y1 = Math.max(this.y1, y + r); return this; }
  add(s) { this.o.push(s); return this; }
  line(x1, y1, x2, y2, w = 1.4, color = INK, dash = "") { this.ext(x1, y1).ext(x2, y2); return this.add(`<line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ""} stroke-linecap="round"/>`); }
  poly(pts, fill = "none", w = 1.5, color = INK, dash = "") { pts.forEach(([x, y]) => this.ext(x, y)); return this.add(`<polygon points="${pts.map(([x, y]) => `${f1(x)},${f1(y)}`).join(" ")}" fill="${fill}" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ""} stroke-linejoin="round"/>`); }
  path(d, fill = "none", w = 1.4, color = INK) { return this.add(`<path d="${d}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`); }
  /** Text centered at (x, y) (y is the middle of the letters). Its box is estimated for the frame. */
  text(x, y, s, size = 13, color = INK, weight = 400, anchor = "middle") {
    const w = textW(s, size), dx = anchor === "middle" ? w / 2 : anchor === "end" ? w : 0;
    this.ext(x - dx, y - size * 0.6).ext(x - dx + w, y + size * 0.6);
    return this.add(`<text x="${f1(x)}" y="${f1(y + size * 0.35)}" text-anchor="${anchor}" font-size="${size}" fill="${color}" font-weight="${weight}">${s}</text>`);
  }
  /** A stacked fraction label "1/4" or mixed "1 1/4" (plain text for others). */
  label(x, y, s, size = 12, color = INK, weight = 400) {
    const m = String(s).match(/^(?:(\d+) )?(\d+)\/(\d+)$/);
    if (!m) return this.text(x, y, s, size, color, weight);
    const w = m[1] ? textW(m[1], size + 1) + 2 : 0, fx = x + w / 2, bw = 6 + 4 * Math.max(m[2].length, m[3].length);
    if (m[1]) this.text(x - w / 2 - 1, y, m[1], size + 1, color, weight);
    this.text(fx, y - size * 0.45, m[2], size - 1, color, weight).text(fx, y + size * 0.55, m[3], size - 1, color, weight);
    return this.line(fx - bw / 2, y + 0.5, fx + bw / 2, y + 0.5, 1, color);
  }
  svg(pad = 4, scale = 1) {
    const x0 = this.x0 - pad, y0 = this.y0 - pad, w = this.x1 - this.x0 + 2 * pad, h = this.y1 - this.y0 + 2 * pad;
    return `<svg width="${f1(w * scale)}" height="${f1(h * scale)}" viewBox="${f1(x0)} ${f1(y0)} ${f1(w)} ${f1(h)}" xmlns="http://www.w3.org/2000/svg" font-family="AH, Arial">${this.o.join("")}</svg>`;
  }
}
const f1 = v => (Math.round(v * 10) / 10).toString();
const textW = (s, size) => String(s).length * size * 0.56;
const RAD = Math.PI / 180;
/** Screen point at distance r and angle a (degrees, counterclockwise from the right) from (cx, cy). */
const polar = (cx, cy, r, a) => [cx + r * Math.cos(a * RAD), cy - r * Math.sin(a * RAD)];
const LIGHT = "#e3e3e3", MID = "#cfcfcf";

// ---------------------------------------------------------------- 5.MG.1: rulers, scales, cylinders
/** A ruler with shaded bars above it. unit "cm": a tick every millimeter, numbers every centimeter.
 *  unit "in": a tick every quarter inch, numbers every inch. bars: [{a, b, lab}] in ruler units. */
function rulerSVG({ unit = "cm", n = 10, bars = [], ppu = null, guides = true }) {
  ppu = ppu || (unit === "cm" ? 33 : 66);
  const p = new Pic(), pad = 12, W = n * ppu + 2 * pad, rh = 44, X = v => pad + v * ppu;
  p.poly([[0, 0], [W, 0], [W, rh], [0, rh]], "#fbfbfb", 1.4);
  const sub = unit === "cm" ? 10 : 4;
  for (let k = 0; k <= n * sub; k++) {
    const v = k / sub, whole = k % sub === 0, half = sub === 10 ? k % 5 === 0 : k % 2 === 0;
    const len = whole ? 15 : half ? 10 : unit === "cm" ? 6 : 7;
    p.line(X(v), 0, X(v), len, whole ? 1.2 : 0.8, "#222");
    if (whole) p.text(X(v), 24, String(v), 11);
  }
  p.text(W / 2, rh - 7, unit === "cm" ? "centimeters" : "inches", 8.5, "#444");
  bars.forEach((bar, i) => {
    const y = -(i + 1) * 22, x0 = X(bar.a), x1 = X(bar.b);
    if (bar.shape) objShape(p, bar.shape, x0, x1, y); else p.poly([[x0, y], [x1, y], [x1, y + 16], [x0, y + 16]], LIGHT, 1.3);
    if (bar.lab) p.text(x0 - 9, y + 8, bar.lab, 12, INK, 700);
    if (guides) { p.line(x1, y + 16, x1, 0, 0.9, "#888", "3 3"); if (bar.a) p.line(x0, y + 16, x0, 0, 0.9, "#888", "3 3"); }
  });
  return p.svg(4);
}
/** A simple object that runs exactly from x0 to x1 inside the 16-pixel band at y (for "how long is it?" items).
 *  Plain line art with gray fills. Kinds: pencil, crayon, marker, straw, nail, key, ribbon, eraser, leaf, clip, chalk. */
const OBJ_NAMES = { pencil: "pencil", crayon: "crayon", marker: "marker", straw: "straw", nail: "nail", key: "key", ribbon: "ribbon", eraser: "eraser", leaf: "leaf", clip: "paper clip", chalk: "piece of chalk" };
function objShape(p, kind, x0, x1, y) {
  const L = x1 - x0, m = y + 8, F = LIGHT;
  p.ext(x0, y).ext(x1, y + 16);
  switch (kind) {
    case "pencil": { const t = Math.min(16, L * 0.22), e = Math.min(9, L * 0.12);
      p.poly([[x0, y + 2], [x0 + e, y + 2], [x0 + e, y + 14], [x0, y + 14]], MID, 1.2);
      p.poly([[x0 + e, y + 2], [x1 - t, y + 2], [x1 - t, y + 14], [x0 + e, y + 14]], F, 1.2);
      p.line(x0 + e, m, x1 - t, m, 0.6, "#999");
      p.poly([[x1 - t, y + 2], [x1, m], [x1 - t, y + 14]], "#fff", 1.2);
      p.poly([[x1 - t * 0.35, m - 2.2], [x1, m], [x1 - t * 0.35, m + 2.2]], INK, 0.8); break; }
    case "crayon": { const t = Math.min(11, L * 0.2);
      p.poly([[x0, y + 2], [x1 - t, y + 2], [x1 - t, y + 14], [x0, y + 14]], F, 1.2);
      [0.25, 0.7].forEach(f => p.line(x0 + (L - t) * f, y + 2, x0 + (L - t) * f, y + 14, 0.8, "#777"));
      p.poly([[x1 - t, y + 3.5], [x1, y + 6.5], [x1, y + 9.5], [x1 - t, y + 12.5]], MID, 1.2); break; }
    case "marker": { const c = Math.min(24, L * 0.3);
      p.poly([[x0, y + 3], [x1 - c, y + 3], [x1 - c, y + 13], [x0, y + 13]], F, 1.2);
      p.path(`M${f1(x1 - c)} ${y + 1} L${f1(x1 - 4)} ${y + 1} Q${f1(x1)} ${y + 1} ${f1(x1)} ${y + 5} L${f1(x1)} ${y + 11} Q${f1(x1)} ${y + 15} ${f1(x1 - 4)} ${y + 15} L${f1(x1 - c)} ${y + 15} Z`, MID, 1.2); break; }
    case "straw": { p.poly([[x0, y + 5], [x1, y + 5], [x1, y + 11], [x0, y + 11]], "#fff", 1.2);
      for (let x = x0 + 6; x < x1 - 3; x += 9) p.line(x, y + 11, x + 4, y + 5, 1.6, "#999"); break; }
    case "nail": { p.poly([[x0, y + 1], [x0 + 3, y + 1], [x0 + 3, y + 15], [x0, y + 15]], MID, 1.1);
      const t = Math.min(9, L * 0.25); p.poly([[x0 + 3, y + 6], [x1 - t, y + 6], [x1, m], [x1 - t, y + 10], [x0 + 3, y + 10]], F, 1.1); break; }
    case "key": { const r = 7; p.add(`<circle cx="${f1(x0 + r)}" cy="${m}" r="${r}" fill="${F}" stroke="${INK}" stroke-width="1.2"/><circle cx="${f1(x0 + r - 2)}" cy="${m}" r="2.2" fill="#fff" stroke="${INK}" stroke-width="0.9"/>`);
      const sx = x0 + 2 * r, w = x1 - sx, tooth = Math.min(4, w / 6);
      p.poly([[sx, y + 6], [x1, y + 6], [x1, y + 12], [x1 - tooth, y + 12], [x1 - tooth, y + 10], [x1 - 2 * tooth, y + 10], [x1 - 2 * tooth, y + 13], [x1 - 3 * tooth, y + 13], [x1 - 3 * tooth, y + 10], [sx, y + 10]], F, 1.1); break; }
    case "ribbon": p.poly([[x0, y + 3], [x1, y + 3], [x1 - 5, m], [x1, y + 13], [x0, y + 13], [x0 + 5, m]], F, 1.2); break;
    case "eraser": p.path(`M${f1(x0 + 3)} ${y + 3} L${f1(x1 - 3)} ${y + 3} Q${f1(x1)} ${y + 3} ${f1(x1)} ${y + 6} L${f1(x1)} ${y + 13} L${f1(x0 + 3)} ${y + 13} Q${f1(x0)} ${y + 13} ${f1(x0)} ${y + 10} L${f1(x0)} ${y + 6} Q${f1(x0)} ${y + 3} ${f1(x0 + 3)} ${y + 3} Z`, F, 1.2); break;
    case "leaf": { const s = Math.min(7, L * 0.2), a = x0 + s;
      p.line(x0, m, a, m, 1.4);
      p.path(`M${f1(a)} ${m} C${f1(a + (x1 - a) * 0.2)} ${y - 4} ${f1(a + (x1 - a) * 0.7)} ${y - 2} ${f1(x1)} ${m} C${f1(a + (x1 - a) * 0.7)} ${y + 18} ${f1(a + (x1 - a) * 0.2)} ${y + 20} ${f1(a)} ${m} Z`, F, 1.2);
      p.line(a, m, x1 - 3, m, 0.8, "#666"); break; }
    case "clip": { const h = 5.5;
      p.path(`M${f1(x1 - 6)} ${f1(m + h)} L${f1(x0 + h)} ${f1(m + h)} A${h} ${h} 0 0 1 ${f1(x0 + h)} ${f1(m - h)} L${f1(x1 - h)} ${f1(m - h)} A${h} ${h} 0 0 1 ${f1(x1 - h)} ${f1(m + h)} L${f1(x1 - h - 2)} ${f1(m + h)}` +
        ` M${f1(x1 - h - 2)} ${f1(m + h)} L${f1(x1 - h - 2)} ${f1(m + h)} M${f1(x0 + h + 5)} ${f1(m + 2.5)} L${f1(x1 - h - 2)} ${f1(m + 2.5)} A2.5 2.5 0 0 0 ${f1(x1 - h - 2)} ${f1(m - 2.5)} L${f1(x0 + h + 2)} ${f1(m - 2.5)}`, "none", 1.4); break; }
    case "chalk": p.path(`M${f1(x0 + 3)} ${y + 4} L${f1(x1 - 3)} ${y + 4} Q${f1(x1)} ${m} ${f1(x1 - 3)} ${y + 12} L${f1(x0 + 3)} ${y + 12} Q${f1(x0)} ${m} ${f1(x0 + 3)} ${y + 4} Z`, "#fff", 1.2); break;
    default: p.poly([[x0, y], [x1, y], [x1, y + 16], [x0, y + 16]], F, 1.3);
  }
}
/** A graduated cylinder: marks every `step`, numbered every `every`, filled to `level`. */
function cylinderSVG({ max, step, every, level, unit = "mL", h = 190, w = 50, fmtL = String }) {
  const p = new Pic(), top = 16, bot = h - 12, Y = v => bot - (bot - top) * v / max;
  p.path(`M0 4 L0 ${h - 4} Q0 ${h} 4 ${h} L${w - 4} ${h} Q${w} ${h} ${w} ${h - 4} L${w} 4`, "none", 1.6);
  p.line(-5, 4, 0, 4, 1.4).line(w, 4, w + 5, 4, 1.4);
  if (level > 0) p.add(`<path d="M1.5 ${f1(Y(level))} L${w - 1.5} ${f1(Y(level))} L${w - 1.5} ${h - 4} Q${w - 1.5} ${h - 1.5} ${w - 4} ${h - 1.5} L4 ${h - 1.5} Q1.5 ${h - 1.5} 1.5 ${h - 4} Z" fill="${LIGHT}" stroke="none"/>`).line(0, Y(level), w, Y(level), 1.4);
  const nTick = Math.round(max / step);
  for (let k = 1; k <= nTick; k++) {
    const v = k * step, big = Math.abs(v / every - Math.round(v / every)) < 1e-9;
    p.line(0, Y(v), big ? 16 : 9, Y(v), big ? 1.3 : 0.9);
    if (big) p.label(-8 - textW(fmtL(v), 11) / 2, Y(v), fmtL(v), 11);
  }
  p.text(w / 2, -6, unit, 11, "#333", 700);
  p.poly([[-10, h + 2], [w + 10, h + 2], [w + 10, h + 9], [-10, h + 9]], "#fff", 1.3);
  return p.svg(4);
}
/** A dial scale: 0 at the left, max at the right, marks every `step`, numbered every `every`. */
function dialSVG({ max, step, every, value, unit = "g", r = 80, fmtL = String }) {
  const p = new Pic(), A = v => 165 - 150 * v / max;
  p.path(`M${-r} 0 A${r} ${r} 0 0 1 ${r} 0 Z`, "#fbfbfb", 1.6).ext(-r, -r).ext(r, 0);
  const nTick = Math.round(max / step), majors = [];
  for (let k = 0; k <= nTick; k++) {
    const v = k * step, big = Math.abs(v / every - Math.round(v / every)) < 1e-9, [x1, y1] = polar(0, 0, r - 4, A(v)), [x2, y2] = polar(0, 0, r - (big ? 16 : 10), A(v));
    p.line(x1, y1, x2, y2, big ? 1.3 : 0.9);
    if (big) majors.push(v);
  }
  // The numbers sit inside the ticks. The font shrinks (11 down to 9) until no two numbers touch.
  const at = (v, f) => { const [x, y] = polar(0, 0, r - 18 - f * 0.9, A(v)); return [x, y, textW(fmtL(v), f)]; };
  const clash = f => majors.some((v, i) => { if (!i) return false; const [x0, y0, w0] = at(majors[i - 1], f), [x1, y1, w1] = at(v, f);
    return Math.abs(x1 - x0) < (w0 + w1) / 2 + 7 && Math.abs(y1 - y0) < f + 2; });
  let fs = 11; while (fs > 9 && clash(fs)) fs -= 0.5;
  const [px, py] = polar(0, 0, r - 12, A(value));
  p.line(0, 0, px, py, 2.4);
  // Numbers are drawn over the pointer with a white outline, so the pointer never hides one.
  for (const v of majors) { const [tx, ty] = at(v, fs), s = fmtL(v); if (/\//.test(s)) p.label(tx, ty, s, fs); else haloText(p, tx, ty, s, fs); }
  p.add(`<circle cx="0" cy="0" r="4" fill="${INK}"/>`);
  p.poly([[-r - 8, 6], [r + 8, 6], [r + 8, 34], [-r - 8, 34]], "#f2f2f2", 1.4);
  p.text(0, 20, unit, 11, "#333");
  return p.svg(4);
}
// ---------------------------------------------------------------- 5.MG.2: grids, right triangles, prisms, polygons
/** A b-by-h rectangle on a grid, cut on its diagonal, with the lower-left right triangle shaded. extra: spare grid cells around it. */
function gridTriSVG({ b, h, cell = 18, rect = true, shade = true, extra = 1, keyShade = false }) {
  const p = new Pic(), e = extra, W = (b + 2 * e) * cell, H = (h + 2 * e) * cell, x0 = e * cell, y0 = e * cell;
  for (let i = 0; i <= b + 2 * e; i++) p.line(i * cell, 0, i * cell, H, 0.7, "#aaa");
  for (let j = 0; j <= h + 2 * e; j++) p.line(0, j * cell, W, j * cell, 0.7, "#aaa");
  const T = [[x0, y0], [x0, y0 + h * cell], [x0 + b * cell, y0 + h * cell]];
  p.poly(T, shade ? (keyShade ? "#f0c8c4" : MID) : "none", 1.8);
  if (rect) p.poly([[x0, y0], [x0 + b * cell, y0], [x0 + b * cell, y0 + h * cell], [x0, y0 + h * cell]], "none", 1.3, INK, "5 4");
  return p.svg(3);
}
/** A right triangle with legs b (across) and h (up), drawn to scale (the short leg is stretched to at least minS pixels).
 *  corner: where the right angle is, "bl" or "br". dashRect: dashed lines finish the rectangle. */
function rightTriSVG({ b, h, bl, hl, corner = "bl", maxW = 190, maxH = 120, minS = 46, dashRect = false }) {
  const s = Math.min(maxW / b, maxH / h), W = Math.max(b * s, minS), H = Math.max(h * s, minS), p = new Pic();
  const cx = corner === "bl" ? 0 : W, ox = corner === "bl" ? W : 0;
  p.poly([[cx, 0], [cx, H], [ox, H]], LIGHT, 1.8);
  if (dashRect) p.poly([[cx, 0], [ox, 0], [ox, H]], "none", 1.2, INK, "5 4").line(cx, 0, ox, 0, 0);
  const q = 10, d = corner === "bl" ? 1 : -1; p.path(`M${f1(cx + d * q)} ${f1(H)} L${f1(cx + d * q)} ${f1(H - q)} L${f1(cx)} ${f1(H - q)}`, "none", 1.1);
  if (bl) p.text(W / 2, H + 13, bl, 12);
  if (hl) p.text(corner === "bl" ? -8 - textW(hl, 12) / 2 : W + 8 + textW(hl, 12) / 2, H / 2, hl, 12);
  return p.svg(4);
}
/** A rectangular prism l long, w deep, h tall, drawn at a slant. cubes: draw the unit cubes. labels: {l, w, h} text. */
function prismSVG({ l, w, h, u = 22, cubes = true, labels = null, shade = true, maxW = 230, maxH = 170 }) {
  const dx = 0.6, dy = 0.48, lab = labels ? 40 : 0;
  u = Math.min(u, (maxW - lab) / (l + w * dx), (maxH - lab / 2) / (h + w * dy));
  const p = new Pic(), L = l * u, Hh = h * u, ox = w * u * dx, oy = w * u * dy;
  const F = [[0, oy], [L, oy], [L, oy + Hh], [0, oy + Hh]], Tp = [[0, oy], [ox, 0], [L + ox, 0], [L, oy]], S = [[L, oy], [L + ox, 0], [L + ox, Hh], [L, oy + Hh]];
  p.poly(Tp, shade ? "#eeeeee" : "#fff", 1.6).poly(S, shade ? MID : "#fff", 1.6).poly(F, "#fff", 1.6);
  if (cubes) {
    for (let i = 1; i < l; i++) { p.line(i * u, oy, i * u, oy + Hh, 0.9); p.line(i * u, oy, i * u + ox, 0, 0.9); }
    for (let j = 1; j < h; j++) { p.line(0, oy + j * u, L, oy + j * u, 0.9); p.line(L, oy + j * u, L + ox, j * u, 0.9); }
    for (let k = 1; k < w; k++) { const kx = k * u * dx, ky = oy - k * u * dy; p.line(kx, ky, L + kx, ky, 0.9); p.line(L + kx, ky, L + kx, ky + Hh, 0.9); }
  }
  if (labels) {
    if (labels.l) p.text(L / 2, oy + Hh + 13, labels.l, 12);
    if (labels.h) p.text(-8 - textW(labels.h, 12) / 2, oy + Hh / 2, labels.h, 12);
    if (labels.w) p.text(L + ox / 2 + 8 + textW(labels.w, 12) / 2, oy + Hh - oy / 2 + 4, labels.w, 12);
  }
  return p.svg(4);
}
/** The side lengths of a shape, in order around it. */
function polySides(shape, dims) {
  if (shape === "rect") { const [a, b] = dims; return [a, b, a, b]; }
  if (shape === "square") { const [s] = dims; return [s, s, s, s]; }
  if (shape === "tri") return dims.slice();
  if (shape === "house") { const [bw, wall, roof] = dims; return [bw, wall, roof, roof, wall]; }
  if (shape === "hex") { const [s] = dims; return [s, s, s, s, s, s]; }
  if (shape === "lshape") { const [a, b, c, d] = dims; return [a - c, d, c, b - d, a, b]; }
}
/** A polygon with every side labeled, drawn to scale. shapes: rect [l, w], square [s], tri [base, right, left],
 *  house [base, wall, roof], hex [side]. */
function polySVG(shape, dims, unit, maxW = 210, maxH = 130) {
  let P, labs;
  if (shape === "rect" || shape === "square") { const [a, b] = shape === "square" ? [dims[0], dims[0]] : dims; P = [[0, 0], [a, 0], [a, b], [0, b]]; labs = [a, b, a, b]; }
  else if (shape === "tri") { const [a, bR, cL] = dims, x = (a * a + cL * cL - bR * bR) / (2 * a), y = Math.sqrt(Math.max(0, cL * cL - x * x)); P = [[0, y], [x, 0], [a, y]]; labs = [cL, bR, a]; }
  else if (shape === "house") { const [bw, wall, roof] = dims, rise = Math.sqrt(Math.max(1, roof * roof - bw * bw / 4)); P = [[0, rise], [bw / 2, 0], [bw, rise], [bw, rise + wall], [0, rise + wall]]; labs = [roof, roof, wall, bw, wall]; }
  else if (shape === "hex") { const [s] = dims; P = [0, 1, 2, 3, 4, 5].map(k => [s + s * Math.cos((k * 60 + 180) * RAD), s * Math.sin(60 * RAD) - s * Math.sin((k * 60 + 180) * RAD)]); labs = [s, s, s, s, s, s]; }
  const xs = P.map(q => q[0]), ys = P.map(q => q[1]), sc = Math.min(maxW / (Math.max(...xs) - Math.min(...xs)), maxH / (Math.max(...ys) - Math.min(...ys)));
  const Q = P.map(([x, y]) => [x * sc, y * sc]), p = new Pic(), cx = Q.reduce((t, q) => t + q[0], 0) / Q.length, cy = Q.reduce((t, q) => t + q[1], 0) / Q.length;
  p.poly(Q, LIGHT, 1.8);
  Q.forEach((a, i) => {
    const b = Q[(i + 1) % Q.length], mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, len = Math.hypot(b[0] - a[0], b[1] - a[1]); let nx = -(b[1] - a[1]) / len, ny = (b[0] - a[0]) / len;
    if ((mx - cx) * nx + (my - cy) * ny < 0) { nx = -nx; ny = -ny; }
    const t = `${labs[i]} ${unit}`, off = 9 + (Math.abs(nx) > 0.5 ? textW(t, 11.5) / 2 : 4);
    p.text(mx + nx * off, my + ny * off, t, 11.5);
  });
  return p.svg(5);
}
// ---------------------------------------------------------------- 5.MG.3: angles, protractor, triangles, lines
/** An angle: vertex, two rays with arrowheads, the first ray at `rot` degrees, the second `deg` further counterclockwise.
 *  mark: "box" for a right angle, "arc" for others, "" for none. label: text inside the angle. */
function angleSVG({ deg, rot = 0, len = 74, mark = "auto", label = null, labelColor = INK, dot = true }) {
  const p = new Pic(), a1 = rot, a2 = rot + deg;
  p.ext(0, 0, 6);
  for (const a of [a1, a2]) { const [x, y] = polar(0, 0, len, a); p.line(0, 0, x, y, 1.8); arrow(p, x, y, a); }
  const m = mark === "auto" ? (deg === 90 ? "box" : "arc") : mark;
  if (m === "box") rbox(p, 0, 0, a1, a2, 12);
  else if (m === "arc") arcPath(p, 0, 0, deg >= 150 ? 16 : 20, a1, a2);
  if (label) { const [lx, ly] = polar(0, 0, deg >= 150 ? 34 : deg < 35 ? 48 : 38, a1 + deg / 2); p.text(lx, ly, label, 13, labelColor, labelColor === INK ? 400 : 700); }
  if (dot) p.add(`<circle cx="0" cy="0" r="2.6" fill="${INK}"/>`);
  return p.svg(6);
}
function arrow(p, x, y, a, w = 1.6) { const [l1x, l1y] = polar(x, y, 8, a + 155), [l2x, l2y] = polar(x, y, 8, a - 155); p.path(`M${f1(l1x)} ${f1(l1y)} L${f1(x)} ${f1(y)} L${f1(l2x)} ${f1(l2y)}`, "none", w); }
function arcPath(p, cx, cy, r, a1, a2, color = INK, w = 1.2, dash = "") {
  const [x1, y1] = polar(cx, cy, r, a1), [x2, y2] = polar(cx, cy, r, a2), large = a2 - a1 > 180 ? 1 : 0;
  p.ext(x1, y1).ext(x2, y2); return p.add(`<path d="M${f1(x1)} ${f1(y1)} A${r} ${r} 0 ${large} 0 ${f1(x2)} ${f1(y2)}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ""} stroke-linecap="round"/>`);
}
/** A filled wedge (pie slice) from a1 to a2 (degrees, counterclockwise). */
function wedge(p, cx, cy, r, a1, a2, fill) {
  const [x1, y1] = polar(cx, cy, r, a1), [x2, y2] = polar(cx, cy, r, a2), large = a2 - a1 > 180 ? 1 : 0;
  p.ext(x1, y1).ext(x2, y2); return p.add(`<path d="M${f1(cx)} ${f1(cy)} L${f1(x1)} ${f1(y1)} A${r} ${r} 0 ${large} 0 ${f1(x2)} ${f1(y2)} Z" fill="${fill}" stroke="${INK}" stroke-width="0.9"/>`);
}
/** The small square that marks a right angle between directions a1 and a2 at (cx, cy). */
function rbox(p, cx, cy, a1, a2, q = 11, color = INK, w = 1.2) {
  const [x1, y1] = polar(cx, cy, q, a1), [x2, y2] = polar(cx, cy, q, a2), [x3, y3] = polar(cx, cy, q * Math.SQRT2, (a1 + a2) / 2);
  return p.path(`M${f1(x1)} ${f1(y1)} L${f1(x3)} ${f1(y3)} L${f1(x2)} ${f1(y2)}`, "none", w, color);
}
/** Text with a white outline, so it stays readable where a line crosses it. */
function haloText(p, x, y, s, size, color = INK, weight = 400) {
  const w = textW(s, size); p.ext(x - w / 2, y - size * 0.6).ext(x + w / 2, y + size * 0.6);
  return p.add(`<text x="${f1(x)}" y="${f1(y + size * 0.35)}" text-anchor="middle" font-size="${size}" fill="${color}" font-weight="${weight}" stroke="#fff" stroke-width="3" stroke-linejoin="round" paint-order="stroke">${s}</text>`);
}
/** A protractor laid over an angle. open "right": one ray points right (0 is at the right);
 *  open "left": one ray points left (0 is at the left). scales "one": only the scale that starts at 0 on the
 *  bottom ray; "both": the two usual scales (outer: 0 at the left, inner: 0 at the right). step: tick spacing. */
function protractorSVG({ deg, open = "right", R = 126, scales = "both", step = 1, rayLen = null, keyMark = false, every = 10 }) {
  const p = new Pic(), L = rayLen || R + 26;
  p.path(`M${-R} 0 A${R} ${R} 0 0 1 ${R} 0 Z`, "#fbfbfb", 1.4).ext(-R, -R).ext(R, 0);
  arcPath(p, 0, 0, R - 48, 0, 180, "#999", 0.8);
  for (let a = 0; a <= 180; a += step) {
    const len = a % 10 === 0 ? 12 : a % 5 === 0 ? 8 : 4, [x1, y1] = polar(0, 0, R, a), [x2, y2] = polar(0, 0, R - len, a);
    p.line(x1, y1, x2, y2, a % 10 === 0 ? 1.1 : 0.6, "#333");
  }
  p.line(-R, 0, R, 0, 1.2, "#333");
  const a1 = open === "right" ? 0 : 180, a2 = open === "right" ? deg : 180 - deg;
  for (const a of [a1, a2]) { const [x, y] = polar(0, 0, L, a); p.line(0, 0, x, y, 2); arrow(p, x, y, a, 2); }
  for (let a = 0; a <= 180; a += every) {
    const aa = a === 0 ? 4 : a === 180 ? 176 : a;
    if (scales === "one") { const [x, y] = polar(0, 0, R - 23, aa); haloText(p, x, y, String(open === "right" ? a : 180 - a), R < 110 ? 8.5 : 9.5, INK, 700); }
    else { const [ox, oy] = polar(0, 0, R - 21, aa), [ix, iy] = polar(0, 0, R - 36, aa); haloText(p, ox, oy, String(180 - a), 9.5, INK, 700); haloText(p, ix, iy, String(a), 9, "#333"); }
  }
  p.add(`<circle cx="0" cy="0" r="2.6" fill="${INK}"/>`);
  if (keyMark) { const [kx, ky] = polar(0, 0, R + 5, a2); p.add(`<circle cx="${f1(kx)}" cy="${f1(ky)}" r="6" fill="none" stroke="${KEYC}" stroke-width="2.2"/>`); }
  return p.svg(4);
}
/** The three angles [A, B, C] of a triangle with sides AB = s0, BC = s1, CA = s2. */
function triAngles(s0, s1, s2) {
  const A = Math.acos((s0 * s0 + s2 * s2 - s1 * s1) / (2 * s0 * s2)) / RAD, B = Math.acos((s0 * s0 + s1 * s1 - s2 * s2) / (2 * s0 * s1)) / RAD;
  return [A, B, 180 - A - B];
}
/** A triangle from its angles at the bottom left (A), bottom right (B), and top (C). Options:
 *  angLab: [a, b, c] text at each corner (null to skip); sideLab: [AB, BC, CA] text (null to skip);
 *  ticks: [n, n, n] tick marks on [AB, BC, CA]; box: put a right-angle box on any 90° corner;
 *  arcs: small arcs at the labeled non-right corners; vlab: vertex letters [A, B, C];
 *  markColor: color of the ticks and boxes (red on a key where the student draws them); rot: turn it; flip: mirror it. */
function triangleSVG({ A, B, C = 180 - A - B, angLab = [null, null, null], sideLab = [null, null, null], ticks = [0, 0, 0], box = true, arcs = true,
  maxW = 200, maxH = 130, rot = 0, flip = false, labColor = [INK, INK, INK], sideColor = [INK, INK, INK], vlab = null, markColor = INK, fill = LIGHT, fs = 12 }) {
  const base = 100, AC = base * Math.sin(B * RAD) / Math.sin(C * RAD);
  let P = [[0, 0], [base, 0], [AC * Math.cos(A * RAD), AC * Math.sin(A * RAD)]];       // math coordinates, y up
  if (rot) P = P.map(([x, y]) => [x * Math.cos(rot * RAD) - y * Math.sin(rot * RAD), x * Math.sin(rot * RAD) + y * Math.cos(rot * RAD)]);
  if (flip) P = P.map(([x, y]) => [-x, y]);
  const xs = P.map(q => q[0]), ys = P.map(q => q[1]), s = Math.min(maxW / (Math.max(...xs) - Math.min(...xs)), maxH / (Math.max(...ys) - Math.min(...ys)));
  const Q = P.map(([x, y]) => [x * s, -y * s]), ang = [A, B, C], p = new Pic();
  p.poly(Q, fill, 1.8);
  const cx = (Q[0][0] + Q[1][0] + Q[2][0]) / 3, cy = (Q[0][1] + Q[1][1] + Q[2][1]) / 3;
  const dirTo = (from, to) => Math.atan2(-(to[1] - from[1]), to[0] - from[0]) / RAD;
  Q.forEach((V, i) => {
    const n1 = Q[(i + 1) % 3], n2 = Q[(i + 2) % 3]; const d1 = dirTo(V, n1), d2 = dirTo(V, n2);
    let lo = Math.min(d1, d2), hi = Math.max(d1, d2); if (hi - lo > 180) { [lo, hi] = [hi, lo + 360]; }
    const right = Math.abs(ang[i] - 90) < 1e-6;
    if (box && right) rbox(p, V[0], V[1], lo, hi, 11, markColor, markColor === INK ? 1.2 : 2);
    else if (arcs && angLab[i]) arcPath(p, V[0], V[1], ang[i] > 100 ? 11 : 15, lo, hi);
    if (angLab[i]) { const side = Math.min(Math.hypot(n1[0] - V[0], n1[1] - V[1]), Math.hypot(n2[0] - V[0], n2[1] - V[1])), r = Math.max(18, Math.min(ang[i] < 40 ? 38 : ang[i] > 100 ? 27 : 30, side * 0.4)), [lx, ly] = polar(V[0], V[1], r, (lo + hi) / 2); p.text(lx, ly, angLab[i], fs, labColor[i], labColor[i] === INK ? 400 : 700); }
    if (vlab && vlab[i]) { const dx = V[0] - cx, dy = V[1] - cy, d = Math.hypot(dx, dy); p.text(V[0] + dx / d * 13, V[1] + dy / d * 13, vlab[i], 13, INK, 700); }
  });
  [[0, 1], [1, 2], [2, 0]].forEach(([i, j], k) => {
    const a = Q[i], b = Q[j], mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, L = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L;
    let nx = -uy, ny = ux; if ((mx - cx) * nx + (my - cy) * ny < 0) { nx = -nx; ny = -ny; }
    for (let t = 0; t < ticks[k]; t++) { const o = (t - (ticks[k] - 1) / 2) * 5, tx = mx + ux * o, ty = my + uy * o; p.line(tx - nx * 6, ty - ny * 6, tx + nx * 6, ty + ny * 6, markColor === INK ? 1.4 : 2, markColor); }
    if (sideLab[k]) { const off = 10 + (ticks[k] ? 7 : 0) + (Math.abs(nx) > 0.6 ? textW(sideLab[k], fs) / 2 : 5) * (0.55 + 0.45 * Math.max(Math.abs(nx), Math.abs(ny))); p.text(mx + nx * off, my + ny * off, sideLab[k], fs, sideColor[k], sideColor[k] === INK ? 400 : 700); }
  });
  return p.svg(5);
}
/** Angles that share a vertex. parts: the angle sizes, counterclockwise from the first ray (at rot).
 *  kind "line": a straight line through the vertex; "right": two rays 90° apart with a corner box; "open": just the rays.
 *  labels: one per part (text, or null). whole: a label for the whole angle, on a dashed arc outside the parts. */
function splitSVG({ parts, kind = "line", labels = [], len = 92, labColor = [], boxRight = true, whole = null, wholeColor = INK, rot = 0, rightParts = [] }) {
  const p = new Pic(), tot = parts.reduce((t, x) => t + x, 0);
  let a = rot; const rays = [rot]; parts.forEach(x => { a += x; rays.push(a); });
  if (kind === "line") { const [x1, y1] = polar(0, 0, len, rot), [x2, y2] = polar(0, 0, len, rot + 180); p.line(x2, y2, x1, y1, 1.8); arrow(p, x1, y1, rot); arrow(p, x2, y2, rot + 180); }
  rays.forEach((r, i) => { if (kind === "line" && (i === 0 || i === rays.length - 1)) return; const [x, y] = polar(0, 0, len, r); p.line(0, 0, x, y, 1.8); arrow(p, x, y, r); });
  if (kind === "right" && boxRight) rbox(p, 0, 0, rot, rot + 90, 9, INK, 1.1);
  parts.forEach((x, i) => {
    const r = 22 + (i % 2) * 7, lo = rays[i], hi = rays[i + 1];
    if (rightParts.includes(i)) rbox(p, 0, 0, lo, hi, 11, INK, 1.2);
    else if (!(kind === "right" && parts.length === 1)) arcPath(p, 0, 0, r, lo, hi, "#444", 1);
    if (labels[i]) { const rr = x < 25 ? 70 : x < 40 ? 58 : 48, [lx, ly] = polar(0, 0, rr, (lo + hi) / 2); p.text(lx, ly, labels[i], 13, labColor[i] || INK, labColor[i] && labColor[i] !== INK ? 700 : 400); }
  });
  if (whole) {
    const R = len + 10; arcPath(p, 0, 0, R, rot, rot + tot, "#555", 1.1, "4 3");
    let mid = rot + tot / 2; const inner = rays.slice(1, -1); for (const r of inner) if (Math.abs(mid - r) < 9) mid = r + (mid >= r ? 9 : -9);
    const [lx, ly] = polar(0, 0, R + 16, mid); p.text(lx, ly, whole, 13, wholeColor, wholeColor !== INK ? 700 : 600);
  }
  p.add(`<circle cx="0" cy="0" r="2.6" fill="${INK}"/>`).ext(0, 6);
  return p.svg(6);
}
/** A clock face at h o'clock (the hour hand on h, the minute hand on 12). */
function clockSVG(h, r = 44) {
  const p = new Pic();
  p.add(`<circle cx="0" cy="0" r="${r}" fill="#fff" stroke="${INK}" stroke-width="1.8"/>`).ext(0, 0, r + 2);
  for (let k = 1; k <= 12; k++) { const a = 90 - 30 * k, [x1, y1] = polar(0, 0, r, a), [x2, y2] = polar(0, 0, r - 5, a); p.line(x1, y1, x2, y2, 1.2); }
  const [hx, hy] = polar(0, 0, r * 0.48, 90 - 30 * h), [mx, my] = polar(0, 0, r * 0.62, 90);
  p.line(0, 0, mx, my, 2.2); p.line(0, 0, hx, hy, 3.6);
  for (let k = 1; k <= 12; k++) { const [tx, ty] = polar(0, 0, r - 13, 90 - 30 * k); haloText(p, tx, ty, String(k), 10); }
  p.add(`<circle cx="0" cy="0" r="3" fill="${INK}"/>`);
  return p.svg(3);
}
/** The torn-corners model: a triangle with its three corners shaded, and the same three corners side by side on a line. */
function tornSVG(A, B, labels = ["1", "2", "3"]) {
  const C = 180 - A - B, fills = ["#d9d9d9", "#a9a9a9", "#efefef"], p = new Pic(), base = 120, AC = base * Math.sin(B * RAD) / Math.sin(C * RAD);
  const Q = [[0, 0], [base, 0], [AC * Math.cos(A * RAD), -AC * Math.sin(A * RAD)]];
  p.poly(Q, "#fff", 1.6);
  const dir = (f, t) => Math.atan2(-(t[1] - f[1]), t[0] - f[0]) / RAD;
  const spans = [[0, A], [180 - B, 180], [dir(Q[2], Q[0]), dir(Q[2], Q[1])]];
  Q.forEach((V, i) => { const [lo, hi] = spans[i]; wedge(p, V[0], V[1], 24, lo, hi, fills[i]); const [lx, ly] = polar(V[0], V[1], 15, (lo + hi) / 2); p.text(lx, ly, labels[i], 11, INK, 700); });
  // arrow to the line model
  const ox = base + 70; p.line(base + 18, -22, base + 48, -22, 1.4); arrow(p, base + 48, -22, 0, 1.4);
  const vx = ox + 58; p.line(vx - 62, 0, vx + 62, 0, 1.6);
  [[0, A], [A, A + B], [A + B, 180]].forEach(([lo, hi], i) => { wedge(p, vx, 0, 44, lo, hi, fills[i]); const [lx, ly] = polar(vx, 0, 30, (lo + hi) / 2); p.text(lx, ly, labels[i], 11, INK, 700); });
  p.add(`<circle cx="${vx}" cy="0" r="2.4" fill="${INK}"/>`);
  p.text(vx, 14, "a straight line: 180°", 10.5);
  return p.svg(4);
}
/** A two-circle Venn diagram inside a box. lab: [left, right]; put: {L: [], B: [], R: [], O: []} letters to show (key). */
function vennSVG(lab, put = null, w = 420, h = 178) {
  const p = new Pic(), r = 70, c1 = w / 2 - 52, c2 = w / 2 + 52, cy = h / 2 + 12;
  p.add(`<rect x="0" y="0" width="${w}" height="${h}" fill="#fff" stroke="${INK}" stroke-width="1.4" rx="8"/>`).ext(0, 0).ext(w, h);
  p.add(`<circle cx="${c1}" cy="${cy}" r="${r}" fill="none" stroke="${INK}" stroke-width="1.6"/><circle cx="${c2}" cy="${cy}" r="${r}" fill="none" stroke="${INK}" stroke-width="1.6"/>`);
  p.text(c1 - 34, cy - r - 9, lab[0], 11.5, INK, 700); p.text(c2 + 34, cy - r - 9, lab[1], 11.5, INK, 700);
  p.text(w - 34, h - 12, "neither", 10.5, "#444");
  if (put) {
    const spots = { L: [c1 - 40, cy], B: [w / 2, cy], R: [c2 + 40, cy], O: [34, h - 40] };
    for (const [k, arr] of Object.entries(put)) {
      const [x, y] = spots[k], n = arr.length;
      arr.forEach((t, i) => p.text(x + (k === "O" ? i * 18 : 0), k === "O" ? y : y + (i - (n - 1) / 2) * 22, t, 16, KEYC, 700));
    }
  }
  return p.svg(2);
}
// ---------------------------------------------------------------- tool pictures (5.MG.3.e)
/** A picture of a tool. v (optional) changes how it is drawn: protractor and straightedge {t: tilt in degrees};
 *  angle ruler {a: how far it is opened}; tablet {a: the angle on the screen}. */
function toolSVG(kind, w = 120, v = {}) {
  const p = new Pic();
  if (kind === "protractor") {
    const R = w / 2, t = v.t || 0, [sx, sy] = polar(0, 0, R, t), [ex, ey] = polar(0, 0, R, 180 + t);
    p.path(`M${f1(sx)} ${f1(sy)} A${R} ${R} 0 0 0 ${f1(ex)} ${f1(ey)} Z`, "#f6f6f6", 1.5);
    for (let a = 0; a <= 180; a += 5) { const [x1, y1] = polar(0, 0, R, a + t), [x2, y2] = polar(0, 0, R - (a % 30 === 0 ? 10 : a % 10 === 0 ? 6 : 4), a + t); p.ext(x1, y1).line(x1, y1, x2, y2, a % 10 === 0 ? 0.9 : 0.6); }
    arcPath(p, 0, 0, R * 0.55, t, 180 + t, "#888", 0.8); p.add(`<circle cx="0" cy="0" r="2.5" fill="${INK}"/>`).ext(sx, sy).ext(ex, ey);
  } else if (kind === "straightedge") {
    const t = v.t || 0, L = t === 90 ? w * 0.6 : w, pts = [[0, 0], [L, 0], [L, 22], [0, 22]].map(([x, y]) => { const r = Math.hypot(x, y), a0 = Math.atan2(-y, x) * 180 / Math.PI; return polar(0, 0, r, a0 + t); });
    p.poly(pts, "#f6f6f6", 1.5);
  } else if (kind === "ruler") {
    p.poly([[0, 0], [w, 0], [w, 22], [0, 22]], "#f6f6f6", 1.5);
    for (let i = 1; i < 12; i++) p.line(i * w / 12, 0, i * w / 12, i % 3 === 0 ? 9 : 5, 0.9);
  } else if (kind === "angleruler") {
    const L = w * 0.85, A = v.a || 40; p.poly([[0, -5], [L, -5], [L, 5], [0, 5]], "#f6f6f6", 1.4);
    const [x, y] = polar(0, 0, L, A), [ox, oy] = polar(0, 0, 5, A + 90); p.poly([[ox, oy], [x + ox, y + oy], [x - ox, y - oy], [-ox, -oy]], "#f6f6f6", 1.4);
    arcPath(p, 0, 0, 30, 0, A, "#555", 1); for (let a = 0; a <= A; a += 10) { const [a1x, a1y] = polar(0, 0, 30, a), [a2x, a2y] = polar(0, 0, 35, a); p.line(a1x, a1y, a2x, a2y, 0.8); }
    p.add(`<circle cx="0" cy="0" r="4" fill="#fff" stroke="${INK}" stroke-width="1.4"/>`);
  } else if (kind === "tablet") {
    const A = v.a || 50, W = w * 0.72, Ht = w * 0.52;
    p.poly([[0, 0], [W, 0], [W, Ht], [0, Ht]], "#f6f6f6", 1.6);
    p.poly([[6, 6], [W - 6, 6], [W - 6, Ht - 12], [6, Ht - 12]], "#fff", 1);
    const vx = A > 90 ? W / 2 : 16, vy = Ht - 20, ray = A > 90 ? 30 : 36; p.line(vx, vy, Math.min(W - 10, vx + 44), vy, 1.2); const [x, y] = polar(vx, vy, ray, A); p.line(vx, vy, x, y, 1.2); arcPath(p, vx, vy, 11, 0, A, INK, 1);
    const [lx, ly] = polar(vx, vy, 22, A / 2); p.text(A > 90 ? lx : vx + 36, A > 90 ? ly - 6 : vy - 18, `${A}°`, 9.5);
    p.add(`<circle cx="${f1(W / 2)}" cy="${f1(Ht - 6)}" r="2" fill="#999"/>`);
  }
  return p.svg(3);
}

// ============================================================================================
// 5.MG.1 — length, mass, and liquid volume in metric units (codes 28–31).
//   a: choose the most appropriate unit (length mm, cm, m, km; mass g, kg; liquid volume mL, L)
//   b: estimate and measure (length mm, cm, m; mass g, kg; liquid volume mL, L)
//   c: given the equivalent of one unit, convert within the metric system
// Teacher decision (October 2026): every sheet also has a U.S. customary part, which is outside the
// Grade 5 SOL. Customary units used: inch, foot, mile (and yard in conversions); ounce, pound; cup,
// gallon (and pint, quart in conversions).
// ============================================================================================

// ---------------------------------------------------------------- units
// size: how many base units (mm, g, mL; inch, ounce, cup) one unit holds
/** An answer line. A line whose answer is a stacked fraction is taller on both pages, so the fraction fits above the line. */
const mblank = (k, html = "", size = "") => blank(k, html, /class="fr/.test(html) ? (size + " frl").trim() : size);
const MU = {
  mm: { size: 1, name: "millimeters", one: "millimeter", kind: "length", sys: "m" }, cm: { size: 10, name: "centimeters", one: "centimeter", kind: "length", sys: "m" },
  m: { size: 1000, name: "meters", one: "meter", kind: "length", sys: "m" }, km: { size: 1e6, name: "kilometers", one: "kilometer", kind: "length", sys: "m" },
  g: { size: 1, name: "grams", one: "gram", kind: "mass", sys: "m" }, kg: { size: 1000, name: "kilograms", one: "kilogram", kind: "mass", sys: "m" },
  mL: { size: 1, name: "milliliters", one: "milliliter", kind: "volume", sys: "m" }, L: { size: 1000, name: "liters", one: "liter", kind: "volume", sys: "m" },
  in: { size: 1, name: "inches", one: "inch", kind: "length", sys: "c" }, ft: { size: 12, name: "feet", one: "foot", kind: "length", sys: "c" },
  yd: { size: 36, name: "yards", one: "yard", kind: "length", sys: "c" }, mi: { size: 63360, name: "miles", one: "mile", kind: "length", sys: "c" },
  oz: { size: 1, name: "ounces", one: "ounce", kind: "mass", sys: "c" }, lb: { size: 16, name: "pounds", one: "pound", kind: "mass", sys: "c" },
  c: { size: 1, name: "cups", one: "cup", kind: "volume", sys: "c" }, pt: { size: 2, name: "pints", one: "pint", kind: "volume", sys: "c" },
  qt: { size: 4, name: "quarts", one: "quart", kind: "volume", sys: "c" }, gal: { size: 16, name: "gallons", one: "gallon", kind: "volume", sys: "c" },
};
const KIND_WORD = { length: "length", mass: "mass", volume: "liquid volume" };
// the units a student chooses from (yard, pint, and quart appear only in conversions, so feet and yards never compete)
const CHOOSE = { m: { length: ["mm", "cm", "m", "km"], mass: ["g", "kg"], volume: ["mL", "L"] }, c: { length: ["in", "ft", "mi"], mass: ["oz", "lb"], volume: ["c", "gal"] } };
const uname = (u, n = 2) => (n === 1 ? MU[u].one : MU[u].name);
/** The best unit: the largest unit in the list that the amount fills at least once. */
const bestUnit = (v, list) => list.slice().sort((a, b) => MU[b].size - MU[a].size).find(u => v / MU[u].size >= 1) || list.slice().sort((a, b) => MU[a].size - MU[b].size)[0];

// ---------------------------------------------------------------- things to measure
// m: typical amount in mm, g, or mL; c: in inches, ounces, or cups (null: no sensible customary unit in our list).
// Rows: [id, what is measured, kind, metric amount, customary amount]. Objects without a clear best unit are left out
// automatically (clearObj), so an amount near a unit boundary only shrinks the pool for that system.
const MOBJ = [
  // length, best unit millimeters
  ["ant", "the length of an ant", "length", 5, null], ["rice", "the length of a grain of rice", "length", 6, null], ["coin", "the thickness of a coin", "length", 2, null],
  ["ladybug", "the length of a ladybug", "length", 7, null], ["card", "the thickness of a library card", "length", 1, null], ["flea", "the length of a flea", "length", 2, null],
  ["sesame", "the length of a sesame seed", "length", 3, null], ["nailt", "the thickness of a fingernail", "length", 1, null], ["mosquito", "the length of a mosquito", "length", 6, null],
  ["button", "the thickness of a button", "length", 3, null], ["cardboard", "the thickness of a piece of cardboard", "length", 4, null], ["appleseed", "the length of an apple seed", "length", 8, null],
  ["cheese", "the thickness of a slice of cheese", "length", 2, null], ["point", "the width of a pencil point", "length", 1, null],
  // length, best unit centimeters
  ["pencil", "the length of a new pencil", "length", 190, 7], ["book", "the width of a math book", "length", 220, 9], ["shoe", "the length of a sneaker", "length", 260, 10],
  ["spoon", "the length of a spoon", "length", 150, 6], ["crayon", "the length of a crayon", "length", 90, 3.5], ["clipl", "the length of a paper clip", "length", 30, 1],
  ["eraser", "the length of an eraser", "length", 50, 2], ["key", "the length of a key", "length", 60, 2.5], ["brush", "the length of a toothbrush", "length", 180, 7],
  ["bananal", "the length of a banana", "length", 180, 7], ["fork", "the length of a fork", "length", 180, 7], ["bill", "the length of a dollar bill", "length", 156, 6],
  ["stapler", "the length of a stapler", "length", 150, 6], ["phone", "the length of a cell phone", "length", 150, 6], ["gluel", "the length of a glue stick", "length", 90, 3.5],
  ["hand", "the length of your hand", "length", 150, 6], ["carrot", "the length of a carrot", "length", 200, 8], ["leafl", "the length of a leaf", "length", 80, 3],
  ["soapl", "the length of a bar of soap", "length", 90, 3.5], ["paper", "the length of a sheet of paper", "length", 280, 11], ["pillow", "the length of a pillow", "length", 600, 24],
  ["bat", "the length of a baseball bat", "length", 840, 33], ["goldfish", "the length of a goldfish", "length", 60, 2.5], ["hotdog", "the length of a hot dog", "length", 150, 6],
  ["candle", "the height of a candle", "length", 200, 8], ["bottleh", "the height of a water bottle", "length", 220, 9], ["marker", "the length of a marker", "length", 130, 5],
  ["butterfly", "the width of a butterfly's wings", "length", 70, 3], ["envelope", "the length of an envelope", "length", 240, 9.5], ["domino", "the length of a domino", "length", 50, 2],
  ["stamp", "the width of a postage stamp", "length", 25, 1], ["mug", "the height of a mug", "length", 100, 4], ["keyboard", "the width of a keyboard", "length", 450, 18],
  ["seat", "the height of a chair seat", "length", 450, 18], ["cereal", "the height of a cereal box", "length", 300, 12],
  // length, best unit meters
  ["door", "the height of a door", "length", 2000, 80], ["room", "the length of a classroom", "length", 10000, 360], ["bus", "the length of a school bus", "length", 12000, 480],
  ["pool", "the length of a swimming pool", "length", 25000, 900], ["field", "the length of a soccer field", "length", 100000, 3600], ["flagpole", "the height of a flagpole", "length", 9000, 360],
  ["tree", "the height of a tall tree", "length", 15000, 600], ["house", "the height of a house", "length", 8000, 300], ["whale", "the length of a blue whale", "length", 25000, 1000],
  ["giraffe", "the height of a giraffe", "length", 5000, 200], ["hall", "the length of a school hallway", "length", 50000, 2000], ["court", "the length of a basketball court", "length", 28000, 1100],
  ["rope", "the length of a jump rope", "length", 2500, 96], ["hose", "the length of a garden hose", "length", 15000, 600], ["lane", "the length of a bowling lane", "length", 18000, 720],
  ["kitchen", "the length of a kitchen", "length", 4000, 144], ["car", "the length of a car", "length", 4000, 160], ["traincar", "the length of a train car", "length", 20000, 800],
  ["sailboat", "the length of a sailboat", "length", 8000, 300], ["fence", "the length of a fence around a yard", "length", 30000, 1200], ["tower", "the height of a tall building", "length", 200000, 7900],
  ["bridge", "the length of a bridge", "length", 400000, 15700], ["block", "the length of a city block", "length", 80000, 3150], ["slide", "the length of a playground slide", "length", 3000, 120],
  ["sofa", "the length of a sofa", "length", 2000, 84], ["bed", "the length of a bed", "length", 2000, 78], ["trex", "the length of a T. rex skeleton", "length", 12000, 480],
  ["track", "the distance around a running track", "length", 400000, 15750], ["gym", "the length of a school gym", "length", 30000, 1200], ["lot", "the length of a parking lot", "length", 60000, 2400],
  ["ladder", "the height of a ladder", "length", 3000, 120], ["plane", "the length of an airplane", "length", 70000, 2700],
  // length, best unit kilometers
  ["trip", "the distance between two towns", "length", 40e6, 1584000], ["race", "the length of a long bike race", "length", 100e6, 3960000], ["river", "the length of a long river", "length", 500e6, 19800000],
  ["marathon", "the length of a marathon", "length", 42e6, 1650000], ["beach", "the drive to the beach", "length", 80e6, 3168000], ["trainride", "a long train ride", "length", 300e6, 11880000],
  ["trail", "the length of a hiking trail", "length", 12e6, 475000], ["highway", "a highway across a state", "length", 400e6, 15840000], ["flight", "an airplane flight", "length", 1000e6, 39600000],
  ["city", "the drive to a big city", "length", 60e6, 2376000], ["busride", "a long bus ride", "length", 150e6, 5940000], ["lake", "the distance around a large lake", "length", 30e6, 1188000],
  ["roadtrip", "a road trip across the country", "length", 4000e6, 158400000], ["walk", "a long walk on the beach", "length", 5e6, 198000], ["citywide", "the width of a city", "length", 15e6, 594000],
  // mass, best unit grams
  ["clip", "the mass of a paper clip", "mass", 1, null], ["grape", "the mass of a grape", "mass", 5, null], ["crayonm", "the mass of a crayon", "mass", 5, null],
  ["feather", "the mass of a feather", "mass", 1, null], ["pen", "the mass of a pencil", "mass", 6, null], ["apple", "the mass of an apple", "mass", 150, 5],
  ["banana", "the mass of a banana", "mass", 120, 4], ["egg", "the mass of an egg", "mass", 50, 2], ["bread", "the mass of a slice of bread", "mass", 30, 1],
  ["strawberry", "the mass of a strawberry", "mass", 12, null], ["coinm", "the mass of a coin", "mass", 5, null], ["baseball", "the mass of a baseball", "mass", 145, 5],
  ["tennis", "the mass of a tennis ball", "mass", 58, 2], ["hamster", "the mass of a hamster", "mass", 100, 3.5], ["mouse", "the mass of a mouse", "mass", 20, null],
  ["yogurt", "the mass of a cup of yogurt", "mass", 170, 6], ["sandwich", "the mass of a sandwich", "mass", 200, 7], ["soapm", "the mass of a bar of soap", "mass", 100, 3.5],
  ["phonem", "the mass of a cell phone", "mass", 180, 6], ["burger", "the mass of a hamburger", "mass", 250, 9], ["pear", "the mass of a pear", "mass", 180, 6],
  ["orange", "the mass of an orange", "mass", 130, 4.5], ["potato1", "the mass of a potato", "mass", 200, 7], ["sparrow", "the mass of a sparrow", "mass", 30, 1],
  ["cards", "the mass of a deck of cards", "mass", 95, 3.5], ["socks", "the mass of a pair of socks", "mass", 50, 2], ["gluem", "the mass of a glue stick", "mass", 20, null],
  ["markerm", "the mass of a marker", "mass", 15, null], ["keym", "the mass of a key", "mass", 10, null], ["paperm", "the mass of a sheet of paper", "mass", 5, null],
  ["butter", "the mass of a stick of butter", "mass", 115, 4], ["carrotm", "the mass of a carrot", "mass", 60, 2], ["crayons", "the mass of a box of crayons", "mass", 150, 5],
  ["lemon", "the mass of a lemon", "mass", 100, 3.5], ["candy", "the mass of a candy bar", "mass", 50, 2], ["pingpong", "the mass of a ping-pong ball", "mass", 3, null],
  ["leafm", "the mass of a leaf", "mass", 2, null], ["marble", "the mass of a marble", "mass", 5, null],
  // mass, best unit kilograms
  ["flour", "the mass of a big bag of flour", "mass", 5000, 80], ["bike", "the mass of a bicycle", "mass", 12000, 400], ["dog", "the mass of a large dog", "mass", 30000, 1000],
  ["kid", "the mass of a 5th grader", "mass", 35000, 1200], ["melon", "the mass of a watermelon", "mass", 6000, 200], ["potato", "the mass of a bag of potatoes", "mass", 5000, 80],
  ["pack", "the mass of a full backpack", "mass", 5000, 160], ["cat", "the mass of a cat", "mass", 4000, 144], ["carm", "the mass of a car", "mass", 1500000, 52800],
  ["bowling", "the mass of a bowling ball", "mass", 6000, 192], ["horse", "the mass of a horse", "mass", 500000, 17600], ["baby", "the mass of a newborn baby", "mass", 3500, 120],
  ["pumpkin", "the mass of a pumpkin", "mass", 8000, 280], ["dogfood", "the mass of a big bag of dog food", "mass", 10000, 352], ["microwave", "the mass of a microwave oven", "mass", 15000, 528],
  ["tv", "the mass of a television", "mass", 10000, 352], ["ricebag", "the mass of a big bag of rice", "mass", 10000, 352], ["chair", "the mass of a desk chair", "mass", 12000, 420],
  ["tire", "the mass of a car tire", "mass", 10000, 350], ["goat", "the mass of a goat", "mass", 40000, 1400], ["cow", "the mass of a cow", "mass", 600000, 21000],
  ["sand", "the mass of a sack of sand", "mass", 20000, 700], ["turkey", "the mass of a turkey", "mass", 7000, 250], ["books", "the mass of a box of books", "mass", 15000, 528],
  ["suitcase", "the mass of a packed suitcase", "mass", 18000, 640], ["adult", "the mass of a grown-up", "mass", 70000, 2400], ["dictionary", "the mass of a very large dictionary", "mass", 2500, 90],
  ["milkjug", "the mass of a full jug of milk", "mass", 4000, 136], ["applebag", "the mass of a bag of apples", "mass", 3000, 104], ["mower", "the mass of a lawn mower", "mass", 30000, 1060],
  ["piano", "the mass of a piano", "mass", 250000, 8800], ["elephant", "the mass of an elephant", "mass", 5000000, 176000],
  // liquid volume, best unit milliliters
  ["drops", "the medicine in a small spoon", "volume", 5, null], ["glass", "the milk in a glass", "volume", 250, 1], ["bottle", "the water in a small bottle", "volume", 500, 2],
  ["bowl", "the soup in a bowl", "volume", 300, 1.25], ["juice", "the juice in a juice box", "volume", 200, null], ["vanilla", "a spoonful of vanilla", "volume", 5, null],
  ["paint", "the water in a small paint cup", "volume", 30, null], ["teacup", "the tea in a teacup", "volume", 200, 1], ["soda", "the soda in a can", "volume", 355, 1.5],
  ["dropper", "the medicine in an eyedropper", "volume", 1, null], ["cocoa", "the hot cocoa in a mug", "volume", 300, 1.25], ["gluebottle", "the glue in a small bottle", "volume", 120, null],
  ["handsoap", "a squirt of hand soap", "volume", 2, null], ["schoolmilk", "the milk in a school milk carton", "volume", 240, 1], ["polish", "the nail polish in a bottle", "volume", 15, null],
  ["applesauce", "the applesauce in a small cup", "volume", 120, null], ["babybottle", "the milk in a baby bottle", "volume", 250, 1], ["vase", "the water in a vase", "volume", 750, 3],
  ["shampoo", "the shampoo in a bottle", "volume", 400, 1.75], ["balloon", "the water in a water balloon", "volume", 500, 2], ["cerealmilk", "the milk in a bowl of cereal", "volume", 200, 1],
  ["spray", "the water in a spray bottle", "volume", 500, 2], ["sports", "the drink in a sports bottle", "volume", 600, 2.5], ["thermos", "the soup in a thermos", "volume", 500, 2],
  ["canteen", "the water in a canteen", "volume", 750, 3], ["ketchup", "the ketchup in a bottle", "volume", 400, 1.75], ["testtube", "the water in a test tube", "volume", 20, null],
  ["oil", "a spoonful of cooking oil", "volume", 15, null],
  // liquid volume, best unit liters
  ["bucket", "the water in a bucket", "volume", 10000, 48], ["tub", "the water in a bathtub", "volume", 150000, 640], ["tank", "the water in a fish tank", "volume", 40000, 160],
  ["gas", "the gas in a car's tank", "volume", 50000, 208], ["sink", "the water in a kitchen sink", "volume", 20000, 80], ["jug", "the milk in a big jug", "volume", 4000, 16],
  ["pot", "the water in a large cooking pot", "volume", 8000, 32], ["swim", "the water in a swimming pool", "volume", 2500000, 10500], ["can", "the water in a watering can", "volume", 5000, 20],
  ["kiddie", "the water in a kiddie pool", "volume", 400000, 1700], ["hottub", "the water in a hot tub", "volume", 1500000, 6300], ["cooler", "the water in a water cooler jug", "volume", 19000, 80],
  ["bigsoda", "the soda in a large bottle", "volume", 2000, 8.5], ["fishbowl", "the water in a goldfish bowl", "volume", 3000, 12.5], ["washer", "the water in a washing machine", "volume", 60000, 250],
  ["barrel", "the rain in a rain barrel", "volume", 200000, 840], ["lemonade", "the lemonade in a pitcher", "volume", 2000, 8.5], ["punch", "the punch in a punch bowl", "volume", 6000, 25],
  ["picnic", "the water in a large picnic cooler", "volume", 40000, 170], ["bathsink", "the water in a bathroom sink", "volume", 8000, 34], ["mop", "the water in a mop bucket", "volume", 12000, 50],
  ["pond", "the water in a pond", "volume", 500000000, 2100000], ["fountain", "the water in a fountain", "volume", 500000, 2100], ["aquarium", "the water in a big aquarium", "volume", 300000, 1270],
].map(([id, t, kind, m, c]) => ({ id, t, kind, m, c }));
/** A choice item: the object and two or more units. */
function unitItem(ctx, o, sys, units) {
  const v = sys === "m" ? o.m : o.c, best = bestUnit(v, units.filter(u => MU[u].kind === o.kind));
  return { q: `${o.t}: ${units.map(u => uname(u)).join(" / ")}`, a: uname(best), note: KIND_WORD[o.kind], chk: { t: "unit", v, kind: o.kind, units, sys, expr: `${o.id}:${sys}:${units.join(",")}` }, best, o, units };
}
/** Two choices: the best unit and one far from it (two steps away when the list allows). */
function twoUnits(ctx, o, sys) {
  const list = CHOOSE[sys][o.kind], v = sys === "m" ? o.m : o.c, best = bestUnit(v, list), i = list.indexOf(best);
  let far = list.filter((u, j) => Math.abs(j - i) >= 2); if (!far.length) far = list.filter(u => u !== best);
  const other = ctx.rng.pick(far), pair = ctx.rng.next() < 0.5 ? [best, other] : [other, best];
  return unitItem(ctx, o, sys, pair);
}
const unitRow = (it, key, qn, full = true) =>
  `<div class="mrow"><span class="qn">${qn})</span><span class="mt">${it.o.t}</span>${words(key, it.units.map(u => full ? uname(u) : u), it.units.indexOf(it.best))}</div>`;
const unitRow2 = (it, key, qn) =>
  `<div class="mrow2"><div class="mrt"><span class="qn">${qn})</span><span>${it.o.t}</span></div><div class="mro">${words(key, it.units.map(u => uname(u)), it.units.indexOf(it.best))}</div></div>`;
/** Objects that have a clear best unit (no near ties): the amount in the best unit is 2 or more, and in the next larger unit less than 1. */
const clearObj = (o, sys, list) => { const v = sys === "m" ? o.m : o.c; if (v === null) return false; const b = bestUnit(v, list); return v / MU[b].size >= 2 || MU[b].size === Math.min(...list.map(u => MU[u].size)); };
/** Pick k objects for one kind of item (tag). Versions avoid the objects earlier versions used for the same
 *  kind of item; one version never uses an object twice, whatever the item. */
function pickObjs(ctx, sys, kind, k, extra = () => true, tag = "u") {
  const pool = MOBJ.filter(o => o.kind === kind && clearObj(o, sys, CHOOSE[sys][kind]) && extra(o) && !ctx.used.has(`objv:${o.id}`));
  const out = ctx.fresh(pool, k, o => `obj:${tag}:${sys}:${o.id}`);
  out.forEach(o => ctx.used.add(`objv:${o.id}`));
  return out;
}
const MLEGEND = `<div class="o4r mleg"><span class="o4rt">Metric:</span><span>length: mm, cm, m, km</span><span>mass: g, kg</span><span>liquid volume: mL, L</span></div>`;

// ================================================================ 5.MG.1.a  choose the unit
function buildMG1a(ctx) {
  const t = "Choose the Best Unit";
  // Level 1: two choices
  const A1 = [...pickObjs(ctx, "m", "length", 2, undefined, "two"), ...pickObjs(ctx, "m", "mass", 2, undefined, "two"), ...pickObjs(ctx, "m", "volume", 2, undefined, "two")].map(o => twoUnits(ctx, o, "m"));
  const B1 = [pickObjs(ctx, "c", "length", 1, undefined, "two")[0], pickObjs(ctx, "c", "mass", 1, undefined, "two")[0], pickObjs(ctx, "c", "volume", 1, undefined, "two")[0], pickObjs(ctx, "c", "length", 1, undefined, "two")[0]].map(o => twoUnits(ctx, o, "c"));
  recC(ctx, 1, A1.concat(B1));
  const s1 = sheet(ctx, 1, t, "Two choices", "Read what is being measured. Circle the better unit.",
    k => part("Part A", "", "Metric units") + A1.map((it, i) => unitRow(it, k, i + 1)).join("") + part("Part B", "margin-top:8pt", "U.S. customary units") + B1.map((it, i) => unitRow(it, k, i + 7)).join(""),
    [`<span>the length of a car key:</span><span class="words"><span class="exon">centimeters</span><span>kilometers</span></span><span class="small">A key is short, so centimeters.</span>`, "the length of a car key: centimeters (not kilometers)"], PB);
  // Level 2: all the units of one kind, then mixed kinds
  const A2 = pickObjs(ctx, "m", "length", 3, undefined, "all").map(o => unitItem(ctx, o, "m", CHOOSE.m.length));
  const B2 = [...pickObjs(ctx, "m", "mass", 2, undefined, "mix"), ...pickObjs(ctx, "m", "volume", 1, undefined, "mix")].map(o => unitItem(ctx, o, "m", ["g", "kg", "mL", "L"]));
  ctx.rng.shuffle(B2);
  const C2 = [unitItem(ctx, pickObjs(ctx, "c", "length", 1, undefined, "all")[0], "c", CHOOSE.c.length), ...pickObjs(ctx, "c", ctx.rng.pick(["mass", "volume"]), 1, undefined, "mix").map(o => unitItem(ctx, o, "c", ["oz", "lb", "c", "gal"]))];
  recC(ctx, 2, A2.concat(B2, C2));
  const s2 = sheet(ctx, 2, t, "More choices", "Read what is being measured. Is it length, mass, or liquid volume? Circle the best unit.",
    k => MLEGEND + part("Part A", "", "Length") + A2.map((it, i) => unitRow2(it, k, i + 1)).join("") +
         part("Part B", "margin-top:6pt", "Mass or liquid volume?") + B2.map((it, i) => unitRow2(it, k, i + 4)).join("") +
         part("Part C", "margin-top:6pt", "U.S. customary units") + C2.map((it, i) => unitRow2(it, k, i + 7)).join(""),
    [`<span>the water in a pool:</span><span class="small">liquid volume, and a lot of it, so</span><span class="words"><span>milliliters</span><span class="exon">liters</span></span>`, "the water in a pool: liquid volume, a lot, so liters"], PB);
  // Level 3
  const L3 = mg1aL3(ctx); recL(ctx, 3, L3, "abcdefgh");
  const s3 = sheet(ctx, 3, t, "Explain your choice", "Read each box. Think about how big the thing is. Choose or write the unit.",
    k => MLEGEND + cells([..."abcdefgh"].map(l => [l, L3[l].html(k)]), ["minmax(0,1fr)", "minmax(0,1.12fr)", "minmax(0,0.95fr)", "minmax(0,0.95fr)"]), [`<span>A sheet of paper is about 28 <b>centimeters</b> long. 28 meters would be longer than a classroom.</span>`, "A sheet of paper is about 28 centimeters long (28 meters would be longer than a classroom)."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
/** "A door is about 2 ___ tall": the number is the amount in the best unit, rounded. */
function unitNumItem(ctx, o, sys) {
  const list = CHOOSE[sys][o.kind], v = sys === "m" ? o.m : o.c, best = bestUnit(v, list), n = Math.round(v / MU[best].size), S = o.t[0].toUpperCase() + o.t.slice(1);
  return { q: `Complete: ${S} is about ${fmt(n)} ___. (${list.map(u => uname(u)).join(", ")})`, a: uname(best), note: `${fmt(n)} ${uname(best)}`, chk: { t: "unitnum", v, n, units: list, expr: `num:${o.id}:${sys}` },
    html: k => cellbox(k, `${S} is about <b>${fmt(n)}</b> ____. Circle the unit.`, `<div class="o4ch mcsm">${choices(k, list.map(u => uname(u)), list.indexOf(best), "")}</div>`) };
}
function mg1aL3(ctx) {
  const out = {}, N = namer(ctx);
  out.a = unitNumItem(ctx, pickObjs(ctx, "m", "length", 1, o => o.m / MU[bestUnit(o.m, CHOOSE.m.length)].size >= 2, "num")[0], "m");
  { const kind = ctx.rng.pick(["mass", "volume"]), o = pickObjs(ctx, "m", kind, 1, o => o.m >= 2000, "reason")[0], list = CHOOSE.m[kind], best = bestUnit(o.m, list), n = Math.round(o.m / MU[best].size), wrong = list.find(u => u !== best), who = N();
    out.b = { q: `${who} says ${o.t} is ${fmt(n)} ${uname(wrong, n)}. Is that reasonable? Better unit?`, a: `No; ${uname(best)}`, note: `${fmt(n)} ${uname(wrong, n)} is far too small.`, chk: { t: "reason", v: o.m, n, unit: wrong, units: list, expr: `reason:${o.id}` },
      html: k => cellbox(k, `${who} says ${o.t} is <b>${fmt(n)} ${uname(wrong, n)}</b>. Is that reasonable?`, `<div class="row">${words(k, ["Yes", "No"], 1)}</div>`, `<div class="row"><span>Better unit:</span>${mblank(k, uname(best), "m")}</div>`, `${fmt(n)} ${uname(wrong, n)} is far too small.`) }; }
  { // every order of the four length units, or of a mixed set (g, kg, mL, L are not compared), smallest first or largest first
    const perms = a => a.length < 2 ? [a] : a.flatMap((x, i) => perms(a.filter((_, j) => j !== i)).map(r => [x, ...r]));
    const pool = perms(CHOOSE.m.length).filter(u => u.join() !== CHOOSE.m.length.join() && u.join() !== CHOOSE.m.length.slice().reverse().join()).flatMap(u => [{ u, up: true }, { u, up: false }]);
    const { u: units, up } = ctx.one(pool, x => `ord:${x.up}:${x.u.join(",")}`), sorted = up ? CHOOSE.m.length : CHOOSE.m.length.slice().reverse(), w = up ? ["smallest", "largest"] : ["largest", "smallest"];
    out.c = { q: `Order from ${w[0]} to ${w[1]}: ${units.join(", ")}`, a: sorted.join(", "), note: "", chk: { t: "uorder", units, up, expr: `ord:${up}:${units.join(",")}` },
      html: k => cellbox(k, `Write the units in order from <b>${w[0]}</b> to <b>${w[1]}</b>.`, `<div class="mq">${units.join("&emsp;")}</div>`, `<div class="ordl mord">${sorted.map((u, i) => `<span class="slot">${mblank(k, u, "xs")}<small>${i === 0 ? w[0] : i === 3 ? w[1] : ""}</small></span>`).join("")}</div>`) }; }
  { const big = pickObjs(ctx, "m", "volume", 2, o => bestUnit(o.m, CHOOSE.m.volume) === "L", "lit"), small = pickObjs(ctx, "m", "volume", 2, o => bestUnit(o.m, CHOOSE.m.volume) === "mL", "lit"), objs = ctx.rng.shuffle(big.concat(small)), picked = objs.map((o, i) => (bestUnit(o.m, CHOOSE.m.volume) === "L" ? i : -1)).filter(i => i >= 0);
    out.d = { q: `Circle every one you would measure in liters: ${objs.map(o => o.t).join(" | ")}`, a: picked.map(i => objs[i].t).join("; "), note: "", chk: { t: "unitall", unit: "L", vs: objs.map(o => o.m), units: CHOOSE.m.volume, picked, expr: `all:${objs.map(o => o.id).join(",")}` },
      html: k => cellbox(k, `Circle <b>every</b> one you would measure in <b>liters</b>.`, `<div class="mc1 mcsm">${choices(k, objs.map(o => o.t), picked, "")}</div>`) }; }
  { const kind = ctx.rng.pick(["mass", "length"]), o = pickObjs(ctx, "m", kind, 1, x => { const b = bestUnit(x.m, CHOOSE.m[kind]); return x.m / MU[b].size >= 10 && x.m / MU[b].size < 1000; }, "est")[0], list = CHOOSE.m[kind], best = bestUnit(o.m, list), n = Math.round(o.m / MU[best].size);
    const other = kind === "mass" ? list.find(u => u !== best) : (best === "cm" ? "m" : best === "m" ? "cm" : best === "mm" ? "cm" : "m"), opts = ctx.rng.shuffle([[n, best], [n, other], [n % 10 === 0 ? n / 10 : n * 10, other]]);
    out.e = { q: `Best estimate for ${o.t}: ${opts.map(([x, u]) => `${fmt(x)} ${u}`).join(" | ")}`, a: `${fmt(n)} ${best}`, note: "", chk: { t: "estpick", v: o.m, opts, expr: `est:${o.id}` },
      html: k => cellbox(k, `Circle the best estimate for ${o.t}.`, `<div class="mc1">${choices(k, opts.map(([x, u]) => `${fmt(x)} ${uname(u, x)}`), opts.findIndex(([x, u]) => x === n && u === best), "")}</div>`) }; }
  out.f = unitNumItem(ctx, pickObjs(ctx, "c", ctx.rng.pick(["length", "volume", "mass"]), 1, o => o.c / MU[bestUnit(o.c, CHOOSE.c[o.kind])].size >= 2, "num")[0], "c");
  ["g", "h"].forEach(l => { const kind = l === "g" ? "length" : ctx.rng.pick(["mass", "volume"]), o = pickObjs(ctx, "m", kind, 1, undefined, "write")[0], best = bestUnit(o.m, CHOOSE.m[kind]);
    out[l] = { q: `Write the best metric unit: ${o.t}`, a: uname(best), note: KIND_WORD[kind], chk: { t: "unit", v: o.m, kind, units: CHOOSE.m[kind], sys: "m", expr: `write:${o.id}` },
      html: k => cellbox(k, `Write the best <b>metric</b> unit for ${o.t}.`, "", `<div class="row">${mblank(k, uname(best), "m")}</div>`) }; });
  return out;
}
register({ code: "5.MG.1.a", strand: "MG", title: "Choose the Best Unit", levels: ["Two choices", "More choices", "Explain your choice"], build: buildMG1a });

// ================================================================ 5.MG.1.b  estimate and measure
const QTR = v => { const w = Math.floor(v), f = Math.round((v - w) * 4); return f ? [w, f === 2 ? 1 : f, f === 2 ? 2 : 4] : [w, 0, 1]; };   // quarters as a mixed number
const qtxt = v => T(QTR(v)), qhtml = v => H(QTR(v), "key");
// Things to measure on a ruler, with the lengths that look right for each (whole cm; quarter inches).
const RULER_OBJ = { bar: [[2, 12], [1.25, 5.75]], pencil: [[7, 12], [3, 5.75]], crayon: [[5, 9], [2, 3.75]], marker: [[9, 12], [3.5, 5.75]], straw: [[8, 12], [3, 5.75]],
  nail: [[3, 8], [1.25, 3]], key: [[4, 7], [1.5, 2.75]], ribbon: [[2, 12], [1.25, 5.75]], eraser: [[2, 6], [1.25, 2.5]], leaf: [[3, 9], [1.25, 3.5]], clip: [[2, 5], [1.25, 2]], chalk: [[4, 8], [1.5, 3]] };
const objName = sh => sh === "bar" ? "bar" : OBJ_NAMES[sh];
/** Every (object, length) a Level 1 ruler item can use. cm: whole centimeters 2 to 12; in: quarter inches that are not whole. */
const rulerPool = unit => Object.entries(RULER_OBJ).flatMap(([sh, [cm, inch]]) => unit === "cm" ? range(cm[0], cm[1]).map(v => ({ sh, v }))
  : range(inch[0] * 4, inch[1] * 4).filter(x => x % 4).map(x => ({ sh, v: x / 4 })));
/** A bar or object on a ruler. unit "cm" (whole centimeters), "mm" (centimeters and millimeters), "in" (quarter inches). */
function rulerItem(ctx, unit, v, from = 0, n = null, ppu = null, shape = "bar") {
  const ru = unit === "in" ? "in" : "cm", len = v - from, show = unit === "mm" ? fmt(Math.round(len * 10)) : unit === "in" ? qtxt(len) : fmt(len);
  const a = unit === "mm" ? `${show} mm` : unit === "in" ? `${show} in` : `${show} cm`, nm = objName(shape);
  return { q: `How long is the ${nm}? (${unit === "in" ? "inch" : "centimeter"} ruler${from ? `, starts at ${from} cm` : ""})`, a, note: unit === "mm" ? `${fmt(len)} cm = ${show} mm` : "", chk: { t: "read", v: unit === "mm" ? Math.round(len * 10) / 10 : len, unit, from, step: unit === "in" ? 0.25 : unit === "mm" ? 0.1 : 1, expr: `ruler:${unit}:${shape}:${from}:${v}` },
    svg: rulerSVG({ unit: ru, n: n || (ru === "cm" ? 12 : 6), ppu, bars: [{ a: from, b: v, lab: "", shape: shape === "bar" ? null : shape }] }), keyAns: unit === "in" ? qhtml(len) : show, uw: unit === "mm" ? "mm" : unit, nm };
}
const pickRuler = (ctx, unit, k) => ctx.fresh(rulerPool(unit), k, x => `rul:${unit}:${x.sh}:${x.v}`, x => x.sh).sort((a, b) => a.v - b.v).map(x => rulerItem(ctx, unit, x.v, 0, null, null, x.sh));
const mgRulerRow = (it, k, qn) => `<div class="mrul"><span class="qn">${qn})</span><span class="svgwrap">${it.svg}</span><span class="mra">${mblank(k, it.keyAns, "s")}<span>${it.uw}</span></span></div>`;
const readCell = (k, head, svg, ans, unit) => `<div class="mgcell"><div class="small">${head}</div><div class="mcs"><span class="svgwrap">${svg}</span></div><div class="mra">${mblank(k, ans, "s")}<span>${unit}</span></div></div>`;
// Scales a student reads. easy: marks every 5 or 10; hard: marks every 20, 25, or 50. Readings are mostly between the numbers.
const CYL = { easy: [[50, 5, 10], [100, 10, 20], [200, 10, 50]], hard: [[500, 25, 100], [250, 25, 50], [1000, 50, 200], [500, 50, 100], [200, 20, 100]] };
const DIAL = { g: [[1000, 50, 200], [500, 25, 100], [400, 20, 100], [800, 50, 200]], kg: [[20, 1, 5], [50, 2, 10], [30, 1, 5], [40, 2, 10]] };
const offMark = (v, every) => Math.abs(v / every - Math.round(v / every)) > 1e-9;
function cylItem(ctx, tier) {
  const pool = CYL[tier].flatMap(([max, step, every]) => range(2, Math.round(max / step) - 1).map(x => ({ max, step, every, level: x * step })).filter(x => offMark(x.level, every) || x.level % (every * 2) === every));
  const { max, step, every, level } = ctx.one(pool, x => `cyl:${x.max}:${x.step}:${x.level}`);
  return { q: `Graduated cylinder (0 to ${fmt(max)} mL, marks every ${step} mL): how much water?`, a: `${level} mL`, note: "", chk: { t: "read", v: level, unit: "mL", step, max, expr: `cyl:${max}:${step}:${level}` },
    html: k => readCell(k, `How much water? Marks every ${step} mL.`, cylinderSVG({ max, step, every, level, h: 122, w: 44 }), String(level), "mL") };
}
function dialItem(ctx, unit) {
  const pool = DIAL[unit].flatMap(([max, step, every]) => { const n = Math.round(max / step); return range(Math.ceil(n * 0.12), Math.floor(n * 0.88)).map(x => ({ max, step, every, value: x * step })).filter(x => offMark(x.value, every)); });
  const { max, step, every, value } = ctx.one(pool, x => `dial:${unit}:${x.max}:${x.step}:${x.value}`);
  return { q: `Scale (0 to ${fmt(max)} ${unit}, marks every ${step} ${unit}): what mass?`, a: `${fmt(value)} ${unit}`, note: "", chk: { t: "read", v: value, unit, step, max, expr: `dial:${max}:${value}` },
    html: k => readCell(k, `What mass does the scale show? Marks every ${step} ${unit}.`, dialSVG({ max, step, every, value, unit: unit === "g" ? "grams" : "kilograms", r: 84 }), fmt(value), unit) };
}
// Measuring cups: [cups it holds, marks every, numbers every]
const CUPS = [[2, 0.25, 0.5], [3, 0.25, 1], [4, 0.5, 1]], LIQ = ["milk", "water", "juice", "broth", "lemonade"];
const cupLabel = v => v === Math.floor(v) ? String(v) : `${Math.floor(v) || ""}${Math.floor(v) ? " " : ""}${v % 1 === 0.5 ? "1/2" : v % 1 === 0.25 ? "1/4" : "3/4"}`;
function cupItem(ctx) {
  const pool = CUPS.flatMap(([max, step, every]) => range(1, Math.round(max / step) - 1).map(x => x * step).filter(v => v % 1).flatMap(level => LIQ.map(liq => ({ max, step, every, level, liq }))));
  const { max, step, every, level, liq } = ctx.one(pool, x => `cup:${x.max}:${x.level}:${x.liq}`), sw = step === 0.25 ? "1/4" : "1/2";
  return { q: `Measuring cup (holds ${max} cups, marks every ${sw} cup): how much ${liq}?`, a: `${qtxt(level)} ${level > 1 ? "cups" : "cup"}`, note: "", chk: { t: "read", v: level, unit: "cups", step, max, expr: `cup:${max}:${level}:${liq}` },
    html: k => readCell(k, `How much ${liq}? Marks every ${sw} cup.`, cylinderSVG({ max, step, every, level, unit: "cups", h: 92 + 8 * (max - 2), w: 52, fmtL: cupLabel }), qhtml(level), "cups") };
}
function buildMG1b(ctx) {
  const t = "Measure It";
  const L1 = [...pickRuler(ctx, "cm", 4), ...pickRuler(ctx, "in", 2)];
  recC(ctx, 1, L1);
  const s1 = sheet(ctx, 1, t, "Read a ruler", "Each one starts at 0. Find where it ends on the ruler. Write the length.",
    k => part("Part A", "", "Centimeters") + L1.slice(0, 4).map((it, i) => mgRulerRow(it, k, i + 1)).join("") + part("Part B", "margin-top:6pt", "Inches (U.S. customary). The small marks are quarter inches.") + L1.slice(4).map((it, i) => mgRulerRow(it, k, i + 5)).join(""),
    [`<span class="svgwrap">${rulerSVG({ unit: "cm", n: 6, ppu: 22, bars: [{ a: 0, b: 4, lab: "" }] })}</span><span>The bar ends at the 4. It is <b>4 cm</b> long.</span>`, "The bar ends at the 4, so it is 4 cm long."], PB);
  const mm = ctx.one(Object.keys(RULER_OBJ).flatMap(sh => range(21, 59).filter(x => x % 10).map(x => ({ sh, x }))), o => `mm:${o.sh}:${o.x}`);
  const mmIt = rulerItem(ctx, "mm", mm.x / 10, 0, 7, 38, mm.sh);
  const L2 = [Object.assign(mmIt, { html: function (k) { return readCell(k, `How long is the ${mmIt.nm} in millimeters?`, this.svg, this.keyAns, "mm"); } }),
    cylItem(ctx, "easy"), dialItem(ctx, "g"), cylItem(ctx, "hard"), dialItem(ctx, "kg"), cupItem(ctx)];
  recC(ctx, 2, L2);
  const s2 = sheet(ctx, 2, t, "Read scales and cylinders", "Find the mark the object, pointer, or water reaches. Count by the marks. Write the measurement.",
    k => wpCells(numbered(L2.map(it => it.html(k))), ROWS3), [`<span>Marks every 10 mL. The water is 2 marks above 40: <b>60 mL</b>.</span>`, "Marks every 10 mL; the water is 2 marks above 40, so 60 mL."], PB);
  const L3 = mg1bL3(ctx); recL(ctx, 3, L3, "abcdef");
  const s3 = sheet(ctx, 3, t, "Measure and solve", "Read each box. Measure, then solve.",
    k => wpCells([..."abcdef"].map(l => [l, L3[l].html(k)]), ROWS3), [`<span>Before: 40 mL. After: 55 mL. The water rose 55 − 40 = <b>15 mL</b>.</span>`, "Before 40 mL, after 55 mL: the water rose 15 mL."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
const BAGS = [["apples", 50], ["potatoes", 100], ["oranges", 50], ["carrots", 50], ["onions", 100], ["lemons", 50], ["peaches", 50], ["grapes", 25]];
const ROCK = ["a rock", "a toy car", "a marble", "a key", "a small shell", "a metal nut", "a stone", "an eraser"];
function mg1bL3(ctx) {
  const out = {}, N = namer(ctx);
  { const pairs = range(4, 11).flatMap(a => range(2, a - 2).map(b => ({ a, b }))), sh = ctx.rng.pick(["bar", "ribbon", "straw", "pencil"]);
    const { a, b } = ctx.one(pairs, x => `bars:${x.a}:${x.b}`), nm = objName(sh), pl = sh === "bar" ? "bars" : nm + "s";
    out.a = { q: `${pl[0].toUpperCase() + pl.slice(1)} on a centimeter ruler: A ends at ${a} cm, B ends at ${b} cm. How much longer is A than B?`, a: `${a - b} cm`, note: `A = ${a} cm, B = ${b} cm`, chk: { t: "rdiff", vals: [a, b], expr: `bars:${a}:${b}` },
      html: k => cellbox(k, `How much longer is ${nm} A than ${nm} B?`, `<div class="svgwrap">${rulerSVG({ unit: "cm", n: 11, ppu: 23, bars: [{ a: 0, b, lab: "B", shape: sh === "bar" ? null : sh }, { a: 0, b: a, lab: "A", shape: sh === "bar" ? null : sh }] })}</div>`, `<div class="row"><span>A is</span>${mblank(k, String(a - b), "xs")}<span>cm longer.</span></div>`, `${a} − ${b} = ${a - b}`) }; }
  { const pool = range(3, 12).flatMap(b0 => range(2, 7).map(r => ({ b0: 5 * b0, rise: 5 * r }))).filter(x => x.b0 + x.rise <= 95).flatMap(x => ROCK.map(thing => ({ ...x, thing })));
    const { b0, rise, thing } = ctx.one(pool, x => `rise:${x.b0}:${x.rise}`), b1 = b0 + rise, who = N();
    out.b = { q: `Water at ${b0} mL; ${thing} is added; now ${b1} mL. How much did the water rise?`, a: `${rise} mL`, note: `${b1} − ${b0} = ${rise}`, chk: { t: "rdiff", vals: [b1, b0], expr: `rise:${b0}:${b1}` },
      html: k => cellbox(k, `${who} drops ${thing} into the water. <b>How much did the water rise?</b>`, `<div class="mpair"><span class="mlab">Before</span><span class="svgwrap">${cylinderSVG({ max: 100, step: 5, every: 20, level: b0, h: 100, w: 36 })}</span><span class="mlab">After</span><span class="svgwrap">${cylinderSVG({ max: 100, step: 5, every: 20, level: b1, h: 100, w: 36 })}</span></div>`, `<div class="row"><span>It rose</span>${mblank(k, String(rise), "xs")}<span>mL.</span></div>`, `${b1} − ${b0} = ${rise}`) }; }
  { const pool = BAGS.flatMap(([what, bag]) => range(6, 19).map(x => ({ what, bag, tot: 50 * x })));
    const { what, bag, tot } = ctx.one(pool, x => `bag:${x.what}:${x.tot}`);
    out.c = { q: `${what[0].toUpperCase() + what.slice(1)} in a bag on a scale reading ${tot} g. The bag alone is ${bag} g. Mass of the ${what}?`, a: `${tot - bag} g`, note: `${tot} − ${bag} = ${tot - bag}`, chk: { t: "rdiff", vals: [tot, bag], expr: `bag:${what}:${tot}` },
      html: k => cellbox(k, `${what[0].toUpperCase() + what.slice(1)} are in a bag on the scale. The bag alone has a mass of ${bag} g. <b>What is the mass of the ${what}?</b>`, `<div class="svgwrap">${dialSVG({ max: 1000, step: 50, every: 200, value: tot, unit: "grams", r: 84 })}</div>`, `<div class="row">${mblank(k, String(tot - bag), "xs")}<span>g</span></div>`, `${tot} − ${bag} = ${tot - bag}`) }; }
  { const o = pickObjs(ctx, "m", "mass", 1, x => x.m >= 2000 && x.m / 1000 >= 2 && x.m <= 99000, "estkg")[0], n = Math.round(o.m / 1000), opts = ctx.rng.shuffle([[n, "g"], [n, "kg"], [n * 100, "kg"]]);
    out.d = { q: `Best estimate for ${o.t}: ${opts.map(([x, u]) => `${fmt(x)} ${uname(u, x)}`).join(" | ")}`, a: `${fmt(n)} kilograms`, note: "", chk: { t: "estpick", v: o.m, opts, expr: `est:${o.id}` },
      html: k => cellbox(k, `Circle the best estimate for ${o.t}.`, `<div class="mc1">${choices(k, opts.map(([x, u]) => `${fmt(x)} ${uname(u, x)}`), opts.findIndex(([x, u]) => u === "kg" && x === n), "")}</div>`) }; }
  { const pool = range(1, 3).flatMap(from => range(21, 39).filter(x => x % 10).map(x => ({ from, x }))), { from, x } = ctx.one(pool, o => `from:${o.from}:${o.x}`), len = x / 10, v = from + len;
    const sh = ctx.rng.pick(["bar", "ribbon", "straw", "chalk", "nail"]), it = rulerItem(ctx, "mm", Math.round(v * 10) / 10, from, 7, 38, sh);
    out.e = Object.assign(it, { q: `A ${it.nm} starts at ${from} cm and ends at ${fmt(Math.round(v * 10) / 10)} cm. How long is it in millimeters?`, note: `${fmt(Math.round(v * 10) / 10)} − ${from} = ${fmt(len)} cm = ${Math.round(len * 10)} mm`,
      html: k => cellbox(k, `This ${it.nm} does not start at 0. <b>How long is it in millimeters?</b>`, `<div class="svgwrap">${it.svg}</div>`, `<div class="row">${mblank(k, it.keyAns, "xs")}<span>mm</span></div>`, `${fmt(Math.round(v * 10) / 10)} cm − ${from} cm = ${fmt(len)} cm = ${Math.round(len * 10)} mm`) }); }
  { const pool = [1, 2, 3].flatMap(need2 => range(1, 4 * need2 - 1).map(q => q / 4).filter(h => h > need2 - 2 && h % 1).flatMap(has => LIQ.map(liq => ({ need2, has, liq }))));
    const { need2, has, liq } = ctx.one(pool, x => `recipe:${x.need2}:${x.has}:${x.liq}`), more = need2 - has, max = need2 <= 2 ? 2 : 3, cw = n => (n > 1 ? "cups" : "cup");
    out.f = { q: `A recipe needs ${need2} ${cw(need2)} of ${liq}. The cup shows ${qtxt(has)} ${cw(has)}. How much more?`, a: `${qtxt(more)} ${cw(more)}`, note: `${need2} − ${qtxt(has)} = ${qtxt(more)}`, chk: { t: "rdiff", vals: [need2, has], expr: `cup:${need2}:${has}:${liq}` },
      html: k => cellbox(k, `A recipe needs <b>${need2} ${cw(need2)}</b> of ${liq}. <b>How much more ${liq} is needed?</b>`, `<div class="svgwrap">${cylinderSVG({ max, step: 0.25, every: max === 2 ? 0.5 : 1, level: has, unit: "cups", h: max === 2 ? 84 : 90, w: 42, fmtL: cupLabel })}</div>`, `<div class="row">${mblank(k, qhtml(more), "xs")}<span>${cw(more)}</span></div>`, `${need2} − ${qtxt(has)} = ${qtxt(more)}`) }; }
  return out;
}
register({ code: "5.MG.1.b", strand: "MG", title: "Measure It", levels: ["Read a ruler", "Read scales and cylinders", "Measure and solve"], build: buildMG1b });

// ================================================================ 5.MG.1.c  convert within the metric system
const CONV_M = [["m", "cm", 100], ["L", "mL", 1000], ["kg", "g", 1000], ["cm", "mm", 10], ["m", "mm", 1000], ["km", "m", 1000]];
const CONV_C = [["gal", "qt", 4], ["yd", "ft", 3], ["ft", "in", 12], ["qt", "pt", 2], ["lb", "oz", 16], ["yd", "in", 36]];
const ruleTxt = (big, small, k) => `1 ${big} = ${fmt(k)} ${small}`;
// The numbers a conversion starts from. Level 1 (tables) stays at 50 or less; Level 2 uses larger numbers too.
const N_EASY = [...range(2, 30), 35, 40, 45, 50], N_MORE = [...range(11, 40), 45, 50, 60, 70, 75, 80, 90];
const convId = ([big, small], up, n) => `conv:${up ? "d" : "m"}:${big}:${small}:${n}`;   // n: the amount in the big unit
/** Pick k starting amounts (in the big unit) for one conversion. Versions avoid each other's amounts. */
const convNums = (ctx, c, up, k, pool) => ctx.fresh(pool.filter(n => n * c[2] <= 99999), k, n => convId(c, up, n));
/** big → small (multiply) when up is false; small → big (divide) when up is true. */
function convItem(ctx, [big, small, k], up, num) {
  const val = up ? num / k : num * k; need(Number.isInteger(val) && val > 0, "conversion gives a whole number");
  const from = up ? small : big, to = up ? big : small;
  return { q: `${fmt(num)} ${from} = ___ ${to} (${ruleTxt(big, small, k)})`, a: `${fmt(val)} ${to}`, note: `${fmt(num)} ${up ? "÷" : "×"} ${fmt(k)} = ${fmt(val)}`, chk: { t: "conv", n: num, from, to, k, big, expr: `conv:${num}:${from}:${to}` }, num, from, to, val, rule: ruleTxt(big, small, k), up, k };
}
/** One conversion item with a fresh amount: n is the amount in the big unit. */
const convFresh = (ctx, c, up, pool = N_MORE) => { const n = convNums(ctx, c, up, 1, pool)[0]; return convItem(ctx, c, up, up ? n * c[2] : n); };
const convRow = (it, k, qn) => `<div class="mcv"><span class="qn">${qn})</span><span class="mcq">${fmt(it.num)} ${it.from} =</span>${mblank(k, fmt(it.val), "s")}<span class="mcu2">${it.to}</span><span class="mrule">${it.rule}</span>${k ? `<span class="ks ksi">${it.up ? "÷" : "×"} ${fmt(it.k)}</span>` : ""}</div>`;
function convTable(ctx, c, qn) {
  const items = convNums(ctx, c, false, 4, N_EASY).sort((a, b) => a - b).map(n => convItem(ctx, c, false, n));
  items.forEach((it, i) => { it.n = `${qn}${"abcd"[i]}`; });
  return { items, html: k => `<div class="mtab"><div class="mtr">${qn}) ${ruleTxt(...c)}</div><table class="tbl mt2"><tr><th>${c[0]}</th><th>${c[1]}</th></tr>${items.map(it => `<tr><td>${fmt(it.num)}</td><td>${k ? `<span class="key">${fmt(it.val)}</span>` : ""}</td></tr>`).join("")}</table></div>` };
}
function buildMG1c(ctx) {
  const t = "Convert Measurements";
  // three metric tables (one length table, then liquid volume and mass, or a second length table) and two customary tables
  const lengths = CONV_M.filter(c => c[0] === "m" || c[0] === "cm" || c[0] === "km"), metTabs = [ctx.one(lengths, c => `ctab:${c[0]}${c[1]}`), ...ctx.fresh(CONV_M.filter(c => !["m", "cm", "km"].includes(c[0])).concat(lengths), 2, c => `ctab:${c[0]}${c[1]}`)];
  const cusTabs = ctx.fresh(CONV_C, 2, c => `ctab:${c[0]}${c[1]}`);
  const tabs = [...metTabs, ...cusTabs].map((c, i) => convTable(ctx, c, i + 1));
  const L1 = tabs.flatMap(x => x.items);
  L1.forEach(it => { markUsed(ctx, it); ctx.rec(1, it.n, it.q, it.a, it.note, it.chk); });
  const s1 = sheet(ctx, 1, t, "Use the rule", "Read the rule over each table. Multiply to fill in the table.",
    k => part("Part A", "", "Metric") + `<div class="mtabs">${tabs.slice(0, 3).map(x => x.html(k)).join("")}</div>` + part("Part B", "margin-top:10pt", "U.S. customary") + `<div class="mtabs">${tabs.slice(3).map(x => x.html(k)).join("")}</div>`,
    [`<span>1 m = 100 cm, so 3 m = 3 × 100 = <b>300 cm</b>.</span>`, "1 m = 100 cm, so 3 m = 3 × 100 = 300 cm."], PB);
  const met = ctx.rng.shuffle(CONV_M), cus = ctx.rng.shuffle(CONV_C);
  const L2 = [...[0, 1, 2].map(i => convFresh(ctx, met[i], false)), ...[3, 4, 5].map(i => convFresh(ctx, met[i], true, N_EASY.concat(N_MORE))),
    ...[0, 1].map(i => convFresh(ctx, cus[i], false)), ...[2, 3].map(i => convFresh(ctx, cus[i], true, N_EASY))];
  recC(ctx, 2, L2);
  const s2 = sheet(ctx, 2, t, "Convert both ways", "Use the rule. Big unit to small unit: multiply. Small unit to big unit: divide.",
    k => part("Part A", "", "Metric") + L2.slice(0, 6).map((it, i) => convRow(it, k, i + 1)).join("") + part("Part B", "margin-top:8pt", "U.S. customary") + L2.slice(6).map((it, i) => convRow(it, k, i + 7)).join(""),
    [exParts([["Big → small", "2 kg = 2 × 1,000 = <b>2,000 g</b>"], ["Small → big", "500 cm = 500 ÷ 100 = <b>5 m</b>"]]), "Big to small: 2 kg = 2,000 g (multiply). Small to big: 500 cm = 5 m (divide)."], PB);
  const L3 = mg1cL3(ctx); recL(ctx, 3, L3, "abcdef");
  const s3 = sheet(ctx, 3, t, "Solve with conversions", "Read each box. Use the rule to change the units. Then solve.",
    k => wpCells([..."abcdef"].map(l => [l, L3[l].html(k)]), ROWS3), [`<span>A 2 L bottle and a 1,500 mL bottle: 2 L = 2,000 mL, so the <b>2 L</b> bottle holds more.</span>`, "2 L = 2,000 mL, which is more than 1,500 mL."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
// Stories for one conversion: [the setting with the amount, the question]. Several settings per conversion.
const CSTORY = {
  "kg>g": [[n => `A bag of potatoes has a mass of ${n} kilograms.`, "How many grams is that?"], [n => `A dog has a mass of ${n} kilograms.`, "What is its mass in grams?"], [n => `A box of books has a mass of ${n} kilograms.`, "How many grams is that?"], [n => `A pumpkin has a mass of ${n} kilograms.`, "What is its mass in grams?"]],
  "L>mL": [[n => `A large pot holds ${n} liters of water.`, "How many milliliters is that?"], [n => `A fish tank holds ${n} liters of water.`, "How many milliliters is that?"], [n => `A cooler holds ${n} liters of lemonade.`, "How many milliliters is that?"], [n => `A bucket holds ${n} liters of water.`, "How many milliliters does it hold?"]],
  "m>cm": [[n => `A ribbon is ${n} meters long.`, "How many centimeters is that?"], [n => `A rope is ${n} meters long.`, "How many centimeters long is it?"], [n => `A hallway rug is ${n} meters long.`, "How many centimeters is that?"], [n => `A garden row is ${n} meters long.`, "How many centimeters long is it?"]],
  "km>m": [[n => `A bike trail is ${n} kilometers long.`, "How many meters is that?"], [n => `A school is ${n} kilometers from a park.`, "How many meters is that?"], [n => `A race is ${n} kilometers long.`, "How many meters long is it?"], [n => `A hiking path is ${n} kilometers long.`, "How many meters is that?"]],
  "mL>L": [[n => `A jug holds ${fmt(n)} milliliters of juice.`, "How many liters is that?"], [n => `A sink holds ${fmt(n)} milliliters of water.`, "How many liters is that?"], [n => `A tank holds ${fmt(n)} milliliters of gas.`, "How many liters is that?"]],
  "g>kg": [[n => `A bag of rice has a mass of ${fmt(n)} grams.`, "How many kilograms is that?"], [n => `A cat has a mass of ${fmt(n)} grams.`, "What is its mass in kilograms?"], [n => `A watermelon has a mass of ${fmt(n)} grams.`, "How many kilograms is that?"]],
  "cm>m": [[n => `A rope is ${fmt(n)} centimeters long.`, "How many meters is that?"], [n => `A fence is ${fmt(n)} centimeters long.`, "How many meters long is it?"], [n => `A string of lights is ${fmt(n)} centimeters long.`, "How many meters is that?"]],
  "mm>cm": [[n => `A worm is ${fmt(n)} millimeters long.`, "How many centimeters is that?"], [n => `A pencil is ${fmt(n)} millimeters long.`, "How many centimeters long is it?"]],
};
function convStory(ctx, keys) {
  const pool = keys.flatMap(key => { const [a, b] = key.split(">"), c = CONV_M.find(x => (x[0] === a && x[1] === b) || (x[0] === b && x[1] === a)), up = c[1] === a;
    return range(2, 20).map(n => ({ key, c, up, n })); });
  const { key, c, up, n: big } = ctx.one(pool, x => convId(x.c, x.up, x.n)), n = up ? big * c[2] : big, it = convItem(ctx, c, up, n), [s, ask] = ctx.rng.pick(CSTORY[key]);
  return Object.assign(it, { q: `${s(n)} ${ask} (${it.rule})`, a: `${fmt(it.val)} ${uname(it.to, it.val)}`,
    html: k => wpBody(k, { text: `${s(n)} <b>${ask}</b> <span class="mrule">${it.rule}</span>`, unit: uname(it.to, it.val), ans: fmt(it.val), steps: `${fmt(n)} ${up ? "÷" : "×"} ${fmt(c[2])} = ${fmt(it.val)}` }) });
}
const STRINGS = [["string", "feet"], ["ribbon", "feet"], ["rope", "feet"], ["yarn", "feet"], ["tape", "feet"], ["wire", "feet"]];
function mg1cL3(ctx) {
  const out = {}, N = namer(ctx);
  out.a = convStory(ctx, ["kg>g", "L>mL", "m>cm", "km>m"]);
  { const pool = [CONV_M[0], CONV_M[1], CONV_M[2], CONV_M[3], CONV_M[5]].flatMap(c => range(2, 9).flatMap(n => [-2, -1, 1, 2].map(d => ({ c, n, other: n * c[2] + d * c[2] / 2 })).filter(x => x.other > 0)));
    const { c, n, other } = ctx.one(pool, x => `cmp:${x.n}:${x.c[0]}:${x.other}`), [big, small, k] = c, more = n * k > other ? `${n} ${big}` : `${fmt(other)} ${small}`;
    out.b = { q: `Which is more: ${n} ${big} or ${fmt(other)} ${small}? (${ruleTxt(big, small, k)})`, a: more, note: `${n} ${big} = ${fmt(n * k)} ${small}`, chk: { t: "convcmp", n, big, small, k, other, expr: `cmp:${n}:${big}:${other}` },
      html: k2 => cellbox(k2, `<b>Which is more?</b> Change ${big} to ${small} first. <span class="mrule">${ruleTxt(big, small, k)}</span>`, `<div class="row">${words(k2, [`${n} ${big}`, `${fmt(other)} ${small}`], n * k > other ? 0 : 1)}</div>`, `<div class="row"><span>${n} ${big} =</span>${mblank(k2, fmt(n * k), "s")}<span>${small}</span></div>`) }; }
  out.c = convStory(ctx, ["mL>L", "g>kg", "cm>m", "mm>cm"]);
  { const pool = range(2, 8).flatMap(n => range(5, n * 10 - 3).map(r => ({ n, ran: 100 * r })));
    const { n, ran } = ctx.one(pool, x => `race:${x.n}:${x.ran}`), who = N(), what = ctx.rng.pick([["race", "run"], ["bike ride", "ridden"], ["walk", "walked"], ["swim", "swum"]]);
    out.d = { q: `A ${what[0]} is ${n} km long. ${who} has ${what[1]} ${fmt(ran)} m. How many more meters? (1 km = 1,000 m)`, a: `${fmt(n * 1000 - ran)} meters`, note: `${n} × 1,000 = ${fmt(n * 1000)}; ${fmt(n * 1000)} − ${fmt(ran)} = ${fmt(n * 1000 - ran)}`, chk: { t: "convsub", n, k: 1000, minus: ran, expr: `race:${n}:${ran}` },
      html: k => wpBody(k, { text: `A ${what[0]} is ${n} km long. ${who} has ${what[1]} ${fmt(ran)} m. <b>How many more meters does ${who} need to go?</b> <span class="mrule">1 km = 1,000 m</span>`, unit: "meters", ans: fmt(n * 1000 - ran), steps: `<div>${n} × 1,000 = ${fmt(n * 1000)}</div><div>${fmt(n * 1000)} − ${fmt(ran)} = ${fmt(n * 1000 - ran)}</div>` }) }; }
  { const SET = [["A bottle holds", "of water", "cup", "cups"], ["A jug holds", "of juice", "glass", "glasses"], ["A pot holds", "of soup", "bowl", "bowls"], ["A pitcher holds", "of lemonade", "cup", "cups"], ["A cooler holds", "of water", "bottle", "bottles"]];
    const pool = range(2, 6).flatMap(n => [100, 200, 250, 500].filter(by => n * 1000 / by <= 50).flatMap(by => SET.map((st, i) => ({ n, by, i }))));
    const { n, by, i } = ctx.one(pool, x => `cups:${x.n}:${x.by}`), [hold, of, one, many] = SET[i], cups = n * 1000 / by; need(Number.isInteger(cups), "cups divide evenly");
    out.e = { q: `${hold} ${n} L ${of}. Each ${one} holds ${by} mL. How many ${many} can be filled? (1 L = 1,000 mL)`, a: `${cups} ${many}`, note: `${n} × 1,000 = ${fmt(n * 1000)}; ${fmt(n * 1000)} ÷ ${by} = ${cups}`, chk: { t: "convdiv", n, k: 1000, by, expr: `cups:${n}:${by}` },
      html: k => wpBody(k, { text: `${hold} ${n} L ${of}. Each ${one} holds ${by} mL. <b>How many ${many} can be filled?</b> <span class="mrule">1 L = 1,000 mL</span>`, unit: many, ans: String(cups), steps: `<div>${n} × 1,000 = ${fmt(n * 1000)} mL</div><div>${fmt(n * 1000)} ÷ ${by} = ${cups}</div>` }) }; }
  { const pool = range(2, 6).flatMap(n => [-8, -6, -4, -3, -2, 2, 3, 4, 6, 8, 10].map(d => ({ n, needIn: n * 12 + d })));
    const { n, needIn } = ctx.one(pool, x => `str:${x.n}:${x.needIn}`), who = N(), [thing] = ctx.rng.pick(STRINGS), ok = n * 12 >= needIn;
    out.f = { q: `${who} has ${n} feet of ${thing} and needs ${needIn} inches. Is it enough? (1 ft = 12 in)`, a: ok ? "Yes" : "No", note: `${n} × 12 = ${n * 12} inches`, chk: { t: "convenough", n, k: 12, need: needIn, expr: `str:${n}:${needIn}` },
      html: k => cellbox(k, `${who} has ${n} feet of ${thing}. ${who} needs ${needIn} inches. <b>Is it enough?</b> <span class="mrule">1 ft = 12 in</span> <span class="small">(U.S. customary)</span>`, `<div class="row"><span>${n} ft =</span>${mblank(k, String(n * 12), "xs")}<span>in</span></div>`, `<div class="row">${words(k, ["Yes", "No"], ok ? 0 : 1)}</div>`) }; }
  return out;
}
register({ code: "5.MG.1.c", strand: "MG", title: "Convert Measurements", levels: ["Use the rule", "Convert both ways", "Solve with conversions"], build: buildMG1c });

// ================================================================ 5.MG.1  review (a–c)
function buildMG1(ctx) {
  const t = "Measurement Review";
  const A1 = [...pickObjs(ctx, "m", "length", 1, undefined, "two"), ...pickObjs(ctx, "m", "mass", 1, undefined, "two"), ...pickObjs(ctx, "m", "volume", 1, undefined, "two")].map(o => twoUnits(ctx, o, "m"));
  const B1 = [...pickRuler(ctx, "cm", 1), ...pickRuler(ctx, "in", 1)];
  const C1 = [convFresh(ctx, ctx.rng.pick([CONV_M[4], CONV_M[0], CONV_M[3], CONV_M[5]]), false, N_EASY), convFresh(ctx, ctx.rng.pick([CONV_M[1], CONV_M[2]]), false, N_EASY), convFresh(ctx, ctx.rng.pick(CONV_C), false, N_EASY)];
  recC(ctx, 1, [...A1, ...B1, ...C1]);
  const s1 = sheet(ctx, 1, t, "Mixed review", "Read the directions for each part.",
    k => part("Part A", "", "Circle the better unit.") + A1.map((it, i) => unitRow(it, k, i + 1)).join("") + part("Part B", "margin-top:6pt", "Each one starts at 0. Write the length.") + B1.map((it, i) => mgRulerRow(it, k, i + 4)).join("") +
      part("Part C", "margin-top:6pt", "Use the rule. Multiply.") + C1.map((it, i) => convRow(it, k, i + 6)).join(""),
    [exParts([["Unit", "a door is about 2 <b>meters</b> tall"], ["Ruler", "read where the bar ends"], ["Rule", "1 m = 100 cm, so 3 m = <b>300 cm</b>"]]), "A door is about 2 meters tall; read where the bar ends; 3 m = 300 cm."], PB);
  const u4 = unitItem(ctx, pickObjs(ctx, "m", "length", 1, undefined, "all")[0], "m", CHOOSE.m.length);
  const L2 = [Object.assign(u4, { html: k => `<div class="m3c"><div class="mq">Circle the best unit for ${u4.o.t}.</div><div class="m3fill"></div><div class="mc1 mcsm">${choices(k, u4.units.map(u => uname(u)), u4.units.indexOf(u4.best), "")}</div></div>` }),
    cylItem(ctx, "easy"), dialItem(ctx, "g"), convFresh(ctx, ctx.rng.pick([CONV_M[2], CONV_M[1]]), false, N_EASY), convFresh(ctx, ctx.rng.pick([CONV_M[3], CONV_M[0], CONV_M[5]]), true, N_EASY), convFresh(ctx, ctx.rng.pick([CONV_C[4], CONV_C[0], CONV_C[2]]), true, range(2, 9))];
  [3, 4, 5].forEach(i => { const it = L2[i]; it.html = k => `<div class="m3c"><div class="mq">Use the rule. ${it.up ? "Divide" : "Multiply"}.${it === L2[5] ? " (U.S. customary)" : ""}</div><div class="mrule2">${it.rule}</div><div class="m3fill"></div><div class="row"><span class="mcq2">${fmt(it.num)} ${it.from} =</span>${mblank(k, fmt(it.val), "s")}<span>${it.to}</span></div>${kstep(k, `${fmt(it.num)} ${it.up ? "÷" : "×"} ${fmt(it.k)} = ${fmt(it.val)}`)}</div>`; });
  recC(ctx, 2, L2);
  const s2 = sheet(ctx, 2, t, "Mixed review", "Read each box. Choose, measure, or convert.",
    k => wpCells(numbered(L2.map(it => it.html(k))), ROWS3), [exParts([["Big → small", "multiply"], ["Small → big", "divide"]]), "Big unit to small unit: multiply. Small unit to big unit: divide."], PB);
  const A3 = mg1aL3(ctx), B3 = mg1bL3(ctx), C3 = mg1cL3(ctx);
  const L3 = { a: A3.b, b: B3.a, c: B3.b, d: C3.b, e: C3.d, f: C3.f };
  recL(ctx, 3, L3, "abcdef");
  const s3 = sheet(ctx, 3, t, "Mixed review", "Read each box. Measure, choose units, or convert. Show your work.",
    k => wpCells([..."abcdef"].map(l => [l, L3[l].html(k)]), ROWS3), [`<span>Change to the same unit before you compare or subtract: 3 km = <b>3,000 m</b>.</span>`, "Change to the same unit first: 3 km = 3,000 m."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "5.MG.1", strand: "MG", title: "Measurement Review", levels: ["Mixed review", "Mixed review", "Mixed review"], parent: ["5.MG.1.a", "5.MG.1.b", "5.MG.1.c"], build: buildMG1 });

// ============================================================================================
// 5.MG.2 — perimeter, area, and volume (codes 32–39).
//   a: develop the area formula for a right triangle     b: area of right triangles (whole-number base and height)
//   c: volume as a measure of capacity                    d: develop the volume formula with cubes
//   e: volume of rectangular prisms (whole-number edges)  f: perimeter, area, or volume?
//   g: contextual problems with perimeter, area, and volume in standard units
// Units: metric or U.S. customary, as the SOL allows (cm, m, in, ft, yd). Answers carry their unit:
// "24 square inches", "60 cubic centimeters". Our limits: every area of a right triangle is a whole
// number (base × height is even), and every product stays inside the 5.CE.1 limits.
// ============================================================================================
const LEN_U = [["cm", "centimeters"], ["in", "inches"], ["m", "meters"], ["ft", "feet"], ["yd", "yards"]];
const LU = Object.fromEntries(LEN_U);
const LU1 = { cm: "centimeter", in: "inch", m: "meter", ft: "foot", yd: "yard" };
const lu = (u, n) => (n === 1 ? LU1[u] : LU[u]);
const sq = u => `square ${LU[u]}`, cu = u => `cubic ${LU[u]}`;
/** "A" or "An" before a number: an 8, an 11, an 18, an 80. */
const artN = n => (/^(8|11|18)(\D|$)|^8/.test(String(n)) ? "An" : "A");
const evenProd = (b, h) => (b * h) % 2 === 0;
/** Base and height with an even product, from [lo, hi], not equal unless asked. */
/** tag: the kind of item. Versions avoid the triangles earlier versions used for the same kind of item; one version
 *  never uses the same triangle twice (in either direction). */
function legs(ctx, lo, hi, opts = {}) {
  const pool = [], tv = (b, h) => `triv:${Math.min(b, h)}x${Math.max(b, h)}`;
  for (let b = lo; b <= hi; b++) for (let h = opts.hlo || lo; h <= (opts.hhi || hi); h++) {
    if (!evenProd(b, h) || (!opts.same && b === h) || (opts.same && b !== h) || b * h / 2 > (opts.maxA || 999) || ctx.used.has(tv(b, h))) continue;
    pool.push([b, h]);
  }
  need(pool.length > 0, "legs");
  const [b, h] = ctx.one(pool, ([b, h]) => `${opts.tag || `tri${lo}-${hi}`}:${b}x${h}`);
  ctx.used.add(tv(b, h));
  return [b, h];
}
/** Every combination of the ranges in spec ([[lo, hi], ...]). */
const combos = spec => spec.reduce((acc, [lo, hi]) => acc.flatMap(a => range(lo, hi).map(x => [...a, x])), [[]]);
/** Prism edges from spec, picked the same way as legs: tag is the kind of item. ok(d) can reject a pick. */
function dims(ctx, spec, tag = "prism", ok = () => true) {
  const pv = d => `prv:${d.slice().sort((a, b) => a - b).join("x")}`, pool = combos(spec).filter(d => ok(d) && !ctx.used.has(pv(d)));
  need(pool.length > 0, "dims");
  const d = ctx.one(pool, d => `${tag}:${d.join("x")}`); ctx.used.add(pv(d)); return d;
}
/** One pick per band (an easy-to-hard ramp): band i holds the pool items whose size val(x) is in bands[i].
 *  Versions avoid the items earlier versions used at this level (tag); one version never uses an item twice (vk). */
function banded(ctx, pool, bands, val, tag, vk) {
  return bands.map(([lo, hi]) => { const c = pool.filter(x => val(x) >= lo && val(x) <= hi && !ctx.used.has(vk(x)));
    need(c.length > 0, `no item in band ${lo}-${hi}`); const x = ctx.one(c, y => `${tag}:${y.join("x")}`); ctx.used.add(vk(x)); return x; });
}
const triV = ([b, h]) => `triv:${Math.min(b, h)}x${Math.max(b, h)}`, prV = d => `prv:${d.slice().sort((a, b) => a - b).join("x")}`;
const legPool = (lo, hi, ok = () => true) => combos([[lo, hi], [lo, hi]]).filter(([b, h]) => b !== h && evenProd(b, h) && ok(b, h));
/** One pick from a pool, avoiding what earlier versions used (id: what makes two problems the same). */
const pick1 = (ctx, pool, idf) => ctx.one(pool, idf);
const triChk = (b, h, u = "") => ({ t: "tri", b, h, u, expr: `tri:${b}:${h}:${u}` });

// ================================================================ 5.MG.2.a  half of a rectangle
function buildMG2a(ctx) {
  const t = "Half of a Rectangle";
  // Level 1: count squares on a grid
  const L1 = banded(ctx, combos([[2, 10], [2, 8]]).filter(([b, h]) => evenProd(b, h) && b * h <= 60 && (b !== h || b % 2 === 0)), [[4, 12], [8, 18], [12, 24], [18, 32], [24, 45], [30, 60]], ([b, h]) => b * h, "a1", triV);
  L1.sort((x, y) => x[0] * x[1] - y[0] * y[1]);
  const it1 = L1.map(([b, h]) => ({ q: `Grid: ${b} by ${h} rectangle cut on the diagonal. Rectangle squares? Triangle squares?`, a: `${b * h}; ${b * h / 2}`, note: `${b * h} ÷ 2 = ${b * h / 2}`, chk: { t: "half", b, h, expr: `half:${b}:${h}` },
    html: k => `<div class="mg2s"><div class="svgwrap">${gridTriSVG({ b, h, cell: Math.min(30, Math.floor(142 / b), Math.floor(150 / h)), extra: 0 })}</div><table class="tqa mg2t"><tr><td>Rectangle:</td><td>${blank(k, String(b * h), "xs")}</td></tr><tr><td></td><td class="small">squares</td></tr><tr><td>Triangle:</td><td>${blank(k, String(b * h / 2), "xs")}</td></tr><tr><td></td><td class="small">squares</td></tr></table></div>` }));
  recC(ctx, 1, it1);
  const s1 = sheet(ctx, 1, t, "Count the squares", "Count the squares in the whole rectangle. The shaded right triangle is half of it. Write both areas.",
    k => wpCells(numbered(it1.map(it => it.html(k))), ROWS3),
    [`<span class="svgwrap">${gridTriSVG({ b: 4, h: 2, cell: 14, extra: 0 })}</span><span>Rectangle: <b>8</b> squares. The triangle is half: 8 ÷ 2 = <b>4</b> squares.</span>`, "A 4 by 2 rectangle has 8 squares; the triangle is half: 8 ÷ 2 = 4 squares."], PB);
  // Level 2: rectangle, then half (no grid)
  const L2 = banded(ctx, legPool(3, 15), [[9, 20], [15, 30], [20, 40], [30, 55], [40, 70], [50, 100]], ([b, h]) => b * h / 2, "a2", triV);
  const it2 = L2.map(([b, h], i) => { const u = ctx.rng.pick(["cm", "in", "ft", "m"]);
    return { q: `Right triangle, base ${b} ${u}, height ${h} ${u}: rectangle area, then half`, a: `${b * h / 2} ${sq(u)}`, note: `${b} × ${h} = ${b * h}; ${b * h} ÷ 2 = ${b * h / 2}`, chk: triChk(b, h, u),
      html: k => `<div class="mg2c"><div class="svgwrap">${rightTriSVG({ b, h, bl: `${b} ${u}`, hl: `${h} ${u}`, dashRect: true, corner: i % 2 ? "br" : "bl", maxW: 170, maxH: 95 })}</div>` +
        `<div class="row"><span class="small">Rectangle:</span>${boxRow(k, [String(b), String(h), String(b * h)], ["×", "="], "0.5in")}</div>` +
        `<div class="row"><span class="small">Triangle:</span>${boxRow(k, [String(b * h), { t: "2" }, String(b * h / 2)], ["÷", "="], "0.5in")}<span class="small">${sq(u)}</span></div></div>` }; });
  recC(ctx, 2, it2);
  const s2 = sheet(ctx, 2, t, "Rectangle, then half", "The dashed lines finish the rectangle. Find the rectangle's area. Then take half for the triangle.",
    k => wpCells(numbered(it2.map(it => it.html(k))), ROWS3),
    [`<span>Base 6 cm, height 4 cm. Rectangle: 6 × 4 = 24. Triangle: 24 ÷ 2 = <b>12 square centimeters</b>.</span>`, "Base 6 cm, height 4 cm: rectangle 6 × 4 = 24; triangle 24 ÷ 2 = 12 square centimeters."], PB);
  // Level 3
  const L3 = mg2aL3(ctx); recL(ctx, 3, L3, "abcdef");
  const s3 = sheet(ctx, 3, t, "Explain the formula", "Read each box. Use what you know: a right triangle is half of a rectangle.",
    k => wpCells([..."abcdef"].map(l => [l, L3[l].html(k)]), ROWS3), [`<span><b>Area of a right triangle = base × height ÷ 2</b>. Two copies of the triangle make a rectangle.</span>`, "Area of a right triangle = base × height ÷ 2 (two copies make a rectangle)."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
function mg2aL3(ctx) {
  const out = {}, N = namer(ctx);
  { const [b, h] = legs(ctx, 3, 14, { tag: "a3a" }), A = b * h / 2;
    out.a = { q: `Area of a right triangle = ___ × ___ ÷ ___. Use the rule for base ${b} and height ${h}.`, a: `base × height ÷ 2; ${A} square units`, note: `${b} × ${h} ÷ 2 = ${A}`, chk: { t: "formula", f: "tri", d: [b, h], expr: `formula:tri:${b}:${h}` },
      html: k => cellbox(k, `Finish the rule. Use the words <b>base</b> and <b>height</b>. Then use it.`, `<div class="mq">Area of a right triangle =</div>`, `<div class="row">${blank(k, "base", "s")}${op("×")}${blank(k, "height", "s")}${op("÷")}${blank(k, "2", "xs")}</div><div class="row"><span>Base ${b}, height ${h}:</span>${blank(k, String(A), "xs")}<span class="small">square units</span></div>`) }; }
  { const [b, h] = legs(ctx, 4, 12, { tag: "a3b" }), A = b * h / 2;
    out.b = { q: `Two copies of a right triangle make a ${b} by ${h} rectangle. Area of one triangle?`, a: `${A} square units`, note: `${b} × ${h} = ${b * h}; ÷ 2 = ${A}`, chk: triChk(b, h, ""),
      html: k => cellbox(k, `Two copies of this right triangle make a rectangle that is ${b} units by ${h} units. <b>What is the area of one triangle?</b>`, `<div class="svgwrap">${rightTriSVG({ b, h, bl: `${b}`, hl: `${h}`, dashRect: true, maxW: 130, maxH: 70 })}</div>`, `<div class="row">${blank(k, String(A), "s")}<span>square units</span></div>`) }; }
  { const [b, h] = legs(ctx, 3, 12, { tag: "a3c" }), opts = ctx.rng.shuffle([`${b} × ${h}`, `${b} × ${h} ÷ 2`, `${b} + ${h}`, `${b} + ${h} ÷ 2`]), right = opts.indexOf(`${b} × ${h} ÷ 2`);
    out.c = { q: `Right triangle with base ${b} and height ${h}. Which gives the area? ${opts.join(" | ")}`, a: `${b} × ${h} ÷ 2`, note: `= ${b * h / 2}`, chk: { t: "triexpr", b, h, opts, expr: `texpr:${b}:${h}` },
      html: k => cellbox(k, `A right triangle has base ${b} and height ${h}. <b>Circle the expression for its area.</b>`, `<div class="o4ch">${choices(k, opts, right, "")}</div>`) }; }
  { const [b, h] = legs(ctx, 5, 14, { tag: "a3d" }), who = N(), u = ctx.rng.pick(["cm", "in", "ft"]);
    out.d = { q: `${who} says a right triangle with base ${b} ${u} and height ${h} ${u} has area ${b * h} ${sq(u)}. Right? Correct area?`, a: `No; ${b * h / 2} ${sq(u)}`, note: `${who} forgot to divide by 2`, chk: { t: "trifix", b, h, claim: b * h, u, expr: `tfix:${b}:${h}` },
      html: k => cellbox(k, `${who} says a right triangle with base ${b} ${u} and height ${h} ${u} has an area of <b>${b * h} ${sq(u)}</b>. Is ${who} right?`, `<div class="row">${words(k, ["Yes", "No"], 1)}</div>`,
        `<div class="row"><span>Correct area:</span>${blank(k, String(b * h / 2), "s")}<span class="small">${sq(u)}</span></div>`, `${b} × ${h} ÷ 2 = ${b * h / 2}`) }; }
  // e: count whole and half squares (legs 4, 6, or 8 only: the only grids where every cut square is a half), or double the triangle to get the rectangle
  { const pool = [4, 6, 8].map(n => ({ n })).concat(combos([[3, 12], [3, 12]]).filter(([b, h]) => b !== h && evenProd(b, h)).map(([b, h]) => ({ b, h })));
    const e = ctx.one(pool, x => x.n ? `grid:${x.n}` : `dbl:${x.b}x${x.h}`);
    if (e.n) { const n = e.n, full = n * (n - 1) / 2;
    out.e = { q: `A right triangle on a grid, both legs ${n}. Whole squares ${full}, half squares ${n}. Area?`, a: `${n * n / 2} square units`, note: `${full} + ${n} halves (${n / 2}) = ${n * n / 2}; ${n} × ${n} ÷ 2 = ${n * n / 2}`, chk: { t: "gridcount", n, expr: `grid:${n}` },
      html: k => cellbox(k, `Count the <b>whole</b> squares and the <b>half</b> squares in the triangle. Two halves make one whole.`, `<div class="mg2s"><div class="svgwrap">${gridTriSVG({ b: n, h: n, cell: n > 4 ? 16 : 20, rect: false, extra: 0 })}</div>` +
        `<table class="tqa mg2t"><tr><td>Whole:</td><td>${blank(k, String(full), "xs")}</td></tr><tr><td>Half:</td><td>${blank(k, String(n), "xs")}</td></tr><tr><td>Area:</td><td>${blank(k, String(n * n / 2), "xs")}</td></tr><tr><td></td><td class="small">square units</td></tr></table></div>`) }; }
    else { const { b, h } = e, A = b * h / 2, u = ctx.rng.pick(["cm", "in", "ft", "m"]);
      out.e = { q: `A right triangle has base ${b} ${u} and height ${h} ${u}, so its area is ${A} ${sq(u)}. Two copies make a rectangle. Area of the rectangle?`, a: `${b * h} ${sq(u)}`, note: `${A} × 2 = ${b * h}`, chk: { t: "dbl", b, h, u, expr: `dbl:${b}:${h}` },
        html: k => cellbox(k, `A right triangle has a base of ${b} ${u}, a height of ${h} ${u}, and an area of <b>${A} ${sq(u)}</b>. Two copies of it make a rectangle. <b>What is the area of the rectangle?</b>`, "", `<div class="row">${blank(k, String(b * h), "s")}<span class="small">${sq(u)}</span></div>`, `${A} × 2 = ${b * h}, or ${b} × ${h} = ${b * h}`) }; } }
  { const { R, u } = pick1(ctx, range(9, 49).flatMap(x => ["ft", "m", "in", "cm", "yd"].map(u => ({ R: 2 * x, u }))), x => `halfof:${x.R}:${x.u}`);
    out.f = { q: `A rectangle has an area of ${R} ${sq(u)}. It is cut on the diagonal into two equal triangles. Area of each?`, a: `${R / 2} ${sq(u)}`, note: `${R} ÷ 2 = ${R / 2}`, chk: { t: "halfof", R, u, expr: `halfof:${R}` },
      html: k => wpBody(k, { text: `A rectangle has an area of ${R} ${sq(u)}. It is cut on the diagonal into two equal right triangles. <b>What is the area of each triangle?</b>`, unit: sq(u), ans: String(R / 2), steps: `${R} ÷ 2 = ${R / 2}` }) }; }
  return out;
}
register({ code: "5.MG.2.a", strand: "MG", title: "Half of a Rectangle", levels: ["Count the squares", "Rectangle, then half", "Explain the formula"], build: buildMG2a });

// ================================================================ 5.MG.2.b  area of right triangles
/** One right triangle in a box. mode 0: the two steps in boxes, unit printed. mode 1: an answer line; the student writes the unit. */
function triCell(ctx, b, h, u, mode, k, small = false) {
  const A = b * h / 2, pic = rightTriSVG({ b, h, bl: `${b} ${u}`, hl: `${h} ${u}`, corner: (b + h) % 2 ? "br" : "bl", maxW: small ? 130 : 170, maxH: small ? 52 : 88, minS: 30 });
  if (mode === 0) return `<div class="mg2c"><div class="svgwrap">${pic}</div>` +
    `<div class="row">${boxRow(k, [String(b), String(h), String(b * h)], ["×", "="], "0.5in")}</div>` +
    `<div class="row">${boxRow(k, [String(b * h), { t: "2" }, String(A)], ["÷", "="], "0.5in")}<span class="small">${sq(u)}</span></div></div>`;
  return `<div class="mg2c"><div class="svgwrap">${pic}</div><div class="row"><span>Area:</span>${blank(k, String(A), "s")}${blank(k, sq(u), "m")}</div>${kstep(k, `${b} × ${h} ÷ 2 = ${A}`)}</div>`;
}
const triItem = (ctx, b, h, u, mode) => ({ q: `Right triangle: base ${b} ${u}, height ${h} ${u}. Area?`, a: `${b * h / 2} ${sq(u)}`, note: `${b} × ${h} ÷ 2 = ${b * h / 2}`, chk: triChk(b, h, u), html: k => triCell(ctx, b, h, u, mode, k) });
function buildMG2b(ctx) {
  const t = "Area of a Right Triangle";
  const L1 = banded(ctx, legPool(2, 14), [[5, 12], [9, 18], [12, 24], [18, 32], [24, 45], [30, 66]], ([b, h]) => b * h / 2, "b", triV).sort((x, y) => x[0] * x[1] - y[0] * y[1])
    .map(([b, h], i) => triItem(ctx, b, h, i < 3 ? "cm" : "in", 0));
  recC(ctx, 1, L1);
  const s1 = sheet(ctx, 1, t, "Use the formula", "Multiply the base and the height. Divide by 2. Write the area in square units.",
    k => wpCells(numbered(L1.map(it => it.html(k))), ROWS3), [`<span>Base 6 cm, height 4 cm: 6 × 4 = 24. Then 24 ÷ 2 = <b>12 square centimeters</b>.</span>`, "Base 6 cm, height 4 cm: 6 × 4 = 24; 24 ÷ 2 = 12 square centimeters."], PB);
  const L2 = banded(ctx, legPool(8, 24), [[30, 60], [45, 90], [60, 120], [90, 160], [120, 200], [150, 280]], ([b, h]) => b * h / 2, "b", triV).sort((x, y) => x[0] * x[1] - y[0] * y[1])
    .map(([b, h]) => { const u = ctx.rng.pick(["ft", "m", "in", "yd"]); ce1Limits(ctx.code, b, "×", h, b * h); return triItem(ctx, b, h, u, 1); });
  recC(ctx, 2, L2);
  const s2 = sheet(ctx, 2, t, "Larger triangles", "Find the area of each right triangle. Write the unit: square feet, square meters, and so on.",
    k => wpCells(numbered(L2.map(it => it.html(k))), ROWS3), [`<span>Base 12 ft, height 9 ft: 12 × 9 ÷ 2 = <b>54</b> <b>square feet</b>.</span>`, "Base 12 ft, height 9 ft: 12 × 9 ÷ 2 = 54 square feet."], PB);
  const L3 = mg2bL3(ctx); recL(ctx, 3, L3, "abcdef");
  const s3 = sheet(ctx, 3, t, "Solve and estimate", "Read each box. Use area = base × height ÷ 2. Write the unit.",
    k => wpCells([..."abcdef"].map(l => [l, L3[l].html(k)]), ROWS3), [`<span>About: 38 × 21 ÷ 2 → 40 × 20 ÷ 2 = <b>400</b>. The exact area is close to 400.</span>`, "Estimate 38 × 21 ÷ 2 as 40 × 20 ÷ 2 = 400."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
const TRI_WP = [
  { id: "sail", s: (b, h, u) => `A sail is a right triangle. Its base is ${b} ${LU[u]} and its height is ${h} ${LU[u]}.`, ask: "What is the area of the sail?", us: ["m", "ft"] },
  { id: "ramp", s: (b, h, u) => `The side of a ramp is a right triangle. It is ${b} ${LU[u]} long and ${h} ${LU[u]} tall.`, ask: "What is the area of the side of the ramp?", us: ["ft"], flat: true },
  { id: "flag", s: (b, h, u) => `A pennant is a right triangle with a base of ${b} ${LU[u]} and a height of ${h} ${LU[u]}.`, ask: "How much cloth is in the pennant?", us: ["in", "cm"] },
  { id: "bed", s: (b, h, u) => `A garden bed is a right triangle. Its legs are ${b} ${LU[u]} and ${h} ${LU[u]}.`, ask: "How much ground does the bed cover?", us: ["ft", "yd"] },
];
function triWP(ctx, tpl) {
  let [b, h] = legs(ctx, 6, 18, { tag: "twp" }); if (tpl.flat && h > b) [b, h] = [h, b];
  const u = ctx.rng.pick(tpl.us), A = b * h / 2;
  return { q: `${tpl.s(b, h, u)} ${tpl.ask}`, a: `${A} ${sq(u)}`, note: `${b} × ${h} ÷ 2 = ${A}`, chk: triChk(b, h, u),
    html: k => wpBody(k, { text: `${tpl.s(b, h, u)} <b>${tpl.ask}</b>`, unit: sq(u), ans: String(A), steps: `${b} × ${h} ÷ 2 = ${A}` }) };
}
function mg2bL3(ctx) {
  const out = {}, N = namer(ctx), [t1, t2] = ctx.fresh(TRI_WP, 2, x => `twp:${x.id}`);
  out.a = triWP(ctx, t1); out.b = triWP(ctx, t2);
  { const [b, h] = pick1(ctx, combos([[12, 48], [12, 48]]).filter(([b, h]) => b % 10 !== 5 && h % 10 !== 5 && b % 10 && h % 10 && b !== h), d => `test:${d.join("x")}`);
    const r10 = x => Math.round(x / 10) * 10, rb = r10(b), rh = r10(h), E = rb * rh / 2, u = ctx.rng.pick(["ft", "in", "m"]);
    out.c = { q: `Estimate the area of a right triangle with base ${b} ${u} and height ${h} ${u} (round each to the nearest ten).`, a: `about ${fmt(E)} ${sq(u)}`, note: `${rb} × ${rh} ÷ 2 = ${fmt(E)}`, chk: { t: "triest", b, h, u, expr: `test:${b}:${h}` },
      html: k => wpBody(k, { text: `A right triangle has a base of ${b} ${u} and a height of ${h} ${u}. <b>Estimate its area.</b> Round each number to the nearest ten first.`, unit: sq(u), ans: `about ${fmt(E)}`, steps: `${rb} × ${rh} ÷ 2 = ${fmt(E)}` }) }; }
  { const A = legs(ctx, 5, 14, { tag: "tcmpA" }), B = legs(ctx, 5, 14, { tag: "tcmpB" }); need(A[0] * A[1] !== B[0] * B[1], "two different areas");
    const x = A[0] * A[1] / 2, y = B[0] * B[1] / 2, w = x > y ? "A" : "B";
    out.d = { q: `Triangle A: base ${A[0]} cm, height ${A[1]} cm. Triangle B: base ${B[0]} cm, height ${B[1]} cm. Which has the greater area?`, a: `${w} (${x} and ${y} square centimeters)`, note: `${A[0]} × ${A[1]} ÷ 2 = ${x}; ${B[0]} × ${B[1]} ÷ 2 = ${y}`, chk: { t: "tricmp", A, B, expr: `tcmp:${A}:${B}` },
      html: k => cellbox(k, `Right triangle A: base ${A[0]} cm, height ${A[1]} cm.<br>Right triangle B: base ${B[0]} cm, height ${B[1]} cm. <b>Which has the greater area?</b>`, `<table class="tqa mg2t"><tr><td>A:</td><td>${blank(k, String(x), "xs")}</td><td class="small">sq cm</td></tr><tr><td>B:</td><td>${blank(k, String(y), "xs")}</td><td class="small">sq cm</td></tr></table>`, `<div class="row"><span>Greater:</span>${words(k, ["A", "B"], w === "A" ? 0 : 1)}</div>`) }; }
  { const [b, h] = legs(ctx, 4, 14, { tag: "tunit" }), u = ctx.rng.pick(["in", "cm", "ft", "m", "yd"]), opts = [LU[u], sq(u), cu(u)], A = b * h / 2;
    out.e = { q: `A right triangle has base ${b} ${u} and height ${h} ${u}. Area, and which unit? ${opts.join(" | ")}`, a: `${A} ${sq(u)}`, note: `${b} × ${h} ÷ 2 = ${A}`, chk: { t: "triunit", b, h, u, opts, expr: `tunit:${b}:${h}` },
      html: k => cellbox(k, `A right triangle has a base of ${b} ${u} and a height of ${h} ${u}. Find the area. <b>Circle the unit.</b>`, `<div class="row"><span>Area:</span>${blank(k, String(A), "xs")}</div><div class="mc1">${choices(k, opts, 1, "")}</div>`, "", `${b} × ${h} ÷ 2 = ${A}`) }; }
  { const [b, h] = legs(ctx, 5, 15, { tag: "tfix" }), u = ctx.rng.pick(["m", "ft", "in"]), who = N(), A = b * h / 2;
    out.f = { q: `${who} found the area of a right triangle with base ${b} ${u} and height ${h} ${u}: ${b} × ${h} = ${b * h} ${sq(u)}. Fix it.`, a: `${A} ${sq(u)}`, note: `${who} forgot to divide by 2`, chk: { t: "trifix", b, h, claim: b * h, u, expr: `tfix2:${b}:${h}` },
      html: k => wpBody(k, { text: `${who} found the area of a right triangle with base ${b} ${u} and height ${h} ${u}: <b>${b} × ${h} = ${b * h} ${sq(u)}</b>. <b>What did ${who} forget? Find the correct area.</b>`, unit: sq(u), ans: String(A), steps: `Divide by 2: ${b * h} ÷ 2 = ${A}` }) }; }
  return out;
}
register({ code: "5.MG.2.b", strand: "MG", title: "Area of a Right Triangle", levels: ["Use the formula", "Larger triangles", "Solve and estimate"], build: buildMG2b });

// ================================================================ 5.MG.2.c  volume as capacity
const VOL_Q = [
  { id: "y0", t: "how much water fills a fish tank", v: true },
  { id: "y1", t: "how much space is inside a closet", v: true },
  { id: "y2", t: "how much dirt fills a flower pot", v: true },
  { id: "y3", t: "how much cereal a box holds", v: true },
  { id: "y4", t: "how many cubes fill a box", v: true },
  { id: "y5", t: "how much a moving truck can hold", v: true },
  { id: "y6", t: "how much juice a pitcher holds", v: true },
  { id: "y7", t: "how much sand fills a sandbox", v: true },
  { id: "y8", t: "how much water a bathtub holds", v: true },
  { id: "y9", t: "how much air is inside a room", v: true },
  { id: "y10", t: "how many toys a toy chest holds", v: true },
  { id: "y11", t: "how much ice fills a cooler", v: true },
  { id: "y12", t: "how much soup a pot holds", v: true },
  { id: "y13", t: "how much milk a carton holds", v: true },
  { id: "y14", t: "how much space is inside a refrigerator", v: true },
  { id: "y15", t: "how many books a box holds", v: true },
  { id: "y16", t: "how much gravel fills a wheelbarrow", v: true },
  { id: "y17", t: "how much water fills a swimming pool", v: true },
  { id: "y18", t: "how much grain a silo holds", v: true },
  { id: "y19", t: "how much rice a jar holds", v: true },
  { id: "y20", t: "how much space is inside a tent", v: true },
  { id: "y21", t: "how much trash a trash can holds", v: true },
  { id: "y22", t: "how much mulch fills a garden bin", v: true },
  { id: "y23", t: "how much water a bucket holds", v: true },
  { id: "y24", t: "how much popcorn a bag holds", v: true },
  { id: "y25", t: "how many marbles fill a jar", v: true },
  { id: "y26", t: "how much space is inside a lunch box", v: true },
  { id: "y27", t: "how much gas a car's tank holds", v: true },
  { id: "y28", t: "how much dirt a dump truck holds", v: true },
  { id: "y29", t: "how much water an ice cube tray holds", v: true },
  { id: "y30", t: "how much space is inside a garage", v: true },
  { id: "y31", t: "how much yogurt a cup holds", v: true },
  { id: "y32", t: "how many oranges fill a crate", v: true },
  { id: "y33", t: "how much water a kiddie pool holds", v: true },
  { id: "y34", t: "how much space is inside a mailbox", v: true },
  { id: "y35", t: "how much soap a bottle holds", v: true },
  { id: "y36", t: "how much flour a canister holds", v: true },
  { id: "y37", t: "how many clothes a suitcase holds", v: true },
  { id: "y38", t: "how much space is inside an oven", v: true },
  { id: "y39", t: "how much water a watering can holds", v: true },
  { id: "y40", t: "how much sand a pail holds", v: true },
  { id: "y41", t: "how much lemonade a jug holds", v: true },
  { id: "y42", t: "how much room is inside a doghouse", v: true },
  { id: "y43", t: "how much space is inside a drawer", v: true },
  { id: "y44", t: "how much hay fills a barn loft", v: true },
  { id: "y45", t: "how much air a balloon holds", v: true },
  { id: "y46", t: "how much water a fishbowl holds", v: true },
  { id: "y47", t: "how much food a freezer holds", v: true },
  { id: "y48", t: "how much soil fills a raised garden bed", v: true },
  { id: "y49", t: "how many shoes a shoebox holds", v: true },
  { id: "n0", t: "how tall a door is", v: false },
  { id: "n1", t: "how much paper covers a bulletin board", v: false },
  { id: "n2", t: "how much of a wall the paint covers", v: false },
  { id: "n3", t: "how heavy a backpack is", v: false },
  { id: "n4", t: "how long a hallway is", v: false },
  { id: "n5", t: "how much fence goes around a yard", v: false },
  { id: "n6", t: "how far a walking trail goes", v: false },
  { id: "n7", t: "how much carpet covers a floor", v: false },
  { id: "n8", t: "how wide a window is", v: false },
  { id: "n9", t: "how heavy a watermelon is", v: false },
  { id: "n10", t: "how long a pencil is", v: false },
  { id: "n11", t: "how much grass covers a lawn", v: false },
  { id: "n12", t: "how far it is around a track", v: false },
  { id: "n13", t: "how tall a tree is", v: false },
  { id: "n14", t: "how much a puppy weighs", v: false },
  { id: "n15", t: "how much tile covers a kitchen floor", v: false },
  { id: "n16", t: "how long a jump rope is", v: false },
  { id: "n17", t: "how far a family drives to the beach", v: false },
  { id: "n18", t: "how much ribbon goes around a card", v: false },
  { id: "n19", t: "how wide a river is", v: false },
  { id: "n20", t: "how much a bag of apples weighs", v: false },
  { id: "n21", t: "how much wallpaper covers a wall", v: false },
  { id: "n22", t: "how long a train is", v: false },
  { id: "n23", t: "how much border goes around a poster", v: false },
  { id: "n24", t: "how tall a basketball hoop is", v: false },
  { id: "n25", t: "how much of the floor a rug covers", v: false },
  { id: "n26", t: "how far a ball is thrown", v: false },
  { id: "n27", t: "how heavy a bowling ball is", v: false },
  { id: "n28", t: "how long a swimming pool is", v: false },
  { id: "n29", t: "how much lace goes around a pillow", v: false },
  { id: "n30", t: "how wide a door is", v: false },
  { id: "n31", t: "how much a cat weighs", v: false },
  { id: "n32", t: "how deep a puddle is", v: false },
  { id: "n33", t: "how much of a table a tablecloth covers", v: false },
  { id: "n34", t: "how long a bridge is", v: false },
  { id: "n35", t: "how much fence goes around a garden", v: false },
  { id: "n36", t: "how tall a giraffe is", v: false },
  { id: "n37", t: "how much a dictionary weighs", v: false },
  { id: "n38", t: "how much paper covers a book", v: false },
  { id: "n39", t: "how long a snake is", v: false },
  { id: "n40", t: "how far a bike trail goes", v: false },
  { id: "n41", t: "how much plastic covers a window", v: false },
  { id: "n42", t: "how high a kite flies", v: false },
  { id: "n43", t: "how much a pumpkin weighs", v: false },
  { id: "n44", t: "how much trim goes around a door", v: false },
  { id: "n45", t: "how long a bus is", v: false },
  { id: "n46", t: "how much of a field the snow covers", v: false },
  { id: "n47", t: "how thick a book is", v: false },
  { id: "n48", t: "how much a suitcase weighs", v: false },
  { id: "n49", t: "how much tape goes around the edge of a table", v: false },
];
const volQ = (ctx, k, yes, tag = "volq") => { const out = ctx.fresh(VOL_Q.filter(x => x.v === yes && !ctx.used.has(`volv:${x.id}`)), k, x => `${tag}:${x.id}`); out.forEach(x => ctx.used.add(`volv:${x.id}`)); return out; };
/** A box filled with unit cubes; the student counts them. */
function cubeCount(ctx, l, w, h) {
  const V = l * w * h;
  return { q: `A box filled with unit cubes: ${l} long, ${w} wide, ${h} high. How many cubes?`, a: `${V} cubic units`, note: `${l} × ${w} = ${l * w} in a layer, ${h} ${h === 1 ? "layer" : "layers"}`, chk: { t: "vol", l, w, h, u: "", expr: `cubes:${l}:${w}:${h}` },
    html: k => `<div class="mg2c"><div class="svgwrap">${prismSVG({ l, w, h, u: 30, maxW: 230, maxH: 130 })}</div><div class="row"><span>Volume:</span>${blank(k, String(V), "xs")}<span class="small">cubic units</span></div>${kstep(k, `${l * w} in a layer × ${h} ${h === 1 ? "layer" : "layers"} = ${V}`)}</div>` };
}
function buildMG2c(ctx) {
  const t = "What Is Volume?";
  const yes = volQ(ctx, 4, true), no = volQ(ctx, 4, false), L1 = spreadVol(ctx, yes.concat(no));
  const it1 = L1.map(x => ({ q: `Is this about volume? ${x.t}`, a: x.v ? "Yes" : "No", note: "", chk: { t: "isvol", text: x.t, expr: `isvol:${x.id}` }, x }));
  recC(ctx, 1, it1);
  const s1 = sheet(ctx, 1, t, "Is it volume?", "Volume is how much space is inside something, or how much it can hold. Read each question. Circle Yes if it is about volume.",
    k => `<div class="mvrows">${it1.map((it, i) => `<div class="mrow"><span class="qn">${i + 1})</span><span class="mt">${it.x.t[0].toUpperCase() + it.x.t.slice(1)}?</span>${words(k, ["Yes", "No"], it.x.v ? 0 : 1)}</div>`).join("")}</div>`,
    [`<span>How much milk a jug holds? <span class="words"><span class="exon">Yes</span></span> That is volume. How tall the jug is? <span class="words"><span class="exon">No</span></span> That is length.</span>`, "How much milk a jug holds: Yes, volume. How tall the jug is: No, length."], PB);
  const D2 = banded(ctx, combos([[2, 6], [1, 4], [1, 4]]).filter(d => d[0] * d[1] * d[2] <= 60), [[4, 10], [8, 16], [12, 24], [16, 30], [24, 45], [30, 60]], d => d[0] * d[1] * d[2], "c2", prV).sort((x, y) => x[0] * x[1] * x[2] - y[0] * y[1] * y[2]);
  const it2 = D2.map(([l, w, h]) => cubeCount(ctx, l, w, h)); recC(ctx, 2, it2);
  const s2 = sheet(ctx, 2, t, "Count the cubes", "Each cube is 1 cubic unit. Count the cubes that fill each box. Count the cubes in one layer, then count the layers.",
    k => wpCells(numbered(it2.map(it => it.html(k))), ROWS3), [`<span class="svgwrap">${prismSVG({ l: 3, w: 2, h: 2, u: 14 })}</span><span>One layer has 3 × 2 = 6 cubes. There are 2 layers: 6 + 6 = <b>12 cubic units</b>.</span>`, "One layer has 3 × 2 = 6 cubes; 2 layers make 12 cubic units."], PB);
  const L3 = mg2cL3(ctx); recL(ctx, 3, L3, "abcdef");
  const s3 = sheet(ctx, 3, t, "Volume in real life", "Read each box. Think about how much space is inside.",
    k => wpCells([..."abcdef"].map(l => [l, L3[l].html(k)]), ROWS3), [`<span>Volume is measured in <b>cubic units</b>: cubic inches, cubic feet, cubic centimeters.</span>`, "Volume is measured in cubic units."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
/** Yes and No mixed: never three of the same in a row. */
function spreadVol(ctx, list) { for (let k = 0; k < 200; k++) { const s = ctx.rng.shuffle(list); if (s.every((x, i) => i < 2 || !(x.v === s[i - 1].v && x.v === s[i - 2].v)) && s.some((x, i) => i > 0 && x.v === s[i - 1].v)) return s; } return list; }   // not a plain Yes, No, Yes, No pattern
function mg2cL3(ctx) {
  const out = {}, N = namer(ctx);
  { const texts = ctx.rng.shuffle(volQ(ctx, 2, true, "volq3").concat(volQ(ctx, 2, false, "volq3"))), picked = texts.map((x, i) => (x.v ? i : -1)).filter(i => i >= 0);
    out.a = { q: `Circle every question about volume: ${texts.map(x => x.t).join(" | ")}`, a: picked.map(i => texts[i].t).join("; "), note: "", chk: { t: "volall", texts: texts.map(x => x.t), picked, expr: `vall:${texts.map(x => x.id).join(",")}` },
      html: k => cellbox(k, `Circle <b>every</b> question that is about volume.`, `<div class="mc1 mcsm">${choices(k, texts.map(x => x.t[0].toUpperCase() + x.t.slice(1) + "?"), picked, "")}</div>`) }; }
  { const A = dims(ctx, [[2, 5], [2, 4], [1, 3]], "vcmpA"), B = dims(ctx, [[2, 5], [2, 4], [1, 3]], "vcmpB", d => d[0] * d[1] * d[2] !== A[0] * A[1] * A[2]);
    const x = A[0] * A[1] * A[2], y = B[0] * B[1] * B[2], w = x > y ? "A" : "B";
    out.b = { q: `Box A holds ${A.join(" by ")} cubes; box B holds ${B.join(" by ")} cubes. Which holds more?`, a: `${w} (${x} and ${y} cubic units)`, note: "", chk: { t: "volcmp", A, B, expr: `vcmp:${A}:${B}` },
      html: k => cellbox(k, `<b>Which box holds more cubes?</b>`, `<div class="mg2s"><div><div class="mlab">A</div>${sv2(prismSVG({ l: A[0], w: A[1], h: A[2], u: 15, maxW: 110, maxH: 80 }))}</div><div><div class="mlab">B</div>${sv2(prismSVG({ l: B[0], w: B[1], h: B[2], u: 15, maxW: 110, maxH: 80 }))}</div></div>`,
        `<div class="row"><span>A:</span>${blank(k, String(x), "xs")}<span>B:</span>${blank(k, String(y), "xs")}${words(k, ["A", "B"], w === "A" ? 0 : 1)}</div>`) }; }
  { const perm3 = a => [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]].map(ix => ix.map(i => a[i]));
    const { u, opts } = pick1(ctx, ["in", "cm", "ft", "m", "yd"].flatMap(u => perm3([LU[u], sq(u), cu(u)]).map(opts => ({ u, opts }))), x => `vunit:${x.opts.join(",")}`);
    out.c = { q: `Which unit measures volume? ${opts.join(" | ")}`, a: cu(u), note: "Volume uses cubic units.", chk: { t: "volunit", opts, expr: `vunit:${u}` },
      html: k => cellbox(k, `<b>Which unit measures volume?</b> Circle it.`, `<div class="mc1">${choices(k, opts, opts.indexOf(cu(u)), "")}</div>`, "", "Volume uses cubic units.") }; }
  { const { L, per } = pick1(ctx, combos([[2, 9], [4, 15]]).map(([L, per]) => ({ L, per })), x => `layers:${x.L}:${x.per}`);
    out.d = { q: `A box holds ${L} layers of cubes. Each layer has ${per} cubes. How many cubes fill the box?`, a: `${L * per} cubes`, note: `${per} × ${L} = ${L * per}`, chk: { t: "calc", expr: `${per} × ${L}` },
      html: k => wpBody(k, { text: `A box holds ${L} layers of cubes. Each layer has ${per} cubes. <b>How many cubes fill the box?</b>`, unit: "cubes", ans: String(L * per), steps: `${per} × ${L} = ${L * per}` }) }; }
  { const VP = [["fish tank", "how much water the tank holds", "how much glass covers the front", "how tall the tank is"], ["lunch box", "how much food the box holds", "how much tape goes around the edge", "how long the box is"],
      ["swimming pool", "how much water fills the pool", "how much tile covers the floor of the pool", "how deep the pool is"], ["toy chest", "how many toys the chest holds", "how much paint covers the lid", "how wide the chest is"],
      ["sandbox", "how much sand fills the sandbox", "how much fence goes around it", "how long one side is"], ["refrigerator", "how much food fits inside", "how much paint covers the door", "how tall it is"],
      ["moving truck", "how much the truck can hold", "how much paint covers its side", "how long the truck is"], ["cereal box", "how much cereal the box holds", "how much paper covers the front", "how tall the box is"],
      ["planter", "how much soil fills the planter", "how much trim goes around the top edge", "how heavy the empty planter is"], ["closet", "how much space is inside the closet", "how much carpet covers its floor", "how tall its door is"],
      ["bathtub", "how much water fills the tub", "how much tile covers the wall by the tub", "how long the tub is"], ["shoebox", "how many cards fill the shoebox", "how much ribbon goes around its edge", "how wide the box is"]];
    const T = pick1(ctx, VP, x => `vpick:${x[0]}`), opts = ctx.rng.shuffle(T.slice(1)), ri = opts.indexOf(T[1]);
    out.e = { q: `Which tells the volume of a ${T[0]}? ${opts.join(" | ")}`, a: T[1], note: "", chk: { t: "volpick", opts, expr: `vpick:${T[0]}` },
      html: k => cellbox(k, `Which one tells the <b>volume</b> of a ${T[0]}? Circle it.`, `<div class="mc1 mcsm">${choices(k, opts, ri, "")}</div>`) }; }
  { const who = N(), [r, c, L] = pick1(ctx, combos([[2, 6], [3, 8], [2, 5]]).filter(([r, c]) => r !== c && r * c <= 40), d => `pack:${d.join("x")}`);
    out.f = { q: `${who} packs cubes in a box: ${r} rows of ${c} cubes in each layer, and ${L} layers. How many cubes?`, a: `${r * c * L} cubes`, note: `${r} × ${c} × ${L} = ${r * c * L}`, chk: { t: "calc", expr: `${r} × ${c} × ${L}` },
      html: k => wpBody(k, { text: `${who} packs cubes in a box. Each layer has ${r} rows of ${c} cubes. There are ${L} layers. <b>How many cubes are in the box?</b>`, unit: "cubes", ans: String(r * c * L), steps: `<div>${r} × ${c} = ${r * c} in a layer</div><div>${r * c} × ${L} = ${r * c * L}</div>` }) }; }
  return out;
}
const sv2 = svg => `<div class="svgwrap">${svg}</div>`;
register({ code: "5.MG.2.c", strand: "MG", title: "What Is Volume?", levels: ["Is it volume?", "Count the cubes", "Volume in real life"], build: buildMG2c });

// ================================================================ 5.MG.2.d  build the volume formula
function layerCell(l, w, h, k) {
  const V = l * w * h;
  return `<div class="mg2s"><div class="svgwrap">${prismSVG({ l, w, h, u: 34, maxW: 124, maxH: 140 })}</div><table class="tqa mg2t mg2nw"><tr><td>Top layer:</td><td>${blank(k, String(l * w), "xs")}</td></tr><tr><td>Layers:</td><td>${blank(k, String(h), "xs")}</td></tr><tr><td>Volume:</td><td>${blank(k, String(V), "xs")}</td></tr><tr><td></td><td class="small">cubic units</td></tr></table></div>`;
}
function lwhCell(l, w, h, k) {
  const V = l * w * h;
  return `<div class="mg2c"><div class="svgwrap">${prismSVG({ l, w, h, u: 28, maxW: 230, maxH: 120 })}</div><div class="row">${boxRow(k, [String(l), String(w), String(h), String(V)], ["×", "×", "="], "0.46in")}</div><div class="row small">length × width × height = cubic units</div></div>`;
}
function buildMG2d(ctx) {
  const t = "Build the Volume Formula";
  const D1 = banded(ctx, combos([[2, 6], [2, 4], [2, 5]]).filter(d => d[0] * d[1] * d[2] <= 80), [[8, 16], [12, 24], [18, 32], [24, 45], [30, 60], [40, 80]], d => d[0] * d[1] * d[2], "d1", prV).sort((x, y) => x[0] * x[1] * x[2] - y[0] * y[1] * y[2]);
  const it1 = D1.map(([l, w, h]) => ({ q: `Prism of cubes ${l} × ${w} × ${h}: cubes in a layer, layers, volume`, a: `${l * w}; ${h}; ${l * w * h} cubic units`, note: `${l * w} × ${h} = ${l * w * h}`, chk: { t: "vol", l, w, h, u: "", expr: `layer:${l}:${w}:${h}` }, html: k => layerCell(l, w, h, k) }));
  recC(ctx, 1, it1);
  const s1 = sheet(ctx, 1, t, "Count by layers", "Count the cubes in the top layer. Count the layers. Multiply to find the volume.",
    k => wpCells(numbered(it1.map(it => it.html(k))), ROWS3), [`<span>Top layer: 4 × 2 = <b>8</b> cubes. <b>3</b> layers. 8 × 3 = <b>24 cubic units</b>.</span>`, "Top layer 8 cubes, 3 layers: 8 × 3 = 24 cubic units."], PB);
  const D2 = banded(ctx, combos([[3, 8], [2, 5], [2, 6]]), [[18, 36], [30, 60], [48, 90], [72, 120], [100, 160], [120, 240]], d => d[0] * d[1] * d[2], "d2", prV).sort((x, y) => x[0] * x[1] * x[2] - y[0] * y[1] * y[2]);
  const it2 = D2.map(([l, w, h]) => ({ q: `Prism ${l} long, ${w} wide, ${h} high: l × w × h`, a: `${l * w * h} cubic units`, note: `${l} × ${w} × ${h} = ${l * w * h}`, chk: { t: "vol", l, w, h, u: "", expr: `lwh:${l}:${w}:${h}` }, html: k => lwhCell(l, w, h, k) }));
  recC(ctx, 2, it2);
  const s2 = sheet(ctx, 2, t, "Length × width × height", "Write the length, width, and height. Multiply them to find the volume.",
    k => wpCells(numbered(it2.map(it => it.html(k))), ROWS3), [`<span>5 long, 2 wide, 3 high: 5 × 2 × 3 = <b>30 cubic units</b>.</span>`, "5 long, 2 wide, 3 high: 5 × 2 × 3 = 30 cubic units."], PB);
  const L3 = mg2dL3(ctx); recL(ctx, 3, L3, "abcdef");
  const s3 = sheet(ctx, 3, t, "Use the formula", "Read each box. Volume = length × width × height.",
    k => wpCells([..."abcdef"].map(l => [l, L3[l].html(k)]), ROWS3), [`<span><b>Volume = length × width × height.</b> The top layer is length × width; the height counts the layers.</span>`, "Volume = length × width × height."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
function mg2dL3(ctx) {
  const out = {}, N = namer(ctx);
  { const [l, w, h] = dims(ctx, [[3, 9], [2, 6], [2, 6]], "d3a"), V = l * w * h;
    out.a = { q: `Volume of a rectangular prism = ___ × ___ × ___. Use the rule for a prism ${l} by ${w} by ${h}.`, a: `length × width × height; ${V} cubic units`, note: `${l} × ${w} × ${h} = ${V}`, chk: { t: "formula", f: "vol", d: [l, w, h], expr: `formula:vol:${l}:${w}:${h}` },
      html: k => cellbox(k, `Finish the rule. Use the words <b>length</b>, <b>width</b>, and <b>height</b>. Then use it.`, `<div class="mq">Volume of a rectangular prism =</div>`, `<div class="row">${blank(k, "length", "s")}${op("×")}${blank(k, "width", "s")}${op("×")}${blank(k, "height", "s")}</div><div class="row"><span>${l} long, ${w} wide, ${h} high:</span>${blank(k, String(V), "xs")}<span class="small">cubic units</span></div>`) }; }
  { const { L, per } = pick1(ctx, combos([[3, 9], [6, 20]]).map(([L, per]) => ({ L, per })), x => `layers:${x.L}:${x.per}`);
    out.b = { q: `A prism has ${L} layers with ${per} cubes in each layer. Volume?`, a: `${L * per} cubic units`, note: `${per} × ${L} = ${L * per}`, chk: { t: "calc", expr: `${per} × ${L}` },
      html: k => wpBody(k, { text: `A prism is built from ${L} layers of cubes. Each layer has ${per} cubes. <b>What is the volume?</b>`, unit: "cubic units", ans: String(L * per), steps: `${per} × ${L} = ${L * per}` }) }; }
  { const P = combos([[2, 6], [2, 5], [2, 5]]), same = ctx.v % 2 === 1, pairs = [];
    for (const A of P) for (const B of P) { const x = A[0] * A[1] * A[2], y = B[0] * B[1] * B[2]; if (A.join() < B.join() && (same ? x === y && A.slice().sort().join() !== B.slice().sort().join() : x !== y && Math.abs(x - y) <= 16)) pairs.push([A, B]); }
    const [A, B] = ctx.rng.next() < 0.5 ? pick1(ctx, pairs, ([A, B]) => `vsame:${A}:${B}`) : pick1(ctx, pairs, ([A, B]) => `vsame:${A}:${B}`).slice().reverse();
    const x = A[0] * A[1] * A[2], y = B[0] * B[1] * B[2];
    out.c = { q: `Is the volume of a ${A.join(" × ")} prism the same as a ${B.join(" × ")} prism?`, a: `${x === y ? "Yes" : "No"} (${x} and ${y})`, note: "", chk: { t: "volsame", A, B, expr: `vsame:${A}:${B}` },
      html: k => cellbox(k, `Prism A is ${A.join(" by ")}. Prism B is ${B.join(" by ")}. <b>Do they have the same volume?</b>`, `<div class="row"><span>A:</span>${blank(k, String(x), "xs")}<span>B:</span>${blank(k, String(y), "xs")}</div>`, `<div class="row">${words(k, ["Yes", "No"], x === y ? 0 : 1)}</div>`) }; }
  { const [l, w, h] = dims(ctx, [[3, 8], [2, 5], [2, 6]], "vfix"), who = N(), claim = l + w + h, V = l * w * h;
    out.d = { q: `${who} says the volume of a ${l} by ${w} by ${h} prism is ${claim} cubic units. Right? Correct volume?`, a: `No; ${V} cubic units`, note: `${who} added instead of multiplying`, chk: { t: "volfix", l, w, h, claim, expr: `vfix:${l}:${w}:${h}` },
      html: k => cellbox(k, `${who} says the volume of a ${l} by ${w} by ${h} prism is <b>${claim} cubic units</b>. Is ${who} right?`, `<div class="row">${words(k, ["Yes", "No"], 1)}</div>`, `<div class="row"><span>Correct volume:</span>${blank(k, String(V), "xs")}<span class="small">cubic units</span></div>`, `${l} × ${w} × ${h} = ${V}; ${who} added.`) }; }
  { const [l, w, h] = dims(ctx, [[4, 10], [2, 6], [2, 6]], "vbox"), V = l * w * h;
    out.e = { q: `A box is ${l} cubes long, ${w} cubes wide, and ${h} cubes tall. How many cubes fill it?`, a: `${V} cubes`, note: `${l} × ${w} × ${h} = ${V}`, chk: { t: "vol", l, w, h, u: "", expr: `vbox:${l}:${w}:${h}` },
      html: k => wpBody(k, { text: `A box is ${l} cubes long, ${w} cubes wide, and ${h} cubes tall. <b>How many cubes fill the box?</b>`, unit: "cubes", ans: String(V), steps: `${l} × ${w} × ${h} = ${V}` }) }; }
  { const [l, w, h] = dims(ctx, [[2, 8], [2, 5], [2, 6]], "vexpr"), opts = ctx.rng.shuffle([`${l} + ${w} + ${h}`, `${l} × ${w} × ${h}`, `${l} × ${w}`, `${w} × ${h}`].filter((v, i, s) => s.indexOf(v) === i)), ri = opts.indexOf(`${l} × ${w} × ${h}`);
    out.f = { q: `Which expression gives the volume of the ${l} by ${w} by ${h} prism? ${opts.join(" | ")}`, a: `${l} × ${w} × ${h}`, note: `= ${l * w * h}`, chk: { t: "volexpr", l, w, h, opts, expr: `vexpr:${l}:${w}:${h}` },
      html: k => cellbox(k, `A prism is ${l} long, ${w} wide, and ${h} high. <b>Circle the expression for its volume.</b>`, `<div class="o4ch">${choices(k, opts, ri, "")}</div>`) }; }
  return out;
}
register({ code: "5.MG.2.d", strand: "MG", title: "Build the Volume Formula", levels: ["Count by layers", "Length × width × height", "Use the formula"], build: buildMG2d });

// ================================================================ 5.MG.2.e  volume of rectangular prisms
function volLimits(code, l, w, h) { ce1Limits(code, l, "×", w, l * w); ce1Limits(code, l * w, "×", h, l * w * h); }
/** A labeled prism. mode 0: the multiplication in boxes, unit printed. mode 1: an answer line; the student writes the unit. */
function boxCell(l, w, h, u, k, mode = 0) {
  const V = l * w * h, pic = `<div class="svgwrap">${prismSVG({ l, w, h, u: 20, cubes: false, labels: { l: `${l} ${u}`, w: `${w} ${u}`, h: `${h} ${u}` }, maxW: 220, maxH: 110 })}</div>`;
  if (mode === 0) return `<div class="mg2c">${pic}<div class="row">${boxRow(k, [String(l), String(w), String(h), fmt(V)], ["×", "×", "="], "0.46in")}</div><div class="row small">${cu(u)}</div></div>`;
  return `<div class="mg2c">${pic}<div class="row"><span>Volume:</span>${blank(k, fmt(V), "s")}${blank(k, cu(u), "m")}</div>${kstep(k, `${l} × ${w} = ${fmt(l * w)}; ${fmt(l * w)} × ${h} = ${fmt(V)}`)}</div>`;
}
const boxItem = (ctx, l, w, h, u, mode) => { volLimits(ctx.code, l, w, h); return { q: `Prism ${l} ${u} by ${w} ${u} by ${h} ${u}. Volume?`, a: `${fmt(l * w * h)} ${cu(u)}`, note: `${l} × ${w} × ${h} = ${fmt(l * w * h)}`, chk: { t: "vol", l, w, h, u, expr: `box:${l}:${w}:${h}:${u}` }, html: k => boxCell(l, w, h, u, k, mode) }; };
function buildMG2e(ctx) {
  const t = "Volume of Rectangular Prisms";
  const D1 = banded(ctx, combos([[2, 10], [2, 7], [2, 7]]).filter(([l, w]) => w <= l), [[12, 30], [24, 48], [40, 80], [60, 120], [90, 180], [120, 280]], d => d[0] * d[1] * d[2], "e", prV);
  const u1 = ["cm", "cm", "cm", "in", "in", "in"];
  const L1 = D1.map(([l, w, h], i) => { if (w > l) [l, w] = [w, l]; return boxItem(ctx, l, w, h, u1[i], 0); });
  recC(ctx, 1, L1);
  const s1 = sheet(ctx, 1, t, "Use the formula", "Volume = length × width × height. Multiply. Write the volume in cubic units.",
    k => wpCells(numbered(L1.map(it => it.html(k))), ROWS3), [`<span>5 cm by 3 cm by 2 cm: 5 × 3 × 2 = <b>30 cubic centimeters</b>.</span>`, "5 cm by 3 cm by 2 cm: 5 × 3 × 2 = 30 cubic centimeters."], PB);
  const D2 = [[[8, 11], [4, 7], [3, 5]], [[9, 12], [5, 7], [4, 6]], [[10, 13], [5, 8], [4, 6]], [[10, 14], [6, 9], [4, 7]], [[12, 15], [7, 10], [5, 7]], [[12, 16], [8, 11], [6, 8]]].map(sp => dims(ctx, sp, "e"));
  const L2 = D2.map(([l, w, h]) => boxItem(ctx, l, w, h, ctx.rng.pick(["m", "cm", "ft", "in", "yd"]), 1)).sort((x, y) => x.chk.l * x.chk.w * x.chk.h - y.chk.l * y.chk.w * y.chk.h);
  recC(ctx, 2, L2);
  const s2 = sheet(ctx, 2, t, "Larger prisms", "Multiply length × width first. Then multiply by the height. Write the unit.",
    k => wpCells(numbered(L2.map(it => it.html(k))), ROWS3), [`<span>10 ft by 6 ft by 4 ft: 10 × 6 = 60, then 60 × 4 = <b>240 cubic feet</b>.</span>`, "10 ft by 6 ft by 4 ft: 10 × 6 = 60; 60 × 4 = 240 cubic feet."], PB);
  const L3 = mg2eL3(ctx); recL(ctx, 3, L3, "abcdef");
  const s3 = sheet(ctx, 3, t, "Solve problems", "Read each box. Find the volume. Write the unit.",
    k => wpCells([..."abcdef"].map(l => [l, L3[l].html(k)]), ROWS3), [`<span>A cube has equal edges. A cube with 3-inch edges: 3 × 3 × 3 = <b>27 cubic inches</b>.</span>`, "A cube with 3-inch edges: 3 × 3 × 3 = 27 cubic inches."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
const VOL_WP = [
  { id: "tank", s: (l, w, h, u) => `A fish tank is ${l} ${LU[u]} long, ${w} ${LU[u]} wide, and ${h} ${LU[u]} tall.`, ask: "What is the volume of the tank?", us: ["in"], d: [[16, 24], [8, 12], [10, 14]] },
  { id: "sand", s: (l, w, h, u) => `A sandbox is ${l} ${LU[u]} long and ${w} ${LU[u]} wide. The sand is ${h} ${lu(u, h)} deep.`, ask: "How much sand is in the sandbox?", us: ["ft"], d: [[5, 9], [4, 7], [1, 2]] },
  { id: "cereal", s: (l, w, h, u) => `A cereal box is ${l} ${LU[u]} wide, ${w} ${LU[u]} deep, and ${h} ${LU[u]} tall.`, ask: "What is the volume of the box?", us: ["cm"], d: [[18, 22], [5, 7], [26, 30]] },
  { id: "drawer", s: (l, w, h, u) => `A desk drawer is ${l} ${LU[u]} long, ${w} ${LU[u]} wide, and ${h} ${LU[u]} deep.`, ask: "How much space is inside the drawer?", us: ["in"], d: [[14, 20], [10, 14], [3, 5]] },
  { id: "planter", s: (l, w, h, u) => `A planter box is ${l} ${LU[u]} long, ${w} ${LU[u]} wide, and ${h} ${LU[u]} tall.`, ask: "How much soil fills the planter?", us: ["ft", "m"], d: [[4, 8], [2, 3], [2, 3]] },
  { id: "room", s: (l, w, h, u) => `A storage room is ${l} ${LU[u]} long, ${w} ${LU[u]} wide, and ${h} ${LU[u]} high.`, ask: "What is the volume of the room?", us: ["ft"], d: [[10, 14], [8, 12], [8, 9]] },
];
function volWP(ctx, tpl) {
  let [l, w, h] = dims(ctx, tpl.d, `vwp:${tpl.id}`); if (tpl.id !== "cereal" && w > l) [l, w] = [w, l];   // "long" is never shorter than "wide"
  const u = ctx.rng.pick(tpl.us), V = l * w * h; volLimits(ctx.code, l, w, h);
  return { q: `${tpl.s(l, w, h, u)} ${tpl.ask}`, a: `${fmt(V)} ${cu(u)}`, note: `${l} × ${w} × ${h} = ${fmt(V)}`, chk: { t: "vol", l, w, h, u, expr: `vwp:${tpl.id}:${l}:${w}:${h}` },
    html: k => wpBody(k, { text: `${tpl.s(l, w, h, u)} <b>${tpl.ask}</b>`, unit: cu(u), ans: fmt(V), steps: `<div>${l} × ${w} = ${fmt(l * w)}</div><div>${fmt(l * w)} × ${h} = ${fmt(V)}</div>` }) };
}
function mg2eL3(ctx) {
  const out = {}, ts = ctx.rng.shuffle(VOL_WP);
  out.a = volWP(ctx, ts[0]); out.b = volWP(ctx, ts[1]);
  { const { s, u } = pick1(ctx, range(2, 12).flatMap(s => ["in", "cm", "ft", "m", "yd"].map(u => ({ s, u }))), x => `cube:${x.s}:${x.u}`);
    out.c = { q: `A cube has edges of ${s} ${LU[u]}. What is its volume?`, a: `${s ** 3} ${cu(u)}`, note: `${s} × ${s} × ${s} = ${s ** 3}`, chk: { t: "vol", l: s, w: s, h: s, u, expr: `cube:${s}:${u}` },
      html: k => wpBody(k, { text: `A cube has edges of ${s} ${LU[u]}. <b>What is its volume?</b>`, unit: cu(u), ans: String(s ** 3), steps: `${s} × ${s} × ${s} = ${s ** 3}` }) }; }
  { const { A, B } = pick1(ctx, combos([[5, 12], [5, 12], [3, 6], [2, 5]]).filter(([a, b]) => a !== b).map(([a, b, w, h]) => ({ A: [a, w, h], B: [b, w, h] })), x => `vcmp2:${x.A}:${x.B}`);
    const x = A[0] * A[1] * A[2], y = B[0] * B[1] * B[2], big = x > y ? "A" : "B";
    out.d = { q: `Box A is ${A.join(" by ")} inches. Box B is ${B.join(" by ")} inches. Which holds more? How much more?`, a: `${big}; ${Math.abs(x - y)} cubic inches more`, note: `A: ${x}; B: ${y}`, chk: { t: "volcmp2", A, B, expr: `vcmp2:${A}:${B}` },
      html: k => wpBody(k, { text: `Box A is ${A.join(" in by ")} in. Box B is ${B.join(" in by ")} in. <b>Which box holds more? How much more?</b>`, unit: "cubic inches more", ans: `${big}; ${Math.abs(x - y)}`, steps: `<div>A: ${A.join(" × ")} = ${x}</div><div>B: ${B.join(" × ")} = ${y}</div><div>${Math.max(x, y)} − ${Math.min(x, y)} = ${Math.abs(x - y)}</div>` }) }; }
  { const [l, w, h, n] = pick1(ctx, combos([[2, 5], [2, 4], [2, 4], [2, 8]]), d => `nbox:${d.join("x")}`), V = l * w * h;
    out.e = { q: `Each box is ${l} ft by ${w} ft by ${h} ft. What is the volume of ${n} boxes?`, a: `${V * n} cubic feet`, note: `${l} × ${w} × ${h} = ${V}; ${V} × ${n} = ${V * n}`, chk: { t: "calc", expr: `${l} × ${w} × ${h} × ${n}` },
      html: k => wpBody(k, { text: `Each moving box is ${l} ft long, ${w} ft wide, and ${h} ft tall. <b>What is the total volume of ${n} boxes?</b>`, unit: "cubic feet", ans: String(V * n), steps: `<div>${l} × ${w} × ${h} = ${V}</div><div>${V} × ${n} = ${V * n}</div>` }) }; }
  { const [l, w, h] = dims(ctx, [[4, 12], [3, 7], [2, 6]], "vunit2"), u = ctx.rng.pick(["in", "cm", "ft", "m"]), opts = [LU[u], sq(u), cu(u)];
    out.f = { q: `Volume of a box ${l} by ${w} by ${h} ${LU[u]}, and the unit? ${opts.join(" | ")}`, a: `${fmt(l * w * h)} ${cu(u)}`, note: `${l} × ${w} × ${h} = ${l * w * h}`, chk: { t: "volunit2", l, w, h, u, opts, expr: `vunit2:${l}:${w}:${h}` },
      html: k => cellbox(k, `A box is ${l} ${u} long, ${w} ${u} wide, and ${h} ${u} tall. Find the volume. <b>Circle the unit.</b>`, `<div class="row"><span>Volume:</span>${blank(k, String(l * w * h), "xs")}</div><div class="mc1">${choices(k, opts, 2, "")}</div>`, "", `${l} × ${w} × ${h} = ${l * w * h}`) }; }
  return out;
}
register({ code: "5.MG.2.e", strand: "MG", title: "Volume of Rectangular Prisms", levels: ["Use the formula", "Larger prisms", "Solve problems"], build: buildMG2e });

// ================================================================ 5.MG.2.f  perimeter, area, or volume?
// Situations for perimeter (around the edge), area (covering a flat surface), and volume (filling the space inside), with a unit that fits.
const PAV = [
  { id: "P0", t: "gluing a ribbon around the edge of a picture", k: "P", u: "in" },
  { id: "P1", t: "putting a border around a bulletin board", k: "P", u: "ft" },
  { id: "P2", t: "hanging lights around the edge of a window", k: "P", u: "ft" },
  { id: "P3", t: "putting a fence around a garden", k: "P", u: "ft" },
  { id: "P4", t: "sewing lace around the edge of a tablecloth", k: "P", u: "in" },
  { id: "P5", t: "walking once around a field", k: "P", u: "yd" },
  { id: "P6", t: "putting a fence around a playground", k: "P", u: "m" },
  { id: "P7", t: "putting a fence around a dog park", k: "P", u: "m" },
  { id: "P8", t: "gluing trim around the edge of a card", k: "P", u: "cm" },
  { id: "P9", t: "running once around a track", k: "P", u: "m" },
  { id: "P10", t: "putting a frame around a painting", k: "P", u: "in" },
  { id: "P11", t: "putting edging around a flower bed", k: "P", u: "ft" },
  { id: "P12", t: "taping the edges of a desk", k: "P", u: "in" },
  { id: "P13", t: "putting a rope around a boxing ring", k: "P", u: "ft" },
  { id: "P14", t: "placing stones around a sandbox", k: "P", u: "ft" },
  { id: "P15", t: "hanging lights around the edge of a roof", k: "P", u: "ft" },
  { id: "P16", t: "nailing a wood strip around the bottom of a room's walls", k: "P", u: "ft" },
  { id: "P17", t: "sewing a border around a quilt", k: "P", u: "in" },
  { id: "P18", t: "walking around a city block", k: "P", u: "m" },
  { id: "P19", t: "putting a fence around a horse pen", k: "P", u: "yd" },
  { id: "P20", t: "gluing yarn around the edge of a sign", k: "P", u: "cm" },
  { id: "P21", t: "riding a bike once around a park", k: "P", u: "m" },
  { id: "P22", t: "putting a frame around a mirror", k: "P", u: "in" },
  { id: "P23", t: "sewing ribbon around the edge of a pillow", k: "P", u: "in" },
  { id: "P24", t: "putting a fence around a swimming pool", k: "P", u: "m" },
  { id: "P25", t: "sewing a border around a rug", k: "P", u: "ft" },
  { id: "P26", t: "drawing a chalk line around a game court", k: "P", u: "ft" },
  { id: "P27", t: "putting trim around a door", k: "P", u: "in" },
  { id: "P28", t: "putting a fence around a chicken coop", k: "P", u: "ft" },
  { id: "P29", t: "gluing lace around the edge of a valentine", k: "P", u: "cm" },
  { id: "P30", t: "putting tape around the edge of a poster", k: "P", u: "cm" },
  { id: "P31", t: "jogging once around a soccer field", k: "P", u: "yd" },
  { id: "P32", t: "putting a fence around a farm field", k: "P", u: "yd" },
  { id: "P33", t: "hanging a paper chain around a classroom door", k: "P", u: "ft" },
  { id: "P34", t: "putting a metal edge around a table top", k: "P", u: "in" },
  { id: "P35", t: "sewing a border around a flag", k: "P", u: "cm" },
  { id: "A0", t: "planting grass to cover a yard", k: "A", u: "yd" },
  { id: "A1", t: "covering a floor with carpet", k: "A", u: "ft" },
  { id: "A2", t: "covering a kitchen floor with tiles", k: "A", u: "ft" },
  { id: "A3", t: "covering the top of a table with paper", k: "A", u: "in" },
  { id: "A4", t: "how much space a poster covers on a wall", k: "A", u: "cm" },
  { id: "A5", t: "painting a wall", k: "A", u: "ft" },
  { id: "A6", t: "covering a hallway with a rug", k: "A", u: "ft" },
  { id: "A7", t: "covering a wall with wallpaper", k: "A", u: "ft" },
  { id: "A8", t: "covering a bulletin board with paper", k: "A", u: "ft" },
  { id: "A9", t: "painting a door", k: "A", u: "ft" },
  { id: "A10", t: "covering a table with a tablecloth", k: "A", u: "in" },
  { id: "A11", t: "covering a book with paper", k: "A", u: "cm" },
  { id: "A12", t: "covering a gym floor with mats", k: "A", u: "ft" },
  { id: "A13", t: "putting a cover over a swimming pool", k: "A", u: "m" },
  { id: "A14", t: "painting the top of a desk", k: "A", u: "in" },
  { id: "A15", t: "covering a garden bed with straw", k: "A", u: "ft" },
  { id: "A16", t: "covering a roof with solar panels", k: "A", u: "m" },
  { id: "A17", t: "covering the top of a cake with frosting", k: "A", u: "in" },
  { id: "A18", t: "covering a window with paper", k: "A", u: "in" },
  { id: "A19", t: "covering a soccer field with grass", k: "A", u: "m" },
  { id: "A20", t: "covering a bed with a blanket", k: "A", u: "in" },
  { id: "A21", t: "covering a parking lot with blacktop", k: "A", u: "m" },
  { id: "A22", t: "covering the floor under a desk with a mat", k: "A", u: "ft" },
  { id: "A23", t: "covering a board with fabric", k: "A", u: "cm" },
  { id: "A24", t: "painting a mural on a wall", k: "A", u: "m" },
  { id: "A25", t: "covering the sand with a beach towel", k: "A", u: "ft" },
  { id: "A26", t: "putting tiles on a bathroom wall", k: "A", u: "ft" },
  { id: "A27", t: "covering a stage with a rug", k: "A", u: "ft" },
  { id: "A28", t: "painting a tennis court", k: "A", u: "m" },
  { id: "A29", t: "covering the floor of a tent with a mat", k: "A", u: "ft" },
  { id: "A30", t: "covering a map with clear plastic", k: "A", u: "in" },
  { id: "A31", t: "painting a sign", k: "A", u: "in" },
  { id: "A32", t: "covering a table with a puzzle", k: "A", u: "in" },
  { id: "A33", t: "covering a desk with a mat", k: "A", u: "in" },
  { id: "A34", t: "covering the grass with a picnic blanket", k: "A", u: "ft" },
  { id: "A35", t: "covering a cookie sheet with foil", k: "A", u: "in" },
  { id: "V0", t: "filling a sandbox with sand", k: "V", u: "ft" },
  { id: "V1", t: "filling a box with packing peanuts", k: "V", u: "in" },
  { id: "V2", t: "filling a fish tank with water", k: "V", u: "in" },
  { id: "V3", t: "filling a planter with soil", k: "V", u: "ft" },
  { id: "V4", t: "packing a moving truck", k: "V", u: "ft" },
  { id: "V5", t: "filling a pool with water", k: "V", u: "ft" },
  { id: "V6", t: "filling a jewelry box with beads", k: "V", u: "cm" },
  { id: "V7", t: "filling a toy chest with toys", k: "V", u: "in" },
  { id: "V8", t: "filling a freezer with ice", k: "V", u: "ft" },
  { id: "V9", t: "filling a jar with marbles", k: "V", u: "cm" },
  { id: "V10", t: "filling a bin with mulch", k: "V", u: "ft" },
  { id: "V11", t: "filling a cooler with ice", k: "V", u: "in" },
  { id: "V12", t: "filling a dump truck with dirt", k: "V", u: "yd" },
  { id: "V13", t: "filling a closet with boxes", k: "V", u: "ft" },
  { id: "V14", t: "filling a lunch box with food", k: "V", u: "in" },
  { id: "V15", t: "filling a raised garden bed with soil", k: "V", u: "ft" },
  { id: "V16", t: "filling a crate with oranges", k: "V", u: "in" },
  { id: "V17", t: "filling a wheelbarrow with gravel", k: "V", u: "ft" },
  { id: "V18", t: "filling a pencil box with crayons", k: "V", u: "cm" },
  { id: "V19", t: "filling a bathtub with water", k: "V", u: "ft" },
  { id: "V20", t: "filling a storage shed with boxes", k: "V", u: "ft" },
  { id: "V21", t: "filling a shoebox with cards", k: "V", u: "cm" },
  { id: "V22", t: "filling a drawer with socks", k: "V", u: "in" },
  { id: "V23", t: "filling a cereal box with cereal", k: "V", u: "cm" },
  { id: "V24", t: "filling a garbage can with leaves", k: "V", u: "ft" },
  { id: "V25", t: "filling an ice cube tray with water", k: "V", u: "cm" },
  { id: "V26", t: "filling a kiddie pool with water", k: "V", u: "ft" },
  { id: "V27", t: "filling a backpack with books", k: "V", u: "in" },
  { id: "V28", t: "filling a mailbox with letters", k: "V", u: "in" },
  { id: "V29", t: "filling a gift box with tissue paper", k: "V", u: "in" },
  { id: "V30", t: "filling a laundry basket with clothes", k: "V", u: "in" },
  { id: "V31", t: "filling a barn loft with hay", k: "V", u: "yd" },
  { id: "V32", t: "filling a train car with coal", k: "V", u: "yd" },
  { id: "V33", t: "filling a flower box with dirt", k: "V", u: "in" },
  { id: "V34", t: "filling a suitcase with clothes", k: "V", u: "in" },
  { id: "V35", t: "filling a refrigerator with food", k: "V", u: "ft" },
];
const PAVU = PAV;
const PAVW = { P: "perimeter", A: "area", V: "volume" }, PAVN = ["Perimeter", "Area", "Volume"];
/** n situations, as evenly split among perimeter, area, and volume as n allows. */
function pavPick(ctx, n, tag = "pav") {
  const out = [], order = ctx.rng.shuffle(["P", "A", "V"]);
  for (let i = 0; i < n; i++) { const x = ctx.one(PAV.filter(y => y.k === order[i % 3] && !ctx.used.has(`pavv:${y.id}`)), y => `${tag}:${y.id}`); ctx.used.add(`pavv:${x.id}`); out.push(x); }
  return out;
}
function buildMG2f(ctx) {
  const t = "Perimeter, Area, or Volume?";
  const P9 = pavPick(ctx, 9); let L1 = P9; for (let k = 0; k < 200; k++) { L1 = ctx.rng.shuffle(P9); if (L1.every((x, i) => i < 2 || !(x.k === L1[i - 1].k && x.k === L1[i - 2].k))) break; }
  const it1 = L1.map(x => ({ q: `${x.t}: perimeter, area, or volume?`, a: PAVW[x.k], note: "", chk: { t: "pav", text: x.t, expr: `pav:${x.id}` }, x }));
  recC(ctx, 1, it1);
  const s1 = sheet(ctx, 1, t, "Choose one", "Perimeter is the distance around. Area covers a flat surface. Volume fills the space inside. Circle one word for each.",
    k => `<div class="mvrows">${it1.map((it, i) => `<div class="mrow"><span class="qn">${i + 1})</span><span class="mt">${it.x.t[0].toUpperCase() + it.x.t.slice(1)}</span>${words(k, PAVN, "PAV".indexOf(it.x.k))}</div>`).join("")}</div>`,
    [`<span>Putting a fence around a yard:</span><span class="words"><span class="exon">Perimeter</span></span><span>The fence goes around the edge.</span>`, "Putting a fence around a yard: perimeter (the fence goes around the edge)."], PB);
  const ks = ctx.rng.shuffle(["P", "A", "V", "P", "A", "V"]), it2 = ks.map(kd => { const x = ctx.one(PAVU.filter(y => y.k === kd && !ctx.used.has(`pavv:${y.id}`)), y => `pavu:${y.id}`); ctx.used.add(`pavv:${x.id}`); const units = [LU[x.u], sq(x.u), cu(x.u)], ui = "PAV".indexOf(kd);
    return { q: `${x.t}: which measure, and which unit? (${units.join(", ")})`, a: `${PAVW[kd]}; ${units[ui]}`, note: "", chk: { t: "pavu", text: x.t, units, expr: `pavu:${x.id}` }, x, units, ui }; });
  recC(ctx, 2, it2);
  const s2 = sheet(ctx, 2, t, "Choose the measure and the unit", "Circle perimeter, area, or volume. Then circle the unit that goes with it.",
    k => `<div class="mvrows">${it2.map((it, i) => `<div class="mrow2"><div class="mrt"><span class="qn">${i + 1})</span><span>${it.x.t[0].toUpperCase() + it.x.t.slice(1)}</span></div><div class="mro mro2">${words(k, PAVN, it.ui)}<span class="msep"></span>${words(k, it.units, it.ui)}</div></div>`).join("")}</div>`,
    [`<span>Perimeter → feet. Area → <b>square</b> feet. Volume → <b>cubic</b> feet.</span>`, "Perimeter: feet. Area: square feet. Volume: cubic feet."], PB);
  const L3 = mg2fL3(ctx); recL(ctx, 3, L3, "abcdef");
  const s3 = sheet(ctx, 3, t, "Choose, then solve", "Read each box. Decide if it is perimeter, area, or volume. Then solve.",
    k => wpCells([..."abcdef"].map(l => [l, L3[l].html(k)]), ROWS3), [`<span>A rug 6 ft by 4 ft covers the floor: <b>area</b>, 6 × 4 = 24 square feet.</span>`, "A rug 6 ft by 4 ft covers the floor: area, 6 × 4 = 24 square feet."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
const PAV_WP = [
  { id: "garden", k: "P", name: "garden", ask: "How much fence goes around it?", us: ["ft"], d: [[5, 13], [3, 9]] },
  { id: "frame", k: "P", name: "picture", ask: "How much ribbon goes around the edge?", us: ["in"], d: [[5, 14], [3, 9]] },
  { id: "field", k: "P", name: "field", ask: "How far is it to walk once around it?", us: ["m"], d: [[5, 13], [3, 9]] },
  { id: "rug", k: "A", name: "rug", ask: "How much floor does it cover?", us: ["ft"], d: [[5, 14], [3, 8]] },
  { id: "poster", k: "A", name: "poster", ask: "How much of the wall does it cover?", us: ["in"], d: [[5, 14], [3, 9]] },
  { id: "lawn", k: "A", name: "lawn", ask: "How much grass covers it?", us: ["yd"], d: [[5, 14], [3, 9]] },
  { id: "box", k: "V", name: "box", ask: "How much does it hold?", us: ["in"], d: [[6, 12], [4, 8], [3, 6]] },
  { id: "shed", k: "V", name: "shed", ask: "How much space is inside?", us: ["ft"], d: [[6, 10], [5, 8], [7, 8]] },
  { id: "dogpark", k: "P", name: "dog park", ask: "How much fence goes around it?", us: ["m"], d: [[12, 30], [8, 20]] },
  { id: "floor", k: "A", name: "classroom floor", ask: "How much tile covers it?", us: ["ft"], d: [[20, 35], [15, 30]] },
  { id: "chest", k: "V", name: "toy chest", ask: "How much does it hold?", us: ["in"], d: [[24, 36], [12, 18], [12, 18]] },
];
/** A story with numbers; the student circles the measure, then solves. kind: P, A, or V. */
function pavWP(ctx, kind) {
  const tpl = ctx.one(PAV_WP.filter(x => x.k === kind), x => `pavwp:${x.id}`), u = tpl.us[0];
  let d = dims(ctx, tpl.d, `pavd:${tpl.id}`, x => kind === "V" || x[0] !== x[1]);
  if (kind !== "V" && d[1] > d[0]) d = [d[1], d[0]];
  const v = kind === "P" ? 2 * (d[0] + d[1]) : kind === "A" ? d[0] * d[1] : d[0] * d[1] * d[2], unit = kind === "P" ? LU[u] : kind === "A" ? sq(u) : cu(u);
  const steps = kind === "P" ? `${d[0]} + ${d[1]} + ${d[0]} + ${d[1]} = ${v}` : `${d.join(" × ")} = ${fmt(v)}`, text = `${artN(d[0])} ${d.join(` ${u} by `)} ${u} ${tpl.name}.`;
  return { q: `${text} ${tpl.ask}`, a: `${PAVW[kind]}; ${fmt(v)} ${unit}`, note: steps, chk: { t: "pavcalc", kind, d, u, expr: `pavc:${tpl.id}:${d.join(":")}` },
    html: k => wpBody(k, { text: `${text} <b>${tpl.ask}</b>`, model: `<div class="row">${words(k, PAVN, "PAV".indexOf(kind))}</div>`, unit: "", ans: `${fmt(v)} ${unit}`, steps }) };
}
function mg2fL3(ctx) {
  const ks = ctx.rng.shuffle(["P", "A", "V", "P", "A", "V"]), out = {}; ctx.used.forEach(id => { if (String(id).startsWith("pavwp:")) ctx.used.delete(id); });
  [..."abcdef"].forEach((l, i) => { out[l] = pavWP(ctx, ks[i]); });
  return out;
}
register({ code: "5.MG.2.f", strand: "MG", title: "Perimeter, Area, or Volume?", levels: ["Choose one", "Choose the measure and the unit", "Choose, then solve"], build: buildMG2f });

// ================================================================ 5.MG.2.g  word problems
const PER_WP = [
  { id: "garden", shape: "rect", s: u => `A garden is a rectangle. Its sides are shown.`, ask: "How much fence is needed to go all the way around?", us: ["ft", "m", "yd"] },
  { id: "pen", shape: "tri", s: u => `A pen for goats is shaped like a triangle.`, ask: "How much fence goes around the pen?", us: ["ft", "m"] },
  { id: "frame", shape: "square", s: u => `A square picture needs a ribbon around its edge.`, ask: "How long is the ribbon?", us: ["in", "cm"] },
  { id: "house", shape: "house", s: u => `A sign is shaped like a house. Lights go around its edge.`, ask: "How long is the string of lights?", us: ["ft", "in"] },
  { id: "patio", shape: "hex", s: u => `A patio is shaped like a hexagon with equal sides.`, ask: "What is the perimeter of the patio?", us: ["ft", "m"] },
];
const POLY = {
  rect: combos([[6, 20], [3, 18]]).filter(([a, b]) => b <= a - 2),
  square: range(3, 20).map(a => [a]),
  tri: combos([[6, 15], [4, 13], [4, 13]]).filter(([a, b, c]) => a < b + c && b !== c && a !== b && a !== c && Math.max(b, c) < a),
  house: combos([[3, 7], [4, 9], [4, 14]]).map(([h, wall, roof]) => [2 * h, wall, roof]).filter(([bw, , roof]) => roof >= bw / 2 + 1 && roof <= bw),
  hex: range(2, 15).map(a => [a]),
};
function polyDims(ctx, shape) { return ctx.one(POLY[shape], d => `poly:${shape}:${d.join("x")}`); }
function perWP(ctx, tpl) {
  const u = ctx.rng.pick(tpl.us), d = polyDims(ctx, tpl.shape), sides = polySides(tpl.shape, d), P = sides.reduce((a, b) => a + b, 0);
  return { q: `${tpl.s(u)} Sides: ${sides.join(", ")} ${u}. ${tpl.ask}`, a: `${P} ${LU[u]}`, note: `${sides.join(" + ")} = ${P}`, chk: { t: "per", sides, u, expr: `per:${tpl.id}:${d.join("x")}` },
    html: (k, big = true) => wpBody(k, { text: `${tpl.s(u)} <b>${tpl.ask}</b>`, model: `<div class="svgwrap mgm">${polySVG(tpl.shape, d, u, big ? 220 : 130, big ? 130 : 44)}</div>`, unit: LU[u], ans: String(P), steps: `${sides.join(" + ")} = ${P}`, work: false }) };
}
const AREA_WP = [
  { id: "rug", shape: "rect", s: (a, b, u) => `A rug is ${a} ${LU[u]} long and ${b} ${LU[u]} wide.`, ask: "How much floor does the rug cover?", us: ["ft", "m"], d: [[5, 12], [3, 8]] },
  { id: "board", shape: "rect", s: (a, b, u) => `A bulletin board is ${a} ${LU[u]} wide and ${b} ${LU[u]} tall.`, ask: "What is the area of the board?", us: ["ft"], d: [[5, 12], [3, 6]] },
  { id: "tilesq", shape: "square", s: (a, b, u) => `A square table top has sides of ${a} ${LU[u]}.`, ask: "What is the area of the table top?", us: ["in"], d: [[15, 40]] },
  { id: "lawn", shape: "rect", s: (a, b, u) => `A lawn is ${a} ${LU[u]} long and ${b} ${LU[u]} wide.`, ask: "How much grass is needed to cover it?", us: ["yd", "m"], d: [[10, 25], [6, 15]] },
  { id: "sail", shape: "rtri", s: (a, b, u) => `A sail is a right triangle with a base of ${a} ${LU[u]} and a height of ${b} ${LU[u]}.`, ask: "What is the area of the sail?", us: ["ft", "m"] },
  { id: "bed", shape: "rtri", s: (a, b, u) => `A flower bed is a right triangle. Its legs are ${a} ${LU[u]} and ${b} ${LU[u]}.`, ask: "How much ground does the flower bed cover?", us: ["ft", "yd"] },
];
function areaWP(ctx, tpl) {
  const u = ctx.rng.pick(tpl.us);
  let a, b;
  if (tpl.shape === "rtri") [a, b] = legs(ctx, 4, 18, { tag: `area:${tpl.id}` }); else if (tpl.shape === "square") { a = pick1(ctx, range(...tpl.d[0]), x => `sqa:${x}`); b = a; } else { [a, b] = dims(ctx, tpl.d, `area:${tpl.id}`, d => d[0] !== d[1]); if (b > a) [a, b] = [b, a]; }
  ce1Limits(ctx.code, a, "×", b, a * b);
  const A = tpl.shape === "rtri" ? a * b / 2 : a * b, steps = tpl.shape === "rtri" ? `${a} × ${b} ÷ 2 = ${A}` : `${a} × ${b} = ${A}`;
  const model = big => tpl.shape === "rtri" ? rightTriSVG({ b: a, h: b, bl: `${a} ${u}`, hl: `${b} ${u}`, maxW: big ? 200 : 130, maxH: big ? 120 : 52, minS: 34 }) : polySVG(tpl.shape === "square" ? "square" : "rect", tpl.shape === "square" ? [a] : [a, b], u, big ? 200 : 130, big ? 110 : 52);
  return { q: `${tpl.s(a, b, u)} ${tpl.ask}`, a: `${fmt(A)} ${sq(u)}`, note: steps, chk: tpl.shape === "rtri" ? triChk(a, b, u) : { t: "rect", l: a, w: b, u, expr: `rect:${tpl.id}:${a}:${b}` },
    html: (k, big = true) => wpBody(k, { text: `${tpl.s(a, b, u)} <b>${tpl.ask}</b>`, model: big === "none" ? "" : `<div class="svgwrap mgm">${model(big)}</div>`, unit: sq(u), ans: fmt(A), steps, work: big === "none" }) };
}
function buildMG2g(ctx) {
  const t = "Measurement Word Problems";
  const P1 = [...["square", "rect", "tri"].map(sh => PER_WP.find(x => x.shape === sh)), ctx.rng.pick(PER_WP.filter(x => ["hex", "house"].includes(x.shape)))], order = ["square", "rect", "tri", "hex", "house"];
  P1.sort((x, y) => order.indexOf(x.shape) - order.indexOf(y.shape));
  const L1 = P1.map(tp => perWP(ctx, tp)); recC(ctx, 1, L1);
  const s1 = sheet(ctx, 1, t, "Perimeter", "Perimeter is the distance around. Add the lengths of all the sides. Write the unit.",
    k => wpCells(numbered(L1.map(it => it.html(k))), ROWS2),
    [`<span>A rectangle 8 ft by 3 ft: 8 + 3 + 8 + 3 = <b>22 feet</b> around.</span>`, "A rectangle 8 ft by 3 ft: 8 + 3 + 8 + 3 = 22 feet around."], PB);
  const A2 = [AREA_WP.find(x => x.shape === "square"), ...ctx.rng.shuffle(AREA_WP.filter(x => x.shape === "rect")).slice(0, 2), ctx.rng.pick(AREA_WP.filter(x => x.shape === "rtri"))];
  const L2 = A2.map(tp => areaWP(ctx, tp)); recC(ctx, 2, L2);
  const s2 = sheet(ctx, 2, t, "Area", "Area covers a flat surface. Rectangle: length × width. Right triangle: base × height ÷ 2. Write square units.",
    k => wpCells(numbered(L2.map(it => it.html(k))), ROWS2),
    [exParts([["Rectangle", "7 ft by 4 ft: 7 × 4 = <b>28 square feet</b>"], ["Right triangle", "6 m and 5 m: 6 × 5 ÷ 2 = <b>15 square meters</b>"]]), "Rectangle 7 ft by 4 ft: 28 square feet. Right triangle 6 m and 5 m: 15 square meters."], PB);
  const L3 = mg2gL3(ctx); recL(ctx, 3, L3, "abcdef");
  const s3 = sheet(ctx, 3, t, "Perimeter, area, and volume", "Read each box. Decide what to find. Solve and write the unit.",
    k => wpCells([..."abcdef"].map(l => [l, L3[l].html(k, false)]), ["minmax(0,1.12fr)", "minmax(0,0.97fr)", "minmax(0,0.91fr)"]), [`<span>Around → perimeter (feet). Covers → area (square feet). Fills → volume (cubic feet).</span>`, "Around: perimeter; covers: area; fills: volume."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
function mg2gL3(ctx) {
  const out = {}, N = namer(ctx);
  out.a = perWP(ctx, ctx.rng.pick(PER_WP.filter(x => x.shape === "rect" || x.shape === "tri")));
  { const ab = areaWP(ctx, ctx.rng.pick(AREA_WP.filter(x => x.shape === "rect"))); out.b = Object.assign({}, ab, { html: k => ab.html(k, "none") }); }
  out.c = volWP(ctx, ctx.rng.pick(VOL_WP.filter(x => x.id !== "cereal")));
  // d: two steps: two rugs
  { const [a, b, c, d] = pick1(ctx, combos([[5, 10], [3, 6], [3, 7], [2, 5]]).filter(([a, b, c, d]) => a > b && c > d && a * b !== c * d), x => `rugs:${x.join("x")}`), who = N();
    out.d = { q: `${who} has two rugs: ${a} ft by ${b} ft and ${c} ft by ${d} ft. How much floor do they cover together?`, a: `${a * b + c * d} square feet`, note: `${a * b} + ${c * d}`, chk: { t: "calc", expr: `${a} × ${b} + ${c} × ${d}` },
      html: k => wpBody(k, { text: `${who} has two rugs. One is ${a} ft by ${b} ft. The other is ${c} ft by ${d} ft. <b>How much floor do the two rugs cover in all?</b>`, unit: "square feet", ans: String(a * b + c * d), steps: `<div>${a} × ${b} = ${a * b}</div><div>${c} × ${d} = ${c * d}</div><div>${a * b} + ${c * d} = ${a * b + c * d}</div>` }) }; }
  // e: fence left over
  { const [l, w, extra] = pick1(ctx, combos([[8, 20], [4, 9], [5, 20]]), x => `left:${x[0]}x${x[1]}`), P = 2 * (l + w), have = P + extra;
    out.e = { q: `A garden is ${l} m by ${w} m. Fence needed around it? There are ${have} m of fence. How much is left over?`, a: `${have - P} meters`, note: `${l} + ${w} + ${l} + ${w} = ${P}; ${have} − ${P} = ${have - P}`, chk: { t: "calc", expr: `${have} − ${l} − ${w} − ${l} − ${w}` },
      html: k => wpBody(k, { text: `A garden is ${l} m long and ${w} m wide. A farmer has ${have} m of fence to go around it. <b>How much fence will be left over?</b>`, unit: "meters", ans: String(have - P), steps: `<div>${l} + ${w} + ${l} + ${w} = ${P}</div><div>${have} − ${P} = ${have - P}</div>` }) }; }
  // f: tiles: area of a floor with 1-foot tiles
  { const [l, w] = pick1(ctx, combos([[6, 15], [4, 12]]).filter(([l, w]) => l > w), x => `tiles:${x.join("x")}`);
    out.f = { q: `A floor is ${l} ft by ${w} ft. Each tile covers 1 square foot. How many tiles cover the floor?`, a: `${l * w} tiles`, note: `${l} × ${w}`, chk: { t: "rect", l, w, u: "ft", expr: `tiles:${l}:${w}` },
      html: k => wpBody(k, { text: `A floor is ${l} ft long and ${w} ft wide. Each tile covers 1 square foot. <b>How many tiles cover the floor?</b>`, unit: "tiles", ans: String(l * w), steps: `${l} × ${w} = ${l * w}` }) }; }
  return out;
}
register({ code: "5.MG.2.g", strand: "MG", title: "Measurement Word Problems", levels: ["Perimeter", "Area", "Perimeter, area, and volume"], build: buildMG2g });

// ================================================================ 5.MG.2  review (a–g)
function buildMG2(ctx) {
  const t = "Perimeter, Area, and Volume Review";
  // Level 1: area by counting, right-triangle area, volume by counting, P/A/V choice
  const [gb, gh] = legs(ctx, 2, 7, { maxA: 20, tag: "r1g" }), [tb, th] = legs(ctx, 3, 12, { tag: "r1t" }), [l, w, h] = dims(ctx, [[2, 5], [2, 4], [1, 3]], "r1v", d => d[0] * d[1] * d[2] <= 48), pav = pavPick(ctx, 3);
  const items1 = [
    { q: `Grid: ${gb} by ${gh} rectangle, half shaded. Triangle area?`, a: `${gb * gh / 2} square units`, note: "", chk: { t: "half", b: gb, h: gh, expr: `half:${gb}:${gh}` },
      html: k => `<div class="mg2c"><div>Count. Then take half.</div><div class="svgwrap">${gridTriSVG({ b: gb, h: gh, cell: 16 })}</div><div class="row"><span>Triangle:</span>${blank(k, String(gb * gh / 2), "xs")}<span class="small">square units</span></div></div>` },
    { q: `Right triangle: base ${tb} cm, height ${th} cm. Area?`, a: `${tb * th / 2} square centimeters`, note: "", chk: triChk(tb, th, "cm"), html: k => `<div class="mg2c"><div>Find the area.</div>${triCell(ctx, tb, th, "cm", 0, k, true).replace('<div class="mg2c">', "<div>")}</div>` },
    { q: `Prism of cubes ${l} by ${w} by ${h}. Volume?`, a: `${l * w * h} cubic units`, note: "", chk: { t: "vol", l, w, h, u: "", expr: `rv:${l}:${w}:${h}` }, html: k => `<div class="mg2c"><div>Count the cubes.</div>${cubeCount(ctx, l, w, h).html(k).replace('<div class="mg2c">', "<div>")}</div>` },
    ...pav.map(x => ({ q: `${x.t}: perimeter, area, or volume?`, a: PAVW[x.k], note: "", chk: { t: "pav", text: x.t, expr: `pav:${x.id}` }, html: k => `<div class="stack"><div>Circle one.</div><div class="mq">${x.t[0].toUpperCase() + x.t.slice(1)}</div>${words(k, PAVN, "PAV".indexOf(x.k))}</div>` })),
  ];
  recC(ctx, 1, items1);
  const s1 = sheet(ctx, 1, t, "Mixed review", "Read the direction in each box.",
    k => wpCells(numbered(items1.map(it => it.html(k))), ROWS3),
    [exParts([["Area", "right triangle 6 by 4: 6 × 4 ÷ 2 = <b>12 square units</b>"], ["Volume", "3 by 2 by 2: <b>12 cubic units</b>"]]), "Area: right triangle 6 by 4: 12 square units. Volume: 3 by 2 by 2: 12 cubic units."], PB);
  // Level 2
  const [b2, h2] = legs(ctx, 8, 18, { tag: "r2t" }), [l2, w2, h2v] = dims(ctx, [[6, 12], [4, 8], [3, 7]], "r2v"), u2 = ctx.rng.pick(["ft", "m", "yd"]);
  let per = pavWP(ctx, "P"), ar = pavWP(ctx, "A");
  const pvu = (() => { const x = pavPick(ctx, 1, "pavu")[0], u = x.u, units = [LU[u], sq(u), cu(u)], ui = "PAV".indexOf(x.k); return { q: `${x.t}: which unit? (${units.join(", ")})`, a: units[ui], note: PAVW[x.k], chk: { t: "pavu", text: x.t, units, expr: `pavu:${x.id}` },
    html: k => `<div class="stack"><div>Circle the unit that fits.</div><div class="mq">${x.t[0].toUpperCase() + x.t.slice(1)}</div><div class="mc1">${choices(k, units, ui, "")}</div></div>` }; })();
  const items2 = [
    { q: `Right triangle: base ${b2} ${u2}, height ${h2} ${u2}. Area?`, a: `${b2 * h2 / 2} ${sq(u2)}`, note: "", chk: triChk(b2, h2, u2), html: k => triCell(ctx, b2, h2, u2, 1, k) },
    { q: `Prism ${l2} by ${w2} by ${h2v} in. Volume?`, a: `${fmt(l2 * w2 * h2v)} cubic inches`, note: "", chk: { t: "vol", l: l2, w: w2, h: h2v, u: "in", expr: `rv2:${l2}:${w2}:${h2v}` }, html: k => boxCell(l2, w2, h2v, "in", k) },
    per, ar, pvu,
    (() => { const s = pick1(ctx, range(2, 12), x => `rcube:${x}`); return { q: `Cube with ${s} cm edges. Volume?`, a: `${s ** 3} cubic centimeters`, note: "", chk: { t: "vol", l: s, w: s, h: s, u: "cm", expr: `rc:${s}` }, html: k => boxCell(s, s, s, "cm", k) }; })(),
  ];
  recC(ctx, 2, items2);
  const s2 = sheet(ctx, 2, t, "Mixed review", "Read each box. Find the perimeter, area, or volume. Write the unit.",
    k => wpCells(numbered(items2.map(it => it.html(k))), ROWS3),
    [exParts([["Perimeter", "add the sides"], ["Area", "square units"], ["Volume", "l × w × h, cubic units"]]), "Perimeter: add the sides. Area: square units. Volume: l × w × h, cubic units."], PB);
  // Level 3
  const A3 = mg2aL3(ctx), B3 = mg2bL3(ctx), D3 = mg2dL3(ctx), E3 = mg2eL3(ctx), G3 = mg2gL3(ctx);
  const L3 = { a: B3.c, b: A3.d, c: D3.d, d: E3.d, e: G3.e, f: mg2fL3(ctx).a };
  const f0 = L3.f; L3.f = Object.assign({}, f0, { html: k => f0.html(k) });
  recL(ctx, 3, L3, "abcdef");
  const s3 = sheet(ctx, 3, t, "Mixed review", "Read each box. Show your work. Write the unit.",
    k => wpCells([..."abcdef"].map(l => [l, L3[l].html(k)]), ROWS3), [`<span>Check the unit: feet for perimeter, square feet for area, cubic feet for volume.</span>`, "Check the unit: feet, square feet, cubic feet."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "5.MG.2", strand: "MG", title: "Perimeter, Area, and Volume Review", levels: ["Mixed review", "Mixed review", "Mixed review"], parent: ["5.MG.2.a", "5.MG.2.b", "5.MG.2.c", "5.MG.2.d", "5.MG.2.e", "5.MG.2.f", "5.MG.2.g"], build: buildMG2 });


// ============================================================================================
// 5.MG.3 — classify and measure angles and triangles (codes 40–48).
//   a: classify angles as right, acute, obtuse, or straight      b: classify triangles by angles and by sides
//   c: geometric markings for congruent sides and right angles     d: compare and contrast properties of triangles
//   e: tools to measure and draw angles                            f: measure angles in degrees
//   g: the angles of a triangle add to 180°; find the unknown angle
//   h: add and subtract to find unknown angle measures on a diagram
// Our limits: every angle is a whole number of degrees. Angles students measure are multiples of 5
// (multiples of 10 at Level 1). Pictures are drawn to scale, so a picture never contradicts its labels:
// triangles labeled with side lengths are drawn from those lengths, triangles labeled with angles from those angles.
// Isosceles always means exactly two equal sides here; no item asks whether an equilateral triangle is isosceles.
// ============================================================================================
const ANG_W = ["Acute", "Right", "Obtuse", "Straight"];
const angT = d => (d < 90 ? 0 : d === 90 ? 1 : d < 180 ? 2 : 3);
const dg = d => `${d}°`;
const TRI_S = ["Equilateral", "Isosceles", "Scalene"], TRI_A = ["Acute", "Right", "Obtuse"];
const sv = (svg, cls = "") => `<div class="svgwrap${cls ? " " + cls : ""}">${svg}</div>`;
const m3cell = (svg, rows) => `<div class="m3c">${sv(svg)}${rows.join("")}</div>`;
const orow = (lab, k, opts, c) => `<div class="row m3w">${lab ? `<span class="m3l">${lab}</span>` : ""}${words(k, opts, c)}</div>`;
const angReason = d => d < 90 ? `${d}° is less than 90°.` : d === 90 ? "90° is exactly a right angle." : d < 180 ? `${d}° is more than 90° and less than 180°.` : "180° makes a straight line.";
const anA = w => (/^[AEIOU]/i.test(w) ? "an" : "a");
const U3 = ["cm", "in", "ft", "m"];

// ---------------------------------------------------------------- angle pictures
/** An angle of type t for a picture. rotMode "flat": one ray points right or left; "turn": turned. */
function pickAng(ctx, t, rotMode = "flat") {
  const degs = t === 1 ? [90] : t === 3 ? [180] : t === 0 ? range(4, 15).map(x => 5 * x) : range(21, 33).map(x => 5 * x);
  const rots = d => rotMode === "flat" ? (d === 180 ? [0, 180] : d === 90 ? [0, 90, 180, 270] : [0, 180 - d, 180, 360 - d]) : range(-7, 11).map(x => 5 * x).filter(r => Math.abs(r) >= 15 && r !== 180 - d && r + d <= 215);
  const pool = []; degs.forEach(d => rots(d).forEach(r => pool.push({ d, r })));
  return ctx.one(pool, x => `ap:${x.d}:${x.r}`);
}
const angDesc = ({ d, r }) => `${d}°` + (d === 180 ? (r === 0 ? ", arc above the line" : r === 180 ? ", arc below the line" : `, turned ${r}°`)
  : d === 90 && [0, 90, 180, 270].includes(r) ? `, rays pointing ${["right and up", "up and left", "left and down", "down and right"][r / 90]}`
  : r === 0 ? ", one ray pointing right" : r === 180 - d ? ", one ray pointing left" : r === 180 ? ", one ray pointing left, opening down" : r === 360 - d ? ", one ray pointing right, opening down" : `, turned ${r}°`);
const ANG_LEG = () => `<span class="m3leg">${[[40, "Acute", "less than 90°"], [90, "Right", "exactly 90°"], [130, "Obtuse", "more than 90°,<br>less than 180°"], [180, "Straight", "exactly 180°"]]
  .map(([d, n, t]) => `<span class="m3li">${angleSVG({ deg: d, len: d === 180 ? 30 : 34 })}<b>${n}</b><span>${t}</span></span>`).join("")}</span>`;
/** No three in a row of the same kind. */
function spreadOrder(ctx, list, key = x => x) { for (let k = 0; k < 200; k++) { const s = ctx.rng.shuffle(list); if (s.every((x, i) => i < 2 || !(key(s[i]) === key(s[i - 1]) && key(s[i]) === key(s[i - 2])))) return s; } return list; }

// ================================================================ 5.MG.3.a  classify angles
function buildMG3a(ctx) {
  const t = "Classify Angles";
  // Level 1: pictures, one ray flat
  const ty1 = spreadOrder(ctx, [0, 0, 0, 1, 2, 2, 2, ctx.v % 2 ? 3 : ctx.rng.pick([0, 2])]);   // a straight angle has only two flat pictures, so it is on every other version
  const L1 = ty1.map(ty => { const x = pickAng(ctx, ty, "flat"); return { q: `Picture: angle of ${angDesc(x)}. Name it.`, a: ANG_W[ty], note: angReason(x.d), chk: { t: "angtype", deg: x.d, expr: `pic:${x.d}:${x.r}` }, x }; });
  recC(ctx, 1, L1);
  const s1 = sheet(ctx, 1, t, "Name the angle", "Compare each angle to a square corner (90°). Circle its name.",
    k => wpCells(numbered(L1.map(it => m3cell(angleSVG({ deg: it.x.d, rot: it.x.r, len: 80 }), [orow("", k, ANG_W, angT(it.x.d))]))), ROWS4), [ANG_LEG(), "Acute: less than 90°. Right: exactly 90° (a square corner). Obtuse: more than 90° and less than 180°. Straight: exactly 180° (a line)."], PB);
  // Level 2: Part A degrees, Part B turned pictures
  const degs = [], bslot = ctx.v % 3 === 0 ? [90, 90] : ctx.v % 3 === 1 ? [180, 180] : [161, 179];
  for (const [lo, hi] of [[80, 89], [91, 100], bslot, [5, 60], [120, 179], [1, 179]]) degs.push(ctx.one(range(lo, hi).filter(d => (lo === hi || (d !== 90 && d !== 180)) && !degs.includes(d)), d => `a2:${d}`));
  need(new Set(degs).size === 6, "3.a L2 degrees");
  const A2 = spreadOrder(ctx, degs, angT).map(d => ({ q: `${d}°: acute, right, obtuse, or straight?`, a: ANG_W[angT(d)], note: angReason(d), chk: { t: "angtype", deg: d, expr: `num:${d}` }, d }));
  const B2 = ctx.rng.shuffle([0, 1, 2, ctx.rng.pick([0, 2, 3])]).map(ty => { const x = pickAng(ctx, ty, "turn"); return { q: `Picture: angle of ${angDesc(x)}. Name it.`, a: ANG_W[ty], note: angReason(x.d), chk: { t: "angtype", deg: x.d, expr: `pic:${x.d}:${x.r}` }, x }; });
  recC(ctx, 2, A2.concat(B2));
  const s2 = sheet(ctx, 2, t, "Use the degrees", "Part A: use the number of degrees. Part B: the angles are turned. Compare each one to a square corner.",
    k => part("Part A", "", "Circle the name.") + `<div class="m3rows">${A2.map((it, i) => `<div class="mrow"><span class="qn">${i + 1})</span><span class="mt m3deg">${dg(it.d)}</span>${words(k, ANG_W, angT(it.d))}</div>`).join("")}</div>` +
      part("Part B", "margin-top:6pt", "Circle the name.") + wpCells(numbered(B2.map(it => m3cell(angleSVG({ deg: it.x.d, rot: it.x.r, len: 70 }), [orow("", k, ANG_W, angT(it.x.d))])), 7), ROWS2),
    [`<span><b>135°</b> is more than 90° and less than 180°.</span><span class="words"><span class="exon">Obtuse</span></span>`, "135° is more than 90° and less than 180°: obtuse."], PB);
  // Level 3
  const L3 = mg3aL3(ctx); recL(ctx, 3, L3, "abcdef");
  const s3 = sheet(ctx, 3, t, "Explain how you know", "Read each box. Use 90° and 180° to decide.",
    k => wpCells([..."abcdef"].map(l => [l, L3[l].html(k)]), ROWS3), [`<span>An angle of <b>89°</b> is acute because 89° is less than 90°.</span>`, "89° is acute because 89° is less than 90°."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
function mg3aL3(ctx) {
  const out = {}, N = namer(ctx);
  { const h = ctx.one([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], h => `clock:${h}`), d = 30 * Math.min(h, 12 - h), ty = angT(d);
    out.a = { q: `At ${h}:00, what kind of angle do the hands of a clock make?`, a: ANG_W[ty], note: `The hands are ${d}° apart.`, chk: { t: "clock", h, expr: `clock:${h}` },
      html: k => cellbox(k, `What kind of angle do the hands of the clock make at <b>${h}:00</b>?`, sv(clockSVG(h, 50), "m3mid"), orow("", k, ANG_W, ty)) }; }
  { const C = [[90, 0], [180, 2], [95, 0], [85, 2], [89, 1], [91, 1], [120, 2], [45, 0], [179, 3], [100, 2], [60, 0], [90, 1]], c = ctx.one(C, x => `claim:${x[0]}:${x[1]}`), [d, says] = c, ok = angT(d) === says, who = N();
    out.b = { q: `${who} says an angle of ${d}° is ${ANG_W[says].toLowerCase()}. Right? Name it.`, a: `${ok ? "Yes" : "No"}; ${ANG_W[angT(d)].toLowerCase()}`, note: angReason(d), chk: { t: "angclaim", d, says, expr: `claim:${d}:${says}` },
      html: k => cellbox(k, `${who} says an angle that measures <b>${d}°</b> is ${anA(ANG_W[says])} <b>${ANG_W[says].toLowerCase()}</b> angle. Is ${who} right?`, `<div class="row">${words(k, ["Yes", "No"], ok ? 0 : 1)}</div>`,
        `<div class="row"><span>The angle is</span>${blank(k, ANG_W[angT(d)].toLowerCase(), "s")}<span>.</span></div>`, angReason(d)) }; }
  { const T = ctx.rng.pick([0, 2]), right = [], other = [];
    while (right.length < ctx.rng.int(2, 3)) { const d = T === 0 ? 5 * ctx.rng.int(2, 17) : 5 * ctx.rng.int(19, 35); if (!right.includes(d)) right.push(d); }
    const others = ctx.rng.shuffle([90, 180, ...(T === 0 ? [5 * ctx.rng.int(19, 35), 5 * ctx.rng.int(19, 35)] : [5 * ctx.rng.int(2, 17), 5 * ctx.rng.int(2, 17)])]);
    for (const d of others) if (other.length < 6 - right.length && !other.includes(d) && !right.includes(d)) other.push(d);
    need(right.length + other.length === 6, "3.a angall");
    const opts = ctx.rng.shuffle(right.concat(other)), cor = opts.map((d, i) => (angT(d) === T ? i : -1)).filter(i => i >= 0);
    out.c = { q: `Circle every measure that is ${anA(ANG_W[T])} ${ANG_W[T].toLowerCase()} angle: ${opts.map(dg).join(", ")}`, a: cor.map(i => dg(opts[i])).join(", "), note: T === 0 ? "less than 90°" : "more than 90° and less than 180°", chk: { t: "angall", opts, T, expr: `all:${T}:${opts.join(",")}` },
      html: k => cellbox(k, `Circle <b>every</b> measure that is ${anA(ANG_W[T])} <b>${ANG_W[T].toLowerCase()}</b> angle.`, `<div class="o4ch m3all">${choices(k, opts.map(dg), cor, "")}</div>`, "", T === 0 ? "Acute: less than 90°." : "Obtuse: more than 90° and less than 180°.") }; }
  { const DR = [
      { id: "ac", t: "an <b>acute</b> angle", d: 50, r: 0, rule: "any angle less than 90°" }, { id: "ob", t: "an <b>obtuse</b> angle", d: 125, r: 0, rule: "any angle more than 90° and less than 180°" },
      { id: "ri", t: "a <b>right</b> angle. Mark it with a small square", d: 90, r: 0, rule: "an angle of exactly 90°, like a square corner" }, { id: "st", t: "a <b>straight</b> angle. Put a dot for the vertex", d: 180, r: 0, rule: "a straight line with the vertex on it" },
      { id: "ac90", t: "an <b>acute</b> angle that is almost a right angle", d: 80, r: 0, rule: "an angle a little less than 90°" }, { id: "ob180", t: "an <b>obtuse</b> angle that is almost a straight angle", d: 165, r: 0, rule: "an angle a little less than 180°" },
      { id: "acs", t: "an <b>acute</b> angle smaller than half of a right angle", d: 30, r: 0, rule: "an angle less than 45°" }, { id: "ob90", t: "an <b>obtuse</b> angle that is a little more than a right angle", d: 100, r: 0, rule: "an angle a little more than 90°" },
      { id: "acup", t: "an <b>acute</b> angle with one ray pointing straight up", d: 40, r: 90, rule: "an angle less than 90° with one ray pointing up" }, { id: "obl", t: "an <b>obtuse</b> angle with one ray pointing left", d: 120, r: 60, rule: "an angle more than 90° with one ray pointing left" },
      { id: "rid", t: "a <b>right</b> angle with one ray pointing down. Mark it with a small square", d: 90, r: 270, rule: "a 90° angle with one ray pointing down" },
      { id: "two", t: "an <b>acute</b> angle and an <b>obtuse</b> angle next to each other", d: 60, r: 0, rule: "one angle less than 90° and one more than 90°" },
    ];
    const D = ctx.one(DR, x => `draw:${x.id}`), T = angT(D.d), plain = D.t.replace(/<\/?b>/g, "");
    out.d = { q: `Use a straightedge. Draw ${plain}.`, a: D.rule, note: "Sample shown on the key.", chk: { t: "angdraw", T, expr: `draw:${D.id}` },
      html: k => `<div class="stack m3dr"><div>Use a straightedge. Draw ${D.t}. Draw an arc inside ${D.id === "two" ? "each angle" : "it"}.</div><div class="m3pad">${k ? `<div class="svgwrap">${D.id === "two" ? splitSVG({ parts: [60, 120], labels: [null, null], len: 50 }) : angleSVG({ deg: D.d, rot: D.r, len: 52 })}</div><div class="ks">Sample. ${D.rule[0].toUpperCase() + D.rule.slice(1)}.</div>` : ""}</div></div>` }; }
  { const vals = [ctx.v % 2 ? 90 : 180, ctx.rng.int(10, 89), ctx.rng.int(91, 179)];
    for (let k = 0; k < 80 && vals.length < 6; k++) { const d = ctx.rng.pick([ctx.rng.int(10, 89), ctx.rng.int(91, 179), 90, 180]); if (!vals.includes(d)) vals.push(d); }
    need(vals.length === 6, "3.a sort"); const sh = ctx.rng.shuffle(vals), col = [0, 1, 2, 3].map(T => sh.filter(d => angT(d) === T));
    out.e = { q: `Sort into acute, right, obtuse, straight: ${sh.map(dg).join(", ")}`, a: col.map((c, i) => `${ANG_W[i]}: ${c.map(dg).join(", ") || "none"}`).join("; "), note: "", chk: { t: "angsort", vals: sh, expr: `sort:${sh.join(",")}` },
      html: k => `<div class="stack"><div>Write each measure in the table.</div><div class="m3list">${sh.map(dg).join("&ensp; ")}</div><table class="tbl m3sort"><tr>${ANG_W.map(w => `<th>${w}</th>`).join("")}</tr><tr>${col.map(c => `<td>${k ? `<span class="key">${c.map(dg).join(", ")}</span>` : ""}</td>`).join("")}</tr></table></div>` }; }
  { const F = ctx.one([{ b: 90, s: 1 }, { b: 90, s: -1 }, { b: 180, s: -1 }], x => `rel:${x.b}:${x.s}:${ctx.v}`), x = 5 * ctx.rng.int(1, 12), d = F.b + F.s * x, ty = angT(d);
    const phrase = `${x}° ${F.s > 0 ? "more" : "less"} than ${F.b === 90 ? "a right angle" : "a straight angle"}`;
    out.f = { q: `An angle is ${phrase}. Measure? Name?`, a: `${d}°; ${ANG_W[ty].toLowerCase()}`, note: `${F.b} ${F.s > 0 ? "+" : "−"} ${x} = ${d}`, chk: { t: "angrel", base: F.b, delta: F.s * x, expr: `rel:${F.b}:${F.s * x}` },
      html: k => cellbox(k, `An angle is <b>${phrase}</b>.`, "", `<div class="row"><span>It measures</span>${blank(k, String(d), "xs")}<span>°. Circle its name.</span></div>` + orow("", k, ANG_W, ty), `${F.b}° ${F.s > 0 ? "+" : "−"} ${x}° = ${d}°`) }; }
  return out;
}
register({ code: "5.MG.3.a", strand: "MG", title: "Classify Angles", levels: ["Name the angle", "Use the degrees", "Explain how you know"], build: buildMG3a });

// ---------------------------------------------------------------- triangles
/** Try to avoid ids used in this version, earlier versions, and (for a review) the sub-standards' sheets. */
const seen = (ctx, id, k) => ctx.used.has(id) || (k < 300 && (ctx.last.has(id) || ctx.soft.has(id)));
const sideType = s => { const u = new Set(s).size; return u === 1 ? 0 : u === 2 ? 1 : 2; };
const triAType = ang => { const m = Math.max(...ang); return Math.abs(m - 90) < 1e-6 ? 1 : m > 90 ? 2 : 0; };
const TRIPLES = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15]];
const refStrip = rows => `<div class="m3ref">${rows.map(([h, items]) => `<div class="m3rr">${h ? `<span class="m3rh">${h}</span>` : ""}${items.map(([b, t]) => `<span><b>${b}</b> ${t}</span>`).join("")}</div>`).join("")}</div>`;
const TRI_LEG = refStrip([["Sides:", [["Equilateral:", "3 equal sides"], ["Isosceles:", "2 equal sides"], ["Scalene:", "no equal sides"]]],
  ["Angles:", [["Acute:", "all less than 90°"], ["Right:", "one 90° angle"], ["Obtuse:", "one more than 90°"]]]]);
/** Turn the side list so a different side is the base, and maybe mirror it. Sides are [AB, BC, CA]. */
function arrange(ctx, s) { const k = ctx.rng.int(0, 2); let o = [...s.slice(k), ...s.slice(0, k)]; if (ctx.rng.next() < 0.5) o = [o[0], o[2], o[1]]; return o; }
/** A triangle with whole-number sides of side type st (0 equilateral, 1 isosceles, 2 scalene) and angle type at.
 *  Pictures must read clearly: an acute triangle's largest angle is at most 78°, an obtuse one's is 105° to 150°. */
function sideTri(ctx, st, at, lo = 3, hi = 13) {
  for (let k = 0; k < 800; k++) {
    let s;
    if (st === 0) { need(at === 0, "equilateral is acute"); const a = ctx.rng.int(lo, hi); s = [a, a, a]; }
    else if (st === 1) { need(at !== 1, "no whole-number isosceles right"); const L = ctx.rng.int(lo, hi), b = ctx.rng.int(lo, Math.min(2 * L - 1, hi + 3)); if (b === L) continue; s = [L, L, b]; }
    else if (at === 1) { const tr = ctx.rng.pick(TRIPLES); s = ctx.rng.shuffle(tr); }
    else { s = [ctx.rng.int(lo, hi), ctx.rng.int(lo, hi), ctx.rng.int(lo, hi)]; if (sideType(s) !== 2) continue; }
    const m = Math.max(...s); if (2 * m >= s[0] + s[1] + s[2]) continue;
    s = arrange(ctx, s); for (let j = 0; j < 12 && triAngles(s[0], s[1], s[2])[2] < 40; j++) s = arrange(ctx, s);
    const ang = triAngles(s[0], s[1], s[2]), big = Math.max(...ang), small = Math.min(...ang), a2 = Math.abs(big - 90) < 1e-6 ? 1 : big > 90 ? 2 : 0;
    if (a2 !== at) continue;
    if (at === 0 && (big > 78 || small < 28)) continue;
    if (at === 2 && (big < 105 || big > 140 || small < 20)) continue;
    if (at === 1 && small < 20) continue;
    if (st === 2 && at !== 1) { const so = [...s].sort((x, y) => x - y); if (so[1] - so[0] < 1 || so[2] - so[1] < 1) continue; }
    const id = `st:${[...s].sort((x, y) => x - y).join("-")}`; if (seen(ctx, id, k) && k < 600) continue; ctx.used.add(id);
    return { s, ang, st, at };
  }
  need(false, "sideTri");
}
/** A triangle with whole-number angles of angle type at, angles multiples of `step`. st (optional) forces the side type:
 *  1 isosceles (two equal angles), 2 scalene (all angles at least 8° apart), 0 equilateral. */
function angTri(ctx, at, step = 5, st = null, minA = 25) {
  for (let k = 0; k < 800; k++) {
    let a;
    const r = (lo, hi) => step * ctx.rng.int(Math.ceil(lo / step), Math.floor(hi / step));
    if (st === 0) { need(at === 0, "equilateral is acute"); a = [60, 60, 60]; }
    else if (st === 1) { if (at === 1) a = [45, 45, 90]; else if (at === 0) { const x = r(52, 76); a = [x, x, 180 - 2 * x]; } else { const x = r(Math.max(minA, 15), 36); a = [x, x, 180 - 2 * x]; } }
    else if (at === 1) { const x = r(Math.max(22, minA), 90 - Math.max(22, minA)); a = [90, x, 90 - x]; }
    else if (at === 2) { const o = r(105, 135), x = r(minA, 180 - o - minA); a = [o, x, 180 - o - x]; }
    else { const x = r(36, 78), y = r(36, 78), z = 180 - x - y; if (z < 36 || z > 78) continue; a = [x, y, z]; }
    if (a.some(v => v <= 0 || v % step !== 0 && st !== 1) || Math.min(...a) < Math.min(minA, 45)) continue;
    const su = [...a].sort((x, y) => x - y), uniq = new Set(a).size;
    if (st === 2 && (uniq < 3 || su[1] - su[0] < 8 || su[2] - su[1] < 8)) continue;
    if (st === null && uniq === 1) continue;
    if (st === 1 && uniq !== 2) continue;
    const id = `at:${su.join("-")}`; if (seen(ctx, id, k) && k < 600) continue; ctx.used.add(id);
    let o = ctx.rng.shuffle(a); for (let j = 0; j < 20 && o[2] === Math.min(...o) && o[2] < 50; j++) o = ctx.rng.shuffle(a);   // a small top angle makes a tall, narrow picture
    return { ang: o, at, st: uniq === 1 ? 0 : uniq === 2 ? 1 : 2 };
  }
  need(false, "angTri");
}
/** Tick marks from equal sides (or, for a triangle given by angles, from equal angles: the sides across from them). */
function ticksOf(tri, style = 1) {
  if (tri.s) { const s = tri.s, tk = [0, 0, 0]; s.forEach((v, i) => { if (s.filter(w => w === v).length > 1) tk[i] = style; }); return tk; }
  const a = tri.ang, tk = [0, 0, 0], opp = [1, 2, 0];                // side across from A is BC (1), from B is CA (2), from C is AB (0)
  a.forEach((v, i) => { if (a.filter(w => Math.abs(w - v) < 1e-9).length > 1) tk[opp[i]] = style; });
  return tk;
}
const triSides = (tri, u) => tri.s.map(v => `${v} ${u}`);
const triPlain = (tri, u) => tri.s ? `sides ${tri.s.join(", ")} ${u}` : `angles ${tri.ang.map(dg).join(", ")}`;
function triPic(tri, o = {}) {
  return triangleSVG(Object.assign({ A: tri.ang[0], B: tri.ang[1], C: tri.ang[2] }, o));
}

// ================================================================ 5.MG.3.b  classify triangles
function buildMG3b(ctx) {
  const t = "Classify Triangles";
  const u1 = ctx.rng.pick(U3);
  const sA = ctx.rng.shuffle([0, 1, 2, ctx.rng.pick([1, 2])]).map(st => sideTri(ctx, st, st === 0 ? 0 : st === 1 ? ctx.rng.pick([0, 2]) : ctx.rng.pick([0, 1, 2])));
  const aB = ctx.rng.shuffle([0, 1, 2, ctx.rng.pick([0, 2])]).map(at => angTri(ctx, at, 5));
  const L1 = [...sA.map(tr => ({ q: `Triangle with sides ${tr.s.join(", ")} ${u1}: by sides?`, a: TRI_S[tr.st], note: "", chk: { t: "tris", s: tr.s, expr: `s:${tr.s.join(",")}` }, tr })),
    ...aB.map(tr => ({ q: `Triangle with angles ${tr.ang.map(dg).join(", ")}: by angles?`, a: TRI_A[tr.at], note: "", chk: { t: "tria", ang: tr.ang, expr: `a:${tr.ang.join(",")}` }, tr }))];
  recC(ctx, 1, L1);
  const s1 = sheet(ctx, 1, t, "One way at a time", "Boxes 1 to 4: look at the side lengths. Boxes 5 to 8: look at the angles. Circle the name.",
    k => TRI_LEG + wpCells(numbered(L1.map((it, i) => i < 4 ? m3cell(triPic(it.tr, { sideLab: triSides(it.tr, u1), maxW: 190, maxH: 82 }), [orow("", k, TRI_S, it.tr.st)])
      : m3cell(triPic(it.tr, { angLab: it.tr.ang.map(dg), maxW: 200, maxH: 86 }), [orow("", k, TRI_A, it.tr.at)]))), ROWS4),
    [exParts([["Sides", "4 cm, 4 cm, 6 cm: two the same → <b>isosceles</b>"], ["Angles", "90°, 30°, 60°: one 90° angle → <b>right</b>"]]), "Sides 4 cm, 4 cm, 6 cm: isosceles. Angles 90°, 30°, 60°: right."], PB);
  // Level 2: both names
  const u2 = ctx.rng.pick(U3);
  const L2 = ctx.rng.shuffle([[0, 0], [1, 0], [1, 2], [2, 0], [2, 1], [2, 2]]).map(([st, at]) => { const tr = sideTri(ctx, st, at);
    return { q: `Triangle with sides ${tr.s.join(", ")} ${u2}${at === 1 ? " and a right angle" : ""}: name it two ways`, a: `${TRI_S[st]}, ${TRI_A[at].toLowerCase()}`, note: "", chk: { t: "trisa", s: tr.s, expr: `sa:${tr.s.join(",")}` }, tr }; });
  recC(ctx, 2, L2);
  const s2 = sheet(ctx, 2, t, "Both ways", "Name each triangle two ways. Use the side lengths for the sides. Look at the angles for the angles. The small square marks a right angle.",
    k => TRI_LEG + wpCells(numbered(L2.map(it => `<div class="m3h">${sv(triPic(it.tr, { sideLab: triSides(it.tr, u2), maxW: 200, maxH: 58 }))}<div class="m3hr">${orow("Sides:", k, TRI_S, it.tr.st)}${orow("Angles:", k, TRI_A, it.tr.at)}</div></div>`)), ROWS3.concat(ROWS3), 1),
    [`<span>Sides 5 in, 5 in, 8 in, and one angle is wider than a square corner:</span><span class="words"><span class="exon">Isosceles</span></span><span class="words"><span class="exon">Obtuse</span></span>`, "Sides 5 in, 5 in, 8 in with one angle more than 90°: isosceles, obtuse."], PB);
  // Level 3
  const L3 = mg3bL3(ctx); recL(ctx, 3, L3, "abcdef");
  const s3 = sheet(ctx, 3, t, "Explain how you know", "Read each box. Use the sides and the angles to decide.",
    k => wpCells([..."abcdef"].map(l => [l, L3[l].html(k)]), ROWS3), [`<span>Angles 30°, 60°, 90°: it has a 90° angle, so it is a <b>right</b> triangle.</span>`, "Angles 30°, 60°, 90°: right triangle (it has a 90° angle)."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
const TRI_CAN = [
  { id: "2r", s: "two right angles", a: false, why: "Two right angles already make 180°. There is nothing left for the third angle." },
  { id: "2o", s: "two obtuse angles", a: false, why: "Two obtuse angles add to more than 180°." },
  { id: "rs", s: "a right angle and no sides the same length", a: true, why: "Example: sides 3, 4, and 5 with a right angle (a right scalene triangle)." },
  { id: "oi", s: "an obtuse angle and two sides the same length", a: true, why: "Example: angles 120°, 30°, 30° (an obtuse isosceles triangle)." },
  { id: "ri", s: "a right angle and two sides the same length", a: true, why: "Example: angles 90°, 45°, 45° (a right isosceles triangle)." },
  { id: "ro", s: "a right angle and an obtuse angle", a: false, why: "90° plus more than 90° is more than 180°." },
  { id: "3a", s: "three acute angles", a: true, why: "Example: 50°, 60°, 70° (an acute triangle)." },
  { id: "er", s: "three equal sides and a right angle", a: false, why: "Three equal sides means every angle is 60°." },
  { id: "os", s: "an obtuse angle and no sides the same length", a: true, why: "Example: angles 110°, 40°, 30° (an obtuse scalene triangle)." },
  { id: "2ar", s: "two acute angles and a right angle", a: true, why: "Example: 90°, 30°, 60°. Every right triangle has two acute angles." },
  { id: "3r", s: "three right angles", a: false, why: "Three right angles make 270°, not 180°." },
  { id: "o2a", s: "an obtuse angle and two acute angles", a: true, why: "Example: 120°, 35°, 25°. Every obtuse triangle has two acute angles." },
  { id: "2er", s: "two equal angles and a right angle", a: true, why: "Example: 90°, 45°, 45°." },
  { id: "3e", s: "three equal sides", a: true, why: "That is an equilateral triangle." },
  { id: "eo", s: "three equal sides and an obtuse angle", a: false, why: "Three equal sides means every angle is 60°, so none is obtuse." },
  { id: "100r", s: "a 100° angle and a 90° angle", a: false, why: "100° + 90° = 190°, which is more than 180°." },
  { id: "606060", s: "angles of 60°, 60°, and 60°", a: true, why: "60 + 60 + 60 = 180." },
  { id: "905050", s: "angles of 90°, 50°, and 50°", a: false, why: "90 + 50 + 50 = 190, not 180." },
  { id: "120i", s: "a 120° angle and two sides the same length", a: true, why: "Example: angles 120°, 30°, 30°." },
  { id: "1a", s: "only one acute angle", a: false, why: "The other two angles would add to 90° or more, so at least one more angle is acute." },
];
function mg3bL3(ctx) {
  const out = {}, N = namer(ctx);
  { const tr = angTri(ctx, ctx.rng.pick([0, 1, 2]), 1), why = tr.at === 1 ? "It has a 90° angle." : tr.at === 2 ? `${Math.max(...tr.ang)}° is more than 90°.` : "All three angles are less than 90°.";
    out.a = { q: `A triangle has angles of ${tr.ang.map(dg).join(", ")}. Name it by its angles.`, a: TRI_A[tr.at].toLowerCase(), note: why, chk: { t: "tria", ang: tr.ang, expr: `a3:${tr.ang.join(",")}` },
      html: k => cellbox(k, `A triangle has angles of <b>${tr.ang.map(dg).join(", ")}</b>. Name it by its angles.`, "", orow("", k, TRI_A, tr.at), why) }; }
  { const c = ctx.one(TRI_CAN, x => `can:${x.id}`);
    out.b = { q: `Can a triangle have ${c.s}?`, a: c.a ? "Yes" : "No", note: c.why, chk: { t: "trican", id: c.id, ans: c.a, expr: `can:${c.id}` },
      html: k => cellbox(k, `Can a triangle have <b>${c.s}</b>? Circle one. Then explain.`, `<div class="row">${words(k, ["Yes", "No"], c.a ? 0 : 1)}</div>`, "", c.why) }; }
  { const st = ctx.rng.pick([0, 1, 2]), tr = sideTri(ctx, st, st === 0 ? 0 : ctx.rng.pick(st === 1 ? [0, 2] : [0, 1, 2])), u = ctx.rng.pick(U3), who = N();
    const says = ctx.rng.next() < 0.3 ? st : ctx.rng.pick([0, 1, 2].filter(x => x !== st && !(x === 1 && st === 0) && !(x === 0 && st === 1 && false))), ok = says === st;
    const why = st === 0 ? "All three sides are the same length." : st === 1 ? "Exactly two sides are the same length." : "No two sides are the same length.";
    out.c = { q: `${who} says a triangle with sides ${tr.s.join(", ")} ${u} is ${TRI_S[says].toLowerCase()}. Right? Name it.`, a: `${ok ? "Yes" : "No"}; ${TRI_S[st].toLowerCase()}`, note: why, chk: { t: "triclaim", s: tr.s, says, expr: `tc:${tr.s.join(",")}:${says}` },
      html: k => cellbox(k, `${who} says a triangle with sides <b>${tr.s.join(` ${u}, `)} ${u}</b> is <b>${TRI_S[says].toLowerCase()}</b>. Is ${who} right?`, `<div class="row">${words(k, ["Yes", "No"], ok ? 0 : 1)}</div>`,
        `<div class="row"><span>It is</span>${blank(k, TRI_S[st].toLowerCase(), "m")}</div>`, why) }; }
  { // which of two pictures is <side> and <angle>
    const combos = [[1, 0], [1, 2], [2, 0], [2, 1], [2, 2]], want = ctx.rng.pick(combos), other = ctx.rng.pick(combos.filter(c => c[0] !== want[0] || c[1] !== want[1]));
    const u = ctx.rng.pick(U3), T1 = sideTri(ctx, want[0], want[1], 3, 10), T2 = sideTri(ctx, other[0], other[1], 3, 10), first = ctx.rng.next() < 0.5, pics = first ? [T1, T2] : [T2, T1], ri = first ? 0 : 1;
    const name = `${TRI_S[want[0]].toLowerCase()} and ${TRI_A[want[1]].toLowerCase()}`;
    out.d = { q: `Which triangle is ${name}? A: sides ${pics[0].s.join(", ")}; B: sides ${pics[1].s.join(", ")} (${u})`, a: "AB"[ri], note: "", chk: { t: "tripick", want, tris: pics.map(p => p.s), ri, expr: `tp:${want.join("")}:${pics.map(p => p.s.join(",")).join("|")}` },
      html: k => cellbox(k, `Which triangle is <b>${name}</b>? Circle its letter.`, `<div class="m3two">${pics.map((p, i) => `<div class="m3pk"><span class="m3let${k && i === ri ? " on" : ""}">${"AB"[i]}</span>${sv(triPic(p, { sideLab: triSides(p, u), maxW: 80, maxH: 60, fs: 11 }))}</div>`).join("")}</div>`) }; }
  { const DT = [["right", 1, null, "Mark the right angle with a small square."], ["obtuse", 2, null, "Make one angle wider than a square corner."], ["acute", 0, null, "Make every angle smaller than a square corner."],
      ["isosceles", null, 1, "Write a length on each side."], ["scalene", null, 2, "Write a length on each side."], ["equilateral", null, 0, "Write a length on each side."],
      ["right isosceles", 1, 1, "Mark the right angle. Write a length on each side."], ["obtuse isosceles", 2, 1, "Write a length on each side."], ["acute scalene", 0, 2, "Write a length on each side."], ["right scalene", 1, 2, "Mark the right angle. Write a length on each side."]];
    const D = ctx.one(DT, x => `tdraw:${x[0]}`), T = [D[0], D[1], D[2]], how = D[3];
    const sample = { "right": { A: 90, B: 40 }, "obtuse": { A: 30, B: 120 }, "acute": { A: 60, B: 70 }, "isosceles": { A: 70, B: 70 }, "scalene": { A: 50, B: 75 }, "equilateral": { A: 60, B: 60 },
      "right isosceles": { A: 90, B: 45 }, "obtuse isosceles": { A: 30, B: 120 }, "acute scalene": { A: 50, B: 75 }, "right scalene": { A: 90, B: 35 } }[T[0]];
    const sl = T[2] === 1 ? (T[1] === 1 ? ["5 cm", "7 cm", "5 cm"] : T[1] === 2 ? ["4 cm", "7 cm", "4 cm"] : ["4 cm", "5 cm", "5 cm"]) : T[2] === 2 ? ["6 cm", "5 cm", "4 cm"] : T[2] === 0 ? ["4 cm", "4 cm", "4 cm"] : [null, null, null];
    out.e = { q: `Draw ${anA(T[0])} ${T[0]} triangle. ${how}`, a: `any ${T[0]} triangle`, note: "Sample shown on the key.", chk: { t: "tridraw", kind: T[0], expr: `td:${T[0]}` },
      html: k => `<div class="stack m3dr"><div>Use a straightedge. Draw ${anA(T[0])} <b>${T[0]}</b> triangle. ${how}</div><div class="m3pad">${k ? `<div class="svgwrap">${triangleSVG(Object.assign({ maxW: 120, maxH: 64, sideLab: sl }, sample))}</div><div class="ks">Sample. Any ${T[0]} triangle.</div>` : ""}</div></div>` }; }
  { const st = ctx.rng.pick([1, 2]), at = st === 1 ? ctx.rng.pick([0, 2]) : ctx.rng.pick([0, 1, 2]), tr = sideTri(ctx, st, at), u = ctx.rng.pick(["cm", "in"]);
    const hint = at === 0 ? "All three angles are less than 90°." : at === 1 ? "One angle is exactly 90°." : "One angle is more than 90°.";
    out.f = { q: `Sides ${tr.s.join(", ")} ${u}. ${hint} Name it two ways.`, a: `${TRI_S[st].toLowerCase()}, ${TRI_A[at].toLowerCase()}`, note: "", chk: { t: "trisa", s: tr.s, expr: `sa3:${tr.s.join(",")}` },
      html: k => cellbox(k, `A triangle has sides of ${tr.s.join(` ${u}, `)} ${u}. ${hint} <b>Name it two ways.</b>`, "", `<div class="row"><span>Sides:</span>${blank(k, TRI_S[st].toLowerCase(), "m")}</div><div class="row"><span>Angles:</span>${blank(k, TRI_A[at].toLowerCase(), "m")}</div>`) }; }
  return out;
}
register({ code: "5.MG.3.b", strand: "MG", title: "Classify Triangles", levels: ["One way at a time", "Both ways", "Explain how you know"], build: buildMG3b });

// ================================================================ 5.MG.3.c  geometric markings
const MARK_LEG = `<span class="m3leg">` +
  `<span class="m3li">${triangleSVG({ A: 65, B: 65, ticks: [0, 1, 1], maxW: 80, maxH: 54, fill: "#fff" })}<span>Same marks:<br>same length</span></span>` +
  `<span class="m3li">${triangleSVG({ A: 60, B: 60, ticks: [1, 1, 1], maxW: 64, maxH: 54, fill: "#fff" })}<span>3 marked sides:<br>all the same</span></span>` +
  `<span class="m3li">${triangleSVG({ A: 90, B: 38, maxW: 80, maxH: 54, fill: "#fff" })}<span>Small square:<br>a right angle (90°)</span></span></span>`;
/** A triangle for the markings sheets, by its angles, with a random turn and mirror. kinds: e (equilateral), ia, io, ir (isosceles acute,
 *  obtuse, right), sa, so, sr (scalene). */
function markTri(ctx, kind) {
  const map = { e: [0, 0], ia: [0, 1], io: [2, 1], ir: [1, 1], sa: [0, 2], so: [2, 2], sr: [1, 2] }, [at, st] = map[kind], tr = angTri(ctx, at, 5, st);
  const turn = ctx.one([0, 15, -15, 25, -25, 35, -35].flatMap(rot => [false, true].map(flip => ({ rot, flip }))), x => `mturn:${tr.ang.slice().sort((a, b) => a - b).join(",")}:${x.rot}:${x.flip}`);
  return Object.assign(tr, { kind, rot: turn.rot, flip: turn.flip });
}
const sameCount = tr => (tr.st === 0 ? 3 : tr.st === 1 ? 2 : 0);
function buildMG3c(ctx) {
  const t = "Geometric Markings";
  // the equilateral and the isosceles right triangle have only one shape each, so they take turns
  const kinds1 = ctx.rng.shuffle([ctx.v % 2 ? "e" : "ir", "ia", "io", ctx.rng.pick(["ia", "io"]), "sr", ctx.rng.pick(["sa", "so"])]);
  const L1 = kinds1.map(kd => { const tr = markTri(ctx, kd), right = tr.at === 1, n = sameCount(tr), style = kd === "ia" && ctx.rng.next() < 0.4 ? 2 : 1;
    return { q: `Marked triangle with angles ${tr.ang.map(dg).join(", ")}, ${tr.rot ? `turned ${tr.rot}°` : "not turned"}${tr.flip ? ", flipped" : ""} (${kd === "e" ? "3 sides marked the same" : n === 2 ? "2 sides marked the same" : "no sides marked"}${right ? ", right-angle mark" : ""}): same-length sides? right angle?`, a: `${n === 0 ? "none" : n}; ${right ? "Yes" : "No"}`, note: "", chk: { t: "marks", ticks: ticksOf(tr, style), box: right, expr: `mk:${tr.ang.join(",")}` }, tr, style }; });
  recC(ctx, 1, L1);
  const s1 = sheet(ctx, 1, t, "What the marks mean", "Look at the marks on each triangle. How many sides are marked the same? Is a right angle marked? Circle your answers.",
    k => wpCells(numbered(L1.map(it => m3cell(triPic(it.tr, { ticks: ticksOf(it.tr, it.style), rot: it.tr.rot, flip: it.tr.flip, maxW: 210, maxH: 112 }), [orow("Sides the same:", k, ["None", "2", "3"], [0, 2, 3].indexOf(sameCount(it.tr))), orow("Right angle:", k, ["Yes", "No"], it.tr.at === 1 ? 0 : 1)]))), ROWS3),
    [MARK_LEG, "Tick marks: sides with the same marks are the same length. A small square in a corner marks a right angle (90°)."], PB);
  // Level 2: use the marks
  const L2 = mg3cL2(ctx); recC(ctx, 2, L2);
  const s2 = sheet(ctx, 2, t, "Use the marks", "Use the marks to answer. Sides with the same marks are the same length. A small square marks a right angle.",
    k => wpCells(numbered(L2.map(it => it.html(k))), ROWS3),
    [`<span>Side AB has one mark and is 6 cm. Side BC has one mark too, so <b>BC = 6 cm</b>.</span>`, "AB and BC have the same mark; AB = 6 cm, so BC = 6 cm."], PB);
  // Level 3
  const L3 = mg3cL3(ctx); recL(ctx, 3, L3, "abcdef");
  const s3 = sheet(ctx, 3, t, "Mark it yourself", "Read each box. Draw marks with a pencil where it asks.",
    k => wpCells([..."abcdef"].map(l => [l, L3[l].html(k)]), ROWS3), [`<span>Two sides are 5 cm: draw one tick on each. A 90° corner: draw a small square.</span>`, "Two 5 cm sides: one tick on each. A 90° corner: a small square."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
const VL = ["A", "B", "C"];
const sideName = i => ["AB", "BC", "CA"][i];
function mg3cL2(ctx) {
  const u = ctx.rng.pick(U3), out = [];
  // isosceles: missing length (one tick, then two ticks)
  for (const style of [1, 2]) {
    const tr = sideTri(ctx, 1, ctx.rng.pick([0, 2]), 3, 12), tk = ticksOf(tr, style), eq = [0, 1, 2].filter(i => tk[i]), base = [0, 1, 2].find(i => !tk[i]), known = ctx.rng.pick(eq), unk = eq.find(i => i !== known);
    const lab = [0, 1, 2].map(i => (i === unk ? "?" : `${tr.s[i]} ${u}`));
    out.push({ q: `Sides ${sideName(known)} and ${sideName(unk)} have the same marks; ${sideName(known)} = ${tr.s[known]} ${u}, ${sideName(base)} = ${tr.s[base]} ${u}. ${sideName(unk)} = ?`, a: `${tr.s[unk]} ${u}`, note: "same marks, same length", chk: { t: "markside", s: tr.s, ticks: tk, unk, expr: `ms:${tr.s.join(",")}:${unk}` },
      html: k => m3cell(triPic(tr, { sideLab: lab, ticks: tk, vlab: VL, maxW: 200, maxH: 100 }), [`<div class="row"><span>Side ${sideName(unk)} =</span>${blank(k, String(tr.s[unk]), "xs")}<span>${u}</span></div>`]) });
  }
  // equilateral: one side known
  { const tr = sideTri(ctx, 0, 0, 4, 14), known = ctx.rng.int(0, 2), lab = [0, 1, 2].map(i => (i === known ? `${tr.s[i]} ${u}` : "?"));
    out.push({ q: `All three sides have the same mark; ${sideName(known)} = ${tr.s[known]} ${u}. Each other side?`, a: `${tr.s[0]} ${u}`, note: "", chk: { t: "markside", s: tr.s, ticks: [1, 1, 1], unk: (known + 1) % 3, expr: `me:${tr.s[0]}` },
      html: k => m3cell(triPic(tr, { sideLab: lab, ticks: [1, 1, 1], vlab: VL, maxW: 200, maxH: 100 }), [`<div class="row"><span>Each <b>?</b> side =</span>${blank(k, String(tr.s[0]), "xs")}<span>${u}</span></div>`]) }); }
  // right corner: which vertex
  { const tr = markTri(ctx, "sr"), ri = tr.ang.findIndex(a => a === 90);
    out.push({ q: `Scalene triangle with angles ${tr.ang.map(dg).join(", ")} and a right-angle mark at one corner. Which corner? Measure?`, a: `${VL[ri]}; 90°`, note: "", chk: { t: "markright", ang: tr.ang, ri, expr: `mr:${tr.ang.join(",")}:${tr.rot}` },
      html: k => m3cell(triPic(tr, { vlab: VL, rot: tr.rot, flip: tr.flip, maxW: 200, maxH: 96 }), [`<div class="row"><span>The right angle is at corner</span>${blank(k, VL[ri], "xs")}</div>`, `<div class="row"><span>It measures</span>${blank(k, "90", "xs")}<span>°.</span></div>`]) }); }
  // isosceles right: corner and a leg
  { const tr = markTri(ctx, "ir"), tk = ticksOf(tr, 1), ri = tr.ang.findIndex(a => a === 90), legs2 = [0, 1, 2].filter(i => tk[i]), L = ctx.rng.int(3, 12), known = ctx.rng.pick(legs2), unk = legs2.find(i => i !== known);
    const lab = [0, 1, 2].map(i => (i === known ? `${L} ${u}` : i === unk ? "?" : null));
    out.push({ q: `Right-angle mark and two sides with the same marks; ${sideName(known)} = ${L} ${u}. Corner of the right angle? ${sideName(unk)}?`, a: `${VL[ri]}; ${L} ${u}`, note: "", chk: { t: "markright", ang: tr.ang, ri, leg: L, expr: `mir:${L}:${tr.rot}:${tr.flip}` },
      html: k => m3cell(triPic(tr, { sideLab: lab, ticks: tk, vlab: VL, rot: 0, maxW: 200, maxH: 96 }), [`<div class="row"><span>Right angle at corner</span>${blank(k, VL[ri], "xs")}</div>`, `<div class="row"><span>Side ${sideName(unk)} =</span>${blank(k, String(L), "xs")}<span>${u}</span></div>`]) }); }
  // different marks
  { const tr = markTri(ctx, ctx.rng.pick(["sa", "so"]));
    out.push({ q: `Triangle with angles ${tr.ang.map(dg).join(", ")}; each side has a different number of tick marks (1, 2, 3). Are any two sides the same length?`, a: "No", note: "Different marks mean different lengths.", chk: { t: "markdiff", ticks: [1, 2, 3], expr: `md:${tr.ang.join(",")}` },
      html: k => m3cell(triPic(tr, { ticks: [1, 2, 3], rot: tr.rot, flip: tr.flip, maxW: 200, maxH: 92 }), [`<div class="row"><span>Are any two sides the same length?</span>${words(k, ["Yes", "No"], 1)}</div>`, kstep(k, "Each side has a different number of marks.")]) }); }
  return ctx.rng.shuffle(out);
}
function mg3cL3(ctx) {
  const out = {}, N = namer(ctx), u = ctx.rng.pick(U3);
  // a: mark an isosceles right triangle (legs labeled, 90° labeled)
  { const tr = markTri(ctx, "ir"), tk = ticksOf(tr, 1), ri = tr.ang.findIndex(a => a === 90), L = ctx.rng.int(4, 12), lab = [0, 1, 2].map(i => (tk[i] ? `${L} ${u}` : null)), al = tr.ang.map(a => (a === 90 ? "90°" : null));
    out.a = { q: `Add the marks: two legs are ${L} ${u}; one angle is 90°.`, a: "one tick on each leg; a small square at the 90° corner", note: "", chk: { t: "markdraw", ticks: tk, box: true, expr: `mda:${L}:${tr.rot}` },
      html: k => cellbox(k, `Draw tick marks on the sides that are the same length. Draw a small square on the right angle.`, sv(triPic(tr, { sideLab: lab, angLab: al, arcs: false, ticks: k ? tk : [0, 0, 0], box: k, markColor: KEYC, maxW: 190, maxH: 100 }), "m3mid")) }; }
  // b: mark an isosceles or equilateral triangle from lengths
  { const st = ctx.rng.pick([0, 1]), tr = sideTri(ctx, st, st === 0 ? 0 : ctx.rng.pick([0, 2]), 4, 12), tk = ticksOf(tr, 1);
    out.b = { q: `Add tick marks: sides ${tr.s.join(", ")} ${u}.`, a: st === 0 ? "one tick on all three sides" : "one tick on each of the two equal sides", note: "", chk: { t: "markdraw", ticks: tk, box: false, s: tr.s, expr: `mdb:${tr.s.join(",")}` },
      html: k => cellbox(k, `Draw tick marks to show which sides are the same length.`, sv(triPic(tr, { sideLab: triSides(tr, u), ticks: k ? tk : [0, 0, 0], markColor: KEYC, maxW: 190, maxH: 100 }), "m3mid")) }; }
  // c: perimeter from marks
  { const st = ctx.rng.pick([0, 1]), tr = sideTri(ctx, st, st === 0 ? 0 : ctx.rng.pick([0, 2]), 4, 15), tk = ticksOf(tr, 1), P = tr.s.reduce((a, b) => a + b, 0);
    const show = st === 0 ? [ctx.rng.int(0, 2)] : [tr.s.findIndex((v, i) => tk[i]), tr.s.findIndex((v, i) => !tk[i])], lab = [0, 1, 2].map(i => (show.includes(i) ? `${tr.s[i]} ${u}` : null));
    out.c = { q: `Use the marks: ${st === 0 ? `all sides marked the same, one is ${tr.s[0]} ${u}` : `two sides marked the same; labels show ${show.map(i => tr.s[i]).join(" and ")} ${u}`}. Perimeter?`, a: `${P} ${LU[u]}`, note: tr.s.join(" + "), chk: { t: "markper", s: tr.s, expr: `mp:${tr.s.join(",")}` },
      html: k => cellbox(k, `Use the marks to find the missing lengths. <b>What is the perimeter?</b>`, sv(triPic(tr, { sideLab: lab, ticks: tk, maxW: 170, maxH: 76 }), "m3mid"), `<div class="row"><span>Perimeter:</span>${blank(k, String(P), "xs")}<span>${LU[u]}</span></div>`, `${tr.s.join(" + ")} = ${P}`) }; }
  // d: which picture shows an isosceles right triangle
  { const good = markTri(ctx, "ir"), bad = markTri(ctx, ctx.rng.pick(["sr", "ia"])), first = ctx.rng.next() < 0.5, pics = first ? [good, bad] : [bad, good], ri = first ? 0 : 1;
    out.d = { q: `Which picture is marked as a right triangle with two sides the same length? A (${pics[0].ang.map(dg).join(", ")}) or B (${pics[1].ang.map(dg).join(", ")})`, a: "AB"[ri], note: "It needs a small square and two sides with the same marks.", chk: { t: "markpick", ri, kinds: pics.map(p => p.kind), expr: `mpk:${pics.map(p => p.kind).join(",")}:${pics.map(p => p.ang.join("-")).join("|")}` },
      html: k => cellbox(k, `Which picture is marked as a <b>right</b> triangle with <b>two sides the same length</b>? Circle its letter.`, `<div class="m3two">${pics.map((p, i) => `<div class="m3pk"><span class="m3let${k && i === ri ? " on" : ""}">${"AB"[i]}</span>${sv(triPic(p, { ticks: ticksOf(p, 1), rot: p.rot, flip: p.flip, maxW: 104, maxH: 72 }))}</div>`).join("")}</div>`, "", "It needs a small square and two sides with the same marks.") }; }
  // e: claim about marks
  { const who = N(), diff = ctx.rng.next() < 0.5, tr = markTri(ctx, diff ? ctx.rng.pick(["sa", "so"]) : ctx.rng.pick(["ia", "io"])), tk = diff ? [1, 2, 3] : ticksOf(tr, 1), ok = !diff;
    const why = diff ? "Each side has a different number of marks, so no two sides are the same length." : "Two sides have the same mark, so they are the same length.";
    out.e = { q: `${who} says the marks show two sides the same length. (Angles ${tr.ang.map(dg).join(", ")}; ${diff ? "marks 1, 2, 3" : "two sides with one mark each"}) Right?`, a: ok ? "Yes" : "No", note: why, chk: { t: "markclaim", ticks: tk, ok, expr: `mc:${tr.ang.join(",")}:${diff}` },
      html: k => cellbox(k, `${who} says the marks show that two sides are the same length. Is ${who} right?`, sv(triPic(tr, { ticks: tk, rot: tr.rot, flip: tr.flip, maxW: 160, maxH: 62 }), "m3mid"), `<div class="row">${words(k, ["Yes", "No"], ok ? 0 : 1)}</div>`, why) }; }
  // f: draw and mark
  { const DM = [["isosceles", "Mark the two sides that are the same length.", { A: 70, B: 70 }, [0, 1, 1]], ["equilateral", "Mark all three sides the same.", { A: 60, B: 60 }, [1, 1, 1]], ["right", "Mark the right angle.", { A: 90, B: 40 }, [0, 0, 0]],
      ["right isosceles", "Mark the right angle and the two sides that are the same length.", { A: 90, B: 45 }, [1, 0, 1]], ["scalene", "Mark each side with a different number of ticks.", { A: 50, B: 75 }, [1, 2, 3]],
      ["obtuse isosceles", "Mark the two sides that are the same length.", { A: 30, B: 120 }, [1, 0, 1]], ["acute isosceles", "Mark the two sides that are the same length.", { A: 65, B: 65 }, [0, 1, 1]]];
    const D = ctx.one(DM, x => `mdraw:${x[0]}`), T = D[0], how = D[1], sample = D[2];
    out.f = { q: `Draw ${anA(T)} ${T} triangle. ${how}`, a: `any ${T} triangle with the right marks`, note: "Sample shown on the key.", chk: { t: "tridraw", kind: T, expr: `mdr:${T}` },
      html: k => `<div class="stack m3dr"><div>Use a straightedge. Draw ${anA(T)} <b>${T}</b> triangle. ${how}</div><div class="m3pad">${k ? `<div class="svgwrap">${triangleSVG(Object.assign({ maxW: 110, maxH: 62, ticks: D[3], markColor: KEYC }, sample))}</div><div class="ks">Sample.</div>` : ""}</div></div>` }; }
  return out;
}
register({ code: "5.MG.3.c", strand: "MG", title: "Geometric Markings", levels: ["What the marks mean", "Use the marks", "Mark it yourself"], build: buildMG3c });

// ================================================================ 5.MG.3.d  compare and contrast
const PROP_A = [["has a right angle", 1], ["has an obtuse angle", 2], ["has 3 acute angles", 0]];
const PROP_S = [["has 3 sides the same length", 0], ["has exactly 2 sides the same length", 1], ["has no sides the same length", 2]];
function propTable(k, props, tris, field) {
  return `<table class="tbl m3pt"><tr><th></th>${tris.map((x, i) => `<th>${i + 1}</th>`).join("")}</tr>${props.map(([txt, v]) => `<tr><td class="m3pl">${txt}</td>${tris.map(tr => `<td>${k && tr[field] === v ? `<span class="key m3ck">✓</span>` : ""}</td>`).join("")}</tr>`).join("")}</table>`;
}
function buildMG3d(ctx) {
  const t = "Compare Triangles";
  // Level 1: property charts; one pair alike in each part
  const a1 = ctx.rng.shuffle([0, 1, 2]); a1.splice(ctx.rng.int(0, 3), 0, ctx.rng.pick([0, 1, 2]));
  const TA = a1.map(at => angTri(ctx, at, 5)), pairA = [0, 1, 2, 3].filter(i => a1.filter(x => x === a1[i]).length === 2);
  const s1t = ctx.rng.shuffle([0, 1, 2]); s1t.splice(ctx.rng.int(0, 3), 0, ctx.rng.pick([1, 2]));
  const u = ctx.rng.pick(U3), TS = s1t.map(st => sideTri(ctx, st, st === 0 ? 0 : st === 1 ? ctx.rng.pick([0, 2]) : ctx.rng.pick([0, 1, 2]), 3, 11)), pairS = [0, 1, 2, 3].filter(i => s1t.filter(x => x === s1t[i]).length === 2);
  const it1 = [
    ...TA.map((tr, i) => ({ q: `Part A triangle ${i + 1}: angles ${tr.ang.map(dg).join(", ")}. Which angle row?`, a: PROP_A.find(p => p[1] === tr.at)[0], note: "", chk: { t: "tria", ang: tr.ang, expr: `pa:${tr.ang.join(",")}` }, n: `A${i + 1}` })),
    { q: `Part A: triangles with angles ${TA.map(x => `(${x.ang.join(", ")})`).join(", ")}. Which two are alike by their angles?`, a: pairA.map(i => i + 1).join(" and "), note: "", chk: { t: "pair", vals: a1, expr: `pairA:${TA.map(x => x.ang.join("-")).join("|")}` }, n: "A5" },
    ...TS.map((tr, i) => ({ q: `Part B triangle ${i + 1}: sides ${tr.s.join(", ")} ${u}. Which side row?`, a: PROP_S.find(p => p[1] === tr.st)[0], note: "", chk: { t: "tris", s: tr.s, expr: `pb:${tr.s.join(",")}` }, n: `B${i + 1}` })),
    { q: `Part B: triangles with sides ${TS.map(x => `(${x.s.join(", ")})`).join(", ")} ${u}. Which two are alike by their sides?`, a: pairS.map(i => i + 1).join(" and "), note: "", chk: { t: "pair", vals: s1t, expr: `pairS:${TS.map(x => x.s.join("-")).join("|")}` }, n: "B5" },
  ];
  recC(ctx, 1, it1);
  const pics = (list, f) => `<div class="m3pics">${list.map((tr, i) => `<div class="m3pk"><span class="m3num">${i + 1}</span>${sv(f(tr))}</div>`).join("")}</div>`;
  const s1 = sheet(ctx, 1, t, "Property chart", "Look at each triangle. Put a check in the chart for each thing that is true. Then find the two triangles that are alike.",
    k => part("Part A", "", "Angles") + pics(TA, tr => triPic(tr, { angLab: tr.ang.map(dg), maxW: 140, maxH: 74, fs: 11 })) + propTable(k, PROP_A, TA, "at") +
      `<div class="row m3alike"><span>Alike by their angles: triangles</span>${blank(k, String(pairA[0] + 1), "xs")}<span>and</span>${blank(k, String(pairA[1] + 1), "xs")}</div>` +
      part("Part B", "margin-top:8pt", "Sides") + pics(TS, tr => triPic(tr, { sideLab: triSides(tr, u), maxW: 132, maxH: 66, fs: 11 })) + propTable(k, PROP_S, TS, "st") +
      `<div class="row m3alike"><span>Alike by their sides: triangles</span>${blank(k, String(pairS[0] + 1), "xs")}<span>and</span>${blank(k, String(pairS[1] + 1), "xs")}</div>`,
    [`<span>Angles 90°, 50°, 40°: check <b>has a right angle</b>. Two triangles that each have a right angle are alike.</span>`, "Angles 90°, 50°, 40°: has a right angle. Two right triangles are alike by their angles."]);
  // Level 2: Venn diagram and true/false
  const L2 = mg3dL2(ctx);
  const s2 = sheet(ctx, 2, t, "Sort and compare", "Part A: write each letter in the diagram. Part B: circle True or False.",
    L2.html, [`<span>A right triangle with two equal sides goes where the circles overlap. A triangle that is neither goes outside both circles.</span>`, "A triangle that fits both labels goes in the overlap; one that fits neither goes outside both circles."], PB);
  // Level 3
  const L3 = mg3dL3(ctx); recL(ctx, 3, L3, "abcdef");
  const s3 = sheet(ctx, 3, t, "Think about properties", "Read each box. Decide, then explain how you know.",
    k => wpCells([..."abcdef"].map(l => [l, L3[l].html(k)]), ROWS3), [`<span>"A right triangle has two sides the same length." <b>Sometimes</b>: 90°, 45°, 45° does; 90°, 30°, 60° does not.</span>`, "A right triangle has two sides the same length: sometimes (90-45-45 yes, 90-30-60 no)."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
function mg3dL2(ctx) {
  // categories: one angle type and one side type (isosceles or scalene); no equilateral triangles here
  const ac = ctx.rng.pick([1, 2, 0]), sc = ctx.rng.pick([1, 2]), AN = ["Acute triangle", "Right triangle", "Obtuse triangle"], SN = ["", "Isosceles", "Scalene"];
  const combos = [];
  for (const at of [0, 1, 2]) for (const st of [1, 2]) combos.push([at, st]);
  for (let tries = 0; tries < 200; tries++) {
    const pick = [...Array(6)].map(() => ctx.rng.pick(combos)), reg = pick.map(([at, st]) => (at === ac && st === sc ? "B" : at === ac ? "L" : st === sc ? "R" : "O"));
    if (!["L", "B", "R", "O"].every(r => reg.includes(r))) continue;
    if (new Set(pick.map(p => p.join())).size < 4 || pick.filter(p => p[0] === 1 && p[1] === 1).length > 1) continue;
    const tris = pick.map(([at, st]) => Object.assign(angTri(ctx, at, 5, st), { rot: ctx.rng.pick([0, 10, -10, 20, -20]), flip: ctx.rng.next() < 0.5 }));
    const put = { L: [], B: [], R: [], O: [] }; reg.forEach((r, i) => put[r].push(LETTERS[i]));
    const recs = tris.map((tr, i) => ({ q: `Triangle ${LETTERS[i]} (${tr.ang.map(dg).join(", ")}: ${TRI_A[tr.at].toLowerCase()}, ${TRI_S[tr.st].toLowerCase()}): where in the diagram "${AN[ac]}" / "${SN[sc]}"?`, a: { L: `${AN[ac]} only`, B: "both", R: `${SN[sc]} only`, O: "neither" }[reg[i]], note: "", chk: { t: "venn", at: tr.at, st: tr.st, ac, sc, expr: `vn:${ac}:${sc}:${tr.ang.join(",")}` } }));
    // Part B: three statements
    const st = [], L = i => LETTERS[i];
    const S1 = () => { const [i, j] = ctx.rng.shuffle([0, 1, 2, 3, 4, 5]).slice(0, 2), f = ctx.rng.next() < 0.5 ? "at" : "st", same = tris[i][f] === tris[j][f]; return { s: `Triangles ${L(i)} and ${L(j)} are alike by their ${f === "at" ? "angles" : "sides"}.`, v: same, why: `${L(i)} is ${(f === "at" ? TRI_A[tris[i].at] : TRI_S[tris[i].st]).toLowerCase()}; ${L(j)} is ${(f === "at" ? TRI_A[tris[j].at] : TRI_S[tris[j].st]).toLowerCase()}.` }; };
    const S2 = () => { const i = ctx.rng.int(0, 5), tA = ctx.rng.next() < 0.5 ? tris[i].at : ctx.rng.int(0, 2), tS = ctx.rng.next() < 0.5 ? tris[i].st : ctx.rng.pick([1, 2]), v = tA === tris[i].at && tS === tris[i].st; return { s: `Triangle ${L(i)} is ${TRI_S[tS].toLowerCase()} and ${TRI_A[tA].toLowerCase()}.`, v, why: `${L(i)} is ${TRI_S[tris[i].st].toLowerCase()} and ${TRI_A[tris[i].at].toLowerCase()}.` }; };
    const S3 = () => { const n = tris.filter(tr => tr.at === 1).length, g = ctx.rng.next() < 0.5 ? n : n + ctx.rng.pick([-1, 1]); return { s: `Exactly ${g} of the triangles ${g === 1 ? "is a right triangle" : "are right triangles"}.`, v: g === n, why: `${n} ${n === 1 ? "is" : "are"} right: ${tris.map((tr, i) => (tr.at === 1 ? L(i) : null)).filter(Boolean).join(", ") || "none"}.` }; };
    const stm = [S1(), S2(), S3()]; if (stm.every(x => x.v) || stm.every(x => !x.v) || stm.some(x => x.s.includes("Exactly 0 ") || x.s.includes("Exactly -"))) continue;
    stm.forEach((x, i) => recs.push({ q: `True or false: ${x.s} (${tris.map((tr, j) => `${LETTERS[j]}: ${tr.ang.join("-")}`).join(", ")})`, a: x.v ? "True" : "False", note: x.why, chk: { t: "vennstmt", text: x.s, tris: tris.map(tr => [tr.at, tr.st]), expr: `vs:${x.s}` } }));
    recs.forEach((r, i) => { markUsed(ctx, r); ctx.rec(2, i < 6 ? LETTERS[i] : String(i - 5), r.q, r.a, r.note, r.chk); });
    const html = k => part("Part A", "", "Write each letter where it belongs.") +
      `<div class="m3pics m3p6">${tris.map((tr, i) => { const big = Math.max(...tr.ang), bi = tr.ang.indexOf(big); return `<div class="m3pk"><span class="m3num">${LETTERS[i]}</span>${sv(triPic(tr, { ticks: ticksOf(tr, 1), angLab: tr.ang.map((a, j) => (j === bi && tr.at !== 1 ? dg(a) : null)), rot: tr.rot, flip: tr.flip, maxW: 136, maxH: 66, fs: 11 }))}</div>`; }).join("")}</div>` +
      `<div class="m3note">The largest angle is labeled. A small square marks a right angle. Tick marks show equal sides.</div>` +
      `<div class="m3venn">${sv(vennSVG([AN[ac], SN[sc]], k ? put : null, 470, 196))}</div>` +
      part("Part B", "margin-top:6pt", "Circle True or False.") + stm.map((x, i) => `<div class="mrow"><span class="qn">${i + 1})</span><span class="mt">${x.s}</span>${words(k, ["True", "False"], x.v ? 0 : 1)}</div>${k ? `<div class="ks m3ks">${x.why}</div>` : `<div class="ks ksp m3ks"></div>`}`).join("");
    return { html };
  }
  need(false, "venn");
}
const ASN3 = [
  { id: "ro", s: "A right triangle has an obtuse angle.", a: 2, why: "90° plus an angle more than 90° is more than 180°." },
  { id: "2r", s: "A triangle has two right angles.", a: 2, why: "90° + 90° = 180°, so there is nothing left for the third angle." },
  { id: "2o", s: "A triangle has two obtuse angles.", a: 2, why: "Two obtuse angles add to more than 180°." },
  { id: "oa", s: "An obtuse triangle has an acute angle.", a: 0, why: "Its other two angles add to less than 90°, so both are acute." },
  { id: "ri", s: "A right triangle has two sides the same length.", a: 1, why: "90°, 45°, 45° does. 90°, 30°, 60° does not." },
  { id: "os", s: "An obtuse triangle is scalene.", a: 1, why: "120°, 40°, 20° is scalene. 120°, 30°, 30° is isosceles." },
  { id: "as", s: "An acute triangle is scalene.", a: 1, why: "50°, 60°, 70° is scalene. 70°, 70°, 40° is isosceles." },
  { id: "s2", s: "A scalene triangle has two sides the same length.", a: 2, why: "Scalene means no sides are the same length." },
  { id: "i2", s: "An isosceles triangle has two sides the same length.", a: 0, why: "That is what isosceles means." },
  { id: "r1", s: "A right triangle has exactly one right angle.", a: 0, why: "A second right angle would leave 0° for the third angle." },
  { id: "a3", s: "An acute triangle has three acute angles.", a: 0, why: "Acute triangle means all three angles are less than 90°." },
  { id: "io", s: "An isosceles triangle is obtuse.", a: 1, why: "30°, 30°, 120° is obtuse. 70°, 70°, 40° is acute." },
  { id: "e3", s: "An equilateral triangle has three sides the same length.", a: 0, why: "That is what equilateral means." },
  { id: "er", s: "An equilateral triangle is a right triangle.", a: 2, why: "Its angles are all 60°." },
  { id: "ea", s: "An equilateral triangle is acute.", a: 0, why: "Its angles are all 60°, less than 90°." },
  { id: "sr", s: "A scalene triangle is a right triangle.", a: 1, why: "30°, 60°, 90° is. 50°, 60°, 70° is not." },
  { id: "ir", s: "An isosceles triangle is a right triangle.", a: 1, why: "45°, 45°, 90° is. 70°, 70°, 40° is not." },
  { id: "ar", s: "An acute triangle has a right angle.", a: 2, why: "Every angle of an acute triangle is less than 90°." },
  { id: "o1", s: "An obtuse triangle has exactly one obtuse angle.", a: 0, why: "Two obtuse angles would add to more than 180°." },
  { id: "r2a", s: "A right triangle has two acute angles.", a: 0, why: "The other two angles add to 90°, so both are less than 90°." },
  { id: "3o", s: "A triangle has three obtuse angles.", a: 2, why: "Three obtuse angles add to more than 180°." },
  { id: "so", s: "A scalene triangle is obtuse.", a: 1, why: "120°, 40°, 20° is. 50°, 60°, 70° is not." },
  { id: "180", s: "The three angles of a triangle add up to 180°.", a: 0, why: "This is true for every triangle." },
  { id: "o2s", s: "An obtuse triangle has two sides the same length.", a: 1, why: "120°, 30°, 30° does. 110°, 40°, 30° does not." },
  { id: "rs", s: "A right triangle is scalene.", a: 1, why: "30°, 60°, 90° is. 45°, 45°, 90° is not." },
  { id: "a2s", s: "An acute triangle has two sides the same length.", a: 1, why: "70°, 70°, 40° does. 50°, 60°, 70° does not." },
  { id: "e60", s: "An equilateral triangle has a 60° angle.", a: 0, why: "180 ÷ 3 = 60, so every angle is 60°." },
  { id: "r100", s: "A right triangle has a 100° angle.", a: 2, why: "90° + 100° is already more than 180°." },
  { id: "o90", s: "An obtuse triangle has a 90° angle.", a: 2, why: "An obtuse angle plus 90° is more than 180°." },
  { id: "2a", s: "A triangle has at least two acute angles.", a: 0, why: "If two angles were 90° or more, the sum would pass 180°." },
  { id: "1a", s: "A triangle has exactly one acute angle.", a: 2, why: "Every triangle has at least two acute angles." },
  { id: "ae", s: "An acute triangle is equilateral.", a: 1, why: "60°, 60°, 60° is. 50°, 60°, 70° is not." },
];
const ASN3_W = ["Always", "Sometimes", "Never"];
function mg3dL3(ctx) {
  const out = {}, N = namer(ctx), u = ctx.rng.pick(U3);
  let three;
  for (let k = 0; k < 50; k++) { three = ctx.fresh(ASN3, 3, x => `asn:${x.id}`); if (new Set(three.map(x => x.a)).size >= 2) break; three.forEach(x => ctx.used.delete(`asn:${x.id}`)); }
  ["a", "b", "c"].forEach((l, i) => { const x = three[i];
    out[l] = { q: `Always, sometimes, or never? ${x.s}`, a: ASN3_W[x.a], note: x.why, chk: { t: "asn", id: x.id, ans: x.a, expr: `asn:${x.id}` },
      html: k => cellbox(k, `Is it <b>always</b>, <b>sometimes</b>, or <b>never</b> true?`, `<div class="mq">${x.s}</div><div class="row">${words(k, ASN3_W, x.a)}</div>`, "", x.why) }; });
  // d: which one does not belong (by marks)
  { const mode = ctx.rng.pick(["right", "equal"]);
    const same = mode === "right" ? ["sr", "ir", "sr"] : ["ia", "io", "ir"], odd = mode === "right" ? ctx.rng.pick(["sa", "so", "ia"]) : ctx.rng.pick(["sa", "so", "sr"]);
    const tris = [...same.map(kd => markTri(ctx, kd)), markTri(ctx, odd)], order = ctx.rng.shuffle([0, 1, 2, 3]), pics = order.map(i => tris[i]), oi = order.indexOf(3);
    const why = mode === "right" ? "It is the only one with no right angle." : "It is the only one with no sides marked the same.";
    out.d = { q: `Which triangle does not belong? (${pics.map((p, i) => `${LETTERS[i]}: ${p.ang.join("-")}${p.kind[1] === "r" ? " right" : ""}${p.kind[0] !== "s" ? " with equal marks" : ""}`).join("; ")})`, a: `${LETTERS[oi]}: ${why}`, note: "", chk: { t: "oddone", kinds: pics.map(p => p.kind), oi, mode, expr: `odd:${pics.map(p => p.ang.join("-")).join("|")}` },
      html: k => cellbox(k, `Which triangle does <b>not</b> belong? Circle its letter. Tell why.`, `<div class="m3pics m3p2">${pics.map((p, i) => `<div class="m3pk"><span class="m3let${k && i === oi ? " on" : ""}">${LETTERS[i]}</span>${sv(triPic(p, { ticks: ticksOf(p, 1), rot: p.rot, flip: p.flip, maxW: 84, maxH: 40 }))}</div>`).join("")}</div>`, "", why) }; }
  // e: alike and different (two triangles by sides)
  { const at = ctx.rng.pick([0, 2]), stA = 1, stB = 2, A = sideTri(ctx, stA, at, 3, 10), B = sideTri(ctx, stB, at, 3, 10);
    out.e = { q: `Triangle 1: sides ${A.s.join(", ")}; triangle 2: sides ${B.s.join(", ")} (${u}); both ${TRI_A[at].toLowerCase()}. Alike? Different?`, a: `alike: both ${TRI_A[at].toLowerCase()}; different: 1 is isosceles, 2 is scalene`, note: "", chk: { t: "alike", sA: A.s, sB: B.s, at, expr: `al:${A.s.join(",")}:${B.s.join(",")}` },
      html: k => cellbox(k, `Compare the two triangles.`, `<div class="m3two">${[A, B].map((p, i) => `<div class="m3pk"><span class="m3num">${i + 1}</span>${sv(triPic(p, { sideLab: triSides(p, u), maxW: 104, maxH: 54, fs: 10.5 }))}</div>`).join("")}</div>`,
        `<div class="row m3w"><span class="m3l">Alike: both are</span>${words(k, TRI_A.map(x => x.toLowerCase()), at)}</div><div class="row m3w"><span class="m3l">Different: 1 is</span>${words(k, ["isosceles", "scalene"], 0)}</div><div class="row m3w"><span class="m3l">and 2 is</span>${words(k, ["isosceles", "scalene"], 1)}</div>`) }; }
  // f: compare two triangles given by data
  { const P = angTri(ctx, 1, 5, 1), qk = ctx.rng.pick([[1, 2], [0, 1], [2, 1]]), Q = angTri(ctx, qk[0], 5, qk[1]), sameA = Q.at === 1;
    const qs = Q.st === 1 ? "two sides the same length" : "no sides the same length", al = sameA ? "both are right triangles" : "both are isosceles", df = sameA ? "P is isosceles; Q is scalene" : `P is right; Q is ${TRI_A[Q.at].toLowerCase()}`;
    out.f = { q: `Triangle P: angles ${P.ang.map(dg).join(", ")}, two sides the same length. Triangle Q: angles ${Q.ang.map(dg).join(", ")}, ${qs}. One way alike, one way different.`, a: `Alike: ${al}. Different: ${df}.`, note: "", chk: { t: "alike2", P: P.ang, Q: Q.ang, qst: Q.st, expr: `al2:${Q.ang.join(",")}` },
      html: k => `<div class="stack"><div>Triangle P has angles ${P.ang.map(dg).join(", ")} and two sides the same length.</div><div>Triangle Q has angles ${Q.ang.map(dg).join(", ")} and ${qs}.</div><div class="row"><span>Alike:</span>${blank(k, al, "l")}</div><div class="row"><span>Different:</span>${blank(k, df, "l")}</div></div>` }; }
  return out;
}
register({ code: "5.MG.3.d", strand: "MG", title: "Compare Triangles", levels: ["Property chart", "Sort and compare", "Think about properties"], build: buildMG3d });

// ================================================================ 5.MG.3.e  tools
const TOOLS = [{ id: "protractor", n: "Protractor" }, { id: "straightedge", n: "Straightedge" }, { id: "angleruler", n: "Angle ruler" }, { id: "tablet", n: "Geometry app" }];
const TOOL_REF = refStrip([["", [["Protractor:", "measures and draws angles"], ["Straightedge:", "draws straight lines"]]], ["", [["Angle ruler:", "measures angles"], ["Geometry app:", "measures and draws on a screen"]]]]);
const JOBS1 = [
  { id: "j0", t: "Measure an angle in your math book.", ok: "Protractor", no: ["Scale", "Measuring cup", "Thermometer"] },
  { id: "j1", t: "Find the number of degrees in an angle on a worksheet.", ok: "Protractor", no: ["Scale", "Measuring cup", "Thermometer"] },
  { id: "j2", t: "Measure the angle of a roof in a photo.", ok: "Protractor", no: ["Scale", "Measuring cup", "Thermometer"] },
  { id: "j3", t: "Measure the angle where two streets meet on a map.", ok: "Protractor", no: ["Scale", "Measuring cup", "Thermometer"] },
  { id: "j4", t: "Check if the corner of a book is 90°.", ok: "Protractor", no: ["Scale", "Measuring cup", "Thermometer"] },
  { id: "j5", t: "Measure the angle of a ramp in a picture.", ok: "Protractor", no: ["Scale", "Measuring cup", "Thermometer"] },
  { id: "j6", t: "Measure the angle of a slice of pizza drawn on paper.", ok: "Protractor", no: ["Scale", "Measuring cup", "Thermometer"] },
  { id: "j7", t: "Measure the angles of a triangle on a test.", ok: "Protractor", no: ["Scale", "Measuring cup", "Thermometer"] },
  { id: "j8", t: "Draw a 70° angle on paper.", ok: "Protractor", no: ["Scale", "Measuring cup", "Thermometer"] },
  { id: "j9", t: "Draw a straight side for an angle.", ok: "Straightedge", no: ["Scale", "Measuring cup", "Thermometer"] },
  { id: "j10", t: "Draw a straight line to finish a triangle.", ok: "Straightedge", no: ["Scale", "Measuring cup", "Thermometer"] },
  { id: "j11", t: "Draw a straight line between two dots.", ok: "Straightedge", no: ["Scale", "Measuring cup", "Thermometer"] },
  { id: "j12", t: "Draw the sides of a triangle on paper.", ok: "Straightedge", no: ["Scale", "Measuring cup", "Thermometer"] },
  { id: "j13", t: "Draw straight lines for a game board.", ok: "Straightedge", no: ["Scale", "Measuring cup", "Thermometer"] },
  { id: "j14", t: "Draw the two rays of an angle.", ok: "Straightedge", no: ["Scale", "Measuring cup", "Thermometer"] },
  { id: "j15", t: "Draw a straight path on a map.", ok: "Straightedge", no: ["Scale", "Measuring cup", "Thermometer"] },
  { id: "j16", t: "Connect three dots to make a triangle.", ok: "Straightedge", no: ["Scale", "Measuring cup", "Thermometer"] },
  { id: "j17", t: "Draw a straight line under a title.", ok: "Straightedge", no: ["Scale", "Measuring cup", "Thermometer"] },
  { id: "j18", t: "Measure how far a door is open.", ok: "Angle ruler", no: ["Scale", "Measuring cup", "Thermometer"] },
  { id: "j19", t: "Measure how far a laptop screen is tipped back.", ok: "Angle ruler", no: ["Scale", "Measuring cup", "Thermometer"] },
  { id: "j20", t: "Measure how wide scissors are open.", ok: "Angle ruler", no: ["Scale", "Measuring cup", "Thermometer"] },
  { id: "j21", t: "Measure how far a gate is open.", ok: "Angle ruler", no: ["Scale", "Measuring cup", "Thermometer"] },
  { id: "j22", t: "Measure the angle between the hands of a real clock.", ok: "Angle ruler", no: ["Scale", "Measuring cup", "Thermometer"] },
  { id: "j23", t: "Measure how far a book's cover is open.", ok: "Angle ruler", no: ["Scale", "Measuring cup", "Thermometer"] },
  { id: "j24", t: "Measure the angle of a folding chair's legs.", ok: "Angle ruler", no: ["Scale", "Measuring cup", "Thermometer"] },
  { id: "j25", t: "Measure how far a cabinet door is open.", ok: "Angle ruler", no: ["Scale", "Measuring cup", "Thermometer"] },
  { id: "j26", t: "Measure how far a faucet handle is turned.", ok: "Angle ruler", no: ["Scale", "Measuring cup", "Thermometer"] },
  { id: "j27", t: "Measure an angle on a tablet screen.", ok: "Geometry app", no: ["Scale", "Measuring cup", "Thermometer"] },
  { id: "j28", t: "Draw a triangle on a computer screen.", ok: "Geometry app", no: ["Scale", "Measuring cup", "Thermometer"] },
  { id: "j29", t: "Find the size of an angle in a drawing app.", ok: "Geometry app", no: ["Scale", "Measuring cup", "Thermometer"] },
  { id: "j30", t: "Make a 45° angle on a tablet.", ok: "Geometry app", no: ["Scale", "Measuring cup", "Thermometer"] },
  { id: "j31", t: "Draw an angle on a computer and see its measure.", ok: "Geometry app", no: ["Scale", "Measuring cup", "Thermometer"] },
  { id: "j32", t: "Measure the angles of a shape in a math game on a tablet.", ok: "Geometry app", no: ["Scale", "Measuring cup", "Thermometer"] },
  { id: "j33", t: "Draw a right triangle on a laptop.", ok: "Geometry app", no: ["Scale", "Measuring cup", "Thermometer"] },
  { id: "j34", t: "Check an angle in a computer drawing.", ok: "Geometry app", no: ["Scale", "Measuring cup", "Thermometer"] },
  { id: "j35", t: "Make an obtuse angle on a tablet screen.", ok: "Geometry app", no: ["Scale", "Measuring cup", "Thermometer"] },
];
const JOBS2 = [
  { id: "mp0", t: "Measure an angle drawn on paper.", ok: ["protractor", "angleruler"] },
  { id: "mp1", t: "Check whether the corner of a desk is a right angle.", ok: ["protractor", "angleruler"] },
  { id: "mp2", t: "Measure the angle between the hands of a clock poster.", ok: ["protractor", "angleruler"] },
  { id: "mp3", t: "Measure an angle in a workbook.", ok: ["protractor", "angleruler"] },
  { id: "mp4", t: "Measure the corner of a paper triangle.", ok: ["protractor", "angleruler"] },
  { id: "mp5", t: "Measure an angle on a paper map.", ok: ["protractor", "angleruler"] },
  { id: "mp6", t: "Measure an angle on a poster.", ok: ["protractor", "angleruler"] },
  { id: "mp7", t: "Measure the angles of a shape on a worksheet.", ok: ["protractor", "angleruler"] },
  { id: "mp8", t: "Measure the angle of a kite in a picture book.", ok: ["protractor", "angleruler"] },
  { id: "mp9", t: "Measure an angle on a sign drawn on paper.", ok: ["protractor", "angleruler"] },
  { id: "mp10", t: "Measure the corner of a paper fan.", ok: ["protractor", "angleruler"] },
  { id: "mp11", t: "Measure the angle of a slide in a drawing.", ok: ["protractor", "angleruler"] },
  { id: "mp12", t: "Measure an angle in a coloring page.", ok: ["protractor", "angleruler"] },
  { id: "mp13", t: "Measure an angle on a graph paper drawing.", ok: ["protractor", "angleruler"] },
  { id: "mp14", t: "Measure the angle of a mountain in a picture.", ok: ["protractor", "angleruler"] },
  { id: "mp15", t: "Measure an angle in a paper puzzle.", ok: ["protractor", "angleruler"] },
  { id: "dp0", t: "Draw a 60° angle on paper. (Circle the two tools you use.)", ok: ["protractor", "straightedge"] },
  { id: "dp1", t: "Draw a 120° angle on paper. (Circle the two tools you use.)", ok: ["protractor", "straightedge"] },
  { id: "dp2", t: "Draw a 35° angle on paper. (Circle the two tools you use.)", ok: ["protractor", "straightedge"] },
  { id: "dp3", t: "Draw a right angle on paper. (Circle the two tools you use.)", ok: ["protractor", "straightedge"] },
  { id: "dp4", t: "Draw a 150° angle on paper. (Circle the two tools you use.)", ok: ["protractor", "straightedge"] },
  { id: "dp5", t: "Draw a 75° angle on paper. (Circle the two tools you use.)", ok: ["protractor", "straightedge"] },
  { id: "dp6", t: "Draw a 45° angle in your notebook. (Circle the two tools you use.)", ok: ["protractor", "straightedge"] },
  { id: "dp7", t: "Draw a 100° angle on a poster. (Circle the two tools you use.)", ok: ["protractor", "straightedge"] },
  { id: "dp8", t: "Draw a 25° angle on paper. (Circle the two tools you use.)", ok: ["protractor", "straightedge"] },
  { id: "dp9", t: "Draw a 140° angle on paper. (Circle the two tools you use.)", ok: ["protractor", "straightedge"] },
  { id: "dp10", t: "Draw an 80° angle on paper. (Circle the two tools you use.)", ok: ["protractor", "straightedge"] },
  { id: "dp11", t: "Draw a 110° angle on paper. (Circle the two tools you use.)", ok: ["protractor", "straightedge"] },
  { id: "dp12", t: "Draw a 55° angle on a worksheet. (Circle the two tools you use.)", ok: ["protractor", "straightedge"] },
  { id: "dp13", t: "Draw a 165° angle on paper. (Circle the two tools you use.)", ok: ["protractor", "straightedge"] },
  { id: "dp14", t: "Draw a 15° angle on paper. (Circle the two tools you use.)", ok: ["protractor", "straightedge"] },
  { id: "dp15", t: "Draw a 130° angle in your notebook. (Circle the two tools you use.)", ok: ["protractor", "straightedge"] },
  { id: "lp0", t: "Draw a straight line on paper.", ok: ["straightedge"] },
  { id: "lp1", t: "Underline a title with a straight line.", ok: ["straightedge"] },
  { id: "lp2", t: "Draw a straight line to connect two points.", ok: ["straightedge"] },
  { id: "lp3", t: "Draw straight lines to make a box for a chart.", ok: ["straightedge"] },
  { id: "lp4", t: "Draw the sides of a square on paper.", ok: ["straightedge"] },
  { id: "lp5", t: "Draw a straight line across a page.", ok: ["straightedge"] },
  { id: "lp6", t: "Draw a number line on paper.", ok: ["straightedge"] },
  { id: "lp7", t: "Draw the three sides of a triangle on paper.", ok: ["straightedge"] },
  { id: "lp8", t: "Draw a straight line to split a page in half.", ok: ["straightedge"] },
  { id: "lp9", t: "Draw the sides of a rectangle on paper.", ok: ["straightedge"] },
  { id: "lp10", t: "Draw straight lines for a tic-tac-toe board.", ok: ["straightedge"] },
  { id: "lp11", t: "Draw a straight road on a paper map.", ok: ["straightedge"] },
  { id: "lp12", t: "Draw a straight line between two cities on a paper map.", ok: ["straightedge"] },
  { id: "lp13", t: "Draw the edges of a box for a chart.", ok: ["straightedge"] },
  { id: "lp14", t: "Draw a straight line to finish a letter T.", ok: ["straightedge"] },
  { id: "lp15", t: "Draw straight lines to make a grid.", ok: ["straightedge"] },
  { id: "ms0", t: "Measure an angle on a tablet screen.", ok: ["tablet"] },
  { id: "ms1", t: "Find the size of an angle in a computer drawing.", ok: ["tablet"] },
  { id: "ms2", t: "Measure an angle in a math game on a laptop.", ok: ["tablet"] },
  { id: "ms3", t: "Check an angle on a phone screen.", ok: ["tablet"] },
  { id: "ms4", t: "Measure the corner of a shape on a smartboard screen.", ok: ["tablet"] },
  { id: "ms5", t: "Find the measure of an angle in a drawing app.", ok: ["tablet"] },
  { id: "ms6", t: "Measure an angle on a map on a computer.", ok: ["tablet"] },
  { id: "ms7", t: "Measure the angle of a ramp in a video game.", ok: ["tablet"] },
  { id: "ms8", t: "Measure an angle in a computer drawing of a house.", ok: ["tablet"] },
  { id: "ms9", t: "Check whether a corner on a tablet is 90°.", ok: ["tablet"] },
  { id: "ms10", t: "Measure the angle of a roof in a computer game.", ok: ["tablet"] },
  { id: "ms11", t: "Measure the angles of a triangle on a smartboard.", ok: ["tablet"] },
  { id: "ds0", t: "Draw an angle on a tablet screen.", ok: ["tablet"] },
  { id: "ds1", t: "Draw a triangle on a computer.", ok: ["tablet"] },
  { id: "ds2", t: "Make a 30° angle in a drawing app.", ok: ["tablet"] },
  { id: "ds3", t: "Draw a right angle on a laptop.", ok: ["tablet"] },
  { id: "ds4", t: "Make an obtuse angle on a tablet.", ok: ["tablet"] },
  { id: "ds5", t: "Draw a straight line in a drawing app.", ok: ["tablet"] },
  { id: "ds6", t: "Draw a 90° corner on a smartboard.", ok: ["tablet"] },
  { id: "ds7", t: "Draw a shape with angles on a phone.", ok: ["tablet"] },
  { id: "ds8", t: "Draw a 120° angle on a tablet.", ok: ["tablet"] },
  { id: "ds9", t: "Draw a right triangle on a smartboard.", ok: ["tablet"] },
  { id: "ds10", t: "Make an acute angle in a drawing app.", ok: ["tablet"] },
  { id: "ds11", t: "Draw a triangle on a phone screen.", ok: ["tablet"] },
];
const STEPS_M = ["Put the center mark of the protractor on the vertex.", "Line up the 0° line with one ray.", "Find where the other ray crosses the scale.", "Read the number on the scale that starts at 0."];
const STEPS_D = d => ["Use a straightedge to draw a ray.", "Put the protractor's center mark on the ray's endpoint, with 0° on the ray.", `Make a dot at ${d}° on the scale.`, "Use the straightedge to draw a ray from the endpoint through the dot."];
function buildMG3e(ctx) {
  const t = "Angle Tools";
  const VAR = { protractor: [0, 10, -10, 20, -20, 30, -30, 15, -15, 25, -25, 5].map(t => ({ t, d: t ? `tipped ${Math.abs(t)}° ${t > 0 ? "left" : "right"}` : "flat" })),
    straightedge: [0, 15, -15, 30, -30, 45, -45, 60, -60, 90, 20, -20].map(t => ({ t, d: t === 90 ? "standing up" : t ? `slanted ${Math.abs(t)}° ${t > 0 ? "up" : "down"}` : "flat" })),
    angleruler: [20, 30, 40, 50, 60, 70, 80, 25, 35, 45, 55, 65].map(a => ({ a, d: `opened to ${a}°` })), tablet: range(3, 14).map(x => 10 * x).concat([45]).map(a => ({ a, d: `showing a ${a}° angle` })) };
  const tools = ctx.rng.shuffle(TOOLS).map(tl => Object.assign({}, tl, { v: ctx.one(VAR[tl.id], v => `tv:${tl.id}:${v.d}`) })), jobs = ctx.fresh(JOBS1, 4, j => `job1:${j.id}`, j => j.ok);
  const A1 = tools.map(tl => ({ q: `Picture of ${anA(tl.n)} ${tl.n.toLowerCase()} (${tl.v.d}). Name it.`, a: tl.n, note: "", chk: { t: "toolname", id: tl.id, expr: `tn:${tl.id}:${tl.v.d}` }, tl }));
  const B1 = jobs.map(j => { const no = ctx.rng.pick(j.no), opts = ctx.rng.next() < 0.5 ? [j.ok, no] : [no, j.ok]; return { q: `${j.t} Which tool: ${opts.join(" or ")}?`, a: j.ok, note: "", chk: { t: "tooljob", id: j.id, opts, expr: `tj:${j.id}` }, j, opts }; });
  recC(ctx, 1, A1.concat(B1));
  const s1 = sheet(ctx, 1, t, "Name the tool", "Boxes 1 to 4: circle the name of the tool. Boxes 5 to 8: circle the tool for the job.",
    k => wpCells(numbered([...A1.map(it => m3cell(toolSVG(it.tl.id, 138, it.tl.v), [`<div class="m3o2">${words(k, TOOLS.map(x => x.n), TOOLS.findIndex(x => x.id === it.tl.id))}</div>`])),
      ...B1.map(it => `<div class="m3c"><div class="mq">${it.j.t}</div><div class="m3fill"></div>${orow("", k, it.opts, it.opts.indexOf(it.j.ok))}</div>`)]), ROWS4),
    [`<span class="svgwrap">${toolSVG("protractor", 70)}</span><span>A <b>protractor</b> measures angles in degrees.</span>`, "A protractor measures angles in degrees."], PB);
  // Level 2
  const J2 = (() => { const cats = ctx.rng.shuffle(["mp", "dp", "lp", "ms", "ds"]); cats.push(ctx.rng.pick(["mp", "dp", "lp"]));
    return cats.map(c => ctx.one(JOBS2.filter(j => j.id.startsWith(c) && !ctx.used.has(`job2:${j.id}`)), j => `job2:${j.id}`)); })();
  const it2 = J2.map(j => ({ q: `${j.t} Circle every tool that could do it.`, a: j.ok.map(id => TOOLS.find(x => x.id === id).n).join(", "), note: "", chk: { t: "toolall", id: j.id, expr: `ta:${j.id}` }, j }));
  recC(ctx, 2, it2);
  const s2 = sheet(ctx, 2, t, "Choose the tools", "Read the job. Use the chart. Circle every tool that could do the job.",
    k => TOOL_REF + `<div class="m3rows m3sp">${it2.map((it, i) => `<div class="mrow2"><div class="mrt"><span class="qn">${i + 1})</span><span>${it.j.t}</span></div><div class="mro">${words(k, TOOLS.map(x => x.n), it.j.ok.map(id => TOOLS.findIndex(x => x.id === id)))}</div></div>`).join("")}</div>`,
    [`<span>Measure an angle on paper:</span><span class="words"><span class="exon">Protractor</span><span>Straightedge</span><span class="exon">Angle ruler</span></span>`, "Measure an angle on paper: protractor or angle ruler."], PB);
  // Level 3
  const L3 = mg3eL3(ctx); recL(ctx, 3, L3, "abcdef");
  const s3 = sheet(ctx, 3, t, "Use the tools", "Read each box. You need a protractor and a straightedge.",
    k => wpCells([..."abcdef"].map(l => [l, L3[l].html(k)]), ["minmax(0,1.07fr)", "minmax(0,0.86fr)", "minmax(0,1.07fr)"]), [`<span>To measure, put the center mark on the vertex and 0° on one ray. Read the scale that starts at 0.</span>`, "Center mark on the vertex, 0° on one ray, read the scale that starts at 0."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
const stepsCell = (k, title, steps, order) => cellbox(k, title, `<table class="m3st">${order.map(i => `<tr><td>${nbox(k, String(i + 1), "0.34in")}</td><td>${steps[i]}</td></tr>`).join("")}</table>`);
function mg3eL3(ctx) {
  const out = {}, N = namer(ctx);
  const PERM4 = [0, 1, 2, 3].flatMap(a => [0, 1, 2, 3].flatMap(b => [0, 1, 2, 3].flatMap(c => [0, 1, 2, 3].map(d => [a, b, c, d])))).filter(p => new Set(p).size === 4 && p.some((x, i) => x !== i));
  { const order = ctx.one(PERM4, o => `stm:${o.join("")}`);
    out.a = { q: `Number the steps for measuring an angle: ${order.map(i => STEPS_M[i]).join(" | ")}`, a: order.map(i => i + 1).join(", "), note: "", chk: { t: "steps", which: "m", order, expr: `stm:${order.join("")}` }, html: k => stepsCell(k, "Number the steps <b>1 to 4</b> to measure an angle.", STEPS_M, order) }; }
  { const d = ctx.one(range(20, 160).filter(x => x !== 90), x => `dr:${x}`);
    out.b = { q: `Use a protractor and a straightedge. Draw ${d === 80 || d === 11 || (d >= 80 && d < 90) ? "an" : "a"} ${d}° angle.`, a: `an angle of ${d}°`, note: "Sample shown on the key.", chk: { t: "angdrawd", d, expr: `dr:${d}` },
      html: k => `<div class="stack m3dr"><div>Use a protractor and a straightedge. Draw an angle that measures <b>${d}°</b>.</div><div class="m3pad">${k ? `<div class="svgwrap">${angleSVG({ deg: d, len: 70, label: `${d}°`, labelColor: KEYC })}</div><div class="ks">Check with a protractor (${d - 2}° to ${d + 2}°).</div>` : ""}</div></div>` }; }
  { const who = N(), W = ctx.one([["an inch ruler", "3 inches", "Inches measure length"], ["a centimeter ruler", "8 centimeters", "Centimeters measure length"], ["a measuring cup", "2 cups", "Cups measure liquid volume"], ["a scale", "40 grams", "Grams measure mass"],
      ["a yardstick", "1 foot", "Feet measure length"], ["a tape measure", "6 inches", "Inches measure length"], ["a clock", "15 minutes", "Minutes measure time"], ["a meter stick", "1 meter", "Meters measure length"]], x => `fix:${x[0]}`);
    out.c = { q: `${who} used ${W[0]} on an angle and said it measures ${W[1]}. What tool should ${who} use? What unit?`, a: "a protractor; degrees", note: `${W[2]}, not angles.`, chk: { t: "toolfix", expr: `fix:${W[0]}` },
      html: k => cellbox(k, `${who} put ${W[0]} on an angle and said, "This angle is ${W[1]}."`, `<div class="row"><span>Tool to use:</span>${blank(k, "protractor", "m")}</div><div class="row"><span>Angles are measured in</span>${blank(k, "degrees", "s")}</div>`, "", `${W[2]}, not angles.`) }; }
  { const x = ctx.one(range(4, 32).map(k => 5 * k).filter(d => d !== 90).flatMap(d => [0, 180 - d].map(r => ({ d, r }))), y => `ms:${y.d}:${y.r}`);
    out.d = { q: `Use a protractor to measure the angle (${angDesc(x)}).`, a: `${x.d}°`, note: `accept ${x.d - 2}° to ${x.d + 2}°`, chk: { t: "measure", deg: x.d, expr: `ms:${x.d}:${x.r}` },
      html: k => cellbox(k, `Use your protractor. Measure the angle.`, sv(angleSVG({ deg: x.d, rot: x.r, len: x.d > 95 ? 82 : 92, mark: "arc" }), "m3mid"), `<div class="row"><span>It measures</span>${blank(k, String(x.d), "xs")}<span>°.</span></div>${k ? `<div class="small ks">Accept ${x.d - 2}° to ${x.d + 2}°.</div>` : ""}`) }; }
  { const { d, order } = ctx.one(range(5, 31).map(k => 5 * k).filter(d => d !== 90).flatMap(d => PERM4.map(order => ({ d, order }))), y => `std:${y.d}:${y.order.join("")}`), S = STEPS_D(d);
    out.e = { q: `Number the steps for drawing a ${d}° angle: ${order.map(i => S[i]).join(" | ")}`, a: order.map(i => i + 1).join(", "), note: "", chk: { t: "steps", which: "d", order, expr: `std:${order.join("")}` }, html: k => stepsCell(k, `Number the steps <b>1 to 4</b> to draw a ${d}° angle.`, S, order) }; }
  { const who = N(), SIT = [["measure an angle drawn on paper", ["pr", "ar"], "protractor"], ["draw a 50° angle on paper", ["pr"], "protractor"], ["measure an angle on a tablet screen", ["app"], "geometry app"],
      ["draw an angle on a tablet screen", ["app"], "geometry app"], ["draw a straight line on paper", ["se"], "straightedge"]], TL = { pr: "a protractor", se: "a straightedge", ar: "an angle ruler", app: "a geometry app on a tablet" };
    const C = ctx.one(SIT.flatMap(([sit, fits, best]) => Object.keys(TL).map(id => ({ sit, id, fit: fits.includes(id), best }))), x => `bestt:${x.sit}:${x.id}`);
    const why = C.fit ? `${TL[C.id][0].toUpperCase() + TL[C.id].slice(1)} can ${C.sit.split(" on ")[0]}${C.sit.includes("paper") ? " on paper" : " on a screen"}.` : `${C.best[0].toUpperCase() + C.best.slice(1)} is the tool to ${C.sit}.`;
    out.f = { q: `${who} wants to ${C.sit}. ${who} picks ${TL[C.id]}. Good choice?`, a: C.fit ? "Yes" : `No; ${C.best}`, note: why, chk: { t: "toolbest", id: C.id, fit: C.fit, expr: `tb:${C.sit}:${C.id}` },
      html: k => cellbox(k, `${who} wants to ${C.sit}. ${who} picks <b>${TL[C.id]}</b>. Is that a good choice?`, `<div class="row">${words(k, ["Yes", "No"], C.fit ? 0 : 1)}</div>`, "", why) }; }
  return out;
}
register({ code: "5.MG.3.e", strand: "MG", title: "Angle Tools", levels: ["Name the tool", "Choose the tools", "Use the tools"], build: buildMG3e });

// ================================================================ 5.MG.3.f  measure angles
function protItem(ctx, d, open, scales, step, R, lab) {
  return { q: `Protractor picture: ${lab}. The angle opens to the ${open}. Read it.`, a: `${d}°`, note: open === "right" ? "0 is at the right" : "0 is at the left", chk: { t: "prot", deg: d, open, expr: `pr:${d}:${open}:${scales}` },
    html: k => m3cell(protractorSVG({ deg: d, open, R, scales, step, keyMark: k, rayLen: R + 18 }), [`<div class="row m3ar"><span>The angle measures</span>${blank(k, String(d), "xs")}<span>°.</span></div>`]) };
}
function buildMG3f(ctx) {
  const t = "Measure Angles";
  // Level 1: one scale, multiples of 10
  const P1 = (lo, hi) => range(lo, hi).map(x => 5 * x).flatMap(d => ["right", "left"].map(open => ({ d, open })));
  const L1 = spreadOrder(ctx, [...ctx.fresh(P1(2, 17), 3, x => `p1:${x.d}:${x.open}`), ...ctx.fresh(P1(19, 34), 3, x => `p1:${x.d}:${x.open}`)], x => angT(x.d)).map(x => protItem(ctx, x.d, x.open, "one", 5, 128, `one scale, ${x.d}°`));
  recC(ctx, 1, L1);
  const s1 = sheet(ctx, 1, t, "Read the protractor", "The protractor is already lined up. Start at 0 on the bottom ray. Count up to the other ray. Write the measure.",
    k => wpCells(numbered(L1.map(it => it.html(k))), ROWS3), [`<span class="svgwrap">${protractorSVG({ deg: 40, R: 100, scales: "one", step: 10, rayLen: 112, every: 20 })}</span><span>Start at <b>0</b>. The other ray crosses <b>40</b>. The angle is <b>40°</b>.</span>`, "Start at 0; the other ray crosses 40, so the angle is 40°."], PB);
  // Level 2: two scales, multiples of 5
  const P2 = (lo, hi, f = () => true) => range(lo, hi).filter(f).flatMap(d => ["right", "left"].map(open => ({ d, open })));
  const d2 = [...ctx.fresh(P2(12, 88, d => d % 5), 2, x => `p2:${x.d}:${x.open}`), ...ctx.fresh(P2(92, 168, d => d % 5), 2, x => `p2:${x.d}:${x.open}`), ...ctx.fresh(P2(15, 165, d => d % 5 === 0 && d !== 90), 2, x => `p2:${x.d}:${x.open}`)];
  const L2 = spreadOrder(ctx, d2, x => angT(x.d)).map(x => protItem(ctx, x.d, x.open, "both", 1, 130, `two scales, ${x.d}°`));
  recC(ctx, 2, L2);
  const s2 = sheet(ctx, 2, t, "Pick the right scale", "Find the 0 on the bottom ray. Use the scale that starts at that 0. Write the measure.",
    k => wpCells(numbered(L2.map(it => it.html(k))), ROWS3), [`<span>The bottom ray points <b>left</b>, so start at the 0 on the left. Count up on that scale.</span>`, "If the bottom ray points left, start at the 0 on the left and count up on that scale."], PB);
  // Level 3: no protractor drawn
  const L3 = mg3fL3(ctx); recL(ctx, 3, L3, "abcdef");
  const s3 = sheet(ctx, 3, t, "Measure on your own", "Use your own protractor. You may make the rays longer with a straightedge. Answers are close if they are within 2°.",
    k => wpCells([..."abcdef"].map(l => [l, L3[l].html(k)]), ROWS3), [`<span>Center mark on the vertex, 0° on one ray, then read the scale that starts at that 0.</span>`, "Center mark on the vertex, 0° on one ray, read the scale that starts at that 0."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
function mg3fL3(ctx) {
  const out = {}, pool = range(3, 33).map(x => 5 * x).filter(d => d !== 90);
  const ds = spreadOrder(ctx, [...ctx.fresh(pool.filter(d => d < 90), 2, d => `m3:${d}`), ...ctx.fresh(pool.filter(d => d > 90), 2, d => `m3:${d}`)], angT);
  ds.forEach((d, i) => { const l = "abcd"[i], r = i < 2 ? ctx.rng.pick([0, 180 - d]) : 5 * ctx.rng.pick([-6, -4, 4, 6, 8, 10].filter(x => 5 * x + d <= 215)), x = { d, r };
    out[l] = { q: `Measure the angle (${angDesc(x)}).`, a: `${d}°`, note: `accept ${d - 2}° to ${d + 2}°`, chk: { t: "measure", deg: d, expr: `ms3:${d}:${r}` },
      html: k => cellbox(k, i < 2 ? `Measure the angle.` : `Measure the angle. It is turned, so turn your protractor too.`, sv(angleSVG({ deg: d, rot: r, len: i < 2 ? 86 : 78 }), "m3mid"), `<div class="row"><span>It measures</span>${blank(k, String(d), "xs")}<span>°.</span></div>${k ? `<div class="small ks">Accept ${d - 2}° to ${d + 2}°.</div>` : ""}`) }; });
  { const d = 5 * ctx.rng.int(4, 32);
    out.e = { q: `Draw an angle that measures ${d}°.`, a: `an angle of ${d}°`, note: "Sample shown on the key.", chk: { t: "angdrawd", d, expr: `dr3:${d}` },
      html: k => `<div class="stack m3dr"><div>Use your protractor and a straightedge. Draw an angle that measures <b>${d}°</b>.</div><div class="m3pad">${k ? `<div class="svgwrap">${angleSVG({ deg: d, len: 66, label: `${d}°`, labelColor: KEYC })}</div>` : ""}</div></div>` }; }
  { const d = ctx.one(pool.filter(x => x % 10 === 0 && x >= 30 && x <= 150 && x !== 90), x => `est:${x}`), r = ctx.rng.pick([0, 180 - d]), ests = [d - 30 < 10 ? d + 60 : d - 30, d, d + 30 > 170 ? d - 60 : d + 30].sort((a, b) => a - b);
    out.f = { q: `Estimate (${ests.map(dg).join(", ")}), then measure the angle (${d}°).`, a: `about ${d}°; ${d}°`, note: `accept ${d - 2}° to ${d + 2}°`, chk: { t: "estmeas", deg: d, ests, expr: `em:${d}:${r}` },
      html: k => cellbox(k, `First estimate: circle the closest. Then measure.`, `<div class="m3est">${sv(angleSVG({ deg: d, rot: r, len: 78 }))}<div class="m3estc">${choices(k, ests.map(dg), ests.indexOf(d), "")}</div></div>`, `<div class="row"><span>It measures</span>${blank(k, String(d), "xs")}<span>°.</span></div>`) }; }
  return out;
}
register({ code: "5.MG.3.f", strand: "MG", title: "Measure Angles", levels: ["Read the protractor", "Pick the right scale", "Measure on your own"], build: buildMG3f });

// ================================================================ 5.MG.3.g  angles of a triangle
/** A triangle with two known angles and one unknown ("?"). step: angles are multiples of step. */
function sumTri(ctx, at, step, rightLab = true) {
  const tr = angTri(ctx, at, step), kp = i => `tsk:${tr.ang.filter((_, j) => j !== i).sort((a, b) => a - b).join(",")}`, cand = [0, 1, 2].filter(i => tr.ang[i] !== 90 && !ctx.used.has(kp(i)));
  need(cand.length > 0, "a new pair of known angles");
  const fresh = cand.filter(i => !ctx.last.has(kp(i))), u = ctx.rng.pick(fresh.length ? fresh : cand), rot = ctx.rng.pick([0, 0, 10, -10, 20]), flip = ctx.rng.next() < 0.5;
  ctx.used.add(kp(u));
  const known = [0, 1, 2].filter(i => i !== u), lab = tr.ang.map((a, i) => (i === u ? "?" : a === 90 && !rightLab ? null : dg(a)));
  return Object.assign(tr, { u, known, lab, rot, flip });
}
function buildMG3g(ctx) {
  const t = "Angles of a Triangle";
  const types1 = ctx.rng.shuffle(ctx.v % 3 === 2 ? [0, 0, 2, 2, 2, 0] : [0, 0, 1, 2, 2, ctx.rng.pick([0, 2])]);
  const L1 = types1.map(at => { const tr = sumTri(ctx, at, 5), [a, b] = tr.known.map(i => tr.ang[i]), c = tr.ang[tr.u];
    return { q: `Triangle with angles ${a}° and ${b}°. Find the third angle.`, a: `${c}°`, note: `${a} + ${b} = ${a + b}; 180 − ${a + b} = ${c}`, chk: { t: "tsum", known: [a, b], expr: `ts1:${tr.ang.join(",")}:${tr.u}` },
      html: k => `<div class="m3c">${sv(triPic(tr, { angLab: tr.lab, maxW: 200, maxH: 84 }))}<div class="row"><span class="small">Add:</span>${boxRow(k, [String(a), String(b), String(a + b)], ["+", "="], "0.5in")}</div><div class="row"><span class="small">Subtract:</span>${boxRow(k, [{ t: "180" }, String(a + b), String(c)], ["−", "="], "0.5in")}<span>°</span></div></div>` }; });
  recC(ctx, 1, L1);
  const s1 = sheet(ctx, 1, t, "Add, then subtract", "The three angles of a triangle add to 180°. Add the two angles you know. Subtract from 180°.",
    k => wpCells(numbered(L1.map(it => it.html(k))), ROWS3), [`<span class="svgwrap">${tornSVG(50, 60)}</span><span>Tear off the corners. They make a straight line: <b>50° + 60° + 70° = 180°</b>.</span>`, "Tear off the corners of a triangle; they make a straight line, so 50° + 60° + 70° = 180°."], PB);
  // Level 2
  const types2 = ctx.rng.shuffle([0, 1, 1, 2, 2, ctx.rng.pick([0, 2])]);
  const L2 = types2.map((at, i) => { const tr = sumTri(ctx, at, i % 2 ? 1 : 5, false), [a, b] = tr.known.map(j => tr.ang[j]), c = tr.ang[tr.u];
    return { q: `Triangle with angles ${a}° and ${b}°${(a === 90 || b === 90) ? " (90° shown by a square)" : ""}. Find the unknown angle.`, a: `${c}°`, note: `180 − ${a} − ${b} = ${c}`, chk: { t: "tsum", known: [a, b], expr: `ts2:${tr.ang.join(",")}:${tr.u}` },
      html: k => m3cell(triPic(tr, { angLab: tr.lab, rot: tr.rot, flip: tr.flip, maxW: 210, maxH: 104 }), [`<div class="row m3ar"><span><b>?</b> =</span>${blank(k, String(c), "xs")}<span>°</span></div>`, kstep(k, `180 − ${a} − ${b} = ${c}`)]) }; });
  recC(ctx, 2, L2);
  const s2 = sheet(ctx, 2, t, "Find the unknown angle", "The three angles of a triangle add to 180°. A small square means 90°. Find each unknown angle.",
    k => wpCells(numbered(L2.map(it => it.html(k))), ROWS3), [`<span>A right triangle has a 35° angle: 180 − 90 − 35 = <b>55°</b>.</span>`, "A right triangle with a 35° angle: 180 − 90 − 35 = 55°."], PB);
  // Level 3
  const L3 = mg3gL3(ctx); recL(ctx, 3, L3, "abcdef");
  const s3 = sheet(ctx, 3, t, "Use the 180° rule", "Read each box. Show your work.",
    k => wpCells([..."abcdef"].map(l => [l, L3[l].html(k)]), ROWS3), [`<span>Angles 40°, 60°, 80°: 40 + 60 + 80 = 180, so they <b>can</b> be the angles of one triangle.</span>`, "40° + 60° + 80° = 180°, so they can be the angles of one triangle."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
function mg3gL3(ctx) {
  const out = {}, N = namer(ctx);
  { const ok = ctx.rng.next() < 0.4; let a, b, c; for (;;) { a = ctx.rng.int(20, 100); b = ctx.rng.int(20, 100); c = ok ? 180 - a - b : 180 - a - b + ctx.rng.pick([-20, -10, 10, 20]); if (c >= 10 && c < 150) break; }
    const s = a + b + c;
    out.a = { q: `Can ${a}°, ${b}°, and ${c}° be the angles of a triangle?`, a: `${ok ? "Yes" : "No"}; the sum is ${s}°`, note: `${a} + ${b} + ${c} = ${s}`, chk: { t: "tcan", ang: [a, b, c], expr: `tc:${a},${b},${c}` },
      html: k => cellbox(k, `Can <b>${a}°, ${b}°, and ${c}°</b> be the three angles of a triangle?`, `<div class="row"><span>Sum:</span>${blank(k, String(s), "xs")}<span>°</span></div>`, `<div class="row">${words(k, ["Yes", "No"], ok ? 0 : 1)}</div>`, ok ? "The sum is 180°." : `The sum must be 180°, not ${s}°.`) }; }
  { const x = ctx.rng.int(15, 60), top = 90 - x, C = ctx.rng.pick([["A ramp", "meets the ground at", "the ramp and the wall"], ["A ladder", "meets the ground at", "the ladder and the wall"]]);
    out.b = { q: `${C[0]} leans on a wall and makes a right triangle with the ground. It ${C[1]} a ${x}° angle. What is the angle between ${C[2]}?`, a: `${top}°`, note: `180 − 90 − ${x} = ${top}`, chk: { t: "tsum", known: [90, x], expr: `tb:${x}` },
      html: k => wpBody(k, { text: `${C[0]} leans on a wall. The wall, the ground, and ${C[0].toLowerCase().replace("a ", "the ")} make a right triangle. ${C[0].replace("A ", "The ")} ${C[1]} a ${x}° angle. <b>What is the angle between ${C[2]}?</b>`, unit: "°", ans: String(top), steps: `180 − 90 − ${x} = ${top}`, work: false }) }; }
  { const tr = angTri(ctx, ctx.rng.pick([0, 2]), 5), u = 2, [a, b] = [tr.ang[0], tr.ang[1]], c = tr.ang[2], who = N(), wrong = ctx.rng.pick([180 - a, a + b, 360 - a - b].filter(w => w !== c && w > 0 && w < 180));
    out.c = { q: `A triangle has angles ${a}° and ${b}°. ${who} says the third angle is ${wrong}°. Right? Third angle?`, a: `No; ${c}°`, note: `180 − ${a} − ${b} = ${c}`, chk: { t: "tsum", known: [a, b], claim: wrong, expr: `tw:${tr.ang.join(",")}` },
      html: k => cellbox(k, `A triangle has angles of ${a}° and ${b}°. ${who} says the third angle is <b>${wrong}°</b>. Is ${who} right?`, `<div class="row">${words(k, ["Yes", "No"], 1)}</div>`, `<div class="row"><span>Third angle:</span>${blank(k, String(c), "xs")}<span>°</span></div>`, `180 − ${a} − ${b} = ${c}`) }; }
  { const tr = angTri(ctx, ctx.rng.pick([0, 2]), 5, null, 30), [a, b] = [tr.ang[0], tr.ang[1]], c = tr.ang[2], who = N();
    out.d = { q: `${who} tore the three corners off a triangle and put them on a line. Two corners are ${a}° and ${b}°. The third?`, a: `${c}°`, note: `180 − ${a} − ${b} = ${c}`, chk: { t: "tsum", known: [a, b], expr: `td:${tr.ang.join(",")}` },
      html: k => cellbox(k, `${who} tore the corners off a triangle and put them together on a line. <b>What does the third corner measure?</b>`, sv(splitSVG({ parts: [a, b, c], labels: [dg(a), dg(b), "?"], len: 80 }), "m3mid"), `<div class="row"><span><b>?</b> =</span>${blank(k, String(c), "xs")}<span>°</span></div>`, `180 − ${a} − ${b} = ${c}`) }; }
  { const big = ctx.one(range(46, 75).map(x => 2 * x), b => `ts:${b}`), each = (180 - big) / 2;
    out.e = { q: `A triangle has one ${big}° angle. The other two angles are the same size. What is each?`, a: `${each}°`, note: `180 − ${big} = ${180 - big}; ${180 - big} ÷ 2 = ${each}`, chk: { t: "tsplit", big, expr: `te:${big}` },
      html: k => wpBody(k, { text: `A triangle has one angle of ${big}°. The other two angles are the same size. <b>What does each of the other angles measure?</b>`, unit: "°", ans: String(each), steps: `<div>180 − ${big} = ${180 - big}</div><div>${180 - big} ÷ 2 = ${each}</div>` }) }; }
  { const tr = angTri(ctx, ctx.rng.pick([0, 1, 2]), 1), [a, b] = [tr.ang[0], tr.ang[1]], c = tr.ang[2];
    const opts = ctx.rng.shuffle([`180 − ${a} − ${b}`, `${a} + ${b}`, `180 − ${a}`, `90 − ${b}`].filter((v, i, s) => s.indexOf(v) === i)), ri = opts.indexOf(`180 − ${a} − ${b}`);
    out.f = { q: `A triangle has angles ${a}° and ${b}°. Which expression gives the third angle? ${opts.join(" | ")}`, a: `180 − ${a} − ${b} = ${c}`, note: "", chk: { t: "texpr", known: [a, b], opts, ri, expr: `tx:${tr.ang.join(",")}` },
      html: k => cellbox(k, `A triangle has angles of ${a}° and ${b}°. <b>Circle the expression for the third angle.</b> Then find it.`, `<div class="o4ch">${choices(k, opts, ri, "")}</div>`, `<div class="row"><span>Third angle:</span>${blank(k, String(c), "xs")}<span>°</span></div>`) }; }
  return out;
}
register({ code: "5.MG.3.g", strand: "MG", title: "Angles of a Triangle", levels: ["Add, then subtract", "Find the unknown angle", "Use the 180° rule"], build: buildMG3g });

// ================================================================ 5.MG.3.h  unknown angles on a diagram
/** parts on a line (whole 180), in a right angle (whole 90), or a whole made of parts (add). */
function splitItem(ctx, kind, step, n = 2, mn = 15, test = () => true) {
  for (let k = 0; k < 300; k++) {
    const W = kind === "line" ? 180 : kind === "right" ? 90 : null;
    let parts = [];
    if (W) { let left = W; for (let i = 0; i < n - 1; i++) { const p = step * ctx.rng.int(Math.ceil(mn / step), Math.floor((left - mn * (n - 1 - i)) / step)); parts.push(p); left -= p; } parts.push(left); if (parts.some(p => p < mn)) continue; }
    else { parts = [...Array(n)].map(() => step * ctx.rng.int(Math.ceil(mn / step), Math.floor(75 / step))); if (parts.reduce((a, b) => a + b, 0) > 170) continue; }
    const id = `sp:${kind}:${parts.join(",")}`; if (seen(ctx, id, k) && k < 280) continue; ctx.used.add(id);
    const unk = W ? ctx.rng.int(0, n - 1) : -1, whole = W || parts.reduce((a, b) => a + b, 0), it = { kind, parts, unk, whole, ans: W ? parts[unk] : whole };
    if (!test(it)) continue;
    return it;
  }
  need(false, "splitItem");
}
const splitPic = (it, len = 80, rot = 0) => splitSVG({ parts: it.parts, kind: it.kind === "add" ? "open" : it.kind, labels: it.parts.map((p, i) => (i === it.unk ? "?" : dg(p))), whole: it.kind === "add" ? "?" : null, len, rot });
const splitStep = it => it.kind === "add" ? `${it.parts.join(" + ")} = ${it.whole}` : `${it.whole} − ${it.parts.filter((p, i) => i !== it.unk).join(" − ")} = ${it.ans}`;
const splitChk = (it, ex) => ({ t: "split", kind: it.kind, parts: it.parts.map((p, i) => (i === it.unk ? null : p)), expr: `${ex}:${it.kind}:${it.parts.join(",")}:${it.unk}` });
function buildMG3h(ctx) {
  const t = "Find the Unknown Angle";
  const kinds = ctx.rng.shuffle(["right", "right", "line", "line", "add", "add"]);
  const L1 = kinds.map(kd => { const it = kd === "right" ? splitItem(ctx, kd, 1, 2, 10) : splitItem(ctx, kd, 5);
    const hint = kd === "right" ? "A right angle is 90°." : kd === "line" ? "A straight line is 180°." : "Add the two parts.";
    const [p] = it.parts.filter((x, i) => i !== it.unk);
    return { q: `${kd === "add" ? `Two parts ${it.parts.join("° and ")}°: whole?` : `${kd === "right" ? "Right angle" : "Straight line"} split; one part ${p}°: other part?`}`, a: `${it.ans}°`, note: splitStep(it), chk: splitChk(it, "h1"),
      html: k => m3cell(splitPic(it, kd === "add" ? 78 : 80), [`<div class="small m3hint">${hint}</div>`, `<div class="row">${kd === "add" ? boxRow(k, [String(it.parts[0]), String(it.parts[1]), String(it.whole)], ["+", "="], "0.5in") : boxRow(k, [{ t: String(it.whole) }, String(p), String(it.ans)], ["−", "="], "0.5in")}<span>°</span></div>`]) }; });
  recC(ctx, 1, L1);
  const s1 = sheet(ctx, 1, t, "Part and whole", "Find the angle marked ?. A right angle is 90°. A straight line is 180°. When the whole is ?, add the parts.",
    k => wpCells(numbered(L1.map(it => it.html(k))), ROWS3), [`<span class="svgwrap">${splitSVG({ parts: [50, 130], labels: ["50°", "?"], len: 48 })}</span><span>A straight line is 180°: 180 − 50 = <b>130°</b>.</span>`, "A straight line is 180°: 180 − 50 = 130°."], PB);
  // Level 2: in context
  const L2 = mg3hL2(ctx); recC(ctx, 2, L2);
  const s2 = sheet(ctx, 2, t, "Angles in real life", "Read the story. Use the diagram. Find the angle marked ?.",
    k => wpCells(numbered(L2.map(it => it.html(k))), ROWS2), [`<span>A ramp makes a 25° angle with the ground. The angle on the other side: 180 − 25 = <b>155°</b>.</span>`, "Ramp at 25° to the ground: the other side is 180 − 25 = 155°."], PB);
  // Level 3
  const L3 = mg3hL3(ctx); recL(ctx, 3, L3, "abcdef");
  const s3 = sheet(ctx, 3, t, "More than one step", "Read each box. Show your work.",
    k => wpCells([..."abcdef"].map(l => [l, L3[l].html(k)]), ROWS3), [`<span>A straight line has a 90° part and a 35° part: 180 − 90 − 35 = <b>55°</b>.</span>`, "A straight line with parts 90° and 35°: 180 − 90 − 35 = 55°."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
const H_CTX = [
  { id: "ramp", kind: "line", n: 2, s: (it, p) => `A skateboard ramp meets the flat ground. The angle on one side of the ramp is ${p[0]}°.`, ask: "What is the angle on the other side?" },
  { id: "road", kind: "right", n: 2, s: (it, p) => `Two streets meet at a right angle. A bike path goes between them and makes a ${p[0]}° angle with one street.`, ask: "What angle does it make with the other street?" },
  { id: "kite", kind: "line", n: 3, s: (it, p) => `Two kite strings come from one spot on the flat ground. Two of the angles are ${p[0]}° and ${p[1]}°.`, ask: "What is the third angle?" },
  { id: "fan", kind: "add", n: 2, s: (it, p) => `A paper fan has two parts. One part opens ${p[0]}°. The other part opens ${p[1]}°.`, ask: "How many degrees is the whole fan open?" },
  { id: "door", kind: "add", n: 2, s: (it, p) => `A door is open ${p[0]}°. Then it opens ${p[1]}° more.`, ask: "How far open is the door now?" },
  { id: "crack", kind: "right", n: 2, s: (it, p) => `The square corner of a cracker is cut into two pieces. One piece has a ${p[0]}° corner.`, ask: "What is the corner of the other piece?" },
  { id: "rail", kind: "line", n: 2, s: (it, p) => `A road meets a straight railroad track. One angle between them is ${p[0]}°.`, ask: "What is the other angle?" },
  { id: "scis", kind: "add", n: 2, s: (it, p) => `Scissors are open ${p[0]}°. Mia opens them ${p[1]}° more.`, ask: "How far open are the scissors now?" },
];
function mg3hL2(ctx) {
  const pick = f => ctx.one(H_CTX.filter(f), x => `hc:${x.id}`);
  const tpls = [pick(x => x.kind === "line" && x.n === 2), pick(x => x.kind === "right"), pick(x => x.kind === "add"), pick(x => x.n === 3)];
  return tpls.map(tp => { const it = splitItem(ctx, tp.kind, 1, tp.n); if (it.unk >= 0 && it.unk !== it.parts.length - 1) { const v = it.parts.splice(it.unk, 1)[0]; it.parts.push(v); it.unk = it.parts.length - 1; }
    const known = it.parts.filter((p, i) => i !== it.unk);
    return { q: `${tp.s(it, known)} ${tp.ask}`, a: `${it.ans}°`, note: splitStep(it), chk: splitChk(it, `h2:${tp.id}`),
      html: k => wpBody(k, { text: `${tp.s(it, known)} <b>${tp.ask}</b>`, model: sv(splitPic(it, it.kind === "right" ? 100 : 104), "mgm"), unit: "°", ans: String(it.ans), steps: splitStep(it), work: false }) }; });
}
function mg3hL3(ctx) {
  const out = {}, N = namer(ctx);
  { const it = splitItem(ctx, "right", 1, 3, 22); it.unk = 2;
    out.a = { q: `A right angle is split into three parts: ${it.parts[0]}°, ${it.parts[1]}°, and ?. Find ?.`, a: `${it.parts[2]}°`, note: splitStep(Object.assign({}, it, { ans: it.parts[2] })), chk: splitChk(it, "h3a"),
      html: k => cellbox(k, `This right angle is split into three parts. <b>Find the angle marked ?</b>`, sv(splitPic(it, 84), "m3mid"), `<div class="row"><span><b>?</b> =</span>${blank(k, String(it.parts[2]), "xs")}<span>°</span></div>`, `90 − ${it.parts[0]} − ${it.parts[1]} = ${it.parts[2]}`) }; }
  { const x = 2 * ctx.rng.int(10, 70), each = (180 - x) / 2, parts = [each, x, each];
    out.b = { q: `A straight line is split into three angles. The middle one is ${x}°. The other two are the same size. Each?`, a: `${each}°`, note: `180 − ${x} = ${180 - x}; ÷ 2 = ${each}`, chk: { t: "split2", whole: 180, known: x, expr: `h3b:${x}` },
      html: k => cellbox(k, `The two angles marked <b>?</b> are the same size. <b>What does each one measure?</b>`, sv(splitSVG({ parts, labels: ["?", dg(x), "?"], len: 82 }), "m3mid"), `<div class="row"><span>Each <b>?</b> =</span>${blank(k, String(each), "xs")}<span>°</span></div>`, `180 − ${x} = ${180 - x}, ${180 - x} ÷ 2 = ${each}`) }; }
  { const it = splitItem(ctx, "line", 1, 2, 15, x => x.parts[1 - x.unk] < 80), who = N(), known = it.parts[1 - it.unk], wrong = 90 - known;
    out.c = { q: `A straight line is split into ${known}° and ?. ${who} says ? = ${wrong}°. Right? Find ?.`, a: `No; ${it.ans}°`, note: `${who} used 90 instead of 180. 180 − ${known} = ${it.ans}`, chk: Object.assign(splitChk(it, "h3c"), { claim: wrong }),
      html: k => cellbox(k, `${who} says the angle marked ? is <b>${wrong}°</b>. Is ${who} right?`, sv(splitPic(it, 70), "m3mid"), `<div class="row">${words(k, ["Yes", "No"], 1)}<span>? =</span>${blank(k, String(it.ans), "xs")}<span>°</span></div>`, `A straight line is 180°: 180 − ${known} = ${it.ans}`) }; }
  { const a = ctx.rng.int(20, 60), b = ctx.rng.int(20, 60), who = N();
    out.d = { q: `${who} opens a book. One cover makes a ${a}° angle with the table. The other cover makes a ${b}° angle. The table is a straight line. What is the angle between the covers?`, a: `${180 - a - b}°`, note: `180 − ${a} − ${b} = ${180 - a - b}`, chk: { t: "split", kind: "line", parts: [a, null, b], expr: `h3d:${a}:${b}` },
      html: k => wpBody(k, { text: `${who} stands a book open on a table. One cover makes a ${a}° angle with the table. The other cover makes a ${b}° angle with the table. <b>What is the angle between the two covers?</b> Draw a diagram to help.`, unit: "°", ans: String(180 - a - b), steps: `180 − ${a} − ${b} = ${180 - a - b}` }) }; }
  { const x = ctx.rng.int(25, 70), ans = 90 - x;
    out.e = { q: `A straight line has a 90° part, a ${x}° part, and ?. Find ?.`, a: `${ans}°`, note: `180 − 90 − ${x} = ${ans}`, chk: { t: "split", kind: "line", parts: [90, x, null], expr: `h3e:${x}` },
      html: k => cellbox(k, `The small square marks a right angle. <b>Find the angle marked ?</b>`, sv(splitSVG({ parts: [90, x, ans], labels: [null, dg(x), "?"], len: 82, rightParts: [0] }), "m3mid"), `<div class="row"><span><b>?</b> =</span>${blank(k, String(ans), "xs")}<span>°</span></div>`, `180 − 90 − ${x} = ${ans}`) }; }
  { const kind = ctx.rng.pick(["line", "right"]), it = splitItem(ctx, kind, 1, 2), known = it.parts[1 - it.unk], W = it.whole;
    const d2 = W === 90 ? `? = 180 − ${known}` : known < 90 ? `? = 90 − ${known}` : `? = ${known} − 90`;
    const opts = ctx.rng.shuffle([`? = ${W} − ${known}`, d2, `? = ${W} + ${known}`]), ri = opts.indexOf(`? = ${W} − ${known}`);
    out.f = { q: `${kind === "line" ? "Straight line" : "Right angle"} split into ${known}° and ?. Which equation? ${opts.join(" | ")}`, a: `? = ${W} − ${known} = ${it.ans}`, note: "", chk: Object.assign(splitChk(it, "h3f"), { opts, ri }),
      html: k => cellbox(k, `<b>Circle the equation</b> that finds ?. Then solve it.`, `<div class="m3est">${sv(splitPic(it, 62))}<div class="m3estc">${choices(k, opts, ri, "")}</div></div>`, `<div class="row"><span><b>?</b> =</span>${blank(k, String(it.ans), "xs")}<span>°</span></div>`) }; }
  return out;
}
register({ code: "5.MG.3.h", strand: "MG", title: "Find the Unknown Angle", levels: ["Part and whole", "Angles in real life", "More than one step"], build: buildMG3h });

// ================================================================ 5.MG.3  review (a–h)
function buildMG3(ctx) {
  const t = "Angles and Triangles Review";
  // Level 1
  const a1 = pickAng(ctx, ctx.rng.pick([0, 2]), "flat"), u = ctx.rng.pick(U3), tb = sideTri(ctx, ctx.rng.pick([1, 2]), 0), mk = markTri(ctx, ctx.rng.pick(["ir", "io", "e"])), pd = 10 * ctx.rng.int(3, 15), po = ctx.rng.pick(["right", "left"]);
  const gs = sumTri(ctx, ctx.rng.pick([0, 2]), 10), [ga, gb] = gs.known.map(i => gs.ang[i]), gc = gs.ang[gs.u], hs = splitItem(ctx, ctx.rng.pick(["line", "right"]), 5), hp = hs.parts[1 - hs.unk];
  const items1 = [
    { q: `Picture: angle of ${angDesc(a1)}. Name it.`, a: ANG_W[angT(a1.d)], note: angReason(a1.d), chk: { t: "angtype", deg: a1.d, expr: `pic:${a1.d}:${a1.r}` }, html: k => m3cell(angleSVG({ deg: a1.d, rot: a1.r, len: 76 }), [`<div class="small">Name the angle.</div>`, orow("", k, ANG_W, angT(a1.d))]) },
    { q: `Triangle with sides ${tb.s.join(", ")} ${u}: by sides?`, a: TRI_S[tb.st], note: "", chk: { t: "tris", s: tb.s, expr: `s:${tb.s.join(",")}` }, html: k => m3cell(triPic(tb, { sideLab: triSides(tb, u), maxW: 200, maxH: 96 }), [orow("Sides:", k, TRI_S, tb.st)]) },
    { q: `Marked triangle with angles ${mk.ang.map(dg).join(", ")}: how many sides the same? right angle?`, a: `${sameCount(mk) || "none"}; ${mk.at === 1 ? "Yes" : "No"}`, note: "", chk: { t: "marks", ticks: ticksOf(mk, 1), box: mk.at === 1, expr: `mk:${mk.ang.join(",")}` },
      html: k => m3cell(triPic(mk, { ticks: ticksOf(mk, 1), rot: mk.rot, flip: mk.flip, maxW: 190, maxH: 84 }), [orow("Sides the same:", k, ["None", "2", "3"], [0, 2, 3].indexOf(sameCount(mk))), orow("Right angle:", k, ["Yes", "No"], mk.at === 1 ? 0 : 1)]) },
    protItem(ctx, pd, po, "one", 5, 124, `one scale, ${pd}°`),
    { q: `Triangle with angles ${ga}° and ${gb}°. Third angle?`, a: `${gc}°`, note: `180 − ${ga} − ${gb} = ${gc}`, chk: { t: "tsum", known: [ga, gb], expr: `ts1:${gs.ang.join(",")}:${gs.u}` },
      html: k => m3cell(triPic(gs, { angLab: gs.lab, maxW: 190, maxH: 80 }), [`<div class="row">${boxRow(k, [{ t: "180" }, String(ga), String(gb), String(gc)], ["−", "−", "="], "0.46in")}<span>°</span></div>`]) },
    { q: `${hs.kind === "right" ? "Right angle" : "Straight line"} split; one part ${hp}°: other?`, a: `${hs.ans}°`, note: splitStep(hs), chk: splitChk(hs, "h1"),
      html: k => m3cell(splitPic(hs, 72), [`<div class="small m3hint">${hs.kind === "right" ? "A right angle is 90°." : "A straight line is 180°."}</div>`, `<div class="row">${boxRow(k, [{ t: String(hs.whole) }, String(hp), String(hs.ans)], ["−", "="], "0.5in")}<span>°</span></div>`]) },
  ];
  recC(ctx, 1, items1);
  const s1 = sheet(ctx, 1, t, "Mixed review", "Read the direction in each box.",
    k => wpCells(numbered(items1.map(it => it.html(k))), ROWS3), [exParts([["Angle", "less than 90° is <b>acute</b>"], ["Triangle", "angles add to <b>180°</b>"], ["Line", "a straight line is <b>180°</b>"]]), "Less than 90° is acute; a triangle's angles add to 180°; a straight line is 180°."], PB);
  // Level 2
  const d2 = ctx.rng.pick([ctx.rng.int(80, 89), ctx.rng.int(91, 100)]), t2 = sideTri(ctx, ctx.rng.pick([1, 2]), ctx.rng.pick([0, 2])), pd2 = 5 * ctx.rng.pick([5, 7, 11, 13, 25, 29, 31]), po2 = ctx.rng.pick(["right", "left"]);
  const g2 = sumTri(ctx, 1, 1, false), [g2a, g2b] = g2.known.map(i => g2.ang[i]), g2c = g2.ang[g2.u], h2 = splitItem(ctx, "add", 1), u2 = ctx.rng.pick(U3);
  const iso = sideTri(ctx, 1, ctx.rng.pick([0, 2]), 3, 12), itk = ticksOf(iso, 1), ieq = [0, 1, 2].filter(i => itk[i]), iunk = ieq[1], ilab = [0, 1, 2].map(i => (i === iunk ? "?" : `${iso.s[i]} ${u2}`));
  const items2 = [
    { q: `${d2}°: acute, right, obtuse, or straight?`, a: ANG_W[angT(d2)], note: angReason(d2), chk: { t: "angtype", deg: d2, expr: `num:${d2}` }, html: k => `<div class="m3c"><div class="mq">An angle measures <b>${d2}°</b>. Name it.</div><div class="m3fill"></div>${orow("", k, ANG_W, angT(d2))}${kstep(k, angReason(d2))}</div>` },
    { q: `Triangle with sides ${t2.s.join(", ")} ${u2}: name it two ways`, a: `${TRI_S[t2.st]}, ${TRI_A[t2.at].toLowerCase()}`, note: "", chk: { t: "trisa", s: t2.s, expr: `sa:${t2.s.join(",")}` }, html: k => m3cell(triPic(t2, { sideLab: triSides(t2, u2), maxW: 190, maxH: 80 }), [orow("Sides:", k, TRI_S, t2.st), orow("Angles:", k, TRI_A, t2.at)]) },
    { q: `Same marks on ${sideName(ieq[0])} and ${sideName(iunk)}; ${sideName(ieq[0])} = ${iso.s[ieq[0]]} ${u2}. ${sideName(iunk)}?`, a: `${iso.s[iunk]} ${u2}`, note: "", chk: { t: "markside", s: iso.s, ticks: itk, unk: iunk, expr: `ms:${iso.s.join(",")}:${iunk}` },
      html: k => m3cell(triPic(iso, { sideLab: ilab, ticks: itk, vlab: VL, maxW: 190, maxH: 92 }), [`<div class="row"><span>Side ${sideName(iunk)} =</span>${blank(k, String(iso.s[iunk]), "xs")}<span>${u2}</span></div>`]) },
    protItem(ctx, pd2, po2, "both", 1, 122, `two scales, ${pd2}°`),
    { q: `Right triangle with a ${g2a === 90 ? g2b : g2a}° angle: unknown angle?`, a: `${g2c}°`, note: `180 − ${g2a} − ${g2b} = ${g2c}`, chk: { t: "tsum", known: [g2a, g2b], expr: `ts2:${g2.ang.join(",")}:${g2.u}` },
      html: k => m3cell(triPic(g2, { angLab: g2.lab, rot: g2.rot, flip: g2.flip, maxW: 190, maxH: 92 }), [`<div class="row m3ar"><span><b>?</b> =</span>${blank(k, String(g2c), "xs")}<span>°</span></div>`, kstep(k, `180 − ${g2a} − ${g2b} = ${g2c}`)]) },
    { q: `Two parts ${h2.parts.join("° and ")}°: whole?`, a: `${h2.ans}°`, note: splitStep(h2), chk: splitChk(h2, "h2r"),
      html: k => m3cell(splitPic(h2, 70), [`<div class="row m3ar"><span><b>?</b> =</span>${blank(k, String(h2.ans), "xs")}<span>°</span></div>`, kstep(k, splitStep(h2))]) },
  ];
  recC(ctx, 2, items2);
  const s2 = sheet(ctx, 2, t, "Mixed review", "Read the direction in each box. Show your thinking.",
    k => wpCells(numbered(items2.map(it => it.html(k))), ROWS3), [exParts([["Protractor", "start at the 0 on the bottom ray"], ["Marks", "same marks, same length"]]), "Protractor: start at the 0 on the bottom ray. Marks: same marks, same length."], PB);
  // Level 3: one box from the Level 3 sheets of a, b, d, f, g, h
  const A3 = mg3aL3(ctx), B3 = mg3bL3(ctx), D3 = mg3dL3(ctx), F3 = mg3fL3(ctx), G3 = mg3gL3(ctx), H3 = mg3hL3(ctx);
  const L3 = { a: A3.b, b: B3.f, c: D3.a, d: F3.a, e: G3.e, f: H3.e };
  recL(ctx, 3, L3, "abcdef");
  const s3 = sheet(ctx, 3, t, "Mixed review", "Read each box. Show your work or explain.",
    k => wpCells([..."abcdef"].map(l => [l, L3[l].html(k)]), ROWS3), [`<span>Use 90° for right angles and 180° for straight lines and for the three angles of a triangle.</span>`, "90° for right angles; 180° for straight lines and for a triangle's three angles."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "5.MG.3", strand: "MG", title: "Angles and Triangles Review", levels: ["Mixed review", "Mixed review", "Mixed review"], parent: ["5.MG.3.a", "5.MG.3.b", "5.MG.3.c", "5.MG.3.d", "5.MG.3.e", "5.MG.3.f", "5.MG.3.g", "5.MG.3.h"], build: buildMG3 });

// ============================================================================================
// ps1.js — 5.PS.1, the data cycle (codes 49–54):
//   a questions that need data, b what data to collect and how, c line plots,
//   d stem-and-leaf plots, e analyze the plots and solve problems with the data.
// Our limits: line plot data are whole numbers; stem-and-leaf data are two-digit whole numbers;
// a data set has at most 30 values.
// ============================================================================================

// ---------------------------------------------------------------- shared helpers
const psCount = (data, v) => data.filter(x => x === v).length;
const psSum = a => a.reduce((s, x) => s + x, 0);
const dataList = d => d.join(", ");
const plural = (n, u) => `${n} ${n === 1 ? u[0] : u[1]}`;
/** Question rows with the answer blank at the right (the text wraps, the blank stays on its row). */
const qtab = rows => `<table class="psqt">${rows.map(([t, b]) => `<tr><td>${t}</td><td class="psqb">${b}</td></tr>`).join("")}</table>`;
const dataBox = (d, lab = "Data") => `<div class="psdata"><b>${lab}:</b> ${d.join(", ")}</div>`;
/** Values from lo to hi with their counts, as "3: 2, 4: 0, 5: 4". */
const lpPlain = (data, lo = Math.min(...data), hi = Math.max(...data)) => range(lo, hi).map(v => `${v}: ${psCount(data, v)}`).join(", ");
/** Data from a list of counts. */
const fromCounts = (lo, counts) => counts.flatMap((c, i) => Array(c).fill(lo + i));
const modeOf = data => { const vs = [...new Set(data)], c = vs.map(v => psCount(data, v)), m = Math.max(...c); return vs.filter((v, i) => c[i] === m).sort((a, b) => a - b); };

// line plot contexts: whole-number data from lo to hi (at most 12 numbers on the line)
const LP_CTX = [
  { id: "pets", title: "Pets at Home", axis: "Number of pets", u: ["pet", "pets"], lo: 0, hi: 6, who: ["student", "students"], q: "How many pets do the students in our class have?", verb: "have" },
  { id: "books", title: "Books Read in October", axis: "Number of books", u: ["book", "books"], lo: 0, hi: 9, who: ["student", "students"], q: "How many books did each student read in October?", verb: "read" },
  { id: "sleep", title: "Hours of Sleep on a School Night", axis: "Hours of sleep", u: ["hour", "hours"], lo: 6, hi: 12, who: ["student", "students"], q: "How many hours do students sleep on a school night?", verb: "slept" },
  { id: "letters", title: "Letters in Our First Names", axis: "Number of letters", u: ["letter", "letters"], lo: 3, hi: 11, who: ["student", "students"], q: "How many letters are in our first names?", verb: "had" },
  { id: "points", title: "Points Scored in One Game", axis: "Points", u: ["point", "points"], lo: 0, hi: 10, who: ["player", "players"], q: "How many points did each player score?", verb: "scored" },
  { id: "sibs", title: "Brothers and Sisters", axis: "Number of brothers and sisters", u: ["brother or sister", "brothers and sisters"], lo: 0, hi: 6, who: ["student", "students"], q: "How many brothers and sisters do our classmates have?", verb: "have" },
  { id: "goals", title: "Goals Scored This Season", axis: "Number of goals", u: ["goal", "goals"], lo: 0, hi: 8, who: ["player", "players"], q: "How many goals did each player score this season?", verb: "scored" },
  { id: "walk", title: "Minutes to Walk to School", axis: "Minutes", u: ["minute", "minutes"], lo: 4, hi: 15, who: ["student", "students"], q: "How many minutes does it take students to walk to school?", verb: "walked" },
  { id: "push", title: "Push-Ups in One Minute", axis: "Number of push-ups", u: ["push-up", "push-ups"], lo: 10, hi: 21, who: ["student", "students"], q: "How many push-ups can students do in one minute?", verb: "did" },
  { id: "beans", title: "Heights of Bean Plants", axis: "Height (centimeters)", u: ["centimeter", "centimeters"], lo: 8, hi: 19, who: ["plant", "plants"], q: "How tall are the bean plants in our garden?", verb: "measured" },
  { id: "spell", title: "Letters in Spelling Words", axis: "Number of letters", u: ["letter", "letters"], lo: 4, hi: 12, who: ["word", "words"], q: "How many letters are in each spelling word?", verb: "had" },
  { id: "raisins", title: "Raisins in a Small Box", axis: "Number of raisins", u: ["raisin", "raisins"], lo: 26, hi: 36, who: ["box", "boxes"], q: "How many raisins are in each small box?", verb: "held" },
  { id: "jumps", title: "Jump Rope Jumps in 10 Seconds", axis: "Number of jumps", u: ["jump", "jumps"], lo: 14, hi: 25, who: ["student", "students"], q: "How many times can students jump rope in 10 seconds?", verb: "made" },
  { id: "temp", title: "High Temperatures in May", axis: "Temperature (°F)", u: ["degree", "degrees"], lo: 64, hi: 75, who: ["day", "days"], q: "What was the high temperature each day in May?", verb: "reached" },
  { id: "read", title: "Minutes of Reading Each Night", axis: "Minutes", u: ["minute", "minutes"], lo: 10, hi: 21, who: ["student", "students"], q: "How many minutes do students read each night?", verb: "read" },
  { id: "shells", title: "Shells Found on a Beach Walk", axis: "Number of shells", u: ["shell", "shells"], lo: 2, hi: 12, who: ["student", "students"], q: "How many shells did each student find?", verb: "found" },
  { id: "teeth", title: "Teeth Lost So Far", axis: "Number of teeth", u: ["tooth", "teeth"], lo: 4, hi: 14, who: ["student", "students"], q: "How many teeth have our classmates lost?", verb: "lost" },
  { id: "laps", title: "Laps Swum at Practice", axis: "Number of laps", u: ["lap", "laps"], lo: 6, hi: 16, who: ["swimmer", "swimmers"], q: "How many laps did each swimmer swim?", verb: "swam" },
  { id: "eggs", title: "Eggs Laid in One Week", axis: "Number of eggs", u: ["egg", "eggs"], lo: 2, hi: 9, who: ["hen", "hens"], q: "How many eggs did each hen lay this week?", verb: "laid" },
  { id: "visits", title: "Library Visits This Month", axis: "Number of visits", u: ["visit", "visits"], lo: 1, hi: 11, who: ["student", "students"], q: "How many times did each student visit the library?", verb: "made" },
  { id: "buttons", title: "Buttons on Our Shirts", axis: "Number of buttons", u: ["button", "buttons"], lo: 0, hi: 9, who: ["student", "students"], q: "How many buttons are on our shirts today?", verb: "had" },
  { id: "hits", title: "Hits in a Baseball Season", axis: "Number of hits", u: ["hit", "hits"], lo: 3, hi: 14, who: ["player", "players"], q: "How many hits did each player get this season?", verb: "got" },
  { id: "seeds", title: "Seeds in an Apple", axis: "Number of seeds", u: ["seed", "seeds"], lo: 3, hi: 12, who: ["apple", "apples"], q: "How many seeds are in each apple in the bag?", verb: "had" },
  { id: "cars", title: "Cars in the Teachers' Lot", axis: "Number of cars", u: ["car", "cars"], lo: 8, hi: 19, who: ["day", "days"], q: "How many cars are in the teachers' parking lot each day?", verb: "had" },
  { id: "peas", title: "Peas in a Pod", axis: "Number of peas", u: ["pea", "peas"], lo: 3, hi: 10, who: ["pod", "pods"], q: "How many peas are in each pod?", verb: "held" },
  { id: "rain", title: "Rainy Days Each Month", axis: "Number of rainy days", u: ["rainy day", "rainy days"], lo: 4, hi: 14, who: ["month", "months"], q: "How many rainy days were there each month?", verb: "had" },
  { id: "bounce", title: "Ball Bounces in 30 Seconds", axis: "Number of bounces", u: ["bounce", "bounces"], lo: 18, hi: 29, who: ["student", "students"], q: "How many times can each student bounce a ball in 30 seconds?", verb: "made" },
  { id: "pencils", title: "Pencils in Our Desks", axis: "Number of pencils", u: ["pencil", "pencils"], lo: 1, hi: 10, who: ["student", "students"], q: "How many pencils are in each student's desk?", verb: "had" },
  { id: "worms", title: "Lengths of Earthworms", axis: "Length (centimeters)", u: ["centimeter", "centimeters"], lo: 5, hi: 16, who: ["worm", "worms"], q: "How long are the earthworms we found?", verb: "measured" },
  { id: "people", title: "People Living in Our Homes", axis: "Number of people", u: ["person", "people"], lo: 2, hi: 9, who: ["student", "students"], q: "How many people live in each student's home?", verb: "have" },
];
const lpById = id => LP_CTX.find(c => c.id === id);

/** Whole-number data for a line plot: n values from lo to hi with one tallest stack. maxStack caps a stack. */
function lpData(ctx, lo, hi, n, { maxStack = 6, minVals = 4 } = {}) {
  for (let k = 0; k < 300; k++) {
    const span = hi - lo, peak = lo + ctx.rng.int(Math.floor(span * 0.25), Math.ceil(span * 0.75)), d = [];
    for (let i = 0; i < n; i++) { const r = (ctx.rng.next() + ctx.rng.next() + ctx.rng.next()) / 3; d.push(Math.max(lo, Math.min(hi, Math.round(peak + (r - 0.5) * (span + 2))))); }
    const counts = range(lo, hi).map(v => psCount(d, v)), mx = Math.max(...counts);
    if (mx > maxStack || mx < 2 || new Set(d).size < minVals || counts.filter(c => c === mx).length > 1) continue;
    return ctx.rng.shuffle(d);
  }
  need(false, "line plot data");
}
/** A sub-range of a context's line that is `span` long (span + 1 numbers). */
const lpWindow = (ctx, c, span) => { const lo = c.lo + ctx.rng.int(0, Math.max(0, c.hi - c.lo - span)); return [lo, Math.min(c.hi, lo + span)]; };

// ---------------------------------------------------------------- drawings
/** A line plot: a number line from lo to hi with an X above each value. marks false: an empty line to plot on.
 *  red: X marks in the key color. title / label are drawn only when given. */
function linePlotSVG({ lo, hi, data = [], title = "", label = "", marks = true, red = false, w = 440, xh = 15, minStack = 5, numbers = true, xs = 13 }) {
  const p = new Pic(), n = hi - lo, L = 16, R = w - 16, st = (R - L) / Math.max(1, n), X = v => L + (v - lo) * st;
  const stack = Math.max(minStack, ...range(lo, hi).map(v => psCount(data, v)));
  const top = -(stack * xh + 10);
  if (title) p.text((L + R) / 2, top - 12, title, 13, INK, 700);
  p.ext(0, top);
  p.line(L - 12, 0, R + 12, 0, 1.6);
  for (let v = lo; v <= hi; v++) { p.line(X(v), -5, X(v), 5, 1.3); if (numbers) p.text(X(v), 17, String(v), 12); else p.ext(X(v), 20); }
  if (label) p.text((L + R) / 2, 36, label, 11.5, "#222");
  if (marks) for (let v = lo; v <= hi; v++) for (let k = 0; k < psCount(data, v); k++) p.text(X(v), -6 - xs * 0.55 - k * xh, "X", xs, red ? KEYC : INK, 700);
  return p.svg(3);
}
/** Tally marks for n (groups of five), in the key color when red. */
function tallySVG(n, red = true, h = 15) {
  const p = new Pic(), col = red ? KEYC : INK; let x = 2;
  for (let g = 0; g < Math.ceil(n / 5); g++) {
    const k = Math.min(5, n - g * 5), x0 = x;
    for (let i = 0; i < Math.min(4, k); i++) { p.line(x, 0, x, h, 1.6, col); x += 5; }
    if (k === 5) p.line(x0 - 3, h * 0.75, x - 2, h * 0.2, 1.6, col);
    x += 7;
  }
  p.ext(0, 0).ext(Math.max(x, 10), h);
  return n ? p.svg(1) : "";
}
/** Stem-and-leaf rows for two-digit data: every stem from the least to the greatest, leaves in order. */
const slRows = data => { const ts = data.map(v => Math.floor(v / 10)), lo = Math.min(...ts), hi = Math.max(...ts);
  return range(lo, hi).map(t => [t, data.filter(v => Math.floor(v / 10) === t).map(v => v % 10).sort((a, b) => a - b)]); };
const slText = data => slRows(data).map(([s, l]) => `${s} | ${l.join(" ")}`).join("; ");
/** A stem-and-leaf table. leaves false: empty leaf cells (filled in red on the key). stems false: empty stem cells too.
 *  rows: how many rows to draw (extra rows stay empty). */
function stemTable(data, { key = false, leaves = true, stems = true, title = "", keyLine = "", rows = 0, wide = false, raw = false, cls = "" }) {
  const R = slRows(data).map(([t, l]) => [t, raw ? data.filter(v => Math.floor(v / 10) === t).map(v => v % 10) : l]), n = Math.max(rows, R.length);
  const blankRows = !stems && !key, cellS = i => (i < R.length && (stems || key) ? `<span class="${stems ? "" : "key"}">${R[i][0]}</span>` : "");
  const cellL = i => (i < R.length && (leaves || key) ? `<span class="${leaves ? "" : "key"}">${R[i][1].join(" ")}</span>` : "");
  return `<div class="slw">${title}<table class="sl${wide ? " slwide" : ""}${cls ? " " + cls : ""}${blankRows ? " slblank" : ""}"><tr><th>Stem</th><th>Leaf</th></tr>${range(0, n - 1).map(i => `<tr><td class="sls">${cellS(i)}</td><td class="sll">${cellL(i)}</td></tr>`).join("")}</table>${keyLine}</div>`;
}
/** Two-digit data for a stem-and-leaf plot: n values from lo to hi on 3 to 6 stems, at most `maxLeaf` leaves on a stem. */
function slData(ctx, lo, hi, n, { maxLeaf = 8, gap = false, minStems = 3, maxStems = 6 } = {}) {
  for (let k = 0; k < 400; k++) {
    const d = range(1, n).map(() => ctx.rng.int(lo, hi)), R = slRows(d);
    if (R.length < minStems || R.length > maxStems || R.some(([, l]) => l.length > maxLeaf)) continue;
    if (!gap && R.some(([, l]) => !l.length)) continue;
    if (new Set(d).size < n - Math.floor(n / 4)) continue;
    return d;
  }
  need(false, "stem-and-leaf data");
}
// stem-and-leaf contexts: two-digit data
const SL_CTX = [
  { id: "test", title: "Math Test Scores", what: "score", u: "points", lo: 52, hi: 99, who: ["student", "students"] },
  { id: "plants", title: "Heights of Sunflowers", what: "height", u: "centimeters", lo: 21, hi: 68, who: ["plant", "plants"] },
  { id: "ages", title: "Ages of Grown-Ups at a Picnic", what: "age", u: "years", lo: 22, hi: 79, who: ["person", "people"] },
  { id: "mins", title: "Minutes Spent on Homework", what: "time", u: "minutes", lo: 12, hi: 59, who: ["student", "students"] },
  { id: "bball", title: "Points Scored by a Basketball Team", what: "score", u: "points", lo: 34, hi: 88, who: ["game", "games"] },
  { id: "pages", title: "Pages Read This Week", what: "number of pages", u: "pages", lo: 15, hi: 94, who: ["student", "students"] },
  { id: "temps", title: "Daily High Temperatures", what: "temperature", u: "degrees", lo: 41, hi: 89, who: ["day", "days"] },
  { id: "ljump", title: "Standing Long Jumps", what: "distance", u: "inches", lo: 31, hi: 78, who: ["student", "students"] },
  { id: "dogs", title: "Weights of Dogs at a Shelter", what: "weight", u: "pounds", lo: 12, hi: 75, who: ["dog", "dogs"] },
  { id: "museum", title: "Visitors at a Museum Each Day", what: "number of visitors", u: "visitors", lo: 23, hi: 97, who: ["day", "days"] },
  { id: "bowl", title: "Bowling Scores", what: "score", u: "points", lo: 45, hi: 99, who: ["player", "players"] },
  { id: "trees", title: "Heights of Young Trees", what: "height", u: "inches", lo: 18, hi: 66, who: ["tree", "trees"] },
  { id: "cans", title: "Cans Collected by Each Class", what: "number of cans", u: "cans", lo: 16, hi: 85, who: ["class", "classes"] },
  { id: "lap", title: "Seconds to Run One Lap", what: "time", u: "seconds", lo: 48, hi: 95, who: ["runner", "runners"] },
  { id: "buckets", title: "Shells in Each Bucket", what: "number of shells", u: "shells", lo: 11, hi: 58, who: ["bucket", "buckets"] },
  { id: "steps", title: "Jumping Jacks in Two Minutes", what: "number of jumping jacks", u: "jumping jacks", lo: 25, hi: 92, who: ["student", "students"] },
  { id: "cards", title: "Cards in Our Collections", what: "number of cards", u: "cards", lo: 14, hi: 77, who: ["student", "students"] },
  { id: "rides", title: "Riders on the Morning Bus", what: "number of riders", u: "riders", lo: 18, hi: 64, who: ["day", "days"] },
  { id: "chirps", title: "Cricket Chirps in One Minute", what: "number of chirps", u: "chirps", lo: 40, hi: 96, who: ["cricket", "crickets"] },
  { id: "laps2", title: "Laps Walked for the Fun Run", what: "number of laps", u: "laps", lo: 10, hi: 49, who: ["walker", "walkers"] },
];

// ================================================================ 5.PS.1.a  questions that need data
// People topics: one person (one answer) or a group (answers vary, so the question needs data).
const DQ_ONE = ["my best friend", "my sister", "my brother", "my cousin", "my neighbor", "the new student"];
const DQ_GRP = ["the students in our class", "the fifth graders at our school", "the students on our bus", "the players on our soccer team", "the students in the art club", "the kids in our neighborhood", "the students in the chess club"];
// [id, one-person form (S, S's), group form (P)]
const DQ_TOP = [
  ["pets", "How many pets does S have?", "How many pets do P have?"], ["sleep", "How many hours does S sleep on a school night?", "How many hours do P sleep on a school night?"],
  ["shoe", "What shoe size does S wear?", "What shoe sizes do P wear?"], ["sibs", "How many brothers and sisters does S have?", "How many brothers and sisters do P have?"],
  ["readm", "How many minutes does S read each night?", "How many minutes do P read each night?"], ["sport", "Which sport does S like best?", "Which sports do P like best?"],
  ["fruit", "What is S's favorite fruit?", "What are the favorite fruits of P?"], ["books", "How many books did S read last month?", "How many books did P read last month?"],
  ["toschool", "How long does it take S to get to school?", "How long does it take P to get to school?"], ["letters", "How many letters are in S's first name?", "How many letters are in the first names of P?"],
  ["tall", "How tall is S?", "How tall are P?"], ["jump", "How far can S jump?", "How far can P jump?"],
  ["water", "How many glasses of water does S drink in a day?", "How many glasses of water do P drink in a day?"], ["tv", "How many hours of TV does S watch each week?", "How many hours of TV do P watch each week?"],
  ["hw", "How many minutes does S spend on homework?", "How many minutes do P spend on homework?"], ["bounce", "How many times can S bounce a ball in 30 seconds?", "How many times can P bounce a ball in 30 seconds?"],
  ["pencils", "How many pencils does S have?", "How many pencils do P have?"], ["backpack", "How heavy is S's backpack?", "How heavy are the backpacks of P?"],
  ["lunch", "What does S eat for lunch?", "What do P eat for lunch?"], ["outside", "How many hours does S spend outside on Saturday?", "How many hours do P spend outside on Saturday?"],
  ["buttons", "How many buttons are on S's shirt today?", "How many buttons are on the shirts of P today?"], ["tie", "How many seconds does it take S to tie a shoe?", "How many seconds does it take P to tie a shoe?"],
  ["color", "What is S's favorite color?", "What are the favorite colors of P?"], ["bed", "What time does S go to bed?", "What time do P go to bed?"],
  ["travel", "How does S get to school?", "How do P get to school?"], ["lap", "How many seconds does it take S to run one lap?", "How many seconds does it take P to run one lap?"],
  ["home", "How many people live in S's home?", "How many people live in the homes of P?"], ["songs", "How many songs can S name in one minute?", "How many songs can P name in one minute?"],
  ["instr", "Which instrument does S want to learn?", "Which instruments do P want to learn?"], ["steps", "How many steps does S take from the classroom to the cafeteria?", "How many steps do P take from the classroom to the cafeteria?"],
  ["age", "How old is S?", "How old are P?"], ["push", "How many push-ups can S do in one minute?", "How many push-ups can P do in one minute?"],
  ["span", "How wide is S's hand span?", "How wide are the hand spans of P?"], ["wake", "What time does S wake up on Saturday?", "What time do P wake up on Saturday?"],
  ["snack", "What is S's favorite snack?", "What are the favorite snacks of P?"], ["games", "How many board games does S have at home?", "How many board games do P have at home?"],
  ["bday", "In which month is S's birthday?", "In which months are the birthdays of P?"], ["movies", "How many movies did S see this summer?", "How many movies did P see this summer?"],
  ["hop", "How many times can S hop on one foot without stopping?", "How many times can P hop on one foot without stopping?"], ["lib", "How many times did S visit the library this month?", "How many times did P visit the library this month?"],
  ["teeth", "How many teeth has S lost?", "How many teeth have P lost?"], ["states", "How many states has S visited?", "How many states have P visited?"],
];
// things: [id, one-answer form, data form]
const DQ_THING = [
  ["bean", "How tall is the bean plant on my desk?", "How tall are the bean plants in our garden?"], ["seedsq", "How many seeds are in this apple?", "How many seeds are in each of the apples in this bag?"],
  ["worm", "How long is the earthworm in this jar?", "How long are the earthworms we found in the garden?"], ["raisin", "How many raisins are in this small box?", "How many raisins are in each small box in this pack?"],
  ["hightemp", "What was the high temperature yesterday?", "What were the high temperatures each day in May?"], ["carton", "How many eggs are in this carton?", "How many eggs did each hen lay this week?"],
  ["museum", "What time does the museum open?", "How many visitors came to the museum each day last month?"], ["pagesq", "How many pages are in this book?", "How many pages are in the books on our class shelf?"],
  ["pencilq", "How long is my pencil?", "How long are the pencils in our class pencil cup?"], ["pumpkin", "How heavy is this pumpkin?", "How heavy are the pumpkins in the pumpkin patch?"],
  ["pea", "How many peas are in this pod?", "How many peas are in each pod in this bag?"], ["bus", "What time does the bus come?", "How many minutes late was the bus each day this month?"],
  ["leaves", "How many leaves are on this plant?", "How many leaves are on each plant in our classroom?"], ["plane", "How far is it from our school to the library?", "How far did each of our paper airplanes fly?"],
  ["word", "How many letters are in the word fifth?", "How many letters are in each of our spelling words?"], ["court", "How many players are on a basketball team on the court?", "How many points did our team score in each game this season?"],
  ["week", "How much rain fell yesterday?", "How much rain fell each day last week?"], ["cars", "How many doors does our classroom have?", "How many cars pass the school each morning?"],
];
// one-answer facts
const DQ_FACT = [
  ...["spider", "dog", "bird", "cat", "horse", "ant", "chicken", "cow", "duck", "beetle", "frog", "butterfly"].map(a => `How many legs does a ${a} have?`),
  ...["triangle", "square", "pentagon", "hexagon", "octagon", "rectangle"].map(s => `How many sides does ${/^[aeiou]/.test(s) ? "an" : "a"} ${s} have?`),
  ...["bicycle", "tricycle", "unicycle", "wagon", "car"].map(v => `How many wheels does a ${v} have?`),
  ...[["inches", "a foot"], ["feet", "a yard"], ["minutes", "an hour"], ["hours", "a day"], ["days", "a week"], ["months", "a year"], ["seconds", "a minute"], ["cents", "a quarter"], ["cents", "a dime"], ["cents", "a nickel"], ["centimeters", "a meter"], ["millimeters", "a centimeter"], ["grams", "a kilogram"], ["milliliters", "a liter"], ["weeks", "a year"]].map(([a, b]) => `How many ${a} are in ${b}?`),
  "What time does school start?", "What is the name of our school?", "What is the capital of Virginia?", "How many states are in the United States?", "What is the date today?",
  "What day of the week is it today?", "What is 8 times 7?", "How many stars are on the United States flag?", "What is the name of our principal?", "How many windows are in our classroom?",
  "How long is our classroom?", "What color is our school bus?", "How many keys are on our classroom piano?", "How many letters are in the alphabet?", "How many seasons are in a year?",
];
// every question, tagged by topic. yes: the answers vary, so it needs data.
const DQ = [
  ...DQ_TOP.flatMap(([id, s, p]) => DQ_ONE.map(o => ({ tid: id, t: s.replace(/S's/, `${o}'s`).replace(/\bS\b/, o), yes: false }))
    .concat(DQ_GRP.map(g => ({ tid: id, t: p.replace(/\bP\b/, g), yes: true })))),
  ...DQ_THING.flatMap(([id, one, many]) => [{ tid: `th:${id}`, t: one, yes: false }, { tid: `th:${id}`, t: many, yes: true }]),
  ...DQ_FACT.map((t, i) => ({ tid: `f:${i}`, t, yes: false })),
].map(x => Object.assign(x, { t: x.t.replace(/^\w/, c => c.toUpperCase()) }));
/** k questions (yes or no) on topics not used yet in this version; topics are fresh across versions. */
function dqPick(ctx, k, yes, tag = "dq") {
  const tids = [...new Set(DQ.filter(x => x.yes === yes).map(x => x.tid))].filter(t => !ctx.used.has(`dqt:${t}`));
  return ctx.fresh(tids, k, t => `dqt:${t}`).map(t => ctx.one(DQ.filter(x => x.tid === t && x.yes === yes), x => `dqf:${x.t}`));
}
const DQ_WHY = x => (x.yes ? "Answers vary, so we must collect data." : "It has one answer.");

function buildPS1a(ctx) {
  const t = "Questions That Need Data";
  // Level 1: yes or no (4 and 4)
  const L1 = spreadOrder(ctx, dqPick(ctx, 4, true).concat(dqPick(ctx, 4, false)), x => x.yes).map(x => ({ q: `Does this question need data? ${x.t}`, a: x.yes ? "Yes" : "No", note: DQ_WHY(x), chk: { t: "dq", yes: x.yes, text: x.t, expr: `dq:${x.t}` }, x }));
  recC(ctx, 1, L1);
  const s1 = sheet(ctx, 1, t, "Yes or no?", "A question needs data when you must ask many people (or look at many things) and the answers can be different. Circle <b>Yes</b> or <b>No</b>.",
    k => `<div class="mvrows">${L1.map((it, i) => `<div class="mrow"><span class="qn">${i + 1})</span><span class="mt">${it.x.t}</span>${words(k, ["Yes", "No"], it.x.yes ? 0 : 1)}</div>`).join("")}</div>`,
    [`<div class="psex"><div>"How many pets do the students in our class have?" Many students, different answers. <span class="words"><span class="exon">Yes</span></span></div><div>"How many legs does a dog have?" One answer. <span class="words"><span class="exon">No</span></span></div></div>`,
      "How many pets do the students in our class have? Yes (many answers). How many legs does a dog have? No (one answer)."], PB);
  // Level 2: which question needs data? 3 pairs on the same topic, 3 pairs on different topics; A and B 3 times each
  const same = dqPick(ctx, 3, true).map(y => [y, ctx.one(DQ.filter(x => x.tid === y.tid && !x.yes), x => `dqf:${x.t}`)]);
  const diff = dqPick(ctx, 3, true).map((y, i) => [y, dqPick(ctx, 1, false)[0]]);
  const firsts = ctx.rng.shuffle([true, true, true, false, false, false]);
  const L2 = ctx.rng.shuffle(same.concat(diff)).map(([y, n], i) => { const opts = firsts[i] ? [y, n] : [n, y], ri = firsts[i] ? 0 : 1;
    return { q: `Which question needs data? A: ${opts[0].t} B: ${opts[1].t}`, a: "AB"[ri], note: DQ_WHY(y), chk: { t: "dqpick", texts: opts.map(o => o.t), yes: opts.map(o => o.yes), expr: `dqp:${y.t}|${n.t}` }, opts, ri }; });
  recC(ctx, 2, L2);
  const s2 = sheet(ctx, 2, t, "Choose the data question", "Read both questions. Circle the letter of the question that needs data.",
    k => `<div class="mvrows">${L2.map((it, i) => `<div class="psq"><span class="qn">${i + 1})</span><div class="psqo">${it.opts.map((o, j) => `<div class="psqi"><span class="m3let${k && j === it.ri ? " on" : ""}">${"AB"[j]}</span><span>${o.t}</span></div>`).join("")}</div></div>`).join("")}</div>`,
    [`<span><b>A</b> What time does lunch start? &nbsp; <b>B</b> What do the students in our class eat for lunch? &nbsp; <span class="m3let">B</span> needs data: many students, different answers.</span>`, "A: What time does lunch start? B: What do the students in our class eat for lunch? B needs data."], PB);
  const L3 = ps1aL3(ctx); recL(ctx, 3, L3, "abcdef");
  const s3 = sheet(ctx, 3, t, "Write data questions", "Read each box. Ask yourself: would many people give different answers?",
    k => wpCells([..."abcdef"].map(l => [l, L3[l].html(k)]), ROWS3), [`<span>"How many pets does my sister have?" has one answer. Ask a group instead: "How many pets do the students in our class have?"</span>`, "Change a one-answer question into a data question by asking a group: How many pets do the students in our class have?"], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
const DQ_WTOP = [["pets", "How many pets do the students in our class have?"], ["sleep", "How many hours do the fifth graders sleep on a school night?"], ["shoes", "What shoe sizes do the students in our class wear?"],
  ["reading", "How many minutes do the fifth graders read each night?"], ["sports", "Which sports do the students in our grade like best?"], ["lunch", "What do the students in our class eat for lunch?"],
  ["weather", "What was the high temperature each day this month?"], ["plants", "How tall are the bean plants in our garden?"], ["jumping", "How far can the students in our class jump?"],
  ["names", "How many letters are in the first names of our classmates?"], ["getting to school", "How do the students on our bus get home after school?"], ["water", "How many glasses of water do the fifth graders drink in a day?"],
  ["recess games", "Which games do the students in our class play at recess?"], ["teeth", "How many teeth have our classmates lost?"], ["homework", "How many minutes do the students in our class spend on homework?"],
  ["music", "How many songs can the students in our class name in one minute?"], ["running", "How many seconds does it take each student to run one lap?"], ["families", "How many people live in the homes of our classmates?"],
  ["birthdays", "In which months are our classmates' birthdays?"], ["books", "How many books did the students in our class read this summer?"], ["snacks", "What are the favorite snacks of the fifth graders?"],
  ["apples", "How many seeds are in each apple in this bag?"], ["the bus", "How many minutes late was the bus each day this month?"], ["games", "How many board games do our classmates have at home?"]];
const DQ_CAT = [["What is your favorite color?", "colors"], ["Which pet do you like best?", "kinds of pets"], ["How do you get to school?", "ways to get to school"], ["What is your favorite season?", "seasons"],
  ["Which fruit do you like best?", "fruits"], ["What sport do you play?", "sports"], ["What is your favorite subject?", "school subjects"], ["Which month is your birthday?", "months"],
  ["What is your favorite snack?", "snacks"], ["Which instrument would you like to learn?", "instruments"], ["What is your favorite kind of weather?", "kinds of weather"], ["Which game do you like at recess?", "games"]];
function ps1aL3(ctx) {
  const out = {}, N = namer(ctx);
  { const x = dqPick(ctx, 1, false)[0];
    out.a = { q: `Does this question need data? Tell why. ${x.t}`, a: "No; it has one answer", note: "", chk: { t: "dq", yes: false, text: x.t, expr: `dq:${x.t}` },
      html: k => cellbox(k, `<b>Does this question need data?</b> Circle one. Tell why.<div class="mq">${x.t}</div>`, "", `<div class="row">${words(k, ["Yes", "No"], 1)}</div>${wline(k)}`, DQ_WHY(x)) }; }
  { const T = ctx.one(DQ_WTOP, x => `top:${x[0]}`);
    out.b = { q: `Write a question about ${T[0]} that needs data.`, a: `Answers vary. Sample: ${T[1]}`, note: "many people or things, different answers", chk: { t: "dqwrite", sample: T[1], expr: `dqw:${T[0]}` },
      html: k => cellbox(k, `Write a question about <b>${T[0]}</b> that needs data.`, "", k ? `<div class="ks">Sample: ${T[1]}</div>` : wline(k) + wline(k), "") }; }
  { const ys = dqPick(ctx, 2, true), ns = dqPick(ctx, 2, false), opts = ctx.rng.shuffle(ys.concat(ns)), ri = opts.map((o, i) => (o.yes ? i : -1)).filter(i => i >= 0);
    out.c = { q: `Circle every question that needs data: ${opts.map(o => o.t).join(" | ")}`, a: ri.map(i => opts[i].t).join("; "), note: "", chk: { t: "dqall", texts: opts.map(o => o.t), yes: opts.map(o => o.yes), expr: `dqa:${opts.map(o => o.t).join("|")}` },
      html: k => cellbox(k, `Circle <b>every</b> question that needs data.`, `<div class="mc1 mcsm psmc">${choices(k, opts.map(o => o.t), ri, "")}</div>`) }; }
  { const tp = ctx.one(DQ_TOP, x => `fix:${x[0]}`), o = ctx.rng.pick(DQ_ONE), q1 = tp[1].replace(/S's/, `${o}'s`).replace(/\bS\b/, o), samp = tp[2].replace(/\bP\b/, ctx.rng.pick(DQ_GRP)), who = N();
    out.d = { q: `${who} asked: "${q1.replace(/^\w/, c => c.toUpperCase())}" Change it into a question that needs data.`, a: `Answers vary. Sample: ${samp}`, note: "ask a group instead of one person", chk: { t: "dqwrite", sample: samp, expr: `dqf:${q1}` },
      html: k => cellbox(k, `${who} asked: "${q1.replace(/^\w/, c => c.toUpperCase())}"<br><b>Change it into a question that needs data.</b>`, "", k ? `<div class="ks">Sample: ${samp}</div>` : wline(k) + wline(k), "") }; }
  { const L = ctx.one(LP_CTX, x => `num:${x.id}`), cat = ctx.one(DQ_CAT, x => `cat:${x[1]}`), opts = ctx.rng.shuffle([L.q, cat[0]]), ri = opts.indexOf(L.q);
    out.e = { q: `Which question has number answers that can go on a line plot? ${opts.join(" | ")}`, a: L.q, note: `The other answers are ${cat[1]}, not numbers.`, chk: { t: "dqnum", texts: opts, ri, expr: `num:${L.id}:${cat[1]}` },
      html: k => cellbox(k, `A line plot shows <b>number</b> answers. Which question has number answers? Circle it.`, `<div class="mc1 mcsm psmc">${choices(k, opts, ri, "")}</div>`, "", `The other answers are ${cat[1]}, not numbers.`) }; }
  { const T = ctx.one(DQ_WTOP, x => `who:${x[0]}`);
    out.f = { q: `Question: ${T[1]} Who or what would you ask or look at? How would you get the answers?`, a: "Answers vary: the group named in the question; ask them, count, or measure", note: "", chk: { t: "dqwrite", sample: T[1], expr: `dqh:${T[0]}` },
      html: k => cellbox(k, `Question: <b>${T[1]}</b><br>Who or what would you ask or look at? How would you get the answers?`, "", k ? `<div class="ks">Answers vary. The group in the question; ask them, count, or measure.</div>` : wline(k) + wline(k), "") }; }
  return out;
}
register({ code: "5.PS.1.a", strand: "PS", title: "Questions That Need Data", levels: ["Yes or no?", "Choose the data question", "Write data questions"], build: buildPS1a });

// ================================================================ 5.PS.1.b  decide what data to collect, and collect it
const METHODS = ["Survey", "Measure", "Observe", "Experiment"];
const METHOD_HOW = { Survey: "ask people", Measure: "use a tool, like a ruler, scale, or timer", Observe: "watch and count", Experiment: "do a test and record what happens" };
const MQ = {
  Survey: ["What is the favorite fruit of the students in our class?", "Which sport do fifth graders like best?", "How many pets do the students in our class have at home?", "How many brothers and sisters do our classmates have?",
    "What time do students go to bed on a school night?", "What is the favorite color of the students in our grade?", "How many books did students read over the summer?", "In which month were our classmates born?",
    "What do students want to be when they grow up?", "How many hours of TV do students watch at home each week?", "Which pizza topping do students like best?", "Which field trip would students like to take?",
    "How many people live in each student's home?", "Which instrument would students like to learn?", "How many board games do students have at home?", "What is the favorite season of the students in our class?",
    "Which school lunch do students like best?", "How many states have our classmates visited?", "How many minutes do students read at home each night?", "Which book in our library do students like best?",
    "Which animal would students most like to see at the zoo?", "What is the favorite holiday of the students in our grade?", "How many movies did students see this summer?", "What time do students wake up on Saturday?",
    "How many cousins do our classmates have?", "What is the favorite subject of the fifth graders?", "Which color should our class T-shirts be?", "Which snack do students want at the class party?",
    "How many hours do students sleep on a school night?", "What kind of music do students like best?", "How many chores do students do at home each week?", "Which game do students like to play at home?"],
  Measure: ["How tall are the students in our class?", "How long are the pencils in our pencil cup?", "How much do our backpacks weigh?", "How far can fifth graders jump?",
    "How many seconds does it take each student to run one lap?", "How tall are the bean plants in our garden?", "What is the temperature outside at noon each day?", "How long are our hand spans?",
    "How long are the leaves on the oak tree?", "How heavy are the pumpkins at the farm stand?", "How long are the earthworms we found?", "How far can each student throw a softball?",
    "How many seconds can each student balance on one foot?", "How long are the shoes of the students in our class?", "How wide are the books on our shelf?", "How much rain falls each day this week?",
    "How many seconds does it take each student to tie a shoe?", "How heavy are the apples in this basket?", "How tall are the sunflowers in the garden?", "How long is each student's jump rope?",
    "How high can each student reach on the wall?", "How warm is the water in each of our fish tanks?", "How long are the paper chains each group made?", "How much does each class's box of food weigh?",
    "How long are the ribbons in the craft box?", "How long is each student's arm?", "How heavy are the rocks in our rock collection?", "How tall are the block towers each group built?",
    "How long are the carrots from our garden?", "How heavy is each student's lunch box?"],
  Observe: ["How many cars pass the school between 8:00 and 8:15?", "How many birds visit our bird feeder each morning?", "How many students wear sneakers today?", "What kinds of birds come to the bird feeder?",
    "How many students buy lunch each day this week?", "What colors are the cars in the school parking lot?", "How many people use the crosswalk before school?", "How many squirrels do we see at recess each day?",
    "How many trucks drive by the school in ten minutes?", "How many students ride bikes to school each day?", "What kinds of trees grow on our playground?", "How many butterflies visit the garden each afternoon?",
    "How many students use the water fountain during recess?", "How many dogs walk by the window during reading time?", "What kinds of bugs live under the rocks by the fence?", "How many students wear a hat to school today?",
    "How many people visit the library during lunch?", "How many buses come to school each morning?", "How many students are in the lunch line at noon?", "How many ducks are on the pond each morning?",
    "How many cars stop at the stop sign in five minutes?", "How many students play on the swings at recess?", "What color shirts are the students wearing today?", "How many robins are on the field each morning?",
    "How many people walk dogs past the school after school?", "How many bees visit the flower bed in ten minutes?", "How many students carry a water bottle today?", "How many airplanes fly over the playground during recess?"],
  Experiment: ["If we roll a number cube 30 times, which number comes up most?", "If we flip a coin 20 times, how many heads do we get?", "Which paper towel soaks up the most water?", "Does a ball bounce higher on grass or on blacktop?",
    "How many pennies can a foil boat hold before it sinks?", "Which paper airplane design flies the farthest?", "Do bean seeds grow faster in sun or in shade?", "If we spin a spinner 40 times, which color comes up most?",
    "How many drops of water fit on a penny?", "Does an ice cube melt faster in the sun or in the shade?", "Which magnet picks up the most paper clips?", "Does salt water or plain water freeze first?",
    "Which ramp height makes a toy car roll the farthest?", "Which kind of ball bounces the highest?", "If we pull a tile from the bag 25 times, which color do we get most?", "Do heavier balls roll farther down a ramp?",
    "Which glue holds two craft sticks together best?", "Which soil helps grass seeds sprout fastest?", "Which bridge design holds the most pennies?", "Does a swing go back and forth faster with a short rope or a long rope?",
    "If we toss two coins 20 times, how often do we get two heads?", "Which kind of paper makes the strongest paper chain?", "Does a paper cup tower stand taller with big cups or small cups?", "Which shape of kite flies the highest?"],
};
const MQ_ALL = METHODS.flatMap(m => MQ[m].map(t => ({ m, t })));
const mqPick = (ctx, m, k = 1) => ctx.fresh(MQ_ALL.filter(x => x.m === m), k, x => `mq:${x.t}`);
// data to collect for a line plot context
const NEED = { pets: "the number of pets each student has", books: "the number of books each student read", sleep: "the hours of sleep each student gets", letters: "the number of letters in each first name", points: "the points each player scored", sibs: "the number of brothers and sisters each student has", goals: "the goals each player scored", walk: "the minutes each student walks", push: "the push-ups each student did", beans: "the height of each bean plant", spell: "the number of letters in each word", raisins: "the number of raisins in each box", jumps: "the jumps each student made", temp: "the high temperature each day", read: "the minutes each student reads", shells: "the number of shells each student found", teeth: "the number of teeth each student has lost", laps: "the laps each swimmer swam", eggs: "the eggs each hen laid", visits: "the library visits each student made", buttons: "the buttons on each student's shirt", hits: "the hits each player got", seeds: "the seeds in each apple", cars: "the number of cars in the lot each day", peas: "the peas in each pod", rain: "the rainy days in each month", bounce: "the bounces each student made", pencils: "the pencils in each student's desk", worms: "the length of each earthworm", people: "the number of people in each home" };
const needData = c => NEED[c.id];
// existing data: [question, where to find it]
const SOURCES = [
  ["What were the high temperatures in our town last month?", "a weather website"], ["How many points did our basketball team score in each game last season?", "the team's score book"],
  ["How many books did each class check out of the library last week?", "the library's checkout records"], ["How many students bought lunch each day last week?", "the cafeteria's lunch count"],
  ["How many visitors came to the zoo each day last summer?", "the zoo's ticket records"], ["How many students were absent each day last month?", "the school's attendance records"],
  ["How many cans did each class bring to the food drive?", "the food drive's count sheet"], ["How long were the movies at the theater this week?", "the theater's movie schedule"],
  ["How heavy were the pumpkins in the county fair contest?", "the fair's contest results"], ["How many students rode each bus last week?", "the bus drivers' rider lists"],
  ["How many minutes did each student read last month?", "our class reading logs"], ["What were the race times at the swim meet?", "the swim meet results"],
  ["How many people came to each school play?", "the ticket sales records"], ["How many trees did each grade plant on Earth Day?", "the Earth Day planting log"],
  ["How many inches of snow fell each month last winter?", "a weather website"], ["How many runs did our baseball team score in each game?", "the team's score book"],
  ["What time did the sun set each day last week?", "an almanac"], ["How many miles did each runner run in the fun run?", "the fun run's sign-in sheet"],
];
const SRC_SET = [...new Set(SOURCES.map(s => s[1]))];
// category survey data for tally tables
const CAT_SETS = [
  ["favorite fruit", ["apple", "banana", "grapes", "orange"]], ["favorite season", ["spring", "summer", "fall", "winter"]], ["way to get to school", ["bus", "car", "walk", "bike"]],
  ["favorite pet", ["dog", "cat", "fish", "bird"]], ["favorite sport", ["soccer", "basketball", "baseball", "swimming"]], ["favorite color", ["red", "blue", "green", "purple"]],
  ["favorite subject", ["math", "reading", "science", "art"]], ["favorite snack", ["popcorn", "pretzels", "apples", "yogurt"]], ["favorite recess game", ["tag", "kickball", "jump rope", "four square"]],
  ["favorite weather", ["sunny", "rainy", "snowy", "windy"]], ["favorite instrument", ["drums", "piano", "guitar", "violin"]], ["favorite zoo animal", ["lion", "monkey", "giraffe", "penguin"]],
];
/** Counts for a tally table with one most common answer. */
function tallyCounts(ctx, m, n, maxC = 8) {
  for (let k = 0; k < 300; k++) { const c = range(1, m).map(() => 0); for (let i = 0; i < n; i++) c[Math.min(m - 1, Math.floor(((ctx.rng.next() + ctx.rng.next()) / 2) * m * 1.1))]++;
    const s = ctx.rng.shuffle(c), mx = Math.max(...s); if (mx <= maxC && s.filter(x => x === mx).length === 1 && s.every(x => x > 0)) return s; }
  need(false, "tally counts");
}
/** A frequency table to fill in: label | tally | number. */
function tallyTable(key, labs, counts, head = "Answer") {
  return `<table class="tbl pstt"><tr><th>${head}</th><th>Tally</th><th>Number</th></tr>${labs.map((l, i) => `<tr><td>${l}</td><td class="pstl">${key ? tallySVG(counts[i]) : ""}</td><td>${key ? `<span class="key">${counts[i]}</span>` : ""}</td></tr>`).join("")}</table>`;
}
const METHOD_WORDS = (k, m) => words(k, METHODS, METHODS.indexOf(m));
function buildPS1b(ctx) {
  const t = "Collect the Data";
  // Level 1: choose the method (2 of each)
  const L1 = spreadOrder(ctx, METHODS.flatMap(m => mqPick(ctx, m, 2)), x => x.m).map(x => ({ q: `How would you collect the data? ${x.t}`, a: x.m, note: METHOD_HOW[x.m], chk: { t: "method", m: x.m, text: x.t, expr: `mq:${x.t}` }, x }));
  recC(ctx, 1, L1);
  const legend = `<div class="m3ref psleg">${METHODS.map(m => `<span><b>${m}:</b> ${METHOD_HOW[m]}</span>`).join("")}</div>`;
  const s1 = sheet(ctx, 1, t, "Choose how to collect", "Read each question. How would you get the data? Circle one way.",
    k => `${legend}<div class="mvrows">${L1.map((it, i) => `<div class="mrow2 psm"><div class="psmq"><span class="qn">${i + 1})</span> ${it.x.t}</div><div class="psmw">${METHOD_WORDS(k, it.x.m)}</div></div>`).join("")}</div>`,
    [`<span>"How tall are the students in our class?" You need a tape measure. <span class="words"><span class="exon">Measure</span></span></span>`, "How tall are the students in our class? Measure (use a tape measure)."], PB);
  // Level 2: two tally tables (number answers, then word answers)
  const N2 = namer(ctx), c = ctx.one(LP_CTX.filter(x => x.who[0] === "student" && x.hi - x.lo >= 5), x => `tc:${x.id}`), [lo, hi] = lpWindow(ctx, c, ctx.rng.int(4, 5));
  const n1 = ctx.rng.int(14, 18), cnt1 = tallyCounts(ctx, hi - lo + 1, n1), d1 = ctx.rng.shuffle(fromCounts(lo, cnt1)), labs1 = range(lo, hi).map(String);
  const cs = ctx.one(CAT_SETS, x => `cs:${x[0]}`), n2 = ctx.rng.int(15, 20), cnt2 = tallyCounts(ctx, 4, n2), d2 = ctx.rng.shuffle(cnt2.flatMap((k, i) => Array(k).fill(cs[1][i])));
  const who1 = N2(), who2 = N2(), m1 = labs1[cnt1.indexOf(Math.max(...cnt1))], m2 = cs[1][cnt2.indexOf(Math.max(...cnt2))];
  const P2 = [
    { q: `${who1} asked ${n1} students: ${c.q} Answers: ${dataList(d1)}. Make a tally table. How many students answered? Which answer was most common?`, a: `${labs1.map((l, i) => `${l}: ${cnt1[i]}`).join(", ")}; ${n1} students; ${m1}`, note: "", chk: { t: "tally", data: d1, labs: labs1, counts: cnt1, total: n1, mode: m1, expr: `t1:${d1.join(",")}` } },
    { q: `${who2} asked ${n2} students for their ${cs[0]}. Answers: ${dataList(d2)}. Make a tally table. How many students answered? Which answer was most common?`, a: `${cs[1].map((l, i) => `${l}: ${cnt2[i]}`).join(", ")}; ${n2} students; ${m2}`, note: "", chk: { t: "tally", data: d2, labs: cs[1], counts: cnt2, total: n2, mode: m2, expr: `t2:${d2.join(",")}` } },
  ];
  recC(ctx, 2, P2);
  const prob = (k, i, head, sentence, d, labs, cnt, n, m) => `<div class="pstp"><div class="mq"><span class="qn">${i})</span> ${sentence}</div>${dataBox(d, "Answers")}<div class="pstw">${tallyTable(k, labs, cnt, head)}<div class="pstq"><div class="psrow">How many students answered? ${blank(k, String(n), "s")}</div><div class="psrow">Which answer was most common? ${blank(k, m, "s")}</div></div></div></div>`;
  const s2 = sheet(ctx, 2, t, "Tally the answers", "Cross out each answer as you count it. Make a tally mark for it. Then write the number.",
    k => prob(k, 1, c.u[1].replace(/^\w/, x => x.toUpperCase()), `${who1} asked ${n1} students: <b>${c.q}</b>`, d1, labs1, cnt1, n1, m1) + prob(k, 2, "Answer", `${who2} asked ${n2} students: <b>What is your ${cs[0]}?</b>`, d2, cs[1], cnt2, n2, m2),
    [`<span>Answers: 2, 3, 2, 2, 3, 2 &nbsp; 2: ${tallySVG(4, false)} = 4 &nbsp; 3: ${tallySVG(2, false)} = 2 &nbsp; Five marks look like ${tallySVG(5, false)}</span>`, "Answers 2, 3, 2, 2, 3, 2: 2 has four tally marks (4), 3 has two (2). Five marks are four lines and one across."], "padding-bottom:0.1in");
  const L3 = ps1bL3(ctx); recL(ctx, 3, L3, "abcdef");
  const s3 = sheet(ctx, 3, t, "Plan the data", "Read each box. Think about what data answers the question and how to get it.",
    k => wpCells([..."abcdef"].map(l => [l, L3[l].html(k)]), ROWS3), [`<span>Question: "How far can our classmates jump?" Data: the length of each student's jump. How: measure with a tape measure.</span>`, "Question: How far can our classmates jump? Data: the length of each jump. How: measure."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
function ps1bL3(ctx) {
  const out = {}, N = namer(ctx);
  { const m = ctx.rng.pick(METHODS), x = mqPick(ctx, m)[0];
    out.a = { q: `How would you collect the data? Tell why. ${x.t}`, a: `${m}: ${METHOD_HOW[m]}`, note: "", chk: { t: "method", m, text: x.t, expr: `mq:${x.t}` },
      html: k => cellbox(k, `<b>How would you collect the data?</b> Circle one. Tell why.<div class="mq">${x.t}</div>`, "", `<div class="row ps4w">${METHOD_WORDS(k, m)}</div>${wline(k)}`, METHOD_HOW[m]) }; }
  { const cs = ctx.fresh(LP_CTX, 3, x => `nd:${x.id}`, x => ({ letters: "L", spell: "L", walk: "M", read: "M" })[x.id] || x.id), c = cs[0], opts = ctx.rng.shuffle(cs.map(needData)), ri = opts.indexOf(needData(c));
    out.b = { q: `Which data answers the question? ${c.q} Choices: ${opts.join(" | ")}`, a: needData(c), note: "", chk: { t: "need", ctxId: c.id, question: c.q, opts, ri, expr: `nd:${c.id}:${opts.join("|")}` },
      html: k => cellbox(k, `Question: <b>${c.q}</b><br>Which data do you need? Circle it.`, `<div class="mc1 mcsm psmc">${choices(k, opts, ri, "")}</div>`) }; }
  { const g = ctx.one([["fifth graders", "What is the favorite lunch of the fifth graders at our school?", ["the fifth graders at our school", "the first graders at our school", "the teachers at our school"]],
      ["soccer", "How many goals did the players on our soccer team score this season?", ["the players on our soccer team", "the players on a baseball team", "the fans at the game"]],
      ["bus", "How long is the ride home for the students on Bus 12?", ["the students who ride Bus 12", "the students who walk home", "the bus drivers of other buses"]],
      ["garden", "How tall are the tomato plants in our school garden?", ["the tomato plants in our school garden", "the trees on the playground", "the tomato plants at the store"]],
      ["art", "Which paint color do the students in the art club like best?", ["the students in the art club", "the students in the chess club", "the art teacher only"]],
      ["band", "How many minutes do the students in the band practice each week?", ["the students in the band", "the students in the chorus", "the band teacher only"]],
      ["hens", "How many eggs do the hens on our class farm lay each week?", ["the hens on our class farm", "the cows on our class farm", "the eggs at the grocery store"]],
      ["library", "How many books do the students in our class check out each week?", ["the students in our class", "the students in another school", "the librarian only"]],
      ["street", "How many pets do the families on our street have?", ["the families on our street", "the families in another state", "the pet store"]],
      ["chess", "How many chess games did each student in the chess club win?", ["the students in the chess club", "the students in the soccer club", "the chess club teacher only"]],
      ["swim", "How many laps can each swimmer on our team swim?", ["the swimmers on our team", "the runners on the track team", "the lifeguard only"]],
      ["kinder", "How many letters can each kindergarten student write?", ["the kindergarten students", "the fifth grade students", "the kindergarten teacher only"]]], x => `grp:${x[0]}`);
    const opts = ctx.rng.shuffle(g[2]), ri = opts.indexOf(g[2][0]);
    out.c = { q: `Who should you ask or look at? ${g[1]} Choices: ${opts.join(" | ")}`, a: g[2][0], note: "", chk: { t: "group", right: g[2][0], opts, ri, expr: `grp:${g[0]}` },
      html: k => cellbox(k, `Question: <b>${g[1]}</b><br>Whose data do you need? Circle it.`, `<div class="mc1 mcsm psmc">${choices(k, opts, ri, "")}</div>`) }; }
  { const cs = ctx.one(CAT_SETS, x => `cs3:${x[0]}`), cnt = tallyCounts(ctx, 3, ctx.rng.int(8, 10), 5), labs = cs[1].slice(0, 3), d = ctx.rng.shuffle(cnt.flatMap((k, i) => Array(k).fill(labs[i]))), [i1, i2] = [0, 1, 2].sort((a, b) => cnt[b] - cnt[a]);
    const who = N();
    out.d = { q: `${who} asked: What is your ${cs[0]}? Answers: ${dataList(d)}. How many said ${labs[i1]}? How many more said ${labs[i1]} than ${labs[i2]}?`, a: `${cnt[i1]}; ${cnt[i1] - cnt[i2]}`, note: `${cnt[i1]} − ${cnt[i2]} = ${cnt[i1] - cnt[i2]}`, chk: { t: "count2", data: d, a: labs[i1], b: labs[i2], expr: `c2:${d.join(",")}` },
      html: k => cellbox(k, `${who} asked: <b>What is your ${cs[0]}?</b>`, dataBox(d, "Answers"), qtab([[`How many said ${labs[i1]}?`, blank(k, String(cnt[i1]), "xs")], [`How many more said ${labs[i1]} than ${labs[i2]}?`, blank(k, String(cnt[i1] - cnt[i2]), "xs")]])) }; }
  { const s = ctx.one(SOURCES, x => `src:${x[0]}`), others = ctx.rng.shuffle(SRC_SET.filter(z => z !== s[1])).slice(0, 2), opts = ctx.rng.shuffle([s[1], ...others]), ri = opts.indexOf(s[1]);
    out.e = { q: `This data was already collected. Where could you find it? ${s[0]} Choices: ${opts.join(" | ")}`, a: s[1], note: "", chk: { t: "source", q: s[0], right: s[1], opts, ri, expr: `src:${s[0]}` },
      html: k => cellbox(k, `Someone already collected this data. Where could you find it?<div class="mq"><b>${s[0]}</b></div>`, `<div class="mc1 mcsm psmc">${choices(k, opts, ri, "")}</div>`) }; }
  { const m = ctx.rng.pick(["Survey", "Measure", "Observe"]), x = mqPick(ctx, m)[0];
    const samp = m === "Survey" ? "Ask each person the question and write down every answer." : m === "Measure" ? "Measure each one with the right tool and write down every measurement." : "Watch at the same time each day, count, and keep a tally.";
    out.f = { q: `Write a plan to collect data for this question: ${x.t}`, a: `Answers vary. Sample: ${m}. ${samp}`, note: "", chk: { t: "method", m, text: x.t, expr: `mq:${x.t}` },
      html: k => cellbox(k, `Write a plan to collect data for this question:<div class="mq"><b>${x.t}</b></div>`, "", k ? `<div class="ks">Sample: ${m}. ${samp}</div>` : wline(k) + wline(k), "") }; }
  return out;
}
register({ code: "5.PS.1.b", strand: "PS", title: "Collect the Data", levels: ["Choose how to collect", "Tally the answers", "Plan the data"], build: buildPS1b });

// ================================================================ 5.PS.1.c  line plots
const lpKey = c => `X = 1 ${c.who[0]}`;
function buildPS1c(ctx) {
  const t = "Make a Line Plot";
  // Level 1: from a frequency table; two plots; the title and labels are printed
  const P1 = ctx.fresh(LP_CTX, 2, x => `lp1:${x.id}`).map(c => {
    const [lo, hi] = lpWindow(ctx, c, ctx.rng.int(5, 6)); let counts;
    for (let k = 0; k < 200; k++) { counts = range(lo, hi).map(() => ctx.rng.int(0, 5)); const mx = Math.max(...counts), s = psSum(counts); if (s >= 10 && s <= 18 && counts.filter(x => x === mx).length === 1 && counts.filter(x => x === 0).length <= 1) break; counts = null; }
    need(counts, "line plot counts");
    return { c, lo, hi, counts, data: fromCounts(lo, counts) };
  });
  const rec1 = P1.map(p => ({ q: `Make a line plot from the table (${p.c.title}): ${range(p.lo, p.hi).map((v, i) => `${v}: ${p.counts[i]}`).join(", ")}. How many X's in all?`, a: `${lpPlain(p.data, p.lo, p.hi)}; ${p.data.length} X's`, note: "", chk: { t: "lptable", lo: p.lo, counts: p.counts, data: p.data, total: p.data.length, expr: `lt:${p.c.id}:${p.lo}:${p.counts.join(",")}` } }));
  recC(ctx, 1, rec1);
  const freq = p => `<table class="psft"><tr><th>${p.c.axis}</th>${range(p.lo, p.hi).map(v => `<td>${v}</td>`).join("")}</tr><tr><th>Number of ${p.c.who[1]}</th>${p.counts.map(x => `<td>${x}</td>`).join("")}</tr></table>`;
  const exSvg = linePlotSVG({ lo: 1, hi: 3, data: [1, 2, 2, 2, 3, 3], w: 130, minStack: 3, xh: 12 });
  const s1 = sheet(ctx, 1, t, "From a table", "Read the table. Draw one X above the number for each one. Stack the X's in a neat column.",
    k => `<div class="mvrows">` + P1.map((p, i) => `<div class="pslp"><div class="mq"><span class="qn">${i + 1})</span> <b>${p.c.title}</b></div>${freq(p)}<div class="pspic">${linePlotSVG({ lo: p.lo, hi: p.hi, data: p.data, label: p.c.axis, marks: k, red: true, w: 500, minStack: 5, xh: 19, xs: 16 })}</div><div class="psrow pskey">Key: ${lpKey(p.c)} &nbsp; &nbsp; How many X's did you draw in all? ${blank(k, String(p.data.length), "s")}</div></div>`).join("") + `</div>`,
    [`<span class="exm">${exSvg}</span><span>The table says 2 has 3, so draw 3 X's above the 2.</span>`, "The table says 2 has 3, so draw 3 X's above 2."], "padding-bottom:0.1in");
  // Level 2: from a data list; the student writes the title, the label, and the key
  const N2 = namer(ctx);
  const P2 = ctx.fresh(LP_CTX, 2, x => `lp2:${x.id}`).map(c => { const [lo, hi] = lpWindow(ctx, c, ctx.rng.int(6, 7)), n = ctx.rng.int(12, 16), data = lpData(ctx, lo, hi, n, { maxStack: 5 }); return { c, lo, hi, data, who: N2() }; });
  const rec2 = P2.map(p => ({ q: `${p.who} collected data: ${p.c.q} Data: ${dataList(p.data)}. Make a line plot with a title, a label, and a key.`, a: `${lpPlain(p.data, p.lo, p.hi)}; title: ${p.c.title}; label: ${p.c.axis}; key: ${lpKey(p.c)}`, note: "", chk: { t: "lpraw", data: p.data, lo: p.lo, hi: p.hi, expr: `lr:${p.data.join(",")}` } }));
  recC(ctx, 2, rec2);
  const lbl = (k, lab, ans, size = "l") => `<span class="pslab">${lab} ${blank(k, ans, size)}</span>`;
  const s2 = sheet(ctx, 2, t, "From a list", "Cross out each number as you plot it. Write a title, a label under the line, and a key.",
    k => `<div class="mvrows">` + P2.map((p, i) => `<div class="pslp"><div class="mq"><span class="qn">${i + 1})</span> ${p.who} asked: <b>${p.c.q}</b></div>${dataBox(p.data)}<div class="psrow">${lbl(k, "Title:", p.c.title, "xl")}</div><div class="pspic">${linePlotSVG({ lo: p.lo, hi: p.hi, data: p.data, marks: k, red: true, w: 500, minStack: 5, xh: 19, xs: 16 })}</div><div class="psrow">${lbl(k, "Label:", p.c.axis, "xl")}</div><div class="psrow">${lbl(k, "Key: X =", `1 ${p.c.who[0]}`, "m")}</div></div>`).join("") + `</div>`,
    [`<span>Title: what the data is about. Label: what the numbers mean. Key: what one X stands for, like <b>X = 1 student</b>.</span>`, "Title: what the data is about. Label: what the numbers mean. Key: X = 1 student."], "padding-bottom:0.1in");
  // Level 3: one data set of 20 to 30 values, plotted, then four questions
  const c3 = ctx.one(LP_CTX, x => `lp3:${x.id}`), [lo3, hi3] = lpWindow(ctx, c3, Math.min(c3.hi - c3.lo, ctx.rng.int(8, 10))), n3 = ctx.rng.int(20, 30), d3 = lpData(ctx, lo3, hi3, n3, { maxStack: 7, minVals: 6 });
  const md3 = modeOf(d3)[0], vals3 = [...new Set(d3)].sort((a, b) => a - b), cut = vals3[Math.floor(vals3.length / 2)], moreThan = d3.filter(v => v > cut).length;
  const big = Math.max(...d3), small = Math.min(...d3), who3 = N2();
  const q3 = [
    [`How many ${c3.who[1]} are in the data?`, String(n3), `count the X's: ${n3}`, { k: "total" }],
    [`Which number has the most X's?`, String(md3), "", { k: "mode" }],
    [`How many ${c3.who[1]} had more than ${plural(cut, c3.u)}?`, String(moreThan), "", { k: "gt", v: cut }],
    [`What is the greatest number? The least?`, `${big}; ${small}`, "", { k: "maxmin" }],
  ];
  const rec3 = [{ q: `${who3} collected data: ${c3.q} Data: ${dataList(d3)}. Make a line plot with a title, a label, and a key.`, a: `${lpPlain(d3, lo3, hi3)}; title: ${c3.title}; label: ${c3.axis}; key: ${lpKey(c3)}`, note: "", chk: { t: "lpraw", data: d3, lo: lo3, hi: hi3, expr: `lr3:${d3.join(",")}` } },
    ...q3.map(([q, a, note, kk], i) => ({ n: i + 2, q: `${q} (data: ${dataList(d3)})`, a, note, chk: Object.assign({ t: "lpq", data: d3, expr: `lq3:${i}:${d3.join(",")}` }, kk) }))];
  recC(ctx, 3, rec3);
  const s3 = sheet(ctx, 3, t, "Plot and read", "Make the line plot. Cross out each number as you plot it. Then use your line plot to answer the questions.",
    k => `<div class="mq"><span class="qn">1)</span> ${who3} asked: <b>${c3.q}</b></div>${dataBox(d3)}<div class="psrow">${lbl(k, "Title:", c3.title, "xl")}</div><div class="pspic">${linePlotSVG({ lo: lo3, hi: hi3, data: d3, marks: k, red: true, w: 580, minStack: 7, xh: 18, xs: 15 })}</div><div class="psrow">${lbl(k, "Label:", c3.axis, "xl")}</div><div class="psrow">${lbl(k, "Key: X =", `1 ${c3.who[0]}`, "m")}</div>` +
      `<div class="psqs">${q3.map(([q, a], i) => `<div class="mrow"><span class="qn">${i + 2})</span><span class="mt">${q}</span>${blank(k, a, "s")}</div>`).join("")}</div>`,
    [`<span>Plot every number, then check: the number of X's must equal the number of data values.</span>`, "Plot every number; the number of X's must equal the number of data values."], "padding-bottom:0.1in");
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "5.PS.1.c", strand: "PS", title: "Make a Line Plot", levels: ["From a table", "From a list", "Plot and read"], build: buildPS1c });

// ================================================================ 5.PS.1.d  stem-and-leaf plots
const slKeyEx = data => { const v = data[0]; return `${Math.floor(v / 10)} | ${v % 10} means ${v}`; };
function buildPS1d(ctx) {
  const t = "Make a Stem-and-Leaf Plot";
  // Level 1: data in order; stems and the key are printed
  const N = namer(ctx);
  const P1 = ctx.fresh(SL_CTX, 2, x => `sl1:${x.id}`).map(c => { const d = slData(ctx, c.lo, c.hi, ctx.rng.int(8, 11), { maxLeaf: 5, maxStems: 4 }).sort((a, b) => a - b); return { c, d, who: N() }; });
  const r1 = P1.map(p => ({ q: `Make a stem-and-leaf plot (data in order): ${dataList(p.d)}`, a: slText(p.d), note: "", chk: { t: "sl", data: p.d, expr: `s1:${p.d.join(",")}` } }));
  recC(ctx, 1, r1);
  const keyL = (txt) => `<div class="slk">Key: ${txt}</div>`;
  const s1 = sheet(ctx, 1, t, "Data in order", "The stems are the tens digits. Write the ones digit of each number as a leaf next to its stem.",
    k => `<div class="mvrows">` + P1.map((p, i) => `<div class="pssl"><div class="mq"><span class="qn">${i + 1})</span> <b>${p.c.title}</b> (${p.c.u})</div>${dataBox(p.d, "Data in order")}<div class="pspic">${stemTable(p.d, { key: k, leaves: false, keyLine: keyL(slKeyEx(p.d)), cls: "sltall" })}</div></div>`).join("") + `</div>`,
    [`<span>Data: 23, 25, 31 &nbsp; ${stemTable([23, 25, 31], { keyLine: "" }).replace('class="slw"', 'class="slw slex"')} &nbsp; 23 is stem 2, leaf 3.</span>`, "Data 23, 25, 31: stem 2 has leaves 3 and 5; stem 3 has leaf 1. 23 is stem 2, leaf 3."], "padding-bottom:0.1in");
  // Level 2: data not in order; stems printed; the student writes the key
  const P2 = ctx.fresh(SL_CTX, 2, x => `sl2:${x.id}`).map(c => ({ c, d: ctx.rng.shuffle(slData(ctx, c.lo, c.hi, ctx.rng.int(10, 13), { maxLeaf: 6, maxStems: 5 })), who: N() }));
  const r2 = P2.map(p => ({ q: `${p.who} collected ${p.c.title.toLowerCase()}: ${dataList(p.d)}. Make a stem-and-leaf plot with leaves in order, and write the key.`, a: `${slText(p.d)}; key: ${slKeyEx(p.d)}`, note: "", chk: { t: "sl", data: p.d, expr: `s2:${p.d.join(",")}` } }));
  recC(ctx, 2, r2);
  const keyB = (k, d) => `<div class="slk psrow">Key: ${blank(k, `${Math.floor(d[0] / 10)}`, "xs")} | ${blank(k, `${d[0] % 10}`, "xs")} means ${blank(k, String(d[0]), "xs")}</div>`;
  const s2 = sheet(ctx, 2, t, "Put the leaves in order", "Step 1: cross out each number as you write its leaf. Step 2: write each row again with the leaves in order from least to greatest. Write a key.",
    k => `<div class="mvrows">` + P2.map((p, i) => `<div class="pssl"><div class="mq"><span class="qn">${i + 1})</span> ${p.who} collected <b>${p.c.title.toLowerCase()}</b> (${p.c.u}).</div>${dataBox(p.d)}<div class="ps2t"><div class="slstep"><div class="small">Step 1: leaves as you go</div>${stemTable(p.d, { key: k, leaves: false, raw: true })}</div><div class="slstep"><div class="small">Step 2: leaves in order</div>${stemTable(p.d, { key: k, leaves: false, keyLine: keyB(k, p.d) })}</div></div></div>`).join("") + `</div>`,
    [`<span>Data: 47, 42, 45. Step 1: 4 | 7 2 5. Step 2: <b>4 | 2 5 7</b>. Key: 4 | 2 means 42.</span>`, "Data 47, 42, 45: write 4 | 7 2 5, then order the leaves: 4 | 2 5 7. Key: 4 | 2 means 42."], "padding-bottom:0.1in");
  // Level 3: Part A make a full plot (stems not printed); Part B read a plot and list its data
  const cA = ctx.one(SL_CTX, x => `sl3:${x.id}`), dA = ctx.rng.shuffle(slData(ctx, cA.lo, cA.hi, ctx.rng.int(15, 20), { maxLeaf: 7, minStems: 4, maxStems: 6 })), whoA = N();
  const tens = ctx.rng.pick(slRows(dA).filter(([, l]) => l.length >= 2))[0], inT = dA.filter(v => Math.floor(v / 10) === tens).length;
  const cB = ctx.one(SL_CTX.filter(x => x.id !== cA.id), x => `slb:${x.id}`), dB = slData(ctx, cB.lo, cB.hi, ctx.rng.int(6, 8), { maxLeaf: 4, minStems: 3, maxStems: 4 }).sort((a, b) => a - b);
  const r3 = [
    { q: `${whoA} collected ${cA.title.toLowerCase()}: ${dataList(dA)}. Make a stem-and-leaf plot with a title and a key.`, a: `${slText(dA)}; title: ${cA.title}; key: ${slKeyEx(dA)}`, note: "", chk: { t: "sl", data: dA, expr: `s3:${dA.join(",")}` } },
    { q: `How many values are in the ${tens}0s? (data: ${dataList(dA)})`, a: String(inT), note: "", chk: { t: "slq", k: "stem", stem: tens, data: dA, expr: `s3q:${tens}:${dA.join(",")}` } },
    { q: `What numbers does this stem-and-leaf plot show? ${slText(dB)}`, a: dataList(dB), note: "", chk: { t: "slread", rows: slRows(dB), expr: `s3b:${dB.join(",")}` } },
  ];
  recC(ctx, 3, r3);
  const s3 = sheet(ctx, 3, t, "Make and read", "Part A: make the whole plot. Write the stems first, then the leaves in order. Part B: read the plot backward.",
    k => `${part("Part A", "", "Make a stem-and-leaf plot.")}<div class="mq"><span class="qn">1)</span> ${whoA} collected <b>${cA.title.toLowerCase()}</b> (${cA.u}).</div>${dataBox(dA)}<div class="psrow"><span class="pslab">Title: ${blank(k, cA.title, "xl")}</span></div>` +
      `<div class="psab"><div class="pspic">${stemTable(dA, { key: k, leaves: false, stems: false, rows: 6, keyLine: keyB(k, dA) })}</div><div class="pssid"><div class="psrow"><span class="qn">2)</span> How many values are in the ${tens}0s? ${blank(k, String(inT), "xs")}</div></div></div>` +
      `${part("Part B", "margin-top:8pt", "Write the data.")}<div class="psab"><div class="pspic">${stemTable(dB, { title: `<div class="slt">${cB.title}</div>`, keyLine: `<div class="slk">Key: ${slKeyEx(dB)}</div>` })}</div><div class="pssid"><div class="mq"><span class="qn">3)</span> Write every number the plot shows, from least to greatest.</div>${k ? `<div class="ks">${dataList(dB)}</div>` : wline(k) + wline(k)}</div></div>`,
    [`<span>3 | 1 4 4 means 31, 34, and 34. Write every leaf, even when two leaves are the same.</span>`, "3 | 1 4 4 means 31, 34, 34. Write every leaf, even repeated ones."], "padding-bottom:0.1in");
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "5.PS.1.d", strand: "PS", title: "Make a Stem-and-Leaf Plot", levels: ["Data in order", "Put the leaves in order", "Make and read"], build: buildPS1d });

// ================================================================ 5.PS.1.e  analyze the plots and solve problems
/** Line plot data with one cluster, one gap of at least two empty numbers, and one outlier at the far end. */
function cgoData(ctx, c) {
  const span = Math.min(11, c.hi - c.lo); need(span >= 8, "room for a gap");
  for (let k = 0; k < 300; k++) {
    const lo = c.lo + ctx.rng.int(0, c.hi - c.lo - span), hi = lo + span, left = ctx.rng.next() < 0.6;
    const clW = ctx.rng.int(3, 4), gapW = ctx.rng.int(2, 3), counts = range(lo, hi).map(() => 0);
    const cl0 = left ? ctx.rng.int(0, span - clW - gapW - 1 - 1) : null;
    let out, g0, g1;
    if (left) { for (let i = cl0; i < cl0 + clW; i++) counts[i] = ctx.rng.int(2, 5); out = Math.min(span, cl0 + clW + gapW + ctx.rng.int(0, 1)); counts[out] = 1; g0 = cl0 + clW; g1 = out - 1; }
    else { const c1 = span - ctx.rng.int(0, 1); for (let i = c1 - clW + 1; i <= c1; i++) counts[i] = ctx.rng.int(2, 5); out = Math.max(0, c1 - clW + 1 - gapW - ctx.rng.int(0, 1) - 1); counts[out] = 1; g0 = out + 1; g1 = c1 - clW; }
    if (g1 - g0 + 1 < 2 || counts.slice(g0, g1 + 1).some(x => x)) continue;
    const data = fromCounts(lo, counts), nz = counts.map((x, i) => (x ? i : -1)).filter(i => i >= 0 && i !== out);
    if (data.length < 10 || data.length > 18) continue;
    return { lo, hi, data, out: lo + out, gap: [lo + g0, lo + g1], cl: [lo + Math.min(...nz), lo + Math.max(...nz)] };
  }
  need(false, "cluster data");
}
function buildPS1e(ctx) {
  const t = "Read and Use the Plots";
  // Level 1: one line plot, six questions (count, most, a value, more than, how many more, or)
  const c1 = ctx.one(LP_CTX, x => `an1:${x.id}`), [lo1, hi1] = lpWindow(ctx, c1, Math.min(c1.hi - c1.lo, ctx.rng.int(6, 8))), d1 = lpData(ctx, lo1, hi1, ctx.rng.int(14, 20), { maxStack: 6, minVals: 5 });
  const vs = [...new Set(d1)].sort((a, b) => a - b), md = modeOf(d1)[0], cnt = v => psCount(d1, v);
  const pv = ctx.rng.pick(vs.filter(v => v !== md)), gtv = vs[Math.floor(vs.length / 2)], pair = ctx.rng.shuffle(vs.filter(v => v !== md)).slice(0, 2);
  let [pa, pb] = cnt(pair[0]) >= cnt(pair[1]) ? pair : [pair[1], pair[0]]; if (cnt(pa) === cnt(pb)) { pa = md; }
  const or2 = ctx.rng.shuffle(vs.filter(v => v !== pv)).slice(0, 2).sort((a, b) => a - b);
  const W = c1.who[1], qs1 = [
    [`How many ${W} are shown in all?`, d1.length, { k: "total" }],
    [`Which number has the most X's?`, md, { k: "mode" }],
    [`How many ${W} had ${plural(pv, c1.u)}?`, cnt(pv), { k: "count", v: pv }],
    [`How many ${W} had more than ${plural(gtv, c1.u)}?`, d1.filter(v => v > gtv).length, { k: "gt", v: gtv }],
    [`How many more ${W} had ${plural(pa, c1.u)} than had ${plural(pb, c1.u)}?`, cnt(pa) - cnt(pb), { k: "more", a: pa, b: pb }],
    [`How many ${W} had ${or2[0]} or ${plural(or2[1], c1.u)}?`, cnt(or2[0]) + cnt(or2[1]), { k: "or", a: or2[0], b: or2[1] }],
  ];
  need(qs1[4][1] > 0, "how many more is positive");
  recC(ctx, 1, qs1.map(([q, a, kk], i) => ({ q: `${q} (${c1.title}: ${lpPlain(d1, lo1, hi1)})`, a: String(a), note: "", chk: Object.assign({ t: "lpq", data: d1, expr: `e1:${i}:${d1.join(",")}` }, kk) })));
  const s1 = sheet(ctx, 1, t, "Read a line plot", "Look at the line plot. Each X is one. Answer each question.",
    k => `<div class="pspic">${linePlotSVG({ lo: lo1, hi: hi1, data: d1, title: c1.title, label: c1.axis, w: 520, minStack: 6 })}</div><div class="psrow pskey" style="justify-content:center">Key: ${lpKey(c1)}</div><div class="mvrows">${qs1.map(([q, a], i) => `<div class="mrow"><span class="qn">${i + 1})</span><span class="mt">${q}</span>${blank(k, String(a), "s")}</div>`).join("")}</div>`,
    [`<span>"How many more had 3 than had 1?" Count: 3 has 4 X's, 1 has 2 X's. 4 − 2 = <b>2</b></span>`, "How many more had 3 than had 1? 3 has 4 X's, 1 has 2 X's: 4 − 2 = 2."], PB);
  // Level 2: Part A stem-and-leaf questions; Part B cluster, gap, outlier on a line plot
  const cA = ctx.one(SL_CTX, x => `an2:${x.id}`), dA = slData(ctx, cA.lo, cA.hi, ctx.rng.int(12, 16), { maxLeaf: 6, minStems: 4, maxStems: 5 }), RA = slRows(dA);
  const stA = ctx.rng.pick(RA.filter(([, l]) => l.length >= 2))[0], nA = dA.filter(v => Math.floor(v / 10) === stA).length;
  const cB = ctx.one(LP_CTX.filter(x => x.hi - x.lo >= 8), x => `cgo:${x.id}`), G = cgoData(ctx, cB);
  const clOpts = ctx.rng.shuffle([`from ${G.cl[0]} to ${G.cl[1]}`, `from ${G.gap[0]} to ${G.gap[1]}`, `at ${G.out}`]), clI = clOpts.indexOf(`from ${G.cl[0]} to ${G.cl[1]}`);
  const qA = [[`What is the greatest ${cA.what}?`, Math.max(...dA), { k: "max" }], [`What is the least ${cA.what}?`, Math.min(...dA), { k: "min" }], [`How many values are in the ${stA}0s?`, nA, { k: "stem", stem: stA }]];
  const r2 = [...qA.map(([q, a, kk], i) => ({ q: `${q} (${cA.title}: ${slText(dA)})`, a: `${a}`, note: "", chk: Object.assign({ t: "slq", data: dA, expr: `e2a:${i}:${dA.join(",")}` }, kk) })),
    { q: `Where is the cluster? (${cB.title}: ${lpPlain(G.data, G.lo, G.hi)}) Choices: ${clOpts.join(" | ")}`, a: clOpts[clI], note: "most of the X's are close together there", chk: { t: "cgo", k: "cluster", data: G.data, lo: G.lo, hi: G.hi, ans: G.cl, expr: `e2c:${G.data.join(",")}` } },
    { q: `Where is the gap? (${cB.title})`, a: `between ${G.gap[0] - 1} and ${G.gap[1] + 1}`, note: `no X's on ${range(G.gap[0], G.gap[1]).join(", ")}`, chk: { t: "cgo", k: "gap", data: G.data, lo: G.lo, hi: G.hi, ans: [G.gap[0] - 1, G.gap[1] + 1], expr: `e2g:${G.data.join(",")}` } },
    { q: `Which number is an outlier? (${cB.title})`, a: String(G.out), note: "it is far away from the rest", chk: { t: "cgo", k: "outlier", data: G.data, lo: G.lo, hi: G.hi, ans: G.out, expr: `e2o:${G.data.join(",")}` } }];
  recC(ctx, 2, r2);
  const s2 = sheet(ctx, 2, t, "Clusters, gaps, outliers", "Part A: read the stem-and-leaf plot. Part B: find the cluster, the gap, and the outlier.",
    k => `${part("Part A", "", "Stem-and-leaf plot")}<div class="psab"><div class="pspic">${stemTable(dA, { title: `<div class="slt">${cA.title}</div>`, keyLine: `<div class="slk">Key: ${slKeyEx(dA)} ${cA.u}</div>` })}</div><div class="pssid">${qA.map(([q, a], i) => `<div class="psrow"><span class="qn">${i + 1})</span> ${q} ${blank(k, String(a), "xs")}</div>`).join("")}</div></div>` +
      `${part("Part B", "margin-top:6pt", "Line plot")}<div class="pspic">${linePlotSVG({ lo: G.lo, hi: G.hi, data: G.data, title: cB.title, label: cB.axis, w: 520, minStack: 5 })}</div>` +
      `<div class="psrow"><span class="qn">4)</span> Where is the <b>cluster</b>? ${choices(k, clOpts, clI, "").replace('class="mc nl"', 'class="mc nl psin"')}</div><div class="psrow"><span class="qn">5)</span> Where is the <b>gap</b>? between ${blank(k, String(G.gap[0] - 1), "xs")} and ${blank(k, String(G.gap[1] + 1), "xs")}</div><div class="psrow"><span class="qn">6)</span> Which number is an <b>outlier</b>? ${blank(k, String(G.out), "xs")}</div>`,
    [exParts([["Cluster", "many X's close together"], ["Gap", "a space with no X's"], ["Outlier", "a value far from the rest"]]), "Cluster: many X's close together. Gap: a space with no X's. Outlier: a value far from the rest."], "padding-bottom:0.1in");
  const L3 = ps1eL3(ctx); recL(ctx, 3, L3, "abcdef");
  const s3 = sheet(ctx, 3, t, "Solve with the data", "Read each box. Use the plot to answer. Show your work.",
    k => wpCells([..."abcdef"].map(l => [l, L3[l].html(k)]), ROWS3), [`<span>"How many more scored 8 or more than scored less than 5?" Add each group first, then subtract.</span>`, "Two-step questions: add each group first, then subtract."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
function ps1eL3(ctx) {
  const out = {};
  const smallLP = (c, lo, hi, d, w = 280) => `<div class="pspic">${linePlotSVG({ lo, hi, data: d, w, minStack: 1, xh: 10, xs: 11 })}</div>`;
  // a) true statement about the whole plot
  { const c = ctx.one(LP_CTX, x => `e3:${x.id}`), [lo, hi] = lpWindow(ctx, c, Math.min(c.hi - c.lo, 7)), d = lpData(ctx, lo, hi, ctx.rng.int(10, 13), { maxStack: 4, minVals: 5 });
    const big = Math.max(...d), small = Math.min(...d), md = modeOf(d)[0], none = range(lo, hi).filter(v => !psCount(d, v));
    const T = [`The greatest number is ${big}.`, `The least number is ${small}.`, `The most common number is ${md}.`, `There are ${d.length} ${c.who[1]} in all.`];
    const F = [`The greatest number is ${big - 1 >= small ? big - 1 : big + 1}.`, `The least number is ${small + 1}.`, `The most common number is ${ctx.rng.pick([...new Set(d)].filter(v => v !== md))}.`, `There are ${d.length + ctx.rng.pick([-2, 2])} ${c.who[1]} in all.`];
    const ti = ctx.rng.int(0, 3), fs = ctx.rng.shuffle([0, 1, 2, 3].filter(i => i !== ti)).slice(0, 2).map(i => F[i]), opts = ctx.rng.shuffle([T[ti], ...fs]), ri = opts.indexOf(T[ti]);
    out.a = { q: `Which statement is true? (${c.title}: ${lpPlain(d, lo, hi)}) ${opts.join(" | ")}`, a: T[ti], note: "", chk: { t: "lptrue", data: d, opts, ri, expr: `e3a:${d.join(",")}` },
      html: k => cellbox(k, `<b>${c.title}</b>: which statement is <b>true</b>? Circle it.`, smallLP(c, lo, hi, d) + `<div class="mc1 mcsm psmc">${choices(k, opts, ri, "")}</div>`) }; void none; }
  // b) prediction: one more is most likely the most common value
  { const c = ctx.one(LP_CTX, x => `e3:${x.id}`), [lo, hi] = lpWindow(ctx, c, Math.min(c.hi - c.lo, 7)), d = lpData(ctx, lo, hi, ctx.rng.int(12, 16), { maxStack: 5, minVals: 5 }), md = modeOf(d)[0];
    out.b = { q: `One more ${c.who[0]} is added. Which number is it most likely to be? (${c.title}: ${lpPlain(d, lo, hi)})`, a: String(md), note: "the number with the most X's", chk: { t: "lpq", k: "mode", data: d, expr: `e3b:${d.join(",")}` },
      html: k => cellbox(k, `<b>${c.title}</b>: one more ${c.who[0]} is added. <b>Predict:</b> which number is it most likely to be?`, smallLP(c, lo, hi, d), `<div class="psrow">Most likely: ${blank(k, String(md), "xs")}</div>`, "the number with the most X's") }; }
  // c) two-step: how many more in one group than in another
  { const c = ctx.one(LP_CTX, x => `e3:${x.id}`), [lo, hi] = lpWindow(ctx, c, Math.min(c.hi - c.lo, 7)), d = lpData(ctx, lo, hi, ctx.rng.int(13, 17), { maxStack: 5, minVals: 6 });
    const vs = [...new Set(d)].sort((x, y) => x - y), a = vs[vs.length - 3], b = vs[2], g1 = d.filter(v => v >= a).length, g2 = d.filter(v => v < b).length;
    need(a > b && g1 !== g2, "two groups");
    const [hiG, loG] = g1 > g2 ? [`${a} or more ${c.u[1]}`, `less than ${b} ${c.u[1]}`] : [`less than ${b} ${c.u[1]}`, `${a} or more ${c.u[1]}`], ans = Math.abs(g1 - g2);
    out.c = { q: `How many more ${c.who[1]} had ${hiG} than had ${loG}? (${c.title}: ${lpPlain(d, lo, hi)})`, a: String(ans), note: `${Math.max(g1, g2)} − ${Math.min(g1, g2)} = ${ans}`, chk: { t: "lpq", k: "groups", data: d, a, b, expr: `e3c:${d.join(",")}` },
      html: k => cellbox(k, `<b>${c.title}</b>: how many more ${c.who[1]} had <b>${hiG}</b> than had <b>${loG}</b>?`, smallLP(c, lo, hi, d), `<div class="psrow">Answer: ${blank(k, String(ans), "xs")} ${c.who[1]}</div>`, `${Math.max(g1, g2)} − ${Math.min(g1, g2)} = ${ans}`) }; }
  // d) stem-and-leaf: difference between the greatest and least, and their sum
  { const c = ctx.one(SL_CTX, x => `e3s:${x.id}`), d = slData(ctx, c.lo, c.hi, ctx.rng.int(9, 11), { maxLeaf: 4, minStems: 3, maxStems: 4 }), big = Math.max(...d), small = Math.min(...d);
    out.d = { q: `How much greater is the greatest ${c.what} than the least? (${c.title}: ${slText(d)})`, a: `${big - small} ${c.u}`, note: `${big} − ${small} = ${big - small}`, chk: { t: "slq", k: "diff", data: d, expr: `e3d:${d.join(",")}` },
      html: k => cellbox(k, `<b>${c.title}</b>: how much greater is the greatest ${c.what} than the least?`, `<div class="psab">${stemTable(d, { keyLine: `<div class="slk">Key: ${slKeyEx(d)}</div>` })}<div class="pssid"><div class="psrow">${blank(k, String(big - small), "xs")} ${c.u}</div>${kstep(k, `${big} − ${small} = ${big - small}`)}</div></div>`) }; }
  // e) stem-and-leaf outlier
  { const c = ctx.one(SL_CTX.filter(x => x.hi - x.lo >= 40), x => `e3s:${x.id}`); let d, o;
    for (let k = 0; k < 200; k++) { const base = slData(ctx, c.lo + 10, c.lo + 39, ctx.rng.int(8, 10), { maxLeaf: 4, minStems: 2, maxStems: 3 }), top = Math.max(...base);
      o = ctx.rng.int(Math.floor(top / 10) * 10 + 20, Math.min(99, c.hi + 5)); if (o > 99 || Math.floor(o / 10) - Math.floor(top / 10) < 2) continue; d = base.concat([o]); break; }
    need(d, "outlier data");
    out.e = { q: `Which value is an outlier? (${c.title}: ${slText(d)})`, a: String(o), note: "it is far from the other values; there is an empty stem before it", chk: { t: "slq", k: "outlier", data: d, expr: `e3e:${d.join(",")}` },
      html: k => cellbox(k, `<b>${c.title}</b>: which value is an <b>outlier</b>?`, `<div class="psab">${stemTable(d, { keyLine: `<div class="slk">Key: ${slKeyEx(d)}</div>` })}<div class="pssid"><div class="psrow">Outlier: ${blank(k, String(o), "xs")}</div>${k ? `<div class="ks">far from the rest; an empty stem before it</div>` : ""}</div></div>`) }; }
  // f) total of a group: how many in all had a or b or c (three addends)
  { const c = ctx.one(LP_CTX, x => `e3:${x.id}`), [lo, hi] = lpWindow(ctx, c, Math.min(c.hi - c.lo, 7)), d = lpData(ctx, lo, hi, ctx.rng.int(13, 17), { maxStack: 5, minVals: 6 });
    const vs = [...new Set(d)].sort((x, y) => x - y), md = modeOf(d)[0], gtv = vs[Math.floor(vs.length / 2)];
    const g = d.filter(v => v > gtv).length, all = d.length, ans = all - g;
    out.f = { q: `How many ${c.who[1]} had ${gtv} ${c.u[1]} or less? (${c.title}: ${lpPlain(d, lo, hi)})`, a: String(ans), note: `${all} − ${g} = ${ans}, or count the X's at ${gtv} and below`, chk: { t: "lpq", k: "le", v: gtv, data: d, expr: `e3f:${d.join(",")}` },
      html: k => cellbox(k, `<b>${c.title}</b>: how many ${c.who[1]} had <b>${gtv} ${c.u[1]} or less</b>?`, smallLP(c, lo, hi, d), `<div class="psrow">Answer: ${blank(k, String(ans), "xs")} ${c.who[1]}</div>`, `count the X's at ${gtv} and below: ${ans}`) }; void md; }
  return out;
}
register({ code: "5.PS.1.e", strand: "PS", title: "Read and Use the Plots", levels: ["Read a line plot", "Clusters, gaps, outliers", "Solve with the data"], build: buildPS1e });

// ================================================================ 5.PS.1  review
function buildPS1(ctx) {
  const t = "Data Review";
  const N = namer(ctx);
  // Level 1
  const y = dqPick(ctx, 1, ctx.rng.next() < 0.5)[0], m = mqPick(ctx, ctx.rng.pick(METHODS))[0];
  const c3 = ctx.one(LP_CTX, x => `r1c:${x.id}`), [lo3, hi3] = lpWindow(ctx, c3, 4), cnt3 = range(lo3, hi3).map(() => ctx.rng.int(0, 4)), d3 = fromCounts(lo3, cnt3); need(d3.length >= 6 && d3.length <= 12, "small plot");
  const c4 = ctx.one(SL_CTX, x => `r1d:${x.id}`), d4 = slData(ctx, c4.lo, c4.hi, 6, { maxLeaf: 3, minStems: 3, maxStems: 3 }).sort((a, b) => a - b);
  const c5 = ctx.one(LP_CTX, x => `r1e:${x.id}`), [lo5, hi5] = lpWindow(ctx, c5, 5), d5 = lpData(ctx, lo5, hi5, ctx.rng.int(9, 12), { maxStack: 4, minVals: 4 }), md5 = modeOf(d5)[0], pv = ctx.rng.pick([...new Set(d5)]);
  const items1 = [
    { q: `Does this question need data? ${y.t}`, a: y.yes ? "Yes" : "No", note: DQ_WHY(y), chk: { t: "dq", yes: y.yes, text: y.t, expr: `dq:${y.t}` }, html: k => cellbox(k, `Does this question need data? Circle one.<div class="mq">${y.t}</div>`, "", `<div class="row">${words(k, ["Yes", "No"], y.yes ? 0 : 1)}</div>`, DQ_WHY(y)) },
    { q: `How would you collect the data? ${m.t}`, a: m.m, note: METHOD_HOW[m.m], chk: { t: "method", m: m.m, text: m.t, expr: `mq:${m.t}` }, html: k => cellbox(k, `How would you collect the data? Circle one.<div class="mq">${m.t}</div>`, "", `<div class="row ps4w">${METHOD_WORDS(k, m.m)}</div>`, METHOD_HOW[m.m]) },
    { q: `Draw the X's: ${range(lo3, hi3).map((v, i) => `${v}: ${cnt3[i]}`).join(", ")}`, a: lpPlain(d3, lo3, hi3), note: "", chk: { t: "lptable", lo: lo3, counts: cnt3, data: d3, total: d3.length, expr: `lt:${lo3}:${cnt3.join(",")}` },
      html: k => cellbox(k, `Draw the X's for this table.`, `<table class="psft pssm"><tr>${range(lo3, hi3).map(v => `<td>${v}</td>`).join("")}</tr><tr>${cnt3.map(x => `<td><b>${x}</b></td>`).join("")}</tr></table><div class="pspic">${linePlotSVG({ lo: lo3, hi: hi3, data: d3, marks: k, red: true, w: 260, minStack: 4, xh: 12 })}</div>`) },
    { q: `Make a stem-and-leaf plot: ${dataList(d4)}`, a: slText(d4), note: "", chk: { t: "sl", data: d4, expr: `s:${d4.join(",")}` },
      html: k => cellbox(k, `Write the leaves.`, `${dataBox(d4)}<div class="pspic">${stemTable(d4, { key: k, leaves: false, keyLine: `<div class="slk">Key: ${slKeyEx(d4)}</div>` })}</div>`) },
    { q: `Which number has the most X's? (${lpPlain(d5, lo5, hi5)})`, a: String(md5), note: "", chk: { t: "lpq", k: "mode", data: d5, expr: `r1e:${d5.join(",")}` },
      html: k => cellbox(k, `Which number has the most X's?`, `<div class="pspic">${linePlotSVG({ lo: lo5, hi: hi5, data: d5, title: c5.title, w: 270, minStack: 4, xh: 12 })}</div>`, `<div class="psrow">Answer: ${blank(k, String(md5), "xs")}</div>`) },
    { q: `How many ${c5.who[1]} had ${plural(pv, c5.u)}? (${lpPlain(d5, lo5, hi5)})`, a: String(psCount(d5, pv)), note: "", chk: { t: "lpq", k: "count", v: pv, data: d5, expr: `r1f:${pv}:${d5.join(",")}` },
      html: k => cellbox(k, `Use the line plot in box 5. How many ${c5.who[1]} had <b>${plural(pv, c5.u)}</b>?`, "", `<div class="psrow">Answer: ${blank(k, String(psCount(d5, pv)), "xs")}</div>`) },
  ];
  recC(ctx, 1, items1);
  const s1 = sheet(ctx, 1, t, "Mixed review", "Read the direction in each box.",
    k => wpCells(numbered(items1.map(it => it.html(k))), ROWS3), [exParts([["Data question", "many answers"], ["Line plot", "one X for each"], ["Stem | leaf", "4 | 7 means 47"]]), "A data question has many answers. A line plot has one X for each value. 4 | 7 means 47."], PB);
  // Level 2
  const B3 = ps1bL3(ctx), E3 = ps1eL3(ctx), A3 = ps1aL3(ctx);
  const c6 = ctx.one(SL_CTX, x => `r2d:${x.id}`), d6 = ctx.rng.shuffle(slData(ctx, c6.lo, c6.hi, 8, { maxLeaf: 4, minStems: 3, maxStems: 3 }));
  const c7 = ctx.one(LP_CTX.filter(x => x.hi - x.lo >= 8), x => `r2g:${x.id}`), G = cgoData(ctx, c7);
  const items2 = [A3.c, B3.b, B3.d,
    { q: `Make a stem-and-leaf plot with the leaves in order: ${dataList(d6)}`, a: slText(d6), note: "", chk: { t: "sl", data: d6, expr: `s2:${d6.join(",")}` },
      html: k => cellbox(k, `Write the leaves <b>in order</b>.`, `${dataBox(d6)}<div class="pspic">${stemTable(d6, { key: k, leaves: false, keyLine: `<div class="slk">Key: ${slKeyEx(d6)}</div>` })}</div>`) },
    { q: `Which number is an outlier? (${lpPlain(G.data, G.lo, G.hi)})`, a: String(G.out), note: "", chk: { t: "cgo", k: "outlier", data: G.data, lo: G.lo, hi: G.hi, ans: G.out, expr: `r2o:${G.data.join(",")}` },
      html: k => cellbox(k, `Which number is an <b>outlier</b>?`, `<div class="pspic">${linePlotSVG({ lo: G.lo, hi: G.hi, data: G.data, title: c7.title, w: 290, minStack: 5, xh: 12 })}</div>`, `<div class="psrow">Outlier: ${blank(k, String(G.out), "xs")}</div>`) },
    E3.c];
  recC(ctx, 2, items2);
  const s2 = sheet(ctx, 2, t, "Mixed review", "Read the direction in each box. Show your thinking.",
    k => wpCells(numbered(items2.map(it => it.html(k))), ROWS3), [exParts([["Cluster", "X's close together"], ["Gap", "no X's"], ["Outlier", "far from the rest"]]), "Cluster: X's close together. Gap: no X's. Outlier: far from the rest."], PB);
  // Level 3: one box from the Level 3 sheets of a, b, and e
  const A3b = ps1aL3(ctx), B3b = ps1bL3(ctx), E3b = ps1eL3(ctx);
  const L3 = { a: A3b.d, b: B3b.e, c: B3b.f, d: E3b.a, e: E3b.d, f: E3b.b };
  recL(ctx, 3, L3, "abcdef");
  const s3 = sheet(ctx, 3, t, "Mixed review", "Read each box. Show your work or explain.",
    k => wpCells([..."abcdef"].map(l => [l, L3[l].html(k)]), ROWS3), [`<span>Ask: What data do I need? How do I get it? What does the plot show?</span>`, "Ask: What data do I need? How do I get it? What does the plot show?"], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "5.PS.1", strand: "PS", title: "Data Review", levels: ["Mixed review", "Mixed review", "Mixed review"], parent: ["5.PS.1.a", "5.PS.1.b", "5.PS.1.c", "5.PS.1.d", "5.PS.1.e"], build: buildPS1 });

// ============================================================================================
// ps2.js — 5.PS.2, measures of center and the range (codes 55–60):
//   a the mean as a fair share, b the mean, c the median, d the mode, e the range.
// Our limits: 3 to 12 whole-number values from 0 to 100; every mean is a whole number;
// every median of an even number of values is a whole number.
// ============================================================================================
const setTxt = d => d.join(", ");
const sorted = d => d.slice().sort((a, b) => a - b);
const meanOf = d => psSum(d) / d.length;
const medianOf = d => { const s = sorted(d), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const rangeOf = d => Math.max(...d) - Math.min(...d);
/** n whole numbers from lo to hi with a whole-number mean; not all the same; at most `rep` repeats of a value. */
function meanData(ctx, n, lo, hi, { rep = 2, notMean = false } = {}) {
  for (let k = 0; k < 400; k++) {
    const d = range(1, n - 1).map(() => ctx.rng.int(lo, hi)), s = psSum(d);
    const last = range(lo, hi).filter(v => (s + v) % n === 0); if (!last.length) continue;
    d.push(ctx.rng.pick(last));
    const m = psSum(d) / n;
    if (new Set(d).size < 2 || d.some(v => psCount(d, v) > rep)) continue;
    if (notMean && d.includes(m)) continue;
    return ctx.rng.shuffle(d);
  }
  need(false, "mean data");
}
/** n whole numbers with a whole-number median (two middle values with an even sum when n is even). */
function medData(ctx, n, lo, hi, { rep = 2 } = {}) {
  for (let k = 0; k < 400; k++) {
    const d = range(1, n).map(() => ctx.rng.int(lo, hi)), s = sorted(d);
    if (d.some(v => psCount(d, v) > rep) || new Set(d).size < Math.min(n, 3)) continue;
    if (n % 2 === 0 && (s[n / 2 - 1] + s[n / 2]) % 2) continue;
    if (n % 2 === 0 && s[n / 2 - 1] === s[n / 2]) continue;          // the two middle values differ, so averaging matters
    if (sorted(d).join() === d.join()) continue;                       // not already in order
    return d;
  }
  need(false, "median data");
}
/** Data with one mode, two modes, or no mode. */
function modeData(ctx, n, lo, hi, kind) {
  for (let k = 0; k < 400; k++) {
    const pool = ctx.rng.shuffle(range(lo, hi)); let d;
    if (kind === "none") d = pool.slice(0, n);
    else if (kind === "one") { const r = ctx.rng.int(2, Math.min(3, n - 2)); d = Array(r).fill(pool[0]).concat(pool.slice(1, 1 + n - r)); }
    else d = [pool[0], pool[0], pool[1], pool[1]].concat(pool.slice(2, n - 2));
    if (d.length !== n) continue;
    const md = modeOf(d), top = psCount(d, md[0]);
    if (kind === "none" ? top !== 1 : kind === "one" ? md.length !== 1 || top < 2 : md.length !== 2 || top !== 2) continue;
    return ctx.rng.shuffle(d);
  }
  need(false, "mode data");
}
const modeWord = d => { const md = modeOf(d), top = psCount(d, md[0]); return top === 1 ? "no mode" : md.join(" and "); };
// contexts for word problems: [what the numbers are, unit, lo, hi, a short label]
const ST_CTX = [
  ["points scored in {n} basketball games", "points", 12, 60, "Points"], ["minutes {N} read on {n} nights", "minutes", 10, 60, "Minutes"], ["test scores of {n} students", "points", 60, 100, "Scores"],
  ["heights of {n} bean plants", "centimeters", 10, 45, "Heights"], ["pages {N} read on {n} days", "pages", 10, 80, "Pages"], ["high temperatures on {n} days", "degrees", 40, 95, "Temperatures"],
  ["weights of {n} puppies", "pounds", 5, 30, "Weights"], ["laps {N} swam at {n} practices", "laps", 10, 40, "Laps"], ["cans collected by {n} classes", "cans", 20, 90, "Cans"],
  ["dollars {N} saved in {n} weeks", "dollars", 5, 30, "Dollars"], ["visitors at a museum on {n} days", "visitors", 30, 99, "Visitors"], ["runs scored in {n} baseball games", "runs", 0, 12, "Runs"],
  ["shells found by {n} students", "shells", 4, 30, "Shells"], ["minutes {N} practiced piano on {n} days", "minutes", 15, 45, "Minutes"], ["jumping jacks done by {n} students", "jumping jacks", 20, 60, "Jumping jacks"],
  ["books read by {n} students this summer", "books", 2, 20, "Books"], ["miles {N} biked on {n} days", "miles", 2, 15, "Miles"], ["bowling scores of {n} players", "points", 60, 100, "Scores"],
  ["stickers in {n} sticker books", "stickers", 20, 80, "Stickers"], ["birds counted at a feeder on {n} mornings", "birds", 5, 25, "Birds"], ["hits by {n} players this season", "hits", 3, 25, "Hits"],
  ["seconds {n} students took to run a lap", "seconds", 50, 90, "Seconds"], ["raisins in {n} small boxes", "raisins", 25, 40, "Raisins"], ["people at {n} school plays", "people", 40, 99, "People"],
];
const stCtx = (ctx, n, N, tag) => { const c = ctx.one(ST_CTX, x => `${tag}:${x[0]}`); return { what: c[0].replace("{n}", n).replace("{N}", N), u: c[1], lo: c[2], hi: c[3], lab: c[4] }; };
/** Cube towers. heights; level: draw a dashed line at this height (the key shows it in red); labels under each tower. */
function towersSVG(heights, { level = null, labels = null, s = 15, gap = 16, red = true } = {}) {
  const p = new Pic(), W = heights.length * (s + gap);
  heights.forEach((h, i) => { const x = i * (s + gap); for (let j = 0; j < h; j++) p.poly([[x, -j * s], [x + s, -j * s], [x + s, -(j + 1) * s], [x, -(j + 1) * s]], "#e3e3e3", 1.2);
    if (labels) p.text(x + s / 2, 12, String(labels[i]), 11.5); });
  p.line(-6, 0, W - gap + 6, 0, 1.2);
  const top = Math.max(...heights); p.ext(0, -top * s - 4);
  if (level !== null) p.line(-8, -level * s, W - gap + 8, -level * s, 2, red ? KEYC : INK, "6 4");
  return p.svg(3);
}

// ================================================================ 5.PS.2.a  the mean as a fair share
function fairTowers(ctx, n, maxH) {
  for (let k = 0; k < 300; k++) { const h = meanData(ctx, n, 1, maxH, { rep: 2, notMean: false }), m = meanOf(h); if (h.filter(x => x === m).length <= 1) return h; }
  need(false, "towers");
}
function buildPS2a(ctx) {
  const t = "Mean as a Fair Share";
  // Level 1: level the towers (6 boxes; 3 towers, then 4)
  const L1 = range(1, 6).map(i => { const n = i <= 3 ? 3 : 4, h = fairTowers(ctx, n, i <= 3 ? 7 : 8), m = meanOf(h);
    return { q: `Make the towers the same height: ${setTxt(h)}. How many cubes in each?`, a: String(m), note: `${psSum(h)} cubes ÷ ${n} towers = ${m}`, chk: { t: "mean", data: h, expr: `fs1:${h.join(",")}` }, h, m }; });
  recC(ctx, 1, L1);
  const s1 = sheet(ctx, 1, t, "Level the towers", "Move cubes from tall towers to short towers until all the towers are the same height. Write how many cubes are in each tower.",
    k => wpCells(numbered(L1.map(it => `<div class="pstow"><span class="svgwrap">${towersSVG(it.h, { level: k ? it.m : null, labels: it.h, s: 14, gap: 18 })}</span><div class="psrow">Each tower: ${blank(k, String(it.m), "xs")} cubes${k ? `<span class="ks ksi">${psSum(it.h)} ÷ ${it.h.length} = ${it.m}</span>` : ""}</div></div>`)), ROWS3),
    [`<span class="exm">${towersSVG([5, 1, 3], { labels: [5, 1, 3], s: 8, gap: 10 })}</span><span>→</span><span class="exm">${towersSVG([3, 3, 3], { labels: [3, 3, 3], s: 8, gap: 10 })}</span><span class="exc">Move 2 cubes from the 5 to the 1. Each has <b>3</b>.</span>`, "Towers 5, 1, 3: move 2 cubes from the 5 to the 1. Each tower has 3."], PB);
  // Level 2: fair-share stories (total, then divide)
  const N = namer(ctx), FS = [["stickers", "friends"], ["marbles", "friends"], ["crayons", "students"], ["cards", "cousins"], ["shells", "children"], ["pennies", "sisters"], ["beads", "friends"], ["stamps", "brothers"],
    ["apples", "baskets"], ["books", "shelves"], ["pencils", "cups"], ["toy cars", "boxes"], ["blocks", "towers"], ["grapes", "bowls"], ["coins", "jars"], ["buttons", "bags"]];
  const L2 = ctx.fresh(FS, 6, x => `fs2:${x[0]}`).map(([obj, grp], i) => { const n = i < 3 ? ctx.rng.int(3, 4) : ctx.rng.int(4, 6), d = meanData(ctx, n, 2, i < 3 ? 15 : 25), m = meanOf(d), people = /friends|students|cousins|children|sisters|brothers/.test(grp);
    const text = people ? `${n} ${grp} have ${setTxt(d.slice(0, -1))}, and ${d[n - 1]} ${obj}. They share all the ${obj} equally. How many does each one get?` : `${n} ${grp} hold ${setTxt(d.slice(0, -1))}, and ${d[n - 1]} ${obj}. The ${obj} are moved so each one holds the same number. How many in each?`;
    return { q: text, a: `${m} ${obj}`, note: `${d.join(" + ")} = ${psSum(d)}; ${psSum(d)} ÷ ${n} = ${m}`, chk: { t: "mean", data: d, expr: `fs2:${obj}:${d.join(",")}` }, text, d, m, n, obj }; });
  recC(ctx, 2, L2);
  const s2 = sheet(ctx, 2, t, "Share it equally", "Add to find the total. Divide the total by how many there are. That is the fair share.",
    k => wpCells(numbered(L2.map(it => cellbox(k, it.text, "", `<div class="pshd2">total ÷ how many = each</div><div class="psrow pss">${nbox(k, String(psSum(it.d)), "0.6in")} ÷ ${nbox(k, String(it.n), "0.45in")} = ${nbox(k, String(it.m), "0.55in")} <span class="psu">${it.obj}</span></div>`, `${it.d.join(" + ")} = ${psSum(it.d)}`))), ROWS3),
    [`<span>3 friends have 2, 4, and 9 cards. Total: 2 + 4 + 9 = 15. 15 ÷ 3 = <b>5</b> cards each.</span>`, "3 friends have 2, 4, and 9 cards: 15 ÷ 3 = 5 cards each."], PB);
  const L3 = ps2aL3(ctx); recL(ctx, 3, L3, "abcdef");
  const s3 = sheet(ctx, 3, t, "Think about fair shares", "Read each box. Show your work.",
    k => wpCells([..."abcdef"].map(l => [l, L3[l].html(k)]), ROWS3), [`<span>Fair share (mean) = total ÷ how many. So total = fair share × how many.</span>`, "Fair share = total ÷ how many, so total = fair share × how many."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
function ps2aL3(ctx) {
  const out = {}, N = namer(ctx);
  // a) missing value
  { const n = ctx.rng.int(4, 5), d = meanData(ctx, n, 2, 9), m = meanOf(d), miss = d[n - 1], known = d.slice(0, -1);
    out.a = { q: `The fair share of ${n} towers is ${m} cubes. Towers: ${setTxt(known)}, and ?. How many cubes in the last tower?`, a: String(miss), note: `${m} × ${n} = ${m * n}; ${m * n} − ${psSum(known)} = ${miss}`, chk: { t: "meanmiss", known, n, m, ans: miss, expr: `ma:${d.join(",")}` },
      html: k => cellbox(k, `${n} towers have a fair share of <b>${m}</b> cubes each. The last tower is hidden. How many cubes are in it?`, `<div class="psab"><span class="svgwrap">${towersSVG(known.concat([0]), { labels: known.map(String).concat(["?"]), s: 10 })}</span><div class="pssid"><div class="psrow">Last tower: ${blank(k, String(miss), "xs")} cubes</div>${k ? `<div class="ks">${m} × ${n} = ${m * n}<br>${m * n} − ${psSum(known)} = ${miss}</div>` : ""}</div></div>`) }; }
  // b) total from the fair share
  { const n = ctx.rng.int(3, 8), m = ctx.rng.int(4, 12), obj = ctx.rng.pick(["marbles", "stickers", "cards", "beads", "shells"]), who = N();
    out.b = { q: `${who} and friends shared ${obj} fairly. ${n} people each got ${m}. How many ${obj} were there in all?`, a: `${n * m} ${obj}`, note: `${m} × ${n} = ${n * m}`, chk: { t: "meantotal", n, m, ans: n * m, expr: `mb:${n}:${m}` },
      html: k => cellbox(k, `${who} and friends shared ${obj} fairly. <b>${n}</b> people each got <b>${m}</b>. How many ${obj} were there in all?`, "", `<div class="psrow">${blank(k, String(n * m), "xs")} ${obj}</div>`, `${m} × ${n} = ${n * m}`) }; }
  // c) which group has the larger fair share
  { let A, B; for (let k = 0; k < 100; k++) { A = meanData(ctx, 3, 2, 15); B = meanData(ctx, 4, 2, 15); if (meanOf(A) !== meanOf(B) && psSum(A) !== psSum(B) && (psSum(A) > psSum(B)) !== (meanOf(A) > meanOf(B))) break; }
    const ma = meanOf(A), mb = meanOf(B), win = ma > mb ? "Group A" : "Group B";
    out.c = { q: `Group A: ${setTxt(A)}. Group B: ${setTxt(B)}. Which group has the larger fair share?`, a: `${win} (A: ${ma}, B: ${mb})`, note: "", chk: { t: "meancmp", A, B, expr: `mc:${A.join(",")}:${B.join(",")}` },
      html: k => cellbox(k, `Each group shares its cubes fairly. Which group has the <b>larger</b> fair share?`, `<div class="psdata"><b>Group A:</b> ${setTxt(A)}<br><b>Group B:</b> ${setTxt(B)}</div>`, `<div class="psrow">A: ${blank(k, String(ma), "xs")} B: ${blank(k, String(mb), "xs")} ${words(k, ["Group A", "Group B"], ma > mb ? 0 : 1)}</div>`) }; }
  // d) find the mistake: forgot to divide
  { const d = meanData(ctx, ctx.rng.int(3, 4), 3, 20), s = psSum(d), m = meanOf(d), who = N();
    out.d = { q: `${who} says the fair share of ${setTxt(d)} is ${s}. What is the mistake? What is the fair share?`, a: `${who} added but did not divide; ${m}`, note: `${s} ÷ ${d.length} = ${m}`, chk: { t: "mean", data: d, expr: `md:${d.join(",")}` },
      html: k => cellbox(k, `${who} says the fair share of <b>${setTxt(d)}</b> is <b>${s}</b>. What is the mistake? What is the fair share?`, "", `${wline(k)}<div class="psrow">Fair share: ${blank(k, String(m), "xs")}</div>`, `${who} added but did not divide: ${s} ÷ ${d.length} = ${m}`) }; }
  // e) one more tower: up, down, or the same?
  { const d = meanData(ctx, ctx.rng.int(3, 4), 2, 12), m = meanOf(d), kind = ctx.rng.pick(["up", "down", "same"]);
    const nv = kind === "same" ? m : kind === "up" ? m + ctx.rng.int(2, 5) : Math.max(0, m - ctx.rng.int(2, Math.min(5, m)));
    const ans = nv > m ? "Up" : nv < m ? "Down" : "Same";
    out.e = { q: `The fair share of ${setTxt(d)} is ${m}. A new tower of ${nv} cubes is added. Does the fair share go up, go down, or stay the same?`, a: ans, note: `${nv} is ${nv > m ? "more than" : nv < m ? "less than" : "equal to"} ${m}`, chk: { t: "meanshift", data: d, nv, ans, expr: `me:${d.join(",")}:${nv}` },
      html: k => cellbox(k, `The fair share of <b>${setTxt(d)}</b> is <b>${m}</b>. A new tower of <b>${nv}</b> cubes is added. What happens to the fair share?`, "", `<div class="row">${words(k, ["Up", "Down", "Same"], ["Up", "Down", "Same"].indexOf(ans))}</div>`, `${nv} is ${nv > m ? "more than" : nv < m ? "less than" : "equal to"} ${m}`) }; }
  // f) fair share from a line plot of a few values
  { const c = ctx.one(LP_CTX.filter(x => x.hi - x.lo >= 5), x => `fsf:${x.id}`), [lo, hi] = lpWindow(ctx, c, 5), n = ctx.rng.int(5, 7); let d;
    for (let k = 0; k < 200; k++) { d = meanData(ctx, n, lo, hi, { rep: 3 }); if (Math.max(...range(lo, hi).map(v => psCount(d, v))) <= 3) break; }
    const m = meanOf(d);
    out.f = { q: `Find the fair share (mean) of the data in the line plot: ${lpPlain(d, lo, hi)}`, a: String(m), note: `${psSum(d)} ÷ ${n} = ${m}`, chk: { t: "mean", data: d, expr: `mf:${d.join(",")}` },
      html: k => cellbox(k, `<b>${c.title}</b>: find the fair share (mean).`, `<div class="pspic">${linePlotSVG({ lo, hi, data: d, w: 270, minStack: 1, xh: 11, xs: 11 })}</div>`, `<div class="psrow pss">${nbox(k, String(psSum(d)), "0.6in")} ÷ ${nbox(k, String(n), "0.45in")} = ${nbox(k, String(m), "0.5in")}</div>`) }; }
  return out;
}
register({ code: "5.PS.2.a", strand: "PS", title: "Mean as a Fair Share", levels: ["Level the towers", "Share it equally", "Think about fair shares"], build: buildPS2a });

// ================================================================ 5.PS.2.b  the mean
const meanRow = (k, d) => `<span class="psset">${setTxt(d)}</span><span class="pss">${nbox(k, String(psSum(d)), "0.6in")} ÷ ${nbox(k, String(d.length), "0.45in")} = ${nbox(k, String(meanOf(d)), "0.55in")}</span>`;
function buildPS2b(ctx) {
  const t = "Find the Mean";
  // Level 1: 3 or 4 small numbers
  const L1 = range(1, 8).map(i => { const d = meanData(ctx, i <= 4 ? 3 : 4, 1, i <= 4 ? 12 : 20); return { q: `Find the mean: ${setTxt(d)}`, a: String(meanOf(d)), note: `${d.join(" + ")} = ${psSum(d)}; ${psSum(d)} ÷ ${d.length} = ${meanOf(d)}`, chk: { t: "mean", data: d, expr: `m1:${d.join(",")}` }, d }; });
  recC(ctx, 1, L1);
  const s1 = sheet(ctx, 1, t, "Add, then divide", "Add the numbers. Divide the sum by how many numbers there are. The answer is the mean.",
    k => `<div class="pshd"><span></span><span>sum ÷ how many = mean</span></div><div class="mvrows">${L1.map((it, i) => `<div class="mrow psmr"><span class="qn">${i + 1})</span>${meanRow(k, it.d)}</div>`).join("")}</div>`,
    [`<span>4, 9, 5: 4 + 9 + 5 = 18. There are 3 numbers. 18 ÷ 3 = <b>6</b>. The mean is 6.</span>`, "4, 9, 5: sum 18, 3 numbers, 18 ÷ 3 = 6."], PB);
  // Level 2: 5 to 7 two-digit numbers in a story
  const N = namer(ctx);
  const L2 = range(1, 6).map(i => { const n = i <= 2 ? 5 : i <= 4 ? 6 : 7, c = stCtx(ctx, n, N(), "m2"), d = meanData(ctx, n, Math.max(10, c.lo), Math.max(c.hi, 20));
    return { q: `The ${c.what} were ${setTxt(d)}. What is the mean?`, a: `${meanOf(d)} ${c.u}`, note: `${psSum(d)} ÷ ${n} = ${meanOf(d)}`, chk: { t: "mean", data: d, expr: `m2:${d.join(",")}` }, c, d }; });
  recC(ctx, 2, L2);
  const s2 = sheet(ctx, 2, t, "Two-digit data", "Find the sum. Count the numbers. Divide. Write the unit.",
    k => wpCells(numbered(L2.map(it => cellbox(k, `The ${it.c.what} were:`, `<div class="psdata">${setTxt(it.d)}</div>`, `<div class="psrow pss">Sum ${nbox(k, String(psSum(it.d)), "0.65in")} ÷ ${nbox(k, String(it.d.length), "0.45in")} = ${nbox(k, String(meanOf(it.d)), "0.55in")} ${it.c.u}</div>`, `${psSum(it.d)} ÷ ${it.d.length} = ${meanOf(it.d)}`))), ROWS3),
    [`<span>Points: 12, 18, 15, 20, 10. Sum = 75. 5 numbers. 75 ÷ 5 = <b>15</b> points.</span>`, "12, 18, 15, 20, 10: sum 75, 75 ÷ 5 = 15 points."], PB);
  const L3 = ps2bL3(ctx); recL(ctx, 3, L3, "abcdef");
  const s3 = sheet(ctx, 3, t, "Use the mean", "Read each box. Show your work.",
    k => wpCells([..."abcdef"].map(l => [l, L3[l].html(k)]), ROWS3), [`<span>Mean = sum ÷ how many. To find a missing number: mean × how many = sum, then subtract the numbers you know.</span>`, "Mean = sum ÷ how many. Missing number: mean × how many, minus the known numbers."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
function ps2bL3(ctx) {
  const out = {}, N = namer(ctx);
  { const c = ctx.one(LP_CTX.filter(x => x.hi - x.lo >= 5), x => `mbl:${x.id}`), [lo, hi] = lpWindow(ctx, c, 6), n = ctx.rng.int(6, 8); let d;
    for (let k = 0; k < 200; k++) { d = meanData(ctx, n, lo, hi, { rep: 3 }); if (Math.max(...range(lo, hi).map(v => psCount(d, v))) <= 3) break; }
    out.a = { q: `Find the mean of the line plot data: ${lpPlain(d, lo, hi)}`, a: String(meanOf(d)), note: `${psSum(d)} ÷ ${n} = ${meanOf(d)}`, chk: { t: "mean", data: d, expr: `ba:${d.join(",")}` },
      html: k => cellbox(k, `<b>${c.title}</b>: find the mean.`, `<div class="pspic">${linePlotSVG({ lo, hi, data: d, w: 270, minStack: 1, xh: 11, xs: 11 })}</div>`, `<div class="psrow pss">${nbox(k, String(psSum(d)), "0.6in")} ÷ ${nbox(k, String(n), "0.45in")} = ${nbox(k, String(meanOf(d)), "0.5in")}</div>`) }; }
  { const c = ctx.one(SL_CTX, x => `mbs:${x.id}`), n = ctx.rng.int(4, 6); let d;
    for (let k = 0; k < 300; k++) { d = meanData(ctx, n, c.lo, c.hi, { rep: 2 }); if (slRows(d).length <= 4 && !slRows(d).some(([, l]) => !l.length)) break; d = null; }
    need(d, "stem data with a whole mean");
    out.b = { q: `Find the mean of the stem-and-leaf data: ${slText(d)}`, a: `${meanOf(d)} ${c.u}`, note: `${psSum(d)} ÷ ${n} = ${meanOf(d)}`, chk: { t: "mean", data: d, expr: `bb:${d.join(",")}` },
      html: k => cellbox(k, `<b>${c.title}</b>: find the mean.`, `<div class="psab">${stemTable(d, { keyLine: `<div class="slk">Key: ${slKeyEx(d)}</div>` })}<div class="pssid"><div class="psrow">Mean: ${blank(k, String(meanOf(d)), "xs")}</div>${kstep(k, `${psSum(d)} ÷ ${n} = ${meanOf(d)}`)}</div></div>`) }; }
  { let A, B; for (let k = 0; k < 100; k++) { A = meanData(ctx, 4, 10, 40); B = meanData(ctx, 5, 10, 40); if (meanOf(A) !== meanOf(B)) break; }
    const a1 = N(), b1 = N(), win = meanOf(A) > meanOf(B) ? a1 : b1;
    out.c = { q: `${a1}'s scores: ${setTxt(A)}. ${b1}'s scores: ${setTxt(B)}. Who has the greater mean?`, a: `${win} (${meanOf(A)} and ${meanOf(B)})`, note: "", chk: { t: "meancmp", A, B, expr: `bc:${A.join(",")}:${B.join(",")}` },
      html: k => cellbox(k, `Who has the <b>greater</b> mean score?`, `<div class="psdata"><b>${a1}:</b> ${setTxt(A)}<br><b>${b1}:</b> ${setTxt(B)}</div>`, `<div class="psrow">${a1}: ${blank(k, String(meanOf(A)), "xs")} ${b1}: ${blank(k, String(meanOf(B)), "xs")}</div><div class="row">${words(k, [a1, b1], meanOf(A) > meanOf(B) ? 0 : 1)}</div>`) }; }
  { const n = ctx.rng.int(4, 5), d = meanData(ctx, n, 10, 40), m = meanOf(d), known = d.slice(0, -1), miss = d[n - 1], who = N();
    out.d = { q: `${who} has ${n} test scores. The mean is ${m}. Four of the scores are ${setTxt(known)}. What is the last score?`.replace("Four", n === 4 ? "Three" : "Four"), a: String(miss), note: `${m} × ${n} = ${m * n}; ${m * n} − ${psSum(known)} = ${miss}`, chk: { t: "meanmiss", known, n, m, ans: miss, expr: `bd:${d.join(",")}` },
      html: k => cellbox(k, `${who} has <b>${n}</b> quiz scores. The mean is <b>${m}</b>. ${n === 4 ? "Three" : "Four"} of the scores are ${setTxt(known)}. What is the last score?`, "", `<div class="psrow">Last score: ${blank(k, String(miss), "xs")}</div>`, `${m} × ${n} = ${m * n}; ${m * n} − ${psSum(known)} = ${miss}`) }; }
  { const days = ["Mon", "Tue", "Wed", "Thu", "Fri"], c = ctx.one([["High temperature (°F)", 50, 90, "degrees"], ["Minutes of reading", 10, 50, "minutes"], ["Laps walked", 5, 30, "laps"], ["Birds at the feeder", 5, 30, "birds"], ["Cars in the lot", 10, 40, "cars"], ["Pages read", 10, 60, "pages"]], x => `be:${x[0]}`), d = meanData(ctx, 5, c[1], c[2]);
    out.e = { q: `Find the mean for the week: ${days.map((x, i) => `${x} ${d[i]}`).join(", ")} (${c[0]})`, a: `${meanOf(d)} ${c[3]}`, note: `${psSum(d)} ÷ 5 = ${meanOf(d)}`, chk: { t: "mean", data: d, expr: `be:${d.join(",")}` },
      html: k => cellbox(k, `Find the mean for the week.`, `<table class="psft pssm psw"><tr><th></th>${days.map(x => `<th>${x}</th>`).join("")}</tr><tr><th>${c[0]}</th>${d.map(x => `<td>${x}</td>`).join("")}</tr></table>`, `<div class="psrow">Mean: ${blank(k, String(meanOf(d)), "xs")} ${c[3]}</div>`, `${psSum(d)} ÷ 5 = ${meanOf(d)}`) }; }
  { const sets = []; const target = ctx.rng.int(5, 12);
    for (let k = 0; k < 300 && sets.length < 3; k++) { const d = meanData(ctx, ctx.rng.int(3, 4), 1, 20); const m = meanOf(d); if ((sets.length === 0) === (m === target) && !sets.some(s => meanOf(s) === m)) sets.push(d); }
    need(sets.length === 3, "three sets"); const opts = ctx.rng.shuffle(sets.map(setTxt)), ri = opts.indexOf(setTxt(sets[0]));
    out.f = { q: `Which set has a mean of ${target}? ${opts.join(" | ")}`, a: setTxt(sets[0]), note: "", chk: { t: "meanpick", target, opts, ri, expr: `bf:${opts.join("|")}` },
      html: k => cellbox(k, `Which set of numbers has a mean of <b>${target}</b>? Circle it.`, `<div class="mc1 mcsm psmc">${choices(k, opts, ri, "")}</div>`, "", `${setTxt(sets[0])}: ${psSum(sets[0])} ÷ ${sets[0].length} = ${target}`) }; }
  return out;
}
register({ code: "5.PS.2.b", strand: "PS", title: "Find the Mean", levels: ["Add, then divide", "Two-digit data", "Use the mean"], build: buildPS2b });

// ================================================================ 5.PS.2.c  the median
function buildPS2c(ctx) {
  const t = "Find the Median";
  // Level 1: 5 or 7 numbers (the first two rows already in order)
  const L1 = range(1, 8).map(i => { const n = i <= 4 ? 5 : 7; let d = medData(ctx, n, 1, 30); if (i <= 2) d = sorted(d);
    return { q: `Find the median: ${setTxt(d)}`, a: String(medianOf(d)), note: `in order: ${setTxt(sorted(d))}`, chk: { t: "median", data: d, expr: `c1:${d.join(",")}` }, d }; });
  recC(ctx, 1, L1);
  const s1 = sheet(ctx, 1, t, "Odd number of values", "Write the numbers in order from least to greatest. Cross out one number from each end until one is left in the middle. That is the median.",
    k => `<div class="mvrows">${L1.map((it, i) => `<div class="psmd"><div class="psrow"><span class="qn">${i + 1})</span><span class="psset">${setTxt(it.d)}</span>${i < 2 ? `<span class="small">(already in order)</span>` : ""}</div><div class="psrow psind">In order: ${blank(k, setTxt(sorted(it.d)), "xl psol")} Median: ${blank(k, String(medianOf(it.d)), "xs")}</div></div>`).join("")}</div>`,
    [`<span>9, 2, 6, 4, 7 → in order: 2, 4, <b>6</b>, 7, 9. The median is <b>6</b>.</span>`, "9, 2, 6, 4, 7 in order is 2, 4, 6, 7, 9; the median is 6."], PB);
  // Level 2: even counts (whole-number medians) and longer odd lists, in stories
  const N = namer(ctx);
  const L2 = range(1, 6).map(i => { const n = [4, 4, 6, 6, 8, 9][i - 1], c = stCtx(ctx, n, N(), "c2"), d = medData(ctx, n, c.lo, c.hi), s = sorted(d), md = medianOf(d);
    const step = n % 2 ? `middle: ${s[(n - 1) / 2]}` : `middle two: ${s[n / 2 - 1]} and ${s[n / 2]}; (${s[n / 2 - 1]} + ${s[n / 2]}) ÷ 2 = ${md}`;
    return { q: `The ${c.what} were ${setTxt(d)}. What is the median?`, a: `${md} ${c.u}`, note: step, chk: { t: "median", data: d, expr: `c2:${d.join(",")}` }, c, d, s, md, step }; });
  recC(ctx, 2, L2);
  const s2 = sheet(ctx, 2, t, "Even and odd counts", "Put the numbers in order. With an even number of values, there are two middle numbers: add them and divide by 2.",
    k => wpCells(numbered(L2.map(it => cellbox(k, `The ${it.c.what} were:`, `<div class="psdata">${setTxt(it.d)}</div>`, `<div class="psrow">In order:</div>${k ? `<div class="ks">${setTxt(it.s)}</div>` : wline(k)}<div class="psrow">Median: ${blank(k, String(it.md), "xs")} ${it.c.u}</div>`, it.step))), ROWS3),
    [`<span>8, 4, 10, 3 → 3, <b>4</b>, <b>8</b>, 10. Two middle numbers: 4 and 8. (4 + 8) ÷ 2 = <b>6</b>. The median is 6.</span>`, "8, 4, 10, 3 in order is 3, 4, 8, 10: two middle numbers 4 and 8; (4 + 8) ÷ 2 = 6."], PB);
  const L3 = ps2cL3(ctx); recL(ctx, 3, L3, "abcdef");
  const s3 = sheet(ctx, 3, t, "Use the median", "Read each box. Order the data first. Show your work.",
    k => wpCells([..."abcdef"].map(l => [l, L3[l].html(k)]), ROWS3), [`<span>A line plot and a stem-and-leaf plot already show the data in order. Count to the middle.</span>`, "Line plots and stem-and-leaf plots show the data in order: count to the middle."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
function ps2cL3(ctx) {
  const out = {}, N = namer(ctx);
  { const c = ctx.one(LP_CTX.filter(x => x.hi - x.lo >= 5), x => `cl:${x.id}`), [lo, hi] = lpWindow(ctx, c, 6); let d;
    for (let k = 0; k < 200; k++) { d = lpData(ctx, lo, hi, 2 * ctx.rng.int(4, 5) + 1, { maxStack: 4, minVals: 4 }); break; }
    out.a = { q: `Find the median of the line plot data: ${lpPlain(d, lo, hi)}`, a: String(medianOf(d)), note: `${d.length} values; the middle one is number ${(d.length + 1) / 2}`, chk: { t: "median", data: d, expr: `ca:${d.join(",")}` },
      html: k => cellbox(k, `<b>${c.title}</b>: find the median.`, `<div class="pspic">${linePlotSVG({ lo, hi, data: d, w: 270, minStack: 1, xh: 11, xs: 11 })}</div>`, `<div class="psrow">Median: ${blank(k, String(medianOf(d)), "xs")}</div>`, `${d.length} values; count to value number ${(d.length + 1) / 2}`) }; }
  { const c = ctx.one(SL_CTX, x => `cs:${x.id}`), d = slData(ctx, c.lo, c.hi, 2 * ctx.rng.int(4, 5) + 1, { maxLeaf: 4, minStems: 3, maxStems: 4 });
    out.b = { q: `Find the median of the stem-and-leaf data: ${slText(d)}`, a: `${medianOf(d)} ${c.u}`, note: `${d.length} values; the middle one is number ${(d.length + 1) / 2}`, chk: { t: "median", data: d, expr: `cb:${d.join(",")}` },
      html: k => cellbox(k, `<b>${c.title}</b>: find the median.`, `<div class="psab">${stemTable(d, { keyLine: `<div class="slk">Key: ${slKeyEx(d)}</div>` })}<div class="pssid"><div class="psrow">Median: ${blank(k, String(medianOf(d)), "xs")}</div>${kstep(k, `value number ${(d.length + 1) / 2} of ${d.length}`)}</div></div>`) }; }
  { let d, nv; for (let k = 0; k < 200; k++) { d = medData(ctx, 5, 2, 30); nv = ctx.rng.int(2, 30); const e = d.concat([nv]); if (Number.isInteger(medianOf(e)) && medianOf(e) !== medianOf(d) && !d.includes(nv)) break; }
    const e = d.concat([nv]);
    out.c = { q: `The median of ${setTxt(d)} is ${medianOf(d)}. The number ${nv} is added. What is the new median?`, a: String(medianOf(e)), note: `in order: ${setTxt(sorted(e))}`, chk: { t: "median", data: e, expr: `cc:${e.join(",")}` },
      html: k => cellbox(k, `The median of <b>${setTxt(d)}</b> is ${medianOf(d)}. The number <b>${nv}</b> is added. What is the new median?`, "", `<div class="psrow">New median: ${blank(k, String(medianOf(e)), "xs")}</div>`, `in order: ${setTxt(sorted(e))}`) }; }
  { let d; for (let k = 0; k < 300; k++) { d = meanData(ctx, 5, 1, 30); if (meanOf(d) !== medianOf(d)) break; }
    const mn = meanOf(d), md = medianOf(d), big = mn > md ? "mean" : "median";
    out.d = { q: `For ${setTxt(d)}, find the mean and the median. Which is greater?`, a: `mean ${mn}, median ${md}; the ${big}`, note: "", chk: { t: "meanmed", data: d, expr: `cd:${d.join(",")}` },
      html: k => cellbox(k, `For <b>${setTxt(d)}</b>, find the mean and the median. Which is greater?`, "", `<div class="psrow">Mean: ${blank(k, String(mn), "xs")} Median: ${blank(k, String(md), "xs")}</div><div class="row">${words(k, ["Mean", "Median"], mn > md ? 0 : 1)}</div>`) }; }
  { const d = medData(ctx, 5, 2, 30), who = N(), wrong = d[2];
    need(wrong !== medianOf(d), "a wrong middle");
    out.e = { q: `${who} says the median of ${setTxt(d)} is ${wrong} because it is in the middle of the list. What is the mistake? What is the median?`, a: `The numbers were not in order; ${medianOf(d)}`, note: `in order: ${setTxt(sorted(d))}`, chk: { t: "median", data: d, expr: `ce:${d.join(",")}` },
      html: k => cellbox(k, `${who} says the median of <b>${setTxt(d)}</b> is <b>${wrong}</b>, because it is in the middle of the list. What is the mistake?`, "", `${wline(k)}<div class="psrow">Median: ${blank(k, String(medianOf(d)), "xs")}</div>`, `Order first: ${setTxt(sorted(d))}`) }; }
  { const n = ctx.rng.pick([6, 8]), c = stCtx(ctx, n, N(), "cf"), d = medData(ctx, n, c.lo, c.hi), s = sorted(d), md = medianOf(d);
    out.f = { q: `The ${c.what} were ${setTxt(d)}. What is the median?`, a: `${md} ${c.u}`, note: `(${s[n / 2 - 1]} + ${s[n / 2]}) ÷ 2 = ${md}`, chk: { t: "median", data: d, expr: `cf:${d.join(",")}` },
      html: k => cellbox(k, `The ${c.what} were <b>${setTxt(d)}</b>. What is the median?`, "", `<div class="psrow">Median: ${blank(k, String(md), "xs")} ${c.u}</div>`, `${setTxt(s)}; (${s[n / 2 - 1]} + ${s[n / 2]}) ÷ 2 = ${md}`) }; }
  return out;
}
register({ code: "5.PS.2.c", strand: "PS", title: "Find the Median", levels: ["Odd number of values", "Even and odd counts", "Use the median"], build: buildPS2c });

// ================================================================ 5.PS.2.d  the mode
function buildPS2d(ctx) {
  const t = "Find the Mode";
  // Level 1: one mode
  const L1 = range(1, 8).map(i => { const d = modeData(ctx, i <= 4 ? 6 : 8, 1, i <= 4 ? 12 : 25, "one"); return { q: `Find the mode: ${setTxt(d)}`, a: String(modeOf(d)[0]), note: `${modeOf(d)[0]} is there ${psCount(d, modeOf(d)[0])} times`, chk: { t: "mode", data: d, expr: `d1:${d.join(",")}` }, d }; });
  recC(ctx, 1, L1);
  const s1 = sheet(ctx, 1, t, "One mode", "The mode is the number that shows up most often. Circle the numbers that match. Write the mode.",
    k => `<div class="mvrows">${L1.map((it, i) => `<div class="mrow"><span class="qn">${i + 1})</span><span class="mt psset">${setTxt(it.d)}</span>Mode: ${blank(k, String(modeOf(it.d)[0]), "xs")}</div>`).join("")}</div>`,
    [`<span>4, 7, 2, 7, 9, 7 → 7 shows up 3 times. The mode is <b>7</b>.</span>`, "4, 7, 2, 7, 9, 7: 7 shows up 3 times, so the mode is 7."], PB);
  // Level 2: one mode, two modes, or no mode; then word data
  const kinds = ctx.rng.shuffle(["one", "one", "two", "two", "none"]);
  const L2 = kinds.map(kind => { const d = modeData(ctx, ctx.rng.int(6, 8), 1, 40, kind), w = modeWord(d), lab = kind === "none" ? "No mode" : kind === "one" ? "One mode" : "Two modes";
    return { q: `One mode, two modes, or no mode? ${setTxt(d)}`, a: kind === "none" ? "No mode" : `${lab}: ${w}`, note: "", chk: { t: "mode", data: d, expr: `d2:${d.join(",")}` }, d, kind, w, lab }; });
  const cs = ctx.one(CAT_SETS, x => `d2c:${x[0]}`), cc = tallyCounts(ctx, 4, ctx.rng.int(12, 16), 7), cm = cs[1][cc.indexOf(Math.max(...cc))];
  L2.push({ q: `Favorite ${cs[0].replace("favorite ", "")} votes: ${cs[1].map((x, i) => `${x} ${cc[i]}`).join(", ")}. What is the mode?`, a: cm, note: "the answer with the most votes", chk: { t: "catmode", labs: cs[1], counts: cc, expr: `d2c:${cc.join(",")}` }, cat: true });
  recC(ctx, 2, L2);
  const s2 = sheet(ctx, 2, t, "One, two, or none", "Circle how many modes. Then write the mode or modes. If no number repeats, write \"none\".",
    k => wpCells(numbered(L2.map(it => it.cat ? cellbox(k, `A class voted for a <b>${cs[0]}</b>. What is the mode?`, `<table class="psft pssm psw"><tr>${cs[1].map(x => `<th>${x}</th>`).join("")}</tr><tr>${cc.map(x => `<td>${x}</td>`).join("")}</tr></table>`, `<div class="psrow">Mode: ${blank(k, cm, "s")}</div>`, "the answer with the most votes") :
      cellbox(k, `<div class="psdata">${setTxt(it.d)}</div>`, `<div class="row ps3w">${words(k, ["One mode", "Two modes", "No mode"], ["one", "two", "none"].indexOf(it.kind))}</div>`, `<div class="psrow">Mode: ${blank(k, it.kind === "none" ? "none" : it.w, "m")}</div>`))), ROWS3),
    [exParts([["One", "3, 5, 5, 8 → 5"], ["Two", "2, 2, 6, 9, 9 → 2 and 9"], ["None", "1, 4, 6, 7 → none"]]), "3, 5, 5, 8: mode 5. 2, 2, 6, 9, 9: modes 2 and 9. 1, 4, 6, 7: no mode."], PB);
  const L3 = ps2dL3(ctx); recL(ctx, 3, L3, "abcdef");
  const s3 = sheet(ctx, 3, t, "Use the mode", "Read each box. Show your work.",
    k => wpCells([..."abcdef"].map(l => [l, L3[l].html(k)]), ROWS3), [`<span>On a line plot, the mode is the number with the tallest stack of X's.</span>`, "On a line plot, the mode has the tallest stack of X's."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
function ps2dL3(ctx) {
  const out = {};
  { const c = ctx.one(LP_CTX.filter(x => x.hi - x.lo >= 5), x => `dl:${x.id}`), [lo, hi] = lpWindow(ctx, c, 6), d = lpData(ctx, lo, hi, ctx.rng.int(9, 12), { maxStack: 5, minVals: 4 });
    out.a = { q: `Find the mode of the line plot data: ${lpPlain(d, lo, hi)}`, a: String(modeOf(d)[0]), note: "the tallest stack", chk: { t: "mode", data: d, expr: `da:${d.join(",")}` },
      html: k => cellbox(k, `<b>${c.title}</b>: find the mode.`, `<div class="pspic">${linePlotSVG({ lo, hi, data: d, w: 270, minStack: 1, xh: 11, xs: 11 })}</div>`, `<div class="psrow">Mode: ${blank(k, String(modeOf(d)[0]), "xs")}</div>`, "the tallest stack of X's") }; }
  { const c = ctx.one(SL_CTX, x => `ds:${x.id}`); let d;
    for (let k = 0; k < 300; k++) { d = slData(ctx, c.lo, c.hi, ctx.rng.int(8, 10), { maxLeaf: 4, minStems: 3, maxStems: 4 }); const md = modeOf(d); if (md.length === 1 && psCount(d, md[0]) >= 2) break; d = null; }
    need(d, "stem data with one mode");
    out.b = { q: `Find the mode of the stem-and-leaf data: ${slText(d)}`, a: `${modeOf(d)[0]} ${c.u}`, note: "the same leaf twice on one stem", chk: { t: "mode", data: d, expr: `db:${d.join(",")}` },
      html: k => cellbox(k, `<b>${c.title}</b>: find the mode.`, `<div class="psab">${stemTable(d, { keyLine: `<div class="slk">Key: ${slKeyEx(d)}</div>` })}<div class="pssid"><div class="psrow">Mode: ${blank(k, String(modeOf(d)[0]), "xs")}</div>${k ? `<div class="ks">the same leaf twice on one stem</div>` : ""}</div></div>`) }; }
  { const cs = ctx.one(CAT_SETS, x => `dc:${x[0]}`), d = ctx.rng.shuffle(tallyCounts(ctx, 4, ctx.rng.int(10, 12), 5).flatMap((k, i) => Array(k).fill(cs[1][i]))), cm = cs[1].find(x => psCount(d, x) === Math.max(...cs[1].map(y => psCount(d, y))));
    out.c = { q: `What is the mode of these answers? ${setTxt(d)}`, a: cm, note: "", chk: { t: "catmode", labs: cs[1], counts: cs[1].map(x => psCount(d, x)), expr: `dc:${d.join(",")}` },
      html: k => cellbox(k, `Students named their <b>${cs[0]}</b>. What is the mode?`, `<div class="psdata">${setTxt(d)}</div>`, `<div class="psrow">Mode: ${blank(k, cm, "s")}</div>`) }; }
  { const d = modeData(ctx, 5, 1, 20, "none"), add = ctx.rng.pick(d), e = d.concat([add]);
    out.d = { q: `${setTxt(d)} has no mode. Which one number could you add to make the mode ${add}?`, a: String(add), note: "", chk: { t: "mode", data: e, expr: `dd:${e.join(",")}` },
      html: k => cellbox(k, `<b>${setTxt(d)}</b> has no mode. Add one number so that the mode is <b>${add}</b>.`, "", `<div class="psrow">Add: ${blank(k, String(add), "xs")}</div>`, `then ${add} shows up twice`) }; }
  { const sets = ["none", "one", "two"].map(kind => modeData(ctx, 6, 1, 30, kind)), opts = ctx.rng.shuffle(sets.map(setTxt)), ri = opts.indexOf(setTxt(sets[0]));
    out.e = { q: `Which set has no mode? ${opts.join(" | ")}`, a: setTxt(sets[0]), note: "", chk: { t: "nomode", sets: opts.map(o => o.split(", ").map(Number)), ri, expr: `de:${opts.join("|")}` },
      html: k => cellbox(k, `Which set has <b>no mode</b>? Circle it.`, `<div class="mc1 mcsm psmc">${choices(k, opts, ri, "")}</div>`, "", "no number shows up more than once") }; }
  { let d; for (let k = 0; k < 300; k++) { d = meanData(ctx, 5, 1, 20, { rep: 2 }); const md = modeOf(d); if (md.length === 1 && psCount(d, md[0]) === 2) break; d = null; }
    need(d, "mean, median, mode set");
    out.f = { q: `For ${setTxt(d)}, find the mean, the median, and the mode.`, a: `mean ${meanOf(d)}, median ${medianOf(d)}, mode ${modeOf(d)[0]}`, note: `in order: ${setTxt(sorted(d))}`, chk: { t: "mmm", data: d, expr: `df:${d.join(",")}` },
      html: k => cellbox(k, `For <b>${setTxt(d)}</b>, find all three.`, "", qtab([["Mean:", blank(k, String(meanOf(d)), "xs")], ["Median:", blank(k, String(medianOf(d)), "xs")], ["Mode:", blank(k, String(modeOf(d)[0]), "xs")]]).replace('class="psqt"', 'class="psqt psqn"'), `in order: ${setTxt(sorted(d))}`) }; }
  return out;
}
register({ code: "5.PS.2.d", strand: "PS", title: "Find the Mode", levels: ["One mode", "One, two, or none", "Use the mode"], build: buildPS2d });

// ================================================================ 5.PS.2.e  the range
function rangeData(ctx, n, lo, hi) { for (let k = 0; k < 200; k++) { const d = range(1, n).map(() => ctx.rng.int(lo, hi)); if (new Set(d).size >= n - 1 && rangeOf(d) >= 3) return d; } need(false, "range data"); }
function buildPS2e(ctx) {
  const t = "Find the Range";
  const L1 = range(1, 8).map(i => { const d = rangeData(ctx, i <= 4 ? 5 : 6, 1, i <= 4 ? 20 : 40); if (i <= 2) d.sort((a, b) => a - b);
    return { q: `Find the range: ${setTxt(d)}`, a: String(rangeOf(d)), note: `${Math.max(...d)} − ${Math.min(...d)} = ${rangeOf(d)}`, chk: { t: "range", data: d, expr: `e1:${d.join(",")}` }, d }; });
  recC(ctx, 1, L1);
  const s1 = sheet(ctx, 1, t, "Greatest minus least", "Find the greatest number and the least number. Subtract. The answer is the range.",
    k => `<div class="pshd"><span></span><span>greatest − least = range</span></div><div class="mvrows">${L1.map((it, i) => `<div class="mrow psmr"><span class="qn">${i + 1})</span><span class="psset">${setTxt(it.d)}</span><span class="pss">${nbox(k, String(Math.max(...it.d)), "0.55in")} − ${nbox(k, String(Math.min(...it.d)), "0.55in")} = ${nbox(k, String(rangeOf(it.d)), "0.55in")}</span></div>`).join("")}</div>`,
    [`<span>6, 14, 3, 9, 11 → greatest 14, least 3. 14 − 3 = <b>11</b>. The range is 11.</span>`, "6, 14, 3, 9, 11: 14 − 3 = 11."], PB);
  const N = namer(ctx);
  const L2 = range(1, 6).map(i => { const n = ctx.rng.int(5, 8), c = stCtx(ctx, n, N(), "e2"), d = rangeData(ctx, n, Math.max(c.lo, 10), Math.max(c.hi, 25));
    return { q: `The ${c.what} were ${setTxt(d)}. What is the range?`, a: `${rangeOf(d)} ${c.u}`, note: `${Math.max(...d)} − ${Math.min(...d)} = ${rangeOf(d)}`, chk: { t: "range", data: d, expr: `e2:${d.join(",")}` }, c, d }; });
  recC(ctx, 2, L2);
  const s2 = sheet(ctx, 2, t, "Range in a story", "Circle the greatest number. Box the least number. Subtract. Write the unit.",
    k => wpCells(numbered(L2.map(it => cellbox(k, `The ${it.c.what} were:`, `<div class="psdata">${setTxt(it.d)}</div>`, `<div class="psrow pss">${nbox(k, String(Math.max(...it.d)), "0.55in")} − ${nbox(k, String(Math.min(...it.d)), "0.55in")} = ${nbox(k, String(rangeOf(it.d)), "0.55in")} ${it.c.u}</div>`))), ROWS3),
    [`<span>Laps: 18, 25, 12, 30, 21 → 30 − 12 = <b>18</b> laps.</span>`, "Laps 18, 25, 12, 30, 21: 30 − 12 = 18 laps."], PB);
  const L3 = ps2eL3(ctx); recL(ctx, 3, L3, "abcdef");
  const s3 = sheet(ctx, 3, t, "Use the range", "Read each box. Show your work.",
    k => wpCells([..."abcdef"].map(l => [l, L3[l].html(k)]), ROWS3), [`<span>A bigger range means the data are more spread out.</span>`, "A bigger range means the data are more spread out."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
function ps2eL3(ctx) {
  const out = {}, N = namer(ctx);
  { const c = ctx.one(LP_CTX.filter(x => x.hi - x.lo >= 6), x => `el:${x.id}`), [lo, hi] = lpWindow(ctx, c, 8), d = lpData(ctx, lo, hi, ctx.rng.int(9, 12), { maxStack: 4, minVals: 5 });
    out.a = { q: `Find the range of the line plot data: ${lpPlain(d, lo, hi)}`, a: String(rangeOf(d)), note: `${Math.max(...d)} − ${Math.min(...d)} = ${rangeOf(d)}`, chk: { t: "range", data: d, expr: `ea:${d.join(",")}` },
      html: k => cellbox(k, `<b>${c.title}</b>: find the range.`, `<div class="pspic">${linePlotSVG({ lo, hi, data: d, w: 280, minStack: 1, xh: 11, xs: 11 })}</div>`, `<div class="psrow">Range: ${blank(k, String(rangeOf(d)), "xs")}</div>`, `${Math.max(...d)} − ${Math.min(...d)} = ${rangeOf(d)}`) }; }
  { const c = ctx.one(SL_CTX, x => `es:${x.id}`), d = slData(ctx, c.lo, c.hi, ctx.rng.int(8, 10), { maxLeaf: 4, minStems: 3, maxStems: 4 });
    out.b = { q: `Find the range of the stem-and-leaf data: ${slText(d)}`, a: `${rangeOf(d)} ${c.u}`, note: `${Math.max(...d)} − ${Math.min(...d)} = ${rangeOf(d)}`, chk: { t: "range", data: d, expr: `eb:${d.join(",")}` },
      html: k => cellbox(k, `<b>${c.title}</b>: find the range.`, `<div class="psab">${stemTable(d, { keyLine: `<div class="slk">Key: ${slKeyEx(d)}</div>` })}<div class="pssid"><div class="psrow">Range: ${blank(k, String(rangeOf(d)), "xs")}</div>${kstep(k, `${Math.max(...d)} − ${Math.min(...d)} = ${rangeOf(d)}`)}</div></div>`) }; }
  { let A, B; for (let k = 0; k < 100; k++) { A = rangeData(ctx, 5, 20, 80); B = rangeData(ctx, 5, 20, 80); if (rangeOf(A) !== rangeOf(B)) break; }
    const ta = ctx.rng.pick(["Tigers", "Hawks", "Lions", "Bears"]), tb = ctx.rng.pick(["Sharks", "Eagles", "Wolves", "Foxes"]), more = rangeOf(A) > rangeOf(B) ? ta : tb;
    out.c = { q: `The ${ta} scored ${setTxt(A)}. The ${tb} scored ${setTxt(B)}. Whose scores are more spread out?`, a: `the ${more} (ranges ${rangeOf(A)} and ${rangeOf(B)})`, note: "", chk: { t: "rangecmp", A, B, expr: `ec:${A.join(",")}:${B.join(",")}` },
      html: k => cellbox(k, `Whose scores are <b>more spread out</b>? Find each range.`, `<div class="psdata"><b>${ta}:</b> ${setTxt(A)}<br><b>${tb}:</b> ${setTxt(B)}</div>`, `<div class="psrow">${ta}: ${blank(k, String(rangeOf(A)), "xs")} ${tb}: ${blank(k, String(rangeOf(B)), "xs")}</div><div class="row">${words(k, [ta, tb], rangeOf(A) > rangeOf(B) ? 0 : 1)}</div>`) }; }
  { const lo = ctx.rng.int(20, 50), r = ctx.rng.int(12, 40), c = ctx.one([["test scores", "points"], ["heights of the plants", "centimeters"], ["weights of the dogs", "pounds"], ["ages at the picnic", "years"]], x => `ed:${x[0]}`);
    out.d = { q: `The range of the ${c[0]} is ${r} ${c[1]}. The least is ${lo} ${c[1]}. What is the greatest?`, a: `${lo + r} ${c[1]}`, note: `${lo} + ${r} = ${lo + r}`, chk: { t: "rangemiss", lo, r, ans: lo + r, expr: `ed:${lo}:${r}` },
      html: k => cellbox(k, `The range of the ${c[0]} is <b>${r}</b> ${c[1]}. The least is <b>${lo}</b> ${c[1]}. What is the greatest?`, "", `<div class="psrow">${blank(k, String(lo + r), "xs")} ${c[1]}</div>`, `${lo} + ${r} = ${lo + r}`) }; }
  { const d = rangeData(ctx, 5, 10, 40), kind = ctx.rng.pick(["bigger", "same"]), mx = Math.max(...d), mn = Math.min(...d);
    const nv = kind === "same" ? ctx.rng.int(mn + 1, mx - 1) : ctx.rng.pick([mx + ctx.rng.int(2, 9), Math.max(0, mn - ctx.rng.int(2, 9))]), e = d.concat([nv]);
    const ans = rangeOf(e) > rangeOf(d) ? "Bigger" : "The same";
    out.e = { q: `The range of ${setTxt(d)} is ${rangeOf(d)}. The number ${nv} is added. Does the range get bigger or stay the same?`, a: `${ans}; ${rangeOf(e)}`, note: "", chk: { t: "rangeadd", data: d, nv, ans, expr: `ee:${d.join(",")}:${nv}` },
      html: k => cellbox(k, `The range of <b>${setTxt(d)}</b> is ${rangeOf(d)}. The number <b>${nv}</b> is added. What happens to the range?`, "", `<div class="row">${words(k, ["Bigger", "The same"], ans === "Bigger" ? 0 : 1)}</div><div class="psrow">New range: ${blank(k, String(rangeOf(e)), "xs")}</div>`) }; }
  { const days = ctx.rng.int(5, 7), d = rangeData(ctx, days, 35, 92), city = ctx.rng.pick(["Norfolk", "Roanoke", "Richmond", "Winchester", "Lynchburg", "Harrisonburg"]);
    out.f = { q: `High temperatures in ${city} for ${days} days: ${setTxt(d)}. What is the range?`, a: `${rangeOf(d)} degrees`, note: `${Math.max(...d)} − ${Math.min(...d)} = ${rangeOf(d)}`, chk: { t: "range", data: d, expr: `ef:${d.join(",")}` },
      html: k => cellbox(k, `High temperatures in ${city} for ${days} days (°F):`, `<div class="psdata">${setTxt(d)}</div>`, `<div class="psrow">Range: ${blank(k, String(rangeOf(d)), "xs")} degrees</div>`, `${Math.max(...d)} − ${Math.min(...d)} = ${rangeOf(d)}`) }; }
  return out;
}
register({ code: "5.PS.2.e", strand: "PS", title: "Find the Range", levels: ["Greatest minus least", "Range in a story", "Use the range"], build: buildPS2e });

// ================================================================ 5.PS.2  review
function buildPS2(ctx) {
  const t = "Mean, Median, Mode, Range";
  const h = fairTowers(ctx, 3, 7), d1 = meanData(ctx, 3, 1, 15), d2 = medData(ctx, 5, 1, 25), d3 = modeData(ctx, 6, 1, 20, "one"), d4 = rangeData(ctx, 5, 1, 30), d5 = medData(ctx, 4, 2, 30);
  const items1 = [
    { q: `Level the towers: ${setTxt(h)}`, a: String(meanOf(h)), note: "", chk: { t: "mean", data: h, expr: `r1t:${h.join(",")}` }, html: k => cellbox(k, `Level the towers. How many cubes in each?`, `<span class="svgwrap">${towersSVG(h, { level: k ? meanOf(h) : null, labels: h, s: 13 })}</span>`, `<div class="psrow">Each: ${blank(k, String(meanOf(h)), "xs")}</div>`) },
    { q: `Mean of ${setTxt(d1)}`, a: String(meanOf(d1)), note: "", chk: { t: "mean", data: d1, expr: `r1m:${d1.join(",")}` }, html: k => cellbox(k, `Find the <b>mean</b>.<div class="psdata">${setTxt(d1)}</div>`, "", `<div class="psrow pss">${nbox(k, String(psSum(d1)), "0.55in")} ÷ ${nbox(k, "3", "0.45in")} = ${nbox(k, String(meanOf(d1)), "0.5in")}</div>`) },
    { q: `Median of ${setTxt(d2)}`, a: String(medianOf(d2)), note: "", chk: { t: "median", data: d2, expr: `r1d:${d2.join(",")}` }, html: k => cellbox(k, `Find the <b>median</b>.<div class="psdata">${setTxt(d2)}</div>`, "", `<div class="psrow">In order:</div>${k ? `<div class="ks">${setTxt(sorted(d2))}</div>` : wline(k)}<div class="psrow">Median: ${blank(k, String(medianOf(d2)), "xs")}</div>`) },
    { q: `Mode of ${setTxt(d3)}`, a: String(modeOf(d3)[0]), note: "", chk: { t: "mode", data: d3, expr: `r1o:${d3.join(",")}` }, html: k => cellbox(k, `Find the <b>mode</b>.<div class="psdata">${setTxt(d3)}</div>`, "", `<div class="psrow">Mode: ${blank(k, String(modeOf(d3)[0]), "xs")}</div>`) },
    { q: `Range of ${setTxt(d4)}`, a: String(rangeOf(d4)), note: "", chk: { t: "range", data: d4, expr: `r1r:${d4.join(",")}` }, html: k => cellbox(k, `Find the <b>range</b>.<div class="psdata">${setTxt(d4)}</div>`, "", `<div class="psrow pss">${nbox(k, String(Math.max(...d4)), "0.5in")} − ${nbox(k, String(Math.min(...d4)), "0.5in")} = ${nbox(k, String(rangeOf(d4)), "0.5in")}</div>`) },
    { q: `Median of ${setTxt(d5)} (four numbers)`, a: String(medianOf(d5)), note: "", chk: { t: "median", data: d5, expr: `r1e:${d5.join(",")}` }, html: k => cellbox(k, `Find the <b>median</b> of 4 numbers.<div class="psdata">${setTxt(d5)}</div>`, "", `<div class="psrow">Median: ${blank(k, String(medianOf(d5)), "xs")}</div>`, `middle two: ${sorted(d5)[1]} and ${sorted(d5)[2]}`) },
  ];
  recC(ctx, 1, items1);
  const s1 = sheet(ctx, 1, t, "Mixed review", "Read the direction in each box.",
    k => wpCells(numbered(items1.map(it => it.html(k))), ROWS3), [exParts([["Mean", "sum ÷ how many"], ["Median", "middle in order"], ["Mode", "most often"], ["Range", "greatest − least"]]), "Mean: sum ÷ how many. Median: the middle in order. Mode: most often. Range: greatest − least."], PB);
  const A = ps2aL3(ctx), B = ps2bL3(ctx), C = ps2cL3(ctx), D = ps2dL3(ctx), E = ps2eL3(ctx);
  const items2 = [A.b, B.a, C.a, D.a, E.a, D.f];
  recC(ctx, 2, items2);
  const s2 = sheet(ctx, 2, t, "Mixed review", "Read the direction in each box. Show your thinking.",
    k => wpCells(numbered(items2.map(it => it.html(k))), ROWS3), [exParts([["Line plot", "the data are already in order"], ["Mode", "the tallest stack"]]), "On a line plot the data are already in order; the mode is the tallest stack."], PB);
  const A3 = ps2aL3(ctx), B3 = ps2bL3(ctx), C3 = ps2cL3(ctx), D3 = ps2dL3(ctx), E3 = ps2eL3(ctx);
  const L3 = { a: A3.a, b: B3.d, c: C3.e, d: C3.f, e: E3.c, f: D3.e };
  recL(ctx, 3, L3, "abcdef");
  const s3 = sheet(ctx, 3, t, "Mixed review", "Read each box. Show your work or explain.",
    k => wpCells([..."abcdef"].map(l => [l, L3[l].html(k)]), ROWS3), [`<span>Missing number: mean × how many = sum. Median: put the numbers in order first.</span>`, "Missing number: mean × how many = sum. Median: order first."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "5.PS.2", strand: "PS", title: "Mean, Median, Mode, Range", levels: ["Mixed review", "Mixed review", "Mixed review"], parent: ["5.PS.2.a", "5.PS.2.b", "5.PS.2.c", "5.PS.2.d", "5.PS.2.e"], build: buildPS2 });

// ============================================================================================
// ps3.js — 5.PS.3, probability (codes 61–63):
//   a sample spaces (list, tree diagram, chart) of 24 or fewer equally likely outcomes, and probability;
//   b the Fundamental (Basic) Counting Principle.
// Our limits: every sample space has 24 or fewer outcomes; probability is written as a fraction
// (favorable outcomes over all outcomes), not simplified; counting stories stay at 24 or fewer on
// Levels 1 and 2 and 36 or fewer on Level 3.
// ============================================================================================
// one-event objects: each outcome is equally likely
const COLORS = ["red", "blue", "green", "yellow", "orange", "purple", "pink", "white"];
const VOWELS = new Set([..."AEIOU"]);
/** One event: a spinner with equal parts, a number cube, letter cards, number cards, or a coin. */
function oneEvent(ctx, kind) {
  if (kind === "spinC") { const n = ctx.rng.int(3, 6); return { kind, labs: ctx.rng.shuffle(COLORS).slice(0, n), name: `a spinner with ${n} equal parts` }; }
  if (kind === "spinN") { const n = ctx.rng.int(4, 8); return { kind, labs: range(1, n).map(String), name: `a spinner with ${n} equal parts` }; }
  if (kind === "cube") return { kind, labs: range(1, 6).map(String), name: "a number cube" };
  if (kind === "cardsL") { const w = ctx.one(["MATH", "PLANT", "CLOUD", "SHIRT", "BREAD", "TRAIN", "QUIET", "STORM", "FRUIT", "MOUSE", "PIANO", "RADIO", "TIGER", "OCEAN", "BEACH", "SNAIL", "GRAPE", "HOUSE", "CANDY", "PARTY"], x => `w:${x}`);
    return { kind, labs: [...w], name: `${w.length} letter cards`, word: w }; }
  if (kind === "cardsN") { const n = ctx.rng.int(5, 7), start = ctx.rng.int(1, 12); return { kind, labs: range(start, start + n - 1).map(String), name: `${n} number cards` }; }
  return { kind: "coin", labs: ["heads", "tails"], name: "a coin" };
}
/** Events: one outcome, or a group of outcomes described in words. Returns { text, fav }. */
function eventsFor(ctx, ev) {
  const L = ev.labs, out = [];
  L.forEach(v => out.push({ text: ev.kind === "coin" ? v : ev.kind.startsWith("cards") ? `the card ${v}` : ev.kind === "cube" ? `rolling a ${v}` : `landing on ${v}`, e: { k: "one", v } }));
  if (/spinN|cube|cardsN/.test(ev.kind)) {
    out.push({ text: "an even number", e: { k: "even" } }, { text: "an odd number", e: { k: "odd" } });
    const ns = L.map(Number), g = ctx.rng.int(Math.min(...ns) + 1, Math.max(...ns) - 1), l = ctx.rng.int(Math.min(...ns) + 1, Math.max(...ns) - 1);
    out.push({ text: `a number greater than ${g}`, e: { k: "gt", n: g } }, { text: `a number less than ${l}`, e: { k: "lt", n: l } });
  }
  if (ev.kind === "cardsL" && L.some(x => VOWELS.has(x))) out.push({ text: "a vowel", e: { k: "vowel" } });
  if (ev.kind === "spinC" && L.length >= 4) { const two = ctx.rng.shuffle(L).slice(0, 2); out.push({ text: `${two[0]} or ${two[1]}`, e: { k: "or", vs: two } }); }
  return out.map(x => Object.assign(x, { fav: L.filter(v => evTrue(x.e, v)) }));
}
/** One event on this object that no earlier pick used (in this version or recently). */
const pickEv = (ctx, ev, f = () => true) => ctx.one(eventsFor(ctx, ev).filter(f), x => `pe:${ev.labs.join(",")}:${x.text}`);
function evTrue(e, v) {
  if (e.k === "one") return v === e.v;
  if (e.k === "even") return +v % 2 === 0;
  if (e.k === "odd") return +v % 2 === 1;
  if (e.k === "gt") return +v > e.n;
  if (e.k === "lt") return +v < e.n;
  if (e.k === "vowel") return VOWELS.has(v);
  if (e.k === "or") return e.vs.includes(v);
  return false;
}
// ---------------------------------------------------------------- drawings
/** A spinner with equal parts and an arrow. */
function spinnerSVG(labs, r = 46, fs = 11) {
  const p = new Pic(), n = labs.length;
  p.add(`<circle cx="0" cy="0" r="${r}" fill="#fafafa" stroke="${INK}" stroke-width="1.5"/>`).ext(-r, -r).ext(r, r);
  for (let i = 0; i < n; i++) { const a = 90 - (360 / n) * i, [x, y] = polar(0, 0, r, a); p.line(0, 0, x, y, 1.2); }
  const [ax, ay] = polar(0, 0, r * 0.36, 35); p.line(0, 0, ax, ay, 2.2); p.path(`M ${f1(ax)} ${f1(ay)} l -7 1 l 3 -6 z`, INK, 1);
  p.add(`<circle cx="0" cy="0" r="3" fill="${INK}"/>`);
  labs.forEach((l, i) => { const a = 90 - (360 / n) * (i + 0.5), [x, y] = polar(0, 0, r * (n > 6 ? 0.72 : 0.64), a), z = l.length > 4 ? fs - 2 : fs;
    p.add(`<text x="${f1(x)}" y="${f1(y + z * 0.35)}" text-anchor="middle" font-size="${z}" fill="${INK}" stroke="#fafafa" stroke-width="3" paint-order="stroke">${l}</text>`); });
  return p.svg(3);
}
/** A number cube drawn in perspective (numbers 1 to 6). */
function cubeSVG(s = 40) {
  const p = new Pic(), d = s * 0.45;
  p.poly([[0, 0], [s, 0], [s, s], [0, s]], "#fafafa", 1.5).poly([[0, 0], [d, -d], [s + d, -d], [s, 0]], "#ececec", 1.5).poly([[s, 0], [s + d, -d], [s + d, s - d], [s, s]], "#e0e0e0", 1.5);
  p.text(s / 2, s / 2, "1", 16, INK, 700).text(s / 2 + d / 2, -d / 2, "2", 11).text(s + d / 2, s / 2 - d / 2, "3", 11);
  return p.svg(3);
}
/** Cards in a row. */
function cardsSVG(labs, w = 21, h = 29) {
  const p = new Pic(); labs.forEach((l, i) => { const x = i * (w + 4); p.add(`<rect x="${x}" y="0" width="${w}" height="${h}" rx="4" fill="#fafafa" stroke="${INK}" stroke-width="1.3"/>`).ext(x, 0).ext(x + w, h); p.text(x + w / 2, h / 2, l, 13, INK, 700); });
  return p.svg(3);
}
function coinSVG() { const p = new Pic(); [["H", "heads"], ["T", "tails"]].forEach(([c, w], i) => { const x = i * 70; p.add(`<circle cx="${x}" cy="0" r="18" fill="#f2f2f2" stroke="${INK}" stroke-width="1.4"/>`).ext(x - 18, -18).ext(x + 18, 18); p.text(x, 0, c, 15, INK, 700); p.text(x, 30, w, 11); }); return p.svg(3); }
const evPic = ev => ev.kind.startsWith("spin") ? spinnerSVG(ev.labs, 40, 10.5) : ev.kind === "cube" ? cubeSVG() : ev.kind.startsWith("cards") ? cardsSVG(ev.labs) : coinSVG();
const cap = s => s.replace(/^\w/, c => c.toUpperCase());
/** A tree diagram for two events. full: every label shown (the key shows the student's part in red); else only the first
 *  branch of the second level and the first outcome are printed. */
function treeSVG(A, B, { key = false, rowH = 22, labA = "", labB = "" } = {}) {
  const p = new Pic(), n = A.length * B.length, x1 = 70, x2 = 175, x3 = 255, H = n * rowH, root = [10, H / 2];
  if (labA) p.text(x1, -14, labA, 10.5, "#444", 700); if (labB) p.text(x2, -14, labB, 10.5, "#444", 700); p.text(x3 + 50, -14, "Outcome", 10.5, "#444", 700);
  A.forEach((a, i) => {
    const yA = (i + 0.5) * B.length * rowH; p.line(root[0], root[1], x1 - 26, yA, 1.2); p.text(x1, yA, a, 12, INK, 700);
    B.forEach((b, j) => {
      const r = i * B.length + j, yB = (r + 0.5) * rowH, shown = i === 0;
      p.line(x1 + 26, yA, x2 - 30, yB, 1.1);
      if (shown) p.text(x2, yB, b, 12); else { p.add(`<rect x="${x2 - 28}" y="${f1(yB - 9)}" width="56" height="18" rx="3" fill="none" stroke="#777" stroke-width="1"/>`); if (key) p.text(x2, yB, b, 12, KEYC, 700); }
      if (r === 0) p.text(x3, yB, `${a}, ${b}`, 11.5, INK, 400, "start"); else { p.line(x3, yB + 7, x3 + 110, yB + 7, 1, "#555"); if (key) p.text(x3 + 2, yB, `${a}, ${b}`, 11.5, KEYC, 700, "start"); }
      p.ext(x3 + 112, yB);
    });
  });
  p.ext(0, -22).ext(0, H);
  return p.svg(4);
}
const pfrac = (k, n, d) => fblank(k, [n, d]);
const probRec = (ctx, lv, ev, x, extra = {}) => ({ q: `${cap(ev.name)}: ${ev.labs.join(", ")}. What is the probability of ${x.text}?`, a: `${x.fav.length}/${ev.labs.length}`, note: `${x.fav.length} of ${ev.labs.length} outcomes`, chk: Object.assign({ t: "prob", outcomes: ev.labs, e: x.e, expr: `p:${ev.labs.join(",")}:${x.text}` }, extra) });

// ================================================================ 5.PS.3.a  sample space and probability
// two-event pairs for trees and charts: [first event name, its outcomes, second event name, its outcomes]
const TWO = [
  ["Coin", ["heads", "tails"], "Spinner", null], ["Shirt", ["red", "blue"], "Pants", ["jeans", "shorts", "khakis"]],
  ["Bread", ["wheat", "white"], "Filling", ["ham", "turkey", "cheese", "egg"]], ["Cone", ["sugar", "waffle"], "Flavor", ["vanilla", "chocolate", "mint"]],
  ["Drink", ["milk", "juice", "water"], "Fruit", ["apple", "pear"]], ["Coin", ["heads", "tails"], "Card", null], ["Pet", ["dog", "cat"], "Color", ["black", "brown", "white"]],
  ["Size", ["small", "large"], "Color", ["red", "green", "blue", "gold"]], ["Crust", ["thin", "thick"], "Topping", ["cheese", "pepper", "olive"]],
  ["Day", ["Saturday", "Sunday"], "Activity", ["swim", "hike", "bike"]], ["Lunch", ["soup", "salad", "pizza"], "Snack", ["grapes", "carrots"]],
  ["Book", ["mystery", "comic"], "Place", ["home", "school", "park"]], ["Hat", ["cap", "beanie", "sun hat"], "Scarf", ["red", "gray"]],
  ["Coin", ["heads", "tails"], "Letter", ["A", "B", "C", "D"]], ["Sock", ["striped", "dotted"], "Shoe", ["boots", "sneakers", "sandals"]], ["Main", ["taco", "burger"], "Side", ["corn", "beans", "rice"]],
  ["Pencil", ["red", "blue", "green"], "Eraser", ["round", "square"]], ["Game", ["tag", "soccer"], "Field", ["north", "south", "east"]], ["Juice", ["apple", "grape"], "Cup", ["small", "medium", "large"]],
  ["Ball", ["red", "blue"], "Bat", ["wood", "metal"]], ["Seat", ["front", "back"], "Side", ["left", "middle", "right"]], ["Paint", ["blue", "green", "yellow"], "Brush", ["thin", "wide"]],
  ["Pet", ["fish", "bird"], "Name", ["Max", "Bo", "Sky"]], ["Trip", ["zoo", "museum"], "Day", ["Monday", "Friday", "Saturday"]], ["Muffin", ["corn", "bran"], "Drink", ["milk", "cocoa", "tea"]],
  ["Spinner", null, "Coin", ["heads", "tails"]], ["Card", null, "Coin", ["heads", "tails"]], ["Bag", ["red tile", "blue tile"], "Cube", ["1", "2", "3", "4"]],
];
function twoEvents(ctx, tag, maxN = 8) {
  for (let k = 0; k < 50; k++) {
    const t = ctx.one(TWO, x => `${tag}:${x[0]}:${x[2]}:${(x[3] || []).join("")}`);
    const fill = (nm, L) => L || (nm === "Spinner" ? ctx.rng.shuffle(COLORS).slice(0, ctx.rng.int(2, 4)) : (s => range(s, s + ctx.rng.int(1, 3)).map(String))(ctx.rng.int(1, 6)));
    const A = fill(t[0], t[1]), B = fill(t[2], t[3]);
    if (A.length * B.length <= maxN) return { nA: t[0], A, nB: t[2], B };
  }
  need(false, "two events");
}
function buildPS3a(ctx) {
  const t = "Sample Space and Probability";
  // Level 1: one event; list the outcomes and find a probability
  const kinds = ctx.rng.shuffle(["spinC", "spinN", "cube", "cardsL", "cardsN", ctx.rng.pick(["spinC", "spinN", "coin"])]);
  const L1 = kinds.map(kind => { const ev = oneEvent(ctx, kind), evs = eventsFor(ctx, ev), x = pickEv(ctx, ev); void evs;
    const r = probRec(ctx, 1, ev, x); r.q += ` (List the outcomes.)`; r.a = `${ev.labs.join(", ")}; ${r.a}`; return Object.assign(r, { ev, x }); });
  recC(ctx, 1, L1);
  const s1 = sheet(ctx, 1, t, "List the outcomes", "List every outcome. Then write the probability as a fraction: the number of outcomes you want over the number of all outcomes.",
    k => wpCells(numbered(L1.map(it => cellbox(k, `${cap(it.ev.name)}.`, `<div class="psab ps3a"><span class="svgwrap">${evPic(it.ev)}</span><div class="pssid"><div class="psrow">Outcomes:</div>${k ? `<div class="ks">${it.ev.labs.join(", ")}</div>` : `<div class="wl" style="margin-left:0"></div>`}</div></div>`, `<div class="psrow psprow">P(${it.x.text}) = ${pfrac(k, it.x.fav.length, it.ev.labs.length)}</div>`))), ROWS3),
    [`<span class="exm">${spinnerSVG(["A", "B", "C", "D"], 22, 9)}</span><span class="exc">Outcomes: A, B, C, D. P(landing on B) = 1 out of 4 = </span>${frac(1, 4)}`, "Spinner A, B, C, D: outcomes A, B, C, D; P(landing on B) = 1/4."], PB);
  // Level 2: two events with a tree diagram (two problems)
  const P2 = [twoEvents(ctx, "tr", 8), twoEvents(ctx, "tr", 8)].map(T => { const pairs = T.A.flatMap(a => T.B.map(b => [a, b])), n = pairs.length, pa = ctx.rng.pick(T.A), pb = ctx.rng.pick(T.B), pa2 = ctx.rng.pick(T.A);
    return { T, pairs, n, pa, pb, pa2 }; });
  const r2 = P2.flatMap((p, i) => [
    { n: `${i * 3 + 1}`, q: `Make a tree diagram: ${p.T.nA} (${p.T.A.join(", ")}) and ${p.T.nB} (${p.T.B.join(", ")}). List the outcomes.`, a: p.pairs.map(x => x.join(" ")).join("; "), note: "", chk: { t: "space", A: p.T.A, B: p.T.B, expr: `tr:${p.T.A.join(",")}:${p.T.B.join(",")}` } },
    { n: `${i * 3 + 2}`, q: `How many outcomes? (${p.T.A.length} ${p.T.nA.toLowerCase()} choices, ${p.T.B.length} ${p.T.nB.toLowerCase()} choices)`, a: String(p.n), note: "", chk: { t: "count", A: p.T.A, B: p.T.B, expr: `trn:${p.T.A.join(",")}:${p.T.B.join(",")}` } },
    { n: `${i * 3 + 3}`, q: `Each outcome is equally likely. What is the probability of ${p.pa} and ${p.pb}?`, a: `1/${p.n}`, note: "", chk: { t: "prob2", A: p.T.A, B: p.T.B, e: { k: "pair", a: p.pa, b: p.pb }, expr: `trp:${p.pa}:${p.pb}:${p.T.B.join(",")}` } },
  ]);
  recC(ctx, 2, r2);
  const s2 = sheet(ctx, 2, t, "Tree diagrams", "Finish the tree diagram. Write every outcome. Then answer the questions.",
    k => `<div class="mvrows">` + P2.map((p, i) => `<div class="pstr"><div class="mq"><span class="qn">${i + 1})</span> Choose one <b>${p.T.nA.toLowerCase()}</b> (${p.T.A.join(", ")}) and one <b>${p.T.nB.toLowerCase()}</b> (${p.T.B.join(", ")}).</div><div class="psab"><div class="pspic">${treeSVG(p.T.A, p.T.B, { key: k, labA: p.T.nA, labB: p.T.nB })}</div><div class="pssid">` +
      `<div class="psrow">How many outcomes? ${blank(k, String(p.n), "xs")}</div><div class="psrow psprow">P(${p.pa} and ${p.pb}) = ${pfrac(k, 1, p.n)}</div></div></div></div>`).join("") + `</div>`,
    [`<span>Coin and a spinner (red, blue): heads, red · heads, blue · tails, red · tails, blue. <b>4</b> outcomes. P(tails and red) = 1 out of 4.</span>`, "Coin and spinner (red, blue): 4 outcomes; P(tails and red) = 1/4."], "padding-bottom:0.1in");
  // Level 3: Part A a chart (up to 24 outcomes); Part B two boxes
  const rowsC = ctx.rng.shuffle(COLORS.slice(0, 5)).slice(0, ctx.rng.int(3, 4)), colsC = range(1, 6).map(String), nC = rowsC.length * colsC.length;
  const ab = c => c[0].toUpperCase() + (c === "purple" ? "u" : c === "pink" ? "i" : ""), cellT = (r, c) => `${ab(r)}${c}`;
  const pr = ctx.rng.pick(rowsC), pc = ctx.rng.pick(colsC), pr2 = ctx.rng.pick(rowsC.filter(x => x !== pr)), evn = ctx.rng.pick(["even", "odd"]), favE = colsC.filter(c => (+c % 2 === 0) === (evn === "even")).length;
  const gtN = ctx.rng.int(2, 4), favG = rowsC.length * colsC.filter(c => +c > gtN).length;
  const T2 = twoEvents(ctx, "ls", 9), pairs2 = T2.A.flatMap(a => T2.B.map(b => [a, b])), lp = ctx.rng.pick(pairs2), shown = new Set(ctx.rng.shuffle(range(0, pairs2.length - 1)).slice(0, Math.floor(pairs2.length / 2)));
  const r3 = [
    { q: `Fill in the chart: spinner (${rowsC.join(", ")}) and number cube (1–6).`, a: rowsC.map(r => colsC.map(c => cellT(r, c)).join(" ")).join("; "), note: "", chk: { t: "space", A: rowsC, B: colsC, expr: `ch:${rowsC.join(",")}` } },
    { q: `How many outcomes in the chart? (${rowsC.join(", ")}; 1–6)`, a: String(nC), note: "", chk: { t: "count", A: rowsC, B: colsC, expr: `chn:${rowsC.join(",")}` } },
    { q: `What is the probability of ${pr} and ${pc}?`, a: `1/${nC}`, note: "", chk: { t: "prob2", A: rowsC, B: colsC, e: { k: "pair", a: pr, b: pc }, expr: `chp:${pr}:${pc}:${rowsC.join(",")}` } },
    { q: `What is the probability of ${pr2} and an ${evn} number?`, a: `${favE}/${nC}`, note: "", chk: { t: "prob2", A: rowsC, B: colsC, e: { k: "pairpar", a: pr2, par: evn }, expr: `che:${pr2}:${evn}:${rowsC.join(",")}` } },
    { q: `What is the probability of any color (${rowsC.join(", ")}) and a number greater than ${gtN}?`, a: `${favG}/${nC}`, note: "", chk: { t: "prob2", A: rowsC, B: colsC, e: { k: "secgt", n: gtN }, expr: `chg:${gtN}:${rowsC.join(",")}` } },
    { q: `Finish the organized list: ${T2.nA} (${T2.A.join(", ")}) and ${T2.nB} (${T2.B.join(", ")}).`, a: pairs2.map(x => x.join(" ")).join("; "), note: "", chk: { t: "space", A: T2.A, B: T2.B, expr: `ls:${T2.A.join(",")}:${T2.B.join(",")}` } },
    { q: `From the list, what is the probability of ${lp[0]} and ${lp[1]}?`, a: `1/${pairs2.length}`, note: "", chk: { t: "prob2", A: T2.A, B: T2.B, e: { k: "pair", a: lp[0], b: lp[1] }, expr: `lsp:${lp.join(":")}:${T2.B.join(",")}` } },
  ];
  recC(ctx, 3, r3);
  const chart = k => `<table class="psch"><tr><th></th>${colsC.map(c => `<th>${c}</th>`).join("")}</tr>${rowsC.map((r, i) => `<tr><th>${r}</th>${colsC.map(c => `<td>${i === 0 ? cellT(r, c) : k ? `<span class="key">${cellT(r, c)}</span>` : ""}</td>`).join("")}</tr>`).join("")}</table>`;
  const list = k => `<div class="pslist">${pairs2.map((x, i) => `<span>${shown.has(i) ? x.join(", ") : k ? `<span class="key">${x.join(", ")}</span>` : `<span class="line s"></span>`}</span>`).join("")}</div>`;
  const s3 = sheet(ctx, 3, t, "Charts and lists", "Part A: fill in the chart. Each outcome is equally likely. Part B: finish the organized list.",
    k => `${part("Part A", "", "Spin the spinner and roll a number cube.")}<div class="psab"><div><div class="small">${rowsC.map(r => `${ab(r)} = ${r}`).join(", ")}</div>${chart(k)}</div></div>` +
      `<div class="psq2">${[[`How many outcomes are in the chart?`, blank(k, String(nC), "xs")], [`P(${pr} and ${pc}) =`, pfrac(k, 1, nC)], [`P(${pr2} and an ${evn} number) =`, pfrac(k, favE, nC)], [`P(any color and a number greater than ${gtN}) =`, pfrac(k, favG, nC)]].map(([q, b], i) => `<div class="psq2i"><span class="qn">${i + 2})</span><span>${q}</span>${b}</div>`).join("")}</div>` +
      `${part("Part B", "margin-top:6pt", "Finish the list.")}<div class="mq"><span class="qn">6)</span> Choose one <b>${T2.nA.toLowerCase()}</b> (${T2.A.join(", ")}) and one <b>${T2.nB.toLowerCase()}</b> (${T2.B.join(", ")}). Write the missing outcomes.</div>${list(k)}<div class="psq2i" style="margin-top:12pt"><span class="qn">7)</span><span>Each outcome is equally likely. P(${lp[0]} and ${lp[1]}) =</span>${pfrac(k, 1, pairs2.length)}</div>`,
    [`<span>In a chart, each row and column meet at one outcome. R3 means red and 3. P(red and an even number) = 3 out of the total.</span>`, "In a chart each row and column meet at one outcome; R3 means red and 3."], "padding-bottom:0.1in");
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "5.PS.3.a", strand: "PS", title: "Sample Space and Probability", levels: ["List the outcomes", "Tree diagrams", "Charts and lists"], build: buildPS3a });

// ================================================================ 5.PS.3.b  the counting principle
// [first choice (plural), second choice, third choice or null, what is made]
const CP = [
  ["shirts", "pants", "pairs of shoes", "outfits"], ["kinds of bread", "fillings", "kinds of cheese", "sandwiches"], ["kinds of cones", "flavors", "toppings", "ice cream cones"],
  ["crusts", "sauces", "toppings", "pizzas"], ["colors", "sizes", "styles", "T-shirts"], ["main dishes", "drinks", "desserts", "lunches"], ["bike colors", "seat colors", "bells", "bikes"],
  ["kinds of pasta", "sauces", "vegetables", "pasta bowls"], ["tents", "campsites", "days", "camping trips"], ["breakfast foods", "fruits", "drinks", "breakfasts"],
  ["paper colors", "ribbon colors", "bows", "gift wraps"], ["hats", "scarves", "pairs of mittens", "winter outfits"], ["salads", "dressings", "toppings", "salads"].map((x, i) => (i === 0 ? "kinds of lettuce" : x)),
  ["trail mixes", "cups", "lids", "snack cups"], ["first names", "middle names", "nicknames", "name choices"], ["frames", "lens colors", "straps", "pairs of sunglasses"],
  ["cake flavors", "frostings", "sprinkle colors", "cakes"], ["mugs", "teas", "spoons", "tea sets"], ["boats", "paddles", "life vests", "boat rentals"], ["notebook colors", "cover designs", "page styles", "notebooks"],
];
const cpPick = (ctx, tag) => ctx.one(CP, x => `${tag}:${x[3]}`);
const PAIRS2 = [2, 3, 4, 5, 6].flatMap(a => [2, 3, 4, 5, 6].map(b => [a, b]));
/** A story (context and choice counts) that no earlier version used; one context per sheet. */
function cpCombo(ctx, tag, facts) {
  const pool = CP.filter(c => !ctx.used.has(`cpc:${c[3]}`)).flatMap(c => facts.map(f => ({ c, f })));
  const x = ctx.one(pool, z => `${tag}:${z.c[3]}:${z.f.join(",")}`); ctx.used.add(`cpc:${x.c[3]}`); return x;
}
const twoFactors = (ctx, maxP) => { for (let k = 0; k < 100; k++) { const a = ctx.rng.int(2, 6), b = ctx.rng.int(2, 6); if (a * b <= maxP) return [a, b]; } need(false, "factors"); };
const FCP3 = [2, 3, 4].flatMap(a => [2, 3, 4].flatMap(b => [2, 3, 4, 5, 6].map(c => [a, b, c])));
/** Three choice counts with a product of maxP or less; no product repeats on one sheet (ctx.used). */
const threeFactors = (ctx, maxP, minP = 8) => { const ok = FCP3.filter(f => { const p = f[0] * f[1] * f[2]; return p <= maxP && p >= minP && !ctx.used.has(`tp:${p}`); }); need(ok.length, "factors"); const f = ctx.rng.pick(ok); ctx.used.add(`tp:${f[0] * f[1] * f[2]}`); return f; };
function buildPS3b(ctx) {
  const t = "The Counting Principle";
  const N = namer(ctx);
  const L1 = range(1, 8).map(() => { const { c, f: [a, b] } = cpCombo(ctx, "b1", PAIRS2.filter(([x, y]) => x * y <= 24));
    return { q: `${a} ${c[0]} and ${b} ${c[1]}. How many different ${c[3]}?`, a: String(a * b), note: `${a} × ${b} = ${a * b}`, chk: { t: "fcp", f: [a, b], expr: `b1:${c[3]}:${a}:${b}` }, c, f: [a, b] }; });
  recC(ctx, 1, L1);
  const s1 = sheet(ctx, 1, t, "Two choices", "Multiply the number of choices for each part. The product is the number of different outcomes.",
    k => `<div class="mvrows">${L1.map((it, i) => `<div class="mrow"><span class="qn">${i + 1})</span><span class="psmt">${it.f[0]} ${it.c[0]} and ${it.f[1]} ${it.c[1]}. How many different <b>${it.c[3]}</b>?</span><span class="pss">${nbox(k, String(it.f[0]), "0.5in")} × ${nbox(k, String(it.f[1]), "0.5in")} = ${nbox(k, String(it.f[0] * it.f[1]), "0.55in")}</span></div>`).join("")}</div>`,
    [`<span>3 shirts and 2 pants: each shirt goes with 2 pants. 3 × 2 = <b>6</b> outfits.</span>`, "3 shirts and 2 pants: 3 × 2 = 6 outfits."], PB);
  // Level 2: three choices (five stories) and a tree to match with a multiplication
  const L2 = range(1, 5).map(() => { const { c, f } = cpCombo(ctx, "b2", FCP3.filter(t => t[0] * t[1] * t[2] <= 24 && t[0] * t[1] * t[2] >= 8)), who = N();
    const text = `${who} picks one from each group: ${f[0]} ${c[0]}, ${f[1]} ${c[1]}, and ${f[2]} ${c[2]}. How many different ${c[3]} can ${who} make?`;
    return { q: text, a: `${f[0] * f[1] * f[2]} ${c[3]}`, note: `${f.join(" × ")} = ${f[0] * f[1] * f[2]}`, chk: { t: "fcp", f, expr: `b2:${c[3]}:${f.join(",")}` }, text, f, c }; });
  const T = twoEvents(ctx, "bt", 6), nT = T.A.length * T.B.length;
  L2.push({ q: `A tree diagram shows ${T.nA} (${T.A.join(", ")}) and ${T.nB} (${T.B.join(", ")}). Write the multiplication that matches it.`, a: `${T.A.length} × ${T.B.length} = ${nT}`, note: "", chk: { t: "fcptree", A: T.A, B: T.B, expr: `bt:${T.A.join(",")}:${T.B.join(",")}` }, tree: true });
  recC(ctx, 2, L2);
  const s2 = sheet(ctx, 2, t, "Three choices", "Multiply the number of choices in each group. Show the multiplication.",
    k => wpCells(numbered(L2.map(it => it.tree ? cellbox(k, `Write the multiplication that matches this tree diagram.`, `<div class="pspic">${treeSVG(T.A, T.B, { key: true, rowH: 14 }).replace(new RegExp(KEYC, "g"), INK)}</div>`, `<div class="psrow pss">${nbox(k, String(T.A.length), "0.45in")} × ${nbox(k, String(T.B.length), "0.45in")} = ${nbox(k, String(nT), "0.5in")}</div>`) :
      cellbox(k, it.text, "", `<div class="psrow pss">${nbox(k, String(it.f[0]), "0.42in")} × ${nbox(k, String(it.f[1]), "0.42in")} × ${nbox(k, String(it.f[2]), "0.42in")} = ${nbox(k, String(it.f[0] * it.f[1] * it.f[2]), "0.5in")}</div>`))), ROWS3),
    [`<span>2 breads, 3 meats, 2 cheeses: 2 × 3 × 2 = <b>12</b> sandwiches.</span>`, "2 breads, 3 meats, 2 cheeses: 2 × 3 × 2 = 12 sandwiches."], PB);
  const L3 = ps3bL3(ctx); recL(ctx, 3, L3, "abcdef");
  const s3 = sheet(ctx, 3, t, "Counting stories", "Read each box. Show your work.",
    k => wpCells([..."abcdef"].map(l => [l, L3[l].html(k)]), ROWS3), [`<span>Outcomes = choices × choices. To find a missing number of choices, divide: 12 outfits ÷ 3 shirts = 4 pants.</span>`, "Outcomes = choices × choices. Missing choices: divide."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
function ps3bL3(ctx, cap = 36) {
  const out = {}, N = namer(ctx);
  { const c = cpPick(ctx, "b3a"), [a, b] = twoFactors(ctx, cap), who = N();
    out.a = { q: `${who} can make ${a * b} different ${c[3]} from ${a} ${c[0]} and some ${c[1]}. How many ${c[1]}?`, a: `${b} ${c[1]}`, note: `${a * b} ÷ ${a} = ${b}`, chk: { t: "fcpmiss", total: a * b, known: a, ans: b, expr: `b3a:${c[3]}:${a}:${b}` },
      html: k => cellbox(k, `${who} can make <b>${a * b}</b> different ${c[3]} from <b>${a}</b> ${c[0]} and some ${c[1]}. How many ${c[1]} are there?`, "", `<div class="psrow">${blank(k, String(b), "xs")} ${c[1]}</div>`, `${a * b} ÷ ${a} = ${b}`) }; }
  { const c = cpPick(ctx, "b3b"); let a, b; for (let k = 0; k < 100; k++) { [a, b] = twoFactors(ctx, 30); if ((a + 1) * b <= cap) break; } need((a + 1) * b <= cap, "room to add one");
    out.b = { q: `There are ${a} ${c[0]} and ${b} ${c[1]}. One more choice of ${c[0]} is added. How many more ${c[3]} can be made now?`, a: `${b} more (${(a + 1) * b} − ${a * b})`, note: "", chk: { t: "fcpadd", a, b, expr: `b3b:${c[3]}:${a}:${b}` },
      html: k => cellbox(k, `There are <b>${a}</b> ${c[0]} and <b>${b}</b> ${c[1]}. One more choice of ${c[0]} is added. How many <b>more</b> ${c[3]} can be made now?`, "", `<div class="psrow">Before: ${blank(k, String(a * b), "xs")} After: ${blank(k, String((a + 1) * b), "xs")}</div><div class="psrow">More: ${blank(k, String(b), "xs")}</div>`) }; }
  { const B = threeFactors(ctx, cap); let A; for (let k = 0; k < 100; k++) { A = twoFactors(ctx, 30); if (A[0] * A[1] !== B[0] * B[1] * B[2]) break; }
    const pA = A[0] * A[1], pB = B[0] * B[1] * B[2], r1 = ctx.rng.pick(["Lakeside Cafe", "Corner Deli", "Sunny Diner", "Park Grill"]), r2 = ctx.rng.pick(["Main Street Cafe", "Hilltop Deli", "River Diner", "Town Grill"]);
    out.c = { q: `${r1}: ${A[0]} sandwiches and ${A[1]} drinks. ${r2}: ${B[0]} sandwiches, ${B[1]} drinks, and ${B[2]} desserts. Which has more different meals?`, a: `${pA > pB ? r1 : r2} (${pA} and ${pB})`, note: "", chk: { t: "fcpcmp", A, B, expr: `b3c:${A.join(",")}:${B.join(",")}` },
      html: k => cellbox(k, `Which place has more different meals (one of each)?`, `<div class="psdata"><b>${r1}:</b> ${A[0]} sandwiches, ${A[1]} drinks<br><b>${r2}:</b> ${B[0]} sandwiches, ${B[1]} drinks, ${B[2]} desserts</div>`, `<div class="psrow">${blank(k, String(pA), "xs")} meals and ${blank(k, String(pB), "xs")} meals</div><div class="row ps3w">${words(k, [r1, r2], pA > pB ? 0 : 1)}</div>`) }; }
  { const c = cpPick(ctx, "b3d"), f = threeFactors(ctx, cap, cap > 24 ? 25 : 8), who = N();
    out.d = { q: `${who} chooses ${f[0]} ${c[0]}, ${f[1]} ${c[1]}, and ${f[2]} ${c[2]}, one of each. How many different ${c[3]}?`, a: `${f[0] * f[1] * f[2]} ${c[3]}`, note: `${f.join(" × ")} = ${f[0] * f[1] * f[2]}`, chk: { t: "fcp", f, expr: `b3d:${c[3]}:${f.join(",")}` },
      html: k => cellbox(k, `${who} chooses one from each group: ${f[0]} ${c[0]}, ${f[1]} ${c[1]}, and ${f[2]} ${c[2]}. How many different ${c[3]}?`, "", `<div class="psrow">${blank(k, String(f[0] * f[1] * f[2]), "xs")} ${c[3]}</div>`, `${f.join(" × ")} = ${f[0] * f[1] * f[2]}`) }; }
  { const nl = ctx.rng.int(2, 5), nd = ctx.rng.int(3, 6), letters = [..."ABCDEFG"].slice(0, nl), digits = range(1, nd).map(String), what = ctx.rng.pick(["locker code", "club code", "seat code", "team code"]);
    out.e = { q: `A ${what} is one letter (${letters.join(", ")}) and then one number (${digits.join(", ")}). How many different codes?`, a: String(nl * nd), note: `${nl} × ${nd} = ${nl * nd}`, chk: { t: "fcp", f: [nl, nd], expr: `b3e:${nl}:${nd}` },
      html: k => cellbox(k, `A ${what} is one letter (${letters.join(", ")}) and then one number (${digits.join(", ")}). How many different codes are there? (A1 is one code.)`, "", `<div class="psrow">${blank(k, String(nl * nd), "xs")} codes</div>`, `${nl} × ${nd} = ${nl * nd}`) }; }
  { const c = cpPick(ctx, "b3f"), [a, b] = twoFactors(ctx, Math.min(cap, 30)), who = N();
    need(a + b !== a * b, "a different wrong answer");
    out.f = { q: `${who} says ${a} ${c[0]} and ${b} ${c[1]} make ${a + b} different ${c[3]}. What is the mistake? What is the right number?`, a: `${who} added instead of multiplying; ${a * b}`, note: `${a} × ${b} = ${a * b}`, chk: { t: "fcp", f: [a, b], expr: `b3f:${c[3]}:${a}:${b}` },
      html: k => cellbox(k, `${who} says <b>${a}</b> ${c[0]} and <b>${b}</b> ${c[1]} make <b>${a + b}</b> different ${c[3]}. What is the mistake?`, "", `${wline(k)}<div class="psrow">Right number: ${blank(k, String(a * b), "xs")}</div>`, `${who} added. Multiply: ${a} × ${b} = ${a * b}`) }; }
  return out;
}
register({ code: "5.PS.3.b", strand: "PS", title: "The Counting Principle", levels: ["Two choices", "Three choices", "Counting stories"], build: buildPS3b });

// ================================================================ 5.PS.3  review
function buildPS3(ctx) {
  const t = "Probability Review";
  const evA = oneEvent(ctx, ctx.rng.pick(["spinC", "spinN"])), xA = pickEv(ctx, evA, x => x.e.k === "one");
  const evB = oneEvent(ctx, ctx.rng.pick(["cube", "cardsN"])), xB = pickEv(ctx, evB, x => x.e.k !== "one");
  const evC = oneEvent(ctx, "cardsL"), T = twoEvents(ctx, "r1", 6), nT = T.A.length * T.B.length, c1 = cpPick(ctx, "r1"), [a1, b1] = twoFactors(ctx, 24), c2 = cpPick(ctx, "r1"), f2 = threeFactors(ctx, 24);
  const items1 = [
    Object.assign(probRec(ctx, 1, evA, xA), { html: k => cellbox(k, `${cap(evA.name)}.`, `<div class="pspic">${evPic(evA)}</div>`, `<div class="psrow psprow">P(${xA.text}) = ${pfrac(k, xA.fav.length, evA.labs.length)}</div>`) }),
    Object.assign(probRec(ctx, 1, evB, xB), { html: k => cellbox(k, `${cap(evB.name)}.`, `<div class="pspic">${evPic(evB)}</div>`, `<div class="psrow psprow">P(${xB.text}) = ${pfrac(k, xB.fav.length, evB.labs.length)}</div>`) }),
    { q: `List the outcomes: ${evC.name} (${evC.labs.join(", ")})`, a: evC.labs.join(", "), note: "", chk: { t: "list1", outcomes: evC.labs, expr: `r1l:${evC.labs.join("")}` }, html: k => cellbox(k, `Pick one card. List every outcome.`, `<div class="pspic">${cardsSVG(evC.labs)}</div>`, `<div class="psrow">${blank(k, evC.labs.join(", "), "l psoc")}</div>`) },
    { q: `How many outcomes? ${T.nA} (${T.A.join(", ")}) and ${T.nB} (${T.B.join(", ")})`, a: String(nT), note: "", chk: { t: "count", A: T.A, B: T.B, expr: `r1t:${T.A.join(",")}:${T.B.join(",")}` }, html: k => cellbox(k, `Finish the tree. How many outcomes?`, `<div class="pspic">${treeSVG(T.A, T.B, { key: k, rowH: 15 })}</div>`, `<div class="psrow">Outcomes: ${blank(k, String(nT), "xs")}</div>`) },
    { q: `${a1} ${c1[0]} and ${b1} ${c1[1]}: how many ${c1[3]}?`, a: String(a1 * b1), note: "", chk: { t: "fcp", f: [a1, b1], expr: `r1a:${c1[3]}:${a1}:${b1}` }, html: k => cellbox(k, `${a1} ${c1[0]} and ${b1} ${c1[1]}. How many different <b>${c1[3]}</b>?`, "", `<div class="psrow pss">${nbox(k, String(a1), "0.45in")} × ${nbox(k, String(b1), "0.45in")} = ${nbox(k, String(a1 * b1), "0.5in")}</div>`) },
    { q: `${f2[0]} ${c2[0]}, ${f2[1]} ${c2[1]}, ${f2[2]} ${c2[2]}: how many ${c2[3]}?`, a: String(f2[0] * f2[1] * f2[2]), note: "", chk: { t: "fcp", f: f2, expr: `r1b:${c2[3]}:${f2.join(",")}` }, html: k => cellbox(k, `${f2[0]} ${c2[0]}, ${f2[1]} ${c2[1]}, and ${f2[2]} ${c2[2]}. How many different <b>${c2[3]}</b>?`, "", `<div class="psrow pss">${nbox(k, String(f2[0]), "0.4in")} × ${nbox(k, String(f2[1]), "0.4in")} × ${nbox(k, String(f2[2]), "0.4in")} = ${nbox(k, String(f2[0] * f2[1] * f2[2]), "0.45in")}</div>`) },
  ];
  recC(ctx, 1, items1);
  const s1 = sheet(ctx, 1, t, "Mixed review", "Read the direction in each box.",
    k => wpCells(numbered(items1.map(it => it.html(k))), ROWS3), [exParts([["Probability", "outcomes you want over all outcomes"], ["Counting", "multiply the choices"]]), "Probability: outcomes you want over all outcomes. Counting: multiply the choices."], PB);
  const B3 = ps3bL3(ctx, 24), evD = oneEvent(ctx, "cardsL"), xD = pickEv(ctx, evD, x => x.e.k === "vowel" || !evD.labs.some(l => VOWELS.has(l)));
  const evE = oneEvent(ctx, "spinN"), xE = pickEv(ctx, evE, x => /gt|lt|even|odd/.test(x.e.k));
  const T2 = twoEvents(ctx, "r2", 8), n2 = T2.A.length * T2.B.length, pa = ctx.rng.pick(T2.A), pb = ctx.rng.pick(T2.B);
  const items2 = [
    Object.assign(probRec(ctx, 2, evD, xD), { html: k => cellbox(k, `Pick one card without looking.`, `<div class="pspic">${cardsSVG(evD.labs)}</div>`, `<div class="psrow psprow">P(${xD.text}) = ${pfrac(k, xD.fav.length, evD.labs.length)}</div>`) }),
    Object.assign(probRec(ctx, 2, evE, xE), { html: k => cellbox(k, `${cap(evE.name)}.`, `<div class="pspic">${evPic(evE)}</div>`, `<div class="psrow psprow">P(${xE.text}) = ${pfrac(k, xE.fav.length, evE.labs.length)}</div>`) }),
    { q: `Each outcome is equally likely: ${T2.nA} (${T2.A.join(", ")}) and ${T2.nB} (${T2.B.join(", ")}). What is the probability of ${pa} and ${pb}?`, a: `1/${n2}`, note: "", chk: { t: "prob2", A: T2.A, B: T2.B, e: { k: "pair", a: pa, b: pb }, expr: `r2p:${pa}:${pb}:${T2.B.join(",")}` },
      html: k => cellbox(k, `Choose one <b>${T2.nA.toLowerCase()}</b> (${T2.A.join(", ")}) and one <b>${T2.nB.toLowerCase()}</b> (${T2.B.join(", ")}).`, "", `<div class="psrow">How many outcomes? ${blank(k, String(n2), "xs")}</div><div class="psrow psprow">P(${pa} and ${pb}) = ${pfrac(k, 1, n2)}</div>`) },
    B3.a, B3.b, B3.f];
  recC(ctx, 2, items2);
  const s2 = sheet(ctx, 2, t, "Mixed review", "Read the direction in each box. Show your thinking.",
    k => wpCells(numbered(items2.map(it => it.html(k))), ROWS3), [exParts([["Vowels", "A, E, I, O, U"], ["Missing choices", "divide"]]), "Vowels are A, E, I, O, U. To find missing choices, divide."], PB);
  const B3b = ps3bL3(ctx), evF = oneEvent(ctx, "cube"), xF = pickEv(ctx, evF, x => x.e.k !== "one"), T3 = twoEvents(ctx, "r3", 9), pairs3 = T3.A.flatMap(a => T3.B.map(b => [a, b]));
  const L3 = {
    a: Object.assign(probRec(ctx, 3, evF, xF), { html: k => cellbox(k, `Roll a number cube.`, `<div class="psab ps3a"><span class="svgwrap">${cubeSVG(26)}</span><div class="pssid"><div class="psrow">Outcomes:</div>${k ? `<div class="ks">1, 2, 3, 4, 5, 6</div>` : `<div class="wl" style="margin-left:0"></div>`}</div></div>`, `<div class="psrow psprow">P(${xF.text}) = ${pfrac(k, xF.fav.length, 6)}</div>`) }),
    b: { q: `Write the organized list: ${T3.nA} (${T3.A.join(", ")}) and ${T3.nB} (${T3.B.join(", ")}).`, a: pairs3.map(x => x.join(" ")).join("; "), note: "", chk: { t: "space", A: T3.A, B: T3.B, expr: `r3l:${T3.A.join(",")}:${T3.B.join(",")}` },
      html: k => cellbox(k, `Write every outcome: one <b>${T3.nA.toLowerCase()}</b> (${T3.A.join(", ")}) and one <b>${T3.nB.toLowerCase()}</b> (${T3.B.join(", ")}).`, "", k ? `<div class="ks">${pairs3.map(x => x.join(", ")).join("; ")}</div>` : wline(k) + wline(k) + wline(k)) },
    c: B3b.c, d: B3b.d, e: B3b.e, f: B3b.a,
  };
  recL(ctx, 3, L3, "abcdef");
  const s3 = sheet(ctx, 3, t, "Mixed review", "Read each box. Show your work or explain.",
    k => wpCells([..."abcdef"].map(l => [l, L3[l].html(k)]), ROWS3), [`<span>An organized list keeps one choice the same while the other changes, so no outcome is missed.</span>`, "An organized list keeps one choice the same while the other changes."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "5.PS.3", strand: "PS", title: "Probability Review", levels: ["Mixed review", "Mixed review", "Mixed review"], parent: ["5.PS.3.a", "5.PS.3.b"], build: buildPS3 });

// ============================================================================================
// pfa1.js — 5.PFA.1, increasing and decreasing patterns (codes 64–67):
//   a identify, describe, extend, and create patterns (numbers, pictures, number lines, tables, function machines)
//   b find the rule of a single-operation pattern
//   c solve contextual problems with patterns
// SOL limits: one operation per rule; addition, subtraction, and multiplication of whole numbers; addition and
// subtraction of fractions with like denominators of 12 or less; addition and subtraction of decimals in tenths or
// hundredths. Our limits: no division rules; whole-number terms stay at 10,000 or less; fraction terms keep the
// rule's denominator (4/8 stays 4/8) and may be mixed numbers; decimal terms keep the rule's number of places.
// ============================================================================================
// A pattern: kind "whole" | "frac" | "dec"; terms are whole numbers, numerators over den, or whole hundredths/tenths.
const pfaPlaces = p => (p.kind === "dec" ? p.places : 0);
/** Plain text for one term. */
function termTxt(p, v) {
  if (p.kind === "frac") { const w = Math.floor(v / p.den), r = v % p.den; return r === 0 ? String(w) : w === 0 ? `${r}/${p.den}` : `${w} ${r}/${p.den}`; }
  if (p.kind === "dec") return (v / 10 ** p.places).toFixed(p.places);
  return fmt(v);
}
/** HTML for one term (stacked fractions). cls: "key" for red. */
function termHTML(p, v, cls = "") {
  if (p.kind !== "frac") return cls ? `<span class="${cls}">${termTxt(p, v)}</span>` : termTxt(p, v);
  const w = Math.floor(v / p.den), r = v % p.den;
  if (r === 0) return `<span class="wh ${cls}">${w}</span>`;
  return `<span class="pfm">${w ? `<span class="wh ${cls}">${w}</span>` : ""}${frac(r, p.den, cls)}</span>`;
}
const stepTxt = p => (p.kind === "frac" ? `${p.step}/${p.den}` : p.kind === "dec" ? (p.step / 10 ** p.places).toFixed(p.places).replace(/^0(?=\.)/, "0") : String(p.step));
const pRule = p => `${p.op === "+" ? "add" : p.op === "−" ? "subtract" : "multiply by"} ${stepTxt(p)}`;
const nextTerm = (p, v) => (p.op === "+" ? v + p.step : p.op === "−" ? v - p.step : v * p.step);
const termsOf = (p, n) => { const t = [p.start]; while (t.length < n) t.push(nextTerm(p, t[t.length - 1])); return t; };
/** A pattern with n terms, all inside the limits. kind and op chosen by the caller. */
function makePat(ctx, kind, op, n, { small = false } = {}) {
  for (let k = 0; k < 300; k++) {
    let p;
    if (kind === "whole" && op === "×") p = { kind, op, step: ctx.rng.pick(small ? [2, 3] : [2, 3, 4, 5, 10]), start: ctx.rng.int(1, small ? 4 : 6) };
    else if (kind === "whole") p = { kind, op, step: ctx.rng.int(small ? 2 : 3, small ? 10 : 25), start: ctx.rng.int(small ? 1 : 5, small ? 40 : 300) };
    else if (kind === "frac") { const den = ctx.rng.pick([3, 4, 5, 6, 8, 10, 12]); p = { kind, op, den, step: ctx.rng.int(1, den - 1), start: ctx.rng.int(1, den * 2) }; }
    else { const places = ctx.rng.pick([1, 2]); p = { kind, op, places, step: places === 1 ? ctx.rng.int(1, 9) : ctx.rng.pick([5, 15, 20, 25, 30, 35, 40, 45, 50, 75, 125].filter(s => s % 10)) || 25, start: places === 1 ? ctx.rng.int(1, 60) : ctx.rng.int(1, 40) * 5 }; }
    if (op === "−") p.start = p.start + p.step * (n + ctx.rng.int(0, 3));
    if (kind === "dec" && p.places === 2 && p.step % 10 === 0) continue;       // a hundredths rule has a hundredths digit
    const t = termsOf(p, n);
    if (t.some(v => v < 0) || (kind === "whole" && Math.max(...t) > 10000)) continue;
    if (kind === "frac" && p.step % p.den === 0) continue;
    return Object.assign(p, { id: `${kind}:${op}:${p.start}:${p.step}:${p.den || p.places || ""}` });
  }
  need(false, "pattern");
}
const patRec = (p, n) => ({ kind: p.kind, op: p.op, step: p.step, start: p.start, den: p.den, places: p.places, n });
/** Fresh pattern (no earlier version used it). */
function freshPat(ctx, kind, op, n, tag, o = {}) {
  if (kind === "whole" && op === "×") {                                // a small pool: pick the one used longest ago
    const pool = range(1, o.small ? 6 : 12).flatMap(start => (o.small ? [2, 3] : [2, 3, 4, 5, 10]).map(step => ({ kind, op, step, start, id: `whole:×:${start}:${step}:` }))).filter(p => termsOf(p, n).every(v => v <= 10000));
    return Object.assign({}, ctx.one(pool, p => `xp:${p.id}`));
  }
  for (let k = 0; k < 200; k++) { const p = makePat(ctx, kind, op, n, o); if (!ctx.last.has(`${tag}:${p.id}`) && !ctx.used.has(`${tag}:${p.id}`)) { ctx.used.add(`${tag}:${p.id}`); return p; } }
  for (let k = 0; k < 200; k++) { const p = makePat(ctx, kind, op, n, o); if (!ctx.used.has(`${tag}:${p.id}`)) { ctx.used.add(`${tag}:${p.id}`); return p; } }
  need(false, "a fresh pattern");
}
const termsLine = (p, t) => t.map(v => termHTML(p, v)).join(", ");
/** Stacked fractions in the text of a page: "2 3/8" and "3/8" outside tags and drawings become a whole number and a stacked fraction. */
function fracify(html) {
  let inSvg = 0;
  return html.split(/(<[^>]+>)/).map(seg => {
    if (seg.startsWith("<")) { if (/^<svg/.test(seg)) inSvg++; if (/^<\/svg/.test(seg)) inSvg--; return seg; }
    if (inSvg) return seg;
    return seg.replace(/(\d+) (\d+)\/(\d+)|(\d+)\/(\d+)/g, (m0, w, n, d, n2, d2) => (w ? `<span class="pfm pfin"><span class="wh">${w}</span>${frac(n, d)}</span>` : `<span class="pfm pfin">${frac(n2, d2)}</span>`));
  }).join("");
}
/** sheet() with stacked fractions in every text. */
const fsheet = (ctx, lv, t, sub, dirs, bodyf, ex, st) => sheet(ctx, lv, t, sub, dirs, k => fracify(bodyf(k)), ex && [fracify(ex[0]), ex[1]], st);
// ---------------------------------------------------------------- drawings
/** A growing picture pattern: figure k has a + d(k − 1) squares, in rows of `per`. */
function figSVG(count, per = 5, s = 11) {
  const p = new Pic(); for (let i = 0; i < count; i++) { const r = Math.floor(i / per), c = i % per; p.poly([[c * s, -r * s], [c * s + s, -r * s], [c * s + s, -r * s - s], [c * s, -r * s - s]], "#dcdcdc", 1.1); }
  p.ext(0, 0).ext(per * s, -s); return p.svg(2);
}
/** A function machine: input arrow, a box with the rule (or ?), output arrow. */
function machineSVG(rule, w = 150) {
  const p = new Pic(); p.add(`<rect x="0" y="-22" width="${w}" height="44" rx="8" fill="#f2f2f2" stroke="${INK}" stroke-width="1.6"/>`).ext(0, -22).ext(w, 22);
  p.text(w / 2, -9, "Rule", 10, "#444", 700); p.text(w / 2, 9, rule, 13, INK, 700);
  p.line(-38, 0, -4, 0, 1.6); p.path("M -10 -5 L -3 0 L -10 5", "none", 1.6); p.text(-40, -12, "In", 10.5, "#444", 400, "start");
  p.line(w + 4, 0, w + 38, 0, 1.6); p.path(`M ${w + 32} -5 L ${w + 39} 0 L ${w + 32} 5`, "none", 1.6); p.text(w + 18, -12, "Out", 10.5, "#444");
  return p.svg(3);
}
/** A number line with jumps from term to term. show: indexes printed under the line; the key prints the rest in red. */
function jumpLineSVG(p, t, show, key, w = 300) {
  const P = new Pic(), lo = t[0], hi = t[t.length - 1], L = 14, R = w - 14, X = v => L + ((v - Math.min(lo, hi)) / Math.abs(hi - lo)) * (R - L);
  P.line(L - 10, 0, R + 10, 0, 1.5);
  t.forEach((v, i) => { const x = X(v); P.line(x, -5, x, 5, 1.3);
    if (show.includes(i)) P.text(x, 18, termTxt(p, v), 11); else { P.add(`<rect x="${f1(x - 17)}" y="9" width="34" height="18" rx="3" fill="none" stroke="#777" stroke-width="1"/>`).ext(x - 17, 27); if (key) P.text(x, 18, termTxt(p, v), 10.5, KEYC, 700); }
    if (i) { const x0 = X(t[i - 1]), mx = (x0 + x) / 2; P.path(`M ${f1(x0)} -6 Q ${f1(mx)} -26 ${f1(x)} -6`, "none", 1.2); P.ext(mx, -20); } });
  return P.svg(3);
}
const tblRow = (head, cells) => `<tr><th>${head}</th>${cells.map(c => `<td>${c}</td>`).join("")}</tr>`;
const pblank = (k, p, v, size = "s") => blank(k, termTxt(p, v), size + (p.kind === "frac" ? " frl" : ""));

// ================================================================ 5.PFA.1.a  identify, describe, extend, create
function buildPFA1a(ctx) {
  const t = "Number Patterns";
  // Level 1: Part A six number patterns (+ and −); Part B two growing picture patterns
  const ops1 = ["+", "+", "−", "+", "−", "−"], P1 = ops1.map((o, i) => freshPat(ctx, "whole", o, 7, "a1", { small: i < 3 }));
  const recA = P1.map((p, i) => { const tt = termsOf(p, 7); return { q: `Write the next two numbers: ${tt.slice(0, 5).map(v => termTxt(p, v)).join(", ")}, __, __`, a: `${termTxt(p, tt[5])}, ${termTxt(p, tt[6])}`, note: `rule: ${pRule(p)}`, chk: { t: "next", pat: patRec(p, 7), shown: 5, expr: `n:${p.id}` } }; });
  const figs = ctx.fresh(range(1, 8).flatMap(a => [2, 3, 4].map(d => ({ a, d }))), 2, x => `fig:${x.a}:${x.d}`);
  const recB = figs.map(f => ({ q: `Picture pattern: figures with ${f.a}, ${f.a + f.d}, ${f.a + 2 * f.d} squares. How many squares in figure 4? Figure 6?`, a: `${f.a + 3 * f.d}; ${f.a + 5 * f.d}`, note: `add ${f.d} each time`, chk: { t: "fig", a: f.a, d: f.d, asks: [4, 6], expr: `fig:${f.a}:${f.d}` } }));
  recC(ctx, 1, recA.concat(recB));
  const s1 = fsheet(ctx, 1, t, "What comes next?", "Find how the numbers change. Write the next two numbers.",
    k => `${part("Part A", "", "Numbers")}<div class="mvrows">${P1.map((p, i) => { const tt = termsOf(p, 7); return `<div class="mrow"><span class="qn">${i + 1})</span><span class="pfat">${tt.slice(0, 5).map(v => termTxt(p, v)).join(", ")},</span>${pblank(k, p, tt[5])}<span>,</span>${pblank(k, p, tt[6])}${i < 2 ? `<span class="small">Rule: ${pRule(p)}</span>` : k ? `<span class="ks ksi">${pRule(p)}</span>` : ""}</div>`; }).join("")}</div>` +
      `${part("Part B", "margin-top:4pt", "Pictures")}<div class="pfafig">${figs.map((f, i) => `<div class="pfafr"><span class="qn">${i + 7})</span>${[1, 2, 3].map(n => `<div class="pfaf"><span class="svgwrap">${figSVG(f.a + (n - 1) * f.d)}</span><span class="small">Figure ${n}</span></div>`).join("")}<div class="pfaq"><div class="psrow">Figure 4: ${blank(k, String(f.a + 3 * f.d), "xs")} squares</div><div class="psrow">Figure 6: ${blank(k, String(f.a + 5 * f.d), "xs")} squares</div></div></div>`).join("")}</div>`,
    [`<span>4, 7, 10, 13, 16 → each number is 3 more. Next: <b>19, 22</b>.</span>`, "4, 7, 10, 13, 16: add 3 each time; next 19, 22."], PB);
  // Level 2: fractions, decimals, and multiplication
  const plan2 = ctx.rng.shuffle([["frac", "+"], ["frac", "−"], ["frac", "+"], ["dec", "+"], ["dec", "−"], ["dec", "+"]]).concat([["whole", "×"], ["whole", "×"]]);
  const P2 = plan2.map(([kd, o]) => freshPat(ctx, kd, o, 6, "a2"));
  recC(ctx, 2, P2.map(p => { const tt = termsOf(p, 6); return { q: `Write the next two terms: ${tt.slice(0, 4).map(v => termTxt(p, v)).join(", ")}, __, __`, a: `${termTxt(p, tt[4])}, ${termTxt(p, tt[5])}`, note: `rule: ${pRule(p)}`, chk: { t: "next", pat: patRec(p, 6), shown: 4, expr: `n2:${p.id}` } }; }));
  const s2 = fsheet(ctx, 2, t, "Fractions and decimals", "Find the rule. Write it. Then write the next two terms. Fractions keep the same denominator.",
    k => `<div class="mvrows">${P2.map((p, i) => { const tt = termsOf(p, 6); return `<div class="mrow pfar"><span class="qn">${i + 1})</span><span class="pfat">${termsLine(p, tt.slice(0, 4))},</span>${p.kind === "frac" ? fbl(k, p, tt[4]) : pblank(k, p, tt[4])}<span>,</span>${p.kind === "frac" ? fbl(k, p, tt[5]) : pblank(k, p, tt[5])}<span class="pfaru">Rule: ${blank(k, pRule(p), "m")}</span></div>`; }).join("")}</div>`,
    [`<span class="exm">${frac(1, 6)}, ${frac(3, 6)}, ${frac(5, 6)}, <span class="pfm"><span class="wh">1</span>${frac(1, 6)}</span></span><span class="exc">Rule: add 2/6. Next: 1 3/6, 1 5/6. &nbsp; 0.25, 0.50, 0.75 → add 0.25.</span>`, "1/6, 3/6, 5/6, 1 1/6: add 2/6; next 1 3/6, 1 5/6. 0.25, 0.50, 0.75: add 0.25."], PB);
  const L3 = pfa1aL3(ctx); recL(ctx, 3, L3, "abcdef");
  const s3 = fsheet(ctx, 3, t, "Make and use patterns", "Read each box. Show your work.",
    k => wpCells([..."abcdef"].map(l => [l, L3[l].html(k)]), ROWS3), [`<span>A function machine uses the same rule on every input: rule "add 4", in 6 → out 10.</span>`, "A function machine uses one rule on every input: add 4, in 6, out 10."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
/** A stacked-fraction answer for a fraction term (mixed numbers allowed). */
function fbl(k, p, v) {
  if (k) return `<span class="pfab">${termHTML(p, v, "key")}</span>`;
  return `<span class="pfab"><span class="pfwb"></span>${fblank(false)}</span>`;
}
function pfa1aL3(ctx) {
  const out = {};
  { const kd = ctx.rng.pick(["whole", "dec", "frac"]), p = freshPat(ctx, kd, ctx.rng.pick(["+", "+", "−"]), 5, "a3a"), tt = termsOf(p, 5);
    out.a = { q: `Make a pattern. Start at ${termTxt(p, p.start)}. Rule: ${pRule(p)}. Write the first five terms.`, a: tt.map(v => termTxt(p, v)).join(", "), note: "", chk: { t: "make", pat: patRec(p, 5), expr: `a3a:${p.id}` },
      html: k => cellbox(k, `Make a pattern. Start at <b>${termTxt(p, p.start)}</b>. Rule: <b>${pRule(p)}</b>. Write the first five terms.`, "", k ? `<div class="ks">${tt.map(v => termTxt(p, v)).join(", ")}</div>` : `<div class="psrow">${termTxt(p, p.start)}, ${range(1, 4).map(() => `<span class="line s"></span>`).join(", ")}</div>`) }; }
  { const o = ctx.rng.pick(["+", "×", "−"]), step = o === "×" ? ctx.rng.int(2, 9) : ctx.rng.int(3, 25), ins = ctx.rng.shuffle(range(o === "−" ? step + 1 : 2, o === "×" ? 12 : step + 40)).slice(0, 4), outs = ins.map(v => (o === "+" ? v + step : o === "−" ? v - step : v * step));
    const rule = `${o === "+" ? "add" : o === "−" ? "subtract" : "multiply by"} ${step}`;
    out.b = { q: `Function machine, rule ${rule}. Inputs ${ins.join(", ")}. Outputs?`, a: outs.join(", "), note: "", chk: { t: "machine", op: o, step, ins, outs, expr: `a3b:${o}:${step}:${ins.join(",")}` },
      html: k => cellbox(k, `Use the function machine. Write each output.`, `<div class="pspic">${machineSVG(rule, 120)}</div><table class="psft pssm pfat2">${tblRow("In", ins)}${tblRow("Out", outs.map(v => (k ? `<span class="key">${v}</span>` : "")))}</table>`) }; }
  { const p = freshPat(ctx, ctx.rng.pick(["whole", "dec"]), ctx.rng.pick(["+", "−"]), 6, "a3c"), tt = termsOf(p, 6), hide = [1, 4];
    out.c = { q: `Find the missing terms: ${tt.map((v, i) => (hide.includes(i) ? "__" : termTxt(p, v))).join(", ")}`, a: hide.map(i => termTxt(p, tt[i])).join(", "), note: `rule: ${pRule(p)}`, chk: { t: "missing", pat: patRec(p, 6), hide, expr: `a3c:${p.id}` },
      html: k => cellbox(k, `Find the missing terms.`, `<div class="psrow pfrow">${tt.map((v, i) => (hide.includes(i) ? pblank(k, p, v, "xs") : termTxt(p, v))).join(", ")}</div>`, `<div class="psrow">Rule: ${blank(k, pRule(p), "m")}</div>`) }; }
  { const p = freshPat(ctx, "dec", "+", 5, "a3d"), tt = termsOf(p, 5), show = [0, 1];
    out.d = { q: `Number line pattern: ${tt.map((v, i) => (show.includes(i) ? termTxt(p, v) : "__")).join(", ")} (equal jumps)`, a: tt.slice(2).map(v => termTxt(p, v)).join(", "), note: `each jump is ${stepTxt(p)}`, chk: { t: "missing", pat: patRec(p, 5), hide: [2, 3, 4], expr: `a3d:${p.id}` },
      html: k => cellbox(k, `The jumps are all the same size. Write the missing numbers.`, `<div class="pspic">${jumpLineSVG(p, tt, show, k, 290)}</div>`, `<div class="psrow">Each jump: ${blank(k, stepTxt(p), "xs")}</div>`) }; }
  { const a = ctx.rng.int(2, 6), d = ctx.rng.int(2, 5), n = ctx.rng.int(8, 10), vals = range(1, 5).map(i => a + (i - 1) * d), hide = [2, 4];
    out.e = { q: `Table: figure 1 to 5 has ${vals.map((v, i) => (hide.includes(i) ? "__" : v)).join(", ")} squares. Missing values? Figure ${n}?`, a: `${hide.map(i => vals[i]).join(", ")}; ${a + (n - 1) * d}`, note: `add ${d} each time`, chk: { t: "figtable", a, d, hide, n, expr: `a3e:${a}:${d}:${n}` },
      html: k => cellbox(k, `Each figure has ${d} more squares than the one before. Fill in the table.`, `<table class="psft pssm pfat2">${tblRow("Figure", range(1, 5))}${tblRow("Squares", vals.map((v, i) => (hide.includes(i) ? (k ? `<span class="key">${v}</span>` : "") : v)))}</table>`, `<div class="psrow">Figure ${n}: ${blank(k, String(a + (n - 1) * d), "xs")} squares</div>`, `${vals[4]} + ${d} + ${d}${n > 7 ? ` + ${d}` : ""}${n > 8 ? ` + ${d}` : ""}${n > 9 ? ` + ${d}` : ""} = ${a + (n - 1) * d}`) }; }
  { const p = freshPat(ctx, "whole", "+", 4, "a3f", { small: true }), tt = termsOf(p, 12), yes = ctx.rng.next() < 0.5, target = yes ? tt[ctx.rng.int(7, 11)] : tt[ctx.rng.int(7, 10)] + ctx.rng.int(1, p.step - 1);
    need(p.step >= 2, "a step that can miss");
    out.f = { q: `Will ${target} be in the pattern ${tt.slice(0, 4).join(", ")}, ...?`, a: yes ? "Yes" : "No", note: `keep adding ${p.step}`, chk: { t: "inpat", pat: patRec(p, 4), target, expr: `a3f:${p.id}:${target}` },
      html: k => cellbox(k, `Will <b>${target}</b> be in this pattern? Keep the pattern going to check.<div class="mq">${tt.slice(0, 4).join(", ")}, ...</div>`, "", `${wline(k)}<div class="row">${words(k, ["Yes", "No"], yes ? 0 : 1)}</div>`, `${tt.slice(4, Math.max(5, tt.findIndex(v => v >= target) + 1)).join(", ")}`) }; }
  return out;
}
register({ code: "5.PFA.1.a", strand: "PFA", title: "Number Patterns", levels: ["What comes next?", "Fractions and decimals", "Make and use patterns"], build: buildPFA1a });

// ================================================================ 5.PFA.1.b  find the rule
const OPW = ["Add", "Subtract", "Multiply by"], opIdx = o => (o === "+" ? 0 : o === "−" ? 1 : 2);
const ruleRow = (k, p) => `<span class="pfaru">${words(k, OPW, opIdx(p.op))}${blank(k, stepTxt(p), "xs")}</span>`;
function buildPFA1b(ctx) {
  const t = "Find the Rule";
  const ops = ctx.rng.shuffle(["+", "+", "+", "−", "−", "−", "+", "−"]), P1 = ops.map((o, i) => freshPat(ctx, "whole", o, 5, "b1", { small: i < 4 }));
  recC(ctx, 1, P1.map(p => ({ q: `Find the rule: ${termsOf(p, 5).map(v => termTxt(p, v)).join(", ")}`, a: cap(pRule(p)), note: "", chk: { t: "rule", pat: patRec(p, 5), expr: `b1:${p.id}` } })));
  const s1 = fsheet(ctx, 1, t, "Add or subtract", "Subtract two numbers next to each other to see how much they change. Circle Add or Subtract. Write the number.",
    k => `<div class="mvrows">${P1.map((p, i) => `<div class="mrow pfar"><span class="qn">${i + 1})</span><span class="pfat">${termsOf(p, 5).map(v => termTxt(p, v)).join(", ")}</span><span class="pfaru">${words(k, OPW.slice(0, 2), opIdx(p.op))}${blank(k, stepTxt(p), "xs")}</span></div>`).join("")}</div>`,
    [`<span>20, 26, 32, 38: 26 − 20 = 6, and the numbers grow. Rule: <span class="words"><span class="exon">Add</span></span> <b>6</b>.</span>`, "20, 26, 32, 38: 26 − 20 = 6 and the numbers grow, so the rule is add 6."], PB);
  const plan2 = ctx.rng.shuffle([["whole", "×"], ["whole", "×"], ["frac", "+"], ["frac", "−"], ["dec", "+"], ["dec", "−"], ["dec", "+"], ["whole", "×"]]), P2 = plan2.map(([kd, o]) => freshPat(ctx, kd, o, 5, "b2"));
  recC(ctx, 2, P2.map(p => ({ q: `Find the rule: ${termsOf(p, 5).map(v => termTxt(p, v)).join(", ")}`, a: cap(pRule(p)), note: "", chk: { t: "rule", pat: patRec(p, 5), expr: `b2:${p.id}` } })));
  const s2 = fsheet(ctx, 2, t, "Add, subtract, or multiply", "Look at how each term changes. Circle the operation. Write the number. A multiply rule makes the change grow bigger each time.",
    k => `<div class="mvrows">${P2.map((p, i) => `<div class="mrow pfar"><span class="qn">${i + 1})</span><span class="pfat">${termsLine(p, termsOf(p, 5))}</span>${ruleRow(k, p)}</div>`).join("")}</div>`,
    [`<span>3, 6, 12, 24: the change grows (3, 6, 12). Each term is 2 times the one before. <span class="words"><span class="exon">Multiply by</span></span> <b>2</b>.</span>`, "3, 6, 12, 24: each term is 2 times the one before, so multiply by 2."], PB);
  const L3 = pfa1bL3(ctx); recL(ctx, 3, L3, "abcdef");
  const s3 = fsheet(ctx, 3, t, "Rules in tables and machines", "Read each box. Test your rule on every pair.",
    k => wpCells([..."abcdef"].map(l => [l, L3[l].html(k)]), ROWS3), [`<span>In 2 → Out 8 could be add 6 or multiply by 4. Test the next pair: In 3 → Out 12 fits multiply by 4.</span>`, "In 2, out 8 could be add 6 or multiply by 4; test the next pair to decide."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
function pfa1bL3(ctx) {
  const out = {}, N = namer(ctx);
  const ioPick = (o, tag) => { for (let k = 0; k < 100; k++) { const step = o === "×" ? ctx.rng.int(2, 9) : ctx.rng.int(2, 30), id = `${tag}:${o}:${step}`; if (!ctx.used.has(id) && !ctx.last.has(id)) { ctx.used.add(id); return step; } } return o === "×" ? 3 : 7; };
  { const o = ctx.rng.pick(["+", "×"]), step = ioPick(o, "io"), ins = range(1, 5), outs = ins.map(v => (o === "+" ? v + step : v * step)), rule = `${o === "+" ? "Add" : "Multiply by"} ${step}`;
    out.a = { q: `Find the rule for the table: in ${ins.join(", ")}; out ${outs.join(", ")}`, a: rule, note: "", chk: { t: "iorule", ins, outs, expr: `ba:${o}:${step}` },
      html: k => cellbox(k, `Find the rule. It works for every pair.`, `<table class="psft pssm pfat2">${tblRow("In", ins)}${tblRow("Out", outs)}</table>`, `<div class="psrow">Rule: ${blank(k, rule, "m")}</div>`) }; }
  { const o = ctx.rng.pick(["+", "−", "×"]), step = ioPick(o, "mm"), ins = ctx.rng.shuffle(range(o === "−" ? step + 2 : 3, o === "×" ? 12 : step + 30)).slice(0, 3), outs = ins.map(v => (o === "+" ? v + step : o === "−" ? v - step : v * step)), rule = `${o === "+" ? "Add" : o === "−" ? "Subtract" : "Multiply by"} ${step}`;
    out.b = { q: `Function machine: ${ins.map((v, i) => `${v} → ${outs[i]}`).join(", ")}. What is the rule?`, a: rule, note: "", chk: { t: "iorule", ins, outs, expr: `bb:${o}:${step}:${ins.join(",")}` },
      html: k => cellbox(k, `What rule is inside the machine?`, `<div class="pspic">${machineSVG(k ? rule : "?", 110)}</div><div class="psrow pfio">${ins.map((v, i) => `${v} → ${outs[i]}`).join(" &nbsp; ")}</div>`, `<div class="psrow">Rule: ${blank(k, rule, "m")}</div>`) }; }
  { let a, m, ins; for (let k = 0; k < 200; k++) { m = ctx.rng.int(2, 6); a = ctx.rng.int(2, 5); if (a * m - a > 0 && !ctx.used.has(`ch:${m}:${a}`)) break; } ctx.used.add(`ch:${m}:${a}`); ins = [a, a + 1, a + 3];
    const outs = ins.map(v => v * m), add1 = outs[0] - ins[0], opts = ctx.rng.shuffle([`Multiply by ${m}`, `Add ${add1}`, `Add ${m}`]), ri = opts.indexOf(`Multiply by ${m}`);
    need(add1 !== m, "different rules");
    out.c = { q: `Which rule fits every pair? ${ins.map((v, i) => `${v} → ${outs[i]}`).join(", ")}. Choices: ${opts.join(" | ")}`, a: `Multiply by ${m}`, note: `add ${add1} works only for the first pair`, chk: { t: "rulefit", ins, outs, opts, ri, expr: `bc:${m}:${a}` },
      html: k => cellbox(k, `Which rule fits <b>every</b> pair? Circle it.`, `<div class="psrow pfio">${ins.map((v, i) => `${v} → ${outs[i]}`).join(" &nbsp; ")}</div><div class="mc1 mcsm psmc">${choices(k, opts, ri, "")}</div>`, "", `Add ${add1} works only for ${ins[0]} → ${outs[0]}.`) }; }
  { const p = freshPat(ctx, ctx.rng.pick(["dec", "frac"]), ctx.rng.pick(["+", "−"]), 4, "bd"), tt = termsOf(p, 4);
    out.d = { q: `Find the rule: ${tt.map(v => termTxt(p, v)).join(", ")}`, a: cap(pRule(p)), note: "", chk: { t: "rule", pat: patRec(p, 4), expr: `bd:${p.id}` },
      html: k => cellbox(k, `Find the rule.<div class="psrow pfrow">${termsLine(p, tt)}</div>`, "", `<div class="psrow ps3w">${words(k, OPW.slice(0, 2), opIdx(p.op))}${blank(k, stepTxt(p), "xs")}</div>`) }; }
  { const p = freshPat(ctx, "whole", ctx.rng.pick(["+", "−"]), 10, "be", { small: true }), tt = termsOf(p, 10);
    out.e = { q: `Pattern: ${tt.slice(0, 4).join(", ")}, ... Find the rule, then the 10th term.`, a: `${cap(pRule(p))}; ${tt[9]}`, note: "", chk: { t: "nth", pat: patRec(p, 10), nth: 10, expr: `be:${p.id}` },
      html: k => cellbox(k, `Find the rule. Then find the <b>10th</b> term.<div class="psrow pfrow">${tt.slice(0, 4).join(", ")}, ...</div>`, "", `<div class="psrow">Rule: ${blank(k, pRule(p), "m")}</div><div class="psrow">10th term: ${blank(k, String(tt[9]), "xs")}</div>`, tt.slice(4).join(", ")) }; }
  { const { a, m } = ctx.one(range(2, 9).flatMap(a => [2, 3, 4].map(m => ({ a, m }))).filter(x => x.a * x.m ** 3 <= 999), x => `rc:${x.a}:${x.m}`), tt = [a, a * m, a * m * m, a * m * m * m], who = N();
    out.f = { q: `${who} says the rule for ${tt.join(", ")} is add ${tt[1] - tt[0]}. Is that right? What is the rule?`, a: `No; multiply by ${m}`, note: `${tt[1]} + ${tt[1] - tt[0]} = ${2 * tt[1] - tt[0]}, not ${tt[2]}`, chk: { t: "rulecheck", terms: tt, claim: { op: "+", step: tt[1] - tt[0] }, ans: { op: "×", step: m }, expr: `bf:${a}:${m}` },
      html: k => cellbox(k, `${who} says the rule for <b>${tt.join(", ")}</b> is <b>add ${tt[1] - tt[0]}</b>. Is that right?`, "", `<div class="row">${words(k, ["Yes", "No"], 1)}</div><div class="psrow">Rule: ${blank(k, `multiply by ${m}`, "m")}</div>`, `${tt[1]} + ${tt[1] - tt[0]} = ${2 * tt[1] - tt[0]}, not ${tt[2]}`) }; }
  return out;
}
register({ code: "5.PFA.1.b", strand: "PFA", title: "Find the Rule", levels: ["Add or subtract", "Add, subtract, or multiply", "Rules in tables and machines"], build: buildPFA1b });

// ================================================================ 5.PFA.1.c  pattern word problems
// stories: [id, kind, op, sentence with {N} {start} {step}, the label for the table, the unit, what the steps are]
const PSTORY = [
  ["save", "whole", "+", "{N} has ${start} after week 1. {N} saves ${step} more each week.", "Dollars", "dollars", "Week", "How many dollars does {N} have after week {n}?"],
  ["read", "whole", "+", "{N} has read {start} pages after day 1. {N} reads {step} more pages each day.", "Pages", "pages", "Day", "How many pages has {N} read after day {n}?"],
  ["tank", "whole", "−", "A tank holds {start} gallons after hour 1. It drains {step} gallons each hour.", "Gallons", "gallons", "Hour", "How many gallons are in the tank after hour {n}?"],
  ["laps", "whole", "+", "{N} swims {start} laps in week 1. {N} swims {step} more laps each week after that.", "Laps", "laps", "Week", "How many laps does {N} swim in week {n}?"],
  ["cards", "whole", "+", "{N} has {start} baseball cards after month 1. {N} gets {step} more each month.", "Cards", "cards", "Month", "How many cards does {N} have after month {n}?"],
  ["seats", "whole", "+", "Row 1 of a theater has {start} seats. Each row has {step} more seats than the row before.", "Seats", "seats", "Row", "How many seats are in row {n}?"],
  ["cookies", "whole", "−", "A jar has {start} cookies after day 1. The family eats {step} cookies each day.", "Cookies", "cookies", "Day", "How many cookies are in the jar after day {n}?"],
  ["steps", "whole", "+", "{N} walks {start} steps on day 1. Each day {N} walks {step} more steps.", "Steps", "steps", "Day", "How many steps does {N} walk on day {n}?"],
  ["tickets", "whole", "−", "There are {start} tickets left after hour 1. {step} tickets sell each hour.", "Tickets", "tickets", "Hour", "How many tickets are left after hour {n}?"],
  ["plant", "dec", "+", "A plant is {start} centimeters tall in week 1. It grows {step} centimeters each week.", "Height (cm)", "centimeters", "Week", "How tall is the plant in week {n}?"],
  ["candle", "dec", "−", "A candle is {start} inches tall after hour 1. It burns {step} inch each hour.", "Height (in.)", "inches", "Hour", "How tall is the candle after hour {n}?"],
  ["run", "dec", "+", "{N} runs {start} miles in week 1. Each week {N} runs {step} mile more.", "Miles", "miles", "Week", "How many miles does {N} run in week {n}?"],
  ["juice", "dec", "−", "A pitcher has {start} liters of juice after cup 1. Each cup uses {step} liter.", "Liters", "liters", "Cup", "How many liters are left after cup {n}?"],
  ["rain", "dec", "+", "The rain gauge shows {start} inches after hour 1. It rains {step} inch more each hour.", "Inches", "inches", "Hour", "How many inches does the gauge show after hour {n}?"],
  ["flour", "frac", "+", "One batch of muffins uses {step} cup of flour. {N} makes one batch after another.", "Cups in all", "cups", "Batch", "How many cups of flour does {N} use in all for {n} batches?"],
  ["walk", "frac", "+", "{N} walks {start} miles on day 1. Each day {N} walks {step} mile more.", "Miles", "miles", "Day", "How many miles does {N} walk on day {n}?"],
  ["paint", "frac", "−", "A can holds {start} gallons of paint after wall 1. Each wall uses {step} gallon.", "Gallons", "gallons", "Wall", "How many gallons are left after wall {n}?"],
  ["ribbon", "frac", "−", "A spool has {start} yards of ribbon after bow 1. Each bow uses {step} yard.", "Yards left", "yards", "Bow", "How many yards are left after bow {n}?"],
  ["money2", "dec", "+", "{N} has ${start} in a jar after week 1. {N} adds ${step} each week.", "Dollars", "dollars", "Week", "How many dollars are in the jar after week {n}?"],
  ["ice", "frac", "+", "A puppy eats {step} cup of food at each meal.", "Cups in all", "cups", "Meal", "How many cups has the puppy eaten in all after meal {n}?"],
];
function storyPat(ctx, s, n, o = {}) {
  for (let k = 0; k < 200; k++) {
    let p = makePat(ctx, s[1], s[2], n, o);
    if (s[1] === "dec" && /\$/.test(s[3])) { const step = ctx.rng.pick([25, 50, 75, 125, 150]); p = { kind: "dec", op: s[2], places: 2, step, start: ctx.rng.int(4, 40) * 25 }; p.id = `dec:${p.op}:${p.start}:${step}:2`; }
    if (s[0] === "flour" || s[0] === "ice") p.start = p.step;                         // the first batch uses one step
    if (s[1] === "dec" && /inch|mile|liter|centimeter/.test(s[3]) && p.places === 2 && ![25, 50, 75].concat(s[0] === "rain" ? [5, 15] : []).includes(p.step)) continue;
    if (s[1] === "frac" && p.start % p.den === 0) continue;                       // "1 miles" never appears: the start is a fraction
    if (s[1] === "frac" && /mile|cup|gallon|yard/.test(s[3]) && ![2, 3, 4, 8].includes(p.den)) continue;
    const t = termsOf(p, n); if (t.some(v => v <= 0)) continue;
    if (s[1] === "whole" && (p.start > 500 || p.step > 50)) continue;
    return p;
  }
  need(false, "story pattern");
}
const storyText = (s, p, who) => s[3].replace(/\{N\}/g, who).replace("{start}", termTxt(p, p.start)).replace("{step}", stepTxt(p));
function buildPFA1c(ctx) {
  const t = "Pattern Word Problems";
  const N = namer(ctx);
  // Level 1: whole-number stories with a table (weeks 1–5; two filled in)
  const S1 = ctx.fresh(PSTORY.filter(s => s[1] === "whole"), 6, s => `c1:${s[0]}`);
  const L1 = S1.map(s => { const p = storyPat(ctx, s, 5, { small: true }), tt = termsOf(p, 5), who = N(), txt = storyText(s, p, who);
    return { q: `${txt} Fill in the table for ${s[6].toLowerCase()}s 1 to 5.`, a: tt.map(v => termTxt(p, v)).join(", "), note: `rule: ${pRule(p)}`, chk: { t: "story", pat: patRec(p, 5), expr: `c1:${s[0]}:${p.id}` }, s, p, tt, txt }; });
  recC(ctx, 1, L1);
  const s1 = fsheet(ctx, 1, t, "Fill the table", "Read the story. Find the rule. Fill in the table.",
    k => wpCells(numbered(L1.map(it => cellbox(k, it.txt, `<table class="psft pssm pfat2">${tblRow(it.s[6], range(1, 5))}${tblRow(it.s[4], it.tt.map((v, i) => (i < 2 ? termTxt(it.p, v) : k ? `<span class="key">${termTxt(it.p, v)}</span>` : "")))}</table>`, `<div class="psrow">Rule: ${blank(k, pRule(it.p), "m")}</div>`))), ROWS3),
    [`<span>"Ana has $8 after week 1 and saves $3 more each week." Rule: add 3. Weeks 1 to 5: 8, 11, 14, 17, 20.</span>`, "Ana has $8 after week 1 and saves $3 each week: add 3; 8, 11, 14, 17, 20."], PB);
  // Level 2: decimal and fraction stories; find a later term
  const S2 = ctx.fresh(PSTORY.filter(s => s[1] !== "whole"), 6, s => `c2:${s[0]}`);
  const L2 = S2.map(s => { const n = ctx.rng.int(5, 6), p = storyPat(ctx, s, n), tt = termsOf(p, n), who = N(), txt = storyText(s, p, who), w = s[6].toLowerCase();
    const qq = s[7].replace("{N}", who).replace("{n}", n);
    return { q: `${txt} ${qq}`, a: `${termTxt(p, tt[n - 1])} ${s[5]}`, note: tt.map(v => termTxt(p, v)).join(", "), chk: { t: "storyn", pat: patRec(p, n), nth: n, expr: `c2:${s[0]}:${p.id}` }, s, p, tt, txt, n, w, qq }; });
  recC(ctx, 2, L2);
  const s2 = fsheet(ctx, 2, t, "Fractions and decimals", "Read the story. Keep adding or subtracting the same amount. Show the terms you find.",
    k => wpCells(numbered(L2.map(it => cellbox(k, `${it.txt} <b>${it.qq}</b>`, "", `${k ? "" : wline(k)}<div class="psrow">${pblank(k, it.p, it.tt[it.n - 1])} ${it.s[5]}</div>`, it.tt.map(v => termTxt(it.p, v)).join(", ")))), ROWS3),
    [`<span>A plant is 2.5 cm in week 1 and grows 0.5 cm each week: 2.5, 3.0, 3.5, 4.0. Week 4: <b>4.0 cm</b>.</span>`, "2.5 cm in week 1, growing 0.5 cm a week: 2.5, 3.0, 3.5, 4.0; week 4 is 4.0 cm."], PB);
  const L3 = pfa1cL3(ctx); recL(ctx, 3, L3, "abcdef");
  const s3 = fsheet(ctx, 3, t, "Use the pattern", "Read each box. Make a table or a list if it helps. Show your work.",
    k => wpCells([..."abcdef"].map(l => [l, L3[l].html(k)]), ROWS3), [`<span>To find when a pattern reaches a number, keep writing terms and count them.</span>`, "To find when a pattern reaches a number, keep writing terms and count."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
function pfa1cL3(ctx) {
  const out = {}, N = namer(ctx);
  { const who = N(), start = ctx.rng.int(3, 20), step = ctx.rng.int(3, 9), wk = ctx.rng.int(6, 10), goal = start + step * (wk - 1) - ctx.rng.int(0, step - 1);
    const tt = range(1, wk).map(i => start + step * (i - 1));
    out.a = { q: `${who} has $${start} after week 1 and saves $${step} each week. In which week will ${who} first have $${goal} or more?`, a: `week ${wk}`, note: tt.join(", "), chk: { t: "reach", start, step, goal, ans: wk, expr: `ca:${start}:${step}:${goal}` },
      html: k => cellbox(k, `${who} has $${start} after week 1 and saves $${step} each week. In which week will ${who} first have <b>$${goal}</b> or more?`, "", `${k ? "" : wline(k)}<div class="psrow">Week ${blank(k, String(wk), "xs")}</div>`, tt.join(", ")) }; }
  { const a = N(), b = N(); let sa, da, sb, db, w; for (let k = 0; k < 300; k++) { sa = ctx.rng.int(10, 30); da = ctx.rng.int(2, 4); sb = ctx.rng.int(2, 12); db = ctx.rng.int(da + 1, da + 4); const diff = sa - sb, dd = db - da; if (diff > 0 && diff % dd === 0 && diff / dd + 1 <= 8) { w = diff / dd + 1; break; } w = null; }
    need(w, "patterns that meet");
    out.b = { q: `${a} has ${sa} stamps and gets ${da} more each week. ${b} has ${sb} stamps and gets ${db} more each week. (Week 1 shows the starting numbers.) In which week will they have the same number?`, a: `week ${w} (${sa + da * (w - 1)} stamps each)`, note: "", chk: { t: "meet", sa, da, sb, db, ans: w, expr: `cb:${sa}:${da}:${sb}:${db}` },
      html: k => cellbox(k, `Week 1: ${a} has <b>${sa}</b> stamps and ${b} has <b>${sb}</b>. Each week ${a} gets <b>${da}</b> more and ${b} gets <b>${db}</b> more. In which week will they have the same number?`, "", `<div class="psrow">Week ${blank(k, String(w), "xs")} (${blank(k, String(sa + da * (w - 1)), "xs")} stamps each)</div>`) }; }
  { const s = ctx.one(PSTORY.filter(x => x[2] === "−" && x[1] !== "whole"), x => `cc:${x[0]}`), n = ctx.rng.int(5, 7), p = storyPat(ctx, s, n), tt = termsOf(p, n), who = N();
    const qq = s[7].replace("{N}", who).replace("{n}", n);
    out.c = { q: `${storyText(s, p, who)} ${qq}`, a: `${termTxt(p, tt[n - 1])} ${s[5]}`, note: tt.map(v => termTxt(p, v)).join(", "), chk: { t: "storyn", pat: patRec(p, n), nth: n, expr: `cc:${s[0]}:${p.id}` },
      html: k => cellbox(k, `${storyText(s, p, who)} <b>${qq}</b>`, "", `<div class="psrow">${pblank(k, p, tt[n - 1])} ${s[5]}</div>`, tt.map(v => termTxt(p, v)).join(", ")) }; }
  { const m = ctx.rng.pick([2, 3]), a = ctx.rng.int(2, 6), n = ctx.rng.int(4, 6), tt = range(1, n).map(i => a * m ** (i - 1));
    const th = ctx.one([["A plant has {a} leaves on day 1.", "day", "leaves"], ["A club has {a} members in month 1.", "month", "members"], ["A sign-up list has {a} names on day 1.", "day", "names"], ["A pond has {a} lily pads in week 1.", "week", "lily pads"], ["A jar has {a} beads in round 1.", "round", "beads"]], x => `cd:${x[2]}`);
    const mw = m === 2 ? "doubles (multiplies by 2)" : "triples (multiplies by 3)", txt = `${th[0].replace("{a}", a)} The number of ${th[2]} ${mw} each ${th[1]}.`, qq = `How many ${th[2]} on ${th[1]} ${n}?`;
    out.d = { q: `${txt} ${qq}`, a: `${tt[n - 1]} ${th[2]}`, note: tt.join(", "), chk: { t: "storyn", pat: { kind: "whole", op: "×", step: m, start: a, n }, nth: n, expr: `cd:${a}:${m}:${n}:${th[2]}` },
      html: k => cellbox(k, `${txt} <b>${qq}</b>`, "", `<div class="psrow">${blank(k, String(tt[n - 1]), "xs")} ${th[2]}</div>`, tt.join(", ")) }; }
  { const start = ctx.rng.int(20, 60), step = ctx.rng.int(6, 15), lim = ctx.rng.pick([100, 150, 200]), tt = []; let v = start; while (v <= lim) { tt.push(v); v += step; } tt.push(v);
    const wk = tt.length, who = N();
    out.e = { q: `${who} reads ${start} pages in week 1 and ${step} more pages each week after that (a running total). In which week does the total first go over ${lim}?`, a: `week ${wk} (${v} pages)`, note: tt.join(", "), chk: { t: "over", start, step, lim, ans: wk, expr: `ce:${start}:${step}:${lim}` },
      html: k => cellbox(k, `${who}'s reading total is <b>${start}</b> pages after week 1. It grows by <b>${step}</b> pages each week. In which week does the total first go <b>over ${lim}</b>?`, "", `${k ? "" : wline(k)}<div class="psrow">Week ${blank(k, String(wk), "xs")}</div>`, tt.join(", ")) }; }
  { const s = ctx.one(PSTORY.filter(x => x[1] === "whole" && x[2] === "+"), x => `cf:${x[0]}`), p = storyPat(ctx, s, 6, { small: true }), tt = termsOf(p, 6), who = N(), miss = ctx.rng.int(2, 4);
    out.f = { q: `${storyText(s, p, who)} The table shows ${s[6].toLowerCase()}s 1 to 6: ${tt.map((v, i) => (i === miss ? "__" : v)).join(", ")}. What is missing? What is the rule?`, a: `${tt[miss]}; ${pRule(p)}`, note: "", chk: { t: "missing", pat: patRec(p, 6), hide: [miss], expr: `cf:${s[0]}:${p.id}` },
      html: k => cellbox(k, storyText(s, p, who), `<table class="psft pssm pfat2">${tblRow(s[6], range(1, 6))}${tblRow(s[4], tt.map((v, i) => (i === miss ? (k ? `<span class="key">${v}</span>` : "") : v)))}</table>`, `<div class="psrow">Rule: ${blank(k, pRule(p), "m")}</div>`) }; }
  return out;
}
register({ code: "5.PFA.1.c", strand: "PFA", title: "Pattern Word Problems", levels: ["Fill the table", "Fractions and decimals", "Use the pattern"], build: buildPFA1c });

// ================================================================ 5.PFA.1  review
function buildPFA1(ctx) {
  const t = "Patterns Review";
  const pA = freshPat(ctx, "whole", "+", 6, "r1", { small: true }), pB = freshPat(ctx, "whole", "−", 6, "r1", { small: true }), pC = freshPat(ctx, "dec", "+", 6, "r1"), pD = freshPat(ctx, "whole", "×", 5, "r1", { small: true });
  const B3 = pfa1bL3(ctx), A3 = pfa1aL3(ctx);
  const nx = (p, n) => { const tt = termsOf(p, n); return { q: `Next two terms: ${tt.slice(0, n - 2).map(v => termTxt(p, v)).join(", ")}`, a: `${termTxt(p, tt[n - 2])}, ${termTxt(p, tt[n - 1])}`, note: `rule: ${pRule(p)}`, chk: { t: "next", pat: patRec(p, n), shown: n - 2, expr: `r:${p.id}` },
    html: k => cellbox(k, `Write the next two terms.<div class="psrow pfrow">${termsLine(p, tt.slice(0, n - 2))}, ${p.kind === "frac" ? fbl(k, p, tt[n - 2]) : pblank(k, p, tt[n - 2], "xs")}, ${p.kind === "frac" ? fbl(k, p, tt[n - 1]) : pblank(k, p, tt[n - 1], "xs")}</div>`, "", "", `rule: ${pRule(p)}`) }; };
  const rl = p => ({ q: `Find the rule: ${termsOf(p, 5).map(v => termTxt(p, v)).join(", ")}`, a: cap(pRule(p)), note: "", chk: { t: "rule", pat: patRec(p, 5), expr: `rr:${p.id}` }, html: k => cellbox(k, `Find the rule.<div class="psrow pfrow">${termsLine(p, termsOf(p, 5))}</div>`, "", `<div class="psrow ps3w">${words(k, OPW, opIdx(p.op))}${blank(k, stepTxt(p), "xs")}</div>`) });
  const items1 = [nx(pA, 6), nx(pB, 6), rl(pD), A3.b, A3.e, nx(pC, 6)];
  recC(ctx, 1, items1);
  const s1 = fsheet(ctx, 1, t, "Mixed review", "Read the direction in each box.",
    k => wpCells(numbered(items1.map(it => it.html(k))), ROWS3), [exParts([["Add", "terms grow by the same amount"], ["Subtract", "terms shrink by the same amount"], ["Multiply", "the change keeps growing"]]), "Add: terms grow by the same amount. Subtract: they shrink by the same amount. Multiply: the change keeps growing."], PB);
  const C3 = pfa1cL3(ctx), pE = freshPat(ctx, "frac", "+", 6, "r2"), pF = freshPat(ctx, "dec", "−", 5, "r2");
  const items2 = [nx(pE, 6), rl(pF), B3.a, B3.c, C3.c, A3.c];
  recC(ctx, 2, items2);
  const s2 = fsheet(ctx, 2, t, "Mixed review", "Read the direction in each box. Show your thinking.",
    k => wpCells(numbered(items2.map(it => it.html(k))), ROWS3), [exParts([["Fractions", "keep the same denominator"], ["Test", "check the rule on every pair"]]), "Fractions keep the same denominator. Check a rule on every pair."], PB);
  const A3b = pfa1aL3(ctx), B3b = pfa1bL3(ctx), C3b = pfa1cL3(ctx);
  const L3 = { a: A3b.a, b: A3b.f, c: B3b.e, d: B3b.f, e: C3b.a, f: C3b.b };
  recL(ctx, 3, L3, "abcdef");
  const s3 = fsheet(ctx, 3, t, "Mixed review", "Read each box. Show your work or explain.",
    k => wpCells([..."abcdef"].map(l => [l, L3[l].html(k)]), ROWS3), [`<span>Write the terms in a list or table. Count them to answer "which week" questions.</span>`, "Write the terms in a list or table and count them for which-week questions."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "5.PFA.1", strand: "PFA", title: "Patterns Review", levels: ["Mixed review", "Mixed review", "Mixed review"], parent: ["5.PFA.1.a", "5.PFA.1.b", "5.PFA.1.c"], build: buildPFA1 });

// ============================================================================================
// pfa2.js — 5.PFA.2, variables in contextual problems (codes 68–72):
//   a a variable (box, letter, or symbol) stands for an unknown quantity
//   b write a one-variable, one-operation equation for a story
//   c write a one-variable, one-operation expression for a phrase
//   d write a word problem for a given equation
// Our limits: one variable and one operation; whole numbers; sums and differences to 100; products and
// dividends to 144 (basic facts to 12 × 12). Finding the unknown uses a related fact (no formal solving steps).
// ============================================================================================
const VARS = ["n", "b", "c", "k", "m", "p", "t", "w", "y", "r"];   // no x, so it never looks like ×
const SYMS = ["□", "★", "▲", "●"];
// [things, container, containers]
const OBJS = [["crayons", "box", "boxes"], ["eggs", "carton", "cartons"], ["cookies", "plate", "plates"], ["books", "bin", "bins"], ["marbles", "bag", "bags"], ["pencils", "cup", "cups"],
  ["stickers", "envelope", "envelopes"], ["apples", "basket", "baskets"], ["muffins", "tray", "trays"], ["cards", "pack", "packs"], ["flowers", "vase", "vases"], ["chairs", "row", "rows"],
  ["shells", "bucket", "buckets"], ["beads", "jar", "jars"], ["toy cars", "case", "cases"], ["oranges", "crate", "crates"], ["stamps", "album", "albums"], ["bottles", "pack", "packs"]];
const KINDS = ["join-start", "join-change", "sep-start", "sep-change", "groups-size", "groups-count", "share-total", "share-each"];
/** The equation a story calls for (first form) and its other order, if any. */
function eqOf(kind, v, x, y) {
  return { "join-start": [`${v} + ${x} = ${y}`, `${x} + ${v} = ${y}`], "join-change": [`${x} + ${v} = ${y}`, `${v} + ${x} = ${y}`], "sep-start": [`${v} − ${x} = ${y}`], "sep-change": [`${x} − ${v} = ${y}`],
    "groups-size": [`${x} × ${v} = ${y}`, `${v} × ${x} = ${y}`], "groups-count": [`${v} × ${x} = ${y}`, `${x} × ${v} = ${y}`], "share-total": [`${v} ÷ ${x} = ${y}`], "share-each": [`${x} ÷ ${v} = ${y}`] }[kind];
}
/** Wrong equations that look close (same numbers). */
function wrongEqs(kind, v, x, y) {
  return { "join-start": [`${v} − ${x} = ${y}`, `${x} + ${y} = ${v}`], "join-change": [`${x} − ${v} = ${y}`, `${v} − ${x} = ${y}`], "sep-start": [`${v} + ${x} = ${y}`, `${y} − ${x} = ${v}`],
    "sep-change": [`${x} + ${v} = ${y}`, `${v} − ${x} = ${y}`], "groups-size": [`${x} + ${v} = ${y}`, `${y} × ${x} = ${v}`], "groups-count": [`${v} + ${x} = ${y}`, `${v} ÷ ${x} = ${y}`],
    "share-total": [`${v} × ${x} = ${y}`, `${x} ÷ ${y} = ${v}`], "share-each": [`${x} × ${v} = ${y}`, `${v} ÷ ${x} = ${y}`] }[kind];
}
/** Numbers for a story: x and y given, sol unknown (all whole, inside the limits). */
function storyNums(ctx, kind) {
  for (let k = 0; k < 200; k++) {
    let x, y, sol;
    if (kind === "join-start") { sol = ctx.rng.int(5, 60); x = ctx.rng.int(3, 39); y = sol + x; }
    else if (kind === "join-change") { x = ctx.rng.int(5, 60); sol = ctx.rng.int(3, 39); y = x + sol; }
    else if (kind === "sep-start") { x = ctx.rng.int(3, 39); y = ctx.rng.int(3, 50); sol = x + y; }
    else if (kind === "sep-change") { x = ctx.rng.int(20, 99); sol = ctx.rng.int(3, x - 5); y = x - sol; }
    else if (kind === "groups-size") { x = ctx.rng.int(2, 12); sol = ctx.rng.int(2, 12); y = x * sol; }
    else if (kind === "groups-count") { x = ctx.rng.int(2, 12); sol = ctx.rng.int(2, 12); y = x * sol; }
    else if (kind === "share-total") { x = ctx.rng.int(2, 12); y = ctx.rng.int(2, 12); sol = x * y; }
    else { sol = ctx.rng.int(2, 12); y = ctx.rng.int(2, 12); x = sol * y; }
    if (y > 100 && /join|sep/.test(kind)) continue;
    if (x === y || x === sol || y === sol) continue;
    return { x, y, sol };
  }
  need(false, "story numbers");
}
/** Story sentences for one kind with given numbers. Returns [text, what the variable stands for, two wrong meanings] choices. */
function storyTexts(kind, x, y, who, [o, box, boxes]) {
  return {
    "join-start": [[`${who} had some ${o}. ${who} got ${x} more. Now ${who} has ${y} ${o}.`, `the ${o} ${who} had at first`, [`the ${o} ${who} got`, `the ${o} ${who} has now`]],
      [`Some birds sat on a fence. Then ${x} more birds landed. Now there are ${y} birds.`, "the birds on the fence at first", ["the birds that landed", "the birds there now"]],
      [`A bus had some riders. At the next stop, ${x} more got on. Now there are ${y} riders.`, "the riders on the bus at first", ["the riders who got on", "the riders on the bus now"]]],
    "join-change": [[`${who} had ${x} ${o}. ${who} got some more. Now ${who} has ${y} ${o}.`, `the ${o} ${who} got`, [`the ${o} ${who} had at first`, `the ${o} ${who} has now`]],
      [`There were ${x} cars in the lot. Some more cars came. Now there are ${y} cars.`, "the cars that came", ["the cars in the lot at first", "the cars in the lot now"]],
      [`${who} read ${x} pages in the morning and some more at night. ${who} read ${y} pages in all.`, "the pages read at night", ["the pages read in the morning", "the pages read in all"]]],
    "sep-start": [[`${who} had some ${o}. ${who} gave away ${x}. ${who} has ${y} ${o} left.`, `the ${o} ${who} had at first`, [`the ${o} ${who} gave away`, `the ${o} ${who} has left`]],
      [`A store had some ${o}. It sold ${x}. It has ${y} left.`, `the ${o} the store had at first`, [`the ${o} the store sold`, `the ${o} left`]]],
    "sep-change": [[`${who} had ${x} ${o}. ${who} gave some away. ${who} has ${y} ${o} left.`, `the ${o} ${who} gave away`, [`the ${o} ${who} had at first`, `the ${o} ${who} has left`]],
      [`A tree had ${x} apples. Some fell off. Now the tree has ${y} apples.`, "the apples that fell off", ["the apples on the tree at first", "the apples on the tree now"]]],
    "groups-size": [[`${who} has ${x} ${boxes}. Each ${box} has the same number of ${o}. There are ${y} ${o} in all.`, `the ${o} in each ${box}`, [`the number of ${boxes}`, `the ${o} in all`]]],
    "groups-count": [[`${who} has some ${boxes}. Each ${box} has ${x} ${o}. There are ${y} ${o} in all.`, `the number of ${boxes}`, [`the ${o} in each ${box}`, `the ${o} in all`]]],
    "share-total": [[`${who} puts some ${o} into ${x} ${boxes}, the same number in each. Each ${box} gets ${y} ${o}.`, `the ${o} ${who} had in all`, [`the number of ${boxes}`, `the ${o} in each ${box}`]],
      [`${who} shares some ${o} equally among ${x} friends. Each friend gets ${y}.`, `the ${o} ${who} shared in all`, ["the number of friends", `the ${o} each friend gets`]]],
    "share-each": [[`${who} puts ${x} ${o} into some ${boxes}, with ${y} ${o} in each ${box}.`, `the number of ${boxes}`, [`the ${o} in all`, `the ${o} in each ${box}`]],
      [`${who} shares ${x} ${o} equally among some friends. Each friend gets ${y}.`, "the number of friends", [`the ${o} in all`, `the ${o} each friend gets`]]],
  }[kind];
}
/** Can a story of this kind use these two numbers (a whole-number unknown inside the limits)? */
function numsFit(kind, x, y) {
  if (kind === "join-start" || kind === "join-change") return y > x && y <= 100;
  if (kind === "sep-start") return x + y <= 100;
  if (kind === "sep-change") return x > y && x <= 100;
  if (kind === "groups-size" || kind === "groups-count") return y % x === 0 && y / x >= 2 && y <= 144 && x <= 12 && y / x <= 12;
  if (kind === "share-total") return x * y <= 144 && x <= 12 && y <= 12;
  return x % y === 0 && x / y >= 2 && x <= 144 && x / y <= 12 && y <= 12;     // share-each
}
/** A story of one kind. */
function makeStory(ctx, kind, N, tag = "st", nums = null) {
  const { x, y, sol } = nums || storyNums(ctx, kind), who = N(), ob = ctx.one(OBJS, z => `${tag}o:${z[0]}`), v = ctx.one(VARS, z => `${tag}v:${z}`);
  const [text, mean, wrong] = ctx.rng.pick(storyTexts(kind, x, y, who, ob));
  return { kind, x, y, sol, v, who, text, mean, wrong, eqs: eqOf(kind, v, x, y), bad: wrongEqs(kind, v, x, y) };
}
/** A story for an equation plus two stories with the same numbers that need a different equation. */
function storyWithOthers(ctx, N, tag) {
  for (let k = 0; k < 100; k++) {
    const kind = ctx.rng.pick(KINDS), nums = storyNums(ctx, kind), cand = KINDS.filter(z => numsFit(z, nums.x, nums.y) && !eqOf(z, "v", nums.x, nums.y).includes(eqOf(kind, "v", nums.x, nums.y)[0]));
    if (cand.length < 2) continue;
    const st = makeStory(ctx, kind, N, tag, nums), others = ctx.rng.shuffle(cand).slice(0, 2).map(z => ({ kind: z, text: ctx.rng.pick(storyTexts(z, st.x, st.y, N(), ctx.rng.pick(OBJS)))[0] }));
    return { st, others };
  }
  need(false, "stories with the same numbers");
}
const stChk = st => ({ kind: st.kind, x: st.x, y: st.y });
/** A symbol or letter equation for a basic fact; returns { eq, v, sol }. */
function factEq(ctx, op, v) {
  for (let k = 0; k < 200; k++) {
    let a = ctx.rng.int(2, op === "+" || op === "−" ? 40 : 12), b = ctx.rng.int(2, op === "+" || op === "−" ? 40 : 12), form = ctx.rng.int(0, 1), eq, sol;
    if (op === "+") { sol = form ? a : b; eq = form ? `${v} + ${b} = ${a + b}` : `${a} + ${v} = ${a + b}`; }
    else if (op === "−") { const big = a + b; sol = form ? big : b; eq = form ? `${v} − ${a} = ${b}` : `${big} − ${v} = ${a}`; }
    else if (op === "×") { sol = form ? a : b; eq = form ? `${v} × ${b} = ${a * b}` : `${a} × ${v} = ${a * b}`; }
    else { sol = form ? a * b : b; eq = form ? `${v} ÷ ${a} = ${b}` : `${a * b} ÷ ${v} = ${a}`; }
    if (op === "+" || op === "−") { if (Math.max(a + b, 0) > 80) continue; }
    return { eq, v, sol, op };
  }
  need(false, "fact equation");
}
/** An equation or expression with italic letters only (for inside word ovals). */
const eqI = eq => eq.replace(/\b([a-z])\b/g, "<i>$1</i>");
const eqHTML = eq => `<span class="pfeq">${eq.replace(/([□★▲●])/g, '<span class="pfsym">$1</span>').replace(/\b([a-z])\b/g, "<i>$1</i>")}</span>`;
const unkRec = (f, tag) => ({ q: `What number makes it true? ${f.eq}`, a: String(f.sol), note: "", chk: { t: "unk", eq: f.eq, v: f.v, expr: `${tag}:${f.eq}` } });

// ================================================================ 5.PFA.2.a  a variable is an unknown
function buildPFA2a(ctx) {
  const t = "What a Variable Means";
  const ops = ["+", "+", "−", "−", "×", "×", "÷", "÷"], syms = ctx.rng.shuffle(SYMS.concat(SYMS)).slice(0, 6).concat(ctx.rng.shuffle(VARS).slice(0, 2));
  const F1 = ops.map((o, i) => { for (let k = 0; k < 30; k++) { const f = factEq(ctx, o, syms[i]); if (!ctx.used.has(`u1:${f.eq}`) && !ctx.last.has(`u1:${f.eq}`)) { ctx.used.add(`u1:${f.eq}`); return f; } } return factEq(ctx, o, syms[i]); });
  recC(ctx, 1, F1.map(f => unkRec(f, "u1")));
  const s1 = sheet(ctx, 1, t, "Find the unknown", "A box, a symbol, or a letter stands for a number we do not know yet. Use a fact you know to find it.",
    k => `<div class="mvrows">${F1.map((f, i) => `<div class="mrow"><span class="qn">${i + 1})</span><span class="psmt">${eqHTML(f.eq)}</span><span class="pfans">${eqHTML(f.v)} = ${blank(k, String(f.sol), "xs")}</span></div>`).join("")}</div>`,
    [`<span>${eqHTML("□ + 6 = 15")} &nbsp; Think: 15 − 6 = 9. So ${eqHTML("□")} = <b>9</b>. &nbsp; ${eqHTML("n × 4 = 28")} &nbsp; Think: 28 ÷ 4 = 7. So <i>n</i> = <b>7</b>.</span>`, "□ + 6 = 15: 15 − 6 = 9, so □ = 9. n × 4 = 28: 28 ÷ 4 = 7, so n = 7."], PB);
  // Level 2: what the letter stands for in a story, then its value
  const N = namer(ctx), K2 = ctx.rng.shuffle(KINDS).slice(0, 6);
  const L2 = K2.map(kd => { const st = makeStory(ctx, kd, N, "a2"), opts = ctx.rng.shuffle([st.mean, ...st.wrong]), ri = opts.indexOf(st.mean);
    return { q: `${st.text} In ${st.eqs[0]}, what does ${st.v} stand for? What is ${st.v}?`, a: `${st.mean}; ${st.v} = ${st.sol}`, note: "", chk: { t: "varmean", story: stChk(st), v: st.v, eq: st.eqs[0], opts, ri, right: st.mean, val: st.sol, expr: `a2:${st.eqs[0]}` }, st, opts, ri }; });
  recC(ctx, 2, L2);
  const s2 = sheet(ctx, 2, t, "What does the letter stand for?", "Read the story and the equation. Circle what the letter stands for. Then find its value.",
    k => wpCells(numbered(L2.map(it => cellbox(k, `${it.st.text}<div class="psrow pfq2">${eqHTML(it.st.eqs[0])}<span class="small">What does <i>${it.st.v}</i> stand for?</span></div>`, `<div class="mc1 mcsm psmc">${choices(k, it.opts, it.ri, "")}</div>`, `<div class="psrow"><i>${it.st.v}</i> = ${blank(k, String(it.st.sol), "xs")}</div>`))), ROWS3),
    [`<span>"Kai had some cards. He got 5 more. Now he has 12." ${eqHTML("n + 5 = 12")}: <i>n</i> is the cards Kai had at first. <i>n</i> = <b>7</b>.</span>`, "Kai had some cards, got 5 more, now has 12: n + 5 = 12; n is the cards he had at first; n = 7."], PB);
  const L3 = pfa2aL3(ctx); recL(ctx, 3, L3, "abcdef");
  const s3 = sheet(ctx, 3, t, "Use variables", "Read each box. Show how you know.",
    k => wpCells([..."abcdef"].map(l => [l, L3[l].html(k)]), ROWS3), [`<span>To check a value, put it in for the letter: is 6 × 4 = 24? Yes, so <i>n</i> = 6 works in ${eqHTML("n × 4 = 24")}.</span>`, "To check a value, put it in for the letter: 6 × 4 = 24, so n = 6 works in n × 4 = 24."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
function pfa2aL3(ctx) {
  const out = {}, N = namer(ctx);
  { const v = ctx.one(VARS, z => `a3av:${z}`), f = factEq(ctx, ctx.rng.pick(["×", "+", "−", "÷"]), v), right = ctx.rng.next() < 0.5, test = right ? f.sol : f.sol + ctx.rng.pick([-2, -1, 1, 2]);
    out.a = { q: `Is ${v} = ${test} true for ${f.eq}?`, a: right ? "Yes" : `No; ${f.sol}`, note: "", chk: { t: "unkcheck", eq: f.eq, v, test, expr: `a3a:${f.eq}:${test}` },
      html: k => cellbox(k, `Does <b><i>${v}</i> = ${test}</b> make this equation true?<div class="mq">${eqHTML(f.eq)}</div>`, "", `<div class="row">${words(k, ["Yes", "No"], right ? 0 : 1)}</div><div class="psrow">If not, <i>${v}</i> = ${blank(k, right ? "" : String(f.sol), "xs")}</div>`, `put ${test} in for ${v}`) }; }
  { const v = ctx.one(VARS, z => `a3bv:${z}`), f = factEq(ctx, ctx.rng.pick(["÷", "×", "−"]), v), opts = ctx.rng.shuffle([f.sol, f.sol + ctx.rng.int(1, 3), Math.max(0, f.sol - ctx.rng.int(1, 3)) || f.sol + 4].map(String)), ri = opts.indexOf(String(f.sol));
    need(new Set(opts).size === 3, "three different values");
    out.b = { q: `Which value of ${v} makes ${f.eq} true? ${opts.join(" | ")}`, a: String(f.sol), note: "", chk: { t: "unkpick", eq: f.eq, v, opts, expr: `a3b:${f.eq}` },
      html: k => cellbox(k, `Which value of <i>${v}</i> makes the equation true? Circle it.<div class="mq">${eqHTML(f.eq)}</div>`, "", `<div class="row">${words(k, opts, ri)}</div>`) }; }
  { const v = ctx.one(VARS, z => `a3cv:${z}`), f1 = factEq(ctx, "+", v); let f2; for (let k = 0; k < 50; k++) { f2 = factEq(ctx, "×", v); if (f2.sol !== f1.sol) break; }
    out.c = { q: `The same letter can stand for different numbers in different equations. ${f1.eq}. ${f2.eq}. Find ${v} in each.`, a: `${f1.sol}; ${f2.sol}`, note: "", chk: { t: "unk2", eqs: [f1.eq, f2.eq], v, expr: `a3c:${f1.eq}:${f2.eq}` },
      html: k => cellbox(k, `A letter stands for the unknown <b>in that equation</b>. Find <i>${v}</i> in each one.`, `<div class="psrow pfeqr">${eqHTML(f1.eq)}<span class="pfans"><i>${v}</i> = ${blank(k, String(f1.sol), "xs")}</span></div><div class="psrow pfeqr">${eqHTML(f2.eq)}<span class="pfans"><i>${v}</i> = ${blank(k, String(f2.sol), "xs")}</span></div>`) }; }
  { const st = makeStory(ctx, ctx.rng.pick(KINDS), N, "a3d"), opts = ctx.rng.shuffle([st.mean, ...st.wrong]), ri = opts.indexOf(st.mean);
    out.d = { q: `${st.text} In ${st.eqs[0]}, what does ${st.v} stand for?`, a: st.mean, note: "", chk: { t: "varmean", story: stChk(st), v: st.v, eq: st.eqs[0], opts, ri, right: st.mean, expr: `a3d:${st.eqs[0]}` },
      html: k => cellbox(k, `${st.text}<div class="mq">${eqHTML(st.eqs[0])}</div>What does <i>${st.v}</i> stand for? Circle it.`, `<div class="mc1 mcsm psmc">${choices(k, opts, ri, "")}</div>`) }; }
  { const st = makeStory(ctx, ctx.rng.pick(KINDS), N, "a3e");
    out.e = { q: `${st.text} Write what ${st.v} stands for in ${st.eqs[0]}.`, a: `${st.mean} (${st.v} = ${st.sol})`, note: "", chk: { t: "varmean", story: stChk(st), v: st.v, eq: st.eqs[0], opts: [st.mean], ri: 0, right: st.mean, expr: `a3e:${st.eqs[0]}` },
      html: k => cellbox(k, `${st.text}<div class="mq">${eqHTML(st.eqs[0])}</div>Write what <i>${st.v}</i> stands for.`, "", k ? `<div class="ks"><i>${st.v}</i> is ${st.mean} (${st.v} = ${st.sol})</div>` : wline(k)) }; }
  { const fs = [factEq(ctx, ctx.rng.pick(["−", "+"]), ctx.rng.pick(SYMS)), factEq(ctx, ctx.rng.pick(["×", "÷"]), ctx.rng.pick(SYMS))];
    out.f = { q: `Find each unknown: ${fs.map(f => f.eq).join("; ")}`, a: fs.map(f => f.sol).join("; "), note: "", chk: { t: "unk2s", eqs: fs.map(f => f.eq), vs: fs.map(f => f.v), expr: `a3f:${fs.map(f => f.eq).join("|")}` },
      html: k => cellbox(k, `Find the number each symbol stands for.`, fs.map(f => `<div class="psrow pfeqr">${eqHTML(f.eq)}<span class="pfans">${eqHTML(f.v)} = ${blank(k, String(f.sol), "xs")}</span></div>`).join("")) }; }
  return out;
}
register({ code: "5.PFA.2.a", strand: "PFA", title: "What a Variable Means", levels: ["Find the unknown", "What does the letter stand for?", "Use variables"], build: buildPFA2a });

// ================================================================ 5.PFA.2.b  write an equation for a story
function buildPFA2b(ctx) {
  const t = "Write an Equation";
  const N = namer(ctx);
  const L1 = ctx.rng.shuffle(KINDS).slice(0, 6).map(kd => { const st = makeStory(ctx, kd, N, "b1"), opts = ctx.rng.shuffle([st.eqs[0], ...st.bad]), ri = opts.indexOf(st.eqs[0]);
    return { q: `${st.text} Let ${st.v} be the unknown. Which equation matches? ${opts.join(" | ")}`, a: st.eqs[0], note: "", chk: { t: "storyeq", story: stChk(st), v: st.v, opts, ri, expr: `b1:${st.eqs[0]}` }, st, opts, ri }; });
  recC(ctx, 1, L1);
  const s1 = sheet(ctx, 1, t, "Choose the equation", "Read the story. Find what is unknown. Circle the equation that matches the story.",
    k => wpCells(numbered(L1.map(it => cellbox(k, `${it.st.text} Let <i>${it.st.v}</i> be the unknown.`, `<div class="mc1 mcsm psmc pfeqc">${choices(k, it.opts.map(eqHTML), it.ri, "")}</div>`))), ROWS3),
    [`<span>"Lee had some pens. He gave away 4. He has 9 left." Unknown: the pens at first. ${eqHTML("n − 4 = 9")}</span>`, "Lee had some pens, gave away 4, has 9 left: n − 4 = 9."], PB);
  const L2 = ctx.rng.shuffle(KINDS).slice(0, 6).map(kd => { const st = makeStory(ctx, kd, N, "b2");
    return { q: `${st.text} Write an equation. Use ${st.v} for the unknown.`, a: st.eqs[0] + (st.eqs[1] ? ` (or ${st.eqs[1]})` : ""), note: `${st.v} is ${st.mean}`, chk: { t: "storyeq", story: stChk(st), v: st.v, expr: `b2:${st.eqs[0]}` }, st }; });
  recC(ctx, 2, L2);
  const s2 = sheet(ctx, 2, t, "Write the equation", "Read the story. Use the letter for the number you do not know. Write one equation with one operation.",
    k => wpCells(numbered(L2.map(it => cellbox(k, `${it.st.text}<br>Use <b><i>${it.st.v}</i></b> for the unknown.`, "", `<div class="psrow">Equation: ${blank(k, it.a.replace(/ \(or .*\)$/, ""), "m")}</div>${k && it.st.eqs[1] ? `<div class="ks">or ${it.st.eqs[1]}</div>` : ""}`, `${it.st.v} is ${it.st.mean}`))), ROWS3),
    [`<span>"There are 6 boxes with the same number of pens in each. There are 48 pens." Use <i>p</i>: ${eqHTML("6 × p = 48")}</span>`, "6 boxes, the same number in each, 48 pens in all: 6 × p = 48."], PB);
  const L3 = pfa2bL3(ctx); recL(ctx, 3, L3, "abcdef");
  const s3 = sheet(ctx, 3, t, "Equations and stories", "Read each box. Show your thinking.",
    k => wpCells([..."abcdef"].map(l => [l, L3[l].html(k)]), ROWS3), [`<span>An <b>equation</b> has an equal sign: ${eqHTML("n + 7 = 12")}. An <b>expression</b> does not: ${eqHTML("n + 7")}.</span>`, "An equation has an equal sign (n + 7 = 12); an expression does not (n + 7)."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
function pfa2bL3(ctx) {
  const out = {}, N = namer(ctx);
  const wr = (key, kd) => { const st = makeStory(ctx, kd, N, key);
    return { q: `${st.text} Write an equation. Use ${st.v} for the unknown.`, a: st.eqs[0] + (st.eqs[1] ? ` (or ${st.eqs[1]})` : ""), note: "", chk: { t: "storyeq", story: stChk(st), v: st.v, expr: `${key}:${st.eqs[0]}` },
      html: k => cellbox(k, `${st.text} Use <b><i>${st.v}</i></b> for the unknown.`, "", `<div class="psrow">Equation: ${blank(k, st.eqs[0], "m")}</div>${k && st.eqs[1] ? `<div class="ks">or ${st.eqs[1]}</div>` : ""}`) }; };
  out.a = wr("b3a", ctx.rng.pick(["groups-size", "groups-count"]));
  out.b = wr("b3b", ctx.rng.pick(["share-total", "share-each"]));
  { const { st, others } = storyWithOthers(ctx, N, "b3c"), texts = [st.text, ...others.map(o => o.text)], kinds = [st.kind, ...others.map(o => o.kind)], order = ctx.rng.shuffle([0, 1, 2]), ri = order.indexOf(0);
    out.c = { q: `Which story matches ${st.eqs[0]}? ${order.map(i => texts[i]).join(" | ")}`, a: texts[0], note: "", chk: { t: "eqstory", eq: st.eqs[0], v: st.v, stories: order.map(i => ({ kind: kinds[i], x: st.x, y: st.y })), ri, expr: `b3c:${st.eqs[0]}` },
      html: k => cellbox(k, `Which story matches ${eqHTML(st.eqs[0])}? Circle it.`, `<div class="mc1 mcsm psmc pfst">${choices(k, order.map(i => texts[i]), ri, "")}</div>`) }; }
  { const kd = ctx.rng.pick(["join-start", "sep-start", "groups-count", "share-total"]), st = makeStory(ctx, kd, N, "b3d"), wrong = st.bad[0], who = N();
    out.d = { q: `${st.text} ${who} wrote ${wrong}. Is that right? Write the right equation.`, a: `No; ${st.eqs[0]}`, note: `${st.v} is ${st.mean}`, chk: { t: "storyeq", story: stChk(st), v: st.v, expr: `b3d:${st.eqs[0]}` },
      html: k => cellbox(k, `${st.text}<br>${who} wrote ${eqHTML(wrong)}. Is that right?`, "", `<div class="row">${words(k, ["Yes", "No"], 1)}</div><div class="psrow">Right equation: ${blank(k, st.eqs[0], "m")}</div>`, `${st.v} is ${st.mean}`) }; }
  { const st = makeStory(ctx, ctx.rng.pick(KINDS), N, "b3e");
    out.e = { q: `${st.text} Write an equation with ${st.v}. Tell what ${st.v} stands for.`, a: `${st.eqs[0]}; ${st.v} is ${st.mean}`, note: "", chk: { t: "storyeq", story: stChk(st), v: st.v, expr: `b3e:${st.eqs[0]}` },
      html: k => cellbox(k, `${st.text}`, "", `<div class="psrow">Equation: ${blank(k, st.eqs[0], "m")}</div><div class="psrow"><i>${st.v}</i> stands for</div>${k ? `<div class="ks">${st.mean}</div>` : wline(k)}`) }; }
  { const v = ctx.one(VARS, z => `b3fv:${z}`), f = factEq(ctx, ctx.rng.pick(["+", "−", "×"]), v), ex = f.eq.split(" = ")[0], nums = f.eq.match(/\d+/g), opts = ctx.rng.shuffle([f.eq, ex, `${nums[0]} ${f.eq.includes("+") ? "+" : f.eq.includes("−") ? "−" : "×"} ${nums[1]}`]), ri = opts.indexOf(f.eq);
    out.f = { q: `Which is an equation? ${opts.join(" | ")}`, a: f.eq, note: "it has an equal sign", chk: { t: "iseq", opts, ri, expr: `b3f:${f.eq}` },
      html: k => cellbox(k, `Which one is an <b>equation</b>? Circle it. Tell how you know.`, `<div class="mc1 mcsm psmc pfeqc">${choices(k, opts.map(eqHTML), ri, "")}</div>`, wline(k), "It has an equal sign.") }; }
  return out;
}
register({ code: "5.PFA.2.b", strand: "PFA", title: "Write an Equation", levels: ["Choose the equation", "Write the equation", "Equations and stories"], build: buildPFA2b });

// ================================================================ 5.PFA.2.c  write an expression for a phrase
// [operation, phrase with {v} and {n}, expression]
const PHR = [
  ["+", "{n} more than {v}", "{v} + {n}"], ["+", "{v} increased by {n}", "{v} + {n}"], ["+", "the sum of {v} and {n}", "{v} + {n}"], ["+", "{v} plus {n}", "{v} + {n}"],
  ["−", "{n} less than {v}", "{v} − {n}"], ["−", "{v} decreased by {n}", "{v} − {n}"], ["−", "{v} minus {n}", "{v} − {n}"], ["−", "the difference of {v} and {n}", "{v} − {n}"],
  ["×", "{n} times {v}", "{n} × {v}"], ["×", "the product of {n} and {v}", "{n} × {v}"], ["×", "{v} multiplied by {n}", "{v} × {n}"],
  ["÷", "{v} divided by {n}", "{v} ÷ {n}"], ["÷", "the quotient of {v} and {n}", "{v} ÷ {n}"], ["÷", "{v} split into {n} equal groups", "{v} ÷ {n}"],
];
const fillP = (s, v, n) => s.replace(/\{v\}/g, v).replace(/\{n\}/g, n);
/** Wrong expressions that look close: the other order (for − and ÷) and other operations. */
function wrongExpr(o, v, n, right) {
  const all = [`${v} + ${n}`, `${v} − ${n}`, `${n} − ${v}`, `${n} × ${v}`, `${v} ÷ ${n}`, `${n} ÷ ${v}`];
  const okSet = o === "+" ? [`${v} + ${n}`, `${n} + ${v}`] : o === "×" ? [`${n} × ${v}`, `${v} × ${n}`] : [right];
  return all.filter(e => !okSet.includes(e));
}
function phrasePick(ctx, tag, ops) { const x = ctx.one(PHR.filter(p => ops.includes(p[0])), p => `${tag}:${p[1]}`); return x; }
function buildPFA2c(ctx) {
  const t = "Write an Expression";
  // Level 1: choose the expression for a phrase with "a number"
  const ops1 = ctx.rng.shuffle(["+", "+", "−", "−", "×", "×", "÷", "÷"]);
  const L1 = ops1.map(o => { const P = phrasePick(ctx, "c1", [o]), v = ctx.rng.pick(VARS), n = ctx.rng.int(2, 20), right = fillP(P[2], v, n), phrase = fillP(P[1], "a number", n);
    const w = wrongExpr(o, v, n, right), pickW = o === "−" || o === "÷" ? [w.find(e => e === (o === "−" ? `${n} − ${v}` : `${n} ÷ ${v}`)), ctx.rng.pick(w.filter(e => !e.startsWith(`${n} ${o}`)))] : ctx.rng.shuffle(w).slice(0, 2);
    const opts = ctx.rng.shuffle([right, ...pickW]), ri = opts.indexOf(right);
    return { q: `Let ${v} be the number. Which expression means "${phrase}"? ${opts.join(" | ")}`, a: right, note: "", chk: { t: "phrase", phrase: fillP(P[1], v, n), v, opts, ri, expr: `c1:${phrase}:${v}` }, phrase, v, opts, ri }; });
  recC(ctx, 1, L1);
  const s1 = sheet(ctx, 1, t, "Choose the expression", "The letter stands for \"a number.\" Circle the expression that means the same as the words.",
    k => `<div class="mvrows">${L1.map((it, i) => `<div class="pfer"><div class="psrow"><span class="qn">${i + 1})</span> "${it.phrase}" <span class="small">(the number is <i>${it.v}</i>)</span></div><div class="pfeo">${words(k, it.opts.map(eqI), it.ri)}</div></div>`).join("")}</div>`,
    [`<span>"7 less than a number" means start with the number and take away 7: ${eqHTML("n − 7")} (not ${eqHTML("7 − n")}).</span>`, "7 less than a number: n − 7, not 7 − n."], PB);
  // Level 2: write the expression (all four operations)
  const ops2 = ctx.rng.shuffle(["+", "−", "×", "÷", "+", "−", "×", "÷", "−", "÷"]);
  const L2 = ops2.map(o => { const P = phrasePick(ctx, "c2", [o]), v = ctx.rng.pick(VARS), n = ctx.rng.int(2, 25), right = fillP(P[2], v, n), phrase = fillP(P[1], v, n), alt = o === "+" ? `${n} + ${v}` : o === "×" ? (right.startsWith(v) ? `${n} × ${v}` : `${v} × ${n}`) : "";
    return { q: `Write an expression: ${phrase}`, a: right + (alt ? ` (or ${alt})` : ""), note: "", chk: { t: "phrase", phrase, v, expr: `c2:${phrase}` }, phrase, right, alt }; });
  recC(ctx, 2, L2);
  const s2 = sheet(ctx, 2, t, "Write the expression", "Write an expression for the words. Use the letter in the words. An expression has no equal sign.",
    k => `<div class="mvrows">${L2.map((it, i) => `<div class="mrow"><span class="qn">${i + 1})</span><span class="psmt">${it.phrase.replace(/\b([a-z])\b(?![a-z])/g, (m0, l) => (VARS.includes(l) ? `<i>${l}</i>` : m0))}</span>${blank(k, it.right, "m")}</div>`).join("")}</div>`,
    [exParts([["more than, plus, sum", "+"], ["less than, minus, difference", "−"], ["times, product", "×"], ["divided by, quotient", "÷"]]), "more than, plus, sum: +. less than, minus, difference: −. times, product: ×. divided by, quotient: ÷."], PB);
  const L3 = pfa2cL3(ctx); recL(ctx, 3, L3, "abcdef");
  const s3 = sheet(ctx, 3, t, "Expressions in stories", "Write an expression with the letter. Then find its value for the number given.",
    k => wpCells([..."abcdef"].map(l => [l, L3[l].html(k)]), ROWS3), [`<span>Kim is <i>k</i> years old. Her brother is 3 years older: ${eqHTML("k + 3")}. If <i>k</i> = 9, then 9 + 3 = <b>12</b>.</span>`, "Kim is k years old and her brother is 3 years older: k + 3. If k = 9, 9 + 3 = 12."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
// [id, story with {v} {n}, the phrase it means, value rule]
const PCTX = [
  ["age", "{N} is {v} years old. {N}'s cousin is {n} years older.", "{n} more than {v}", "the cousin's age"], ["temp", "The temperature was {v} degrees. Then it went up {n} degrees.", "{v} increased by {n}", "the new temperature"],
  ["ticket", "A ticket costs {v} dollars. A snack costs {n} dollars less than the ticket.", "{n} less than {v}", "the cost of the snack"], ["rope", "A rope is {v} feet long. {n} feet are cut off.", "{v} decreased by {n}", "the rope left"],
  ["gum", "{N} has {v} packs of gum. Each pack has {n} pieces.", "{n} times {v}", "the pieces in all"], ["crayon", "Each box holds {n} crayons. There are {v} boxes.", "the product of {n} and {v}", "the crayons in all"],
  ["teams", "{v} students split into {n} equal teams.", "{v} split into {n} equal groups", "the students on each team"], ["cookies", "{v} cookies are shared equally by {n} friends.", "{v} divided by {n}", "the cookies each friend gets"],
  ["pages", "{N} read {v} pages on Monday and {n} more pages on Tuesday.", "the sum of {v} and {n}", "the pages read in all"], ["height", "A tree is {v} feet tall. A bush is {n} feet shorter.", "{n} less than {v}", "the height of the bush"],
  ["laps", "{N} swam {v} laps. {N}'s coach swam {n} times as many.", "{n} times {v}", "the laps the coach swam"], ["cards", "{N} has {v} cards. {N} gets {n} more.", "{v} plus {n}", "the cards now"],
  ["seats", "There are {v} seats in {n} equal rows.", "the quotient of {v} and {n}", "the seats in each row"], ["money", "{N} has {v} dollars and spends {n} dollars.", "{v} minus {n}", "the money left"],
];
function pfa2cL3(ctx) {
  const out = {}, N = namer(ctx);
  const C = ctx.fresh(PCTX, 6, x => `c3:${x[0]}`);
  "abcdef".split("").forEach((l, i) => {
    const c = C[i], v = ctx.rng.pick(VARS), n = ctx.rng.int(2, 12), who = N(), story = fillP(c[1], v, n).replace(/\{N\}/g, who), phrase = fillP(c[2], v, n);
    const P = PHR.find(p => p[1] === c[2]), expr = fillP(P[2], v, n), o = P[0];
    const val = o === "÷" ? n * ctx.rng.int(2, 12) : o === "−" ? n + ctx.rng.int(2, 40) : ctx.rng.int(2, o === "×" ? 12 : 40);
    const r = o === "+" ? val + n : o === "−" ? val - n : o === "×" ? val * n : val / n;
    out[l] = { q: `${story} Write an expression for ${c[3]}. Then find its value when ${v} = ${val}.`, a: `${expr}; ${expr.replace(new RegExp(`\\b${v}\\b`), val)} = ${r}`, note: "", chk: { t: "evalx", phrase, v, expr2: expr, val, expr: `c3:${c[0]}:${v}:${n}:${val}` },
      html: k => cellbox(k, story.replace(new RegExp(`\\b${v}\\b`, "g"), `<i>${v}</i>`), "", `<div class="psrow">Expression for ${c[3]}: ${blank(k, expr, "s")}</div><div class="psrow">If <i>${v}</i> = ${val}: ${blank(k, String(r), "xs")}</div>`, `${expr.replace(new RegExp(`\\b${v}\\b`), val)} = ${r}`) };
  });
  return out;
}
register({ code: "5.PFA.2.c", strand: "PFA", title: "Write an Expression", levels: ["Choose the expression", "Write the expression", "Expressions in stories"], build: buildPFA2c });

// ================================================================ 5.PFA.2.d  write a word problem for an equation
function buildPFA2d(ctx) {
  const t = "Write a Word Problem";
  const N = namer(ctx);
  // Level 1: choose the story for an equation (four boxes)
  const L1 = range(1, 4).map(() => { const { st, others } = storyWithOthers(ctx, N, "d1"), texts = [st.text, ...others.map(o => o.text)], kinds = [st.kind, ...others.map(o => o.kind)], order = ctx.rng.shuffle([0, 1, 2]), ri = order.indexOf(0);
    return { q: `Which story matches ${st.eqs[0]}? ${order.map(i => texts[i]).join(" | ")}`, a: st.text, note: `${st.v} is ${st.mean}`, chk: { t: "eqstory", eq: st.eqs[0], v: st.v, stories: order.map(i => ({ kind: kinds[i], x: st.x, y: st.y })), ri, expr: `d1:${st.eqs[0]}` }, st, texts: order.map(i => texts[i]), ri }; });
  recC(ctx, 1, L1);
  const s1 = sheet(ctx, 1, t, "Choose the story", "Read the equation. Read each story. Circle the story that the equation matches.",
    k => wpCells(numbered(L1.map(it => cellbox(k, `Which story matches ${eqHTML(it.st.eqs[0])}?`, `<div class="mc1 mcsm psmc pfst">${choices(k, it.texts, it.ri, "")}</div>`, "", `${it.st.v} is ${it.st.mean}`))), ROWS2),
    [`<span>${eqHTML("n − 6 = 10")}: start with an unknown amount, take away 6, and 10 are left. "Mia had some beads. She lost 6. She has 10 left."</span>`, "n − 6 = 10: start unknown, take away 6, 10 left. Mia had some beads, lost 6, has 10 left."], PB);
  // Level 2: finish a story frame (six boxes)
  const FR = {
    "join-start": (v, x, y) => [`{W} had some {O}. Then {W} got ${"[ ]"} more. Now {W} has ${"[ ]"} {O}.`, [x, y]], "join-change": (v, x, y) => [`{W} had ${"[ ]"} {O}. Then {W} got some more. Now {W} has ${"[ ]"} {O}.`, [x, y]],
    "sep-start": (v, x, y) => [`{W} had some {O}. {W} gave away ${"[ ]"}. {W} has ${"[ ]"} {O} left.`, [x, y]], "sep-change": (v, x, y) => [`{W} had ${"[ ]"} {O}. {W} gave some away. {W} has ${"[ ]"} {O} left.`, [x, y]],
    "groups-size": (v, x, y) => [`{W} has ${"[ ]"} bags. Each bag has the same number of {O}. There are ${"[ ]"} {O} in all.`, [x, y]], "groups-count": (v, x, y) => [`{W} has some bags. Each bag has ${"[ ]"} {O}. There are ${"[ ]"} {O} in all.`, [x, y]],
    "share-total": (v, x, y) => [`{W} shares some {O} equally among ${"[ ]"} friends. Each friend gets ${"[ ]"}.`, [x, y]], "share-each": (v, x, y) => [`{W} shares ${"[ ]"} {O} equally among some friends. Each friend gets ${"[ ]"}.`, [x, y]],
  };
  const L2 = ctx.rng.shuffle(KINDS).slice(0, 6).map(kd => { const st = makeStory(ctx, kd, N, "d2"), who = N(), o = ctx.rng.pick(OBJS)[0], [frame, fills] = FR[kd](st.v, st.x, st.y), text = frame.replace(/\{W\}/g, who).replace(/\{O\}/g, o);
    return { q: `Finish the story for ${st.eqs[0]}: ${text}`, a: fills.join(", "), note: "", chk: { t: "frame", eq: st.eqs[0], v: st.v, story: stChk(st), fills, expr: `d2:${st.eqs[0]}` }, st, text, fills, who, o }; });
  recC(ctx, 2, L2);
  const s2 = sheet(ctx, 2, t, "Finish the story", "Write the numbers from the equation in the boxes so the story matches the equation.",
    k => wpCells(numbered(L2.map(it => { let j = 0; const html = it.text.replace(/\[ \]/g, () => nbox(k, String(it.fills[j++]), "0.55in"));
      return cellbox(k, `Equation: ${eqHTML(it.st.eqs[0])}`, `<div class="pffr">${html}</div>`, "", `${it.st.v} is the unknown`); })), ROWS3),
    [`<span>${eqHTML("6 × p = 42")}: "Ty has <b>6</b> bags. Each bag has the same number of shells. There are <b>42</b> shells in all."</span>`, "6 × p = 42: Ty has 6 bags, the same number of shells in each, 42 shells in all."], PB);
  // Level 3: write your own word problem (four boxes) with a checklist
  const L3k = ctx.rng.shuffle(KINDS).slice(0, 4), L3 = {};
  L3k.forEach((kd, i) => { const st = makeStory(ctx, kd, N, "d3"), l = "abcd"[i];
    L3[l] = { q: `Write a word problem for ${st.eqs[0]}.`, a: `Answers vary. Sample: ${st.text} (${st.v} is ${st.mean}.)`, note: "", chk: { t: "writestory", eq: st.eqs[0], v: st.v, story: stChk(st), expr: `d3:${st.eqs[0]}` },
      html: k => cellbox(k, `Write a word problem for ${eqHTML(st.eqs[0])}.`, "", k ? `<div class="ks">Sample: ${st.text} (<i>${st.v}</i> is ${st.mean}.)</div>` : wline(k) + wline(k) + wline(k) + `<div class="pfck">☐ uses ${eqHTML(String(st.x))} and ${eqHTML(String(st.y))} &nbsp; ☐ the action matches ${st.eqs[0].match(/[+−×÷]/)[0]} &nbsp; ☐ <i>${st.v}</i> is the unknown</div>`) }; });
  recL(ctx, 3, L3, "abcd");
  const s3 = sheet(ctx, 3, t, "Write your own", "Write a story that matches each equation. Then check the boxes.",
    k => wpCells([..."abcd"].map(l => [l, L3[l].html(k)]), ROWS2), [`<span>+ joins, − takes away, × makes equal groups, ÷ shares equally. The letter is the number your story does not tell.</span>`, "+ joins, − takes away, × makes equal groups, ÷ shares equally; the letter is the unknown."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "5.PFA.2.d", strand: "PFA", title: "Write a Word Problem", levels: ["Choose the story", "Finish the story", "Write your own"], build: buildPFA2d });

// ================================================================ 5.PFA.2  review
function buildPFA2(ctx) {
  const t = "Variables Review";
  const N = namer(ctx), f1 = factEq(ctx, "+", "□"), f2 = factEq(ctx, "×", ctx.rng.pick(VARS));
  const B3 = pfa2bL3(ctx), C3 = pfa2cL3(ctx), A3 = pfa2aL3(ctx);
  const P = phrasePick(ctx, "r1", ["+", "−"]), v = ctx.rng.pick(VARS), nn = ctx.rng.int(2, 20), right = fillP(P[2], v, nn), wr = wrongExpr(P[0], v, nn, right), opts = ctx.rng.shuffle([right, ...ctx.rng.shuffle(wr).slice(0, 2)]), ri = opts.indexOf(right);
  const st = makeStory(ctx, ctx.rng.pick(KINDS), N, "r1"), eo = ctx.rng.shuffle([st.eqs[0], ...st.bad]), eri = eo.indexOf(st.eqs[0]);
  const items1 = [
    Object.assign(unkRec(f1, "r1"), { html: k => cellbox(k, `What number does ${eqHTML("□")} stand for?<div class="mq">${eqHTML(f1.eq)}</div>`, "", `<div class="psrow">${eqHTML("□")} = ${blank(k, String(f1.sol), "xs")}</div>`) }),
    Object.assign(unkRec(f2, "r1"), { html: k => cellbox(k, `What number does <i>${f2.v}</i> stand for?<div class="mq">${eqHTML(f2.eq)}</div>`, "", `<div class="psrow"><i>${f2.v}</i> = ${blank(k, String(f2.sol), "xs")}</div>`) }),
    { q: `Which expression means "${fillP(P[1], "a number", nn)}" (number ${v})? ${opts.join(" | ")}`, a: right, note: "", chk: { t: "phrase", phrase: fillP(P[1], v, nn), v, opts, ri, expr: `r1p:${P[1]}:${v}:${nn}` },
      html: k => cellbox(k, `Circle the expression for "<b>${fillP(P[1], "a number", nn)}</b>" (the number is <i>${v}</i>).`, "", `<div class="mc1 mcsm psmc pfeqc">${choices(k, opts.map(eqHTML), ri, "")}</div>`) },
    { q: `${st.text} Which equation matches? ${eo.join(" | ")}`, a: st.eqs[0], note: "", chk: { t: "storyeq", story: stChk(st), v: st.v, opts: eo, ri: eri, expr: `r1s:${st.eqs[0]}` },
      html: k => cellbox(k, `${st.text} Let <i>${st.v}</i> be the unknown. Circle the equation.`, `<div class="mc1 mcsm psmc pfeqc">${choices(k, eo.map(eqHTML), eri, "")}</div>`) },
    A3.a, B3.f];
  recC(ctx, 1, items1);
  const s1 = sheet(ctx, 1, t, "Mixed review", "Read the direction in each box.",
    k => wpCells(numbered(items1.map(it => it.html(k))), ROWS3), [exParts([["Variable", "a letter or symbol for an unknown"], ["Equation", "has ="], ["Expression", "no ="]]), "A variable is a letter or symbol for an unknown. An equation has an equal sign; an expression does not."], PB);
  const items2 = [A3.d, B3.a, B3.b, C3.a, C3.b, B3.d];
  recC(ctx, 2, items2);
  const s2 = sheet(ctx, 2, t, "Mixed review", "Read the direction in each box. Show your thinking.",
    k => wpCells(numbered(items2.map(it => it.html(k))), ROWS3), [exParts([["+", "join"], ["−", "take away"], ["×", "equal groups"], ["÷", "share equally"]]), "+ joins, − takes away, × makes equal groups, ÷ shares equally."], PB);
  const A3b = pfa2aL3(ctx), B3b = pfa2bL3(ctx), C3b = pfa2cL3(ctx);
  const st3 = makeStory(ctx, ctx.rng.pick(KINDS), N, "r3");
  const L3 = { a: A3b.c, b: B3b.c, c: B3b.e, d: C3b.c, e: C3b.d,
    f: { q: `Write a word problem for ${st3.eqs[0]}.`, a: `Answers vary. Sample: ${st3.text}`, note: "", chk: { t: "writestory", eq: st3.eqs[0], v: st3.v, story: stChk(st3), expr: `r3f:${st3.eqs[0]}` },
      html: k => cellbox(k, `Write a word problem for ${eqHTML(st3.eqs[0])}.`, "", k ? `<div class="ks">Sample: ${st3.text}</div>` : wline(k) + wline(k)) } };
  recL(ctx, 3, L3, "abcdef");
  const s3 = sheet(ctx, 3, t, "Mixed review", "Read each box. Show your work or explain.",
    k => wpCells([..."abcdef"].map(l => [l, L3[l].html(k)]), ROWS3), [`<span>Find what the story does not tell you. That is the variable.</span>`, "What the story does not tell you is the variable."], PB);
  return { 1: s1, 2: s2, 3: s3 };
}
register({ code: "5.PFA.2", strand: "PFA", title: "Variables Review", levels: ["Mixed review", "Mixed review", "Mixed review"], parent: ["5.PFA.2.a", "5.PFA.2.b", "5.PFA.2.c", "5.PFA.2.d"], build: buildPFA2 });

const API = { CODES, makeVersion, SHEET_CSS, LETTERS, Q, repDec, decStr, decValue, isPrime, primeFactors, factorPairs, factorsOf, simplest, textVal, V, T };
if (typeof module !== "undefined" && module.exports) module.exports = API; else root.G5 = API;
})(typeof window !== "undefined" ? window : globalThis);
