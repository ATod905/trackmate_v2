/*
 TrackMate © 2026 Aleks Todorovic
 All rights reserved.

 This software is the intellectual property of Aleks Todorovic.
 Unauthorised copying, modification, distribution, or use of this
 software, in whole or in part, is strictly prohibited.

 TrackMate 6: the app. Screens are drawn from the saved data in one place (render),
 and every button says what it does with data-act="...", handled in one place (ACTIONS).
 Programmes are stored once, through js/model.js.
*/
(function () {
  "use strict";

  const VERSION = "6.0.0";
  const BUILD = "draft 1.2";
  const STORE_KEY = "tm6.data";          // TrackMate 5 used "trackmate…" keys: they are never touched
  const M = window.TMModel;
  const $app = document.getElementById("app");
  const $overlay = document.getElementById("overlay-root");

  /* ================= Exercise library ================= */
  const LIB = new Map(TM_EXERCISES.map((e) => [e.name, e]));
  const EQUIP = ["DB", "BB", "KB", "BND", "BW", "MCH", "CBL"];
  const EQUIP_SHORT = { DB: "DB", BB: "BB", KB: "KB", BND: "Bnd", BW: "BW", MCH: "Mch", CBL: "Cbl" };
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
      settings: { units: "metric", heightUnit: "cm", theme: "light", suggested: true, continueMode: "next" },
      programmes: {},
      order: [],
      activeId: null,
      picker: { lastCategory: "All", lastSets: M.DEFAULT_SETS },
      customExercises: [],
      logs: {},
      lastBackupAt: null,
      createdAt: Date.now()
    };
  }
  function load() {
    const d = defaults();
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (!raw) return d;
      const s = JSON.parse(raw);
      return Object.assign(d, s, {
        profile: Object.assign(d.profile, s.profile),
        settings: Object.assign(d.settings, s.settings),
        picker: Object.assign(d.picker, s.picker)
      });
    } catch (e) {
      return d;
    }
  }
  let state = load();
  function save() {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(state));
    } catch (e) {
      toast("Couldn't save on this phone. Its storage may be full or blocked.");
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
  function itemSummary(it) {
    const meta = exMeta(it.exercise);
    if (isCardioType(meta.type)) {
      const mins = it.durationMin ? it.durationMin + " min" : "Time as you go";
      return it.sets > 1 ? plural(it.sets, "round") + " · " + mins : mins;
    }
    if (meta.type === "mobility") return plural(it.sets, "set") + " × " + (it.reps || "30") + " sec";
    return plural(it.sets, "set") + " × " + (it.reps || M.DEFAULT_REPS) + (it.reps === "Max" ? "" : " reps");
  }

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
    download: '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M7 10l5 5 5-5"/><path d="M12 15V3"/></svg>'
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
  function uniqueName(name) {
    const names = new Set(Object.values(state.programmes).map((p) => p.name.toLowerCase()));
    if (!names.has(name.toLowerCase())) return name;
    let n = 2;
    while (names.has((name + " (" + n + ")").toLowerCase())) n++;
    return name + " (" + n + ")";
  }
  /* Next workout: the first day not finished yet (workout logging arrives in draft 2). */
  function nextUp(p) {
    const done = (state.logs[p.id] || {});
    for (let w = 1; w <= p.weekCount; w++)
      for (let d = 0; d < p.dayCount; d++)
        if (!(done[w + "-" + d] && done[w + "-" + d].completedAt)) return { week: w, day: d };
    return { week: p.weekCount, day: p.dayCount - 1, finished: true };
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
  function go(name, params, opts) {
    const doGo = () => {
      if (!(opts && opts.replace)) stack.push(route);
      route = { name: name, params: params || {} };
      render();
      window.scrollTo(0, 0);
    };
    if (route.name === "day" && name !== "day") leaveGuard(doGo); else doGo();
  }
  function back() {
    const doBack = () => {
      route = stack.pop() || { name: "home", params: {} };
      render();
      window.scrollTo(0, 0);
    };
    if (route.name === "day") leaveGuard(doBack); else doBack();
  }

  /* ================= Screens ================= */
  function header(withBack) {
    return '<header class="header">' +
      (withBack ? '<button class="link-back" data-act="back">‹ Back</button>' : "<span></span>") +
      '<button class="header-logo-btn" data-act="home" aria-label="Home"><img class="header-logo" src="assets/TrackMate_logo_icon.png" alt="TrackMate"></button>' +
      '<button class="menu-btn" data-act="menu" aria-label="Menu" aria-haspopup="true">' + ICON.menu + "</button></header>";
  }

  const SCREENS = {
    home() {
      const p = activeProgramme();
      const name = firstName();
      let upnext = "";
      if (p) {
        const n = nextUp(p);
        const plan = M.planFor(p, n.week, n.day);
        const rows = plan.items.slice(0, 3).map((it) => "<div><span>" + esc(it.exercise) + '</span><span class="muted">' + esc(itemSummary(it)) + "</span></div>").join("");
        const more = plan.items.length > 3 ? '<span class="muted small">+ ' + (plan.items.length - 3) + " more</span>" : "";
        upnext = '<section class="card" aria-label="Up next">' +
          '<div class="card-row"><span class="upnext-label">UP NEXT</span><span class="muted small">' + esc(p.name) + " · Week " + n.week + " of " + p.weekCount + "</span></div>" +
          '<div><h2 class="upnext-title">Day ' + (n.day + 1) + " — " + esc(plan.title) + '</h2><p class="muted small" style="margin:4px 0 0">' +
          (plan.items.length ? plural(plan.items.length, "exercise") : "No exercises yet") + "</p></div>" +
          (rows ? '<div class="ex-preview">' + rows + more + "</div>" : "") +
          '<button class="btn btn-teal btn-block" data-act="open-day" data-pid="' + p.id + '" data-week="' + n.week + '" data-day="' + n.day + '">' +
          (plan.items.length ? "View this workout" : "Add exercises to this day") + "</button>" +
          '<p class="hint" style="margin:0">Logging sets arrives in the next draft. For now you can build and check your programme.</p>' +
          "</section>";
      }
      const profileNudge = !state.profile.name
        ? '<div class="banner">Set up your profile so TrackMate knows your units and can greet you by name.</div>' : "";
      return '<main class="screen">' + header(false) +
        '<img class="welcome-logo" src="assets/logo-trackmate.png" alt="TrackMate">' +
        '<h1 class="welcome-title">' + (name ? "Welcome back, " + esc(name) + "!" : "Welcome!") + "</h1>" +
        '<p class="welcome-tagline">TrackMate: Your Training Buddy.</p>' +
        profileNudge + upnext +
        '<button class="btn btn-outline btn-block" data-act="go" data-to="profile">' + (state.profile.name ? "Edit Profile" : "Setup Profile") + "</button>" +
        '<button class="btn btn-outline btn-block" data-act="go" data-to="programmes">Select a Program</button>' +
        '<button class="btn btn-teal btn-block" data-act="continue">Continue to Workouts</button>' +
        '<p class="footer-note">Version ' + VERSION + " · " + BUILD + "<br>© 2026 TrackMate. All rights reserved.</p></main>";
    },

    profile() {
      const pr = state.profile, s = state.settings;
      const imp = s.units === "imperial";
      const w = pr.weightKg ? round1(imp ? kgToLb(pr.weightKg) : pr.weightKg) : "";
      const ftin = pr.heightCm ? cmToFtIn(pr.heightCm) : { ft: "", inch: "" };
      const seg = (group, val, label, cur) => '<button type="button" data-act="seg" data-group="' + group + '" data-val="' + val + '" aria-pressed="' + (cur === val) + '">' + label + "</button>";
      return '<main class="screen">' + header(true) +
        '<h1 class="screen-title">Profile</h1><p class="screen-subtitle">Used for your units and as a starting point for suggested weights. It stays on this phone.</p>' +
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
        '<section class="card">' + settingsToggles() + "</section>" +
        '<button class="btn btn-teal btn-block" data-act="save-profile">Save Profile</button></main>';
    },

    settings() {
      const s = state.settings;
      const seg = (group, val, label, cur) => '<button type="button" data-act="setting" data-key="' + group + '" data-val="' + val + '" aria-pressed="' + (cur === val) + '">' + label + "</button>";
      const p = activeProgramme();
      return '<main class="screen">' + header(true) +
        '<h1 class="screen-title">Settings</h1>' +
        '<section class="card"><div class="field"><span class="field-label">Units</span><div class="segmented">' + seg("units", "metric", "kg", s.units) + seg("units", "imperial", "lb", s.units) + "</div></div>" +
        settingsToggles(true) + "</section>" +
        '<button class="btn btn-outline btn-block" data-act="go" data-to="profile">Edit Profile</button>' +
        '<button class="btn btn-outline btn-block" data-act="edit-active"' + (p ? "" : " disabled") + ">" + (p ? "Edit Program: " + esc(p.name) : "Edit Program (none in use yet)") + "</button>" +
        '<button class="btn btn-outline btn-block" data-act="go" data-to="equipment">Equipment Key</button>' +
        '<p class="section-label">Your data</p>' +
        '<section class="card"><p class="small muted" style="margin:0">Everything is saved on this phone only. Full backup and restore arrive in the next draft; you can already save each programme as a file from its page.</p></section>' +
        '<button class="btn btn-danger btn-pill btn-block" data-act="reset-all">Reset All Data</button>' +
        '<p class="footer-note">TrackMate ' + VERSION + " · " + BUILD + "</p></main>";
    },

    equipment() {
      const rows = EQUIP.map((c) => '<div class="key-row"><span class="equip-tag">' + EQUIP_SHORT[c] + "</span>" + esc(TM_EQUIPMENT[c]) + "</div>").join("");
      return '<main class="screen">' + header(true) + '<h1 class="screen-title">Equipment Key</h1>' +
        '<p class="screen-subtitle">The tag on each exercise shows what it uses. Dumbbell weights are per hand.</p>' +
        '<section class="card" style="gap:2px">' + rows + "</section></main>";
    },

    programmes() {
      const list = programmeList();
      const cards = list.map((p, i) => {
        const active = p.id === state.activeId;
        return '<section class="card prog-card">' +
          '<div class="card-row"><h2 class="prog-name">' + esc(p.name) + "</h2>" + (active ? '<span class="badge">In use</span>' : "") + "</div>" +
          '<p class="muted small" style="margin:-6px 0 0">' + fmtWeeksDays(p) + " · edited " + since(p.updatedAt) + "</p>" +
          '<div class="prog-actions">' +
          (active ? '<button class="btn btn-teal btn-pill btn-small" data-act="open-prog" data-pid="' + p.id + '">Open</button>'
                  : '<button class="btn btn-teal btn-pill btn-small" data-act="use-prog" data-pid="' + p.id + '">Use this</button>' +
                    '<button class="btn btn-outline btn-pill btn-small" data-act="open-prog" data-pid="' + p.id + '">Edit</button>') +
          '<span class="spacer"></span>' +
          '<button class="icon-btn" data-act="move-prog" data-pid="' + p.id + '" data-dir="-1" aria-label="Move ' + esc(p.name) + ' up"' + (i === 0 ? " disabled" : "") + ">" + ICON.up + "</button>" +
          '<button class="icon-btn" data-act="move-prog" data-pid="' + p.id + '" data-dir="1" aria-label="Move ' + esc(p.name) + ' down"' + (i === list.length - 1 ? " disabled" : "") + ">" + ICON.down + "</button>" +
          "</div></section>";
      }).join("");
      return '<main class="screen">' + header(true) +
        '<h1 class="screen-title">Programs</h1><p class="screen-subtitle">Build your own, or bring in a programme someone shared with you.</p>' +
        '<button class="btn btn-teal btn-block" data-act="new-prog">Create Your Program</button>' +
        '<button class="btn btn-outline btn-block" data-act="import-prog">Import a programme file</button>' +
        (cards ? '<p class="section-label">Your programmes</p>' + cards : '<section class="card"><p class="muted" style="margin:0">You haven\'t built a programme yet. Tap <strong>Create Your Program</strong> to start.</p></section>') +
        '<p class="section-label">Built-in programmes</p>' +
        '<section class="card"><p class="small muted" style="margin:0">Sklar, The Rock, Fight Club, Lizzo, Rehab GM, Project Locked In and P90X return in version 6.4.0, rebuilt on the new exercise library.</p></section>' +
        '<input type="file" id="import-file" accept=".json,application/json" hidden></main>';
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
          grid += '<button class="cell ' + cls + (plan.items.length ? "" : " cell--empty") + '" data-act="open-day" data-pid="' + p.id + '" data-week="' + w + '" data-day="' + d + '" aria-label="Week ' + w + ", Day " + (d + 1) + ": " + esc(label) + ", " + state_ + '">' + esc(label) + "</button>";
        }
      }
      return '<main class="screen">' + header(true) +
        '<div class="card-row"><h1 class="screen-title">' + esc(p.name) + "</h1>" + (active ? '<span class="badge">In use</span>' : "") + "</div>" +
        '<p class="screen-subtitle">' + fmtWeeksDays(p) + ". Tap any day to edit it.</p>" +
        '<section class="card"><div class="grid-wrap"><div class="week-grid" style="grid-template-columns:' + cols + '">' + grid + "</div></div></section>" +
        '<div class="legend"><span><i style="background:var(--tm-card);border:1.5px solid var(--tm-border)"></i>Week 1 plan</span>' +
        '<span><i style="background:var(--tm-segment)"></i>Same as Week 1</span>' +
        '<span><i style="background:var(--tm-amber-soft);border:1.5px solid var(--tm-amber-line)"></i>Changed for that week</span></div>' +
        (active ? "" : '<button class="btn btn-teal btn-block" data-act="use-prog" data-pid="' + p.id + '">Use this programme</button>') +
        '<section class="card">' +
        '<div class="switch-row"><span>Weeks</span><div class="stepper"><button class="icon-btn" data-act="weeks" data-pid="' + p.id + '" data-dir="-1" aria-label="One week fewer"' + (p.weekCount <= 1 ? " disabled" : "") + ">" + ICON.minus + "</button><output>" + p.weekCount + '</output><button class="icon-btn" data-act="weeks" data-pid="' + p.id + '" data-dir="1" aria-label="One more week"' + (p.weekCount >= M.MAX_WEEKS ? " disabled" : "") + ">" + ICON.plus + "</button></div></div>" +
        '<div class="switch-row"><span>Days a week</span><div class="stepper"><button class="icon-btn" data-act="days" data-pid="' + p.id + '" data-dir="-1" aria-label="One day fewer"' + (p.dayCount <= 1 ? " disabled" : "") + ">" + ICON.minus + "</button><output>" + p.dayCount + '</output><button class="icon-btn" data-act="days" data-pid="' + p.id + '" data-dir="1" aria-label="One more day"' + (p.dayCount >= M.MAX_DAYS ? " disabled" : "") + ">" + ICON.plus + "</button></div></div>" +
        '<p class="hint" style="margin:0">Up to ' + M.MAX_WEEKS + " weeks and " + M.MAX_DAYS + " days. New weeks follow Week 1.</p></section>" +
        '<div class="btn-row"><button class="btn btn-outline btn-small" data-act="copy-week" data-pid="' + p.id + '"' + (p.weekCount < 2 ? " disabled" : "") + ">Copy a week…</button>" +
        '<button class="btn btn-outline btn-small" data-act="rename-prog" data-pid="' + p.id + '">Rename</button></div>' +
        '<button class="btn btn-outline btn-block" data-act="export-prog" data-pid="' + p.id + '">' + ICON.download + " Save programme as a file</button>" +
        '<button class="btn btn-danger btn-pill btn-block" data-act="delete-prog" data-pid="' + p.id + '">Delete programme</button></main>';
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
          '<span class="ex-main"><span class="ex-name">' + esc(it.exercise) + '</span><span class="ex-detail">' + esc(itemSummary(it)) + (it.note ? " · " + esc(it.note) : "") + "</span></span>" +
          (it.equipment ? '<span class="equip-tag">' + EQUIP_SHORT[it.equipment] + "</span>" : (meta.type === "strength" ? "" : '<span class="equip-tag">' + (isCardioType(meta.type) ? "Cardio" : "Stretch") + "</span>")) +
          "</button>";
      }).join("");
      return '<main class="screen">' + header(true) +
        '<div class="day-switch"><button class="icon-btn" data-act="day-step" data-dir="-1" aria-label="Previous day"' + (first ? " disabled" : "") + ">" + ICON.left + "</button>" +
        "<strong>Week " + week + " · Day " + (day + 1) + "</strong>" +
        '<button class="icon-btn" data-act="day-step" data-dir="1" aria-label="Next day"' + (last ? " disabled" : "") + ">" + ICON.right + "</button></div>" +
        '<label class="field"><span class="field-label">Day name</span><input id="day-title" class="input" maxlength="30" value="' + esc(plan.title) + '" placeholder="For example Push, Legs or Upper"></label>' +
        (status ? '<p class="hint" style="margin:-4px 0 0">' + esc(status) + (changed && week > 1 ? ' <button class="text-btn" data-act="reset-day" style="padding:0 4px">Go back to the Week 1 plan</button>' : "") + "</p>" : "") +
        '<p class="section-label">' + esc(p.name) + "</p>" +
        (rows || '<p class="muted small" style="margin:0">No exercises yet.</p>') +
        '<button class="add-row" data-act="picker">+ Add exercise</button>' +
        (edit.dirty ? '<div class="unsaved" role="status"><span>Unsaved changes</span><span style="display:flex;gap:6px"><button class="btn btn-small" style="background:transparent;color:inherit;border-color:rgba(255,255,255,.4)" data-act="discard-day">Discard</button><button class="btn btn-teal btn-small" data-act="save-day">Save</button></span></div>' : "") +
        "</main>";
    }
  };

  function settingsToggles(inSettings) {
    const s = state.settings;
    const seg = (val, label) => '<button type="button" data-act="setting" data-key="continueMode" data-val="' + val + '" aria-pressed="' + (s.continueMode === val) + '">' + label + "</button>";
    return '<div class="switch-row"><span>Suggested weights</span><label class="switch"><input type="checkbox" data-act="toggle" data-key="suggested"' + (s.suggested ? " checked" : "") + ' aria-label="Suggested weights"><span></span></label></div>' +
      '<div class="switch-row"><span>Dark / Twilight mode</span><label class="switch"><input type="checkbox" data-act="toggle" data-key="theme"' + (s.theme === "dark" ? " checked" : "") + ' aria-label="Dark or Twilight mode"><span></span></label></div>' +
      '<div class="field"><span class="field-label">Continue to Workouts opens</span><div class="segmented">' + seg("next", "Next unfinished") + seg("resume", "Last one viewed") + "</div></div>" +
      (inSettings ? '<p class="hint" style="margin:0">Suggested weights return with the 1RM test in version 6.2.0. Your choice is saved now.</p>' : "");
  }

  function render() {
    const fn = SCREENS[route.name] || SCREENS.home;
    $app.innerHTML = fn(route.params);
    if (route.name === "day") {
      const t = document.getElementById("day-title");
      if (t) t.addEventListener("input", () => { edit.plan.title = t.value; markDirty(false); });
    }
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
  }
  function closeSheet() {
    const s = sheet;
    sheet = null;
    $overlay.innerHTML = "";
    if (s && s.onClose) s.onClose();
  }
  function confirmSheet(o) {
    openSheet("<h2>" + esc(o.title) + "</h2>" + (o.body ? '<p class="muted">' + esc(o.body) + "</p>" : "") +
      '<button class="btn ' + (o.danger ? "btn-danger btn-pill" : "btn-teal") + ' btn-block" data-act="sheet-yes">' + esc(o.yes) + "</button>" +
      '<button class="btn btn-outline btn-block" data-act="sheet-close">' + esc(o.no || "Cancel") + "</button>", {
      onAct(act) { if (act === "sheet-yes") { closeSheet(); o.onYes(); return true; } }
    });
  }

  function infoSheet(name) {
    const e = exMeta(name);
    const also = (e.alsoCalled || []).filter((n) => n !== e.name);
    openSheet("<h2>" + esc(e.name) + "</h2>" +
      '<p class="muted small">' + esc([e.category, e.equipment ? TM_EQUIPMENT[e.equipment] : null].filter(Boolean).join(" · ")) + "</p>" +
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
  function pickerSheet(mode, swapIndex) {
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
      const groups = viewCat === "All" ? CATEGORIES : [viewCat];
      return groups.map((c) => {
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
        if (act === "pick-info") { const n = el.dataset.name; infoSheet(n); sheet.onClose = () => pickerSheet(mode, swapIndex); return true; }
        if (act === "custom-ex") { customExerciseSheet(mode, swapIndex, categoryFromQuery(q) ? "" : q); return true; }
        if (act === "pick") {
          const name = el.dataset.name;
          if (mode === "swap") {
            const it = edit.plan.items[swapIndex];
            const meta = exMeta(name);
            it.exercise = name;
            it.equipment = meta.equipment || null;
            if (isCardioType(meta.type) && !it.durationMin) it.durationMin = M.DEFAULT_CARDIO_MINUTES;
            closeSheet();
            markDirty();
            toast("Swapped to " + name);
            return true;
          }
          edit.plan.items.push(M.newItem(name, exMeta(name), state.picker.lastSets));
          added++;
          markDirty();
          el.querySelector(".ex-detail").textContent = "Added ✓ (tap to add again)";
          el.querySelector(".ex-detail").style.color = "var(--tm-teal)";
          document.getElementById("pick-count").textContent = plural(added, "exercise") + " added to Day " + (edit.day + 1) + ".";
          return true;
        }
      }
    });
    const input = document.getElementById("pick-q");
    input.addEventListener("input", () => { q = input.value; refresh(); });
  }

  function customExerciseSheet(mode, swapIndex, typed) {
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
          if (mode === "swap") { const it = edit.plan.items[swapIndex]; it.exercise = name; it.equipment = eq; }
          else edit.plan.items.push(M.newItem(name, exMeta(name), state.picker.lastSets));
          closeSheet();
          markDirty();
          toast(name + " added");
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
        ? stepper("Rounds") + '<label class="field"><span class="field-label">Minutes</span><input class="input" id="it-min" inputmode="numeric" value="' + (it.durationMin || "") + '"></label>'
        : stepper("Sets") + '<label class="field"><span class="field-label">' + (timed ? "Seconds per set" : "Reps") + '</span><input class="input" id="it-reps" ' + (timed ? 'inputmode="numeric"' : "") + ' value="' + esc(it.reps) + '" placeholder="' + (timed ? "30" : "8, or a range like 8-12, or Max") + '"></label>') +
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
        if (act === "it-eq") {
          it.equipment = it.equipment === el.dataset.eq ? null : el.dataset.eq;
          document.querySelectorAll("#it-eqs .pill").forEach((b) => b.setAttribute("aria-pressed", b.dataset.eq === it.equipment));
          return true;
        }
        if (act === "it-info") { infoSheet(it.exercise); sheet.onClose = () => itemSheet(i); return true; }
        if (act === "it-swap") { closeSheet(); pickerSheet("swap", i); return true; }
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
            if (!reps) { err.textContent = timed ? "Seconds should be a number, like 30." : "Reps should be a number (8), a range (8-12) or Max."; err.hidden = false; return true; }
            it.reps = reps;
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
  function scopeSheet(onDone) {
    const p = state.programmes[edit.pid];
    const w = edit.week, d = edit.day;
    if (p.weekCount === 1) { onDone("all"); return; }
    const others = M.changedWeeksForDay(p, d, w);
    const list = (ws) => ws.length === 1 ? "Week " + ws[0] : "Weeks " + ws.slice(0, -1).join(", ") + " and " + ws[ws.length - 1];
    const opt = (val, title, note, checked) => '<label class="choice"><input type="radio" name="scope" value="' + val + '"' + (checked ? " checked" : "") + "><span><strong>" + esc(title) + "</strong>" + (note ? "<small>" + esc(note) + "</small>" : "") + "</span></label>";
    let opts;
    if (w === 1) {
      const keeps = others.length ? list(others) + " keep their own changes to this day." : "Every week of this programme follows Week 1 for this day.";
      opts = opt("base", "Week 1 and the weeks that follow it", keeps, true) +
        opt("week", "Just Week 1", "The other weeks stay as they are.", false) +
        (others.length ? opt("all", "Every week, including " + list(others), "Their own changes to Day " + (d + 1) + " are replaced.", false) : "");
    } else {
      const after = others.filter((x) => x > w);
      opts = opt("week", "Just Week " + w, "Good for a deload or a one-off swap.", true) +
        (w < p.weekCount ? opt("fromHere", "Week " + w + " and every week after", "Weeks " + w + "–" + p.weekCount + ". Earlier weeks stay as they are." + (after.length ? " Replaces the changes in " + list(after) + "." : ""), false) : "") +
        opt("all", "Every week", others.length ? "Becomes the Week 1 plan, replacing the changes in " + list(others) + "." : "Becomes the Week 1 plan for this day.", false);
    }
    openSheet("<h2>Where should this change go?</h2><p class=\"muted\">You changed Week " + w + " · Day " + (d + 1) + ".</p>" + opts +
      '<button class="btn btn-teal btn-block" data-act="scope-apply">Apply change</button>' +
      '<button class="btn btn-outline btn-block" data-act="sheet-close">Keep editing</button>', {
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

  /* ================= Menu ================= */
  function openMenu() {
    const item = (act, label, extra, soon) => '<button class="menu-item" data-act="' + act + '"' + (extra || "") + (soon ? ' aria-disabled="true"' : "") + "><span>" + label + "</span>" + (soon ? "<small>" + soon + "</small>" : "") + "</button>";
    const el = document.createElement("div");
    el.id = "menu";
    el.innerHTML = '<div class="menu-backdrop" data-act="menu-close"></div><nav class="menu-panel" aria-label="Menu">' +
      item("menu-go", "Home", ' data-to="home"') +
      item("menu-soon", "Back to Workout", ' data-msg="Workout logging arrives in the next draft."', "Next draft") +
      item("menu-go", "Programs", ' data-to="programmes"') +
      item("menu-soon", "1RM Test", ' data-msg="The 1RM test returns in version 6.2.0."', "6.2.0") +
      item("menu-soon", "Past Workouts", ' data-msg="Past Workouts and the progress chart arrive in the next draft."', "Next draft") +
      item("menu-go", "Equipment Key", ' data-to="equipment"') +
      item("menu-go", "Profile", ' data-to="profile"') +
      item("menu-go", "Settings", ' data-to="settings"') +
      "</nav>";
    document.body.appendChild(el);
    const first = el.querySelector(".menu-item");
    if (first) first.focus();
  }
  function closeMenu() { const m = document.getElementById("menu"); if (m) m.remove(); }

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
          if (!name) { const e = document.getElementById("np-err"); e.textContent = "Give your programme a name."; e.hidden = false; return true; }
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
    const blob = new Blob([JSON.stringify(data, null, 1)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = p.name.replace(/[^A-Za-z0-9 _.-]+/g, "").trim().replace(/\s+/g, " ") + ".trackmate.json";
    document.body.appendChild(a);
    a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
    toast("Programme saved as a file. Keep it somewhere safe or send it to a friend.");
  }
  function importProgrammeFile(file) {
    const reader = new FileReader();
    reader.onload = () => {
      let data;
      try { data = JSON.parse(reader.result); } catch (e) { toast("That file isn't a TrackMate programme."); return; }
      if (!data || data.app !== "TrackMate" || data.kind !== "programme") { toast("That file isn't a TrackMate programme."); return; }
      const p = data.programme;
      const problem = M.validateProgramme(p);
      if (problem) { toast(problem); return; }
      (data.customExercises || []).forEach((c) => {
        if (c && c.name && !allExercises().some((e) => e.name.toLowerCase() === String(c.name).toLowerCase()))
          state.customExercises.push({ name: String(c.name).slice(0, 60), category: CATEGORIES.includes(c.category) ? c.category : "Arms", equipment: EQUIP.includes(c.equipment) ? c.equipment : null, type: c.type || "strength", muscles: "", howTo: "Your own exercise.", custom: true });
      });
      const copy = M.clone(p);
      copy.id = M.uid("prog");
      copy.name = uniqueName(String(p.name || "Imported programme").slice(0, 40));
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
      if (!p) { go("programmes"); toast("Pick or build a programme first."); return; }
      const n = nextUp(p);
      go("day", { pid: p.id, week: n.week, day: n.day });
    },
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
      toast("Profile saved");
      back();
    },
    setting: (el) => {
      state.settings[el.dataset.key] = el.dataset.val;
      save();
      el.parentElement.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", b === el));
      if (el.dataset.key === "units") toast(el.dataset.val === "imperial" ? "Weights now show in pounds" : "Weights now show in kilograms");
    },
    toggle: (el) => {
      const key = el.dataset.key;
      if (key === "theme") {
        state.settings.theme = el.checked ? "dark" : "light";
        applyTheme();
      } else state.settings[key] = el.checked;
      save();
    },
    "reset-all": () => confirmSheet({
      title: "Reset all TrackMate 6 data?",
      body: "This deletes your profile, programmes and settings from this phone. It can't be undone. Your TrackMate 5 data isn't touched.",
      yes: "Delete everything", danger: true,
      onYes: () => { state = defaults(); save(); applyTheme(); stack.length = 0; route = { name: "home", params: {} }; render(); toast("All TrackMate 6 data deleted"); }
    }),

    "new-prog": () => newProgrammeSheet(),
    "import-prog": () => document.getElementById("import-file").click(),
    "use-prog": (el) => { useProgramme(pidOf(el)); render(); toast(state.programmes[pidOf(el)].name + " is now in use"); },
    "open-prog": (el) => go("programme", { pid: pidOf(el) }),
    "move-prog": (el) => {
      programmeList();
      const i = state.order.indexOf(pidOf(el)), j = i + Number(el.dataset.dir);
      if (i < 0 || j < 0 || j >= state.order.length) return;
      [state.order[i], state.order[j]] = [state.order[j], state.order[i]];
      save(); render();
    },
    "rename-prog": (el) => {
      const p = state.programmes[pidOf(el)];
      openSheet('<h2>Rename programme</h2><label class="field"><span class="field-label">Name</span><input class="input" id="rn-name" maxlength="40" value="' + esc(p.name) + '" autofocus></label>' +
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
        body: "The programme is removed from this phone. Save it as a file first if you might want it back.",
        yes: "Delete programme", danger: true,
        onYes: () => {
          delete state.programmes[p.id];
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
    picker: () => pickerSheet("add"),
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
  });
  document.addEventListener("input", (ev) => { if (ev.target.closest && ev.target.closest("#profile-form")) updateBmi(); });
  document.addEventListener("keydown", (ev) => {
    if (ev.key === "Escape") { if (document.getElementById("menu")) closeMenu(); else if (sheet) closeSheet(); }
  });

  function applyTheme() {
    if (state.settings.theme === "dark") document.documentElement.dataset.theme = "dark";
    else delete document.documentElement.dataset.theme;
  }

  /* ================= Start ================= */
  applyTheme();
  render();
  const splash = document.getElementById("tm-splash");
  if (splash) {
    requestAnimationFrame(() => splash.classList.add("tm-splash--run"));
    setTimeout(() => splash.remove(), 600);
  }
  /* Updates: always check GitHub for a newer version, and offer it with a bar instead of
     leaving people on an old saved copy. Nothing reloads by itself mid-workout. */
  if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) {
    const hadController = Boolean(navigator.serviceWorker.controller);
    navigator.serviceWorker.register("service-worker.js", { updateViaCache: "none" }).then((reg) => {
      const check = () => reg.update().catch(() => {});
      document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") check(); });
      setInterval(check, 30 * 60 * 1000);
    }).catch(() => {});
    navigator.serviceWorker.addEventListener("controllerchange", () => {
      if (!hadController || document.querySelector(".update-bar")) return;   // first install: nothing to update
      const bar = document.createElement("div");
      bar.className = "update-bar";
      bar.setAttribute("role", "status");
      bar.innerHTML = "<span>A new version of TrackMate is ready.</span>" +
        '<span style="display:flex;gap:6px"><button class="btn" style="background:transparent;color:inherit;border-color:rgba(255,255,255,.4)" data-act="update-later">Later</button>' +
        '<button class="btn btn-teal" data-act="update-now">Update</button></span>';
      document.body.appendChild(bar);
    });
  }
  // For tests in a browser: read-only peek at the saved data
  window.TrackMate = { version: VERSION, build: BUILD, data: () => M.clone(state) };
})();
