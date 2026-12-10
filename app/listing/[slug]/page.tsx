import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHead } from "@/components/PageHead";
import { ListingCard, locationLine } from "@/components/ListingCard";
import { JsonLd } from "@/components/JsonLd";
import { KettlebellIcon, VerifiedIcon } from "@/components/icons";
import { allListings, getCity, getListing, similarListings } from "@/lib/queries";
import { certByCode } from "@/lib/data/certifications";
import { styleBySlug } from "@/lib/data/styles";
import { LISTING_TYPE_LABEL, STATES, site } from "@/lib/site";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return allListings().map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const l = getListing((await params).slug);
  if (!l) return {};
  return {
    title: `${l.name}: ${l.tagline}`,
    description: l.description.slice(0, 160),
    alternates: { canonical: `/listing/${l.slug}` },
    robots: l.sample ? { index: false, follow: false } : undefined,
  };
}

export default async function ListingPage({ params }: Params) {
  const l = getListing((await params).slug);
  if (!l) notFound();
  const city = getCity(l.state, l.city);
  const paid = l.tier !== "basic";
  // Paid listings don't show competitors on their page; that's one of the Pro benefits.
  const similar = paid ? [] : similarListings(l);

  const crumbs = [{ href: "/directory", label: "Directory" }];
  if (l.inPerson && city) {
    crumbs.push({ href: `/directory/${l.state}`, label: STATES[l.state] });
    crumbs.push({ href: `/directory/${l.state}/${l.city}`, label: city.name });
  } else {
    crumbs.push({ href: "/directory/online", label: "Online coaching" });
  }
  crumbs.push({ href: `/listing/${l.slug}`, label: l.name });

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": l.type === "gym" || l.type === "club" ? "ExerciseGym" : "ProfessionalService",
          name: l.name,
          description: l.description,
          url: `${site.url}/listing/${l.slug}`,
          ...(l.inPerson && city
            ? { address: { "@type": "PostalAddress", addressLocality: city.name, addressRegion: l.state.toUpperCase(), addressCountry: "US" } }
            : { areaServed: { "@type": "Country", name: "United States" } }),
          ...(l.website ? { sameAs: [l.website] } : {}),
        }}
      />
      <PageHead crumbs={crumbs} eyebrow={`${LISTING_TYPE_LABEL[l.type]} · ${locationLine(l)}`} title={l.name} lead={l.tagline}>
        <div className="badges" style={{ marginTop: 18, position: "relative" }}>
          {l.tier === "featured" && <span className="badge f">Featured</span>}
          {l.verified && <span className="badge" style={{ display: "inline-flex", gap: 6, alignItems: "center" }}><VerifiedIcon /> Verified</span>}
          {l.certifications.map((c) => <span key={c} className="badge">{c}</span>)}
          {l.styles.map((s) => <span key={s} className="badge o">{styleBySlug(s)?.name}</span>)}
        </div>
      </PageHead>

      <div className="wrap detail">
        <article>
          <div className="hero-media"><KettlebellIcon /></div>
          <div className="prose">
            <h2>About</h2>
            <p>{l.description}</p>

            <h2>Styles taught</h2>
            <div className="grid-2" style={{ marginBottom: 16 }}>
              {l.styles.map((s) => {
                const st = styleBySlug(s)!;
                return (
                  <Link key={s} href={`/styles/${s}`} className="tile" style={{ borderLeft: `3px solid ${st.color}` }}>
                    <h3>{st.name}</h3>
                    <p>{st.short}</p>
                  </Link>
                );
              })}
            </div>

            {l.certifications.length > 0 && (
              <>
                <h2>Certifications</h2>
                <ul className="checklist">
                  {l.certifications.map((code) => {
                    const c = certByCode(code);
                    return (
                      <li key={code}>
                        <span><b style={{ color: "var(--text)" }}>{c?.name ?? code}</b>{c ? `, ${c.body}` : ""}</span>
                      </li>
                    );
                  })}
                </ul>
                <p className="muted" style={{ fontSize: 14, marginTop: 10 }}>
                  {l.verified ? "Certification verified by Kettlebell Authority." : "Certification not yet verified."}{" "}
                  <Link href="/learn/certifications">Compare certifications →</Link>
                </p>
              </>
            )}

            {l.specialties.length > 0 && (
              <>
                <h2>Specialties</h2>
                <div className="chips">{l.specialties.map((s) => <span key={s} className="chip">{s}</span>)}</div>
              </>
            )}
          </div>

          {similar.length > 0 && (
            <>
              <h2 className="display" style={{ fontSize: 36, margin: "56px 0 16px" }}>Similar near you</h2>
              <div className="list">{similar.map((s) => <ListingCard key={s.slug} listing={s} />)}</div>
            </>
          )}
        </article>

        <aside className="aside">
          <div className="box">
            {l.rating && (
              <div style={{ display: "flex", alignItems: "baseline", gap: 10, marginBottom: 14 }}>
                <span className="display" style={{ fontSize: 44 }}>{l.rating.toFixed(1)}</span>
                <span className="muted">{l.reviewCount} reviews</span>
              </div>
            )}
            {paid && l.website ? (
              <a href={l.website} className="btn btn-primary btn-block" rel="noopener" target="_blank">Book a session</a>
            ) : paid ? (
              <span className="btn btn-primary btn-block" aria-disabled="true">Book a session</span>
            ) : null}
            {paid && l.website && <a href={l.website} className="btn btn-ghost btn-block" style={{ marginTop: 10 }} rel="noopener" target="_blank">Visit website</a>}
            {!paid && <p className="muted" style={{ fontSize: 14 }}>This business hasn&apos;t added booking details yet.</p>}
          </div>
          <div className="box">
            <h4>Details</h4>
            <div className="kv"><span>Type</span><span>{LISTING_TYPE_LABEL[l.type]}</span></div>
            <div className="kv"><span>Location</span><span>{l.inPerson && city ? `${city.name}, ${l.state.toUpperCase()}` : "Online"}</span></div>
            <div className="kv"><span>In person</span><span>{l.inPerson ? "Yes" : "No"}</span></div>
            <div className="kv"><span>Online coaching</span><span>{l.online ? "Yes" : "No"}</span></div>
            {l.dropInPrice && <div className="kv"><span>Drop-in</span><span>${l.dropInPrice}</span></div>}
          </div>
          {!l.sample && l.tier === "basic" && (
            <div className="box">
              <h4>Is this your business?</h4>
              <p className="muted" style={{ fontSize: 14, marginBottom: 12 }}>Claim it to add photos, booking links and your schedule.</p>
              <Link href={`/add-listing?claim=${l.slug}`} className="btn btn-ghost btn-block">Claim this listing</Link>
            </div>
          )}
          {l.sample && (
            <div className="box">
              <h4>Sample listing</h4>
              <p className="muted" style={{ fontSize: 14 }}>This is placeholder data used while the site is being built. It is not a real business.</p>
            </div>
          )}
        </aside>
      </div>
    </>
  );
}
