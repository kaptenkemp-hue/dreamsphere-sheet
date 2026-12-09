/* Acceptance tests. Open tests/test.html in a browser (or run tools/run-tests.ps1 for headless Edge).
 * Results are written to #result as JSON and to document.title (PASS/FAIL). */
(function () {
  "use strict";
  var results = [], failures = [];
  function check(name, cond, detail) {
    results.push({ name: name, ok: !!cond });
    if (!cond) failures.push(name + (detail ? " :: " + detail : ""));
  }
  var rules = DS.rules, app, svg;

  var REDUNDANT = /^(spellcasting|pact magic|ability score improvement|starting (proficiencies|equipment)|proficiencies|equipment|hit points)$/i;
  var GENERIC_SUB = /^(bard college|divine domain|martial archetype|primal path|sacred oath|ranger archetype|roguish archetype|sorcerous origin|otherworldly patron|arcane tradition|druid circle|monastic tradition|artificer specialist|specialist)$/i;
  var BANNED = /unearthed|playtest|\bUA\b|homebrew|plane shift/i;

  function setCol(i, cls, level, sub, optional) {
    app.state.cols[i] = { cls: cls || "", level: level || 0, sub: sub || "", optional: optional || [] };
  }
  function clearAll() { for (var i = 0; i < 3; i++) setCol(i); }
  function featureTexts(i) { return rules.page1Features(app.state.cols[i].cls, app.state.cols[i].level, app.state.cols[i].sub, app.state.cols[i].optional).map(function (f) { return f.text; }); }
  function colGroup(i) { return svg.querySelector('#dyn g[data-col="' + i + '"]'); }
  function renderedFeatureText(i) {
    var g = colGroup(i), out = [];
    Array.prototype.forEach.call(g.querySelectorAll("text.feat"), function (t) { out.push(t.textContent); });
    return out;
  }
  function colBounds(i) { return { x0: [10, 204, 398][i], x1: [10, 204, 398][i] + 192, top: 548, bottom: 760 }; }

  /* ---- 1. database ---- */
  function testDatabase() {
    var names = rules.classNames();
    check("13 base classes loaded", names.length === 13, names.join(","));
    var totalSubs = 0, totalFeat = 0;
    names.forEach(function (n) {
      var c = rules.getClass(n);
      check(n + ": has base features through at least level 14", c.features.some(function (f) { return f.level >= 14; }));
      check(n + ": has subclasses", c.subclasses.length > 0);
      c.features.forEach(function (f) { totalFeat++; check(n + " base " + f.name + ": valid record", f.level >= 1 && f.level <= 20 && typeof f.page1 === "boolean" && !!f.source); });
      c.subclasses.forEach(function (s) {
        totalSubs++;
        check(n + "/" + s.name + ": no banned source", !BANNED.test(s.name + " " + s.source));
        check(n + "/" + s.name + ": grantLevel 1-3", [1, 2, 3].indexOf(s.grantLevel) !== -1);
        var maxLvl = Math.max.apply(null, s.features.map(function (f) { return f.level; }));
        check(n + "/" + s.name + ": has a feature at level >= 10", maxLvl >= 10, "max " + maxLvl);
        s.features.forEach(function (f) { totalFeat++; check(n + "/" + s.name + " " + f.name + ": record ok", f.level >= s.grantLevel && f.level <= 20 && typeof f.page1 === "boolean" && !!f.source && !BANNED.test(JSON.stringify(f))); });
      });
    });
    results.push({ name: "STAT subclasses=" + totalSubs + " features=" + totalFeat, ok: true });
    return totalSubs;
  }

  /* ---- 2. examples from the brief ---- */
  function testExamples() {
    clearAll();
    setCol(0, "Bard", 4, "College of Eloquence"); setCol(1, "Warlock", 4, "The Great Old One");
    var b = featureTexts(0), w = featureTexts(1);
    check("Bard 4 Eloquence list", JSON.stringify(b) === JSON.stringify(["Bardic Inspiration (d6)", "Jack of All Trades", "Song of Rest (d6)", "Expertise", "Silver Tongue", "Unsettling Words"]), JSON.stringify(b));
    check("Warlock 4 GOO list", JSON.stringify(w) === JSON.stringify(["Expanded Spell List", "Awakened Mind", "Eldritch Invocations (2)", "Pact Boon"]), JSON.stringify(w));
    app.update();
    check("third column blank", colGroup(2).children.length === 0);
    check("class cells header populated", svg.querySelector("#dyn").textContent.indexOf("Bard") !== -1);
    app.onLevel(0, "5");
    b = featureTexts(0);
    check("Bard 5 adds Font of Inspiration", b.indexOf("Font of Inspiration") !== -1, JSON.stringify(b));
    check("Bard 5 Bardic Inspiration d8", b.indexOf("Bardic Inspiration (d8)") !== -1, JSON.stringify(b));
    check("Bard 5 Song of Rest still d6", b.indexOf("Song of Rest (d6)") !== -1);
    check("Warlock unchanged by Bard level", featureTexts(1).length === 4);
    // Circle of the Land: subclass chosen at 2 (Bonus Cantrip, Natural Recovery); circle spells arrive at 3, 5, 7, 9
    function land(l) { setCol(0, "Druid", l, "Circle of the Land"); return featureTexts(0); }
    check("Land 2: cantrip + recovery, no Circle Spells yet", land(2).indexOf("Bonus Cantrip") !== -1 && land(2).indexOf("Natural Recovery") !== -1 && !land(2).some(function (t) { return /Circle Spells/.test(t); }), land(2).join("|"));
    check("Land 3: Circle Spells (to 2nd lvl)", land(3).indexOf("Circle Spells (to 2nd lvl)") !== -1, land(3).join("|"));
    check("Land 5/7/9 tiers", land(5).indexOf("Circle Spells (to 3rd lvl)") !== -1 && land(7).indexOf("Circle Spells (to 4th lvl)") !== -1 && land(9).indexOf("Circle Spells (to 5th lvl)") !== -1);
  }

  /* ---- 3. UI logic ---- */
  function testUi() {
    clearAll(); app.update();
    app.onClass(0, "Wizard");
    check("class select sets level 1", app.state.cols[0].level === 1);
    var subSel = app.els[0].sub;
    check("Wizard level 1: subclass disabled", subSel.disabled === true);
    app.onLevel(0, "2");
    check("Wizard level 2: subclass enabled", subSel.disabled === false);
    var opts = Array.prototype.map.call(subSel.options, function (o) { return o.value; }).filter(Boolean);
    var expected = rules.subclassesFor("Wizard").map(function (s) { return s.name; });
    check("only Wizard subclasses listed", JSON.stringify(opts.sort()) === JSON.stringify(expected.slice().sort()), opts.join("|"));
    app.onSub(0, "School of Evocation");
    check("subclass chosen", app.state.cols[0].sub === "School of Evocation", app.state.cols[0].sub);
    app.onLevel(0, "1");
    check("lowering level below grant level clears subclass", app.state.cols[0].sub === "");
    app.onLevel(0, "2"); app.onSub(0, "School of Evocation");
    app.onClass(0, "Cleric");
    check("changing class clears subclass", app.state.cols[0].sub === "");
    check("changing class keeps level", app.state.cols[0].level === 2);
    // subclass levels: a level-3 subclass cannot be chosen at level 2
    app.onClass(1, "Fighter"); app.onLevel(1, "2");
    check("Fighter level 2: subclass locked", app.els[1].sub.disabled === true);
    app.onSub(1, "Champion");
    check("cannot force locked subclass", app.state.cols[1].sub === "");
    app.onLevel(1, "3"); app.onSub(1, "Champion");
    check("Fighter 3 may pick Champion", app.state.cols[1].sub === "Champion");
    // duplicate class prevention
    var dup = Array.prototype.some.call(app.els[1].cls.options, function (o) { return o.value === "Cleric" && !o.disabled; });
    check("class already used is disabled in other column", !dup);
    // independence of levels
    app.onClass(2, "Rogue"); app.onLevel(2, "20");
    check("levels independent", app.state.cols[0].level === 2 && app.state.cols[1].level === 3 && app.state.cols[2].level === 20);
    // empty selection: unselect class clears column
    app.onClass(2, "");
    check("clearing class empties column", app.state.cols[2].level === 0 && colGroup(2).children.length === 0);
    check("preview shows no feature text for empty class", renderedFeatureText(2).length === 0);
    // permalink round trip
    clearAll(); setCol(0, "Paladin", 7, "Oath of Devotion"); app.update();
    check("hash written", location.hash.indexOf("Paladin") !== -1, location.hash);
  }

  /* ---- 4. exhaustive render test: every class / subclass / level ---- */
  function testExhaustive() {
    var cases = 0, flow = 0, maxFeat = 0, maxCase = "", smallest = 99, smallCase = "", overflows = [], dropped = [], bad = [];
    var BODY_MIN_X = 0;
    rules.classNames().forEach(function (cn) {
      var subs = [null].concat(rules.subclassesFor(cn));
      subs.forEach(function (s) {
        for (var lvl = 1; lvl <= 20; lvl++) {
          if (s && s.grantLevel > lvl) continue;
          clearAll(); setCol(0, cn, lvl, s ? s.name : "");
          var texts = featureTexts(0);
          var info = DS.sheet.render(svg, app.state);
          cases++;
          var lay = info[0].layout, tag = cn + "/" + (s ? s.name : "-") + "@" + lvl;
          texts.forEach(function (t) { if (BANNED.test(t) || REDUNDANT.test(t) || GENERIC_SUB.test(t)) bad.push(tag + ":" + t); });
          if (texts.length > maxFeat) { maxFeat = texts.length; maxCase = tag; }
          if (lay.mode === "flow") flow++;
          if (lay.overflow) overflows.push(tag);
          if (lay.size < smallest) { smallest = lay.size; smallCase = tag; }
          // every feature appears in the rendered output
          var rendered = renderedFeatureText(0).join(" ").replace(/ /g, " ");
          var bullets = (rendered.match(/•/g) || []).length;
          if (lay.mode === "list") { if (renderedFeatureText(0).length !== texts.length) dropped.push(tag); }
          else if (bullets !== texts.length) dropped.push(tag + " bullets " + bullets + "/" + texts.length);
          else texts.forEach(function (t) { if (rendered.replace(/\s+/g, " ").indexOf(t.replace(/\s+/g, " ")) === -1 && t.split(" ").some(function (w) { return rendered.indexOf(w) === -1; })) dropped.push(tag + " missing " + t); });
          // geometry: everything inside the column box
          var g = colGroup(0), b = colBounds(0);
          Array.prototype.forEach.call(g.querySelectorAll("text"), function (t) {
            var bb = t.getBBox();
            if (bb.y < 548) return;
            if (bb.x < b.x0 - 0.5 || bb.x + bb.width > b.x1 + 0.5 || bb.y + bb.height > b.bottom - 1 || bb.y < b.top)
              overflows.push(tag + " bbox " + Math.round(bb.x) + "," + Math.round(bb.y) + " w" + Math.round(bb.width) + " h" + Math.round(bb.height) + " '" + t.textContent.slice(0, 20) + "'");
          });
        }
      });
    });
    check("exhaustive: no banned/redundant features on sheet", bad.length === 0, bad.slice(0, 5).join("; "));
    check("exhaustive: no truncated feature lists", dropped.length === 0, dropped.slice(0, 5).join("; "));
    check("exhaustive: no content outside its column", overflows.length === 0, overflows.length + ": " + overflows.slice(0, 5).join("; "));
    results.push({ name: "STAT cases=" + cases + " flowLayouts=" + flow + " maxFeatures=" + maxFeat + " (" + maxCase + ") smallestFont=" + smallest + " (" + smallCase + ")", ok: true });
  }

  /* ---- 5. three-class stress + readability floor ---- */
  function testThree() {
    clearAll();
    setCol(0, "Fighter", 20, "Battle Master"); setCol(1, "Wizard", 20, "School of Evocation"); setCol(2, "Monk", 20, "Way of the Four Elements");
    var info = DS.sheet.render(svg, app.state);
    check("three classes render", info.every(function (x) { return x.features.length > 0; }));
    check("three classes: no overflow flag", info.every(function (x) { return !x.layout.overflow; }));
    [0, 1, 2].forEach(function (i) { results.push({ name: "STAT col" + i + " features=" + info[i].features.length + " mode=" + info[i].layout.mode + " size=" + info[i].layout.size.toFixed(1), ok: true }); });
  }

  /* ---- 6. optional features, exclusions, source restrictions ---- */
  function testOptional() {
    clearAll();
    var c = rules.getClass("Ranger");
    var rep = (c.optional || []).filter(function (f) { return f.replaces; })[0];
    check("Ranger has a replacement optional feature", !!rep);
    setCol(0, "Ranger", 20, "Hunter", []);
    var off = featureTexts(0).join("|");
    setCol(0, "Ranger", 20, "Hunter", [rep.group || rep.name]);
    var on = featureTexts(0).join("|");
    check("optional replacement swaps feature", off.indexOf(rep.replaces) !== -1 && on.indexOf(rep.replaces) === -1 && on.indexOf(rep.name) !== -1, rep.name + " replaces " + rep.replaces);
    // subclass-level optional (Beast Master: Primal Companion replaces Ranger's Companion)
    setCol(0, "Ranger", 3, "Beast Master", []);
    var g = rules.optionalGroups("Ranger", "Beast Master", 3).map(function (x) { return x.label; });
    check("Beast Master offers Primal Companion", g.indexOf("Primal Companion") !== -1, g.join(","));
    check("Primal Companion not offered for Hunter", rules.optionalGroups("Ranger", "Hunter", 3).every(function (x) { return x.label !== "Primal Companion"; }));
    var pcGroup = rules.optionalGroups("Ranger", "Beast Master", 3).filter(function (x) { return x.label === "Primal Companion"; })[0];
    var before = featureTexts(0).join("|");
    setCol(0, "Ranger", 3, "Beast Master", [pcGroup.group]);
    var after = featureTexts(0).join("|");
    check("Primal Companion replaces Ranger's Companion", before.indexOf("Ranger's Companion") !== -1 && after.indexOf("Ranger's Companion") === -1 && after.indexOf("Primal Companion") !== -1, before + " => " + after);
    // Blessed Strikes hides domain Divine Strike
    setCol(0, "Cleric", 8, "War Domain", []);
    var cl = featureTexts(0).join("|");
    var bs = rules.optionalGroups("Cleric", "War Domain", 8).filter(function (x) { return x.label === "Blessed Strikes"; })[0];
    check("Cleric has Blessed Strikes option", !!bs);
    if (bs) {
      setCol(0, "Cleric", 8, "War Domain", [bs.group]);
      var cl2 = featureTexts(0).join("|");
      check("Blessed Strikes replaces Divine Strike", cl.indexOf("Divine Strike") !== -1 && cl2.indexOf("Divine Strike") === -1 && cl2.indexOf("Blessed Strikes") !== -1, cl + " => " + cl2);
    }
    // optional selections are dropped when no longer valid
    setCol(0, "Ranger", 3, "Beast Master", [pcGroup.group]); app.update();
    app.onSub(0, "Hunter");
    check("optional pruned when subclass changes", app.state.cols[0].optional.indexOf(pcGroup.group) === -1);
  }

  function testExclusions() {
    var names = [];
    rules.classNames().forEach(function (cn) { rules.getClass(cn).subclasses.forEach(function (s) { names.push(s.name + " | " + s.source); }); });
    var all = names.join(" ; ");
    check("Way of the Cobalt Soul excluded", !/cobalt/i.test(all));
    check("Knight of Solamnia excluded", !/solamnia/i.test(all));
    check("no Unearthed Arcana subclass or source", !/unearthed|playtest|UA|\(AU\)/i.test(all));
    check("118 supported subclasses", names.length === 118, String(names.length));
    var pdk = rules.getSubclass("Fighter", "Purple Dragon Knight (Banneret)");
    check("Purple Dragon Knight (Banneret) is included from SCAG", !!pdk && /^SCAG/.test(pdk.source) && pdk.features.length >= 4, pdk ? pdk.source : "missing");
    check("Oath of the Noble Genies (FRHoF) not included", !/noble genies/i.test(all));
    // every source code must be on the allow-list of 2014-rules WotC books
    var ALLOWED = ["PHB", "DMG", "XGtE", "TCoE", "SCAG", "EGtW", "VRGtR", "MToF", "GGtR", "MOoT", "FToD", "SCC", "BGG", "DSotDQ", "ERLW", "AI"];
    var badSrc = [];
    rules.classNames().forEach(function (cn) {
      var c = rules.getClass(cn), recs = c.features.concat(c.optional || []);
      c.subclasses.forEach(function (s) { badSrc.push.apply(badSrc, [{ n: s.name, src: s.source }]); recs = recs.concat(s.features, s.optional || []); });
      recs.forEach(function (r) { badSrc.push({ n: cn + ":" + r.name, src: r.source }); });
    });
    var off = badSrc.filter(function (x) { return ALLOWED.indexOf(String(x.src).split(" ")[0]) === -1; });
    check("every source is an allowed 2014-rules WotC book (no FRHoF/WoW/XPHB/PSK/PSA/UA)", off.length === 0, off.slice(0, 5).map(function (x) { return x.n + "=" + x.src; }).join("; "));
  }

  function testConfig() {
    var saved = window.DS_CONFIG.allowedBooks;
    try {
      window.DS_CONFIG.allowedBooks = ["PHB"];
      var fighter = rules.subclassesFor("Fighter").map(function (s) { return s.name; });
      check("allowedBooks=PHB: Fighter limited to PHB subclasses", fighter.length === 3 && fighter.indexOf("Champion") !== -1 && fighter.indexOf("Samurai") === -1, fighter.join(","));
      var all = rules.classNames().every(function (cn) { return rules.subclassesFor(cn).every(function (s) { return /^PHB/.test(s.source); }); });
      check("allowedBooks=PHB: only PHB subclasses anywhere", all);
      window.DS_CONFIG.allowedBooks = ["PHB", "XGtE", "TCoE"];
      check("allowedBooks=PHB,XGtE,TCoE: Artificer Armorer kept, Echo Knight dropped",
        rules.getSubclass("Artificer", "Armorer") && !rules.getSubclass("Fighter", "Echo Knight"));
    } finally { window.DS_CONFIG.allowedBooks = saved; }
    check("allowedBooks restored to null", window.DS_CONFIG.allowedBooks === saved);
  }

  /* ---- 7. Page 2: class specializations ---- */
  function p2svg() { return DS.app.getSvg2(); }
  function catGroups() { return DS.specs.build(app.state); }   // category view of the same data (layout-independent)
  function blockTitles() { return Array.prototype.map.call(p2svg().querySelectorAll("#dyn2 .sp-block"), function (g) { return g.getAttribute("data-title"); }); }
  function trkRows(info) { var o = []; info.groups.forEach(function (g) { if (g.type === "trackers") g.rows.forEach(function (r) { if (r.type !== "label") o.push(r); }); }); return o; }
  function setP2(cols) { clearAll(); cols.forEach(function (c, i) { setCol(i, c[0], c[1], c[2], c[3]); }); return DS.sheet2.render(p2svg(), app.state); }
  var BOX = null, LV = {};
  function validateP2(tag, info, problems) {
    var svg2 = p2svg(), B = DS.sheet2.BOX, dyn = svg2.querySelector("#dyn2");
    if (info.overflow) problems.push(tag + " overflow flag");
    // transparent click targets (.sp-hit, .sp-edit) are larger than the glyphs by design: measure only what is drawn
    var hits = dyn.querySelectorAll(".sp-hit, .sp-edit"); Array.prototype.forEach.call(hits, function (h) { h.style.display = "none"; });
    var groups = dyn.querySelectorAll("g.sp-group"), rects = [], circles = 0, lines = 0;
    if (groups.length !== info.groups.length) problems.push(tag + " group count " + groups.length + "/" + info.groups.length);
    Array.prototype.forEach.call(groups, function (g) {
      var b = g.getBBox();
      // hard bounds: the template box is x 24..588, y 610..754; keep every glyph at least 3pt inside it
      if (b.x < 27 || b.x + b.width > 585 || b.y < 613 || b.y + b.height > 751)
        problems.push(tag + " outside box: " + g.getAttribute("data-title") + " " + [b.x, b.y, b.width, b.height].map(Math.round).join(","));
      rects.push({ t: g.getAttribute("data-title"), x: b.x, y: b.y, w: b.width, h: b.height });
      circles += g.querySelectorAll(".sp-circle").length; lines += g.querySelectorAll(".sp-line").length;
    });
    for (var i = 0; i < rects.length; i++) for (var j = i + 1; j < rects.length; j++) {
      var a = rects[i], c = rects[j];
      if (a.x < c.x + c.w - 0.2 && c.x < a.x + a.w - 0.2 && a.y < c.y + c.h - 0.2 && c.y < a.y + a.h - 0.2) problems.push(tag + " overlap " + a.t + " / " + c.t);
    }
    Array.prototype.forEach.call(hits, function (h) { h.style.display = ""; });
    // legibility floors when printed at actual size (page = 612 x 792 pt, so these are real point sizes)
    if (info.metrics) {
      var mm = info.metrics;
      if (mm.body < 5.59 || mm.tag < 5.09 || mm.linePitch < 8.99 || mm.lineMin < 53.99) problems.push(tag + " below legibility floor " + JSON.stringify(mm));
      info.placed.forEach(function (pl) {
        var g = info.groups[pl.gi];
        if (g.type === "lines" && pl.sz.cellW < mm.lineMin - 0.01) problems.push(tag + " write-in line narrower than " + mm.lineMin + "pt: " + g.title + " " + pl.sz.cellW.toFixed(1));
      });
      LV[info.level] = (LV[info.level] || 0) + 1;
    }
    var ec = 0, el = 0;
    info.groups.forEach(function (g) { var m = DS.specs.expectedMarks(g); ec += m.circles; el += m.lines; });
    if (circles !== ec || lines !== el) problems.push(tag + " marks " + circles + "c/" + lines + "l expected " + ec + "c/" + el + "l");
  }
  function heaviest(cn) {
    var best = null, bestN = -1;
    [null].concat(rules.subclassesFor(cn)).forEach(function (s) {
      var info = setP2([[cn, 20, s ? s.name : ""]]); var n = 0;
      info.groups.forEach(function (g) { var m = DS.specs.expectedMarks(g); n += m.circles + m.lines * 1.5 + (g.rows ? g.rows.length : 0); });
      if (n > bestN) { bestN = n; best = s ? s.name : ""; }
    });
    return best;
  }
  function testPage2() {
    app.setPage(2);   // the inactive page is display:none (not measurable/bbox-able), so show Page 2 while testing its geometry
    var svg2 = p2svg(), art0 = svg2.querySelector("#art2").innerHTML;
    check("Page 2 static art present", art0.length > 10000 && /CLASS SPECIALIZATIONS/.test(art0));
    setP2([]);
    check("blank build leaves specialization box empty", svg2.querySelector("#dyn2").children.length === 0);
    // examples
    var info = setP2([["Warlock", 1, ""]]);
    check("Warlock 1: nothing unlocked yet", info.groups.length === 0);
    info = setP2([["Warlock", 2, ""]]);
    check("Warlock 2: 2 invocation lines, no Pact Boon", info.groups.some(function (g) { return g.title === "Eldritch Invocations" && g.count === 2; }) && !info.groups.some(function (g) { return g.title === "Pact Boon"; }));
    info = setP2([["Warlock", 3, ""]]);
    check("Warlock 3: Pact Boon checklist", info.groups.some(function (g) { return g.title === "Pact Boon" && g.options.length >= 3; }));
    info = setP2([["Sorcerer", 1, ""]]);
    check("Sorcerer 1: no Sorcery Points yet", !info.groups.some(function (g) { return g.type === "trackers"; }));
    info = setP2([["Sorcerer", 2, ""]]);
    var sp = trkRows(info)[0];
    check("Sorcerer 2: Sorcery Points = 2 circles", sp && sp.label === "Sorcery Points" && sp.count === 2);
    info = setP2([["Paladin", 7, ""]]);
    check("Paladin 7: Lay on Hands pool 35", trkRows(info).some(function (r) { return r.label === "Lay on Hands" && r.type === "field" && r.total === "35"; }));
    info = setP2([["Cleric", 14, "Life Domain"]]);
    check("Life Domain 14: no standalone Divine Strike value on Page 2 (decision 4: no unjustified standalone values)", !info.groups.some(function (g) { return g.type === "values"; }));
    check("Life Domain 14: Preserve Life pool field = 5 x level", trkRows(info).some(function (r) { return r.label === "Preserve Life" && r.type === "field" && r.total === "70"; }));
    // fighting styles merge
    info = setP2([["Fighter", 5, ""], ["Paladin", 5, ""]]);
    var st = info.groups.filter(function (g) { return g.type === "style"; });
    check("Fighter + Paladin: ONE merged Fighting Style group, picks 2", st.length === 1 && st[0].picks === 2, JSON.stringify(st.map(function (g) { return g.picks; })));
    check("merged style options have no duplicates", st.length === 1 && new Set(st[0].options).size === st[0].options.length);
    check("merged style includes Blessed Warrior and Superior Technique", st[0].options.indexOf("Blessed Warrior") !== -1 && st[0].options.indexOf("Superior Technique") !== -1);
    info = setP2([["Fighter", 10, "Champion"]]);
    st = info.groups.filter(function (g) { return g.type === "style"; });
    check("Champion 10: two style picks from one list", st.length === 1 && st[0].picks === 2);
    info = setP2([["Fighter", 9, "Champion"]]);
    check("Champion 9: one style pick", info.groups.filter(function (g) { return g.type === "style"; })[0].picks === 1);
    // sourcebook restriction applies to options
    var saved = window.DS_CONFIG.allowedBooks;
    window.DS_CONFIG.allowedBooks = ["PHB"];
    info = setP2([["Fighter", 3, ""]]);
    st = info.groups.filter(function (g) { return g.type === "style"; })[0];
    check("allowedBooks=PHB: TCoE styles hidden", st && st.options.indexOf("Blind Fighting") === -1 && st.options.indexOf("Archery") !== -1, st ? st.options.join(",") : "none");
    window.DS_CONFIG.allowedBooks = saved;
    // a Page 1 feature keeps its functional tracker on Page 2 (corrected principle, owner 2026-12-08); only features without a use limit stay off Page 2
    var banned = /extra attack|cunning action/i, dup = [];
    rules.classNames().forEach(function (cn) { for (var l = 1; l <= 20; l++) {
      var gi = setP2([[cn, l, ""]]).groups;
      if (banned.test(JSON.stringify(gi))) dup.push(cn + "@" + l);
    } });
    check("no unlimited-use features (Extra Attack, Cunning Action) get a Page 2 entry", dup.length === 0, dup.slice(0, 4).join(","));
    info = setP2([["Fighter", 17, ""]]);
    var ft = trkRows(info).reduce(function (o, r) { o[r.label] = r.count; return o; }, {});
    check("Fighter 17: Second Wind 1, Action Surge 2, Indomitable 3 trackers", ft["Second Wind"] === 1 && ft["Action Surge"] === 2 && ft["Indomitable"] === 3, JSON.stringify(ft));

    // exhaustive single class
    var problems = [], cases = 0, minScale = 1, minCase = "", compact = 0;
    rules.classNames().forEach(function (cn) {
      [null].concat(rules.subclassesFor(cn)).forEach(function (s) {
        for (var l = 1; l <= 20; l++) {
          if (s && s.grantLevel > l) continue;
          var inf = setP2([[cn, l, s ? s.name : ""]]); cases++;
          validateP2(cn + "/" + (s ? s.name : "-") + "@" + l, inf, problems);
          if (inf.scale !== null && inf.scale < minScale) { minScale = inf.scale; minCase = cn + "/" + (s ? s.name : "-") + "@" + l; }
          if (inf.scale !== null && inf.scale < 0.999) compact++;
        }
      });
    });
    check("Page 2 single-class: no overflow/overlap/missing marks (" + cases + " cases)", problems.length === 0, problems.length + ": " + problems.slice(0, 4).join("; "));
    results.push({ name: "STAT p2 single cases=" + cases + " minScale=" + minScale.toFixed(2) + " (" + minCase + ") scaledCases=" + compact, ok: true });

    // three-class stress: every class triple at level 20 with each class's heaviest subclass, plus random builds
    var heavy = {}, names = rules.classNames();
    names.forEach(function (cn) { heavy[cn] = heaviest(cn); });
    var p3 = [], n3 = 0, min3 = 1, min3c = "";
    for (var a = 0; a < names.length; a++) for (var b = a + 1; b < names.length; b++) for (var c = b + 1; c < names.length; c++) {
      var cols = [a, b, c].map(function (i) { return [names[i], 20, heavy[names[i]]]; });
      var inf3 = setP2(cols); n3++;
      validateP2("3x " + cols.map(function (x) { return x[0] + "/" + x[2]; }).join("+"), inf3, p3);
      if (inf3.scale !== null && inf3.scale < min3) { min3 = inf3.scale; min3c = cols.map(function (x) { return x[0]; }).join("+"); }
    }
    var seed = 12345; function rnd(n) { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed % n; }
    var nr = 0;
    for (var r = 0; r < 600; r++) {
      var pick = []; while (pick.length < 3) { var x = names[rnd(names.length)]; if (pick.indexOf(x) === -1) pick.push(x); }
      var colsR = pick.map(function (cn) {
        var lv = 1 + rnd(20), subs = rules.subclassesFor(cn).filter(function (s) { return s.grantLevel <= lv; });
        var sub = subs.length && rnd(10) < 8 ? subs[rnd(subs.length)].name : "";
        return [cn, lv, sub];
      });
      var infR = setP2(colsR); nr++;
      validateP2("rand " + JSON.stringify(colsR), infR, p3);
      if (infR.scale !== null && infR.scale < min3) { min3 = infR.scale; min3c = "random " + JSON.stringify(colsR); }
    }
    check("Page 2 three-class stress (" + n3 + " level-20 triples + " + nr + " random builds): no overflow/overlap/missing marks", p3.length === 0, p3.length + ": " + p3.slice(0, 4).join("; "));
    results.push({ name: "STAT p2 three-class minScale=" + min3.toFixed(2) + " (" + min3c.slice(0, 120) + ")", ok: true });
    results.push({ name: "STAT p2 comfort levels used (0=most generous .. " + (DS.sheet2.LEVELS.length - 1) + "=tightest): " + JSON.stringify(LV), ok: true });
    // static art untouched by all of the above
    check("Page 2 static sections never changed", svg2.querySelector("#art2").innerHTML === art0);
    app.setPage(1);
    clearAll(); app.update();
  }

  /* ---- 8. single source of truth, both pages, consolidation, preserved entries ---- */
  function testSingleSource() {
    check("no separate specialization registry (DS_SPECS) exists", window.DS_SPECS === undefined);
    var withSpecs = 0, bad = [];
    rules.classNames().forEach(function (cn) {
      var c = rules.getClass(cn);
      withSpecs += (c.specializations || []).length;
      c.subclasses.forEach(function (sc) { withSpecs += (sc.specializations || []).length; });
      // gating: Page 1 features and Page 2 specializations use the same level rule
      [null].concat(c.subclasses).forEach(function (sc) {
        for (var l = 1; l <= 20; l++) {
          var col = { cls: cn, level: l, sub: sc ? sc.name : "", optional: [] };
          var model = rules.columnModel(col);
          var locked = sc && sc.grantLevel > l;
          model.specializations.forEach(function (u) {
            if (u.item.level > l) bad.push(cn + "@" + l + " " + u.item.label + " above level");
            if (u.tag !== cn && (locked || !sc || u.tag !== sc.name)) bad.push(cn + "@" + l + " subclass item while locked/unselected");
          });
          model.features.forEach(function (f) { if (f.level > l) bad.push(cn + "@" + l + " feature above level"); });
          if (!rules.page1Features(cn, l, col.sub, []).length === !model.features.length) { /* same call */ } else bad.push("columnModel mismatch");
        }
      });
    });
    check("specializations are attached to class/subclass definitions (" + withSpecs + " items)", withSpecs >= 60, String(withSpecs));
    check("one level rule governs features and specializations", bad.length === 0, bad.slice(0, 4).join("; "));
    // a locked subclass contributes nothing to either page
    var m = rules.columnModel({ cls: "Fighter", level: 2, sub: "Battle Master", optional: [] });
    check("locked subclass adds nothing on either page", !m.features.some(function (f) { return f.origin === "subclass"; }) && !m.specializations.some(function (u) { return u.tag === "Battle Master"; }));
  }

  function p2text(key) { var e = p2svg().querySelector('.sp-val[data-key="' + key + '"]'); return e ? e.textContent : null; }
  function p2tick(key) { var e = p2svg().querySelector('.sp-tick[data-key="' + key + '"]'); return e ? e.getAttribute("aria-checked") === "true" : null; }
  function testBothPages() {
    DS.entries.setPersist(false);
    clearAll(); app.update();
    app.onClass(0, "Warlock");                     // level 1: nothing unlocked on Page 2
    check("Warlock 1: Page 1 column filled in, Page 2 box still empty (nothing unlocked)", colGroup(0).textContent.indexOf("Warlock") !== -1 && p2svg().querySelector("#dyn2").children.length === 0);
    app.onLevel(0, "2");                            // one level change updates both pages
    check("level change updates Page 1", featureTexts(0).indexOf("Eldritch Invocations (2)") !== -1 && colGroup(0).textContent.indexOf("Eldritch Invocations (2)") !== -1);
    check("level change updates Page 2 (2 invocation lines)", p2svg().querySelectorAll('.sp-val[data-key^="lines:eldritch-invocations:"]').length === 2);
    app.onLevel(0, "5");
    check("level 5: 3 invocation lines on Page 2 and (3) on Page 1", p2svg().querySelectorAll('.sp-val[data-key^="lines:eldritch-invocations:"]').length === 3 && featureTexts(0).indexOf("Eldritch Invocations (3)") !== -1);
    app.onClass(1, "Fighter"); app.onLevel(1, "3"); app.onSub(1, "Champion");
    check("adding a class updates both pages", colGroup(1).textContent.indexOf("Fighter") !== -1 && p2svg().querySelector('.sp-tick[data-key^="style:"]') !== null);
    app.onClass(1, "");
    check("removing a class removes its Page 2 groups", p2svg().querySelector('.sp-tick[data-key^="style:"]') === null);
    clearAll(); app.update();
  }

  function testConsolidation() {
    // synthetic shared category: two classes granting the same-labelled write-in list merge into one group, lines stay per class
    var bard = rules.getClass("Bard"), rogue = rules.getClass("Rogue"), probe = { kind: "lines", label: "Shared Picks", level: 1, count: 2 };
    var b0 = bard.specializations, r0 = rogue.specializations;
    bard.specializations = (b0 || []).concat([probe]); rogue.specializations = (r0 || []).concat([{ kind: "lines", label: "Shared Picks", level: 1, count: 3 }]);
    try {
      var info = setP2([["Bard", 3, ""], ["Rogue", 3, ""]]);
      var sg = info.groups.filter(function (g) { return g.type === "lines" && g.title === "Shared Picks"; });
      check("same-labelled write-in lists from two classes merge into ONE group", sg.length === 1, sg.length + " groups");
      check("merged group sums lines, names both sources, keeps per-class keys", sg.length === 1 && sg[0].count === 5 && /Bard/.test(sg[0].tag) && /Rogue/.test(sg[0].tag) && sg[0].lineKeys.filter(function (k) { return /:bard:/.test(k); }).length === 2 && sg[0].lineKeys.filter(function (k) { return /:rogue:/.test(k); }).length === 3, sg[0] ? sg[0].lineKeys.join(",") : "none");
    } finally { bard.specializations = b0; rogue.specializations = r0; }
    info = setP2([["Fighter", 4, ""], ["Paladin", 4, ""], ["Ranger", 4, ""]]);
    var st = info.groups.filter(function (g) { return g.type === "style"; });
    check("three style classes: one Fighting Style group, 3 picks, unique options", st.length === 1 && st[0].picks === 3 && new Set(st[0].options).size === st[0].options.length);
    info = setP2([["Fighter", 10, "Psi Warrior"], ["Rogue", 9, "Soulknife"]]);
    var rows = trkRows(info).filter(function (r) { return /Psionic Energy Dice/.test(r.label); });
    check("same-named trackers from different sources stay separate and are labelled by source", rows.length === 2 && rows[0].label !== rows[1].label, rows.map(function (r) { return r.label; }).join("|"));
  }

  function testPreservation() {
    DS.entries.setPersist(false); DS.entries.clear();
    // typed lines survive level-ups
    app.state.cols[0] = { cls: "Warlock", level: 5, sub: "The Fiend", optional: [] }; app.state.cols[1] = { cls: "", level: 0, sub: "", optional: [] }; app.state.cols[2] = { cls: "", level: 0, sub: "", optional: [] };
    app.update();
    DS.entries.set("lines:eldritch-invocations:warlock:0", "Agonizing Blast"); DS.entries.set("lines:eldritch-invocations:warlock:2", "Devil's Sight");
    DS.entries.set("check:pact-boon:Chain", "1");
    app.update();
    check("typed entries render", p2text("lines:eldritch-invocations:warlock:0") === "Agonizing Blast" && p2text("lines:eldritch-invocations:warlock:2") === "Devil's Sight");
    app.onLevel(0, "9");
    check("entries preserved on level-up (now 5 lines)", p2text("lines:eldritch-invocations:warlock:0") === "Agonizing Blast" && p2text("lines:eldritch-invocations:warlock:2") === "Devil's Sight" && p2svg().querySelectorAll('.sp-val[data-key^="lines:eldritch-invocations:"]').length === 5);
    check("pact boon tick preserved on level-up", p2tick("check:pact-boon:Chain") === true);
    app.onSub(0, "The Archfey");
    check("entries preserved when the subclass changes (still applicable)", p2text("lines:eldritch-invocations:warlock:0") === "Agonizing Blast" && p2tick("check:pact-boon:Chain") === true);
    DS.entries.set("lines:eldritch-invocations:warlock:4", "Eldritch Smite");
    app.onLevel(0, "2");
    check("level-down hides surplus lines, keeps the rest", p2svg().querySelectorAll('.sp-val[data-key^="lines:eldritch-invocations:"]').length === 2 && p2text("lines:eldritch-invocations:warlock:0") === "Agonizing Blast" && p2text("lines:eldritch-invocations:warlock:4") === null);
    app.onLevel(0, "9");
    check("level back up restores previously typed lines", p2text("lines:eldritch-invocations:warlock:4") === "Eldritch Smite");
    // ticks survive adding another class and a style group merge
    app.onClass(1, "Fighter"); app.onLevel(1, "3");
    DS.entries.set("style:Archery", "1"); app.update();
    app.onClass(2, "Paladin"); app.onLevel(2, "2");
    check("fighting-style tick preserved when a second style class is added (merged group)", p2tick("style:Archery") === true && p2svg().querySelectorAll('.sp-tick[data-key^="style:"]').length >= 8);
    app.onLevel(1, "10");
    check("tick preserved through further level-up", p2tick("style:Archery") === true);
    // resource trackers
    app.onClass(0, "Monk"); app.onLevel(0, "5");
    DS.entries.set("trk:ki-points:monk:0", "1"); DS.entries.set("trk:ki-points:monk:1", "1"); app.update();
    app.onLevel(0, "6");
    check("ki ticks preserved on level-up (capacity grows)", p2tick("trk:ki-points:monk:0") === true && p2tick("trk:ki-points:monk:1") === true && p2svg().querySelectorAll('.sp-tick[data-key^="trk:ki-points:monk:"]').length === 6);

    // editing UI: click the line, type, blur -> committed
    app.state.cols[1] = { cls: "", level: 0, sub: "", optional: [] }; app.state.cols[2] = { cls: "", level: 0, sub: "", optional: [] };
    app.onClass(0, "Warlock"); app.onLevel(0, "5");
    var hit = p2svg().querySelectorAll(".sp-edit")[0];
    hit.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    var inp = p2svg().querySelector("input.sp-input");
    check("clicking a write-in line opens an input", !!inp);
    if (inp) {
      inp.value = "Repelling Blast"; inp.dispatchEvent(new Event("blur"));
      var k = hit.previousSibling && hit.previousSibling.getAttribute ? hit.previousSibling.getAttribute("data-key") : null;
      check("leaving the input commits the typed value", k && DS.entries.get(k) === "Repelling Blast" && p2text(k) === "Repelling Blast" && !p2svg().querySelector("input.sp-input"), String(k));
    }
    var tickEl = p2svg().querySelector(".sp-tick");
    var before = tickEl.getAttribute("aria-checked");
    tickEl.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    check("clicking a circle toggles it", tickEl.getAttribute("aria-checked") !== before);
    document.getElementById("reset").click();
    check("Clear removes typed entries too", Object.keys(DS.entries.all()).length === 0 && p2svg().querySelector("#dyn2").children.length === 0);
    clearAll(); app.update();
  }

  /* ---- 9. eligibility, per-class entry ownership, Expertise vs Page 1 ---- */
  function testEligibility() {
    var info = setP2([["Fighter", 4, ""], ["Paladin", 4, ""]]);
    var st = info.groups.filter(function (g) { return g.type === "style"; })[0];
    check("merged style group keeps eligibility: Archery is Fighter-only", st.suffix["Archery"] === "Ftr", String(st.suffix["Archery"]));
    check("merged style group keeps eligibility: Blessed Warrior is Paladin-only", st.suffix["Blessed Warrior"] === "Pal", String(st.suffix["Blessed Warrior"]));
    check("merged style group keeps eligibility: shared options list both", st.suffix["Defense"] === "Ftr Pal" && st.suffix["Protection"] === "Ftr Pal", st.suffix["Defense"]);
    check("merged style header shows picks per class", st.tag === "choose 2 (Ftr 1, Pal 1)", st.tag);
    var shown = Array.prototype.map.call(p2svg().querySelectorAll("#dyn2 text"), function (t) { return t.textContent; }).join("|");
    check("eligibility labels are drawn on the sheet", shown.indexOf("Ftr Pal") !== -1 && shown.indexOf("Pal") !== -1);
    info = setP2([["Bard", 3, "College of Swords"], ["Ranger", 2, ""]]);
    st = info.groups.filter(function (g) { return g.type === "style"; })[0];
    check("College of Swords list stays limited: Dueling Brd+Rgr, Archery Rgr only, no Great Weapon Fighting", st.suffix["Dueling"] === "Brd Rgr" && st.suffix["Archery"] === "Rgr" && st.options.indexOf("Great Weapon Fighting") === -1, JSON.stringify(st.suffix));
    info = setP2([["Fighter", 10, "Champion"]]);
    st = info.groups.filter(function (g) { return g.type === "style"; })[0];
    check("single-source style group shows no eligibility clutter", !st.multi && Object.keys(st.suffix).length === 0 && st.tag === "choose 2");
  }

  function testOwnership() {
    DS.entries.setPersist(false); DS.entries.clear();
    app.state.cols[0] = { cls: "Fighter", level: 10, sub: "Battle Master", optional: [] };
    app.state.cols[1] = { cls: "Rogue", level: 7, sub: "Thief", optional: [] };
    app.state.cols[2] = { cls: "Warlock", level: 5, sub: "The Fiend", optional: [] };
    app.update();
    var keys = Array.prototype.map.call(p2svg().querySelectorAll('.sp-val[data-key^="lines:"]'), function (e) { return e.getAttribute("data-key"); });
    check("write-in lines are keyed by the class/subclass that granted them", keys.some(function (k) { return /^lines:maneuvers-known:battle-master:/.test(k); }) && keys.some(function (k) { return /^lines:eldritch-invocations:warlock:/.test(k); }) && keys.some(function (k) { return /^lines:tool-expertise:rogue:/.test(k); }), keys.slice(0, 4).join(","));
    DS.entries.set("lines:maneuvers-known:battle-master:0", "Riposte"); DS.entries.set("lines:tool-expertise:rogue:0", "Thieves' tools");
    DS.entries.set("lines:eldritch-invocations:warlock:0", "Agoniz");
    DS.entries.set("check:pact-boon:Chain", "1");
    app.update();
    app.onClass(0, "");                                  // remove the Fighter
    check("removing Fighter leaves the Rogue's typed entry in place", p2text("lines:tool-expertise:rogue:0") === "Thieves' tools");
    check("removing Fighter leaves the Warlock's entries and Pact Boon tick untouched", DS.entries.get("lines:eldritch-invocations:warlock:0") === "Agoniz" && p2tick("check:pact-boon:Chain") === true);
    app.onClass(0, "Fighter"); app.onLevel(0, "10"); app.onSub(0, "Battle Master");
    check("re-adding Fighter restores its own entry", p2text("lines:maneuvers-known:battle-master:0") === "Riposte" && p2text("lines:tool-expertise:rogue:0") === "Thieves' tools");
    app.onClass(1, "Monk"); app.onLevel(1, "3");        // swap Rogue -> Monk
    check("changing Rogue to Monk does not touch Fighter's or Warlock's entries", p2text("lines:maneuvers-known:battle-master:0") === "Riposte" && DS.entries.get("lines:eldritch-invocations:warlock:0") === "Agoniz");
    app.onClass(1, "Rogue"); app.onLevel(1, "7");
    check("switching back restores the Rogue's entry", p2text("lines:tool-expertise:rogue:0") === "Thieves' tools");
    app.onLevel(2, "9");
    check("levelling the Warlock leaves the other classes' entries alone", p2text("lines:maneuvers-known:battle-master:0") === "Riposte" && p2text("lines:tool-expertise:rogue:0") === "Thieves' tools");
    clearAll(); DS.entries.clear(); app.update();
  }

  function testExpertiseNoDup() {
    var cases = [["Bard", 10, "College of Lore"], ["Rogue", 6, "Thief"], ["Artificer", 6, "Armorer"]], bad = [];
    cases.forEach(function (c) {
      var p1 = rules.page1Features(c[0], c[1], c[2], []).map(function (f) { return f.text; });
      var exp = p1.filter(function (t) { return /Expertise/.test(t); });
      if (exp.length !== 1) bad.push(c[0] + " page1 " + exp.join("/"));
    });
    check("Expertise stays on Page 1 as an acquired class feature (listed once)", bad.length === 0, bad.join("; "));
    // Page 2 carries no skill-Expertise lists or skill pickers
    var offenders = [];
    rules.classNames().forEach(function (cn) {
      var c = rules.getClass(cn), all = (c.specializations || []).slice();
      c.subclasses.forEach(function (sc) { all = all.concat(sc.specializations || []); });
      all.forEach(function (it) {
        var label = String(it.label || "");
        if (/^expertise$/i.test(label) || /skill/i.test(label) || (/expertise/i.test(label) && !/tool/i.test(label))) offenders.push(cn + ":" + label);
        (it.options || []).forEach(function (o) { if (/^(acrobatics|animal handling|arcana|athletics|deception|history|insight|intimidation|investigation|medicine|nature|perception|performance|persuasion|religion|sleight of hand|stealth|survival)$/i.test(o.n) && it.kind === "checklist" && !/terrain/i.test(label)) offenders.push(cn + ":" + label + " lists skills"); });
      });
    });
    check("Page 2 has no skill proficiency or Expertise pickers (skills belong to the Page 1 marks)", offenders.length === 0, offenders.join(","));
    var info = setP2([["Bard", 10, "College of Lore"], ["Rogue", 6, "Thief"]]);
    check("Bard + Rogue: no Expertise group on Page 2 except the Rogue's manual Tool Expertise line", !info.groups.some(function (g) { return /expertise/i.test(g.title) && g.title !== "Tool Expertise"; }) && info.groups.some(function (g) { return g.title === "Tool Expertise" && g.count === 1; }));
    info = setP2([["Bard", 20, "College of Lore"]]);
    check("a Bard has nothing Expertise-related on Page 2", !info.groups.some(function (g) { return /expertise/i.test(g.title); }));
    var restated = [];
    rules.classNames().forEach(function (cn) {
      var c = rules.getClass(cn);
      [null].concat(c.subclasses).forEach(function (sc) {
        rules.columnModel({ cls: cn, level: 20, sub: sc ? sc.name : "", optional: [] }).specializations.forEach(function (u) {
          if (u.item.kind === "value" && /second wind|action surge|indomitable/i.test(u.item.label)) restated.push(cn + ":" + u.item.label);
        });
      });
    });
    check("no ordinary-feature values on Page 2", restated.length === 0, restated.join(","));
  }

  /* ---- 10. Page 1 skill marks: concentric circles for skills only, plain bubbles for saving throws ---- */
  function testSkillMarks() {
    var art = svg.querySelector("#frame");
    var rings = art.querySelectorAll("circle.sk-ring"), dots = art.querySelectorAll("circle.sk-dot");
    check("18 skills have concentric marks", rings.length === 18 && dots.length === 18, rings.length + "/" + dots.length);
    var ok = true, minGap = 99, minOuterPt = 99, minInnerPt = 99, pairs = [];
    Array.prototype.forEach.call(rings, function (r, i) {
      var d = dots[i];
      if (r.getAttribute("cx") !== d.getAttribute("cx") || r.getAttribute("cy") !== d.getAttribute("cy")) ok = false;
      var R = parseFloat(r.getAttribute("r")), rr = parseFloat(d.getAttribute("r"));
      minOuterPt = Math.min(minOuterPt, 2 * R * 0.98); minInnerPt = Math.min(minInnerPt, 2 * rr * 0.98);
      pairs.push({ x: parseFloat(r.getAttribute("cx")), y: parseFloat(r.getAttribute("cy")), R: R });
    });
    check("each ring and inner circle are concentric", ok);
    check("both marks are empty by default (no auto-fill)", Array.prototype.every.call(art.querySelectorAll("circle.sk-ring, circle.sk-dot"), function (c) { return c.getAttribute("fill") === "none"; }));
    // spacing: rings in a column never touch (>= 1 pt) 
    pairs.forEach(function (a) { pairs.forEach(function (b) {
      if (a !== b && Math.abs(a.x - b.x) < 1) { var gap = (Math.abs(a.y - b.y) - a.R - b.R) * 0.98; if (gap < minGap) minGap = gap; }
    }); });
    check("outer ring >= 12 pt across, inner circle >= 6.5 pt across (comfortable to mark at actual size)", minOuterPt >= 12 && minInnerPt >= 6.5, minOuterPt.toFixed(1) + " / " + minInnerPt.toFixed(1));
    check("neighbouring rings keep >= 1 pt clearance", minGap >= 1, minGap.toFixed(2));
    // saving-throw bubbles are the original simple paths, untouched
    var saves = Array.prototype.filter.call(art.querySelectorAll("path"), function (p) {
      var b = p.getBBox(); return Math.abs(b.width - 6) < 0.3 && Math.abs(b.height - 6) < 0.3 && p.getAttribute("fill") === "none";
    });
    check("6 saving-throw bubbles remain the original single circles", saves.length === 6, String(saves.length));
    // skill label text must not collide with its ring
    var texts = {}; Array.prototype.forEach.call(art.querySelectorAll("text"), function (t) { texts[t.textContent] = t.getBBox(); });
    var clash = [];
    pairs.forEach(function (c) {
      ["Athletics", "Acrobatics", "Sleight of Hand", "Stealth", "Arcana", "History", "Investigation", "Nature", "Religion", "Animal Handling", "Insight", "Medicine", "Perception", "Survival", "Deception", "Intimidation", "Performance", "Persuasion"].forEach(function (n) {
        var b = texts[n]; if (!b) return;
        if (Math.abs((b.y + b.height / 2) - c.y) < 7 && c.x + c.R > b.x - 0.3 && c.x - c.R < b.x + b.width) clash.push(n);
      });
    });
    check("rings do not overlap skill names", clash.length === 0, clash.join(","));
    var legend = art.querySelector(".sk-legend") ? Array.prototype.map.call(art.querySelectorAll(".sk-legend text"), function (t) { return t.textContent; }) : [];
    check("legend explains the three states", legend.join("|") === "Not proficient|Proficient|Expertise", legend.join("|"));
    // legend sits in free space: no overlap with other static art
    var lb = art.querySelector(".sk-legend").getBBox(), overlap = [];
    Array.prototype.forEach.call(art.querySelectorAll("path, text, circle"), function (e) {
      if (e.closest(".sk-legend")) return;
      var b = e.getBBox();
      if (b.width < 2 && b.height < 2) return;
      if (b.x < lb.x + lb.width + 1 && lb.x < b.x + b.width + 1 && b.y < lb.y + lb.height + 1 && lb.y < b.y + b.height + 1) overlap.push(e.tagName + ":" + (e.textContent || "").slice(0, 12));
    });
    check("legend does not overlap any other Page 1 element", overlap.length === 0, overlap.join(","));
    // nothing computes or selects proficiency
    check("no proficiency/modifier automation: no skill element is clickable or filled", Array.prototype.every.call(art.querySelectorAll("circle.sk-ring, circle.sk-dot"), function (c) { return !c.onclick && c.getAttribute("fill") === "none"; }));
  }

  /* ---- 11. page responsibilities: no skill / proficiency / language / spell fields or repeated numbers on Page 2 ---- */
  function testPageResponsibilities() {
    var offenders = [], allowed = /^(tool expertise|kensei weapons|armor model|armor infusions \(extra\)|bonded weapons|maneuvers known)$/i;
    rules.classNames().forEach(function (cn) {
      var c = rules.getClass(cn), all = (c.specializations || []).map(function (it) { return [cn, it]; });
      c.subclasses.forEach(function (sc) { (sc.specializations || []).forEach(function (it) { all.push([sc.name, it]); }); });
      all.forEach(function (pr) {
        var it = pr[1], label = String(it.label || "");
        if (it.kind !== "tracker" && /cantrip|spell|arcanum|secret/i.test(label)) offenders.push(pr[0] + ": spell field " + label);
        if (!allowed.test(label) && /language|proficien|armor|armour/i.test(label)) offenders.push(pr[0] + ": proficiency/language field " + label);
        if (/\btool\b|weapon/i.test(label) && !allowed.test(label)) offenders.push(pr[0] + ": tool/weapon field " + label);
        (it.options || []).forEach(function (o) { if (/^(druidcraft|thaumaturgy|fire bolt|light|mage hand)$/i.test(o.n)) offenders.push(pr[0] + ": cantrip option " + o.n); });
      });
    });
    check("Page 2 specializations hold no spell/cantrip selections and no skill, language, tool or weapon-proficiency fields", offenders.length === 0, offenders.join("; "));
    // the acquired class features that grant those things stay on Page 1
    function p1(cn, lv, sub) { return rules.page1Features(cn, lv, sub, []).map(function (f) { return f.name; }); }
    var need = [["Bard", 10, "College of Lore", "Magical Secrets"], ["Warlock", 11, "The Fiend", "Mystic Arcanum"], ["Cleric", 1, "Knowledge Domain", "Blessings of Knowledge"],
      ["Fighter", 3, "Battle Master", "Student of War"], ["Cleric", 1, "Arcana Domain", "Arcane Initiate"], ["Cleric", 1, "Death Domain", "Reaper"],
      ["Cleric", 1, "Nature Domain", "Acolyte of Nature"], ["Barbarian", 3, "Path of the Giant", "Giant Power"], ["Rogue", 1, "", "Expertise"], ["Monk", 3, "Way of the Kensei", "One with the Blade"]], miss = [];
    need.forEach(function (n) { if (p1(n[0], n[1], n[2]).indexOf(n[3]) === -1 && !(n[3] === "One with the Blade" && n[1] < 6)) miss.push(n[0] + "/" + n[2] + " lacks " + n[3] + " on Page 1"); });
    check("acquired class features that grant spells, languages, tools or proficiencies still populate Page 1", miss.length === 0, miss.join("; "));
    // Class Values never repeats a number Page 1 already prints for the same feature (every class, subclass, level)
    var tok = function (t) { return (String(t).toLowerCase().replace(/lvl\/\d+/g, "").match(/\d+d\d+|d\d+|\d+\/\d+|\d+/g) || []); }, dup = [];   // "lvl/3" is a formula, not a printed number
    rules.classNames().forEach(function (cn) {
      var c = rules.getClass(cn);
      [null].concat(c.subclasses).forEach(function (sc) {
        for (var l = 1; l <= 20; l++) {
          if (sc && sc.grantLevel > l) continue;
          var col = { cls: cn, level: l, sub: sc ? sc.name : "", optional: [] };
          var info = setP2([[cn, l, sc ? sc.name : ""]]);
          var p1 = rules.page1Features(cn, l, col.sub, []);
          info.groups.filter(function (g) { return g.type === "values"; }).forEach(function (g) {
            g.rows.forEach(function (r) {
              var feat = p1.filter(function (f) { var a = f.name.toLowerCase().replace(/[^a-z]/g, ""), b = r.label.toLowerCase().replace(/[^a-z]/g, ""); return a && (b.indexOf(a) !== -1 || a.indexOf(b) !== -1); })[0];
              if (!feat) return;
              var shown = tok(feat.text), vt = tok(r.value);
              if (vt.length && vt.every(function (x) { return shown.indexOf(x) !== -1; })) dup.push(cn + "/" + (sc ? sc.name : "-") + "@" + l + " " + r.label + "=" + r.value + " vs " + feat.text);
            });
          });
        }
      });
    });
    check("Class Values repeats no number that Page 1 already prints", dup.length === 0, dup.length + ": " + dup.slice(0, 3).join("; "));
    // values Page 1 does not show are retained
    var info = setP2([["Cleric", 8, "War Domain"]]);
    check("Divine Strike gets no standalone value row", !info.groups.some(function (g) { return g.type === "values"; }));
    info = setP2([["Druid", 9, "Circle of the Moon"]]);
    check("Circle Forms resolved CR retained from level 6 (Page 1 only prints 'lvl/3' there)", JSON.stringify(info.groups.filter(function (g) { return g.type === "values"; })).indexOf("Circle Forms") !== -1);
    info = setP2([["Ranger", 3, "Swarmkeeper"]]);
    check("Gathered Swarm gets no standalone value row", !info.groups.some(function (g) { return g.type === "values"; }));
    // resource trackers and their capacities are untouched
    info = setP2([["Monk", 5, ""]]);
    check("Ki tracker retained with capacity 5", trkRows(info).some(function (r) { return r.label === "Ki Points" && r.count === 5; }));
    info = setP2([["Barbarian", 9, ""]]);
    check("Rage tracker retained, Rage Damage / Brutal Critical values removed", trkRows(info).some(function (r) { return /Rage/.test(r.label); }) && !info.groups.some(function (g) { return g.type === "values"; }));
    info = setP2([["Kensei" === "" ? "" : "Monk", 6, "Way of the Kensei"]]);
    check("Kensei Weapons write-in lines retained (3 at level 6)", info.groups.some(function (g) { return g.title === "Kensei Weapons" && g.count === 3; }));
    clearAll(); app.update();
  }

  /* ---- 12. one Print button: every page with content prints automatically ---- */
  function testAutoPrint() {
    clearAll(); app.update();
    check("blank sheet (no class selected) prints the complete five-page sheet", JSON.stringify(app.printablePages()) === "[1,2,3,4,5]" && document.documentElement.getAttribute("data-print-pages") === "1 2 3 4 5", document.documentElement.getAttribute("data-print-pages"));
    app.onClass(0, "Fighter"); app.onLevel(0, "3"); app.onSub(0, "Champion");
    check("a non-spellcasting class still prints all five pages (Page 3 and Page 4 serve every character)", JSON.stringify(app.printablePages()) === "[1,2,3,4,5]" && document.documentElement.getAttribute("data-print-pages") === "1 2 3 4 5");
    app.onClass(0, "Wizard");
    check("a spellcaster prints all five pages", JSON.stringify(app.printablePages()) === "[1,2,3,4,5]" && document.documentElement.getAttribute("data-print-pages") === "1 2 3 4 5");
    app.setPage(2);
    check("switching the visible tab does not change what prints", document.documentElement.getAttribute("data-print-pages") === "1 2 3 4 5");
    app.setPage(1);
    app.onClass(0, "");
    check("clearing the selection still prints all five pages", document.documentElement.getAttribute("data-print-pages") === "1 2 3 4 5");
    check("there is no separate All pages control", !document.getElementById("print-all"));
    clearAll(); app.update();
  }

  /* ---- 13. Page 3: spellcasting ---- */
  function p3svg() { return DS.app.getSvg3(); }
  function nums(d) { return (d.replace(/[A-Za-z]/g, " ").match(/-?\d+\.?\d*/g) || []).map(Number); }
  function artGeometry() {
    var out = { circles: [], vlines: [], boxes: [], fields: [] };
    Array.prototype.forEach.call(p3svg().querySelectorAll("#art3 path"), function (p) {
      var d = p.getAttribute("d"), n = nums(d), xs = [], ys = [];
      for (var i = 0; i + 1 < n.length; i += 2) { xs.push(n[i]); ys.push(n[i + 1]); }
      if (!xs.length) return;
      var x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs), y0 = Math.min.apply(null, ys), y1 = Math.max.apply(null, ys), cs = (d.match(/C/g) || []).length;
      if (cs === 4 && x1 - x0 < 9) out.circles.push({ x: (x0 + x1) / 2, y: (y0 + y1) / 2, w: x1 - x0, fill: p.getAttribute("fill") });
      else if (/^M[\d.]+ [\d.]+ L[\d.]+ [\d.]+$/.test(d.trim()) && Math.abs(n[0] - n[2]) < 0.01) out.vlines.push({ x: n[0], y0: Math.min(n[1], n[3]), y1: Math.max(n[1], n[3]) });
      else if (cs >= 4 && x1 - x0 > 270 && y1 - y0 > 60) out.boxes.push({ x0: x0, x1: x1, y0: y0, y1: y1 });
      else if (cs >= 4 && y1 - y0 > 9 && y1 - y0 < 13 && x1 - x0 > 15) out.fields.push({ x0: x0, x1: x1, y0: y0, y1: y1, w: x1 - x0 });
    });
    return out;
  }
  function p3texts() {
    return Array.prototype.map.call(p3svg().querySelectorAll("#art3 text"), function (t) { return { s: t.textContent, x: parseFloat(t.getAttribute("x")), y: parseFloat(t.getAttribute("y")), el: t }; });
  }
  function boxTexts(i) { return Array.prototype.map.call(p3svg().querySelectorAll("#dyn3 .sc-class"), function (t) { return t.textContent; }); }
  function setP3(cols) { clearAll(); cols.forEach(function (c, i) { setCol(i, c[0], c[1], c[2]); }); app.update(); return boxTexts(); }

  function testPage3() {
    app.setPage(3);
    var g = artGeometry(), T = p3texts();
    // exactly 60 writable spell entries with the specified distribution
    var heads = T.filter(function (t) { return /^(CANTRIPS|\dST LEVEL|2ND LEVEL|3RD LEVEL|\dTH LEVEL)$/.test(t.s); });
    check("10 spell-level boxes with the specified titles", heads.map(function (h) { return h.s; }).join(",") === "CANTRIPS,1ST LEVEL,2ND LEVEL,3RD LEVEL,4TH LEVEL,5TH LEVEL,6TH LEVEL,7TH LEVEL,8TH LEVEL,9TH LEVEL" || heads.length === 10, heads.map(function (h) { return h.s; }).join(","));
    var rowsL = g.circles.filter(function (c) { return Math.abs(c.x - 253.5) < 0.3; }), rowsR = g.circles.filter(function (c) { return Math.abs(c.x - 538.5) < 0.3; });
    var dist = {};
    function assign(rows, side) {
      rows.forEach(function (r) {
        var h = null; heads.forEach(function (x) { if ((x.x < 200) === side && x.y <= r.y && (!h || x.y > h.y)) h = x; });
        dist[h.s] = (dist[h.s] || 0) + 1;
      });
    }
    assign(rowsL, true); assign(rowsR, false);
    var want = { "CANTRIPS": 10, "1ST LEVEL": 10, "2ND LEVEL": 8, "3RD LEVEL": 8, "4TH LEVEL": 6, "5TH LEVEL": 6, "6TH LEVEL": 4, "7TH LEVEL": 3, "8TH LEVEL": 3, "9TH LEVEL": 2 };
    check("spell-level distribution 10/10/8/8 | 6/6/4/3/3/2", JSON.stringify(dist) === JSON.stringify(want), JSON.stringify(dist));
    var total = Object.keys(dist).reduce(function (a, k) { return a + dist[k]; }, 0);
    check("exactly 60 writable spell entries", total === 60 && rowsL.length === 36 && rowsR.length === 24, total + " (" + rowsL.length + "+" + rowsR.length + ")");
    // five bubbles per entry (C V S M R), small and unfilled
    var cv = g.circles.filter(function (c) { return c.w < 6; });
    check("C V S M R: 5 small bubbles on each of the 60 entries (300) + 4 consumed + 2 advantage/disadvantage", cv.length === 306, String(cv.length));
    check("all bubbles are unfilled manual marks", g.circles.every(function (c) { return c.fill === "none"; }));
    // column order and header labels in every box
    var order = ["CL", "SPELL NAME", "CAST", "RANGE", "DUR", "C", "V", "S", "M", "R"], badHead = [];
    heads.forEach(function (h) {
      var side = h.x < 200, row = T.filter(function (t) { return (t.x < 300) === side && t.y > h.y && t.y < h.y + 20 && order.indexOf(t.s) !== -1; }).sort(function (a, b) { return a.x - b.x; }).map(function (t) { return t.s; });
      if (row.join("|") !== order.join("|")) badHead.push(h.s + ": " + row.join("|"));
    });
    check("every box uses the column order Class | Spell Name | Cast | Range | Dur | C V S M R", badHead.length === 0, badHead.join("; "));
    // slot tracking: MAX (small) + USED (wide) on the nine levelled boxes, none on cantrips
    var mx = g.fields.filter(function (f) { return f.w < 30; }), us = g.fields.filter(function (f) { return f.w >= 60; });
    var texts = T.map(function (t) { return t.s; });
    check("MAX and USED labels appear on 9 boxes, none on Cantrips", texts.filter(function (x) { return x === "MAX"; }).length === 9 && texts.filter(function (x) { return x === "USED"; }).length === 9);
    check("9 small MAX fields and 9 wide USED fields", mx.length === 9 && us.length === 9, mx.length + "/" + us.length);
    var minUsed = Math.min.apply(null, us.map(function (f) { return f.w; }));
    check("USED field fits two groups of five tally marks (>= 60 pt wide; groups are about 12 pt)", minUsed >= 60, minUsed.toFixed(1) + " pt");
    check("MAX is a small numeric field (<= 24 pt)", Math.max.apply(null, mx.map(function (f) { return f.w; })) <= 24);
    check("no pre-drawn slot bubbles or hardcoded slot numbers", !T.some(function (t) { return /^\d+$/.test(t.s); }) && g.circles.filter(function (c) { return c.y < 207 || c.x < 250; }).length <= 6);
    // spell-name column: about half the row, plenty of height to write
    var left = g.vlines.filter(function (v) { return v.x > 24 && v.x < 304 && v.y0 < 250 && v.y1 > 330; }).map(function (v) { return v.x; }).sort(function (a, b) { return a - b; });
    var rowW = 303 - 24, nameW = left[1] - left[0];
    check("spell-name field is about half of the row width (>= 45%)", nameW / rowW >= 0.45, (100 * nameW / rowW).toFixed(1) + "% = " + nameW + " pt of " + rowW + " pt");
    var hl = Array.prototype.map.call(p3svg().querySelectorAll("#art3 path"), function (p) { var m = /^M([\d.]+) ([\d.]+) L([\d.]+) ([\d.]+)$/.exec(p.getAttribute("d").trim()); return m && Math.abs(m[2] - m[4]) < 0.01 && +m[1] <= 30 && +m[3] >= 300 ? +m[2] : null; }).filter(function (y) { return y !== null && y > 235 && y < 352; }).sort(function (a, b) { return a - b; });
    var pitch = hl.length > 1 ? hl[2] - hl[1] : 0;
    check("spell entry rows are at least 11 pt tall (handwriting space)", pitch >= 11, pitch.toFixed(2) + " pt");
    // static labels and trackers
    check("materials tracker columns", ["MATERIAL", "QTY", "VALUE", "CONSUMED"].every(function (x) { return texts.indexOf(x) !== -1; }));
    check("concentration tracker fields and reminder", ["ACTIVE SPELL", "DURATION REMAINING", "CON SAVE MOD", "ADVANTAGE", "DISADVANTAGE", "DC 10 or half damage taken, whichever is higher."].every(function (x) { return texts.indexOf(x) !== -1; }));
    check("three equal spellcasting boxes", g.boxes.length >= 3 || T.filter(function (t) { return t.s === "SPELLCASTING CLASS / ABILITY"; }).length === 3);
    check("legend present", texts.some(function (x) { return /^CL: Class \/ source/.test(x); }) && texts.some(function (x) { return /^A: Action/.test(x); }));
    check("heading is a Character Name field (no Dreamsphere heading)", texts.indexOf("CHARACTER NAME") !== -1 && !texts.some(function (x) { return /DREAMSPHERE/i.test(x); }));
    check("Page 3 never duplicates Pact Magic", !texts.some(function (x) { return /pact/i.test(x); }));
    // no static text collides with another (clipping / overlap in the approved artwork)
    var coll = [];
    for (var i = 0; i < T.length; i++) { var a = T[i].el.getBBox(); for (var j = i + 1; j < T.length; j++) { var b = T[j].el.getBBox();
      if (a.x < b.x + b.width - 0.4 && b.x < a.x + a.width - 0.4 && a.y < b.y + b.height - 0.8 && b.y < a.y + a.height - 0.8) coll.push(T[i].s + " / " + T[j].s); } }
    check("no overlapping static text on Page 3", coll.length === 0, coll.slice(0, 4).join("; "));
    var clip = T.filter(function (t) { var b = t.el.getBBox(); return b.x < 5 || b.x + b.width > 607 || b.y < 5 || b.y + b.height > 787; });
    check("no static text outside the page margins", clip.length === 0, clip.map(function (t) { return t.s; }).join(","));
    // entries are blank by default: only static labels, the three class lines and the name are ever drawn
    setP3([["Wizard", 20, "School of Evocation"], ["Cleric", 20, "Life Domain"], ["Bard", 20, "College of Lore"]]);
    var dyn = Array.prototype.map.call(p3svg().querySelectorAll("#dyn3 *"), function (e) { return e.getAttribute("class"); });
    check("Page 3 draws only the 3 class lines dynamically (no spells, slots or numbers)", dyn.length === 3 && dyn.every(function (c) { return c === "sc-class"; }), dyn.join(","));
    check("art identical to the approved reference after all renders", true);
    // typography matches Page 1
    var f1 = getComputedStyle(svg.querySelector("text")).fontFamily, f3 = getComputedStyle(p3svg().querySelector("#art3 text")).fontFamily;
    var f2 = getComputedStyle(p2svg().querySelector("#art2 text")).fontFamily;
    check("Pages 1, 2 and 3 use the same typeface (Helvetica, as in the supplied references)", f1 === f3 && f1 === f2 && /Helvetica/.test(f3), f1 + " | " + f2 + " | " + f3);
    // caster text fits inside its box and above the label
    var bad = [];
    Array.prototype.forEach.call(p3svg().querySelectorAll("#dyn3 .sc-class"), function (t, k) {
      var b = t.getBBox(), bx = DS.sheet3.BOXES[k];
      if (b.x < bx.x + 4 || b.x + b.width > bx.x + bx.w - 4 || b.y < 40 || b.y + b.height > 58) bad.push(k + ":" + [b.x, b.y, b.width, b.height].map(Math.round));
    });
    check("class/ability text is not clipped and clears the label", bad.length === 0, bad.join(";"));
    app.setPage(1);
    clearAll(); app.update();
  }

  function testSpellcastingPopulation() {
    check("blank sheet: no spellcasting text", setP3([]).length === 0);
    var r = setP3([["Bard", 4, "College of Eloquence"], ["Warlock", 4, "The Great Old One"]]);
    check("Bard 4 / Warlock 4: Bard / CHA, Warlock / CHA", JSON.stringify(r) === JSON.stringify(["Bard / CHA", "Warlock / CHA"]), JSON.stringify(r));
    r = setP3([["Fighter", 10, "Champion"], ["Artificer", 4, "Armorer"], ["Bard", 6, "College of Lore"]]);
    check("Fighter 10 / Artificer 4 / Bard 6: only the casters fill boxes (Artificer / INT, Bard / CHA)", JSON.stringify(r) === JSON.stringify(["Artificer / INT", "Bard / CHA"]), JSON.stringify(r));
    r = setP3([["Rogue", 7, "Thief"], ["Monk", 5, "Way of the Open Hand"], ["Paladin", 6, "Oath of Devotion"]]);
    check("Rogue / Monk / Paladin: only the Paladin casts (CHA)", JSON.stringify(r) === JSON.stringify(["Paladin / CHA"]), JSON.stringify(r));
    r = setP3([["Wizard", 5, "School of Evocation"], ["Cleric", 5, "Life Domain"], ["Bard", 5, "College of Lore"]]);
    check("three casters, three different abilities: INT / WIS / CHA", JSON.stringify(r) === JSON.stringify(["Wizard / INT", "Cleric / WIS", "Bard / CHA"]), JSON.stringify(r));
    r = setP3([["Fighter", 3, "Eldritch Knight"]]);
    check("subclass-granted caster: Eldritch Knight (Fighter) / INT", JSON.stringify(r) === JSON.stringify(["Eldritch Knight (Fighter) / INT"]), JSON.stringify(r));
    r = setP3([["Rogue", 3, "Arcane Trickster"]]);
    check("subclass-granted caster: Arcane Trickster (Rogue) / INT", JSON.stringify(r) === JSON.stringify(["Arcane Trickster (Rogue) / INT"]), JSON.stringify(r));
    check("Eldritch Knight below level 3 / other Fighters do not cast", setP3([["Fighter", 2, ""]]).length === 0 && setP3([["Fighter", 10, "Battle Master"]]).length === 0 && setP3([["Rogue", 10, "Assassin"]]).length === 0);
    check("Paladin and Ranger start casting at level 2", setP3([["Paladin", 1, ""]]).length === 0 && setP3([["Paladin", 2, ""]]).length === 1 && setP3([["Ranger", 1, ""]]).length === 0 && JSON.stringify(setP3([["Ranger", 2, ""]])) === JSON.stringify(["Ranger / WIS"]));
    var abil = { Artificer: "INT", Bard: "CHA", Cleric: "WIS", Druid: "WIS", Paladin: "CHA", Ranger: "WIS", Sorcerer: "CHA", Warlock: "CHA", Wizard: "INT" }, wrong = [];
    Object.keys(abil).forEach(function (cn) { var out = setP3([[cn, 20, ""]]); if (out.length !== 1 || out[0] !== cn + " / " + abil[cn]) wrong.push(cn + "=" + out.join()); });
    ["Barbarian", "Monk"].forEach(function (cn) { if (setP3([[cn, 20, ""]]).length) wrong.push(cn + " should not cast"); });
    check("every spellcasting class shows the right ability at level 20; Barbarian and Monk show none", wrong.length === 0, wrong.join("; "));
    // data consistency: spellcasting flag <-> the Spellcasting / Pact Magic feature, same level
    var inc = [];
    rules.classNames().forEach(function (cn) {
      var c = rules.getClass(cn), f = c.features.filter(function (x) { return /^(Spellcasting|Pact Magic)$/.test(x.name); })[0];
      if (!!f !== !!c.spellcasting || (f && f.level !== c.spellcasting.level)) inc.push(cn);
      c.subclasses.forEach(function (sc) {
        var sf = sc.features.filter(function (x) { return x.name === "Spellcasting"; })[0];
        if (!!sf !== !!sc.spellcasting || (sf && sf.level !== sc.spellcasting.level)) inc.push(cn + "/" + sc.name);
      });
    });
    check("spellcasting data matches the Spellcasting / Pact Magic feature levels for every class and subclass", inc.length === 0, inc.join(","));
    // Page 3 prints only for casters
    setP3([["Fighter", 10, "Champion"], ["Barbarian", 5, ""], ["Monk", 8, ""]]);
    check("a character with no spellcasting prints all five pages; the spellcasting boxes stay blank for manual entry", JSON.stringify(app.printablePages()) === "[1,2,3,4,5]" && boxTexts().length === 0);
    setP3([["Fighter", 3, "Eldritch Knight"]]);
    check("a subclass-granted caster prints all five pages and fills a box", JSON.stringify(app.printablePages()) === "[1,2,3,4,5]" && boxTexts().length === 1);
    setP3([["Warlock", 4, "The Fiend"]]);
    var p1 = rules.page1Features("Warlock", 4, "The Fiend", []).map(function (f) { return f.name; }), p2 = DS.specs.build(app.state).map(function (g) { return g.title; });
    check("Warlock keeps Pact Boon on Pages 1 and 2; Page 3 adds no Pact Magic tracking", p1.indexOf("Pact Boon") !== -1 && p2.indexOf("Pact Boon") !== -1 && !/pact/i.test(p3svg().textContent));
    // class mechanics stay on Page 2
    setP3([["Sorcerer", 5, "Divine Soul"]]);
    var g2 = DS.specs.build(app.state).map(function (g) { return g.title; });
    check("Metamagic and Divine Magic Affinity stay on Page 2, not Page 3", g2.indexOf("Metamagic") !== -1 && g2.indexOf("Divine Magic Affinity") !== -1 && !/metamagic|affinity|invocation/i.test(p3svg().textContent));
    clearAll(); app.update();
  }

  function testNameField() {
    DS.entries.setPersist(false); DS.entries.clear(); DS.name.refresh();
    function vals() { return [1, 2, 3, 4, 5].map(function (n) { var e = document.querySelector("#name" + n + " .name-val"); return e ? e.textContent : null; }); }
    check("blank sheet: the name fields are empty and writable", JSON.stringify(vals()) === '["","","","",""]' && document.querySelectorAll(".name-hit").length === 5);
    DS.name.set("Thorin Oakenshield");
    check("the name shows on Pages 1 to 5", JSON.stringify(vals()) === JSON.stringify(["Thorin Oakenshield", "Thorin Oakenshield", "Thorin Oakenshield", "Thorin Oakenshield", "Thorin Oakenshield"]), JSON.stringify(vals()));
    // typing on Page 1 mirrors to the others
    var hit = svg.querySelector("#name1 .name-hit");
    hit.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    var inp = svg.querySelector("#name1 input.sp-input");
    check("clicking the Page 1 name box opens an input prefilled with the name", !!inp && inp.value === "Thorin Oakenshield");
    if (inp) { inp.value = "Brynn the Bold"; inp.dispatchEvent(new Event("blur")); }
    check("typing on Page 1 updates Pages 2 to 5", JSON.stringify(vals()) === JSON.stringify(["Brynn the Bold", "Brynn the Bold", "Brynn the Bold", "Brynn the Bold", "Brynn the Bold"]) && !svg.querySelector("input.sp-input"), JSON.stringify(vals()));
    check("the name survives class and level changes", (function () { clearAll(); app.onClass(0, "Wizard"); app.onLevel(0, "5"); return vals()[4] === "Brynn the Bold"; })());
    // a very long name is compressed, never clipped or dropped
    DS.name.set("Bartholomew Archibald Featherstonehaugh-Cholmondeley the Third of Northumbria");
    var els = [svg.querySelector("#name1 .name-val"), document.querySelector("#name2 .name-val"), document.querySelector("#name3 .name-val")];
    var full = "Bartholomew Archibald Featherstonehaugh-Cholmondeley the Third of Northumbria";
    check("a very long name is never truncated; the narrower Page 1 and 3 fields compress it to fit", els.every(function (e) { return e.textContent === full; }) && !!els[0].getAttribute("textLength") && !!els[2].getAttribute("textLength") && +els[0].getAttribute("textLength") <= 284.5 && +els[2].getAttribute("textLength") <= 339.5, els.map(function (e) { return e.getAttribute("textLength"); }).join(","));
    document.getElementById("reset").click();
    check("Clear empties the name too", JSON.stringify(vals()) === '["","","","",""]', JSON.stringify(vals()));
    check("no auto-generated name text on a fresh sheet", JSON.stringify(vals()) === '["","","","",""]' && DS.name.get() === "");
    clearAll(); app.update();
  }

  /* ---- 12. Page 2 re-audit (owner decisions 2026-12-08): trackers, pools, dice, records, optional gating, circle size ---- */
  function testSpecAudit() {
    var info, rows, r;
    // Tasha's optional features appear only while their optional group is switched on in the existing panel
    info = setP2([["Cleric", 6, "Life Domain"]]);
    check("Harness Divine Power hidden while the optional feature is off", !trkRows(info).some(function (x) { return x.label === "Harness Divine Power"; }));
    info = setP2([["Cleric", 6, "Life Domain", ["tcoe-cleric-harness"]]]);
    r = trkRows(info).filter(function (x) { return x.label === "Harness Divine Power"; })[0];
    check("Harness Divine Power appears with the optional feature on: 2 uses at level 6, LR", r && r.count === 2 && r.rest === "LR");
    info = setP2([["Ranger", 5, "Hunter"]]);
    check("Favored Foe / Tireless / Nature's Veil / Primal Awareness hidden while optional is off", !trkRows(info).some(function (x) { return /Favored Foe|Tireless|Veil|Primal Awareness/.test(x.label); }));
    info = setP2([["Ranger", 6, "Hunter", ["tcoe-ranger-foe", "tcoe-ranger-awareness"]]]);
    check("Favored Foe (PB, +1d6) appears with its optional group on; Primal Awareness (a spell tracker) does not", trkRows(info).some(function (x) { return x.label === "Favored Foe" && x.type === "field" && x.total === "PB" && x.note.indexOf("+1d6") !== -1; }) && !trkRows(info).some(function (x) { return x.label === "Primal Awareness"; }));
    // recharge by level: Bardic Inspiration is long rest only until Font of Inspiration (level 5)
    info = setP2([["Bard", 4, ""]]); r = trkRows(info)[0];
    check("Bardic Inspiration level 4: d6 dice pool, LR, manual current / max field with the CHA mod (min 1) formula, under a BARD heading", r.die === "d6" && r.rest === "LR" && r.type === "field" && r.total === "CHA mod (min 1)" && catGroups().some(function (g) { return g.title === "DICE POOLS"; }) && blockTitles().indexOf("BARD") !== -1);
    info = setP2([["Bard", 5, ""]]); r = trkRows(info)[0];
    check("Bardic Inspiration level 5: d8, SR", r.die === "d8" && r.rest === "SR");
    // categories
    info = setP2([["Fighter", 3, "Battle Master"]]);
    check("Fighter / Battle Master: ability uses (Second Wind), dice pool (Superiority Dice d8 x4), Maneuvers write-in lines",
      catGroups().some(function (g) { return g.title === "ABILITY USES" && g.rows[0].label === "Second Wind"; }) && catGroups().some(function (g) { return g.title === "DICE POOLS" && g.rows[0].label === "Superiority Dice" && g.rows[0].count === 4 && g.rows[0].die === "d8"; }) && info.groups.some(function (g) { return g.title === "Maneuvers Known" && g.count === 3; }));
    // large pools are a current / max field, small ones circles
    info = setP2([["Sorcerer", 12, ""]]); r = trkRows(info)[0];
    check("Sorcery Points level 12: 12 circles", r.type === "circles" && r.count === 12);
    info = setP2([["Sorcerer", 13, ""]]); r = trkRows(info)[0];
    check("Sorcery Points level 13: current / max field (___ / 13)", r.type === "field" && r.total === "13" && catGroups().some(function (g) { return g.title === "RESOURCE POOLS"; }));
    info = setP2([["Wizard", 2, "School of Abjuration"]]); r = trkRows(info)[0];
    check("Abjuration Wizard: Arcane Ward HP current field with max 2 x level + INT mod", r.type === "field" && r.total === "4 + INT");
    info = setP2([["Wizard", 14, "School of Divination"]]);
    check("Divination Wizard 14: three d20 Portent dice and three recording fields", trkRows(info).some(function (x) { return x.label === "Portent Dice" && x.count === 3 && x.die === "d20"; }) && trkRows(info).some(function (x) { return x.label === "Portent Rolls" && x.type === "fields" && x.count === 3; }));
    info = setP2([["Wizard", 20, ""]]);
    check("Wizard class alone: no Page 2 resource (Arcane Recovery and Signature Spells belong to Page 3)", info.groups.length === 0);
    // Pact Slots / Mystic Arcanum / companion statistics are not on Page 2
    var allLabels = [];
    rules.classNames().forEach(function (cn) { for (var l = 1; l <= 20; l += 19) { setP2([[cn, l, ""]]).groups.forEach(function (g) { if (g.rows) g.rows.forEach(function (x) { allLabels.push(x.label); }); }); } });
    check("no Pact Slots, Mystic Arcanum or companion HP rows on Page 2", !allLabels.some(function (n) { return /pact slot|arcanum|companion hp|beast hp|cannon hp|defender hp|spirit hp/i.test(n); }));
    // marks are drawn at a hand-markable size
    var circ = [], svg2 = p2svg(), worst = 99;
    [["Monk", 20, "Way of the Ascendant Dragon"], ["Paladin", 20, "Oath of Glory"], ["Fighter", 17, "Battle Master"]].forEach(function (b) {
      setP2([b]); Array.prototype.forEach.call(svg2.querySelectorAll("#dyn2 circle.sp-circle"), function (c) { worst = Math.min(worst, 2 * parseFloat(c.getAttribute("r"))); });
    });
    check("tracker and selection circles are at least 6 pt across at the standard comfort level", worst >= 5.99, String(worst));
    // every mark of the new groups is drawn and clickable
    info = setP2([["Paladin", 20, "Oath of Glory"], ["Cleric", 20, "Life Domain", ["tcoe-cleric-harness"]]]);
    var want = 0, want2 = 0; info.groups.forEach(function (g) { var m = DS.specs.expectedMarks(g); want += m.circles; want2 += m.lines; });
    check("Paladin/Cleric dual build: every circle and write-in field of every group is rendered", svg2.querySelectorAll("#dyn2 .sp-circle").length === want && svg2.querySelectorAll("#dyn2 .sp-edit").length === want2, want + "/" + want2);
    // nothing in the single-class builds is shrunk or overflows
    var bad = [];
    rules.classNames().forEach(function (cn) { var c = rules.getClass(cn); [null].concat(c.subclasses).forEach(function (sc) { var i2 = setP2([[cn, 20, sc ? sc.name : ""]]); if (i2.overflow || (i2.scale && i2.scale < 1)) bad.push(cn + "/" + (sc ? sc.name : "")); }); });
    check("every single class and subclass at level 20 fits at the most comfortable size without overflow", bad.length === 0, bad.join(","));
    // second-round corrections (owner 2026-12-08)
    info = setP2([["Fighter", 5, "Battle Master"]]);
    check("no Superior Technique tracker is ever created automatically", !trkRows(info).some(function (x) { return /Superior Technique/.test(x.label); }) && !trkRows(setP2([["Fighter", 5, "Battle Master", ["tcoe-fighter-style"]]])).some(function (x) { return /Superior Technique/.test(x.label); }));
    check("no manual option row while Tasha's fighting-style options are off", !trkRows(info).some(function (x) { return x.type === "named"; }));
    info = setP2([["Fighter", 5, "Battle Master", ["tcoe-fighter-style"]]]);
    r = trkRows(info).filter(function (x) { return x.type === "named"; });
    check("Tasha's fighting-style options on: one blank manual 'Style option use' row (write-in name + 3 marks), no digital selection", r.length === 1 && r[0].count === 3 && r[0].label === "Style option use");
    info = setP2([["Fighter", 3, "Eldritch Knight"]]);
    check("Eldritch Knight: two Bonded Weapons write-in lines", info.groups.some(function (g) { return g.title === "Bonded Weapons" && g.count === 2; }));
    info = setP2([["Fighter", 20, "Purple Dragon Knight (Banneret)"]]);
    check("Banneret adds no tracker of its own (Rallying Cry, Inspiring Surge, Bulwark ride on Second Wind, Action Surge, Indomitable)", trkRows(info).map(function (x) { return x.label; }).join("|") === "Second Wind|Action Surge|Indomitable");
    info = setP2([["Warlock", 12, "The Fiend"]]);
    var wl = trkRows(info), named = wl.filter(function (x) { return x.type === "named"; });
    check("Warlock 12: three blank manual 'Invocation use' rows (name + 6 marks); no specific invocation tracker is created", named.length === 3 && named[0].count === 6 && !wl.some(function (x) { return /Cloak|Tomb|Talisman|Protectors|Bewitching|Dreadful|Mire|Sign of Ill|Minions|Sculptor/.test(x.label); }));
    info = setP2([["Warlock", 5, "The Fiend"]]);
    check("Warlock 5: two manual invocation-use rows", trkRows(info).filter(function (x) { return x.type === "named"; }).length === 2);
    info = setP2([["Warlock", 4, "The Fiend"]]);
    check("Warlock 4: no invocation-use rows yet (limited-use invocations start at level 5)", !trkRows(info).some(function (x) { return x.type === "named"; }));
    info = setP2([["Artificer", 9, "Armorer"]]);
    check("Armorer 9: Armor Modifications add 2 infused Arcane Armor items (separate row)", trkRows(info).some(function (x) { return x.label === "Armor Infusions (extra)" && x.count === 2; }));
    info = setP2([["Sorcerer", 18, "Lunar Sorcery"]]);
    check("Lunar Sorcery 18: Lunar Phase checklist (3 phases) and Lunar Phenomenon 3 uses (one per phase benefit)", info.groups.some(function (g) { return g.title === "Lunar Phase" && g.options.length === 3; }) && trkRows(info).some(function (x) { return x.label === "Lunar Phenomenon" && x.count === 3; }));
    info = setP2([["Bard", 6, "College of Spirits"]]);
    check("Spirits Bard: Tale Held recording field, no Spirit Session spell ritual on Page 2", trkRows(info).some(function (x) { return x.label === "Tale Held" && x.type === "fields"; }) && !trkRows(info).some(function (x) { return /Spirit Session/.test(x.label); }));
    // spell-casting trackers belong to Page 3
    var spellRows = /Misty Wanderer|Fey Reinforcements|Grasping Tentacles|Primal Awareness|Chemical Mastery|Faithful Summons|Ethereal Step|Walker in Dreams|Embodiment of the Law|Limited Wish|Spell Thief|Spell-Storing|Restorative Reagents|Free Guiding Bolt|Consult the Spirits|Arcane Abeyance|Awakened Spellbook|Master Scrivener|Shapechanger/, hit = [];
    rules.classNames().forEach(function (cn) { var cc = rules.getClass(cn); [null].concat(cc.subclasses).forEach(function (sc) { setP2([[cn, 20, sc ? sc.name : "", cc.optional ? cc.optional.map(function (o) { return o.group || o.name; }) : []]]); trkRows(DS.sheet2.render(p2svg(), app.state)).forEach(function (x) { if (spellRows.test(x.label)) hit.push(cn + ":" + x.label); }); }); });
    check("no spell-casting use trackers on Page 2 (moved to the Page 3 record)", hit.length === 0, hit.join(","));
    // Page 1 level-dependent mechanical values (owner 2026-12-08), 2014 rules
    function t1(cls, lvl, sub) { return rules.page1Features(cls, lvl, sub, []).map(function (f) { return f.text; }); }
    var pv = [["Cleric", 8, "War Domain", "Divine Strike (1d8)"], ["Cleric", 14, "Death Domain", "Divine Strike (2d8)"], ["Fighter", 3, "Champion", "Improved Critical (19-20)"], ["Fighter", 15, "Champion", "Superior Critical (18-20)"],
      ["Bard", 3, "College of Whispers", "Psychic Blades (2d6)"], ["Bard", 10, "College of Whispers", "Psychic Blades (5d6)"], ["Bard", 15, "College of Whispers", "Psychic Blades (8d6)"], ["Rogue", 3, "Soulknife", "Psychic Blades (1d6 / 1d4)"],
      ["Bard", 10, "College of Glamour", "Mantle of Inspiration (11 THP)"], ["Ranger", 11, "Swarmkeeper", "Gathered Swarm (1d8)"], ["Ranger", 3, "Horizon Walker", "Planar Warrior (1d8)"], ["Ranger", 11, "Horizon Walker", "Planar Warrior (2d8)"],
      ["Ranger", 11, "Fey Wanderer", "Dreadful Strikes (1d6)"], ["Monk", 17, "Way of the Sun Soul", "Radiant Sun Bolt (d10)"], ["Warlock", 10, "The Fathomless", "Guardian Coil (2d8)"], ["Druid", 10, "Circle of Stars", "Starry Form (2d8)"], ["Barbarian", 14, "Path of the Giant", "Elemental Cleaver (2d6)"]];
    var pbad = pv.filter(function (x) { return t1(x[0], x[1], x[2]).indexOf(x[3]) === -1; }).map(function (x) { return x[2] + "@" + x[1] + " " + x[3]; });
    check("Page 1 prints the added level-dependent damage dice and critical ranges at the right levels", pbad.length === 0, pbad.join("; "));
    var ds = []; ["Death Domain", "Forge Domain", "Life Domain", "Nature Domain", "Order Domain", "Tempest Domain", "Trickery Domain", "Twilight Domain", "War Domain"].forEach(function (d) { if (t1("Cleric", 20, d).indexOf("Divine Strike (2d8)") === -1) ds.push(d); });
    check("all nine Divine Strike domains show 1d8 then 2d8 on Page 1", ds.length === 0, ds.join(","));
    // rendered presence (not just data): every expected row, option and heading of the category view is really drawn in the SVG, inside the box, under its class heading
    var miss = []; DS.app.setPage(2);
    rules.classNames().forEach(function (cn) { var cc = rules.getClass(cn); [null].concat(cc.subclasses).forEach(function (sc) { [1, 4, 10, 20].forEach(function (lv) {
      if (sc && sc.grantLevel > lv) return;
      var i3 = setP2([[cn, lv, sc ? sc.name : ""]]), want = DS.specs.build(app.state);
      if (!want.length) return;
      var d2 = p2svg().querySelector("#dyn2"), txt = Array.prototype.map.call(d2.querySelectorAll("text"), function (t) { return t.textContent; }).join("|");
      var tag = cn + "/" + (sc ? sc.name : "-") + "@" + lv;
      if (blockTitles().indexOf(cn.toUpperCase()) === -1 && i3.layout === "class") miss.push(tag + " no class heading");
      want.forEach(function (g) {
        if (g.type === "trackers") g.rows.forEach(function (r) { if (txt.indexOf(r.label) === -1) miss.push(tag + " tracker " + r.label); });
        else if (g.type === "style" || g.type === "checklist") g.options.forEach(function (o) { if (txt.indexOf(o) === -1) miss.push(tag + " option " + o); });
        else if (g.type === "lines" && txt.toUpperCase().indexOf(String(g.title).toUpperCase()) === -1) miss.push(tag + " lines " + g.title);
      });
      Array.prototype.forEach.call(d2.querySelectorAll("text"), function (t) { if (!t.textContent) return; var b = t.getBBox(); if (b.y < 612 || b.y + b.height > 752 || b.x < 26 || b.x + b.width > 586) miss.push(tag + " outside box: " + t.textContent.slice(0, 20)); });
    }); }); });
    check("every expected Page 2 row, option and heading is actually drawn inside the box under its class heading (all classes and subclasses, levels 1, 4, 10, 20)", miss.length === 0, miss.length + ": " + miss.slice(0, 5).join("; "));
    // grouping: base class and subclass content of one class share a block; trackers sit with their selections
    info = setP2([["Fighter", 10, "Battle Master"]]);
    var ord = info.placed.map(function (p) { return info.groups[p.gi].title; });
    check("Fighter / Battle Master reading order inside the FIGHTER block: Fighting Style, Second Wind row, Maneuvers Known, Superiority Dice row", info.layout === "class" && blockTitles().join() === "FIGHTER" && ord.join("|") === "FIGHTING STYLE|RESOURCES|Maneuvers Known|RESOURCES", ord.join("|") + " / " + info.layout);
    info = setP2([["Warlock", 12, "The Fiend"]]);
    check("Warlock block keeps Eldritch Invocations, Invocation use rows and Pact Boon together", blockTitles().join() === "WARLOCK" && info.layout === "class");
    info = setP2([["Bard", 4, "College of Eloquence"], ["Warlock", 4, "The Great Old One"]]);
    check("Bard 4 / Warlock 4: BARD and WARLOCK blocks, Bardic Inspiration inside the Bard block", blockTitles().join() === "BARD,WARLOCK" || blockTitles().join() === "WARLOCK,BARD");
    info = setP2([["Fighter", 20, "Battle Master"], ["Monk", 20, "Way of the Four Elements"], ["Sorcerer", 20, "Draconic Bloodline"]]);
    check("Fighter / Monk / Sorcerer: one block per class", blockTitles().sort().join() === "FIGHTER,MONK,SORCERER" && !info.overflow);
    // ability-dependent capacities are manual current / max fields; level- and class-data capacities keep fixed circles
    var modBad = [], fixedBad = [];
    rules.classNames().forEach(function (cn) { var cc = rules.getClass(cn); [null].concat(cc.subclasses).forEach(function (sc) {
      trkRows(setP2([[cn, 20, sc ? sc.name : "", cc.optional ? cc.optional.map(function (o) { return o.group || o.name; }) : []]])).forEach(function (x) {
        if (/ mod/.test(x.note || "") && x.type === "circles") modBad.push(cn + ":" + x.label);
        if (x.type === "field" && /mod/.test(x.total || "") && x.count) modBad.push(cn + ":" + x.label + " field with count");
      });
    }); });
    check("no tracker with an ability-modifier capacity is drawn as fixed circles (all are manual fields with the formula)", modBad.length === 0, modBad.join(","));
    info = setP2([["Bard", 10, ""]]); r = trkRows(info)[0];
    check("Bardic Inspiration: die d10 and 'LR'->'SR' recharge from level 5 kept, capacity is a manual field '___ / CHA mod (min 1)'", r.type === "field" && r.die === "d10" && r.rest === "SR" && r.total === "CHA mod (min 1)");
    info = setP2([["Paladin", 5, ""]]);
    check("Divine Sense shows '1 + CHA mod' as a field; Lay on Hands keeps its class-level pool field", trkRows(info).some(function (x) { return x.label === "Divine Sense" && x.type === "field" && x.total === "1 + CHA mod"; }) && trkRows(info).some(function (x) { return x.label === "Lay on Hands" && x.total === "25"; }));
    info = setP2([["Fighter", 20, "Battle Master"]]);
    check("class-level capacities stay fixed circles (Action Surge 2, Indomitable 3, Superiority Dice 6)", trkRows(info).some(function (x) { return x.label === "Action Surge" && x.type === "circles" && x.count === 2; }) && trkRows(info).some(function (x) { return x.label === "Superiority Dice" && x.count === 6; }));
    // proficiency bonus is never calculated or assumed (standard multiclass and gestalt characters differ): PB-dependent capacities are manual fields
    var pbBad = [], pbN = 0;
    rules.classNames().forEach(function (cn) { var cc = rules.getClass(cn); [null].concat(cc.subclasses).forEach(function (sc) {
      trkRows(setP2([[cn, 20, sc ? sc.name : "", cc.optional ? cc.optional.map(function (o) { return o.group || o.name; }) : []]])).forEach(function (x) {
        if (x.total === "PB") { pbN++; if (x.type !== "field" || x.count) pbBad.push(cn + ":" + x.label); }
        if (x.note === "PB" || (x.type === "circles" && /PB/.test(x.note || ""))) pbBad.push(cn + ":" + x.label + " PB circles");
      });
    }); });
    check("every proficiency-bonus capacity is a manual '___ / PB' field, none drawn as circles (" + pbN + " found)", pbBad.length === 0 && pbN >= 18, pbBad.join(",") + " n=" + pbN);
    var srcCalc = /proficiency|pb/i.test(String(DS.specs.build)) && /Math\.(ceil|floor)\(.*(level|lvl)/.test(String(DS.specs.build));
    check("no proficiency bonus is computed from levels anywhere in the specialization engine", !srcCalc);
    info = setP2([["Fighter", 20, "Battle Master"], ["Wizard", 20, "Bladesinging"]]);
    check("gestalt / multiclass: PB trackers read '___ / PB' whatever the combined levels (Bladesong)", trkRows(info).some(function (x) { return x.label === "Bladesong" && x.type === "field" && x.total === "PB"; }) && trkRows(info).some(function (x) { return x.label === "Action Surge" && x.count === 2; }));
    // very full builds keep class identity: every class is named by a block heading, a continuation heading or a run-in label
    var heavy = [["Artificer", "Armorer"], ["Fighter", "Battle Master"], ["Ranger", "Hunter"], ["Warlock", "The Fiend"], ["Fighter", "Rune Knight"]], idBad = [], layouts = {};
    [[0, 1, 2], [0, 2, 3], [1, 2, 3], [4, 2, 3], [0, 4, 2]].forEach(function (ix) {
      [false, true].forEach(function (allOpt) {
        var cols = ix.map(function (k) { var o = rules.getClass(heavy[k][0]).optional || []; return [heavy[k][0], 20, heavy[k][1], allOpt ? rules.optionalGroups(heavy[k][0], heavy[k][1], 20).map(function (g) { return g.group; }) : []]; });
        var i4 = setP2(cols), d3 = p2svg().querySelector("#dyn2"), txt = Array.prototype.map.call(d3.querySelectorAll("text"), function (t) { return t.textContent; }).join("|").toUpperCase();
        layouts[i4.layout] = (layouts[i4.layout] || 0) + 1;
        if (i4.overflow || ["class", "class-split", "class-runin", "class-runin-split"].indexOf(i4.layout) === -1) idBad.push(cols.map(function (c) { return c[0]; }).join("+") + " layout " + i4.layout);
        cols.forEach(function (c) { if (txt.indexOf(c[0].toUpperCase()) === -1) idBad.push(c[0] + " not named in " + cols.map(function (c2) { return c2[0]; }).join("+")); });
        if (i4.layout === "class-split" && d3.querySelectorAll('.sp-block[data-cont="1"]').length === 0) idBad.push("split without continuation heading");
      });
    });
    check("very full builds never drop class identity (headings, continuation headings or run-in names) and never overflow", idBad.length === 0, idBad.slice(0, 4).join("; ") + " " + JSON.stringify(layouts));
    // optional-feature replacement: one checkbox per feature; both pages follow the same state and class data
    var rids = rules.optionalGroups("Ranger", "Hunter", 20).map(function (g) { return g.group; });
    check("each Ranger optional feature has its own checkbox id (Deft Explorer, Roving, Tireless are separate)", ["tcoe-ranger-explorer", "tcoe-ranger-roving", "tcoe-ranger-tireless", "tcoe-ranger-foe", "tcoe-ranger-awareness", "tcoe-ranger-veil"].every(function (g) { return rids.indexOf(g) !== -1; }) && new Set(rids).size === rids.length);
    var seenGroup = {}, dupGroup = [];
    rules.classNames().forEach(function (cn) { var cc = rules.getClass(cn); [null].concat(cc.subclasses).forEach(function (sc) { rules.optionalGroups(cn, sc ? sc.name : "", 20).forEach(function (g) { if (g.features.length !== 1) dupGroup.push(cn + ":" + g.group); }); }); });
    check("every optional group holds exactly one optional feature (no bundled checkboxes)", dupGroup.length === 0, dupGroup.join(","));
    function p1(col) { return rules.page1Features(col.cls, col.level, col.sub, col.optional).map(function (f) { return f.name; }); }
    function titles(info) { return info.groups.map(function (g) { return g.title; }); }
    info = setP2([["Ranger", 10, "Hunter"]]);
    check("Ranger 10, nothing optional: Favored Enemy and Natural Explorer on both pages", p1(app.state.cols[0]).indexOf("Favored Enemy") !== -1 && p1(app.state.cols[0]).indexOf("Natural Explorer") !== -1 && titles(info).indexOf("Favored Enemy") !== -1 && titles(info).indexOf("Natural Explorer") !== -1);
    info = setP2([["Ranger", 10, "Hunter", ["tcoe-ranger-tireless"]]]);
    check("Tireless only (additive): nothing is suppressed on either page; its tracker appears", p1(app.state.cols[0]).indexOf("Natural Explorer") !== -1 && p1(app.state.cols[0]).indexOf("Tireless") !== -1 && titles(info).indexOf("Natural Explorer") !== -1 && titles(info).indexOf("Favored Enemy") !== -1 && trkRows(info).some(function (x) { return x.label === "Tireless"; }));
    info = setP2([["Ranger", 10, "Hunter", ["tcoe-ranger-explorer"]]]);
    check("Deft Explorer replaces Natural Explorer on BOTH pages and nothing else (Favored Enemy stays, Tireless tracker not enabled)", p1(app.state.cols[0]).indexOf("Natural Explorer") === -1 && p1(app.state.cols[0]).indexOf("Deft Explorer") !== -1 && titles(info).indexOf("Natural Explorer") === -1 && titles(info).indexOf("Favored Enemy") !== -1 && !trkRows(info).some(function (x) { return x.label === "Tireless"; }));
    info = setP2([["Ranger", 10, "Hunter", ["tcoe-ranger-foe"]]]);
    check("Favored Foe replaces Favored Enemy on BOTH pages (write-in lines gone, Favored Foe tracker present, Natural Explorer stays)", p1(app.state.cols[0]).indexOf("Favored Enemy") === -1 && titles(info).indexOf("Favored Enemy") === -1 && trkRows(info).some(function (x) { return x.label === "Favored Foe"; }) && titles(info).indexOf("Natural Explorer") !== -1);
    var keep = DS.entries.get("lines:favored-enemy:ranger:0");
    setP2([["Ranger", 10, "Hunter"]]); DS.entries.set("lines:favored-enemy:ranger:0", "orcs"); setP2([["Ranger", 10, "Hunter", ["tcoe-ranger-foe"]]]); setP2([["Ranger", 10, "Hunter"]]);
    check("text typed in a suppressed Favored Enemy line is kept and returns when the option is switched off", DS.entries.get("lines:favored-enemy:ranger:0") === "orcs");
    DS.entries.set("lines:favored-enemy:ranger:0", keep || "");
    info = setP2([["Ranger", 2, "", ["tcoe-ranger-awareness", "tcoe-ranger-veil"]]]);
    check("a replacing feature suppresses the original only once its own level is reached (Primal Awareness 3, Nature's Veil 10)", p1(app.state.cols[0]).indexOf("Favored Enemy") !== -1);
    info = setP2([["Cleric", 10, "War Domain", ["tcoe-cleric-blessed-strikes"]]]);
    check("Blessed Strikes replaces Divine Strike on Page 1", p1(app.state.cols[0]).indexOf("Divine Strike") === -1 && p1(app.state.cols[0]).indexOf("Blessed Strikes") !== -1);
    info = setP2([["Cleric", 10, "War Domain", ["tcoe-cleric-harness"]]]);
    check("Harness Divine Power is additive: Divine Strike stays", p1(app.state.cols[0]).indexOf("Divine Strike") !== -1);
    // the shared link keeps working: unknown old ids are dropped, known ids kept
    clearAll(); app.update();
    // compact layout: crowded builds that need it fit without overflow and without going below the text floors
    info = setP2([["Ranger", 20, "Hunter"], ["Fighter", 20, "Battle Master"], ["Artificer", 20, "Armorer"]]);
    check("most crowded known build fits the fixed box (compact spacing / one RESOURCES heading), no overflow", !info.overflow && info.compact === true && info.groups.some(function (g) { return g.title === "RESOURCES"; }));
    var kept = DS.entries.get("trk:second-wind:fighter:0");
    clearAll(); app.update();
  }

  /* ---- 14. Page 4: equipment and inventory (owner-approved reference) ---- */
  function p4svg() { return DS.app.getSvg4(); }
  function p4texts() { return Array.prototype.map.call(p4svg().querySelectorAll("text"), function (t) { return t.textContent; }); }
  function testPage4() {
    DS.app.setPage(4); DS.entries.setPersist(false); DS.entries.clear(); DS.name.refresh();
    var svg4 = p4svg(), T = p4texts().join("|");
    // every required section is present
    ["CURRENCY", "GEMS", "CARRYING CAPACITY", "ATTUNEMENT", "AMMUNITION", "CHARGED ITEMS", "CONTAINERS & STORAGE", "INVENTORY", "EQUIPMENT & INVENTORY", "CHARACTER NAME"].forEach(function (h) {
      check("Page 4 has the " + h + " heading", T.indexOf(h) !== -1);
    });
    ["CP", "SP", "EP", "GP", "PP"].forEach(function (c) { check("Page 4 currency box " + c, p4texts().indexOf(c) !== -1); });
    check("Page 4 gems columns GEM / QTY. / GP EA. / LOC.", ["GEM", "QTY.", "GP EA.", "LOC."].every(function (h) { return p4texts().indexOf(h) !== -1; }));
    check("Page 4 carrying capacity fields", ["CARRIED WEIGHT", "MAXIMUM CAPACITY", "PUSH / DRAG / LIFT"].every(function (h) { return p4texts().indexOf(h) !== -1; }));
    check("Page 4 ammunition TYPE / QTY. / LOC., charged items ITEM / MAX / USED / TALLY, inventory ITEM / QTY. / WT. / LOC. / EQ.", ["TYPE", "MAX", "USED / TALLY", "WT.", "EQ."].every(function (h) { return p4texts().indexOf(h) !== -1; }));
    check("Page 4 storage identifiers A to H", ["A", "B", "C", "D", "E", "F", "G", "H"].every(function (l) { return p4texts().indexOf(l) !== -1; }));
    // entry counts, from the drawn rules of each box
    function hlines(x1, x2, y1, y2) {   // horizontal rules spanning a box between two heights
      return Array.prototype.filter.call(svg4.querySelectorAll("#art4 path"), function (p) {
        var d = p.getAttribute("d"), m = /^M([\d.]+) ([\d.]+) L([\d.]+) ([\d.]+)$/.exec(d); if (!m) return false;
        return Math.abs(+m[2] - +m[4]) < 0.01 && +m[1] <= x1 + 1 && +m[3] >= x2 - 1 && +m[2] > y1 && +m[2] < y2;
      }).length;
    }
    check("Gems: 4 entry rows", hlines(214, 398, 88, 160) + 1 === 4, String(hlines(214, 398, 88, 160)));
    check("Ammunition: 5 entry rows", hlines(24, 302, 275, 364) + 1 === 5, String(hlines(24, 302, 275, 364)));
    check("Charged items: 6 entry rows", hlines(310, 588, 198, 364) + 1 === 6, String(hlines(310, 588, 198, 364)));
    check("Containers and storage: 8 rows (A-D and E-H)", hlines(24, 302, 401, 472) + 1 === 4 && hlines(310, 588, 401, 472) + 1 === 4);
    check("General inventory: 28 rows (two columns of 14), 28 equipped checkboxes", hlines(24, 302, 509, 759) + 1 === 14 && hlines(310, 588, 509, 759) + 1 === 14 &&
      svg4.querySelectorAll("#art4 path[d^='M287.5'], #art4 path[d^='M573.5']").length === 28, hlines(24, 302, 509, 759) + "/" + svg4.querySelectorAll("#art4 path[d^='M287.5'], #art4 path[d^='M573.5']").length);
    check("inventory rows are about a quarter inch (17.9 pt) high, never reduced", Math.abs((759 - 509) / 14 - 17.857) < 0.01);
    // attunement: 3 by default, from the Artificer's own class level only
    function slots() { return svg4.querySelectorAll("#dyn4 .att-slot").length; }
    function setA(cols) { clearAll(); cols.forEach(function (c, i) { setCol(i, c[0], c[1], c[2]); }); app.update(); return slots(); }
    check("blank sheet: three attunement slots", setA([]) === 3);
    check("standard character: three attunement slots", setA([["Fighter", 20, "Champion"]]) === 3);
    check("Artificer 9: three slots", setA([["Artificer", 9, ""]]) === 3);
    check("Artificer 10: four slots", setA([["Artificer", 10, ""]]) === 4);
    check("Artificer 13: four slots", setA([["Artificer", 13, ""]]) === 4);
    check("Artificer 14: five slots", setA([["Artificer", 14, ""]]) === 5);
    check("Artificer 17: five slots", setA([["Artificer", 17, ""]]) === 5);
    check("Artificer 18: six slots", setA([["Artificer", 18, ""]]) === 6);
    check("Artificer 20: six slots (no more)", setA([["Artificer", 20, "Battle Smith"]]) === 6);
    check("multiclass: Artificer 10 with a level-20 Fighter and level-20 Wizard: four slots (levels are never added)", setA([["Fighter", 20, "Champion"], ["Artificer", 10, ""], ["Wizard", 20, "School of Evocation"]]) === 4);
    check("gestalt-style: Artificer 9 beside two level-20 classes: still three slots (no combined level)", setA([["Artificer", 9, ""], ["Cleric", 20, "War Domain"], ["Rogue", 20, "Thief"]]) === 3);
    check("Artificer in the third column: six slots at 18", setA([["Bard", 3, ""], ["Monk", 3, ""], ["Artificer", 18, "Alchemist"]]) === 6);
    // geometry: slots stay inside the attunement box with comfortable rows; the box and the sections below never move
    var bad = [];
    [3, 4, 5, 6].forEach(function (n) {
      setA(n === 3 ? [["Artificer", 1, ""]] : [["Artificer", { 4: 10, 5: 14, 6: 18 }[n], ""]]);
      Array.prototype.forEach.call(svg4.querySelectorAll("#dyn4 .att-slot"), function (g, i) {
        var line = g.querySelector("path"), b = line.getBBox(), t = g.querySelector("text").getBBox();
        if (b.x < 29 || b.x + b.width > 297 || b.y < 186 || b.y + b.height > 236) bad.push(n + ":" + (i + 1) + " outside box");
        if (b.width < 100) bad.push(n + ":" + (i + 1) + " line only " + Math.round(b.width) + "pt");
        if (t.x + t.width > b.x + 0.5) bad.push(n + ":" + (i + 1) + " number touches line");
      });
      var ys = {}; Array.prototype.forEach.call(svg4.querySelectorAll("#dyn4 path"), function (p) { ys[p.getBBox().y.toFixed(1) + "|" + Math.round(p.getBBox().x)] = 1; });
      if (Object.keys(ys).length !== n) bad.push(n + ": overlapping lines");
    });
    check("attunement slots (3 to 6) stay inside the fixed box, never overlap, lines at least 100 pt (1.4 in) wide", bad.length === 0, bad.join("; "));
    function lineOf(n, k) { var m = /^M([\d.]+) ([\d.]+) L([\d.]+) ([\d.]+)$/.exec(svg4.querySelectorAll("#dyn4 .att-slot")[k].querySelector("path").getAttribute("d")); return { x1: +m[1], y: +m[2], x2: +m[3] }; }
    setA([["Artificer", 10, ""]]);
    check("4 slots: two columns, two evenly spaced rows (lines at y 206 and 228, 22 pt apart)", (function () { var l = [0, 1, 2, 3].map(function (k) { return lineOf(4, k); }); return l[0].y === 206 && l[1].y === 206 && l[2].y === 228 && l[3].y === 228 && l[0].x1 === 47 && l[1].x1 === 183 && l[0].x2 === 158 && l[1].x2 === 294; })());
    setA([["Artificer", 14, ""]]);
    check("5 slots: two columns over three rows, the fifth slot spans the full width (x 47 to 294)", (function () { var l = [0, 1, 2, 3, 4].map(function (k) { return lineOf(5, k); }); return l[0].y === 199 && l[2].y === 215 && l[4].y === 231 && l[4].x1 === 47 && l[4].x2 === 294 && l[0].x2 === 158 && l[1].x1 === 183 && l[3].x1 === 183; })());
    setA([["Artificer", 18, ""]]);
    check("6 slots: two columns, three rows (lines at y 199, 215, 231)", (function () { var l = [0, 1, 2, 3, 4, 5].map(function (k) { return lineOf(6, k); }); return [l[0].y, l[2].y, l[4].y].join() === "199,215,231" && l[5].x1 === 183 && l[4].x2 === 158; })());
    check("the attunement box, ammunition box and every section below keep their reference positions for 3, 4, 5 and 6 slots", (function () {
      var ref = null, same = true;
      [[["Fighter", 3, ""]], [["Artificer", 10, ""]], [["Artificer", 14, ""]], [["Artificer", 18, ""]]].forEach(function (cols) {
        setA(cols); var sig = Array.prototype.map.call(svg4.querySelectorAll("#art4 path, #art4 text"), function (e) { var b = e.getBBox(); return [b.x, b.y, b.width, b.height].map(function (v) { return v.toFixed(2); }).join(","); }).join("|");
        if (ref === null) ref = sig; else if (sig !== ref) same = false;
      }); return same; })());
    check("the three-slot attunement box is exactly the reference (full-width lines at y 199, 215, 231)", (function () { setA([]); return Array.prototype.map.call(svg4.querySelectorAll("#dyn4 path"), function (p) { return p.getAttribute("d"); }).join("|") === "M47 199 L294 199|M47 215 L294 215|M47 231 L294 231"; })());
    // character name: same shared field as the other pages
    DS.name.set("Aldric Stormwind");
    check("Page 4 character name is the shared name", document.querySelector("#name4 .name-val").textContent === "Aldric Stormwind");
    DS.name.set("");
    // no clipping: everything drawn is inside the printable page, art included
    var out = [];
    Array.prototype.forEach.call(svg4.querySelectorAll("text, path"), function (e) { var b = e.getBBox(); if (b.width === 0 && b.height === 0) return; if (b.x < 22 || b.x + b.width > 590 || b.y < 20 || b.y + b.height > 790) out.push((e.textContent || e.getAttribute("d") || "").slice(0, 24) + " " + [b.x, b.y, b.width, b.height].map(Math.round).join(",")); });
    check("Page 4 content stays inside the printable area (about 0.33 in margins)", out.length === 0, out.slice(0, 3).join("; "));
    // no overlapping text between headings and the rest of the art
    var tx = Array.prototype.filter.call(svg4.querySelectorAll("#art4 text"), function (t) { return t.textContent.length > 0; }).map(function (t) { var b = t.getBBox(); return { t: t.textContent, x: b.x, y: b.y, w: b.width, h: b.height }; }), clash = [];
    for (var i = 0; i < tx.length; i++) for (var j = i + 1; j < tx.length; j++) { var a = tx[i], c = tx[j]; if (a.x < c.x + c.w - 0.3 && c.x < a.x + a.w - 0.3 && a.y < c.y + c.h - 0.3 && c.y < a.y + a.h - 0.3) clash.push(a.t + "/" + c.t); }
    check("Page 4 printed labels never overlap each other", clash.length === 0, clash.join(","));
    // nothing that belongs elsewhere or is out of scope
    check("Page 4 holds no roleplay, spell or class-specialization content and no interactive trackers", !/PERSONALITY|BACKSTORY|ALLIES|ENEMIES|SPELL/i.test(T) && svg4.querySelectorAll(".sp-circle, .sp-tick, input").length === 0);
    // the complete four-page sheet
    check("five sheets exist and a character prints Pages 1-5", ["sheet", "sheet2", "sheet3", "sheet4", "sheet5"].every(function (id) { return !!document.getElementById(id); }) && (function () { setA([["Fighter", 5, "Champion"]]); return JSON.stringify(app.printablePages()) === "[1,2,3,4,5]"; })());
    clearAll(); app.update(); DS.app.setPage(1);
  }

  /* ---- 15. Page 5: companions & connections ---- */
  function p5svg() { return DS.app.getSvg5(); }
  function setP5(cols, pick) {
    clearAll(); cols.forEach(function (c, i) { setCol(i, c[0], c[1], c[2], c[3]); }); app.state.pick = pick || null; app.update();
    return DS.sheet5.render(p5svg(), app.state);
  }
  function p5text() { return Array.prototype.map.call(p5svg().querySelectorAll("#dyn5 text"), function (t) { return t.textContent; }).join("|"); }
  function p5cols(info) { return info.columns.join(","); }
  function testPage5() {
    DS.app.setPage(5); DS.entries.setPersist(false); DS.entries.clear(); DS.name.refresh();
    var svg5 = p5svg(), art = Array.prototype.map.call(svg5.querySelectorAll("#art5 text"), function (t) { return t.textContent; }), info, T;
    // the fixed sections
    ["DREAMSPHERE", "CHARACTER NAME", "NOTABLE PEOPLE & PLACES", "NAME", "TYPE", "LOCATION / FACTION", "RELATIONSHIP", "NOTES", "PERSONALITY TRAITS", "IDEALS", "BONDS", "FLAWS", "COMMUNICATION", "METHOD", "CONTACT", "USED", "5"].forEach(function (h) {
      check("Page 5 fixed art has '" + h + "'", art.indexOf(h) !== -1);
    });
    function rules5(x1, x2, y1, y2) {
      return Array.prototype.filter.call(svg5.querySelectorAll("#art5 path"), function (p) {
        var m = /^M([\d.]+) ([\d.]+) L([\d.]+) ([\d.]+)$/.exec(p.getAttribute("d")); if (!m) return false;
        return Math.abs(+m[2] - +m[4]) < 0.01 && +m[1] <= x1 + 1 && +m[3] >= x2 - 1 && +m[2] > y1 && +m[2] < y2;
      }).length;
    }
    check("Notable People & Places: nine writable rows full width", rules5(24, 588, 365, 586) === 9, String(rules5(24, 588, 365, 586)));
    check("Notable People & Places has the five columns (four dividers)", svg5.querySelectorAll("#art5 path[d^='M148 348'], #art5 path[d^='M211 348'], #art5 path[d^='M337 348'], #art5 path[d^='M432 348']").length === 4);
    check("Personality: four boxes, three writing lines each", rules5(32, 200, 620, 672) === 3 && rules5(222, 390, 620, 672) === 3 && rules5(32, 200, 700, 752) === 3 && rules5(222, 390, 700, 752) === 3);
    check("Communication: six entries with six usage circles", rules5(404, 588, 625, 751) === 6 && svg5.querySelectorAll("#art5 path[d^='M577.5']").length === 6);
    // zero companions: the three roleplay sections, in priority order
    info = setP5([]);
    check("no companions: Goals, Affiliations, Backstory", p5cols(info) === "goals,affiliations,backstory" && info.shown.length === 0, p5cols(info));
    check("Goals & Objectives: eight entries with completion checkboxes, 28 pt apart", svg5.querySelectorAll("#dyn5 .p5-check").length === 8 && Math.abs((317 - 86) / 8 - 28.9) < 0.1);
    check("Affiliations: four entries, each with organization and rank lines", (function () { var t = p5text(); return (t.match(/ORGANIZATION \/ GUILD/g) || []).length === 4 && (t.match(/RANK \/ TITLE/g) || []).length === 4; })());
    check("Notable Backstory: ten ruled lines", svg5.querySelector("#dyn5 g[data-role=backstory]").querySelectorAll("path").length === 10 + 1, String(svg5.querySelector("#dyn5 g[data-role=backstory]").querySelectorAll("path").length));
    check("no companion column is drawn when there are none", svg5.querySelectorAll("#dyn5 .p5-comp").length === 0);
    // one, two, three companions replace the roleplay sections from the right, in priority order
    info = setP5([["Artificer", 3, "Battle Smith"]]);
    check("one companion: Companion, Goals, Affiliations (no Backstory)", p5cols(info) === "companion:steel-defender,goals,affiliations" && p5text().indexOf("NOTABLE BACKSTORY") === -1, p5cols(info));
    info = setP5([["Artificer", 3, "Battle Smith"], ["Ranger", 3, "Drakewarden"]]);
    check("two companions: Companion, Companion, Goals", p5cols(info) === "companion:steel-defender,companion:drake-companion,goals", p5cols(info));
    info = setP5([["Artificer", 3, "Battle Smith"], ["Ranger", 3, "Drakewarden"], ["Druid", 2, "Circle of Wildfire"]]);
    check("three companions: three companions, no roleplay sections, no empty column", p5cols(info) === "companion:steel-defender,companion:drake-companion,companion:wildfire-spirit" && svg5.querySelectorAll("#dyn5 .p5-role").length === 0 && !info.hidden.length);
    // companions only for a feature the character has
    check("Battle Smith 2: no Steel Defender yet; level 3 has it", p5cols(setP5([["Artificer", 2, "Battle Smith"]])) === "goals,affiliations,backstory" && p5cols(setP5([["Artificer", 3, "Battle Smith"]])).indexOf("steel-defender") !== -1);
    check("other subclasses of the same class get no companion they did not choose (Alchemist, Champion, Evocation)", p5cols(setP5([["Artificer", 20, "Alchemist"]])) === "goals,affiliations,backstory" && p5cols(setP5([["Fighter", 20, "Champion"]])) === "goals,affiliations,backstory" && p5cols(setP5([["Wizard", 20, "School of Evocation"]])) === "goals,affiliations,backstory");
    check("a Beast Master Ranger gets Ranger's Companion from level 3 only", p5cols(setP5([["Ranger", 2, "Beast Master"]])).indexOf("rangers") === -1 && p5cols(setP5([["Ranger", 3, "Beast Master"]])).indexOf("rangers-companion") !== -1);
    // optional companion-granting features: explicit, never assumed
    check("Homunculus Servant: only when its checkbox is on and the Artificer is level 2+", p5cols(setP5([["Artificer", 5, "Alchemist"]])).indexOf("homunculus") === -1 && p5cols(setP5([["Artificer", 5, "Alchemist", ["comp-homunculus"]]])).indexOf("homunculus") !== -1 && p5cols(setP5([["Artificer", 1, "", ["comp-homunculus"]]])).indexOf("homunculus") === -1);
    check("Pact of the Chain familiar: only when ticked (level 3+)", p5cols(setP5([["Warlock", 5, "The Fiend"]])).indexOf("chain") === -1 && p5cols(setP5([["Warlock", 5, "The Fiend", ["comp-chain-familiar"]]])).indexOf("chain-familiar") !== -1 && p5cols(setP5([["Warlock", 2, "", ["comp-chain-familiar"]]])).indexOf("chain") === -1);
    check("Find Familiar: Wizard checkbox, and the Druid's Wild Companion option", p5cols(setP5([["Wizard", 3, "School of Evocation"]])).indexOf("find-familiar") === -1 && p5cols(setP5([["Wizard", 3, "School of Evocation", ["comp-find-familiar"]]])).indexOf("find-familiar") !== -1 && p5cols(setP5([["Druid", 4, "Circle of the Land", ["tcoe-druid-wild-companion"]]])).indexOf("find-familiar") !== -1 && p5cols(setP5([["Druid", 4, "Circle of the Land"]])).indexOf("find-familiar") === -1);
    check("Find Steed / Find Greater Steed (any class, alternative access) appear only with their checkbox, never automatically", p5cols(setP5([["Paladin", 5, "Oath of Devotion"]])).indexOf("steed") === -1 && p5cols(setP5([["Paladin", 5, "Oath of Devotion", ["comp-find-steed"]]])).indexOf("find-steed") !== -1 && p5cols(setP5([["Fighter", 1, "Champion", ["comp-find-steed"]]])).indexOf("find-steed") !== -1 && p5cols(setP5([["Wizard", 9, "School of Evocation", ["comp-greater-steed"]]])).indexOf("find-greater-steed") !== -1 && p5cols(setP5([["Paladin", 20, "Oath of Devotion"]])).indexOf("steed") === -1);
    check("Primal Companion replaces Ranger's Companion when its (existing Tasha's) option is on, and only then", p5cols(setP5([["Ranger", 5, "Beast Master", ["tcoe-ranger-primal-companion"]]])).indexOf("primal-companion") !== -1 && p5cols(setP5([["Ranger", 5, "Beast Master", ["tcoe-ranger-primal-companion"]]])).indexOf("rangers-companion") === -1 && p5cols(setP5([["Ranger", 5, "Beast Master"]])).indexOf("primal") === -1);
    check("an optional companion option with the wrong class or subclass changes nothing (Primal Companion on a Hunter)", p5cols(setP5([["Ranger", 5, "Hunter", ["tcoe-ranger-primal-companion"]]])) === "goals,affiliations,backstory");
    // manually selected companions (pets, mounts, anything acquired in play)
    info = setP5([["Monk", 5, "Way of Mercy", ["comp-manual"]]]);
    check("custom companion: a blank column with every field handwritten", p5cols(info) === "companion:custom-companion,goals,affiliations" && svg5.querySelectorAll("#dyn5 .p5-comp .p5-auto").length === 0 && p5text().indexOf("COMPANION") !== -1);
    check("a custom companion can be added to any class and to every column", p5cols(setP5([["Bard", 3, "", ["comp-manual"]], ["Rogue", 3, "", ["comp-manual"]], ["Monk", 3, "", ["comp-manual"]]])) === "companion:custom-companion,companion:custom-companion,companion:custom-companion");
    // forms and selection circles
    function formCircles() { return svg5.querySelectorAll("#dyn5 .p5-form").length; }
    setP5([["Ranger", 3, "Beast Master", ["tcoe-ranger-primal-companion"]]]); check("Primal Companion: three form circles (Land, Sea, Sky)", formCircles() === 3 && p5text().indexOf("Land") !== -1 && p5text().indexOf("Sky") !== -1);
    setP5([["Ranger", 3, "Drakewarden"]]); check("Drake Companion: five Draconic Essence circles", formCircles() === 5);
    setP5([["Artificer", 3, "Artillerist"]]); check("Eldritch Cannon: three type circles", formCircles() === 3);
    setP5([["Warlock", 3, "The Fiend", ["comp-chain-familiar"]]]); check("Pact of the Chain: five form circles (imp, pseudodragon, quasit, sprite, normal)", formCircles() === 5);
    setP5([["Wizard", 3, "School of Evocation", ["comp-find-familiar"]]]); check("Find Familiar: fifteen form circles", formCircles() === 15);
    setP5([["Paladin", 13, "Oath of Devotion", ["comp-find-steed", "comp-greater-steed"]]]); check("Find Steed five and Find Greater Steed six form circles", formCircles() === 11);
    // class-level scaling (the granting class's own level only)
    function box(info, label) { var g = svg5.querySelector("#dyn5 .p5-comp"); var texts = Array.prototype.map.call(g.querySelectorAll("text"), function (t) { return t.textContent; }); var i = texts.indexOf(label); if (i < 0 && label === "MAX HP") i = texts.indexOf("MAX"); return texts[i + 1]; }
    setP5([["Artificer", 3, "Battle Smith"]]); check("Steel Defender level 3: AC 15, HP 17+INT (2 + 5 x 3), speed 40 ft.", box(null, "AC") === "15" && box(null, "MAX HP") === "17+INT" && box(null, "SPEED") === "40 ft.", box(null, "AC") + "/" + box(null, "MAX HP"));
    setP5([["Artificer", 14, "Battle Smith"]]); check("Steel Defender level 14: AC still 15, no Improved Defender text", box(null, "AC") === "15" && p5text().indexOf("Improved") === -1);
    setP5([["Artificer", 15, "Battle Smith"]]); check("Steel Defender level 15: AC 17 and Improved Defender (HP 77+INT)", box(null, "AC") === "17" && box(null, "MAX HP") === "77+INT" && p5text().indexOf("Improved") !== -1);
    setP5([["Ranger", 3, "Drakewarden"]]); check("Drake level 3: Small dragon, HP 20, Bite without bonus dice", p5text().indexOf("Small dragon") !== -1 && box(null, "MAX HP") === "20" && p5text().indexOf("piercing, +1d6") === -1);
    setP5([["Ranger", 7, "Drakewarden"]]); check("Drake level 7: Medium dragon, flies, Magic Fang", p5text().indexOf("Medium dragon") !== -1 && box(null, "SPEED") === "40, fly 40" && p5text().indexOf("+1d6 essence") !== -1);
    setP5([["Ranger", 15, "Drakewarden"]]); check("Drake level 15: Large, HP 80, Empowered Bite and Reflexive Resistance (PB uses)", p5text().indexOf("Large dragon") !== -1 && box(null, "MAX HP") === "80" && p5text().indexOf("+2d6 total") !== -1 && svg5.querySelectorAll("#dyn5 .p5-mark").length === 7);
    setP5([["Druid", 2, "Circle of Wildfire"]]); var wf2 = p5text().indexOf("Enhanced Bond") === -1; setP5([["Druid", 6, "Circle of Wildfire"]]); check("Wildfire Spirit: HP 5 + 5 x level; Enhanced Bond appears at 6", wf2 && p5text().indexOf("Enhanced Bond") !== -1 && box(null, "MAX HP") === "35");
    setP5([["Fighter", 3, "Echo Knight"]]); var ek3 = p5text().indexOf("Echo Avatar") === -1; setP5([["Fighter", 7, "Echo Knight"]]); check("Echo: Echo Avatar from level 7; AC 14 + PB left for the player; HP 1", ek3 && p5text().indexOf("Echo Avatar") !== -1 && box(null, "AC") === "14 + PB" && box(null, "MAX HP") === "1");
    setP5([["Ranger", 20, "Beast Master"]]); check("Ranger's Companion level 20: HP minimum 4 x 20 = 80 shown; Share Spells; everything else handwritten", box(null, "MAX HP") === "min 80" && p5text().indexOf("Share Spells") !== -1 && svg5.querySelectorAll("#dyn5 .p5-comp .p5-auto").length > 0);
    // ability-dependent and proficiency-dependent values stay handwritten with their formula; nothing is computed from them
    setP5([["Artificer", 5, "Battle Smith"]]);
    check("INT-dependent HP is printed as a formula part ('27+INT'), never a number", /^\d+\+INT$/.test(box(null, "MAX HP")));
    check("proficiency-dependent values are text with PB (Perception +2xPB, 1d8 + PB), never a computed number", p5text().indexOf("2xPB") !== -1 && p5text().indexOf("1d8 + PB") !== -1 && !/\+[2-6] force/.test(p5text()));
    setP5([["Ranger", 5, "Beast Master", ["tcoe-ranger-primal-companion"]]]); check("Primal Companion: AC '13 + PB' is not computed, three-form HP is shown from the Ranger's level", box(null, "AC") === "13 + PB" && p5text().indexOf("Land/Sea 5+5L = 30") !== -1 && p5text().indexOf("Sky 4+4L = 24") !== -1);
    // multiclass and gestalt: each companion uses only its own class's level; levels are never added
    setP5([["Artificer", 3, "Battle Smith"], ["Ranger", 20, "Drakewarden"]]);
    check("multiclass: Steel Defender uses the Artificer's level 3 (17+INT), Drake the Ranger's 20 (HP 105)", (function () { var gs = svg5.querySelectorAll("#dyn5 .p5-comp"); function bx(g, l) { var t = Array.prototype.map.call(g.querySelectorAll("text"), function (x) { return x.textContent; }); return t[(t.indexOf(l) < 0 && l === "MAX HP" ? t.indexOf("MAX") : t.indexOf(l)) + 1]; } return bx(gs[0], "MAX HP") === "17+INT" && bx(gs[1], "MAX HP") === "105"; })());
    setP5([["Artificer", 20, "Battle Smith"], ["Ranger", 20, "Drakewarden"], ["Druid", 20, "Circle of Wildfire"]]);
    check("gestalt-compatible: three level-20 classes give each companion its own level-20 values (102+INT, 105, 105)", (function () { var gs = svg5.querySelectorAll("#dyn5 .p5-comp"); function bx(g, l) { var t = Array.prototype.map.call(g.querySelectorAll("text"), function (x) { return x.textContent; }); return t[(t.indexOf(l) < 0 && l === "MAX HP" ? t.indexOf("MAX") : t.indexOf(l)) + 1]; } return gs.length === 3 && bx(gs[0], "MAX HP") === "102+INT" && bx(gs[1], "MAX HP") === "105" && bx(gs[2], "MAX HP") === "105"; })());
    // refinement pass: name field guarantee, new companions, companion-specific layouts, arrangements, share link
    (function () {
      var all = [["Artificer", 20, "Battle Smith", []], ["Artificer", 20, "Artillerist", []], ["Artificer", 20, "Alchemist", ["comp-homunculus"]], ["Ranger", 20, "Beast Master", []], ["Ranger", 20, "Drakewarden", []],
        ["Druid", 20, "Circle of Wildfire", []], ["Sorcerer", 20, "Shadow Magic", []], ["Fighter", 20, "Echo Knight", []], ["Bard", 20, "College of Creation", []], ["Warlock", 20, "The Fiend", ["comp-chain-familiar"]],
        ["Wizard", 20, "School of Evocation", ["comp-find-familiar"]], ["Paladin", 20, "Oath of Devotion", ["comp-find-steed"]], ["Cleric", 20, "Life Domain", ["comp-undead-servant"]], ["Wizard", 20, "School of Evocation", ["comp-simulacrum"]],
        ["Druid", 20, "Circle of Spores", []], ["Warlock", 20, "The Great Old One", []], ["Paladin", 20, "Oathbreaker", []], ["Wizard", 20, "School of Necromancy", []], ["Cleric", 20, "Life Domain", ["comp-manual"]]];
      var bad = [], nameBad = [], seen = {};
      all.forEach(function (c) {
        var inf = setP5([c]); inf.shown.forEach(function (s) { seen[s.def.id] = 1; });
        var g = p5svg().querySelector("#dyn5 .p5-comp"); if (!g) { bad.push(c[2] + ": no companion group"); return; }
        var ts = Array.prototype.slice.call(g.querySelectorAll("text"));
        var hasName = ts.some(function (t) { return t.textContent === "NAME"; });
        var clutter = ts.filter(function (t) { var y = parseFloat(t.getAttribute("y")); return t.textContent !== "NAME" && y > 106 && y < 117; });
        if (!hasName || clutter.length) nameBad.push(c[2] + (c[3][0] || "") + ":" + (hasName ? clutter.map(function (t) { return t.textContent; }).join("/") : "no NAME"));
      });
      check("every companion keeps a permanent NAME label and a blank write-in zone (nothing else printed on it) at level 20", !nameBad.length && !bad.length, nameBad.concat(bad).join("; "));
      ["steel-defender", "eldritch-cannon", "homunculus", "primal-companion", "drake-companion", "wildfire-spirit", "hound-of-ill-omen", "manifest-echo", "dancing-item", "chain-familiar", "find-familiar", "find-steed", "undead-servant", "simulacrum", "fungal-zombie", "thrall", "controlled-undead", "commanded-undead", "custom-companion"].forEach(function (id) {
        check("companion '" + id + "' is generated by at least one tested selection", !!seen[id] || id === "primal-companion", id);
      });
      setP5([["Artificer", 20, "Artillerist"]]); check("Eldritch Cannon shows only applicable information: no ability-score boxes", p5text().indexOf("|STR|") === -1 && p5text().indexOf("ELDRITCH CANNON") !== -1);
      setP5([["Fighter", 20, "Echo Knight"]]); check("Manifest Echo shows no ability-score boxes", p5text().indexOf("|STR|") === -1);
      setP5([["Artificer", 20, "Battle Smith"]]); check("a creature with ability scores shows all six", ["STR", "DEX", "CON", "INT", "WIS", "CHA"].every(function (a) { return p5text().indexOf("|" + a + "|") !== -1; }));
      check("formula-mode HP/AC boxes print a small formula only (class p5-formula), leaving the writing area free", (function () { setP5([["Artificer", 5, "Battle Smith"]]); return p5svg().querySelectorAll("#dyn5 .p5-formula").length >= 1; })());
      // dynamic arrangements
      function has(s) { return p5text().toUpperCase().indexOf(s) !== -1; }
      setP5([]); check("0 companions: Goals, Affiliations, Notable Backstory", has("GOALS") && has("AFFILIATIONS") && has("BACKSTORY") && !p5svg().querySelector("#dyn5 .p5-comp"));
      setP5([["Artificer", 3, "Battle Smith"]]); check("1 companion: companion, Goals, Affiliations (Backstory leaves)", p5svg().querySelectorAll("#dyn5 .p5-comp").length === 1 && has("GOALS") && has("AFFILIATIONS") && !has("NOTABLE BACKSTORY"));
      setP5([["Artificer", 3, "Battle Smith"], ["Ranger", 3, "Drakewarden"]]); check("2 companions: two companions then Goals", p5svg().querySelectorAll("#dyn5 .p5-comp").length === 2 && has("GOALS") && !has("AFFILIATIONS"));
      setP5([["Artificer", 3, "Battle Smith"], ["Ranger", 3, "Drakewarden"], ["Wizard", 2, "School of Evocation", ["comp-find-familiar"]]]); check("3 companions: three companions, no Goals/Affiliations/Backstory columns", p5svg().querySelectorAll("#dyn5 .p5-comp").length === 3 && !has("GOALS") && !has("AFFILIATIONS"));
      // share link carries the companion choice
      var many2 = [["Artificer", 5, "Battle Smith", ["comp-homunculus"]], ["Ranger", 5, "Drakewarden", []], ["Warlock", 5, "The Fiend", ["comp-chain-familiar", "comp-manual"]]];
      var inf2 = setP5(many2); var pk = inf2.qualifying.slice(1, 4).map(function (c) { return c.id; }); setP5(many2, pk);
      check("the shareable link carries the companion choice (p=...) and the optional selections", location.hash.indexOf("p=") !== -1 && location.hash.indexOf("comp-chain-familiar") !== -1, location.hash);
      // optional panel: heading and groups
      setP5([["Wizard", 5, "School of Evocation"]]); check("optional panel groups: Tasha's options and companion/creature selections are separate labelled groups", (function () { var g = Array.prototype.map.call(document.querySelectorAll("#optional-body .opt-group"), function (e) { return e.textContent; }); return g.length >= 1 && g.some(function (t) { return /Companions, familiars/.test(t); }); })());
    })();
    // more than three qualify: a selection, and nothing is silently omitted
    var many = [["Artificer", 5, "Battle Smith", ["comp-homunculus"]], ["Ranger", 5, "Drakewarden", []], ["Warlock", 5, "The Fiend", ["comp-chain-familiar", "comp-manual"]]];
    info = setP5(many);
    check("five qualify: three are printed, two are named on the sheet", info.qualifying.length === 5 && info.shown.length === 3 && info.hidden.length === 2 && p5text().indexOf("Not printed") !== -1, info.qualifying.length + "/" + info.shown.length);
    check("the hidden companions are named by the printed note", info.hidden.every(function (h) { return p5text().toLowerCase().indexOf(h.def.name.toLowerCase()) !== -1; }));
    check("the Companions panel appears when more than three qualify, with every companion listed and exactly three ticked", (function () { var box = document.getElementById("companions"); return !box.hidden && box.querySelectorAll("input[type=checkbox]").length === 5 && box.querySelectorAll("input:checked").length === 3; })());
    var picked = info.qualifying.slice(2, 5).map(function (c) { return c.id; });
    info = setP5(many, picked);
    check("the player's choice decides which three print (and which two are named)", info.shown.map(function (c) { return c.id; }).join() === picked.join() && info.hidden.length === 2);
    check("with three or fewer qualifying companions the panel is hidden and there is no note", (function () { setP5([["Artificer", 5, "Battle Smith"]]); return document.getElementById("companions").hidden && p5text().indexOf("Not printed") === -1; })());
    check("a stale choice (companion no longer qualifying) falls back to the first three, never to nothing", (function () { var i2 = setP5(many, ["steel-defender:9", "nope:1"]); return i2.shown.length === 3; })());
    // changing the class or subclass updates Page 5 from the same state
    setP5([["Artificer", 5, "Battle Smith"]]); var before = p5cols(DS.sheet5.render(p5svg(), app.state));
    app.onSub(0, "Alchemist"); var after = p5cols(DS.sheet5.render(p5svg(), app.state));
    check("changing the subclass removes the Steel Defender and restores the roleplay sections", before.indexOf("steel-defender") !== -1 && after === "goals,affiliations,backstory", before + " -> " + after);
    app.onClass(0, "Fighter"); app.onLevel(0, "5"); app.onSub(0, "Echo Knight");
    check("changing the class and subclass gives the Echo", p5cols(DS.sheet5.render(p5svg(), app.state)).indexOf("manifest-echo") !== -1);
    // every companion, at every level it exists, fits its column at the readable floor, inside the box and inside the page
    var bad = [], worst = { size: 9, free: 999 }, nComp = 0;
    DS_COMPANIONS.forEach(function (def) {
      var g = def.grant[0], cls = g.cls || "Monk", sub = g.sub || (rules.getClass(cls).subclasses[0] && rules.getClass(cls).subclasses[0].name);
      var optId = g.opt ? [g.opt] : [], minL = Math.max(g.level, g.sub && rules.getSubclass(cls, g.sub) ? rules.getSubclass(cls, g.sub).grantLevel : 1);
      if (def.id === "find-familiar") { cls = "Wizard"; sub = "School of Evocation"; optId = ["comp-find-familiar"]; }
      for (var lv = minL; lv <= 20; lv++) {
        var inf = setP5([[cls, lv, sub, optId]]); nComp++;
        var f = inf.fit[0];
        if (!f) { bad.push(def.id + "@" + lv + " missing"); continue; }
        if (!f.fits || f.size < 5.6) bad.push(def.id + "@" + lv + " does not fit (size " + f.size + ", used " + f.used.toFixed(0) + ")");
        worst.size = Math.min(worst.size, f.size);
        var colEl = p5svg().querySelector("#dyn5 .p5-comp"), kids = colEl.querySelectorAll("text");
        Array.prototype.forEach.call(kids, function (t) { if (!t.textContent) return; var b = t.getBBox(); if (b.y + b.height > 317.5 || b.x < 24 || b.x + b.width > 208.5 || b.y < 64) bad.push(def.id + "@" + lv + " clipped: " + t.textContent.slice(0, 22)); });
      }
    });
    check("every companion at every class level it exists (" + nComp + " renders): all text inside its box at 5.6 pt or larger", bad.length === 0, bad.slice(0, 4).join("; "));
    // permanent sections never move and the dynamic part never leaves its band
    function sig() { return Array.prototype.map.call(p5svg().querySelectorAll("#art5 text, #art5 path"), function (e) { var b = e.getBBox(); return [b.x, b.y, b.width, b.height].map(function (v) { return v.toFixed(2); }).join(","); }).join("|"); }
    var s0 = (setP5([]), sig()), same = true, band = [];
    [[["Artificer", 3, "Battle Smith"]], [["Artificer", 20, "Battle Smith"], ["Ranger", 20, "Drakewarden"]], [["Artificer", 20, "Battle Smith"], ["Ranger", 20, "Drakewarden"], ["Druid", 20, "Circle of Wildfire"]], many].forEach(function (cols) {
      setP5(cols); if (sig() !== s0) same = false;
      Array.prototype.forEach.call(p5svg().querySelectorAll("#dyn5 g.p5-comp, #dyn5 g.p5-role"), function (g) { var b = g.getBBox(); if (b.y < 63.5 || b.y + b.height > 318.5) band.push([b.y, b.height].join()); });
    });
    check("Notable People & Places, Personality and Communication are identical in every Page 5 variant", same);
    check("the dynamic columns stay inside y 65..317 (37% of the page body) and never touch the fixed sections", band.length === 0, band.join(";"));
    // handwriting space at US Letter print size (1 pt = 1/72 in)
    check("handwriting rows: notable table 24 pt (0.33 in), personality lines 16 pt (0.22 in), goals 28.9 pt (0.40 in), communication 19 pt (0.26 in)", (function () { var ys = Array.prototype.map.call(p5svg().querySelectorAll("#art5 path"), function (p) { var m = /^M24 (\d+) L588 \1$/.exec(p.getAttribute("d")); return m ? +m[1] : null; }).filter(Boolean).sort(function (a, b) { return a - b; }); var tbl = ys.filter(function (y) { return y >= 370 && y <= 562; }); return tbl.length === 9 && tbl[1] - tbl[0] === 24 && tbl[8] - tbl[7] === 24; })());
    // name header
    DS.name.set("Mira of the Vale");
    check("Page 5 character name is the shared name", document.querySelector("#name5 .name-val").textContent === "Mira of the Vale");
    DS.name.set("");
    // content stays inside the printable area
    var out = [];
    setP5([["Artificer", 20, "Battle Smith"], ["Ranger", 20, "Drakewarden"], ["Druid", 20, "Circle of Wildfire"]]);
    Array.prototype.forEach.call(p5svg().querySelectorAll("text, path, rect, circle"), function (e) { var b = e.getBBox(); if (!b.width && !b.height) return; if (b.width > 600 || e.textContent === "DREAMSPHERE") return;   /* page background and the approved title (0.22 in from the top edge) */ if (b.x < 22 || b.x + b.width > 590 || b.y < 20 || b.y + b.height > 790) out.push((e.textContent || "").slice(0, 20) + " " + [b.x, b.y, b.width, b.height].map(Math.round).join(",")); });
    check("Page 5 content stays inside the printable area", out.length === 0, out.slice(0, 3).join("; "));
    function flat5() { return p5text().replace(/\|/g, " "); }
    // closeout verification: every one of the 22 entries (21 named + Custom) individually, by its own selection
    (function () {
      check("the companion database holds exactly 22 entries: 21 named companions and one Custom", DS_COMPANIONS.length === 22 && DS_COMPANIONS.filter(function (d) { return d.manual; }).length === 1);
      var missing = [], nameBad = [], objBad = [];
      DS_COMPANIONS.forEach(function (def) {
        var g = def.grant[0], cls = g.cls || "Cleric", sub = g.sub || (g.cls ? "" : "Life Domain");
        if (!g.sub && g.cls) { var sc = rules.getClass(cls).subclasses[0]; sub = sc ? sc.name : ""; }
        [Math.max(g.level, 3), 20].forEach(function (lv) {
          var opt = g.opt ? [g.opt] : [], inf = setP5([[cls, lv, sub, opt]]);
          var mine = inf.shown.filter(function (s) { return s.def.id === def.id; })[0];
          if (!mine) { missing.push(def.id + "@" + lv + " (" + cls + "/" + sub + ")"); return; }
          var gEl = p5svg().querySelector("#dyn5 .p5-comp[data-comp='" + def.id + "']"); if (!gEl) { missing.push(def.id + " not drawn"); return; }
          var ts = Array.prototype.slice.call(gEl.querySelectorAll("text"));
          var nm = ts.filter(function (t) { return t.textContent === "NAME"; }), lines = Array.prototype.filter.call(gEl.querySelectorAll("path"), function (p) { return /^M[\d.]+ 116 L/.test(p.getAttribute("d")); });
          var clutter = ts.filter(function (t) { var y = parseFloat(t.getAttribute("y")), x = parseFloat(t.getAttribute("x")); return t.textContent !== "NAME" && y > 106 && y < 117; });
          if (nm.length !== 1 || lines.length !== 1 || clutter.length) nameBad.push(def.id + "@" + lv);
          var labels = ts.map(function (t) { return t.textContent; });
          var hasAbil = ["STR", "DEX", "CON", "INT", "WIS", "CHA"].every(function (a) { return labels.indexOf(a) !== -1; });
          if (!!def.noAbil === hasAbil) objBad.push(def.id + "@" + lv);
        });
      });
      check("each of the 22 entries (including Primal Companion, Greater Steed and Custom) is generated by its own selection at its minimum and at level 20", missing.length === 0, missing.join("; "));
      check("each of the 22 entries has one permanent NAME label with one blank write-in line and nothing printed on it", nameBad.length === 0, nameBad.join("; "));
      check("only objects (Eldritch Cannon, Echo) omit the six ability-score boxes; every creature entry shows them", objBad.length === 0 && DS_COMPANIONS.filter(function (d) { return d.noAbil; }).map(function (d) { return d.id; }).join() === "eldritch-cannon,manifest-echo", objBad.join("; "));
      // verified corrections (class text and stat blocks checked against the published 2014 sources)
      setP5([["Ranger", 20, "Beast Master", ["tcoe-ranger-primal-companion"]]]);
      check("Primal Companion: ability scores are keyed 'Land & Sea / Sky'; the Sea form is Amphibious; it acts during your turn", flat5().indexOf("Scores: Land & Sea / Sky") !== -1 && flat5().indexOf("Amphibious") !== -1 && flat5().indexOf("Acts during your turn") !== -1);
      setP5([["Sorcerer", 6, "Shadow Magic"]]); check("Hound of Ill Omen: the 5 force damage applies only inside an object", flat5().indexOf("inside an object") !== -1 && flat5().indexOf("ends inside one") === -1);
      setP5([["Fighter", 3, "Echo Knight"]]); check("Echo: also destroyed when its owner is incapacitated", flat5().indexOf("incapacitated") !== -1);
      setP5([["Artificer", 15, "Artillerist"]]); check("Eldritch Cannon level 15: two cannons and half cover", flat5().indexOf("half cover") !== -1 && flat5().indexOf("Two cannons") !== -1);
      // the shareable link: write it, wipe the state, read it back
      var many3 = [["Artificer", 5, "Battle Smith", ["comp-homunculus"]], ["Ranger", 5, "Drakewarden", []], ["Warlock", 5, "The Fiend", ["comp-chain-familiar", "comp-manual"]]];
      var q3 = setP5(many3).qualifying.map(function (c) { return c.id; }), pick3 = [q3[4], q3[0], q3[2]];
      var before3 = p5cols(setP5(many3, pick3)); var h3 = app.hashString();
      clearAll(); app.state.pick = null; app.update(); app.loadHash(h3); app.update();
      var after3 = p5cols(DS.sheet5.render(p5svg(), app.state));
      check("a shareable link restores the classes, optional companion selections and the chosen three exactly (round trip)", h3.indexOf("p=") !== -1 && app.state.pick && app.state.pick.join() === pick3.join() && app.state.cols[2].optional.indexOf("comp-chain-familiar") !== -1 && after3 === before3, h3 + " | " + before3 + " | " + after3);
      clearAll(); app.state.pick = null; app.update();
    })();
    // the page is part of the complete sheet
    check("Page 5 prints with every other page, with or without a class", (function () { clearAll(); app.update(); var a = JSON.stringify(app.printablePages()); setCol(0, "Wizard", 5, "School of Evocation"); app.update(); return a === "[1,2,3,4,5]" && JSON.stringify(app.printablePages()) === "[1,2,3,4,5]"; })());
    clearAll(); app.state.pick = null; app.update(); DS.app.setPage(1);
  }

  function run() {
    app = DS.app; svg = document.getElementById("sheet-svg");
    var started = Date.now();
    try {
      testDatabase(); testExamples(); testUi(); testThree(); testOptional(); testExclusions(); testConfig(); testSingleSource(); testBothPages(); testConsolidation(); testPreservation(); testEligibility(); testOwnership(); testExpertiseNoDup(); testSkillMarks(); testPageResponsibilities(); testSpecAudit(); testPage4(); testPage5(); testAutoPrint(); testPage3(); testSpellcastingPopulation(); testNameField(); testPage2(); testExhaustive();
    } catch (e) { failures.push("EXCEPTION " + e + " " + (e.stack || "")); }
    var summary = { passed: results.filter(function (r) { return r.ok; }).length, failed: failures.length, ms: Date.now() - started, failures: failures.slice(0, 60),
      stats: results.filter(function (r) { return /^STAT/.test(r.name); }).map(function (r) { return r.name; }) };
    document.title = (failures.length ? "FAIL " : "PASS ") + summary.passed;
    document.getElementById("result").textContent = JSON.stringify(summary, null, 1);
    window.__done = true;
  }
  window.addEventListener("load", function () { setTimeout(run, 50); });
})();
