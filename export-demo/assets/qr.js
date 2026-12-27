/* QR code, drawn on this device. Byte mode, versions 1 to 10, error correction Q (survives about a quarter of damage).
   Draws nothing unless the address is public HTTPS. No network, no dependencies. */
(function (root) {
  'use strict';
  var EC = [13, 22, 18, 26, 18, 24, 18, 22, 20, 24], BLOCKS = [1, 1, 2, 2, 4, 4, 6, 6, 8, 8];

  /* ---------- Reed-Solomon over GF(256) ---------- */
  var mul = function (a, b) { var z = 0, i; for (i = 7; i >= 0; i--) { z = (z << 1) ^ ((z >>> 7) * 0x11d); z ^= ((b >>> i) & 1) * a; } return z & 255; };
  var divisor = function (n) { var r = [], root2 = 1, i, j; for (i = 0; i < n - 1; i++) r.push(0); r.push(1); for (i = 0; i < n; i++) { for (j = 0; j < n; j++) { r[j] = mul(r[j], root2); if (j + 1 < n) r[j] ^= r[j + 1]; } root2 = mul(root2, 2); } return r; };
  var remainder = function (data, div) { var r = div.map(function () { return 0; }); data.forEach(function (b) { var f = b ^ r.shift(); r.push(0); div.forEach(function (c, i) { r[i] ^= mul(c, f); }); }); return r; };

  var rawModules = function (v) { var n = (16 * v + 128) * v + 64, a; if (v >= 2) { a = Math.floor(v / 7) + 2; n -= (25 * a - 10) * a - 55; if (v >= 7) n -= 36; } return n; };
  var dataCodewords = function (v) { return Math.floor(rawModules(v) / 8) - EC[v - 1] * BLOCKS[v - 1]; };
  var utf8 = function (s) { return unescape(encodeURIComponent(s)).split('').map(function (c) { return c.charCodeAt(0); }); };

  var matrix = function (text) {
    var bytes = utf8(text), v, cap, lenBits;
    for (v = 1; v <= 10; v++) { lenBits = v < 10 ? 8 : 16; cap = dataCodewords(v) * 8; if (4 + lenBits + bytes.length * 8 <= cap) break; }
    if (v > 10) throw new Error('Address is too long for a printed QR code');
    var bits = [], put = function (val, n) { for (var i = n - 1; i >= 0; i--) bits.push((val >>> i) & 1); };
    put(4, 4); put(bytes.length, lenBits); bytes.forEach(function (b) { put(b, 8); });
    put(0, Math.min(4, cap - bits.length)); while (bits.length % 8) bits.push(0);
    for (var pad = 0xec; bits.length < cap; pad ^= 0xec ^ 0x11) put(pad, 8);
    var data = [], i, j; for (i = 0; i < bits.length; i += 8) data.push(parseInt(bits.slice(i, i + 8).join(''), 2));

    /* split into blocks, add correction words, interleave */
    var nb = BLOCKS[v - 1], ec = EC[v - 1], raw = Math.floor(rawModules(v) / 8), shortCount = nb - raw % nb, shortLen = Math.floor(raw / nb), div = divisor(ec), blocks = [], k = 0, words = [];
    for (i = 0; i < nb; i++) { var d = data.slice(k, k + shortLen - ec + (i < shortCount ? 0 : 1)); k += d.length; blocks.push({ d: d, e: remainder(d, div) }); }
    for (i = 0; i <= shortLen - ec; i++) for (j = 0; j < nb; j++) if (i < blocks[j].d.length) words.push(blocks[j].d[i]);
    for (i = 0; i < ec; i++) for (j = 0; j < nb; j++) words.push(blocks[j].e[i]);

    /* function patterns */
    var n = v * 4 + 17, m = [], fn = [], x, y; for (y = 0; y < n; y++) { m.push(new Array(n).fill(false)); fn.push(new Array(n).fill(false)); }
    var set = function (x, y, dark) { m[y][x] = !!dark; fn[y][x] = true; };
    for (i = 0; i < n; i++) { set(6, i, i % 2 === 0); set(i, 6, i % 2 === 0); }
    [[3, 3], [n - 4, 3], [3, n - 4]].forEach(function (c) { for (var dy = -4; dy <= 4; dy++) for (var dx = -4; dx <= 4; dx++) { var r = Math.max(Math.abs(dx), Math.abs(dy)), X = c[0] + dx, Y = c[1] + dy; if (X >= 0 && X < n && Y >= 0 && Y < n) set(X, Y, r !== 2 && r !== 4); } });
    var pos = []; if (v > 1) { var na = Math.floor(v / 7) + 2, step = Math.ceil((v * 4 + 4) / (na * 2 - 2)) * 2; for (i = 0; i < na - 1; i++) pos.unshift(n - 7 - i * step); pos.unshift(6); }
    pos.forEach(function (ax, a) { pos.forEach(function (ay, b) { var L = pos.length - 1; if ((a === 0 && b === 0) || (a === 0 && b === L) || (a === L && b === 0)) return; for (var dy = -2; dy <= 2; dy++) for (var dx = -2; dx <= 2; dx++) set(ax + dx, ay + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1); }); });
    var format = function (mask) {
      var dt = (3 << 3) | mask, r = dt, i; for (i = 0; i < 10; i++) r = (r << 1) ^ ((r >>> 9) * 0x537); var b = ((dt << 10) | r) ^ 0x5412, g = function (i) { return (b >>> i) & 1; };
      for (i = 0; i <= 5; i++) set(8, i, g(i)); set(8, 7, g(6)); set(8, 8, g(7)); set(7, 8, g(8)); for (i = 9; i < 15; i++) set(14 - i, 8, g(i));
      for (i = 0; i < 8; i++) set(n - 1 - i, 8, g(i)); for (i = 8; i < 15; i++) set(8, n - 15 + i, g(i)); set(8, n - 8, 1);
    };
    format(0);
    if (v >= 7) { var r = v; for (i = 0; i < 12; i++) r = (r << 1) ^ ((r >>> 11) * 0x1f25); var vb = (v << 12) | r; for (i = 0; i < 18; i++) { var a = n - 11 + i % 3, c = Math.floor(i / 3); set(a, c, (vb >>> i) & 1); set(c, a, (vb >>> i) & 1); } }

    /* data, zigzag from the bottom right */
    k = 0; for (var right = n - 1; right >= 1; right -= 2) { if (right === 6) right = 5; for (var t = 0; t < n; t++) for (j = 0; j < 2; j++) { x = right - j; y = ((right + 1) & 2) === 0 ? n - 1 - t : t; if (!fn[y][x] && k < words.length * 8) { m[y][x] = !!((words[k >>> 3] >>> (7 - (k & 7))) & 1); k++; } } }

    var rule = [function (x, y) { return (x + y) % 2; }, function (x, y) { return y % 2; }, function (x) { return x % 3; }, function (x, y) { return (x + y) % 3; }, function (x, y) { return (Math.floor(x / 3) + Math.floor(y / 2)) % 2; }, function (x, y) { return x * y % 2 + x * y % 3; }, function (x, y) { return (x * y % 2 + x * y % 3) % 2; }, function (x, y) { return ((x + y) % 2 + x * y % 3) % 2; }];
    var flip = function (q) { for (var y = 0; y < n; y++) for (var x = 0; x < n; x++) if (!fn[y][x] && rule[q](x, y) === 0) m[y][x] = !m[y][x]; };
    var penalty = function () {
      var p = 0, dark = 0, x, y, line, s, run, i; var P1 = '10111010000', P2 = '00001011101';
      for (var o = 0; o < 2; o++) for (y = 0; y < n; y++) { line = ''; run = 1; for (x = 0; x < n; x++) { s = o ? m[x][y] : m[y][x]; line += s ? '1' : '0'; if (x && line[x] === line[x - 1]) { run++; if (run === 5) p += 3; else if (run > 5) p++; } else run = 1; if (!o && s) dark++; } for (i = 0; i + 11 <= n; i++) { var w = line.substr(i, 11); if (w === P1 || w === P2) p += 40; } }
      for (y = 0; y < n - 1; y++) for (x = 0; x < n - 1; x++) if (m[y][x] === m[y][x + 1] && m[y][x] === m[y + 1][x] && m[y][x] === m[y + 1][x + 1]) p += 3;
      return p + Math.floor(Math.abs(dark * 20 - n * n * 10) / (n * n)) * 10;
    };
    var best = 0, low = Infinity; for (i = 0; i < 8; i++) { flip(i); format(i); var pn = penalty(); if (pn < low) { low = pn; best = i; } flip(i); }
    flip(best); format(best);
    return m;
  };

  /* ---------- Only a public HTTPS address may become a QR code ---------- */
  var check = function (raw) {
    var no = function (r) { return { ok: false, reason: r }; }, u;
    if (!raw || !String(raw).trim()) return no('empty');
    try { u = new URL(String(raw).trim()); } catch (e) { return no('notUrl'); }
    if (u.protocol !== 'https:') return no('notHttps');
    if (u.username || u.password) return no('credentials');
    if (u.port) return no('port');
    var h = u.hostname.toLowerCase();
    if (h[0] === '[' || /^[\d.]+$/.test(h)) return no('ip');
    if (h === 'localhost' || h.indexOf('.') < 0 || /\.(localhost|local|internal|lan|home|test|example|invalid)$/.test(h) || /(^|\.)example\.(com|net|org)$/.test(h)) return no('notPublic');
    if (!/^([a-z0-9]([a-z0-9-]*[a-z0-9])?\.)+[a-z][a-z0-9-]*[a-z0-9]$/.test(h)) return no('notUrl');
    var extra = false; u.searchParams.forEach(function (val, key) { if (key !== 'src' || !/^[A-Za-z0-9_-]{1,32}$/.test(val)) extra = true; });
    if (extra) return no('query');
    if (u.hash) return no('hash');
    return { ok: true, url: u.href };
  };
  var publicUrl = function (raw) { var c = check(raw); return c.ok ? c.url : null; };
  var shortUrl = function (raw) { var u = new URL(raw); return u.hostname.replace(/^www\./, '') + u.pathname.replace(/\/(index\.html)?$/, ''); };

  var path = function (m) { var d = '', x, y, w; for (y = 0; y < m.length; y++) for (x = 0; x < m.length; x++) if (m[y][x]) { for (w = 1; x + w < m.length && m[y][x + w];) w++; d += 'M' + (x + 4) + ' ' + (y + 4) + 'h' + w + 'v1h-' + w + 'z'; x += w - 1; } return d; };
  var svgElement = function (raw, doc) {
    var m = matrix(publicUrl(raw)), n = m.length + 8, ns = 'http://www.w3.org/2000/svg', s = doc.createElementNS(ns, 'svg'), b = doc.createElementNS(ns, 'path'), p = doc.createElementNS(ns, 'path');
    s.setAttribute('viewBox', '0 0 ' + n + ' ' + n); b.setAttribute('fill', '#fff'); b.setAttribute('d', 'M0 0h' + n + 'v' + n + 'H0z'); p.setAttribute('d', path(m)); p.setAttribute('shape-rendering', 'crispEdges'); s.appendChild(b); s.appendChild(p); return s;
  };
  root.QR = { matrix: matrix, check: check, publicUrl: publicUrl, shortUrl: shortUrl, svgElement: svgElement };
}(typeof window === 'undefined' ? globalThis : window));
