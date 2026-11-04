import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BolumBasligi } from "@/components/arac/BolumBasligi";
import { KisaCevap } from "@/components/arac/KisaCevap";
import { TekBakista } from "@/components/arac/TekBakista";
import { EkmekKirintisi } from "@/components/EkmekKirintisi";
import { JsonLd } from "@/components/JsonLd";
import { MagazaRozetleri } from "@/components/MagazaRozetleri";
import { VeriRozeti } from "@/components/VeriRozeti";
import { aracCagrisi } from "@/data/magaza";
import { DERSLER } from "@/lib/dersler";
import { rotaCikar } from "@/lib/rota";
import { tempo } from "@/lib/tempo";
import { kalanGun } from "@/lib/sinav";
import { sayiYazi } from "@/lib/net";
import { ROTALAR, komsuRotalar, netSlug, ornekDagilim, rotaSlug, rotaSlugCoz } from "@/data/programatik";
import { tipikDagilim } from "@/lib/dagilim";
import { makaleSchema, sayfaMetasi } from "@/lib/schema";

export const revalidate = 21600;
export const dynamicParams = false;

export function generateStaticParams() {
  return ROTALAR.map((r) => ({ slug: rotaSlug(r.bas, r.son) }));
}

const bicim = (n: number) => n.toLocaleString("tr-TR");

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const r = rotaSlugCoz((await params).slug);
  if (!r) return {};
  return sayfaMetasi({
    title: `${r.bas} Netten ${r.son} Nete Nasıl Çıkılır? | Maraton`,
    description: `${r.bas} netten ${r.son} nete çıkmak için hangi dersten kaç net kazanman gerektiği, aylık tempo ve gerçekçi süre. Ders bazlı dağıtım.`,
    yol: `/net-rotasi/${rotaSlug(r.bas, r.son)}`,
  });
}

