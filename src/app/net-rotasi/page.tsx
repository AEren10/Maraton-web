import type { Metadata } from "next";
import Link from "next/link";
import { BolumBasligi } from "@/components/arac/BolumBasligi";
import { EkmekKirintisi } from "@/components/EkmekKirintisi";
import { ROTALAR, ROTA_HEDEFLERI, rotaSlug } from "@/data/programatik";
import { sayfaMetasi } from "@/lib/schema";

export const revalidate = 21600;

export const metadata: Metadata = sayfaMetasi({
  title: "Hedef Net Rotaları – Kaç Netten Kaç Nete Nasıl Çıkılır? | Maraton",
  description:
    "40 netten 100 nete kadar tüm başlangıç ve hedef net çiftleri için ders bazlı net artış planları, haftalık ve aylık tempo hesapları.",
  yol: "/net-rotasi",
});

export default function NetRotalariSayfasi() {
  return (
    <section className="sinir max-w-[900px] py-12 sm:py-16">
      <EkmekKirintisi
        parcalar={[
          { ad: "Ana sayfa", yol: "/" },
          { ad: "Net rotaları", yol: "/net-rotasi" },
        ]}
      />
      <h1 className="text-[clamp(28px,5vw,44px)]">Kaç netten kaç nete nasıl çıkılır?</h1>
      <p className="mt-4 max-w-[680px] text-[16px] leading-relaxed text-[var(--text-secondary)]">
        Mevcut TYT netinden hedeflediğin nete ulaşmak için gereken farkın Türkçe, Matematik, Sosyal
        ve Fen arasında en verimli nasıl dağılacağını gösteren 248 hazır rotayı hedef netlere göre
        grupladık. Her rota sayfasında aylık ve haftalık kazanman gereken net temposunu, en büyük
        kaldıraç dersi ve sıralamada yaratacağı farkı görebilirsin. Dört dersin netlerini tek tek
        kendin girmek istersen{" "}
        <Link href="/hedef-net-rotasi" className="baglanti">
          hedef net rotası aracını
        </Link>{" "}
        kullanabilirsin.
      </p>

      {ROTA_HEDEFLERI.map((hedef, i) => {
        const satirlar = ROTALAR.filter((r) => r.son === hedef);
        return (
          <div key={hedef}>
            <BolumBasligi
              no={String(i + 1).padStart(2, "0")}
              ad={`${hedef} net hedefi için rotalar`}
            />
            <ul className="kart mt-6 grid gap-x-6 gap-y-2 px-5 py-4 sm:grid-cols-2 sm:px-7 lg:grid-cols-3">
              {satirlar.map((r) => (
                <li
                  key={rotaSlug(r.bas, r.son)}
                  className="flex items-baseline justify-between gap-2 border-b border-[var(--line-soft)] py-2 last:border-0"
                >
                  <Link
                    href={`/net-rotasi/${rotaSlug(r.bas, r.son)}`}
                    className="text-[14px] font-medium hover:text-[var(--brand-light)]"
                  >
                    {r.bas} netten {r.son} nete
                  </Link>
                  <span className="sayi shrink-0 text-[13px]" style={{ color: "var(--up)" }}>
                    +{r.son - r.bas} net
                  </span>
                </li>
              ))}
            </ul>
          </div>
        );
      })}

      <BolumBasligi no="10" ad="Diğer dizinler" />
      <ul className="mt-6 flex flex-wrap gap-2.5">
        <li><Link href="/bolum" className="btn btn-sessiz px-4 py-2.5 text-[14px]">Bölümler kaç net ister →</Link></li>
        <li><Link href="/net" className="btn btn-sessiz px-4 py-2.5 text-[14px]">Net – sıralama listesi →</Link></li>
        <li><Link href="/karsilastir" className="btn btn-sessiz px-4 py-2.5 text-[14px]">Bölüm karşılaştırmaları →</Link></li>
        <li><Link href="/araclar" className="btn btn-sessiz px-4 py-2.5 text-[14px]">Tüm araçlar →</Link></li>
      </ul>
    </section>
  );
}
