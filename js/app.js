/* Configuration UI: nine dropdowns (3 x Class / Subclass / Class Level) driving the Page 1 preview. */
(function () {
  "use strict";
  var rules = DS.rules;
  var state = { cols: [0, 1, 2].map(function () { return { cls: "", sub: "", level: 0, optional: [] }; }), pick: null };   // pick: companions chosen for Page 5 when more than three qualify
  var els = [];   // per column: {cls, sub, level}
  var svg, svg2, svg3, svg4, svg5, activePage = 1;

  function opt(value, label, extra) {
    var o = document.createElement("option");
    o.value = value; o.textContent = label;
    if (extra && extra.disabled) o.disabled = true;
    return o;
  }

  function fillClass(i) {
    var sel = els[i].cls, cur = state.cols[i].cls;
    sel.innerHTML = "";
    sel.appendChild(opt("", "Class…"));
    var taken = state.cols.map(function (c, j) { return j !== i ? c.cls : ""; });
    rules.classNames().forEach(function (n) {
      sel.appendChild(opt(n, n, { disabled: taken.indexOf(n) !== -1 }));
    });
    sel.value = cur;
  }

  function fillSub(i) {
    var col = state.cols[i], sel = els[i].sub;
    sel.innerHTML = "";
    var subs = col.cls ? rules.subclassesFor(col.cls) : [];
    var need = col.cls ? rules.classGrantLevel(col.cls) : 0;
    if (!col.cls) { sel.appendChild(opt("", "Subclass")); sel.disabled = true; return; }
    if (!col.level) { sel.appendChild(opt("", "Choose a level first")); sel.disabled = true; return; }
    var unlocked = subs.filter(function (s) { return s.grantLevel <= col.level; });
    if (!unlocked.length) {
      sel.appendChild(opt("", "Unlocks at level " + need));
      sel.disabled = true;
      return;
    }
    sel.disabled = false;
    sel.appendChild(opt("", "Subclass…"));
    subs.forEach(function (s) {
      var locked = s.grantLevel > col.level;
      sel.appendChild(opt(s.name, s.name + (locked ? " (level " + s.grantLevel + ")" : ""), { disabled: locked }));
    });
    sel.value = col.sub;
  }

  function fillLevel(i) {
    var col = state.cols[i], sel = els[i].level;
    sel.innerHTML = "";
    sel.appendChild(opt("", "Level"));
    for (var l = 1; l <= 20; l++) sel.appendChild(opt(String(l), String(l)));
    sel.disabled = !col.cls;
    sel.value = col.level ? String(col.level) : "";
  }

  function renderOptional() {
    var host = document.getElementById("optional-body"), any = false;
    host.innerHTML = "";
    state.cols.forEach(function (col, i) {
      if (!col.cls) return;
      var groups = rules.optionalGroups(col.cls, col.sub, col.level);
      col.optional = col.optional.filter(function (id) { return groups.some(function (g) { return g.group === id; }); });
      if (!groups.length) return;
      any = true;
      var fs = document.createElement("fieldset");
      var lg = document.createElement("legend");
      lg.textContent = col.cls;
      fs.appendChild(lg);
      // logical groups: Tasha's optional class features, and companion / creature selections (nothing is added to Page 5 unless ticked)
      var sections = [["Tasha's optional class features", function (g) { return !/^comp-/.test(g.group); }], ["Companions, familiars, mounts & creatures (Page 5)", function (g) { return /^comp-/.test(g.group); }]];
      sections.forEach(function (sec) {
        var part = groups.filter(sec[1]); if (!part.length) return;
        var h = document.createElement("div"); h.className = "opt-group"; h.textContent = sec[0]; fs.appendChild(h);
        part.forEach(function (g) {
          var lab = document.createElement("label");
          var cb = document.createElement("input");
          cb.type = "checkbox";
          cb.checked = col.optional.indexOf(g.group) !== -1;
          cb.addEventListener("change", function () {
            var k = col.optional.indexOf(g.group);
            if (cb.checked && k === -1) col.optional.push(g.group);
            if (!cb.checked && k !== -1) col.optional.splice(k, 1);
            update();
          });
          lab.appendChild(cb);
          var names = g.features.map(function (f) { return f.name; }).join(" / ");
          var rep = [];
          g.features.forEach(function (f) { rep = rep.concat(f.replaces || []); });
          lab.appendChild(document.createTextNode(" " + names + (rep.length ? " (replaces " + rep.join(", ") + ")" : "")));
          fs.appendChild(lab);
        });
      });
      host.appendChild(fs);
    });
    document.getElementById("optional").hidden = !any;
  }

  /* Page 5 companions: when more than three qualify, the player chooses which three are printed (nothing is dropped silently:
   * the choice is listed here and any companion left out is named on the printed sheet) */
  function renderCompanions() {
    var host = document.getElementById("companions-body"), box = document.getElementById("companions");
    if (!host || !box) return;
    var sel = rules.chosenCompanions(state.cols, state.pick);
    host.innerHTML = "";
    box.hidden = sel.qualifying.length <= 3;
    if (box.hidden) return;
    var note = document.createElement("p"); note.className = "hint";
    note.textContent = sel.qualifying.length + " companions qualify but Page 5 has room for three. Tick the three to print; the others are named at the foot of the page.";
    host.appendChild(note);
    var shownIds = sel.shown.map(function (c) { return c.id; });
    sel.qualifying.forEach(function (c) {
      var lab = document.createElement("label"), cb = document.createElement("input");
      cb.type = "checkbox"; cb.checked = shownIds.indexOf(c.id) !== -1; cb.disabled = !cb.checked && shownIds.length >= 3;
      cb.addEventListener("change", function () {
        var ids = sel.qualifying.filter(function (q) { var el = document.getElementById("comp-" + q.id.replace(/[^\w-]/g, "_")); return el && el.checked; }).map(function (q) { return q.id; });
        state.pick = ids; update();
      });
      cb.id = "comp-" + c.id.replace(/[^\w-]/g, "_");
      lab.appendChild(cb); lab.appendChild(document.createTextNode(" " + c.def.name.charAt(0) + c.def.name.slice(1).toLowerCase() + (c.def.manual ? "" : " (" + c.cls + " " + c.level + ")")));
      host.appendChild(lab);
    });
  }

  function update() {
    state.cols.forEach(function (c, i) { fillClass(i); fillSub(i); fillLevel(i); });
    renderOptional();
    DS.sheet.render(svg, state);
    if (svg2) DS.sheet2.render(svg2, state);
    if (svg3) DS.sheet3.render(svg3, state);
    if (svg4) DS.sheet4.render(svg4, state);
    renderCompanions();
    if (svg5) DS.sheet5.render(svg5, state);
    saveHash();
    syncPrint();
  }

  function onClass(i, v) {
    var col = state.cols[i];
    if (col.cls === v) return;
    col.cls = v; col.sub = ""; col.optional = [];
    if (!v) col.level = 0; else if (!col.level) col.level = 1;
    update();
  }
  function onLevel(i, v) {
    var col = state.cols[i];
    col.level = v ? Number(v) : 0;
    if (col.sub) {
      var s = rules.getSubclass(col.cls, col.sub);
      if (!s || s.grantLevel > col.level) col.sub = "";
    }
    update();
  }
  function onSub(i, v) {
    var col = state.cols[i];
    var s = v ? rules.getSubclass(col.cls, v) : null;
    col.sub = s && s.grantLevel <= col.level ? v : "";
    update();
  }

  /* Shareable link: #c=Bard.3.4.College of Eloquence;... kept short and human readable. */
  function hashString() {
    var parts = state.cols.map(function (c) {
      return c.cls ? [c.cls, c.level, encodeURIComponent(c.sub), c.optional.map(encodeURIComponent).join("+")].join("|") : "";
    });
    if (state.pick && state.pick.length && parts.some(Boolean)) parts.push("p=" + state.pick.map(encodeURIComponent).join("+"));
    return parts.some(Boolean) ? "#" + parts.join(";") : "";
  }
  function saveHash() {
    var h = hashString();
    if (location.hash !== h) history.replaceState(null, "", location.pathname + location.search + h);
  }
  function loadHash(str) {   // str: a link fragment (tests); by default the page's own
    var h = (str === undefined ? location.hash : str).replace(/^#/, "");
    if (!h) return;
    var pk = /(?:^|;)p=([^;]*)/.exec(h); if (pk) state.pick = pk[1].split("+").map(decodeURIComponent).filter(Boolean);
    h.split(";").slice(0, 3).forEach(function (p, i) {
      var f = p.split("|");
      if (!f[0] || !rules.getClass(f[0])) return;
      var taken = state.cols.some(function (c, j) { return j !== i && c.cls === f[0]; });
      if (taken) return;
      var lvl = Math.max(1, Math.min(20, parseInt(f[1], 10) || 1));
      var sub = f[2] ? decodeURIComponent(f[2]) : "";
      var s = sub ? rules.getSubclass(f[0], sub) : null;
      var groups = rules.optionalGroups(f[0], sub, lvl).map(function (g) { return g.group; });
      var opts = f[3] ? f[3].split("+").map(decodeURIComponent).filter(function (g) { return groups.indexOf(g) !== -1; }) : [];
      state.cols[i] = { cls: f[0], level: lvl, sub: s && s.grantLevel <= lvl ? sub : "", optional: opts };
    });
  }

  /* ---- page tabs and printing (Page 1 behaviour unchanged: it still prints as one US Letter page) ---- */
  var PAGE_IDS = { 1: "sheet", 2: "sheet2", 3: "sheet3", 4: "sheet4", 5: "sheet5" };
  function setPage(n) {
    activePage = n;
    [1, 2, 3, 4, 5].forEach(function (i) {
      document.getElementById(PAGE_IDS[i]).classList.toggle("page-hidden", i !== n);
      var t = document.getElementById("tab" + i);
      t.setAttribute("aria-selected", i === n ? "true" : "false");
      t.tabIndex = i === n ? 0 : -1;
    });
  }
  function initTabs() {
    [1, 2, 3, 4, 5].forEach(function (i) {
      document.getElementById("tab" + i).addEventListener("click", function () { setPage(i); });
    });
    setPage(activePage);
  }

  /* What prints: the complete four-page sheet, whether or not a class is selected (a player may prefer to fill everything in by hand, and
   * every page is useful when blank). The page list is kept as data so a page can be added or conditioned later. */
  var PAGES = [{ n: 1, filled: always }, { n: 2, filled: always }, { n: 3, filled: always }, { n: 4, filled: always }, { n: 5, filled: always }];
  function always() { return true; }
  var forcedPages = null;   // preview modes (?sheet=...) pin the printed pages
  function printablePages() {
    var l = PAGES.filter(function (p) { return p.filled(); }).map(function (p) { return p.n; });
    return l;
  }
  function syncPrint() {
    document.documentElement.setAttribute("data-print-pages", (forcedPages || printablePages()).join(" "));
  }

  /* Preview helper (?fill=1): fills sample entries so a rendered/printed preview shows typed text and ticks. */
  var SAMPLES = ["Agonizing Blast", "Devil's Sight", "Mask of Many Faces", "Fire Bolt", "Insight", "Stealth", "Arcana", "Giant Killer"];
  function fillDemo() {
    DS.name.set("Aldric Stormwind");
    DS.specs.build(state).forEach(function (g) {
      var i;
      if (g.type === "lines") for (i = 0; i < Math.ceil(g.count * 0.6); i++) DS.entries.set(g.lineKeys[i], SAMPLES[i % SAMPLES.length]);
      else if (g.type === "style" || g.type === "checklist") DS.entries.set(g.key + ":" + g.options[0], "1");
      else if (g.type === "trackers") g.rows.forEach(function (r) { if (r.type === "circles") for (i = 0; i < Math.min(2, r.count); i++) DS.entries.set(r.key + ":" + i, "1"); else if (r.type === "field") DS.entries.set(r.key + ":field", String(Math.round(r.total * 0.6))); });
    });
  }

  function init() {
    var sm = /[?&]sheet(?:=([12345]|all))?(?:&|$)/.exec(location.search);
    if (sm) { document.body.classList.add("sheet-only"); if (/^[2-5]$/.test(sm[1] || "")) activePage = Number(sm[1]); }
    var pm = /[?&]page=([12345])(&|$)/.exec(location.search); if (pm) activePage = Number(pm[1]);
    svg = DS.sheet.build(document.getElementById("sheet"));
    svg2 = DS.sheet2.build(document.getElementById("sheet2"));
    svg3 = DS.sheet3.build(document.getElementById("sheet3"));
    svg4 = DS.sheet4.build(document.getElementById("sheet4"));
    svg5 = DS.sheet5.build(document.getElementById("sheet5"));
    initTabs();
    if (sm) forcedPages = sm[1] === "all" ? [1, 2, 3, 4, 5] : [Number(sm[1] || 1)];
    if (sm && sm[1] === "all") {
      document.getElementById("sheet").classList.remove("page-hidden");
      document.getElementById("sheet2").classList.remove("page-hidden");
      document.getElementById("sheet3").classList.remove("page-hidden");
      document.getElementById("sheet4").classList.remove("page-hidden");
      document.getElementById("sheet5").classList.remove("page-hidden");
    }
    window.addEventListener("beforeprint", syncPrint);
    var grid = document.getElementById("grid");
    [0, 1, 2].forEach(function (i) {
      var row = { cls: mk("Class " + (i + 1)), sub: mk("Subclass " + (i + 1)), level: mk("Level " + (i + 1)) };
      els.push(row);
      row.cls.addEventListener("change", function () { onClass(i, row.cls.value); });
      row.sub.addEventListener("change", function () { onSub(i, row.sub.value); });
      row.level.addEventListener("change", function () { onLevel(i, row.level.value); });
      var wrap = document.createElement("div");
      wrap.className = "row";
      [row.cls, row.sub, row.level].forEach(function (s) { wrap.appendChild(s.parentNode); });
      grid.appendChild(wrap);
    });
    loadHash();
    document.getElementById("print").addEventListener("click", function () { syncPrint(); window.print(); });
    document.getElementById("reset").addEventListener("click", function () {
      DS.entries.clear(); DS.name.refresh();
      state.cols = [0, 1, 2].map(function () { return { cls: "", sub: "", level: 0, optional: [] }; }); state.pick = null;
      update();
    });
    if (/[?&]fill=1(&|$)/.test(location.search)) { DS.entries.setPersist(false); fillDemo(); }
    update();
    window.DS.app = { getSvg3: function () { return svg3; }, getSvg4: function () { return svg4; }, getSvg5: function () { return svg5; }, printablePages: printablePages, setPage: setPage, getSvg2: function () { return svg2; }, state: state, els: els, update: update, onClass: onClass, onSub: onSub, onLevel: onLevel, hashString: hashString, loadHash: loadHash };
  }
  function mk(label) {
    var wrap = document.createElement("label");
    wrap.className = "field";
    var span = document.createElement("span");
    span.className = "sr";
    span.textContent = label;
    var sel = document.createElement("select");
    sel.setAttribute("aria-label", label);
    wrap.appendChild(span); wrap.appendChild(sel);
    return sel;
  }
  window.addEventListener("DOMContentLoaded", init);
})();
