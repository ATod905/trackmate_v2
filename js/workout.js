/*
 TrackMate © 2026 Aleks Todorovic. All rights reserved.

 TrackMate 6: how a logged workout is stored.
 logs[programmeId]["week-day"] = {
   startedAt     when the first set was logged (the workout timer starts here)
   lastAt        when the last set was logged
   completedAt   set when "Complete Workout" is tapped; null while it's open
   durationSec   how long the workout took, worked out when it's first completed
   plan          a frozen copy of the day's exercises, taken when it's completed, so later
                 programme edits never change what you already did
   items         { [exercise item id]: { equipment, sets: [ {kg, reps} | {min, intensity, incline} | {sec} | null ] } }
 }
 Weights are always stored in kg.
*/
(function (root) {
  "use strict";

  function key(week, day) { return week + "-" + day; }
  function clone(v) { return JSON.parse(JSON.stringify(v)); }

  /* strength: weight × reps · cardio: minutes · timed: seconds (stretches, holds) */
  function kindOf(meta) {
    const t = meta && meta.type;
    if (t === "cardio" || t === "session") return "cardio";
    if (t === "mobility") return "timed";
    return "strength";
  }

  /* Cardio and yoga are always one entry; everything else has its planned sets */
  function setsOf(it, kind) { return kind === "cardio" ? 1 : Number(it.sets) || 1; }

  function isDone(set, kind) {
    if (!set) return false;
    if (kind === "cardio") return set.min > 0;
    if (kind === "timed") return set.sec > 0;
    return set.reps > 0;
  }

  function getLog(logs, pid, week, day) {
    return (logs[pid] || {})[key(week, day)] || null;
  }

  function ensureLog(logs, pid, week, day) {
    logs[pid] = logs[pid] || {};
    const k = key(week, day);
    if (!logs[pid][k]) logs[pid][k] = { startedAt: null, lastAt: null, completedAt: null, durationSec: null, plan: null, items: {} };
    return logs[pid][k];
  }

  function itemLog(log, id) {
    log.items[id] = log.items[id] || { equipment: null, sets: [] };
    return log.items[id];
  }

  /* Save one set (or clear it with value null). The timer starts with the first set. */
  function setSet(log, id, index, value, now) {
    const il = itemLog(log, id);
    while (il.sets.length <= index) il.sets.push(null);
    il.sets[index] = value ? clone(value) : null;
    if (value) {
      if (log.startedAt == null) log.startedAt = now;
      log.lastAt = now;
    }
    return log;
  }

  function hasAnything(log) {
    if (!log) return false;
    return Object.keys(log.items).some((id) => (log.items[id].sets || []).some(Boolean));
  }

  /* Totals for the footer: sets done out of total, reps, volume (kg) and cardio minutes. */
  /* Totals for the footer. Exercises marked Did Not Complete don't count; dumbbells count both hands. */
  function totals(plan, log, kindFor) {
    const t = { setsTotal: 0, setsDone: 0, reps: 0, volumeKg: 0, minutes: 0, supersets: 0, hasStrength: false, hasCardio: false };
    (plan.items || []).forEach((it) => {
      const kind = kindFor(it.exercise);
      if (kind === "strength") t.hasStrength = true;
      if (kind === "cardio") t.hasCardio = true;
      const il = log && log.items[it.id];
      if (il && il.dnc) return;
      const n = setsOf(it, kind);
      const hands = ((il && il.equipment) || it.equipment) === "DB" ? 2 : 1;
      t.setsTotal += n;
      for (let i = 0; i < n; i++) {
        const s = il && il.sets[i];
        if (!isDone(s, kind)) continue;
        t.setsDone += 1;
        if (kind === "strength") {
          // steps aren't reps, and a carry's load × steps isn't lifting volume; "each side" is done twice
          if (it.unit !== "steps") { const sides = it.perSide ? 2 : 1; t.reps += s.reps * sides; t.volumeKg += (s.kg || 0) * s.reps * hands * sides; }
          if (s.ss) t.supersets += 1;
        }
        if (kind === "cardio") t.minutes += s.min;
      }
    });
    return t;
  }

  /* Seconds since the first set (live), or the saved duration once completed. */
  function elapsedSec(log, now) {
    if (!log || log.startedAt == null) return 0;
    if (log.completedAt && log.durationSec != null) return log.durationSec;
    return Math.max(0, Math.round(((log.completedAt || now) - log.startedAt) / 1000));
  }

  /* If a workout was left open for hours (logged one day, finished the next), the time
     between the first and last set is used instead, plus two minutes for the last set. */
  function finishDuration(log, now) {
    if (log.startedAt == null) return null;
    let s = (now - log.startedAt) / 1000;
    if (s > 4 * 3600 && log.lastAt) s = (log.lastAt - log.startedAt) / 1000 + 120;
    return Math.max(0, Math.round(s));
  }

  function complete(log, plan, now) {
    if (!log.plan) log.plan = clone(plan);
    if (log.durationSec == null) log.durationSec = finishDuration(log, now);
    log.completedAt = now;
    return log;
  }

  function unlock(log) {
    log.completedAt = null;    // the frozen plan and the duration stay
    return log;
  }

  /*
   The last time this exercise was done on this day of the programme: the nearest earlier
   week that logged it. Returns { week, sets, equipment } or null.
  */
  function lastTime(p, logs, week, day, exercise, kind, planFor) {
    for (let w = week - 1; w >= 1; w--) {
      const lg = getLog(logs, p.id, w, day);
      if (!lg) continue;
      const plan = lg.plan || planFor(p, w, day);
      const it = (plan.items || []).find((x) => x.exercise === exercise);
      if (!it || !lg.items[it.id]) continue;
      const sets = (lg.items[it.id].sets || []).slice(0, setsOf(it, kind));
      if (sets.some((s) => isDone(s, kind))) return { week: w, sets: sets, equipment: lg.items[it.id].equipment || it.equipment || null };
    }
    return null;
  }

  function completedCount(logs) {
    let n = 0;
    Object.values(logs || {}).forEach((byDay) => Object.values(byDay || {}).forEach((lg) => { if (lg && lg.completedAt) n++; }));
    return n;
  }

  function lastCompletedAt(logs) {
    let t = 0;
    Object.values(logs || {}).forEach((byDay) => Object.values(byDay || {}).forEach((lg) => { if (lg && lg.completedAt > t) t = lg.completedAt; }));
    return t || null;
  }

  /* ---------- Past Workouts ---------- */
  function each(p, logs, fn) {
    const byDay = logs[p.id] || {};
    Object.keys(byDay).forEach((k) => {
      const [w, d] = k.split("-").map(Number);
      const lg = byDay[k];
      if (lg) fn(w, d, lg);
    });
  }

  /* One run through a programme: when it started, how many workouts were completed, when the last one was. */
  function seriesInfo(p, logs) {
    const info = { completed: 0, started: null, last: null, active: false };
    each(p, logs, (w, d, lg) => {
      const first = lg.startedAt != null ? lg.startedAt : lg.completedAt;
      if (first != null && (info.started == null || first < info.started)) info.started = first;
      if (lg.completedAt) { info.completed++; if (lg.completedAt > info.last) info.last = lg.completedAt; }
      if (lg.completedAt || hasAnything(lg)) info.active = true;
      const touched = lg.completedAt || lg.lastAt;
      if (touched && touched > (info.touched || 0)) info.touched = touched;
    });
    return info;
  }

  /* Every logged or completed workout in a programme, newest first. */
  function workoutsOf(p, logs, planFor, kindFor) {
    const out = [];
    each(p, logs, (w, d, lg) => {
      if (!lg.completedAt && !lg.dnc && !hasAnything(lg)) return;
      const plan = lg.plan || planFor(p, w, d);
      out.push({ week: w, day: d, title: plan.title, when: lg.completedAt || lg.lastAt || lg.startedAt || lg.dncAt, completed: Boolean(lg.completedAt), dnc: Boolean(lg.dnc && !lg.completedAt),
        durationSec: lg.durationSec, sets: totals(plan, lg, kindFor).setsDone });
    });
    return out.sort((a, b) => (b.when || 0) - (a.when || 0) || b.week - a.week || b.day - a.day);
  }

  /* Weight exercises logged in a programme, most sets first. */
  function exercisesLogged(p, logs, planFor, kindFor) {
    const count = {};
    each(p, logs, (w, d, lg) => {
      const plan = lg.plan || planFor(p, w, d);
      (plan.items || []).forEach((it) => {
        if (kindFor(it.exercise) !== "strength" || !lg.items[it.id]) return;
        const n = lg.items[it.id].sets.slice(0, it.sets).filter((s) => isDone(s, "strength")).length;
        if (n) count[it.exercise] = (count[it.exercise] || 0) + n;
      });
    });
    return Object.keys(count).sort((a, b) => count[b] - count[a] || a.localeCompare(b)).map((name) => ({ name: name, sets: count[name] }));
  }

  /*
   The progress chart: the best set of an exercise in each week of a programme.
   Heaviest weight if any set had a weight, otherwise most reps (bodyweight).
  */
  function progress(p, logs, exercise, planFor) {
    const sets = [];
    each(p, logs, (w, d, lg) => {
      const plan = lg.plan || planFor(p, w, d);
      (plan.items || []).forEach((it) => {
        if (it.exercise !== exercise || !lg.items[it.id]) return;
        lg.items[it.id].sets.slice(0, it.sets).forEach((s) => {
          if (isDone(s, "strength")) sets.push({ week: w, kg: s.kg, reps: s.reps, when: lg.completedAt || lg.lastAt });
        });
      });
    });
    const mode = sets.some((s) => s.kg > 0) ? "kg" : "reps";
    const best = {};
    sets.forEach((s) => {
      if (mode === "kg" && !(s.kg > 0)) return;
      const b = best[s.week];
      const better = !b || (mode === "kg" ? s.kg > b.kg || (s.kg === b.kg && s.reps > b.reps) : s.reps > b.reps);
      if (better) best[s.week] = s;
    });
    const points = Object.keys(best).map(Number).sort((a, b) => a - b).map((w) => best[w]);
    return { mode: mode, points: points };
  }

  /*
   Personal bests for the workout just finished, compared with every other workout logged
   (all programs), for the same exercise on the same equipment (dumbbells per hand aren't
   compared with a barbell). Nothing counts the first time an exercise is done.
   - Weights: heaviest set ever; otherwise more reps than ever at that weight or heavier.
   - Bodyweight: most reps ever (against earlier bodyweight sets).
   - Steps (carries) only count for weight; holds, stretches and cardio aren't included.
   One best per exercise, in the order of the day.
  */
  function bests(programmes, logs, cur, planFor, kindFor) {
    const EPS = 1e-6, prev = {};
    const tag = (ex, eq) => ex + "|" + (eq || "");
    Object.keys(logs || {}).forEach((pid) => {
      const p = programmes && programmes[pid];
      Object.keys(logs[pid] || {}).forEach((k) => {
        const lg = logs[pid][k];
        if (!lg || (pid === cur.pid && k === key(cur.week, cur.day))) return;
        const [w, d] = k.split("-").map(Number);
        let plan = lg.plan;
        if (!plan) { if (!p) return; try { plan = planFor(p, w, d); } catch (e) { return; } }
        (plan.items || []).forEach((it) => {
          const il = lg.items && lg.items[it.id];
          if (!il || il.dnc || kindFor(it.exercise) !== "strength") return;
          const t = tag(it.exercise, il.equipment || it.equipment);
          (il.sets || []).slice(0, setsOf(it, "strength")).forEach((s) => {
            if (isDone(s, "strength")) (prev[t] = prev[t] || []).push({ kg: s.kg || 0, reps: s.reps });
          });
        });
      });
    });
    const out = [];
    (cur.plan.items || []).forEach((it) => {
      const il = cur.log && cur.log.items[it.id];
      if (!il || il.dnc || kindFor(it.exercise) !== "strength") return;
      const eq = il.equipment || it.equipment || null;
      const today = (il.sets || []).slice(0, setsOf(it, "strength")).filter((s) => isDone(s, "strength")).map((s) => ({ kg: s.kg || 0, reps: s.reps }));
      const before = prev[tag(it.exercise, eq)];
      if (!today.length || !before || !before.length) return;
      const steps = it.unit === "steps";
      const base = { exercise: it.exercise, equipment: eq, item: it };
      if (today.some((s) => s.kg > 0)) {
        const top = today.reduce((b, s) => (s.kg > b.kg + EPS || (Math.abs(s.kg - b.kg) < EPS && s.reps > b.reps) ? s : b));
        const maxKg = Math.max.apply(null, before.map((s) => s.kg));
        if (top.kg > maxKg + EPS) { out.push(Object.assign(base, { type: "heaviest", kg: top.kg, reps: top.reps, prevKg: maxKg })); return; }
        if (steps) return;
        const byKg = today.filter((s) => s.kg > 0).sort((x, y) => y.kg - x.kg || y.reps - x.reps);
        for (const s of byKg) {
          const atOrAbove = before.filter((b) => b.kg >= s.kg - EPS);
          if (!atOrAbove.length) continue;
          const was = Math.max.apply(null, atOrAbove.map((b) => b.reps));
          if (s.reps > was) { out.push(Object.assign(base, { type: "reps", kg: s.kg, reps: s.reps, prevReps: was })); return; }
        }
      } else {
        if (steps) return;
        const bw = before.filter((b) => !(b.kg > 0));
        if (!bw.length) return;
        const reps = Math.max.apply(null, today.map((s) => s.reps)), was = Math.max.apply(null, bw.map((b) => b.reps));
        if (reps > was) out.push(Object.assign(base, { type: "reps", kg: 0, reps: reps, prevReps: was }));
      }
    });
    return out;
  }

  /*
   6.6.5: every logged set as spreadsheet rows (one row per set), oldest workout first, for
   Settings › Export workouts. Weights in the person's own units. Exercises marked Did Not
   Complete and whole days marked Did Not Complete get a row saying so.
  */
  const EXPORT_HEAD = ["Date", "Program", "Week", "Day", "Workout", "Exercise", "Equipment", "Set", "Weight", "Unit", "Reps", "Counted in",
    "Each side", "Superset", "Minutes", "Seconds", "Incline %", "Effort", "Workout status", "Note"];
  function exportRows(programmes, logs, planFor, kindFor, opt) {
    const lb = opt && opt.lb, eqName = (opt && opt.equipName) || ((c) => c || "");
    const two = (x) => String(x).padStart(2, "0");
    const day = (ts) => { const d = new Date(ts); return d.getFullYear() + "-" + two(d.getMonth() + 1) + "-" + two(d.getDate()); };
    const w1 = (n) => Math.round(n * 10) / 10;
    const list = [];
    Object.keys(logs || {}).forEach((pid) => {
      const p = programmes && programmes[pid];
      Object.keys(logs[pid] || {}).forEach((k) => {
        const lg = logs[pid][k], [w, d] = k.split("-").map(Number);
        if (!lg) return;
        let plan = lg.plan;
        if (!plan) { if (!p) return; try { plan = planFor(p, w, d); } catch (e) { return; } }
        const when = lg.completedAt || lg.dncAt || lg.lastAt || lg.startedAt;
        if (!when) return;
        list.push({ pid, p, w, d, lg, plan, when });
      });
    });
    list.sort((x, y) => x.when - y.when);
    const rows = [EXPORT_HEAD.slice()];
    list.forEach(({ p, w, d, lg, plan, when }) => {
      const status = lg.dnc ? "Did not complete" : lg.completedAt ? "Completed" : "In progress";
      const head = [day(when), p ? p.name : "", w, d + 1, plan.title || "Day " + (d + 1)];
      const before = rows.length;
      (plan.items || []).forEach((it) => {
        const il = lg.items && lg.items[it.id];
        if (!il) return;
        const kind = kindFor(it.exercise), eq = eqName(il.equipment || it.equipment);
        const side = it.perSide ? "yes" : "";
        let n = 0;
        (il.sets || []).slice(0, setsOf(it, kind)).forEach((s, i) => {
          if (!isDone(s, kind)) return;
          n++;
          const r = head.concat([it.exercise, eq, i + 1]);
          if (kind === "cardio") r.push("", "", "", "", "", "", s.min, "", s.incline != null ? s.incline : "", s.intensity || "");
          else if (kind === "timed") r.push("", "", "", "", side, "", "", s.sec, "", s.intensity || "");
          else {
            const kg = s.kg > 0 ? s.kg : null;
            r.push(kg == null ? "" : w1(lb ? kg * 2.20462 : kg), kg == null ? "" : lb ? "lb" : "kg", s.reps, it.unit === "steps" ? "steps" : "reps", side, s.ss ? "yes" : "", "", "", "", "");
          }
          r.push(status, il.dnc ? "Did not complete" : "");
          rows.push(r);
        });
        if (il.dnc && !n) rows.push(head.concat([it.exercise, eq, "", "", "", "", "", "", "", "", "", "", "", status, "Did not complete"]));
      });
      if (lg.dnc && rows.length === before) rows.push(head.concat(["", "", "", "", "", "", "", "", "", "", "", "", "", status, "Whole day marked Did not complete"]));
    });
    return rows;
  }
  /* Comma-separated text that Excel, Google Sheets and Numbers all open. Text that starts like a
     formula (= + - @) gets a leading apostrophe so a spreadsheet shows it rather than runs it:
     program names can come from a friend's file. The BOM makes Excel read the file as UTF-8. */
  function toCSV(rows) {
    const cell = (v) => {
      if (v == null) return "";
      if (typeof v === "number") return String(v);
      let t = String(v);
      if (/^[=+\-@\t\r]/.test(t)) t = "'" + t;
      return /[",\r\n]/.test(t) ? '"' + t.replace(/"/g, '""') + '"' : t;
    };
    return "\uFEFF" + rows.map((r) => r.map(cell).join(",")).join("\r\n") + "\r\n";
  }

  function deleteWorkout(logs, pid, week, day) {
    if (logs[pid]) delete logs[pid][key(week, day)];
  }

  const api = { exportRows, toCSV, bests, setsOf, seriesInfo, workoutsOf, exercisesLogged, progress, deleteWorkout, key, kindOf, isDone, getLog, ensureLog, itemLog, setSet, hasAnything, totals, elapsedSec, finishDuration, complete, unlock, lastTime, completedCount, lastCompletedAt };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.TMLog = api;
})(typeof window !== "undefined" ? window : globalThis);
