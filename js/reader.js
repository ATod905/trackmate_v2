/*
 TrackMate © 2026 Aleks Todorovic
 All rights reserved.

 TrackMate 6.7.0: reads a workout written or dictated as a list, or written by someone's own AI
 app, and turns it into days and exercises for the Check Your Program screen.

   Day 1 Upper
   Bench press 3x10 60kg
   Walking lunges 3x12 each side
   Plank 3x45s
   Treadmill 20 min

 Nothing here touches saved data: it only reads text and suggests matches from the exercise list.
*/
(function (root) {
  "use strict";

  const KG_PER_LB = 0.45359237;
  const M_PER_STEP = 0.73;          // same as the TrackMate 5 import: 30 m is about 40 steps
  const DEFAULT_SETS = 3;

  /* ---------- Spoken numbers ("three sets of ten") ---------- */
  const SMALL = { zero: 0, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10,
    eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, fifteen: 15, sixteen: 16, seventeen: 17, eighteen: 18, nineteen: 19 };
  const TENS = { twenty: 20, thirty: 30, forty: 40, fifty: 50, sixty: 60, seventy: 70, eighty: 80, ninety: 90 };
  const NUMWORD = "(?:(?:" + Object.keys(TENS).join("|") + ")(?:[\\s-](?:" + Object.keys(SMALL).slice(1, 10).join("|") + "))?|" +
    Object.keys(SMALL).join("|") + "|a hundred|one hundred|hundred)";
  function wordValue(w) {
    w = w.toLowerCase().replace(/-/g, " ").trim();
    if (/hundred/.test(w)) return 100;
    const parts = w.split(/\s+/);
    if (parts.length === 2) return (TENS[parts[0]] || 0) + (SMALL[parts[1]] || 0);
    return TENS[w] != null ? TENS[w] : SMALL[w];
  }
  // Only numbers next to a dose word change, so "one arm dumbbell row" keeps its name.
  const CUE_AFTER = "(?=\\s*(?:sets?|reps?|x\\b|by\\b|times\\b|kilos?|kgs?\\b|kg\\b|kilograms?|pounds?|lbs?\\b|seconds?|secs?\\b|minutes?|mins?\\b|steps?\\b|metres?|meters?|each|per)\\b)";
  const CUE_BEFORE = "(?<=\\b(?:of|by|x|times|at|for)\\s+)";
  function spokenNumbers(t) {
    return t
      .replace(new RegExp("\\b" + NUMWORD + "\\b" + CUE_AFTER, "gi"), (m) => String(wordValue(m)))
      .replace(new RegExp(CUE_BEFORE + "\\b" + NUMWORD + "\\b", "gi"), (m) => String(wordValue(m)));
  }

  /* ---------- Lines ---------- */
  const WEEKDAY = /^(monday|tuesday|wednesday|thursday|friday|saturday|sunday|mon|tues?|wed|thur?s?|fri|sat|sun)\b[\s:.,\-–—)]*(.*)$/i;

  function clean(line) {
    return String(line)
      .replace(/[×✕✖]/g, "x").replace(/[–—]/g, "-").replace(/[“”]/g, '"').replace(/[‘’]/g, "'")
      .replace(/\*\*|__/g, "")                         // AI apps like bold text
      .replace(/^\s*(?:[-*•·▪◦+>]|\(?\d{1,2}[.)]|[a-z][.)])\s+/i, "")   // bullets and numbering
      .replace(/\s+/g, " ").trim();
  }

  /* A day heading: "Day 1", "Day 2: Lower", "D3 - Push", "Monday", "Upper A:" */
  function dayHeading(t) {
    let m = t.match(/^(?:day|d)\s*(\d{1,2})\b[\s:.,\-)]*(.*)$/i);
    if (m) return { n: Number(m[1]), title: titleCase(m[2].replace(/[:\-]\s*$/, "").trim()) };
    m = t.match(WEEKDAY);
    if (m && !/\d\s*(?:x|sets?|reps?)\b/i.test(m[2])) return { n: null, title: titleCase((m[1] + (m[2] ? " " + m[2] : "")).replace(/[:\-]\s*$/, "").trim()) };
    if (/:\s*$/.test(t) && !/\d\s*(?:x|sets?|reps?|kg|lb|min|s)\b/i.test(t)) return { n: null, title: titleCase(t.replace(/:\s*$/, "").trim()) };
    return null;
  }
  function titleCase(s) {
    return String(s || "").replace(/\b([a-z])([a-z']*)/g, (m, a, b) => a.toUpperCase() + b);
  }

  /*
   One exercise line → { raw, name, sets, reps, unit, perSide, kg, lb, minutes, seconds, bodyweight, setsGiven, repsGiven }
   reps is text the app understands: "10", "8-12" or "Max". Weights are kept as typed (kg or lb).
  */
  function parseLine(raw, opts) {
    const o = opts || {};
    let t = " " + spokenNumbers(clean(raw)) + " ";
    const out = { raw: String(raw).trim(), name: "", sets: null, reps: null, unit: "reps", perSide: false,
      kg: null, lb: null, minutes: null, seconds: null, bodyweight: false, setsGiven: false, repsGiven: false };
    const cut = (re, fn) => { t = t.replace(re, (...m) => { fn(m); return " "; }); };

    // Weight: "60kg", "@ 60 kg", "at 135 lbs", "@60"
    cut(/(?:@|\bat\b|\bwith\b)?\s*(\d{1,3}(?:[.,]\d{1,2})?)\s*(kg|kgs|kilos?|kilograms?|lb|lbs|pounds?)\b/i, (m) => {
      const v = Number(m[1].replace(",", "."));
      if (/^(lb|lbs|pound)/i.test(m[2])) out.lb = v; else out.kg = v;
    });
    if (out.kg == null && out.lb == null) {
      cut(/@\s*(\d{1,3}(?:[.,]\d{1,2})?)\b/, (m) => {
        const v = Number(m[1].replace(",", "."));
        if (o.imperial) out.lb = v; else out.kg = v;
      });
    }
    cut(/\b(?:body\s?weight|bw)\b/i, () => { out.bodyweight = true; });

    // Each side
    cut(/\b(?:each|per|a)\s+(?:side|leg|arm)\b|\/\s*(?:side|leg|arm)\b|\bper\s*side\b|\beach\s*(?=$|\s*$)/i, () => { out.perSide = true; });
    cut(/\b(?:each|per)\s*(?=\s*$)/i, () => { out.perSide = true; });

    // Sets x reps: "3x10", "3 x 8-12", "3 sets of 10", "3 sets x 10 reps", "3 by 10", "4x30s", "3x40 steps", "3x30m"
    const dose = /\b(\d{1,2})\s*(?:x|by|times|sets?\s*(?:of|x|by)?)\s*(\d{1,3}(?:\s*-\s*\d{1,3})?|max|amrap|failure)\s*(reps?|steps?|s|secs?|seconds?|mins?|minutes?|m|metres?|meters?)?\b/i;
    cut(dose, (m) => {
      out.sets = Number(m[1]); out.setsGiven = true;
      readAmount(out, m[2], m[3]);
    });
    // "10 reps x 3 sets"
    if (!out.setsGiven) cut(/\b(\d{1,3}(?:\s*-\s*\d{1,3})?)\s*reps?\s*(?:x|by|for)?\s*(\d{1,2})\s*sets?\b/i, (m) => {
      out.sets = Number(m[2]); out.setsGiven = true; readAmount(out, m[1], "reps");
    });
    // "3 sets" on its own
    if (!out.setsGiven) cut(/\b(\d{1,2})\s*sets?\b/i, (m) => { out.sets = Number(m[1]); out.setsGiven = true; });
    // "12 reps", "45 s", "20 min", "40 steps", "30 m"
    if (!out.repsGiven) cut(/\b(\d{1,3}(?:\s*-\s*\d{1,3})?|max|amrap)\s*(reps?|steps?|s|secs?|seconds?|mins?|minutes?|m|metres?|meters?)\b/i, (m) => readAmount(out, m[1], m[2]));
    if (!out.repsGiven) cut(/\b(max|amrap|to failure)\b/i, (m) => readAmount(out, m[1], "reps"));
    // "lunges for 12", "curls x 12": a bare number after for / x is reps
    if (!out.repsGiven) cut(/(?:\bfor\b|\bx\b)\s*(\d{1,3}(?:\s*-\s*\d{1,3})?)\b/i, (m) => readAmount(out, m[1], "reps"));

    // What's left is the name
    out.name = t.replace(/\b(?:for|of|at|with|then|and then|reps?|sets?|rest \d+\s*s?)\b/gi, " ")
      .replace(/[,:;()\[\]@|]+/g, " ").replace(/\s[-–]\s|\s[-–]$|^[-–]\s/g, " ")
      .replace(/\s+/g, " ").trim().replace(/[.\-]+$/, "").trim();
    if (out.minutes != null && !out.setsGiven) out.sets = 1;
    if (out.sets == null) out.sets = DEFAULT_SETS;
    return out;
  }
  function readAmount(out, amount, unit) {
    const a = String(amount).replace(/\s+/g, "");
    const u = String(unit || "").toLowerCase();
    if (/^(max|amrap|failure|tofailure)$/i.test(a)) { out.reps = "Max"; out.repsGiven = true; return; }
    const range = a.split("-").map(Number);
    if (/^(s|secs?|seconds?)$/.test(u)) { out.seconds = range[range.length - 1]; out.repsGiven = true; return; }
    if (/^(mins?|minutes?)$/.test(u)) { out.minutes = range[range.length - 1]; out.repsGiven = true; return; }
    if (/^(m|metres?|meters?)$/.test(u)) {
      const st = (m) => Math.max(5, Math.round(m / M_PER_STEP / 5) * 5);
      out.unit = "steps"; out.reps = range.length > 1 ? st(range[0]) + "-" + st(range[1]) : String(st(range[0])); out.repsGiven = true; return;
    }
    if (/^steps?$/.test(u)) out.unit = "steps";
    out.reps = range.length > 1 && range[1] > range[0] ? range[0] + "-" + range[1] : String(range[0]);
    out.repsGiven = true;
  }

  /*
   The whole text → { days: [{ title, lines: [parsed line] }], weeks, notes: [lines that weren't exercises] }
   Lines before any heading go in Day 1. Blank lines don't start a new day unless the text has no headings at all
   and is split into blocks by blank lines.
  */
  /*
   Some AI apps show their answer as formatted text, and copying it can lose the line breaks:
   "Day 1 Upper Push Barbell Bench Press 3x8-10 Incline Dumbbell Press 3x10-12 ...". Split such a row back up:
   a new row after each dose (3x8-10, 3x45s, 20 min, with any "each side" or weight after it) and before each "Day N".
   A "Day N" row that ran into its first exercise is split between the day's name and the exercise, using the
   exercise list when the app passes it (opts.lib).
  */
  const DOSE = /\b\d{1,2}\s*x\s*(?:\d{1,3}(?:\s*-\s*\d{1,3})?|max|amrap)(?:\s*(?:s|secs?|seconds|mins?|minutes|reps?|m|steps))?\b(?:\s*(?:each|per)\s+(?:side|leg|arm)|\s*\/\s*(?:side|leg|arm))?(?:\s*(?:@\s*)?\d+(?:\.\d+)?\s*(?:kgs?|lbs?)\b)?|\b\d{1,3}\s*(?:mins?|minutes)\b/gi;
  const TITLE_WORDS = new Set(("upper lower push pull legs leg full body arms arm chest back shoulders shoulder core glutes glute abs " +
    "biceps triceps hamstrings quads posterior anterior chain conditioning cardio strength hypertrophy power heavy light volume " +
    "total mobility recovery active accessory accessories hiit focus focused workout session a b c and & + /").split(" "));
  function unrun(rows, lib) {
    const out = [];
    rows.forEach((r) => {
      const t = clean(r);
      if (/^```/.test(t) || /^(?:plaintext|text|markdown|copy code|copy)$/i.test(t)) return;   // a code box and its labels
      const doses = (t.match(DOSE) || []).length;
      const midDay = /\S\s+day\s*\d{1,2}\b/i.test(t);
      if (doses < 2 && !midDay) { out.push(r); return; }
      let s = t.replace(/\s+(?=day\s*\d{1,2}\b)/gi, "\n");
      s = s.replace(DOSE, (m) => m + "\n");
      s.split("\n").map((x) => x.trim()).filter(Boolean).forEach((part) => {
        const m = part.match(/^(day|d)\s*(\d{1,2})\b[\s:.,\-)]*(.*)$/i);
        if (!m || !DOSE.test(m[3])) { DOSE.lastIndex = 0; out.push(part); return; }
        DOSE.lastIndex = 0;
        const rest = m[3], at = rest.search(new RegExp(DOSE.source, "i"));
        const namePart = rest.slice(0, at).trim(), dose = rest.slice(at);
        const colon = namePart.match(/^(.*?)\s*[:|]\s+(.+)$/);
        if (colon) { out.push("Day " + m[2] + " " + colon[1]); out.push(colon[2] + " " + dose); return; }
        const w = namePart.split(/\s+/).filter(Boolean);
        let pick = 0;
        if (lib && w.length > 1) {
          const rank = { sure: 2, likely: 1, none: 0 };
          const cands = [];
          for (let i = 0; i < w.length; i++) {
            const titleOk = w.slice(0, i).every((x) => TITLE_WORDS.has(x.toLowerCase().replace(/[^a-z&+\/]/g, "")));
            if (!titleOk) break;
            cands.push({ i: i, r: rank[match(w.slice(i).join(" "), lib).status] });
          }
          const best = Math.max.apply(null, cands.map((c) => c.r));
          const top = cands.filter((c) => c.r === best);
          pick = (top.find((c) => c.i >= 1) || top[0]).i;
        } else if (!lib) {
          while (pick < w.length - 1 && TITLE_WORDS.has(w[pick].toLowerCase())) pick++;
        }
        out.push("Day " + m[2] + (pick ? " " + w.slice(0, pick).join(" ") : ""));
        out.push(w.slice(pick).join(" ") + " " + dose);
      });
    });
    return out;
  }

  function parse(text, opts) {
    const rows = unrun(String(text || "").replace(/\r/g, "").split("\n"), opts && opts.lib);
    const days = [];
    let cur = null, weeks = null;
    const notes = [];
    const hasHeadings = rows.some((r) => dayHeading(clean(r)));
    let blank = false;
    rows.forEach((r) => {
      const t = clean(r);
      if (!t) { blank = true; return; }
      const wk = t.match(/^(?:for\s+)?(\d{1,2})\s*weeks?\b\.?$|^weeks?\s*[:\-]?\s*(\d{1,2})$/i);
      if (wk) { weeks = Number(wk[1] || wk[2]); blank = false; return; }
      if (/^week\s*\d+\b/i.test(t) && !/\d\s*x/i.test(t)) { blank = false; return; }   // "Week 1" headings: the program repeats
      // AI apps add chat around the list: "Here's your program", "Rest 60-90 s between sets", "Notes: ..."
      if (/^(?:here(?:'s| is)|rest\b|notes?\b|tips?\b|warm[- ]?up|cool[- ]?down|progression|deload|optional|remember|focus|aim\b|enjoy|good luck|let me know|this (?:program|plan))/i.test(t)) { notes.push(t); blank = false; return; }
      const h = dayHeading(t);
      if (h) { cur = { title: h.title, lines: [] }; days.push(cur); blank = false; return; }
      if (!hasHeadings && blank && cur && cur.lines.length) { cur = null; }
      blank = false;
      // Speech often runs exercises together: "squats 3 sets of 8 then lunges 12 each leg"
      splitSpoken(t).forEach((part) => {
        const line = parseLine(part, opts);
        if (!line.name || !/[a-z]/i.test(line.name)) { notes.push(part); return; }
        if (!cur) { cur = { title: "", lines: [] }; days.push(cur); }
        cur.lines.push(line);
      });
    });
    const kept = days.filter((d) => d.lines.length);
    kept.forEach((d, i) => { if (!d.title) d.title = ""; d.n = i + 1; });
    return { days: kept, weeks: weeks, notes: notes };
  }

  function splitSpoken(t) {
    return t.split(/\s*(?:;|\.\s+(?=[a-z])|,?\s+(?:and then|then|next|after that|followed by)\s+)\s*/i).map((x) => x.trim()).filter(Boolean);
  }

  /* ---------- Matching names to the exercise list ---------- */
  const SHORT = {
    db: "dumbbell", dbs: "dumbbell", bb: "barbell", kb: "kettlebell", kbs: "kettlebell", ez: "ez bar", ohp: "overhead press",
    rdl: "romanian deadlift", rdls: "romanian deadlift", sldl: "stiff leg deadlift", pullup: "pull up", pullups: "pull up",
    pushup: "push up", pushups: "push up", chinup: "chin up", chinups: "chin up", situp: "sit up", situps: "sit up",
    lat: "lat", pulldown: "pulldown", pulldowns: "pulldown", dumbell: "dumbbell", dumbells: "dumbbell", dumbbells: "dumbbell",
    barbells: "barbell", kettlebells: "kettlebell", hammies: "hamstring", hip: "hip", bulgarian: "bulgarian",
    tri: "triceps", tris: "triceps", bi: "biceps", bis: "biceps", abs: "ab", crunches: "crunch", lunges: "lunge",
    squats: "squat", deadlifts: "deadlift", rows: "row", curls: "curl", presses: "press", raises: "raise", flys: "fly",
    flyes: "fly", flies: "fly", dips: "dip", extensions: "extension", kickbacks: "kickback", bridges: "bridge", thrusts: "thrust",
    swings: "swing", planks: "plank", ups: "up", shrugs: "shrug", jacks: "jack", climbers: "climber", burpees: "burpee"
  };
  const EQUIP_WORDS = ["barbell", "dumbbell", "kettlebell", "cable", "machine"];
  function norm(s) { return String(s).toLowerCase().replace(/[’']/g, "").replace(/[^a-z0-9]+/g, " ").trim(); }
  function words(s) {
    return norm(s).split(" ").filter(Boolean).map((w) => SHORT[w] || (w.length > 4 && /[^s]s$/.test(w) ? w.slice(0, -1) : w)).join(" ").split(" ");
  }
  /*
   lib: [{ name, alsoCalled, popular, uses, equipment, type }]
   → { status: "sure" | "likely" | "none", exercise, options: [up to 5 names] }
  */
  function match(name, lib) {
    let want = words(name);
    if (want.join(" ") === "bench") want = ["bench", "press"];                    // "bench 3x5" means bench press
    if (!want.length) return { status: "none", exercise: null, options: [] };
    const joined = want.join(" ");
    const saysEquip = want.some((w) => EQUIP_WORDS.includes(w) || ["cable", "machine", "band", "smith", "ez"].includes(w));
    const scored = [];
    lib.forEach((e) => {
      const plain = (n) => n.replace(/\s*\([^)]*\)\s*/g, " ").trim();          // "Dips (Triceps Focus)" → "Dips"
      const names = [e.name].concat(e.alsoCalled || []);
      if (plain(e.name) !== e.name) names.splice(1, 0, plain(e.name));
      let best = 0;
      names.forEach((n, idx) => {
        const have = words(n);
        const hj = have.join(" ");
        if (hj === joined) { best = Math.max(best, idx === 0 ? 110 : idx === 1 && plain(e.name) === n ? 95 : 90); return; }
        // No equipment said ("bench press", "curl"): the plain version wins, barbell first
        if (!saysEquip) {
          const lead = EQUIP_WORDS.find((q) => hj.startsWith(q + " ") && hj.slice(q.length + 1) === joined);
          if (lead) { best = Math.max(best, lead === "barbell" ? 86 : lead === "dumbbell" ? 82 : 78); return; }
        }
        const has = (w) => have.some((h) => h === w || (w.length > 3 && h.startsWith(w)));
        const covered = want.filter(has).length;
        const core = want.filter((w) => !EQUIP_WORDS.includes(w));
        if (covered === want.length) {
          // every word they said is in this name; fewer extra words is closer
          const extra = have.length - want.length;
          best = Math.max(best, 60 - extra * 6 - (idx ? 2 : 0));
        } else if (core.length && core.length < want.length && core.every(has)) {
          // "dumbbell clean and press" → "Clean and Press": only the equipment word is missing
          const extra = have.length - core.length;
          best = Math.max(best, 50 - extra * 6 - (idx ? 2 : 0));
        } else if (covered >= Math.max(2, want.length - 1) && want.length >= 3) {
          best = Math.max(best, 30 - (want.length - covered) * 5);
        }
      });
      // A stretch only when they said so; a superset pair only when they said so
      if (best && e.type === "mobility" && !want.includes("stretch")) best -= 20;
      if (best && /\+|superset/i.test(e.name) && !want.includes("superset")) best -= 25;
      if (best) scored.push([best + (e.popular ? 8 : 0) + Math.min(e.uses || 0, 5) * 0.4, e]);
    });
    scored.sort((a, b) => b[0] - a[0] || a[1].name.length - b[1].name.length);
    const options = scored.slice(0, 5).map((x) => x[1].name);
    if (!scored.length) return { status: "none", exercise: null, options: [] };
    const top = scored[0][0];
    const close = scored[1] && scored[1][0] >= 90 && top - scored[1][0] < 3;   // two equally good: let them choose
    if (top >= 90 && !close) return { status: "sure", exercise: scored[0][1].name, options };
    if (top >= 40) return { status: "likely", exercise: scored[0][1].name, options };
    return { status: "none", exercise: null, options };
  }

  const api = { parse, parseLine, match, spokenNumbers, KG_PER_LB, DEFAULT_SETS };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.TMReader = api;
})(typeof window !== "undefined" ? window : globalThis);
