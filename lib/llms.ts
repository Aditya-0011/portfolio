import "server-only";

import { connection } from "next/server";

import { GetArticles } from "@/data/architecture";

export async function articleLinks(): Promise<string> {
  await connection();
  const articles = await GetArticles();
  return articles
    .map(
      ({ slug, title, summary }) => `- [${title}](/blogs/${slug}) - ${summary}`,
    )
    .join("\n");
}

export function llmsResponse(content: string): Response {
  return new Response(content, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
