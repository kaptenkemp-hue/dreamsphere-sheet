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

  function run() {
    app = DS.app; svg = document.getElementById("sheet-svg");
    var started = Date.now();
    try {
      testDatabase(); testExamples(); testUi(); testThree(); testOptional(); testExclusions(); testConfig(); testExhaustive();
    } catch (e) { failures.push("EXCEPTION " + e + " " + (e.stack || "")); }
    var summary = { passed: results.filter(function (r) { return r.ok; }).length, failed: failures.length, ms: Date.now() - started, failures: failures.slice(0, 60),
      stats: results.filter(function (r) { return /^STAT/.test(r.name); }).map(function (r) { return r.name; }) };
    document.title = (failures.length ? "FAIL " : "PASS ") + summary.passed;
    document.getElementById("result").textContent = JSON.stringify(summary, null, 1);
    window.__done = true;
  }
  window.addEventListener("load", function () { setTimeout(run, 50); });
})();
