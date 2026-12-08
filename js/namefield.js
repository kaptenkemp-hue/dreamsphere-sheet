/* One character name, typed on any page and shown on all three. The value lives with the other hand-entered values
 * (DS.entries, this browser only) and is drawn as real SVG text, so it prints. An empty name leaves the printed blank
 * field exactly as designed, writable by hand. Click (or Tab to) the name field to type. */
(function () {
  "use strict";
  var NS = "http://www.w3.org/2000/svg", XHTML = "http://www.w3.org/1999/xhtml", KEY = "name:character", fields = [];
  function el(name, attrs, text) {
    var e = document.createElementNS(NS, name);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (text !== undefined) e.textContent = text;
    return e;
  }
  function fit(f, v) {
    f.text.textContent = v || "";
    f.text.removeAttribute("textLength"); f.text.removeAttribute("lengthAdjust");
    if (v) {
      var m = DS.measureEl(); m.style.fontFamily = f.font; m.setAttribute("font-size", f.size); m.setAttribute("font-weight", "normal"); m.textContent = v;
      var w = 0; try { w = m.getComputedTextLength(); } catch (e) { w = 0; }
      if (w > f.w) { f.text.setAttribute("textLength", f.w); f.text.setAttribute("lengthAdjust", "spacingAndGlyphs"); }
    }
  }
  function setAll(v) { fields.forEach(function (f) { fit(f, v); }); }
  function get() { return DS.entries.get(KEY) || ""; }
  /* spec: { x, y, w, h (hit area), baseline, size, font, label } in the parent's own coordinates */
  function bind(parent, spec) {
    var f = { w: spec.w - 4, size: spec.size, font: spec.font };
    f.text = el("text", { x: spec.x + 2, y: spec.baseline, "font-size": spec.size, fill: "#111", "class": "name-val", "pointer-events": "none" });
    f.text.style.fontFamily = spec.font;
    var hit = el("rect", { x: spec.x, y: spec.y, width: spec.w, height: spec.h, fill: "transparent", "class": "sp-edit name-hit", tabindex: 0, role: "textbox", "aria-label": spec.label || "Character name" });
    parent.appendChild(f.text); parent.appendChild(hit); fields.push(f);
    var editing = null;
    function edit(seed) {
      if (editing) return;
      var fo = el("foreignObject", { x: spec.x, y: spec.y, width: spec.w, height: spec.h, "class": "sp-fo" });
      var inp = document.createElementNS(XHTML, "input");
      inp.setAttribute("type", "text"); inp.setAttribute("class", "sp-input"); inp.setAttribute("aria-label", spec.label || "Character name");
      inp.setAttribute("autocomplete", "off"); inp.setAttribute("spellcheck", "false"); inp.style.fontSize = spec.size + "px"; inp.style.fontFamily = spec.font;
      inp.value = seed !== undefined ? seed : get();
      fo.appendChild(inp); parent.appendChild(fo); editing = fo; f.text.style.display = "none";
      function done(commit) {
        if (!editing) return;
        if (commit) { DS.entries.set(KEY, inp.value); setAll(inp.value); }
        f.text.style.display = ""; if (fo.parentNode) fo.parentNode.removeChild(fo); editing = null;
      }
      inp.addEventListener("blur", function () { done(true); });
      inp.addEventListener("keydown", function (e) {
        if (e.key === "Enter") { e.preventDefault(); done(true); hit.focus(); } else if (e.key === "Escape") { e.preventDefault(); done(false); hit.focus(); }
      });
      inp.focus(); if (seed === undefined) inp.select(); else inp.setSelectionRange(inp.value.length, inp.value.length);
    }
    hit.addEventListener("click", function () { edit(); });
    hit.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === "F2") { e.preventDefault(); edit(); }
      else if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) { e.preventDefault(); edit(e.key); }
    });
    fit(f, get());
    return f;
  }
  window.DS = window.DS || {};
  window.DS.name = { bind: bind, get: get, set: function (v) { DS.entries.set(KEY, v); setAll(v); }, refresh: function () { setAll(get()); } };
})();
