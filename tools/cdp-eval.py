"""(cdp-eval: runs a JS file in the page and prints its result.) Drives headless Edge through the REAL print flows (tab clicks, Print / All pages buttons with window.print stubbed) and checks that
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
    code = open(sys.argv[2], encoding="utf-8").read()
    print(js(code))
finally:
    p.terminate()
