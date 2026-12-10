# Kettlebell Authority

The independent home of kettlebell training: a directory of US kettlebell gyms, coaches and sport clubs, with style guides, an exercise library, certifications and events. Domain: kettlebellauthority.com

## Run it locally
```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (also type-checks)
```

## Where things live
| Path | What |
|---|---|
| `app/` | Pages (Next.js App Router). One folder per URL. |
| `components/` | Shared UI: nav, footer, listing card, search form. |
| `lib/data/` | Site content: styles, exercises, certifications, people, events, listings. |
| `lib/queries.ts` | Every page reads data through this file. Moving to a database only changes this file. |
| `app/api/` | Newsletter signup and listing submission endpoints. |
| `supabase/schema.sql` | Database schema, ready to run in Supabase. |
| `docs/` | Business plan, ecosystem research, original homepage mockup. |

## Before launch
- **Sample data:** everything in `lib/data/listings.ts` and `lib/data/events.ts` is placeholder data (`sample: true`). Sample listings are hidden from search engines and left out of the sitemap. Replace them with real businesses, then set `NEXT_PUBLIC_HIDE_SAMPLE_NOTICE=1` to remove the preview banner.
- **Forms:** newsletter signups and listing submissions need Supabase. Create a project, run `supabase/schema.sql`, and set `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` (see `.env.example`). Until then, the forms tell visitors that signups open soon.
- **City pages** are only indexed by search engines once a city has 3 or more real listings (`MIN_LISTINGS_TO_INDEX` in `lib/site.ts`).

## Deploy
Import the repository in Vercel, add the environment variables from `.env.example`, and point kettlebellauthority.com at the project.

## Docs
- [`docs/PLAN.md`](docs/PLAN.md): master plan
- [`docs/RESOURCES.md`](docs/RESOURCES.md): kettlebell ecosystem research
- [`docs/mockup/index.html`](docs/mockup/index.html): original homepage concept