export default async function RotaSayfasi({ params }: { params: Promise<{ slug: string }> }) {
  const r = rotaSlugCoz((await params).slug);
  if (!r) notFound();

  const mevcut = ornekDagilim(r.bas);
  const hesap = rotaCikar(mevcut, r.son);
  const fark = r.son - r.bas;
  const gun = kalanGun();
  const t = tempo(fark, gun);
  const kaldirac = hesap.kaldirac ? DERSLER.find((d) => d.key === hesap.kaldirac)!.ad : null;
  const slug = rotaSlug(r.bas, r.son);
  const yol = `/net-rotasi/${slug}`;
  const komsular = komsuRotalar(r.bas, r.son);
  const kisaMetin = `${r.bas} netten ${r.son} nete çıkmak ${fark} net demek.${kaldirac ? ` Bu farkın en büyük parçası ${kaldirac} dersinden gelir: ${hesap.artis[hesap.kaldirac!]} net.` : ""} Sınava ${gun} gün varken bu, ayda ${sayiYazi(t.aylik)} net, haftada ${sayiYazi(t.haftalik)} net anlamına geliyor. Sıralamada karşılığı yaklaşık ${bicim(tipikDagilim(r.bas).sira)}. sıradan ${bicim(tipikDagilim(r.son).sira)}. sıraya çıkmak.`;

  return (
    <>
      <JsonLd data={makaleSchema(`${r.bas} netten ${r.son} nete nasıl çıkılır?`, kisaMetin, yol)} />

      <section className="sinir max-w-[900px] py-12 sm:py-16">
        <EkmekKirintisi parcalar={[{ ad: "Ana sayfa", yol: "/" }, { ad: "Net rotaları", yol: "/net-rotasi" }, { ad: `${r.bas} → ${r.son} net`, yol }]} />
        <h1 className="text-[clamp(26px,4.6vw,42px)]">{r.bas} netten {r.son} nete nasıl çıkılır?</h1>
        <p className="mt-4 max-w-[640px] text-[16px] leading-relaxed text-[var(--text-secondary)]">
          {fark} netlik fark tek bir dersten gelmez. Aşağıda bu farkın dört derse nasıl dağıldığı, aylık tempo karşılığı ve sıralamada ne kadar oynattığı var.
        </p>

        <div className="mt-9 grid gap-5">
          <KisaCevap metin={kisaMetin} />
          <TekBakista
            satirlar={[
              ["Fark", `${fark} net`],
              ["Aylık gereken", `${sayiYazi(t.aylik)} net`],
              ["Haftalık gereken", `${sayiYazi(t.haftalik)} net`],
              ["Tempo", `${t.isaret} ${t.ad}`],
              ["Sıralama karşılığı", `~${bicim(tipikDagilim(r.bas).sira)} → ~${bicim(tipikDagilim(r.son).sira)}`],
              ["En büyük kaldıraç", kaldirac ?? "—"],
            ]}
          />
        </div>

        <BolumBasligi no="01" ad="Ders bazlı dağıtım" />
        <div className="kart mt-6 px-5 py-2 sm:px-7">
          {DERSLER.map((d) => (
            <div key={d.key} className="flex items-center justify-between gap-4 border-b border-[var(--line-soft)] py-3.5 last:border-0">
              <span className="flex min-w-0 items-center gap-2.5">
                <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: d.renk }} />
                <span className="etiket truncate">{d.ad}</span>
              </span>
              <span className="sayi shrink-0 text-[17px]">
                {mevcut[d.key]} <span className="text-[var(--text-muted)]">→</span> {mevcut[d.key] + hesap.artis[d.key]}
                <span className="ml-2 text-[15px]" style={{ color: "var(--up)" }}>{hesap.artis[d.key] > 0 ? `+${hesap.artis[d.key]}` : "—"}</span>
              </span>
            </div>
          ))}
        </div>
        <p className="mt-4 text-[14px] leading-relaxed text-[var(--text-secondary)]">
          {t.cumle} Bu tablo {r.bas} netin dört derse tipik dağılımını varsayıyor; kendi netlerini girersen dağıtım değişir.
        </p>

        <MagazaRozetleri kaynak={`net-rotasi-${slug}`} metin={aracCagrisi("net-rotasi")} />

        <div className="kart kart-vurgu mt-6 p-6">
          <p className="text-[17px] font-semibold">Kendi netlerinle hesapla</p>
          <p className="mt-2 text-[15px] text-[var(--text-secondary)]">Yukarıdaki dağılım örnek. Dört dersin gerçek netlerini gir, rota sana göre çıksın.</p>
          <Link href={`/hedef-net-rotasi?h=${r.son}`} className="btn btn-brand mt-5 w-full sm:w-auto">{r.son} netin rotasını çıkar →</Link>
        </div>

        <BolumBasligi no="02" ad="Benzer sayfalar" />
        <ul className="mt-6 flex flex-wrap gap-2.5">
          {komsular.map((k) => (
            <li key={rotaSlug(k.bas, k.son)}>
              <Link href={`/net-rotasi/${rotaSlug(k.bas, k.son)}`} className="btn btn-sessiz px-4 py-2.5 text-[14px]">
                {k.bas} netten {k.son} nete
              </Link>
            </li>
          ))}
          <li><Link href={`/net/${netSlug(r.bas)}`} className="btn btn-sessiz px-4 py-2.5 text-[14px]">{r.bas} net kaç sıralama?</Link></li>
          <li><Link href={`/net/${netSlug(r.son)}`} className="btn btn-sessiz px-4 py-2.5 text-[14px]">{r.son} net kaç sıralama?</Link></li>
        </ul>
        <p className="mt-4"><Link href="/net-rotasi" className="baglanti text-[14px]">Tüm hedef net rotaları →</Link></p>

        <BolumBasligi no="03" ad="Kaynak" />
        <div className="mt-2"><VeriRozeti anahtarlar={["net", "siralama"]} /></div>
      </section>
    </>
  );
}
