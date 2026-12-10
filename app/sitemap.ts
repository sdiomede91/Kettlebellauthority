import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { allListings, indexableCities, statesWithCounts } from "@/lib/queries";
import { styles } from "@/lib/data/styles";
import { exercises } from "@/lib/data/exercises";

export default function sitemap(): MetadataRoute.Sitemap {
  const u = (path: string) => `${site.url}${path}`;
  const statics = ["", "/directory", "/directory/online", "/styles", "/exercises", "/events", "/people", "/learn/certifications", "/for-business", "/add-listing"];
  return [
    ...statics.map((p) => ({ url: u(p) })),
    ...styles.map((s) => ({ url: u(`/styles/${s.slug}`) })),
    ...exercises.map((e) => ({ url: u(`/exercises/${e.slug}`) })),
    ...statesWithCounts().map((s) => ({ url: u(`/directory/${s.code}`) })),
    // Only cities with enough real listings, and never sample listings.
    ...indexableCities().map((c) => ({ url: u(`/directory/${c.state}/${c.slug}`) })),
    ...allListings().filter((l) => !l.sample).map((l) => ({ url: u(`/listing/${l.slug}`) })),
  ];
}
