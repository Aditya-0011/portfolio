import "server-only";

import { cacheLife } from "next/cache";
import * as v from "valibot";

import { env } from "@/lib/env";
import {
  ArticlesResponseSchema,
  GatewayError,
  type Article,
} from "@/lib/objects";

const RELATIVE_IMAGE = /(!\[[^\]]*\]\()(?![a-z]+:|\/|#)([^)\s]+)/gi;

const articleFile = (path: string) => `${env.ARTICLES_URL}/${path}`;

export const diagramUrl = (slug: string) => `/articles/${slug}/diagram.svg`;

export const withLocalPictures = (markdown: string) =>
  markdown.replaceAll(`](${env.ARTICLES_URL}/`, "](/articles/");

async function fetchDocument(path: string): Promise<Response> {
  const res = await fetch(articleFile(path), {
    cache: "no-store",
    signal: AbortSignal.timeout(10_000),
  });

  if (!res.ok) {
    throw new GatewayError(
      `Request for articles/${path} failed with ${res.status}`,
      res.status,
    );
  }

  return res;
}

export async function GetPicture(slug: string, file: string) {
  const res = await fetchDocument(`${slug}/${file}`);
  return res.arrayBuffer();
}

export async function GetArticles(): Promise<Article[]> {
  "use cache";
  cacheLife({ stale: 300, revalidate: 3600, expire: 604_800 });

  const res = await fetchDocument("index.json");
  const parsed = v.safeParse(ArticlesResponseSchema, await res.json());
  if (!parsed.success) {
    throw new GatewayError(
      `The article list is invalid: ${parsed.issues
        .slice(0, 5)
        .map((issue) => `${v.getDotPath(issue)}: ${issue.message}`)
        .join("; ")}`,
      502,
    );
  }

  return parsed.output.articles;
}

export async function GetArticle(slug: string): Promise<string> {
  "use cache";
  cacheLife("days");

  const res = await fetchDocument(`${slug}/page.md`);
  const markdown = await res.text();
  return markdown.replace(
    RELATIVE_IMAGE,
    (_, start: string, file: string) => start + articleFile(`${slug}/${file}`),
  );
}
