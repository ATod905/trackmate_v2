/*
 TrackMate © 2026 Aleks Todorovic. All rights reserved.

 TrackMate 6: how a programme is stored.
 Each programme is stored ONCE:
   - days[d]           the Week 1 plan for day d (every later week follows it)
   - overrides["w-d"]  a week that was changed on purpose, for that day only
 The plan for any week and day is overrides["w-d"] if there is one, otherwise days[d].
 Nothing is ever copied behind the user's back: a change only reaches other weeks
 when the user picks that in "Where should this change go?".
*/
(function (root) {
  "use strict";

  const MAX_WEEKS = 8;
  const MAX_DAYS = 7;
  const MAX_SETS = 8;
  const DEFAULT_SETS = 4;
  const DEFAULT_REPS = "8";
  const DEFAULT_CARDIO_MINUTES = 30;

  function uid(prefix) {
    return (prefix || "id") + "_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  }

  function clone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function clamp(n, lo, hi) {
    n = Math.round(Number(n));
    if (!Number.isFinite(n)) n = lo;
    return Math.min(hi, Math.max(lo, n));
  }

  function emptyDay(index) {
    return { title: "Day " + (index + 1), items: [] };
  }

  function createProgramme(name, weekCount, dayCount) {
    const days = [];
    const n = clamp(dayCount, 1, MAX_DAYS);
    for (let i = 0; i < n; i++) days.push(emptyDay(i));
    const now = Date.now();
    return {
      id: uid("prog"),
      name: String(name || "My programme").trim() || "My programme",
      weekCount: clamp(weekCount, 1, MAX_WEEKS),
      dayCount: n,
      days: days,
      overrides: {},
      createdAt: now,
      updatedAt: now,
      source: "custom"
    };
  }

  function key(week, day) {
    return week + "-" + day;
  }

  /* The plan for one week and day. Always a copy, so callers can edit it freely. */
  function planFor(p, week, day) {
    const o = p.overrides[key(week, day)];
    return clone(o || p.days[day] || emptyDay(day));
  }

  function isChanged(p, week, day) {
    return Boolean(p.overrides[key(week, day)]);
  }

  function samePlan(a, b) {
    const strip = (plan) => ({
      title: plan.title,
      items: (plan.items || []).map((i) => ({ e: i.exercise, s: i.sets, r: i.reps, q: i.equipment || null, m: i.durationMin || null, n: i.note || "" }))
    });
    return JSON.stringify(strip(a)) === JSON.stringify(strip(b));
  }

  /* Drop overrides that ended up identical to Week 1, so the grid stays honest. */
  function tidy(p) {
    Object.keys(p.overrides).forEach((k) => {
      const parts = k.split("-");
      const w = Number(parts[0]);
      const d = Number(parts[1]);
      if (w > p.weekCount || d >= p.dayCount || samePlan(p.overrides[k], p.days[d])) delete p.overrides[k];
    });
    p.updatedAt = Date.now();
    return p;
  }

  /* Weeks whose plan for this day is different from Week 1, other than `week` itself. */
  function changedWeeksForDay(p, day, exceptWeek) {
    const out = [];
    for (let w = 1; w <= p.weekCount; w++) if (w !== exceptWeek && isChanged(p, w, day)) out.push(w);
    return out;
  }

  /*
   Save an edited day.
   scope: "base"     the Week 1 plan: weeks that follow Week 1 change too, weeks with their own change keep it
          "week"     only this week
          "fromHere" this week and every week after it
          "all"      every week (becomes the Week 1 plan; other weeks' changes to this day are replaced)
  */
  function applyDayEdit(p, week, day, plan, scope) {
    const fresh = clone(plan);
    if (scope === "base") {
      // Becomes the Week 1 plan. Weeks that follow Week 1 pick it up; weeks with their own change keep it.
      p.days[day] = fresh;
      delete p.overrides[key(1, day)];
    } else if (scope === "all" || (scope === "fromHere" && week === 1)) {
      p.days[day] = fresh;
      for (let w = 1; w <= p.weekCount; w++) delete p.overrides[key(w, day)];
    } else if (scope === "fromHere") {
      for (let w = week; w <= p.weekCount; w++) p.overrides[key(w, day)] = clone(fresh);
    } else {
      p.overrides[key(week, day)] = fresh;
    }
    return tidy(p);
  }

  function resetWeekDay(p, week, day) {
    delete p.overrides[key(week, day)];
    return tidy(p);
  }

  function setWeekCount(p, n) {
    p.weekCount = clamp(n, 1, MAX_WEEKS);
    return tidy(p);
  }

  function setDayCount(p, n) {
    n = clamp(n, 1, MAX_DAYS);
    while (p.days.length < n) p.days.push(emptyDay(p.days.length));
    p.days.length = n;
    p.dayCount = n;
    return tidy(p);
  }

  /* Copy every day of one week onto other weeks, as changes for those weeks. */
  function copyWeek(p, fromWeek, toWeeks) {
    toWeeks.forEach((w) => {
      if (w === fromWeek || w < 1 || w > p.weekCount) return;
      for (let d = 0; d < p.dayCount; d++) p.overrides[key(w, d)] = planFor(p, fromWeek, d);
    });
    return tidy(p);
  }

  function newItem(exercise, lib, lastSets) {
    const meta = lib || {};
    const isCardio = meta.type === "cardio" || meta.type === "session";
    const isTimed = meta.type === "mobility";
    return {
      id: uid("it"),
      exercise: exercise,
      sets: isCardio ? 1 : clamp(lastSets || DEFAULT_SETS, 1, MAX_SETS),
      reps: isCardio ? "" : isTimed ? "30" : DEFAULT_REPS,
      equipment: meta.equipment || null,
      durationMin: isCardio ? DEFAULT_CARDIO_MINUTES : null,
      note: ""
    };
  }

  /* "8", "8-12", "8–12" or "Max". Returns the cleaned text, or null if it makes no sense. */
  function cleanReps(text) {
    const t = String(text == null ? "" : text).trim().replace(/[–—]/g, "-").replace(/\s+/g, "");
    if (!t) return null;
    if (/^max$/i.test(t)) return "Max";
    let m = t.match(/^(\d{1,3})$/);
    if (m && Number(m[1]) > 0) return String(Number(m[1]));
    m = t.match(/^(\d{1,3})-(\d{1,3})$/);
    if (m) {
      const a = Number(m[1]), b = Number(m[2]);
      if (a > 0 && b > a) return a + "-" + b;
    }
    return null;
  }

  /* Number of reps that suggested weights aim for: the middle of a range, 8 for Max. */
  function targetReps(reps) {
    const t = cleanReps(reps);
    if (!t || t === "Max") return 8;
    const m = t.match(/^(\d+)-(\d+)$/);
    return m ? Math.round((Number(m[1]) + Number(m[2])) / 2) : Number(t);
  }

  function validateProgramme(p) {
    if (!p || typeof p !== "object") return "This isn't a TrackMate programme.";
    if (!Array.isArray(p.days) || p.days.length < 1 || p.days.length > MAX_DAYS) return "The programme's days aren't readable.";
    if (!(p.weekCount >= 1 && p.weekCount <= MAX_WEEKS)) return "The programme's number of weeks isn't readable.";
    const plans = p.days.concat(Object.values(p.overrides || {}));
    for (const plan of plans) {
      if (!plan || !Array.isArray(plan.items)) return "A day in the programme isn't readable.";
      for (const it of plan.items) if (!it || typeof it.exercise !== "string") return "An exercise in the programme isn't readable.";
    }
    return null;
  }

  const api = {
    MAX_WEEKS, MAX_DAYS, MAX_SETS, DEFAULT_SETS, DEFAULT_REPS, DEFAULT_CARDIO_MINUTES,
    uid, clone, clamp, createProgramme, planFor, isChanged, samePlan, tidy, changedWeeksForDay,
    applyDayEdit, resetWeekDay, setWeekCount, setDayCount, copyWeek, newItem, cleanReps, targetReps, validateProgramme
  };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.TMModel = api;
})(typeof window !== "undefined" ? window : globalThis);
