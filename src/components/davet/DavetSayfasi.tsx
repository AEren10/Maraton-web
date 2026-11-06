import type { Metadata } from "next";
import { MagazaRozetleri } from "@/components/MagazaRozetleri";
import { KodKutusu } from "./KodKutusu";

export type DavetTuru = "group" | "referral" | "friend";

const METIN: Record<DavetTuru, { baslik: string; alt: string; adim: string }> = {
  group: {
    baslik: "Çalışma grubuna davet edildin",
    alt: "Arkadaşın seni Maraton'daki çalışma grubuna çağırdı. Aylık ligde aynı tabloda ilerleyeceksiniz.",
    adim: "Lig sekmesinde Gruplarım › Kod gir'e bu kodu yaz.",
  },
  referral: {
    baslik: "Maraton'a davet edildin",
    alt: "Arkadaşın YKS hazırlığında seninle birlikte çalışmak istiyor. Her sabah ne çalışacağın hazır gelir.",
    adim: "Lig sekmesinde Arkadaşını davet et › Davet kodun var mı? alanına bu kodu yaz.",
  },
  friend: {
    baslik: "Arkadaşlık daveti",
    alt: "Arkadaşın seni Maraton'da arkadaş olarak eklemek istiyor. Birbirinizin çalışmasını göreceksiniz.",
    adim: "Lig sekmesinde Arkadaşlar › Arkadaşının kodunu gir alanına bu kodu yaz.",
  },
};

export function temizKod(ham: string) {
  return decodeURIComponent(ham || "").replace(/[^A-Za-z0-9]/g, "").toUpperCase().slice(0, 16);
}

export function davetMetasi(tur: DavetTuru): Metadata {
  return {
    title: `${METIN[tur].baslik} | Maraton`,
    description: METIN[tur].alt,
    robots: { index: false, follow: false },
  };
}

// Uygulama yüklüyse bu adres doğrudan uygulamayı açar (Universal/App Links).
// Yüklü değilse bu sayfa görünür: kod + mağaza düğmeleri + nereye yazılacağı.
export function DavetSayfasi({ tur, kod }: { tur: DavetTuru; kod: string }) {
  const m = METIN[tur];
  return (
    <section className="mx-auto max-w-xl px-4 py-12 sm:py-16">
      <p className="text-[12px] font-semibold tracking-[0.16em] text-[var(--brand)]">DAVET</p>
      <h1 className="mt-3 text-[30px] leading-tight sm:text-[36px]">{m.baslik}</h1>
      <p className="mt-3 text-[var(--text-secondary)]">{m.alt}</p>

      {kod ? <KodKutusu kod={kod} uygulamaAdresi={`maraton://${tur}/${kod}`} /> : null}

      <ol className="kart mt-6 grid gap-3 p-5 text-[15px] sm:p-7">
        <li><b>1.</b> Maraton'u indir.</li>
        <li><b>2.</b> Kayıt ol, ilk rotanı kur.</li>
        <li><b>3.</b> {m.adim}</li>
      </ol>

      <div className="mt-6">
        <MagazaRozetleri kaynak={`davet-${tur}`} />
      </div>
    </section>
  );
}
