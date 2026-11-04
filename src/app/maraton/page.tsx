import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { MaratonBolumu } from "@/components/icerik/MaratonBolumu";
import { kirintiYolu, sayfaMetasi, yazilimUygulamasi } from "@/lib/schema";

export const metadata: Metadata = sayfaMetasi({
  title: "Maraton: YKS Deneme Takibi ve Çalışma Planı | Maraton",
  description:
    "YKS için günlük çalışma rotası, TYT AYT deneme takibi, net grafiği, yanlış defteri ve ders ders analiz. Maraton ile her gün ne çalışacağını bil.",
  yol: "/maraton",
});

export default function MaratonSayfasi() {
  return (
    <>
      <JsonLd
        data={kirintiYolu([
          { ad: "Ana sayfa", yol: "/" },
          { ad: "Maraton uygulaması", yol: "/maraton" },
        ])}
      />
      <JsonLd data={yazilimUygulamasi} />
      <section className="sinir py-14 sm:py-20">
        <h1 className="text-[clamp(28px,5vw,46px)] leading-tight">
          YKS hazırlığını günlere bölen çalışma uygulaması.
        </h1>
        <p className="mt-5 max-w-[720px] text-[17px] leading-relaxed text-[var(--text-secondary)]">
          Günlük planını kur, TYT ve AYT denemelerini kaydet, yanlışlarını tekrar et;
          hedef netine giden yolu tek yerde gör.
        </p>
        <div className="mt-12">
          <MaratonBolumu />
        </div>
      </section>
    </>
  );
}
