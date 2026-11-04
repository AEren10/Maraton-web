import type { Metadata } from "next";
import { APP_STORE_URL } from "@/data/magaza";

const SITE = "https://maratonapp.com";
const VARSAYILAN_TARIH = "2026-11-04";

export const sayfaMetasi = ({
  title,
  description,
  yol,
}: {
  title: string;
  description: string;
  yol: string;
}): Metadata => {
  const tamUrl = yol === "/" ? SITE : `${SITE}${yol}`;
  return {
    title,
    description,
    alternates: { canonical: yol },
    openGraph: {
      type: "website",
      locale: "tr_TR",
      siteName: "Maraton",
      title,
      description,
      url: tamUrl,
    },
    twitter: { card: "summary_large_image", title, description },
  };
};

export const ORGANIZASYON = {
  "@type": "Organization",
  "@id": `${SITE}/#organizasyon`,
  name: "Maraton",
  url: SITE,
  logo: {
    "@type": "ImageObject",
    url: `${SITE}/brand/maraton-icon-v2.png`,
    width: 1024,
    height: 1024,
  },
  description:
    "YKS hazırlığı için net hesaplama, puan tahmini ve hedef net rotası araçları.",
  contactPoint: {
    "@type": "ContactPoint",
    email: "destekmaraton@gmail.com",
    contactType: "customer support",
    availableLanguage: ["Turkish"],
  },
};

export const organizasyonSchema = {
  "@context": "https://schema.org",
  ...ORGANIZASYON,
};

export const kirintiYolu = (parcalar: { ad: string; yol: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: parcalar.map((p, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: p.ad,
    item: p.yol === "/" ? SITE : `${SITE}${p.yol}`,
  })),
});

export const yazilimUygulamasi = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "@id": `${SITE}/maraton#uygulama`,
  name: "Maraton",
  url: `${SITE}/maraton`,
  installUrl: APP_STORE_URL,
  applicationCategory: "EducationalApplication",
  operatingSystem: "iOS, Android",
  inLanguage: "tr-TR",
  isAccessibleForFree: true,
  publisher: ORGANIZASYON,
  description:
    "YKS öğrencileri için günlük çalışma rotası, TYT ve AYT deneme takibi, net grafiği, yanlış defteri ve ders ders analiz.",
  featureList: [
    "Hedefe ve deneme sonuçlarına göre günlük çalışma rotası",
    "TYT, AYT ve branş denemelerinde ders ders analiz",
    "Net grafiği ve tahmini sıralama",
    "Fotoğraflı yanlış defteri ve aralıklı tekrar",
    "Haftalık çalışma raporu",
  ],
  image: `${SITE}/brand/maraton-icon-v2.png`,
};

export const webAraci = (
  ad: string,
  aciklama: string,
  yol: string,
  ozellikler?: string[]
) => ({
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "@id": `${SITE}${yol}#arac`,
  name: ad,
  url: `${SITE}${yol}`,
  description: aciklama,
  applicationCategory: "EducationalApplication",
  operatingSystem: "All",
  browserRequirements: "Requires JavaScript",
  inLanguage: "tr-TR",
  isAccessibleForFree: true,
  offers: { "@type": "Offer", price: "0", priceCurrency: "TRY" },
  publisher: ORGANIZASYON,
  ...(ozellikler && ozellikler.length > 0 ? { featureList: ozellikler } : {}),
});

export const makaleSchema = (
  baslik: string,
  aciklama: string,
  yol: string,
  tarih: string = VARSAYILAN_TARIH
) => ({
  "@context": "https://schema.org",
  "@type": "Article",
  "@id": `${SITE}${yol}#makale`,
  headline: baslik,
  description: aciklama,
  url: `${SITE}${yol}`,
  mainEntityOfPage: `${SITE}${yol}`,
  inLanguage: "tr-TR",
  datePublished: tarih,
  dateModified: tarih,
  author: ORGANIZASYON,
  publisher: ORGANIZASYON,
  image: `${SITE}/opengraph-image`,
});

export const websitesi = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE}/#site`,
  name: "Maraton",
  url: SITE,
  inLanguage: "tr-TR",
  publisher: ORGANIZASYON,
  description:
    "YKS net hesaplama, puan tahmini, sıralama tablosu ve hedef net rotası araçları.",
};
