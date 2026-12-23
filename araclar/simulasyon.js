/* PiyasaYorum — Simülasyon sayfası (üyelere özel). Bu dosyada tahmin YOKTUR: içerik, girişten sonra üyelik sunucusundan gelir. */
(function () {
  "use strict";
  var API = window.PY_UYE_API || "", D = document, veri = null, sek = "hafta", ep = "";
  var kok = D.createElement("div"); kok.id = "sm"; D.body.appendChild(kok);
  var st = D.createElement("style"); st.textContent = [
    "#sm{--k:#111a2c;--c:#26334d;--y:#f1f5f9;--s:#a9b4c6;--a:#d9b25f;--i:#4ade80;--n:#60a5fa;--r:#f87171;font:400 16px/1.55 Karla,system-ui,-apple-system,'Segoe UI',sans-serif;color:var(--y);padding:2px}",
    ".acik #sm{--k:#fff;--c:#d5dbe6;--y:#111827;--s:#4b5563;--a:#8a6414;--i:#15803d;--n:#1d4ed8;--r:#b91c1c}",
    "#sm *{box-sizing:border-box}#sm h2{font-size:22px;line-height:1.25;margin:34px 0 6px}#sm h3{font-size:17px;margin:0}#sm p{margin:0 0 12px}#sm .al{color:var(--s);font-size:15px;max-width:75ch}",
    "#sm .kt{background:var(--k);border:1px solid var(--c);border-radius:12px;padding:20px}#sm .gr{max-width:520px;margin:0 auto}#sm label{display:block;margin:0 0 12px}#sm label.on{display:flex;gap:10px;align-items:flex-start;font-size:14px;color:var(--s)}#sm label.on input{margin:4px 0 0;width:18px;height:18px;flex:none}",
    "#sm input[type=email],#sm input[type=text]{display:block;width:100%;font:inherit;font-size:17px;padding:11px 12px;margin-top:5px;border-radius:8px;border:1px solid var(--c);background:transparent;color:inherit}#sm #smKod{letter-spacing:.35em;font-size:24px;text-align:center}",
    "#sm button{font:inherit;cursor:pointer;color:inherit}#sm .ana{display:block;width:100%;background:#d9b25f;color:#1a1407;border:0;border-radius:8px;padding:12px;font-weight:700}#sm .ana:disabled{opacity:.6}#sm .ln{background:none;border:0;padding:8px 0;color:var(--a);text-decoration:underline}#sm :focus-visible{outline:2px solid var(--a);outline-offset:2px}#sm .ht{color:var(--r);min-height:24px;margin:10px 0 0}",
    "#sm .sk{display:flex;gap:6px;margin:0 0 18px;border-bottom:1px solid var(--c)}#sm .sk button{background:none;border:0;border-bottom:3px solid transparent;padding:10px 14px;font-weight:700;color:var(--s)}#sm .sk button[aria-selected=true]{color:var(--y);border-color:#d9b25f}",
    "#sm .yl{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:16px 0 4px}#sm .yl div{border-top:3px solid;padding:8px 0 0}#sm .yl b{font-size:24px;display:block;line-height:1.2}#sm .yl span{font-size:14px;color:var(--s)}#sm .kc{border-color:var(--r)!important}#sm .ac{border-color:var(--n)!important}#sm .ic{border-color:var(--i)!important}",
    "#sm .tb{overflow-x:auto;margin-top:12px}#sm table{border-collapse:collapse;width:100%;font-variant-numeric:tabular-nums}#sm th{font-size:13px;color:var(--s);text-align:left;font-weight:600;padding:8px 10px;border-bottom:1px solid var(--c)}#sm td{padding:11px 10px;border-bottom:1px solid var(--c);vertical-align:top}#sm td b{white-space:nowrap}#sm .kf,#sm th.kf{color:var(--r)}#sm .af,#sm th.af{color:var(--n)}#sm .if,#sm th.if{color:var(--i)}#sm small{color:var(--s);font-size:13px;display:block;line-height:1.4}#sm .fy td{font-size:18px}#sm .bz{color:var(--a);font-weight:700}",
    "#sm .ol{border-bottom:1px solid var(--c);padding:16px 0;display:grid;grid-template-columns:72px 1fr;gap:4px 16px}#sm .oi{font-size:22px;font-weight:700;line-height:1.2}#sm .oe{display:flex;flex-wrap:wrap;gap:4px 20px;font-size:14px;margin-top:8px}#sm .oe span{color:var(--s)}#sm .oe b{color:var(--y)}",
    "#sm svg{width:100%;height:auto;display:block;margin-top:10px}#sm .lj{display:flex;flex-wrap:wrap;gap:4px 18px;font-size:14px;color:var(--s)}#sm .lj i{display:inline-block;width:18px;height:3px;vertical-align:middle;margin-right:6px}#sm .alt{margin-top:26px;font-size:13px;color:var(--s);display:flex;flex-wrap:wrap;gap:2px 18px;align-items:center}",
    "@media(max-width:700px){#sm h2{font-size:20px}#sm .sk button{flex:1;padding:10px 4px}#sm .yl{gap:8px}#sm .yl b{font-size:20px}#sm .yl span{font-size:13px}#sm .mb thead{display:none}#sm .mb,#sm .mb tbody{display:block}#sm .mb tr{display:grid;grid-template-columns:repeat(3,1fr);gap:4px 10px;padding:14px 0;border-bottom:1px solid var(--c)}#sm .mb td{border:0;padding:0}#sm .mb td.gn{grid-column:1/-1}#sm .mb td[data-b]:before{content:attr(data-b);display:block;font-size:12px;color:var(--s)}#sm .fy td{font-size:16px}#sm .ol{grid-template-columns:56px 1fr}#sm .tb{overflow:visible}}"
  ].join(""); D.head.appendChild(st);
  var e = function (x) { return String(x == null ? "" : x).replace(/[&<>"']/g, function (c) { return "&#" + c.charCodeAt(0) + ";"; }); };
  var q = function (s) { return kok.querySelector(s); };
  /* v3: üyenin son gördüğü simülasyon kendi cihazında saklanır. Sayfa onunla hemen açılır, yenisi arkada gelir. Çıkış yapınca ya da üyelik silinince kopya da silinir. */
  var SAK = "py_sim_kopya", TAZE = 7 * 864e5;
  function sakla() { try { if (veri && !window.PY_SIM_ONIZLEME && localStorage.getItem("py_uye")) localStorage.setItem(SAK, JSON.stringify({ z: Date.now(), v: veri, T: TAK, G: GEC, R: RAK })); } catch (x) {} }
  function kopya() { try { var o = JSON.parse(localStorage.getItem(SAK) || "null"); return o && Date.now() - o.z < TAZE && o.v && o.v.Ayar && o.v.Veriler && o.v.Fiyatlar ? o : null; } catch (x) { return null; } }
  function jeton(v) { try { if (v === undefined) return localStorage.getItem("py_uye"); if (v) localStorage.setItem("py_uye", v); else { localStorage.removeItem("py_uye"); localStorage.removeItem(SAK); } } catch (x) {} return null; }
  function sor(o) { if (!API) return Promise.resolve({ ok: false, hata: "hazir-degil" }); return fetch(API, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(o) }).then(function (r) { return r.json(); }).catch(function () { return { ok: false, hata: "ag" }; }); }
  var HT = { eposta: "E-posta adresini kontrol edin.", onay: "Devam etmek için aydınlatma metnini onaylayın.", bekle: "Az önce kod gönderdik. Yeni kod için bir dakika bekleyin.", cok: "Çok fazla deneme yapıldı. Bir saat sonra yeniden deneyin.", posta: "Kod gönderilemedi. Birazdan yeniden deneyin.", "uye-yok": "Bu adresle üyelik bulunamadı. Başka bir e-posta adresinizle üye olmuş olabilirsiniz; onu deneyin ya da yukarıdaki “Üye ol” düğmesine basın.", kod: "Kod tutmadı. Size gelen en son e-postadaki 6 rakamı yazın.", sure: "Kodun süresi doldu. Yeni kod isteyin.", engelli: "Bu üyelik kapalı. İletişim sayfasından bize yazın.", "hazir-degil": "Üyelik kısa süre içinde açılacak. Lütfen daha sonra yeniden deneyin.", ag: "Bağlantı kurulamadı. İnternetinizi kontrol edip yeniden deneyin." };
  function hata(r) { var h = q(".ht"); if (h) h.textContent = HT[r.hata] || "Bir sorun oldu. Birazdan yeniden deneyin."; }

  /* v2: iki ayrı kapı. Üye olan yalnızca e-postasını yazar; üyelik onayları yalnızca "Üye ol" bölümündedir. */
  var kapi = "giris";
  function hatirla(v) { try { if (v === undefined) return localStorage.getItem("py_uye_ep") || ""; if (v) localStorage.setItem("py_uye_ep", v); else localStorage.removeItem("py_uye_ep"); } catch (x) {} return ""; }
  function kayit() {
    var g = kapi === "giris"; if (!ep) ep = hatirla();
    kok.innerHTML = '<form class="kt gr" id="smF" novalidate><div class="sk kp" role="tablist"><button type="button" role="tab" data-k="giris" aria-selected="' + g + '">Giriş yap</button><button type="button" role="tab" data-k="uye" aria-selected="' + !g + '">Üye ol</button></div>' +
      '<p class="al">' + (g ? "Üyeyseniz e-postanızı yazın, size 6 haneli giriş kodu gönderelim. Bu cihazda 90 gün boyunca yeniden sorulmaz." : "Üyelik ücretsizdir ve şifre yoktur. E-postanıza göndereceğimiz kodu yazınca üyeliğiniz açılır.") + '</p><label>E-posta adresiniz<input type="email" id="smE" autocomplete="email" required value="' + e(ep) + '"></label>' +
      (g ? "" : '<label class="on"><input type="checkbox" id="smO"><span>E-posta adresimin yalnızca üyelik ve giriş için saklanmasını kabul ediyorum. Üyeliğimi istediğim an silebilirim. (KVKK)</span></label><label class="on"><input type="checkbox" id="smB"><span>Yeni simülasyonlardan e-postayla haberim olsun (isteğe bağlı).</span></label>') +
      '<button class="ana" type="submit">' + (g ? "Giriş kodu gönder" : "Üye ol, kodu gönder") + '</button><p class="ht" role="alert"></p></form>';
    [].forEach.call(kok.querySelectorAll(".kp button"), function (b) { b.onclick = function () { ep = q("#smE").value.trim(); kapi = b.getAttribute("data-k"); kayit(); }; });
    q("#smF").onsubmit = function (x) { x.preventDefault(); ep = q("#smE").value.trim(); if (!/^\S+@\S+\.\S{2,}$/.test(ep)) return hata({ hata: "eposta" }); if (!g && !q("#smO").checked) return hata({ hata: "onay" }); var b = q(".ana"), bl = !g && q("#smB").checked, y = b.textContent; b.disabled = true; b.textContent = "Gönderiliyor…";
      sor(g ? { is: "kod", eposta: ep, giris: true } : { is: "kod", eposta: ep, onay: true, bulten: bl }).then(function (r) { if (r.ok) return kodEkrani(); b.disabled = false; b.textContent = y; hata(r); }); };
  }
  function kodEkrani() {
    kok.innerHTML = '<form class="kt gr" id="smF" novalidate><h3 style="font-size:21px">Kodu yazın</h3><p class="al" style="margin-top:6px"><b>' + e(ep) + '</b> adresine 6 haneli bir kod gönderdik. Kodu kopyalayıp buraya yapıştırabilirsiniz; 6 rakam tamamlanınca giriş kendiliğinden yapılır. Gelmediyse spam klasörüne bakın.</p><label>Giriş kodu<input type="text" id="smKod" inputmode="numeric" autocomplete="one-time-code" maxlength="60"></label><button class="ana" type="submit">Giriş yap</button><p class="ht" role="alert"></p><button class="ln" type="button" id="smG">Başka adres yaz ya da yeni kod iste</button></form>';
    q("#smKod").focus(); q("#smG").onclick = kayit;
    /* kopyalanan metinde boşluk ya da yazı olsa da yalnızca 6 rakam alınır; tamamlanınca kendiliğinden gönderilir */
    var sonK = ""; q("#smKod").oninput = function () { var t = this.value, m = t.match(/(?:^|\D)(\d{3})\s?(\d{3})(?!\d)/), k = m ? m[1] + m[2] : t.replace(/\D/g, "").slice(0, 6); if (t !== k) this.value = k; if (k.length === 6 && k !== sonK && !q(".ana").disabled) { sonK = k; q(".ana").click(); } };
    q("#smF").onsubmit = function (x) { x.preventDefault(); var k = q("#smKod").value.replace(/\D/g, ""); if (k.length !== 6) return hata({ hata: "kod" }); var b = q(".ana"); b.disabled = true; b.textContent = "Kontrol ediliyor, birkaç saniye sürebilir…"; q("#smF .ht").textContent = ""; sor({ is: "giris", eposta: ep, kod: k }).then(function (r) { if (r.ok) { jeton(r.jeton); hatirla(ep); return yukle(); } b.disabled = false; b.textContent = "Giriş yap"; hata(r); }); };
  }
  function yukle() {
    var K = kopya(), acik = false;
    if (K) try { veri = K.v; TAK = K.T || []; GEC = K.G || []; RAK = K.R || {}; ciz(); acik = true; } catch (x) { veri = null; }
    if (!acik) kok.innerHTML = '<div class="kt gr">Simülasyon açılıyor… İlk açılış birkaç saniye sürebilir.</div>';
    tazele(true); /* takvim ve fiyatlar, üyelik cevabı beklenmeden aynı anda istenir */
    var kim = jeton();
    sor({ is: "oku", jeton: kim }).then(function (r) {
      if (jeton() !== kim) return; /* bu arada çıkış yapıldıysa */
      if (r.ok) { var ayni = acik && JSON.stringify(r) === JSON.stringify(veri); veri = r; if (!ayni) ciz(); sakla(); return; }
      if (r.hata === "giris" || r.hata === "engelli") { veri = null; jeton(""); kayit(); if (r.hata === "engelli") hata(r); return; }
      if (acik) return; /* bağlantı sorunu: son kopya ekranda kalır, tarihi altta yazar */
      kok.innerHTML = '<div class="kt gr"><p class="ht" role="alert"></p><button class="ana" type="button">Yeniden dene</button></div>'; hata(r); q(".ana").onclick = yukle;
    });
  }

  /* Otomatik doldurma: açıklanan / önceki / piyasa sitedeki ekonomi takviminden, son kapanışlar rakam.json'dan. Bizim tahmin sütununa dokunulmaz. */
  var TAK = [], GEC = [], RAK = {}, TB = "https://docs.google.com/spreadsheets/d/1NNWuWoloRnfT0Cb15yoi-6WQwolKv03jHlMxRFu1UnY/gviz/tq?tqx=out:csv&headers=0&sheet=";
  function tr(v, n) { return Math.abs(v).toLocaleString("tr-TR", { minimumFractionDigits: n, maximumFractionDigits: n }); }
  function eks(v) { return v < 0 ? "−" : ""; }
  function yz(v) { return eks(v) + "%" + tr(v, 1); }
  function bn(v) { return eks(v) + tr(v, 0) + " bin"; }
  var ESL = [
    [/çekirdek pce/i, /^Core PCE Price Index MoM/, yz], [/büyüme/i, /^GDP Growth Rate QoQ/, yz], [/[iİ]şsizlik başvuru/i, /^Initial Jobless Claims/, bn], [/[iİ]şsizlik oranı/i, /^Unemployment Rate$/, yz],
    [/tarım dışı/i, /^Non Farm Payrolls$/, function (v) { return (v > 0 ? "+" : "") + bn(v); }], [/mal ticareti/i, /^Goods Trade Balance/, function (v) { return tr(v, 1) + " mlr $"; }], [/chicago/i, /^Chicago PMI/, function (v) { return tr(v, 1); }],
    [/açık iş/i, /^JOLTs Job Openings$/, function (v) { return tr(v, 2) + " mn"; }], [/çekirdek tüfe/i, /^Core Inflation Rate MoM/, yz], [/üretici/i, /^PPI MoM/, yz], [/enflasyon/i, /^Inflation Rate YoY/, yz],
    [/^fed /i, /^Fed Interest Rate Decision/, function (v) { return "%" + tr(v - .25, 2) + "–" + tr(v, 2); }]
  ];
  function sy(x) { var m = String(x == null ? "" : x).replace(/,/g, "").match(/-?\d+(\.\d+)?/g); return m ? +m[m.length - 1].replace(/^-(?=\d)/, /^\s*-/.test(x) || m.length < 2 ? "-" : "") : null; }
  function gunu(t) { var A = ["Oca", "Şub", "Mar", "Nis", "May", "Haz", "Tem", "Ağu", "Eyl", "Eki", "Kas", "Ara"], p = String(t).split(" "), a = A.indexOf(String(p[1] || "").slice(0, 3)), n = Date.now(), y = new Date().getFullYear(); if (a < 0 || !(+p[0])) return null; return [y - 1, y, y + 1].map(function (Y) { return Date.UTC(Y, a, +p[0], 12); }).sort(function (x, z) { return Math.abs(x - n) - Math.abs(z - n); })[0]; }
  function satir(r) {
    var k = ESL.filter(function (x) { return x[0].test(r[3]); })[0], g = gunu(r[1]); if (!k || !g) return r; r = r.slice();
    var f = function (v) { v = sy(v); return v === null ? "" : k[2](v); }, B = TAK.concat(GEC).filter(function (x) { return k[1].test(x.ad); }), en = B.filter(function (x) { return Math.abs(x.t - g) < 2.5 * 864e5; }).sort(function (a, b) { return (b.son !== "") - (a.son !== "") || Math.abs(a.t - g) - Math.abs(b.t - g); })[0];
    if (en) { r[9] = f(en.son) || r[9]; r[4] = f(en.once) || r[4]; r[5] = f(en.bek) || r[5]; }
    else if (!r[4] && g > Date.now()) { var ilk = !veri.Veriler.some(function (x) { var d = gunu(x[1]); return k === ESL.filter(function (y) { return y[0].test(x[3]); })[0] && d < g && d > Date.now() - 864e5; }), s = B.filter(function (x) { return x.son !== "" && x.t < Date.now(); }).sort(function (a, b) { return b.t - a.t; })[0]; if (ilk && s) r[4] = f(s.son); }
    return r;
  }
  function simdi(ad, eski) { var k = /10 yıllık/.test(ad) ? "us10y" : /Dolar endeksi/i.test(ad) ? "dxy" : /petrol/i.test(ad) ? "oil" : "", o = RAK[k]; return o && o.son ? (k === "us10y" ? "%" : "") + o.son : eski; }
  function baz() { var x = veri.Ayar.filter(function (r) { return r[0] === "baz_" + sek; })[0]; return x && x[1] ? x[1] : "22 Aralık"; }
  function sonFiyat(ad) { var o = RAK[/Nasdaq/.test(ad) ? "ndx" : /S&P/.test(ad) ? "spx" : /altın/i.test(ad) ? "gold" : /Bitcoin/.test(ad) ? "btc" : ""]; if (!o || !o.son || !o.gun) return ""; var g = o.gun.replace(/^\S+\s/, ""); return g === baz() ? "" : "<small>" + e(g) + ": " + e(o.son) + "</small>"; }
  function csv(ad) { return fetch(TB + ad + "&_=" + Date.now(), { credentials: "omit" }).then(function (r) { if (!r.ok) throw 0; return r.text(); }).then(function (t) { return t.split("\n").slice(1).map(function (l) { return l.replace(/^"|"\s*$/g, "").split('","'); }); }); }
  var iz = "";
  function tazele(ilk) {
    var bos = function () {};
    return Promise.all([
      csv("Takvim").then(function (R) { TAK = R.filter(function (r) { return r[1] === "USD"; }).map(function (r) { return { ad: r[0], t: Date.parse(r[2]), bek: r[5] || "", once: r[6] || "", son: r[8] || "" }; }); }).catch(bos),
      ilk ? csv("VeriGecmis").then(function (R) { GEC = R.map(function (r) { return { ad: r[0], t: Date.parse(r[1]), son: r[2] || "", bek: r[3] || "", once: r[4] || "" }; }); }).catch(bos) : 0,
      fetch("https://piyasayorum.github.io/pano/hazir/k/rakam.json?t=" + Math.floor(Date.now() / 3e5)).then(function (r) { return r.json(); }).then(function (o) { RAK = o || {}; }).catch(bos)
    ]).then(function () { if (!veri) return; var y = JSON.stringify([veri.Veriler.map(satir), Object.keys(RAK).map(function (k) { return RAK[k].son; })]); if (y !== iz) { iz = y; ciz(); sakla(); } }).catch(bos);
  }
  setInterval(function () { if (veri && !D.hidden) tazele(false); }, 180000);

  var AD = { hafta: "1 hafta", ay: "1 ay", alti: "6 ay" };
  function sayi(x) { return +String(x).replace(/\./g, "").replace(",", "."); }
  function para(v, ad) { return sayi(v).toLocaleString("tr-TR") + (/altın|Bitcoin/i.test(ad) ? " $" : ""); }
  function fark(v, s) { var f = (sayi(v) / sayi(s) - 1) * 100; return (f >= 0 ? "+" : "−") + "%" + Math.abs(f).toFixed(1).replace(".", ","); }
  function grafik(E) {
    var W = 900, H = 330, L = 44, R = 128, T = 16, B = 40, n = E.length, X = function (i) { return L + i * (W - L - R) / (n - 1); }, Y = function (v) { return T + (4.2 - v) / 3.2 * (H - T - B); }, s = "";
    [1, 2, 3, 4].forEach(function (g) { s += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + Y(g) + '" y2="' + Y(g) + '" stroke="currentColor" opacity="' + (g === 2 ? .55 : .13) + '"' + (g === 2 ? ' stroke-dasharray="5 5"' : "") + '/><text x="' + (L - 8) + '" y="' + (Y(g) + 5) + '" text-anchor="end" font-size="14" fill="currentColor" opacity=".7">%' + g + "</text>"; });
    E.forEach(function (r, i) { s += '<text x="' + X(i) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="14" fill="currentColor" opacity=".75">' + e(r[0].split(" ")[0]) + "</text>"; });
    [[2, "#d9b25f", "Manşet"], [5, "#60a5fa", "Çekirdek"]].forEach(function (k) { var p = E.map(function (r, i) { return X(i).toFixed(1) + "," + Y(sayi(r[k[0]])).toFixed(1); }), son = E[n - 1][k[0]]; s += '<polyline fill="none" stroke="' + k[1] + '" stroke-width="3" stroke-linejoin="round" points="' + p.join(" ") + '"/>' + p.map(function (a) { a = a.split(","); return '<circle r="4.5" cx="' + a[0] + '" cy="' + a[1] + '" fill="' + k[1] + '"/>'; }).join("") + '<text x="' + (X(n - 1) + 12) + '" y="' + (Y(sayi(son)) + 5) + '" font-size="15" font-weight="700" fill="' + k[1] + '">' + k[2] + " %" + e(son) + "</text>"; });
    return '<svg viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="Yıllık enflasyon beklentimiz, ana yol">' + s + '<text x="' + (W - R + 12) + '" y="' + (Y(2) + (sayi(E[n - 1][2]) < 2.4 ? 24 : 5)) + '" font-size="13" fill="currentColor" opacity=".7">Fed hedefi %2</text></svg>';
  }
  /* üye şeridi: rumuz, gün, puan ve başarı (Profilim sayfasının bu cihazda bıraktığı özet) */
  function uyeSerit() {
    var o = null; try { o = JSON.parse(localStorage.getItem("py_uye_kart") || "null"); if (!o || !o.r) { var t = JSON.parse(localStorage.getItem("py_profil") || "{}").rumuz || JSON.parse(localStorage.getItem("py_tf") || "{}").r; o = t ? { r: t } : null; } } catch (x) { o = null; }
    if (!o) return '<a class="us" href="/profilim" target="_top"><b>👋 Hoş geldiniz</b><span>Rumuzunuzu seçin; puanınız ve başarı oranınız burada görünsün.</span><u>Rumuz seç →</u></a>';
    return '<a class="us" href="/profilim" target="_top"><b>' + e(o.a || "🦅") + " " + e(o.r) + "</b><span>" + (+o.s ? "<b>" + o.s + ".</b> sıradasınız · " : "") + "<b>" + (+o.p || 0).toLocaleString("tr-TR") + "</b> puan · <b>%" + (+o.b || 0) + "</b> başarı · <b>" + (+o.n || 0) + "</b> tahmin</span><u>" + (o.n ? "Profilim →" : "İlk tahminini yap →") + "</u></a>";
  }
  function ciz() {
    var A = {}; veri.Ayar.forEach(function (r) { A[r[0]] = r[1]; }); var S = function (t) { return veri[t].filter(function (r) { return r[0] === sek; }); }, ih = String(A["ihtimal_" + sek] || "").split("|");
    var h = uyeSerit() + '<div class="sk" role="tablist">' + Object.keys(AD).map(function (k) { return '<button type="button" role="tab" data-s="' + k + '" aria-selected="' + (k === sek) + '">' + AD[k] + "</button>"; }).join("") + "</div>";
    h += '<p style="max-width:75ch;font-size:17px">' + e(A["ozet_" + sek]) + '</p><div class="yl">' + [["kc", "Kötü yol", ih[0], A.yol_kotu], ["ac", "Ana yol", ih[1], A.yol_ana], ["ic", "İyi yol", ih[2], A.yol_iyi]].map(function (y) { return '<div class="' + y[0] + '"><h3>' + y[1] + "</h3><b>%" + e(y[2]) + "</b><span>" + e(y[3]) + "</span></div>"; }).join("") + "</div>";
    h += "<h2>Fiyatlar nereye gider?</h2><p class='al'>" + e(A["bitis_" + sek]) + " için beklentimiz. Yüzdeler " + e(baz()) + " kapanışına göredir.</p><div class='tb'><table class='mb fy'><thead><tr><th>Varlık</th><th class='kf'>Kötü yol</th><th class='af'>Ana yol</th><th class='if'>İyi yol</th></tr></thead><tbody>" +
      S("Fiyatlar").map(function (r) { return "<tr><td class='gn'><b>" + e(r[1]) + "</b><small>" + e(baz()) + ": " + e(para(r[2], r[1])) + "</small>" + sonFiyat(r[1]) + "</td>" + [["Kötü yol", 3, "kf"], ["Ana yol", 4, "af"], ["İyi yol", 5, "if"]].map(function (k) { return "<td data-b='" + k[0] + "'><b>" + e(para(r[k[1]], r[1])) + "</b><small class='" + k[2] + "'>" + fark(r[k[1]], r[2]) + "</small></td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table></div>";
    h += "<h2>Fiyatları sürükleyen göstergeler</h2><p class='al'>Yukarıdaki fiyatlar, bu göstergeler şöyle hareket ederse geçerlidir.</p><div class='tb'><table class='mb'><thead><tr><th>Gösterge</th><th>Şimdi</th><th class='kf'>Kötü yol</th><th class='af'>Ana yol</th><th class='if'>İyi yol</th></tr></thead><tbody>" +
      S("Gostergeler").map(function (r) { return "<tr><td class='gn'><b>" + e(r[1]) + "</b><small>" + e(r[6]) + "<span class='tl'> · Şimdi: " + e(simdi(r[1], r[2])) + "</span></small></td><td class='ms'>" + e(simdi(r[1], r[2])) + "</td><td data-b='Kötü yol'>" + e(r[3]) + "</td><td data-b='Ana yol'>" + e(r[4]) + "</td><td data-b='İyi yol'>" + e(r[5]) + "</td></tr>"; }).join("") + "</tbody></table></div>";
    if (sek === "alti") h += "<h2>Enflasyon ne zaman gevşer?</h2><p class='al'>Manşet enflasyon ilkbaharda düşer, çünkü geçen yılın yüksek ayları hesaptan çıkar. Gıda ve enerji hariç <b>çekirdek enflasyon</b> ise %3'e yakın kalabilir. Fed ikinciye baktığı için asıl izlenecek çizgi mavi olan. Haziran verisinde manşet yeniden yükselebilir; bu yüzden mayıstaki düşük rakam yanıltıcı olabilir.</p>" + grafik(veri.Enflasyon);
    h += "<h2>Gelecek veriler ve tahminimiz</h2><p class='al'>Saatler Türkiye saatidir. Altın renkli değer bizim tahminimizdir. Sonuçlar açıklandıkça kendiliğinden eklenir.</p><div class='tb'><table class='mb'><thead><tr><th>Ne zaman</th><th>Veri</th><th>Önceki</th><th>Piyasa</th><th>Bizim</th><th class='kf'>Kötü gelirse</th><th class='if'>İyi gelirse</th></tr></thead><tbody>" +
      S("Veriler").map(satir).map(function (r) { return "<tr><td class='gn'><b>" + e(r[1]) + "</b><small>" + e(r[2]) + "</small></td><td class='gn'><b style='white-space:normal'>" + e(r[3]) + "</b>" + (r[9] ? "<small style='color:var(--y)'>Açıklanan: <b>" + e(r[9]) + "</b></small>" : "") + "</td><td data-b='Önceki'>" + (e(r[4]) || "—") + "</td><td data-b='Piyasa'>" + (e(r[5]) || "—") + "</td><td class='bz' data-b='Bizim'>" + (e(r[6]) || "—") + "</td><td class='gn'><small>" + (r[7] ? "<span class='kf tl'>Kötü: </span>" + e(r[7]) : "") + "</small></td><td class='gn'><small>" + (r[8] ? "<span class='if tl'>İyi: </span>" + e(r[8]) : "") + "</small></td></tr>"; }).join("") + "</tbody></table></div>";
    h += "<h2>Hesabı bozabilecek olaylar</h2><p class='al'>Yüzde, olayın gerçekleşme ihtimali için kendi tahminimizdir. Altında, gerçekleşirse ilk günlerde beklediğimiz fiyat etkisi yazar.</p>" +
      S("Olaylar").map(function (r) { return "<div class='ol'><div class='oi'>%" + e(r[3]) + "</div><div><h3>" + e(r[2]) + "</h3><small>" + e(r[1]) + "</small><p style='margin:6px 0 0;font-size:15px'>" + e(r[4]) + "</p><div class='oe'>" + ["Nasdaq", "S&P 500", "Altın", "Bitcoin"].map(function (a, i) { return "<span>" + e(a) + " <b>" + e(r[5 + i]) + "</b></span>"; }).join("") + "</div></div></div>"; }).join("");
    h += "<div class='alt'><span>Güncelleme: " + e(A.guncelleme) + ". Bilgilendirme amaçlıdır, yatırım tavsiyesi değildir. Tahminler yanılabilir.</span><button class='ln' id='smC' type='button'>Çıkış yap</button><button class='ln' id='smS' type='button'>Üyeliğimi sil</button></div>";
    kok.innerHTML = h;
    [].forEach.call(kok.querySelectorAll(".sk button"), function (b) { b.onclick = function () { sek = b.getAttribute("data-s"); ciz(); q(".sk [aria-selected=true]").focus({ preventScroll: true }); }; });
    q("#smC").onclick = function () { sor({ is: "cikis", jeton: jeton() }); jeton(""); veri = null; kayit(); };
    q("#smS").onclick = function () { var b = this; if (b.getAttribute("data-e") !== "1") { b.setAttribute("data-e", "1"); b.textContent = "Emin misiniz? Silmek için yeniden basın"; return; } b.disabled = true; sor({ is: "sil", jeton: jeton() }).then(function (r) { if (r.ok) { jeton(""); hatirla(""); veri = null; ep = ""; kapi = "uye"; kayit(); } else { b.disabled = false; b.textContent = "Silinemedi, yeniden deneyin"; } }); };
  }
  st.textContent += "#sm .us{display:flex;flex-wrap:wrap;gap:4px 16px;align-items:baseline;margin:0 0 14px;padding:12px 16px;border:1px solid var(--c);border-radius:12px;background:var(--k);color:var(--y);text-decoration:none}#sm .us>b{font-size:18px}#sm .us span{color:var(--s);flex:1 1 220px}#sm .us span b{color:var(--y)}#sm .us u{color:var(--a);font-weight:700}#sm .tl{display:none}@media(max-width:700px){#sm .tl{display:inline}#sm .ms{display:none}}";
  /* yükseklik ve tema: Hostinger kutusu içeriğe göre uzar */
  function duzen() { try { D.documentElement.classList.toggle("acik", localStorage.getItem("py_tema") === "acik"); } catch (x) {} try { var f = window.frameElement; if (!f) return; var b = Math.ceil(kok.getBoundingClientRect().height) + 8; if (Math.abs(f.offsetHeight - b) > 3) f.style.height = b + "px"; for (var p = f.parentElement, i = 0; p && i < 3; p = p.parentElement, i++) { if (p.style.height !== "auto") p.style.height = "auto"; if (p.style.minHeight !== "0px") p.style.minHeight = "0px"; } } catch (x) {} }
  setInterval(duzen, 400);
  if (window.PY_SIM_ONIZLEME) { veri = window.PY_SIM_ONIZLEME; sek = window.PY_SIM_SEK || sek; ciz(); tazele(true); } else if (jeton()) yukle(); else kayit();
  duzen();
})();
