# mayank kumar — personal site

A static Astro site. There's no client framework: just a few small scripts for the GitHub
calendar, the guestbook, the typing laptop and the nav highlight.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static output in dist/
```

## Editing content

| What | Where |
| --- | --- |
| Name, role, location, photo, email, social links, availability | `src/config/site.ts` |
| Projects, achievements, writing | `src/data/content.ts` |
| Sidebar / menu sections | `src/data/nav.ts` |

Everything lives on one page. The only other pages are the stories at `/writing/<slug>`.

Anything set to `null` or left out is hidden. Nothing on the page is filled in with placeholders.

- **Photo:** currently your GitHub avatar. Put a photo in `public/` (e.g. `public/me.jpg`) and set `photo: '/me.jpg'`.
- **Email / LinkedIn:** add them in `site.ts` and they appear in the sidebar, menu and contact section.
- **Writing:** entries with `status: 'draft'` show as "coming soon". A `published` entry with a `slug` and `body`
  gets its own page at `/writing/<slug>`. Lines in `body` starting with `## ` become subheadings, and `facts`
  show as a small row at the top (uncomment `Teams` / `What we built` once you fill them in).
- **Achievements:** `position`, `prize` and `story` (a writing slug) are shown; `date` and `certificate` appear when filled in.

## GitHub section

Fetched in the browser when the section scrolls into view, with no token:

- profile stats from `api.github.com/users/mostlyunstable` (public repos, followers)
- the contribution calendar and yearly total from `github-contributions-api.jogruber.de`, a public
  service that mirrors the calendar on your GitHub profile page

Results are cached for an hour per visitor. If either request fails, the page says so and links to the profile.

## Guestbook

Needs a small backend. See `worker/README.md` (Cloudflare Worker + KV, free tier). Until
`PUBLIC_GUESTBOOK_API` is set, the guestbook says it isn't connected and doesn't show the form.

## Deploying

Live at https://www.mayankspace.in, hosted on Vercel: every push to `main` redeploys it.
The guestbook API is https://mayank-guestbook.mayank-portfolio.workers.dev (Cloudflare Worker, `worker/`).

Both addresses are the defaults in `astro.config.mjs` and `src/components/Guestbook.astro`, so the
build needs no environment variables. `SITE_URL` and `PUBLIC_GUESTBOOK_API` override them.

If the domain changes, update those two defaults and add the new address to `ALLOWED_ORIGIN` in
`worker/wrangler.toml`, then run `npx wrangler deploy` inside `worker/`.
