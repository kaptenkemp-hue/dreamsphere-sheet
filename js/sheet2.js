/* Page 2 renderer. Static art (js/sheet2-art.js, generated from the supplied template) is never touched; only the
 * CLASS SPECIALIZATIONS interior (#dyn2) is drawn dynamically, inside a fixed rectangle, in a flexible 3-column layout.
 * Coordinates are page points (612 x 792, y down). */
(function () {
  "use strict";
  var NS = "http://www.w3.org/2000/svg";
  var BOX = { x: 29, y: 614.5, w: 554, h: 136, cols: 3, gap: 10 };   // interior of the CLASS SPECIALIZATIONS box
  BOX.colW = (BOX.w - (BOX.cols - 1) * BOX.gap) / BOX.cols;
  var GAPV = 3;
  /* Legibility policy, tried in order (most comfortable first). Nothing below the last level is ever used: body text >= 5.6 pt,
   tags >= 5.1 pt, write-in rows >= 9 pt tall and >= 54 pt wide. Units are points (the page is 612 x 792 pt). */
  var LEVELS = [
    { s: 1.00, lp: 12.0, lw: 70 }, { s: 1.00, lp: 11.0, lw: 66 }, { s: 1.00, lp: 10.0, lw: 62 }, { s: 0.96, lp: 9.6, lw: 58 },
    { s: 0.92, lp: 9.2, lw: 56 }, { s: 0.88, lp: 9.0, lw: 54 },
  ];
  var S_MIN = LEVELS[LEVELS.length - 1].s;

  var P2_FONT = '"Helvetica Neue", Helvetica, Arial, "Liberation Sans", sans-serif';   // same typeface as Pages 1 and 3 (the supplied references are Helvetica)
  var measureEl = null, cache = {};
  function el(name, attrs, text) {
    var e = document.createElementNS(NS, name);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (text !== undefined) e.textContent = text;
    return e;
  }
  /* width of text at 10pt, cached; scales linearly with font size */
  function w10(text, bold) {
    var key = (bold ? "b|" : "n|") + text;
    if (cache[key] !== undefined) return cache[key];
    measureEl.style.fontFamily = P2_FONT;
    measureEl.setAttribute("font-size", 10);
    measureEl.setAttribute("font-weight", bold ? "bold" : "normal");
    measureEl.textContent = text;
    var w = 0;
    try { w = measureEl.getComputedTextLength(); } catch (e) { w = 0; }
    if (!(w > 0)) w = text.length * 5.2;
    cache[key] = w;
    return w;
  }
  function tw(text, size, bold) { return w10(text, bold) * size / 10; }

  /* ---- sizes at scale s ---- */
  function M(lv) {
    var s = lv.s;
    return {
      s: s, title: 6.6 * s, tag: 5.8 * s, body: 6.4 * s, head: 8.6 * s,
      optPitch: 8 * s, optR: 2.3 * s, linePitch: lv.lp, lineMin: lv.lw,
      trkPitch: 8.6 * s, trkR: 2.4 * s, trkStep: 6.6 * s, valPitch: 8 * s, gapV: GAPV * s,
    };
  }
  function titleText(g) { return g.title.toUpperCase(); }
  function tagText(g) {
    if (g.type === "style") return g.tag;
    if (g.type === "checklist") return g.picks > 1 ? g.tag + " · choose " + g.picks : g.tag;
    return g.tag || "";
  }
  function headHeight(g, m, w) {
    var tags = tagText(g);
    var need = tw(titleText(g), m.title, true) + (tags ? tw(tags, m.tag) + 8 : 0);
    return m.head + (need > w ? m.tag + 2 : 0);
  }

  function trackerRowWidth(r, m) {
    var lab = r.label + (r.die ? " (" + r.die + ")" : "");
    var w = tw(lab, m.body) + 6;
    if (r.type === "circles") w += r.count * m.trkStep + (r.note ? tw(r.note, m.tag) + 4 : 0);
    else if (r.type === "field") w += 34 + tw(" / " + r.total, m.body);
    else w += tw(r.text, m.body, true);
    if (r.rest) w += tw(r.rest, m.tag) + 6;
    return w;
  }

  /* width of the left gutter that carries an inline group's title (and, when it spans 2+ rows, its source tag under it) */
  function inlineGutter(g, m, n) {
    var gw = tw(titleText(g), m.title, true) + 5;
    if (g.tag && n > 3 && g.type !== "style") gw = Math.max(gw, tw(g.tag, m.tag) + 5);
    return gw;
  }

  /* Layout of one group at width w: returns {h, k, rows, cellW} */
  function sizeGroup(g, m, w) {
    var hh = headHeight(g, m, w), k, rows, i;
    if (g.type === "style" || g.type === "checklist") {
      var cw = 0;
      g.options.forEach(function (o) { cw = Math.max(cw, tw(o, m.body) + (g.suffix && g.suffix[o] ? tw(g.suffix[o], m.tag) + 3 : 0)); });
      cw += m.optR * 2 + 7;
      k = Math.max(1, Math.min(g.options.length, Math.floor((w + 4) / (cw + 4))));
      if (cw > w) return { h: Infinity };
      rows = Math.ceil(g.options.length / k);
      var stdC = { h: hh + rows * m.optPitch + 1, k: k, rows: rows, cellW: (w - 0) / k };
      if (g.type === "checklist") {   // inline variant: the title sits in a left gutter, no header row
        var gw = inlineGutter(g, m, g.options.length), wc = w - gw, k2 = Math.floor((wc + 4) / (cw + 4));
        if (k2 >= 1) {
          var rows2 = Math.ceil(g.options.length / Math.min(k2, g.options.length)), kk = Math.min(k2, g.options.length);
          var inC = { h: rows2 * m.optPitch + 1, k: kk, rows: rows2, cellW: wc / kk, inline: true, gw: gw };
          if (inC.h <= stdC.h - 2) return inC;
        }
      }
      return stdC;
    }
    if (g.type === "lines") {
      k = Math.max(1, Math.min(g.count, Math.floor((w + 8) / (m.lineMin + 8))));
      rows = Math.ceil(g.count / k);
      var stdL = { h: hh + rows * m.linePitch + 1, k: k, rows: rows, cellW: (w - (k - 1) * 8) / k };
      var gwL = inlineGutter(g, m, g.count), wcL = w - gwL, kL = Math.min(g.count, Math.floor((wcL + 8) / (m.lineMin + 8)));
      if (kL >= 1) {
        var rowsL = Math.ceil(g.count / kL), inL = { h: rowsL * m.linePitch + 1, k: kL, rows: rowsL, cellW: (wcL - (kL - 1) * 8) / kL, inline: true, gw: gwL };
        if (inL.h <= stdL.h - 2) return inL;
      }
      return stdL;
    }
    if (g.type === "trackers" || g.type === "values") {
      var widths = g.rows.map(function (r) { return g.type === "trackers" ? trackerRowWidth(r, m) : tw(r.label, m.body) + 6 + tw(r.value, m.body, true); });
      var gap = g.type === "trackers" ? 10 : 12, flow = [], cur = [], used = 0;
      for (i = 0; i < widths.length; i++) {
        if (widths[i] > w) return { h: Infinity };
        if (cur.length && used + gap + widths[i] > w) { flow.push(cur); cur = []; used = 0; }
        used += (cur.length ? gap : 0) + widths[i]; cur.push(i);
      }
      if (cur.length) flow.push(cur);
      var pitch = g.type === "trackers" ? m.trkPitch : m.valPitch;
      return { h: hh + flow.length * pitch + 1, flow: flow, widths: widths, gap: gap };
    }
    return { h: Infinity };
  }

  function spanWidth(span) { return span * BOX.colW + (span - 1) * BOX.gap; }

  /* Pack groups into 3 columns with optional spans. Tries several orderings; returns placements or null. */
  function pack(groups, m) {
    var sizes = groups.map(function (g) {
      var by = [null];
      for (var sp = 1; sp <= BOX.cols; sp++) by.push(sizeGroup(g, m, spanWidth(sp)));
      return by;
    });
    var idx = groups.map(function (g, i) { return i; });
    function finite(i, sp) { return sizes[i][sp].h < Infinity ? sizes[i][sp].h : 1e6; }
    var orders = [
      idx.slice().sort(function (a, b) { return sizes[b][1].h - sizes[a][1].h || a - b; }),
      idx.slice().sort(function (a, b) { return finite(b, 3) - finite(a, 3) || a - b; }),
      idx.slice().sort(function (a, b) { return finite(b, 2) * 2 - finite(a, 2) * 2 || a - b; }),
      idx.slice().sort(function (a, b) { return a - b; }),
    ];
    var seed = 7;
    function rnd(n) { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed % n; }
    for (var sh = 0; sh < 40 && idx.length > 2; sh++) {
      var ord = idx.slice();
      for (var q = ord.length - 1; q > 0; q--) { var z = rnd(q + 1), tmp = ord[q]; ord[q] = ord[z]; ord[z] = tmp; }
      orders.push(ord);
    }
    var bestPlaced = null, bestBottom = Infinity;
    for (var o = 0; o < orders.length; o++) {
      var res = packOrder(sizes, orders[o], m);
      if (res && res.bottom < bestBottom) { bestPlaced = res.placed; bestBottom = res.bottom; }
    }
    return bestPlaced;
  }
  function packOrder(sizes, order, m) {
    var colY = [0, 0, 0], placed = [], maxB = 0;
    for (var oi = 0; oi < order.length; oi++) {
      var gi = order[oi], best = null;
      for (var sp = 1; sp <= BOX.cols; sp++) {
        var sz = sizes[gi][sp];
        if (!(sz.h < Infinity)) continue;
        for (var st = 0; st + sp <= BOX.cols; st++) {
          var y = 0;
          for (var c = st; c < st + sp; c++) y = Math.max(y, colY[c]);
          var bottom = y + sz.h;
          if (bottom > BOX.h + 0.001) continue;
          if (!best || bottom < best.bottom - 0.001 || (Math.abs(bottom - best.bottom) <= 0.001 && sp < best.span)) best = { span: sp, start: st, y: y, bottom: bottom, sz: sz };
        }
      }
      if (!best) return null;
      for (var c2 = best.start; c2 < best.start + best.span; c2++) colY[c2] = best.bottom + m.gapV;
      placed.push({ gi: order[oi], span: best.span, start: best.start, y: best.y, sz: best.sz });
      maxB = Math.max(maxB, best.bottom);
    }
    return { placed: placed, bottom: maxB };
  }


  var XHTML = "http://www.w3.org/1999/xhtml";
  function entries() { return window.DS.entries; }
  /* tick circle: visible ring (filled when ticked) + a larger transparent hit target; click / Enter / Space toggles */
  function tickCircle(parent, cx, cy, r, key, label, cls) {
    var g = el("g", { "class": "sp-tick", "data-key": key, role: "checkbox", tabindex: 0, "aria-label": label });
    var on = !!entries().get(key);
    var ring = el("circle", { cx: cx, cy: cy, r: r, fill: on ? "#222" : "none", stroke: "#222", "stroke-width": 0.55, "class": cls || "sp-circle" });
    g.setAttribute("aria-checked", on ? "true" : "false");
    g.appendChild(ring);
    g.appendChild(el("circle", { cx: cx, cy: cy, r: Math.max(r * 1.7, 4), fill: "transparent", stroke: "none", "class": "sp-hit" }));
    function flip() { var v = entries().toggle(key); ring.setAttribute("fill", v ? "#222" : "none"); g.setAttribute("aria-checked", v ? "true" : "false"); }
    g.addEventListener("click", flip);
    g.addEventListener("keydown", function (e) { if (e.key === " " || e.key === "Enter") { e.preventDefault(); flip(); } });
    parent.appendChild(g);
    return ring;
  }
  /* write-in line: underline + the typed text as real SVG text (so screenshots, PDFs and prints always show it).
   * Click / Enter / typing swaps in a text input for editing; leaving the field commits the value. */
  function writeLine(parent, x1, x2, ly, pitch, key, label, size) {
    var avail = x2 - x1 - 2;
    parent.appendChild(el("line", { x1: x1, y1: ly, x2: x2, y2: ly, stroke: "#888", "stroke-width": 0.45, "class": "sp-line" }));
    var val = el("text", { x: x1 + 1, y: ly - 2.1, "font-size": size, fill: "#111", "class": "sp-val", "data-key": key, "pointer-events": "none" });
    function setVal(v) {
      val.textContent = v || "";
      val.removeAttribute("textLength"); val.removeAttribute("lengthAdjust");
      if (v && tw(v, size) > avail) { val.setAttribute("textLength", avail); val.setAttribute("lengthAdjust", "spacingAndGlyphs"); }
    }
    setVal(entries().get(key));
    parent.appendChild(val);
    var hit = el("rect", { x: x1, y: ly - pitch + 0.8, width: x2 - x1, height: pitch - 0.2, fill: "transparent", "class": "sp-edit", tabindex: 0, role: "textbox", "aria-label": label });
    parent.appendChild(hit);
    var editing = null;
    function edit(seed) {
      if (editing) return;
      var fo = el("foreignObject", { x: x1, y: ly - pitch + 0.8, width: x2 - x1, height: pitch - 0.2, "class": "sp-fo" });
      var inp = document.createElementNS(XHTML, "input");
      inp.setAttribute("type", "text"); inp.setAttribute("class", "sp-input"); inp.setAttribute("aria-label", label);
      inp.setAttribute("autocomplete", "off"); inp.setAttribute("spellcheck", "false"); inp.setAttribute("data-key", key);
      inp.style.fontSize = size + "px";
      inp.value = seed !== undefined ? seed : (entries().get(key) || "");
      fo.appendChild(inp); parent.appendChild(fo); editing = fo; val.style.display = "none";
      function done(commit) {
        if (!editing) return;
        if (commit) { entries().set(key, inp.value); setVal(inp.value); }
        val.style.display = ""; if (fo.parentNode) fo.parentNode.removeChild(fo); editing = null;
      }
      inp.addEventListener("blur", function () { done(true); });
      inp.addEventListener("keydown", function (e) {
        if (e.key === "Enter") { e.preventDefault(); done(true); hit.focus(); }
        else if (e.key === "Escape") { e.preventDefault(); done(false); hit.focus(); }
      });
      inp.focus();
      if (seed === undefined) inp.select(); else inp.setSelectionRange(inp.value.length, inp.value.length);
    }
    hit.addEventListener("click", function () { edit(); });
    hit.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === "F2") { e.preventDefault(); edit(); }
      else if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) { e.preventDefault(); edit(e.key); }
    });
  }

  /* ---- drawing ---- */
  /* inline group: title in a left gutter on the first row, content to its right, no header rule */
  function drawInline(grp, g, x, y, w, sz, m) {
    var cx0 = x + sz.gw, i;
    var rowPitch = g.type === "lines" ? m.linePitch : m.optPitch;
    var base = g.type === "lines" ? y + m.linePitch - 1.6 : y + m.optPitch * 0.55 + m.body * 0.35;
    grp.appendChild(el("text", { x: x, y: base, "font-size": m.title, "font-weight": "bold", fill: "#1b1b1b" }, titleText(g)));
    if (g.tag && sz.rows >= 2 && (g.type === "lines" ? g.count : g.options.length) > 3)
      grp.appendChild(el("text", { x: x, y: base + rowPitch * 0.95, "font-size": m.tag, fill: "#666" }, g.tag));
    if (g.type === "checklist") {
      g.options.forEach(function (o, idx) {
        var r = Math.floor(idx / sz.k), c = idx % sz.k;
        var cx = cx0 + c * sz.cellW + m.optR + 0.6, cy = y + r * m.optPitch + m.optPitch * 0.55;
        tickCircle(grp, cx, cy, m.optR, g.key + ":" + o, g.title + ": " + o);
        grp.appendChild(el("text", { x: cx + m.optR + 2.4, y: cy + m.body * 0.35, "font-size": m.body, fill: "#111", "class": "sp-text", "pointer-events": "none" }, o));
      });
    } else {
      for (i = 0; i < g.count; i++) {
        var r2 = Math.floor(i / sz.k), c2 = i % sz.k;
        var lx = cx0 + c2 * (sz.cellW + 8), ly = y + (r2 + 1) * m.linePitch - 1.6;
        writeLine(grp, lx, lx + sz.cellW, ly, m.linePitch, g.lineKeys[i], g.title + " entry " + (i + 1), Math.min(7.4, m.linePitch * 0.72));
      }
    }
  }


  function drawGroup(parent, g, p, m) {
    var x = BOX.x + p.start * (BOX.colW + BOX.gap), y = BOX.y + p.y, w = spanWidth(p.span), sz = p.sz;
    var grp = el("g", { "class": "sp-group", "data-type": g.type, "data-title": g.title });
    parent.appendChild(grp);
    if (sz.inline) { drawInline(grp, g, x, y, w, sz, m); return; }
    var tags = tagText(g), title = titleText(g);
    var needTwo = tw(title, m.title, true) + (tags ? tw(tags, m.tag) + 8 : 0) > w;
    grp.appendChild(el("text", { x: x, y: y + m.title, "font-size": m.title, "font-weight": "bold", fill: "#1b1b1b" }, title));
    if (tags) {
      if (needTwo) grp.appendChild(el("text", { x: x, y: y + m.title + m.tag + 1.5, "font-size": m.tag, fill: "#666" }, tags));
      else grp.appendChild(el("text", { x: x + w, y: y + m.title, "font-size": m.tag, fill: "#666", "text-anchor": "end" }, tags));
    }
    var hh = headHeight(g, m, w);
    grp.appendChild(el("line", { x1: x, y1: y + m.title + 1.6, x2: x + w, y2: y + m.title + 1.6, stroke: "#999", "stroke-width": 0.4 }));
    var top = y + hh, i, cell;
    if (g.type === "style" || g.type === "checklist") {
      g.options.forEach(function (o, idx) {
        var r = Math.floor(idx / sz.k), c = idx % sz.k;
        var cx = x + c * sz.cellW + m.optR + 0.6, cy = top + r * m.optPitch + m.optPitch * 0.55;
        tickCircle(grp, cx, cy, m.optR, g.key + ":" + o, g.title + ": " + o);
        grp.appendChild(el("text", { x: cx + m.optR + 2.4, y: cy + m.body * 0.35, "font-size": m.body, fill: "#111", "class": "sp-text", "pointer-events": "none" }, o));
        if (g.suffix && g.suffix[o]) grp.appendChild(el("text", { x: cx + m.optR + 2.4 + tw(o, m.body) + 3, y: cy + m.tag * 0.35, "font-size": m.tag, fill: "#666", "pointer-events": "none" }, g.suffix[o]));
      });
    } else if (g.type === "lines") {
      for (i = 0; i < g.count; i++) {
        var r2 = Math.floor(i / sz.k), c2 = i % sz.k;
        var lx = x + c2 * (sz.cellW + 8), ly = top + (r2 + 1) * m.linePitch - 1.6;
        writeLine(grp, lx, lx + sz.cellW, ly, m.linePitch, g.lineKeys[i], g.title + " entry " + (i + 1), Math.min(7.4, m.linePitch * 0.72));
      }
    } else if (g.type === "trackers") {
      sz.flow.forEach(function (rowIdx, li) {
        var rx = x, ry = top + li * m.trkPitch + m.trkPitch * 0.7;
        rowIdx.forEach(function (idx) {
          var rw = g.rows[idx], lab = rw.label + (rw.die ? " (" + rw.die + ")" : "");
          grp.appendChild(el("text", { x: rx, y: ry, "font-size": m.body, fill: "#111", "class": "sp-text" }, lab));
          var cx0 = rx + tw(lab, m.body) + 6;
          if (rw.type === "circles") {
            for (var n = 0; n < rw.count; n++) tickCircle(grp, cx0 + m.trkR + n * m.trkStep, ry - m.body * 0.32, m.trkR, rw.key + ":" + n, rw.label + " " + (n + 1));
            cx0 += rw.count * m.trkStep;
            if (rw.note) { grp.appendChild(el("text", { x: cx0 + 1, y: ry, "font-size": m.tag, fill: "#666" }, rw.note)); cx0 += tw(rw.note, m.tag) + 4; }
          } else if (rw.type === "field") {
            writeLine(grp, cx0, cx0 + 30, ry + 0.8, m.trkPitch, rw.key + ":field", rw.label + " current", Math.min(7, m.trkPitch * 0.75));
            grp.appendChild(el("text", { x: cx0 + 32, y: ry, "font-size": m.body, fill: "#111" }, " / " + rw.total));
            cx0 += 34 + tw(" / " + rw.total, m.body);
          } else {
            grp.appendChild(el("text", { x: cx0, y: ry, "font-size": m.body, "font-weight": "bold", fill: "#111" }, rw.text));
            cx0 += tw(rw.text, m.body, true);
          }
          if (rw.rest) grp.appendChild(el("text", { x: cx0 + 4, y: ry, "font-size": m.tag, fill: "#666" }, rw.rest));
          rx += sz.widths[idx] + sz.gap;
        });
      });
    } else {
      sz.flow.forEach(function (rowIdx, li) {
        var vx = x, vy = top + li * m.valPitch + m.valPitch * 0.72;
        rowIdx.forEach(function (idx) {
          var rw = g.rows[idx];
          grp.appendChild(el("text", { x: vx, y: vy, "font-size": m.body, fill: "#111", "class": "sp-text" }, rw.label));
          grp.appendChild(el("text", { x: vx + tw(rw.label, m.body) + 6, y: vy, "font-size": m.body, "font-weight": "bold", fill: "#111", "class": "sp-text" }, rw.value));
          vx += sz.widths[idx] + sz.gap;
        });
      });
    }
  }

  function render(svg, state) {
    var dyn = svg.querySelector("#dyn2");
    while (dyn.firstChild) dyn.removeChild(dyn.firstChild);
    var groups = DS.specs.build(state);
    var info = { groups: groups, scale: null, overflow: false, placed: [] };
    if (!groups.length) return info;
    var placed = null, m = null;
    for (var li = 0; li < LEVELS.length; li++) {
      m = M(LEVELS[li]);
      placed = pack(groups, m);
      if (placed) { info.scale = LEVELS[li].s; info.level = li; break; }
    }
    if (!placed) {   // never drop content: draw everything at the tightest level and flag the overflow
      info.overflow = true; info.scale = S_MIN; info.level = LEVELS.length - 1; m = M(LEVELS[LEVELS.length - 1]);
      placed = [];
      var y = 0;
      groups.forEach(function (g, gi) {
        var sz = sizeGroup(g, m, spanWidth(3));
        placed.push({ gi: gi, span: 3, start: 0, y: y, sz: sz }); y += sz.h + m.gapV;
      });
    }
    info.metrics = { body: m.body, tag: m.tag, linePitch: m.linePitch, lineMin: m.lineMin };
    placed.forEach(function (p) { drawGroup(dyn, groups[p.gi], p, m); });
    info.placed = placed;
    return info;
  }

  function build(container) {
    var svg = el("svg", { xmlns: NS, viewBox: "0 0 612 792", width: "8.5in", height: "11in", id: "sheet2-svg", role: "img",
      "aria-label": "Dreamsphere character sheet, page 2", preserveAspectRatio: "xMidYMid meet" });
    svg.appendChild(el("rect", { x: 0, y: 0, width: 612, height: 792, fill: "#fff" }));
    var art = el("g", { id: "art2" });
    art.innerHTML = window.DS_ART2;
    svg.appendChild(art);
    svg.appendChild(el("g", { id: "dyn2" }));
    measureEl = DS.measureEl();
    var nameLayer = el("g", { id: "name2" });
    svg.appendChild(nameLayer);
    DS.name.bind(nameLayer, { x: 32, y: 36, w: 548, h: 14, baseline: 47, size: 10, font: '"Helvetica Neue", Helvetica, Arial, "Liberation Sans", sans-serif', label: "Character name (Page 2)" });
    container.appendChild(svg);
    return svg;
  }

  window.DS = window.DS || {};
  window.DS.sheet2 = { build: build, render: render, LEVELS: LEVELS, BOX: BOX, pack: pack, M: M, sizeGroup: sizeGroup, clearCache: function () { cache = {}; } };
})();
