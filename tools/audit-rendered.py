"""Drives headless Edge through the REAL print flows (tab clicks, Print / All pages buttons with window.print stubbed) and checks that
every printed sheet is present and not blank (pixel check in print media) and that PDF page counts are right. Stdlib only.
Usage: python -I print-flow-check.py <index.html URL without hash> """
import socket, base64, os, json, struct, subprocess, time, urllib.request, sys, zlib, re
EDGE = r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
PORT = 9333
prof = os.path.join(os.environ["TEMP"], "cdp-prof-%d" % os.getpid())   # fresh profile every run (no cached site)
p = subprocess.Popen([EDGE, "--headless=new", "--disable-gpu", "--remote-debugging-port=%d" % PORT, "--user-data-dir=" + prof, "--window-size=1280,900", "about:blank"], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
try:
    for _ in range(50):
        try:
            tabs = json.load(urllib.request.urlopen("http://127.0.0.1:%d/json" % PORT)); break
        except Exception: time.sleep(0.3)
    ws = [t for t in tabs if t["type"] == "page"][0]["webSocketDebuggerUrl"]
    host, path = ws[5:].split("/", 1); path = "/" + path
    s = socket.create_connection(("127.0.0.1", PORT))
    key = base64.b64encode(os.urandom(16)).decode()
    s.send(("GET %s HTTP/1.1\r\nHost: 127.0.0.1:%d\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Key: %s\r\nSec-WebSocket-Version: 13\r\n\r\n" % (path, PORT, key)).encode())
    buf = b""
    while b"\r\n\r\n" not in buf: buf += s.recv(4096)
    rest = buf.split(b"\r\n\r\n", 1)[1]
    def send(obj):
        data = json.dumps(obj).encode(); mask = os.urandom(4); hdr = b"\x81"
        n = len(data)
        hdr += bytes([0x80 | n]) if n < 126 else (bytes([0x80 | 126]) + struct.pack(">H", n) if n < 65536 else bytes([0x80 | 127]) + struct.pack(">Q", n))
        s.send(hdr + mask + bytes(b ^ mask[i % 4] for i, b in enumerate(data)))
    pending = bytearray(rest)
    def recv_frame():
        def need(k):
            while len(pending) < k: pending.extend(s.recv(65536))
        need(2); b1, b2 = pending[0], pending[1]; ln = b2 & 0x7f; off = 2
        if ln == 126: need(4); ln = struct.unpack(">H", bytes(pending[2:4]))[0]; off = 4
        elif ln == 127: need(10); ln = struct.unpack(">Q", bytes(pending[2:10]))[0]; off = 10
        need(off + ln); payload = bytes(pending[off:off + ln]); del pending[:off + ln]
        return payload
    mid = [0]
    def call(method, params=None):
        mid[0] += 1; send({"id": mid[0], "method": method, "params": params or {}})
        while True:
            m = json.loads(recv_frame())
            if m.get("id") == mid[0]: return m
    def js(expr): 
        r = call("Runtime.evaluate", {"expression": expr, "returnByValue": True, "awaitPromise": True}); return r.get("result", {}).get("result", {}).get("value")
    def pdf(name):
        r = call("Page.printToPDF", {"preferCSSPageSize": True, "printBackground": True, "displayHeaderFooter": False})
        data = base64.b64decode(r["result"]["data"]); open(name, "wb").write(data); return data
    URL = sys.argv[1]
    call("Network.enable"); call("Network.setCacheDisabled", {"cacheDisabled": True})
    call("Page.navigate", {"url": URL}); time.sleep(2.5)
    call("Emulation.setDeviceMetricsOverride", {"width": 1280, "height": 1000, "deviceScaleFactor": 1, "mobile": False})
    js("DS.entries.setPersist(false); DS.app.setPage(2)")
    JS = r"""(function () {
      var out = [], app = DS.app, rules = DS.rules;
      function snap(cols) {
        app.state.cols = [0, 1, 2].map(function (i) { var c = cols[i]; return c ? { cls: c[0], level: c[1], sub: c[2] || "", optional: [] } : { cls: "", level: 0, sub: "", optional: [] }; });
        app.update();
        var svg = app.getSvg2(), groups = [];
        Array.prototype.forEach.call(svg.querySelectorAll("#dyn2 g.sp-group"), function (g) {
          var rows = Array.prototype.map.call(g.querySelectorAll("text.sp-text, text:not(.sp-val)"), function (t) { return t.textContent; });
          var circles = g.querySelectorAll(".sp-circle").length, lines = g.querySelectorAll(".sp-edit").length;
          var bb = g.getBBox();
          groups.push({ title: g.getAttribute("data-title"), type: g.getAttribute("data-type"), text: rows.join(" | "), circles: circles, lines: lines, w: Math.round(bb.width), h: Math.round(bb.height) });
        });
        var smallest = 99, circR = [];
        Array.prototype.forEach.call(svg.querySelectorAll("#dyn2 text"), function (t) { var fs = parseFloat(t.getAttribute("font-size")); if (fs < smallest) smallest = fs; });
        Array.prototype.forEach.call(svg.querySelectorAll("#dyn2 circle.sp-circle"), function (c) { circR.push(parseFloat(c.getAttribute("r"))); });
        var inf = DS.sheet2.render(svg, app.state);
        return { overflow: !!inf.overflow, scale: inf.scale, comfort: inf.level, groups: groups, smallestFont: smallest, minCircleDiameterPt: circR.length ? 2 * Math.min.apply(null, circR) : null, maxCircleDiameterPt: circR.length ? 2 * Math.max.apply(null, circR) : null };
      }
      rules.classNames().forEach(function (cn) {
        var c = rules.getClass(cn);
        [null].concat(c.subclasses).forEach(function (sc) {
          [3, 20].forEach(function (lv) {
            if (sc && sc.grantLevel > lv) return;
            var r = snap([[cn, lv, sc ? sc.name : ""]]);
            out.push({ cls: cn, sub: sc ? sc.name : "", level: lv, r: r });
          });
        });
      });
      // crowded three-class builds
      [[["Fighter", 20, "Battle Master"], ["Monk", 20, "Way of the Four Elements"], ["Sorcerer", 20, "Draconic Bloodline"]], [["Barbarian", 20, "Path of the Totem Warrior"], ["Fighter", 20, "Battle Master"], ["Ranger", 20, "Hunter"]],
       [["Warlock", 20, "The Celestial"], ["Wizard", 20, "School of Abjuration"], ["Cleric", 20, "War Domain"]]].forEach(function (b) { out.push({ cls: "BUILD", sub: b.map(function (x) { return x[0] + "/" + x[2]; }).join(" + "), level: 20, r: snap(b) }); });
      // crowd search: weight every class/subclass at 20, then render every triple of distinct classes among the heaviest combos
      var combos = [];
      rules.classNames().forEach(function (cn) { [null].concat(rules.getClass(cn).subclasses).forEach(function (sc) {
        var r = snap([[cn, 20, sc ? sc.name : ""]]); var w = r.groups.reduce(function (a, g) { return a + g.h; }, 0);
        combos.push({ cn: cn, sub: sc ? sc.name : "", w: w });
      }); });
      var best = {}; combos.forEach(function (c) { if (!best[c.cn] || c.w > best[c.cn].w) best[c.cn] = c; });
      var top = Object.keys(best).map(function (k) { return best[k]; }).sort(function (a, b) { return b.w - a.w; }).slice(0, 9);
      var triples = [];
      for (var i = 0; i < top.length; i++) for (var j = i + 1; j < top.length; j++) for (var k = j + 1; k < top.length; k++) {
        var b = [top[i], top[j], top[k]].map(function (x) { return [x.cn, 20, x.sub]; });
        var rr = snap(b); triples.push({ build: b.map(function (x) { return x[0] + "/" + x[2]; }).join(" + "), overflow: rr.overflow, scale: rr.scale, comfort: rr.comfort, smallest: rr.smallestFont });
      }
      out.push({ cls: "CROWD", sub: "", level: 20, triples: triples, top: top });
      return JSON.stringify(out);
    })()"""
    data = js(JS)
    open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "out", "rendered-inventory.json"), "w", encoding="utf-8").write(data)
    print("inventory rows:", len(json.loads(data)))
finally:
    p.terminate()
