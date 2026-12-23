/* PiyasaYorum Getiri Eğrisi kartı v1 — ABD 10 yıllık ile 2 yıllık faiz farkı.
   Kullanım (Hostinger kutusu): <div id="eg"></div><script src="https://piyasayorum.github.io/pano/araclar/egri.js"></script>
   Veri: Google tablosundaki "Egri" sekmesi (ABD Hazinesi günlük getiri eğrisi; Google kodu her gün kendiliğinden günceller).
   Yorum cümleleri veriden otomatik üretilir; elle bir şey yazmak gerekmez. */
(function () {
  var SHEET = "1NNWuWoloRnfT0Cb15yoi-6WQwolKv03jHlMxRFu1UnY";
  var sc = document.currentScript;
  var el = document.getElementById("eg") || (function () { var d = document.createElement("div"); d.id = "eg"; sc.parentNode.insertBefore(d, sc); return d; })();
  try { var cs = document.createElement("meta"); cs.name = "color-scheme"; cs.content = "dark"; document.head.appendChild(cs); var tm = function (t) { document.documentElement.style.colorScheme = t === "acik" ? "light" : "dark"; cs.content = t === "acik" ? "light" : "dark"; document.documentElement.classList.toggle("acik", t === "acik"); }; tm(localStorage.getItem("py_tema")); window.addEventListener("message", function (e) { if (e.data && e.data.pyTema) tm(e.data.pyTema); }); } catch (e) {}

  var css = document.createElement("style");
  css.textContent = 'html,body{margin:0;background:transparent;font-family:"Karla",system-ui,-apple-system,"Segoe UI",sans-serif;color:#e2e8f0}' +
    '.c{background:#111827;border:1px solid #263042;border-radius:16px;padding:18px;margin-bottom:16px}.c.g{border-color:#c5a059}' +
    '.c h3{margin:0 0 6px;font-size:19px;color:#c5a059}.c p{margin:0 0 8px;font-size:15px;line-height:1.65;color:#cbd5e1}.c p:last-child{margin-bottom:0}' +
    '.alt{font-size:12.5px;color:#94a3b8;margin-bottom:12px}' +
    '.ust{display:grid;grid-template-columns:auto 1fr;gap:18px;align-items:center}@media(max-width:640px){.ust{grid-template-columns:1fr}}' +
    '.buyuk{font-size:44px;font-weight:800;line-height:1;color:#f8fafc;white-space:nowrap}.buyuk small{font-size:16px;color:#94a3b8;font-weight:600;margin-left:4px}' +
    '.etk{display:inline-block;margin-top:8px;padding:3px 10px;border-radius:999px;font-size:12.5px;font-weight:700}' +
    '.etk.dar{background:rgba(250,204,21,.15);color:#fde68a}.etk.ters{background:rgba(239,68,68,.15);color:#fca5a5}.etk.dik{background:rgba(34,197,94,.15);color:#86efac}' +
    '.cips{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}@media(max-width:640px){.cips{grid-template-columns:repeat(2,1fr)}}' +
    '.cip{background:#0b1220;border:1px solid #263042;border-radius:12px;padding:9px 11px}.cip span{display:block;font-size:11.5px;color:#94a3b8}.cip b{font-size:17px;color:#f1f5f9}' +
    '.grf{margin:14px 0 4px}.grf svg{width:100%;height:auto;display:block}' +
    '.yorum{border-left:3px solid #c5a059;padding:4px 0 4px 12px;margin-top:12px}' +
    '.not{font-size:12px;color:#64748b;margin-top:10px}' +
    'html.acik .c{background:#fff;border-color:#e2e8f0}html.acik .c p,html.acik body{color:#334155}html.acik .buyuk,html.acik .cip b{color:#0f172a}html.acik .cip{background:#f8fafc;border-color:#e2e8f0}';
  document.head.appendChild(css);

  var AY = ["Oca", "Şub", "Mar", "Nis", "May", "Haz", "Tem", "Ağu", "Eyl", "Eki", "Kas", "Ara"];
  var AYU = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];
  function tr(n, d) { return Number(n).toLocaleString("tr-TR", { minimumFractionDigits: d, maximumFractionDigits: d }); }
  function bp(n) { return (n > 0 ? "+" : n < 0 ? "−" : "") + Math.abs(Math.round(n)) + " bp"; }
  function tarih(s) { var p = s.split("-"); return +p[2] + " " + AYU[+p[1] - 1]; }

  el.innerHTML = '<div class="c g"><h3><span aria-hidden="true" style="display:inline-flex;align-items:center;justify-content:center;width:1.45em;height:1.45em;border-radius:.38em;background:rgba(197,160,89,.18);box-shadow:inset 0 0 0 1px rgba(197,160,89,.6);vertical-align:-.35em"><svg viewBox="0 0 24 24" class="pf-ikon" style="width:1.08em;height:1.08em;display:block;fill:none;stroke:#d9a93f;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round"><path d="M4 3.5V20h16.5"/><path d="M7.5 15.5l4-5 3.2 3 5-7"/></svg></span> Getiri Eğrisi: 10 yıllık − 2 yıllık</h3><p>Yükleniyor…</p></div>';

  fetch("https://docs.google.com/spreadsheets/d/" + SHEET + "/gviz/tq?tqx=out:csv&headers=1&sheet=Egri&_=" + Date.now())
    .then(function (r) { return r.text(); })
    .then(function (t) {
      var R = t.trim().split("\n").slice(1).map(function (l) { var x = l.replace(/"/g, "").split(","); return { d: x[0], y2: +x[1], y10: +x[2], a3: x[3] === "" ? null : +x[3], f: +x[4], f3: x[5] === "" ? null : +x[5] }; })
        .filter(function (r) { return /^\d{4}-\d{2}-\d{2}$/.test(r.d) && isFinite(r.f); });
      if (R.length < 10) throw new Error("veri yok");
      var son = R[R.length - 1], yil = son.d.slice(0, 4);
      var Y = R.filter(function (r) { return r.d >= yil + "-01-01"; }); if (Y.length < 10) Y = R;
      var ilk = Y[0], mn = Y[0], mx = Y[0];
      Y.forEach(function (r) { if (r.f < mn.f) mn = r; if (r.f > mx.f) mx = r; });
      var ay1 = R[Math.max(0, R.length - 22)];
      var d2 = (son.y2 - ilk.y2) * 100, d10 = (son.y10 - ilk.y10) * 100;

      // Durum etiketi
      var etk, cls;
      if (son.f < 0) { etk = "TERS DÖNDÜ"; cls = "ters"; }
      else if (son.f < 25) { etk = son.f - ay1.f <= 0 ? "DARALIYOR · tersine dönmeye yakın" : "DAR · hafif açılıyor"; cls = "dar"; }
      else if (son.f >= 50) { etk = "DİK"; cls = "dik"; }
      else { etk = son.f - ay1.f < 0 ? "DARALIYOR" : "AÇILIYOR"; cls = son.f - ay1.f < 0 ? "dar" : "dik"; }

      // Otomatik yorum
      var c1 = "Fark yılbaşında " + bp(ilk.f) + " idi; bugün " + bp(son.f) + ". " +
        (mn.f === son.f ? "Bu, yılın en düşük seviyesi." : "Yılın en düşüğü " + tarih(mn.d) + "'de " + bp(mn.f) + " oldu.");
      var kim = Math.abs(d2) > Math.abs(d10) ? "kısa vade" : "uzun vade";
      var c2 = "Yılbaşından bu yana 2 yıllık faiz " + bp(d2) + ", 10 yıllık " + bp(d10) + " değişti. Eğriyi asıl hareket ettiren " + kim + ": " +
        (kim === "kısa vade" ? (d2 > 0 ? "2 yıllık faiz Fed'in faiz artırımı beklentisini yansıtır; daralma büyüme korkusundan çok \"Fed uzun süre sıkı kalacak\" beklentisinden geliyor." : "2 yıllık faiz düşüyor; piyasa Fed'den gevşeme bekliyor.")
          : (d10 < 0 ? "uzun vadeli faizin düşmesi daha çok büyüme ve enflasyon beklentisinin zayıfladığına işaret eder." : "uzun vadeli faizin yükselmesi enflasyon ve borçlanma kaygısına işaret eder."));
      var c3 = son.f3 === null ? "" : "10 yıllık − 3 aylık farkı " + bp(son.f3) + ". New York Fed'in resesyon modeli bu farka bakar; " +
        (son.f3 >= 0 ? "pozitif olduğu sürece klasik resesyon sinyali yok." : "negatife geçmesi tarihsel olarak resesyonun habercisi olmuştur.");
      var c4 = son.f < 0 ? "Eğri ters döndü: kısa vadeli faiz uzun vadeliden yüksek. Tarihte bu durum çoğu zaman 6–18 ay içinde resesyondan önce görüldü, ama 2022–2024'teki uzun ters dönüş resesyonsuz geçti." :
        son.f < 25 ? "İzlenecek soru: fark sıfırın altına geçecek mi? Beklentiden yüksek bir enflasyon verisi Fed'in artırım beklentisini güçlendirir ve eğriyi tersine dönme sınırına itebilir." :
        "Eğri pozitif ve rahat; piyasa ileride faiz indirimi ve büyüme bekliyor.";

      // Grafik (SVG)
      var W = 900, H = 230, pl = 44, pr = 16, pt = 16, pb = 30;
      var vmin = Math.min(0, mn.f) - 5, vmax = Math.max(mx.f, 20) + 8;
      var xs = function (i) { return pl + i * (W - pl - pr) / Math.max(1, Y.length - 1); };
      var ys = function (v) { return pt + (vmax - v) * (H - pt - pb) / (vmax - vmin); };
      var path = Y.map(function (r, i) { return (i ? "L" : "M") + xs(i).toFixed(1) + " " + ys(r.f).toFixed(1); }).join("");
      var alan = path + "L" + xs(Y.length - 1).toFixed(1) + " " + ys(Math.max(0, vmin)).toFixed(1) + "L" + xs(0).toFixed(1) + " " + ys(Math.max(0, vmin)).toFixed(1) + "Z";
      var grid = "", adim = vmax - vmin > 60 ? 20 : 10;
      for (var g = Math.ceil(vmin / adim) * adim; g <= vmax; g += adim) grid += '<line x1="' + pl + '" x2="' + (W - pr) + '" y1="' + ys(g) + '" y2="' + ys(g) + '" stroke="' + (g === 0 ? "#ef4444" : "#1f2a3c") + '" stroke-width="' + (g === 0 ? 1.4 : 1) + '"' + (g === 0 ? ' stroke-dasharray="5 4"' : "") + '/><text x="' + (pl - 6) + '" y="' + (ys(g) + 4) + '" text-anchor="end" font-size="11" fill="#64748b">' + g + '</text>';
      var ayEt = "", sonAy = "";
      Y.forEach(function (r, i) { var a = r.d.slice(5, 7); if (a !== sonAy) { sonAy = a; ayEt += '<text x="' + xs(i) + '" y="' + (H - 10) + '" font-size="11" fill="#64748b">' + AY[+a - 1] + '</text>'; } });
      var nok = function (r, etiket, yukari) { var i = Y.indexOf(r); return '<circle cx="' + xs(i) + '" cy="' + ys(r.f) + '" r="4" fill="#c5a059"/><text x="' + Math.min(Math.max(xs(i), pl + 30), W - pr - 30) + '" y="' + (ys(r.f) + (yukari ? -9 : 17)) + '" text-anchor="middle" font-size="11.5" font-weight="700" fill="#e2e8f0">' + etiket + '</text>'; };
      var svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="ABD 10 yıllık eksi 2 yıllık faiz farkı, baz puan">' +
        '<defs><linearGradient id="egG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c5a059" stop-opacity=".28"/><stop offset="1" stop-color="#c5a059" stop-opacity="0"/></linearGradient></defs>' +
        grid + ayEt + '<path d="' + alan + '" fill="url(#egG)"/><path d="' + path + '" fill="none" stroke="#c5a059" stroke-width="2.2" stroke-linejoin="round"/>' +
        nok(ilk, "Yılbaşı " + bp(ilk.f), true) + (mn !== son ? nok(mn, "Dip " + bp(mn.f), false) : "") + nok(son, "Bugün " + bp(son.f), true) +
        '<text x="' + (pl + 8) + '" y="' + (ys(0) + 14) + '" font-size="11" fill="#fca5a5">0 çizgisinin altı = ters eğri</text></svg>';

      el.innerHTML = '<div class="c g">' +
        '<h3><span aria-hidden="true" style="display:inline-flex;align-items:center;justify-content:center;width:1.45em;height:1.45em;border-radius:.38em;background:rgba(197,160,89,.18);box-shadow:inset 0 0 0 1px rgba(197,160,89,.6);vertical-align:-.35em"><svg viewBox="0 0 24 24" class="pf-ikon" style="width:1.08em;height:1.08em;display:block;fill:none;stroke:#d9a93f;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round"><path d="M4 3.5V20h16.5"/><path d="M7.5 15.5l4-5 3.2 3 5-7"/></svg></span> Getiri Eğrisi: 10 yıllık − 2 yıllık</h3><div class="alt">ABD Hazinesi verisi · son veri ' + tarih(son.d) + ' · her gün kendiliğinden güncellenir · büyütmek için grafiğe tıklayın</div>' +
        '<div class="ust"><div><div class="buyuk">' + bp(son.f).replace(" bp", "") + '<small>baz puan</small></div><span class="etk ' + cls + '">' + etk + '</span></div>' +
        '<div class="cips"><div class="cip"><span>10 yıllık</span><b>%' + tr(son.y10, 2) + '</b></div><div class="cip"><span>2 yıllık</span><b>%' + tr(son.y2, 2) + '</b></div>' +
        '<div class="cip"><span>3 aylık</span><b>' + (son.a3 === null ? "—" : "%" + tr(son.a3, 2)) + '</b></div><div class="cip"><span>10Y − 3 ay</span><b>' + (son.f3 === null ? "—" : bp(son.f3)) + '</b></div></div></div>' +
        '<div class="grf">' + svg + '</div>' +
        '<div class="yorum"><p>' + c1 + '</p><p>' + c2 + '</p>' + (c3 ? '<p>' + c3 + '</p>' : "") + '<p>' + c4 + '</p></div>' +
        '<div class="not">1 baz puan (bp) = 0,01 puan. Eğri, kısa ve uzun vadeli faizlerin farkıdır: pozitifse uzun vade daha çok kazandırır (normal), negatifse "ters eğri" denir. Yorumlar veriden otomatik üretilir; yatırım tavsiyesi değildir.</div>' +
        '</div>';
    })
    .catch(function () { el.innerHTML = '<div class="c"><h3><span aria-hidden="true" style="display:inline-flex;align-items:center;justify-content:center;width:1.45em;height:1.45em;border-radius:.38em;background:rgba(197,160,89,.18);box-shadow:inset 0 0 0 1px rgba(197,160,89,.6);vertical-align:-.35em"><svg viewBox="0 0 24 24" class="pf-ikon" style="width:1.08em;height:1.08em;display:block;fill:none;stroke:#d9a93f;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round"><path d="M4 3.5V20h16.5"/><path d="M7.5 15.5l4-5 3.2 3 5-7"/></svg></span> Getiri Eğrisi</h3><p>Veri şu an yüklenemedi, biraz sonra tekrar deneyin.</p></div>'; });
})();
