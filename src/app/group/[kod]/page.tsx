import { DavetSayfasi, davetMetasi, temizKod } from "@/components/davet/DavetSayfasi";

export const metadata = davetMetasi("group");

export default async function Sayfa({ params }: { params: Promise<{ kod: string }> }) {
  const { kod } = await params;
  return <DavetSayfasi tur="group" kod={temizKod(kod)} />;
}
