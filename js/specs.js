/* Page 2 specialization aggregation. Pure logic, no presentation.
 * Source of truth: the same class / subclass definitions Page 1 uses (data/classes/*.js, via DS.rules.columnModel):
 * each definition carries its `features` (Page 1) and its `specializations` (Page 2), both gated by the same `level`.
 * This module only consolidates what the selected columns unlocked into display groups with stable keys, so that
 * hand-written entries survive level changes (see DS.entries in js/app.js). */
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
  function norm(s) { return String(s).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }
  function addTag(list, t) { if (t && list.indexOf(t) === -1) list.push(t); }

  var ABBR = { Artificer: "Art", Barbarian: "Bbn", Bard: "Brd", Cleric: "Clr", Druid: "Drd", Fighter: "Ftr", Monk: "Mnk", Paladin: "Pal",
    Ranger: "Rgr", Rogue: "Rog", Sorcerer: "Sor", Warlock: "Wlk", Wizard: "Wiz" };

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

  /* Build the consolidated groups for a state: [{type, key, title, ...}] in a stable reading order.
   * Categories shared between classes are merged: fighting styles (one list, picks summed), write-in lines and option
   * checklists with the same label or `category` (counts/picks summed, options united), so e.g. Bard + Rogue share one
   * EXPERTISE group. Trackers and values stay one row per source. */
  function build(state) {
    var style = null, checklists = {}, lines = {}, order = [], values = [], trackers = [];
    state.cols.forEach(function (col) {
      if (!col.cls || !col.level) return;
      rules.columnModel(col).specializations.forEach(function (u) {
        var it = u.item, lvl = col.level, cat = norm(it.category || it.label || "");
        if (it.kind === "style") {
          var picks = scaleAt(it.picks, lvl) || 0;
          if (!style) { style = { type: "style", key: "style", title: "FIGHTING STYLE", picks: 0, srcs: [], elig: {}, opts: [] }; order.push(style); }
          style.picks += picks; style.opts = style.opts.concat(it.options);
          var sr = null;
          style.srcs.forEach(function (x) { if (x.cls === u.cls) sr = x; });
          if (!sr) { sr = { cls: u.cls, abbr: ABBR[u.cls] || u.cls.slice(0, 3), picks: 0 }; style.srcs.push(sr); }
          sr.picks += picks;
          pickOptions(it.options).forEach(function (n) { (style.elig[n] = style.elig[n] || []); if (style.elig[n].indexOf(sr.abbr) === -1) style.elig[n].push(sr.abbr); });
        } else if (it.kind === "checklist") {
          var o = pickOptions(it.options);
          if (!o.length) return;
          var ck = "check:" + cat, g = checklists[ck];
          if (!g) { g = checklists[ck] = { type: "checklist", key: ck, title: it.category || it.label, tags: [], picks: 0, opts: [] }; order.push(g); }
          g.picks += scaleAt(it.picks, lvl) || 1; g.opts = g.opts.concat(o.map(function (n) { return { n: n, s: "PHB" }; })); addTag(g.tags, u.tag);
        } else if (it.kind === "lines") {
          var n = scaleAt(it.count, lvl) || 0;
          if (n <= 0) return;
          var lk = "lines:" + cat, l = lines[lk];
          if (!l) { l = lines[lk] = { type: "lines", key: lk, title: it.category || it.label, tags: [], count: 0, parts: [] }; order.push(l); }
          l.count += n; addTag(l.tags, u.tag); l.parts.push({ src: norm(u.tag), n: n });
        } else if (it.kind === "value") {
          var v = scaleAt(it.values, lvl);
          if (v !== null && v !== "") values.push({ key: "val:" + norm(it.label) + ":" + norm(u.tag), label: it.label, value: String(v), tag: u.tag });
        } else if (it.kind === "tracker") {
          var r = trackerRow(it, lvl);
          r.tag = u.tag; r.key = "trk:" + norm(it.label) + ":" + norm(u.tag); trackers.push(r);
        }
      });
    });
    var groups = [];
    order.forEach(function (g) {
      if (g.type === "style") {
        g.options = pickOptions(g.opts); delete g.opts;
        // eligibility is shown only when classes with different lists share the group
        g.multi = g.srcs.length > 1;
        g.suffix = {};
        if (g.multi) g.options.forEach(function (n) { g.suffix[n] = g.elig[n].join(" "); });
        g.tag = g.multi ? "choose " + g.picks + " (" + g.srcs.map(function (x) { return x.abbr + " " + x.picks; }).join(", ") + ")" : "choose " + g.picks;
        if (g.options.length && g.picks > 0) groups.push(g);
      } else if (g.type === "checklist") {
        var seen = {}; g.options = g.opts.map(function (x) { return x.n; }).filter(function (n) { return seen[n] ? false : (seen[n] = true); });
        delete g.opts; g.tag = g.tags.join(" + "); groups.push(g);
      } else {
        g.tag = g.tags.join(" + ");
        // each write-in line belongs to the class/subclass that granted it, so its text stays with that class
        g.lineKeys = [];
        g.parts.forEach(function (pt) { for (var j = 0; j < pt.n; j++) g.lineKeys.push(g.key + ":" + pt.src + ":" + j); });
        groups.push(g);
      }
    });
    if (trackers.length) {
      var seenLabel = {};
      trackers.forEach(function (r) { seenLabel[r.label] = (seenLabel[r.label] || 0) + 1; });
      trackers.forEach(function (r) { if (seenLabel[r.label] > 1) r.label = r.label + " · " + r.tag; });
      groups.push({ type: "trackers", key: "trackers", title: "RESOURCES", rows: trackers });
    }
    if (values.length) groups.push({ type: "values", key: "values", title: "CLASS VALUES", rows: values });
    return groups;
  }

  /* Fillable marks a group must render (used by tests): circles for options/trackers, lines for write-ins/fields. */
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
  window.DS.specs = { build: build, expectedMarks: expectedMarks, scaleAt: scaleAt };
})();
