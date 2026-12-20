# Haftalık yazı grafiği (standart): son 4 haftanın günlük kapanışları (gerçek takvim) + bu haftanın senaryoları (noktalı)
import datetime as dt
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import matplotlib.dates as mdates
from matplotlib import font_manager as fm
for f in ["/usr/share/fonts/opentype/inter/Inter-Regular.otf", "/usr/share/fonts/opentype/inter/Inter-Bold.otf", "/usr/share/fonts/opentype/inter/Inter-SemiBold.otf"]:
    try: fm.fontManager.addfont(f)
    except Exception: pass
plt.rcParams["font.family"] = "Inter"
BG = "#0b1222"; GRID = "#1e293b"; TXT = "#e2e8f0"; MUT = "#94a3b8"; UP = "#34d399"; DN = "#f87171"
AY = ["Oca", "Şub", "Mar", "Nis", "May", "Haz", "Tem", "Ağu", "Eyl", "Eki", "Kas", "Ara"]
def tr(v, d=0): return f"{v:,.{d}f}".replace(",", "X").replace(".", ",").replace("X", ".")
def gun(d): return f"{d.day} {AY[d.month-1]}"

def ciz(dosya, baslik, alt, seri, renk, dec, birim, yukari, asagi, hafta_bas, son_gun, kaynak):
    xs = [dt.date(2026, int(k[:2]), int(k[3:])) for k, _ in seri]
    ys = [v for _, v in seri]
    fig = plt.figure(figsize=(12, 6.3), dpi=100, facecolor=BG)
    fig.text(0.05, 0.905, baslik, color=TXT, fontsize=28, fontweight="bold")
    fig.text(0.05, 0.845, alt, color=MUT, fontsize=14.5)
    ax = fig.add_axes([0.075, 0.15, 0.80, 0.62], facecolor=BG)
    # bu hafta alanı
    hb, hs = dt.date(*hafta_bas), dt.date(*son_gun)
    ax.axvspan(hb - dt.timedelta(hours=12), hs + dt.timedelta(hours=12), color="#c5a059", alpha=0.08, lw=0)
    ax.text(hb + (hs - hb) / 2, 1.0, "21–25 Aralık\nsenaryolarımız", transform=ax.get_xaxis_transform(), ha="center", va="top", color="#c5a059", fontsize=11.5, fontweight="semibold")
    # gerçek hareket
    ax.plot(xs, ys, color=renk, lw=2.8, zorder=3)
    ax.fill_between(xs, ys, min(ys + [asagi[0]]) - (max(ys) - min(ys)) * 0.25, color=renk, alpha=0.07)
    # en yüksek / en düşük / son
    i_hi, i_lo = ys.index(max(ys)), ys.index(min(ys))
    for i, etk, dy in [(i_hi, "En yüksek kapanış", 16), (i_lo, "En düşük kapanış", -14)]:
        if i == len(ys) - 1: continue  # son kapanışla aynıysa ayrıca yazma
        ax.scatter([xs[i]], [ys[i]], s=46, color=renk, zorder=4, edgecolor=BG, linewidth=1.5)
        kenar = i < 2
        ax.annotate(f"{etk}\n{tr(ys[i], dec)}{birim} · {gun(xs[i])}", (xs[i], ys[i]), textcoords="offset points", xytext=(10 if kenar else 0, dy), ha="left" if kenar else "center", va="bottom" if dy > 0 else "top", color=TXT, fontsize=10.5)
    ax.scatter([xs[-1]], [ys[-1]], s=70, color="#fde68a", zorder=5, edgecolor=BG, linewidth=1.5)
    son_etk = "Son kapanış (dönemin zirvesi)" if i_hi == len(ys) - 1 else "Son kapanış"
    ax.annotate(f"{son_etk}\n{tr(ys[-1], dec)}{birim} · {gun(xs[-1])}", (xs[-1], ys[-1]), textcoords="offset points", xytext=(-6, -34), ha="right", va="top", color="#fde68a", fontsize=11, fontweight="semibold")
    # senaryolar (noktalı)
    for (hedef, etk), c in [(yukari, UP), (asagi, DN)]:
        ax.plot([xs[-1], hs], [ys[-1], hedef], ls=(0, (2, 3)), lw=2.6, color=c, zorder=3)
        ax.scatter([hs], [hedef], s=40, color=c, zorder=4)
        ax.annotate(f"{etk}\n{tr(hedef, dec)}{birim}", (hs, hedef), textcoords="offset points", xytext=(10, 0), ha="left", va="center", color=c, fontsize=11, fontweight="semibold", annotation_clip=False)
    lo = min(ys + [asagi[0]]); hi = max(ys + [yukari[0]]); pad = (hi - lo) * 0.18
    ax.set_ylim(lo - pad * 2.2, hi + pad * 1.9)
    ax.set_xlim(xs[0] - dt.timedelta(days=1), hs + dt.timedelta(days=1))
    ax.xaxis.set_major_locator(mdates.WeekdayLocator(byweekday=mdates.MO))
    ax.xaxis.set_major_formatter(matplotlib.ticker.FuncFormatter(lambda v, p: gun(mdates.num2date(v).date())))
    ax.tick_params(axis="x", colors=MUT, labelsize=11.5); ax.tick_params(axis="y", colors=MUT, labelsize=11)
    ax.yaxis.set_major_formatter(matplotlib.ticker.FuncFormatter(lambda v, p: tr(v, 1 if dec == 2 else 0)))
    for s in ax.spines.values(): s.set_visible(False)
    ax.grid(axis="y", color=GRID, lw=1)
    fig.text(0.05, 0.05, "Düz çizgi: günlük kapanışlar (gerçekleşen) · Noktalı çizgi: bu hafta için yükseliş ve düşüş senaryolarımız", color=MUT, fontsize=10.5)
    fig.text(0.05, 0.022, kaynak + " Yatırım tavsiyesi değildir.", color=MUT, fontsize=9.5)
    fig.text(0.95, 0.04, "piyasayorum.com", color="#c5a059", fontsize=15, fontweight="bold", ha="right")
    fig.savefig(dosya, facecolor=BG); plt.close(fig)

