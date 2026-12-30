/* PiyasaYorum son 1 ay grafiği v1 — günlük kapanışlar, önemli tepe/dipler ve olaylar işaretli.
   Kullanım (Hostinger kutusu): <div id="gr"></div><script src="https://piyasayorum.github.io/pano/araclar/grafik.js" data-v="ndx"></script>
   Veri: Google tablosu "Fiyatlar" sekmesi (fon fiyatı) → haftalık tablodaki "Başlangıç" ile endeks puanına çevrilir.
   Olaylar: araclar/olaylar.json (elle güncellenir). */
(function () {
  var SHEET = "1NNWuWoloRnfT0Cb15yoi-6WQwolKv03jHlMxRFu1UnY";
  // v2: tüm varlıklar. kaynak: "fon" (fon fiyatı → haftalık Başlangıç ile endekse çevrilir), "dogru" (fiyatın kendisi), "egri" (Hazine 10Y), "gram", "hisse"
  var CFG = {
    ndx: { col: 0, ad: "Nasdaq 100", fon: "QQQ", dec: 0 }, spx: { col: 7, ad: "S&P 500", fon: "SPY", dec: 0 },
    gold: { col: 1, ad: "Ons Altın", dogru: 1, dec: 0, on: "$" }, silver: { col: 8, ad: "Gümüş", fon: "SLV", dec: 2, on: "$" },
    dxy: { col: 3, ad: "Dolar Endeksi", fon: "UUP", dec: 2 }, oil: { col: 5, ad: "Ham Petrol", fon: "USO", dec: 2, on: "$" },
    btc: { col: 4, ad: "Bitcoin", dogru: 1, dec: 0, on: "$" }, us10y: { egri: 1, ad: "ABD 10Y Tahvil Getirisi", tahminAd: "ABD 10Y Tahvil", dec: 2, on: "%" },
    gram: { gram: 1, ad: "Gram Altın", tahminAd: "Ons Altın", dec: 0, son: " ₺" }
  };
  var OYN = { ndx: 1, spx: .8, gold: 1, silver: 1.3, us10y: 1.5, dxy: .5, btc: 2.5, oil: 1.8, gram: 1 }; // panodaki oynaklık katsayıları
  var sc = document.currentScript, V = (sc.getAttribute("data-v") || "ndx").toLowerCase(), C = CFG[V];
  if (!C) C = { hisse: V.toUpperCase(), ad: sc.getAttribute("data-ad") || V.toUpperCase(), dec: sc.getAttribute("data-dec") ? +sc.getAttribute("data-dec") : 2, on: "$" }; // hisse senedi (Hisseler sekmesi)
  /* 30 Aralık (kullanıcı): canlı son nokta. "Gece" sekmesi 15 dakikada bir yenilenir; balina alarmıyla aynı kaynak. Adresteki ?alarm=48800 balinadan gelindiğini söyler */
  var GK = { ndx: 1, spx: 2, oil: 3, gold: 4, gram: 4, silver: 5, btc: 6 }[V], LV = null, lvYok = false, ALR = null, gel = false;
  /* 30 Aralık 13:19 (kullanıcı): 10 yıllık getiri ve dolar endeksi de 15 dakikada bir. Son resmî kapanış × 24 saat açık piyasadaki değişim. Yatay çizgiler tek yerde: SEV */
  var HES = V === "us10y" || V === "dxy", SEV = { dxy: [[107.26, "Kırmızı çizgi", "#f87171"]], us10y: [[5.36, "Kırmızı çizgi", "#f87171"], [4.83, "Destek", "#4ade80"]] }[V] || [];
  try { var up = new URLSearchParams(window.parent.location.search).get("alarm"); if (up !== null) { gel = true; ALR = +up > 0 ? +up : null; } } catch (e) {}
  var AZ = false; try { AZ = matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) {}
  var GUN = +(sc.getAttribute("data-gun") || 23);
  var el = document.getElementById("gr") || (function () { var d = document.createElement("div"); d.id = "gr"; sc.parentNode.insertBefore(d, sc); return d; })();
  try { var cs = document.createElement("meta"); cs.name = "color-scheme"; cs.content = "dark"; document.head.appendChild(cs); var tm = function (t) { document.documentElement.classList.toggle("acik", t === "acik"); cs.content = t === "acik" ? "light" : "dark"; }; tm(localStorage.getItem("py_tema")); window.addEventListener("message", function (e) { if (e.data && e.data.pyTema) tm(e.data.pyTema); }); } catch (e) {}
  var css = document.createElement("style");
  css.textContent = '.mpn:focus{outline:none}.mpn:focus-visible rect{stroke-width:3}.mpd{margin:8px 0;padding:8px 13px;border:1px solid rgba(232,121,249,.55);border-radius:12px;font-size:14px;line-height:1.5}.mpd summary{cursor:pointer;font-weight:700}.mpd small{font-weight:400;opacity:.85}.mpd .mpt{font-weight:600}.mpd .mps{display:block;margin:4px 0 0;font-size:13px;line-height:1.45}.mpd p{margin:6px 0 2px}' + 'html,body{margin:0;background:transparent;font-family:"Karla",system-ui,-apple-system,"Segoe UI",sans-serif;color:#e2e8f0}' +
    '.g{background:#111827;border:1px solid #263042;border-radius:16px;padding:14px 14px 10px}.g h3{margin:0;font-size:17px;color:#c5a059}.g .alt{font-size:12px;color:#94a3b8;margin:2px 0 8px}' +
    '.alk{display:block;min-height:42px;margin:8px 0 4px;padding:0 16px;border-radius:12px;border:1px solid #c5a059;background:transparent;color:#fde68a;font:inherit;font-size:14.5px;font-weight:700;cursor:pointer}html.acik .alk{color:#8a5a00}' +
    '.cn{display:flex;flex-wrap:wrap;align-items:center;gap:2px 9px;margin:4px 0 6px;font-size:13.5px;color:#cbd5e1}.cn b{font-size:23px;line-height:1.2;color:#f8fafc}.cn em{font-style:normal;font-weight:800;color:#4ade80}.cn i{width:11px;height:11px;border-radius:50%;background:#22c55e;animation:cny 1.4s ease-in-out infinite}@keyframes cny{50%{opacity:.2}}@media(prefers-reduced-motion:reduce){.cn i{animation:none}}html.acik .cn{color:#334155}html.acik .cn b{color:#0f172a}html.acik .cn em{color:#15803d}.g.gel{border-color:#e2bd6b;box-shadow:0 0 0 2px rgba(226,189,107,.45)}' +
    '.g svg{width:100%;height:auto;display:block}.ol{list-style:none;margin:8px 0 0;padding:0;display:grid;gap:3px;font-size:12.5px;color:#cbd5e1}.ol b{color:#fde68a;margin-right:4px}' +
    '.ozet{display:flex;flex-wrap:wrap;gap:6px 14px;font-size:12.5px;color:#cbd5e1;margin-top:6px}.ozet b{color:#f8fafc}.not{font-size:11px;color:#64748b;margin-top:6px}' +
    '.tk{display:flex;width:fit-content;max-width:100%;box-sizing:border-box;flex-wrap:wrap;align-items:center;gap:3px 8px;margin:10px 0 6px;min-height:38px;padding:3px 15px 3px 12px;border:1px solid rgba(63,158,163,.8);border-radius:20px;background:rgba(63,158,163,.13);font-size:15px;font-weight:700;color:#a5dedd;cursor:pointer;animation:tpn 3.2s ease-in-out infinite}.tk:hover,.tk.ac{background:rgba(63,158,163,.32)}.tk.ac{animation:none}.tk:has(input:focus-visible){outline:2px solid #3f9ea3;outline-offset:2px}@keyframes tpn{0%,100%{box-shadow:0 0 0 0 rgba(63,158,163,0)}50%{box-shadow:0 0 12px 0 rgba(63,158,163,.5)}}@media(prefers-reduced-motion:reduce){.tk{animation:none}}.tk small{color:#94a3b8;font-weight:600}.tk input{accent-color:#3f9ea3;width:18px;height:18px;margin:0}.tsat{margin-top:6px;gap:8px}.bo-l{padding:9px 12px;border-radius:10px;background:rgba(148,163,184,.09);font-size:13.5px}.bo-l>div{display:flex;flex-wrap:wrap;align-items:baseline;gap:2px 16px}.bo-l .bo-r b{font-size:19px;color:#f8fafc;margin:0 0 0 3px;white-space:nowrap}html.acik .bo-l .bo-r b{color:#0f172a}.bo-y{display:block;margin-top:3px;font-size:19px;font-weight:800;letter-spacing:.01em}.bo-y em{font-style:normal;font-size:13px;font-weight:700;margin-left:6px;color:#cbd5e1}.bo-y.iyi{color:#4ade80}.bo-y.orta{color:#fbbf24}.bo-y.kotu{color:#f87171}.bo-y.bek{color:#cbd5e1;font-size:15px}.bo-o{margin-top:8px;font-size:15px;font-weight:800;color:#fde68a}' +
    'html.acik .g{background:#fff;border-color:#e2e8f0}html.acik .ol,html.acik .ozet{color:#334155}html.acik .ozet b{color:#0f172a}html.acik .bo-y em,html.acik .bo-y.bek{color:#475569}html.acik .bo-y.iyi{color:#15803d}html.acik .bo-y.orta{color:#9a5b00}html.acik .bo-y.kotu{color:#b91c1c}html.acik .bo-o{color:#8a5a00}';
  document.head.appendChild(css);
  if (sc.getAttribute("data-bolum") === "reel") { el.remove(); return; } // yalnız alttaki faiz ve enflasyon grafiği
  var AY = ["Oca", "Şub", "Mar", "Nis", "May", "Haz", "Tem", "Ağu", "Eyl", "Eki", "Kas", "Ara"];
  function num(s) { var v = parseFloat(String(s == null ? "" : s).replace(/\./g, function (m, i, t) { return /,/.test(t) ? "" : "."; }).replace(",", ".")); return isFinite(v) ? v : null; }
  function csv(t) { return t.trim().split("\n").map(function (l) { var a = [], m, re = /"([^"]*)"/g; while ((m = re.exec(l))) a.push(m[1]); return a; }); }
  function tr(v) { return (C.on || "") + Number(v).toLocaleString("tr-TR", { minimumFractionDigits: C.dec, maximumFractionDigits: C.dec }) + (C.son || ""); }
  function trY(v) { return Number(v).toLocaleString("tr-TR", { minimumFractionDigits: C.dec, maximumFractionDigits: C.dec }); }
  function gun(d) { var p = d.split("-"); return +p[2] + " " + AY[+p[1] - 1]; }
  function gunU(d) { var p = d.split("-"); return +p[2] + " " + "Ocak Şubat Mart Nisan Mayıs Haziran Temmuz Ağustos Eylül Ekim Kasım Aralık".split(" ")[+p[1] - 1]; }
  function getir(q) { return fetch("https://docs.google.com/spreadsheets/d/" + SHEET + "/gviz/tq?tqx=out:csv&headers=0&" + q + "&_=" + Date.now()).then(function (r) { return r.text(); }); }
  el.innerHTML = '<div class="g"><h3><span aria-hidden="true" style="display:inline-flex;align-items:center;justify-content:center;width:1.45em;height:1.45em;border-radius:.38em;background:rgba(197,160,89,.18);box-shadow:inset 0 0 0 1px rgba(197,160,89,.6);vertical-align:-.35em"><svg viewBox="0 0 24 24" class="pf-ikon" style="width:1.08em;height:1.08em;display:block;fill:none;stroke:#d9a93f;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round"><path d="M4 3.5V20h16.5"/><path d="M7.5 15.5l4-5 3.2 3 5-7"/></svg></span> ' + C.ad + ': son 1 ay</h3><div class="alt">Yükleniyor…</div></div>';

  Promise.all([getir("sheet=" + (C.egri ? "Egri" : C.hisse ? "Hisseler" : "Fiyatlar")), getir("gid=0"), fetch("https://piyasayorum.github.io/pano/araclar/olaylar.json?_=" + Math.floor(Date.now() / 3e5)).then(function (r) { return r.json(); }).catch(function () { return {}; }), fetch("https://piyasayorum.github.io/pano/hazir/k/rakam.json?_=" + Math.floor(Date.now() / 3e5)).then(function (r) { return r.json(); }).catch(function () { return {}; })])
    .then(function (R) {
      // fon kapanışları (en yeniden eskiye gelir)
      var F, oran = 1, rows = csv(R[0]);
      if (C.egri) F = rows.map(function (r) { return { d: r[0], c: num(r[2]) }; });
      else if (C.hisse) { var hi0 = rows[0] ? rows[0].indexOf(C.hisse) : -1; F = hi0 < 0 ? [] : rows.slice(1).map(function (r) { return { d: r[0], c: num(r[hi0]) }; }); }
      else if (C.gram) { var U = rows.map(function (r) { return { d: r[18], c: num(r[19]) }; }).filter(function (x) { return /^\d{4}-\d{2}-\d{2}$/.test(x.d) && x.c; }).sort(function (a, b) { return a.d < b.d ? -1 : 1; });
        var kur = function (d) { var k = null; U.forEach(function (u) { if (u.d <= d) k = u.c; }); return k || (U.length ? U[0].c : null); };
        F = rows.map(function (r) { var d = r[3], g = num(r[4]), k = kur(d); return { d: d, c: g && k ? g * k / 31.1035 : null }; }); C.kur = kur; }
      else F = rows.map(function (r) { return { d: r[C.col * 3], c: num(r[C.col * 3 + 1]) }; });
      var bgn = new Date(Date.now() + 3 * 36e5).toISOString().slice(0, 10); /* bugünün yarım verisi kapanış sayılmaz (Türkiye saati) */
      F = F.filter(function (x) { return /^\d{4}-\d{2}-\d{2}$/.test(x.d) && x.c && x.d < bgn; });
      F.sort(function (a, b) { return a.d < b.d ? -1 : 1; });
      if (V === "dxy") for (var z0 = 1; z0 < F.length; z0++) { var o0 = F[z0].c / F[z0 - 1].c; if (o0 < .988) for (var z1 = 0; z1 < z0; z1++) F[z1].c *= o0; } /* UUP fonunun temettüsü sahte düşüş sayılmasın (panodaki kuralın aynısı) */
      var KAR = (R[3] && R[3].kar && R[3].kar[V]) || {};
      var H = csv(R[1]), hafta = null;
      if (C.fon) {
        // endeks çevirisi: haftalık tablodaki en son "Başlangıç" ÷ o haftadan önceki son fon kapanışı
        oran = null;
        H.forEach(function (r) { if (/^\d{4}-\d{2}-\d{2}$/.test(r[0])) hafta = r[0]; if (String(r[1]).trim() === C.ad && hafta) { var b = num(r[2]); if (b) { var once = F.filter(function (x) { return x.d < hafta; }); if (once.length) oran = b / once[once.length - 1].c; } } });
        if (!oran) throw new Error("oran yok");
      }
      var sonT = F.length ? new Date(F[F.length - 1].d + "T12:00:00Z") : new Date(); sonT.setUTCDate(sonT.getUTCDate() - 31); var basT = sonT.toISOString().slice(0, 10);
      var P = F.filter(function (x) { return x.d >= basT; }).map(function (x) { return { d: x.d, v: x.c * oran }; });
      var n0 = P.length; if (n0 < 5) throw new Error("veri az");
      // haftalık tahminlerimiz: her hafta Başlangıç → Pzt..Cum hedefleri
      var T = [], hk = null;
      H.forEach(function (r) { if (/^\d{4}-\d{2}-\d{2}$/.test(r[0])) hk = r[0]; if (!hk || C.hisse || String(r[1]).trim() !== (C.tahminAd || C.ad)) return;
        // v5: "44.802" gibi binlik ayraçlı fiyatlar ondalık sanılmasın
        var bin = function (x) { var t = String(x == null ? "" : x).replace(/\(.*\)/, "").trim(); return /^-?\d{1,3}(\.\d{3})+$/.test(t) ? parseFloat(t.replace(/\./g, "")) : null; };
        var bas = bin(r[2]); if (bas === null) bas = num(r[2]); if (!bas) return;
        var once0 = F.filter(function (x) { return x.d < hk; }), carp = C.gram && once0.length ? C.kur(once0[once0.length - 1].d) / 31.1035 : 1; bas *= carp;
        var g = [];
        for (var q = 0; q < 5; q++) { var raw = String(r[3 + q] || ""), vb = bin(raw), v = vb !== null ? vb : num(raw.replace(/\(.*\)/, "").trim()); if (v === null) continue; if (vb !== null) v = v * carp; else if (!C.egri && Math.abs(v) < 100 && !(C.dec && Math.abs(v) > 3)) v = (g.length ? g[g.length - 1].v : bas) * (1 + v / 100); else v = v * carp;
          var dt = new Date(hk + "T12:00:00Z"); dt.setUTCDate(dt.getUTCDate() + q); g.push({ d: dt.toISOString().slice(0, 10), v: v, kapali: /seans yok/i.test(raw) }); }
        var once = F.filter(function (x) { return x.d < hk; }); var bd = once.length ? once[once.length - 1].d : null;
        if (g.length && bd >= P[0].d) T.push({ k: hk, bas: bas, bd: bd, g: g });
      });
      var O = (R[2] && R[2][V]) || [];
      var acik = false, AL = [], MP = null, mpAc = false; // MP: max pain (tablodaki "MaxPain" sekmesi; haftada iki kez basından)
      try { acik = localStorage.getItem("py_gr_tahmin") === "1"; } catch (e) {}
      function ciz() {
        // x ekseni: geçmiş günler + (tahmin açıksa) gelecekteki tahmin günleri
        var D = P.map(function (p) { return p.d; });
        if (acik) T.forEach(function (w) { w.g.forEach(function (x) { if (x.d > D[D.length - 1] && !x.kapali) D.push(x.d); }); });
        var lvG = LV ? new Date(LV.t + 108e5).toISOString().slice(0, 10) : ""; if (LV) D.push(lvG);
        D = D.filter(function (d, i) { return D.indexOf(d) === i; }).sort();
        var n = D.length, ix = function (d) { return D.indexOf(d); };
        var piv = [], i, j;
        var mx = 0, mn = 0; P.forEach(function (p, k) { if (p.v > P[mx].v) mx = k; if (p.v < P[mn].v) mn = k; });
        for (i = 1; i < n0 - 1; i++) {
          var tepe = true, dip = true;
          for (j = Math.max(0, i - 3); j <= Math.min(n0 - 1, i + 3); j++) { if (j === i) continue; if (P[j].v >= P[i].v) tepe = false; if (P[j].v <= P[i].v) dip = false; }
          if (tepe) piv.push({ i: i, t: "tepe" }); if (dip) piv.push({ i: i, t: "dip" });
        }
        [[mx, "tepe"], [mn, "dip"]].forEach(function (x) { if (!piv.some(function (p) { return p.i === x[0]; })) piv.push({ i: x[0], t: x[1] }); });
        piv.forEach(function (p) { p.g = Math.abs(P[p.i].v - (p.t === "tepe" ? P[mn].v : P[mx].v)) + (p.i === mx || p.i === mn ? 1e9 : 0); });
        piv.sort(function (a, b) { return b.g - a.g; }); piv = piv.slice(0, 5);
        var W = Math.max(600, Math.round(el.clientWidth || 760)), Hh = AL.length ? 329 : 305, pl = 58, pr = 20, pt = 28, pb = AL.length ? 52 : 28;
        var vals = P.map(function (p) { return p.v; }); if (acik) T.forEach(function (w) { w.g.forEach(function (x) { if (ix(x.d) >= 0) vals.push(x.v); }); }); if (LV) vals.push(LV.v); SEV.forEach(function (q) { vals.push(q[0]); }); if (ALR && Math.abs(ALR / (LV ? LV.v : P[n0 - 1].v) - 1) < .25) vals.push(ALR);
        var lo = Math.min.apply(null, vals), hi = Math.max.apply(null, vals), pad = (hi - lo) * 0.12; lo -= pad; hi += pad;
        var xs = function (k) { return pl + k * (W - pl - pr) / (n - 1); }, ys = function (v) { return pt + (hi - v) * (Hh - pt - pb) / (hi - lo); };
        var g = "", k;
        for (k = 0; k <= 4; k++) { var v = lo + (hi - lo) * k / 4; g += '<line x1="' + pl + '" x2="' + (W - pr) + '" y1="' + ys(v) + '" y2="' + ys(v) + '" stroke="rgba(148,163,184,.14)"/><text x="' + (pl - 6) + '" y="' + (ys(v) + 4) + '" text-anchor="end" font-size="11" fill="#64748b">' + trY(v) + '</text>'; }
        for (k = 0; k < n; k += Math.max(1, Math.round(n / 6))) g += '<text x="' + xs(k) + '" y="' + (Hh - 10) + '" text-anchor="middle" font-size="11" fill="#64748b">' + gun(D[k]) + '</text>';
        if (acik && D[D.length - 1] > P[n0 - 1].d) { var X0 = xs(ix(P[n0 - 1].d)); g += '<rect x="' + X0 + '" y="' + pt + '" width="' + (W - pr - X0) + '" height="' + (Hh - pt - pb) + '" fill="rgba(197,160,89,.06)"/><text x="' + (X0 + 6) + '" y="' + (pt + 12) + '" font-size="10.5" fill="#c5a059">Bu hafta →</text>'; }
        var liste = [];
        O.forEach(function (o) { var q = -1; P.forEach(function (p, z) { if (p.d <= o.d) q = z; }); if (q < 0 || P[0].d > o.d) return; liste.push({ i: ix(P[q].d), o: o }); });
        liste.forEach(function (x, q) { var X = xs(x.i); g += '<line x1="' + X + '" x2="' + X + '" y1="' + pt + '" y2="' + (Hh - pb) + '" stroke="rgba(197,160,89,.35)" stroke-dasharray="3 4"/><circle cx="' + X + '" cy="' + (pt - 12) + '" r="8" fill="#c5a059"/><text x="' + X + '" y="' + (pt - 8) + '" text-anchor="middle" font-size="10.5" font-weight="800" fill="#111827">' + (q + 1) + '</text>'; });
        var path = P.map(function (p, q) { return (q ? "L" : "M") + xs(ix(p.d)).toFixed(1) + " " + ys(p.v).toFixed(1); }).join("");
        var Xs = xs(ix(P[n0 - 1].d));
        var alan = path + "L" + Xs + " " + (Hh - pb) + "L" + xs(0) + " " + (Hh - pb) + "Z";
        g += '<defs><linearGradient id="grG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#38bdf8" stop-opacity=".25"/><stop offset="1" stop-color="#38bdf8" stop-opacity="0"/></linearGradient></defs><path d="' + alan + '" fill="url(#grG)"/><path d="' + path + '" fill="none" stroke="#38bdf8" stroke-width="2.2" stroke-linejoin="round"/>';
        // tahmin çizgileri (kesikli turuncu): önceki Cuma kapanışından günlük hedeflere
        var tSat = [], BO = [];
        if (acik) T.forEach(function (w) {
          var pts = [[ix(w.bd), w.bas]].concat(w.g.filter(function (x) { return ix(x.d) >= 0; }).map(function (x) { return [ix(x.d), x.v]; }));
          if (pts[0][0] < 0) pts.shift(); if (pts.length < 2) return;
          g += '<path d="' + pts.map(function (p, q) { return (q ? "L" : "M") + xs(p[0]).toFixed(1) + " " + ys(p[1]).toFixed(1); }).join("") + '" fill="none" stroke="#f59e0b" stroke-width="2" stroke-dasharray="6 4"/>';
          pts.slice(1).forEach(function (p) { g += '<circle cx="' + xs(p[0]) + '" cy="' + ys(p[1]) + '" r="3" fill="#f59e0b"/>'; });
          var acG = w.g.filter(function (x) { return !x.kapali; }), son = acG.length ? acG[acG.length - 1] : w.g[w.g.length - 1], gercek = P.filter(function (p) { return p.d <= son.d && p.d >= w.k; }), gs = gercek.length ? gercek[gercek.length - 1] : null;
          var bitti = gs && (gs.d >= son.d || P[n0 - 1].d > w.g[w.g.length - 1].d);
          /* 23 Aralık: başarı oranı her varlığın grafiğinde standarttır; hesap panodaki "Tahmin Başarısı" ile aynıdır (yayınlanmış puanlama) */
          var bo = null, yonD = null; if (bitti) { var bk = son.v / w.bas - 1, gk = gs.v / w.bas - 1; bo = Math.max(0, Math.min(100, Math.floor(100 - Math.abs(gk - bk) * 100 / (OYN[V] || 1) * 12 - (gk * bk < 0 ? Math.max(1, Math.abs(gk) * 100 / (OYN[V] || 1) * 7) : 0) + 1e-9))); yonD = (gk >= 0) === (bk >= 0); } var kr0 = KAR[w.k]; if (kr0) { bitti = true; bo = kr0[0]; yonD = !!kr0[1]; gs = { d: son.d, v: kr0[3] }; } if (bitti) BO.push(bo);
          tSat.push('<li class="bo-l"><div><b style="color:#f59e0b">' + gun(w.k) + ' haftası</b> <span class="bo-r">Cuma hedefimiz <b>' + tr(son.v) + '</b></span>' + (bitti ? '<span class="bo-r">Gerçekleşen <b>' + tr(gs.v) + '</b></span><span class="bo-r">' + (bo >= 90 ? 'Aradaki fark sadece <b>' : 'Aradaki fark <b>') + trY(Math.abs(gs.v - son.v)) + ' puan</b></span>' : gs ? '<span class="bo-r">' + (LV ? "Şu an" : "Son kapanış") + ' <b>' + tr(LV ? LV.v : gs.v) + '</b></span>' : '<span class="bo-r">Hafta henüz başlamadı</span>') + '</div>' +
            (bitti ? '<strong class="bo-y ' + (bo >= 70 ? "iyi" : bo >= 50 ? "orta" : "kotu") + '">HEDEFE YAKINLIK: ' + bo + '/100 <em>' + (son.v >= w.bas ? "YÜKSELİŞ" : "DÜŞÜŞ") + " TAHMİNİMİZ " + (yonD ? "GERÇEKLEŞTİ" : "GERÇEKLEŞMEDİ") + '</em></strong>' : '<strong class="bo-y bek">HEDEFE YAKINLIK: <em>CUMA KAPANIŞINDA BELLİ OLACAK</em></strong>') + '</li>');
        });
        piv.forEach(function (p) { var X = xs(ix(P[p.i].d)), Y = ys(P[p.i].v), up = p.t === "tepe", renk = up ? "#86efac" : "#fca5a5";
          var tx = Math.min(Math.max(X, pl + 40), W - pr - 40);
          g += '<circle cx="' + X + '" cy="' + Y + '" r="4" fill="' + renk + '"/><text x="' + tx + '" y="' + (up ? Y - 10 : Y + 18) + '" text-anchor="middle" font-size="11" font-weight="700" fill="' + renk + '">' + (up ? "▲ " : "▼ ") + tr(P[p.i].v) + ' · ' + gun(P[p.i].d) + '</text>'; });
        var son = P[n0 - 1], ilk = P[0], deg = (son.v / ilk.v - 1) * 100;
        SEV.forEach(function (q) { var Yq = ys(q[0]); g += '<line x1="' + pl + '" x2="' + (W - pr) + '" y1="' + Yq + '" y2="' + Yq + '" stroke="' + q[2] + '" stroke-width="1.8" stroke-dasharray="9 5"/><text x="' + (pl + 6) + '" y="' + (Yq < pt + 18 ? Yq + 17 : Yq - 6) + '" font-size="13" font-weight="800" fill="' + q[2] + '" stroke="#0b1220" stroke-width="3.5" paint-order="stroke">' + q[1] + " " + tr(q[0]) + '</text>'; });
        if (ALR && ALR > lo && ALR < hi) { var Ya = ys(ALR); g += '<line x1="' + pl + '" x2="' + (W - pr) + '" y1="' + Ya + '" y2="' + Ya + '" stroke="#e2bd6b" stroke-width="1.8" stroke-dasharray="7 5"/><text x="' + (pl + 6) + '" y="' + (Ya < pt + 18 ? Ya + 16 : Ya - 6) + '" font-size="13" font-weight="800" fill="#e2bd6b" stroke="#0b1220" stroke-width="3.5" paint-order="stroke">🔔 Alarmın ' + tr(ALR) + '</text>'; }
        if (LV) { var Xl = xs(ix(lvG)), Yl = ys(LV.v); g += '<path d="M' + Xs + ' ' + ys(son.v) + 'L' + Xl + ' ' + Yl + '" fill="none" stroke="#22c55e" stroke-width="2.4"/><circle cx="' + Xl + '" cy="' + Yl + '" r="6" fill="none" stroke="#22c55e" stroke-width="2">' + (AZ ? "" : '<animate attributeName="r" values="6;17" dur="1.6s" repeatCount="indefinite"/><animate attributeName="opacity" values=".9;0" dur="1.6s" repeatCount="indefinite"/>') + '</circle><circle cx="' + Xl + '" cy="' + Yl + '" r="6" fill="#22c55e" stroke="#fff" stroke-width="1.6">' + (AZ ? "" : '<animate attributeName="opacity" values="1;.35;1" dur="1.6s" repeatCount="indefinite"/>') + '</circle>'; }
        else g += '<circle cx="' + Xs + '" cy="' + ys(son.v) + '" r="4.5" fill="#f8fafc"/>';
        if (MP) { var My = Math.max(pt + 14, Math.min(Hh - pb - 6, ys(MP.v))), dis = MP.v > hi ? " ↑" : MP.v < lo ? " ↓" : "", Mt = "Max pain " + tr(MP.v) + dis + " · " + gun(MP.d), Mw = Mt.length * 6.6 + 34;
          g += '<g class="mpn" role="button" tabindex="0" style="cursor:pointer" aria-label="' + Mt + ', açıklamasını aç"><line x1="' + pl + '" x2="' + (W - pr) + '" y1="' + My + '" y2="' + My + '" stroke="#e879f9" stroke-width="1.6" stroke-dasharray="3 5"/><rect x="' + (W - pr - Mw) + '" y="' + (My - 12) + '" width="' + Mw + '" height="24" rx="12" fill="#3b1145" stroke="#e879f9"/><text x="' + (W - pr - Mw / 2) + '" y="' + (My + 4) + '" text-anchor="middle" font-size="12" font-weight="800" fill="#fbe7ff">' + Mt + ' ⓘ</text></g>'; }
        var AD = { dusus: "Düşüş erken uyarısı", cikis: "Çıkış erken uyarısı" }, RK = { dusus: "#ef4444", cikis: "#22c55e" }, say = {}, cn = 0;
        AL.forEach(function (r) { var d = r[0], q = ix(d); if (q < 0 && d > son.d) { if (r[5]) return; q = n0 - 1; } if (q < 0) return; say[q] = (say[q] || 0) + 1; cn++;
          var X = xs(q), Y = Hh - 37 - (say[q] - 1) * 24, ip = gun(d) + ": " + AD[r[1]] + " saat " + r[2] + (r[3] ? ", kalktı " + r[3] : "");
          g += '<g transform="translate(' + X + ' ' + Y + ')"><title>' + ip + '</title><circle r="10.5" fill="' + RK[r[1]] + '" stroke="#fff" stroke-width="1.4"/><path d="M-5 3.6H5L3.6 1.4V-1.6A3.6 3.6 0 0 0-3.6-1.6V1.4ZM-1.5 5a1.6 1.6 0 0 0 3 0ZM-1-5.4a1 1 0 0 1 2 0Z" fill="#fff"/>' + (r[3] ? '<path d="M-7.500 -7.500L7.500 7.500M7.500 -7.500L-7.500 7.500" stroke="#0f172a" stroke-width="3.6" stroke-linecap="round"/><path d="M-7.500 -7.500L7.500 7.500M7.500 -7.500L-7.500 7.500" stroke="#fde68a" stroke-width="1.8" stroke-linecap="round"/>' : "") + '</g>'; });
        var orn = function (t) { var L = AL.filter(function (r) { return r[1] === t && r[5]; }), k = L.filter(function (r) { var v = parseFloat(r[4]); return t === "dusus" ? v < 0 : v > 0; }).length; return L.length >= 5 ? " %" + Math.round(100 * k / L.length) : ""; };
        el.innerHTML = '<div class="g' + (gel ? " gel" : "") + '"><h3><span aria-hidden="true" style="display:inline-flex;align-items:center;justify-content:center;width:1.45em;height:1.45em;border-radius:.38em;background:rgba(197,160,89,.18);box-shadow:inset 0 0 0 1px rgba(197,160,89,.6);vertical-align:-.35em"><svg viewBox="0 0 24 24" class="pf-ikon" style="width:1.08em;height:1.08em;display:block;fill:none;stroke:#d9a93f;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round"><path d="M4 3.5V20h16.5"/><path d="M7.5 15.5l4-5 3.2 3 5-7"/></svg></span> ' + C.ad + ': son 1 ay' + (LV ? " ve şu an" : "") + '</h3>' + (LV ? '<div class="cn"><i aria-hidden="true"></i><em>Şu an</em><b>' + tr(LV.v) + '</b><span>saat ' + new Date(LV.t + 108e5).toISOString().slice(11, 16) + ' · ' + (HES ? "yaklaşık değer, " : "") + '15 dakikada bir yenilenir</span></div>' : lvYok ? '<div class="cn">Yeni fiyat şu an alınamıyor; grafik son kapanışta duruyor.</div>' : "") + '<div class="alt">' + (LV ? "Yanıp sönen yeşil nokta şu anki fiyattır · mavi çizgi günlük kapanışlar" : "Günlük kapanışlar") + ' · ' + gun(ilk.d) + ' – ' + gun(son.d) + ' · ▲ tepe ▼ dip · numaralar önemli olaylar · büyütmek için grafiğe tıklayın</div>' +
          '<svg viewBox="0 0 ' + W + ' ' + Hh + '" role="img" aria-label="' + C.ad + ' son bir ay grafiği">' + g + '</svg>' +
          (MP ? '<details class="mpd"' + (mpAc ? " open" : "") + '><summary>🧲 Max pain: ' + tr(MP.v) + ' <span class="mpt">(' + gunU(MP.d) + ' Cuma opsiyon tarihi için)</span><small class="mps">Bitcoin\'in aylık opsiyonları her ayın son cuması sona erer. Bu fiyat o güne kadar değişir, çünkü opsiyonlar sürekli alınıp satılır. Son güncelleme: ' + gunU(MP.g) + '. <u>Max pain nedir?</u></small></summary><p><b>Max pain nedir?</b> Opsiyon tarihinde, opsiyon alanların toplamda en az para kazanacağı fiyattır.</p><p><b>Neden önemli?</b> Tarih yaklaşırken fiyat bazen bu noktaya doğru çekilebilir. Kesin kural değildir; haberler ve veriler daha güçlü olabilir.</p><p><b>Ne zaman yenileniyor?</b> Çarşamba ve cuma günleri güncelliyoruz. ' + gunU(MP.d) + ' günü TSİ 11:00\'de opsiyonlar sona erer, sonra bir sonraki ayın son cumasına geçilir. Kaynak: ' + MP.k + '.</p></details>' : "") +
          (cn ? '<div class="not" style="font-size:12px;color:inherit;opacity:.85">🔔 <b style="color:#ef4444">Kırmızı çan</b>: düşüş erken uyarısı (başarı' + orn("dusus") + ') · <b style="color:#22c55e">yeşil çan</b>: çıkış erken uyarısı (başarı' + orn("cikis") + '). Çarpılıysa uyarı aynı gün kalktı. Uyarılar Nasdaq 100 içindir; başarı, hareketin o gün kapanışa kadar sürmesidir. Kesinlik değildir.</div>' : "") +
          (T.length ? '<label class="tk' + (acik ? " ac" : "") + '"><input type="checkbox" id="grTk"' + (acik ? " checked" : "") + '> ' + '🎯 Tahminlerimizi göster' + ' <small>(turuncu kesikli çizgi)</small></label>' : "") +
          (acik && tSat.length ? '<ul class="ol tsat">' + tSat.reverse().join("") + '</ul>' + (BO.length > 1 ? '<div class="bo-o">SON ' + BO.length + ' HAFTANIN ORTALAMASI: ' + Math.round(BO.reduce(function (a, b) { return a + b; }, 0) / BO.length) + '/100</div>' : "") + '<div class="not">Hedefe yakınlık, Cuma hedefimizin Cuma kapanışına ne kadar yakın olduğunu 0–100 arasında gösterir. Fiyat beklenen yönün tersine giderse ceza puanı düşülür; ne kadar uzağa giderse ceza o kadar büyür.</div>' : "") +
          (GK ? '<button type="button" class="alk">🔔 ' + C.ad + ' alarmı kur</button>' : "") +
          '<div class="ozet"><span>Son kapanış: <b>' + tr(son.v) + '</b></span><span>1 ayda: <b style="color:' + (deg >= 0 ? "#86efac" : "#fca5a5") + '">' + (deg >= 0 ? "+%" : "−%") + Math.abs(deg).toFixed(1).replace(".", ",") + '</b></span><span>Ayın zirvesi: <b>' + tr(P[mx].v) + '</b> (' + gun(P[mx].d) + ')</span><span>Ayın dibi: <b>' + tr(P[mn].v) + '</b> (' + gun(P[mn].d) + ')</span></div>' +
          (liste.length ? '<ul class="ol">' + liste.map(function (x, q) { return '<li><b>' + (q + 1) + '</b>' + gun(x.o.d) + ': ' + x.o.t + '</li>'; }).join("") + '</ul>' : "") +
          '<div class="not">' + (C.fon ? 'Değerler ' + C.fon + ' fonu üzerinden hesaplanır; yaklaşıktır.' : C.egri ? 'Kaynak: ABD Hazinesi günlük getiri verisi.' : C.gram ? 'Ons altın ve Dolar/TL kapanışlarından hesaplanır; yaklaşıktır.' : 'Günlük kapanış fiyatları.') + '</div>' + (T.length ? '<div class="not">Buradaki tahminler PiyasaYorum\'un kendi öngörüleridir; bir tür beyin jimnastiğidir. Piyasanın nasıl işlediğini daha iyi anlamanıza yardımcı olmak için hazırlanır. <b>Yatırım tavsiyesi değildir.</b></div>' : "") + '</div>';
        var mn_ = el.querySelector(".mpn"), md = el.querySelector(".mpd"); if (md) md.ontoggle = function () { mpAc = md.open; }; if (mn_) { var mf = function (e) { e.stopPropagation(); e.preventDefault(); md.open = !md.open; if (md.open) md.scrollIntoView({ block: "nearest" }); }; mn_.addEventListener("click", mf); mn_.onkeydown = function (e) { if (e.key === "Enter" || e.key === " ") mf(e); }; }
        var ak = el.querySelector(".alk"); if (ak) ak.onclick = function () { var n = 0; (function dene() { var w = null; try { w = window.parent.pyAlarm; } catch (e) {} if (w) w.ac(V); else if (++n < 12) setTimeout(dene, 400); })(); };
        var cb = document.getElementById("grTk"); if (cb) cb.onchange = function () { acik = cb.checked; try { localStorage.setItem("py_gr_tahmin", acik ? "1" : "0"); } catch (e) {} ciz(); };
      }
 ciz();
      /* canlı nokta: açılışta ve 3 dakikada bir okunur; 90 dakikadan eskiyse canlı denmez */
      if (HES) { var FX = function (r) { var e = num(r[7]), j = num(r[8]), b = num(r[9]); return e > 0 && j > 0 && b > 0 ? Math.pow(e, -.654) * Math.pow(j, .136) * Math.pow(b, -.119) : null; };
        /* New York saatini UTC'ye çevirir (yaz saati dahil) */
        var ny = function (z) { var t = Date.parse(z.replace(" ", "T") + "Z"), f = function (q) { return new Date(q).toLocaleString("sv-SE", { timeZone: "America/New_York" }).slice(0, 16); }; return f(t + 144e5) === z.slice(0, 16) ? t + 144e5 : t + 18e6; };
        var hes = function () { if (document.hidden) return; Promise.all([getir("sheet=Gece"), V === "dxy" ? getir("sheet=Nabiz") : ""]).then(function (Q) {
          var L = csv(Q[0]).filter(function (r) { return /^\d{4}-\d\d-\d\d \d\d:\d\d/.test(r[0]); }).map(function (r) { return { z: Date.parse(r[0].slice(0, 16).replace(" ", "T") + ":00Z"), v: V === "dxy" ? FX(r) : num(r[10]) }; }).filter(function (x) { return x.v > 0; }).sort(function (a, b) { return a.z - b.z; }), B = L[L.length - 1], z0, b0;
          if (V === "dxy") { var N = csv(Q[1]).filter(function (r) { return r[0] === "DXY"; })[0]; if (N) { z0 = ny(N[2]); b0 = N.slice(3).map(num).filter(function (x) { return x > 50; }).pop(); var gN = N[2].slice(0, 10); if (b0 && N[2].slice(11, 16) >= "15:30") P.forEach(function (p) { if (p.d === gN) p.v = b0; }); } }
          else { z0 = ny(P[n0 - 1].d + " 15:45:00"); b0 = P[n0 - 1].v; }
          var A = L.filter(function (x) { return x.z <= z0 && z0 - x.z < 36e5; }).pop(), y = null;
          if (B && A && b0 && B.z >= A.z && Date.now() - B.z < 54e5) y = { t: Math.min(B.z + 9e5, Date.now()), z: B.z, v: V === "dxy" ? b0 * B.v / A.v : b0 - 5.32 * (B.v / A.v - 1) };
          LV = y; lvYok = !y; ciz(); }).catch(function () { if (!LV || Date.now() - LV.z > 54e5) { LV = null; lvYok = true; ciz(); } }); };
        hes(); setInterval(hes, 18e4); document.addEventListener("visibilitychange", hes); }
      if (GK) { var canli = function () { if (document.hidden) return; getir("sheet=Gece").then(function (t) { var B = null; csv(t).forEach(function (r) { var z = /^\d{4}-\d\d-\d\d \d\d:\d\d/.test(r[0]) ? Date.parse(r[0].slice(0, 16).replace(" ", "T") + ":00Z") : 0, v = parseFloat(r[GK]); if (z && v > 0 && (!B || z > B.z)) B = { z: z, v: v }; });
          if (B && C.gram) { var k = C.kur(bgn); B.v = k ? B.v * k / 31.1035 : 0; } var y = B && B.v > 0 && Date.now() - B.z < 54e5 ? { t: Math.min(B.z + 9e5, Date.now()), v: B.v, z: B.z } : null;
          if (y && LV && y.z === LV.z && y.v === LV.v) return; if (!y && !LV && lvYok) return; LV = y; lvYok = !y; ciz(); }).catch(function () { if (LV && Date.now() - LV.z > 54e5) { LV = null; lvYok = true; ciz(); } }); };
        canli(); setInterval(canli, 18e4); document.addEventListener("visibilitychange", canli); }
      /* balinadan gelindiyse sayfa bu grafiğe iner; ziyaretçi kaydırırsa karışılmaz */
      if (gel) try { var PW = window.parent, dur = false; ["wheel", "touchmove", "keydown"].forEach(function (q) { PW.addEventListener(q, function () { dur = true; }, { passive: true }); window.addEventListener(q, function () { dur = true; }, { passive: true }); });
        [100, 1500, 3500, 6000].forEach(function (q) { setTimeout(function () { try { var f = window.frameElement; if (dur || !f) return; var y = f.getBoundingClientRect().top + el.getBoundingClientRect().top - 70; if (Math.abs(y) > 25) PW.scrollTo({ top: PW.scrollY + y, behavior: AZ ? "auto" : "smooth" }); } catch (e) {} }, q); }); } catch (e) {}
      if (V === "btc") getir("sheet=MaxPain").then(function (t) { var L = csv(t).filter(function (r) { return r[0] === V && /^\d{4}-\d{2}-\d{2}$/.test(r[1]) && num(r[2]) > 0 && Date.now() < Date.parse(r[1] + "T08:00:00Z") && new Date(Date.parse(r[1] + "T08:00:00Z") + 6048e5).getUTCMonth() !== new Date(r[1] + "T08:00:00Z").getUTCMonth(); /* 31 Aralık (kullanıcı): yalnız ayın son cuması */ }).sort(function (a, b) { return a[1] < b[1] ? -1 : 1; }); if (L[0]) { MP = { d: L[0][1], v: num(L[0][2]), g: L[0][3], k: String(L[0][4] || "basın").replace(/[<>&"]/g, "") }; ciz(); } }).catch(function () {});
      // v6: erken uyarı çanları (Nasdaq, S&P 500, Bitcoin ve hisseler). Yalnızca sonuç okunur.
      var UYARI = false; if (UYARI && (V === "ndx" || V === "spx" || V === "btc" || (C.hisse && C.hisse !== "IEF"))) getir("sheet=Alarmlar").then(function (t) {
        AL = csv(t).filter(function (r) { return /^\d{4}-\d{2}-\d{2}$/.test(r[0]) && (r[1] === "dusus" || r[1] === "cikis"); }); if (AL.length) ciz();
      }).catch(function () {});
    })
    .catch(function () { el.innerHTML = '<div class="g"><h3><span aria-hidden="true" style="display:inline-flex;align-items:center;justify-content:center;width:1.45em;height:1.45em;border-radius:.38em;background:rgba(197,160,89,.18);box-shadow:inset 0 0 0 1px rgba(197,160,89,.6);vertical-align:-.35em"><svg viewBox="0 0 24 24" class="pf-ikon" style="width:1.08em;height:1.08em;display:block;fill:none;stroke:#d9a93f;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round"><path d="M4 3.5V20h16.5"/><path d="M7.5 15.5l4-5 3.2 3 5-7"/></svg></span> ' + C.ad + '</h3><div class="alt">Grafik şu an yüklenemedi.</div></div>'; });
})();
/* 24 Aralık: altın, gram altın ve gümüşte alta Fed faizi–enflasyon farkı kutusu eklenir (reel-grafik.js) */
(function () { var c = document.currentScript, v = c && (c.getAttribute("data-v") || "").toLowerCase(), b = c && c.getAttribute("data-bolum"), g = document.getElementById("gr"); if (b === "tek" || !/^(gold|gram|silver|ndx|btc|spx)$/.test(v) || (/^(ndx|btc|spx)$/.test(v) && b !== "reel")) return; if (!g) { g = document.createElement("div"); c.parentNode.insertBefore(g, c); } var d = document.createElement("div"), s = document.createElement("script"); d.id = "gr2"; d.setAttribute("data-v", v); if (b === "reel") { var sf = document.createElement("style"); sf.textContent = "#gr2{margin-top:0!important}"; document.head.appendChild(sf); } g.parentNode.insertBefore(d, g.nextSibling); s.src = "https://piyasayorum.github.io/pano/araclar/reel-grafik.js?t=" + Math.floor(Date.now() / 6e5); document.body.appendChild(s); })();
/* 25 Aralık: dolar endeksi, ABD tahvilleri, petrol ve gümüş sayfalarında alta üç senaryo eklenir (dolar-tahvil.js) */
(function () { var c = document.currentScript, v = c && (c.getAttribute("data-v") || "").toLowerCase(), b3 = c && c.getAttribute("data-bolum"), g = document.getElementById(b3 === "reel" ? "gr2" : "gr"); if (!/^(dxy|us10y|oil|silver)$/.test(v) || (b3 && !(b3 === "reel" && v === "silver")) || !g) return; /* 26 Aralık: gümüş, altın gibi iki kutuya ayrıldı; ikinci kutuda önce üç senaryo, sonra faiz farkı */ var d = document.createElement("div"), s = document.createElement("script"); d.id = "gr3"; d.setAttribute("data-v", v); if (b3 === "reel") { d.style.marginTop = 0; d.style.marginBottom = "14px"; } g.parentNode.insertBefore(d, b3 === "reel" ? g : g.nextSibling); s.src = "https://piyasayorum.github.io/pano/araclar/dolar-tahvil.js?t=" + Math.floor(Date.now() / 6e5); document.body.appendChild(s); })();
/* v5: Hostinger bölümü grafiğin boyuna göre uzasın (pano ile aynı yöntem; yazılar üst üste binmesin) */
(function () {
  function sigdir() {
    try {
      const P = window.parent; if (!P || P === window) return;
      const f = window.frameElement || [...P.document.querySelectorAll("iframe")].find(x => x.contentWindow === window); if (!f) return; // v382
      const gcs = x => P.getComputedStyle(x);
      const e = f.closest(".layout-element"), bl = e && e.parentElement; if (!bl || gcs(bl).display !== "grid") return;
      if (bl.dataset.pyW !== String(P.innerWidth)) { bl.dataset.pyW = String(P.innerWidth); bl.style.gridTemplateRows = ""; bl.dataset.pyRows = gcs(bl).gridTemplateRows; bl.dataset.pyHam = bl.style.getPropertyValue("--grid-template-rows") || ""; bl.dataset.pyEk = "{}"; }
      const kok = bl.dataset.pyRows.split(" ").map(parseFloat); if (!kok.length || kok.some(isNaN)) return;
      const gr = gcs(e).gridRow.split("/").map(x => parseInt(x)); const bas = gr[0] - 1, son = (isNaN(gr[1]) ? gr[0] + 1 : gr[1]) - 1;
      if (!(bas >= 0) || son <= bas || son > kok.length) return;
      [e, f.parentElement].forEach(x => { if (x && x !== bl) { x.style.height = "auto"; x.style.minHeight = "0"; } });
      // v385: aynı bölümde birden çok çerçeve olabilir — her çerçeve kendi ihtiyacını ortak listeye yazar, satırlar hepsine göre birlikte hesaplanır (titreme olmasın)
      const h = f.getBoundingClientRect().height, var_ = kok.slice(bas, son).reduce((t, v) => t + v, 0);
      const id = (f.parentElement && f.parentElement.id) || "f" + bas;
      let ek = {}; try { ek = JSON.parse(bl.dataset.pyEk || "{}"); } catch (x) {}
      const d0 = h > var_ + 2 ? Math.round(h - var_) : 0;
      if (!ek[id] || ek[id][0] !== son - 1 || Math.abs(ek[id][1] - d0) > 2) { ek[id] = [son - 1, d0]; bl.dataset.pyEk = JSON.stringify(ek); }
      const yeni = kok.slice(), satirEk = {};
      Object.values(ek).forEach(([r, dd]) => { satirEk[r] = Math.max(satirEk[r] || 0, dd); });
      let top = 0; Object.keys(satirEk).forEach(r => { yeni[r] += satirEk[r]; top += satirEk[r]; });
      const L = yeni.length - 1; if (top > 0 && !(L in satirEk) && /fr/.test(bl.dataset.pyHam || "")) yeni[L] = Math.max(16, kok[L] - top);
      const css = yeni.map(v => bl.dataset.pyEsnek ? "minmax(" + v.toFixed(1) + "px, auto)" : v.toFixed(1) + "px").join(" "); /* 26 Aralık: hazir.js "pyEsnek" der ise satır, açılan yorumla uzayabilir */
      if (bl.style.gridTemplateRows !== css) bl.style.gridTemplateRows = css;
    } catch (e) {}
  }
  setInterval(sigdir, 800);
})();
