import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ARACLAR, aracBul } from "@/data/araclar";
import { aracIcerikBul } from "@/data/aracIcerik";
import { aracCagrisi } from "@/data/magaza";
import { AracGovdesi } from "@/components/sections/AracGovdesi";
import { AracRehberi } from "@/components/arac/AracRehberi";
import { BolumBasligi } from "@/components/arac/BolumBasligi";
import { IlgiliAraclar } from "@/components/arac/IlgiliAraclar";
import { KisaCevap } from "@/components/arac/KisaCevap";
import { TekBakista } from "@/components/arac/TekBakista";
import { EkmekKirintisi } from "@/components/EkmekKirintisi";
import { JsonLd } from "@/components/JsonLd";
import { MagazaRozetleri } from "@/components/MagazaRozetleri";
import { SSSListesi } from "@/components/icerik/SSSListesi";
import { VeriRozeti } from "@/components/VeriRozeti";
import { SSS } from "@/data/sss";
import { kalanGun as hesapla } from "@/lib/sinav";
import { sayfaMetasi, webAraci } from "@/lib/schema";

export const revalidate = 21600;
export const dynamicParams = false;

export function generateStaticParams() {
  return ARACLAR.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const arac = aracBul(slug);
  if (!arac) return {};
  return sayfaMetasi({ title: arac.title, description: arac.description, yol: `/${arac.slug}` });
}

const LISTE_LINKLERI: Record<string, { href: string; ad: string }[]> = {
  "bolum-kac-net": [
    { href: "/bolum", ad: "Tüm bölümler kaç net ister (28 bölüm)" },
    { href: "/karsilastir", ad: "Bölüm karşılaştırmaları (67 karşılaştırma)" },
  ],
  "tercih-robotu": [
    { href: "/bolum", ad: "Tüm bölümler ve sıra bantları" },
    { href: "/karsilastir", ad: "Bölüm karşılaştırmaları" },
  ],
  "hedef-net-rotasi": [
    { href: "/net-rotasi", ad: "Tüm hedef net rotaları (248 rota)" },
    { href: "/net", ad: "40–115 net sıralama karşılıkları" },
  ],
  "bu-tempoyla-kac-net": [
    { href: "/net-rotasi", ad: "Hedef net rotaları listesi" },
    { href: "/net", ad: "Kaç net kaç sıralama yapar" },
  ],
  "yks-kac-gun-kaldi": [
    { href: "/net-rotasi", ad: "Hedef net rotaları listesi" },
    { href: "/bolum", ad: "Bölümler kaç net ister" },
  ],
};

const VARSAYILAN_LISTELER = [
  { href: "/net", ad: "40–115 net sıralama karşılıkları (76 sayfa)" },
  { href: "/bolum", ad: "Bölümler kaç net ister (28 bölüm)" },
  { href: "/net-rotasi", ad: "Hedef net rotaları (248 rota)" },
  { href: "/karsilastir", ad: "Bölüm karşılaştırmaları (67 çift)" },
];

export default async function AracSayfasi({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const arac = aracBul(slug);
  if (!arac) notFound();

  const icerik = aracIcerikBul(slug);
  const kalanGun = hesapla();
  const genis = ["bolum", "siralama", "tercih"].includes(arac.tur);
  const sorular = SSS.slice(0, 8);
  const listeler = LISTE_LINKLERI[arac.slug] ?? VARSAYILAN_LISTELER;

  return (
    <>
      <JsonLd data={webAraci(arac.ad, icerik?.kisaCevap ?? arac.description, `/${arac.slug}`, icerik?.tekBakista.slice(0, 4).map(([ad, deger]) => `${ad}: ${deger}`))} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: sorular.map((s) => ({ "@type": "Question", name: s.soru, acceptedAnswer: { "@type": "Answer", text: s.cevap } })),
        }}
      />

      <section className={`sinir py-12 sm:py-16 ${genis ? "max-w-[1000px]" : "max-w-[820px]"}`}>
        <EkmekKirintisi parcalar={[{ ad: "Ana sayfa", yol: "/" }, { ad: "Araçlar", yol: "/araclar" }, { ad: arac.ad, yol: `/${arac.slug}` }]} />
        <h1 className="text-[clamp(28px,5vw,44px)]">{arac.h1}</h1>
        <p className="mt-4 max-w-[640px] text-[16px] leading-relaxed text-[var(--text-secondary)]">{arac.description}</p>
        {icerik?.rozet ? (
          <p className="etiket mt-5 inline-flex items-center gap-2 rounded-full border px-3 py-1.5" style={{ borderColor: "var(--line)" }}>
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--up)]" aria-hidden />
            {icerik.rozet}
          </p>
        ) : null}

        {icerik ? (
          <div className="mt-9 grid gap-5">
            <KisaCevap metin={icerik.kisaCevap} />
            <TekBakista satirlar={icerik.tekBakista} />
          </div>
        ) : null}

        <BolumBasligi no="01" ad="Hesaplama" />
        <div className={`mt-6 ${genis ? "" : "max-w-[640px]"}`}>
          <AracGovdesi arac={arac} kalanGun={kalanGun} />
          <MagazaRozetleri kaynak={arac.slug} metin={aracCagrisi(arac.slug)} />
        </div>

        {icerik ? (
          <>
            <BolumBasligi no="02" ad="Kısa rehber" />
            <div className="mt-6">
              <AracRehberi kartlar={icerik.rehber} />
              <p className="etiket mt-9">Bunlar da işine yarar</p>
              <IlgiliAraclar slugler={icerik.ilgili} />
            </div>
          </>
        ) : null}

        <BolumBasligi no="03" ad="Sık sorulanlar" />
        <div className="mt-6 max-w-[760px]"><SSSListesi adet={8} /></div>

        <BolumBasligi no="04" ad="İlgili dizinler ve kaynaklar" />
        <div className="mt-4 max-w-[760px]">
          <ul className="flex flex-wrap gap-2.5">
            {listeler.map((l) => (
              <li key={l.href}><Link href={l.href} className="btn btn-sessiz px-4 py-2.5 text-[14px]">{l.ad} →</Link></li>
            ))}
          </ul>
          {arac.veri ? <div className="mt-4"><VeriRozeti anahtarlar={arac.veri} /></div> : null}
        </div>
      </section>
    </>
  );
}
