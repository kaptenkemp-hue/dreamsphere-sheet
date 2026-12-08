/* Page 1 renderer: static art (js/sheet-art.js, generated from the supplied design) plus dynamic
 * overlays for the three class columns and the header class cells. All coordinates are in the sheet
 * frame (600 x 780 units, y down), placed on a US Letter 612 x 792 pt page by translate(12,13.8) scale(.98). */
(function () {
  "use strict";
  var NS = "http://www.w3.org/2000/svg";
  var COLS = [10, 204, 398];                 // left edge of each class column
  var COL_W = 192;
  var FEAT = { top: 632, bottom: 757, firstRule: 644, textX: 15, textW: 170, bullet: 9, flowX: 8, flowW: 176 };
  var LIST_CFGS = [
    { pitch: 15, size: 8.2 },
    { pitch: 12.2, size: 7.2 },
  ];

  var measureEl = null;
  var P1_FONT = '"Helvetica Neue", Helvetica, Arial, "Liberation Sans", sans-serif';
  function el(name, attrs, text) {
    var e = document.createElementNS(NS, name);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (text !== undefined) e.textContent = text;
    return e;
  }
  function width(text, size, bold) {
    measureEl.style.fontFamily = P1_FONT;
    measureEl.setAttribute("font-size", size);
    measureEl.setAttribute("font-weight", bold ? "bold" : "normal");
    measureEl.textContent = text;
    var w = 0;
    try { w = measureEl.getComputedTextLength(); } catch (e) { w = 0; }
    return w > 0 ? w : text.length * size * 0.52;
  }

  /* Largest font size (<= max, >= min) at which text fits maxW on one line; null if none. */
  function fitSize(text, max, min, maxW, bold) {
    for (var s = max; s >= min - 0.001; s -= 0.25) if (width(text, s, bold) <= maxW) return s;
    return null;
  }

  function wrapWords(words, size, maxW) {
    var lines = [], cur = "";
    words.forEach(function (w) {
      var t = cur ? cur + " " + w : w;
      if (cur && width(t, size) > maxW) { lines.push(cur); cur = w; } else cur = t;
    });
    if (cur) lines.push(cur);
    return lines;
  }

  /* Choose a layout for the feature texts. Never drops a feature. */
  function layoutFeatures(texts) {
    var n = texts.length, i;
    for (i = 0; i < LIST_CFGS.length; i++) {
      var c = LIST_CFGS[i];
      var maxLines = Math.floor((FEAT.bottom - FEAT.firstRule) / c.pitch) + 1;
      if (n > maxLines) continue;
      var ok = true;
      for (var j = 0; j < n && ok; j++) if (width(texts[j], c.size) > FEAT.textW) ok = false;
      if (ok) return { mode: "list", pitch: c.pitch, size: c.size };
    }
    // flowed mode: features run on, separated by bullets
    for (var size = 7.4; size >= 4.8 - 0.001; size -= 0.2) {
      var pitch = size * 1.26;
      var lines = [];
      var words = [];
      texts.forEach(function (t) {
        var parts = t.split(" ");
        parts[0] = "• " + parts[0];
        words = words.concat(parts);
      });
      // keep a feature's words together where possible: join with nbsp between words of one feature
      var joined = texts.map(function (t) { return "• " + t.replace(/ /g, " "); });
      lines = wrapWords(joined, size, FEAT.flowW);
      var avail = Math.floor((FEAT.bottom - FEAT.top) / pitch);
      var tooWide = lines.some(function (l) { return width(l, size) > FEAT.flowW + 0.5; });
      if (tooWide) lines = wrapWords(words, size, FEAT.flowW);
      if (lines.length <= avail) return { mode: "flow", pitch: pitch, size: size, lines: lines };
    }
    var s2 = 4.8, p2 = s2 * 1.26;
    return { mode: "flow", pitch: p2, size: s2, lines: wrapWords(texts.map(function (t) { return "• " + t; }), s2, FEAT.flowW), overflow: true };
  }

  function drawFeatures(g, x0, texts) {
    if (!texts.length) return { mode: "empty" };
    var lay = layoutFeatures(texts);
    var i, y;
    if (lay.mode === "list") {
      for (i = 0; i < texts.length; i++) {
        y = FEAT.firstRule + i * lay.pitch;
        g.appendChild(el("circle", { cx: x0 + FEAT.bullet, cy: y - 3, r: 1.3, fill: "#777", stroke: "#777", "stroke-width": 0.7 }));
        g.appendChild(el("line", { x1: x0 + FEAT.textX, y1: y, x2: x0 + FEAT.textX + FEAT.textW, y2: y, stroke: "#bbb", "stroke-width": 0.65 }));
        g.appendChild(el("text", { x: x0 + FEAT.textX + 1, y: y - 2.2, "font-size": lay.size, fill: "#111", class: "feat" }, texts[i]));
      }
    } else {
      for (i = 0; i < lay.lines.length; i++) {
        y = FEAT.top + lay.size + i * lay.pitch;
        g.appendChild(el("text", { x: x0 + FEAT.flowX, y: y, "font-size": lay.size, fill: "#111", class: "feat" }, lay.lines[i]));
      }
    }
    return lay;
  }

  function drawFitted(g, text, x, y, max, min, maxW, attrs, bold) {
    var s = fitSize(text, max, min, maxW, bold);
    attrs = attrs || {};
    attrs.x = x; attrs.y = y; attrs.fill = "#111";
    if (bold) attrs["font-weight"] = "bold";
    if (s !== null) { attrs["font-size"] = s; g.appendChild(el("text", attrs, text)); return 1; }
    // two lines at the smallest size
    var lines = wrapWords(text.split(" "), min, maxW);
    var size = min;
    if (lines.length > 2) { size = min - 0.5; lines = wrapWords(text.split(" "), size, maxW); }
    var t = el("text", attrs);
    t.setAttribute("font-size", size);
    lines.forEach(function (ln, i) {
      var ts = el("tspan", { x: x, dy: i === 0 ? -(lines.length - 1) * size * 0.55 : size * 1.1 }, ln);
      t.appendChild(ts);
    });
    g.appendChild(t);
    return lines.length;
  }

  /* state: { cols: [ {cls, sub, level, optional:[...]} x3 ] } ; returns per-column layout info */
  function render(svg, state) {
    var dyn = svg.querySelector("#dyn");
    while (dyn.firstChild) dyn.removeChild(dyn.firstChild);
    var info = [];
    state.cols.forEach(function (col, i) {
      var x0 = COLS[i], g = el("g", { "data-col": i });
      dyn.appendChild(g);
      var res = { features: [], layout: null };
      if (col.cls) {
        // header cell
        drawFitted(g, col.cls, 10 + i * 96 + 48 - 0, 86, 10.5, 6.5, 90, { "text-anchor": "middle" }, true);
        // class column
        drawFitted(g, col.cls, x0 + 6, 577, 13, 8, 142, {}, true);
        if (col.level) {
          g.appendChild(el("text", { x: x0 + 172, y: 577, "font-size": 14, "font-weight": "bold", "text-anchor": "middle", fill: "#111" }, String(col.level)));
        }
        if (col.sub) drawFitted(g, col.sub, x0 + 6, 609, 10, 6.6, COL_W - 14, {}, false);
        var feats = DS.rules.page1Features(col.cls, col.level, col.sub, col.optional);
        res.features = feats;
        res.layout = drawFeatures(g, x0, feats.map(function (f) { return f.text; }));
      }
      info.push(res);
    });
    return info;
  }

  function build(container) {
    var svg = el("svg", {
      xmlns: NS, viewBox: "0 0 612 792", width: "8.5in", height: "11in", id: "sheet-svg",
      role: "img", "aria-label": "Dreamsphere character sheet, page 1", preserveAspectRatio: "xMidYMid meet",
    });
    svg.appendChild(el("rect", { x: 0, y: 0, width: 612, height: 792, fill: "#fff" }));
    var frame = el("g", { transform: "translate(12 13.8) scale(0.98)", id: "frame", "stroke-linecap": "butt" });
    frame.innerHTML = window.DS_ART;
    frame.appendChild(el("g", { id: "dyn" }));
    svg.appendChild(frame);
    measureEl = DS.measureEl();
    var nameLayer = el("g", { id: "name1" });
    frame.appendChild(nameLayer);
    // character name (typed on-screen, mirrored to Pages 2 and 3): sits in the existing CHARACTER NAME box, below its label
    DS.name.bind(nameLayer, { x: 14, y: 22, w: 282, h: 26, baseline: 41, size: 14, font: P1_FONT, label: "Character name (Page 1)" });
    container.appendChild(svg);
    return svg;
  }

  window.DS = window.DS || {};
  window.DS.sheet = { build: build, render: render, layoutFeatures: layoutFeatures, FEAT: FEAT };
})();
