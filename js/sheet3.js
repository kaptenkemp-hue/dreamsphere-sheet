/* Page 3 (Spellcasting) renderer. Static art (js/sheet3-art.js) comes from the approved reference and is never changed.
 * Only two things are populated automatically: the spellcasting class / ability line of each of the three boxes (from the
 * class and subclass selections) and the character name. Save DC, attack modifier, materials, concentration, spell
 * entries, slot maximums and tallies are all hand-written. Coordinates are page points (612 x 792, y down). */
(function () {
  "use strict";
  var NS = "http://www.w3.org/2000/svg";
  var FONT = '"Helvetica Neue", Helvetica, Arial, "Liberation Sans", sans-serif';
  var BOXES = [{ x: 24, w: 184 }, { x: 214, w: 184 }, { x: 404, w: 184 }];   // the three spellcasting boxes (y 39..102)
  var CLASS_LINE = { baseline: 52, max: 9, min: 6.2, pad: 10 };               // sits on the rule above "SPELLCASTING CLASS / ABILITY"

  function el(name, attrs, text) {
    var e = document.createElementNS(NS, name);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (text !== undefined) e.textContent = text;
    return e;
  }
  function width(text, size, bold) {
    var m = DS.measureEl();
    m.style.fontFamily = FONT; m.setAttribute("font-size", size); m.setAttribute("font-weight", bold ? "bold" : "normal"); m.textContent = text;
    var w = 0; try { w = m.getComputedTextLength(); } catch (e) { w = 0; }
    return w > 0 ? w : text.length * size * 0.55;
  }

  /* state.cols -> up to three casters, in column order; boxes beyond the casters stay blank for manual entry */
  function render(svg, state) {
    var dyn = svg.querySelector("#dyn3");
    while (dyn.firstChild) dyn.removeChild(dyn.firstChild);
    var casters = DS.rules.spellcasters(state.cols), info = { casters: casters, texts: [] };
    casters.slice(0, 3).forEach(function (c, i) {
      var txt = c.label + " / " + c.ability, avail = BOXES[i].w - 2 * CLASS_LINE.pad, size = CLASS_LINE.max;
      while (size > CLASS_LINE.min && width(txt, size, true) > avail) size -= 0.2;
      var t = el("text", { x: BOXES[i].x + BOXES[i].w / 2, y: CLASS_LINE.baseline, "font-size": size, "font-weight": "bold", "text-anchor": "middle", fill: "#111", "class": "sc-class", "data-box": i }, txt);
      t.style.fontFamily = FONT;
      dyn.appendChild(t); info.texts.push(t);
    });
    return info;
  }

  function build(container) {
    var svg = el("svg", { xmlns: NS, viewBox: "0 0 612 792", width: "8.5in", height: "11in", id: "sheet3-svg", role: "img",
      "aria-label": "Dreamsphere character sheet, page 3: spellcasting", preserveAspectRatio: "xMidYMid meet" });
    svg.appendChild(el("rect", { x: 0, y: 0, width: 612, height: 792, fill: "#fff" }));
    var art = el("g", { id: "art3" });
    art.innerHTML = window.DS_ART3;
    svg.appendChild(art);
    svg.appendChild(el("g", { id: "dyn3" }));
    var names = el("g", { id: "name3" });
    svg.appendChild(names);
    DS.name.bind(names, { x: 112, y: 12, w: 343, h: 19, baseline: 27, size: 10.5, font: FONT, label: "Character name (Page 3)" });
    container.appendChild(svg);
    return svg;
  }

  window.DS = window.DS || {};
  window.DS.sheet3 = { build: build, render: render, BOXES: BOXES };
})();
