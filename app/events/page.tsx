export const revalidate = 86400; // refresh daily so past events drop off

import type { Metadata } from "next";
import Link from "next/link";
import { PageHead } from "@/components/PageHead";
import { upcomingEvents } from "@/lib/queries";
import type { EventKind } from "@/lib/types";

export const metadata: Metadata = {
  title: "Kettlebell Competitions, Certifications & Workshops",
  description: "Upcoming kettlebell sport competitions, instructor certifications and workshops across the US.",
  alternates: { canonical: "/events" },
};

const fmt = new Intl.DateTimeFormat("en-US", { weekday: "short", month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
const KINDS: { kind: EventKind; label: string }[] = [
  { kind: "competition", label: "Competitions" },
  { kind: "certification", label: "Certifications" },
  { kind: "workshop", label: "Workshops" },
];

export default function EventsPage() {
  const events = upcomingEvents();
  return (
    <>
      <PageHead eyebrow="Events" title="On the platform" lead="Kettlebell sport meets, instructor certifications and workshops across the US." />
      <div className="wrap" style={{ paddingTop: 40 }}>
        {KINDS.map(({ kind, label }) => {
          const list = events.filter((e) => e.kind === kind);
          return (
            <section key={kind} style={{ marginBottom: 48 }}>
              <h2 className="display" style={{ fontSize: 36, marginBottom: 16 }}>{label}</h2>
              {list.length ? (
                <div className="list">
                  {list.map((e) => (
                    <div key={e.slug} className="card" style={{ gridTemplateColumns: "1fr auto" }}>
                      <div>
                        <h3>{e.name} {e.sample && <span className="badge o">Sample</span>}</h3>
                        <div className="sub" style={{ marginBottom: 0 }}>{fmt.format(new Date(e.date + "T00:00:00Z"))} · {e.city}, {e.state.toUpperCase()} · {e.organizer}</div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="empty">No upcoming {label.toLowerCase()} listed yet.</div>
              )}
            </section>
          );
        })}
        <div className="box" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16, flexWrap: "wrap" }}>
          <div>
            <h3 style={{ fontSize: 18 }}>Running an event?</h3>
            <p className="muted" style={{ fontSize: 14 }}>List competitions, certifications and workshops for free.</p>
          </div>
          <Link href="/add-listing?kind=event" className="btn btn-primary">Submit an event</Link>
        </div>
      </div>
    </>
  );
}
