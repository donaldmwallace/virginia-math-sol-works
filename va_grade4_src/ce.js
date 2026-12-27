/* Virginia 2023 Grade 4 Math SOL — Computation and Estimation (CE)
 * Covers all 25 CE codes: 4.CE.1 (a–d), 4.CE.2 (a–k), 4.CE.3 (a–d), 4.CE.4 (a–b).
 */
(() => {
  "use strict";

  // ---------------------------------------------------------------- Local Helpers
  const LIKE_DENS = [2, 3, 4, 5, 6, 8, 10, 12];

  function roundHalfUp(n, place) {
    return Math.floor(n / place + 0.5) * place;
  }

  function vertOp(op, topStr, botStr, ansHtml) {
    return `<div class="vert-op"><span></span><span>${topStr}</span><span>${op}</span><span>${botStr}</span><div class="vbar">${ansHtml}</div></div>`;
  }

  function fmtFracHtml(qObj) {
    if (qObj.d === 1) return String(qObj.n);
    const sign = qObj.n < 0 ? "−" : "";
    const an = Math.abs(qObj.n);
    const w = Math.floor(an / qObj.d), r = an % qObj.d;
    return w ? `${sign}${mixed(w, r, qObj.d)}` : `${sign}${frac(r, qObj.d)}`;
  }

  function fmtFracPlain(qObj) {
    return qObj.toMixed();
  }

  function stripHtmlFrac(s) {
    return String(s)
      .replace(/<span class="fr"><span class="nu">([^<]+)<\/span><span class="de">([^<]+)<\/span><\/span>/g, "$1/$2")
      .replace(/<[^>]+>/g, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  function fracInp(key, qObj, opts = {}) {
    const plain = fmtFracPlain(qObj);
    const alts = [plain];
    if (qObj.d !== 1 && Math.abs(qObj.n) > qObj.d) alts.push(qObj.toStr());
    return inp(key, alts.join("||"), { disp: fmtFracHtml(qObj), size: opts.size || 7, ...opts });
  }

  // Exact integer-thousandths formatting (zero floating-point drift)
  function decClean(milli) {
    const sign = milli < 0 ? "-" : "";
    const a = Math.abs(Math.round(milli));
    const w = Math.floor(a / 1000);
    const f = a % 1000;
    if (f === 0) return `${sign}${w}`;
    const fs = String(f).padStart(3, "0").replace(/0+$/, "");
    return `${sign}${w}.${fs}`;
  }

  function decFixed(milli, places) {
    const sign = milli < 0 ? "-" : "";
    const a = Math.abs(Math.round(milli));
    const w = Math.floor(a / 1000);
    const f = a % 1000;
    if (places <= 0) return `${sign}${w}`;
    const fs = String(f).padStart(3, "0").slice(0, places);
    return `${sign}${w}.${fs}`;
  }

  function decRoundWhole(milli) {
    return Math.floor((milli + 500) / 1000);
  }

  function allFactors(n) {
    const out = [];
    for (let i = 1; i * i <= n; i++) {
      if (n % i === 0) {
        out.push(i);
        if (i * i !== n) out.push(n / i);
      }
    }
    return out.sort((a, b) => a - b);
  }

  function factorPairs(n) {
    const out = [];
    for (let i = 1; i * i <= n; i++) {
      if (n % i === 0) out.push([i, n / i]);
    }
    return out;
  }

  function gcdArr(nums) {
    return nums.reduce((acc, v) => gcd(acc, v));
  }

  function commonFactors(nums) {
    return allFactors(gcdArr(nums));
  }

  function buildMatchData(rng, pairs) {
    const n = pairs.length;
    const idxs = range(0, n - 1);
    let sh = rng.shuffle(idxs);
    if (n > 1 && sh.every((v, i) => v === i)) {
      [sh[0], sh[1]] = [sh[1], sh[0]];
    }
    const leftHtml = pairs.map(p => p.left);
    const rightHtml = sh.map(origIdx => pairs[origIdx].right);
    const perm = pairs.map((_, lIdx) => sh.indexOf(lIdx));
    const letters = "ABCDEFGH";
    return { leftHtml, rightHtml, perm, letters };
  }

  function areaModel2x1Svg(tens, ones, factor, key) {
    const p1 = tens * factor, p2 = ones * factor;
    return `<span class="svgwrap"><svg width="184" height="58" viewBox="0 0 184 58" xmlns="http://www.w3.org/2000/svg" font-family="AH,Arial">` +
      `<text x="74" y="13" text-anchor="middle" font-size="11" font-weight="700" fill="#111">${tens}</text>` +
      `<text x="148" y="13" text-anchor="middle" font-size="11" font-weight="700" fill="#111">${ones}</text>` +
      `<text x="16" y="40" text-anchor="middle" font-size="11" font-weight="700" fill="#111">${factor}</text>` +
      `<rect x="28" y="18" width="92" height="34" fill="#eff6ff" stroke="#111" stroke-width="1.3"/>` +
      `<rect x="120" y="18" width="56" height="34" fill="#fef3c7" stroke="#111" stroke-width="1.3"/>` +
      `<text x="74" y="39" text-anchor="middle" font-size="11.5" font-weight="700" fill="${key ? "#b3261e" : "#1d4ed8"}">${key ? fmtNum(p1) : `${tens}×${factor}`}</text>` +
      `<text x="148" y="39" text-anchor="middle" font-size="11.5" font-weight="700" fill="${key ? "#b3261e" : "#92400e"}">${key ? fmtNum(p2) : `${ones}×${factor}`}</text>` +
      `</svg></span>`;
  }

  function areaModel2x2Svg(t1, o1, t2, o2, key) {
    const p11 = t1 * t2, p12 = o1 * t2, p21 = t1 * o2, p22 = o1 * o2;
    return `<span class="svgwrap"><svg width="194" height="76" viewBox="0 0 194 76" xmlns="http://www.w3.org/2000/svg" font-family="AH,Arial">` +
      `<text x="80" y="12" text-anchor="middle" font-size="10.5" font-weight="700" fill="#111">${t1}</text>` +
      `<text x="155" y="12" text-anchor="middle" font-size="10.5" font-weight="700" fill="#111">${o1}</text>` +
      `<text x="16" y="34" text-anchor="middle" font-size="10.5" font-weight="700" fill="#111">${t2}</text>` +
      `<text x="16" y="61" text-anchor="middle" font-size="10.5" font-weight="700" fill="#111">${o2}</text>` +
      `<rect x="30" y="16" width="100" height="28" fill="#eff6ff" stroke="#111" stroke-width="1.2"/>` +
      `<rect x="130" y="16" width="54" height="28" fill="#fef3c7" stroke="#111" stroke-width="1.2"/>` +
      `<rect x="30" y="44" width="100" height="26" fill="#dcfce7" stroke="#111" stroke-width="1.2"/>` +
      `<rect x="130" y="44" width="54" height="26" fill="#fae8ff" stroke="#111" stroke-width="1.2"/>` +
      `<text x="80" y="34" text-anchor="middle" font-size="10.5" font-weight="700" fill="${key ? "#b3261e" : "#1d4ed8"}">${key ? fmtNum(p11) : `${t1}×${t2}`}</text>` +
      `<text x="157" y="34" text-anchor="middle" font-size="10.5" font-weight="700" fill="${key ? "#b3261e" : "#92400e"}">${key ? fmtNum(p12) : `${o1}×${t2}`}</text>` +
      `<text x="80" y="61" text-anchor="middle" font-size="10.5" font-weight="700" fill="${key ? "#b3261e" : "#15803d"}">${key ? fmtNum(p21) : `${t1}×${o2}`}</text>` +
      `<text x="157" y="61" text-anchor="middle" font-size="10.5" font-weight="700" fill="${key ? "#b3261e" : "#7e22ce"}">${key ? fmtNum(p22) : `${o1}×${o2}`}</text>` +
      `</svg></span>`;
  }

  // Build parametric add/sub decimal with up to 4 digits through thousandths
  function genDec4(rng, mode) {
    // mode: "tenths", "hundredths", "thousandths", "mixed"
    const m = mode === "mixed" ? rng.pick(["tenths", "hundredths", "thousandths"]) : mode;
    if (m === "tenths") {
      const w = rng.int(1, 89), t = rng.int(1, 9);
      return { milli: w * 1000 + t * 100, str: `${w}.${t}`, places: 1 };
    }
    if (m === "hundredths") {
      const twoDigitW = rng.next() < 0.45;
      const w = twoDigitW ? rng.int(10, 49) : rng.int(1, 9);
      const h = rng.int(1, 99);
      if (h % 10 === 0) return null;
      return { milli: w * 1000 + h * 10, str: `${w}.${String(h).padStart(2, "0")}`, places: 2 };
    }
    // thousandths: w in 0..9 so total digits <= 4
    const w = rng.int(0, 9);
    const th = rng.int(1, 999);
    if (th % 10 === 0) return null;
    return { milli: w * 1000 + th, str: `${w}.${String(th).padStart(3, "0")}`, places: 3 };
  }

  // Parametric scenario banks for 4.CE.1.a (Estimate vs Exact + / -)
  function makeAddSubEstScenario(rng, forceKind) {
    const name = rng.pick(NAMES);
    const kind = forceKind || rng.pick(["est", "exact"]);
    if (kind === "est") {
      const tpl = rng.int(0, 5);
      if (tpl === 0) {
        const a = rng.int(128, 485), b = rng.int(115, 465);
        const est = roundHalfUp(a, 100) + roundHalfUp(b, 100);
        return {
          id: `ce1a_e0_${a}_${b}`,
          kind: "Estimate",
          idx: 0,
          text: `${name} is ordering snacks for two school assemblies with ${a} and ${b} students. About how many snacks are needed?`,
          followPrompt: "Estimate (nearest 100):",
          followAns: fmtNum(est),
          note: "Keyword 'about' / planning -> estimate"
        };
      }
      if (tpl === 1) {
        const a = rng.int(215, 485), b = rng.int(185, 445);
        const est = roundHalfUp(a, 100) + roundHalfUp(b, 100);
        return {
          id: `ce1a_e1_${a}_${b}`,
          kind: "Estimate",
          idx: 0,
          text: `${name}'s family drove ${a} miles Saturday and ${b} miles Sunday. Roughly how many miles did they drive in all?`,
          followPrompt: "Estimate (nearest 100):",
          followAns: fmtNum(est),
          note: "Rough total -> estimate"
        };
      }
      if (tpl === 2) {
        const a = rng.int(1240, 4890), b = rng.int(1120, 4490);
        const est = roundHalfUp(a, 1000) + roundHalfUp(b, 1000);
        return {
          id: `ce1a_e2_${a}_${b}`,
          kind: "Estimate",
          idx: 0,
          text: `A park had ${fmtNum(a)} visitors in June and ${fmtNum(b)} in July. About how many visitors came during both months?`,
          followPrompt: "Estimate (nearest 1,000):",
          followAns: fmtNum(est),
          note: "'About how many' -> estimate"
        };
      }
      if (tpl === 3) {
        const a = rng.int(3200, 8800), b = rng.int(1150, a - 1200);
        const est = roundHalfUp(a, 1000) - roundHalfUp(b, 1000);
        return {
          id: `ce1a_e3_${a}_${b}`,
          kind: "Estimate",
          idx: 0,
          text: `A trail is ${fmtNum(a)} meters long. ${name} hiked ${fmtNum(b)} meters. About how many meters are left?`,
          followPrompt: "Estimate (nearest 1,000):",
          followAns: fmtNum(est),
          note: "Approximate remaining distance -> estimate"
        };
      }
      if (tpl === 4) {
        const a = rng.int(312, 688), b = rng.int(118, 289);
        const est = roundHalfUp(a, 100) + roundHalfUp(b, 100);
        return {
          id: `ce1a_e4_${a}_${b}`,
          kind: "Estimate",
          idx: 0,
          text: `${name} wants to print flyers for ${a} parents and ${b} neighbors. About how many flyers should ${name} print?`,
          followPrompt: "Estimate (nearest 100):",
          followAns: fmtNum(est),
          note: "Planning flyers -> estimate"
        };
      }
      const a = rng.int(420, 890), b = rng.int(115, a - 150);
      const est = roundHalfUp(a, 100) - roundHalfUp(b, 100);
      return {
        id: `ce1a_e5_${a}_${b}`,
        kind: "Estimate",
        idx: 0,
        text: `A theater seats ${a} guests and ${b} tickets are taken. Roughly how many open seats remain?`,
        followPrompt: "Estimate (nearest 100):",
        followAns: fmtNum(est),
        note: "'Roughly' -> estimate"
      };
    } else {
      const tpl = rng.int(0, 5);
      if (tpl === 0) {
        const a = rng.int(124, 489), b = rng.int(112, 398);
        return {
          id: `ce1a_x0_${a}_${b}`,
          kind: "Exact",
          idx: 1,
          text: `A cashier rings up a bike for $${a} and a helmet for $${b}. What is the exact total the customer must pay?`,
          followPrompt: "Exact total ($):",
          followAns: `$${fmtNum(a + b)}`,
          note: "Cash register payment -> exact"
        };
      }
      if (tpl === 1) {
        const a = rng.int(450, 980), b = rng.int(125, a - 80);
        return {
          id: `ce1a_x1_${a}_${b}`,
          kind: "Exact",
          idx: 1,
          text: `A school club had $${a} in its account and spent $${b} on uniforms. How much money is left in the account?`,
          followPrompt: "Exact balance ($):",
          followAns: `$${fmtNum(a - b)}`,
          note: "Bank/account balance -> exact"
        };
      }
      if (tpl === 2) {
        const a = rng.int(1215, 4590), b = rng.int(1112, 3980);
        return {
          id: `ce1a_x2_${a}_${b}`,
          kind: "Exact",
          idx: 1,
          text: `For the official state report, a library counts ${fmtNum(a)} fiction and ${fmtNum(b)} nonfiction books. What is the total?`,
          followPrompt: "Exact total:",
          followAns: fmtNum(a + b),
          note: "Official inventory -> exact"
        };
      }
      if (tpl === 3) {
        const a = rng.int(2350, 6890), b = rng.int(1120, a - 400);
        return {
          id: `ce1a_x3_${a}_${b}`,
          kind: "Exact",
          idx: 1,
          text: `Team A scored ${fmtNum(a)} points and Team B scored ${fmtNum(b)} points. By how many points did Team A win?`,
          followPrompt: "Exact difference:",
          followAns: fmtNum(a - b),
          note: "Official score margin -> exact"
        };
      }
      if (tpl === 4) {
        const a = rng.int(215, 675), b = rng.int(118, 315);
        return {
          id: `ce1a_x4_${a}_${b}`,
          kind: "Exact",
          idx: 1,
          text: `${name} sold ${a} raffle tickets on Friday and ${b} on Saturday. How many tickets must be entered into the drawing?`,
          followPrompt: "Exact count:",
          followAns: fmtNum(a + b),
          note: "Counting tickets for drawing -> exact"
        };
      }
      const a = rng.int(500, 950), b = rng.int(134, a - 95);
      return {
        id: `ce1a_x5_${a}_${b}`,
        kind: "Exact",
        idx: 1,
        text: `${name} paid with $${a} for a laptop costing $${b}. How much change should ${name} receive?`,
        followPrompt: "Exact change ($):",
        followAns: `$${fmtNum(a - b)}`,
        note: "Making change -> exact"
      };
    }
  }

  // Parametric scenario banks for 4.CE.2.a (Estimate vs Exact × / ÷)
  function makeMulDivEstScenario(rng, forceKind) {
    const name = rng.pick(NAMES);
    const kind = forceKind || rng.pick(["est", "exact"]);
    if (kind === "est") {
      const tpl = rng.int(0, 4);
      if (tpl === 0) {
        const r = rng.int(18, 49), c = rng.int(12, 38);
        const est = roundHalfUp(r, 10) * roundHalfUp(c, 10);
        return {
          id: `ce2a_e0_${r}_${c}`,
          kind: "Estimate",
          idx: 0,
          text: `An auditorium has ${r} rows with ${c} seats in each row. About how many people can sit in the auditorium?`,
          followPrompt: "Estimate (round to 10s):",
          followAns: fmtNum(est),
          note: "'About how many' -> estimate"
        };
      }
      if (tpl === 1) {
        const p = rng.int(22, 88), n = rng.int(4, 9);
        const est = roundHalfUp(p, 10) * n;
        return {
          id: `ce2a_e1_${p}_${n}`,
          kind: "Estimate",
          idx: 0,
          text: `${name} reads ${p} pages a day for ${n} days. Roughly how many pages will ${name} read?`,
          followPrompt: "Estimate (round to 10):",
          followAns: fmtNum(est),
          note: "'Roughly' -> estimate"
        };
      }
      if (tpl === 2) {
        const d = rng.int(4, 8), mult = rng.int(2, 9) * 10;
        const tot = d * mult + rng.int(-d + 1, d - 1);
        return {
          id: `ce2a_e2_${tot}_${d}`,
          kind: "Estimate",
          idx: 0,
          text: `A gardener has ${tot} seeds to spread evenly across ${d} garden beds. About how many seeds go in each bed?`,
          followPrompt: "Compatible estimate:",
          followAns: fmtNum(mult),
          note: "Approximate per bed -> estimate"
        };
      }
      if (tpl === 3) {
        const boxes = rng.int(12, 39), per = rng.int(6, 9);
        const est = roundHalfUp(boxes, 10) * per;
        return {
          id: `ce2a_e3_${boxes}_${per}`,
          kind: "Estimate",
          idx: 0,
          text: `A food pantry packed ${boxes} crates with ${per} cans each. About how many cans were packed?`,
          followPrompt: "Estimate (round crates to 10):",
          followAns: fmtNum(est),
          note: "'About how many' -> estimate"
        };
      }
      const miles = rng.int(125, 385), days = rng.int(3, 8);
      const est = roundHalfUp(miles, 100) * days;
      return {
        id: `ce2a_e4_${miles}_${days}`,
        kind: "Estimate",
        idx: 0,
        text: `A delivery van drives ${miles} miles each day for ${days} days. About how many miles is that in all?`,
        followPrompt: "Estimate (round miles to 100):",
        followAns: fmtNum(est),
        note: "Approximate mileage -> estimate"
      };
    } else {
      const tpl = rng.int(0, 4);
      if (tpl === 0) {
        const qty = rng.int(4, 12), price = rng.int(12, 35);
        return {
          id: `ce2a_x0_${qty}_${price}`,
          kind: "Exact",
          idx: 1,
          text: `${name} buys ${qty} concert tickets at $${price} each. What exact amount must ${name} pay at checkout?`,
          followPrompt: "Exact cost ($):",
          followAns: `$${fmtNum(qty * price)}`,
          note: "Checkout total -> exact"
        };
      }
      if (tpl === 1) {
        const d = rng.int(3, 9), q = rng.int(12, 28);
        const tot = d * q;
        return {
          id: `ce2a_x1_${tot}_${d}`,
          kind: "Exact",
          idx: 1,
          text: `${tot} trophies are packed equally into ${d} cases for an awards ceremony. Exactly how many trophies go in each case?`,
          followPrompt: "Exact per case:",
          followAns: fmtNum(q),
          note: "Equal packing -> exact"
        };
      }
      if (tpl === 2) {
        const teams = rng.int(6, 12), per = rng.int(11, 24);
        return {
          id: `ce2a_x2_${teams}_${per}`,
          kind: "Exact",
          idx: 1,
          text: `A league has ${teams} teams with ${per} players per team. How many jerseys must be ordered so every player gets one?`,
          followPrompt: "Exact jerseys:",
          followAns: fmtNum(teams * per),
          note: "Ordering exact uniforms -> exact"
        };
      }
      if (tpl === 3) {
        const d = rng.int(4, 9), q = rng.int(14, 34);
        const tot = d * q;
        return {
          id: `ce2a_x3_${tot}_${d}`,
          kind: "Exact",
          idx: 1,
          text: `A teacher splits $${tot} in prize money equally among ${d} winners. How much does each winner receive?`,
          followPrompt: "Exact prize ($):",
          followAns: `$${fmtNum(q)}`,
          note: "Splitting money equally -> exact"
        };
      }
      const trays = rng.int(5, 11), per = rng.int(14, 28);
      return {
        id: `ce2a_x4_${trays}_${per}`,
        kind: "Exact",
        idx: 1,
        text: `A bakery fills ${trays} trays with ${per} cupcakes each for a customer order. How many cupcakes are in the order?`,
        followPrompt: "Exact cupcakes:",
        followAns: fmtNum(trays * per),
        note: "Customer order count -> exact"
      };
    }
  }

  // =========================================================================
  // 4.CE.1.a — Estimate vs Exact (+ / -)
  // =========================================================================
  register({
    code: "4.CE.1.a",
    strand: "CE",
    title: "Estimate or Exact Answer? (+ / −)",
    levels: [
      "Identify Estimate vs. Exact",
      "Choose Strategy & Solve",
      "Evaluate & Refine Estimates"
    ],
    build(ctx) {
      // L1: 6 scenarios (3 est, 3 exact shuffled)
      const l1 = ctx.rng.shuffle([
        ...ctx.gen(3, rng => makeAddSubEstScenario(rng, "est")),
        ...ctx.gen(3, rng => makeAddSubEstScenario(rng, "exact"))
      ]);
      l1.forEach((p, i) => ctx.rec(1, i + 1, p.text, p.kind, p.note));

      // L2: 5 scenarios -> choice + compute estimate or exact
      const l2 = ctx.rng.shuffle([
        ...ctx.gen(3, rng => makeAddSubEstScenario(rng, "est")),
        ...ctx.gen(2, rng => makeAddSubEstScenario(rng, "exact"))
      ]);
      l2.forEach((p, i) => ctx.rec(2, i + 1, `${p.text} (${p.followPrompt})`, `${p.kind}; ${p.followAns}`, p.note));

      // L3: 4 reasonableness / refine estimate problems
      const l3 = ctx.gen(4, (rng, idx) => {
        const name = rng.pick(NAMES);
        const add = idx % 2 === 0;
        const reasonable = idx % 2 === 0;
        if (add) {
          const a = rng.int(1240, 4680), b = rng.int(1150, 4490);
          const exact = a + b;
          const goodEst = roundHalfUp(a, 1000) + roundHalfUp(b, 1000);
          const claimed = reasonable ? goodEst : goodEst + rng.pick([-2000, 2000, 3000]);
          if (claimed <= 0) return null;
          const isOk = Math.abs(claimed - exact) <= 1000;
          return {
            id: `ce1a_l3a_${a}_${b}_${claimed}`,
            text: `${name} estimated ${fmtNum(a)} + ${fmtNum(b)} ≈ ${fmtNum(claimed)}. Is this estimate reasonable? Find the exact sum.`,
            ansIdx: isOk ? 0 : 1,
            ansLabel: isOk ? "Reasonable" : "Not Reasonable",
            exact: fmtNum(exact),
            note: `Exact = ${fmtNum(exact)}; rounded to 1,000s = ${fmtNum(goodEst)}`
          };
        } else {
          const a = rng.int(4250, 9680), b = rng.int(1240, a - 1400);
          const exact = a - b;
          const goodEst = roundHalfUp(a, 1000) - roundHalfUp(b, 1000);
          const claimed = reasonable ? goodEst : goodEst + rng.pick([2000, 3000]);
          const isOk = Math.abs(claimed - exact) <= 1000;
          return {
            id: `ce1a_l3s_${a}_${b}_${claimed}`,
            text: `${name} estimated ${fmtNum(a)} − ${fmtNum(b)} ≈ ${fmtNum(claimed)}. Is this estimate reasonable? Find the exact difference.`,
            ansIdx: isOk ? 0 : 1,
            ansLabel: isOk ? "Reasonable" : "Not Reasonable",
            exact: fmtNum(exact),
            note: `Exact = ${fmtNum(exact)}; rounded to 1,000s = ${fmtNum(goodEst)}`
          };
        }
      });
      l3.forEach((p, i) => ctx.rec(3, i + 1, p.text, `${p.ansLabel}; Exact = ${p.exact}`, p.note));

      return {
        1: sheet(GRADE, ctx, 1, "Estimate or Exact? (+ / −)", "Deciding When to Estimate",
          "Read each situation and select whether an <b>Estimate</b> or an <b>Exact</b> answer is more appropriate.",
          key => grid(l1.map((p, i) => qcell(i + 1, p.text, choice(key, ["Estimate", "Exact"], p.idx))), 2),
          `<span>"About how many snacks?" → <b>Estimate</b> &nbsp;|&nbsp; "Exact change from $20?" → <b>Exact</b></span>`
        ),
        2: sheet(GRADE, ctx, 2, "Estimate or Exact? (+ / −)", "Choose Strategy & Compute",
          "Choose <b>Estimate</b> or <b>Exact</b> for each problem, then find the requested value.",
          key => vlist(l2.map((p, i) =>
            `<div class="qhead"><span class="qn">${i + 1})</span><span>${p.text}</span></div>` +
            `<div class="qrow">${choice(key, ["Estimate", "Exact"], p.idx)} <span style="margin-left:8px">${p.followPrompt}</span> ${inp(key, p.followAns)}</div>`
          )),
          `<span>Choose Estimate for "about/roughly", then round; choose Exact for bills, scores, or totals.</span>`
        ),
        3: sheet(GRADE, ctx, 3, "Estimate or Exact? (+ / −)", "Evaluate & Refine Estimates",
          "Decide whether each student's estimate is <b>Reasonable</b> or <b>Not Reasonable</b>, then compute the exact answer.",
          key => vlist(l3.map((p, i) =>
            `<div class="qhead"><span class="qn">${i + 1})</span><span>${p.text}</span></div>` +
            `<div class="qrow">${choice(key, ["Reasonable", "Not Reasonable"], p.ansIdx)} <span style="margin-left:10px">Exact answer:</span> ${inp(key, p.exact)}</div>`
          )),
          `<span>3,890 + 2,120 ≈ 4,000 + 2,000 = <b>6,000</b> (Reasonable; Exact = 6,010)</span>`
        )
      };
    }
  });

  // =========================================================================
  // 4.CE.1.b — Estimate sums & differences ≤ 10,000
  // =========================================================================
  register({
    code: "4.CE.1.b",
    strand: "CE",
    title: "Estimate Sums & Differences (≤ 10,000)",
    levels: [
      "Round to Nearest 100",
      "Round to Nearest 1,000",
      "Estimate in Context & Compare"
    ],
    build(ctx) {
      // L1: 6 items rounding to nearest 100
      const l1 = ctx.gen(6, (rng, idx) => {
        const add = idx % 2 === 0;
        let a, b;
        if (add) {
          a = rng.int(215, 4885); b = rng.int(125, 9400 - a);
          if (a % 100 === 0 || b % 100 === 0) return null;
          const ra = roundHalfUp(a, 100), rb = roundHalfUp(b, 100);
          if (ra + rb > 10000) return null;
          return { id: `ce1b_1a_${a}_${b}`, op: "+", a, b, ra, rb, est: ra + rb };
        } else {
          a = rng.int(1215, 9685); b = rng.int(215, a - 450);
          if (a % 100 === 0 || b % 100 === 0) return null;
          const ra = roundHalfUp(a, 100), rb = roundHalfUp(b, 100);
          if (ra - rb <= 0) return null;
          return { id: `ce1b_1s_${a}_${b}`, op: "−", a, b, ra, rb, est: ra - rb };
        }
      });
      l1.forEach((p, i) => ctx.rec(1, i + 1, `Round to nearest 100: ${fmtNum(p.a)} ${p.op} ${fmtNum(p.b)}`, `${fmtNum(p.ra)} ${p.op} ${fmtNum(p.rb)} = ${fmtNum(p.est)}`));

      // L2: 6 items rounding to nearest 1,000
      const l2 = ctx.gen(6, (rng, idx) => {
        const add = idx % 2 === 0;
        if (add) {
          const a = rng.int(1150, 5850), b = rng.int(1150, 9450 - a);
          if (a % 1000 === 0 || b % 1000 === 0) return null;
          const ra = roundHalfUp(a, 1000), rb = roundHalfUp(b, 1000);
          if (ra + rb > 10000) return null;
          return { id: `ce1b_2a_${a}_${b}`, op: "+", a, b, ra, rb, est: ra + rb };
        } else {
          const a = rng.int(3150, 9450), b = rng.int(1150, a - 1400);
          if (a % 1000 === 0 || b % 1000 === 0) return null;
          const ra = roundHalfUp(a, 1000), rb = roundHalfUp(b, 1000);
          if (ra - rb <= 0) return null;
          return { id: `ce1b_2s_${a}_${b}`, op: "−", a, b, ra, rb, est: ra - rb };
        }
      });
      l2.forEach((p, i) => ctx.rec(2, i + 1, `Round to nearest 1,000: ${fmtNum(p.a)} ${p.op} ${fmtNum(p.b)}`, `${fmtNum(p.ra)} ${p.op} ${fmtNum(p.rb)} = ${fmtNum(p.est)}`));

      // L3: 5 contextual estimation problems
      const l3 = ctx.gen(5, (rng, idx) => {
        const name = rng.pick(NAMES);
        const place = idx < 3 ? 1000 : 100;
        const pLabel = place === 1000 ? "thousand" : "hundred";
        const add = idx % 2 === 0;
        let a, b, est, text;
        if (add) {
          a = place === 1000 ? rng.int(1230, 4860) : rng.int(1235, 4865);
          b = place === 1000 ? rng.int(1140, 9200 - a) : rng.int(1125, 9200 - a);
          const ra = roundHalfUp(a, place), rb = roundHalfUp(b, place);
          if (ra + rb > 10000) return null;
          est = ra + rb;
          const ctxs = [
            `A stadium welcomed ${fmtNum(a)} fans on Friday and ${fmtNum(b)} fans on Saturday. Round to the nearest ${pLabel} to estimate the total fans.`,
            `Two elementary schools collected ${fmtNum(a)} cans and ${fmtNum(b)} cans. Round to the nearest ${pLabel} to estimate the total cans.`,
            `${name}'s library checked out ${fmtNum(a)} books in May and ${fmtNum(b)} in June. Round to the nearest ${pLabel} to estimate the total.`
          ];
          text = ctxs[idx % ctxs.length];
        } else {
          a = place === 1000 ? rng.int(4240, 9480) : rng.int(3425, 9485);
          b = place === 1000 ? rng.int(1180, a - 1400) : rng.int(1125, a - 600);
          const ra = roundHalfUp(a, place), rb = roundHalfUp(b, place);
          if (ra - rb <= 0) return null;
          est = ra - rb;
          const ctxs = [
            `A charity goal is ${fmtNum(a)} books and ${fmtNum(b)} have been donated. Round to the nearest ${pLabel} to estimate how many more are needed.`,
            `A mountain peak is ${fmtNum(a)} feet high. ${name} climbed ${fmtNum(b)} feet. Round to the nearest ${pLabel} to estimate the feet remaining.`
          ];
          text = ctxs[idx % ctxs.length];
        }
        return { id: `ce1b_3_${place}_${a}_${b}`, text, est: fmtNum(est), note: `Rounded to nearest ${pLabel}` };
      });
      l3.forEach((p, i) => ctx.rec(3, i + 1, p.text, p.est, p.note));

      return {
        1: sheet(GRADE, ctx, 1, "Estimate Sums & Differences", "Round to the Nearest Hundred",
          "Round each number to the nearest <b>hundred</b>, then find the estimated sum or difference.",
          key => grid(l1.map((p, i) => qcell(i + 1, `${fmtNum(p.a)} ${p.op} ${fmtNum(p.b)}`,
            `<div class="qrow">${inp(key, fmtNum(p.ra), { size: 5 })} <b>${p.op}</b> ${inp(key, fmtNum(p.rb), { size: 5 })} <b>=</b> ${inp(key, fmtNum(p.est), { size: 6 })}</div>`
          )), 2),
          `<span>1,482 + 2,319 → 1,500 + 2,300 = <b>3,800</b></span>`
        ),
        2: sheet(GRADE, ctx, 2, "Estimate Sums & Differences", "Round to the Nearest Thousand",
          "Round each number to the nearest <b>thousand</b>, then find the estimated sum or difference.",
          key => grid(l2.map((p, i) => qcell(i + 1, `${fmtNum(p.a)} ${p.op} ${fmtNum(p.b)}`,
            `<div class="qrow">${inp(key, fmtNum(p.ra), { size: 5 })} <b>${p.op}</b> ${inp(key, fmtNum(p.rb), { size: 5 })} <b>=</b> ${inp(key, fmtNum(p.est), { size: 6 })}</div>`
          )), 2),
          `<span>6,845 − 2,190 → 7,000 − 2,000 = <b>5,000</b></span>`
        ),
        3: sheet(GRADE, ctx, 3, "Estimate Sums & Differences", "Estimation in Context",
          "Round each number to the stated place value and compute the estimated answer.",
          key => vlist(l3.map((p, i) =>
            `<div class="qhead"><span class="qn">${i + 1})</span><span>${p.text}</span></div>` +
            `<div class="qrow">Estimated answer: ${inp(key, p.est, { size: 8 })}</div>`
          )),
          `<span>Round both numbers first, then add or subtract the rounded values.</span>`
        )
      };
    }
  });

  // =========================================================================
  // 4.CE.1.c — Add & subtract whole numbers ≤ 10,000
  // =========================================================================
  register({
    code: "4.CE.1.c",
    strand: "CE",
    title: "Add & Subtract Whole Numbers (≤ 10,000)",
    levels: [
      "3- & 4-Digit Addition & Subtraction",
      "4-Digit with Regrouping",
      "Subtract Across Zeros & Missing Numbers"
    ],
    build(ctx) {
      // L1: 8 items (3-digit and 4-digit, sum <= 10,000)
      const l1 = ctx.gen(8, (rng, idx) => {
        const add = idx % 2 === 0;
        if (add) {
          const a = idx < 4 ? rng.int(214, 875) : rng.int(1214, 5685);
          const b = idx < 4 ? rng.int(123, 845) : rng.int(1123, 9950 - a);
          return { id: `ce1c_1a_${a}_${b}`, op: "+", a, b, ans: a + b };
        } else {
          const a = idx < 4 ? rng.int(456, 989) : rng.int(3450, 9875);
          const b = idx < 4 ? rng.int(123, a - 110) : rng.int(1125, a - 450);
          return { id: `ce1c_1s_${a}_${b}`, op: "−", a, b, ans: a - b };
        }
      });
      l1.forEach((p, i) => ctx.rec(1, i + 1, `${fmtNum(p.a)} ${p.op} ${fmtNum(p.b)}`, fmtNum(p.ans)));

      // L2: 8 items forcing regrouping in multiple places (sums <= 10,000)
      const l2 = ctx.gen(8, (rng, idx) => {
        const add = idx % 2 === 0;
        if (add) {
          const a = rng.int(1465, 5899), b = rng.int(1565, 9999 - a);
          if ((a % 10) + (b % 10) < 10) return null;
          if ((Math.floor(a / 10) % 10) + (Math.floor(b / 10) % 10) < 9) return null;
          return { id: `ce1c_2a_${a}_${b}`, op: "+", a, b, ans: a + b };
        } else {
          const a = rng.int(3211, 9844), b = rng.int(1355, a - 500);
          if ((a % 10) >= (b % 10)) return null;
          if ((Math.floor(a / 10) % 10) >= (Math.floor(b / 10) % 10)) return null;
          return { id: `ce1c_2s_${a}_${b}`, op: "−", a, b, ans: a - b };
        }
      });
      l2.forEach((p, i) => ctx.rec(2, i + 1, `${fmtNum(p.a)} ${p.op} ${fmtNum(p.b)}`, fmtNum(p.ans)));

      // L3: 4 subtract-across-zeros + 2 missing-number equations
      const l3a = ctx.gen(4, (rng, idx) => {
        const a = idx < 2 ? rng.int(3, 9) * 1000 : rng.int(4, 9) * 1000 + rng.int(1, 9);
        const b = rng.int(1234, a - 456);
        if (b % 10 === 0) return null;
        return { id: `ce1c_3z_${a}_${b}`, kind: "vert", op: "−", a, b, ans: a - b };
      });
      const l3b = ctx.gen(2, (rng, idx) => {
        if (idx === 0) {
          const miss = rng.int(1425, 4895), addend = rng.int(1345, 9950 - miss);
          return { id: `ce1c_3ma_${miss}_${addend}`, kind: "miss", eq: `___ + ${fmtNum(addend)} = ${fmtNum(miss + addend)}`, left: "", right: ` + ${fmtNum(addend)} = ${fmtNum(miss + addend)}`, ans: miss };
        } else {
          const total = rng.int(5200, 9850), miss = rng.int(1465, total - 1350);
          return { id: `ce1c_3ms_${total}_${miss}`, kind: "miss", eq: `${fmtNum(total)} − ___ = ${fmtNum(total - miss)}`, left: `${fmtNum(total)} − `, right: ` = ${fmtNum(total - miss)}`, ans: miss };
        }
      });
      const l3 = [...l3a, ...l3b];
      l3.forEach((p, i) => ctx.rec(3, i + 1, p.kind === "vert" ? `${fmtNum(p.a)} − ${fmtNum(p.b)}` : p.eq, fmtNum(p.ans)));

      return {
        1: sheet(GRADE, ctx, 1, "Add & Subtract Whole Numbers", "3- and 4-Digit Computation",
          "Find each exact sum or difference. Line up place values carefully.",
          key => grid(l1.map((p, i) => qcell(i + 1, "Compute:", vertOp(p.op, fmtNum(p.a), fmtNum(p.b), inp(key, fmtNum(p.ans), { size: 6 })), true)), 2),
          `<span>3,425 + 1,362 = <b>4,787</b> &nbsp;|&nbsp; 5,864 − 2,341 = <b>3,523</b></span>`
        ),
        2: sheet(GRADE, ctx, 2, "Add & Subtract Whole Numbers", "4-Digit Regrouping (≤ 10,000)",
          "Find each exact sum or difference. Show regrouping carefully.",
          key => grid(l2.map((p, i) => qcell(i + 1, "Compute:", vertOp(p.op, fmtNum(p.a), fmtNum(p.b), inp(key, fmtNum(p.ans), { size: 6 })), true)), 2),
          `<span>4,678 + 2,859 = <b>7,537</b> &nbsp;|&nbsp; 7,324 − 2,869 = <b>4,455</b></span>`
        ),
        3: sheet(GRADE, ctx, 3, "Add & Subtract Whole Numbers", "Across Zeros & Missing Numbers",
          "Subtract across zeros accurately, and find each missing number in problems 5–6.",
          key => grid(l3.map((p, i) => p.kind === "vert"
            ? qcell(i + 1, "Subtract across zeros:", vertOp("−", fmtNum(p.a), fmtNum(p.b), inp(key, fmtNum(p.ans), { size: 6 })), true)
            : qcell(i + 1, "Find the missing number:", `<div class="big-eq">${p.left}${inp(key, fmtNum(p.ans), { size: 6 })}${p.right}</div>`, true)
          ), 2),
          `<span>6,000 − 2,478 = <b>3,522</b> (Check: 3,522 + 2,478 = 6,000)</span>`
        )
      };
    }
  });

  // =========================================================================
  // 4.CE.1.d — Single- & multistep word problems (+ / -) up to 1,000,000
  // =========================================================================
  register({
    code: "4.CE.1.d",
    strand: "CE",
    title: "Addition & Subtraction Word Problems (≤ 1,000,000)",
    levels: [
      "Single-Step Problems (Up to 100,000)",
      "Two-Step Problems (Up to 500,000)",
      "Multistep Challenges (Up to 1,000,000)"
    ],
    build(ctx) {
      // L1: 5 single-step up to 100,000
      const l1 = ctx.gen(5, (rng, idx) => {
        const tpl = idx % 5;
        if (tpl === 0) {
          const a = rng.int(12450, 48900), b = rng.int(11200, 95000 - a);
          return { id: `ce1d_10_${a}_${b}`, text: `A Virginia state park welcomed ${fmtNum(a)} visitors in July and ${fmtNum(b)} visitors in August. How many visitors came in both months combined?`, ans: fmtNum(a + b), unit: "visitors" };
        }
        if (tpl === 1) {
          const a = rng.int(34500, 94500), b = rng.int(11250, a - 4500);
          return { id: `ce1d_11_${a}_${b}`, text: `A county library system owned ${fmtNum(a)} books. Students checked out ${fmtNum(b)} books in September. How many books remained on the shelves?`, ans: fmtNum(a - b), unit: "books" };
        }
        if (tpl === 2) {
          const a = rng.int(18400, 56900), b = rng.int(12100, 98000 - a);
          return { id: `ce1d_12_${a}_${b}`, text: `Two minor-league baseball games drew ${fmtNum(a)} fans and ${fmtNum(b)} fans. What was the combined attendance for both games?`, ans: fmtNum(a + b), unit: "fans" };
        }
        if (tpl === 3) {
          const a = rng.int(42000, 96500), b = rng.int(15400, a - 6000);
          return { id: `ce1d_13_${a}_${b}`, text: `A city planted ${fmtNum(a)} trees this year and ${fmtNum(b)} trees last year. How many more trees did the city plant this year?`, ans: fmtNum(a - b), unit: "trees" };
        }
        const a = rng.int(22350, 68400), b = rng.int(8450, 96000 - a);
        return { id: `ce1d_14_${a}_${b}`, text: `A food drive collected ${fmtNum(a)} pounds of canned goods in week one and ${fmtNum(b)} pounds in week two. How many pounds were collected in all?`, ans: fmtNum(a + b), unit: "pounds" };
      });
      l1.forEach((p, i) => ctx.rec(1, i + 1, p.text, `${p.ans} ${p.unit}`));

      // L2: 4 two-step up to 500,000
      const l2 = ctx.gen(4, (rng, idx) => {
        if (idx === 0) {
          const a = rng.int(62400, 185000), b = rng.int(48500, 165000), c = rng.int(25000, a + b - 20000);
          return { id: `ce1d_20_${a}_${b}_${c}`, text: `A science museum had ${fmtNum(a)} visitors in spring and ${fmtNum(b)} in summer. If ${fmtNum(c)} visitors were children, how many visitors were adults?`, ans: fmtNum(a + b - c), unit: "adults" };
        }
        if (idx === 1) {
          const goal = rng.int(250000, 480000), a = rng.int(65000, 145000), b = rng.int(55000, goal - a - 18000);
          return { id: `ce1d_21_${goal}_${a}_${b}`, text: `A regional charity set a goal of ${fmtNum(goal)} pennies. Schools donated ${fmtNum(a)} pennies in October and ${fmtNum(b)} in November. How many more pennies are needed to reach the goal?`, ans: fmtNum(goal - a - b), unit: "pennies" };
        }
        if (idx === 2) {
          const start = rng.int(120000, 290000), sold = rng.int(35000, start - 25000), made = rng.int(42000, 145000);
          return { id: `ce1d_22_${start}_${sold}_${made}`, text: `A warehouse started the month with ${fmtNum(start)} boxes. It shipped ${fmtNum(sold)} boxes and then received ${fmtNum(made)} new boxes. How many boxes are in the warehouse now?`, ans: fmtNum(start - sold + made), unit: "boxes" };
        }
        const a = rng.int(85000, 210000), b = rng.int(45000, 135000), c = rng.int(32000, 115000);
        return { id: `ce1d_23_${a}_${b}_${c}`, text: `Three counties recycled ${fmtNum(a)} bottles, ${fmtNum(b)} bottles, and ${fmtNum(c)} bottles during Earth Month. What was the total number of bottles recycled?`, ans: fmtNum(a + b + c), unit: "bottles" };
      });
      l2.forEach((p, i) => ctx.rec(2, i + 1, p.text, `${p.ans} ${p.unit}`));

      // L3: 4 multistep challenges up to 1,000,000
      const l3 = ctx.gen(4, (rng, idx) => {
        if (idx === 0) {
          const tot = rng.int(620000, 980000), a = rng.int(180000, 320000), b = rng.int(150000, tot - a - 90000);
          return { id: `ce1d_30_${tot}_${a}_${b}`, text: `Three Virginia airports served ${fmtNum(tot)} travelers in one week. Airport A served ${fmtNum(a)} travelers and Airport B served ${fmtNum(b)} travelers. How many travelers did Airport C serve?`, ans: fmtNum(tot - a - b), unit: "travelers" };
        }
        if (idx === 1) {
          const a = rng.int(215000, 395000), more = rng.int(24500, 98000);
          const b = a + more;
          if (a + b > 999999) return null;
          return { id: `ce1d_31_${a}_${more}`, text: `A website received ${fmtNum(a)} visits in January. In February, it received ${fmtNum(more)} more visits than in January. How many total visits did it receive across both months?`, ans: fmtNum(a + b), unit: "visits" };
        }
        if (idx === 2) {
          const a = rng.int(310000, 480000), less = rng.int(35000, 145000);
          const b = a - less;
          return { id: `ce1d_32_${a}_${less}`, text: `A national park recorded ${fmtNum(a)} hikers last year. This year it recorded ${fmtNum(less)} fewer hikers. How many hikers visited over the two years combined?`, ans: fmtNum(a + b), unit: "hikers" };
        }
        const a = rng.int(185000, 360000), b = rng.int(145000, 310000), c = rng.int(125000, 290000), d = rng.int(115000, 250000);
        if (a + b > 990000 || c + d > 990000 || a + b === c + d) return null;
        const diff = Math.abs((a + b) - (c + d));
        const hi = (a + b) > (c + d) ? "North Region" : "South Region";
        return { id: `ce1d_33_${a}_${b}_${c}_${d}`, text: `North Region logged ${fmtNum(a)} reading minutes in May and ${fmtNum(b)} in June. South Region logged ${fmtNum(c)} in May and ${fmtNum(d)} in June. How many more minutes did ${hi} log?`, ans: fmtNum(diff), unit: "minutes" };
      });
      l3.forEach((p, i) => ctx.rec(3, i + 1, p.text, `${p.ans} ${p.unit}`));

      return {
        1: sheet(GRADE, ctx, 1, "Addition & Subtraction Word Problems", "Single-Step (Up to 100,000)",
          "Read each problem carefully and find the exact answer.",
          key => vlist(l1.map((p, i) =>
            `<div class="qhead"><span class="qn">${i + 1})</span><span>${p.text}</span></div>` +
            `<div class="qrow">Answer: ${inp(key, p.ans, { size: 9 })} <span class="small">${p.unit}</span></div>`
          )),
          `<span>Check whether the story asks to combine (add) or compare / find what remains (subtract).</span>`
        ),
        2: sheet(GRADE, ctx, 2, "Addition & Subtraction Word Problems", "Two-Step Problems (Up to 500,000)",
          "Plan both steps carefully and write the final exact answer.",
          key => vlist(l2.map((p, i) =>
            `<div class="qhead"><span class="qn">${i + 1})</span><span>${p.text}</span></div>` +
            `<div class="qrow">Answer: ${inp(key, p.ans, { size: 10 })} <span class="small">${p.unit}</span></div>`
          )),
          `<span>Step 1: Combine the known parts. Step 2: Subtract from the goal or total.</span>`
        ),
        3: sheet(GRADE, ctx, 3, "Addition & Subtraction Word Problems", "Multistep Challenges (Up to 1,000,000)",
          "Solve each multistep problem accurately. Use estimation to check that your answer is reasonable.",
          key => vlist(l3.map((p, i) =>
            `<div class="qhead"><span class="qn">${i + 1})</span><span>${p.text}</span></div>` +
            `<div class="qrow">Answer: ${inp(key, p.ans, { size: 10 })} <span class="small">${p.unit}</span></div>`
          )),
          `<span>Read carefully for comparison clues like "more than January" before adding both months!</span>`
        )
      };
    }
  });

  // =========================================================================
  // 4.CE.1 — Parent Review
  // =========================================================================
  register({
    code: "4.CE.1",
    strand: "CE",
    title: "Whole-Number Addition & Subtraction Review",
    parent: ["4.CE.1.a", "4.CE.1.b", "4.CE.1.c", "4.CE.1.d"],
    levels: [
      "Foundations: Estimate & Compute",
      "Application: Regrouping & Stories",
      "Mastery: Multistep up to 1,000,000"
    ],
    build(ctx) {
      // L1: 6 items (2 est/exact, 2 round-100 estimates, 2 exact 4-digit)
      const l1ee = [
        ctx.gen(1, rng => makeAddSubEstScenario(rng, "est"))[0],
        ctx.gen(1, rng => makeAddSubEstScenario(rng, "exact"))[0]
      ];
      const l1est = ctx.gen(2, (rng, idx) => {
        const add = idx === 0;
        const a = add ? rng.int(1240, 4680) : rng.int(4240, 8860);
        const b = add ? rng.int(1150, 9200 - a) : rng.int(1140, a - 1200);
        const ra = roundHalfUp(a, 100), rb = roundHalfUp(b, 100);
        if (add && ra + rb > 10000) return null;
        return { id: `ce1_1e_${a}_${b}`, op: add ? "+" : "−", a, b, ans: fmtNum(add ? ra + rb : ra - rb) };
      });
      const l1ex = ctx.gen(2, (rng, idx) => {
        const add = idx === 0;
        const a = add ? rng.int(2145, 5678) : rng.int(5240, 9650);
        const b = add ? rng.int(1234, 9850 - a) : rng.int(1425, a - 600);
        return { id: `ce1_1x_${a}_${b}`, op: add ? "+" : "−", a, b, ans: fmtNum(add ? a + b : a - b) };
      });
      l1ee.forEach((p, i) => ctx.rec(1, i + 1, p.text, p.kind));
      l1est.forEach((p, i) => ctx.rec(1, i + 3, `Estimate (nearest 100): ${fmtNum(p.a)} ${p.op} ${fmtNum(p.b)}`, p.ans));
      l1ex.forEach((p, i) => ctx.rec(1, i + 5, `Exact: ${fmtNum(p.a)} ${p.op} ${fmtNum(p.b)}`, p.ans));

      // L2: 6 items (2 round-1000, 2 across-zeros/regrouping, 2 single-step word problems)
      const l2est = ctx.gen(2, (rng, idx) => {
        const add = idx === 0;
        const a = add ? rng.int(1260, 4820) : rng.int(4350, 9350);
        const b = add ? rng.int(1180, 9100 - a) : rng.int(1180, a - 1400);
        const ra = roundHalfUp(a, 1000), rb = roundHalfUp(b, 1000);
        if (add && ra + rb > 10000) return null;
        return { id: `ce1_2e_${a}_${b}`, op: add ? "+" : "−", a, b, ans: fmtNum(add ? ra + rb : ra - rb) };
      });
      const l2ex = ctx.gen(2, (rng, idx) => {
        if (idx === 0) {
          const a = rng.int(2675, 5895), b = rng.int(1785, 9950 - a);
          return { id: `ce1_2xa_${a}_${b}`, op: "+", a, b, ans: fmtNum(a + b) };
        }
        const a = rng.int(4, 9) * 1000, b = rng.int(1345, a - 567);
        return { id: `ce1_2xs_${a}_${b}`, op: "−", a, b, ans: fmtNum(a - b) };
      });
      const l2wp = ctx.gen(2, (rng, idx) => {
        if (idx === 0) {
          const a = rng.int(14250, 45800), b = rng.int(12350, 48900);
          return { id: `ce1_2w0_${a}_${b}`, text: `A museum logged ${fmtNum(a)} guests in June and ${fmtNum(b)} in July. Total guests?`, ans: fmtNum(a + b) };
        }
        const a = rng.int(38500, 89500), b = rng.int(12450, a - 5000);
        return { id: `ce1_2w1_${a}_${b}`, text: `A stadium holds ${fmtNum(a)} fans and ${fmtNum(b)} tickets sold. How many seats are open?`, ans: fmtNum(a - b) };
      });
      l2est.forEach((p, i) => ctx.rec(2, i + 1, `Estimate (nearest 1,000): ${fmtNum(p.a)} ${p.op} ${fmtNum(p.b)}`, p.ans));
      l2ex.forEach((p, i) => ctx.rec(2, i + 3, `Exact: ${fmtNum(p.a)} ${p.op} ${fmtNum(p.b)}`, p.ans));
      l2wp.forEach((p, i) => ctx.rec(2, i + 5, p.text, p.ans));

      // L3: 4 items (1 reasonableness, 1 missing number, 2 multistep up to 1,000,000)
      const l3r = ctx.gen(1, rng => {
        const a = rng.int(2340, 4780), b = rng.int(1450, 4290);
        const exact = a + b, good = roundHalfUp(a, 1000) + roundHalfUp(b, 1000);
        const ok = rng.next() < 0.5;
        const claimed = ok ? good : good + 2000;
        return { id: `ce1_3r_${a}_${b}_${claimed}`, text: `Mia estimated ${fmtNum(a)} + ${fmtNum(b)} ≈ ${fmtNum(claimed)}. Is her estimate reasonable? Find the exact sum.`, idx: ok ? 0 : 1, lbl: ok ? "Reasonable" : "Not Reasonable", exact: fmtNum(exact) };
      })[0];
      const l3m = ctx.gen(1, rng => {
        const tot = rng.int(6000, 9500), miss = rng.int(1456, tot - 1234);
        return { id: `ce1_3m_${tot}_${miss}`, eq: `${fmtNum(tot)} − ___ = ${fmtNum(tot - miss)}`, tot: fmtNum(tot), rem: fmtNum(tot - miss), ans: fmtNum(miss) };
      })[0];
      const l3w = ctx.gen(2, (rng, idx) => {
        if (idx === 0) {
          const goal = rng.int(450000, 920000), a = rng.int(125000, 295000), b = rng.int(115000, goal - a - 50000);
          return { id: `ce1_3w0_${goal}_${a}_${b}`, text: `A statewide reading goal is ${fmtNum(goal)} pages. Two regions read ${fmtNum(a)} and ${fmtNum(b)} pages. How many more pages are needed?`, ans: fmtNum(goal - a - b) };
        }
        const a = rng.int(215000, 390000), more = rng.int(35000, 95000);
        return { id: `ce1_3w1_${a}_${more}`, text: `Park visitors totaled ${fmtNum(a)} in Year 1. Year 2 had ${fmtNum(more)} more visitors than Year 1. What was the two-year total?`, ans: fmtNum(a + a + more) };
      });
      ctx.rec(3, 1, l3r.text, `${l3r.lbl}; ${l3r.exact}`);
      ctx.rec(3, 2, `Missing number: ${l3m.eq}`, l3m.ans);
      l3w.forEach((p, i) => ctx.rec(3, i + 3, p.text, p.ans));

      return {
        1: sheet(GRADE, ctx, 1, "Addition & Subtraction Review", "Estimate vs. Exact & 4-Digit Computation",
          "Answer each question using estimation or exact addition and subtraction.",
          key => grid([
            ...l1ee.map((p, i) => qcell(i + 1, p.text, choice(key, ["Estimate", "Exact"], p.idx))),
            ...l1est.map((p, i) => qcell(i + 3, `Estimate (nearest 100):`, `<div class="big-eq">${fmtNum(p.a)} ${p.op} ${fmtNum(p.b)} ≈ ${inp(key, p.ans, { size: 6 })}</div>`, true)),
            ...l1ex.map((p, i) => qcell(i + 5, `Find the exact answer:`, vertOp(p.op, fmtNum(p.a), fmtNum(p.b), inp(key, p.ans, { size: 6 })), true))
          ], 2),
          `<span>Estimate by rounding to the stated place; compute exact answers by aligning digits.</span>`
        ),
        2: sheet(GRADE, ctx, 2, "Addition & Subtraction Review", "Estimation, Regrouping & Stories",
          "Estimate to the nearest thousand (1–2), compute exact answers (3–4), and solve each word problem (5–6).",
          key => grid([
            ...l2est.map((p, i) => qcell(i + 1, `Estimate (nearest 1,000):`, `<div class="big-eq">${fmtNum(p.a)} ${p.op} ${fmtNum(p.b)} ≈ ${inp(key, p.ans, { size: 6 })}</div>`, true)),
            ...l2ex.map((p, i) => qcell(i + 3, `Find the exact answer:`, vertOp(p.op, fmtNum(p.a), fmtNum(p.b), inp(key, p.ans, { size: 6 })), true)),
            ...l2wp.map((p, i) => qcell(i + 5, p.text, `<div class="qrow">Answer: ${inp(key, p.ans, { size: 8 })}</div>`))
          ], 2),
          `<span>Check subtraction with addition: difference + subtrahend = minuend.</span>`
        ),
        3: sheet(GRADE, ctx, 3, "Addition & Subtraction Review", "Multistep Mastery up to 1,000,000",
          "Evaluate the estimate, find the missing number, and solve each multistep problem.",
          key => vlist([
            `<div class="qhead"><span class="qn">1)</span><span>${l3r.text}</span></div><div class="qrow">${choice(key, ["Reasonable", "Not Reasonable"], l3r.idx)} <span style="margin-left:8px">Exact:</span> ${inp(key, l3r.exact)}</div>`,
            `<div class="qhead"><span class="qn">2)</span><span>Find the missing number: <b>${l3m.tot} −</b> ${inp(key, l3m.ans, { size: 6 })} <b>= ${l3m.rem}</b></span></div>`,
            ...l3w.map((p, i) => `<div class="qhead"><span class="qn">${i + 3})</span><span>${p.text}</span></div><div class="qrow">Answer: ${inp(key, p.ans, { size: 10 })}</div>`)
          ]),
          `<span>Use estimation before and after solving multistep problems to verify reasonableness.</span>`
        )
      };
    }
  });

  // =========================================================================
  // 4.CE.2.a — Estimate vs Exact (× / ÷)
  // =========================================================================
  register({
    code: "4.CE.2.a",
    strand: "CE",
    title: "Estimate or Exact Answer? (× / ÷)",
    levels: [
      "Identify Estimate vs. Exact",
      "Choose Strategy & Solve",
      "Reasonableness in × / ÷ Stories"
    ],
    build(ctx) {
      const l1 = ctx.rng.shuffle([
        ...ctx.gen(3, rng => makeMulDivEstScenario(rng, "est")),
        ...ctx.gen(3, rng => makeMulDivEstScenario(rng, "exact"))
      ]);
      l1.forEach((p, i) => ctx.rec(1, i + 1, p.text, p.kind, p.note));

      const l2 = ctx.rng.shuffle([
        ...ctx.gen(3, rng => makeMulDivEstScenario(rng, "est")),
        ...ctx.gen(2, rng => makeMulDivEstScenario(rng, "exact"))
      ]);
      l2.forEach((p, i) => ctx.rec(2, i + 1, `${p.text} (${p.followPrompt})`, `${p.kind}; ${p.followAns}`, p.note));

      const l3 = ctx.gen(4, (rng, idx) => {
        const name = rng.pick(NAMES);
        const ok = idx % 2 === 0;
        if (idx < 2) {
          const a = rng.int(22, 78), b = rng.int(12, 48);
          const exact = a * b;
          const good = roundHalfUp(a, 10) * roundHalfUp(b, 10);
          const claimed = ok ? good : good + rng.pick([1000, 1500]);
          const isOk = Math.abs(claimed - exact) <= Math.max(400, exact * 0.25);
          return {
            id: `ce2a_3m_${a}_${b}_${claimed}`,
            text: `${name} estimated ${a} × ${b} ≈ ${fmtNum(claimed)}. Is this estimate reasonable? Find the exact product.`,
            ansIdx: isOk ? 0 : 1,
            ansLabel: isOk ? "Reasonable" : "Not Reasonable",
            exact: fmtNum(exact)
          };
        } else {
          const d = rng.int(3, 8), q = rng.int(24, 88);
          const divd = d * q;
          const good = roundHalfUp(q, 10);
          const claimed = ok ? good : good + rng.pick([40, 50, 60]);
          const isOk = Math.abs(claimed - q) <= 12;
          return {
            id: `ce2a_3d_${divd}_${d}_${claimed}`,
            text: `${name} estimated ${fmtNum(divd)} ÷ ${d} ≈ ${claimed}. Is this estimate reasonable? Find the exact quotient.`,
            ansIdx: isOk ? 0 : 1,
            ansLabel: isOk ? "Reasonable" : "Not Reasonable",
            exact: fmtNum(q)
          };
        }
      });
      l3.forEach((p, i) => ctx.rec(3, i + 1, p.text, `${p.ansLabel}; Exact = ${p.exact}`));

      return {
        1: sheet(GRADE, ctx, 1, "Estimate or Exact? (× / ÷)", "Deciding When to Estimate",
          "Read each multiplication or division story and choose <b>Estimate</b> or <b>Exact</b>.",
          key => grid(l1.map((p, i) => qcell(i + 1, p.text, choice(key, ["Estimate", "Exact"], p.idx))), 2),
          `<span>"About how many seats?" → <b>Estimate</b> &nbsp;|&nbsp; "Exact cost of 8 tickets?" → <b>Exact</b></span>`
        ),
        2: sheet(GRADE, ctx, 2, "Estimate or Exact? (× / ÷)", "Choose Strategy & Compute",
          "Select <b>Estimate</b> or <b>Exact</b>, then compute the requested value.",
          key => vlist(l2.map((p, i) =>
            `<div class="qhead"><span class="qn">${i + 1})</span><span>${p.text}</span></div>` +
            `<div class="qrow">${choice(key, ["Estimate", "Exact"], p.idx)} <span style="margin-left:8px">${p.followPrompt}</span> ${inp(key, p.followAns)}</div>`
          )),
          `<span>Round factors to compatible numbers when estimating; compute carefully when an exact value is needed.</span>`
        ),
        3: sheet(GRADE, ctx, 3, "Estimate or Exact? (× / ÷)", "Judge Reasonableness",
          "Decide if each estimate is <b>Reasonable</b> or <b>Not Reasonable</b>, then find the exact answer.",
          key => vlist(l3.map((p, i) =>
            `<div class="qhead"><span class="qn">${i + 1})</span><span>${p.text}</span></div>` +
            `<div class="qrow">${choice(key, ["Reasonable", "Not Reasonable"], p.ansIdx)} <span style="margin-left:10px">Exact answer:</span> ${inp(key, p.exact)}</div>`
          )),
          `<span>38 × 21 ≈ 40 × 20 = <b>800</b> (Reasonable; Exact = 798)</span>`
        )
      };
    }
  });

  // =========================================================================
  // 4.CE.2.b — Multiplication & division facts through 12 × 12
  // =========================================================================
  register({
    code: "4.CE.2.b",
    strand: "CE",
    title: "Multiplication & Division Facts (Through 12 × 12)",
    levels: [
      "Facts to 10 × 10 & Arrays",
      "Fluency Through 12 × 12",
      "Missing Factors & Fact Families"
    ],
    build(ctx) {
      // L1: 2 arrays + 6 facts up to 10×10
      const l1arr = ctx.gen(2, rng => {
        const r = rng.int(3, 5), c = rng.int(4, 8);
        return { id: `ce2b_1arr_${r}_${c}`, kind: "arr", r, c, ans: r * c };
      });
      const l1f = ctx.gen(6, (rng, idx) => {
        const a = rng.int(3, 10), b = rng.int(3, 10);
        const mul = idx % 2 === 0;
        return {
          id: `ce2b_1f_${mul ? "m" : "d"}_${a}_${b}`,
          kind: "eq",
          eq: mul ? `${a} × ${b} =` : `${a * b} ÷ ${a} =`,
          ans: mul ? a * b : b
        };
      });
      const l1 = [...l1arr, ...l1f];
      l1.forEach((p, i) => ctx.rec(1, i + 1, p.kind === "arr" ? `Array ${p.r} rows × ${p.c} columns` : p.eq, String(p.ans)));

      // L2: 8 facts focusing on 6..12 × 4..12
      const l2 = ctx.gen(8, (rng, idx) => {
        const a = rng.int(6, 12), b = rng.int(4, 12);
        const mul = idx % 2 === 0;
        return {
          id: `ce2b_2_${mul ? "m" : "d"}_${a}_${b}`,
          eq: mul ? `${a} × ${b} =` : `${a * b} ÷ ${a} =`,
          ans: mul ? a * b : b
        };
      });
      l2.forEach((p, i) => ctx.rec(2, i + 1, p.eq, String(p.ans)));

      // L3: 6 missing-factor & inverse-fact items
      const l3 = ctx.gen(6, (rng, idx) => {
        const a = rng.int(6, 12), b = rng.int(4, 12);
        const p = a * b;
        if (idx < 2) {
          return { id: `ce2b_3a_${a}_${b}`, kind: "m1", a, b, p, left: "", right: ` × ${b} = ${p}`, ans: a, q: `___ × ${b} = ${p}` };
        }
        if (idx < 4) {
          return { id: `ce2b_3b_${a}_${b}`, kind: "d1", a, b, p, left: `${p} ÷ `, right: ` = ${b}`, ans: a, q: `${p} ÷ ___ = ${b}` };
        }
        return { id: `ce2b_3c_${a}_${b}`, kind: "fam", a, b, p, q: `If ${a} × ${b} = ${p}, then ${p} ÷ ${b} = ___ and ${p} ÷ ${a} = ___`, ans1: a, ans2: b };
      });
      l3.forEach((p, i) => ctx.rec(3, i + 1, p.q, p.kind === "fam" ? `${p.ans1}, ${p.ans2}` : String(p.ans)));

      return {
        1: sheet(GRADE, ctx, 1, "Multiplication & Division Facts", "Arrays & Facts Through 10 × 10",
          "Use the arrays (1–2) and recall each multiplication or division fact (3–8).",
          key => grid(l1.map((p, i) => p.kind === "arr"
            ? qcell(i + 1, `Find the total in this ${p.r} × ${p.c} array:`,
                `<div class="qrow">${arraySvg(p.r, p.c, { s: 12 })} <b>${p.r} × ${p.c} =</b> ${inp(key, String(p.ans), { size: 4 })}</div>`, true)
            : qcell(i + 1, "Solve:", `<div class="big-eq">${p.eq} ${inp(key, String(p.ans), { size: 4 })}</div>`, true)
          ), 2),
          `<span>7 × 8 = <b>56</b> &nbsp;↔&nbsp; 56 ÷ 7 = <b>8</b></span>`
        ),
        2: sheet(GRADE, ctx, 2, "Multiplication & Division Facts", "Fluency Through 12 × 12",
          "Recall each multiplication and division fact automatically.",
          key => grid(l2.map((p, i) => qcell(i + 1, "Compute:",
            `<div class="big-eq">${p.eq} ${inp(key, String(p.ans), { size: 4 })}</div>`, true)), 2),
          `<span>12 × 8 = <b>96</b> &nbsp;↔&nbsp; 96 ÷ 12 = <b>8</b></span>`
        ),
        3: sheet(GRADE, ctx, 3, "Multiplication & Division Facts", "Missing Factors & Fact Families",
          "Use the relationship between multiplication and division to find each missing number.",
          key => grid(l3.map((p, i) => p.kind === "fam"
            ? qcell(i + 1, `Given <b>${p.a} × ${p.b} = ${p.p}</b>, complete:`,
                `<div class="qrow"><b>${p.p} ÷ ${p.b} =</b> ${inp(key, String(p.ans1), { size: 3 })} &nbsp;|&nbsp; <b>${p.p} ÷ ${p.a} =</b> ${inp(key, String(p.ans2), { size: 3 })}</div>`, true)
            : qcell(i + 1, "Find the missing number:", `<div class="big-eq">${p.left}${inp(key, String(p.ans), { size: 4 })}${p.right}</div>`, true)
          ), 2),
          `<span>___ × 9 = 108 → Since 108 ÷ 9 = <b>12</b>, the missing factor is <b>12</b>.</span>`
        )
      };
    }
  });

  // =========================================================================
  // 4.CE.2.c — Create equations representing equivalent expressions
  // =========================================================================
  register({
    code: "4.CE.2.c",
    strand: "CE",
    title: "Equivalent Mathematical Expressions",
    levels: [
      "Match Equivalent Expressions",
      "Balance Scales & Missing Values",
      "Multi-Operation Equations"
    ],
    build(ctx) {
      // L1: 5-pair match with distinct target values
      const l1pairs = ctx.gen(5, rng => {
        const vals = [12, 16, 18, 20, 24, 28, 30, 32, 36, 40, 42, 45, 48, 54, 56, 60, 64, 72];
        const v = rng.pick(vals);
        // Build two distinct expressions evaluating to v
        const mulPairs = factorPairs(v).filter(([a, b]) => a >= 2 && b <= 12);
        if (mulPairs.length < 1) return null;
        const [a, b] = rng.pick(mulPairs);
        const left = `${a} × ${b}`;
        const altType = rng.int(0, 2);
        let right;
        if (altType === 0 && mulPairs.length >= 2) {
          const other = mulPairs.find(([x, y]) => x !== a && y !== a);
          if (!other) return null;
          right = `${other[0]} × ${other[1]}`;
        } else if (altType === 1) {
          const add1 = rng.int(Math.max(4, Math.floor(v / 3)), v - 4);
          right = `${add1} + ${v - add1}`;
        } else {
          const sub2 = rng.int(6, 25);
          right = `${v + sub2} − ${sub2}`;
        }
        return { id: `ce2c_1v_${v}`, left, right, v };
      });
      const m1 = buildMatchData(ctx.rng, l1pairs);
      l1pairs.forEach((p, i) => ctx.rec(1, i + 1, `${p.left} (= ${p.v})`, `${m1.letters[m1.perm[i]]}. ${p.right}`));

      // L2: 6 balanceScaleSvg items
      const l2 = ctx.gen(6, (rng, idx) => {
        const a = rng.int(4, 11), b = rng.int(3, 9), v = a * b;
        if (idx % 3 === 0) {
          const k = rng.int(5, v - 5);
          return { id: `ce2c_2a_${a}_${b}_${k}`, lTxt: `${a} × ${b}`, rTxt: `? + ${k}`, ans: v - k, q: `${a} × ${b} = ? + ${k}` };
        }
        if (idx % 3 === 1) {
          const k = rng.int(8, 35);
          return { id: `ce2c_2s_${a}_${b}_${k}`, lTxt: `${a} × ${b}`, rTxt: `${v + k} − ?`, ans: k, q: `${a} × ${b} = ${v + k} − ?` };
        }
        const d = rng.int(3, 9), qv = rng.int(4, 12);
        const k = rng.int(2, qv - 1);
        return { id: `ce2c_2d_${d}_${qv}_${k}`, lTxt: `${d * qv} ÷ ${d}`, rTxt: `? + ${k}`, ans: qv - k, q: `${d * qv} ÷ ${d} = ? + ${k}` };
      });
      l2.forEach((p, i) => ctx.rec(2, i + 1, p.q, String(p.ans)));

      // L3: 6 multi-operation equations across +, -, ×, ÷
      const l3 = ctx.gen(6, (rng, idx) => {
        const t = idx % 4;
        if (t === 0) {
          const d = rng.int(4, 12), f1 = rng.int(2, 4), f2 = rng.int(2, 6);
          const v = f1 * f2;
          return { id: `ce2c_30_${d}_${f1}_${f2}`, left: `${d * v} ÷ ${d} = `, right: ` × ${f2}`, ans: f1, q: `${d * v} ÷ ${d} = ___ × ${f2}` };
        }
        if (t === 1) {
          const a = rng.int(6, 12), b = rng.int(5, 11), v = a * b;
          const top = v + rng.int(12, 45);
          return { id: `ce2c_31_${a}_${b}_${top}`, left: `${a} × ${b} = ${top} − `, right: "", ans: top - v, q: `${a} × ${b} = ${top} − ___` };
        }
        if (t === 2) {
          const f = rng.int(4, 12), q = rng.int(5, 12), v = f * q;
          const x = rng.int(12, v - 10);
          return { id: `ce2c_32_${f}_${q}_${x}`, left: `${x} + ${v - x} = ${f} × `, right: "", ans: q, q: `${x} + ${v - x} = ${f} × ___` };
        }
        const a = rng.int(5, 11), b = rng.int(4, 9), v = a * b;
        const mul = rng.int(2, 4);
        return { id: `ce2c_33_${a}_${b}_${mul}`, left: `${a} × ${b} = `, right: ` ÷ ${mul}`, ans: v * mul, q: `${a} × ${b} = ___ ÷ ${mul}` };
      });
      l3.forEach((p, i) => ctx.rec(3, i + 1, p.q, String(p.ans)));

      return {
        1: sheet(GRADE, ctx, 1, "Equivalent Mathematical Expressions", "Match Equal Expressions",
          "Connect each expression on the left to an equivalent expression on the right.",
          key => match(key, m1.leftHtml, m1.rightHtml, m1.perm),
          `<span>6 × 4 = 24 and 3 × 8 = 24, so <b>6 × 4 = 3 × 8</b>.</span>`
        ),
        2: sheet(GRADE, ctx, 2, "Equivalent Mathematical Expressions", "Balance Scales & Missing Numbers",
          "Each scale is balanced so both sides have the same value. Find the value of <b>?</b>.",
          key => grid(l2.map((p, i) => qcell(i + 1, "Balance the scale:",
            `${balanceScaleSvg(p.lTxt, p.rTxt)}<div class="qrow"><b>? =</b> ${inp(key, String(p.ans), { size: 4 })}</div>`, true)), 2),
          `<span>8 × 4 = 32, so ? + 12 = 32 → <b>? = 20</b></span>`
        ),
        3: sheet(GRADE, ctx, 3, "Equivalent Mathematical Expressions", "Multi-Operation Equations",
          "Find the missing number that makes both sides of each equation equal.",
          key => grid(l3.map((p, i) => qcell(i + 1, "Complete the equation:",
            `<div class="big-eq">${p.left}${inp(key, String(p.ans), { size: 4 })}${p.right}</div>`, true)), 2),
          `<span>96 ÷ 8 = 12, and <b>4</b> × 3 = 12, so 96 ÷ 8 = <b>4</b> × 3.</span>`
        )
      };
    }
  });

  // =========================================================================
  // 4.CE.2.d — Use = and ≠ to compare mathematical expressions
  // =========================================================================
  register({
    code: "4.CE.2.d",
    strand: "CE",
    title: "Compare Expressions Using = and ≠",
    levels: [
      "Basic Facts (= or ≠)",
      "Mixed Operations (= or ≠)",
      "Evaluate & Compare Multi-Digit Expressions"
    ],
    build(ctx) {
      function makeCmpPair(rng, hard) {
        const eq = rng.next() < 0.5;
        const a = rng.int(hard ? 6 : 3, 12), b = rng.int(hard ? 4 : 3, hard ? 12 : 9);
        const lv = a * b;
        const left = `${a} × ${b}`;
        let right, rv;
        const mode = rng.int(0, 2);
        if (mode === 0) {
          // addition or subtraction
          const k = rng.int(8, Math.max(12, Math.floor(lv / 2)));
          const delta = eq ? 0 : rng.pick([-4, -2, -1, 1, 2, 4]);
          rv = lv + delta;
          if (rv <= k) return null;
          right = rng.next() < 0.5 ? `${k} + ${rv - k}` : `${rv + k} − ${k}`;
        } else if (mode === 1) {
          // division
          const d = rng.int(2, 6);
          const delta = eq ? 0 : rng.pick([-3, -2, -1, 1, 2, 3]);
          rv = lv + delta;
          if (rv <= 2) return null;
          right = `${rv * d} ÷ ${d}`;
        } else {
          // multiplication
          const pairs = factorPairs(lv).filter(([x, y]) => x >= 2 && y <= 12 && x !== a && y !== a);
          if (eq && pairs.length) {
            const [x, y] = rng.pick(pairs);
            right = `${x} × ${y}`; rv = lv;
          } else {
            const c = rng.int(3, 12), d = rng.int(3, 12);
            if ((c * d === lv) !== eq) return null;
            right = `${c} × ${d}`; rv = c * d;
          }
        }
        return { id: `ce2d_${hard ? "h" : "b"}_${left}_${right}`, left, right, lv, rv, sym: lv === rv ? "=" : "≠" };
      }

      const l1 = ctx.gen(8, rng => makeCmpPair(rng, false));
      l1.forEach((p, i) => ctx.rec(1, i + 1, `${p.left} ? ${p.right}`, `${p.sym} (${p.lv} vs ${p.rv})`));

      const l2 = ctx.gen(8, rng => makeCmpPair(rng, true));
      l2.forEach((p, i) => ctx.rec(2, i + 1, `${p.left} ? ${p.right}`, `${p.sym} (${p.lv} vs ${p.rv})`));

      const l3 = ctx.gen(6, (rng, idx) => {
        const eq = idx % 2 === 0;
        const a = rng.int(12, 28), b = rng.int(3, 7);
        const lv = a * b;
        const left = `${a} × ${b}`;
        const delta = eq ? 0 : rng.pick([-10, -4, -2, 2, 4, 10]);
        const rv = lv + delta;
        const k = rng.int(15, 55);
        const right = idx % 3 === 0 ? `${rv + k} − ${k}` : idx % 3 === 1 ? `${k} + ${rv - k}` : `${rv * 2} ÷ 2`;
        return { id: `ce2d_3_${left}_${right}`, left, right, lv, rv, sym: lv === rv ? "=" : "≠" };
      });
      l3.forEach((p, i) => ctx.rec(3, i + 1, `${p.left} ? ${p.right}`, `${p.sym} (Left=${p.lv}, Right=${p.rv})`));

      return {
        1: sheet(GRADE, ctx, 1, "Equal or Not Equal? (= vs ≠)", "Compare Basic Expressions",
          "Click each circle to choose <b>=</b> (equal) or <b>≠</b> (not equal).",
          key => grid(l1.map((p, i) => qcell(i + 1, "Compare:",
            `<div class="big-eq">${p.left} ${cmp(key, p.sym, "=,≠")} ${p.right}</div>`, true)), 2),
          `<span>6 × 4 <b>=</b> 3 × 8 (both equal 24) &nbsp;|&nbsp; 7 × 5 <b>≠</b> 4 × 9 (35 vs. 36)</span>`
        ),
        2: sheet(GRADE, ctx, 2, "Equal or Not Equal? (= vs ≠)", "Compare Mixed Operations",
          "Evaluate both sides mentally or on paper, then select <b>=</b> or <b>≠</b>.",
          key => grid(l2.map((p, i) => qcell(i + 1, "Compare:",
            `<div class="big-eq">${p.left} ${cmp(key, p.sym, "=,≠")} ${p.right}</div>`, true)), 2),
          `<span>12 × 6 <b>=</b> 144 ÷ 2 (both equal 72)</span>`
        ),
        3: sheet(GRADE, ctx, 3, "Equal or Not Equal? (= vs ≠)", "Prove Your Comparison",
          "Find the value of each side, then click the circle to choose <b>=</b> or <b>≠</b>.",
          key => grid(l3.map((p, i) => qcell(i + 1, "Compare and prove:",
            `<div class="big-eq">${p.left} ${cmp(key, p.sym, "=,≠")} ${p.right}</div>` +
            `<div class="qrow small">Left: ${inp(key, String(p.lv), { size: 4 })} &nbsp;|&nbsp; Right: ${inp(key, String(p.rv), { size: 4 })}</div>`, true)), 2),
          `<span>15 × 4 = 60 and 82 − 22 = 60 → <b>=</b></span>`
        )
      };
    }
  });

  // =========================================================================
  // 4.CE.2.e — All factor pairs for whole numbers 1 to 100
  // =========================================================================
  register({
    code: "4.CE.2.e",
    strand: "CE",
    title: "Factor Pairs (1 to 100)",
    levels: [
      "Arrays & Factor Pairs (1–36)",
      "Complete All Factor Pairs (24–72)",
      "All Factors & Primes (Up to 100)"
    ],
    build(ctx) {
      // L1: 2 arrays + 4 factor-pair completions (12–36)
      const l1arr = ctx.gen(2, rng => {
        const pool = [[3, 4], [2, 6], [3, 6], [4, 5], [3, 8], [4, 6], [2, 9], [4, 4]];
        const [r, c] = rng.pick(pool);
        return { id: `ce2e_1a_${r}_${c}`, kind: "arr", r, c, n: r * c };
      });
      const l1nums = ctx.fresh([12, 14, 15, 16, 18, 20, 21, 22, 24, 25, 27, 28, 30, 32, 33, 35, 36], 4, x => `ce2e_1n_${x}`);
      const l1 = [
        ...l1arr,
        ...l1nums.map(n => ({ id: `ce2e_1n_${n}`, kind: "pairs", n, pairs: factorPairs(n) }))
      ];
      l1.forEach((p, i) => {
        if (p.kind === "arr") ctx.rec(1, i + 1, `Array for ${p.n} (${p.r} rows × ${p.c} cols)`, `${p.r} × ${p.c}`);
        else ctx.rec(1, i + 1, `All factor pairs of ${p.n}`, p.pairs.map(([a, b]) => `${a}×${b}`).join(", "));
      });

      // L2: 6 numbers (24–72) complete all factor pairs + count factors
      const l2pool = [24, 26, 28, 30, 32, 34, 36, 38, 39, 40, 42, 44, 45, 46, 48, 49, 50, 51, 52, 54, 55, 56, 57, 58, 60, 62, 63, 64, 65, 66, 68, 69, 70, 72];
      const l2 = ctx.fresh(l2pool, 6, x => `ce2e_2_${x}`).map(n => ({ n, pairs: factorPairs(n), facs: allFactors(n) }));
      l2.forEach((p, i) => ctx.rec(2, i + 1, `All factor pairs of ${p.n}`, `${p.pairs.map(([a, b]) => `${a}×${b}`).join(", ")} (${p.facs.length} factors)`));

      // L3: 5 items up to 100 (3 list all factors + pair count, 2 choice/reasoning including prime/square)
      const l3listPool = [48, 54, 56, 60, 63, 64, 66, 70, 72, 75, 76, 78, 80, 81, 84, 88, 90, 92, 96, 98, 99, 100];
      const l3a = ctx.fresh(l3listPool, 3, x => `ce2e_3l_${x}`).map(n => ({
        kind: "list", n, facs: allFactors(n), pairCnt: factorPairs(n).length
      }));
      const l3b = ctx.gen(2, (rng, idx) => {
        if (idx === 0) {
          const prime = rng.pick([29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97]);
          const comps = rng.shuffle([27, 33, 39, 45, 49, 51, 57, 63, 69, 77, 81, 87, 91, 93]).slice(0, 3);
          const opts = rng.shuffle([prime, ...comps]);
          return {
            id: `ce2e_3p_${prime}_${comps.join("_")}`,
            kind: "choice",
            prompt: "Which number has ONLY ONE factor pair (1 and itself)?",
            opts: opts.map(String),
            ansIdx: opts.indexOf(prime),
            ansTxt: String(prime)
          };
        } else {
          const target = rng.pick([36, 42, 48, 54, 56, 60, 64, 72, 80, 84, 90, 96]);
          const facs = allFactors(target);
          const good = rng.pick(factorPairs(target).filter(([a]) => a > 1));
          const bads = [];
          for (let k = 2; k <= 12 && bads.length < 3; k++) {
            if (target % k !== 0) {
              const approx = Math.round(target / k);
              if (k * approx !== target) bads.push(`${k} × ${approx}`);
            }
          }
          const goodStr = `${good[0]} × ${good[1]}`;
          const opts = rng.shuffle([goodStr, ...bads.slice(0, 3)]);
          return {
            id: `ce2e_3c_${target}_${good[0]}`,
            kind: "choice",
            prompt: `Which of the following is a valid factor pair for <b>${target}</b>?`,
            opts,
            ansIdx: opts.indexOf(goodStr),
            ansTxt: goodStr
          };
        }
      });
      const l3 = [...l3a, ...l3b];
      l3.forEach((p, i) => ctx.rec(3, i + 1,
        p.kind === "list" ? `List all factors of ${p.n} and number of factor pairs` : stripHtmlFrac(p.prompt),
        p.kind === "list" ? `${p.facs.join(", ")} (${p.pairCnt} pairs)` : p.ansTxt
      ));

      return {
        1: sheet(GRADE, ctx, 1, "Factor Pairs (1 to 100)", "Arrays & Factor Pairs (1–36)",
          "Write the factor pair shown by each array (1–2), then complete all factor pairs for each number (3–6).",
          key => grid(l1.map((p, i) => p.kind === "arr"
            ? qcell(i + 1, `Write the factor pair shown for <b>${p.n}</b>:`,
                `<div class="qrow">${arraySvg(p.r, p.c, { s: 12 })} ${inp(key, String(p.r), { size: 2 })} <b>×</b> ${inp(key, String(p.c), { size: 2 })} <b>= ${p.n}</b></div>`, true)
            : qcell(i + 1, `Complete all factor pairs of <b>${p.n}</b>:`,
                `<div class="qrow">${p.pairs.map(([a, b]) => `<span><b>${a} ×</b> ${inp(key, String(b), { size: 3 })}</span>`).join(" &nbsp; ")}</div>`)
          ), 2),
          `<span>Factor pairs of 18: <b>1 × 18</b>, <b>2 × 9</b>, <b>3 × 6</b></span>`
        ),
        2: sheet(GRADE, ctx, 2, "Factor Pairs (1 to 100)", "Complete All Factor Pairs (24–72)",
          "Complete every factor pair for each number and count the total number of distinct factors.",
          key => grid(l2.map((p, i) => qcell(i + 1, `Factor pairs of <b>${p.n}</b>:`,
            `<div class="qrow">${p.pairs.map(([a, b]) => `<span><b>${a} ×</b> ${inp(key, String(b), { size: 3 })}</span>`).join(" &nbsp; ")}</div>` +
            `<div class="qrow small">Total distinct factors: ${inp(key, String(p.facs.length), { size: 3 })}</div>`
          )), 2),
          `<span>36: 1×36, 2×18, 3×12, 4×9, 6×6 → <b>9</b> distinct factors (6 is counted once).</span>`
        ),
        3: sheet(GRADE, ctx, 3, "Factor Pairs (1 to 100)", "All Factors & Reasoning (Up to 100)",
          "List all factors in order from least to greatest (1–3) and answer the factor questions (4–5).",
          key => vlist(l3.map((p, i) => p.kind === "list"
            ? `<div class="qhead"><span class="qn">${i + 1})</span><span>List all factors of <b>${p.n}</b> from least to greatest:</span></div>` +
              `<div class="qrow">${inp(key, p.facs.join(", "), { size: 28, ph: "e.g. 1, 2, ..." })} <span class="small" style="margin-left:6px">Factor pairs:</span> ${inp(key, String(p.pairCnt), { size: 3 })}</div>`
            : `<div class="qhead"><span class="qn">${i + 1})</span><span>${p.prompt}</span></div>${choice(key, p.opts, p.ansIdx)}`
          )),
          `<span>Factors of 28: <b>1, 2, 4, 7, 14, 28</b> (3 factor pairs: 1×28, 2×14, 4×7)</span>`
        )
      };
    }
  });

  // =========================================================================
  // 4.CE.2.f — Common factors & GCF of up to three numbers
  // =========================================================================
  register({
    code: "4.CE.2.f",
    strand: "CE",
    title: "Common Factors & Greatest Common Factor (GCF)",
    levels: [
      "Common Factors & GCF (2 Numbers ≤ 36)",
      "GCF of 2 Numbers (Up to 100)",
      "Common Factors & GCF of 3 Numbers"
    ],
    build(ctx) {
      // L1: 6 pairs <= 36 with GCF >= 2
      const l1 = ctx.gen(6, rng => {
        const g = rng.pick([2, 3, 4, 5, 6, 8, 9, 12]);
        const p = rng.int(1, Math.floor(36 / g)), q = rng.int(p + 1, Math.floor(36 / g));
        if (q > Math.floor(36 / g) || gcd(p, q) !== 1) return null;
        const a = g * p, b = g * q;
        if (a < 6 || b > 36) return null;
        return { id: `ce2f_1_${a}_${b}`, a, b, cf: commonFactors([a, b]), gcf: g };
      });
      l1.forEach((p, i) => ctx.rec(1, i + 1, `Common factors & GCF of ${p.a} and ${p.b}`, `CF: ${p.cf.join(", ")}; GCF: ${p.gcf}`));

      // L2: 4 computation pairs up to 100 + 2 contextual GCF problems
      const l2a = ctx.gen(4, rng => {
        const g = rng.pick([4, 5, 6, 7, 8, 9, 10, 12, 14, 15, 16, 18, 20, 24]);
        const maxM = Math.floor(100 / g);
        if (maxM < 3) return null;
        const p = rng.int(2, maxM - 1), q = rng.int(p + 1, maxM);
        if (gcd(p, q) !== 1) return null;
        const a = g * p, b = g * q;
        return { id: `ce2f_2_${a}_${b}`, kind: "num", a, b, cf: commonFactors([a, b]), gcf: g };
      });
      const l2b = ctx.gen(2, (rng, idx) => {
        const g = rng.pick([6, 8, 9, 12, 14, 15, 16]);
        const [p, q] = rng.pick([[2, 3], [3, 4], [2, 5], [3, 5], [4, 5]]);
        const a = g * p, b = g * q;
        if (b > 100) return null;
        const name = rng.pick(NAMES);
        const text = idx === 0
          ? `${name} has ${a} red beads and ${b} blue beads to make identical bracelets with no leftovers. What is the greatest number of bracelets?`
          : `A teacher has ${a} pencils and ${b} erasers to make identical supply packs with none left over. What is the greatest number of packs?`;
        return { id: `ce2f_2w_${a}_${b}`, kind: "wp", text, gcf: g };
      });
      const l2 = [...l2a, ...l2b];
      l2.forEach((p, i) => ctx.rec(2, i + 1, p.kind === "num" ? `GCF of ${p.a} and ${p.b}` : p.text, String(p.gcf)));

      // L3: 5 items with 3 numbers (3 computation + 2 contextual)
      const l3a = ctx.gen(3, rng => {
        const g = rng.pick([2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 15]);
        const maxM = Math.floor(100 / g);
        if (maxM < 4) return null;
        const ms = rng.shuffle(range(1, maxM)).slice(0, 3).sort((x, y) => x - y);
        if (gcdArr(ms) !== 1 || ms[0] * g < 6) return null;
        const nums = ms.map(m => m * g);
        return { id: `ce2f_3_${nums.join("_")}`, kind: "num", nums, cf: commonFactors(nums), gcf: g };
      });
      const l3b = ctx.gen(2, (rng, idx) => {
        const g = rng.pick([4, 6, 8, 9, 12]);
        const ms = rng.pick([[2, 3, 5], [2, 3, 4], [3, 4, 5], [2, 5, 6], [3, 5, 7]]);
        const nums = ms.map(m => m * g);
        if (nums[2] > 100) return null;
        const name = rng.pick(NAMES);
        const text = idx === 0
          ? `${name} is making identical fruit baskets with ${nums[0]} apples, ${nums[1]} oranges, and ${nums[2]} pears. What is the greatest number of baskets ${name} can make with no fruit left over?`
          : `A camp has ${nums[0]} soccer balls, ${nums[1]} basketballs, and ${nums[2]} jump ropes to split into identical equipment bins. What is the greatest number of bins?`;
        return { id: `ce2f_3w_${nums.join("_")}`, kind: "wp", text, nums, gcf: g };
      });
      const l3 = [...l3a, ...l3b];
      l3.forEach((p, i) => ctx.rec(3, i + 1,
        p.kind === "num" ? `Common factors & GCF of ${p.nums.join(", ")}` : p.text,
        p.kind === "num" ? `CF: ${p.cf.join(", ")}; GCF: ${p.gcf}` : String(p.gcf)
      ));

      return {
        1: sheet(GRADE, ctx, 1, "Common Factors & GCF", "Two Numbers (Up to 36)",
          "List all common factors from least to greatest, then write the Greatest Common Factor (GCF).",
          key => grid(l1.map((p, i) => qcell(i + 1, `<b>${p.a}</b> and <b>${p.b}</b>`,
            `<div class="qrow small">Common factors: ${inp(key, p.cf.join(", "), { size: 12, ph: "1, 2, ..." })}</div>` +
            `<div class="qrow"><b>GCF =</b> ${inp(key, String(p.gcf), { size: 4 })}</div>`
          )), 2),
          `<span>12 and 18 → Common factors: <b>1, 2, 3, 6</b> → GCF = <b>6</b></span>`
        ),
        2: sheet(GRADE, ctx, 2, "Common Factors & GCF", "Two Numbers (Up to 100)",
          "Find the Greatest Common Factor (GCF) of each pair (1–4) and solve each word problem (5–6).",
          key => grid(l2.map((p, i) => p.kind === "num"
            ? qcell(i + 1, `Find the GCF of <b>${p.a}</b> and <b>${p.b}</b>:`,
                `<div class="qrow small">Common factors: ${inp(key, p.cf.join(", "), { size: 14 })}</div>` +
                `<div class="qrow"><b>GCF =</b> ${inp(key, String(p.gcf), { size: 4 })}</div>`)
            : qcell(i + 1, p.text, `<div class="qrow">Greatest number: ${inp(key, String(p.gcf), { size: 5 })}</div>`)
          ), 2),
          `<span>36 and 54 → Common factors: 1, 2, 3, 6, 9, 18 → GCF = <b>18</b></span>`
        ),
        3: sheet(GRADE, ctx, 3, "Common Factors & GCF", "Up to Three Numbers",
          "Find all common factors and the GCF of all three numbers (1–3), then solve each problem (4–5).",
          key => vlist(l3.map((p, i) => p.kind === "num"
            ? `<div class="qhead"><span class="qn">${i + 1})</span><span>Find the common factors and GCF of <b>${p.nums[0]}, ${p.nums[1]}, and ${p.nums[2]}</b>:</span></div>` +
              `<div class="qrow">Common factors: ${inp(key, p.cf.join(", "), { size: 14 })} &nbsp;|&nbsp; <b>GCF =</b> ${inp(key, String(p.gcf), { size: 4 })}</div>`
            : `<div class="qhead"><span class="qn">${i + 1})</span><span>${p.text}</span></div>` +
              `<div class="qrow">Answer (GCF): ${inp(key, String(p.gcf), { size: 5 })}</div>`
          )),
          `<span>18, 24, and 36 → Common factors: <b>1, 2, 3, 6</b> → GCF = <b>6</b></span>`
        )
      };
    }
  });

  // =========================================================================
  // 4.CE.2.g — Estimate & multiply 2d×1d, 3d×1d, and 2d×2d
  // =========================================================================
  register({
    code: "4.CE.2.g",
    strand: "CE",
    title: "Multi-Digit Multiplication",
    levels: [
      "2-Digit × 1-Digit & Area Models",
      "3-Digit × 1-Digit (Estimate & Multiply)",
      "2-Digit × 2-Digit & Area Models"
    ],
    build(ctx) {
      // L1: 2 area models + 4 vertical 2d×1d
      const l1a = ctx.gen(2, rng => {
        const tens = rng.int(2, 8) * 10, ones = rng.int(2, 9), f = rng.int(3, 9);
        const a = tens + ones;
        return { id: `ce2g_1m_${a}_${f}`, kind: "area", tens, ones, a, f, ans: a * f };
      });
      const l1b = ctx.gen(4, rng => {
        const a = rng.int(23, 97), f = rng.int(3, 9);
        if (a % 10 === 0) return null;
        return { id: `ce2g_1v_${a}_${f}`, kind: "vert", a, f, est: roundHalfUp(a, 10) * f, ans: a * f };
      });
      const l1 = [...l1a, ...l1b];
      l1.forEach((p, i) => ctx.rec(1, i + 1, `${p.a} × ${p.f}`, p.kind === "vert" ? `Est: ${fmtNum(p.est)}; Exact: ${fmtNum(p.ans)}` : fmtNum(p.ans)));

      // L2: 6 items 3d×1d (estimate by rounding to nearest 100 + exact)
      const l2 = ctx.gen(6, rng => {
        const a = rng.int(124, 987), f = rng.int(3, 9);
        if (a % 100 < 12) return null;
        return { id: `ce2g_2_${a}_${f}`, a, f, est: roundHalfUp(a, 100) * f, ans: a * f };
      });
      l2.forEach((p, i) => ctx.rec(2, i + 1, `${p.a} × ${p.f}`, `Est: ${fmtNum(p.est)}; Exact: ${fmtNum(p.ans)}`));

      // L3: 2 area models 2d×2d + 4 vertical 2d×2d
      const l3a = ctx.gen(2, rng => {
        const t1 = rng.int(2, 6) * 10, o1 = rng.int(2, 8);
        const t2 = rng.int(1, 5) * 10, o2 = rng.int(2, 8);
        const a = t1 + o1, b = t2 + o2;
        return { id: `ce2g_3m_${a}_${b}`, kind: "area", t1, o1, t2, o2, a, b, ans: a * b };
      });
      const l3b = ctx.gen(4, rng => {
        const a = rng.int(14, 89), b = rng.int(13, 79);
        if (a % 10 === 0 || b % 10 === 0) return null;
        return { id: `ce2g_3v_${a}_${b}`, kind: "vert", a, b, est: roundHalfUp(a, 10) * roundHalfUp(b, 10), ans: a * b };
      });
      const l3 = [...l3a, ...l3b];
      l3.forEach((p, i) => ctx.rec(3, i + 1, `${p.a} × ${p.b}`, p.kind === "vert" ? `Est: ${fmtNum(p.est)}; Exact: ${fmtNum(p.ans)}` : fmtNum(p.ans)));

      return {
        1: sheet(GRADE, ctx, 1, "Multi-Digit Multiplication", "2-Digit × 1-Digit & Area Models",
          "Use the area models (1–2), then estimate (nearest 10) and find the exact product (3–6).",
          key => grid(l1.map((p, i) => p.kind === "area"
            ? qcell(i + 1, `Find <b>${p.a} × ${p.f}</b> using the area model:`,
                `${areaModel2x1Svg(p.tens, p.ones, p.f, key)}<div class="qrow">Product: ${inp(key, fmtNum(p.ans), { size: 5 })}</div>`, true)
            : qcell(i + 1, "Estimate (nearest 10) & multiply:",
                `<div class="qrow">${vertOp("×", String(p.a), String(p.f), inp(key, fmtNum(p.ans), { size: 5 }))} <span class="small" style="margin-left:8px">Est: ${inp(key, fmtNum(p.est), { size: 5 })}</span></div>`, true)
          ), 2),
          `<span>47 × 6 = (40 × 6) + (7 × 6) = 240 + 42 = <b>282</b></span>`
        ),
        2: sheet(GRADE, ctx, 2, "Multi-Digit Multiplication", "3-Digit × 1-Digit (Estimate & Multiply)",
          "Round the 3-digit factor to the nearest hundred to estimate, then compute the exact product.",
          key => grid(l2.map((p, i) => qcell(i + 1, "Estimate & compute:",
            `<div class="qrow">${vertOp("×", fmtNum(p.a), String(p.f), inp(key, fmtNum(p.ans), { size: 6 }))} <span class="small" style="margin-left:8px">Est: ${inp(key, fmtNum(p.est), { size: 6 })}</span></div>`, true)), 2),
          `<span>384 × 5 → Est: 400 × 5 = <b>2,000</b> &nbsp;|&nbsp; Exact: <b>1,920</b></span>`
        ),
        3: sheet(GRADE, ctx, 3, "Multi-Digit Multiplication", "2-Digit × 2-Digit & Area Models",
          "Use the area models (1–2), then estimate (round both to nearest 10) and multiply (3–6).",
          key => grid(l3.map((p, i) => p.kind === "area"
            ? qcell(i + 1, `Find <b>${p.a} × ${p.b}</b> using partial products:`,
                `${areaModel2x2Svg(p.t1, p.o1, p.t2, p.o2, key)}<div class="qrow">Product: ${inp(key, fmtNum(p.ans), { size: 6 })}</div>`, true)
            : qcell(i + 1, "Estimate & multiply:",
                `<div class="qrow">${vertOp("×", String(p.a), String(p.b), inp(key, fmtNum(p.ans), { size: 6 }))} <span class="small" style="margin-left:8px">Est: ${inp(key, fmtNum(p.est), { size: 6 })}</span></div>`, true)
          ), 2),
          `<span>34 × 26 → Est: 30 × 30 = <b>900</b> &nbsp;|&nbsp; Exact: 600 + 180 + 80 + 24 = <b>884</b></span>`
        )
      };
    }
  });

  // =========================================================================
  // 4.CE.2.h — Single- & multistep multiplication word problems
  // =========================================================================
  register({
    code: "4.CE.2.h",
    strand: "CE",
    title: "Multiplication Word Problems",
    levels: [
      "Single-Step (2d × 1d & 3d × 1d)",
      "Single-Step (2d × 2d)",
      "Multistep Multiplication Stories"
    ],
    build(ctx) {
      const l1 = ctx.gen(5, (rng, idx) => {
        const name = rng.pick(NAMES);
        if (idx < 2) {
          const a = rng.int(24, 89), b = rng.int(4, 9);
          const ctxs = [
            `A florist arranges ${b} bouquets with ${a} flowers in each bouquet. How many flowers are used in all?`,
            `${name} packed ${b} crates with ${a} apples in each crate. How many apples did ${name} pack?`
          ];
          return { id: `ce2h_1a_${a}_${b}`, text: ctxs[idx], ans: fmtNum(a * b), unit: idx === 0 ? "flowers" : "apples" };
        }
        const a = rng.int(125, 485), b = rng.int(3, 9);
        const ctxs = [
          `A train travels ${a} miles each day for ${b} days. How many miles does the train travel in total?`,
          `An orchard harvested ${b} bins of peaches, with ${a} peaches in each bin. How many peaches were harvested?`,
          `A school ordered ${b} cases of notebooks. Each case holds ${a} notebooks. How many notebooks were ordered?`
        ];
        return { id: `ce2h_1b_${a}_${b}`, text: ctxs[idx - 2], ans: fmtNum(a * b), unit: ["miles", "peaches", "notebooks"][idx - 2] };
      });
      l1.forEach((p, i) => ctx.rec(1, i + 1, p.text, `${p.ans} ${p.unit}`));

      const l2 = ctx.gen(5, (rng, idx) => {
        const a = rng.int(14, 68), b = rng.int(12, 48);
        const ctxs = [
          [`A theater has ${a} rows with ${b} seats in each row. How many seats are in the theater?`, "seats"],
          [`A farmer planted ${a} rows of corn with ${b} stalks in each row. How many corn stalks were planted?`, "stalks"],
          [`Each bus holds ${a} students. If ${b} full buses go on a field trip, how many students are going?`, "students"],
          [`A tile setter lays ${a} tiles per hour for ${b} hours. How many tiles are laid in all?`, "tiles"],
          [`A bakery bakes ${a} muffins per batch and makes ${b} batches in one week. How many muffins are baked?`, "muffins"]
        ];
        return { id: `ce2h_2_${idx}_${a}_${b}`, text: ctxs[idx][0], ans: fmtNum(a * b), unit: ctxs[idx][1] };
      });
      l2.forEach((p, i) => ctx.rec(2, i + 1, p.text, `${p.ans} ${p.unit}`));

      const l3 = ctx.gen(4, (rng, idx) => {
        const name = rng.pick(NAMES);
        if (idx === 0) {
          const a = rng.int(14, 32), p1 = rng.int(12, 24), b = rng.int(12, 28), p2 = rng.int(6, 15);
          return { id: `ce2h_30_${a}_${p1}_${b}_${p2}`, text: `A museum sold ${a} adult tickets at $${p1} each and ${b} child tickets at $${p2} each. What was the total ticket sales?`, ans: `$${fmtNum(a * p1 + b * p2)}`, unit: "" };
        }
        if (idx === 1) {
          const boxes = rng.int(16, 38), per = rng.int(12, 28), given = rng.int(45, Math.min(250, boxes * per - 50));
          return { id: `ce2h_31_${boxes}_${per}_${given}`, text: `${name}'s school received ${boxes} boxes of pencils with ${per} pencils per box. Teachers handed out ${given} pencils. How many pencils remain?`, ans: fmtNum(boxes * per - given), unit: "pencils" };
        }
        if (idx === 2) {
          const a = rng.int(115, 295), b = rng.int(4, 8), extra = rng.int(35, 180);
          return { id: `ce2h_32_${a}_${b}_${extra}`, text: `A runner trained ${b} weeks running ${a} laps each week, plus ${extra} bonus laps before the race. How many laps did the runner complete in all?`, ans: fmtNum(a * b + extra), unit: "laps" };
        }
        const g1 = rng.int(14, 28), g2 = rng.int(12, 25), per = rng.int(12, 24);
        return { id: `ce2h_33_${g1}_${g2}_${per}`, text: `Class A made ${g1} gift bags and Class B made ${g2} gift bags. Each gift bag holds ${per} stickers. How many stickers did both classes use altogether?`, ans: fmtNum((g1 + g2) * per), unit: "stickers" };
      });
      l3.forEach((p, i) => ctx.rec(3, i + 1, p.text, `${p.ans}${p.unit ? " " + p.unit : ""}`));

      return {
        1: sheet(GRADE, ctx, 1, "Multiplication Word Problems", "Single-Step (2d × 1d & 3d × 1d)",
          "Solve each multiplication word problem carefully.",
          key => vlist(l1.map((p, i) =>
            `<div class="qhead"><span class="qn">${i + 1})</span><span>${p.text}</span></div>` +
            `<div class="qrow">Answer: ${inp(key, p.ans, { size: 7 })} <span class="small">${p.unit}</span></div>`
          )),
          `<span>6 crates × 145 apples = <b>870 apples</b></span>`
        ),
        2: sheet(GRADE, ctx, 2, "Multiplication Word Problems", "Single-Step (2-Digit × 2-Digit)",
          "Multiply the 2-digit factors to solve each real-world problem.",
          key => vlist(l2.map((p, i) =>
            `<div class="qhead"><span class="qn">${i + 1})</span><span>${p.text}</span></div>` +
            `<div class="qrow">Answer: ${inp(key, p.ans, { size: 7 })} <span class="small">${p.unit}</span></div>`
          )),
          `<span>24 rows × 18 seats = <b>432 seats</b></span>`
        ),
        3: sheet(GRADE, ctx, 3, "Multiplication Word Problems", "Multistep Problem Solving",
          "Solve each multistep problem. Check that every step makes sense in the story.",
          key => vlist(l3.map((p, i) =>
            `<div class="qhead"><span class="qn">${i + 1})</span><span>${p.text}</span></div>` +
            `<div class="qrow">Answer: ${inp(key, p.ans, { size: 8 })} <span class="small">${p.unit}</span></div>`
          )),
          `<span>Break multistep problems into smaller equations, then combine or subtract!</span>`
        )
      };
    }
  });

  // =========================================================================
  // 4.CE.2.i — Estimate & divide 2- or 3-digit by 1-digit
  // =========================================================================
  register({
    code: "4.CE.2.i",
    strand: "CE",
    title: "Divide 2- & 3-Digit Numbers by 1-Digit Divisors",
    levels: [
      "2-Digit ÷ 1-Digit (No Remainder)",
      "2- & 3-Digit ÷ 1-Digit (With Remainders)",
      "Estimate & Divide 3-Digit ÷ 1-Digit"
    ],
    build(ctx) {
      // L1: 8 items 2d ÷ 1d exact
      const l1 = ctx.gen(8, rng => {
        const d = rng.int(2, 9);
        const minQ = Math.max(11, Math.ceil(24 / d));
        const maxQ = Math.floor(99 / d);
        if (maxQ < minQ) return null;
        const q = rng.int(minQ, maxQ);
        return { id: `ce2i_1_${d * q}_${d}`, divd: d * q, d, q };
      });
      l1.forEach((p, i) => ctx.rec(1, i + 1, `${p.divd} ÷ ${p.d}`, String(p.q)));

      // L2: 6 items (3 two-digit, 3 three-digit) with nonzero remainders
      const l2 = ctx.gen(6, (rng, idx) => {
        const d = rng.int(3, 9);
        const q = idx < 3 ? rng.int(11, Math.floor(96 / d)) : rng.int(Math.max(20, Math.ceil(120 / d)), Math.min(140, Math.floor(990 / d)));
        const r = rng.int(1, d - 1);
        const divd = d * q + r;
        if (idx < 3 && divd >= 100) return null;
        if (idx >= 3 && (divd < 100 || divd > 999)) return null;
        return { id: `ce2i_2_${divd}_${d}`, divd, d, q, r, ans: `${q} R ${r}` };
      });
      l2.forEach((p, i) => ctx.rec(2, i + 1, `${p.divd} ÷ ${p.d}`, p.ans));

      // L3: 6 items 3d ÷ 1d (including zero in quotient on 2 items) + compatible estimate choice
      const l3 = ctx.gen(6, (rng, idx) => {
        const d = rng.int(3, 9);
        let q, r;
        if (idx < 2) {
          // Zero in tens place: 102..109 or 202..208
          const h = rng.int(1, Math.min(2, Math.floor(9 / d)));
          q = h * 100 + rng.int(2, 9);
          r = idx === 0 ? 0 : rng.int(1, d - 1);
        } else {
          q = rng.int(Math.max(24, Math.ceil(130 / d)), Math.min(148, Math.floor(980 / d)));
          r = idx % 2 === 0 ? 0 : rng.int(1, d - 1);
        }
        const divd = d * q + r;
        if (divd < 100 || divd > 999) return null;
        const bestEst = roundHalfUp(q, 10);
        const dec1 = Math.max(10, bestEst - rng.pick([20, 30]));
        const dec2 = bestEst + rng.pick([20, 30]);
        if (dec1 === bestEst || dec2 === bestEst || dec1 === dec2) return null;
        const opts = rng.shuffle([bestEst, dec1, dec2]).map(v => `≈ ${v}`);
        const ansStr = r === 0 ? String(q) : `${q} R ${r}`;
        return { id: `ce2i_3_${divd}_${d}`, divd, d, q, r, ansStr, opts, estIdx: opts.indexOf(`≈ ${bestEst}`), bestEst };
      });
      l3.forEach((p, i) => ctx.rec(3, i + 1, `${p.divd} ÷ ${p.d}`, `Est ≈ ${p.bestEst}; Exact = ${p.ansStr}`));

      return {
        1: sheet(GRADE, ctx, 1, "Division by 1-Digit Divisors", "2-Digit ÷ 1-Digit (No Remainder)",
          "Find each exact quotient.",
          key => grid(l1.map((p, i) => qcell(i + 1, "Divide:",
            `<div class="big-eq">${p.divd} ÷ ${p.d} = ${inp(key, String(p.q), { size: 4 })}</div>`, true)), 2),
          `<span>84 ÷ 6 = <b>14</b> (Check: 14 × 6 = 84)</span>`
        ),
        2: sheet(GRADE, ctx, 2, "Division by 1-Digit Divisors", "Quotients with Remainders",
          "Divide and write each answer with its remainder (for example: <b>24 R 3</b>).",
          key => grid(l2.map((p, i) => qcell(i + 1, "Divide:",
            `<div class="big-eq">${p.divd} ÷ ${p.d} = ${inp(key, p.ans, { size: 7, ph: "q R r" })}</div>`, true)), 2),
          `<span>75 ÷ 4 = <b>18 R 3</b> (Check: 18 × 4 + 3 = 75)</span>`
        ),
        3: sheet(GRADE, ctx, 3, "Division by 1-Digit Divisors", "Estimate & Divide 3-Digit Numbers",
          "Select the closest compatible-number estimate, then find the exact quotient (include <b>R</b> if there is a remainder).",
          key => grid(l3.map((p, i) => qcell(i + 1, `<b>${p.divd} ÷ ${p.d}</b>`,
            `<div class="qrow small">Estimate: ${choice(key, p.opts, p.estIdx)}</div>` +
            `<div class="qrow">Exact: ${inp(key, p.ansStr, { size: 8, ph: "q or q R r" })}</div>`
          )), 2),
          `<span>415 ÷ 4 → Est: 400 ÷ 4 = <b>≈ 100</b> &nbsp;|&nbsp; Exact: <b>103 R 3</b></span>`
        )
      };
    }
  });

  // =========================================================================
  // 4.CE.2.j — Single-step division word problems
  // =========================================================================
  register({
    code: "4.CE.2.j",
    strand: "CE",
    title: "Single-Step Division Word Problems",
    levels: [
      "2-Digit ÷ 1-Digit Stories",
      "3-Digit ÷ 1-Digit Stories (Exact)",
      "Estimate & Solve Division Stories"
    ],
    build(ctx) {
      const l1 = ctx.gen(5, (rng, idx) => {
        const d = rng.int(3, 9), q = rng.int(Math.max(11, Math.ceil(28 / d)), Math.floor(98 / d));
        const tot = d * q;
        const name = rng.pick(NAMES);
        const stories = [
          [`${name} placed ${tot} photos equally onto ${d} scrapbook pages. How many photos are on each page?`, "photos"],
          [`A coach divided ${tot} cones equally among ${d} practice stations. How many cones are at each station?`, "cones"],
          [`A baker packed ${tot} rolls into bags of ${d}. How many bags of rolls did the baker fill?`, "bags"],
          [`${tot} students signed up for ${d} equal art workshops. How many students are in each workshop?`, "students"],
          [`${name} shared ${tot} stickers equally among ${d} friends. How many stickers did each friend get?`, "stickers"]
        ];
        return { id: `ce2j_1_${idx}_${tot}_${d}`, text: stories[idx][0], ans: String(q), unit: stories[idx][1] };
      });
      l1.forEach((p, i) => ctx.rec(1, i + 1, p.text, `${p.ans} ${p.unit}`));

      const l2 = ctx.gen(5, (rng, idx) => {
        const d = rng.int(3, 9), q = rng.int(Math.max(22, Math.ceil(125 / d)), Math.min(135, Math.floor(960 / d)));
        const tot = d * q;
        const stories = [
          [`A warehouse packs ${tot} cans evenly into ${d} large crates. How many cans are in each crate?`, "cans"],
          [`A hiker walked ${tot} miles over ${d} days, walking the same distance each day. How many miles did she walk each day?`, "miles"],
          [`A library shelf system holds ${tot} books spread evenly across ${d} bookcases. How many books are on each bookcase?`, "books"],
          [`A school spent $${tot} on ${d} identical science kits. How much did each science kit cost?`, "dollars"],
          [`A gardener planted ${tot} tulip bulbs in ${d} equal rows. How many bulbs are in each row?`, "bulbs"]
        ];
        return { id: `ce2j_2_${idx}_${tot}_${d}`, text: stories[idx][0], ans: String(q), unit: stories[idx][1] };
      });
      l2.forEach((p, i) => ctx.rec(2, i + 1, p.text, `${p.ans} ${p.unit}`));

      const l3 = ctx.gen(4, (rng, idx) => {
        const d = rng.int(4, 9);
        const q = rng.int(Math.max(25, Math.ceil(140 / d)), Math.min(125, Math.floor(920 / d)));
        const r = idx < 2 ? 0 : rng.int(1, d - 1);
        const tot = d * q + r;
        const bestEst = roundHalfUp(q, 10);
        const opts = rng.shuffle([bestEst, Math.max(10, bestEst - 20), bestEst + 20]).map(v => `≈ ${v}`);
        if (r === 0) {
          const text = idx === 0
            ? `A factory produced ${tot} toy cars in ${d} equal shifts. Estimate first, then find the exact number of cars per shift.`
            : `A community garden harvested ${tot} tomatoes and split them equally into ${d} boxes. Estimate first, then find the exact count per box.`;
          return { id: `ce2j_3e_${tot}_${d}`, text, hasRem: false, opts, estIdx: opts.indexOf(`≈ ${bestEst}`), bestEst, q, r };
        } else {
          const text = idx === 2
            ? `${tot} beads are placed into bags of ${d}. How many full bags can be filled, and how many beads will be left over?`
            : `A baker made ${tot} cookies to put in boxes of ${d}. How many full boxes can be packed, and how many cookies remain?`;
          return { id: `ce2j_3r_${tot}_${d}`, text, hasRem: true, opts, estIdx: opts.indexOf(`≈ ${bestEst}`), bestEst, q, r };
        }
      });
      l3.forEach((p, i) => ctx.rec(3, i + 1, p.text, p.hasRem ? `${p.q} full, ${p.r} left over` : `Est ≈ ${p.bestEst}; Exact = ${p.q}`));

      return {
        1: sheet(GRADE, ctx, 1, "Single-Step Division Word Problems", "2-Digit ÷ 1-Digit Equal Groups",
          "Write and solve a division equation for each story.",
          key => vlist(l1.map((p, i) =>
            `<div class="qhead"><span class="qn">${i + 1})</span><span>${p.text}</span></div>` +
            `<div class="qrow">Answer: ${inp(key, p.ans, { size: 6 })} <span class="small">${p.unit}</span></div>`
          )),
          `<span>96 stickers ÷ 8 friends = <b>12 stickers</b> each</span>`
        ),
        2: sheet(GRADE, ctx, 2, "Single-Step Division Word Problems", "3-Digit ÷ 1-Digit Stories",
          "Divide to solve each contextual problem.",
          key => vlist(l2.map((p, i) =>
            `<div class="qhead"><span class="qn">${i + 1})</span><span>${p.text}</span></div>` +
            `<div class="qrow">Answer: ${inp(key, p.ans, { size: 6 })} <span class="small">${p.unit}</span></div>`
          )),
          `<span>315 books ÷ 7 bookcases = <b>45 books</b> per bookcase</span>`
        ),
        3: sheet(GRADE, ctx, 3, "Single-Step Division Word Problems", "Estimate & Solve 3-Digit Stories",
          "Choose the best estimate for 1–2, then find the exact values for all four problems.",
          key => vlist(l3.map((p, i) => p.hasRem
            ? `<div class="qhead"><span class="qn">${i + 1})</span><span>${p.text}</span></div>` +
              `<div class="qrow">Full groups: ${inp(key, String(p.q), { size: 5 })} &nbsp;|&nbsp; Left over: ${inp(key, String(p.r), { size: 4 })}</div>`
            : `<div class="qhead"><span class="qn">${i + 1})</span><span>${p.text}</span></div>` +
              `<div class="qrow">Est: ${choice(key, p.opts, p.estIdx)} <span style="margin-left:8px">Exact:</span> ${inp(key, String(p.q), { size: 5 })}</div>`
          )),
          `<span>Always check your division: (divisor × quotient) + remainder = dividend.</span>`
        )
      };
    }
  });

  // =========================================================================
  // 4.CE.2.k — Interpret quotient & remainder in context
  // =========================================================================
  register({
    code: "4.CE.2.k",
    strand: "CE",
    title: "Interpret Quotients & Remainders",
    levels: [
      "Choose How to Use the Remainder",
      "Divide & Interpret in Context",
      "All Remainder Interpretations (3-Digit)"
    ],
    build(ctx) {
      const RULE_OPTS = ["Drop remainder", "Round up (+1)", "Use remainder"];

      function makeRemStory(rng, type, threeDigit) {
        // type: 0 = drop R, 1 = round up, 2 = use R
        const d = rng.int(4, 9);
        const q = threeDigit ? rng.int(Math.max(18, Math.ceil(115 / d)), Math.min(85, Math.floor(650 / d)))
                             : rng.int(Math.max(6, Math.ceil(26 / d)), Math.floor(94 / d));
        const r = rng.int(1, d - 1);
        const tot = d * q + r;
        const name = rng.pick(NAMES);
        if (type === 0) {
          const tpls = [
            [`${name} has $${tot} to buy books that cost $${d} each. What is the greatest number of books ${name} can buy?`, "books"],
            [`A coach divides ${tot} players into full teams of ${d}. How many full teams can be formed?`, "teams"],
            [`A baker puts ${d} muffins in each box. With ${tot} muffins, how many full boxes can be packed?`, "full boxes"]
          ];
          const [text, unit] = rng.pick(tpls);
          return { id: `ce2k_0_${tot}_${d}_${unit}`, type: 0, tot, d, q, r, text, ans: q, unit, divAns: `${q} R ${r}` };
        }
        if (type === 1) {
          const tpls = [
            [`${tot} students are going on a trip in vans that hold ${d} students each. How many vans are needed so everyone rides?`, "vans"],
            [`A cafeteria needs tables seating ${d} guests each for ${tot} guests. What is the fewest tables needed so everyone sits?`, "tables"],
            [`${name} is placing ${tot} trading cards into album pages that hold ${d} cards each. How many pages are needed for ALL the cards?`, "pages"]
          ];
          const [text, unit] = rng.pick(tpls);
          return { id: `ce2k_1_${tot}_${d}_${unit}`, type: 1, tot, d, q, r, text, ans: q + 1, unit, divAns: `${q} R ${r}` };
        }
        const tpls = [
          [`${name} shares ${tot} marbles equally among ${d} friends and keeps the leftovers. How many marbles does ${name} keep?`, "marbles"],
          [`${tot} students ride in vans holding ${d} each. After filling as many vans as possible, how many students ride in the last partially filled van?`, "students"],
          [`A florist packs ${tot} roses into bunches of ${d}. How many extra roses are left over?`, "roses"]
        ];
        const [text, unit] = rng.pick(tpls);
        return { id: `ce2k_2_${tot}_${d}_${unit}`, type: 2, tot, d, q, r, text, ans: r, unit, divAns: `${q} R ${r}` };
      }

      const l1 = ctx.rng.shuffle([
        ...ctx.gen(2, rng => makeRemStory(rng, 1, false)),
        ...ctx.gen(2, rng => makeRemStory(rng, 0, false)),
        ...ctx.gen(1, rng => makeRemStory(rng, 2, false))
      ]);
      l1.forEach((p, i) => ctx.rec(1, i + 1, p.text, `${RULE_OPTS[p.type]} → ${p.ans} ${p.unit} (${p.divAns})`));

      const l2 = ctx.rng.shuffle([
        ...ctx.gen(2, rng => makeRemStory(rng, 1, true)),
        ...ctx.gen(2, rng => makeRemStory(rng, 0, true)),
        ...ctx.gen(1, rng => makeRemStory(rng, 2, true))
      ]);
      l2.forEach((p, i) => ctx.rec(2, i + 1, p.text, `${p.divAns} → ${p.ans} ${p.unit}`));

      const l3a = ctx.rng.shuffle([
        ...ctx.gen(1, rng => makeRemStory(rng, 0, true)),
        ...ctx.gen(1, rng => makeRemStory(rng, 1, true)),
        ...ctx.gen(1, rng => makeRemStory(rng, 2, true))
      ]);
      // 4th L3 item: "how many MORE needed to fill the last group?" -> d - r
      const l3extra = ctx.gen(1, rng => {
        const d = rng.int(5, 9), q = rng.int(22, 65), r = rng.int(1, d - 1);
        const tot = d * q + r;
        const needMore = d - r;
        return {
          id: `ce2k_3m_${tot}_${d}`,
          text: `A school packs ${tot} water bottles into crates holding ${d} bottles each. How many MORE bottles are needed to completely fill the last crate?`,
          divAns: `${q} R ${r}`,
          ans: needMore,
          unit: "more bottles"
        };
      })[0];
      const l3 = [...l3a, l3extra];
      l3.forEach((p, i) => ctx.rec(3, i + 1, p.text, `${p.divAns} → ${p.ans} ${p.unit}`));

      return {
        1: sheet(GRADE, ctx, 1, "Interpret Quotients & Remainders", "Choose How to Handle the Remainder",
          "Select how to use the remainder, then write the final answer to the story.",
          key => vlist(l1.map((p, i) =>
            `<div class="qhead"><span class="qn">${i + 1})</span><span>${p.text}</span></div>` +
            `<div class="qrow">${choice(key, RULE_OPTS, p.type)} <span style="margin-left:6px">Final answer:</span> ${inp(key, String(p.ans), { size: 4 })} <span class="small">${p.unit}</span></div>`
          )),
          `<span>35 ÷ 6 = 5 R 5 → Vans needed: <b>Round up (+1) → 6 vans</b></span>`
        ),
        2: sheet(GRADE, ctx, 2, "Interpret Quotients & Remainders", "Divide & Answer the Story",
          "First write the division result (with <b>R</b>), then write the final contextual answer.",
          key => vlist(l2.map((p, i) =>
            `<div class="qhead"><span class="qn">${i + 1})</span><span>${p.text}</span></div>` +
            `<div class="qrow">Division: ${inp(key, p.divAns, { size: 7, ph: "q R r" })} &nbsp;→&nbsp; Final answer: ${inp(key, String(p.ans), { size: 5 })} <span class="small">${p.unit}</span></div>`
          )),
          `<span>147 ÷ 6 = 24 R 3 → Full boxes: <b>24</b> | Boxes for all: <b>25</b> | Left over: <b>3</b></span>`
        ),
        3: sheet(GRADE, ctx, 3, "Interpret Quotients & Remainders", "Mastery: All Remainder Types",
          "Divide carefully and interpret the quotient and remainder to answer each question.",
          key => vlist(l3.map((p, i) =>
            `<div class="qhead"><span class="qn">${i + 1})</span><span>${p.text}</span></div>` +
            `<div class="qrow">Division: ${inp(key, p.divAns, { size: 7, ph: "q R r" })} &nbsp;→&nbsp; Answer: ${inp(key, String(p.ans), { size: 5 })} <span class="small">${p.unit}</span></div>`
          )),
          `<span>Tip for #4: If 3 items are in a crate of 8, you need 8 − 3 = <b>5 more</b> to fill it!</span>`
        )
      };
    }
  });

  // =========================================================================
  // 4.CE.2 — Parent Review
  // =========================================================================
  register({
    code: "4.CE.2",
    strand: "CE",
    title: "Multiplication, Division & Factors Review",
    parent: ["4.CE.2.a", "4.CE.2.b", "4.CE.2.c", "4.CE.2.d", "4.CE.2.e", "4.CE.2.f", "4.CE.2.g", "4.CE.2.h", "4.CE.2.i", "4.CE.2.j", "4.CE.2.k"],
    levels: [
      "Facts, Equivalence & Factors",
      "Multi-Digit × / ÷ & GCF",
      "Word Problems & Remainders"
    ],
    build(ctx) {
      // L1: 6 items
      const l1ee = ctx.gen(1, rng => makeMulDivEstScenario(rng, "est"))[0];
      const l1fact = ctx.gen(1, rng => { const a = rng.int(7, 12), b = rng.int(6, 12); return { id: `ce2_1f_${a}_${b}`, a, b, ans: a * b }; })[0];
      const l1bal = ctx.gen(1, rng => { const a = rng.int(5, 11), b = rng.int(4, 9), k = rng.int(6, 20); return { id: `ce2_1b_${a}_${b}_${k}`, l: `${a} × ${b}`, r: `? + ${k}`, ans: a * b - k }; })[0];
      const l1cmp = ctx.gen(1, rng => {
        const eq = rng.next() < 0.5, a = rng.int(5, 11), b = rng.int(4, 9), lv = a * b;
        const rv = eq ? lv : lv + rng.pick([-3, -2, 2, 3]);
        const k = rng.int(8, 22);
        return { id: `ce2_1c_${a}_${b}_${rv}`, left: `${a} × ${b}`, right: `${rv + k} − ${k}`, sym: eq ? "=" : "≠" };
      })[0];
      const l1fac = ctx.fresh([18, 20, 24, 28, 30, 32, 36], 1, x => `ce2_1fac_${x}`)[0];
      const l1facPairs = factorPairs(l1fac);
      const l1mul = ctx.gen(1, rng => { const a = rng.int(24, 89), b = rng.int(3, 8); return { id: `ce2_1m_${a}_${b}`, a, b, ans: a * b }; })[0];

      ctx.rec(1, 1, l1ee.text, l1ee.kind);
      ctx.rec(1, 2, `${l1fact.a} × ${l1fact.b}`, String(l1fact.ans));
      ctx.rec(1, 3, `Balance: ${l1bal.l} = ${l1bal.r}`, String(l1bal.ans));
      ctx.rec(1, 4, `${l1cmp.left} ? ${l1cmp.right}`, l1cmp.sym);
      ctx.rec(1, 5, `Factor pairs of ${l1fac}`, l1facPairs.map(([x, y]) => `${x}×${y}`).join(", "));
      ctx.rec(1, 6, `${l1mul.a} × ${l1mul.b}`, fmtNum(l1mul.ans));

      // L2: 6 items
      const l2gcf = ctx.gen(1, rng => {
        const g = rng.pick([4, 6, 8, 9, 12]);
        const ms = rng.pick([[2, 3, 5], [2, 3, 4], [3, 4, 5]]);
        const nums = ms.map(m => m * g);
        return { id: `ce2_2g_${nums.join("_")}`, nums, gcf: g };
      })[0];
      const l2m1 = ctx.gen(1, rng => { const a = rng.int(145, 785), b = rng.int(3, 8); return { id: `ce2_2m1_${a}_${b}`, a, b, ans: a * b }; })[0];
      const l2m2 = ctx.gen(1, rng => { const a = rng.int(16, 68), b = rng.int(14, 56); return { id: `ce2_2m2_${a}_${b}`, a, b, ans: a * b }; })[0];
      const l2div = ctx.gen(1, rng => { const d = rng.int(3, 8), q = rng.int(24, 98), r = rng.int(1, d - 1); return { id: `ce2_2d_${d * q + r}_${d}`, divd: d * q + r, d, ans: `${q} R ${r}` }; })[0];
      const l2eq = ctx.gen(1, rng => { const a = rng.int(6, 12), b = rng.int(4, 9), d = rng.int(2, 4); return { id: `ce2_2eq_${a}_${b}_${d}`, a, b, d, ans: a * b * d }; })[0];
      const l2cmp = ctx.gen(1, rng => {
        const eq = rng.next() < 0.5, a = rng.int(7, 12), b = rng.int(5, 11), lv = a * b;
        const rv = eq ? lv : lv + rng.pick([-4, 4]);
        return { id: `ce2_2c_${a}_${b}_${rv}`, left: `${a} × ${b}`, right: `${rv * 2} ÷ 2`, sym: eq ? "=" : "≠" };
      })[0];

      ctx.rec(2, 1, `GCF of ${l2gcf.nums.join(", ")}`, String(l2gcf.gcf));
      ctx.rec(2, 2, `${l2m1.a} × ${l2m1.b}`, fmtNum(l2m1.ans));
      ctx.rec(2, 3, `${l2m2.a} × ${l2m2.b}`, fmtNum(l2m2.ans));
      ctx.rec(2, 4, `${l2div.divd} ÷ ${l2div.d}`, l2div.ans);
      ctx.rec(2, 5, `${l2eq.a} × ${l2eq.b} = ___ ÷ ${l2eq.d}`, String(l2eq.ans));
      ctx.rec(2, 6, `${l2cmp.left} ? ${l2cmp.right}`, l2cmp.sym);

      // L3: 4 word problems (multistep ×, division exact, interpret remainder, GCF of 3)
      const l3m = ctx.gen(1, rng => {
        const a = rng.int(15, 32), p1 = rng.int(12, 22), b = rng.int(10, 24), p2 = rng.int(6, 14);
        return { id: `ce2_3m_${a}_${p1}_${b}_${p2}`, text: `A school sold ${a} adult tickets at $${p1} each and ${b} student tickets at $${p2} each. What was the total ticket revenue?`, ans: `$${fmtNum(a * p1 + b * p2)}` };
      })[0];
      const l3d = ctx.gen(1, rng => {
        const d = rng.int(4, 9), q = rng.int(34, 95);
        return { id: `ce2_3d_${d * q}_${d}`, text: `A librarian placed ${d * q} books equally onto ${d} display shelves. How many books are on each shelf?`, ans: String(q) };
      })[0];
      const l3r = ctx.gen(1, rng => {
        const d = rng.int(5, 8), q = rng.int(18, 45), r = rng.int(1, d - 1), tot = d * q + r;
        return { id: `ce2_3r_${tot}_${d}`, text: `${tot} campers are riding in vans that hold ${d} campers each. How many vans are needed so every camper gets a ride?`, ans: String(q + 1), divAns: `${q} R ${r}` };
      })[0];
      const l3g = ctx.gen(1, rng => {
        const g = rng.pick([6, 8, 9, 12]), ms = rng.pick([[2, 3, 5], [2, 3, 4], [3, 4, 5]]);
        const n = ms.map(m => m * g);
        return { id: `ce2_3g_${n.join("_")}`, text: `A teacher has ${n[0]} markers, ${n[1]} crayons, and ${n[2]} glue sticks to split into identical art kits with nothing left over. What is the greatest number of kits?`, ans: String(g) };
      })[0];

      ctx.rec(3, 1, l3m.text, l3m.ans);
      ctx.rec(3, 2, l3d.text, l3d.ans);
      ctx.rec(3, 3, l3r.text, `${l3r.ans} vans (${l3r.divAns})`);
      ctx.rec(3, 4, l3g.text, l3g.ans);

      return {
        1: sheet(GRADE, ctx, 1, "Multiplication, Division & Factors", "Facts, Equivalence & Factors",
          "Solve each mixed practice problem from SOL 4.CE.2.",
          key => grid([
            qcell(1, l1ee.text, choice(key, ["Estimate", "Exact"], l1ee.idx)),
            qcell(2, "Multiply:", `<div class="big-eq">${l1fact.a} × ${l1fact.b} = ${inp(key, String(l1fact.ans), { size: 4 })}</div>`, true),
            qcell(3, "Balance the scale:", `${balanceScaleSvg(l1bal.l, l1bal.r)}<div class="qrow"><b>? =</b> ${inp(key, String(l1bal.ans), { size: 4 })}</div>`, true),
            qcell(4, "Compare (= or ≠):", `<div class="big-eq">${l1cmp.left} ${cmp(key, l1cmp.sym, "=,≠")} ${l1cmp.right}</div>`, true),
            qcell(5, `Complete factor pairs of <b>${l1fac}</b>:`, `<div class="qrow">${l1facPairs.map(([a, b]) => `<span><b>${a}×</b>${inp(key, String(b), { size: 2 })}</span>`).join(" ")}</div>`),
            qcell(6, "Multiply:", vertOp("×", String(l1mul.a), String(l1mul.b), inp(key, fmtNum(l1mul.ans), { size: 5 })), true)
          ], 2),
          `<span>Review facts through 12×12, balancing equations, and factor pairs!</span>`
        ),
        2: sheet(GRADE, ctx, 2, "Multiplication, Division & Factors", "Multi-Digit × / ÷ & GCF",
          "Compute each product, quotient, GCF, and equation comparison.",
          key => grid([
            qcell(1, `Find the GCF of <b>${l2gcf.nums.join(", ")}</b>:`, `<div class="big-eq">GCF = ${inp(key, String(l2gcf.gcf), { size: 4 })}</div>`, true),
            qcell(2, "3-digit × 1-digit:", vertOp("×", String(l2m1.a), String(l2m1.b), inp(key, fmtNum(l2m1.ans), { size: 6 })), true),
            qcell(3, "2-digit × 2-digit:", vertOp("×", String(l2m2.a), String(l2m2.b), inp(key, fmtNum(l2m2.ans), { size: 6 })), true),
            qcell(4, "Divide (include R):", `<div class="big-eq">${l2div.divd} ÷ ${l2div.d} = ${inp(key, l2div.ans, { size: 7 })}</div>`, true),
            qcell(5, "Make sides equal:", `<div class="big-eq">${l2eq.a} × ${l2eq.b} = ${inp(key, String(l2eq.ans), { size: 4 })} ÷ ${l2eq.d}</div>`, true),
            qcell(6, "Compare (= or ≠):", `<div class="big-eq">${l2cmp.left} ${cmp(key, l2cmp.sym, "=,≠")} ${l2cmp.right}</div>`, true)
          ], 2),
          `<span>Check division with (divisor × quotient) + remainder = dividend.</span>`
        ),
        3: sheet(GRADE, ctx, 3, "Multiplication, Division & Factors", "Word Problems & Remainders",
          "Solve each real-world multiplication, division, remainder, and GCF problem.",
          key => vlist([
            `<div class="qhead"><span class="qn">1)</span><span>${l3m.text}</span></div><div class="qrow">Answer: ${inp(key, l3m.ans, { size: 8 })}</div>`,
            `<div class="qhead"><span class="qn">2)</span><span>${l3d.text}</span></div><div class="qrow">Answer: ${inp(key, l3d.ans, { size: 6 })} <span class="small">books</span></div>`,
            `<div class="qhead"><span class="qn">3)</span><span>${l3r.text}</span></div><div class="qrow">Division: ${inp(key, l3r.divAns, { size: 7 })} &nbsp;→&nbsp; Vans needed: ${inp(key, l3r.ans, { size: 4 })}</div>`,
            `<div class="qhead"><span class="qn">4)</span><span>${l3g.text}</span></div><div class="qrow">Greatest number of kits: ${inp(key, l3g.ans, { size: 5 })}</div>`
          ]),
          `<span>Read carefully to see whether a remainder should be dropped, rounded up, or reported directly.</span>`
        )
      };
    }
  });

  // =========================================================================
  // 4.CE.3.a — Add & subtract fractions & mixed numbers (like denominators)
  // =========================================================================
  register({
    code: "4.CE.3.a",
    strand: "CE",
    title: "Add & Subtract Like Fractions & Mixed Numbers",
    levels: [
      "Proper Fractions & Models",
      "Mixed Numbers (No Regrouping)",
      "Improper Sums & Regrouping Subtraction"
    ],
    build(ctx) {
      // L1: 6 proper fraction + / - (first 4 with fractionBarSvg)
      const l1 = ctx.gen(6, (rng, idx) => {
        const d = rng.pick([4, 5, 6, 8, 10, 12]);
        const add = idx % 2 === 0;
        let a, b, res;
        if (add) {
          a = rng.int(1, d - 2); b = rng.int(1, d - a);
          res = new Q(a + b, d);
        } else {
          a = rng.int(2, d - 1); b = rng.int(1, a - 1);
          res = new Q(a - b, d);
        }
        return { id: `ce3a_1_${add ? "a" : "s"}_${a}_${b}_${d}`, op: add ? "+" : "−", a, b, d, res, barN: add ? a + b : a };
      });
      l1.forEach((p, i) => ctx.rec(1, i + 1, `${p.a}/${p.d} ${p.op} ${p.b}/${p.d}`, fmtFracPlain(p.res)));

      // L2: 6 mixed numbers without regrouping
      const l2 = ctx.gen(6, (rng, idx) => {
        const d = rng.pick([3, 4, 5, 6, 8, 10, 12]);
        const add = idx % 2 === 0;
        if (add) {
          const w1 = rng.int(1, 5), w2 = rng.int(1, 5);
          const n1 = rng.int(1, d - 2), n2 = rng.int(1, d - 1 - n1);
          const res = new Q((w1 + w2) * d + n1 + n2, d);
          return { id: `ce3a_2a_${w1}_${n1}_${w2}_${n2}_${d}`, op: "+", w1, n1, w2, n2, d, res };
        } else {
          const w1 = rng.int(3, 8), w2 = rng.int(1, w1 - 1);
          const n1 = rng.int(2, d - 1), n2 = rng.int(1, n1 - 1);
          const res = new Q((w1 - w2) * d + (n1 - n2), d);
          return { id: `ce3a_2s_${w1}_${n1}_${w2}_${n2}_${d}`, op: "−", w1, n1, w2, n2, d, res };
        }
      });
      l2.forEach((p, i) => ctx.rec(2, i + 1, `${p.w1} ${p.n1}/${p.d} ${p.op} ${p.w2} ${p.n2}/${p.d}`, fmtFracPlain(p.res)));

      // L3: 3 regrouping additions (n1+n2 >= d) + 3 regrouping subtractions (n1 < n2 or whole - mixed)
      const l3 = ctx.gen(6, (rng, idx) => {
        const d = rng.pick([3, 4, 5, 6, 8, 10, 12]);
        if (idx < 3) {
          const w1 = rng.int(1, 5), w2 = rng.int(1, 5);
          const n1 = rng.int(Math.ceil(d / 2), d - 1);
          const n2 = rng.int(d - n1, d - 1);
          const res = new Q((w1 + w2) * d + n1 + n2, d);
          return { id: `ce3a_3a_${w1}_${n1}_${w2}_${n2}_${d}`, op: "+", w1, n1, w2, n2, d, res };
        } else {
          const w1 = rng.int(3, 8), w2 = rng.int(1, w1 - 1);
          const n1 = idx === 5 ? 0 : rng.int(1, d - 2);
          const n2 = rng.int(n1 + 1, d - 1);
          const res = new Q((w1 - w2) * d + (n1 - n2), d);
          return { id: `ce3a_3s_${w1}_${n1}_${w2}_${n2}_${d}`, op: "−", w1, n1, w2, n2, d, res };
        }
      });
      l3.forEach((p, i) => ctx.rec(3, i + 1,
        `${p.w1}${p.n1 ? ` ${p.n1}/${p.d}` : ""} ${p.op} ${p.w2} ${p.n2}/${p.d}`, fmtFracPlain(p.res)));

      return {
        1: sheet(GRADE, ctx, 1, "Add & Subtract Like Fractions", "Proper Fractions & Models (Simplified)",
          "Add or subtract each pair of like fractions. Write every answer in <b>simplest form</b>.",
          key => grid(l1.map((p, i) => qcell(i + 1, "Compute & simplify:",
            `${i < 4 ? fractionBarSvg(p.barN, p.d, { wholes: 1, w: 168, h: 18 }) : ""}` +
            `<div class="big-eq">${frac(p.a, p.d)} ${p.op} ${frac(p.b, p.d)} = ${fracInp(key, p.res)}</div>`, true)), 2),
          `<span>${frac(3, 8)} + ${frac(1, 8)} = ${frac(4, 8)} = <b>${frac(1, 2)}</b></span>`
        ),
        2: sheet(GRADE, ctx, 2, "Add & Subtract Mixed Numbers", "Like Denominators (No Regrouping)",
          "Add or subtract the mixed numbers and simplify your answer.",
          key => grid(l2.map((p, i) => qcell(i + 1, "Compute & simplify:",
            `<div class="big-eq">${mixed(p.w1, p.n1, p.d)} ${p.op} ${mixed(p.w2, p.n2, p.d)} = ${fracInp(key, p.res)}</div>`, true)), 2),
          `<span>${mixed(2, 1, 6)} + ${mixed(1, 3, 6)} = ${mixed(3, 4, 6)} = <b>${mixed(3, 2, 3)}</b></span>`
        ),
        3: sheet(GRADE, ctx, 3, "Add & Subtract Mixed Numbers", "Regrouping & Simplifying",
          "Regroup as needed when adding or subtracting mixed numbers, and write every answer in <b>simplest form</b>.",
          key => grid(l3.map((p, i) => qcell(i + 1, "Regroup, compute & simplify:",
            `<div class="big-eq">${p.n1 ? mixed(p.w1, p.n1, p.d) : p.w1} ${p.op} ${mixed(p.w2, p.n2, p.d)} = ${fracInp(key, p.res)}</div>`, true)), 2),
          `<span>${mixed(4, 1, 8)} − ${mixed(1, 5, 8)} = ${mixed(3, 9, 8)} − ${mixed(1, 5, 8)} = ${mixed(2, 4, 8)} = <b>${mixed(2, 1, 2)}</b></span>`
        )
      };
    }
  });

  // =========================================================================
  // 4.CE.3.b — Word problems adding & subtracting like fractions/mixed numbers
  // =========================================================================
  register({
    code: "4.CE.3.b",
    strand: "CE",
    title: "Fraction Addition & Subtraction Word Problems",
    levels: [
      "Proper Fraction Stories",
      "Mixed-Number Stories",
      "Regrouping Mixed-Number Stories"
    ],
    build(ctx) {
      const l1 = ctx.gen(5, (rng, idx) => {
        const d = rng.pick([4, 5, 6, 8, 10, 12]);
        const name = rng.pick(NAMES);
        const add = idx % 2 === 0;
        let a, b, res, text, unit;
        if (add) {
          a = rng.int(1, d - 1); b = rng.int(1, d - 1);
          res = new Q(a + b, d);
          const ctxs = [
            [`${name} used ${frac(a, d)} cup of milk for pancakes and ${frac(b, d)} cup for oatmeal. How much milk did ${name} use in all?`, `${a}/${d} + ${b}/${d} milk`, "cups"],
            [`${name} walked ${frac(a, d)} mile to school and ${frac(b, d)} mile to the park. How far did ${name} walk altogether?`, `${a}/${d} + ${b}/${d} mile`, "miles"],
            [`A recipe calls for ${frac(a, d)} tsp of cinnamon and ${frac(b, d)} tsp of nutmeg. How many teaspoons of spice is that in total?`, `${a}/${d} + ${b}/${d} tsp`, "tsp"]
          ];
          const pick = ctxs[idx % ctxs.length];
          text = pick[0]; unit = pick[2];
        } else {
          a = rng.int(3, d - 1); b = rng.int(1, a - 1);
          res = new Q(a - b, d);
          const ctxs = [
            [`A pitcher held ${frac(a, d)} gallon of lemonade. Guests drank ${frac(b, d)} gallon. How much lemonade is left?`, "gallons"],
            [`${name} had ${frac(a, d)} yard of ribbon and cut off ${frac(b, d)} yard for a bow. How much ribbon remains?`, "yards"]
          ];
          const pick = ctxs[idx % ctxs.length];
          text = pick[0]; unit = pick[1];
        }
        return { id: `ce3b_1_${idx}_${a}_${b}_${d}`, text, plain: `${a}/${d} ${add ? "+" : "-"} ${b}/${d}`, res, unit };
      });
      l1.forEach((p, i) => ctx.rec(1, i + 1, stripHtmlFrac(p.text), `${fmtFracPlain(p.res)} ${p.unit}`));

      const l2 = ctx.gen(5, (rng, idx) => {
        const d = rng.pick([3, 4, 5, 6, 8, 10, 12]);
        const name = rng.pick(NAMES);
        const add = idx % 2 === 0;
        let w1, n1, w2, n2, res, text, unit;
        if (add) {
          w1 = rng.int(1, 4); w2 = rng.int(1, 4);
          n1 = rng.int(1, d - 2); n2 = rng.int(1, d - 1 - n1);
          res = new Q((w1 + w2) * d + n1 + n2, d);
          const ctxs = [
            [`${name} biked ${mixed(w1, n1, d)} miles on Saturday and ${mixed(w2, n2, d)} miles on Sunday. How many miles did ${name} bike in all?`, "miles"],
            [`A baker mixed ${mixed(w1, n1, d)} cups of white flour and ${mixed(w2, n2, d)} cups of wheat flour. How much flour is in the bowl?`, "cups"],
            [`Rain measured ${mixed(w1, n1, d)} inches in April and ${mixed(w2, n2, d)} inches in May. What was the total rainfall?`, "inches"]
          ];
          [text, unit] = ctxs[idx % ctxs.length];
        } else {
          w1 = rng.int(3, 7); w2 = rng.int(1, w1 - 1);
          n1 = rng.int(2, d - 1); n2 = rng.int(1, n1 - 1);
          res = new Q((w1 - w2) * d + (n1 - n2), d);
          const ctxs = [
            [`A wooden board is ${mixed(w1, n1, d)} feet long. ${name} saws off ${mixed(w2, n2, d)} feet. How long is the remaining board?`, "feet"],
            [`A watermelon weighed ${mixed(w1, n1, d)} pounds and a cantaloupe weighed ${mixed(w2, n2, d)} pounds. How much heavier is the watermelon?`, "pounds"]
          ];
          [text, unit] = ctxs[idx % ctxs.length];
        }
        return { id: `ce3b_2_${idx}_${w1}_${n1}_${w2}_${n2}_${d}`, text, res, unit };
      });
      l2.forEach((p, i) => ctx.rec(2, i + 1, stripHtmlFrac(p.text), `${fmtFracPlain(p.res)} ${p.unit}`));

      const l3 = ctx.gen(4, (rng, idx) => {
        const d = rng.pick([4, 5, 6, 8, 10, 12]);
        const name = rng.pick(NAMES);
        const add = idx < 2;
        let w1, n1, w2, n2, res, text, unit;
        if (add) {
          w1 = rng.int(1, 5); w2 = rng.int(1, 4);
          n1 = rng.int(Math.ceil(d / 2), d - 1); n2 = rng.int(d - n1, d - 1);
          res = new Q((w1 + w2) * d + n1 + n2, d);
          text = idx === 0
            ? `${name} hiked ${mixed(w1, n1, d)} miles up a trail and ${mixed(w2, n2, d)} miles along the ridge. What was the total hike?`
            : `A chef used ${mixed(w1, n1, d)} cups of broth for soup and ${mixed(w2, n2, d)} cups for sauce. How much broth was used in all?`;
          unit = idx === 0 ? "miles" : "cups";
        } else {
          w1 = rng.int(4, 8); w2 = rng.int(1, w1 - 1);
          n1 = idx === 3 ? 0 : rng.int(1, d - 2);
          n2 = rng.int(n1 + 1, d - 1);
          res = new Q((w1 - w2) * d + (n1 - n2), d);
          const s1 = n1 ? mixed(w1, n1, d) : String(w1);
          text = idx === 2
            ? `A spool held ${s1} yards of fabric. ${name} used ${mixed(w2, n2, d)} yards for costumes. How much fabric is left?`
            : `A jug contained ${s1} liters of juice. A team drank ${mixed(w2, n2, d)} liters after practice. How many liters remain?`;
          unit = idx === 2 ? "yards" : "liters";
        }
        return { id: `ce3b_3_${idx}_${w1}_${n1}_${w2}_${n2}_${d}`, text, res, unit };
      });
      l3.forEach((p, i) => ctx.rec(3, i + 1, stripHtmlFrac(p.text), `${fmtFracPlain(p.res)} ${p.unit}`));

      return {
        1: sheet(GRADE, ctx, 1, "Fraction Word Problems (+ / −)", "Proper Fractions with Like Denominators",
          "Solve each word problem and write your answer in <b>simplest form</b>.",
          key => vlist(l1.map((p, i) =>
            `<div class="qhead"><span class="qn">${i + 1})</span><span>${p.text}</span></div>` +
            `<div class="qrow">Answer: ${fracInp(key, p.res)} <span class="small">${p.unit}</span></div>`
          )),
          `<span>Add or subtract the numerators, keep the denominator, then simplify!</span>`
        ),
        2: sheet(GRADE, ctx, 2, "Fraction Word Problems (+ / −)", "Mixed-Number Stories",
          "Add or subtract the mixed numbers and simplify every answer.",
          key => vlist(l2.map((p, i) =>
            `<div class="qhead"><span class="qn">${i + 1})</span><span>${p.text}</span></div>` +
            `<div class="qrow">Answer: ${fracInp(key, p.res)} <span class="small">${p.unit}</span></div>`
          )),
          `<span>${mixed(3, 5, 8)} − ${mixed(1, 1, 8)} = ${mixed(2, 4, 8)} = <b>${mixed(2, 1, 2)}</b></span>`
        ),
        3: sheet(GRADE, ctx, 3, "Fraction Word Problems (+ / −)", "Regrouping in Context",
          "Solve each problem (regroup wholes when needed) and write your answer in <b>simplest form</b>.",
          key => vlist(l3.map((p, i) =>
            `<div class="qhead"><span class="qn">${i + 1})</span><span>${p.text}</span></div>` +
            `<div class="qrow">Answer: ${fracInp(key, p.res)} <span class="small">${p.unit}</span></div>`
          )),
          `<span>5 − ${mixed(2, 3, 8)} = ${mixed(4, 8, 8)} − ${mixed(2, 3, 8)} = <b>${mixed(2, 5, 8)}</b></span>`
        )
      };
    }
  });

  // =========================================================================
  // 4.CE.3.c — Word problems multiplying whole number (≤ 12) by unit fraction
  // =========================================================================
  register({
    code: "4.CE.3.c",
    strand: "CE",
    title: "Multiply Whole Numbers by Unit Fractions",
    levels: [
      "Shade Models & Multiply (≤ 2 Wholes)",
      "Contextual Word Problems",
      "Mixed-Number & Whole-Number Products"
    ],
    build(ctx) {
      // L1: 6 interactive fractionBarSvg shading + product (wholes <= 2 so very compact!)
      const l1 = ctx.gen(6, rng => {
        const d = rng.pick([3, 4, 5, 6, 8, 10, 12]);
        const w = rng.int(2, Math.min(12, d * 2 - 1));
        if (w === d) return null; // save exact 1 for 4.CE.3.d
        const wholes = Math.ceil(w / d);
        const res = new Q(w, d);
        return { id: `ce3c_1_${w}_${d}`, w, d, wholes, res };
      });
      l1.forEach((p, i) => ctx.rec(1, i + 1, `Shade & compute ${p.w} × 1/${p.d}`, fmtFracPlain(p.res)));

      // L2: 5 word problems with static fractionBarSvg (wholes <= 2)
      const l2 = ctx.gen(5, (rng, idx) => {
        const d = rng.pick([3, 4, 5, 6, 8, 10, 12]);
        const w = rng.int(2, Math.min(11, d * 2));
        const wholes = Math.ceil(w / d);
        const res = new Q(w, d);
        const name = rng.pick(NAMES);
        const stories = [
          [`${name} drinks ${frac(1, d)} liter of water after each of ${w} soccer drills. How many liters of water is that?`, "liters"],
          [`A muffin recipe uses ${frac(1, d)} cup of berries per batch. How many cups are needed for ${w} batches?`, "cups"],
          [`Each lap around a track is ${frac(1, d)} mile. If ${name} runs ${w} laps, how far does ${name} run?`, "miles"],
          [`${name} cuts ${w} strips of ribbon that are each ${frac(1, d)} yard long. What is the total length of ribbon?`, "yards"],
          [`Each puppy eats ${frac(1, d)} pound of food. How much food do ${w} puppies eat altogether?`, "pounds"]
        ];
        return { id: `ce3c_2_${idx}_${w}_${d}`, w, d, wholes, res, text: stories[idx][0], unit: stories[idx][1] };
      });
      l2.forEach((p, i) => ctx.rec(2, i + 1, stripHtmlFrac(p.text), `${fmtFracPlain(p.res)} ${p.unit}`));

      // L3: 5 word problems (whole number up to 12 × unit fraction, products > 1)
      const l3 = ctx.gen(5, (rng, idx) => {
        const d = rng.pick([2, 3, 4, 5, 6, 8, 10]);
        const w = rng.int(d + 1, 12);
        const res = new Q(w, d);
        const name = rng.pick(NAMES);
        const stories = [
          [`A trail mix recipe calls for ${frac(1, d)} cup of almonds per bag. ${name} makes ${w} bags. How many cups of almonds are needed?`, "cups"],
          [`A carpenter cuts ${w} wooden tiles, each ${frac(1, d)} foot wide, and lays them end-to-end. What is the total length?`, "feet"],
          [`${name} practices piano for ${frac(1, d)} hour every day for ${w} days. How many hours did ${name} practice in all?`, "hours"],
          [`Each smoothie uses ${frac(1, d)} pint of yogurt. How many pints of yogurt are needed for ${w} smoothies?`, "pints"],
          [`A gardener pours ${frac(1, d)} gallon of water onto each of ${w} rose bushes. How many gallons of water are used?`, "gallons"]
        ];
        return { id: `ce3c_3_${idx}_${w}_${d}`, w, d, res, text: stories[idx][0], unit: stories[idx][1] };
      });
      l3.forEach((p, i) => ctx.rec(3, i + 1, stripHtmlFrac(p.text), `${fmtFracPlain(p.res)} ${p.unit}`));

      return {
        1: sheet(GRADE, ctx, 1, "Multiply Whole Numbers by Unit Fractions", "Model & Compute with Fraction Bars",
          "Click parts of each fraction bar to shade the product, then write the simplified answer.",
          key => grid(l1.map((p, i) => qcell(i + 1, `Model <b>${p.w} × ${frac(1, p.d)}</b>:`,
            `${fractionBarSvg(p.w, p.d, { wholes: p.wholes, w: 170, h: 17, interactive: true, key })}` +
            `<div class="qrow"><b>${p.w} × ${frac(1, p.d)} =</b> ${fracInp(key, p.res)}</div>`, true)), 2),
          `<span>5 × ${frac(1, 4)} = ${frac(5, 4)} = <b>${mixed(1, 1, 4)}</b> (5 shaded fourths)</span>`
        ),
        2: sheet(GRADE, ctx, 2, "Multiply Whole Numbers by Unit Fractions", "Contextual Stories with Models",
          "Use each model to solve the story problem. Write every answer in <b>simplest form</b>.",
          key => vlist(l2.map((p, i) =>
            `<div class="qhead"><span class="qn">${i + 1})</span><span>${p.text}</span></div>` +
            `<div class="qrow">${fractionBarSvg(p.w, p.d, { wholes: p.wholes, w: 160, h: 15 })} <span style="margin-left:8px"><b>${p.w} × ${frac(1, p.d)} =</b></span> ${fracInp(key, p.res)} <span class="small">${p.unit}</span></div>`
          )),
          `<span>6 × ${frac(1, 8)} = ${frac(6, 8)} = <b>${frac(3, 4)}</b></span>`
        ),
        3: sheet(GRADE, ctx, 3, "Multiply Whole Numbers by Unit Fractions", "Mixed-Number & Whole-Number Products",
          "Write the simplified mixed-number or whole-number product for each word problem.",
          key => vlist(l3.map((p, i) =>
            `<div class="qhead"><span class="qn">${i + 1})</span><span>${p.text}</span></div>` +
            `<div class="qrow">Answer: ${fracInp(key, p.res)} <span class="small">${p.unit}</span></div>`
          )),
          `<span>10 × ${frac(1, 4)} = ${frac(10, 4)} = ${mixed(2, 2, 4)} = <b>${mixed(2, 1, 2)}</b></span>`
        )
      };
    }
  });

  // =========================================================================
  // 4.CE.3.d — Inverse property of multiplication in fraction models
  // =========================================================================
  register({
    code: "4.CE.3.d",
    strand: "CE",
    title: "Inverse Property of Multiplication in Models",
    levels: [
      "Making 1 Whole: n × (1/n) = 1",
      "Match Models to Inverse Equations",
      "Missing Factors & Reasoning"
    ],
    build(ctx) {
      // L1: 6 items using LIKE_DENS showing 1 whole = d × (1/d)
      const l1dens = ctx.fresh(LIKE_DENS, 6, d => `ce3d_1_${d}`);
      const l1 = l1dens.map((d, idx) => ({
        d,
        mode: idx % 3 // 0: ___ × 1/d = 1, 1: d × 1/___ = 1, 2: shade d parts & d × 1/d = ___
      }));
      l1.forEach((p, i) => {
        if (p.mode === 0) ctx.rec(1, i + 1, `___ × 1/${p.d} = 1`, String(p.d));
        else if (p.mode === 1) ctx.rec(1, i + 1, `${p.d} × 1/___ = 1`, String(p.d));
        else ctx.rec(1, i + 1, `Shade ${p.d} parts: ${p.d} × 1/${p.d} = ___`, "1");
      });

      // L2: 5-pair match of fractionBarSvg (1 whole or 2–3 wholes) to equations
      const l2pool = [
        { n: 2, d: 2, w: 1 }, { n: 3, d: 3, w: 1 }, { n: 4, d: 4, w: 1 }, { n: 5, d: 5, w: 1 },
        { n: 6, d: 6, w: 1 }, { n: 8, d: 8, w: 1 }, { n: 10, d: 10, w: 1 }, { n: 12, d: 12, w: 1 },
        { n: 4, d: 2, w: 2 }, { n: 6, d: 3, w: 2 }, { n: 8, d: 4, w: 2 }, { n: 10, d: 5, w: 2 },
        { n: 12, d: 6, w: 2 }, { n: 6, d: 2, w: 3 }, { n: 9, d: 3, w: 3 }, { n: 12, d: 4, w: 3 }
      ];
      // Ensure distinct d or w so each bar looks visually distinct!
      const l2items = ctx.gen(5, rng => {
        const it = rng.pick(l2pool);
        return { id: `ce3d_2_${it.n}_${it.d}`, ...it };
      });
      const l2pairs = l2items.map(it => ({
        left: fractionBarSvg(it.n, it.d, { wholes: it.w, w: 150, h: it.w === 3 ? 12 : 16 }),
        right: `<b>${it.n} × ${frac(1, it.d)} = ${it.w}</b>`,
        plain: `${it.n} × 1/${it.d} = ${it.w}`
      }));
      const m2 = buildMatchData(ctx.rng, l2pairs);
      l2items.forEach((it, i) => ctx.rec(2, i + 1, `Model: ${it.w} whole(s) in ${it.d}ths`, `${m2.letters[m2.perm[i]]}. ${it.n} × 1/${it.d} = ${it.w}`));

      // L3: 4 missing-factor inverse equations + 2 conceptual choice items
      const l3a = ctx.gen(4, (rng, idx) => {
        const d = rng.pick([2, 3, 4, 5, 6, 8, 10, 12]);
        const mult = idx < 2 ? 1 : rng.pick([2, 3]);
        if (d * mult > 12) return null;
        if (idx % 2 === 0) {
          return { id: `ce3d_3a_${d}_${mult}`, kind: "missW", d, mult, ans: d * mult, q: `___ × 1/${d} = ${mult}` };
        }
        return { id: `ce3d_3b_${d}_${mult}`, kind: "missD", d, mult, n: d * mult, ans: d, q: `${d * mult} × 1/___ = ${mult}` };
      });
      const l3b = ctx.gen(2, (rng, idx) => {
        const d = rng.pick([3, 4, 5, 6, 8, 10, 12]);
        if (idx === 0) {
          const good = `${d} × ${frac(1, d)} = 1`;
          const bads = [`${d} × ${frac(1, d)} = ${d}`, `${d} × 1 = ${frac(1, d)}`, `${d} + ${frac(1, d)} = 1`];
          const opts = rng.shuffle([good, ...bads]);
          return {
            id: `ce3d_3c0_${d}`, kind: "choice",
            prompt: "Which equation shows the <b>inverse property of multiplication</b>?",
            opts, ansIdx: opts.indexOf(good), ansTxt: `${d} × 1/${d} = 1`
          };
        }
        const d2 = rng.pick([2, 3, 4, 5, 6]);
        const k = d2 <= 4 ? rng.pick([2, 3]) : 2;
        const good = `${k * d2} × ${frac(1, d2)} = ${k}`;
        const bads = [`${d2} × ${frac(1, k * d2)} = ${k}`, `${k} × ${frac(1, d2)} = ${k}`, `${k + d2} × ${frac(1, d2)} = ${k}`];
        const opts = rng.shuffle([good, ...bads]);
        return {
          id: `ce3d_3c1_${d2}_${k}`, kind: "choice",
          prompt: `Since ${d2} × ${frac(1, d2)} = 1, which equation equals <b>${k} wholes</b>?`,
          opts, ansIdx: opts.indexOf(good), ansTxt: `${k * d2} × 1/${d2} = ${k}`
        };
      });
      const l3 = [...l3a, ...l3b];
      l3.forEach((p, i) => ctx.rec(3, i + 1, p.kind === "choice" ? stripHtmlFrac(p.prompt) : p.q, p.kind === "choice" ? p.ansTxt : String(p.ans)));

      return {
        1: sheet(GRADE, ctx, 1, "Inverse Property of Multiplication", "Making 1 Whole: n × (1/n) = 1",
          "Use each fraction bar model to complete the inverse-property equation. Shade the bar when blank.",
          key => grid(l1.map((p, i) => {
            if (p.mode === 0) {
              return qcell(i + 1, "Find the missing whole number:",
                `${fractionBarSvg(p.d, p.d, { wholes: 1, w: 168, h: 19 })}<div class="big-eq">${inp(key, String(p.d), { size: 3 })} × ${frac(1, p.d)} = 1</div>`, true);
            }
            if (p.mode === 1) {
              return qcell(i + 1, "Find the missing denominator:",
                `${fractionBarSvg(p.d, p.d, { wholes: 1, w: 168, h: 19 })}<div class="big-eq">${p.d} × <span class="fr"><span class="nu">1</span><span class="de">${inp(key, String(p.d), { size: 2, sm: true })}</span></span> = 1</div>`, true);
            }
            return qcell(i + 1, `Shade ${p.d} parts to make 1 whole:`,
              `${fractionBarSvg(p.d, p.d, { wholes: 1, w: 168, h: 19, interactive: true, key })}<div class="big-eq">${p.d} × ${frac(1, p.d)} = ${inp(key, "1", { size: 3 })}</div>`, true);
          }), 2),
          `<span>6 copies of ${frac(1, 6)} make 1 whole: <b>6 × ${frac(1, 6)} = 1</b> (Inverse Property)</span>`
        ),
        2: sheet(GRADE, ctx, 2, "Inverse Property of Multiplication", "Match Models to Equations",
          "Connect each shaded fraction bar model on the left to its matching multiplication equation on the right.",
          key => match(key, m2.leftHtml, m2.rightHtml, m2.perm),
          `<span>Since 4 × ${frac(1, 4)} = 1, two wholes is <b>8 × ${frac(1, 4)} = 2</b>.</span>`
        ),
        3: sheet(GRADE, ctx, 3, "Inverse Property of Multiplication", "Missing Factors & Reasoning",
          "Apply the inverse property of multiplication to find each missing number (1–4) and choose the right equation (5–6).",
          key => grid(l3.map((p, i) => {
            if (p.kind === "missW") return qcell(i + 1, "Find the missing whole number:", `<div class="big-eq">${inp(key, String(p.ans), { size: 3 })} × ${frac(1, p.d)} = ${p.mult}</div>`, true);
            if (p.kind === "missD") return qcell(i + 1, "Find the missing denominator:", `<div class="big-eq">${p.n} × <span class="fr"><span class="nu">1</span><span class="de">${inp(key, String(p.ans), { size: 2, sm: true })}</span></span> = ${p.mult}</div>`, true);
            return qcell(i + 1, p.prompt, choice(key, p.opts, p.ansIdx));
          }), 2),
          `<span>Inverse property: For any nonzero whole number <i>n</i>, <b><i>n</i> × ${frac(1, "n")} = 1</b>.</span>`
        )
      };
    }
  });

  // =========================================================================
  // 4.CE.3 — Parent Review
  // =========================================================================
  register({
    code: "4.CE.3",
    strand: "CE",
    title: "Fraction Operations & Unit-Fraction Multiplication Review",
    parent: ["4.CE.3.a", "4.CE.3.b", "4.CE.3.c", "4.CE.3.d"],
    levels: [
      "Like Fractions, Models & Inverse Property",
      "Mixed Numbers & Word Problems",
      "Regrouping & Multistep Fraction Mastery"
    ],
    build(ctx) {
      // L1: 6 items (2 proper +/−, 2 whole×unit with bars, 2 inverse property)
      const l1ab = ctx.gen(2, (rng, idx) => {
        const d = rng.pick([4, 6, 8, 10, 12]);
        if (idx === 0) { const a = rng.int(1, d - 2), b = rng.int(1, d - a); return { id: `ce3_1a_${a}_${b}_${d}`, op: "+", a, b, d, res: new Q(a + b, d) }; }
        const a = rng.int(3, d - 1), b = rng.int(1, a - 1);
        return { id: `ce3_1s_${a}_${b}_${d}`, op: "−", a, b, d, res: new Q(a - b, d) };
      });
      const l1m = ctx.gen(2, rng => {
        const d = rng.pick([4, 5, 6, 8, 10]), w = rng.int(2, Math.min(10, d * 2 - 1));
        if (w === d) return null;
        return { id: `ce3_1m_${w}_${d}`, w, d, res: new Q(w, d), wholes: Math.ceil(w / d) };
      });
      const l1inv = ctx.fresh([3, 4, 5, 6, 8, 10, 12], 2, d => `ce3_1i_${d}`);
      l1ab.forEach((p, i) => ctx.rec(1, i + 1, `${p.a}/${p.d} ${p.op} ${p.b}/${p.d}`, fmtFracPlain(p.res)));
      l1m.forEach((p, i) => ctx.rec(1, i + 3, `${p.w} × 1/${p.d}`, fmtFracPlain(p.res)));
      l1inv.forEach((d, i) => ctx.rec(1, i + 5, `___ × 1/${d} = 1`, String(d)));

      // L2: 6 items (2 mixed no regroup, 2 fraction stories, 2 whole×unit stories)
      const l2mx = ctx.gen(2, (rng, idx) => {
        const d = rng.pick([4, 6, 8, 10, 12]);
        if (idx === 0) {
          const w1 = rng.int(1, 4), w2 = rng.int(1, 4), n1 = rng.int(1, d - 2), n2 = rng.int(1, d - 1 - n1);
          return { id: `ce3_2a_${w1}_${n1}_${w2}_${n2}_${d}`, op: "+", w1, n1, w2, n2, d, res: new Q((w1 + w2) * d + n1 + n2, d) };
        }
        const w1 = rng.int(3, 7), w2 = rng.int(1, w1 - 1), n1 = rng.int(2, d - 1), n2 = rng.int(1, n1 - 1);
        return { id: `ce3_2s_${w1}_${n1}_${w2}_${n2}_${d}`, op: "−", w1, n1, w2, n2, d, res: new Q((w1 - w2) * d + n1 - n2, d) };
      });
      const l2wp = ctx.gen(2, (rng, idx) => {
        const d = rng.pick([4, 6, 8, 10, 12]), name = rng.pick(NAMES);
        if (idx === 0) {
          const a = rng.int(1, d - 1), b = rng.int(1, d - 1);
          return { id: `ce3_2w0_${a}_${b}_${d}`, text: `${name} walked ${frac(a, d)} mi before lunch and ${frac(b, d)} mi after. Total miles?`, res: new Q(a + b, d) };
        }
        const w1 = rng.int(3, 6), w2 = rng.int(1, w1 - 1), n1 = rng.int(2, d - 1), n2 = rng.int(1, n1 - 1);
        return { id: `ce3_2w1_${w1}_${n1}_${w2}_${n2}_${d}`, text: `A ribbon was ${mixed(w1, n1, d)} ft long. ${name} cut ${mixed(w2, n2, d)} ft. How much is left?`, res: new Q((w1 - w2) * d + n1 - n2, d) };
      });
      const l2mu = ctx.gen(2, (rng, idx) => {
        const d = rng.pick([3, 4, 5, 6, 8]), w = rng.int(3, 10), name = rng.pick(NAMES);
        const text = idx === 0
          ? `Each batch uses ${frac(1, d)} cup of sugar. How much sugar for ${w} batches?`
          : `${name} ran ${w} laps of ${frac(1, d)} mile each. Total distance?`;
        return { id: `ce3_2u_${idx}_${w}_${d}`, text, res: new Q(w, d) };
      });
      l2mx.forEach((p, i) => ctx.rec(2, i + 1, `${p.w1} ${p.n1}/${p.d} ${p.op} ${p.w2} ${p.n2}/${p.d}`, fmtFracPlain(p.res)));
      l2wp.forEach((p, i) => ctx.rec(2, i + 3, stripHtmlFrac(p.text), fmtFracPlain(p.res)));
      l2mu.forEach((p, i) => ctx.rec(2, i + 5, stripHtmlFrac(p.text), fmtFracPlain(p.res)));

      // L3: 5 items (2 regrouping mixed, 1 regrouping story, 1 whole×unit story > 1, 1 inverse property)
      const l3reg = ctx.gen(2, (rng, idx) => {
        const d = rng.pick([4, 6, 8, 10, 12]);
        if (idx === 0) {
          const w1 = rng.int(1, 5), w2 = rng.int(1, 4), n1 = rng.int(Math.ceil(d / 2), d - 1), n2 = rng.int(d - n1, d - 1);
          return { id: `ce3_3a_${w1}_${n1}_${w2}_${n2}_${d}`, op: "+", w1, n1, w2, n2, d, res: new Q((w1 + w2) * d + n1 + n2, d) };
        }
        const w1 = rng.int(4, 8), w2 = rng.int(1, w1 - 1), n1 = rng.int(1, d - 2), n2 = rng.int(n1 + 1, d - 1);
        return { id: `ce3_3s_${w1}_${n1}_${w2}_${n2}_${d}`, op: "−", w1, n1, w2, n2, d, res: new Q((w1 - w2) * d + n1 - n2, d) };
      });
      const l3st = ctx.gen(1, rng => {
        const d = rng.pick([4, 6, 8, 10]), w1 = rng.int(4, 7), w2 = rng.int(1, w1 - 1), n2 = rng.int(1, d - 1);
        return { id: `ce3_3st_${w1}_${w2}_${n2}_${d}`, text: `A jug had ${w1} liters of water. Players drank ${mixed(w2, n2, d)} liters. How many liters remain?`, res: new Q((w1 - w2) * d - n2, d) };
      })[0];
      const l3mu = ctx.gen(1, rng => {
        const d = rng.pick([3, 4, 5, 6, 8]), w = rng.int(d + 2, 12);
        return { id: `ce3_3mu_${w}_${d}`, text: `A chef pours ${frac(1, d)} cup of sauce onto each of ${w} plates. How many cups of sauce are used in all?`, res: new Q(w, d) };
      })[0];
      const l3inv = ctx.gen(1, rng => {
        const d = rng.pick([2, 3, 4, 5, 6]), mult = rng.pick([2, 3]);
        if (d * mult > 12) return null;
        return { id: `ce3_3inv_${d}_${mult}`, d, mult, ans: d * mult };
      })[0];
      l3reg.forEach((p, i) => ctx.rec(3, i + 1, `${p.w1} ${p.n1}/${p.d} ${p.op} ${p.w2} ${p.n2}/${p.d}`, fmtFracPlain(p.res)));
      ctx.rec(3, 3, stripHtmlFrac(l3st.text), fmtFracPlain(l3st.res));
      ctx.rec(3, 4, stripHtmlFrac(l3mu.text), fmtFracPlain(l3mu.res));
      ctx.rec(3, 5, `___ × 1/${l3inv.d} = ${l3inv.mult}`, String(l3inv.ans));

      return {
        1: sheet(GRADE, ctx, 1, "Fraction Operations Review", "Like Fractions, Models & Inverse Property",
          "Compute each fraction answer in <b>simplest form</b> and complete the inverse-property equations.",
          key => grid([
            ...l1ab.map((p, i) => qcell(i + 1, "Compute & simplify:", `<div class="big-eq">${frac(p.a, p.d)} ${p.op} ${frac(p.b, p.d)} = ${fracInp(key, p.res)}</div>`, true)),
            ...l1m.map((p, i) => qcell(i + 3, "Multiply with model:", `${fractionBarSvg(p.w, p.d, { wholes: p.wholes, w: 162, h: 16 })}<div class="qrow"><b>${p.w} × ${frac(1, p.d)} =</b> ${fracInp(key, p.res)}</div>`, true)),
            ...l1inv.map((d, i) => qcell(i + 5, "Inverse property:", `${fractionBarSvg(d, d, { wholes: 1, w: 162, h: 16 })}<div class="big-eq">${inp(key, String(d), { size: 3 })} × ${frac(1, d)} = 1</div>`, true))
          ], 2),
          `<span>Always write fraction answers in simplest form (e.g., ${frac(6, 8)} = <b>${frac(3, 4)}</b>).</span>`
        ),
        2: sheet(GRADE, ctx, 2, "Fraction Operations Review", "Mixed Numbers & Word Problems",
          "Solve each mixed-number operation and word problem. Write answers in <b>simplest form</b>.",
          key => grid([
            ...l2mx.map((p, i) => qcell(i + 1, "Compute & simplify:", `<div class="big-eq">${mixed(p.w1, p.n1, p.d)} ${p.op} ${mixed(p.w2, p.n2, p.d)} = ${fracInp(key, p.res)}</div>`, true)),
            ...l2wp.map((p, i) => qcell(i + 3, p.text, `<div class="qrow">Answer: ${fracInp(key, p.res)}</div>`)),
            ...l2mu.map((p, i) => qcell(i + 5, p.text, `<div class="qrow">Answer: ${fracInp(key, p.res)}</div>`))
          ], 2),
          `<span>Multiply whole × unit fraction by multiplying the numerator: 7 × ${frac(1, 4)} = ${frac(7, 4)} = <b>${mixed(1, 3, 4)}</b>.</span>`
        ),
        3: sheet(GRADE, ctx, 3, "Fraction Operations Review", "Regrouping & Mastery",
          "Solve each problem carefully and express all answers in <b>simplest form</b>.",
          key => vlist([
            `<div class="qhead"><span class="qn">1)</span><span>${mixed(l3reg[0].w1, l3reg[0].n1, l3reg[0].d)} + ${mixed(l3reg[0].w2, l3reg[0].n2, l3reg[0].d)} = ${fracInp(key, l3reg[0].res)}</span></div>`,
            `<div class="qhead"><span class="qn">2)</span><span>${mixed(l3reg[1].w1, l3reg[1].n1, l3reg[1].d)} − ${mixed(l3reg[1].w2, l3reg[1].n2, l3reg[1].d)} = ${fracInp(key, l3reg[1].res)}</span></div>`,
            `<div class="qhead"><span class="qn">3)</span><span>${l3st.text}</span></div><div class="qrow">Answer: ${fracInp(key, l3st.res)} <span class="small">liters</span></div>`,
            `<div class="qhead"><span class="qn">4)</span><span>${l3mu.text}</span></div><div class="qrow">Answer: ${fracInp(key, l3mu.res)} <span class="small">cups</span></div>`,
            `<div class="qhead"><span class="qn">5)</span><span>Use the inverse property to complete: &nbsp; ${inp(key, String(l3inv.ans), { size: 3 })} <b>× ${frac(1, l3inv.d)} = ${l3inv.mult}</b></span></div>`
          ]),
          `<span>Regroup 1 whole into ${frac("d", "d")} when subtracting a larger fraction part from a smaller one.</span>`
        )
      };
    }
  });

  // =========================================================================
  // 4.CE.4.a — Estimate & add/subtract decimals through thousandths (≤ 4 digits)
  // =========================================================================
  register({
    code: "4.CE.4.a",
    strand: "CE",
    title: "Estimate, Add & Subtract Decimals (Through Thousandths)",
    levels: [
      "Tenths, Hundredths & Grid Models",
      "Thousandths & Aligning Place Values",
      "Estimate & Subtract Across Zeros"
    ],
    build(ctx) {
      // L1: 2 hundredGridSvg sums (<= 1.00) + 4 vertical tenths/hundredths
      const l1g = ctx.gen(2, rng => {
        const a = rng.int(14, 58), b = rng.int(12, 95 - a);
        if (a % 10 === 0 || b % 10 === 0) return null;
        return { id: `ce4a_1g_${a}_${b}`, kind: "grid", a, b, sum: a + b, aStr: `0.${String(a).padStart(2, "0")}`, bStr: `0.${String(b).padStart(2, "0")}`, ansStr: decClean((a + b) * 10) };
      });
      const l1v = ctx.gen(4, (rng, idx) => {
        const add = idx % 2 === 0;
        const mode = idx < 2 ? "tenths" : "hundredths";
        const x = genDec4(rng, mode), y = genDec4(rng, mode);
        if (!x || !y) return null;
        if (!add && x.milli <= y.milli) return null;
        const ansM = add ? x.milli + y.milli : x.milli - y.milli;
        return { id: `ce4a_1v_${add ? "a" : "s"}_${x.milli}_${y.milli}`, kind: "vert", op: add ? "+" : "−", aStr: x.str, bStr: y.str, ansStr: decClean(ansM) };
      });
      const l1 = [...l1g, ...l1v];
      l1.forEach((p, i) => ctx.rec(1, i + 1, `${p.aStr} ${p.kind === "grid" ? "+" : p.op} ${p.bStr}`, p.ansStr));

      // L2: 6 items through thousandths (mixing place counts so students align decimals)
      const l2 = ctx.gen(6, (rng, idx) => {
        const add = idx % 2 === 0;
        const x = genDec4(rng, idx < 3 ? "thousandths" : rng.pick(["tenths", "hundredths"]));
        const y = genDec4(rng, "thousandths");
        if (!x || !y) return null;
        if (x.milli === y.milli) return null;
        let a = x, b = y;
        if (!add && a.milli < b.milli) [a, b] = [b, a];
        const ansM = add ? a.milli + b.milli : a.milli - b.milli;
        return { id: `ce4a_2_${add ? "a" : "s"}_${a.milli}_${b.milli}`, op: add ? "+" : "−", aStr: a.str, bStr: b.str, ansStr: decClean(ansM) };
      });
      l2.forEach((p, i) => ctx.rec(2, i + 1, `${p.aStr} ${p.op} ${p.bStr}`, p.ansStr));

      // L3: 6 items: estimate to nearest whole + exact through thousandths (including whole - decimal & across zeros)
      const l3 = ctx.gen(6, (rng, idx) => {
        if (idx < 2) {
          // Whole minus thousandths decimal (e.g., 7 - 2.385)
          const w = rng.int(4, 12);
          const sub = genDec4(rng, "thousandths");
          if (!sub || sub.milli >= w * 1000 - 500) return null;
          const est = w - decRoundWhole(sub.milli);
          const ansM = w * 1000 - sub.milli;
          return { id: `ce4a_3w_${w}_${sub.milli}`, op: "−", aStr: String(w), bStr: sub.str, est: String(est), ansStr: decClean(ansM) };
        }
        if (idx < 4) {
          // Across zeros: e.g. 6.004 - 2.478 or 8.05 - 3.685
          const w = rng.int(4, 9), last = rng.int(1, 9);
          const aM = w * 1000 + last;
          const aStr = `${w}.00${last}`;
          const b = genDec4(rng, "thousandths");
          if (!b || b.milli >= aM - 1000) return null;
          const est = decRoundWhole(aM) - decRoundWhole(b.milli);
          return { id: `ce4a_3z_${aM}_${b.milli}`, op: "−", aStr, bStr: b.str, est: String(est), ansStr: decClean(aM - b.milli) };
        }
        // Addition of mixed-place decimals with regrouping
        const a = genDec4(rng, "thousandths"), b = genDec4(rng, rng.pick(["hundredths", "thousandths"]));
        if (!a || !b) return null;
        const est = decRoundWhole(a.milli) + decRoundWhole(b.milli);
        return { id: `ce4a_3a_${a.milli}_${b.milli}`, op: "+", aStr: a.str, bStr: b.str, est: String(est), ansStr: decClean(a.milli + b.milli) };
      });
      l3.forEach((p, i) => ctx.rec(3, i + 1, `${p.aStr} ${p.op} ${p.bStr}`, `Est: ${p.est}; Exact: ${p.ansStr}`));

      return {
        1: sheet(GRADE, ctx, 1, "Add & Subtract Decimals", "Tenths, Hundredths & Grid Models",
          "Use the hundredths grids to find each sum (1–2), then align decimal points to compute (3–6).",
          key => grid(l1.map((p, i) => p.kind === "grid"
            ? qcell(i + 1, `Add <b>${p.aStr} + ${p.bStr}</b>:`,
                `<div class="qrow">${hundredGridSvg(p.sum, { size: 76 })} <b>${p.aStr} + ${p.bStr} =</b> ${inp(key, p.ansStr, { size: 5 })}</div>`, true)
            : qcell(i + 1, "Align decimals & compute:", vertOp(p.op, p.aStr, p.bStr, inp(key, p.ansStr, { size: 6 })), true)
          ), 2),
          `<span>14.6 + 8.3 = <b>22.9</b> &nbsp;|&nbsp; 0.35 + 0.42 = <b>0.77</b></span>`
        ),
        2: sheet(GRADE, ctx, 2, "Add & Subtract Decimals", "Through Thousandths (Align Places)",
          "Line up decimal points and annex zeros when needed to find each exact sum or difference.",
          key => grid(l2.map((p, i) => qcell(i + 1, "Compute:",
            `<div class="big-eq">${p.aStr} ${p.op} ${p.bStr} = ${inp(key, p.ansStr, { size: 7 })}</div>`, true)), 2),
          `<span>6.4 + 2.385 → 6.400 + 2.385 = <b>8.785</b></span>`
        ),
        3: sheet(GRADE, ctx, 3, "Add & Subtract Decimals", "Estimate & Compute Through Thousandths",
          "Round each number to the nearest <b>whole number</b> to estimate, then find the exact answer.",
          key => grid(l3.map((p, i) => qcell(i + 1, `<b>${p.aStr} ${p.op} ${p.bStr}</b>`,
            `<div class="qrow small">Estimate (nearest whole): ${inp(key, p.est, { size: 4 })}</div>` +
            `<div class="qrow">Exact answer: ${inp(key, p.ansStr, { size: 7 })}</div>`
          )), 2),
          `<span>7 − 2.385 → Est: 7 − 2 = <b>5</b> &nbsp;|&nbsp; Exact: 7.000 − 2.385 = <b>4.615</b></span>`
        )
      };
    }
  });

  // =========================================================================
  // 4.CE.4.b — Single- & multistep decimal addition & subtraction word problems
  // =========================================================================
  register({
    code: "4.CE.4.b",
    strand: "CE",
    title: "Decimal Addition & Subtraction Word Problems",
    levels: [
      "Single-Step Money & Measurement",
      "Single-Step Through Thousandths",
      "Multistep Decimal Stories"
    ],
    build(ctx) {
      // L1: 5 single-step money & tenths/hundredths stories
      const l1 = ctx.gen(5, (rng, idx) => {
        const name = rng.pick(NAMES);
        if (idx === 0) {
          const a = rng.int(325, 1895), b = rng.int(145, 1295);
          return { id: `ce4b_10_${a}_${b}`, text: `${name} bought a backpack for ${fmtDollar(a)} and a water bottle for ${fmtDollar(b)}. What was the total cost?`, ans: fmtDollar(a + b), unit: "" };
        }
        if (idx === 1) {
          const paid = rng.pick([1000, 2000, 2500]), cost = rng.int(345, paid - 175);
          return { id: `ce4b_11_${paid}_${cost}`, text: `${name} paid ${fmtDollar(paid)} for a board game that cost ${fmtDollar(cost)}. How much change did ${name} receive?`, ans: fmtDollar(paid - cost), unit: "" };
        }
        if (idx === 2) {
          const a = rng.int(12, 68) * 100 + rng.int(1, 9) * 10, b = rng.int(12, 48) * 100 + rng.int(1, 9) * 10;
          return { id: `ce4b_12_${a}_${b}`, text: `A runner jogged ${decClean(a)} km on Monday and ${decClean(b)} km on Tuesday. How many kilometers did she jog in all?`, ans: decClean(a + b), unit: "km" };
        }
        if (idx === 3) {
          const a = rng.int(45, 95) * 100 + rng.int(15, 85) * 10, b = rng.int(15, 38) * 100 + rng.int(12, 88) * 10;
          return { id: `ce4b_13_${a}_${b}`, text: `A ribbon was ${decFixed(a, 2)} meters long. ${name} cut off ${decFixed(b, 2)} meters. How much ribbon is left?`, ans: decClean(a - b), unit: "meters" };
        }
        const a = rng.int(115, 485) * 10, b = rng.int(105, 395) * 10;
        return { id: `ce4b_14_${a}_${b}`, text: `Rainfall measured ${decFixed(a, 2)} inches in June and ${decFixed(b, 2)} inches in July. What was the total rainfall?`, ans: decClean(a + b), unit: "inches" };
      });
      l1.forEach((p, i) => ctx.rec(1, i + 1, p.text, `${p.ans}${p.unit ? " " + p.unit : ""}`));

      // L2: 5 single-step thousandths stories
      const l2 = ctx.gen(5, (rng, idx) => {
        const name = rng.pick(NAMES);
        if (idx === 0) {
          const a = rng.int(11, 16) * 1000 + rng.int(105, 985), b = a - rng.int(125, 1450);
          return { id: `ce4b_20_${a}_${b}`, text: `In a 100-meter dash, ${name} ran ${decFixed(a, 3)} seconds and the winner ran ${decFixed(b, 3)} seconds. How many seconds faster was the winner?`, ans: decClean(a - b), unit: "seconds" };
        }
        if (idx === 1) {
          const a = rng.int(1, 5) * 1000 + rng.int(125, 975), b = rng.int(1, 4) * 1000 + rng.int(12, 88) * 10;
          return { id: `ce4b_21_${a}_${b}`, text: `A science lab combined ${decFixed(a, 3)} grams of salt and ${decFixed(b, 2)} grams of baking soda. What is the combined mass?`, ans: decClean(a + b), unit: "grams" };
        }
        if (idx === 2) {
          const a = rng.int(4, 9) * 1000 + rng.int(2, 8) * 100, b = rng.int(1, 3) * 1000 + rng.int(115, 985);
          return { id: `ce4b_22_${a}_${b}`, text: `A hiking trail is ${decClean(a)} miles long. ${name} has walked ${decFixed(b, 3)} miles. How many miles remain?`, ans: decClean(a - b), unit: "miles" };
        }
        if (idx === 3) {
          const a = rng.int(2, 6) * 1000 + rng.int(115, 895), b = rng.int(1, 5) * 1000 + rng.int(105, 895);
          return { id: `ce4b_23_${a}_${b}`, text: `Two pumpkins weigh ${decFixed(a, 3)} kg and ${decFixed(b, 3)} kg. What is their total weight?`, ans: decClean(a + b), unit: "kg" };
        }
        const a = rng.int(3, 6) * 1000 + rng.int(215, 965), b = a - rng.int(115, 985);
        return { id: `ce4b_24_${a}_${b}`, text: `${name}'s long jump measured ${decFixed(a, 3)} meters and a teammate jumped ${decFixed(b, 3)} meters. How much farther did ${name} jump?`, ans: decClean(a - b), unit: "meters" };
      });
      l2.forEach((p, i) => ctx.rec(2, i + 1, p.text, `${p.ans} ${p.unit}`));

      // L3: 4 multistep decimal word problems
      const l3 = ctx.gen(4, (rng, idx) => {
        const name = rng.pick(NAMES);
        if (idx === 0) {
          const paid = rng.pick([2000, 3000, 5000]);
          const p1 = rng.int(425, Math.floor(paid * 0.4)), p2 = rng.int(325, Math.floor(paid * 0.4));
          const chg = paid - p1 - p2;
          return { id: `ce4b_30_${paid}_${p1}_${p2}`, text: `${name} bought a book for ${fmtDollar(p1)} and a sketchbook for ${fmtDollar(p2)}. If ${name} paid with ${fmtDollar(paid)}, how much change should ${name} get back?`, ans: fmtDollar(chg), unit: "" };
        }
        if (idx === 1) {
          const tot = rng.int(8, 12) * 1000;
          const a = rng.int(2, 4) * 1000 + rng.int(125, 875), b = rng.int(1, 3) * 1000 + rng.int(15, 85) * 10;
          return { id: `ce4b_31_${tot}_${a}_${b}`, text: `A rope is ${tot / 1000} meters long. ${name} cuts a ${decFixed(a, 3)}-meter piece and a ${decFixed(b, 2)}-meter piece. How much rope is left?`, ans: decClean(tot - a - b), unit: "meters" };
        }
        if (idx === 2) {
          const a = rng.int(1, 3) * 1000 + rng.int(115, 875), b = rng.int(1, 3) * 1000 + rng.int(12, 85) * 10, c = rng.int(1, 2) * 1000 + rng.int(105, 895);
          const goal = Math.ceil((a + b + c) / 1000) * 1000 + rng.int(1, 3) * 1000;
          return { id: `ce4b_32_${a}_${b}_${c}_${goal}`, text: `A weekly running goal is ${goal / 1000} km. ${name} ran ${decFixed(a, 3)} km, ${decFixed(b, 2)} km, and ${decFixed(c, 3)} km on three days. How many more kilometers are needed to reach the goal?`, ans: decClean(goal - (a + b + c)), unit: "km" };
        }
        const a = rng.int(2, 4) * 1000 + rng.int(125, 875), more = rng.int(450, 1875);
        const b = a + more;
        return { id: `ce4b_33_${a}_${more}`, text: `Sample A has a mass of ${decFixed(a, 3)} grams. Sample B is ${decFixed(more, 3)} grams heavier than Sample A. What is the combined mass of both samples?`, ans: decClean(a + b), unit: "grams" };
      });
      l3.forEach((p, i) => ctx.rec(3, i + 1, p.text, `${p.ans}${p.unit ? " " + p.unit : ""}`));

      return {
        1: sheet(GRADE, ctx, 1, "Decimal Word Problems", "Single-Step Money & Measurement",
          "Solve each single-step decimal word problem carefully.",
          key => vlist(l1.map((p, i) =>
            `<div class="qhead"><span class="qn">${i + 1})</span><span>${p.text}</span></div>` +
            `<div class="qrow">Answer: ${inp(key, p.ans, { size: 8 })} <span class="small">${p.unit}</span></div>`
          )),
          `<span>Line up the decimal points before adding or subtracting money and measurements!</span>`
        ),
        2: sheet(GRADE, ctx, 2, "Decimal Word Problems", "Single-Step Through Thousandths",
          "Align decimal places (annex zeros if needed) to solve each story.",
          key => vlist(l2.map((p, i) =>
            `<div class="qhead"><span class="qn">${i + 1})</span><span>${p.text}</span></div>` +
            `<div class="qrow">Answer: ${inp(key, p.ans, { size: 8 })} <span class="small">${p.unit}</span></div>`
          )),
          `<span>5.4 − 2.185 → 5.400 − 2.185 = <b>3.215</b></span>`
        ),
        3: sheet(GRADE, ctx, 3, "Decimal Word Problems", "Multistep Decimal Problem Solving",
          "Complete each step carefully to find the final exact decimal answer.",
          key => vlist(l3.map((p, i) =>
            `<div class="qhead"><span class="qn">${i + 1})</span><span>${p.text}</span></div>` +
            `<div class="qrow">Answer: ${inp(key, p.ans, { size: 8 })} <span class="small">${p.unit}</span></div>`
          )),
          `<span>For change from $20: Step 1 add the items; Step 2 subtract the total from $20.00.</span>`
        )
      };
    }
  });

  // =========================================================================
  // 4.CE.4 — Parent Review
  // =========================================================================
  register({
    code: "4.CE.4",
    strand: "CE",
    title: "Decimal Addition & Subtraction Review",
    parent: ["4.CE.4.a", "4.CE.4.b"],
    levels: [
      "Tenths, Hundredths & Models",
      "Thousandths & Estimation",
      "Multistep Decimal Mastery"
    ],
    build(ctx) {
      // L1: 6 items (1 grid, 3 tenths/hundredths vert, 2 single-step money/len)
      const l1g = ctx.gen(1, rng => {
        const a = rng.int(16, 54), b = rng.int(14, 92 - a);
        return { id: `ce4_1g_${a}_${b}`, a, b, sum: a + b, aStr: `0.${a}`, bStr: `0.${b}`, ansStr: decClean((a + b) * 10) };
      })[0];
      const l1v = ctx.gen(3, (rng, idx) => {
        const add = idx !== 1;
        const x = genDec4(rng, idx === 0 ? "tenths" : "hundredths");
        const y = genDec4(rng, idx === 0 ? "tenths" : "hundredths");
        if (!x || !y) return null;
        if (!add && x.milli <= y.milli) return null;
        return { id: `ce4_1v_${add ? "a" : "s"}_${x.milli}_${y.milli}`, op: add ? "+" : "−", aStr: x.str, bStr: y.str, ansStr: decClean(add ? x.milli + y.milli : x.milli - y.milli) };
      });
      const l1w = ctx.gen(2, (rng, idx) => {
        const name = rng.pick(NAMES);
        if (idx === 0) {
          const a = rng.int(425, 1485), b = rng.int(215, 985);
          return { id: `ce4_1w0_${a}_${b}`, text: `${name} spent ${fmtDollar(a)} on lunch and ${fmtDollar(b)} on a book. Total spent?`, ans: fmtDollar(a + b) };
        }
        const paid = 2000, cost = rng.int(645, 1685);
        return { id: `ce4_1w1_${paid}_${cost}`, text: `${name} paid $20.00 for a shirt costing ${fmtDollar(cost)}. How much change?`, ans: fmtDollar(paid - cost) };
      });
      ctx.rec(1, 1, `Grid model: ${l1g.aStr} + ${l1g.bStr}`, l1g.ansStr);
      l1v.forEach((p, i) => ctx.rec(1, i + 2, `${p.aStr} ${p.op} ${p.bStr}`, p.ansStr));
      l1w.forEach((p, i) => ctx.rec(1, i + 5, p.text, p.ans));

      // L2: 6 items (2 estimate + exact, 2 mixed places, 2 single-step thousandths stories)
      const l2e = ctx.gen(2, (rng, idx) => {
        const add = idx === 0;
        let a = genDec4(rng, "thousandths"), b = genDec4(rng, "thousandths");
        if (!a || !b || a.milli === b.milli) return null;
        if (!add && a.milli < b.milli) [a, b] = [b, a];
        const est = add ? decRoundWhole(a.milli) + decRoundWhole(b.milli) : decRoundWhole(a.milli) - decRoundWhole(b.milli);
        return { id: `ce4_2e_${add ? "a" : "s"}_${a.milli}_${b.milli}`, op: add ? "+" : "−", aStr: a.str, bStr: b.str, est: String(est), ansStr: decClean(add ? a.milli + b.milli : a.milli - b.milli) };
      });
      const l2m = ctx.gen(2, (rng, idx) => {
        const add = idx === 0;
        let a = genDec4(rng, "tenths"), b = genDec4(rng, "thousandths");
        if (!a || !b) return null;
        if (!add && a.milli <= b.milli) return null;
        return { id: `ce4_2m_${add ? "a" : "s"}_${a.milli}_${b.milli}`, op: add ? "+" : "−", aStr: a.str, bStr: b.str, ansStr: decClean(add ? a.milli + b.milli : a.milli - b.milli) };
      });
      const l2w = ctx.gen(2, (rng, idx) => {
        const a = rng.int(3, 7) * 1000 + rng.int(125, 875), b = rng.int(1, 3) * 1000 + rng.int(15, 85) * 10;
        if (idx === 0) return { id: `ce4_2w0_${a}_${b}`, text: `Two rocks weigh ${decFixed(a, 3)} kg and ${decFixed(b, 2)} kg. Combined weight?`, ans: decClean(a + b), unit: "kg" };
        if (a <= b) return null;
        return { id: `ce4_2w1_${a}_${b}`, text: `A trail is ${decFixed(a, 3)} mi long. Noah hiked ${decFixed(b, 2)} mi. Miles left?`, ans: decClean(a - b), unit: "mi" };
      });
      l2e.forEach((p, i) => ctx.rec(2, i + 1, `${p.aStr} ${p.op} ${p.bStr}`, `Est: ${p.est}; Exact: ${p.ansStr}`));
      l2m.forEach((p, i) => ctx.rec(2, i + 3, `${p.aStr} ${p.op} ${p.bStr}`, p.ansStr));
      l2w.forEach((p, i) => ctx.rec(2, i + 5, p.text, `${p.ans} ${p.unit}`));

      // L3: 5 items (2 whole/across-zeros computation + 3 multistep word problems)
      const l3c = ctx.gen(2, (rng, idx) => {
        const w = rng.int(5, 11);
        const aM = idx === 0 ? w * 1000 : w * 1000 + rng.int(1, 9);
        const aStr = idx === 0 ? String(w) : `${w}.00${aM % 10}`;
        const b = genDec4(rng, "thousandths");
        if (!b || b.milli >= aM - 1000) return null;
        return { id: `ce4_3c_${aM}_${b.milli}`, aStr, bStr: b.str, ansStr: decClean(aM - b.milli) };
      });
      const l3w = ctx.gen(3, (rng, idx) => {
        const name = rng.pick(NAMES);
        if (idx === 0) {
          const p1 = rng.int(545, 1295), p2 = rng.int(425, 1195);
          return { id: `ce4_3w0_${p1}_${p2}`, text: `${name} paid $30.00 for a jacket (${fmtDollar(p1)}) and gloves (${fmtDollar(p2)}). How much change did ${name} receive?`, ans: fmtDollar(3000 - p1 - p2), unit: "" };
        }
        if (idx === 1) {
          const a = rng.int(2, 4) * 1000 + rng.int(115, 885), b = rng.int(1, 3) * 1000 + rng.int(12, 85) * 10;
          const board = 10000;
          return { id: `ce4_3w1_${a}_${b}`, text: `A 10-meter ribbon has pieces of ${decFixed(a, 3)} m and ${decFixed(b, 2)} m cut from it. How many meters remain?`, ans: decClean(board - a - b), unit: "m" };
        }
        const a = rng.int(1, 3) * 1000 + rng.int(125, 875), extra = rng.int(350, 1450);
        return { id: `ce4_3w2_${a}_${extra}`, text: `Container A holds ${decFixed(a, 3)} L. Container B holds ${decFixed(extra, 3)} L more than Container A. How much do both containers hold together?`, ans: decClean(a + a + extra), unit: "L" };
      });
      l3c.forEach((p, i) => ctx.rec(3, i + 1, `${p.aStr} − ${p.bStr}`, p.ansStr));
      l3w.forEach((p, i) => ctx.rec(3, i + 3, p.text, `${p.ans}${p.unit ? " " + p.unit : ""}`));

      return {
        1: sheet(GRADE, ctx, 1, "Decimal Addition & Subtraction Review", "Tenths, Hundredths & Stories",
          "Solve each decimal model, vertical problem, and word problem.",
          key => grid([
            qcell(1, `Add <b>${l1g.aStr} + ${l1g.bStr}</b>:`, `<div class="qrow">${hundredGridSvg(l1g.sum, { size: 74 })} <b>=</b> ${inp(key, l1g.ansStr, { size: 5 })}</div>`, true),
            ...l1v.map((p, i) => qcell(i + 2, "Compute:", vertOp(p.op, p.aStr, p.bStr, inp(key, p.ansStr, { size: 6 })), true)),
            ...l1w.map((p, i) => qcell(i + 5, p.text, `<div class="qrow">Answer: ${inp(key, p.ans, { size: 7 })}</div>`))
          ], 2),
          `<span>Always align decimal points vertically before adding or subtracting.</span>`
        ),
        2: sheet(GRADE, ctx, 2, "Decimal Addition & Subtraction Review", "Thousandths Computation & Estimation",
          "Estimate to the nearest whole number and compute exact answers through thousandths.",
          key => grid([
            ...l2e.map((p, i) => qcell(i + 1, `<b>${p.aStr} ${p.op} ${p.bStr}</b>`,
              `<div class="qrow small">Est: ${inp(key, p.est, { size: 4 })} &nbsp;|&nbsp; Exact: ${inp(key, p.ansStr, { size: 7 })}</div>`)),
            ...l2m.map((p, i) => qcell(i + 3, "Align & compute:", `<div class="big-eq">${p.aStr} ${p.op} ${p.bStr} = ${inp(key, p.ansStr, { size: 7 })}</div>`, true)),
            ...l2w.map((p, i) => qcell(i + 5, p.text, `<div class="qrow">Answer: ${inp(key, p.ans, { size: 7 })} <span class="small">${p.unit}</span></div>`))
          ], 2),
          `<span>Annex zeros to match decimal places: 4.6 − 1.275 → 4.600 − 1.275 = <b>3.325</b>.</span>`
        ),
        3: sheet(GRADE, ctx, 3, "Decimal Addition & Subtraction Review", "Across Zeros & Multistep Mastery",
          "Subtract across zeros accurately (1–2) and solve each multistep decimal word problem (3–5).",
          key => vlist([
            `<div class="qhead"><span class="qn">1)</span><span><b>${l3c[0].aStr} − ${l3c[0].bStr} =</b> ${inp(key, l3c[0].ansStr, { size: 8 })}</span></div>`,
            `<div class="qhead"><span class="qn">2)</span><span><b>${l3c[1].aStr} − ${l3c[1].bStr} =</b> ${inp(key, l3c[1].ansStr, { size: 8 })}</span></div>`,
            ...l3w.map((p, i) => `<div class="qhead"><span class="qn">${i + 3})</span><span>${p.text}</span></div><div class="qrow">Answer: ${inp(key, p.ans, { size: 8 })} <span class="small">${p.unit}</span></div>`)
          ]),
          `<span>Check multistep decimal answers by rounding each value to the nearest whole number first!</span>`
        )
      };
    }
  });
})();
