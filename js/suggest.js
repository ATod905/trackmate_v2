/*
 TrackMate © 2026 Aleks Todorovic. All rights reserved.

 TrackMate 6.2.0: suggested weights and the 1RM test.
 The rules are TrackMate 5's, as agreed in the feature checklist, with the pounds bugs fixed:
   0. No suggestion for bodyweight/core, bands, supersets and cardio.
   1. Week 2 onwards: the same set of the same exercise on the same day last week, with the same
      equipment. Hit the target reps: one step up. Missed: the same weight, to try again. DNC: rule 3.
   2. Week 1: the most recent weight logged for the exercise in this programme.
   3. Base: (a) learned from last week's two best sets, (b) the 1RM test, (c) the profile.
 All weights are kg. Rounding happens in the person's own units (2.5 kg / 5 lb steps, and so on).
*/
(function (root) {
  "use strict";

  const KG_PER_LB = 0.45359237;
  const STEP_KG = { BB: 2.5, MCH: 2.5, CBL: 2.5, DB: 1, KB: 1, MB: 1, BND: 0, BW: 0 };
  const STEP_LB = { BB: 5, MCH: 5, CBL: 5, DB: 2.5, KB: 2.5, MB: 2, BND: 0, BW: 0 };

  /*
   STARTING VALUES, TO BE AGREED WITH ALEKS: how a barbell-based number (1RM test or profile)
   carries over to other equipment. Dumbbells are per hand, so halved (agreed), then lighter again
   for grip; leg moves with dumbbells or a kettlebell are lighter still. Rules 1 and 2 don't use
   this: they follow what was actually lifted with that equipment.
  */
  const EQUIP_FACTOR = {
    upper: { BB: 1, MCH: 1, CBL: 0.85, DB: 0.425, KB: 0.5 },
    legs:  { BB: 1, MCH: 1, CBL: 0.85, DB: 0.35,  KB: 0.4 }
  };

  const LIFTS = [
    { key: "bench", name: "Bench Press" },
    { key: "squat", name: "Back Squat" },
    { key: "deadlift", name: "Deadlift" },
    { key: "ohp", name: "Overhead Press" },
    { key: "row", name: "Barbell Row" }
  ];
  /* TrackMate 5 used these keys */
  const TM5_KEYS = { bench_press: "bench", squat: "squat", deadlift: "deadlift", ohp: "ohp", row: "row" };

  function lower(s) { return String(s || "").toLowerCase(); }
  function isSuperset(name) { return /\+|superset/i.test(String(name || "")); }
  function isCoreOrBW(name) {
    const n = lower(name);
    return ["plank", "reach-through", "knee raise", "crunch", "rollout", "hanging", "woodchop", "twist"].some((w) => n.indexOf(w) >= 0);
  }

  /* Epley, reps capped at 12 */
  function epley(kg, reps) {
    const r = Math.min(12, Math.max(1, Number(reps) || 0));
    return kg > 0 ? kg * (1 + r / 30) : null;
  }
  function share(target) {
    const t = Number(target) || 8;
    return t <= 5 ? 0.85 : t === 6 ? 0.8 : t <= 8 ? 0.75 : t <= 10 ? 0.7 : t <= 12 ? 0.65 : 0.6;
  }

  /* Which 1RM lift an exercise uses (TrackMate 5's matching) */
  function liftFor(name) {
    const n = lower(name);
    if (!n || isSuperset(name)) return null;
    if (n.indexOf("bench") >= 0 || n.indexOf("chest press") >= 0 || (n.indexOf("press") >= 0 && n.indexOf("incline") >= 0) || n.indexOf("dip") >= 0) return "bench";
    if (n.indexOf("overhead") >= 0 || n.indexOf("shoulder press") >= 0 || n.indexOf("military") >= 0 || n.indexOf("arnold press") >= 0 || (n.indexOf("press") >= 0 && (n.indexOf("shoulder") >= 0 || n.indexOf("seated") >= 0))) return "ohp";
    if (n.indexOf("squat") >= 0 || n.indexOf("leg press") >= 0 || n.indexOf("lunge") >= 0) return "squat";
    if (n.indexOf("deadlift") >= 0 || n.indexOf("romanian") >= 0 || n.indexOf("rdl") >= 0 || n.indexOf("hip thrust") >= 0 || n.indexOf("glute bridge") >= 0 || n.indexOf("back extension") >= 0) return "deadlift";
    if (n.indexOf("row") >= 0 || n.indexOf("pulldown") >= 0 || n.indexOf("pull down") >= 0) return "row";
    return null;
  }
  function isLegs(name) {
    const n = lower(name);
    return /squat|leg press|lunge|deadlift|romanian|rdl|hip thrust|glute bridge|step-up|split/.test(n);
  }
  function equipFactor(name, equip) {
    const t = isLegs(name) ? EQUIP_FACTOR.legs : EQUIP_FACTOR.upper;
    return t[equip] != null ? t[equip] : 1;
  }

  /* Round to the equipment's step in the person's units; returns kg. */
  function roundKg(kg, equip, imperial) {
    if (!(kg > 0)) return null;
    if (imperial) {
      const st = STEP_LB[equip] || 5;
      const lb = Math.max(st, Math.round((kg / KG_PER_LB) / st) * st);
      return lb * KG_PER_LB;
    }
    const st = STEP_KG[equip] || 2.5;
    return Math.max(st, Math.round(kg / st) * st);
  }
  function stepKg(equip, imperial) { return imperial ? (STEP_LB[equip] || 0) * KG_PER_LB : STEP_KG[equip] || 0; }

  /* Profile rule (TrackMate 5's factors and adjustments); a working weight in kg */
  function fromProfile(name, profile) {
    const p = profile || {};
    const bw = Number(p.weightKg);
    if (!(bw > 0)) return null;
    const n = lower(name);
    let f = 0.45;
    if (/squat|leg press|lunge/.test(n)) f = 0.7;
    else if (/deadlift|romanian|hip thrust|glute bridge|back extension/.test(n)) f = 0.75;
    else if (/press|bench/.test(n)) f = 0.4;
    else if (/row|pulldown|pull-up|chin/.test(n)) f = 0.45;
    if (/rear delt|lateral raise|front raise|fly|curl|tricep|extension|straight-arm/.test(n)) f = 0.3;
    if (/leg curl|hamstring curl/.test(n)) f = 0.4;
    let kg = bw * f;
    const age = Number(p.age);
    if (age > 35) kg *= 1 - Math.min(0.15, (age - 35) * 0.005);
    const h = Number(p.heightCm);
    if (h > 0) { const bmi = bw / Math.pow(h / 100, 2); if (bmi < 20) kg *= 0.9; else if (bmi > 30) kg *= 0.95; }
    if (p.sex === "female") kg *= 0.92;
    if (/rear delt|lateral raise|front raise/.test(n)) kg = Math.min(kg, 12);
    if (n.indexOf("curl") >= 0) kg = Math.min(kg, 20);
    if (/tricep|extension/.test(n)) kg = Math.min(kg, 25);
    if (/straight-arm|rope pulldown/.test(n)) kg = Math.min(kg, 35);
    if (n.indexOf("fly") >= 0) kg = Math.min(kg, 30);
    return kg;
  }

  /*
   o = { p, logs, week, day, item, setIndex, equip, planFor, kindFor, oneRM, profile, imperial, isDone }
   returns { kg, why } or null
  */
  function suggest(o) {
    const it = o.item, name = it.exercise, equip = o.equip;
    if (o.kindFor(name) !== "strength") return null;
    if (!equip || equip === "BW" || equip === "BND" || isCoreOrBW(name) || isSuperset(name)) return null;
    const target = o.targetReps(it.reps);
    const byDay = o.logs[o.p.id] || {};
    const find = (lg, w, d) => {
      const plan = lg.plan || o.planFor(o.p, w, d);
      const x = (plan.items || []).find((y) => y.exercise === name);
      return x && lg.items[x.id] ? { x: x, il: lg.items[x.id] } : null;
    };

    // Rule 1: same set, same day, last week
    if (o.week >= 2) {
      const lg = byDay[(o.week - 1) + "-" + o.day];
      if (lg && !lg.dnc) {
        const f = find(lg, o.week - 1, o.day);
        const s = f && !f.il.dnc ? f.il.sets[o.setIndex] : null;
        const leq = f ? (f.il.equipment || f.x.equipment || null) : null;
        if (s && o.isDone(s) && s.kg > 0 && leq === equip) {
          const lastTarget = o.targetReps(f.x.reps);
          if (s.reps >= lastTarget) return { kg: roundKg(s.kg + stepKg(equip, o.imperial), equip, o.imperial), why: "up", from: s };
          return { kg: s.kg, why: "repeat", from: s };
        }
      }
    }

    // Rule 2: Week 1, the most recent weight logged for this exercise in this programme
    if (o.week === 1) {
      let best = null;
      Object.keys(byDay).forEach((k) => {
        const [w, d] = k.split("-").map(Number);
        if (w === o.week && d === o.day) return;
        const lg = byDay[k];
        const f = lg && find(lg, w, d);
        if (!f || (f.il.equipment || f.x.equipment) !== equip) return;
        const t = lg.lastAt || lg.completedAt || 0;
        const sets = f.il.sets.filter((s) => o.isDone(s) && s.kg > 0);
        if (sets.length && (!best || t > best.t)) best = { t: t, kg: sets[sets.length - 1].kg };
      });
      if (best) return { kg: best.kg, why: "recent" };


      // Reused programme: pick up from where the last run finished, with the same rule as week to week
      const prev = o.prevRun;
      if (prev && prev.p) {
        const pd = prev.logs[prev.p.id] || {};
        for (let w = prev.p.weekCount; w >= 1; w--) {
          const lg = pd[w + "-" + o.day];
          if (!lg || lg.dnc) continue;
          const plan = lg.plan || o.planFor(prev.p, w, o.day);
          const x = (plan.items || []).find((y) => y.exercise === name);
          const il = x && lg.items[x.id];
          if (!il || il.dnc) continue;
          const s = il.sets[o.setIndex];
          if (!(s && o.isDone(s) && s.kg > 0) || (il.equipment || x.equipment || null) !== equip) continue;
          return s.reps >= o.targetReps(x.reps)
            ? { kg: roundKg(s.kg + stepKg(equip, o.imperial), equip, o.imperial), why: "up-prev", from: s }
            : { kg: s.kg, why: "repeat-prev", from: s };
        }
      }
    }

    // Rule 2b (6.7.0): Week 1 of a program made from typed text can give its own starting weight ("Bench press 3x10 60kg")
    if (o.week === 1 && it.kg > 0 && (it.equipment || null) === equip) return { kg: roundKg(it.kg, equip, o.imperial), why: "plan" };

    // Rule 3a: learned from last week's two best sets (by estimated 1RM)
    if (o.week >= 2) {
      const e = [];
      for (let d = 0; d < o.p.dayCount; d++) {
        const lg = byDay[(o.week - 1) + "-" + d];
        if (!lg || lg.dnc) continue;
        const f = find(lg, o.week - 1, d);
        if (!f || f.il.dnc || (f.il.equipment || f.x.equipment) !== equip) continue;
        f.il.sets.forEach((s) => { if (o.isDone(s) && s.kg > 0) e.push(epley(s.kg, s.reps)); });
      }
      if (e.length) {
        e.sort((a, b) => b - a);
        const avg = e.length > 1 ? (e[0] + e[1]) / 2 : e[0];
        return { kg: roundKg(avg * share(target), equip, o.imperial), why: "learned" };
      }
    }

    // Rule 3b: the 1RM test
    const lift = liftFor(name);
    const rm = lift && o.oneRM && o.oneRM[lift];
    if (rm && rm.kg > 0) return { kg: roundKg(rm.kg * share(target) * equipFactor(name, equip), equip, o.imperial), why: "1rm", lift: lift };

    // Rule 3c: the profile
    const pk = fromProfile(name, o.profile);
    if (pk) return { kg: roundKg(pk * equipFactor(name, equip), equip, o.imperial), why: "profile" };
    return null;
  }

  /* TrackMate 5's 1RM results ({ bench_press: 95, ... } in kg) in TrackMate 6's shape */
  function fromTm5(raw, equip, at) {
    const out = {};
    Object.keys(raw || {}).forEach((k) => {
      const key = TM5_KEYS[k], kg = Number(raw[k]);
      if (key && kg > 0) out[key] = { kg: Math.round(kg * 10) / 10, equip: (equip && equip[k]) || "BB", at: at || null, from: "TrackMate 5" };
    });
    return out;
  }

  const api = { suggest, epley, share, liftFor, roundKg, stepKg, fromProfile, equipFactor, fromTm5, LIFTS, EQUIP_FACTOR, KG_PER_LB };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.TMSuggest = api;
})(typeof window !== "undefined" ? window : globalThis);
