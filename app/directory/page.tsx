import type { Metadata } from "next";
import Link from "next/link";
import { PageHead } from "@/components/PageHead";
import { ListingCard } from "@/components/ListingCard";
import { Filters } from "./Filters";
import { searchListings, statesWithCounts } from "@/lib/queries";
import { styleBySlug } from "@/lib/data/styles";
import type { ListingType, StyleSlug } from "@/lib/types";

export const metadata: Metadata = {
  title: "Kettlebell Gym & Coach Directory",
  description: "Search kettlebell gyms, certified coaches, kettlebell sport clubs and online coaching across the US. Filter by style and certification.",
  alternates: { canonical: "/directory" },
};

const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) || undefined;

export default async function DirectoryPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const current = { q: one(sp.q), style: one(sp.style), type: one(sp.type), cert: one(sp.cert) };
  const results = searchListings({
    q: current.q,
    style: current.style as StyleSlug | undefined,
    type: current.type as ListingType | undefined,
    cert: current.cert,
  });
  const filtered = Object.values(current).some(Boolean);
  const label = [current.cert, current.style && styleBySlug(current.style)?.name, current.q && `“${current.q}”`].filter(Boolean).join(" · ");

  return (
    <>
      <PageHead
        eyebrow="Directory"
        title="Find a kettlebell coach"
        lead="Gyms, certified instructors, kettlebell sport clubs and online coaches, across every style and school."
      />
      <div className="wrap dir-layout">
        <Filters current={current} />
        <div>
          <div className="result-head">
            <span>
              <b style={{ color: "var(--text)" }}>{results.length}</b> {results.length === 1 ? "result" : "results"}
              {label && ` for ${label}`}
            </span>
            {filtered && <Link href="/directory" className="chip">Clear filters ✕</Link>}
          </div>
          {results.length ? (
            <div className="list">
              {results.map((l) => (
                <ListingCard key={l.slug} listing={l} />
              ))}
            </div>
          ) : (
            <div className="empty">
              <p style={{ marginBottom: 16 }}>No listings match yet. We&apos;re adding coaches every week.</p>
              <Link href="/add-listing" className="btn btn-primary">Know one? Add them</Link>
            </div>
          )}

          <h2 className="display" style={{ fontSize: 36, margin: "56px 0 16px" }}>Browse by state</h2>
          <div className="grid-4">
            {statesWithCounts().map((s) => (
              <Link key={s.code} href={`/directory/${s.code}`} className="tile">
                <div className="count">{s.count} listed</div>
                <h3 style={{ marginTop: 4 }}>{s.name}</h3>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
