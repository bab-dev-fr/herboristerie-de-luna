"""Génère icone-192.png et icone-512.png (sans dépendance) à partir de formes simples."""
import math, struct, zlib
from pathlib import Path

def hexrgb(h): return tuple(int(h[i:i+2], 16) for i in (1, 3, 5))
FOND, TIGE, F1, F2, FLEUR = map(hexrgb, ("#f3efe2", "#3f5f3a", "#6f8f5e", "#8aa97c", "#d9a400"))

def feuille(x, y, cx, cy, ang, lg, la):
    # ellipse tournée (coordonnées sur 64)
    a = math.radians(ang); dx, dy = x - cx, y - cy
    u = dx * math.cos(a) + dy * math.sin(a); v = -dx * math.sin(a) + dy * math.cos(a)
    return (u / lg) ** 2 + (v / la) ** 2 <= 1

def couleur(x, y):
    if (x - 33) ** 2 + (y - 13) ** 2 <= 4.5 ** 2: return FLEUR
    if feuille(x, y, 23, 27, 200, 10, 4.5): return F1
    if feuille(x, y, 42, 33, 20, 10, 4.5): return F2
    if feuille(x, y, 25, 44, 200, 8.5, 3.8): return F2
    if abs(x - (32 + (54 - y) / 40)) <= 1.5 and 14 <= y <= 54: return TIGE
    return FOND

def png(n, chemin):
    marge = n * 0.1; echelle = 64 / (n - 2 * marge)
    lignes = bytearray()
    for j in range(n):
        lignes.append(0)
        for i in range(n):
            # 2x2 suréchantillonnage pour lisser
            acc = [0, 0, 0]
            for sx in (0.25, 0.75):
                for sy in (0.25, 0.75):
                    c = couleur((i + sx - marge) * echelle, (j + sy - marge) * echelle)
                    acc = [a + b for a, b in zip(acc, c)]
            lignes += bytes(v // 4 for v in acc)
    def bloc(t, d): return struct.pack(">I", len(d)) + t + d + struct.pack(">I", zlib.crc32(t + d))
    data = b"\x89PNG\r\n\x1a\n" + bloc(b"IHDR", struct.pack(">IIBBBBB", n, n, 8, 2, 0, 0, 0)) \
        + bloc(b"IDAT", zlib.compress(bytes(lignes), 9)) + bloc(b"IEND", b"")
    Path(chemin).write_bytes(data)

racine = Path(__file__).resolve().parent.parent
for n in (192, 512): png(n, racine / f"icone-{n}.png")
print("ok")
