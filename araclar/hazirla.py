# PiyasaYorum: ana sayfadaki kutularin hafif (kod calistirmayan) kopyasini hazirlar -> hazir/ana.json
# GitHub'da .github/workflows/hazirla.yml ile kendiliginden calisir. Panonun kendisi degil, yalnizca ekrana cikan sonuc yazilir.
import asyncio, datetime, json, os, re, sys
from playwright.async_api import async_playwright
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from yazicss import yazi_css
KOK = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PANO = open(os.path.join(KOK, "index.html"), encoding="utf-8").read()
CIKTI = os.path.join(KOK, "hazir", "ana.json")
ADRES = "https://piyasayorum.com/hazirla?tam=1"
HAZIR = {
  "vitrin": "document.querySelectorAll('#miniKart .vt-k.ileri').length >= 16",
  "bolumler": "document.querySelectorAll('#miniKart .bo-pf-s').length >= 6 && document.querySelectorAll('#miniKart .bo-hs-s').length >= 3 && !document.querySelector('#miniKart .bo-yuk')",
  "dortlu": "[...document.querySelectorAll('#miniKart .db-c')].filter(e => e.textContent.trim()).length === 4",
  "portfoy": "document.querySelectorAll('#miniKart .pf-k').length >= 5 && !!document.querySelector('#miniKart .pf-svg') && !document.querySelector('#miniKart .pf-yuk')",
}
# 26 Aralik: cuma kapanisindan yeni haftanin tahmini yazilana kadar kartlarda "Beklenti yakinda" yazar; is durmasin, kopya canlidaki gibi alinir (karne rozeti = veriler geldi)
GEVSEK = {"vitrin": "document.querySelectorAll('#miniKart .vt-k').length >= 16 && !!document.querySelector('#miniKart .vt-karne') && !/kleniyor/.test(document.querySelector('#miniKart').innerText)"}
# B plani: canli veri gelmezse kutularda gosterilecek son calisan hal -> hazir/yedek.json (bir kutu hazirlanamazsa eskisi korunur)
YEDEK = {
  "nabiz": "!!document.querySelector('#miniKart .pn-kisa .hp-skor') && document.querySelector('#miniKart').innerText.length > 1500",
  "takvim": "!!document.querySelector('#miniKart .yt-k') && !!document.querySelector('#miniKart .vt-bizim') && !!document.querySelector('#miniKart .vt-yon')",
  "hisse": "document.querySelectorAll('#miniKart .hr[data-ara]').length >= 10",
}
# Ayri dosyalar: her kutunun kendi kucuk kopyasi -> hazir/k/<ad>.json. (ad, MOD, sayfa adresi, hazir kosulu, canlida beklenen oge)
_AY = " && !!document.querySelector('#miniKart .mk-ay')"
_K = "document.querySelectorAll('#miniKart .mk-gun').length >= 2 && !!document.querySelector('#miniKart .mk-ay') && !/hafta başında açıklanır|ükleniyor/.test(document.querySelector('#miniKart').innerText)"
_KH = "!!document.querySelector('#miniKart .mk-hf, #miniKart .mk-hafta')"
_L = "document.querySelector('#miniKart').innerText.length > 150 && !/kleniyor/.test(document.querySelector('#miniKart').innerText)"
_T = "document.querySelectorAll('td .day-card, td').length > 6 && !!document.querySelector('table') && /Gerçekleşme/.test(document.body.innerText)"
_P = {"ndx": "nasdaq-us-tech-100", "spx": "sp-500-endeksi-yorum", "gold": "ons-altin-yorum", "gram": "gram-altin-yorum", "silver": "gumus-yorum", "btc": "bitcoin-yorum", "dxy": "dolar-endeksi-dxy", "us10y": "abd-tahvilleri", "oil": "petrol-brent-and-wti"}
AYRI = [("kart-" + k, "kart", v, f"{_K if k != 'gram' else _K.replace(_AY, '')} && {_KH}", ".mk-gun") for k, v in _P.items()]
AYRI += [("lig-" + k, "lig", v, _L, "div") for k, v in _P.items()]
AYRI += [("krsen", "krsen", "bitcoin-yorum", "document.querySelectorAll('#miniKart table tr').length >= 4 && !!document.querySelector('#miniKart .sg-svg')", "table"), ("kripto", "kripto", "bitcoin-yorum", "document.querySelectorAll('#miniKart table tr').length >= 0 && document.querySelector('#miniKart').innerText.length > 2500 && !/kleniyor/.test(document.querySelector('#miniKart').innerText)", "svg")]
AYRI += [("kripto-" + k.lower(), f"kripto:{k}/USD", v, "document.querySelector('#miniKart').innerText.length > 900 && !/kleniyor/.test(document.querySelector('#miniKart').innerText)", "table") for k, v in {"ETH": "ethereum-yorum", "XRP": "xrp-yorum", "BNB": "bnb-yorum", "SOL": "solana-yorum", "TRX": "tron-yorum", "ADA": "cardano-yorum", "ZEC": "zcash-yorum"}.items()]
AYRI += [("hisse", "hisse", "abd-hisse-senetleri", YEDEK["hisse"], ".hr[data-ara]"), ("takvim", "takvim", "ekonomi-takvimi", YEDEK["takvim"], ".vt-bizim"), ("para", "para", "paranin-nabzi", "document.querySelector('#miniKart').innerText.length > 4000 && !/ükleniyor/.test(document.querySelector('#miniKart').innerText)", ".hp-skor")]
AYRI += [("tam-" + k, "", _P[k], _T, ".as-line") for k in ("ndx", "spx", "dxy", "us10y", "oil")] + [("tam-vix", "", "vix-korku-endeksi", _T, ".as-line"), ("tam", "", "piyasa-durumu", _T, ".as-line")]
RAKAM = """() => { const m = e => e ? e.innerText.replace(/\\s+/g, ' ').trim() : ''; const G = [...document.querySelectorAll('#miniKart .mk-gun')], g = G.find(x => /kapanışı/.test(m(x))), t = G.find(x => /beklentimiz/.test(m(x))), o = {};
  if (g) { o.gun = m(g.querySelector('.mk-tar')).replace(' kapanışı', ''); o.son = m(g.querySelector('.px')); o.degisim = m(g.querySelector('.pc')); } if (t) { o.tgun = m(t.querySelector('.mk-tar')).replace(' beklentimiz', ''); o.tpx = m(t.querySelector('.px')); o.tyon = m(t.querySelector('.pc')); } const tt = G.find(x => x.classList.contains('tatil')); if (!t && tt) { o.tgun = m(tt.querySelector('.mk-tar')); o.tpx = 'tatil, piyasa kapalı'; o.tyon = ''; }
  const h = document.querySelector('#miniKart .mk-hf b, #miniKart .mk-hafta b'); if (h) o.hedef = m(h).split(' ')[0].replace('%', ''); const A = [...document.querySelectorAll('#miniKart .mk-ay:not(.mk-hafta) > div')].slice(0, 2).map(x => [m(x.querySelector('span')), m(x.querySelector('b')).split(' ')[0].replace('%', '')]); if (A[0]) { o.ay1 = A[0][0]; o.ay1px = A[0][1]; } if (A[1]) { o.ay2 = A[1][0]; o.ay2px = A[1][1]; } return o; }"""
