import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHead } from "@/components/PageHead";
import { ListingCard } from "@/components/ListingCard";
import { styleBySlug, styles } from "@/lib/data/styles";
import { exercises } from "@/lib/data/exercises";
import { certifications } from "@/lib/data/certifications";
import { people } from "@/lib/data/people";
import { searchListings } from "@/lib/queries";
import type { StyleSlug } from "@/lib/types";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return styles.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const s = styleBySlug((await params).slug);
  if (!s) return {};
  return {
    title: `${s.name} Kettlebell Training: What It Is & Where to Learn`,
    description: s.summary.slice(0, 160),
    alternates: { canonical: `/styles/${s.slug}` },
  };
}

export default async function StylePage({ params }: Params) {
  const s = styleBySlug((await params).slug);
  if (!s) notFound();
  const slug = s.slug as StyleSlug;
  const lifts = exercises.filter((e) => e.styles.includes(slug));
  const certs = certifications.filter((c) => c.styles.includes(slug));
  const who = people.filter((p) => p.styles.includes(slug)).slice(0, 6);
  const coaches = searchListings({ style: slug }).slice(0, 5);

  return (
    <>
      <PageHead
        crumbs={[{ href: "/styles", label: "Styles" }, { href: `/styles/${s.slug}`, label: s.name }]}
        eyebrow={s.short}
        title={<span style={{ color: s.color }}>{s.name}</span>}
        lead={s.summary}
      />
      <div className="wrap detail">
        <article className="prose">
          <h2>The philosophy</h2>
          <p>{s.philosophy}</p>

          <h2>Signature lifts</h2>
          <ul className="checklist">{s.signatureLifts.map((x) => <li key={x}>{x}</li>)}</ul>

          <h2>Who it suits</h2>
          <ul className="checklist">{s.suits.map((x) => <li key={x}>{x}</li>)}</ul>

          {lifts.length > 0 && (
            <>
              <h2>Learn the lifts</h2>
              <div className="grid-2">
                {lifts.map((e) => (
                  <Link key={e.slug} href={`/exercises/${e.slug}`} className="tile">
                    <div className="count">{e.level}</div>
                    <h3 style={{ marginTop: 4 }}>{e.name}</h3>
                    <p>{e.summary}</p>
                  </Link>
                ))}
              </div>
            </>
          )}

          {coaches.length > 0 && (
            <>
              <h2>Coaches who teach {s.name}</h2>
              <div className="list">{coaches.map((l) => <ListingCard key={l.slug} listing={l} />)}</div>
              <p style={{ marginTop: 14 }}><Link href={`/directory?style=${s.slug}`}>See all {s.name} coaches →</Link></p>
            </>
          )}
        </article>
        <aside className="aside">
          <div className="box">
            <h4>Governing &amp; certifying bodies</h4>
            {s.bodies.map((b) => <div key={b} className="kv"><span style={{ color: "var(--text)" }}>{b}</span></div>)}
          </div>
          {certs.length > 0 && (
            <div className="box">
              <h4>Certifications</h4>
              {certs.map((c) => <div key={c.code} className="kv"><span>{c.code}</span><span>{c.body}</span></div>)}
              <Link href="/learn/certifications" className="btn btn-ghost btn-block" style={{ marginTop: 12 }}>Compare certifications</Link>
            </div>
          )}
          {who.length > 0 && (
            <div className="box">
              <h4>People to follow</h4>
              {who.map((p) => <div key={p.slug} className="kv"><span style={{ color: "var(--text)" }}>{p.name}</span><span>{p.role}</span></div>)}
            </div>
          )}
        </aside>
      </div>
    </>
  );
}
