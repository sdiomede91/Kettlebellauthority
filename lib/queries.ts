/**
 * Data access layer. Every page reads through these functions, so moving from the
 * in-repo seed data to Supabase only means changing this file.
 */
import { listings } from "./data/listings";
import { cities } from "./data/cities";
import { events } from "./data/events";
import type { City, Listing, ListingType, StyleSlug, Tier } from "./types";
import { MIN_LISTINGS_TO_INDEX, STATES } from "./site";

const TIER_RANK: Record<Tier, number> = { featured: 0, pro: 1, basic: 2 };

/** Featured first, then Pro, then Basic; within a tier, verified and then best-rated first. */
export function rankListings(items: Listing[]): Listing[] {
  return [...items].sort(
    (a, b) =>
      TIER_RANK[a.tier] - TIER_RANK[b.tier] ||
      Number(b.verified) - Number(a.verified) ||
      (b.rating ?? 0) - (a.rating ?? 0) ||
      (b.reviewCount ?? 0) - (a.reviewCount ?? 0),
  );
}

export interface ListingFilters {
  q?: string;
  state?: string;
  city?: string;
  style?: StyleSlug;
  type?: ListingType;
  cert?: string;
  online?: boolean;
}

export function searchListings(f: ListingFilters): Listing[] {
  const q = f.q?.trim().toLowerCase();
  return rankListings(
    listings.filter((l) => {
      if (f.state && l.state !== f.state) return false;
      if (f.city && l.city !== f.city) return false;
      if (f.style && !l.styles.includes(f.style)) return false;
      if (f.type && l.type !== f.type) return false;
      if (f.cert && !l.certifications.includes(f.cert)) return false;
      if (f.online && !l.online) return false;
      if (q) {
        const city = getCity(l.state, l.city);
        const hay = [l.name, l.tagline, l.neighborhood, city?.name, STATES[l.state], ...l.specialties, ...l.certifications]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();
        if (!q.split(/\s+/).every((word) => hay.includes(word))) return false;
      }
      return true;
    }),
  );
}

export const getListing = (slug: string) => listings.find((l) => l.slug === slug);

export const getCity = (state: string, slug: string): City | undefined =>
  cities.find((c) => c.state === state && c.slug === slug);

export const listingsInCity = (state: string, city: string) =>
  rankListings(listings.filter((l) => l.state === state && l.city === city && l.inPerson));

export function citiesWithCounts() {
  return cities
    .map((c) => {
      const here = listings.filter((l) => l.state === c.state && l.city === c.slug && l.inPerson);
      return { ...c, count: here.length, realCount: here.filter((l) => !l.sample).length };
    })
    .sort((a, b) => b.count - a.count);
}

/** Cities with enough real (non-sample) listings to be worth a search-engine-indexed page. */
export const indexableCities = () => citiesWithCounts().filter((c) => c.realCount >= MIN_LISTINGS_TO_INDEX);

export const isCityIndexable = (state: string, city: string) =>
  indexableCities().some((c) => c.state === state && c.slug === city);

export function statesWithCounts() {
  const byState = new Map<string, number>();
  for (const c of citiesWithCounts()) byState.set(c.state, (byState.get(c.state) ?? 0) + c.count);
  return [...byState.entries()]
    .map(([code, count]) => ({ code, name: STATES[code], count }))
    .sort((a, b) => a.name.localeCompare(b.name));
}

export const citiesInState = (state: string) => citiesWithCounts().filter((c) => c.state === state);

/** Same city first (sharing a style ranks higher), then same-style listings elsewhere. */
export function similarListings(l: Listing, limit = 3) {
  const others = listings.filter((o) => o.slug !== l.slug);
  const sameCity = (o: Listing) => o.state === l.state && o.city === l.city && o.inPerson;
  const sharesStyle = (o: Listing) => o.styles.some((s) => l.styles.includes(s));
  const local = rankListings(others.filter(sameCity));
  local.sort((a, b) => Number(sharesStyle(b)) - Number(sharesStyle(a)));
  const elsewhere = rankListings(others.filter((o) => !sameCity(o) && sharesStyle(o)));
  return [...local, ...elsewhere].slice(0, limit);
}

export const onlineListings = () => rankListings(listings.filter((l) => l.online));

export const featuredListings = (limit = 4) =>
  rankListings(listings.filter((l) => l.tier === "featured")).slice(0, limit);

export function upcomingEvents(from = new Date()) {
  const today = from.toISOString().slice(0, 10);
  return events.filter((e) => e.date >= today).sort((a, b) => a.date.localeCompare(b.date));
}

export const stats = () => ({
  listings: listings.length,
  cities: cities.length,
  states: new Set(cities.map((c) => c.state)).size,
});

export const allListings = () => listings;
