import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHead } from "@/components/PageHead";
import { ListingCard } from "@/components/ListingCard";
import { JsonLd } from "@/components/JsonLd";
import { citiesWithCounts, getCity, isCityIndexable, listingsInCity, onlineListings } from "@/lib/queries";
import { STATES, site } from "@/lib/site";
import { styleBySlug } from "@/lib/data/styles";

type Params = { params: Promise<{ state: string; city: string }> };

export function generateStaticParams() {
  return citiesWithCounts().map((c) => ({ state: c.state, city: c.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { state, city } = await params;
  const c = getCity(state, city);
  if (!c) return {};
  const count = listingsInCity(state, city).length;
  return {
    title: `Kettlebell Classes & Coaches in ${c.name}, ${state.toUpperCase()}`,
    description: `Compare ${count} kettlebell gyms, certified coaches and kettlebell sport clubs in ${c.name}, ${STATES[state]}. Filter by style and certification.`,
    alternates: { canonical: `/directory/${state}/${city}` },
    // Thin city pages hurt the whole site in search, so only index once there are enough real listings.
    robots: isCityIndexable(state, city) ? undefined : { index: false, follow: true },
  };
}

export default async function CityPage({ params }: Params) {
  const { state, city } = await params;
  const c = getCity(state, city);
  if (!c) notFound();
  const results = listingsInCity(state, city);
  const styleCounts = new Map<string, number>();
  results.forEach((l) => l.styles.forEach((s) => styleCounts.set(s, (styleCounts.get(s) ?? 0) + 1)));
  const online = onlineListings().slice(0, 3);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: `Kettlebell gyms and coaches in ${c.name}`,
          itemListElement: results.map((l, i) => ({ "@type": "ListItem", position: i + 1, url: `${site.url}/listing/${l.slug}`, name: l.name })),
        }}
      />
      <PageHead
        crumbs={[
          { href: "/directory", label: "Directory" },
          { href: `/directory/${state}`, label: STATES[state] },
          { href: `/directory/${state}/${city}`, label: c.name },
        ]}
        eyebrow={`${results.length} listed in ${c.name}`}
        title={`Kettlebell in ${c.name}`}
        lead={`Kettlebell gyms, certified coaches and sport clubs in ${c.name}, ${STATES[state]}. Featured listings appear first.`}
      >
        {styleCounts.size > 0 && (
          <div className="chips">
            {[...styleCounts.entries()].map(([s, n]) => (
              <Link key={s} className="chip" href={`/directory?q=${encodeURIComponent(c.name)}&style=${s}`}>
                {styleBySlug(s)?.name} · {n}
              </Link>
            ))}
          </div>
        )}
      </PageHead>
      <div className="wrap" style={{ padding: "40px 24px 0" }}>
        <div className="list">
          {results.map((l) => (
            <ListingCard key={l.slug} listing={l} />
          ))}
        </div>
        {!results.length && <div className="empty">No listings in {c.name} yet.</div>}

        <div className="sec-head" style={{ marginTop: 64 }}>
          <div><div className="eyebrow">Can&apos;t find the right fit?</div><h2 className="display" style={{ fontSize: 40 }}>Train online</h2></div>
          <Link href="/directory/online" className="btn btn-ghost">All online coaches →</Link>
        </div>
        <div className="list">
          {online.map((l) => (
            <ListingCard key={l.slug} listing={l} />
          ))}
        </div>
      </div>
    </>
  );
}
