# Kettlebell Authority: Master Plan

**Domain:** kettlebellauthority.com
**Mission:** Be the place to go for anything kettlebell: find a coach or gym, learn the styles, train today, and follow the people worth following.
**Business model:** A free directory that becomes a paid-listing business once the site has traffic, plus sponsorships and affiliate revenue.

---

## 1. Positioning: why this can win

The kettlebell world is split up today:

| What exists today | The gap |
|---|---|
| Instructor finders from StrongFirst and Dragon Door (RKC) | Each lists only its own certified instructors. Nobody lists across all schools, gyms, kettlebell sport clubs and online coaches together. |
| Brand blogs (Kettlebell Kings, Onnit, Rogue) | The content sells the brand's own bells and certifications. It is not neutral. |
| Generic fitness media (BarBend, Garage Gym Reviews) | Kettlebells are one topic among hundreds. |
| r/kettlebell and the Kettlebell Wiki | Strong community, poor discovery, no local search. |
| Federations (IUKL, WKSF, IGSF, AKA, OKC) | Event info is scattered and often hard to find. |

**Positioning statement:** *"The independent home of kettlebell training. Every style, every school, every coach."* Being neutral across Hardstyle (StrongFirst/RKC), Girevoy Sport, flow and juggling is the moat. The certification bodies can't be neutral; this site can.

---

## 2. Site architecture

```
/                               Home: today's workout, find a coach near you, featured listings
/directory                      Search and map: gyms, coaches, clubs, online coaches, brands
  /directory/[state]/[city]     Programmatic SEO pages ("Kettlebell gyms in Austin, TX")
  /directory/online-coaches
  /directory/certification/[sfg|rkc|ikff|kbk|wkc|...]
  /listing/[slug]               One business profile page
/workouts
  /workouts/today               Daily Workout (WOD), new every day at 5am ET
  /workouts/archive/[date]
  /workouts/programs            Multi-week programs (beginner, sport prep, S&S-style minimalist)
/styles
  /styles/hardstyle
  /styles/girevoy-sport         (kettlebell sport: snatch, jerk, long cycle)
  /styles/flow
  /styles/juggling
  /styles/crossfit-american-swing
/exercises/[slug]               Exercise library: swing, clean, press, snatch, TGU, goblet squat...
/learn
  /learn/certifications         Neutral comparison: SFG vs RKC vs IKFF vs KBK vs WKC
  /learn/buying-guide           Which bell to buy (affiliate links)
  /learn/beginners
/people                         "Who to follow": coaches, athletes, creators, podcasts
/events                         Competitions, certifications, workshops calendar
/brands                         Equipment makers (sponsorship inventory)
/for-business                   Pricing, claim your listing, advertise
/dashboard                      Business owner portal: edit listing, see stats, billing
```

### Listing types
1. **Gym / studio:** physical location, map pin, hours, class schedule, drop-in price.
2. **Coach:** in person and/or online, certifications, styles, specialties, booking link.
3. **Kettlebell sport club:** federation affiliation, rankings, meet results.
4. **Online program / app:** subscriptions and courses.
5. **Brand / equipment:** bells, accessories, apparel.
6. **Event:** a competition, certification weekend or workshop.

