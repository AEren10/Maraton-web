export const APP_STORE_ID = "6815480891";
export const APP_STORE_URL = "https://apps.apple.com/tr/app/id6815480891";
export const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.ahmeterensiranli.maraton";
export const PLAY_YAYINDA = false;

export function kaynakTemizle(kaynak?: string) {
  if (!kaynak || kaynak === "/" || kaynak === "ana-sayfa") return "anasayfa";
  return kaynak
    .replace(/^\/+|\/+$/g, "")
    .replace(/^site-/, "")
    .replace(/\//g, "-");
}

export function appStoreLink(kaynak?: string) {
  const slug = kaynakTemizle(kaynak);
  return `https://apps.apple.com/tr/app/apple-store/id${APP_STORE_ID}?pt=129363767&ct=site-${slug}&mt=8`;
}

export function playStoreLink(kaynak?: string) {
  const slug = kaynakTemizle(kaynak);
  const ref = encodeURIComponent(`utm_source=site&utm_campaign=${slug}`);
  return `${PLAY_STORE_URL}&referrer=${ref}`;
}

export function aracCagrisi(slug: string): string {
  switch (slug) {
    case "tyt-net-hesaplama":
    case "ayt-net-hesaplama":
    case "ydt-net-hesaplama":
    case "deneme-ortalamasi":
      return "Bu neti her denemede otomatik takip et, grafiğin kendiliğinden çıksın.";
    case "hedef-net-rotasi":
    case "net-rotasi":
      return "Bu rotayı uygulama her sabah günlük duraklara bölsün.";
    case "bu-tempoyla-kac-net":
    case "yks-kac-gun-kaldi":
      return "Kalan günleri haftalık programa çevir, sayaç kilit ekranında dursun.";
    case "tyt-puan-hesaplama":
    case "obp-hesaplama":
    case "tercih-robotu":
    case "net-siralama-tablosu":
    case "bolum-kac-net":
    case "bolum":
    default:
      return "Hedef bölümün için ne çalışacağını her gün Maraton söylesin.";
  }
}
