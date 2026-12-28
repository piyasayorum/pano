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
  css.textContent += '.is{margin-top:16px}.is .ir{display:flex;gap:12px;align-items:flex-start;padding:11px 0;border-top:1px solid #263042}.is .ir svg{flex:none;width:42px;height:51px;overflow:visible}.is .ir>div{flex:1;min-width:0}.is .ir.y svg{animation:isAb 2.8s ease-in-out infinite}@keyframes isAb{0%,100%{opacity:.5;filter:drop-shadow(0 0 1px rgba(255,210,63,.3))}50%{opacity:1;filter:drop-shadow(0 0 10px rgba(255,210,63,.95))}}@media(prefers-reduced-motion:reduce){.is .ir.y svg{animation:none;filter:drop-shadow(0 0 7px rgba(255,210,63,.8))}}' +
    '.is .ir b{display:block;font-size:16px;color:#f8fafc}.is .ir.y b em{color:#ffd23f}.is .ir u{display:flex;gap:8px;align-items:baseline;margin-top:4px;text-decoration:none;font-size:14.5px;line-height:1.45;color:#94a3b8}.is .ir u:before{content:"○";flex:none;width:16px;text-align:center;font-weight:800;color:#64748b}.is .ir u.v{color:#e2e8f0}.is .ir u.v:before{content:"✓";color:#4ade80}.is .ir em{font-style:normal;color:#cbd5e1}.is .ir span{display:block;margin-top:2px;font-size:14.5px;line-height:1.5;color:#cbd5e1}.is .ir small{display:block;margin-top:2px;font-size:13px;color:#94a3b8}' +
    '.is details{border-top:1px solid #263042;padding:10px 0 8px}.is summary{cursor:pointer;min-height:28px;font-size:14.5px;font-weight:700;color:#c5a059}.is details p{margin:8px 0 0}';
  document.head.appendChild(css);
  function boy() { try { var f = window.frameElement; if (!f) return; var h = Math.ceil(el.getBoundingClientRect().height) + 6; if (h > 20 && Math.abs(f.offsetHeight - h) > 3) f.style.height = h + "px"; } catch (e) {} }
  function g(t) { var d = document.createElement("div"); d.textContent = t == null ? "" : String(t); return d.innerHTML; }
  /* 29 Aralık: İkili Sağlama. Hesap Google'da yapılır, buraya yalnız sonuç gelir ("IkiliSaglama" sekmesi, her sabah). Veri gelmezse kutu görünmez */
  function ek(t) { return ["ta", "ta", "ta", "da", "ta", "da", "da", "ta", "de", "de", "da", "ta"][+t.slice(5, 7) - 1]; } /* Ocak'ta … Aralık'ta */
  function ikili() {
    var y = el.querySelector("#is"); if (!y) return; var AY = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"], tr = function (t) { return +t.slice(8) + " " + AY[+t.slice(5, 7) - 1] + " " + t.slice(0, 4); }, TT = /^\d{4}-\d\d-\d\d$/;
    fetch("https://docs.google.com/spreadsheets/d/1NNWuWoloRnfT0Cb15yoi-6WQwolKv03jHlMxRFu1UnY/gviz/tq?tqx=out:csv&headers=1&sheet=IkiliSaglama&_=" + Math.floor(Date.now() / 600000), { credentials: "omit" }).then(function (r) { if (!r.ok) throw 0; return r.text(); }).then(function (t) {
      var L = t.trim().split(/\r?\n/).map(function (x) { return x.replace(/^"|"$/g, "").split('","'); }), r = L[1], o = {}; if (L[0][0] !== "Tarih" || L[0][1] !== "Saglama" || !r || !TT.test(r[0])) return; L[0].forEach(function (b, i) { o[b] = i ? r[i] : r[0]; });
      if (Date.now() - Date.parse(o.Tarih) > 8 * 864e5) return; /* bayat kayıt gösterilmez */
      var S = o.Saglama === "1", D = o.Teyit === "1", dn = o.Donus, son = function (t) { return TT.test(t || "") ? "<small>Son yandığı gün: " + tr(t) + "</small>" : ""; };
      var amp = function (y) { var r = ""; if (y) [-150, -120, -90, -60, -30, 0, 180].forEach(function (a) { var x = Math.cos(a * Math.PI / 180), z = Math.sin(a * Math.PI / 180); r += '<path d="M' + (50 + x * 37).toFixed(1) + " " + (44 + z * 37).toFixed(1) + "L" + (50 + x * 47).toFixed(1) + " " + (44 + z * 47).toFixed(1) + '" stroke="#ffd23f" stroke-width="4" stroke-linecap="round"/>'; });
        return '<svg viewBox="0 0 100 122" aria-hidden="true">' + r + '<path d="M50 14C32 14 20 27 20 44C20 57 28 64 34 72Q38 78 38 84H62Q62 78 66 72C72 64 80 57 80 44C80 27 68 14 50 14Z" fill="' + (y ? "#ffd84d" : "#2b3650") + '" stroke="' + (y ? "#fff0a8" : "#7284a6") + '" stroke-width="2.5"/><path d="M43 84V62L37 48L45 54L50 46L55 54L63 48L57 62V84" fill="none" stroke="' + (y ? "#ff8a00" : "#7284a6") + '" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><rect x="36" y="85" width="28" height="7" rx="3" fill="#a9b4c6"/><rect x="37" y="93" width="26" height="7" rx="3" fill="#8793a8"/><rect x="38" y="101" width="24" height="7" rx="3" fill="#a9b4c6"/><path d="M42 109H58L54 116H46Z" fill="#5c6880"/></svg>'; };
      var st = function (yan, ad, sart, ac, t) { return '<div class="ir' + (yan ? " y" : "") + '">' + amp(yan) + "<div><b>" + ad + ": <em>" + (yan ? "YANIYOR" : "yanmıyor") + "</em></b>" + sart.map(function (q) { return '<u class="' + (q[0] ? "v" : "") + '">' + q[1] + "</u>"; }).join("") + "<span>" + ac + "</span>" + (yan ? "" : son(t)) + "</div></div>"; };
      var bin = function (x) { return String(Math.round(+x)).replace(/\B(?=(\d{3})+$)/g, "."); }, gA = function (t) { return +t.slice(8) + " " + AY[+t.slice(5, 7) - 1]; }, AD = ["", "bir", "iki", "üç", "dört", "beş", "altı"];
      var sv = +o.BitcoinSinir > 0 && +o.BitcoinSon > 0 && +o.NasdaqDip > 0 && TT.test(o.NasdaqDipTarih || "") && TT.test(o.BitcoinDipTarih || ""); /* seviyeler geldiyse rakamlar yazılır */
      var sS = [[o.BitcoinSaglam === "1", o.BitcoinSaglam === "1" ? "Bitcoin sağlam duruyor" : "Bitcoin şu an sağlam değil"].map(function (x, i) { return i && sv ? x + " (en az " + bin(o.BitcoinSinir) + " $ olmalı; son kapanış " + bin(o.BitcoinSon) + " $)" : x; }), [o.Dipte === "1", o.Dipte === "1" ? "Nasdaq yeni dipte" : "Nasdaq yeni dipte değil" + (sv ? " (yaklaşık " + bin(o.NasdaqDip) + " altında kapanmalı" + (+o.NasdaqUzak > 0 ? "; bu, %" + o.NasdaqUzak + " aşağıda" : "") + ")" : "")]], n = +sS[0][0] + +sS[1][0];
      var sA = S ? "İki şart da tamam. Dip yakın olabilir." : sS[1][0] ? "Nasdaq dip yaptı, ama Bitcoin sağlam olmadığı için işaret yanmadı. Nasdaq'ın yeni bir dip daha yapması gerekir." : n ? "Sıradaki şart: Nasdaq'ın yeni bir dip yapması. O gün Bitcoin hâlâ sağlamsa işaret yanar." : "Yanması için Bitcoin'in yeniden sağlamlaşması ve Nasdaq'ın yeni bir dip yapması gerekir.";
      var tS = dn === "0" ? [] : [[dn === "2" || dn === "3", dn === "1" ? "Nasdaq dipten henüz dönmedi" : "Nasdaq dipten döndü"], [dn === "2", dn === "1" ? "Bitcoin'in katılımına dönüş günü bakılacak" : dn === "2" ? "Bitcoin aynı gün katıldı" : "Bitcoin o gün katılmadı"]];
      var tA = D ? "İki şart da tamam. Dönüş güçleniyor olabilir." : { "1": "Nasdaq'ın dönüşü bekleniyor.", "2": "Yalnız dönüş günü yanar; bu dönüşte yandı.", "3": "Bu dönüş teyitsiz kaldı. Yeni bir dönüş beklenir." }[dn] || "Nasdaq'ta yakın zamanda büyük bir düşüş yok.";
      var alt = '<div class="g">' + tr(o.Tarih) + " kapanışına göre · her sabah kendiliğinden yenilenir · <b>yatırım tavsiyesi değildir.</b></div>", N = V === "ndx";
      var DP = String(o.Dipler || "").split(";").map(function (x) { return x.split(":"); }).filter(function (x) { return TT.test(x[0]) && +x[1] > 0; }), yk = DP.filter(function (x) { return x[2] === "1"; }).length, ne = "";
      if (sv) ne = "<details><summary>Sağlama nasıl yanar? Bugünkü örnekle</summary>" +
        "<p><b>1. Bitcoin sağlam olmalı.</b> Yani yakın dönemdeki kendi dibinin en az %10 üstünde kapanmalı. O dip " + gA(o.BitcoinDipTarih) + "'" + ek(o.BitcoinDipTarih) + " " + bin(o.BitcoinDip) + " $ oldu, bu yüzden en az " + bin(o.BitcoinSinir) + " $ gerekiyor. Son kapanış " + bin(o.BitcoinSon) + " $: <b>" + (sS[0][0] ? "bu şart tamam." : "bu şart şu an eksik.") + "</b></p>" +
        "<p><b>2. Nasdaq yeni bir dip yapmalı.</b> " + (sS[1][0] ? "Nasdaq " + gA(o.Tarih) + "'" + ek(o.Tarih) + " yaklaşık " + bin(o.NasdaqDip) + " ile yeni dip yaptı: <b>bu şart tamam.</b>" : "Yakın dönemdeki dibi " + gA(o.NasdaqDipTarih) + "'" + ek(o.NasdaqDipTarih) + " yaklaşık " + bin(o.NasdaqDip) + " oldu. Nasdaq bunun altında kapanırsa bu şart da tamam olur.") + "</p>" +
        "<p><b>İkisi aynı gün tamam olursa işaret yanar.</b> Nasdaq dip yaptığında Bitcoin sağlam değilse yanmaz; o zaman ikinci, gerekirse üçüncü dip beklenir.</p>" +
        (DP.length ? "<p><b>Son düşüşten örnek:</b> Nasdaq " + DP.map(function (x, i) { return (i ? i === DP.length - 1 ? " ve " : ", " : "") + gA(x[0]) + " (yaklaşık " + bin(x[1]) + ")"; }).join("") + (DP.length > 1 ? " tarihlerinde " + (AD[DP.length] || DP.length) + " dip yaptı. " : " tarihinde dip yaptı. ") + (yk === 0 ? (DP.length > 1 ? "Hiçbirinde Bitcoin sağlam değildi" : "Bitcoin sağlam değildi") + ", bu yüzden işaret yanmadı." : yk === DP.length ? "Bitcoin sağlamdı ve işaret yandı." : "Bunların " + (AD[yk] || yk) + " tanesinde Bitcoin sağlamdı ve işaret yandı.") + "</p>" : "") +
        "<p>Bu, Nasdaq'ın düşeceği anlamına gelmez. Yeni dip yapmadan da yükselebilir; o zaman bu işaret yanmaz, Dönüş Teyidi'ne bakılır.</p></details>";
      if (N) ne += "<details><summary>Dönüş Teyidi nasıl yanar?</summary>" +
        "<p><b>Nasdaq yeni dip yapmadan da yükselebilir.</b> Dönüş Teyidi bunu yakalamak içindir ve Sağlama yanmadan da yanabilir: geçmişteki 11 örneğin 5'inde öyle oldu.</p>" +
        "<p><b>Şartı:</b> Nasdaq dipten dönerken Bitcoin de aynı gün ona katılmalı." + ({ "2": " Son dönüşte Bitcoin katıldı.", "3": " Son dönüşte Bitcoin katılmadı, bu yüzden yanmadı." }[dn] || "") + "</p>" +
        "<p><b>Bitcoin katılınca:</b> 11 dönüşün 11'inde Nasdaq üç ay sonra daha yukarıdaydı; yalnız 1'inde yolda eski dibinin altına indi.<br><b>Bitcoin katılmayınca:</b> 10 dönüşün 6'sında yukarıdaydı, 5'inde yolda eski dibinin altına indi. Yani çıkış daha güvensiz, ama her zaman geri dönmüyor.</p>" +
        "<p>Bitcoin'in birkaç gün sonra katılması işareti yakmaz; geçmişte aynı güveni vermedi.</p></details>" +
        "<details><summary>Üçüncü bakış: çıkış güçlü mü?</summary>" +
        "<p>Bu bir işaret değildir ve ampulü yoktur; çıkışın sağlamlığını tartmaya yarar.</p>" +
        "<p>Nasdaq düşüşteki kaybının çoğunu geri almış, Bitcoin ise kendi kaybının yarısını bile alamamışsa çıkış cılız kalabilir. Geçmişte böyle 12 örneğin yarısında Nasdaq üç ay sonra daha yukarıdaydı, ortalama çıkış yaklaşık %1. Bitcoin de toparlandığında 9 örneğin 7'sinde yukarıdaydı, ortalama çıkış yaklaşık %6.</p></details>";
      var ac = ne + (N ? "<details><summary>16'da 13 ne demek?</summary><p>Bitcoin çoğu zaman Nasdaq'tan daha sert hareket eder. Nasdaq düşerken Bitcoin sağlam kalıyorsa ya da dönüşte ona katılıyorsa, bunu bir sağlama olarak okuyoruz.</p><p>Aralık 2017'den beri 16 büyük Nasdaq düşüşünün 13'ünde bu iki işaretten en az biri yandı, 3'ünü kaçırdı. İki işaret 11'er kez yandı; hepsinde Nasdaq üç ay sonra daha yukarıdaydı.</p><p>İşaret, düşüşün o gün bittiğini göstermez. En zor örnek Şubat 2020: Nasdaq işaretten sonra önce %18 daha düştü, sonra toparlandı. İşaretten üç ay sonra, işaret günündeki fiyatının %12 üstündeydi; en dipten sayınca çıkış yaklaşık %36.</p><p>Örnek azdır ve kurallar aynı geçmişe bakılarak seçildi; gelecekte aynı sonuç garanti değildir.</p></details>"
        : "<details><summary>S&amp;P 500 geçmişte ne yaptı?</summary><p>Aralık 2017'den beri iki işaret Nasdaq'ta 11'er kez yandı. Hepsinde S&amp;P 500 de üç ay sonra daha yukarıdaydı.</p><p>İşaret, düşüşün o gün bittiğini göstermez. En zor örnek Şubat 2020: S&amp;P 500 işaretten sonra önce %25 daha düştü, sonra toparlandı. İşaretten üç ay sonra, işaret günündeki fiyatının %2 üstündeydi; en dipten sayınca çıkış yaklaşık %36.</p><p>Bu ayrı bir kanıt sayılmaz, çünkü iki endeks çoğu zaman birlikte hareket eder. Örnek azdır; gelecekte aynı sonuç garanti değildir.</p><p><a href='/nasdaq-us-tech-100' target='_top' style='color:#c5a059;font-weight:700'>Dönüş Teyidi'nin açıklaması Nasdaq sayfasında →</a></p></details>");
      y.innerHTML = '<div class="c is"><h3>' + (N ? "İkili Sağlama (16'da 13)" : "Nasdaq'tan gelen işaret: İkili Sağlama") + "</h3>" + (N ? "" : '<p style="margin-bottom:10px">Bu işaret Nasdaq 100 ve Bitcoin\'e bakılarak hesaplanır.</p>') + st(S, N ? "Bitcoin–Nasdaq Sağlaması" : "Sağlama", sS, sA, o.SonSaglama) + st(D, N ? "Bitcoin–Nasdaq Dönüş Teyidi" : "Dönüş Teyidi", tS, tA, o.SonTeyit) + ac + alt + "</div>";
      y.querySelectorAll("details").forEach(function (q) { q.addEventListener("toggle", function () { setTimeout(boy, 30); }); }); boy();
    }).catch(function () {});
  }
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
          "</div>" + tarih + (V === "ndx" || V === "spx" ? '<div id="is"></div>' : ""); ikili();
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
