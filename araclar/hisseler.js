/* PiyasaYorum hisse kartları v4 — Hostinger'daki kısa koddan çağrılır; liste bu dosyadan yönetilir.
   Kullanım: <div id="h"></div><script src="https://piyasayorum.github.io/pano/araclar/hisseler.js"></script> */
(function () {
  try { var cs = document.createElement("meta"); cs.name = "color-scheme"; cs.content = "dark"; document.head.appendChild(cs); document.documentElement.style.colorScheme = "dark"; var tm = function (t) { document.documentElement.style.colorScheme = t === "acik" ? "light" : "dark"; cs.content = t === "acik" ? "light" : "dark"; }; try { tm(localStorage.getItem("py_tema")); } catch (e) {} window.addEventListener("message", function (e) { if (e.data && e.data.pyTema) tm(e.data.pyTema); }); } catch (e) {} // v4: renk şeması sitenin temasıyla aynı (kutunun arkası beyaz/siyah bant olmasın)
  var L = [
    ["AAPL", "Apple", "Telefon ve hizmetler", "iPhone satışları ile App Store ve iCloud gibi hizmet gelirleriyle dünyanın en değerli şirketlerinden biri.", "/apple-hisse-yorum"],
    ["NVDA", "Nvidia", "Yapay zekâ çipleri", "Yapay zekâ veri merkezlerinin çip ve yazılım altyapısını sağlıyor; Nasdaq'ın yönünü en çok etkileyen hisselerden.", "/nvidia-hisse-yorum"],
    ["MSFT", "Microsoft", "Yazılım ve bulut", "Windows, Office ve Azure bulut hizmetleriyle kurumsal yazılımın ve yapay zekâ yatırımlarının merkezinde.", "/microsoft-hisse-yorum"],
    ["GOOGL", "Alphabet", "Arama ve reklam", "Google arama, YouTube reklam gelirleri ve Google Cloud ile büyüyen teknoloji grubu.", "/alphabet-hisse-yorum"],
    ["AMZN", "Amazon", "E-ticaret ve bulut", "Dünyanın en büyük e-ticaret platformu; kârının büyük kısmı AWS bulut hizmetlerinden geliyor.", "/amazon-hisse-yorum"],
    ["ANT", "Anthropic", "Yapay zekâ", "Claude yapay zekâ modellerinin geliştiricisi; 2026'da halka arz oldu ve Nasdaq 100'e giriyor.", "/anthropic-hisse-yorum"],
    ["SPCX", "SpaceX", "Uzay ve uydu interneti", "Yeniden kullanılabilir roketleri ve Starlink uydu interneti ile uzay sektörünün lideri.", "/spacex-hisse-yorum"],
    ["TSLA", "Tesla", "Elektrikli araç ve enerji", "Elektrikli araçlar, enerji depolama ve robotaksi projeleriyle öne çıkan otomobil ve teknoloji şirketi.", "/tesla-hisse-yorum"],
    ["META", "Meta", "Sosyal medya", "Facebook, Instagram ve WhatsApp'ın sahibi; reklam gelirleri ve yapay zekâ yatırımlarıyla izleniyor.", "/meta-hisse-yorum"],
    ["AVGO", "Broadcom", "Yarı iletken", "Ağ çipleri ve büyük teknoloji şirketlerine özel yapay zekâ çipleri üreten yarı iletken ve yazılım şirketi.", "/broadcom-hisse-yorum"],
    ["SMH", "SMH Çip Fonu", "Yarı iletken ETF", "Nvidia, TSMC ve Broadcom gibi en büyük 25 civarı çip şirketini tek fonda toplayan ETF; büyük şirketler daha ağır.", "/smh-etf-yorum"],
    ["SOXX", "SOXX Çip Fonu", "Yarı iletken ETF", "AMD, Broadcom, Micron ve Nvidia gibi 30 çip şirketini, tek şirkete fazla ağırlık vermeden izleyen ETF.", "/soxx-etf-yorum"]
  ];
  var sc = document.currentScript;
  var el = document.getElementById("h") || (function () { var d = document.createElement("div"); d.id = "h"; sc.parentNode.insertBefore(d, sc); return d; })();
  var css = document.createElement("style");
  css.textContent = 'html,body{margin:0;background:transparent;font-family:"Karla",system-ui,-apple-system,"Segoe UI",sans-serif}' +
    '.hg{display:grid;grid-template-columns:repeat(5,1fr);gap:14px}@media(max-width:1100px){.hg{grid-template-columns:repeat(3,1fr)}}@media(max-width:700px){.hg{grid-template-columns:repeat(2,1fr);gap:8px}.hk{padding:12px;border-radius:12px;gap:4px}.hn{font-size:17px;margin-top:2px}.hd{font-size:12.5px;line-height:1.45}.hl{font-size:12px}.ht{font-size:11.5px}}@media(max-width:420px){.hs{display:none}}' +
    '.hk{display:flex;flex-direction:column;gap:6px;background:#111827;border:1px solid #263042;border-radius:16px;padding:16px;text-decoration:none;color:#e2e8f0;transition:border-color .15s,transform .15s,box-shadow .15s}' +
    '.hk:hover{border-color:#c5a059;transform:translateY(-3px);box-shadow:0 8px 24px rgba(0,0,0,.35)}' +
    '.hu{display:flex;align-items:center;justify-content:space-between;gap:8px}' +
    '.ht{font-weight:800;font-size:13px;letter-spacing:1px;color:#0b1220;background:#c5a059;border-radius:8px;padding:3px 8px}' +
    '.hs{font-size:11px;color:#94a3b8;text-align:right}' +
    '.hn{font-size:20px;font-weight:800;color:#f8fafc;margin-top:4px}' +
    '.hd{font-size:13.5px;line-height:1.5;color:#cbd5e1;flex:1}' +
    '.hl{font-size:13px;font-weight:800;color:#fde68a;margin-top:4px}';
  document.head.appendChild(css);
  function g(t) { var d = document.createElement("div"); d.textContent = t; return d.innerHTML; }
  el.innerHTML = '<div class="hg">' + L.map(function (x) {
    return '<a class="hk" href="' + x[4] + '" target="_top"><div class="hu"><span class="ht">' + g(x[0]) + '</span><span class="hs">' + g(x[2]) + '</span></div><div class="hn">' + g(x[1]) + '</div><div class="hd">' + g(x[3]) + '</div><div class="hl">Yorumları oku →</div></a>';
  }).join("") + "</div>";
  function boy() { try { var f = window.frameElement; if (!f) return; var h = Math.ceil(el.getBoundingClientRect().height) + 6; if (h > 20 && Math.abs(f.offsetHeight - h) > 3) f.style.height = h + "px"; } catch (e) {} }
  boy(); setInterval(boy, 800); window.addEventListener("resize", boy);
})();
