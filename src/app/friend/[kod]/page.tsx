import { DavetSayfasi, davetMetasi, temizKod } from "@/components/davet/DavetSayfasi";

export const metadata = davetMetasi("friend");

export default async function Sayfa({ params }: { params: Promise<{ kod: string }> }) {
  const { kod } = await params;
  return <DavetSayfasi tur="friend" kod={temizKod(kod)} />;
}
