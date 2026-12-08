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
    URL = sys.argv[1] + "#Fighter|10|Battle%20Master|;Artificer|4|Armorer|;Bard|6|College%20of%20Lore|"
    def png_nonwhite(b64, regions):
        d = base64.b64decode(b64); pos = 8; idat = []; ihdr = None
        while pos < len(d):
            ln, = struct.unpack(">I", d[pos:pos + 4]); typ = d[pos + 4:pos + 8]; body = d[pos + 8:pos + 8 + ln]; pos += 12 + ln
            if typ == b"IHDR": ihdr = struct.unpack(">IIBBBBB", body)
            elif typ == b"IDAT": idat.append(body)
        w, h, bd, ct = ihdr[0], ihdr[1], ihdr[2], ihdr[3]; ch = {2: 3, 6: 4}[ct]; raw = zlib.decompress(b"".join(idat)); stride = w * ch; prev = bytearray(stride); i = 0; out = []
        def paeth(a, b, c):
            p = a + b - c; pa, pb, pc = abs(p - a), abs(p - b), abs(p - c)
            return a if pa <= pb and pa <= pc else (b if pb <= pc else c)
        for y in range(h):
            f = raw[i]; line = bytearray(raw[i + 1:i + 1 + stride]); i += 1 + stride
            for x in range(stride):
                a = line[x - ch] if x >= ch else 0; b = prev[x]; c = prev[x - ch] if x >= ch else 0
                if f == 1: line[x] = (line[x] + a) & 255
                elif f == 2: line[x] = (line[x] + b) & 255
                elif f == 3: line[x] = (line[x] + ((a + b) >> 1)) & 255
                elif f == 4: line[x] = (line[x] + paeth(a, b, c)) & 255
            out.append(bytes(line)); prev = line
        res = []
        for (y0, y1) in regions:
            tot = 0; dark = 0
            for y in range(y0, min(y1, h)):
                row = out[y]
                for x in range(0, w * ch, ch * 3):
                    tot += 1
                    if row[x] < 200 or row[x + 1] < 200 or row[x + 2] < 200: dark += 1
            res.append(dark / max(tot, 1))
        return res
    call("Network.enable"); call("Network.setCacheDisabled", {"cacheDisabled": True})
    failures = []
    def scenario(tag, steps, sheets):
        call("Page.navigate", {"url": URL}); time.sleep(2.2)
        call("Emulation.setDeviceMetricsOverride", {"width": 816, "height": 1056, "deviceScaleFactor": 1, "mobile": False})
        js("window.__prints = 0; window.print = function () { window.__prints++; }")
        for st in steps: js(st); time.sleep(0.15)
        call("Emulation.setEmulatedMedia", {"media": "print"}); time.sleep(0.3)
        state = js("document.documentElement.getAttribute('data-print-pages')")
        shot = call("Page.captureScreenshot", {"format": "png", "captureBeyondViewport": True, "clip": {"x": 0, "y": 0, "width": 816, "height": 1056 * sheets, "scale": 1}})
        fr = png_nonwhite(shot["result"]["data"], [(1056 * k + 20, 1056 * (k + 1) - 20) for k in range(sheets)])
        r = call("Page.printToPDF", {"preferCSSPageSize": True, "printBackground": True, "displayHeaderFooter": False})
        data = base64.b64decode(r["result"]["data"]); pages = len(re.findall(rb"/Type\s*/Page[^s]", data))
        call("Emulation.setEmulatedMedia", {"media": ""})
        ok = pages == sheets and all(f > 0.03 for f in fr)
        print(("PASS " if ok else "FAIL ") + tag.ljust(46), "data-print-pages=%s" % state, "pdf pages", pages, "ink per sheet", ["%.1f%%" % (100 * f) for f in fr], "print() calls", js("window.__prints"))
        if not ok: failures.append(tag)
    scenario("Print button, Page 1 tab (Artificer + Bard cast: 3 pages)", ["document.getElementById('print').click()"], 3)
    scenario("Print button, Page 2 tab", ["document.getElementById('tab2').click()", "document.getElementById('print').click()"], 3)
    scenario("Browser-menu print on Page 3 tab (no button)", ["document.getElementById('tab3').click()"], 3)
    scenario("Tab changes do not change what prints", ["document.getElementById('tab3').click()", "document.getElementById('tab1').click()", "document.getElementById('print').click()"], 3)
    scenario("Non-caster (Champion Fighter): all 3 pages", ["document.getElementById('reset').click()", "DS.app.onClass(0, 'Fighter')", "DS.app.onLevel(0, '5')", "DS.app.onSub(0, 'Champion')", "document.getElementById('print').click()"], 3)
    scenario("Selection cleared: blank sheet still prints Page 1", ["document.getElementById('reset').click()", "document.getElementById('print').click()"], 1)
    scenario("One caster (Wizard) on the Page 2 tab: 3 pages", ["document.getElementById('reset').click()", "document.getElementById('tab2').click()", "DS.app.onClass(0, 'Wizard')", "document.getElementById('print').click()"], 3)
    has_all = js("document.getElementById('print-all') === null")
    print(("PASS " if has_all else "FAIL ") + "the separate All pages button is gone")
    if not has_all: failures.append("print-all button still present")
    print("ALL PRINT FLOWS OK" if not failures else "FAILURES: " + "; ".join(failures))
finally:
    p.terminate()
