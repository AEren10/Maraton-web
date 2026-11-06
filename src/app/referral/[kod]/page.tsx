import { DavetSayfasi, davetMetasi, temizKod } from "@/components/davet/DavetSayfasi";

export const metadata = davetMetasi("referral");

export default async function Sayfa({ params }: { params: Promise<{ kod: string }> }) {
  const { kod } = await params;
  return <DavetSayfasi tur="referral" kod={temizKod(kod)} />;
}
