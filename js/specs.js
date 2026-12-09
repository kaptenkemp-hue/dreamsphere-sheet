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

  /* One tracker row. Large pools (more than POOL_CIRCLES) become a "current / max" write-in field instead of dozens of circles.
   * `note` (optional, text or scale map) is a compact formula/die label shown after the marks; `cat:"pool"` files the row under RESOURCE POOLS. */
  var POOL_CIRCLES = 12;
  function trackerRow(it, level) {
    var cap = it.capacity, row = { label: it.label, rest: scaleAt(it.rest, level) || "", die: it.die ? scaleAt(it.die, level) : null }, extra = it.note !== undefined ? scaleAt(it.note, level) : null;
    function done(r) { if (extra) r.note = r.note ? r.note + " · " + extra : String(extra); return r; }
    function circles(n) {
      if (n > POOL_CIRCLES) { row.type = "field"; row.total = String(n); return done(row); }
      row.type = "circles"; row.count = n; return done(row);
    }
    if (cap === "level") return circles(Math.min(20, level));
    if (typeof cap === "number") return circles(cap);
    // ability-dependent capacity: the sheet cannot know the modifier, so it is a manual current / max field with the formula as the max
    if (cap && cap.mod) {
      var mu = cap.mult || 1, f = (cap.plus ? cap.plus + " + " : "") + (mu > 1 ? mu + " × " : "") + cap.mod + " mod" + (cap.min ? " (min " + cap.min + ")" : "");
      row.type = "field"; row.total = f; return done(row);
    }
    // proficiency bonus depends on total character level, which the sheet never assumes (standard multiclass and gestalt differ): manual current / max field
    if (cap && cap.pb) { row.type = "field"; row.total = "PB"; return done(row); }
    if (cap && cap.per !== undefined) { row.type = "field"; row.total = String(cap.per * level + (cap.plus || 0)) + (cap.addMod ? " + " + cap.addMod : ""); return done(row); }
    var v = scaleAt(cap, level);
    if (typeof v === "string") { row.type = "text"; row.text = v === "unlimited" ? "Unlimited" : v; return done(row); }
    return circles(v || 0);
  }
  /* RECORD row: N blank write-in fields for values that change in play (Portent rolls, Arcane Ward HP, ...) */
  function recordRow(it, level) {
    var n = scaleAt(it.count, level) || 1;
    var row = { label: it.label, rest: scaleAt(it.rest, level) || "", die: null, type: "fields", count: n, w: it.w || 1 };
    var extra = it.note !== undefined ? scaleAt(it.note, level) : null;
    if (extra) row.note = String(extra);
    return row;
  }
  var TRK_TITLES = { use: "ABILITY USES", pool: "RESOURCE POOLS", dice: "DICE POOLS", rec: "RECORD" };

  /* Build the consolidated groups for a state: [{type, key, title, ...}] in a stable reading order.
   * Categories shared between classes are merged: fighting styles (one list, picks summed), write-in lines and option
   * checklists with the same label or `category` (counts/picks summed, options united), so e.g. Bard + Rogue share one
   * EXPERTISE group. Trackers and values stay one row per source. */
  /* ownership: which class (and whether its base class or its subclass) granted a group's content, for the class-grouped layout */
  function own(g, u) { (g.owners = g.owners || []).push({ cls: u.cls, sub: u.tag !== u.cls, tag: u.tag }); }
  function ownerOf(owners) {
    var cls = {}, n = 0, rank = 1, subName = "";
    owners.forEach(function (o) { if (!cls[o.cls]) { cls[o.cls] = 1; n++; } if (!o.sub) rank = 0; if (o.sub && !subName) subName = o.tag; });
    return { owner: n > 1 ? "~shared" : owners[0].cls, rank: rank, ownerSub: subName };
  }

  function build(state, opts) {
    opts = opts || {};
    var style = null, checklists = {}, lines = {}, order = [], values = [], trackers = [];
    state.cols.forEach(function (col) {
      if (!col.cls || !col.level) return;
      rules.columnModel(col).specializations.forEach(function (u) {
        var it = u.item, lvl = col.level, cat = norm(it.category || it.label || "");
        if (it.kind === "style") {
          var picks = scaleAt(it.picks, lvl) || 0;
          if (!style) { style = { type: "style", key: "style", title: "FIGHTING STYLE", picks: 0, srcs: [], elig: {}, opts: [] }; order.push(style); }
          style.picks += picks; style.opts = style.opts.concat(it.options); own(style, u);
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
          g.picks += scaleAt(it.picks, lvl) || 1; g.opts = g.opts.concat(o.map(function (n) { return { n: n, s: "PHB" }; })); addTag(g.tags, u.tag); own(g, u);
        } else if (it.kind === "lines") {
          var n = scaleAt(it.count, lvl) || 0;
          if (n <= 0) return;
          var lk = "lines:" + cat, l = lines[lk];
          if (!l) { l = lines[lk] = { type: "lines", key: lk, title: it.category || it.label, tags: [], count: 0, parts: [] }; order.push(l); }
          l.count += n; addTag(l.tags, u.tag); l.parts.push({ src: norm(u.tag), n: n }); own(l, u);
        } else if (it.kind === "value") {
          var v = scaleAt(it.values, lvl);
          if (v !== null && v !== "") values.push({ key: "val:" + norm(it.label) + ":" + norm(u.tag), label: it.label, value: String(v), tag: u.tag });
        } else if (it.kind === "usetrack") {
          // manual option-resource rows: a write-in name plus tick circles. For manually chosen options (invocations, a fighting style) whose
          // own limited uses the sheet cannot know about: nothing is assumed to be selected, the player names it and marks the uses.
          var nr = scaleAt(it.rows, lvl) || 1;
          for (var ui = 0; ui < nr; ui++) trackers.push({ type: "named", label: it.label, count: it.marks || 3, note: it.note ? String(scaleAt(it.note, lvl)) : "", rest: "", die: null,
            tag: u.tag, cls: u.cls, sub: u.tag !== u.cls, key: "trk:" + norm(it.label) + ":" + norm(u.tag) + ":" + ui, cat: "use" });
        } else if (it.kind === "tracker" || it.kind === "record") {
          var r = it.kind === "record" ? recordRow(it, lvl) : trackerRow(it, lvl);
          r.tag = u.tag; r.cls = u.cls; r.sub = u.tag !== u.cls; r.key = "trk:" + norm(it.label) + ":" + norm(u.tag);
          r.cat = it.kind === "record" ? "rec" : r.die ? "dice" : (it.cat === "pool" || (r.type === "field" && it.cat !== "use")) ? "pool" : "use";
          trackers.push(r);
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
      trackers.forEach(function (r) { if (r.type !== "named" && seenLabel[r.label] > 1) r.label = r.label + " · " + r.tag; });
      if (opts.merge) {   // compact variant: one RESOURCES heading instead of up to four (row keys, and so manual entries, are unchanged)
        var order = { use: 0, pool: 1, dice: 2, rec: 3 }, all = trackers.map(function (r, i) { return [r, i]; }).sort(function (a, b) { return order[a[0].cat] - order[b[0].cat] || a[1] - b[1]; }).map(function (x) { return x[0]; });
        groups.push({ type: "trackers", key: "trackers:all", cat: "all", title: "RESOURCES", rows: all });
      } else ["use", "pool", "dice", "rec"].forEach(function (c) {
        var rows = trackers.filter(function (r) { return r.cat === c; });
        if (rows.length) groups.push({ type: "trackers", key: "trackers:" + c, cat: c, title: TRK_TITLES[c], rows: rows });
      });
    }
    if (values.length) groups.push({ type: "values", key: "values", title: "CLASS VALUES", rows: values });
    if (opts.byClass) return classGroups(groups, trackers, state);
    return groups;
  }

  /* Class-grouped variant: every selection group and tracker belongs to the class (or shared pool) that granted it, in the reading order
   * base class selections, base class trackers, subclass selections, subclass trackers. Trackers are split per class and level of source and
   * carry no heading of their own (the class block names them). Consolidated groups that several classes feed (Fighting Style) are shared. */
  function classGroups(groups, trackers, state) {
    var out = [], pos = 0, colOf = {};
    state.cols.forEach(function (c, i) { if (c.cls && colOf[c.cls] === undefined) colOf[c.cls] = i; });
    groups.forEach(function (g) {
      if (g.type === "trackers") return;
      var o = g.owners ? ownerOf(g.owners) : { owner: "~shared", rank: 0, ownerSub: "" };
      g.owner = o.owner; g.rank = o.rank; g.ownerSub = o.ownerSub; g.pos = pos++; g.colIdx = o.owner === "~shared" ? -1 : colOf[o.owner]; out.push(g);
    });
    var tg = {};
    trackers.forEach(function (r) {
      var k = r.cls + "|" + (r.sub ? 1 : 0);
      if (!tg[k]) { tg[k] = { type: "trackers", key: "trackers:" + norm(r.cls) + ":" + (r.sub ? "sub" : "base"), title: "RESOURCES", cont: true, rows: [], owner: r.cls, rank: r.sub ? 1 : 0, ownerSub: r.sub ? r.tag : "", pos: pos++, colIdx: colOf[r.cls] }; out.push(tg[k]); }
      tg[k].rows.push(r);
    });
    return out;
  }

  /* Fillable marks a group must render (used by tests): circles for options/trackers, lines for write-ins/fields. */
  function expectedMarks(g) {
    if (g.type === "style" || g.type === "checklist") return { circles: g.options.length, lines: 0 };
    if (g.type === "lines") return { circles: 0, lines: g.count };
    if (g.type === "trackers") {
      var c = 0, f = 0;
      g.rows.forEach(function (r) { if (r.type === "circles") c += r.count; if (r.type === "field") f++; if (r.type === "fields") f += r.count; if (r.type === "named") { c += r.count; f++; } });
      return { circles: c, lines: f };
    }
    return { circles: 0, lines: 0 };
  }

  window.DS = window.DS || {};
  window.DS.specs = { build: build, expectedMarks: expectedMarks, scaleAt: scaleAt };
})();
