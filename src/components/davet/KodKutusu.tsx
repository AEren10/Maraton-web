"use client";

import { useState } from "react";

export function KodKutusu({ kod, uygulamaAdresi }: { kod: string; uygulamaAdresi: string }) {
  const [kopyalandi, setKopyalandi] = useState(false);

  const kopyala = async () => {
    try {
      await navigator.clipboard.writeText(kod);
      setKopyalandi(true);
      setTimeout(() => setKopyalandi(false), 2000);
    } catch {
      setKopyalandi(false);
    }
  };

  return (
    <div className="kart mt-8 p-5 text-center sm:p-7">
      <p className="text-[12px] font-semibold tracking-[0.16em] text-[var(--text-secondary)]">DAVET KODU</p>
      <p className="mt-2 font-mono text-[34px] font-bold tracking-[0.2em]">{kod}</p>
      <div className="mt-5 grid gap-2 sm:grid-cols-2">
        <button type="button" onClick={kopyala} className="btn btn-brand min-h-11 w-full">
          {kopyalandi ? "Kopyalandı" : "Kodu kopyala"}
        </button>
        <a href={uygulamaAdresi} className="btn min-h-11 w-full">
          Uygulamada aç
        </a>
      </div>
    </div>
  );
}
