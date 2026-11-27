# souptik.me

Personal site of Souptik Samanta, live at [souptik.me](https://souptik.me).

Built with Next.js (App Router), React and Tailwind CSS v4, and deployed on Vercel.

## Run it locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Where things live

| File | What it holds |
| --- | --- |
| `app/data.ts` | All the content: projects, events, skills and testimonials |
| `app/portfolio.tsx` | The page layout |
| `app/page.tsx` | Fetches live GitHub star counts (refreshed hourly) |
| `app/layout.tsx` | Fonts, SEO metadata and structured data |
| `app/robots.ts`, `app/sitemap.ts` | `robots.txt` and `sitemap.xml` |
| `public/img/` | Project and event photos |

To add a project, add an entry to `featured` or `projects` in `app/data.ts`. Put any image in `public/img/` and set its real width and height.
