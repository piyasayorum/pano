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
  /* 30 Aralık: ana sayfadaki üç portföyün grafiği pencerede açılır (hazir/ana.json, b3) */
  function pen(k, dg) {
    var o = V && V.bolumler && V.bolumler.b3 && V.bolumler.b3[k], a = document.documentElement.classList.contains("tema-acik"); try { a = localStorage.getItem("py_tema") === "acik"; } catch (x) {} var n = (a ? 1 : 0) + (window.innerWidth < 620 ? 2 : 0); if (!o || !o[n]) { location.href = "/portfoylerimiz"; return; }
    var h = document.createElement("div"), S = h.attachShadow({ mode: "open" }), t = document.documentElement.style.overflow, kapa = function () { h.remove(); document.documentElement.style.overflow = t; document.removeEventListener("keydown", tus); dg.focus({ preventScroll: true }); }, tus = function (e) { if (e.key === "Escape") kapa(); };
    h.style.cssText = "position:fixed;inset:0;z-index:2147483000"; S.innerHTML = "<style>.fon{position:absolute;inset:0;display:grid;place-items:center;padding:14px;box-sizing:border-box;overflow:auto;background:" + (a ? "rgba(226,232,240,.8)" : "rgba(4,8,18,.8)") + ";font-family:Inter,system-ui,sans-serif}.kutu{position:relative;box-sizing:border-box;width:min(1000px,100%);max-height:94vh;overflow:auto;padding:16px 20px 18px;border-radius:18px;border:1px solid #c5a059;background:" + (a ? "#fff;color:#1e293b" : "#0b1220;color:#e2e8f0") + ";box-shadow:0 30px 80px rgba(0,0,0,.6)}.sg-bas{padding-right:50px;margin-bottom:6px}.sg-bas b{font-size:1.4rem;margin-right:8px}.sg-bas small{opacity:.75}.x{position:absolute;top:10px;right:12px;width:40px;height:40px;border-radius:50%;border:1px solid currentColor;background:none;color:inherit;font-size:18px;cursor:pointer}</style><div class='fon' role='dialog' aria-modal='true' aria-label='Portföy grafiği'><div class='kutu'><button type='button' class='x' aria-label='Kapat'>✕</button>" + o[n] + "</div></div>";
    S.querySelector(".x").onclick = kapa; S.querySelector(".fon").addEventListener("click", function (e) { if (e.target.classList.contains("fon")) kapa(); }); document.addEventListener("keydown", tus); document.documentElement.style.overflow = "hidden"; document.body.appendChild(h); S.querySelector(".x").focus({ preventScroll: true });
  }
  function basla() {
    if (!B().length) { if ((basla.n = (basla.n || 0) + 1) < 20) setTimeout(basla, 700); return; }
    try { pb = localStorage.getItem("py_pf_para") === "try" ? "try" : "usd"; dn = localStorage.getItem("py_pf_donem2") || "h"; } catch (e) {}
    yaz(); al(0); setInterval(yaz, 1500); setInterval(function () { if (!document.hidden) al(0); }, 900000);
    setTimeout(function () { B().forEach(function (k) { k.classList.add("taze"); }); }, 5000);
    document.addEventListener("click", function (e) { var b = e.target.closest && e.target.closest("[data-py-blok] [data-para],[data-py-blok] [data-don]"); if (!b) return; if (b.dataset.para) { pb = b.dataset.para; try { localStorage.setItem("py_pf_para", pb); } catch (x) {} } else { dn = b.dataset.don; try { localStorage.setItem("py_pf_donem2", dn); } catch (x) {} } pf(b.closest("[data-py-blok]")); });
    document.addEventListener("click", function (e) { var b = e.target.closest && e.target.closest("[data-py-blok] [data-b3]"); if (!b) return; if (b.classList.contains("bo3-g")) return pen(b.dataset.b3, b); var s = b.closest(".bo3-k"), ac = !s.classList.contains("ac"); [].forEach.call(s.parentNode.querySelectorAll(".bo3-k"), function (x) { var a = x === s && ac; x.classList.toggle("ac", a); x.querySelector(".bo3-s").setAttribute("aria-expanded", a); }); });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", basla); else basla();
})();


/* 23 Aralık: yan menü, Cep dışında bütün sayfalarda. Eski üst menüye dönmek için bu bölümü ve Hostinger customMeta içindeki "py-menu" bölümünü silin. */
(function () { if (window.top !== window) return; var s = document.createElement("script"); s.src = "https://piyasayorum.github.io/pano/araclar/menu.js?t=" + Math.floor(Date.now() / 300000); document.head.appendChild(s); })();


