import type { MetadataRoute } from "next";
import { connection } from "next/server";

import { GetArticles } from "@/data/architecture";
import { SITE_URL } from "@/lib/metadata";
import { GIST_SLUG } from "@/lib/objects";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await connection();
  const articles = await GetArticles();

  return [
    {
      url: SITE_URL,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/chat`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/contact`,
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: `${SITE_URL}/projects`,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/resume.pdf`,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/blogs`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    ...articles.map(({ slug, published, updated }) => ({
      url: `${SITE_URL}/blogs/${slug}`,
      lastModified: updated ?? published,
      changeFrequency: "monthly" as const,
      priority: slug === GIST_SLUG ? 0.9 : 0.8,
    })),
    {
      url: `${SITE_URL}/privacy`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
