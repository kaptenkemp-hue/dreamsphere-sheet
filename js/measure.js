/* One shared, always-rendered, off-screen text element for measuring text width. Both sheets use it, so layout is the
 * same whichever page tab is showing (a page hidden with display:none cannot be measured in place). */
(function () {
  "use strict";
  var NS = "http://www.w3.org/2000/svg", el = null;
  window.DS = window.DS || {};
  window.DS.measureEl = function () {
    if (el && el.isConnected) return el;
    var svg = document.createElementNS(NS, "svg");
    svg.setAttribute("id", "measure-svg"); svg.setAttribute("aria-hidden", "true"); svg.setAttribute("width", "10"); svg.setAttribute("height", "10");
    svg.style.cssText = "position:absolute;left:-9999px;top:0;overflow:hidden;visibility:hidden;pointer-events:none";
    el = document.createElementNS(NS, "text");
    el.setAttribute("x", "0"); el.setAttribute("y", "10"); el.textContent = "x";
    svg.appendChild(el); document.body.appendChild(svg);
    return el;
  };
})();
