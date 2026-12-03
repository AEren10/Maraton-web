import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { YasalBolum, YasalSayfa } from "@/components/YasalSayfa";
import { kirintiYolu, sayfaMetasi } from "@/lib/schema";

export const metadata: Metadata = sayfaMetasi({
  title: "Maraton Kullanım Koşulları | Maraton",
  description:
    "Maraton mobil uygulamasının kullanımına, kullanıcı sorumluluklarına ve hizmet koşullarına ilişkin kısa bilgiler.",
  yol: "/terms",
});

export default function TermsPage() {
  return (
    <>
      <JsonLd
        data={kirintiYolu([
          { ad: "Ana sayfa", yol: "/" },
          { ad: "Kullanım Koşulları", yol: "/terms" },
        ])}
      />
      <YasalSayfa
        baslik="Maraton Kullanım Koşulları"
        aciklama="Bu koşullar, eğitim ve çalışma takibi için sunulan Maraton mobil uygulamasının kullanımına ilişkin temel kuralları açıklar."
        guncelleme="3 Aralık 2026"
      >
        <YasalBolum baslik="Hizmetin kapsamı">
          <p>
            Maraton, eğitim ve çalışma takip uygulamasıdır. Uygulamadaki veriler,
            tahminler ve öneriler bilgilendirme amacı taşır; sınav başarısı, puan,
            net veya sıralama garantisi vermez.
          </p>
        </YasalBolum>

        <YasalBolum baslik="Kullanıcı sorumlulukları">
          <p>
            Hesabınızın ve giriş bilgilerinizin güvenliğinden siz sorumlusunuz.
            Uygulama hukuka aykırı, yanıltıcı, başkalarının haklarını ihlal eden
            veya hizmetin çalışmasını bozacak biçimde kullanılamaz.
          </p>
        </YasalBolum>

        <YasalBolum baslik="Kullanıcı içeriği ve sıfır tolerans">
          <p>
            Kullanıcı adı, profil fotoğrafı ve grup adı gibi diğer kullanıcıların
            görebileceği içeriklerde hakaret, taciz, nefret söylemi, cinsel
            içerik, şiddet veya kişisel bilgi paylaşımına sıfır tolerans
            uygulanır. Uygunsuz bir içeriği uygulama içinden bildirebilir veya
            destekmaraton@gmail.com adresine yazabilirsiniz. Bildirimler en geç
            24 saat içinde incelenir; ihlal eden içerik kaldırılır ve ihlal
            tekrarlanırsa hesap kapatılır. Rahatsız olduğunuz bir kullanıcıyı
            uygulama içinden engelleyebilirsiniz.
          </p>
        </YasalBolum>

        <YasalBolum baslik="Fikri haklar ve hizmet değişiklikleri">
          <p>
            Maraton markası, tasarımı ve yazılımı ilgili hak sahiplerine aittir.
            Hizmet; bakım, güvenlik çalışmaları ve güncellemeler nedeniyle zaman
            içinde değişebilir veya geçici olarak kullanılamayabilir.
          </p>
        </YasalBolum>

        <YasalBolum baslik="Maraton+ ve ödemeler">
          <p>
            Maraton ücretsiz kullanılır. Maraton+ isteğe bağlı ücretli bir
            pakettir; ücretsiz sürümün sınırlarını kaldırır ve ek analizler sunar.
            Maraton+&apos;ı bir kez 7 gün ücretsiz deneyebilirsiniz. Deneme
            uygulamadaki &quot;7 gün ücretsiz başla&quot; ile başlar, ödeme bilgisi
            istenmez ve 7 gün sonra kendiliğinden biter; otomatik ücret alınmaz.
          </p>
          <p>
            Satın alımlar App Store veya Google Play hesabınız üzerinden yapılır ve
            ücret bu hesaptan tahsil edilir. Güncel fiyat, satın almadan önce
            uygulamada gösterilir; fiyatlar zaman içinde değişebilir, ancak
            değişiklik satın aldığınız dönemi etkilemez.
          </p>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-[var(--text-secondary)] marker:text-[var(--brand)]">
            <li>
              <strong className="text-[var(--text)]">Aylık Maraton+:</strong> otomatik
              yenilenen aylık aboneliktir. Dönem bitiminden en az 24 saat önce iptal
              edilmezse her ay aynı hesaptan yenilenir. İptal, App Store veya Google
              Play abonelik ayarlarından yapılır; iptal sonrasında erişim ödenen
              dönemin sonuna kadar sürer.
            </li>
            <li>
              <strong className="text-[var(--text)]">Sınava kadar Maraton+:</strong> tek
              ödemedir, otomatik yenilenmez. YKS 2027 paketi 30 Haziran 2027&apos;de
              sona erer.
            </li>
            <li>
              <strong className="text-[var(--text)]">12 ay Maraton+:</strong> tek
              ödemedir, otomatik yenilenmez; satın alma tarihinden itibaren 12 ay
              sürer.
            </li>
          </ul>
          <p>
            İade talepleri Apple veya Google&apos;ın iade politikalarına göre ilgili
            mağaza üzerinden yapılır. Satın alımlarınızı başka bir cihazda
            uygulamadaki &quot;Satın alımları geri yükle&quot; seçeneğiyle geri
            yükleyebilirsiniz. Maraton+ sona erdiğinde kayıtlarınız silinmez;
            ücretsiz sürümün sınırları yeniden geçerli olur.
          </p>
        </YasalBolum>

        <YasalBolum baslik="Hesabınızı silme">
          <p>
            Hesabınızı istediğiniz zaman silebilirsiniz. İzlenecek adımlar için
            {" "}
            <Link className="baglanti inline-flex min-h-11 items-center" href="/delete-account">
              Maraton Hesabı ve Verileri Silme
            </Link>
            {" "}sayfasını inceleyin.
          </p>
        </YasalBolum>

        <YasalBolum baslik="Gizlilik ve iletişim">
          <p>
            Verilerinizin işlenmesi hakkında
            {" "}
            <Link className="baglanti inline-flex min-h-11 items-center" href="/privacy">
              Maraton Gizlilik Politikası
            </Link>
            {" "}geçerlidir. Sorularınız için
            {" "}
            <a className="baglanti inline-flex min-h-11 items-center" href="mailto:destekmaraton@gmail.com">
              destekmaraton@gmail.com
            </a>
            {" "}adresine yazabilirsiniz.
          </p>
        </YasalBolum>
      </YasalSayfa>
    </>
  );
}
