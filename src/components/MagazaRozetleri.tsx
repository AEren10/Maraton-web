"use client";

import { usePathname } from "next/navigation";
import {
  PLAY_YAYINDA,
  appStoreLink,
  kaynakTemizle,
  playStoreLink,
} from "@/data/magaza";
import { olay } from "./Olcum";

function AppleIkon() {
  return (
    <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor" aria-hidden="true" className="shrink-0">
      <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
    </svg>
  );
}

function PlayIkon() {
  return (
    <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true" className="shrink-0">
      <path fill="#4285F4" d="M3.61 1.814L13.793 12 3.61 22.186a1.75 1.75 0 0 1-.61-1.34V3.154c0-.525.228-1.006.61-1.34z" />
      <path fill="#34A853" d="M17.218 8.575L13.793 12 3.61 1.814c.43-.374 1.057-.46 1.635-.13l11.973 6.89z" />
      <path fill="#FBBC04" d="M20.665 10.558c.89.512.89 1.797 0 2.31l-3.447 1.983L13.793 12l3.425-3.425 3.447 1.983z" />
      <path fill="#EA4335" d="M17.218 15.425L5.245 22.316c-.578.33-1.205.244-1.635-.13L13.793 12l3.425 3.425z" />
    </svg>
  );
}

export function MagazaRozetleri({
  kaynak,
  metin,
}: {
  kaynak?: string;
  metin?: string;
}) {
  const yol = usePathname();
  const slug = kaynakTemizle(kaynak ?? yol);

  const rozetler = (
    <div className="flex flex-wrap items-center gap-3.5">
      <a
        href={appStoreLink(slug)}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => olay("magaza_tiklandi", { magaza: "ios", kaynak: slug })}
        aria-label="App Store'dan İndirin"
        className="ic-kart kart-hover inline-flex min-h-[58px] items-center gap-3.5 rounded-[16px] border border-[var(--line)] px-5 py-3 text-left text-[var(--text)] transition-colors hover:border-[var(--brand)] sm:min-h-[64px] sm:px-6 sm:py-3.5"
      >
        <AppleIkon />
        <span className="flex flex-col leading-none">
          <span className="text-[12px] tracking-[0.02em] text-[var(--text-secondary)]">
            App Store&apos;dan
          </span>
          <span className="mt-1.5 text-[18px] font-semibold tracking-[-0.015em] sm:text-[19px]">
            İndirin
          </span>
        </span>
      </a>

      {PLAY_YAYINDA ? (
        <a
          href={playStoreLink(slug)}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => olay("magaza_tiklandi", { magaza: "android", kaynak: slug })}
          aria-label="Google Play'den İndirin"
          className="ic-kart kart-hover inline-flex min-h-[58px] items-center gap-3.5 rounded-[16px] border border-[var(--line)] px-5 py-3 text-left text-[var(--text)] transition-colors hover:border-[var(--brand)] sm:min-h-[64px] sm:px-6 sm:py-3.5"
        >
          <PlayIkon />
          <span className="flex flex-col leading-none">
            <span className="text-[12px] tracking-[0.02em] text-[var(--text-secondary)]">
              Google Play&apos;den
            </span>
            <span className="mt-1.5 text-[18px] font-semibold tracking-[-0.015em] sm:text-[19px]">
              İndirin
            </span>
          </span>
        </a>
      ) : (
        <span
          aria-disabled="true"
          className="ic-kart inline-flex min-h-[58px] cursor-not-allowed select-none items-center gap-3.5 rounded-[16px] border border-[var(--line)] px-5 py-3 text-left opacity-75 sm:min-h-[64px] sm:px-6 sm:py-3.5"
        >
          <PlayIkon />
          <span className="flex flex-col leading-none">
            <span className="text-[12px] tracking-[0.02em] text-[var(--text-muted)]">
              Android
            </span>
            <span className="mt-1.5 text-[16px] font-medium text-[var(--text-secondary)] sm:text-[17px]">
              Google Play&apos;de yakında
            </span>
          </span>
        </span>
      )}
    </div>
  );

  if (!metin) return rozetler;

  return (
    <div className="kart kart-vurgu mt-6 flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
      <p className="text-[16px] leading-relaxed text-[var(--text-secondary)]">
        {metin}
      </p>
      <div className="shrink-0">{rozetler}</div>
    </div>
  );
}
