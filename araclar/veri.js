/* PiyasaYorum: yazıların içindeki rakamları tazeler. <span data-py="btc.son">…</span> → hazir/k/rakam.json. Rakam gelmezse yazıdaki son rakam kalır. */
(function () {
  function yaz(o) { document.querySelectorAll("[data-py]").forEach(function (e) { var p = (e.getAttribute("data-py") || "").split("."), v = o[p[0]] && o[p[0]][p[1]]; if (v && e.textContent !== v) e.textContent = v; }); }
  function al(i) { var A = ["https://piyasayorum.github.io/pano/hazir/k/rakam.json", "https://raw.githubusercontent.com/piyasayorum/pano/main/hazir/k/rakam.json"]; if (i >= A.length) return; fetch(A[i] + "?t=" + Math.floor(Date.now() / 300000)).then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (o) { yaz(o); var n = 0, z = setInterval(function () { yaz(o); if (++n > 40) clearInterval(z); }, 1500); }).catch(function () { al(i + 1); }); }
  function basla() { if (document.querySelector("[data-py]")) al(0); else if ((basla.n = (basla.n || 0) + 1) < 20) setTimeout(basla, 700); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", basla); else basla();
})();

/* 23 Aralık: sayfada düz yazı olarak duran bölümler. <div class="pys" data-py-blok="bolumler"> Yazı sayfayla birlikte gelir; burada yalnızca değişen rakamlar tazelenir (hazir/ana.json). */
(function () {
  var V = null, pb = "usd", dn = "h";
  function B() { return document.querySelectorAll("[data-py-blok]"); }
  function pf(k) { var o = V && V.bolumler && V.bolumler.pf, h = o && (o[pb + "-" + dn] || o[pb + "-h"]), e = k.querySelector(".bo-pf"); if (!h || !e) return; var t = document.createElement("div"); t.innerHTML = h; e.parentNode.replaceChild(t.firstElementChild, e); }
  function yaz() {
    var a = false; try { a = localStorage.getItem("py_tema") === "acik"; } catch (e) {}
    B().forEach(function (k) {
      if ((k.getAttribute("data-tema") === "acik") !== a) k.setAttribute("data-tema", a ? "acik" : "koyu");
      if (!V) return; var m = k.getAttribute("data-py-blok"), o = V[m], ic = k.firstElementChild; if (!o || !o.html || !ic) return;
      if (ic.getAttribute("data-t") !== V.t) {
        var s = document.querySelector('style[data-py-css="' + m + '"]'); if (o.ycss) { if (!s) { s = document.createElement("style"); s.setAttribute("data-py-css", m); document.head.appendChild(s); } if (s.textContent !== o.ycss) s.textContent = o.ycss; }
        ic.innerHTML = o.html; ic.setAttribute("data-t", V.t); if (o.pf && (pb !== "usd" || dn !== "h")) pf(k);
      }
      k.classList.add("taze");
    });
  }
  function al(i) { var A = ["https://piyasayorum.github.io/pano/hazir/ana.json", "https://raw.githubusercontent.com/piyasayorum/pano/main/hazir/ana.json"]; if (i >= A.length) return B().forEach(function (k) { k.classList.add("taze"); }); fetch(A[i] + "?t=" + Math.floor(Date.now() / 300000)).then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (o) { V = o; yaz(); }).catch(function () { al(i + 1); }); }
  function basla() {
    if (!B().length) { if ((basla.n = (basla.n || 0) + 1) < 20) setTimeout(basla, 700); return; }
    try { pb = localStorage.getItem("py_pf_para") === "try" ? "try" : "usd"; dn = localStorage.getItem("py_pf_donem2") || "h"; } catch (e) {}
    yaz(); al(0); setInterval(yaz, 1500); setInterval(function () { if (!document.hidden) al(0); }, 900000);
    setTimeout(function () { B().forEach(function (k) { k.classList.add("taze"); }); }, 5000);
    document.addEventListener("click", function (e) { var b = e.target.closest && e.target.closest("[data-py-blok] [data-para],[data-py-blok] [data-don]"); if (!b) return; if (b.dataset.para) { pb = b.dataset.para; try { localStorage.setItem("py_pf_para", pb); } catch (x) {} } else { dn = b.dataset.don; try { localStorage.setItem("py_pf_donem2", dn); } catch (x) {} } pf(b.closest("[data-py-blok]")); });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", basla); else basla();
})();


/* 23 Aralık: yan menü, Cep dışında bütün sayfalarda. Eski üst menüye dönmek için bu bölümü ve Hostinger customMeta içindeki "py-menu" bölümünü silin. */
(function () { if (/^\/cep\/?$/.test(location.pathname) || window.top !== window) return; var s = document.createElement("script"); s.src = "https://piyasayorum.github.io/pano/araclar/menu.js?t=" + Math.floor(Date.now() / 300000); document.head.appendChild(s); })();
