import type { Metadata } from "next";
import Link from "next/link";
import { AracIzgarasi } from "@/components/AracIzgarasi";
import { EkmekKirintisi } from "@/components/EkmekKirintisi";
import { sayfaMetasi } from "@/lib/schema";
import { SINAV_YILI } from "@/lib/sinav";

export const metadata: Metadata = sayfaMetasi({
  title: `YKS Araçları ${SINAV_YILI} – Net, Puan, Sıralama Hesaplayıcıları | Maraton`,
  description:
    "TYT ve AYT net hesaplama, puan tahmini, deneme ortalaması, geri sayım, net–sıralama tablosu ve hedef net rotası. On iki araç, tek sayfada.",
  yol: "/araclar",
});

export default function AraclarSayfasi() {
  return (
    <section className="sinir py-14 sm:py-20">
      <EkmekKirintisi
        parcalar={[
          { ad: "Ana sayfa", yol: "/" },
          { ad: "Araçlar", yol: "/araclar" },
        ]}
      />
      <h1 className="text-[clamp(28px,5vw,44px)]">Araçlar</h1>
      <div className="metin mt-5 max-w-[640px] text-[17px]">
        <p>
          Hepsi tarayıcıda çalışıyor. Sunucuya gönderilen bir sayı yok, kaydedilen bir şey
          yok. Bir aracın sonucu seni bir sonrakine bağlar.
        </p>
      </div>
      <div className="mt-12">
        <AracIzgarasi />
      </div>
      <nav aria-label="Bölüm, net ve rota dizinleri" className="mt-10">
        <p className="etiket">Arşiv ve dizinler</p>
        <ul className="mt-3 flex flex-wrap gap-2.5">
          {[
            ["/bolum", "Bölümler kaç net ister (28 bölüm)"],
            ["/net", "Kaç net kaç sıralama (40–115 net)"],
            ["/net-rotasi", "Hedef net rotaları (248 rota)"],
            ["/karsilastir", "Bölüm karşılaştırmaları (67 çift)"],
          ].map(([href, ad]) => (
            <li key={href}>
              <Link href={href} className="btn btn-sessiz px-4 py-2.5 text-[14px]">
                {ad} →
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  );
}
