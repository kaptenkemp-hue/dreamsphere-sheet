"""Crop a region of a page screenshot (stdlib only, 8-bit RGB/RGBA PNG). Coordinates are in PDF points (page 612 x 792).
Usage: python -I crop_png.py in.png out.png x0 y0 x1 y1"""
import struct, sys, zlib
src, dst = sys.argv[1], sys.argv[2]
x0, y0, x1, y1 = [float(v) for v in sys.argv[3:7]]
d = open(src, "rb").read(); pos = 8; idat = []; ihdr = None
while pos < len(d):
    ln, = struct.unpack(">I", d[pos:pos + 4]); typ = d[pos + 4:pos + 8]; body = d[pos + 8:pos + 8 + ln]; pos += 12 + ln
    if typ == b"IHDR": ihdr = struct.unpack(">IIBBBBB", body)
    elif typ == b"IDAT": idat.append(body)
w, h, bd, ct = ihdr[0], ihdr[1], ihdr[2], ihdr[3]
ch = {2: 3, 6: 4}[ct]; raw = zlib.decompress(b"".join(idat)); stride = w * ch; prev = bytearray(stride); i = 0; rows = []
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
    rows.append(bytes(line)); prev = line
k = w / 612.0
X0, X1, Y0, Y1 = int(x0 * k), int(x1 * k), int(y0 * k), int(y1 * k)
out = b"".join(b"\x00" + rows[y][X0 * ch:X1 * ch] for y in range(Y0, Y1))
def chunk(t, b): return struct.pack(">I", len(b)) + t + b + struct.pack(">I", zlib.crc32(t + b) & 0xffffffff)
open(dst, "wb").write(b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", struct.pack(">IIBBBBB", X1 - X0, Y1 - Y0, 8, ct, 0, 0, 0)) + chunk(b"IDAT", zlib.compress(out, 9)) + chunk(b"IEND", b""))
print("cropped", X1 - X0, "x", Y1 - Y0)
