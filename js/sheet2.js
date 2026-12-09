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
  function M(lv, compact) {
    var s = lv.s;
    return {
      s: s, title: 6.6 * s, tag: 5.8 * s, body: 6.4 * s, head: (compact ? 8.0 : 8.6) * s,
      optPitch: (compact ? 7.9 : 8.4) * s, optR: 3.0 * s, linePitch: lv.lp, lineMin: lv.lw,
      trkPitch: (compact ? 8.6 : 9.2) * s, trkR: 3.0 * s, trkStep: 7.8 * s, fieldW: 24 * s, valPitch: 8 * s, gapV: (compact ? 1.2 : GAPV) * s,
    };
  }
  function titleText(g) { return (g.runin ? g.runin + " · " : "") + g.title.toUpperCase(); }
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
    if (r.type === "label") return tw(r.label, m.title, true) + 5;
    var lab = r.label + (r.die ? " (" + r.die + ")" : "");
    var w = tw(lab, m.body) + 6;
    if (r.type === "circles") w += r.count * m.trkStep + (r.note ? tw(r.note, m.tag) + 4 : 0);
    else if (r.type === "field") w += 34 + tw(" / " + r.total, m.body) + (r.note ? tw(r.note, m.tag) + 4 : 0);
    else if (r.type === "named") w += 6 + m.fieldW * 2.4 + 3 + r.count * m.trkStep + (r.note ? tw(r.note, m.tag) + 4 : 0);
    else if (r.type === "fields") w += r.count * (m.fieldW * (r.w || 1) + 3) + (r.note ? tw(r.note, m.tag) + 4 : 0);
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
    var hh = g.cont ? 0 : headHeight(g, m, w), k, rows, i;
    if (g.type === "style" || g.type === "checklist") {
      var cw = 0;
      g.options.forEach(function (o) { cw = Math.max(cw, tw(o, m.body) + (g.suffix && g.suffix[o] ? tw(g.suffix[o], m.tag) + 3 : 0)); });
      cw += m.optR * 2 + 7;
      k = Math.max(1, Math.min(g.options.length, Math.floor((w + 4) / (cw + 4))));
      if (cw > w) return { h: Infinity };
      rows = Math.ceil(g.options.length / k);
      var stdC = { h: hh + rows * m.optPitch + 1, k: k, rows: rows, cellW: (w - 0) / k };
      if (g.type === "checklist" && !g.cont) {   // inline variant: the title sits in a left gutter, no header row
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
      if (kL >= 1 && !g.cont) {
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

  /* Last-resort layout: long write-in lists and tracker lists are cut into pieces that can sit in different columns.
   * Only the first piece carries the heading; every mark keeps its own key, so manual entries are unaffected. */
  function splitGroups(groups) {
    var out = [];
    groups.forEach(function (g) {
      if (g.type === "lines" && g.count >= 6) {
        var per = 4, n = Math.ceil(g.count / per);
        for (var i = 0; i < n; i++) {
          var from = i * per, to = Math.min(g.count, from + per), c = {}; for (var k in g) c[k] = g[k];
          c.count = to - from; c.lineKeys = g.lineKeys.slice(from, to); c.cont = i > 0; c.key = g.key + (i ? "#" + i : ""); out.push(c);
        }
      } else if (g.type === "trackers" && g.rows.length > 3) {
        var pieces = Math.ceil(g.rows.length / 3), size = Math.ceil(g.rows.length / pieces);
        for (var j = 0; j < pieces; j++) { var d = {}; for (var q in g) d[q] = g[q]; d.rows = g.rows.slice(j * size, (j + 1) * size); d.cont = j > 0; d.key = g.key + (j ? "#" + j : ""); out.push(d); }
      } else out.push(g);
    });
    return out;
  }

  function spanWidth(span) { return span * BOX.colW + (span - 1) * BOX.gap; }

  /* ---- class-grouped layout (preferred) ----
   * Content is grouped by the class that granted it: a block per class (plus one for groups several classes share, such as Fighting Style), with
   * the reading order base selections, base trackers, subclass selections, subclass trackers. Each block gets as many columns as it needs (not equal
   * shares) and several small blocks may share columns. Inside a block the order is kept (no reshuffling for density). Used whenever it fits at some
   * text size; otherwise the density-first layouts below take over. */
  function innerPack(groups, m, k, maxH) {
    // order-preserving beam search: groups are placed in reading order; each may take any span/column that is free, and the best few partial layouts
    // (lowest tallest column, then lowest total) are kept, so related groups stay together while the block still fills its columns well
    var W = 24, states = [{ colY: [], placed: [], bottom: 0 }], i, w = function (sp) { return sp * BOX.colW + (sp - 1) * BOX.gap; };
    for (i = 0; i < k; i++) states[0].colY.push(0);
    for (var gi = 0; gi < groups.length; gi++) {
      var next = [], opts = [];
      for (var sp = 1; sp <= k; sp++) { var sz = sizeGroup(groups[gi], m, w(sp)); if (sz.h < Infinity) opts.push({ sp: sp, sz: sz }); }
      states.forEach(function (st0) {
        opts.forEach(function (o) {
          for (var st = 0; st + o.sp <= k; st++) {
            var y = 0, c; for (c = st; c < st + o.sp; c++) y = Math.max(y, st0.colY[c]);
            var bot = y + o.sz.h; if (bot > maxH + 0.001) continue;
            var cy = st0.colY.slice(); for (c = st; c < st + o.sp; c++) cy[c] = bot + m.gapV;
            next.push({ colY: cy, placed: st0.placed.concat([{ gi: gi, span: o.sp, start: st, y: y, sz: o.sz }]), bottom: Math.max(st0.bottom, bot) });
          }
        });
      });
      if (!next.length) return null;
      next.sort(function (a2, b2) { return a2.bottom - b2.bottom || a2.colY.reduce(function (x, y) { return x + y; }, 0) - b2.colY.reduce(function (x, y) { return x + y; }, 0); });
      states = next.slice(0, W);
    }
    return { placed: states[0].placed, h: states[0].bottom };
  }
  function classBlocks(groups) {
    var order = [], by = {};
    groups.forEach(function (g, gi) {
      var k = g.owner || "~shared";
      if (!by[k]) { by[k] = { owner: k, items: [], sub: "" }; order.push(by[k]); }
      by[k].items.push({ g: g, gi: gi }); if (g.ownerSub && !by[k].sub) by[k].sub = g.ownerSub;
    });
    order.forEach(function (b) { b.col = b.owner === "~shared" ? -1 : Math.min.apply(null, b.items.map(function (x) { return x.g.colIdx; })); });
    order.sort(function (a, b) { return a.col - b.col; });   // shared groups first, then the classes in the order of the class columns
    order.forEach(function (b) { b.items.sort(function (x, y) { return x.g.rank - y.g.rank || x.g.pos - y.g.pos; }); });
    return order;
  }
  /* Lay out a list of blocks (a block is a class's groups, or one continuation chunk of it). A continuation chunk has a compact heading.
   * hmax is the height available (BOX.h, or a large number to measure how much a layout would need). */
  function withRunin(g, label) {
    var c = {}; for (var k in g) c[k] = g[k];
    if (g.type === "trackers") c.rows = [{ type: "label", label: label }].concat(g.rows); else c.runin = label;
    return c;
  }
  function layoutBlocks(blocks, m, hmax, runin) {
    var clones = {};
    if (runin) blocks = blocks.map(function (b) {
      var label = (b.owner === "~shared" ? "SHARED" : b.owner.toUpperCase()) + (b.cont ? " · cont." : "");
      return { owner: b.owner, sub: b.sub, col: b.col, cont: b.cont, items: b.items.map(function (x, i) { if (i) return x; var c2 = withRunin(x.g, label); clones[x.gi] = c2; return { g: c2, gi: x.gi }; }) };
    });
    var n = blocks.length, hbFull = runin ? 0 : m.title + 3, hbCont = runin ? 0 : m.tag + 3.2;
    var opts = blocks.map(function (b) {
      var hb = b.cont ? hbCont : hbFull, by = [null];
      for (var s2 = 1; s2 <= BOX.cols; s2++) {
        var ip = innerPack(b.items.map(function (x) { return x.g; }), m, s2, hmax - hb);
        by.push(ip ? { h: hb + ip.h + 1, ip: ip, hb: hb } : null);
      }
      return by;
    });
    // whole classes may swap places, but the chunks of one class always stay in reading order
    var units = [], ui = {};
    blocks.forEach(function (b, bi) { if (ui[b.owner] === undefined) { ui[b.owner] = units.length; units.push([]); } units[ui[b.owner]].push(bi); });
    var perms = [];
    (function permute(arr, rest) { if (!rest.length) { perms.push(arr); return; } rest.forEach(function (u, k) { permute(arr.concat(u), rest.slice(0, k).concat(rest.slice(k + 1))); }); })([], units);
    var best = null, bestOrder = null, order = null;
    function walk(bi, colY, plan, maxB) {
      if (bi === n) {
        var score = maxB * 100 + plan.reduce(function (a, p) { return a + p.y; }, 0);
        if (!best || score < best.score - 0.001) { best = { score: score, plan: plan.slice(), maxB: maxB }; bestOrder = order; }
        return;
      }
      for (var s3 = 1; s3 <= BOX.cols; s3++) {
        var o = opts[order[bi]][s3]; if (!o) continue;
        for (var st = 0; st + s3 <= BOX.cols; st++) {
          var y = 0, c; for (c = st; c < st + s3; c++) y = Math.max(y, colY[c]);
          if (y + o.h > hmax + 0.001) continue;
          var prev = bi > 0 ? plan[bi - 1] : null, pen = 0;
          // reading order: a continuation chunk comes after its first chunk (further right, or lower), never above or to the left of it
          if (prev && blocks[order[bi]].owner === blocks[order[bi - 1]].owner && (y < prev.y - 0.5 || (y <= prev.y + 0.5 && st < prev.start))) pen = 1000;
          var cy = colY.slice(); for (c = st; c < st + s3; c++) cy[c] = y + o.h + m.gapV;
          plan.push({ span: s3, start: st, y: y, o: o }); walk(bi + 1, cy, plan, Math.max(maxB, y + o.h + pen)); plan.pop();
        }
      }
    }
    for (var pi = 0; pi < perms.length; pi++) { order = perms[pi]; walk(0, [0, 0, 0], [], 0); if (best && pi === 0 && best.maxB <= hmax) break; }
    if (!best || best.maxB > hmax + 0.001) return null;
    var placed = [], blockPl = [];
    best.plan.forEach(function (pl, bi) {
      var bk = blocks[bestOrder[bi]];
      blockPl.push({ block: bk, start: pl.start, span: pl.span, y: pl.y, hb: pl.o.hb, h: pl.o.h });
      pl.o.ip.placed.forEach(function (q) {
        placed.push({ gi: bk.items[q.gi].gi, span: q.span, start: pl.start + q.start, y: pl.y + pl.o.hb + q.y, sz: q.sz });
      });
    });
    return { placed: placed, blocks: blockPl, bottom: best.maxB, clones: clones, runin: !!runin };
  }
  function classLayout(groups, m, runin) { return layoutBlocks(classBlocks(groups), m, BOX.h, runin); }

  /* A class block that cannot sit in one rectangle continues in another column under a compact heading. Starting from the whole blocks,
   * the block that is tallest is cut at the point that balances the halves; each cut is tried at three points and the one needing the least
   * height is kept, until everything fits (at most three cuts). Class identity stays on every piece. */
  function splitClassLayout(groups, m, runin) {
    var blocks = classBlocks(groups), LIM = 1000, i;
    for (var cuts = 0; cuts < 4; cuts++) {
      var r = layoutBlocks(blocks, m, BOX.h, runin);
      if (r) return r;
      var cand = [];
      blocks.forEach(function (b, bi) {
        if (b.items.length < 2) return;
        var tot = b.items.reduce(function (a, x) { return a + sizeGroup(x.g, m, spanWidth(3)).h; }, 0), acc = 0, half = tot / 2, mid = 1;
        for (i = 0; i < b.items.length - 1; i++) { acc += sizeGroup(b.items[i].g, m, spanWidth(3)).h; if (acc >= half) { mid = i + 1; break; } mid = i + 1; }
        [mid, mid - 1, mid + 1].forEach(function (k) {
          if (k < 1 || k > b.items.length - 1) return;
          var b1 = { owner: b.owner, items: b.items.slice(0, k), sub: b.sub, col: b.col, cont: b.cont }, b2 = { owner: b.owner, items: b.items.slice(k), sub: b.sub, col: b.col, cont: true };
          var nb = blocks.slice(0, bi).concat([b1, b2], blocks.slice(bi + 1)), t = layoutBlocks(nb, m, LIM, runin);
          if (t) cand.push({ blocks: nb, need: t.bottom, tot: tot });
        });
      });
      if (!cand.length) return null;
      cand.sort(function (a, b) { return a.need - b.need || b.tot - a.tot; });
      blocks = cand[0].blocks;
    }
    return layoutBlocks(blocks, m, BOX.h, runin);
  }
  function drawBlockHeader(parent, bp, m, groups) {
    var x = BOX.x + bp.start * (BOX.colW + BOX.gap), y = BOX.y + bp.y, w = spanWidth(bp.span), cont = !!bp.block.cont;
    var name = bp.block.owner === "~shared" ? "SHARED" : bp.block.owner.toUpperCase();
    var grp = el("g", { "class": "sp-block", "data-title": name, "data-cont": cont ? "1" : "0" });
    parent.appendChild(grp);
    if (cont) {
      grp.appendChild(el("text", { x: x, y: y + m.tag, "font-size": m.tag, "font-weight": "bold", fill: "#444", "class": "sp-block-title" }, name + " · cont."));
      if (bp.block.sub) grp.appendChild(el("text", { x: x + w, y: y + m.tag, "font-size": m.tag, fill: "#777", "text-anchor": "end" }, bp.block.sub));
      grp.appendChild(el("line", { x1: x, y1: y + m.tag + 1.3, x2: x + w, y2: y + m.tag + 1.3, stroke: "#999", "stroke-width": 0.4 }));
      return;
    }
    grp.appendChild(el("text", { x: x, y: y + m.title, "font-size": m.title, "font-weight": "bold", fill: "#1b1b1b", "class": "sp-block-title" }, name));
    if (bp.block.sub) grp.appendChild(el("text", { x: x + w, y: y + m.title, "font-size": m.tag, fill: "#666", "text-anchor": "end" }, bp.block.sub));
    grp.appendChild(el("line", { x1: x, y1: y + m.title + 1.4, x2: x + w, y2: y + m.title + 1.4, stroke: "#333", "stroke-width": 0.5 }));
  }

  /* Pack groups into 3 columns with optional spans. Tries several orderings; returns placements or null. */
  function pack(groups, m, tries) {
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
    for (var sh = 0; sh < (tries || 40) && idx.length > 2; sh++) {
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
    if (g.cont) { drawBody(grp, g, x, y, sz, m); return; }
    var tags = tagText(g), title = titleText(g);
    var needTwo = tw(title, m.title, true) + (tags ? tw(tags, m.tag) + 8 : 0) > w;
    grp.appendChild(el("text", { x: x, y: y + m.title, "font-size": m.title, "font-weight": "bold", fill: "#1b1b1b" }, title));
    if (tags) {
      if (needTwo) grp.appendChild(el("text", { x: x, y: y + m.title + m.tag + 1.5, "font-size": m.tag, fill: "#666" }, tags));
      else grp.appendChild(el("text", { x: x + w, y: y + m.title, "font-size": m.tag, fill: "#666", "text-anchor": "end" }, tags));
    }
    var hh = headHeight(g, m, w);
    grp.appendChild(el("line", { x1: x, y1: y + m.title + 1.6, x2: x + w, y2: y + m.title + 1.6, stroke: "#999", "stroke-width": 0.4 }));
    drawBody(grp, g, x, y + hh, sz, m);
  }

  function drawBody(grp, g, x, top, sz, m) {
    var i, cell;
    if (g.cont) top = top;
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
          if (rw.type === "label") { grp.appendChild(el("text", { x: rx, y: ry, "font-size": m.title, "font-weight": "bold", fill: "#1b1b1b", "class": "sp-runin" }, rw.label)); rx += sz.widths[idx] + sz.gap; return; }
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
            if (rw.note) { grp.appendChild(el("text", { x: cx0 + 1, y: ry, "font-size": m.tag, fill: "#666" }, rw.note)); cx0 += tw(rw.note, m.tag) + 4; }
          } else if (rw.type === "named") {
            var nw = m.fieldW * 2.4;
            writeLine(grp, cx0, cx0 + nw, ry + 0.8, m.trkPitch, rw.key + ":name", rw.label + " name", Math.min(7, m.trkPitch * 0.75));
            for (var nn = 0; nn < rw.count; nn++) tickCircle(grp, cx0 + nw + 4 + m.trkR + nn * m.trkStep, ry - m.body * 0.32, m.trkR, rw.key + ":" + nn, rw.label + " mark " + (nn + 1));
            cx0 += nw + 3 + rw.count * m.trkStep;
            if (rw.note) { grp.appendChild(el("text", { x: cx0 + 1, y: ry, "font-size": m.tag, fill: "#666" }, rw.note)); cx0 += tw(rw.note, m.tag) + 4; }
          } else if (rw.type === "fields") {
            var fw = m.fieldW * (rw.w || 1);
            for (var fn = 0; fn < rw.count; fn++) writeLine(grp, cx0 + fn * (fw + 3), cx0 + fn * (fw + 3) + fw, ry + 0.8, m.trkPitch, rw.key + ":f" + fn, rw.label + " " + (fn + 1), Math.min(7, m.trkPitch * 0.75));
            cx0 += rw.count * (fw + 3);
            if (rw.note) { grp.appendChild(el("text", { x: cx0 + 1, y: ry, "font-size": m.tag, fill: "#666" }, rw.note)); cx0 += tw(rw.note, m.tag) + 4; }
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
    var info = { groups: groups, blocks: null, scale: null, overflow: false, placed: [] };
    if (!groups.length) return info;
    var placed = null, m = null, compactGroups = null, flowGroups = null, blocksPl = null;
    var classG = DS.specs.build(state, { byClass: true });
    // Preferences, in order: (1) class blocks with their own heading, whole; (2) blocks that continue in another column under a compact heading;
    // (3) the same with the class name run into the first line of each block, which saves the heading row. Class identity is never dropped.
    var tiers = [["class", function (mm) { return classLayout(classG, mm, false); }], ["class-split", function (mm) { return splitClassLayout(classG, mm, false); }],
      ["class-runin", function (mm) { return classLayout(classG, mm, true); }], ["class-runin-split", function (mm) { return splitClassLayout(classG, mm, true); }]];
    tiers.forEach(function (tier) {
      for (var lt = 0; lt < LEVELS.length && !placed; lt++) {
        for (var ct = 0; ct < 2 && !placed; ct++) {
          var mt = M(LEVELS[lt], !!ct), rt = tier[1](mt);
          if (rt) {
            placed = rt.placed; m = mt; blocksPl = rt.runin ? null : rt.blocks; groups = classG.slice();
            Object.keys(rt.clones || {}).forEach(function (k) { groups[k] = rt.clones[k]; });
            info.groups = groups; info.scale = LEVELS[lt].s; info.level = lt; info.compact = !!ct; info.layout = tier[0];
          }
        }
      }
    });
    if (!placed) [40, 800].forEach(function (tries) {
      for (var li = 0; li < LEVELS.length && !placed; li++) { attempt(0, li, tries); if (!placed) attempt(1, li, tries); }
      for (var lj = 0; lj < LEVELS.length && !placed; lj++) attempt(2, lj, tries);
    });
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
    if (blocksPl) blocksPl.forEach(function (bp) { drawBlockHeader(dyn, bp, m, groups); });
    placed.forEach(function (p) { drawGroup(dyn, groups[p.gi], p, m); });
    if (!info.layout) info.layout = "density";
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
  window.DS.sheet2 = { classBlocks: classBlocks, layoutBlocks: layoutBlocks, splitClassLayout: splitClassLayout, splitGroups: splitGroups, build: build, render: render, LEVELS: LEVELS, BOX: BOX, pack: pack, M: M, sizeGroup: sizeGroup, clearCache: function () { cache = {}; } };
})();
