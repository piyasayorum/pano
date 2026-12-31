/* PiyasaYorum hafif yükleyici v3 — hazır yazılı kopyayı sayfaya koyar; kopya yoksa ya da bayatsa (30 saat) panonun kendisini açar.
   Kullanım: <script src="https://piyasayorum.github.io/pano/araclar/hazir.js" data-mod="vitrin"></script> */
(function () {
  var CS = document.currentScript, MOD = CS.getAttribute("data-mod"), DOSYA = CS.getAttribute("data-dosya"), bitti = false, SINIR = 30 * 3600 * 1000;
  var f = null, P = null; try { f = window.frameElement; P = window.parent !== window && f ? window.parent : null; if (P) P.document.body; } catch (e) { P = null; }
  function dk() { return Math.floor(Date.now() / 300000); }
  function sirayla(adresler, uygun, tamam, olmadi) {
    (function dene(i) { if (i >= adresler.length) return olmadi(); fetch(adresler[i], { cache: "no-store" }).then(function (r) { if (!r.ok) throw 0; return r.text(); }).then(function (t) { if (!uygun(t)) throw 0; tamam(t); }).catch(function () { dene(i + 1); }); })(0);
  }
  /* ---- yedek: panonun kendisi ---- */
  function tam() {
    if (bitti) return; bitti = true; panoAc();
  }
  function panoAc() {
    var BOY = "(function(){var f=window.frameElement;if(!f)return;function s(){var d=document,b=d.getElementById('miniKart'),h=b?Math.ceil(b.getBoundingClientRect().height)+(b.querySelector('#barometre')?(d.documentElement.style.overflowY='hidden',30):4):Math.max(d.documentElement.scrollHeight,d.body?d.body.scrollHeight:0);if(h>40&&h<30000&&Math.abs(f.offsetHeight-h)>4){f.style.height=h+'px';}}setInterval(s,700);s();})();";
    var uygun = function (k) { return typeof k === "string" && k.indexOf("APP_VERSION") > 0 && /<script/i.test(k); };
    var yaz = function (kod) { var h = kod.indexOf("<head>"), b; if (MOD) kod = kod.slice(0, h + 6) + "<script>window.PY_MINI=\"" + MOD + "\";<\/script>" + kod.slice(h + 6); b = kod.lastIndexOf("</body>"); if (MOD && b > 0) kod = kod.slice(0, b) + "<script>" + BOY + "<\/script>" + kod.slice(b); document.open(); document.write(kod); document.close(); };
    sirayla(["https://piyasayorum.github.io/pano/index.html?t=" + dk(), "https://cdn.jsdelivr.net/gh/piyasayorum/pano@main/index.html"], uygun, function (k) { try { localStorage.setItem("py_yukleyici_kod", k); } catch (e) {} yaz(k); }, function () { var k = null; try { k = localStorage.getItem("py_yukleyici_kod"); } catch (e) {} if (uygun(k)) yaz(k); });
  }
  /* ---- hazır kopya ---- */
  function koy(o) {
    var v = o[MOD], kutu = f.parentElement, S;
    if (!v || !v.html || !kutu || bitti) return tam();
    v.css = v.css.replace(/[^{}]*:not\(:has\(#miniKart\)\)[^{}]*\{[^}]*\}/g, ""); /* 23 Aralık: bozuk kural eski kopyadan ayıklanır */
    try { S = kutu.shadowRoot || kutu.attachShadow({ mode: "open" }); } catch (e) { return tam(); }
    bitti = true;
    S.innerHTML = "<style>" + v.css + ":host{overflow-x:clip}.kasa-lay,.coins,.vis-rain{display:none!important}</style><div id=\"miniKart\">" + v.html + "</div>";
    if (MOD === "para" && kutu.getBoundingClientRect().width <= 620) [].forEach.call(S.querySelectorAll(".pz-kat"), function (e) { e.open = false; }); /* v565: telefonda 2, 3 ve 4 kapalı başlar */
    kutu.setAttribute("data-py-hazir", MOD);
    var boy = function () { for (var e = kutu, n = 0; e && n < 2; e = e.parentElement, n++) { if (e.style.height !== "auto") e.style.height = "auto"; if (e.style.minHeight !== "0px") e.style.minHeight = "0px"; } };
    var tema = function () { var a = false; try { a = localStorage.getItem("py_tema") === "acik"; } catch (e) {} if ((kutu.getAttribute("data-tema") === "acik") !== a) kutu.setAttribute("data-tema", a ? "acik" : "koyu"); };
    /* 26 Aralık: kutu uzayınca (yorum açılınca) alttaki bölümün üstüne binmesin. Hostinger satırlara sabit boy veriyor; taşma görülünce satırlar uzayabilir yapılır, kutu kısalınca eski boyuna döner */
    var satG = 0, satir = function () { try {
      var L = kutu.closest(".block-layout--layout") || kutu.closest(".block-layout"); if (!L) return; var w = P.innerWidth;
      if (satG && satG !== w) { L.style.removeProperty("grid-template-rows"); L.style.removeProperty("height"); delete L.dataset.pyEsnek; satG = 0; }
      var c = P.getComputedStyle(L); if (c.display !== "grid") return;
      var k = kutu.getBoundingClientRect(), O = kutu; while (O.parentElement && O.parentElement !== L) O = O.parentElement;
      var tas = k.bottom > L.getBoundingClientRect().bottom + 3 || [].some.call(L.children, function (e) { if (e === O) return false; var r = e.getBoundingClientRect(); return r.height > 4 && r.top > k.top + 20 && r.top < k.bottom - 3 && r.left < k.right - 4 && r.right > k.left + 4; });
      if (!tas) return; var R = c.gridTemplateRows.split(" "); if (!R.length || R.some(function (x) { return !/^[\d.]+px$/.test(x); })) return;
      L.style.setProperty("grid-template-rows", R.map(function (x) { return "minmax(" + x + ",auto)"; }).join(" "), "important"); L.style.setProperty("height", "auto", "important"); L.dataset.pyEsnek = "1"; satG = w;
    } catch (e) {} };
    boy(); tema(); satir(); P.setInterval(function () { boy(); tema(); satir(); }, 1000); S.addEventListener("toggle", function () { boy(); satir(); }, true);
    if (MOD === "portfoy") try { /* paylaşılan linkle gelen: portföy hazır kopyada da hemen bulunur */
      var pq = new P.URLSearchParams(P.location.search).get("p"), pk = pq && /^[a-z0-9-]{2,40}$/.test(pq) ? S.querySelector('.pf-k[data-p="' + pq + '"]') : null;
      if (pk) { pk.classList.add("gelen"); var git = function () { if (pk.isConnected && P.scrollY < 40) P.scrollTo({ top: P.scrollY + pk.getBoundingClientRect().top - 90, behavior: "instant" }); }; P.setTimeout(git, 150); P.setTimeout(git, 900); }
    } catch (e) {}
    if (DOSYA) { /* v3: kendi küçük dosyası olan kutu. Canlı sürüm yalnızca ziyaretçi bir düğmeye, arama kutusuna ya da grafiğe dokununca açılır (takvim: birkaç saniye sonra kendiliğinden, yeni açıklanan veri için) */
      var acildi = false, tikla = null, form = 0, ac = function () { if (acildi) return; acildi = true; panoAc(); var n = 0, ry = function (e) { if (!e) return 0; var c = e.cloneNode(true); [].forEach.call(c.querySelectorAll("script,style"), function (x) { x.remove(); }); return (c.textContent.match(/\d/g) || []).length; }, hedef = ry(S.querySelector("#miniKart")) * .9, z = P.setInterval(function () { var ok = false; try { ok = !!f.contentDocument.querySelector((MOD ? "#miniKart " : "") + v.canli) && !/kleniyor…/.test((f.contentDocument.querySelector("#miniKart") || f.contentDocument.body).innerText.slice(0, 200)); if (ok && n < 40) ok = ry(f.contentDocument.querySelector(MOD ? "#miniKart" : "body")) >= hedef; /* rakamlar gelmeden canlıya geçme */ } catch (e) {} if (ok) { P.clearInterval(z); f.style.height = Math.ceil(kutu.getBoundingClientRect().height) + "px"; S.innerHTML = "<slot></slot>"; if (tikla) try { var q = [].filter.call(f.contentDocument.querySelectorAll("[onclick]"), function (e) { return e.getAttribute("onclick") === tikla; })[0]; if (q) q.click(); } catch (e) {} if (form) { /* 28 Aralık: tahmin düğmeleri aylık veriyle birlikte geç gelir; gelene kadar beklenir, yoksa form açılmadan kalıyordu */ var fn = 0, fz = P.setInterval(function () { try { var fd = f.contentDocument, fb = [].filter.call(fd.querySelectorAll(".tf-ac"), function (e) { return /ay sonu/i.test(e.textContent) === (form === 2); })[0]; if (fd.getElementById("tfModal") || ++fn > 60) return P.clearInterval(fz); if (fb) { P.clearInterval(fz); fb.click(); } } catch (e) { P.clearInterval(fz); } }, 400); } } else if (++n > 100) P.clearInterval(z); }, 300); };
      /* 26 Aralık: Haftanın Analisti sahnesi hazır kopyada da sesli oynar (panodaki anVur ile aynı) */
      var sc = null, anVur = function (el, bas) { try { if (bas) el.getAnimations({ subtree: true }).forEach(function (a) { if (a.effect.getComputedTiming().duration === 6500) { a.currentTime = 13700; a.play(); a.currentTime = 13700; } }); if (!sc) sc = new (P.AudioContext || P.webkitAudioContext)(); var ton = function (t, f, s, g, tip, k) { var o = sc.createOscillator(), v = sc.createGain(); o.type = tip || "sine"; o.frequency.setValueAtTime(f, t); if (k) o.frequency.exponentialRampToValueAtTime(k, t + s); v.gain.setValueAtTime(.0001, t); v.gain.exponentialRampToValueAtTime(g, t + .008); v.gain.exponentialRampToValueAtTime(.0001, t + s); o.connect(v).connect(sc.destination); o.start(t); o.stop(t + s + .05); };
        var cal = function () { var t = sc.currentTime + .5; ton(t, 170, .12, .2, "sine", 90); [[.05, 784], [.14, 1047], [.23, 1568]].forEach(function (q) { ton(t + q[0], q[1], .3, .1, "triangle"); ton(t + q[0], q[1] * 2, .18, .03); }); for (var i = 0; i < 5; i++) { var f = 2400 + Math.random() * 1600; ton(t + .36 + i * .09, f, .22, .1); ton(t + .43 + i * .09, f * 1.12, .18, .06); } }; if (sc.state === "running") cal(); else sc.resume().then(cal).catch(function () {}); } catch (e) {} };
      try { var sa = S.querySelector(".an-sh"), AA = sa && P.IntersectionObserver ? sa.getAnimations({ subtree: true }) : []; if (AA.length) { AA.forEach(function (a) { a.pause(); }); var go = new P.IntersectionObserver(function (L) { if (L.some(function (x) { return x.isIntersecting; })) { go.disconnect(); AA.forEach(function (a) { a.play(); }); } }, { threshold: .6 }); go.observe(sa); } } catch (e) {} /* sahne ekrana gelince 3 kez oynar */
      /* v592: ekonomi takvimi. Geçmiş günler okla açılır; kopya geceden kalmışsa dünkü günler kendiliğinden gizlenir (panodaki vtGit ile aynı) */
      var vtG = function (y) { var bg = new Date(Date.now() + 108e5).toISOString().slice(0, 10), G = [].filter.call(S.querySelectorAll("tbody[data-gn]"), function (t) { return t.getAttribute("data-gn") < bg; }), kp = G.filter(function (t) { return t.hidden; }), n = S.querySelectorAll("[data-vg]"); if (!n.length) return; if (y < 0) { if (kp.length) kp[kp.length - 1].hidden = false; } else G.forEach(function (t) { t.hidden = true; }); var ac = G.filter(function (t) { return !t.hidden; }).length; n[0].disabled = ac >= G.length; n[1].disabled = !ac; };
      if (MOD === "takvim") vtG(0); S.addEventListener("click", function (e) { var d = e.target.closest && e.target.closest("[data-vg]"); if (d) vtG(+d.getAttribute("data-vg")); var va = e.target.closest && e.target.closest("[data-va]"); if (va) { var gc = va.closest(".vs").querySelector(".vs-gc"); gc.hidden = !gc.hidden; va.setAttribute("aria-expanded", String(!gc.hidden)); va.querySelector("i").textContent = gc.hidden ? "▾" : "▴"; } });
      S.addEventListener("click", function (e) { var an = e.target.closest && e.target.closest(".analyst-chip"); if (an && !e.target.closest(".card-btn")) { /* v590: dokununca analistin bütün tahminleri açılır */ e.preventDefault(); var sh = e.target.closest(".an-sh"), dg = an.querySelector(".an-dg"), ab = an.querySelector(".an-ac"); if (sh) anVur(sh, 1); if (!e.target.closest(".an-dg") && dg) { dg.hidden = sh ? false : !dg.hidden; if (ab) { ab.textContent = dg.hidden ? "Bütün tahminlerini gör ▾" : "Tahminleri kapat ▴"; ab.setAttribute("aria-expanded", String(!dg.hidden)); } } return; } var ta = e.target.closest && e.target.closest(".tf-ac"); if (ta) { /* v559: tahmin formu bu sayfada açılır, Google sayfasına gidilmez */ e.preventDefault(); form = /ay sonu/i.test(ta.textContent) ? 2 : 1; ta.style.opacity = ".6"; ac(); return; } var t = e.target.closest ? e.target.closest("[data-ol],button,select,svg") : null; if (!t || MOD === "takvim" || (e.target.closest("a[href]") && !t.hasAttribute("data-ol"))) return; tikla = t.getAttribute("data-ol") || tikla; t.style.opacity = ".6"; if (t.classList.contains("py-pb")) { var y = t.querySelector("span"); if (y) y.textContent = "Hazırlanıyor…"; } ac(); });
      if (S.querySelector(".yt-k")) { /* 1 yıllık takvim: kutu, çubuk ve düğmeler hazır kopyada da yol-takvim.js ile çalışır */
        var yk = document.createElement("script"); yk.src = "https://piyasayorum.github.io/pano/araclar/yol-takvim.js?v=15"; document.head.appendChild(yk);
        ["change", "input", "click"].forEach(function (q) { S.addEventListener(q, function (e) { if (window.PYYolOlay) window.PYYolOlay(e); }); });
      }
      S.addEventListener("focusin", function (e) { if (/^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName) && !e.target.closest(".yt-k")) ac(); });
      if (MOD === "para") P.setTimeout(ac, 4000);
      if (MOD === "takvim") { /* 23 Aralık: kopya yerinde kalır, sayfa oynamaz. Canlı sürüm yalnızca kopyadan sonra yeni bir veri açıklandıysa gelir. */
        var bak = function () { if (acildi || P.document.hidden) return; fetch("https://docs.google.com/spreadsheets/d/1NNWuWoloRnfT0Cb15yoi-6WQwolKv03jHlMxRFu1UnY/gviz/tq?tqx=out:csv&headers=0&sheet=Takvim&_=" + Date.now(), { credentials: "omit" }).then(function (r) { if (!r.ok) throw 0; return r.text(); }).then(function (c) { var n = c.split("\n").filter(function (l) { var h = l.replace(/^"|"\s*$/g, "").split('","'); return h[1] === "USD" && (h[8] || "").trim(); }).length, x = S.querySelector(".vt2"), k = x ? +x.getAttribute("data-ac") : 0; if (k && n > k) ac(); }).catch(function () {}); };
        P.setTimeout(bak, 2500); P.setInterval(bak, 300000); }
      return;
    }
    if (v.canli) { /* etkileşimli bölüm: kopya hemen görünür, canlı sürüm arkada açılır ve hazır olunca sessizce yerine geçer */
      var sec = v.canli, sayac = 0, W = P;
      W.setTimeout(function () { panoAc(); var iv = W.setInterval(function () { var ok = false; try { ok = !!f.contentDocument.querySelector("#miniKart " + sec); } catch (e) {} if (ok) { W.clearInterval(iv); f.style.height = Math.ceil(kutu.getBoundingClientRect().height) + "px"; S.innerHTML = "<slot></slot>"; } else if (++sayac > 150) W.clearInterval(iv); }, 400); }, 1200);
    }
    if (v.pf) {
      var oku = function (k, y) { try { return localStorage.getItem(k) || y; } catch (e) { return y; } }, sak = function (k, d) { try { localStorage.setItem(k, d); } catch (e) {} };
      var para = oku("py_pf_para", "usd") === "try" ? "try" : "usd", don = oku("py_pf_donem2", "h");
      var ciz = function () { var h = v.pf[para + "-" + don] || v.pf[para + "-h"], e = S.querySelector(".bo-pf"); if (h && e) { var t = P.document.createElement("div"); t.innerHTML = h; e.parentNode.replaceChild(t.firstElementChild, e); } };
      if (para !== "usd" || don !== "h") ciz();
      S.addEventListener("click", function (e) { var b = e.target.closest && e.target.closest("[data-para],[data-don]"); if (!b) return; if (b.dataset.para) { para = b.dataset.para; sak("py_pf_para", para); } else { don = b.dataset.don; sak("py_pf_donem2", don); } ciz(); });
    }
  }
  if (!P) return tam();
  if (DOSYA === "tam") try { /* telefonda Piyasa Durumu, sade Cep görünümünde açılır (panodaki kuralın aynısı) */
    var sq = P.location.search; if (/[?&]tam=1/.test(sq)) P.sessionStorage.setItem("py_tam", "1");
    if (/(^|\.)piyasayorum\.com$/.test(P.location.hostname) && P.sessionStorage.getItem("py_tam") !== "1" && (P.matchMedia("(max-width: 760px)").matches || /Android|iPhone|iPod|Mobile/i.test(navigator.userAgent))) { P.location.replace("/cep#pano"); return; }
  } catch (e) {}
  var YOL = DOSYA ? "hazir/k/" + DOSYA + ".json" : "hazir/ana.json";
  sirayla(["https://piyasayorum.github.io/pano/" + YOL + "?t=" + dk(), "https://raw.githubusercontent.com/piyasayorum/pano/main/" + YOL + "?t=" + dk()],
    function (t) { try { var o = JSON.parse(t); return !!(DOSYA ? o.html : o[MOD]) && Date.now() - Date.parse(o.t) < SINIR; } catch (e) { return false; } },
    function (t) { var o = JSON.parse(t); if (DOSYA) { var y = {}; y[MOD] = o; o = y; } koy(o); }, tam);
  setTimeout(tam, 9000);
})();