TOPLA = r"""() => { // kullanilan stil kurallarini ayiklar, golge kutuya (shadow DOM) uyarlar
  const kok = document.getElementById("miniKart"), anim = new Set();
  const tam = !!document.getElementById("mkTam"); // tam panoda body/html siniflari ic kutuya (mkTam) tasinir
  const T0 = q => !tam ? q : q.replace(/^html((?:\.(?!tema-acik)[\w-]+|:not\([^)]*\))+)\s+body/, "body$1").replace(/^html((?:\.(?!tema-acik)[\w-]+|:not\([^)]*\))+)/, "#mkTam$1").replace(/(^|\s)body(?=[\s.:#>]|$)/, "$1#mkTam");
  const uyar = q => T0(q).replace(/html\.tema-acik/g, ":host([data-tema='acik'])").replace(/:root|^html$/g, ":host").replace(/^body(\.mini)?\s*/, "");
  const tutar = q => { const t = T0(q).replace(/html\.tema-acik|body\.mini|^html\s|^body\s/g, "").replace(/::?(before|after|marker|placeholder|-webkit-[\w-]+)/g, "").replace(/:(hover|focus-visible|focus-within|focus|active|visited)/g, "").trim();
    if (!t || t === "*" ) return q.includes("*"); if (/^(html|body|:root)$/.test(t)) return false; try { return kok.matches(t) || !!kok.querySelector(t); } catch (e) { return false; } };
  const gez = R => { let o = ""; for (const r of R) { if (r.type === 1) { const S = r.selectorText.split(/,(?![^(]*\))/).map(x => x.trim()); if (S.length === 1 && S[0] === ":root") { o += ":host{" + r.style.cssText + "}"; continue; } const k = S.filter(tutar).map(uyar).filter(Boolean); if (k.length) { o += k.join(",") + "{" + r.style.cssText + "}"; const a = r.style.animationName; if (a) a.split(",").forEach(x => anim.add(x.trim())); } }
      else if (r.type === 4) { const i = gez(r.cssRules); if (i) o += "@media " + r.conditionText + "{" + i + "}"; } } return o; };
  let css = ""; for (const s of document.styleSheets) { try { css += gez(s.cssRules); } catch (e) {} }
  for (const s of document.styleSheets) { try { for (const r of s.cssRules) if (r.type === 7 && anim.has(r.name)) css += r.cssText; } catch (e) {} }
  const b = getComputedStyle(document.body); return { css: `:host{display:block!important;color-scheme:dark;font-family:${b.fontFamily};line-height:${b.lineHeight};color:${b.color};text-align:left}` + css };
}"""
def nabiz_hafta():
  """24 Aralik: nabiz grafiginin 5 gunluk hali. Google sekmeleri 15 dakikalik mumlarin yalniz son gunlerini tutar; burada biriktirilir -> hazir/k/nabizhafta.json (son 15 gun; 30 Aralik: gecen haftanin nabiz ortalamasi hafta sonunda da eksiksiz olsun)"""
  import csv, io, urllib.request
  yol = os.path.join(KOK, "hazir", "k", "nabizhafta.json")
  try: o = json.load(open(yol, encoding="utf-8"))
  except Exception: o = {}
  def oku(ad): return list(csv.reader(io.StringIO(urllib.request.urlopen("https://docs.google.com/spreadsheets/d/1NNWuWoloRnfT0Cb15yoi-6WQwolKv03jHlMxRFu1UnY/gviz/tq?tqx=out:csv&headers=0&sheet=" + ad, timeout=30).read().decode("utf-8"))))
  def say(x):
    try: return float(str(x).strip().replace(",", "."))
    except ValueError: return None
  G = {r[0]: r for r in o.get("g", [])}; N = {r[0]: r for r in o.get("n", [])}; V = dict(o.get("vix", {}))
  for r in oku("Gece"):
    if re.match(r"^\d{4}-\d\d-\d\d \d\d:\d\d$", r[0]) and len(r) >= 11: G[r[0]] = [r[0]] + [say(x) for x in r[1:11]]
  for r in oku("NabizGun"):
    if re.match(r"^\d{4}-\d\d-\d\d \d\d:\d\d", r[0]) and all((say(x) or 0) > 0 for x in r[1:5]): N[r[0]] = [r[0]] + [say(x) for x in r[1:5]]
  for r in oku("Nabiz"):
    if r[0] == "VIX" and (say(r[3]) or 0) > 5: V[r[2][:10]] = say(r[3])
  sinir = (datetime.datetime.now(datetime.timezone.utc) - datetime.timedelta(days=15)).strftime("%Y-%m-%d")
  o = {"g": [G[k] for k in sorted(G) if k >= sinir], "n": [N[k] for k in sorted(N) if k >= sinir], "vix": {k: V[k] for k in sorted(V) if k >= sinir}}
  json.dump(o, open(yol, "w", encoding="utf-8"), separators=(",", ":")); print("nabizhafta", len(o["g"]), len(o["n"]), o["vix"])