def hafta_ici(s):
    out = []
    for p in s.split():
        k, v = p.split("="); d = dt.date(2026, int(k[:2]), int(k[3:]))
        if d.weekday() < 5: out.append((k, float(v)))
    return out
K = "Kaynak: PiyasaYorum Piyasa Durumu günlük kapanış verileri."
gold = hafta_ici("11-20=3532.9 11-23=3632.0 11-24=3554.1 11-25=3581.4 11-26=3566.4 11-27=3654.1 11-30=3626.5 12-01=3606.1 12-02=3660.1 12-03=3732.6 12-04=3790.4 12-07=3777.4 12-08=3757.4 12-09=3835.6 12-10=3682.6 12-11=3730.7 12-14=3665.0 12-15=3705.8 12-16=3645.4 12-17=3713.5 12-18=3655.0")
ndx_raw = "11-20=608 11-23=651 11-24=638 11-25=634 11-27=651 11-30=658 12-01=670 12-02=666 12-03=672 12-04=654 12-07=644 12-08=650 12-09=654 12-10=633 12-11=641 12-14=632 12-15=627 12-16=639 12-17=667 12-18=678"
dxy_raw = "11-20=29.62 11-23=29.78 11-24=29.63 11-25=29.60 11-27=29.72 11-30=29.83 12-01=29.91 12-02=29.96 12-03=30.04 12-04=30.01 12-07=29.93 12-08=29.95 12-09=29.92 12-10=30.27 12-11=30.17 12-14=30.30 12-15=30.26 12-16=30.50 12-17=30.34 12-18=30.49"
ndx = [(k, v * 41.07) for k, v in hafta_ici(ndx_raw)]
dxy = [(k, v * 3.4965) for k, v in hafta_ici(dxy_raw)]
HB, SG = (2026, 12, 21), (2026, 12, 24)  # 25 Aralık Noel: piyasalar kapalı, son işlem günü 24 Aralık
ciz("altin-21-25-aralik-v2.png", "Ons Altın: Son 4 Hafta ve Bu Haftanın Senaryoları", "Güçlü dolar ve %5'e yakın faiz baskısı · 21–25 Aralık 2026 haftalık analiz",
    gold, "#fbbf24", 0, " $", (3730, "Yükseliş senaryosu"), (3625, "Düşüş senaryosu"), HB, SG, K)
ciz("nasdaq-21-25-aralik-v2.png", "Nasdaq 100: Son 4 Hafta ve Bu Haftanın Senaryoları", "Yükselen dip ve tepe · 21–25 Aralık 2026 haftalık analiz",
    ndx, "#38bdf8", 0, "", (28000, "Yükseliş senaryosu"), (26500, "Düşüş senaryosu"), HB, SG, K + " Endeks değeri, endeksi izleyen fonun fiyatından hesaplanmıştır.")
ciz("dolar-endeksi-21-25-aralik-v2.png", "Dolar Endeksi: Son 4 Hafta ve Bu Haftanın Senaryoları", "Fed şahin, Avrupa ve Japonya güvercin · 21–25 Aralık 2026 haftalık analiz",
    dxy, "#a78bfa", 2, "", (107.00, "Yükseliş senaryosu"), (105.90, "Düşüş senaryosu"), HB, SG, K + " Endeks değeri, endeksi izleyen fonun fiyatından hesaplanmıştır.")
print("ok")
# ---- Gram altın (Ons × Dolar/TL ÷ 31,1035) ----
kur = dict(p.split("=") for p in "11-20=50.573 11-23=50.600 11-24=50.630 11-25=50.679 11-26=50.685 11-27=50.784 11-30=50.807 12-01=50.839 12-02=50.856 12-03=50.912 12-04=50.992 12-07=51.014 12-08=51.048 12-09=51.070 12-10=51.107 12-11=51.205 12-14=51.231 12-15=51.255 12-16=51.281 12-17=51.309 12-18=51.419".split())
gram = [(k, v * float(kur[k]) / 31.1035) for k, v in gold if k in kur]
KUR_24 = 51.419 * 1.004
G_UP, G_DN = 3730 * KUR_24 / 31.1035, 3625 * KUR_24 / 31.1035
ciz("gram-altin-21-25-aralik.png", "Gram Altın: Son 4 Hafta ve Bu Haftanın Senaryoları", "Ons altın × Dolar/TL · 21–25 Aralık 2026 haftalık analiz",
    gram, "#f59e0b", 0, " ₺", (round(G_UP), "Yükseliş senaryosu"), (round(G_DN), "Düşüş senaryosu"), HB, SG, K + " Gram = Ons × Dolar/TL ÷ 31,1.")
print("GRAM", [(k, round(v)) for k, v in gram][-6:], "max", max(gram, key=lambda x: x[1]), "min", min(gram, key=lambda x: x[1]), round(G_UP), round(G_DN), round(KUR_24, 3))
