# Emunot Sharma Emmanuel — Portfolio

Personal portfolio of **Emunot Sharma Emmanuel**, a Creative Designer, IT Specialist, software developer and cybersecurity learner based in Kampala, Uganda. Design, software, security research and web work.

Live site: [portfolio-yang-riks-projects.vercel.app](https://portfolio-yang-riks-projects.vercel.app)

## Stack

- [Next.js](https://nextjs.org/) (App Router)
- [Once UI](https://once-ui.com) — design system and components
- MDX for project case studies
- TypeScript, Sass

Built on the [Magic Portfolio](https://github.com/once-ui-system/magic-portfolio) template.

## Getting started

Requires Node.js 18.17+.

```bash
npm install
npm run dev
```

The dev server runs on [http://localhost:3000](http://localhost:3000).

## Project structure

```
src/
  app/                 # routes: home, about, work, blog, gallery
  app/work/projects/   # project case studies (.mdx)
  components/          # layout, cards, header/footer, MDX helpers
  resources/
    content.tsx        # personal info, socials, CV and page copy
    once-ui.config.ts  # theme, routes, SEO, effects
  types/
public/images/         # avatar, project images, gallery
```

## Editing content

- **Bio, socials, experience, skills** — `src/resources/content.tsx`
- **Theme, enabled routes, SEO base URL, schema** — `src/resources/once-ui.config.ts`
- **Projects** — add an `.mdx` file with frontmatter to `src/app/work/projects/`
- **Projects shown on the home page** — `src/components/work/Projects.tsx`

Frontmatter fields for a project:

```yaml
title: "Project name"
publishedAt: "2024-06-01"
summary: "One-line description used on cards and social previews."
image: "/images/projects/example/cover.jpg"
images:
  - "/images/projects/example/cover.jpg"
tag: "Web Development"
team:
  - name: "Emunot Sharma"
    role: "Designer & Developer"
    avatar: "/images/avatar.jpg"
    linkedIn: "https://www.linkedin.com/in/sharma-emmanuel/"
link: "https://example.com"
```

## Environment variables

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_BASE_URL` | Canonical site URL used in metadata, sitemap and social previews. Defaults to the Vercel production URL. |
| `PAGE_ACCESS_PASSWORD` | Password for routes listed in `protectedRoutes` (none are enabled by default). |

Copy `.env.example` to `.env.local` if you need to override them.

## Deployment

The repo is connected to Vercel and deploys from `master`. Make sure **Deployment Protection** is disabled for Production if the site should be publicly reachable.

## License and attribution

The site content and images are © Emunot Sharma Emmanuel. The underlying Magic Portfolio template is distributed under [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/); attribution to Once UI is required and is kept in the footer. Commercial use of the template requires a [Once UI Pro](https://once-ui.com/pricing) license.
