import type { MetadataRoute } from "next";
import { ARACLAR } from "@/data/araclar";
import { BOLUMLER } from "@/data/bolumler";
import {
  KARSILASTIRMALAR,
  NETLER,
  ROTALAR,
  bolumSlug,
  karsilastirmaSlug,
  netSlug,
  rotaSlug,
} from "@/data/programatik";

const SITE = "https://maratonapp.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const bugun = new Date();
  return [
    { url: SITE, lastModified: bugun, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE}/araclar`, lastModified: bugun, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE}/bolum`, lastModified: bugun, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE}/net`, lastModified: bugun, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE}/net-rotasi`, lastModified: bugun, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE}/karsilastir`, lastModified: bugun, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE}/rehber`, lastModified: bugun, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE}/yks-2027-takvimi`, lastModified: bugun, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE}/veriler`, lastModified: bugun, changeFrequency: "monthly", priority: 0.5 },
    { url: `${SITE}/sss`, lastModified: bugun, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE}/maraton`, lastModified: bugun, changeFrequency: "monthly", priority: 0.5 },
    { url: `${SITE}/gizlilik`, lastModified: bugun, changeFrequency: "yearly", priority: 0.4 },
    { url: `${SITE}/privacy`, lastModified: bugun, changeFrequency: "yearly", priority: 0.4 },
    { url: `${SITE}/terms`, lastModified: bugun, changeFrequency: "yearly", priority: 0.4 },
    { url: `${SITE}/support`, lastModified: bugun, changeFrequency: "monthly", priority: 0.4 },
    { url: `${SITE}/delete-account`, lastModified: bugun, changeFrequency: "yearly", priority: 0.4 },
    ...ARACLAR.map((a) => ({
      url: `${SITE}/${a.slug}`,
      lastModified: bugun,
      changeFrequency: "weekly" as const,
      priority: a.tur === "rota" ? 0.9 : 0.7,
    })),
    ...BOLUMLER.map((b) => ({
      url: `${SITE}/bolum/${bolumSlug(b)}`,
      lastModified: bugun,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...NETLER.map((n) => ({
      url: `${SITE}/net/${netSlug(n)}`,
      lastModified: bugun,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...ROTALAR.map((r) => ({
      url: `${SITE}/net-rotasi/${rotaSlug(r.bas, r.son)}`,
      lastModified: bugun,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...KARSILASTIRMALAR.map((c) => ({
      url: `${SITE}/karsilastir/${karsilastirmaSlug(c.a, c.b)}`,
      lastModified: bugun,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
  ];
}
