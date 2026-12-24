/* PiyasaYorum — önümüzdeki 1 yılın yol takvimi. Rakamlar veri-uzun.json içindeki tahminlerden okunur: bir tahmin değişince burası da değişir.
   PYYol({ v: veri-uzun, ndx: [["2027-01", 28900], ...], son: 27799, bugun: "2026-12-25" }) -> html. Ekonomi takvimi (pano) ve Simülasyon aynı dosyayı kullanır. */
(function () {
  "use strict";
  var AY = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"], GN = ["Paz", "Pzt", "Sal", "Çar", "Per", "Cum", "Cmt"], GUN = 864e5;
  var KOD = { "TÜFE": ["TUFE", "Enflasyon (tüketici fiyatları, CPI)", 3, "16:30"], "İST": ["IST", "Tarım dışı istihdam ve işsizlik oranı (Non-Farm Payrolls)", 3, "16:30"], "FED": ["FED", "Fed faiz kararı", 3, "21:00"], "BÜY": ["BUY", "Büyüme (GDP) ve çekirdek PCE", 2, "16:30"], "BİL": ["BIL", "Büyük teknoloji şirketlerinin bilançoları", 3, "gece"], "ÇİP": ["CIP", "Çip ihracatı yasası: Trump'ın kararı için son gün", 2, ""], "BÜT": ["BUT", "ABD bütçe süresi doluyor, devlet kapanabilir", 3, ""], "TAR": ["TAR", "ABD–Çin tarife ateşkesinin son günü", 3, ""], "SEÇ": ["SEC", "Fransa cumhurbaşkanlığı seçimi (ikinci tur 2 Mayıs)", 1, ""] };
  var AD = {}; Object.keys(KOD).forEach(function (k) { AD[KOD[k][0]] = k; });
  function ms(d) { var p = d.split("-"); return Date.UTC(+p[0], p[1] - 1, +p[2]); }
  function gn(t) { return new Date(t).toISOString().slice(0, 10); }
  function pzt(t) { return t - ((new Date(t).getUTCDay() + 6) % 7) * GUN; }
  function hno(t) { var p = pzt(t) + 3 * GUN, y = new Date(p).getUTCFullYear(); return Math.floor((p - Date.UTC(y, 0, 1)) / GUN / 7) + 1; }
  function sy(v, n) { return Math.abs(v).toLocaleString("tr-TR", { minimumFractionDigits: n, maximumFractionDigits: n }); }
  function yz(v, n) { return (v < 0 ? "−" : "") + "%" + sy(v, n); }
  function tar(d) { var t = new Date(ms(d)); return t.getUTCDate() + " " + AY[t.getUTCMonth()] + " " + GN[t.getUTCDay()]; }
  function saat(d, k) { /* Türkiye saati: ABD yaz saatinde bir saat erken */ if (k === "FED") return yaz(d) ? "21:00" : "22:00"; if (k === "IST" || k === "TUFE" || k === "BUY") return yaz(d) ? "15:30" : "16:30"; return ""; }
  function yaz(d) { var y = +d.slice(0, 4), m = new Date(Date.UTC(y, 2, 1)), k = new Date(Date.UTC(y, 10, 1)), a = Date.UTC(y, 2, 1 + (7 - m.getUTCDay()) % 7 + 7), b = Date.UTC(y, 10, 1 + (7 - k.getUTCDay()) % 7), t = ms(d); return t >= a && t < b; }
  function seri(o, sut) { /* açıklanan + tahmin: ay -> değer */ var M = {}, y = +o.ilk.slice(0, 4), a = +o.ilk.slice(5, 7) - 1; (sut === 2 ? o.o : o.v).forEach(function (v, i) { if (v != null) M[y + Math.floor((a + i) / 12) + "-" + ("0" + ((a + i) % 12 + 1)).slice(-2)] = v; }); o.tahmin.v.forEach(function (r) { var k = r[0].slice(0, 7); if (M[k] === undefined) M[k] = r[sut]; }); return M; }
  function once(M, k) { return Object.keys(M).filter(function (x) { return x < k; }).sort().map(function (x) { return M[x]; }).pop(); }
  /* PUAN KURALI (kullanıcı onayı 25 Aralık 2026): beklenen veri 0. Puanı yalnız sapma alır. Enflasyonda her YENİ 0,1 puan = 1 puan (önceki aydan süren sapma yeniden sayılmaz; piyasa beklentisini düzeltmiştir). 1 puan yaklaşık %0,4.
     BIL, BUT, TAR, CIP, SEC puanları kendi yorumumuzdur. rp: piyasanın beklediği olursa, r: bizim tahminimiz gerçekleşirse. */
  function sn(r) { return Math.max(-3, Math.min(3, r)); }
  function hesap(V) {
    var cpi = seri(V.cpi, 1), cek = seri(V.cpi, 2), ist = seri(V.istihdam, 1), iss = seri(V.istihdam, 2), fed = seri(V.fed, 1), pi = V.yol.piyasa || {}, ob = function (l) { var M = {}; (l || []).forEach(function (r) { M[r[0]] = r[1]; }); return M; }, pT = ob(pi.tufe), pI = ob(pi.ist), pF = ob(pi.fed), bin = function (v) { return (v > 0 ? "+" : "−") + sy(v, 0) + " bin"; };
    return V.yol.olay.map(function (e) {
      var k = e.k, r = e.r || 0, rp = r, t = "", c = "", pt = "", n = e.not_ || "", y = "", yp = "";
      if (k === "TUFE") {
        var a = cpi[e.ay], b = once(cpi, e.ay), p = pT[e.ay], pk = Object.keys(pT).filter(function (q) { return q < e.ay; }).sort().pop(); if (a == null) return null; c = t = yz(a, 1); n = "çekirdek " + yz(cek[e.ay], 1);
        if (p == null) { r = 0; rp = null; y = "piyasa beklentisi henüz yok"; } else {
          var s1 = Math.round((a - p) * 10), f = s1 - (pk && cpi[pk] != null ? Math.round((cpi[pk] - pT[pk]) * 10) : 0);
          pt = yz(p, 1); rp = 0; yp = "beklenen; fiyatın içinde"; r = f ? sn(-f) : 0; y = s1 === 0 ? "piyasayla aynı" : f === 0 ? "piyasadan fark önceki ayla aynı; yeni sürpriz yok" : f > 0 ? "piyasanın beklediğinden yüksek" : "piyasaya göre iyileşme"; }
      } else if (k === "IST") { var i1 = ist[e.ay], i2 = pI[e.ay]; if (i1 == null) return null; t = bin(i1); c = sy(i1, 0) === "0" ? "0" : (i1 < 0 ? "−" : "") + sy(i1, 0) + "b"; n = "işsizlik " + yz(iss[e.ay], 1); yp = "yönü belirsiz, gün hareketli geçer"; y = i2 == null ? yp : i1 - i2 >= 15 ? "beklentiden güçlü; yönü belirsiz" : i1 - i2 <= -15 ? "beklentiden zayıf; yönü belirsiz" : "beklentiye yakın"; if (i2 != null) pt = bin(i2); }
      else if (k === "FED") { var m = e.d.slice(0, 7), a2 = fed[m], b2 = once(fed, m), p2 = pF[m], fy = function (x, z) { return x > z ? "0,25 puan artırım" : x < z ? "indirim" : "beklemede kalır"; }; if (a2 == null) return null; c = t = yz(a2, 2); n = "üst sınır, önceki " + yz(b2, 2); y = fy(a2, b2); var pf = once(pF, m), kr = p2 == null ? pf : p2; if (p2 == null) rp = null; else { pt = yz(p2, 2); rp = 0; yp = fy(p2, pf === undefined ? b2 : pf) + "; fiyatın içinde"; } r = kr == null || a2 === kr ? 0 : a2 > kr ? -2 : 2; y += r === 0 ? "; piyasayla aynı" : r < 0 ? "; piyasanın beklediğinden yüksek" : "; piyasanın beklediğinden düşük"; }
      else if (k === "BUY") { var g = V.gdp.tahmin.v.filter(function (x) { return x[0] === e.ay; })[0], q = V.gdp.beklenti.filter(function (x) { return x[0] === e.ay; })[0]; if (!g) return null; c = t = yz(g[1], 1); rp = 0; yp = "beklenen büyüme"; if (q) pt = yz(q[1], 1); r = q ? (g[1] - q[1] >= .15 ? 1 : g[1] - q[1] <= -.15 ? -1 : 0) : 0; y = r > 0 ? "beklentiden güçlü büyüme" : r < 0 ? "beklentiden zayıf büyüme" : "beklendiği gibi"; }
      else if (k === "BIL") { rp = r = 2; y = "kârlar büyümeye devam eder"; }
      else if (k === "CIP") y = "imzalarsa çip hisselerine baskı"; else if (k === "BUT") y = "uzlaşma çıkmazsa belirsizlik"; else if (k === "TAR") y = "uzatılmazsa tarife krizi döner"; else if (k === "SEC") y = "euro sarsılırsa dolar yükselir";
      return { d: e.d, k: k, r: r, rp: rp, t: t, c: c, pt: pt, n: n, y: y, yp: yp || y, ey: e.ey, o: V.yol.oynaklik[k] || 0 };
    }).filter(Boolean);
  }
  function rz(r) { return r >= 3 ? "güçlü olumlu" : r === 2 ? "olumlu" : r === 1 ? "hafif olumlu" : r === 0 ? "nötr" : r === -1 ? "hafif olumsuz" : r === -2 ? "olumsuz" : "güçlü olumsuz"; }
  var YE = "#22a35a", KI = "#dc4a4a", AL = "#c5a059";
  var ONEM = 1.3, ENCOK = 10, YUZ = 0.4, D0 = window.PYYolD = window.PYYolD || { ac: 0, sec: "ndx", v: { ndx: 0, gold: 0 } }, O = ' text-anchor="middle"';
  function T(x, y, t, z, a) { return '<text x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" font-size="' + z + '" fill="currentColor" ' + (a || "") + ">" + t + "</text>"; }
  function is(v) { return (v > 0 ? "+" : v < 0 ? "−" : "") + Math.abs(v); }
  function yuz(v) { return (v > 0 ? "+" : v < 0 ? "−" : "") + "%" + sy(v, Math.round(Math.abs(v) * 10) % 10 ? 1 : 0); }
  function tp(l, a) { return l.reduce(function (x, e) { return x + (e[a] || 0); }, 0); }
  /* olay takvimi: a. haftadan b. haftaya */
  function olaySvg(E, b0, a, b) {
    var W = 1100, L = 74, R = 10, cw = (W - L - R) / 27, X = function (i) { return L + i * cw; }, H1 = 46, HC = 122, bb = 13, yB = H1 + HC + 62, H = yB + 70, s = "", kis = function (v) { return Math.max(-4, Math.min(4, v)); }, hf = [], son = -1;
    for (var i = a; i < b; i++) { var h0 = b0 + i * 7 * GUN, L2 = E.filter(function (e) { var t = ms(e.d); return t >= h0 && t < h0 + 7 * GUN; }); hf.push({ t: h0, L: L2, r: tp(L2, "r"), rp: tp(L2, "rp") }); }
    hf.forEach(function (h, i) {
      var d = new Date(h.t + 3 * GUN), m = d.getUTCMonth();
      if (m !== son) { if (i) s += '<line x1="' + X(i) + '" x2="' + X(i) + '" y1="6" y2="' + (H - 10) + '" stroke="currentColor" stroke-opacity=".2"/>'; var kc = hf.slice(i).filter(function (z) { return new Date(z.t + 3 * GUN).getUTCMonth() === m; }).length; s += T(X(i) + 5, 19, (kc < 3 ? AY[m].slice(0, 3) : AY[m]) + (kc > 2 && (m === 0 || !i) ? " " + d.getUTCFullYear() : ""), 14, ' font-weight="700"'); son = m; }
      s += T(X(i) + cw / 2, 39, hno(h.t), 12, O + ' opacity=".75"');
    });
    s += T(4, 39, "Hafta", 12, ' opacity=".75"') + T(4, H1 + HC - 50, "Olaylar", 12.5, ' font-weight="700"') + T(4, yB - 3, "Puan", 12.5, ' font-weight="700"') + '<g class="yp">' + T(4, yB + 11, "piyasaya göre", 10, ' opacity=".8"') + '</g><g class="yb">' + T(4, yB + 11, "bize göre", 11, ' opacity=".8"') + "</g>";
    hf.forEach(function (h, i) {
      var c = X(i) + cw / 2;
      h.L.slice().sort(function (a, b) { return KOD[AD[a.k]][2] - KOD[AD[b.k]][2]; }).slice(-3).forEach(function (e, j, A) {
        var y = H1 + HC - (A.length - j) * 38, z = KOD[AD[e.k]][2] >= 3, w = cw - 3, yy = function (Y, t, f, b) { return '<text x="' + c.toFixed(1) + '" y="' + Y + '" font-size="' + f + '" font-weight="' + b + '" text-anchor="middle" fill="' + (z ? "#111827" : "currentColor") + '">' + t + "</text>"; };
        s += '<g><title>' + tar(e.d) + " · " + KOD[AD[e.k]][1] + (e.pt ? " · piyasa " + e.pt : "") + (e.t ? " · bizim tahminimiz " + e.t : "") + " · " + e.y + '</title><rect x="' + (c - w / 2).toFixed(1) + '" y="' + y + '" width="' + w.toFixed(1) + '" height="35" rx="5" fill="' + (z ? AL : "currentColor") + '" fill-opacity="' + (z ? 1 : .1) + '" stroke="' + AL + '" stroke-width="1"/>' +
          (e.c ? '<g class="yp">' + yy(y + (e.pt ? 14.5 : 21.5), AD[e.k], 11.5, 700) + (e.pt ? yy(y + 28.5, e.k === "IST" ? e.pt.replace("+", "").replace(" bin", "b") : e.pt, e.pt.length > 4 ? 10 : 11, 500) : "") + '</g><g class="yb">' + yy(y + 14.5, AD[e.k], 11.5, 700) + yy(y + 28.5, e.c, e.c.length > 4 ? 10 : 11.5, 800) + "</g>" : yy(y + 21.5, AD[e.k], 11.5, 700)) + "</g>";
      });
      if (!h.L.length) return;
      var cb = function (r) { var q = kis(r); return (q ? '<rect x="' + (c - 10).toFixed(1) + '" width="20" y="' + (q > 0 ? yB - q * bb : yB) + '" height="' + Math.abs(q) * bb + '" rx="3" fill="' + (q > 0 ? YE : KI) + '"/>' : "") + T(c, q > 0 ? yB - q * bb - 4 : q < 0 ? yB - q * bb + 13 : yB - 5, is(r), 12, O + ' font-weight="700"'); };
      s += '<g class="yp">' + cb(h.rp) + '</g><g class="yb">' + cb(h.r) + "</g>";
    });
    s += '<line x1="' + L + '" x2="' + X(b - a).toFixed(1) + '" y1="' + yB + '" y2="' + yB + '" stroke="currentColor" stroke-opacity=".5"/>';
    return '<div style="overflow-x:auto;-webkit-overflow-scrolling:touch"><svg viewBox="0 0 ' + W + " " + H + '" style="display:block;width:100%;min-width:900px;height:auto;font-family:inherit" role="img" aria-label="' + tar(gn(hf[0].t)) + " haftasından " + tar(gn(hf[hf.length - 1].t)) + ' haftasına önemli olaylar ve puanları; ayrıntısı alttaki listede">' + s + "</svg></div>";
  }
  /* haftalık yol: ay sonu hedefleri ayın son cumasına konur, araları doldurulur. [cuma, fiyat, önemli hafta mı, ay sonu mu] */
  function haftalik(E, b0, N, ay, son, bugun) {
    var C = [[ms(bugun), +son]]; ay.forEach(function (q) { var t = Date.UTC(+q[0].slice(0, 4), +q[0].slice(5, 7), 0); while (new Date(t).getUTCDay() !== 5) t -= GUN; if (t > C[C.length - 1][0]) C.push([t, +q[1]]); }); if (!son || C.length < 2) return null;
    var P = [[gn(C[0][0]), Math.round(+son), 0, 1]];
    for (var i = 0; i < N; i++) { var h = b0 + i * 7 * GUN, f = h + 4 * GUN; if (f <= C[0][0] || f > C[C.length - 1][0]) continue; var j = 1; while (C[j][0] < f) j++; var v = C[j - 1][1] + (C[j][1] - C[j - 1][1]) * (f - C[j - 1][0]) / (C[j][0] - C[j - 1][0]), on = E.some(function (e) { var t = ms(e.d); return /^(TUFE|BIL)$/.test(e.k) && t >= h && t < h + 7 * GUN; }); P.push([gn(f), Math.round(v), on ? 1 : 0, C[j][0] === f ? 1 : 0]); }
    return P;
  }
  function kay(p, i, x) { return i ? p[1] * (1 + x / 100 * (p[2] ? ONEM : 1)) : p[1]; }
  var VR = { ndx: ["Nasdaq", "#3b9ae1", ""], gold: ["Ons altın", "#d9a93f", " $"] };
  function fiyatSvg(P, id, x) {
    var W = 1100, H = 330, L = 14, R = 34, U = 40, A = 34, n = P.length, F = P.map(function (p) { return p[1]; }), lo = Math.min.apply(0, F) * (1 - ENCOK / 100 * ONEM), hi = Math.max.apply(0, F) * (1 + ENCOK / 100 * ONEM), X = function (i) { return L + 18 + i * (W - L - R - 18) / (n - 1); }, Y = function (v) { return H - A - (v - lo) / (hi - lo) * (H - A - U); }, s = "", d = VR[id], son = -1, dg = function (p, i) { return kay(p, i, x); };
    P.forEach(function (p, i) { var t = new Date(ms(p[0])), m = t.getUTCMonth(); if (m === son) return; son = m; if (i) s += '<line x1="' + (X(i) - 8).toFixed(1) + '" x2="' + (X(i) - 8).toFixed(1) + '" y1="24" y2="' + (H - 22) + '" stroke="currentColor" stroke-opacity=".14"/>'; if (P[i + 2] && new Date(ms(P[i + 2][0])).getUTCMonth() === m || i && !P[i + 2]) s += T(X(i) - 3, H - 8, AY[m].slice(0, 3) + (m === 0 ? " " + t.getUTCFullYear() : ""), 13, ' font-weight="600"'); });
    if (id === "ndx") [[29000, "29.000 üstü olumlu"], [25000, "25.000 altı kötü senaryo"], [22000, "22.000 altı felaket senaryosu"]].forEach(function (q) { if (q[0] > lo && q[0] < hi) s += '<line x1="' + L + '" x2="' + (W - 6) + '" y1="' + Y(q[0]).toFixed(1) + '" y2="' + Y(q[0]).toFixed(1) + '" stroke="currentColor" stroke-opacity=".38" stroke-dasharray="3 5"/>' + T(W - 8, Y(q[0]) - 5, q[1], 12, ' text-anchor="end" opacity=".8"'); });
    var yol = function (f) { return P.map(function (p, i) { return (i ? "L" : "M") + X(i).toFixed(1) + " " + Y(f(p, i)).toFixed(1); }).join(""); };
    if (x) s += '<path d="' + yol(function (p) { return p[1]; }) + '" fill="none" stroke="currentColor" stroke-opacity=".45" stroke-width="2" stroke-dasharray="4 5"/>';
    s += '<path d="' + yol(dg) + '" fill="none" stroke="' + d[1] + '" stroke-width="3" stroke-linejoin="round"' + (x ? "" : ' stroke-dasharray="10 6"') + "/>";
    P.forEach(function (p, i) { if (x && p[2] && !p[3]) s += '<circle cx="' + X(i).toFixed(1) + '" cy="' + Y(dg(p, i)).toFixed(1) + '" r="4" fill="' + AL + '"/>'; });
    var U2 = P.map(function (p, i) { return i; }).filter(function (i) { return P[i][3]; });
    U2.forEach(function (i, j) { var v = dg(P[i], i), k2 = U2[j ? j - 1 : 1], o2 = dg(P[k2], k2); s += '<circle cx="' + X(i).toFixed(1) + '" cy="' + Y(v).toFixed(1) + '" r="4.5" fill="' + d[1] + '"/><text x="' + X(i).toFixed(1) + '" y="' + (Y(v) + (v >= o2 ? -12 : 22)).toFixed(1) + '" font-size="13.5" font-weight="700" fill="currentColor" text-anchor="' + (j ? "middle" : "start") + '">' + sy(v, 0) + d[2] + "</text>"; });
    P.forEach(function (p, i) { var g = (W - L - R - 18) / (n - 1); s += '<rect x="' + (X(i) - g / 2).toFixed(1) + '" y="' + U + '" width="' + g.toFixed(1) + '" height="' + (H - A - U) + '" fill="transparent"><title>' + tar(p[0]) + ": " + sy(dg(p, i), 0) + d[2] + (x && i ? " · bizim tahminimiz " + sy(p[1], 0) + d[2] : "") + (p[2] ? " · önemli hafta" : "") + "</title></rect>"; });
    return '<svg viewBox="0 0 ' + W + " " + H + '" style="display:block;width:100%;min-width:760px;height:auto;font-family:inherit" role="img" aria-label="' + d[0] + " için 1 yıllık yolumuz: bugün " + sy(P[0][1], 0) + ", dönem sonu " + sy(dg(P[n - 1], n - 1), 0) + '">' + T(L, 18, d[0] + (x ? ": " + (x > 0 ? "daha iyi" : "daha kötü") + " durumda yol" : ": bizim yolumuz"), 14, ' font-weight="700"') + s + "</svg>";
  }
  function ozet(P, id, x) {
    if (!x) return "Çubuk ortada: tam bizim tahminimiz. Sağa çekince daha iyi, sola çekince daha kötü durum görünür.";
    var U = P.filter(function (p) { return p[3]; }), p = U[U.length - 1], v = kay(p, 1, x), k = VR[id][2], t = new Date(ms(p[0]));
    return "Tahminimizden <b>%" + sy(x, 0) + "</b> " + (x > 0 ? "daha iyi" : "daha kötü") + "; enflasyon ve bilanço haftalarında <b>%" + sy(x * ONEM, x % 10 ? 1 : 0) + "</b>. " + AY[t.getUTCMonth()] + " " + t.getUTCFullYear() + " sonu: " + sy(p[1], 0) + k + " yerine <b>" + sy(v, 0) + k + "</b>.";
  }
  /* tıklama ve çubuk: pano ile Simülasyon'da belge dinlenir; hazır kopyada hazir.js çağırır */
  /* ekonomi takvimi (pano): ada tıklayınca bilgi kartı açık kalır; [data-vs] düğmesi o verinin bölümünü açar */
  window.PYVeriOlay = function (ev) {
    var t = ev.target, v2 = t && t.closest && t.closest(".vt2"), kok = v2 || (t && t.getRootNode && t.getRootNode()); if (ev.type !== "click" || !kok || !kok.querySelectorAll) return;
    var g = v2 && t.closest("[data-vs]"), ad = v2 && t.closest(".vt-ad"), kart = ad && ad.nextElementSibling, acik = kart && kart.style.display === "block";
    if (!g && t.closest && t.closest(".vt-ip")) return; [].forEach.call(kok.querySelectorAll(".vt-ip"), function (x) { x.style.display = ""; });
    if (kart && !g) { if (!acik) kart.style.display = "block"; else ad.blur(); return; } if (!g) return;
    var k = g.getAttribute("data-vs"), sec = v2.querySelector(".vs"); if (!sec || !sec.querySelector('[data-vp="' + k + '"]')) return; window.PYVeriK = k;
    [].forEach.call(sec.querySelectorAll(".vs-p"), function (p) { p.style.display = p.getAttribute("data-vp") === k ? "" : "none"; }); [].forEach.call(sec.querySelectorAll(".vs-d"), function (b) { var a = b.getAttribute("data-vs") === k; b.setAttribute("aria-pressed", a); b.style.background = a ? AL : ""; b.style.color = a ? "#111827" : ""; });
    if (!g.classList.contains("vs-d")) { if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); var p2 = sec.querySelector('[data-vp="' + k + '"]'); p2.scrollIntoView({ block: "center", behavior: "smooth" }); }
  };
  window.PYYolOlay = function (ev) {
    window.PYVeriOlay(ev);
    var t = ev.target, k = t && t.closest && t.closest(".yt-k"); if (!k) return;
    var ciz = function () {
      var Y; try { Y = JSON.parse(k.getAttribute("data-yol") || "{}"); } catch (x) { return; } var id = Y[D0.sec] ? D0.sec : Object.keys(Y)[0]; if (!id) return;
      var x = D0.v[id] || 0, f = k.querySelector(".yt-fy"), sl = f.scrollLeft, c = k.querySelector(".yt-c"); f.innerHTML = fiyatSvg(Y[id], id, x); f.scrollLeft = sl; k.querySelector(".yt-oz").innerHTML = ozet(Y[id], id, x); if (+c.value !== x) c.value = x; c.setAttribute("aria-valuetext", x ? yuz(x) + (x > 0 ? " daha iyi" : " daha kötü") : "bizim tahminimiz"); k.querySelector(".yt-dg").textContent = x ? yuz(x) : "0";
      [].forEach.call(k.querySelectorAll(".yt-v"), function (b) { var a = b.getAttribute("data-v") === id; b.setAttribute("aria-pressed", a); b.style.background = a ? AL : "none"; b.style.color = a ? "#111827" : "inherit"; });
    };
    if (ev.type === "change" && t.classList.contains("yt-s")) { D0.ac = t.checked ? 1 : 0; [].forEach.call(k.querySelectorAll(".yb,.yp"), function (x) { x.style.display = x.classList.contains("yb") === t.checked ? "" : "none"; }); }
    else if (ev.type === "input" && t.classList.contains("yt-c")) { D0.v[D0.sec] = Math.max(-ENCOK, Math.min(ENCOK, +t.value || 0)); ciz(); }
    else if (ev.type === "click" && t.closest(".yt-v")) { D0.sec = t.closest(".yt-v").getAttribute("data-v"); ciz(); }
    else if (ev.type === "click" && t.closest(".yt-0")) { D0.v[D0.sec] = 0; ciz(); }
  };
  if (!window.PYYolB) { window.PYYolB = 1; ["change", "input", "click"].forEach(function (q) { document.addEventListener(q, function (ev) { window.PYYolOlay(ev); }); }); }
  window.PYYol = function (o) {
    var V = o.v, b0 = pzt(ms(o.bugun)), N = 54, bit = b0 + N * 7 * GUN, E = hesap(V).filter(function (e) { var t = ms(e.d); return t >= ms(o.bugun) && t < bit; }); if (!E.length) return "";
    var Y = {}, q1 = o.ndx && o.ndx.length ? haftalik(E, b0, N, o.ndx, o.son, o.bugun) : null, q2 = o.altin && o.altin.length ? haftalik(E, b0, N, o.altin, o.altinSon, o.bugun) : null; if (q1) Y.ndx = q1; if (q2) Y.gold = q2;
    var sec = Y[D0.sec] ? D0.sec : Object.keys(Y)[0], x = D0.v[sec] || 0, ac = !!D0.ac, var_ = {}, A = {}; if (sec) D0.sec = sec;
    E.forEach(function (e) { var a = e.d.slice(0, 7); (A[a] = A[a] || []).push(e); var_[e.k] = 1; });
    var sa = "display:flex;flex-wrap:wrap;gap:4px 14px;padding:10px 0;border-top:1px solid rgba(148,163,184,.22);line-height:1.4", hc = function (b, ic, x) { return '<div style="flex:' + x + '"><small style="display:block;opacity:.8">' + b + "</small>" + ic + "</div>"; }, et = function (r) { return '<b style="color:' + (r > 0 ? YE : r < 0 ? KI : "inherit") + '">' + rz(r) + " (" + is(r) + ")</b>"; }, sm = '<small style="display:block;opacity:.88">';
    var liste = Object.keys(A).sort().map(function (a, i) {
      var tb = tp(A[a], "r"); return '<details' + (i < 2 ? " open" : "") + ' style="margin:0 0 8px;border:1px solid rgba(148,163,184,.28);border-radius:10px;padding:0 12px"><summary style="cursor:pointer;padding:10px 0;font-weight:700">' + AY[+a.slice(5) - 1] + " " + a.slice(0, 4) + ' <span style="font-weight:400;opacity:.9">· piyasaya göre ' + is(tp(A[a], "rp")) + ", bize göre <b>" + is(tb) + "</b>" + (tb ? " (Nasdaq'ta yaklaşık " + yuz(tb * YUZ) + ")" : "") + "</span></summary>" + A[a].map(function (e) {
        return '<div style="' + sa + '"><div style="flex:0 0 112px"><b>' + tar(e.d) + "</b>" + sm + (e.ey ? "tarih kesin değil" : saat(e.d, e.k)) + '</small></div><div style="flex:1 1 170px"><b>' + AD[e.k] + "</b> · " + KOD[AD[e.k]][1] + (e.o ? sm + "Nasdaq " + (e.k === "FED" ? "ertesi gün" : "o gün") + ' genelde <span style="white-space:nowrap">±%' + sy(e.o, 1) + "</span></small>" : e.k === "BIL" ? sm + e.n + "</small>" : "") + "</div>" +
          (e.t ? hc("Piyasa", "<b>" + (e.pt || "—") + "</b>", "0 0 66px") + hc("🎯 Bizim tahminimiz", '<b style="background:' + AL + ';color:#111827;border-radius:6px;padding:2px 7px;white-space:nowrap">' + e.t + "</b>" + sm + e.n + "</small>", "1 1 130px") + hc("Piyasaya göre puan", e.rp == null ? "—" : et(e.rp) + sm + e.yp + "</small>", "1 1 125px") + hc("Bize göre puan", et(e.r) + sm + e.y + "</small>", "1 1 125px") : hc("Bizim yorumumuz", et(e.r) + sm + e.y + "</small>", "2 1 330px")) + "</div>"; }).join("") + "</details>"; }).join("");
    var dg = "border:1px solid " + AL + ";border-radius:99px;padding:6px 15px;font:inherit;font-size:.92rem;font-weight:600;cursor:pointer;margin:0;";
    var fiyat = !sec ? "" : '<div class="yb"><div style="margin:12px 0;padding:14px;border:1px solid ' + AL + ';border-radius:14px"><div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:0 0 8px">' + Object.keys(Y).map(function (id) { return '<button type="button" class="yt-v" data-v="' + id + '" aria-pressed="' + (id === sec) + '" style="' + dg + (id === sec ? "background:" + AL + ";color:#111827" : "background:none;color:inherit") + '">' + VR[id][0] + "</button>"; }).join("") + '</div><div class="yt-fy" style="overflow-x:auto;-webkit-overflow-scrolling:touch">' + fiyatSvg(Y[sec], sec, x) + "</div>" +
      '<div style="max-width:640px;margin:12px auto 0"><div style="display:flex;justify-content:space-between;align-items:baseline;gap:10px;font-size:.92rem;font-weight:600"><span>Daha kötü</span><b class="yt-dg" style="font-size:1.35rem">' + (x ? yuz(x) : "0") + '</b><span>Daha iyi</span></div><input type="range" class="yt-c" min="-' + ENCOK + '" max="' + ENCOK + '" step="1" value="' + x + '" aria-label="Tahminimizi yüzde olarak daha kötü ya da daha iyi yap" style="display:block;width:100%;height:32px;margin:2px 0;accent-color:' + AL + ';cursor:pointer"><p class="yt-oz" aria-live="polite" style="margin:4px 0 8px;font-size:.95rem;line-height:1.5;text-align:center">' + ozet(Y[sec], sec, x) + '</p><p style="margin:0;text-align:center"><button type="button" class="yt-0" style="' + dg + 'background:none;color:inherit;font-size:.86rem;padding:4px 13px">Tahminimize dön</button></p></div></div></div>';
    var stil = "<style>.yt-k .yt-l{display:inline-flex;align-items:center;gap:8px;margin:10px 0 2px;padding:7px 14px;border:1px solid " + AL + ";border-radius:99px;font-size:.92rem;font-weight:600;cursor:pointer}.yt-k .yt-l:hover{box-shadow:0 0 0 2px rgba(197,160,89,.25)}.yt-k .yt-s{width:16px;height:16px;margin:0;accent-color:" + AL + "}.yt-k .yt-a{margin:6px 0 0;font-size:.9rem;line-height:1.5}</style>";
    var puan = '<div style="margin:14px 0;padding:13px 16px;border-radius:12px;background:' + AL + ';color:#111827;line-height:1.55"><b style="font-size:1.05rem">Puan ne demek?</b><p style="margin:6px 0 0"><b>Puanı sürpriz alır.</b> Piyasa beklediği rakamı önceden fiyatlar; veri beklendiği gibi gelirse puan 0\'dır. Enflasyon beklentiden 0,1 puan yüksek gelirse −1, 0,1 puan düşük gelirse +1 yazarız. Aynı fark sonraki ay da sürerse yeniden sayılmaz.</p><p style="margin:6px 0 0"><b>1 puan, Nasdaq için yaklaşık %' + sy(YUZ, 1) + " demektir.</b> Örnek: Nasdaq 20.000 iken +1 puan yaklaşık " + sy(200 * YUZ, 0) + " puan yükseliş, −2 puan yaklaşık " + sy(400 * YUZ, 0) + ' puan düşüştür.</p><p style="margin:6px 0 0">Bu ölçü son 40 enflasyon açıklamasından sonraki ilk bir saate dayanır; öteki veriler için kaba bir tahmindir. Bilanço, bütçe, tarife, çip yasası ve seçim puanları ölçüm değil, bizim yorumumuzdur.</p></div>';
    return ('<section class="yt-k" data-yol="' + JSON.stringify(Y).replace(/"/g, "&quot;") + '" style="margin:22px 0">' + stil + '<h3 style="margin:0 0 6px">🗓️ Önümüzdeki 1 yıl: piyasayı oynatacak tarihler</h3><p style="margin:0 0 10px;line-height:1.55">Üstte yılın haftaları ve o haftanın önemli olayları var. Yeşil sütun Nasdaq için olumlu, kırmızı sütun olumsuz demektir; sayı o haftanın toplam puanıdır. Önce piyasanın beklentisi görünür, tahminlerimizi alttaki kutudan açabilirsiniz.</p>' + olaySvg(E, b0, 0, 27) + '<div style="height:10px"></div>' + olaySvg(E, b0, 27, N) +
      '<label class="yt-l"><input type="checkbox" class="yt-s"' + (ac ? " checked" : "") + '> 🎯 Bizim tahminlerimizi göster</label><p class="yt-a"><span class="yp">Şu an gördüğünüz: piyasanın beklediği rakamlar. Beklenen veri puan almaz, çünkü zaten fiyatın içindedir. Görünen puanlar bizim yorumumuzdur (bilanço, bütçe, tarife gibi).</span><span class="yb">Şu an gördüğünüz: <b>bizim tahminlerimiz</b> gerçekleşirse alınacak puanlar.</span></p>' + fiyat + puan +
      '<p style="margin:10px 0;font-size:.9rem;line-height:1.7">' + Object.keys(KOD).filter(function (k) { return var_[KOD[k][0]]; }).map(function (k) { return "<b>" + k + "</b> " + KOD[k][1]; }).join(" · ") + " · <b>b</b> bin kişi</p>" + liste +
      '<p style="margin:8px 0 0;font-size:.85rem;opacity:.85;line-height:1.5">Çubuk basit bir “ya şöyle olursa” aracıdır: bütün yolu seçtiğiniz oranda, enflasyon ve bilanço haftalarını bunun 1,3 katı oynatır. Fiyat çizgisi ay sonu hedeflerimizi birleştirir; puanlardan hesaplanmaz. Piyasa beklentisi (' + ((V.yol.piyasa || {}).tarih || "") + "): istihdam ve büyüme Philadelphia Fed'in ekonomist anketi, faiz vadeli işlemlerde en olası seviye; enflasyon aynı anketten kendi hesabımızdır (aralık ayı Cleveland Fed). “O gün genelde” rakamı son 13–14 açıklamada Nasdaq 100'ün ortanca hareketidir (Fed'de son 10 kararın ertesi günü); sıradan bir günde ±%" + sy(V.yol.oynaklik.olagan, 1) + ". Saatler Türkiye saatidir. İran savaşı ve borç tavanı gibi günü belli olmayan riskler takvimde yoktur. Buradaki tahminler PiyasaYorum'un kendi öngörüleridir; yatırım tavsiyesi değildir.</p></section>").replace(/class="(yb|yp)"/g, function (m, k) { return m + ((k === "yb") === ac ? "" : ' style="display:none"'); });
  };
})();