def balina_gecmis():
  """30 Aralik (kullanici): balinalarin yukselis payi. "Balinalar" sekmesi yalniz son olcumu tutar; her calismada burada biriktirilir -> hazir/k/balina.json (60 gun). Site ve alarm.js okur."""
  import csv, io, urllib.request
  yol = os.path.join(KOK, "hazir", "k", "balina.json")
  o = json.load(open(yol, encoding="utf-8")) # okunamazsa hata verir: eski kayit ezilmez
  R = csv.reader(io.StringIO(urllib.request.urlopen("https://docs.google.com/spreadsheets/d/1NNWuWoloRnfT0Cb15yoi-6WQwolKv03jHlMxRFu1UnY/gviz/tq?tqx=out:csv&headers=0&sheet=Balinalar", timeout=30).read().decode("utf-8")))
  H, HZ, tl, ts, tn = {"AAPL", "NVDA", "MSFT", "GOOGL", "AMZN", "META", "AVGO", "TSLA", "ANT", "SPCX"}, "", 0, 0, 0; Y = {}
  for r in R:
    if len(r) < 5 or not re.match(r"^\d{4}-\d\d-\d\d \d\d:\d\d", r[4]): continue
    try: p, l, k = float(r[1]), float(r[2]), float(r[3])
    except ValueError: continue
    Y[r[0]] = [r[4][:16], round(p)] + ([round(100 * l / (l + k), 1)] if l + k > 0 else []); HZ = max(HZ, r[4][:16])
    if r[0] in H: tl += l; ts += k; tn += 1
  if tn >= 3: Y["HISSE"] = [HZ, round(100 * tl / (tl + ts)), round(100 * tl / (tl + ts), 1)]
  sinir = (datetime.datetime.now(datetime.timezone.utc) - datetime.timedelta(days=60)).strftime("%Y-%m-%d")
  for k, v in Y.items():
    L = [x for x in o.get(k, []) if x[0] >= sinir]
    if not L or v[0] > L[-1][0]: L.append(v)
    o[k] = L
  json.dump(o, open(yol, "w", encoding="utf-8"), separators=(",", ":")); print("balina", {k: len(v) for k, v in o.items()})
