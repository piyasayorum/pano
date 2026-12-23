/* PiyasaYorum hafif yükleyici v2 — hazır yazılı kopyayı sayfaya koyar; kopya yoksa ya da bayatsa (30 saat) panonun kendisini açar.
   Kullanım: <script src="https://piyasayorum.github.io/pano/araclar/hazir.js" data-mod="vitrin"></script> */
(function () {
  var MOD = document.currentScript.getAttribute("data-mod"), bitti = false, SINIR = 30 * 3600 * 1000;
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
    var BOY = "(function(){var f=window.frameElement;if(!f)return;function s(){var d=document,b=d.getElementById('miniKart'),h=b?Math.ceil(b.getBoundingClientRect().height)+4:Math.max(d.documentElement.scrollHeight,d.body?d.body.scrollHeight:0);if(h>40&&h<30000&&Math.abs(f.offsetHeight-h)>4){f.style.height=h+'px';}}setInterval(s,700);s();})();";
    var uygun = function (k) { return typeof k === "string" && k.indexOf("APP_VERSION") > 0 && /<script/i.test(k); };
    var yaz = function (kod) { var h = kod.indexOf("<head>"), b; kod = kod.slice(0, h + 6) + "<script>window.PY_MINI=\"" + MOD + "\";<\/script>" + kod.slice(h + 6); b = kod.lastIndexOf("</body>"); if (b > 0) kod = kod.slice(0, b) + "<script>" + BOY + "<\/script>" + kod.slice(b); document.open(); document.write(kod); document.close(); };
    sirayla(["https://piyasayorum.github.io/pano/index.html?t=" + dk(), "https://cdn.jsdelivr.net/gh/piyasayorum/pano@main/index.html"], uygun, function (k) { try { localStorage.setItem("py_yukleyici_kod", k); } catch (e) {} yaz(k); }, function () { var k = null; try { k = localStorage.getItem("py_yukleyici_kod"); } catch (e) {} if (uygun(k)) yaz(k); });
  }
  /* ---- hazır kopya ---- */
  function koy(o) {
    var v = o[MOD], kutu = f.parentElement, S;
    if (!v || !v.html || !kutu || bitti) return tam();
    v.css = v.css.replace(/[^{}]*:not\(:has\(#miniKart\)\)[^{}]*\{[^}]*\}/g, ""); /* 23 Aralık: bozuk kural eski kopyadan ayıklanır */
    try { S = kutu.shadowRoot || kutu.attachShadow({ mode: "open" }); } catch (e) { return tam(); }
    bitti = true;
    S.innerHTML = "<style>" + v.css + "</style><div id=\"miniKart\">" + v.html + "</div>";
    kutu.setAttribute("data-py-hazir", MOD);
    var boy = function () { for (var e = kutu, n = 0; e && n < 2; e = e.parentElement, n++) { if (e.style.height !== "auto") e.style.height = "auto"; if (e.style.minHeight !== "0px") e.style.minHeight = "0px"; } };
    var tema = function () { var a = false; try { a = localStorage.getItem("py_tema") === "acik"; } catch (e) {} if ((kutu.getAttribute("data-tema") === "acik") !== a) kutu.setAttribute("data-tema", a ? "acik" : "koyu"); };
    boy(); tema(); P.setInterval(function () { boy(); tema(); }, 1000);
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
  sirayla(["https://piyasayorum.github.io/pano/hazir/ana.json?t=" + dk(), "https://raw.githubusercontent.com/piyasayorum/pano/main/hazir/ana.json?t=" + dk()],
    function (t) { try { var o = JSON.parse(t); return !!o[MOD] && Date.now() - Date.parse(o.t) < SINIR; } catch (e) { return false; } },
    function (t) { koy(JSON.parse(t)); }, tam);
  setTimeout(tam, 9000);
})();
