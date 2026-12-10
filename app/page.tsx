export const revalidate = 86400; // refresh daily so past events drop off

import Link from "next/link";
import { SearchForm } from "@/components/SearchForm";
import { ListingCard } from "@/components/ListingCard";
import { Newsletter } from "@/components/Newsletter";
import { KettlebellIcon } from "@/components/icons";
import { JsonLd } from "@/components/JsonLd";
import { styles } from "@/lib/data/styles";
import { exercises } from "@/lib/data/exercises";
import { certifications } from "@/lib/data/certifications";
import { people } from "@/lib/data/people";
import { citiesWithCounts, featuredListings, stats, upcomingEvents } from "@/lib/queries";
import { site } from "@/lib/site";
import { EventRow } from "./events/EventRow";
import { Avatar } from "./people/Avatar";

export default function Home() {
  const s = stats();
  const events = upcomingEvents().slice(0, 4);
  const topCities = citiesWithCounts().slice(0, 8);
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: site.name,
          url: site.url,
          potentialAction: {
            "@type": "SearchAction",
            target: `${site.url}/directory?q={search_term_string}`,
            "query-input": "required name=search_term_string",
          },
        }}
      />
      <header className="hero">
        <div className="wrap hero-grid">
          <div>
            <div className="eyebrow">{site.tagline}</div>
            <h1 className="display">
              Find your<br /><em>coach.</em><br />Lift better.
            </h1>
            <p className="lead">
              Every style, every school, every coach. Search kettlebell gyms, certified instructors and sport clubs across the US,
              and find your next competition or certification.
            </p>
            <SearchForm />
            <div className="chips">
              <Link className="chip" href="/directory?cert=SFG">SFG instructors</Link>
              <Link className="chip" href="/directory?cert=RKC">RKC instructors</Link>
              <Link className="chip" href="/directory?type=club">Kettlebell sport clubs</Link>
              <Link className="chip" href="/directory/online">Online coaching</Link>
              <Link className="chip" href="/directory?q=women">Women&apos;s strength</Link>
              <Link className="chip" href="/directory?q=over+50">Over 50</Link>
            </div>
          </div>

          <aside className="panel" aria-labelledby="events-title">
            <div className="panel-top">
              <div>
                <div className="eyebrow">Events · Coming up</div>
                <h3 id="events-title" className="display">On the Platform</h3>
              </div>
              <div className="date-badge">EVENTS<span>{events.length}</span></div>
            </div>
            <div className="meta">
              {(["competition", "certification", "workshop"] as const).map((k) => {
                const n = events.filter((e) => e.kind === k).length;
                return <div key={k}><b>{n}</b> {k}{n === 1 ? "" : "s"}</div>;
              })}
            </div>
            {events.map((e) => (
              <EventRow key={e.slug} event={e} />
            ))}
            <Link href="/events" className="btn btn-primary btn-block" style={{ marginTop: 14 }}>See all events →</Link>
          </aside>
        </div>
      </header>

      <div className="strip">
        <div className="wrap">
          <div className="stat"><b>{s.listings}</b><span>Gyms, coaches &amp; clubs</span></div>
          <div className="stat"><b>{styles.length}</b><span>Training styles</span></div>
          <div className="stat"><b>{exercises.length}</b><span>Exercises explained</span></div>
          <div className="stat"><b>{certifications.length}</b><span>Certifications tracked</span></div>
        </div>
      </div>

      <section className="sec">
        <div className="wrap">
          <div className="sec-head">
            <div><div className="eyebrow">Styles</div><h2 className="display">Pick your discipline</h2></div>
            <p>From the tension of Hardstyle to the ten-minute grind of Kettlebell Sport, see what each style is, who it suits and who teaches it near you.</p>
          </div>
          <div className="styles-grid">
            {styles.map((st, i) => (
              <Link key={st.slug} href={`/styles/${st.slug}`} className="style-card" style={{ ["--c" as string]: st.color }}>
                <span className="glow" />
                <span className="num">0{i + 1}</span>
                <KettlebellIcon className="bell" />
                <h3 className="display">{st.name}</h3>
                <p>{st.short}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sec-head">
            <div><div className="eyebrow">Directory</div><h2 className="display">Featured coaches &amp; gyms</h2></div>
            <Link href="/directory" className="btn btn-ghost">Browse the directory →</Link>
          </div>
          <div className="grid-2">
            <div className="list">
              {featuredListings(4).map((l) => (
                <ListingCard key={l.slug} listing={l} />
              ))}
            </div>
            <div className="grid-2" style={{ alignContent: "start" }}>
              {topCities.map((c) => (
                <Link key={`${c.state}-${c.slug}`} href={`/directory/${c.state}/${c.slug}`} className="tile">
                  <div className="count">{c.count} listed</div>
                  <h3 className="display" style={{ fontSize: 28, marginTop: 6 }}>{c.name}</h3>
                  <p>{c.state.toUpperCase()}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sec-head">
            <div><div className="eyebrow">People</div><h2 className="display">Who to follow</h2></div>
            <Link href="/people" className="btn btn-ghost">People &amp; podcasts →</Link>
          </div>
          <div className="people-grid">
            {people.slice(0, 6).map((p, i) => (
              <div className="person" key={p.slug}>
                <Avatar name={p.name} index={i} />
                <b>{p.name}</b>
                <span>{p.role}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sec-head">
            <div><div className="eyebrow">For gyms &amp; coaches</div><h2 className="display">Get found by lifters</h2></div>
            <p>Listing is free, forever. Add your gym, club or coaching business in two minutes, or claim the listing that&apos;s already here.</p>
          </div>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <Link href="/add-listing" className="btn btn-primary">Add your business, free</Link>
            <Link href="/for-business" className="btn btn-ghost">See plans</Link>
          </div>
        </div>
      </section>

      <Newsletter />
    </>
  );
}
