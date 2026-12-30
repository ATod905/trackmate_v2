/*
 TrackMate © 2026 Aleks Todorovic
 All rights reserved.
 Version: TrackMate 6.7.3 (the offline copy checks this line; change it with every release)

 This software is the intellectual property of Aleks Todorovic.
 Unauthorised copying, modification, distribution, or use of this
 software, in whole or in part, is strictly prohibited.

 TrackMate 6: the app. Screens are drawn from the saved data in one place (render),
 and every button says what it does with data-act="...", handled in one place (ACTIONS).
 Programmes are stored once, through js/model.js.
*/
(function () {
  "use strict";

  const VERSION = "6.7.3";   // also in the marker comments ("TrackMate 6.6.2") at the top of this file and style.css
  /* What's New: newest first. Add an entry when an update brings something people will notice;
     the dot and "New" pill appear until they open the page. Plain words, one short line each. */
  const WHATS_NEW = [
    { v: "6.7.3", date: "30 Dec 2026", items: [
      "On Programs, tap Completed programs, Built-in programs or Requests to fold that section away, and tap again to open it. TrackMate remembers your choice."] },
    { v: "6.7.2", date: "30 Dec 2026", items: [
      "Programs now shows Current programs and Completed programs. A program you've finished gets a gold border and a small trophy.",
      "Summer Training - LD and Rehab - GM have moved to a new Requests section at the bottom.",
      "Lizzo - Summer Training is now called Summer Training - LD, and Project Locked In is now Project: Locked In."] },
    { v: "6.7.1", date: "30 Dec 2026", items: [
      "Use Your Own AI now asks the AI to put its answer in a code box, so its Copy button keeps every line.",
      "If an answer still pastes as one long paragraph, TrackMate now splits it back into days and exercises."] },
    { v: "6.7.0", date: "18 Dec 2026", items: [
      "Two new ways to make a program: tap Create Your Program, then Type or Say It, or Use Your Own AI.",
      "Type or Say It: write or dictate your workout as a list, like Squat 4x8 80kg, and TrackMate turns it into a program.",
      "Use Your Own AI: copy a ready-made request into Claude, ChatGPT or Gemini to design a program or read a photo of one, then paste its answer back.",
      "You check everything before it's saved, and weights you write become Week 1's suggestions."] },
    { v: "6.6.9", date: "17 Dec 2026", items: [
      "Programs: the one you're using has a teal border, like Up next on Home.",
      "Small touches to buttons in Programs and Settings."] },
    { v: "6.6.8", date: "17 Dec 2026", items: [
      "A slightly lighter teal throughout the app.",
      "Programs: Use this, Edit and Preview are outlined buttons with a white centre."] },
    { v: "6.6.7", date: "17 Dec 2026", items: [
      "Fixed: pressing your phone's back button twice in a row no longer drops you out of the app. Back always steps back to Home first.",
      "Home buttons reordered: Select or Import a Program comes first.",
      "Settings shows whether you've done your 1RM Test, and Edit Current Program opens the one you're using.",
      "Programs: a gold Import a Program from a Friend button, and calmer colours for the other buttons.",
      "You can turn off the note after a long break in Settings."] },
    { v: "6.6.6", date: "17 Dec 2026", items: [
      "Import a Program from a Friend has its own place in Settings, and Home now says Select or Import a Program.",
      "Button names tidied up, like Start Workout and Back Up Everything."] },
    { v: "6.6.5", date: "17 Dec 2026", items: [
      "Export your workouts to a spreadsheet: Settings › Export Workouts to a Spreadsheet.",
      "After a break of three weeks or more, a short note on Home says how long it's been."] },
    { v: "6.6.4", date: "17 Dec 2026", items: [
      "A summary when you finish a workout: time, sets, weight lifted and any personal bests.",
      "Personal bests compare with all your earlier workouts, so they count from your second time on an exercise."] },
    { v: "6.6.3", date: "16 Dec 2026", items: [
      "Updates install themselves when you come back to the app, never during a workout.",
      "Fixed: the What's New dot no longer appears after Reset All Data."] },
    { v: "6.6.1", date: "16 Dec 2026", items: [
      "New: this What's New page.",
      "Medicine ball has its own equipment tag (MB).",
      "One spelling everywhere: “Program”.",
      "Updates arrive more reliably, and the app still opens without signal right after one."] },
    { v: "6.6.0", date: "16 Dec 2026", items: [
      "Pick your colour: Teal, Blue, Purple, Orange or Charcoal, in Profile & Preferences or Settings.",
      "Works in Dark mode too. The logo and opening screen follow your colour.",
      "Fixed: ticked sets show their colour again in Dark mode."] },
    { v: "6.5", date: "15 Dec 2026", items: [
      "The Up next card on Home stands out and shows your program and week.",
      "Version number and year at the bottom of Home."] },
    { v: "6.4", date: "15 Dec 2026", items: [
      "11 ready-made programs, including Project Locked In and P90X. Preview any of them first.",
      "Phased programs move on by themselves and pick up your weights.",
      "Preview all exercises from the Up next card.",
      "Send a program to a friend, or add one they sent you.",
      "Exercises can count steps, and be done each side.",
      "Help & FAQ, and a new menu with your 1RM status.",
      "Past Workouts & Progress: In progress and Completed, rename, sort and Reuse.",
      "The phone's back button stays inside the app.",
      "Installs on Android as a proper full-screen app."] },
    { v: "6.3", date: "14 Dec 2026", items: [
      "Did Not Complete for an exercise or a whole day, with Retry.",
      "Supersets, cardio and yoga logging, and Reuse a finished program."] },
    { v: "6.2", date: "14 Dec 2026", items: ["1RM Test, and suggested weights for every set."] },
    { v: "6.1", date: "14 Dec 2026", items: ["Bring your TrackMate 5 workouts across."] },
    { v: "6.0", date: "14 Dec 2026", items: ["TrackMate 6: build your own program, log every set, rest timer, progress charts, backup, and Dark mode."] }
  ];
  const STORE_KEY = "tm6.data";          // TrackMate 5 used "trackmate…" keys: they are never touched
  const M = window.TMModel;
  const SG = window.TMSuggest;
  const R = window.TMReader;
  const L = window.TMLog;
  const $app = document.getElementById("app");
  const $overlay = document.getElementById("overlay-root");

  /* ================= Exercise library ================= */
  const LIB = new Map(TM_EXERCISES.map((e) => [e.name, e]));
  const EQUIP = ["DB", "BB", "KB", "MB", "BND", "BW", "MCH", "CBL"];
  const EQUIP_SHORT = { DB: "DB", BB: "BB", KB: "KB", MB: "MB", BND: "Bnd", BW: "BW", MCH: "Mch", CBL: "Cbl" };
  const CATEGORIES = TM_CATEGORIES.slice();
  // Bubble order: two rows of five, long words stacked in the wide column
  const CHIP_ORDER = ["All", "Chest", "Back", "Shoulders", "Arms", "Legs", "Core", "Cardio", "Mobility", "Yoga"];

  function customExercises() { return state.customExercises || []; }
  function allExercises() { return TM_EXERCISES.concat(customExercises()); }
  function exMeta(name) {
    return LIB.get(name) || customExercises().find((e) => e.name === name) ||
      { name: name, category: "Other", equipment: null, type: "strength", muscles: "", howTo: "" };
  }
  function isCardioType(t) { return t === "cardio" || t === "session"; }

  /* ================= Saved data ================= */
  function defaults() {
    return {
      schema: 1,
      profile: { name: "", sex: "", heightCm: null, weightKg: null, age: null },
      settings: { units: "metric", heightUnit: "cm", theme: "light", suggested: true, continueMode: "next", hideIosTip: false, restSec: 60, accent: "teal" },
      programmes: {},
      order: [],
      activeId: null,
      picker: { lastCategory: "All", lastSets: M.DEFAULT_SETS },
      customExercises: [],
      logs: {},
      lastViewed: null,
      oneRM: {},             // { bench: { kg, weight, reps, equip, at }, squat, deadlift, ohp, row }
      lastBackupAt: null,
      createdAt: Date.now()
    };
  }
  function fromSaved(s) {
    const d = defaults();
    return Object.assign(d, s, {
      profile: Object.assign(d.profile, s.profile),
      settings: Object.assign(d.settings, s.settings),
      picker: Object.assign(d.picker, s.picker),
      logs: s.logs && typeof s.logs === "object" ? s.logs : {},
      oneRM: s.oneRM && typeof s.oneRM === "object" ? s.oneRM : {}
    });
  }
  function load() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (raw) return fromSaved(JSON.parse(raw));
      const d = defaults(); d.seenWhatsNew = WHATS_NEW[0].v;   // brand new: everything is new, no dot
      return d;
    } catch (e) {
      return defaults();
    }
  }
  let state = load();
  /* 6.6.1: medicine-ball moves were saved as Kettlebell; they now have their own equipment (MB).
     Built-in descriptions saved in older versions get the one spelling, "program". */
  (function medicineBall() {
    const fix = (it) => { if (it && it.equipment === "KB" && /medicine[- ]ball/i.test(it.exercise || "")) it.equipment = "MB"; };
    Object.values(state.programmes || {}).forEach((p) => {
      if (typeof p.about === "string") p.about = p.about.replace(/programme/g, "program");   // 6.6.1: one spelling
      (p.days || []).forEach((d) => (d.items || []).forEach(fix));
      Object.values(p.overrides || {}).forEach((o) => (o && o.items || []).forEach(fix));
    });
  })();
  if ((!state.oneRM || !Object.keys(state.oneRM).length) && state.tm5 && state.tm5.oneRM && state.tm5.oneRM.oneRM) {
    state.oneRM = window.TMSuggest.fromTm5(state.tm5.oneRM.oneRM, state.tm5.oneRM.oneRMEquip, state.tm5.exportedAt ? Date.parse(state.tm5.exportedAt) : null);
  }
  function save() {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(state));
      return true;
    } catch (e) {
      toast("Couldn't save on this phone. Its storage may be full or blocked.");
      return false;
    }
  }

  /* ================= Small helpers ================= */
  function esc(v) {
    return String(v == null ? "" : v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }
  const KG_PER_LB = 0.45359237;
  const kgToLb = (kg) => kg / KG_PER_LB;
  const lbToKg = (lb) => lb * KG_PER_LB;
  const round1 = (n) => Math.round(n * 10) / 10;
  function units() { return state.settings.units; }
  function weightUnit() { return units() === "imperial" ? "lb" : "kg"; }
  function firstName() { return (state.profile.name || "").trim().split(/\s+/)[0] || ""; }
  function plural(n, one, many) { return n + " " + (n === 1 ? one : many || one + "s"); }
  /* "Upper A: Strength + V-Taper" shows as "Upper A" with "Strength + V-Taper" on a line underneath */
  function titleParts(t) {
    const m = String(t || "").match(/^([^:]{1,24}):\s+(.+)$/);
    return m ? [m[1].trim(), m[2].trim()] : [String(t || ""), ""];
  }
  function fmtWeeksDays(p) { return plural(p.weekCount, "week") + " · " + plural(p.dayCount, "day") + " a week"; }
  function since(ts) {
    const days = Math.floor((Date.now() - ts) / 86400000);
    if (days <= 0) return "today";
    if (days === 1) return "yesterday";
    return days + " days ago";
  }
  function cmToFtIn(cm) {
    const totalIn = cm / 2.54;
    let ft = Math.floor(totalIn / 12);
    let inch = Math.round(totalIn - ft * 12);
    if (inch === 12) { ft += 1; inch = 0; }
    return { ft, inch };
  }
  function heightText(cm) {
    if (!cm) return "";
    const f = cmToFtIn(cm);
    return Math.round(cm) + " cm (" + f.ft + " ft " + f.inch + " in)";
  }
  function bmi(p) {
    if (!p.heightCm || !p.weightKg) return null;
    const m = p.heightCm / 100;
    return round1(p.weightKg / (m * m));
  }
  /* Weights are stored in kg and shown in the person's units */
  function kindFor(name) { return L.kindOf(exMeta(name)); }
  function fmtNum(n) { return String(Math.round(n * 10) / 10).replace(/\.0$/, ""); }
  function fmtW(kg) { return kg == null ? "" : fmtNum(units() === "imperial" ? kgToLb(kg) : kg); }
  function fmtBig(n) { return Math.round(n).toLocaleString("en-GB"); }
  function parseNum(text) {
    const t = String(text == null ? "" : text).trim().replace(",", ".");
    if (!t) return null;
    const n = Number(t);
    return Number.isFinite(n) ? n : NaN;
  }
  function fmtClock(sec) {
    const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
    const two = (x) => String(x).padStart(2, "0");
    return h ? h + ":" + two(m) + ":" + two(s) : m + ":" + two(s);
  }
  function fmtMinutes(sec) {
    if (sec == null) return "";
    const m = Math.max(1, Math.round(sec / 60));
    return m < 60 ? m + " min" : Math.floor(m / 60) + " h " + String(m % 60).padStart(2, "0") + " min";
  }
  function fmtDate(ts) {
    return new Date(ts).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });
  }
  /* The builder's suggested weight, from the 1RM test (checklist decision) */
  function builderWeight(it) {
    if (!state.settings.suggested || kindFor(it.exercise) !== "strength") return null;
    const eq = it.equipment;
    if (!eq || eq === "BW" || eq === "BND" || eq === "MB") return null;   // a 1RM says nothing about a throw
    const lift = SG.liftFor(it.exercise), rm = lift && state.oneRM[lift];
    if (!rm || !(rm.kg > 0)) return null;
    return SG.roundKg(rm.kg * SG.share(M.targetReps(it.reps)) * SG.equipFactor(it.exercise, eq), eq, units() === "imperial");
  }
  function itemSummary(it) {
    const meta = exMeta(it.exercise);
    if (isCardioType(meta.type)) {
      return it.durationMin ? it.durationMin + " min" : "Time as you go";
    }
    if (meta.type === "mobility") return plural(it.sets, "set") + " × " + (it.reps || "30") + " sec" + sideText(it);
    return plural(it.sets, "set") + " × " + (it.reps || M.DEFAULT_REPS) + (it.reps === "Max" ? "" : " " + countWord(it)) + sideText(it);
  }
  /* What a set counts (reps or steps) and whether it's done on each side */
  function countWord(it) { return it && it.unit === "steps" ? "steps" : "reps"; }
  function sideText(it) { return it && it.perSide ? " each side" : ""; }

  const ICON = {
    menu: '<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    left: '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>',
    right: '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>',
    up: '<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m18 15-6-6-6 6"/></svg>',
    down: '<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>',
    info: '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/></svg>',
    search: '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
    check: '<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
    plus: '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
    minus: '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M5 12h14"/></svg>',
    trash: '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 14H6L5 6"/></svg>',
    edit: '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>',
    download: '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M7 10l5 5 5-5"/><path d="M12 15V3"/></svg>',
    close: '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>'
  };

  let toastTimer = null;
  function toast(msg) {
    let el = document.querySelector(".toast");
    if (!el) {
      el = document.createElement("div");
      el.className = "toast";
      el.setAttribute("role", "status");
      document.body.appendChild(el);
    }
    el.textContent = msg;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.remove(), 2600);
  }

  /* ================= Programmes ================= */
  function programmeList() {
    state.order = state.order.filter((id) => state.programmes[id]);
    Object.keys(state.programmes).forEach((id) => { if (!state.order.includes(id)) state.order.push(id); });
    return state.order.map((id) => state.programmes[id]);
  }
  function activeProgramme() { return state.activeId ? state.programmes[state.activeId] || null : null; }
  function useProgramme(id) {
    state.activeId = id;
    state.order = [id].concat(state.order.filter((x) => x !== id));   // last used moves to the top
    state.programmes[id].lastUsedAt = Date.now();
    save();
  }
  /* 6.7.3: Completed, Built-in and Requests fold away by tapping their title. Open at first; each person's choice is remembered. */
  const CHEV = '<svg class="fold-chev" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>';
  function isFolded(key) { return Array.isArray(state.folded) && state.folded.includes(key); }
  function foldSection(key, title, count, body) {
    const shut = isFolded(key);
    return '<button class="fold-head' + (shut ? "" : " open") + '" data-act="fold" data-sec="' + key + '" aria-expanded="' + !shut + '" aria-controls="fold-' + key + '">' +
      '<span class="section-label">' + esc(title) + (shut ? '<span class="fold-count"> · ' + count + "</span>" : "") + "</span>" + CHEV + "</button>" +
      '<div class="fold-body" id="fold-' + key + '"' + (shut ? " hidden" : "") + ">" + body + "</div>";
  }
  /* Completed: every workout in it is done (or marked did not complete), as in Past Workouts */
  function progDone(p) { return Boolean(nextUp(p).finished); }
  const TROPHY = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M7 3.5h10V9a5 5 0 0 1-10 0z" fill="currentColor"/>' +
    '<path d="M7 5.5H4.5A2.5 2.5 0 0 0 7 10.5M17 5.5h2.5A2.5 2.5 0 0 1 17 10.5M12 14v4M8.5 20.5h7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  function uniqueName(name) {
    const names = new Set(Object.values(state.programmes).map((p) => p.name.toLowerCase()));
    if (!names.has(name.toLowerCase())) return name;
    let n = 2;
    while (names.has((name + " (" + n + ")").toLowerCase())) n++;
    return name + " (" + n + ")";
  }
  /* Next workout: the first day not finished yet. */
  /* Next workout: the first day that isn't finished. Days without exercises (rest days) and days
     marked Did Not Complete in TrackMate 5 are skipped, as TrackMate 5 did. */
  function nextUp(p) {
    const done = (state.logs[p.id] || {});
    let last = null;
    for (let w = 1; w <= p.weekCount; w++)
      for (let d = 0; d < p.dayCount; d++) {
        if (!workoutPlan(p, w, d).items.length) continue;
        last = { week: w, day: d };
        const lg = done[w + "-" + d];
        if (!(lg && (lg.completedAt || lg.dnc))) return { week: w, day: d };
      }
    return last ? Object.assign(last, { finished: true }) : { week: 1, day: 0 };
  }

  /* ================= Navigation ================= */
  let route = { name: "home", params: {} };
  const stack = [];
  let edit = null;   // the day being edited: { pid, week, day, plan, dirty }

  function leaveGuard(next) {
    if (edit && edit.dirty) {
      confirmSheet({
        title: "Discard your changes?",
        body: "You've changed Week " + edit.week + " · Day " + (edit.day + 1) + " without saving.",
        yes: "Discard changes", no: "Keep editing", danger: true,
        onYes: () => { edit = null; next(); }
      });
      return;
    }
    edit = null;
    next();
  }
  let enterAnim = false;          // the next render slides the workout screen up (opening a workout only)
  function go(name, params, opts) {
    const doGo = () => {
      enterAnim = name === "workout";
      if (!(opts && opts.replace)) stack.push(route);
      route = { name: name, params: params || {} };
      render();
      window.scrollTo(0, 0);
    };
    if (route.name === "day" && name !== "day") leaveGuard(doGo); else doGo();
  }
  /* Android's back button (and the browser's).
     6.6.7: one history entry for each level you can go back through (each screen deeper than Home,
     an open menu, an open pop-up), added at the moment you tap into it. Chrome ignores history
     entries a page adds without a fresh tap, and skips them on back, which used to throw people out
     of the app on a second back press, so entries are never re-added after a back press: going
     back just moves down one. When TrackMate goes back by itself (Done, the Back link, Home in the
     menu), it moves the history back to match. On Home with nothing open, back leaves the app. */
  let depth = 0, ignorePops = 0, guardTimer = null;
  function levels() {
    return Math.max(stack.length, route.name !== "home" ? 1 : 0) + (sheet ? 1 : 0) + (document.getElementById("menu") ? 1 : 0);
  }
  function syncGuard() {
    clearTimeout(guardTimer);
    guardTimer = setTimeout(() => {                    // after the tap has finished changing things
      try {
        const want = levels();
        if (want > depth) { while (depth < want) { depth++; history.pushState({ tmDepth: depth }, ""); } }
        else if (want < depth) { const n = depth - want; depth = want; ignorePops++; history.go(-n); }
      } catch (e) { /* history not available: nothing to do */ }
    }, 0);
  }
  window.addEventListener("popstate", () => {
    if (ignorePops) { ignorePops--; return; }
    clearTimeout(guardTimer);
    const now = (history.state && history.state.tmDepth) || 0;
    const steps = Math.max(1, depth - now);
    depth = now;
    for (let i = 0; i < steps; i++) {
      if (document.getElementById("menu")) closeMenu();
      else if (sheet) closeSheet();
      else if (route.name !== "home" || stack.length) back();
      else break;
    }
    syncGuard();
  });
  function back() {
    const doBack = () => {
      route = stack.pop() || { name: "home", params: {} };
      render();
      window.scrollTo(0, 0);
    };
    if (route.name === "day") leaveGuard(doBack); else doBack();
  }

  /* ================= Screens ================= */
  /* 6.6.5: after a break of 3 weeks or more, a plain note on Home: how long it's been, and that
     a lighter first week is fine. No greeting (Home already says hello), no pressure, nothing changes
     in the program. Shown once per break: closing it, or logging a workout, puts it away. */
  const AWAY_DAYS = 21;
  function lastWorkoutAt() {
    let last = 0;
    Object.values(state.logs || {}).forEach((byDay) => Object.values(byDay || {}).forEach((lg) => {
      const t = lg && (lg.completedAt || lg.dncAt || (L.hasAnything(lg) ? lg.lastAt : 0));
      if (t > last) last = t;
    }));
    return last;
  }
  function awayFor(days) {
    if (days >= 56) { const m = Math.floor(days / 30.44); return m >= 12 ? "over a year" : plural(Math.max(2, m), "month"); }
    return plural(Math.floor(days / 7), "week");
  }
  function awayCard(p) {
    const last = lastWorkoutAt();
    if (!last || state.awaySeenFor === last || state.settings.awayNote === false) return "";
    const days = Math.floor((Date.now() - last) / 864e5);
    if (days < AWAY_DAYS) return "";
    return '<section class="card away-card" aria-label="Since your last workout"><button class="away-close" data-act="away-close" data-last="' + last + '" aria-label="Close">' + ICON.close + "</button>" +
      "<p>It's been " + awayFor(days) + " since your last workout." + (p ? " Your program is where you left off." : "") + "</p>" +
      '<p class="muted">After a long break, it\'s fine to go a little lighter for the first week.</p></section>';
  }
  /* ================= 6.7.0: Type or Say It, Use Your Own AI ================= */
  const draft = { text: "", weeks: 4, name: "", source: "typed", result: null };
  function createHowSheet() {
    const opt = (how, icon, title, body, rec) => '<button class="how-opt' + (rec ? " how-opt--rec" : "") + '" data-act="create-how" data-how="' + how + '">' +
      '<span class="how-ico" aria-hidden="true">' + icon + "</span><span><b>" + title + "</b>" + (rec ? '<em class="how-rec">Recommended</em>' : "") + "<span>" + body + "</span></span></button>";
    openSheet("<h2>Create Your Program</h2>" + '<p class="muted small" style="margin-top:-8px">How would you like to make it?</p>' +
      opt("build", howIcon("pencil"), "Build It Step by Step", "Choose weeks, days and exercises yourself, one at a time.", true) +
      opt("type", howIcon("mic"), "Type or Say It", "Write or dictate your workout as a list. TrackMate turns it into a program you can edit.") +
      opt("ai", howIcon("spark"), "Use Your Own AI", "Copy a ready-made request into Claude, ChatGPT or Gemini to design a program or read a photo, then paste its answer here."), {
      onAct(act, el) {
        if (act !== "create-how") return false;
        const how = el.dataset.how;
        closeSheet();
        if (how === "build") newProgrammeSheet();
        else if (how === "type") { draft.source = "typed"; go("typein"); }
        else go("ownai");
        return true;
      }
    });
  }
  draft.aiMode = "design";
  function aiPrefs() {
    const d = { days: 4, weeks: 6, minutes: 45, goal: "muscle", level: "some", equip: ["DB", "BB", "CBL"], avoid: "" };
    state.settings.ai = Object.assign(d, state.settings.ai || {});
    return state.settings.ai;
  }
  const AI_FORMAT = "Day 1 Upper\nBarbell Bench Press 3x8-10\nSeated Cable Row 3x10-12\nPlank 3x45s\n\nDay 2 Lower\nBack Squat 4x6-8\nDumbbell Walking Lunge 3x10 each side\nTreadmill Walk 20 min";
  const CODE_RULE = "Put the whole program in one code block (```), so every line stays separate when I copy it. Nothing else inside the block: no headings, notes, warm-up text or explanations.";
  function aiRequest() {
    const a = aiPrefs(), lb = units() === "imperial";
    const rules = [
      "One exercise per line: the name, then sets x reps (a range like 8-12 is fine).",
      "Use seconds for holds (Plank 3x45s), minutes for cardio (Treadmill Walk 20 min), and add \"each side\" for one-sided exercises.",
      "Start each day with Day 1, Day 2 and so on, plus a short name, with a blank line between days."
    ];
    if (draft.aiMode === "photo") {
      return "Read the workout in the photo or screenshot I've attached and write it out for the TrackMate app.\n\n" +
        "Write it exactly in this format, inside one code block:\n\n" + AI_FORMAT + "\n\nRules:\n- " +
        rules.concat([
          "Copy the exercises, sets and reps you can see. Keep weights if they're shown, like 60kg" + (lb ? " or 135lb" : "") + ".",
          "Use the usual name for each exercise, like Barbell Bench Press or Dumbbell Lateral Raise.",
          "If something can't be read, leave it out rather than guess.",
          CODE_RULE
        ]).join("\n- ");
    }
    const eqName = { DB: "dumbbells", BB: "a barbell and rack", KB: "kettlebells", CBL: "cables and machines", BND: "resistance bands", BW: "just my bodyweight" };
    const equip = a.equip.length ? a.equip.map((e) => eqName[e]).join(", ") : "just my bodyweight";
    const goal = { strength: "getting stronger", muscle: "building muscle", fitness: "general fitness" }[a.goal];
    const level = { new: "new to training", some: "some training experience", lots: "a lot of training experience" }[a.level];
    const allow = new Set(a.equip.length ? a.equip.concat(["BW"]) : ["BW"]);
    const names = TM_EXERCISES.filter((e) => e.popular && e.type !== "session" && (!e.equipment || allow.has(e.equipment) || (e.equipment === "MCH" && allow.has("CBL")))).map((e) => e.name.replace(/’/g, "'"));
    return "Please design a " + a.weeks + "-week workout program for me.\n\n" +
      "- " + a.days + " workouts a week, about " + a.minutes + (a.minutes >= 75 ? "+" : "") + " minutes each.\n" +
      "- Main goal: " + goal + ". I have " + level + ".\n" +
      "- Equipment I have: " + equip + ".\n" +
      (a.avoid.trim() ? "- Please avoid: " + a.avoid.trim() + ".\n" : "") +
      "\nWrite it for the TrackMate app, exactly in this format, inside one code block:\n\n" + AI_FORMAT + "\n\nRules:\n- " +
      rules.concat([
        "Write each day once: every week repeats the same days.",
        "Don't include weights. TrackMate suggests them.",
        "Where you can, use exercise names from this list: " + names.join(", ") + ".",
        CODE_RULE
      ]).join("\n- ");
  }
  function copyText(text, done) {
    const fallback = () => openSheet("<h2>Copy the request</h2>" + '<p class="muted small" style="margin-top:-6px">Press and hold in the box, tap Select All, then Copy.</p>' +
      '<textarea class="input ai-copybox" readonly rows="10">' + esc(text) + "</textarea>" +
      '<button class="btn btn-outline btn-block" data-act="sheet-close">Done</button>');
    try {
      if (navigator.clipboard && window.isSecureContext) { navigator.clipboard.writeText(text).then(done, fallback); return; }
    } catch (e) { /* fall through */ }
    fallback();
  }
  const HOW_ICON = {
    pencil: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M14 6l4 4"/>',
    mic: '<rect x="9" y="3.5" width="6" height="11" rx="3"/><path d="M6 11.5a6 6 0 0 0 12 0M12 17.5V21M9 21h6"/>',
    spark: '<path d="M12 3.5l1.9 5.1 5.1 1.9-5.1 1.9L12 17.5l-1.9-5.1L5 10.5l5.1-1.9z"/><path d="M18.5 15.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z"/>'
  };
  function howIcon(k) { return '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + HOW_ICON[k] + "</svg>"; }
  function titleCaseName(s) { return String(s || "").trim().replace(/\s+/g, " ").replace(/\b([a-z])/g, (m) => m.toUpperCase()); }
  function doseText(l) {
    if (l.kind === "cardio") return (l.minutes || M.DEFAULT_CARDIO_MINUTES) + " min";
    if (l.kind === "timed") return l.sets + " × " + (l.seconds || 30) + " s" + (l.perSide ? " each side" : "");
    let t = l.sets + " × " + (l.seconds ? l.seconds + " s hold" : (M.cleanReps(l.reps) || M.DEFAULT_REPS) + (l.unit === "steps" ? " steps" : ""));
    if (l.perSide) t += " each side";
    if (l.kg) t += " · " + fmtW(l.kg) + " " + weightUnit();
    return t;
  }
  function checkRow(l, di, li) {
    const at = ' data-d="' + di + '" data-l="' + li + '"';
    if (l.skip) return '<div class="cp-row cp-row--skip"><span><s>' + esc(l.raw) + '</s></span><button class="link-btn" data-act="cp-undo"' + at + ">Put back</button></div>";
    if (!l.exercise) {
      return '<div class="cp-fix"><p><b>To check:</b> “' + esc(l.name) + "” isn\'t in the exercise list." +
        (l.options.length ? " Did you mean " + l.options.slice(0, 2).map((o, i) => '<button class="link-btn" data-act="cp-use"' + at + ' data-name="' + esc(o) + '">' + esc(o) + "</button>").join(" or ") + "?" : "") + "</p>" +
        '<div class="cp-fix-acts"><button class="link-btn" data-act="cp-choose"' + at + '>Choose an exercise</button><button class="link-btn" data-act="cp-own"' + at + '>Add it as my own</button><button class="link-btn" data-act="cp-skip"' + at + ">Leave it out</button></div></div>";
    }
    const guess = l.status === "likely" && !l.confirmed;
    return '<div class="cp-row"><span class="cp-name">' + esc(l.exercise) + (guess ? '<small>from “' + esc(l.name) + "”</small>" : "") + "</span>" +
      '<span class="cp-dose">' + esc(doseText(l)) + (l.kgDropped ? '<small class="cp-drop">' + esc(fmtW(l.kgDropped) + " " + weightUnit()) + " not used: a bodyweight exercise</small>" : "") + "</span>" +
      '<button class="link-btn cp-change" data-act="cp-choose"' + at + ' aria-label="Change ' + esc(l.exercise) + '">Change</button></div>';
  }
  /* Text → draft.result: days with matched exercises */
  function readDraft(text) {
    const imperial = units() === "imperial";
    const lib = allExercises();
    const r = R.parse(text, { imperial: imperial, lib: lib });
    r.days.forEach((day) => day.lines.forEach((l) => {
      const m = R.match(l.name, lib);
      l.status = m.status; l.options = m.options; l.exercise = m.status === "none" ? null : m.exercise;
      if (l.lb != null) l.kg = l.lb * KG_PER_LB;
      if (l.bodyweight) l.kg = null;
      setKind(l);
    }));
    return r;
  }
  function setKind(l) {
    const meta = l.exercise ? exMeta(l.exercise) : null;
    l.kind = meta ? L.kindOf(meta) : "strength";
    if (meta && (meta.equipment === "BW" || meta.equipment === "BND") && l.kg) { l.kgDropped = l.kg; l.kg = null; }
    else if (l.kgDropped && meta && !(meta.equipment === "BW" || meta.equipment === "BND")) { l.kg = l.kgDropped; l.kgDropped = null; }
  }
  function draftLine(el) { return draft.result.days[Number(el.dataset.d)].lines[Number(el.dataset.l)]; }
  function createFromDraft() {
    const r = draft.result;
    const name = uniqueName(draft.name.trim() || (r.days[0] && r.days[0].title ? r.days.map((d) => d.title).filter(Boolean).slice(0, 2).join(" / ") : "My program"));
    const p = M.createProgramme(name, draft.weeks, r.days.length);
    r.days.forEach((day, di) => {
      p.days[di].title = day.title || "Day " + (di + 1);
      day.lines.filter((l) => !l.skip && l.exercise).forEach((l) => {
        const meta = exMeta(l.exercise);
        const it = M.newItem(l.exercise, meta, l.sets);
        if (l.kind === "cardio") { it.durationMin = M.clamp(l.minutes || M.DEFAULT_CARDIO_MINUTES, 1, 600); }
        else {
          it.sets = M.clamp(l.sets || M.DEFAULT_SETS, 1, M.MAX_SETS);
          if (l.kind === "timed") it.reps = String(M.clamp(l.seconds || Number(l.reps) || 30, 5, 3600));
          else if (l.seconds) { it.reps = String(M.clamp(l.seconds, 1, 999)); it.note = "The reps here are seconds: hold for " + l.seconds + " seconds each set."; }
          else it.reps = M.cleanReps(l.reps) || M.DEFAULT_REPS;
          if (l.unit === "steps" && l.kind === "strength") it.unit = "steps";
          if (l.perSide) it.perSide = true;
          if (l.kg > 0 && l.kind === "strength") it.kg = Math.round(l.kg * 1000) / 1000;
        }
        p.days[di].items.push(it);
      });
    });
    const bad = M.validateProgramme(p);
    if (bad) { toast(bad); return; }
    state.programmes[p.id] = p;
    state.order.unshift(p.id);
    if (!state.activeId) state.activeId = p.id;
    save();
    draft.text = ""; draft.name = ""; draft.result = null; draft.weeks = 4;
    stack.length = 0; stack.push({ name: "home", params: {} }, { name: "programmes", params: {} });
    go("programme", { pid: p.id }, { replace: true });
    toast("Program created. Have a look, then tap Start Program when you're ready.");
  }

  function whatsNewUnseen() { return state.seenWhatsNew !== WHATS_NEW[0].v; }
  function header(withBack, noLogo) {
    const fresh = whatsNewUnseen();
    return '<header class="header">' +
      (withBack ? '<button class="link-back" data-act="back">‹ Back</button>' : "<span></span>") +
      (noLogo ? "<span></span>" : '<button class="header-logo-btn" data-act="home" aria-label="Home">' + logoMark("header-logo") + '</button>') +
      '<button class="menu-btn" data-act="menu" aria-label="' + (fresh ? "Menu, new updates to see" : "Menu") + '" aria-haspopup="true">' + ICON.menu +
      (fresh ? '<span class="menu-dot" aria-hidden="true"></span>' : "") + "</button></header>";
  }

  /* ================= Workouts ================= */
  let jumpOpen = false;
  let upnextOpen = false;
  const cardInfo = {};           // per exercise on the workout screen: the programme's note and where the suggestion comes from        // Home: the rest of the Up next exercises          // the Week / Day chooser under the title
  /* A finished workout keeps its own frozen copy of the plan; anything else follows the programme. */
  function workoutPlan(p, week, day) {
    const lg = L.getLog(state.logs, p.id, week, day);
    return lg && lg.plan ? M.clone(lg.plan) : M.planFor(p, week, day);
  }
  function workoutCtx(params) {
    const p = state.programmes[params.pid];
    if (!p) return null;
    const week = M.clamp(params.week, 1, p.weekCount), day = M.clamp(params.day, 0, p.dayCount - 1);
    const log = L.getLog(state.logs, p.id, week, day);
    const locked = Boolean(log && log.completedAt);
    return { p: p, week: week, day: day, log: log, plan: workoutPlan(p, week, day), frozen: Boolean(log && log.plan), locked: locked, dncDay: Boolean(log && log.dnc && !locked) };
  }
  function currentWorkout() { return route.name === "workout" ? workoutCtx(route.params) : null; }

  /* The grey guide for a set: the set before it in this workout, otherwise the same set last time. */
  /* A reused programme's previous run (6.3.0) */
  function prevRunOf(p) {
    const src = p && p.reusedFrom && state.programmes[p.reusedFrom];
    return src ? { p: src, logs: state.logs } : null;
  }
  /* Last time for this exercise: earlier weeks of this run, or the end of the previous run */
  function lastFor(ctx, it, kind) {
    const last = L.lastTime(ctx.p, state.logs, ctx.week, ctx.day, it.exercise, kind, M.planFor);
    if (last || ctx.week !== 1) return last;
    const prev = prevRunOf(ctx.p);
    if (!prev) return null;
    const l = L.lastTime(prev.p, state.logs, prev.p.weekCount + 1, ctx.day, it.exercise, kind, M.planFor);
    return l ? Object.assign(l, { prevRun: true }) : null;
  }
  /* Suggested weight for set i (6.2.0 rules), or null */
  function suggestFor(ctx, it, i, equip) {
    if (!state.settings.suggested) return null;
    try {
      return SG.suggest({ p: ctx.p, logs: state.logs, week: ctx.week, day: ctx.day, item: it, setIndex: i, equip: equip,
        planFor: M.planFor, kindFor: kindFor, targetReps: M.targetReps, isDone: (x) => L.isDone(x, "strength"),
        oneRM: state.oneRM, profile: state.profile, imperial: units() === "imperial", prevRun: prevRunOf(ctx.p) });
    } catch (e) { return null; }
  }
  function setHint(ctx, it, i, kind, last) {
    const il = ctx.log && ctx.log.items[it.id];
    if (kind === "strength") {
      const sg = suggestFor(ctx, it, i, equipOf(ctx, it));
      if (sg && sg.kg > 0) return { from: "suggest", why: sg.why, s: { kg: sg.kg, reps: M.targetReps(it.reps) } };
    }
    for (let j = i - 1; j >= 0; j--) { const s = il && il.sets[j]; if (L.isDone(s, kind)) return { from: "prev", s: s }; }
    if (last) {
      if (L.isDone(last.sets[i], kind)) return { from: "last", s: last.sets[i] };
      for (let j = last.sets.length - 1; j >= 0; j--) if (L.isDone(last.sets[j], kind)) return { from: "last", s: last.sets[j] };
    }
    return null;
  }
  /* What the tick logs: the grey numbers. null means there isn't enough to go on, so the pop-up opens instead. */
  function quickValue(it, kind, hint, equip) {
    if (kind === "cardio") {
      const min = it.durationMin || (hint && hint.s.min);
      return min ? { min: min, intensity: (hint && hint.s.intensity) || null, incline: (hint && hint.s.incline) || null } : null;
    }
    if (kind === "timed") return { sec: Number(it.reps) || 30 };
    const target = M.cleanReps(it.reps) || M.DEFAULT_REPS;
    const reps = /^\d+$/.test(target) ? Number(target)
      : hint && hint.from === "prev" ? hint.s.reps
      : hint && hint.from === "suggest" && target !== "Max" ? M.targetReps(target) : null;
    const kg = hint ? (hint.s.kg == null ? null : hint.s.kg) : null;
    const bodyweight = equip === "BW" || (hint && hint.s.kg == null);
    if (!reps || (kg == null && !bodyweight)) return null;
    return { kg: kg, reps: reps };
  }
  /* One line: the best set last time (heaviest, then most reps) */
  function lastText(last, kind, it) {
    const done = last.sets.filter((s) => L.isDone(s, kind));
    if (kind === "cardio") {
      const s = done[0];
      return [fmtNum(s.min) + " min", s.incline != null ? fmtNum(s.incline) + "% incline" : "", s.intensity ? "effort " + s.intensity : ""].filter(Boolean).join(" · ");
    }
    if (kind === "timed") return Math.max.apply(null, done.map((s) => s.sec)) + " sec" + sideText(it);
    const best = done.reduce((b, s) => (!b || (s.kg || 0) > (b.kg || 0) || ((s.kg || 0) === (b.kg || 0) && s.reps > b.reps) ? s : b), null);
    return (best.kg == null ? "Bodyweight" : fmtW(best.kg) + " " + weightUnit()) + " × " + best.reps + " " + countWord(it) + sideText(it);
  }

  function workoutCard(ctx, it, idx) {
    const meta = exMeta(it.exercise);
    const kind = L.kindOf(meta);
    const il = ctx.log && ctx.log.items[it.id];
    const equip = (il && il.equipment) || it.equipment || null;
    const last = lastFor(ctx, it, kind);
    const grey = (v) => '<span class="set-v set-v--grey">' + esc(v) + "</span>";
    const val = (v) => '<span class="set-v">' + esc(v) + "</span>";
    let done = 0;
    let rows = "";
    const machine = kind === "cardio" && meta.type === "cardio";      // treadmill, bike, rower: incline too
    const rowShape = kind === "timed" ? " set-row--one" : machine ? " set-row--three" : kind === "strength" ? " set-row--ss" : "";
    const exDnc = Boolean(il && il.dnc);
    const n = L.setsOf(it, kind);
    for (let i = 0; i < n; i++) {
      const s = il && il.sets[i];
      const isD = L.isDone(s, kind);
      if (isD) done++;
      const hint = setHint(ctx, it, i, kind, last);
      let cells;
      if (kind === "strength") {
        cells = (isD ? val(s.kg == null ? "BW" : fmtW(s.kg)) : grey(hint && hint.s.kg != null ? fmtW(hint.s.kg) : equip === "BW" || (hint && hint.s.kg == null) ? "BW" : "–")) +
          (isD ? val(s.reps) : grey(it.reps || M.DEFAULT_REPS));
      } else if (kind === "cardio") {
        cells = (isD ? val(s.min) : grey(it.durationMin || (hint && hint.s.min) || "–")) +
          (machine ? (isD ? val(s.incline != null ? fmtNum(s.incline) : "–") : grey(hint && hint.s.incline != null ? fmtNum(hint.s.incline) : "–")) : "") +
          (isD ? val(s.intensity || "–") : grey((hint && hint.s.intensity) || "–"));
      } else {
        cells = isD ? val(s.sec) : grey(it.reps || 30);
      }
      rows += '<div class="set-row' + (isD ? " set-row--done" : "") + rowShape + '">' +
        '<button class="set-main" data-act="set" data-id="' + it.id + '" data-i="' + i + '" aria-label="Set ' + (i + 1) + (isD ? ", logged. Tap to change" : ". Tap to log") + '"><span class="set-n">' + (i + 1) + "</span>" + cells + "</button>" +
        (kind === "strength" ? '<button class="set-ss" data-act="set-ss" data-id="' + it.id + '" data-i="' + i + '" aria-pressed="' + Boolean(s && s.ss) + '" aria-label="Set ' + (i + 1) + ' was a superset">SS</button>' : "") +
        '<button class="set-tick" data-act="set-tick" data-id="' + it.id + '" data-i="' + i + '" aria-pressed="' + isD + '" aria-label="' + (isD ? "Set " + (i + 1) + " done" : "Tick set " + (i + 1) + " done") + '">' + ICON.check + "</button></div>";
    }
    const unit = weightUnit();
    /* Where the suggestion for the next set comes from */
    let sgNote = "";
    if (kind === "strength" && !ctx.locked && !ctx.dncDay && !exDnc && done < n && state.settings.suggested) {
      const first = (il && il.sets ? il.sets : []).findIndex((x, j) => j < n && !L.isDone(x, kind));
      const sg = suggestFor(ctx, it, first < 0 ? done : first, equip);
      if (sg) sgNote = "Suggested " + fmtW(sg.kg) + " " + weightUnit() + (equip === "DB" ? " per hand" : "") + ": " + ({
        up: "you hit the target last week, so one step up",
        repeat: "you missed the target last week, so the same weight to try again",
        recent: "your most recent weight for this exercise",
        plan: "the starting weight written in your program",
        "up-prev": "you hit the target at the end of your last run, so one step up",
        "repeat-prev": "where your last run finished, to try again",
        learned: "worked out from your best sets last week",
        "1rm": "from your 1RM test",
        profile: "from your profile. A 1RM test makes this more accurate"
      })[sg.why] + ".";
    }
    cardInfo[it.id] = { note: it.note || "", sg: sgNote };   // shown in the ⓘ sheet
    /* The extra words are smaller so each heading stays on one line; very narrow phones get "/HAND" */
    const side = it.perSide ? "<small>/SIDE</small>" : "";
    const hand = equip === "DB" ? '<small class="hd-long">(PER HAND)</small><small class="hd-short">/HAND</small>' : "";
    const head = kind === "strength" ? "<span>SET</span><span>" + esc(unit.toUpperCase()) + hand + "</span><span>" + countWord(it).toUpperCase() + side + "</span>"
      : kind === "cardio" ? "<span>#</span><span>MIN</span>" + (machine ? "<span>INCLINE</span><span>EFFORT</span>" : "<span>EFFORT 1-10</span>")
      : "<span>SET</span><span>SECONDS" + side + "</span>";
    const tag = kind === "strength"
      ? '<button class="equip-tag equip-btn" data-act="wo-equip" data-id="' + it.id + '" aria-label="Equipment: ' + esc(equip ? TM_EQUIPMENT[equip] : "not set") + '. Tap to change">' + (equip ? EQUIP_SHORT[equip] : "Equip") + " " + ICON.down + "</button>"
      : '<span class="equip-tag">' + (kind === "cardio" ? (meta.category === "Yoga" ? "Yoga" : meta.type === "session" ? "Session" : "Cardio") : "Stretch") + "</span>";
    return '<section class="card wo-card' + (exDnc || ctx.dncDay ? " wo-card--dnc" : done === n ? " wo-card--done" : "") + '" id="card-' + it.id + '">' +
      '<h2 class="wo-ex">' + esc(it.exercise) + "</h2>" +
      '<div class="wo-tools">' + tag +
      '<button class="icon-btn" data-act="wo-info" data-id="' + it.id + '" aria-label="How to do ' + esc(it.exercise) + '">' + ICON.info + "</button>" +
      (ctx.locked || ctx.dncDay ? "" :
        '<span class="spacer"></span>' +
        '<button class="dnc-btn" data-act="wo-dnc-toggle" data-id="' + it.id + '" aria-pressed="' + exDnc + '" aria-label="Did not complete ' + esc(it.exercise) + '">DNC</button>' +
        '<span class="spacer"></span>' +
        '<button class="icon-btn move-btn" data-act="wo-move-card" data-id="' + it.id + '" data-dir="-1" aria-label="Move ' + esc(it.exercise) + ' up"' + (idx === 0 ? " disabled" : "") + ">" + ICON.up + "</button>" +
        '<button class="icon-btn move-btn" data-act="wo-move-card" data-id="' + it.id + '" data-dir="1" aria-label="Move ' + esc(it.exercise) + ' down"' + (idx === ctx.plan.items.length - 1 ? " disabled" : "") + ">" + ICON.down + "</button>" +
        '<button class="icon-btn edit-btn" data-act="wo-options" data-id="' + it.id + '" aria-label="Change ' + esc(it.exercise) + '">' + ICON.edit + "</button>") +
      "</div>" +
      (last ? '<div class="wo-last"><strong>' + (last.prevRun ? (ctx.p.continuesPhase ? "Last phase" : "Last run") : last.week === ctx.week - 1 ? "Last week" : "Week " + last.week) + ":</strong> " + esc(lastText(last, kind, it)) + (kind === "strength" && last.equipment && last.equipment !== equip ? " (" + EQUIP_SHORT[last.equipment] + ")" : "") + "</div>" : "") +
      '<div class="set-head' + rowShape + '"><span class="set-head-main">' + head + "</span>" + (kind === "strength" ? '<span class="set-head-ss">SS</span>' : "") + "<span></span></div>" +
      rows + "</section>";
  }

  /* Footer totals: only what applies to the day */
  function footerTotals(t, log, wUnit) {
    const cells = ["<span><b>" + t.setsDone + "/" + t.setsTotal + "</b>" + (t.hasStrength || !t.hasCardio ? "sets" : "rounds") + "</span>"];
    if (t.hasStrength) {
      cells.push("<span><b>" + t.reps + "</b>reps</span>");
      cells.push("<span><b>" + fmtBig(units() === "imperial" ? kgToLb(t.volumeKg) : t.volumeKg) + "</b>vol.</span>");
    }
    if (t.hasCardio) cells.push("<span><b>" + Math.floor(t.minutes / 60) + ":" + String(Math.round(t.minutes % 60)).padStart(2, "0") + "</b>cardio</span>");
    if (t.supersets) cells.push("<span><b>" + t.supersets + "</b>" + (t.supersets === 1 ? "superset" : "supersets") + "</span>");
    cells.push('<span><b id="wo-timer">' + fmtClock(L.elapsedSec(log, Date.now())) + "</b>time</span>");
    return '<div class="wo-totals" style="grid-template-columns:repeat(' + cells.length + ', minmax(0, 1fr))">' + cells.join("") + "</div>";
  }
  function backupBanner() {
    if (!L.completedCount(state.logs)) return "";
    if (state.lastBackupAt && state.lastBackupAt >= L.lastCompletedAt(state.logs)) return "";   // nothing new since the backup
    const days = state.lastBackupAt ? Math.floor((Date.now() - state.lastBackupAt) / 86400000) : null;
    if (state.lastBackupAt && days < 7) return "";
    return '<div class="banner"><span style="flex:1"><strong>' + (state.lastBackupAt ? "No backup for " + plural(days, "day") + "." : "No backup yet.") +
      "</strong> Your workouts only live on this phone.</span>" + '<button class="banner-btn" data-act="backup">Back Up</button></div>';
  }
  function isAndroid() { return /Android/i.test(navigator.userAgent); }
  function isIOS() { return /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1); }
  function isStandalone() { return window.navigator.standalone === true || (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches); }
  function iosTip() {
    if (state.settings.hideIosTip || !isIOS() || isStandalone()) return "";
    return '<div class="banner banner--teal"><span style="flex:1"><strong>iPhone tip:</strong> tap Share, then <strong>Add to Home Screen</strong>, and open TrackMate from that icon. ' +
      "Safari can clear a website's saved data if you don't visit it for a while. The Home Screen app keeps it.</span>" +
      '<button class="banner-btn" data-act="hide-ios-tip">Got it</button></div>';
  }

  /* ================= Built-in programmes (6.4.0) ================= */
  const BUILTINS = (window.TM_BUILTIN_PROGRAMMES || []);
  /* 6.7.2: new names. Keys and group ids stay the same, so saved order, history and phases are untouched. */
  const RENAMED = { lizzo: "Summer Training - LD", lockedin1: "Project: Locked In - Phase 1", lockedin2: "Project: Locked In - Phase 2", lockedin3: "Project: Locked In - Phase 3" };
  const GROUP_NAME = { "Project Locked In": "Project: Locked In" };
  const REQUESTS = ["lizzo", "rehab"];   // shown under Requests, after the other built-in programs
  const OLD_NAME = {};
  BUILTINS.forEach((b) => { if (RENAMED[b.key]) { OLD_NAME[b.key] = b.name; b.name = RENAMED[b.key]; } });
  /* Copies people already made keep up, unless they renamed them: "Lizzo - Summer Training (2)" → "Summer Training - LD (2)" */
  Object.values(state.programmes || {}).forEach((p) => {
    const old = p.builtin && OLD_NAME[p.builtin];
    if (!old || typeof p.name !== "string") return;
    const m = p.name.match(/^(.*?)( \(\d+\))?$/);
    if (m && m[1] === old) p.name = RENAMED[p.builtin] + (m[2] || "");
  });
  function builtin(key) { return BUILTINS.find((b) => b.key === key) || null; }
  /* One card per programme; Project Locked In and P90X are one card each, with their phases */
  function builtinGroups() {
    const groups = [];
    BUILTINS.forEach((b) => {
      const id = b.group || b.key;
      let g = groups.find((x) => x.id === id);
      if (!g) { g = { id: id, name: GROUP_NAME[b.group] || b.group || b.name, request: REQUESTS.includes(b.key), phases: [] }; groups.push(g); }
      g.phases.push(b);
    });
    const order = Array.isArray(state.builtinOrder) ? state.builtinOrder : [];
    return groups.sort((a, b) => {
      const ia = order.indexOf(a.id), ib = order.indexOf(b.id);
      return (ia < 0 ? 999 : ia) - (ib < 0 ? 999 : ib);
    });
  }
  function builtinCards(requests) {
    const groups = builtinGroups().filter((g) => g.request === Boolean(requests));
    return groups.map((g, i) => {
      const b = g.phases[0];
      const phased = g.phases.length > 1;
      return '<section class="card prog-card">' +
        '<div class="card-row"><h2 class="prog-name">' + esc(g.name) + "</h2></div>" +
        '<p class="muted small" style="margin:-6px 0 0">' + (phased ? g.phases.length + " phases · " + b.weekCount + " weeks each" : b.weekCount + " weeks") + " · " + plural(b.dayCount, "day") + " a week</p>" +
        '<p class="small" style="margin:0">' + esc(b.about) + "</p>" +
        '<div class="prog-actions">' +
        '<button class="btn btn-outline btn-use btn-pill btn-small" data-act="use-builtin" data-g="' + esc(g.id) + '">Use this</button>' +
        '<button class="btn btn-grey btn-pill btn-small" data-act="preview" data-key="' + b.key + '">Preview</button>' +
        '<span class="spacer"></span>' +
        '<button class="icon-btn" data-act="move-builtin" data-g="' + esc(g.id) + '" data-sec="' + (requests ? "req" : "main") + '" data-dir="-1" aria-label="Move ' + esc(g.name) + ' up"' + (i === 0 ? " disabled" : "") + ">" + ICON.up + "</button>" +
        '<button class="icon-btn" data-act="move-builtin" data-g="' + esc(g.id) + '" data-sec="' + (requests ? "req" : "main") + '" data-dir="1" aria-label="Move ' + esc(g.name) + ' down"' + (i === groups.length - 1 ? " disabled" : "") + ">" + ICON.down + "</button>" +
        "</div></section>";
    }).join("");
  }
  /* Using a built-in makes the person's own copy, so their edits never change the original */
  function copyBuiltin(b, from) {
    const now = Date.now();
    const p = {
      id: M.uid("prog"), name: uniqueName(b.name), weekCount: b.weekCount, dayCount: b.dayCount,
      days: M.clone(b.days), overrides: M.clone(b.overrides), createdAt: now, updatedAt: now,
      source: "builtin", builtin: b.key, about: b.about
    };
    if (from) { p.reusedFrom = from.id; p.continuesPhase = true; }
    state.programmes[p.id] = p;
    return p;
  }
  function startBuiltin(b) {
    const mine = Object.values(state.programmes).filter((p) => p.builtin === b.key).sort((x, y) => (y.lastUsedAt || y.updatedAt || 0) - (x.lastUsedAt || x.updatedAt || 0));
    const fresh = () => {
      const p = copyBuiltin(b);
      useProgramme(p.id);
      go("programmes", {}, { replace: route.name === "programmes" });
      if (!offerOneRM(p.name + " is now in use", true)) toast(p.name + " is now in use");
    };
    if (mine.length) {
      confirmSheet({ title: "You already have " + b.name, body: "Carry on with the one in your programs, or start a fresh run? A fresh run keeps your old workouts in Past Workouts.",
        yes: "Carry on", no: "Start a fresh run",
        onYes: () => { useProgramme(mine[0].id); render(); toast(mine[0].name + " is now in use"); }, onNo: fresh });
    } else fresh();
  }
  function phaseSheet(g, then) {
    openSheet("<h2>" + esc(g.name) + '</h2><p class="muted small">Which phase? Most people start at Phase 1. Finishing a phase moves you on to the next one by itself.</p>' +
      '<div class="phase-list">' + g.phases.map((b) => '<button class="btn btn-outline btn-block" data-act="phase-pick" data-key="' + b.key + '">Phase ' + b.phase + (b.phase === 1 ? " (start here)" : "") + "</button>").join("") + "</div>" +
      '<button class="btn btn-outline btn-block" data-act="sheet-close">Cancel</button>', {
      onAct(act, el) { if (act !== "phase-pick") return; closeSheet(); then(builtin(el.dataset.key)); return true; }
    });
  }
  /* Finishing a phase starts the next one, picking up from the weights you finished on */
  function nextPhase(p) {
    const b = p.builtin && builtin(p.builtin);
    const nb = b && b.next && builtin(b.next);
    if (!nb) return null;
    // Already moved on (e.g. the last day was reopened and completed again): don't make a second copy
    if (Object.values(state.programmes).some((x) => x.reusedFrom === p.id && x.builtin === nb.key)) return false;
    const np = copyBuiltin(nb, p);
    useProgramme(np.id);
    return np;
  }

  const SCREENS = {
    home() {
      const p = activeProgramme();
      const name = firstName();
      let upnext = "";
      if (p) {
        const n = nextUp(p);
        const plan = workoutPlan(p, n.week, n.day);
        const lg = L.getLog(state.logs, p.id, n.week, n.day);
        const started = L.hasAnything(lg) && !(lg && lg.completedAt);
        /* No preview rows until asked: a mint pill opens the full list */
        const count = plan.items.length;
        const preview = count
          ? '<button class="upnext-pill" data-act="upnext-more" aria-expanded="' + upnextOpen + '" aria-controls="upnext-list">' +
            (upnextOpen ? "Hide all exercises" : "Preview all exercises") + ICON.down + "</button>" +
            (upnextOpen ? '<ol class="upnext-list" id="upnext-list">' + plan.items.map((it) => '<li><div class="upnext-row"><span class="upnext-ex">' + esc(it.exercise) + '</span><span class="upnext-dose">' + esc(itemSummary(it)) + "</span></div></li>").join("") + "</ol>" : "")
          : "";
        upnext = '<section class="card card--upnext" aria-label="Up next">' +
          '<div><span class="upnext-label">UP NEXT</span><p class="upnext-prog">' + esc(p.name) + '</p><p class="upnext-prog">Week ' + n.week + " of " + p.weekCount + "</p></div>" +
          '<div><h2 class="upnext-title">Day ' + (n.day + 1) + " — " + esc(titleParts(plan.title)[0]) + "</h2>" +
          (titleParts(plan.title)[1] ? '<p class="upnext-sub">' + esc(titleParts(plan.title)[1]) + "</p>" : "") +
          (count ? "" : '<p class="muted small" style="margin:4px 0 0">No exercises yet</p>') + "</div>" +
          preview +
          (n.finished ? '<p class="small" style="margin:0"><strong>Every workout in this program is done.</strong> Well done!</p>' : "") +
          (plan.items.length
            ? '<button class="btn btn-teal btn-block" data-act="open-workout" data-pid="' + p.id + '" data-week="' + n.week + '" data-day="' + n.day + '">' + (n.finished ? "View Last Workout" : started ? "Continue Workout" : "Start Workout") + "</button>"
            : '<button class="btn btn-teal btn-block" data-act="open-day" data-pid="' + p.id + '" data-week="' + n.week + '" data-day="' + n.day + '">Add exercises to this day</button>') +
          "</section>";
      }
      const fresh = !Object.keys(state.programmes).length;
      const tm5 = fresh ? tm5Status() : null;
      const profileNudge = !state.profile.name && !(tm5 && tm5.found)
        ? '<div class="banner">Set up your profile so TrackMate knows your units and can greet you by name.</div>' : "";
      const importCard = !fresh ? "" : (tm5 && tm5.found)
        ? '<section class="card import-card"><strong>Your TrackMate 5 workouts are on this phone.</strong><span class="small muted">Bring your programs and every workout you\'ve logged across to TrackMate 6.</span>' +
          '<button class="btn btn-teal btn-block" data-act="menu-go" data-to="import5">Bring Them Across</button></section>'
        : '<button class="text-btn" style="align-self:center" data-act="menu-go" data-to="import5">Coming from TrackMate 5? Bring your workouts across ›</button>';
      return '<main class="screen screen--home">' + header(false, true) +
        '<span class="welcome-logo" role="img" aria-label="TrackMate"><svg viewBox="0 0 417 415" aria-hidden="true"><path d="' + LOGO_PATH + '"/></svg><span class="logo-word"></span></span>' +
        '<h1 class="welcome-title">' + (name ? "Welcome back, " + esc(name) + "!" : "Welcome!") + "</h1>" +
        '<p class="welcome-tagline">TrackMate: Your Training Buddy.</p>' +
        profileNudge + backupBanner() + iosTip() + awayCard(p) + (fresh && tm5 && tm5.found ? importCard : "") + upnext +
        '<button class="btn btn-outline btn-block" data-act="go" data-to="programmes">Select or Import a Program</button>' +
        '<button class="btn btn-outline btn-block" data-act="go" data-to="history">Past Workouts &amp; Progress</button>' +
        '<button class="btn btn-outline btn-block" data-act="go" data-to="profile">' + (state.profile.name ? "Edit Profile &amp; Preferences" : "Set Up Profile &amp; Preferences") + "</button>" +
        (fresh && !(tm5 && tm5.found) ? importCard : "") +
        '<p class="footer-note"><span class="footer-version">Version ' + VERSION + '</span><br><span class="footer-copy">© ' +
        new Date().getFullYear() + " TrackMate. All rights reserved.</span></p></main>";   // the year moves on by itself each 1 January
    },

    profile() {
      const pr = state.profile, s = state.settings;
      const imp = s.units === "imperial";
      const w = pr.weightKg ? round1(imp ? kgToLb(pr.weightKg) : pr.weightKg) : "";
      const ftin = pr.heightCm ? cmToFtIn(pr.heightCm) : { ft: "", inch: "" };
      const seg = (group, val, label, cur) => '<button type="button" data-act="seg" data-group="' + group + '" data-val="' + val + '" aria-pressed="' + (cur === val) + '">' + label + "</button>";
      return '<main class="screen">' + header(true) +
        '<h1 class="screen-title">Profile &amp; Preferences</h1><p class="screen-subtitle">Used for your units and as a starting point for suggested weights. It stays on this phone.</p>' +
        '<form class="card" id="profile-form" novalidate>' +
        '<label class="field"><span class="field-label">Name</span><input id="pf-name" autocomplete="given-name" maxlength="40" value="' + esc(pr.name) + '"></label>' +
        '<div class="field"><span class="field-label">Sex</span><div class="segmented" data-group="sex">' + seg("sex", "male", "Male", pr.sex) + seg("sex", "female", "Female", pr.sex) + "</div></div>" +
        '<div class="field"><span class="field-label">Weights in</span><div class="segmented" data-group="units">' + seg("units", "metric", "Kilograms (kg)", s.units) + seg("units", "imperial", "Pounds (lb)", s.units) + "</div></div>" +
        '<div class="field"><span class="field-label">Height in</span><div class="segmented" data-group="heightUnit">' + seg("heightUnit", "cm", "Centimetres", s.heightUnit) + seg("heightUnit", "ftin", "Feet & inches", s.heightUnit) + "</div>" +
        '<div class="input-suffix" data-height="cm"' + (s.heightUnit === "cm" ? "" : " hidden") + '><input id="pf-cm" inputmode="decimal" aria-label="Height in centimetres" value="' + (pr.heightCm ? Math.round(pr.heightCm) : "") + '"><span>cm</span></div>' +
        '<div class="field-row" data-height="ftin"' + (s.heightUnit === "ftin" ? "" : " hidden") + '><div class="field input-suffix"><input id="pf-ft" inputmode="numeric" aria-label="Feet" value="' + ftin.ft + '"><span>ft</span></div>' +
        '<div class="field input-suffix"><input id="pf-in" inputmode="numeric" aria-label="Inches" value="' + ftin.inch + '"><span>in</span></div></div>' +
        '<span class="error-text" id="err-height" hidden></span></div>' +
        '<div class="field-row"><label class="field"><span class="field-label">Weight</span><span class="input-suffix"><input id="pf-weight" inputmode="decimal" value="' + w + '"><span id="pf-wunit">' + weightUnit() + "</span></span></label>" +
        '<label class="field"><span class="field-label">Age</span><input id="pf-age" inputmode="numeric" value="' + (pr.age || "") + '"></label></div>' +
        '<span class="error-text" id="err-weight" hidden></span>' +
        '<p class="hint" id="pf-bmi">' + (bmi(pr) ? "BMI " + bmi(pr) + " (a rough guide only)" : "BMI appears once height and weight are in.") + "</p>" +
        "</form>" +
        '<p class="section-label">Preferences</p><section class="card">' + settingsToggles() + "</section>" +
        '<button class="btn btn-teal btn-block" data-act="save-profile">Save Profile</button>' +
        '<button class="btn btn-outline btn-block" data-act="go" data-to="onerm">' + (Object.keys(state.oneRM).length ? "Retest my 1RM" : "Do a 1RM Test") + "</button></main>";
    },

    settings() {
      const s = state.settings;
      const seg = (group, val, label, cur) => '<button type="button" data-act="setting" data-key="' + group + '" data-val="' + val + '" aria-pressed="' + (cur === val) + '">' + label + "</button>";
      const p = activeProgramme();
      return '<main class="screen">' + header(true) +
        '<h1 class="screen-title">Settings</h1>' +
        '<section class="card"><div class="field"><span class="field-label">Units</span><div class="segmented">' + seg("units", "metric", "kg", s.units) + seg("units", "imperial", "lb", s.units) + "</div></div>" +
        settingsToggles(true) + "</section>" +
        '<button class="btn btn-outline btn-block" data-act="go" data-to="profile">Edit Profile &amp; Preferences</button>' +
        (Object.keys(state.oneRM).length
          ? '<button class="btn btn-outline btn-block btn-with-pill" data-act="go" data-to="onerm" aria-label="Retest My 1RM, completed">Retest My 1RM<em class="menu-pill menu-pill--done">Completed</em></button>'
          : '<button class="btn btn-outline btn-block btn-with-pill" data-act="go" data-to="onerm" aria-label="Do a 1RM Test, not done yet">Do a 1RM Test<em class="menu-pill">Not done yet</em></button>') +
        '<button class="btn btn-outline btn-block" data-act="edit-active"' + (p ? "" : " disabled") + ">" + (p ? "Edit Current Program" : "Edit Current Program (none in use yet)") + "</button>" +
        '<button class="btn btn-outline btn-block" data-act="go" data-to="equipment">Equipment Key</button>' +
        '<button class="btn btn-outline btn-block" data-act="go" data-to="help">Help &amp; FAQ</button>' +
        '<p class="section-label">Your data</p>' +
        '<section class="card"><p class="small" style="margin:0">Everything is saved on this phone only.<br><strong>Last backup: ' +
        (state.lastBackupAt ? fmtDate(state.lastBackupAt) + " (" + since(state.lastBackupAt) + ")" : "never") + ".</strong></p>" +
        '<button class="btn btn-teal btn-block" data-act="backup">' + ICON.download + " Back Up Everything</button>" +
        '<button class="btn btn-outline btn-block" data-act="restore">Restore from a Backup</button>' +
        '<button class="btn btn-outline btn-block" data-act="export-csv">Export Workouts to a Spreadsheet</button>' +
        '<button class="btn btn-outline btn-block" data-act="go" data-to="import5">Bring Across from TrackMate 5</button>' +
        '<p class="hint" style="margin:0">A backup is one file with your profile, settings, programs and every workout you\'ve logged. ' + (isIOS() ? "Choose <strong>Save to Files</strong> (or iCloud Drive), or email it to yourself." : "It goes into your <strong>Downloads</strong> folder. Copy it to Google Drive or email it to yourself, so it\'s safe if you lose your phone.") +
        " Restoring replaces what\'s on this phone with the backup. The spreadsheet is a copy of your workouts to look at in Excel, Google Sheets or Numbers; it isn\'t a backup.</p></section>" +
        '<p class="section-label">Programs from friends</p>' +
        '<section class="card"><p class="small" style="margin:0">Got a program file from a friend?<br>Save it to your phone, then tap below.</p>' +
        '<button class="btn btn-teal btn-block" data-act="import-prog">Import a Program from a Friend</button>' +
        '<p class="hint" style="margin:0">To send one of yours, open it in <strong>Programs</strong> and tap <strong>Save or Send Program</strong>.</p></section>' +
        '<button class="btn btn-danger btn-block" data-act="reset-all">Reset All Data</button>' +
        '<input type="file" id="restore-file" hidden><input type="file" id="import-file" hidden>' +
        '<p class="footer-note">TrackMate ' + VERSION + "</p></main>";
    },

    /* 6.7.0: write or dictate a workout as a list */
    typein() {
      const d = draft;
      return '<main class="screen">' + header(true) +
        '<h1 class="screen-title">' + (d.source === "ai" ? "Paste the Answer" : "Type or Say It") + "</h1>" +
        '<p class="screen-subtitle">' + (d.source === "ai" ? "Here's your AI's answer. Change anything you like, then tap Make My Program." : "Write your workout as a list, or tap the microphone on your keyboard and say it.") + "</p>" +
        '<label class="field"><span class="sr-only">Your workout</span><textarea class="input ti-area" id="ti-text" rows="12" spellcheck="false" placeholder="' +
        esc("Day 1 Upper\nBench press 3x10 60kg\nSeated row 3x12\nPlank 3x45s\n\nDay 2 Lower\nSquat 4x8 80kg\nWalking lunges 3x12 each side") + '">' + esc(d.text) + "</textarea></label>" +
        '<p class="ti-tip">One exercise per line, like <strong>Squat 4x8 80kg</strong>. Start each day with <strong>Day 1</strong>, <strong>Day 2</strong>… Weights are optional.</p>' +
        '<div class="field-row"><label class="field"><span class="field-label">Weeks</span><select class="input" id="ti-weeks">' +
        Array.from({ length: M.MAX_WEEKS }, (_, i) => '<option value="' + (i + 1) + '"' + (d.weeks === i + 1 ? " selected" : "") + ">" + (i + 1) + "</option>").join("") + "</select></label>" +
        '<label class="field" style="flex:2"><span class="field-label">Name</span><input class="input" id="ti-name" maxlength="40" placeholder="For example Summer Strength" value="' + esc(d.name) + '"></label></div>' +
        '<span class="error-text" id="ti-err" hidden></span>' +
        '<button class="btn btn-teal btn-block" data-act="ti-make">Make My Program</button>' +
        "</main>";
    },
    /* 6.7.0: a request to copy into the person's own AI app, then paste its answer back */
    ownai() {
      const a = aiPrefs(), photo = draft.aiMode === "photo";
      const chips = (key, vals, multi) => '<div class="ai-chips" role="group">' + vals.map(([v, label]) => {
        const on = multi ? a[key].includes(v) : a[key] === v;
        return '<button class="ai-chip" data-act="ai-pick" data-key="' + key + '" data-val="' + esc(String(v)) + '"' + (multi ? ' data-multi="1"' : "") + ' aria-pressed="' + on + '">' + esc(label) + "</button>";
      }).join("") + "</div>";
      const q = (label, body) => '<div class="ai-q"><span class="field-label">' + label + "</span>" + body + "</div>";
      return '<main class="screen">' + header(true) +
        '<h1 class="screen-title">Use Your Own AI</h1>' +
        '<p class="screen-subtitle">Copy a request into Claude, ChatGPT or Gemini, then paste its answer back here.</p>' +
        '<div class="segmented" role="group" aria-label="What should the AI do?"><button data-act="ai-mode" data-mode="design" aria-pressed="' + !photo + '">Design One for Me</button><button data-act="ai-mode" data-mode="photo" aria-pressed="' + photo + '">Read a Photo</button></div>' +
        (photo
          ? '<section class="card"><ol class="ai-steps">' +
              "<li><span>1</span><span>Tap <strong>Copy Request</strong>.</span></li>" +
              "<li><span>2</span><span>Open Claude, ChatGPT or Gemini. Paste it and add your photo or screenshot.</span></li>" +
              "<li><span>3</span><span>Tap the <strong>Copy</strong> button on its answer's code box.</span></li>" +
              "<li><span>4</span><span>Come back and tap <strong>Paste the Answer</strong>. You'll check it before anything is saved.</span></li></ol></section>" +
            '<p class="cp-note">Your photo goes to the AI app you choose, never to TrackMate.</p>'
          : '<section class="card ai-form">' +
              q("Days per week", chips("days", [[2, "2"], [3, "3"], [4, "4"], [5, "5"], [6, "6"]])) +
              q("How many weeks", chips("weeks", [[4, "4"], [6, "6"], [8, "8"]])) +
              q("Time per workout", chips("minutes", [[30, "30 min"], [45, "45 min"], [60, "60 min"], [75, "75+ min"]])) +
              q("Main goal", chips("goal", [["strength", "Strength"], ["muscle", "Muscle"], ["fitness", "General fitness"]])) +
              q("Experience", chips("level", [["new", "New to it"], ["some", "Some"], ["lots", "A lot"]])) +
              q("Equipment you have", chips("equip", [["DB", "Dumbbells"], ["BB", "Barbell & rack"], ["KB", "Kettlebells"], ["CBL", "Cables & machines"], ["BND", "Bands"], ["BW", "Just bodyweight"]], true)) +
              q("Anything to avoid? (optional)", '<input class="input" id="ai-avoid" maxlength="120" placeholder="For example bad left knee, no jumping" value="' + esc(a.avoid) + '">') +
            "</section>") +
        '<button class="btn btn-teal btn-block" data-act="ai-copy">Copy Request</button>' +
        (draft.aiMode === "photo" ? "" : '<p class="hint ai-hint">When the AI answers, tap the <strong>Copy</strong> button on its code box, then come back here.</p>') +
        '<button class="btn btn-outline btn-block" data-act="ai-paste">Paste the Answer</button>' +
        '<details class="card ai-show"><summary>What the request says</summary><pre class="ai-pre">' + esc(aiRequest()) + "</pre></details>" +
        "</main>";
    },
    /* 6.7.0: what TrackMate understood, before anything is saved */
    checkprog() {
      const d = draft, r = d.result;
      if (!r) return '<main class="screen">' + header(true) + '<h1 class="screen-title">Check Your Program</h1><p class="muted">Nothing to check yet.</p></main>';
      const open = r.days.reduce((n, day) => n + day.lines.filter((l) => !l.skip && !l.exercise).length, 0);
      return '<main class="screen">' + header(true) +
        '<h1 class="screen-title">Check Your Program</h1>' +
        '<p class="screen-subtitle">Here\'s what TrackMate understood. Fix anything that\'s off, then create it.</p>' +
        (d.source === "ai" && d.aiMade === "design" ? '<p class="cp-note">Made with an AI. If you have an injury or a health condition, check it with a professional first.</p>' : "") +
        r.days.map((day, di) => '<section class="card cp-day"><p class="cp-day-title">Day ' + (di + 1) + (day.title ? " · " + esc(day.title) : "") + "</p>" +
          day.lines.map((l, li) => checkRow(l, di, li)).join("") + "</section>").join("") +
        (r.notes.length ? '<section class="card cp-notes"><p class="small" style="margin:0"><strong>Not read</strong> (left out):</p><ul>' + r.notes.slice(0, 8).map((t) => "<li>" + esc(t) + "</li>").join("") + "</ul></section>" : "") +
        '<p class="muted small" style="margin:0">' + plural(d.weeks, "week") + ", " + plural(r.days.length, "day") + " a week. " +
        (r.days.some((day) => day.lines.some((l) => !l.skip && l.kg)) ? "Weights you wrote become Week 1\'s suggestions." : "TrackMate suggests weights from your 1RM test and profile, as usual.") + "</p>" +
        (open ? '<p class="cp-open">' + plural(open, "exercise") + " still to check.</p>" : "") +
        '<button class="btn btn-teal btn-block" data-act="cp-create"' + (open ? " disabled" : "") + ">Create Program</button>" +
        '<button class="btn btn-grey btn-block" data-act="back">Back to the Text</button>' +
        "</main>";
    },
    whatsnew() {
      if (whatsNewUnseen()) { state.seenWhatsNew = WHATS_NEW[0].v; save(); }   // seen: the dot and pill go
      return '<main class="screen">' + header(true) +
        '<h1 class="screen-title">What\'s New</h1><p class="screen-subtitle">What changed in each update, newest first.</p>' +
        WHATS_NEW.map((n, i) => '<section class="card wn-card"><div class="wn-head"><h2 class="wn-ver">Version ' + esc(n.v) + '</h2><span class="wn-date">' + esc(n.date) + "</span>" +
          (i === 0 ? '<em class="menu-pill menu-pill--new wn-latest">Latest</em>' : "") + "</div>" +
          '<ul class="wn-list">' + n.items.map((x) => "<li>" + esc(x) + "</li>").join("") + "</ul></section>").join("") +
        "</main>";
    },
    equipment() {
      const rows = EQUIP.map((c) => '<div class="key-row"><span class="equip-tag">' + EQUIP_SHORT[c] + "</span>" + esc(TM_EQUIPMENT[c]) + "</div>").join("");
      return '<main class="screen">' + header(true) + '<h1 class="screen-title">Equipment Key</h1>' +
        '<p class="screen-subtitle">The tag on each exercise shows what it uses. Dumbbell weights are per hand.</p>' +
        '<section class="card" style="gap:2px">' + rows + "</section></main>";
    },

    programmes() {
      const all = programmeList();
      /* 6.7.2: Current and Completed. Completed = every workout done, the same rule as Past Workouts. */
      const cardsFor = (list, done) => list.map((p, i) => {
        const active = p.id === state.activeId;
        const finishedAt = done ? Object.values(state.logs[p.id] || {}).reduce((m, lg) => Math.max(m, (lg && (lg.completedAt || lg.dncAt)) || 0), 0) : 0;
        return '<section class="card prog-card' + (done ? " prog-card--done" : active ? " prog-card--active" : "") + '">' +
          '<div class="card-row"><h2 class="prog-name">' + esc(p.name) + "</h2>" + (active ? '<span class="badge">In use</span>' : "") +
          (done ? '<span class="trophy" role="img" aria-label="Completed" title="Completed">' + TROPHY + "</span>" : "") + "</div>" +
          '<p class="muted small" style="margin:-6px 0 0">' + fmtWeeksDays(p) + (done && finishedAt ? " · completed " + esc(fmtDate(finishedAt)) : " · edited " + since(p.updatedAt)) + "</p>" +
          '<div class="prog-actions">' +
          (active ? '<button class="btn btn-teal btn-pill btn-small" data-act="open-prog" data-pid="' + p.id + '">Open</button>'
                  : '<button class="btn btn-outline btn-use btn-pill btn-small" data-act="use-prog" data-pid="' + p.id + '">Use this</button>' +
                    '<button class="btn btn-grey btn-pill btn-small" data-act="open-prog" data-pid="' + p.id + '">Edit</button>') +
          '<span class="spacer"></span>' +
          '<button class="icon-btn" data-act="move-prog" data-pid="' + p.id + '" data-sec="' + (done ? "done" : "cur") + '" data-dir="-1" aria-label="Move ' + esc(p.name) + ' up"' + (i === 0 ? " disabled" : "") + ">" + ICON.up + "</button>" +
          '<button class="icon-btn" data-act="move-prog" data-pid="' + p.id + '" data-sec="' + (done ? "done" : "cur") + '" data-dir="1" aria-label="Move ' + esc(p.name) + ' down"' + (i === list.length - 1 ? " disabled" : "") + ">" + ICON.down + "</button>" +
          "</div></section>";
      }).join("");
      const current = all.filter((p) => !progDone(p)), finished = all.filter((p) => progDone(p));
      const cards = cardsFor(current, false), doneCards = cardsFor(finished, true);
      return '<main class="screen">' + header(true) +
        '<h1 class="screen-title">Programs</h1><p class="screen-subtitle">Build your own, or bring in a program someone shared with you.</p>' +
        '<button class="btn btn-teal btn-block" data-act="new-prog">Create Your Program</button>' +
        '<button class="btn btn-gold btn-block" data-act="import-prog">Import a Program from a Friend</button>' +
        '<p class="section-label">Current programs</p>' +
        (cards || (doneCards ? '<section class="card"><p class="muted" style="margin:0">No program on the go. Choose one below, or tap <strong>Create Your Program</strong>.</p></section>'
                             : '<section class="card"><p class="muted" style="margin:0">You haven\'t built a program yet. Tap <strong>Create Your Program</strong> to start.</p></section>')) +
        (doneCards ? foldSection("done", "Completed programs", finished.length, doneCards) : "") +
        foldSection("builtin", "Built-in programs", builtinGroups().filter((g) => !g.request).length, builtinCards(false)) +
        (builtinCards(true) ? foldSection("req", "Requests", builtinGroups().filter((g) => g.request).length, builtinCards(true)) : "") +
        '<p class="hint" style="margin:0">Got a program from a friend? Save the file they sent, then tap <strong>Import a Program from a Friend</strong> and choose it.</p>' +
        '<input type="file" id="import-file" hidden></main>';
    },

    programme(params) {
      const p = state.programmes[params.pid];
      if (!p) return SCREENS.programmes();
      const active = p.id === state.activeId;
      const cols = "44px repeat(" + p.dayCount + ", minmax(58px, 1fr))";
      let grid = '<div class="grid-head"></div>';
      for (let d = 0; d < p.dayCount; d++) grid += '<div class="grid-head">DAY ' + (d + 1) + "</div>";
      const done = state.logs[p.id] || {};
      for (let w = 1; w <= p.weekCount; w++) {
        grid += '<div class="grid-week">Wk ' + w + "</div>";
        for (let d = 0; d < p.dayCount; d++) {
          const plan = M.planFor(p, w, d);
          const changed = M.isChanged(p, w, d);
          const isDone = done[w + "-" + d] && done[w + "-" + d].completedAt;
          const cls = isDone ? "cell--done" : changed ? "cell--changed" : w === 1 ? "cell--base" : "";
          const label = plan.items.length ? plan.title : "Empty";
          const state_ = isDone ? "done" : changed ? "changed for this week" : w === 1 ? "Week 1 plan" : "same as Week 1";
          grid += '<button class="cell ' + cls + (plan.items.length ? "" : " cell--empty") + '" data-act="open-day" data-pid="' + p.id + '" data-week="' + w + '" data-day="' + d + '" aria-label="Week ' + w + ", Day " + (d + 1) + ": " + esc(label) + ", " + state_ + '">' + esc(titleParts(label)[0]) + "</button>";
        }
      }
      return '<main class="screen">' + header(true) +
        '<div class="card-row"><h1 class="screen-title">' + esc(p.name) + "</h1>" + (active ? '<span class="badge">In use</span>' : "") + "</div>" +
        '<p class="screen-subtitle">' + fmtWeeksDays(p) + ". Tap any day to edit it.</p>" +
        '<button class="btn btn-teal btn-block" data-act="start-prog" data-pid="' + p.id + '">' + (Object.values(state.logs[p.id] || {}).some((lg) => lg.completedAt || lg.dnc || L.hasAnything(lg)) ? "Continue Program" : "Start Program") + "</button>" +
        '<section class="card"><div class="grid-wrap"><div class="week-grid" style="grid-template-columns:' + cols + '">' + grid + "</div></div></section>" +
        '<div class="legend"><span><i style="background:var(--tm-card);border:1.5px solid var(--tm-border)"></i>Week 1 plan</span>' +
        '<span><i style="background:var(--tm-segment)"></i>Same as Week 1</span>' +
        '<span><i style="background:var(--tm-amber-soft);border:1.5px solid var(--tm-amber-line)"></i>Changed for that week</span></div>' +
        '<section class="card">' +
        '<div class="switch-row"><span>Weeks</span><div class="stepper"><button class="icon-btn" data-act="weeks" data-pid="' + p.id + '" data-dir="-1" aria-label="One week fewer"' + (p.weekCount <= 1 ? " disabled" : "") + ">" + ICON.minus + "</button><output>" + p.weekCount + '</output><button class="icon-btn" data-act="weeks" data-pid="' + p.id + '" data-dir="1" aria-label="One more week"' + (p.weekCount >= M.MAX_WEEKS ? " disabled" : "") + ">" + ICON.plus + "</button></div></div>" +
        '<div class="switch-row"><span>Days a week</span><div class="stepper"><button class="icon-btn" data-act="days" data-pid="' + p.id + '" data-dir="-1" aria-label="One day fewer"' + (p.dayCount <= 1 ? " disabled" : "") + ">" + ICON.minus + "</button><output>" + p.dayCount + '</output><button class="icon-btn" data-act="days" data-pid="' + p.id + '" data-dir="1" aria-label="One more day"' + (p.dayCount >= M.MAX_DAYS ? " disabled" : "") + ">" + ICON.plus + "</button></div></div>" +
        '<p class="hint" style="margin:0">Up to ' + M.MAX_WEEKS + " weeks and " + M.MAX_DAYS + " days. New weeks follow Week 1.</p></section>" +
        '<div class="btn-row"><button class="btn btn-outline btn-small" data-act="copy-week" data-pid="' + p.id + '"' + (p.weekCount < 2 ? " disabled" : "") + ">Copy a week…</button>" +
        '<button class="btn btn-outline btn-small" data-act="rename-prog" data-pid="' + p.id + '">Rename</button></div>' +
        '<button class="btn btn-outline btn-block" data-act="export-prog" data-pid="' + p.id + '">' + ICON.download + " Save or Send Program</button>" +
        '<button class="btn btn-danger btn-block" data-act="delete-prog" data-pid="' + p.id + '">Delete Program</button></main>';
    },

    day(params) {
      const p = state.programmes[params.pid];
      if (!p) return SCREENS.programmes();
      const week = params.week, day = params.day;
      if (!edit || edit.pid !== p.id || edit.week !== week || edit.day !== day) {
        edit = { pid: p.id, week: week, day: day, plan: M.planFor(p, week, day), dirty: false };
      }
      const plan = edit.plan;
      const changed = M.isChanged(p, week, day);
      const dayLog = L.getLog(state.logs, p.id, week, day);
      const dayLogged = Boolean(dayLog && dayLog.plan);
      let status;
      if (p.weekCount === 1) status = "";
      else if (week === 1) status = "This is the Week 1 plan. Later weeks follow it unless you change them.";
      else if (changed) status = "Changed for Week " + week + ".";
      else status = "Same as Week 1. Changes ask where they should go.";
      const first = week === 1 && day === 0;
      const last = week === p.weekCount && day === p.dayCount - 1;
      const rows = plan.items.map((it, i) => {
        const meta = exMeta(it.exercise);
        return '<button class="ex-row" data-act="item" data-i="' + i + '"><span class="ex-num">' + (i + 1) + "</span>" +
          '<span class="ex-main"><span class="ex-name">' + esc(it.exercise) + '</span><span class="ex-detail">' + esc(itemSummary(it)) +
          (builderWeight(it) ? ' · <span class="ex-sugg">suggested ' + fmtW(builderWeight(it)) + " " + weightUnit() + (it.equipment === "DB" ? " per hand" : "") + "</span>" : "") +
          (it.note ? " · " + esc(it.note) : "") + "</span></span>" +
          (it.equipment ? '<span class="equip-tag">' + EQUIP_SHORT[it.equipment] + "</span>" : (meta.type === "strength" ? "" : '<span class="equip-tag">' + (isCardioType(meta.type) ? "Cardio" : "Stretch") + "</span>")) +
          "</button>";
      }).join("");
      return '<main class="screen">' + header(true) +
        '<div class="day-switch"><button class="icon-btn" data-act="day-step" data-dir="-1" aria-label="Previous day"' + (first ? " disabled" : "") + ">" + ICON.left + "</button>" +
        "<strong>Week " + week + " · Day " + (day + 1) + "</strong>" +
        '<button class="icon-btn" data-act="day-step" data-dir="1" aria-label="Next day"' + (last ? " disabled" : "") + ">" + ICON.right + "</button></div>" +
        '<label class="field"><span class="field-label">Day name</span><input id="day-title" class="input" maxlength="40" value="' + esc(plan.title) + '" placeholder="For example Push, Legs or Upper A: Strength"></label>' +
        (status ? '<p class="hint" style="margin:-4px 0 0">' + esc(status) + (changed && week > 1 ? ' <button class="text-btn" data-act="reset-day" style="padding:0 4px">Go back to the Week 1 plan</button>' : "") + "</p>" : "") +
        '<p class="section-label">' + esc(p.name) + "</p>" +
        (rows || '<p class="muted small" style="margin:0">No exercises yet.</p>') +
        (state.settings.suggested && !Object.keys(state.oneRM).length && plan.items.some((it) => SG.liftFor(it.exercise) && kindFor(it.exercise) === "strength")
          ? '<p class="hint" style="margin:0">Do a 1RM test to see a suggested weight for each exercise here. <button class="text-btn" data-act="go" data-to="onerm" style="padding:0 4px">1RM Test</button></p>' : "") +
        '<button class="add-row" data-act="picker">+ Add exercise</button>' +
        (dayLogged ? '<p class="hint" style="margin:0">You\'ve completed this workout, so changes here don\'t alter what you logged.</p>' : "") +
        '<button class="text-btn" style="align-self:flex-start" data-act="open-workout" data-pid="' + p.id + '" data-week="' + week + '" data-day="' + day + '">Open this workout ›</button>' +
        (edit.dirty ? '<div class="unsaved" role="status"><span>Unsaved changes</span><span style="display:flex;gap:6px"><button class="btn btn-small" style="background:transparent;color:inherit;border-color:rgba(255,255,255,.4)" data-act="discard-day">Discard</button><button class="btn btn-teal btn-small" data-act="save-day">Save</button></span></div>' : "") +
        "</main>";
    },

    history() {
      const series = Object.values(state.programmes)
        .map((p) => ({ p: p, info: L.seriesInfo(p, state.logs) }))
        .filter((x) => x.info.active)
        .sort((a, b) => (b.info.touched || 0) - (a.info.touched || 0));
      if (!series.length) {
        return '<main class="screen">' + header(true) + '<h1 class="screen-title">Past Workouts</h1>' +
          '<section class="card"><p class="muted" style="margin:0">No workouts yet. Log a workout and it appears here, with your progress for each exercise.</p></section>' +
          '<button class="btn btn-teal btn-block" data-act="continue">Continue to Workouts</button></main>';
      }
      if (!hist.pid || !series.some((x) => x.p.id === hist.pid)) { hist.pid = series[0].p.id; hist.ex = null; hist.sel = null; }
      const p = state.programmes[hist.pid];
      const card = ({ p: sp, info }, kind, active) =>
        '<button class="card hist-series hist-series--' + kind + (active ? " hist-series--active" : "") + '" data-act="open-series" data-pid="' + sp.id + '"><span class="hist-text"><span class="hist-title">' + esc(sp.name) +
        (kind === "going" ? (sp.id === state.activeId ? ' <span class="badge">Active</span>' : ' <span class="badge badge--grey">In progress</span>') : "") +
        '</span><span class="hist-meta hist-meta--lines">' +
        seriesLines(info) + "</span></span>" + ICON.right + "</button>";
      /* A programme counts as completed once every workout in it is done (or marked did not complete) */
      const done = series.filter((x) => nextUp(x.p).finished), going = series.filter((x) => !nextUp(x.p).finished);
      return '<main class="screen">' + header(true) + '<h1 class="screen-title">Past Workouts &amp; Progress</h1>' +
        '<p class="section-label">Progress</p>' + progressCard(p, series) +
        (going.length ? '<p class="section-label">In progress</p>' + going.map((x) => card(x, "going", x.p.id === state.activeId)).join("") : "") +
        (done.length ? '<p class="section-label">Your completed programs</p>' + done.map((x) => card(x, "done")).join("") : "") + "</main>";
    },

    series(params) {
      const p = state.programmes[params.pid];
      if (!p) return SCREENS.history();
      const info = L.seriesInfo(p, state.logs);
      /* Most recent first (as done), or in the programme's own order: Week 1 Day 1, Week 1 Day 2… */
      const byPlan = state.settings.histSort === "plan";
      const list = L.workoutsOf(p, state.logs, M.planFor, kindFor);
      if (byPlan) list.sort((a, b) => a.week - b.week || a.day - b.day);
      const sorter = list.length > 1 ? '<div class="segmented hist-sort" role="group" aria-label="Order of workouts">' +
        '<button type="button" data-act="setting" data-key="histSort" data-val="recent" aria-pressed="' + !byPlan + '">Most recent</button>' +
        '<button type="button" data-act="setting" data-key="histSort" data-val="plan" aria-pressed="' + byPlan + '">Program order</button></div>' : "";
      const rows = list.map((x) =>
        '<div class="hist-row"><button class="card hist-series" data-act="open-workout" data-pid="' + p.id + '" data-week="' + x.week + '" data-day="' + x.day + '">' +
        '<span class="hist-text"><span class="hist-title">Week ' + x.week + " · Day " + (x.day + 1) + " — " + esc(x.title) + "</span>" +
        '<span class="hist-meta">' + (x.dnc ? '<span class="hist-dnc">Did not complete</span>' + (x.when ? " · " + esc(fmtDate(x.when)) : "") + (x.sets ? " · " + plural(x.sets, "set") : "") : x.completed
          ? esc(fmtDate(x.when)) + (x.durationSec ? " · " + fmtMinutes(x.durationSec) : "") + " · " + plural(x.sets, "set")
          : '<span class="hist-open">In progress</span> · ' + plural(x.sets, "set") + " so far") + "</span></span>" + ICON.right + "</button>" +
        '<button class="icon-btn hist-del" data-act="hist-del" data-week="' + x.week + '" data-day="' + x.day + '" aria-label="Delete Week ' + x.week + " Day " + (x.day + 1) + '">' + ICON.trash + "</button></div>").join("");
      return '<main class="screen">' + header(true) +
        '<div class="title-row"><h1 class="screen-title">' + esc(p.name) + '</h1><button class="icon-btn edit-btn" data-act="rename-prog" data-pid="' + p.id + '" aria-label="Rename ' + esc(p.name) + '">' + ICON.edit + "</button></div>" +
        (rows ? '<button class="btn btn-teal btn-block" data-act="reuse">Reuse this program</button>' +
          '<p class="hint reuse-hint" style="margin:-4px 0 0">Starts a fresh run of the same plan.<br>Week 1 picks up from the weights you finished on.</p>' : "") +
        '<p class="screen-subtitle hist-meta--lines">' + seriesLines(info) + "</p>" + sorter +
        (rows || '<section class="card"><p class="muted" style="margin:0">No workouts logged in this program.</p></section>') +
        (rows ? '<button class="btn btn-danger btn-block" data-act="hist-del-all">Delete all workouts in this program</button>' +
          '<p class="hint" style="margin:0">Deleting clears the sets you logged. The program itself stays in Programs.</p>' : "") +
        "</main>";
    },

    import5() {
      const st = tm5Status();
      const hand = st.handoff ? TMImport5.summary(st.handoff) : null;
      const before = Object.values(state.programmes).filter((p) => p.importedFrom && p.importedFrom.app === "TrackMate 5");
      const ready = hand
        ? '<section class="card import-card"><strong>Ready to bring across</strong>' +
          '<span class="small muted">Saved by TrackMate 5' + (hand.exportedAt ? " on " + esc(fmtDateLong(Date.parse(hand.exportedAt))) : "") + (hand.name ? " for " + esc(hand.name) : "") + ".</span>" +
          '<ul class="import-list">' + hand.series.map((x) => "<li><span>" + esc(x.name) + (x.active ? ' <span class="badge">Active</span>' : "") + '</span><span class="muted">' + plural(x.completed, "workout") + "</span></li>").join("") + "</ul>" +
          '<button class="btn btn-teal btn-block" data-act="tm5-handoff">Bring it across</button></section>'
        : st.raw
          ? '<section class="card import-card"><strong>TrackMate 5 is on this phone</strong>' +
            '<span class="small">First get your data ready in TrackMate 5: check it says <strong>Version 5.8.0</strong> or later on its Home screen, then go to Menu › Settings › <strong>Move to TrackMate 6</strong>. It brings you straight back here.</span>' +
            '<a class="btn btn-outline btn-block" href="../trackmate/">Open TrackMate 5</a></section>'
          : "";
      return '<main class="screen">' + header(true) + '<h1 class="screen-title">From TrackMate 5</h1>' +
        '<p class="screen-subtitle">Bring your programs and every workout you logged across. Nothing in TrackMate 5 is changed or deleted, so you can keep using it.</p>' +
        ready +
        '<p class="section-label">' + (ready ? "Or from a file" : "From a file") + "</p>" +
        '<section class="card"><ol class="steps">' +
        "<li>Open TrackMate 5 (version 5.8.0 or later).</li>" +
        "<li>Go to Menu › Settings › <strong>Move to TrackMate 6</strong>. It saves a file" + (isIOS() ? " (choose <strong>Save to Files</strong>)." : " to your Downloads.") + "</li>" +
        "<li>Come back here and choose that file.</li></ol>" +
        '<button class="btn btn-outline btn-block" data-act="tm5-file">Choose the file</button>' +
        '<p class="hint" style="margin:0">Use this for another phone, or if TrackMate 5 is a Home Screen app on an iPhone: those keep their data separate from Safari.</p></section>' +
        (before.length ? '<p class="hint" style="margin:0">Already brought across: ' + esc(before.map((p) => p.name).join(", ")) + ". Bringing the same program again is skipped, so nothing doubles up.</p>" : "") +
        '<input type="file" id="tm5-file" hidden></main>';
    },

    onerm() {
      const cards = SG.LIFTS.map((l) => {
        const r = state.oneRM[l.key];
        const eq = rmEquip[l.key] || (r && r.equip) || "BB";
        return '<section class="card rm-card"><div class="card-row"><h2 class="rm-name">' + esc(l.name) + "</h2>" +
          (r ? '<span class="small muted">Now <strong>' + fmtW(r.kg) + " " + weightUnit() + "</strong>" + (r.at ? " · " + esc(fmtDate(r.at)) : "") + "</span>" : "") + "</div>" +
          '<div class="pill-row" role="group" aria-label="Equipment used">' + ["BB", "DB", "MCH", "KB"].map((c) =>
            '<button class="pill" data-act="rm-equip" data-lift="' + l.key + '" data-eq="' + c + '" aria-pressed="' + (eq === c) + '">' + esc(TM_EQUIPMENT[c].replace(" (per hand)", "")) + "</button>").join("") + "</div>" +
          '<div class="field-row"><label class="field"><span class="field-label" id="rm-wl-' + l.key + '">' + rmWeightLabel(eq) + "</span>" +
          '<input class="input" id="rm-w-' + l.key + '" data-rm="' + l.key + '" inputmode="decimal" autocomplete="off"></label>' +
          '<label class="field"><span class="field-label">Reps (3 to 6)</span><input class="input" id="rm-r-' + l.key + '" data-rm="' + l.key + '" inputmode="numeric" autocomplete="off"></label></div>' +
          '<p class="rm-result" id="rm-out-' + l.key + '" aria-live="polite"></p></section>';
      }).join("");
      return '<main class="screen">' + header(true) + '<h1 class="screen-title">1RM Test</h1>' +
        '<p class="screen-subtitle">This estimates your one-rep max from a safe set, so you never lift a true max. Warm up, then for each lift enter a weight you can lift for 3 to 6 controlled reps. Skip any lift you don\'t do.</p>' +
        cards +
        '<button class="btn btn-teal btn-block" data-act="rm-save">Save results</button>' +
        '<p class="hint" style="margin:0">Your results set your Week 1 weights for related exercises: bench for chest presses and dips, squat for leg presses and lunges, and so on. After that, hitting your target reps moves you up one step each week. With dumbbells, enter one dumbbell: it counts both.</p></main>';
    },

    help() {
      const ios = isIOS(), android = isAndroid();
      const q = (title, body) => '<details class="faq"><summary>' + title + '</summary><div class="faq-body">' + body + "</div></details>";
      const group = (label, items) => '<p class="section-label">' + label + '</p><section class="card faq-card">' + items.join("") + "</section>";
      const kg = state.settings.units === "imperial";
      return '<main class="screen">' + header(true) +
        '<h1 class="screen-title">Help &amp; FAQ</h1><p class="screen-subtitle">Tap a question to see the answer.</p>' +
        group("Getting started", [
          q("How do I start a program?",
            "<p>Open <strong>Programs</strong>. Pick a built-in program and tap <strong>Use this</strong>, or tap <strong>Open</strong> on one of yours and then <strong>Start Program</strong>.</p>" +
            "<p>After that, <strong>Start Workout</strong> on the Home screen always takes you to your next workout.</p>"),
          q("Can I type or say a program instead of building it step by step?",
            "<p>Yes. In <strong>Programs</strong>, tap <strong>Create Your Program</strong>, then <strong>Type or Say It</strong>. Write one exercise per line, like <strong>Squat 4x8 80kg</strong>, and start each day with <strong>Day 1</strong>, <strong>Day 2</strong> and so on. To say it, tap the microphone on your keyboard.</p>" +
            "<p>TrackMate shows you what it understood before anything is saved. Anything it doesn't recognise is marked for you to choose, add as your own, or leave out.</p>"),
          q("How does Use Your Own AI work?",
            "<p>TrackMate writes a request for you to copy into an AI app you already use, like Claude, ChatGPT or Gemini. It can design a program from a few questions, or read a photo or screenshot of a workout. You copy its answer and tap <strong>Paste the Answer</strong>.</p>" +
            "<p>TrackMate never sends anything itself: you choose what to share with the AI app. Check an AI's program makes sense for you, especially if you have an injury or a health condition.</p>"),
          q("How do I put TrackMate on my home screen?",
            (ios ? "<p>In Safari, tap <strong>Share</strong>, then <strong>Add to Home Screen</strong>. Always open TrackMate from that icon: Safari can clear a website's saved data if you don't visit it for a while, but the Home Screen app keeps it.</p>"
                 : "<p>In Chrome, tap the <strong>⋮</strong> menu, then <strong>Add to Home screen</strong> (or <strong>Install app</strong>). Open TrackMate from that icon from then on.</p>") +
            "<p>Once it has opened once, TrackMate works without internet too.</p>"),
          q("Can I get my workouts into a spreadsheet?",
            "<p>Yes. Go to <strong>Settings</strong> and tap <strong>Export Workouts to a Spreadsheet</strong>. You get one file with a row for every set you've logged: date, program, exercise, weight, reps and more. It opens in Excel, Google Sheets or Numbers.</p><p>It's a copy for looking at elsewhere. To move TrackMate to another phone, use <strong>Back Up Everything</strong> instead.</p>"),
          q("How do I see what's changed in an update?",
            "<p>Open the menu and tap <strong>What's New</strong>. After an update, a gold dot on the menu button and a <strong>New</strong> label show there's something to see.</p>"),
          q("Can I change the app's colour?",
            "<p>Yes. Go to <strong>Profile &amp; Preferences</strong> (or <strong>Settings</strong>) and pick a <strong>Colour theme</strong>: Teal, Blue, Purple, Orange or Charcoal. It changes straight away, works with Dark mode too, and is saved in your backups.</p>" +
            "<p>The icon on your home screen stays teal.</p>"),
          q("I used TrackMate 5. How do I bring my workouts across?",
            "<p>Open TrackMate 5 and go to <strong>Settings › Move to TrackMate 6</strong>. It saves a copy of everything and opens TrackMate 6, which shows you what will come across before anything is added. Nothing in TrackMate 5 is changed or deleted.</p>" +
            "<p>You can also start from here: <strong>Settings › Bring Across from TrackMate 5</strong>.</p>")
        ]) +
        group("Workouts", [
          q("How do I change the week or day?",
            "<p>On a workout, tap <strong>Week 1 · Day 1 ▾</strong> under the title to show every week and day. <strong>PREV</strong> and <strong>NEXT</strong> jump to the same day in the week before or after.</p>"),
          q("Where do the suggested weights come from?",
            "<p>The grey numbers are a guide. From Week 2, TrackMate looks at the same set last week: if you got all the reps, it goes up one step; if you didn't, it keeps the same weight.</p>" +
            "<p>One step is " + (kg ? "5 lb on a barbell, machine or cable, and 2.5 lb on a dumbbell or kettlebell" : "2.5 kg on a barbell, machine or cable, and 1 kg on a dumbbell or kettlebell") + ".</p>" +
            "<p>Before there's anything to go on, it uses your 1RM test, or your profile if you haven't done one. You can turn <strong>Suggested weights</strong> off in Settings.</p>"),
          q("What is the 1RM test?",
            "<p>Your 1RM (one-rep max) is the most you could lift once. You don't lift that: you do a set you can manage for a few reps, and TrackMate works it out. It makes your first suggested weights fit you.</p>" +
            "<p>Do it from the menu or <strong>Settings</strong>. For dumbbells, enter one dumbbell; TrackMate counts both.</p>"),
          q("What do DNC, Retry and Clear Day do?",
            "<p><strong>DNC</strong> means did not complete. Tap it on an exercise to mark just that exercise, or next to Complete Workout to mark the whole day. A marked day turns pink and TrackMate moves you on.</p>" +
            "<p><strong>Retry</strong> undoes a DNC day so you can log it after all. <strong>Clear Day</strong> wipes what you logged on that day and starts it fresh.</p>"),
          q("What does SS mean?",
            "<p>SS is a superset: two exercises done back to back without a rest. Tap <strong>SS</strong> on a set to mark it. The total at the bottom counts your supersets.</p>"),
          q("Are dumbbell weights per hand?",
            "<p>Yes. Enter the weight of one dumbbell. Volume (the total weight lifted) counts both hands.</p>"),
          q("How do I change the rest timer?",
            "<p>For every workout: <strong>Settings › Rest timer after each set</strong>. Just for today: tap <strong>Edit</strong> on the rest bar while it's counting down.</p>")
        ]) +
        group("Programs and sharing", [
          q("How do I send a program to a friend?",
            "<p>Open <strong>Programs</strong>, tap <strong>Open</strong> on your program, then <strong>Save or Send Program</strong>.</p>" +
            (ios ? "<p>The share sheet opens: pick WhatsApp, Messages, Mail or <strong>Save to Files</strong>.</p>"
              : android ? "<p>Choose <strong>Send to someone</strong> and pick WhatsApp, email or Messages, or <strong>Save to Downloads</strong> to keep a copy.</p>"
              : "<p>The file is saved to your Downloads, ready to send.</p>") +
            "<p>Only the program is sent, not your workouts or weights.</p>"),
          q("Someone sent me a program. How do I add it?",
            "<p>1. Save the file to your phone." + (ios ? " In WhatsApp or Mail, open it, tap Share, then <strong>Save to Files</strong>." : " Files from WhatsApp or email usually go into Downloads by themselves.") + "</p>" +
            "<p>2. In TrackMate, go to <strong>Programs › Import a Program from a Friend</strong> (or the same button in <strong>Settings</strong>) and choose the file.</p>" +
            "<p>3. It appears at the top of your programs. Tap <strong>Open</strong>, then <strong>Start Program</strong>.</p>" +
            "<p>Tapping the file in WhatsApp won't open TrackMate by itself: phones don't let web apps do that yet.</p>"),
          q("What happens when I finish a phase?",
            "<p>Project: Locked In and Classic P90X have three phases. When you finish one, the next starts by itself, and its first week picks up from the weights you finished on.</p>"),
          q("If I change a built-in program, is the original lost?",
            "<p>No. <strong>Use this</strong> makes your own copy, so you can change it freely. The original is always there under Built-in programs.</p>")
        ]) +
        group("Your data", [
          q("Where are my workouts saved?",
            "<p>Only on this phone. TrackMate has no account and nothing goes online. That's why backups matter.</p>"),
          q("How do I back up?",
            "<p><strong>Settings › Back Up Everything</strong> makes one file with your profile, programs and every workout.</p>" +
            (ios ? "<p>Choose <strong>Save to Files</strong> (iCloud Drive is safest) or email it to yourself.</p>"
                 : "<p>It goes into <strong>Downloads</strong>. Copy it to Google Drive or email it to yourself, so it's safe if you lose your phone.</p>") +
            "<p>TrackMate reminds you when it's been a while.</p>"),
          q("How do I move to a new phone?",
            "<p>Back up on the old phone and send the file to yourself. On the new phone, open TrackMate, go to <strong>Settings › Restore from a Backup</strong> and choose the file.</p>" +
            "<p>Restoring replaces whatever is on the new phone with the backup.</p>"),
          q("Does deleting a program delete my workouts?",
            "<p>Yes: the workouts you logged with that program go with it. Back up first if you might want them. <strong>Reset All Data</strong> deletes everything.</p>")
        ]) +
        '<p class="footer-note">TrackMate ' + VERSION + "</p></main>";
    },

    preview(params) {
      const b = builtin(params.key);
      if (!b) return SCREENS.programmes();
      const g = builtinGroups().find((x) => x.phases.some((y) => y.key === b.key));
      const week = M.clamp(params.week || 1, 1, b.weekCount);
      const weeksDiffer = Object.keys(b.overrides).length > 0;
      const plan = (d) => b.overrides[week + "-" + d] || b.days[d];
      const days = b.days.map((_, d) => {
        const pl = plan(d);
        const tp = titleParts(pl.title);
        return '<section class="card preview-day"><h2 class="preview-title">Day ' + (d + 1) + (tp[0] ? " · " + esc(tp[0]) : "") + "</h2>" +
          (tp[1] ? '<p class="preview-sub">' + esc(tp[1]) + "</p>" : "") +
          (pl.items.length ? '<ol class="preview-list">' + pl.items.map((it) => "<li><span>" + esc(it.exercise) + '</span><span class="muted">' + esc(itemSummary(it)) + "</span></li>").join("") + "</ol>"
            : '<p class="muted small" style="margin:0">Optional: add any activity you like, or rest.</p>') + "</section>";
      }).join("");
      return '<main class="screen">' + header(true) +
        '<h1 class="screen-title">' + esc(g.name) + "</h1>" +
        '<p class="screen-subtitle">' + esc(b.about) + "</p>" +
        (g.phases.length > 1 ? '<div class="pill-row">' + g.phases.map((x) => '<button class="pill" data-act="preview" data-key="' + x.key + '" aria-pressed="' + (x.key === b.key) + '">Phase ' + x.phase + "</button>").join("") + "</div>" : "") +
        (weeksDiffer ? '<div class="pill-row">' + Array.from({ length: b.weekCount }, (_, i) => '<button class="pill" data-act="preview-week" data-w="' + (i + 1) + '" aria-pressed="' + (i + 1 === week) + '">Week ' + (i + 1) + "</button>").join("") + "</div>"
          : '<p class="hint" style="margin:0">' + b.weekCount + " weeks, each the same plan. Suggested weights move you on week by week.</p>") +
        days +
        '<button class="btn btn-teal btn-block" data-act="use-builtin-key" data-key="' + b.key + '">Use ' + esc(g.phases.length > 1 ? "Phase " + b.phase : "this program") + "</button></main>";
    },

    workout(params) {
      const ctx = workoutCtx(params);
      if (!ctx) return SCREENS.programmes();
      const { p, week, day, log, plan, locked, frozen } = ctx;
      state.lastViewed = { pid: p.id, week: week, day: day };
      save();
      const t = L.totals(plan, log, kindFor);
      const pct = t.setsTotal ? Math.round((t.setsDone / t.setsTotal) * 100) : 0;
      const tabs = (label, count, current, act, isDone) => '<div class="wo-tabs"><span class="wo-tabs-label">' + label + "</span><div class=\"wo-tab-row\">" +
        Array.from({ length: count }, (_, i) => {
          const v = act === "wo-week" ? i + 1 : i;
          const on = v === current;
          return '<button class="wo-tab' + (isDone(v) ? " wo-tab--done" : "") + '" data-act="' + act + '" data-v="' + v + '" aria-pressed="' + on + '" aria-label="' + label + " " + (act === "wo-week" ? v : v + 1) + (isDone(v) ? ", done" : "") + '">' + (act === "wo-week" ? v : v + 1) + "</button>";
        }).join("") + "</div></div>";
      const weekDone = (w) => { let all = true; for (let d = 0; d < p.dayCount; d++) { const lg = L.getLog(state.logs, p.id, w, d); if (!(lg && lg.completedAt)) all = false; } return all; };
      const dayDone = (d) => { const lg = L.getLog(state.logs, p.id, week, d); return Boolean(lg && lg.completedAt); };

      const cards = plan.items.map((it, idx) => workoutCard(ctx, it, idx)).join("");
      const nx = locked ? nextUp(p) : null;
      const nxPlan = nx && !nx.finished ? workoutPlan(p, nx.week, nx.day) : null;
      const doneCard = locked
        ? '<section class="done-card" role="status"><div><strong>' + ICON.check + " Completed</strong> " + esc(fmtDate(log.completedAt)) + (log.durationSec ? " · " + fmtMinutes(log.durationSec) : "") + "</div>" +
          (nxPlan ? '<button class="btn btn-teal btn-small" data-act="open-workout" data-pid="' + p.id + '" data-week="' + nx.week + '" data-day="' + nx.day + '">Next: Week ' + nx.week + " · Day " + (nx.day + 1) + " ›</button>" : "") + "</section>"
        : "";
      const wUnit = weightUnit();
      /* The top, down to the progress bar, stays in place while the exercises scroll */
      return '<main class="screen screen--workout"><div class="wo-sticky">' + header(true) +
        '<div class="wo-top">' +
        '<p class="wo-prog">' + esc(p.name) + "</p>" +
        '<div class="wo-title-row">' +
        '<div class="wo-nav"><span aria-hidden="true">PREV</span><button class="icon-btn" data-act="wo-review" data-dir="-1" aria-label="Previous week: same day in Week ' + (week - 1) + '"' + (week <= 1 ? " disabled" : "") + ">" + ICON.left + "</button></div>" +
        '<div class="wo-title-box"><p class="wo-kicker">Week ' + week + " · Day " + (day + 1) + "</p>" +
          '<h1 class="wo-title">' + esc(titleParts(plan.title)[0]) + "</h1>" +
          (titleParts(plan.title)[1] ? '<p class="wo-subtitle">' + esc(titleParts(plan.title)[1]) + "</p>" : "") + "</div>" +
        '<div class="wo-nav"><span aria-hidden="true">NEXT</span><button class="icon-btn" data-act="wo-review" data-dir="1" aria-label="Next week: same day in Week ' + (week + 1) + '"' + (week >= p.weekCount ? " disabled" : "") + ">" + ICON.right + "</button></div></div>" +
        '<div class="wo-progress"><div class="wo-bar" role="progressbar" aria-valuemin="0" aria-valuemax="' + t.setsTotal + '" aria-valuenow="' + t.setsDone + '" aria-label="Sets done"><i style="width:' + pct + '%"></i></div><span>' + t.setsDone + " of " + plural(t.setsTotal, "set") + "</span></div>" +
        (p.weekCount > 1 || p.dayCount > 1
          ? '<button class="wo-review-bar" data-act="wo-jump" aria-expanded="' + jumpOpen + '" aria-controls="wo-jump-panel">' + ICON.down + "<span>Review weeks and days</span>" + ICON.down + "</button>" : "") +
        (jumpOpen ? '<div class="wo-jump-panel" id="wo-jump-panel">' +
          (p.weekCount > 1 ? tabs("Week", p.weekCount, week, "wo-week", weekDone) : "") +
          (p.dayCount > 1 ? tabs("Day", p.dayCount, day, "wo-day", dayDone) : "") + "</div>" : "") +
        "</div></div>" +
        doneCard +
        (plan.items.length ? '<p class="hint wo-legend">Grey numbers in the boxes are suggestions.<br>Tap a set to enter your own, or tap ✓ to use as is.</p>' : '<section class="card"><p class="muted" style="margin:0">No exercises on this day yet.</p></section>') +
        cards +
        (locked || ctx.dncDay ? "" :
          '<button class="add-row" data-act="wo-add">+ Add an exercise to this day</button>' +
          '<div class="btn-row">' + (frozen ? "" : '<button class="btn btn-outline btn-small" data-act="open-day" data-pid="' + p.id + '" data-week="' + week + '" data-day="' + day + '">Edit plan</button>') +
          '<button class="btn btn-danger btn-small" data-act="wo-reset"' + (L.hasAnything(log) ? "" : " disabled") + ">Clear Day</button></div>") +
        '<div class="wo-footer"><div id="rest-slot">' + (locked || ctx.dncDay ? "" : restHtml()) + "</div>" +
        footerTotals(t, log, wUnit) +
        (locked ? '<button class="btn btn-outline btn-block" data-act="wo-unlock">Edit Completed Workout</button>'
          : '<div class="wo-finish">' +
            '<button class="btn btn-teal" data-act="wo-complete"' + (plan.items.length && !ctx.dncDay ? "" : " disabled") + ">Complete Workout</button>" +
            (ctx.dncDay
              ? '<button class="btn wo-dnc-day wo-dnc-day--on" data-act="wo-undnc-day" aria-label="Retry: open this workout again">Retry</button>'
              : '<button class="btn wo-dnc-day" data-act="wo-dnc-day"' + (plan.items.length ? "" : " disabled") + ' aria-label="Mark this workout as did not complete">DNC</button>') +
            "</div>") +
        "</div></main>";
    },
  };

  function settingsToggles(inSettings) {
    const s = state.settings;
    return '<div class="switch-row"><span>Suggested weights</span><label class="switch"><input type="checkbox" data-act="toggle" data-key="suggested"' + (s.suggested ? " checked" : "") + ' aria-label="Suggested weights"><span></span></label></div>' +
      '<div class="switch-row"><span>Dark / Twilight mode</span><label class="switch"><input type="checkbox" data-act="toggle" data-key="theme"' + (s.theme === "dark" ? " checked" : "") + ' aria-label="Dark or Twilight mode"><span></span></label></div>' +
      themePicker() +
      '<div class="field"><span class="field-label">Rest timer after each set</span><div class="segmented seg-rest">' +
      [[0, "Off"], [30, "30 s"], [60, "1 min"], [90, "90 s"], [120, "2 min"], [180, "3 min"]].map(([v, l]) => '<button type="button" data-act="setting" data-key="restSec" data-val="' + v + '" aria-pressed="' + (Number(s.restSec) === v) + '">' + l + "</button>").join("") + "</div></div>" +
      '<div class="switch-row"><span>Note after a long break</span><label class="switch"><input type="checkbox" data-act="toggle" data-key="awayNote"' + (s.awayNote !== false ? " checked" : "") + ' aria-label="Note after a long break"><span></span></label></div>' +
      (inSettings ? '<p class="hint" style="margin:0">Suggested weights come from last week\'s sets, your 1RM test or your profile. Each exercise says which. The note after a long break shows on Home when it\'s been 3 weeks or more since your last workout.</p>' : "");
  }

  function render() {
    const fn = SCREENS[route.name] || SCREENS.home;
    $app.innerHTML = fn(route.params);
    if (enterAnim) {
      enterAnim = false;
      const m = $app.querySelector(".screen--workout");
      if (m) { m.classList.add("screen--enter"); m.addEventListener("animationend", () => m.classList.remove("screen--enter"), { once: true }); }
    }
    if (route.name === "day") {
      const t = document.getElementById("day-title");
      if (t) t.addEventListener("input", () => { edit.plan.title = t.value; markDirty(false); });
    }
    syncGuard();
  }

  function markDirty(redraw) {
    if (!edit) return;
    const was = edit.dirty;
    edit.dirty = true;
    if (redraw !== false || !was) {
      const y = window.scrollY;
      const focusId = document.activeElement && document.activeElement.id;
      const caret = focusId === "day-title" ? document.activeElement.selectionStart : null;
      render();
      window.scrollTo(0, y);
      if (focusId) {
        const el = document.getElementById(focusId);
        if (el) { el.focus(); if (caret != null) el.setSelectionRange(caret, caret); }
      }
    }
  }

  /* ================= Pop-up sheets ================= */
  let sheet = null;   // { onAct(act, el), onClose() }
  function openSheet(html, handlers) {
    closeMenu();
    sheet = handlers || {};
    $overlay.innerHTML = '<div class="sheet-backdrop" data-act="sheet-close"><div class="sheet" role="dialog" aria-modal="true">' +
      '<span class="sheet-grip" aria-hidden="true"></span>' + html + "</div></div>";
    const first = $overlay.querySelector("[autofocus]") || $overlay.querySelector("button, input");
    if (first && first.hasAttribute("autofocus")) first.focus();
    syncGuard();
  }
  function closeSheet() {
    const s = sheet;
    sheet = null;
    $overlay.innerHTML = "";
    if (s && s.onClose) s.onClose();
    syncGuard();
  }
  /* After the summary (or straight away when nothing was logged): finishing a phase or a whole
     program gets its own message; otherwise a short "well done" when there was no summary. */
  function afterComplete(ctx, hadSummary) {
    const np = nextUp(ctx.p).finished ? nextPhase(ctx.p) : null;
    if (np) {
      const b = builtin(np.builtin);
      confirmSheet({ title: "Phase " + (b.phase - 1) + " complete!", body: "Well done! " + np.name + " is now your program. Its Week 1 picks up from the weights you finished on.",
        yes: "Start Phase " + b.phase, no: "Not now", onYes: () => { const n = nextUp(np); go("workout", { pid: np.id, week: n.week, day: n.day }); } });
    } else if (np !== false && nextUp(ctx.p).finished) {
      confirmSheet({ title: "Program finished!", body: "That's every workout in " + ctx.p.name + ". Well done! Would you like to retest your 1RM now?",
        yes: "Retest my 1RM", no: "Not now", onYes: () => go("onerm") });
    } else if (!hadSummary) toast("Workout complete. Well done!");
  }

  /* 6.6.4: the summary after Complete Workout: time, sets, weight lifted, cardio, any personal
     bests (compared with every earlier workout) and what's next. */
  function bestText(b) {
    const it = b.item, w = (kg) => fmtW(kg) + " " + weightUnit() + (b.equipment === "DB" ? " per hand" : "");
    if (b.type === "heaviest") return "Heaviest yet: " + w(b.kg) + " × " + b.reps + " " + countWord(it) + sideText(it) + " (was " + w(b.prevKg) + ")";
    if (b.kg > 0) return "Most reps at " + w(b.kg) + ": " + b.reps + sideText(it) + " (was " + b.prevReps + ")";
    return "Most reps yet: " + b.reps + sideText(it) + " (was " + b.prevReps + ")";
  }
  function summarySheet(ctx, log, onDone) {
    const t = L.totals(ctx.plan, log, kindFor);
    const best = L.bests(state.programmes, state.logs, { pid: ctx.p.id, week: ctx.week, day: ctx.day, plan: ctx.plan, log: log }, M.planFor, kindFor);
    const [title, sub] = titleParts(ctx.plan.title || "Day " + (ctx.day + 1));
    const stat = (v, l) => '<div class="sum-stat"><b>' + v + "</b><span>" + l + "</span></div>";
    const stats = [stat(log.durationSec != null ? fmtMinutes(log.durationSec) : "–", "time"), stat(t.setsDone, t.setsDone === 1 ? "set" : "sets")];
    if (t.hasStrength && t.volumeKg > 0) stats.push(stat(fmtBig(units() === "imperial" ? kgToLb(t.volumeKg) : t.volumeKg) + " " + weightUnit(), "lifted"));
    if (t.hasCardio && t.minutes > 0) stats.push(stat(Math.round(t.minutes) + " min", "cardio"));
    const n = nextUp(ctx.p);
    const next = n.finished ? "" : '<p class="sum-next"><strong>Next up:</strong> Week ' + n.week + " · Day " + (n.day + 1) + " — " +
      esc(titleParts(workoutPlan(ctx.p, n.week, n.day).title || "Day " + (n.day + 1))[0]) + "</p>";
    openSheet('<p class="sum-kicker">Workout complete</p>' +
      '<h2 class="sum-title">' + esc(title) + "</h2>" + (sub ? '<p class="sum-sub">' + esc(sub) + "</p>" : "") +
      '<p class="muted small sum-where">' + esc(ctx.p.name) + " · Week " + ctx.week + " · Day " + (ctx.day + 1) + "</p>" +
      '<div class="sum-stats" style="grid-template-columns:repeat(' + stats.length + ', minmax(0, 1fr))">' + stats.join("") + "</div>" +
      '<h3 class="sum-head">Personal bests</h3>' +
      (best.length
        ? '<ul class="sum-bests">' + best.map((b) => '<li><span class="sum-star" aria-hidden="true">★</span><span><strong>' + esc(b.exercise) + "</strong><br>" + esc(bestText(b)) + "</span></li>").join("") + "</ul>"
        : '<p class="muted small sum-none">No new bests today. They tend to come every few weeks, not every session.</p>') +
      next +
      '<button class="btn btn-teal btn-block" data-act="sheet-close" autofocus>Done</button>', { onClose: onDone });
  }

  function confirmSheet(o) {
    openSheet("<h2>" + esc(o.title) + "</h2>" + (o.body ? '<p class="muted">' + esc(o.body) + "</p>" : "") +
      '<button class="btn ' + (o.danger ? "btn-danger" : "btn-teal") + ' btn-block" data-act="sheet-yes">' + esc(o.yes) + "</button>" +
      '<button class="btn btn-outline btn-block" data-act="' + (o.onNo ? "sheet-no" : "sheet-close") + '">' + esc(o.no || "Cancel") + "</button>", {
      onAct(act) {
        if (act === "sheet-yes") { closeSheet(); o.onYes(); return true; }
        if (act === "sheet-no") { closeSheet(); o.onNo(); return true; }
      }
    });
  }

  function infoSheet(name, extra) {
    const e = exMeta(name);
    const also = (e.alsoCalled || []).filter((n) => n !== e.name);
    /* The programme's own note (rest, alternative…), one line each, and where today's suggested weight comes from */
    const lines = extra && extra.note ? extra.note.split(/\s+·\s+/).filter(Boolean) : [];
    const plan = lines.length || (extra && extra.sg)
      ? '<div class="info-plan">' + lines.map((l) => "<p>" + esc(l) + "</p>").join("") + (extra.sg ? '<p class="info-sugg">' + esc(extra.sg) + "</p>" : "") + "</div>" : "";
    openSheet("<h2>" + esc(e.name) + "</h2>" +
      '<p class="muted small">' + esc([e.category, e.equipment ? TM_EQUIPMENT[e.equipment] : null].filter(Boolean).join(" · ")) + "</p>" + plan +
      (e.muscles ? '<p class="small"><strong>Muscles:</strong> ' + esc(e.muscles) + "</p>" : "") +
      '<p class="howto">' + esc(e.howTo || "No instructions for this exercise yet.") + "</p>" +
      (also.length ? '<p class="small muted"><strong>Also called:</strong> ' + esc(also.slice(0, 6).join(", ")) + "</p>" : "") +
      (e.alternatives && e.alternatives.length ? '<p class="small muted"><strong>Alternatives:</strong> ' + esc(e.alternatives.join(", ")) + "</p>" : "") +
      '<button class="btn btn-outline btn-block" data-act="sheet-close">Close</button>');
  }

  /* --- Exercise picker: one list for every screen, searched by name, "also called" names, category and muscles --- */
  function norm(s) { return String(s).toLowerCase().replace(/[’']/g, "").replace(/[^a-z0-9]+/g, " ").trim(); }
  const CATEGORY_WORDS = { chest: "Chest", pecs: "Chest", back: "Back", lats: "Back", shoulder: "Shoulders", shoulders: "Shoulders", delts: "Shoulders",
    arm: "Arms", arms: "Arms", biceps: "Arms", triceps: "Arms", leg: "Legs", legs: "Legs", core: "Core", abs: "Core", cardio: "Cardio",
    mobility: "Mobility", stretch: "Mobility", stretches: "Mobility", stretching: "Mobility", yoga: "Yoga" };
  function categoryFromQuery(q) { return CATEGORY_WORDS[norm(q)] || null; }
  function inCategory(e, cat) { return cat === "All" || e.category === cat || (e.alsoIn || []).includes(cat); }
  function byPopularThenName(a, b) { return (b.popular ? 1 : 0) - (a.popular ? 1 : 0) || a.name.localeCompare(b.name); }
  function searchExercises(q, cat) {
    const words = norm(q).split(" ").filter(Boolean);
    const pool = allExercises().filter((e) => inCategory(e, cat));
    if (!words.length) return pool.slice().sort(byPopularThenName);
    const scored = [];
    pool.forEach((e) => {
      const names = [e.name].concat(e.alsoCalled || []).map(norm);
      let best = 0;
      names.forEach((n, idx) => {
        if (!words.every((w) => n.includes(w))) return;
        const tokens = n.split(" ");
        let s = words.every((w) => tokens.some((t) => t.startsWith(w))) ? 2 : 1;   // whole words beat parts of words
        if (n === words.join(" ")) s += 5;                                          // exact name
        if (idx > 0) s -= 0.5;                                                      // main name beats an "also called" name
        best = Math.max(best, s);
      });
      if (!best && e.muscles && words.every((w) => norm(e.muscles).includes(w))) best = 0.6;   // "glutes", "hamstrings"
      if (best) {
        best += e.popular ? 1 : Math.min(e.uses || 0, 4) * 0.15;
        scored.push([best, e]);
      }
    });
    return scored.sort((a, b) => b[0] - a[0] || a[1].name.length - b[1].name.length).map((x) => x[1]);
  }
  /*
   opts: { mode: "add" | "swap", onPick(name), addedText(count) }
   "add" stays open so several can be added; "swap" closes and onPick takes over.
  */
  function pickerSheet(opts) {
    const mode = opts.mode;
    let cat = state.picker.lastCategory || "All";
    if (cat !== "All" && !CATEGORIES.includes(cat)) cat = "All";
    let q = "";
    let added = 0;
    const open = new Set();          // categories expanded with "Show all"
    const row = (e) => '<div class="pick-row"><button class="pick-item" data-act="pick" data-name="' + esc(e.name) + '"><span class="ex-main"><span class="ex-name">' + esc(e.name) + '</span><span class="ex-detail">' +
      esc([e.category, e.equipment ? EQUIP_SHORT[e.equipment] : null].filter(Boolean).join(" · ")) + "</span></span></button>" +
      '<button class="icon-btn" data-act="pick-info" data-name="' + esc(e.name) + '" aria-label="How to do ' + esc(e.name) + '">' + ICON.info + "</button></div>";
    const chips = () => CHIP_ORDER.map((c) => '<button class="pill" data-act="pick-cat" data-cat="' + c + '" aria-pressed="' + (c === cat) + '">' + c + "</button>").join("");
    let viewAll = true;
    const section = (c, list, alwaysAll) => {
      const popular = list.filter((e) => e.popular);
      const showAll = alwaysAll || open.has(c) || !popular.length;
      const shown = showAll ? list : popular;
      return '<h3 class="pick-head-cat">' + (viewAll ? esc(c) : showAll ? "All " + esc(c) + " exercises" : "Popular " + esc(c)) + ' <span class="muted">' + list.length + "</span></h3>" +
        shown.map(row).join("") +
        (showAll ? "" : '<button class="pick-more" data-act="pick-more" data-cat="' + c + '">Show all ' + list.length + " " + esc(c) + " exercises " + ICON.down + "</button>");
    };
    const listHtml = () => {
      const typedCat = categoryFromQuery(q);
      if (q && !typedCat) {
        const res = searchExercises(q, cat);
        const shown = res.slice(0, 60);
        return (res.length ? '<h3 class="pick-head-cat">Results <span class="muted">' + res.length + "</span></h3>" + shown.map(row).join("") : '<p class="muted small">Nothing found for “' + esc(q) + '”. Try another word, a muscle like “glutes”, or a category like “legs”.</p>') +
          (res.length > shown.length ? '<p class="hint">' + (res.length - shown.length) + " more: add another word to narrow it down.</p>" : "") +
          '<button class="text-btn" data-act="custom-ex">Can\'t find it? Add your own exercise</button>';
      }
      const viewCat = typedCat || cat;
      viewAll = viewCat === "All";
      let alts = "";
      if (mode === "swap" && opts.current && viewCat === "All") {
        const names = (exMeta(opts.current).alternatives || []).filter((n) => n !== opts.current);
        const found = names.map((n) => allExercises().find((e) => e.name === n)).filter(Boolean);
        if (found.length) alts = '<h3 class="pick-head-cat">Suggested alternatives <span class="muted">' + found.length + "</span></h3>" + found.map(row).join("");
      }
      const groups = viewCat === "All" ? CATEGORIES : [viewCat];
      return alts + groups.map((c) => {
        const list = allExercises().filter((e) => (viewCat === "All" ? e.category === c : inCategory(e, c))).sort(byPopularThenName);
        return list.length ? section(c, list, Boolean(typedCat)) : "";
      }).join("") + '<button class="text-btn" data-act="custom-ex">Can\'t find it? Add your own exercise</button>';
    };
    const refresh = () => { document.getElementById("pick-list").innerHTML = listHtml(); };
    openSheet('<div class="pick-top"><h2>' + (mode === "swap" ? "Swap exercise" : "Add exercise") + '</h2><p class="hint" id="pick-count">' + (mode === "swap" ? "Sets and reps stay the same." : "Tap to add. You can add several.") + "</p>" +
      '<label class="search">' + ICON.search + '<input class="input" id="pick-q" type="search" placeholder="Search: bench, glutes, legs…" autocomplete="off" aria-label="Search exercises"></label>' +
      '<div class="chip-grid" id="pick-cats" role="group" aria-label="Categories">' + chips() + "</div></div>" +
      '<div class="pick-list" id="pick-list">' + listHtml() + "</div>" +
      '<div class="pick-bottom"><button class="btn btn-teal btn-block" data-act="sheet-close">Done</button></div>', {
      onAct(act, el) {
        if (act === "pick-cat") {
          cat = el.dataset.cat;
          state.picker.lastCategory = cat; save();
          open.clear();
          if (q) { q = ""; document.getElementById("pick-q").value = ""; }
          document.getElementById("pick-cats").innerHTML = chips();
          refresh();
          document.getElementById("pick-list").scrollIntoView({ block: "nearest" });
          return true;
        }
        if (act === "pick-more") { open.add(el.dataset.cat); refresh(); return true; }
        if (act === "pick-info") { const n = el.dataset.name; infoSheet(n); sheet.onClose = () => pickerSheet(opts); return true; }
        if (act === "custom-ex") { customExerciseSheet(opts, categoryFromQuery(q) ? "" : q); return true; }
        if (act === "pick") {
          const name = el.dataset.name;
          if (mode === "swap") { closeSheet(); opts.onPick(name); return true; }
          opts.onPick(name);
          added++;
          el.querySelector(".ex-detail").textContent = "Added ✓ (tap to add again)";
          el.querySelector(".ex-detail").style.color = "var(--tm-teal)";
          document.getElementById("pick-count").textContent = opts.addedText(added);
          return true;
        }
      }
    });
    const input = document.getElementById("pick-q");
    input.addEventListener("input", () => { q = input.value; refresh(); });
  }

  /* The picker as the day editor uses it */
  function editorPicker(mode, i) {
    return {
      mode: mode,
      current: mode === "swap" ? edit.plan.items[i].exercise : null,
      addedText: (n) => plural(n, "exercise") + " added to Day " + (edit.day + 1) + ".",
      onPick(name) {
        if (mode === "swap") {
          const it = edit.plan.items[i];
          const meta = exMeta(name);
          it.exercise = name;
          it.id = M.uid("it");             // a different exercise: sets logged for the old one don't carry over
          it.equipment = meta.equipment || null;
          if (isCardioType(meta.type) && !it.durationMin) it.durationMin = M.DEFAULT_CARDIO_MINUTES;
          markDirty();
          toast("Swapped to " + name);
          return;
        }
        edit.plan.items.push(M.newItem(name, exMeta(name), state.picker.lastSets));
        markDirty();
      }
    };
  }

  function customExerciseSheet(opts, typed) {
    const catPills = CATEGORIES.map((c, i) => '<button class="pill" data-act="cx-cat" data-cat="' + c + '" aria-pressed="' + (i === 0) + '">' + c + "</button>").join("");
    const eqPills = EQUIP.map((c) => '<button class="pill" data-act="cx-eq" data-eq="' + c + '" aria-pressed="false">' + EQUIP_SHORT[c] + "</button>").join("");
    let cat = CATEGORIES[0], eq = null;
    openSheet("<h2>Add your own exercise</h2>" +
      '<label class="field"><span class="field-label">Name</span><input class="input" id="cx-name" maxlength="60" value="' + esc(typed || "") + '" autofocus></label>' +
      '<div class="field"><span class="field-label">Category</span><div class="pill-row" id="cx-cats">' + catPills + "</div></div>" +
      '<div class="field"><span class="field-label">Equipment</span><div class="pill-row" id="cx-eqs">' + eqPills + "</div></div>" +
      '<span class="error-text" id="cx-err" hidden></span>' +
      '<button class="btn btn-teal btn-block" data-act="cx-save">Add exercise</button>' +
      '<button class="btn btn-outline btn-block" data-act="sheet-close">Cancel</button>', {
      onAct(act, el) {
        if (act === "cx-cat") { cat = el.dataset.cat; document.querySelectorAll("#cx-cats .pill").forEach((b) => b.setAttribute("aria-pressed", b === el)); return true; }
        if (act === "cx-eq") { eq = el.dataset.eq; document.querySelectorAll("#cx-eqs .pill").forEach((b) => b.setAttribute("aria-pressed", b === el)); return true; }
        if (act === "cx-save") {
          const name = document.getElementById("cx-name").value.trim().replace(/\s+/g, " ");
          const err = document.getElementById("cx-err");
          if (!name) { err.textContent = "Give the exercise a name."; err.hidden = false; return true; }
          if (allExercises().some((e) => e.name.toLowerCase() === name.toLowerCase())) { err.textContent = "There's already an exercise called that. Search for it instead."; err.hidden = false; return true; }
          const type = cat === "Cardio" ? "cardio" : cat === "Yoga" ? "session" : cat === "Mobility" ? "mobility" : "strength";
          state.customExercises.push({ name: name, category: cat, equipment: eq, type: type, muscles: "", howTo: "Your own exercise.", custom: true });
          save();
          closeSheet();
          opts.onPick(name);
          if (opts.mode !== "swap") toast(name + " added");
          return true;
        }
      }
    });
  }

  /* --- One exercise in a day: sets, reps, time, equipment, note --- */
  function itemSheet(i) {
    const it = M.clone(edit.plan.items[i]);
    const meta = exMeta(it.exercise);
    const cardio = isCardioType(meta.type), timed = meta.type === "mobility";
    const n = edit.plan.items.length;
    const eqPills = EQUIP.map((c) => '<button class="pill" data-act="it-eq" data-eq="' + c + '" aria-pressed="' + (it.equipment === c) + '">' + EQUIP_SHORT[c] + "</button>").join("");
    const stepper = (label) => '<div class="switch-row"><span>' + label + '</span><div class="stepper"><button class="icon-btn" data-act="it-sets" data-dir="-1" aria-label="Fewer">' + ICON.minus + '</button><output id="it-sets">' + it.sets + '</output><button class="icon-btn" data-act="it-sets" data-dir="1" aria-label="More">' + ICON.plus + "</button></div></div>";
    openSheet('<div class="card-row"><h2>' + esc(it.exercise) + '</h2><button class="icon-btn" data-act="it-info" aria-label="How to do it">' + ICON.info + "</button></div>" +
      (cardio
        ? '<label class="field"><span class="field-label">Minutes</span><input class="input" id="it-min" inputmode="numeric" value="' + (it.durationMin || "") + '"></label>'
        : stepper("Sets") +
          (timed ? "" : '<div class="field"><span class="field-label">Count</span><div class="segmented" id="it-unit">' +
            '<button data-act="it-unit" data-v="reps" aria-pressed="' + (it.unit !== "steps") + '">Reps</button><button data-act="it-unit" data-v="steps" aria-pressed="' + (it.unit === "steps") + '">Steps</button></div></div>') +
          '<div class="switch-row"><span>Each side<span class="hint" style="display:block;margin:0">For one leg or arm at a time</span></span><label class="switch"><input type="checkbox" id="it-side"' + (it.perSide ? " checked" : "") + ' aria-label="Each side"><span></span></label></div>' +
          '<label class="field"><span class="field-label" id="it-reps-label">' + (timed ? "Seconds per set" : it.unit === "steps" ? "Steps" : "Reps") + '</span><input class="input" id="it-reps" ' + (timed ? 'inputmode="numeric"' : "") + ' value="' + esc(it.reps) + '" placeholder="' + (timed ? "30" : "8, or a range like 8-12, or Max") + '"></label>') +
      '<span class="error-text" id="it-err" hidden></span>' +
      (cardio || timed ? "" : '<div class="field"><span class="field-label">Equipment</span><div class="pill-row" id="it-eqs">' + eqPills + "</div></div>") +
      '<label class="field"><span class="field-label">Note (optional)</span><input class="input" id="it-note" maxlength="80" value="' + esc(it.note) + '" placeholder="For example: slow tempo, pause at the bottom"></label>' +
      '<div class="btn-row"><button class="btn btn-outline btn-small" data-act="it-move" data-dir="-1"' + (i === 0 ? " disabled" : "") + ">" + ICON.up + " Move up</button>" +
      '<button class="btn btn-outline btn-small" data-act="it-move" data-dir="1"' + (i === n - 1 ? " disabled" : "") + ">" + ICON.down + " Move down</button></div>" +
      '<div class="btn-row"><button class="btn btn-outline btn-small" data-act="it-swap">Swap exercise</button><button class="btn btn-danger btn-small btn-pill" data-act="it-delete">Remove</button></div>' +
      '<button class="btn btn-teal btn-block" data-act="it-done">Done</button>', {
      onAct(act, el) {
        if (act === "it-sets") {
          it.sets = M.clamp(it.sets + Number(el.dataset.dir), 1, M.MAX_SETS);
          document.getElementById("it-sets").textContent = it.sets;
          return true;
        }
        if (act === "it-unit") {
          if (el.dataset.v === "steps") it.unit = "steps"; else delete it.unit;
          document.querySelectorAll("#it-unit button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.v === (it.unit || "reps")));
          document.getElementById("it-reps-label").textContent = it.unit === "steps" ? "Steps" : "Reps";
          return true;
        }
        if (act === "it-eq") {
          it.equipment = it.equipment === el.dataset.eq ? null : el.dataset.eq;
          document.querySelectorAll("#it-eqs .pill").forEach((b) => b.setAttribute("aria-pressed", b.dataset.eq === it.equipment));
          return true;
        }
        if (act === "it-info") { infoSheet(it.exercise); sheet.onClose = () => itemSheet(i); return true; }
        if (act === "it-swap") { closeSheet(); pickerSheet(editorPicker("swap", i)); return true; }
        if (act === "it-delete") { edit.plan.items.splice(i, 1); closeSheet(); markDirty(); toast(it.exercise + " removed"); return true; }
        if (act === "it-move" || act === "it-done") {
          const err = document.getElementById("it-err");
          if (cardio) {
            const mins = document.getElementById("it-min").value.trim();
            const m = mins === "" ? null : Number(mins);
            if (m !== null && !(m > 0 && m <= 600)) { err.textContent = "Minutes should be a number from 1 to 600."; err.hidden = false; return true; }
            it.durationMin = m;
          } else {
            const raw = document.getElementById("it-reps").value;
            const reps = timed ? (/^\d{1,4}$/.test(raw.trim()) && Number(raw) > 0 ? String(Number(raw)) : null) : M.cleanReps(raw);
            if (!reps) { err.textContent = timed ? "Seconds should be a number, like 30." : (it.unit === "steps" ? "Steps" : "Reps") + " should be a number (8), a range (8-12) or Max."; err.hidden = false; return true; }
            it.reps = reps;
            if (document.getElementById("it-side").checked) it.perSide = true; else delete it.perSide;
          }
          it.note = document.getElementById("it-note").value.trim();
          edit.plan.items[i] = it;
          if (!cardio) state.picker.lastSets = it.sets;
          if (act === "it-move") {
            const j = i + Number(el.dataset.dir);
            const items = edit.plan.items;
            [items[i], items[j]] = [items[j], items[i]];
            closeSheet(); markDirty(); itemSheet(j);
          } else { closeSheet(); markDirty(); }
          save();
          return true;
        }
      }
    });
  }

  /* --- "Where should this change go?" --- */
  /* ctx (optional): { p, week, day, prefer } for changes made from the workout screen */
  function scopeSheet(onDone, ctx) {
    const p = ctx ? ctx.p : state.programmes[edit.pid];
    const w = ctx ? ctx.week : edit.week, d = ctx ? ctx.day : edit.day;
    const preferWeek = Boolean(ctx && ctx.prefer === "week");
    if (p.weekCount === 1) { onDone("all"); return; }
    const others = M.changedWeeksForDay(p, d, w);
    const list = (ws) => ws.length === 1 ? "Week " + ws[0] : "Weeks " + ws.slice(0, -1).join(", ") + " and " + ws[ws.length - 1];
    const opt = (val, title, note, checked) => '<label class="choice"><input type="radio" name="scope" value="' + val + '"' + (checked ? " checked" : "") + "><span><strong>" + esc(title) + "</strong>" + (note ? "<small>" + esc(note) + "</small>" : "") + "</span></label>";
    let opts;
    if (w === 1) {
      const keeps = others.length ? list(others) + " keep their own changes to this day." : "Every week of this program follows Week 1 for this day.";
      opts = opt("base", "Week 1 and the weeks that follow it", keeps, !preferWeek) +
        opt("week", "Just Week 1", "The other weeks stay as they are.", preferWeek) +
        (others.length ? opt("all", "Every week, including " + list(others), "Their own changes to Day " + (d + 1) + " are replaced.", false) : "");
    } else {
      const after = others.filter((x) => x > w);
      opts = opt("week", "Just Week " + w, "Good for a deload or a one-off swap.", true) +
        (w < p.weekCount ? opt("fromHere", "Week " + w + " and every week after", "Weeks " + w + "–" + p.weekCount + ". Earlier weeks stay as they are." + (after.length ? " Replaces the changes in " + list(after) + "." : ""), false) : "") +
        opt("all", "Every week", others.length ? "Becomes the Week 1 plan, replacing the changes in " + list(others) + "." : "Becomes the Week 1 plan for this day.", false);
    }
    openSheet("<h2>Where should this change go?</h2><p class=\"muted\">You changed Week " + w + " · Day " + (d + 1) + ".</p>" + opts +
      '<button class="btn btn-teal btn-block" data-act="scope-apply">Apply change</button>' +
      '<button class="btn btn-outline btn-block" data-act="sheet-close">' + (ctx ? "Cancel" : "Keep editing") + "</button>", {
      onAct(act) {
        if (act === "scope-apply") {
          const v = ($overlay.querySelector('input[name="scope"]:checked') || {}).value || "week";
          closeSheet();
          onDone(v);
          return true;
        }
      }
    });
  }

  /* ================= Workout pop-ups ================= */
  function rerenderKeep() {
    const y = window.scrollY;
    render();
    window.scrollTo(0, y);
  }
  /* A day or exercise marked Did Not Complete takes no sets until it's undone */
  function closedToast(ctx, id) {
    if (ctx.dncDay) { toast("This workout is marked as did not complete. Tap Retry at the bottom to log it."); return true; }
    const il = ctx.log && ctx.log.items[id];
    if (il && il.dnc) { toast("This exercise is marked Did not complete. Tap DNC on its card to log it."); return true; }
    return false;
  }
  function lockedToast() { toast("This workout is completed. Tap Edit Completed Workout to change it."); }
  function itemOf(ctx, id) { return ctx.plan.items.find((x) => x.id === id) || null; }
  function equipOf(ctx, it) { const il = ctx.log && ctx.log.items[it.id]; return (il && il.equipment) || it.equipment || null; }

  function saveSet(ctx, it, i, value) {
    const log = L.ensureLog(state.logs, ctx.p.id, ctx.week, ctx.day);
    const before = (log.items[it.id] && log.items[it.id].sets[i]) || null;
    if (value && before && before.ss) value = Object.assign({}, value, { ss: true });      // keep the superset marker
    L.setSet(log, it.id, i, value, Date.now());
    const il = L.itemLog(log, it.id);
    if (!il.equipment && it.equipment) il.equipment = it.equipment;   // record what was used
    const rs = state.restSession;
    const restSec = rs && rs.key === ctx.p.id + ":" + ctx.week + "-" + ctx.day ? rs.sec : Number(state.settings.restSec) || 0;
    if (value && restSec && kindFor(it.exercise) === "strength") {
      const t = L.totals(ctx.plan, log, kindFor);
      state.rest = t.setsDone < t.setsTotal ? { until: Date.now() + restSec * 1000 } : null;   // no rest after the last set
    }
    save();
    rerenderKeep();
  }
  /* The rest timer bar in the workout footer */
  function restHtml() {
    if (!state.rest) return "";
    const left = Math.ceil((state.rest.until - Date.now()) / 1000);
    if (left > 0) {
      return '<div class="rest-bar" role="timer" aria-label="Rest timer"><span><strong id="rest-left">' + fmtClock(left) + "</strong> rest left</span>" +
        '<span class="rest-btns"><button data-act="rest-edit">Edit</button><button data-act="rest-add">+30s</button><button data-act="rest-skip">Skip</button></span></div>';
    }
    return '<div class="rest-bar rest-bar--done" role="status"><span><strong>Rest over.</strong> Next set when you\'re ready.</span><span class="rest-btns"><button data-act="rest-skip">OK</button></span></div>';
  }

  /* Weight and reps for one set, entered in a pop-up */
  function setSheet(id, i) {
    const ctx = currentWorkout();
    if (!ctx) return;
    if (ctx.locked) { lockedToast(); return; }
    if (closedToast(ctx, id)) return;
    const it = itemOf(ctx, id);
    if (!it) return;
    const meta = exMeta(it.exercise);
    const kind = L.kindOf(meta);
    const il = ctx.log && ctx.log.items[id];
    const cur = il && il.sets[i];
    const has = L.isDone(cur, kind);
    const equip = equipOf(ctx, it);
    const last = lastFor(ctx, it, kind);
    const hint = setHint(ctx, it, i, kind, last);
    let start = has ? cur : quickValue(it, kind, hint, equip);
    if (!start) {                                   // not enough for a full guess: fill in what is known
      start = hint ? Object.assign({}, hint.s) : {};
      const target = M.cleanReps(it.reps) || M.DEFAULT_REPS;
      if (kind === "strength" && /^\d+$/.test(target)) start.reps = Number(target);
      if (kind === "cardio" && !start.min && it.durationMin) start.min = it.durationMin;
    }
    const imp = units() === "imperial";
    const row = (fid, label, value, mode, ph) => '<div class="switch-row"><label for="' + fid + '">' + label + '</label><div class="num-step">' +
      '<button class="icon-btn" data-act="ss-step" data-f="' + fid + '" data-dir="-1" aria-label="Less">' + ICON.minus + "</button>" +
      '<input class="input" id="' + fid + '" inputmode="' + mode + '" autocomplete="off" value="' + esc(value == null ? "" : value) + '" placeholder="' + esc(ph || "") + '">' +
      '<button class="icon-btn" data-act="ss-step" data-f="' + fid + '" data-dir="1" aria-label="More">' + ICON.plus + "</button></div></div>";
    const bodyweight = equip === "BW";
    let fields, sub;
    if (kind === "strength") {
      sub = "Set " + (i + 1) + " of " + it.sets + " · target " + (it.reps || M.DEFAULT_REPS) + (it.reps === "Max" ? "" : " " + countWord(it)) + sideText(it);
      fields = row("ss-w", "Weight (" + weightUnit() + (equip === "DB" ? " per hand" : "") + ")", start.kg == null ? "" : fmtW(start.kg), "decimal", bodyweight ? "BW" : "") +
        row("ss-r", (it.unit === "steps" ? "Steps" : "Reps") + (it.perSide ? " each side" : ""), start.reps || "", "numeric", it.reps && it.reps !== "Max" ? it.reps : "") +
        (bodyweight ? '<p class="hint">Bodyweight: leave the weight empty, or enter any extra weight you added.</p>' : "");
    } else if (kind === "cardio") {
      sub = (it.sets > 1 ? "Round " + (i + 1) + " of " + it.sets : "Cardio") + (it.durationMin ? " · planned " + it.durationMin + " min" : "");
      fields = row("ss-min", "Minutes", start.min || "", "decimal", "") +
        row("ss-int", "Effort (1-10)", start.intensity || "", "numeric", "optional") +
        (meta.type === "cardio" ? row("ss-inc", "Incline (%)", start.incline || "", "decimal", "optional") : "");
    } else {
      sub = "Set " + (i + 1) + " of " + it.sets + " · hold " + (it.reps || 30) + " sec" + sideText(it);
      fields = row("ss-sec", "Seconds", start.sec || "", "numeric", "");
    }
    openSheet("<h2>" + esc(it.exercise) + '</h2><p class="muted small">' + esc(sub) + "</p>" + fields +
      '<span class="error-text" id="ss-err" hidden></span>' +
      '<button class="btn btn-teal btn-block" data-act="ss-save">Save set</button>' +
      '<div class="btn-row">' + (has ? '<button class="btn btn-danger btn-pill btn-small" data-act="ss-clear">Clear set</button>' : "") +
      '<button class="btn btn-outline btn-small" data-act="sheet-close">Cancel</button></div>', {
      onAct(act, el) {
        if (act === "ss-step") {
          const inp = document.getElementById(el.dataset.f);
          const step = { "ss-w": imp ? 5 : 2.5, "ss-r": 1, "ss-min": 1, "ss-int": 1, "ss-inc": 0.5, "ss-sec": 5 }[el.dataset.f];
          const max = { "ss-int": 10 }[el.dataset.f] || 9999;
          let v = parseNum(inp.value);
          if (!Number.isFinite(v)) v = 0;
          v = Math.min(max, Math.max(0, v + Number(el.dataset.dir) * step));
          inp.value = v ? fmtNum(v) : "";
          return true;
        }
        if (act === "ss-clear") { closeSheet(); saveSet(ctx, it, i, null); toast("Set " + (i + 1) + " cleared"); return true; }
        if (act === "ss-save") {
          const err = document.getElementById("ss-err");
          const fail = (m) => { err.textContent = m; err.hidden = false; return true; };
          const num = (fid) => parseNum((document.getElementById(fid) || {}).value);
          let value;
          if (kind === "strength") {
            const w = num("ss-w"), r = num("ss-r");
            if (!(Number.isInteger(r) && r >= 1 && r <= 300)) return fail("Enter the reps you did, as a whole number.");
            if (w !== null && !(w >= 0 && w <= (imp ? 2200 : 1000))) return fail("That weight doesn't look right. Use numbers only, like " + (imp ? "135" : "62.5") + ".");
            value = { kg: w ? (imp ? lbToKg(w) : w) : null, reps: r };
          } else if (kind === "cardio") {
            const m = num("ss-min"), e = num("ss-int"), inc = num("ss-inc");
            if (!(m > 0 && m <= 600)) return fail("Enter the minutes, from 1 to 600.");
            if (e !== null && !(Number.isInteger(e) && e >= 1 && e <= 10)) return fail("Effort is a whole number from 1 to 10.");
            if (inc !== null && !(inc >= 0 && inc <= 40)) return fail("Incline should be between 0 and 40%.");
            value = { min: m, intensity: e, incline: inc };
          } else {
            const sec = num("ss-sec");
            if (!(Number.isInteger(sec) && sec >= 1 && sec <= 3600)) return fail("Enter the seconds, as a whole number.");
            value = { sec: sec };
          }
          closeSheet();
          saveSet(ctx, it, i, value);
          return true;
        }
      }
    });
  }

  function equipSheet(id) {
    const ctx = currentWorkout();
    if (!ctx) return;
    if (ctx.locked) { lockedToast(); return; }
    const it = itemOf(ctx, id);
    const cur = equipOf(ctx, it);
    const pills = EQUIP.map((c) => '<button class="pill" data-act="eq-pick" data-eq="' + c + '" aria-pressed="' + (c === cur) + '">' + EQUIP_SHORT[c] + " · " + esc(TM_EQUIPMENT[c]) + "</button>").join("");
    openSheet("<h2>Equipment for " + esc(it.exercise) + '</h2><p class="muted small">What you\'re using today. It\'s saved with your sets, so you can see it next time. Dumbbell weights are per hand.</p>' +
      '<div class="pill-row">' + pills + "</div>" +
      '<button class="btn btn-outline btn-block" data-act="sheet-close">Cancel</button>', {
      onAct(act, el) {
        if (act !== "eq-pick") return;
        const log = L.ensureLog(state.logs, ctx.p.id, ctx.week, ctx.day);
        L.itemLog(log, id).equipment = el.dataset.eq;
        save();
        closeSheet();
        rerenderKeep();
        return true;
      }
    });
  }

  function scopeMessage(scope, week) {
    return { base: "Changed for Week 1 and the weeks that follow it", week: "Changed for Week " + week + " only", fromHere: "Changed for Week " + week + " onwards", all: "Changed for every week" }[scope];
  }
  /*
   Change the exercises of the workout on screen. A completed (frozen) workout changes on its own.
   Otherwise the change goes into the programme: just this week, or wherever the person picks.
  */
  function changeWorkoutDay(mutate, ask, quiet) {
    const ctx = currentWorkout();
    if (!ctx) return;
    if (ctx.frozen) {
      mutate(ctx.log.plan);
      save(); rerenderKeep();
      if (!quiet) toast("Changed for this workout only");
      return;
    }
    const plan = M.planFor(ctx.p, ctx.week, ctx.day);
    mutate(plan);
    const apply = (scope) => {
      M.applyDayEdit(ctx.p, ctx.week, ctx.day, plan, scope);
      save(); rerenderKeep();
      if (!quiet) toast(scopeMessage(scope, ctx.week));
    };
    if (ask) scopeSheet(apply, { p: ctx.p, week: ctx.week, day: ctx.day, prefer: "week" });
    else apply("week");
  }
  function loggedCount(ctx, it) {
    const il = ctx.log && ctx.log.items[it.id];
    const kind = kindFor(it.exercise);
    return il ? il.sets.filter((s) => L.isDone(s, kind)).length : 0;
  }

  /* Edit one exercise in the workout: swap, sets, order, remove */
  function optionsSheet(id) {
    const ctx = currentWorkout();
    if (!ctx) return;
    if (ctx.locked) { lockedToast(); return; }
    const idx = ctx.plan.items.findIndex((x) => x.id === id);
    if (idx < 0) return;
    const it = ctx.plan.items[idx];
    const kind = kindFor(it.exercise);
    const n = ctx.plan.items.length;
    let sets = it.sets;
    const logged = loggedCount(ctx, it);
    openSheet("<h2>" + esc(it.exercise) + "</h2>" +
      '<p class="muted small">' + (ctx.frozen ? "This workout was completed, so changes apply to it only." : "Swaps and set changes ask which weeks they apply to. Removing changes this day only.") + "</p>" +
      '<button class="btn btn-outline btn-block" data-act="wo-swap">Swap exercise</button>' +
      (kind === "cardio" ? "" : '<div class="switch-row"><span>Sets</span><div class="stepper"><button class="icon-btn" data-act="wo-sets" data-dir="-1" aria-label="Fewer">' + ICON.minus + '</button><output id="wo-sets">' + sets + '</output><button class="icon-btn" data-act="wo-sets" data-dir="1" aria-label="More">' + ICON.plus + "</button></div></div>") +
      '<button class="btn btn-danger btn-pill btn-block" data-act="wo-remove">Remove from this day</button>' +
      '<button class="btn btn-teal btn-block" data-act="wo-opt-done">Done</button>', {
      onAct(act, el) {
        const find = (plan) => plan.items.findIndex((x) => x.id === id);
        if (act === "wo-sets") {
          sets = M.clamp(sets + Number(el.dataset.dir), 1, M.MAX_SETS);
          document.getElementById("wo-sets").textContent = sets;
          return true;
        }
        if (act === "wo-opt-done") {
          closeSheet();
          if (sets !== it.sets) changeWorkoutDay((plan) => { const j = find(plan); if (j >= 0) plan.items[j].sets = sets; }, true);
          return true;
        }
        if (act === "wo-move") {
          closeSheet();
          const dir = Number(el.dataset.dir);
          changeWorkoutDay((plan) => { const j = find(plan), k = j + dir; if (j >= 0 && k >= 0 && k < plan.items.length) [plan.items[j], plan.items[k]] = [plan.items[k], plan.items[j]]; }, false, true);
          optionsSheet(id);
          return true;
        }
        if (act === "wo-dnc-ex") {
          closeSheet();
          L.itemLog(L.ensureLog(state.logs, ctx.p.id, ctx.week, ctx.day), id).dnc = true;
          save(); rerenderKeep();
          toast(it.exercise + " marked Did not complete");
          return true;
        }
        if (act === "wo-remove") {
          const doIt = () => { changeWorkoutDay((plan) => { const j = find(plan); if (j >= 0) plan.items.splice(j, 1); }, false, true); toast(it.exercise + " removed from this day"); };
          if (logged) confirmSheet({ title: "Remove " + it.exercise + "?", body: "The " + plural(logged, "set") + " you logged for it today will be removed too.", yes: "Remove", danger: true, onYes: doIt });
          else { closeSheet(); doIt(); }
          return true;
        }
        if (act === "wo-swap") {
          const pick = () => pickerSheet({
            mode: "swap",
            current: it.exercise,
            onPick(name) {
              const meta = exMeta(name);
              changeWorkoutDay((plan) => {
                const j = find(plan);
                if (j < 0) return;
                const old = plan.items[j];
                plan.items[j] = Object.assign({}, old, { id: M.uid("it"), exercise: name, equipment: meta.equipment || null,
                  durationMin: isCardioType(meta.type) ? (old.durationMin || M.DEFAULT_CARDIO_MINUTES) : null });
              }, true);
            }
          });
          if (logged) confirmSheet({ title: "Swap " + it.exercise + "?", body: "The " + plural(logged, "set") + " you logged for it today will be cleared, because they belong to this exercise.", yes: "Swap exercise", onYes: pick });
          else { closeSheet(); pick(); }
          return true;
        }
      }
    });
  }

  /* ================= Backup and restore ================= */
  function localDate(ts) {
    const d = new Date(ts), two = (x) => String(x).padStart(2, "0");
    return d.getFullYear() + "-" + two(d.getMonth() + 1) + "-" + two(d.getDate());
  }
  function fmtDateLong(ts) { return new Date(ts).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }); }
  /* "Monday, 2nd March 2026" */
  function fmtDay(ts) {
    const d = new Date(ts), n = d.getDate();
    const th = n % 100 >= 11 && n % 100 <= 13 ? "th" : ["th", "st", "nd", "rd"][n % 10] || "th";
    return d.toLocaleDateString("en-GB", { weekday: "long" }) + ", " + n + th + " " + d.toLocaleDateString("en-GB", { month: "long" }) + " " + d.getFullYear();
  }
  function seriesLines(info) {
    return (info.started ? '<span class="hist-line"><strong>Program started:</strong> ' + esc(fmtDay(info.started)) + "</span>" : "") +
      '<span class="hist-line"><strong>Completed:</strong> ' + plural(info.completed, "workout") + "</span>" +
      (info.last ? '<span class="hist-line"><strong>Last session:</strong> ' + esc(fmtDay(info.last)) + "</span>" : "");
  }
  /* Phones: the share sheet (Save to Files, Drive, email). Computers: a normal download. Resolves false if cancelled. */
  async function saveFile(name, text, type) {
    type = type || "application/json";
    const blob = new Blob([text], { type: type });
    /* iPhone/iPad: the share sheet (Save to Files). Android and computers: a normal download into
       Downloads. (Chrome on Android won't share .json files anyway, so it would fall back to this.) */
    if (isIOS() && navigator.canShare && typeof File === "function") {
      try {
        const file = new File([blob], name, { type: type });
        if (navigator.canShare({ files: [file] })) {
          await navigator.share({ files: [file], title: name });
          return true;
        }
      } catch (e) {
        if (e && e.name === "AbortError") return false;
      }
    }
    downloadFile(name, text, type);
    return true;
  }
  function downloadFile(name, text, type) {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([text], { type: type || "application/json" }));
    a.download = name;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  }
  /* 6.6.5: every logged set as a spreadsheet file (CSV: opens in Excel, Google Sheets and Numbers). */
  function exportWorkouts() {
    const rows = L.exportRows(state.programmes, state.logs, M.planFor, kindFor,
      { lb: units() === "imperial", equipName: (c) => (c && typeof TM_EQUIPMENT !== "undefined" && TM_EQUIPMENT[c]) || c || "" });
    if (rows.length < 2) { toast("No workouts to export yet."); return; }
    const workouts = new Set(rows.slice(1).map((r) => r.slice(0, 5).join("|"))).size;
    saveFile("TrackMate workouts " + localDate(Date.now()) + ".csv", L.toCSV(rows), "text/csv").then((ok) => {
      if (ok) toast("Spreadsheet saved: " + plural(workouts, "workout") + ", " + plural(rows.length - 1, "row") + ".");
    });
  }
  function backupNow() {
    const now = Date.now();
    const copy = M.clone(state);
    copy.lastBackupAt = now;
    const file = { app: "TrackMate", kind: "backup", version: 1, appVersion: VERSION, exportedAt: new Date(now).toISOString(), data: copy };
    saveFile("TrackMate backup " + localDate(now) + ".json", JSON.stringify(file)).then((ok) => {
      if (!ok) return;
      state.lastBackupAt = now;
      save();
      if (route.name === "settings" || route.name === "home") rerenderKeep();
      toast("Backup saved. Keep it somewhere off this phone if you can.");
    });
  }
  function restoreFile(file) {
    const reader = new FileReader();
    reader.onload = () => {
      let data;
      try { data = JSON.parse(reader.result); } catch (e) { toast("That file isn't a TrackMate backup."); return; }
      if (!data || data.app !== "TrackMate") { toast("That file isn't a TrackMate backup."); return; }
      if (data.kind === "programme") { toast("That's a single program file. Import it from Programs instead."); return; }
      const d = data.data;
      if (data.kind !== "backup" || !d || typeof d !== "object") { toast("That file isn't a TrackMate backup."); return; }
      if ((d.schema || 1) > 1) { toast("This backup is from a newer TrackMate. Update the app first."); return; }
      const progs = d.programmes && typeof d.programmes === "object" ? d.programmes : {};
      for (const id of Object.keys(progs)) {
        const problem = M.validateProgramme(progs[id]);
        if (problem) { toast("This backup looks damaged. " + problem); return; }
      }
      const when = Date.parse(data.exportedAt) || null;
      confirmSheet({
        title: "Restore this backup?",
        body: (when ? "Made on " + fmtDateLong(when) + ": " : "") + plural(Object.keys(progs).length, "program") + " and " + plural(L.completedCount(d.logs), "completed workout") +
          ". Everything TrackMate 6 has saved on this phone is replaced with it. Your TrackMate 5 data isn't touched.",
        yes: "Restore backup", danger: true,
        onYes: () => {
          state = fromSaved(M.clone(d));
          if (when) state.lastBackupAt = when;
          save(); applyTheme();
          stack.length = 0; route = { name: "home", params: {} }; render(); window.scrollTo(0, 0);
          toast("Backup restored");
        }
      });
    };
    reader.readAsText(file);
  }

  /* ================= Past Workouts: progress chart ================= */
  let hist = { pid: null, ex: null, sel: null };
  function niceTicks(lo, hi, whole) {
    if (lo === hi) { lo -= whole ? 1 : 2.5; hi += whole ? 1 : 2.5; }
    const steps = whole ? [1, 2, 5, 10, 20, 50] : [0.5, 1, 2, 2.5, 5, 10, 20, 25, 50, 100];
    const step = steps.find((c) => (hi - lo) / c <= 3) || 100;
    let t0 = Math.floor(lo / step) * step, t1 = Math.ceil(hi / step) * step;
    if (t0 < 0) t0 = 0;
    const out = [];
    for (let t = t0; t <= t1 + 1e-9; t += step) out.push(Math.round(t * 100) / 100);
    return out;
  }
  function progressCard(p, series) {
    const exs = L.exercisesLogged(p, state.logs, M.planFor, kindFor);
    const picker = (label, act, value, aria) => '<div class="hist-pick"><span class="hist-pick-label">' + label + '</span>' +
      '<button class="hist-pick-btn" data-act="' + act + '" aria-label="' + esc(aria) + '"><span>' + esc(value) + "</span>" + ICON.down + "</button></div>";
    const pills = picker("Program", "hist-prog-pick", p.name, "Program: " + p.name + ". Tap to change") +
      (exs.length ? picker("Exercise", "hist-ex", hist.ex && exs.some((e) => e.name === hist.ex) ? hist.ex : exs[0].name, "Exercise. Tap to change") : "");
    if (!exs.length) return '<section class="card chart-card">' + pills + '<p class="muted small" style="margin:0">Log a weight exercise in ' + esc(p.name) + " to see your progress here.</p></section>";
    if (!hist.ex || !exs.some((e) => e.name === hist.ex)) { hist.ex = exs[0].name; hist.sel = null; }
    const pr = L.progress(p, state.logs, hist.ex, M.planFor);
    const pts = pr.points;
    const imp = units() === "imperial";
    const val = (pt) => pr.mode === "kg" ? (imp ? kgToLb(pt.kg) : pt.kg) : pt.reps;
    const unit = pr.mode === "kg" ? weightUnit() : "reps";
    const show = (v) => fmtNum(v) + " " + unit;
    const first = pts[0], last = pts[pts.length - 1];
    const diff = Math.round((val(last) - val(first)) * 10) / 10;
    const sub = pts.length < 2 ? "Week " + last.week + ". Log it in another week to see a trend."
      : diff === 0 ? "Same as Week " + first.week : (diff > 0 ? "+" : "−") + fmtNum(Math.abs(diff)) + " " + unit + " since Week " + first.week;
    const sel = hist.sel != null && hist.sel < pts.length ? hist.sel : pts.length - 1;
    const pt = pts[sel];
    const desc = (x) => "Week " + x.week + (x.when ? " · " + fmtDate(x.when) : "") + ": " + (x.kg > 0 ? fmtW(x.kg) + " " + weightUnit() + " × " : "") + x.reps + " reps";

    // chart geometry
    const W = 320, H = 150, L0 = 40, R0 = 300, T0 = 14, B0 = 118;
    const vals = pts.map(val);
    const ticks = niceTicks(Math.min.apply(null, vals), Math.max.apply(null, vals), pr.mode === "reps");
    const lo = ticks[0], hi = ticks[ticks.length - 1];
    const y = (v) => B0 - ((v - lo) / (hi - lo || 1)) * (B0 - T0);
    const wMin = first.week, wMax = Math.max(last.week, first.week);
    const x = (w) => wMax === wMin ? (L0 + R0) / 2 : L0 + ((w - wMin) / (wMax - wMin)) * (R0 - L0);
    let svg = "";
    ticks.forEach((t) => { svg += '<line x1="' + L0 + '" x2="' + R0 + '" y1="' + y(t) + '" y2="' + y(t) + '" class="ch-grid"/><text x="' + (L0 - 8) + '" y="' + (y(t) + 4) + '" class="ch-tick" text-anchor="end">' + fmtNum(t) + "</text>"; });
    for (let w = wMin; w <= wMax; w++) svg += '<text x="' + x(w) + '" y="' + (B0 + 22) + '" class="ch-tick" text-anchor="middle">Wk ' + w + "</text>";
    if (pts.length > 1) svg += '<polyline class="ch-line" points="' + pts.map((q) => x(q.week) + "," + y(val(q))).join(" ") + '"/>';
    pts.forEach((q, i) => { svg += '<circle class="ch-dot' + (i === sel ? " ch-dot--sel" : "") + '" cx="' + x(q.week) + '" cy="' + y(val(q)) + '" r="' + (i === sel ? 6 : 4.5) + '"/>'; });
    svg += '<text x="' + Math.min(R0, Math.max(L0, x(last.week))) + '" y="' + (y(val(last)) - 12) + '" class="ch-label" text-anchor="' + (pts.length > 1 ? "end" : "middle") + '">' + fmtNum(val(last)) + "</text>";
    pts.forEach((q, i) => { svg += '<circle class="ch-hit" data-act="hist-point" data-i="' + i + '" cx="' + x(q.week) + '" cy="' + y(val(q)) + '" r="20"><title>' + esc(desc(q)) + "</title></circle>"; });
    const label = (pr.mode === "kg" ? "Heaviest set" : "Most reps") + " of " + hist.ex + " each week: " + pts.map((q) => "Week " + q.week + " " + show(val(q))).join(", ");

    return '<section class="card chart-card">' + pills +
      '<div class="ch-head"><span class="ch-big">' + show(val(last)) + '</span><span class="ch-sub">' + esc(sub) + "</span></div>" +
      '<span class="muted small">' + (pr.mode === "kg" ? "Heaviest set each week" : "Most reps in a set each week (bodyweight)") + "</span>" +
      '<svg class="chart" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + esc(label) + '">' + svg + "</svg>" +
      '<p class="ch-readout" aria-live="polite">' + esc(desc(pt)) + "</p>" +
      '<details class="ch-table"><summary>See the numbers</summary><ul>' + pts.map((q) => "<li>" + esc(desc(q)) + "</li>").join("") + "</ul></details>" +
      "</section>";
  }
  function programmePickSheet() {
    const series = Object.values(state.programmes).map((sp) => ({ p: sp, info: L.seriesInfo(sp, state.logs) }))
      .filter((x) => x.info.active).sort((a, b) => (b.info.touched || 0) - (a.info.touched || 0));
    openSheet("<h2>Show progress for</h2>" + '<div class="ex-list">' +
      series.map(({ p: sp, info }) => '<button class="ex-row" data-act="hist-prog-set" data-pid="' + sp.id + '"' + (sp.id === hist.pid ? ' aria-current="true"' : "") +
        '><span class="ex-main"><span class="ex-name">' + esc(sp.name) + '</span><span class="ex-detail">' + plural(info.completed, "workout") + " completed</span></span></button>").join("") +
      '</div><button class="btn btn-outline btn-block" data-act="sheet-close">Cancel</button>', {
      onAct(act, el) {
        if (act !== "hist-prog-set") return;
        hist.pid = el.dataset.pid; hist.ex = null; hist.sel = null;
        closeSheet(); rerenderKeep();
        return true;
      }
    });
  }
  function exercisePickSheet() {
    const p = state.programmes[hist.pid];
    const exs = L.exercisesLogged(p, state.logs, M.planFor, kindFor);
    openSheet("<h2>Show progress for</h2>" + '<div class="ex-list">' +
      exs.map((e) => '<button class="ex-row" data-act="hist-ex-pick" data-name="' + esc(e.name) + '"' + (e.name === hist.ex ? ' aria-current="true"' : "") +
        '><span class="ex-main"><span class="ex-name">' + esc(e.name) + '</span><span class="ex-detail">' + plural(e.sets, "set") + " logged</span></span></button>").join("") +
      '</div><button class="btn btn-outline btn-block" data-act="sheet-close">Cancel</button>', {
      onAct(act, el) {
        if (act !== "hist-ex-pick") return;
        hist.ex = el.dataset.name; hist.sel = null;
        closeSheet(); rerenderKeep();
        return true;
      }
    });
  }

  /* ================= TrackMate 5 import (6.1.0) ================= */
  /* TrackMate 5 (5.8.0+) leaves its export here for us. TrackMate 6 only ever READS TrackMate 5's keys. */
  const HANDOFF_KEY = "trackmate6Handoff";
  function readHandoff() {
    try { const d = JSON.parse(localStorage.getItem(HANDOFF_KEY)); return d && d.app === "TrackMate" && d.kind === "tm5-export" ? d : null; } catch (e) { return null; }
  }
  function tm5Status() {
    const handoff = readHandoff();
    let raw = false;
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i) || "";
        if (k === "trackmateProfile" || k === "trackmateHistoryLog" || k.indexOf("trackmateWorkoutState") === 0) { raw = true; break; }
      }
    } catch (e) { /* storage blocked */ }
    return { handoff: handoff, raw: raw, found: Boolean(handoff || raw) };
  }
  const LIB_LOWER = new Map(TM_EXERCISES.map((e) => [e.name.toLowerCase(), e]));
  function importCtx() {
    return {
      M: M, L: L, oldNames: TM_OLD_EXERCISE_NAMES, existing: Object.values(state.programmes), now: Date.now(),
      lookup: (n, loose) => LIB.get(n) || customExercises().find((e) => e.name === n) || (loose ? LIB_LOWER.get(n.toLowerCase()) : null) || null
    };
  }
  function previewImport(exp) {
    let out;
    try { out = TMImport5.convert(exp, importCtx()); } catch (e) { toast("That file isn't from TrackMate 5's Move to TrackMate 6."); return; }
    const r = out.report;
    if (!out.programmes.length) {
      toast(r.skipped.some((x) => !x.empty) ? "Everything in this file has already been brought across." : "There's nothing to bring across in this file.");
      return;
    }
    const notes = [
      r.renamed ? plural(r.renamed, "exercise name") + " updated to match TrackMate 6's exercise list." : "",
      r.newExercises.length ? plural(r.newExercises.length, "exercise") + " added as your own: " + r.newExercises.join(", ") + "." : "",
      r.dncDays ? plural(r.dncDays, "day") + " marked Did Not Complete come across as skipped days." : "",
      out.oneRM && out.oneRM.oneRM && Object.keys(SG.fromTm5(out.oneRM.oneRM)).length ? "Your 1RM results come across too." : ""
    ].filter(Boolean);
    const skipped = r.skipped.filter((x) => !x.empty);
    openSheet("<h2>Bring this across?</h2>" +
      '<ul class="import-list">' + r.programmes.map((x) => "<li><span>" + esc(x.name) + '</span><span class="muted">' + plural(x.completed, "workout") + "</span></li>").join("") + "</ul>" +
      (skipped.length ? '<p class="hint" style="margin:0">Already here, so left out: ' + esc(skipped.map((x) => x.name).join(", ")) + ".</p>" : "") +
      (notes.length ? '<ul class="import-notes">' + notes.map((n) => "<li>" + esc(n) + "</li>").join("") + "</ul>" : "") +
      (out.profile ? '<div class="switch-row"><span>Use my TrackMate 5 profile<br><span class="small muted">Name, body details, kg or lb, dark mode</span></span>' +
        '<label class="switch"><input type="checkbox" id="tm5-profile"' + (!state.profile.name ? " checked" : "") + ' aria-label="Use my TrackMate 5 profile"><span></span></label></div>' : "") +
      '<button class="btn btn-teal btn-block" data-act="tm5-apply">Bring it across</button>' +
      '<button class="btn btn-outline btn-block" data-act="sheet-close">Cancel</button>', {
      onAct(act) {
        if (act !== "tm5-apply") return;
        const withProfile = Boolean((document.getElementById("tm5-profile") || {}).checked);
        closeSheet();
        applyImport(out, withProfile);
        return true;
      }
    });
  }
  function applyImport(out, withProfile) {
    out.programmes.forEach((p) => {
      const b = BUILTINS.find((x) => x.tm5 === p.importedFrom.series);
      if (b) { p.builtin = b.key; p.about = b.about; }
      state.programmes[p.id] = p; state.order.push(p.id);
    });
    Object.keys(out.logs).forEach((pid) => { state.logs[pid] = out.logs[pid]; });
    const have = new Set(allExercises().map((e) => e.name));
    out.customExercises.forEach((e) => { if (!have.has(e.name)) state.customExercises.push(e); });
    if (withProfile && out.profile) {
      state.profile = out.profile;
      Object.assign(state.settings, out.settings);
      applyTheme();
    }
    if (!state.activeId || !state.programmes[state.activeId]) state.activeId = out.activeId || out.programmes[0].id;
    state.tm5 = { importedAt: Date.now(), exportedAt: out.exportedAt, oneRM: out.oneRM };
    if (!Object.keys(state.oneRM).length && out.oneRM && out.oneRM.oneRM) state.oneRM = SG.fromTm5(out.oneRM.oneRM, out.oneRM.oneRMEquip, out.exportedAt ? Date.parse(out.exportedAt) : Date.now());
    if (!save()) {
      state = load();          // back to what was saved before
      applyTheme(); render();
      toast("Couldn't bring it across: this phone's storage for TrackMate is full. Nothing was changed.");
      return;
    }
    stack.length = 0; route = { name: "home", params: {} };
    go("history");
    window.scrollTo(0, 0);
    toast("Brought across: " + plural(out.programmes.length, "program") + " and " + plural(out.report.completed, "workout") + ".");
  }
  function readTm5File(file) {
    const reader = new FileReader();
    reader.onload = () => {
      let data = null;
      try { data = JSON.parse(reader.result); } catch (e) { /* not JSON */ }
      if (data && data.app === "TrackMate" && data.kind === "backup") { toast("That's a TrackMate 6 backup. Restore it from Settings instead."); return; }
      if (!data || data.kind !== "tm5-export") { toast("That file isn't from TrackMate 5's Move to TrackMate 6."); return; }
      previewImport(data);
    };
    reader.readAsText(file);
  }

  /* ================= 1RM test (6.2.0) ================= */
  /* Offered once only: after setting up a profile or choosing a programme, whichever comes first. */
  function offerOneRM(title, fromProgramme) {
    if (state.rmOffered || Object.keys(state.oneRM).length || !state.settings.suggested) return false;
    state.rmOffered = true;
    save();
    confirmSheet({ title: title, body: "Do a 1RM test now? It measures your strength so your weights fit you from the start. It's optional, and you can do it any time from the menu or Settings.",
      yes: "Do the 1RM test", no: fromProgramme ? "Start workouts" : "Not now", onYes: () => go("onerm"),
      onNo: fromProgramme ? () => ACTIONS.continue() : () => {} });
    return true;
  }
  const rmEquip = {};
  function rmWeightLabel(eq) { return eq === "DB" ? "One dumbbell (" + weightUnit() + ")" : "Weight (" + weightUnit() + ")"; }
  /* Dumbbells: enter one, it counts both (30 kg each = 60 kg), so it compares with a barbell */
  function rmLoadKg(key, w) {
    const kg = units() === "imperial" ? lbToKg(w) : w;
    const eq = rmEquip[key] || (state.oneRM[key] && state.oneRM[key].equip) || "BB";
    return eq === "DB" ? kg * 2 : kg;
  }
  function rmRead(key) {
    const w = parseNum((document.getElementById("rm-w-" + key) || {}).value), r = parseNum((document.getElementById("rm-r-" + key) || {}).value);
    return { w: w, r: r };
  }
  function rmUpdate(key) {
    const out = document.getElementById("rm-out-" + key);
    if (!out) return;
    const { w, r } = rmRead(key);
    if (!(w > 0) || !(Number.isInteger(r) && r > 0)) { out.textContent = ""; return; }
    const kg = rmLoadKg(key, w);
    out.textContent = "Estimated 1RM: " + fmtW(SG.epley(kg, r)) + " " + weightUnit() + (r > 12 ? " (reps over 12 count as 12)" : r > 6 ? ". A heavier set of 3 to 6 reps is more accurate." : "");
  }
  function rmSave() {
    const now = Date.now();
    const got = [];
    for (const l of SG.LIFTS) {
      const { w, r } = rmRead(l.key);
      if (w == null && r == null) continue;
      if (!(w > 0) || !(Number.isInteger(r) && r >= 1 && r <= 30)) { toast(l.name + ": enter the weight and the reps you did."); return; }
      const kg = rmLoadKg(l.key, w);
      state.oneRM[l.key] = { kg: Math.round(SG.epley(kg, r) * 10) / 10, weight: kg, reps: r, equip: rmEquip[l.key] || (state.oneRM[l.key] && state.oneRM[l.key].equip) || "BB", at: now };
      got.push(l.name);
    }
    if (!got.length) { toast("Enter a weight and reps for at least one lift."); return; }
    save();
    back();
    toast("1RM saved for " + got.join(", ") + ". Suggested weights now use it.");
  }

  /* ================= Menu ================= */
  /* The TrackMate "TM", traced from the original logo picture so it can take the colour theme */
  const LOGO_PATH = "M35,37 L35,84 L101,84 L101,221 L146,254 L146,84 L181,84 L181,280 L227,313 L227,108 L275,183 L328,102 L328,255 L377,221 L377,37 L311,37 L271,101 L231,37 Z";
  function logoMark(cls) { return '<svg class="' + cls + '" viewBox="0 0 417 343" role="img" aria-label="TrackMate"><path d="' + LOGO_PATH + '"/></svg>'; }
  /* Menu icons: simple teal line drawings, one per item */
  const MENU_ICON = {
    home: '<path d="M3.5 11 12 4l8.5 7"/><path d="M5.5 9.5V20h13V9.5"/><path d="M10 20v-5.5h4V20"/>',
    play: '<circle cx="12" cy="12" r="8.5"/><path d="M10 8.6v6.8l5.6-3.4z"/>',
    cal: '<rect x="4" y="5.5" width="16" height="14.5" rx="2.2"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4"/>',
    dumb: '<path d="M6.5 7.5v9M3.5 9.5v5M17.5 7.5v9M20.5 9.5v5M6.5 12h11"/>',
    chart: '<path d="M4 20h16"/><path d="M5 16l4.2-4.4 3.2 3L19 7.5"/><path d="M15 7.5h4v4"/>',
    key: '<circle cx="8" cy="15" r="4"/><path d="M10.9 12.1 19 4M16 7l2.2 2.2M13.8 9.2l1.8 1.8"/>',
    spark: '<path d="M12 3.5l1.9 5.1 5.1 1.9-5.1 1.9L12 17.5l-1.9-5.1L5 10.5l5.1-1.9z"/><path d="M18.5 15.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z"/>',
    help: '<circle cx="12" cy="12" r="8.5"/><path d="M9.6 9.6a2.5 2.5 0 1 1 3.4 2.3c-.6.3-1 .8-1 1.5v.6"/><path d="M12 16.9v.1"/>',
    user: '<circle cx="12" cy="8" r="3.8"/><path d="M4.5 20c1.3-3.8 4.2-5.8 7.5-5.8s6.2 2 7.5 5.8"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 3.2l1.5 2.2 2.6-.7.6 2.6 2.6.9-.8 2.6 2.2 1.5-2.2 1.5.8 2.6-2.6.9-.6 2.6-2.6-.7L12 20.8l-1.5-2.2-2.6.7-.6-2.6-2.6-.9.8-2.6L3.2 12l2.2-1.5-.8-2.6 2.6-.9.6-2.6 2.6.7z"/>'
  };
  function openMenu() {
    const item = (act, icon, label, extra, tag) => '<button class="menu-item" data-act="' + act + '"' + (extra || "") + ">" +
      '<svg class="menu-icon" viewBox="0 0 24 24" aria-hidden="true">' + MENU_ICON[icon] + "</svg><span>" + label + "</span>" + (tag || "") + "</button>";
    const rmDone = Object.keys(state.oneRM || {}).length > 0;
    const rmTag = rmDone ? '<em class="menu-pill menu-pill--done">Completed</em>' : '<em class="menu-pill">Not done yet</em>';
    document.querySelectorAll("#menu-closing").forEach((x) => x.remove());
    const el = document.createElement("div");
    el.id = "menu";
    el.innerHTML = '<div class="menu-backdrop" data-act="menu-close"></div><nav class="menu-panel" aria-label="Menu">' +
      item("menu-go", "home", "Home", ' data-to="home"') +
      item("back-to-workout", "play", "Back to Current Workout") +
      item("menu-go", "cal", "All Workout Programs", ' data-to="programmes"') +
      item("menu-go", "dumb", "1RM Test", ' data-to="onerm" aria-label="1RM Test, ' + (rmDone ? "completed" : "not done yet") + '"', rmTag) +
      item("menu-go", "chart", "Past Workouts &amp; Progress", ' data-to="history"') +
      item("menu-go", "key", "Equipment Key", ' data-to="equipment"') +
      item("menu-go", "spark", "What's New", ' data-to="whatsnew"' + (whatsNewUnseen() ? ' aria-label="What\'s New, new"' : ""),
        whatsNewUnseen() ? '<em class="menu-pill menu-pill--new">New</em>' : "") +
      item("menu-go", "help", "Help &amp; FAQ", ' data-to="help"') +
      item("menu-go", "user", "Profile &amp; Preferences", ' data-to="profile"') +
      item("menu-go", "gear", "Settings", ' data-to="settings"') +
      "</nav>";
    document.body.appendChild(el);
    const first = el.querySelector(".menu-item");
    if (first) first.focus();
    syncGuard();
  }
  /* The menu slides out; tapping away (or choosing something) slides it back */
  function closeMenu() {
    const m = document.getElementById("menu");
    if (!m) return;
    const still = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (still) { m.remove(); syncGuard(); return; }
    m.id = "menu-closing";                 // counts as closed straight away
    m.classList.add("menu--closing");
    setTimeout(() => m.remove(), 200);
    syncGuard();
  }

  /* ================= Actions ================= */
  function pidOf(el) { return el.dataset.pid; }

  function newProgrammeSheet() {
    let weeks = 6, days = 4;
    const stepRow = (label, key, val) => '<div class="switch-row"><span>' + label + '</span><div class="stepper"><button class="icon-btn" data-act="np" data-key="' + key + '" data-dir="-1" aria-label="Fewer">' + ICON.minus + '</button><output id="np-' + key + '">' + val + '</output><button class="icon-btn" data-act="np" data-key="' + key + '" data-dir="1" aria-label="More">' + ICON.plus + "</button></div></div>";
    openSheet("<h2>Create Your Program</h2>" +
      '<label class="field"><span class="field-label">Name</span><input class="input" id="np-name" maxlength="40" placeholder="For example Summer Strength" autofocus></label>' +
      stepRow("Weeks", "weeks", weeks) + stepRow("Days a week", "days", days) +
      '<p class="hint">Up to ' + M.MAX_WEEKS + " weeks and " + M.MAX_DAYS + " days. You build Week 1 and every other week follows it, until you change a week on purpose. You can add or remove weeks later.</p>" +
      '<span class="error-text" id="np-err" hidden></span>' +
      '<button class="btn btn-teal btn-block" data-act="np-create">Create and start building</button>' +
      '<button class="btn btn-outline btn-block" data-act="sheet-close">Cancel</button>', {
      onAct(act, el) {
        if (act === "np") {
          const dir = Number(el.dataset.dir);
          if (el.dataset.key === "weeks") { weeks = M.clamp(weeks + dir, 1, M.MAX_WEEKS); document.getElementById("np-weeks").textContent = weeks; }
          else { days = M.clamp(days + dir, 1, M.MAX_DAYS); document.getElementById("np-days").textContent = days; }
          return true;
        }
        if (act === "np-create") {
          const name = document.getElementById("np-name").value.trim();
          if (!name) { const e = document.getElementById("np-err"); e.textContent = "Give your program a name."; e.hidden = false; return true; }
          const p = M.createProgramme(uniqueName(name), weeks, days);
          state.programmes[p.id] = p;
          state.order.unshift(p.id);
          if (!state.activeId) state.activeId = p.id;
          save();
          closeSheet();
          go("programme", { pid: p.id });
          toast("Start with Week 1. Tap Day 1 to add exercises.");
          return true;
        }
      }
    });
  }

  function copyWeekSheet(p) {
    const weekOpts = (sel) => Array.from({ length: p.weekCount }, (_, i) => '<option value="' + (i + 1) + '"' + (i + 1 === sel ? " selected" : "") + ">Week " + (i + 1) + "</option>").join("");
    const targets = Array.from({ length: p.weekCount }, (_, i) => '<label class="choice" style="padding:8px 12px"><input type="checkbox" name="cw-to" value="' + (i + 1) + '"><span><strong>Week ' + (i + 1) + "</strong></span></label>").join("");
    openSheet("<h2>Copy a week</h2>" +
      '<label class="field"><span class="field-label">Copy every day of</span><select class="input" id="cw-from">' + weekOpts(1) + "</select></label>" +
      '<div class="field"><span class="field-label">Onto</span>' + targets + "</div>" +
      '<p class="hint">The weeks you tick become changed weeks with the same exercises. Workouts you\'ve already finished keep what you did.</p>' +
      '<span class="error-text" id="cw-err" hidden></span>' +
      '<button class="btn btn-teal btn-block" data-act="cw-apply">Copy</button><button class="btn btn-outline btn-block" data-act="sheet-close">Cancel</button>', {
      onAct(act) {
        if (act === "cw-apply") {
          const from = Number(document.getElementById("cw-from").value);
          const to = Array.from($overlay.querySelectorAll('input[name="cw-to"]:checked')).map((x) => Number(x.value)).filter((w) => w !== from);
          if (!to.length) { const e = document.getElementById("cw-err"); e.textContent = "Tick at least one week other than Week " + from + "."; e.hidden = false; return true; }
          M.copyWeek(p, from, to);
          save(); closeSheet(); render();
          toast("Week " + from + " copied onto " + plural(to.length, "week"));
          return true;
        }
      }
    });
  }

  function exportProgramme(p) {
    const data = { app: "TrackMate", kind: "programme", version: 1, exportedAt: new Date().toISOString(), programme: p, customExercises: customExercises() };
    const name = (p.name.replace(/[^A-Za-z0-9 _.-]+/g, "").trim().replace(/\s+/g, " ") || "Program") + ".trackmate.json";
    const text = JSON.stringify(data, null, 1);
    if (!isAndroid()) { saveFile(name, text).then((ok) => { if (ok) toast("Program saved as a file. Keep it somewhere safe or send it to a friend."); }); return; }
    /* Chrome on Android only shares some file types, and .json isn't one of them, but a text file is.
       TrackMate reads either back in. */
    openSheet("<h2>" + esc(p.name) + '</h2><p class="muted small">Send it to a friend (WhatsApp, email, Messages…), or keep a copy in Downloads.</p>' +
      '<button class="btn btn-teal btn-block" data-act="prog-send">Send to someone</button>' +
      '<button class="btn btn-outline btn-block" data-act="prog-save">Save to Downloads</button>' +
      '<button class="btn btn-outline btn-block" data-act="sheet-close">Cancel</button>', {
      onAct(act) {
        if (act === "prog-save") { closeSheet(); downloadFile(name, text); toast("Saved to Downloads."); return true; }
        if (act !== "prog-send") return;
        closeSheet();
        const file = typeof File === "function" ? new File([text], name.replace(/\.json$/, ".txt"), { type: "text/plain" }) : null;
        if (file && navigator.canShare && navigator.canShare({ files: [file] })) {
          navigator.share({ files: [file], title: p.name }).catch((e) => {
            if (!e || e.name !== "AbortError") { downloadFile(name, text); toast("Couldn't open sharing, so it's saved in Downloads. Send it from there."); }
          });
        } else { downloadFile(name, text); toast("Couldn't open sharing, so it's saved in Downloads. Send it from there."); }
        return true;
      }
    });
  }
  function importProgrammeFile(file) {
    const reader = new FileReader();
    reader.onload = () => {
      let data;
      try { data = JSON.parse(reader.result); } catch (e) { toast("That file isn't a TrackMate program."); return; }
      if (!data || data.app !== "TrackMate" || data.kind !== "programme") { toast("That file isn't a TrackMate program."); return; }
      const p = data.programme;
      const problem = M.validateProgramme(p);
      if (problem) { toast(problem); return; }
      (data.customExercises || []).forEach((c) => {
        if (c && c.name && !allExercises().some((e) => e.name.toLowerCase() === String(c.name).toLowerCase()))
          state.customExercises.push({ name: String(c.name).slice(0, 60), category: CATEGORIES.includes(c.category) ? c.category : "Arms", equipment: EQUIP.includes(c.equipment) ? c.equipment : null, type: c.type || "strength", muscles: "", howTo: "Your own exercise.", custom: true });
      });
      const copy = M.clone(p);
      copy.id = M.uid("prog");
      copy.name = uniqueName(String(p.name || "Imported program").slice(0, 40));
      copy.dayCount = copy.days.length;
      copy.overrides = copy.overrides || {};
      copy.source = "imported";
      copy.updatedAt = Date.now();
      M.tidy(copy);
      state.programmes[copy.id] = copy;
      state.order.unshift(copy.id);
      save();
      render();
      toast(copy.name + " imported");
    };
    reader.readAsText(file);
  }

  const ACTIONS = {
    back: () => back(),
    home: () => { stack.length = 0; go("home", {}, { replace: true }); },
    go: (el) => go(el.dataset.to),
    menu: () => openMenu(),
    "menu-close": () => closeMenu(),
    "menu-go": (el) => { closeMenu(); if (el.dataset.to === "home") ACTIONS.home(); else go(el.dataset.to); },
    "menu-soon": (el) => { closeMenu(); toast(el.dataset.msg); },
    continue: () => {
      const p = activeProgramme();
      if (!p) { go("programmes"); toast("Pick or build a program first."); return; }
      const n = nextUp(p);
      go("workout", { pid: p.id, week: n.week, day: n.day });
    },
    "back-to-workout": () => {
      closeMenu();
      const lv = state.lastViewed;
      const p = lv && state.programmes[lv.pid];
      if (p && lv.week <= p.weekCount && lv.day < p.dayCount) go("workout", lv);
      else ACTIONS.continue();
    },
    "open-workout": (el) => go("workout", { pid: pidOf(el), week: Number(el.dataset.week), day: Number(el.dataset.day) }),
    "wo-jump": () => {
      const panel = document.getElementById("wo-jump-panel");
      const still = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (jumpOpen && panel && !still) {
        // slide back up, then take it away
        panel.classList.add("wo-jump-panel--closing");
        const bar = document.querySelector(".wo-review-bar");
        if (bar) bar.setAttribute("aria-expanded", "false");
        setTimeout(() => { jumpOpen = false; if (route.name === "workout") rerenderKeep(); }, 180);
        return;
      }
      jumpOpen = !jumpOpen;
      rerenderKeep();
    },
    "wo-week": (el) => { route.params = Object.assign({}, route.params, { week: Number(el.dataset.v) }); render(); window.scrollTo(0, 0); },
    "wo-day": (el) => { route.params = Object.assign({}, route.params, { day: Number(el.dataset.v) }); jumpOpen = false; render(); window.scrollTo(0, 0); },
    "wo-review": (el) => { route.params = Object.assign({}, route.params, { week: route.params.week + Number(el.dataset.dir) }); render(); window.scrollTo(0, 0); },
    "wo-info": (el) => { const ctx = currentWorkout(); const it = ctx && itemOf(ctx, el.dataset.id); if (it) infoSheet(it.exercise, cardInfo[it.id]); },
    "wo-equip": (el) => equipSheet(el.dataset.id),
    "wo-options": (el) => optionsSheet(el.dataset.id),
    "wo-move-card": (el) => {
      const id = el.dataset.id, dir = Number(el.dataset.dir);
      changeWorkoutDay((plan) => { const j = plan.items.findIndex((x) => x.id === id), k = j + dir; if (j >= 0 && k >= 0 && k < plan.items.length) [plan.items[j], plan.items[k]] = [plan.items[k], plan.items[j]]; }, false, true);
      const btn = document.querySelector('[data-act="wo-move-card"][data-id="' + id + '"][data-dir="' + dir + '"]');
      if (btn && !btn.disabled) btn.focus({ preventScroll: true });
      const card = document.getElementById("card-" + id);
      if (card) { card.scrollIntoView({ block: "nearest" }); card.classList.add("wo-card--moved"); setTimeout(() => card.classList.remove("wo-card--moved"), 600); }
    },
    set: (el) => setSheet(el.dataset.id, Number(el.dataset.i)),
    "set-tick": (el) => {
      const ctx = currentWorkout();
      if (!ctx) return;
      if (ctx.locked) { lockedToast(); return; }
      if (closedToast(ctx, el.dataset.id)) return;
      const it = itemOf(ctx, el.dataset.id), i = Number(el.dataset.i);
      if (!it) return;
      const kind = kindFor(it.exercise);
      const il = ctx.log && ctx.log.items[it.id];
      if (L.isDone(il && il.sets[i], kind)) { setSheet(it.id, i); return; }      // already logged: change or clear it in the pop-up
      const last = lastFor(ctx, it, kind);
      const v = quickValue(it, kind, setHint(ctx, it, i, kind, last), equipOf(ctx, it));
      if (v) saveSet(ctx, it, i, v); else setSheet(it.id, i);
    },
    "wo-add": () => pickerSheet({
      mode: "add",
      addedText: (n) => plural(n, "exercise") + " added to this day only.",
      onPick(name) { changeWorkoutDay((plan) => plan.items.push(M.newItem(name, exMeta(name), state.picker.lastSets)), false, true); }
    }),
    "wo-complete": () => {
      const ctx = currentWorkout();
      if (!ctx) return;
      const t = L.totals(ctx.plan, ctx.log, kindFor);
      const doIt = () => {
        const log = L.ensureLog(state.logs, ctx.p.id, ctx.week, ctx.day);
        L.complete(log, ctx.plan, Date.now());
        save(); render(); window.scrollTo(0, 0);
        const after = () => afterComplete(ctx, t.setsDone > 0);
        if (t.setsDone) summarySheet(ctx, log, after); else after();
      };
      if (t.setsDone === 0) confirmSheet({ title: "Nothing logged yet", body: "Complete this workout without any sets? It will count as done.", yes: "Complete anyway", onYes: doIt });
      else if (t.setsDone < t.setsTotal) confirmSheet({ title: "Complete the workout?", body: "You've logged " + t.setsDone + " of " + plural(t.setsTotal, "set") + ". The sets you didn't log stay empty.", yes: "Complete Workout", onYes: doIt });
      else doIt();
    },
    "wo-unlock": () => {
      const ctx = currentWorkout();
      if (!ctx || !ctx.log) return;
      L.unlock(ctx.log);
      save(); rerenderKeep();
      toast("Unlocked. Tap Complete Workout when you've finished your changes.");
    },
    "wo-dnc-toggle": (el) => {
      const ctx = currentWorkout();
      if (!ctx || ctx.locked || ctx.dncDay) return;
      const il = L.itemLog(L.ensureLog(state.logs, ctx.p.id, ctx.week, ctx.day), el.dataset.id);
      if (il.dnc) delete il.dnc; else il.dnc = true;
      save(); rerenderKeep();
    },
    "set-ss": (el) => {
      const ctx = currentWorkout();
      if (!ctx) return;
      if (ctx.locked) { lockedToast(); return; }
      if (closedToast(ctx, el.dataset.id)) return;
      const il = L.itemLog(L.ensureLog(state.logs, ctx.p.id, ctx.week, ctx.day), el.dataset.id);
      const i = Number(el.dataset.i);
      while (il.sets.length <= i) il.sets.push(null);
      const cur = il.sets[i];
      if (cur && cur.ss) { const c = Object.assign({}, cur); delete c.ss; il.sets[i] = Object.keys(c).length ? c : null; }
      else il.sets[i] = Object.assign({}, cur || {}, { ss: true });
      save(); rerenderKeep();
    },
    "wo-undnc": (el) => {
      const ctx = currentWorkout();
      const il = ctx && ctx.log && ctx.log.items[el.dataset.id];
      if (il) { delete il.dnc; save(); rerenderKeep(); }
    },
    "wo-dnc-day": () => {
      const ctx = currentWorkout();
      if (!ctx) return;
      confirmSheet({
        title: "Did not complete?",
        body: "Are you sure you want to mark this workout as did not complete? If you do manage to complete it later, simply tap Retry, and then you can add your information.",
        yes: "Mark as DNC", danger: true,
        onYes: () => { const lg = L.ensureLog(state.logs, ctx.p.id, ctx.week, ctx.day); lg.dnc = true; lg.dncAt = Date.now(); if (state.rest) state.rest = null; save(); rerenderKeep(); toast("Workout marked as did not complete. Tap Retry if you do it later."); }
      });
    },
    "wo-undnc-day": () => {
      const ctx = currentWorkout();
      if (!ctx || !ctx.log) return;
      delete ctx.log.dnc; delete ctx.log.dncAt; delete ctx.log.dncFrom;
      save(); rerenderKeep();
      toast("Workout open again. Log it as normal.");
    },
    "wo-reset": () => {
      const ctx = currentWorkout();
      if (!ctx) return;
      confirmSheet({
        title: "Clear Week " + ctx.week + " · Day " + (ctx.day + 1) + "?", body: "This clears every set you logged for this day, its time, and whether it was completed or marked DNC. It can't be undone.", yes: "Clear Day", danger: true,
        onYes: () => { delete state.logs[ctx.p.id][L.key(ctx.week, ctx.day)]; save(); rerenderKeep(); toast("Day cleared"); }
      });
    },
    backup: () => backupNow(),
    "away-close": (el) => { state.awaySeenFor = Number(el.dataset.last); save(); rerenderKeep(); },
    "export-csv": () => exportWorkouts(),
    "ti-make": () => {
      draft.text = document.getElementById("ti-text").value;
      draft.weeks = Number(document.getElementById("ti-weeks").value) || 4;
      draft.name = document.getElementById("ti-name").value;
      const err = document.getElementById("ti-err");
      const r = readDraft(draft.text);
      const fail = (m) => { err.textContent = m; err.hidden = false; };
      if (!r.days.length) return fail("TrackMate couldn't find any exercises. Write one per line, like Squat 4x8 80kg.");
      if (r.days.length > M.MAX_DAYS) return fail("That's " + r.days.length + " days. Programs can have up to " + M.MAX_DAYS + " days a week.");
      if (r.weeks && r.weeks >= 1 && r.weeks <= M.MAX_WEEKS) draft.weeks = r.weeks;
      draft.result = r;
      go("checkprog");
    },
    "cp-choose": (el) => {
      const l = draftLine(el);
      pickerSheet({ mode: "swap", onPick: (name) => { l.exercise = name; l.status = "sure"; l.confirmed = true; setKind(l); rerenderKeep(); } });
    },
    "cp-use": (el) => { const l = draftLine(el); l.exercise = el.dataset.name; l.status = "sure"; l.confirmed = true; setKind(l); rerenderKeep(); },
    "cp-own": (el) => {
      const l = draftLine(el);
      customExerciseSheet({ mode: "swap", onPick: (name) => { l.exercise = name; l.status = "sure"; l.confirmed = true; setKind(l); rerenderKeep(); } }, titleCaseName(l.name));
    },
    "cp-skip": (el) => { draftLine(el).skip = true; rerenderKeep(); },
    "cp-undo": (el) => { draftLine(el).skip = false; rerenderKeep(); },
    "cp-create": () => createFromDraft(),
    "ai-mode": (el) => { draft.aiMode = el.dataset.mode; rerenderKeep(); },
    "ai-pick": (el) => {
      const a = aiPrefs(), k = el.dataset.key, v = /^\d+$/.test(el.dataset.val) ? Number(el.dataset.val) : el.dataset.val;
      if (el.dataset.multi) {
        if (v === "BW") a[k] = a[k].includes("BW") ? [] : ["BW"];
        else a[k] = a[k].includes(v) ? a[k].filter((x) => x !== v) : a[k].filter((x) => x !== "BW").concat([v]);
      } else a[k] = v;
      save(); rerenderKeep();
    },
    "ai-copy": () => copyText(aiRequest(), () => toast("Copied. Paste it into your AI app" + (draft.aiMode === "photo" ? " with your photo." : "."))),
    "ai-paste": () => {
      const toText = (text) => {
        draft.text = String(text || "").trim(); draft.source = "ai"; draft.aiMade = draft.aiMode;
        if (draft.aiMode === "design") draft.weeks = aiPrefs().weeks;
        go("typein");
        if (!draft.text) toast("Press and hold in the box, then tap Paste.");
      };
      try {
        if (navigator.clipboard && navigator.clipboard.readText && window.isSecureContext) { navigator.clipboard.readText().then(toText, () => toText("")); return; }
      } catch (e) { /* fall through */ }
      toText("");
    },
    "rm-equip": (el) => {
      rmEquip[el.dataset.lift] = el.dataset.eq;
      rmUpdate(el.dataset.lift);
      el.parentElement.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", b === el));
      const lbl = document.getElementById("rm-wl-" + el.dataset.lift);
      if (lbl) lbl.textContent = rmWeightLabel(el.dataset.eq);
    },
    "rm-save": () => rmSave(),
    "tm5-file": () => document.getElementById("tm5-file").click(),
    "tm5-handoff": () => { const d = readHandoff(); if (d) previewImport(d); else toast("TrackMate 5's data isn't here any more. Choose the file instead."); },
    "rest-add": () => { if (state.rest) { state.rest.until = Math.max(state.rest.until, Date.now()) + 30000; save(); const s = document.getElementById("rest-slot"); if (s) s.innerHTML = restHtml(); } },
    "rest-edit": () => {
      const ctx = currentWorkout();
      if (!ctx) return;
      const key = ctx.p.id + ":" + ctx.week + "-" + ctx.day;
      const cur = state.restSession && state.restSession.key === key ? state.restSession.sec : Number(state.settings.restSec) || 60;
      openSheet("<h2>Rest time</h2>" +
        '<p class="muted small">For the rest of this workout. Your usual rest in Settings stays as it is.</p>' +
        '<div class="rest-choices">' + [30, 45, 60, 90, 120, 180].map((v) => '<button class="pill" data-act="rest-pick" data-v="' + v + '" aria-pressed="' + (v === cur) + '">' + (v < 60 ? v + " s" : v % 60 ? (v / 60).toFixed(1).replace(".0", "") + " min" : v / 60 + " min") + "</button>").join("") + "</div>" +
        '<button class="btn btn-outline btn-block" data-act="sheet-close">Cancel</button>', {
        onAct(act, el) {
          if (act !== "rest-pick") return;
          const sec = Number(el.dataset.v);
          state.restSession = { key: key, sec: sec };
          if (state.rest) state.rest.until = Date.now() + sec * 1000;      // restart this rest at the new length
          save(); closeSheet();
          const slot = document.getElementById("rest-slot"); if (slot) slot.innerHTML = restHtml();
          toast("Rest set to " + el.textContent + " for this workout");
          return true;
        }
      });
    },
    "rest-skip": () => { state.rest = null; save(); const s = document.getElementById("rest-slot"); if (s) s.innerHTML = ""; },
    "open-series": (el) => go("series", { pid: pidOf(el) }),
    "hist-series": (el) => { hist.pid = el.dataset.pid; hist.ex = null; hist.sel = null; rerenderKeep(); },
    "hist-ex": () => exercisePickSheet(),
    "hist-prog-pick": () => programmePickSheet(),
    "hist-point": (el) => { hist.sel = Number(el.dataset.i); rerenderKeep(); },
    "hist-del": (el) => {
      const p = state.programmes[route.params.pid], w = Number(el.dataset.week), d = Number(el.dataset.day);
      confirmSheet({ title: "Delete Week " + w + " · Day " + (d + 1) + "?", body: "This clears the sets you logged and its completion. It can't be undone.", yes: "Delete workout", danger: true,
        onYes: () => { L.deleteWorkout(state.logs, p.id, w, d); save(); rerenderKeep(); toast("Workout deleted"); } });
    },
    reuse: () => {
      const src = state.programmes[route.params.pid];
      if (!src) return;
      const base = src.name.replace(/\s*\((?:\d+|Copy|TrackMate 5)\)\s*$/i, "").trim() || src.name;
      openSheet("<h2>Reuse " + esc(src.name) + "</h2>" +
        '<p class="muted small">A fresh run of the same plan. Week 1 picks up from the weights you finished on, and this run\'s workouts stay in Past Workouts.</p>' +
        '<label class="field"><span class="field-label">Name for the new run</span><input class="input" id="reuse-name" maxlength="60" value="' + esc(uniqueName(base)) + '"></label>' +
        '<span class="error-text" id="reuse-err" hidden></span>' +
        '<button class="btn btn-teal btn-block" data-act="reuse-go">Start the new run</button>' +
        '<button class="btn btn-outline btn-block" data-act="sheet-close">Cancel</button>', {
        onAct(act) {
          if (act !== "reuse-go") return;
          const name = (document.getElementById("reuse-name").value || "").trim();
          const err = document.getElementById("reuse-err");
          if (!name) { err.textContent = "Give the new run a name."; err.hidden = false; return true; }
          if (Object.values(state.programmes).some((p) => p.name.toLowerCase() === name.toLowerCase())) { err.textContent = "You already have a program called that."; err.hidden = false; return true; }
          const copy = M.clone(src);
          copy.id = M.uid("prog"); copy.name = name; copy.createdAt = copy.updatedAt = Date.now();
          copy.reusedFrom = src.id; delete copy.importedFrom; if (copy.source === "tm5") copy.source = "custom";
          state.programmes[copy.id] = copy;
          useProgramme(copy.id);
          closeSheet();
          stack.length = 0; route = { name: "home", params: {} }; render(); window.scrollTo(0, 0);
          toast(name + " started. Week 1 picks up where " + src.name + " finished.");
          return true;
        }
      });
    },
    "hist-del-all": () => {
      const p = state.programmes[route.params.pid];
      confirmSheet({ title: "Delete all workouts in " + p.name + "?", body: "Every set you logged in this program is cleared. The program stays in Programs. It can't be undone, so back up first if you might want them.", yes: "Delete all", danger: true,
        onYes: () => { delete state.logs[p.id]; save(); back(); toast("Workouts deleted"); } });
    },
    restore: () => document.getElementById("restore-file").click(),
    "hide-ios-tip": () => { state.settings.hideIosTip = true; save(); rerenderKeep(); },
    "edit-active": () => { const p = activeProgramme(); if (p) go("programme", { pid: p.id }); },

    seg: (el) => {
      const group = el.dataset.group;
      el.parentElement.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", b === el));
      if (group === "heightUnit") {
        // keep what was typed, converted
        const toFtIn = el.dataset.val === "ftin";
        const cmIn = document.getElementById("pf-cm"), ftIn = document.getElementById("pf-ft"), inIn = document.getElementById("pf-in");
        if (toFtIn && Number(cmIn.value) > 0) { const f = cmToFtIn(Number(cmIn.value)); ftIn.value = f.ft; inIn.value = f.inch; }
        if (!toFtIn && Number(ftIn.value) > 0) cmIn.value = Math.round((Number(ftIn.value) * 12 + Number(inIn.value || 0)) * 2.54);
        document.querySelectorAll("[data-height]").forEach((x) => { x.hidden = x.dataset.height !== el.dataset.val; });
      }
      if (group === "units") {
        const wIn = document.getElementById("pf-weight");
        const toLb = el.dataset.val === "imperial";
        const cur = Number(wIn.value);
        const wasLb = document.getElementById("pf-wunit").textContent === "lb";
        if (cur > 0 && toLb !== wasLb) wIn.value = round1(toLb ? kgToLb(cur) : lbToKg(cur));
        document.getElementById("pf-wunit").textContent = toLb ? "lb" : "kg";
      }
      updateBmi();
    },
    "save-profile": () => {
      const val = (id) => (document.getElementById(id).value || "").trim();
      const pressed = (group) => { const b = document.querySelector('.segmented[data-group="' + group + '"] [aria-pressed="true"]'); return b ? b.dataset.val : ""; };
      const errH = document.getElementById("err-height"), errW = document.getElementById("err-weight");
      errH.hidden = errW.hidden = true;
      const u = pressed("units") || "metric", hu = pressed("heightUnit") || "cm";
      let heightCm = null;
      if (hu === "cm" && val("pf-cm")) heightCm = Number(val("pf-cm"));
      if (hu === "ftin" && (val("pf-ft") || val("pf-in"))) heightCm = (Number(val("pf-ft") || 0) * 12 + Number(val("pf-in") || 0)) * 2.54;
      if (heightCm !== null && !(heightCm >= 100 && heightCm <= 250)) { errH.textContent = hu === "cm" ? "Height should be between 100 and 250 cm." : "Height should be between 3 ft 4 in and 8 ft 2 in."; errH.hidden = false; return; }
      const wRaw = val("pf-weight");
      let weightKg = null;
      if (wRaw) {
        const w = Number(wRaw.replace(",", "."));
        weightKg = u === "imperial" ? lbToKg(w) : w;
        if (!(weightKg >= 30 && weightKg <= 300)) { errW.textContent = u === "imperial" ? "Weight should be between 66 and 660 lb." : "Weight should be between 30 and 300 kg."; errW.hidden = false; return; }
      }
      const ageRaw = val("pf-age");
      const age = ageRaw ? Number(ageRaw) : null;
      if (age !== null && !(age >= 13 && age <= 100)) { errW.textContent = "Age should be between 13 and 100."; errW.hidden = false; return; }
      state.profile = { name: val("pf-name").slice(0, 40), sex: pressed("sex"), heightCm: heightCm ? round1(heightCm) : null, weightKg: weightKg ? round1(weightKg) : null, age: age };
      state.settings.units = u;
      state.settings.heightUnit = hu;
      save();
      back();
      if (!offerOneRM("Profile saved")) toast("Profile saved");
    },
    setting: (el) => {
      state.settings[el.dataset.key] = el.dataset.key === "restSec" ? Number(el.dataset.val) : el.dataset.val;
      save();
      el.parentElement.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", b === el));
      if (el.dataset.key === "units") toast(el.dataset.val === "imperial" ? "Weights now show in pounds" : "Weights now show in kilograms");
      if (el.dataset.key === "histSort") rerenderKeep();
    },
    toggle: (el) => {
      const key = el.dataset.key;
      if (key === "theme") {
        state.settings.theme = el.checked ? "dark" : "light";
        applyTheme();
        const tp = document.querySelector(".tp-circles");      // the swatches show their dark-mode shades
        if (tp) tp.parentElement.outerHTML = themePicker();
      } else state.settings[key] = el.checked;
      save();
    },
    accent: (el) => {
      state.settings.accent = el.dataset.val;
      applyTheme(); save();
      const tp = document.querySelector(".tp-circles");
      if (tp) tp.parentElement.outerHTML = themePicker();
      const b = document.querySelector('.tp-c[aria-checked="true"]');
      if (b) b.focus();
    },
    "reset-all": () => confirmSheet({
      title: "Reset all TrackMate 6 data?",
      body: "This deletes your profile, programs, logged workouts and settings from this phone. It can't be undone, so back up first if you might want them. Your TrackMate 5 data isn't touched.",
      yes: "Delete everything", danger: true,
      onYes: () => { state = defaults(); state.seenWhatsNew = WHATS_NEW[0].v; save(); applyTheme(); stack.length = 0; route = { name: "home", params: {} }; render(); toast("All TrackMate 6 data deleted"); }
    }),

    "new-prog": () => createHowSheet(),
    "import-prog": () => document.getElementById("import-file").click(),
    "use-builtin": (el) => {
      const g = builtinGroups().find((x) => x.id === el.dataset.g);
      if (!g) return;
      if (g.phases.length > 1) phaseSheet(g, startBuiltin); else startBuiltin(g.phases[0]);
    },
    "use-builtin-key": (el) => { const b = builtin(el.dataset.key); if (b) startBuiltin(b); },
    preview: (el) => { const p = { key: el.dataset.key }; if (route.name === "preview") { route.params = p; render(); window.scrollTo(0, 0); } else go("preview", p); },
    "preview-week": (el) => { route.params = Object.assign({}, route.params, { week: Number(el.dataset.w) }); rerenderKeep(); },
    fold: (el) => {
      const key = el.dataset.sec;
      const f = Array.isArray(state.folded) ? state.folded.filter((k) => k !== key) : [];
      if (!isFolded(key)) f.push(key);
      state.folded = f; save(); rerenderKeep();
      const head = document.querySelector('.fold-head[data-sec="' + key + '"]'); if (head) head.focus({ preventScroll: true });
    },
    "move-builtin": (el) => {
      // Moves within its own list (built-in programs or Requests): swap with the neighbour in that list
      const all = builtinGroups(), ids = all.map((g) => g.id);
      const sec = all.filter((g) => g.request === (el.dataset.sec === "req")).map((g) => g.id);
      const i = sec.indexOf(el.dataset.g), j = i + Number(el.dataset.dir);
      if (i < 0 || j < 0 || j >= sec.length) return;
      const a = ids.indexOf(sec[i]), b = ids.indexOf(sec[j]);
      [ids[a], ids[b]] = [ids[b], ids[a]];
      state.builtinOrder = ids; save(); rerenderKeep();
    },
    "use-prog": (el) => {
      const pid = pidOf(el);
      useProgramme(pid); render();
      if (!offerOneRM(state.programmes[pid].name + " is now in use", true)) toast(state.programmes[pid].name + " is now in use");
    },
    "open-prog": (el) => go("programme", { pid: pidOf(el) }),
    "upnext-more": () => { upnextOpen = !upnextOpen; rerenderKeep(); },
    "start-prog": (el) => {
      const p = state.programmes[pidOf(el)];
      if (!p) return;
      if (state.activeId !== p.id) useProgramme(p.id);
      const n = nextUp(p);
      go("workout", { pid: p.id, week: n.week, day: n.day });
    },
    "move-prog": (el) => {
      // Moves within its own list (current or completed): swap with the neighbour in that list
      const sec = programmeList().filter((p) => progDone(p) === (el.dataset.sec === "done")).map((p) => p.id);
      const i = sec.indexOf(pidOf(el)), j = i + Number(el.dataset.dir);
      if (i < 0 || j < 0 || j >= sec.length) return;
      const a = state.order.indexOf(sec[i]), b = state.order.indexOf(sec[j]);
      [state.order[a], state.order[b]] = [state.order[b], state.order[a]];
      save(); rerenderKeep();
    },
    "rename-prog": (el) => {
      const p = state.programmes[pidOf(el)];
      openSheet('<h2>Rename program</h2><label class="field"><span class="field-label">Name</span><input class="input" id="rn-name" maxlength="40" value="' + esc(p.name) + '" autofocus></label>' +
        '<button class="btn btn-teal btn-block" data-act="rn-save">Save</button><button class="btn btn-outline btn-block" data-act="sheet-close">Cancel</button>', {
        onAct(act) {
          if (act === "rn-save") {
            const n = document.getElementById("rn-name").value.trim();
            if (n && n !== p.name) { p.name = uniqueName(n); p.updatedAt = Date.now(); save(); }
            closeSheet(); render(); return true;
          }
        }
      });
    },
    "delete-prog": (el) => {
      const p = state.programmes[pidOf(el)];
      confirmSheet({
        title: "Delete " + p.name + "?",
        body: "The program" + (L.completedCount({ x: state.logs[p.id] }) ? " and the workouts you logged with it are" : " is") + " removed from this phone. Save a backup first if you might want it back.",
        yes: "Delete program", danger: true,
        onYes: () => {
          delete state.programmes[p.id];
          delete state.logs[p.id];
          if (state.lastViewed && state.lastViewed.pid === p.id) state.lastViewed = null;
          if (state.activeId === p.id) state.activeId = null;
          save(); stack.length = 0; route = { name: "programmes", params: {} }; stack.push({ name: "home", params: {} }); render();
          toast(p.name + " deleted");
        }
      });
    },
    "export-prog": (el) => exportProgramme(state.programmes[pidOf(el)]),
    weeks: (el) => {
      const p = state.programmes[pidOf(el)];
      const n = p.weekCount + Number(el.dataset.dir);
      const apply = () => { M.setWeekCount(p, n); save(); render(); };
      if (n < p.weekCount) {
        const lost = []; for (let d = 0; d < p.dayCount; d++) if (M.isChanged(p, p.weekCount, d)) lost.push(d + 1);
        if (lost.length) { confirmSheet({ title: "Remove Week " + p.weekCount + "?", body: "Week " + p.weekCount + " has its own changes (" + plural(lost.length, "day") + "). They'll be lost.", yes: "Remove week", danger: true, onYes: apply }); return; }
      }
      apply();
    },
    days: (el) => {
      const p = state.programmes[pidOf(el)];
      const n = p.dayCount + Number(el.dataset.dir);
      const apply = () => { M.setDayCount(p, n); save(); render(); };
      if (n < p.dayCount && (p.days[p.dayCount - 1].items.length || Object.keys(p.overrides).some((k) => k.endsWith("-" + (p.dayCount - 1))))) {
        confirmSheet({ title: "Remove Day " + p.dayCount + "?", body: "Its exercises are removed from every week.", yes: "Remove day", danger: true, onYes: apply });
        return;
      }
      apply();
    },
    "copy-week": (el) => copyWeekSheet(state.programmes[pidOf(el)]),

    "open-day": (el) => go("day", { pid: pidOf(el), week: Number(el.dataset.week), day: Number(el.dataset.day) }),
    "day-step": (el) => {
      const p = state.programmes[edit.pid];
      let w = edit.week, d = edit.day + Number(el.dataset.dir);
      if (d < 0) { w -= 1; d = p.dayCount - 1; }
      if (d >= p.dayCount) { w += 1; d = 0; }
      if (w < 1 || w > p.weekCount) return;
      leaveGuard(() => { route = { name: "day", params: { pid: p.id, week: w, day: d } }; render(); window.scrollTo(0, 0); });
    },
    item: (el) => itemSheet(Number(el.dataset.i)),
    picker: () => pickerSheet(editorPicker("add")),
    "discard-day": () => { edit = null; render(); toast("Changes discarded"); },
    "reset-day": () => {
      const p = state.programmes[edit.pid];
      confirmSheet({
        title: "Go back to the Week 1 plan?", body: "Week " + edit.week + " · Day " + (edit.day + 1) + " will follow Week 1 again.", yes: "Use the Week 1 plan",
        onYes: () => { M.resetWeekDay(p, edit.week, edit.day); save(); edit = null; render(); toast("Following Week 1 again"); }
      });
    },
    "save-day": () => {
      const p = state.programmes[edit.pid];
      const t = document.getElementById("day-title");
      edit.plan.title = (t && t.value.trim()) || "Day " + (edit.day + 1);
      scopeSheet((scope) => {
        M.applyDayEdit(p, edit.week, edit.day, edit.plan, scope);
        save();
        const msg = { base: "Saved to Week 1 and the weeks that follow it", week: "Saved for Week " + edit.week + " only", fromHere: "Saved for Week " + edit.week + " onwards", all: "Saved for every week" }[scope];
        edit = null;
        render();
        toast(msg);
      });
    },
    "update-now": () => leaveGuard(() => location.reload()),
    "update-later": (el) => el.closest(".update-bar").remove(),
    "sheet-close": () => closeSheet()
  };

  function updateBmi() {
    const el = document.getElementById("pf-bmi");
    if (!el) return;
    const hu = (document.querySelector('.segmented[data-group="heightUnit"] [aria-pressed="true"]') || {}).dataset;
    const u = (document.querySelector('.segmented[data-group="units"] [aria-pressed="true"]') || {}).dataset;
    let cm = 0;
    if (hu && hu.val === "ftin") cm = (Number(document.getElementById("pf-ft").value || 0) * 12 + Number(document.getElementById("pf-in").value || 0)) * 2.54;
    else cm = Number(document.getElementById("pf-cm").value || 0);
    let w = Number((document.getElementById("pf-weight").value || "").replace(",", "."));
    if (u && u.val === "imperial") w = lbToKg(w);
    const b = bmi({ heightCm: cm, weightKg: w });
    el.textContent = b && b > 10 && b < 80 ? "BMI " + b + " (a rough guide only) · " + heightText(cm) : "BMI appears once height and weight are in.";
  }

  /* One click handler for the whole app */
  document.addEventListener("click", (ev) => {
    const el = ev.target.closest("[data-act]");
    if (!el || el.disabled) return;
    const act = el.dataset.act;
    if (act === "sheet-close" && el.classList.contains("sheet-backdrop") && ev.target !== el) return;   // taps inside the sheet
    if (el.getAttribute("aria-disabled") === "true" && act !== "menu-soon") return;
    if (act === "toggle") return;   // handled on change
    if (sheet && sheet.onAct && el.closest("#overlay-root") && sheet.onAct(act, el)) return;
    if (ACTIONS[act]) { ev.preventDefault(); ACTIONS[act](el, ev); }
  });
  document.addEventListener("change", (ev) => {
    const el = ev.target;
    if (el.dataset && el.dataset.act === "toggle") ACTIONS.toggle(el);
    if (el.id === "import-file" && el.files && el.files[0]) { importProgrammeFile(el.files[0]); el.value = ""; }
    if (el.id === "restore-file" && el.files && el.files[0]) { restoreFile(el.files[0]); el.value = ""; }
    if (el.id === "tm5-file" && el.files && el.files[0]) { readTm5File(el.files[0]); el.value = ""; }
  });
  document.addEventListener("input", (ev) => {
    if (ev.target.closest && ev.target.closest("#profile-form")) updateBmi();
    if (ev.target.dataset && ev.target.dataset.rm) rmUpdate(ev.target.dataset.rm);
  });
  document.addEventListener("keydown", (ev) => {
    if (ev.key === "Escape") { if (document.getElementById("menu")) closeMenu(); else if (sheet) closeSheet(); }
  });

  /* Colour themes (6.6.0). The colours themselves live in style.css; Teal is the default. */
  const ACCENTS = [
    { key: "teal", name: "Teal", light: "#1f9aa0", dark: "#1f9aa0" },
    { key: "blue", name: "Blue", light: "#2f6fbe", dark: "#2f6fbe" },
    { key: "purple", name: "Purple", light: "#7149c6", dark: "#8058d2" },
    { key: "orange", name: "Orange", light: "#e86a12", dark: "#e86a12" },
    { key: "charcoal", name: "Charcoal", light: "#3c4653", dark: "#d5dbe2" }
  ];
  function accentOf() { return ACCENTS.find((a) => a.key === state.settings.accent) || ACCENTS[0]; }
  function applyTheme() {
    const root = document.documentElement;
    if (state.settings.theme === "dark") root.dataset.theme = "dark";
    else delete root.dataset.theme;
    const a = accentOf();
    if (a.key === "teal") delete root.dataset.accent; else root.dataset.accent = a.key;
    try { localStorage.setItem("tm6.look", JSON.stringify({ theme: state.settings.theme || "light", accent: a.key })); } catch (e) { /* only speeds up the next start */ }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", a.light);      // the browser bar on Android
  }
  function themePicker() {
    const dark = state.settings.theme === "dark", cur = accentOf().key;
    return '<div class="field"><span class="field-label" id="tp-label">Colour theme</span><div class="tp-circles" role="radiogroup" aria-labelledby="tp-label">' +
      ACCENTS.map((a) => '<button type="button" class="tp-c" role="radio" data-act="accent" data-val="' + a.key + '" aria-checked="' + (a.key === cur) + '" aria-label="' + a.name + '">' +
        '<span class="tp-dot" style="--sw:' + (dark ? a.dark : a.light) + '">' + (a.key === cur ? ICON.check : "") + '</span><span class="tp-name">' + a.name + "</span></button>").join("") +
      "</div></div>";
  }

  /* 6.7.0: keep what's typed while moving around the app (not saved to the phone) */
  document.addEventListener("input", (e) => {
    const t = e.target;
    if (t.id === "ti-text") { draft.text = t.value; const er = document.getElementById("ti-err"); if (er && er.textContent) er.textContent = ""; }
    else if (t.id === "ti-name") draft.name = t.value;
    else if (t.id === "ai-avoid") { aiPrefs().avoid = t.value; save(); const pre = document.querySelector(".ai-pre"); if (pre) pre.textContent = aiRequest(); }
  });
  document.addEventListener("change", (e) => { if (e.target.id === "ti-weeks") draft.weeks = Number(e.target.value) || 4; });

  /* ================= Start ================= */
  depth = (history.state && history.state.tmDepth) || 0;   // reopened partway down: the first sync tidies up
  applyTheme();
  /* TrackMate 5's "Move to TrackMate 6" opens TrackMate 6 at #import */
  if (location.hash === "#import") {
    stack.push({ name: "home", params: {} });
    route = { name: "import5", params: {} };
    try { history.replaceState(null, "", location.pathname + location.search); } catch (e) { /* fine */ }
  }
  render();
  const splash = document.getElementById("tm-splash");
  if (splash) {
    requestAnimationFrame(() => splash.classList.add("tm-splash--run"));
    setTimeout(() => splash.remove(), 600);
  }
  /* The workout clock in the footer */
  setInterval(() => {
    const el = document.getElementById("wo-timer");
    if (!el || route.name !== "workout") return;
    const lg = L.getLog(state.logs, route.params.pid, route.params.week, route.params.day);
    if (lg && lg.startedAt && !lg.completedAt) el.textContent = fmtClock(L.elapsedSec(lg, Date.now()));
    // rest timer
    const slot = document.getElementById("rest-slot");
    if (!slot || !state.rest || (lg && lg.completedAt)) return;
    const over = Date.now() - state.rest.until;
    if (over > 10000) { state.rest = null; save(); slot.innerHTML = ""; return; }      // "Rest over" stays for 10 seconds
    const leftEl = document.getElementById("rest-left");
    if (over < 0 && leftEl) { leftEl.textContent = fmtClock(Math.ceil(-over / 1000)); return; }
    const done = over >= 0;
    if (done && !slot.querySelector(".rest-bar--done")) {
      slot.innerHTML = restHtml();
      if (navigator.vibrate && document.visibilityState === "visible") { try { navigator.vibrate([200, 100, 200]); } catch (e) { /* not supported */ } }
    } else if (!done && !leftEl) slot.innerHTML = restHtml();
  }, 1000);

  /* Updates: always check GitHub for a newer version, and offer it with a bar instead of
     leaving people on an old saved copy. Nothing reloads by itself mid-workout. */
  if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) {
    const hadController = Boolean(navigator.serviceWorker.controller);
    let backAt = Date.now();   // when the app was opened or last came back to the screen
    navigator.serviceWorker.register("service-worker.js", { updateViaCache: "none" }).then((reg) => {
      const check = () => reg.update().catch(() => {});
      document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") { backAt = Date.now(); check(); } });
      setInterval(check, 30 * 60 * 1000);
    }).catch(() => {});
    navigator.serviceWorker.addEventListener("controllerchange", async () => {
      if (!hadController || document.querySelector(".update-bar")) return;   // first install: nothing to update
      // Already running the new version (it arrived when the app opened): nothing to offer.
      const swVersion = await new Promise((resolve) => {
        try {
          const ch = new MessageChannel();
          ch.port1.onmessage = (e) => resolve(e.data);
          navigator.serviceWorker.controller.postMessage("version", [ch.port2]);
          setTimeout(() => resolve(null), 1500);
        } catch (e) { resolve(null); }
      });
      if (swVersion === "tm6-" + VERSION) return;
      if (document.querySelector(".update-bar")) return;
      /* 6.6.3: someone has just come back to the app and isn't in the middle of anything, so the
         new version goes straight in (it feels like the app opening). In a workout, with the menu
         or a pop-up open, while typing, or with unsaved plan changes, they get the bar instead. */
      const a = document.activeElement;
      const busy = ["workout", "typein", "checkprog", "ownai"].includes(route.name) || document.getElementById("menu") || $overlay.querySelector(".sheet") ||
        (edit && edit.dirty) || (a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName));
      if (!busy && document.visibilityState === "visible" && Date.now() - backAt < 20000) {
        try { sessionStorage.setItem("tm6.updated", "1"); } catch (e) { /* the toast is optional */ }
        location.reload();
        return;
      }
      const bar = document.createElement("div");
      bar.className = "update-bar";
      bar.setAttribute("role", "status");
      bar.innerHTML = "<span>A new version of TrackMate is ready.</span>" +
        '<span style="display:flex;gap:6px"><button class="btn" style="background:transparent;color:inherit;border-color:rgba(255,255,255,.4)" data-act="update-later">Later</button>' +
        '<button class="btn btn-teal" data-act="update-now">Update</button></span>';
      document.body.appendChild(bar);
    });
  }
  try {
    if (sessionStorage.getItem("tm6.updated")) { sessionStorage.removeItem("tm6.updated"); setTimeout(() => toast("TrackMate updated to " + VERSION), 400); }
  } catch (e) { /* no toast */ }
  // For tests in a browser: read-only peek at the saved data
  window.TrackMate = { version: VERSION, data: () => M.clone(state), go: (n, p) => go(n, p) };
})();
