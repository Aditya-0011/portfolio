import { GIST_SLUG, type Article } from "@/lib/objects";

export const BLOG_HEADING = "Crimes Against Simplicity";

export const BLOG_SUBTITLE =
  "What I built, why I built it that way, and what it cost me.";
export function splitArticles(articles: Article[]) {
  const gist = articles.find(({ slug }) => slug === GIST_SLUG);
  if (!gist) throw new Error(`The "${GIST_SLUG}" article is missing`);
  return { gist, deeper: articles.filter((article) => article !== gist) };
}

export type Section = { id: string; title: string; articles: Article[] };

type HtmlNode = {
  type: string;
  tagName?: string;
  value?: string;
  properties?: Record<string, unknown>;
  children?: HtmlNode[];
};

const HEADING = /^(#{1,6})\s+(.+?)(?:\s+#+)?\s*$/;
const FENCE = /^\s*(```|~~~)/;
const BLANK_OR_RULE = /^\s*(-{3,}\s*)?$/;

function createSlugger() {
  const seen = new Map<string, number>();
  return (text: string) => {
    const slug = text
      .trim()
      .toLowerCase()
      .replace(/[^\p{L}\p{M}\p{N}\p{Pc}\- ]/gu, "")
      .replace(/ /g, "-");
    const count = seen.get(slug) ?? 0;
    seen.set(slug, count + 1);
    return count === 0 ? slug : `${slug}-${count}`;
  };
}

const plainText = (markdown: string) =>
  markdown.replace(/\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/[`*]/g, "");

const nodeText = (node: HtmlNode): string =>
  node.value ?? node.children?.map(nodeText).join("") ?? "";

export function headingIds() {
  return (tree: HtmlNode) => {
    const slug = createSlugger();
    for (const node of tree.children ?? []) {
      if (/^h[1-6]$/.test(node.tagName ?? "")) {
        node.properties = { ...node.properties, id: slug(nodeText(node)) };
      }
    }
  };
}

export function prepareArticle(source: string, articles: Article[] = []) {
  const slug = createSlugger();
  const lines: string[] = [];
  const sections: Section[] = [];
  let fenced = false;
  let deeper: Article[] = [];

  const closeSection = () => {
    if (deeper.length === 0) return;
    let end = lines.length;
    while (end > 0 && BLANK_OR_RULE.test(lines[end - 1])) end -= 1;
    const links = deeper
      .map((a) => `[${a.title}](/blogs/${a.slug})`)
      .join(", ");
    lines.splice(end, 0, "", `Go deeper: ${links}`, "");
    deeper = [];
  };

  for (const line of source.split(/\r?\n/)) {
    if (FENCE.test(line)) fenced = !fenced;
    const heading = fenced ? null : HEADING.exec(line);

    if (heading) {
      closeSection();
      const title = plainText(heading[2]);
      const id = slug(title);
      deeper = articles.filter(({ section }) => section === title);
      if (heading[1].length === 2) sections.push({ id, title, articles: [] });
      sections.at(-1)?.articles.push(...deeper);
    }
    lines.push(line);
  }
  closeSection();

  return { markdown: lines.join("\n"), sections };
}
