// Rysuje ikony PNG bez zależności: node tools/make-icons.js
const fs = require("node:fs");
const path = require("node:path");
const zlib = require("node:zlib");

const YELLOW = [245, 184, 28], RED = [200, 45, 27], INK = [24, 20, 18], PAPER = [250, 245, 232];

// Współrzędne 0..1. Zapałka z płomieniem na etykiecie.
function color(x, y) {
  const dx = x - 0.5;
  // płomień: koło na dole przechodzące w szpic
  const flame = (cy, r, top) => {
    if (y >= cy) return dx * dx + (y - cy) ** 2 <= r * r;
    if (y < top) return false;
    const t = (y - top) / (cy - top);
    return Math.abs(dx) <= r * Math.sin((t * Math.PI) / 2) ** 1.35;
  };
  if ((dx / 0.052) ** 2 + ((y - 0.475) / 0.075) ** 2 <= 1) return INK;
  if (Math.abs(dx) <= 0.034 && y > 0.5 && y < 0.86) return PAPER;
  if (flame(0.43, 0.115, 0.23)) return PAPER;
  if (flame(0.405, 0.2, 0.1)) return YELLOW;
  return RED;
}

function png(size) {
  const S = 4, raw = Buffer.alloc((size * 3 + 1) * size);
  let p = 0;
  for (let y = 0; y < size; y++) {
    raw[p++] = 0;
    for (let x = 0; x < size; x++) {
      const sum = [0, 0, 0];
      for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) {
        const c = color((x + (i + 0.5) / S) / size, (y + (j + 0.5) / S) / size);
        sum[0] += c[0]; sum[1] += c[1]; sum[2] += c[2];
      }
      for (const v of sum) raw[p++] = Math.round(v / (S * S));
    }
  }
  const chunk = (type, data) => {
    const body = Buffer.concat([Buffer.from(type), data]);
    const out = Buffer.alloc(body.length + 8);
    out.writeUInt32BE(data.length, 0);
    body.copy(out, 4);
    out.writeUInt32BE(zlib.crc32(body) >>> 0, body.length + 4);
    return out;
  };
  const head = Buffer.alloc(13);
  head.writeUInt32BE(size, 0); head.writeUInt32BE(size, 4);
  head[8] = 8; head[9] = 2;
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk("IHDR", head), chunk("IDAT", zlib.deflateSync(raw, { level: 9 })), chunk("IEND", Buffer.alloc(0))
  ]);
}

const dir = path.join(__dirname, "..", "icons");
fs.mkdirSync(dir, { recursive: true });
for (const [name, size] of [["apple-touch-icon", 180], ["icon-192", 192], ["icon-512", 512]])
  fs.writeFileSync(path.join(dir, name + ".png"), png(size));
