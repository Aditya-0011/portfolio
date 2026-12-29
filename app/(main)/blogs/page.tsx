import { diagramUrl, GetArticles } from "@/data/architecture";
import { BLOG_HEADING, BLOG_SUBTITLE, splitArticles } from "@/lib/blog";
import { pageMetadata } from "@/lib/metadata";
import Card from "@/components/pages/blog/Card";

export const metadata = pageMetadata({
  title: BLOG_HEADING,
  description: BLOG_SUBTITLE,
  path: "/blogs",
});

const GRID_COLUMNS: Record<number, string> = {
  1: "",
  2: "md:grid-cols-2",
};

export default async function Blog() {
  const { gist, deeper } = splitArticles(await GetArticles());

  return (
    <div className="relative min-h-screen bg-neutral-950 py-8 sm:py-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          {BLOG_HEADING}
        </h1>
        <p className="mt-2 text-lg/8 text-white">{BLOG_SUBTITLE}</p>
        <div className="mt-6">
          <Card
            href={`/blogs/${gist.slug}`}
            title={gist.title}
            summary={gist.summary}
            image={diagramUrl(gist.slug)}
            variant="featured"
          />
        </div>
        {deeper.length > 0 ? (
          <section aria-labelledby="going-deeper" className="mt-14">
            <h2
              id="going-deeper"
              className="text-2xl font-bold tracking-tight text-white"
            >
              Going Deeper
            </h2>
            <ul
              role="list"
              className={`mt-6 grid gap-6 ${
                GRID_COLUMNS[deeper.length] ?? "md:grid-cols-2 lg:grid-cols-3"
              }`}
            >
              {deeper.map((article) => (
                <li key={article.slug}>
                  <Card
                    href={`/blogs/${article.slug}`}
                    title={article.title}
                    summary={article.summary}
                    image={diagramUrl(article.slug)}
                    variant={deeper.length === 1 ? "wide" : "grid"}
                  />
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </div>
    </div>
  );
}
