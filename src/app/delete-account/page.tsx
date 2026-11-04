import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { YasalBolum, YasalSayfa } from "@/components/YasalSayfa";
import { kirintiYolu, sayfaMetasi } from "@/lib/schema";

export const metadata: Metadata = sayfaMetasi({
  title: "Maraton Hesabı ve Verileri Silme | Maraton",
  description:
    "Maraton hesabınızı uygulama içinden silme veya e-posta ile hesap silme talebi gönderme adımları.",
  yol: "/delete-account",
});

export default function DeleteAccountPage() {
  return (
    <>
      <JsonLd
        data={kirintiYolu([
          { ad: "Ana sayfa", yol: "/" },
          { ad: "Hesap ve Verileri Silme", yol: "/delete-account" },
        ])}
      />
      <YasalSayfa
        baslik="Maraton Hesabı ve Verileri Silme"
        aciklama="Maraton hesabınızı uygulama içinden doğrudan silebilir veya uygulamaya erişemiyorsanız e-posta yoluyla silme talebi gönderebilirsiniz."
      >
        <YasalBolum baslik="Uygulama içinden silme">
          <p>Uygulamada aşağıdaki yolu izleyin:</p>
          <p className="ic-kart mt-4 px-4 py-3 font-semibold text-[var(--text)]">
            Profil <span aria-hidden="true">→</span> Ayarlar <span aria-hidden="true">→</span> Hesabımı sil
          </p>
          <p>Hesap silme seçeneğine şu alternatif yoldan da ulaşabilirsiniz:</p>
          <p className="ic-kart mt-4 px-4 py-3 font-semibold text-[var(--text)]">
            Profil <span aria-hidden="true">→</span> Ayarlar <span aria-hidden="true">→</span> Gizlilik ve şartlar <span aria-hidden="true">→</span> Hesabımı sil
          </p>
        </YasalBolum>

        <YasalBolum baslik="Uygulamaya erişemiyorsanız">
          <p>
            Uygulamayı kaldırdıysanız veya uygulamaya erişemiyorsanız,
            hesabınızda kullandığınız e-posta adresinden
            {" "}
            <a className="baglanti inline-flex min-h-11 items-center" href="mailto:destekmaraton@gmail.com">
              destekmaraton@gmail.com
            </a>
            {" "}adresine silme talebi gönderin.
          </p>
          <p>
            Talep, hesapla ilişkili e-posta adresi üzerinden doğrulanır. Sizden
            şifre, kimlik fotoğrafı veya başka bir kişisel bilgi istemeyiz.
          </p>
          <a
            className="btn btn-brand mt-6 min-h-11 w-full sm:w-auto"
            href="mailto:destekmaraton@gmail.com?subject=Hesap%20Silme%20Talebi"
          >
            destekmaraton@gmail.com adresine e-posta gönder
          </a>
        </YasalBolum>

        <YasalBolum baslik="Hangi veriler silinir?">
          <p>
            Hesap silindiğinde profiliniz, çalışma kayıtlarınız, deneme
            sonuçlarınız, hedefleriniz, planlarınız, yanlış defteri kayıtlarınız
            ve yüklediğiniz kullanıcı dosyaları silinir.
          </p>
          <p>
            Verilerin nasıl işlendiği hakkında daha fazla bilgi için
            {" "}
            <Link className="baglanti inline-flex min-h-11 items-center" href="/privacy">
              Maraton Gizlilik Politikası
            </Link>
            {" "}sayfasını inceleyin.
          </p>
        </YasalBolum>
      </YasalSayfa>
    </>
  );
}
