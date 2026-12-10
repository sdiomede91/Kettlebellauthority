import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHead } from "@/components/PageHead";
import { ListingCard } from "@/components/ListingCard";
import { citiesInState, searchListings, statesWithCounts } from "@/lib/queries";
import { STATES } from "@/lib/site";

type Params = { params: Promise<{ state: string }> };

export function generateStaticParams() {
  return statesWithCounts().map((s) => ({ state: s.code }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { state } = await params;
  const name = STATES[state];
  if (!name) return {};
  return {
    title: `Kettlebell Gyms & Coaches in ${name}`,
    description: `Find kettlebell gyms, certified kettlebell instructors and kettlebell sport clubs in ${name}.`,
    alternates: { canonical: `/directory/${state}` },
  };
}

export default async function StatePage({ params }: Params) {
  const { state } = await params;
  const name = STATES[state];
  if (!name) notFound();
  const cities = citiesInState(state);
  const results = searchListings({ state }).filter((l) => l.inPerson);
  return (
    <>
      <PageHead
        crumbs={[{ href: "/directory", label: "Directory" }, { href: `/directory/${state}`, label: name }]}
        eyebrow={`${results.length} listed`}
        title={`Kettlebell in ${name}`}
        lead={`Kettlebell gyms, coaches and sport clubs across ${name}.`}
      />
      <div className="wrap" style={{ padding: "40px 24px 0" }}>
        {cities.length > 0 && (
          <div className="grid-4" style={{ marginBottom: 32 }}>
            {cities.map((c) => (
              <Link key={c.slug} href={`/directory/${state}/${c.slug}`} className="tile">
                <div className="count">{c.count} listed</div>
                <h3 className="display" style={{ fontSize: 28, marginTop: 6 }}>{c.name}</h3>
              </Link>
            ))}
          </div>
        )}
        <div className="list">
          {results.map((l) => (
            <ListingCard key={l.slug} listing={l} />
          ))}
        </div>
        {!results.length && (
          <div className="empty">
            No listings in {name} yet. <Link href="/add-listing" className="accent">Add the first one →</Link>
          </div>
        )}
      </div>
    </>
  );
}
