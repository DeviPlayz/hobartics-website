/* Practice Deck — Hobartics FTC 37028
   Plan a driver practice, run the timer, log results, see what to train next.
   Works offline. All data stays in this browser. */
(function () {
  'use strict';

  var DATA_KEY = 'practicedeck-v1';
  var ACTIVE_KEY = 'practicedeck-active-v1';
  var PLAN_KEY = 'practicedeck-plan-v1';
  var APP_VERSION = '0.2.7';

  // ---------- Built-in field drills ----------
  var FIELD_DRILLS = [
    { id: 'warmup', name: 'Warm-up lap', category: 'Warm-up',
      goal: 'Drive three smooth laps of the field and finish at the start.',
      instructions: 'One lap is around the field and back to the start mark. Count the laps with no wall hit.',
      defaultSeconds: 70, scoreType: 'count', scoreLabel: 'Clean laps' },
    { id: 'figure8', name: 'Figure eight', category: 'Driver control',
      goal: 'Drive a figure eight around two markers and stay on the line.',
      instructions: 'Set two markers a few meters apart. One loop is one full figure eight.',
      defaultSeconds: 60, scoreType: 'count', scoreLabel: 'Clean loops' },
    { id: 'cone-slalom', name: 'Cone slalom', category: 'Driver control',
      goal: 'Weave through a row of cones to the far end and come back.',
      instructions: 'Count the runs with no cone moved.',
      defaultSeconds: 60, scoreType: 'count', scoreLabel: 'Clean runs' },
    { id: 'stop-mark', name: 'Stop on a mark', category: 'Driver control',
      goal: 'Drive fast, then stop with the robot center on a target mark.',
      instructions: 'Place a mark on the floor. Count the stops where the robot center stays on the mark.',
      defaultSeconds: 60, scoreType: 'count', scoreLabel: 'Stops on the mark' },
    { id: 'clean-pickup', name: 'Clean pick-up', category: 'Scoring',
      goal: 'Collect game elements and bring them to the goal without a drop.',
      instructions: 'Count the pick-ups that reach the goal without a drop or a re-grab.',
      defaultSeconds: 60, scoreType: 'count', scoreLabel: 'Clean pick-ups' },
    { id: 'score-cycles', name: 'Score cycles', category: 'Scoring',
      goal: 'Score, reset and score again as many times as you can before time runs out.',
      instructions: 'Count the cycles that end with a score.',
      defaultSeconds: 120, scoreType: 'count', scoreLabel: 'Scored cycles' },
    { id: 'auto-start', name: 'Autonomous start', category: 'Match',
      goal: 'Run your autonomous routine from its match start position.',
      instructions: 'Use the real match start position. Rate the run 1 to 5 for how clean it was.',
      defaultSeconds: 30, scoreType: 'rating', scoreLabel: 'Routine quality' },
    { id: 'endgame', name: 'Endgame routine', category: 'Match',
      goal: 'Run the endgame action from the right spot before time runs out.',
      instructions: 'Start from the spot where you would be at the end of a match. Rate the run 1 to 5.',
      defaultSeconds: 30, scoreType: 'rating', scoreLabel: 'Routine quality' },
    { id: 'full-match', name: 'Full match run', category: 'Match',
      goal: 'Run a full match: 30 seconds of autonomous and 2:00 of driver control.',
      instructions: 'Run the match clock. Enter your estimated score for the run.',
      defaultSeconds: 150, scoreType: 'count', scoreLabel: 'Points (estimate)' }
  ];

  // ---------- Video drills: exact DriveCoach v0.3.7 drill types ----------
  // Names, goals and checks copy DriveCoach frontend/DrillEditor.tsx.
  // These runs are filmed and analyzed in DriveCoach. Practice Deck does not time them.
  var VIDEO_DRILLS = [
    { id: 'v-precision-alignment', name: 'Precision alignment', category: 'Video drills',
      goal: 'Approach and settle at a target with the requested heading.',
      instructions: 'DriveCoach check: Position inside target radius; heading inside angular tolerance; minimize unintended corrections. Film from above and analyze the run in DriveCoach.',
      defaultSeconds: 0, scoreType: 'rating', scoreLabel: 'Driver rating after review' },
    { id: 'v-straight-line', name: 'Straight line', category: 'Video drills',
      goal: 'Drive between the configured endpoints.',
      instructions: 'DriveCoach check: Compare distance and deviation with a confirmed route; settle at the finish. Film from above and analyze the run in DriveCoach.',
      defaultSeconds: 0, scoreType: 'rating', scoreLabel: 'Driver rating after review' },
    { id: 'v-slalom', name: 'Slalom', category: 'Video drills',
      goal: 'Navigate the configured slalom course in order.',
      instructions: 'DriveCoach check: Review route deviation and repeated traversal; settle at targets when alignment measurement is wanted. Film from above and analyze the run in DriveCoach.',
      defaultSeconds: 0, scoreType: 'rating', scoreLabel: 'Driver rating after review' },
    { id: 'v-multi-target', name: 'Multi-target', category: 'Video drills',
      goal: 'Visit the configured targets in order.',
      instructions: 'DriveCoach check: Settle at each target; compare equivalent completed attempts. Film from above and analyze the run in DriveCoach.',
      defaultSeconds: 0, scoreType: 'rating', scoreLabel: 'Driver rating after review' },
    { id: 'v-collection-scoring', name: 'Collection to scoring', category: 'Video drills',
      goal: 'Practice navigation between collection and scoring locations.',
      instructions: 'DriveCoach check: Evaluate travel and alignment only; collection and scoring success are not inferred. Film from above and analyze the run in DriveCoach.',
      defaultSeconds: 0, scoreType: 'rating', scoreLabel: 'Driver rating after review' }
  ];

  var BUILTIN_DRILLS = FIELD_DRILLS.concat(VIDEO_DRILLS).map(function (d) {
    d.builtIn = true;
    return d;
  });

  var TEMPLATES = [
    { id: 't-warmup', name: 'Quick warm-up',
      notes: 'A short warm-up before practice or a match.',
      items: [
        { drillId: 'warmup', seconds: 90 },
        { drillId: 'figure8', seconds: 60 },
        { drillId: 'cone-slalom', seconds: 60 },
        { drillId: 'stop-mark', seconds: 60 },
        { drillId: 'auto-start', seconds: 30 },
        { drillId: 'endgame', seconds: 30 },
        { drillId: 'full-match', seconds: 150 }
      ] },
    { id: 't-practice', name: 'Driver practice',
      notes: 'Warm-up drills, scoring cycles and match runs, one run for each driver.',
      items: [
        { drillId: 'warmup', seconds: 70 },
        { drillId: 'figure8', seconds: 60 },
        { drillId: 'cone-slalom', seconds: 60 },
        { drillId: 'stop-mark', seconds: 60 },
        { drillId: 'clean-pickup', seconds: 60 },
        { drillId: 'score-cycles', seconds: 120 },
        { drillId: 'auto-start', seconds: 30 },
        { drillId: 'endgame', seconds: 30 },
        { drillId: 'full-match', seconds: 150 }
      ] },
    { id: 't-match', name: 'Match simulation',
      notes: 'Full match runs and endgame with each driver.',
      items: [
        { drillId: 'auto-start', seconds: 30 },
        { drillId: 'full-match', seconds: 150 },
        { drillId: 'endgame', seconds: 30 },
        { drillId: 'full-match', seconds: 150 }
      ] },
    { id: 't-video', name: 'Video review',
      notes: 'Film each driver, then analyze the runs in DriveCoach. No timer.',
      items: VIDEO_DRILLS.map(function (d) { return { drillId: d.id, seconds: 0 }; }) }
  ];

  var COLORS = ['#f2691b', '#3f7fbf', '#4a9d6a', '#9a6abf', '#c9a227', '#c25b6e', '#2f8f9d', '#b4552d'];
  var CATEGORY_ORDER = ['Warm-up', 'Driver control', 'Scoring', 'Match', 'Video drills', 'Other'];

  // ---------- Helpers ----------
  function $(sel, root) { return (root || document).querySelector(sel); }
  function esc(v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function uid() {
    try { if (window.crypto && crypto.randomUUID) return crypto.randomUUID(); } catch (e) {}
    return 'id-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 9);
  }
  function clampInt(v, min, max) {
    var n = parseInt(v, 10);
    if (isNaN(n)) return min;
    return Math.min(max, Math.max(min, n));
  }
  function fmtClock(ms) {
    var total = Math.max(0, Math.round(ms / 1000));
    var m = Math.floor(total / 60), s = total % 60;
    return m + ':' + (s < 10 ? '0' : '') + s;
  }
  function fmtCountdown(ms) { return fmtClock(Math.ceil(Math.max(0, ms) / 1000) * 1000); }
  function fmtDec(v) {
    var r = Math.round(v * 10) / 10;
    return r % 1 === 0 ? r.toFixed(0) : r.toFixed(1);
  }
  function fmtMin(seconds) { return fmtDec(seconds / 60) + ' min'; }
  function plural(n) { return n === 1 ? '' : 's'; }
  function isVideoDrill(d) { return d && d.category === 'Video drills'; }
  function fmtDate(iso) {
    if (!iso) return '';
    var d = new Date(iso);
    if (isNaN(d)) return '';
    return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
  }
  function fmtDay(iso) {
    var d = new Date(iso);
    return isNaN(d) ? '' : d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
  }
  // Default plan names get today's date so sessions are easy to tell apart.
  function datedName(base) {
    return String(base).replace(/ · [A-Z][a-z]{2} \d{1,2}$/, '') + ' · ' + fmtDay(nowIso());
  }
  function fmtTime(iso) {
    if (!iso) return '';
    var d = new Date(iso);
    if (isNaN(d)) return '';
    return d.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' });
  }
  function nowIso() { return new Date().toISOString(); }

  // ---------- Data ----------
  function freshState() {
    return {
      version: 1,
      drivers: [],
      customDrills: [],
      customTemplates: [],
      sessions: [],
      settings: { sound: true, vibrate: true, keepAwake: true, rest: true, restSeconds: 30 }
    };
  }

  function cleanState(raw) {
    var s = freshState();
    if (!raw || typeof raw !== 'object') return s;
    if (Array.isArray(raw.drivers)) {
      s.drivers = raw.drivers.filter(function (d) { return d && d.id && d.name; }).map(function (d, i) {
        return { id: String(d.id), name: String(d.name).slice(0, 30), color: typeof d.color === 'string' ? d.color : COLORS[i % COLORS.length] };
      });
    }
    if (Array.isArray(raw.customDrills)) {
      s.customDrills = raw.customDrills.filter(function (d) { return d && d.id && d.name; }).map(function (d) {
        var video = d.category === 'Video drills';
        var scoreType = video || d.scoreType === 'rating' ? 'rating' : 'count';
        return {
          id: String(d.id), name: String(d.name).slice(0, 80), category: CATEGORY_ORDER.indexOf(d.category) >= 0 ? d.category : 'Other',
          goal: String(d.goal || ''), instructions: String(d.instructions || ''),
          defaultSeconds: video ? 0 : clampInt(d.defaultSeconds, 5, 3600), scoreType: scoreType,
          scoreLabel: String(d.scoreLabel || '').slice(0, 40) || (scoreType === 'rating' ? 'Rating 1 to 5' : 'Count'),
          builtIn: false
        };
      });
    }
    if (Array.isArray(raw.customTemplates)) {
      s.customTemplates = raw.customTemplates.filter(function (t) { return t && t.id && t.name && Array.isArray(t.items); }).map(function (t) {
        return {
          id: String(t.id), name: String(t.name).slice(0, 80), notes: String(t.notes || '').slice(0, 200),
          items: t.items.filter(function (it) { return it && typeof it.drillId === 'string'; }).map(function (it) {
            return { drillId: String(it.drillId), seconds: clampInt(it.seconds, 5, 3600) };
          }),
          builtIn: false
        };
      }).filter(function (t) { return t.items.length > 0; });
    }
    if (Array.isArray(raw.sessions)) {
      s.sessions = raw.sessions.filter(function (x) { return x && x.id && Array.isArray(x.runs); }).map(function (x) {
        return {
          id: String(x.id), name: String(x.name || 'Practice session').slice(0, 80),
          startedAt: x.startedAt || null, endedAt: x.endedAt || null,
          notes: String(x.notes || ''),
          runs: x.runs.filter(function (r) { return r && r.drillId && r.driverId; }).map(function (r) {
            return {
              id: r.id || uid(), drillId: String(r.drillId), drillName: String(r.drillName || ''),
              category: String(r.category || ''), driverId: String(r.driverId), driverName: String(r.driverName || ''),
              startedAt: r.startedAt || null, seconds: Number(r.seconds) || 0,
              score: Number(r.score) || 0, scoreType: r.scoreType === 'rating' ? 'rating' : 'count',
              scoreLabel: String(r.scoreLabel || ''), note: String(r.note || ''), videoFile: String(r.videoFile || '')
            };
          })
        };
      });
    }
    if (raw.settings && typeof raw.settings === 'object') {
      s.settings.sound = raw.settings.sound !== false;
      s.settings.vibrate = raw.settings.vibrate !== false;
      s.settings.keepAwake = raw.settings.keepAwake !== false;
      s.settings.rest = raw.settings.rest !== false;
      s.settings.restSeconds = raw.settings.restSeconds == null ? 30 : clampInt(raw.settings.restSeconds, 5, 600);
    }
    return s;
  }

  function loadState() {
    try { return cleanState(JSON.parse(localStorage.getItem(DATA_KEY) || 'null')); }
    catch (e) { return freshState(); }
  }
  function saveState() {
    try { localStorage.setItem(DATA_KEY, JSON.stringify(state)); }
    catch (e) { flash('Could not save. Browser storage is full or blocked.'); }
  }

  function allDrills() { return BUILTIN_DRILLS.concat(state.customDrills); }
  function findDrill(id) {
    var list = allDrills();
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }
  function allTemplates() { return TEMPLATES.concat(state.customTemplates); }
  function findTemplate(id) {
    var list = allTemplates();
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }
  function findSession(id) {
    for (var i = 0; i < state.sessions.length; i++) if (state.sessions[i].id === id) return state.sessions[i];
    return null;
  }

  var state = loadState();
  var active = loadActive();
  if (active) saveActive(); // a reload pauses the run; keep that paused state

  // A plan draft is saved only while the Plan screen is open, so a reload brings it back.
  function loadPlanDraft() {
    try {
      var d = JSON.parse(localStorage.getItem(PLAN_KEY) || 'null');
      if (!d || typeof d !== 'object' || !Array.isArray(d.items)) return null;
      var items = d.items.filter(function (it) { return it && typeof it.drillId === 'string'; }).map(function (it) {
        return { drillId: it.drillId, seconds: clampInt(it.seconds, 5, 3600) };
      });
      return { name: String(d.name || 'Practice session').slice(0, 80), items: items };
    } catch (e) { return null; }
  }
  function savePlanDraft() {
    try { localStorage.setItem(PLAN_KEY, JSON.stringify(ui.plan)); } catch (e) {}
  }
  function clearPlanDraft() {
    try { localStorage.removeItem(PLAN_KEY); } catch (e) {}
  }
  var planDraft = active ? null : loadPlanDraft();

  var ui = {
    view: planDraft ? 'plan' : 'home',
    plan: planDraft,     // { name, items: [{ drillId, seconds }] }
    flash: '',
    renameId: '',        // driver being renamed on the Drivers card
    renameDraft: '',
    result: null,        // pending result on the run screen: { score, note, videoFile, error }
    sessionId: '',       // summary view
    progress: { driverId: '', drillId: '' },
    compare: { a: '', b: '', drillId: '' },
    field: false         // field display mode on the run screen
  };

  // ---------- Backup helpers ----------
  function download(name, text, type) {
    var blob = new Blob([text], { type: type || 'application/json' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
  }
  function backupObject() {
    return { app: 'practicedeck', kind: 'backup', version: 1, exportedAt: nowIso(), data: state };
  }
  function parseBackup(text) {
    var parsed = JSON.parse(text);
    var raw = parsed && parsed.data ? parsed.data : parsed;
    if (!raw || typeof raw !== 'object' || (!Array.isArray(raw.drivers) && !Array.isArray(raw.sessions))) {
      throw new Error('Not a Practice Deck backup.');
    }
    return cleanState(raw);
  }

  // ---------- Active session storage ----------
  function validActive(a) {
    if (!a || typeof a !== 'object' || !a.timer) return false;
    if (!Array.isArray(a.items) || !a.items.length || !Array.isArray(a.drivers) || !a.drivers.length || !Array.isArray(a.runs)) return false;
    if (a.itemIndex % 1 !== 0 || a.driverIndex % 1 !== 0) return false;
    return a.itemIndex >= 0 && a.itemIndex < a.items.length && a.driverIndex >= 0 && a.driverIndex < a.drivers.length;
  }
  function loadActive() {
    try {
      var a = JSON.parse(localStorage.getItem(ACTIVE_KEY) || 'null');
      if (!validActive(a)) { localStorage.removeItem(ACTIVE_KEY); return null; }
      // A reload during a run pauses the clock so no time is lost.
      if (a.timer.phase === 'running') {
        var now = Date.now();
        if (a.timer.seconds > 0 && a.timer.endAt) {
          a.timer.remainingMs = Math.max(0, a.timer.endAt - now);
        } else if (a.timer.runStartedAt) {
          a.timer.elapsedMs = Math.max(0, a.timer.elapsedMs + (now - a.timer.runStartedAt));
        }
        a.timer.phase = 'paused';
        a.timer.endAt = null;
        a.timer.runStartedAt = null;
      }
      // A reload during a rest keeps the countdown going when the session resumes.
      if (a.timer.phase === 'rest') {
        a.timer.remainingMs = a.timer.endAt ? Math.max(0, a.timer.endAt - Date.now()) : 0;
      }
      return a;
    } catch (e) { return null; }
  }
  function saveActive() {
    try {
      if (active) localStorage.setItem(ACTIVE_KEY, JSON.stringify(active));
      else localStorage.removeItem(ACTIVE_KEY);
    } catch (e) {}
  }

  // ---------- Shared UI bits ----------
  function flash(msg) { ui.flash = msg || ''; }

  function tabs(current) {
    var items = [['home', 'Home'], ['drills', 'Drills'], ['progress', 'Progress'], ['settings', 'Settings']];
    return '<nav class="pd-tabs" aria-label="Practice Deck">' +
      items.map(function (it) {
        var on = it[0] === current ? ' active' : '';
        var cur = it[0] === current ? ' aria-current="page"' : '';
        return '<button type="button" class="pd-tab' + on + '" data-action="go" data-view="' + it[0] + '"' + cur + '>' + it[1] + '</button>';
      }).join('') +
      '<span class="spacer"></span>' +
      '<a class="pd-tab pd-tab-link" href="drivecoach.html">DriveCoach ↗</a>' +
      '</nav>';
  }

  function flashHtml() {
    return ui.flash ? '<p class="pd-flash" role="status">' + esc(ui.flash) + '</p>' : '';
  }

  function sectionHead(title, sub) {
    return '<div class="pd-sec-head"><h2 class="pd-sec-title">' + title + '</h2></div>' + (sub ? '<p class="pd-sub">' + sub + '</p>' : '');
  }

  function drillTimeText(d) { return isVideoDrill(d) || !d.defaultSeconds ? 'No timer' : fmtClock(d.defaultSeconds * 1000) + ' timer'; }
  function scoreText(scoreType, scoreLabel) {
    return (scoreType === 'rating' ? 'Rate 1 to 5: ' : 'Count: ') + esc(scoreLabel);
  }
  function nextDriverColor() {
    for (var i = 0; i < COLORS.length; i++) {
      var used = state.drivers.some(function (d) { return d.color === COLORS[i]; });
      if (!used) return COLORS[i];
    }
    return COLORS[state.drivers.length % COLORS.length];
  }
  function cleanDriverName(raw) {
    return String(raw == null ? '' : raw).trim().replace(/\s+/g, ' ').slice(0, 30);
  }
  function driverNameTaken(name, exceptId) {
    return state.drivers.some(function (d) { return d.id !== exceptId && d.name.toLowerCase() === name.toLowerCase(); });
  }
  // Rename a driver and update every saved run and the active session. Returns an error text, or '' on success.
  function renameDriver(id, raw) {
    var d = state.drivers.filter(function (x) { return x.id === id; })[0];
    if (!d) return 'That driver is no longer on the list.';
    var name = cleanDriverName(raw);
    if (!name) return 'Type a first name first.';
    if (name === d.name) return '';
    if (driverNameTaken(name, id)) return name + ' is already on the driver list.';
    var oldName = d.name;
    d.name = name;
    state.sessions.forEach(function (s) {
      s.runs.forEach(function (r) { if (r.driverId === id) r.driverName = name; });
    });
    if (active) {
      active.drivers.forEach(function (x) { if (x.id === id) x.name = name; });
      active.runs.forEach(function (r) { if (r.driverId === id) r.driverName = name; });
      saveActive();
    }
    saveState();
    flash('Renamed ' + oldName + ' to ' + name + '. All past results now show the new name.');
    return '';
  }
  function categoryList() {
    var cats = CATEGORY_ORDER.slice();
    allDrills().forEach(function (d) { if (cats.indexOf(d.category) < 0) cats.push(d.category); });
    return cats;
  }

  function scoreValueText(scoreType, score) {
    return scoreType === 'rating' ? score + ' / 5' : String(score);
  }
  function sessionDrivers(session) {
    var seen = {}, names = [];
    session.runs.forEach(function (r) {
      if (!seen[r.driverId]) { seen[r.driverId] = true; names.push({ id: r.driverId, name: r.driverName }); }
    });
    return names;
  }
  function practiceMinutes(session) {
    if (!session.startedAt || !session.endedAt) return 0;
    var ms = new Date(session.endedAt) - new Date(session.startedAt);
    if (isNaN(ms) || ms < 0) return 0;
    return Math.max(1, Math.round(ms / 60000));
  }
  function recentSessionsHtml() {
    if (!state.sessions.length) return '<p class="pd-empty">No sessions yet. Pick a template above to start your first practice.</p>';
    var stack = [];
    state.sessions.forEach(function (s) {
      stack.push('<div class="pd-row-wrap">' +
        '<button type="button" class="pd-row-btn" data-action="open-session" data-id="' + esc(s.id) + '">' +
          '<span><strong>' + esc(s.name) + '</strong>' +
          '<span>' + esc(fmtDate(s.startedAt)) + (fmtTime(s.startedAt) ? ' · ' + esc(fmtTime(s.startedAt)) : '') + ' · ' +
            s.runs.length + ' run' + plural(s.runs.length) + '</span></span>' +
          '<span class="pd-arrow">View summary →</span>' +
        '</button>' +
        '<button type="button" class="btn btn-ghost pd-mini pd-row-del" data-action="delete-session" data-id="' + esc(s.id) + '" aria-label="Delete session ' + esc(s.name) + '">Delete</button>' +
      '</div>');
    });
    return '<div class="pd-list">' + stack.join('') + '</div>';
  }

  function summaryHtml() {
    var session = findSession(ui.sessionId);
    if (!session) {
      return '<p class="pd-empty">That session was not found on this device.</p>' +
        '<div class="pd-actions"><button type="button" class="btn btn-primary" data-action="go" data-view="home">Back to home</button></div>';
    }
    var drivers = sessionDrivers(session);
    var totalRunSec = 0;
    session.runs.forEach(function (r) { totalRunSec += Number(r.seconds) || 0; });
    var mins = practiceMinutes(session);

    var bestHtml = drivers.length ? '<div class="pd-best">' + drivers.map(function (dr) {
      var byDrill = {};
      session.runs.forEach(function (r) {
        if (r.driverId !== dr.id) return;
        var cur = byDrill[r.drillId];
        if (!cur || r.score > cur.score) byDrill[r.drillId] = r;
      });
      var rows = Object.keys(byDrill).map(function (k) {
        var r = byDrill[k];
        return '<li><span>' + esc(r.drillName) + '</span><span>' + esc(scoreValueText(r.scoreType, r.score)) + '</span></li>';
      }).join('');
      return '<div class="pd-card"><h3>' + esc(dr.name) + '</h3><ul>' + rows + '</ul></div>';
    }).join('') + '</div>' : '';

    var runsHtml = session.runs.length ? '<div class="pd-table-wrap"><table class="pd-table">' +
      '<thead><tr><th>#</th><th>Drill</th><th>Driver</th><th>Score</th><th>Run time</th><th>Note</th></tr></thead><tbody>' +
      session.runs.map(function (r, i) {
        return '<tr><td>' + (i + 1) + '</td><td>' + esc(r.drillName) + '<small>' + esc(r.category) + '</small></td>' +
          '<td>' + esc(r.driverName) + '</td><td class="pd-score">' + esc(scoreValueText(r.scoreType, r.score)) + '<small>' + esc(r.scoreLabel) + '</small></td>' +
          '<td>' + fmtClock((Number(r.seconds) || 0) * 1000) + '</td>' +
          '<td>' + (r.note ? esc(r.note) : '') + (r.videoFile ? '<small>Video: ' + esc(r.videoFile) + '</small>' : '') + (r.note || r.videoFile ? '' : '<span class="pd-meta">—</span>') + '</td></tr>';
      }).join('') + '</tbody></table></div>'
      : '<p class="pd-empty">No runs were saved in this session.</p>';

    return '<div class="pd-summary">' +
      '<p class="pd-print-only">Hobartics FTC 37028 · Practice Deck — driver practice summary</p>' +
      '<div class="pd-summary-head">' +
        '<p class="kicker">Session summary</p>' +
        '<h1 class="pd-sec-title">' + esc(session.name) + '</h1>' +
        '<div class="pd-summary-meta">' +
          '<span><strong>' + esc(fmtDate(session.startedAt)) + '</strong>' + (fmtTime(session.startedAt) ? ' · ' + esc(fmtTime(session.startedAt)) : '') + '</span>' +
          '<span><strong>' + session.runs.length + '</strong> run' + plural(session.runs.length) + '</span>' +
          '<span><strong>' + mins + '</strong> min in session</span>' +
          '<span><strong>' + fmtClock(totalRunSec * 1000) + '</strong> on the clock</span>' +
          (drivers.length ? '<span>Drivers: <strong>' + esc(drivers.map(function (d) { return d.name; }).join(', ')) + '</strong></span>' : '') +
        '</div>' +
      '</div>' +
      (bestHtml ? '<section class="pd-sec" style="margin-top:0"><div class="pd-sec-head"><h2 class="pd-group-title">Best by driver</h2><p class="pd-meta">Best single run for each drill</p></div>' + bestHtml + '</section>' : '') +
      '<section class="pd-sec"><div class="pd-sec-head"><h2 class="pd-group-title">All runs</h2></div>' + runsHtml + '</section>' +
      '<section class="pd-sec"><label class="pd-field" for="pd-session-notes"><span>Session notes (optional)</span>' +
        '<textarea id="pd-session-notes" maxlength="1000" placeholder="What went well? What should the team train next?">' + esc(session.notes || '') + '</textarea></label></section>' +
      '<div class="pd-actions">' +
        '<button type="button" class="btn btn-primary" data-action="print-summary">Print summary</button>' +
        '<button type="button" class="btn btn-ghost" data-action="export-session">Export session JSON</button>' +
        '<button type="button" class="btn btn-ghost" data-action="go" data-view="home">Back to home</button>' +
        '<button type="button" class="btn btn-ghost" data-action="delete-session" data-id="' + esc(session.id) + '">Delete session</button>' +
      '</div>' +
    '</div>';
  }

  function csvCell(v) {
    var s = String(v == null ? '' : v);
    return /[",\r\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  }
  function runsCsv() {
    var rows = [['Date', 'Time', 'Session', 'Driver', 'Drill', 'Category', 'Score', 'Score label', 'Run time (seconds)', 'Note', 'Video file']];
    allRuns().forEach(function (e) {
      var r = e.run;
      rows.push([fmtDate(r.startedAt), fmtTime(r.startedAt), e.session.name, r.driverName, r.drillName, r.category, r.score, r.scoreLabel, r.seconds, r.note, r.videoFile]);
    });
    return '\ufeff' + rows.map(function (row) { return row.map(csvCell).join(','); }).join('\r\n') + '\r\n';
  }
  function allRuns() {
    var list = [];
    state.sessions.forEach(function (s) {
      s.runs.forEach(function (r) { if (r && r.driverId && r.drillId) list.push({ run: r, session: s }); });
    });
    list.sort(function (a, b) { return String(a.run.startedAt || '').localeCompare(String(b.run.startedAt || '')); });
    return list;
  }

  function chartHtml(runs, scoreType, drillName, driverName) {
    var n = runs.length;
    var W = Math.max(320, n * 64);
    var base = 160, topLimit = 26, chartH = base - topLimit;
    var scores = runs.map(function (e) { return Number(e.run.score) || 0; });
    var maxVal = scoreType === 'rating' ? 5 : Math.max.apply(null, scores.concat([1]));
    var slot = (W - 32) / n;
    var barW = Math.min(36, slot - 10);
    var bars = runs.map(function (e, i) {
      var score = scores[i];
      var h = Math.max(4, Math.round(score / maxVal * chartH));
      var x = 16 + i * slot + (slot - barW) / 2;
      var y = base - h;
      var d = new Date(e.run.startedAt);
      var dateLabel = isNaN(d) ? '' : (d.getMonth() + 1) + '/' + d.getDate();
      var cx = (x + barW / 2).toFixed(1);
      return '<rect x="' + x.toFixed(1) + '" y="' + y + '" width="' + barW.toFixed(1) + '" height="' + h + '" rx="4"><title>' + esc(fmtDate(e.run.startedAt) + ' · score ' + score) + '</title></rect>' +
        '<text x="' + cx + '" y="' + (y - 6) + '" text-anchor="middle">' + score + '</text>' +
        '<text x="' + cx + '" y="' + (base + 18) + '" text-anchor="middle">' + esc(dateLabel) + '</text>';
    }).join('');
    return '<div class="pd-chart-wrap"><svg class="pd-chart" viewBox="0 0 ' + W + ' 190" width="' + W + '" height="190" role="img" aria-label="' +
      esc('Scores for ' + drillName + ' by ' + driverName + ' over time') + '">' +
      '<line x1="8" y1="' + base + '" x2="' + (W - 8) + '" y2="' + base + '"></line>' + bars + '</svg></div>';
  }

  function progressHtml() {
    var head = '<div class="pd-sec-head"><div><p class="kicker">Progress</p><h1 class="pd-sec-title">What to train next</h1></div></div>';
    var entries = allRuns();
    if (!entries.length) {
      return head + '<p class="pd-empty">No results yet. Finish a session, then come back here to see scores over time.</p>' +
        '<div class="pd-actions"><button type="button" class="btn btn-primary" data-action="go" data-view="home">Go to Home</button></div>';
    }

    // Drivers: current team order first, then drivers only found in history.
    var seen = {}, found = [];
    entries.forEach(function (e) {
      if (!seen[e.run.driverId]) { seen[e.run.driverId] = true; found.push({ id: e.run.driverId, name: e.run.driverName }); }
    });
    var drivers = [];
    state.drivers.forEach(function (d) { if (seen[d.id]) drivers.push({ id: d.id, name: d.name, color: d.color }); });
    found.forEach(function (d) { if (!drivers.some(function (o) { return o.id === d.id; })) drivers.push({ id: d.id, name: d.name, color: '#85786a' }); });
    var driverId = ui.progress.driverId;
    if (!drivers.some(function (d) { return d.id === driverId; })) driverId = drivers[0].id;
    ui.progress.driverId = driverId;
    var driver = drivers.filter(function (d) { return d.id === driverId; })[0];
    var myRuns = entries.filter(function (e) { return e.run.driverId === driverId; });

    // Drills this driver has run.
    var dseen = {}, drills = [];
    myRuns.forEach(function (e) {
      if (!dseen[e.run.drillId]) { dseen[e.run.drillId] = true; drills.push({ id: e.run.drillId, name: e.run.drillName, scoreType: e.run.scoreType }); }
    });
    var drillId = ui.progress.drillId;
    if (!drills.some(function (d) { return d.id === drillId; })) drillId = drills[0].id;
    ui.progress.drillId = drillId;
    var drill = drills.filter(function (d) { return d.id === drillId; })[0];
    var runs = myRuns.filter(function (e) { return e.run.drillId === drillId; });
    var scores = runs.map(function (e) { return Number(e.run.score) || 0; });
    var sum = 0;
    scores.forEach(function (s) { sum += s; });
    var best = Math.max.apply(null, scores);
    var avg = sum / scores.length;
    var last = scores[scores.length - 1];

    // Needs-work hint across all drills for this driver.
    var byDrill = {};
    myRuns.forEach(function (e) {
      var b = byDrill[e.run.drillId] || (byDrill[e.run.drillId] = { id: e.run.drillId, name: e.run.drillName, scoreType: e.run.scoreType, scores: [] });
      b.scores.push(Number(e.run.score) || 0);
    });
    var ratings = [], counts = [];
    Object.keys(byDrill).forEach(function (k) {
      var b = byDrill[k], total = 0;
      b.scores.forEach(function (s) { total += s; });
      b.avg = total / b.scores.length;
      b.best = Math.max.apply(null, b.scores);
      if (b.scoreType === 'rating') ratings.push(b); else counts.push(b);
    });
    var hints = [];
    if (ratings.length) {
      ratings.sort(function (a, b) { return a.avg - b.avg; });
      if (ratings[0].avg < 4.5) hints.push({ id: ratings[0].id, html: 'Lowest rating: <strong>' + esc(ratings[0].name) + '</strong> — average ' + fmtDec(ratings[0].avg) + ' out of 5. Practice it next.' });
    }
    counts.forEach(function (b) {
      if (b.best > 0 && b.avg < b.best * 0.7) {
        hints.push({ id: b.id, html: '<strong>' + esc(b.name) + '</strong>: average ' + fmtDec(b.avg) + ', best ' + b.best + '. The average is far below the best, so another practice block can help.' });
      }
    });
    var hintHtml = '<div class="pd-hint">' + (hints.length
      ? '<p><strong>Needs work</strong></p>' + hints.map(function (h) {
          return '<p>' + h.html + ' <button type="button" class="btn btn-ghost pd-mini" data-action="train-drill" data-id="' + esc(h.id) + '">Train this</button></p>';
        }).join('')
      : '<p>No clear weak spot yet. Keep logging runs to see a pattern.</p>') + '</div>';

    var recent = runs.slice(-10).reverse();
    var tableHtml = '<div class="pd-table-wrap"><table class="pd-table"><thead><tr><th>Date</th><th>Drill</th><th>Score</th><th>Note</th></tr></thead><tbody>' +
      recent.map(function (e) {
        return '<tr><td>' + esc(fmtDate(e.run.startedAt)) + '</td><td>' + esc(e.run.drillName) + '</td><td class="pd-score">' + esc(scoreValueText(e.run.scoreType, Number(e.run.score) || 0)) + '</td><td>' + (e.run.note ? esc(e.run.note) : '') + (e.run.videoFile ? '<small>Video: ' + esc(e.run.videoFile) + '</small>' : '') + (!e.run.note && !e.run.videoFile ? '<span class="pd-meta">—</span>' : '') + '</td></tr>';
      }).join('') + '</tbody></table></div>';

    return head +
      '<div class="pd-row" style="max-width:680px;margin-bottom:22px">' +
        '<label class="pd-field"><span>Driver</span><select id="pd-prog-driver">' + drivers.map(function (d) {
          return '<option value="' + esc(d.id) + '"' + (d.id === driverId ? ' selected' : '') + '>' + esc(d.name) + '</option>';
        }).join('') + '</select></label>' +
        '<label class="pd-field"><span>Drill</span><select id="pd-prog-drill">' + drills.map(function (d) {
          return '<option value="' + esc(d.id) + '"' + (d.id === drillId ? ' selected' : '') + '>' + esc(d.name) + '</option>';
        }).join('') + '</select></label>' +
      '</div>' +
      chartHtml(runs, drill.scoreType, drill.name, driver.name) +
      '<div class="pd-stats">' +
        '<span><strong>' + runs.length + '</strong>run' + plural(runs.length) + '</span>' +
        '<span><strong>' + esc(scoreValueText(drill.scoreType, best)) + '</strong>best</span>' +
        '<span><strong>' + esc(scoreValueText(drill.scoreType, fmtDec(avg))) + '</strong>average</span>' +
        '<span><strong>' + esc(scoreValueText(drill.scoreType, last)) + '</strong>last</span>' +
      '</div>' +
      hintHtml +
      compareHtml(drivers) +
      '<section class="pd-sec"><div class="pd-sec-head"><h2 class="pd-group-title">' + esc(driver.name) + ' · last runs of ' + esc(drill.name) + '</h2><p class="pd-meta">Newest first, up to 10</p></div>' + tableHtml + '</section>';
  }

  // Compare two drivers on the same drill, side by side.
  function compareHtml(drivers) {
    var head = '<div class="pd-sec-head"><div><h2 class="pd-group-title">Compare two drivers</h2><p class="pd-meta">Same drill, side by side</p></div></div>';
    if (drivers.length < 2) {
      return '<section class="pd-sec">' + head + '<p class="pd-empty">Add results for at least two drivers to compare them.</p></section>';
    }
    var entries = allRuns();
    var cmp = ui.compare;
    function byId(id) { return drivers.filter(function (d) { return d.id === id; })[0]; }
    if (!byId(cmp.a)) cmp.a = drivers[0].id;
    if (!byId(cmp.b) || cmp.b === cmp.a) cmp.b = drivers.filter(function (d) { return d.id !== cmp.a; })[0].id;
    var da = byId(cmp.a), db = byId(cmp.b);
    var seen = {}, drills = [];
    entries.forEach(function (e) {
      if ((e.run.driverId !== cmp.a && e.run.driverId !== cmp.b) || seen[e.run.drillId]) return;
      seen[e.run.drillId] = true;
      drills.push({ id: e.run.drillId, name: e.run.drillName, scoreType: e.run.scoreType });
    });
    if (!drills.some(function (d) { return d.id === cmp.drillId; })) {
      var cur = drills.filter(function (d) { return d.id === ui.progress.drillId; })[0];
      cmp.drillId = cur ? cur.id : drills[0].id;
    }
    var drill = drills.filter(function (d) { return d.id === cmp.drillId; })[0];
    function statsFor(id) {
      var scores = entries.filter(function (e) { return e.run.driverId === id && e.run.drillId === cmp.drillId; })
        .map(function (e) { return Number(e.run.score) || 0; });
      if (!scores.length) return null;
      var total = 0;
      scores.forEach(function (v) { total += v; });
      return { runs: scores.length, best: Math.max.apply(null, scores), avg: total / scores.length, last: scores[scores.length - 1] };
    }
    function options(list, selected) {
      return list.map(function (d) {
        return '<option value="' + esc(d.id) + '"' + (d.id === selected ? ' selected' : '') + '>' + esc(d.name) + '</option>';
      }).join('');
    }
    var sa = statsFor(cmp.a), sb = statsFor(cmp.b);
    var cards = [da, db].map(function (d) {
      var st = statsFor(d.id);
      return '<div class="pd-card"><h3><span class="pd-dot" style="display:inline-block;vertical-align:middle;margin-right:8px;background:' + esc(d.color) + '"></span>' + esc(d.name) + '</h3>' +
        (st ? '<div class="pd-stats">' +
          '<span><strong>' + st.runs + '</strong>run' + plural(st.runs) + '</span>' +
          '<span><strong>' + esc(scoreValueText(drill.scoreType, st.best)) + '</strong>best</span>' +
          '<span><strong>' + esc(scoreValueText(drill.scoreType, fmtDec(st.avg))) + '</strong>average</span>' +
          '<span><strong>' + esc(scoreValueText(drill.scoreType, st.last)) + '</strong>last</span>' +
        '</div>' : '<p class="pd-empty" style="margin-top:10px">No runs for this drill yet.</p>') +
      '</div>';
    }).join('');
    var verdict = '';
    if (sa && sb) {
      if (sa.avg === sb.avg) {
        verdict = '<p class="pd-meta" style="margin-top:12px">Both drivers have the same average (' + esc(scoreValueText(drill.scoreType, fmtDec(sa.avg))) + ').</p>';
      } else {
        verdict = '<p class="pd-meta" style="margin-top:12px"><strong>' + esc((sa.avg > sb.avg ? da : db).name) + '</strong> has the higher average (' +
          esc(scoreValueText(drill.scoreType, fmtDec(Math.max(sa.avg, sb.avg)))) + ' vs ' + esc(scoreValueText(drill.scoreType, fmtDec(Math.min(sa.avg, sb.avg)))) + ').</p>';
      }
    }
    return '<section class="pd-sec">' + head +
      '<div class="pd-row" style="max-width:960px;margin-bottom:18px">' +
        '<label class="pd-field"><span>Driver A</span><select id="pd-cmp-a">' + options(drivers, cmp.a) + '</select></label>' +
        '<label class="pd-field"><span>Driver B</span><select id="pd-cmp-b">' + options(drivers, cmp.b) + '</select></label>' +
        '<label class="pd-field"><span>Drill</span><select id="pd-cmp-drill">' + options(drills, cmp.drillId) + '</select></label>' +
      '</div>' +
      '<div class="pd-compare">' + cards + '</div>' +
      verdict +
    '</section>';
  }

  function driversCardHtml() {
    var renaming = state.drivers.filter(function (d) { return d.id === ui.renameId; })[0];
    var chips = state.drivers.length
      ? '<div class="pd-drivers">' + state.drivers.map(function (d) {
          return '<span class="pd-driver"><span class="pd-dot" style="background:' + esc(d.color) + '"></span>' + esc(d.name) +
            '<button type="button" data-action="rename-driver" data-id="' + esc(d.id) + '" aria-label="Rename ' + esc(d.name) + '" title="Rename">✎</button>' +
            '<button type="button" data-action="remove-driver" data-id="' + esc(d.id) + '" aria-label="Remove ' + esc(d.name) + ' from the driver list">×</button></span>';
        }).join('') + '</div>'
      : '<p class="pd-empty" style="margin-bottom:14px">No drivers yet. Add the first names of your drivers.</p>';
    var renameForm = renaming
      ? '<form class="pd-inline-form pd-rename" data-form="rename-driver" data-id="' + esc(renaming.id) + '">' +
          '<label class="pd-field"><span>New first name for ' + esc(renaming.name) + '</span>' +
          '<input id="pd-rename-input" maxlength="30" autocomplete="off" value="' + esc(ui.renameDraft) + '" /></label>' +
          '<button class="btn btn-primary pd-mini" type="submit">Save name</button>' +
          '<button class="btn btn-ghost pd-mini" type="button" data-action="cancel-rename">Cancel</button>' +
        '</form>'
      : '';
    return '<div class="pd-card">' +
      '<h3>Drivers</h3>' +
      '<p>Add each driver by first name. Every drill runs once for each driver, in this order.</p>' +
      chips +
      renameForm +
      '<form class="pd-inline-form" data-form="add-driver">' +
        '<label class="pd-field"><span>Driver first name</span><input id="pd-driver-name" maxlength="30" autocomplete="off" placeholder="For example: Alex" /></label>' +
        '<button class="btn btn-primary pd-mini" type="submit">Add driver</button>' +
      '</form>' +
    '</div>';
  }

  function drillCardHtml(d) {
    var custom = !d.builtIn;
    return '<article class="pd-card pd-drill">' +
      '<div class="pd-drill-head"><h3>' + esc(d.name) + '</h3><span class="pd-tag">' + esc(d.category) + '</span></div>' +
      '<p class="pd-drill-goal"><strong>Goal:</strong> ' + esc(d.goal) + '</p>' +
      (d.instructions ? '<p class="pd-drill-how">' + esc(d.instructions) + '</p>' : '') +
      '<div class="pd-drill-foot"><span>' + drillTimeText(d) + ' · ' + scoreText(d.scoreType, d.scoreLabel) + '</span>' +
        (custom ? '<button type="button" class="btn btn-ghost pd-mini" data-action="remove-drill" data-id="' + esc(d.id) + '">Remove</button>' : '') +
      '</div>' +
    '</article>';
  }

  function drillsHtml() {
    var cats = categoryList();
    var html = '<div class="pd-sec-head"><div><p class="kicker">Drills</p><h1 class="pd-sec-title">Drill library</h1></div></div>' +
      '<p class="pd-sub">Field drills run with the timer. Video drills match the five DriveCoach drill types: film the run, then analyze it in DriveCoach.</p>';
    cats.forEach(function (cat) {
      var list = allDrills().filter(function (d) { return d.category === cat; });
      if (!list.length) return;
      html += '<section class="pd-sec"><div class="pd-sec-head"><h2 class="pd-group-title">' + esc(cat) + '</h2>' +
        (cat === 'Video drills' ? '<p class="pd-meta">From DriveCoach v0.3.7 · no timer · film and review</p>' : '') + '</div>' +
        '<div class="pd-drill-list">' + list.map(drillCardHtml).join('') + '</div></section>';
    });
    html += '<section class="pd-sec">' + sectionHead('Add your own drill') +
      '<form class="pd-card" data-form="add-drill">' +
        '<div class="pd-row">' +
          '<label class="pd-field"><span>Drill name</span><input name="name" required maxlength="80" autocomplete="off" /></label>' +
          '<label class="pd-field"><span>Category</span><select name="category">' +
            CATEGORY_ORDER.map(function (c) { return '<option value="' + esc(c) + '">' + esc(c) + (c === 'Video drills' ? ' (no timer)' : '') + '</option>'; }).join('') +
          '</select></label>' +
        '</div>' +
        '<label class="pd-field"><span>Goal (one short sentence)</span><input name="goal" required maxlength="200" autocomplete="off" /></label>' +
        '<label class="pd-field"><span>How to run it (optional)</span><textarea name="instructions" maxlength="400"></textarea></label>' +
        '<div class="pd-row">' +
          '<label class="pd-field"><span>Timer seconds (5 to 3600)</span><input name="seconds" type="number" min="5" max="3600" step="5" value="60" /></label>' +
          '<label class="pd-field"><span>Score type</span><select name="scoreType"><option value="count">Count (for example cycles)</option><option value="rating">Rating 1 to 5</option></select></label>' +
          '<label class="pd-field"><span>Score label</span><input name="scoreLabel" required maxlength="40" placeholder="For example: Scored cycles" autocomplete="off" /></label>' +
        '</div>' +
        '<button class="btn btn-primary" type="submit">Add drill</button>' +
      '</form></section>';
    return html;
  }

  function drillSeconds(items) {
    var secs = 0;
    items.forEach(function (it) { secs += Number(it.seconds) || 0; });
    return secs;
  }
  function timeSummary(seconds, suffix) {
    return seconds > 0 ? fmtMin(seconds) + ' ' + suffix : 'No timer';
  }

  function resumeHtml() {
    var item = active.items[active.itemIndex];
    var drill = item ? findDrill(item.drillId) : null;
    var drv = active.drivers[active.driverIndex];
    var next = drill && drv
      ? ' · ' + (active.timer.phase === 'result' ? 'result to enter: ' : 'next: ') + esc(drill.name) + ' for ' + esc(drv.name)
      : '';
    return '<div class="pd-resume">' +
      '<div><strong>Session in progress: ' + esc(active.name) + '</strong>' +
      '<span>' + active.runs.length + ' run' + plural(active.runs.length) + ' saved' + next + '</span></div>' +
      '<button type="button" class="btn btn-primary" data-action="resume-session">Resume session</button>' +
    '</div>';
  }

  function templateCardHtml(t) {
    var n = t.items.length;
    var custom = t.builtIn === false;
    var card = '<button type="button" class="pd-card pd-template" data-action="use-template" data-id="' + esc(t.id) + '">' +
      '<span class="pd-tag">' + (custom ? 'My template' : 'Template') + '</span>' +
      '<h3>' + esc(t.name) + '</h3>' +
      (t.notes ? '<p>' + esc(t.notes) + '</p>' : '') +
      '<p class="pd-meta">' + n + ' drill' + plural(n) + ' · ' + timeSummary(drillSeconds(t.items), 'drill time') + '</p>' +
      '<span class="pd-go">Use template →</span>' +
    '</button>';
    if (!custom) return card;
    return '<div class="pd-template-wrap">' + card +
      '<button type="button" class="btn btn-ghost pd-mini pd-template-remove" data-action="remove-template" data-id="' + esc(t.id) + '">Remove template</button></div>';
  }

  function driverOrderHtml() {
    if (!state.drivers.length) {
      return '<div class="pd-card" style="margin-bottom:8px"><p>Add at least one driver on the Home tab before you start a session.</p>' +
        '<button type="button" class="btn btn-ghost pd-mini" data-action="go" data-view="home">Go to Home</button></div>';
    }
    return '<div class="pd-driver-order">' + state.drivers.map(function (d, i) {
      return '<span class="pd-order-chip"><span class="pd-dot" style="background:' + esc(d.color) + '"></span>' + esc(d.name) +
        '<button type="button" data-action="move-plan-driver" data-index="' + i + '" data-dir="-1" aria-label="Move ' + esc(d.name) + ' earlier"' + (i === 0 ? ' disabled' : '') + '>↑</button>' +
        '<button type="button" data-action="move-plan-driver" data-index="' + i + '" data-dir="1" aria-label="Move ' + esc(d.name) + ' later"' + (i === state.drivers.length - 1 ? ' disabled' : '') + '>↓</button></span>';
    }).join('') + '</div>';
  }

  function planSummaryHtml() {
    var items = ui.plan ? ui.plan.items : [];
    var drivers = state.drivers.length;
    var runs = items.length * drivers;
    return '<strong>' + runs + ' run' + plural(runs) + ' · ' + timeSummary(drillSeconds(items), 'of drill time') + '</strong>' +
      '<span>' + items.length + ' drill' + plural(items.length) + ' × ' + drivers + ' driver' + plural(drivers) + '. Results and resets add extra time.</span>';
  }

  function selectedAddDrillId() {
    var sel = $('#pd-add-drill');
    if (sel && sel.value) return sel.value;
    var first = allDrills()[0];
    return first ? first.id : '';
  }

  // Print-only sheet for the Plan screen: session, driver order and drill list.
  function planSheetHtml() {
    if (!ui.plan) return '';
    var rows = [], secs = 0;
    ui.plan.items.forEach(function (it) {
      var d = findDrill(it.drillId);
      if (!d) return;
      var s = isVideoDrill(d) ? 0 : clampInt(it.seconds, 5, 3600);
      secs += s;
      rows.push('<tr><td>' + (rows.length + 1) + '</td><td>' + esc(d.name) + '</td><td>' + esc(d.category) + '</td><td>' + (s ? fmtClock(s * 1000) : 'No timer') + '</td></tr>');
    });
    var drivers = state.drivers.map(function (d, i) { return (i + 1) + '. ' + esc(d.name); }).join('  ·  ');
    var runs = rows.length * state.drivers.length;
    return '<div class="pd-print-plan">' +
      '<p class="pd-print-plan-head">Hobartics FTC 37028 · Practice Deck — session plan</p>' +
      '<h1>' + esc(ui.plan.name || 'Practice session') + '</h1>' +
      '<p class="pd-print-plan-meta">' + esc(fmtDate(nowIso())) + ' · ' + rows.length + ' drill' + plural(rows.length) + ' · ' + runs + ' run' + plural(runs) + ' · ' +
        esc(timeSummary(secs, 'of drill time')) + '</p>' +
      '<h2>Driver order</h2>' +
      '<p>' + (drivers || 'No drivers on the list.') + '</p>' +
      '<h2>Drills</h2>' +
      (rows.length ? '<table><thead><tr><th>#</th><th>Drill</th><th>Category</th><th>Time</th></tr></thead><tbody>' + rows.join('') + '</tbody></table>' : '<p>No drills in the plan.</p>') +
    '</div>';
  }

  function planHtml() {
    if (!ui.plan) { ui.plan = { name: 'Practice session', items: [] }; }
    var cats = categoryList();
    var itemsHtml = ui.plan.items.length ? ui.plan.items.map(function (it, i) {
      var d = findDrill(it.drillId);
      if (!d) {
        return '<div class="pd-plan-item"><span class="pd-num">' + String(i + 1).padStart(2, '0') + '</span><div><h3>Drill removed</h3>' +
          '<p>This drill is no longer in the library. Remove the slot or pick another drill.</p>' +
          '<div class="pd-plan-controls"><button type="button" class="btn btn-ghost pd-mini" data-action="remove-item" data-index="' + i + '">Remove</button></div></div></div>';
      }
      var controls = isVideoDrill(d)
        ? '<span class="pd-meta">No timer — film the run, then review it in DriveCoach</span>'
        : '<label class="pd-seconds">Seconds <input type="number" min="5" max="3600" step="5" data-field="item-seconds" data-index="' + i + '" value="' + (Number(it.seconds) || d.defaultSeconds) + '" aria-label="Seconds for ' + esc(d.name) + '" /></label>';
      return '<div class="pd-plan-item">' +
        '<span class="pd-num">' + String(i + 1).padStart(2, '0') + '</span>' +
        '<div>' +
          '<h3>' + esc(d.name) + '</h3>' +
          '<span class="pd-tag">' + esc(d.category) + '</span>' +
          '<p>' + esc(d.goal) + '</p>' +
          '<div class="pd-plan-controls">' + controls +
            '<button type="button" class="btn btn-ghost pd-mini" data-action="move-item" data-index="' + i + '" data-dir="-1" aria-label="Move ' + esc(d.name) + ' earlier"' + (i === 0 ? ' disabled' : '') + '>↑ Earlier</button>' +
            '<button type="button" class="btn btn-ghost pd-mini" data-action="move-item" data-index="' + i + '" data-dir="1" aria-label="Move ' + esc(d.name) + ' later"' + (i === ui.plan.items.length - 1 ? ' disabled' : '') + '>↓ Later</button>' +
            '<button type="button" class="btn btn-ghost pd-mini" data-action="remove-item" data-index="' + i + '" aria-label="Remove ' + esc(d.name) + ' from the plan">Remove</button>' +
          '</div>' +
        '</div>' +
      '</div>';
    }).join('') : '<p class="pd-empty" style="margin-bottom:8px">No drills yet. Add one from the list below, or go back and pick a template.</p>';

    var addSelect = '<select id="pd-add-drill" aria-label="Drill to add">' + cats.map(function (cat) {
      var list = allDrills().filter(function (d) { return d.category === cat; });
      if (!list.length) return '';
      return '<optgroup label="' + esc(cat) + '">' + list.map(function (d) {
        return '<option value="' + esc(d.id) + '">' + esc(d.name) + (isVideoDrill(d) ? ' (no timer)' : ' (' + fmtClock(d.defaultSeconds * 1000) + ')') + '</option>';
      }).join('') + '</optgroup>';
    }).join('') + '</select>';

    return '<div class="pd-plan-edit">' +
      '<div class="pd-sec-head"><div><p class="kicker">Plan</p><h1 class="pd-sec-title">Build the session</h1></div>' +
        '<div class="pd-actions" style="margin-top:0">' +
          '<button type="button" class="btn btn-ghost pd-mini" data-action="save-template"' + (ui.plan.items.length ? '' : ' disabled') + '>Save as template</button>' +
          '<button type="button" class="btn btn-ghost pd-mini" data-action="print-plan"' + (ui.plan.items.length ? '' : ' disabled') + '>Print plan</button>' +
          '<button type="button" class="btn btn-ghost pd-mini" data-action="go" data-view="home">Back to home</button>' +
        '</div></div>' +
      '<label class="pd-field" style="max-width:440px"><span>Session name</span><input id="pd-plan-name" maxlength="80" autocomplete="off" value="' + esc(ui.plan.name) + '" /></label>' +
      '<h2 class="pd-plan-sec">Driver order</h2>' +
      '<p class="pd-sub">Each drill runs once for every driver, in this order.</p>' +
      driverOrderHtml() +
      '<h2 class="pd-plan-sec">Drills</h2>' +
      itemsHtml +
      '<div class="pd-add-row">' + addSelect +
        '<button type="button" class="btn btn-ghost pd-mini" data-action="add-drill-item">Add drill</button>' +
      '</div>' +
      '<div class="pd-bar">' +
        '<div id="pd-plan-summary">' + planSummaryHtml() + '</div>' +
        '<button type="button" class="btn btn-primary" data-action="start-session"' + ((!ui.plan.items.length || !state.drivers.length) ? ' disabled' : '') + '>Start session →</button>' +
      '</div>' +
      '<p class="pd-meta" style="margin-top:14px">Your plan stays on this device until you start the session. If this page reloads here, the plan comes back. Started sessions are saved to Recent sessions.</p>' +
    '</div>' + planSheetHtml();
  }

  function homeHtml() {
    return '<section class="pd-hero">' +
        '<div>' +
          '<p class="kicker">Practice Deck · by Hobartics 37028</p>' +
          '<h1>Plan the practice. <em>Coach</em> the driver.</h1>' +
          '<p class="lede">A free practice tool for FTC teams. Pick a session, run the timer for each driver, log a quick result, and see what to train next.</p>' +
          '<p class="pd-empty">Free, offline and private. No account. Your data stays on this device.</p>' +
        '</div>' +
        '<div class="pd-poster" aria-hidden="true">' +
          '<span class="pd-tape"></span>' +
          '<p class="hand">practice deck</p>' +
          '<div class="pd-poster-timer">1:30</div>' +
          '<p>Warm-up lap · next: Cone slalom</p>' +
          '<div class="pd-progress"><span style="width:34%"></span></div>' +
        '</div>' +
      '</section>' +
      (active ? resumeHtml() : '') +
      '<section class="pd-sec">' + sectionHead('Start a session', 'Pick a template. You can change the drills and times before you start.') +
        '<div class="pd-grid">' + allTemplates().map(templateCardHtml).join('') + '</div>' +
        '<div class="pd-actions">' +
          (state.sessions.length ? '<button type="button" class="btn btn-primary pd-mini" data-action="repeat-last">Repeat last session</button>' : '') +
          '<button type="button" class="btn btn-ghost pd-mini" data-action="empty-plan">Start an empty plan</button>' +
        '</div>' +
      '</section>' +
      '<section class="pd-sec">' + sectionHead('Drivers') + driversCardHtml() + '</section>' +
      '<section class="pd-sec">' + sectionHead('Recent sessions') + recentSessionsHtml() + '</section>';
  }

  function settingsHtml() {
    return '<div class="pd-sec-head"><div><p class="kicker">Settings</p><h1 class="pd-sec-title">Practice Deck settings</h1></div></div>' +
      '<div class="pd-grid">' +
        '<div class="pd-card">' +
          '<h3>Session options</h3>' +
          '<div class="pd-setting"><span><strong>Sound cues</strong><em>Beeps at start, at 10 seconds and at time up.</em></span>' +
            '<label class="pd-check"><input type="checkbox" id="pd-set-sound" ' + (state.settings.sound ? 'checked' : '') + ' /> On</label></div>' +
          '<div class="pd-setting"><span><strong>Vibration</strong><em>Buzz the phone when time is up. Android phones buzz. iPhones do not buzz from web pages.</em></span>' +
            '<label class="pd-check"><input type="checkbox" id="pd-set-vibrate" ' + (state.settings.vibrate ? 'checked' : '') + ' /> On</label></div>' +
          '<div class="pd-setting"><span><strong>Keep screen on</strong><em>Stops the phone or laptop screen from sleeping during a run.</em></span>' +
            '<label class="pd-check"><input type="checkbox" id="pd-set-awake" ' + (state.settings.keepAwake ? 'checked' : '') + ' /> On</label></div>' +
          '<div class="pd-setting"><span><strong>Rest countdown</strong><em>After you save a result, wait this many seconds, then start the next run by itself.</em></span>' +
            '<div class="pd-rest-set"><label class="pd-check"><input type="checkbox" id="pd-set-rest" ' + (state.settings.rest ? 'checked' : '') + ' /> On</label>' +
            '<label class="pd-seconds"><input type="number" id="pd-set-rest-sec" min="5" max="600" step="5" value="' + state.settings.restSeconds + '" aria-label="Rest seconds" /> sec</label></div></div>' +
          '<p class="pd-meta" style="margin-top:12px">Dark mode and moving parts live in the gear at the top right.</p>' +
        '</div>' +
        '<div class="pd-card">' +
          '<h3>Your data</h3>' +
          '<p>Everything stays in this browser on this device. Export a backup before you clear the browser data or change device.</p>' +
          '<p class="pd-meta">' + state.sessions.length + ' session' + (state.sessions.length === 1 ? '' : 's') + ' · ' + state.drivers.length + ' driver' + (state.drivers.length === 1 ? '' : 's') + ' · ' + state.customDrills.length + ' custom drill' + (state.customDrills.length === 1 ? '' : 's') + '</p>' +
          '<div class="pd-actions">' +
            '<button type="button" class="btn btn-ghost pd-mini" data-action="export-backup">Export backup</button>' +
            '<button type="button" class="btn btn-ghost pd-mini" data-action="export-csv">Export runs CSV</button>' +
            '<label class="btn btn-ghost pd-mini" for="pd-import">Import backup</label>' +
            '<input type="file" id="pd-import" accept="application/json,.json" class="sr-only" />' +
            '<button type="button" class="btn btn-ghost pd-mini" data-action="clear-data">Clear all data</button>' +
          '</div>' +
        '</div>' +
        '<div class="pd-card">' +
          '<h3>Add to your home screen</h3>' +
          '<p>Use Practice Deck like an app. Open this page once while online, then add it to your home screen. After that it works offline.</p>' +
          '<h4>iPhone or iPad (Safari)</h4>' +
          '<ol><li>Open this page in Safari.</li><li>Tap the Share button.</li><li>Tap Add to Home Screen, then tap Add.</li></ol>' +
          '<h4>Android (Chrome)</h4>' +
          '<ol><li>Open this page in Chrome.</li><li>Tap the three-dot menu.</li><li>Tap Add to Home screen or Install app, then confirm.</li></ol>' +
        '</div>' +
      '</div>' +
      '<p class="pd-meta" style="margin-top:26px">Practice Deck v' + APP_VERSION + ' · built by FTC Team 37028 Hobartics.</p>';
  }

  // ---------- Render ----------
  var VIEWS = {
    home: homeHtml,
    plan: planHtml,
    drills: drillsHtml,
    summary: summaryHtml,
    progress: progressHtml,
    settings: function () { return '<div class="pd-settings">' + settingsHtml() + '</div>'; }
  };

  function render() {
    var app = $('#app');
    if (!app) return;
    if (ui.view === 'run' && active) {
      document.body.classList.add('pd-in-run');
      document.body.classList.remove('pd-view-plan');
      clearPlanDraft();
      app.innerHTML = '<div class="pd-run" id="pd-run-root"></div>';
      renderRun();
      return;
    }
    document.body.classList.remove('pd-in-run', 'pd-field');
    ui.field = false;
    if (!VIEWS[ui.view]) ui.view = 'home';
    document.body.classList.toggle('pd-view-plan', ui.view === 'plan');
    if (ui.view === 'plan') {
      if (!ui.plan) ui.plan = { name: 'Practice session', items: [] };
      savePlanDraft();
    } else {
      clearPlanDraft();
    }
    app.innerHTML = tabs(ui.view === 'plan' ? 'home' : ui.view) + flashHtml() + VIEWS[ui.view]();
  }

  // ---------- Session timer, sound and screen wake ----------
  var tickHandle = null;
  var audioCtx = null;
  var wakeLock = null;

  function ensureAudio() {
    if (audioCtx) return audioCtx;
    try {
      var Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audioCtx = new Ctx();
    } catch (e) { audioCtx = null; }
    return audioCtx;
  }
  function beep(freq, ms) {
    if (!state.settings.sound) return;
    try {
      var ctx = ensureAudio();
      if (!ctx) return;
      if (ctx.state === 'suspended') ctx.resume();
      var osc = ctx.createOscillator();
      var gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      osc.connect(gain);
      gain.connect(ctx.destination);
      var t0 = ctx.currentTime;
      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.exponentialRampToValueAtTime(0.25, t0 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + ms / 1000);
      osc.start(t0);
      osc.stop(t0 + ms / 1000 + 0.05);
    } catch (e) {}
  }
  function cueStart() { beep(620, 140); }
  function cueTen() { beep(720, 110); }
  function cueEnd() { beep(880, 220); window.setTimeout(function () { beep(880, 420); }, 280); }
  function buzzEnd() {
    if (!state.settings.vibrate) return;
    try { if (navigator.vibrate) navigator.vibrate([220, 120, 420]); } catch (e) {}
  }

  function wakeRequest() {
    if (!state.settings.keepAwake || !navigator.wakeLock || document.visibilityState !== 'visible') return;
    if (wakeLock) return;
    try {
      navigator.wakeLock.request('screen').then(function (lock) {
        wakeLock = lock;
        lock.addEventListener('release', function () { if (wakeLock === lock) wakeLock = null; });
      }).catch(function () {});
    } catch (e) {}
  }
  function wakeRelease() {
    if (wakeLock) { try { wakeLock.release(); } catch (e) {} wakeLock = null; }
  }

  function makeTimer(item) {
    var secs = Number(item.seconds) || 0;
    if (secs > 0) secs = clampInt(secs, 5, 3600);
    return { seconds: secs, phase: 'ready', remainingMs: secs * 1000, endAt: null, elapsedMs: 0, runStartedAt: null, cue10: false };
  }
  function stopTicking() { if (tickHandle) { window.clearInterval(tickHandle); tickHandle = null; } }
  function beginTicking() { stopTicking(); tickHandle = window.setInterval(tick, 150); tick(); }

  function activeDrill() {
    if (!active) return null;
    var it = active.items[active.itemIndex];
    if (!it) return null;
    var d = findDrill(it.drillId);
    if (d) return d;
    return {
      id: it.drillId, name: it.name || 'Drill', category: it.category || '', goal: it.goal || '',
      instructions: it.instructions || '', defaultSeconds: Number(it.seconds) || 0,
      scoreType: it.scoreType === 'rating' ? 'rating' : 'count', scoreLabel: it.scoreLabel || 'Score'
    };
  }
  function activeDriver() { return active ? active.drivers[active.driverIndex] : null; }
  function totalRuns() { return active ? active.items.length * active.drivers.length : 0; }
  function runNumber() { return active ? active.itemIndex * active.drivers.length + active.driverIndex + 1 : 0; }
  function nextRunText() {
    if (!active) return '';
    var ni = active.itemIndex, nd = active.driverIndex + 1;
    if (nd >= active.drivers.length) { nd = 0; ni++; }
    if (ni >= active.items.length) return 'Last run of the session.';
    var it = active.items[ni];
    var d = findDrill(it.drillId);
    return 'Next: ' + (d ? d.name : (it.name || 'Drill')) + ' — ' + active.drivers[nd].name;
  }
  function timerRemaining(t) {
    if ((t.phase === 'running' || t.phase === 'rest') && t.endAt && (t.phase === 'rest' || t.seconds > 0)) return Math.max(0, t.endAt - Date.now());
    return Math.max(0, t.remainingMs || 0);
  }
  function timerElapsed(t) {
    var e = t.elapsedMs || 0;
    if (t.phase === 'running' && t.seconds === 0 && t.runStartedAt) e += Math.max(0, Date.now() - t.runStartedAt);
    return e;
  }
  function timerNote(t) {
    if (t.seconds === 0) {
      if (t.phase === 'ready') return 'No timer for this drill. Tap Start when the driver goes.';
      if (t.phase === 'running') return 'Stopwatch running. Tap Done when the run ends.';
      return 'Paused.';
    }
    if (t.phase === 'ready') return 'Ready when the driver is. Start the clock.';
    if (t.phase === 'running') return 'Timer running.';
    if (t.phase === 'rest') return 'Rest. The next run starts by itself when the countdown ends.';
    return 'Paused.';
  }

  function tick() {
    if (!active || ui.view !== 'run' || ui.result) return;
    var t = active.timer;
    if (t.phase === 'rest') {
      var rrem = timerRemaining(t);
      var rel = $('#pd-timer');
      if (rel) rel.textContent = fmtCountdown(rrem);
      if (rrem <= 0) startRun();
      return;
    }
    if (t.phase !== 'running') return;
    var el = $('#pd-timer');
    if (t.seconds > 0) {
      var rem = timerRemaining(t);
      if (el) { el.textContent = fmtClock(rem); el.classList.toggle('low', rem <= 10000); }
      if (!t.cue10 && rem <= 10000 && rem > 0 && t.seconds > 15) { t.cue10 = true; cueTen(); }
      if (rem <= 0) finishRun(true);
    } else if (el) {
      el.textContent = fmtClock(timerElapsed(t));
    }
  }
  function announce(msg) {
    var live = $('#pd-live');
    if (live) live.textContent = msg || '';
  }

  function startSession() {
    if (!ui.plan || !state.drivers.length) return;
    var items = [];
    ui.plan.items.forEach(function (it) {
      var d = findDrill(it.drillId);
      if (!d) return;
      items.push({
        drillId: d.id, seconds: isVideoDrill(d) ? 0 : clampInt(it.seconds, 5, 3600),
        name: d.name, category: d.category, goal: d.goal, instructions: d.instructions || '',
        scoreType: d.scoreType, scoreLabel: d.scoreLabel
      });
    });
    if (!items.length) { flash('Add at least one drill to the plan.'); render(); return; }
    active = {
      id: uid(),
      name: String(ui.plan.name || '').trim().slice(0, 80) || 'Practice session',
      startedAt: nowIso(),
      items: items,
      drivers: state.drivers.map(function (d) { return { id: d.id, name: d.name, color: d.color }; }),
      itemIndex: 0, driverIndex: 0, runs: [], notes: '',
      timer: makeTimer(items[0])
    };
    saveActive();
    ensureAudio();
    ui.view = 'run';
    ui.result = null;
    ui.flash = '';
    render();
    window.scrollTo(0, 0);
  }

  function startRun() {
    if (!active || (active.timer.phase !== 'ready' && active.timer.phase !== 'rest')) return;
    ensureAudio();
    var t = active.timer;
    var fromRest = t.phase === 'rest';
    t.phase = 'running';
    if (t.seconds > 0) {
      if (fromRest || !t.remainingMs) t.remainingMs = t.seconds * 1000;
      t.endAt = Date.now() + t.remainingMs;
      t.cue10 = false;
    } else {
      t.runStartedAt = Date.now();
    }
    cueStart();
    wakeRequest();
    saveActive();
    renderRun();
    beginTicking();
  }
  function pauseRun() {
    if (!active || active.timer.phase !== 'running') return;
    var t = active.timer;
    if (t.seconds > 0) { t.remainingMs = timerRemaining(t); t.endAt = null; }
    else { t.elapsedMs = timerElapsed(t); t.runStartedAt = null; }
    t.phase = 'paused';
    stopTicking();
    wakeRelease();
    saveActive();
    renderRun();
  }
  function resumeRun() {
    if (!active || active.timer.phase !== 'paused') return;
    ensureAudio();
    var t = active.timer;
    t.phase = 'running';
    if (t.seconds > 0) { t.endAt = Date.now() + t.remainingMs; }
    else { t.runStartedAt = Date.now(); }
    cueStart();
    wakeRequest();
    saveActive();
    renderRun();
    beginTicking();
  }
  function finishRun(auto) {
    if (!active) return;
    var t = active.timer;
    if (t.phase !== 'running' && t.phase !== 'paused') return;
    var elapsed;
    if (t.seconds > 0) elapsed = t.seconds * 1000 - timerRemaining(t);
    else elapsed = timerElapsed(t);
    t.elapsedMs = Math.max(0, elapsed);
    t.phase = 'result';
    t.endAt = null;
    t.runStartedAt = null;
    if (t.seconds > 0) t.remainingMs = timerRemaining(t);
    stopTicking();
    wakeRelease();
    if (ui.field) exitField();
    if (auto) { cueEnd(); buzzEnd(); }
    ui.result = { score: '', note: '', videoFile: '', error: '' };
    saveActive();
    renderRun();
    if (auto) announce('Time is up. Enter the result.');
    window.scrollTo(0, 0);
  }
  function skipRun() {
    if (!active) return;
    if (!window.confirm('Skip this run? No result is saved.')) return;
    stopTicking();
    wakeRelease();
    nextRun();
  }
  function nextRun() {
    if (!active) return;
    active.driverIndex++;
    if (active.driverIndex >= active.drivers.length) { active.driverIndex = 0; active.itemIndex++; }
    ui.result = null;
    if (active.itemIndex >= active.items.length) { finishSession(); return; }
    active.timer = makeTimer(active.items[active.itemIndex]);
    if (state.settings.rest) startRest(active.timer);
    saveActive();
    renderRun();
    var d = activeDrill(), drv = activeDriver();
    if (active.timer.phase === 'rest') {
      ensureAudio();
      beginTicking();
      announce('Rest. Next run: ' + (d ? d.name : 'Drill') + ' for ' + (drv ? drv.name : 'driver') + '.');
    } else {
      stopTicking();
      announce('Next run: ' + (d ? d.name : 'Drill') + ' for ' + (drv ? drv.name : 'driver') + '.');
    }
    window.scrollTo(0, 0);
  }
  // Rest countdown between runs. When it ends, the next run starts by itself.
  function startRest(t) {
    var secs = clampInt(state.settings.restSeconds, 5, 600);
    t.phase = 'rest';
    t.remainingMs = secs * 1000;
    t.endAt = Date.now() + t.remainingMs;
  }
  function cancelRest() {
    if (!active || active.timer.phase !== 'rest') return;
    var t = active.timer;
    stopTicking();
    t.phase = 'ready';
    t.endAt = null;
    t.remainingMs = t.seconds * 1000;
    saveActive();
    renderRun();
    var drv = activeDriver();
    announce('Rest cancelled. Ready for ' + (drv ? drv.name : 'the next driver') + '.');
  }
  function saveResult() {
    if (!active || !ui.result) return;
    var d = activeDrill(), drv = activeDriver(), r = ui.result, t = active.timer;
    var score;
    if (d.scoreType === 'rating') {
      score = parseInt(r.score, 10);
      if (isNaN(score) || score < 1 || score > 5) { r.error = 'Pick a rating from 1 to 5.'; renderRun(); return; }
    } else {
      var raw = String(r.score).trim();
      if (raw === '') { r.error = 'Enter a score (0 or more).'; renderRun(); return; }
      score = Number(raw);
      if (isNaN(score) || score < 0 || score > 9999) { r.error = 'Enter a number from 0 to 9999.'; renderRun(); return; }
      if (Math.floor(score) !== score) { r.error = 'Use a whole number.'; renderRun(); return; }
    }
    active.runs.push({
      id: uid(), drillId: d.id, drillName: d.name, category: d.category,
      driverId: drv.id, driverName: drv.name, startedAt: nowIso(),
      seconds: Math.round((t.elapsedMs || 0) / 1000),
      score: score, scoreType: d.scoreType, scoreLabel: d.scoreLabel,
      note: String(r.note || '').trim().slice(0, 200),
      videoFile: String(r.videoFile || '').trim().slice(0, 120)
    });
    saveActive();
    nextRun();
  }
  function finishSession() {
    if (!active) return;
    var session = {
      id: active.id, name: active.name, startedAt: active.startedAt, endedAt: nowIso(),
      notes: active.notes || '', runs: active.runs.slice()
    };
    state.sessions.unshift(session);
    saveState();
    active = null;
    saveActive();
    stopTicking();
    wakeRelease();
    ui.result = null;
    ui.sessionId = session.id;
    ui.view = 'summary';
    ui.flash = '';
    render();
    window.scrollTo(0, 0);
  }
  function endSession() {
    if (!active) return;
    var saved = active.runs.length;
    if (saved > 0) {
      if (window.confirm('End this session now? ' + saved + ' saved run' + plural(saved) + ' will go to the summary.')) finishSession();
    } else if (window.confirm('End this session? No runs are saved yet, so the session will be removed.')) {
      stopTicking(); wakeRelease();
      active = null;
      saveActive();
      ui.result = null;
      go('home');
    }
  }

  // ---------- Run screen ----------
  function runTopHtml() {
    var soundOn = state.settings.sound;
    return '<div class="pd-run-top">' +
      '<button type="button" class="btn btn-ghost pd-mini" data-action="end-session">End session</button>' +
      '<span class="pd-run-count">Run ' + runNumber() + ' of ' + totalRuns() + '</span>' +
      '<button type="button" class="btn btn-ghost pd-mini" data-action="toggle-field">' + (ui.field ? 'Exit field display' : 'Field display') + '</button>' +
      '<button type="button" class="btn btn-ghost pd-mini" data-action="toggle-sound" aria-pressed="' + (soundOn ? 'true' : 'false') + '">Sound: ' + (soundOn ? 'on' : 'off') + '</button>' +
      '<button type="button" class="btn btn-ghost pd-mini" data-action="toggle-rest" aria-pressed="' + (state.settings.rest ? 'true' : 'false') + '">Rest: ' + (state.settings.rest ? 'on' : 'off') + '</button>' +
    '</div>';
  }

  function restHtml() {
    var d = activeDrill(), drv = activeDriver(), t = active.timer;
    if (!d || !drv) return '';
    var pct = Math.round((runNumber() - 1) / totalRuns() * 100);
    return runTopHtml() +
      '<div class="pd-progress"><span style="width:' + pct + '%"></span></div>' +
      '<p class="kicker">Rest</p>' +
      '<h1 class="pd-run-drill">Next up: ' + esc(d.name) + '</h1>' +
      '<p class="pd-run-driver"><span class="pd-dot" style="background:' + esc(drv.color) + '"></span>Driver: ' + esc(drv.name) + '</p>' +
      '<div class="pd-timer resting" id="pd-timer" role="timer" aria-label="Rest countdown">' + fmtCountdown(timerRemaining(t)) + '</div>' +
      '<p class="pd-timer-note" id="pd-timer-note">Rest before the next run. The next timer starts by itself when the countdown ends.</p>' +
      '<div class="pd-run-actions">' +
        '<button type="button" class="btn btn-primary pd-btn-big" data-action="run-start">Start now →</button>' +
        '<button type="button" class="btn btn-ghost pd-btn-big" data-action="rest-cancel">Cancel rest</button>' +
      '</div>' +
      '<p class="pd-next">' + esc(nextRunText()) + '</p>' +
      '<p class="sr-only" id="pd-live" aria-live="polite"></p>';
  }

  function resultHtml() {
    var d = activeDrill(), drv = activeDriver(), t = active.timer;
    if (!d || !drv || !ui.result) return '';
    var r = ui.result;
    var pct = Math.round((runNumber() - 1) / totalRuns() * 100);
    var scoreControl;
    if (d.scoreType === 'rating') {
      scoreControl = '<span class="pd-field-label" id="pd-score-label">' + esc(d.scoreLabel) + ' (1 to 5)</span>' +
        '<div class="pd-rating" role="group" aria-labelledby="pd-score-label">' +
        [1, 2, 3, 4, 5].map(function (n) {
          return '<button type="button" class="pd-rate-btn" data-action="set-rating" data-value="' + n + '" aria-pressed="' + (String(r.score) === String(n) ? 'true' : 'false') + '" aria-label="' + n + ' out of 5">' + n + '</button>';
        }).join('') + '</div>';
    } else {
      scoreControl = '<label class="pd-field-label" for="pd-score">' + esc(d.scoreLabel) + '</label>' +
        '<div class="pd-count-row">' +
          '<button type="button" class="pd-step-btn" data-action="count-step" data-delta="-1" aria-label="One less">−</button>' +
          '<input id="pd-score" type="number" inputmode="numeric" min="0" max="9999" step="1" value="' + esc(r.score) + '" />' +
          '<button type="button" class="pd-step-btn" data-action="count-step" data-delta="1" aria-label="One more">+</button>' +
          '<span class="pd-count-unit">' + esc(d.scoreLabel) + '</span>' +
        '</div>';
    }
    return runTopHtml() +
      '<div class="pd-progress"><span style="width:' + pct + '%"></span></div>' +
      '<div class="pd-result">' +
        '<p class="kicker">Run finished · ' + fmtClock(t.elapsedMs || 0) + ' used</p>' +
        '<h2>How did ' + esc(drv.name) + ' do?</h2>' +
        '<p class="pd-result-drill"><span class="pd-dot" style="background:' + esc(drv.color) + '"></span>' + esc(d.name) + '</p>' +
        scoreControl +
        '<label class="pd-field" style="margin-top:14px"><span>Note (optional)</span><input id="pd-note" maxlength="200" autocomplete="off" placeholder="For example: slowed down at the turn" value="' + esc(r.note) + '" /></label>' +
        (isVideoDrill(d)
          ? '<label class="pd-field"><span>DriveCoach video file name (optional)</span><input id="pd-video" maxlength="120" autocomplete="off" placeholder="For example: practice-1218-01.mp4" value="' + esc(r.videoFile) + '" /></label>'
          : '') +
        (r.error ? '<p class="pd-error" role="alert">' + esc(r.error) + '</p>' : '') +
        '<div class="pd-actions">' +
          '<button type="button" class="btn btn-primary" data-action="save-result">Save run →</button>' +
          '<button type="button" class="btn btn-ghost" data-action="run-skip">Skip run</button>' +
        '</div>' +
      '</div>' +
      '<p class="sr-only" id="pd-live" aria-live="polite"></p>';
  }

  function exitField() {
    ui.field = false;
    try {
      if (document.fullscreenElement && document.exitFullscreen) {
        var p = document.exitFullscreen();
        if (p && p.catch) p.catch(function () {});
      }
    } catch (e) {}
  }
  function toggleField() {
    ui.field = !ui.field;
    try {
      var root = document.documentElement;
      if (ui.field && root.requestFullscreen) {
        var p = root.requestFullscreen();
        if (p && p.catch) p.catch(function () {});
      } else if (!ui.field) {
        exitField();
        ui.field = false;
      }
    } catch (e) {}
    renderRun();
  }

  function renderRun() {
    var root = $('#pd-run-root');
    if (!root || !active) return;
    document.body.classList.toggle('pd-field', !!ui.field);
    if (active.timer.phase === 'result' && !ui.result) {
      ui.result = { score: '', note: '', videoFile: '', error: '' };
    }
    if (ui.result) { root.innerHTML = resultHtml(); return; }
    if (active.timer.phase === 'rest') { root.innerHTML = restHtml(); return; }
    var d = activeDrill(), drv = activeDriver(), t = active.timer;
    if (!d || !drv) return;
    var untimed = t.seconds === 0;
    var timeText = untimed ? fmtClock(t.elapsedMs || 0) : fmtClock(timerRemaining(t));
    var low = !untimed && timerRemaining(t) <= 10000;
    var pct = Math.round((runNumber() - 1) / totalRuns() * 100);
    var actions = '';
    if (t.phase === 'ready') {
      actions = '<button type="button" class="btn btn-primary pd-btn-big" data-action="run-start">' + (untimed ? 'Start stopwatch →' : 'Start →') + '</button>' +
        '<button type="button" class="btn btn-ghost pd-btn-big" data-action="run-skip">Skip run</button>';
    } else if (t.phase === 'running') {
      actions = '<button type="button" class="btn btn-ghost pd-btn-big" data-action="run-pause">Pause</button>' +
        '<button type="button" class="btn btn-primary pd-btn-big" data-action="run-done">Done — enter result</button>';
    } else if (t.phase === 'paused') {
      actions = '<button type="button" class="btn btn-primary pd-btn-big" data-action="run-resume">Resume →</button>' +
        '<button type="button" class="btn btn-ghost pd-btn-big" data-action="run-done">Done — enter result</button>';
    }
    root.innerHTML = runTopHtml() +
      '<div class="pd-progress"><span style="width:' + pct + '%"></span></div>' +
      '<p class="pd-run-driver"><span class="pd-dot" style="background:' + esc(drv.color) + '"></span>Driver: ' + esc(drv.name) + '</p>' +
      '<h1 class="pd-run-drill">' + esc(d.name) + '</h1>' +
      '<p class="pd-run-goal"><strong>Goal:</strong> ' + esc(d.goal) + '</p>' +
      (d.instructions ? '<p class="pd-run-how">' + esc(d.instructions) + '</p>' : '') +
      (isVideoDrill(d) ? '<p class="pd-meta">Video drill from DriveCoach: film the run, then review it after the session.</p>' : '') +
      '<div class="pd-timer' + (low ? ' low' : '') + (untimed ? ' untimed' : '') + '" id="pd-timer" role="timer" aria-label="Drill timer">' + timeText + '</div>' +
      '<p class="pd-timer-note" id="pd-timer-note">' + esc(timerNote(t)) + '</p>' +
      '<div class="pd-run-actions">' + actions + '</div>' +
      '<p class="pd-next">' + esc(nextRunText()) + '</p>' +
      '<p class="pd-meta" style="text-align:center;margin-top:10px">Score for this drill: ' + scoreText(d.scoreType, d.scoreLabel) + '</p>' +
      '<p class="sr-only" id="pd-live" aria-live="polite"></p>';
  }

  // ---------- Events ----------
  var appEl = $('#app');

  function go(view) {
    ui.view = view;
    ui.flash = '';
    ui.renameId = '';
    ui.renameDraft = '';
    render();
    window.scrollTo(0, 0);
  }
  function focusRename() {
    var el = $('#pd-rename-input');
    if (el) { el.focus(); el.select(); }
  }
  function openPlan(plan) {
    ui.plan = plan;
    go('plan');
  }
  // Save the current plan as a reusable template on Home.
  function savePlanTemplate() {
    if (!ui.plan) return;
    var items = [];
    ui.plan.items.forEach(function (it) {
      var d = findDrill(it.drillId);
      if (d) items.push({ drillId: d.id, seconds: isVideoDrill(d) ? 0 : clampInt(it.seconds, 5, 3600) });
    });
    if (!items.length) { flash('Add at least one drill before you save a template.'); render(); return; }
    // Drop the auto date suffix so saving a plan from a template updates that template.
    var name = String(ui.plan.name || '').trim().replace(/ · [A-Z][a-z]{2} \d{1,2}$/, '').slice(0, 80) || 'My template';
    var existing = state.customTemplates.filter(function (t) { return t.name.toLowerCase() === name.toLowerCase(); })[0];
    if (existing) {
      existing.items = items;
    } else {
      state.customTemplates.push({ id: 'ct-' + uid(), name: name, notes: 'Saved from your plan.', items: items, builtIn: false });
    }
    saveState();
    flash(existing ? 'Updated the template "' + name + '".' : 'Saved "' + name + '" as a template. It is on Home now.');
    render();
  }

  // Build a plan from the drills of the newest saved session, in run order.
  function repeatLastSession() {
    var last = state.sessions[0];
    if (!last) return;
    var items = [], seen = {};
    last.runs.forEach(function (r) {
      if (seen[r.drillId]) return;
      seen[r.drillId] = true;
      var d = findDrill(r.drillId);
      if (d) items.push({ drillId: d.id, seconds: isVideoDrill(d) ? 0 : d.defaultSeconds });
    });
    if (!items.length) { flash('None of the drills from the last session are in the library now.'); render(); return; }
    openPlan({ name: datedName(last.name), items: items });
  }
  function clearResultError() {
    if (ui.result) ui.result.error = '';
    var errEl = $('.pd-error');
    if (errEl) errEl.remove();
  }

  appEl.addEventListener('click', function (ev) {
    var btn = ev.target.closest('[data-action]');
    if (!btn) return;
    var action = btn.getAttribute('data-action');
    if (action === 'go') go(btn.getAttribute('data-view'));
    else if (action === 'use-template') {
      var tpl = findTemplate(btn.getAttribute('data-id'));
      if (tpl) {
        openPlan({ name: datedName(tpl.name), items: tpl.items.map(function (it) { return { drillId: it.drillId, seconds: it.seconds }; }) });
      }
    } else if (action === 'empty-plan') {
      openPlan({ name: datedName('Practice session'), items: [] });
    } else if (action === 'repeat-last') {
      repeatLastSession();
    } else if (action === 'save-template') {
      savePlanTemplate();
    } else if (action === 'remove-template') {
      var rtid = btn.getAttribute('data-id');
      var rt = state.customTemplates.filter(function (t) { return t.id === rtid; })[0];
      if (rt && window.confirm('Remove the template "' + rt.name + '"? Your sessions and drills stay.')) {
        state.customTemplates = state.customTemplates.filter(function (t) { return t.id !== rtid; });
        saveState();
        flash('Removed the template "' + rt.name + '".');
        render();
      }
    } else if (action === 'train-drill') {
      var td = findDrill(btn.getAttribute('data-id'));
      if (td) {
        openPlan({ name: datedName('Practice session'), items: [{ drillId: td.id, seconds: isVideoDrill(td) ? 0 : td.defaultSeconds }] });
      }
    } else if (action === 'add-drill-item') {
      var addId = selectedAddDrillId();
      var addD = findDrill(addId);
      if (addD && ui.plan) {
        ui.plan.items.push({ drillId: addD.id, seconds: isVideoDrill(addD) ? 0 : addD.defaultSeconds });
        ui.flash = 'Added ' + addD.name + ' to the plan.';
        render();
      }
    } else if (action === 'move-item') {
      var mi = parseInt(btn.getAttribute('data-index'), 10), mdir = parseInt(btn.getAttribute('data-dir'), 10);
      if (ui.plan && !isNaN(mi) && ui.plan.items[mi]) {
        var to = mi + mdir;
        if (to >= 0 && to < ui.plan.items.length) {
          var moved = ui.plan.items.splice(mi, 1)[0];
          ui.plan.items.splice(to, 0, moved);
          ui.flash = '';
          render();
        }
      }
    } else if (action === 'remove-item') {
      var ri = parseInt(btn.getAttribute('data-index'), 10);
      if (ui.plan && !isNaN(ri) && ui.plan.items[ri]) {
        ui.plan.items.splice(ri, 1);
        ui.flash = '';
        render();
      }
    } else if (action === 'move-plan-driver') {
      var di = parseInt(btn.getAttribute('data-index'), 10), ddir = parseInt(btn.getAttribute('data-dir'), 10);
      var dto = di + ddir;
      if (!isNaN(di) && dto >= 0 && dto < state.drivers.length) {
        var dm = state.drivers.splice(di, 1)[0];
        state.drivers.splice(dto, 0, dm);
        saveState();
        render();
      }
    } else if (action === 'resume-session') {
      if (active) {
        ui.result = null;
        go('run');
        if (active.timer.phase === 'rest') beginTicking();
      }
    } else if (action === 'start-session') {
      startSession();
    } else if (action === 'run-start') {
      startRun();
    } else if (action === 'rest-cancel') {
      cancelRest();
    } else if (action === 'toggle-rest') {
      state.settings.rest = !state.settings.rest;
      saveState();
      if (!state.settings.rest && active && active.timer.phase === 'rest') cancelRest();
      else if (ui.view === 'run') renderRun(); else render();
    } else if (action === 'run-pause') {
      pauseRun();
    } else if (action === 'run-resume') {
      resumeRun();
    } else if (action === 'run-done') {
      finishRun(false);
    } else if (action === 'run-skip') {
      skipRun();
    } else if (action === 'save-result') {
      saveResult();
    } else if (action === 'set-rating') {
      if (ui.result) {
        ui.result.score = btn.getAttribute('data-value');
        ui.result.error = '';
        Array.prototype.slice.call(document.querySelectorAll('.pd-rate-btn')).forEach(function (b) {
          b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
        });
        clearResultError();
      }
    } else if (action === 'count-step') {
      if (ui.result) {
        var delta = parseInt(btn.getAttribute('data-delta'), 10) || 0;
        var cur = parseInt(ui.result.score, 10);
        if (isNaN(cur)) cur = 0;
        var nextVal = Math.max(0, Math.min(9999, cur + delta));
        ui.result.score = String(nextVal);
        ui.result.error = '';
        var input = $('#pd-score');
        if (input) input.value = String(nextVal);
        clearResultError();
      }
    } else if (action === 'toggle-field') {
      toggleField();
    } else if (action === 'toggle-sound') {
      state.settings.sound = !state.settings.sound;
      saveState();
      if (state.settings.sound) { ensureAudio(); cueStart(); }
      if (ui.view === 'run') renderRun(); else render();
    } else if (action === 'end-session') {
      endSession();
    } else if (action === 'open-session') {
      ui.sessionId = btn.getAttribute('data-id');
      go('summary');
    } else if (action === 'print-summary' || action === 'print-plan') {
      window.print();
    } else if (action === 'export-session') {
      var sess = findSession(ui.sessionId);
      if (sess) {
        download('practice-deck-session-' + (sess.startedAt || nowIso()).slice(0, 10) + '.json', JSON.stringify({
          app: 'practicedeck', kind: 'session', version: 1, exportedAt: nowIso(), session: sess
        }, null, 2));
        flash('Session file exported.');
        render();
      }
    } else if (action === 'rename-driver') {
      var rd = state.drivers.filter(function (d) { return d.id === btn.getAttribute('data-id'); })[0];
      if (rd) {
        ui.renameId = rd.id;
        ui.renameDraft = rd.name;
        ui.flash = '';
        render();
        focusRename();
      }
    } else if (action === 'cancel-rename') {
      ui.renameId = '';
      ui.renameDraft = '';
      ui.flash = '';
      render();
    } else if (action === 'delete-session') {
      var dsId = btn.getAttribute('data-id');
      var ds = findSession(dsId);
      if (ds && window.confirm('Delete the session "' + ds.name + '"? ' + ds.runs.length + ' saved run' + plural(ds.runs.length) + ' will be removed from Progress. This cannot be undone.')) {
        var dsName = ds.name;
        state.sessions = state.sessions.filter(function (s) { return s.id !== dsId; });
        saveState();
        if (ui.sessionId === dsId) ui.sessionId = '';
        ui.view = 'home';
        flash('Deleted the session "' + dsName + '".');
        render();
        window.scrollTo(0, 0);
      }
    } else if (action === 'remove-driver') {
      var did = btn.getAttribute('data-id');
      var drv = state.drivers.filter(function (d) { return d.id === did; })[0];
      if (drv && window.confirm('Remove ' + drv.name + ' from the driver list? Past sessions keep their results.')) {
        state.drivers = state.drivers.filter(function (d) { return d.id !== did; });
        saveState();
        flash('Removed ' + drv.name + ' from the driver list.');
        render();
      }
    } else if (action === 'remove-drill') {
      var cid = btn.getAttribute('data-id');
      var cdr = state.customDrills.filter(function (d) { return d.id === cid; })[0];
      if (cdr) {
        state.customDrills = state.customDrills.filter(function (d) { return d.id !== cid; });
        saveState();
        flash('Removed ' + cdr.name + '. Past sessions keep their results.');
        render();
      }
    } else if (action === 'export-backup') {
      download('practice-deck-backup-' + nowIso().slice(0, 10) + '.json', JSON.stringify(backupObject(), null, 2));
      flash('Backup file exported. Keep it safe.');
      render();
    } else if (action === 'export-csv') {
      if (!allRuns().length) { flash('No runs to export yet. Finish a session first.'); render(); return; }
      download('practice-deck-runs-' + nowIso().slice(0, 10) + '.csv', runsCsv(), 'text/csv');
      flash('CSV file exported. Open it in Excel or Google Sheets.');
      render();
    } else if (action === 'clear-data') {
      if (window.confirm('Delete all Practice Deck data on this device? This removes drivers, custom drills and all sessions. This cannot be undone.')) {
        state = freshState();
        active = null;
        saveState();
        saveActive();
        go('home');
      }
    }
  });

  appEl.addEventListener('submit', function (ev) {
    var form = ev.target.closest('form[data-form]');
    if (!form) return;
    ev.preventDefault();
    var kind = form.getAttribute('data-form');
    if (kind === 'add-driver') {
      var name = cleanDriverName($('#pd-driver-name', form).value);
      if (!name) { flash('Type a first name first.'); render(); return; }
      if (driverNameTaken(name)) { flash(name + ' is already on the driver list.'); render(); return; }
      if (state.drivers.length >= 12) { flash('The driver list is full (12 drivers). Remove one first.'); render(); return; }
      state.drivers.push({ id: uid(), name: name, color: nextDriverColor() });
      saveState();
      ui.flash = 'Added ' + name + ' to the driver list.';
      render();
    } else if (kind === 'rename-driver') {
      var input = $('#pd-rename-input', form);
      var err = renameDriver(form.getAttribute('data-id'), input ? input.value : '');
      if (err) {
        ui.renameDraft = input ? input.value : '';
        flash(err);
        render();
        focusRename();
        return;
      }
      ui.renameId = '';
      ui.renameDraft = '';
      render();
    } else if (kind === 'add-drill') {
      var fd = new FormData(form);
      var dName = String(fd.get('name') || '').trim();
      var dGoal = String(fd.get('goal') || '').trim();
      var dLabel = String(fd.get('scoreLabel') || '').trim();
      var dCat = String(fd.get('category') || 'Other');
      if (!dName || !dGoal || !dLabel) { flash('Fill in the drill name, goal and score label.'); render(); return; }
      var video = dCat === 'Video drills';
      state.customDrills.push({
        id: 'c-' + uid(), name: dName.slice(0, 80), category: dCat, goal: dGoal.slice(0, 200),
        instructions: String(fd.get('instructions') || '').trim().slice(0, 400),
        defaultSeconds: video ? 0 : clampInt(fd.get('seconds'), 5, 3600),
        scoreType: video ? 'rating' : (fd.get('scoreType') === 'rating' ? 'rating' : 'count'),
        scoreLabel: dLabel.slice(0, 40), builtIn: false
      });
      saveState();
      ui.flash = 'Added ' + dName.slice(0, 80) + ' to your drills.';
      render();
    }
  });

  appEl.addEventListener('input', function (ev) {
    var t = ev.target;
    if (t.id === 'pd-plan-name' && ui.plan) ui.plan.name = t.value;
    else if (t.id === 'pd-rename-input') ui.renameDraft = t.value;
    else if (t.id === 'pd-score' && ui.result) { ui.result.score = t.value; ui.result.error = ''; }
    else if (t.id === 'pd-note' && ui.result) ui.result.note = t.value;
    else if (t.id === 'pd-video' && ui.result) ui.result.videoFile = t.value;
    else if (t.id === 'pd-session-notes') {
      var sess = findSession(ui.sessionId);
      if (sess) { sess.notes = t.value.slice(0, 1000); saveState(); }
    }
  });

  appEl.addEventListener('change', function (ev) {
    var t = ev.target;
    if (t.getAttribute && t.getAttribute('data-field') === 'item-seconds' && ui.plan) {
      var idx = parseInt(t.getAttribute('data-index'), 10);
      if (!isNaN(idx) && ui.plan.items[idx]) {
        ui.plan.items[idx].seconds = clampInt(t.value, 5, 3600);
        t.value = ui.plan.items[idx].seconds;
        var sum = $('#pd-plan-summary');
        if (sum) sum.innerHTML = planSummaryHtml();
      }
      return;
    }
    if (t.id === 'pd-prog-driver') { ui.progress.driverId = t.value; ui.progress.drillId = ''; render(); return; }
    if (t.id === 'pd-prog-drill') { ui.progress.drillId = t.value; render(); return; }
    if (t.id === 'pd-cmp-a') { ui.compare.a = t.value; render(); return; }
    if (t.id === 'pd-cmp-b') { ui.compare.b = t.value; render(); return; }
    if (t.id === 'pd-cmp-drill') { ui.compare.drillId = t.value; render(); return; }
    if (t.id === 'pd-set-sound') {
      state.settings.sound = t.checked;
      saveState();
    } else if (t.id === 'pd-set-vibrate') {
      state.settings.vibrate = t.checked;
      saveState();
      if (t.checked) buzzEnd();
    } else if (t.id === 'pd-set-awake') {
      state.settings.keepAwake = t.checked;
      saveState();
    } else if (t.id === 'pd-set-rest') {
      state.settings.rest = t.checked;
      saveState();
    } else if (t.id === 'pd-set-rest-sec') {
      state.settings.restSeconds = clampInt(t.value, 5, 600);
      t.value = state.settings.restSeconds;
      saveState();
    } else if (t.id === 'pd-import') {
      var file = t.files && t.files[0];
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function () {
        try {
          var next = parseBackup(String(reader.result));
          if (window.confirm('Replace all Practice Deck data on this device with this backup?')) {
            state = next;
            active = null;
            saveState();
            saveActive();
            ui.view = 'home';
            ui.flash = 'Backup imported.';
            render();
            window.scrollTo(0, 0);
          }
        } catch (e) {
          flash('That file is not a valid Practice Deck backup.');
          render();
        }
      };
      reader.readAsText(file);
      t.value = '';
    }
  });

  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'visible' && active && ui.view === 'run' && (active.timer.phase === 'running' || active.timer.phase === 'rest')) {
      wakeRequest();
      tick();
    }
  });

  // ---------- Start ----------
  render();

  // Offline support: caches the app files after the first visit.
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('/sw.js').catch(function () {});
    });
  }
})();