async def main():
  try: balina_gecmis()
  except Exception as e: print("BALINA GECMISI ALINAMADI", str(e)[:150])
  try: nabiz_hafta()
  except Exception as e: print('NABIZHAFTA ALINAMADI', str(e)[:150])
  sonuc = {}
  async with async_playwright() as p:
    ayar = {"args": ["--no-sandbox"]}
    if os.environ.get("CHROME"): ayar["executable_path"] = os.environ["CHROME"]
    b = await p.chromium.launch(**ayar)
    ctx = await b.new_context(viewport={"width": 1224, "height": 900}, timezone_id="Europe/Istanbul", locale="tr-TR")
    for mod, kosul in HAZIR.items():
      sf = await ctx.new_page()
      govde = PANO.replace("<head>", f'<head><script>window.PY_MINI="{mod}";</script>', 1)
      await sf.route("https://piyasayorum.com/**", lambda r, g=None, govde=govde: r.fulfill(body=govde, content_type="text/html; charset=utf-8"))
      if os.environ.get("DENEME"): await sf.add_init_script(open(os.environ["DENEME"], encoding="utf-8").read())
      await sf.goto(ADRES, wait_until="domcontentloaded")
      if os.environ.get("DENEME"): await sf.wait_for_timeout(1500); await sf.evaluate("window.__dene && window.__dene()")
      try: await sf.wait_for_function(kosul, timeout=45000 if mod in GEVSEK else 90000)
      except Exception:
        if mod not in GEVSEK: raise
        await sf.wait_for_function(GEVSEK[mod], timeout=45000); print("gevsek kosul", mod)
      if mod == "vitrin":
        try: await sf.wait_for_selector('#miniKart .vt-karne', timeout=25000, state='attached')
        except Exception: pass # karne rozeti yoksa kopya yine yazilir
      await sf.wait_for_timeout(4000)
      kopya = {}
      if mod == "bolumler": # donem ve $/TL dugmeleri icin butun gorunumler onceden hazirlanir
        for para in ("usd", "try"):
          for don in ("h", "1", "3", "6", "r"):
            kopya[f"{para}-{don}"] = await sf.evaluate("([p, d]) => { pfParaSec(p); pfDonemSec(d); renderMini(); return document.querySelector('#miniKart .bo-pf').outerHTML; }", [para, don])
        await sf.evaluate("() => { pfParaSec('usd'); pfDonemSec('h'); renderMini(); }")
      html = await sf.evaluate("() => document.getElementById('miniKart').innerHTML")
      stil = await sf.evaluate(TOPLA)
      temiz = lambda h: re.sub(r'onclick="pfParaSec\(\'(\w+)\'\)"', r'data-para="\1"', re.sub(r'onclick="pfDonemSec\(\'(\w+)\'\)"', r'data-don="\1"', re.sub(r'onclick="bo3(?:Sec|Grafik)\(\'(\w+)\'\)"', r'data-b3="\1"', h)))
      if mod == "portfoy": html = re.sub(r' on\w+="[^"]*"', "", html) # tiklamalar canli surum yerine gecince calisir
      sonuc[mod] = {"html": temiz(html), "css": stil["css"]}
      if mod in ("vitrin", "bolumler"): sonuc[mod]["ycss"] = yazi_css(mod, stil["css"]) # ana sayfada duz yazi olarak duran bolumler (araclar/veri.js tazeler)
      if mod == "bolumler": sonuc[mod]["b3"] = await sf.evaluate("() => Object.fromEntries(PF_SECIM.map(p => [p.k, bo3PenL(p.k)]))") # uc portfoyun grafik penceresi (veri.js acar)
      if mod == "portfoy": sonuc[mod]["canli"] = ".pf-svg" # canli surumde bu gorununce kopya yerini ona birakir
      # emniyet: kopya, asliyla ayni boyda gorunmuyorsa (stil bozulduysa) yayina cikmaz; eski saglam kopya kalir
      asil = await sf.evaluate("() => Math.round(document.getElementById('miniKart').getBoundingClientRect().height)")
      dn = await ctx.new_page(); await dn.set_content("<body style='margin:0'><div id='k'></div></body>")
      boy = await dn.evaluate("""([h, c]) => { const k = document.getElementById('k'), S = k.attachShadow({ mode: 'open' }); S.innerHTML = '<style>' + c + '</style><div id="miniKart">' + h + '</div>'; return Math.round(k.getBoundingClientRect().height); }""", [sonuc[mod]["html"], sonuc[mod]["css"]])
      await dn.close(); print("boy", mod, asil, boy)
      if asil < 40 or abs(boy - asil) > max(120, asil * 0.2): sys.exit(f"{mod}: kopyanin boyu asliyla uyusmuyor ({asil} / {boy}), yazilmadi")
      if kopya: sonuc[mod]["pf"] = {k: temiz(v) for k, v in kopya.items()}
      await sf.close()
    yol = os.path.join(KOK, "hazir", "yedek.json")
    try: ydk = json.load(open(yol, encoding="utf-8"))
    except Exception: ydk = {}
    for mod, kosul in YEDEK.items():
      sf = await ctx.new_page()
      try:
        govde = PANO.replace("<head>", f'<head><script>window.PY_MINI="{mod}";</script>', 1)
        await sf.route("https://piyasayorum.com/**", lambda r, g=None, govde=govde: r.fulfill(body=govde, content_type="text/html; charset=utf-8"))
        await sf.goto(ADRES, wait_until="domcontentloaded")
        await sf.wait_for_function(kosul, timeout=45000)
        await sf.wait_for_timeout(5000)
        h = await sf.evaluate("() => document.querySelector('#miniKart .ydk-not') ? '' : document.getElementById('miniKart').innerHTML")
        if not h or re.search(r"[Tt]welve|\bundefined\b|\bNaN\b", h): raise ValueError("icerik uygun degil")
        ydk[mod] = {"html": h, "t": datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")}
        print("yedek", mod, len(h))
      except Exception as e: print("YEDEK ALINAMADI", mod, str(e)[:120])
      try: await sf.close()
      except Exception: pass
    # ---- ayri dosyalar (biri olmazsa eskisi kalir, digerleri etkilenmez) ----
    KD = os.path.join(KOK, "hazir", "k"); os.makedirs(KD, exist_ok=True); rakam = {}
    try: rakam = json.load(open(os.path.join(KD, "rakam.json"), encoding="utf-8"))
    except Exception: pass
    kilit = asyncio.Semaphore(5)
    async def ayri(ad, mod, sayfa, kosul, canli):
      async with kilit:
        sf = await ctx.new_page()
        try:
          govde = PANO.replace("<head>", f'<head><script>window.PY_MINI="{mod}";</script>', 1) if mod else PANO
          await sf.route("https://piyasayorum.com/**", lambda r, g=None, govde=govde: r.fulfill(body=govde, content_type="text/html; charset=utf-8"))
          await sf.goto(f"https://piyasayorum.com/{sayfa}?tam=1", wait_until="domcontentloaded")
          await sf.wait_for_function(f"(() => {{ try {{ return {kosul}; }} catch (e) {{ return false; }} }})()", timeout=60000)
          await sf.wait_for_timeout(6000)
          await sf.evaluate("() => document.querySelectorAll('.ribbon').forEach(e => e.classList.add('on'))") # v655: başarı kurdeleleri yavaş belirir; kopyada hep görünür olsun
          if not mod: # tam pano: butun govde tek kutuya alinir, stiller buna gore ayiklanir
            await sf.evaluate("""() => { document.querySelectorAll('.modal-backdrop, #tfModal, #cepApp, .kasa-lay').forEach(e => e.remove()); const g = getComputedStyle(document.body), pd = g.padding; const k = document.createElement('div'), m = document.createElement('div'); k.id = 'miniKart'; m.id = 'mkTam'; m.className = (document.body.className + ' ' + document.documentElement.className.replace(/tema-acik/g, '')).trim(); [...document.body.children].forEach(e => { if (!/^(SCRIPT|STYLE)$/.test(e.tagName)) m.appendChild(e); }); k.appendChild(m); document.body.appendChild(k); document.body.className = ''; document.body.style.cssText = 'padding:0!important;margin:0!important'; m.style.cssText = 'padding:' + pd; }""")
          html = await sf.evaluate("""() => { document.querySelectorAll('#miniKart select').forEach(e => [...e.options].forEach((o, i) => o.toggleAttribute('selected', i === e.selectedIndex))); document.querySelectorAll('#miniKart input[type=checkbox], #miniKart input[type=radio]').forEach(e => e.toggleAttribute('checked', e.checked)); const k = document.getElementById('miniKart').cloneNode(true); k.querySelectorAll('script,style,.kasa-lay,.coins,.vis-rain').forEach(e => e.remove()); k.querySelectorAll('*').forEach(e => { for (const a of [...e.attributes]) if (/^on/.test(a.name)) { if (a.name === 'onclick') e.setAttribute('data-ol', a.value); else if (!e.hasAttribute('data-ol')) e.setAttribute('data-ol', ''); e.removeAttribute(a.name); } }); return (k.getAttribute('style') ? '<div style="' + k.getAttribute('style').replace(/"/g, "'") + '">' + k.innerHTML + '</div>' : k.innerHTML); }""")
          css = (await sf.evaluate(TOPLA))["css"]
          # olculer ekrana degil kutunun kendi genisligine gore uygulansin (canlida kutu kendi penceresindeydi)
          css = re.sub(r"@media ((?:\((?:max|min)-width: ?[\d.]+px\)(?: and )?)+)\{", r"@container \1{", css).replace(":host{display:block!important;", ":host{display:block!important;container-type:inline-size;", 1)
          if re.search(r"[Tt]welve|\bundefined\b|\bNaN\b", html): raise ValueError("icerik uygun degil")
          asil = await sf.evaluate("() => Math.round(document.getElementById('miniKart').getBoundingClientRect().height)"); gen = await sf.evaluate("() => Math.round(document.getElementById('miniKart').getBoundingClientRect().width)")
          dn = await ctx.new_page(); await dn.set_content("<body style='margin:0'><div id='k'></div></body>")
          boy = await dn.evaluate("""([h, c, w]) => { const k = document.getElementById('k'); k.style.width = w + 'px'; const S = k.attachShadow({ mode: 'open' }); S.innerHTML = '<style>' + c + '</style><div id="miniKart">' + h + '</div>'; return Math.round(k.getBoundingClientRect().height); }""", [html, css, gen])
          await dn.close()
          if asil < 40 or abs(boy - asil) > max(120, asil * 0.2): raise ValueError(f"boy uyusmuyor {asil} / {boy}")
          if mod == "kart": rakam[ad[5:]] = await sf.evaluate(RAKAM)
          if mod == "takvim": rakam.update(await sf.evaluate("() => vtRakam()"))
          if mod == "takvim":
            try: # 23 Aralık: biten haftaların başarı oranı (grafiklerdeki "BAŞARI ORANIMIZ" buradan okunur; hesap panonun kendisidir)
              kar = await sf.evaluate("""async () => { const o = {}, b = new Date(Date.now() + 3 * 36e5), g = (b.getUTCDay() + 6) % 7; b.setUTCDate(b.getUTCDate() - g); for (let n = 0; n < 7; n++) { const k = new Date(b.getTime() - n * 7 * 864e5).toISOString().slice(0, 10); if (!sheetWeeks[k] || weekStatus(k) !== "past") continue; try { await ensureMarket(k); } catch (e) {} ASSET_DEFS.forEach(a => { const r = karneSatir(a, k); if (r.bas === null || !r.kap || !r.hedef) return; (o[a.id] = o[a.id] || {})[k] = [r.bas, r.ok ? 1 : 0, +r.hedef.toFixed(4), +r.kap.toFixed(4)]; }); } return o; }""")
              if kar: rakam["kar"] = kar
            except Exception as e: print("karne okunamadi", str(e)[:200])
            try: # 25 Aralık: katılımcıların haftalık başarı puanı; üyelik sunucusu balina payını buradan okur. Eski haftalar silinmez.
              bs = await sf.evaluate("() => balBasari()"); by = os.path.join(KD, "basari.json")
              if bs is not None:
                eh = json.load(open(by, encoding="utf-8"))["h"] if os.path.exists(by) else {}
                eh.update(bs)
                try: tb = await sf.evaluate("() => haftaTebrik()")
                except Exception as e: tb = None; print("tebrik", str(e)[:120])
                tb = tb or (json.load(open(by, encoding="utf-8")).get("t") if os.path.exists(by) else None)
                ek = {} # 26 Aralık: haftanın varlık birincileri (y) ve onaylanmış üye yorumları (m); okunamazsa eskisi kalır
                for an, ks in (("y", "() => haftaBirinci()"), ("m", "() => yhCek()")):
                  try: ek[an] = await sf.evaluate(ks)
                  except Exception as e: ek[an] = None; print("yorum hakki", an, str(e)[:120])
                  if ek[an] is None: ek[an] = json.load(open(by, encoding="utf-8")).get(an) if os.path.exists(by) else None
                json.dump({"h": dict(sorted(eh.items())), "t": tb, "y": ek["y"], "m": ek["m"]}, open(by, "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":")); print("basari", len(eh), "hafta")
            except Exception as e: print("basari okunamadi", str(e)[:200])
          if mod == "hisse":
            try: # 26 Aralık: aylık hisse tahmini ilk yazıldığı günün tarihi ve fiyatıyla saklanır; hedef kaynağı (q) değişmedikçe ellenmez
              hk = await sf.evaluate("() => hsAyKayit()"); hy = os.path.join(KD, "hissetahmin.json"); eski = json.load(open(hy, encoding="utf-8")) if os.path.exists(hy) else {}
              for ay, S in hk.items():
                for k, x in S.items():
                  if eski.setdefault(ay, {}).get(k, {}).get("q") != x["q"]: eski[ay][k] = x
              json.dump(dict(sorted(eski.items())), open(hy, "w", encoding="utf-8"), separators=(",", ":")); print("hissetahmin", {k: len(v) for k, v in eski.items()})
            except Exception as e: print("hisse tahmini saklanamadi", str(e)[:200])
          json.dump({"t": datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"), "html": html, "css": css, "canli": canli}, open(os.path.join(KD, ad + ".json"), "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
          print("ayri", ad, asil, boy, len(html) + len(css))
        except Exception as e: print("AYRI ALINAMADI", ad, str(e)[:160].replace("\n", " "))
        try: await sf.close()
        except Exception: pass
    await asyncio.gather(*[ayri(*x) for x in AYRI])
    try: # 30 Aralik: kosede tutulan kucuk pencere (kose.js) icin bugunku hava: {"Bitcoin": ["\u2600\ufe0f", "37\u00b0", "beklenti"]}
      hv = {re.sub("&amp;", "&", m[2].strip()): [m[0].strip(), re.sub(r"<[^>]+>", "", m[1]).strip()] for m in re.findall(r'<span class="ik">([^<]+)</span><span class="dr">(.*?)</span></div><div class="ad">([^<]+)</div>', sonuc["vitrin"]["html"], re.S)}
      if hv: rakam["hava"] = hv
    except Exception as e: print("hava", str(e)[:100])
    json.dump(rakam, open(os.path.join(KD, "rakam.json"), "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
    os.makedirs(os.path.dirname(yol), exist_ok=True)
    json.dump(ydk, open(yol, "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
    await b.close()
  for m, v in sonuc.items():
    if re.search(r"[Tt]welve|\bundefined\b|\bNaN\b", v["html"]): sys.exit(f"{m}: hatali icerik, kopya yazilmadi")
  sonuc["t"] = datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
  sonuc["surum"] = int(re.search(r"APP_VERSION (\d+)", PANO).group(1)) if re.search(r"APP_VERSION (\d+)", PANO) else 0
  os.makedirs(os.path.dirname(CIKTI), exist_ok=True)
  json.dump(sonuc, open(os.environ.get("CIKTI", CIKTI), "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
  print({k: len(json.dumps(v)) for k, v in sonuc.items() if isinstance(v, dict)})
def kredi():
  """24 Aralık: ABD Merkez Bankası'nın aylık kredi farkı serisi (GZ credit spread, kamu malı). Olmazsa eski dosya kalır."""
  import urllib.request
  KD = os.path.join(KOK, "hazir", "k")
  try:
    q = urllib.request.Request("https://www.federalreserve.gov/econres/notes/feds-notes/ebp_csv.csv", headers={"User-Agent": "Mozilla/5.0 (piyasayorum.com)"})
    L = [l.split(",") for l in urllib.request.urlopen(q, timeout=40).read().decode().strip().splitlines()]
    i = [x.strip() for x in L[0]].index("gz_spread"); R = [(l[0][:7], round(float(l[i]), 2)) for l in L[1:]]
    if len(R) < 640 or R[0][0] != "1973-01" or not all(0 < v < 15 for _, v in R): raise ValueError("beklenmeyen veri")
    json.dump({"ilk": R[0][0], "son": R[-1][0], "v": [v for _, v in R]}, open(os.path.join(KD, "kredi.json"), "w"), separators=(",", ":")); print("kredi", R[-1])
  except Exception as e: print("KREDI ALINAMADI", str(e)[:200])
def resmi():
  """24 Aralık: devam eden işsizlik başvuruları. Geçmiş veri-uzun.json'da; yeni haftalar kendi tablomuzdaki Takvim sekmesinden eklenip burada biriktirilir."""
  import urllib.request, csv, io
  yol = os.path.join(KOK, "hazir", "k", "resmi.json")
  try:
    T = lambda x: datetime.date.fromisoformat(x)
    G = json.load(open(os.path.join(KOK, "araclar", "veri-uzun.json"), encoding="utf-8"))["devam"]; D = {T(G["ilk"]) + datetime.timedelta(7 * i): v for i, v in enumerate(G["v"])}
    if os.path.exists(yol):
      E = json.load(open(yol))["devam"]; [D.setdefault(T(E["ilk"]) + datetime.timedelta(7 * i), v) for i, v in enumerate(E["v"])]
    u = "https://docs.google.com/spreadsheets/d/1NNWuWoloRnfT0Cb15yoi-6WQwolKv03jHlMxRFu1UnY/gviz/tq?tqx=out:csv&headers=1&sheet=Takvim"
    for r in csv.reader(io.StringIO(urllib.request.urlopen(u, timeout=40).read().decode())):
      if len(r) > 8 and r[0] == "Continuing Jobless Claims" and re.match(r"^\d+(\.\d+)?$", r[8].strip()):
        g = T(r[2][:10]); s = g - datetime.timedelta((g.weekday() + 2) % 7 + 7); v = round(float(r[8])) # açıklanan perşembe (ya da çarşamba) → iki önceki cumartesi
        if 500 < v < 30000 and max(D) < s <= max(D) + datetime.timedelta(7): D[s] = v
        if re.match(r"^\d+(\.\d+)?$", r[6].strip()) and s - datetime.timedelta(7) in D: D[s - datetime.timedelta(7)] = round(float(r[6]))
    K = sorted(D); json.dump({"devam": {"ilk": str(K[0]), "son": str(K[-1]), "v": [D[k] for k in K]}}, open(yol, "w"), separators=(",", ":")); print("devam", K[-1], D[K[-1]], len(K))
  except Exception as e: print("DEVAM ALINAMADI", str(e)[:200])
asyncio.run(main())

def metal():
  """24 Aralık: altın, gümüş ve gram altının aylık ortalamaları (Dünya Bankası Pink Sheet, CC BY 4.0; dolar/TL Avrupa Merkez Bankası). reel-grafik.js okur. Olmazsa eski dosya kalır."""
  KD = os.path.join(KOK, "hazir", "k")
  try:
    import urllib.request, csv, io
    def al(u): return urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": "Mozilla/5.0"}), timeout=40).read().decode()
    def oku(u): return {r[0][:7]: float(r[-1]) for r in list(csv.reader(io.StringIO(al(u))))[1:] if r and r[0][:4] >= "2023"}
    G = oku("https://raw.githubusercontent.com/datasets/gold-prices/main/data/monthly.csv"); S = oku("https://raw.githubusercontent.com/datasets/silver-prices/main/data/monthly.csv")
    K = {}
    for r in csv.DictReader(io.StringIO(al("https://data-api.ecb.europa.eu/service/data/EXR/M.TRY+USD.EUR.SP00.A?startPeriod=2023-12&format=csvdata&detail=dataonly"))): K[(r["CURRENCY"], r["TIME_PERIOD"])] = float(r["OBS_VALUE"])
    A = []; y, m = 2023, 12
    while True:
      k = "%d-%02d" % (y, m)
      if not (k in G and k in S and ("TRY", k) in K and ("USD", k) in K): break
      A.append((G[k], S[k], round(G[k] * K[("TRY", k)] / K[("USD", k)] / 31.1035))); y, m = (y + 1, 1) if m == 12 else (y, m + 1)
    if len(A) < 36 or not all(500 < a[0] < 20000 and 5 < a[1] < 500 for a in A): raise ValueError("metal verisi eksik")
    json.dump({"ilk": "2023-12", "gold": [a[0] for a in A], "silver": [a[1] for a in A], "gram": [a[2] for a in A]}, open(os.path.join(KD, "metal.json"), "w"), separators=(",", ":")); print("metal", len(A), A[-1])
  except Exception as e: print("metal okunamadi:", e)

def ayson():
  """24 Aralık: ay sonu değerleri (26 Aralık: Bitcoin ve S&P 500 de). rakam.json'daki son kapanış, ait olduğu aya yazılır; ayın son yazılanı ay sonudur. reel-grafik.js okur."""
  KD = os.path.join(KOK, "hazir", "k"); AY = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"]
  for ad, alt, ust in (("ndx", 5000, 200000), ("spx", 1500, 50000), ("btc", 3000, 2000000)):
    yol = os.path.join(KD, ad + "ay.json")
    try:
      r = json.load(open(os.path.join(KD, "rakam.json"), encoding="utf-8"))[ad]; v = round(float(re.sub(r"[^\d,]", "", r["son"]).replace(",", ".")))
      m = next(i + 1 for i, a in enumerate(AY) if a in r["gun"]); s = datetime.date.today(); y = s.year - (1 if m > s.month else 0)
      if not alt < v < ust: raise ValueError(v)
      N = json.load(open(yol)) if os.path.exists(yol) else {}; N["%d-%02d" % (y, m)] = v; json.dump(N, open(yol, "w"), separators=(",", ":")); print(ad + "ay", N)
    except Exception as e: print("AY SONU YAZILAMADI", ad, str(e)[:200])

kredi()
metal()
ayson()
resmi()
# v3
