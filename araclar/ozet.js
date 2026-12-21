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
    '.c h3{margin:0 0 10px;font-size:18px;color:#c5a059}' +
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
  fetch("https://piyasayorum.github.io/pano/ozet.json?t=" + Math.floor(Date.now() / 300000), { cache: "no-store" })
    .then(function (r) { return r.json(); })
    .then(function (j) {
      var o = j[V]; if (!o) { el.innerHTML = ""; return; }
      var tarih = o.guncelleme ? '<div class="g">Son güncelleme: ' + g(o.guncelleme.split("-").reverse().join(".")) + "</div>" : "";
      if (B === "seviye") {
        var bk = o.beklenti || {};
        el.innerHTML = '<div class="k">' +
          '<div class="c"><h3>Aylık destek ve direnç</h3><div class="s"><div>Destek<b>' + g(o.aylik.destek) + "</b></div><div>Direnç<b>" + g(o.aylik.direnc) + "</b></div></div><p>" + g(o.aylik.not) + "</p></div>" +
          '<div class="c"><h3>Haftalık destek ve direnç</h3><div class="s"><div>Destek<b>' + g(o.haftalik.destek) + "</b></div><div>Direnç<b>" + g(o.haftalik.direnc) + "</b></div></div><p>" + g(o.haftalik.not) + "</p></div>" +
          '<div class="c"><h3>Bu hafta beklentimiz</h3><div class="bkw"><div class="bk">' + g(bk.baslik) + "</div>" + (bk.ikon ? '<span class="ik" title="Piyasa Durumu hava ikonu">' + g(bk.ikon) + "</span>" : "") + "</div><p>" + g(bk.metin) + "</p></div>" +
          "</div>" + tarih;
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
