/* PiyasaYorum ETF ve emtia bilgi kartları v2 — Hostinger kutusuna konan kısa koddan çağrılır.
   Kullanım: <div id="e"></div><script src="https://piyasayorum.github.io/pano/araclar/etf.js" data-v="smh"></script>   (data-v: smh | soxx | gumus)
   Bilgiler bu dosyadan yönetilir; Hostinger'da kod değiştirmeye gerek kalmaz. */
(function () {
  var sc = document.currentScript, V = (sc.getAttribute("data-v") || "smh").toLowerCase();
  var el = document.getElementById("e") || (function () { var d = document.createElement("div"); d.id = "e"; sc.parentNode.insertBefore(d, sc); return d; })();
  try { var cs = document.createElement("meta"); cs.name = "color-scheme"; cs.content = "dark"; document.head.appendChild(cs); var tm = function (t) { document.documentElement.style.colorScheme = t === "acik" ? "light" : "dark"; cs.content = t === "acik" ? "light" : "dark"; }; tm(localStorage.getItem("py_tema")); window.addEventListener("message", function (e) { if (e.data && e.data.pyTema) tm(e.data.pyTema); }); } catch (e) {}

  var F = {
    smh: {
      ad: "VanEck Semiconductor ETF", kod: "SMH",
      ozet: "SMH, ABD borsalarında işlem gören en büyük ve en likit 25 civarı yarı iletken şirketini tek bir fonda toplar. Şirketler büyüklüklerine göre ağırlıklandırıldığı için en büyükler (Nvidia, TSMC) fonun yönünü belirler. Kaldıraçsızdır: hisse gibi alınıp satılır.",
      bilgi: [["İzlediği endeks", "MVIS US Listed Semiconductor 25"], ["Yıllık masraf", "%0,35"], ["Kuruluş", "20 Aralık 2011"], ["Fon büyüklüğü", "57,1 milyar $ (16 Ara 2026)"], ["Hisse sayısı", "26 civarı"], ["Ağırlık", "Büyük şirket daha ağır; Nvidia tek başına %15–23"]],
      hisse: [["NVDA", "Nvidia", 16.55, "Yapay zekâ çipleri (GPU)"], ["TSM", "TSMC", 9.88, "Dünyanın çip fabrikası (Tayvan)"], ["AVGO", "Broadcom", 6.61, "Ağ çipleri, özel YZ çipleri"], ["TXN", "Texas Instruments", 6.23, "Analog çipler"], ["AMD", "AMD", 5.79, "İşlemci ve YZ çipleri"], ["ADI", "Analog Devices", 4.85, "Analog çipler"], ["KLAC", "KLA", 4.66, "Üretim kontrol cihazları"], ["MU", "Micron", 4.55, "Bellek (HBM, DRAM)"], ["QCOM", "Qualcomm", 4.43, "Telefon çipleri"], ["ASML", "ASML", 4.38, "Çip üretim makineleri (Hollanda)"]],
      hisseTarih: "VanEck, Aralık 2026 başı",
      hareket: [["Son 1 ay", "−%14,2"], ["Son 3 ay", "−%19,4"], ["2026 başından beri", "+%20,0"], ["Son 3 yıl (yıllık ort.)", "+%41,5"]],
      hareketTarih: "16 Aralık 2026, VanEck",
      oynak: "Yarı iletken fonları, piyasanın yaklaşık 2 katı oynaktır. Son 3 yılda bu sektörün yıllık oynaklığı yaklaşık %40 oldu; bu da tipik bir ayda ±%11 civarı bir hareket demek. 9 Ekim'den 16 Aralık'a fon yaklaşık %28 geriledi.",
      neden: "SMH, yapay zekâ yatırımlarının nabzıdır. Nvidia ve TSMC'nin ağırlığı yaklaşık %26 olduğu için yapay zekâ haberleri, Çin'e çip ihracat kısıtlamaları ve Tayvan riski SMH'yi doğrudan etkiler. Nasdaq 100'deki düşüşler çoğu zaman önce SMH'de görülür."
    },
    soxx: {
      ad: "iShares Semiconductor ETF", kod: "SOXX",
      ozet: "SOXX, ABD'de işlem gören 30 yarı iletken şirketini izleyen ve 2001'den beri işlem gören en eski çip fonlarından biridir. SMH'den farkı, tek bir şirketin fonu domine etmesini engelleyen ağırlık sınırıdır: en büyük 5 şirket en fazla %8, diğerleri en fazla %4 ağırlık alabilir (her çeyrekte yeniden dengelenir).",
      bilgi: [["İzlediği endeks", "NYSE Semiconductor Index"], ["Yıllık masraf", "%0,33"], ["Kuruluş", "10 Temmuz 2001"], ["Fon büyüklüğü", "44,9 milyar $ (18 Ara 2026)"], ["Hisse sayısı", "30"], ["Ağırlık sınırı", "İlk 5 şirket en fazla %8, diğerleri %4"]],
      hisse: [["AMD", "AMD", 9.39, "İşlemci ve YZ çipleri"], ["AVGO", "Broadcom", 8.39, "Ağ çipleri, özel YZ çipleri"], ["MU", "Micron", 7.43, "Bellek (HBM, DRAM)"], ["INTC", "Intel", 6.41, "İşlemci ve çip üretimi"], ["NVDA", "Nvidia", 6.16, "Yapay zekâ çipleri (GPU)"]],
      hisseTarih: "6 Aralık 2026; çeyrek dengelemeleri arasında oranlar sınırın üstüne çıkabilir",
      hareket: [["2026 başından beri", "+%36,8"], ["Beta (3 yıl)", "2,27"], ["Yıllık oynaklık (3 yıl)", "%39,7"], ["Son 3 yıl (yıllık ort.)", "+%54,1*"]],
      hareketTarih: "16–18 Aralık 2026, iShares (*30 Eylül 2026 itibarıyla)",
      oynak: "Beta 2,27: geniş piyasa %1 hareket ettiğinde SOXX ortalama %2,3 hareket eder. Yıllık oynaklık %39,7; bu, tipik bir ayda ±%11 civarı bir hareket demek. 5 Kasım 2026'da hisse bölünmesi yapıldı; bu yüzden eski fiyatlar bugünkünden yaklaşık 3 kat yüksek görünür.",
      neden: "Nvidia'nın ağırlığı sınırlı olduğu için SOXX, sektörün geneline daha dengeli bakar. Nvidia'ya özel bir haberde SMH daha sert, bellek (Micron) ve işlemci (AMD, Intel) haberlerinde SOXX daha sert tepki verebilir."
    },
    gumus: {
      ad: "Gümüş (XAG/USD)", kod: "Gümüş", baslik: "Gümüş nedir, neden altından farklı hareket eder?",
      ozet: "Gümüş hem değerli metal hem de sanayi metalidir. Altın gibi değer saklamak için alınır, ama talebinin büyük kısmı sanayiden gelir: elektronik, güneş panelleri, veri merkezleri ve elektrikli araçlar. Bu yüzden gümüş çoğu zaman altınla aynı yöne gider ama daha sert hareket eder; ekonomi yavaşlarken altından ayrışıp daha çok düşebilir.",
      bilgi: [["Rekor kapanış", "117,39 $ (29 Ocak 2026)"], ["Son 52 haftanın dibi", "40,92 $ (24 Kasım 2026)"], ["18 Aralık kapanışı", "42,90 $"], ["Altın/gümüş oranı", "≈ 85 (1 ons altın ≈ 85 ons gümüş)"], ["Maden üretimi (2026 tahmini)", "820 milyon ons"], ["Arz-talep dengesi", "2026'da üst üste 6. yıl arz açığı"]],
      hisseBaslik: "Gümüş nereye gidiyor? (milyon ons)", birim: "",
      hisse: [["", "Sanayi talebi (2025)", 657.4, "Elektronik, güneş, araç, veri merkezi"], ["", "Fiziki yatırım (2026 tahmini)", 227, "Külçe ve sikke; 3 yılın en yükseği"], ["", "Güneş panelleri (2025)", 186.6, "Sanayi talebinin içinde; 2026'da %19 düşüş bekleniyor"]],
      hisseTarih: "Silver Institute / Metals Focus, World Silver Survey 2026",
      hareket: [["2025 yılı", "+%147"], ["Rekordan bu yana", "−%63"], ["Son bir ay", "≈ −%9"], ["Altına göre oynaklık", "≈ 1,3 kat"]],
      hareketTarih: "Aralık 2026",
      oynak: "Gümüş, altından yaklaşık %30 daha oynaktır; panomuzda gümüşün oynaklık katsayısı altınınkinin 1,3 katı. 2025'te %147 yükselip Ocak 2026'da 117 doları gördükten sonra yılın büyük kısmında geri çekildi. Sert yükselişlerin ardından sert düzeltmeler gümüşün doğasıdır.",
      nedenBaslik: "Gümüşü altından ayıran kendi dinamikleri",
      neden: "1) Sanayi döngüsü: İmalat verileri (PMI) ve Çin talebi zayıflarsa gümüş altından daha çok düşer; güçlenirse daha çok yükselir. 2) Güneş panelleri: Üreticiler maliyet yüzünden panel başına gümüş kullanımını azaltıyor ve yerine başka metaller deniyor; kurulum artsa da gümüş talebi düşüyor. 3) Yeni talep: Veri merkezleri, yapay zekâ donanımı, elektrikli araçlar ve şarj altyapısı gümüş tüketimini artırıyor. 4) Arz açığı: Madenlerden çıkan gümüş talebi karşılamıyor; bu, düşüşlerde fiyatı destekleyen yapısal bir unsur. 5) Altın/gümüş oranı: Oran yükseldikçe gümüş altına göre ucuzlar; çoğu zaman 60–90 arasında gezinir."
    }
  };
  var K = [["Yapı", "Büyük şirket daha ağır (Nvidia ~%17)", "Ağırlık sınırlı (en fazla %8)"], ["Hisse sayısı", "26 civarı", "30"], ["Masraf", "%0,35", "%0,33"], ["Yabancı şirket", "Var (TSMC, ASML, SK Hynix)", "Az"], ["Kime uygun?", "Nvidia ve TSMC'nin gücüne inanan", "Sektörün geneline dengeli bakmak isteyen"]];

  var css = document.createElement("style");
  css.textContent = 'html,body{margin:0;background:transparent;font-family:"Karla",system-ui,-apple-system,"Segoe UI",sans-serif;color:#e2e8f0}' +
    '.w{display:grid;gap:16px}.k{display:grid;grid-template-columns:1fr 1fr;gap:16px}@media(max-width:760px){.k{grid-template-columns:1fr}}' +
    '.c{background:#111827;border:1px solid #263042;border-radius:16px;padding:18px}.c.g{border-color:#c5a059}' +
    '.c h3{margin:0 0 12px;font-size:18px;color:#c5a059}.c p{margin:0;font-size:15px;line-height:1.65;color:#cbd5e1}' +
    '.t{width:100%;border-collapse:collapse;font-size:14px}.t td{padding:8px 4px;border-bottom:1px solid #1e293b;vertical-align:top}.t td:first-child{color:#94a3b8;width:42%}.t td:last-child{color:#f1f5f9;font-weight:700}' +
    '.h{display:grid;grid-template-columns:56px 1fr 60px;gap:8px;align-items:center;padding:7px 0;border-bottom:1px solid #1e293b;font-size:14px}' +
    '.h b{color:#fde68a;font-size:13px}.h .n{color:#f1f5f9;font-weight:700}.h .n small{display:block;color:#94a3b8;font-weight:400;font-size:12px}' +
    '.h .y{text-align:right;color:#f8fafc;font-weight:800}.bar{grid-column:2/4;height:5px;background:#0b1222;border-radius:4px;overflow:hidden}.bar i{display:block;height:100%;background:linear-gradient(90deg,#c5a059,#fde68a)}' +
    '.m{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}@media(max-width:760px){.m{grid-template-columns:1fr 1fr}}' +
    '.m div{background:#0b1222;border-radius:12px;padding:10px 12px;font-size:12px;color:#94a3b8}.m b{display:block;font-size:20px;color:#f8fafc;margin-top:4px}.m b.ng{color:#f87171}.m b.ps{color:#4ade80}' +
    '.not{font-size:11px;color:#64748b;margin-top:10px}' +
    '.x{width:100%;border-collapse:collapse;font-size:14px}.x th{color:#c5a059;text-align:left;padding:8px 6px;border-bottom:1px solid #334155}.x td{padding:8px 6px;border-bottom:1px solid #1e293b;color:#cbd5e1}.x td:first-child{color:#94a3b8}';
  document.head.appendChild(css);
  function g(t) { var d = document.createElement("div"); d.textContent = t == null ? "" : String(t); return d.innerHTML; }
  function boy() { try { var f = window.frameElement; if (!f) return; var h = Math.ceil(el.getBoundingClientRect().height) + 6; if (h > 20 && Math.abs(f.offsetHeight - h) > 3) f.style.height = h + "px"; } catch (e) {} }

  var o = F[V] || F.smh, mx = Math.max.apply(null, o.hisse.map(function (h) { return h[2]; }));
  el.innerHTML = '<div class="w">' +
    '<div class="c g"><h3>' + g(o.baslik || (o.kod + " nedir?")) + "</h3><p>" + g(o.ozet) + "</p></div>" +
    '<div class="k"><div class="c"><h3>Temel bilgiler</h3><table class="t">' + o.bilgi.map(function (r) { return "<tr><td>" + g(r[0]) + "</td><td>" + g(r[1]) + "</td></tr>"; }).join("") + "</table></div>" +
    '<div class="c"><h3>' + g(o.hisseBaslik || ("En büyük " + o.hisse.length + " hisse")) + "</h3>" + o.hisse.map(function (h) { return '<div class="h"><b>' + g(h[0]) + '</b><span class="n">' + g(h[1]) + "<small>" + g(h[3]) + '</small></span><span class="y">%' + String(h[2]).replace(".", ",") + '</span><span></span><span class="bar"><i style="width:' + Math.round(h[2] / mx * 100) + '%"></i></span></div>'; }).join("") + '<div class="not">Kaynak: ' + g(o.hisseTarih) + "</div></div></div>" +
    '<div class="c"><h3>Ne kadar hareket eder?</h3><div class="m">' + o.hareket.map(function (r) { var c = /−/.test(r[1]) ? "ng" : /\+/.test(r[1]) ? "ps" : ""; return "<div>" + g(r[0]) + '<b class="' + c + '">' + g(r[1]) + "</b></div>"; }).join("") + '</div><p style="margin-top:12px">' + g(o.oynak) + '</p><div class="not">Veriler: ' + g(o.hareketTarih) + ". Geçmiş getiri gelecek için garanti değildir.</div></div>" +
    '<div class="c"><h3>' + g(o.nedenBaslik || "Piyasa için neden önemli?") + "</h3><p>" + g(o.neden) + "</p></div>" + (V === "smh" || V === "soxx" ?
    '<div class="c"><h3>SMH mi, SOXX mu?</h3><table class="x"><tr><th></th><th>SMH</th><th>SOXX</th></tr>' + K.map(function (r) { return "<tr><td>" + g(r[0]) + "</td><td>" + g(r[1]) + "</td><td>" + g(r[2]) + "</td></tr>"; }).join("") + '</table><div class="not">Bu sayfadaki bilgiler genel bilgilendirme amaçlıdır, yatırım tavsiyesi değildir.</div></div>' : '<div class="not">Bu sayfadaki bilgiler genel bilgilendirme amaçlıdır, yatırım tavsiyesi değildir.</div>') +
    "</div>";
  boy(); setInterval(boy, 800);
})();
