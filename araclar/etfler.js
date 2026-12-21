/* PiyasaYorum ETF'ler sayfası v1 — fon kartları + karşılaştırma + son 1 ay değişimi (Hisseler sekmesi).
   Kullanım: <div id="ef"></div><script src="https://piyasayorum.github.io/pano/araclar/etfler.js"></script>
   Yeni bir fon eklemek için FON listesine bir satır eklemek yeterli. */
(function () {
  var SHEET = "1NNWuWoloRnfT0Cb15yoi-6WQwolKv03jHlMxRFu1UnY";
  var sc = document.currentScript;
  var el = document.getElementById("ef") || (function () { var d = document.createElement("div"); d.id = "ef"; sc.parentNode.insertBefore(d, sc); return d; })();
  try { var cs = document.createElement("meta"); cs.name = "color-scheme"; cs.content = "dark"; document.head.appendChild(cs); var tm = function (t) { document.documentElement.classList.toggle("acik", t === "acik"); cs.content = t === "acik" ? "light" : "dark"; }; tm(localStorage.getItem("py_tema")); window.addEventListener("message", function (e) { if (e.data && e.data.pyTema) tm(e.data.pyTema); }); } catch (e) {}
  var FON = [
    { kod: "SMH", ad: "VanEck Semiconductor ETF", url: "/smh-etf-yorum", ozet: "En büyük ve en likit 25 civarı yarı iletken şirketi. Büyük şirket daha ağır: Nvidia ve TSMC fonun yönünü belirler.", bilgi: [["Yıllık masraf", "%0,35"], ["Fon büyüklüğü", "57,1 milyar $"], ["Hisse sayısı", "26 civarı"]], ilk: "Nvidia, TSMC, Broadcom" },
    { kod: "SOXX", ad: "iShares Semiconductor ETF", url: "/soxx-etf-yorum", ozet: "30 yarı iletken şirketi, ağırlık sınırıyla: en büyük 5 şirket en fazla %8, diğerleri %4. Sektörün geneline daha dengeli bakar.", bilgi: [["Yıllık masraf", "%0,33"], ["Fon büyüklüğü", "44,9 milyar $"], ["Hisse sayısı", "30"]], ilk: "AMD, Broadcom, Micron" }
  ];
  var K = [["Yapı", "Büyük şirket daha ağır (Nvidia ~%17)", "Ağırlık sınırlı (en fazla %8)"], ["Hisse sayısı", "26 civarı", "30"], ["Masraf", "%0,35", "%0,33"], ["Yabancı şirket", "Var (TSMC, ASML, SK Hynix)", "Az"], ["Kime uygun?", "Nvidia ve TSMC'nin gücüne inanan", "Sektörün geneline dengeli bakmak isteyen"]];
  var css = document.createElement("style");
  css.textContent = 'html,body{margin:0;background:transparent;font-family:"Karla",system-ui,-apple-system,"Segoe UI",sans-serif;color:#e2e8f0}' +
    '.w{display:grid;gap:16px}.k{display:grid;grid-template-columns:1fr 1fr;gap:16px}@media(max-width:760px){.k{grid-template-columns:1fr}}' +
    '.c{background:#111827;border:1px solid #263042;border-radius:16px;padding:18px;display:flex;flex-direction:column}.c.g{border-color:#c5a059}' +
    '.c h3{margin:0;font-size:22px;color:#c5a059}.c .ad{font-size:13px;color:#94a3b8;margin:2px 0 10px}.c p{margin:0 0 10px;font-size:14.5px;line-height:1.6;color:#cbd5e1}' +
    '.b{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:10px}.b div{background:#0b1220;border:1px solid #263042;border-radius:10px;padding:7px 9px}.b span{display:block;font-size:11px;color:#94a3b8}.b b{font-size:15px;color:#f1f5f9}' +
    '.ay{font-size:14px;color:#cbd5e1;margin-bottom:12px}.ay b{font-size:18px}.ps{color:#86efac}.ng{color:#fca5a5}' +
    '.btn{margin-top:auto;display:inline-block;text-align:center;background:#c5a059;color:#111827;font-weight:800;text-decoration:none;border-radius:999px;padding:9px 16px}' +
    '.t{width:100%;border-collapse:collapse;font-size:14px}.t th{text-align:left;color:#c5a059;padding:8px 6px;border-bottom:1px solid #263042}.t td{padding:8px 6px;border-bottom:1px solid #1e293b;color:#cbd5e1;vertical-align:top}.t td:first-child{color:#94a3b8;white-space:nowrap}' +
    '.not{font-size:12px;color:#64748b}html.acik .c{background:#fff;border-color:#e2e8f0}html.acik .c p,html.acik .t td{color:#334155}html.acik .b div{background:#f8fafc;border-color:#e2e8f0}html.acik .b b{color:#0f172a}';
  document.head.appendChild(css);
  function ciz(deg) {
    el.innerHTML = '<div class="w"><div class="k">' + FON.map(function (f) {
      var d = deg && deg[f.kod];
      return '<div class="c g"><h3>' + f.kod + '</h3><div class="ad">' + f.ad + '</div><p>' + f.ozet + '</p>' +
        '<div class="b">' + f.bilgi.map(function (x) { return '<div><span>' + x[0] + '</span><b>' + x[1] + '</b></div>'; }).join("") + '</div>' +
        '<div class="ay">En büyük hisseler: <b style="font-size:14px">' + f.ilk + '</b></div>' +
        (d ? '<div class="ay">Son 1 ay: <b class="' + (d >= 0 ? "ps" : "ng") + '">' + (d >= 0 ? "+%" : "−%") + Math.abs(d).toFixed(1).replace(".", ",") + '</b></div>' : "") +
        '<a class="btn" href="' + f.url + '" target="_top">' + f.kod + ' yorum ve grafiği →</a></div>';
    }).join("") + '</div>' +
      '<div class="c"><h3 style="font-size:18px;margin-bottom:8px">SMH mi, SOXX mu?</h3><table class="t"><tr><th></th><th>SMH</th><th>SOXX</th></tr>' + K.map(function (r) { return '<tr><td>' + r[0] + '</td><td>' + r[1] + '</td><td>' + r[2] + '</td></tr>'; }).join("") + '</table></div>' +
      '<div class="not">ETF (borsa yatırım fonu): birçok hisseyi tek bir fonda toplayan, hisse gibi alınıp satılan araçtır. Bilgiler genel bilgilendirme amaçlıdır, yatırım tavsiyesi değildir.</div></div>';
  }
  ciz(null);
  fetch("https://docs.google.com/spreadsheets/d/" + SHEET + "/gviz/tq?tqx=out:csv&headers=0&sheet=Hisseler&_=" + Date.now()).then(function (r) { return r.text(); }).then(function (t) {
    var rows = t.trim().split("\n").map(function (l) { var a = [], m, re = /"([^"]*)"/g; while ((m = re.exec(l))) a.push(m[1]); return a; });
    var h = rows[0], deg = {};
    FON.forEach(function (f) { var i = h.indexOf(f.kod); if (i < 0) return; var v = rows.slice(1).map(function (r) { return { d: r[0], c: parseFloat(String(r[i]).replace(",", ".")) }; }).filter(function (x) { return x.c; });
      if (v.length < 2) return; var son = v[0], ref = new Date(son.d + "T12:00:00Z"); ref.setUTCDate(ref.getUTCDate() - 30); var r0 = ref.toISOString().slice(0, 10);
      var eski = v.filter(function (x) { return x.d <= r0; })[0] || v[v.length - 1]; deg[f.kod] = (son.c / eski.c - 1) * 100; });
    ciz(deg);
  }).catch(function () {});
})();
