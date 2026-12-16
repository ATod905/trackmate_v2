/*
 TrackMate © 2026 Aleks Todorovic. All rights reserved.

 TrackMate 6: bring TrackMate 5 data across.
 Input: the file TrackMate 5 (5.8.0 or later) makes with Settings › Move to TrackMate 6
 ({ kind: "tm5-export" }). Output: programmes, logged workouts, profile and settings in
 TrackMate 6's own shape, plus a report of what came across.

 Pure: it reads the export and returns new objects. It never touches TrackMate 5's data.
*/
(function (root) {
  "use strict";

  const KG_PER_LB = 0.45359237;
  const EQUIP = { DB: "DB", BB: "BB", KB: "KB", MB: "MB", BND: "BND", BD: "BND", BW: "BW", MC: "MCH", MCH: "MCH", CBL: "CBL", CB: "CBL" };
  const CATEGORIES = ["Chest", "Back", "Shoulders", "Arms", "Legs", "Core", "Cardio", "Mobility", "Yoga"];

  function num(v) {
    if (v === null || v === undefined) return null;
    const n = parseFloat(String(v).replace(",", "."));
    return Number.isFinite(n) ? n : null;
  }

  /* "4 x 8-12" → "8-12", "3 x 8/leg" → "8", "Max" → "Max", targetReps as a fallback */
  function repsFrom(ex, cleanReps) {
    const p = String(ex.prescription || "").replace(/[–—]/g, "-");
    if (/max/i.test(p) || (/_{2,}/.test(p) && !/\d/.test(p))) return "Max";      // P90X "Reps: ____" shows as Max
    const after = (p.match(/x\s*(.+)$/i) || [null, p])[1];
    const m = after.match(/(\d{1,3})\s*(?:-\s*(\d{1,3}))?/);
    if (m) {
      const r = cleanReps(m[2] ? m[1] + "-" + m[2] : m[1]);
      if (r) return r;
    }
    if (ex.targetReps != null) { const r = cleanReps(String(ex.targetReps)); if (r) return r; }
    return null;
  }
  /* Sets, unit and sides from the written prescription, for when TrackMate 5 gives no set count:
     "3 x 12 each side" → 3 sets, per side; "2-3 x 12-15" → 3 sets; "45 sec" → 1 set; "2 x 15 steps" → steps.
     Distances become steps, because nobody measures metres in a gym: one loaded step is about 0.73 m. */
  const M_PER_STEP = 0.73;
  function doseFrom(ex, name) {
    const p = String(ex.prescription || "").replace(/[–—]/g, "-");
    const out = { sets: null, unit: "reps", perSide: false, reps: null };
    const sx = p.match(/^\s*(\d{1,2})(?:\s*-\s*(\d{1,2}))?\s*(?:x|×|sets?\b)/i);
    if (sx) out.sets = Number(sx[2] || sx[1]);                       // a range of sets: the higher number
    else if (/\d\s*(?:sec|s\b|reps?\b|steps?\b)/i.test(p)) out.sets = 1;   // "45 sec", "12 reps": one set
    if (/steps?\b/i.test(p)) out.unit = "steps";
    const metres = p.match(/(\d{1,3})(?:\s*-\s*(\d{1,3}))?\s*m\b/i);
    if (metres) {
      const st = (m) => Math.max(5, Math.round(Number(m) / M_PER_STEP / 5) * 5);
      out.unit = "steps";
      out.reps = metres[2] ? st(metres[1]) + "-" + st(metres[2]) : String(st(metres[1]));
    }
    const pair = /\+|superset/i.test(name || "");                     // "4 x 15 each" on a superset means each exercise
    if (/(?:\/|\bper\s+|\beach\s+)(?:side|leg|arm)\b/i.test(p) || (!pair && /\beach\s*$/i.test(p))) out.perSide = true;
    if (/^\s*\d{1,2}(?:\s*-\s*\d{1,2})?\s*sets?\s*$/i.test(p)) out.noReps = true;   // "2-3 sets": reps not given
    return out;
  }
  function minutesFrom(ex) {
    const m = String(ex.prescription || "").match(/(\d{1,3})\s*min/i);
    return m ? Number(m[1]) : null;
  }
  function cleanNote(text) {
    return String(text || "").replace(/\s*\n\s*/g, " · ").replace(/\s+/g, " ").trim().slice(0, 300);
  }

  /*
   ctx: {
     M: the TrackMate 6 model, L: the log helpers,
     lookup(name) → library entry or null, oldNames: { old: new },
     existing: the programmes already in TrackMate 6 (to avoid doubles), now: timestamp
   }
  */
  function convert(exp, ctx) {
    if (!exp || exp.app !== "TrackMate" || exp.kind !== "tm5-export") throw new Error("not-tm5");
    const M = ctx.M, L = ctx.L;
    const imperial = exp.profile && exp.profile.units === "imperial";
    const report = { programmes: [], skipped: [], renamed: 0, newExercises: [], dncDays: 0, completed: 0, logged: 0 };
    const customs = new Map();
    const renamed = new Set();
    const programmes = [], logs = {};
    let activeId = null;

    /* TrackMate 5 kept kg to one decimal, so 135 lb came back as 134.9. That is never more than
       0.11 lb out, so the nearest half pound is exactly what was typed (135, 52.5). */
    const kgOf = (v) => {
      const kg = num(v);
      if (kg == null || kg <= 0) return null;
      return imperial ? (Math.round((kg / KG_PER_LB) * 2) / 2) * KG_PER_LB : Math.round(kg * 100) / 100;
    };

    const nameFor = (oldName, ex) => {
      let name = ctx.oldNames[oldName] || oldName;
      let meta = ctx.lookup(name);
      if (!meta) {
        // A different capital letter or spacing
        const alt = ctx.lookup(name.replace(/\s+/g, " ").trim(), true);
        if (alt) { meta = alt; name = alt.name; }
      }
      if (name !== oldName) renamed.add(oldName);
      if (!meta) {
        // Not in the library: keep it as the person's own exercise
        if (!customs.has(name)) {
          const type = ex.cardio === "yoga" || ex.cardio === "single" ? "session" : ex.cardio ? "cardio" : "strength";
          const cat = CATEGORIES.indexOf(ex.category) >= 0 ? ex.category : type === "strength" ? "Core" : ex.cardio === "yoga" ? "Yoga" : "Cardio";
          customs.set(name, { name: name, category: cat, equipment: EQUIP[ex.equipment] || null, type: type, muscles: "", howTo: "Brought across from TrackMate 5.", custom: true });
          report.newExercises.push(name);
        }
        meta = customs.get(name);
      }
      return { name: name, meta: meta };
    };

    /* Equipment: a custom programme keeps what was chosen in the builder; built-in programmes use
       TrackMate 6's (corrected) library. A workout keeps the equipment only if it was changed. */
    let custom = false;
    const planEquip = (ex, meta) => (custom && EQUIP[ex.planEquipment]) || meta.equipment || EQUIP[ex.planEquipment] || null;
    const chosenEquip = (ex) => ex.equipment && ex.equipment !== ex.equipmentDefault ? EQUIP[ex.equipment] || null : null;

    const itemFor = (ex) => {
      const { name, meta } = nameFor(ex.name, ex);
      const it = M.newItem(name, meta, ex.setCount);
      const kind = L.kindOf(meta);
      const dose = doseFrom(ex, ex.name);
      if (kind === "cardio") it.durationMin = minutesFrom(ex) || it.durationMin;
      else it.reps = dose.reps || (dose.noReps ? null : repsFrom(ex, M.cleanReps)) || it.reps;
      it.sets = kind === "cardio" ? 1 : M.clamp(ex.setCount || dose.sets || it.sets, 1, M.MAX_SETS);      // cardio is one entry
      if (kind === "strength" && dose.unit === "steps") it.unit = "steps";
      if (kind !== "cardio" && dose.perSide) it.perSide = true;
      it.equipment = planEquip(ex, meta);
      it.note = cleanNote(ex.notes);
      return { it: it, kind: kind };
    };

    const setFor = (s, kind) => {
      if (!s || typeof s !== "object") return null;
      if (kind === "cardio") {
        const min = num(s.t);
        return min > 0 ? { min: min, intensity: num(s.inten), incline: num(s.inc) } : null;
      }
      if (kind === "timed") {
        const sec = num(s.r) || (num(s.t) ? num(s.t) * 60 : null);
        return sec > 0 ? { sec: Math.round(sec) } : null;
      }
      const reps = num(s.r);
      if (!(reps > 0)) return null;
      const out = { kg: kgOf(s.w), reps: Math.round(reps) };
      if (s.ss === true) out.ss = true;              // superset marker, kept for 6.3.0
      return out;
    };

    const existingNames = new Set((ctx.existing || []).map((p) => p.name.toLowerCase()));
    const already = (s) => (ctx.existing || []).find((p) => p.importedFrom && p.importedFrom.app === "TrackMate 5" && p.importedFrom.series === s.name);

    /* TrackMate 5 lays Classic P90X out as 8 slots, with Ab Ripper X on its own after days 1, 3 and 5.
       TrackMate 6 joins each Ab Ripper to the workout before it (5 days, like the built-in), logs included. */
    const isAbs = (d) => /^abs?$/i.test(String(d.theme || d.title || "").trim());
    function foldAbRipper(list) {
      list = Array.isArray(list) ? list : [];
      if (!list.some(isAbs)) return list;
      const out = [];
      const weeks = Array.from(new Set(list.map((d) => d.week))).sort((x, y) => x - y);
      weeks.forEach((w) => {
        const wk = list.filter((d) => d.week === w).sort((x, y) => x.day - y.day);
        const kept = [];
        wk.forEach((d) => {
          const prev = kept[kept.length - 1];
          if (isAbs(d) && prev) {
            prev.exercises = prev.exercises.concat(d.exercises.map((e) => Object.assign({}, e, { notes: ("Ab Ripper X. " + (e.notes || "")).trim() })));
            if (!/ab ripper/i.test(prev.theme || "")) prev.theme = String(prev.theme || prev.title || "").trim() + " + AB RIPPER";
            const times = (k) => [prev[k], d[k]].filter((t) => t != null);
            if (times("startedAt").length) prev.startedAt = Math.min.apply(null, times("startedAt"));
            if (times("endedAt").length) prev.endedAt = Math.max.apply(null, times("endedAt"));
            if (prev.completed && d.completed) {
              prev.completedAt = Math.max(prev.completedAt || 0, d.completedAt || 0) || prev.completedAt;
              if (prev.durationSec != null && d.durationSec != null) prev.durationSec += d.durationSec;
            }
          } else kept.push(Object.assign({}, d, { exercises: d.exercises.slice() }));
        });
        kept.forEach((d, i) => out.push(Object.assign(d, { day: i })));
      });
      return out;
    }

    (exp.series || []).forEach((s) => {
      const prev = already(s);
      if (prev) { report.skipped.push({ name: s.name, as: prev.name }); return; }
      custom = !!s.custom;
      const days = custom ? (Array.isArray(s.days) ? s.days : []) : foldAbRipper(s.days);
      const hasData = (d) => d.completed || d.dnc || d.exercises.some((e) => e.dnc || (e.sets || []).some(Boolean));
      let dayCount = 0;
      days.forEach((d) => { if (d.exercises.length || hasData(d)) dayCount = Math.max(dayCount, d.day + 1); });
      if (!dayCount) { report.skipped.push({ name: s.name, empty: true }); return; }
      const weekCount = M.clamp(s.weeks || 6, 1, M.MAX_WEEKS);
      dayCount = Math.min(dayCount, M.MAX_DAYS);

      let name = (s.name || "TrackMate 5 program").trim();
      if (existingNames.has(name.toLowerCase())) name = name + " (TrackMate 5)";
      existingNames.add(name.toLowerCase());
      const p = M.createProgramme(name, weekCount, dayCount);
      p.source = "tm5";
      p.importedFrom = { app: "TrackMate 5", series: s.name, exportedAt: exp.exportedAt || null };
      const byKey = {};
      days.forEach((d) => { if (d.week <= weekCount && d.day < dayCount) byKey[d.week + "-" + d.day] = d; });

      const titleOf = (d) => {
        const t = String((d && (d.theme || d.title)) || "").trim();
        return t && !/^day\s*\d+$/i.test(t) ? (t.charAt(0) + t.slice(1).toLowerCase()).replace(/ab ripper/, "Ab Ripper") : null;
      };

      /* Each day's main plan is the one most weeks used (a one-off change in Week 1 stays a one-off).
         Weeks with the same exercises share its items (and ids); the rest become changed weeks. */
      const built = {};     // "w-d" -> [{ it, kind }]
      for (let d = 0; d < dayCount; d++) {
        const plans = {};
        for (let w = 1; w <= weekCount; w++) {
          const src = byKey[w + "-" + d];
          built[w + "-" + d] = src ? src.exercises.map(itemFor) : [];
          plans[w] = { title: titleOf(src) || p.days[d].title, items: built[w + "-" + d].map((x) => x.it) };
        }
        const groups = [];
        for (let w = 1; w <= weekCount; w++) {
          const g = groups.find((x) => M.samePlan(plans[x[0]], plans[w]));
          if (g) g.push(w); else groups.push([w]);
        }
        const main = groups.reduce((best, g) => (g.length > best.length ? g : best), groups[0]);
        const baseW = main[0];
        p.days[d] = plans[baseW];
        for (let w = 1; w <= weekCount; w++) {
          const k = w + "-" + d;
          if (main.indexOf(w) >= 0) {
            if (w !== baseW) built[k] = built[k].map((x, i) => ({ it: built[baseW + "-" + d][i].it, kind: x.kind }));
          } else {
            p.overrides[k] = plans[w];
          }
        }
      }

      // Logged workouts
      const pl = {};
      let completed = 0, logged = 0, first = null;
      Object.keys(byKey).forEach((k) => {
        const d = byKey[k];
        const items = built[k] || [];
        const log = { startedAt: null, lastAt: null, completedAt: null, durationSec: null, plan: null, items: {} };
        let any = false;
        d.exercises.forEach((ex, i) => {
          const x = items[i];
          if (!x) return;
          let sets = (ex.sets || []).map((st) => setFor(st, x.kind));
          if (x.kind === "cardio") {
            // TrackMate 5 rounds become one entry: minutes added up, incline and effort averaged
            const got = sets.filter(Boolean);
            const avg = (k) => { const v = got.map((g) => g[k]).filter((n) => n != null); return v.length ? Math.round(v.reduce((a, b) => a + b, 0) / v.length * 10) / 10 : null; };
            sets = [got.length ? { min: got.reduce((a, g) => a + g.min, 0), intensity: avg("intensity") != null ? Math.round(avg("intensity")) : null, incline: avg("incline") } : null];
          }
          const il = { equipment: chosenEquip(ex) || x.it.equipment || null, sets: sets };
          if (ex.dnc) il.dnc = true;
          if (sets.some(Boolean) || ex.dnc) any = true;
          log.items[x.it.id] = il;
        });
        if (!any && !d.completed && !d.dnc) return;
        const plan = { title: (p.overrides[k] || p.days[d.day]).title, items: items.map((x) => x.it) };
        log.startedAt = d.startedAt || d.completedAt || d.dncAt || null;
        log.lastAt = d.endedAt || d.completedAt || d.dncAt || d.startedAt || null;
        if (d.completed) {
          log.plan = M.clone(plan);
          log.completedAt = d.completedAt;
          log.durationSec = d.durationSec != null ? Math.round(d.durationSec)
            : d.endedAt && d.startedAt && d.endedAt > d.startedAt ? Math.round((d.endedAt - d.startedAt) / 1000) : null;
          completed++;
        }
        if (d.dnc) { log.dnc = true; log.dncAt = d.dncAt || null; log.dncFrom = "tm5"; report.dncDays++; }
        if (any) logged++;
        const t = log.startedAt || log.lastAt;
        if (t && (first == null || t < first)) first = t;
        pl[k] = log;
      });

      p.createdAt = s.createdAt || first || ctx.now;
      p.updatedAt = ctx.now;
      programmes.push(p);
      if (Object.keys(pl).length) logs[p.id] = pl;
      if (s.name === exp.activeSeries) activeId = p.id;
      report.completed += completed;
      report.logged += logged;
      report.programmes.push({ id: p.id, name: p.name, from: s.name, weeks: weekCount, days: dayCount, completed: completed, logged: logged });
    });

    // Profile and settings
    const pr = exp.profile || {};
    let profile = null;
    if (pr && (pr.name || pr.height || pr.weight)) {
      let h = num(pr.height), w = num(pr.weight);
      const heightCm = h ? (imperial && h < 100 ? h * 2.54 : h) : null;     // imperial profiles keep inches
      const weightKg = w ? (imperial ? w * KG_PER_LB : w) : null;
      profile = {
        name: String(pr.name || "").slice(0, 40),
        sex: pr.sex === "male" || pr.sex === "female" ? pr.sex : "",
        heightCm: heightCm ? Math.round(heightCm * 10) / 10 : null,
        weightKg: weightKg ? Math.round(weightKg * 10) / 10 : null,
        age: Number.isInteger(pr.age) ? pr.age : (num(pr.age) ? Math.round(num(pr.age)) : null)
      };
    }
    const prefs = exp.prefs || {};
    const settings = {
      units: imperial ? "imperial" : "metric",
      heightUnit: imperial ? "ftin" : "cm",
      theme: prefs.theme === "invert" ? "dark" : "light",
      continueMode: prefs.continueMode === "resume" ? "resume" : "next",
      suggested: prefs.suggestedWeightsEnabled === true
    };

    // TrackMate 5's "Name (Copy)" series were reuses: link them so Week 1 can pick up from the original
    programmes.forEach((p) => {
      const m = /^(.*)\s+\(Copy\)$/.exec(p.importedFrom.series);
      const src = m && programmes.find((q) => q.importedFrom.series === m[1]);
      if (src) p.reusedFrom = src.id;
    });
    report.renamed = renamed.size;
    return {
      programmes: programmes, logs: logs, activeId: activeId, customExercises: Array.from(customs.values()),
      profile: profile, settings: settings, oneRM: { oneRM: exp.oneRM || null, oneRMEquip: exp.oneRMEquip || null },
      exportedAt: exp.exportedAt || null, report: report
    };
  }

  /* A quick look at what a file holds, for the preview before importing. */
  function summary(exp) {
    const series = (exp.series || []).map((s) => ({
      name: s.name,
      completed: (s.days || []).filter((d) => d.completed).length,
      last: (s.days || []).reduce((m, d) => Math.max(m, d.completedAt || 0), 0) || null,
      active: s.name === exp.activeSeries
    }));
    return { exportedAt: exp.exportedAt || null, name: exp.profile && exp.profile.name || "", series: series,
      completed: series.reduce((n, s) => n + s.completed, 0) };
  }

  const api = { convert, summary, repsFrom, doseFrom, KG_PER_LB };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.TMImport5 = api;
})(typeof window !== "undefined" ? window : globalThis);