### Listing profile page (the product you sell)
- Hero photo or video, logo, verified badge, certification badges (SFG, RKC, IKFF and others)
- Style tags (Hardstyle, Sport, Flow...), specialties (pre/postnatal, rehab, seniors, athletes)
- Map, hours, pricing, "Book a class" / "Message coach" buttons (each click is tracked = a lead)
- Reviews (the site's own reviews, plus a Google rating once there is an API key)
- Social links and embedded Instagram/YouTube
- "Similar near you" (free listings show competitors; paid listings hide them)

---

## 3. Content engine (the traffic)

### Daily Workout
- A new workout every day, archived forever. Each one is a new page that can be indexed.
- Structure: **Warm-up → Skill → Main Set → Finisher → Cooldown**, with a coaching note.
- Filters: equipment (1 bell / 2 bells / bell + bodyweight), time (10/20/30/45 min), level, style.
- Rotation: Mon Strength · Tue Conditioning · Wed Skill/Mobility · Thu Double Bell · Fri Sport-style Sets · Sat Long Chipper · Sun Recovery Flow.
- "Guest WOD" from listed coaches. It gives paid listings exposure and gets coaches to share it with their audience.
- Email: "Today's Bell" newsletter. This list is your most valuable asset; sponsorships come later.

### Styles hub
For each style: history, philosophy, signature lifts, who it suits, governing bodies/certifications, top people, and gyms near you that teach it (a link into the directory).

| Style | Core idea | Signature lifts | Bodies |
|---|---|---|---|
| **Hardstyle** | Maximum tension and force, short sets | Swing, TGU, clean, press, snatch | StrongFirst (SFG), Dragon Door (RKC) |
| **Girevoy Sport** | Efficiency and endurance, 10-minute sets without putting the bell down | Jerk, snatch, long cycle | IUKL, WKSF, IGSF, AKA, OKC, WKC, IKFF |
| **Flow** | Continuous linked movement, mobility | Halos, figure-8s, transitions | Various independent coaches |
| **Juggling** | Releases, flips and catches | Flips, passes | Independent coaches |
| **American / CrossFit** | Overhead swing inside mixed conditioning | American swing | CrossFit affiliates |

### Evergreen SEO pillars (write these first)
1. How to do a kettlebell swing (and the 7 most common mistakes)
2. What weight kettlebell should I buy?
3. Best kettlebells for 2027 (affiliate)
4. Kettlebell certifications compared
5. Hardstyle vs Kettlebell Sport
6. 30-day beginner kettlebell program
7. Kettlebell workouts for women / for runners / over 50 / for golfers
8. One-kettlebell home workouts
9. Kettlebell vs dumbbell
10. Exercise library pages (about 60 exercises, each with a looping video, cues and mistakes)

### Programmatic SEO
- City pages, e.g. "Kettlebell classes in {City}" for the top 300 US metros, each showing the listings there plus local content.
- Certification + city pages, e.g. "StrongFirst instructors in Denver".
- Rule: **never publish an empty city page**. Gate on at least 3 real listings so Google doesn't treat the pages as thin content.

---

## 4. Monetization

Freemium. Listing is free forever, and you charge for visibility and tools. Turn on the paywalls in stages as traffic grows.

| Tier | Price (target) | What they get |
|---|---|---|
| **Basic** | Free | Name, location, 1 photo, styles, certification badges (once verified) |
| **Pro** | $29/mo or $290/yr | Unlimited photos and video, booking/CTA buttons, class schedule, website and social links, lead analytics, competitors hidden on profile, review replies |
| **Featured** | $79/mo | Everything in Pro, plus top 3 placement in city and style searches, a "Featured" badge, homepage rotation, 1 Guest WOD per quarter |
| **Founding Member** | $19/mo locked for life | Pro features, offered to the first 100 paying listings. Creates urgency at launch. |
| **Brand Partner** | $300–$1,500/mo | Sponsor the Daily WOD and newsletter, the buying guide, or a category (e.g. "Kettlebell sport, presented by...") |
| **Event listing boost** | $49 per event | Featured on the events calendar and in the newsletter |

**Other revenue:** affiliate links (bells, books, programs, certification courses), newsletter sponsorships, and later your own programs or a premium workout membership ($9/mo for full programs, tracking and an ad-free site).

**When to turn things on:**
- **0–5k visits/mo:** Everything is free. Focus on getting listings claimed and growing the email list. Affiliate links only.
- **5k–20k visits/mo:** Launch Pro and the Founding Member offer. Show businesses their profile views and click stats to justify the price.
- **20k+ visits/mo:** Launch Featured placement, newsletter sponsorships and brand partners.
- **50k+ visits/mo:** Premium workout membership, events ticketing and job board ("hiring kettlebell coaches").

**Simple model at maturity:** 150 Pro × $29 + 40 Featured × $79 + 3 brand partners × $750 ≈ **$9,700/mo**, before affiliate and newsletter revenue.

---

## 5. Seeding the directory (the cold-start problem)

1. **Google Places API:** search "kettlebell" plus nearby keywords across the top 300 metros. Import as unclaimed Basic listings with an "Is this your business? Claim it" banner.
2. **Manual research:** kettlebell sport clubs from federation websites, and coaches from public Instagram bios.
3. **Opt-in from instructors:** email and DM certified instructors with a pitch: "Free listing, takes 2 min, founding member perks." Do **not** bulk-scrape the StrongFirst or Dragon Door instructor finders. Their terms likely forbid it and it would burn goodwill with the bodies you want as partners. Ask instructors to add themselves instead.
4. **Verification:** coaches upload proof of certification, and you manually approve badges. "Verified by Kettlebell Authority" becomes a trust mark.
5. **Target before launch:** 500 listings in 50 metros, plus 50 online coaches.

---

## 6. Growth playbook

- **Coach-driven distribution:** every listing gets an embeddable "Find me on Kettlebell Authority" badge and a share card, and every Guest WOD gets shared by its author.
- **Instagram/TikTok/YouTube Shorts:** post the daily workout as a 30-second vertical video every day. Repurpose one shoot into seven posts.
- **Newsletter:** "Today's Bell". Daily WOD, one tip, one featured coach.
- **Podcast guest circuit:** pitch the Kettlebell Collective, Kettlebell Corner, Ballistic Strength Radio and The Platform podcasts.
- **Events:** sponsor or livestream local kettlebell sport meets, and publish results pages (a gap in the market).
- **Community:** monthly challenges (e.g. "10,000 swings in December") with a leaderboard. Challenges get people to come back and to share.
- **Reddit:** be genuinely helpful on r/kettlebell and avoid spamming.

---

## 7. Design direction: "super sleek"

- **Feel:** premium training-app quality, like Whoop or Equinox, not a 2009-era directory.
- **Palette:** near-black `#0B0B0C` background, cast-iron grey surfaces `#1A1A1D`, off-white text `#F2F0EB`, one accent in competition-bell orange `#FF5A1F`. Kettlebell sport bells are colour-coded by weight, so a weight-colour system (16 kg yellow, 24 kg green, 32 kg red) can be reused as tags.
- **Type:** a condensed, heavy display face for headlines (e.g. "Oswald" or "Anton"), with "Inter" for body text.
- **Motion:** looping silent exercise clips instead of stock photos, with subtle scroll reveals. Avoid heavy carousels.
- **Mobile first:** most traffic will be people with a bell in one hand and a phone in the other. The Daily WOD has a big-type "Train mode" with a built-in interval timer.
- **Map-first search** on desktop: list on the left, map on the right, like Airbnb.

A homepage concept mockup accompanies this plan (see `docs/mockup/index.html`).

---

## 8. Tech stack (recommended)

| Layer | Choice | Why |
|---|---|---|
| Framework | **Next.js (App Router) + TypeScript** | Static and server rendering for SEO, which suits programmatic city pages |
| Hosting | **Vercel** | Zero-ops deploys, edge caching, simple domain hookup |
| Database and auth | **Supabase (Postgres + Auth + Storage)** | Business-owner logins, listing photos, PostGIS for "near me" search |
| Payments | **Stripe Billing + Customer Portal** | Subscriptions, upgrades/downgrades, invoices |
| Search | Postgres full-text + PostGIS to start; Algolia/Typesense later | Cheap to start, scales later |
| Maps | Mapbox GL | Sleek custom dark map style |
| CMS | MDX in the repo, or Sanity | Workouts, styles and articles |
| Email | Resend + newsletter platform (beehiiv) | Transactional email; beehiiv for growth and sponsorships |
| Analytics | Vercel Analytics + Plausible, plus per-listing event tracking | Powers the "your listing got 312 views" emails that sell upgrades |
| Video | Mux or Cloudflare Stream | Exercise loops and WOD demos |

**SEO must-haves:** `LocalBusiness`/`SportsActivityLocation` schema on listings, `ExerciseAction`/`HowTo` schema on exercises, XML sitemaps split by type, fast Core Web Vitals, and canonical URLs on city pages.

### Core data model (simplified)
```
listings(id, slug, type, name, description, address, geo, city_id, website, phone,
         socials jsonb, styles[], specialties[], online bool, tier, claimed_by, verified)
certifications(id, code, name, body)         listing_certifications(listing_id, cert_id, proof_url, verified)
cities(id, name, state, slug, geo)
reviews(id, listing_id, user_id, rating, body)
leads(id, listing_id, kind[click_book|click_web|message], created_at)
workouts(id, date, title, style, level, duration, equipment, blocks jsonb, author_listing_id)
exercises(id, slug, name, style, video_url, cues[], mistakes[])
people(id, name, role, platforms jsonb, styles[], bio)
events(id, name, kind, starts_at, location, federation, url, boosted)
subscriptions(listing_id, stripe_customer_id, plan, status, current_period_end)
```

---

## 9. Roadmap

| Phase | Timeline | Deliverables |
|---|---|---|
| **0 · Foundation** | Weeks 1–3 | Brand kit, Next.js scaffold, DB schema, design system, homepage, listing page, search and map |
| **1 · Seed** | Weeks 3–6 | Import 500 listings, claim flow, 60 exercise pages, 5 style pages, 10 pillar articles, 30 days of workouts banked |
| **2 · Launch** | Week 6 | Public launch, newsletter live, daily WOD on social, outreach to 1,000 coaches |
| **3 · Community** | Months 2–4 | Reviews, Guest WODs, events calendar, monthly challenge and leaderboard, People directory |
| **4 · Monetize** | Once traffic is 5k+/mo | Stripe billing, Pro tier and Founding Member offer, owner dashboard and analytics emails |
| **5 · Scale** | Once traffic is 20k+/mo | Featured placement, brand sponsorships, Train-mode PWA, premium membership |

### KPIs
Monthly visits · email subscribers · listings claimed · listing-to-lead clicks · paid conversion rate (target 5–8% of claimed listings) · monthly recurring revenue (MRR) · churn.

---

## 10. Next decisions for you
1. **Content voice:** will you appear on camera for the daily WOD, or will it be text plus coach-submitted video?
2. **Scope:** US-only at launch (recommended), or global from day one?
3. **Build:** custom Next.js (recommended; best SEO and a sleek look) vs. an off-the-shelf directory platform (Brilliant Directories, GeoDirectory: faster but looks generic).
4. **Budget** for Google Places data, video production and outreach.

See [`RESOURCES.md`](./RESOURCES.md) for the kettlebell ecosystem research: people, organizations, brands, podcasts and programs to seed the site with.
