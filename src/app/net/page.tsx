import type { Metadata } from "next";
import Link from "next/link";
import { BolumBasligi } from "@/components/arac/BolumBasligi";
import { EkmekKirintisi } from "@/components/EkmekKirintisi";
import { NETLER, netSlug } from "@/data/programatik";
import { SIRALAMA_KAYNAK } from "@/data/siralama";
import { tipikDagilim } from "@/lib/dagilim";
import { sayfaMetasi } from "@/lib/schema";

export const revalidate = 21600;

const bicim = (n: number) => n.toLocaleString("tr-TR");

const GRUPLAR = [
  { baslik: "40 – 59 net aralığı", min: 40, max: 59 },
  { baslik: "60 – 79 net aralığı", min: 60, max: 79 },
  { baslik: "80 – 99 net aralığı", min: 80, max: 99 },
  { baslik: "100 – 115 net aralığı", min: 100, max: 115 },
];

export const metadata: Metadata = sayfaMetasi({
  title: "Kaç Net Kaç Sıralama Yapar? 40–115 Net Tablosu | Maraton",
  description:
    "40 netten 115 nete kadar her toplam netin 2025 YKS yerleştirme verisine göre yaklaşık başarı sırası karşılığı, TYT–AYT dağılım farkları ve açılan bölümler.",
  yol: "/net",
});

export default function NetListesiSayfasi() {
  return (
    <section className="sinir max-w-[900px] py-12 sm:py-16">
      <EkmekKirintisi
        parcalar={[
          { ad: "Ana sayfa", yol: "/" },
          { ad: "Net – sıralama", yol: "/net" },
        ]}
      />
      <h1 className="text-[clamp(28px,5vw,44px)]">Kaç net kaç sıralama yapar?</h1>
      <p className="mt-4 max-w-[680px] text-[16px] leading-relaxed text-[var(--text-secondary)]">
        40 netten 115 nete kadar bütün toplam netlerin 2025 YKS verisine dayalı yaklaşık sıralama
        karşılıklarını aralıklara göre aşağıda listeledik. Aynı toplam netin TYT ve AYT arasında
        nasıl bölündüğü sırayı ciddi biçimde değiştirdiği için her sayfada beş farklı dağılımı ve o
        netle girilebilen bölümleri ayrı ayrı inceleyebilirsin. Kendi TYT ve AYT netlerini
        kaydırarak denemek istersen{" "}
        <Link href="/net-siralama-tablosu" className="baglanti">
          etkileşimli net–sıralama aracına
        </Link>{" "}
        geçebilirsin.
      </p>

      {GRUPLAR.map((g, i) => {
        const satirlar = NETLER.filter((n) => n >= g.min && n <= g.max);
        return (
          <div key={g.baslik}>
            <BolumBasligi no={String(i + 1).padStart(2, "0")} ad={g.baslik} />
            <ul className="kart mt-6 grid gap-x-6 gap-y-2 px-5 py-4 sm:grid-cols-2 sm:px-7 lg:grid-cols-3">
              {satirlar.map((n) => {
                const { sira } = tipikDagilim(n);
                return (
                  <li
                    key={n}
                    className="flex items-baseline justify-between gap-2 border-b border-[var(--line-soft)] py-2 last:border-0"
                  >
                    <Link
                      href={`/net/${netSlug(n)}`}
                      className="text-[14px] font-medium hover:text-[var(--brand-light)]"
                    >
                      {n} net kaç sıralama?
                    </Link>
                    <span className="sayi shrink-0 text-[13px] text-[var(--text-muted)]">
                      ~{bicim(sira)}.
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        );
      })}

      <BolumBasligi no="05" ad="Diğer dizinler" />
      <ul className="mt-6 flex flex-wrap gap-2.5">
        <li><Link href="/bolum" className="btn btn-sessiz px-4 py-2.5 text-[14px]">Bölümler kaç net ister →</Link></li>
        <li><Link href="/net-rotasi" className="btn btn-sessiz px-4 py-2.5 text-[14px]">Hedef net rotaları →</Link></li>
        <li><Link href="/karsilastir" className="btn btn-sessiz px-4 py-2.5 text-[14px]">Bölüm karşılaştırmaları →</Link></li>
        <li><Link href="/araclar" className="btn btn-sessiz px-4 py-2.5 text-[14px]">Tüm araçlar →</Link></li>
      </ul>
      <p className="mt-6 text-[13px] leading-relaxed text-[var(--text-muted)]">{SIRALAMA_KAYNAK}</p>
    </section>
  );
}
