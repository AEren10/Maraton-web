import Link from "next/link";
import { kirintiYolu } from "@/lib/schema";
import { JsonLd } from "./JsonLd";

export function EkmekKirintisi({
  parcalar,
}: {
  parcalar: { ad: string; yol: string }[];
}) {
  return (
    <>
      <JsonLd data={kirintiYolu(parcalar)} />
      <nav aria-label="Ekmek kırıntısı" className="mb-4">
        <ol className="flex flex-wrap items-center gap-1.5 text-[13px] text-[var(--text-muted)]">
          {parcalar.map((p, i) => {
            const son = i === parcalar.length - 1;
            return (
              <li key={p.yol} className="inline-flex items-center gap-1.5">
                {i > 0 ? <span aria-hidden="true">&gt;</span> : null}
                {son ? (
                  <span aria-current="page" className="text-[var(--text-secondary)]">
                    {p.ad}
                  </span>
                ) : (
                  <Link href={p.yol} className="hover:text-[var(--text)]">
                    {p.ad}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
