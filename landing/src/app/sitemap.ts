import type { MetadataRoute } from "next";

import { env } from "@/lib/env";

export const dynamic = "force-static";

/** sitemap.xml: у лендинга одна страница. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${env.siteUrl}/`, changeFrequency: "monthly", priority: 1 }];
}
