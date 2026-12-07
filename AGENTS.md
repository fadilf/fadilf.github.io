# AGENTS.md

Guidance for coding agents working in this repository.

## Commands

- **Dev**: `npm run dev` (uses Turbopack)
- **Build**: `npm run build` (static export to `out/`)
- **Lint**: `npm run lint` (ESLint with next/core-web-vitals)

No test framework is configured. Use `npm run build` to check that changes compile and that every blog/project page renders.

## Deployment

Pushing to `master` triggers `.github/workflows/deploy.yml`, which builds the site in one job and publishes `out/` to GitHub Pages in a second job (custom domain set in `public/CNAME`). Keep upload and deploy in separate jobs: running them in the same job can fail with "No artifacts named github-pages were found". The workflow can also be started by hand from the Actions tab. Anything committed to `master` goes live.

## Architecture

Next.js 15 App Router site, statically exported (`output: 'export'` in `next.config.js`). Because of the static export, there are no API routes, no server runtime, and no dynamic rendering. Every dynamic route must implement `generateStaticParams`.

**Routes:**
- `/` (`src/app/page.tsx`): the portfolio. A sidebar intro plus a tag list (Hardware, AI, Data, Web, Tools, Play) next to one image grid of every project. `/#hardware`, `/#ai`, etc. open with that tag highlighted; the old `/#electronics` and `/#fullstack` links map to Hardware and Web.
- `/blog` and `/blog/[slug]`: blog posts read from `src/content/blog/*.mdx`.
- `/project/[slug]`: long-form project pages read from `src/content/projects/*.mdx`.
- `src/app/not-found.tsx`: the 404 page (exported as `out/404.html`).

**Home page:**
- `page.tsx` is a server component holding the intro; `ProjectBrowser.tsx` is the client component with the tag list and grid.
- Project data lives in `src/lib/portfolio.ts`: the `tags` list and one flat `projects` list, newest first. Each project has a short `blurb` shown under its image and one or more `tags`.
- Picking a tag frames its projects (warm-white border, tag label on the image, and a grainy underlight from the `#noisyGlow` SVG filter in `layout.tsx`) and fades the rest to 70% opacity until hovered or focused; picking it again clears it. On wide screens the tag list sticks beside the grid; below `lg` it becomes a sticky, horizontally scrolling chip bar.
- Sticky positioning depends on `<body>` using `overflow-x-clip`, not `overflow-x-hidden` (which makes the body a scroll container and stops anything sticking).
- Every page except the home page starts with `SiteHeader.tsx` (name plus Work / Blog / GitHub / LinkedIn).

**Blog and project content:**
- `src/lib/blog.ts` and `src/lib/projects.ts` read the MDX files with `gray-matter`. The filename (minus `.mdx`) is the slug.
- Blog frontmatter: `title`, `date` (`"YYYY-MM-DD"`, which also sets the sort order, newest first), `excerpt`. Project frontmatter: `title`, `excerpt`.
- `src/app/blog/MdxArticle.tsx` renders both blogs and projects with `next-mdx-remote/rsc` and `rehype-pretty-code` (Shiki, `github-dark-dimmed` theme). It also sets the shared prose styling.
- MDX components available in posts: `LightboxImage` (also used for every Markdown image), `ExpandableCard`, and `PlaygroundEmbed` (an iframe for embedding a static web app). To make a new component available, add it to the `components` map in `MdxArticle.tsx`.
- Each post's static assets go in `public/blogs/<slug>/` and are referenced by absolute path (e.g. `/blogs/<slug>/image.png`). URL-encode spaces in filenames.

**Path alias:** `@/*` maps to `./src/*`.

**Styling:** Tailwind CSS 3 with a dark "noir" theme: near-black background, warm-white text, Atkinson Hyperlegible Next (self-hosted through `@fontsource-variable/atkinson-hyperlegible-next`, so builds need no network). Use the `noir-*` color tokens in `tailwind.config.js` (`noir-bg`, `noir-text`, `noir-muted`, `noir-line`, etc.) instead of raw colors. The `@tailwindcss/typography` plugin styles the MDX prose.

**Texture effects:**
- Film grain: the fixed `.film-grain` overlay in `layout.tsx`, styled in `globals.css` (a tiled SVG noise image at 5% opacity).
- "Aged lit sign" text: add the `smudge` class to an element. It applies the SVG filter `#smudge` defined once in `layout.tsx` (a faint warm glow, uneven grime and a slight warp). Use it on headings, navigation and short labels, not on long paragraphs or images.

## Repository notes

- `public/blogs/*/playground/` holds prebuilt bundles from other projects. Treat them as build output and don't edit them by hand.
- `out/`, `.next/`, and `tmp/` are generated or scratch directories. Don't edit them, and don't commit them.
