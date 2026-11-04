import type { Metadata } from "next";
import Link from "next/link";
import { BolumBasligi } from "@/components/arac/BolumBasligi";
import { EkmekKirintisi } from "@/components/EkmekKirintisi";
import { ALANLAR, BOLUM_KAYNAK, alaninBolumleri } from "@/data/bolumler";
import { bolumNetleri, bolumSlug } from "@/data/programatik";
import { sayfaMetasi } from "@/lib/schema";

export const revalidate = 21600;

const bicim = (n: number) => n.toLocaleString("tr-TR");

export const metadata: Metadata = sayfaMetasi({
  title: "Bölümler İçin Kaç Net Gerekir? Tüm Bölümler 2025 | Maraton",
  description:
    "Sayısal, Eşit Ağırlık, Sözel ve Dil puan türlerindeki 28 popüler lisans bölümü için 2025 devlet üniversitesi başarı sırası bantları ve yaklaşık net karşılıkları.",
  yol: "/bolum",
});

export default function BolumlerSayfasi() {
  return (
    <section className="sinir max-w-[900px] py-12 sm:py-16">
      <EkmekKirintisi
        parcalar={[
          { ad: "Ana sayfa", yol: "/" },
          { ad: "Bölümler", yol: "/bolum" },
        ]}
      />
      <h1 className="text-[clamp(28px,5vw,44px)]">Hangi bölüm kaç net ister?</h1>
      <p className="mt-4 max-w-[680px] text-[16px] leading-relaxed text-[var(--text-secondary)]">
        Devlet üniversitelerinin 2025 yerleştirme sonuçlarına göre en çok tercih edilen 28 lisans
        bölümünü puan türlerine göre grupladık. Her bölüm sayfasında en üst programın ve son
        yerleşenin başarı sırasını, bu sıraların yaklaşık toplam net karşılığını ve hedefe ulaşmak
        için gereken çalışma rotasını bulabilirsin. Kendi netlerinle filtreleme yapmak için{" "}
        <Link href="/bolum-kac-net" className="baglanti">
          bölüm kaç net aracını
        </Link>{" "}
        veya{" "}
        <Link href="/tercih-robotu" className="baglanti">
          tercih robotunu
        </Link>{" "}
        kullanabilirsin.
      </p>

      {ALANLAR.map((alan, i) => {
        const liste = alaninBolumleri(alan);
        return (
          <div key={alan}>
            <BolumBasligi no={String(i + 1).padStart(2, "0")} ad={`${alan} bölümleri`} />
            <ul className="kart mt-6 px-5 py-2 sm:px-7">
              {liste.map((b) => {
                const n = bolumNetleri(b);
                return (
                  <li key={b.ad} className="border-b border-[var(--line-soft)] py-3.5 last:border-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <Link
                        href={`/bolum/${bolumSlug(b)}`}
                        className="min-w-0 flex-1 text-[15px] font-medium hover:text-[var(--brand-light)]"
                      >
                        {b.ad} kaç net ister?
                      </Link>
                      <span className="sayi shrink-0 text-[15px]">~{n.kolay} – ~{n.zorYazi} net</span>
                    </div>
                    <p className="etiket mt-1.5">{bicim(b.ustSira)} – {bicim(b.sonSira)}. sıra</p>
                  </li>
                );
              })}
            </ul>
          </div>
        );
      })}

      <BolumBasligi no="05" ad="Diğer dizinler" />
      <ul className="mt-6 flex flex-wrap gap-2.5">
        <li><Link href="/karsilastir" className="btn btn-sessiz px-4 py-2.5 text-[14px]">Bölüm karşılaştırmaları →</Link></li>
        <li><Link href="/net" className="btn btn-sessiz px-4 py-2.5 text-[14px]">Net – sıralama listesi →</Link></li>
        <li><Link href="/net-rotasi" className="btn btn-sessiz px-4 py-2.5 text-[14px]">Hedef net rotaları →</Link></li>
        <li><Link href="/araclar" className="btn btn-sessiz px-4 py-2.5 text-[14px]">Tüm araçlar →</Link></li>
      </ul>
      <p className="mt-6 text-[13px] leading-relaxed text-[var(--text-muted)]">{BOLUM_KAYNAK}</p>
    </section>
  );
}
