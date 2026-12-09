/* Page 5 (Companions & Connections) renderer. Static art (js/sheet5-art.js) comes from the approved layout: the character name header, the
 * NOTABLE PEOPLE & PLACES table, the four personality boxes and the COMMUNICATION tracker, which never move. Only the upper three columns
 * (y 65..317) are dynamic: a column per qualifying companion (data/companions.js, chosen by DS.rules.chosenCompanions) from the left, and the
 * remaining columns, in order, are GOALS & OBJECTIVES, AFFILIATIONS and NOTABLE BACKSTORY (ruled boxes to write in).
 * Companion values that follow from the granting class's own level are printed; anything that needs an ability modifier, proficiency bonus
 * or total character level is left to handwriting with its formula (PB, INT ... are printed as text, never computed; levels are never added).
 * Coordinates are page points (612 x 792, y down). */
(function () {
  "use strict";
  var NS = "http://www.w3.org/2000/svg";
  var FONT = '"Helvetica Neue", Helvetica, Arial, "Liberation Sans", sans-serif';
  var COLS = [24, 214, 404], W = 184, TOP = 65, BOT = 317;
  var SIZES = [6.2, 6.0, 5.8, 5.6];          // body text sizes tried in turn; 5.6 pt is the floor
  var ROLE = ["GOALS & OBJECTIVES", "AFFILIATIONS", "NOTABLE BACKSTORY"];

  function el(name, attrs, text) {
    var e = document.createElementNS(NS, name);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (text !== undefined) e.textContent = text;
    return e;
  }
  var cache = {};
  function tw(text, size, bold) {
    var key = (bold ? "b|" : "n|") + text;
    if (cache[key] === undefined) {
      var m = DS.measureEl(); m.style.fontFamily = FONT; m.setAttribute("font-size", 10); m.setAttribute("font-weight", bold ? "bold" : "normal"); m.textContent = text;
      var w = 0; try { w = m.getComputedTextLength(); } catch (e) { w = 0; }
      cache[key] = w > 0 ? w : text.length * 5.3;
    }
    return cache[key] * size / 10;
  }
  function wrap(text, size, maxW, bold) {
    var words = String(text).split(" "), lines = [], cur = "";
    words.forEach(function (w) {
      var t = cur ? cur + " " + w : w;
      if (tw(t, size, bold) <= maxW || !cur) cur = t; else { lines.push(cur); cur = w; }
    });
    if (cur) lines.push(cur);
    return lines;
  }
  function pick(v, level) {   // a value, or a map of class level -> value
    if (v === null || v === undefined) return null;
    if (typeof v !== "object") return v;
    return DS.rules.scaleValue(v, level);
  }
  function line(parent, x1, y, x2, w, color) { parent.appendChild(el("path", { d: "M" + x1 + " " + y + " L" + x2 + " " + y, fill: "none", stroke: color || "#555", "stroke-width": w || 0.5 })); }
  function box(parent, x, y, w, h) { parent.appendChild(el("rect", { x: x, y: y, width: w, height: h, rx: 3, ry: 3, fill: "none", stroke: "#444", "stroke-width": 0.5 })); }
  function ctext(parent, x, y, size, str, bold, fill) { var t = el("text", { x: x, y: y, "font-size": size, "text-anchor": "middle", "font-weight": bold ? "bold" : "normal", fill: fill || "#111" }, str); parent.appendChild(t); return t; }
  function mod(score) { var m = Math.floor((score - 10) / 2); return (m >= 0 ? "+" : "") + m; }

  /* ---- text blocks ---- */
  function paragraphs(list, level, sub) {
    return list.map(function (it) {
      if (typeof it === "string") return it;
      if (it.sub && it.sub !== sub) return null;
      if (it.join) return it.join.filter(function (j) { return typeof j === "string" || j.l <= level; }).map(function (j) { return typeof j === "string" ? j : j.t; }).join("");
      return it.l <= level ? it.t : null;
    }).filter(Boolean);
  }
  function hpFormula(def, level) {
    var h = def.hp; if (!h || h.fixed || h.max4) return null;
    var per = h.per ? " + " + h.per + " x " + (comp_cls(def) || "class") + " level" : "";
    if (h.temp) return null;
    return "Max HP = " + h.base + (h.mod ? " + " + h.mod : "") + per + ".";
  }
  function comp_cls(def) { var g = def.grant[0]; return g && g.cls ? g.cls : ""; }
  function hpValue(def, level) {
    var h = def.hp; if (!h) return "";
    if (h.max4) return ">=" + (h.max4 * level);
    var n = h.base + h.per * level;
    return String(n) + (h.mod ? "+" + h.mod : "");
  }

  /* Lay out the text of one companion column: returns {items, bottom, size, forms} or null if it cannot fit at 5.6 pt */
  function layoutText(comp, size) {
    var def = comp.def, lv = comp.level, x0 = 8, maxW = W - 16, pitch = size * 1.05, y = (def.noAbil ? 163 : 211) + size * 0.95, items = [], lines = [];
    function para(t, bullet) { wrap(t, size, maxW - (bullet ? 4 : 0)).forEach(function (l, i) { items.push({ x: x0 + (bullet && i ? 4 : 0), y: y, t: l, size: size }); y += pitch; }); y += 0.3; }
    if (def.primalHp) lines.push("Max HP: Land/Sea 5+5L = " + (5 + 5 * lv) + "; Sky 4+4L = " + (4 + 4 * lv) + " (L = " + comp.cls + " lvl).");
    paragraphs(def.lines || [], lv, comp.sub).forEach(function (t) { lines.push(t); });
    var forms = null;
    if (def.forms) {
      var fl = (def.formLabel || "Choose") + ":", chips = [], cx = x0 + tw(fl, size, true) + 3, row = 0, rowsOut = [], cur = [];
      var bx = x0 + tw(fl, size, true) + 3, width0 = bx;
      def.forms.forEach(function (f) {
        var cw = size * 0.8 + 2 + tw(f, size) + 5;
        if (cx + cw > x0 + maxW + 0.1 && cur.length) { rowsOut.push(cur); cur = []; cx = x0; }
        cur.push({ f: f, x: cx }); cx += cw;
      });
      if (cur.length) rowsOut.push(cur);
      forms = { label: fl, rows: rowsOut, y0: y };
      rowsOut.forEach(function (r, ri) { r.forEach(function (c) { c.y = y + ri * (size * 1.5); }); });
      y += rowsOut.length * (size * 1.5) + 1.8;
    }
    lines.forEach(function (t) { para(t); });
    y += 0.5; var headY = y + size * 0.6; items.push({ head: "ACTIONS / FEATURES / RESOURCES", x: x0, y: headY, size: 7 }); y = headY + 3 + size * 0.9;
    paragraphs(def.acts || [], lv, comp.sub).forEach(function (t) { para(t); });
    // limited-use trackers flow along rows (several on one row when they fit)
    var trackers = [], rx = x0, ry = y + 0.5, any = false;
    (def.trackers || []).filter(function (t) { return !t.l || t.l <= lv; }).forEach(function (t) {
      var tail = [t.rest, t.note].filter(Boolean).join(" · "), w = tw(t.label, size) + 4 + (t.field ? 26 + tw(" / " + t.field, size) : t.marks * 7 + 1) + (tail ? tw(tail, size) : 0) + 6;
      if (rx + w > x0 + maxW + 0.1 && rx > x0) { rx = x0; ry += size * 1.5; }
      trackers.push({ label: t.label, marks: t.marks, field: t.field, rest: t.rest, note: t.note, y: ry, x: rx }); rx += w; any = true;
    });
    if (any) y = ry + size * 1.3;
    return { items: items, forms: forms, trackers: trackers, bottom: y, size: size };
  }

  function drawCompanion(parent, comp, x) {
    var def = comp.def, lv = comp.level, g = el("g", { "class": "p5-comp", "data-comp": def.id });
    parent.appendChild(g);
    box(g, x + 0, TOP, W, BOT - TOP); g.lastChild.setAttribute("rx", 5); g.lastChild.setAttribute("ry", 5); g.lastChild.setAttribute("stroke-width", 0.85);
    ctext(g, x + W / 2, 79, def.manual ? 9 : (tw(def.name, 9, true) > W - 14 ? 8 : 9), def.name, true);
    if (comp.cls && !def.manual) { var sub = comp.cls; }
    line(g, x, 86, x + W, 0.8, "#222"); g.lastChild.setAttribute("d", "M" + x + " 86 L" + (x + W) + " 86");
    var t1 = el("text", { x: x + 8, y: 99, "font-size": 7, fill: "#222" }, "TYPE / FORM"); g.appendChild(t1);
    line(g, x + 62, 101, x + 176, 0.5);
    var type = pick(def.type, lv); if (type) g.appendChild(el("text", { x: x + 64, y: 99.2, "font-size": tw(type, 6.4) > 110 ? 5.6 : 6.4, fill: "#111", "class": "p5-auto" }, type));
    g.appendChild(el("text", { x: x + 8, y: 114, "font-size": 7, fill: "#222" }, "NAME"));
    line(g, x + 37, 116, x + 176, 0.5);
    // AC / MAX HP / CURRENT HP / SPEED
    var sb = [["AC", pick(def.ac, lv)], ["MAX HP", hpValue(def, lv)], ["CURRENT HP", ""], ["SPEED", pick(def.speed, lv)]];
    sb.forEach(function (b, i) {
      var bx = x + 7 + i * 43; box(g, bx, 121, 41, 24);
      var v = b[1], formula = v && (/^>=/.test(v) || /[A-Z]{2,}/.test(v));
      if (formula) {
        // value that still needs a modifier or the proficiency bonus: a small formula in the top row, the writing area below stays empty
        var sl = b[0] === "MAX HP" ? "MAX" : b[0], vt = v.replace(/^>=/, "min ");
        var gap = 2.2, whole = tw(sl, 5.6) + gap + tw(vt, 5.6, true), startX = bx + 20.5 - (whole > 38 ? tw(vt, 5.6, true) : whole) / 2, ty = 128.4;
        if (whole <= 38) g.appendChild(el("text", { x: startX, y: ty, "font-size": 5.6, fill: "#222" }, sl));
        var vv = el("text", { x: startX + (whole <= 38 ? tw(sl, 5.6) + gap : 0), y: ty, "font-size": 5.6, "font-weight": "bold", fill: "#111", "class": "p5-auto p5-formula" }, vt); g.appendChild(vv);
        return;
      }
      var ls = 6.5; while (ls > 5.6 && tw(b[0], ls) > 38) ls -= 0.1; ctext(g, bx + 20.5, 129, ls, b[0], false, "#222");
      if (v) { var sz = 8; while (sz > 5.6 && tw(v, sz, true) > 38) sz -= 0.2; ctext(g, bx + 20.5, 140.5, sz, v, true).setAttribute("class", "p5-auto"); }
    });
    // abilities
    var labels = ["STR", "DEX", "CON", "INT", "WIS", "CHA"], ab = def.abil, fa = def.formAbil;
    if (!def.noAbil) labels.forEach(function (lab, i) {
      var bx = x + 7 + (i % 3) * 57, by = 150 + Math.floor(i / 3) * 24; box(g, bx, by, 55, 22);
      ctext(g, bx + 27.5, by + 8, 7, lab, false, "#222");
      var v = "";
      if (fa) { var vals = []; Object.keys(fa).forEach(function (k) { var n = fa[k][i]; if (vals.indexOf(n) === -1) vals.push(n); }); v = vals.join(" / "); }
      else if (ab) v = ab[i] + " (" + mod(ab[i]) + ")";
      if (v) { var sz2 = 8; while (sz2 > 5.6 && tw(v, sz2, true) > 52) sz2 -= 0.2; ctext(g, bx + 27.5, by + 18.5, sz2, v, true).setAttribute("class", "p5-auto"); }
    });
    g.appendChild(el("text", { x: x + 8, y: def.noAbil ? 160 : 208, "font-size": 7, "font-weight": "bold", fill: "#222" }, "SENSES / DEFENSES"));
    var L = null, used = null;
    for (var si = 0; si < SIZES.length; si++) { var t = layoutText(comp, SIZES[si]); if (t.bottom <= BOT - 4) { L = t; break; } if (si === SIZES.length - 1) L = t; }
    var size = L.size; used = L.bottom;
    L.items.forEach(function (it) {
      if (it.head) g.appendChild(el("text", { x: x + it.x, y: it.y, "font-size": it.size, "font-weight": "bold", fill: "#222" }, it.head));
      else g.appendChild(el("text", { x: x + it.x, y: it.y, "font-size": it.size, fill: "#111", "class": "p5-auto" }, it.t));
    });
    if (L.forms) L.forms.rows.forEach(function (r, ri) {
      if (ri === 0) g.appendChild(el("text", { x: x + 8, y: L.forms.y0 + size * 0.7 + 0.2, "font-size": size, "font-weight": "bold", fill: "#222" }, L.forms.label));
      r.forEach(function (c) {
        var cy = c.y + size * 0.45;
        g.appendChild(el("circle", { cx: x + c.x + size * 0.4, cy: cy, r: size * 0.4, fill: "none", stroke: "#222", "stroke-width": 0.5, "class": "p5-form" }));
        g.appendChild(el("text", { x: x + c.x + size * 0.8 + 2, y: c.y + size * 0.7, "font-size": size, fill: "#111", "class": "p5-auto" }, c.f));
      });
    });
    L.trackers.forEach(function (tr) {
      var tx = x + tr.x, ty = tr.y + size * 0.8;
      g.appendChild(el("text", { x: tx, y: ty, "font-size": size, fill: "#111" }, tr.label));
      var cx = tx + tw(tr.label, size) + 4;
      if (tr.field) {   // ability-dependent count: a handwritten current / max field with its formula
        line(g, cx, ty + 0.6, cx + 24, 0.5, "#555"); g.appendChild(el("text", { x: cx + 25, y: ty, "font-size": size, fill: "#111" }, " / " + tr.field)); cx += 26 + tw(" / " + tr.field, size);
      } else for (var m = 0; m < tr.marks; m++) g.appendChild(el("circle", { cx: cx + 2.6 + m * 7, cy: ty - size * 0.3, r: 2.6, fill: "none", stroke: "#222", "stroke-width": 0.5, "class": "p5-mark" }));
      if (!tr.field) cx += tr.marks * 7 + 1;
      var tail = [tr.rest, tr.note].filter(Boolean).join(" · "); if (tail) g.appendChild(el("text", { x: cx + (tr.field ? 2.5 : 0), y: ty, "font-size": size, fill: "#666" }, tail));
    });
    // whatever room is left stays ruled for handwriting (at least two lines)
    var free = BOT - 6 - used, n = Math.floor(free / 14);
    for (var k = 0; k < n; k++) line(g, x + 8, BOT - 6 - (n - 1 - k) * 14, x + 176, 0.5, "#888");
    return { size: size, used: used, free: free, lines: n, fits: used <= BOT - 3, texts: L.items.length };
  }

  function drawGoals(parent, x) {
    var g = el("g", { "class": "p5-role", "data-role": "goals" }); parent.appendChild(g);
    box(g, x, TOP, W, BOT - TOP); g.lastChild.setAttribute("rx", 5); g.lastChild.setAttribute("ry", 5); g.lastChild.setAttribute("stroke-width", 0.85);
    ctext(g, x + W / 2, 79, 9, ROLE[0], true); line(g, x, 86, x + W, 0.8, "#222");
    var pitch = (BOT - 86) / 8;
    for (var i = 0; i < 8; i++) {
      var y0 = 86 + i * pitch;
      g.appendChild(el("rect", { x: x + 8, y: y0 + 5, width: 8, height: 8, rx: 1.2, fill: "none", stroke: "#222", "stroke-width": 0.6, "class": "p5-check" }));
      line(g, x + 21, y0 + 13, x + 176, 0.5, "#777"); line(g, x + 8, y0 + 13 + pitch / 2 - 1, x + 176, 0.5, "#777");
      if (i < 7) line(g, x + 4, y0 + pitch, x + W - 4, 0.3, "#bbb");
    }
  }
  function drawAffil(parent, x) {
    var g = el("g", { "class": "p5-role", "data-role": "affiliations" }); parent.appendChild(g);
    box(g, x, TOP, W, BOT - TOP); g.lastChild.setAttribute("rx", 5); g.lastChild.setAttribute("ry", 5); g.lastChild.setAttribute("stroke-width", 0.85);
    ctext(g, x + W / 2, 79, 9, ROLE[1], true); line(g, x, 86, x + W, 0.8, "#222");
    var pitch = (BOT - 86) / 4;
    for (var i = 0; i < 4; i++) {
      var y0 = 86 + i * pitch;
      g.appendChild(el("text", { x: x + 8, y: y0 + 14, "font-size": 6.2, fill: "#555" }, "ORGANIZATION / GUILD / FACTION / HOUSE"));
      line(g, x + 8, y0 + 30, x + 176, 0.5, "#777");
      g.appendChild(el("text", { x: x + 8, y: y0 + 41, "font-size": 6.2, fill: "#555" }, "RANK / TITLE"));
      line(g, x + 8, y0 + 55, x + 176, 0.5, "#777");
      if (i < 3) line(g, x + 4, y0 + pitch - 1, x + W - 4, 0.3, "#bbb");
    }
  }
  function drawStory(parent, x) {
    var g = el("g", { "class": "p5-role", "data-role": "backstory" }); parent.appendChild(g);
    box(g, x, TOP, W, BOT - TOP); g.lastChild.setAttribute("rx", 5); g.lastChild.setAttribute("ry", 5); g.lastChild.setAttribute("stroke-width", 0.85);
    ctext(g, x + W / 2, 79, 9, ROLE[2], true); line(g, x, 86, x + W, 0.8, "#222");
    var pitch = (BOT - 86 - 4) / 10;
    for (var i = 0; i < 10; i++) line(g, x + 8, 86 + pitch * (i + 1), x + 176, 0.5, "#777");
  }

  function render(svg, state) {
    var dyn = svg.querySelector("#dyn5");
    while (dyn.firstChild) dyn.removeChild(dyn.firstChild);
    var sel = DS.rules.chosenCompanions(state.cols, state.pick), info = { qualifying: sel.qualifying, shown: sel.shown, hidden: sel.hidden, columns: [], fit: [] };
    for (var c = 0; c < 3; c++) {
      if (c < sel.shown.length) { var r = drawCompanion(dyn, sel.shown[c], COLS[c]); info.columns.push("companion:" + sel.shown[c].def.id); info.fit.push(r); }
      else { var role = c - sel.shown.length; [drawGoals, drawAffil, drawStory][role](dyn, COLS[c]); info.columns.push(["goals", "affiliations", "backstory"][role]); }
    }
    if (sel.hidden.length) {
      var note = "Not printed (choose which three to print in the Companions panel): " + sel.hidden.map(function (h) { return h.def.name.toLowerCase() + (h.def.manual ? "" : " (" + h.cls + ")"); }).join(", ");
      wrap(note, 6.0, 262).slice(0, 3).forEach(function (ln, i) { dyn.appendChild(el("text", { x: 24, y: 761 + i * 7, "font-size": 6.0, fill: "#333", "class": "p5-hidden-note" }, ln)); });
    }
    return info;
  }

  function build(container) {
    var svg = el("svg", { xmlns: NS, viewBox: "0 0 612 792", width: "8.5in", height: "11in", id: "sheet5-svg", role: "img",
      "aria-label": "Dreamsphere character sheet, page 5: companions and connections", preserveAspectRatio: "xMidYMid meet" });
    svg.appendChild(el("rect", { x: 0, y: 0, width: 612, height: 792, fill: "#fff" }));
    var art = el("g", { id: "art5" }); art.innerHTML = window.DS_ART5; svg.appendChild(art);
    svg.appendChild(el("g", { id: "dyn5" }));
    var names = el("g", { id: "name5" }); svg.appendChild(names);
    DS.name.bind(names, { x: 115, y: 37, w: 473, h: 17, baseline: 50, size: 10, font: FONT, label: "Character name (Page 5)" });
    container.appendChild(svg);
    return svg;
  }

  window.DS = window.DS || {};
  window.DS.sheet5 = { build: build, render: render, COLS: COLS, TOP: TOP, BOT: BOT, SIZES: SIZES };
})();
