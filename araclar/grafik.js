/* PiyasaYorum son 1 ay grafiği v1 — günlük kapanışlar, önemli tepe/dipler ve olaylar işaretli.
   Kullanım (Hostinger kutusu): <div id="gr"></div><script src="https://piyasayorum.github.io/pano/araclar/grafik.js" data-v="ndx"></script>
   Veri: Google tablosu "Fiyatlar" sekmesi (fon fiyatı) → haftalık tablodaki "Başlangıç" ile endeks puanına çevrilir.
   Olaylar: araclar/olaylar.json (elle güncellenir). */
(function () {
  var SHEET = "1NNWuWoloRnfT0Cb15yoi-6WQwolKv03jHlMxRFu1UnY";
  var CFG = { ndx: { col: 0, ad: "Nasdaq 100", fon: "QQQ" }, spx: { col: 7, ad: "S&P 500", fon: "SPY" } };
  var sc = document.currentScript, V = (sc.getAttribute("data-v") || "ndx").toLowerCase(), C = CFG[V] || CFG.ndx;
  var GUN = +(sc.getAttribute("data-gun") || 23);
  var el = document.getElementById("gr") || (function () { var d = document.createElement("div"); d.id = "gr"; sc.parentNode.insertBefore(d, sc); return d; })();
  try { var cs = document.createElement("meta"); cs.name = "color-scheme"; cs.content = "dark"; document.head.appendChild(cs); var tm = function (t) { document.documentElement.classList.toggle("acik", t === "acik"); cs.content = t === "acik" ? "light" : "dark"; }; tm(localStorage.getItem("py_tema")); window.addEventListener("message", function (e) { if (e.data && e.data.pyTema) tm(e.data.pyTema); }); } catch (e) {}
  var css = document.createElement("style");
  css.textContent = 'html,body{margin:0;background:transparent;font-family:"Karla",system-ui,-apple-system,"Segoe UI",sans-serif;color:#e2e8f0}' +
    '.g{background:#111827;border:1px solid #263042;border-radius:16px;padding:14px 14px 10px}.g h3{margin:0;font-size:17px;color:#c5a059}.g .alt{font-size:12px;color:#94a3b8;margin:2px 0 8px}' +
    '.g svg{width:100%;height:auto;display:block}.ol{list-style:none;margin:8px 0 0;padding:0;display:grid;gap:3px;font-size:12.5px;color:#cbd5e1}.ol b{color:#fde68a;margin-right:4px}' +
    '.ozet{display:flex;flex-wrap:wrap;gap:6px 14px;font-size:12.5px;color:#cbd5e1;margin-top:6px}.ozet b{color:#f8fafc}.not{font-size:11px;color:#64748b;margin-top:6px}' +
    'html.acik .g{background:#fff;border-color:#e2e8f0}html.acik .ol,html.acik .ozet{color:#334155}html.acik .ozet b{color:#0f172a}';
  document.head.appendChild(css);
  var AY = ["Oca", "Şub", "Mar", "Nis", "May", "Haz", "Tem", "Ağu", "Eyl", "Eki", "Kas", "Ara"];
  function num(s) { var v = parseFloat(String(s == null ? "" : s).replace(/\./g, function (m, i, t) { return /,/.test(t) ? "" : "."; }).replace(",", ".")); return isFinite(v) ? v : null; }
  function csv(t) { return t.trim().split("\n").map(function (l) { var a = [], m, re = /"([^"]*)"/g; while ((m = re.exec(l))) a.push(m[1]); return a; }); }
  function tr(v) { return Math.round(v).toLocaleString("tr-TR"); }
  function gun(d) { var p = d.split("-"); return +p[2] + " " + AY[+p[1] - 1]; }
  function getir(q) { return fetch("https://docs.google.com/spreadsheets/d/" + SHEET + "/gviz/tq?tqx=out:csv&headers=0&" + q + "&_=" + Date.now()).then(function (r) { return r.text(); }); }
  el.innerHTML = '<div class="g"><h3>📈 ' + C.ad + ': son 1 ay</h3><div class="alt">Yükleniyor…</div></div>';

  Promise.all([getir("sheet=Fiyatlar"), getir("gid=0"), fetch("https://piyasayorum.github.io/pano/araclar/olaylar.json?_=" + Math.floor(Date.now() / 3e5)).then(function (r) { return r.json(); }).catch(function () { return {}; })])
    .then(function (R) {
      // fon kapanışları (en yeniden eskiye gelir)
      var F = csv(R[0]).map(function (r) { return { d: r[C.col * 3], c: num(r[C.col * 3 + 1]) }; }).filter(function (x) { return /^\d{4}-\d{2}-\d{2}$/.test(x.d) && x.c; });
      F.sort(function (a, b) { return a.d < b.d ? -1 : 1; });
      // endeks çevirisi: haftalık tablodaki en son "Başlangıç" ÷ o haftadan önceki son fon kapanışı
      var H = csv(R[1]), hafta = null, oran = null;
      H.forEach(function (r) { if (/^\d{4}-\d{2}-\d{2}$/.test(r[0])) hafta = r[0]; if (String(r[1]).trim() === C.ad && hafta) { var b = num(r[2]); if (b) { var once = F.filter(function (x) { return x.d < hafta; }); if (once.length) oran = b / once[once.length - 1].c; } } });
      if (!oran) throw new Error("oran yok");
      var P = F.slice(-GUN).map(function (x) { return { d: x.d, v: x.c * oran }; });
      var n = P.length; if (n < 5) throw new Error("veri az");
      // tepe ve dipler: ±3 gün içinde en yüksek/en düşük olanlar + ayın en yükseği/en düşüğü
      var piv = [], i, j;
      var mx = 0, mn = 0; P.forEach(function (p, k) { if (p.v > P[mx].v) mx = k; if (p.v < P[mn].v) mn = k; });
      for (i = 1; i < n - 1; i++) {
        var tepe = true, dip = true;
        for (j = Math.max(0, i - 3); j <= Math.min(n - 1, i + 3); j++) { if (j === i) continue; if (P[j].v >= P[i].v) tepe = false; if (P[j].v <= P[i].v) dip = false; }
        if (tepe) piv.push({ i: i, t: "tepe" }); if (dip) piv.push({ i: i, t: "dip" });
      }
      [[mx, "tepe"], [mn, "dip"]].forEach(function (x) { if (!piv.some(function (p) { return p.i === x[0]; })) piv.push({ i: x[0], t: x[1] }); });
      // en anlamlı 5 noktayı tut (ayın uç noktaları her zaman kalır)
      piv.forEach(function (p) { p.g = Math.abs(P[p.i].v - (p.t === "tepe" ? P[mn].v : P[mx].v)) + (p.i === mx || p.i === mn ? 1e9 : 0); });
      piv.sort(function (a, b) { return b.g - a.g; }); piv = piv.slice(0, 5);
      var W = 760, Hh = 305, pl = 54, pr = 20, pt = 28, pb = 28;
      var lo = P[mn].v, hi = P[mx].v, pad = (hi - lo) * 0.12; lo -= pad; hi += pad;
      var xs = function (k) { return pl + k * (W - pl - pr) / (n - 1); }, ys = function (v) { return pt + (hi - v) * (Hh - pt - pb) / (hi - lo); };
      var g = "", k;
      for (k = 0; k <= 4; k++) { var v = lo + (hi - lo) * k / 4; g += '<line x1="' + pl + '" x2="' + (W - pr) + '" y1="' + ys(v) + '" y2="' + ys(v) + '" stroke="rgba(148,163,184,.14)"/><text x="' + (pl - 6) + '" y="' + (ys(v) + 4) + '" text-anchor="end" font-size="11" fill="#64748b">' + tr(v) + '</text>'; }
      for (k = 0; k < n; k += Math.max(1, Math.round(n / 6))) g += '<text x="' + xs(k) + '" y="' + (Hh - 10) + '" text-anchor="middle" font-size="11" fill="#64748b">' + gun(P[k].d) + '</text>';
      // olaylar
      var O = (R[2] && R[2][V]) || [], liste = [];
      O.forEach(function (o) { var ix = -1; P.forEach(function (p, q) { if (p.d <= o.d) ix = q; }); if (ix < 0 || P[0].d > o.d) return; liste.push({ i: ix, o: o }); });
      liste.forEach(function (x, q) { var X = xs(x.i); g += '<line x1="' + X + '" x2="' + X + '" y1="' + pt + '" y2="' + (Hh - pb) + '" stroke="rgba(197,160,89,.35)" stroke-dasharray="3 4"/><circle cx="' + X + '" cy="' + (pt - 12) + '" r="8" fill="#c5a059"/><text x="' + X + '" y="' + (pt - 8) + '" text-anchor="middle" font-size="10.5" font-weight="800" fill="#111827">' + (q + 1) + '</text>'; });
      var path = P.map(function (p, q) { return (q ? "L" : "M") + xs(q).toFixed(1) + " " + ys(p.v).toFixed(1); }).join("");
      var alan = path + "L" + xs(n - 1) + " " + (Hh - pb) + "L" + xs(0) + " " + (Hh - pb) + "Z";
      g += '<defs><linearGradient id="grG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#38bdf8" stop-opacity=".25"/><stop offset="1" stop-color="#38bdf8" stop-opacity="0"/></linearGradient></defs><path d="' + alan + '" fill="url(#grG)"/><path d="' + path + '" fill="none" stroke="#38bdf8" stroke-width="2.2" stroke-linejoin="round"/>';
      piv.forEach(function (p) { var X = xs(p.i), Y = ys(P[p.i].v), up = p.t === "tepe", renk = up ? "#86efac" : "#fca5a5";
        var tx = Math.min(Math.max(X, pl + 40), W - pr - 40);
        g += '<circle cx="' + X + '" cy="' + Y + '" r="4" fill="' + renk + '"/><text x="' + tx + '" y="' + (up ? Y - 10 : Y + 18) + '" text-anchor="middle" font-size="11" font-weight="700" fill="' + renk + '">' + (up ? "▲ " : "▼ ") + tr(P[p.i].v) + ' · ' + gun(P[p.i].d) + '</text>'; });
      var son = P[n - 1], ilk = P[0], deg = (son.v / ilk.v - 1) * 100;
      g += '<circle cx="' + xs(n - 1) + '" cy="' + ys(son.v) + '" r="4.5" fill="#f8fafc"/>';
      el.innerHTML = '<div class="g"><h3>📈 ' + C.ad + ': son 1 ay</h3><div class="alt">Günlük kapanışlar · ' + gun(ilk.d) + ' – ' + gun(son.d) + ' · ▲ tepe ▼ dip · numaralar önemli olaylar</div>' +
        '<svg viewBox="0 0 ' + W + ' ' + Hh + '" role="img" aria-label="' + C.ad + ' son bir ay grafiği">' + g + '</svg>' +
        '<div class="ozet"><span>Son kapanış: <b>' + tr(son.v) + '</b></span><span>1 ayda: <b style="color:' + (deg >= 0 ? "#86efac" : "#fca5a5") + '">' + (deg >= 0 ? "+%" : "−%") + Math.abs(deg).toFixed(1).replace(".", ",") + '</b></span><span>Ayın zirvesi: <b>' + tr(P[mx].v) + '</b> (' + gun(P[mx].d) + ')</span><span>Ayın dibi: <b>' + tr(P[mn].v) + '</b> (' + gun(P[mn].d) + ')</span></div>' +
        (liste.length ? '<ul class="ol">' + liste.map(function (x, q) { return '<li><b>' + (q + 1) + '</b>' + gun(x.o.d) + ': ' + x.o.t + '</li>'; }).join("") + '</ul>' : "") +
        '<div class="not">Değerler ' + C.fon + ' fonu üzerinden hesaplanır; endeks puanına göre yaklaşıktır.</div></div>';
    })
    .catch(function () { el.innerHTML = '<div class="g"><h3>📈 ' + C.ad + '</h3><div class="alt">Grafik şu an yüklenemedi.</div></div>'; });
})();
