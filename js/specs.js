/* Class-specialization engine (Page 2). Pure logic, no presentation: turns the selected classes / subclasses / levels
 * into display groups using data/specializations/*.js (schema: data/specializations/FORMAT-SPECS.md). */
(function () {
  "use strict";
  var rules = DS.rules;

  function scaleAt(m, level) {
    if (m === undefined || m === null) return null;
    if (typeof m !== "object") return m;
    var best = null, bk = -1;
    for (var k in m) { var n = Number(k); if (n <= level && n > bk) { bk = n; best = m[k]; } }
    return best;
  }
  function allowedSource(code) {
    var a = window.DS_CONFIG && window.DS_CONFIG.allowedBooks;
    return !a || a.indexOf(code) !== -1;
  }
  function pickOptions(opts) {
    var seen = {}, out = [];
    (opts || []).forEach(function (o) {
      if (!allowedSource(o.s) || seen[o.n]) return;
      seen[o.n] = true; out.push(o.n);
    });
    return out;
  }

  /* Items unlocked for one column: [{item, tag}] */
  function unlockedItems(col) {
    var spec = (window.DS_SPECS || {})[col.cls], out = [];
    if (!spec || !col.level) return out;
    (spec["class"] || []).forEach(function (it) { if (it.level <= col.level) out.push({ item: it, tag: col.cls }); });
    var sub = col.sub ? rules.getSubclass(col.cls, col.sub) : null;
    if (sub && sub.grantLevel <= col.level) {
      ((spec.subclasses || {})[col.sub] || []).forEach(function (it) { if (it.level <= col.level) out.push({ item: it, tag: col.sub }); });
    }
    return out;
  }

  function trackerRow(it, level) {
    var cap = it.capacity, row = { label: it.label, rest: it.rest || "", die: it.die ? scaleAt(it.die, level) : null };
    if (cap === "level") { row.type = "circles"; row.count = Math.min(20, level); return row; }
    if (typeof cap === "number") { row.type = "circles"; row.count = cap; return row; }
    if (cap && cap.mod) { row.type = "circles"; row.count = 5; row.note = cap.mod + " mod"; return row; }
    if (cap && cap.pb) { row.type = "circles"; row.count = 6; row.note = "PB"; return row; }
    if (cap && cap.per !== undefined) { row.type = "field"; row.total = cap.per * level + (cap.plus || 0); return row; }
    var v = scaleAt(cap, level);
    if (typeof v === "string") { row.type = "text"; row.text = v === "unlimited" ? "Unlimited" : v; return row; }
    row.type = "circles"; row.count = v || 0;
    return row;
  }

  /* Build the groups for a state: [{type, title, tag?, ...}] in a stable reading order. */
  function build(state) {
    var styleGroup = null, checklists = [], lines = [], values = [], trackers = [];
    state.cols.forEach(function (col) {
      if (!col.cls || !col.level) return;
      unlockedItems(col).forEach(function (u) {
        var it = u.item, lvl = col.level;
        if (it.kind === "style") {
          var picks = scaleAt(it.picks, lvl) || 0, opts = it.options;
          if (!styleGroup) styleGroup = { type: "style", title: "FIGHTING STYLE", picks: 0, opts: [] };
          styleGroup.picks += picks; styleGroup.opts = styleGroup.opts.concat(opts);
        } else if (it.kind === "checklist") {
          var o = pickOptions(it.options);
          if (o.length) checklists.push({ type: "checklist", title: it.label, tag: u.tag, picks: scaleAt(it.picks, lvl) || 1, options: o });
        } else if (it.kind === "lines") {
          var n = scaleAt(it.count, lvl) || 0;
          if (n > 0) lines.push({ type: "lines", title: it.label, tag: u.tag, count: n });
        } else if (it.kind === "value") {
          var v = scaleAt(it.values, lvl);
          if (v !== null && v !== "") values.push({ label: it.label, value: String(v), tag: u.tag });
        } else if (it.kind === "tracker") {
          var r = trackerRow(it, lvl);
          r.tag = u.tag; trackers.push(r);
        }
      });
    });
    var groups = [];
    if (styleGroup) {
      styleGroup.options = pickOptions(styleGroup.opts);
      delete styleGroup.opts;
      if (styleGroup.options.length && styleGroup.picks > 0) groups.push(styleGroup);
    }
    groups = groups.concat(checklists, lines);
    if (trackers.length) groups.push({ type: "trackers", title: "RESOURCES", rows: trackers });
    if (values.length) groups.push({ type: "values", title: "CLASS VALUES", rows: values });
    return groups;
  }

  /* Number of fillable marks a group must render (used by tests): circles for options, lines for write-ins. */
  function expectedMarks(g) {
    if (g.type === "style" || g.type === "checklist") return { circles: g.options.length, lines: 0 };
    if (g.type === "lines") return { circles: 0, lines: g.count };
    if (g.type === "trackers") {
      var c = 0, f = 0;
      g.rows.forEach(function (r) { if (r.type === "circles") c += r.count; if (r.type === "field") f++; });
      return { circles: c, lines: f };
    }
    return { circles: 0, lines: 0 };
  }

  window.DS = window.DS || {};
  window.DS.specs = { build: build, expectedMarks: expectedMarks, unlockedItems: unlockedItems, scaleAt: scaleAt };
})();
