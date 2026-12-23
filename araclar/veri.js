/* PiyasaYorum: yazıların içindeki rakamları tazeler. <span data-py="btc.son">…</span> → hazir/k/rakam.json. Rakam gelmezse yazıdaki son rakam kalır. */
(function () {
  function yaz(o) { document.querySelectorAll("[data-py]").forEach(function (e) { var p = (e.getAttribute("data-py") || "").split("."), v = o[p[0]] && o[p[0]][p[1]]; if (v && e.textContent !== v) e.textContent = v; }); }
  function al(i) { var A = ["https://piyasayorum.github.io/pano/hazir/k/rakam.json", "https://raw.githubusercontent.com/piyasayorum/pano/main/hazir/k/rakam.json"]; if (i >= A.length) return; fetch(A[i] + "?t=" + Math.floor(Date.now() / 300000)).then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (o) { yaz(o); var n = 0, z = setInterval(function () { yaz(o); if (++n > 40) clearInterval(z); }, 1500); }).catch(function () { al(i + 1); }); }
  function basla() { if (document.querySelector("[data-py]")) al(0); else if ((basla.n = (basla.n || 0) + 1) < 20) setTimeout(basla, 700); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", basla); else basla();
})();
