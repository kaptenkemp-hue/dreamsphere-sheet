/* Hand-written Page 2 specialization entries (typed lines, ticked circles), keyed by stable group/option keys so they
 * survive class, subclass and level changes for as long as the specialization remains applicable. Kept in this browser
 * only (localStorage); nothing is sent anywhere. */
(function () {
  "use strict";
  var KEY = "dreamsphere.entries.v1", data = {}, persist = true;
  function load() { try { data = JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (e) { data = {}; } }
  function save() { if (!persist) return; try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (e) { /* storage unavailable: keep in memory */ } }
  load();
  window.DS = window.DS || {};
  window.DS.entries = {
    get: function (k) { return data[k]; },
    set: function (k, v) { if (v === "" || v === false || v === undefined || v === null) delete data[k]; else data[k] = v; save(); },
    toggle: function (k) { var on = !data[k]; this.set(k, on ? "1" : ""); return on; },
    all: function () { return data; },
    clear: function () { data = {}; save(); },
    setPersist: function (on) { persist = !!on; if (!persist) data = {}; },
  };
})();
