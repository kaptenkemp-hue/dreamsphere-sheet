(function () {
  var app = DS.app, rules = DS.rules, S2 = DS.sheet2;
  function setCols(cols, withOpt) {
    app.state.cols = [0, 1, 2].map(function (i) {
      var c = cols[i]; if (!c) return { cls: "", level: 0, sub: "", optional: [] };
      var opt = withOpt ? rules.optionalGroups(c[0], c[2] || "", c[1]).map(function (g) { return g.group; }) : [];
      return { cls: c[0], level: c[1], sub: c[2] || "", optional: opt };
    });
  }
  function weight(cn, sub, withOpt) {
    setCols([[cn, 20, sub]], withOpt);
    var g = DS.specs.build(app.state), m = S2.M(S2.LEVELS[5], true), w = 3 * S2.BOX.colW + 2 * S2.BOX.gap, t = 0;
    g.forEach(function (x) { var s = S2.sizeGroup(x, m, w).h; t += (s < Infinity ? s : 300); });
    return t;
  }
  function run(withOpt) {
    var combos = [];
    rules.classNames().forEach(function (cn) { [null].concat(rules.getClass(cn).subclasses).forEach(function (sc) { combos.push({ cn: cn, sub: sc ? sc.name : "", w: weight(cn, sc ? sc.name : "", withOpt) }); }); });
    var byClass = {}; combos.forEach(function (c) { (byClass[c.cn] = byClass[c.cn] || []).push(c); });
    var top = []; Object.keys(byClass).forEach(function (k) { byClass[k].sort(function (a, b) { return b.w - a.w; }); top = top.concat(byClass[k].slice(0, 3)); });
    var res = { n: 0, overflow: [], density: [], compact: 0, minComfort: 0, byComfort: {}, withOpt: withOpt }, n = top.length;
    function one(idx) {
      var b = idx.map(function (i) { return [top[i].cn, 20, top[i].sub]; });
      var cls = {}; for (var q = 0; q < b.length; q++) { if (cls[b[q][0]]) return; cls[b[q][0]] = 1; }
      setCols(b, withOpt); var info = S2.render(app.getSvg2(), app.state);
      res.n++; res.layouts = res.layouts || {}; res.layouts[info.layout] = (res.layouts[info.layout] || 0) + 1; if (info.compact) res.compact++;
      res.byComfort[info.level] = (res.byComfort[info.level] || 0) + 1;
      if (info.layout !== "class") res.density.push(b.map(function (x) { return x[0] + "/" + x[2]; }).join(" + "));
      if (info.overflow) res.overflow.push(b.map(function (x) { return x[0] + "/" + x[2]; }).join(" + "));
    }
    for (var i = 0; i < n; i++) for (var j = i + 1; j < n; j++) { one([i, j]); for (var k = j + 1; k < n; k++) one([i, j, k]); }
    res.top = top.slice(0, 6).map(function (t) { return t.cn + "/" + t.sub + " " + Math.round(t.w); });
    return res;
  }
  return JSON.stringify({ plain: run(false), allOptional: run(true) });
})()
