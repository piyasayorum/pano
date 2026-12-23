# PiyasaYorum: ana sayfadaki kutularin hafif (kod calistirmayan) kopyasini hazirlar -> hazir/ana.json
# GitHub'da .github/workflows/hazirla.yml ile kendiliginden calisir. Panonun kendisi degil, yalnizca ekrana cikan sonuc yazilir.
import asyncio, datetime, json, os, re, sys
from playwright.async_api import async_playwright
KOK = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PANO = open(os.path.join(KOK, "index.html"), encoding="utf-8").read()
CIKTI = os.path.join(KOK, "hazir", "ana.json")
ADRES = "https://piyasayorum.com/hazirla?tam=1"
HAZIR = {
  "vitrin": "document.querySelectorAll('#miniKart .vt-k.ileri').length >= 16",
  "bolumler": "document.querySelectorAll('#miniKart .bo-pf-s').length >= 6 && document.querySelectorAll('#miniKart .bo-hs-s').length === 3 && !document.querySelector('#miniKart .bo-yuk')",
  "dortlu": "[...document.querySelectorAll('#miniKart .db-c')].filter(e => e.textContent.trim()).length === 4",
  "portfoy": "document.querySelectorAll('#miniKart .pf-k').length >= 5 && !!document.querySelector('#miniKart .pf-svg') && !document.querySelector('#miniKart .pf-yuk')",
}
# B plani: canli veri gelmezse kutularda gosterilecek son calisan hal -> hazir/yedek.json (bir kutu hazirlanamazsa eskisi korunur)
YEDEK = {
  "nabiz": "!!document.querySelector('#miniKart .pn-kisa .hp-skor') && document.querySelector('#miniKart').innerText.length > 1500",
  "takvim": "!!document.querySelector('#miniKart .vt-bizim')",
  "hisse": "document.querySelectorAll('#miniKart .hr[data-ara]').length >= 10",
}
TOPLA = r"""() => { // kullanilan stil kurallarini ayiklar, golge kutuya (shadow DOM) uyarlar
  const kok = document.getElementById("miniKart"), anim = new Set();
  const uyar = q => q.replace(/html\.tema-acik/g, ":host([data-tema='acik'])").replace(/:root|^html$/g, ":host").replace(/^body(\.mini)?\s*/, "");
  const tutar = q => { const t = q.replace(/html\.tema-acik|body\.mini|^html\s|^body\s/g, "").replace(/::?(before|after|marker|placeholder|-webkit-[\w-]+)/g, "").replace(/:(hover|focus-visible|focus-within|focus|active|visited)/g, "").trim();
    if (!t || t === "*" ) return q.includes("*"); if (/^(html|body|:root)$/.test(t)) return false; try { return kok.matches(t) || !!kok.querySelector(t); } catch (e) { return false; } };
  const gez = R => { let o = ""; for (const r of R) { if (r.type === 1) { const S = r.selectorText.split(/,(?![^(]*\))/).map(x => x.trim()); if (S.length === 1 && S[0] === ":root") { o += ":host{" + r.style.cssText + "}"; continue; } const k = S.filter(tutar).map(uyar).filter(Boolean); if (k.length) { o += k.join(",") + "{" + r.style.cssText + "}"; const a = r.style.animationName; if (a) a.split(",").forEach(x => anim.add(x.trim())); } }
      else if (r.type === 4) { const i = gez(r.cssRules); if (i) o += "@media " + r.conditionText + "{" + i + "}"; } } return o; };
  let css = ""; for (const s of document.styleSheets) { try { css += gez(s.cssRules); } catch (e) {} }
  for (const s of document.styleSheets) { try { for (const r of s.cssRules) if (r.type === 7 && anim.has(r.name)) css += r.cssText; } catch (e) {} }
  const b = getComputedStyle(document.body); return { css: `:host{display:block!important;color-scheme:dark;font-family:${b.fontFamily};line-height:${b.lineHeight};color:${b.color};text-align:left}` + css };
}"""
async def main():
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
      await sf.wait_for_function(kosul, timeout=90000)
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
      temiz = lambda h: re.sub(r'onclick="pfParaSec\(\'(\w+)\'\)"', r'data-para="\1"', re.sub(r'onclick="pfDonemSec\(\'(\w+)\'\)"', r'data-don="\1"', h))
      if mod == "portfoy": html = re.sub(r' on\w+="[^"]*"', "", html) # tiklamalar canli surum yerine gecince calisir
      sonuc[mod] = {"html": temiz(html), "css": stil["css"]}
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
asyncio.run(main())
