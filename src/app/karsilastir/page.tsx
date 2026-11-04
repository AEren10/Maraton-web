import type { Metadata } from "next";
import Link from "next/link";
import { BolumBasligi } from "@/components/arac/BolumBasligi";
import { EkmekKirintisi } from "@/components/EkmekKirintisi";
import { ALANLAR, BOLUM_KAYNAK } from "@/data/bolumler";
import { KARSILASTIRMALAR, bolumNetleri, karsilastirmaSlug } from "@/data/programatik";
import { sayfaMetasi } from "@/lib/schema";

export const revalidate = 21600;

export const metadata: Metadata = sayfaMetasi({
  title: "Bölüm Karşılaştırmaları – Hangi Bölüm Kaç Net Fark İster? | Maraton",
  description:
    "Sayısal, Eşit Ağırlık, Sözel ve Dil puan türlerinde yakın sıra bandındaki 67 bölüm çiftinin 2025 taban sıralaması ve gereken net farkı karşılaştırmaları.",
  yol: "/karsilastir",
});

export default function KarsilastirmalarSayfasi() {
  return (
    <section className="sinir max-w-[900px] py-12 sm:py-16">
      <EkmekKirintisi
        parcalar={[
          { ad: "Ana sayfa", yol: "/" },
          { ad: "Karşılaştırmalar", yol: "/karsilastir" },
        ]}
      />
      <h1 className="text-[clamp(28px,5vw,44px)]">Bölüm karşılaştırmaları</h1>
      <p className="mt-4 max-w-[680px] text-[16px] leading-relaxed text-[var(--text-secondary)]">
        Tercih döneminde öğrencilerin en sık yan yana koyduğu 67 bölüm çiftini puan türlerine göre
        bir araya getirdik. Her karşılaştırma sayfasında iki bölümün 2025 devlet üniversitesi tavan
        ve taban başarı sıralarını, yaklaşık net farkını ve bu farkı kapatmanın ne kadar süreceğini
        görebilirsin. Tek bir bölümün detayına inmek için{" "}
        <Link href="/bolum" className="baglanti">
          tüm bölümler dizinine
        </Link>{" "}
        veya{" "}
        <Link href="/tercih-robotu" className="baglanti">
          tercih robotuna
        </Link>{" "}
        göz atabilirsin.
      </p>

      {ALANLAR.map((alan, i) => {
        const ciftler = KARSILASTIRMALAR.filter((c) => c.a.alan === alan);
        return (
          <div key={alan}>
            <BolumBasligi no={String(i + 1).padStart(2, "0")} ad={`${alan} karşılaştırmaları`} />
            <ul className="kart mt-6 grid gap-x-6 gap-y-2 px-5 py-4 sm:grid-cols-2 sm:px-7">
              {ciftler.map((c) => {
                const na = bolumNetleri(c.a);
                const nb = bolumNetleri(c.b);
                const fark = Math.abs(na.kolay - nb.kolay);
                return (
                  <li
                    key={karsilastirmaSlug(c.a, c.b)}
                    className="flex items-baseline justify-between gap-3 border-b border-[var(--line-soft)] py-2.5 last:border-0"
                  >
                    <Link
                      href={`/karsilastir/${karsilastirmaSlug(c.a, c.b)}`}
                      className="min-w-0 flex-1 text-[14px] font-medium hover:text-[var(--brand-light)]"
                    >
                      {c.a.ad} mı {c.b.ad} mi?
                    </Link>
                    <span className="sayi shrink-0 text-[13px] text-[var(--text-muted)]">
                      {fark} net fark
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
        <li><Link href="/net" className="btn btn-sessiz px-4 py-2.5 text-[14px]">Net – sıralama listesi →</Link></li>
        <li><Link href="/net-rotasi" className="btn btn-sessiz px-4 py-2.5 text-[14px]">Hedef net rotaları →</Link></li>
        <li><Link href="/araclar" className="btn btn-sessiz px-4 py-2.5 text-[14px]">Tüm araçlar →</Link></li>
      </ul>
      <p className="mt-6 text-[13px] leading-relaxed text-[var(--text-muted)]">{BOLUM_KAYNAK}</p>
    </section>
  );
}
