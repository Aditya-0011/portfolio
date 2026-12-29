import type { ReactNode } from "react";
import Link from "next/link";
import ReactMarkdown, { type Components } from "react-markdown";

import { headingIds, type Section } from "@/lib/blog";
import { SITE_URL } from "@/lib/metadata";
import JsonLd from "@/components/JsonLd";

type Props = {
  path: `/blogs/${string}`;
  title: string;
  description: string;
  published: string;
  updated?: string;
  markdown: string;
  sections: Section[];
  components: Components;
  children?: ReactNode;
};

const REHYPE_PLUGINS = [headingIds];

export default function ArticlePage({
  path,
  title,
  description,
  published,
  updated,
  markdown,
  sections,
  components,
  children,
}: Props) {
  return (
    <div className="relative py-8 sm:py-16">
      <JsonLd
        data={{
          "@type": "BlogPosting",
          headline: title,
          description,
          url: `${SITE_URL}${path}`,
          mainEntityOfPage: `${SITE_URL}${path}`,
          inLanguage: "en",
          author: { "@id": `${SITE_URL}/#person` },
          publisher: { "@id": `${SITE_URL}/#person` },
          datePublished: published,
          dateModified: updated ?? published,
        }}
      />
      <div className="relative mx-auto grid w-full max-w-7xl gap-16 px-4 sm:px-6 lg:px-8 xl:grid-cols-[minmax(0,1fr)_15rem]">
        <div className="min-w-0 wrap-anywhere">
          <article className="prose-pre:scrollbar-thin prose-pre:scrollbar-thumb-neutral-700 prose-pre:scrollbar-track-transparent prose prose-invert prose-rose prose-headings:scroll-mt-28 prose-code:before:content-none prose-code:after:content-none prose-blockquote:font-normal prose-blockquote:not-italic prose-img:rounded-xl prose-img:shadow-2xl max-w-none text-base/relaxed text-pretty text-white/70 [&_blockquote_p]:before:content-none [&_blockquote_p]:after:content-none">
            <ReactMarkdown
              components={components}
              rehypePlugins={REHYPE_PLUGINS}
            >
              {markdown}
            </ReactMarkdown>
          </article>
          {children}
        </div>
        {sections.length > 0 ? (
          <nav
            aria-labelledby="on-this-page"
            className="sticky top-28 hidden max-h-[calc(100vh-9rem)] scrollbar-thin scrollbar-thumb-neutral-700 scrollbar-track-transparent self-start overflow-y-auto text-sm wrap-anywhere xl:block"
          >
            <p id="on-this-page" className="mb-4 font-bold text-white/90">
              On This Page
            </p>
            <ul className="space-y-3">
              {sections.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="rounded-sm text-white/60 transition-colors duration-200 hover:text-rose-400 focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:outline-none"
                  >
                    {section.title}
                  </a>
                  {section.articles.map((article) => (
                    <Link
                      key={article.slug}
                      href={`/blogs/${article.slug}`}
                      className="mt-1 block rounded-sm pl-3 text-blue-400 transition-colors duration-200 hover:text-rose-400 focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:outline-none"
                    >
                      <span aria-hidden="true">↳ </span>
                      {article.title}
                    </Link>
                  ))}
                </li>
              ))}
            </ul>
          </nav>
        ) : null}
      </div>
    </div>
  );
}
