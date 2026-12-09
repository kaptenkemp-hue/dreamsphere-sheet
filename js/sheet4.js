/* Page 4 (Equipment & Inventory) renderer. Static art (js/sheet4-art.js) comes from the approved reference and is never changed.
 * Everything on this page is filled in by hand after printing. Only two things are populated automatically: the character name
 * (same shared field as the other pages) and the number of ATTUNEMENT slots: 3 for every character, 4 / 5 / 6 for an Artificer of
 * class level 10 / 14 / 18 (the Artificer's own level, never combined levels). Coordinates are page points (612 x 792, y down). */
(function () {
  "use strict";
  var NS = "http://www.w3.org/2000/svg";
  var FONT = '"Helvetica Neue", Helvetica, Arial, "Liberation Sans", sans-serif';
  /* the attunement box is fixed (x 24..302, y 167..238): the approved reference has three full-width slots. With more slots the box, the
     ammunition box below it and everything under them stay exactly where they are, and the slots use two columns:
       3 slots: three full-width rows (the reference)      4 slots: two columns, two evenly spaced rows
       5 slots: two columns, three rows, slot 5 full width   6 slots: two columns, three rows */
  var ATT = { rowText: [193.24, 209.24, 225.24], rowLine: [199, 215, 231], numX: 32, lineX1: 47, lineX2: 294,
    col2NumX: 168, col1X2: 158, col2X1: 183, evenLine: [206, 228], numDrop: 5.76 };

  function el(name, attrs, text) {
    var e = document.createElementNS(NS, name);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (text !== undefined) e.textContent = text;
    return e;
  }

  /* slot k (0-based) -> number position (baseline y), writing line (y) and extent; the number sits 5.76 pt above its line, as in the reference */
  function slotGeometry(n, k) {
    var right = k % 2 === 1, row = Math.floor(k / 2), lineY, g;
    if (n <= 3) return { row: k, numX: ATT.numX, x1: ATT.lineX1, x2: ATT.lineX2, lineY: ATT.rowLine[k], textY: ATT.rowText[k] };
    lineY = n === 4 ? ATT.evenLine[row] : ATT.rowLine[row];
    if (n === 5 && k === 4) g = { numX: ATT.numX, x1: ATT.lineX1, x2: ATT.lineX2 };            // the fifth slot spans the full width
    else g = right ? { numX: ATT.col2NumX, x1: ATT.col2X1, x2: ATT.lineX2 } : { numX: ATT.numX, x1: ATT.lineX1, x2: ATT.col1X2 };
    g.row = row; g.lineY = lineY; g.textY = lineY - ATT.numDrop; return g;
  }

  function render(svg, state) {
    var dyn = svg.querySelector("#dyn4");
    while (dyn.firstChild) dyn.removeChild(dyn.firstChild);
    var n = DS.rules.attunementSlots(state.cols), slots = [];
    for (var k = 0; k < n; k++) {
      var g = slotGeometry(n, k), grp = el("g", { "class": "att-slot", "data-slot": k + 1 });
      grp.appendChild(el("text", { x: g.numX, y: g.textY, "font-size": 8, fill: "#252525" }, (k + 1) + "."));
      grp.appendChild(el("path", { d: "M" + g.x1 + " " + g.lineY + " L" + g.x2 + " " + g.lineY, fill: "none", stroke: "#a0a0a0", "stroke-width": 0.45 }));
      dyn.appendChild(grp); slots.push(g);
    }
    return { slots: n, geometry: slots };
  }

  function build(container) {
    var svg = el("svg", { xmlns: NS, viewBox: "0 0 612 792", width: "8.5in", height: "11in", id: "sheet4-svg", role: "img",
      "aria-label": "Dreamsphere character sheet, page 4: equipment and inventory", preserveAspectRatio: "xMidYMid meet" });
    svg.appendChild(el("rect", { x: 0, y: 0, width: 612, height: 792, fill: "#fff" }));
    var art = el("g", { id: "art4" });
    art.innerHTML = window.DS_ART4;
    svg.appendChild(art);
    svg.appendChild(el("g", { id: "dyn4" }));
    var names = el("g", { id: "name4" });
    svg.appendChild(names);
    // the character name field sits in the top box, left of the page title (x 424..)
    DS.name.bind(names, { x: 32, y: 36, w: 380, h: 14, baseline: 47, size: 10, font: FONT, label: "Character name (Page 4)" });
    container.appendChild(svg);
    return svg;
  }

  window.DS = window.DS || {};
  window.DS.sheet4 = { build: build, render: render, ATT: ATT, slotGeometry: slotGeometry };
})();
