/* Rules access layer. Knows nothing about presentation: reused by every future page.
 * Data lives in data/classes/*.js (window.DS_RULES.classes). */
(function () {
  "use strict";
  var CLASS_ORDER = ["Artificer", "Barbarian", "Bard", "Cleric", "Druid", "Fighter", "Monk",
    "Paladin", "Ranger", "Rogue", "Sorcerer", "Warlock", "Wizard"];

  function classes() { return (window.DS_RULES && window.DS_RULES.classes) || {}; }
  function getClass(name) { return classes()[name] || null; }
  function classNames() { return CLASS_ORDER.filter(function (n) { return !!getClass(n); }); }

  function subclassesFor(className) {
    var c = getClass(className);
    var allowed = window.DS_CONFIG && window.DS_CONFIG.allowedBooks;
    return c ? c.subclasses.filter(function (s) {
      return !allowed || allowed.indexOf(String(s.source).split(" ")[0]) !== -1;
    }).sort(function (a, b) { return a.name.localeCompare(b.name); }) : [];
  }
  function getSubclass(className, subName) {
    var list = subclassesFor(className);
    for (var i = 0; i < list.length; i++) if (list[i].name === subName) return list[i];
    return null;
  }
  /* Class level at which subclasses of this class are chosen (1, 2 or 3). */
  function grantLevel(subclass) { return subclass ? subclass.grantLevel : 3; }
  function classGrantLevel(className) {
    var subs = subclassesFor(className);
    return subs.length ? Math.min.apply(null, subs.map(function (s) { return s.grantLevel; })) : 3;
  }

  function scaleValue(scale, level) {
    var best = null, bestKey = -1;
    for (var k in scale) {
      var n = Number(k);
      if (n <= level && n > bestKey) { bestKey = n; best = scale[k]; }
    }
    return best;
  }

  /* Optional features available to a column: the class's own, plus those of the chosen subclass.
   * Grouped by `group`. Returns [{group, label, level, features:[...]}] */
  function optionalList(className, subName, level) {
    var c = getClass(className), list = [];
    if (!c) return list;
    list = list.concat(c.optional || []);
    var sub = subName ? getSubclass(className, subName) : null;
    if (sub && (!level || sub.grantLevel <= level)) list = list.concat(sub.optional || []);
    return list;
  }
  function optionalGroups(className, subName, level) {
    var groups = [], byId = {};
    optionalList(className, subName, level).forEach(function (f) {
      var id = f.group || f.name;
      if (!byId[id]) { byId[id] = { group: id, label: f.name, level: f.level, features: [] }; groups.push(byId[id]); }
      byId[id].features.push(f);
      if (f.level < byId[id].level) { byId[id].level = f.level; byId[id].label = f.name; }
    });
    return groups;
  }

  /* Optional features the player has switched on (one checkbox per optional feature; ids are unique per feature), and the original
   * features they replace. Page 1 and Page 2 both read these, so a replacement updates both pages from the same state and class data.
   * Only a feature that replaces something suppresses it, and only once its own level is reached; additive options suppress nothing. */
  function enabledOptional(className, subName, level, optionalOn) {
    optionalOn = optionalOn || [];
    return optionalList(className, subName, level).filter(function (f) { return optionalOn.indexOf(f.group || f.name) !== -1; });
  }
  function replacedNames(opts, level) {
    var replaced = {};
    opts.forEach(function (f) { if (f.level <= level) [].concat(f.replaces || []).forEach(function (n) { replaced[n] = true; }); });
    return replaced;
  }

  /* Page-1 features for one class column.
   * optionalOn: array of optional group ids switched on. Returns [{text, name, level, source, origin}] */
  function page1Features(className, level, subName, optionalOn) {
    var c = getClass(className);
    if (!c || !level) return [];
    optionalOn = optionalOn || [];
    var sub = subName ? getSubclass(className, subName) : null;
    if (sub && sub.grantLevel > level) sub = null;
    var opts = enabledOptional(className, sub ? sub.name : "", level, optionalOn);
    var replaced = replacedNames(opts, level);
    var items = [], order = 0;
    function push(f, origin) {
      if (!f.page1 || f.level > level || replaced[f.name]) return;
      var text = f.name, v = f.scale ? scaleValue(f.scale, level) : null;
      if (v !== null && v !== undefined && v !== "") text += " (" + v + ")";
      items.push({ text: text, name: f.name, level: f.level, source: f.source, origin: origin, order: order++ });
    }
    c.features.forEach(function (f) { push(f, "base"); });
    opts.forEach(function (f) { push(f, "optional"); });
    if (sub) sub.features.forEach(function (f) { push(f, "subclass"); });
    var rank = { base: 0, optional: 0, subclass: 1 };
    items.sort(function (a, b) {
      return a.level - b.level || rank[a.origin] - rank[b.origin] || a.order - b.order;
    });
    // a feature that recurs under the same printed name (e.g. Rogue Expertise at 1 and 6) is listed once
    var seen = {};
    return items.filter(function (it) { return seen[it.text] ? false : (seen[it.text] = true); });
  }

  /* Spellcasting statistics for one column (Page 3): the class's own spellcasting, or the chosen subclass's when the
   * subclass grants it (Eldritch Knight, Arcane Trickster). Gated by the same class level as the "Spellcasting" /
   * "Pact Magic" feature. Returns null when the column casts nothing. Spell lists themselves are never populated. */
  function spellcasting(col) {
    var c = col && col.cls ? getClass(col.cls) : null;
    if (!c || !col.level) return null;
    if (c.spellcasting && col.level >= c.spellcasting.level) return { cls: col.cls, sub: "", ability: c.spellcasting.ability, label: col.cls };
    var sub = col.sub ? getSubclass(col.cls, col.sub) : null;
    if (sub && sub.spellcasting && col.level >= sub.grantLevel && col.level >= sub.spellcasting.level)
      return { cls: col.cls, sub: sub.name, ability: sub.spellcasting.ability, label: sub.name + " (" + col.cls + ")" };
    return null;
  }
  function spellcasters(cols) { return cols.map(spellcasting).filter(Boolean); }

  /* Page 2 specializations unlocked for one column: [{item, tag}]. Same gating as page1Features: the class's own
   * items at their `level`, the chosen subclass's items once the class level reaches both the subclass grant level
   * and the item's level. Specializations live in the same class / subclass definitions as the Page 1 features. */
  function specializations(className, level, subName, optionalOn) {
    var c = getClass(className), out = [];
    if (!c || !level) return out;
    optionalOn = optionalOn || [];
    var replacedOrig = replacedNames(enabledOptional(className, subName && getSubclass(className, subName) && getSubclass(className, subName).grantLevel <= level ? subName : "", level, optionalOn), level);
    // an item with `of` belongs to a Page 1 feature: when an optional feature replaces that feature, the item is suppressed on Page 2 as well
    // an item with `opt` (a Tasha's optional-feature group id) shows only while that optional group is switched on in the existing optional-features panel
    function live(it) { return it.level <= level && (!it.opt || optionalOn.indexOf(it.opt) !== -1) && !(it.of && replacedOrig[it.of]); }
    (c.specializations || []).forEach(function (it) { if (live(it)) out.push({ item: it, tag: className, cls: className }); });
    var sub = subName ? getSubclass(className, subName) : null;
    if (sub && sub.grantLevel <= level) {
      (sub.specializations || []).forEach(function (it) { if (live(it)) out.push({ item: it, tag: sub.name, cls: className }); });
    }
    return out;
  }

  /* The single per-column model both pages are built from. */
  function columnModel(col) {
    return {
      features: page1Features(col.cls, col.level, col.sub, col.optional),
      specializations: specializations(col.cls, col.level, col.sub, col.optional),
    };
  }

  /* Attunement slots (Page 4): 3 for every character, more only from class features (the Artificer's, by that class's OWN level).
   * Levels are never added together: standard multiclass and gestalt characters have no shared total level. Takes the best of the columns. */
  function attunementSlots(cols) {
    var n = 3;
    (cols || []).forEach(function (col) {
      var c = col && col.cls ? getClass(col.cls) : null;
      if (!c || !c.attunement || !col.level) return;
      n = Math.max(n, scaleValue(c.attunement, col.level) || 0);
    });
    return n;
  }

  /* Companions for Page 5 (data/companions.js). A companion qualifies from the granting class's OWN level (never a combined level), the chosen
   * subclass, and, where the feature is a choice the sheet cannot see (an infusion, a spell, a pact), an explicit optional-feature checkbox.
   * Nothing qualifies merely because it could be acquired. Returns [{id, def, cls, level, col}] in column order. */
  function companions(cols) {
    var out = [];
    (cols || []).forEach(function (col, ci) {
      if (!col || !col.cls || !col.level) return;
      var sub = col.sub ? getSubclass(col.cls, col.sub) : null;
      if (sub && sub.grantLevel > col.level) sub = null;
      var on = col.optional || [];
      (window.DS_COMPANIONS || []).forEach(function (def) {
        var hit = def.grant.some(function (g) {
          if (g.cls && g.cls !== col.cls) return false;
          if (g.sub && (!sub || sub.name !== g.sub)) return false;
          if (col.level < g.level) return false;
          if (g.opt && on.indexOf(g.opt) === -1) return false;
          if (g.unlessOpt && on.indexOf(g.unlessOpt) !== -1) return false;
          return true;
        });
        if (hit) out.push({ id: def.id + ":" + ci, def: def, cls: col.cls, level: col.level, col: ci, sub: sub ? sub.name : "" });
      });
    });
    return out;
  }
  /* Which companions are printed: at most three. `pick` is the player's choice (ids) once they have made one; until then the first three
   * qualifying companions. Everything that qualifies but is not shown is returned in `hidden`, so it can be named, never silently dropped. */
  function chosenCompanions(cols, pick) {
    var q = companions(cols), ids = q.map(function (c) { return c.id; }), shown;
    if (q.length <= 3) shown = q.slice();
    else {
      var p = (pick || []).filter(function (id) { return ids.indexOf(id) !== -1; }).slice(0, 3);
      shown = p.length ? p.map(function (id) { return q[ids.indexOf(id)]; }) : q.slice(0, 3);
    }
    return { qualifying: q, shown: shown, hidden: q.filter(function (c) { return shown.indexOf(c) === -1; }) };
  }

  window.DS = window.DS || {};
  window.DS.rules = {
    companions: companions, chosenCompanions: chosenCompanions,
    attunementSlots: attunementSlots,
    classNames: classNames, getClass: getClass, subclassesFor: subclassesFor, getSubclass: getSubclass,
    grantLevel: grantLevel, classGrantLevel: classGrantLevel, scaleValue: scaleValue,
    optionalGroups: optionalGroups, page1Features: page1Features,
    specializations: specializations, columnModel: columnModel, spellcasting: spellcasting, spellcasters: spellcasters,
  };
})();