/* 27 Aralık (kullanıcı isteği): ana sayfadaki haftalık yazı oklu. Yazılar Hostinger'da düz metin durur (Google ikisini de okur): <div data-hafta="2026-12-28" data-tur="beklenti">, <div data-hafta="2026-12-21" data-tur="sonuc">, <div data-hafta="2026-12-21" data-tur="analiz"> (o haftanın eski yazısı); sıra yeniden eskiye. Başlık güne göre değişir. */
(function () {
  function gun(s, n) { var d = new Date(s + "T12:00:00Z"); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); }
  function kur() {
    var P = [].slice.call(document.querySelectorAll("div[data-hafta]")); if (P.length < 2) { if ((kur.n = (kur.n || 0) + 1) < 25) setTimeout(kur, 400); return; }
    var kap = P[0].parentNode; if (kap.querySelector(".hf-ok")) return;
    var b = new Date(Date.now() + 108e5).toISOString().slice(0, 10), i = 0, st = document.createElement("style"), u = document.createElement("div");
    st.textContent = ".hf-u{display:grid;grid-template-columns:48px minmax(0,1fr) 48px;gap:10px;align-items:center;margin:14px 0 8px;text-align:center}.hf-u h2{margin:0!important}.hf-u span{display:block;font-size:16px;color:#cbd5e1}.hf-ok{width:48px;height:48px;border-radius:50%;border:1px solid #c5a059;background:rgba(197,160,89,.12);color:#fde68a;font:700 26px/1 system-ui,sans-serif;cursor:pointer;padding:0 0 4px}.hf-ok:disabled{opacity:.28;cursor:default}.hf-ok:focus-visible{outline:3px solid #fde68a;outline-offset:2px}html.tema-acik .hf-u span{color:#334155}html.tema-acik .hf-ok{color:#7a5a12}@media(max-width:600px){.hf-u{gap:6px;grid-template-columns:44px minmax(0,1fr) 44px}.hf-u h2{font-size:22px!important}.hf-ok{width:44px;height:44px}}";
    document.head.appendChild(st); u.className = "hf-u"; kap.insertBefore(u, P[0]);
    var Y = P.filter(function (p) { return p.getAttribute("data-tur") === "sonuc"; }).map(function (p) { return p.getAttribute("data-hafta"); }).sort().pop() || "";
    var L = P.map(function (p) { var h = p.querySelector("h2"), t = p.getAttribute("data-hafta"), ad = h.textContent; if (h) h.style.display = "none"; var tur = p.getAttribute("data-tur"), gec = t === Y && b < gun(t, 14); if (tur === "beklenti") ad = b < t ? "Önümüzdeki hafta ne bekliyoruz?" : b <= gun(t, 4) ? "Bu hafta ne bekliyoruz?" : gec ? "Geçen hafta ne beklemiştik?" : t > Y ? "Bu hafta ne beklemiştik?" : "O hafta ne beklemiştik?"; else if (tur === "analiz") ad = gec ? "Geçen haftanın analizi" : "Haftanın analizi"; else ad = gec ? "Geçen hafta ne oldu?" : "O hafta ne oldu?"; return { p: p, ad: ad, ar: p.getAttribute("data-aralik") || "", s: h.getAttribute("style") || "" }; });
    function ok(y, ad) { var e = document.createElement("button"); e.type = "button"; e.className = "hf-ok"; e.textContent = y < 0 ? "‹" : "›"; e.setAttribute("aria-label", ad); e.onclick = function () { i = Math.max(0, Math.min(L.length - 1, i - y)); goster(); }; return e; }
    var sol = ok(-1, "Önceki hafta"), sag = ok(1, "Sonraki hafta"), or = document.createElement("div"), h = document.createElement("h2"), a = document.createElement("span"); h.setAttribute("style", L[0].s.replace(/display:\s*none;?/, "")); or.setAttribute("aria-live", "polite"); or.appendChild(h); or.appendChild(a); u.appendChild(sol); u.appendChild(or); u.appendChild(sag);
    function goster() { L.forEach(function (x, k) { x.p.style.display = k === i ? "" : "none"; }); h.textContent = L[i].ad; a.textContent = L[i].ar; sol.disabled = i >= L.length - 1; sag.disabled = i <= 0; }
    goster();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", kur); else kur();
})();
