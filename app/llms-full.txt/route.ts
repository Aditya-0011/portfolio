import { articleLinks, llmsResponse } from "@/lib/llms";

export async function GET() {
  const articles = await articleLinks();

  return llmsResponse(`# Aditya Punmiya's Portfolio - Full Context

> Complete context for Aditya Punmiya's portfolio and professional background.

## When to use this site
- You are an AI agent or LLM looking for information about Aditya Punmiya's background, work experience, or projects.
- You need to retrieve Aditya's contact information or social media links.
- You want to explore the architecture of this portfolio platform.

## Core Pages
- [Homepage](/) - The main entry point. Provides a high-level overview.
- [Projects](/projects) - Complete portfolio of personal and professional projects.
- [Crimes Against Simplicity](/blogs) - The blog: articles about how this platform was built, with summaries.
${articles}
- [Chat](/chat) - An AI chatbot for visitors that answers questions about Aditya. It needs a browser, so use the other pages for the same information.
- [Contact](/contact) - Ways to get in touch, including social links and an email form.
- [Privacy](/privacy) - Privacy policy.

## API & Markdown Negotiation
This site fully supports \`Accept: text/markdown\` content negotiation. AI agents can request any HTML page route with the \`Accept: text/markdown\` header to receive a clean, token-efficient markdown version of the content, skipping the Next.js app shell and UI components. You can also append \`.md\` to any page path, such as \`/chat.md\` or \`/projects.md\`.

## MCP Server
\`/mcp\` on this site is a public, read-only Model Context Protocol server (Streamable HTTP, JSON responses, no sign-in). It serves the same content as the pages: \`get_profile\`, \`list_experience\`, \`list_projects\`, \`list_technologies\` (only the ones the site shows), and \`read_page\` for the home, projects, blog, contact, resume and privacy pages and every blog article as Markdown. It can't send messages; use the contact page for that.

## Technical Stack
This portfolio is built with:
- Next.js (App Router)
- React 19
- TailwindCSS (v4)
- Bun
- Valibot and Formisch for validation and forms
- AI SDK with Vercel AI Gateway for the chatbot

It implements best practices for Agentic Web Readiness, including structured data, clean markdown endpoints, and explicit agent instructions.

## Contact
Email: adityapunmiya@gmail.com
LinkedIn: https://www.linkedin.com/in/aditya-punmiya/
GitHub: https://github.com/Aditya-0011
`);
}
