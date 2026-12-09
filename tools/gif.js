// Minimal GIF reader and writer (no dependencies), used by shrink-gif.js.
// decode(buf) -> {w, h, frames: [{rgba: Uint8Array, delay}]}  (frames are fully composed)
// encode({w, h, frames: [{idx: Uint8Array, delay}], palette: [[r,g,b]...], transparent: index or -1}) -> Buffer
function lzwDecode(data, minCode, n) {
  const out = new Uint8Array(n); let o = 0, bits = 0, acc = 0, p = 0;
  const clear = 1 << minCode, eoi = clear + 1;
  let size = minCode + 1, next = eoi + 1, prev = -1;
  const pre = new Int32Array(4096), suf = new Uint8Array(4096), len = new Uint16Array(4096);
  for (let i = 0; i < clear; i++) { suf[i] = i; len[i] = 1; pre[i] = -1; }
  const emit = c => { let l = len[c], k = o + l - 1; o += l; for (let x = c; x >= 0 && l > 0; x = pre[x], l--) out[k--] = suf[x]; };
  const first = c => { while (pre[c] >= 0) c = pre[c]; return suf[c]; };
  while (o < n) {
    while (bits < size && p < data.length) { acc |= data[p++] << bits; bits += 8; }
    if (bits < size) break;
    const code = acc & ((1 << size) - 1); acc >>= size; bits -= size;
    if (code === clear) { size = minCode + 1; next = eoi + 1; prev = -1; continue; }
    if (code === eoi) break;
    if (prev < 0) { emit(code); prev = code; continue; }
    if (code < next) { emit(code); if (next < 4096) { pre[next] = prev; suf[next] = first(code); len[next] = len[prev] + 1; next++; } }
    else { if (next < 4096) { pre[next] = prev; suf[next] = first(prev); len[next] = len[prev] + 1; next++; } emit(next - 1); }
    prev = code;
    if (next === (1 << size) && size < 12) size++;
  }
  return out;
}
function decode(b) {
  const w = b.readUInt16LE(6), h = b.readUInt16LE(8), f = b[10]; let p = 13, gct = null;
  if (f & 0x80) { gct = b.subarray(p, p + 3 * (2 << (f & 7))); p += gct.length; }
  const frames = [], canvas = new Uint8Array(w * h * 4); let gce = { delay: 10, tr: -1, disp: 0 };
  while (p < b.length && b[p] !== 0x3b) {
    if (b[p] === 0x21) {
      if (b[p + 1] === 0xf9) gce = { disp: (b[p + 3] >> 2) & 7, delay: b.readUInt16LE(p + 4), tr: b[p + 3] & 1 ? b[p + 6] : -1 };
      p += 2; while (b[p]) p += b[p] + 1; p++;
    } else if (b[p] === 0x2c) {
      const x0 = b.readUInt16LE(p + 1), y0 = b.readUInt16LE(p + 3), fw = b.readUInt16LE(p + 5), fh = b.readUInt16LE(p + 7), fl = b[p + 9]; p += 10;
      let pal = gct; if (fl & 0x80) { pal = b.subarray(p, p + 3 * (2 << (fl & 7))); p += pal.length; }
      const mc = b[p++], chunks = []; while (b[p]) { chunks.push(b.subarray(p + 1, p + 1 + b[p])); p += b[p] + 1; } p++;
      const px = lzwDecode(Buffer.concat(chunks), mc, fw * fh);
      const rows = []; if (fl & 0x40) { for (const [s, st] of [[0, 8], [4, 8], [2, 4], [1, 2]]) for (let y = s; y < fh; y += st) rows.push(y); } else for (let y = 0; y < fh; y++) rows.push(y);
      const saved = gce.disp === 3 ? canvas.slice() : null;
      rows.forEach((y, r) => { for (let x = 0; x < fw; x++) { const c = px[r * fw + x]; if (c === gce.tr) continue; const q = ((y0 + y) * w + x0 + x) * 4; canvas[q] = pal[c * 3]; canvas[q + 1] = pal[c * 3 + 1]; canvas[q + 2] = pal[c * 3 + 2]; canvas[q + 3] = 255; } });
      frames.push({ rgba: canvas.slice(), delay: gce.delay });
      if (gce.disp === 2) for (let y = 0; y < fh; y++) for (let x = 0; x < fw; x++) canvas.fill(0, ((y0 + y) * w + x0 + x) * 4, ((y0 + y) * w + x0 + x) * 4 + 4);
      if (saved) canvas.set(saved);
    } else break;
  }
  return { w, h, frames };
}
function lzwEncode(idx, minCode) {
  const clear = 1 << minCode, eoi = clear + 1, out = []; let acc = 0, bits = 0, size = minCode + 1, next = eoi + 1, dict = new Map();
  const put = c => { acc |= c << bits; bits += size; while (bits >= 8) { out.push(acc & 255); acc >>= 8; bits -= 8; } };
  put(clear); let cur = idx[0];
  for (let i = 1; i < idx.length; i++) {
    const k = cur * 256 + idx[i], hit = dict.get(k);
    if (hit !== undefined) { cur = hit; continue; }
    put(cur); dict.set(k, next++);
    if (next > (1 << size) && size < 12) size++;
    if (next >= 4095) { put(clear); dict = new Map(); size = minCode + 1; next = eoi + 1; }
    cur = idx[i];
  }
  put(cur); put(eoi); if (bits) out.push(acc & 255);
  return Buffer.from(out);
}
function encode({ w, h, frames, palette, transparent = -1 }) {
  let bitsN = 1; while ((1 << bitsN) < palette.length) bitsN++;
  const parts = [Buffer.from('GIF89a'), Buffer.from([w & 255, w >> 8, h & 255, h >> 8, 0x80 | (bitsN - 1), 0, 0])];
  const pal = Buffer.alloc(3 << bitsN); palette.forEach((c, i) => pal.set(c, i * 3)); parts.push(pal);
  parts.push(Buffer.from([0x21, 0xff, 0x0b, ...Buffer.from('NETSCAPE2.0'), 3, 1, 0, 0, 0]));
  const mc = Math.max(2, bitsN);
  for (const f of frames) {
    parts.push(Buffer.from([0x21, 0xf9, 4, transparent >= 0 ? 9 : 4, f.delay & 255, f.delay >> 8, Math.max(0, transparent), 0, 0x2c, 0, 0, 0, 0, w & 255, w >> 8, h & 255, h >> 8, 0, mc]));
    const d = lzwEncode(f.idx, mc);
    for (let i = 0; i < d.length; i += 255) { const c = d.subarray(i, i + 255); parts.push(Buffer.from([c.length]), c); }
    parts.push(Buffer.from([0]));
  }
  parts.push(Buffer.from([0x3b])); return Buffer.concat(parts);
}
module.exports = { decode, encode };
