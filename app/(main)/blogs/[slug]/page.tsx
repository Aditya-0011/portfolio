import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";

import {
  GetArticle,
  GetArticles,
  withLocalPictures,
} from "@/data/architecture";
import { prepareArticle, splitArticles } from "@/lib/blog";
import {
  architectureMarkdownComponents,
  articleMarkdownComponents,
} from "@/lib/markdown-components";
import { pageMetadata } from "@/lib/metadata";
import ArticlePage from "@/components/pages/blog/ArticlePage";

export const ensureStatic = "navigation";

type Props = { params: Promise<{ slug: string }> };

async function findArticle({ params }: Props) {
  const { slug } = await params;
  const articles = await GetArticles();
  const article = articles.find((item) => item.slug === slug);
  if (!article) notFound();

  const { gist, deeper } = splitArticles(articles);
  return article === gist
    ? { article, deeper }
    : { article, gist, next: deeper[deeper.indexOf(article) + 1] };
}

export async function generateStaticParams() {
  const articles = await GetArticles();
  return articles.map(({ slug }) => ({ slug }));
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { article } = await findArticle(props);
  return pageMetadata({
    title: article.pageTitle ?? article.title,
    description: article.summary,
    path: `/blogs/${article.slug}`,
    article,
  });
}

function FooterLink({
  label,
  href,
  children,
}: {
  label: string;
  href: string;
  children: ReactNode;
}) {
  return (
    <p>
      <span className="text-white/50">{label} </span>
      <Link
        href={href}
        className="rounded-sm font-semibold text-blue-400 underline decoration-white/30 underline-offset-4 transition-colors duration-300 hover:text-rose-400 hover:decoration-rose-400 focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:outline-none"
      >
        {children}
      </Link>
    </p>
  );
}

export default async function BlogArticle(props: Props) {
  const { article, gist, deeper, next } = await findArticle(props);
  const source = withLocalPictures(await GetArticle(article.slug));

  return (
    <ArticlePage
      path={`/blogs/${article.slug}`}
      title={article.title}
      description={article.summary}
      published={article.published}
      updated={article.updated}
      components={
        gist ? articleMarkdownComponents : architectureMarkdownComponents
      }
      {...prepareArticle(source, deeper)}
    >
      {gist ? (
        <div className="mt-14 flex flex-wrap justify-between gap-4 border-t border-red-500/30 pt-8">
          <FooterLink label="Back to:" href={`/blogs/${gist.slug}`}>
            The Whole Platform
          </FooterLink>
          {next ? (
            <FooterLink label="Next:" href={`/blogs/${next.slug}`}>
              {next.title}
            </FooterLink>
          ) : null}
        </div>
      ) : null}
    </ArticlePage>
  );
}
