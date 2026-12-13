import type { MetadataRoute } from "next";

import { env } from "@/lib/env";

export const dynamic = "force-static";

/** robots.txt: на боевом домене индексация открыта, на демо закрыта. */
export default function robots(): MetadataRoute.Robots {
  if (env.noindex) return { rules: { userAgent: "*", disallow: "/" } };

  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${env.siteUrl}/sitemap.xml`,
  };
}
