/* PiyasaYorum özet parçası v3 — Hostinger kutusuna konan kısa koddan çağrılır.
   İçerik ozet.json'dan gelir; görünüm bu dosyadan yönetilir (Hostinger'da kod değiştirmeye gerek kalmaz).
   Kullanım: <div id="o"></div><script src="https://piyasayorum.github.io/pano/araclar/ozet.js" data-v="spx" data-b="seviye"></script>
   data-b: seviye | sss (tüm sorular, açılır) | ne_olur | ne_kadar | nedir */
(function () {
  var sc = document.currentScript, V = sc.getAttribute("data-v") || "ndx", B = sc.getAttribute("data-b") || "seviye";
  var el = document.getElementById("o") || (function () { var d = document.createElement("div"); d.id = "o"; sc.parentNode.insertBefore(d, sc); return d; })();
  try { var cs = document.createElement("meta"); cs.name = "color-scheme"; cs.content = "dark"; document.head.appendChild(cs); document.documentElement.style.colorScheme = "dark"; var tm = function (t) { document.documentElement.style.colorScheme = t === "acik" ? "light" : "dark"; cs.content = t === "acik" ? "light" : "dark"; }; try { tm(localStorage.getItem("py_tema")); } catch (e) {} window.addEventListener("message", function (e) { if (e.data && e.data.pyTema) tm(e.data.pyTema); }); } catch (e) {} // v4: renk şeması sitenin temasıyla aynı (kutunun arkası beyaz/siyah bant olmasın)
  var css = document.createElement("style");
  css.textContent = 'html,body{margin:0;background:transparent;font-family:"Karla",system-ui,-apple-system,"Segoe UI",sans-serif;color:#e2e8f0}' +
    '.k{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}@media(max-width:700px){.k{grid-template-columns:1fr}}' +
    '.c{background:#111827;border:1px solid #c5a059;border-radius:16px;padding:18px}' +
    '.c h3{margin:0 0 10px;font-size:18px;color:#c5a059}.c h3 small{font-size:14px;font-weight:600;color:#cbd5e1}' +
    '.dv{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;margin:0 0 16px;padding:13px 16px;border-radius:14px;background:rgba(63,158,163,.16);border:1px solid rgba(63,158,163,.8)}.dv span{font-size:15.5px;font-weight:700;color:light-dark(#0f172a,#f1f5f9)}.dv small{display:block;margin-top:2px;font-size:13px;font-weight:500;color:light-dark(#334155,#cbd5e1)}.dv .dg{display:flex;flex-wrap:wrap;gap:8px}.dv button{font:inherit;font-size:14px;font-weight:700;padding:9px 14px;border-radius:99px;border:1px solid rgba(63,158,163,.8);background:rgba(63,158,163,.32);color:light-dark(#0b3f42,#e8f7f6);cursor:pointer}' +
    '.c .s{display:flex;gap:10px;margin-bottom:10px}' +
    '.c .s div{flex:1;background:#0b1222;border-radius:10px;padding:8px 10px;font-size:12px;color:#94a3b8}' +
    '.c .s b{display:block;font-size:17px;color:#f8fafc;margin-top:2px}' +
    '.c p{margin:0;font-size:14px;line-height:1.55;color:#cbd5e1}' +
    '.bkw{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:8px;background:#0b1222;border-radius:10px;padding:8px 12px}' +
    '.c .bk{font-size:20px;font-weight:800;color:#fde68a}' +
    '.bkw .ik{font-size:40px;line-height:1}' +
    '.t{font-size:15px;line-height:1.6;margin:0;color:#f1f5f9}.g{font-size:11px;color:#94a3b8;margin-top:8px}' +
    '.ss-ust{font-size:13px;letter-spacing:2px;color:#c5a059;margin:0 0 6px}.ss-bas{font-family:Georgia,serif;font-size:34px;color:#f8fafc;margin:0 0 16px;font-weight:400}' +
    '.ss details{background:#111827;border:1px solid #263042;border-radius:14px;margin-bottom:10px;padding:0 18px}.ss details[open]{border-color:#c5a059}' +
    '.ss summary{cursor:pointer;list-style:none;padding:16px 0;font-size:17px;font-weight:700;color:#f1f5f9;display:flex;justify-content:space-between;gap:12px}.ss summary::-webkit-details-marker{display:none}' +
    '.ss summary:after{content:"+";color:#c5a059;font-size:22px;line-height:1}.ss details[open] summary:after{content:"−"}' +
    '.ss details p{margin:0 0 16px;font-size:15px;line-height:1.65;color:#cbd5e1}';
  document.head.appendChild(css);
  function boy() { try { var f = window.frameElement; if (!f) return; var h = Math.ceil(el.getBoundingClientRect().height) + 6; if (h > 20 && Math.abs(f.offsetHeight - h) > 3) f.style.height = h + "px"; } catch (e) {} }
  function g(t) { var d = document.createElement("div"); d.textContent = t == null ? "" : String(t); return d.innerHTML; }
  function hNot() { /* 28 Aralık: haftalık tahmin süresi pazar 23:59 TSİ'de dolar; hafta içinde "kapandı, önümüzdeki haftaya yaz" denir */
    var t = new Date(Date.now() + 108e5), d = t.getUTCDay(), A = ["Oca", "Şub", "Mar", "Nis", "May", "Haz", "Tem", "Ağu", "Eyl", "Eki", "Kas", "Ara"], p = new Date(Date.UTC(t.getUTCFullYear(), t.getUTCMonth(), t.getUTCDate() + (d === 0 ? 1 : 8 - d))), c = new Date(+p + 4 * 864e5), k = Math.max(0, +p - 108e5 - Date.now()), gun = Math.floor(k / 864e5), sa = Math.floor(k % 864e5 / 36e5), h = p.getUTCDate() + (p.getUTCMonth() !== c.getUTCMonth() ? " " + A[p.getUTCMonth()] : "") + "–" + c.getUTCDate() + " " + A[c.getUTCMonth()];
    return "⏰ " + (d >= 1 && d <= 5 ? "Bu haftanın tahminleri pazar gecesi kapandı. Kaçırdıysan üzülme, önümüzdeki hafta (" + h + ") için şimdiden yazabilirsin. " : "Önümüzdeki hafta: " + h + ". ") + "Kalan süre: <b>" + (gun ? gun + " gün " : "") + sa + " saat</b>."; }
  fetch("https://piyasayorum.github.io/pano/ozet.json?t=" + Math.floor(Date.now() / 300000), { cache: "no-store" })
    .then(function (r) { return r.json(); })
    .then(function (j) {
      var o = j[V]; if (!o) { el.innerHTML = ""; return; }
      var tarih = o.guncelleme ? '<div class="g">Son güncelleme: ' + g(o.guncelleme.split("-").reverse().join(".")) + " · Kişisel öngörümüzdür, <b>yatırım tavsiyesi değildir.</b></div>" : "";
      if (B === "seviye") {
        var bk = o.beklenti || {}, AY = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"], gd = new Date((o.guncelleme || "") + "T12:00:00"), aylikT = "", haftaT = "";
        if (!isNaN(gd)) { /* v5: hangi ayın ve haftanın seviyesi; hafta sonu yazılan, gelecek haftanındır */
          aylikT = " (" + AY[gd.getMonth()] + " " + gd.getFullYear() + ")"; var hg = (gd.getDay() + 6) % 7, p1 = new Date(gd), p2; p1.setDate(gd.getDate() - hg + (hg > 4 ? 7 : 0)); p2 = new Date(p1); p2.setDate(p1.getDate() + 4);
          haftaT = " (" + p1.getDate() + (p1.getMonth() !== p2.getMonth() ? " " + AY[p1.getMonth()] : "") + "–" + p2.getDate() + " " + AY[p2.getMonth()] + " " + p2.getFullYear() + ")"; }
        var davet = V === "ndx" || V === "spx" ? '<div class="dv"><span>🎯 Sen de tahmin yapmak ister misin?<small>' + (V === "spx" ? "S&amp;P 500" : "Nasdaq 100") + ' için önümüzdeki haftanın ya da ay sonunun hedefini yaz, Tahmin Ligi\'nde puan topla.<br>' + hNot() + '</small></span><span class="dg"><button type="button" data-f="1">📅 Haftalık tahminimi yaz →</button><button type="button" data-f="2">🗓️ Ay sonu tahminimi yaz →</button></span></div>' : "";
        el.innerHTML = davet + '<div class="k">' +
          '<div class="c"><h3>Aylık destek ve direnç<small>' + aylikT + '</small></h3><div class="s"><div>Destek<b>' + g(o.aylik.destek) + "</b></div><div>Direnç<b>" + g(o.aylik.direnc) + "</b></div></div><p>" + g(o.aylik.not) + "</p></div>" +
          '<div class="c"><h3>Haftalık destek ve direnç<small>' + haftaT + '</small></h3><div class="s"><div>Destek<b>' + g(o.haftalik.destek) + "</b></div><div>Direnç<b>" + g(o.haftalik.direnc) + "</b></div></div><p>" + g(o.haftalik.not) + "</p></div>" +
          '<div class="c"><h3>Bu hafta beklentimiz<small>' + haftaT + '</small></h3><div class="bkw"><div class="bk">' + g(bk.baslik) + "</div>" + (bk.ikon ? '<span class="ik" title="Piyasa Durumu hava ikonu">' + g(bk.ikon) + "</span>" : "") + "</div><p>" + g(bk.metin) + "</p></div>" +
          "</div>" + tarih;
        el.querySelectorAll(".dv button").forEach(function (b) { b.onclick = function () { /* form, aynı sayfadaki tablo kutusunda açılır */
          var ay = b.getAttribute("data-f") === "2", bul = null, W = window.parent; try { [].some.call(W.document.querySelectorAll(".grid-embed, [data-py-hazir]"), function (e) { var fr = e.querySelector("iframe"), K = [e.shadowRoot, fr && fr !== window.frameElement ? fr.contentDocument : null]; return K.some(function (r) { if (!r) return false; bul = [].filter.call(r.querySelectorAll(".tf-ac"), function (x) { return /ay sonu/i.test(x.textContent) === ay; })[0] || null; if (bul) W.scrollTo({ top: W.scrollY + e.getBoundingClientRect().top - 70, behavior: "smooth" }); return !!bul; }); }); } catch (x) {}
          if (bul) { var y = b.textContent; b.textContent = "Form açılıyor…"; bul.click(); setTimeout(function () { b.textContent = y; }, 6000); } else W.location.href = "/cep#tahmin"; }; });
      } else if (B === "sss") {
        var SORU = o.sorular || {}, ss = o.sss || {};
        var sira = Object.keys(SORU).length ? Object.keys(SORU) : Object.keys(ss);
        el.innerHTML = '<div class="ss"><p class="ss-ust">/ MERAK EDİLENLER</p><h2 class="ss-bas">Sıkça Sorulan Sorular</h2>' +
          sira.filter(function (k) { return ss[k]; }).map(function (k, i) { return "<details" + (i === 0 ? " open" : "") + "><summary>" + g(SORU[k] || k) + "</summary><p>" + g(ss[k]) + "</p></details>"; }).join("") + "</div>" + tarih;
        el.querySelectorAll("details").forEach(function (d) { d.addEventListener("toggle", function () { setTimeout(boy, 30); }); });
      } else {
        el.innerHTML = '<p class="t">' + g((o.sss || {})[B]) + "</p>" + tarih;
      }
      boy();
    }).catch(function () { el.innerHTML = ""; });
  setInterval(boy, 800);
})();
