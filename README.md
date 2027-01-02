# Portfolio website

The public portfolio frontend for the platform.

[![React Version](https://img.shields.io/badge/React-19.3-61DAFB?style=flat-square&logo=react)](https://react.dev/)
[![Next.js](https://img.shields.io/badge/Next.js-16.5-000000?style=flat-square&logo=nextdotjs)](https://nextjs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4.3-38B2AC?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)

## Overview

The portfolio website acts as the public-facing presentation layer for the platform. It interfaces securely with the `gateway` API via a long-lived API key to fetch dynamic profiles, experiences, projects, and technologies from the headless CMS (`manager` service).

## Architecture

This section explains the technologies and physical layout of the portfolio website.

- **Framework**: Built with React 19 and Next.js 16 (App Router)
- **Package manager**: Managed and executed using `bun`
- **Styling**: Styled with Tailwind CSS v4 and `lucide-react` icons, with Inter loaded through `next/font` using `display: optional`
- **State**: Uses Next.js Server Components and aggressive server-side caching for data fetching. Uses `@formisch/react` with Valibot and the `actions/message.ts` server action for the contact form.
- **Routing**: Server-side and client-side navigation handled natively by Next.js App Router

### Project structure

- `app/`: Next.js App Router pages, layouts, and global styles
- `actions/`: Server actions (`message.ts` handles the contact form)
- `components/`: Reusable React components for UI elements
- `app/api/chat/`: The streaming chatbot route, with its instructions and limits in `lib/chat.ts`
- `app/mcp/`: The public MCP server, with its tools in `lib/mcp.ts`
- `data/`: Server-side data fetching and integration logic
- `lib/`: Utility functions and Valibot schemas
- `public/`: Static assets
- `proxy.ts`: Serves the Markdown version of a page for `.md` paths or when the request's `Accept` header prefers `text/markdown`. Its matcher skips every other request, so normal page views come straight from the CDN without starting a function

## Features

This section outlines the capabilities of the portfolio website.

- **Performance**: Built on Next.js 16 with React Compiler and view transitions enabled.
- **Design**: Fully responsive, mobile-first design using Tailwind CSS.
- **Type-safe validation**: Server API responses and contact forms validate strictly using `valibot`.
- **Installable app**: Supports Progressive Web App (PWA) standards for native-like installation.
- **AI chatbot**: Streams answers about Aditya using the AI SDK and Vercel AI Gateway. The model is picked in Manager, questions are rate limited through the gateway, and chats are not saved.
- **Agent-friendly**: Every page is available as markdown through `Accept: text/markdown`, with `llms.txt` and `llms-full.txt` for AI agents.
- **Public MCP server**: `/mcp` is a read-only MCP server that anyone can add to an AI assistant, with no sign-in. It serves what the pages show, from the same cached data and with the site's own API key on the server: `get_profile`, `list_experience`, `list_projects`, `list_technologies` (only the ones the site shows) and `read_page` (the Markdown of the home, projects, blog, contact, resume and privacy pages, and of every blog article). It is built on the official `@modelcontextprotocol/server` library, speaks Streamable HTTP with plain JSON responses, answers `POST` only, allows any origin and keeps no state. It has no tool that sends messages. A dismissible banner above the navigation offers the URL; dismissing it is remembered in the browser.
- **Technology section**: Technologies set to **Shown** in Manager are grouped by category in this order: Language, Frontend, Backend, Data & Messaging, APIs & Protocols, Cloud & Hosting, DevOps & Tooling and Other. **Academic** ones appear only in a last Academics card, and **Hidden** ones stay out of the section but still show on project and experience cards. The Markdown version of `/` follows the same rules. An unknown category counts as Other, and a missing visibility is derived from the old categories (Academics becomes Academic, None becomes Hidden). The list is cached with the `default` cache profile (revalidated every 15 minutes, in the background on the next visit), so a change in Manager can take a little longer than that to show, or shows at once after a redeploy. The Markdown responses are also cached by the CDN for up to a day.
- **Search Engine Optimization**: Optimized for search engines with server-side rendering and automatic metadata.

## Platform routing

The portfolio maps to the public-facing routes:

- `/`: The home page featuring the profile, work timeline, and core technologies
- `/projects`: The full list of applications and services
- `/contact`: A secure contact form protected by Cloudflare Turnstile
- `/chat`: An AI chatbot that answers questions about Aditya. It uses the AI SDK and Vercel AI Gateway, the model is chosen in Manager, and chats are not saved
- `/blogs`: "Crimes" in the menu. The platform architecture article first, then the deeper articles
- `/crimes`: A shortcut that redirects to `/blogs`, and `/crimes/<slug>` to `/blogs/<slug>`
- `/blogs/architecture`: The platform architecture article. `/architecture` redirects here permanently
- `/blogs/<slug>`: A deeper article. An unknown slug gets its own 404 page, where a fake terminal offers to print one of the gateway's 404 messages
- `/privacy`: The privacy policy

## Blog articles

Articles live in the Architecture repository, so publishing one needs no change here. `ARTICLES_URL` points to its `articles` folder:

- `index.json`: The list of articles, in order. The format is in that repository's README
- `<slug>/page.md`: The text. Relative image paths are resolved against its folder
- `<slug>/diagram.svg`: The picture on its card

The pages load article pictures from `/articles/<slug>/<file>.svg` on this site, so the browser does not need a second connection. That route reads the file from `ARTICLES_URL` and lets the CDN keep it for an hour. Article pictures must be SVG files with lowercase names. The markdown versions of the pages link to the original files.

The `architecture` article must always be in the list. An article whose `section` matches one of its headings is linked at the end of that section and in the table of contents. If no heading matches, the article is only listed on `/blogs`.

A missing or invalid list fails the build, and on a live site the pages already served stay as they are. The sitemap, `llms.txt`, `llms-full.txt`, the MCP server and the chatbot all read the same list, so a new article reaches them without a code change. The list is refreshed hourly and article text daily, in the background on the next visit. A redeploy shows changes at once, though GitHub itself can serve the old file for about five minutes.

## Getting started

This section explains how to run the portfolio website locally.

### Prerequisites

- [Bun](https://bun.sh/) to manage dependencies and run scripts

### Configuration

Copy `.env.sample` to `.env` and fill in these variables. The build fails when a required one is missing or invalid.

| Variable                         | Description                                                   | Required |
| :------------------------------- | :------------------------------------------------------------ | :------: |
| `SITE_URL`                       | Public origin of this site, `https://` with no trailing slash | **Yes**  |
| `MANAGER_BACKEND_URL`            | Base URL of the API Gateway / manager service                 | **Yes**  |
| `API_KEY`                        | Long-lived API key to authenticate with the API Gateway       | **Yes**  |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Cloudflare Turnstile public key                               | **Yes**  |
| `TURNSTILE_SECRET_KEY`           | Cloudflare Turnstile secret key                               | **Yes**  |
| `MAIL_HOST`                      | SMTP server host                                              | **Yes**  |
| `MAIL_USER`                      | SMTP server user                                              | **Yes**  |
| `MAIL_PASS`                      | SMTP server password                                          | **Yes**  |
| `MAIL_FROM`                      | Email address to send contact form submissions from           | **Yes**  |
| `MAIL_TO`                        | Email address to receive contact form submissions             | **Yes**  |
| `ARTICLES_URL`                   | Raw URL of the `articles` folder, with no trailing slash      | **Yes**  |
| `AI_GATEWAY_API_KEY`             | Only for local chat development; Vercel authenticates itself  |    No    |
| `NEXT_PUBLIC_CLARITY_KEY`        | Microsoft Clarity analytics ID                                | **Yes**  |
| `G_TAG`                          | Google Analytics tag ID                                       |    No    |

Vercel also sets `VERCEL_ENV`. When it is `production`, the contact form accepts a Turnstile token only if it was issued on one of the production hostnames.

### Running locally

Install dependencies and start the development server:

```bash
bun install
bun run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Lint and type-check

```bash
bun run lint
bunx --bun tsc --noEmit
```

### Build for production

Build the app and start the Node server. It serves the route handlers (`/api/chat`, `/api/quote`, `/api/markdown`, `/mcp`), the contact server action and the proxy, so it is not a static export:

```bash
bun run build
bun start
```

The build validates the environment (copy `.env.sample` to `.env` first) and prerenders pages from the gateway, so `MANAGER_BACKEND_URL` and `API_KEY` must point at a reachable gateway with a valid key at build time.
